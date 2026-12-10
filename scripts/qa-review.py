"""Comprueba la revisión técnica y el recorrido móvil. Requiere Playwright y Chromium."""
import csv
import io
import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

base = os.environ.get('SHELBY_QA_URL', 'http://127.0.0.1:4175').rstrip('/')
review = os.environ.get('SHELBY_REVIEW_URL', base + '/revision/')
out = Path(os.environ.get('SHELBY_QA_OUTPUT', '/tmp/shelby-qa'))
out.mkdir(parents=True, exist_ok=True)
adaptation = base + '/?rutina=rutina-de-adaptacion-para-hombres-y-mujeres&dia=sesion'
errors = []

with sync_playwright() as p:
    engine = os.environ.get('SHELBY_ENGINE', 'chromium')
    options = {'executable_path': os.environ.get('SHELBY_CHROMIUM', '/usr/bin/chromium'), 'args': ['--no-sandbox']} if engine == 'chromium' else {}
    browser = getattr(p, engine).launch(**options)
    page = browser.new_page(viewport={'width': 390, 'height': 844}, reduced_motion='reduce', has_touch=True)
    page.on('pageerror', lambda error: errors.append(str(error)))

    page.goto(adaptation)
    first = page.locator('.exercise').first
    first.scroll_into_view_if_needed()
    expect(page.locator('.training-rail')).to_be_visible()
    expect(page.locator('#active-name')).to_contain_text('Camilla cuádriceps')
    page.locator('#active-done').click()
    expect(first.locator('input[type=checkbox]')).to_be_checked()
    expect(page.locator('#active-done')).to_have_attribute('aria-pressed', 'true')
    page.locator('#active-next').click()
    expect(page.locator('#active-position')).to_contain_text('Ejercicio 2')
    page.screenshot(path=str(out / 'Entrenamiento-390.png'))
    page.goto(base + '/')
    page.get_by_role('link', name='Continuar →').click()
    expect(page.locator('.exercise h3').nth(1)).to_be_focused()

    page.goto(review)
    expect(page.locator('#record')).to_be_visible()
    media = page.locator('#entries button').count()
    assert media == 87
    page.locator('#query').fill('camilla')
    page.locator('#entries button').first.click()
    expect(page.locator('#record-title')).to_be_focused()
    viewer = page.locator('.viewer').first
    frame = viewer.locator(':scope > img')
    frame.evaluate('(image) => image.decode()')
    assert frame.evaluate('(image) => Math.abs(image.height - image.width) < 2')
    initial = frame.get_attribute('src')
    viewer.get_by_role('button', name='Siguiente', exact=True).click()
    assert frame.get_attribute('src') != initial
    viewer.get_by_role('button', name='Reproducir').click()
    expect(viewer.get_by_role('button', name='Pausar')).to_be_visible()
    expect(frame).not_to_have_attribute('src', frame.get_attribute('src'), timeout=5000)
    viewer.get_by_role('button', name='Pausar').click()
    viewer.locator('summary').click()
    expect(viewer.locator('.photo-grid img').first).to_be_visible()
    assert viewer.locator('.photo-grid img').count() >= 3
    page.locator('#decision').select_option('fix')
    selected = page.locator('#record-title').inner_text()
    page.locator('#note').fill('Revisar rango y agarre.')
    page.locator('#review button[type=submit]').click()
    expect(page.locator('#save-result')).to_contain_text('guardada')

    page.reload()
    page.locator('#query').fill(selected)
    expect(page.locator('#decision')).to_have_value('fix')
    expect(page.locator('#note')).to_have_value('Revisar rango y agarre.')
    page.get_by_role('button', name='Por aclarar').click()
    page.locator('#query').fill('')
    expect(page.locator('#entries button')).to_have_count(32)
    page.locator('#query').fill('abdominales')
    expect(page.locator('#record-title')).to_have_text('Abdominales')
    expect(page.locator('#context')).to_contain_text('¿Qué tipo de banco')
    page.locator('#appearances summary').click()
    assert page.locator('#occurrences li').count() == 2
    page.locator('#decision').select_option('correct')
    page.locator('#note').fill('Usar banco declinado.')
    page.locator('#review button[type=submit]').click()
    with page.expect_download() as export:
        page.locator('#export').click()
    content = export.value.path().read_text(encoding='utf-8-sig')
    rows = list(csv.DictReader(io.StringIO(content)))
    assert sorted(row['Estado'] for row in rows) == ['Correcto', 'Requiere corrección']
    assert any(row['Observaciones'] == 'Usar banco declinado.' for row in rows)

    page.locator('#query').fill('estocadas c/mancuernas y step')
    options = page.locator('.option > summary')
    expect(options).to_have_count(2)
    for option in options.all():
        option.click()
    expect(page.locator('.viewer')).to_have_count(2)
    for option in page.locator('.viewer').all():
        option.locator('summary').click()
        expect(option.locator('.photo-grid img')).to_have_count(4)
        for image in option.locator('.photo-grid img').all():
            image.evaluate('(img) => img.decode()')

    for width in (375, 390, 768, 1024, 1440):
        page.set_viewport_size({'width': width, 'height': 900})
        page.goto(review)
        expect(page.locator('#record')).to_be_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if width in (390, 1440):
            page.screenshot(path=str(out / f'Revision-{width}.png'))
    assert not errors, errors
    browser.close()
print('Entrenamiento activo, reanudación, revisión, aclaraciones, persistencia, exportación CSV y cinco anchos verificados.')
