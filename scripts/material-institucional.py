"""Comprueba una edición publicada y exporta QR y carteles de Shelby Gym."""
import argparse
import hashlib
import json
import re
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import urlopen

import segno
import zxingcpp
from PIL import Image, ImageDraw, ImageFont
from reportlab.lib.units import mm
from reportlab.pdfgen.canvas import Canvas

PUBLIC = Path(__file__).resolve().parents[1] / 'public'
BLACK, WHITE, RED, MUTED = '#0b0b0d', '#f5f3f1', '#ff5263', '#b7b3b5'
BOLD = 'DejaVuSans-Bold.ttf'
REGULAR = 'DejaVuSans.ttf'
PREFERRED_NAMES = ('shelbygym', 'shelby-gym', 'shelbygym-rutinas', 'shelby-rutinas')


def verify_in_browser(url, assets, executable):
    from playwright.sync_api import sync_playwright

    routes = {
        asset[:-len('index.html')] if asset.endswith('index.html') else asset:
        [200, hashlib.sha256((PUBLIC / asset).read_bytes()).hexdigest()]
        for asset in assets
    }
    routes['?rutina=rutina-femenina-2&dia=dia-1'] = routes['']
    routes['ruta-que-no-existe-shelby'] = [404, hashlib.sha256((PUBLIC / '404.html').read_bytes()).hexdigest()]
    with sync_playwright() as browser_api:
        browser = browser_api.chromium.launch(executable_path=executable, args=['--no-sandbox'])
        page = browser.new_page()
        response = page.goto(url, wait_until='domcontentloaded')
        if not response or response.status != 200 or page.url != url:
            raise ValueError('Chromium no pudo abrir la raíz pública de Shelby Gym.')
        failures = page.evaluate("""async ({ url, entries }) => {
          const failures = [];
          for (let index = 0; index < entries.length; index += 10) {
            await Promise.all(entries.slice(index, index + 10).map(async ([path, [status, expected]]) => {
              const response = await fetch(new URL(path, url));
              if (response.status !== status || !response.url.startsWith(url)) {
                failures.push(`${path || '/'} · HTTP ${response.status}`);
                return;
              }
              const bytes = await crypto.subtle.digest('SHA-256', await response.arrayBuffer());
              const hash = Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
              if (hash !== expected) failures.push(`${path || '/'} · contenido distinto al de la edición publicada`);
            }));
          }
          return failures;
        }""", {'url':url, 'entries':list(routes.items())})
        if failures:
            raise ValueError('Chromium detectó diferencias: ' + '; '.join(failures[:8]))
        print(f'Chromium comprobó {len(routes)} respuestas del sitio publicado.', flush=True)


def verify_site(url, chromium=None):
    if not re.fullmatch(r'https://[a-z0-9-]+\.pages\.dev/', url):
        raise ValueError('Usá la raíz HTTPS del proyecto de producción de Cloudflare Pages.')
    library = json.loads((PUBLIC / 'data/movements.json').read_text())
    frames = [frame for seq in library['photographic'].values() for frame in seq['frames']]
    assets = ('index.html', 'app.js', 'style.css', 'data/planes.json', 'data/routines.json',
              'data/movements.json', 'app.webmanifest', 'images/shelby-social.jpg',
              'source/RUTINAS.pdf', 'creditos.html', 'revision/index.html')
    if chromium:
        verify_in_browser(url, [*assets, *frames], chromium)
        return

    def compare(asset):
        endpoint = url + (asset[:-len('index.html')] if asset.endswith('index.html') else asset)
        try:
            with urlopen(endpoint, timeout=20) as response:
                if response.status != 200 or not response.url.startswith(url):
                    raise ValueError(f'No se pudo confirmar la URL pública de {asset}.')
                if response.read() != (PUBLIC / asset).read_bytes():
                    raise ValueError(f'El sitio publicado tiene una edición distinta para {asset}.')
        except HTTPError as error:
            details = ', '.join(
                f'{name}: {error.headers[name]}'
                for name in ('Server', 'CF-Ray', 'CF-Mitigated', 'X-Mitmproxy-Blocked-Reason')
                if name in error.headers
            )
            body = error.read(8192).decode('utf-8', errors='replace')
            title = re.search(r'<title[^>]*>([^<]{1,160})</title>', body, re.IGNORECASE)
            suffix = f' ({details})' if details else ''
            if title:
                suffix += f' [{title[1].strip()}]'
            raise ValueError(f'Error al abrir {asset}: HTTP {error.code}{suffix}') from error
        except (URLError, TimeoutError) as error:
            raise ValueError(f'Error al abrir {asset}: {error}') from error
    for asset in assets:
        compare(asset)
    with ThreadPoolExecutor(max_workers=8) as workers:
        list(workers.map(compare, frames))
    with urlopen(url + '?rutina=rutina-femenina-2&dia=dia-1', timeout=15) as response:
        if response.status != 200 or response.read() != (PUBLIC / 'index.html').read_bytes():
            raise ValueError('La sesión enlazada no sirve el sitio publicado.')
    try:
        urlopen(url + 'ruta-que-no-existe-shelby', timeout=15).close()
    except HTTPError as error:
        if error.code == 404 and error.read() == (PUBLIC / '404.html').read_bytes():
            return
    raise ValueError('El sitio no devuelve correctamente la página 404 de Shelby Gym.')


