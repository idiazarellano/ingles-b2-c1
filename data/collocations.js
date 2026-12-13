/* Unidad: Collocations & idioms (B2 con extensión a C1).
   Fuentes del temario: English Collocations in Use (Intermediate y Advanced);
   English Idioms in Use (Intermediate y Advanced). Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "collocations",
  title: "Collocations & idioms",
  subtitle: "Palabras que van juntas y expresiones idiomáticas",
  block: "Palabra",
  icon: "🧩",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    heavy: "ˈhevi", attention: "əˈtenʃn", decision: "dɪˈsɪʒn", mistake: "mɪˈsteɪk", advice: "ədˈvaɪs",
    research: "rɪˈsɜːtʃ", iceberg: "ˈaɪsbɜːɡ", disguise: "dɪsˈɡaɪz", bitterly: "ˈbɪtəli", concerned: "kənˈsɜːnd",
    chew: "tʃuː", heart: "hɑːt", blessing: "ˈblesɪŋ", thoroughly: "ˈθʌrəli", breakthrough: "ˈbreɪkθruː"
  },

  theory: [
    { id: "que-es", level: "B2", title: "Qué es una collocation y por qué importa", html: `
      <p>Una <b>collocation</b> es una combinación de palabras que los nativos usan siempre juntas. No es gramática: <s>make a photo</s> es gramaticalmente perfecto, pero ningún nativo lo diría. Se dice <span class="en"><b>take</b> a photo</span>.</p>
      <p>El problema del hispanohablante es traducir el verbo de la expresión española: <i>hacer una pregunta</i> → <s>make a question</s>. La solución no es una regla, sino aprender <b>bloques</b>: <span class="en">ask a question</span>, entero, como si fuera una palabra.</p>
      <ul>
        <li><b>Collocations fuertes</b>: casi no admiten variación. <span class="en">pay attention, commit a crime, shrug your shoulders</span>.</li>
        <li><b>Collocations débiles</b>: admiten muchas combinaciones. <span class="en">a good / nice / great / lovely day</span>.</li>
      </ul>
      <p>Truco: cuando aprendas un sustantivo, apunta también su verbo y su adjetivo habituales: <span class="en">make a decision · a tough decision · reach a decision</span>.</p>` },
    { id: "verbos", level: "B2", title: "make, do, take, have, give, pay", html: `
      <table class="grid">
        <tr><th>Verbo</th><th>Idea general</th><th>Collocations clave</th></tr>
        <tr><td><b>make</b></td><td>Crear, producir</td><td><span class="en">make a mistake, a decision, a mess, a noise, a phone call, progress, an effort, money, friends, a complaint, an excuse</span></td></tr>
        <tr><td><b>do</b></td><td>Tareas, trabajo, actividades</td><td><span class="en">do your homework, the housework, the shopping, research, business, a favour, damage, your best, exercise</span></td></tr>
        <tr><td><b>take</b></td><td>Fotos, pasos, tiempo, riesgos</td><td><span class="en">take a photo, a break, a risk, a seat, an exam, notes, a decision, part in, place, care of, advantage of</span></td></tr>
        <tr><td><b>have</b></td><td>Experiencias</td><td><span class="en">have a shower, a party, a good time, a look, an argument, a chat, lunch, a go</span></td></tr>
        <tr><td><b>give</b></td><td>Ofrecer algo a otros</td><td><span class="en">give a talk, a presentation, advice, a speech, someone a hand, someone a ring, an example</span></td></tr>
        <tr><td><b>pay</b></td><td>«Prestar», «hacer» visita</td><td><span class="en">pay attention, a visit, a compliment, your respects, a fortune</span></td></tr>
      </table>
      <p>Los calcos más típicos:</p>
      <ul>
        <li>hacer una pregunta → <span class="en"><b>ask</b> a question</span> (no <s>make a question</s>)</li>
        <li>hacer una foto → <span class="en"><b>take</b> a photo</span> (no <s>make a photo</s>)</li>
        <li>dar una charla → <span class="en"><b>give</b> a talk</span> (no <s>make a talk</s> ni <s>do a talk</s>)</li>
        <li>prestar atención → <span class="en"><b>pay</b> attention</span> (no <s>put attention</s> ni <s>lend attention</s>)</li>
        <li>tomar una decisión → <span class="en"><b>make</b> a decision</span>; <span class="en">take a decision</span> también es correcto en inglés británico.</li>
        <li>cometer un error → <span class="en"><b>make</b> a mistake</span> (no <s>commit a mistake</s>, que es <i>commit a crime</i>)</li>
        <li>llevar a cabo un experimento → <span class="en"><b>carry out</b> / <b>do</b> an experiment</span></li>
        <li>asistir a clase → <span class="en"><b>attend</b> a class</span> (<i>assist</i> = ayudar)</li>
      </ul>` },
    { id: "adjetivos", level: "B2", title: "Adjetivo + sustantivo: heavy rain, strong coffee", html: `
      <p>El español dice «lluvia fuerte», «café cargado», «gran error». En inglés el adjetivo cambia según el sustantivo:</p>
      <table class="grid">
        <tr><th>Español</th><th>Inglés</th><th>No</th></tr>
        <tr><td>lluvia fuerte</td><td><span class="en"><b>heavy</b> rain</span></td><td><s>strong rain</s></td></tr>
        <tr><td>tráfico denso</td><td><span class="en"><b>heavy</b> traffic</span></td><td><s>dense traffic</s></td></tr>
        <tr><td>fumador empedernido</td><td><span class="en">a <b>heavy</b> smoker</span></td><td><s>a big smoker</s></td></tr>
        <tr><td>café cargado</td><td><span class="en"><b>strong</b> coffee</span></td><td><s>loaded coffee</s></td></tr>
        <tr><td>viento fuerte</td><td><span class="en"><b>strong</b> wind</span>, <span class="en">a <b>high</b> wind</span></td><td><s>heavy wind</s></td></tr>
        <tr><td>gran error</td><td><span class="en">a <b>big</b> / <b>serious</b> mistake</span></td><td><s>a high mistake</s></td></tr>
        <tr><td>precio alto, alta velocidad</td><td><span class="en"><b>high</b> price, <b>high</b> speed</span></td><td><s>tall price</s></td></tr>
        <tr><td>gran importancia, gran éxito</td><td><span class="en"><b>great</b> importance, a <b>great</b> success</span></td><td><s>big importance</s></td></tr>
        <tr><td>sueño profundo, profunda tristeza</td><td><span class="en"><b>deep</b> sleep, <b>deep</b> sadness</span></td><td><s>profound sleep</s></td></tr>
        <tr><td>la gran mayoría</td><td><span class="en">the <b>vast</b> majority</span></td><td><s>the most majority</s></td></tr>
      </table>` },
    { id: "idioms-b2", level: "B2", title: "Idioms B2 de uso diario", html: `
      <p>Los idioms no se traducen palabra por palabra; se aprenden con su situación de uso. Estos aparecen en cualquier conversación:</p>
      <ul>
        <li><span class="en"><b>learn something by heart</b></span> = aprender de memoria (no <s>by memory</s>)</li>
        <li><span class="en"><b>on the other hand</b></span> = por otro lado (no <s>in the other hand</s>)</li>
        <li><span class="en"><b>once in a blue moon</b></span> = de higos a brevas</li>
        <li><span class="en"><b>break the ice</b></span> = romper el hielo</li>
        <li><span class="en"><b>a piece of cake</b></span> = pan comido</li>
        <li><span class="en"><b>cost an arm and a leg</b></span> = costar un ojo de la cara</li>
        <li><span class="en"><b>under the weather</b></span> = pachucho</li>
        <li><span class="en"><b>in the same boat</b></span> = en la misma situación (¡ya la usas bien!)</li>
        <li><span class="en"><b>keep an eye on</b></span> = vigilar</li>
        <li><span class="en"><b>call it a day</b></span> = dar por terminada la jornada</li>
      </ul>
      <p>Ojo: un idiom mal usado suena peor que una frase sencilla. Si dudas, usa la versión neutra.</p>` },
    { id: "binomios", level: "B2", title: "Binomios: pros and cons, sooner or later", html: `
      <p>Son parejas de palabras con un orden <b>fijo</b>. Si cambias el orden, suena raro:</p>
      <ul>
        <li><span class="en">pros and cons</span> (no <s>cons and pros</s>), <span class="en">sooner or later</span>, <span class="en">ups and downs</span></li>
        <li><span class="en">peace and quiet</span>, <span class="en">safe and sound</span>, <span class="en">sick and tired</span>, <span class="en">by and large</span></li>
        <li><span class="en">trial and error</span>, <span class="en">odds and ends</span>, <span class="en">now and then</span>, <span class="en">black and white</span> (blanco y negro, al revés que en español)</li>
        <li><span class="en">ladies and gentlemen</span>, <span class="en">salt and pepper</span>, <span class="en">fish and chips</span>, <span class="en">bread and butter</span></li>
      </ul>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: bloques, and débil y acento de compuestos", html: `
      <p>Las collocations se pronuncian como <b>un solo bloque</b>, enlazando consonante con vocal. Así suenan naturales y ganas fluidez.</p>
      <table class="grid">
        <tr><th>Escrito</th><th>Suena</th><th>Fíjate</th></tr>
        <tr><td><span class="en">pros and cons</span> <button class="spk" data-say="the pros and cons">🔊</button></td><td>/prəʊz ən kɒnz/</td><td><i>and</i> se reduce a /ən/ o /n/: «pros'n'cons».</td></tr>
        <tr><td><span class="en">sooner or later</span> <button class="spk" data-say="sooner or later">🔊</button></td><td>/ˈsuːnər ɔː ˈleɪtə/</td><td>La /r/ de <i>sooner</i> enlaza con <i>or</i>.</td></tr>
        <tr><td><span class="en">break the ice</span> <button class="spk" data-say="break the ice">🔊</button></td><td>/breɪk ði ˈaɪs/</td><td><i>the</i> ante vocal suena /ði/. Diptongo /eɪ/ en break.</td></tr>
        <tr><td><span class="en">a piece of cake</span> <button class="spk" data-say="It was a piece of cake.">🔊</button></td><td>/ə ˈpiːs əv ˈkeɪk/</td><td><i>of</i> débil /əv/; /iː/ larga en piece.</td></tr>
        <tr><td><span class="en">pay attention</span> <button class="spk" data-say="Please pay attention.">🔊</button></td><td>/peɪ əˈtenʃn/</td><td>Acento en <i>-ten-</i>, nunca en la última.</td></tr>
        <tr><td><span class="en">by heart</span> <button class="spk" data-say="I learnt it by heart.">🔊</button></td><td>/baɪ ˈhɑːt/</td><td>/ɑː/ larga y abierta; la r no se pronuncia.</td></tr>
      </table>
      <p>En los <b>compuestos sustantivo + sustantivo</b>, el acento cae en el primero: <span class="en">a <b>TRAF</b>fic jam</span> <button class="spk" data-say="a traffic jam">🔊</button>, <span class="en">a <b>CAR</b> park</span> <button class="spk" data-say="a car park">🔊</button>, <span class="en">a <b>HEAD</b>ache</span> <button class="spk" data-say="a headache">🔊</button> (con /k/ final clara, no <i>head cake</i>). En adjetivo + sustantivo, el acento va en el sustantivo: <span class="en">heavy <b>RAIN</b></span> <button class="spk" data-say="heavy rain">🔊</button>.</p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "adverbios", level: "C1", title: "Adverbio + adjetivo: highly unlikely, deeply concerned", html: `
      <p>En C1 se espera precisión en la intensidad. <i>Very</i> es correcto, pero los nativos prefieren adverbios específicos:</p>
      <table class="grid">
        <tr><th>Adverbio</th><th>Va con</th></tr>
        <tr><td><b>highly</b></td><td><span class="en">highly unlikely, highly recommended, highly qualified, highly successful, highly controversial</span></td></tr>
        <tr><td><b>deeply</b></td><td><span class="en">deeply concerned, deeply moved, deeply religious, deeply rooted, deeply regret</span></td></tr>
        <tr><td><b>bitterly</b></td><td><span class="en">bitterly disappointed, bitterly cold, bitterly opposed</span></td></tr>
        <tr><td><b>utterly / totally</b></td><td><span class="en">utterly ridiculous, utterly exhausted, totally different</span> (adjetivos extremos)</td></tr>
        <tr><td><b>fully / painfully / perfectly</b></td><td><span class="en">fully aware, painfully slow, painfully shy, perfectly normal</span></td></tr>
        <tr><td><b>strongly / seriously</b></td><td><span class="en">strongly believe, strongly recommend, seriously ill, seriously injured</span></td></tr>
      </table>
      <p>Con adjetivos extremos (<i>exhausted, furious, ridiculous</i>) no se usa <i>very</i>: <s>very exhausted</s> → <span class="en">absolutely / utterly exhausted</span>.</p>` },
    { id: "sustantivos", level: "C1", title: "Sustantivo + sustantivo y collocations académicas", html: `
      <ul>
        <li>En inglés el primer sustantivo funciona como adjetivo: <span class="en">a <b>job</b> interview, a <b>traffic</b> jam, a <b>car</b> park, <b>climate</b> change, a <b>sense</b> of humour, a <b>source</b> of income</span>.</li>
        <li>El primero suele ir en singular: <span class="en">a <b>shoe</b> shop</span>, no <s>a shoes shop</s>; <span class="en">a ten-<b>minute</b> walk</span>.</li>
        <li>Patrones con <i>of</i>: <span class="en">a <b>round of</b> applause, a <b>stroke of</b> luck, a <b>burst of</b> laughter, a <b>bone of</b> contention</span>.</li>
        <li>Academia y trabajo: <span class="en">conduct / carry out research, draw a conclusion, raise an issue, meet a deadline, reach an agreement, make a breakthrough, pose a threat</span>.</li>
      </ul>` },
    { id: "idioms-c1", level: "C1", title: "Idioms C1", html: `
      <ul>
        <li><span class="en"><b>bite off more than you can chew</b></span> = abarcar más de lo que puedes</li>
        <li><span class="en"><b>the tip of the iceberg</b></span> = la punta del iceberg</li>
        <li><span class="en"><b>a blessing in disguise</b></span> = no hay mal que por bien no venga</li>
        <li><span class="en"><b>cut corners</b></span> = hacer algo de forma chapucera para ahorrar</li>
        <li><span class="en"><b>go the extra mile</b></span> = esforzarse más de lo necesario</li>
        <li><span class="en"><b>let the cat out of the bag</b></span> = irse de la lengua</li>
        <li><span class="en"><b>a red flag</b></span> = señal de alarma (¡ya la usas!)</li>
        <li><span class="en"><b>in the long run</b></span> = a la larga</li>
        <li><span class="en"><b>on the same page</b></span> = de acuerdo, con la misma información</li>
        <li><span class="en"><b>beat around the bush</b></span> (EE. UU.) / <span class="en"><b>beat about the bush</b></span> (RU) = andarse por las ramas</li>
        <li><span class="en"><b>the last straw</b></span> = la gota que colma el vaso</li>
        <li><span class="en"><b>hit the nail on the head</b></span> = dar en el clavo</li>
      </ul>
      <p>Los idioms son <b>fijos</b>: no cambies artículos ni preposiciones (<s>the top of the iceberg</s>, <s>a blessing in disguised</s>). Solo el verbo se conjuga: <span class="en">I <b>bit</b> off more than I could chew.</span></p>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["make a mistake", "make a decision", "make a mess", "make a cake"],
          q: "¿Qué tienen en común estos usos de make?",
          o: ["Se crea o produce algo", "Son tareas rutinarias", "Son experiencias"], c: 0,
          why: "make se asocia con producir un resultado; do, con tareas y actividades." },
        { ex: ["take a photo", "ask a question", "give a talk", "pay attention"],
          q: "En español todos estos usarían «hacer», «dar» o «prestar». ¿Qué conclusión sacas?",
          o: ["El verbo no se traduce: se aprende con su sustantivo", "Make sirve para todos", "Da igual el verbo"], c: 0,
          why: "Cada sustantivo elige su verbo. Por eso conviene aprender bloques enteros." },
        { ex: ["heavy rain", "heavy traffic", "strong coffee", "strong wind"],
          q: "¿Podrías decir strong rain o heavy coffee?",
          o: ["No: cada sustantivo tiene su adjetivo habitual", "Sí, son sinónimos", "Solo en inglés americano"], c: 0,
          why: "heavy rain y strong coffee son collocations; las otras combinaciones suenan extrañas." }
      ] },

    { id: "verbos-b2", type: "mcq", icon: "🎯", label: "Elige", level: "B2",
      title: "make, do, take, have, give o pay",
      options: ["make", "do", "take", "have", "give", "pay"],
      items: [
        { q: "Could I ___ a photo of you two?", c: 2, why: "take a photo. Nunca make a photo." },
        { q: "Sorry, I didn't ___ attention to what you said.", c: 5, why: "pay attention: prestar atención." },
        { q: "She's going to ___ a talk on climate change at the conference.", c: 4, why: "give a talk / a presentation / a speech." },
        { q: "I always ___ the same mistake with this word.", c: 0, why: "make a mistake (no commit, no do)." },
        { q: "Could you ___ me a favour and close the window?", c: 1, why: "do someone a favour." },
        { q: "Let's ___ a break. We've been working for hours.", c: 2, why: "take a break (también have a break en británico)." },
        { q: "We ___ a great time at the wedding.", c: 3, why: "have a good / great time." },
        { q: "I need to ___ some research before I write the essay.", c: 1, why: "do research (o carry out research)." },
        { q: "It's time to ___ a decision about the project.", c: 0, why: "make a decision; take a decision también se usa en británico." },
        { q: "We should ___ our grandparents a visit this weekend.", c: 5, why: "pay someone a visit." }
      ] },

    { id: "calcos", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "Hacer, dar, prestar… sin calcos",
      intro: "Traduce al inglés. Fíjate en el verbo que va con cada sustantivo.",
      items: [
        { src: "¿Puedo hacerte una pregunta?", a: ["(can|could|may) i ask you a question"], show: "Can I ask you a question?", why: "hacer una pregunta → ask a question. Nunca make a question." },
        { src: "Hicimos muchas fotos en el viaje.", a: ["we took (a lot of|lots of|many|loads of) (photos|pictures|photographs) (on|during) the trip"], show: "We took a lot of photos on the trip.", why: "hacer fotos → take photos." },
        { src: "Tienes que prestar atención.", a: ["you (have to|must|need to) pay attention"], show: "You have to pay attention.", why: "prestar atención → pay attention." },
        { src: "Mañana doy una charla sobre nutrición.", a: ["(i am giving|i will give|i am going to give|i give) a (talk|presentation|lecture) (on|about) nutrition tomorrow", "tomorrow i (am giving|will give|am going to give) a (talk|presentation|lecture) (on|about) nutrition"], show: "I'm giving a talk on nutrition tomorrow.", why: "dar una charla → give a talk." },
        { src: "Todavía no hemos tomado una decisión.", a: ["we have not (made|taken|reached) a decision yet", "we have not yet (made|taken|reached) a decision"], show: "We haven't made a decision yet.", why: "make a decision (take a decision también es correcto en británico)." },
        { src: "Cometí un error enorme.", a: ["i made (a|an) (huge|big|enormous|massive|terrible|serious) mistake"], show: "I made a huge mistake.", why: "cometer un error → make a mistake. commit va con crime." },
        { src: "Vamos a llevar a cabo un experimento.", a: ["we are going to (carry out|conduct|do|run) an experiment", "we will (carry out|conduct|do|run) an experiment", "let us (carry out|conduct|do|run) an experiment", "we are (carrying out|conducting|doing|running) an experiment"], show: "We're going to carry out an experiment.", why: "llevar a cabo → carry out (no carry a secas)." },
        { src: "No pude asistir a la clase.", a: ["i (could not|was not able to|did not) attend the (class|lesson)", "i (could not|was not able to|did not) (go to|make it to) the (class|lesson)"], show: "I couldn't attend the class.", why: "asistir → attend. assist = ayudar." }
      ] },

    { id: "verbos-match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada verbo con su sustantivo",
      intro: "Toca un verbo de la izquierda y luego el sustantivo que le corresponde.",
      pairs: [
        ["ask", "a question"], ["take", "a photo"], ["give", "a talk"], ["pay", "attention"], ["do", "the housework"], ["make", "a noise"]
      ] },

    { id: "adjetivos-b2", type: "mcq", icon: "🌧️", label: "Elige", level: "B2",
      title: "heavy, strong, high, great, deep",
      options: ["heavy", "strong", "high", "great", "deep"],
      items: [
        { q: "The match was cancelled because of ___ rain.", c: 0, why: "heavy rain (no strong rain)." },
        { q: "I need a ___ coffee before the meeting.", c: 1, why: "strong coffee: café cargado." },
        { q: "Prices in the city centre are very ___ .", c: 2, why: "high prices, high speed, high temperature." },
        { q: "Her first novel was a ___ success.", c: 3, why: "a great success, great importance." },
        { q: "He fell into a ___ sleep as soon as he lay down.", c: 4, why: "deep sleep: sueño profundo." },
        { q: "There was ___ traffic on the motorway this morning.", c: 0, why: "heavy traffic: tráfico denso." },
        { q: "She has a ___ accent; I can barely understand her.", c: 1, why: "a strong / heavy accent." },
        { q: "This decision is of ___ importance.", c: 3, why: "of great importance." }
      ] },

    { id: "adjetivos-typed", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "El adjetivo que falta",
      intro: "Escribe un solo adjetivo.",
      items: [
        { pre: "My uncle was a", hint: "fumador empedernido", post: "smoker for thirty years.", a: ["heavy"], show: "heavy", why: "a heavy smoker / drinker." },
        { pre: "The", hint: "gran", post: "majority of students passed.", a: ["vast", "great"], show: "vast", why: "the vast majority. Nunca the most majority." },
        { pre: "There's a", hint: "fuerte", post: "wind today; take a jacket.", a: ["strong", "high"], show: "strong", why: "strong wind o a high wind; nunca heavy wind." },
        { pre: "I felt a", hint: "profunda", post: "sadness when the shop closed.", a: ["deep", "great", "profound"], show: "deep", why: "deep sadness / deep regret." },
        { pre: "He made a", hint: "grave", post: "mistake.", a: ["serious", "big", "grave", "huge", "terrible"], show: "serious", why: "a serious / big mistake." },
        { pre: "Trains in Spain reach very", hint: "alta", post: "speeds.", a: ["high"], show: "high", why: "high speed. tall solo para personas, edificios, árboles." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "Can I make you a question?", wrong: [2], fix: "Can I ask you a question?", why: "ask a question." },
        { s: "We made a photo in front of the cathedral.", wrong: [1], fix: "We took a photo in front of the cathedral.", why: "take a photo." },
        { s: "Please put attention to the instructions.", wrong: [1], fix: "Please pay attention to the instructions.", why: "pay attention." },
        { s: "Yesterday it was raining strong all day.", wrong: [4], fix: "Yesterday it was raining heavily all day.", why: "rain heavily / heavy rain." },
        { s: "She committed a mistake in the report.", wrong: [1], fix: "She made a mistake in the report.", why: "make a mistake; commit a crime." },
        { s: "I learnt the poem by memory.", wrong: [5], fix: "I learnt the poem by heart.", why: "learn by heart." },
        { s: "In the other hand, it's cheaper.", wrong: [0], fix: "On the other hand, it's cheaper.", why: "on the other hand." },
        { s: "I have to assist a meeting at ten.", wrong: [3], fix: "I have to attend a meeting at ten.", why: "attend (asistir). assist = ayudar." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "Let's look at the pros and cons.", o: ["Let's look at the pros and cons.", "Let's look at the pros on cons.", "Let's look at the prose and cones."], c: 0, why: "and débil /ən/: «pros'n'cons»." },
        { say: "It was a piece of cake.", o: ["It was a piece of cake.", "It was a peace a cake.", "It was a piece cake."], c: 0, why: "of se reduce a /əv/, pero está." },
        { say: "We're stuck in a traffic jam.", o: ["We're stuck in a traffic jam.", "We stuck in traffic jam.", "We're stuck in the traffic jams."], c: 0, why: "Acento en TRAFfic; el artículo a casi desaparece." },
        { say: "I've got a headache.", o: ["I've got a headache.", "I've got a head cake.", "I got a headache."], c: 0, why: "headache /ˈhedeɪk/: /k/ final, sin vocal extra." },
        { say: "Sooner or later, you'll have to decide.", o: ["Sooner or later, you'll have to decide.", "Soon or later, you have to decide.", "Sooner or later, you have decided."], c: 0, why: "La /r/ de sooner se enlaza con or." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "Please pay attention.", a: ["please pay attention"], show: "Please pay attention.", why: "Acento en -TEN-." },
        { say: "I learnt it by heart.", a: ["i (learnt|learned) it by heart"], show: "I learnt it by heart.", why: "heart /hɑːt/, sin r." },
        { say: "Let's break the ice.", a: ["let( 's| us) break the ice"], show: "Let's break the ice.", why: "the /ði/ ante vocal." },
        { say: "We need some peace and quiet.", a: ["we need (some )?peace and quiet"], show: "We need some peace and quiet.", why: "Binomio: and débil." }
      ] },

    { id: "part1-b2", type: "mcq", icon: "📋", label: "Formato examen", level: "B2", exam: "B2 First · Use of English Part 1",
      title: "Multiple-choice cloze",
      intro: "Elige la palabra que completa la collocation.",
      items: [
        { q: "Before buying a flat, it's wise to weigh up the ___ and cons.", o: ["pros", "advantages", "benefits", "goods"], c: 0, why: "Binomio fijo: pros and cons." },
        { q: "Most students ___ part in the debate.", o: ["took", "made", "did", "had"], c: 0, why: "take part in." },
        { q: "The new rules will ___ effect next month.", o: ["take", "make", "do", "give"], c: 0, why: "take effect: entrar en vigor." },
        { q: "He ___ a complaint about the noise.", o: ["made", "did", "gave", "took"], c: 0, why: "make a complaint." },
        { q: "I'm afraid I've ___ my mind: I'm not coming.", o: ["changed", "turned", "moved", "made"], c: 0, why: "change your mind." },
        { q: "Can you ___ an eye on my bag for a minute?", o: ["keep", "hold", "put", "have"], c: 0, why: "keep an eye on." },
        { q: "Running a business ___ a lot of hard work.", o: ["involves", "makes", "consists", "takes part"], c: 0, why: "involve: implicar." },
        { q: "The exam was a ___ of cake.", o: ["piece", "slice", "bit", "part"], c: 0, why: "a piece of cake: idiom fijo." }
      ] },

    { id: "idioms-b2", type: "mcq", icon: "💬", label: "Elige", level: "B2",
      title: "Idioms en contexto",
      items: [
        { q: "I only go to the cinema ___ ; maybe twice a year.", o: ["once in a blue moon", "once in a red moon", "once upon a time", "at once"], c: 0, why: "once in a blue moon: muy rara vez." },
        { q: "Nobody spoke at first, so I told a joke to ___ .", o: ["break the ice", "break the glass", "melt the ice", "cut the ice"], c: 0, why: "break the ice." },
        { q: "That new phone ___ . I can't afford it.", o: ["costs an arm and a leg", "costs an eye of the face", "costs a hand and a foot", "costs a head"], c: 0, why: "cost an arm and a leg (no el calco «ojo de la cara»)." },
        { q: "I'm feeling a bit ___ ; I think I'm getting a cold.", o: ["under the weather", "under the rain", "over the moon", "in the clouds"], c: 0, why: "under the weather: pachucho. over the moon = feliz." },
        { q: "We've done enough for today. Let's ___ .", o: ["call it a day", "call it a night day", "close the day", "finish the day off"], c: 0, why: "call it a day." },
        { q: "Don't worry, we're all ___ : nobody understands the new software.", o: ["in the same boat", "on the same ship", "in the same ship", "on one boat"], c: 0, why: "in the same boat." }
      ] },

    { id: "idioms-match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada idiom con su significado",
      intro: "Toca un idiom y luego su equivalente.",
      pairs: [
        ["a piece of cake", "muy fácil"], ["by heart", "de memoria"], ["once in a blue moon", "muy rara vez"],
        ["break the ice", "romper el hielo"], ["under the weather", "algo enfermo"], ["call it a day", "dejarlo por hoy"]
      ] },

    { id: "binomios", type: "typed", icon: "⚖️", label: "Completa", level: "B2",
      title: "Binomios: la otra mitad",
      intro: "Escribe la palabra que falta del binomio.",
      items: [
        { pre: "Let's discuss the pros and", post: "of working from home.", a: ["cons"], show: "cons", why: "pros and cons." },
        { pre: "Sooner or", post: ", you'll have to tell her.", a: ["later"], show: "later", why: "sooner or later." },
        { pre: "Every relationship has its ups and", post: ".", a: ["downs"], show: "downs", why: "ups and downs." },
        { pre: "They arrived home safe and", post: ".", a: ["sound"], show: "sound", why: "safe and sound." },
        { pre: "I'm sick and", post: "of this noise.", a: ["tired"], show: "tired", why: "sick and tired of." },
        { pre: "We learnt to cook by trial and", post: ".", a: ["error"], show: "error", why: "trial and error." },
        { pre: "I just want some peace and", post: ".", a: ["quiet"], show: "quiet", why: "peace and quiet (no peace and silence)." }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Binomios y collocations",
      intro: "Encuentra las parejas: cada palabra con su compañera.",
      pairs: [
        ["pros", "cons"], ["sooner", "later"], ["peace", "quiet"], ["safe", "sound"],
        ["heavy", "rain"], ["strong", "coffee"], ["pay", "attention"], ["ask", "a question"]
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿Cuál significa «hice los deberes»?", o: ["I made my homework.", "I did my homework."], c: 1, why: "do homework / housework." },
        { q: "¿Cuál significa «cogí un taxi»?", o: ["I took a taxi.", "I made a taxi."], c: 0, why: "take a taxi / a bus." },
        { q: "¿Cuál significa «me duché»?", o: ["I had a shower.", "I made a shower."], c: 0, why: "have a shower (o take, en americano)." },
        { q: "¿Cuál significa «ganar dinero»?", o: ["make money", "win money"], c: 0, why: "make money trabajando; win money en un concurso o la lotería." },
        { q: "¿Cuál significa «hacer un esfuerzo»?", o: ["do an effort", "make an effort"], c: 1, why: "make an effort." },
        { q: "¿Cuál significa «la punta del iceberg»?", o: ["the top of the iceberg", "the tip of the iceberg"], c: 1, why: "tip = punta. El idiom es fijo." }
      ] },

    { id: "adverbios-c1", type: "mcq", icon: "📈", label: "Elige", level: "C1",
      title: "highly, deeply, bitterly, fully, utterly",
      options: ["highly", "deeply", "bitterly", "fully", "utterly"],
      items: [
        { q: "It's ___ unlikely that the train will arrive on time.", c: 0, why: "highly unlikely." },
        { q: "We are ___ concerned about the rise in prices.", c: 1, why: "deeply concerned." },
        { q: "The fans were ___ disappointed by the result.", c: 2, why: "bitterly disappointed." },
        { q: "I'm ___ aware of the risks.", c: 3, why: "fully aware." },
        { q: "That idea is ___ ridiculous.", c: 4, why: "utterly + adjetivo extremo." },
        { q: "This restaurant comes ___ recommended.", c: 0, why: "highly recommended." },
        { q: "It was a ___ cold night in January.", c: 2, why: "bitterly cold." },
        { q: "She was ___ moved by the letter.", c: 1, why: "deeply moved: profundamente emocionada." }
      ] },

    { id: "adverbios-typed", type: "typed", icon: "✏️", label: "Completa", level: "C1",
      title: "Intensifica con precisión",
      intro: "Escribe un adverbio que forme collocation con el adjetivo.",
      items: [
        { pre: "After the marathon I was", post: "exhausted.", a: ["utterly", "absolutely", "completely", "totally"], show: "utterly", why: "Adjetivo extremo: utterly / absolutely, no very." },
        { pre: "She's a", post: "qualified engineer.", a: ["highly"], show: "highly", why: "highly qualified." },
        { pre: "Two people were", post: "injured in the accident.", a: ["seriously", "badly", "critically", "severely"], show: "seriously", why: "seriously / badly injured." },
        { pre: "The internet connection is", post: "slow today.", a: ["painfully", "incredibly", "really", "extremely", "terribly"], show: "painfully", why: "painfully slow suena muy natural." },
        { pre: "I", post: "believe we should change the plan.", a: ["strongly", "firmly", "really", "honestly"], show: "strongly", why: "strongly / firmly believe." },
        { pre: "These traditions are", post: "rooted in the culture.", a: ["deeply", "firmly"], show: "deeply", why: "deeply rooted." }
      ] },

    { id: "sustantivos", type: "typed", icon: "🧱", label: "Completa", level: "C1",
      title: "Sustantivo + sustantivo y verbos académicos",
      intro: "Escribe una sola palabra.",
      items: [
        { pre: "I have a job", post: "tomorrow at nine.", a: ["interview"], show: "interview", why: "a job interview." },
        { pre: "We were stuck in a traffic", post: "for an hour.", a: ["jam"], show: "jam", why: "a traffic jam." },
        { pre: "The audience gave her a round of", post: ".", a: ["applause"], show: "applause", why: "a round of applause." },
        { pre: "Finding that flat was a real stroke of", post: ".", a: ["luck"], show: "luck", why: "a stroke of luck." },
        { pre: "The study", post: "the conclusion that sleep affects memory.", a: ["drew", "reached"], show: "drew", why: "draw / reach a conclusion." },
        { pre: "We worked all weekend to", post: "the deadline.", a: ["meet"], show: "meet", why: "meet a deadline (miss a deadline)." },
        { pre: "Scientists have", post: "a breakthrough in cancer research.", a: ["made", "achieved"], show: "made", why: "make a breakthrough." },
        { pre: "Rising sea levels", post: "a serious threat to coastal towns.", a: ["pose"], show: "pose", why: "pose a threat." }
      ] },

    { id: "idioms-c1", type: "mcq", icon: "🧠", label: "Elige", level: "C1",
      title: "Idioms avanzados",
      items: [
        { q: "With three jobs and a baby, I think he's ___ .", o: ["bitten off more than he can chew", "eaten more than he can bite", "taken a bigger bite", "chewed off too much"], c: 0, why: "bite off more than you can chew." },
        { q: "These complaints are just ___ ; the real problem is much bigger.", o: ["the tip of the iceberg", "the top of the iceberg", "the point of the iceberg", "the peak of the ice"], c: 0, why: "the tip of the iceberg." },
        { q: "Losing that job was ___ : I found a much better one.", o: ["a blessing in disguise", "a blessing in costume", "a hidden blessing", "a blessed disguise"], c: 0, why: "a blessing in disguise." },
        { q: "Stop ___ and tell me what really happened.", o: ["beating about the bush", "hitting around the tree", "going round the branches", "walking by the bush"], c: 0, why: "beat about (o around) the bush. No calques «andarse por las ramas»." },
        { q: "When he forgot my birthday again, that was ___ .", o: ["the last straw", "the last drop", "the full glass", "the final drop"], c: 0, why: "the last straw (la gota que colma el vaso)." },
        { q: "The builders ___ and now the roof leaks.", o: ["cut corners", "cut edges", "turned corners", "cut angles"], c: 0, why: "cut corners." },
        { q: "You ___ : that's exactly the problem.", o: ["hit the nail on the head", "gave in the nail", "hit the head of the nail", "nailed the head"], c: 0, why: "hit the nail on the head: dar en el clavo." }
      ] },

    { id: "idioms-c1-typed", type: "typed", icon: "✏️", label: "Completa", level: "C1",
      title: "Completa el idiom",
      intro: "Escribe la palabra que falta.",
      items: [
        { pre: "She always goes the extra", post: "for her clients.", a: ["mile"], show: "mile", why: "go the extra mile." },
        { pre: "Who let the cat out of the", post: "? It was supposed to be a surprise.", a: ["bag"], show: "bag", why: "let the cat out of the bag." },
        { pre: "It'll be cheaper in the long", post: ".", a: ["run"], show: "run", why: "in the long run." },
        { pre: "Before we start, let's make sure we're all on the same", post: ".", a: ["page"], show: "page", why: "on the same page." },
        { pre: "Not replying for a week is a red", post: ".", a: ["flag"], show: "flag", why: "a red flag." },
        { pre: "Missing the train turned out to be a blessing in", post: ".", a: ["disguise"], show: "disguise", why: "a blessing in disguise." }
      ] },

    { id: "part1-c1", type: "mcq", icon: "📋", label: "Formato examen", level: "C1", exam: "C1 Advanced · Use of English Part 1",
      title: "Multiple-choice cloze avanzado",
      intro: "Elige la palabra que forma la collocation correcta.",
      items: [
        { q: "The government has come under ___ criticism for the new law.", o: ["heavy", "strong", "thick", "tough"], c: 0, why: "come under heavy criticism." },
        { q: "The researchers ___ out a series of experiments.", o: ["carried", "made", "took", "held"], c: 0, why: "carry out experiments." },
        { q: "It is ___ unlikely that the results are accurate.", o: ["highly", "deeply", "greatly", "strongly"], c: 0, why: "highly unlikely." },
        { q: "The issue has become a ___ of contention between the two parties.", o: ["bone", "point", "stone", "root"], c: 0, why: "a bone of contention." },
        { q: "The scheme ___ a serious threat to wildlife.", o: ["poses", "makes", "puts", "does"], c: 0, why: "pose a threat." },
        { q: "She was ___ opposed to the idea.", o: ["bitterly", "heavily", "highly", "deeply"], c: 0, why: "bitterly opposed (también strongly)." },
        { q: "The company has ___ great strides in reducing waste.", o: ["made", "taken", "done", "given"], c: 0, why: "make great strides: avanzar mucho." },
        { q: "His comments ___ a few eyebrows at the meeting.", o: ["raised", "lifted", "rose", "put up"], c: 0, why: "raise eyebrows: causar sorpresa o desaprobación." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["Can I ask you a question?"], why: "ask a question." },
        { a: ["We need to weigh up the pros and cons."], why: "weigh up the pros and cons." },
        { a: ["It's highly unlikely that she'll come."], why: "highly unlikely + that." },
        { a: ["I think I've bitten off more than I can chew."], why: "bite – bit – bitten." },
        { a: ["This is just the tip of the iceberg."], why: "the tip of the iceberg." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Qué sustantivo NO va con make?", o: ["a photo", "a mistake", "a decision", "a noise"], c: 0, why: "take a photo." },
        { q: "¿Qué sustantivo NO va con do?", o: ["a question", "the shopping", "research", "your best"], c: 0, why: "ask a question." },
        { q: "¿Qué sustantivo NO va con heavy?", o: ["coffee", "rain", "traffic", "smoker"], c: 0, why: "strong coffee." },
        { q: "¿Qué adjetivo NO va con highly?", o: ["cold", "unlikely", "qualified", "recommended"], c: 0, why: "bitterly cold." },
        { q: "¿Qué binomio está en el orden incorrecto?", o: ["cons and pros", "sooner or later", "ups and downs", "peace and quiet"], c: 0, why: "pros and cons." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "My first conference talk",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "Last spring I {0} my first talk at an international conference. I had {1} a lot of research, but I was terrified. To {2} the ice, I started with a joke, and to my surprise everybody laughed. People {3} close attention and asked lots of good {4}. Afterwards a colleague {5} a photo of me with the organisers. Looking back, my fear of public speaking was a blessing in {6}: it forced me to prepare thoroughly.",
      gaps: [
        { a: ["gave"], show: "gave" },
        { a: ["done|carried"], show: "done" },
        { a: ["break"], show: "break" },
        { a: ["paid"], show: "paid" },
        { a: ["questions"], show: "questions" },
        { a: ["took"], show: "took" },
        { a: ["disguise"], show: "disguise" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "Can I make you a question?", ok: false, fix: "Can I ask you a question?" },
        { s: "We took a lot of photos.", ok: true },
        { s: "Please put attention.", ok: false, fix: "Please pay attention." },
        { s: "She gave a great talk.", ok: true },
        { s: "There was strong rain all night.", ok: false, fix: "There was heavy rain all night." },
        { s: "I'd like a strong coffee.", ok: true },
        { s: "He did a mistake.", ok: false, fix: "He made a mistake." },
        { s: "I learnt it by heart.", ok: true },
        { s: "the cons and pros", ok: false, fix: "the pros and cons" },
        { s: "It's highly unlikely.", ok: true },
        { s: "I was very exhausted.", ok: false, fix: "I was utterly exhausted." },
        { s: "It was a piece of cake.", ok: true },
        { s: "This is the top of the iceberg.", ok: false, fix: "This is the tip of the iceberg." },
        { s: "We need to make a decision.", ok: true },
        { s: "We need to take a decision.", ok: true },
        { s: "I made my homework.", ok: false, fix: "I did my homework." },
        { s: "the most majority of people", ok: false, fix: "the vast majority of people" },
        { s: "She's deeply concerned.", ok: true },
        { s: "I assisted the meeting.", ok: false, fix: "I attended the meeting." },
        { s: "Sooner or later, it'll happen.", ok: true }
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Tu primera reunión en Londres",
      intro: "Empiezas en una empresa británica y te toca presentar un proyecto. Elige siempre la frase más natural.",
      nodes: [
        { text: "Llegas a la sala. Nadie habla y hay tensión. Dices:",
          o: [
            { t: "Shall I start with a quick joke to break the ice?", ok: true, fb: "Todos sonríen. Buen comienzo." },
            { t: "Shall I start with a joke to broke the hielo?", fb: "Mezcla rara: break the ice." },
            { t: "Shall I start with a joke to melt the ice?", fb: "Se entiende, pero el idiom es break the ice." }
          ] },
        { text: "Tu jefa te pide que expliques el plan. Empiezas:",
          o: [
            { t: "I'd like to give a short presentation about the project.", ok: true, fb: "«Go ahead», dice ella." },
            { t: "I'd like to make a short talk about the project.", fb: "make a talk es un calco: give a talk." },
            { t: "I'd like to do a short talk.", fb: "do a talk suena raro: give a talk." }
          ] },
        { text: "Alguien te interrumpe con una duda. Respondes:",
          o: [
            { t: "Good question. Could you hold that thought for a second?", ok: true, fb: "Él asiente. Controlas la reunión." },
            { t: "Good question. You made a good question.", fb: "ask a question, no make." },
            { t: "Wait, put attention first.", fb: "Brusco y calcado: pay attention." }
          ] },
        { text: "Presentas los inconvenientes del plan:",
          o: [
            { t: "Let's weigh up the pros and cons.", ok: true, fb: "Claro y natural." },
            { t: "Let's see the cons and pros.", fb: "El orden es fijo: pros and cons." },
            { t: "Let's see the positives and the contras.", fb: "Calco: pros and cons." }
          ] },
        { text: "Al final, tu jefa pregunta si el plazo es realista. Es casi imposible:",
          o: [
            { t: "To be honest, it's highly unlikely we'll meet that deadline.", ok: true, fb: "«Thanks for being honest.» Te ganas su confianza." },
            { t: "Honestly, it's very improbable we'll reach that deadline.", fb: "Se entiende, pero highly unlikely y meet a deadline son lo natural." },
            { t: "It's a piece of cake.", fb: "Justo lo contrario de lo que querías decir." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Tu jefa te pide que presentes también en la reunión con el cliente." },
        { max: 2, text: "🎉 Buena primera impresión, con algún calco perdonable." },
        { max: 99, text: "☕ La reunión acaba algo confusa. Repasa las collocations y vuelve a intentarlo." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "C1",
      title: "Una experiencia que salió mejor de lo esperado",
      intro: "Escribe cinco o seis frases sobre algo que parecía un problema y acabó siendo positivo.",
      checklist: [
        "He usado al menos tres collocations verbo + sustantivo (make a decision, take a risk, pay attention…).",
        "He usado un adjetivo + sustantivo preciso (heavy rain, deep sadness, a serious mistake).",
        "He usado un adverbio + adjetivo (highly unlikely, bitterly disappointed, deeply moved).",
        "He incluido un binomio (sooner or later, ups and downs).",
        "Reto C1: he incluido un idiom como a blessing in disguise o bite off more than I could chew, sin forzarlo."
      ],
      plan: [
        "Presenta la situación y el problema.",
        "Cuenta qué decisión tomaste y qué riesgo corriste.",
        "Explica cómo acabó y qué aprendiste."
      ],
      words: [80, 130],
      model: "Two years ago I made a decision that everyone thought was a serious mistake: I left a stable job to go freelance. At first I was bitterly disappointed; work was scarce and I had bitten off more than I could chew with a huge design project. However, I paid close attention to what clients needed, took a few risks and slowly built a reputation. There were plenty of ups and downs, but leaving that job turned out to be a blessing in disguise. Sooner or later, I would have had to take the leap anyway." },

    { id: "redacta", type: "write", icon: "📧", label: "Redacción", level: "B2", exam: "B2 First · Writing Part 2 (artículo)",
      title: "¿Clases online o presenciales?",
      genre: "Artículo", words: [140, 190], minutes: 30,
      task: "Una revista de estudiantes pide artículos con el título «Online or face-to-face classes?». Escribe un artículo con ventajas e inconvenientes y tu opinión.",
      plan: [
        "Título llamativo y una pregunta al lector.",
        "Ventajas de las clases online (take notes, save time).",
        "Inconvenientes (pay attention, make friends).",
        "Conclusión con tu opinión (on the other hand, in the long run)."
      ],
      useful: ["weigh up the pros and cons", "it's hard to pay attention", "make friends", "take part in discussions", "on the other hand", "in the long run"],
      checklist: [
        "Collocations correctas: pay attention, make friends, take part, ask questions.",
        "Ningún calco: make a question ✗, put attention ✗, assist a class ✗.",
        "Al menos un binomio y un conector idiomático (on the other hand).",
        "Registro semiformal y título."
      ],
      model: "Online or face-to-face: which works best?\n\nHave you ever tried to pay attention to a two-hour lecture from your sofa? Online classes have become part of everyday life, so it's worth weighing up the pros and cons.\n\nOn the plus side, online lessons save a great deal of time. You don't get stuck in heavy traffic, and you can take notes comfortably at home. Recorded classes also let you watch difficult parts again.\n\nOn the other hand, it's much harder to stay focused when your phone is next to you. It's also difficult to make friends or take part in a real discussion through a screen, and many students feel too shy to ask questions.\n\nIn my view, a mix of both is the answer. Online classes are ideal for theory, but in the long run nothing replaces meeting people face to face.",
      next: "reescribe el artículo como un informe formal para la dirección del centro." }
  ],

  path: [
    { title: "Verbos que van juntos", level: "B2", desc: "make, do, take, have, give, pay", steps: [{ ex: "descubre", pre: true }, { t: "que-es" }, { t: "verbos" }, { ex: "verbos-b2" }, { ex: "verbos-match" }, { ex: "calcos" }] },
    { title: "Adjetivo + sustantivo", level: "B2", desc: "heavy rain, strong coffee, the vast majority", steps: [{ t: "adjetivos" }, { ex: "adjetivos-b2" }, { ex: "adjetivos-typed" }] },
    { title: "Idioms B2 y binomios", level: "B2", desc: "by heart, break the ice, pros and cons", steps: [{ t: "idioms-b2" }, { ex: "idioms-b2" }, { ex: "idioms-match" }, { t: "binomios" }, { ex: "binomios" }] },
    { title: "Pronunciación", level: "B2", desc: "Bloques, and débil y acento de compuestos", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "part1-b2" }, { ex: "gemelas" }, { ex: "redacta" }] },
    { title: "Intensificadores", level: "C1", desc: "highly unlikely, bitterly disappointed", steps: [{ t: "adverbios" }, { ex: "adverbios-c1" }, { ex: "adverbios-typed" }] },
    { title: "Compuestos y lenguaje académico", level: "C1", desc: "traffic jam, draw a conclusion, pose a threat", steps: [{ t: "sustantivos" }, { ex: "sustantivos" }] },
    { title: "Idioms C1", level: "C1", desc: "the tip of the iceberg, a blessing in disguise", steps: [{ t: "idioms-c1" }, { ex: "idioms-c1" }, { ex: "idioms-c1-typed" }, { ex: "ordena" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "part1-c1" }, { ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "londres", icon: "💼", title: "Tu primera reunión en Londres", desc: "Cinco decisiones para presentar un proyecto sin calcos.",
      steps: [{ ex: "historia" }] },
    { id: "anticalcos", icon: "🧹", title: "Brigada anticalcos", desc: "Una editorial te contrata para limpiar los textos de un redactor novato.",
      steps: [
        { say: "Bienvenido a la <b>brigada</b>. Nuestro redactor piensa en español y escribe en inglés. Primero, calienta: une cada verbo con su sustantivo." },
        { ex: "verbos-match" },
        { say: "Ahora los textos. Cada frase tiene un calco. Encuéntralo." },
        { ex: "detective" },
        { say: "El cliente dicta en castellano. Nada de make a question." },
        { ex: "calcos" },
        { say: "Última prueba: sesenta segundos contra el reloj." },
        { ex: "contrarreloj" },
        { say: "Texto impecable. El redactor novato te pide su lista de collocations." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "part1-b2" }, { ex: "part1-c1" }, { ex: "cloze" }] }
});
