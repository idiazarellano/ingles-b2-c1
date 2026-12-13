/* Unidad: Emphasis: cleft sentences & inversion (C1 con calentamiento B2).
   Fuentes del temario: Advanced Grammar in Use (3.ª ed.) unidades 99-100;
   Destination C1 & C2 (unidades de énfasis e inversión). Todos los ejercicios son originales.
   Relacionadas: la inversión condicional (Had I known, Should you…) está en «Conditionals & wishes»;
   el It was X that… básico está en la unidad de sujeto (teoría «cleft»). */
(window.UNITS = window.UNITS || []).push({
  id: "emphasis",
  title: "Emphasis: cleft sentences & inversion",
  subtitle: "It was… that, What I need is…, Never have I…",
  block: "Oración",
  icon: "✨",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    rarely: "ˈreəli", seldom: "ˈseldəm", scarcely: "ˈskeəsli", hardly: "ˈhɑːdli", whatsoever: "ˌwɒtsəʊˈevə",
    circumstances: "ˈsɜːkəmstænsɪz", sooner: "ˈsuːnə", although: "ɔːlˈðəʊ", thorough: "ˈθʌrə",
    determined: "dɪˈtɜːmɪnd", realise: "ˈriːəlaɪz", ought: "ɔːt", whom: "huːm"
  },

  theory: [
    { id: "dofuerte", level: "B2", title: "do / does / did para insistir", html: `
      <p>Para insistir en que algo es verdad (o para contradecir a alguien), en afirmativa se añade <b>do / does / did</b> y el verbo va en infinitivo. Al hablar, el auxiliar se acentúa con fuerza.</p>
      <ul>
        <li><span class="en">I <b>did</b> lock the door, I promise.</span> = «que sí que cerré la puerta»</li>
        <li><span class="en">She <b>does</b> know a lot about wine.</span> = «la verdad es que sabe mucho»</li>
        <li><span class="en"><b>Do</b> sit down.</span> = invitación cálida, algo formal.</li>
      </ul>
      <p>Cuidado: tras <i>did</i>, infinitivo. <s>I did locked</s>. Con <i>be</i> y con otros auxiliares no se usa <i>do</i>: se acentúa el propio auxiliar (<span class="en">I <b>AM</b> listening. / I <b>HAVE</b> finished.</span>).</p>
      <p>En español esto se hace con «sí que», «que sí» o «de verdad». No digas <s>I yes locked it</s>.</p>` },
    { id: "whcleft", level: "B2", title: "What I need is…: la frase partida con what", html: `
      <p>Para presentar primero el tema y dejar lo importante al final, se parte la frase con <b>What … is/was</b>:</p>
      <ul>
        <li><span class="en">I need a holiday.</span> → <span class="en"><b>What I need is</b> a holiday.</span></li>
        <li><span class="en">I love the silence.</span> → <span class="en"><b>What I love about it is</b> the silence.</span></li>
        <li>Con acciones, se usa <i>do</i>: <span class="en"><b>What we did was (to) call</b> the police.</span> / <span class="en"><b>What happened was (that)</b> the train broke down.</span></li>
      </ul>
      <p>Variantes muy útiles: <span class="en"><b>All I want is</b> some sleep.</span> (= lo único que quiero), <span class="en"><b>The thing that</b> annoys me <b>is</b>…</span>, <span class="en"><b>The reason why</b> I left <b>was</b>…</span>, <span class="en"><b>The place where</b> we met <b>was</b>…</span></p>
      <p>La trampa española es «lo que necesito es…» → <s>The what I need</s> o <s>That I need is</s>. En inglés «lo que» es simplemente <b>what</b>. Y el verbo es singular aunque lo que sigue sea plural: <span class="en">What we need <b>is</b> more volunteers.</span></p>` },
    { id: "itcleft", level: "B2", title: "It was X who/that…: repaso y ampliación", html: `
      <p>La base (<span class="en">It was Ana who called</span>) ya la viste en la unidad de sujeto. Aquí solo añadimos dos ideas:</p>
      <ul>
        <li>Para contrastar: <span class="en"><b>It wasn't</b> the price <b>that</b> put me off, <b>it was</b> the colour.</span></li>
        <li><b>Not until</b>: <span class="en"><b>It wasn't until</b> I moved abroad <b>that</b> I understood my parents.</span> = «hasta que no me mudé, no entendí…». Ojo al calco: en inglés no hay segunda negación (<s>that I didn't understand</s>).</li>
      </ul>
      <p>Con lugares y momentos se usa <b>that</b>, no <i>where/when</i>: <span class="en">It was in Porto <b>that</b> we met.</span></p>` },
    { id: "intensificadores", level: "B2", title: "at all, whatsoever, the very", html: `
      <ul>
        <li><b>at all</b> refuerza negativas y preguntas: <span class="en">I didn't sleep <b>at all</b>. / Do you know him <b>at all</b>?</span> Va al final, no en medio: <s>I didn't at all sleep</s>.</li>
        <li><b>whatsoever</b> (más fuerte, tras <i>no/any</i> + sustantivo): <span class="en">I have <b>no</b> idea <b>whatsoever</b>.</span></li>
        <li><b>the very</b> + sustantivo = «justo, precisamente, el mismísimo»: <span class="en">That's <b>the very</b> book I was looking for. / At <b>the very</b> end…</span></li>
        <li><b>by far / easily</b> con superlativos: <span class="en">It's <b>by far</b> the best option.</span></li>
        <li><b>on earth / ever</b> en preguntas: <span class="en">What <b>on earth</b> are you doing? / Why <b>ever</b> did you say that?</span></li>
      </ul>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena el énfasis", html: `
      <p>En inglés el énfasis es sobre todo <b>acento</b>: la palabra importante suena más fuerte, más larga y más aguda. Pulsa 🔊 y fíjate en la palabra en negrita.</p>
      <table class="grid">
        <tr><th>Frase</th><th>Qué se acentúa</th><th>Fíjate</th></tr>
        <tr><td><span class="en">I <b>did</b> call you!</span> <button class="spk" data-say="I did call you!">🔊</button></td><td><i>did</i> /dɪd/</td><td>Normalmente <i>did</i> es casi inaudible; aquí es lo más fuerte de la frase.</td></tr>
        <tr><td><span class="en">What I need is a <b>break</b>.</span> <button class="spk" data-say="What I need is a break.">🔊</button></td><td>el final</td><td><i>What I need is</i> va rápido y en tono bajo; la información nueva sube.</td></tr>
        <tr><td><span class="en">It was <b>Ana</b> who told me.</span> <button class="spk" data-say="It was Ana who told me.">🔊</button></td><td>el foco</td><td><i>was</i> débil, /wəz/; el nombre se lleva el acento.</td></tr>
        <tr><td><span class="en"><b>Never</b> have I seen such a mess.</span> <button class="spk" data-say="Never have I seen such a mess.">🔊</button></td><td><i>never</i></td><td>Tras el adverbio hay una mínima pausa; <i>have</i> se reduce a /əv/.</td></tr>
        <tr><td><span class="en">I have no idea <b>whatsoever</b>.</span> <button class="spk" data-say="I have no idea whatsoever.">🔊</button></td><td>/ˌwɒtsəʊˈevə/</td><td>El acento principal cae en <i>-ev-</i>.</td></tr>
      </table>
      <p>Compara: <span class="en">I locked the door.</span> <button class="spk" data-say="I locked the door.">🔊</button> / <span class="en">I did lock the door.</span> <button class="spk" data-say="I did lock the door.">🔊</button></p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "inversion", level: "C1", title: "Inversión tras adverbios negativos", html: `
      <p>En registro formal o literario, si la frase empieza por una expresión negativa o restrictiva, se invierte <b>como en una pregunta</b>: auxiliar + sujeto + verbo.</p>
      <table class="grid">
        <tr><th>Expresión</th><th>Ejemplo</th></tr>
        <tr><td>Never / Rarely / Seldom</td><td><span class="en"><b>Never have I</b> seen such a mess.</span></td></tr>
        <tr><td>Under no circumstances / On no account / In no way</td><td><span class="en"><b>Under no circumstances should you</b> open this door.</span></td></tr>
        <tr><td>Little</td><td><span class="en"><b>Little did I know</b> that she was listening.</span></td></tr>
        <tr><td>Not once / Not a word</td><td><span class="en"><b>Not once did he</b> thank us.</span></td></tr>
        <tr><td>Nowhere</td><td><span class="en"><b>Nowhere else will you</b> find such good bread.</span></td></tr>
      </table>
      <p>Si no hay auxiliar, se añade <b>do/does/did</b>: <span class="en">Little <b>did</b> I know</span>, no <s>Little I knew</s> ni <s>Little knew I</s>. Es el mismo mecanismo que ya practicas en las preguntas: si te cuesta, piensa primero en la pregunta (<span class="en">did I know?</span>) y pon delante el adverbio.</p>
      <p>La inversión condicional (<span class="en">Had I known, Should you need…</span>) se trabaja en «Conditionals & wishes».</p>` },
    { id: "tiempo", level: "C1", title: "No sooner… than, Hardly… when, Not only… but also", html: `
      <p class="muted"><span class="en">No sooner</span> y <span class="en">Hardly</span> ya salieron en «Narrative tenses» (capítulo 3) para contar historias. Aquí se repasan y se suman las que no son narrativas: <span class="en">Not only, Only when, Not until</span>.</p>
      <ul>
        <li><span class="en"><b>No sooner had</b> we sat down <b>than</b> the phone rang.</span> (than, no <s>when</s>)</li>
        <li><span class="en"><b>Hardly / Scarcely had</b> I arrived <b>when</b> it started to rain.</span> (when, no <s>than</s>)</li>
        <li><span class="en"><b>Not only did</b> she win, <b>but</b> she <b>also</b> broke the record.</span> La inversión va solo en la primera parte.</li>
        <li><span class="en"><b>Only then did</b> I realise. / <b>Only when</b> I got home <b>did</b> I notice.</span> Con <i>only when / only after / not until</i>, se invierte la <b>segunda</b> oración.</li>
        <li><span class="en"><b>Not until</b> the results came out <b>did</b> we relax.</span> = It wasn't until… that we relaxed.</li>
      </ul>
      <p>Con <i>no sooner / hardly / scarcely</i> lo normal es past perfect en la primera parte y past simple en la segunda.</p>` },
    { id: "sosuch", level: "C1", title: "So… that / Such… that invertidos", html: `
      <ul>
        <li><b>So</b> + adjetivo + <b>be</b> + sujeto: <span class="en"><b>So tired was she</b> that she fell asleep at the table.</span></li>
        <li><b>So</b> + adverbio + auxiliar + sujeto: <span class="en"><b>So quickly did he</b> leave that nobody saw him.</span></li>
        <li><b>Such</b> + be + sustantivo: <span class="en"><b>Such was</b> the noise <b>that</b> we couldn't hear ourselves think.</span></li>
      </ul>
      <p>Con <i>such</i> el verbo concuerda con lo que sigue: <span class="en">Such <b>were</b> the delays that…</span></p>` },
    { id: "fronting", level: "C1", title: "Fronting: adelantar un elemento", html: `
      <ul>
        <li>Adelantar el objeto para contrastar (sin inversión): <span class="en"><b>Some of it</b> I understood; <b>the rest</b> I didn't.</span></li>
        <li>Lugar + verbo de movimiento o posición, con inversión de sujeto nominal: <span class="en"><b>Into the room walked</b> the inspector. / <b>At the top of the hill stands</b> an old chapel.</span> Si el sujeto es un pronombre, no se invierte: <span class="en">Into the room <b>he walked</b>.</span></li>
        <li>Concesión con <b>as / though</b>: <span class="en"><b>Tired as she was</b>, she kept going.</span> = Although she was tired… (<i>As tired as she was</i> se oye, sobre todo en EE. UU., pero en un examen usa la forma sin as inicial).</li>
      </ul>
      <p>Úsalo con moderación: en conversación suena literario. En un ensayo C1, una o dos inversiones bien puestas bastan.</p>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["I locked the door.", "I did lock the door!"],
          q: "¿Qué añade did en la segunda frase?",
          o: ["Insistencia: «que sí que la cerré»", "Que la acción es pasada", "Una pregunta"], c: 0,
          why: "La frase ya es pasada sin did. Did + infinitivo sirve para insistir o contradecir." },
        { ex: ["I need a holiday.", "What I need is a holiday."],
          q: "¿Dónde queda la información más importante en la segunda?",
          o: ["Al final, tras is", "Al principio", "En medio"], c: 0,
          why: "What I need is… crea expectación y deja lo nuevo al final." },
        { ex: ["I have never seen such a mess.", "Never have I seen such a mess."],
          q: "Cuando never va al principio, ¿qué pasa con have y I?",
          o: ["Se invierten, como en una pregunta", "No cambia nada", "Desaparece have"], c: 0,
          why: "Adverbio negativo al principio → orden de pregunta: Never have I…" }
      ] },

    { id: "do-enfatico", type: "typed", icon: "💪", label: "Completa", level: "B2",
      title: "Insiste con do, does o did",
      intro: "Escribe el auxiliar y el verbo (dos palabras).",
      items: [
        { pre: "«You never call me.» «That's not true! I", hint: "call", post: "you last week!»", a: ["did call"], show: "did call", why: "Pasado enfático: did + infinitivo." },
        { pre: "He looks serious, but he", hint: "have", post: "a good sense of humour.", a: ["does have"], show: "does have", why: "Presente, tercera persona: does + infinitivo." },
        { pre: "I", hint: "like", post: "your new haircut. Honestly!", a: ["do like"], show: "do like", why: "Presente, primera persona: do + infinitivo." },
        { pre: "Thanks for the advice. It", hint: "help", post: "a lot in the interview.", a: ["did help"], show: "did help", why: "did help, no did helped." },
        { pre: "We didn't win, but we", hint: "score", post: "two goals.", a: ["did score"], show: "did score", why: "Contraste: no ganamos, pero sí marcamos." }
      ] },

    { id: "wh-mcq", type: "mcq", icon: "🎯", label: "Elige", level: "B2",
      title: "What…, All…, The thing that…",
      items: [
        { q: "___ I need right now is a strong coffee.", o: ["What", "That", "Which", "The what"], c: 0, why: "«Lo que» = what." },
        { q: "What we need ___ a bigger budget.", o: ["is", "are", "be", "it is"], c: 0, why: "La cláusula con what funciona como sujeto singular: is. (Con un plural detrás, What we need are more volunteers también se oye.)" },
        { q: "___ I want is a quiet weekend. Nothing else.", o: ["All", "Everything", "Only", "Just"], c: 0, why: "All I want is… = lo único que quiero." },
        { q: "What happened ___ the printer caught fire.", o: ["was that", "was what", "it was", "is that it"], c: 0, why: "What happened was (that) + oración." },
        { q: "What she did was ___ the manager.", o: ["call", "called", "calling it", "she called"], c: 0, why: "What X did was (to) + infinitivo." },
        { q: "The ___ why I left was the long hours.", o: ["reason", "cause", "motive", "thing"], c: 0, why: "The reason why… was…" },
        { q: "The thing ___ annoys me most is the noise.", o: ["that", "what", "who", "it"], c: 0, why: "Tras un sustantivo (the thing), that o which; nunca what." }
      ] },

    { id: "wh-typed", type: "typed", icon: "✂️", label: "Reescribe", level: "B2",
      title: "Pon lo importante al final",
      intro: "Completa la frase partida a partir de la original.",
      items: [
        { src: "I really miss the food.", pre: "What I really", post: "the food.", a: ["miss is"], show: "miss is", why: "What I miss is + foco." },
        { src: "We need more time.", pre: "What", post: "more time.", a: ["we need is"], show: "we need is", why: "What + sujeto + verbo + is." },
        { src: "I only want to sleep.", pre: "All", post: "to sleep.", a: ["i want (to do )?is"], show: "I want is", why: "All I want is (to) sleep." },
        { src: "He forgot the keys, so he called a locksmith.", pre: "He forgot the keys, so what", post: "call a locksmith.", a: ["he did was( to)?"], show: "he did was", why: "Acción: what he did was (to) + infinitivo." },
        { src: "Her patience surprised me.", pre: "What", post: "her patience.", a: ["surprised me was"], show: "surprised me was", why: "Aquí what es el sujeto: What surprised me was…" }
      ] },

    { id: "it-cleft", type: "typed", icon: "🔦", label: "Enfatiza", level: "B2",
      title: "It wasn't… that / It wasn't until…",
      intro: "Repaso rápido. La base de It was X that… está en la unidad de sujeto.",
      items: [
        { src: "The colour put me off, not the price.", pre: "It wasn't the price that put me off,", post: "the colour.", a: ["it was"], show: "it was", why: "Contraste: It wasn't X…, it was Y." },
        { src: "I only understood my parents when I moved abroad.", pre: "It wasn't until I moved abroad", post: "my parents.", a: ["that i understood"], show: "that I understood", why: "Sin segunda negación: that I understood, no that I didn't understand." },
        { src: "Ana told me, not Luis.", pre: "It was Ana", post: "me, not Luis.", a: ["(who|that) told"], show: "who told", why: "Persona: who o that." },
        { src: "We met in Porto.", pre: "It was in Porto", post: "met.", a: ["that we"], show: "that we", why: "Con lugares, that (no where)." }
      ] },

    { id: "intensifica", type: "mcq", icon: "🔊", label: "Elige", level: "B2",
      title: "at all, whatsoever, the very, on earth",
      items: [
        { q: "I didn't enjoy the film ___ .", o: ["at all", "whatsoever at all", "nothing", "at any"], c: 0, why: "at all al final de una negativa." },
        { q: "There is no evidence ___ that he was there.", o: ["whatsoever", "at all of", "very", "by far"], c: 0, why: "no + sustantivo + whatsoever." },
        { q: "That's ___ dress I wore at my graduation!", o: ["the very", "the so", "very the", "the such"], c: 0, why: "the very = el mismísimo." },
        { q: "What ___ were you thinking?", o: ["on earth", "at all", "the very", "whatsoever"], c: 0, why: "What on earth…? expresa sorpresa o enfado." },
        { q: "It's ___ the cheapest flight.", o: ["by far", "very", "too much", "at all"], c: 0, why: "by far + superlativo." },
        { q: "Do you remember him ___ ?", o: ["at all", "whatsoever", "the very", "by far"], c: 0, why: "at all también en preguntas: ¿te acuerdas aunque sea un poco?" }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "I did tell you.", o: ["I did tell you.", "I told you.", "I'd tell you."], c: 0, why: "did acentuado: insistencia." },
        { say: "What I need is a break.", o: ["What I need is a break.", "What I needed was a break.", "What I need's a break now."], c: 0, why: "Presente: need is." },
        { say: "Never have I seen such a mess.", o: ["Never have I seen such a mess.", "I've never seen such a mess.", "Never had I seen such a mess."], c: 0, why: "have reducido /əv/ tras never." },
        { say: "Little did we know.", o: ["Little did we know.", "Little we knew.", "We didn't know a little."], c: 0, why: "Little did + sujeto + know." },
        { say: "It was Ana who told me.", o: ["It was Ana who told me.", "It's Ana who tells me.", "It was Ana who'd told me."], c: 0, why: "was débil /wəz/." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa.",
      items: [
        { say: "She does know a lot about wine.", a: ["she does know a lot about wine"], show: "She does know a lot about wine.", why: "does + know: énfasis." },
        { say: "All I want is some sleep.", a: ["all i want is (some|a bit of) sleep"], show: "All I want is some sleep.", why: "All I want is…" },
        { say: "Not once did he thank us.", a: ["not once did he thank us"], show: "Not once did he thank us.", why: "Not once + did + sujeto + infinitivo." },
        { say: "I have no idea whatsoever.", a: ["i have no idea whatsoever", "i 've no idea whatsoever"], show: "I have no idea whatsoever.", why: "whatsoever tras no + sustantivo." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "I did locked the door, I promise.", wrong: [2], fix: "I did lock the door, I promise.", why: "Tras did, infinitivo." },
        { s: "That I need is a long holiday.", wrong: [0], fix: "What I need is a long holiday.", why: "«Lo que» = what." },
        { s: "What we need are more time.", wrong: [3], fix: "What we need is more time.", why: "Verbo en singular." },
        { s: "The thing what annoys me is the noise.", wrong: [2], fix: "The thing that annoys me is the noise.", why: "Tras sustantivo, that." },
        { s: "It wasn't until I left that I didn't miss home.", wrong: [7], fix: "It wasn't until I left that I missed home.", why: "Calco de «hasta que no me fui, no eché de menos»: una sola negación." },
        { s: "I didn't at all sleep last night.", wrong: [2, 3], fix: "I didn't sleep at all last night.", why: "at all va tras el verbo y su complemento." }
      ] },

    { id: "empareja", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Une cada comienzo con su final",
      intro: "Toca una mitad de la izquierda y luego su pareja.",
      pairs: [
        ["What I love about Lisbon", "is the light."],
        ["All she wanted", "was a quiet life."],
        ["It wasn't until midnight", "that they arrived."],
        ["The reason why I left", "was the commute."],
        ["What happened was", "that the bus broke down."],
        ["It was my sister", "who found the keys."]
      ] },

    { id: "traduce", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "Traducción con trampa",
      intro: "Traduce al inglés usando una estructura enfática.",
      items: [
        { src: "Lo que necesito es dormir.", a: ["what i need is( to)? (sleep|some sleep|to get some sleep)"], show: "What I need is (to) sleep.", why: "«Lo que» → what; nada de the what." },
        { src: "¡Que sí que te llamé!", a: ["i did (call|phone|ring) you"], show: "I did call you!", why: "«Que sí» → did + infinitivo." },
        { src: "Hasta que no lo vi, no me lo creí.", a: ["it was not until i saw it that i believed it", "not until i saw it did i believe it", "i did not believe it until i saw it"], show: "It wasn't until I saw it that I believed it.", why: "Una sola negación en inglés." },
        { src: "No tengo ni idea.", a: ["i (have|'ve) no idea( whatsoever| at all)?", "i (do not have|have not got) (any|a) (idea|clue)( whatsoever| at all)?", "i have not the (faintest|slightest) idea"], show: "I have no idea whatsoever.", why: "no idea (whatsoever)." },
        { src: "Fue Marta quien lo arregló.", a: ["it was marta (who|that) (fixed|repaired|sorted out|solved) it"], show: "It was Marta who fixed it.", why: "No olvides it: It was Marta who…" },
        { src: "Lo único que quiero es un café.", a: ["all i want is a coffee", "the only thing (that )?i want is a coffee"], show: "All I want is a coffee.", why: "All I want is…" }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "I only want a bit of peace.", key: "ALL", pre: "", post: "a bit of peace.", a: ["all i want is"], show: "All I want is", why: "only want → All I want is." },
        { src: "Her accent surprised me most.", key: "WHAT", pre: "", post: "her accent.", a: ["what surprised me (most|the most) was"], show: "What surprised me most was", why: "Cláusula con what como sujeto." },
        { src: "I really didn't understand anything.", key: "ALL", pre: "I didn't", post: ".", a: ["understand anything at all"], show: "understand anything at all", why: "at all al final." },
        { src: "I only realised the truth yesterday.", key: "UNTIL", pre: "It", post: "that I realised the truth.", a: ["was not until yesterday"], show: "wasn't until yesterday", why: "It wasn't until… that…" },
        { src: "Tom broke the window, not me.", key: "WHO", pre: "It", post: "the window, not me.", a: ["was tom (who|that) broke"], show: "was Tom who broke", why: "It was + persona + who." }
      ] },

    { id: "redacta-b2", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2",
      title: "Lo que de verdad importa",
      genre: "Párrafo de opinión", words: [70, 110], minutes: 15,
      task: "Escribe un párrafo sobre lo que más valoras de la ciudad donde vives (o de un lugar que conozcas bien) y lo que menos te gusta.",
      plan: [
        "Una frase con What I love about… is…",
        "Una frase con The thing that annoys me is…",
        "Un contraste: It isn't X that…, it's Y.",
        "Cierre con All I want / What we need is…"
      ],
      useful: ["What I love about it is…", "The thing that bothers me most is…", "It isn't the weather that…, it's…", "I do miss…", "All we need is…"],
      checklist: [
        "Hay al menos dos frases con what o all.",
        "El verbo tras la cláusula con what va en singular.",
        "He usado do/does/did enfático una vez, con infinitivo detrás.",
        "Ningún «the what» ni «that I need is»."
      ],
      model: "What I love about my city is the light in the late afternoon. The thing that annoys me most, though, is the traffic in the centre. It isn't the noise that bothers me, it's the fact that walking anywhere feels dangerous. I do enjoy living here, and I wouldn't move, but what we really need is more pedestrian streets. All I want is to cross the road without running.",
      next: "reescribe el párrafo en tono más formal, con una inversión (Rarely…, Not only…)." },

    { id: "inversion-mcq", type: "mcq", icon: "🔄", label: "Opción múltiple", level: "C1",
      title: "¿Qué orden va después?",
      items: [
        { q: "Never ___ such a beautiful sunset.", o: ["have I seen", "I have seen", "I saw", "seen I have"], c: 0, why: "Never + auxiliar + sujeto." },
        { q: "Little ___ that the house was haunted.", o: ["did they know", "they knew", "knew they", "they did know"], c: 0, why: "Sin auxiliar previo, se añade did." },
        { q: "Under no circumstances ___ leave the building.", o: ["should you", "you should", "you must", "you"], c: 0, why: "Under no circumstances + auxiliar + sujeto." },
        { q: "Rarely ___ such dedication in a student.", o: ["does one see", "one sees", "one does see", "sees one"], c: 0, why: "Presente: does + sujeto + infinitivo." },
        { q: "Not once ___ to apologise.", o: ["did she offer", "she offered", "she did offer", "offered she"], c: 0, why: "Not once + did." },
        { q: "Only when I got home ___ my wallet was missing.", o: ["did I notice", "I noticed", "I did notice", "noticed I"], c: 0, why: "Con only when, se invierte la segunda oración." },
        { q: "Nowhere else ___ such fresh fish.", o: ["will you find", "you will find", "you find", "find you"], c: 0, why: "Nowhere + auxiliar + sujeto." }
      ] },

    { id: "inversion-typed", type: "typed", icon: "🔄", label: "Reescribe", level: "C1",
      title: "Empieza por la expresión negativa",
      intro: "Escribe lo que falta entre el comienzo y el final dados.",
      items: [
        { src: "I have never been so embarrassed.", pre: "Never", post: "so embarrassed.", a: ["have i been"], show: "have I been", why: "have + I + participio." },
        { src: "We didn't realise how serious it was.", pre: "Little", post: "how serious it was.", a: ["did we realise|did we realize"], show: "did we realise", why: "Little did we + infinitivo." },
        { src: "You must not touch this switch under any circumstances.", pre: "Under no circumstances", post: "this switch.", a: ["(must|should) you touch"], show: "must you touch", why: "must/should + you + infinitivo." },
        { src: "He seldom speaks in meetings.", pre: "Seldom", post: "in meetings.", a: ["does he speak"], show: "does he speak", why: "Presente sin auxiliar: does." },
        { src: "I didn't understand until she explained it.", pre: "Only when she explained it", post: ".", a: ["did i understand( it)?"], show: "did I understand", why: "Only when…, + did I…" },
        { src: "He didn't say a word all evening.", pre: "Not a word", post: "all evening.", a: ["did he say"], show: "did he say", why: "Not a word + did + sujeto." }
      ] },

    { id: "nosooner", type: "mcq", icon: "⏩", label: "Elige", level: "C1",
      title: "No sooner, Hardly, Not only, Not until",
      items: [
        { q: "No sooner had we arrived ___ it started to rain.", o: ["than", "when", "that", "then"], c: 0, why: "No sooner… than." },
        { q: "Hardly had I closed my eyes ___ the alarm went off.", o: ["when", "than", "that", "so"], c: 0, why: "Hardly / Scarcely… when." },
        { q: "Not only ___ late, but he also forgot the tickets.", o: ["was he", "he was", "he did", "did he was"], c: 0, why: "Con be: Not only was he…" },
        { q: "Not until the end of the film ___ who the killer was.", o: ["did I realise", "I realised", "I did realise", "realised I"], c: 0, why: "Not until + tiempo + did + sujeto." },
        { q: "Scarcely ___ the house when the phone rang.", o: ["had she left", "she had left", "did she leave", "she left"], c: 0, why: "Scarcely + had + sujeto + participio." },
        { q: "Not only does it save money, ___ it also reduces waste.", o: ["but", "and", "so", "than"], c: 0, why: "Not only… but (also)." }
      ] },

    { id: "notonly", type: "typed", icon: "➕", label: "Reescribe", level: "C1",
      title: "Dos ideas, una inversión",
      intro: "Completa la frase invertida.",
      items: [
        { src: "She speaks Russian and she also speaks Arabic.", pre: "Not only", post: "Russian, but she also speaks Arabic.", a: ["does she speak"], show: "does she speak", why: "Not only + does + sujeto + infinitivo." },
        { src: "As soon as I sat down, the waiter brought the bill.", pre: "No sooner", post: "down than the waiter brought the bill.", a: ["had i sat"], show: "had I sat", why: "No sooner had + sujeto + participio." },
        { src: "We had only just started when the power went off.", pre: "Hardly", post: "when the power went off.", a: ["had we (started|begun)"], show: "had we started", why: "Hardly had + sujeto + participio." },
        { src: "I didn't feel safe until the plane landed.", pre: "Not until the plane landed", post: "safe.", a: ["did i feel"], show: "did I feel", why: "Not until…, + did I…" },
        { src: "The hotel was expensive and it was also dirty.", pre: "Not only", post: "expensive, but it was also dirty.", a: ["was the hotel|was it"], show: "was the hotel", why: "Con be no hace falta did: Not only was the hotel…" }
      ] },

    { id: "sosuch", type: "typed", icon: "🌊", label: "Reescribe", level: "C1",
      title: "So tired was she…",
      intro: "Escribe lo que falta para la versión invertida.",
      items: [
        { src: "She was so tired that she fell asleep at the table.", pre: "So", post: "that she fell asleep at the table.", a: ["tired was she"], show: "tired was she", why: "So + adjetivo + be + sujeto." },
        { src: "The noise was so loud that we left.", pre: "Such", post: "that we left.", a: ["was the noise"], show: "was the noise", why: "Such + be + sujeto." },
        { src: "He left so quickly that nobody saw him.", pre: "So quickly", post: "that nobody saw him.", a: ["did he leave"], show: "did he leave", why: "So + adverbio + did + sujeto." },
        { src: "There were so many delays that the event was cancelled.", pre: "Such", post: "that the event was cancelled.", a: ["were the delays"], show: "were the delays", why: "Such + were (plural) + sujeto." }
      ] },

    { id: "fronting", type: "mcq", icon: "⬅️", label: "Elige", level: "C1",
      title: "Fronting y concesiones con as",
      items: [
        { q: "Into the room ___ .", o: ["walked the inspector", "the inspector did walk", "did walk the inspector", "walks did the inspector"], c: 0, why: "Lugar + verbo de movimiento + sujeto nominal." },
        { q: "Into the room ___ .", o: ["he walked", "walked he", "did he walk", "he did walk in"], c: 0, why: "Con pronombre sujeto, no se invierte." },
        { q: "___ she was, she kept going.", o: ["Tired as", "As tired", "So tired", "Tired that"], c: 0, why: "Adjetivo + as + sujeto + verbo = aunque estaba cansada." },
        { q: "At the top of the hill ___ an old chapel.", o: ["stands", "does stand", "it stands", "is standing it"], c: 0, why: "Lugar + verbo de posición + sujeto." },
        { q: "Some of it I understood; the rest ___ .", o: ["I didn't", "didn't I", "I not", "not I did"], c: 0, why: "Fronting de objeto: sin inversión." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["Never have I seen such a mess."], why: "Never + have + I + participio." },
        { a: ["Little did she know what was waiting for her."], why: "Little did + sujeto + know." },
        { a: ["What I need is a long holiday."], why: "What + sujeto + verbo + is + foco." },
        { a: ["Not only did he lie, but he also blamed me."], why: "Not only did…, but… also." },
        { a: ["It wasn't until midnight that they arrived."], why: "It wasn't until… that…" },
        { a: ["So tired was she that she fell asleep."], why: "So + adjetivo + was + sujeto." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿Cuál contradice a alguien que dice que no estudiaste?", o: ["I studied for the exam.", "I did study for the exam."], c: 1, why: "did + infinitivo = «que sí estudié»." },
        { q: "¿En cuál el hablante se enteró tarde?", o: ["It was only last week that I found out.", "Last week I found out."], c: 0, why: "It was only… that subraya lo tardío." },
        { q: "¿Cuál suena más formal o literaria?", o: ["I've rarely seen such talent.", "Rarely have I seen such talent."], c: 1, why: "La inversión eleva el registro." },
        { q: "¿Cuál dice que solo quieres una cosa?", o: ["All I want is a break.", "I want a break as well."], c: 0, why: "All I want = lo único que quiero." },
        { q: "¿Cuál es correcta?", o: ["Hardly had we left when it rained.", "Hardly had we left than it rained."], c: 0, why: "Hardly… when; No sooner… than." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["Little I knew about it.", "Little did I know about it.", "I knew little about it.", "Never had I felt so lost."], c: 0, why: "Al adelantar little hace falta did: Little did I know." },
        { q: "¿Cuál NO es correcta?", o: ["Only then I realised.", "Only then did I realise.", "I only realised then.", "Only when he left did I relax."], c: 0, why: "Only then + inversión." },
        { q: "¿Cuál NO lleva inversión en registro estándar?", o: ["Into the room he walked.", "Under no circumstances should you go.", "Not once did she call.", "Seldom does it snow here."], c: 0, why: "Con pronombre sujeto, el fronting de lugar no invierte." },
        { q: "¿Cuál NO es correcta?", o: ["What we need are more time.", "What we need is more time.", "All we need is time.", "Time is what we need."], c: 0, why: "What we need is…" }
      ] },

    { id: "kwt-c1", type: "typed", icon: "🔑", label: "Transformación", level: "C1", exam: "C1 Advanced · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase. Usa la palabra dada sin cambiarla, entre tres y seis palabras.",
      items: [
        { src: "I had no idea that they were planning a party.", key: "LITTLE", pre: "", post: "that they were planning a party.", a: ["little did i know", "little did i realise|little did i realize|little did i suspect"], show: "Little did I know", why: "Little did I know + oración." },
        { src: "You must not open this door for any reason.", key: "ACCOUNT", pre: "On", post: "this door.", a: ["no account (must|should) you open"], show: "no account must you open", why: "On no account + auxiliar + sujeto." },
        { src: "As soon as she arrived, the meeting started.", key: "SOONER", pre: "No", post: "than the meeting started.", a: ["sooner had she arrived"], show: "sooner had she arrived", why: "No sooner had + sujeto + participio + than." },
        { src: "I didn't appreciate my hometown until I left it.", key: "DID", pre: "Not until I left it", post: "my hometown.", a: ["did i (really )?appreciate"], show: "did I appreciate", why: "Not until + oración, y después la inversión: did + sujeto + infinitivo." },
        { src: "The film was so boring that I fell asleep.", key: "SUCH", pre: "It was", post: "that I fell asleep.", a: ["such a (boring|dull) (film|one)"], show: "such a boring film", why: "such a + adjetivo + sustantivo." },
        { src: "She didn't complain at any point.", key: "ONCE", pre: "Not", post: ".", a: ["once did she complain"], show: "once did she complain", why: "Not once + did + sujeto + infinitivo." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "C1", exam: "C1 Advanced · Use of English Part 2",
      title: "A night to remember",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "Never {0} I been so nervous as on the night of my first concert. No sooner had I walked on stage {1} the lights went out. Not {2} did the power fail, but the backup generator broke down too. {3} I needed was a torch, and the person who found one was, of all people, my little brother. It was {4} until the lights came back on twenty minutes later that I could breathe again. So relieved {5} I that I forgot to be nervous.",
      gaps: [
        { a: ["have"], show: "have" },
        { a: ["than"], show: "than" },
        { a: ["only"], show: "only" },
        { a: ["what|all"], show: "What" },
        { a: ["not"], show: "not" },
        { a: ["was"], show: "was" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "I did tried to call you.", ok: false, fix: "I did try to call you." },
        { s: "What I need is a holiday.", ok: true },
        { s: "Never I have seen such a mess.", ok: false, fix: "Never have I seen such a mess." },
        { s: "Little did we know what would happen.", ok: true },
        { s: "No sooner had we arrived when it rained.", ok: false, fix: "No sooner had we arrived than it rained." },
        { s: "It was Ana who told me.", ok: true },
        { s: "The what I want is peace.", ok: false, fix: "What I want is peace." },
        { s: "Under no circumstances should you leave.", ok: true },
        { s: "Not only she sings, but she also dances.", ok: false, fix: "Not only does she sing, but she also dances." },
        { s: "So tired was she that she fell asleep.", ok: true },
        { s: "Only then I understood.", ok: false, fix: "Only then did I understand." },
        { s: "I have no idea whatsoever.", ok: true },
        { s: "Rarely does he complain.", ok: true },
        { s: "What we need are more time.", ok: false, fix: "What we need is more time." },
        { s: "Hardly had I sat down when the phone rang.", ok: true },
        { s: "It wasn't until I left that I didn't miss home.", ok: false, fix: "It wasn't until I left that I missed home." },
        { s: "All I want is some sleep.", ok: true },
        { s: "Into the room walked he.", ok: false, fix: "Into the room he walked." },
        { s: "She does know a lot about wine.", ok: true },
        { s: "Tired as she was, she kept going.", ok: true }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2-C1",
      title: "Expresiones y su significado",
      intro: "Encuentra las parejas en el menor número de intentos.",
      pairs: [
        ["little did I know", "no tenía ni idea de que"],
        ["no sooner… than", "nada más… cuando"],
        ["under no circumstances", "bajo ningún concepto"],
        ["not until", "hasta que no"],
        ["all I want is", "lo único que quiero es"],
        ["whatsoever", "en absoluto"],
        ["the very", "el mismísimo"],
        ["tired as she was", "aunque estaba cansada"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "C1",
      title: "El discurso de la boda",
      intro: "Te toca dar el discurso en la boda de un amigo en Londres. Elige siempre la frase bien construida.",
      nodes: [
        { text: "Te levantas, copa en mano. Doscientas personas te miran. Empiezas:",
          o: [
            { t: "Never have I been so nervous.", ok: true, fb: "Risas cálidas. Has roto el hielo." },
            { t: "Never I have been so nervous.", fb: "Un tío del novio frunce el ceño: tras never al principio, have I." },
            { t: "Never have been I so nervous.", fb: "El orden se te ha desordenado del todo. Respiras y vuelves a empezar." }
          ] },
        { text: "Cuentas cómo se conocieron los novios:",
          o: [
            { t: "It was at a bus stop that they first met.", ok: true, fb: "«Ooooh», dice media sala." },
            { t: "Was at a bus stop where they first met.", fb: "Falta it, y con lugares se usa that." },
            { t: "It was at a bus stop where they met first that.", fb: "Demasiadas piezas. La sala espera en silencio." }
          ] },
        { text: "Recuerdas la primera impresión del novio:",
          o: [
            { t: "Little did he know she would become his wife.", ok: true, fb: "La novia se ríe y le da un codazo." },
            { t: "Little he knew she would become his wife.", fb: "Falta did: Little did he know." },
            { t: "Little knew he she would become his wife.", fb: "Suena a Shakespeare mal traducido." }
          ] },
        { text: "Hablas de la novia:",
          o: [
            { t: "Not only is she brilliant, but she's also incredibly patient.", ok: true, fb: "Aplausos espontáneos." },
            { t: "Not only she is brilliant, but she's also incredibly patient.", fb: "Tras not only al principio, is she." },
            { t: "Not only is she brilliant, than she's also incredibly patient.", fb: "Not only… but, no than." }
          ] },
        { text: "Momento cómico: la tarta se cae al fondo del salón.",
          o: [
            { t: "No sooner had I said that than the cake fell over.", ok: true, fb: "Carcajada general. Parece ensayado." },
            { t: "No sooner I had said that than the cake fell over.", fb: "No sooner had I said…" },
            { t: "No sooner had I said that when the cake fell over.", fb: "No sooner va con than; hardly, con when." }
          ] },
        { text: "El brindis final:",
          o: [
            { t: "All I want is for you two to be happy. Cheers!", ok: true, fb: "Doscientas copas se alzan." },
            { t: "The what I want is you two be happy. Cheers!", fb: "Lo que quiero → What I want / All I want." },
            { t: "What I want are for you two to be happy. Cheers!", fb: "What I want is…" }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Te piden el discurso por escrito para enmarcarlo." },
        { max: 2, text: "🎉 Gran discurso. Un par de tropiezos que nadie recordará." },
        { max: 99, text: "🥂 La gente aplaude por educación. Repasa la teoría y vuelve a la boda." }
      ] },

    { id: "redacta-ensayo", type: "write", icon: "📑", label: "Redacción", level: "C1", exam: "C1 Advanced · Writing Part 1 (ensayo)",
      title: "Is working from home here to stay?",
      genre: "Ensayo", words: [220, 260], minutes: 45,
      task: "Tu clase ha debatido sobre el teletrabajo. Escribe un ensayo comparando dos aspectos (productividad y vida social) y explica cuál es más importante, con razones.",
      plan: [
        "Introducción: plantea el debate con una frase partida (What has changed is…).",
        "Párrafo 2: productividad, con una inversión (Not only…, Rarely…).",
        "Párrafo 3: vida social, con It is… that… o The thing that…",
        "Conclusión: tu postura con What matters most is… y una inversión final."
      ],
      useful: ["What has really changed is…", "Not only does it…, but it also…", "Rarely do employees…", "It is the lack of… that…", "Only when… do we…", "What matters most, in my view, is…"],
      checklist: [
        "Al menos dos inversiones distintas, cada una con su auxiliar.",
        "Al menos una frase partida con what o it.",
        "No sooner… than / Hardly… when bien emparejados si los usas.",
        "Una sola negación tras not until / it wasn't until.",
        "Registro formal y sin abusar: no más de cuatro estructuras enfáticas."
      ],
      model: "What has really changed since 2020 is not where we work but how we measure work. Not only has remote working saved commuting time, but it has also forced managers to judge results rather than presence. Rarely do employees who work from home report being less productive; if anything, the opposite is true.\n\nHowever, it is the social side of work that has suffered most. The thing that newcomers miss is the informal learning that happens by the coffee machine. Only when you sit next to an experienced colleague do you pick up the unwritten rules of a company.\n\nIn my view, what matters most is the second aspect. Productivity can be measured and improved; loneliness, by contrast, is harder to detect. Under no circumstances should companies abandon offices entirely. A hybrid model seems the most sensible solution.",
      next: "escribe un párrafo con la postura contraria usando Little did we know y It wasn't until… that." }
  ],

  path: [
    { title: "Insistir con do", level: "B2", desc: "Que sí que lo hice: do, does, did", steps: [{ ex: "descubre", pre: true }, { t: "dofuerte" }, { ex: "do-enfatico" }] },
    { title: "Frases partidas con what", level: "B2", desc: "What I need is…, All I want is…, The thing that…", steps: [{ t: "whcleft" }, { ex: "wh-mcq" }, { ex: "wh-typed" }, { ex: "empareja" }] },
    { title: "It was… that, sin repetir", level: "B2", desc: "Contraste y not until", steps: [{ t: "itcleft" }, { ex: "it-cleft" }] },
    { title: "Intensificadores", level: "B2", desc: "at all, whatsoever, the very, on earth", steps: [{ t: "intensificadores" }, { ex: "intensifica" }] },
    { title: "Pronunciación", level: "B2", desc: "El énfasis se oye", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "traduce" }, { ex: "kwt-b2" }, { ex: "redacta-b2" }] },
    { title: "Inversión negativa", level: "C1", desc: "Never, Rarely, Little, Under no circumstances", steps: [{ t: "inversion" }, { ex: "inversion-mcq" }, { ex: "inversion-typed" }] },
    { title: "Tiempo y adición", level: "C1", desc: "No sooner, Hardly, Not only, Only when, Not until", steps: [{ t: "tiempo" }, { ex: "nosooner" }, { ex: "notonly" }] },
    { title: "So, such y fronting", level: "C1", desc: "So tired was she…, Tired as she was…", steps: [{ t: "sosuch" }, { t: "fronting" }, { ex: "sosuch" }, { ex: "fronting" }, { ex: "ordena" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "gemelas" }, { ex: "intruso" }, { ex: "kwt-c1" }, { ex: "cloze" }, { ex: "redacta-ensayo" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "boda", icon: "💍", title: "El discurso de la boda", desc: "Seis frases ante doscientos invitados. Tu orden de palabras decide el aplauso.",
      steps: [{ ex: "historia" }] },
    { id: "editorial", icon: "🗞️", title: "Redacción de un periódico", desc: "Tu primer día como corrector en un periódico británico que adora el drama.",
      steps: [
        { say: "Bienvenido a la redacción. El director quiere titulares con fuerza, y aquí la fuerza se consigue con el orden de las palabras. Primero, revisa los borradores del becario." },
        { ex: "detective" },
        { say: "Bien. Ahora una columnista dicta en español y tú lo pasas al inglés con énfasis." },
        { ex: "traduce" },
        { say: "El editor jefe quiere más dramatismo: convierte estas frases en inversiones." },
        { ex: "inversion-typed" },
        { say: "Cierre de edición en sesenta segundos. ¡Rápido!" },
        { ex: "contrarreloj" },
        { say: "Edición cerrada. Never has the paper looked so good." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "cloze" }, { ex: "kwt-c1" }, { ex: "kwt-b2" }] }
});
