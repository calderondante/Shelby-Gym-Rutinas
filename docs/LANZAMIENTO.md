# Alojamiento y material institucional

La guía es un sitio estático. Cloudflare Pages puede servir `public/` directamente desde `catalogo-visual`. La herramienta del entrenador queda en `/revision/` y se verifica junto con el catálogo. GitHub Pages también conserva las rutas `/preview/catalogo-visual/` y `/preview/entrenador/` en su propio alojamiento.

## Alta en Cloudflare Pages

1. Abrí [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) en la cuenta de Shelby Gym. Si ya hay un proyecto Pages para `calderondante/Shelby-Gym-Rutinas`, abrí su configuración.
2. Para crear un proyecto, elegí **Create application → Pages → Connect to Git** y seleccioná solo `calderondante/Shelby-Gym-Rutinas`.
3. Elegí el primer nombre disponible en este orden. `shelbygym`, `shelby-gym`, `shelbygym-rutinas`, `shelby-rutinas`.
4. Configurá **Production branch** en `catalogo-visual`, **Framework preset** en **None**, dejá vacío **Build command**, usá `public` como **Build output directory** y dejá **Root directory** en el valor predeterminado. Guardá con **Save and Deploy**. En un proyecto existente, comprobá que los despliegues automáticos de producción estén habilitados.
5. Abrí el dominio de producción `https://NOMBRE.pages.dev/` en una ventana privada y confirmá que carga la guía. Las futuras actualizaciones de `catalogo-visual` se publican automáticamente con la integración Git habilitada.

[Documentación de integración Git de Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/git-integration/)

El progreso se guarda por origen en el navegador. El de GitHub Pages sigue asociado a su dirección original. Al abrir el dominio institucional, se comienza un registro local independiente.

## Verificación de producción y material gráfico

Ejecutá **Verificar el catálogo publicado en Pages** sobre `catalogo-visual` con destino **institucional** y la URL HTTPS de producción. La corrida comprueba que se sirve el mismo código, el catálogo, los iconos, el PDF, la página 404 y la revisión. Después genera el QR PNG y SVG, los carteles A4 y A5 a 300 DPI en PDF y PNG y la historia de 1080 × 1920 px. Verifica mediante un decodificador la URL exacta de los PNG y los carteles. El paquete aparece como **Shelby-Gym-material-institucional** en **Artifacts**.

```sh
gh workflow run verificar-vista-previa.yml --ref catalogo-visual \
  -f destino=institucional -f url_institucional=https://NOMBRE.pages.dev/
```

La misma comprobación y exportación puede ejecutarse localmente desde una red con acceso al dominio.
Si dejás el campo de URL vacío en el flujo, se comprueban los cuatro nombres sugeridos en orden.

```sh
python3 -m venv .venv
.venv/bin/pip install 'pillow>=11,<13' 'segno>=1.6,<2' 'reportlab>=4,<5' 'zxing-cpp>=2.3,<3'
.venv/bin/python scripts/material-institucional.py https://NOMBRE.pages.dev/ --salida recursos-institucionales
```

Imprimí los PDF en tamaño real. El QR es estático y conserva la dirección mientras el dominio de producción siga activo. Guardá los archivos descargados con el material del gimnasio.

## Respaldo y mantenimiento

Para actualizar los niveles, editá `public/data/planes.json`. Conservá las claves originales de las rutinas y documentá el motivo. Ejecutá `node scripts/check.mjs` y las suites de navegador antes de publicar. Para actualizar el respaldo público, seguí la [publicación en GitHub Pages](../README.md#publicación-en-github-pages).

El destino que abre un código impreso es la raíz de producción de Pages. La imagen Open Graph se sirve por HTTPS desde el respaldo público para que los clientes de mensajería reciban una referencia absoluta. El nombre y la imagen que se muestran al compartir pertenecen a Shelby Gym.
