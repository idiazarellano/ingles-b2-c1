/* Unidad: Subjects: it, there & dummy subjects (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 45 y 84;
   Advanced Grammar in Use (3.ª ed.), unidades sobre it y there y la voz pasiva impersonal.
   Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "subject",
  title: "Subjects: it, there & dummy subjects",
  subtitle: "Sujeto obligatorio: it, there y el it de relleno",
  block: "Oración",
  icon: "👤",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    there: "ðeə", seems: "siːmz", weather: "ˈweðə", obvious: "ˈɒbviəs", worth: "wɜːθ",
    believed: "bɪˈliːvd", thought: "θɔːt", although: "ɔːlˈðəʊ", appears: "əˈpɪəz",
    rumoured: "ˈruːməd", bachelor: "ˈbætʃələ", degree: "dɪˈɡriː", pointless: "ˈpɔɪntləs"
  },

  theory: [
    { id: "obligatorio", level: "B2", title: "En inglés el sujeto no se omite", html: `
      <p>En español el verbo ya dice quién hace la acción («es fácil», «puede ser», «tiene sentido»). En inglés el verbo casi no tiene terminaciones, así que <b>toda frase con verbo conjugado necesita sujeto</b>, aunque sea un sujeto vacío.</p>
      <table class="grid">
        <tr><th>Español</th><th>Calco</th><th>Inglés</th></tr>
        <tr><td>Es fácil.</td><td><s>Is easy.</s></td><td><span class="en"><b>It</b>'s easy.</span></td></tr>
        <tr><td>Puede ser.</td><td><s>Can be.</s></td><td><span class="en"><b>It</b> could be. / Maybe.</span></td></tr>
        <tr><td>¿Tiene sentido?</td><td><s>Makes sense?</s></td><td><span class="en"><b>Does that</b> make sense?</span></td></tr>
        <tr><td>Creo que es él.</td><td><s>I think is him.</s></td><td><span class="en">I think <b>it</b>'s him.</span></td></tr>
        <tr><td>Tengo cifras, pero son fáciles.</td><td><s>…but are easy.</s></td><td><span class="en">…but <b>they</b>'re easy.</span></td></tr>
      </table>
      <p>Truco: antes de cada verbo, pregúntate «¿quién?». Si la respuesta es «nadie», el inglés pone <b>it</b> o <b>there</b>.</p>` },
    { id: "doble", level: "B2", title: "Y al revés: no repitas el sujeto", html: `
      <p>El error contrario también es típico: poner <i>it's</i> como comodín detrás de un sujeto que ya está.</p>
      <ul>
        <li><span class="en">The bedroom <b>is</b> very bright.</span> <s>The bedroom it's very bright.</s></li>
        <li><span class="en">My bachelor's degree <b>was</b> in economics.</span> <s>My bachelor's degree it was…</s></li>
        <li><span class="en">The people I work with <b>are</b> great.</span> <s>The people I work with they are great.</s></li>
      </ul>
      <p>Con sujetos largos, la tentación aumenta. Busca el núcleo (<i>the people</i>) y pon el verbo sin pronombre.</p>` },
    { id: "itthere", level: "B2", title: "it frente a there", html: `
      <table class="grid">
        <tr><th>Usa</th><th>Para</th><th>Ejemplo</th></tr>
        <tr><td><b>there is / are</b></td><td>Decir que algo existe o hay algo (= «hay»)</td><td><span class="en"><b>There's</b> a problem with the printer.</span></td></tr>
        <tr><td><b>it</b></td><td>Referirse a algo ya mencionado o a una situación</td><td><span class="en">I've seen the film. <b>It</b>'s brilliant.</span></td></tr>
      </table>
      <ul>
        <li><span class="en">There's a new café on my street. It's really cosy.</span> Primero lo presentas (there), luego hablas de él (it).</li>
        <li>«Hay» nunca es <s>it has</s> ni <s>is</s>: <span class="en"><b>There are</b> too many people.</span></li>
        <li>Concordancia con lo que sigue: <span class="en">There <b>is</b> a lot of traffic / There <b>are</b> a lot of cars.</span></li>
        <li>Con otros verbos: <span class="en"><b>There seems to be</b> a mistake. <b>There must be</b> a reason. <b>There's going to be</b> a storm. There <b>used to be</b> a cinema here.</span></li>
      </ul>` },
    { id: "tiempo", level: "B2", title: "it para el tiempo, la hora y la distancia", html: `
      <ul>
        <li>Tiempo atmosférico: <span class="en"><b>It</b>'s raining. <b>It</b>'s cold today.</span> (español: «llueve», «hace frío»)</li>
        <li>Hora y fechas: <span class="en"><b>It</b>'s half past six. <b>It</b>'s my birthday tomorrow.</span></li>
        <li>Distancia y duración: <span class="en"><b>It</b>'s ten miles to the coast. <b>It</b> takes an hour to get there.</span></li>
        <li>Situaciones: <span class="en"><b>It</b>'s really quiet here. <b>It</b> was a nightmare at the airport.</span></li>
      </ul>
      <p>Ojo: <span class="en"><b>There</b> was a lot of wind</span> (sustantivo, existencia) frente a <span class="en"><b>It</b> was very windy</span> (adjetivo).</p>` },
    { id: "itadj", level: "B2", title: "it + adjetivo + to / that", html: `
      <p>Cuando el sujeto «real» es una acción o una frase, el inglés lo manda al final y pone <b>it</b> delante:</p>
      <ul>
        <li><span class="en"><b>It</b>'s hard <b>to understand</b> his accent.</span> (más natural que <i>To understand his accent is hard</i>)</li>
        <li><span class="en"><b>It</b>'s important <b>that you don't</b> miss the deadline.</span> <s>It's important you to don't…</s></li>
        <li><span class="en"><b>It</b>'s a shame <b>that</b> you can't come. <b>It</b> doesn't matter <b>what</b> they think.</span></li>
        <li><span class="en"><b>It</b>'s nice <b>of you to</b> help</span> (cualidad de la persona) / <span class="en">It's easy <b>for me to</b> say</span> (quién lo hace).</li>
      </ul>` },
    { id: "objeto", level: "B2", title: "it como objeto preparatorio", html: `
      <p>Lo mismo ocurre como objeto: tras <b>find, make, consider, think</b> + adjetivo, el inglés necesita <b>it</b>.</p>
      <ul>
        <li><span class="en">I find <b>it</b> hard to concentrate at home.</span> <s>I find hard to concentrate</s></li>
        <li><span class="en">The noise makes <b>it</b> impossible to sleep.</span></li>
        <li><span class="en">I'd appreciate <b>it</b> if you could reply soon. I hate <b>it</b> when people are late.</span></li>
        <li><span class="en">I take <b>it</b> you're not coming.</span> (= supongo que…)</li>
      </ul>` },
    { id: "parece", level: "B2", title: "it looks like / it seems that / it makes me look", html: `
      <ul>
        <li><span class="en"><b>It looks like</b> it's going to rain. / <b>It looks as if</b> they've left.</span> Tras <i>looks</i> hace falta <b>like</b> o <b>as if</b>: <s>It looks I'm…</s></li>
        <li><span class="en"><b>It seems (that)</b> nobody knew.</span> = <span class="en">Nobody <b>seems to have</b> known.</span></li>
        <li><span class="en"><b>It appears that</b> the data was lost.</span> (más formal)</li>
        <li>Para «me hace parecer»: <span class="en">These glasses <b>make me look</b> smarter.</span> <s>It looks I'm smarter.</s></li>
      </ul>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: there's, there are, it's, it was", html: `
      <p>Las palabras de relleno no llevan acento y se reducen mucho. Pulsa 🔊 para oírlas.</p>
      <table class="grid">
        <tr><th>Escrito</th><th>Suena</th><th>Fíjate</th></tr>
        <tr><td><span class="en">there's</span> <button class="spk" data-say="There's a problem.">🔊</button></td><td>/ðəz/</td><td>Átono: casi «dhez», no «dhers».</td></tr>
        <tr><td><span class="en">there are</span> <button class="spk" data-say="There are two problems.">🔊</button></td><td>/ðərə/</td><td>Se funde en dos sílabas débiles; la «r» enlaza con la vocal.</td></tr>
        <tr><td><span class="en">it's</span> <button class="spk" data-say="It's easy.">🔊</button></td><td>/ɪts/</td><td>/ɪ/ corta y relajada, no /iː/ como en <i>eats</i>.</td></tr>
        <tr><td><span class="en">it was</span> <button class="spk" data-say="It was raining.">🔊</button></td><td>/ɪt wəz/</td><td><i>was</i> débil: /wəz/, no /wɒz/.</td></tr>
        <tr><td><span class="en">there was</span> <button class="spk" data-say="There was a queue.">🔊</button></td><td>/ðə wəz/</td><td>Dos formas débiles seguidas.</td></tr>
      </table>
      <p>Compara: <span class="en">It's late.</span> <button class="spk" data-say="It's late.">🔊</button> / <span class="en">Eats late.</span> <button class="spk" data-say="He eats late.">🔊</button></p>
      <p>Y una frase entera: <span class="en">There's no point in waiting; it's too late.</span> <button class="spk" data-say="There's no point in waiting; it's too late.">🔊</button></p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "pasiva", level: "C1", title: "It is said that… / He is said to…", html: `
      <p>Para opiniones generales o información no confirmada, el inglés formal usa la pasiva con <b>say, believe, think, report, expect, consider</b>. Hay dos estructuras:</p>
      <ul>
        <li><span class="en"><b>It is said that</b> the castle is haunted.</span></li>
        <li><span class="en">The castle <b>is said to be</b> haunted.</span></li>
        <li>Pasado: <span class="en">He <b>is believed to have left</b> the country.</span> (= It is believed that he left)</li>
        <li>Progresivo: <span class="en">The company <b>is thought to be planning</b> cuts.</span></li>
        <li>Con there: <span class="en"><b>There are reported to be</b> dozens of injured.</span></li>
      </ul>
      <p>Equivale al «se dice que», «se cree que» español, pero no se traduce con <s>is said that</s> sin sujeto.</p>` },
    { id: "cleft", level: "C1", title: "It was X that…: enfatizar con it", html: `
      <p>Para destacar un elemento, se coloca entre <b>It is/was … that/who</b>:</p>
      <ul>
        <li><span class="en">Laura broke the vase.</span> → <span class="en"><b>It was</b> Laura <b>who</b> broke the vase</span> (no fui yo).</li>
        <li><span class="en"><b>It was</b> only last week <b>that</b> I found out.</span> (= «no fue hasta la semana pasada cuando»)</li>
        <li><span class="en"><b>It's not</b> the money <b>that</b> worries me, <b>it's</b> the time.</span></li>
      </ul>
      <p>El español dice «fue Laura quien»; en inglés no se usa <s>was Laura who</s> sin <i>it</i>.</p>` },
    { id: "fijas", level: "C1", title: "Expresiones fijas con it y there", html: `
      <ul>
        <li><span class="en"><b>There's no point in</b> arguing.</span> = no tiene sentido (+ -ing). También <span class="en">It's pointless to argue.</span></li>
        <li><span class="en"><b>It's no use</b> complaining. / <b>It's no good</b> asking him.</span> (+ -ing)</li>
        <li><span class="en"><b>It's (not) worth</b> visiting.</span> (+ -ing)</li>
        <li><span class="en"><b>It's high time</b> we left. / It's about time you <b>told</b> her.</span> (+ pasado con valor presente)</li>
        <li><span class="en"><b>There's no need</b> to shout. <b>There's no doubt</b> that… <b>There's nothing</b> to worry about.</span></li>
        <li><span class="en"><b>It's up to</b> you. <b>It's a pity</b> that… <b>It occurred to me</b> that…</span></li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["It's easy.", "It could be.", "It's raining.", "It's ten o'clock."],
          q: "En español diríamos «es fácil», «puede ser», «llueve», «son las diez». ¿Qué hace el inglés?",
          o: ["Pone siempre un sujeto, aunque sea un it vacío", "Omite el sujeto si se sobreentiende", "Solo pone sujeto en preguntas"], c: 0,
          why: "Toda frase conjugada necesita sujeto. Si no hay nadie, se pone it." },
        { ex: ["There's a pharmacy on the corner.", "There are three bedrooms.", "There seems to be a problem."],
          q: "¿Qué expresa there + be?",
          o: ["Que algo existe (= hay)", "Un lugar (= allí)", "Algo mencionado antes"], c: 0,
          why: "There is / are = hay. El «allí» con acento es otro uso." },
        { ex: ["The bedroom is very bright.", "My sister lives in Leeds.", "The people at work are great."],
          q: "¿Qué NO aparece entre el sujeto y el verbo?",
          o: ["Un pronombre que repita el sujeto (it, she, they)", "Un adjetivo", "Un artículo"], c: 0,
          why: "Si el sujeto ya está, no se repite: The bedroom is…, no The bedroom it's…" }
      ] },

    { id: "falta", type: "mcq", icon: "🧩", label: "Elige", level: "B2",
      title: "¿Qué sujeto falta?",
      items: [
        { q: "I've got the numbers, but ___ are easy ones.", o: ["they", "it", "there", "—"], c: 0, why: "Hablas de los números: they." },
        { q: "\"Is that Tom over there?\" \"I think ___'s him.\"", o: ["it", "he", "there", "—"], c: 0, why: "Para identificar a alguien: it's him." },
        { q: "___ was a lot of traffic this morning.", o: ["There", "It", "—", "Was"], c: 0, why: "Existencia de algo (traffic): there was." },
        { q: "___ was very foggy this morning.", o: ["It", "There", "—", "This"], c: 0, why: "Tiempo + adjetivo: it was." },
        { q: "Is it far? Yes, ___'s about twenty minutes on foot.", o: ["it", "there", "—", "is"], c: 0, why: "Distancia y duración: it." },
        { q: "\"Will they cancel the match?\" \"___ could be.\"", o: ["It", "There", "—", "Can"], c: 0, why: "«Puede ser» = It could be / Maybe. Nunca Can be a secas." },
        { q: "___ doesn't matter what they say.", o: ["It", "There", "—", "That's"], c: 0, why: "it preparatorio: el sujeto real es what they say." },
        { q: "___ used to be a cinema here.", o: ["There", "It", "—", "They"], c: 0, why: "Existía un cine: there used to be." }
      ] },

    { id: "itthere-mcq", type: "mcq", icon: "⚖️", label: "Opción múltiple", level: "B2",
      title: "it o there",
      items: [
        { q: "___'s a new bakery near my flat. ___'s really good.", o: ["There / It", "It / There", "There / There", "It / It"], c: 0, why: "Primero la presentas (there), luego hablas de ella (it)." },
        { q: "___ seems to be a mistake on the bill.", o: ["There", "It", "—", "This"], c: 0, why: "There seems to be + sustantivo." },
        { q: "___ seems that nobody told her.", o: ["It", "There", "—", "She"], c: 0, why: "It seems that + oración." },
        { q: "How many people ___ at the meeting?", o: ["were there", "there were", "was it", "it was"], c: 0, why: "Pregunta: el verbo va delante de there." },
        { q: "___ no need to shout. I can hear you.", o: ["There's", "It's", "Is", "Has"], c: 0, why: "There's no need to…" },
        { q: "___ must be a reason why she left.", o: ["There", "It", "—", "Must"], c: 0, why: "Existe una razón: there must be." },
        { q: "___ a lot of people at the concert?", o: ["Were there", "Was it", "There were", "Had it"], c: 0, why: "Pregunta con there: were there…?" },
        { q: "___ takes about three hours to drive to Bristol.", o: ["It", "There", "—", "That"], c: 0, why: "Duración: it takes." }
      ] },

    { id: "huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Escribe it, there o they con el verbo",
      intro: "Escribe el sujeto y el verbo que faltan. Puedes usar contracciones.",
      items: [
        { pre: "", hint: "hay / ser", post: "two bathrooms in the flat.", a: ["there are"], show: "There are", why: "Hay + plural: there are." },
        { pre: "Don't go out yet:", hint: "llover", post: "really hard.", a: ["it ('s|is) raining"], show: "it's raining", why: "Tiempo atmosférico: it + verbo." },
        { pre: "", hint: "ser fácil", post: "to get lost in Venice.", a: ["it ('s|is) easy"], show: "It's easy", why: "it + adjetivo + to-infinitivo." },
        { pre: "I've read both books and", hint: "ser", post: "brilliant.", a: ["they ('re|are)"], show: "they're", why: "Los libros: they." },
        { pre: "", hint: "haber, pasado", post: "a strange noise last night.", a: ["there was"], show: "There was", why: "Existencia en pasado: there was." },
        { pre: "", hint: "ser", post: "a shame that you can't come.", a: ["it ('s|is)", "it was"], show: "It's", why: "it + a shame + that." },
        { pre: "", hint: "parecer haber", post: "a problem with your card.", a: ["there seems to be", "there appears to be"], show: "There seems to be", why: "There seems to be + sustantivo singular." }
      ] },

    { id: "objeto", type: "typed", icon: "🎯", label: "Completa", level: "B2",
      title: "it como objeto: find it, make it",
      intro: "Escribe las palabras que faltan entre paréntesis, añadiendo it donde haga falta.",
      items: [
        { pre: "I", hint: "find / hard", post: "to focus when I work from home.", a: ["find it (hard|difficult)"], show: "find it hard", why: "find + it + adjetivo + to." },
        { pre: "The noise from the street", hint: "make / impossible", post: "to sleep.", a: ["makes it impossible"], show: "makes it impossible", why: "make + it + adjetivo." },
        { pre: "I'd", hint: "appreciate", post: "if you could reply by Friday.", a: ["appreciate it"], show: "appreciate it", why: "appreciate it if…" },
        { pre: "I", hint: "hate", post: "when people talk during films.", a: ["hate it"], show: "hate it", why: "hate it when…" },
        { pre: "She", hint: "consider / essential", post: "to check every source.", a: ["considers it essential", "considered it essential"], show: "considers it essential", why: "consider + it + adjetivo + to." },
        { pre: "These glasses", hint: "hacerme parecer", post: "older than I am.", a: ["make me look"], show: "make me look", why: "make + persona + look: «me hacen parecer»." }
      ] },

    { id: "parece-mcq", type: "mcq", icon: "👀", label: "Elige", level: "B2",
      title: "looks like, seems, makes me look",
      items: [
        { q: "Take an umbrella. ___ it's going to rain.", o: ["It looks like", "It looks", "Looks", "Seems like it"], c: 0, why: "It looks like + oración." },
        { q: "This jacket ___ thinner.", o: ["makes me look", "it looks I'm", "looks me", "makes me to look"], c: 0, why: "make + objeto + infinitivo sin to." },
        { q: "___ that the meeting has been cancelled.", o: ["It seems", "Seems", "There seems", "Is seems"], c: 0, why: "It seems that…" },
        { q: "The house looks ___ nobody has lived there for years.", o: ["as if", "that", "—", "to"], c: 0, why: "look as if / like + oración." },
        { q: "¿Cuál es correcta?", o: ["It looks as if they've already left.", "It looks they've already left.", "Looks that they've already left.", "Is looking they've already left."], c: 0, why: "Hace falta sujeto (it) y as if / like." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "There's a problem.", o: ["There's a problem.", "There are problems.", "It's a problem."], c: 0, why: "/ðəz/: there's es muy breve." },
        { say: "There are two of them.", o: ["There are two of them.", "There's two of them.", "They are two of them."], c: 0, why: "there are /ðərə/ enlaza la r con la vocal." },
        { say: "It was raining.", o: ["It was raining.", "It's raining.", "There was rain."], c: 0, why: "was débil: /wəz/." },
        { say: "It's easy to say.", o: ["It's easy to say.", "Is easy to say.", "Eats easy to say."], c: 0, why: "La /ts/ final de it's se oye pegada a easy." },
        { say: "There was nobody there.", o: ["There was nobody there.", "There's nobody there.", "Their was nobody there."], c: 0, why: "El primer there es débil; el segundo, «allí», lleva acento." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "There's no milk left.", a: ["there ('s|is) no milk left"], show: "There's no milk left.", why: "There's átono al principio." },
        { say: "It's too cold to go out.", a: ["it ('s|is) too cold to go out"], show: "It's too cold to go out.", why: "it de tiempo atmosférico." },
        { say: "There seem to be a lot of people here.", a: ["there seem to be a lot of people here"], show: "There seem to be a lot of people here.", why: "seem concuerda con people (plural)." },
        { say: "It was nice of you to come.", a: ["it was (nice|kind) of you to come"], show: "It was nice of you to come.", why: "it was /ɪt wəz/ + nice of you to." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que sobra o está mal",
      intro: "Cada frase tiene un único fallo: falta un sujeto (toca la palabra donde debería ir) o sobra uno. Un solo intento.",
      items: [
        { s: "The bedroom it's very bright and quiet.", wrong: [2], fix: "The bedroom is very bright and quiet.", why: "El sujeto ya es the bedroom: sobra it." },
        { s: "I have the figures, but are easy ones.", wrong: [5], fix: "I have the figures, but they are easy ones.", why: "Falta el sujeto: they are." },
        { s: "My bachelor's degree it was in economics.", wrong: [3], fix: "My bachelor's degree was in economics.", why: "Doble sujeto: quita it." },
        { s: "Is very difficult to find a flat in London.", wrong: [0], fix: "It is very difficult to find a flat in London.", why: "Falta it delante de is." },
        { s: "It has a lot of bars in my neighbourhood.", wrong: [0, 1], fix: "There are a lot of bars in my neighbourhood.", why: "«Hay» = there is / are, nunca it has." },
        { s: "It looks I'm smarter than I am in this photo.", wrong: [1, 2], fix: "This photo makes me look smarter than I am.", why: "It looks necesita like / as if; mejor aún: makes me look." },
        { s: "The people in my team they are very helpful.", wrong: [5], fix: "The people in my team are very helpful.", why: "Sujeto largo, pero no se repite con they." },
        { s: "I think is the best option we have.", wrong: [2], fix: "I think it is the best option we have.", why: "Tras I think hace falta sujeto: it is." }
      ] },

    { id: "traduce", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "Traducción con trampa",
      intro: "Traduce al inglés. Cuidado con omitir el sujeto o repetirlo.",
      items: [
        { src: "¿Tiene sentido?", a: ["(does|do) (that|it|this) make sense"], show: "Does that make sense?", why: "Pregunta con auxiliar y sujeto: Does that make sense?" },
        { src: "Puede ser.", a: ["it (could|might|may|can) be", "(maybe|perhaps)", "could be", "might be"], show: "It could be.", why: "Coloquialmente se oye Could be, pero Can be no significa «puede ser»." },
        { src: "Es importante que no llegues tarde.", a: ["it ('s|is) important (that )?you (do not|are not) (arrive |be )?late", "it ('s|is) important (for you )?not to (be|arrive) late"], show: "It's important that you aren't late.", why: "it + adjetivo + that: nunca you to don't." },
        { src: "Hace mucho calor hoy.", a: ["it ('s|is) (very|really|so) hot today", "today it ('s|is) (very|really|so) hot"], show: "It's very hot today.", why: "Tiempo: it's hot." },
        { src: "El dormitorio es muy luminoso.", a: ["the bedroom is (very|really) (bright|light|sunny)"], show: "The bedroom is very bright.", why: "Sin it: el sujeto ya es the bedroom." },
        { src: "Hay demasiada gente aquí.", a: ["there (are|is|'s) (too many people|too much people) here", "there (are|'re) too many people here"], show: "There are too many people here.", why: "Hay = there are; people es plural." },
        { src: "Me cuesta concentrarme por las mañanas.", a: ["i find it (hard|difficult) to (concentrate|focus) in the (morning|mornings)", "it ('s|is) (hard|difficult) for me to (concentrate|focus) in the (morning|mornings)"], show: "I find it hard to concentrate in the mornings.", why: "find it hard to: el it es obligatorio." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "Understanding his accent is difficult for me.", key: "FIND", pre: "I", post: "his accent.", a: ["find it (difficult|hard) to understand"], show: "find it difficult to understand", why: "find it + adjetivo + to." },
        { src: "Apparently there is a problem with the engine.", key: "SEEMS", pre: "There", post: "a problem with the engine.", a: ["seems to be"], show: "seems to be", why: "There seems to be…" },
        { src: "We can't sleep because of the heat.", key: "MAKES", pre: "The heat", post: "to sleep.", a: ["makes it impossible( for us)?", "makes it (hard|difficult)( for us)?"], show: "makes it impossible for us", why: "make it + adjetivo + to." },
        { src: "The station is a ten-minute walk from here.", key: "TAKES", pre: "It", post: "walk to the station.", a: ["takes (about )?ten minutes to"], show: "takes ten minutes to", why: "It takes + tiempo + to." },
        { src: "Visiting the museum is worthwhile.", key: "WORTH", pre: "The museum", post: ".", a: ["is worth visiting", "('s) worth visiting", "is (well |really )?worth (visiting|a visit)"], show: "is worth visiting", why: "be worth + -ing." },
        { src: "It's a good idea for you to book early.", key: "WOULD", pre: "It", post: "if you booked early.", a: ["would be (a good idea|better|wise|sensible)"], show: "would be a good idea", why: "it como sujeto en condicional." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["There seems to be a problem with the heating."], why: "There seems to be + sustantivo." },
        { a: ["I find it hard to wake up early."], why: "find + it + adjetivo + to." },
        { a: ["It was Laura who found the mistake."], why: "Oración escindida: It was X who…" },
        { a: ["The castle is said to be haunted."], why: "Pasiva impersonal personal: X is said to be…" },
        { a: ["There is no point in waiting any longer."], why: "There's no point in + -ing." },
        { a: ["It is high time we went home."], why: "It's high time + pasado." }
      ] },

    { id: "empareja", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Une cada principio con su final",
      intro: "Toca una mitad de la izquierda y luego su pareja.",
      pairs: [
        ["It's not worth", "complaining about it."],
        ["There's no need", "to bring anything."],
        ["I'd appreciate it", "if you kept it quiet."],
        ["It takes ages", "to get there by bus."],
        ["It looks as if", "nobody is home."],
        ["There used to be", "a market here."]
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿Cuál dice que existe un problema?", o: ["There's a problem.", "It's a problem."], c: 0, why: "There's presenta algo nuevo; It's a problem valora algo ya mencionado." },
        { q: "¿Cuál habla del aspecto de quien habla?", o: ["It looks like I'm late.", "This coat makes me look older."], c: 1, why: "make me look = hacerme parecer. It looks like = parece que (situación)." },
        { q: "¿Cuál enfatiza quién lo hizo?", o: ["Laura fixed the printer.", "It was Laura who fixed the printer."], c: 1, why: "It was X who… pone el foco en Laura." },
        { q: "¿Cuál es una información no confirmada?", o: ["He left the country.", "He is believed to have left the country."], c: 1, why: "be believed to = se cree que." },
        { q: "¿Cuál es una crítica a que todavía no se haya hecho?", o: ["It's time to go.", "It's high time we went."], c: 1, why: "high time + pasado: ya deberíamos haberlo hecho." },
        { q: "¿Cuál habla de una cualidad de la persona?", o: ["It was kind of you to help.", "It was easy for you to help."], c: 0, why: "of you: cualidad de la persona. for you: quién realiza la acción." }
      ] },

    { id: "pasiva", type: "typed", icon: "📰", label: "Transforma", level: "C1",
      title: "Se dice que… en registro periodístico",
      intro: "Reescribe la frase empezando como se indica.",
      items: [
        { src: "People say that the castle is haunted.", pre: "The castle", post: ".", a: ["is said to be haunted"], show: "is said to be haunted", why: "be said to + infinitivo." },
        { src: "People believe that the thief escaped through the window.", pre: "The thief", post: "through the window.", a: ["is believed to have escaped"], show: "is believed to have escaped", why: "Acción anterior: to have + participio." },
        { src: "They think that the company is planning job cuts.", pre: "The company", post: "job cuts.", a: ["is thought to be planning"], show: "is thought to be planning", why: "Acción en curso: to be + -ing." },
        { src: "Experts expect that prices will rise.", pre: "It", post: "prices will rise.", a: ["is expected that"], show: "is expected that", why: "It is expected that + oración." },
        { src: "Reports say that there are dozens of injured.", pre: "There", post: "dozens of injured.", a: ["are reported to be", "are said to be"], show: "are reported to be", why: "There + be reported to be." },
        { src: "People considered him the best player of his generation.", pre: "He", post: "the best player of his generation.", a: ["was considered( to be| to have been)?"], show: "was considered to be", why: "be considered (to be) + sustantivo." }
      ] },

    { id: "cleft", type: "typed", icon: "🔦", label: "Enfatiza", level: "C1",
      title: "Pon el foco con It was… that / who",
      intro: "Reescribe la frase destacando lo que está en mayúsculas.",
      items: [
        { src: "MY BROTHER recommended this restaurant.", pre: "It was", post: "recommended this restaurant.", a: ["my brother (who|that)"], show: "my brother who", why: "Persona: who o that." },
        { src: "I only found out LAST WEEK.", pre: "It was", post: "I found out.", a: ["only last week that", "not until last week that"], show: "only last week that", why: "It was only + tiempo + that." },
        { src: "The noise bothers me, not the heat.", pre: "It's", post: "bothers me, not the heat.", a: ["the noise (that|which)"], show: "the noise that", why: "It's X that…" },
        { src: "We met IN LISBON.", pre: "It was", post: "we met.", a: ["in lisbon that"], show: "in Lisbon that", why: "Con lugares se usa that, no where." }
      ] },

    { id: "fijas-mcq", type: "mcq", icon: "📌", label: "Opción múltiple", level: "C1",
      title: "Expresiones fijas",
      items: [
        { q: "There's no point ___ to persuade him.", o: ["trying", "to try", "try", "in try"], c: 0, why: "There's no point (in) + -ing." },
        { q: "It's no use ___ over spilt milk.", o: ["crying", "to cry", "cry", "for crying"], c: 0, why: "It's no use + -ing." },
        { q: "It's high time you ___ a proper job.", o: ["got", "get", "will get", "getting"], c: 0, why: "high time + pasado." },
        { q: "It ___ to me that I'd left the oven on.", o: ["occurred", "happened", "came", "thought"], c: 0, why: "It occurred to me that… = se me ocurrió que." },
        { q: "The film is well worth ___ .", o: ["seeing", "to see", "see", "to be seen"], c: 0, why: "worth + -ing." },
        { q: "___ no doubt that she's the best candidate.", o: ["There's", "It's", "Is", "Has"], c: 0, why: "There's no doubt that…" }
      ] },

    { id: "registro", type: "typed", icon: "🎩", label: "Cambia el registro", level: "C1",
      title: "De coloquial a formal",
      intro: "Reescribe la idea a partir del comienzo dado.",
      items: [
        { src: "Arguing with him is pointless.", pre: "There's no point", post: "with him.", a: ["(in )?arguing"], show: "in arguing", why: "There's no point in + -ing." },
        { src: "Complaining won't help.", pre: "It's no", post: "complaining.", a: ["use|good"], show: "use", why: "It's no use / no good + -ing." },
        { src: "We should have left ages ago.", pre: "It's high time", post: ".", a: ["we left", "we went"], show: "we left", why: "high time + sujeto + pasado." },
        { src: "Apparently nobody saw the accident.", pre: "Nobody", post: "the accident.", a: ["(seems|appears) to have seen"], show: "seems to have seen", why: "seem to have + participio." },
        { src: "Everyone knows that smoking is harmful.", pre: "It", post: "smoking is harmful.", a: ["is (well |widely |generally |common )?known that"], show: "is well known that", why: "It is (well) known that…" }
      ] },

    { id: "opciones-c1", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "C1", exam: "C1 Advanced · Use of English Part 1",
      title: "Estructuras avanzadas",
      items: [
        { q: "The minister is ___ to have resigned last night.", o: ["reported", "told", "informed", "announced"], c: 0, why: "be reported to + infinitivo." },
        { q: "It was not ___ the 1990s that the theory was accepted.", o: ["until", "since", "before", "by"], c: 0, why: "It was not until… that." },
        { q: "I'd ___ it if you didn't mention this to anyone.", o: ["appreciate", "thank", "grateful", "welcome"], c: 0, why: "appreciate it if…" },
        { q: "There ___ to be fewer tourists this year.", o: ["appear", "look", "show", "result"], c: 0, why: "There appear to be + plural." },
        { q: "I ___ it for granted that you'd be there.", o: ["took", "made", "had", "found"], c: 0, why: "take it for granted that…" },
        { q: "It ___ without saying that we'll cover your costs.", o: ["goes", "comes", "takes", "stands"], c: 0, why: "It goes without saying = ni que decir tiene." },
        { q: "___ is thought that the fire started in the kitchen.", o: ["It", "There", "This", "—"], c: 0, why: "It is thought that…" },
        { q: "She made ___ clear that she disagreed.", o: ["it", "that", "—", "this"], c: 0, why: "make it clear that: it preparatorio obligatorio." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["Is a good idea.", "It's a good idea.", "That's a good idea.", "Good idea!"], c: 0, why: "Good idea! es una exclamación sin verbo; con verbo, hace falta sujeto." },
        { q: "¿Cuál NO es correcta?", o: ["I find difficult to relax.", "I find it difficult to relax.", "I find relaxing difficult.", "Relaxing is difficult for me."], c: 0, why: "find + adjetivo + to necesita it." },
        { q: "¿Cuál NO es correcta?", o: ["He is said that he is rich.", "It is said that he is rich.", "He is said to be rich.", "People say he is rich."], c: 0, why: "Con sujeto personal: He is said to be…" },
        { q: "¿Cuál NO es correcta?", o: ["My flat it's quite small.", "My flat is quite small.", "It's quite small, my flat.", "My flat's quite small."], c: 0, why: "Doble sujeto. (It's quite small, my flat es coloquial pero válido.)" }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "A flat with a view",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "When I moved to Manchester, {0} were very few flats I could afford. {1} took me three months to find one. {2} is said that the first impression is what counts, and I fell in love with the view. The kitchen {3} tiny, but I find {4} easy to cook for one. {5} was my landlady who suggested painting the walls, and {6} is no point in complaining about the rain: there is always plenty of {7}.",
      gaps: [
        { a: ["there"], show: "there" },
        { a: ["it"], show: "It" },
        { a: ["it"], show: "It" },
        { a: ["is|was"], show: "is" },
        { a: ["it"], show: "it" },
        { a: ["it"], show: "It" },
        { a: ["there"], show: "there" },
        { a: ["it"], show: "it" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "Is easy to make mistakes.", ok: false, fix: "It's easy to make mistakes." },
        { s: "There's a lot of noise outside.", ok: true },
        { s: "The kitchen it's very small.", ok: false, fix: "The kitchen is very small." },
        { s: "It's raining again.", ok: true },
        { s: "It has many restaurants in this street.", ok: false, fix: "There are many restaurants in this street." },
        { s: "Makes sense?", ok: false, fix: "Does that make sense?" },
        { s: "I find it hard to say no.", ok: true },
        { s: "There seems to be a mistake.", ok: true },
        { s: "It looks I'm tired in this photo.", ok: false, fix: "I look tired in this photo." },
        { s: "It takes an hour to get there.", ok: true },
        { s: "I think is a great idea.", ok: false, fix: "I think it's a great idea." },
        { s: "He is believed to have left.", ok: true },
        { s: "It's important you to listen.", ok: false, fix: "It's important that you listen." },
        { s: "There's no point in waiting.", ok: true },
        { s: "It's high time we leave.", ok: false, fix: "It's high time we left." },
        { s: "It was Ana who called.", ok: true },
        { s: "My parents they live in Toledo.", ok: false, fix: "My parents live in Toledo." },
        { s: "It's no use crying.", ok: true },
        { s: "I'd appreciate if you replied.", ok: false, fix: "I'd appreciate it if you replied." },
        { s: "There are said to be three survivors.", ok: true },
        { s: "Can be, I'm not sure.", ok: false, fix: "It could be, I'm not sure." },
        { s: "It's ten miles to the coast.", ok: true }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2-C1",
      title: "Expresiones y su significado",
      intro: "Encuentra las parejas en el menor número de intentos.",
      pairs: [
        ["there's no point in", "no tiene sentido"],
        ["it's no use", "no sirve de nada"],
        ["it's high time", "ya va siendo hora"],
        ["it's up to you", "tú decides"],
        ["it goes without saying", "ni que decir tiene"],
        ["it occurred to me", "se me ocurrió"],
        ["there's no need", "no hace falta"],
        ["it's worth it", "merece la pena"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Visita a un piso en Bristol",
      intro: "Buscas piso en Bristol. Elige siempre la frase bien construida.",
      nodes: [
        { text: "Llamas a la agencia. La agente pregunta qué buscas. Respondes:",
          o: [
            { t: "I'm looking for a flat with two bedrooms. Is there anything near the centre?", ok: true, fb: "«Yes, there's one in Clifton». Quedáis a las cinco." },
            { t: "I'm looking for a flat with two bedrooms. Has anything near the centre?", fb: "La agente duda. «Hay algo» = Is there anything?" },
            { t: "I'm looking for a flat with two bedrooms. Is anything near the centre?", fb: "Falta there: Is there anything…?" }
          ] },
        { text: "Llegas al piso. La agente te enseña el salón. Comentas:",
          o: [
            { t: "It's really bright. Does it get the sun in the afternoon?", ok: true, fb: "«All afternoon», dice orgullosa." },
            { t: "Is really bright. Gets the sun in the afternoon?", fb: "Dos verbos sin sujeto. La agente tarda en entenderte." },
            { t: "The living room it's really bright.", fb: "Doble sujeto: The living room is…" }
          ] },
        { text: "En el dormitorio, la agente pregunta qué te parece. Dices:",
          o: [
            { t: "The bedroom is a bit small, but I like it.", ok: true, fb: "Ella apunta: «client flexible». Buena señal." },
            { t: "The bedroom it's a bit small, but I like.", fb: "Sobra it y falta el objeto: I like it." },
            { t: "Is a bit small the bedroom, but I like it.", fb: "Orden español: en inglés, sujeto delante." }
          ] },
        { text: "Te explica el contrato con mucho detalle. Para asegurarte de que lo has entendido:",
          o: [
            { t: "So the deposit is two months' rent. Does that make sense?", ok: true, fb: "En realidad querías decir «Is that right?», pero al menos la gramática es impecable." },
            { t: "So the deposit is two months' rent. Makes sense?", fb: "Coloquial y sin sujeto. En una reunión formal suena brusco." },
            { t: "So the deposit is two months' rent. Is make sense?", fb: "Mezcla imposible de is y make." }
          ] },
        { text: "Preguntas por el barrio:",
          o: [
            { t: "Is it noisy at night? Are there any bars nearby?", ok: true, fb: "«It's very quiet», te asegura." },
            { t: "Is noisy at night? Has bars nearby?", fb: "Sin sujeto y con has por «hay». La agente sonríe con paciencia." },
            { t: "It's noisy at night? It has bars nearby?", fb: "«Hay bares» = there are bars. Y en la pregunta, el verbo va delante." }
          ] },
        { text: "Te despides y escribes a la agencia por la noche:",
          o: [
            { t: "I'd appreciate it if you could send me the contract.", ok: true, fb: "Enviado. Al día siguiente llega el contrato." },
            { t: "I'd appreciate if you could send me the contract.", fb: "appreciate necesita it: I'd appreciate it if…" },
            { t: "Would appreciate if could send me the contract.", fb: "Correo sin un solo sujeto: suena a telegrama." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Firmas el contrato y la agente te pide que redactes los anuncios de la agencia." },
        { max: 2, text: "🎉 El piso es tuyo. Algún tropiezo, pero supiste corregirlo." },
        { max: 99, text: "🏠 «We'll let you know». Repasa la teoría y vuelve a intentarlo." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2",
      title: "Describe tu casa o tu barrio",
      intro: "Describe tu casa o tu barrio a alguien que no lo conoce, en cinco o seis frases.",
      checklist: [
        "Cada verbo conjugado tiene su sujeto: ningún «is» o «are» solo.",
        "He usado there is / there are para decir lo que hay.",
        "Ningún sujeto repetido (the kitchen is…, no the kitchen it's…).",
        "He usado it para el tiempo o la distancia (it's ten minutes to…).",
        "He usado find it / make it + adjetivo."
      ],
      plan: [
        "Empieza por lo que hay: there's / there are.",
        "Describe dos habitaciones o lugares con su propio sujeto.",
        "Añade una distancia o un tiempo con it takes / it's.",
        "Termina con lo que te parece: I find it…"
      ],
      words: [60, 100],
      model: "I live in a small flat in the old part of town. There are two bedrooms and a tiny balcony. The kitchen is quite old, but it gets a lot of light. It takes ten minutes to walk to the station, and there's a market on Saturdays. In summer it's very hot, so I find it hard to sleep, but I love the neighbourhood." },

    { id: "redacta-informe", type: "write", icon: "📑", label: "Redacción", level: "C1", exam: "C1 Advanced · Writing Part 2 (informe)",
      title: "Un informe sobre las instalaciones de tu centro",
      genre: "Informe", words: [220, 260], minutes: 45,
      task: "El director de tu centro de estudios o de trabajo pide un informe sobre las instalaciones: qué funciona, qué problemas hay y qué recomiendas.",
      plan: [
        "Título y apartados: Introduction, Strengths, Problems, Recommendations.",
        "Introducción con el propósito (The aim of this report is to…).",
        "Problemas con there seems to be / it is often said that / it appears that.",
        "Recomendaciones con it would be advisable to / it is high time…"
      ],
      useful: ["The aim of this report is to…", "There appears to be a shortage of…", "It is widely believed that…", "Staff find it difficult to…", "It is high time the company invested in…", "There is no point in… unless…"],
      checklist: [
        "Al menos dos pasivas impersonales (It is believed that / X is said to…).",
        "There seems / appears to be + sustantivo.",
        "find it / make it + adjetivo.",
        "Ningún verbo sin sujeto; ningún sujeto duplicado.",
        "Registro formal: sin contracciones."
      ],
      model: "Report on the Office Facilities\n\nIntroduction\nThe aim of this report is to assess the current facilities and suggest improvements.\n\nStrengths\nThe building is centrally located, and it takes most employees less than half an hour to get there. The meeting rooms are modern and well equipped.\n\nProblems\nThere appears to be a serious shortage of quiet spaces. Many staff find it difficult to concentrate in the open-plan area, and the noise from the street makes it almost impossible to hold phone calls. It is also widely believed that the heating system is outdated: it is said to consume twice as much energy as a modern one.\n\nRecommendations\nIt would be advisable to convert the storeroom on the second floor into two quiet rooms. There is little point in buying new furniture unless the noise problem is solved first. Finally, it is high time the company replaced the heating system, which would reduce both costs and complaints.\n\nIt is hoped that these measures will be considered at the next board meeting.",
      next: "reescribe el informe como un correo informal a un compañero." }
  ],

  // Recorrido de la unidad: cada etapa enlaza su teoría con su práctica.
  path: [
    { title: "El sujeto obligatorio", level: "B2", desc: "Ni sujeto omitido ni sujeto repetido", steps: [{ ex: "descubre", pre: true }, { t: "obligatorio" }, { t: "doble" }, { ex: "falta" }, { ex: "detective" }] },
    { title: "it frente a there", level: "B2", desc: "Hay, tiempo, hora y distancia", steps: [{ t: "itthere" }, { t: "tiempo" }, { ex: "itthere-mcq" }, { ex: "huecos" }] },
    { title: "it preparatorio", level: "B2", desc: "It's hard to…, I find it hard to…, it looks like", steps: [{ t: "itadj" }, { t: "objeto" }, { t: "parece" }, { ex: "objeto" }, { ex: "parece-mcq" }, { ex: "empareja" }] },
    { title: "Pronunciación", level: "B2", desc: "Formas débiles de there's, it's, it was", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "kwt-b2" }, { ex: "traduce" }, { ex: "escribe" }] },
    { title: "Pasiva impersonal", level: "C1", desc: "It is said that… / He is said to…", steps: [{ t: "pasiva" }, { ex: "pasiva" }] },
    { title: "Énfasis y expresiones fijas", level: "C1", desc: "It was X that…, there's no point, it's high time", steps: [{ t: "cleft" }, { t: "fijas" }, { ex: "cleft" }, { ex: "fijas-mcq" }, { ex: "registro" }, { ex: "gemelas" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "opciones-c1" }, { ex: "intruso" }, { ex: "ordena" }, { ex: "cloze" }, { ex: "redacta-informe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "piso", icon: "🏠", title: "Un piso en Bristol", desc: "Una visita en seis decisiones. Tus sujetos deciden si firmas.",
      steps: [{ ex: "historia" }] },
    { id: "corrector", icon: "🔎", title: "Corrector de sujetos", desc: "Tu primer día revisando textos de hispanohablantes en una academia.",
      steps: [
        { say: "Bienvenido a la academia. Tu trabajo: revisar textos de alumnos españoles. El fallo estrella siempre es el mismo: verbos sin sujeto o sujetos duplicados." },
        { ex: "detective" },
        { say: "Ahora llegan mensajes en español de un alumno que quiere saber cómo se dirían en inglés." },
        { ex: "traduce" },
        { say: "Última prueba: la jefa de estudios te cronometra." },
        { ex: "contrarreloj" },
        { say: "Superado. Ya nadie en la academia dirá «Makes sense?» sin que lo oigas." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "opciones-c1" }, { ex: "cloze" }, { ex: "kwt-b2" }] }
});
