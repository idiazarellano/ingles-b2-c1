/* Temario: el orden de la ruta y el porqué de cada unidad.
   El motor (js/engine.js) lee de aquí los capítulos, los bloques y los textos de la portada.
   Para mover una unidad basta con cambiarla de sitio en esta lista; su contenido sigue en data/<id>.js.
   El orden sigue el «Plan de trabajo: 5 prioridades» del informe de errores y después el temario B2–C1. */
window.CURRICULUM = {
  title: "De B2 a C1",
  tagline: "Una ruta en seis capítulos: primero se corrigen los calcos del español que se han quedado fijos y después se construye, pieza a pieza, el inglés que pide un examen de C1.",

  // Bloques temáticos: cada uno tiene su color en css/style.css (.blk-<key>).
  blocks: {
    "Verbos": { key: "verbos", desc: "Tiempos, modales y estructuras del verbo." },
    "Oración": { key: "oracion", desc: "Orden de palabras, sujeto y cómo se unen las ideas." },
    "Palabra": { key: "palabra", desc: "Preposiciones, determinantes y vocabulario." },
    "Pronunciación": { key: "pron", desc: "Sonidos, ritmo y recursos para hablar con fluidez." },
    "Repaso": { key: "otros", desc: "Fuera de la ruta: repaso de tus errores de clase." }
  },

  // Unidades fuera de la ruta: acceso propio en la portada y sin peso en el progreso general.
  extra: [
    { id: "errores", why: "Reúne las frases y las palabras que fallaron en tus clases. Sirve para calentar antes de una clase o para comprobar, cada pocas semanas, si un error sigue vivo." }
  ],

  chapters: [
    {
      id: "calcos",
      title: "Desmontar los calcos",
      goal: "Preguntar bien, no dejar ningún verbo sin sujeto y dejar de traducir estructuras del español.",
      why: "Son los tres errores que más se repiten en tus clases y los que más rinden si se corrigen primero. Todo lo demás se apoya en ellos.",
      report: "Informe: prioridades 1, 2 y 3",
      units: [
        { id: "questions", why: "Es tu error más frecuente. Mientras las preguntas salgan sin auxiliar o con el orden del español, lo demás suena a traducción." },
        { id: "subject", why: "El segundo calco más repetido: en inglés ningún verbo va sin sujeto, y tampoco lleva dos." },
        { id: "patterns", why: "Tercera prioridad: cada verbo arrastra su estructura (avoid + -ing, make someone do) y no se puede calcar la española." }
      ]
    },
    {
      id: "sonido",
      title: "Que se te entienda a la primera",
      goal: "Las vocales y consonantes que el español confunde, y recursos para hablar sin muletillas.",
      why: "La pronunciación no mejora sola con la conversación. Conviene empezarla pronto y mantenerla en paralelo con la gramática.",
      report: "Informe: prioridades 4 y 5",
      units: [
        { id: "vowels", why: "Se empieza por /æ/ y /ʌ/, los dos sonidos que más pesan en la medición de tus clases." },
        { id: "consonants", why: "Después, la /z/ final y las consonantes de cierre: de ellas depende que se oigan los plurales y los pasados." },
        { id: "fluency", why: "Con los sonidos encaminados toca el ritmo: alternativas a okay y maneras de ganar tiempo sin reiniciar la frase." }
      ]
    },
    {
      id: "tiempos",
      title: "Cada tiempo en su sitio",
      goal: "Hablar del pasado, del presente y del futuro sin dudar de la forma.",
      why: "Con la frase ya bien armada, el siguiente foco de errores son los tiempos verbales. Van del más conflictivo al que los reúne todos.",
      report: "Informe: punto 4",
      units: [
        { id: "perfect", why: "El contraste que el español no hace igual. for / since y «didn't had» aparecen en casi todas tus clases." },
        { id: "narrative", why: "Amplía el pasado: contar una historia entera y fijar de paso los participios irregulares." },
        { id: "future", why: "Completa la línea del tiempo. El presente tras when y as soon as prepara el terreno a los condicionales." },
        { id: "cond", why: "Reúne todos los tiempos anteriores en una sola estructura y abre la puerta a las hipótesis." }
      ]
    },
    {
      id: "palabra",
      title: "Afinar la palabra",
      goal: "Preposiciones, artículos y vocabulario: los detalles que delatan al hispanohablante.",
      why: "La estructura ya se sostiene. Ahora se pulen los errores pequeños, que son los que aparecen en cada frase.",
      report: "Informe: puntos 5, 6 y 7",
      units: [
        { id: "prepositions", why: "Fallan en casi todas las clases y no se pueden deducir: se aprenden pegadas a su verbo o a su adjetivo." },
        { id: "determiners", why: "Artículos y concordancia (people are, this / these): fallos pequeños que se repiten en cada frase." },
        { id: "falsefriends", why: "Del detalle gramatical al léxico: career, assist, notorious y otras palabras que traicionan." },
        { id: "phrasal", why: "Cierra el capítulo con el vocabulario que más naturalidad da y recupera las estructuras verbales del capítulo 1." }
      ]
    },
    {
      id: "matices",
      title: "Matizar y dar la vuelta a la frase",
      goal: "Deducir, cambiar el foco, contar lo que dijeron otros y unir ideas.",
      why: "Corregido lo fosilizado, toca ampliar. Son las estructuras de B2 alto que un examen de C1 da por sabidas.",
      report: "Informe: puntos 1 y 4 · temario B2–C1",
      units: [
        { id: "modals", why: "El primer paso hacia el matiz: deducir, aconsejar y hablar de lo que debió de pasar. Se apoya en el present perfect." },
        { id: "passive", why: "Cambia el foco de la frase y resuelve el «se» español. Es la base del registro formal." },
        { id: "reported", why: "Recupera las preguntas indirectas del capítulo 1 y les suma el retroceso de tiempos del capítulo 3." },
        { id: "relatives", why: "Une dos ideas en una sola frase: el paso previo a los conectores y al énfasis del último capítulo." }
      ]
    },
    {
      id: "c1",
      title: "Registro C1 y examen",
      goal: "Cohesión, énfasis y léxico preciso: lo que separa un B2 correcto de un C1.",
      why: "Es el tramo final. Estos recursos solo lucen cuando la base ya no falla, y son los que más puntúan en Writing y Use of English.",
      report: "Temario C1 · Writing y Use of English",
      units: [
        { id: "linkers", why: "Organiza el texto. Sin cohesión no hay Writing de C1, por bien construida que esté cada frase." },
        { id: "emphasis", why: "Inversión y frases partidas: necesitan los tiempos y los conectores ya firmes, y son habituales en Use of English Part 4." },
        { id: "collocations", why: "El salto de vocabulario: palabras que van juntas en lugar de traducciones palabra por palabra." },
        { id: "wordform", why: "La última pieza del examen (Use of English Part 3) y un repaso de familias de palabras para cerrar la ruta." }
      ]
    }
  ],

  // Final de la ruta
  goal: {
    title: "Meta: el examen de C1",
    text: "Simulacros con cuenta atrás y todos los ejercicios ordenados por parte de examen."
  },

  // Qué se pide en cada parte de examen (vista «Examen»)
  examParts: {
    "Use of English Part 1": "Opción múltiple: colocaciones, phrasal verbs y matices de significado.",
    "Use of English Part 2": "Texto con huecos sin opciones: gramática y conectores.",
    "Use of English Part 3": "Formación de palabras a partir de una raíz.",
    "Use of English Part 4": "Transformaciones con palabra clave.",
    "Writing Part 1": "Ensayo obligatorio.",
    "Writing Part 2": "Texto a elegir: artículo, carta o correo, informe, propuesta.",
    "Speaking": "Lenguaje funcional para la prueba oral."
  }
};
