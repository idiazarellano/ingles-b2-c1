/* Unidad: Phrasal verbs (B2 con extensión a C1).
   Fuentes del temario: English Phrasal Verbs in Use Intermediate y Advanced (Cambridge).
   Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "phrasal",
  title: "Phrasal verbs",
  subtitle: "Los phrasal verbs más útiles, por partícula y por tema",
  block: "Palabra",
  icon: "🧲",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    through: "θruː", thorough: "ˈθʌrə", figure: "ˈfɪɡə", postpone: "pəʊstˈpəʊn", breakdown: "ˈbreɪkdaʊn",
    outcome: "ˈaʊtkʌm", investigate: "ɪnˈvestɪɡeɪt", tolerate: "ˈtɒləreɪt", iron: "ˈaɪən", bear: "beə",
    brush: "brʌʃ", tackle: "ˈtækl", recover: "rɪˈkʌvə", establish: "ɪˈstæblɪʃ"
  },

  theory: [
    { id: "gramatica", level: "B2", title: "Separables, inseparables y el pronombre en medio", html: `
      <p>Un phrasal verb es verbo + partícula (<i>up, out, off, on, down, over, through…</i>). Gramaticalmente hay cuatro tipos:</p>
      <table class="grid">
        <tr><th>Tipo</th><th>Ejemplo</th><th>Regla</th></tr>
        <tr><td>Intransitivo</td><td><span class="en">The plane <b>took off</b>. My car <b>broke down</b>.</span></td><td>Sin objeto.</td></tr>
        <tr><td>Separable</td><td><span class="en">Turn <b>off</b> the light. / Turn the light <b>off</b>.</span></td><td>El nombre puede ir delante o detrás de la partícula.</td></tr>
        <tr><td>Inseparable</td><td><span class="en">I'll <b>look into</b> it. She <b>takes after</b> her mother.</span></td><td>El objeto siempre detrás: no <s>look it into</s>.</td></tr>
        <tr><td>De tres partes</td><td><span class="en">We've <b>run out of</b> milk. I can't <b>put up with</b> it.</span></td><td>Siempre inseparables.</td></tr>
      </table>
      <p><b>La regla de oro del pronombre</b>: con un separable, <i>it, them, her, him…</i> van <b>en medio</b>. <span class="en">Turn <b>it</b> off.</span> Nunca <s>turn off it</s>. <span class="en">Pick <b>them</b> up.</span> Nunca <s>pick up them</s>.</p>
      <p>Con un objeto largo, mejor detrás: <span class="en">We <b>carried out</b> a series of experiments on rats.</span></p>
      <p>Y no te comas la partícula: en clase salió <s>carry new experiments</s>. Sin <i>out</i>, <i>carry</i> significa «transportar». Lo correcto: <span class="en">carry out new experiments</span>.</p>` },
    { id: "particulas", level: "B2", title: "Qué aporta cada partícula", html: `
      <p>La partícula no es aleatoria. Conocer su idea central te ayuda a adivinar significados:</p>
      <table class="grid">
        <tr><th>Partícula</th><th>Idea</th><th>Ejemplos</th></tr>
        <tr><td><b>up</b></td><td>Aumento; terminar del todo</td><td><span class="en">speak up, turn up the volume; eat up, use up, fill up, end up</span></td></tr>
        <tr><td><b>down</b></td><td>Disminución; poner por escrito; rechazar</td><td><span class="en">slow down, cut down on; write down, note down; turn down</span></td></tr>
        <tr><td><b>out</b></td><td>Salir, desaparecer; descubrir; de principio a fin</td><td><span class="en">run out of, die out; find out, figure out; carry out, sort out</span></td></tr>
        <tr><td><b>off</b></td><td>Separación, desconexión; empezar</td><td><span class="en">turn off, call off, put off; set off, take off</span></td></tr>
        <tr><td><b>on</b></td><td>Continuar; conectar</td><td><span class="en">carry on, go on, keep on; turn on, put on</span></td></tr>
        <tr><td><b>over</b></td><td>Superar; revisar; traspasar</td><td><span class="en">get over, think over, look over, take over</span></td></tr>
        <tr><td><b>through</b></td><td>De principio a fin; atravesar</td><td><span class="en">go through, read through, get through, fall through</span></td></tr>
      </table>` },
    { id: "frecuentes", level: "B2", title: "Los imprescindibles de B2", html: `
      <table class="grid">
        <tr><th>Phrasal verb</th><th>Significado</th><th>Ejemplo</th></tr>
        <tr><td>carry out</td><td>llevar a cabo</td><td><span class="en">They carried out a survey.</span></td></tr>
        <tr><td>come up with</td><td>idear, ocurrírsele a uno</td><td><span class="en">She came up with a brilliant idea.</span></td></tr>
        <tr><td>put off</td><td>aplazar</td><td><span class="en">Don't put it off until tomorrow.</span></td></tr>
        <tr><td>look into</td><td>investigar, estudiar</td><td><span class="en">We're looking into the problem.</span></td></tr>
        <tr><td>get over</td><td>superar, recuperarse de</td><td><span class="en">It took me weeks to get over the flu.</span></td></tr>
        <tr><td>run out of</td><td>quedarse sin</td><td><span class="en">We've run out of coffee.</span></td></tr>
        <tr><td>turn down</td><td>rechazar; bajar (volumen)</td><td><span class="en">He turned down the offer.</span></td></tr>
        <tr><td>bring up</td><td>sacar un tema; criar</td><td><span class="en">Don't bring up politics at dinner.</span></td></tr>
        <tr><td>figure out</td><td>entender, dar con la solución</td><td><span class="en">I can't figure out how it works.</span></td></tr>
        <tr><td>give up</td><td>dejar, rendirse</td><td><span class="en">She gave up smoking.</span></td></tr>
        <tr><td>set up</td><td>montar, crear</td><td><span class="en">They set up a company in 2020.</span></td></tr>
        <tr><td>point out</td><td>señalar, hacer notar</td><td><span class="en">He pointed out a mistake.</span></td></tr>
        <tr><td>deal with</td><td>ocuparse de, tratar</td><td><span class="en">I'll deal with it tomorrow.</span></td></tr>
        <tr><td>watch out for</td><td>tener cuidado con</td><td><span class="en">Watch out for pickpockets.</span></td></tr>
        <tr><td>go into</td><td>profundizar en, entrar en detalle</td><td><span class="en">I won't go into detail.</span></td></tr>
      </table>
      <p>Tres calcos de clase: «profundizar en» no es <s>deep in</s>, sino <span class="en">go deeper into</span> o <span class="en">go into (more) detail</span>; «ten cuidado con» no es <s>take care with</s> (eso es «manéjalo con cuidado»), sino <span class="en">watch out for</span> o <span class="en">beware of</span>; «llevar a cabo» es <span class="en">carry out</span>.</p>
      <p>Tras una preposición o partícula, verbo en -ing: <span class="en">give up <b>smoking</b>, put off <b>going</b>, look forward to <b>seeing</b></span>.</p>` },
    { id: "registro", level: "B2", title: "Phrasal o latinismo: el registro", html: `
      <p>El phrasal verb es la opción natural al hablar; el verbo de origen latino suena formal y escrito. Para el hispanohablante el latinismo es fácil (se parece al español), pero abusar de él suena rígido.</p>
      <table class="grid">
        <tr><th>Informal / neutro</th><th>Formal</th></tr>
        <tr><td>put off</td><td>postpone</td></tr>
        <tr><td>look into</td><td>investigate</td></tr>
        <tr><td>put up with</td><td>tolerate</td></tr>
        <tr><td>find out</td><td>discover</td></tr>
        <tr><td>set up</td><td>establish</td></tr>
        <tr><td>get over</td><td>recover from</td></tr>
        <tr><td>turn down</td><td>reject, decline</td></tr>
        <tr><td>go up / go down</td><td>increase / decrease</td></tr>
        <tr><td>leave out</td><td>omit</td></tr>
      </table>
      <p>En un correo a un amigo: <span class="en">We had to put off the trip.</span> En un informe: <span class="en">The meeting has been postponed.</span></p>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: el acento va en la partícula", html: `
      <p>En un phrasal verb el acento fuerte cae normalmente en la <b>partícula</b>, no en el verbo. Si lo pones en el verbo, suena a verbo suelto.</p>
      <table class="grid">
        <tr><th>Frase</th><th>Fíjate</th></tr>
        <tr><td><span class="en">Turn it OFF.</span> <button class="spk" data-say="Turn it off.">🔊</button></td><td>«turnitOFF»: la t final se une a la vocal siguiente.</td></tr>
        <tr><td><span class="en">Pick them UP.</span> <button class="spk" data-say="Pick them up.">🔊</button></td><td><i>them</i> se reduce a /ðəm/: «pickðəmUP».</td></tr>
        <tr><td><span class="en">We've run OUT of milk.</span> <button class="spk" data-say="We've run out of milk.">🔊</button></td><td><i>out of</i> suena «outta» /ˈaʊtəv/.</td></tr>
        <tr><td><span class="en">I'll look INto it.</span> <button class="spk" data-say="I'll look into it.">🔊</button></td><td><i>into it</i> se encadena: «intoit».</td></tr>
        <tr><td><span class="en">Carry it OUT.</span> <button class="spk" data-say="Carry it out.">🔊</button></td><td>Tres palabras, una sola cadena: «carryitOUT».</td></tr>
      </table>
      <p>El sustantivo derivado lleva el acento al revés, en la primera sílaba: <span class="en">to break DOWN</span> <button class="spk" data-say="My car broke down.">🔊</button> frente a <span class="en">a BREAKdown</span> <button class="spk" data-say="a breakdown">🔊</button>; <span class="en">to set UP</span> frente a <span class="en">a SETup</span> <button class="spk" data-say="the setup">🔊</button>.</p>
      <p>Y la /θ/ de <span class="en">through</span> <button class="spk" data-say="We got through it.">🔊</button>: lengua entre los dientes, no /t/ ni /s/.</p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "opacos", level: "C1", title: "C1: los menos transparentes", html: `
      <table class="grid">
        <tr><th>Phrasal verb</th><th>Significado</th><th>Ejemplo</th></tr>
        <tr><td>come across</td><td>encontrarse por casualidad; dar una impresión</td><td><span class="en">I came across an old photo. / He comes across as arrogant.</span></td></tr>
        <tr><td>brush up on</td><td>refrescar, repasar</td><td><span class="en">I need to brush up on my German.</span></td></tr>
        <tr><td>play down</td><td>quitar importancia</td><td><span class="en">The minister played down the crisis.</span></td></tr>
        <tr><td>iron out</td><td>limar (problemas)</td><td><span class="en">We still need to iron out a few details.</span></td></tr>
        <tr><td>back down</td><td>echarse atrás, ceder</td><td><span class="en">The company refused to back down.</span></td></tr>
        <tr><td>fall through</td><td>irse al traste</td><td><span class="en">The deal fell through at the last minute.</span></td></tr>
        <tr><td>bear out</td><td>confirmar, corroborar</td><td><span class="en">The data bear out our theory.</span></td></tr>
        <tr><td>live up to</td><td>estar a la altura de</td><td><span class="en">The film didn't live up to my expectations.</span></td></tr>
        <tr><td>rule out</td><td>descartar</td><td><span class="en">We can't rule out a second wave.</span></td></tr>
      </table>` },
    { id: "sustantivos", level: "C1", title: "Sustantivos y adjetivos que salen de phrasal verbs", html: `
      <p>Muchos phrasal verbs tienen un sustantivo. Fíjate en el orden: a veces la partícula va detrás (verbo + partícula) y a veces delante.</p>
      <ul>
        <li>Partícula detrás: <span class="en">a <b>breakdown</b></span> (avería, crisis), <span class="en">a <b>setback</b></span> (revés), <span class="en">a <b>drawback</b></span> (inconveniente), <span class="en">a <b>breakthrough</b></span> (gran avance), <span class="en">a <b>turnout</b></span> (participación), <span class="en">a <b>workout</b></span>, <span class="en">a <b>check-in</b></span>.</li>
        <li>Partícula delante: <span class="en">an <b>outcome</b></span> (resultado), <span class="en">an <b>outbreak</b></span> (brote), <span class="en">the <b>input</b></span>, <span class="en">the <b>upkeep</b></span>, <span class="en">an <b>outlook</b></span>, <span class="en">a <b>downturn</b></span>.</li>
      </ul>
      <p>Ojo, el significado puede cambiar con el orden: <span class="en">a <b>setup</b></span> (montaje) frente a <span class="en">an <b>upset</b></span> (disgusto, sorpresa); <span class="en">a <b>lookout</b></span> (vigía) frente a <span class="en">an <b>outlook</b></span> (perspectiva).</p>
      <p>Al escribir, los sustantivos van juntos (<i>breakdown</i>) o con guion (<i>check-in</i>), y los verbos separados: <span class="en">My car <b>broke down</b>.</span> No <s>my car breakdowned</s>.</p>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["Turn off the TV.", "Turn the TV off.", "Turn it off."],
          q: "¿Dónde puede ir el pronombre it?",
          o: ["Solo entre el verbo y la partícula", "Solo detrás de la partícula", "En cualquier sitio"], c: 0,
          why: "Con un nombre hay dos órdenes; con un pronombre, solo uno: turn it off." },
        { ex: ["We ate up all the cake.", "Fill up the tank.", "I used up the paper."],
          q: "¿Qué idea aporta up en estas frases?",
          o: ["Terminar del todo, agotar", "Movimiento hacia arriba", "Empezar algo"], c: 0,
          why: "up a menudo indica que la acción se completa." },
        { ex: ["We had to postpone the meeting.", "We had to put off the meeting."],
          q: "¿Cuál sonaría más natural hablando con un compañero?",
          o: ["put off", "postpone", "Las dos igual"], c: 0,
          why: "El phrasal verb es neutro e informal; el latinismo, formal." }
      ] },

    { id: "pronombre", type: "mcq", icon: "📍", label: "Elige", level: "B2",
      title: "¿Dónde va el pronombre?",
      items: [
        { q: "It's too loud. Can you ___ ?", o: ["turn it down", "turn down it", "it turn down", "turn down"], c: 0, why: "Separable con pronombre: el pronombre en medio." },
        { q: "Your toys are everywhere. ___ , please.", o: ["Pick them up", "Pick up them", "Up pick them", "Pick up"], c: 0, why: "Pick them up, nunca pick up them." },
        { q: "That's a strange noise. I'll ___ .", o: ["look into it", "look it into", "into look it", "look into"], c: 0, why: "look into es inseparable: el objeto va detrás." },
        { q: "I lost my scarf, but luckily I ___ .", o: ["found it again", "found again it", "it found again", "found"], c: 0, why: "Aquí no hay partícula: objeto tras el verbo." },
        { q: "The job offer was great, but she ___ .", o: ["turned it down", "turned down it", "down turned it", "turned down"], c: 0, why: "turn down es separable: turned it down." },
        { q: "My sister ___ . They look identical.", o: ["takes after our mum", "takes our mum after", "our mum takes after", "takes after"], c: 0, why: "take after (parecerse a un familiar) es inseparable." },
        { q: "We've ___ sugar. Can you buy some?", o: ["run out of", "run out", "run of out", "out run of"], c: 0, why: "Tres partes, todas juntas, con objeto detrás." }
      ] },

    { id: "huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Escribe la partícula",
      intro: "Escribe solo la partícula o partículas que faltan.",
      items: [
        { pre: "The researchers carried", post: "a series of tests.", a: ["out"], show: "out", why: "carry out = llevar a cabo." },
        { pre: "She came up", post: "a clever solution.", a: ["with"], show: "with", why: "come up with = idear." },
        { pre: "It took him months to get", post: "the break-up.", a: ["over"], show: "over", why: "get over = superar." },
        { pre: "I can't figure", post: "how to use this app.", a: ["out"], show: "out", why: "figure out = averiguar, entender." },
        { pre: "My grandparents brought me", post: "in a small village.", a: ["up"], show: "up", why: "bring up = criar." },
        { pre: "Who's going to deal", post: "the complaints?", a: ["with"], show: "with", why: "deal with = ocuparse de." },
        { pre: "He pointed", post: "that the figures were wrong.", a: ["out"], show: "out", why: "point out = señalar." },
        { pre: "We're running out", post: "time.", a: ["of"], show: "of", why: "run out of + nombre." },
        { pre: "They set", post: "their own business last year.", a: ["up"], show: "up", why: "set up = montar." }
      ] },

    { id: "pronombre-typed", type: "typed", icon: "🔄", label: "Reescribe", level: "B2",
      title: "Cambia el nombre por un pronombre",
      intro: "Reescribe la parte en negrita con it o them en su sitio.",
      items: [
        { src: "Turn off the lights.", pre: "", post: "", a: ["turn them off"], show: "Turn them off", why: "Separable: pronombre en medio." },
        { src: "She turned down the offer.", pre: "She", post: ".", a: ["turned it down"], show: "turned it down", why: "turned it down, nunca turned down it." },
        { src: "Can you pick up the kids?", pre: "Can you", post: "?", a: ["pick them up"], show: "pick them up", why: "pick them up." },
        { src: "We'll look into the problem.", pre: "We'll", post: ".", a: ["look into it"], show: "look into it", why: "Inseparable: el pronombre va detrás." },
        { src: "They carried out the plan.", pre: "They", post: ".", a: ["carried it out"], show: "carried it out", why: "carry out es separable: carried it out." },
        { src: "I can't put up with the noise.", pre: "I can't", post: ".", a: ["put up with it"], show: "put up with it", why: "Tres partes: pronombre al final." },
        { src: "Write down the address.", pre: "", post: ".", a: ["write it down"], show: "Write it down", why: "write it down." }
      ] },

    { id: "temas", type: "mcq", icon: "🗂️", label: "Por temas", level: "B2",
      title: "Trabajo, salud y relaciones",
      items: [
        { q: "After the argument, it took them weeks to ___ .", o: ["make up", "make out", "make off", "make over"], c: 0, why: "make up = reconciliarse." },
        { q: "I get on well with my boss, but I don't ___ my colleague.", o: ["get on with", "get over", "get by", "get through"], c: 0, why: "get on with = llevarse bien con." },
        { q: "I've been feeling ill. I think I'm ___ a cold.", o: ["coming down with", "coming up with", "coming across", "coming over"], c: 0, why: "come down with = caer enfermo de." },
        { q: "Could you ___ my emails while I'm on holiday?", o: ["deal with", "deal in", "put on", "take up"], c: 0, why: "deal with = ocuparse de." },
        { q: "My grandmother ___ me while my parents were working.", o: ["looked after", "looked for", "looked up", "looked into"], c: 0, why: "look after = cuidar de." },
        { q: "I'm trying to ___ yoga to reduce stress.", o: ["take up", "take off", "take after", "take over"], c: 0, why: "take up = empezar una afición." }
      ] },

    { id: "significados", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada phrasal verb con su significado",
      intro: "Toca un phrasal verb de la izquierda y luego su significado.",
      pairs: [
        ["put off", "aplazar"], ["look into", "investigar"], ["give up", "dejar, rendirse"],
        ["turn down", "rechazar"], ["come up with", "idear"], ["point out", "señalar"]
      ] },

    { id: "particulas", type: "mcq", icon: "🧭", label: "Elige", level: "B2",
      title: "La partícula adecuada",
      items: [
        { q: "Could you speak ___ ? I can't hear you.", o: ["up", "out", "on", "off"], c: 0, why: "up = aumento: más alto." },
        { q: "You should cut ___ on sugar.", o: ["down", "up", "off", "over"], c: 0, why: "cut down on = reducir." },
        { q: "The match was called ___ because of the rain.", o: ["off", "out", "down", "up"], c: 0, why: "call off = cancelar." },
        { q: "Sorry to interrupt. Please carry ___ .", o: ["on", "out", "over", "off"], c: 0, why: "carry on = seguir." },
        { q: "Let me think it ___ before I decide.", o: ["over", "out", "through", "up"], c: 0, why: "think over = pensárselo." },
        { q: "Can you read ___ my essay and check for mistakes?", o: ["through", "over", "out", "up"], c: 0, why: "read through = leer de principio a fin. Look over también vale, pero no read over aquí." },
        { q: "We set ___ at dawn to avoid the traffic.", o: ["off", "up", "down", "in"], c: 0, why: "set off = salir de viaje (set out también vale). Set up = montar; set in = instalarse (el mal tiempo)." },
        { q: "Dinosaurs died ___ millions of years ago.", o: ["out", "off", "down", "up"], c: 0, why: "die out = extinguirse." }
      ] },

    { id: "calcos", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "Sin calcos",
      intro: "Traduce al inglés con un phrasal verb. No traduzcas palabra por palabra.",
      items: [
        { src: "Queremos llevar a cabo nuevos experimentos.", a: ["we want to carry out (some )?new experiments", "we want to carry (some )?new experiments out", "we would like to carry out (some )?new experiments"], show: "We want to carry out new experiments.", why: "llevar a cabo = carry out. Sin out, carry es «transportar»." },
        { src: "Me gustaría profundizar en ese tema.", a: ["i would like to go (deeper|further|more deeply) into (that|this) (topic|subject|issue)", "i would like to go into (that|this) (topic|subject|issue) in (more )?(detail|depth)", "i would like to look (deeper|further|more deeply) into (that|this) (topic|subject|issue)", "i 'd like to go (deeper|further|more deeply) into (that|this) (topic|subject|issue)", "i 'd like to go into (that|this) (topic|subject|issue) in (more )?(detail|depth)", "i 'd like to look (deeper|further|more deeply) into (that|this) (topic|subject|issue)"], show: "I'd like to go deeper into that topic.", why: "profundizar en = go deeper into / go into detail. No deep in." },
        { src: "Ten cuidado con los carteristas.", a: ["(watch|look) out for (the )?pickpockets", "beware of (the )?pickpockets"], show: "Watch out for pickpockets.", why: "Take care with significa «manéjalo con cuidado»." },
        { src: "Se me ha acabado la leche.", a: ["i have run out of milk", "i 've run out of milk", "i ran out of milk", "we have run out of milk", "i am out of milk"], show: "I've run out of milk.", why: "quedarse sin = run out of." },
        { src: "Tuvimos que aplazar la reunión.", a: ["we had to (put off the meeting|put the meeting off|postpone the meeting)"], show: "We had to put off the meeting.", why: "aplazar = put off (postpone es más formal)." },
        { src: "Dejó de fumar el año pasado.", a: ["(he|she) gave up smoking last year", "(he|she) quit smoking last year", "(he|she) stopped smoking last year"], show: "She gave up smoking last year.", why: "give up + -ing." },
        { src: "Lo voy a investigar.", a: ["i (will|am going to) look into it", "i (will|am going to) investigate it"], show: "I'll look into it.", why: "look into es inseparable: look into it." }
      ] },

    { id: "registro", type: "match", icon: "🎩", label: "Empareja", level: "B2",
      title: "Del phrasal verb al verbo formal",
      intro: "Une cada phrasal verb con su equivalente formal.",
      pairs: [
        ["put off", "postpone"], ["put up with", "tolerate"], ["find out", "discover"],
        ["set up", "establish"], ["leave out", "omit"], ["get over", "recover from"]
      ] },

    { id: "registro-typed", type: "typed", icon: "🎩", label: "Cambia el registro", level: "B2",
      title: "Del informe al correo informal",
      intro: "Sustituye el verbo formal por un phrasal verb, en la forma correcta.",
      items: [
        { pre: "The concert has been", hint: "postponed", post: "until May.", a: ["put off"], show: "put off", why: "postpone → put off." },
        { pre: "I can't", hint: "tolerate", post: "this noise any longer.", a: ["put up with", "stand"], show: "put up with", why: "tolerate → put up with." },
        { pre: "Did you", hint: "discover", post: "what happened?", a: ["find out", "figure out"], show: "find out", why: "discover → find out." },
        { pre: "Prices have", hint: "increased", post: "again.", a: ["gone up"], show: "gone up", why: "increase → go up (participio gone)." },
        { pre: "She", hint: "rejected", post: "the invitation.", a: ["turned down"], show: "turned down", why: "reject / decline → turn down." },
        { pre: "The police are", hint: "investigating", post: "the case.", a: ["looking into"], show: "looking into", why: "investigate → look into." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "Turn it off.", o: ["Turn it off.", "Turn off.", "Turn it on."], c: 0, why: "El it se pega: «turnitOFF»." },
        { say: "We've run out of milk.", o: ["We've run out of milk.", "We run out of milk.", "We ran out milk."], c: 0, why: "La /v/ de we've y out of encadenado." },
        { say: "I'll look into it.", o: ["I'll look into it.", "I look into it.", "I'll look at it."], c: 0, why: "into it suena «intoit»." },
        { say: "Pick them up.", o: ["Pick them up.", "Pick it up.", "Pick up."], c: 0, why: "them débil: /ðəm/." },
        { say: "There's been a breakdown.", o: ["There's been a breakdown.", "It's broken down.", "There's been a break."], c: 0, why: "Sustantivo con acento en BREAK." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "Carry it out carefully.", a: ["carry it out carefully"], show: "Carry it out carefully.", why: "Pronombre en medio." },
        { say: "She turned it down.", a: ["she turned it down"], show: "She turned it down.", why: "La /d/ de turned se une a it." },
        { say: "We've run out of time.", a: ["we have run out of time"], show: "We've run out of time.", why: "out of: «outta»." },
        { say: "I came across an old photo.", a: ["i came across an old (photo|photograph)"], show: "I came across an old photo.", why: "Acento en across." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "Please turn off it before you leave.", wrong: [2, 3], fix: "Please turn it off before you leave.", why: "Pronombre entre verbo y partícula." },
        { s: "We want to carry new experiments next year.", wrong: [3], fix: "We want to carry out new experiments next year.", why: "Falta out: carry out." },
        { s: "Take care with the guys that sell fake tickets.", wrong: [0, 1, 2], fix: "Watch out for the guys that sell fake tickets.", why: "ten cuidado con → watch out for / beware of." },
        { s: "I'd like to deep in that topic next week.", wrong: [3], fix: "I'd like to go deeper into that topic next week.", why: "profundizar en → go deeper into." },
        { s: "She gave up to smoke last year.", wrong: [3, 4], fix: "She gave up smoking last year.", why: "Tras give up, -ing." },
        { s: "I'll look it into tomorrow.", wrong: [2, 3], fix: "I'll look into it tomorrow.", why: "look into es inseparable." },
        { s: "We've run out milk again.", wrong: [2], fix: "We've run out of milk again.", why: "run out of + nombre." },
        { s: "My car breakdowned on the motorway.", wrong: [2], fix: "My car broke down on the motorway.", why: "El verbo es break down; breakdown es el sustantivo." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "They postponed the match because of the snow.", key: "OFF", pre: "The match", post: "because of the snow.", a: ["was put off"], show: "was put off", why: "postpone → put off, en pasiva." },
        { src: "There's no more coffee in the house.", key: "RUN", pre: "We", post: "coffee.", a: ["have run out of"], show: "have run out of", why: "no more → run out of." },
        { src: "I can't tolerate his rudeness any more.", key: "UP", pre: "I can't", post: "his rudeness any more.", a: ["put up with"], show: "put up with", why: "tolerate → put up with." },
        { src: "Who had the idea for the campaign?", key: "CAME", pre: "Who", post: "the idea for the campaign?", a: ["came up with"], show: "came up with", why: "come up with an idea." },
        { src: "She refused the job because the salary was low.", key: "DOWN", pre: "She", post: "because the salary was low.", a: ["turned (down the job|the job down|it down)"], show: "turned the job down", why: "refuse → turn down." },
        { src: "It took Tom a long time to recover from the illness.", key: "GET", pre: "It took Tom a long time to", post: "illness.", a: ["get over the|get over his"], show: "get over the", why: "recover from → get over." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["Could you turn it down a bit?"], why: "Pronombre en medio." },
        { a: ["We need to carry out more research."], why: "carry out + objeto largo detrás." },
        { a: ["I can't put up with this noise."], why: "Tres partes, siempre juntas." },
        { a: ["She came up with a great idea."], why: "come up with + idea." },
        { a: ["Watch out for the dog."], why: "ten cuidado con → watch out for." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿En cuál te has quedado sin leche?", o: ["We ran out of milk.", "We ran out with milk."], c: 0, why: "run out of = quedarse sin. Run out with = salir corriendo con." },
        { q: "¿Cuál significa «criaron a sus hijos»?", o: ["They brought up their children.", "They brought their children up the hill."], c: 0, why: "bring up = criar." },
        { q: "¿Cuál dice que el plan fracasó?", o: ["The plan fell through.", "We went through the plan."], c: 0, why: "fall through = venirse abajo; go through = revisar." },
        { q: "¿Cuál significa «da la impresión de ser tímido»?", o: ["He comes across as shy.", "He came across a shy man."], c: 0, why: "come across as = dar la impresión; come across = encontrarse con." },
        { q: "¿Cuál es «una avería»?", o: ["a breakdown", "a breakout"], c: 0, why: "breakout = fuga." },
        { q: "¿Cuál es «ten cuidado con él» en el sentido de «desconfía»?", o: ["Watch out for him.", "Take care of him."], c: 0, why: "take care of = cuidar de él." }
      ] },

    { id: "opacos", type: "mcq", icon: "🧠", label: "Elige", level: "C1",
      title: "Los menos transparentes",
      items: [
        { q: "I'm going to Berlin next month, so I need to ___ my German.", o: ["brush up on", "brush off", "play down", "back down"], c: 0, why: "brush up on = refrescar." },
        { q: "The government tried to ___ the seriousness of the situation.", o: ["play down", "iron out", "bear out", "fall through"], c: 0, why: "play down = quitar importancia." },
        { q: "We still have a few problems to ___ before the launch.", o: ["iron out", "back down", "come across", "fall through"], c: 0, why: "iron out = limar." },
        { q: "Despite the protests, the mayor refused to ___ .", o: ["back down", "bear out", "brush up", "play down"], c: 0, why: "back down = ceder." },
        { q: "We were going to buy the flat, but the sale ___ .", o: ["fell through", "backed down", "came across", "ironed out"], c: 0, why: "fall through = irse al traste." },
        { q: "The latest figures ___ what we suspected.", o: ["bear out", "play down", "fall through", "back down"], c: 0, why: "bear out = confirmar." },
        { q: "While tidying, I ___ some letters from my grandmother.", o: ["came across", "came up", "came over", "came off"], c: 0, why: "come across = encontrar por casualidad." },
        { q: "The hotel didn't ___ the reviews.", o: ["live up to", "look up to", "put up with", "keep up with"], c: 0, why: "live up to = estar a la altura." }
      ] },

    { id: "sustantivos", type: "typed", icon: "🔤", label: "Completa", level: "C1",
      title: "Del phrasal verb al sustantivo",
      intro: "Escribe el sustantivo que corresponde a la pista.",
      items: [
        { pre: "Researchers have made a major", hint: "break through", post: "in cancer treatment.", a: ["breakthrough"], show: "breakthrough", why: "breakthrough = gran avance." },
        { pre: "We're waiting for the", hint: "come out", post: "of the negotiations.", a: ["outcome"], show: "outcome", why: "Partícula delante: outcome." },
        { pre: "There's been an", hint: "break out", post: "of measles in the area.", a: ["outbreak"], show: "outbreak", why: "outbreak = brote." },
        { pre: "Losing the main sponsor was a serious", hint: "set back", post: ".", a: ["setback"], show: "setback", why: "setback = revés." },
        { pre: "The only", hint: "draw back", post: "is the price.", a: ["drawback"], show: "drawback", why: "drawback = inconveniente." },
        { pre: "Voter", hint: "turn out", post: "was the lowest in decades.", a: ["turnout"], show: "turnout", why: "turnout = participación." },
        { pre: "She had a nervous", hint: "break down", post: "after years of stress.", a: ["breakdown"], show: "breakdown", why: "breakdown = crisis, avería." }
      ] },

    { id: "kwt-c1", type: "typed", icon: "🔑", label: "Transformación", level: "C1", exam: "C1 Advanced · Use of English Part 4",
      title: "Phrasal verbs de nivel C1",
      intro: "Completa con entre tres y seis palabras, incluida la palabra clave.",
      items: [
        { src: "I found this book by chance in a second-hand shop.", key: "ACROSS", pre: "I", post: "in a second-hand shop.", a: ["came across this book", "came across it"], show: "came across this book", why: "find by chance → come across." },
        { src: "The results confirm our original hypothesis.", key: "BEAR", pre: "The results", post: "original hypothesis.", a: ["bear out our"], show: "bear out our", why: "confirm → bear out." },
        { src: "The concert was not as good as I had expected.", key: "LIVE", pre: "The concert", post: "my expectations.", a: ["did not live up to"], show: "didn't live up to", why: "live up to expectations." },
        { src: "Let's not exclude the possibility that he lied.", key: "RULE", pre: "Let's not", post: "that he lied.", a: ["rule out the possibility"], show: "rule out the possibility", why: "exclude → rule out." },
        { src: "Our plans to travel to Peru were cancelled at the last minute.", key: "THROUGH", pre: "Our plans to travel to Peru", post: "the last minute.", a: ["fell through at"], show: "fell through at", why: "fall through = fracasar." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["Switch off it.", "Switch it off.", "Switch the light off.", "Switch off the light."], c: 0, why: "Pronombre en medio." },
        { q: "¿Cuál NO significa «cancelar» o «aplazar»?", o: ["bring up", "call off", "put off", "postpone"], c: 0, why: "bring up = sacar un tema / criar." },
        { q: "¿Cuál NO es un sustantivo correcto?", o: ["a lookinto", "a breakdown", "an outcome", "a setback"], c: 0, why: "look into no tiene sustantivo." },
        { q: "¿Cuál NO es correcta?", o: ["I look forward to see you.", "I look forward to seeing you.", "I gave up waiting.", "She put off calling him."], c: 0, why: "Tras to de look forward to, -ing." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "A start-up that nearly failed",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "Three years ago, two friends decided to set {0} a small app company. At first, everything went well, but after a few months they ran out {1} money. Instead of giving {2}, they came up {3} a new plan: they carried {4} a survey of their users and found {5} what people really wanted. A deal with an investor fell {6} at the last minute, but they managed to iron {7} their problems and the company is now growing fast.",
      gaps: [
        { a: ["up"], show: "up" },
        { a: ["of"], show: "of" },
        { a: ["up"], show: "up" },
        { a: ["with"], show: "with" },
        { a: ["out"], show: "out" },
        { a: ["out"], show: "out" },
        { a: ["through"], show: "through" },
        { a: ["out"], show: "out" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "Turn off it, please.", ok: false, fix: "Turn it off, please." },
        { s: "We carried out a survey.", ok: true },
        { s: "Take care with pickpockets.", ok: false, fix: "Watch out for pickpockets." },
        { s: "I'll look into it.", ok: true },
        { s: "I'll look it into.", ok: false, fix: "I'll look into it." },
        { s: "We've run out of bread.", ok: true },
        { s: "She gave up to smoke.", ok: false, fix: "She gave up smoking." },
        { s: "Pick them up.", ok: true },
        { s: "Pick up them.", ok: false, fix: "Pick them up." },
        { s: "I want to deep in this topic.", ok: false, fix: "I want to go deeper into this topic." },
        { s: "The deal fell through.", ok: true },
        { s: "My car breakdowned.", ok: false, fix: "My car broke down." },
        { s: "He came up with a plan.", ok: true },
        { s: "I can't put up with it.", ok: true },
        { s: "We need to carry new tests.", ok: false, fix: "We need to carry out new tests." },
        { s: "She takes after her father.", ok: true },
        { s: "I look forward to hear from you.", ok: false, fix: "I look forward to hearing from you." },
        { s: "The outcome was positive.", ok: true },
        { s: "They turned down it.", ok: false, fix: "They turned it down." },
        { s: "I need to brush up on my French.", ok: true }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Phrasal verb y sinónimo",
      intro: "Encuentra las parejas: cada phrasal verb con su sinónimo de una palabra.",
      pairs: [
        ["put off", "postpone"], ["look into", "investigate"], ["find out", "discover"], ["call off", "cancel"],
        ["give up", "quit"], ["turn down", "reject"], ["bring up", "raise"], ["carry on", "continue"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Una reunión de proyecto",
      intro: "Trabajas en un equipo internacional y diriges la reunión semanal. Elige siempre la frase más natural.",
      nodes: [
        { text: "Empiezas la reunión. Hay que explicar que la presentación al cliente se ha aplazado:",
          o: [
            { t: "The client presentation has been put off until next week.", ok: true, fb: "Todos toman nota sin problema." },
            { t: "The client presentation has been put until next week off.", fb: "La partícula no va al final de la frase: put off." },
            { t: "The client presentation has been delayed off.", fb: "delayed off no existe: put off o postponed." }
          ] },
        { text: "Alguien informa de un error en los datos. Tú respondes que lo vas a investigar:",
          o: [
            { t: "Thanks for pointing that out. I'll look into it.", ok: true, fb: "«Great, thanks.»" },
            { t: "Thanks for pointing out that. I'll look it into.", fb: "look into es inseparable: look into it." },
            { t: "Thanks for pointing that. I'll investigate in it.", fb: "point out, y investigate no lleva in." }
          ] },
        { text: "Quieres proponer realizar unas pruebas nuevas:",
          o: [
            { t: "I suggest we carry out some new tests.", ok: true, fb: "Tu jefa asiente." },
            { t: "I suggest we carry some new tests.", fb: "Sin out suena a «transportar pruebas»." },
            { t: "I suggest we make out some new tests.", fb: "make out = distinguir o enrollarse. Mejor carry out." }
          ] },
        { text: "Un compañero quiere hablar de presupuestos en detalle, pero no hay tiempo:",
          o: [
            { t: "Let's not go into detail now. We can go deeper into it on Friday.", ok: true, fb: "«Fair enough.»" },
            { t: "Let's not deep in now. We can deep in on Friday.", fb: "deep no es verbo: go deeper into." },
            { t: "Let's not profound now.", fb: "profound es adjetivo: go into detail." }
          ] },
        { text: "Para cerrar, avisas al equipo de que tengan cuidado con los correos de phishing:",
          o: [
            { t: "And watch out for phishing emails this week.", ok: true, fb: "Reunión perfecta. ¡Hasta el lunes!" },
            { t: "And take care with phishing emails this week.", fb: "Suena a «manipulad esos correos con cuidado». Watch out for." },
            { t: "And have care of phishing emails this week.", fb: "No existe: watch out for o beware of." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Tu jefa te pide que dirijas también la reunión con el cliente." },
        { max: 2, text: "🎉 Buena reunión, con un par de tropiezos que nadie recordará." },
        { max: 99, text: "☕ El equipo sale algo confuso. Repasa la teoría y vuelve a intentarlo." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Un proyecto que salió adelante",
      intro: "Escribe cinco o seis frases sobre un proyecto (de trabajo, estudios o personal) y cómo superaste sus problemas.",
      checklist: [
        "He usado al menos seis phrasal verbs distintos (carry out, come up with, deal with, give up…).",
        "Con pronombre, lo he puesto en medio (sort it out, turn it down).",
        "Tras give up, put off o look forward to he usado -ing.",
        "He evitado los calcos deep in, take care with y carry sin out.",
        "Reto C1: he incluido un phrasal verb opaco (iron out, fall through) y un sustantivo (setback, outcome)."
      ],
      plan: [
        "Qué querías hacer y cómo empezaste (set up, carry out).",
        "Qué problemas surgieron (run out of, fall through, a setback).",
        "Cómo los resolviste y qué aprendiste (come up with, sort out, the outcome)."
      ],
      words: [70, 110],
      model: "Last year a friend and I set up a small podcast about languages. At first we carried out a short survey to find out what listeners wanted. After a few months we ran out of ideas and nearly gave up, which was a real setback. Then my friend came up with the idea of interviewing translators. A deal with a sponsor fell through, but we ironed out our technical problems and kept going. The outcome has been better than we expected." },

    { id: "redacta-informe", type: "write", icon: "📄", label: "Redacción", level: "C1", exam: "C1 Advanced · Writing Part 2 (informe)",
      title: "Informe sobre un evento aplazado",
      genre: "Informe", words: [220, 260], minutes: 40,
      task: "Eres el responsable de un festival cultural que tuvo que aplazarse. Escribe un informe para el ayuntamiento: qué ocurrió, qué se hizo y qué recomiendas para el próximo año.",
      plan: [
        "Introducción: objetivo del informe.",
        "Qué pasó: el festival se aplazó y por qué (registro formal: postponed, investigated).",
        "Medidas tomadas: alterna latinismos y phrasal verbs neutros (carry out, set up, deal with).",
        "Recomendaciones."
      ],
      useful: ["The aim of this report is to…", "The event had to be postponed due to…", "A survey was carried out among…", "Several issues need to be ironed out.", "It is recommended that…"],
      checklist: [
        "Registro formal: evito phrasal verbs muy coloquiales y uso latinismos donde encajan.",
        "Uso phrasal verbs neutros que sí son aceptables en un informe (carry out, set up, deal with).",
        "Al menos un sustantivo derivado (outcome, setback, turnout).",
        "Títulos de sección y voz pasiva donde convenga."
      ],
      model: "Introduction\nThe aim of this report is to explain why this year's festival was postponed and to make recommendations for next year.\n\nWhat happened\nThree days before the opening, a storm damaged the main stage. After the safety team had carried out an inspection, the event was postponed by two weeks. Although the delay was a setback, the turnout on the new dates was still high.\n\nMeasures taken\nA small team was set up to deal with complaints and refunds, and the causes of the damage were investigated. The insurance company is still looking into the claim.\n\nRecommendations\nIt is recommended that a covered stage be hired and that a contingency plan be drawn up. Several technical issues also need to be ironed out before the next edition.",
      next: "reescribe un párrafo como correo informal a un amigo, cambiando los latinismos por phrasal verbs." }
  ],

  // Recorrido de la unidad: cada etapa enlaza su teoría con su práctica.
  path: [
    { title: "La gramática", level: "B2", desc: "Separables, inseparables y el pronombre en medio", steps: [{ ex: "descubre", pre: true }, { t: "gramatica" }, { ex: "pronombre" }, { ex: "pronombre-typed" }, { ex: "ordena" }] },
    { title: "Las partículas", level: "B2", desc: "up, down, out, off, on, over, through", steps: [{ t: "particulas" }, { ex: "particulas" }] },
    { title: "Los imprescindibles", level: "B2", desc: "carry out, come up with, put off…", steps: [{ t: "frecuentes" }, { ex: "huecos" }, { ex: "significados" }, { ex: "temas" }, { ex: "calcos" }] },
    { title: "Registro", level: "B2", desc: "put off o postpone", steps: [{ t: "registro" }, { ex: "registro" }, { ex: "registro-typed" }] },
    { title: "Pronunciación", level: "B2", desc: "El acento en la partícula", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "kwt-b2" }, { ex: "gemelas" }] },
    { title: "Los opacos", level: "C1", desc: "come across, iron out, fall through", steps: [{ t: "opacos" }, { ex: "opacos" }, { ex: "kwt-c1" }] },
    { title: "Sustantivos", level: "C1", desc: "breakdown, outcome, setback", steps: [{ t: "sustantivos" }, { ex: "sustantivos" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }, { ex: "redacta-informe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "reunion", icon: "💼", title: "Una reunión de proyecto", desc: "Cinco decisiones para dirigir una reunión sin calcos.",
      steps: [{ ex: "historia" }] },
    { id: "corrector", icon: "🔧", title: "El corrector de informes", desc: "Una consultora te contrata para limpiar los informes de un becario.",
      steps: [
        { say: "Bienvenido. Nuestro becario conoce los phrasal verbs, pero los coloca mal. Primero, calienta: une cada uno con su significado." },
        { ex: "significados" },
        { say: "Ahora los informes. Cada frase tiene un fallo. Encuéntralo." },
        { ex: "detective" },
        { say: "El cliente dicta en castellano. Cuidado con «llevar a cabo» y «profundizar»." },
        { ex: "calcos" },
        { say: "Última prueba: sesenta segundos contra el reloj." },
        { ex: "contrarreloj" },
        { say: "Informe impecable. El becario te pide clases particulares." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "cloze" }, { ex: "kwt-b2" }, { ex: "kwt-c1" }] }
});
