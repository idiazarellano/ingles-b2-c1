/* Unidad: Present perfect & past simple (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 7-14;
   Advanced Grammar in Use (3.ª ed.) unidades 3-7. Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "perfect",
  title: "Present perfect & past simple",
  subtitle: "Present perfect, past simple, for / since y participios",
  block: "Verbos",
  icon: "⏳",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    already: "ɔːlˈredi", yet: "jet", since: "sɪns", ago: "əˈɡəʊ", been: "biːn", gone: "ɡɒn",
    thought: "θɔːt", bought: "bɔːt", taught: "tɔːt", caught: "kɔːt", forgotten: "fəˈɡɒtn",
    eaten: "ˈiːtn", written: "ˈrɪtn", chosen: "ˈtʃəʊzn", ages: "ˈeɪdʒɪz", recently: "ˈriːsntli"
  },

  theory: [
    { id: "contraste", level: "B2", title: "Present perfect o past simple: la pregunta clave", html: `
      <p>No preguntes «¿ocurrió en el pasado?», porque los dos tiempos hablan del pasado. Pregunta: <b>¿el periodo de tiempo está cerrado?</b></p>
      <table class="grid">
        <tr><th>Past simple</th><th>Present perfect</th></tr>
        <tr><td>Momento terminado y conocido: <i>yesterday, last year, in 2019, when I was younger, ago</i>.<br><span class="en">I <b>ate</b> chocolate every day when I was younger.</span></td><td>Periodo que llega hasta ahora: <i>ever, never, so far, this week, recently, since, for</i>.<br><span class="en">I<b>'ve eaten</b> too much chocolate this week.</span></td></tr>
        <tr><td>Contamos una historia con detalles.<br><span class="en">We <b>went</b> to Lisbon in May. It <b>rained</b> every day.</span></td><td>Experiencia en la vida, sin decir cuándo.<br><span class="en">I<b>'ve been</b> to Lisbon twice.</span></td></tr>
        <tr><td>La persona ya no está o la etapa acabó.<br><span class="en">Shakespeare <b>wrote</b> 39 plays.</span></td><td>Noticia o resultado que importa ahora.<br><span class="en">Someone <b>has broken</b> the printer.</span></td></tr>
      </table>
      <p>El fallo típico del hispanohablante es usar el perfecto con un tiempo terminado, porque en España decimos «he comido chocolate cuando era pequeño». En inglés no: <s>I have eaten … when I was younger</s>.</p>` },
    { id: "forsince", level: "B2", title: "for, since, ago y «llevo X años»", html: `
      <ul>
        <li><b>for</b> + duración: <span class="en">for three months, for a year and a half, for ages</span>.</li>
        <li><b>since</b> + punto de inicio: <span class="en">since September, since 2020, since I moved here</span>.</li>
        <li><b>ago</b> + duración, solo con past simple: <span class="en">I stopped three months ago.</span></li>
      </ul>
      <p>Nunca <s>since three months ago</s>: o una cosa o la otra.</p>
      <ul>
        <li><span class="en">I <b>haven't used</b> social media <b>for</b> three months.</span></li>
        <li><span class="en">I <b>stopped</b> using social media three months <b>ago</b>.</span></li>
        <li><span class="en">I <b>haven't used</b> social media <b>since</b> September.</span></li>
      </ul>
      <p>Con algo que dura hasta hoy, el inglés no usa el presente: <s>I don't use it since…</s>, <s>I live here for ten years</s>. Y ojo: <span class="en">a year and a half</span>, no <s>one and a half year</s>.</p>
      <p><b>«Llevo X años haciendo…»</b> → <span class="en">I<b>'ve been</b> learning English <b>for</b> six years.</span> Con verbos de estado: <span class="en">I<b>'ve known</b> her for ages.</span> Pregunta: <span class="en">How long <b>have you been</b> waiting?</span></p>` },
    { id: "continuo", level: "B2", title: "Present perfect continuous frente a simple", html: `
      <table class="grid">
        <tr><th>Continuous: have been + -ing</th><th>Simple: have + participio</th></tr>
        <tr><td>La actividad y su duración: <span class="en">I've been painting the kitchen all morning.</span></td><td>El resultado o la cantidad: <span class="en">I've painted two walls.</span></td></tr>
        <tr><td>Explica algo visible ahora: <span class="en">Your eyes are red. Have you been crying?</span></td><td>Con un número o cuántas veces: <span class="en">She's written three emails.</span></td></tr>
        <tr><td>Situación temporal: <span class="en">I've been working from home this month.</span></td><td>Verbos de estado (know, have = tener, believe, like): <span class="en">I've known him since school.</span></td></tr>
      </table>
      <p>«He trabajado en un proyecto»: si ya está acabado y cuentas el logro, <span class="en">I've worked on</span> (ojo: <i>on</i> un proyecto, no <i>in</i>). Si sigue en marcha, <span class="en">I've been working on</span>.</p>` },
    { id: "adverbios", level: "B2", title: "just, already, yet, still; been y gone", html: `
      <ul>
        <li><b>just</b> = acabo de: <span class="en">I've just finished.</span></li>
        <li><b>already</b> = ya (antes de lo esperado), entre auxiliar y participio: <span class="en">She's already left.</span></li>
        <li><b>yet</b> = ya / todavía, en preguntas y negativas, al final: <span class="en">Have you eaten yet? I haven't decided yet.</span></li>
        <li><b>still</b> + negativa, con más impaciencia: <span class="en">He still hasn't replied.</span></li>
      </ul>
      <p><b>been</b> frente a <b>gone</b>: <span class="en">She's <b>gone</b> to Paris</span> (está allí ahora). <span class="en">She's <b>been</b> to Paris</span> (fue y volvió, o es una experiencia).</p>
      <p><b>It's the first time</b> + present perfect: <span class="en">It's the first time I<b>'ve tried</b> sushi.</span> Calco que evitar: <s>It's the first time I try</s>.</p>` },
    { id: "irregulares", level: "B2", title: "Pasados y participios irregulares", html: `
      <p>Tres reglas que fallan a menudo en clase:</p>
      <ul>
        <li>Tras <b>have</b> va siempre el participio: <span class="en">I have <b>corrected</b></span>, <span class="en">I have <b>forgotten</b></span>, <span class="en">he has <b>taken</b></span>. Nunca <s>have correct</s>, <s>have forget</s>, <s>has took</s>.</li>
        <li>Tras <b>did / didn't</b> va el infinitivo: <span class="en">he didn't <b>have</b></span>, no <s>didn't had</s>.</li>
        <li>Los regulares terminan en -ed y esa terminación hay que pronunciarla.</li>
      </ul>
      <table class="grid">
        <tr><th>Grupo</th><th>Ejemplos</th></tr>
        <tr><td>Los tres iguales</td><td>put – put – put, cut, let, cost, hit, shut, set</td></tr>
        <tr><td>Pasado = participio</td><td>buy – bought, think – thought, teach – taught, catch – caught, bring – brought, leave – left, feel – felt, keep – kept, send – sent, lose – lost</td></tr>
        <tr><td>Participio en -n / -en</td><td>take – took – taken, forget – forgot – forgotten, eat – ate – eaten, write – wrote – written, choose – chose – chosen, give – gave – given, fall – fell – fallen, speak – spoke – spoken</td></tr>
        <tr><td>Vocal i – a – u</td><td>begin – began – begun, drink – drank – drunk, swim – swam – swum, sing – sang – sung, ring – rang – rung</td></tr>
        <tr><td>Otros</td><td>go – went – gone, do – did – done, see – saw – seen, come – came – come, become – became – become, run – ran – run</td></tr>
      </table>` },
    { id: "die", level: "B2", title: "die no tiene pasiva: be dead, have died", html: `
      <p><i>Die</i> es intransitivo: nadie «es muerto». Por eso <s>so many memes had been died</s> no existe.</p>
      <ul>
        <li>Acción: <span class="en">My grandfather <b>died</b> in 2010.</span> / <span class="en">So many memes <b>have died</b>.</span></li>
        <li>Estado: <span class="en">He<b>'s been dead</b> for ten years.</span> (no <s>he has died for ten years</s>)</li>
        <li>Adjetivo: <span class="en">a <b>dead</b> meme</span>. Si alguien lo provoca: <span class="en">He <b>was killed</b> in an accident.</span></li>
      </ul>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: -ed, contracciones y have débil", html: `
      <p>Tu error más notado es comerte la consonante final: <i>helped</i> sonó a <i>help it</i>. La terminación -ed tiene tres sonidos y nunca añade una vocal salvo tras /t/ y /d/.</p>
      <table class="grid">
        <tr><th>Terminación</th><th>Cuándo</th><th>Ejemplos</th></tr>
        <tr><td>/t/</td><td>Tras sonido sordo: p, k, s, f, ʃ, tʃ</td><td><span class="en">helped</span> <button class="spk" data-say="helped">🔊</button> /helpt/, <span class="en">worked</span> <button class="spk" data-say="worked">🔊</button> /wɜːkt/, <span class="en">watched</span> <button class="spk" data-say="watched">🔊</button></td></tr>
        <tr><td>/d/</td><td>Tras vocal o sonido sonoro</td><td><span class="en">played</span> <button class="spk" data-say="played">🔊</button>, <span class="en">used</span> <button class="spk" data-say="used">🔊</button> /juːzd/, <span class="en">changed</span> <button class="spk" data-say="changed">🔊</button></td></tr>
        <tr><td>/ɪd/</td><td>Solo tras /t/ y /d/</td><td><span class="en">wanted</span> <button class="spk" data-say="wanted">🔊</button>, <span class="en">corrected</span> <button class="spk" data-say="corrected">🔊</button>, <span class="en">decided</span> <button class="spk" data-say="decided">🔊</button></td></tr>
      </table>
      <p>Compara: <span class="en">I help them.</span> <button class="spk" data-say="I help them.">🔊</button> / <span class="en">I helped them.</span> <button class="spk" data-say="I helped them.">🔊</button> La /t/ se une a la palabra siguiente: «helptthem».</p>
      <table class="grid">
        <tr><th>Escrito</th><th>Suena</th><th>Fíjate</th></tr>
        <tr><td><span class="en">I have → I've</span> <button class="spk" data-say="I've finished.">🔊</button></td><td>/aɪv/</td><td>La /v/ es breve, pero se oye. Sin ella, <span class="en">I finished</span>.</td></tr>
        <tr><td><span class="en">she has → she's</span> <button class="spk" data-say="She's gone home.">🔊</button></td><td>/ʃiːz/</td><td><i>'s</i> + participio = has; <i>'s</i> + -ing o adjetivo = is.</td></tr>
        <tr><td><span class="en">Have you ever…?</span> <button class="spk" data-say="Have you ever been to Scotland?">🔊</button></td><td>/əv ju/</td><td><i>have</i> auxiliar se reduce a /həv/ o /əv/.</td></tr>
        <tr><td><span class="en">I haven't</span> <button class="spk" data-say="I haven't seen it.">🔊</button></td><td>/ˈhævnt/</td><td>En negativa, <i>have</i> recupera su vocal fuerte.</td></tr>
      </table>
      <p class="muted">La voz es la sintética de tu navegador: sirve para entrenar el oído, no como modelo fino de acento.</p>` },
    { id: "clausulas", level: "C1", title: "Present perfect tras when, after, until", html: `
      <p>Tras conectores temporales con valor futuro, el present perfect subraya que una acción habrá terminado antes de la otra:</p>
      <ul>
        <li><span class="en">I'll call you <b>when I've finished</b> the report.</span> (primero acabo, luego llamo)</li>
        <li><span class="en">You can't leave <b>until you've signed</b> the form.</span></li>
        <li><span class="en"><b>Once you've tried</b> it, you'll never go back.</span></li>
      </ul>
      <p>Nada de <s>when I will have finished</s>. Con acciones simultáneas basta el presente: <span class="en">I'll call you when I get home.</span></p>` },
    { id: "pasperf", level: "C1", title: "Past perfect: el pasado antes del pasado", html: `
      <ul>
        <li><span class="en">When I arrived, the film <b>had started</b>.</span> (empezó antes) / <span class="en">When I arrived, the film <b>started</b>.</span> (empezó al llegar)</li>
        <li>Es el perfecto «trasladado» al pasado: <span class="en">I'd never seen snow until I moved to Canada.</span></li>
        <li>No lo uses solo para sonar más pasado: <s>I had been in London last year</s> → <span class="en">I was in London last year.</span></li>
      </ul>` },
    { id: "expresiones", level: "C1", title: "It's been ages, the first time, superlativos", html: `
      <ul>
        <li><span class="en"><b>It's been ages since</b> I last saw her.</span> = <span class="en">I haven't seen her for ages.</span> Tras <i>since</i>, past simple.</li>
        <li><span class="en">It's two years <b>since</b> we moved.</span> (británico, también <span class="en">It's been two years</span>)</li>
        <li><span class="en"><b>This is the first time</b> I've been abroad.</span> En pasado: <span class="en">It was the first time I'd been abroad.</span></li>
        <li>Superlativo + present perfect: <span class="en">It's the <b>best</b> film I<b>'ve ever seen</b>.</span> / <span class="en">That was the worst meal I've ever had.</span></li>
        <li>Noticias: el titular va en perfecto y los detalles en pasado: <span class="en">The Prime Minister <b>has resigned</b>. She <b>announced</b> it this morning.</span></li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["I lost my keys yesterday.", "We met in 2018.", "She called me two hours ago.", "I ate a lot of sweets when I was a child."],
          q: "Todas llevan una expresión de tiempo. ¿Qué tienen en común esas expresiones?",
          o: ["Señalan un momento ya terminado", "Llegan hasta ahora", "No indican cuándo"], c: 0,
          why: "Con un momento terminado y concreto se usa past simple, aunque en español digamos «he comido»." },
        { ex: ["I've been to Japan twice.", "Have you ever ridden a horse?", "She's never seen snow."],
          q: "¿Qué cuentan estas frases?",
          o: ["Experiencias de la vida, sin decir cuándo", "Hechos de un día concreto", "Planes"], c: 0,
          why: "El periodo es «toda mi vida hasta ahora»: present perfect." },
        { ex: ["I've lived here for ten years.", "I've known her since 2015.", "How long have you been waiting?"],
          q: "¿La situación sigue siendo verdad ahora?",
          o: ["Sí, empezó antes y continúa", "No, terminó", "No se sabe"], c: 0,
          why: "Para «llevo…» el inglés usa present perfect, nunca presente: no I live here for ten years." }
      ] },

    { id: "opciones-b2", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "Present perfect o past simple",
      items: [
        { q: "I ___ chocolate every day when I was younger.", o: ["ate", "have eaten", "have been eating", "had eaten"], c: 0, why: "when I was younger es un periodo cerrado: past simple." },
        { q: "___ you ever ___ a marathon?", o: ["Have / run", "Did / run", "Have / ran", "Do / run"], c: 0, why: "Experiencia sin fecha: Have you ever + participio." },
        { q: "We ___ to Rome last summer.", o: ["went", "have gone", "have been", "go"], c: 0, why: "last summer: past simple." },
        { q: "I can't find my phone. I think I ___ it.", o: ["'ve lost", "lost", "lose", "'d lost"], c: 0, why: "Resultado presente (no lo tengo ahora), sin fecha." },
        { q: "Look! Someone ___ the window.", o: ["has broken", "broke", "has broke", "was broken"], c: 0, why: "Noticia con resultado visible: has + participio broken." },
        { q: "This is the best coffee I ___ .", o: ["'ve ever had", "ever had", "ever have", "'d ever have"], c: 0, why: "Superlativo + present perfect con ever." },
        { q: "My grandmother ___ in 2010.", o: ["died", "has died", "was died", "has been died"], c: 0, why: "Fecha cerrada y die no tiene pasiva." },
        { q: "How long ___ here?", o: ["have you lived", "do you live", "are you living", "did you live"], c: 0, why: "Sigue viviendo aquí: How long have you lived…? (did you live solo si ya no vive allí)." }
      ] },

    { id: "huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Pon el verbo en su forma correcta",
      intro: "Escribe solo lo que falta. Puedes usar contracciones.",
      items: [
        { pre: "I", hint: "work", post: "on three different projects so far this year.", a: ["have worked", "have been working"], show: "'ve worked", why: "so far this year: periodo abierto. Y work on, no in." },
        { pre: "She", hint: "start", post: "her new job two weeks ago.", a: ["started"], show: "started", why: "ago → past simple." },
        { pre: "I", hint: "not see", post: "him since Christmas.", a: ["have not seen"], show: "haven't seen", why: "since + punto de inicio: present perfect." },
        { pre: "Sorry, I", hint: "forget", post: "your name.", a: ["have forgotten", "forgot"], show: "'ve forgotten", why: "Resultado presente: no lo recuerdo. Forgot también se oye en este caso." },
        { pre: "When", hint: "you / move", post: "to Madrid?", a: ["did you move"], show: "did you move", why: "Pregunta por un momento concreto (when): past simple." },
        { pre: "He", hint: "not have", post: "time to call yesterday.", a: ["did not have"], show: "didn't have", why: "Tras didn't, infinitivo: no didn't had." },
        { pre: "It's the first time I", hint: "drive", post: "on the left.", a: ["have driven", "have ever driven"], show: "'ve driven", why: "It's the first time + present perfect." }
      ] },

    { id: "forsince", type: "mcq", icon: "📅", label: "Elige", level: "B2",
      title: "for, since o ago",
      options: ["for", "since", "ago"],
      items: [
        { q: "I haven't used social media ___ three months.", c: 0, why: "Duración → for." },
        { q: "I stopped using social media three months ___ .", c: 2, why: "Past simple + duración + ago." },
        { q: "I haven't paid attention to my thesis ___ a year and a half.", c: 0, why: "a year and a half es una duración." },
        { q: "They've been married ___ 2015.", c: 1, why: "2015 es un punto de inicio." },
        { q: "We've known each other ___ we were kids.", c: 1, why: "since + oración en pasado." },
        { q: "The film started ten minutes ___ .", c: 2, why: "Momento en el pasado contado desde ahora." },
        { q: "I've been waiting ___ ages!", c: 0, why: "for ages = desde hace siglos." }
      ] },

    { id: "llevo", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "«Llevo…», «desde hace…», «hace…»",
      intro: "Traduce al inglés. No calques el presente del español.",
      items: [
        { src: "Llevo seis años estudiando inglés.", a: ["i have been (studying|learning) english for six years", "i have (studied|learnt|learned) english for six years"], show: "I've been studying English for six years.", why: "Llevo + gerundio → have been + -ing + for." },
        { src: "No uso las redes sociales desde hace tres meses.", a: ["i have not used social media for (three|3) months", "i have not been using social media for (three|3) months"], show: "I haven't used social media for three months.", why: "Nada de don't use since three months ago." },
        { src: "Dejé las redes sociales hace tres meses.", a: ["i (stopped using|gave up|quit|left) social media (three|3) months ago"], show: "I stopped using social media three months ago.", why: "hace + pasado → ago con past simple." },
        { src: "La conozco desde el colegio.", a: ["i have known her since (school|primary school|we were at school)"], show: "I've known her since school.", why: "know es de estado: present perfect simple." },
        { src: "¿Cuánto tiempo llevas esperando?", a: ["how long have you been waiting( for)?"], show: "How long have you been waiting?", why: "How long + present perfect continuous." },
        { src: "Mi abuelo murió hace diez años.", a: ["my grandfather died (ten|10) years ago", "my grandad died (ten|10) years ago"], show: "My grandfather died ten years ago.", why: "Acción terminada: died + ago." },
        { src: "Mi abuelo lleva muerto diez años.", a: ["my (grandfather|grandad) has been dead for (ten|10) years"], show: "My grandfather has been dead for ten years.", why: "Estado: be dead + for. No has died for." }
      ] },

    { id: "verbos-drill", type: "typed", icon: "🔁", label: "Repaso intensivo", level: "B2",
      title: "Participios: el taller",
      intro: "Escribe solo el participio (la forma que va tras have).",
      items: [
        { pre: "I have", hint: "correct", post: "all the mistakes.", a: ["corrected"], show: "corrected", why: "Regular: -ed, que suena /ɪd/." },
        { pre: "I have", hint: "forget", post: "my password again.", a: ["forgotten"], show: "forgotten", why: "forget – forgot – forgotten." },
        { pre: "He has", hint: "take", post: "a very good job.", a: ["taken"], show: "taken", why: "take – took – taken. Nunca has took." },
        { pre: "Have you", hint: "choose", post: "a topic for your essay?", a: ["chosen"], show: "chosen", why: "choose – chose – chosen." },
        { pre: "She's", hint: "write", post: "two novels.", a: ["written"], show: "written", why: "write – wrote – written: doble t." },
        { pre: "We've", hint: "buy", post: "a new sofa.", a: ["bought"], show: "bought", why: "buy – bought – bought." },
        { pre: "I've never", hint: "drink", post: "whisky.", a: ["drunk"], show: "drunk", why: "drink – drank – drunk." },
        { pre: "The price has", hint: "fall", post: "by 10%.", a: ["fallen"], show: "fallen", why: "fall – fell – fallen." },
        { pre: "Have you", hint: "speak", post: "to the manager?", a: ["spoken"], show: "spoken", why: "speak – spoke – spoken." },
        { pre: "It has", hint: "become", post: "a problem.", a: ["become"], show: "become", why: "become – became – become." },
        { pre: "I've", hint: "begin", post: "a new course.", a: ["begun"], show: "begun", why: "begin – began – begun." },
        { pre: "They've", hint: "catch", post: "the thief.", a: ["caught"], show: "caught", why: "catch – caught – caught." }
      ] },

    { id: "pasados-drill", type: "typed", icon: "🔁", label: "Repaso intensivo", level: "B2",
      title: "Pasado simple: el otro taller",
      intro: "Escribe el verbo en pasado simple, o el infinitivo si va tras did.",
      items: [
        { pre: "She", hint: "teach", post: "me to swim.", a: ["taught"], show: "taught", why: "teach – taught." },
        { pre: "He didn't", hint: "have", post: "a car then.", a: ["have"], show: "have", why: "did ya marca el pasado: infinitivo." },
        { pre: "I", hint: "think", post: "it was a joke.", a: ["thought"], show: "thought", why: "think – thought." },
        { pre: "Did you", hint: "see", post: "the match?", a: ["see"], show: "see", why: "Tras did, infinitivo." },
        { pre: "We", hint: "leave", post: "at six.", a: ["left"], show: "left", why: "leave – left." },
        { pre: "They", hint: "help", post: "us a lot.", a: ["helped"], show: "helped", why: "Regular. Pronuncia la /t/ final." },
        { pre: "I", hint: "feel", post: "terrible yesterday.", a: ["felt"], show: "felt", why: "feel – felt." },
        { pre: "The meal", hint: "cost", post: "€40.", a: ["cost"], show: "cost", why: "cost – cost – cost." },
        { pre: "She", hint: "lose", post: "her wallet on the bus.", a: ["lost"], show: "lost", why: "lose – lost." },
        { pre: "He", hint: "bring", post: "some wine.", a: ["brought"], show: "brought", why: "bring – brought (no brang)." }
      ] },

    { id: "participios-match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada infinitivo con su participio",
      intro: "Toca un verbo de la izquierda y luego su participio.",
      pairs: [
        ["take", "taken"], ["forget", "forgotten"], ["think", "thought"], ["swim", "swum"], ["choose", "chosen"], ["come", "come"]
      ] },

    { id: "continuo", type: "mcq", icon: "🔄", label: "Elige", level: "B2",
      title: "¿Simple o continuous?",
      items: [
        { q: "I ___ my thesis all morning, and I'm exhausted.", o: ["'ve been writing", "'ve written", "wrote", "write"], c: 0, why: "La actividad y su duración explican el cansancio." },
        { q: "I ___ three chapters so far.", o: ["'ve written", "'ve been writing", "was writing", "write"], c: 0, why: "Cantidad terminada: simple." },
        { q: "I ___ her for over twenty years.", o: ["'ve known", "'ve been knowing", "know", "knew"], c: 0, why: "know es de estado: no admite continuous." },
        { q: "Your hands are covered in paint. What ___ ?", o: ["have you been doing", "have you done", "did you do", "do you do"], c: 0, why: "Pregunta por la actividad que explica lo que vemos." },
        { q: "She ___ the same car since 2012.", o: ["'s had", "'s been having", "has", "had"], c: 0, why: "have = poseer es de estado." },
        { q: "How many times ___ that film?", o: ["have you seen", "have you been seeing", "did you see", "are you seeing"], c: 0, why: "How many times: número, simple." }
      ] },

    { id: "adverbios", type: "mcq", icon: "📍", label: "Elige", level: "B2",
      title: "just, already, yet, still, been, gone",
      items: [
        { q: "Have you finished the report ___ ?", o: ["yet", "already", "still", "just"], c: 0, why: "yet al final, en preguntas." },
        { q: "Don't tell me the ending! I ___ seen it.", o: ["haven't yet", "still haven't", "haven't already", "yet haven't"], c: 1, why: "still va delante del auxiliar negativo. Con yet sería haven't seen it yet." },
        { q: "Wow, you've ___ finished! That was quick.", o: ["already", "yet", "still", "ever"], c: 0, why: "already: antes de lo esperado." },
        { q: "Marta isn't here. She's ___ to the bank.", o: ["gone", "been", "went", "go"], c: 0, why: "Está en el banco ahora: gone." },
        { q: "I've ___ to Scotland three times.", o: ["been", "gone", "went", "go"], c: 0, why: "Experiencia de ida y vuelta: been." },
        { q: "The train has ___ left. If you run, you might see it.", o: ["just", "yet", "still", "ever"], c: 0, why: "just = hace un momento." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "I helped them.", o: ["I helped them.", "I help them.", "I help it them."], c: 0, why: "La /t/ de helped se pega a them." },
        { say: "I've finished.", o: ["I've finished.", "I finished.", "I finish."], c: 0, why: "Busca la /v/ breve tras I." },
        { say: "She's gone home.", o: ["She's gone home.", "She goes home.", "She's going home."], c: 0, why: "'s + participio = has." },
        { say: "We wanted to stay.", o: ["We wanted to stay.", "We want to stay."], c: 0, why: "-ed tras /t/: sílaba extra /ɪd/." },
        { say: "They've lived here for years.", o: ["They've lived here for years.", "They live here for years.", "They lived here for years."], c: 0, why: "Dos consonantes seguidas: /v/ de they've y /d/ de lived." },
        { say: "He's been working.", o: ["He's been working.", "He's working.", "He was working."], c: 0, why: "been se oye /bɪn/, débil y corto." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "I've corrected all the mistakes.", a: ["i have corrected all the mistakes"], show: "I've corrected all the mistakes.", why: "corrected termina en /ɪd/." },
        { say: "She's already left.", a: ["she ('s|has) already left"], show: "She's already left.", why: "'s = has, porque sigue un participio." },
        { say: "We stopped two weeks ago.", a: ["we stopped (two|2) weeks ago"], show: "We stopped two weeks ago.", why: "stopped: /t/ final antes de two." },
        { say: "Have you ever been to Ireland?", a: ["have you ever been to ireland"], show: "Have you ever been to Ireland?", why: "have débil /əv/ al principio." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "I have correct the first chapter.", wrong: [2], fix: "I have corrected the first chapter.", why: "Tras have, participio." },
        { s: "I have forget his surname.", wrong: [2], fix: "I have forgotten his surname.", why: "forget – forgot – forgotten." },
        { s: "He didn't had any money.", wrong: [2], fix: "He didn't have any money.", why: "Tras didn't, infinitivo." },
        { s: "She has took a job in Berlin.", wrong: [2], fix: "She has taken a job in Berlin.", why: "took es pasado; el participio es taken." },
        { s: "So many memes had been died this year.", wrong: [3, 4], fix: "So many memes have died this year.", why: "die no tiene pasiva; this year pide present perfect." },
        { s: "I have eaten a lot of sweets when I was younger.", wrong: [1, 2], fix: "I ate a lot of sweets when I was younger.", why: "when I was younger cierra el periodo: past simple." },
        { s: "I haven't smoked since two years ago.", wrong: [3], fix: "I haven't smoked for two years.", why: "since no va con ago ni con una duración: for two years." },
        { s: "I live in this flat for ten years.", wrong: [1], fix: "I've lived in this flat for ten years.", why: "«Llevo diez años viviendo»: present perfect." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "I started working here three years ago.", key: "FOR", pre: "I", post: "three years.", a: ["have (worked|been working) here for"], show: "have worked here for", why: "ago + past → present perfect + for." },
        { src: "The last time I saw Ana was in May.", key: "SINCE", pre: "I", post: "May.", a: ["have not seen ana since"], show: "haven't seen Ana since", why: "The last time … was → haven't … since." },
        { src: "I've never eaten such a good paella.", key: "BEST", pre: "This is", post: "I've ever eaten.", a: ["the best paella"], show: "the best paella", why: "never … such a good → superlativo + ever." },
        { src: "I've never been to a concert before.", key: "FIRST", pre: "This is", post: "been to a concert.", a: ["the first time i have"], show: "the first time I've", why: "never before → the first time + present perfect." },
        { src: "When did you start learning English?", key: "LONG", pre: "How", post: "learning English?", a: ["long have you been"], show: "long have you been", why: "When did you start → How long have you been…?" },
        { src: "My grandfather died five years ago.", key: "DEAD", pre: "My grandfather", post: "five years.", a: ["has been dead for"], show: "has been dead for", why: "died … ago → has been dead for." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿En cuál sigue viviendo en Londres?", o: ["She lived in London for five years.", "She's lived in London for five years."], c: 1, why: "Present perfect + for: sigue allí." },
        { q: "¿En cuál está Tom de viaje ahora mismo?", o: ["Tom's been to Peru.", "Tom's gone to Peru."], c: 1, why: "gone: se fue y no ha vuelto." },
        { q: "¿Cuál se dice con la oficina todavía abierta, a las 11 de la mañana?", o: ["Did you see Sara this morning?", "Have you seen Sara this morning?"], c: 1, why: "La mañana no ha terminado: periodo abierto." },
        { q: "¿Cuál pone el foco en que el trabajo está terminado?", o: ["I've been fixing the bike.", "I've fixed the bike."], c: 1, why: "Simple = resultado completo." },
        { q: "¿Cuál indica que el autor ya ha muerto?", o: ["He has written ten novels.", "He wrote ten novels."], c: 1, why: "Si la vida del autor terminó, el periodo está cerrado." },
        { q: "¿En cuál llegaste tarde a la película?", o: ["When I arrived, the film started.", "When I arrived, the film had started."], c: 1, why: "had started: empezó antes de llegar." }
      ] },

    { id: "noticias", type: "mcq", icon: "📰", label: "Elige", level: "B2-C1",
      title: "Titular en perfecto, detalles en pasado",
      items: [
        { q: "Scientists ___ a new species of frog in Ecuador.", o: ["have discovered", "discovered", "were discovering", "had discovered"], c: 0, why: "Noticia sin fecha: present perfect." },
        { q: "The team ___ it during an expedition last March.", o: ["found", "has found", "have found", "had been finding"], c: 0, why: "Detalle con fecha: past simple." },
        { q: "Hundreds of rare frogs ___ because of a fungus in recent years.", o: ["have died", "have been died", "were died", "are dead since"], c: 0, why: "in recent years: periodo abierto. Y die no tiene pasiva." },
        { q: "A famous actor ___ at the age of 92.", o: ["has died", "has been died", "is died", "had been died"], c: 0, why: "Noticia reciente; die en activa." }
      ] },

    { id: "clausulas", type: "typed", icon: "⏭️", label: "Completa", level: "C1",
      title: "when I've finished, once you've tried",
      intro: "Escribe el verbo en la forma adecuada tras el conector.",
      items: [
        { pre: "I'll send it to you when I", hint: "finish", post: "the last section.", a: ["have finished", "finish"], show: "'ve finished", why: "Present perfect: primero acabo, luego envío. El presente también vale." },
        { pre: "You can't leave until you", hint: "sign", post: "the form.", a: ["have signed", "sign"], show: "'ve signed", why: "until + present perfect para la acción previa." },
        { pre: "Once you", hint: "try", post: "it, you'll never go back.", a: ["have tried", "try"], show: "'ve tried", why: "Once + present perfect." },
        { pre: "After she", hint: "read", post: "the contract, she'll call you.", a: ["('s|has) read", "reads"], show: "'s read", why: "After + present perfect. read /red/ como participio." }
      ] },

    { id: "expresiones", type: "typed", icon: "🔑", label: "Transformación", level: "C1", exam: "C1 Advanced · Use of English Part 4",
      title: "It's been ages, the first time, the last time",
      intro: "Completa con entre tres y seis palabras, incluida la palabra clave.",
      items: [
        { src: "I haven't seen my cousins for ages.", key: "SINCE", pre: "It's been", post: "my cousins.", a: ["ages since i (last )?saw"], show: "ages since I last saw", why: "It's been ages since + past simple." },
        { src: "I'd never flown before that trip.", key: "TIME", pre: "That trip was", post: "flown.", a: ["the first time i (had|'d)( ever)?"], show: "the first time I'd", why: "En pasado: was the first time + past perfect." },
        { src: "He hasn't called me since June.", key: "LAST", pre: "He", post: "in June.", a: ["(last called me|called me last)"], show: "last called me", why: "haven't … since → last + past simple." },
        { src: "It's years since they last spoke.", key: "SPOKEN", pre: "They", post: "years.", a: ["have not spoken (to each other |to one another )?for"], show: "haven't spoken for", why: "It's years since + past → haven't + participio + for." }
      ] },

    { id: "pasperf", type: "mcq", icon: "⏪", label: "Elige", level: "C1",
      title: "Present perfect, past simple o past perfect",
      items: [
        { q: "By the time we got there, the shop ___ .", o: ["had closed", "has closed", "closed", "was closing"], c: 0, why: "Cerró antes de llegar: past perfect." },
        { q: "I ___ snow until I moved to Canada.", o: ["had never seen", "have never seen", "never see", "hadn't never seen"], c: 0, why: "Experiencia hasta un momento pasado." },
        { q: "I ___ in London last year.", o: ["was", "had been", "have been", "have gone"], c: 0, why: "No uses past perfect solo porque sea pasado." },
        { q: "It was the first time she ___ abroad.", o: ["had been", "has been", "was", "went"], c: 0, why: "It was the first time + past perfect." },
        { q: "So many memes ___ since the platform changed its rules.", o: ["have died", "had been died", "have been died", "died"], c: 0, why: "since + periodo hasta hoy, die en activa." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["I haven't used social media for three months."], why: "Negativa en present perfect + for + duración." },
        { a: ["How long have you been learning English?"], why: "How long + have + sujeto + been + -ing." },
        { a: ["It's the first time I've ever tried sushi."], why: "It's the first time + present perfect." },
        { a: ["It's been ages since I last saw her."], why: "It's been ages since + past simple." },
        { a: ["I'll call you when I've finished the report.", "When I've finished the report, I'll call you."], why: "Present perfect tras when con valor futuro." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["I've seen her yesterday.", "I saw her yesterday.", "I've seen her this week.", "I haven't seen her lately."], c: 0, why: "yesterday no admite present perfect." },
        { q: "¿Cuál NO es correcta?", o: ["He has been died for years.", "He has been dead for years.", "He died years ago.", "He's dead."], c: 0, why: "die no tiene pasiva." },
        { q: "¿Qué expresión NO va con present perfect?", o: ["two days ago", "so far", "recently", "since Monday"], c: 0, why: "ago marca un momento cerrado." },
        { q: "¿Cuál NO es un participio correcto?", o: ["brang", "brought", "drunk", "swum"], c: 0, why: "bring – brought – brought." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "A year without social media",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "I deleted my accounts a year {0}. At first I checked my phone every few minutes, but I haven't missed it {1} the first month. I have read more books this year than I {2} in the previous five. It is the first time I have {3} felt in control of my time. My friends still ask me whether I have regretted it {4}, and the honest answer is no. I {5} been sleeping better too, although that might be the new mattress.",
      gaps: [
        { a: ["ago"], show: "ago" },
        { a: ["since|after"], show: "since" },
        { a: ["did|had"], show: "did" },
        { a: ["ever|really|truly"], show: "ever" },
        { a: ["yet"], show: "yet" },
        { a: ["have"], show: "have" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "I have forget my keys.", ok: false, fix: "I have forgotten my keys." },
        { s: "She's lived here since 2019.", ok: true },
        { s: "I have seen him last week.", ok: false, fix: "I saw him last week." },
        { s: "He didn't had time.", ok: false, fix: "He didn't have time." },
        { s: "Have you ever been to Japan?", ok: true },
        { s: "I don't drink coffee since two months.", ok: false, fix: "I haven't drunk coffee for two months." },
        { s: "It's the first time I've done this.", ok: true },
        { s: "She has took the bus.", ok: false, fix: "She has taken the bus." },
        { s: "My cat has been dead for a year.", ok: true },
        { s: "My cat was died last year.", ok: false, fix: "My cat died last year." },
        { s: "I've known him for ages.", ok: true },
        { s: "I've been knowing him for ages.", ok: false, fix: "I've known him for ages." },
        { s: "He's gone to the shop. He'll be back soon.", ok: true },
        { s: "I haven't finished it already.", ok: false, fix: "I haven't finished it yet." },
        { s: "We went to Paris two years ago.", ok: true },
        { s: "I have corrected all the errors.", ok: true },
        { s: "for one and a half year", ok: false, fix: "for a year and a half" },
        { s: "It's the best book I've ever read.", ok: true },
        { s: "I'll tell you when I'll have finished.", ok: false, fix: "I'll tell you when I've finished." },
        { s: "It's been ages since we last met.", ok: true }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Pasado simple y participio",
      intro: "Encuentra las parejas: cada pasado con su participio.",
      pairs: [
        ["took", "taken"], ["forgot", "forgotten"], ["ate", "eaten"], ["wrote", "written"],
        ["chose", "chosen"], ["drank", "drunk"], ["went", "gone"], ["fell", "fallen"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Reencuentro en Edimburgo",
      intro: "Te encuentras por sorpresa con una amiga escocesa a la que no ves desde hace años. Elige siempre la frase bien construida.",
      nodes: [
        { text: "En una cafetería de Edimburgo alguien grita tu nombre. Es Fiona, compañera de tu Erasmus. Le dices:",
          o: [
            { t: "Fiona! I haven't seen you for ages!", ok: true, fb: "Fiona te abraza: «I know! How long has it been?»" },
            { t: "Fiona! I don't see you since years!", fb: "Fiona sonríe, pero tú notas el calco. Nada de presente ni since + duración." },
            { t: "Fiona! I didn't see you for ages!", fb: "Suena a que la evitaste a propósito. Para algo que dura hasta hoy, present perfect." }
          ] },
        { text: "«How long have you been living here?», pregunta ella. Tú llegaste en marzo:",
          o: [
            { t: "I've been living here since March.", ok: true, fb: "«Oh, nice! Do you like it?»" },
            { t: "I live here since March.", fb: "Fiona entiende, pero el presente no sirve para «llevo»." },
            { t: "I'm living here for March.", fb: "Fiona frunce el ceño: ¿durante marzo? since + punto de inicio." }
          ] },
        { text: "Te pregunta por tu trabajo. Llevas meses con un proyecto de traducción:",
          o: [
            { t: "I've been working on a huge translation project.", ok: true, fb: "«That sounds intense!»" },
            { t: "I have work in a huge translation project.", fb: "Falta el participio (worked) y la preposición es on." },
            { t: "I have worked in a huge translation project since months.", fb: "Tres problemas: in → on, since → for, y en marcha pide continuous." }
          ] },
        { text: "Fiona cuenta que su perro, Haggis, ya no está. Tú dices con tacto:",
          o: [
            { t: "Oh no, I'm so sorry. When did he die?", ok: true, fb: "«Last spring. He was fourteen.»" },
            { t: "Oh no, when has he died?", fb: "when pide past simple." },
            { t: "Oh no, when was he died?", fb: "die no tiene pasiva: when did he die?" }
          ] },
        { text: "Os despedís. Fiona dice que nunca ha probado la tortilla. Tú la invitas:",
          o: [
            { t: "Come to Madrid! It'll be the first time you've tried a proper one.", ok: true, fb: "«Deal!» Ya tenéis plan." },
            { t: "Come to Madrid! It'll be the first time you try a proper one.", fb: "Calco del español: the first time + present perfect." },
            { t: "Come to Madrid! You never tried a proper one.", fb: "Experiencia hasta ahora: you've never tried." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Fiona te escribe esa noche: ya ha reservado el vuelo a Madrid." },
        { max: 2, text: "🎉 Intercambiáis teléfonos. Un par de tropiezos, pero la amistad sigue intacta." },
        { max: 99, text: "☕ Fiona se va algo confusa. Repasa la teoría y vuelve a la cafetería." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Lo que ha cambiado en mi vida",
      intro: "Escribe cinco o seis frases sobre cómo ha cambiado tu vida en los últimos años y qué hacías antes.",
      checklist: [
        "He contrastado un hábito pasado (past simple, when I was younger) con la situación actual (present perfect).",
        "He usado for y since correctamente, sin since … ago.",
        "He usado present perfect continuous para algo que dura hasta hoy.",
        "Todos los participios son correctos (forgotten, taken, chosen…).",
        "Reto C1: he incluido It's been ages since o This is the first time."
      ],
      plan: [
        "Elige dos o tres cambios: trabajo, hábitos, aficiones, dónde vives.",
        "Para cada uno: cómo era antes (past simple) y cómo es desde entonces (present perfect).",
        "Termina con algo que nunca habías hecho hasta hace poco."
      ],
      words: [70, 110],
      model: "When I was younger, I ate chocolate almost every day and never did any exercise. A few years ago I started running, and I've been training for a half marathon since September. I haven't used social media for three months, and I've read more books this year than in the previous five. I've also taken up the guitar, although I haven't learnt any songs yet. It's been ages since I felt this calm." },

    { id: "redacta-correo", type: "write", icon: "📧", label: "Redacción", level: "B2", exam: "B2 First · Writing Part 2 (carta o correo)",
      title: "Ponerse al día con un amigo",
      genre: "Correo informal", words: [120, 160], minutes: 25,
      task: "Un amigo inglés al que no escribes desde hace dos años te pregunta qué ha sido de tu vida. Respóndele: qué ha cambiado, qué hiciste el último verano y qué planes tienes.",
      plan: [
        "Disculpa por el silencio (It's been ages since…).",
        "Novedades sin fecha: present perfect (I've moved, I've started).",
        "Una anécdota con fecha: past simple (Last summer we went…).",
        "Cierre con un plan y una pregunta."
      ],
      useful: ["Sorry it's taken me so long to reply.", "It's been ages since we last spoke!", "A lot has happened since then.", "I've been working on…", "Have you ever thought about…?"],
      checklist: [
        "Present perfect para novedades sin fecha; past simple para la anécdota con fecha.",
        "for, since y ago bien usados.",
        "Ningún have + pasado (have took ✗) ni didn't + pasado.",
        "Tono informal: contracciones y preguntas al lector."
      ],
      model: "Hi Jack,\n\nSorry it's taken me so long to reply. It's been ages since we last spoke, and a lot has happened since then!\n\nI've moved to Valencia and I've started a new job at a translation agency. I've been working on a huge project for a video game company for the last six months, which has been exhausting but fun. I've also taken up running, believe it or not.\n\nLast summer my partner and I went to Scotland for two weeks. We hiked across Skye and it didn't rain once, which I'm told is a miracle.\n\nHave you ever been to Valencia? You should come in spring, when the weather's perfect.\n\nWrite soon,\nPablo",
      next: "reescribe el correo para un antiguo profesor, en registro más formal." }
  ],

  // Recorrido de la unidad: cada etapa enlaza su teoría con su práctica.
  path: [
    { title: "Perfecto o pasado", level: "B2", desc: "Tiempo cerrado frente a tiempo abierto", steps: [{ ex: "descubre", pre: true }, { t: "contraste" }, { ex: "opciones-b2" }, { ex: "huecos" }] },
    { title: "for, since, ago", level: "B2", desc: "«Llevo X años» y «hace X años»", steps: [{ t: "forsince" }, { ex: "forsince" }, { ex: "llevo" }] },
    { title: "Simple o continuous", level: "B2", desc: "Actividad frente a resultado", steps: [{ t: "continuo" }, { ex: "continuo" }] },
    { title: "just, already, yet; been y gone", level: "B2", desc: "Adverbios y la primera vez", steps: [{ t: "adverbios" }, { ex: "adverbios" }] },
    { title: "Pasados y participios", level: "B2", desc: "El taller de irregulares", steps: [{ t: "irregulares" }, { ex: "verbos-drill" }, { ex: "pasados-drill" }, { ex: "participios-match" }, { t: "die" }] },
    { title: "Pronunciación", level: "B2", desc: "-ed, I've, she's y have débil", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "kwt-b2" }, { ex: "gemelas" }, { ex: "redacta-correo" }] },
    { title: "Perfecto en oraciones temporales y past perfect", level: "C1", desc: "when I've finished; had started", steps: [{ t: "clausulas" }, { ex: "clausulas" }, { t: "pasperf" }, { ex: "pasperf" }] },
    { title: "Expresiones y noticias", level: "C1", desc: "It's been ages, the first time, superlativos", steps: [{ t: "expresiones" }, { ex: "expresiones" }, { ex: "noticias" }, { ex: "ordena" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "edimburgo", icon: "🏴", title: "Reencuentro en Edimburgo", desc: "Cinco decisiones para ponerte al día con una vieja amiga.",
      steps: [{ ex: "historia" }] },
    { id: "taller", icon: "🔧", title: "El taller de participios", desc: "Un corrector de textos te contrata para limpiar los informes de un becario.",
      steps: [
        { say: "Bienvenido al <b>taller</b>. Nuestro becario escribe deprisa y confunde pasados y participios. Primero, calienta: une cada verbo con su participio." },
        { ex: "participios-match" },
        { say: "Ahora los informes. Cada frase tiene un fallo. Encuéntralo antes de que llegue el cliente." },
        { ex: "detective" },
        { say: "El cliente dicta en castellano. Cuidado con «llevo» y «desde hace»." },
        { ex: "llevo" },
        { say: "Última prueba: sesenta segundos contra el reloj." },
        { ex: "contrarreloj" },
        { say: "Informe impecable. El becario te pide clases particulares." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "cloze" }, { ex: "kwt-b2" }, { ex: "expresiones" }] }
});
