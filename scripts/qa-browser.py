"""QA funcional. Requiere playwright de desarrollo y Chromium, no son dependencias del sitio."""
import json
import os
import re
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BASE = os.environ.get('SHELBY_QA_URL', 'http://127.0.0.1:4175').rstrip('/')
OUT = Path(os.environ.get('SHELBY_QA_OUTPUT', '/tmp/shelby-qa'))
OUT.mkdir(parents=True, exist_ok=True)
catalog = json.loads((ROOT / 'public/data/routines.json').read_text())
library = json.loads((ROOT / 'public/data/movements.json').read_text())
engine = os.environ.get('SHELBY_ENGINE', 'chromium')
report = {'engine': engine, 'physicalDevices': False, 'viewports': [], 'sessions': 0, 'checks': []}

def route(routine, day):
    return BASE + '/?rutina=' + routine['id'] + '&dia=' + day['id']

def hero_dimensions(image):
    return image.evaluate('(el) => [el.naturalWidth, el.naturalHeight]')

def no_overflow(page):
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Overflow horizontal'

with sync_playwright() as p:
    options = {'executable_path': os.environ.get('SHELBY_CHROMIUM', '/usr/bin/chromium'), 'args': ['--no-sandbox']} if engine == 'chromium' else {}
    browser = getattr(p, engine).launch(**options)
    page = browser.new_page(viewport={'width': 390, 'height': 844})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(BASE, wait_until='networkidle')
    assert page.locator('.routine-card').count() == 14
    expect(page.locator('.level-group h2')).to_have_text(['Adaptación', 'Principiante', 'Intermedio', 'Intermedio alto', 'Avanzado'])
    page.get_by_role('button', name='Femeninas', exact=True).click()
    assert page.locator('.routine-card').count() == 6
    page.get_by_role('button', name='Masculinas', exact=True).click()
    assert page.locator('.routine-card').count() == 7
    page.get_by_role('button', name='Todas', exact=True).click()
    page.locator('#routine-search').fill('principiante')
    assert page.locator('.routine-card').count() == 3
    page.locator('#routine-search').fill('femenina 6')
    assert page.locator('.routine-card').count() == 1
    page.locator('#routine-search').fill('no existe esta rutina')
    assert page.locator('.routine-card').count() == 0
    assert page.get_by_text('No encontramos esa rutina').is_visible()
    page.locator('#routine-search').fill('')
    report['checks'].append('Filtros, búsqueda y estado vacío')

    for routine in catalog['routines']:
        for day in routine['days']:
            response = page.goto(route(routine, day), wait_until='networkidle')
            page.wait_for_selector('.exercise')
            assert response.status == 200
            assert page.locator('.exercise').count() == len(day['exercises'])
            assert page.locator('.exercise h3').all_text_contents() == [e['name'] for e in day['exercises']]
            assert page.locator('.dose-strip').count() == len(day['exercises'])
            assert page.locator('.variant-note').count() == sum(exercise['key'] in library.get('illustrative', {}) for exercise in day['exercises'])
            no_overflow(page)
            report['sessions'] += 1
    report['checks'].append('Navegación directa de los 40 días/sesiones y 301 ejercicios del PDF')

    for key, expected in {
        'abdominales': ['shelby-crunch', '0292'],
        'press-inclinado-peck-deck': ['0043', '0047'],
        'biceps-y-triceps-scott-c-maquina': ['0236', '0162'],
    }.items():
        assert library['mapping'][key] == expected
        routine, day, exercise = next(
            (routine, day, exercise) for routine in catalog['routines']
            for day in routine['days'] for exercise in day['exercises'] if exercise['key'] == key
        )
        page.goto(route(routine, day), wait_until='networkidle')
        card = page.locator(f'article[id="{exercise["id"]}"]')
        expect(card.locator('.variant-note')).to_contain_text('Variante ilustrativa')
        selector = card.locator('.part-select')
        for index, id_ in enumerate(expected):
            selector.select_option(str(index))
            expect(card.locator('.movement-title')).to_have_text(library['movements'][id_]['title'])
    report['checks'].append('Combinaciones ilustradas en el orden del PDF y variantes visibles')

    routine = catalog['routines'][0]
    page.goto(route(routine, routine['days'][0]), wait_until='networkidle')
    first = page.locator('.done-control input').first
    first.check()
    assert page.locator('#next-exercise').get_attribute('href') == '#' + routine['days'][0]['exercises'][1]['id']
    page.reload(wait_until='networkidle')
    assert page.locator('.done-control input').first.is_checked()
    page.get_by_text('Opciones', exact=True).click()
    page.get_by_role('button', name='Reiniciar día', exact=True).click()
    assert not page.locator('.done-control input').first.is_checked()
    page.get_by_role('button', name='Deshacer reinicio', exact=True).click()
    assert page.locator('.done-control input').first.is_checked()
    report['checks'].append('Avance persistente, reinicio y deshacer')

    player = page.locator('[data-player]').first
    player.scroll_into_view_if_needed()
    page.wait_for_function('document.querySelector("[data-player] .play-toggle").textContent === "Pausar"')
    before = player.locator('img').get_attribute('src')
    page.wait_for_function(
        'previous => document.querySelector("[data-player] .visual-stage img").getAttribute("src") !== previous',
        arg=before, timeout=6000)
    player.locator('.play-toggle').click()
    before = player.locator('img').get_attribute('src')
    page.wait_for_timeout(1250)
    assert player.locator('img').get_attribute('src') == before
    player.locator('.step-forward').click()
    assert player.locator('img').get_attribute('src') != before
    page.emulate_media(reduced_motion='reduce')
    before = player.locator('img').get_attribute('src')
    page.wait_for_timeout(1250)
    assert player.locator('img').get_attribute('src') == before
    report['checks'].append('Secuencia automática, pausa, paso siguiente y movimiento reducido')

    page.emulate_media(reduced_motion='no-preference')
    player.locator('.play-toggle').click()
    page.locator('#workout-title').scroll_into_view_if_needed()
    page.wait_for_timeout(250)
    before = player.locator('img').get_attribute('src')
    page.wait_for_timeout(1250)
    assert player.locator('img').get_attribute('src') == before
    report['checks'].append('Pausa fuera de pantalla')

    # Probar también las demos legadas con los archivos del catálogo local.
    legacy_catalog = {**library, 'photographic': {}}
    def legacy_media(request):
        request.fulfill(json=legacy_catalog)

    page.route('**/data/movements.json', legacy_media)
    # Sprite: un único panel visible, recorrido de ida y vuelta y control manual.
    legacy_routine = next(r for r in catalog['routines'] if r['id'] == 'rutina-masculina-2')
    page.goto(route(legacy_routine, legacy_routine['days'][1]), wait_until='networkidle')
    sprite = page.locator('.sequence-window').first
    sprite.scroll_into_view_if_needed()
    figure = sprite.locator('..').locator('..')
    page.wait_for_timeout(1300)
    figure.locator('.play-toggle').click()
    image = sprite.locator('img')
    old = image.evaluate('(el)=>el.style.transform')
    figure.locator('.step-forward').click()
    assert image.evaluate('(el)=>el.style.transform') != old
    assert sprite.evaluate('(el)=>getComputedStyle(el).overflow') == 'hidden'
    report['checks'].append('Hoja secuencial recortada: una posición visible y avance manual')

    # Combinación: cada componente mantiene su demostración e indicaciones.
    r = next(r for r in catalog['routines'] if r['id'] == 'rutina-masculina-4')
    page.goto(route(r, r['days'][0]), wait_until='networkidle')
    selector = page.locator('.part-select').first
    selector.select_option('1')
    assert selector.locator('option:checked').inner_text().startswith('2.')
    report['checks'].append('Selector del movimiento de una combinación')

    # MP4 de la muestra original, con el mismo control de reproducción.
    page.goto(route(r, r['days'][1]), wait_until='networkidle')
    video = page.locator('video').first
    video.scroll_into_view_if_needed()
    page.wait_for_function('document.querySelector("video").currentTime > 0')
    figure = video.locator('..').locator('..')
    figure.locator('.play-toggle').click()
    assert video.evaluate('(el)=>el.paused')
    assert video.evaluate('(el)=>el.muted && el.loop && el.hasAttribute("playsinline")')
    report['checks'].append('MP4 del GIF original: reproducción, silencio y pausa')

    page.unroute('**/data/movements.json', legacy_media)
    photos = library.get('photographic', {})
    if photos:
        context = browser.new_context(viewport={'width': 390, 'height': 844}, reduced_motion='reduce', has_touch=True)
        photo_page = context.new_page()
        requests = []
        photo_page.on('request', lambda request: requests.append(request.url))
        photo_page.on('pageerror', lambda error: errors.append(str(error)))
        candidates = [
            (routine, day, exercise, photo)
            for routine in catalog['routines']
            for day in routine['days']
            for exercise in day['exercises']
            for ids in [library['mapping'].get(exercise['key'], [])] if len(ids) == 1
            for photo in [photos.get(ids[0])]
            if photo and (not photo.get('keys') or exercise['key'] in photo['keys'])
        ]
        for photo_routine, photo_day, exercise, photo in candidates:
            photo_page.goto(route(photo_routine, photo_day), wait_until='networkidle')
            first_load = [url for url in requests if '/fotorrealista/' in url]
            assert len(first_load) <= 1 and all(url.endswith(photo['frames'][0]) for url in first_load)
            player = photo_page.locator(f'[data-player="{exercise["id"]}"]')
            player.locator('.visual-stage').scroll_into_view_if_needed()
            image = player.locator('.visual-stage img')
            expect(image).to_have_attribute('src', photo['frames'][0])
            image.evaluate('(el)=>el.decode()')
            assert image.get_attribute('src') == photo['frames'][0]
            assert hero_dimensions(image) == [photo['width'], photo['height']]
            for url in requests:
                assert not any(url.endswith(frame) for frame in photo['frames'][1:])
            player.get_by_role('button', name='Posición siguiente').focus()
            photo_page.keyboard.press('Enter')
            expect(image).to_have_attribute('src', photo['frames'][1])
            player.get_by_role('button', name='Posición anterior').click()
            expect(image).to_have_attribute('src', photo['frames'][0])
            player.get_by_text('Ver todas las posiciones').click()
            expect(player.locator('.frame-gallery li')).to_have_count(len(photo['frames']))
            for frame_image in player.locator('.frame-gallery img').all():
                frame_image.evaluate('(el)=>el.decode()')
            thumbnail = player.locator('.frame-gallery button').last
            thumbnail.click()
            expect(image).to_have_attribute('src', photo['frames'][-1])
            expect(thumbnail).to_have_attribute('aria-current', 'true')
            player.locator('.play-toggle').click()
            automatic = photo['frames'][0] if photo.get('cycle') else photo['frames'][-2]
            expect(image).to_have_attribute('src', automatic)
            player.locator('.play-toggle').click()
            photo_page.wait_for_timeout(1700)
            assert image.get_attribute('src') == automatic
            no_overflow(photo_page)
            photo_page.screenshot(path=str(OUT / 'secuencia-fotorrealista-390.png'))
            break
        else:
            raise AssertionError('Falta un ejercicio con secuencia fotorrealista para verificar')
        context.close()
        report['checks'].append('Secuencia fotorrealista: carga diferida, movimiento reducido, teclado, galería y pausa')

    for width in [375, 390, 768, 1024, 1440]:
        page.set_viewport_size({'width': width, 'height': 900})
        page.goto(BASE, wait_until='networkidle')
        no_overflow(page)
        page.screenshot(path=str(OUT / f'home-{width}.png'), full_page=True)
        page.keyboard.press('Tab')
        assert page.locator('.skip-link').evaluate('(el)=>el===document.activeElement')
        page.keyboard.press('Enter')
        page.goto(route(r, r['days'][0]), wait_until='networkidle')
        no_overflow(page)
        for figure in page.locator('[data-player]').all():
            figure.scroll_into_view_if_needed()
            for image in figure.locator('.visual-stage img').all():
                expect(image).to_have_attribute('src', re.compile('.+'))
                image.evaluate('(el)=>el.decode()')
        page.emulate_media(reduced_motion='reduce')
        page.screenshot(path=str(OUT / f'day-{width}.png'), full_page=True)
        no_overflow(page)
        checked = 0
        for routine in catalog['routines']:
            for day in routine['days']:
                response = page.goto(route(routine, day), wait_until='domcontentloaded')
                assert response and (response.ok or response.status == 304)
                expect(page.locator('.exercise h3')).to_have_text([e['name'] for e in day['exercises']])
                no_overflow(page)
                checked += len(day['exercises'])
        report['viewports'].append({'width': width, 'overflow': False, 'keyboardSkip': True, 'entries': checked})
    assert not errors, errors
    report['javascriptErrors'] = errors
    report['webkitAvailable'] = Path(p.webkit.executable_path).exists()
    report['checks'].append('Cinco anchos, imágenes decodificadas y enlace de salto con teclado')
    browser.close()

(OUT / 'results.json').write_text(json.dumps(report, ensure_ascii=False, indent=2))
print(json.dumps(report, ensure_ascii=False, indent=2))
