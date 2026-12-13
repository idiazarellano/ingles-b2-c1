/* Unidad: Narrative tenses & irregular verbs (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 5-6 y 15-18;
   Advanced Grammar in Use (3.ª ed.), tiempos narrativos e inversión. Todos los ejercicios son originales.
   El contraste present perfect / past simple y el taller de participios están en la unidad "perfect". */
(window.UNITS = window.UNITS || []).push({
  id: "narrative",
  title: "Narrative tenses & irregular verbs",
  subtitle: "Past simple, past continuous, past perfect, used to / would",
  block: "Verbos",
  icon: "📜",
  ipa: {
    while: "waɪl", during: "ˈdjʊərɪŋ", brought: "brɔːt", fought: "fɔːt", sought: "sɔːt",
    caught: "kɔːt", taught: "tɔːt", sang: "sæŋ", sung: "sʌŋ", rang: "ræŋ", wore: "wɔː",
    tore: "tɔː", meant: "ment", dealt: "delt", hardly: "ˈhɑːdli", sooner: "ˈsuːnə", used: "juːst"
  },

  theory: [
    { id: "continuo", level: "B2", title: "Past simple y past continuous: el decorado y la acción", html: `
      <p>Al contar una historia, el <b>past continuous</b> (was/were + -ing) pinta el decorado: lo que estaba en marcha. El <b>past simple</b> cuenta los hechos que hacen avanzar la historia.</p>
      <table class="grid">
        <tr><th>Past continuous</th><th>Past simple</th></tr>
        <tr><td>Acción en curso que se interrumpe.<br><span class="en">I <b>was cooking</b> when the lights <b>went</b> out.</span></td><td>La interrupción, corta y puntual.<br><span class="en">The phone <b>rang</b> while I <b>was having</b> a shower.</span></td></tr>
        <tr><td>Fondo, ambiente.<br><span class="en">It <b>was raining</b> and people <b>were rushing</b> home.</span></td><td>Acciones en cadena, una tras otra.<br><span class="en">She <b>opened</b> the door, <b>took</b> off her coat and <b>sat</b> down.</span></td></tr>
        <tr><td>Dos acciones largas a la vez.<br><span class="en">While I <b>was working</b>, he <b>was watching</b> TV.</span></td><td>Hábitos y estados: <span class="en">I <b>knew</b> him well.</span> (no <s>was knowing</s>)</td></tr>
      </table>
      <p>Compara: <span class="en">When I arrived, they <b>were having</b> dinner</span> (ya cenaban) / <span class="en">When I arrived, they <b>had</b> dinner</span> (cenaron después de llegar yo).</p>
      <p>El español usa el imperfecto para ambas cosas («cuando era pequeño iba al pueblo»). En inglés, un hábito pasado <b>no</b> va en continuous: <s>I was going to the village every summer</s> → <span class="en">I <b>went</b> / I <b>used to go</b>…</span></p>` },
    { id: "conectores", level: "B2", title: "when, while, as, during, as soon as, by the time", html: `
      <ul>
        <li><b>while / as</b> + acción larga (normalmente continuous): <span class="en"><b>While</b> I was waiting, I read the news.</span></li>
        <li><b>when</b> + acción corta o momento: <span class="en">I was waiting <b>when</b> she called.</span></li>
        <li><b>during</b> + sustantivo, nunca oración: <span class="en"><b>during</b> the film</span>, pero <span class="en"><b>while</b> we were watching the film</span>. Calco que evitar: <s>during I was…</s></li>
        <li><b>as soon as</b> = en cuanto: <span class="en"><b>As soon as</b> I got home, I took a shower.</span></li>
        <li><b>by the time</b> = para cuando, casi siempre con past perfect: <span class="en"><b>By the time</b> we arrived, the film <b>had started</b>.</span></li>
        <li><b>then / after that / eventually / in the end</b> ordenan la secuencia. <i>Finally</i> es «por fin» o el último punto de una lista; <i>at the end</i> lleva <i>of</i>: <span class="en">at the end of the day</span>.</li>
      </ul>` },
    { id: "pasperf", level: "B2", title: "Past perfect simple y continuous: el pasado anterior", html: `
      <p>El past perfect (had + participio) sitúa algo <b>antes</b> de otro momento pasado de la historia. Sirve para dar razones y antecedentes.</p>
      <ul>
        <li><span class="en">I couldn't get in because I <b>had lost</b> my keys.</span> (primero las perdí)</li>
        <li><span class="en">She <b>had never been</b> on a plane before that trip.</span></li>
        <li>Continuous para la actividad que duraba hasta ese momento y explica algo: <span class="en">His eyes were red because he <b>had been crying</b>.</span> / <span class="en">We <b>had been walking</b> for hours when we found the hut.</span></li>
      </ul>
      <p>Si el orden ya está claro (after, before, una lista de hechos), no hace falta: <span class="en">After I <b>finished</b>, I went home</span> es correcto. Y no lo uses solo para «sonar más pasado»: <s>Last year I had been in London</s> → <span class="en">Last year I was in London.</span></p>
      <p>Ojo con la contracción: <span class="en">I'd gone</span> = I <b>had</b> gone; <span class="en">I'd go</span> = I <b>would</b> go. Lo decide la forma que sigue.</p>` },
    { id: "usedto", level: "B2", title: "used to, would, be used to, get used to", html: `
      <table class="grid">
        <tr><th>Forma</th><th>Significado</th><th>Ejemplo</th></tr>
        <tr><td><b>used to</b> + infinitivo</td><td>Hábito o estado pasado que ya no es así («solía»)</td><td><span class="en">I <b>used to live</b> in Seville.</span> / <span class="en">Did you <b>use to</b> play?</span> (sin -d tras did)</td></tr>
        <tr><td><b>would</b> + infinitivo</td><td>Hábito pasado repetido, en narraciones. Nunca con estados.</td><td><span class="en">Every summer we <b>would</b> spend hours at the beach.</span> No <s>I would live in Seville</s>.</td></tr>
        <tr><td><b>be used to</b> + -ing / sustantivo</td><td>Estar acostumbrado</td><td><span class="en">I'm <b>used to getting</b> up early.</span></td></tr>
        <tr><td><b>get used to</b> + -ing / sustantivo</td><td>Acostumbrarse (proceso)</td><td><span class="en">I'm still <b>getting used to driving</b> on the left.</span></td></tr>
      </table>
      <p>Para el presente no existe <s>I use to</s>: el español «suelo» se dice con <span class="en">I <b>usually</b> + presente</span>. Y tras <i>be/get used to</i>, <i>to</i> es preposición: <s>I'm used to get up</s> → <span class="en">I'm used to getting up</span>.</p>` },
    { id: "irregulares", level: "B2", title: "Irregulares por familias de sonido", html: `
      <p>Aprende los irregulares por cómo suenan, no por orden alfabético. Cada familia comparte un patrón:</p>
      <table class="grid">
        <tr><th>Familia</th><th>Patrón</th><th>Verbos</th></tr>
        <tr><td>i – a – u</td><td>/ɪ/ /æ/ /ʌ/</td><td>sing – sang – sung, ring, drink, swim, begin, sink, shrink, spring</td></tr>
        <tr><td>-ought / -aught</td><td>/ɔːt/</td><td>bring – brought, buy – bought, think – thought, fight – fought, seek – sought, teach – taught, catch – caught</td></tr>
        <tr><td>ee → e + t/d</td><td>/iː/ → /e/</td><td>keep – kept, sleep – slept, feel – felt, meet – met, leave – left, mean – meant, deal – dealt, lead – led</td></tr>
        <tr><td>-ow – -ew – -own</td><td>/əʊ/ /uː/ /əʊn/</td><td>know – knew – known, grow, throw, blow, fly – flew – flown, draw – drew – drawn</td></tr>
        <tr><td>-ear – -ore – -orn</td><td>/eə/ /ɔː/ /ɔːn/</td><td>wear – wore – worn, tear – tore – torn, swear, bear</td></tr>
        <tr><td>-d → -t</td><td>/d/ → /t/</td><td>send – sent, spend – spent, lend – lent, build – built, bend – bent</td></tr>
        <tr><td>i – o – i(dd)en</td><td>/aɪ/ /əʊ/ /ɪ/</td><td>write – wrote – written, ride – rode – ridden, drive – drove – driven, rise – rose – risen</td></tr>
        <tr><td>Sin cambio</td><td>—</td><td>put, cut, hit, let, set, shut, cost, hurt, spread, quit, bet</td></tr>
      </table>
      <p>Trampas: <span class="en">lie – lay – lain</span> (estar tumbado) frente a <span class="en">lay – laid – laid</span> (poner); <span class="en">fall – fell</span> frente a <span class="en">feel – felt</span>; <span class="en">find – found</span> frente a <span class="en">found – founded</span> (fundar). Y nada de <s>brang</s>, <s>thinked</s> o <s>teached</s>.</p>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: was débil, had contraído y las familias", html: `
      <p>En la narración rápida, los auxiliares casi desaparecen. Si no los reconoces, no distingues los tiempos.</p>
      <table class="grid">
        <tr><th>Escrito</th><th>Suena</th><th>Fíjate</th></tr>
        <tr><td><span class="en">I was waiting</span> <button class="spk" data-say="I was waiting for the bus.">🔊</button></td><td>/wəz/</td><td><i>was</i> débil, con schwa. En negativa, fuerte: <span class="en">wasn't</span> <button class="spk" data-say="It wasn't raining.">🔊</button> /ˈwɒznt/.</td></tr>
        <tr><td><span class="en">they were</span> <button class="spk" data-say="They were having dinner.">🔊</button></td><td>/wə/</td><td>Casi una sola vocal neutra.</td></tr>
        <tr><td><span class="en">I'd lost</span> <button class="spk" data-say="I'd lost my keys.">🔊</button></td><td>/aɪd/</td><td>La /d/ de had se pega al verbo: «aidlost».</td></tr>
        <tr><td><span class="en">used to</span> <button class="spk" data-say="I used to live there.">🔊</button></td><td>/ˈjuːstə/</td><td>Con /s/ sorda y una sola /t/, distinto de <span class="en">I used it</span> <button class="spk" data-say="I used it.">🔊</button> /juːzd/.</td></tr>
      </table>
      <p>Las familias se oyen: <span class="en">sing, sang, sung</span> <button class="spk" data-say="sing, sang, sung">🔊</button> · <span class="en">bring, brought, brought</span> <button class="spk" data-say="bring, brought, brought">🔊</button> (sin /g/ ni /h/: /brɔːt/) · <span class="en">keep, kept</span> <button class="spk" data-say="keep, kept">🔊</button> · <span class="en">read, read</span> <button class="spk" data-say="I read it yesterday.">🔊</button> (pasado /red/) · <span class="en">wore, tore</span> <button class="spk" data-say="wear, wore, worn">🔊</button>.</p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "futpasado", level: "C1", title: "El futuro visto desde el pasado", html: `
      <ul>
        <li><b>was going to</b>: plan o predicción que a menudo no se cumplió. <span class="en">I <b>was going to</b> call you, but my phone died.</span></li>
        <li><b>was about to</b>: a punto de. <span class="en">We <b>were about to</b> leave when it started to snow.</span> Calco que evitar: <s>I was at point of</s>.</li>
        <li><b>was to / was to have</b> (formal, narrativo): destino. <span class="en">It was a decision he <b>was to</b> regret for years.</span></li>
        <li><b>would</b> como futuro en el pasado: <span class="en">I knew she <b>would</b> understand.</span></li>
      </ul>` },
    { id: "inversion", level: "C1", title: "Inversión narrativa: hardly had… when", html: `
      <p>En registro escrito o enfático, un adverbio negativo al principio obliga a invertir sujeto y auxiliar, como en una pregunta:</p>
      <ul>
        <li><span class="en"><b>Hardly had</b> I sat down <b>when</b> the phone rang.</span> (= I had hardly sat down when…)</li>
        <li><span class="en"><b>No sooner had</b> we arrived <b>than</b> it started to rain.</span> (<i>than</i>, no <i>when</i>)</li>
        <li><span class="en"><b>Scarcely had</b> the film begun <b>when</b> the power went off.</span></li>
        <li><span class="en"><b>Never had</b> I seen such a crowd.</span> / <span class="en"><b>Only then did</b> I realise my mistake.</span> / <span class="en"><b>Not until</b> later <b>did</b> she tell me.</span></li>
      </ul>
      <p>Con past simple aparece <i>did</i>: <span class="en">Only later <b>did</b> I understand</span>, no <s>only later I understood</s> en esta estructura.</p>
      <p class="muted">Aquí la inversión solo sirve para el clímax de una historia. El mecanismo completo (<span class="en">Rarely, Little, Under no circumstances, Not only…</span>) se estudia en «Emphasis: cleft sentences &amp; inversion», en el capítulo 6, donde <span class="en">hardly</span> y <span class="en">no sooner</span> vuelven a salir como repaso.</p>` },
    { id: "estilo", level: "C1", title: "Contar bien: variedad de tiempos", html: `
      <p>Una buena narración combina los cuatro tiempos y los conectores. Fíjate:</p>
      <p class="en">It <b>was getting</b> dark and we <b>had been walking</b> for six hours. We <b>were about to</b> turn back when Ana <b>spotted</b> a light. Someone <b>had left</b> a lamp in the window of the old hut. <b>No sooner had</b> we knocked <b>than</b> the door <b>opened</b>.</p>
      <p>Decorado (continuous) → antecedente (perfect continuous) → futuro frustrado (about to) → hecho (simple) → explicación (perfect) → clímax (inversión).</p>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["I was reading when the doorbell rang.", "We were driving home when we saw the accident.", "While she was sleeping, someone took her bag."],
          q: "¿Qué indica el past continuous (was/were + -ing) en estas frases?",
          o: ["Una acción en curso que otra interrumpe", "La acción más importante", "Un hábito del pasado"], c: 0,
          why: "Continuous = el decorado en marcha; past simple = el hecho que lo corta." },
        { ex: ["When I got to the station, the train had left.", "She was upset because she had failed the exam."],
          q: "¿Qué ocurrió primero?",
          o: ["La acción con had + participio", "La acción en past simple", "Ocurrieron a la vez"], c: 0,
          why: "El past perfect retrocede a un pasado anterior." },
        { ex: ["I used to play the piano.", "When we were kids, we would build huts in the woods."],
          q: "¿Qué expresan used to y would aquí?",
          o: ["Hábitos pasados que ya no ocurren", "Planes futuros", "Una sola acción concreta"], c: 0,
          why: "Equivalen al imperfecto habitual («solía», «construíamos»)." }
      ] },

    { id: "interrumpida", type: "mcq", icon: "🎬", label: "Opción múltiple", level: "B2",
      title: "Past simple o past continuous",
      items: [
        { q: "I ___ dinner when the lights went out.", o: ["was cooking", "cooked", "had cooked", "cook"], c: 0, why: "Acción en curso interrumpida: continuous." },
        { q: "While we were walking along the beach, it suddenly ___ to rain.", o: ["started", "was starting", "has started", "had been starting"], c: 0, why: "Hecho repentino que corta la acción larga: past simple." },
        { q: "When I was a child, I ___ to my grandparents' village every summer.", o: ["went", "was going", "have gone", "had gone"], c: 0, why: "Hábito pasado: past simple o used to, no continuous." },
        { q: "At 8 o'clock last night I ___ for my exam.", o: ["was studying", "studied", "have studied", "had studied"], c: 0, why: "Hora concreta con actividad en curso." },
        { q: "She ___ the letter, put it in an envelope and posted it.", o: ["wrote", "was writing", "had been writing", "writes"], c: 0, why: "Acciones en cadena: past simple." },
        { q: "I ___ him well when we were at university.", o: ["knew", "was knowing", "have known", "had been knowing"], c: 0, why: "know es de estado: no va en continuous." },
        { q: "The sun was shining and the birds ___ .", o: ["were singing", "sang", "had sung", "sing"], c: 0, why: "Decorado de la escena: continuous." },
        { q: "What ___ when the earthquake struck?", o: ["were you doing", "did you do", "had you done", "you were doing"], c: 0, why: "¿Qué estabas haciendo en ese momento? Y orden de pregunta: auxiliar + sujeto." }
      ] },

    { id: "huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Pon el verbo en past simple o past continuous",
      intro: "Escribe solo lo que falta. Puedes usar contracciones.",
      items: [
        { pre: "I", hint: "drive", post: "to work when my car broke down.", a: ["was driving"], show: "was driving", why: "Acción larga interrumpida." },
        { pre: "While they were playing tennis, it", hint: "begin", post: "to snow.", a: ["began"], show: "began", why: "begin – began – begun. Hecho puntual." },
        { pre: "When she", hint: "hear", post: "the news, she burst into tears.", a: ["heard"], show: "heard", why: "Dos hechos seguidos: past simple. heard suena /hɜːd/." },
        { pre: "We", hint: "not / watch", post: "the film, so we turned it off.", a: ["were not watching"], show: "weren't watching", why: "No estábamos viéndola: continuous negativo." },
        { pre: "What", hint: "you / do", post: "at midnight last Saturday?", a: ["were you doing"], show: "were you doing", why: "Actividad en curso en un momento concreto." },
        { pre: "He", hint: "not / have", post: "an umbrella, so he got soaked.", a: ["did not have"], show: "didn't have", why: "Estado en past simple; tras didn't, infinitivo (no didn't had)." },
        { pre: "I", hint: "cut", post: "my finger while I was chopping onions.", a: ["cut"], show: "cut", why: "cut – cut – cut." }
      ] },

    { id: "conectores", type: "mcq", icon: "🔗", label: "Elige", level: "B2",
      title: "when, while, during, as soon as, by the time",
      items: [
        { q: "I fell asleep ___ the film.", o: ["during", "while", "when", "as soon as"], c: 0, why: "during + sustantivo." },
        { q: "I fell asleep ___ we were watching the film.", o: ["while", "during", "by the time", "then"], c: 0, why: "Oración con acción larga: while." },
        { q: "___ the plane landed, I switched on my phone.", o: ["As soon as", "During", "While", "By then"], c: 0, why: "En cuanto: as soon as + past simple." },
        { q: "___ we got to the cinema, the film had already started.", o: ["By the time", "During", "While", "As long as"], c: 0, why: "Para cuando + past perfect." },
        { q: "I was having a shower ___ the phone rang.", o: ["when", "during", "while", "by the time"], c: 0, why: "when + acción corta que interrumpe." },
        { q: "We waited for hours, and ___ the bus arrived.", o: ["eventually", "at the end", "finally of", "during"], c: 0, why: "eventually = al final, tras mucho tiempo. At the end necesita of." }
      ] },

    { id: "pasperf", type: "mcq", icon: "⏪", label: "Elige", level: "B2",
      title: "Past simple o past perfect",
      items: [
        { q: "When I got to the station, the train ___ . I had to wait an hour.", o: ["had left", "left", "was leaving", "has left"], c: 0, why: "Se fue antes de que yo llegara." },
        { q: "When I got to the station, the train ___ , so I jumped on.", o: ["was leaving", "had left", "has left", "leaves"], c: 0, why: "Estaba saliendo justo en ese momento." },
        { q: "I couldn't pay because I ___ my wallet at home.", o: ["had left", "have left", "was leaving", "leave"], c: 0, why: "Razón anterior al momento pasado." },
        { q: "She ___ sushi before she went to Japan.", o: ["had never eaten", "never ate", "has never eaten", "hadn't never eaten"], c: 0, why: "Experiencia hasta un momento pasado; una sola negación." },
        { q: "Last year I ___ in London for a month.", o: ["was", "had been", "have been", "had gone"], c: 0, why: "No hay pasado anterior: past simple." },
        { q: "The ground was wet. It ___ all night.", o: ["had been raining", "has been raining", "was raining", "rained"], c: 0, why: "Actividad prolongada que explica un resultado pasado: past perfect continuous." },
        { q: "We ___ for two hours when we finally found the hotel.", o: ["had been walking", "were walking", "have walked", "walked"], c: 0, why: "Duración hasta un momento pasado." }
      ] },

    { id: "pasperf-huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "had + participio, had been + -ing",
      intro: "Escribe el verbo en past perfect simple o continuous. Vale I'd, she'd…",
      items: [
        { pre: "I didn't recognise him because he", hint: "grow", post: "a beard.", a: ["(had|'d) grown"], show: "'d grown", why: "grow – grew – grown." },
        { pre: "Her eyes were red. She", hint: "cry", post: ".", a: ["(had|'d) been crying"], show: "'d been crying", why: "Actividad que explica algo visible en el pasado." },
        { pre: "By the time the police arrived, the thieves", hint: "escape", post: ".", a: ["had escaped", "had already escaped"], show: "had escaped", why: "By the time + past perfect." },
        { pre: "I was exhausted because I", hint: "work", post: "since dawn.", a: ["(had|'d) been working", "(had|'d) worked"], show: "'d been working", why: "Duración hasta un momento pasado." },
        { pre: "We", hint: "not / meet", post: "before the conference.", a: ["had not met", "had never met"], show: "hadn't met", why: "Antes de la conferencia: past perfect negativo." },
        { pre: "He realised he", hint: "leave", post: "his passport in the taxi.", a: ["had left"], show: "had left", why: "leave – left – left." },
        { pre: "The match", hint: "already / begin", post: "when we turned on the TV.", a: ["had already begun", "had already started"], show: "had already begun", why: "already entre had y participio." }
      ] },

    { id: "usedto", type: "mcq", icon: "🕰️", label: "Elige", level: "B2",
      title: "used to, would, be used to, get used to",
      items: [
        { q: "I ___ in a small village, but now I live in Madrid.", o: ["used to live", "would live", "was used to live", "use to live"], c: 0, why: "Estado pasado: used to, nunca would." },
        { q: "Every Sunday my grandfather ___ us to the park.", o: ["would take", "was taking", "is used to take", "use to take"], c: 0, why: "Hábito repetido en una narración: would (o used to)." },
        { q: "I ___ my coffee black. (= suelo)", o: ["usually have", "use to have", "am used to have", "used to having"], c: 0, why: "En presente no existe use to: usually + presente." },
        { q: "Don't worry, you'll soon ___ the noise.", o: ["get used to", "used to", "be using to", "use to"], c: 0, why: "Proceso: get used to + sustantivo." },
        { q: "She's a nurse, so she's used to ___ at night.", o: ["working", "work", "worked", "be working"], c: 0, why: "be used to + -ing: to es preposición." },
        { q: "___ you use to have long hair?", o: ["Did", "Were", "Used", "Do"], c: 0, why: "Pregunta con did + use to (sin -d)." },
        { q: "It took me months to get used to ___ on the left.", o: ["driving", "drive", "drove", "have driven"], c: 0, why: "get used to + -ing." }
      ] },

    { id: "usedto-huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Acostumbrarse y soler",
      intro: "Completa con la forma adecuada de used to, be used to o get used to y el verbo.",
      items: [
        { pre: "When I was a student, I", hint: "used to / stay", post: "up all night.", a: ["used to stay"], show: "used to stay", why: "Hábito pasado: used to + infinitivo." },
        { pre: "I'm a morning person, so I", hint: "be used to / get up", post: "early.", a: ["am used to getting"], show: "'m used to getting", why: "be used to + -ing." },
        { pre: "I", hint: "not / use to / like", post: "olives, but now I love them.", a: ["did not use to like", "did not used to like", "used not to like"], show: "didn't use to like", why: "Negativa: didn't use to. Used not to es más formal." },
        { pre: "Moving abroad was hard. I couldn't", hint: "get used to / eat", post: "dinner at six.", a: ["get used to eating", "get used to having"], show: "get used to eating", why: "get used to + -ing." },
        { pre: "There", hint: "used to / be", post: "a cinema here, but they knocked it down.", a: ["used to be"], show: "used to be", why: "Estado pasado con there." }
      ] },

    { id: "familias", type: "mcq", icon: "🎵", label: "Familias", level: "B2",
      title: "¿Qué familia de sonido sigue?",
      intro: "Elige el pasado correcto aplicando el patrón de su familia.",
      items: [
        { q: "sing – sang – sung. Entonces: sink – ___ – sunk", o: ["sank", "sinked", "sunk", "sonk"], c: 0, why: "Familia i – a – u." },
        { q: "think – thought. Entonces: fight – ___", o: ["fought", "fighted", "faught", "fight"], c: 0, why: "Familia -ought." },
        { q: "keep – kept. Entonces: sleep – ___", o: ["slept", "sleeped", "slapt", "sleep"], c: 0, why: "ee → e + t." },
        { q: "know – knew – known. Entonces: throw – ___ – thrown", o: ["threw", "throwed", "thrown", "thrue"], c: 0, why: "Familia -ow – -ew – -own." },
        { q: "wear – wore – worn. Entonces: tear – ___ – torn", o: ["tore", "teared", "tare", "torn"], c: 0, why: "Familia -ear – -ore – -orn." },
        { q: "send – sent. Entonces: lend – ___", o: ["lent", "lended", "lend", "lant"], c: 0, why: "-d → -t." },
        { q: "¿Cuál NO sigue su patrón aparente?", o: ["bring – brang", "ring – rang", "drink – drank", "swim – swam"], c: 0, why: "bring va con la familia -ought: brought." },
        { q: "¿Cuál significa «fundar»?", o: ["found – founded", "find – found", "fall – fell", "feel – felt"], c: 0, why: "found (fundar) es regular; found es también el pasado de find." }
      ] },

    { id: "irregulares", type: "typed", icon: "🔁", label: "Repaso intensivo", level: "B2",
      title: "Pasado simple: familias de sonido",
      intro: "Escribe el verbo en pasado simple.",
      items: [
        { pre: "The phone", hint: "ring", post: "twice and stopped.", a: ["rang"], show: "rang", why: "ring – rang – rung." },
        { pre: "She", hint: "bring", post: "a cake to the party.", a: ["brought"], show: "brought", why: "bring – brought. Nunca brang." },
        { pre: "We", hint: "seek", post: "advice from a lawyer.", a: ["sought"], show: "sought", why: "seek – sought." },
        { pre: "I", hint: "mean", post: "to call you, but I forgot.", a: ["meant"], show: "meant", why: "mean – meant /ment/." },
        { pre: "They", hint: "build", post: "the bridge in 1890.", a: ["built"], show: "built", why: "build – built." },
        { pre: "He", hint: "ride", post: "his bike to work.", a: ["rode"], show: "rode", why: "ride – rode – ridden." },
        { pre: "Prices", hint: "rise", post: "sharply last year.", a: ["rose"], show: "rose", why: "rise – rose – risen." },
        { pre: "I", hint: "lie", post: "on the sofa all afternoon.", a: ["lay"], show: "lay", why: "lie (tumbarse) – lay – lain." },
        { pre: "She", hint: "lay", post: "the baby on the bed.", a: ["laid"], show: "laid", why: "lay (poner) – laid – laid." },
        { pre: "He", hint: "swear", post: "he would never do it again.", a: ["swore"], show: "swore", why: "swear – swore – sworn." },
        { pre: "The bird", hint: "fly", post: "away.", a: ["flew"], show: "flew", why: "fly – flew – flown." },
        { pre: "I", hint: "spend", post: "all my savings on that trip.", a: ["spent"], show: "spent", why: "spend – spent." },
        { pre: "The cost", hint: "hurt", post: "us badly.", a: ["hurt"], show: "hurt", why: "hurt – hurt – hurt." },
        { pre: "She", hint: "deal", post: "with the problem quickly.", a: ["dealt"], show: "dealt", why: "deal – dealt /delt/." }
      ] },

    { id: "irregulares-match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada verbo con su pasado",
      intro: "Toca un verbo de la izquierda y luego su pasado.",
      pairs: [
        ["sink", "sank"], ["fight", "fought"], ["lead", "led"], ["draw", "drew"], ["bend", "bent"], ["shrink", "shrank"], ["fall", "fell"], ["feel", "felt"]
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Familias de sonido",
      intro: "Encuentra las parejas: cada pasado con su participio.",
      pairs: [
        ["sang", "sung"], ["wore", "worn"], ["knew", "known"], ["rode", "ridden"],
        ["swam", "swum"], ["tore", "torn"], ["flew", "flown"], ["rose", "risen"]
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "Irregulares a toda velocidad",
      intro: "90 segundos. ¿Es correcta la forma? Teclado: → correcta, ← incorrecta.",
      seconds: 90,
      items: [
        { s: "She brought some wine.", ok: true },
        { s: "He brang his guitar.", ok: false, fix: "He brought his guitar." },
        { s: "I thinked about it.", ok: false, fix: "I thought about it." },
        { s: "The ship sank in minutes.", ok: true },
        { s: "She teached me Italian.", ok: false, fix: "She taught me Italian." },
        { s: "We slept on the train.", ok: true },
        { s: "He throwed the ball.", ok: false, fix: "He threw the ball." },
        { s: "They fought for years.", ok: true },
        { s: "I lended him €20.", ok: false, fix: "I lent him €20." },
        { s: "She wore a red dress.", ok: true },
        { s: "The price rised.", ok: false, fix: "The price rose." },
        { s: "I lay in bed all day.", ok: true },
        { s: "I layed in bed all day.", ok: false, fix: "I lay in bed all day." },
        { s: "He felt off his bike.", ok: false, fix: "He fell off his bike." },
        { s: "They built a new school.", ok: true },
        { s: "We sung all night.", ok: false, fix: "We sang all night." },
        { s: "She drew a map.", ok: true },
        { s: "I catched the bus.", ok: false, fix: "I caught the bus." },
        { s: "He meant well.", ok: true },
        { s: "The glass shrinked.", ok: false, fix: "The glass shrank." },
        { s: "Did you knew her?", ok: false, fix: "Did you know her?" },
        { s: "They founded the company in 1998.", ok: true },
        { s: "I was knowing the answer.", ok: false, fix: "I knew the answer." },
        { s: "We were having lunch when he called.", ok: true },
        { s: "I use to go to the gym.", ok: false, fix: "I usually go to the gym." },
        { s: "I'm used to working late.", ok: true },
        { s: "During I was waiting, I read.", ok: false, fix: "While I was waiting, I read." },
        { s: "He sought help.", ok: true }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "I'd lost my keys.", o: ["I'd lost my keys.", "I lost my keys.", "I lose my keys."], c: 0, why: "La /d/ de had se pega a lost." },
        { say: "They were having dinner.", o: ["They were having dinner.", "They're having dinner.", "They had dinner."], c: 0, why: "were débil /wə/: escucha la -ing." },
        { say: "I used to live there.", o: ["I used to live there.", "I use to live there.", "I used it to live there."], c: 0, why: "used to /ˈjuːstə/: suena igual con o sin d, pero solo used to es correcto en pasado." },
        { say: "She brought it.", o: ["She brought it.", "She bought it.", "She brings it."], c: 0, why: "brought lleva /r/: /brɔːt/; bought no." },
        { say: "We sang all night.", o: ["We sang all night.", "We sung all night.", "We sing all night."], c: 0, why: "sang /æ/, abierta; sung /ʌ/." },
        { say: "It wasn't raining.", o: ["It wasn't raining.", "It was raining.", "It isn't raining."], c: 0, why: "wasn't, fuerte: /ˈwɒznt/." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "I was waiting for the bus when it started to rain.", a: ["i was waiting for the bus when it started to rain"], show: "I was waiting for the bus when it started to rain.", why: "was débil; started con /ɪd/." },
        { say: "She'd already left by the time I arrived.", a: ["she 'd already left by the time i arrived", "she had already left by the time i arrived"], show: "She'd already left by the time I arrived.", why: "She'd + participio = she had." },
        { say: "We used to spend every summer by the sea.", a: ["we used to spend every summer by the sea"], show: "We used to spend every summer by the sea.", why: "used to /ˈjuːstə/." },
        { say: "He brought me some flowers.", a: ["he brought me some flowers"], show: "He brought me some flowers.", why: "brought /brɔːt/." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "I was knowing the answer but I didn't say anything.", wrong: [1, 2], fix: "I knew the answer but I didn't say anything.", why: "know es de estado: no va en continuous." },
        { s: "During I was cooking, the phone rang.", wrong: [0], fix: "While I was cooking, the phone rang.", why: "during + sustantivo; ante oración, while." },
        { s: "She didn't brought her laptop.", wrong: [2], fix: "She didn't bring her laptop.", why: "Tras didn't, infinitivo." },
        { s: "I use to go to the gym on Mondays.", wrong: [1, 2], fix: "I usually go to the gym on Mondays.", why: "En presente no existe use to: usually." },
        { s: "I'm not used to get up so early.", wrong: [4], fix: "I'm not used to getting up so early.", why: "be used to + -ing." },
        { s: "When we arrived, the film already started.", wrong: [5], fix: "When we arrived, the film had already started.", why: "Empezó antes de llegar: past perfect." },
        { s: "When I was a child, I would live in a small flat.", wrong: [6], fix: "When I was a child, I used to live in a small flat.", why: "would no se usa con estados (live, have, know)." },
        { s: "He felt off the ladder and broke his arm.", wrong: [1], fix: "He fell off the ladder and broke his arm.", why: "fall – fell (caer); feel – felt (sentir)." },
        { s: "At the end we found a cheap hotel.", wrong: [0], fix: "In the end we found a cheap hotel.", why: "In the end = al final; at the end of + algo." }
      ] },

    { id: "del-espanol", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "El imperfecto no tiene una sola traducción",
      intro: "Traduce al inglés. Piensa si es decorado, hábito o estado.",
      items: [
        { src: "Estaba durmiendo cuando sonó el despertador.", a: ["i was sleeping when the alarm( clock)? (rang|went off)", "i was asleep when the alarm( clock)? (rang|went off)"], show: "I was sleeping when the alarm went off.", why: "Acción en curso + interrupción." },
        { src: "De pequeño iba al pueblo todos los veranos.", a: ["(as a child|when i was (little|a child|small|young)) i (used to go|went|would go) to (the|my) village every summer", "i (used to go|went|would go) to (the|my) village every summer (as a child|when i was (little|a child|small|young))"], show: "When I was a child, I used to go to the village every summer.", why: "Hábito pasado: used to, would o past simple, nunca was going." },
        { src: "Suelo levantarme a las siete.", a: ["i usually (get up|wake up) at (seven|7)( o'clock| am)?", "i normally (get up|wake up) at (seven|7)( o'clock| am)?"], show: "I usually get up at seven.", why: "«Suelo» en presente: usually, no use to." },
        { src: "No me acostumbro a cenar tan pronto.", a: ["i can not get used to (eating|having) dinner so early", "i (am not|have not) (getting|got) used to (eating|having) dinner so early"], show: "I can't get used to having dinner so early.", why: "get used to + -ing." },
        { src: "Cuando llegué, ya se habían ido.", a: ["when i (arrived|got there|got here) they had already (left|gone)", "they had already (left|gone) when i (arrived|got there|got here)"], show: "When I arrived, they had already left.", why: "Pasado anterior: past perfect." },
        { src: "Estaba a punto de salir cuando llamaste.", a: ["i was (about to|just about to) (leave|go out|go) when you (called|rang|phoned)"], show: "I was about to leave when you called.", why: "a punto de = about to. Esto se amplía en C1." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "I don't find it strange to work at weekends any more.", key: "USED", pre: "I", post: "at weekends now.", a: ["am used to working", "have got used to working", "have gotten used to working"], show: "'m used to working", why: "be used to + -ing." },
        { src: "Smoking was a habit of mine, but I stopped.", key: "USED", pre: "I", post: ", but I don't any more.", a: ["used to smoke"], show: "used to smoke", why: "Hábito pasado: used to + infinitivo." },
        { src: "The film started before we arrived.", key: "ALREADY", pre: "When we arrived, the film", post: "started.", a: ["had already"], show: "had already", why: "Pasado anterior: had already + participio." },
        { src: "I started reading after the children went to bed.", key: "UNTIL", pre: "I didn't start reading", post: "to bed.", a: ["until the children (had )?gone", "until the children went"], show: "until the children had gone", why: "not … until: hasta que no." },
        { src: "Someone stole my bike while I was in the shop.", key: "STOLEN", pre: "My bike", post: "while I was in the shop.", a: ["was stolen"], show: "was stolen", why: "steal – stole – stolen, en pasiva." },
        { src: "She was in the middle of a phone call when I came in.", key: "TALKING", pre: "She", post: "phone when I came in.", a: ["was talking on the"], show: "was talking on the", why: "En curso: continuous. talk on the phone." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿En cuál llegaste a tiempo para cenar con ellos?", o: ["When I arrived, they had dinner.", "When I arrived, they had had dinner."], c: 0, why: "had had: ya habían cenado antes de llegar." },
        { q: "¿En cuál la llamada interrumpió la lectura?", o: ["I read the book when she called.", "I was reading the book when she called."], c: 1, why: "Continuous: lectura en curso." },
        { q: "¿Cuál habla de un hábito que ya no existe?", o: ["I used to swim every day.", "I'm used to swimming every day."], c: 0, why: "used to + infinitivo: solía. Be used to: estoy acostumbrado." },
        { q: "¿En cuál el plan no se cumplió, probablemente?", o: ["I was going to call you.", "I called you."], c: 0, why: "was going to sugiere que no ocurrió." },
        { q: "¿En cuál seguían caminando cuando encontraron la cabaña?", o: ["We were walking when we found the hut.", "We had walked for hours when we found the hut."], c: 0, why: "Continuous: la caminata estaba en curso. Had walked: ya la habían terminado." },
        { q: "¿En cuál sigue siendo raro para ti?", o: ["I'm getting used to the cold.", "I'm used to the cold."], c: 0, why: "getting used to: en proceso." }
      ] },

    { id: "futpasado", type: "mcq", icon: "🔮", label: "Elige", level: "C1",
      title: "was going to, was about to, would",
      items: [
        { q: "I ___ phone you, but I lost your number.", o: ["was going to", "would", "had", "was"], c: 0, why: "Plan frustrado: was going to." },
        { q: "We were ___ leave when the storm started.", o: ["about to", "about", "at point of", "near to"], c: 0, why: "be about to + infinitivo = a punto de." },
        { q: "I was sure she ___ love the present.", o: ["would", "will", "was", "has"], c: 0, why: "Futuro en el pasado: would." },
        { q: "Little did they know that the town ___ be destroyed a year later.", o: ["was to", "is to", "will", "has to"], c: 0, why: "was to: destino, tono literario." },
        { q: "The meeting ___ at nine, but it was postponed.", o: ["was supposed to start", "would start", "started", "has started"], c: 0, why: "Algo previsto que no ocurrió: was supposed to / was going to." }
      ] },

    { id: "inversion", type: "typed", icon: "🔀", label: "Transformación", level: "C1",
      title: "Hardly had… when, no sooner had… than",
      intro: "Escribe solo el comienzo que falta, con inversión.",
      items: [
        { src: "I had hardly sat down when the phone rang.", pre: "", post: "sat down when the phone rang.", a: ["hardly had i"], show: "Hardly had I", why: "Hardly + had + sujeto." },
        { src: "As soon as we arrived, it started to rain.", pre: "No sooner", post: "than it started to rain.", a: ["had we arrived"], show: "had we arrived", why: "No sooner had… than." },
        { src: "I had never seen such a beautiful sunset.", pre: "Never", post: "such a beautiful sunset.", a: ["had i seen"], show: "had I seen", why: "Never + had + sujeto." },
        { src: "I only realised my mistake then.", pre: "Only then", post: "my mistake.", a: ["did i realise", "did i realize"], show: "did I realise", why: "Con past simple, did + infinitivo." },
        { src: "The film had scarcely begun when the power went off.", pre: "Scarcely", post: "when the power went off.", a: ["had the film begun", "had the film started"], show: "had the film begun", why: "Scarcely had + sujeto + participio." }
      ] },

    { id: "kwt-c1", type: "typed", icon: "🔑", label: "Transformación", level: "C1", exam: "C1 Advanced · Use of English Part 4",
      title: "Narración en formato de examen",
      intro: "Completa con entre tres y seis palabras, incluida la palabra clave.",
      items: [
        { src: "As soon as I closed the door, I realised I'd left my keys inside.", key: "SOONER", pre: "No", post: "the door than I realised I'd left my keys inside.", a: ["sooner had i closed"], show: "sooner had I closed", why: "No sooner had + sujeto + participio + than." },
        { src: "We were just going to give up when we found the path.", key: "VERGE", pre: "We", post: "up when we found the path.", a: ["were on the verge of giving"], show: "were on the verge of giving", why: "on the verge of + -ing = a punto de." },
        { src: "Living in a big city was strange for him at first.", key: "TOOK", pre: "It", post: "used to living in a big city.", a: ["took him (a while|some time|a long time|time) to get"], show: "took him a while to get", why: "It took + persona + tiempo + to get used to." },
        { src: "I didn't understand what had happened until later.", key: "DID", pre: "Only later", post: "what had happened.", a: ["did i understand", "did i realise", "did i realize"], show: "did I understand", why: "Only later + inversión con did." },
        { src: "I intended to tell her, but I didn't have the chance.", key: "MEANT", pre: "I had", post: ", but I didn't have the chance.", a: ["meant to tell her"], show: "meant to tell her", why: "had meant to: intención frustrada." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["I was having a shower when the phone rang.", "When the phone rang, I was having a shower."], why: "Continuous + when + past simple." },
        { a: ["By the time we arrived, the film had started.", "The film had started by the time we arrived."], why: "By the time + past perfect." },
        { a: ["I'm still getting used to driving on the left."], why: "get used to + -ing." },
        { a: ["Hardly had I sat down when the phone rang."], why: "Inversión: hardly had + sujeto." },
        { a: ["We were about to leave when it started to snow."], why: "be about to + infinitivo." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "The night the lights went out",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "It was a cold evening in January and I {0} working late at the office. Everyone else {1} already gone home. I was {2} to switch off my computer when all the lights went out. At first I thought someone {3} playing a joke on me. I {4} never been afraid of the dark, but that night was different. {5} I was looking for my phone, I heard footsteps in the corridor. No {6} had I found the phone than the lights came back on. It was the security guard, who {7} to check every floor at nine o'clock.",
      gaps: [
        { a: ["was"], show: "was" },
        { a: ["had"], show: "had" },
        { a: ["about|going"], show: "about" },
        { a: ["was"], show: "was" },
        { a: ["had"], show: "had" },
        { a: ["while|as"], show: "While" },
        { a: ["sooner"], show: "sooner" },
        { a: ["used|had|needed"], show: "used" }
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Testigo en la comisaría",
      intro: "Fuiste testigo de un robo en una tienda en Londres. Declaras ante una agente. Elige siempre la frase bien construida.",
      nodes: [
        { text: "«What were you doing when it happened?», pregunta la agente. Tú estabas mirando escaparates:",
          o: [
            { t: "I was looking in a shop window.", ok: true, fb: "La agente anota: «And then?»" },
            { t: "I looked in a shop window during it happened.", fb: "during no va ante oración; y la acción en curso pide continuous." },
            { t: "I was look in a shop window.", fb: "Falta la -ing: was looking." }
          ] },
        { text: "Ahora cuentas el momento clave: un hombre salió corriendo de la tienda.",
          o: [
            { t: "Suddenly a man ran out of the shop.", ok: true, fb: "«Did you see his face?»" },
            { t: "Suddenly a man was running out of the shop.", fb: "Hecho repentino y puntual: past simple." },
            { t: "Suddenly a man runned out of the shop.", fb: "run – ran – run." }
          ] },
        { text: "Explicas por qué no le viste bien la cara: él ya se había puesto una capucha.",
          o: [
            { t: "No, he'd already put his hood up.", ok: true, fb: "«Right. Anything else?»" },
            { t: "No, he already puts his hood up.", fb: "Pasado anterior: had already put." },
            { t: "No, he was already put his hood up.", fb: "Mezcla de tiempos: he had already put." }
          ] },
        { text: "Recuerdas que llevaba algo en la mano:",
          o: [
            { t: "He was carrying a black bag, and he threw it into a van.", ok: true, fb: "«That's very useful.»" },
            { t: "He was carrying a black bag, and he throwed it into a van.", fb: "throw – threw – thrown." },
            { t: "He carried a black bag, and he was throwing it into a van.", fb: "Al revés: carrying es el decorado, threw el hecho." }
          ] },
        { text: "La agente pregunta si sueles pasar por esa calle:",
          o: [
            { t: "Yes, I usually walk that way to work.", ok: true, fb: "«Thank you. We'll be in touch.»" },
            { t: "Yes, I use to walk that way to work.", fb: "En presente: usually." },
            { t: "Yes, I'm used to walk that way to work.", fb: "be used to + -ing, y aquí basta usually." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Gracias a tu declaración, detienen al ladrón esa misma tarde." },
        { max: 2, text: "🎉 La agente entiende lo esencial. Un par de tiempos bailados, nada grave." },
        { max: 99, text: "🗂️ La agente te pide que vuelvas mañana. Repasa la teoría y prueba otra vez." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Un día que salió todo mal",
      intro: "Cuenta en seis u ocho frases un día en que las cosas se torcieron.",
      checklist: [
        "He pintado el decorado con past continuous (It was raining, I was waiting…).",
        "He usado past simple para los hechos principales, con irregulares correctos.",
        "He explicado al menos una causa anterior con past perfect (because I had forgotten…).",
        "He usado conectores: when, while, as soon as, by the time, in the end.",
        "Reto C1: was about to, was going to o una inversión (Hardly had I…)."
      ],
      plan: [
        "Empieza por el escenario: dónde estabas y qué estaba pasando.",
        "Introduce el problema con un hecho repentino.",
        "Explica qué había pasado antes y cómo terminó todo."
      ],
      words: [80, 130],
      model: "It was raining heavily and I was running to catch the last train. As soon as I got to the station, I realised I had left my wallet at the office. I was about to go back when I saw that the train was already leaving. I had been working for twelve hours and I was exhausted. While I was wondering what to do, an old man offered me some change for a taxi. Hardly had I thanked him when he disappeared into the crowd. In the end, I got home at midnight, soaked but grateful." },

    { id: "redacta-relato", type: "write", icon: "📖", label: "Redacción", level: "B2", exam: "B2 First · Writing Part 2 (artículo)",
      title: "A day I'll never forget",
      genre: "Artículo para una revista", words: [140, 190], minutes: 30,
      task: "Una revista en inglés busca artículos con el título «A day I'll never forget». Cuenta qué pasó, cómo te sentiste y por qué lo recuerdas.",
      plan: [
        "Título y una primera frase que enganche.",
        "Contexto: dónde estabas y qué estaba pasando (past continuous).",
        "Los hechos (past simple) y lo que había ocurrido antes (past perfect).",
        "Cierre: por qué lo recuerdas y una pregunta al lector."
      ],
      useful: ["It was a day like any other until…", "Little did I know that…", "I had never felt so…", "As soon as…", "By the time…", "Looking back, …"],
      checklist: [
        "Variedad de tiempos narrativos, cada uno con su función.",
        "Irregulares correctos (brought, caught, fell, felt…).",
        "Conectores de secuencia y nada de during + oración.",
        "Registro de revista: directo, con alguna pregunta retórica."
      ],
      model: "A day I'll never forget\n\nIt was a day like any other until my phone rang at six in the morning. I was getting ready for work when my sister told me she had gone into labour, three weeks early.\n\nI had never driven so fast in my life. It was snowing and the roads were almost empty, but by the time I got to the hospital, my nephew had already been born. As soon as I saw him, I burst into tears. He was tiny and perfect, and he was holding my sister's finger as if he had known her forever.\n\nLooking back, I don't remember the cold or the traffic. I remember the silence in that room and the feeling that our family had suddenly changed. Have you ever had a moment like that, when everything seems to stop?" }
  ],

  path: [
    { title: "Decorado y acción", level: "B2", desc: "Past simple frente a past continuous", steps: [{ ex: "descubre", pre: true }, { t: "continuo" }, { ex: "interrumpida" }, { ex: "huecos" }] },
    { title: "Conectores de la historia", level: "B2", desc: "when, while, during, as soon as, by the time", steps: [{ t: "conectores" }, { ex: "conectores" }] },
    { title: "El pasado anterior", level: "B2", desc: "Past perfect simple y continuous", steps: [{ t: "pasperf" }, { ex: "pasperf" }, { ex: "pasperf-huecos" }] },
    { title: "Hábitos y costumbres", level: "B2", desc: "used to, would, be / get used to", steps: [{ t: "usedto" }, { ex: "usedto" }, { ex: "usedto-huecos" }] },
    { title: "Irregulares por familias", level: "B2", desc: "sing-sang-sung, bring-brought…", steps: [{ t: "irregulares" }, { ex: "familias" }, { ex: "irregulares" }, { ex: "irregulares-match" }, { ex: "memory" }] },
    { title: "Pronunciación", level: "B2", desc: "was débil, I'd, used to y las familias", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "del-espanol" }, { ex: "kwt-b2" }, { ex: "gemelas" }, { ex: "redacta-relato" }] },
    { title: "El futuro visto desde el pasado", level: "C1", desc: "was going to, was about to, was to", steps: [{ t: "futpasado" }, { ex: "futpasado" }] },
    { title: "Inversión narrativa", level: "C1", desc: "Hardly had… when, no sooner… than", steps: [{ t: "inversion" }, { ex: "inversion" }, { ex: "kwt-c1" }, { ex: "ordena" }] },
    { title: "Consolidación C1", level: "C1", desc: "Contar con estilo", steps: [{ t: "estilo" }, { ex: "cloze" }, { ex: "contrarreloj" }, { ex: "escribe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "comisaria", icon: "🚓", title: "Testigo en la comisaría", desc: "Cinco respuestas para que tu declaración sea clara.",
      steps: [{ ex: "historia" }] },
    { id: "editorial", icon: "📚", title: "La editorial de irregulares", desc: "Una editorial te encarga revisar las pruebas de una novela llena de pasados inventados.",
      steps: [
        { say: "Bienvenido a la <b>editorial</b>. Antes de revisar, repasa las familias de sonido." },
        { ex: "familias" },
        { say: "Las pruebas de imprenta: cada frase tiene un fallo." },
        { ex: "detective" },
        { say: "La autora escribe en castellano algunos pasajes. Tradúcelos sin calcar el imperfecto." },
        { ex: "del-espanol" },
        { say: "Cierre de edición: noventa segundos contra el reloj." },
        { ex: "contrarreloj" },
        { say: "La novela va a imprenta sin un solo <i>brang</i>. Enhorabuena." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "cloze" }, { ex: "kwt-b2" }, { ex: "kwt-c1" }] }
});
