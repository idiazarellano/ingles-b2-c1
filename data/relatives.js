/* Unidad: Relative clauses (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 92-97;
   Advanced Grammar in Use (3.ª ed.) unidades 63-67. Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "relatives",
  title: "Relative clauses",
  subtitle: "who, which, that, whose y relativas reducidas",
  block: "Oración",
  icon: "🪢",
  ipa: {
    who: "huː", whom: "huːm", whose: "huːz", which: "wɪtʃ", whereby: "weəˈbaɪ",
    whoever: "huːˈevə", whatever: "wɒtˈevə", neighbour: "ˈneɪbə", colleague: "ˈkɒliːɡ"
  },

  theory: [
    { id: "basico", level: "B2", title: "Un «que» español, varios relativos ingleses", html: `
      <p>En español casi todo se resuelve con <i>que</i>. En inglés el relativo depende de a qué se refiere:</p>
      <table class="grid">
        <tr><th>Relativo</th><th>Se refiere a</th><th>Ejemplo</th></tr>
        <tr><td><b>who</b></td><td>personas</td><td><span class="en">the woman <b>who</b> lives next door</span></td></tr>
        <tr><td><b>which</b></td><td>cosas, animales</td><td><span class="en">the bike <b>which</b> I bought</span></td></tr>
        <tr><td><b>that</b></td><td>personas o cosas (solo en especificativas)</td><td><span class="en">the film <b>that</b> won the prize</span></td></tr>
        <tr><td><b>whose</b></td><td>posesión: «cuyo»</td><td><span class="en">the man <b>whose</b> car was stolen</span></td></tr>
        <tr><td><b>where / when / why</b></td><td>lugar, tiempo, razón</td><td><span class="en">the town <b>where</b> I grew up</span>, <span class="en">the day <b>when</b> we met</span>, <span class="en">the reason <b>why</b> I left</span></td></tr>
      </table>
      <p>El relativo <b>sustituye</b> a la palabra; no se añade otro pronombre: <s>the book that I read it</s> → <span class="en">the book (that) I read</span>. Lo mismo con el sujeto: <s>the bedroom that it's big</s> → <span class="en">the bedroom that is big</span>.</p>
      <p>Y «cuyo» nunca es <s>who his</s>: <s>the man who his car was stolen</s> → <span class="en">the man <b>whose</b> car was stolen</span>.</p>
      <p>Concordancia: el verbo concuerda con el antecedente. <span class="en">people who <b>speak</b></span> (no <s>speaks</s>), <span class="en">the women who cover <b>their</b> faces</span>.</p>` },
    { id: "omitir", level: "B2", title: "Cuándo se puede quitar el relativo", html: `
      <ul>
        <li>Si el relativo es <b>objeto</b> del verbo de la relativa, se puede omitir (y es lo más natural al hablar): <span class="en">the film (that) we saw</span>, <span class="en">the people (who) I met</span>.</li>
        <li>Si es <b>sujeto</b>, no: <span class="en">the film <b>that</b> won</span>, nunca <s>the film won the prize was boring</s>.</li>
        <li>Truco: si detrás del relativo viene un sujeto nuevo (<i>we, I, my sister</i>), es de objeto y puedes quitarlo.</li>
      </ul>` },
    { id: "explicativas", level: "B2", title: "Especificativas y explicativas: las comas", html: `
      <table class="grid">
        <tr><th>Especificativa (defining)</th><th>Explicativa (non-defining)</th></tr>
        <tr><td>Dice <b>cuál</b>. Sin comas.<br><span class="en">My brother who lives in Leeds is a nurse.</span> (tengo varios hermanos)</td><td>Añade información extra. Entre comas.<br><span class="en">My brother, who lives in Leeds, is a nurse.</span> (solo tengo uno)</td></tr>
        <tr><td>Admite <b>that</b> y omitir el relativo.</td><td><b>Nunca that</b> y nunca se omite el relativo: <s>Madrid, that is…</s> → <span class="en">Madrid, which is…</span></td></tr>
      </table>
      <p>Con nombres propios y con algo único (<i>my mother, the Eiffel Tower</i>) la relativa casi siempre es explicativa.</p>` },
    { id: "what", level: "B2", title: "what = «lo que»; which = «lo cual»", html: `
      <ul>
        <li><b>what</b> lleva el antecedente dentro: <span class="en"><b>What</b> I need is a holiday.</span> / <span class="en">I didn't understand <b>what</b> she said.</span> No <s>the thing what</s> ni <s>that what</s>.</li>
        <li><b>which</b> retoma toda la frase anterior (siempre tras coma): <span class="en">He was late, <b>which</b> annoyed me.</span> Aquí no vale <s>what</s> ni <s>that</s>.</li>
        <li>Detrás de <i>all, everything, something, nothing</i> va <b>that</b> u omisión, no <i>what</i>: <span class="en">Everything (that) he said was true.</span></li>
      </ul>` },
    { id: "preposiciones", level: "B2", title: "La preposición: al final o delante", html: `
      <ul>
        <li>Lo normal en inglés hablado: preposición al final y relativo omitido. <span class="en">the person I spoke <b>to</b></span>, <span class="en">the flat we're looking <b>at</b></span>.</li>
        <li>Registro formal: preposición delante + <b>whom / which</b>. <span class="en">the person <b>to whom</b> I spoke</span>, <span class="en">the flat <b>in which</b> they live</span>.</li>
        <li>Tras preposición nunca <s>that</s> ni <s>who</s>: <s>the person to who</s>, <s>the house in that</s>.</li>
        <li>No dupliques: <s>the town where I live in</s> → <span class="en">the town where I live</span> o <span class="en">the town I live in</span>.</li>
      </ul>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: wh- sin /g/, whose y las comas", html: `
      <p>Los hispanohablantes tienden a meter una /g/ en <i>which</i> («güich»). La w inglesa es solo labios redondeados, sin cierre de garganta.</p>
      <table class="grid">
        <tr><th>Palabra</th><th>Suena</th><th>Fíjate</th></tr>
        <tr><td><span class="en">which</span> <button class="spk" data-say="which">🔊</button></td><td>/wɪtʃ/</td><td>Igual que <i>witch</i>. Vocal corta.</td></tr>
        <tr><td><span class="en">who</span> <button class="spk" data-say="who">🔊</button></td><td>/huː/</td><td>La w no se pronuncia; la h sí, suave.</td></tr>
        <tr><td><span class="en">whose</span> <button class="spk" data-say="whose">🔊</button></td><td>/huːz/</td><td>Igual que <i>who's</i>; termina en /z/ sonora.</td></tr>
        <tr><td><span class="en">whom</span> <button class="spk" data-say="whom">🔊</button></td><td>/huːm/</td><td>Rima con <i>room</i>.</td></tr>
        <tr><td><span class="en">that</span> (relativo) <button class="spk" data-say="the film that we saw">🔊</button></td><td>/ðət/</td><td>Débil, casi sin vocal.</td></tr>
      </table>
      <p>Las comas se oyen como pausas. Compara: <span class="en">My sister who lives in York is a vet.</span> <button class="spk" data-say="My sister who lives in York is a vet.">🔊</button> / <span class="en">My sister, who lives in York, is a vet.</span> <button class="spk" data-say="My sister, who lives in York, is a vet.">🔊</button></p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "reducidas", level: "C1", title: "Relativas reducidas e infinitivas", html: `
      <ul>
        <li><b>-ing</b> sustituye a who/which + verbo activo: <span class="en">the people <b>living</b> there</span> (= who live there), <span class="en">a road <b>leading</b> to the coast</span>.</li>
        <li><b>-ed / participio</b> sustituye a la pasiva: <span class="en">the cars <b>made</b> in this factory</span> (= which are made), <span class="en">a book <b>written</b> in 1920</span>.</li>
        <li><b>to + infinitivo</b> tras <i>the first, the last, the only, the next</i> y superlativos: <span class="en">She was <b>the first to arrive</b>.</span> / <span class="en">He's the only one <b>to have read</b> it.</span></li>
        <li>Nada de <s>the first who arrived</s> en registro cuidado, y nunca <s>the first in arrive</s>.</li>
      </ul>` },
    { id: "cuantificadores", level: "C1", title: "most of whom, whereby, whoever", html: `
      <ul>
        <li>Cuantificador + <b>of whom / of which</b> en explicativas: <span class="en">I have two brothers, <b>both of whom</b> live abroad.</span> / <span class="en">She wrote ten novels, <b>most of which</b> are out of print.</span> Nunca <s>most of them</s> tras coma (eso serían dos frases pegadas) ni <s>most of who</s>.</li>
        <li><b>whereby</b> (formal) = «por el cual, mediante el cual»: <span class="en">a system <b>whereby</b> employees can work from home</span>.</li>
        <li><b>whoever / whatever / wherever</b> = «quien sea que, lo que sea que»: <span class="en"><b>Whoever</b> finishes first wins.</span> / <span class="en">Take <b>whatever</b> you need.</span></li>
        <li><b>whose</b> también sirve para cosas: <span class="en">a company <b>whose</b> profits have doubled</span>.</li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["The man who called you is outside.", "The parcel which arrived today is yours.", "The teacher that helped me has retired."],
          q: "¿De qué depende elegir who o which?",
          o: ["De si el antecedente es persona o cosa", "De si va al principio de la frase", "De si la frase es formal"], c: 0,
          why: "who para personas, which para cosas; that sirve para ambas en especificativas." },
        { ex: ["The film we watched was great.", "The people I met were friendly.", "The film that won was dull."],
          q: "¿Por qué la tercera no puede quitar that?",
          o: ["Porque that es el sujeto de won", "Porque es pasado", "Porque film es singular"], c: 0,
          why: "Solo se omite el relativo objeto (detrás viene otro sujeto: we, I)." },
        { ex: ["My father, who is 70, still cycles.", "Toledo, which I visited in May, is beautiful."],
          q: "¿Qué tienen en común estas relativas entre comas?",
          o: ["Añaden información extra y no usan that", "Dicen cuál de varios", "Pueden omitir el relativo"], c: 0,
          why: "Explicativas: entre comas, sin that y sin omisión." }
      ] },

    { id: "opciones-b2", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "who, which, whose, where",
      items: [
        { q: "The woman ___ lives upstairs is a pilot.", o: ["who", "which", "whose", "where"], c: 0, why: "Persona y sujeto: who (o that)." },
        { q: "The man ___ car was stolen called the police.", o: ["whose", "who his", "who", "that his"], c: 0, why: "«cuyo» = whose, nunca who his." },
        { q: "That's the café ___ we first met.", o: ["where", "which", "that", "who"], c: 0, why: "Lugar sin preposición: where." },
        { q: "I'll never forget the day ___ I passed my driving test.", o: ["when", "where", "which", "what"], c: 0, why: "Tiempo: when (o that, u omitido)." },
        { q: "The reason ___ I'm calling is to apologise.", o: ["why", "which", "because", "what"], c: 0, why: "the reason why." },
        { q: "She's the colleague ___ husband is a chef.", o: ["whose", "who's", "who", "which"], c: 0, why: "whose (posesión) suena igual que who's (who is)." },
        { q: "The keys ___ you were looking for are on the table.", o: ["which", "who", "what", "where"], c: 0, why: "Cosa: which (o that, u omitido)." },
        { q: "People ___ in big cities often feel lonely.", o: ["who live", "who lives", "which live", "they live"], c: 0, why: "people es plural: who live." }
      ] },

    { id: "huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Escribe el relativo",
      intro: "Escribe una sola palabra. Si hay varias posibles, cualquiera vale.",
      items: [
        { pre: "This is the book", post: "changed my life.", a: ["that", "which"], show: "that / which", why: "Sujeto: no se puede omitir." },
        { pre: "I've got a friend", post: "father is a famous actor.", a: ["whose"], show: "whose", why: "Posesión: whose." },
        { pre: "The village", post: "my grandparents lived has only 200 people.", a: ["where"], show: "where", why: "Lugar sin preposición final: where." },
        { pre: "The nurse", post: "looked after me was very kind.", a: ["who", "that"], show: "who / that", why: "Persona y sujeto." },
        { pre: "I didn't understand", post: "he was saying.", a: ["what"], show: "what", why: "«lo que» = what." },
        { pre: "She failed the exam,", post: "surprised everybody.", a: ["which"], show: "which", why: "which retoma toda la frase. Nunca what ni that aquí." },
        { pre: "Do you remember the summer", post: "it didn't stop raining?", a: ["when", "that"], show: "when", why: "Tiempo: when (también that, o sin relativo: the summer it didn't stop raining)." }
      ] },

    { id: "omitir", type: "mcq", icon: "✂️", label: "Elige", level: "B2",
      title: "¿Se puede omitir el relativo?",
      options: ["Sí", "No"],
      items: [
        { q: "The film (that) we saw last night was brilliant.", c: 0, why: "that es objeto de saw: se puede quitar." },
        { q: "The film (that) won the award was brilliant.", c: 1, why: "that es sujeto de won." },
        { q: "The people (who) I work with are great.", c: 0, why: "Objeto de with: the people I work with." },
        { q: "My boss, (who) I really like, is leaving.", c: 1, why: "Explicativa: nunca se omite." },
        { q: "Is this the jacket (which) you wanted?", c: 0, why: "Objeto de wanted." },
        { q: "The man (who) lives next door is a DJ.", c: 1, why: "Sujeto de lives." }
      ] },

    { id: "comas", type: "mcq", icon: "📌", label: "Elige", level: "B2",
      title: "that, which o who en explicativas",
      items: [
        { q: "Madrid, ___ is the capital of Spain, has a dry climate.", o: ["which", "that", "what", "—"], c: 0, why: "Explicativa: which, nunca that." },
        { q: "My mother, ___ is a teacher, speaks four languages.", o: ["who", "that", "which", "—"], c: 0, why: "Persona en explicativa: who." },
        { q: "The bus ___ goes to the airport leaves every 20 minutes.", o: ["that", ", which", ", that", "what"], c: 0, why: "Especificativa (qué autobús): sin comas." },
        { q: "My phone, ___ I bought last year, has already broken.", o: ["which", "that", "—", "what"], c: 0, why: "Entre comas no se omite ni se usa that." },
        { q: "He didn't call me back, ___ was rude.", o: ["which", "what", "that", "it"], c: 0, why: "Relativo de frase: which." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2", fixed: true,
      title: "Con coma o sin coma",
      items: [
        { q: "¿En cuál tiene la persona más de un hermano?", o: ["My brother who lives in Bristol is an engineer.", "My brother, who lives in Bristol, is an engineer."], c: 0, why: "Sin comas: especifica cuál de los hermanos." },
        { q: "¿En cuál suspendieron todos los alumnos?", o: ["The students, who hadn't studied, failed.", "The students who hadn't studied failed."], c: 0, why: "Con comas: todos (no habían estudiado) suspendieron." },
        { q: "¿Cuál significa «lo que me molestó fue su tono»?", o: ["What annoyed me was his tone.", "Which annoyed me was his tone."], c: 0, why: "«lo que» al principio: what." },
        { q: "¿En cuál te molestó que llegara tarde?", o: ["He arrived late, which annoyed me.", "He arrived late, what annoyed me."], c: 0, why: "Comentario sobre la frase entera: which." }
      ] },

    { id: "del-espanol", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "No todo es «que»",
      intro: "Traduce al inglés. Valen variantes razonables.",
      items: [
        { src: "El hombre cuyo coche robaron vive aquí.", a: ["the man whose car (was|got) stolen lives here"], show: "The man whose car was stolen lives here.", why: "cuyo = whose, no who his." },
        { src: "Es el libro que leí el verano pasado.", a: ["it ('s|is) the book (that |which )?i read last summer", "this is the book (that |which )?i read last summer"], show: "It's the book I read last summer.", why: "Sin it al final: no the book that I read it." },
        { src: "Lo que necesito es dormir.", a: ["what i need is (to sleep|sleep|some sleep)"], show: "What I need is some sleep.", why: "«lo que» = what." },
        { src: "Llegó tarde, lo cual me molestó.", a: ["(he|she) (arrived|was|came|turned up|showed up|got (there|here)) late which (annoyed|bothered|upset|irritated) me"], show: "He arrived late, which annoyed me.", why: "«lo cual» = which tras coma." },
        { src: "La gente que habla tres idiomas encuentra trabajo fácilmente.", a: ["(the )?people (who|that) speak (three|3) languages (find|get) (work|jobs|a job) easily", "(the )?people (who|that) speak (three|3) languages (easily find|easily get) (work|jobs|a job)"], show: "People who speak three languages find work easily.", why: "people es plural: who speak, find." },
        { src: "La persona con la que hablé fue muy amable.", a: ["the person (who |that |whom )?i (spoke|talked) (to|with) was (very )?(kind|nice|helpful)", "the person (to|with) whom i (spoke|talked) was (very )?(kind|nice|helpful)"], show: "The person I spoke to was very kind.", why: "Preposición al final (natural) o to whom (formal)." }
      ] },

    { id: "preposiciones", type: "typed", icon: "📎", label: "Transformación", level: "B2",
      title: "La preposición al final",
      intro: "Reescribe en estilo hablado: sin relativo y con la preposición al final. Escribe solo el final de la frase.",
      items: [
        { src: "the person to whom I spoke", pre: "the person", a: ["i spoke to"], show: "I spoke to", why: "Relativo omitido, preposición al final." },
        { src: "the flat in which they live", pre: "the flat", a: ["they live in"], show: "they live in", why: "Igual: the flat they live in." },
        { src: "the music to which we listened", pre: "the music", a: ["we listened to"], show: "we listened to", why: "listen to: la preposición se queda con el verbo." },
        { src: "the colleague with whom I work", pre: "the colleague", a: ["i work with"], show: "I work with", why: "work with." },
        { src: "the job for which she applied", pre: "the job", a: ["she applied for"], show: "she applied for", why: "apply for." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "The man whose dog barks all night.", o: ["The man whose dog barks all night.", "The man who's dog barks all night.", "The man who does bark all night."], c: 0, why: "whose y who's suenan igual: decide la gramática." },
        { say: "My sister, who lives in York, is a vet.", o: ["Con comas (explicativa)", "Sin comas (especificativa)"], c: 0, why: "Las pausas antes de who y después de York delatan las comas." },
        { say: "Which one do you want?", o: ["Which one do you want?", "Witch one do you want?", "We one do you want?"], c: 0, why: "which y witch son homófonos; el contexto decide." },
        { say: "The film that we saw.", o: ["The film that we saw.", "The film we saw.", "The film what we saw."], c: 0, why: "that débil /ðət/, pero se oye." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa.",
      items: [
        { say: "The woman whose bag I found called me.", a: ["the woman whose bag i found called me"], show: "The woman whose bag I found called me.", why: "whose, no who's." },
        { say: "That's the place where we met.", a: ["that 's the place where we met", "that is the place where we met"], show: "That's the place where we met.", why: "where para lugar." },
        { say: "He was late, which annoyed me.", a: ["he was late which annoyed me"], show: "He was late, which annoyed me.", why: "which /wɪtʃ/, sin /g/." },
        { say: "Everything he said was true.", a: ["everything (that )?he said was true"], show: "Everything he said was true.", why: "Tras everything, that u omisión." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "This is the book that I read it last summer.", wrong: [7], fix: "This is the book that I read last summer.", why: "El relativo ya es el objeto: sobra it." },
        { s: "I know a man who his wife is a judge.", wrong: [4, 5], fix: "I know a man whose wife is a judge.", why: "«cuyo» = whose." },
        { s: "Barcelona, that is on the coast, is very humid.", wrong: [1], fix: "Barcelona, which is on the coast, is very humid.", why: "Explicativa: nunca that." },
        { s: "People who speaks Basque are bilingual.", wrong: [2], fix: "People who speak Basque are bilingual.", why: "people es plural." },
        { s: "He didn't come, what was a shame.", wrong: [3], fix: "He didn't come, which was a shame.", why: "Comentario sobre la frase: which." },
        { s: "The town where I live in is very quiet.", wrong: [5], fix: "The town where I live is very quiet.", why: "where ya incluye la preposición." },
        { s: "The person to who I wrote never answered.", wrong: [3], fix: "The person to whom I wrote never answered.", why: "Tras preposición: whom." },
        { s: "The flat that it has two bedrooms is cheaper.", wrong: [3], fix: "The flat that has two bedrooms is cheaper.", why: "that ya es el sujeto: sobra it." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["The man whose car was stolen called the police."], why: "whose + sustantivo." },
        { a: ["This is the flat we're looking at."], why: "Relativo omitido, preposición al final." },
        { a: ["What I need is a long holiday."], why: "What = lo que, como sujeto." },
        { a: ["She missed the train, which made her late."], why: "which retoma la frase." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "That man's daughter is in my class.", key: "WHOSE", pre: "That is the man", post: "in my class.", a: ["whose daughter is"], show: "whose daughter is", why: "Posesión → whose." },
        { src: "I was born in this hospital.", key: "WHERE", pre: "This is the hospital", post: "born.", a: ["where i was"], show: "where I was", why: "Lugar → where." },
        { src: "She lost her job, and that surprised everyone.", key: "WHICH", pre: "She lost her job,", post: "everyone.", a: ["which surprised"], show: "which surprised", why: "Relativo de frase." },
        { src: "I didn't hear the thing she said.", key: "WHAT", pre: "I didn't hear", post: "said.", a: ["what she"], show: "what she", why: "the thing that → what." },
        { src: "I'm looking for my keys. Have you seen them?", key: "LOOKING", pre: "Have you seen the keys", post: "for?", a: ["(that |which )?i (am|have been) looking"], show: "I'm looking", why: "Preposición al final, relativo omitido." }
      ] },

    { id: "reducidas", type: "typed", icon: "🗜️", label: "Reduce", level: "C1",
      title: "Relativas reducidas",
      intro: "Sustituye la relativa por un participio (-ing o -ed) o un infinitivo. Escribe solo la palabra o palabras que faltan.",
      items: [
        { src: "The people who live there are friendly.", pre: "The people", post: "there are friendly.", a: ["living"], show: "living", why: "Activa → -ing." },
        { src: "The cars which are made here are exported.", pre: "The cars", post: "here are exported.", a: ["made"], show: "made", why: "Pasiva → participio." },
        { src: "She was the first person who arrived.", pre: "She was the first person", post: ".", a: ["to arrive"], show: "to arrive", why: "the first + to + infinitivo." },
        { src: "A road which leads to the beach.", pre: "A road", post: "to the beach.", a: ["leading"], show: "leading", why: "Activa → -ing." },
        { src: "Anyone who was caught cheating was expelled.", pre: "Anyone", post: "cheating was expelled.", a: ["caught"], show: "caught", why: "Pasiva → participio." },
        { src: "He's the only one who has read the report.", pre: "He's the only one", post: "the report.", a: ["to have read"], show: "to have read", why: "the only one + to have + participio." }
      ] },

    { id: "cuantificadores", type: "mcq", icon: "🔢", label: "Elige", level: "C1",
      title: "most of whom, whereby, whoever",
      items: [
        { q: "I have two sisters, both of ___ are doctors.", o: ["whom", "who", "them", "which"], c: 0, why: "Cuantificador + of whom para personas." },
        { q: "He wrote five novels, most of ___ were best-sellers.", o: ["which", "them", "what", "whom"], c: 0, why: "Cosas: of which." },
        { q: "They introduced a scheme ___ staff can buy shares cheaply.", o: ["whereby", "whereas", "which", "whom"], c: 0, why: "whereby = mediante el cual." },
        { q: "___ broke the window will have to pay for it.", o: ["Whoever", "Who", "Anyone", "Whatever"], c: 0, why: "Whoever = quien sea que." },
        { q: "You can order ___ you like.", o: ["whatever", "which", "that", "whoever"], c: 0, why: "whatever = lo que sea que." },
        { q: "It's a company ___ profits have tripled.", o: ["whose", "which", "that its", "who's"], c: 0, why: "whose también para cosas." },
        { q: "Twenty people applied, none of ___ had any experience.", o: ["whom", "them", "who", "they"], c: 0, why: "none of whom: una sola oración." }
      ] },

    { id: "formal", type: "mcq", icon: "🎩", label: "Registro", level: "C1",
      title: "Preposición delante: registro formal",
      items: [
        { q: "Elige la versión formal correcta: «la empresa para la que trabajo».", o: ["the company for which I work", "the company for that I work", "the company which I work", "the company for who I work"], c: 0, why: "Preposición + which." },
        { q: "Elige la versión formal correcta: «el comité al que me dirigí».", o: ["the committee to which I wrote", "the committee to that I wrote", "the committee which I wrote to it", "the committee where I wrote to"], c: 0, why: "Preposición + which; nunca + that." },
        { q: "¿Cuál es incorrecta?", o: ["the man to who I spoke", "the man I spoke to", "the man to whom I spoke", "the man who I spoke to"], c: 0, why: "Tras preposición, whom." },
        { q: "¿Cuál es incorrecta?", o: ["the house in where I grew up", "the house where I grew up", "the house I grew up in", "the house in which I grew up"], c: 0, why: "where no lleva preposición delante." }
      ] },

    { id: "kwt-c1", type: "typed", icon: "🔑", label: "Transformación", level: "C1", exam: "C1 Advanced · Use of English Part 4",
      title: "Relativas avanzadas",
      intro: "Completa con entre tres y seis palabras, incluida la palabra clave.",
      items: [
        { src: "I have three cousins and all of them live in Canada.", key: "WHOM", pre: "I have three cousins,", post: "in Canada.", a: ["all of whom live", "all three of whom live"], show: "all of whom live", why: "Cuantificador + of whom." },
        { src: "Nobody arrived before Laura.", key: "FIRST", pre: "Laura was", post: "arrive.", a: ["the first (person |one )?to"], show: "the first to", why: "the first + to + infinitivo." },
        { src: "The man who is sitting by the window is my uncle.", key: "SITTING", pre: "The man", post: "is my uncle.", a: ["sitting by the window"], show: "sitting by the window", why: "Relativa reducida con -ing." },
        { src: "It doesn't matter what you decide; I'll support you.", key: "WHATEVER", pre: "I'll support you", post: ".", a: ["whatever you decide", "whatever you (may|might) decide"], show: "whatever you decide", why: "whatever = lo que sea que." },
        { src: "Under the new system, customers can return goods within a month.", key: "WHEREBY", pre: "There is a new system", post: "goods within a month.", a: ["whereby customers can return"], show: "whereby customers can return", why: "whereby = mediante el cual." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["The book that I read it was long.", "The book I read was long.", "The book which I read was long.", "The book that I read was long."], c: 0, why: "Sobra it." },
        { q: "¿Cuál NO es correcta?", o: ["My dad, that is retired, cooks.", "My dad, who is retired, cooks.", "My dad, who's retired, cooks.", "My dad, now retired, cooks."], c: 0, why: "Explicativa: nunca that." },
        { q: "¿Cuál NO es correcta?", o: ["She was the first in arrive.", "She was the first to arrive.", "She was the first one to arrive.", "She was the first person to arrive."], c: 0, why: "the first + to + infinitivo." },
        { q: "¿Cuál NO es correcta?", o: ["I've got two cats, both of them are black.", "I've got two cats, both of which are black.", "I've got two cats. Both of them are black.", "I've got two cats, and both of them are black."], c: 0, why: "Dos oraciones unidas solo por coma (comma splice): en inglés cuidado hace falta of which, una conjunción (and) o un punto." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "The village that refused to die",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "Twenty years ago, the village {0} my grandparents were born had only forty inhabitants, most of {1} were over seventy. Then a woman {2} family had emigrated decades earlier came back and opened a small bakery. People {3} lived nearby started to visit, {4} encouraged others to return. Today the village has a school, a café and a cooperative {5} sells local cheese all over Europe. {6} visits it now finds it hard to believe it was nearly abandoned.",
      gaps: [
        { a: ["where"], show: "where" },
        { a: ["whom"], show: "whom" },
        { a: ["whose"], show: "whose" },
        { a: ["who|that"], show: "who" },
        { a: ["which"], show: "which" },
        { a: ["that|which"], show: "that" },
        { a: ["whoever"], show: "Whoever" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "The man who his car was stolen.", ok: false, fix: "The man whose car was stolen." },
        { s: "The film we saw was great.", ok: true },
        { s: "The film won the prize was great.", ok: false, fix: "The film that won the prize was great." },
        { s: "London, which is huge, never sleeps.", ok: true },
        { s: "London, that is huge, never sleeps.", ok: false, fix: "London, which is huge, never sleeps." },
        { s: "The book that I read it.", ok: false, fix: "The book that I read." },
        { s: "What I want is peace.", ok: true },
        { s: "He lied, what upset me.", ok: false, fix: "He lied, which upset me." },
        { s: "The person I spoke to was kind.", ok: true },
        { s: "The person to who I spoke.", ok: false, fix: "The person to whom I spoke." },
        { s: "People who speaks English.", ok: false, fix: "People who speak English." },
        { s: "She was the first to arrive.", ok: true },
        { s: "The people living there are nice.", ok: true },
        { s: "Two friends, both of whom are teachers.", ok: true },
        { s: "Two friends, both of who are teachers.", ok: false, fix: "Two friends, both of whom are teachers." },
        { s: "The town where I live in.", ok: false, fix: "The town where I live." },
        { s: "Whoever wins gets a prize.", ok: true },
        { s: "Everything what he said was true.", ok: false, fix: "Everything he said was true." },
        { s: "A company whose profits rose.", ok: true },
        { s: "The house in that I grew up.", ok: false, fix: "The house in which I grew up." }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Español e inglés",
      intro: "Encuentra las parejas: cada expresión con su equivalente.",
      pairs: [
        ["cuyo", "whose"], ["lo que", "what"], ["lo cual", "which"], ["donde", "where"],
        ["la mayoría de los cuales", "most of which"], ["quienquiera que", "whoever"], ["mediante el cual", "whereby"], ["con quien", "with whom"]
      ] },

    { id: "match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Une las dos mitades",
      intro: "Toca un principio de la izquierda y luego su final.",
      pairs: [
        ["the man whose", "dog bit me"], ["the shop where", "I bought it"], ["the day when", "we met"], ["the reason why", "I left"], ["he failed,", "which surprised us"], ["the colleague I", "work with"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Objetos perdidos",
      intro: "Has perdido una mochila en un tren británico y llamas a la oficina de objetos perdidos. Elige siempre la frase bien construida.",
      nodes: [
        { text: "Te atiende un empleado: «Lost property, how can I help?» Explicas:",
          o: [
            { t: "I've lost a backpack which has a laptop inside.", ok: true, fb: "«Right. Which train were you on?»" },
            { t: "I've lost a backpack that it has a laptop inside.", fb: "Sobra it: that ya es el sujeto." },
            { t: "I've lost a backpack what has a laptop inside.", fb: "what no funciona como relativo tras un sustantivo." }
          ] },
        { text: "Te pregunta en qué tren ibas:",
          o: [
            { t: "The one that left Oxford at 9.15.", ok: true, fb: "«Got it. Can you describe the bag?»" },
            { t: "The one left Oxford at 9.15.", fb: "Relativo sujeto: no se puede omitir." },
            { t: "The one which it left Oxford at 9.15.", fb: "Pronombre duplicado." }
          ] },
        { text: "Describes la mochila, que era de tu hermana:",
          o: [
            { t: "It's blue. It belongs to my sister, whose name is on the label.", ok: true, fb: "«Ah, there's a name tag. Good.»" },
            { t: "It's blue. It belongs to my sister, who her name is on the label.", fb: "«cuyo» = whose." },
            { t: "It's blue. It belongs to my sister, that her name is on the label.", fb: "Explicativa sin that, y la posesión pide whose." }
          ] },
        { text: "La han encontrado. Te dice que la tiene un revisor:",
          o: [
            { t: "Great! Who's the person I should speak to?", ok: true, fb: "«Ask for Martin at platform 3.»" },
            { t: "Great! Who's the person to who I should speak?", fb: "Tras preposición, whom; o mejor, preposición al final." },
            { t: "Great! Who's the person I should speak to him?", fb: "Sobra him." }
          ] },
        { text: "Al recogerla das las gracias:",
          o: [
            { t: "Thank you so much. You've been very helpful, which I really appreciate.", ok: true, fb: "Martin sonríe: «Happy to help.»" },
            { t: "Thank you so much. You've been very helpful, what I really appreciate.", fb: "Relativo de frase: which." },
            { t: "Thank you so much. What you've been helpful I appreciate.", fb: "Orden imposible." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Recuperas la mochila y Martin te invita a un té." },
        { max: 2, text: "🎉 Mochila recuperada, con algún tropiezo." },
        { max: 99, text: "🎒 La mochila aparece, pero tardas en hacerte entender. Repasa la teoría." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Describe un lugar que conoces bien",
      intro: "Escribe cinco o seis frases sobre un pueblo, barrio o ciudad: quién vive allí, qué hay y por qué te importa.",
      checklist: [
        "He usado who, which, whose y where al menos una vez.",
        "He puesto al menos una explicativa entre comas, sin that.",
        "No he duplicado pronombres (the place where I live in ✗, the book that I read it ✗).",
        "He usado which para comentar una frase entera.",
        "Reto C1: he incluido una relativa reducida (-ing / -ed) o most of which / whom."
      ],
      plan: [
        "Presenta el lugar con una explicativa (X, which is…).",
        "Habla de la gente (people who…, a neighbour whose…).",
        "Cierra con lo que más te gusta (What I love most is…)."
      ],
      words: [70, 110],
      model: "The neighbourhood where I grew up, which is on the edge of the city, has changed a lot. Most of the people living there now are young families, many of whom moved in recently. There's a bakery whose owner remembers everyone's name, and a park where we used to play football. The old cinema, which closed years ago, has become a library, which I think is a great idea. What I love most is the market on Saturdays." },

    { id: "redacta-informe", type: "write", icon: "📄", label: "Redacción", level: "C1", exam: "C1 Advanced · Writing Part 2 (informe)",
      title: "Informe sobre un servicio local",
      genre: "Informe", words: [220, 260], minutes: 40,
      task: "El ayuntamiento quiere mejorar los servicios para nuevos residentes. Escribe un informe que describa los servicios actuales, señale problemas y proponga mejoras.",
      plan: [
        "Introducción: propósito del informe.",
        "Servicios actuales (relativas explicativas para añadir datos).",
        "Problemas (most of which, none of whom).",
        "Recomendaciones (a scheme whereby…, whoever…)."
      ],
      useful: ["The aim of this report is to…", "…, most of whom are…", "a scheme whereby…", "…, which means that…", "Residents living in…"],
      checklist: [
        "Relativas explicativas con which / who, nunca that tras coma.",
        "Al menos una construcción cuantificador + of whom / which.",
        "Una relativa reducida y, si encaja, whereby.",
        "Registro formal: preposición delante del relativo cuando suene natural."
      ],
      model: "Introduction\nThe aim of this report is to assess the services available to new residents and to suggest improvements.\n\nCurrent services\nThe town hall runs a welcome office, which opens three mornings a week. It also offers language classes, most of which are fully booked months in advance.\n\nProblems\nMany newcomers, a large number of whom work full-time, cannot visit the office during its opening hours. Information on the website, which has not been updated since 2021, is often inaccurate. Residents living in the outer districts also complain that there is no office near them.\n\nRecommendations\nFirstly, the office should open on at least one evening a week. Secondly, the council could introduce a scheme whereby volunteers act as mentors to new families. Finally, whoever is responsible for the website should review it every six months.\n\nConclusion\nThese measures, none of which would be expensive, would make the town far more welcoming.",
      next: "reescribe el apartado de problemas como un correo informal a un vecino." }
  ],

  path: [
    { title: "who, which, that, whose", level: "B2", desc: "Un «que», varios relativos", steps: [{ ex: "descubre", pre: true }, { t: "basico" }, { ex: "opciones-b2" }, { ex: "huecos" }] },
    { title: "Omitir el relativo", level: "B2", desc: "Sujeto u objeto", steps: [{ t: "omitir" }, { ex: "omitir" }] },
    { title: "Con coma o sin coma", level: "B2", desc: "Especificativas y explicativas", steps: [{ t: "explicativas" }, { ex: "comas" }, { ex: "gemelas" }] },
    { title: "what y which", level: "B2", desc: "«lo que» y «lo cual»", steps: [{ t: "what" }, { ex: "del-espanol" }, { ex: "match" }] },
    { title: "Preposiciones", level: "B2", desc: "the person I spoke to", steps: [{ t: "preposiciones" }, { ex: "preposiciones" }] },
    { title: "Pronunciación", level: "B2", desc: "which, whose y las pausas", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "ordena" }, { ex: "kwt-b2" }] },
    { title: "Relativas reducidas", level: "C1", desc: "living, made, the first to", steps: [{ t: "reducidas" }, { ex: "reducidas" }] },
    { title: "most of whom, whereby, whoever", level: "C1", desc: "Relativos avanzados y registro formal", steps: [{ t: "cuantificadores" }, { ex: "cuantificadores" }, { ex: "formal" }, { ex: "kwt-c1" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }, { ex: "redacta-informe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "objetos", icon: "🎒", title: "Objetos perdidos", desc: "Cinco decisiones para recuperar una mochila en un tren británico.",
      steps: [{ ex: "historia" }] },
    { id: "editor", icon: "🪢", title: "El editor de relativas", desc: "Una revista te encarga limpiar los textos de un colaborador que lo traduce todo con «que».",
      steps: [
        { say: "Bienvenido a la redacción. Nuestro colaborador escribe <b>that</b> para todo y repite pronombres. Calienta con las equivalencias." },
        { ex: "memory" },
        { say: "Ahora sus textos. Cada frase tiene un fallo." },
        { ex: "detective" },
        { say: "El director dicta en castellano. Cuidado con «cuyo» y «lo cual»." },
        { ex: "del-espanol" },
        { say: "Última prueba: sesenta segundos contra el reloj." },
        { ex: "contrarreloj" },
        { say: "Textos impecables. El colaborador ya escribe whose sin pensarlo." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "cloze" }, { ex: "kwt-b2" }, { ex: "kwt-c1" }] }
});
