/* Unidad: Prepositions (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 121-136;
   Common Mistakes at First Certificate. Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "prepositions",
  title: "Prepositions",
  subtitle: "Preposiciones dependientes, de lugar y de tiempo",
  block: "Palabra",
  icon: "📍",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    towards: "təˈwɔːdz", through: "θruː", throughout: "θruːˈaʊt", among: "əˈmʌŋ", behalf: "bɪˈhɑːf",
    regard: "rɪˈɡɑːd", responsible: "rɪˈspɒnsəbl", interested: "ˈɪntrəstɪd", married: "ˈmærid",
    depend: "dɪˈpend", aware: "əˈweə", worried: "ˈwʌrid", afraid: "əˈfreɪd", despite: "dɪˈspaɪt"
  },

  theory: [
    { id: "dependientes", level: "B2", title: "Preposiciones que van pegadas a una palabra", html: `
      <p>Muchas preposiciones no se eligen por lógica: van «soldadas» a un verbo, adjetivo o sustantivo. Apréndelas en bloque, nunca sueltas.</p>
      <table class="grid">
        <tr><th>Tipo</th><th>Inglés</th><th>Calco que evitar</th></tr>
        <tr><td>Verbo</td><td><span class="en">depend <b>on</b>, rely <b>on</b>, work <b>on</b> a project, think <b>about / of</b>, dream <b>of / about</b>, listen <b>to</b>, wait <b>for</b>, laugh <b>at</b></span></td><td><s>depend of</s>, <s>work in a project</s>, <s>think in</s>, <s>dream with</s></td></tr>
        <tr><td>Adjetivo</td><td><span class="en">good <b>at</b>, interested <b>in</b>, responsible <b>for</b>, married <b>to</b>, related <b>to</b>, afraid <b>of</b>, proud <b>of</b>, different <b>from</b>, keen <b>on</b>, aware <b>of</b></span></td><td><s>good in</s>, <s>interested on</s>, <s>married with</s>, <s>related with</s></td></tr>
        <tr><td>Sustantivo</td><td><span class="en">reason <b>for</b>, difference <b>between</b>, confidence <b>in</b>, increase <b>in</b>, solution <b>to</b>, attitude <b>towards</b>, mistake <b>in</b> the code</span></td><td><s>reason of</s>, <s>confidence on</s>, <s>a mistake on the code</s></td></tr>
      </table>
      <p>Truco: <b>married to</b> pero <b>get married</b> a secas si no dices con quién. <span class="en">She got married <b>to</b> a German.</span> / <span class="en">They got married in June.</span></p>` },
    { id: "sinprep", level: "B2", title: "Verbos que en inglés no llevan preposición", html: `
      <p>Lo contrario también pasa: verbos que en español piden <i>a, con, en, de</i> y en inglés van directos al complemento.</p>
      <ul>
        <li><span class="en"><b>discuss</b> the problem</span> (no <s>discuss about</s>)</li>
        <li><span class="en"><b>enter</b> the room</span> (no <s>enter in</s>)</li>
        <li><span class="en"><b>marry</b> someone</span> (no <s>marry with</s>)</li>
        <li><span class="en"><b>call / phone</b> your mother</span> (no <s>call to your mother</s>)</li>
        <li><span class="en"><b>attend</b> a class</span> (no <s>assist to</s>), <span class="en"><b>answer</b> the email</span>, <span class="en"><b>approach</b> the door</span>, <span class="en"><b>resemble</b> his father</span>, <span class="en"><b>lack</b> confidence</span></li>
      </ul>
      <p>Y al revés: <span class="en">listen <b>to</b> music</span>, <span class="en">wait <b>for</b> the bus</span>, <span class="en">ask <b>for</b> help</span> sí llevan preposición, aunque «escuchar música» o «esperar el autobús» no la lleven.</p>` },
    { id: "lugar", level: "B2", title: "in, on, at para lugares", html: `
      <table class="grid">
        <tr><th>at = un punto</th><th>in = dentro de un espacio</th><th>on = una superficie o línea</th></tr>
        <tr><td><span class="en">at home, at work, at the airport, at the station, at the door, at a party, at university</span></td><td><span class="en">in the kitchen, in Madrid, in the car, in my veins, in a photo, in the code</span></td><td><span class="en">on the table, on the wall, on the second floor, on the bus, on the left, on a website</span></td></tr>
      </table>
      <ul>
        <li>«Trabajo en casa»: <span class="en">I work <b>from home</b></span> (teletrabajo) o <span class="en">I work <b>at home</b></span>. Nunca <s>in my house</s> con este sentido.</li>
        <li>Recoger a alguien <b>en</b> el aeropuerto: <span class="en">pick someone up <b>at</b> the airport</span>.</li>
        <li><span class="en">in front <b>of</b></span> lleva siempre <i>of</i>: <span class="en">in front of my eyes</span>.</li>
        <li>Llegar: <span class="en">arrive <b>at</b></span> un sitio concreto, <span class="en">arrive <b>in</b></span> una ciudad o país. Nunca <s>arrive to</s>. Con <i>home</i>, nada: <span class="en">arrive home, get home, go home</span>.</li>
        <li>Distancia: <span class="en">five minutes <b>away</b></span>, no <s>five minutes ago from here</s>.</li>
      </ul>` },
    { id: "tiempo", level: "B2", title: "in, on, at para el tiempo", html: `
      <table class="grid">
        <tr><th>at</th><th>on</th><th>in</th></tr>
        <tr><td>Horas y momentos: <span class="en">at six, at night, at the weekend, at Christmas, at the moment</span></td><td>Días y fechas: <span class="en">on Monday, on 3 May, on my birthday, on Friday night</span></td><td>Periodos largos: <span class="en">in May, in 2019, in summer, in the morning, in the 90s</span></td></tr>
      </table>
      <ul>
        <li>Sin preposición ante <i>this, next, last, every</i>: <span class="en">next Monday, last week, every morning</span> (no <s>on next Monday</s>).</li>
        <li><span class="en"><b>in</b> two weeks</span> = dentro de dos semanas; <span class="en"><b>for</b> two weeks</span> = durante.</li>
        <li><span class="en"><b>on time</b></span> = puntual; <span class="en"><b>in time</b></span> = a tiempo (con margen).</li>
        <li><span class="en"><b>by</b> Friday</span> = como muy tarde el viernes; <span class="en"><b>until</b> Friday</span> = hasta el viernes (sin parar).</li>
      </ul>` },
    { id: "calcos", level: "B2", title: "en, por, con, de: los cuatro calcos", html: `
      <table class="grid">
        <tr><th>Español</th><th>Calco</th><th>Inglés</th></tr>
        <tr><td>pensar <b>en</b></td><td><s>think in</s></td><td><span class="en">think <b>about</b></span> (darle vueltas) / <span class="en">think <b>of</b></span> (opinión, idea)</td></tr>
        <tr><td>hablar <b>por</b> aquí</td><td><s>by here</s></td><td><span class="en">here, on this channel, over chat</span></td></tr>
        <tr><td>correr <b>por</b> las venas</td><td><s>by my veins</s></td><td><span class="en">runs <b>in</b> my veins</span></td></tr>
        <tr><td>casarse <b>con</b>, relacionado <b>con</b></td><td><s>married with, related with</s></td><td><span class="en">married <b>to</b>, related <b>to</b></span></td></tr>
        <tr><td>en comparación <b>con</b></td><td><s>regarding yesterday</s></td><td><span class="en">compared <b>to / with</b> yesterday</span></td></tr>
        <tr><td>depender <b>de</b>, enamorarse <b>de</b></td><td><s>depend of, fall in love of</s></td><td><span class="en">depend <b>on</b>, fall in love <b>with</b></span></td></tr>
        <tr><td>reírse <b>de</b></td><td><s>laugh of</s></td><td><span class="en">laugh <b>at</b></span></td></tr>
        <tr><td>confianza <b>en</b> ti</td><td><s>confidence on you</s></td><td><span class="en">confidence <b>in</b> you</span></td></tr>
      </table>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: preposiciones débiles", html: `
      <p>Las preposiciones casi nunca llevan acento: se reducen a una vocal neutra /ə/. Si las pronuncias fuertes, suena a que les das una importancia que no tienen.</p>
      <table class="grid">
        <tr><th>Escrito</th><th>Débil</th><th>Ejemplo</th></tr>
        <tr><td>at</td><td>/ət/</td><td><span class="en">I'm at home.</span> <button class="spk" data-say="I'm at home.">🔊</button></td></tr>
        <tr><td>for</td><td>/fə/</td><td><span class="en">waiting for the bus</span> <button class="spk" data-say="I'm waiting for the bus.">🔊</button></td></tr>
        <tr><td>to</td><td>/tə/</td><td><span class="en">married to a doctor</span> <button class="spk" data-say="She's married to a doctor.">🔊</button></td></tr>
        <tr><td>of</td><td>/əv/</td><td><span class="en">in front of the house</span> <button class="spk" data-say="in front of the house">🔊</button></td></tr>
        <tr><td>from</td><td>/frəm/</td><td><span class="en">I work from home.</span> <button class="spk" data-say="I work from home.">🔊</button></td></tr>
      </table>
      <p>Excepción: al final de la frase recuperan la forma fuerte. <span class="en">What are you looking <b>at</b>?</span> <button class="spk" data-say="What are you looking at?">🔊</button> /æt/. <span class="en">Who is it <b>for</b>?</span> <button class="spk" data-say="Who is it for?">🔊</button> /fɔː/.</p>
      <p>Ojo con <span class="en">through</span> <button class="spk" data-say="through">🔊</button> /θruː/ y <span class="en">towards</span> <button class="spk" data-say="towards">🔊</button> /təˈwɔːdz/.</p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "ing", level: "C1", title: "Preposición + -ing", html: `
      <p>Tras cualquier preposición, el verbo va en <b>-ing</b>, nunca en infinitivo. El español dice «capaz de hacer», «antes de salir», y el calco sale solo.</p>
      <ul>
        <li><span class="en">I'm interested <b>in learning</b> Japanese.</span> (no <s>in learn</s>)</li>
        <li><span class="en">She left <b>without saying</b> goodbye.</span></li>
        <li><span class="en"><b>Before signing</b> the contract, read it.</span></li>
        <li><span class="en">I'm used <b>to working</b> late.</span> / <span class="en">I look forward <b>to hearing</b> from you.</span> Aquí <i>to</i> es preposición, por eso -ing.</li>
        <li>Pero <span class="en">able <b>to do</b></span>: <i>able</i> lleva infinitivo, no <s>able of doing</s>. Si quieres preposición: <span class="en">capable <b>of doing</b></span>.</li>
      </ul>` },
    { id: "frases", level: "C1", title: "Locuciones preposicionales y preposición al final", html: `
      <ul>
        <li><span class="en"><b>in charge of</b></span> = a cargo de: <span class="en">She's in charge of the budget.</span></li>
        <li><span class="en"><b>on behalf of</b></span> = en nombre de: <span class="en">I'm writing on behalf of the committee.</span></li>
        <li><span class="en"><b>with regard to / regarding</b></span> = en cuanto a (formal). Nunca <s>with regards to</s> en registro cuidado.</li>
        <li><span class="en"><b>in terms of</b>, <b>in addition to</b>, <b>by means of</b>, <b>in spite of / despite</b></span> (sin <i>of</i> tras <i>despite</i>).</li>
      </ul>
      <p><b>Preposición al final</b>: en inglés hablado es lo natural en preguntas, relativas y pasivas.</p>
      <ul>
        <li><span class="en">What are you talking <b>about</b>?</span> (no <s>About what are you talking?</s>)</li>
        <li><span class="en">That's the flat I told you <b>about</b>.</span></li>
        <li><span class="en">She's easy to work <b>with</b>.</span> / <span class="en">He hates being laughed <b>at</b>.</span></li>
      </ul>
      <p>En registro muy formal puede ir delante con <i>whom / which</i>: <span class="en">the person <b>to whom</b> I spoke</span>.</p>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["I'm at the station.", "See you at the door.", "She's at a party."],
          q: "¿Qué tienen en común los lugares con at?",
          o: ["Se ven como un punto o un sitio de encuentro", "Son espacios cerrados", "Son superficies"], c: 0,
          why: "at = un punto concreto; in = dentro; on = encima de una superficie." },
        { ex: ["at six o'clock", "on Monday", "in July", "in 2020"],
          q: "¿Cómo cambia la preposición según el tiempo?",
          o: ["De lo más concreto (at) a lo más amplio (in)", "Siempre es libre", "on es para los meses"], c: 0,
          why: "at hora, on día, in mes, año o estación." },
        { ex: ["She discussed the plan.", "He entered the room.", "I married a teacher."],
          q: "¿Qué tienen de raro para un hispanohablante?",
          o: ["No llevan preposición donde el español sí", "Llevan dos preposiciones", "Están en pasiva"], c: 0,
          why: "discuss, enter, marry van directos: nada de about, in, with." }
      ] },

    { id: "dependientes-b2", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "La preposición que va pegada",
      items: [
        { q: "It depends ___ the weather.", o: ["on", "of", "from", "in"], c: 0, why: "depend on, no of." },
        { q: "My sister is really good ___ maths.", o: ["at", "in", "on", "for"], c: 0, why: "good at + actividad o materia." },
        { q: "Are you interested ___ history?", o: ["in", "on", "for", "about"], c: 0, why: "interested in." },
        { q: "Who is responsible ___ this mess?", o: ["for", "of", "about", "with"], c: 0, why: "responsible for." },
        { q: "What's the reason ___ the delay?", o: ["for", "of", "about", "to"], c: 0, why: "reason for." },
        { q: "What's the difference ___ these two words?", o: ["between", "among", "of", "from"], c: 0, why: "difference between A and B." },
        { q: "His sister got married ___ a German engineer.", o: ["to", "with", "by", "for"], c: 0, why: "married to, no with." },
        { q: "This problem is closely related ___ the last one.", o: ["to", "with", "of", "about"], c: 0, why: "related to, nunca related with." }
      ] },

    { id: "huecos-dep", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Escribe la preposición",
      intro: "Una sola palabra en cada hueco.",
      items: [
        { pre: "I have no confidence", post: "this plan.", a: ["in"], show: "in", why: "confidence in, no on." },
        { pre: "There's a mistake", post: "line 40 of the code.", a: ["on|in"], show: "on", why: "Con número de línea o de página: on line 40, on page 12 (in también se oye). Pero dentro del código en general: a mistake in the code." },
        { pre: "I'm working", post: "a new project this month.", a: ["on"], show: "on", why: "work on a project." },
        { pre: "She's very proud", post: "her daughter.", a: ["of"], show: "of", why: "proud of." },
        { pre: "Are you afraid", post: "spiders?", a: ["of"], show: "of", why: "afraid of." },
        { pre: "Thanks for waiting", post: "me.", a: ["for"], show: "for", why: "wait for someone." },
        { pre: "Why are you laughing", post: "me?", a: ["at"], show: "at", why: "laugh at = reírse de." },
        { pre: "Spanish is quite different", post: "Italian.", a: ["from|to"], show: "from", why: "different from (to es también británico)." },
        { pre: "Is there a solution", post: "this problem?", a: ["to|for"], show: "to", why: "solution to (for también se acepta)." }
      ] },

    { id: "sinprep", type: "mcq", icon: "🚫", label: "Elige", level: "B2",
      title: "¿Preposición o nada?",
      items: [
        { q: "We need to discuss ___ the budget.", o: ["— (nada)", "about", "of", "on"], c: 0, why: "discuss + complemento directo." },
        { q: "Please knock before you enter ___ the room.", o: ["— (nada)", "in", "into", "to"], c: 0, why: "enter the room." },
        { q: "She married ___ her childhood friend.", o: ["— (nada)", "with", "to", "by"], c: 0, why: "marry someone; con get married sí: got married to." },
        { q: "Call ___ your mother, she's worried.", o: ["— (nada)", "to", "at", "for"], c: 0, why: "call someone." },
        { q: "I'm listening ___ a podcast.", o: ["to", "— (nada)", "at", "for"], c: 0, why: "listen to sí lleva preposición." },
        { q: "Did you attend ___ the meeting?", o: ["— (nada)", "to", "at", "in"], c: 0, why: "attend the meeting. Y no assist." },
        { q: "We're waiting ___ the results.", o: ["for", "— (nada)", "to", "at"], c: 0, why: "wait for." }
      ] },

    { id: "lugar", type: "mcq", icon: "🗺️", label: "Elige", level: "B2",
      title: "in, on o at: lugares",
      options: ["in", "on", "at"],
      items: [
        { q: "I'll pick you up ___ the airport.", c: 2, why: "Punto de encuentro: at the airport." },
        { q: "There's a picture ___ the wall.", c: 1, why: "Superficie: on the wall." },
        { q: "My keys are ___ the kitchen.", c: 0, why: "Dentro de una habitación: in." },
        { q: "Sorry, I can't talk, I'm ___ work.", c: 2, why: "at work, at home, at school." },
        { q: "I read it ___ a website.", c: 1, why: "on a website, on the internet." },
        { q: "They live ___ Valencia.", c: 0, why: "Ciudad: in." },
        { q: "We live ___ the third floor.", c: 1, why: "on the floor." },
        { q: "Turn left and it's ___ your right.", c: 1, why: "on the left / right." }
      ] },

    { id: "tiempo", type: "mcq", icon: "🕒", label: "Elige", level: "B2",
      title: "in, on, at o nada: tiempo",
      options: ["in", "on", "at", "— (nada)"],
      items: [
        { q: "The meeting is ___ Monday.", c: 1, why: "Días: on." },
        { q: "I was born ___ 1995.", c: 0, why: "Años: in." },
        { q: "The train leaves ___ 7.15.", c: 2, why: "Horas: at." },
        { q: "See you ___ next Friday.", c: 3, why: "Con next, last, this, every: sin preposición." },
        { q: "I usually read ___ night.", c: 2, why: "at night, pero in the morning." },
        { q: "We met ___ my birthday.", c: 1, why: "Día concreto: on." },
        { q: "I'll be back ___ two weeks.", c: 0, why: "in two weeks = dentro de dos semanas." },
        { q: "What are you doing ___ the weekend?", c: 2, why: "Británico: at the weekend." }
      ] },

    { id: "calcos", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "Sin calcar en, por, con, de",
      intro: "Traduce al inglés. Fíjate en la preposición.",
      items: [
        { src: "Trabajo en casa (teletrabajo).", a: ["i work (from|at) home"], show: "I work from home.", why: "from home / at home, no in my house." },
        { src: "Estaba pensando en ti.", a: ["i was thinking (about|of) you"], show: "I was thinking about you.", why: "think about / of, no think in." },
        { src: "Podemos hablar por aquí.", a: ["we can (talk|chat) (here|on this channel|over chat|on here)"], show: "We can talk here.", why: "Nada de by here." },
        { src: "Se casó con un alemán.", a: ["(she|he) (got married to|married|is married to) a german( man)?"], show: "She married a German.", why: "married to / marry, no married with." },
        { src: "Depende de ti.", a: ["it (depends|is up) (on|to) you", "it 's up to you"], show: "It depends on you.", why: "depend on. Muy natural: It's up to you." },
        { src: "Llegamos a Londres a medianoche.", a: ["we (arrived|got) (in|to) london at midnight"], show: "We arrived in London at midnight.", why: "arrive in + ciudad (con get, get to). Nunca arrive to." },
        { src: "El hotel está a cinco minutos de aquí.", a: ["the hotel is (five|5) minutes( away)? from here", "the hotel 's (five|5) minutes( away)? from here", "the hotel is (five|5) minutes away"], show: "The hotel is five minutes away from here.", why: "Distancia: minutes away, no ago." },
        { src: "Tengo confianza en ti.", a: ["i (have|'ve got) confidence in you", "i have got confidence in you", "i trust you", "i believe in you"], show: "I have confidence in you.", why: "confidence in, no on." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar y elige la frase exacta. Las preposiciones suenan muy débiles.",
      items: [
        { say: "I'm waiting for the bus.", o: ["I'm waiting for the bus.", "I'm waiting the bus.", "I'm waiting to the bus."], c: 0, why: "for se reduce a /fə/ pero está." },
        { say: "She's married to a doctor.", o: ["She's married to a doctor.", "She's married a doctor.", "She married a doctor."], c: 0, why: "to débil /tə/ tras married." },
        { say: "What are you looking at?", o: ["What are you looking at?", "What are you looking?", "What are you looking for?"], c: 0, why: "Al final, at suena fuerte: /æt/." },
        { say: "in front of the house", o: ["in front of the house", "in front the house", "in front to the house"], c: 0, why: "of débil /əv/." },
        { say: "I work from home.", o: ["I work from home.", "I work at home.", "I worked from home."], c: 0, why: "from /frəm/." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa.",
      items: [
        { say: "It depends on the weather.", a: ["it depends on the weather"], show: "It depends on the weather.", why: "on se pega a depends: «dependzon»." },
        { say: "I'm good at listening to people.", a: ["i am good at listening to people"], show: "I'm good at listening to people.", why: "Dos preposiciones débiles: /ət/ y /tə/." },
        { say: "Who is it for?", a: ["who is it for", "who 's it for"], show: "Who is it for?", why: "for final en forma fuerte." },
        { say: "We arrived at the station on time.", a: ["we arrived at the station on time"], show: "We arrived at the station on time.", why: "arrived at /əraɪvdət/." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "This bug is related with the update.", wrong: [4], fix: "This bug is related to the update.", why: "related to." },
        { s: "There is a mistake on the code.", wrong: [4], fix: "There is a mistake in the code.", why: "Dentro del código: in." },
        { s: "I saw it in front my eyes.", wrong: [4], fix: "I saw it in front of my eyes.", why: "in front of: falta of tras front." },
        { s: "I work in my house most days.", wrong: [2, 3, 4], fix: "I work from home most days.", why: "work from home / at home." },
        { s: "We need to discuss about the plan.", wrong: [4], fix: "We need to discuss the plan.", why: "discuss sin about." },
        { s: "She got married with a Scottish man.", wrong: [3], fix: "She got married to a Scottish man.", why: "married to." },
        { s: "It all depends of the price.", wrong: [3], fix: "It all depends on the price.", why: "depend on." },
        { s: "We arrived to the hotel at nine.", wrong: [2], fix: "We arrived at the hotel at nine.", why: "arrive at un sitio, arrive in una ciudad." },
        { s: "I'll see you on next Monday.", wrong: [3], fix: "I'll see you next Monday.", why: "Sin preposición ante next." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "Maths is something I do very well.", key: "GOOD", pre: "I'm", post: "maths.", a: ["very good at", "really good at"], show: "very good at", why: "do well → good at." },
        { src: "Who will look after the project?", key: "RESPONSIBLE", pre: "Who will", post: "the project?", a: ["be responsible for"], show: "be responsible for", why: "look after → be responsible for." },
        { src: "Why did you leave early?", key: "REASON", pre: "What was", post: "leaving early?", a: ["(the|your) reason for"], show: "your reason for", why: "reason for + -ing." },
        { src: "History fascinates me.", key: "INTERESTED", pre: "I'm", post: "history.", a: ["(very |really )?interested in"], show: "really interested in", why: "interested in." },
        { src: "Our plans will change if it rains.", key: "DEPEND", pre: "Our plans", post: "the weather.", a: ["(will )?depend on"], show: "will depend on", why: "depend on." },
        { src: "She is Tom's wife.", key: "MARRIED", pre: "She", post: "Tom.", a: ["is married to", "'s married to"], show: "is married to", why: "be married to." }
      ] },

    { id: "dep-match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada palabra con su preposición",
      intro: "Toca una palabra de la izquierda y luego su preposición.",
      pairs: [
        ["afraid", "of"], ["keen", "on"], ["related", "to"], ["good", "at"], ["interested", "in"], ["responsible", "for"]
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿En cuál llegaste justo a la hora prevista?", o: ["The train arrived in time.", "The train arrived on time."], c: 1, why: "on time = puntual; in time = con margen suficiente." },
        { q: "¿Cuál significa «pensar en algo, darle vueltas»?", o: ["What do you think of it?", "I'm thinking about it."], c: 1, why: "think of pide opinión; think about = reflexionar." },
        { q: "¿Cuál quiere decir «dentro de una semana»?", o: ["I'll be away for a week.", "I'll be back in a week."], c: 1, why: "in + periodo = dentro de." },
        { q: "¿En cuál el plazo es como máximo el viernes?", o: ["Send it by Friday.", "Wait until Friday."], c: 0, why: "by = no más tarde de; until = hasta, de forma continua." },
        { q: "¿Cuál es la natural para un autobús?", o: ["I always read in the bus.", "I always read on the bus."], c: 1, why: "Transporte público o grande (bus, train, plane): on. Coche y taxi: in the car, in a taxi." }
      ] },

    { id: "ing", type: "typed", icon: "➕", label: "Completa", level: "C1",
      title: "Preposición + -ing",
      intro: "Escribe la forma correcta del verbo.",
      items: [
        { pre: "I'm thinking about", hint: "change", post: "jobs.", a: ["changing"], show: "changing", why: "Tras preposición, -ing." },
        { pre: "She left without", hint: "say", post: "goodbye.", a: ["saying"], show: "saying", why: "without + -ing." },
        { pre: "I look forward to", hint: "hear", post: "from you.", a: ["hearing"], show: "hearing", why: "to es preposición aquí." },
        { pre: "He's capable of", hint: "do", post: "much better.", a: ["doing"], show: "doing", why: "capable of + -ing." },
        { pre: "I'm not able", hint: "stop", post: "thinking about it.", a: ["to stop"], show: "to stop", why: "able to + infinitivo, no able of." },
        { pre: "Instead of", hint: "complain", post: ", do something.", a: ["complaining"], show: "complaining", why: "instead of + -ing." },
        { pre: "I'm used to", hint: "work", post: "late.", a: ["working"], show: "working", why: "be used to + -ing." }
      ] },

    { id: "frases-c1", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "C1", exam: "C1 Advanced · Use of English Part 1",
      title: "Locuciones preposicionales",
      items: [
        { q: "I am writing ___ behalf of the residents' association.", o: ["on", "in", "at", "for"], c: 0, why: "on behalf of." },
        { q: "Who's ___ charge of the marketing team?", o: ["in", "on", "at", "under"], c: 0, why: "in charge of." },
        { q: "With ___ to your request, we will reply shortly.", o: ["regard", "regards", "respect of", "relation"], c: 0, why: "with regard to (regards es saludo)." },
        { q: "___ of the rain, the match went ahead.", o: ["In spite", "Despite", "Although", "However"], c: 0, why: "In spite of; despite va sin of." },
        { q: "The flat is great ___ terms of location.", o: ["in", "on", "by", "for"], c: 0, why: "in terms of." },
        { q: "Her attitude ___ her colleagues has changed.", o: ["towards", "with", "for", "about"], c: 0, why: "attitude towards." },
        { q: "There has been a sharp increase ___ prices.", o: ["in", "of", "on", "at"], c: 0, why: "increase in (an increase of 5%)." }
      ] },

    { id: "final", type: "order", icon: "🧩", label: "Ordena", level: "C1",
      title: "La preposición al final",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["What are you talking about?"], why: "La preposición se queda al final en la pregunta." },
        { a: ["That's the flat I told you about."], why: "Relativa sin pronombre y preposición al final." },
        { a: ["She's really easy to work with."], why: "Adjetivo + to + verbo + preposición." },
        { a: ["Who did you go with?"], why: "With whom did you go? es demasiado formal." },
        { a: ["He hates being laughed at."], why: "Pasiva con verbo preposicional." }
      ] },

    { id: "formal", type: "typed", icon: "🎩", label: "Reescribe", level: "C1", lenient: true,
      title: "Sube el registro",
      intro: "Reescribe la frase usando la expresión entre paréntesis.",
      items: [
        { src: "About your email, I can confirm the date. (with regard to)", a: ["with regard to your email i can confirm the date"], show: "With regard to your email, I can confirm the date.", why: "with regard to = en cuanto a." },
        { src: "I'm writing for the whole team. (on behalf of)", a: ["i am writing on behalf of the (whole )?team"], show: "I'm writing on behalf of the whole team.", why: "on behalf of = en nombre de." },
        { src: "Lucía manages the budget. (in charge of)", a: ["lucía is in charge of the budget", "lucia is in charge of the budget", "lucía 's in charge of the budget", "lucia 's in charge of the budget"], show: "Lucía is in charge of the budget.", why: "be in charge of." },
        { src: "Although it was expensive, we bought it. (despite)", a: ["despite (it|its) being expensive we bought it", "despite being expensive we bought it", "despite the (high )?(price|cost) we bought it"], show: "Despite it being expensive, we bought it.", why: "despite + sustantivo o -ing, sin of." }
      ] },

    { id: "kwt-c1", type: "typed", icon: "🔑", label: "Transformación", level: "C1", exam: "C1 Advanced · Use of English Part 4",
      title: "Locuciones en transformaciones",
      intro: "Completa con entre tres y seis palabras, incluida la palabra clave.",
      items: [
        { src: "Marta manages the whole department.", key: "CHARGE", pre: "Marta", post: "the whole department.", a: ["is in charge of", "'s in charge of"], show: "is in charge of", why: "manage → be in charge of." },
        { src: "Although he was tired, he kept working.", key: "DESPITE", pre: "He kept working", post: "tired.", a: ["despite the fact (that )?he was", "despite (him )?being (so |very )?"], show: "despite the fact that he was", why: "despite the fact that + oración (despite being tired también es correcto, pero en el examen quedaría corto). Nunca despite of." },
        { src: "I'm writing to you for my manager.", key: "BEHALF", pre: "I'm writing to you", post: "manager.", a: ["on behalf of my"], show: "on behalf of my", why: "on behalf of = en nombre de." },
        { src: "Working late doesn't bother me any more.", key: "USED", pre: "I", post: "late.", a: ["(have got|have become|am|got) used to working", "'m used to working"], show: "am used to working", why: "be / get used to + -ing." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["She married with him.", "She married him.", "She got married to him.", "She's married to him."], c: 0, why: "marry sin with." },
        { q: "¿Cuál NO es correcta?", o: ["I'm interested on art.", "I'm keen on art.", "I'm interested in art.", "I'm into art."], c: 0, why: "interested in." },
        { q: "¿Qué expresión NO lleva preposición?", o: ["last Sunday", "Sunday morning", "the weekend", "my birthday"], c: 0, why: "last, next, this, every: sin preposición." },
        { q: "¿Cuál NO es correcta?", o: ["We discussed about it.", "We talked about it.", "We discussed it.", "We argued about it."], c: 0, why: "discuss + objeto directo." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "Working from home",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "Three years ago I started working {0} home. At first I was worried {1} feeling lonely, but I soon got used {2} it. My productivity depends {3} having a routine: I start {4} eight o'clock and stop for lunch {5} noon. I'm also responsible {6} two junior colleagues, so we have a video call {7} Monday mornings. The main difference {8} the office and home is that nobody interrupts you.",
      gaps: [
        { a: ["from|at"], show: "from" },
        { a: ["about"], show: "about" },
        { a: ["to"], show: "to" },
        { a: ["on|upon"], show: "on" },
        { a: ["at"], show: "at" },
        { a: ["at"], show: "at" },
        { a: ["for"], show: "for" },
        { a: ["on"], show: "on" },
        { a: ["between"], show: "between" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "It depends of you.", ok: false, fix: "It depends on you." },
        { s: "She's good at chess.", ok: true },
        { s: "He got married with his boss.", ok: false, fix: "He got married to his boss." },
        { s: "I'm interested in photography.", ok: true },
        { s: "We discussed about the issue.", ok: false, fix: "We discussed the issue." },
        { s: "See you at the weekend.", ok: true },
        { s: "I was born on 1998.", ok: false, fix: "I was born in 1998." },
        { s: "I'll pick you up at the station.", ok: true },
        { s: "Call to me later.", ok: false, fix: "Call me later." },
        { s: "We arrived in Rome at noon.", ok: true },
        { s: "We arrived to Rome at noon.", ok: false, fix: "We arrived in Rome at noon." },
        { s: "I'm thinking in my exam.", ok: false, fix: "I'm thinking about my exam." },
        { s: "That's the reason for the delay.", ok: true },
        { s: "She entered in the room.", ok: false, fix: "She entered the room." },
        { s: "What are you looking at?", ok: true },
        { s: "I'm not able of doing it.", ok: false, fix: "I'm not able to do it." },
        { s: "I'm writing on behalf of my client.", ok: true },
        { s: "See you on next Tuesday.", ok: false, fix: "See you next Tuesday." },
        { s: "It's five minutes away.", ok: true },
        { s: "This is related with that.", ok: false, fix: "This is related to that." }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Palabra y preposición",
      intro: "Encuentra las parejas: cada palabra con la preposición que la acompaña.",
      pairs: [
        ["depend", "on"], ["proud", "of"], ["wait", "for"], ["listen", "to"],
        ["laugh", "at"], ["confidence", "in"], ["difference", "between"], ["attitude", "towards"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Primer día en la oficina de Londres",
      intro: "Empiezas en una empresa de Londres. Elige siempre la frase bien construida.",
      nodes: [
        { text: "Tu nuevo jefe te llama para quedar. Tú propones:",
          o: [
            { t: "Shall we meet at the station at nine?", ok: true, fb: "«Perfect, see you there.»" },
            { t: "Shall we meet in the station on nine?", fb: "Punto de encuentro y hora: at y at." },
            { t: "Shall we meet at the station in nine?", fb: "in nine = dentro de nueve. Para la hora, at." }
          ] },
        { text: "Te pregunta en qué estás trabajando ahora:",
          o: [
            { t: "I'm working on a website for a bank.", ok: true, fb: "«Interesting!»" },
            { t: "I'm working in a website for a bank.", fb: "Un proyecto: work on." },
            { t: "I'm working at a website for a bank.", fb: "Casi: work on a project." }
          ] },
        { text: "Te presenta a una compañera. Quieres saber quién lleva el equipo:",
          o: [
            { t: "Who's in charge of the team?", ok: true, fb: "«That would be me», dice ella sonriendo." },
            { t: "Who's in charge for the team?", fb: "in charge of." },
            { t: "Who's the charge of the team?", fb: "La expresión es be in charge of." }
          ] },
        { text: "En la reunión aparece un fallo. Explicas qué pasa:",
          o: [
            { t: "There's a mistake in the code, and it's related to the update.", ok: true, fb: "Todos asienten. Lo arreglas en diez minutos." },
            { t: "There's a mistake on the code, and it's related with the update.", fb: "Dos calcos: in the code y related to." },
            { t: "There's a mistake in the code, and it depends of the update.", fb: "depend on." }
          ] },
        { text: "Al final del día tu jefe te pregunta qué te ha parecido:",
          o: [
            { t: "Great! I'm really looking forward to working with you.", ok: true, fb: "«Same here. Welcome aboard!»" },
            { t: "Great! I'm really looking forward to work with you.", fb: "look forward to + -ing." },
            { t: "Great! I'm really looking forward for working with you.", fb: "look forward to." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Tu jefe te propone liderar el próximo proyecto." },
        { max: 2, text: "🎉 Buen comienzo, con algún tropiezo preposicional." },
        { max: 99, text: "☕ Un día largo. Repasa la teoría antes del lunes." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Mi rutina de trabajo",
      intro: "Escribe cinco o seis frases sobre dónde y cuándo trabajas o estudias, y de qué te encargas.",
      checklist: [
        "He usado in, on, at para lugares y horas sin mezclarlos.",
        "He usado al menos tres palabras con preposición dependiente (responsible for, good at, depend on…).",
        "No he escrito work in my house, think in ni related with.",
        "Ningún verbo tras preposición en infinitivo: -ing.",
        "Reto C1: he incluido in charge of o una preposición al final de la frase."
      ],
      plan: [
        "Dónde trabajas o estudias y a qué hora empiezas.",
        "De qué te encargas y en qué proyecto estás.",
        "Qué se te da bien y qué te cuesta."
      ],
      words: [70, 110],
      model: "I work from home three days a week and at the office on Tuesdays and Thursdays. I usually start at half past eight. At the moment I'm working on a report for a software company, and I'm in charge of the budget. I'm quite good at spotting mistakes in the code, but I'm not very keen on long meetings. My productivity depends on having a clear plan, which is something I'm still working on." },

    { id: "redacta-correo", type: "write", icon: "📧", label: "Redacción", level: "C1", exam: "C1 Advanced · Writing Part 2 (carta o correo)",
      title: "Correo formal de reclamación",
      genre: "Correo formal", words: [220, 260], minutes: 40,
      task: "Escribes en nombre de un grupo de vecinos al ayuntamiento porque las obras de una calle llevan meses retrasadas. Explica el problema, sus efectos y qué soluciones propones.",
      plan: [
        "Quién escribe y en nombre de quién (on behalf of).",
        "El problema, con fechas (in March, since May, by the end of June).",
        "Efectos en los vecinos (responsible for, the reason for).",
        "Propuestas y cierre formal (I look forward to hearing…)."
      ],
      useful: ["I am writing on behalf of…", "With regard to…", "The main reason for…", "Who is responsible for…?", "I look forward to hearing from you."],
      checklist: [
        "Preposiciones de tiempo correctas: in + mes, on + fecha, by + plazo.",
        "Al menos cuatro preposiciones dependientes bien usadas.",
        "Preposición + -ing (look forward to hearing).",
        "Registro formal sin contracciones."
      ],
      model: "Dear Sir or Madam,\n\nI am writing on behalf of the residents of Calle Mayor with regard to the roadworks that began in March. We were told that they would be finished by the end of May, yet the street remains closed.\n\nThe delay has had a serious impact on local businesses, several of which depend on passing trade. Elderly residents, in particular, have difficulty in reaching the bus stop, and nobody seems to be responsible for keeping the pavement clear.\n\nWe would therefore like to know the reason for the delay and who is in charge of the project. In addition to a revised timetable, we suggest a temporary pedestrian path on the north side of the street.\n\nI look forward to hearing from you.\n\nYours faithfully,\nA. García",
      next: "reescribe el correo como mensaje informal para el grupo de vecinos." }
  ],

  // Recorrido de la unidad: cada etapa enlaza su teoría con su práctica.
  path: [
    { title: "Preposiciones dependientes", level: "B2", desc: "depend on, good at, married to", steps: [{ ex: "descubre", pre: true }, { t: "dependientes" }, { ex: "dependientes-b2" }, { ex: "huecos-dep" }, { ex: "dep-match" }] },
    { title: "Sin preposición", level: "B2", desc: "discuss, enter, marry, call", steps: [{ t: "sinprep" }, { ex: "sinprep" }] },
    { title: "Lugar y tiempo", level: "B2", desc: "in, on, at", steps: [{ t: "lugar" }, { ex: "lugar" }, { t: "tiempo" }, { ex: "tiempo" }] },
    { title: "Calcos del español", level: "B2", desc: "en, por, con, de", steps: [{ t: "calcos" }, { ex: "calcos" }] },
    { title: "Pronunciación", level: "B2", desc: "Formas débiles y fuertes", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "kwt-b2" }, { ex: "gemelas" }] },
    { title: "Preposición + -ing", level: "C1", desc: "without saying, look forward to hearing", steps: [{ t: "ing" }, { ex: "ing" }] },
    { title: "Locuciones y preposición final", level: "C1", desc: "on behalf of, in charge of, talking about", steps: [{ t: "frases" }, { ex: "frases-c1" }, { ex: "formal" }, { ex: "final" }, { ex: "kwt-c1" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }, { ex: "redacta-correo" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "londres", icon: "🏢", title: "Primer día en Londres", desc: "Cinco decisiones para no tropezar con las preposiciones en tu nuevo trabajo.",
      steps: [{ ex: "historia" }] },
    { id: "revisor", icon: "🔍", title: "El revisor de preposiciones", desc: "Una agencia te contrata para pulir los textos de un redactor novato.",
      steps: [
        { say: "Bienvenido a la <b>agencia</b>. Nuestro redactor calca las preposiciones del español. Primero, calienta con las parejas." },
        { ex: "dep-match" },
        { say: "Ahora sus textos. Cada frase tiene un fallo." },
        { ex: "detective" },
        { say: "El cliente dicta en castellano. Cuidado con en, por, con y de." },
        { ex: "calcos" },
        { say: "Última prueba: sesenta segundos contra el reloj." },
        { ex: "contrarreloj" },
        { say: "Textos impecables. El redactor novato te pide la lista de preposiciones." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "frases-c1" }, { ex: "cloze" }, { ex: "kwt-b2" }] }
});
