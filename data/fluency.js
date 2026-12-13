/* Unidad: Fluency & functional language (B2 con extensión a C1).
   Fuentes del temario: English Vocabulary in Use Upper-Intermediate y Advanced (unidades de discourse markers
   y conversación); Cambridge B2 First y C1 Advanced Speaking Parts 3-4. Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "fluency",
  title: "Fluency & functional language",
  subtitle: "Alternativas a okay, ganar tiempo, parafrasear e interactuar",
  block: "Pronunciación",
  icon: "💬",
  ipa: {
    fair: "feə", enough: "ɪˈnʌf", whereas: "weərˈæz", although: "ɔːlˈðəʊ", though: "ðəʊ",
    honestly: "ˈɒnɪstli", actually: "ˈæktʃuəli", basically: "ˈbeɪsɪkli", whatsoever: "ˌwɒtsəʊˈevə",
    nevertheless: "ˌnevəðəˈles", mind: "maɪnd", agree: "əˈɡriː", sure: "ʃɔː"
  },

  theory: [
    { id: "okay", level: "B2", title: "Más allá de okay: cómo demostrar que escuchas", html: `
      <p>En las clases dijiste <b>okay</b> unas 780 veces en diez horas, más de una por minuto, a menudo en cadena: <s>okay okay okay okay</s>. No es un error gramatical, pero suena a que no procesas lo que te dicen. Cada reacción tiene un significado distinto:</p>
      <table class="grid">
        <tr><th>Quieres decir…</th><th>Di</th></tr>
        <tr><td>Te sigo, continúa</td><td><span class="en">Right. / Mm-hm. / Yeah.</span></td></tr>
        <tr><td>Ahora lo entiendo</td><td><span class="en">I see. / Got it. / Ah, that makes sense.</span></td></tr>
        <tr><td>Acepto tu argumento aunque no lo compartiera</td><td><span class="en">Fair enough.</span></td></tr>
        <tr><td>Me sorprende</td><td><span class="en">Really? / No way! / Seriously?</span></td></tr>
        <tr><td>Estoy de acuerdo</td><td><span class="en">Exactly. / Absolutely. / True.</span></td></tr>
        <tr><td>Empatía</td><td><span class="en">Oh no. / That's a shame. / That must be hard.</span></td></tr>
      </table>
      <p>Ojo con <s>makes sense</s> a secas: es <span class="en"><b>that</b> makes sense</span> o <span class="en">it makes sense</span>. Tampoco existe <s>I understand you</s> como reacción natural: es <span class="en">I see what you mean</span>.</p>` },
    { id: "tiempo", level: "B2", title: "Ganar tiempo sin reiniciar la frase", html: `
      <p>Tus reinicios (<s>the the the</s>, <s>it's it's it's</s>, <s>why why why did you</s>) aparecen porque empiezas a hablar antes de tener la estructura. La solución no es hablar más deprisa, sino <b>rellenar con algo que suene intencionado</b> mientras piensas:</p>
      <ul>
        <li><span class="en">Well, let me think…</span> / <span class="en">Let me see…</span></li>
        <li><span class="en">That's a good question.</span> / <span class="en">That's an interesting one.</span></li>
        <li><span class="en">How can I put it?</span> / <span class="en">How shall I put this?</span></li>
        <li><span class="en">I've never really thought about it, but…</span></li>
        <li>Una pausa en silencio. En inglés no es descortés.</li>
      </ul>
      <p>Truco: si te atascas, <b>no repitas la palabra, repite la idea más corta</b>. En vez de <s>the the the problem is</s>, empieza por el sujeto completo: <span class="en">The main problem… is that…</span></p>` },
    { id: "parafrasear", level: "B2", title: "Parafrasear antes de preguntar «how do you say…?»", html: `
      <p>Preguntar <span class="en">How do you say…?</span> en cada clase está bien, pero en un examen o una reunión cuenta mucho más <b>rodear la palabra</b>:</p>
      <ul>
        <li>Categoría: <span class="en">It's a kind of / a type of tool…</span></li>
        <li>Función: <span class="en">It's something you use to… / for -ing…</span></li>
        <li>Parecido: <span class="en">It's like a…, but smaller.</span></li>
        <li>Persona: <span class="en">It's someone who…</span> Lugar: <span class="en">It's a place where…</span></li>
        <li>Lo contrario: <span class="en">It's the opposite of…</span></li>
      </ul>
      <p>Nada de <s>It's a thing for cut</s>: tras <i>for</i> va -ing (<span class="en">for cutting</span>) y tras <i>to</i>, infinitivo (<span class="en">to cut</span>). Y si de verdad la necesitas: <span class="en">What's the word for…?</span> o <span class="en">What do you call…?</span>, no <s>How is called…?</s></p>` },
    { id: "aclarar", level: "B2", title: "Pedir aclaraciones y comprobar", html: `
      <ul>
        <li><span class="en">Sorry, could you say that again?</span> / <span class="en">Sorry, I didn't catch that.</span></li>
        <li><span class="en">What do you mean by…?</span> (no <s>What do you want to say with…?</s>)</li>
        <li><span class="en">So what you're saying is…?</span> / <span class="en">Do you mean that…?</span></li>
        <li>Para comprobar que te siguen: <span class="en">Does that make sense?</span> / <span class="en">Do you see what I mean?</span></li>
      </ul>
      <p>Calco frecuente: <s>How do you say?</s> sin objeto para «¿perdona?». Es <span class="en">Sorry?</span> o <span class="en">Pardon?</span></p>` },
    { id: "opinar", level: "B2", title: "Acuerdo, desacuerdo y matizar (hedging)", html: `
      <table class="grid">
        <tr><th>Función</th><th>Frases</th></tr>
        <tr><td>Acuerdo</td><td><span class="en">I couldn't agree more. / That's exactly what I think. / You've got a point.</span></td></tr>
        <tr><td>Acuerdo parcial</td><td><span class="en">I see your point, but… / That's true to some extent, but… / I agree up to a point.</span></td></tr>
        <tr><td>Desacuerdo cortés</td><td><span class="en">I'm not sure I agree. / I see it slightly differently. / I'm afraid I don't quite agree.</span></td></tr>
        <tr><td>Matizar la opinión</td><td><span class="en">I'd say… / I tend to think… / It seems to me that… / I'm inclined to think…</span></td></tr>
      </table>
      <p>Errores de calco: <s>I am agree</s> → <span class="en">I agree</span>; <s>I'm according with you</s> → <span class="en">I agree with you</span>; <s>In my opinion, I think</s> → una sola de las dos.</p>` },
    { id: "turnos", level: "B2", title: "Turnos de palabra y turnos largos", html: `
      <p><b>Ceder y pedir el turno</b>: <span class="en">What do you think? / How about you? / Can I just add something? / Sorry, go ahead. / Sorry to interrupt, but…</span></p>
      <p><b>Estructurar un turno largo</b> (lo que más te cuesta: «I try to make complex structures…»):</p>
      <ol>
        <li>Anuncia: <span class="en">There are two main reasons. First of all…</span></li>
        <li>Desarrolla: <span class="en">On top of that… / Another thing is…</span></li>
        <li>Reformula si te pierdes: <span class="en">What I mean is… / In other words…</span></li>
        <li>Cierra: <span class="en">So, to sum up… / So basically…</span></li>
      </ol>
      <p>Tener el esqueleto antes de empezar reduce los reinicios: el monitor interno tiene menos que corregir.</p>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: entonación de las reacciones y acento de los marcadores", html: `
      <p>Una reacción dice más por su <b>entonación</b> que por sus palabras. Un <i>okay</i> plano y repetido suena a desinterés.</p>
      <table class="grid">
        <tr><th>Frase</th><th>Entonación</th><th>Significado</th></tr>
        <tr><td><span class="en">Right.</span> <button class="spk" data-say="Right.">🔊</button></td><td>Baja ↘</td><td>Entendido, sigue.</td></tr>
        <tr><td><span class="en">Really?</span> <button class="spk" data-say="Really?">🔊</button></td><td>Sube ↗</td><td>Sorpresa, interés.</td></tr>
        <tr><td><span class="en">I see.</span> <button class="spk" data-say="I see.">🔊</button></td><td>Cae sobre <i>see</i> ↘</td><td>Ahora lo entiendo.</td></tr>
        <tr><td><span class="en">Fair enough.</span> <button class="spk" data-say="Fair enough.">🔊</button></td><td>Acento en <i>-nough</i> /ɪˈnʌf/, cae</td><td>Lo acepto.</td></tr>
        <tr><td><span class="en">That makes sense.</span> <button class="spk" data-say="That makes sense.">🔊</button></td><td>Acento en <i>sense</i></td><td>Lo entiendo y me convence.</td></tr>
      </table>
      <p>En los marcadores el acento cae en una sílaba concreta y suelen ir seguidos de una pausa breve, que te regala tiempo para pensar:</p>
      <ul>
        <li><span class="en">ACtually,</span> <button class="spk" data-say="Actually, I think it's the other way round.">🔊</button> (no «ac-tu-A-lly»)</li>
        <li><span class="en">HONestly,</span> <button class="spk" data-say="Honestly, I'm not sure.">🔊</button> (h muda)</li>
        <li><span class="en">having said THAT,</span> <button class="spk" data-say="Having said that, it's still expensive.">🔊</button></li>
        <li><span class="en">MIND you,</span> <button class="spk" data-say="Mind you, it was cheap.">🔊</button></li>
        <li><span class="en">what I MEAN is…</span> <button class="spk" data-say="What I mean is, it depends.">🔊</button></li>
      </ul>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "marcadores", level: "C1", title: "Marcadores de discurso de C1", html: `
      <ul>
        <li><span class="en"><b>Mind you</b>,</span> = aunque, eso sí (añade un matiz que contradice un poco): <span class="en">The hotel was tiny. Mind you, it was very cheap.</span></li>
        <li><span class="en"><b>Having said that</b> / That said,</span> = dicho esto: <span class="en">It's a great city. Having said that, I couldn't live there.</span></li>
        <li><span class="en"><b>As it happens</b>,</span> = casualmente, da la casualidad: <span class="en">As it happens, I was there last week.</span></li>
        <li><span class="en"><b>Come to think of it</b>,</span> = ahora que lo pienso.</li>
        <li><span class="en"><b>By the way</b> / Speaking of which,</span> = cambiar de tema o enlazar.</li>
        <li><span class="en"><b>Anyway</b>,</span> = volver al tema o cerrar una digresión.</li>
        <li><span class="en"><b>At the end of the day</b>,</span> = en el fondo, al final.</li>
      </ul>
      <p>Cuidado: <span class="en">actually</span> no es «actualmente» (<span class="en">currently, at the moment</span>), sino «en realidad».</p>` },
    { id: "suavizar", level: "C1", title: "Suavizar y la Speaking Part 3/4", html: `
      <p>En C1 el examinador valora la <b>interacción</b>: que respondas a tu compañero, no que recites.</p>
      <ul>
        <li>Suavizar: <span class="en">It might be a bit… / I'm not entirely convinced. / Wouldn't you say that…? / Perhaps we could…</span></li>
        <li>Construir sobre lo del otro: <span class="en">Building on what you said… / That's a good point, and I'd add that…</span></li>
        <li>Llegar a un acuerdo (Part 3): <span class="en">Shall we go for…? / So, are we agreed on…? / Let's narrow it down to two.</span></li>
        <li>Especular y matizar (Part 4): <span class="en">It largely depends on… / Generally speaking… / I'd go as far as to say…</span></li>
      </ul>
      <p>Evita el «sí, pero no» brusco: <s>No, this is wrong</s> → <span class="en">I can see why you'd say that, but…</span></p>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los mini-diálogos y deduce qué hace cada reacción.",
      items: [
        { ex: ["A: The meeting's moved to Thursday. — B: Right.", "A: Then you turn left at the bank. — B: Mm-hm."],
          q: "¿Qué indica B con estas reacciones?",
          o: ["Que sigue escuchando y entiende", "Que está sorprendido", "Que no está de acuerdo"], c: 0,
          why: "Right y Mm-hm son señales de escucha, con entonación descendente." },
        { ex: ["A: I can't come, I've got an exam. — B: Fair enough.", "A: It's expensive, but it'll last years. — B: Fair enough."],
          q: "¿Qué significa Fair enough?",
          o: ["Acepto tu razón", "Me parece injusto", "Es suficiente, para"], c: 0,
          why: "Fair enough = vale, es razonable; aceptas el argumento." },
        { ex: ["It's a kind of knife you use to cut bread.", "It's someone who fixes pipes.", "It's a place where you keep old documents."],
          q: "¿Qué tienen en común estas frases?",
          o: ["Describen algo sin saber su nombre", "Son definiciones de diccionario formales", "Son preguntas"], c: 0,
          why: "Es parafrasear: categoría + función. Te evita el How do you say…?" }
      ] },

    { id: "reacciones", type: "mcq", icon: "🗨️", label: "Mini-diálogos", level: "B2",
      title: "La reacción más natural",
      intro: "Elige la respuesta que mejor encaja. Ninguna es okay.",
      items: [
        { q: "A: So you press this button first, and then the green one. — B: ___", o: ["Got it.", "Fair enough.", "No way!", "I'm agree."], c: 0, why: "Got it = entendido, ante una instrucción." },
        { q: "A: I didn't come to the party because my car broke down. — B: ___", o: ["Oh, fair enough.", "Got it.", "Exactly.", "Makes sense you."], c: 0, why: "Aceptas la excusa: fair enough." },
        { q: "A: I've just won a trip to Japan! — B: ___", o: ["No way! That's amazing!", "I see.", "Right.", "Fair enough."], c: 0, why: "Sorpresa y alegría: entonación ascendente." },
        { q: "A: The flight's cheaper on Tuesdays because fewer people travel. — B: ___", o: ["Ah, that makes sense.", "Ah, makes sense me.", "Ah, I understand you.", "Ah, okay okay okay."], c: 0, why: "That makes sense: entiendes la lógica." },
        { q: "A: My grandmother's in hospital. — B: ___", o: ["Oh no, I'm sorry to hear that.", "Got it.", "Fair enough.", "Really? Great!"], c: 0, why: "Empatía, no una señal de instrucción recibida." },
        { q: "A: Public transport should be free in big cities. — B: ___", o: ["Absolutely, I couldn't agree more.", "I'm totally agree.", "I'm according with you.", "Yes, I agree you."], c: 0, why: "I couldn't agree more. Nunca I'm agree ni according with." },
        { q: "A: …and that's why the project was delayed. — B: ___", o: ["I see. So it wasn't really anyone's fault?", "Okay okay okay.", "Okay. Okay.", "Yes yes yes."], c: 0, why: "I see + una pregunta de seguimiento: escuchas de verdad." }
      ] },

    { id: "aclarar", type: "mcq", icon: "❓", label: "Elige", level: "B2",
      title: "Pedir aclaraciones",
      items: [
        { q: "No has oído bien lo que te han dicho:", o: ["Sorry, I didn't catch that.", "Sorry, how do you say?", "Repeat, please.", "What you say?"], c: 0, why: "Sorry, I didn't catch that: natural y cortés." },
        { q: "Quieres saber qué significa una palabra que ha usado:", o: ["What do you mean by «sustainable»?", "What do you want to say with «sustainable»?", "How is called «sustainable»?", "What means «sustainable»?"], c: 0, why: "What do you mean by…? Y what does X mean?, nunca what means." },
        { q: "Quieres comprobar que has entendido:", o: ["So what you're saying is that we need more time?", "So you are saying me that we need more time?", "So, okay, more time?", "So you want to say we need more time?"], c: 0, why: "So what you're saying is… resume lo entendido." },
        { q: "Quieres saber si te siguen tras una explicación larga:", o: ["Does that make sense?", "Is it making sense?", "Do you understand me or not?", "You understand?"], c: 0, why: "Does that make sense? es la fórmula habitual." },
        { q: "No te sale el nombre de un objeto:", o: ["What's the word for the thing you use to open bottles?", "How is called the thing to open bottles?", "How do you call the thing for open bottles?", "What is the name of the thing for open bottles?"], c: 0, why: "What's the word for…? + you use to + infinitivo." }
      ] },

    { id: "tiempo", type: "mcq", icon: "⏳", label: "Elige", level: "B2",
      title: "Ganar tiempo con naturalidad",
      intro: "El examinador te hace una pregunta difícil. ¿Qué dices mientras piensas?",
      items: [
        { q: "«What's the biggest challenge facing young people today?»", o: ["That's a good question. Let me think…", "The the the biggest is…", "Okay okay okay…", "Eh… how do you say…"], c: 0, why: "Una fórmula para ganar tiempo suena intencionada; los reinicios, no." },
        { q: "Quieres explicar una idea abstracta y no sabes cómo empezar:", o: ["How can I put it? It's more about…", "How I can say it? It's more about…", "How do you say? It's more about…", "It's it's it's more about…"], c: 0, why: "How can I put it?, con inversión." },
        { q: "Nunca te lo habías planteado:", o: ["I've never really thought about it, but I'd say…", "I never thought about it never, but…", "I have not thought it, but…", "No idea. Next."], c: 0, why: "I've never really thought about it, but… y luego una opinión matizada." },
        { q: "Necesitas un segundo para ordenar la respuesta:", o: ["Well, let me see…", "Wait wait wait…", "Okay so okay…", "Eh eh eh…"], c: 0, why: "Well, let me see… o simplemente una pausa." }
      ] },

    { id: "reinicios", type: "typed", icon: "🔁", label: "Reescribe", level: "B2", lenient: true,
      title: "Reinicios fuera",
      intro: "Reescribe la frase sin repeticiones, empezando por una fórmula para ganar tiempo o con el sujeto completo.",
      items: [
        { src: "The the the problem is that it's it's too expensive.", a: ["((well|so|basically|let me think) )?the (main |real |biggest )?problem is that it ('s|is) too expensive"], show: "The main problem is that it's too expensive.", why: "Empieza por el sujeto completo y sigue sin repetir." },
        { src: "Why why why did you choose this job?", a: ["((so|out of interest|i was wondering) )?why did you choose this job"], show: "So, why did you choose this job?", why: "So… te da un segundo sin repetir why." },
        { src: "It's it's it's difficult to explain.", a: ["((well|how can i put it|let me think|let me see) )?it 's (quite |a bit |rather )?(difficult|hard|tricky) to explain"], show: "Well, it's quite hard to explain.", why: "Well al principio sustituye a la repetición." },
        { src: "Okay okay okay, I see, okay.", a: ["(right|i see|got it|fair enough|that makes sense|ah i see|right i see|i see that makes sense|got it thanks)"], show: "Right, I see.", why: "Una sola reacción basta." },
        { src: "I don't know how to express it... the the thing for cut the bread.", a: ["(it 's |it is )?(a kind of |a type of |the )?(knife|thing|tool) (you use )?(to cut|for cutting) (the )?bread"], show: "It's a kind of knife you use to cut bread.", why: "Parafrasea: categoría + función. to cut o for cutting, no for cut." }
      ] },

    { id: "parafrasea", type: "typed", icon: "🧭", label: "Parafrasea", level: "B2", lenient: true,
      title: "Describe la palabra que no te sale",
      intro: "Describe el objeto o la persona sin decir su nombre. Empieza por It's… Si tu versión es válida pero no coincide, márcala como buena.",
      items: [
        { src: "(un sacacorchos)", a: ["it (is|'s) (a kind of |a type of |a )?(thing|tool|device|gadget|object) (that |which )?(you use |is used |people use )?(to open|for opening) (wine )?bottles?( of wine)?"], show: "It's a tool you use to open wine bottles.", why: "Categoría (tool) + función (to open / for opening)." },
        { src: "(un fontanero)", a: ["it (is|'s) (someone|somebody|a person|the person) (who|that) (fixes|repairs) (pipes|taps|the pipes|toilets|leaks|water pipes)( and [a-z ]+)?"], show: "It's someone who fixes pipes.", why: "Persona: someone who + verbo en tercera persona." },
        { src: "(una gasolinera)", a: ["it (is|'s) (a |the )?place where you (buy|get|put) (petrol|fuel|gas)( for your car| in your car)?"], show: "It's a place where you buy petrol.", why: "Lugar: a place where + oración." },
        { src: "(un tendedero)", a: ["it (is|'s) (a kind of |a type of |a )?(thing|frame|rack|stand|structure) (that |which )?(you use |is used )?(to dry|for drying|to hang|for hanging) (your |the |wet )?(clothes|washing|laundry)( on)?"], show: "It's a kind of rack you use to dry your clothes.", why: "a kind of + objeto parecido + función." },
        { src: "(tacaño)", a: ["it (is|'s) (the opposite of generous|(someone|somebody|a person|when someone|when somebody) (who )?(does not|never|hates to) (like )?(spend|spending|spends) (any |much )?money)"], show: "It's the opposite of generous.", why: "Lo contrario de… es rápido y eficaz. (La palabra es stingy o tight.)" }
      ] },

    { id: "funciones-match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada frase con su función",
      intro: "Toca una frase de la izquierda y luego su función.",
      pairs: [
        ["Fair enough.", "aceptar un argumento"], ["Sorry, I didn't catch that.", "pedir que repitan"], ["How can I put it?", "ganar tiempo"],
        ["I see your point, but…", "desacuerdo cortés"], ["What I mean is…", "reformular"], ["To sum up…", "cerrar un turno"]
      ] },

    { id: "opinar", type: "mcq", icon: "⚖️", label: "Elige", level: "B2",
      title: "Acuerdo, desacuerdo y matices",
      items: [
        { q: "Estás totalmente de acuerdo:", o: ["I couldn't agree more.", "I'm totally agree.", "I could agree more.", "I'm according with you."], c: 0, why: "I couldn't agree more = no podría estar más de acuerdo." },
        { q: "Estás de acuerdo solo en parte:", o: ["I agree up to a point.", "I agree in a point.", "I am agree a little.", "I agree until a point."], c: 0, why: "up to a point / to some extent." },
        { q: "No estás de acuerdo, con cortesía:", o: ["I'm not sure I agree with that.", "You are wrong.", "I'm disagree.", "No, no, no."], c: 0, why: "Desacuerdo indirecto, típico del inglés británico." },
        { q: "Opinión matizada, sin sonar tajante:", o: ["I'd say it's more of a cultural issue.", "In my opinion I think it's cultural.", "It is cultural, sure, 100%.", "I am thinking it's cultural."], c: 0, why: "I'd say… matiza. In my opinion + I think es redundante." },
        { q: "Tiendes a pensar algo:", o: ["I tend to think that…", "I tend to thinking that…", "I use to think that…", "I'm used to think that…"], c: 0, why: "tend to + infinitivo." },
        { q: "Tu compañero tiene parte de razón:", o: ["You've got a point there.", "You have a reason.", "You have the reason.", "You are in the right point."], c: 0, why: "«Tienes razón» no es have reason: you're right / you've got a point." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca lo que está mal",
      intro: "Cada frase tiene un fallo (a veces de varias palabras). Un solo intento.",
      items: [
        { s: "I am agree with you about that.", wrong: [1], fix: "I agree with you about that.", why: "agree es un verbo: sin am." },
        { s: "Ah, makes sense, thank you.", wrong: [1], fix: "Ah, that makes sense, thank you.", why: "Necesita sujeto: that makes sense." },
        { s: "What do you want to say with that?", wrong: [3, 4, 5, 6], fix: "What do you mean by that?", why: "«Querer decir» = mean, y la preposición es by." },
        { s: "How is called the thing for open bottles?", wrong: [1, 2], fix: "What's the thing for opening bottles called?", why: "What's it called? / What do you call…?, no How is called." },
        { s: "It's a tool for cut wood.", wrong: [4], fix: "It's a tool for cutting wood.", why: "Tras for, -ing." },
        { s: "In my opinion I think it's a good idea.", wrong: [3, 4], fix: "In my opinion, it's a good idea.", why: "Redundante: o in my opinion o I think." },
        { s: "Actually I live in Madrid, but next year I'm moving.", wrong: [0], fix: "At the moment I live in Madrid, but next year I'm moving.", why: "actually = en realidad; actualmente = at the moment / currently." }
      ] },

    { id: "turno-largo", type: "order", icon: "🧩", label: "Ordena", level: "B2",
      title: "Frases para estructurar un turno",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["There are two main reasons for this."], why: "Anunciar la estructura antes de empezar." },
        { a: ["First of all, it saves a lot of time."], why: "First of all + coma + primera idea." },
        { a: ["On top of that, it's much cheaper."], why: "On top of that añade un segundo argumento." },
        { a: ["What I mean is that it depends on the person."], why: "What I mean is… para reformular sin reiniciar." },
        { a: ["So, to sum up, I'd go for the train."], why: "Cierre: to sum up + opinión matizada." }
      ] },

    { id: "turno-mcq", type: "mcq", icon: "🧱", label: "Elige", level: "B2",
      title: "El conector que falta en el turno largo",
      intro: "Pregunta del examinador: «Is it better to live in a city or in the countryside?»",
      fixed: true,
      items: [
        { q: "«Well, ___ , it depends on your stage of life.»", o: ["generally speaking", "in the other hand", "at the end", "for finish"], c: 0, why: "Generally speaking introduce una idea general." },
        { q: "«___ , cities offer more job opportunities.»", o: ["First of all", "At first", "Firstly of all", "In first place"], c: 0, why: "First of all. At first = al principio (en el tiempo)." },
        { q: "«___ , there's much more going on culturally.»", o: ["On top of that", "On the top of that", "Over that", "Moreover of that"], c: 0, why: "On top of that, sin the." },
        { q: "«___ , the countryside is better for families.»", o: ["On the other hand", "In the other hand", "By other hand", "At the other hand"], c: 0, why: "On the other hand." },
        { q: "«___ , I'd choose a city now and the countryside later.»", o: ["So, to sum up", "To finish with", "In resume", "Resuming"], c: 0, why: "to sum up / in short. Resumir no es resume (= reanudar)." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué transmite la entonación?",
      intro: "Escucha y elige el significado más probable.",
      items: [
        { say: "Really?", o: ["Sorpresa (sube)", "Te sigo (baja)", "Desacuerdo"], c: 0, why: "Really? con entonación ascendente = sorpresa o interés." },
        { say: "Right.", o: ["Entendido, sigue", "Sorpresa", "Pregunta"], c: 0, why: "Right descendente = te sigo." },
        { say: "Fair enough.", o: ["Acepto tu razón", "Es injusto", "Ya basta"], c: 0, why: "Acento en -nough, entonación descendente." },
        { say: "Actually, I think it's the other way round.", o: ["Actually, I think it's the other way round.", "Actually, I think it's another way round.", "Actually, I think is the other way round."], c: 0, why: "ACtually con pausa; it's no desaparece." },
        { say: "Having said that, it's still expensive.", o: ["Having said that, it's still expensive.", "Having said it, it's still expensive.", "Have you said that, it's still expensive?"], c: 0, why: "Having said THAT: acento en that." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "That makes sense.", a: ["that makes sense"], show: "That makes sense.", why: "Acento en sense." },
        { say: "Sorry, I didn't catch that.", a: ["sorry i did not catch that"], show: "Sorry, I didn't catch that.", why: "didn't catch: la /t/ casi no se oye." },
        { say: "How can I put it?", a: ["how can i put it"], show: "How can I put it?", why: "put it se enlaza: «pu-tit»." },
        { say: "I see what you mean.", a: ["i see what you mean"], show: "I see what you mean.", why: "what you suena «wotchu»." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🗣️", label: "Speaking", level: "B2", exam: "B2 First · Speaking Part 3",
      title: "Completa la frase de interacción",
      intro: "Part 3: hablas con tu compañero para decidir algo. Escribe las palabras que faltan.",
      items: [
        { pre: "What", hint: "pedir opinión", post: "about this option?", a: ["do you think", "do you reckon"], show: "do you think", why: "What do you think about…? para ceder el turno." },
        { pre: "I see your", hint: "acuerdo parcial", post: ", but I'm not sure it's the most important one.", a: ["point"], show: "point", why: "I see your point, but…" },
        { pre: "Shall we", hint: "elegir", post: "the library, then?", a: ["go for", "choose", "pick", "decide on", "opt for"], show: "go for", why: "Shall we go for…? para llegar a un acuerdo." },
        { pre: "Sorry, go", hint: "ceder el turno", post: ". You were saying?", a: ["ahead", "on"], show: "ahead", why: "Sorry, go ahead: cuando habláis a la vez." },
        { pre: "That's true to some", hint: "matizar", post: ", but it depends on the budget.", a: ["extent", "degree"], show: "extent", why: "to some extent = hasta cierto punto." },
        { pre: "So, are we", hint: "acuerdo final", post: "on the park?", a: ["agreed", "all agreed"], show: "agreed", why: "So, are we agreed on…? cierra la Part 3." }
      ] },

    { id: "del-espanol", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "Fórmulas que salen del español",
      intro: "Traduce al inglés con la fórmula natural, no palabra por palabra.",
      items: [
        { src: "Tienes razón.", a: ["you( 're| are) (right|absolutely right)", "you( 've| have) got a point( there)?"], show: "You're right.", why: "Nunca you have reason." },
        { src: "Estoy de acuerdo contigo.", a: ["i (totally |completely )?agree with you"], show: "I agree with you.", why: "Sin am." },
        { src: "¿Qué quieres decir con eso?", a: ["what do you mean (by that|by it)"], show: "What do you mean by that?", why: "querer decir = mean; con = by." },
        { src: "¿Cómo se llama esto en inglés?", a: ["what( 's| is) (this|it) called in english", "what do you call (this|it) in english", "what( 's| is) the (english )?word for this( in english)?"], show: "What's this called in English?", why: "What's it called?, no how is called." },
        { src: "En resumen, depende.", a: ["(to sum up|in short|in a nutshell|all in all|so basically|basically|in summary) it depends"], show: "To sum up, it depends.", why: "In resume no existe." },
        { src: "Ahora que lo pienso, tiene sentido.", a: ["come to think of it (it|that) makes (a lot of )?sense"], show: "Come to think of it, it makes sense.", why: "Come to think of it + sujeto en makes sense." }
      ] },

    { id: "marcadores-match", type: "match", icon: "🔗", label: "Empareja", level: "C1",
      title: "Marcadores de C1 y su equivalente",
      intro: "Toca un marcador y luego su significado.",
      pairs: [
        ["mind you", "eso sí, aunque"], ["having said that", "dicho esto"], ["as it happens", "da la casualidad"],
        ["come to think of it", "ahora que lo pienso"], ["at the end of the day", "al fin y al cabo"], ["anyway", "en fin, volviendo al tema"]
      ] },

    { id: "marcadores", type: "mcq", icon: "🧷", label: "Elige", level: "C1",
      title: "Marcadores de C1",
      items: [
        { q: "The flat's quite small. ___, it's right in the centre.", o: ["Mind you", "As it happens", "By the way", "Actually"], c: 0, why: "Mind you añade un matiz que compensa lo anterior." },
        { q: "It's a fantastic job. ___, I wouldn't want to do it forever.", o: ["Having said that", "As it happens", "Come to think of it", "Speaking of which"], c: 0, why: "Having said that = dicho esto, introduce una reserva." },
        { q: "— Do you know anyone in Bristol? — ___, my cousin lives there.", o: ["As it happens", "Mind you", "Having said that", "To sum up"], c: 0, why: "As it happens = da la casualidad." },
        { q: "I don't think I've ever seen him angry. ___, I've never seen him sad either.", o: ["Come to think of it", "Having said that", "To sum up", "In other words"], c: 0, why: "Come to think of it = ahora que lo pienso." },
        { q: "___, what matters is that everyone's happy.", o: ["At the end of the day", "In the end of the day", "At the final", "Finally of all"], c: 0, why: "At the end of the day = al fin y al cabo." },
        { q: "…and then the train broke down. ___, how was your trip?", o: ["Anyway", "Mind you", "Actually", "As it happens"], c: 0, why: "Anyway cierra una digresión y cambia de tema." }
      ] },

    { id: "suavizar", type: "typed", icon: "🪶", label: "Suaviza", level: "C1", lenient: true,
      title: "Dilo con más tacto",
      intro: "Reescribe la frase para que suene más diplomática. Si tu versión es válida y no coincide, márcala como buena.",
      items: [
        { src: "Your idea is bad.", a: ["(i am not (entirely |totally |completely )?(sure|convinced) (about|by) your idea|i am not sure your idea (would|will) work|i am not (entirely )?convinced (by|about) (your idea|that idea|it))"], show: "I'm not entirely convinced by your idea.", why: "not entirely convinced suaviza el rechazo." },
        { src: "That is too expensive.", a: ["(that|it) (might|may|could|would) be (a bit|slightly|a little|rather) (too )?expensive"], show: "It might be a bit expensive.", why: "might + a bit = rechazo suave." },
        { src: "You are wrong.", a: ["(i see it (a bit |slightly )?differently|i am not sure (that is|that 's|it is|it 's) (quite )?right|i can see why you would say that but [a-z ' ]+|i am not sure i agree)"], show: "I see it slightly differently.", why: "No se acusa al otro: se presenta la opinión propia." },
        { src: "We must choose the museum.", a: ["(perhaps|maybe) we (could|should) (choose|go for|pick) the museum", "(shall we|why do not we|how about we) (choose|go for|pick) the museum", "how about (choosing|going for) the museum", "wouldn 't it be better to (choose|go for) the museum|would not it be better to (choose|go for) the museum"], show: "Perhaps we could go for the museum?", why: "Propón, no impongas: perhaps we could…" }
      ] },

    { id: "kwt-c1", type: "mcq", icon: "🗣️", label: "Speaking", level: "C1", exam: "C1 Advanced · Speaking Part 3/4",
      title: "La mejor respuesta del candidato",
      intro: "Elige la intervención que mejor puntuaría en interacción.",
      items: [
        { q: "Compañero: «I think social media has made people lonelier.» Tú:", o: ["That's an interesting point, and I'd add that it depends on how you use it.", "Yes.", "No, this is wrong.", "Okay. And now I talk about the next picture."], c: 0, why: "Recoges su idea y la desarrollas." },
        { q: "Examinador (Part 4): «Should governments control what we eat?»", o: ["It largely depends on what we mean by control. Generally speaking, I'd say…", "Yes, because yes.", "How do you say… I don't know.", "The the the government should…"], c: 0, why: "Matiza, define el término y da una opinión." },
        { q: "Queda un minuto y no habéis decidido:", o: ["Shall we try to narrow it down to two?", "We must decide now.", "Okay okay, decide.", "I decide: the first."], c: 0, why: "Let's narrow it down / Shall we…? gestiona la tarea." },
        { q: "Tu compañero no habla:", o: ["What's your take on this one?", "Speak, please.", "You don't say nothing?", "Now you."], c: 0, why: "What's your take on…? invita con naturalidad." },
        { q: "No estás de acuerdo con tu compañero:", o: ["I can see why you'd say that, but I'm not entirely convinced.", "I am disagree.", "You are not right.", "This is not true."], c: 0, why: "Reconocer + discrepar con suavidad." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿Cuál acepta un argumento con el que no estabas de acuerdo?", o: ["I see.", "Fair enough."], c: 1, why: "Fair enough implica aceptar; I see, solo entender." },
        { q: "¿Cuál significa «en realidad»?", o: ["Actually", "Currently"], c: 0, why: "actually = en realidad; currently = actualmente." },
        { q: "¿Cuál habla de la secuencia temporal, no de ordenar argumentos?", o: ["First of all", "At first"], c: 1, why: "At first = al principio (luego cambió)." },
        { q: "¿Cuál significa «al final» de una historia?", o: ["In the end", "At the end of the day"], c: 0, why: "At the end of the day = en el fondo." },
        { q: "¿Cuál pide repetir?", o: ["What do you mean?", "Sorry, could you say that again?"], c: 1, why: "What do you mean? pide aclarar el sentido, no repetir." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO sirve para ganar tiempo?", o: ["Fair enough.", "Let me think.", "That's a good question.", "How can I put it?"], c: 0, why: "Fair enough reacciona a lo que ha dicho otro." },
        { q: "¿Cuál NO es correcta?", o: ["I'm agree.", "I agree.", "I don't agree.", "I couldn't agree more."], c: 0, why: "agree no lleva be." },
        { q: "¿Cuál NO sirve para parafrasear?", o: ["How is called?", "It's a kind of…", "It's someone who…", "It's like a…, but bigger."], c: 0, why: "How is called no existe: What's it called?" },
        { q: "¿Cuál NO cierra un turno largo?", o: ["First of all", "To sum up", "So basically", "All in all"], c: 0, why: "First of all abre." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "A Part 3 conversation",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "A: Shall we start with the gym? What do you {0}? B: Well, I see your {1}, but I'm not sure it's for everyone. A: Fair {2}. What about the library? B: That makes {3}. Having said {4}, it's quite expensive to run. A: True. So, are we {5} on the park, then? B: Absolutely. I couldn't agree {6}.",
      gaps: [
        { a: ["think|reckon"], show: "think" },
        { a: ["point"], show: "point" },
        { a: ["enough"], show: "enough" },
        { a: ["sense"], show: "sense" },
        { a: ["that"], show: "that" },
        { a: ["agreed"], show: "agreed" },
        { a: ["more"], show: "more" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Natural o calco?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "I'm agree with you.", ok: false, fix: "I agree with you." },
        { s: "That makes sense.", ok: true },
        { s: "Makes sense me.", ok: false, fix: "That makes sense to me." },
        { s: "Fair enough.", ok: true },
        { s: "How is called this?", ok: false, fix: "What's this called?" },
        { s: "What do you mean by that?", ok: true },
        { s: "What do you want to say with that?", ok: false, fix: "What do you mean by that?" },
        { s: "It's a thing for cut paper.", ok: false, fix: "It's a thing for cutting paper." },
        { s: "Sorry, I didn't catch that.", ok: true },
        { s: "I couldn't agree more.", ok: true },
        { s: "In my opinion I think it's fine.", ok: false, fix: "In my opinion, it's fine." },
        { s: "Mind you, it was cheap.", ok: true },
        { s: "You have reason.", ok: false, fix: "You're right." },
        { s: "Having said that, I liked it.", ok: true },
        { s: "In resume, it was great.", ok: false, fix: "To sum up, it was great." },
        { s: "As it happens, I know her.", ok: true },
        { s: "On the other hand, it's noisy.", ok: true },
        { s: "In the other hand, it's noisy.", ok: false, fix: "On the other hand, it's noisy." },
        { s: "I tend to think it's cultural.", ok: true },
        { s: "Actually I work in a bank since 2020.", ok: false, fix: "I've been working in a bank since 2020." }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Calco y versión natural",
      intro: "Encuentra las parejas: cada calco con su versión natural.",
      pairs: [
        ["I'm agree", "I agree"], ["makes sense", "that makes sense"], ["how is called", "what's it called"], ["for cut", "for cutting"],
        ["in resume", "to sum up"], ["you have reason", "you're right"], ["what you want to say", "what you mean"], ["okay okay okay", "right, I see"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "El examen oral",
      intro: "Estás en la Speaking Part 3 con una compañera, Hannah. Elige siempre la intervención más natural.",
      nodes: [
        { text: "El examinador os da cinco opciones para mejorar un barrio. Hannah empieza: «I think a new park would be great.» Tú:",
          o: [
            { t: "Mm, I see your point. What makes you say that?", ok: true, fb: "Hannah se anima: «Well, there's nowhere for kids to play.»" },
            { t: "Okay. Okay okay.", fb: "El examinador anota: poca interacción." },
            { t: "Yes. Now I talk about the library.", fb: "Ignoras a tu compañera. En Part 3 hay que responder a lo que dice." }
          ] },
        { text: "Hannah explica que no hay sitio para los niños. Te convence:",
          o: [
            { t: "That makes sense. And it'd be good for older people too.", ok: true, fb: "Construyes sobre su idea: buena interacción." },
            { t: "Makes sense. Okay.", fb: "Falta that, y el okay no añade nada." },
            { t: "I'm agree.", fb: "Calco: I agree, sin am." }
          ] },
        { text: "Quieres hablar del transporte, pero no te sale la palabra «carril bici»:",
          o: [
            { t: "What about a… how can I put it… a special lane just for bikes?", ok: true, fb: "Hannah: «Oh, a cycle lane! Good idea.» Has parafraseado con soltura." },
            { t: "The the the… how do you say… I don't know.", fb: "Te bloqueas y pierdes el turno." },
            { t: "A road for cycle.", fb: "Se entiende a medias. Mejor: a special lane for bikes." }
          ] },
        { text: "Hannah propone un gimnasio. No te convence:",
          o: [
            { t: "I can see why you'd say that, but I'm not entirely convinced. It's quite expensive.", ok: true, fb: "Desacuerdo cortés y con argumento." },
            { t: "No, this is a bad idea.", fb: "Demasiado brusco para el examen." },
            { t: "You don't have reason.", fb: "Calco de «no tienes razón»: I don't think that's right." }
          ] },
        { text: "Queda medio minuto. Tenéis que decidir:",
          o: [
            { t: "So, shall we go for the park? It seems to help the most people.", ok: true, fb: "Hannah: «Absolutely. I couldn't agree more.» Acuerdo y justificación." },
            { t: "In resume, the park.", fb: "Calco: to sum up. Y falta proponerlo a tu compañera." },
            { t: "Okay, okay, the park, okay?", fb: "Se entiende, pero suena atropellado." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 El examinador sonríe: interacción de C1." },
        { max: 2, text: "🎉 Buena parte, con un par de tropiezos." },
        { max: 99, text: "📋 Te falta interacción. Repasa las fórmulas y repite la parte." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Turno largo guiado", level: "B2-C1", exam: "C1 Advanced · Speaking Part 4",
      title: "Un minuto de opinión, por escrito",
      intro: "Escribe (y luego léelo en voz alta) tu respuesta a: «Is it better to work from home or in an office?» Prepara el esqueleto antes de empezar.",
      checklist: [
        "He empezado ganando tiempo con naturalidad (Well, that's a good question…).",
        "He anunciado la estructura (There are two sides to this…).",
        "He usado al menos dos conectores para ordenar (First of all, On top of that, On the other hand).",
        "He matizado mi opinión (I'd say, I tend to think) en vez de sonar tajante.",
        "He reformulado una idea (What I mean is…) y he cerrado (So, to sum up…).",
        "Reto C1: he usado mind you, having said that o as it happens.",
        "Al leerlo en voz alta, no he repetido ninguna palabra ni he dicho okay."
      ],
      plan: [
        "Fórmula para ganar tiempo y opinión matizada.",
        "Dos argumentos a favor con conectores.",
        "Un contraargumento con having said that o mind you.",
        "Cierre con to sum up."
      ],
      words: [90, 130],
      model: "Well, that's a good question. I'd say it depends on the kind of job, but on balance I tend to prefer working from home. First of all, it saves a lot of time: I don't spend an hour on the train every day. On top of that, I find it easier to concentrate without constant interruptions. Having said that, I do miss my colleagues, and some problems are much easier to solve face to face. What I mean is that working from home can feel a bit isolating. So, to sum up, I'd go for a mix: two or three days at home and the rest in the office." }
  ],

  path: [
    { title: "Más allá de okay", level: "B2", desc: "Reacciones que demuestran que escuchas", steps: [{ ex: "descubre", pre: true }, { t: "okay" }, { ex: "reacciones" }] },
    { title: "Ganar tiempo sin reiniciar", level: "B2", desc: "Fórmulas de relleno y adiós a «the the the»", steps: [{ t: "tiempo" }, { ex: "tiempo" }, { ex: "reinicios" }] },
    { title: "Parafrasear y aclarar", level: "B2", desc: "Antes de «how do you say…?»", steps: [{ t: "parafrasear" }, { ex: "parafrasea" }, { t: "aclarar" }, { ex: "aclarar" }] },
    { title: "Opinar y matizar", level: "B2", desc: "Acuerdo, desacuerdo y hedging", steps: [{ t: "opinar" }, { ex: "opinar" }, { ex: "funciones-match" }] },
    { title: "Turnos largos", level: "B2", desc: "Esqueleto de una respuesta", steps: [{ t: "turnos" }, { ex: "turno-largo" }, { ex: "turno-mcq" }] },
    { title: "Pronunciación", level: "B2", desc: "Entonación de las reacciones y acento de los marcadores", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "del-espanol" }, { ex: "kwt-b2" }, { ex: "gemelas" }] },
    { title: "Marcadores de C1", level: "C1", desc: "mind you, having said that, as it happens", steps: [{ t: "marcadores" }, { ex: "marcadores-match" }, { ex: "marcadores" }] },
    { title: "Suavizar y examen oral", level: "C1", desc: "Speaking Part 3/4", steps: [{ t: "suavizar" }, { ex: "suavizar" }, { ex: "kwt-c1" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "examen-oral", icon: "🎙️", title: "El examen oral", desc: "Cinco decisiones en una Speaking Part 3 con una compañera.",
      steps: [{ ex: "historia" }] },
    { id: "sin-okay", icon: "🚫", title: "Un día sin okay", desc: "Una reunión de trabajo en inglés en la que tienes prohibido decir okay.",
      steps: [
        { say: "Empieza la <b>reunión</b>. Regla del día: ni un solo okay. Primero, reacciona a lo que dicen tus compañeros." },
        { ex: "reacciones" },
        { say: "Te hacen una pregunta difícil. Gana tiempo sin repetir palabras." },
        { ex: "reinicios" },
        { say: "No te sale una palabra técnica. Descríbela." },
        { ex: "parafrasea" },
        { say: "Última prueba: sesenta segundos para distinguir lo natural del calco." },
        { ex: "contrarreloj" },
        { say: "Reunión superada sin un okay. Tu jefa ni lo ha notado, que es justo la idea." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Speaking", desc: "Interacción de Part 3 y Part 4 con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "kwt-b2" }, { ex: "cloze" }, { ex: "kwt-c1" }, { ex: "suavizar" }] }
});
