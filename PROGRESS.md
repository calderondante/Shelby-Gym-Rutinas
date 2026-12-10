# Catálogo visual de Shelby Gym Rutinas

Rama de trabajo [catalogo-visual](https://github.com/calderondante/Shelby-Gym-Rutinas/tree/catalogo-visual). El último commit de respaldo se consulta en el [historial remoto de la rama](https://github.com/calderondante/Shelby-Gym-Rutinas/commits/catalogo-visual/). Base verificada en GitHub: `main` en `8752e97` y la publicación existente en `gh-pages` en `5be6495`.

## Inventario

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

## Movimientos pendientes de secuencia o de ampliar su alcance

La tabla cuenta apariciones por movimiento, incluidos los componentes de combinaciones. Si una secuencia existe para ciertas variantes, la fila solo cuenta las variantes sin cubrir. Los nombres sin correspondencia se detallan en [Revisión con el entrenador](docs/REVISION_ENTRENADOR.md).

| Movimiento | ID de catálogo | Apariciones pendientes |
| --- | --- | ---: |
| Abdominal corto en colchoneta | `shelby-crunch` | 15 |
| Elevación de piernas en colchoneta | `shelby-elevacion-piernas` | 13 |
| Patada de glúteos en máquina | `shelby-gluteos-maquina` | 6 |
| Tirón a la nuca | `shelby-lat-nuca` | 4 |
| Press de hombros con mancuernas | `0012` | 3 |
| Pullover con mancuerna | `0079` | 3 |
| Patada de tríceps con mancuerna | `0204` | 3 |
| Pantorrillas en prensa | `0273` | 3 |
| Abdominal en banco declinado | `0292` | 3 |
| Remo con mancuerna a un brazo | `original-remo` | 3 |
| Prensa vertical a 90° | `shelby-prensa-vertical` | 3 |
| Giro en disco / twister | `shelby-twister` | 3 |
| Press de hombros en máquina | `0003` | 2 |
| Encogimiento de hombros | `0005` | 2 |
| Encogimiento con barra | `0030` | 2 |
| Press de pecho con barra en banco plano | `0042` | 2 |
| Apertura declinada con mancuernas | `0053` | 2 |
| Apertura plana con mancuernas | `0056` | 2 |
| Dorsalera con agarre invertido | `0093` | 2 |
| Sentadilla hack en máquina | `0123` | 2 |
| Abductores sentado en máquina | `0156` | 2 |
| Aductores sentado en máquina | `0157` | 2 |
| Fondos en banco para tríceps | `0162` | 2 |
| Curl concentrado | `0220` | 2 |
| Scott con mancuerna a un brazo | `0237` | 2 |
| Press de hombros con barra | `0004` | 1 |
| Vuelo posterior a un brazo en polea | `0017` | 1 |
| Remo en polea baja | `0025` | 1 |
| Fondos en paralelas para pecho | `0054` | 1 |
| Dominada con agarre abierto | `0087` | 1 |
| Hiperextensiones | `0103` | 1 |
| Espinales en colchoneta | `0105` | 1 |
| Peso muerto con mancuernas | `0107` | 1 |
| Prensa con pies juntos | `0143` | 1 |
| Extensión cruzada de tríceps acostado | `0182` | 1 |
| Francés con barra en banco | `0183` | 1 |
| Curl Scott en máquina | `0236` | 1 |
| Abducción de cadera con tobillera | `shelby-abduccion-polea` | 1 |
| Elevación de pelvis en máquina | `shelby-elevacion-pelvis-maquina` | 1 |
| Estocada hacia adelante | `shelby-estocada` | 1 |
| Flexión femoral en polea baja | `shelby-femoral-polea` | 1 |
| Francés de pie en polea | `shelby-frances-polea` | 1 |
| Dorsalera alta al pecho | `shelby-lat-pecho` | 1 |
| Martillo sentado a dos manos | `shelby-martillo-sentado` | 1 |
| Prensa horizontal | `shelby-prensa-horizontal` | 1 |
| Remo en polea baja con agarre abierto | `shelby-remo-polea-abierto` | 1 |
