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

**Próximo lote.** Revisar vuelos posteriores, prensa a 45°, Smith, press inclinado en máquina, patada de glúteos y peso libre. Confirmar agarres y apoyos antes de incorporar.

## Agregar una secuencia

Generar una hoja de 3 a 5 paneles con el mismo encuadre, atleta y equipo. Comprobar manualmente cada posición y cortar los paneles sin modificar los apoyos o el cuerpo. Guardar WebP de las mismas dimensiones en `public/media/fotorrealista/<id>/`. Registrar archivos, etiquetas, dimensiones, procedencia y alcance en `data/photographic-sequences.json`. Ejecutar `node scripts/build.mjs`, `node scripts/check.mjs` y el QA documentado en [README](README.md). Hacer commit y push del lote a `catalogo-visual`.
