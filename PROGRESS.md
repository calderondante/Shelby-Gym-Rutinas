# Catálogo visual de Shelby Gym Rutinas

Rama de trabajo [catalogo-visual](https://github.com/calderondante/Shelby-Gym-Rutinas/tree/catalogo-visual). El último commit de respaldo se consulta en el [historial remoto de la rama](https://github.com/calderondante/Shelby-Gym-Rutinas/commits/catalogo-visual/). Base verificada en GitHub: `main` en `8752e97` y la publicación existente en `gh-pages` en `5be6495`.

## Corrección de press en máquina · 11/12/2026

La foto aportada por el responsable confirmó el equipo para el press de pecho plano e inclinado. Se ilustraron las dos posiciones del banco con tres fotogramas por variante y la máquina roja de palancas. El cambio cubre las tres apariciones de «Press inclinado en maquina» y «Press banco plano» en Femenina 1, día 1. Las variantes explícitas con barra, las de hombros y las de Smith mantienen sus correspondencias. La confirmación del equipo y la revisión visual de las seis imágenes quedan registradas por separado de la revisión técnica del entrenador.

Cobertura de 299 de 301 entradas, con 104 secuencias y 315 WebP. Chromium comprobó las 14 rutinas, 40 sesiones y 301 entradas en cinco anchos. El recorrido específico cargó las dos secuencias nuevas y comprobó las correspondencias de barra, hombros y Smith.

## Punto de partida en 2de3609

- La planilla conserva **14 rutinas, 40 sesiones y 301 entradas**. Hay **187 nombres normalizados**. De esos, 152 tienen una correspondencia en el catálogo de **78 movimientos canónicos**. Los 35 nombres sin correspondencia aparecen en 45 entradas y mantienen el seguimiento en [Revisión con el entrenador](docs/REVISION_ENTRENADOR.md).
- Un movimiento puede aparecer con varios nombres. Una combinación puede requerir más de un movimiento. La cobertura completa exige una secuencia fotorrealista para cada componente de la entrada.
- La correspondencia existente está en `data/aliases.json` y `data/combinations.json`. Las secuencias aprobadas en la revisión visual del proyecto se declaran por movimiento en `data/photographic-sequences.json`. El campo opcional `keys` limita la secuencia a variantes de la planilla identificadas con suficiente precisión.
- “Elevación de piernas cortos en colchoneta”, “Abdominales” y “Flexiones en banco” conservan sus recursos previos. Confirmar la variante antes de extender las secuencias nuevas a esos nombres.

## Lote 1

**10 secuencias generadas, revisadas visualmente e integradas.** Son 30 WebP de 640 × 640. Cobertura completa en **60 de 301 entradas (19,9 %)** y parcial en otras 6 combinaciones.

| Movimiento | ID |
| --- | --- |
| Abdominal corto en colchoneta | `shelby-crunch` |
| Elevación de piernas en colchoneta | `shelby-elevacion-piernas` |
| Vuelos laterales con mancuernas | `0018` |
| Extensión de cuádriceps en camilla | `0142` |
| Flexión de femorales en camilla | `0117` |
| Fondos en banco para tríceps | `0162` |
| Tríceps en polea alta con barra | `0205` |
| Curl de bíceps con barra | `0211` |
| Press plano con mancuernas | `0055` |
| Sentadilla con barra | `0122` |

La revisión comparó postura, articulaciones, agarres, equipo y continuidad de los paneles con las indicaciones del catálogo. Las secuencias incorporadas quedan pendientes de revisión de un entrenador. La primera propuesta de remo en polea baja se descartó por escasa diferencia entre las dos últimas posiciones.

## Lote 2

Cuatro secuencias integradas tras comprobar la trayectoria, el agarre y el equipo. Las siete entradas de adaptación ya tienen secuencia fotorrealista.

| Movimiento | ID |
| --- | --- |
| Dorsalera alta al pecho | `shelby-lat-pecho` |
| Curl alternado con mancuernas | `0223` |
| Tríceps con soga en polea | `0206` |
| Pantorrillas sentado en máquina | `0279` |

**Acumulado:** 14 secuencias integradas y 42 imágenes WebP. Cobertura completa en **79 de 301 entradas (26,2 %)**, más 5 combinaciones parciales. La propuesta de pantorrillas de pie con apoyo manual se descartó porque el movimiento documentado usa una máquina con almohadillas.

## Lote 3

Once secuencias integradas. «Bíceps con romana» se incorporó como un movimiento propio con barra de asas paralelas. El agarre y el implemento se incluyen en la revisión pendiente del entrenador. Se mantuvo separado de la variante con banco Scott.

| Movimiento | ID |
| --- | --- |
| Remo en polea baja | `0025` |
| Pantorrillas de pie en máquina | `0282` |
| Press de hombros con mancuernas | `0012` |
| Elevación frontal con mancuernas | `0010` |
| Elevación frontal con barra | `0007` |
| Curl martillo alternado | `0213` |
| Press inclinado con barra | `0043` |
| Peso muerto con barra | `0099` |
| Inclinación lateral con mancuerna | `0294` |
| Extensión de tríceps con mancuerna de pie | `0198` |
| Curl de bíceps con barra romana | `shelby-biceps-romana` |

**Acumulado:** 25 secuencias integradas y 75 imágenes WebP. Cobertura completa en **119 de 301 entradas (39,5 %)**, más 4 combinaciones parciales. Las correspondencias ambiguas conservan los recursos previos hasta confirmar la variante. El press de hombros se limita a la indicación expresa de hombros y a las combinaciones que lo especifican por contexto.

## Lote 4

Siete secuencias integradas. Se regeneraron las aperturas inclinadas y el peck deck para mantener el ángulo de los codos y los apoyos. El puente de glúteos actualiza un movimiento que ya contaba con un MP4.

| Movimiento | ID |
| --- | --- |
| Copa de tríceps con mancuerna | `0194` |
| Tirón al pecho con triángulo | `0096` |
| Peck deck | `0047` |
| Remo con dos mancuernas | `shelby-remo-dos-mancuernas` |
| Sentadilla sumo con disco | `shelby-sumo-disco` |
| Apertura inclinada con mancuernas | `0062` |
| Elevación de pelvis en colchoneta | `original-puente` |

**Acumulado:** 32 secuencias integradas y 96 imágenes WebP. Cobertura completa en **138 de 301 entradas (45,8 %)**, más 4 combinaciones parciales.

## Lote 5

Seis secuencias integradas después de revisar sostén, recorrido y correspondencia. Quedaron pendientes el press plano con barra por falta de una vista clara del agarre y el recorrido, el pullover por variación del ángulo de codos, y la patada de glúteos en máquina por discontinuidad del mecanismo. La patada de tríceps generada usaba apoyo en banco. Se reserva para una variante que indique ese apoyo.

| Movimiento | ID |
| --- | --- |
| Vuelos posteriores con mancuernas en banco | `0023` |
| Prensa de piernas a 45° | `0127` |
| Sentadilla en Smith | `0124` |
| Press inclinado en máquina | `0084` |
| Remo al mentón con barra | `0014` |
| Patada de glúteos en polea baja | `0112` |

**Acumulado:** 48 composiciones de tres paneles generadas, 38 secuencias revisadas e integradas y 114 WebP publicados en la rama. Cobertura completa en **165 de 301 entradas (54,8 %)**, más una combinación parcial. Las 14 rutinas tienen al menos una entrada fotorrealista. Los archivos nuevos suman 2,97 MB, con un máximo de 41,8 kB por fotograma.

**Próxima tarea.** Regenerar la patada de glúteos en máquina con una palanca fija y un punto de giro visible, y confirmar qué variantes describen «Abdominales» y «Elevación de piernas cortos en colchoneta» en la planilla. Esas variantes reúnen 28 apariciones y conservan sus demostraciones previas.

## Lote 6

Ocho secuencias integradas. Se resolvieron dos patrones de alias consultando la dosificación y el orden de la planilla. «Elevación de piernas + cortos en colchoneta» nombra dos ejercicios, separados por el signo más en el PDF. Se aplican las dos demostraciones existentes a sus 13 apariciones. En los días mixtos, «Press con mancuernas» aparece después del bloque de pecho y antes de vuelos laterales, dentro del bloque de hombros. «Press c/mancuernas» también se indica en un día dedicado a hombros.

| Movimiento | ID |
| --- | --- |
| Pullover con mancuerna | `0079` |
| Press plano con barra | `0042` |
| Patada de tríceps de pie | `0204` |
| Remo con mancuerna a un brazo | `original-remo` |
| Prensa vertical a 90° | `shelby-prensa-vertical` |
| Sentadilla hack en máquina | `0123` |
| Dorsalera con agarre invertido | `0093` |
| Press de hombros en máquina | `0003` |

**Acumulado del lote 6:** 46 secuencias, 138 WebP, 200 de 301 entradas completas (66,4 %) y 2 parciales. Se retiraron las demostraciones asignadas por suposición a «Abdominales», «Flexiones en banco», «Tríceps flexiones en banco» y «Dorsalera baja». Sus prescripciones se conservan y las variantes deben confirmarse.

Los intentos rechazados y sus motivos se detallan en [Generaciones visuales](docs/GENERACIONES_VISUALES.md).

## Lote 7

Once secuencias integradas para hombros, pecho, espalda baja, cadera y brazos. Se incorporó el **Curl Scott con barra romana** como movimiento propio y se mantuvo separado del curl de pie. Los apoyos internos distinguen la máquina de aducción de la de abducción.

- `0005`, `0030`, `0156`, `0157`, `0220`, `0237`, `shelby-romano-scott`, `0004`, `0017`, `0054`, `0107`.

**Acumulado del lote 7:** 57 secuencias, 171 WebP, 216 de 301 entradas completas (71,8 %) y 2 parciales. Chromium decodificó los 171 archivos. Axe-core volvió a pasar en las cuatro rutas revisadas.

## Lote 8

Once secuencias integradas. El giro en disco usa cuatro fotogramas en orden cíclico para mostrar el centro y ambos lados. La selección conserva fases bien diferenciadas, continuidad de apoyo y una pausa más larga en los extremos del recorrido.

- `0105`, `0183`, `0236`, `shelby-femoral-polea`, `shelby-frances-polea`, `shelby-prensa-horizontal`, `shelby-elevacion-pelvis-maquina`, `shelby-martillo-sentado`, `shelby-remo-polea-abierto`, `shelby-abduccion-polea` y `shelby-twister`.

**Acumulado del lote 8:** 68 secuencias, 205 WebP, 228 de 301 entradas completas (75,7 %) y 2 parciales. La suite de Chromium pasó las 40 sesiones en cinco anchos.

## Lote 9

Once secuencias integradas. La sentadilla guiada, la prensa a 45° y el curl con barra Z muestran por separado las variantes abiertas y cerradas indicadas en la planilla. El nuevo encuadre de la patada de glúteos muestra la palanca y su pivote de forma consistente.

- `shelby-gluteos-maquina`, `shelby-lat-nuca`, `0143`, `shelby-prensa-45-abierta`, `shelby-smith-abierta`, `shelby-smith-cerrada`, `shelby-ez-abierto`, `shelby-ez-cerrado`, `0056`, `0053` y `0182`.

**Acumulado del lote 9:** 79 secuencias, 238 WebP, 247 de 301 entradas completas (82,1 %) y 1 parcial. Chromium decodificó los 238 archivos y axe-core pasó en las cuatro rutas comprobadas.

## Lote 10

Ocho secuencias nuevas para pantorrillas en prensa, dominada abierta, hiperextensiones, abdominal en banco declinado, estocada de cuatro fases, remo unilateral guiado, abducción y aducción en máquina multicadera. Se extendió la secuencia de dorsalera al sinónimo «Tirones al pecho», con la trayectoria frontal que explicita la entrada. Se renovaron también el tirón con triángulo y la extensión de tríceps de pie para distinguir mejor la fase intermedia.

**Fase final:** 66 composiciones generadas. La revisión aceptó 49 secuencias nuevas y dos reemplazos. Los 149 fotogramas nuevos y los seis de reemplazo se guardaron en WebP. Quedan **87 movimientos canónicos con demostración fotorrealista** y **263 WebP** en el catálogo. Las **258 de 301 entradas completas** representan el **85,7 %**. Hay cero entradas parciales y 43 sin demostración que corresponden a 32 nombres por aclarar. Las 87 secuencias requieren validación técnica del entrenador.

**Próxima tarea.** Pedir las precisiones del [documento de revisión](docs/REVISION_ENTRENADOR.md), empezando por «Femorales con mancuernas», «Femorales con barra» y «Curl parado», que suman 11 apariciones.

## Agregar una secuencia

Generar una hoja de 3 a 5 paneles con el mismo encuadre, atleta y equipo. Comprobar manualmente cada posición y cortar los paneles sin modificar los apoyos o el cuerpo. Guardar WebP de las mismas dimensiones en `public/media/fotorrealista/<id>/`. Registrar archivos, etiquetas, dimensiones, procedencia y alcance en `data/photographic-sequences.json`. Ejecutar `node scripts/build.mjs`, `node scripts/check.mjs` y el QA documentado en [README](README.md). Hacer commit y push del lote a `catalogo-visual`.

## Validación y rendimiento

Se verificaron las 40 rutas de sesión y las 301 entradas en Chromium. La comprobación de interfaz cubre anchos de 375, 390, 768, 1024 y 1440 px, teclado, reflujo con zoom CSS al 200 %, reproducción, pausa, galería, movimiento reducido, cambio de componente y guardado local. La inspección visual usa capturas reales de Chromium. La auditoría automática usa axe-core 4.11.0 en inicio, adaptación, una sesión con combinaciones y créditos. Terminó sin infracciones ni comprobaciones incompletas en esas rutas. Chromium decodificó los 114 WebP. La demo HTML pasó la prueba sin conexión y el ZIP pasó la verificación de integridad. Falta validar en WebKit y en dispositivos físicos.

La medición de referencia compara `8752e97` con el lote 5 en la ruta de adaptación. Son medianas de tres ejecuciones a 390 × 844 px, caché fría, movimiento reducido, 150 ms de latencia y 1,6 Mb/s de descarga. Los bytes corresponden al cuerpo codificado de los recursos HTTP.

| Métrica | Base | Lote 5 |
| --- | ---: | ---: |
| Medios descargados antes de desplazarse | 210 kB | 39 kB |
| Descarga inicial de recursos | 408 kB | 269 kB |
| Tiempo hasta que aparece la ficha del primer ejercicio | 2.090 ms | 2.002 ms |
| Tiempo desde desplazarse hasta decodificar la primera imagen | 44 ms | 447 ms |
| Medios tras llevar el primer ejercicio a pantalla | 210 kB | 63 kB |

La secuencia empieza a solicitar archivos al entrar en pantalla. La aplicación precarga solo la primera imagen del siguiente movimiento y omite esa precarga con ahorro de datos o conexiones 2G. Se comprobó que la ruta de adaptación solicita cero WebP fotorrealistas antes de desplazarse y que, con movimiento reducido, solicita uno con ahorro de datos y dos sin ahorro al mostrar el primer ejercicio.

## Rendimiento de la fase final

Medianas de tres ejecuciones en Chromium a 390 × 844 px, caché fría, movimiento reducido, 150 ms de latencia y descarga simulada de 1,6 Mb/s. En cada prueba se simuló una aproximación a 320 px del ejercicio durante 365 ms y luego se midió la espera al entrar en pantalla.

| Métrica | Adaptación, 2de3609 | Adaptación, fase final | Sesión de 13 ejercicios, 2de3609 | Sesión de 13 ejercicios, fase final |
| --- | ---: | ---: | ---: | ---: |
| Medios al abrir | 39 kB | 39 kB | 39 kB | 39 kB |
| WebP fotorrealistas al abrir | 0 | 0 | 0 | 0 |
| Espera de la primera imagen al llegar | 456 ms | 18 ms | 492 ms | 35 ms |
| Medios después de llegar | 91 kB | 63 kB | 96 kB | 72 kB |
| Mayor intervalo entre fotogramas al desplazar, mediana | 17 ms | 17 ms | 17 ms | 17 ms |

La fase final limita la precarga al primer fotograma de una demostración que está a punto de entrar en pantalla. Con ahorro de datos o red 2G espera a que el ejercicio sea visible. Los fotogramas se muestran sin fundidos. Se mantienen más tiempo al inicio y final y el giro en disco y la estocada siguen ciclos de cuatro posiciones.

La validación usa Chromium y axe-core. Firefox y WebKit no estaban instalados y sus servidores de descarga devolvieron un bloqueo de red. Queda pendiente probar dispositivos físicos.

## Cobertura por rutina

| Rutina | Cobertura completa | Sin demostración | Porcentaje |
| --- | ---: | ---: | ---: |
| Adaptación | 7/7 | 0 | 100 % |
| Rutina masculina 1 | 15/17 | 2 | 88,2 % |
| Rutina femenina 1 | 18/21 | 3 | 85,7 % |
| Rutina masculina 2 | 24/26 | 2 | 92,3 % |
| Rutina femenina 2 | 18/23 | 5 | 78,3 % |
| Rutina masculina 3 | 24/25 | 1 | 96 % |
| Rutina femenina 3 | 22/26 | 4 | 84,6 % |
| Rutina masculina 4 | 19/24 | 5 | 79,2 % |
| Rutina femenina 4 | 15/20 | 5 | 75 % |
| Rutina masculina 5 | 15/18 | 3 | 83,3 % |
| Rutina femenina 5 | 18/22 | 4 | 81,8 % |
| Rutina masculina 6 | 25/29 | 4 | 86,2 % |
| Rutina femenina 6 | 15/16 | 1 | 93,8 % |
| Rutina masculina 7 | 23/27 | 4 | 85,2 % |
| **Total** | **258/301** | **43** | **85,7 %** |

## Vista previa en línea

La [vista previa de producción visual](https://calderondante.github.io/Shelby-Gym-Rutinas/preview/catalogo-visual/) se publicó en un subdirectorio de Pages desde `328b32d`. El commit de Pages `f29f4b4` añade exclusivamente archivos del catálogo dentro de ese prefijo. Se comprobó la coincidencia de los 175 archivos de la raíz estable con la publicación anterior. El progreso local de la vista previa usa una clave propia.

La comprobación pública de Pages compara por HTTP el catálogo y cinco recursos de referencia con los archivos de la rama de trabajo. Para validar la vista previa como sitio, la suite completa también se ejecutó en el mismo prefijo de ruta.

## Fase III · revisión técnica y entrenamiento activo

La herramienta independiente de revisión reúne las 87 secuencias y los 32 nombres que requieren confirmación. Registra respuestas y aclaraciones en el dispositivo y las exporta a CSV. La versión técnica de cada ficha cambia cuando se actualizan sus imágenes o indicaciones.

La lectura de las dosis permitió mostrar los cortitos en colchoneta de «Abdominales» y el peck deck de «Press inclinado + peck deck». Son tres apariciones con cobertura parcial. Los componentes por confirmar conservan la nota pendiente y la dosis íntegra de la planilla. Por ahora siguen completas 258 de 301 entradas.

En el recorrido móvil, la barra inferior permite pasar de ejercicio y marcarlo durante la sesión. El inicio recupera la última sesión y el selector de días muestra el progreso. Chromium comprobó los controles táctiles, la reanudación, el formulario del entrenador, el CSV y los cinco anchos. El texto reextraído del PDF reimporta exactamente las rutinas y prescripciones existentes.

## Fase III · Catálogo y revisión técnica

Las 87 secuencias integradas fueron inspeccionadas fotograma por fotograma en hojas de contacto. Luego de los reemplazos quedaron 78 aprobadas en revisión visual interna, 8 señaladas para consulta técnica específica y 1 con ajuste de presentación aplicado que queda en observación. La validación del entrenador sigue pendiente para las 87. Los [hallazgos por secuencia](public/revision/auditoria.json) incluyen problemas de encuadre, recorrido, agarre y equipo.

Se generaron 17 composiciones. Se aceptaron 3 reemplazos para el catálogo del alumno, con 9 WebP nuevos. Se agregaron 11 opciones de revisión, con 35 WebP independientes, en la herramienta del entrenador. Se rechazaron 3 composiciones y se [registraron sus motivos](docs/GENERACIONES_VISUALES.md#fase-iii). Las opciones de revisión permanecen separadas de las rutinas. El [inventario de ejercicios](docs/REVISION_ENTRENADOR.md) conserva 14 casos B y 18 casos C. Dos componentes de nivel A permitieron recuperar 3 apariciones parciales.

| Rutina | Completas | Parciales | Sin demostración |
| --- | ---: | ---: | ---: |
| Adaptación | 7/7 | 0 | 0 |
| Masculina 1 | 15/17 | 0 | 2 |
| Femenina 1 | 18/21 | 0 | 3 |
| Masculina 2 | 24/26 | 0 | 2 |
| Femenina 2 | 18/23 | 0 | 5 |
| Masculina 3 | 24/25 | 1 | 0 |
| Femenina 3 | 22/26 | 0 | 4 |
| Masculina 4 | 19/24 | 0 | 5 |
| Femenina 4 | 15/20 | 0 | 5 |
| Masculina 5 | 15/18 | 1 | 2 |
| Femenina 5 | 18/22 | 1 | 3 |
| Masculina 6 | 25/29 | 0 | 4 |
| Femenina 6 | 15/16 | 0 | 1 |
| Masculina 7 | 23/27 | 0 | 4 |
| **Total** | **258/301 (85,7 %)** | **3** | **40** |

La aplicación mantiene la precarga en las cercanías y la pausa fuera de pantalla. En la galería cada miniatura permite seleccionar esa posición. Pantorrillas en prensa conserva el encuadre previo con más tiempo de lectura en los extremos. La comparación contra `39e00fd` usó Chromium, 390 × 844 px, caché fría, latencia de 150 ms, bajada de 1,6 Mb/s y movimiento reducido. Ambas versiones enviaron 39.117 bytes de medios sin cartillas fotorrealistas en la carga inicial. En dos tandas de tres ejecuciones por versión, las medianas de scroll a decodificación variaron de 28–31 ms a 23–34 ms en adaptación y de 27 ms a 27–34 ms en la sesión de 13 ejercicios. El máximo intervalo mediano entre cuadros de scroll fue 17 ms en ambas versiones. El JavaScript de rutinas pasó de 24,4 kB a 29,2 kB sin añadir dependencias.

La reimportación del PDF produjo el mismo catálogo de 301 entradas, con nombres, orden y dosis idénticos. Chromium verificó las 40 sesiones y las 301 entradas en cada uno de los cinco anchos de 375, 390, 768, 1024 y 1440 px, sin desborde horizontal ni excepciones JavaScript. También ejecutó las pruebas de navegación, pausa, teclado, galería, movimiento reducido, persistencia y exportación. Las 263 imágenes de rutinas y 35 opciones se decodificaron. Axe-core revisó seis pantallas o estados sin detectar infracciones automáticas. Las descargas locales de Firefox y WebKit recibieron HTTP 403 en el proxy. El flujo de GitHub Actions incluye pruebas de ambos motores en su entorno.

El reproductor de revisión mantiene el encuadre cuadrado también en pantalla angosta y respeta los tiempos de cada etapa del catálogo. La reproducción espera a que se decodifiquen las posiciones al pulsar «Reproducir». Chromium verificó el avance automático y la pausa en la vista de revisión. La comprobación HTTP de Pages se ejecuta aparte de Firefox y WebKit. Tras fallar la instalación directa de estos dos motores, se configuró la imagen oficial de Playwright que los incluye.

## Cierre de la edición pública

El responsable aprobó la dirección visual y autorizó elegir variantes convencionales compatibles con el PDF y publicar tras las pruebas. Esta aprobación corresponde al proyecto y a las demostraciones que observó. La revisión técnica interna y las respuestas profesionales siguen registrándose por separado.

El primer lote recuperó ocho secuencias candidatas e incorporó 22 nombres. Las tres apariciones parciales quedaron completas y la cobertura pasó de 258 a 290 entradas de las 301. Quedan 10 nombres sin demostración en este punto. El catálogo del alumno identifica discretamente cada variante elegida. Las decisiones y su motivo figuran en [variantes ilustrativas](docs/VARIANTES_ILUSTRATIVAS.md).

El lote final agregó ocho secuencias nuevas y resolvió ocho nombres más. La edición quedó en **299 de 301 entradas completas (99,3 %)**, 103 secuencias fotorrealistas y 312 WebP. Adaptación, Femenina 1 a 5 y Masculina 1 a 6 quedaron completas. Femenina 6 mantiene «Exprimida» y Masculina 7 mantiene «Empuje» en consulta. Pantorrillas en prensa recibió una toma de detalle y se corrigió el orden de las posiciones de la prensa con pies altos.

La restauración de la versión anterior parte de la etiqueta remota `rutinas-publica-anterior-2026-12-10`, confirmada sobre `7b7e207`. La publicación utiliza la raíz y conserva las rutas independientes de vista previa y revisión.

## Lanzamiento institucional

La nueva entrada prioriza el acceso desde celular. Presenta la adaptación, niveles orientativos, filtros, búsqueda por nombre original y acceso a la sesión anterior. El entrenamiento conserva las imágenes y simplifica las dosis, los descansos explícitos y las indicaciones esenciales. Las atribuciones están en Créditos. Se agregaron el icono derivado del logo original, metadatos para compartir, manifest y una página 404.

Los [niveles orientativos](docs/NIVELES.md) son metadatos de presentación. La planilla y el JSON de las prescripciones siguen siendo la referencia de los 301 ejercicios. La versión pública anterior se guardó en `rutinas-antes-lanzamiento-institucional-2026-12-10`.

La carga del primer fotograma sigue limitada a las demostraciones cercanas. La reproducción automática comienza cuando al menos el 40 % de la imagen está visible y respeta la preferencia de movimiento reducido. En Chromium a 390 × 844 px con caché fría y red móvil simulada, la descarga inicial de medios pasó de 39.117 a 28.114 bytes en adaptación y a 37.142 bytes en la sesión de 13 ejercicios. El máximo intervalo mediano entre cuadros durante el scroll se mantuvo en 17 ms.

El [procedimiento de Cloudflare Pages](docs/LANZAMIENTO.md) documenta la integración y la comprobación de la URL institucional. El generador de material requiere que esa URL sirva esta edición por HTTPS antes de crear un QR para imprimir. El acceso a la cuenta de Cloudflare no estuvo disponible durante la intervención.
