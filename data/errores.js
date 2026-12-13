/* Unidad: Errores habituales. Va fuera de la ruta (data/curriculum.js, «extra») y tiene acceso propio en la portada.
   Fuente: el «Informe de errores sistemáticos» de las clases. Las frases de partida son las que se dijeron en clase,
   sin nombres ni datos personales. No explica gramática nueva: cada apartado remite a la unidad que la desarrolla. */
(window.UNITS = window.UNITS || []).push({
  id: "errores",
  title: "Errores habituales",
  subtitle: "Tus frases de clase, corregidas una a una",
  block: "Repaso",
  icon: "🎯",

  theory: [
    { id: "preguntas", level: "B2", title: "Preguntas: dónde va el auxiliar", html: `
      <p>Es el error que más se repite. Son dos fallos opuestos:</p>
      <table class="grid">
        <tr><th>Tipo</th><th>Dijiste</th><th>Correcto</th></tr>
        <tr><td>Directa</td><td><s>Why I look exhausted?</s></td><td><span class="en">Why <b>do I</b> look exhausted?</span></td></tr>
        <tr><td>Directa</td><td><s>How are evolving the protests?</s></td><td><span class="en">How <b>are the protests</b> evolving?</span></td></tr>
        <tr><td>Indirecta</td><td><s>I want to show you what have I written.</s></td><td><span class="en">I want to show you what <b>I have</b> written.</span></td></tr>
        <tr><td>Indirecta</td><td><s>Do you remember what were we saying?</s></td><td><span class="en">Do you remember what <b>we were</b> saying?</span></td></tr>
      </table>
      <p><b>Regla.</b> En una pregunta directa, el auxiliar va antes del sujeto. Después de <span class="en">I know, I wonder, tell me, I want to see, do you remember</span>, el orden es el de una afirmación. Se desarrolla en «Questions &amp; word order».</p>` },
    { id: "sujeto", level: "B2", title: "Ni verbos sin sujeto ni sujetos dobles", html: `
      <ul>
        <li>Falta el sujeto: <s>but are easy numbers</s> → <span class="en">but <b>they</b> are easy numbers</span>; <s>Can be.</s> → <span class="en"><b>It</b> could be.</span>; <s>Makes sense?</s> → <span class="en"><b>Does that</b> make sense?</span></li>
        <li>Sobra un sujeto: <s>The bedroom it's very quiet.</s> → <span class="en">The bedroom <b>is</b> very quiet.</span></li>
        <li><s>It looks I'm smarter.</s> → <span class="en">It looks <b>like</b> I'm smarter.</span></li>
      </ul>
      <p>Antes de cada verbo, pregúntate «¿quién?». Si ya lo has dicho (<span class="en">the bedroom</span>), no lo repitas con <span class="en">it</span>. Se desarrolla en «Subjects: it, there &amp; dummy subjects».</p>` },
    { id: "verbos", level: "B2", title: "Cada verbo con su estructura", html: `
      <table class="grid">
        <tr><th>Calco</th><th>Correcto</th></tr>
        <tr><td><s>able of doing</s></td><td><span class="en">able <b>to do</b></span></td></tr>
        <tr><td><s>make me to do</s></td><td><span class="en">make me <b>do</b></span></td></tr>
        <tr><td><s>I hope you to be</s></td><td><span class="en">I hope you <b>are</b></span></td></tr>
        <tr><td><s>avoid to talk</s></td><td><span class="en">avoid <b>talking</b></span></td></tr>
        <tr><td><s>do you prefer I ignore it?</s></td><td><span class="en"><b>would you rather I ignored</b> it?</span></td></tr>
        <tr><td><s>deep in a topic</s></td><td><span class="en"><b>go deeper into</b> a topic</span></td></tr>
        <tr><td><s>carry experiments</s></td><td><span class="en">carry <b>out</b> experiments</span></td></tr>
        <tr><td><s>assist to a wedding</s></td><td><span class="en"><b>attend</b> a wedding</span></td></tr>
        <tr><td><s>take care with</s></td><td><span class="en"><b>watch out for</b></span></td></tr>
        <tr><td><s>married with</s></td><td><span class="en">married <b>to</b></span></td></tr>
      </table>
      <p>Se desarrolla en «Verb patterns».</p>` },
    { id: "tiempos", level: "B2", title: "Perfecto, pasado y participios", html: `
      <ul>
        <li>Tiempo terminado → pasado simple: <s>I have eaten chocolate when I was younger</s> → <span class="en">I <b>ate</b> chocolate when I was younger.</span></li>
        <li>Desde hace → present perfect + <b>for</b>: <s>I don't use it since three months ago</s> → <span class="en">I <b>haven't used</b> it <b>for</b> three months.</span></li>
        <li>Tras <span class="en">have</span>, participio: <span class="en">have <b>worked</b>, have <b>forgotten</b>, has <b>taken</b>, have <b>corrected</b></span>.</li>
        <li>Tras <span class="en">did / didn't</span>, infinitivo: <s>didn't had</s> → <span class="en">didn't <b>have</b></span>.</li>
        <li><span class="en">die</span> no tiene pasiva: <s>had been died</s> → <span class="en"><b>have died</b></span>.</li>
      </ul>
      <p>Se desarrolla en «Present perfect &amp; past simple» y «Narrative tenses».</p>` },
    { id: "prep", level: "B2", title: "Preposiciones que fallan en casi todas las clases", html: `
      <p><span class="en">work <b>from</b> home · a mistake <b>in</b> the code · work <b>on</b> something · related <b>to</b> · in front <b>of</b> · compared <b>to</b> · <b>at</b> the airport · confidence <b>in</b> · five minutes <b>away</b> · married <b>to</b> · laugh <b>at</b></span></p>
      <p>No se deducen: se aprenden pegadas a su palabra. Se desarrolla en «Prepositions».</p>` },
    { id: "concord", level: "B2", title: "Concordancia y determinantes", html: `
      <ul>
        <li><span class="en">people</span> es plural: <span class="en">people <b>are</b>, people who <b>speak</b></span>.</li>
        <li><span class="en">women … <b>their</b> faces</span>, no <s>her face</s>.</li>
        <li><span class="en"><b>a</b> wide variety of</span>; <span class="en"><b>a lot of</b> effort</span> (incontable), no <s>many efforts</s>.</li>
        <li><span class="en">a friend of <b>mine</b>, some friends of <b>his</b></span>.</li>
        <li><span class="en"><b>My wife and I</b></span>: la otra persona va delante.</li>
      </ul>
      <p>Se desarrolla en «Articles, determiners &amp; agreement».</p>` },
    { id: "vocab", level: "B2", title: "Palabras que se te cruzan", html: `
      <table class="grid">
        <tr><th>Usaste</th><th>Querías decir</th></tr>
        <tr><td>career</td><td><span class="en"><b>degree</b></span> (carrera universitaria)</td></tr>
        <tr><td>remarks</td><td><span class="en"><b>marks / grades</b></span> (notas)</td></tr>
        <tr><td>treat</td><td><span class="en"><b>trait</b></span> (rasgo)</td></tr>
        <tr><td>assist</td><td><span class="en"><b>attend</b></span></td></tr>
        <tr><td>retake</td><td><span class="en"><b>get back to / resume</b></span> (retomar)</td></tr>
        <tr><td>conform</td><td><span class="en"><b>be made up of</b></span></td></tr>
        <tr><td>notorious</td><td><span class="en"><b>noticeable</b></span> (notorious es negativo)</td></tr>
        <tr><td>in compression</td><td><span class="en"><b>in comparison</b></span></td></tr>
        <tr><td>punctuation</td><td><span class="en"><b>rating / score</b></span></td></tr>
        <tr><td>doubling</td><td><span class="en"><b>dubbing</b></span></td></tr>
        <tr><td>familiars</td><td><span class="en"><b>relatives</b></span></td></tr>
        <tr><td>the most majority part</td><td><span class="en"><b>the vast majority</b></span></td></tr>
        <tr><td>genocidical</td><td><span class="en"><b>genocidal</b></span></td></tr>
      </table>
      <p>Se desarrolla en «False friends &amp; confusing words».</p>` },
    { id: "pares", level: "B2", title: "Los pares que no se te entendieron", html: `
      <p>Son las palabras concretas que causaron confusión en clase. Escucha cada par y repítelo en voz alta.</p>
      <table class="grid">
        <tr><th>Par</th><th>IPA</th><th>Clave</th></tr>
        <tr><td><span class="en">wind – wine</span> <button class="spk" data-say="wind. wine.">🔊</button></td><td>/wɪnd/ – /waɪn/</td><td><i>wind</i> lleva /ɪ/ corta y se oye la d final.</td></tr>
        <tr><td><span class="en">live – leave</span> <button class="spk" data-say="live. leave.">🔊</button></td><td>/lɪv/ – /liːv/</td><td>Corta y relajada frente a larga y tensa.</td></tr>
        <tr><td><span class="en">pace – face – base</span> <button class="spk" data-say="pace. face. base.">🔊</button></td><td>/peɪs/ – /feɪs/ – /beɪs/</td><td>La p suelta un golpe de aire; la b vibra.</td></tr>
        <tr><td><span class="en">clothes – clouds</span> <button class="spk" data-say="clothes. clouds.">🔊</button></td><td>/kləʊðz/ – /klaʊdz/</td><td><i>clothes</i> rima con <i>goes</i>, no con <i>loud</i>.</td></tr>
        <tr><td><span class="en">dark – dog</span> <button class="spk" data-say="dark. dog.">🔊</button></td><td>/dɑːk/ – /dɒɡ/</td><td>Vocal larga y k final sorda.</td></tr>
        <tr><td><span class="en">mean – meme</span> <button class="spk" data-say="mean. meme.">🔊</button></td><td>/miːn/ – /miːm/</td><td>Acaba en n: la lengua toca detrás de los dientes.</td></tr>
        <tr><td><span class="en">code – coat</span> <button class="spk" data-say="code. coat.">🔊</button></td><td>/kəʊd/ – /kəʊt/</td><td>Ante d la vocal dura más.</td></tr>
        <tr><td><span class="en">trait – treat</span> <button class="spk" data-say="trait. treat.">🔊</button></td><td>/treɪt/ – /triːt/</td><td><i>trait</i> rima con <i>late</i>.</td></tr>
        <tr><td><span class="en">brain – bran</span> <button class="spk" data-say="brain. bran.">🔊</button></td><td>/breɪn/ – /bræn/</td><td>Diptongo /eɪ/, como en <i>rain</i>.</td></tr>
      </table>
      <p><span class="en">warn</span> y <span class="en">worn</span> suenan igual, /wɔːn/ <button class="spk" data-say="warn. worn.">🔊</button>: ahí no hay nada que distinguir.</p>` },
    { id: "acento", level: "B2", title: "Acento de palabra y finales", html: `
      <ul>
        <li><span class="en"><b>FE</b>minine</span> /ˈfemənɪn/ <button class="spk" data-say="feminine">🔊</button></li>
        <li><span class="en">ap<b>PEAR</b>ance</span> /əˈpɪərəns/ <button class="spk" data-say="appearance">🔊</button></li>
        <li><span class="en">Wiki<b>PE</b>dia</span> /ˌwɪkɪˈpiːdiə/ <button class="spk" data-say="Wikipedia">🔊</button></li>
        <li><span class="en"><b>CRU</b>el</span> /ˈkruːəl/ <button class="spk" data-say="cruel">🔊</button></li>
        <li><span class="en"><b>GRA</b>vity</span> /ˈɡrævəti/ <button class="spk" data-say="gravity">🔊</button></li>
        <li><span class="en"><b>HEAD</b>ache</span> /ˈhedeɪk/ <button class="spk" data-say="headache">🔊</button>: la <i>ch</i> suena /k/ y no hay sílaba de más.</li>
        <li><span class="en">helped</span> /helpt/ <button class="spk" data-say="helped">🔊</button>: una sola sílaba; no <s>help-it</s>.</li>
      </ul>` }
  ],

  exercises: [
    // ---------- Preguntas ----------
    { id: "q-directas", type: "typed", icon: "❓", label: "Corrige tu frase", level: "B2", lenient: true,
      title: "Preguntas directas",
      intro: "Así lo dijiste en clase. Escribe la pregunta bien formada.",
      items: [
        { src: "How did you went with the exams?", a: ["how did (your|the) exams go", "how did you get on (with|in) (your|the) exams", "how did it go with (your|the) exams"], show: "How did your exams go?", why: "Tras did, infinitivo; y el sujeto natural es your exams." },
        { src: "Why you weren't so interested?", a: ["why were not you so interested", "why were you not so interested"], show: "Why weren't you so interested?", why: "Auxiliar antes del sujeto." },
        { src: "Why I look exhausted?", a: ["why do i look (so )?exhausted"], show: "Why do I look exhausted?", why: "Sin auxiliar no hay pregunta: do." },
        { src: "Why it takes so long?", a: ["why does it take so long"], show: "Why does it take so long?", why: "does + infinitivo sin -s." },
        { src: "Why it's not a problem?", a: ["why is not it a problem", "why is it not a problem"], show: "Why isn't it a problem?", why: "isn't delante del sujeto." },
        { src: "How is the people in your class?", a: ["how are the people in your class", "what are the people in your class like"], show: "How are the people in your class?", why: "people es plural: are." },
        { src: "How are evolving the protests?", a: ["how are the protests (evolving|developing|going)"], show: "How are the protests evolving?", why: "auxiliar + sujeto + verbo: el sujeto no va al final." }
      ] },
    { id: "q-indirectas", type: "typed", icon: "🔁", label: "Corrige tu frase", level: "B2", lenient: true,
      title: "Preguntas indirectas",
      intro: "Aquí el fallo es el contrario: sobra la inversión.",
      items: [
        { src: "I want to show you what have I written.", a: ["i want to show you what i have written"], show: "I want to show you what I have written.", why: "Tras I want to show you, orden de afirmación." },
        { src: "Do you remember what were we saying?", a: ["do you remember what we were saying"], show: "Do you remember what we were saying?", why: "what we were, no what were we." },
        { src: "I want to see how are the mountains.", a: ["i want to see what the mountains are like", "i want to see what the mountains look like", "i want to see how the mountains are"], show: "I want to see what the mountains are like.", why: "Sin inversión; y para describir, what… like." },
        { src: "How do you call that?", a: ["what do you call that", "what is that called", "what 's that called"], show: "What do you call that?", why: "«Cómo se llama» = what do you call." },
        { src: "Can you tell me why does it take so long?", a: ["can you tell me why it takes so long"], show: "Can you tell me why it takes so long?", why: "En la indirecta desaparece does y vuelve la -s." }
      ] },

    // ---------- Sujeto ----------
    { id: "s-frases", type: "typed", icon: "👤", label: "Corrige tu frase", level: "B2", lenient: true,
      title: "¿Quién? Cada verbo con su sujeto",
      intro: "Falta un sujeto o sobra uno. Escribe la frase completa.",
      items: [
        { src: "I have numbers, but are easy numbers.", a: ["i have numbers but they are easy( numbers| ones)?"], show: "I have numbers, but they are easy numbers.", why: "are necesita sujeto: they." },
        { src: "Can be.", a: ["it (could|can|might|may) be", "that (could|can|might|may) be", "could be"], show: "It could be.", why: "«Puede ser» = It could be." },
        { src: "Makes sense?", a: ["does (that|it|this) make sense"], show: "Does that make sense?", why: "Pregunta con auxiliar y sujeto." },
        { src: "It looks I'm smarter than I am.", a: ["it looks (like|as if|as though) i am smarter than i am", "it makes me look smarter than i am"], show: "It looks like I'm smarter than I am.", why: "look like / as if + oración." },
        { src: "I think is a good idea.", a: ["i think (that )?it( is| 's) a good idea"], show: "I think it is a good idea.", why: "Tras I think también hace falta sujeto." },
        { src: "The bedroom it's very quiet.", a: ["the bedroom is very quiet"], show: "The bedroom is very quiet.", why: "El sujeto ya está: sobra it." },
        { src: "My flat it's near the station.", a: ["my flat is near the station"], show: "My flat is near the station.", why: "Un solo sujeto." }
      ] },
    { id: "s-toca", type: "error", icon: "👆", label: "Toca el error", level: "B2",
      title: "¿Dónde falla el sujeto?",
      intro: "Toca la palabra donde falta un sujeto o donde sobra.",
      items: [
        { s: "The bedroom it's a very quiet place.", wrong: [2], fix: "The bedroom is a very quiet place.", why: "Sujeto doble." },
        { s: "I tried it, but is too difficult.", wrong: [4], fix: "I tried it, but it is too difficult.", why: "is sin sujeto." },
        { s: "My sister she works in a bank.", wrong: [2], fix: "My sister works in a bank.", why: "Sujeto doble." },
        { s: "In my town there is a market, and is very old.", wrong: [8], fix: "In my town there is a market, and it is very old.", why: "El segundo is necesita it." }
      ] },

    // ---------- Estructuras verbales ----------
    { id: "v-frases", type: "typed", icon: "🧬", label: "Corrige tu frase", level: "B2", lenient: true,
      title: "Calcos de estructura",
      intro: "Cada frase calca una estructura del español. Escríbela como la diría un nativo.",
      items: [
        { src: "I'm not able of doing it.", a: ["i am not able to do it", "i can not do it"], show: "I'm not able to do it.", why: "able to + infinitivo." },
        { src: "It doesn't make me to do the things.", a: ["it does not make me do the things"], show: "It doesn't make me do the things.", why: "make + persona + infinitivo sin to." },
        { src: "I hope you to be well.", a: ["i hope (that )?you are well"], show: "I hope you are well.", why: "hope + oración, no hope + objeto + to." },
        { src: "It's important you to don't forget.", a: ["it( is| 's) important (that )?you do not forget", "it( is| 's) important (for you )?not to forget"], show: "It's important that you don't forget.", why: "It's important that + oración." },
        { src: "Do you prefer I ignore that?", a: ["would you rather i ignored (that|it)", "would you prefer me to ignore (that|it)", "would you prefer it if i ignored (that|it)"], show: "Would you rather I ignored that?", why: "would rather + sujeto + pasado." },
        { src: "I always avoid to talk about it.", a: ["i always avoid talking about it"], show: "I always avoid talking about it.", why: "avoid + -ing." },
        { src: "I wanted to deep in that topic.", a: ["i wanted to go (deeper )?into that topic( in more detail| in detail)?", "i wanted to go into (more )?detail (on|about) that topic", "i wanted to explore that topic( further| in more depth)?"], show: "I wanted to go deeper into that topic.", why: "deep no es verbo: go deeper into." },
        { src: "We carried new experiments.", a: ["we carried out new experiments"], show: "We carried out new experiments.", why: "llevar a cabo = carry out." },
        { src: "I assisted to your friend's wedding.", a: ["i attended your friend 's wedding", "i went to your friend 's wedding"], show: "I attended your friend's wedding.", why: "asistir a = attend, sin preposición." },
        { src: "Take care with those guys.", a: ["watch out for those guys", "beware of those guys", "be careful with those guys"], show: "Watch out for those guys.", why: "ten cuidado con = watch out for." },
        { src: "Her sister got married with a German.", a: ["her sister got married to a german", "her sister married a german"], show: "Her sister got married to a German.", why: "get married to." },
        { src: "I woke up before I would want it.", a: ["i woke up earlier than i wanted( to)?", "i woke up before i wanted to"], show: "I woke up earlier than I wanted to.", why: "Pasado simple: no es una hipótesis." },
        { src: "I was hoping that to be a joke.", a: ["i was hoping (that )?it would be a joke", "i was hoping (that )?it was a joke"], show: "I was hoping it would be a joke.", why: "hope + oración con sujeto." }
      ] },
    { id: "v-elige", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "La estructura que pide el verbo",
      items: [
        { q: "The noise made me ___ .", o: ["jump", "to jump", "jumping", "jumped"], c: 0, why: "make + persona + infinitivo sin to." },
        { q: "I'd rather you ___ anything.", o: ["didn't say", "don't say", "not to say", "won't say"], c: 0, why: "would rather + sujeto + pasado." },
        { q: "She avoids ___ about politics.", o: ["talking", "to talk", "talk", "of talking"], c: 0, why: "avoid + -ing." },
        { q: "Will you be able ___ ?", o: ["to come", "of coming", "coming", "come"], c: 0, why: "able to." },
        { q: "They ___ a survey last month.", o: ["carried out", "carried", "made out", "carried on"], c: 0, why: "carry out a survey." },
        { q: "How many people ___ the lecture?", o: ["attended", "assisted to", "assisted", "attended to"], c: 0, why: "attend + objeto directo." }
      ] },

    // ---------- Tiempos ----------
    { id: "t-frases", type: "typed", icon: "⏳", label: "Corrige tu frase", level: "B2", lenient: true,
      title: "Perfecto, pasado y participios",
      intro: "Corrige el tiempo o la forma del verbo.",
      items: [
        { src: "I have work in something similar.", a: ["i have worked on something similar"], show: "I have worked on something similar.", why: "Participio (worked) y preposición on." },
        { src: "I have eaten chocolate every day when I was younger.", a: ["i ate chocolate every day when i was (younger|young)", "i used to eat chocolate every day when i was (younger|young)"], show: "I ate chocolate every day when I was younger.", why: "when I was younger es tiempo terminado." },
        { src: "I don't use social media since three months ago.", a: ["i have not used social media for three months", "i have not been using social media for three months"], show: "I haven't used social media for three months.", why: "Present perfect + for + duración." },
        { src: "I have not paid attention to it since one and a half year.", a: ["i have not paid attention to it for (a|one) year and a half", "i have not paid attention to it for one and a half years", "i have not paid attention to it for eighteen months"], show: "I haven't paid attention to it for a year and a half.", why: "for + duración; since + punto de partida." },
        { src: "I have forget it.", a: ["i have forgotten it"], show: "I have forgotten it.", why: "forget – forgot – forgotten." },
        { src: "I have correct it.", a: ["i have corrected it"], show: "I have corrected it.", why: "Participio regular: corrected." },
        { src: "He didn't had time.", a: ["he did not have (the )?time"], show: "He didn't have time.", why: "Tras didn't, infinitivo." },
        { src: "So many of them had been died.", a: ["so many of them (have|had) died"], show: "So many of them have died.", why: "die no tiene pasiva." },
        { src: "It's the job he has took.", a: ["it( is| 's) the job (that )?he( has| 's) taken"], show: "It's the job he has taken.", why: "take – took – taken." }
      ] },

    // ---------- Preposiciones ----------
    { id: "p-huecos", type: "typed", icon: "📍", label: "Completa", level: "B2",
      title: "La preposición que falla",
      intro: "Una palabra por hueco.",
      items: [
        { pre: "I work", post: "home three days a week.", a: ["from", "at"], show: "from / at", why: "work from home / at home, no in my house." },
        { pre: "There's a mistake", post: "the code.", a: ["in"], show: "in", why: "a mistake in." },
        { pre: "I'm working", post: "a new project.", a: ["on"], show: "on", why: "work on something." },
        { pre: "It's related", post: "my studies.", a: ["to"], show: "to", why: "related to, no with." },
        { pre: "It happened in front", post: "my eyes.", a: ["of"], show: "of", why: "in front of." },
        { pre: "It's cold compared", post: "yesterday.", a: ["to", "with"], show: "to / with", why: "compared to / with." },
        { pre: "I'll pick you up", post: "the airport.", a: ["at", "from"], show: "at / from", why: "at the airport." },
        { pre: "I have a lot of confidence", post: "you.", a: ["in"], show: "in", why: "confidence in." },
        { pre: "The station is five minutes", post: "from here.", a: ["away"], show: "away", why: "five minutes away, no ago." },
        { pre: "She got married", post: "a German.", a: ["to"], show: "to", why: "married to." },
        { pre: "They laughed", post: "my joke.", a: ["at"], show: "at", why: "laugh at." }
      ] },

    // ---------- Concordancia ----------
    { id: "c-frases", type: "typed", icon: "🔗", label: "Corrige tu frase", level: "B2", lenient: true,
      title: "Concordancia y determinantes",
      items: [
        { src: "Most of the women that covers her face.", a: ["most of the women (who|that) cover their faces?"], show: "Most of the women who cover their faces.", why: "women es plural: cover, their." },
        { src: "People is very friendly there.", a: ["people are very friendly there"], show: "People are very friendly there.", why: "people + verbo en plural." },
        { src: "People who speaks two languages.", a: ["people who speak two languages"], show: "People who speak two languages.", why: "people who speak." },
        { src: "We don't have wide variety of food.", a: ["we do not have a wide variety of food"], show: "We don't have a wide variety of food.", why: "variety es contable: a." },
        { src: "I made many efforts.", a: ["i made (a lot of|much|a great deal of|a big|a real|a huge|every) effort", "i put in a lot of effort", "i put a lot of effort in"], show: "I made a lot of effort.", why: "effort suele ser incontable." },
        { src: "He's a friend of me.", a: ["he( is| 's) a friend of mine", "he( is| 's) my friend"], show: "He's a friend of mine.", why: "of + posesivo: mine." },
        { src: "Some friends of him came.", a: ["some friends of his came", "some of his friends came"], show: "Some friends of his came.", why: "of his." },
        { src: "I and my wife had dinner.", a: ["my wife and i had dinner"], show: "My wife and I had dinner.", why: "La otra persona va primero." }
      ] },

    // ---------- Vocabulario ----------
    { id: "w-elige", type: "mcq", icon: "🪤", label: "Opción múltiple", level: "B2",
      title: "La palabra que querías decir",
      items: [
        { q: "I did a ___ in Biology at university.", o: ["degree", "career", "race", "title"], c: 0, why: "Carrera universitaria = degree." },
        { q: "She always gets good ___ at school.", o: ["marks", "remarks", "notes", "punctuations"], c: 0, why: "Notas = marks (RU) o grades (EE. UU.)." },
        { q: "Patience is her best ___ .", o: ["trait", "treat", "threat", "tract"], c: 0, why: "Rasgo = trait /treɪt/." },
        { q: "I couldn't ___ the meeting.", o: ["attend", "assist", "assist to", "attend to"], c: 0, why: "asistir a = attend." },
        { q: "After the summer I'll ___ the project.", o: ["get back to", "retake", "recover", "return"], c: 0, why: "Retomar = get back to o resume. retake es repetir un examen." },
        { q: "The team ___ five people.", o: ["is made up of", "conforms", "is conformed by", "composes"], c: 0, why: "Estar formado por = be made up of." },
        { q: "There's a ___ difference between them.", o: ["noticeable", "notorious", "noticing", "notified"], c: 0, why: "notorious = tristemente célebre." },
        { q: "It's small in ___ with the old one.", o: ["comparison", "compression", "comparing", "compare"], c: 0, why: "in comparison with." },
        { q: "She ___ her nails red.", o: ["painted", "pinked", "tinted", "dyed"], c: 0, why: "paint your nails." },
        { q: "The film has a ___ of 8 out of 10.", o: ["rating", "punctuation", "qualification", "note"], c: 0, why: "Puntuación = rating o score." },
        { q: "I prefer subtitles to ___ .", o: ["dubbing", "doubling", "doubting", "folding"], c: 0, why: "Doblaje = dubbing." },
        { q: "The room was ___ in light.", o: ["bathed", "impregnated", "pregnant", "embarrassed"], c: 0, why: "bathed in light. impregnate es dejar embarazada." },
        { q: "All my ___ came to the wedding.", o: ["relatives", "familiars", "familiar", "parentage"], c: 0, why: "Familiares = relatives." },
        { q: "My ___ mark this year is 7.5.", o: ["average", "medium", "meme", "half"], c: 0, why: "Nota media = average (o mean) mark." },
        { q: "The ___ of people agree.", o: ["vast majority", "most majority", "biggest part", "most part"], c: 0, why: "the vast majority." },
        { q: "It was a ___ act.", o: ["genocidal", "genocidical", "genocidic", "genocided"], c: 0, why: "Adjetivo: genocidal." }
      ] },
    { id: "w-parejas", type: "match", icon: "🔗", label: "Parejas", level: "B2",
      title: "Lo que dijiste y lo que querías decir",
      intro: "Toca la palabra que usaste y luego la correcta.",
      pairs: [
        ["career (universidad)", "degree"], ["assist", "attend"], ["notorious", "noticeable"], ["punctuation", "rating"],
        ["doubling", "dubbing"], ["familiars", "relatives"], ["retake", "get back to"], ["treat (rasgo)", "trait"]
      ] },

    // ---------- Pronunciación ----------
    { id: "pr-pares", type: "mcq", icon: "👂", label: "Discrimina", level: "B2",
      title: "¿Cuál has oído?",
      intro: "Pulsa Escuchar las veces que quieras y repite la palabra en voz alta antes de elegir.",
      items: [
        { say: "wind", o: ["wind", "wine"], c: 0, why: "wind /wɪnd/." },
        { say: "wine", o: ["wind", "wine"], c: 1, why: "wine /waɪn/." },
        { say: "leave", o: ["live", "leave"], c: 1, why: "leave /liːv/: larga." },
        { say: "live", o: ["live", "leave"], c: 0, why: "live /lɪv/: corta." },
        { say: "pace", o: ["pace", "face", "base"], c: 0, why: "pace /peɪs/." },
        { say: "base", o: ["pace", "face", "base"], c: 2, why: "base /beɪs/." },
        { say: "face", o: ["pace", "face", "base"], c: 1, why: "face /feɪs/." },
        { say: "clothes", o: ["clothes", "clouds"], c: 0, why: "clothes /kləʊðz/." },
        { say: "clouds", o: ["clothes", "clouds"], c: 1, why: "clouds /klaʊdz/." },
        { say: "dark", o: ["dark", "dog"], c: 0, why: "dark /dɑːk/." },
        { say: "dog", o: ["dark", "dog"], c: 1, why: "dog /dɒɡ/." },
        { say: "mean", o: ["mean", "meme"], c: 0, why: "mean /miːn/." },
        { say: "meme", o: ["mean", "meme"], c: 1, why: "meme /miːm/." },
        { say: "code", o: ["code", "coat"], c: 0, why: "code /kəʊd/." },
        { say: "coat", o: ["code", "coat"], c: 1, why: "coat /kəʊt/." },
        { say: "trait", o: ["trait", "treat"], c: 0, why: "trait /treɪt/." },
        { say: "treat", o: ["trait", "treat"], c: 1, why: "treat /triːt/." },
        { say: "brain", o: ["brain", "bran"], c: 0, why: "brain /breɪn/." }
      ] },
    { id: "pr-frases", type: "mcq", icon: "🎧", label: "En contexto", level: "B2",
      title: "La palabra dentro de la frase",
      intro: "Escucha la frase y elige la palabra que suena. Después, repítela entera.",
      items: [
        { say: "The wind was very strong.", o: ["wind", "wine"], c: 0, why: "The wind /wɪnd/ was very strong." },
        { say: "The wine was very strong.", o: ["wind", "wine"], c: 1, why: "The wine /waɪn/ was very strong." },
        { say: "I want to live here.", o: ["live", "leave"], c: 0, why: "live /lɪv/ here." },
        { say: "I want to leave here.", o: ["live", "leave"], c: 1, why: "leave /liːv/ here." },
        { say: "I bought some new clothes.", o: ["clothes", "clouds"], c: 0, why: "clothes /kləʊðz/." },
        { say: "What does it mean?", o: ["mean", "meme"], c: 0, why: "mean /miːn/." },
        { say: "There's a mistake in the code.", o: ["code", "coat"], c: 0, why: "code /kəʊd/." },
        { say: "Honesty is a good trait.", o: ["trait", "treat"], c: 0, why: "trait /treɪt/." },
        { say: "We walked at a slow pace.", o: ["pace", "face", "base"], c: 0, why: "pace /peɪs/." },
        { say: "I like dark chocolate.", o: ["dark", "dog"], c: 0, why: "dark /dɑːk/." }
      ] },
    { id: "pr-acento", type: "mcq", icon: "🥁", label: "Acento", level: "B2", fixed: true,
      title: "¿Dónde cae el acento?",
      intro: "Escucha la palabra y elige la sílaba fuerte. Luego repítela exagerando esa sílaba.",
      items: [
        { say: "feminine", q: "feminine: ¿qué sílaba es la fuerte?", o: ["FE-mi-nine", "fe-MI-nine", "fe-mi-NINE"], c: 0, why: "/ˈfemənɪn/." },
        { say: "appearance", q: "appearance: ¿qué sílaba es la fuerte?", o: ["AP-pear-ance", "ap-PEAR-ance", "ap-pear-ANCE"], c: 1, why: "/əˈpɪərəns/." },
        { say: "Wikipedia", q: "Wikipedia: ¿qué sílaba es la fuerte?", o: ["WI-ki-pe-di-a", "wi-ki-PE-di-a", "wi-ki-pe-DI-a"], c: 1, why: "/ˌwɪkɪˈpiːdiə/." },
        { say: "cruel", q: "cruel: ¿qué sílaba es la fuerte?", o: ["CRU-el", "cru-EL"], c: 0, why: "/ˈkruːəl/." },
        { say: "gravity", q: "gravity: ¿qué sílaba es la fuerte?", o: ["GRA-vi-ty", "gra-VI-ty", "gra-vi-TY"], c: 0, why: "/ˈɡrævəti/." },
        { say: "headache", q: "headache: ¿cómo suena?", o: ["HEAD-ache, con /k/ final", "head-ACHE, con /k/ final", "HEAD-a-che, tres sílabas"], c: 0, why: "/ˈhedeɪk/." },
        { say: "helped", q: "helped: ¿cuántas sílabas?", o: ["Una: /helpt/", "Dos: /ˈhelpɪd/"], c: 0, why: "Tras /p/, la -ed suena /t/ y no añade sílaba." }
      ] },

    // ---------- Juegos ----------
    { id: "rapido", type: "speed", icon: "⚡", label: "Contrarreloj", level: "B2", seconds: 75,
      title: "¿Correcta o incorrecta?",
      intro: "Tus frases y sus versiones buenas, mezcladas. Flecha derecha: correcta. Flecha izquierda: incorrecta.",
      items: [
        { s: "Why does it take so long?", ok: true },
        { s: "Why I look exhausted?", ok: false, fix: "Why do I look exhausted?" },
        { s: "Do you remember what were we saying?", ok: false, fix: "Do you remember what we were saying?" },
        { s: "I want to show you what I have written.", ok: true },
        { s: "Does that make sense?", ok: true },
        { s: "I think is a good idea.", ok: false, fix: "I think it is a good idea." },
        { s: "The bedroom it's very quiet.", ok: false, fix: "The bedroom is very quiet." },
        { s: "It made me laugh.", ok: true },
        { s: "I always avoid to talk about it.", ok: false, fix: "I always avoid talking about it." },
        { s: "She got married to a German.", ok: true },
        { s: "I attended the wedding.", ok: true },
        { s: "He didn't had time.", ok: false, fix: "He didn't have time." },
        { s: "I haven't used it for three months.", ok: true },
        { s: "I don't use it since three months ago.", ok: false, fix: "I haven't used it for three months." },
        { s: "It's related with my studies.", ok: false, fix: "It's related to my studies." },
        { s: "I work from home.", ok: true },
        { s: "People is very friendly.", ok: false, fix: "People are very friendly." },
        { s: "He's a friend of mine.", ok: true },
        { s: "We don't have wide variety.", ok: false, fix: "We don't have a wide variety." },
        { s: "The vast majority agree.", ok: true }
      ] },
    { id: "memoria", type: "memory", icon: "🧠", label: "Memory", level: "B2",
      title: "Calco y corrección",
      intro: "Empareja cada calco con su forma correcta.",
      pairs: [
        ["assist to", "attend"], ["able of doing", "able to do"], ["avoid to talk", "avoid talking"],
        ["related with", "related to"], ["married with", "married to"], ["make me to do", "make me do"]
      ] }
  ],

  path: [
    { title: "Preguntas", level: "B2", desc: "Auxiliar en las directas, orden normal en las indirectas", steps: [{ t: "preguntas" }, { ex: "q-directas" }, { ex: "q-indirectas" }] },
    { title: "Sujeto", level: "B2", desc: "Ni verbos sin sujeto ni sujetos dobles", steps: [{ t: "sujeto" }, { ex: "s-frases" }, { ex: "s-toca" }] },
    { title: "Estructuras verbales", level: "B2", desc: "able to, make sb do, avoid -ing, attend", steps: [{ t: "verbos" }, { ex: "v-frases" }, { ex: "v-elige" }] },
    { title: "Tiempos y participios", level: "B2", desc: "for / since, didn't have, forgotten", steps: [{ t: "tiempos" }, { ex: "t-frases" }] },
    { title: "Preposiciones", level: "B2", desc: "related to, work on, confidence in", steps: [{ t: "prep" }, { ex: "p-huecos" }] },
    { title: "Concordancia", level: "B2", desc: "people are, a friend of mine", steps: [{ t: "concord" }, { ex: "c-frases" }] },
    { title: "Vocabulario", level: "B2", desc: "degree, trait, noticeable, rating", steps: [{ t: "vocab" }, { ex: "w-elige" }, { ex: "w-parejas" }] },
    { title: "Pares de pronunciación", level: "B2", desc: "wind / wine, clothes / clouds, pace / face / base", steps: [{ t: "pares" }, { ex: "pr-pares" }, { ex: "pr-frases" }] },
    { title: "Acento de palabra", level: "B2", desc: "feminine, appearance, Wikipedia", steps: [{ t: "acento" }, { ex: "pr-acento" }] }
  ],

  games: ["rapido", "memoria"]
});
