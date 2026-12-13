/* Unidad: Conditionals & wishes (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 25, 38-41 y 115;
   Advanced Grammar in Use (3.ª ed.) unidades 83-86. Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "cond",
  title: "Conditionals & wishes",
  subtitle: "Condicionales, wish / if only y sus variantes formales",
  block: "Verbos",
  icon: "🔀",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    unless: "ənˈles", whether: "ˈweðə", would: "wʊd", though: "ðəʊ", provided: "prəˈvaɪdɪd",
    otherwise: "ˈʌðəwaɪz", suppose: "səˈpəʊz", stubborn: "ˈstʌbən", apologised: "əˈpɒlədʒaɪzd",
    available: "əˈveɪləbl", technology: "tekˈnɒlədʒi", determination: "dɪˌtɜːmɪˈneɪʃn",
    imagine: "ɪˈmædʒɪn", happen: "ˈhæpən", college: "ˈkɒlɪdʒ"
  },

  theory: [
    { id: "mapa", level: "B2", title: "El mapa de los condicionales", html: `
      <table class="grid">
        <tr><th>Tipo</th><th>If…</th><th>Resultado</th><th>Para qué</th></tr>
        <tr><td>Cero</td><td>present</td><td>present</td><td>Verdades generales: <span class="en">If you heat ice, it melts.</span></td></tr>
        <tr><td>Primero</td><td>present</td><td>will / can / may + verbo</td><td>Futuro posible: <span class="en">If it rains, we'll stay in.</span></td></tr>
        <tr><td>Segundo</td><td>past</td><td>would / could / might + verbo</td><td>Presente o futuro imaginario: <span class="en">If I had a car, I'd drive.</span></td></tr>
        <tr><td>Tercero</td><td>past perfect</td><td>would / could / might have + participio</td><td>Pasado que no ocurrió: <span class="en">If I'd known, I would have come.</span></td></tr>
      </table>
      <p>El tiempo verbal no indica cuándo ocurre: indica <b>cuánta distancia</b> hay con la realidad. El pasado del segundo condicional habla de ahora.</p>` },
    { id: "trampa", level: "B2", title: "La trampa del español: nada de will ni would tras if", html: `
      <p>En español decimos «cuando llegue» y a veces se oye «si tendría». En inglés, la parte del <i>if</i> no lleva <i>will</i> ni <i>would</i>:</p>
      <ul>
        <li><span class="en">If I <b>see</b> him, I'll tell him.</span> <s>If I will see him</s></li>
        <li><span class="en">If I <b>had</b> more money, I'd travel.</span> <s>If I would have more money</s></li>
        <li><span class="en">If she <b>had told</b> me, I would have helped.</span> <s>If she would have told me</s></li>
      </ul>
      <p>Lo mismo ocurre tras <b>when, as soon as, until, before, after, unless, in case</b>: <span class="en">I'll call you when I <b>arrive</b>.</span></p>` },
    { id: "mixtos", level: "B2", title: "Condicionales mixtos", html: `
      <p>Se mezclan cuando la condición y el resultado están en tiempos distintos:</p>
      <ul>
        <li>Pasado → presente: <span class="en">If I <b>had taken</b> that job, I <b>would be</b> living in Dublin now.</span></li>
        <li>Presente → pasado: <span class="en">If he <b>weren't</b> so stubborn, he <b>would have apologised</b>.</span></li>
      </ul>` },
    { id: "wish", level: "B2", title: "wish / if only", html: `
      <table class="grid">
        <tr><th>Estructura</th><th>Significado</th><th>Ejemplo</th></tr>
        <tr><td>wish + past</td><td>Me gustaría que ahora fuera distinto</td><td><span class="en">I wish I <b>knew</b> the answer.</span></td></tr>
        <tr><td>wish + past perfect</td><td>Lamento algo del pasado</td><td><span class="en">I wish I <b>hadn't said</b> that.</span></td></tr>
        <tr><td>wish + would</td><td>Me molesta lo que hace otro, o quiero que algo cambie</td><td><span class="en">I wish you <b>would stop</b> interrupting.</span></td></tr>
      </table>
      <p><b>If only</b> funciona igual, con más fuerza. No se dice <s>I wish I would…</s> para hablar de uno mismo.</p>` },
    { id: "conectores", level: "B2", title: "Otros conectores de condición", html: `
      <ul>
        <li><b>unless</b> = a menos que: <span class="en">We'll be late unless we leave now.</span> Ya es negativo: <s>unless you don't hurry</s>.</li>
        <li><b>as long as / provided (that)</b> = siempre que: <span class="en">You can borrow it as long as you bring it back.</span></li>
        <li><b>in case</b> = por si: <span class="en">Take a coat in case it gets cold.</span> Lo llevas pase lo que pase; con <i>if</i> solo lo llevas si hace frío.</li>
      </ul>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: contracciones y formas débiles", html: `
      <p>Al hablar casi nadie pronuncia <i>I would have</i> entero. Pulsa 🔊 para oír cada forma.</p>
      <table class="grid">
        <tr><th>Escrito</th><th>Suena</th><th>Fíjate</th></tr>
        <tr><td><span class="en">I will → I'll</span> <button class="spk" data-say="I'll">🔊</button></td><td>/aɪl/</td><td>Una sola sílaba, con una «l» final oscura.</td></tr>
        <tr><td><span class="en">I would / I had → I'd</span> <button class="spk" data-say="I'd">🔊</button></td><td>/aɪd/</td><td>Suenan igual. Lo aclara lo que sigue: <span class="en">I'd go</span> (would) frente a <span class="en">I'd gone</span> (had).</td></tr>
        <tr><td><span class="en">would have → would've</span> <button class="spk" data-say="would've">🔊</button></td><td>/ˈwʊdəv/</td><td><i>have</i> se reduce a /əv/. Por eso algunos nativos escriben <s>would of</s>.</td></tr>
        <tr><td><span class="en">wouldn't have</span> <button class="spk" data-say="wouldn't have">🔊</button></td><td>/ˈwʊdntəv/</td><td>La «t» casi desaparece.</td></tr>
      </table>
      <p>Compara: <span class="en">I'll help you.</span> <button class="spk" data-say="I'll help you.">🔊</button> / <span class="en">I'd help you.</span> <button class="spk" data-say="I'd help you.">🔊</button></p>
      <p>Y una frase entera: <span class="en">If I'd known, I would've called you.</span> <button class="spk" data-say="If I'd known, I would've called you.">🔊</button></p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "inversion", level: "C1", title: "Inversión: Should, Were, Had", html: `
      <p>En registro formal se puede quitar <i>if</i> y empezar por el auxiliar:</p>
      <ul>
        <li><span class="en"><b>Should you</b> need any help, please contact me.</span> (= If you should need)</li>
        <li><span class="en"><b>Were the company to</b> close, 200 people would lose their jobs.</span> (= If the company were to close)</li>
        <li><span class="en"><b>Had I</b> known, I would have called.</span> (= If I had known)</li>
      </ul>
      <p>En negativa no se contrae: <span class="en">Had it <b>not</b> been for…</span></p>` },
    { id: "wereto", level: "C1", title: "were to, happen to, should", html: `
      <ul>
        <li><b>if … were to</b>: situación futura poco probable, o sugerencia muy cortés: <span class="en">If the technology were to become available, we would expand.</span> No se usa con verbos de estado (<s>If I were to know</s>).</li>
        <li><b>if … happen to / should</b>: algo posible pero no muy probable: <span class="en">If you happen to see Marta, tell her I've got her keys.</span></li>
      </ul>` },
    { id: "butfor", level: "C1", title: "If it weren't for / but for", html: `
      <ul>
        <li><span class="en"><b>If it weren't for</b> Nina, the conference wouldn't be going ahead.</span></li>
        <li><span class="en"><b>If it hadn't been for</b> Dad, I wouldn't have gone to college.</span></li>
        <li>Formal: <span class="en"><b>Were it not for</b>… / <b>Had it not been for</b>… / <b>But for</b> their determination, the school would have closed.</span></li>
      </ul>` },
    { id: "ifwill", level: "C1", title: "Cuándo sí se dice if … will", html: `
      <ul>
        <li>Petición cortés o disposición: <span class="en">If you <b>will</b> take a seat, the doctor will see you shortly.</span></li>
        <li>El <i>if</i> expresa el resultado, no la condición: <span class="en">Open a window if it <b>will</b> help you sleep.</span></li>
        <li>Reproche por una costumbre: <span class="en">If you <b>will</b> go to bed so late, no wonder you're tired.</span></li>
        <li>Negativa a hacer algo: <span class="en">There's no point if they <b>won't</b> pay attention.</span></li>
      </ul>` },
    { id: "unlessnot", level: "C1", title: "unless frente a if not; if frente a whether", html: `
      <p><b>Unless</b> no sirve cuando el resultado es inesperado (<span class="en">I'll be amazed if she doesn't win</span>), ni normalmente en preguntas ni en condicionales irreales (<span class="en">If I weren't so tired…</span>).</p>
      <p><b>Whether</b>, y no <i>if</i>, tras preposición, antes de <i>to</i> + infinitivo y con <i>or not</i> pegado: <span class="en">I couldn't decide whether to accept. / whether or not he knew.</span></p>` },
    { id: "hipotesis", level: "C1", title: "Otras formas de plantear una hipótesis", html: `
      <ul>
        <li><b>Suppose / supposing / imagine</b>: <span class="en">Supposing you lost your job, what would you do?</span></li>
        <li><b>otherwise</b> = si no: <span class="en">Leave now; otherwise you'll miss it.</span></li>
        <li><b>as if / as though</b> + pasado irreal: <span class="en">She talks as if she knew everything.</span></li>
        <li><b>even if</b> = incluso si: <span class="en">I wouldn't go even if they paid me.</span></li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["If it rains tomorrow, we'll stay in.", "I'll call you when I arrive.", "As soon as she gets here, we'll start.", "Unless he hurries, he'll miss it."],
          q: "Todas hablan del futuro. ¿Qué tiempo aparece justo después de if, when, as soon as y unless?",
          o: ["Presente", "Futuro con will", "Condicional con would"], c: 0,
          why: "Tras estos conectores el futuro se expresa con presente. Es el error más típico de un hispanohablante." },
        { ex: ["If I had more time, I'd learn Italian.", "If she knew, she'd tell us.", "I'd buy it if it didn't cost so much."],
          q: "Los verbos tras if están en pasado. ¿De qué momento hablan en realidad?",
          o: ["Del presente o del futuro, pero imaginario", "Del pasado", "De algo que ocurre siempre"], c: 0,
          why: "El pasado aquí marca irrealidad, no tiempo. Equivale al subjuntivo español: «si tuviera»." },
        { ex: ["If I'd known, I would have come.", "She would have passed if she'd revised.", "If we hadn't left early, we'd have missed it."],
          q: "¿Qué tienen en común estas situaciones?",
          o: ["Son cosas del pasado que no ocurrieron así", "Son planes de futuro", "Son hábitos del pasado"], c: 0,
          why: "Past perfect + would have: reescribimos el pasado. «Si lo hubiera sabido, habría venido»." }
      ] },

    { id: "clasifica", type: "mcq", icon: "🗂️", label: "Clasifica", level: "B2", fixed: true,
      title: "¿Qué tipo de situación es?",
      intro: "Decide de qué habla cada frase.",
      options: ["Real o posible", "Irreal: presente o futuro", "Irreal: pasado", "Mixta"],
      items: [
        { q: "If you heat ice, it melts.", c: 0, why: "Verdad general: condicional cero." },
        { q: "If I were taller, I'd play basketball.", c: 1, why: "No soy más alto: imaginario en presente." },
        { q: "If we'd left earlier, we wouldn't have missed the train.", c: 2, why: "No salimos antes y perdimos el tren." },
        { q: "If she calls, tell her I'm out.", c: 0, why: "Puede que llame: condición real con imperativo." },
        { q: "If I'd taken that job, I'd be living in Dublin now.", c: 3, why: "Condición en el pasado, resultado en el presente." },
        { q: "I'd buy it if it didn't cost so much.", c: 1, why: "Cuesta mucho, así que no lo compro." },
        { q: "If he weren't so stubborn, he would have apologised yesterday.", c: 3, why: "Condición permanente (es testarudo), resultado en el pasado." },
        { q: "She would have passed if she'd revised.", c: 2, why: "No repasó y no aprobó." }
      ] },

    { id: "opciones-b2", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "Elige la forma correcta",
      items: [
        { q: "If I ___ you, I'd see a doctor.", o: ["were", "would be", "am", "had been"], c: 0, why: "Consejo: If I were you." },
        { q: "We'll be late unless we ___ now.", o: ["leave", "will leave", "left", "would leave"], c: 0, why: "Tras unless, presente con valor de futuro." },
        { q: "If she ___ the email, she would have replied.", o: ["had seen", "saw", "would have seen", "has seen"], c: 0, why: "Tercer condicional: past perfect tras if." },
        { q: "I wish I ___ speak French.", o: ["could", "can", "would", "will"], c: 0, why: "wish + could para una capacidad que no tengo." },
        { q: "Take an umbrella in case it ___.", o: ["rains", "will rain", "would rain", "raining"], c: 0, why: "Tras in case, presente." },
        { q: "You can borrow the car as long as you ___ it back by six.", o: ["bring", "will bring", "would bring", "brought"], c: 0, why: "as long as + presente." },
        { q: "If I ___ so much last night, I wouldn't feel so ill now.", o: ["hadn't eaten", "didn't eat", "wouldn't eat", "haven't eaten"], c: 0, why: "Mixto: causa pasada (past perfect), efecto presente." },
        { q: "I wish you ___ interrupting me. It's really annoying.", o: ["would stop", "stop", "will stop", "had stopped"], c: 0, why: "wish + would para quejarse de lo que hace otro." }
      ] },

    { id: "huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Pon el verbo en su forma correcta",
      intro: "Escribe solo lo que falta. Puedes usar contracciones.",
      items: [
        { pre: "If I", hint: "know", post: "her number, I'd call her.", a: ["knew"], show: "knew", why: "Segundo condicional: no sé su número." },
        { pre: "If it", hint: "not rain", post: "tomorrow, we'll have a barbecue.", a: ["does not rain"], show: "doesn't rain", why: "Primer condicional: presente tras if." },
        { pre: "I would have helped you if you", hint: "ask", post: "me.", a: ["(had|'d) asked"], show: "had asked", why: "Tercer condicional." },
        { pre: "If you", hint: "mix", post: "blue and yellow, you get green.", a: ["mix"], show: "mix", why: "Condicional cero: siempre ocurre." },
        { pre: "If he", hint: "study", post: "harder, he might have passed.", a: ["(had|'d) studied"], show: "had studied", why: "might have indica que hablamos del pasado." },
        { pre: "What would you do if you", hint: "win", post: "the lottery?", a: ["won"], show: "won", why: "Segundo condicional en pregunta." }
      ] },

    { id: "mixtos", type: "typed", icon: "🔀", label: "Completa", level: "B2",
      title: "Condición y resultado en tiempos distintos",
      intro: "Fíjate en las pistas de tiempo: now, last night, yesterday.",
      items: [
        { pre: "She", hint: "be", post: "here by now if she'd caught the 8.15.", a: ["(would|'d|might|could) be"], show: "would be", why: "No cogió el tren (pasado), no está aquí (presente)." },
        { pre: "If I", hint: "not eat", post: "so much last night, I wouldn't feel so ill now.", a: ["had not eaten"], show: "hadn't eaten", why: "Causa pasada: past perfect." },
        { pre: "If he weren't so shy, he", hint: "speak", post: "to her at the party last night.", a: ["(would|'d|might|could) have spoken"], show: "would have spoken", why: "Es tímido siempre (presente irreal); la fiesta ya pasó (would have)." },
        { pre: "If we'd bought that flat in 2010, we", hint: "be", post: "rich now.", a: ["(would|'d|might|could) be"], show: "would be", why: "Condición pasada, resultado presente." }
      ] },

    { id: "wish-mcq", type: "mcq", icon: "🌠", label: "Elige", level: "B2",
      title: "¿Presente, pasado o queja?",
      items: [
        { ex: ["I wish I knew her name.", "I wish I had asked her name.", "I wish she would tell me her name."],
          q: "¿Cuál de las tres lamenta algo que ya pasó?", o: ["I wish I had asked her name.", "I wish I knew her name.", "I wish she would tell me her name."], c: 0,
          why: "wish + past perfect mira al pasado; wish + past, al presente; wish + would pide un cambio a otro." },
        { q: "It's raining again. I wish it ___ .", o: ["would stop", "stops", "will stop", "would have stopped"], c: 0, why: "Queremos que algo cambie: wish + would." },
        { q: "I can't come to your wedding. I wish I ___ .", o: ["could", "can", "would", "will"], c: 0, why: "wish + could: algo que no puedo hacer." },
        { q: "I'm so tired today. If only I ___ to bed earlier last night.", o: ["had gone", "went", "would go", "have gone"], c: 0, why: "Lamento sobre anoche: past perfect." },
        { q: "¿Cuál NO es correcta?", o: ["I wish I would be taller.", "I wish I were taller.", "I wish you would listen.", "I wish I had listened."], c: 0, why: "wish + would no se usa para uno mismo." }
      ] },

    { id: "wish-huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "wish / if only + verbo",
      items: [
        { pre: "I wish I", hint: "not say", post: "that to him yesterday.", a: ["had not said"], show: "hadn't said", why: "Lamento del pasado: past perfect." },
        { pre: "I wish it", hint: "be", post: "Friday already.", a: ["were|was"], show: "were", why: "Presente irreal: past. Were es más formal; was también se usa." },
        { pre: "If only I", hint: "listen", post: "to you! Now it's too late.", a: ["(had|'d) listened"], show: "had listened", why: "Ya es tarde: past perfect." },
        { pre: "I wish the neighbours", hint: "turn", post: "the music down. It's midnight!", a: ["would turn"], show: "would turn", why: "Queja sobre lo que hacen otros: would." }
      ] },

    { id: "conectores", type: "mcq", icon: "🔗", label: "Elige", level: "B2",
      title: "unless, as long as, in case, provided",
      items: [
        { q: "You won't pass ___ you start revising now.", o: ["unless", "in case", "as long as", "provided"], c: 0, why: "unless = si no empiezas." },
        { q: "I'll give you my number ___ you need to contact me.", o: ["in case", "unless", "as long as", "if only"], c: 0, why: "Por si lo necesitas: te lo doy de todos modos." },
        { q: "You can stay up late ___ you're quiet.", o: ["as long as", "unless", "in case", "even"], c: 0, why: "Condición: siempre que no hagas ruido." },
        { q: "We'll hold your booking ___ you pay a deposit.", o: ["provided", "unless", "in case", "whether"], c: 0, why: "provided (that) = a condición de que." },
        { q: "Unless it ___ , the match will go ahead.", o: ["rains", "will rain", "doesn't rain", "won't rain"], c: 0, why: "unless + presente afirmativo." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "I'd help you.", o: ["I'd help you.", "I'll help you.", "I help you."], c: 0, why: "'d = would: ayuda hipotética. Con 'll sería una promesa." },
        { say: "We'll be late.", o: ["We'll be late.", "We'd be late.", "We were late."], c: 0, why: "'ll = will: predicción real." },
        { say: "She'd left before I arrived.", o: ["She'd left before I arrived.", "She left before I arrived.", "She'll leave before I arrive."], c: 0, why: "'d + participio = had." },
        { say: "I wish I'd known.", o: ["I wish I'd known.", "I wish I knew.", "I wish I know."], c: 0, why: "I'd known = I had known: lamento del pasado." },
        { say: "They would've come.", o: ["They would've come.", "They wouldn't have come.", "They would come."], c: 0, why: "would've /ˈwʊdəv/; en la negativa se oye una «n»." },
        { say: "If I'd seen it, I'd have told you.", q: "Hay dos 'd. ¿Qué es el primero?", o: ["had", "would"], c: 0, why: "Tras if, 'd + participio = had. El segundo, 'd have = would have." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "She'll call you when she gets home.", a: ["she will call you when she gets home"], show: "She'll call you when she gets home.", why: "Tras when, presente." },
        { say: "I wish you wouldn't do that.", a: ["i wish you would not do that"], show: "I wish you wouldn't do that.", why: "wish + wouldn't: queja." },
        { say: "If I'd known, I would've called you.", a: ["if i (had|'d) known i (would|'d) have (called|phoned) you"], show: "If I'd known, I would've called you.", why: "Tercer condicional con las dos contracciones." },
        { say: "We'd have won if he'd played.", a: ["we (would|'d) have won if he (had|'d) played"], show: "We'd have won if he'd played.", why: "'d have = would have; if he'd = if he had." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que sobra o está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "If I will see him, I'll tell him.", wrong: [2], fix: "If I see him, I'll tell him.", why: "Nada de will tras if." },
        { s: "If I would have more money, I would travel more.", wrong: [2], fix: "If I had more money, I would travel more.", why: "Calco de «si tendría». Tras if, pasado simple." },
        { s: "I wish I would be taller.", wrong: [3, 4], fix: "I wish I were taller.", why: "wish + would no se usa para hablar de uno mismo ni de estados." },
        { s: "Unless you don't hurry, you'll miss the bus.", wrong: [2], fix: "Unless you hurry, you'll miss the bus.", why: "unless ya significa «si no»." },
        { s: "If she would have told me, I would have helped.", wrong: [2, 3], fix: "If she had told me, I would have helped.", why: "would have va en el resultado, no en la condición." },
        { s: "I'll phone you when I will arrive.", wrong: [5], fix: "I'll phone you when I arrive.", why: "Tras when con valor de futuro, presente." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "I didn't go because I didn't know about the party.", key: "KNOWN", pre: "If I", post: "the party, I would have gone.", a: ["(had|'d) known about"], show: "had known about", why: "Causa pasada negada → tercer condicional." },
        { src: "It's a pity I can't play the guitar.", key: "WISH", pre: "I", post: "play the guitar.", a: ["wish i could"], show: "wish I could", why: "It's a pity I can't → I wish I could." },
        { src: "You can go out only if you finish your homework.", key: "LONG", pre: "You can go out", post: "you finish your homework.", a: ["as long as"], show: "as long as", why: "only if → as long as." },
        { src: "We'll go to the beach if it doesn't rain.", key: "UNLESS", pre: "We'll go to the beach", post: ".", a: ["unless it rains"], show: "unless it rains", why: "if … not → unless + afirmativa." },
        { src: "I regret not studying medicine.", key: "ONLY", pre: "If", post: "medicine.", a: ["only i (had|'d) studied"], show: "only I had studied", why: "Lamento sobre el pasado: if only + past perfect." },
        { src: "I advise you to take the job.", key: "WERE", pre: "If", post: "take the job.", a: ["i were you i (would|'d)"], show: "I were you, I would", why: "Consejo: If I were you, I would…" }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["If I had known you were coming, I would have baked a cake.", "I would have baked a cake if I had known you were coming."], why: "Tercer condicional. Las dos mitades pueden ir en cualquier orden." },
        { a: ["I wish you wouldn't leave your shoes in the hall."], why: "wish + would(n't) para algo que nos molesta de otro." },
        { a: ["Should you need any help, do not hesitate to contact me.", "Do not hesitate to contact me should you need any help."], why: "Inversión formal: Should you… = If you should…" },
        { a: ["Had it not been for the traffic, we would have arrived on time.", "We would have arrived on time had it not been for the traffic."], why: "Had it not been for = If it hadn't been for. Sin contracción." },
        { a: ["Were I to win, I would give half of it away.", "I would give half of it away were I to win."], why: "Were I to… = If I were to…" }
      ] },

    { id: "empareja", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Une cada condición con su resultado",
      intro: "Toca una mitad de la izquierda y luego su pareja.",
      pairs: [
        ["If you press this button,", "the screen lights up."],
        ["If I spoke Japanese,", "I'd apply for the job in Tokyo."],
        ["If we'd booked earlier,", "we would have got better seats."],
        ["If you don't water plants,", "they die."],
        ["If she'd set an alarm,", "she wouldn't have overslept."],
        ["I'd lend you the money", "if I had any."]
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿En cuál cree el hablante que es probable ver a Anna?", o: ["If I see Anna, I'll tell her.", "If I saw Anna, I'd tell her."], c: 0, why: "El primer condicional presenta la situación como posible; el segundo, como improbable." },
        { q: "¿En cuál lleva el abrigo pase lo que pase?", o: ["I'll take a coat if it gets cold.", "I'll take a coat in case it gets cold."], c: 1, why: "in case = por si acaso. Con if solo lo lleva si llega a hacer frío." },
        { q: "¿Cuál habla de la situación actual?", o: ["If I'd studied law, I'd have been a lawyer.", "If I'd studied law, I'd be a lawyer now."], c: 1, why: "would be = resultado presente (condicional mixto)." },
        { q: "¿Cuál es un reproche por una costumbre?", o: ["If you leave your bike unlocked, it'll get stolen.", "If you will leave your bike unlocked, of course it gets stolen."], c: 1, why: "if + will acentuado expresa desaprobación de un hábito." },
        { q: "¿Cuál lamenta algo del pasado?", o: ["I wish I had a car.", "I wish I'd had a car."], c: 1, why: "'d had = had had: past perfect." },
        { q: "¿En cuál la disculpa es la condición para ir?", o: ["We won't go unless he apologises.", "We won't go if he apologises."], c: 0, why: "unless = excepto si. La segunda dice lo contrario." }
      ] },

    { id: "traduce", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "Traducción con trampa",
      intro: "Traduce al inglés. Cuidado con calcar la estructura española.",
      items: [
        { src: "Si tuviera más tiempo, aprendería italiano.", a: ["if i had more time i (would|'d) learn italian", "i (would|'d) learn italian if i had more time"], show: "If I had more time, I'd learn Italian.", why: "Imperfecto de subjuntivo → past simple." },
        { src: "Ojalá estuvieras aquí.", a: ["(i wish|if only) you were here"], show: "I wish you were here.", why: "Ojalá + subjuntivo → I wish / If only + past." },
        { src: "Si me lo hubieras dicho, te habría ayudado.", a: ["if you (had|'d) told me( about it| that)? i (would|'d) have helped( you)?", "i (would|'d) have helped( you)? if you (had|'d) told me( about it| that)?"], show: "If you had told me, I would have helped you.", why: "Pluscuamperfecto de subjuntivo → past perfect." },
        { src: "Te llamaré cuando llegue.", a: ["i will (call|phone|ring) you when i (arrive|get there|get home)"], show: "I'll call you when I arrive.", why: "«Cuando llegue» es subjuntivo, pero en inglés va en presente." },
        { src: "A menos que llueva, iremos andando.", a: ["unless it rains we will (walk|go on foot)", "we will (walk|go on foot) unless it rains"], show: "Unless it rains, we'll walk.", why: "unless + presente." },
        { src: "Yo en tu lugar no lo haría.", a: ["if i (were|was) you i would not do (it|that)", "i would not do (it|that) if i (were|was) you"], show: "If I were you, I wouldn't do it.", why: "«Yo en tu lugar» → If I were you." }
      ] },

    { id: "registro", type: "typed", icon: "🎩", label: "Cambia el registro", level: "C1",
      title: "De coloquial a formal",
      intro: "Reescribe la idea en registro formal a partir del comienzo dado.",
      items: [
        { src: "If you need more information, get in touch.", pre: "Should", post: ", please contact me.", a: ["you (need|require) (any )?(more|further) information"], show: "you require any further information", why: "Should + sujeto + infinitivo." },
        { src: "If we'd known about the delay, we would have told you.", pre: "Had", post: ", we would have informed you.", a: ["we known (about|of) the delay"], show: "we known about the delay", why: "Had + sujeto + participio." },
        { src: "If the company closed, 200 people would lose their jobs.", pre: "Were", post: ", 200 people would lose their jobs.", a: ["the company to close( down)?"], show: "the company to close", why: "Were + sujeto + to-infinitivo." },
        { src: "If it weren't for the funding, the project would stop.", pre: "Were", post: ", the project would stop.", a: ["it not for the funding"], show: "it not for the funding", why: "Were it not for… En negativa no se contrae." },
        { src: "If it hadn't been for your help, we would have failed.", pre: "But", post: ", we would have failed.", a: ["for your help"], show: "for your help", why: "But for + sustantivo = if it hadn't been for." }
      ] },

    { id: "opciones-c1", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "C1", exam: "C1 Advanced · Use of English Part 1",
      title: "Estructuras avanzadas",
      items: [
        { q: "___ you change your mind, the offer still stands.", o: ["Should", "Would", "Did", "Had"], c: 0, why: "Should you… = If you should…" },
        { q: "___ for the lifeguard, the boy would have drowned.", o: ["But", "Except", "Unless", "Apart"], c: 0, why: "But for = de no ser por." },
        { q: "If the government ___ to raise taxes, there would be protests.", o: ["were", "would", "should", "had"], c: 0, why: "if … were to + infinitivo." },
        { q: "If you ___ take a seat, the doctor will be with you shortly.", o: ["will", "shall", "did", "had"], c: 0, why: "if + will como petición cortés." },
        { q: "I couldn't decide ___ to accept the offer or not.", o: ["whether", "if", "unless", "in case"], c: 0, why: "Antes de to-infinitivo, whether." },
        { q: "She looked at me as if I ___ mad.", o: ["were", "would be", "have been", "will be"], c: 0, why: "as if + pasado irreal." },
        { q: "If you ___ to see Marta, tell her I've got her keys.", o: ["happen", "shall", "would", "had"], c: 0, why: "if you happen to = si por casualidad." },
        { q: "___ I known how difficult the course was, I would never have enrolled.", o: ["Had", "Should", "Were", "If"], c: 0, why: "Had I known = If I had known." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["I'll be surprised unless she wins.", "Unless I'm mistaken, that's Tom.", "Unless you book, you won't get in.", "Don't call unless it's urgent."], c: 0, why: "Con un resultado inesperado se usa if … not: I'll be surprised if she doesn't win." },
        { q: "¿Cuál NO lamenta algo del pasado?", o: ["I wish I knew.", "I wish I'd gone.", "If only I'd listened.", "I should have called."], c: 0, why: "wish + past simple habla del presente." },
        { q: "¿Cuál NO admite inversión formal sin if?", o: ["If it rains tomorrow…", "If you should see him…", "If I were to resign…", "If he had known…"], c: 0, why: "Solo se invierte con should, were y had." },
        { q: "¿Cuál es un condicional mixto?", o: ["If I'd slept better, I wouldn't be so tired.", "If I slept better, I wouldn't be so tired.", "If I'd slept better, I wouldn't have been so tired.", "If I sleep better, I won't be so tired."], c: 0, why: "Condición pasada ('d slept) y resultado presente (wouldn't be)." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "Roads not taken",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "Most of us have asked ourselves what our lives would be like {0} we had made different choices. I often wonder where I {1} be living now if I had accepted a job abroad ten years ago. {2} I known how much I would miss travelling, I might have said yes. Still, I am not someone who wishes things {3} different. As {4} as I have my friends nearby, I am happy, and {5} something unexpected happens, I have no plans to move.",
      gaps: [
        { a: ["if"], show: "if" },
        { a: ["would|might|could"], show: "would" },
        { a: ["had"], show: "Had" },
        { a: ["were"], show: "were" },
        { a: ["long"], show: "long" },
        { a: ["unless"], show: "unless" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "If I will have time, I'll help.", ok: false, fix: "If I have time, I'll help." },
        { s: "If I were you, I'd apologise.", ok: true },
        { s: "I wish I have more free time.", ok: false, fix: "I wish I had more free time." },
        { s: "Unless it rains, we'll eat outside.", ok: true },
        { s: "If she would know, she'd tell us.", ok: false, fix: "If she knew, she'd tell us." },
        { s: "Had I known, I would have called.", ok: true },
        { s: "I'll text you as soon as I'll land.", ok: false, fix: "I'll text you as soon as I land." },
        { s: "If you heat water to 100°C, it boils.", ok: true },
        { s: "I wish I didn't say that yesterday.", ok: false, fix: "I wish I hadn't said that yesterday." },
        { s: "If he'd left earlier, he'd be here now.", ok: true },
        { s: "Should you have any questions, please ask.", ok: true },
        { s: "If I would have seen her, I would have said hello.", ok: false, fix: "If I had seen her, I would have said hello." },
        { s: "Take a jumper in case it will get cold.", ok: false, fix: "Take a jumper in case it gets cold." },
        { s: "If only I could drive!", ok: true },
        { s: "Were I in your position, I'd wait.", ok: true },
        { s: "Provided that you will pay in advance, we'll hold the room.", ok: false, fix: "Provided that you pay in advance, we'll hold the room." },
        { s: "But for his help, I would have failed.", ok: true },
        { s: "I wish it would stop raining.", ok: true },
        { s: "If I knew the answer, I'll tell you.", ok: false, fix: "If I knew the answer, I'd tell you." },
        { s: "What would you do if you lost your job?", ok: true },
        { s: "She talks as if she knew everything.", ok: true },
        { s: "Unless you don't study, you'll fail.", ok: false, fix: "Unless you study, you'll fail." }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2-C1",
      title: "Conectores y su significado",
      intro: "Encuentra las parejas en el menor número de intentos.",
      pairs: [
        ["unless", "a menos que"],
        ["as long as", "siempre que"],
        ["in case", "por si"],
        ["but for", "de no ser por"],
        ["if only", "ojalá"],
        ["supposing", "suponiendo que"],
        ["otherwise", "de lo contrario"],
        ["even if", "incluso si"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "La entrevista en Londres",
      intro: "Tus frases deciden cómo acaba el día. Elige siempre la que esté bien construida.",
      nodes: [
        { text: "07:52. El despertador no ha sonado. Tienes una entrevista a las 9:00 en una startup de Shoreditch. Escribes a toda prisa a la entrevistadora:",
          o: [
            { t: "If I run, I'll be there by 9.", ok: true, fb: "Mensaje enviado. Sales corriendo con un zapato a medio atar." },
            { t: "If I will run, I'll be there by 9.", fb: "La entrevistadora levanta una ceja al leerlo. Nada de will tras if." },
            { t: "If I ran, I'll be there by 9.", fb: "Mezcla imposible: ran pide would, no will. Borras y reescribes." }
          ] },
        { text: "En el metro, un señor te ve sudar y comenta: «You look stressed». Respondes:",
          o: [
            { t: "I wish I had set two alarms.", ok: true, fb: "El señor asiente con solidaridad y te ofrece un caramelo de menta." },
            { t: "I wish I set two alarms.", fb: "El señor entiende que hablas de un hábito. Para lamentar lo de esta mañana hace falta past perfect." },
            { t: "I wish I would set two alarms.", fb: "El señor te mira raro: wish + would no sirve para uno mismo." }
          ] },
        { text: "El tren se detiene entre dos estaciones. «We apologise for the delay». Piensas:",
          o: [
            { t: "If I had taken a taxi, I would be there by now.", ok: true, fb: "Cierto, aunque también serías 40 libras más pobre. El tren arranca." },
            { t: "If I took a taxi, I would have been there by now.", fb: "El taxi era una decisión del pasado: had taken. Y «by now» es presente: would be." },
            { t: "If I would have taken a taxi, I would be there by now.", fb: "Tu profesor interior grita desde el fondo del vagón: would have no va tras if." }
          ] },
        { text: "09:10. Llegas sin aliento. El recepcionista sonríe: «Ms Carter will see you…»",
          o: [
            { t: "…provided you don't mind waiting five minutes.", ok: true, fb: "Cinco minutos para recuperar el aliento. Perfecto." },
            { t: "…unless you don't mind waiting five minutes.", fb: "Eso significaría que te recibe solo si te molesta esperar. Curiosa política de empresa." },
            { t: "…in case you don't mind waiting five minutes.", fb: "in case es «por si», no «siempre que». El recepcionista no diría eso." }
          ] },
        { text: "Ms Carter pregunta: «What would you do if a client shouted at you?»",
          o: [
            { t: "If a client shouted at me, I would stay calm and listen.", ok: true, fb: "Ms Carter anota algo y sonríe. Buena señal." },
            { t: "If a client would shout at me, I will stay calm.", fb: "Ms Carter deja el boli sobre la mesa. Tras if, pasado simple; en el resultado, would." },
            { t: "If a client shouts at me, I would stayed calm.", fb: "Tras would va el infinitivo, y los tiempos no casan. Carraspeas y lo intentas otra vez." }
          ] },
        { text: "Por la tarde escribes el correo de agradecimiento. La última frase:",
          o: [
            { t: "Should you require any further information, please do not hesitate to contact me.", ok: true, fb: "Formal e impecable. Pulsas «Send»." },
            { t: "Would you require any further information, please do not hesitate to contact me.", fb: "La inversión condicional se hace con should, were o had, no con would." },
            { t: "If you will require any further information, please do not hesitate to contact me.", fb: "Aquí will no expresa cortesía ni disposición: es simplemente un error." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Te llaman esa misma noche: el puesto es tuyo, y quieren que redactes los correos de toda la empresa." },
        { max: 2, text: "🎉 Al día siguiente recibes la oferta. Un par de tropiezos, pero supiste corregirlos." },
        { max: 99, text: "📞 «We'll be in touch». Mientras esperas la llamada, repasa la teoría y vuelve a intentarlo." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "La decisión que lo cambió todo",
      intro: "Piensa en una decisión que cambió tu vida. Escribe cuatro o cinco frases sobre qué sería distinto si hubieras elegido otra cosa.",
      checklist: [
        "He usado al menos un tercer condicional (If I had…, I would have…).",
        "He usado un condicional mixto (If I had…, I would be… now).",
        "He usado wish o if only.",
        "No hay will ni would justo después de if.",
        "Reto C1: he incluido una inversión (Had I…, Were I to…)."
      ],
      plan: [
        "Elige la decisión: un trabajo, un estudio, una mudanza, una persona.",
        "Anota qué pasó de verdad y qué habría pasado con la otra opción.",
        "Piensa en una consecuencia que dure hasta hoy (para el condicional mixto)."
      ],
      words: [60, 100],
      model: "Ten years ago I turned down a place at a university in Edinburgh. If I had accepted it, I would have studied marine biology, and I would probably be living by the sea now. I sometimes wish I had been braver. Had I known how much I would love the ocean, I might have chosen differently. Still, if I hadn't stayed, I would never have met my closest friends." },

    { id: "redacta-correo", type: "write", icon: "📧", label: "Redacción", level: "B2",
      title: "Un correo para organizar el fin de semana",
      genre: "Correo informal", words: [100, 140], minutes: 15,
      task: "Un amigo inglés viene a verte el fin de semana y te pregunta qué podéis hacer. Respóndele: propón dos planes, explica qué haréis según el tiempo que haga y dile qué debe traer.",
      plan: [
        "Saludo y una frase para reaccionar a su mensaje.",
        "Plan A y plan B, cada uno con su condición (if it rains / unless / as long as).",
        "Qué traer y por qué (in case).",
        "Cierre con una pregunta para que te conteste."
      ],
      useful: ["If the weather's good, we could…", "Unless it pours down, we'll…", "As long as you don't mind walking, …", "Bring a jacket in case it gets cold.", "Let me know what you think!"],
      checklist: [
        "He usado al menos tres conectores distintos: if, unless, as long as, provided, in case.",
        "Ningún will ni would justo después de if, unless o when.",
        "unless no va con otra negación (unless it doesn't rain ✗).",
        "Tono informal: contracciones, frases cortas, sin «Dear Sir»."
      ],
      model: "Hi Tom,\n\nGreat news that you're finally coming! I've been thinking about what we could do. If the weather's good on Saturday, we could hike up to the castle in the morning and have lunch by the river. Unless it pours down, the views are amazing. If it does rain, there's a brilliant science museum in the centre, and we can go for tapas afterwards as long as you're not too tired.\n\nBring some comfortable shoes, and pack a jacket in case it gets cold at night. It can drop to five degrees.\n\nWhat time does your train get in? I'll pick you up at the station.\n\nSee you soon,\nAlex",
      next: "reescribe el correo para un compañero de trabajo con quien tienes menos confianza." },

    { id: "redacta-articulo", type: "write", icon: "📰", label: "Redacción", level: "B2", exam: "B2 First · Writing Part 2 (artículo)",
      title: "If I could change one thing about my town",
      genre: "Artículo", words: [140, 190], minutes: 40,
      task: "Una revista en inglés para estudiantes pide artículos con este título: «If I could change one thing about my town». Explica qué cambiarías, por qué y cómo mejoraría la vida de la gente.",
      plan: [
        "Título llamativo y una primera frase que hable al lector (una pregunta o una situación).",
        "Párrafo 2: el problema tal como es hoy (presente).",
        "Párrafo 3: tu cambio y sus consecuencias (segundo condicional).",
        "Párrafo 4: un lamento o deseo (I wish / if only) y una frase final con gancho."
      ],
      useful: ["Have you ever tried to…?", "If I were in charge, the first thing I'd do is…", "Imagine a town where…", "Not only would it…, but it would also…", "I just wish the council would…"],
      checklist: [
        "Hay al menos tres segundos condicionales, y no todos empiezan por If.",
        "He usado wish o if only con el tiempo correcto (wish + past / + would).",
        "If I were (no was) en el registro más cuidado.",
        "Hay una pregunta directa al lector, con su auxiliar bien colocado.",
        "Cuatro párrafos, cada uno con una idea."
      ],
      model: "A Town for People, Not Cars\n\nHave you ever tried to cross the main avenue in my town at rush hour? If you have, you'll know why I'd ban cars from the centre.\n\nAt the moment, the old quarter is noisy, polluted and, frankly, dangerous for children and older people. Most streets are so narrow that pavements barely exist.\n\nIf I were in charge, I'd turn the whole centre into a pedestrian zone. Shops would benefit, because people who walk tend to stop and browse. The air would be cleaner, and families could finally use the squares as meeting places again. Buses and bikes would cover the gaps, and if residents needed a car, they could park on the edge of town.\n\nI just wish the council would stop seeing this as a radical idea. Dozens of European cities have done it. Imagine Saturday mornings with only footsteps and conversation. Wouldn't that be worth a short walk to the car park?",
      next: "escribe la respuesta de un vecino que no está de acuerdo, con unless y as long as." },

    { id: "redacta-propuesta", type: "write", icon: "📑", label: "Redacción", level: "C1", exam: "C1 Advanced · Writing Part 2 (propuesta)",
      title: "Una propuesta formal con inversiones",
      genre: "Propuesta", words: [220, 260], minutes: 45,
      task: "Tu departamento quiere reducir el gasto en viajes de trabajo. El director pide propuestas: qué medidas tomar, qué pasaría si no se hace nada y qué riesgos tiene cada opción.",
      plan: [
        "Título y apartados con subtítulos: Introduction, Current situation, Recommendations, Conclusion.",
        "Introducción: propósito de la propuesta en una o dos frases.",
        "Situación actual y qué ocurrirá si no se actúa (Were we to… / Should costs…).",
        "Dos recomendaciones, cada una con su condición (provided that, on condition that).",
        "Conclusión con un balance (Had we acted earlier… / But for…)."
      ],
      useful: ["The aim of this proposal is to…", "Were the current trend to continue, …", "Should the board approve this measure, …", "provided that / on condition that / as long as", "Had these measures been introduced earlier, …", "But for the rise in fuel prices, …"],
      checklist: [
        "Al menos dos inversiones distintas (Should…, Were… to, Had…).",
        "Un condicional mixto o tercero para hablar de lo que no se hizo.",
        "provided that / on condition that en vez de repetir if.",
        "Registro formal: sin contracciones, sin phrasal verbs coloquiales.",
        "Subtítulos claros y una recomendación concreta."
      ],
      model: "Reducing Business Travel Costs\n\nIntroduction\nThe aim of this proposal is to suggest ways of cutting travel expenditure without damaging client relationships.\n\nCurrent situation\nTravel currently accounts for almost a fifth of the department's budget. Were the current trend to continue, this figure would exceed 25% within two years, leaving little room for training or new equipment. Moreover, many trips involve meetings that last less than two hours.\n\nRecommendations\nFirstly, internal meetings between our offices should be held online by default. Travel would be approved only on condition that the manager justified it in writing. Should a face-to-face meeting prove essential, staff would be expected to book at least three weeks in advance.\n\nSecondly, I recommend grouping client visits by region. Provided that schedules are coordinated, one trip could replace three or four separate ones.\n\nConclusion\nHad these measures been introduced last year, the department would have saved an estimated €40,000. But for the recent increase in fares, the problem might not seem urgent; however, the longer we delay, the harder it will be to change established habits. Should the board approve this proposal, a three-month trial could begin in January.",
      next: "escribe el informe de resultados tras la prueba de tres meses, con if it hadn't been for." }
  ],

  // Recorrido de la unidad: cada etapa enlaza su teoría con su práctica.
  path: [
    { title: "Los cuatro tipos básicos", level: "B2", desc: "Cero, primero, segundo y tercero", steps: [{ ex: "descubre", pre: true }, { t: "mapa" }, { t: "trampa" }, { ex: "huecos" }, { ex: "empareja" }] },
    { title: "Condicionales mixtos", level: "B2", desc: "Cuando condición y resultado no coinciden en el tiempo", steps: [{ t: "mixtos" }, { ex: "mixtos" }, { ex: "clasifica" }] },
    { title: "wish / if only", level: "B2", desc: "Deseos, lamentos y quejas", steps: [{ t: "wish" }, { ex: "wish-mcq" }, { ex: "wish-huecos" }] },
    { title: "Otros conectores", level: "B2", desc: "unless, as long as, provided, in case", steps: [{ t: "conectores" }, { ex: "conectores" }, { ex: "redacta-correo" }] },
    { title: "Pronunciación", level: "B2", desc: "Contracciones y formas débiles", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "opciones-b2" }, { ex: "detective" }, { ex: "kwt-b2" }, { ex: "traduce" }, { ex: "redacta-articulo" }] },
    { title: "Inversión y registro formal", level: "C1", desc: "Should, Were, Had; were to; but for", steps: [{ t: "inversion" }, { t: "wereto" }, { t: "butfor" }, { ex: "registro" }, { ex: "ordena" }] },
    { title: "Matices", level: "C1", desc: "if … will, unless frente a if not, whether, otras hipótesis", steps: [{ t: "ifwill" }, { t: "unlessnot" }, { t: "hipotesis" }, { ex: "gemelas" }, { ex: "intruso" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "opciones-c1" }, { ex: "cloze" }, { ex: "escribe" }, { ex: "redacta-propuesta" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "entrevista", icon: "💼", title: "La entrevista en Londres", desc: "Una historia en seis decisiones. Tu gramática decide el final.",
      steps: [{ ex: "historia" }] },
    { id: "arrepentimientos", icon: "🕰️", title: "Arrepentimientos, S. A.", desc: "Tu primer día en una agencia que reescribe el pasado de sus clientes.",
      steps: [
        { say: "Bienvenido a <b>Arrepentimientos, S. A.</b> Nuestros clientes llegan con un «ojalá» y se van con una frase bien construida. Primero, la formación básica: cada expediente tiene una condición y un resultado que alguien ha separado." },
        { ex: "empareja" },
        { say: "Bien. Ahora el archivo: los becarios anteriores dejaron los informes llenos de errores. Encuéntralos antes de que los vea la directora." },
        { ex: "detective" },
        { say: "Llega una clienta española. Dicta sus arrepentimientos en castellano y tú los pasas al inglés." },
        { ex: "traduce" },
        { say: "Última prueba del día: la directora te cronometra. Sesenta segundos, expediente tras expediente." },
        { ex: "contrarreloj" },
        { say: "Has sobrevivido al primer día. La directora te entrega tu tarjeta: <i>Junior Regret Consultant</i>." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "opciones-c1" }, { ex: "cloze" }, { ex: "kwt-b2" }] }
});