def font(size, bold=False):
    return ImageFont.truetype(BOLD if bold else REGULAR, round(size))


def headline(canvas, value, x, y, proposed_size, max_width):
    size = round(proposed_size)
    face = font(size, bold=True)
    while face.getlength(value) > max_width:
        size -= 1
        face = font(size, bold=True)
    canvas.text((x, y), value, fill=WHITE, font=face, anchor='lt')


def check_qr(image, expected):
    result = zxingcpp.read_barcode(image.convert('RGB'))
    if result is None or result.text != expected:
        raise ValueError('El decodificador no recuperó el contenido exacto del QR.')


def poster(logo, qr, url, width, height):
    page = Image.new('RGB', (width, height), BLACK)
    art = ImageDraw.Draw(page)
    left = round(width * .092)
    logo_size = round(width * .13)
    top = round(height * .071)
    page.paste(logo.resize((logo_size, logo_size), Image.Resampling.LANCZOS), (left, top))
    art.text((left + int(logo_size * 1.22), top + logo_size // 2), 'SHELBY GYM',
             fill=WHITE, font=font(width * .045, bold=True), anchor='lm')
    art.rectangle((left, round(height * .163), left + round(width * .07), round(height * .169)), fill=RED)
    headline(art, 'TU RUTINA.', left, round(height * .204), width * .114, width - 2 * left)
    headline(art, 'EN TU CELULAR.', left, round(height * .279), width * .114, width - 2 * left)
    art.text((left, round(height * .363)), 'Escaneá el código para empezar.', fill=WHITE,
             font=font(width * .039), anchor='lt')

    cells = qr.symbol_size(border=4)[0]
    scale = int(min(width * .647, height * .405)) // cells
    qr_png = BytesIO()
    qr.save(qr_png, kind='png', scale=scale, border=4, dark='#000', light='#fff')
    qr_art = Image.open(qr_png).convert('RGB')
    qr_top = round(height * .425)
    page.paste(qr_art, ((width - qr_art.width) // 2, qr_top))
    visible_url = url.removeprefix('https://').rstrip('/')
    art.text((width // 2, qr_top + qr_art.height + round(height * .025)), visible_url,
             fill=WHITE, font=font(width * .036, bold=True), anchor='mt')
    art.text((width // 2, round(height * .925)), 'Sin descarga ni registro.',
             fill=MUTED, font=font(width * .036), anchor='mt')
    check_qr(page, url)
    return page


def export_material(url, output):
    output.mkdir(parents=True, exist_ok=True)
    qr = segno.make(url, error='m', micro=False)
    for name, scale in (('Shelby-Gym-QR-impresion.png', 48), ('Shelby-Gym-QR-digital.png', 26)):
        path = output / name
        qr.save(path, scale=scale, border=4, dark='#000', light='#fff', dpi=300)
        with Image.open(path) as png:
            check_qr(png, url)
    qr.save(output / 'Shelby-Gym-QR.svg', scale=12, border=4, dark='#000', light='#fff')
    logo = Image.open(PUBLIC / 'images/icon-512.png').convert('RGB')
    for label, dimensions in (('A4', (210, 297)), ('A5', (148, 210))):
        pixels = tuple(round(size * 300 / 25.4) for size in dimensions)
        page = poster(logo, qr, url, *pixels)
        name = output / f'Shelby-Gym-Cartel-{label}.png'
        page.save(name, dpi=(300, 300), optimize=True)
        width, height = (dimension * mm for dimension in dimensions)
        pdf = Canvas(str(name.with_suffix('.pdf')), pagesize=(width, height), pageCompression=1)
        pdf.setTitle(f'Shelby Gym · Cartel {label}')
        pdf.drawImage(str(name), 0, 0, width, height)
        pdf.save()
    poster(logo, qr, url, 1080, 1920).save(output / 'Shelby-Gym-Historia-1080x1920.png', optimize=True)
    (output / 'URL-verificada.txt').write_text(url + '\n', encoding='utf-8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('url', nargs='?', help='URL en pages.dev. Si se omite, comprueba los cuatro nombres previstos.')
    parser.add_argument('--salida', type=Path, default=Path('recursos-institucionales'))
    parser.add_argument('--chromium', help='Ruta a Chromium para verificar con un navegador sin sesión.')
    args = parser.parse_args()
    urls = [args.url.rstrip('/') + '/'] if args.url else [f'https://{name}.pages.dev/' for name in PREFERRED_NAMES]
    for url in urls:
        try:
            verify_site(url, chromium=args.chromium)
        except (ValueError, URLError, TimeoutError) as error:
            print(f'{url} · {error}', flush=True)
            continue
        export_material(url, args.salida)
        print(f'URL y códigos decodificados correctamente: {url}')
        break
    else:
        parser.exit(1, 'Ninguna dirección comprobada sirve esta edición pública.\n')
