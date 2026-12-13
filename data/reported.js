/* Unidad: Reported speech (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 47-48;
   Advanced Grammar in Use (3.ª ed.) unidades 46-48. Todos los ejercicios son originales.
   Las preguntas indirectas tras I wonder / do you know se trabajan en la unidad "questions";
   aquí el foco es contar lo que otra persona dijo o preguntó. */
(window.UNITS = window.UNITS || []).push({
  id: "reported",
  title: "Reported speech",
  subtitle: "Estilo indirecto: tiempos, preguntas y verbos introductorios",
  block: "Verbos",
  icon: "🗨️",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    said: "sed", says: "sez", whether: "ˈweðə", suggest: "səˈdʒest", admit: "ədˈmɪt", deny: "dɪˈnaɪ",
    refuse: "rɪˈfjuːz", warn: "wɔːn", accuse: "əˈkjuːz", apologise: "əˈpɒlədʒaɪz", insist: "ɪnˈsɪst",
    acknowledge: "əkˈnɒlɪdʒ", assert: "əˈsɜːt", allegedly: "əˈledʒɪdli", previous: "ˈpriːviəs"
  },

  theory: [
    { id: "saytell", level: "B2", title: "say o tell: ¿hay persona detrás?", html: `
      <p>Los dos significan «decir», pero se construyen distinto:</p>
      <table class="grid">
        <tr><th>say</th><th>tell</th></tr>
        <tr><td>Sin persona: <span class="en">She <b>said</b> (that) she was tired.</span></td><td>Con persona, siempre: <span class="en">She <b>told me</b> (that) she was tired.</span></td></tr>
        <tr><td>Si hay persona, con <b>to</b>: <span class="en">She said <b>to me</b> that…</span> (poco frecuente)</td><td>Nunca <s>told to me</s>: <span class="en">She told me.</span></td></tr>
        <tr><td><span class="en">say hello, say sorry, say something, say a word</span></td><td><span class="en">tell the truth, tell a lie, tell a story, tell a joke, tell the time</span></td></tr>
      </table>
      <p>Calco que evitar: «me dijo que…» → <s>she said me</s>. Es <span class="en">she told me</span> o <span class="en">she said</span>, sin persona.</p>` },
    { id: "backshift", level: "B2", title: "Un paso atrás en el tiempo (y cuándo no hace falta)", html: `
      <p>Si el verbo introductorio va en pasado (<i>said, told</i>), lo que se cuenta suele retroceder un tiempo:</p>
      <table class="grid">
        <tr><th>Dijo</th><th>Contado</th></tr>
        <tr><td><span class="en">"I <b>am</b> tired."</span></td><td><span class="en">She said she <b>was</b> tired.</span></td></tr>
        <tr><td><span class="en">"I<b>'m working</b>."</span></td><td><span class="en">He said he <b>was working</b>.</span></td></tr>
        <tr><td><span class="en">"I<b>'ve finished</b>." / "I <b>finished</b>."</span></td><td><span class="en">She said she <b>had finished</b>.</span></td></tr>
        <tr><td><span class="en">"I<b>'ll</b> call you."</span></td><td><span class="en">He said he <b>would</b> call me.</span></td></tr>
        <tr><td><span class="en">"I <b>can</b> help." / "I <b>may</b> be late."</span></td><td><span class="en">She said she <b>could</b> help / <b>might</b> be late.</span></td></tr>
      </table>
      <p><b>No hace falta retroceder</b> si lo dicho sigue siendo verdad ahora: <span class="en">She told me she <b>lives</b> in Leeds</span> (sigue viviendo allí). Tampoco si el verbo introductorio va en presente: <span class="en">He <b>says</b> he<b>'s</b> on his way.</span></p>
      <p><i>would, could, might, should</i> y <i>had done</i> no cambian: ya no pueden retroceder más.</p>` },
    { id: "marcadores", level: "B2", title: "Tiempo y lugar: tomorrow → the next day", html: `
      <p>Si lo cuentas otro día o en otro sitio, las referencias cambian con el punto de vista:</p>
      <table class="grid">
        <tr><th>Dijo</th><th>Contado más tarde</th></tr>
        <tr><td>today / tonight</td><td>that day / that night</td></tr>
        <tr><td>tomorrow</td><td>the next day, the following day</td></tr>
        <tr><td>yesterday</td><td>the day before, the previous day</td></tr>
        <tr><td>next week / last week</td><td>the following week / the week before</td></tr>
        <tr><td>two days ago</td><td>two days before / earlier</td></tr>
        <tr><td>now / here / this</td><td>then / there / that</td></tr>
      </table>
      <p>Es lógica, no una regla mecánica: si lo cuentas el mismo día, <span class="en">She said she'd call <b>tomorrow</b></span> es perfecto.</p>` },
    { id: "preguntas", level: "B2", title: "Preguntas contadas: asked if / whether + orden de afirmación", html: `
      <p>Al contar una pregunta desaparecen la inversión, el <i>do</i> y la interrogación. Es tu error más repetido en clase, ahora con un verbo en pasado delante:</p>
      <table class="grid">
        <tr><th>Pregunta</th><th>Contada</th></tr>
        <tr><td><span class="en">"Where <b>do you</b> work?"</span></td><td><span class="en">She asked me where I <b>worked</b>.</span></td></tr>
        <tr><td><span class="en">"What <b>were we</b> saying?"</span></td><td><span class="en">He asked what <b>we had been</b> saying.</span></td></tr>
        <tr><td><span class="en">"<b>Have you</b> finished?"</span></td><td><span class="en">She asked <b>if / whether</b> I <b>had</b> finished.</span></td></tr>
        <tr><td><span class="en">"<b>Can</b> I sit here?"</span></td><td><span class="en">He asked if he <b>could</b> sit there.</span></td></tr>
      </table>
      <p>Pregunta con palabra interrogativa → se repite la palabra. Pregunta de sí o no → <b>if</b> o <b>whether</b> (más formal; obligatorio delante de <i>or not</i> y tras preposición). Nunca <s>asked me that</s> ni <s>asked where did I work</s>.</p>
      <p>Para las preguntas indirectas de cortesía (<span class="en">Do you know where…?</span>) mira la unidad de preguntas.</p>` },
    { id: "ordenes", level: "B2", title: "Órdenes y peticiones: told me to, asked me not to", html: `
      <ul>
        <li>Orden: <span class="en">"Sit down."</span> → <span class="en">She <b>told me to</b> sit down.</span></li>
        <li>Petición: <span class="en">"Could you close the door?"</span> → <span class="en">He <b>asked me to</b> close the door.</span></li>
        <li>Negativa: <span class="en">"Don't be late."</span> → <span class="en">They told us <b>not to</b> be late.</span> (no <s>to not be</s>, y nunca <s>told us don't</s>)</li>
      </ul>
      <p>Calco del subjuntivo: «me dijo que me sentara» → <s>she told me that I sit</s> / <s>she said me to sit</s>. En inglés: <b>tell / ask + persona + to + infinitivo</b>. Recuerda que <i>say</i> no admite esta estructura.</p>` },
    { id: "verbos", level: "B2", title: "Verbos introductorios y sus patrones", html: `
      <p>Un buen hablante no repite <i>said</i>: elige un verbo que resume la intención. Cada uno tiene su patrón, y aquí aparecen tus calcos de estructura verbal:</p>
      <table class="grid">
        <tr><th>Patrón</th><th>Verbos</th><th>Ejemplo</th></tr>
        <tr><td>+ to + infinitivo</td><td>refuse, offer, promise, agree, threaten</td><td><span class="en">He <b>refused to</b> pay.</span> <span class="en">She <b>offered to</b> help.</span></td></tr>
        <tr><td>+ persona + to</td><td>tell, ask, warn, advise, remind, encourage</td><td><span class="en">She <b>warned me not to</b> touch it.</span></td></tr>
        <tr><td>+ -ing</td><td>admit, deny, suggest, recommend</td><td><span class="en">He <b>denied taking</b> the money.</span></td></tr>
        <tr><td>+ preposición + -ing</td><td>apologise for, insist on; accuse sb of, blame sb for</td><td><span class="en">They <b>accused him of lying</b>.</span> <span class="en">She <b>apologised for being</b> late.</span></td></tr>
        <tr><td>+ that</td><td>suggest, recommend, admit, deny, promise, explain, insist</td><td><span class="en">He <b>admitted that</b> he was wrong.</span></td></tr>
      </table>
      <p><b>suggest</b> y <b>recommend</b> nunca llevan persona + to: <s>she suggested me to go</s>. Se dice <span class="en">She <b>suggested going</b></span> o <span class="en">She <b>suggested (that) I go / I should go</b>.</span> En español «me sugirió que…» empuja al calco.</p>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: said, that débil y verbos con acento final", html: `
      <p><i>said</i> y <i>says</i> no riman con <i>paid</i> ni <i>pays</i>:</p>
      <table class="grid">
        <tr><th>Palabra</th><th>Suena</th><th>Fíjate</th></tr>
        <tr><td><span class="en">said</span> <button class="spk" data-say="said">🔊</button></td><td>/sed/</td><td>Como <i>red</i>, no «seid».</td></tr>
        <tr><td><span class="en">says</span> <button class="spk" data-say="says">🔊</button></td><td>/sez/</td><td>Como <i>fez</i>.</td></tr>
        <tr><td><span class="en">She said that she was tired.</span> <button class="spk" data-say="She said that she was tired.">🔊</button></td><td>/ðət/</td><td><i>that</i> conjunción es débil, casi «dzet»; <i>was</i> → /wəz/.</td></tr>
        <tr><td><span class="en">He asked whether it was true.</span> <button class="spk" data-say="He asked whether it was true.">🔊</button></td><td>/ɑːskt ˈweðə/</td><td>asked: tres consonantes /skt/; whether suena igual que <i>weather</i>.</td></tr>
      </table>
      <p>Muchos verbos introductorios llevan el acento en la segunda sílaba; el español tiende a adelantarlo:</p>
      <p><span class="en">suggest</span> <button class="spk" data-say="suggest">🔊</button> /səˈdʒest/ (sin /g/ fuerte), <span class="en">admit</span> <button class="spk" data-say="admit">🔊</button>, <span class="en">deny</span> <button class="spk" data-say="deny">🔊</button> /dɪˈnaɪ/, <span class="en">refuse</span> <button class="spk" data-say="refuse">🔊</button> /rɪˈfjuːz/, <span class="en">accuse</span> <button class="spk" data-say="accuse">🔊</button>, <span class="en">insist</span> <button class="spk" data-say="insist">🔊</button>, <span class="en">apologise</span> <button class="spk" data-say="apologise">🔊</button> /əˈpɒlədʒaɪz/.</p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "formal", level: "C1", title: "Verbos de registro formal: claim, assert, acknowledge", html: `
      <p>En ensayos, informes y prensa, el verbo introductorio muestra tu postura ante lo que se cuenta:</p>
      <ul>
        <li><b>claim</b>: lo dice, pero quizá no sea cierto. <span class="en">The company <b>claims</b> that its product is eco-friendly.</span> Ojo: no es «reclamar» (eso es <i>demand</i> o <i>complain</i>).</li>
        <li><b>assert / maintain</b>: lo afirma con firmeza. <span class="en">Critics <b>maintain</b> that the plan is unrealistic.</span></li>
        <li><b>acknowledge / concede</b>: reconoce algo, a menudo en contra de su postura. <span class="en">The minister <b>acknowledged</b> that mistakes had been made.</span></li>
        <li><b>point out, argue, stress, dismiss</b>: <span class="en">She <b>dismissed</b> the report <b>as</b> exaggerated.</span></li>
      </ul>
      <p>En textos académicos el presente es lo normal, sin retroceso: <span class="en">Smith (2019) <b>argues</b> that…</span></p>` },
    { id: "pasiva", level: "C1", title: "Pasiva con verbos de decir: it is said, he is said to", html: `
      <p>Sirve para contar lo que se dice sin dar la fuente. Dos estructuras:</p>
      <ul>
        <li><b>It + is/was + participio + that</b>: <span class="en">It <b>is believed that</b> the painting is a fake.</span></li>
        <li><b>Sujeto + is/was + participio + to</b>: <span class="en">The painting <b>is believed to be</b> a fake.</span></li>
      </ul>
      <p>Si lo contado es anterior, infinitivo perfecto: <span class="en">The thief <b>is thought to have left</b> the country.</span> Si está en curso: <span class="en">He is said <b>to be living</b> in Portugal.</span></p>
      <p>Verbos habituales: <i>say, believe, think, report, expect, know, consider, allege</i>. Calco que evitar: «se dice que» → <s>is said that</s> sin <i>it</i>. El sujeto es obligatorio.</p>` },
    { id: "modales", level: "C1", title: "Modales al contar: must, should, shall", html: `
      <ul>
        <li><b>will → would, can → could, may → might</b>.</li>
        <li><b>must</b> de obligación puede quedarse o pasar a <b>had to</b>: <span class="en">"You must sign it."</span> → <span class="en">He said I <b>must / had to</b> sign it.</span> Si es deducción, se queda: <span class="en">She said it <b>must</b> be a mistake.</span></li>
        <li><b>should, could, might, would, ought to</b> no cambian.</li>
        <li><b>shall</b> de oferta o sugerencia → <b>offer / suggest</b>, o <b>should</b>: <span class="en">"Shall I open the window?"</span> → <span class="en">He <b>offered to</b> open the window.</span> / <span class="en">He asked if he <b>should</b> open it.</span></li>
        <li><b>needn't</b> → <b>didn't need to / didn't have to</b>.</li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["She told me she was tired.", "He told us a funny story.", "They told him to wait."],
          q: "¿Qué tiene siempre tell justo detrás?",
          o: ["Una persona (o story, truth, lie…)", "La palabra that", "La preposición to"], c: 0,
          why: "tell + persona: told me, told us, told him. say no admite persona directa." },
        { ex: ["\"I'm hungry.\" → She said she was hungry.", "\"I'll help.\" → He said he would help.", "\"I can't swim.\" → She said she couldn't swim."],
          q: "¿Qué ocurre con el verbo al contarlo?",
          o: ["Retrocede un tiempo", "Se queda igual", "Pasa a infinitivo"], c: 0,
          why: "Con said en pasado, lo contado suele retroceder: am → was, will → would, can → could." },
        { ex: ["\"Where do you live?\" → She asked where I lived.", "\"Are you ready?\" → He asked if I was ready."],
          q: "¿Qué ha desaparecido en la pregunta contada?",
          o: ["La inversión, el do y la interrogación", "La palabra interrogativa", "El sujeto"], c: 0,
          why: "Una pregunta contada lleva orden de afirmación: where I lived, if I was ready." }
      ] },

    { id: "saytell", type: "mcq", icon: "🗣️", label: "Elige", level: "B2",
      title: "say o tell",
      options: ["said", "told"],
      items: [
        { q: "She ___ me she was leaving.", c: 1, why: "Persona detrás: told me." },
        { q: "He ___ that the shop was closed.", c: 0, why: "Sin persona: said." },
        { q: "They ___ us to wait outside.", c: 1, why: "Orden con persona: told us to." },
        { q: "Nobody ___ a word all evening.", c: 0, why: "say a word." },
        { q: "I think she ___ a lie.", c: 1, why: "tell a lie / the truth." },
        { q: "He ___ goodbye and left.", c: 0, why: "say hello, say goodbye, say sorry." },
        { q: "She ___ to me that she was sorry.", c: 0, why: "say + to + persona: posible, aunque es más natural she told me." }
      ] },

    { id: "backshift", type: "typed", icon: "⏪", label: "Completa", level: "B2",
      title: "Cuéntalo: un paso atrás",
      intro: "Escribe solo el verbo que falta en la frase contada. Puedes usar contracciones.",
      items: [
        { src: "\"I'm really tired.\"", pre: "She said she", post: "really tired.", a: ["was"], show: "was", why: "am → was." },
        { src: "\"We're moving to Bristol.\"", pre: "They said they", post: "to Bristol.", a: ["were moving"], show: "were moving", why: "Present continuous → past continuous." },
        { src: "\"I've lost my keys.\"", pre: "He said he", post: "his keys.", a: ["had lost", "'d lost"], show: "'d lost", why: "Present perfect → past perfect." },
        { src: "\"I'll send it tomorrow.\"", pre: "She said she", post: "it the next day.", a: ["would send", "'d send"], show: "'d send", why: "will → would; tomorrow → the next day." },
        { src: "\"I can't come.\"", pre: "He said he", post: "come.", a: ["could not"], show: "couldn't", why: "can → could." },
        { src: "\"I saw the film last week.\"", pre: "She said she", post: "the film the week before.", a: ["had seen", "'d seen", "saw"], show: "'d seen", why: "Past simple → past perfect; en conversación también se mantiene saw." },
        { src: "\"We may be late.\"", pre: "They said they", post: "late.", a: ["might be"], show: "might be", why: "may → might." }
      ] },

    { id: "opcional", type: "mcq", icon: "⚖️", label: "Elige", level: "B2",
      title: "¿Hace falta retroceder?",
      items: [
        { q: "Ayer me dijo: «Vivo en Leeds», y sigue allí. She told me she ___ in Leeds.", o: ["lives o lived, las dos valen", "solo lived", "solo lives", "had lived"], c: 0, why: "Si sigue siendo verdad, el retroceso es opcional." },
        { q: "Mi profesor nos dijo que la Tierra ___ alrededor del Sol.", o: ["goes o went, las dos valen", "solo had gone", "solo would go", "is going"], c: 0, why: "Verdad general: se suele mantener el presente." },
        { q: "(Al teléfono, ahora mismo) Tom ___ he's stuck in traffic.", o: ["says", "said he was", "told", "tells"], c: 0, why: "Verbo introductorio en presente: no hay retroceso." },
        { q: "She said she ___ come if she had time.", o: ["would", "will would", "had would", "wills"], c: 0, why: "will → would. would ya no cambia." },
        { q: "He said he ___ help us, but he never did.", o: ["would", "will", "is going", "helps"], c: 0, why: "La promesa no se cumplió: ya no es verdad, retrocede." }
      ] },

    { id: "marcadores", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Tiempo y lugar desde otro día",
      intro: "Toca lo que se dijo y luego cómo se cuenta más tarde.",
      pairs: [
        ["tomorrow", "the next day"], ["yesterday", "the day before"], ["tonight", "that night"],
        ["next week", "the following week"], ["two days ago", "two days earlier"], ["here", "there"]
      ] },

    { id: "preguntas", type: "typed", icon: "❓", label: "Escribe", level: "B2", lenient: true,
      title: "Cuenta la pregunta",
      intro: "Escribe la frase contada completa, empezando por las palabras dadas. Orden de afirmación y sin signo de interrogación.",
      items: [
        { src: "\"Where do you work?\" (She asked me…)", a: ["she asked me where i worked", "she asked me where i work"], show: "She asked me where I worked.", why: "Sin do y con el verbo en pasado." },
        { src: "\"What were we saying?\" (He asked…)", a: ["he asked what we (had been|were) saying"], show: "He asked what we had been saying.", why: "Orden de afirmación: we were / we had been. Nunca what were we." },
        { src: "\"Have you finished?\" (She asked…)", a: ["she asked (me )?(if|whether) i (had|'d) finished"], show: "She asked if I had finished.", why: "Sí o no → if / whether." },
        { src: "\"Can I sit here?\" (He asked…)", a: ["he asked (me )?(if|whether) he could sit (there|here)"], show: "He asked if he could sit there.", why: "can → could, here → there, if." },
        { src: "\"Why didn't you call?\" (She asked me…)", a: ["she asked me why i (had not|did not) (call|called)", "she asked me why i had not called"], show: "She asked me why I hadn't called.", why: "La negación se queda, pero el auxiliar no se invierte." },
        { src: "\"How are the protests evolving?\" (They asked…)", a: ["they asked how the protests were evolving"], show: "They asked how the protests were evolving.", why: "Sujeto (the protests) delante del verbo." },
        { src: "\"Do you want to come or not?\" (He asked…)", a: ["he asked (me )?whether (or not )?i wanted to come( or not)?", "he asked (me )?if i wanted to come or not"], show: "He asked whether I wanted to come or not.", why: "Con or not, mejor whether." }
      ] },

    { id: "ordenes", type: "typed", icon: "📢", label: "Escribe", level: "B2", lenient: true,
      title: "Órdenes y peticiones",
      intro: "Cuenta la orden o la petición con el verbo indicado.",
      items: [
        { src: "\"Sit down, please.\" (The doctor told me…)", a: ["the doctor told me to sit down"], show: "The doctor told me to sit down.", why: "tell + persona + to + infinitivo." },
        { src: "\"Don't be late.\" (She told us…)", a: ["she told us not to be late"], show: "She told us not to be late.", why: "Negativa: not to, delante de to." },
        { src: "\"Could you turn the music down?\" (My neighbour asked me…)", a: ["my neighbour asked me to turn (the music|it) down", "my neighbour asked me to turn down the music"], show: "My neighbour asked me to turn the music down.", why: "Petición → asked me to." },
        { src: "\"Please don't tell anyone.\" (He asked me…)", a: ["he asked me not to tell anyone", "he asked me not to tell anybody"], show: "He asked me not to tell anyone.", why: "asked me not to." },
        { src: "\"Don't touch the cables.\" (The technician warned us…)", a: ["the technician warned us not to touch the cables"], show: "The technician warned us not to touch the cables.", why: "warn + persona + not to." },
        { src: "\"Remember to bring your passport.\" (She reminded me…)", a: ["she reminded me to bring my passport"], show: "She reminded me to bring my passport.", why: "remind + persona + to; your → my." }
      ] },

    { id: "verbos-mcq", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "¿Qué patrón lleva el verbo?",
      items: [
        { q: "She suggested ___ a taxi.", o: ["taking", "to take", "me to take", "that taking"], c: 0, why: "suggest + -ing (o suggest that…)." },
        { q: "He denied ___ the email.", o: ["sending", "to send", "that send", "of sending"], c: 0, why: "deny + -ing." },
        { q: "They refused ___ the bill.", o: ["to pay", "paying", "for paying", "pay"], c: 0, why: "refuse + to." },
        { q: "She apologised ___ late.", o: ["for being", "to be", "of being", "being"], c: 0, why: "apologise for + -ing." },
        { q: "The manager accused him ___ the money.", o: ["of stealing", "for stealing", "to steal", "stealing"], c: 0, why: "accuse sb of + -ing." },
        { q: "Don't blame me ___ the delay.", o: ["for", "of", "about", "to"], c: 0, why: "blame sb for." },
        { q: "He insisted ___ the bill.", o: ["on paying", "to pay", "paying", "in paying"], c: 0, why: "insist on + -ing (no «insistir en» → in)." },
        { q: "My friend offered ___ me to the airport.", o: ["to drive", "driving", "me to drive", "for driving"], c: 0, why: "offer + to." },
        { q: "The doctor recommended ___ more water.", o: ["drinking", "me to drink", "to drink", "drink"], c: 0, why: "recommend + -ing o recommend that I (should) drink. Recommend me to drink se oye, pero en inglés cuidado se considera incorrecto." }
      ] },

    { id: "verbos-typed", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Resume con el verbo adecuado",
      intro: "Completa con la forma correcta del verbo entre paréntesis y lo que haga falta detrás (preposición, to, -ing).",
      items: [
        { src: "\"Yes, I broke the vase.\"", pre: "He", hint: "admit", post: "the vase.", a: ["admitted breaking", "admitted to breaking", "admitted having broken"], show: "admitted breaking", why: "admit + -ing." },
        { src: "\"I'll definitely call you.\"", pre: "She", hint: "promise", post: "me.", a: ["promised to call"], show: "promised to call", why: "promise + to." },
        { src: "\"I'm sorry I forgot your birthday.\"", pre: "He", hint: "apologise", post: "my birthday.", a: ["(apologised|apologized) for forgetting", "(apologised|apologized) for having forgotten"], show: "apologised for forgetting", why: "apologise for + -ing." },
        { src: "\"You lied to me!\"", pre: "She", hint: "accuse", post: "to her.", a: ["accused me of lying", "accused me of having lied"], show: "accused me of lying", why: "accuse + persona + of + -ing." },
        { src: "\"It's your fault we missed the train.\"", pre: "They", hint: "blame", post: "the train.", a: ["blamed me for missing", "blamed me for (us|our) missing", "blamed me for making us miss"], show: "blamed me for missing", why: "blame + persona + for + -ing." },
        { src: "\"Why don't we eat out?\"", pre: "He", hint: "suggest", post: "out.", a: ["suggested eating", "suggested (that )?we (should )?eat", "suggested (that )?we ate"], show: "suggested eating", why: "suggest + -ing o suggest that we (should) eat. Nunca suggested us to." },
        { src: "\"I won't sign it.\"", pre: "She", hint: "refuse", post: "it.", a: ["refused to sign"], show: "refused to sign", why: "refuse + to." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "She said she was tired.", o: ["She said she was tired.", "She says she's tired.", "She said she is tired."], c: 0, why: "said /sed/ y was débil /wəz/." },
        { say: "He told me to wait.", o: ["He told me to wait.", "He told me he'd wait.", "He tells me to wait."], c: 0, why: "told: /d/ final pegada a me." },
        { say: "They asked whether it was true.", o: ["They asked whether it was true.", "They ask whether it's true.", "They asked where it was true."], c: 0, why: "asked /ɑːskt/; whether /ˈweðə/." },
        { say: "He says he's busy.", o: ["He says he's busy.", "He said he's busy.", "He said he was busy."], c: 0, why: "says /sez/: verbo en presente." },
        { say: "She denied it.", o: ["She denied it.", "She defined it.", "She decided it."], c: 0, why: "deny con acento en la segunda sílaba: /dɪˈnaɪd/." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "She told me she'd call the next day.", a: ["she told me (that )?she ('d|would|had) call the next day"], show: "She told me she'd call the next day.", why: "'d = would aquí, porque sigue un infinitivo." },
        { say: "He asked if I was ready.", a: ["he asked (me )?if i was ready"], show: "He asked if I was ready.", why: "if + orden de afirmación." },
        { say: "They suggested taking the train.", a: ["they suggested taking the train"], show: "They suggested taking the train.", why: "suggested: /səˈdʒestɪd/." },
        { say: "She apologised for being late.", a: ["she (apologised|apologized) for being late"], show: "She apologised for being late.", why: "apologised: cuatro sílabas, acento en -pol-." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "She said me that she was busy.", wrong: [1], fix: "She told me that she was busy.", why: "say no lleva persona directa: told me o said (to me)." },
        { s: "He told to me the whole story.", wrong: [2], fix: "He told me the whole story.", why: "tell + persona, sin to." },
        { s: "She asked me where did I work.", wrong: [4], fix: "She asked me where I worked.", why: "Pregunta contada: sin did y con orden de afirmación." },
        { s: "He asked me what were we saying.", wrong: [4, 5], fix: "He asked me what we were saying.", why: "Orden de afirmación: we were." },
        { s: "My teacher suggested me to read more.", wrong: [3], fix: "My teacher suggested that I read more.", why: "suggest no admite persona + to." },
        { s: "They told us don't park there.", wrong: [3], fix: "They told us not to park there.", why: "Orden negativa: not to." },
        { s: "He denied to take the money.", wrong: [2], fix: "He denied taking the money.", why: "deny + -ing." },
        { s: "She insisted in paying for dinner.", wrong: [2], fix: "She insisted on paying for dinner.", why: "insist on, aunque en español sea «insistir en»." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "\"Don't forget to lock the door,\" she said to me.", key: "REMINDED", pre: "She", post: "the door.", a: ["reminded me to lock"], show: "reminded me to lock", why: "remind + persona + to." },
        { src: "\"I didn't break the printer,\" said Tom.", key: "DENIED", pre: "Tom", post: "the printer.", a: ["denied breaking", "denied having broken"], show: "denied breaking", why: "deny + -ing." },
        { src: "\"Let's go to the beach,\" said Ana.", key: "SUGGESTED", pre: "Ana", post: "to the beach.", a: ["suggested (going|that we (should )?go|we (should )?go)"], show: "suggested going", why: "Let's → suggest + -ing." },
        { src: "\"I'm sorry I shouted at you,\" he said.", key: "APOLOGISED", pre: "He", post: "at me.", a: ["(apologised|apologized) for (shouting|having shouted)"], show: "apologised for shouting", why: "apologise for + -ing." },
        { src: "\"Are you coming to the party?\" Jo asked me.", key: "WHETHER", pre: "Jo asked", post: "to the party.", a: ["(me )?whether i was coming", "(me )?whether i was going"], show: "me whether I was coming", why: "Sí o no → whether + orden de afirmación + retroceso." },
        { src: "\"You stole my idea!\" she said to him.", key: "ACCUSED", pre: "She", post: "her idea.", a: ["accused him of stealing", "accused him of having stolen"], show: "accused him of stealing", why: "accuse + persona + of + -ing." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿En cuál dio una orden?", o: ["She told me to call her.", "She told me she would call."], c: 0, why: "told me to = me ordenó; told me she would = me contó su plan." },
        { q: "¿En cuál se ofrece a hacerlo él?", o: ["He offered to drive.", "He suggested driving."], c: 0, why: "offer = ofrecerse; suggest driving puede incluir a todos." },
        { q: "¿En cuál el hablante duda de lo que dice la empresa?", o: ["The company claims its products are safe.", "The company has shown its products are safe."], c: 0, why: "claim marca distancia: lo dice, pero no está demostrado." },
        { q: "¿En cuál reconoce el error?", o: ["He admitted making a mistake.", "He denied making a mistake."], c: 0, why: "admit = reconocer; deny = negar." },
        { q: "¿En cuál te pidió que fueras?", o: ["She asked me to come.", "She asked me if I would come."], c: 0, why: "asked me to = petición; asked if I would = pregunta por tu intención." },
        { q: "¿En cuál sigue siendo verdad hoy?", o: ["He told me he works in Leeds.", "He told me he had worked in Leeds."], c: 0, why: "Sin retroceso: la situación continúa." }
      ] },

    { id: "formal", type: "mcq", icon: "🎓", label: "Opción múltiple", level: "C1", exam: "C1 Advanced · Use of English Part 1",
      title: "Verbos de registro formal",
      items: [
        { q: "The government ___ that mistakes had been made, but refused to resign.", o: ["acknowledged", "claimed", "denied", "accused"], c: 0, why: "Reconoce algo en su contra: acknowledge." },
        { q: "The firm ___ that its software is the fastest on the market, though no tests support this.", o: ["claims", "acknowledges", "admits", "concedes"], c: 0, why: "Afirmación sin pruebas: claim." },
        { q: "Despite the evidence, the defendant continued to ___ his innocence.", o: ["maintain", "deny", "accuse", "blame"], c: 0, why: "maintain one's innocence: seguir afirmándola." },
        { q: "The minister ___ the report as politically motivated.", o: ["dismissed", "refused", "denied", "rejected of"], c: 0, why: "dismiss sth as: descartarlo con desprecio." },
        { q: "Several experts ___ out that the figures were incomplete.", o: ["pointed", "stressed", "claimed", "argued"], c: 0, why: "point out es el único con out." },
        { q: "In her 2019 study, Lee ___ that bilingual children develop faster.", o: ["argues", "had argued", "argue", "was arguing"], c: 0, why: "En textos académicos, presente sin retroceso." }
      ] },

    { id: "pasiva", type: "typed", icon: "📰", label: "Transformación", level: "C1", exam: "C1 Advanced · Use of English Part 4",
      title: "It is said / he is said to",
      intro: "Completa con entre tres y seis palabras, incluida la palabra clave.",
      items: [
        { src: "People say the castle is haunted.", key: "SAID", pre: "The castle", post: "haunted.", a: ["is said to be"], show: "is said to be", why: "Sujeto + is said + to." },
        { src: "Police believe the suspect left the country last week.", key: "BELIEVED", pre: "The suspect", post: "the country last week.", a: ["is believed to have left"], show: "is believed to have left", why: "Acción anterior: to have + participio." },
        { src: "Everyone knows that he is a generous man.", key: "KNOWN", pre: "It", post: "a generous man.", a: ["is known that he is", "is known that he 's"], show: "is known that he is", why: "It is known that…" },
        { src: "Reports say the singer is recording a new album.", key: "REPORTED", pre: "The singer", post: "a new album.", a: ["is reported to be recording"], show: "is reported to be recording", why: "Acción en curso: to be + -ing." },
        { src: "It is thought that the fire started in the kitchen.", key: "THOUGHT", pre: "The fire", post: "in the kitchen.", a: ["is thought to have started"], show: "is thought to have started", why: "Pasado → infinitivo perfecto." }
      ] },

    { id: "modales", type: "mcq", icon: "🧭", label: "Elige", level: "C1",
      title: "Modales al contar",
      items: [
        { q: "\"Shall I carry your bag?\" → He ___ my bag.", o: ["offered to carry", "suggested me to carry", "said he shall carry", "told to carry"], c: 0, why: "shall de oferta → offer to." },
        { q: "\"You must wear a helmet.\" → The instructor said we ___ a helmet.", o: ["had to wear", "must have worn", "musted wear", "have to wore"], c: 0, why: "must de obligación → must o had to." },
        { q: "\"It must be a mistake.\" → She said it ___ a mistake.", o: ["must be", "had to be being", "musts be", "must to be"], c: 0, why: "must de deducción se queda." },
        { q: "\"You needn't come.\" → He said I ___ come.", o: ["didn't need to", "needn't to", "mustn't", "hadn't"], c: 0, why: "needn't → didn't need to / didn't have to." },
        { q: "\"You should rest.\" → The doctor said I ___ rest.", o: ["should", "should have", "shall", "would should"], c: 0, why: "should no cambia; también advised me to rest." },
        { q: "\"Shall we start?\" → She asked if we ___ start.", o: ["should", "shall have", "would should", "must to"], c: 0, why: "shall de sugerencia en pregunta → should." }
      ] },

    { id: "traduce", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2-C1", lenient: true,
      title: "Traducción con trampa",
      intro: "Traduce al inglés. Cuidado con los calcos del subjuntivo y de «me dijo».",
      items: [
        { src: "Me dijo que me sentara.", a: ["(she|he) told me to sit down", "(she|he) told me to sit", "(she|he) asked me to sit( down)?"], show: "She told me to sit down.", why: "tell + persona + to, no said me that I sit." },
        { src: "Me preguntó si estaba cansado.", a: ["(she|he) asked (me )?(if|whether) i was tired"], show: "She asked me if I was tired.", why: "asked if + orden de afirmación." },
        { src: "Me sugirió que leyera más.", a: ["(she|he) suggested (that )?i (should )?read more", "(she|he) suggested reading more"], show: "She suggested that I read more.", why: "Nunca suggested me to read." },
        { src: "Le pidió que no dijera nada.", a: ["(she|he) asked (him|her) not to say anything", "(she|he) asked (him|her) not to tell anyone", "(she|he) asked (him|her) to say nothing"], show: "She asked him not to say anything.", why: "asked + persona + not to." },
        { src: "Se dice que es el mejor restaurante de la ciudad.", a: ["it is said (that )?it is the best restaurant in (the|this) (city|town)", "it (is|'s) said to be the best restaurant in (the|this) (city|town)", "it 's said (that )?it is the best restaurant in (the|this) (city|town)"], show: "It's said to be the best restaurant in the city.", why: "Pasiva de decir con sujeto obligatorio." },
        { src: "Insistió en pagar la cena.", a: ["(she|he) insisted on paying (for )?(the )?dinner"], show: "He insisted on paying for dinner.", why: "insist on + -ing." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["She asked me what we had been saying."], why: "Pregunta contada: sujeto antes del auxiliar." },
        { a: ["He told us not to be late."], why: "tell + persona + not to." },
        { a: ["They accused him of lying to the police."], why: "accuse sb of + -ing." },
        { a: ["The painting is believed to be a fake."], why: "Pasiva de decir + to." },
        { a: ["She asked whether I had finished the report."], why: "whether + orden de afirmación + past perfect." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["She said me the truth.", "She told me the truth.", "She said it was true.", "She told me it was true."], c: 0, why: "tell the truth, y say no lleva persona directa." },
        { q: "¿Qué verbo NO admite persona + to + infinitivo?", o: ["suggest", "tell", "warn", "remind"], c: 0, why: "suggest + -ing / that." },
        { q: "¿Qué verbo NO va seguido de -ing?", o: ["refuse", "deny", "admit", "recommend"], c: 0, why: "refuse + to." },
        { q: "¿Cuál NO es correcta?", o: ["He asked where did I live.", "He asked where I lived.", "He asked if I lived there.", "He asked whether I lived there."], c: 0, why: "Sin inversión ni did." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "The neighbour's complaint",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "Last night my neighbour knocked on the door and {0} me that the music was too loud. She asked {1} I knew what time it was, and then she asked me {2} turn it down. I apologised {3} disturbing her and promised not to do it again. The next morning, however, she accused me {4} leaving rubbish on the stairs. I denied {5} anything of the sort, and she eventually admitted that it might have been someone else.",
      gaps: [
        { a: ["told"], show: "told" },
        { a: ["if|whether"], show: "if" },
        { a: ["to"], show: "to" },
        { a: ["for"], show: "for" },
        { a: ["of"], show: "of" },
        { a: ["doing"], show: "doing" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "She said me she was tired.", ok: false, fix: "She told me she was tired." },
        { s: "He told me to wait.", ok: true },
        { s: "She asked where did I live.", ok: false, fix: "She asked where I lived." },
        { s: "He asked if I was ready.", ok: true },
        { s: "They told us don't run.", ok: false, fix: "They told us not to run." },
        { s: "She suggested going home.", ok: true },
        { s: "He suggested me to go home.", ok: false, fix: "He suggested that I go home." },
        { s: "He denied stealing the car.", ok: true },
        { s: "She refused paying.", ok: false, fix: "She refused to pay." },
        { s: "They accused her of lying.", ok: true },
        { s: "He apologised for being late.", ok: true },
        { s: "She insisted in coming.", ok: false, fix: "She insisted on coming." },
        { s: "He told to me a secret.", ok: false, fix: "He told me a secret." },
        { s: "She asked me what we were saying.", ok: true },
        { s: "He asked me what were we saying.", ok: false, fix: "He asked me what we were saying." },
        { s: "The singer is said to be ill.", ok: true },
        { s: "Is said that he is rich.", ok: false, fix: "It is said that he is rich." },
        { s: "She blamed me for the mess.", ok: true },
        { s: "He offered helping me.", ok: false, fix: "He offered to help me." },
        { s: "She warned us not to swim there.", ok: true }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Verbo y preposición",
      intro: "Encuentra las parejas: cada verbo con lo que lleva detrás.",
      pairs: [
        ["accuse sb", "of"], ["blame sb", "for"], ["apologise", "for"], ["insist", "on"],
        ["refuse", "to"], ["deny", "+ -ing"], ["warn sb", "not to"], ["tell", "sb"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "El testigo",
      intro: "Presenciaste un pequeño accidente de bicicleta y ahora se lo cuentas a una agente de policía en Londres. Elige siempre la frase bien construida.",
      nodes: [
        { text: "La agente pregunta qué dijo el ciclista justo después del golpe. Él gritó: «I didn't see the car!». Dices:",
          o: [
            { t: "He said he hadn't seen the car.", ok: true, fb: "La agente lo anota: «Right. And the driver?»" },
            { t: "He said me he didn't saw the car.", fb: "Dos fallos: said me y didn't saw." },
            { t: "He told that he hasn't seen the car.", fb: "tell necesita persona, y conviene retroceder: hadn't seen." }
          ] },
        { text: "El conductor le preguntó al ciclista: «Are you hurt?». Lo cuentas:",
          o: [
            { t: "The driver asked him if he was hurt.", ok: true, fb: "«Good, so he checked on him.»" },
            { t: "The driver asked him was he hurt.", fb: "Se entiende en conversación, pero aquí necesitas if y orden de afirmación." },
            { t: "The driver asked him that if he is hurt.", fb: "Sobra that y falta el retroceso." }
          ] },
        { text: "Un peatón le gritó al conductor: «Don't move the car!». Dices:",
          o: [
            { t: "A man told the driver not to move the car.", ok: true, fb: "«That was sensible.»" },
            { t: "A man said the driver to not move the car.", fb: "say no lleva persona + to; y el orden es not to." },
            { t: "A man told the driver don't move the car.", fb: "En estilo indirecto, not to + infinitivo." }
          ] },
        { text: "El conductor reconoció que iba mirando el móvil. Lo resumes:",
          o: [
            { t: "He admitted looking at his phone.", ok: true, fb: "La agente levanta la vista: «Did he now?»" },
            { t: "He admitted to look at his phone.", fb: "admit + -ing (o admit to + -ing)." },
            { t: "He denied looking at his phone.", fb: "Eso es justo lo contrario: deny = negar." }
          ] },
        { text: "La agente te pregunta si puedes firmar la declaración mañana. Luego se lo cuentas a un amigo por la noche:",
          o: [
            { t: "She asked me whether I could sign the statement the next day.", ok: true, fb: "Perfecto: whether, could y the next day." },
            { t: "She asked me could I sign the statement tomorrow.", fb: "Orden de pregunta directa dentro del estilo indirecto." },
            { t: "She asked me to whether sign it tomorrow.", fb: "Estructura imposible: asked me to sign o asked whether I could sign." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 La agente te da las gracias: «Best witness statement I've had all week.»" },
        { max: 2, text: "🎉 Declaración tomada. Un par de dudas, pero todo claro." },
        { max: 99, text: "🚓 La agente te pide que vuelvas mañana a repetirla. Repasa la teoría." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Una conversación que te sorprendió",
      intro: "Cuenta en cinco o seis frases una conversación reciente (real o inventada) sin usar comillas.",
      checklist: [
        "He usado said sin persona y told con persona.",
        "He contado al menos una pregunta con orden de afirmación (asked if…, asked where I…).",
        "He contado una orden o petición con told / asked me (not) to.",
        "He usado al menos dos verbos introductorios distintos de say (suggest, admit, refuse, apologise for…).",
        "Reto C1: he incluido claim, acknowledge o una pasiva del tipo is said to."
      ],
      plan: [
        "Quién habló y dónde.",
        "Qué te preguntó y qué le respondiste.",
        "Qué te pidió o sugirió, y cómo acabó."
      ],
      words: [70, 110],
      model: "Last week my landlord called and said he needed to talk to me. He asked whether I was planning to stay another year and told me the rent would go up. I asked him why it was rising so much, and he admitted that he hadn't checked the market prices. In the end he apologised for the confusion and suggested meeting the following week. He claims the new price is fair, but I'm not convinced." },

    { id: "redacta-informe", type: "write", icon: "📑", label: "Redacción", level: "C1", exam: "C1 Advanced · Writing Part 2 (informe)",
      title: "Informe sobre una reunión de vecinos",
      genre: "Informe", words: [220, 260], minutes: 40,
      task: "Tu comunidad de vecinos celebró una reunión sobre la reforma del patio. Escribe un informe para el administrador: qué propuso cada parte, qué se acordó y qué recomiendas.",
      plan: [
        "Introducción: objetivo del informe y fecha de la reunión.",
        "Propuestas: quién sugirió qué (suggest, propose, argue, point out).",
        "Desacuerdos: quién se negó, quién reconoció un problema (refuse, acknowledge, deny).",
        "Recomendación final con recommend + -ing / that."
      ],
      useful: ["Several residents pointed out that…", "The treasurer acknowledged that…", "It was agreed that…", "Some owners refused to…", "I would recommend that the committee…"],
      checklist: [
        "Al menos cinco verbos introductorios distintos, con su patrón correcto.",
        "Retroceso de tiempos coherente (said that the budget was…).",
        "Ningún suggest / recommend + persona + to.",
        "Registro formal: sin contracciones, con encabezados."
      ],
      model: "Introduction\nThe purpose of this report is to summarise the residents' meeting held on 4 March regarding the renovation of the courtyard.\n\nProposals\nThe president suggested replacing the old paving with permeable tiles, arguing that this would reduce flooding. Several residents pointed out that the current drains were blocked and claimed that cleaning them would be enough. The treasurer acknowledged that the budget had been underestimated and admitted that a second quote had not been requested.\n\nDisagreements\nTwo owners refused to contribute to any work that included new lighting, insisting on keeping costs to a minimum. Others accused the committee of delaying the decision for over a year, although the president denied that this had been intentional.\n\nAgreements\nIt was agreed that the drains would be inspected before the end of the month and that a second quote would be obtained.\n\nRecommendation\nI would recommend that the committee postpone the paving until the inspection has been completed. I would also suggest circulating both quotes to all residents in advance, so that the next meeting can reach a final decision.",
      next: "reescribe el informe como un correo informal a un vecino que no pudo asistir." }
  ],

  // Recorrido de la unidad: cada etapa enlaza su teoría con su práctica.
  path: [
    { title: "say y tell", level: "B2", desc: "¿Hay persona detrás?", steps: [{ ex: "descubre", pre: true }, { t: "saytell" }, { ex: "saytell" }] },
    { title: "Retroceso de tiempos", level: "B2", desc: "am → was, will → would; y cuándo no hace falta", steps: [{ t: "backshift" }, { ex: "backshift" }, { ex: "opcional" }, { t: "marcadores" }, { ex: "marcadores" }] },
    { title: "Preguntas contadas", level: "B2", desc: "asked if / whether y orden de afirmación", steps: [{ t: "preguntas" }, { ex: "preguntas" }] },
    { title: "Órdenes y peticiones", level: "B2", desc: "told me to, asked me not to", steps: [{ t: "ordenes" }, { ex: "ordenes" }] },
    { title: "Verbos introductorios", level: "B2", desc: "suggest, deny, refuse, accuse of, insist on…", steps: [{ t: "verbos" }, { ex: "verbos-mcq" }, { ex: "verbos-typed" }] },
    { title: "Pronunciación", level: "B2", desc: "said, says, that débil y acento final", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "kwt-b2" }, { ex: "gemelas" }] },
    { title: "Registro formal", level: "C1", desc: "claim, assert, acknowledge", steps: [{ t: "formal" }, { ex: "formal" }] },
    { title: "Pasiva y modales", level: "C1", desc: "is said to, it is believed that; must, shall", steps: [{ t: "pasiva" }, { ex: "pasiva" }, { t: "modales" }, { ex: "modales" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "traduce" }, { ex: "ordena" }, { ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }, { ex: "redacta-informe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "testigo", icon: "🚓", title: "El testigo", desc: "Cinco decisiones para contar un accidente a la policía sin calcos.",
      steps: [{ ex: "historia" }] },
    { id: "actas", icon: "🗂️", title: "El secretario de actas", desc: "Te toca redactar el acta de una reunión agitada a partir de tus notas.",
      steps: [
        { say: "Eres el <b>secretario de actas</b>. Primero, aclárate con say y tell." },
        { ex: "saytell" },
        { say: "Tus notas están llenas de preguntas que hiciste en la reunión. Pásalas a estilo indirecto." },
        { ex: "preguntas" },
        { say: "Ahora resume cada intervención con el verbo adecuado." },
        { ex: "verbos-typed" },
        { say: "Repaso final antes de enviarla: caza los errores del borrador." },
        { ex: "detective" },
        { say: "Acta aprobada por unanimidad. Nadie te acusa de nada." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "cloze" }, { ex: "kwt-b2" }, { ex: "pasiva" }] }
});
