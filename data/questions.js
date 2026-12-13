/* Unidad: Questions & word order (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 49-52;
   Advanced Grammar in Use (3.ª ed.). Todos los ejercicios son originales.
   Construida a partir de los errores reales del informe de clases (sección 1). */
(window.UNITS = window.UNITS || []).push({
  id: "questions",
  title: "Questions & word order",
  subtitle: "Preguntas directas e indirectas, auxiliares y orden de palabras",
  block: "Oración",
  icon: "❓",
  ipa: {
    whether: "ˈweðə", wonder: "ˈwʌndə", whoever: "huːˈevə", whatever: "wɒtˈevə", exhausted: "ɪɡˈzɔːstɪd",
    auxiliary: "ɔːɡˈzɪliəri", intonation: "ˌɪntəˈneɪʃn", rhetorical: "rɪˈtɒrɪkl", inquire: "ɪnˈkwaɪə",
    evolving: "ɪˈvɒlvɪŋ", believe: "bɪˈliːv", although: "ɔːlˈðəʊ"
  },

  theory: [
    { id: "aux", level: "B2", title: "La fórmula: (wh-) + auxiliar + sujeto + verbo", html: `
      <p>En español basta con la entonación: «¿Por qué parezco agotado?». En inglés hace falta un <b>auxiliar delante del sujeto</b>:</p>
      <table class="grid">
        <tr><th>Wh-</th><th>Auxiliar</th><th>Sujeto</th><th>Verbo</th><th></th></tr>
        <tr><td>Why</td><td><b>do</b></td><td>I</td><td>look</td><td>exhausted?</td></tr>
        <tr><td>How</td><td><b>did</b></td><td>your exams</td><td>go?</td><td></td></tr>
        <tr><td>Why</td><td><b>does</b></td><td>it</td><td>take</td><td>so long?</td></tr>
        <tr><td>How</td><td><b>are</b></td><td>the protests</td><td>evolving?</td><td></td></tr>
        <tr><td>How</td><td><b>has</b></td><td>your life</td><td>changed?</td><td></td></tr>
      </table>
      <ul>
        <li>Si no hay auxiliar en la afirmativa, aparece <b>do / does / did</b>, y el verbo vuelve al infinitivo: <span class="en">How did you <b>go</b>?</span> <s>How did you went?</s></li>
        <li>Con <b>be</b> y con tiempos compuestos, el auxiliar ya está: se coloca delante. <span class="en">How <b>are</b> the protests evolving?</span> <s>How are evolving the protests?</s></li>
        <li>El sujeto entero (aunque sea largo) va detrás del auxiliar: <span class="en">How did <b>your first week at the new job</b> go?</span></li>
      </ul>` },
    { id: "concord", level: "B2", title: "Concordancia y negativas", html: `
      <ul>
        <li>El auxiliar concuerda con el sujeto que viene detrás: <span class="en">How <b>are</b> the people in your class?</span> (<i>people</i> es plural) <s>How is the people</s>. <span class="en">What <b>were</b> the results like?</span></li>
        <li>En las preguntas negativas, el <i>n't</i> va pegado al auxiliar y delante del sujeto: <span class="en">Why <b>weren't you</b> interested?</span> <s>Why you weren't…</s>. <span class="en">Why <b>isn't it</b> a belief?</span></li>
        <li>Sin contraer, <i>not</i> va detrás del sujeto y suena formal: <span class="en">Why were you not interested?</span></li>
        <li>La pregunta negativa sirve para mostrar sorpresa o esperar un «sí»: <span class="en">Didn't you get my message?</span> (¿no te llegó?) / <span class="en">Isn't it a lovely day?</span></li>
      </ul>` },
    { id: "sujeto", level: "B2", title: "Preguntas de sujeto y de objeto", html: `
      <p>Cuando <i>who / what / which</i> es el <b>sujeto</b>, no hay auxiliar y el orden es el de una afirmación:</p>
      <ul>
        <li><span class="en"><b>Who called</b> you?</span> (alguien te llamó: ¿quién?) — <span class="en"><b>Who did you call</b>?</span> (tú llamaste a alguien: ¿a quién?)</li>
        <li><span class="en"><b>What happened</b>?</span> <s>What did happen?</s> — <span class="en">What <b>did</b> she say?</span></li>
        <li><span class="en"><b>Which team won</b>?</span> / <span class="en">How many people <b>came</b>?</span></li>
      </ul>
      <p>Truco: si la respuesta sustituye al sujeto (<i>Ana called me</i>), no hay <i>do</i>.</p>` },
    { id: "prep", level: "B2", title: "La preposición al final", html: `
      <p>En español la preposición va delante («¿Con quién hablaste?»). En inglés corriente va <b>al final</b>:</p>
      <ul>
        <li><span class="en">Who did you speak <b>to</b>?</span> / <span class="en">What are you looking <b>at</b>?</span> / <span class="en">Where are you <b>from</b>?</span></li>
        <li><span class="en">What is this <b>for</b>?</span> (¿para qué sirve?) / <span class="en">What was the film <b>about</b>?</span></li>
        <li>Formal: <span class="en"><b>To whom</b> did you speak?</span> Solo en textos muy cuidados; tras preposición, <i>whom</i>, nunca <i>who</i>.</li>
      </ul>
      <p>Y dos fórmulas fijas que se calcan mal:</p>
      <ul>
        <li><span class="en"><b>What</b> do you call this in English?</span> <s>How do you call this?</s> (pero <span class="en">How do you <b>say</b> «sobremesa»?</span>)</li>
        <li><span class="en"><b>What</b> is it <b>like</b>?</span> = ¿cómo es? / <span class="en"><b>What</b> does it <b>look like</b>?</span> = ¿qué aspecto tiene? <span class="en"><b>How</b> is she?</span> pregunta por la salud o el ánimo.</li>
      </ul>` },
    { id: "indirectas", level: "B2", title: "Preguntas indirectas: el orden se endereza", html: `
      <p>Es el error contrario: tras <b>I know, I wonder, tell me, do you know, I want to see, I don't remember…</b> la pregunta pierde la inversión y el <i>do</i>:</p>
      <table class="grid">
        <tr><th>Directa</th><th>Indirecta</th></tr>
        <tr><td><span class="en">What <b>have I</b> written?</span></td><td><span class="en">I want to show you what <b>I have</b> written.</span></td></tr>
        <tr><td><span class="en">What <b>were we</b> saying?</span></td><td><span class="en">Do you remember what <b>we were</b> saying?</span></td></tr>
        <tr><td><span class="en">What time <b>is it</b>?</span></td><td><span class="en">Do you know what time <b>it is</b>?</span></td></tr>
        <tr><td><span class="en">Where <b>does</b> she live?</span></td><td><span class="en">I wonder where she <b>lives</b>.</span></td></tr>
        <tr><td><span class="en"><b>Is</b> it open?</span></td><td><span class="en">Can you tell me <b>if / whether</b> it's open?</span></td></tr>
      </table>
      <p>Sin pregunta-palabra, se añade <b>if</b> o <b>whether</b>. La interrogación final depende de la frase principal: <span class="en">I wonder why she left<b>.</b></span> / <span class="en">Do you know why she left<b>?</b></span></p>` },
    { id: "tags", level: "B2", title: "Question tags", html: `
      <ul>
        <li>Afirmativa → tag negativo; negativa → tag positivo, con el mismo auxiliar: <span class="en">You live here, <b>don't you</b>?</span> / <span class="en">She hasn't called, <b>has she</b>?</span></li>
        <li>Casos especiales: <span class="en">I'm right, <b>aren't I</b>?</span> / <span class="en">Let's go, <b>shall we</b>?</span> / <span class="en">Open the window, <b>will you</b>?</span> / <span class="en">Nobody came, <b>did they</b>?</span> / <span class="en">Nothing happened, <b>did it</b>?</span></li>
        <li>No existe un tag único como «¿no?» o «¿verdad?»: <s>You are tired, no?</s> Coloquialmente se oye <i>right?</i>, pero el tag es lo natural.</li>
      </ul>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: entonación y formas débiles", html: `
      <p>Pulsa 🔊 para oír cada ejemplo.</p>
      <table class="grid">
        <tr><th>Tipo</th><th>Ejemplo</th><th>Entonación</th></tr>
        <tr><td>Wh-</td><td><span class="en">Where do you live?</span> <button class="spk" data-say="Where do you live?">🔊</button></td><td>Baja al final ↘. Si subes, suena a que no has oído la respuesta.</td></tr>
        <tr><td>Sí / no</td><td><span class="en">Do you live here?</span> <button class="spk" data-say="Do you live here?">🔊</button></td><td>Sube al final ↗.</td></tr>
        <tr><td>Tag que confirma</td><td><span class="en">It's cold, isn't it?</span> <button class="spk" data-say="It's cold, isn't it?">🔊</button></td><td>Baja ↘: das por hecho que el otro está de acuerdo.</td></tr>
        <tr><td>Tag que pregunta</td><td><span class="en">You're coming, aren't you?</span> <button class="spk" data-say="You're coming, aren't you?">🔊</button></td><td>Sube ↗: de verdad no lo sabes.</td></tr>
      </table>
      <p>Los auxiliares casi desaparecen en el habla rápida:</p>
      <table class="grid">
        <tr><th>Escrito</th><th>Suena</th></tr>
        <tr><td><span class="en">do you</span> <button class="spk" data-say="What do you want?">🔊</button></td><td>/djə/ o /dʒə/: <i>Whaddya want?</i></td></tr>
        <tr><td><span class="en">did you</span> <button class="spk" data-say="Did you see it?">🔊</button></td><td>/ˈdɪdʒə/: la «d» y la «y» se funden en /dʒ/.</td></tr>
        <tr><td><span class="en">would you</span> <button class="spk" data-say="Would you like a coffee?">🔊</button></td><td>/ˈwʊdʒə/</td></tr>
        <tr><td><span class="en">are you</span> <button class="spk" data-say="Where are you going?">🔊</button></td><td>/ə jə/: <i>Where're ya going?</i></td></tr>
      </table>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "formal", level: "C1", title: "Preguntas indirectas en registro formal", html: `
      <p>En correos y escritos formales, una pregunta indirecta suena más cortés que una directa:</p>
      <ul>
        <li><span class="en">I was wondering <b>whether you could</b> send me the figures.</span></li>
        <li><span class="en">Could you let me know <b>when the report will be</b> ready?</span> <s>when will the report be</s></li>
        <li><span class="en">I would be grateful if you could tell me <b>what the deadline is</b>.</span></li>
        <li><span class="en">May I ask <b>why the decision was</b> changed?</span></li>
      </ul>
      <p>En estilo indirecto se retrocede el tiempo y se pierde la inversión: <span class="en">She asked me <b>where I had studied</b>.</span> <s>where had I studied</s>. Con <i>whether</i> se puede usar <i>or not</i> y <i>to</i> + infinitivo: <span class="en">They asked <b>whether to</b> wait.</span></p>` },
    { id: "eco", level: "C1", title: "Preguntas eco, retóricas y How come", html: `
      <ul>
        <li><b>Eco</b>: repiten lo que no has oído o no te crees, sin cambiar el orden: <span class="en">You did <b>what</b>?</span> / <span class="en">She's moving <b>where</b>?</span> Respuestas cortas de sorpresa: <span class="en">«I've resigned.» «<b>Have you</b>?»</span></li>
        <li><b>Retóricas</b>: no esperan respuesta. <span class="en">Who cares?</span> / <span class="en">What's the point?</span> / <span class="en">Isn't that what we all want?</span> / <span class="en">Why bother?</span></li>
        <li><b>How come</b> = ¿cómo es que…? Lleva orden de afirmación: <span class="en">How come <b>you didn't</b> tell me?</span> <s>How come did you…</s></li>
        <li><b>What for</b>, <b>Why not</b> + infinitivo: <span class="en">Why not ask her directly?</span></li>
      </ul>` },
    { id: "ever", level: "C1", title: "Who ever / whoever, whatever, however", html: `
      <ul>
        <li>Para reforzar una pregunta de sorpresa o enfado: <span class="en">What <b>on earth</b> are you doing?</span> / <span class="en">Who <b>ever</b> told you that?</span> / <span class="en">How <b>ever</b> did you manage?</span></li>
        <li>Como conectores («quienquiera que», «lo que sea»): <span class="en"><b>Whoever</b> wrote this, it's brilliant.</span> / <span class="en">Take <b>whatever</b> you need.</span> / <span class="en"><b>However</b> hard I try, I can't remember.</span></li>
        <li><i>However</i> con este valor va seguido de adjetivo o adverbio, no de coma.</li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["Why do you look so tired?", "How did the interview go?", "Where does she work?"],
          q: "¿Qué aparece siempre entre la palabra interrogativa y el sujeto?",
          o: ["Un auxiliar (do, does, did)", "El verbo principal", "Nada: el orden es como en español"], c: 0,
          why: "Las preguntas necesitan auxiliar delante del sujeto. Si no hay otro, se usa do." },
        { ex: ["Do you know what time it is?", "I wonder where she lives.", "Tell me what you've written."],
          q: "Fíjate en la parte después de what / where. ¿Qué orden tiene?",
          o: ["El de una afirmación: sujeto + verbo", "El de una pregunta: auxiliar + sujeto", "Depende del verbo"], c: 0,
          why: "En las preguntas indirectas desaparecen la inversión y el do." },
        { ex: ["Who called you?", "What happened?", "Which team won?"],
          q: "¿Por qué no llevan do / did?",
          o: ["Porque who / what / which es el sujeto", "Porque son preguntas cortas", "Porque están en pasado"], c: 0,
          why: "Si la palabra interrogativa es el sujeto, no hay auxiliar." }
      ] },

    { id: "aux-mcq", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "¿Dónde va el auxiliar?",
      items: [
        { q: "How ___ ?", o: ["did your exams go", "did your exams went", "went your exams", "your exams went"], c: 0, why: "did + sujeto + infinitivo." },
        { q: "Why ___ so exhausted?", o: ["do I look", "I look", "look I", "am I look"], c: 0, why: "Presente simple: do + sujeto + verbo." },
        { q: "How ___ the people in your class?", o: ["are", "is", "does", "do"], c: 0, why: "people es plural: are." },
        { q: "How ___ ?", o: ["are the protests evolving", "are evolving the protests", "the protests are evolving", "do the protests evolving"], c: 0, why: "El sujeto va entre el auxiliar y el -ing." },
        { q: "Why ___ so long?", o: ["does it take", "it takes", "takes it", "is it take"], c: 0, why: "does + it + take." },
        { q: "Why ___ interested in the course?", o: ["weren't you", "you weren't", "you weren't you", "didn't you were"], c: 0, why: "Pregunta negativa: auxiliar + n't + sujeto." },
        { q: "What ___ the results like?", o: ["were", "was", "did", "have"], c: 0, why: "results es plural." },
        { q: "How long ___ here?", o: ["have you lived", "you have lived", "do you living", "have lived you"], c: 0, why: "have + sujeto + participio." }
      ] },

    { id: "aux-huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Escribe la pregunta",
      intro: "Escribe solo lo que falta, con el verbo de la pista. Puedes usar contracciones.",
      items: [
        { pre: "How", hint: "your weekend / go", post: "?", a: ["did your weekend go"], show: "did your weekend go", why: "Pasado: did + sujeto + infinitivo." },
        { pre: "Why", hint: "it / take", post: "so long to get a visa?", a: ["does it take"], show: "does it take", why: "Presente simple con it: does." },
        { pre: "Where", hint: "you / be", post: "last night?", a: ["were you"], show: "were you", why: "Con be, solo se invierte." },
        { pre: "How", hint: "your happiness / change", post: "since you moved?", a: ["has your happiness changed"], show: "has your happiness changed", why: "Present perfect: has + sujeto + participio." },
        { pre: "Why", hint: "not / it / be", post: "a religious belief?", a: ["is not it", "is it not"], show: "isn't it", why: "Negativa contraída: isn't + it." },
        { pre: "What", hint: "the new flat / look like", post: "?", a: ["does the new flat look like"], show: "does the new flat look like", why: "What does it look like? = ¿qué aspecto tiene?" }
      ] },

    { id: "sujeto-mcq", type: "mcq", icon: "👤", label: "Elige", level: "B2",
      title: "¿Sujeto u objeto?",
      items: [
        { q: "Ana phoned someone. → Who ___ ?", o: ["did Ana phone", "phoned Ana", "Ana phoned", "did phone Ana"], c: 0, why: "Preguntamos por el objeto: auxiliar." },
        { q: "Someone phoned Ana. → Who ___ Ana?", o: ["phoned", "did phone", "did phoned", "does phone"], c: 0, why: "who es el sujeto: sin auxiliar." },
        { q: "What ___ at the meeting?", o: ["happened", "did happen", "did it happen", "was happened"], c: 0, why: "what es el sujeto de happen." },
        { q: "What ___ at the meeting?", o: ["did they decide", "they decided", "decided they", "did they decided"], c: 0, why: "what es el objeto de decide." },
        { q: "How many people ___ to the party?", o: ["came", "did come", "did they come", "they came"], c: 0, why: "how many people es el sujeto." },
        { q: "Which of you ___ my charger?", o: ["has taken", "have you taken", "did you take", "you took"], c: 0, why: "Which of you es el sujeto; el verbo va en singular." }
      ] },

    { id: "sujeto-huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Pregunta por la parte en negrita",
      intro: "Escribe la pregunta completa.",
      items: [
        { src: "MARK broke the window.", a: ["who broke the window"], show: "Who broke the window?", why: "Preguntamos por el sujeto: sin did." },
        { src: "Mark broke THE WINDOW.", a: ["what did mark break"], show: "What did Mark break?", why: "Preguntamos por el objeto: did." },
        { src: "SOMETHING strange happened yesterday.", a: ["what happened yesterday"], show: "What happened yesterday?", why: "What es el sujeto." },
        { src: "Sara is waiting for HER BROTHER.", a: ["who (is|'s) sara waiting for", "whom is sara waiting for", "for whom is sara waiting"], show: "Who is Sara waiting for?", why: "La preposición se queda al final." }
      ] },

    { id: "prep-ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2",
      title: "La preposición, al final",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["Who did you go to the concert with?"], why: "«¿Con quién…?» → Who … with?" },
        { a: ["What are you looking at?"], why: "look at: at queda al final." },
        { a: ["What is this button for?"], why: "What … for? = ¿para qué sirve?" },
        { a: ["What was the documentary about?"], why: "about al final." },
        { a: ["Which hotel are you staying at?", "Which hotel are you staying in?"], why: "stay at / in: preposición al final." }
      ] },

    { id: "call-like", type: "mcq", icon: "🗣️", label: "Elige", level: "B2",
      title: "What do you call…, What is it like…",
      items: [
        { q: "I don't know the word. ___ that thing you use to open wine?", o: ["What do you call", "How do you call", "How is called", "What is called"], c: 0, why: "Calco de «¿cómo se llama?»: en inglés, what do you call." },
        { q: "___ «sobremesa» in English?", o: ["How do you say", "What do you say", "How do you call", "How is it say"], c: 0, why: "Con say sí se usa how." },
        { q: "«___ your new boss like?» «Very demanding, but fair.»", o: ["What's", "How's", "How", "Which is"], c: 0, why: "What is X like? = ¿cómo es X?" },
        { q: "«___ your mother?» «Much better, thanks.»", o: ["How's", "What's", "What's like", "How's like"], c: 0, why: "How is…? pregunta por el estado o la salud." },
        { q: "I'd like to see ___ .", o: ["what the mountains look like", "how are the mountains", "how look the mountains", "what do the mountains look like"], c: 0, why: "Indirecta: orden de afirmación; y look like con what." }
      ] },

    { id: "indirectas-mcq", type: "mcq", icon: "🔄", label: "Elige", level: "B2",
      title: "Preguntas indirectas",
      items: [
        { q: "I want to show you what ___ .", o: ["I have written", "have I written", "did I write", "I have wrote"], c: 0, why: "Tras I want to show you, orden de afirmación." },
        { q: "Do you remember what ___ ?", o: ["we were saying", "were we saying", "did we say", "we were say"], c: 0, why: "Do you remember + orden de afirmación." },
        { q: "Could you tell me where ___ ?", o: ["the station is", "is the station", "does the station be", "the station"], c: 0, why: "where + sujeto + verbo." },
        { q: "I wonder ___ she'll accept the offer.", o: ["whether", "that", "what", "does"], c: 0, why: "Sin pregunta-palabra: if / whether." },
        { q: "Do you know what time ___ ?", o: ["the film starts", "does the film start", "starts the film", "the film start"], c: 0, why: "Sin do y con -s: the film starts." },
        { q: "I've no idea why ___ .", o: ["he left so early", "did he leave so early", "left he so early", "he did left so early"], c: 0, why: "Orden de afirmación, pasado simple." }
      ] },

    { id: "indirectas-huecos", type: "typed", icon: "✏️", label: "Transforma", level: "B2",
      title: "De directa a indirecta",
      intro: "Completa la pregunta indirecta.",
      items: [
        { src: "Where does Paula work?", pre: "Do you know where", post: "?", a: ["paula works"], show: "Paula works", why: "Fuera does, y la -s pasa al verbo." },
        { src: "What time is it?", pre: "Could you tell me what time", post: "?", a: ["it is", "it 's"], show: "it is", why: "it is, no is it." },
        { src: "Why did they cancel the trip?", pre: "I wonder why", post: ".", a: ["they cancelled the trip", "they canceled the trip"], show: "they cancelled the trip", why: "Fuera did: el verbo pasa a pasado." },
        { src: "Is the museum open on Mondays?", pre: "Do you know", post: "?", a: ["(if|whether) the museum is open on mondays", "(if|whether) the museum 's open on mondays"], show: "if the museum is open on Mondays", why: "Pregunta de sí / no: if o whether." },
        { src: "What have I written?", pre: "Let me show you what", post: ".", a: ["i have written", "i 've written"], show: "I have written", why: "Error real del informe: what have I written → what I have written." },
        { src: "How are the mountains in Scotland?", pre: "I'd love to see what", post: ".", a: ["the mountains in scotland look like", "the mountains look like"], show: "the mountains in Scotland look like", why: "Para el aspecto: what … look like, en orden de afirmación." }
      ] },

    { id: "tags-mcq", type: "mcq", icon: "🏷️", label: "Elige", level: "B2",
      title: "Question tags",
      items: [
        { q: "You've been to Edinburgh, ___ ?", o: ["haven't you", "didn't you", "aren't you", "no"], c: 0, why: "Mismo auxiliar (have) en negativa." },
        { q: "She doesn't eat meat, ___ ?", o: ["does she", "doesn't she", "is she", "isn't it"], c: 0, why: "Negativa → tag positivo." },
        { q: "I'm late again, ___ ?", o: ["aren't I", "amn't I", "am not I", "isn't it"], c: 0, why: "Forma especial: aren't I." },
        { q: "Let's order a pizza, ___ ?", o: ["shall we", "will we", "don't we", "let we"], c: 0, why: "Let's → shall we." },
        { q: "Nobody noticed, ___ ?", o: ["did they", "didn't they", "did he", "didn't he"], c: 0, why: "Nobody es negativo y se retoma con they." },
        { q: "They'd already left, ___ ?", o: ["hadn't they", "wouldn't they", "didn't they", "haven't they"], c: 0, why: "'d + participio = had." }
      ] },

    { id: "tags-huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Escribe el tag",
      items: [
        { pre: "It's freezing today,", post: "?", a: ["is not it"], show: "isn't it", why: "is → isn't it." },
        { pre: "You didn't forget the keys,", post: "?", a: ["did you"], show: "did you", why: "Negativa → positivo." },
        { pre: "He can swim,", post: "?", a: ["can not he"], show: "can't he", why: "can → can't." },
        { pre: "Pass me the salt,", post: "?", a: ["(will|would|could|can) you"], show: "will you", why: "Tras imperativo: will you / would you / could you." },
        { pre: "Everything went well,", post: "?", a: ["did not it"], show: "didn't it", why: "Everything se retoma con it." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "Did you see it?", o: ["Did you see it?", "Do you see it?", "Would you see it?"], c: 0, why: "did you /ˈdɪdʒə/." },
        { say: "What do you want?", o: ["What do you want?", "What did you want?", "What would you want?"], c: 0, why: "do you /djə/, muy rápido." },
        { say: "Would you like a coffee?", o: ["Would you like a coffee?", "Do you like a coffee?", "Did you like a coffee?"], c: 0, why: "would you /ˈwʊdʒə/." },
        { say: "Where are you going?", o: ["Where are you going?", "Where were you going?", "Where do you go?"], c: 0, why: "are casi desaparece: /ə/." },
        { say: "It's cold, isn't it?", q: "¿El hablante pregunta o busca que le des la razón?", o: ["Busca que le des la razón", "Pregunta de verdad"], c: 0, why: "La voz suele bajar al final: confirma." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la pregunta completa. Vale con o sin contracciones.",
      items: [
        { say: "Where did you go last weekend?", a: ["where did you go last weekend"], show: "Where did you go last weekend?", why: "did you /ˈdɪdʒə/." },
        { say: "What do you do for a living?", a: ["what do you do for a living"], show: "What do you do for a living?", why: "do you do: el primer do es auxiliar." },
        { say: "Do you know what time it is?", a: ["do you know what time it is", "do you know what time it 's"], show: "Do you know what time it is?", why: "Indirecta: it is al final." },
        { say: "You haven't met her, have you?", a: ["you have not met her have you"], show: "You haven't met her, have you?", why: "Negativa con tag positivo." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal o fuera de sitio",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "How did you went with the exams?", wrong: [3], fix: "How did your exams go?", why: "Tras did, infinitivo." },
        { s: "How is the people in your class?", wrong: [1], fix: "How are the people in your class?", why: "people es plural." },
        { s: "Do you remember what were we saying?", wrong: [4], fix: "Do you remember what we were saying?", why: "En la indirecta no hay inversión." },
        { s: "How do you call this in English?", wrong: [0], fix: "What do you call this in English?", why: "«¿Cómo se llama?» → What do you call…?" },
        { s: "Who did break the vase?", wrong: [1], fix: "Who broke the vase?", why: "who es el sujeto: sin did." },
        { s: "Could you tell me where is the toilet?", wrong: [5], fix: "Could you tell me where the toilet is?", why: "Indirecta: sujeto + verbo." },
        { s: "You are coming tomorrow, no?", wrong: [4], fix: "You are coming tomorrow, aren't you?", why: "En inglés se usa un question tag." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "Where is the nearest chemist's?", key: "TELL", pre: "Could you", post: "nearest chemist's is?", a: ["tell me where the"], show: "tell me where the", why: "Indirecta: where + sujeto + is." },
        { src: "What's the English word for this?", key: "CALL", pre: "What", post: "in English?", a: ["do you call this", "do you call it"], show: "do you call this", why: "What do you call this?" },
        { src: "What is your new teacher like?", key: "DESCRIBE", pre: "How", post: "new teacher?", a: ["would you describe your", "do you describe your"], show: "would you describe your", why: "How would you describe… = What is … like?" },
        { src: "Did she get the job? I'd like to know.", key: "WHETHER", pre: "I'd like to know", post: "the job.", a: ["whether (she|or not she) got", "whether she got"], show: "whether she got", why: "Indirecta de sí / no: whether + orden de afirmación." },
        { src: "Why didn't you tell me?", key: "COME", pre: "How", post: "me?", a: ["come you did not tell"], show: "come you didn't tell", why: "How come + orden de afirmación." }
      ] },

    { id: "traduce", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "Traducción con trampa",
      intro: "Traduce al inglés. Cuidado con calcar el orden del español.",
      items: [
        { src: "¿Por qué parezco tan cansado?", a: ["why do i look so (tired|exhausted)"], show: "Why do I look so tired?", why: "Hace falta do." },
        { src: "¿Qué tal te fueron los exámenes?", a: ["how did (your|the) exams go", "how were (your|the) exams"], show: "How did your exams go?", why: "did + sujeto + go." },
        { src: "¿Cómo están evolucionando las protestas?", a: ["how are the protests (evolving|developing)"], show: "How are the protests evolving?", why: "El sujeto, entre are y el -ing." },
        { src: "¿Te acuerdas de lo que estábamos diciendo?", a: ["do you remember what we were (saying|talking about)"], show: "Do you remember what we were saying?", why: "Indirecta sin inversión." },
        { src: "¿Cómo se llama esto en inglés?", a: ["what do you call (this|it) in english", "what (is|'s) (this|it) called in english"], show: "What do you call this in English?", why: "No how do you call." },
        { src: "¿Con quién hablaste?", a: ["who did you (speak|talk) (to|with)", "(to|with) whom did you (speak|talk)"], show: "Who did you speak to?", why: "Preposición al final." },
        { src: "¿Sabes dónde vive?", a: ["do you know where (she|he) lives"], show: "Do you know where she lives?", why: "where + sujeto + lives." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la pregunta",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["How long have you been learning English?"], why: "have + sujeto + been + -ing." },
        { a: ["Do you know what she has written?"], why: "Indirecta: what + she + has." },
        { a: ["Why weren't you at the meeting?"], why: "Negativa: weren't + you." },
        { a: ["I was wondering whether you could help me."], why: "Indirecta formal con whether." },
        { a: ["How come you didn't call me?"], why: "How come + orden de afirmación." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿En cuál te llamaron a ti?", o: ["Who called you?", "Who did you call?"], c: 0, why: "who es el sujeto: alguien te llamó." },
        { q: "¿Cuál pregunta por la salud?", o: ["How is your brother?", "What is your brother like?"], c: 0, why: "What … like? pregunta por el carácter." },
        { q: "¿En cuál el hablante espera que digas que sí?", o: ["Didn't you get my email?", "Did you get my email?"], c: 0, why: "La negativa muestra sorpresa: creía que sí te había llegado." },
        { q: "¿Cuál pide la opinión sobre la película?", o: ["What did you think of the film?", "What did you think about the film for?"], c: 0, why: "think of = opinar." },
        { q: "¿Cuál expresa extrañeza o enfado?", o: ["What on earth are you doing?", "What are you doing?"], c: 0, why: "on earth / ever refuerza la sorpresa." }
      ] },

    { id: "registro", type: "typed", icon: "🎩", label: "Cambia el registro", level: "C1", lenient: true,
      title: "De directa a indirecta formal",
      intro: "Reescribe la pregunta de forma cortés a partir del comienzo dado.",
      items: [
        { src: "When will the report be ready?", pre: "Could you let me know when", post: "?", a: ["the report will be ready"], show: "the report will be ready", why: "will va detrás del sujeto." },
        { src: "Can you send me the figures?", pre: "I was wondering", post: ".", a: ["(if|whether) you could send me the figures"], show: "whether you could send me the figures", why: "whether + could, más cortés." },
        { src: "What is the deadline?", pre: "I would be grateful if you could tell me what", post: ".", a: ["the deadline is"], show: "the deadline is", why: "the deadline is, no is the deadline." },
        { src: "Why was the decision changed?", pre: "May I ask why", post: "?", a: ["the decision was changed"], show: "the decision was changed", why: "Pasiva en orden de afirmación." },
        { src: "«Where did you study?», she asked me.", pre: "She asked me where", post: ".", a: ["i (had studied|studied)"], show: "I had studied", why: "Estilo indirecto: retroceso y sin inversión." }
      ] },

    { id: "opciones-c1", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "C1", exam: "C1 Advanced · Use of English Part 1",
      title: "Estructuras avanzadas",
      items: [
        { q: "How ___ you didn't mention it before?", o: ["come", "so", "is it", "about"], c: 0, why: "How come + orden de afirmación." },
        { q: "The committee asked ___ the proposal had been approved.", o: ["whether", "that", "what", "which"], c: 0, why: "Pregunta de sí / no indirecta." },
        { q: "___ told you that nonsense?", o: ["Who on earth", "Whoever on earth", "Who ever on", "Whatever who"], c: 0, why: "on earth tras la palabra interrogativa." },
        { q: "To ___ should the application be addressed?", o: ["whom", "who", "which", "that"], c: 0, why: "Tras preposición, whom." },
        { q: "«I've sold the car.» «You've sold ___ ?»", o: ["what", "which", "that", "it"], c: 0, why: "Pregunta eco: el what va en el sitio del objeto." },
        { q: "___ hard I try, I can't remember her surname.", o: ["However", "Whatever", "How", "Whenever"], c: 0, why: "However + adjetivo = por mucho que." },
        { q: "She wanted to know ___ to bring anything.", o: ["whether", "if", "what", "that"], c: 0, why: "Antes de to-infinitivo, solo whether." },
        { q: "I'd appreciate it if you could explain why ___ .", o: ["the payment was delayed", "was the payment delayed", "did the payment delay", "the payment delayed was"], c: 0, why: "Indirecta formal: orden de afirmación." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["Can you tell me where does he live?", "Can you tell me where he lives?", "Where does he live?", "Do you know where he lives?"], c: 0, why: "En la indirecta sobra does." },
        { q: "¿Cuál NO es correcta?", o: ["What did happen next?", "What happened next?", "What did you do next?", "Who came next?"], c: 0, why: "what es el sujeto: What happened." },
        { q: "¿Cuál es una pregunta retórica?", o: ["Who cares?", "Who called?", "Who did you invite?", "Who's coming?"], c: 0, why: "Who cares? = a nadie le importa." },
        { q: "¿Cuál NO es correcta?", o: ["How come did you leave?", "How come you left?", "Why did you leave?", "What did you leave for?"], c: 0, why: "How come no lleva inversión." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "Asking the right questions",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "Good interviewers know that the way a question is asked matters as much as what it asks. Instead of saying «Where {0} you work before?», they might say «Could you tell me where you worked before?», which sounds less like an interrogation. They also avoid questions that can be answered with a simple yes or no, such as «{1} you enjoy your last job?», and prefer open ones like «What {2} you enjoy most about it?». A good interviewer never asks «{3} come you left?» in an accusing tone. And when candidates finish, they are usually asked {4} they have any questions of their own. Whoever is in the chair, the goal is the same: to find out what the candidate is really {5}.",
      gaps: [
        { a: ["did"], show: "did" },
        { a: ["did"], show: "Did" },
        { a: ["did"], show: "did" },
        { a: ["how"], show: "How" },
        { a: ["whether|if"], show: "whether" },
        { a: ["like"], show: "like" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "Why you are so tired?", ok: false, fix: "Why are you so tired?" },
        { s: "Where did you go on holiday?", ok: true },
        { s: "How did you went there?", ok: false, fix: "How did you get there?" },
        { s: "Who told you that?", ok: true },
        { s: "Who did tell you that?", ok: false, fix: "Who told you that?" },
        { s: "Do you know where is the bank?", ok: false, fix: "Do you know where the bank is?" },
        { s: "I wonder what she's doing now.", ok: true },
        { s: "How do you call this?", ok: false, fix: "What do you call this?" },
        { s: "What are you thinking about?", ok: true },
        { s: "How is the people here?", ok: false, fix: "How are the people here?" },
        { s: "You're Spanish, aren't you?", ok: true },
        { s: "I'm right, amn't I?", ok: false, fix: "I'm right, aren't I?" },
        { s: "How come you're still here?", ok: true },
        { s: "Why it takes so long?", ok: false, fix: "Why does it take so long?" },
        { s: "Let's start, shall we?", ok: true },
        { s: "Could you tell me what time does the shop open?", ok: false, fix: "Could you tell me what time the shop opens?" },
        { s: "Why weren't you at the party?", ok: true },
        { s: "How are evolving the talks?", ok: false, fix: "How are the talks evolving?" },
        { s: "What does it look like?", ok: true },
        { s: "Nobody called, did they?", ok: true },
        { s: "Whoever did this, they'll pay for it.", ok: true },
        { s: "She asked me where did I live.", ok: false, fix: "She asked me where I lived." }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2-C1",
      title: "Fórmulas para preguntar",
      intro: "Encuentra las parejas en el menor número de intentos.",
      pairs: [
        ["What's it like?", "¿Cómo es?"],
        ["What do you call…?", "¿Cómo se llama…?"],
        ["How come…?", "¿Cómo es que…?"],
        ["What for?", "¿Para qué?"],
        ["I was wondering whether…", "Me preguntaba si…"],
        ["Who cares?", "¿Y a quién le importa?"],
        ["What does it look like?", "¿Qué aspecto tiene?"],
        ["…isn't it?", "…¿verdad?"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Perdido en Manchester",
      intro: "Necesitas llegar a una cita y solo puedes preguntar. Elige siempre la pregunta bien construida.",
      nodes: [
        { text: "Sales de la estación y no tienes batería. Paras a una señora:",
          o: [
            { t: "Excuse me, could you tell me where the town hall is?", ok: true, fb: "Te sonríe y señala hacia el norte." },
            { t: "Excuse me, could you tell me where is the town hall?", fb: "Te entiende, pero arquea una ceja: en la indirecta, sujeto + verbo." },
            { t: "Excuse me, where the town hall is?", fb: "Le falta la inversión: Where is the town hall?" }
          ] },
        { text: "Te dice que está a diez minutos. Quieres saber cuánto se tarda en autobús:",
          o: [
            { t: "How long does it take by bus?", ok: true, fb: "«About five minutes, love», responde." },
            { t: "How long it takes by bus?", fb: "Falta does. La señora espera a que termines la pregunta." },
            { t: "How long does it takes by bus?", fb: "Tras does, take sin -s." }
          ] },
        { text: "En el autobús ves un objeto raro en una tienda y preguntas al conductor:",
          o: [
            { t: "What do you call those things in the window?", ok: true, fb: "«Crumpets», dice. Te apuntas la palabra." },
            { t: "How do you call those things in the window?", fb: "El conductor duda. «¿Cómo se llama?» es What do you call." },
            { t: "How is called those things?", fb: "Calco directo del español. El conductor se encoge de hombros." }
          ] },
        { text: "Llegas al ayuntamiento. En recepción alguien te pregunta por quién vienes. Respondes y luego preguntas:",
          o: [
            { t: "Who should I ask for?", ok: true, fb: "«Ask for Mr Holt on the second floor.»" },
            { t: "For who should I ask?", fb: "Demasiado rígido, y tras preposición sería whom. Lo natural: Who should I ask for?" },
            { t: "Who should I ask?", fb: "No es incorrecta, pero cambia el sentido: no buscas a quién preguntar, sino por quién preguntar." }
          ] },
        { text: "Mr Holt te recibe: «You're the new analyst, aren't you?». Confirmas y comentas que llegas tarde:",
          o: [
            { t: "I'm a bit late, aren't I?", ok: true, fb: "«Don't worry about it», dice riendo." },
            { t: "I'm a bit late, amn't I?", fb: "La forma estándar es aren't I." },
            { t: "I'm a bit late, no?", fb: "Se entiende, pero suena a español: usa un tag." }
          ] },
        { text: "Al final, quieres saber cuándo te darán el contrato:",
          o: [
            { t: "Could you let me know when the contract will be ready?", ok: true, fb: "«By Friday», promete Mr Holt." },
            { t: "Could you let me know when will the contract be ready?", fb: "Indirecta con inversión: el error más típico del informe." },
            { t: "When the contract will be ready?", fb: "Una pregunta directa sin inversión. Mr Holt espera el resto." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Contrato firmado y, de regalo, una caja de crumpets." },
        { max: 2, text: "🎉 Llegaste, firmaste y nadie notó los tropiezos." },
        { max: 99, text: "🗺️ Al final llegas, pero tras muchas vueltas. Repasa la teoría y vuelve a intentarlo." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Preguntas para una entrevista",
      intro: "Vas a entrevistar a alguien que admiras para un blog. Escribe ocho preguntas variadas.",
      checklist: [
        "Al menos tres preguntas con do / does / did bien colocado.",
        "Una pregunta de sujeto (Who inspired you…?, What made you…?).",
        "Una pregunta con preposición al final.",
        "Dos preguntas indirectas (Could you tell us…, I'd love to know…).",
        "Reto C1: una pregunta con How come o una negativa de sorpresa."
      ],
      plan: [
        "Piensa en las etapas: infancia, carrera, presente, futuro.",
        "Mezcla preguntas abiertas (wh-) y cerradas (sí / no).",
        "Revisa el orden de cada indirecta: sujeto antes del verbo."
      ],
      words: [60, 120],
      model: "1. What made you want to become a scientist?\n2. Who inspired you most when you were young?\n3. How did your first experiment go?\n4. What were your colleagues like at the start?\n5. Which project are you proudest of?\n6. Could you tell us what a typical day looks like for you?\n7. How come you never moved abroad?\n8. I'd love to know what you're working on now." },

    { id: "redacta-correo", type: "write", icon: "📧", label: "Redacción", level: "C1", exam: "C1 Advanced · Writing Part 2 (carta / correo)",
      title: "Un correo formal lleno de preguntas",
      genre: "Correo formal", words: [220, 260], minutes: 40,
      task: "Te interesa un curso de verano en una universidad británica. Escribe a la oficina de admisiones para pedir información sobre el alojamiento, las fechas, los requisitos de nivel y las becas. Todas las preguntas deben ser indirectas y corteses.",
      plan: [
        "Saludo formal y motivo del correo en una frase.",
        "Bloque 1: curso (fechas, requisitos).",
        "Bloque 2: alojamiento y costes.",
        "Bloque 3: becas o descuentos.",
        "Cierre cortés con una petición de respuesta."
      ],
      useful: ["I am writing to enquire about…", "I would be grateful if you could tell me whether…", "Could you let me know when…", "I was also wondering what…", "I look forward to hearing from you."],
      checklist: [
        "Ninguna inversión dentro de las preguntas indirectas.",
        "whether (no if) tras preposición o con or not.",
        "Variedad de fórmulas: no repetir «Could you tell me».",
        "Registro formal: sin contracciones."
      ],
      model: "Dear Sir or Madam,\n\nI am writing to enquire about the four-week Academic English course advertised on your website.\n\nFirstly, I would be grateful if you could tell me when the July course begins and whether there is an entrance test. I was also wondering what level of English is required, as I currently hold a B2 certificate and am unsure whether this would be sufficient.\n\nAs regards accommodation, could you let me know whether students are housed on campus or with local families, and what the weekly cost of each option is? I would also appreciate some information on whether meals are included.\n\nFinally, I would like to know if any scholarships or discounts are available for students from outside the United Kingdom, and how I should apply for them.\n\nThank you in advance for your help. I look forward to hearing from you.\n\nYours faithfully,\nAlex Moreno",
      next: "reescribe dos de las preguntas como directas y compara el tono." }
  ],

  path: [
    { title: "Auxiliar y orden", level: "B2", desc: "do / does / did, be, have y concordancia", steps: [{ ex: "descubre", pre: true }, { t: "aux" }, { t: "concord" }, { ex: "aux-mcq" }, { ex: "aux-huecos" }] },
    { title: "Sujeto, objeto y preposiciones", level: "B2", desc: "Who called? / Who did you call? / Who … with?", steps: [{ t: "sujeto" }, { ex: "sujeto-mcq" }, { ex: "sujeto-huecos" }, { t: "prep" }, { ex: "prep-ordena" }, { ex: "call-like" }] },
    { title: "Preguntas indirectas", level: "B2", desc: "Do you know what time it is?", steps: [{ t: "indirectas" }, { ex: "indirectas-mcq" }, { ex: "indirectas-huecos" }] },
    { title: "Question tags", level: "B2", desc: "…isn't it?, …aren't I?, …shall we?", steps: [{ t: "tags" }, { ex: "tags-mcq" }, { ex: "tags-huecos" }] },
    { title: "Pronunciación", level: "B2", desc: "Entonación y formas débiles", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Los errores de tus clases, mezclados", steps: [{ ex: "detective" }, { ex: "traduce" }, { ex: "kwt-b2" }, { ex: "ordena" }] },
    { title: "Registro formal", level: "C1", desc: "Indirectas corteses y estilo indirecto", steps: [{ t: "formal" }, { ex: "registro" }, { ex: "redacta-correo" }] },
    { title: "Matices", level: "C1", desc: "Eco, retóricas, How come, whoever", steps: [{ t: "eco" }, { t: "ever" }, { ex: "gemelas" }, { ex: "intruso" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "opciones-c1" }, { ex: "cloze" }, { ex: "escribe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "manchester", icon: "🗺️", title: "Perdido en Manchester", desc: "Sin batería y con una cita: solo puedes preguntar.",
      steps: [{ ex: "historia" }] },
    { id: "periodista", icon: "🎙️", title: "Periodista en prácticas", desc: "Tu primera semana en una redacción donde todo son preguntas.",
      steps: [
        { say: "Bienvenido a la redacción. Aquí vivimos de hacer preguntas, así que primero comprobaremos que sabes dónde va el auxiliar." },
        { ex: "aux-mcq" },
        { say: "El becario anterior dejó las transcripciones llenas de errores. Corrígelas antes de publicar." },
        { ex: "detective" },
        { say: "Hoy entrevistas a una fuente que solo responde a preguntas corteses. Pásalas a indirectas." },
        { ex: "indirectas-huecos" },
        { say: "Cierre de edición: sesenta segundos para revisar titulares." },
        { ex: "contrarreloj" },
        { say: "Primera semana superada. Ya tienes acreditación de prensa." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "opciones-c1" }, { ex: "cloze" }, { ex: "kwt-b2" }] }
});
