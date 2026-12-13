/* Unidad: False friends & confusing words (B2 con extensión a C1).
   Fuentes del temario: Common Mistakes at First Certificate; English Vocabulary in Use
   Upper-intermediate y Advanced. Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "falsefriends",
  title: "False friends & confusing words",
  subtitle: "Falsos amigos y palabras que se confunden",
  block: "Palabra",
  icon: "🎭",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    attend: "əˈtend", actually: "ˈæktʃuəli", eventually: "ɪˈventʃuəli", career: "kəˈrɪə", degree: "dɪˈɡriː",
    embarrassed: "ɪmˈbærəst", library: "ˈlaɪbrəri", trait: "treɪt", notorious: "nəʊˈtɔːriəs", resume: "rɪˈzjuːm",
    sensible: "ˈsensəbl", sensitive: "ˈsensətɪv", relatives: "ˈrelətɪvz", average: "ˈævərɪdʒ",
    affect: "əˈfekt", effect: "ɪˈfekt", economical: "ˌiːkəˈnɒmɪkl", principle: "ˈprɪnsəpl"
  },

  theory: [
    { id: "falsos", level: "B2", title: "Los falsos amigos clásicos", html: `
      <p>Se parecen al español, pero significan otra cosa. El error no se nota en la gramática: se nota en la cara de quien te escucha.</p>
      <table class="grid">
        <tr><th>Palabra inglesa</th><th>Significa</th><th>Para lo que querías decir</th></tr>
        <tr><td>assist</td><td>ayudar (formal)</td><td>asistir a clase / una boda → <b>attend</b>: <span class="en">I attended the wedding.</span> (sin <i>to</i>)</td></tr>
        <tr><td>actually</td><td>en realidad, de hecho</td><td>actualmente → <b>currently / at the moment / nowadays</b></td></tr>
        <tr><td>eventually</td><td>al final, con el tiempo</td><td>eventualmente, quizá → <b>possibly / if necessary</b></td></tr>
        <tr><td>sensible</td><td>sensato</td><td>sensible → <b>sensitive</b></td></tr>
        <tr><td>embarrassed</td><td>avergonzado</td><td>embarazada → <b>pregnant</b></td></tr>
        <tr><td>constipated</td><td>estreñido</td><td>constipado → <b>have a cold</b></td></tr>
        <tr><td>library</td><td>biblioteca</td><td>librería → <b>bookshop</b></td></tr>
        <tr><td>carpet</td><td>moqueta, alfombra</td><td>carpeta → <b>folder</b></td></tr>
        <tr><td>career</td><td>trayectoria profesional</td><td>carrera universitaria → <b>degree</b>: <span class="en">I did a degree in Translation.</span></td></tr>
        <tr><td>argument</td><td>discusión, pelea</td><td>argumento de una película → <b>plot</b></td></tr>
        <tr><td>discussion</td><td>debate tranquilo</td><td>discusión, pelea → <b>argument / row</b></td></tr>
        <tr><td>introduce</td><td>presentar (a alguien)</td><td>introducir algo en → <b>put in / insert</b></td></tr>
        <tr><td>molest</td><td>abusar sexualmente</td><td>molestar → <b>bother / annoy</b></td></tr>
        <tr><td>pretend</td><td>fingir</td><td>pretender → <b>intend / mean to / aim to</b></td></tr>
        <tr><td>exit</td><td>salida</td><td>éxito → <b>success</b></td></tr>
        <tr><td>realise</td><td>darse cuenta</td><td>realizar → <b>carry out / do / make</b></td></tr>
      </table>
      <p>Ojo con <i>molest</i> y <i>embarrassed</i>: son los dos que más risas (o silencios) provocan.</p>` },
    { id: "tuyos", level: "B2", title: "Tus propios falsos amigos", html: `
      <p>Estos salieron en tus clases. Son menos famosos, pero tan traicioneros como los clásicos:</p>
      <ul>
        <li><b>notorious</b> es famoso <i>por algo malo</i>. Para «notorio, llamativo» → <span class="en">noticeable, striking</span>: <span class="en">There's a <b>noticeable</b> difference.</span></li>
        <li><b>retake</b> es volver a hacer un examen. Para «retomar» → <span class="en"><b>resume</b>, get back to</span>: <span class="en">I'll get back to my thesis in May.</span></li>
        <li><b>conform</b> es someterse a una norma. Para «estar conformado por» → <span class="en">be <b>made up of</b>, consist of</span>.</li>
        <li><b>familiar</b> es conocido. Para «familiares» → <span class="en"><b>relatives</b>, family members</span>; la familia política, <span class="en">in-laws</span>.</li>
        <li><b>punctuation</b> son los signos ortográficos. Para «puntuación, nota» → <span class="en"><b>score</b>, rating</span>; en el colegio, <span class="en">marks</span> (RU) o <span class="en">grades</span> (EE. UU.).</li>
        <li><b>impregnated</b> significa también «dejar embarazada». La luz que lo empapa todo: <span class="en"><b>soaked in</b> light, imbued with</span>.</li>
        <li><b>treat</b> es un capricho o tratar. «Rasgo» → <span class="en"><b>trait</b></span>. «Media» de notas → <span class="en"><b>average</b></span>, no <s>meme</s>.</li>
        <li>«En comparación» → <span class="en"><b>in comparison</b></span>, no <s>in compression</s>. «La gran mayoría» → <span class="en">the vast majority</span>, no <s>the most majority part</s>.</li>
      </ul>` },
    { id: "pares", level: "B2", title: "Pares que el español junta en un solo verbo", html: `
      <table class="grid">
        <tr><th>Español</th><th>Inglés</th><th>Clave</th></tr>
        <tr><td>hacer</td><td><b>make</b> / <b>do</b></td><td>make = crear, producir (<i>a mistake, a decision, a cake, noise</i>). do = tareas y actividades (<i>homework, the washing-up, a degree, your best, research</i>).</td></tr>
        <tr><td>decir</td><td><b>say</b> / <b>tell</b></td><td>tell + persona: <span class="en">tell me</span>. say + lo dicho: <span class="en">say hello</span>, <span class="en">say something to her</span>. Nunca <s>say me</s>.</td></tr>
        <tr><td>hablar</td><td><b>speak</b> / <b>talk</b></td><td>speak: idiomas y contextos formales (<i>speak English</i>). talk: conversación (<i>talk to a friend, talk about</i>).</td></tr>
        <tr><td>prestar</td><td><b>lend</b> / <b>borrow</b></td><td>lend = dar prestado; borrow = pedir prestado: <span class="en">Can I borrow your pen? / Can you lend me your pen?</span></td></tr>
        <tr><td>recordar</td><td><b>remember</b> / <b>remind</b></td><td>remind + persona: <span class="en">Remind me to call her.</span> / <span class="en">She reminds me of my aunt.</span></td></tr>
        <tr><td>robar</td><td><b>steal</b> / <b>rob</b></td><td>steal + cosa: <span class="en">They stole my bike.</span> rob + persona o lugar: <span class="en">They robbed a bank.</span></td></tr>
        <tr><td>ganar</td><td><b>win</b> / <b>earn</b></td><td>win un premio o partido; earn dinero trabajando.</td></tr>
        <tr><td>perder</td><td><b>lose</b> / <b>miss</b></td><td>lose las llaves o un partido; miss el tren, una clase o a una persona.</td></tr>
        <tr><td>traer / llevar</td><td><b>bring</b> / <b>take</b></td><td>bring hacia donde estoy; take hacia otro sitio.</td></tr>
      </table>
      <p>Y dos adjetivos: <b>fun</b> (divertido, que lo pasas bien) / <b>funny</b> (gracioso, que da risa). <b>bored</b> (aburrido, lo que sientes) / <b>boring</b> (aburrido, lo que provoca). <span class="en">I'm bored because the film is boring.</span></p>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: los falsos amigos también se pronuncian distinto", html: `
      <p>Muchos falsos amigos fallan dos veces: en el significado y en el acento, porque el español te arrastra a su sílaba tónica.</p>
      <table class="grid">
        <tr><th>Palabra</th><th>IPA</th><th>Fíjate</th></tr>
        <tr><td><span class="en">career</span> <button class="spk" data-say="career">🔊</button></td><td>/kəˈrɪə/</td><td>Acento al final, como <i>Korea</i>. No «cárier».</td></tr>
        <tr><td><span class="en">degree</span> <button class="spk" data-say="a degree in Translation">🔊</button></td><td>/dɪˈɡriː/</td><td>Acento en la segunda, <i>ee</i> larga.</td></tr>
        <tr><td><span class="en">actually</span> <button class="spk" data-say="actually">🔊</button></td><td>/ˈæktʃuəli/</td><td>«ákchuali», con /tʃ/.</td></tr>
        <tr><td><span class="en">eventually</span> <button class="spk" data-say="eventually">🔊</button></td><td>/ɪˈventʃuəli/</td><td>Acento en <i>ven</i>.</td></tr>
        <tr><td><span class="en">library</span> <button class="spk" data-say="library">🔊</button></td><td>/ˈlaɪbrəri/</td><td>«láibrari», el diptongo /aɪ/.</td></tr>
        <tr><td><span class="en">embarrassed</span> <button class="spk" data-say="I was so embarrassed.">🔊</button></td><td>/ɪmˈbærəst/</td><td>-ed suena /t/; acento en <i>bar</i>.</td></tr>
        <tr><td><span class="en">trait</span> / <span class="en">treat</span> <button class="spk" data-say="trait. treat.">🔊</button></td><td>/treɪt/ – /triːt/</td><td>Diptongo /eɪ/ frente a /iː/ larga.</td></tr>
        <tr><td><span class="en">mean</span> / <span class="en">meme</span> <button class="spk" data-say="mean. meme.">🔊</button></td><td>/miːn/ – /miːm/</td><td>Cierra con la lengua (n), no con los labios (m).</td></tr>
        <tr><td><span class="en">affect</span> / <span class="en">effect</span> <button class="spk" data-say="affect. effect.">🔊</button></td><td>/əˈfekt/ – /ɪˈfekt/</td><td>Casi iguales: se distinguen por el contexto.</td></tr>
        <tr><td><span class="en">sensible</span> / <span class="en">sensitive</span> <button class="spk" data-say="sensible. sensitive.">🔊</button></td><td>/ˈsensəbl/ – /ˈsensətɪv/</td><td>Acento en la primera; la <i>-ible</i> se reduce a /əbl/.</td></tr>
      </table>
      <p class="muted">La voz es la sintética de tu navegador: sirve para entrenar el oído, no como modelo fino de acento.</p>` },
    { id: "c1pares", level: "C1", title: "Pares sutiles de nivel C1", html: `
      <ul>
        <li><b>affect</b> (verbo) / <b>effect</b> (sustantivo): <span class="en">The noise <b>affects</b> my sleep. It has a bad <b>effect</b> on me.</span> (<i>effect</i> como verbo = provocar: <span class="en">effect change</span>.)</li>
        <li><b>economic</b> (de la economía) / <b>economical</b> (que ahorra): <span class="en">economic growth</span>, <span class="en">an economical car</span>.</li>
        <li><b>historic</b> (que hace historia) / <b>historical</b> (del pasado, sobre historia): <span class="en">a historic victory</span>, <span class="en">a historical novel</span>.</li>
        <li><b>principal</b> (principal; director de colegio) / <b>principle</b> (principio moral o científico): <span class="en">It's a matter of <b>principle</b>.</span></li>
        <li><b>rise</b> (subir, intransitivo: rise – rose – risen) / <b>raise</b> (subir algo, transitivo: raise – raised): <span class="en">Prices <b>rose</b>. They <b>raised</b> prices.</span> En el trabajo: <span class="en">a pay <b>rise</b></span> (RU).</li>
        <li><b>lie</b> (tumbarse: lie – lay – lain) / <b>lay</b> (poner, colocar algo: lay – laid – laid): <span class="en">I <b>lay</b> down for an hour. She <b>laid</b> the baby on the bed.</span> (lie = mentir: lie – lied – lied.)</li>
        <li><b>sensible</b> / <b>sensitive</b> / <b>sensitivity</b>, y <b>actually</b> / <b>in fact</b> / <b>currently</b>: a C1 se espera además que no abuses de <i>actually</i> como muletilla.</li>
      </ul>` },
    { id: "calcos", level: "C1", title: "Calcos de verbo con preposición", html: `
      <ul>
        <li>asistir a → <span class="en"><b>attend</b> a class</span>, sin <i>to</i>. <s>assist to</s>.</li>
        <li>llevar a cabo → <span class="en"><b>carry out</b> experiments</span>, no <s>carry experiments</s> ni <s>realise experiments</s>.</li>
        <li>profundizar en → <span class="en"><b>go deeper into</b>, go into detail about</span>.</li>
        <li>ten cuidado con → <span class="en"><b>watch out for</b>, beware of</span>. <i>Take care</i> es «cuídate».</li>
        <li>casarse con → <span class="en">get married <b>to</b>, marry someone</span>.</li>
        <li>por aquí (en un chat) → <span class="en">talk <b>here</b> / on this channel</span>.</li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce qué significa la palabra.",
      items: [
        { ex: ["I'll attend the meeting, but I can't assist you with the report.", "A nurse assisted the surgeon."],
          q: "¿Qué significa assist?",
          o: ["Ayudar", "Estar presente", "Mirar"], c: 0,
          why: "assist = ayudar. Para «estar presente» se usa attend." },
        { ex: ["He seems shy, but he's actually very funny.", "Actually, I've changed my mind."],
          q: "¿Qué significa actually?",
          o: ["En realidad", "Actualmente", "Rápidamente"], c: 0,
          why: "actually corrige o matiza: «en realidad». Actualmente es currently." },
        { ex: ["We waited for hours, but eventually the bus arrived.", "If you keep practising, you'll eventually get it."],
          q: "¿Qué significa eventually?",
          o: ["Al final, tras un tiempo", "Quizá, según el caso", "De vez en cuando"], c: 0,
          why: "eventually = finalmente. «Eventualmente» en el sentido de «tal vez» es possibly." }
      ] },

    { id: "falsos-b2", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "Elige la palabra que encaja",
      items: [
        { q: "About two hundred people ___ the conference.", o: ["attended", "assisted", "assisted to", "attended to"], c: 0, why: "Asistir a = attend, sin preposición." },
        { q: "She's ___ working on a novel.", o: ["currently", "actually", "eventually", "presently to"], c: 0, why: "Actualmente = currently." },
        { q: "I did a ___ in Economics at Salamanca.", o: ["degree", "career", "race", "carrier"], c: 0, why: "Carrera universitaria = degree. career es la trayectoria profesional." },
        { q: "Don't be so ___ — it was only a joke!", o: ["sensitive", "sensible", "sensitivity", "sensibly"], c: 0, why: "Susceptible, sensible a las críticas = sensitive." },
        { q: "It would be ___ to book in advance.", o: ["sensible", "sensitive", "sensibility", "sensational"], c: 0, why: "Sensato = sensible." },
        { q: "I went to the ___ to buy a present.", o: ["bookshop", "library", "bookcase", "librarian"], c: 0, why: "En la library se piden prestados libros; se compran en la bookshop." },
        { q: "I'm sorry to ___ you, but could you move your car?", o: ["bother", "molest", "disturb with", "annoy at"], c: 0, why: "molest es abuso sexual. Molestar = bother." },
        { q: "The film was a huge ___ .", o: ["success", "exit", "exito", "succeed"], c: 0, why: "Éxito = success. exit es la salida." }
      ] },

    { id: "falsos-match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada falso amigo con su significado real",
      intro: "Toca una palabra inglesa y luego su traducción correcta.",
      pairs: [
        ["embarrassed", "avergonzado"], ["constipated", "estreñido"], ["carpet", "moqueta"], ["pretend", "fingir"],
        ["argument", "discusión, pelea"], ["realise", "darse cuenta"]
      ] },

    { id: "traduce", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "No te dejes engañar",
      intro: "Traduce al inglés. La palabra «parecida» casi nunca es la buena.",
      items: [
        { src: "Asistí a la boda de su hermana.", a: ["i (attended|went to) (his|her|their) sister 's wedding"], show: "I attended her sister's wedding.", why: "attend sin to; assist es ayudar." },
        { src: "Actualmente trabajo desde casa.", a: ["(currently|at the moment|nowadays|these days) i (work|am working) (from|at) home", "i (am )?currently (work|working) (from|at) home", "i (work|am working) (from|at) home (at the moment|nowadays|these days)"], show: "I'm currently working from home.", why: "Actualmente = currently / at the moment." },
        { src: "Estoy constipado.", a: ["i (have|have got|'ve got) a cold", "i am ill with a cold"], show: "I've got a cold.", why: "constipated es estreñido." },
        { src: "Estudié la carrera de Traducción.", a: ["i (did|studied|took) a degree in translation", "i (did|studied) translation at (university|uni)", "i (have )?(a|my) degree (is )?in translation", "i studied translation"], show: "I did a degree in Translation.", why: "Carrera = degree." },
        { src: "Pretendo terminar la tesis este año.", a: ["i (intend|mean|aim|plan|am planning|hope) to (finish|complete) my (thesis|dissertation) this year"], show: "I intend to finish my thesis this year.", why: "pretend es fingir; pretender = intend / aim to." },
        { src: "Tuvieron una discusión muy fuerte.", a: ["they had a (huge|big|terrible|massive|really bad|serious|heated|blazing|furious) (argument|row|fight)"], show: "They had a huge argument.", why: "Discusión con enfado = argument / row." },
        { src: "Me dio mucha vergüenza.", a: ["i was (so|really|very) embarrassed", "i felt (so|really|very) embarrassed", "it was (so|really|very) embarrassing"], show: "I was really embarrassed.", why: "embarrassed = avergonzado; embarazada es pregnant." }
      ] },

    { id: "tuyos", type: "mcq", icon: "🪞", label: "Tus errores", level: "B2",
      title: "Lo que salió en clase",
      items: [
        { q: "Patience is her best personality ___ .", o: ["trait", "treat", "trade", "treaty"], c: 0, why: "Rasgo = trait /treɪt/." },
        { q: "There's a ___ difference between the two versions.", o: ["noticeable", "notorious", "notary", "noticing"], c: 0, why: "notorious es famoso por algo malo." },
        { q: "I'll ___ my thesis after the summer.", o: ["get back to", "retake", "retire", "return"], c: 0, why: "Retomar = get back to / resume. retake es repetir un examen." },
        { q: "The committee is ___ six experts.", o: ["made up of", "conformed by", "conform of", "formed of by"], c: 0, why: "Estar formado por = be made up of / consist of." },
        { q: "All my ___ came to the wedding.", o: ["relatives", "familiars", "parents-in-law's", "familiar's"], c: 0, why: "Familiares = relatives." },
        { q: "The app has a 4.8 ___ on the store.", o: ["rating", "punctuation", "puntuation", "note"], c: 0, why: "Puntuación (valoración) = rating / score." },
        { q: "I prefer subtitles to ___ .", o: ["dubbing", "doubling", "doubting", "dubing"], c: 0, why: "Doblaje = dubbing." },
        { q: "My ___ mark this term is 8.5.", o: ["average", "meme", "medium", "middle"], c: 0, why: "Nota media = average (o mean)." }
      ] },

    { id: "makedo", type: "mcq", icon: "🔨", label: "Elige", level: "B2",
      title: "make o do",
      options: ["make", "do"],
      items: [
        { q: "We all ___ mistakes.", c: 0, why: "make a mistake." },
        { q: "Can you ___ me a favour?", c: 1, why: "do someone a favour." },
        { q: "We need to ___ a decision today.", c: 0, why: "make a decision." },
        { q: "I'll ___ the washing-up.", c: 1, why: "Tareas de casa: do." },
        { q: "She wants to ___ a PhD.", c: 1, why: "do a degree / a PhD (también pursue)." },
        { q: "Don't ___ so much noise!", c: 0, why: "make noise." },
        { q: "Just ___ your best.", c: 1, why: "do your best." },
        { q: "Can we ___ an appointment for Friday?", c: 0, why: "make an appointment." }
      ] },

    { id: "pares-b2", type: "mcq", icon: "⚖️", label: "Elige", level: "B2",
      title: "say/tell, speak/talk, lend/borrow…",
      items: [
        { q: "Can you ___ me what happened?", o: ["tell", "say", "speak", "talk"], c: 0, why: "tell + persona." },
        { q: "She ___ she was tired.", o: ["said", "told", "spoke", "talked"], c: 0, why: "say sin persona detrás." },
        { q: "Could you ___ me your charger?", o: ["lend", "borrow", "leave", "loan to"], c: 0, why: "Dar prestado = lend." },
        { q: "Can I ___ your umbrella?", o: ["borrow", "lend", "lend from", "borrow to"], c: 0, why: "Pedir prestado = borrow." },
        { q: "___ me to buy milk on the way home.", o: ["Remind", "Remember", "Recall", "Remember to"], c: 0, why: "Hacer recordar a alguien = remind." },
        { q: "Someone ___ my bike last night.", o: ["stole", "robbed", "rob", "stolen"], c: 0, why: "steal + cosa." },
        { q: "Two men ___ the bank in broad daylight.", o: ["robbed", "stole", "stolen", "steal"], c: 0, why: "rob + lugar o persona." },
        { q: "She ___ a lot more since she changed jobs.", o: ["earns", "wins", "gains to", "wins up"], c: 0, why: "Dinero por trabajo = earn." },
        { q: "Hurry up or we'll ___ the train!", o: ["miss", "lose", "loose", "lost"], c: 0, why: "Perder un transporte = miss." },
        { q: "Do you ___ English at work?", o: ["speak", "talk", "say", "tell"], c: 0, why: "Idiomas: speak." }
      ] },

    { id: "adjetivos", type: "mcq", icon: "😴", label: "Elige", level: "B2",
      title: "fun/funny, bored/boring, embarrassed/embarrassing",
      items: [
        { q: "The party was great — we had so much ___ .", o: ["fun", "funny", "funnier", "funs"], c: 0, why: "have fun = pasarlo bien." },
        { q: "He told a really ___ joke.", o: ["funny", "fun", "funnily", "funned"], c: 0, why: "Que hace reír = funny." },
        { q: "I'm ___ . Let's go out.", o: ["bored", "boring", "bore", "boredom"], c: 0, why: "Lo que sientes: -ed." },
        { q: "The lecture was incredibly ___ .", o: ["boring", "bored", "bore", "boredom"], c: 0, why: "Lo que provoca: -ing." },
        { q: "Falling over on stage was so ___ .", o: ["embarrassing", "embarrassed", "pregnant", "embarrass"], c: 0, why: "La situación avergüenza: -ing." },
        { q: "Bring the cake when you come here, and I'll ___ the plates to your flat later.", o: ["take", "bring", "carry to", "come"], c: 0, why: "Hacia otro sitio: take." }
      ] },

    { id: "huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Escribe la palabra exacta",
      intro: "Escribe una sola palabra. La pista está en español.",
      items: [
        { pre: "I", hint: "di cuenta", post: "I'd left my keys at home.", a: ["realised|realized"], show: "realised", why: "realise = darse cuenta (realized en EE. UU.)." },
        { pre: "They're going to", hint: "llevar a cabo", post: "out some experiments.", a: ["carry"], show: "carry", why: "carry out = llevar a cabo." },
        { pre: "Let me", hint: "presentar", post: "you to my colleague.", a: ["introduce"], show: "introduce", why: "introduce = presentar a alguien." },
        { pre: "Put the documents in the blue", hint: "carpeta", post: ".", a: ["folder|file"], show: "folder", why: "carpet es moqueta." },
        { pre: "The", hint: "argumento", post: "of the film is quite simple.", a: ["plot|storyline|story"], show: "plot", why: "argument es una discusión; el argumento de una obra es el plot." },
        { pre: "She's", hint: "embarazada", post: ".", a: ["pregnant|expecting"], show: "pregnant", why: "embarrassed = avergonzado." },
        { pre: "Please don't", hint: "molestar", post: "me while I'm working.", a: ["disturb|bother|interrupt"], show: "disturb", why: "molest es abuso; no molestar = don't disturb." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la palabra o frase exacta.",
      items: [
        { say: "It's an important trait.", o: ["It's an important trait.", "It's an important treat."], c: 0, why: "trait: diptongo /eɪ/." },
        { say: "What's the mean?", o: ["What's the mean?", "What's the meme?"], c: 0, why: "mean termina en /n/." },
        { say: "I want a career in law.", o: ["I want a career in law.", "I want a carrier in law.", "I want a Korea in law."], c: 0, why: "career /kəˈrɪə/: acento al final." },
        { say: "I was so embarrassed.", o: ["I was so embarrassed.", "I was so embarrassing.", "I was so embarrass."], c: 0, why: "-ed final como /t/." },
        { say: "It'll affect everyone.", o: ["It'll affect everyone.", "It'll effect everyone."], c: 0, why: "Casi suenan igual; tras will va un verbo: affect." },
        { say: "Prices rose sharply.", o: ["Prices rose sharply.", "Prices raised sharply.", "Prices rise sharply."], c: 0, why: "rose /rəʊz/, pasado de rise." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "Actually, I'm currently unemployed.", a: ["actually i am currently unemployed"], show: "Actually, I'm currently unemployed.", why: "Los dos en la misma frase: «en realidad» y «actualmente»." },
        { say: "Eventually, she got a degree in Law.", a: ["eventually she got a degree in law"], show: "Eventually, she got a degree in Law.", why: "eventually /ɪˈventʃuəli/." },
        { say: "I attended every lecture.", a: ["i attended every lecture"], show: "I attended every lecture.", why: "attended: /ɪd/ final." },
        { say: "Can I borrow your library card?", a: ["can i borrow your library card"], show: "Can I borrow your library card?", why: "library /ˈlaɪbrəri/." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "I assisted to my cousin's wedding last month.", wrong: [1, 2], fix: "I attended my cousin's wedding last month.", why: "assist to → attend." },
        { s: "My career was Biology, but I work in marketing.", wrong: [1], fix: "My degree was in Biology, but I work in marketing.", why: "Carrera universitaria = degree." },
        { s: "She said me the truth.", wrong: [1], fix: "She told me the truth.", why: "say no lleva persona detrás: tell me." },
        { s: "Can you borrow me twenty euros?", wrong: [2], fix: "Can you lend me twenty euros?", why: "Dar prestado = lend." },
        { s: "I lost the bus this morning.", wrong: [1], fix: "I missed the bus this morning.", why: "Perder un transporte = miss." },
        { s: "Please remember me to send the invoice.", wrong: [1], fix: "Please remind me to send the invoice.", why: "Hacer que alguien recuerde = remind." },
        { s: "They want to carry new experiments next year.", wrong: [3], fix: "They want to carry out new experiments next year.", why: "Llevar a cabo = carry out." },
        { s: "The party was very funny, we danced all night.", wrong: [4], fix: "The party was great fun, we danced all night.", why: "Pasarlo bien = fun; funny es gracioso." },
        { s: "Take care with people who promise easy money.", wrong: [0, 1, 2], fix: "Watch out for people who promise easy money.", why: "Ten cuidado con = watch out for / beware of." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "Can I borrow your laptop?", key: "LEND", pre: "Could", post: "your laptop?", a: ["you lend me"], show: "you lend me", why: "borrow ↔ lend me." },
        { src: "Don't let me forget to call the plumber.", key: "REMIND", pre: "Please", post: "the plumber.", a: ["remind me to (call|phone|ring)"], show: "remind me to call", why: "remind + persona + to." },
        { src: "I didn't catch the last train.", key: "MISSED", pre: "I", post: "train.", a: ["missed the last"], show: "missed the last", why: "No coger un transporte = miss." },
        { src: "We really enjoyed ourselves at the festival.", key: "FUN", pre: "We", post: "at the festival.", a: ["had (a lot of|lots of|so much|great|loads of|such) fun"], show: "had a lot of fun", why: "enjoy yourself = have fun." },
        { src: "Nobody went to the meeting on Friday.", key: "ATTENDED", pre: "The meeting on Friday", post: "anybody.", a: ["was not attended by"], show: "wasn't attended by", why: "Pasiva de attend." },
        { src: "Her new film was very successful.", key: "SUCCESS", pre: "Her new film", post: ".", a: ["was a (big |huge |great |real |massive )?success"], show: "was a huge success", why: "successful → a success." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿En cuál no estás contento con la persona?", o: ["We had a discussion about it.", "We had an argument about it."], c: 1, why: "argument implica enfado; discussion es un debate tranquilo." },
        { q: "¿En cuál la persona te parece sensata?", o: ["She's very sensitive.", "She's very sensible."], c: 1, why: "sensible = sensato." },
        { q: "¿En cuál se trata de un hecho que pasó a la historia?", o: ["It was a historic day.", "It was a historical day."], c: 0, why: "historic = histórico, memorable." },
        { q: "¿Cuál habla de un coche que gasta poco?", o: ["It's an economic car.", "It's an economical car."], c: 1, why: "economical = que ahorra." },
        { q: "¿En cuál la persona ya no está en tu vida y la echas de menos?", o: ["I miss her.", "I lost her."], c: 0, why: "miss = echar de menos; lost puede sonar a que murió o a que la perdiste de vista." },
        { q: "¿En cuál la persona finge?", o: ["He pretends to be busy.", "He intends to be busy."], c: 0, why: "pretend = fingir." }
      ] },

    { id: "c1-pares", type: "mcq", icon: "🧠", label: "Elige", level: "C1",
      title: "affect/effect, rise/raise, lie/lay y compañía",
      items: [
        { q: "The new law will ___ thousands of families.", o: ["affect", "effect", "effects", "affection"], c: 0, why: "Verbo: affect." },
        { q: "The medicine had no ___ on him.", o: ["effect", "affect", "affection", "efficiency"], c: 0, why: "Sustantivo: effect." },
        { q: "Unemployment has ___ by 2% this year.", o: ["risen", "raised", "rised", "arisen up"], c: 0, why: "Intransitivo: rise – rose – risen." },
        { q: "The government has ___ taxes again.", o: ["raised", "risen", "rose", "rised"], c: 0, why: "Transitivo (subir algo): raise." },
        { q: "I'm exhausted. I need to ___ down for a bit.", o: ["lie", "lay", "laid", "lain"], c: 0, why: "Tumbarse: lie." },
        { q: "She ___ the documents on the table.", o: ["laid", "lay", "lied", "lain"], c: 0, why: "Poner algo: lay – laid." },
        { q: "The country is going through an ___ crisis.", o: ["economic", "economical", "economy", "economics"], c: 0, why: "De la economía: economic." },
        { q: "I won't do it. It's a matter of ___ .", o: ["principle", "principal", "principles of", "principality"], c: 0, why: "Principio moral: principle." },
        { q: "The ___ reason for the delay was the weather.", o: ["principal", "principle", "principled", "principally"], c: 0, why: "Adjetivo «principal»: principal." },
        { q: "She enjoys reading ___ novels set in Victorian London.", o: ["historical", "historic", "history", "historian"], c: 0, why: "Ambientadas en el pasado: historical." }
      ] },

    { id: "c1-huecos", type: "typed", icon: "✍️", label: "Completa", level: "C1",
      title: "La forma exacta",
      intro: "Escribe la forma correcta del verbo o de la palabra entre paréntesis.",
      items: [
        { pre: "Yesterday I", hint: "lie, tumbarse", post: "on the sofa all afternoon.", a: ["lay"], show: "lay", why: "lie – lay – lain: el pasado de tumbarse es lay." },
        { pre: "He has", hint: "lay", post: "the foundations for the project.", a: ["laid"], show: "laid", why: "lay – laid – laid." },
        { pre: "The sun had already", hint: "rise", post: "when we set off.", a: ["risen"], show: "risen", why: "rise – rose – risen." },
        { pre: "She asked her boss for a pay", hint: "subida", post: ".", a: ["rise|raise"], show: "rise", why: "a pay rise (RU), a raise (EE. UU.)." },
        { pre: "Stress can", hint: "affect / effect", post: "your immune system.", a: ["affect"], show: "affect", why: "Verbo tras can: affect." },
        { pre: "Social media has had a huge", hint: "affect / effect", post: "on politics.", a: ["effect|impact"], show: "effect", why: "Sustantivo: effect." }
      ] },

    { id: "c1-traduce", type: "typed", icon: "🇪🇸", label: "Del español", level: "C1", lenient: true,
      title: "Tus calcos más sutiles",
      intro: "Traduce al inglés con la palabra natural.",
      items: [
        { src: "Hay una diferencia notoria entre los dos informes.", a: ["there ('s|is) a (noticeable|striking|marked|clear|significant|considerable|notable) difference between the (two )?reports"], show: "There's a noticeable difference between the two reports.", why: "notorious es negativo: noticeable / striking." },
        { src: "Quiero profundizar en este tema.", a: ["i (want|would like|'d like) to go (deeper )?into (this|the) (topic|subject|issue)( in (more )?(depth|detail))?", "i (want|would like|'d like) to (explore|look at|look into) (this|the) (topic|subject|issue) in (more )?(depth|detail)"], show: "I'd like to go deeper into this topic.", why: "profundizar en = go deeper into / explore in depth." },
        { src: "La gran mayoría de los alumnos aprobó.", a: ["the (vast|great) majority of (the )?(students|pupils) passed"], show: "The vast majority of the students passed.", why: "the vast majority, no the most majority part." },
        { src: "En comparación, el segundo es mucho más barato.", a: ["(in comparison|by comparison|comparatively) the second (one )?is (much|far|a lot) cheaper"], show: "In comparison, the second one is much cheaper.", why: "in comparison, no in compression." },
        { src: "La habitación estaba impregnada de luz.", a: ["the room was (soaked|bathed|flooded|filled|drenched) (in|with) (light|sunlight)"], show: "The room was bathed in light.", why: "impregnated también significa «dejada embarazada»." },
        { src: "Se casó con un alemán.", a: ["(she|he) (got married to|married) a german( (man|guy))?"], show: "She got married to a German.", why: "married to, o marry sin preposición; nunca with." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["Could you remind me to attend the meeting?"], why: "remind + persona + to; attend sin to." },
        { a: ["I'm currently doing a degree in Translation."], why: "currently = actualmente; do a degree." },
        { a: ["She told me she had lent him the money."], why: "tell + persona; lend – lent – lent." },
        { a: ["The new tax will affect small businesses."], why: "affect como verbo." },
        { a: ["Prices have risen since the government raised taxes.", "Since the government raised taxes, prices have risen."], why: "rise intransitivo, raise con objeto." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["I assisted to the lecture.", "I attended the lecture.", "I went to the lecture.", "I assisted the lecturer."], c: 0, why: "assist to no existe con ese sentido." },
        { q: "¿Cuál NO se dice con make?", o: ["homework", "a mistake", "a decision", "an effort"], c: 0, why: "do your homework." },
        { q: "¿Cuál NO es correcta?", o: ["They robbed my wallet.", "They stole my wallet.", "They robbed me.", "My wallet was stolen."], c: 0, why: "rob + persona o lugar; la cosa se steal." },
        { q: "¿Cuál NO significa «al final»?", o: ["possibly", "eventually", "in the end", "finally"], c: 0, why: "possibly significa «quizá»." },
        { q: "¿Cuál NO es correcta?", o: ["The temperature raised.", "The temperature rose.", "They raised the temperature.", "The temperature went up."], c: 0, why: "raise necesita objeto." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "My first week at university",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "When I started my {0} in Law, I didn't know anyone. On the first day I was so nervous that I {1} the bus and arrived late. I was really {2} when everyone turned to look at me. Luckily, the girl next to me {3} me her notes. We started talking and she {4} me she was from Ireland. We {5} a lot of fun that term, and {6} we became best friends.",
      gaps: [
        { a: ["degree|course"], show: "degree" },
        { a: ["missed"], show: "missed" },
        { a: ["embarrassed"], show: "embarrassed" },
        { a: ["lent|gave|showed"], show: "lent" },
        { a: ["told"], show: "told" },
        { a: ["had"], show: "had" },
        { a: ["eventually|soon|later"], show: "eventually" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "I assisted to the conference.", ok: false, fix: "I attended the conference." },
        { s: "She's currently living in Dublin.", ok: true },
        { s: "Can you borrow me your pen?", ok: false, fix: "Can you lend me your pen?" },
        { s: "I did a degree in History.", ok: true },
        { s: "He said me to wait.", ok: false, fix: "He told me to wait." },
        { s: "I missed the train.", ok: true },
        { s: "I made my homework.", ok: false, fix: "I did my homework." },
        { s: "Remind me to buy bread.", ok: true },
        { s: "They stole a bank.", ok: false, fix: "They robbed a bank." },
        { s: "The film was boring.", ok: true },
        { s: "I'm boring, let's go out.", ok: false, fix: "I'm bored, let's go out." },
        { s: "She earns a good salary.", ok: true },
        { s: "He won a lot of money at work.", ok: false, fix: "He earned a lot of money at work." },
        { s: "Prices rose last year.", ok: true },
        { s: "Prices raised last year.", ok: false, fix: "Prices rose last year." },
        { s: "I lay down after lunch.", ok: true },
        { s: "Stress effects your health.", ok: false, fix: "Stress affects your health." },
        { s: "It's a matter of principle.", ok: true },
        { s: "Let me present you my friend.", ok: false, fix: "Let me introduce you to my friend." },
        { s: "Patience is her best trait.", ok: true }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Falso amigo y palabra buena",
      intro: "Encuentra las parejas: cada falso amigo con la palabra que querías decir.",
      pairs: [
        ["assist", "attend"], ["actually", "currently"], ["career", "degree"], ["library", "bookshop"],
        ["carpet", "folder"], ["exit", "success"], ["molest", "bother"], ["pretend", "intend"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Primer día en la oficina de Londres",
      intro: "Empiezas a trabajar en una agencia de traducción londinense. Elige siempre la frase natural.",
      nodes: [
        { text: "Tu nueva jefa, Claire, te pregunta qué estudiaste. Le dices:",
          o: [
            { t: "I did a degree in Translation.", ok: true, fb: "«Brilliant, that's exactly what we need.»" },
            { t: "My career was Translation.", fb: "Claire duda: ¿tu trayectoria profesional? Carrera universitaria = degree." },
            { t: "I made the race of Translation.", fb: "Claire se ríe sin entender. Nada de race." }
          ] },
        { text: "Te enseña la oficina y pregunta a qué te dedicas ahora:",
          o: [
            { t: "I'm currently working on a video game project.", ok: true, fb: "«Oh, nice! We get a lot of those.»" },
            { t: "I'm actually working on a video game project.", fb: "Suena a que la corriges. Actualmente = currently." },
            { t: "I'm eventually working on a video game project.", fb: "eventually es «al final»: no tiene sentido aquí." }
          ] },
        { text: "Te invita a la reunión de las once. Tú respondes:",
          o: [
            { t: "Great, I'll attend.", ok: true, fb: "«Perfect, see you there.»" },
            { t: "Great, I'll assist to it.", fb: "assist es ayudar; asistir a = attend." },
            { t: "Great, I'll assist it.", fb: "Claire piensa que vas a ayudar a la reunión." }
          ] },
        { text: "En la reunión necesitas un bolígrafo. Le pides a un compañero:",
          o: [
            { t: "Could I borrow a pen?", ok: true, fb: "Te lo pasa con una sonrisa." },
            { t: "Could you borrow me a pen?", fb: "Él te lo da, pero has invertido el verbo: lend me." },
            { t: "Could you leave me a pen?", fb: "leave es dejar, no prestar." }
          ] },
        { text: "Te equivocas de nombre con un cliente. Después le cuentas a Claire:",
          o: [
            { t: "I was so embarrassed!", ok: true, fb: "«Don't worry, it happens to everyone.»" },
            { t: "I was so embarrassing!", fb: "Dices que tú eres embarazoso. Lo que sientes: embarrassed." },
            { t: "I was so pregnant!", fb: "Silencio total en la oficina." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Claire te propone para el proyecto estrella del trimestre." },
        { max: 2, text: "🎉 Buen primer día: algún tropiezo, pero ya tienes aliados en la oficina." },
        { max: 99, text: "☕ Día raro. Repasa la teoría antes de volver mañana." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Mi trayectoria hasta hoy",
      intro: "Escribe cinco o seis frases sobre tus estudios y tu trabajo actual.",
      checklist: [
        "He usado degree (no career) para la carrera y career para la trayectoria.",
        "He usado currently o at the moment (no actually) para «actualmente».",
        "He usado attend, no assist, para asistir a algo.",
        "Al menos un par make/do, say/tell o lend/borrow bien usado.",
        "Reto C1: he usado affect/effect o rise/raise correctamente."
      ],
      plan: [
        "Qué estudiaste y dónde (degree).",
        "Cómo empezó tu career y qué haces currently.",
        "Una experiencia en la que eventually conseguiste algo."
      ],
      words: [70, 110],
      model: "I did a degree in Translation and then a master's in audiovisual translation. During my degree I attended a lot of workshops, which had a big effect on my career. At first I made quite a few mistakes, but my tutors told me to keep going. I'm currently working on a dubbing project for a streaming platform. Eventually, I'd like to do a PhD." },

    { id: "redacta-informe", type: "write", icon: "📧", label: "Redacción", level: "C1", exam: "C1 Advanced · Writing Part 2 (informe)",
      title: "Informe sobre la biblioteca universitaria",
      genre: "Informe", words: [220, 260], minutes: 40,
      task: "La universidad quiere mejorar su biblioteca. Escribe un informe para el director: cómo se usa actualmente, qué problemas hay y qué cambios recomiendas.",
      plan: [
        "Introducción: objetivo del informe.",
        "Uso actual (currently, the vast majority of students…).",
        "Problemas y su efecto (affect / effect).",
        "Recomendaciones (it would be sensible to…)."
      ],
      useful: ["The aim of this report is to…", "The vast majority of students…", "This has had a noticeable effect on…", "It would be sensible to…", "In comparison with other universities,…"],
      checklist: [
        "Ningún falso amigo: library (no bookshop), currently (no actually), attend (no assist).",
        "affect como verbo, effect como sustantivo.",
        "sensible = sensato, bien usado en las recomendaciones.",
        "Registro formal, con títulos por sección."
      ],
      model: "Introduction\nThe aim of this report is to assess how the university library is currently used and to recommend improvements.\n\nCurrent use\nThe vast majority of students use the library mainly as a quiet place to study rather than to borrow books. In comparison with other universities, our opening hours are short, especially at weekends.\n\nProblems\nThe lack of plugs and the poor wifi have had a noticeable effect on how long students stay. Noise in the group study area also affects those who need silence, and several students said they eventually give up and work at home.\n\nRecommendations\nIt would be sensible to extend opening hours during the exam period and to create separate silent and group zones. Installing more plugs would be an economical way of making the space more attractive. Finally, the library could attend to students' needs better by carrying out a short survey every term.\n\nConclusion\nIf these changes are introduced, the library is likely to become a far more popular place to study.",
      next: "reescribe el informe como una propuesta (proposal) dirigida al consejo de estudiantes." }
  ],

  // Recorrido de la unidad: cada etapa enlaza su teoría con su práctica.
  path: [
    { title: "Falsos amigos clásicos", level: "B2", desc: "assist, actually, career, embarrassed…", steps: [{ ex: "descubre", pre: true }, { t: "falsos" }, { ex: "falsos-b2" }, { ex: "falsos-match" }, { ex: "traduce" }, { ex: "huecos" }] },
    { title: "Tus falsos amigos", level: "B2", desc: "notorious, trait, relatives, rating…", steps: [{ t: "tuyos" }, { ex: "tuyos" }] },
    { title: "Pares confusos", level: "B2", desc: "make/do, say/tell, lend/borrow, lose/miss", steps: [{ t: "pares" }, { ex: "makedo" }, { ex: "pares-b2" }, { ex: "adjetivos" }] },
    { title: "Pronunciación", level: "B2", desc: "career, trait, embarrassed, affect", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "kwt-b2" }, { ex: "gemelas" }] },
    { title: "Pares sutiles", level: "C1", desc: "affect/effect, rise/raise, lie/lay, principle", steps: [{ t: "c1pares" }, { ex: "c1-pares" }, { ex: "c1-huecos" }] },
    { title: "Calcos de verbo y preposición", level: "C1", desc: "attend, carry out, go deeper into", steps: [{ t: "calcos" }, { ex: "c1-traduce" }, { ex: "ordena" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }, { ex: "redacta-informe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "londres", icon: "💼", title: "Primer día en Londres", desc: "Cinco decisiones para no meter la pata en tu nueva oficina.",
      steps: [{ ex: "historia" }] },
    { id: "revisor", icon: "🔎", title: "El revisor de falsos amigos", desc: "Una editorial te contrata para limpiar las traducciones de un becario.",
      steps: [
        { say: "Bienvenido a la <b>editorial</b>. Nuestro becario traduce palabra por palabra. Primero, calienta: une cada falso amigo con su significado real." },
        { ex: "falsos-match" },
        { say: "Ahora los textos. Cada frase tiene un fallo. Encuéntralo antes de que llegue a imprenta." },
        { ex: "detective" },
        { say: "El autor dicta en castellano. No te dejes engañar por las palabras parecidas." },
        { ex: "traduce" },
        { say: "Última prueba: sesenta segundos contra el reloj." },
        { ex: "contrarreloj" },
        { say: "Traducción impecable. El becario te pide que le prestes (lend) tus apuntes." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "cloze" }, { ex: "kwt-b2" }, { ex: "c1-pares" }] }
});
