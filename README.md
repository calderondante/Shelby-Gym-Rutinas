# Shelby Gym · Rutinas

Web pública estática, independiente de la administración. Incluye las **14 rutinas,
40 días/sesiones y 301 entradas de ejercicios** de `RUTINAS.pdf`, con la clasificación,
orden y dosis originales. Sin registro, backend, base de datos ni dependencias de producción.

La rama de trabajo es `catalogo-visual`. La edición pública incluye 299 de 301 entradas con demostración completa. La [guía de revisión](docs/REVISION_ENTRENADOR.md) reúne dos nombres que necesitan aclaración.

[Abrir la vista previa de rutinas](https://calderondante.github.io/Shelby-Gym-Rutinas/preview/catalogo-visual/) · [Abrir la revisión del entrenador](https://calderondante.github.io/Shelby-Gym-Rutinas/preview/entrenador/) · [Abrir la aplicación pública](https://calderondante.github.io/Shelby-Gym-Rutinas/)

## Vista previa

![Inicio de Shelby Gym](docs/qa/current/inicio-1440.png)

[Captura móvil de un ejercicio](docs/qa/current/ejercicio-390.png) ·
[Vista en los cinco tamaños](docs/qa/current/responsive-catalogo.jpg)

El repositorio muestra el código y las capturas. La vista previa navegable se prepara en GitHub Pages desde `gh-pages`; Netlify sigue
disponible como despliegue independiente usando `public/`.

## Ejecutar y comprobar

Requisitos del entorno: Python 3 y Node.js (validación, no runtime del sitio).

```sh
cd /workspace/Shelby-Gym-Rutinas
node scripts/check.mjs
node --check public/app.js
python -m http.server 4175 --bind 127.0.0.1 --directory public
```

La aplicación se sirve por HTTP; no abrir `index.html` mediante `file://`, porque
carga JSON. No necesita variables de entorno, credenciales, npm install ni build.

QA funcional, con Playwright para Python y Chromium ya instalados en este entorno:

```sh
python scripts/qa-browser.py
python scripts/qa-review.py
```

Los resultados y capturas se generan en `/tmp/shelby-qa`; se puede cambiar con
`SHELBY_QA_OUTPUT`. La URL de pruebas se cambia con `SHELBY_QA_URL`.
Ver alcance y evidencia en [QA actual](docs/QA_ACTUAL.md).

## Catálogo fotorrealista

El [registro de avance](PROGRESS.md) enumera las secuencias integradas, las variantes pendientes y la cobertura de la rama de trabajo. La rutina de adaptación es un recorrido de prueba con secuencias fotorrealistas en sus siete ejercicios. Usá los controles **Anterior** y **Siguiente** para revisar el movimiento a tu ritmo, o **Ver todas las posiciones** para comparar los fotogramas juntos.

## Actualizar rutinas

- `public/data/routines.json`: contenido separado de la presentación. Cada rutina
  contiene sus días, ejercicios ordenados, nombre original, dosis literal y página de origen.
- `data/aliases.json`: correspondencia explícita entre el nombre de la planilla y la demostración.
- `data/combinations.json`: componentes visuales de las combinaciones, sin dividir ni cambiar su dosis.
- `public/data/movements.json`: biblioteca local, instrucciones, medios, autoría y procedencia.
- `data/generated-movements.json`: registro de las ilustraciones nuevas.

Para corregir una dosis, editar la entrada correspondiente en `public/data/routines.json`,
conservar su referencia de página y registrar la corrección del entrenador. No modificar
HTML ni CSS. Las repeticiones simples y las secuencias numéricas se presentan de forma
legible; las fórmulas complejas se conservan literalmente.

Para reimportar el PDF entregado:

```sh
pdftotext -layout public/source/RUTINAS.pdf docs/source/RUTINAS.txt
python scripts/import-routines.py
node scripts/build.mjs
node scripts/check.mjs
```

La importación es deliberadamente estricta para este documento: detecta líneas no
interpretadas y conserva las dosis complejas. Si llega un PDF de otra estructura o
con más rutinas, revisar el importador y las expectativas de validación, sin descartar
líneas para lograr que pase. Reimportar reemplaza el JSON, incluidas correcciones
manuales; conservar primero esas correcciones en una fuente revisada.

Después de cambiar correspondencias o registrar ilustraciones nuevas:

```sh
node scripts/build.mjs
node scripts/check.mjs
```

Esto no descarga imágenes ni instala paquetes. Para volver a preparar desde cero los
recursos Everkinetic, consultar [Recursos](docs/RECURSOS.md). Las ilustraciones se cargan
al llegar al ejercicio, se pausan fuera de pantalla y respetan movimiento reducido.
Las combinaciones muestran una sola demostración a la vez. El avance se guarda solo
en el dispositivo y se puede deshacer; una revisión distinta del PDF no hereda marcas
viejas de ejercicios.

## Netlify separado

Usar **un sitio nuevo**, conectado a `calderondante/Shelby-Gym-Rutinas`, rama `main`.
`netlify.toml` publica únicamente `public/`, sin build, plugins ni funciones. No importar
variables, dominios o configuraciones de la administración. No requiere autenticación
ni credenciales Supabase. Los archivos `docs/`, `scripts/`, `data/` y las skills no se publican.

Antes de publicar una nueva edición, repetí las verificaciones y revisá los recorridos visuales.
La configuración está preparada; no equivale a un sitio remoto creado o publicado.

## Procedencia y límites

Origen: `calderondante/Shelby-Gym`, rama `gh-pages`, carpeta `rutinas/`.
Se conservó su historial exclusivo en la rama local `main` mediante exportación filtrada.
No se copiaron la app de gestión, datos de socios, secretos ni funciones administrativas.
La muestra original está conservada en Git y en `docs/original/` para comparación.

El PDF es la fuente de rutinas. Everkinetic aporta ilustraciones bajo CC BY-SA 4.0;
las secuencias nuevas se crearon para esta guía y se revisaron visualmente, sin
presentarlas como fotografías ni como filmaciones continuas. Créditos y condiciones
en `public/creditos.html` y [Recursos](docs/RECURSOS.md).

## Copia autocontenida y sitio estático

`python scripts/package-demo.py` genera en `/workspace/entrega-shelby/`:

- `Shelby-Gym-DEMO.html`: un archivo autocontenido con rutinas, imágenes, videos,
  planilla y créditos incluidos, preparado para descargar y abrir en Chrome/Edge de PC.
- `Shelby-Gym-Rutinas-Netlify.zip`: carpeta de la web pública lista para descomprimir
  y arrastrar a https://app.netlify.com/drop. Ese proceso crea un sitio separado.
- `LEEME.txt`: instrucciones de uso y cobertura del catálogo.

La demo se comprobó con la red desconectada, cargando su contenido en Chromium. La
política administrada del navegador de este entorno bloquea navegar a `file://`, por
lo que no se afirma una prueba directa de esa apertura aquí. No requiere un servidor
ni peticiones de datos externos para funcionar. El ZIP no contiene la administración,
secretos, datos de socios ni archivos Git. No hay un enlace público creado automáticamente:
Netlify requiere iniciar sesión en la cuenta que será dueña de ese sitio.


## Lanzamiento institucional

La configuración de Cloudflare Pages, las pruebas HTTP y la entrega de impresos están en [Alojamiento y material institucional](docs/LANZAMIENTO.md). La clasificación y los nombres visibles se explican en [Niveles orientativos](docs/NIVELES.md).

## Publicación en GitHub Pages

La raíz pública y las rutas `preview/catalogo-visual/` y `preview/entrenador/` se publican desde la rama `gh-pages`. La versión anterior a esta edición se conserva en la etiqueta [rutinas-publica-anterior-2026-12-10](https://github.com/calderondante/Shelby-Gym-Rutinas/tree/rutinas-publica-anterior-2026-12-10).

Para mantener la aplicación, guardá los cambios en `catalogo-visual` y ejecutá las pruebas. Creá una etiqueta remota del `gh-pages` que vas a sustituir. Tras comprobar el respaldo, ejecutá `python scripts/publish-pages.py --backup-tag NOMBRE_DE_LA_ETIQUETA`. El script verifica el commit de origen y genera un commit descendiente en `gh-pages` con las tres rutas. Ejecutá **Verificar el catálogo publicado en Pages** para validar el despliegue por HTTP.

`python scripts/publish-preview.py` permite actualizar las vistas independientes y conserva el árbol vigente de la raíz. La vista del entrenador también está disponible en `public/revision/` al servir el sitio local.
