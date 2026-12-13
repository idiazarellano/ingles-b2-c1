/* Unidad: The future (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 19-25;
   Advanced Grammar in Use (3.ª ed.) unidades 13-17. Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "future",
  title: "The future",
  subtitle: "will, going to, presente con valor de futuro y futuros perfectos",
  block: "Verbos",
  icon: "🔮",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    going: "ˈɡəʊɪŋ", shall: "ʃæl", probably: "ˈprɒbəbli", likely: "ˈlaɪkli",
    verge: "vɜːdʒ", bound: "baʊnd", due: "djuː", schedule: "ˈʃedjuːl", tomorrow: "təˈmɒrəʊ", arrangement: "əˈreɪndʒmənt"
  },

  theory: [
    { id: "decision", level: "B2", title: "Decidir en el momento: will, no el presente", html: `
      <p>En español decidimos u ofrecemos ayuda en presente: «¿te ayudo?», «vale, lo cojo yo», «mañana voy». En inglés el presente simple <b>no</b> sirve para eso.</p>
      <table class="grid">
        <tr><th>Español</th><th>Inglés</th><th>Por qué</th></tr>
        <tr><td>¿Te ayudo?</td><td><span class="en"><b>Shall I</b> help you?</span> / <span class="en">I<b>'ll</b> help you.</span></td><td>Ofrecimiento: <i>shall I</i> en pregunta, <i>will</i> en afirmación. Nunca <s>Do I help you?</s></td></tr>
        <tr><td>Vale, lo cojo yo.</td><td><span class="en">OK, I<b>'ll</b> get it.</span></td><td>Decisión tomada al hablar.</td></tr>
        <tr><td>¿Pedimos una pizza?</td><td><span class="en"><b>Shall we</b> order a pizza?</span></td><td>Sugerencia: <i>shall we</i>.</td></tr>
        <tr><td>Mañana voy (ya está quedado).</td><td><span class="en">I<b>'m going</b> tomorrow.</span></td><td>Plan acordado: present continuous.</td></tr>
        <tr><td>Te lo prometo, no se lo digo.</td><td><span class="en">I promise I <b>won't</b> tell her.</span></td><td>Promesas: will.</td></tr>
      </table>
      <p>Regla práctica: si en español usas presente para un futuro, en inglés casi nunca será presente simple (salvo horarios, ver más abajo).</p>` },
    { id: "goingto", level: "B2", title: "will, going to y present continuous", html: `
      <ul>
        <li><b>going to</b>: intención ya decidida. <span class="en">I<b>'m going to</b> look for a new job this year.</span></li>
        <li><b>present continuous</b>: plan acordado con otros, con hora o lugar. <span class="en">I<b>'m meeting</b> the dentist at five.</span></li>
        <li><b>will</b>: decisión en el momento, ofertas, promesas y predicciones de opinión. <span class="en">I think it<b>'ll</b> rain.</span></li>
        <li><b>going to</b> para predicciones con pruebas delante: <span class="en">Look at those clouds. It<b>'s going to</b> rain.</span></li>
      </ul>
      <p>Con <i>probably</i>, <i>definitely</i>, <i>certainly</i>: van <b>detrás</b> de <i>will</i> y <b>delante</b> de <i>won't</i>: <span class="en">She'll <b>probably</b> be late.</span> / <span class="en">She <b>probably</b> won't come.</span> Con <i>likely</i>: <span class="en">She<b>'s likely to</b> be late.</span></p>` },
    { id: "horarios", level: "B2", title: "Presente simple: horarios y oraciones temporales", html: `
      <ul>
        <li>Horarios fijos (trenes, clases, películas): <span class="en">The train <b>leaves</b> at 7.15.</span> <span class="en">The course <b>starts</b> on Monday.</span></li>
        <li>Tras <i>when, as soon as, before, after, until, if</i> con valor futuro, presente: <span class="en">I'll call you <b>when I arrive</b>.</span> Nunca <s>when I will arrive</s>. (Lo amplías en la unidad de condicionales.)</li>
      </ul>` },
    { id: "perfectos", level: "B2", title: "Future continuous y future perfect", html: `
      <ul>
        <li><b>will be + -ing</b>: acción en curso en un momento futuro. <span class="en">This time tomorrow I<b>'ll be flying</b> to Dublin.</span> También para preguntar con cortesía por planes: <span class="en"><b>Will you be using</b> the car tonight?</span></li>
        <li><b>will have + participio</b>: terminado antes de un momento futuro, normalmente con <i>by</i>. <span class="en">By June I<b>'ll have finished</b> my thesis.</span></li>
        <li><b>will have been + -ing</b>: duración hasta ese momento. <span class="en">In May I<b>'ll have been working</b> here for ten years.</span></li>
      </ul>
      <p><i>by</i> = como muy tarde; <i>until</i> = hasta (duración). <span class="en">I'll have finished <b>by</b> Friday.</span> / <span class="en">I'll be here <b>until</b> Friday.</span></p>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: 'll, won't, gonna", html: `
      <table class="grid">
        <tr><th>Escrito</th><th>Suena</th><th>Fíjate</th></tr>
        <tr><td><span class="en">I'll call you.</span> <button class="spk" data-say="I'll call you.">🔊</button></td><td>/aɪl/</td><td>La /l/ oscura se oye: sin ella, <span class="en">I call you</span>.</td></tr>
        <tr><td><span class="en">It'll be fine.</span> <button class="spk" data-say="It'll be fine.">🔊</button></td><td>/ˈɪtl/</td><td>Dos sílabas, la segunda casi sin vocal.</td></tr>
        <tr><td><span class="en">I won't go.</span> <button class="spk" data-say="I won't go.">🔊</button> / <span class="en">I want to go.</span> <button class="spk" data-say="I want to go.">🔊</button></td><td>/wəʊnt/ – /wɒnt/</td><td><i>won't</i> tiene diptongo /əʊ/; <i>want</i>, vocal corta.</td></tr>
        <tr><td><span class="en">I'm going to stay.</span> <button class="spk" data-say="I'm going to stay.">🔊</button></td><td>/ˈɡʌnə/</td><td>En habla rápida <i>going to</i> suena «gonna». No lo escribas en un examen.</td></tr>
        <tr><td><span class="en">Shall we go?</span> <button class="spk" data-say="Shall we go?">🔊</button></td><td>/ʃəl wi/</td><td><i>shall</i> débil en preguntas.</td></tr>
        <tr><td><span class="en">I'll have finished.</span> <button class="spk" data-say="I'll have finished by then.">🔊</button></td><td>/aɪl əv/</td><td><i>have</i> se reduce a /əv/.</td></tr>
      </table>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "inminente", level: "C1", title: "be about to, be due to, be on the verge of, be bound to", html: `
      <ul>
        <li><b>be about to</b> + infinitivo: a punto de. <span class="en">Hurry up, the film<b>'s about to</b> start.</span></li>
        <li><b>be on the verge / brink of</b> + -ing o sustantivo: al borde de (algo importante). <span class="en">They're <b>on the verge of</b> signing the deal.</span></li>
        <li><b>be due to</b> + infinitivo: previsto según horario. <span class="en">The plane <b>is due to</b> land at noon.</span> (<i>due to</i> + sustantivo es «debido a»).</li>
        <li><b>be bound to</b>: seguro que pasará. <span class="en">Don't worry, she<b>'s bound to</b> call.</span></li>
        <li><b>be to</b> (formal, noticias, órdenes): <span class="en">The President <b>is to</b> visit Japan next month.</span> <span class="en">You <b>are not to</b> leave the building.</span></li>
      </ul>` },
    { id: "pasado", level: "C1", title: "El futuro visto desde el pasado", html: `
      <p>Para contar lo que se preveía en un momento pasado, todo da un paso atrás:</p>
      <ul>
        <li><span class="en">I knew it <b>would</b> rain.</span> (will → would)</li>
        <li><span class="en">I <b>was going to</b> call you, but I forgot.</span> (plan que no se cumplió)</li>
        <li><span class="en">I was hoping it <b>would be</b> a meme.</span> No <s>I was hoping that to be</s>.</li>
        <li><span class="en">She <b>was about to</b> leave when the phone rang.</span> / <span class="en">They <b>were to</b> meet again years later.</span> (literario: el destino)</li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["The phone's ringing. — I'll get it!", "It's heavy. — I'll help you.", "I'm cold. — I'll close the window."],
          q: "¿Cuándo se tomó cada decisión?",
          o: ["En el momento de hablar", "Hace días", "No hay decisión"], c: 0,
          why: "Decisión espontánea: will. En español diríamos «lo cojo yo», en presente." },
        { ex: ["I'm going to learn to drive this year.", "We're going to paint the kitchen.", "She's going to quit her job."],
          q: "¿Qué expresan estas frases?",
          o: ["Intenciones decididas antes", "Horarios oficiales", "Promesas"], c: 0,
          why: "going to: intención previa." },
        { ex: ["I'm seeing the doctor on Friday.", "We're flying to Rome tomorrow.", "They're getting married in June."],
          q: "¿Qué tienen en común?",
          o: ["Planes acordados con fecha", "Acciones que ocurren ahora", "Hábitos"], c: 0,
          why: "Present continuous para citas y planes cerrados." }
      ] },

    { id: "opciones-b2", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "will, going to o present continuous",
      items: [
        { q: "That bag looks heavy. ___ help you?", o: ["Shall I", "Do I", "Am I going to", "Will I"], c: 0, why: "Ofrecimiento: Shall I…? «¿Te ayudo?» no se traduce en presente." },
        { q: "— We've run out of milk. — Oh, I ___ some on the way home.", o: ["'ll buy", "buy", "'m buying", "bought"], c: 0, why: "Decisión en el momento." },
        { q: "I ___ my parents this weekend. We booked the tickets last month.", o: ["'m visiting", "'ll visit", "visit", "will be visit"], c: 0, why: "Plan acordado: present continuous." },
        { q: "Look at that sky! It ___ .", o: ["'s going to rain", "rains", "will raining", "is raining to"], c: 0, why: "Predicción con pruebas visibles: going to." },
        { q: "I think Spain ___ the match.", o: ["will win", "wins", "is winning", "win"], c: 0, why: "Opinión sobre el futuro (I think): will." },
        { q: "The last bus ___ at 23.40.", o: ["leaves", "will be leaving", "is going to leave", "leave"], c: 0, why: "Horario fijo: presente simple." },
        { q: "___ we go for a walk after lunch?", o: ["Shall", "Will", "Do", "Are"], c: 0, why: "Sugerencia: Shall we…?" },
        { q: "I promise I ___ anyone.", o: ["won't tell", "don't tell", "'m not telling", "not tell"], c: 0, why: "Promesa: will / won't." }
      ] },

    { id: "huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Pon el verbo en la forma de futuro adecuada",
      intro: "Escribe solo lo que falta. Puedes usar contracciones.",
      items: [
        { pre: "— I can't open this jar. — Give it to me, I", hint: "do", post: "it.", a: ["will do"], show: "'ll do", why: "Ofrecimiento espontáneo." },
        { pre: "We", hint: "have", post: "dinner with Sara on Friday. It's all arranged.", a: ["are having", "are going to have"], show: "'re having", why: "Plan acordado: present continuous." },
        { pre: "I've decided: I", hint: "apply", post: "for that job.", a: ["am going to apply"], show: "'m going to apply", why: "Intención ya decidida: going to." },
        { pre: "The film", hint: "start", post: "at 9, so don't be late.", a: ["starts", "is starting"], show: "starts", why: "Horario: presente simple." },
        { pre: "I'll text you as soon as I", hint: "get", post: "home.", a: ["get"], show: "get", why: "Tras as soon as, presente: no will get." },
        { pre: "Don't worry, it", hint: "probably / be", post: "fine.", a: ["will probably be", "is probably going to be"], show: "'ll probably be", why: "probably va tras will." },
        { pre: "She", hint: "probably / not / come", post: "to the party.", a: ["probably will not come", "probably is not going to come", "is probably not going to come"], show: "probably won't come", why: "probably va delante de won't." }
      ] },

    { id: "del-espanol", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "«¿Te ayudo?», «mañana voy»",
      intro: "Traduce al inglés. No calques el presente del español.",
      items: [
        { src: "¿Te ayudo con las bolsas?", a: ["shall i help you( carry)? (with )?the bags\\??", "can i help you (with|carry) the bags", "do you want me to help you (with|carry) the bags"], show: "Shall I help you with the bags?", why: "Oferta: Shall I…? Nunca Do I help you?" },
        { src: "¿Abro la ventana?", a: ["shall i open the window", "do you want me to open the window"], show: "Shall I open the window?", why: "Shall I + infinitivo." },
        { src: "Vale, pago yo.", a: ["((ok|okay|alright|all right|fine|right) )?i will (pay( for it| this time)?|get (this|it))"], show: "OK, I'll pay.", why: "Decisión en el momento: will." },
        { src: "Mañana voy al médico (ya tengo cita).", a: ["i am (going to|seeing) the doctor('s)? tomorrow", "tomorrow i am (going to|seeing) the doctor('s)?", "i am going to the doctor 's tomorrow"], show: "I'm seeing the doctor tomorrow.", why: "Cita acordada: present continuous." },
        { src: "¿Quedamos a las ocho?", a: ["shall we meet at (eight|8)( o'clock| pm)?", "shall we say (eight|8)"], show: "Shall we meet at eight?", why: "Sugerencia: Shall we…?" },
        { src: "Te llamo cuando llegue.", a: ["i will (call|phone|ring) you when i (arrive|get there|get here|get home)"], show: "I'll call you when I arrive.", why: "will en la principal, presente tras when." },
        { src: "No se lo digo a nadie, te lo prometo.", a: ["i will not tell anyone( i promise)?", "i promise i will not tell anyone", "i will not tell anybody( i promise)?", "i promise i will not tell anybody"], show: "I won't tell anyone, I promise.", why: "Promesa: won't." }
      ] },

    { id: "horarios", type: "mcq", icon: "🚆", label: "Elige", level: "B2",
      title: "Horarios y oraciones temporales",
      items: [
        { q: "Our flight ___ at 6 a.m., so we need to get up at 3.", o: ["leaves", "will leave", "is leaving to", "leave"], c: 0, why: "Horario oficial: presente simple." },
        { q: "I'll wait here until you ___ back.", o: ["come", "will come", "'ll be coming", "came"], c: 0, why: "until + presente con valor futuro." },
        { q: "Before you ___ , turn off the lights.", o: ["leave", "will leave", "are going to leave", "left"], c: 0, why: "before + presente." },
        { q: "What time ___ the museum open tomorrow?", o: ["does", "will", "is", "shall"], c: 0, why: "Horario fijo: presente simple." },
        { q: "When she ___ her degree, she'll look for a job abroad.", o: ["finishes", "will finish", "is finishing", "finished"], c: 0, why: "Tras when con valor futuro, presente (o present perfect)." }
      ] },

    { id: "shall-match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada situación con su frase",
      intro: "Toca una situación de la izquierda y luego la frase que le corresponde.",
      pairs: [
        ["Ofrecer ayuda", "Shall I carry that?"],
        ["Sugerir un plan", "Shall we get a taxi?"],
        ["Decidir en el momento", "I'll have the fish."],
        ["Intención previa", "I'm going to quit."],
        ["Cita acordada", "I'm meeting Ana at six."],
        ["Horario", "The train leaves at ten."]
      ] },

    { id: "perfectos", type: "mcq", icon: "⏳", label: "Elige", level: "B2",
      title: "Future continuous, future perfect",
      items: [
        { q: "This time next week I ___ on a beach in Crete.", o: ["'ll be lying", "'ll lie", "'ll have lain", "lie"], c: 0, why: "Acción en curso en un momento futuro." },
        { q: "By the end of the year I ___ my thesis.", o: ["'ll have finished", "'ll be finishing", "finish", "'m finishing"], c: 0, why: "by + acción terminada: future perfect." },
        { q: "Next month we ___ here for twenty years.", o: ["'ll have been living", "'ll live", "'re living", "'ll be lived"], c: 0, why: "Duración hasta un momento futuro: future perfect continuous." },
        { q: "___ the car this evening? I need it.", o: ["Will you be using", "Will you have used", "Do you use", "Shall you use"], c: 0, why: "Pregunta cortés por planes: future continuous." },
        { q: "Don't call at nine. We ___ dinner then.", o: ["'ll be having", "'ll have had", "have", "'re going to have had"], c: 0, why: "En mitad de la cena: future continuous." },
        { q: "I'll have finished ___ Friday.", o: ["by", "until", "since", "for"], c: 0, why: "by = como muy tarde. until marca duración." }
      ] },

    { id: "perfectos-drill", type: "typed", icon: "🔁", label: "Repaso intensivo", level: "B2",
      title: "will be -ing, will have done",
      intro: "Escribe el verbo en future continuous o future perfect.",
      items: [
        { pre: "At 10 tomorrow I", hint: "sit", post: "my exam.", a: ["will be sitting", "will be taking"], show: "'ll be sitting", why: "En curso a esa hora." },
        { pre: "By the time you arrive, we", hint: "eat", post: "everything.", a: ["will have eaten"], show: "'ll have eaten", why: "by the time + future perfect." },
        { pre: "In June she", hint: "work", post: "here for five years.", a: ["will have been working", "will have worked"], show: "'ll have been working", why: "Duración hasta junio." },
        { pre: "Don't phone at 8. I", hint: "drive", post: "home.", a: ["will be driving"], show: "'ll be driving", why: "En curso." },
        { pre: "By 2030 they", hint: "build", post: "the new line.", a: ["will have built", "will have finished building"], show: "'ll have built", why: "Terminado antes de 2030." },
        { pre: "I", hint: "not finish", post: "the report by Monday, sorry.", a: ["will not have finished"], show: "won't have finished", why: "Negativa de future perfect." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "I'll call you.", o: ["I'll call you.", "I call you.", "I called you."], c: 0, why: "Busca la /l/ oscura tras I." },
        { say: "I won't go.", o: ["I won't go.", "I want to go.", "I don't go."], c: 0, why: "won't /wəʊnt/ con diptongo." },
        { say: "It'll be fine.", o: ["It'll be fine.", "It'd be fine.", "It's fine."], c: 0, why: "It'll: dos sílabas." },
        { say: "We'll be waiting.", o: ["We'll be waiting.", "We're waiting.", "We'd be waiting."], c: 0, why: "be se oye entre we'll y waiting." },
        { say: "She'll have left by then.", o: ["She'll have left by then.", "She's left by then.", "She'll leave by then."], c: 0, why: "have débil /əv/." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "I'll let you know tomorrow.", a: ["i will let you know tomorrow"], show: "I'll let you know tomorrow.", why: "'ll casi se funde con let." },
        { say: "Shall we get a taxi?", a: ["shall we get a taxi"], show: "Shall we get a taxi?", why: "shall débil." },
        { say: "I won't be long.", a: ["i will not be long"], show: "I won't be long.", why: "won't, no want." },
        { say: "We're going to miss the train.", a: ["we are going to miss the train"], show: "We're going to miss the train.", why: "going to suena gonna." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "Do I help you with your suitcase?", wrong: [0], fix: "Shall I help you with your suitcase?", why: "Ofrecimiento: Shall I, no Do I." },
        { s: "I'll call you when I will arrive.", wrong: [5], fix: "I'll call you when I arrive.", why: "Tras when con valor futuro, presente." },
        { s: "She won't probably come tonight.", wrong: [1, 2], fix: "She probably won't come tonight.", why: "probably delante de won't." },
        { s: "I meet my sister tomorrow at the airport.", wrong: [1], fix: "I'm meeting my sister tomorrow at the airport.", why: "Plan acordado: present continuous." },
        { s: "By next June I will finish my degree.", wrong: [4], fix: "By next June I will have finished my degree.", why: "by + momento futuro: future perfect." },
        { s: "I'll have finished it until Friday.", wrong: [4], fix: "I'll have finished it by Friday.", why: "Plazo límite: by." },
        { s: "I think it rains later, so take an umbrella.", wrong: [3], fix: "I think it'll rain later, so take an umbrella.", why: "Predicción de opinión (I think): will, no presente." },
        { s: "OK, I take the blue one.", wrong: [2], fix: "OK, I'll take the blue one.", why: "Decisión en el momento: will. Calco de «vale, me llevo el azul»." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "Do you want me to carry your bag?", key: "SHALL", pre: "", post: "your bag?", a: ["shall i carry"], show: "Shall I carry", why: "Do you want me to…? → Shall I…?" },
        { src: "I plan to start a course in September.", key: "GOING", pre: "I", post: "a course in September.", a: ["am going to (start|begin|do|take)"], show: "'m going to start", why: "Intención: going to." },
        { src: "I expect she'll be late.", key: "PROBABLY", pre: "She", post: "late.", a: ["will probably be", "is probably going to be"], show: "'ll probably be", why: "probably tras will." },
        { src: "My thesis will be finished before June.", key: "HAVE", pre: "I", post: "my thesis by June.", a: ["will have (finished|completed)"], show: "'ll have finished", why: "before June → by June + future perfect." },
        { src: "I'm in the middle of a flight at noon tomorrow.", key: "FLYING", pre: "At noon tomorrow I", post: ".", a: ["will be flying"], show: "'ll be flying", why: "Acción en curso: future continuous." },
        { src: "Let's take the train.", key: "WE", pre: "", post: "the train?", a: ["shall we (take|get|catch)"], show: "Shall we take", why: "Let's → Shall we…?" }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿Cuál dice alguien que acaba de decidirlo?", o: ["I'm going to buy a bike.", "I'll buy a bike, then."], c: 1, why: "will: decisión en el momento." },
        { q: "¿En cuál ya hay cita con el médico?", o: ["I'll see the doctor tomorrow.", "I'm seeing the doctor tomorrow."], c: 1, why: "Present continuous: acordado." },
        { q: "¿Cuál es una pregunta cortés sobre planes, no una petición?", o: ["Will you lend me the car?", "Will you be using the car tonight?"], c: 1, why: "Future continuous suena neutro: solo pregunto." },
        { q: "¿Cuál pregunta tu opinión sobre si hacer algo?", o: ["Will I open the window?", "Shall I open the window?"], c: 1, why: "Shall I = ¿quieres que…?" },
        { q: "¿En cuál el informe estará terminado a las cinco?", o: ["I'll be writing the report at five.", "I'll have written the report by five."], c: 1, why: "Future perfect: terminado." },
        { q: "¿Cuál indica que el plan no se cumplió?", o: ["I was going to call you.", "I'm going to call you."], c: 0, why: "was going to: futuro en el pasado frustrado." }
      ] },

    { id: "inminente", type: "mcq", icon: "⚡", label: "Elige", level: "C1",
      title: "about to, due to, on the verge of, bound to",
      items: [
        { q: "Hurry up! The train is ___ leave.", o: ["about to", "on the verge of", "due", "bound"], c: 0, why: "a punto de: be about to + infinitivo." },
        { q: "The company is ___ collapse after months of losses.", o: ["on the verge of", "about", "due to", "bound for"], c: 0, why: "on the verge of + sustantivo (collapse) o -ing: al borde del colapso." },
        { q: "The new bridge is ___ open in spring.", o: ["due to", "about", "on the verge to", "bound of"], c: 0, why: "Previsto oficialmente: be due to." },
        { q: "Don't worry about the exam: you're ___ pass. You've worked so hard.", o: ["bound to", "due to", "about to", "on the verge of"], c: 0, why: "Seguro que…: be bound to." },
        { q: "The Prime Minister ___ visit China next month, it was announced today.", o: ["is to", "will to", "is about", "is bound"], c: 0, why: "Registro de noticias: be to." },
        { q: "Students ___ use their phones during the exam.", o: ["are not to", "will not to", "are not due to", "are not about to"], c: 0, why: "Prohibición formal: be not to." }
      ] },

    { id: "inminente-typed", type: "typed", icon: "✏️", label: "Completa", level: "C1",
      title: "Futuro con be + to y compañía",
      intro: "Completa con la expresión que se pide entre paréntesis, en la forma correcta.",
      items: [
        { pre: "Sit down, the concert", hint: "a punto de / start", post: ".", a: ["('s|is) about to (start|begin)"], show: "'s about to start", why: "be about to + infinitivo." },
        { pre: "Scientists", hint: "al borde de / make", post: "a major breakthrough.", a: ["are on the (verge|brink) of making"], show: "are on the verge of making", why: "on the verge of + -ing." },
        { pre: "The parcel", hint: "previsto / arrive", post: "on Thursday.", a: ["('s|is) due to arrive"], show: "is due to arrive", why: "be due to + infinitivo." },
        { pre: "If you leave it there, someone", hint: "seguro que / take", post: "it.", a: ["('s|is) bound to take", "('s|is) sure to take"], show: "is bound to take", why: "be bound to = es seguro que." },
        { pre: "I", hint: "iba a / call", post: "you, but my phone died.", a: ["was going to (call|phone|ring)", "was about to (call|phone|ring)"], show: "was going to call", why: "Futuro en el pasado." }
      ] },

    { id: "pasado", type: "typed", icon: "⏪", label: "Del español", level: "C1", lenient: true,
      title: "El futuro visto desde el pasado",
      intro: "Traduce al inglés.",
      items: [
        { src: "Sabía que llovería.", a: ["i knew (that )?it would rain"], show: "I knew it would rain.", why: "will → would." },
        { src: "Esperaba que fuera un meme.", a: ["i (was hoping|hoped) (that )?it would be a meme"], show: "I was hoping it would be a meme.", why: "No I was hoping that to be." },
        { src: "Iba a llamarte, pero se me olvidó.", a: ["i was going to (call|phone|ring) you but i forgot"], show: "I was going to call you, but I forgot.", why: "Plan frustrado: was going to." },
        { src: "Estaba a punto de salir cuando sonó el teléfono.", a: ["i was (just )?about to (leave|go out) when the (phone|telephone) rang"], show: "I was about to leave when the phone rang.", why: "was about to + infinitivo." }
      ] },

    { id: "kwt-c1", type: "typed", icon: "🔑", label: "Transformación", level: "C1", exam: "C1 Advanced · Use of English Part 4",
      title: "Futuros avanzados con palabra clave",
      intro: "Completa con entre tres y seis palabras, incluida la palabra clave.",
      items: [
        { src: "The meeting is scheduled to start at ten.", key: "DUE", pre: "The meeting", post: "at ten.", a: ["is due to (start|begin)"], show: "is due to start", why: "scheduled → be due to." },
        { src: "I'm sure she'll forget.", key: "BOUND", pre: "She", post: ".", a: ["is bound to forget"], show: "is bound to forget", why: "I'm sure … will → be bound to." },
        { src: "They are very close to signing the contract.", key: "VERGE", pre: "They", post: "the contract.", a: ["are on the verge of signing"], show: "are on the verge of signing", why: "very close to → on the verge of + -ing." },
        { src: "I intended to tell you, but I didn't have time.", key: "GOING", pre: "I", post: "you, but I didn't have time.", a: ["was going to tell"], show: "was going to tell", why: "Intención frustrada: was going to." },
        { src: "In March it will be ten years since we moved here.", key: "LIVING", pre: "In March we", post: "here for ten years.", a: ["will have been living"], show: "'ll have been living", why: "Duración hasta un momento futuro." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["Shall I help you with the bags?"], why: "Oferta: Shall I + infinitivo." },
        { a: ["She probably won't come tonight."], why: "probably delante de won't." },
        { a: ["I'll call you when I arrive.", "When I arrive, I'll call you."], why: "Presente tras when." },
        { a: ["By June I'll have finished my thesis.", "I'll have finished my thesis by June."], why: "by + future perfect." },
        { a: ["The plane is due to land at noon."], why: "be due to + infinitivo." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["I'll tell you when I'll know.", "I'll tell you when I know.", "I'll tell you as soon as I know.", "I'll tell you once I know."], c: 0, why: "Tras when, presente." },
        { q: "¿Cuál NO es una forma natural de ofrecer ayuda?", o: ["Do I help you?", "Shall I help you?", "I'll help you.", "Can I help you?"], c: 0, why: "Do I help you? es calco del español." },
        { q: "¿Cuál NO es correcta?", o: ["She's on the verge to leave.", "She's about to leave.", "She's due to leave at six.", "She's bound to leave early."], c: 0, why: "on the verge of + -ing." },
        { q: "¿Cuál NO es correcta?", o: ["He'll probably not to come.", "He probably won't come.", "He's unlikely to come.", "He's not likely to come."], c: 0, why: "Tras will, infinitivo sin to." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "Plans for next year",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "Next year is going to be a big one for me. I'm {0} to move to Dublin in September, and my flight is already booked: it {1} on the 3rd at 7 a.m. By Christmas I will {2} been living there for almost four months. My friends think I'm {3} to miss the sun, and they are probably right. Still, I {4} let the weather stop me. As soon as I {5} settled, I'll invite everyone over.",
      gaps: [
        { a: ["going|planning|hoping"], show: "going" },
        { a: ["leaves|departs|goes"], show: "leaves" },
        { a: ["have"], show: "have" },
        { a: ["bound|sure|certain|likely|going"], show: "bound" },
        { a: ["will not|shall not"], show: "won't" },
        { a: ["am|get|feel"], show: "'m" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "Shall I close the door?", ok: true },
        { s: "Do I close the door?", ok: false, fix: "Shall I close the door?" },
        { s: "I'll call you when I will get home.", ok: false, fix: "I'll call you when I get home." },
        { s: "I'm meeting Laura at six.", ok: true },
        { s: "She won't probably come.", ok: false, fix: "She probably won't come." },
        { s: "The train leaves at 7.15.", ok: true },
        { s: "By May I'll have finished.", ok: true },
        { s: "I'll have finished until May.", ok: false, fix: "I'll have finished by May." },
        { s: "This time tomorrow I'll be flying.", ok: true },
        { s: "It's about to rain.", ok: true },
        { s: "They're on the verge to win.", ok: false, fix: "They're on the verge of winning." },
        { s: "She's bound to say yes.", ok: true },
        { s: "I was going to call you.", ok: true },
        { s: "I was hoping that to be true.", ok: false, fix: "I was hoping it would be true." },
        { s: "OK, I pay this time.", ok: false, fix: "OK, I'll pay this time." },
        { s: "Shall we order a pizza?", ok: true },
        { s: "Look at that driver! He's going to crash!", ok: true },
        { s: "I think it rains tomorrow.", ok: false, fix: "I think it'll rain tomorrow." }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2-C1",
      title: "Cada uso con su forma",
      intro: "Encuentra las parejas: cada idea con su forma de futuro.",
      pairs: [
        ["a punto de", "be about to"], ["previsto para", "be due to"], ["seguro que", "be bound to"], ["al borde de", "be on the verge of"],
        ["¿te ayudo?", "shall I…?"], ["cita acordada", "present continuous"], ["intención", "going to"], ["terminado para entonces", "will have done"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Un fin de semana en Londres",
      intro: "Organizas un fin de semana con un amigo inglés. Elige siempre la frase bien construida.",
      nodes: [
        { text: "Llegas a la estación y tu amigo Tom carga con una maleta enorme. Le dices:",
          o: [
            { t: "Shall I take one of those?", ok: true, fb: "«Oh, cheers! That'd be great.»" },
            { t: "Do I take one of those?", fb: "Tom duda: ¿le preguntas o te lo preguntas a ti? Ofrecimiento: Shall I." },
            { t: "I take one of those?", fb: "Calco de «¿te cojo una?». Usa Shall I…?" }
          ] },
        { text: "Tom pregunta qué haréis mañana. Ya tienes entradas para un musical:",
          o: [
            { t: "We're seeing a musical tomorrow night.", ok: true, fb: "«Brilliant, which one?»" },
            { t: "We see a musical tomorrow night.", fb: "Suena a horario o a hábito. Plan acordado: present continuous." },
            { t: "We will see a musical tomorrow night, I decide now.", fb: "Las entradas ya están compradas: no es decisión del momento." }
          ] },
        { text: "Mirando el cielo gris, Tom dice: «Should we take umbrellas?»:",
          o: [
            { t: "Yes, look at those clouds. It's going to pour.", ok: true, fb: "Cogéis paraguas. Bien hecho." },
            { t: "Yes, it rains in a minute.", fb: "Predicción con pruebas: going to." },
            { t: "Yes, it will raining soon.", fb: "Tras will, infinitivo: will rain." }
          ] },
        { text: "El musical empieza a las siete y media. Tom pregunta a qué hora:",
          o: [
            { t: "It starts at half past seven.", ok: true, fb: "«Perfect, time for a pint first.»" },
            { t: "It's going to start at half past seven, I think it.", fb: "Horario: presente simple, y sobra el it." },
            { t: "It will be starting at half past seven, probably.", fb: "Demasiado rodeo para un horario." }
          ] },
        { text: "Al despediros, prometes escribirle:",
          o: [
            { t: "I'll text you as soon as I get home.", ok: true, fb: "«Safe travels, mate!»" },
            { t: "I'll text you as soon as I'll get home.", fb: "Tras as soon as, presente." },
            { t: "I text you when I will arrive.", fb: "Dos calcos: falta will en la principal y sobra en la temporal." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Tom ya está planeando visitarte en Madrid." },
        { max: 2, text: "🎉 Un gran fin de semana, con algún tropiezo gramatical." },
        { max: 99, text: "☔ Te mojaste y llegaste tarde al musical. Repasa la teoría." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Mis planes para el próximo año",
      intro: "Escribe cinco o seis frases sobre tus planes, citas y predicciones para el próximo año.",
      checklist: [
        "He distinguido intención (going to), plan acordado (present continuous) y predicción (will).",
        "He puesto probably detrás de will y delante de won't.",
        "He usado presente tras when, as soon as o until.",
        "He usado al menos un future perfect con by.",
        "Reto C1: he incluido be bound to, be due to o be about to."
      ],
      plan: [
        "Empieza con algo que ya has decidido (going to).",
        "Añade una cita o plan con fecha (present continuous).",
        "Termina con lo que habrás conseguido a final de año (will have done)."
      ],
      words: [70, 110],
      model: "Next year I'm going to take the C1 exam. I'm starting a preparation course in January, and the exam is due to take place in June. I'll probably find the writing part the hardest, but I won't give up. As soon as I get the results, I'm going to celebrate. By the end of the year I'll have read at least ten novels in English, and I'm bound to feel more confident." },

    { id: "redacta-correo", type: "write", icon: "📧", label: "Redacción", level: "B2", exam: "B2 First · Writing Part 2 (carta o correo)",
      title: "Organizar una visita",
      genre: "Correo informal", words: [120, 160], minutes: 25,
      task: "Un amigo inglés va a visitarte el mes que viene y te pregunta qué planes tienes. Escríbele: qué habéis quedado ya, qué podríais hacer, y ofrécete a ayudarle con algo.",
      plan: [
        "Saludo y entusiasmo por la visita.",
        "Planes ya cerrados: present continuous (We're having dinner with…).",
        "Sugerencias: Shall we…? / We could…",
        "Ofrecimiento: Shall I pick you up? / I'll send you…",
        "Cierre con una pregunta."
      ],
      useful: ["I can't wait to see you!", "Shall I pick you up at the airport?", "We're having dinner with my cousins on Saturday.", "I'll send you the details.", "Let me know when you've booked your flight."],
      checklist: [
        "Present continuous para planes acordados, will para ofrecimientos y decisiones.",
        "Shall I / Shall we para ofertas y sugerencias.",
        "Presente tras when / as soon as.",
        "Tono informal: contracciones y preguntas al lector."
      ],
      model: "Hi Tom,\n\nGreat news that you're coming! I can't wait to see you.\n\nSome things are already arranged: we're having dinner with my cousins on Saturday, and on Sunday we're going to a football match, as I've already got the tickets. The rest is up to you. Shall we spend a day in Toledo? It's only half an hour by train, and the trains leave every hour.\n\nWhat time does your flight land? Shall I pick you up at the airport? If it's very late, I'll book you a taxi instead. As soon as you know your flight number, send it to me and I'll check it.\n\nBy the way, it'll probably be hot, so pack light!\n\nSee you soon,\nPablo",
      next: "reescribe el correo como si fuera para un cliente que visita tu empresa, en registro formal." }
  ],

  // Recorrido de la unidad: cada etapa enlaza su teoría con su práctica.
  path: [
    { title: "Decidir, ofrecer, sugerir", level: "B2", desc: "«¿Te ayudo?» → Shall I help you?", steps: [{ ex: "descubre", pre: true }, { t: "decision" }, { ex: "shall-match" }, { ex: "del-espanol" }] },
    { title: "will, going to, present continuous", level: "B2", desc: "Intención, plan y predicción", steps: [{ t: "goingto" }, { ex: "opciones-b2" }, { ex: "huecos" }] },
    { title: "Horarios y oraciones temporales", level: "B2", desc: "The train leaves; when I arrive", steps: [{ t: "horarios" }, { ex: "horarios" }] },
    { title: "Futuros continuos y perfectos", level: "B2", desc: "will be doing, will have done", steps: [{ t: "perfectos" }, { ex: "perfectos" }, { ex: "perfectos-drill" }] },
    { title: "Pronunciación", level: "B2", desc: "'ll, won't y gonna", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "kwt-b2" }, { ex: "gemelas" }, { ex: "redacta-correo" }] },
    { title: "A punto de, previsto, seguro que", level: "C1", desc: "about to, due to, on the verge of, bound to, be to", steps: [{ t: "inminente" }, { ex: "inminente" }, { ex: "inminente-typed" }] },
    { title: "El futuro en el pasado", level: "C1", desc: "would, was going to, was about to", steps: [{ t: "pasado" }, { ex: "pasado" }, { ex: "kwt-c1" }, { ex: "ordena" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "londres", icon: "🇬🇧", title: "Un fin de semana en Londres", desc: "Cinco decisiones para organizar la visita sin calcos.",
      steps: [{ ex: "historia" }] },
    { id: "agencia", icon: "🗓️", title: "La agencia de viajes", desc: "Trabajas en una agencia y los clientes dictan en castellano.",
      steps: [
        { say: "Bienvenido a la <b>agencia</b>. Primero, repasa qué forma va con cada situación." },
        { ex: "shall-match" },
        { say: "Los clientes hablan en español y lo dicen todo en presente. Tradúcelo bien." },
        { ex: "del-espanol" },
        { say: "Revisa los folletos del becario: cada frase tiene un error." },
        { ex: "detective" },
        { say: "Último cliente con prisa: sesenta segundos." },
        { ex: "contrarreloj" },
        { say: "Todos los viajes reservados. Te ascienden a jefe de equipo." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "cloze" }, { ex: "kwt-b2" }, { ex: "kwt-c1" }] }
});
