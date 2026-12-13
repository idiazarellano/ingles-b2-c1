# Plan del temario

Cada unidad es un fichero `data/<id>.js` con la misma estructura que `data/conditionals.js`: teoría, ejercicios, etapas, juegos, misiones y simulacro opcional. El orden de las tandas sigue las prioridades del *Informe de errores sistemáticos*.

Estado: ✅ hecha · 🔨 en curso · ⏳ pendiente

## Tanda 1: tus errores más frecuentes
| # | id | Unidad | Bloque | Informe | Libros | Estado |
|---|---|---|---|---|---|---|
| 0 | cond | Conditionals & wishes | Verbos | 4 | EGU 25, 38-41; AGU 83-86 | ✅ |
| 1 | questions | Preguntas directas e indirectas | Oración | 1 ⭐ | EGU 49-51; AGU 45 | ✅ |
| 2 | subject | Sujeto obligatorio: it, there, it's de relleno | Oración | 2 | EGU 84; AGU 60-62 | ✅ |
| 3 | patterns | Verbos + estructura: -ing, to, make/let, want sb to, would rather | Verbos | 3 | EGU 53-66; AGU 33-40 | ✅ |
| 4 | perfect | Present perfect, past simple, for/since | Verbos | 4 | EGU 7-14; AGU 3-7 | ✅ |

## Tanda 2: la palabra
| # | id | Unidad | Bloque | Informe | Libros | Estado |
|---|---|---|---|---|---|---|
| 5 | prepositions | Preposiciones dependientes | Palabra | 5 | EGU 128-136; Common Mistakes | ✅ |
| 6 | determiners | Artículos, determinantes y concordancia | Palabra | 6 | EGU 68-91 | ✅ |
| 7 | falsefriends | Falsos amigos y palabras confundidas | Palabra | 7 | Common Mistakes; Vocabulary in Use | ✅ |
| 8 | phrasal | Phrasal verbs esenciales | Palabra | 3 | Phrasal Verbs in Use B2/C1 | ✅ |

## Tanda 3: pronunciación y fluidez
| # | id | Unidad | Bloque | Informe | Libros | Estado |
|---|---|---|---|---|---|---|
| 9 | vowels | Vocales: /æ ʌ ɑː/, /ɪ iː/, /ʊ uː/ | Pronunciación | 8, 8b | Pronunciation in Use B2 | ✅ |
| 10 | consonants | Consonantes: /z/ final, /ð/, finales, -ing, -ed | Pronunciación | 8, 8b | Pronunciation in Use B2/C1 | ✅ |
| 11 | fluency | Fluidez: alternativas a okay, parafrasear, ganar tiempo | Pronunciación | 9 | Passages 2; Successful Writing | ✅ |

## Tanda 4: el resto de los verbos
| # | id | Unidad | Bloque | Informe | Libros | Estado |
|---|---|---|---|---|---|---|
| 12 | narrative | Tiempos narrativos y verbos irregulares | Verbos | 4 | EGU 5-6, 15-16 | ✅ |
| 13 | future | Futuros | Verbos | — | EGU 19-25; AGU 13-17 | ✅ |
| 14 | modals | Modales: deducción, obligación, modal perfects | Verbos | — | EGU 26-37; AGU 18-28 | ✅ |
| 15 | passive | Pasiva y causativa (have sth done) | Verbos | 4 | EGU 42-46; AGU 41-44 | ✅ |
| 16 | reported | Estilo indirecto | Verbos | 1 | EGU 47-48; AGU 46-48 | ✅ |

## Tanda 5: oración compleja y léxico C1
| # | id | Unidad | Bloque | Informe | Libros | Estado |
|---|---|---|---|---|---|---|
| 17 | relatives | Oraciones de relativo | Oración | — | EGU 92-97; AGU 63-67 | ✅ |
| 18 | emphasis | Énfasis: cleft sentences e inversión | Oración | — | AGU 99-100; Destination C1 | ✅ |
| 19 | linkers | Conectores y cohesión | Oración | — | AGU 87-95; Successful Writing | ✅ |
| 20 | collocations | Colocaciones e idioms | Palabra | — | Collocations / Idioms in Use | ✅ |
| 21 | wordform | Formación de palabras (Use of English Part 3) | Palabra | — | Destination B2/C1 | ✅ |

## Cambios en el motor
- Biblioteca agrupada por bloque (Verbos, Oración, Palabra, Pronunciación).
- Quitar los textos de «prototipo con una sola unidad».
- Las pruebas de `test/check.test.js` deben recorrer todas las unidades.

## Ruta y portada
- El orden de estudio no es el de las tandas (que fue el de redacción), sino el de `data/curriculum.js`: seis capítulos, cada unidad con su «por qué ahora».
  1. Desmontar los calcos: questions, subject, patterns (informe, prioridades 1-3).
  2. Que se te entienda a la primera: vowels, consonants, fluency (prioridades 4-5).
  3. Cada tiempo en su sitio: perfect, narrative, future, cond (punto 4).
  4. Afinar la palabra: prepositions, determiners, falsefriends, phrasal (puntos 5-7).
  5. Matizar y dar la vuelta a la frase: modals, passive, reported, relatives.
  6. Registro C1 y examen: linkers, emphasis, collocations, wordform.
- Una unidad nueva se añade con su `<script>` en `index.html` y una línea en el capítulo que le toque; si falta en el temario, aparece en «Otras unidades» y la prueba avisa.
- El motor calcula el progreso solo con los ejercicios de las etapas; juegos, misiones y simulacro cuentan aparte.

## Audio grabado
- `tools/make_audio.py` graba con Kokoro (en local; voz británica `bf_emma` y americana `af_heart`, que se eligen con el botón UK / US de la cabecera) todos los textos que la web pronuncia y deja un MP3 por texto en `audio/` y el índice en `data/audio.js`. Se ejecuta con `C:\Users\ignac\Tools\kokoro\Scripts\python.exe tools\make_audio.py` y solo graba lo que falta.
- Después de añadir o cambiar una unidad hay que volver a ejecutarlo; la prueba avisa de los textos sin grabar. Un texto sin grabación suena con la voz del navegador.

## Errores habituales
- `data/errores.js`: las frases, palabras y pares de pronunciación del informe, sin gramática nueva. Va en `extra` de `data/curriculum.js`: fuera de la ruta, sin peso en el progreso general y con acceso propio en la portada.

## Reto de redacción
- Vista `#/reto` (en «Juegos»): sortea tema, estilo, palabras y dos estructuras de `data/challenge.js`. Las palabras se detectan en el texto; las estructuras se marcan a mano.
- Cada palabra y estructura lleva la unidad donde se estudia. Al añadir una unidad con vocabulario, conviene sumar aquí sus palabras.

## Columna lateral
- La página de unidad muestra a la izquierda las unidades del capítulo y las etapas de la actual, con enlace de vuelta a la ruta. En pantallas estrechas se pliega arriba.

## Reglas para cada unidad
- Ejercicios originales; los libros solo fijan el temario.
- Explicaciones en español, ejemplos en inglés británico, con los calcos del español en primer plano.
- Ejemplos de error sacados del informe cuando existan (sin datos personales).
- Contextos neutros: nada de traducción ni de otras alusiones a la profesión del usuario.
- Niveles B2 y C1 separados en etapas; al menos un ejercicio con formato de examen.
