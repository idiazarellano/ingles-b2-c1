/* Unidad: Linkers & cohesion (B2 con extensión a C1). Orientada a la escritura.
   Fuentes del temario: Advanced Grammar in Use (3.ª ed.) unidades 87-95;
   Successful Writing Upper-Intermediate y Proficiency. Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "linkers",
  title: "Linkers & cohesion",
  subtitle: "Contraste, causa, consecuencia y cohesión para escribir bien",
  block: "Oración",
  icon: "🔗",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    although: "ɔːlˈðəʊ", though: "ðəʊ", however: "haʊˈevə", whereas: "weərˈæz", nevertheless: "ˌnevəðəˈles",
    despite: "dɪˈspaɪt", therefore: "ˈðeəfɔː", consequently: "ˈkɒnsɪkwəntli", furthermore: "ˌfɜːðəˈmɔː",
    moreover: "mɔːrˈəʊvə", thus: "ðʌs", hence: "hens", albeit: "ɔːlˈbiːɪt", whereby: "weəˈbaɪ",
    notwithstanding: "ˌnɒtwɪθˈstændɪŋ", owing: "ˈəʊɪŋ", latter: "ˈlætə"
  },

  theory: [
    { id: "contraste", level: "B2", title: "Contraste: although, despite, however", html: `
      <p>La clave no es el significado (todos expresan «aunque / sin embargo»), sino <b>qué viene detrás</b> y <b>dónde va</b>.</p>
      <table class="grid">
        <tr><th>Conector</th><th>Detrás va…</th><th>Ejemplo</th></tr>
        <tr><td><b>although / even though / though</b></td><td>Una oración (sujeto + verbo)</td><td><span class="en"><b>Although</b> it was raining, we went out.</span></td></tr>
        <tr><td><b>despite / in spite of</b></td><td>Un sustantivo, un -ing o <i>the fact that</i> + oración</td><td><span class="en"><b>Despite</b> the rain / <b>Despite</b> being tired / <b>Despite the fact that</b> it rained…</span></td></tr>
        <tr><td><b>however / nevertheless</b></td><td>Empieza una oración nueva y lleva coma</td><td><span class="en">It was raining. <b>However,</b> we went out.</span></td></tr>
        <tr><td><b>whereas / while</b></td><td>Contraste entre dos hechos paralelos</td><td><span class="en">I prefer tea, <b>whereas</b> my sister drinks only coffee.</span></td></tr>
      </table>
      <ul>
        <li>Nunca <s>despite of</s> ni <s>in spite the</s>: o <i>despite</i> a secas, o <i>in spite of</i> completo.</li>
        <li>Nunca <s>although… but</s>: en español decimos «aunque…, pero…» en la calle, en inglés sobra el <i>but</i>.</li>
        <li><i>Even though</i> es más enfático que <i>although</i>; <i>though</i> es informal y puede ir al final: <span class="en">It was cheap. It didn't work, <b>though</b>.</span></li>
      </ul>` },
    { id: "causa", level: "B2", title: "Causa y consecuencia: because of, due to, so, therefore", html: `
      <table class="grid">
        <tr><th>Idea</th><th>+ oración</th><th>+ sustantivo</th><th>Entre oraciones</th></tr>
        <tr><td>Causa</td><td><span class="en">because, as, since</span></td><td><span class="en">because of, due to, owing to</span></td><td>—</td></tr>
        <tr><td>Consecuencia</td><td><span class="en">so</span> (tras coma)</td><td>—</td><td><span class="en">Therefore, / As a result, / Consequently,</span></td></tr>
      </table>
      <ul>
        <li><s>because of it was raining</s> → <span class="en">because it was raining</span> / <span class="en">because of the rain</span>.</li>
        <li><span class="en">The delay was <b>due to</b> the strike.</span> <i>Due to</i> nació tras <i>be</i>; al principio de frase, en registro formal, se prefiere <span class="en"><b>Owing to</b> the strike, the flight was delayed.</span></li>
        <li><b>so… that</b> con adjetivo o adverbio: <span class="en">It was <b>so</b> cold <b>that</b> the lake froze.</span></li>
        <li><b>such (a)… that</b> con sustantivo: <span class="en">It was <b>such a</b> cold night <b>that</b>…</span> No <s>so a cold night</s>.</li>
      </ul>` },
    { id: "proposito", level: "B2", title: "Finalidad: to, in order to, so that", html: `
      <ul>
        <li>«Para + infinitivo» es <b>to</b>, nunca <s>for + infinitivo</s>: <span class="en">I went to the library <b>to study</b></span>, no <s>for study</s>.</li>
        <li><b>in order to / so as to</b> son más formales. La negativa: <span class="en"><b>in order not to</b> / <b>so as not to</b> wake the baby</span> (no <s>for not to</s>, no <s>to not</s> en registro formal).</li>
        <li><b>so that</b> + sujeto + <i>can / could / will / would</i>: <span class="en">I left early <b>so that</b> I <b>could</b> catch the train.</span> Úsalo cuando cambia el sujeto: <span class="en">I spoke slowly so that <b>they</b> would understand.</span></li>
        <li><b>for</b> + sustantivo o -ing para la función de un objeto: <span class="en">a knife <b>for cutting</b> bread</span>, <span class="en">We went out <b>for</b> dinner.</span></li>
      </ul>` },
    { id: "puntuacion", level: "B2", title: "La coma que el español se salta: However, I think…", html: `
      <p>En español escribimos a menudo «Sin embargo creo que…» o «…, sin embargo creo…» uniendo dos oraciones con una coma. En inglés eso es un <b>comma splice</b> y en un examen penaliza.</p>
      <table class="grid">
        <tr><th>Mal</th><th>Bien</th></tr>
        <tr><td><s>However I think it is too expensive.</s></td><td><span class="en">However, I think it is too expensive.</span></td></tr>
        <tr><td><s>It is useful, however it is expensive.</s></td><td><span class="en">It is useful. However, it is expensive.</span><br><span class="en">It is useful; however, it is expensive.</span><br><span class="en">It is useful, but it is expensive.</span></td></tr>
        <tr><td><s>Although it is useful. It is expensive.</s></td><td><span class="en">Although it is useful, it is expensive.</span></td></tr>
      </table>
      <ul>
        <li>Conectores adverbiales (<i>however, therefore, moreover, nevertheless, as a result, in addition</i>): al principio, coma detrás; entre dos oraciones, punto o punto y coma antes.</li>
        <li>Conjunciones (<i>but, so, and</i>) sí pueden unir dos oraciones con una coma.</li>
        <li>Si la subordinada va primero (<i>Although…, Because…, If…</i>), coma tras ella. Si va detrás, normalmente sin coma: <span class="en">We went out although it was raining.</span></li>
      </ul>` },
    { id: "adicion", level: "B2", title: "Adición: moreover, furthermore, besides, what is more", html: `
      <ul>
        <li><b>Moreover, / Furthermore, / In addition,</b>: formales, para ensayos e informes.</li>
        <li><b>What is more,</b>: algo enfático, neutro. <b>Besides,</b>: más informal, añade un argumento definitivo: <span class="en">I don't want to go. <b>Besides,</b> it's too late.</span></li>
        <li><b>In addition to / as well as / besides</b> + sustantivo o -ing: <span class="en"><b>In addition to</b> being cheap, it is fast.</span> (no <s>in addition to be</s>).</li>
        <li><s>Moreover</s> no sirve para empezar un argumento contrario; tampoco abuses: un ensayo de 250 palabras con <i>moreover</i> en cada párrafo suena mecánico.</li>
      </ul>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: acento de los conectores y la coma como pausa", html: `
      <p>La coma escrita tras un conector es una <b>pausa</b> breve con entonación ascendente. Muchos conectores largos tienen el acento donde un hispanohablante no lo espera.</p>
      <table class="grid">
        <tr><th>Palabra</th><th>Suena</th><th>Fíjate</th></tr>
        <tr><td><span class="en">however</span> <button class="spk" data-say="However">🔊</button></td><td>/haʊˈevə/</td><td>Acento en <i>-ev-</i>, no en <i>how</i>.</td></tr>
        <tr><td><span class="en">although</span> <button class="spk" data-say="although">🔊</button></td><td>/ɔːlˈðəʊ/</td><td>La <i>gh</i> no suena; <i>th</i> sonora como en <i>this</i>.</td></tr>
        <tr><td><span class="en">though / thus</span> <button class="spk" data-say="though. thus.">🔊</button></td><td>/ðəʊ/, /ðʌs/</td><td>No confundas con <i>thought</i> /θɔːt/ ni <i>through</i> /θruː/.</td></tr>
        <tr><td><span class="en">whereas</span> <button class="spk" data-say="whereas">🔊</button></td><td>/weərˈæz/</td><td>Acento al final.</td></tr>
        <tr><td><span class="en">nevertheless</span> <button class="spk" data-say="nevertheless">🔊</button></td><td>/ˌnevəðəˈles/</td><td>Acento principal en <i>-less</i>.</td></tr>
        <tr><td><span class="en">consequently</span> <button class="spk" data-say="consequently">🔊</button></td><td>/ˈkɒnsɪkwəntli/</td><td>Acento en la primera sílaba.</td></tr>
        <tr><td><span class="en">furthermore</span> <button class="spk" data-say="furthermore">🔊</button></td><td>/ˌfɜːðəˈmɔː/</td><td>La /ɜː/ de <i>bird</i>, sin r.</td></tr>
        <tr><td><span class="en">albeit</span> <button class="spk" data-say="albeit">🔊</button></td><td>/ɔːlˈbiːɪt/</td><td>Tres sílabas: <i>all-bee-it</i>.</td></tr>
      </table>
      <p>Escucha la pausa: <span class="en">However, I think it's too expensive.</span> <button class="spk" data-say="However, I think it's too expensive.">🔊</button> / <span class="en">It's useful. Nevertheless, it's expensive.</span> <button class="spk" data-say="It's useful. Nevertheless, it's expensive.">🔊</button></p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "referencia", level: "C1", title: "Cohesión: this, the latter, such, one, do so", html: `
      <p>Un texto C1 no repite sustantivos: los recoge con palabras de referencia.</p>
      <ul>
        <li><b>this / these + sustantivo resumen</b>: <span class="en">Prices have risen by 20%. <b>This increase</b> has hit young people hardest.</span> Mejor <i>this + sustantivo</i> que <i>this</i> solo, que puede ser ambiguo.</li>
        <li><b>the former / the latter</b> (el primero / el segundo de dos): <span class="en">Both trains and buses are cheap, but <b>the former</b> are faster.</span></li>
        <li><b>such (a) + sustantivo</b> = de ese tipo: <span class="en"><b>Such measures</b> are rarely popular.</span></li>
        <li><b>one / ones</b> para no repetir un sustantivo contable: <span class="en">The old system was slow; the new <b>one</b> is faster.</span> No <s>the new is faster</s>.</li>
        <li><b>do so / do the same</b> para no repetir un verbo: <span class="en">Many countries have banned plastic bags, and others plan to <b>do so</b>.</span></li>
        <li>El español admite «el mismo» como pronombre (<i>el informe y la revisión del mismo</i>); en inglés <s>the same</s> así no funciona: <span class="en">the report and its review</span>.</li>
      </ul>` },
    { id: "estructura", level: "B2", title: "El ensayo de examen: estructura y conectores por párrafo", html: `
      <table class="grid">
        <tr><th>Párrafo</th><th>Función</th><th>Frases útiles</th></tr>
        <tr><td>Introducción</td><td>Presenta el tema y anuncia tu postura sin dar aún los argumentos.</td><td><span class="en">It is often argued that… / Many people believe that…</span></td></tr>
        <tr><td>Cuerpo 1</td><td>Primer punto con razón y ejemplo.</td><td><span class="en">Firstly, / To begin with, / One major advantage is that…</span></td></tr>
        <tr><td>Cuerpo 2</td><td>Segundo punto o contraargumento.</td><td><span class="en">Furthermore, / On the other hand, / Admittedly, … However, …</span></td></tr>
        <tr><td>Conclusión</td><td>Resume y responde a la pregunta.</td><td><span class="en">In conclusion, / All things considered, / On balance,</span></td></tr>
      </table>
      <ul>
        <li>B2 First Writing Part 1: ensayo de 140-190 palabras con dos ideas dadas y una tercera propia.</li>
        <li>C1 Advanced Writing Part 1: ensayo de 220-260 palabras; eliges dos de tres puntos y dices cuál es más importante y por qué.</li>
        <li>Evita <s>In conclusion, I think that…</s> repetido de la introducción palabra por palabra, y <s>Nowadays</s> como única forma de empezar.</li>
      </ul>` },
    { id: "formal-c1", level: "C1", title: "Conectores formales C1: hence, thus, albeit, given that", html: `
      <ul>
        <li><b>thus / hence</b> = por tanto. <i>Hence</i> puede ir sin verbo: <span class="en">The roads were icy, <b>hence</b> the delay.</span> <i>Thus</i> también = «de este modo»: <span class="en">The firm cut costs, <b>thus</b> avoiding closure.</span></li>
        <li><b>albeit</b> + adjetivo, adverbio o sintagma (no oración): <span class="en">a significant, <b>albeit</b> slow, improvement</span>.</li>
        <li><b>notwithstanding</b> = despite, muy formal; puede ir detrás del sustantivo: <span class="en">These difficulties <b>notwithstanding</b>, the project succeeded.</span></li>
        <li><b>in view of / given</b> + sustantivo; <b>given that</b> + oración = teniendo en cuenta que: <span class="en"><b>Given that</b> budgets are limited, we must prioritise.</span></li>
        <li><b>provided (that) / providing</b> = siempre que: <span class="en">You can borrow it <b>provided</b> you return it by Friday.</span> Presente, no futuro, detrás.</li>
        <li><b>whereby</b> = por el cual, mediante el cual: <span class="en">a system <b>whereby</b> employees can work from home</span>.</li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["Although it was late, we kept working.", "Even though she was tired, she finished the essay."],
          q: "¿Qué viene detrás de although y even though?",
          o: ["Una oración completa (sujeto + verbo)", "Solo un sustantivo", "Un infinitivo"], c: 0,
          why: "although y even though son conjunciones: van con sujeto y verbo." },
        { ex: ["Despite the late hour, we kept working.", "In spite of being tired, she finished the essay."],
          q: "¿Y detrás de despite e in spite of?",
          o: ["Un sustantivo o un -ing", "Sujeto + verbo", "of + sujeto + verbo"], c: 0,
          why: "Son preposiciones: sustantivo, -ing o the fact that + oración." },
        { ex: ["It was late. However, we kept working.", "The plan is risky; however, it is our only option."],
          q: "¿Qué tienen en común las frases con however?",
          o: ["However empieza oración (tras punto o punto y coma) y lleva coma detrás", "However une dos oraciones con una coma", "However va siempre al final"], c: 0,
          why: "However es un adverbio, no una conjunción: no puede unir dos oraciones con una simple coma." }
      ] },

    { id: "contraste-mcq", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "although, despite, however, whereas",
      items: [
        { q: "___ the bad weather, the concert went ahead.", o: ["Despite", "Although", "However", "Despite of"], c: 0, why: "Sustantivo detrás: despite." },
        { q: "___ she had studied hard, she failed the exam.", o: ["Although", "Despite", "In spite of", "However"], c: 0, why: "Oración detrás: although." },
        { q: "The flat is small. ___, it is very bright.", o: ["However", "Although", "Despite", "Whereas"], c: 0, why: "Empieza oración con coma: however." },
        { q: "My brother loves football, ___ I can't stand it.", o: ["whereas", "despite", "however", "in spite of"], c: 0, why: "Contraste entre dos hechos paralelos: whereas." },
        { q: "In spite of ___ the best candidate, she didn't get the job.", o: ["being", "she was", "be", "to be"], c: 0, why: "Preposición + -ing." },
        { q: "___ the fact that it was expensive, we bought it.", o: ["Despite", "Although", "However", "Even though"], c: 0, why: "Despite the fact that + oración." },
        { q: "It's a great phone. The battery doesn't last long, ___.", o: ["though", "although", "despite", "whereas"], c: 0, why: "Solo though puede ir al final de la frase." },
        { q: "The results were poor. ___, the team remained optimistic.", o: ["Nevertheless", "Although", "Despite", "Whereas"], c: 0, why: "Nevertheless funciona como however." }
      ] },

    { id: "despite-typed", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Despite, in spite of, although",
      intro: "Escribe la palabra o palabras que faltan.",
      items: [
        { pre: "", hint: "aunque", post: "the train was late, we arrived on time.", a: ["although", "even though", "though"], show: "Although", why: "Oración detrás: although / even though." },
        { pre: "In spite", hint: "", post: "the noise, I managed to sleep.", a: ["of"], show: "of", why: "In spite of, siempre con of." },
        { pre: "Despite", hint: "feel", post: "ill, he went to work.", a: ["feeling"], show: "feeling", why: "Despite + -ing." },
        { pre: "Despite the fact", hint: "", post: "it was raining, we had a picnic.", a: ["that"], show: "that", why: "the fact that + oración." },
        { pre: "", hint: "a pesar de", post: "its high price, the course was full.", a: ["despite", "in spite of", "notwithstanding"], show: "Despite", why: "Sustantivo detrás: despite / in spite of." }
      ] },

    { id: "causa-mcq", type: "mcq", icon: "⚖️", label: "Elige", level: "B2",
      title: "Causa y consecuencia",
      items: [
        { q: "The match was cancelled ___ the storm.", o: ["because of", "because", "so", "therefore"], c: 0, why: "Sustantivo detrás: because of." },
        { q: "The match was cancelled ___ it was raining heavily.", o: ["because", "because of", "due to", "owing to"], c: 0, why: "Oración detrás: because." },
        { q: "The delay was ___ a technical fault.", o: ["due to", "because", "so", "as a result"], c: 0, why: "be due to + sustantivo." },
        { q: "Sales fell sharply. ___, several shops closed.", o: ["As a result", "Because", "Due to", "So that"], c: 0, why: "Conector entre oraciones con coma." },
        { q: "It was ___ difficult exam that nobody finished it.", o: ["such a", "so a", "so", "such"], c: 0, why: "such a + adjetivo + sustantivo." },
        { q: "The exam was ___ difficult that nobody finished it.", o: ["so", "such", "such a", "too"], c: 0, why: "so + adjetivo solo." },
        { q: "I was tired, ___ I went to bed early.", o: ["so", "therefore", "because", "due to"], c: 0, why: "so une dos oraciones tras coma; therefore necesitaría punto o punto y coma." },
        { q: "___ to the strike, all flights have been cancelled.", o: ["Owing", "Because", "As", "Since"], c: 0, why: "Owing to + sustantivo; formal y correcto al inicio." }
      ] },

    { id: "proposito-typed", type: "typed", icon: "🎯", label: "Completa", level: "B2",
      title: "Para: to, in order to, so that",
      intro: "Escribe lo que falta. No uses for + infinitivo.",
      items: [
        { pre: "I went to the library", hint: "para estudiar", post: "for my exam.", a: ["(in order |so as )?to study"], show: "to study", why: "Para + infinitivo = to. Nunca for study." },
        { pre: "She left early", hint: "para no perder", post: "the last bus.", a: ["(in order|so as) not to miss", "so that she would not miss", "so that she did not miss", "so she would not miss"], show: "so as not to miss", why: "Negativa formal: so as not to / in order not to." },
        { pre: "I'll write it down", hint: "para que no lo olvides", post: ".", a: ["so (that )?you (do not|will not|would not) forget( it)?", "so (that )?you (can not|can't) forget( it)?"], show: "so that you don't forget", why: "Cambia el sujeto: so that + oración." },
        { pre: "We spoke quietly", hint: "para que el bebé no se despertara", post: ".", a: ["so (that )?the baby (would not|did not|could not) wake( up)?", "so as not to wake( up)? the baby", "in order not to wake( up)? the baby"], show: "so that the baby wouldn't wake up", why: "so that + would/could en pasado." },
        { pre: "He saved money", hint: "para comprar", post: "a car.", a: ["(in order |so as )?to buy"], show: "to buy", why: "to + infinitivo." }
      ] },

    { id: "adicion-match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada conector con su función",
      intro: "Toca un conector de la izquierda y luego su función.",
      pairs: [
        ["moreover", "addition"], ["nevertheless", "contrast"], ["consequently", "result"], ["owing to", "cause"], ["so as to", "purpose"], ["in conclusion", "summary"]
      ] },

    { id: "puntuacion-mcq", type: "mcq", icon: "✒️", label: "Puntuación", level: "B2",
      title: "¿Cuál está bien puntuada?",
      intro: "Fíjate en comas, puntos y punto y coma.",
      items: [
        { q: "Elige la versión correcta.", o: ["However, I think it is too expensive.", "However I think it is too expensive.", "However I think, it is too expensive."], c: 0, why: "Coma tras however al inicio." },
        { q: "Elige la versión correcta.", o: ["It is useful; however, it is expensive.", "It is useful, however it is expensive.", "It is useful, however, it is expensive."], c: 0, why: "Entre dos oraciones, however necesita punto o punto y coma delante." },
        { q: "Elige la versión correcta.", o: ["Although it was late, we stayed.", "Although it was late. We stayed.", "Although, it was late, we stayed."], c: 0, why: "Subordinada + coma + principal; la subordinada no puede ir sola." },
        { q: "Elige la versión correcta.", o: ["It was late, so we left.", "It was late, therefore we left.", "It was late therefore, we left."], c: 0, why: "so es conjunción: puede ir tras coma. therefore no." },
        { q: "Elige la versión correcta.", o: ["Prices rose. As a result, demand fell.", "Prices rose, as a result demand fell.", "Prices rose as a result, demand fell."], c: 0, why: "As a result empieza oración y lleva coma." },
        { q: "Elige la versión correcta.", o: ["We went out although it was raining.", "We went out, although, it was raining.", "We went out. Although it was raining."], c: 0, why: "Subordinada detrás: normalmente sin coma, y nunca sola." }
      ] },

    { id: "comas-error", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra mal puntuada o sobrante",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "However the results were disappointing.", wrong: [0], fix: "However, the results were disappointing.", why: "However al inicio lleva coma." },
        { s: "She is very talented, however she lacks experience.", wrong: [4], fix: "She is very talented; however, she lacks experience.", why: "Comma splice: however no une oraciones." },
        { s: "Although it was late, but we kept working.", wrong: [4], fix: "Although it was late, we kept working.", why: "Although y but no van juntos." },
        { s: "Despite of the rain, we went out.", wrong: [1], fix: "Despite the rain, we went out.", why: "Despite nunca lleva of." },
        { s: "We cancelled the trip because of it was raining.", wrong: [5], fix: "We cancelled the trip because it was raining.", why: "Oración detrás: because, sin of." },
        { s: "I went to the library for study.", wrong: [5], fix: "I went to the library to study.", why: "Para + infinitivo = to." }
      ] },

    { id: "del-espanol", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "Traduce sin calcar",
      intro: "Traduce al inglés. Cuidado con «a pesar de», «debido a» y «para».",
      items: [
        { src: "A pesar de la lluvia, fuimos a la playa.", a: ["(despite|in spite of) the rain we went to the beach", "we went to the beach (despite|in spite of) the rain"], show: "Despite the rain, we went to the beach.", why: "Despite sin of; in spite of con of." },
        { src: "Aunque estaba cansado, terminé el informe.", a: ["(although|even though|though) i was tired i finished the report", "i finished the report (although|even though|though) i was tired"], show: "Although I was tired, I finished the report.", why: "Sin but en la segunda parte." },
        { src: "El vuelo se retrasó debido a la niebla.", a: ["the flight was delayed (due to|because of|owing to) (the )?fog"], show: "The flight was delayed due to the fog.", why: "due to + sustantivo." },
        { src: "Fui a Londres para mejorar mi inglés.", a: ["i went to london (in order |so as )?to improve my english"], show: "I went to London to improve my English.", why: "Nunca for improve." },
        { src: "Sin embargo, creo que es demasiado caro.", a: ["(however|nevertheless|even so) i (think|believe) (that )?(it is|it 's) too expensive"], show: "However, I think it's too expensive.", why: "Escribe la coma tras however (el corrector no la comprueba, pero el examinador sí)." },
        { src: "Hacía tanto frío que no salimos.", a: ["it was so cold (that )?we (did not|did n't) go out", "it was so cold (that )?we stayed (in|at home|inside)"], show: "It was so cold that we didn't go out.", why: "so + adjetivo + that." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "Although it was cheap, it worked well.", o: ["Although it was cheap, it worked well.", "Though it was cheap, it worked well.", "All though it was cheap, it worked well."], c: 0, why: "although: dos sílabas, acento en la segunda." },
        { say: "However, I disagree.", o: ["However, I disagree.", "How ever I disagree.", "Whoever, I disagree."], c: 0, why: "Acento en -ev- y pausa tras la coma." },
        { say: "Thus, the plan failed.", o: ["Thus, the plan failed.", "Thought the plan failed.", "Does the plan fail?"], c: 0, why: "thus /ðʌs/: th sonora." },
        { say: "I prefer tea, whereas she prefers coffee.", o: ["I prefer tea, whereas she prefers coffee.", "I prefer tea, where she prefers coffee.", "I prefer tea, where is she? Prefers coffee."], c: 0, why: "whereas: acento al final, /weərˈæz/." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "Nevertheless, the results were encouraging.", a: ["nevertheless the results were encouraging"], show: "Nevertheless, the results were encouraging.", why: "Acento en -less." },
        { say: "Consequently, prices have risen.", a: ["consequently prices have risen"], show: "Consequently, prices have risen.", why: "Acento en con-." },
        { say: "Furthermore, it's cheaper.", a: ["furthermore it (is|'s) cheaper"], show: "Furthermore, it's cheaper.", why: "/ɜː/ larga, sin r." },
        { say: "Even though it was late, we stayed.", a: ["even though it was late we stayed"], show: "Even though it was late, we stayed.", why: "though /ðəʊ/." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "Although it rained, we enjoyed the trip.", key: "SPITE", pre: "In", post: "rain, we enjoyed the trip.", a: ["spite of the"], show: "spite of the", why: "although + oración → in spite of + sustantivo." },
        { src: "She was ill, but she went to work.", key: "DESPITE", pre: "She went to work", post: "ill.", a: ["despite (being|feeling)", "despite the fact (that )?she was"], show: "despite being", why: "despite + -ing." },
        { src: "The road was closed because of the snow.", key: "DUE", pre: "The closure of the road", post: "the snow.", a: ["was due to"], show: "was due to", why: "be due to + sustantivo." },
        { src: "It was such a boring film that I fell asleep.", key: "SO", pre: "The film", post: "that I fell asleep.", a: ["was so boring"], show: "was so boring", why: "such a + adj + noun → so + adj." },
        { src: "I got up early because I wanted to catch the first train.", key: "ORDER", pre: "I got up early", post: "the first train.", a: ["in order to catch"], show: "in order to catch", why: "Finalidad: in order to." },
        { src: "He left quietly because he didn't want to wake anyone.", key: "AS", pre: "He left quietly so", post: "anyone.", a: ["as not to wake( up)?"], show: "as not to wake", why: "so as not to + infinitivo." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿En cuál la finalidad es que OTRA persona pueda hacer algo?", o: ["I printed it to read it later.", "I printed it so that you could read it later."], c: 1, why: "Cambio de sujeto: so that." },
        { q: "¿Cuál expresa un contraste entre dos hechos, no una concesión?", o: ["Although she likes jazz, she went to the rock concert.", "She likes jazz, whereas her husband prefers rock."], c: 1, why: "whereas compara dos hechos paralelos." },
        { q: "¿Cuál indica que el retraso se debió a la nieve?", o: ["The train was late, so it snowed.", "The train was late because it snowed."], c: 1, why: "so introduce la consecuencia, no la causa." },
        { q: "¿Cuál es correcta y formal?", o: ["The weather was bad; hence the cancellation.", "The weather was bad; hence cancelled."], c: 0, why: "hence + sustantivo sin verbo." },
        { q: "¿Cuál significa «siempre que lo devuelvas»?", o: ["You can borrow it provided you return it.", "You can borrow it unless you return it."], c: 0, why: "provided = con la condición de que." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["Despite being tired, she finished the essay.", "She finished the essay despite being tired."], why: "Despite + -ing." },
        { a: ["It was such a cold night that the lake froze."], why: "such a + adjetivo + sustantivo + that." },
        { a: ["I left early so that I could catch the train."], why: "so that + sujeto + could." },
        { a: ["The plan is risky; however, it is our only option."], why: "Punto y coma + however + coma." },
        { a: ["Given that budgets are limited, we must prioritise."], why: "Given that + oración, coma, principal." }
      ] },

    { id: "referencia-mcq", type: "mcq", icon: "🧵", label: "Elige", level: "C1",
      title: "Cohesión: evita repetir",
      items: [
        { q: "Both cars and bikes are popular in the city, but ___ cause far more pollution.", o: ["the former", "the latter", "the same", "such"], c: 0, why: "the former = el primero (cars)." },
        { q: "The old printer was noisy; the new ___ is almost silent.", o: ["one", "ones", "—", "same"], c: 0, why: "one sustituye a un contable singular." },
        { q: "Many cities have banned diesel cars, and others are planning to ___.", o: ["do so", "make it", "do it so", "the same"], c: 0, why: "do so evita repetir el verbo." },
        { q: "Unemployment rose by 5%. ___ has worried the government.", o: ["This increase", "The same", "It increase", "Such increase"], c: 0, why: "this + sustantivo resumen." },
        { q: "Some politicians propose higher taxes on sugar. ___ measures are rarely popular.", o: ["Such", "So", "These such", "Same"], c: 0, why: "such + sustantivo plural = de ese tipo." },
        { q: "We received the report and a summary ___.", o: ["of it", "of the same", "of same", "of the latter one"], c: 0, why: "En inglés no se usa the same como «el mismo» pronominal." }
      ] },

    { id: "referencia-typed", type: "typed", icon: "✏️", label: "Completa", level: "C1",
      title: "Sustituye sin repetir",
      intro: "Escribe una o dos palabras que eviten la repetición.",
      items: [
        { pre: "I like both Paris and Rome, but I prefer", hint: "Rome", post: "because of its food.", a: ["the latter"], show: "the latter", why: "the latter = el segundo de dos." },
        { pre: "These shoes are too small. Have you got any bigger", hint: "", post: "?", a: ["ones"], show: "ones", why: "ones: contable plural." },
        { pre: "The minister promised to resign, but he never did", hint: "", post: ".", a: ["so"], show: "so", why: "did so = lo hizo." },
        { pre: "Fees have doubled since 2020.", hint: "este aumento", post: "has put many students off.", a: ["this (increase|rise)"], show: "This increase", why: "this + sustantivo resumen." }
      ] },

    { id: "formal-c1", type: "mcq", icon: "🎓", label: "Elige", level: "C1",
      title: "hence, thus, albeit, given that",
      items: [
        { q: "The roads were icy, ___ the delay.", o: ["hence", "thus", "therefore", "so"], c: 0, why: "hence + sustantivo, sin verbo." },
        { q: "There has been an improvement, ___ a modest one.", o: ["albeit", "although", "despite", "whereas"], c: 0, why: "albeit + sintagma sin verbo." },
        { q: "___ that we have little time, let's focus on the key points.", o: ["Given", "Provided", "Owing", "Despite"], c: 0, why: "Given that = teniendo en cuenta que." },
        { q: "You may use the lab ___ you follow the safety rules.", o: ["provided", "given", "albeit", "whereby"], c: 0, why: "provided = siempre que." },
        { q: "They introduced a scheme ___ staff can buy shares at a discount.", o: ["whereby", "whereas", "hence", "thus"], c: 0, why: "whereby = mediante el cual." },
        { q: "These problems ___, the launch was a success.", o: ["notwithstanding", "despite", "however", "although"], c: 0, why: "notwithstanding puede ir tras el sustantivo." },
        { q: "___ the evidence, the court dismissed the case.", o: ["In view of", "Given that", "Provided", "Whereby"], c: 0, why: "In view of + sustantivo." },
        { q: "The company cut costs, ___ avoiding bankruptcy.", o: ["thus", "hence", "whereas", "albeit"], c: 0, why: "thus + -ing = de este modo." }
      ] },

    { id: "kwt-c1", type: "typed", icon: "🔑", label: "Transformación", level: "C1", exam: "C1 Advanced · Use of English Part 4",
      title: "Conectores en transformación",
      intro: "Completa con entre tres y seis palabras, incluida la palabra clave.",
      items: [
        { src: "Although he had little experience, he got the job.", key: "LACK", pre: "Despite", post: "experience, he got the job.", a: ["his (lack|relative lack) of", "(a|the) lack of"], show: "his lack of", why: "although + oración → despite + sustantivo." },
        { src: "You can come as long as you bring something to eat.", key: "PROVIDED", pre: "You can come", post: "something to eat.", a: ["provided (that )?you bring"], show: "provided you bring", why: "as long as = provided." },
        { src: "The project was a success, but it was expensive.", key: "ALBEIT", pre: "The project was a success,", post: "one.", a: ["albeit (an|a very|a rather|a highly) expensive"], show: "albeit an expensive", why: "albeit + sintagma." },
        { src: "Because the budget is limited, we must choose carefully.", key: "GIVEN", pre: "", post: "limited, we must choose carefully.", a: ["given that the budget is", "given the budget is"], show: "Given that the budget is", why: "Given that + oración." },
        { src: "She didn't mention the problem because she didn't want to upset him.", key: "AVOID", pre: "She didn't mention the problem", post: "him.", a: ["(in order|so as) to avoid upsetting", "to avoid upsetting"], show: "so as to avoid upsetting", why: "Finalidad + avoid + -ing." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["Despite of the cost, it was worth it.", "Despite the cost, it was worth it.", "In spite of the cost, it was worth it.", "Although it was expensive, it was worth it."], c: 0, why: "despite of no existe." },
        { q: "¿Cuál NO va seguida de una oración (sujeto + verbo)?", o: ["because of", "because", "although", "whereas"], c: 0, why: "because of + sustantivo." },
        { q: "¿Cuál NO puede unir dos oraciones con solo una coma?", o: ["however", "but", "so", "and"], c: 0, why: "however es adverbio: necesita punto o punto y coma." },
        { q: "¿Cuál NO expresa finalidad?", o: ["owing to", "so as to", "in order to", "so that"], c: 0, why: "owing to expresa causa." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "Working from home",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "Many companies now allow staff to work from home. {0} some managers were sceptical at first, most now agree that productivity has not fallen. In {1} of the initial problems, employees quickly adapted. {2} is more, they save time and money on commuting. {3}, remote work is not suitable for everyone. Some people need an office {4} as to separate work from home life, and many miss their colleagues. {5} a result, a growing number of firms are adopting a hybrid model.",
      gaps: [
        { a: ["although|though|while|whilst"], show: "Although" },
        { a: ["spite"], show: "spite" },
        { a: ["what"], show: "What" },
        { a: ["however|nevertheless|nonetheless|still"], show: "However" },
        { a: ["so"], show: "so" },
        { a: ["as"], show: "As" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "Despite of the rain, we went out.", ok: false, fix: "Despite the rain, we went out." },
        { s: "In spite of the rain, we went out.", ok: true },
        { s: "Although it was late, but we stayed.", ok: false, fix: "Although it was late, we stayed." },
        { s: "However, I disagree.", ok: true },
        { s: "It is cheap, however it is slow.", ok: false, fix: "It is cheap; however, it is slow." },
        { s: "I went there for see my friend.", ok: false, fix: "I went there to see my friend." },
        { s: "It was such a good film that I saw it twice.", ok: true },
        { s: "It was so a good film.", ok: false, fix: "It was such a good film." },
        { s: "We stayed in because of the storm.", ok: true },
        { s: "We stayed in because of it was stormy.", ok: false, fix: "We stayed in because it was stormy." },
        { s: "Despite being tired, she kept going.", ok: true },
        { s: "Despite she was tired, she kept going.", ok: false, fix: "Although she was tired, she kept going." },
        { s: "The roads were icy, hence the delay.", ok: true },
        { s: "It was a good, albeit short, meeting.", ok: true },
        { s: "Moreover, it is cheap. Moreover, it is fast. Moreover, it is light.", ok: false, fix: "It is cheap. Moreover, it is fast, and it is also light." },
        { s: "The old one was better than the new.", ok: false, fix: "The old one was better than the new one." },
        { s: "I left early so that I could catch the train.", ok: true },
        { s: "She speaks slowly in order to not confuse them.", ok: false, fix: "She speaks slowly in order not to confuse them." }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Informal y formal",
      intro: "Encuentra las parejas: cada conector cotidiano con su equivalente formal.",
      pairs: [
        ["but", "however"], ["so", "therefore"], ["also", "furthermore"], ["because of", "owing to"],
        ["even so", "nevertheless"], ["as long as", "provided that"], ["to", "in order to"], ["despite", "notwithstanding"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "El ensayo de la noche anterior",
      intro: "Un compañero te pide que revises su ensayo para el examen de mañana. Elige siempre la mejor corrección.",
      nodes: [
        { text: "La primera frase dice: «Nowadays technology is very important, however it has disadvantages.» Propones:",
          o: [
            { t: "Technology plays a key role in our lives. However, it also has drawbacks.", ok: true, fb: "Tu compañero asiente: «Two sentences, much clearer.»" },
            { t: "Nowadays technology is very important, however, it has disadvantages.", fb: "Sigue siendo un comma splice: however no une oraciones." },
            { t: "Although technology is very important, but it has disadvantages.", fb: "although… but: uno sobra." }
          ] },
        { text: "Segundo párrafo: «People use phones for communicate.» Corriges:",
          o: [
            { t: "People use phones to communicate.", ok: true, fb: "Para + infinitivo = to." },
            { t: "People use phones for communicate with others.", fb: "for + infinitivo no existe." },
            { t: "People use phones for to communicate.", fb: "for to es un calco antiguo; hoy, solo to." }
          ] },
        { text: "Luego: «Despite of the advantages, many people feel isolated.»",
          o: [
            { t: "Despite the advantages, many people feel isolated.", ok: true, fb: "Despite sin of." },
            { t: "Despite the advantages are many, people feel isolated.", fb: "Despite no admite oración: the fact that…" },
            { t: "In spite the advantages, many people feel isolated.", fb: "in spite of, completo." }
          ] },
        { text: "Repite «social networks» cuatro veces en dos frases. Sugieres:",
          o: [
            { t: "Social networks connect people. Such platforms, however, can also be addictive.", ok: true, fb: "such + sustantivo y el texto respira." },
            { t: "Social networks connect people. The same can also be addictive.", fb: "the same como pronombre es un calco del español." },
            { t: "Social networks connect people. They social networks can be addictive.", fb: "Sobra social networks tras they." }
          ] },
        { text: "La conclusión: «In conclusion, I think that technology is good and bad.» Propones:",
          o: [
            { t: "On balance, although technology has its drawbacks, its benefits clearly outweigh them.", ok: true, fb: "Postura clara y concesión bien construida." },
            { t: "In conclusion, technology is good, nevertheless is bad.", fb: "Falta sujeto y nevertheless no une oraciones con coma." },
            { t: "To conclude, technology is good. Moreover, it is bad.", fb: "Moreover añade, no contrasta." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Tu compañero saca la nota más alta del grupo en Writing y te invita a cenar." },
        { max: 2, text: "🎉 El ensayo mejora mucho. Quedan un par de detalles, pero aprobará." },
        { max: 99, text: "📚 Demasiados conectores mal puestos. Repasad juntos la teoría antes del examen." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Un párrafo con argumentos enlazados",
      intro: "Escribe un párrafo de cinco o seis frases sobre las ventajas y desventajas de vivir en una gran ciudad.",
      checklist: [
        "He usado although o even though con una oración, y despite o in spite of con un sustantivo o -ing.",
        "However y therefore empiezan oración y llevan coma; ningún comma splice.",
        "He expresado finalidad con to, in order to o so that, nunca for + infinitivo.",
        "He evitado repetir sustantivos con this + sustantivo, such, one o the latter.",
        "Reto C1: he incluido albeit, given that o hence."
      ],
      plan: [
        "Frase temática: la postura general.",
        "Dos ventajas enlazadas con furthermore o what is more.",
        "Un contraste con however o nevertheless.",
        "Cierre con consecuencia: as a result, therefore o hence."
      ],
      words: [80, 120],
      model: "Living in a big city has clear advantages. Public transport is usually excellent, so many residents do not need a car. Furthermore, there is a wide range of jobs and cultural activities. However, these benefits come at a price. Rents are high, and many young people share flats in order to afford them. Despite earning decent salaries, they struggle to save. Given that housing is unlikely to become cheaper, more and more people are moving to smaller towns, albeit reluctantly." },

    { id: "ensayo-b2", type: "write", icon: "📝", label: "Redacción", level: "B2", exam: "B2 First · Writing Part 1 (ensayo)",
      title: "¿Deberían los estudiantes trabajar mientras estudian?",
      genre: "Ensayo", words: [140, 190], minutes: 40,
      task: "Tu profesor te pide un ensayo: «Is it a good idea for students to have a part-time job?» Notes: 1. money, 2. time for studying, 3. tu propia idea.",
      plan: [
        "Introducción: presenta el tema sin dar todavía los argumentos.",
        "Párrafo 1: dinero (To begin with, / One advantage is that…).",
        "Párrafo 2: tiempo para estudiar, con contraste (However, / On the other hand,).",
        "Párrafo 3: tu idea (Furthermore, / What is more,).",
        "Conclusión con postura clara (On balance, / In conclusion,)."
      ],
      useful: ["It is often argued that…", "To begin with,", "On the other hand,", "What is more,", "As a result,", "On balance, I believe that…"],
      checklist: [
        "Cada párrafo tiene una idea principal y un conector al inicio con coma.",
        "although / despite bien construidos; sin despite of ni although… but.",
        "Ningún comma splice con however o therefore.",
        "He tratado las dos notas y añadido una idea propia.",
        "Conclusión con postura clara, sin copiar la introducción."
      ],
      model: "Many students nowadays combine their studies with a part-time job. While this can be beneficial, it also has some drawbacks.\n\nTo begin with, a job gives students their own income. As a result, they depend less on their parents and learn to manage money, which is a valuable skill for adult life.\n\nOn the other hand, working several hours a week leaves less time for studying. Students who work late may arrive at lectures tired, and their grades may suffer as a consequence.\n\nWhat is more, a part-time job offers work experience. Even a job in a café teaches responsibility and teamwork, and employers often value such experience when they look at a CV.\n\nOn balance, I believe that a part-time job is a good idea, provided that it does not take up more than ten or fifteen hours a week. In this way, students can enjoy the benefits without risking their studies.",
      next: "reescribe la conclusión defendiendo la postura contraria." },

    { id: "ensayo-c1", type: "write", icon: "🖋️", label: "Redacción", level: "C1", exam: "C1 Advanced · Writing Part 1 (ensayo)",
      title: "Cómo reducir el tráfico en las ciudades",
      genre: "Ensayo", words: [220, 260], minutes: 45,
      task: "Tras un debate en clase, escribe un ensayo sobre dos de estas medidas para reducir el tráfico urbano: peajes de entrada, mejor transporte público, carriles bici. Explica cuál sería más eficaz y por qué.",
      plan: [
        "Introducción: el problema y qué vas a comparar.",
        "Medida 1 con ventajas y una limitación (albeit, nevertheless).",
        "Medida 2 con ventajas y comparación (whereas, the latter).",
        "Conclusión: cuál es más eficaz y por qué (given that, hence)."
      ],
      useful: ["Traffic congestion has become a pressing issue in…", "One possible solution would be…", "Admittedly, …; nevertheless, …", "whereas the latter…", "Given that…, it seems clear that…", "This would, in turn, …"],
      checklist: [
        "He elegido dos medidas y dicho claramente cuál es más eficaz.",
        "He usado al menos dos conectores C1 (albeit, given that, hence, thus, notwithstanding).",
        "Cohesión: this + sustantivo, the former / the latter, such, do so.",
        "Puntuación de conectores impecable.",
        "Registro formal: sin contracciones ni phrasal verbs coloquiales."
      ],
      model: "Traffic congestion has become a pressing issue in most large cities, affecting both air quality and residents' wellbeing. This essay considers two possible solutions: congestion charges and improved public transport.\n\nA congestion charge requires drivers to pay a fee in order to enter the city centre. Such schemes have proved effective in cities like London and Stockholm, where traffic fell significantly, albeit not as much as initially predicted. Nevertheless, critics argue that this measure penalises those on lower incomes, who may have no alternative to driving.\n\nImproving public transport, by contrast, offers people a genuine alternative. Frequent, affordable buses and trains encourage drivers to leave their cars at home, whereas a charge merely discourages them from using them. The latter approach is, admittedly, far more expensive, as it requires considerable investment in infrastructure.\n\nGiven that a charge without alternatives is both unfair and unpopular, I believe that investment in public transport would be the more effective measure in the long run. Ideally, the revenue from a modest charge could be used to fund such improvements, thus combining the strengths of both approaches. Only by doing so can cities reduce traffic without leaving anyone behind.",
      next: "reescribe el segundo párrafo eliminando toda repetición de «congestion charge» con recursos de referencia." }
  ],

  // Recorrido de la unidad: cada etapa enlaza su teoría con su práctica.
  path: [
    { title: "Contraste", level: "B2", desc: "although, despite, however, whereas", steps: [{ ex: "descubre", pre: true }, { t: "contraste" }, { ex: "contraste-mcq" }, { ex: "despite-typed" }] },
    { title: "Causa y consecuencia", level: "B2", desc: "because of, due to, so… that, such… that", steps: [{ t: "causa" }, { ex: "causa-mcq" }] },
    { title: "Finalidad y adición", level: "B2", desc: "to, so that, moreover, what is more", steps: [{ t: "proposito" }, { ex: "proposito-typed" }, { t: "adicion" }, { ex: "adicion-match" }] },
    { title: "Puntuación de conectores", level: "B2", desc: "However, I think…; adiós al comma splice", steps: [{ t: "puntuacion" }, { ex: "puntuacion-mcq" }, { ex: "comas-error" }] },
    { title: "Pronunciación", level: "B2", desc: "Acento de los conectores y la pausa de la coma", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Traducción, transformación y ensayo", steps: [{ ex: "del-espanol" }, { ex: "kwt-b2" }, { ex: "gemelas" }, { t: "estructura" }, { ex: "ensayo-b2" }] },
    { title: "Cohesión y referencia", level: "C1", desc: "this, the latter, such, one, do so", steps: [{ t: "referencia" }, { ex: "referencia-mcq" }, { ex: "referencia-typed" }] },
    { title: "Conectores formales", level: "C1", desc: "hence, thus, albeit, given that, whereby", steps: [{ t: "formal-c1" }, { ex: "formal-c1" }, { ex: "kwt-c1" }, { ex: "ordena" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }, { ex: "ensayo-c1" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "revisor", icon: "📝", title: "El ensayo de la noche anterior", desc: "Cinco correcciones para salvar el ensayo de un compañero.",
      steps: [{ ex: "historia" }] },
    { id: "editor", icon: "🖊️", title: "Editor de informes", desc: "Una consultora te contrata para pulir los informes de un becario que escribe como habla.",
      steps: [
        { say: "Bienvenido a la <b>redacción</b>. El becario conoce los conectores, pero no los puntúa. Empieza por las comas." },
        { ex: "puntuacion-mcq" },
        { say: "Ahora los borradores. Cada frase tiene un fallo: encuéntralo." },
        { ex: "comas-error" },
        { say: "El cliente quiere un registro más formal. Sustituye lo cotidiano." },
        { ex: "memory" },
        { say: "Último encargo: que el informe no repita palabras." },
        { ex: "referencia-mcq" },
        { say: "Informe impecable. El cliente pide que seas tú quien firme el próximo." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "cloze" }, { ex: "kwt-b2" }, { ex: "kwt-c1" }] }
});
