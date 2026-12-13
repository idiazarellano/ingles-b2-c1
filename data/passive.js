/* Unidad: Passive & causative (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 42-46;
   Advanced Grammar in Use (3.ª ed.) unidades 41-44. Todos los ejercicios son originales.
   La pasiva impersonal (It is said that / he is said to) se trata a fondo en la unidad «subject». */
(window.UNITS = window.UNITS || []).push({
  id: "passive",
  title: "Passive & causative",
  subtitle: "La pasiva en todos los tiempos, have something done",
  block: "Verbos",
  icon: "🔁",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    been: "biːn", being: "ˈbiːɪŋ", built: "bɪlt", caused: "kɔːzd", known: "nəʊn", thought: "θɔːt",
    bought: "bɔːt", sewn: "səʊn", stolen: "ˈstəʊlən", given: "ˈɡɪvn", shown: "ʃəʊn", repaired: "rɪˈpeəd",
    disappear: "ˌdɪsəˈpɪə", arrive: "əˈraɪv", happen: "ˈhæpən", whom: "huːm"
  },

  theory: [
    { id: "formas", level: "B2", title: "La pasiva en todos los tiempos", html: `
      <p>La pasiva es siempre <b>be</b> + <b>participio</b>. Lo único que cambia de un tiempo a otro es <i>be</i>; el participio no se toca.</p>
      <table class="grid">
        <tr><th>Tiempo</th><th>Activa</th><th>Pasiva</th></tr>
        <tr><td>Presente</td><td>They clean the office every day.</td><td><span class="en">The office <b>is cleaned</b> every day.</span></td></tr>
        <tr><td>Presente continuo</td><td>They are cleaning it.</td><td><span class="en">It <b>is being cleaned</b>.</span></td></tr>
        <tr><td>Pasado</td><td>They cleaned it yesterday.</td><td><span class="en">It <b>was cleaned</b> yesterday.</span></td></tr>
        <tr><td>Pasado continuo</td><td>They were cleaning it.</td><td><span class="en">It <b>was being cleaned</b>.</span></td></tr>
        <tr><td>Present perfect</td><td>They have cleaned it.</td><td><span class="en">It <b>has been cleaned</b>.</span></td></tr>
        <tr><td>Past perfect</td><td>They had cleaned it.</td><td><span class="en">It <b>had been cleaned</b>.</span></td></tr>
        <tr><td>Futuro</td><td>They will clean it.</td><td><span class="en">It <b>will be cleaned</b>.</span></td></tr>
        <tr><td>Modales</td><td>They must / can / should clean it.</td><td><span class="en">It <b>must be cleaned</b>. It <b>should have been cleaned</b>.</span></td></tr>
      </table>
      <p>Tres trampas: el participio debe ser el correcto (<span class="en">was <b>stolen</b></span>, no <s>was stole</s>); tras un modal va <i>be</i> sin conjugar (<s>must is done</s>); y en preguntas el auxiliar va delante: <span class="en">When <b>was</b> it built?</span>, no <s>When it was built?</s></p>
      <p>El agente se introduce con <b>by</b>: <span class="en">The book was written <b>by</b> a nurse.</span> Para el instrumento, <b>with</b>: <span class="en">It was opened <b>with</b> a knife.</span></p>` },
    { id: "cuando", level: "B2", title: "Cuándo usarla", html: `
      <ul>
        <li>No sabemos quién lo hizo: <span class="en">My bike <b>has been stolen</b>.</span></li>
        <li>No importa o es obvio: <span class="en">The road <b>is being repaired</b>.</span> (por obreros, claro)</li>
        <li>Lo importante es el objeto, que ya es el tema de la frase: <span class="en">This bridge <b>was designed</b> by a Spanish engineer.</span></li>
        <li>Textos formales, científicos e informes: <span class="en">The samples <b>were analysed</b> in a lab.</span></li>
      </ul>
      <p>No abuses: si el agente es claro y relevante, la activa suena más natural. <i>By people</i>, <i>by someone</i> o <i>by them</i> sobran casi siempre.</p>` },
    { id: "die", level: "B2", title: "Verbos sin pasiva: die, happen, arrive, disappear", html: `
      <p>Solo tienen pasiva los verbos con objeto directo. <i>Die, happen, arrive, disappear, occur, fall, exist, seem</i> no lo tienen, así que no pueden ser pasivos.</p>
      <ul>
        <li><s>So many memes had been died</s> → <span class="en">So many memes <b>have died</b>.</span></li>
        <li><s>The accident was happened at night</s> → <span class="en">The accident <b>happened</b> at night.</span></li>
        <li><s>The parcel was arrived</s> → <span class="en">The parcel <b>arrived</b>.</span></li>
        <li><s>The keys were disappeared</s> → <span class="en">The keys <b>disappeared</b>.</span></li>
      </ul>
      <p>Si quieres un estado, usa el adjetivo: <span class="en">He's <b>dead</b>. The keys are <b>gone</b> / <b>missing</b>.</span> Si alguien lo causa, cambia de verbo: <span class="en">He <b>was killed</b>.</span></p>` },
    { id: "se", level: "B2", title: "La «se» española: se vende, se dice, se habla", html: `
      <p>El español resuelve con «se» lo que el inglés reparte entre varias estructuras. No hay una traducción única:</p>
      <table class="grid">
        <tr><th>Español</th><th>Inglés natural</th></tr>
        <tr><td>Se vende piso</td><td><span class="en">Flat <b>for sale</b>.</span> / <span class="en">The flat <b>is for sale</b>.</span></td></tr>
        <tr><td>Aquí se habla inglés</td><td><span class="en">English <b>is spoken</b> here.</span></td></tr>
        <tr><td>Se construyó en 1900</td><td><span class="en">It <b>was built</b> in 1900.</span></td></tr>
        <tr><td>En España se cena tarde</td><td><span class="en">In Spain <b>people</b> have dinner late.</span> / <span class="en"><b>We</b> have dinner late.</span></td></tr>
        <tr><td>Se dice que es muy rico</td><td><span class="en"><b>They say</b> he's very rich.</span> / <span class="en">He <b>is said to be</b> very rich.</span></td></tr>
        <tr><td>¿Cómo se dice…?</td><td><span class="en">How do <b>you</b> say…?</span></td></tr>
        <tr><td>Se me rompió el móvil</td><td><span class="en">I broke my phone.</span> / <span class="en">My phone broke.</span></td></tr>
      </table>
      <p>Nunca <s>It is sold</s> para un cartel ni <s>Is said that…</s> sin sujeto. Las pasivas impersonales con <i>say, believe, think</i> se trabajan a fondo en la unidad «Sujeto obligatorio».</p>` },
    { id: "dos", level: "B2", title: "Dos objetos y la get passive", html: `
      <p>Con <i>give, send, offer, show, tell, teach, promise, lend</i> hay dos objetos. En inglés lo habitual es que la <b>persona</b> sea el sujeto de la pasiva:</p>
      <ul>
        <li><span class="en">They gave me a laptop.</span> → <span class="en"><b>I was given</b> a laptop.</span> (más natural que <span class="en">A laptop was given to me</span>)</li>
        <li><span class="en"><b>She's been offered</b> a job in Dublin.</span></li>
        <li><span class="en"><b>We were told</b> to wait.</span> «Nos dijeron que esperásemos».</li>
      </ul>
      <p>Calco: <s>To me was given…</s>. El español empieza por «a mí», el inglés por <b>I</b>.</p>
      <p><b>Get</b> + participio sustituye a <i>be</i> en el inglés hablado, sobre todo para cosas que pasan sin querer o de golpe: <span class="en">He <b>got fired</b>. Our car <b>got stolen</b>. I <b>got stuck</b> in traffic.</span> En negativas y preguntas necesita <i>do</i>: <span class="en">Did you get paid?</span></p>` },
    { id: "causativa", level: "B2", title: "have / get something done", html: `
      <p>«Me corto el pelo» en el peluquero no es <s>I cut my hair</s> (eso es que te lo cortas tú). Cuando otra persona lo hace por encargo:</p>
      <p class="en"><b>have / get</b> + objeto + <b>participio</b></p>
      <ul>
        <li><span class="en">I<b>'m having</b> my hair <b>cut</b> tomorrow.</span></li>
        <li><span class="en">We <b>had</b> the kitchen <b>painted</b> last year.</span></li>
        <li><span class="en">You should <b>get</b> your eyes <b>tested</b>.</span></li>
        <li><span class="en">Where did you <b>have</b> your car <b>repaired</b>?</span></li>
      </ul>
      <p>El orden es fijo: objeto antes del participio. <s>I had repaired my car</s> significa que lo arreglaste tú (past perfect).</p>
      <p>También para algo desagradable que te pasa: <span class="en">She <b>had</b> her bag <b>stolen</b> on the metro.</span> «Le robaron el bolso».</p>
      <p>Con la persona que lo hace: <span class="en"><b>have</b> somebody <b>do</b></span> (infinitivo sin <i>to</i>) o <span class="en"><b>get</b> somebody <b>to do</b></span> (con <i>to</i>, idea de convencer): <span class="en">I'll have the receptionist call you.</span> / <span class="en">I finally got my brother to help me.</span></p>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: been, was, la -ed del participio", html: `
      <p>En la pasiva los auxiliares van débiles y el peso cae en el participio. Si pronuncias <i>been</i> o <i>was</i> con fuerza, suena robótico; si te comes la -ed, el oyente no detecta la pasiva.</p>
      <table class="grid">
        <tr><th>Escrito</th><th>Suena</th><th>Fíjate</th></tr>
        <tr><td><span class="en">It's been sold.</span> <button class="spk" data-say="It's been sold.">🔊</button></td><td>/ɪts bɪn səʊld/</td><td><i>been</i> débil, /bɪn/, casi sin vocal.</td></tr>
        <tr><td><span class="en">It was stolen.</span> <button class="spk" data-say="It was stolen.">🔊</button></td><td>/wəz/</td><td><i>was</i> débil /wəz/; el acento en <i>stolen</i>.</td></tr>
        <tr><td><span class="en">It's being repaired.</span> <button class="spk" data-say="It's being repaired.">🔊</button></td><td>/ˈbiːɪŋ rɪˈpeəd/</td><td>Dos sílabas en <i>being</i>; la /d/ final se oye.</td></tr>
        <tr><td><span class="en">I had my hair cut.</span> <button class="spk" data-say="I had my hair cut.">🔊</button></td><td>/hæd maɪ/</td><td><i>had</i> es aquí verbo principal: vocal fuerte.</td></tr>
        <tr><td><span class="en">The flat was cleaned.</span> <button class="spk" data-say="The flat was cleaned.">🔊</button></td><td>/kliːnd/</td><td>-ed tras sonido sonoro: /d/, sin vocal extra.</td></tr>
        <tr><td><span class="en">It was fixed.</span> <button class="spk" data-say="It was fixed.">🔊</button></td><td>/fɪkst/</td><td>-ed tras /s/: /t/. Sin ella, <i>it was fix</i>.</td></tr>
        <tr><td><span class="en">It was painted.</span> <button class="spk" data-say="It was painted.">🔊</button></td><td>/ˈpeɪntɪd/</td><td>Solo tras /t/ y /d/ se añade sílaba.</td></tr>
      </table>
      <p>Compara: <span class="en">They clean it.</span> <button class="spk" data-say="They clean it.">🔊</button> / <span class="en">They cleaned it.</span> <button class="spk" data-say="They cleaned it.">🔊</button></p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "infger", level: "C1", title: "Pasiva con -ing e infinitivo; need + -ing", html: `
      <ul>
        <li>Tras verbos que piden -ing: <span class="en">I hate <b>being told</b> what to do.</span> <span class="en">She avoided <b>being seen</b>.</span></li>
        <li>Tras verbos que piden infinitivo: <span class="en">The report needs <b>to be finished</b> by Friday.</span> <span class="en">He expects <b>to be promoted</b>.</span></li>
        <li>Tras preposición, siempre -ing: <span class="en">without <b>being noticed</b>, after <b>being interviewed</b>.</span></li>
        <li>En pasado: <span class="en">I don't remember <b>having been told</b>.</span> <span class="en">He seems <b>to have been forgotten</b>.</span></li>
      </ul>
      <p><b>need + -ing</b> tiene sentido pasivo: <span class="en">The car <b>needs washing</b>.</span> = <span class="en">The car <b>needs to be washed</b>.</span> Nunca <s>needs to wash</s> con una cosa como sujeto. Igual con <span class="en">want</span> en británico coloquial: <span class="en">The grass wants cutting.</span></p>` },
    { id: "reporting", level: "C1", title: "is thought to have been: el pasado en la pasiva de opinión", html: `
      <p>La estructura básica (<span class="en">he is said to be</span>) está en la unidad «Sujeto obligatorio». Aquí solo el paso C1: cuando la opinión es actual pero el hecho es anterior, se usa el <b>infinitivo perfecto</b>.</p>
      <ul>
        <li><span class="en">People think the fire was started deliberately.</span> → <span class="en">The fire <b>is thought to have been started</b> deliberately.</span></li>
        <li><span class="en">They believe he left the country.</span> → <span class="en">He <b>is believed to have left</b> the country.</span></li>
        <li><span class="en">It is reported that two people were injured.</span> → <span class="en">Two people <b>are reported to have been injured</b>.</span></li>
      </ul>
      <p>Cuidado: el verbo de opinión va en presente (<i>is thought</i>); lo pasado es el infinitivo.</p>` },
    { id: "formal", level: "C1", title: "Registro formal: pasiva y nominalización", html: `
      <p>En informes y ensayos C1 se combinan la pasiva y los sustantivos para quitar protagonismo a las personas:</p>
      <ul>
        <li><span class="en">We decided to close the branch.</span> → <span class="en">A <b>decision was made</b> to close the branch.</span></li>
        <li><span class="en">The company reduced costs, so profits went up.</span> → <span class="en">The <b>reduction in costs</b> led to an <b>increase in</b> profits.</span></li>
        <li><span class="en">People widely criticised the plan.</span> → <span class="en">The plan <b>was widely criticised</b>.</span> / <span class="en">The plan <b>met with widespread criticism</b>.</span></li>
      </ul>
      <p>Fórmulas útiles: <span class="en">It was agreed that…, Consideration should be given to…, No explanation was given for…</span> Sin pasarse: un texto todo en pasiva es pesado.</p>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["The office is cleaned every day.", "The office was cleaned yesterday.", "The office has been cleaned.", "The office will be cleaned."],
          q: "¿Qué parte cambia de una frase a otra?",
          o: ["Solo el verbo be", "Solo el participio", "Los dos"], c: 0,
          why: "La pasiva es be + participio; el tiempo lo marca be." },
        { ex: ["My wallet has been stolen.", "The road is being repaired.", "English is spoken here."],
          q: "¿Por qué no se dice quién lo hace?",
          o: ["No se sabe o no importa", "Es de mala educación", "Porque son frases del pasado"], c: 0,
          why: "La pasiva pone el foco en el objeto cuando el agente es desconocido u obvio." },
        { ex: ["The parcel arrived.", "The accident happened at night.", "My grandfather died in 2010."],
          q: "¿Por qué estos verbos no van en pasiva?",
          o: ["No tienen objeto directo", "Son irregulares", "Están en pasado"], c: 0,
          why: "Sin objeto directo no hay pasiva: nunca was arrived, was happened, was died." }
      ] },

    { id: "tiempos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Pon la pasiva en el tiempo correcto",
      intro: "Escribe la forma pasiva del verbo. Vale con o sin contracciones.",
      items: [
        { pre: "Paper", hint: "make", post: "from wood.", a: ["is made"], show: "is made", why: "Hecho general: presente." },
        { pre: "The bridge", hint: "build", post: "in 1890.", a: ["was built"], show: "was built", why: "Fecha pasada: was + participio." },
        { pre: "Sorry, the room isn't ready. It", hint: "clean", post: "right now.", a: ["is being cleaned"], show: "is being cleaned", why: "En este momento: is being + participio." },
        { pre: "My bike", hint: "steal", post: "! I can't find it anywhere.", a: ["has been stolen"], show: "has been stolen", why: "Resultado presente: has been + stolen." },
        { pre: "The results", hint: "announce", post: "next week.", a: ["will be announced", "are going to be announced", "are being announced", "are to be announced"], show: "will be announced", why: "Futuro: will be + participio." },
        { pre: "When we arrived, the food", hint: "already / eat", post: ".", a: ["had already been eaten"], show: "had already been eaten", why: "Antes de otro pasado: had been. already entre had y been." },
        { pre: "These forms", hint: "must / sign", post: "by both parents.", a: ["must be signed"], show: "must be signed", why: "Modal + be + participio." },
        { pre: "The letter", hint: "should / send", post: "yesterday. Now it's too late.", a: ["should have been sent"], show: "should have been sent", why: "Modal en pasado: should have been + participio." },
        { pre: "", hint: "where / your phone / make", post: "?", a: ["where was your phone made", "where is your phone made"], show: "Where was your phone made", why: "Pregunta: auxiliar antes del sujeto." }
      ] },

    { id: "opciones-b2", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "¿Activa o pasiva? ¿Qué tiempo?",
      items: [
        { q: "This castle ___ in the 12th century.", o: ["was built", "built", "has built", "is built"], c: 0, why: "El castillo no construye: pasiva, y fecha cerrada." },
        { q: "The meeting ___ until next Monday.", o: ["has been postponed", "has postponed", "is postponing", "postponed"], c: 0, why: "La reunión no aplaza nada: pasiva." },
        { q: "Nobody knows what ___ to the missing painting.", o: ["happened", "was happened", "has been happened", "was happening to"], c: 0, why: "happen no tiene pasiva." },
        { q: "The new hospital ___ at the moment.", o: ["is being built", "is building", "is been built", "builds"], c: 0, why: "Pasiva continua: is being + participio." },
        { q: "The suspect ___ by the police last night.", o: ["was arrested", "arrested", "was arrest", "has arrested"], c: 0, why: "Pasiva con agente: by the police." },
        { q: "The window was broken ___ a stone.", o: ["with", "by", "of", "from"], c: 0, why: "Instrumento: with. El agente (persona) iría con by." },
        { q: "All the tickets ___ before we got there.", o: ["had been sold", "had sold", "were selling", "have been sold"], c: 0, why: "Antes de otro pasado: past perfect pasivo." },
        { q: "The flight ___ two hours late.", o: ["arrived", "was arrived", "has been arrived", "was arriving at"], c: 0, why: "arrive es intransitivo." }
      ] },

    { id: "intransitivos", type: "mcq", icon: "⚰️", label: "Elige", level: "B2",
      title: "¿Tiene pasiva o no?",
      options: ["Correcta", "Incorrecta"],
      intro: "Decide si la frase es posible en inglés.",
      items: [
        { q: "So many memes had been died this year.", c: 1, why: "die no tiene pasiva: so many memes have died." },
        { q: "Three people were killed in the accident.", c: 0, why: "kill sí tiene objeto: pasiva correcta." },
        { q: "The accident was happened on the motorway.", c: 1, why: "The accident happened." },
        { q: "My keys have disappeared.", c: 0, why: "disappear en activa: correcto." },
        { q: "The package was arrived this morning.", c: 1, why: "The package arrived." },
        { q: "The package was delivered this morning.", c: 0, why: "deliver sí es transitivo." },
        { q: "He has been dead since 2015.", c: 0, why: "dead es adjetivo: estado." },
        { q: "The problem was occurred last week.", c: 1, why: "occur tampoco tiene pasiva." }
      ] },

    { id: "se-traduce", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "La «se» española",
      intro: "Traduce al inglés. No hay una sola forma de traducir «se».",
      items: [
        { src: "Se vende coche. (cartel)", a: ["car for sale", "(the |this )?car (is )?for sale"], show: "Car for sale.", why: "Cartel: for sale. Nunca It is sold." },
        { src: "Aquí se habla inglés.", a: ["english (is )?spoken here", "(we|they) speak english here", "english is spoken here"], show: "English is spoken here.", why: "Pasiva con el idioma como sujeto." },
        { src: "La catedral se construyó en el siglo XIII.", a: ["the cathedral was built in the (13th|thirteenth|xiii) century"], show: "The cathedral was built in the 13th century.", why: "se + pasado → was + participio." },
        { src: "En España se cena muy tarde.", a: ["in spain (people|we|they|you) (have|eat) (dinner|supper) (very )?late", "(people|we) (have|eat) (dinner|supper) (very )?late in spain"], show: "In Spain people have dinner very late.", why: "Generalización: people / we / you." },
        { src: "¿Cómo se dice «sobremesa» en inglés?", a: ["how do you say sobremesa in english"], show: "How do you say «sobremesa» in English?", why: "you impersonal." },
        { src: "Se dice que es el mejor restaurante de la ciudad.", a: ["(they|people) say (that )?(it is|it 's) the best restaurant in (the|this) (city|town)", "it is said (that )?(it is|it 's) the best restaurant in (the|this) (city|town)", "it( is| 's) said to be the best restaurant in (the|this) (city|town)"], show: "It's said to be the best restaurant in the city.", why: "Nunca Is said that sin sujeto. Ver la unidad «Sujeto obligatorio»." },
        { src: "Se me ha roto el móvil.", a: ["i (have|'ve) broken my (phone|mobile)", "my (phone|mobile) (has )?broken", "my (phone|mobile)( is| 's) broken"], show: "I've broken my phone. / My phone's broken.", why: "Activa con I o con el objeto como sujeto." }
      ] },

    { id: "dos-objetos", type: "typed", icon: "🎁", label: "Transforma", level: "B2",
      title: "I was given…",
      intro: "Escribe la pasiva empezando por la persona.",
      items: [
        { src: "They gave me a new laptop.", pre: "I", post: "a new laptop.", a: ["was given"], show: "was given", why: "La persona es sujeto: I was given." },
        { src: "The company has offered her a promotion.", pre: "She", post: "a promotion.", a: ["(has|'s) been offered"], show: "'s been offered", why: "Present perfect pasivo." },
        { src: "Someone told us to wait outside.", pre: "We", post: "to wait outside.", a: ["were told"], show: "were told", why: "We were told = nos dijeron." },
        { src: "They will send you the details by email.", pre: "You", post: "the details by email.", a: ["will be sent"], show: "will be sent", why: "Futuro pasivo." },
        { src: "Nobody showed me how to use the machine.", pre: "I", post: "how to use the machine.", a: ["was not shown", "was never shown"], show: "wasn't shown", why: "Negativa: wasn't shown." },
        { src: "They teach the children two languages.", pre: "The children", post: "two languages.", a: ["are taught"], show: "are taught", why: "teach – taught – taught." }
      ] },

    { id: "get-passive", type: "mcq", icon: "💥", label: "Elige", level: "B2",
      title: "Be o get",
      items: [
        { q: "He ___ fired for being late every day.", o: ["got", "get", "was get", "has get"], c: 0, why: "get passive en pasado: got + participio." },
        { q: "I ___ stuck in traffic for two hours.", o: ["got", "was got", "have get", "am got"], c: 0, why: "get stuck: coloquial." },
        { q: "___ you get paid for the extra hours?", o: ["Did", "Were", "Have", "Was"], c: 0, why: "get no es auxiliar: necesita did en la pregunta." },
        { q: "Our car ___ stolen while we were on holiday.", o: ["got", "has", "did", "get"], c: 0, why: "Algo que pasa de golpe, sin querer." },
        { q: "The minutes of the meeting ___ approved by the board.", o: ["were", "got", "getted", "had"], c: 0, why: "En registro formal, be." }
      ] },

    { id: "causativa", type: "typed", icon: "✂️", label: "Completa", level: "B2",
      title: "have / get something done",
      intro: "Escribe have/get + objeto + participio en el tiempo adecuado.",
      items: [
        { pre: "I don't cut my own hair. I", hint: "have / my hair / cut", post: "once a month.", a: ["have my hair cut", "get my hair cut"], show: "have my hair cut", why: "Otra persona lo hace: have + objeto + participio." },
        { pre: "We", hint: "have / the kitchen / paint", post: "last summer.", a: ["had the kitchen painted", "got the kitchen painted"], show: "had the kitchen painted", why: "Pasado: had + objeto + painted." },
        { pre: "You should", hint: "get / your eyes / test", post: ".", a: ["get your eyes tested", "have your eyes tested"], show: "get your eyes tested", why: "should + get + objeto + participio." },
        { pre: "She", hint: "have / her bag / steal", post: "on the metro yesterday.", a: ["had her bag stolen", "got her bag stolen"], show: "had her bag stolen", why: "Experiencia desagradable: le robaron el bolso." },
        { pre: "I'm", hint: "have / my car / repair", post: "at the moment, so I'm taking the bus.", a: ["having my car repaired", "getting my car repaired"], show: "having my car repaired", why: "Continuo: having + objeto + participio." },
        { pre: "Where did you", hint: "have / your suit / make", post: "?", a: ["have your suit made", "get your suit made"], show: "have your suit made", why: "Tras did, infinitivo have." },
        { pre: "We need to", hint: "get / the boiler / check", post: "before winter.", a: ["get the boiler checked", "have the boiler checked"], show: "get the boiler checked", why: "need to + get + objeto + participio." }
      ] },

    { id: "causativa-es", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "«Me corto el pelo», «nos pintaron la casa»",
      intro: "Traduce al inglés. Si lo hace otra persona, usa la causativa.",
      items: [
        { src: "Mañana me corto el pelo (en la peluquería).", a: ["i( am|'m)? (having|getting|going to have|going to get) my hair cut tomorrow", "(tomorrow )?i( am| will|'m|'ll)? (having|getting|have|get|going to have|going to get) my hair cut( tomorrow)?"], show: "I'm having my hair cut tomorrow.", why: "No I cut my hair: eso es que te lo cortas tú." },
        { src: "Nos pintaron la casa el año pasado.", a: ["we (had|got) (our|the) (house|flat) painted last year", "(our|the) (house|flat) was painted last year"], show: "We had our house painted last year.", why: "Causativa o pasiva simple." },
        { src: "Me han robado la cartera.", a: ["i( have|'ve)? had my wallet stolen", "my wallet (has been|was|got) stolen", "someone (has stolen|stole) my wallet"], show: "My wallet has been stolen. / I've had my wallet stolen.", why: "Pasiva o have something done." },
        { src: "Tengo que arreglar el móvil (que me lo arreglen).", a: ["i (have to|need to|must) (have|get) my (phone|mobile) (repaired|fixed)"], show: "I need to get my phone repaired.", why: "need to get + objeto + participio." },
        { src: "Le diré a la recepcionista que te llame.", a: ["i will (have|get|ask|tell) the receptionist (to )?call you"], show: "I'll have the receptionist call you.", why: "have sb do (sin to) o get / ask sb to do." },
        { src: "Al final convencí a mi hermano para que me ayudara.", a: ["(in the end |finally )?i (finally )?(got|persuaded|convinced) my brother to help me( in the end| finally)?"], show: "I finally got my brother to help me.", why: "get sb to do: convencer." }
      ] },

    { id: "sb-do", type: "mcq", icon: "👥", label: "Elige", level: "B2-C1",
      title: "have sb do, get sb to do, have sth done",
      items: [
        { q: "I'll have my assistant ___ you the file.", o: ["send", "to send", "sent", "sending"], c: 0, why: "have + persona + infinitivo sin to." },
        { q: "I finally got my neighbour ___ the music down.", o: ["to turn", "turn", "turned", "turning"], c: 0, why: "get + persona + to + infinitivo." },
        { q: "I got my flat ___ before selling it.", o: ["valued", "to value", "value", "valuing"], c: 0, why: "get + cosa + participio." },
        { q: "She had the roof ___ after the storm.", o: ["repaired", "repair", "to repair", "repairing"], c: 0, why: "have + cosa + participio." },
        { q: "The teacher had us ___ the essay again.", o: ["write", "to write", "written", "wrote"], c: 0, why: "have sb do." },
        { q: "Can you get someone ___ the printer?", o: ["to fix", "fix", "fixed", "fixing"], c: 0, why: "get sb to do." }
      ] },

    { id: "orden-causativa", type: "mcq", icon: "🔀", label: "Frases gemelas", level: "B2", fixed: true,
      title: "¿Quién lo hizo?",
      items: [
        { q: "¿En cuál arreglaste tú el coche?", o: ["I had repaired the car.", "I had the car repaired."], c: 0, why: "had repaired = past perfect; lo hiciste tú." },
        { q: "¿En cuál te cortó el pelo un peluquero?", o: ["I cut my hair.", "I had my hair cut."], c: 1, why: "have + objeto + participio." },
        { q: "¿En cuál te robaron el móvil?", o: ["I had my phone stolen.", "I had stolen my phone."], c: 0, why: "Experiencia sufrida: have + objeto + participio." },
        { q: "¿Cuál significa «nos dijeron»?", o: ["We told.", "We were told."], c: 1, why: "We told sin objeto no tiene sentido; we were told es pasiva." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "It's been sold.", o: ["It's been sold.", "It's sold.", "It was sold."], c: 0, why: "been débil /bɪn/ entre it's y sold." },
        { say: "It was fixed.", o: ["It was fixed.", "It was fix.", "It's fixed."], c: 0, why: "La /t/ final de fixed." },
        { say: "It's being repaired.", o: ["It's being repaired.", "It's been repaired.", "It's repaired."], c: 0, why: "being tiene dos sílabas: /ˈbiːɪŋ/." },
        { say: "They cleaned it.", o: ["They cleaned it.", "They clean it."], c: 0, why: "La /d/ se une a it: «cleandit»." },
        { say: "I had my hair cut.", o: ["I had my hair cut.", "I have my hair cut.", "I cut my hair."], c: 0, why: "had con vocal fuerte /hæd/." },
        { say: "We were told to wait.", o: ["We were told to wait.", "We told to wait.", "We're told to wait."], c: 0, why: "were débil /wə/; told con /d/ final." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "The house was painted last year.", a: ["the house was painted last year"], show: "The house was painted last year.", why: "painted: /ɪd/ tras /t/." },
        { say: "My bike has been stolen.", a: ["my bike (has|'s) been stolen"], show: "My bike has been stolen.", why: "been débil." },
        { say: "I'm having my car repaired.", a: ["i am having my car repaired"], show: "I'm having my car repaired.", why: "repaired: /d/ final." },
        { say: "The road is being repaired.", a: ["the road (is|'s) being repaired"], show: "The road is being repaired.", why: "is being: dos auxiliares seguidos." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "So many memes had been died this year.", wrong: [3, 4], fix: "So many memes have died this year.", why: "die no tiene pasiva." },
        { s: "My phone was stole on the bus.", wrong: [3], fix: "My phone was stolen on the bus.", why: "Participio: stolen." },
        { s: "The accident was happened at midnight.", wrong: [2], fix: "The accident happened at midnight.", why: "happen no tiene pasiva." },
        { s: "The form must is signed by a parent.", wrong: [3], fix: "The form must be signed by a parent.", why: "Tras modal, be sin conjugar." },
        { s: "The road is been repaired at the moment.", wrong: [3], fix: "The road is being repaired at the moment.", why: "Continuo: being, no been." },
        { s: "When this church was built?", wrong: [1, 2, 3, 4], fix: "When was this church built?", why: "Pregunta: auxiliar antes del sujeto." },
        { s: "I cut my hair at the hairdresser's yesterday.", wrong: [1], fix: "I had my hair cut at the hairdresser's yesterday.", why: "Si te lo cortan: had my hair cut." },
        { s: "The car needs to wash.", wrong: [3, 4], fix: "The car needs washing.", why: "Con una cosa: needs washing / needs to be washed." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "Someone is repairing my laptop at the moment.", key: "BEING", pre: "My laptop", post: "at the moment.", a: ["is being repaired"], show: "is being repaired", why: "Pasiva continua." },
        { src: "A mechanic serviced my car last week.", key: "HAD", pre: "I", post: "last week.", a: ["had my car serviced"], show: "had my car serviced", why: "have something done." },
        { src: "They haven't told us anything about the changes.", key: "BEEN", pre: "We", post: "anything about the changes.", a: ["have not been told"], show: "haven't been told", why: "Present perfect pasivo con persona de sujeto." },
        { src: "They should have checked the figures before publishing.", key: "BEEN", pre: "The figures", post: "before publishing.", a: ["should have been checked"], show: "should have been checked", why: "Modal pasado pasivo." },
        { src: "I persuaded my landlord to fix the heating.", key: "GOT", pre: "I", post: "the heating.", a: ["got my landlord to fix"], show: "got my landlord to fix", why: "get sb to do." },
        { src: "Someone has already bought the flat.", key: "SOLD", pre: "The flat", post: ".", a: ["has already been sold", "has been sold already"], show: "has already been sold", why: "Present perfect pasivo: has been + participio; already va tras has." }
      ] },

    { id: "infger", type: "mcq", icon: "🔤", label: "Elige", level: "C1",
      title: "being told, to be done, needs cleaning",
      items: [
        { q: "I really hate ___ what to do.", o: ["being told", "to tell", "telling", "be told"], c: 0, why: "hate + -ing pasivo: being told." },
        { q: "The report needs ___ by Friday.", o: ["to be finished", "to finish", "finishing to", "be finished"], c: 0, why: "need + infinitivo pasivo." },
        { q: "The windows need ___ .", o: ["cleaning", "to clean", "clean", "be cleaned"], c: 0, why: "need + -ing con sentido pasivo." },
        { q: "She left the party without ___ .", o: ["being noticed", "noticing", "be noticed", "to be noticed"], c: 0, why: "Tras preposición, -ing; aquí pasivo." },
        { q: "He expects ___ next year.", o: ["to be promoted", "being promoted", "to promote", "promoting"], c: 0, why: "expect + infinitivo pasivo." },
        { q: "I don't remember ___ about the meeting.", o: ["having been told", "to have been told", "being told to", "have been told"], c: 0, why: "remember + -ing perfecto pasivo." }
      ] },

    { id: "needs", type: "typed", icon: "🧽", label: "Transforma", level: "C1",
      title: "needs doing",
      intro: "Reescribe con need + -ing.",
      items: [
        { src: "Someone has to cut the grass.", pre: "The grass", post: ".", a: ["needs cutting", "needs mowing"], show: "needs cutting", why: "need + -ing = necesita ser cortado." },
        { src: "Someone should iron these shirts.", pre: "These shirts", post: ".", a: ["need ironing"], show: "need ironing", why: "Plural: need." },
        { src: "Somebody must repaint the walls.", pre: "The walls", post: ".", a: ["need repainting", "need painting"], show: "need repainting", why: "need + -ing." },
        { src: "The car has to be washed.", pre: "The car", post: ".", a: ["needs washing", "needs a wash"], show: "needs washing", why: "Equivale a needs to be washed." }
      ] },

    { id: "reporting", type: "typed", icon: "📰", label: "Transforma", level: "C1",
      title: "is thought to have been",
      intro: "Reescribe con la pasiva de opinión. Atento al tiempo del infinitivo.",
      items: [
        { src: "People think the fire was started deliberately.", pre: "The fire", post: "deliberately.", a: ["is thought to have been started"], show: "is thought to have been started", why: "Opinión presente, hecho pasado y pasivo: to have been + participio." },
        { src: "They believe the thief escaped through the roof.", pre: "The thief", post: "through the roof.", a: ["is believed to have escaped"], show: "is believed to have escaped", why: "Hecho pasado activo: to have + participio." },
        { src: "It is reported that two people were injured.", pre: "Two people", post: ".", a: ["are reported to have been injured"], show: "are reported to have been injured", why: "Plural y pasado pasivo." },
        { src: "People say the painting is worth millions.", pre: "The painting", post: "millions.", a: ["is said to be worth"], show: "is said to be worth", why: "Hecho presente: to be (ver unidad «Sujeto obligatorio»)." },
        { src: "Experts consider that the bridge was badly designed.", pre: "The bridge", post: ".", a: ["is considered to have been badly designed"], show: "is considered to have been badly designed", why: "to have been + adverbio + participio." }
      ] },

    { id: "formal", type: "mcq", icon: "🎩", label: "Opción múltiple", level: "C1", exam: "C1 Advanced · Use of English Part 1",
      title: "Registro formal: pasiva y nominalización",
      items: [
        { q: "A ___ was made to close the branch.", o: ["decision", "decide", "deciding", "decided"], c: 0, why: "make a decision: nominalización." },
        { q: "Consideration should be ___ to the needs of older users.", o: ["given", "made", "done", "taken"], c: 0, why: "give consideration to." },
        { q: "The proposal ___ with widespread criticism.", o: ["met", "found", "received", "took"], c: 0, why: "meet with criticism." },
        { q: "The ___ in costs led to higher profits.", o: ["reduction", "reducing", "reduce", "reduced"], c: 0, why: "reduction in: sustantivo + in." },
        { q: "It was ___ that the meeting would be held online.", o: ["agreed", "agreeing", "agreement", "agree"], c: 0, why: "It was agreed that." },
        { q: "No explanation was ___ for the delay.", o: ["given", "made", "said", "told"], c: 0, why: "give an explanation." }
      ] },

    { id: "nominaliza", type: "typed", icon: "🏛️", label: "Reescribe", level: "C1", lenient: true,
      title: "Del estilo hablado al informe",
      intro: "Reescribe en estilo formal, empezando como se indica.",
      items: [
        { src: "We decided to cancel the event.", pre: "A decision", post: "to cancel the event.", a: ["was (made|taken)"], show: "was made", why: "make / take a decision." },
        { src: "People criticised the plan a lot.", pre: "The plan", post: ".", a: ["was (widely|heavily|strongly|harshly|severely) criticised", "was (widely|heavily|strongly|harshly|severely) criticized", "was criticised (a lot|widely|heavily)", "was criticized (a lot|widely|heavily)"], show: "was widely criticised", why: "Pasiva + adverbio formal." },
        { src: "Prices went up sharply, so sales fell.", pre: "The sharp", post: "led to a fall in sales.", a: ["(rise|increase) in prices"], show: "rise in prices", why: "Verbo → sustantivo: rise / increase in." },
        { src: "Nobody explained why the train was late.", pre: "No explanation", post: "for the delay.", a: ["was (given|offered|provided)"], show: "was given", why: "give an explanation." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["The road is being repaired at the moment.", "At the moment the road is being repaired."], why: "is being + participio." },
        { a: ["I was given a laptop on my first day.", "On my first day I was given a laptop."], why: "La persona es sujeto." },
        { a: ["We had our kitchen painted last year.", "Last year we had our kitchen painted."], why: "had + objeto + participio." },
        { a: ["The fire is thought to have been started deliberately."], why: "is thought to have been + participio." },
        { a: ["I hate being told what to do."], why: "hate + being + participio." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["He was died in 2010.", "He died in 2010.", "He was killed in 2010.", "He's been dead since 2010."], c: 0, why: "die no tiene pasiva." },
        { q: "¿Qué verbo NO puede ir en pasiva?", o: ["arrive", "deliver", "send", "receive"], c: 0, why: "arrive es intransitivo." },
        { q: "¿Cuál NO es correcta?", o: ["To me was given a prize.", "I was given a prize.", "A prize was given to me.", "They gave me a prize."], c: 0, why: "Calco del orden español." },
        { q: "¿Cuál NO es correcta?", o: ["The car needs to wash.", "The car needs washing.", "The car needs to be washed.", "The car needs a wash."], c: 0, why: "El coche no se lava a sí mismo." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "The bridge that nobody wanted",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "The old bridge {0} built in 1890 and was used by thousands of people every day. A few years ago it was declared unsafe, and since then it has {1} closed to traffic. A new design {2} chosen by the council last spring, but work has not started yet because the plans are still {3} reviewed. The original architect is believed to {4} been inspired by a bridge in Paris. Local residents had a petition {5} up to protect it, and many of them refuse to have the bridge {6} down. In their view, it needs {7} rather than replacing.",
      gaps: [
        { a: ["was"], show: "was" },
        { a: ["been"], show: "been" },
        { a: ["was"], show: "was" },
        { a: ["being"], show: "being" },
        { a: ["have"], show: "have" },
        { a: ["drawn|set|put"], show: "drawn" },
        { a: ["pulled|knocked|torn|taken"], show: "pulled" },
        { a: ["repairing|restoring|fixing|renovating"], show: "repairing" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "My bike has been stolen.", ok: true },
        { s: "So many memes had been died.", ok: false, fix: "So many memes have died." },
        { s: "The parcel was arrived yesterday.", ok: false, fix: "The parcel arrived yesterday." },
        { s: "English is spoken here.", ok: true },
        { s: "The form must be signed.", ok: true },
        { s: "The room is been cleaned.", ok: false, fix: "The room is being cleaned." },
        { s: "I had my hair cut yesterday.", ok: true },
        { s: "I had cut my hair at the hairdresser's.", ok: false, fix: "I had my hair cut at the hairdresser's." },
        { s: "I was given a laptop.", ok: true },
        { s: "To me was given a laptop.", ok: false, fix: "I was given a laptop." },
        { s: "When was the castle built?", ok: true },
        { s: "When the castle was built?", ok: false, fix: "When was the castle built?" },
        { s: "The windows need cleaning.", ok: true },
        { s: "The windows need to clean.", ok: false, fix: "The windows need cleaning." },
        { s: "He got fired last week.", ok: true },
        { s: "What was happened?", ok: false, fix: "What happened?" },
        { s: "I hate being interrupted.", ok: true },
        { s: "The car was stole.", ok: false, fix: "The car was stolen." },
        { s: "He is thought to have left the country.", ok: true },
        { s: "Is said that he's rich.", ok: false, fix: "It is said that he's rich." }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Activa y pasiva",
      intro: "Encuentra las parejas: cada forma activa con su pasiva.",
      pairs: [
        ["they build", "it is built"], ["they built", "it was built"], ["they are building", "it is being built"],
        ["they have built", "it has been built"], ["they will build", "it will be built"], ["they must build", "it must be built"],
        ["they had built", "it had been built"], ["they were building", "it was being built"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Mudanza en Mánchester",
      intro: "Te acabas de mudar a un piso de alquiler en Mánchester y todo falla. Elige siempre la frase bien construida.",
      nodes: [
        { text: "Llamas al casero: la caldera no funciona desde que llegaste. Le dices:",
          o: [
            { t: "The boiler needs fixing. Could you have someone look at it?", ok: true, fb: "«Of course, I'll send a plumber tomorrow.»" },
            { t: "The boiler needs to fix. Could you have someone to look at it?", fb: "Dos calcos: needs fixing y have someone look (sin to)." },
            { t: "The boiler is needing fix.", fb: "El casero no entiende. needs fixing." }
          ] },
        { text: "Al día siguiente el fontanero pregunta qué ha pasado con la caldera:",
          o: [
            { t: "I don't know. It just stopped working.", ok: true, fb: "«Let me have a look.»" },
            { t: "I don't know what was happened.", fb: "happen no tiene pasiva: what happened." },
            { t: "It was stopped by itself.", fb: "Suena a que alguien la paró. It just stopped." }
          ] },
        { text: "Vas a la oficina de correos: esperabas un paquete y no ha llegado.",
          o: [
            { t: "My parcel should have been delivered on Monday, but it hasn't arrived.", ok: true, fb: "«Let me check the tracking number.»" },
            { t: "My parcel should have delivered on Monday, but it hasn't been arrived.", fb: "Falta been en la primera parte y sobra en la segunda." },
            { t: "My parcel should be delivered on Monday, but it isn't arrived.", fb: "Monday ya pasó: should have been. Y arrive sin pasiva." }
          ] },
        { text: "En el ayuntamiento te preguntan si te dieron un número de registro:",
          o: [
            { t: "Yes, I was given one last week.", ok: true, fb: "«Perfect, that makes things easier.»" },
            { t: "Yes, to me was given one last week.", fb: "Calco del español: la persona es el sujeto." },
            { t: "Yes, I gave one last week.", fb: "Eso es que lo diste tú." }
          ] },
        { text: "Un vecino te pregunta por qué llevas el pelo tan corto:",
          o: [
            { t: "I had it cut yesterday. Too short, I know.", ok: true, fb: "El vecino se ríe: «It'll grow back!»" },
            { t: "I cut my hair yesterday in a hairdresser.", fb: "Suena a que te lo cortaste tú, y es at the hairdresser's." },
            { t: "I had cut it yesterday.", fb: "Past perfect: te lo cortaste tú, antes de algo." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Todo arreglado en una semana. Tu casero dice que eres el inquilino ideal." },
        { max: 2, text: "🎉 Caldera funcionando y paquete en camino. Unos tropiezos sin importancia." },
        { max: 99, text: "🥶 Sigues sin calefacción. Repasa la teoría y vuelve a intentarlo." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "La historia de un edificio",
      intro: "Escribe cinco o seis frases sobre un edificio o monumento de tu ciudad: cuándo se construyó, qué se le ha hecho y qué se va a hacer.",
      checklist: [
        "He usado la pasiva en al menos tres tiempos distintos.",
        "No he puesto en pasiva verbos como happen, die o arrive.",
        "He traducido algún «se» sin calcarlo (people, for sale, it was built).",
        "He usado have something done o need + -ing.",
        "Reto C1: he incluido is thought / believed to have been."
      ],
      plan: [
        "Origen: cuándo y por quién se construyó (was built by).",
        "Cambios desde entonces (has been restored, was damaged).",
        "Situación actual y futuro (is being repaired, will be opened)."
      ],
      words: [70, 110],
      model: "The old market in my town was built in 1905 and was designed by a local architect. It is believed to have been inspired by a market in Barcelona. It was badly damaged in a fire in the 1970s and has been restored twice since then. At the moment the roof is being repaired, and the council has had the facade cleaned. The whole building will be reopened next spring, although the car park still needs finishing." },

    { id: "redacta-informe", type: "write", icon: "📑", label: "Redacción", level: "C1", exam: "C1 Advanced · Writing Part 2 (informe)",
      title: "Informe sobre una reforma",
      genre: "Informe", words: [220, 260], minutes: 40,
      task: "Tu empresa ha reformado la oficina este año. El director te pide un informe que describa qué se ha hecho, qué problemas ha habido y qué falta por hacer, con recomendaciones.",
      plan: [
        "Introducción: propósito del informe (The aim of this report is to…).",
        "Lo que se ha hecho: pasivas en present perfect y past simple.",
        "Problemas: nominalizaciones (a delay in, a lack of).",
        "Pendiente y recomendaciones: needs + -ing, should be + participio."
      ],
      useful: ["The aim of this report is to…", "A number of changes have been made.", "It was decided that…", "The delay was caused by…", "The heating system still needs replacing.", "It is recommended that…"],
      checklist: [
        "Pasiva en varios tiempos y al menos una con modal.",
        "Al menos dos nominalizaciones (a reduction in, a decision to).",
        "Ningún verbo intransitivo en pasiva.",
        "Encabezados y registro formal, sin contracciones."
      ],
      model: "Report on the Office Refurbishment\n\nIntroduction\nThe aim of this report is to summarise the work that has been carried out this year and to recommend further improvements.\n\nWork completed\nA number of changes have been made since January. The open-plan area was redesigned in spring, and new soundproof meeting rooms have been installed on the second floor. In addition, all the lighting has been replaced with energy-efficient lamps, which has led to a noticeable reduction in electricity costs.\n\nProblems\nThe project was delayed by almost two months. The delay was caused mainly by a shortage of materials, although a lack of communication between contractors also played a part. Several employees complained that they had not been informed about the schedule in advance.\n\nPending work\nThe kitchen is currently being refurbished and is expected to be finished by the end of the month. However, the heating system still needs replacing, and the windows on the north side need repairing before winter.\n\nRecommendations\nIt is recommended that staff should be consulted before the next phase begins. Furthermore, a weekly update should be sent to all departments so that delays can be anticipated. If these measures are adopted, the remaining work is likely to be completed with far less disruption.",
      next: "reescribe la sección de problemas como un correo informal a un compañero." }
  ],

  // Recorrido de la unidad: cada etapa enlaza su teoría con su práctica.
  path: [
    { title: "Formas de la pasiva", level: "B2", desc: "be + participio en todos los tiempos", steps: [{ ex: "descubre", pre: true }, { t: "formas" }, { ex: "tiempos" }, { t: "cuando" }, { ex: "opciones-b2" }] },
    { title: "Verbos sin pasiva", level: "B2", desc: "die, happen, arrive, disappear", steps: [{ t: "die" }, { ex: "intransitivos" }] },
    { title: "La «se» española", level: "B2", desc: "for sale, is spoken, people, you", steps: [{ t: "se" }, { ex: "se-traduce" }] },
    { title: "Dos objetos y get", level: "B2", desc: "I was given; he got fired", steps: [{ t: "dos" }, { ex: "dos-objetos" }, { ex: "get-passive" }] },
    { title: "have something done", level: "B2", desc: "La causativa", steps: [{ t: "causativa" }, { ex: "causativa" }, { ex: "orden-causativa" }, { ex: "causativa-es" }, { ex: "sb-do" }] },
    { title: "Pronunciación", level: "B2", desc: "been y was débiles, -ed del participio", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "kwt-b2" }, { ex: "ordena" }] },
    { title: "-ing e infinitivo pasivos", level: "C1", desc: "being told, to be done, needs cleaning", steps: [{ t: "infger" }, { ex: "infger" }, { ex: "needs" }] },
    { title: "Pasiva de opinión en pasado", level: "C1", desc: "is thought to have been", steps: [{ t: "reporting" }, { ex: "reporting" }] },
    { title: "Registro formal", level: "C1", desc: "Pasiva y nominalización", steps: [{ t: "formal" }, { ex: "formal" }, { ex: "nominaliza" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }, { ex: "redacta-informe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "manchester", icon: "🏠", title: "Mudanza en Mánchester", desc: "Cinco gestiones para sobrevivir a tu primera semana de alquiler.",
      steps: [{ ex: "historia" }] },
    { id: "redaccion", icon: "🗞️", title: "La redacción del periódico", desc: "Eres corrector en un diario local y hoy toca revisar las noticias.",
      steps: [
        { say: "Bienvenido a la <b>redacción</b>. El becario escribe noticias con pasivas imposibles. Primero, encuentra los fallos." },
        { ex: "detective" },
        { say: "Ahora el jefe quiere titulares con pasiva de opinión: «se cree que…»." },
        { ex: "reporting" },
        { say: "Un artículo de opinión necesita registro formal." },
        { ex: "nominaliza" },
        { say: "Última prueba: sesenta segundos contra el cierre de edición." },
        { ex: "contrarreloj" },
        { say: "Edición cerrada sin erratas. El director te ofrece un puesto fijo." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "formal" }, { ex: "cloze" }, { ex: "kwt-b2" }] }
});
