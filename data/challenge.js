/* Reto de redacción (vista «Juegos»): el motor sortea un tema, un estilo, varias palabras y un par de estructuras.
   Cada palabra y estructura apunta a la unidad donde se estudia (u); mientras haya suficientes de unidades ya
   empezadas, el sorteo se limita a ellas.
   re: expresión regular para detectar la palabra en el texto. Si falta, se construye sola: la primera palabra
   admite terminaciones (-s, -ed, -ing) y el resto va literal. Los verbos irregulares y los separables la llevan escrita. */
window.CHALLENGE = {
  topics: [
    "Un viaje que salió de otra manera",
    "Un vecino del que no sabes casi nada",
    "La mejor comida que has probado",
    "Una norma absurda",
    "El teletrabajo",
    "Una ciudad que te sorprendió",
    "Un objeto que nunca tirarías",
    "Las redes sociales y el tiempo",
    "Un malentendido con consecuencias",
    "Aprender algo de adulto",
    "El transporte público de tu ciudad",
    "Una película o serie sobrevalorada",
    "Un día sin móvil",
    "El mejor consejo que te han dado",
    "Una discusión que no llevó a nada",
    "Vivir en un pueblo o en una gran ciudad",
    "Una tradición que cambiarías",
    "Un invento que ojalá existiera",
    "Los lunes",
    "Una mudanza",
    "El ruido",
    "Algo que antes te gustaba y ya no",
    "Una cola interminable",
    "La inteligencia artificial en la vida diaria",
    "Un regalo difícil de agradecer",
    "Dormir poco",
    "Un restaurante al que no volverías",
    "El deporte que nunca practicarás"
  ],

  // name: lo que se pide; reg: registro; tip: cómo se nota el estilo; words: extensión.
  styles: [
    { name: "Mensaje a un amigo", reg: "informal", tip: "Contracciones, frases cortas, alguna pregunta y una exclamación.", words: [60, 100] },
    { name: "Correo formal de queja", reg: "formal", tip: "Sin contracciones. Motivo, hechos y qué esperas que hagan. I am writing to…", words: [100, 150] },
    { name: "Reseña", reg: "neutro", tip: "Qué es, qué funciona, qué no, y a quién se lo recomendarías.", words: [100, 150] },
    { name: "Párrafo de ensayo", reg: "formal", tip: "Una idea, un argumento, un ejemplo y una frase de cierre. Conectores formales.", words: [90, 130] },
    { name: "Noticia de periódico", reg: "neutro", tip: "Tercera persona, lo esencial en la primera frase, pasiva y fuentes (is said to…).", words: [80, 120] },
    { name: "Anécdota", reg: "informal", tip: "Primera persona y tiempos narrativos: decorado, hecho y desenlace.", words: [100, 150] },
    { name: "Informe breve", reg: "formal", tip: "Impersonal, con epígrafes: Introduction, Findings, Recommendation.", words: [110, 160] },
    { name: "Discurso de brindis", reg: "oral", tip: "Dirígete al público, usa una pregunta retórica y termina con una frase redonda.", words: [80, 120] },
    { name: "Entrada de diario", reg: "informal", tip: "Íntimo, con dudas y opiniones. Present perfect para el día de hoy.", words: [80, 120] },
    { name: "Carta de recomendación", reg: "formal", tip: "Cómo conoces a la persona, dos cualidades con ejemplo y recomendación final.", words: [100, 150] },
    { name: "Instrucciones con humor", reg: "informal", tip: "Imperativos, pasos numerados y avisos exagerados.", words: [70, 110] },
    { name: "Propuesta a tu jefe", reg: "formal", tip: "Situación, propuesta y ventajas. Condicionales y lenguaje cortés (I would suggest…).", words: [110, 160] }
  ],

  vocab: [
    // Verbos + estructura (informe, punto 3)
    { w: "attend", es: "asistir a", u: "patterns" },
    { w: "carry out", es: "llevar a cabo", u: "patterns", re: "carr(y|ies|ied|ying) out" },
    { w: "go deeper into", es: "profundizar en", u: "patterns", re: "(go|goes|going|went|gone) deeper into" },
    { w: "be able to", es: "ser capaz de", u: "patterns", re: "(be|been|being|am|is|are|was|were|'m|'re|'s) (not )?able to" },
    { w: "avoid + -ing", es: "evitar hacer", u: "patterns", re: "avoid(s|ed|ing)? \\w+ing" },
    { w: "watch out for", es: "tener cuidado con", u: "patterns" },
    { w: "can't afford to", es: "no poder permitirse", u: "patterns", re: "(can't|cannot|can not|couldn't|could not) afford to" },
    // Sujeto de relleno
    { w: "it's worth", es: "merece la pena", u: "subject", re: "(it's|it is|it was|it isn't|it wasn't|it's not|be|is|was) (not )?(well )?worth" },
    { w: "there's no point in", es: "no tiene sentido", u: "subject", re: "there (is|was|'s|seems|seemed) (to be )?no point (in )?" },
    { w: "it goes without saying", es: "ni que decir tiene", u: "subject", re: "it (goes|went) without saying" },
    { w: "it's up to", es: "depende de (alguien)", u: "subject", re: "(it's|it is|it was|is|was) (entirely |really )?up to" },
    { w: "it occurred to me", es: "se me ocurrió", u: "subject", re: "it (never |suddenly |only |just )?occurred to (me|him|her|us|them)" },
    // Preguntas
    { w: "I was wondering whether", es: "me preguntaba si", u: "questions", re: "(was|were|am|'m) wondering (whether|if)" },
    { w: "How come…?", es: "¿cómo es que…?", u: "questions", re: "how come" },
    { w: "What's it like?", es: "¿cómo es?", u: "questions", re: "what('s| is| was| are| were) .{1,30}? like" },
    // Fluidez
    { w: "fair enough", es: "aceptar un argumento", u: "fluency" },
    { w: "having said that", es: "dicho esto", u: "fluency" },
    { w: "come to think of it", es: "ahora que lo pienso", u: "fluency" },
    { w: "mind you", es: "eso sí, aunque", u: "fluency" },
    { w: "at the end of the day", es: "al fin y al cabo", u: "fluency" },
    { w: "as it happens", es: "da la casualidad", u: "fluency" },
    // Tiempos
    { w: "for ages", es: "desde hace muchísimo", u: "perfect" },
    { w: "ever since", es: "desde entonces", u: "perfect" },
    { w: "be about to", es: "estar a punto de", u: "future", re: "(be|am|is|are|was|were|'m|'re|'s) (just )?about to" },
    { w: "be bound to", es: "seguro que", u: "future", re: "(be|am|is|are|was|were|'m|'re|'s) bound to" },
    { w: "unless", es: "a menos que", u: "cond" },
    { w: "as long as", es: "siempre que", u: "cond" },
    { w: "if only", es: "ojalá", u: "cond" },
    // Preposiciones
    { w: "related to", es: "relacionado con", u: "prepositions" },
    { w: "work on", es: "trabajar en (algo)", u: "prepositions" },
    { w: "confidence in", es: "confianza en", u: "prepositions" },
    { w: "depend on", es: "depender de", u: "prepositions" },
    { w: "keen on", es: "aficionado a", u: "prepositions" },
    { w: "responsible for", es: "responsable de", u: "prepositions" },
    { w: "compared to", es: "en comparación con", u: "prepositions" },
    // Determinantes
    { w: "a piece of advice", es: "un consejo", u: "determiners", re: "(piece|bit|pieces|bits) of advice" },
    { w: "a friend of mine", es: "un amigo mío", u: "determiners", re: "friends? of (mine|his|hers|ours|theirs|yours)" },
    { w: "a wide variety of", es: "una gran variedad de", u: "determiners", re: "a wide (variety|range) of" },
    { w: "neither", es: "ninguno de los dos", u: "determiners" },
    // Falsos amigos y léxico del informe
    { w: "currently", es: "actualmente", u: "falsefriends" },
    { w: "eventually", es: "al final", u: "falsefriends" },
    { w: "embarrassed", es: "avergonzado", u: "falsefriends", re: "embarrass(ed|ing|ment)" },
    { w: "realise", es: "darse cuenta", u: "falsefriends", re: "reali[sz](e|es|ed|ing)" },
    { w: "noticeable", es: "llamativo, que se nota", u: "falsefriends", re: "noticeabl[ey]" },
    { w: "trait", es: "rasgo de carácter", u: "falsefriends" },
    { w: "the vast majority", es: "la inmensa mayoría", u: "falsefriends", re: "(the|a) vast majority" },
    { w: "resume", es: "retomar", u: "falsefriends" },
    // Phrasal verbs
    { w: "put off", es: "aplazar", u: "phrasal", re: "(put|puts|putting) (\\w+ ){0,3}off" },
    { w: "come up with", es: "idear", u: "phrasal", re: "(come|comes|coming|came) up with" },
    { w: "turn down", es: "rechazar", u: "phrasal", re: "turn(s|ed|ing)? (\\w+ ){0,3}down" },
    { w: "put up with", es: "aguantar", u: "phrasal", re: "(put|puts|putting) up with" },
    { w: "find out", es: "averiguar", u: "phrasal", re: "(find|finds|finding|found) (\\w+ ){0,2}out" },
    { w: "give up", es: "dejar, rendirse", u: "phrasal", re: "(give|gives|giving|gave|given) (\\w+ ){0,2}up" },
    { w: "point out", es: "señalar", u: "phrasal" },
    { w: "get over", es: "superar", u: "phrasal", re: "(get|gets|getting|got|gotten) over" },
    { w: "call off", es: "cancelar", u: "phrasal", re: "call(s|ed|ing)? (\\w+ ){0,3}off" },
    { w: "bring up", es: "sacar (un tema)", u: "phrasal", re: "(bring|brings|bringing|brought) (\\w+ ){0,3}up" },
    // Modales
    { w: "might as well", es: "total, ya que…", u: "modals" },
    { w: "be supposed to", es: "se supone que", u: "modals", re: "(am|is|are|was|were|'m|'re|'s|isn't|aren't|wasn't|weren't) (not )?supposed to" },
    { w: "managed to", es: "conseguí", u: "modals", re: "manag(e|es|ed|ing) to" },
    { w: "had better", es: "más vale que", u: "modals", re: "(had|'d) better" },
    // Estilo indirecto
    { w: "apologise for", es: "disculparse por", u: "reported", re: "apologi[sz](e|es|ed|ing) (to \\w+ )?for" },
    { w: "insist on", es: "insistir en", u: "reported" },
    { w: "deny + -ing", es: "negar haber hecho", u: "reported", re: "den(y|ies|ied|ying) (ever )?\\w+ing" },
    // Conectores
    { w: "nevertheless", es: "aun así", u: "linkers" },
    { w: "owing to", es: "debido a", u: "linkers" },
    { w: "provided that", es: "siempre que", u: "linkers", re: "provided (that)?" },
    { w: "furthermore", es: "además", u: "linkers" },
    { w: "in the long run", es: "a la larga", u: "collocations" },
    { w: "so as to", es: "con el fin de", u: "linkers", re: "so as (not )?to" },
    // Énfasis
    { w: "whatsoever", es: "en absoluto", u: "emphasis" },
    { w: "little did I know", es: "no tenía ni idea de que", u: "emphasis", re: "little did (i|he|she|we|they) (know|realise|realize|suspect|imagine)" },
    { w: "under no circumstances", es: "bajo ningún concepto", u: "emphasis" },
    // Colocaciones e idioms
    { w: "pay attention", es: "prestar atención", u: "collocations", re: "(pay|pays|paying|paid) (\\w+ ){0,2}attention" },
    { w: "once in a blue moon", es: "muy rara vez", u: "collocations" },
    { w: "break the ice", es: "romper el hielo", u: "collocations", re: "(break|breaks|breaking|broke|broken) the ice" },
    { w: "call it a day", es: "dejarlo por hoy", u: "collocations", re: "call(s|ed|ing)? it a day" },
    { w: "pros and cons", es: "pros y contras", u: "collocations" },
    { w: "on the same page", es: "de acuerdo, en sintonía", u: "collocations" },
    { w: "peace and quiet", es: "paz y tranquilidad", u: "collocations" },
    // Formación de palabras
    { w: "strength", es: "fuerza, punto fuerte", u: "wordform" },
    { w: "comparison", es: "comparación", u: "wordform" },
    { w: "maintenance", es: "mantenimiento", u: "wordform" },
    { w: "belief", es: "creencia", u: "wordform" }
  ],

  // Estructuras: no se detectan solas; las marcas tú al revisar.
  structures: [
    { t: "Una pregunta directa con auxiliar", eg: "Why does it take so long?", u: "questions" },
    { t: "Una pregunta indirecta", eg: "I wonder what they were thinking.", u: "questions" },
    { t: "Una frase con there is / there are", eg: "There were very few seats left.", u: "subject" },
    { t: "It + adjetivo + to", eg: "It is hard to explain why.", u: "subject" },
    { t: "make o let + alguien + infinitivo sin to", eg: "It made me laugh.", u: "patterns" },
    { t: "would rather", eg: "I'd rather we stayed in.", u: "patterns" },
    { t: "Present perfect con for o since", eg: "I haven't been back since 2019.", u: "perfect" },
    { t: "Past perfect para lo anterior", eg: "By the time we arrived, they had left.", u: "narrative" },
    { t: "Past continuous de decorado", eg: "It was raining and nobody was talking.", u: "narrative" },
    { t: "Un futuro que no sea will", eg: "I'm meeting them on Friday.", u: "future" },
    { t: "Segundo condicional", eg: "If I had the time, I'd do it myself.", u: "cond" },
    { t: "Tercer condicional", eg: "If we had left earlier, we wouldn't have missed it.", u: "cond" },
    { t: "I wish o if only", eg: "I wish I had said something.", u: "cond" },
    { t: "Un modal perfecto", eg: "They must have forgotten.", u: "modals" },
    { t: "Una pasiva", eg: "The decision was made in a hurry.", u: "passive" },
    { t: "have something done", eg: "We had the roof repaired.", u: "passive" },
    { t: "Estilo indirecto con un verbo que no sea say ni tell", eg: "She admitted taking it.", u: "reported" },
    { t: "Una relativa explicativa, entre comas", eg: "My neighbour, who never speaks, waved at me.", u: "relatives" },
    { t: "Una relativa con preposición", eg: "the people I work with", u: "relatives" },
    { t: "Una frase partida (What… is… / It was… that…)", eg: "What bothered me was the noise.", u: "emphasis" },
    { t: "Una inversión negativa", eg: "Never had I seen anything like it.", u: "emphasis" },
    { t: "Un conector de contraste que no sea but", eg: "Even so, I would go back.", u: "linkers" },
    { t: "Un sustantivo incontable bien usado", eg: "The advice was useful.", u: "determiners" },
    { t: "people con verbo en plural", eg: "People who live there are used to it.", u: "determiners" }
  ]
};
