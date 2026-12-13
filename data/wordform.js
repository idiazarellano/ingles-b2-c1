/* Unidad: Word formation (B2 con extensión a C1). Orientada a Use of English Part 3
   de B2 First y C1 Advanced. Temario de referencia: English Vocabulary in Use
   Upper-intermediate y Advanced (unidades de afijos y formación de palabras).
   Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "wordform",
  title: "Word formation",
  subtitle: "Prefijos, sufijos y cambios de categoría",
  block: "Palabra",
  icon: "🏗️",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    photograph: "ˈfəʊtəɡrɑːf", photography: "fəˈtɒɡrəfi", photographic: "ˌfəʊtəˈɡræfɪk",
    ability: "əˈbɪləti", decision: "dɪˈsɪʒn", responsible: "rɪˈspɒnsəbl", comfortable: "ˈkʌmftəbl",
    appearance: "əˈpɪərəns", feminine: "ˈfemənɪn", economy: "ɪˈkɒnəmi", economic: "ˌiːkəˈnɒmɪk",
    advertisement: "ədˈvɜːtɪsmənt", knowledge: "ˈnɒlɪdʒ", height: "haɪt", width: "wɪdθ", strength: "streŋθ"
  },

  theory: [
    { id: "categorias", level: "B2", title: "Cómo funciona la Part 3: primero la categoría", html: `
      <p>En la Part 3 te dan una palabra base en mayúsculas (<b>DECIDE</b>) y tienes que transformarla para que encaje en el hueco. Antes de pensar en sufijos, pregúntate <b>qué categoría pide la frase</b>:</p>
      <table class="grid">
        <tr><th>Pista en la frase</th><th>Categoría</th><th>Ejemplo</th></tr>
        <tr><td>Tras <i>a / the / his</i> o un adjetivo</td><td>Sustantivo</td><td><span class="en">It was a difficult <b>decision</b>.</span></td></tr>
        <tr><td>Delante de un sustantivo, o tras <i>be / seem / become</i></td><td>Adjetivo</td><td><span class="en">She's very <b>decisive</b>.</span></td></tr>
        <tr><td>Modifica a un verbo o a un adjetivo</td><td>Adverbio</td><td><span class="en">He acted <b>decisively</b>.</span></td></tr>
        <tr><td>Tras un sujeto o <i>to / can / will</i></td><td>Verbo</td><td><span class="en">We need to <b>widen</b> the road.</span></td></tr>
      </table>
      <p>Luego tres comprobaciones que dan puntos: <b>¿plural?</b> (<i>many <b>difficulties</b></i>), <b>¿negativo?</b> (el sentido de la frase pide <i>un-, in-, dis-</i>) y <b>¿ortografía?</b> Una letra mal y el hueco vale cero.</p>` },
    { id: "sustantivos", level: "B2", title: "Sufijos de sustantivo", html: `
      <table class="grid">
        <tr><th>Sufijo</th><th>Base</th><th>Ejemplos</th></tr>
        <tr><td>-tion / -sion / -ation</td><td>verbo</td><td>inform → information, decide → decision, explain → explanation, admit → admission</td></tr>
        <tr><td>-ment</td><td>verbo</td><td>develop → development, achieve → achievement, argue → argument (pierde la e)</td></tr>
        <tr><td>-ness</td><td>adjetivo</td><td>kind → kindness, aware → awareness, happy → happiness</td></tr>
        <tr><td>-ity</td><td>adjetivo</td><td>able → ability, possible → possibility, curious → curiosity, generous → generosity</td></tr>
        <tr><td>-ance / -ence</td><td>verbo o adjetivo en -ant/-ent</td><td>appear → appearance, perform → performance, depend → dependence, patient → patience</td></tr>
        <tr><td>-ship / -hood</td><td>sustantivo</td><td>friend → friendship, member → membership, child → childhood, neighbour → neighbourhood</td></tr>
        <tr><td>-er / -or / -ist / -ant</td><td>persona</td><td>employ → employer / employee, invest → investor, science → scientist, assist → assistant</td></tr>
      </table>
      <p>Sustantivos irregulares que caen siempre: <span class="en">high → height, wide → width, long → length, strong → strength, deep → depth, know → knowledge, die → death, choose → choice, lose → loss, succeed → success</span>.</p>` },
    { id: "adjetivos", level: "B2", title: "Sufijos de adjetivo y adverbios en -ly", html: `
      <table class="grid">
        <tr><th>Sufijo</th><th>Significado</th><th>Ejemplos</th></tr>
        <tr><td>-ful / -less</td><td>con / sin</td><td>use → useful / useless, care → careful / careless, hope → hopeful / hopeless</td></tr>
        <tr><td>-ous</td><td>que tiene</td><td>danger → dangerous, fame → famous, mystery → mysterious, humour → humorous</td></tr>
        <tr><td>-ive</td><td>que tiende a</td><td>create → creative, attract → attractive, decide → decisive, impress → impressive</td></tr>
        <tr><td>-able / -ible</td><td>que se puede</td><td>rely → reliable, afford → affordable, access → accessible, response → responsible</td></tr>
        <tr><td>-al / -ic / -ical</td><td>relativo a</td><td>nation → national, environment → environmental, economy → economic / economical</td></tr>
        <tr><td>-y</td><td>lleno de</td><td>noise → noisy, health → healthy, risk → risky</td></tr>
      </table>
      <p><b>Adverbios</b>: adjetivo + <b>-ly</b>: <span class="en">careful → carefully, happy → happily, basic → basically, terrible → terribly, true → truly</span>. Ojo: <i>-ic</i> → <b>-ically</b> (<span class="en">dramatically</span>), y <span class="en">public → publicly</span> es la excepción.</p>
      <p><b>economic</b> = de la economía (<i>economic crisis</i>); <b>economical</b> = que ahorra (<i>an economical car</i>). Igual <b>historic</b> (histórico, importante) / <b>historical</b> (de la historia).</p>` },
    { id: "verbos", level: "B2", title: "Sufijos de verbo y otros prefijos", html: `
      <ul>
        <li><b>-ise</b> (británico; también -ize): <span class="en">modern → modernise, critic → criticise, apology → apologise, real → realise</span>.</li>
        <li><b>-en</b>: <span class="en">wide → widen, short → shorten, strength → strengthen, threat → threaten, length → lengthen</span>.</li>
        <li><b>-ify</b>: <span class="en">simple → simplify, class → classify, just → justify, beauty → beautify</span>.</li>
        <li><b>en-</b> delante: <span class="en">able → enable, courage → encourage, large → enlarge, danger → endanger</span>.</li>
      </ul>
      <table class="grid">
        <tr><th>Prefijo</th><th>Significado</th><th>Ejemplos</th></tr>
        <tr><td>over- / under-</td><td>demasiado / demasiado poco</td><td>overestimate, overcrowded, underpaid, underestimate</td></tr>
        <tr><td>re-</td><td>otra vez</td><td>rewrite, rebuild, reconsider</td></tr>
        <tr><td>out-</td><td>superar</td><td>outnumber, outlive, outperform</td></tr>
        <tr><td>co-</td><td>juntos</td><td>co-worker, co-author, coexist</td></tr>
        <tr><td>pre- / post-</td><td>antes / después</td><td>prehistoric, postgraduate</td></tr>
      </table>` },
    { id: "negativos", level: "B2", title: "Prefijos negativos", html: `
      <table class="grid">
        <tr><th>Prefijo</th><th>Cuándo</th><th>Ejemplos</th></tr>
        <tr><td>un-</td><td>El más frecuente, sobre todo con palabras germánicas y participios</td><td>unhappy, unlikely, unemployed, unbelievable, unexpected</td></tr>
        <tr><td>in-</td><td>Palabras latinas</td><td>incorrect, independent, inevitable, insufficient</td></tr>
        <tr><td>im-</td><td>Delante de p, m, b</td><td>impossible, impatient, immature, immoral</td></tr>
        <tr><td>il-</td><td>Delante de l</td><td>illegal, illogical, illiterate</td></tr>
        <tr><td>ir-</td><td>Delante de r</td><td>irregular, irresponsible, irrelevant</td></tr>
        <tr><td>dis-</td><td>Verbos y algunos adjetivos y sustantivos</td><td>disagree, dishonest, disadvantage, disappear</td></tr>
        <tr><td>mis-</td><td>Mal, equivocadamente</td><td>misunderstand, misleading, mispronounce</td></tr>
        <tr><td>non-</td><td>No es, sin más</td><td>non-smoker, non-existent, non-fiction</td></tr>
      </table>
      <p>Con <i>il-, im-, ir-</i> la consonante se <b>duplica</b>: <span class="en">illegal, immature, irrelevant</span>. Y <span class="en">unable</span> pero <span class="en">inability</span>, <span class="en">unstable</span> pero <span class="en">instability</span>: cambia el prefijo con la familia.</p>` },
    { id: "ortografia", level: "B2", title: "Cambios ortográficos y familias de palabras", html: `
      <ul>
        <li>Se cae la <b>e</b> final ante vocal: <span class="en">create → creative, argue → argument</span> (pero <span class="en">manage → management</span>, <span class="en">notice → noticeable</span>).</li>
        <li><b>y</b> → <b>i</b>: <span class="en">happy → happiness, rely → reliable, beauty → beautiful</span>.</li>
        <li><b>-le</b> → <b>-ility</b>: <span class="en">able → ability, responsible → responsibility, flexible → flexibility</span>.</li>
        <li><b>-d / -de</b> → <b>-sion</b>: <span class="en">decide → decision, conclude → conclusion, extend → extension</span>.</li>
        <li>Cambio de vocal: <span class="en">pronounce → pronunciation</span> (sin o), <span class="en">explain → explanation</span> (sin i), <span class="en">maintain → maintenance</span>, <span class="en">generous → generosity</span>.</li>
        <li>Se duplica la consonante: <span class="en">begin → beginner, forget → forgettable</span>.</li>
      </ul>
      <p><b>Familias</b>: aprende la palabra con todas sus formas.</p>
      <table class="grid">
        <tr><th>Verbo</th><th>Sustantivo</th><th>Adjetivo</th><th>Contrario</th></tr>
        <tr><td>decide</td><td>decision</td><td>decisive</td><td>indecisive, indecision</td></tr>
        <tr><td>depend</td><td>dependence</td><td>dependent / dependable</td><td>independent, independence</td></tr>
        <tr><td>succeed</td><td>success</td><td>successful</td><td>unsuccessful</td></tr>
        <tr><td>believe</td><td>belief</td><td>believable</td><td>unbelievable, disbelief</td></tr>
        <tr><td>compare</td><td>comparison</td><td>comparable / comparative</td><td>incomparable</td></tr>
      </table>` },
    { id: "trampas", level: "B2", title: "Trampas para hispanohablantes", html: `
      <p>Los cognados ayudan, pero el sufijo o la ortografía cambian justo donde no lo esperas:</p>
      <table class="grid">
        <tr><th>Español</th><th>Inglés</th><th>Fíjate</th></tr>
        <tr><td>responsable</td><td><b>responsible</b></td><td>-ible, no <s>responsable</s></td></tr>
        <tr><td>confortable</td><td><b>comfortable</b></td><td>m, no n; y se dice /ˈkʌmftəbl/, tres sílabas</td></tr>
        <tr><td>independiente</td><td><b>independent</b></td><td>-ent, no <s>independant</s></td></tr>
        <tr><td>existencia, apariencia</td><td><b>existence, appearance</b></td><td>-ence / -ance sin i</td></tr>
        <tr><td>comparación</td><td><b>comparison</b></td><td>no <s>comparation</s>; y <i>in comparison</i>, no <s>in compression</s></td></tr>
        <tr><td>pronunciación</td><td><b>pronunciation</b></td><td>no <s>pronounciation</s></td></tr>
        <tr><td>genocida</td><td><b>genocidal</b></td><td>-al, no <s>genocidical</s></td></tr>
        <tr><td>publicidad / anuncio</td><td><b>advertising / advertisement</b></td><td>no <s>publicity</s> para un anuncio</td></tr>
        <tr><td>conocimiento</td><td><b>knowledge</b></td><td>incontable: no <s>knowledges</s></td></tr>
      </table>
      <p>Y las <b>-ed / -ing</b>: <span class="en">I'm bored</span> (estoy aburrido) frente a <span class="en">I'm boring</span> (soy aburrido). En la Part 3, si la base es <b>INTEREST</b>, comprueba quién siente y quién provoca.</p>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: el acento se mueve con el sufijo", html: `
      <p>En inglés añadir un sufijo puede cambiar la sílaba tónica, y si acentúas mal no te entienden aunque la palabra sea correcta. A ti te lo han corregido en <i>appearance</i> y <i>feminine</i>.</p>
      <table class="grid">
        <tr><th>Base</th><th>-y / -ity</th><th>-ic / -ical / -ation</th></tr>
        <tr><td><span class="en">PHOtograph</span> <button class="spk" data-say="photograph">🔊</button></td><td><span class="en">phoTOgraphy</span> <button class="spk" data-say="photography">🔊</button></td><td><span class="en">photoGRAphic</span> <button class="spk" data-say="photographic">🔊</button></td></tr>
        <tr><td><span class="en">eCOnomy</span> <button class="spk" data-say="economy">🔊</button></td><td><span class="en">eCOnomist</span> <button class="spk" data-say="economist">🔊</button></td><td><span class="en">ecoNOmic</span> <button class="spk" data-say="economic">🔊</button></td></tr>
        <tr><td><span class="en">ABle</span> <button class="spk" data-say="able">🔊</button></td><td><span class="en">aBILity</span> <button class="spk" data-say="ability">🔊</button></td><td></td></tr>
        <tr><td><span class="en">PUBlic</span> <button class="spk" data-say="public">🔊</button></td><td><span class="en">pubLICity</span> <button class="spk" data-say="publicity">🔊</button></td><td></td></tr>
        <tr><td><span class="en">exPLAIN</span> <button class="spk" data-say="explain">🔊</button></td><td></td><td><span class="en">explaNAtion</span> <button class="spk" data-say="explanation">🔊</button></td></tr>
      </table>
      <p>Reglas prácticas:</p>
      <ul>
        <li><b>-ity, -ic, -ical, -ion, -ian</b>: el acento cae en la sílaba <b>justo antes</b> del sufijo. <span class="en">poLItical</span> <button class="spk" data-say="political">🔊</button>, <span class="en">poliTIcian</span> <button class="spk" data-say="politician">🔊</button>.</li>
        <li><b>-ness, -ment, -ful, -less, -ly, -able</b>: no mueven el acento. <span class="en">HAPpiness</span>, <span class="en">deVELopment</span> <button class="spk" data-say="development">🔊</button>, <span class="en">COMfortable</span> <button class="spk" data-say="comfortable">🔊</button>.</li>
        <li>Ojo con estas: <span class="en">apPEARance</span> <button class="spk" data-say="appearance">🔊</button>, <span class="en">FEMinine</span> <button class="spk" data-say="feminine">🔊</button>, <span class="en">reSPONsible</span> <button class="spk" data-say="responsible">🔊</button>.</li>
      </ul>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "avanzado", level: "C1", title: "C1: derivaciones menos frecuentes", html: `
      <ul>
        <li><b>-proof</b> = resistente a: <span class="en">waterproof, soundproof, childproof, foolproof</span> (infalible).</li>
        <li><b>-wise</b> = en cuanto a (registro informal-neutro): <span class="en">Money-wise, it's a good deal.</span> También <span class="en">clockwise, otherwise, likewise</span>.</li>
        <li><b>counter-</b> = contra: <span class="en">counterproductive, counterpart, counterargument, counterattack</span>.</li>
        <li><b>-ward(s)</b>: <span class="en">upward, onwards, awkward</span>. <b>-worthy</b>: <span class="en">trustworthy, noteworthy, newsworthy</span>.</li>
        <li><b>self-</b> y compuestos con adjetivo: <span class="en">self-confident, self-sufficient, long-lasting, time-consuming, well-known, open-minded, far-reaching</span>.</li>
        <li>Sufijos raros que el examen adora: <span class="en">-ence → -ential</span> (<i>confidence → confidential</i>), <span class="en">-ure</span> (<i>fail → failure, please → pleasure</i>), <span class="en">-age</span> (<i>short → shortage, break → breakage</i>), <span class="en">-dom</span> (<i>free → freedom, bore → boredom</i>).</li>
        <li>A veces hacen falta <b>dos afijos</b> en el mismo hueco: <span class="en">understand → misunderstanding</span>, <span class="en">expect → unexpectedly</span>, <span class="en">rely → unreliability</span>.</li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["It was a difficult decision.", "Her kindness surprised me.", "The development of the city took decades."],
          q: "¿Qué categoría tiene la palabra en negrita de cada frase (decision, kindness, development)?",
          o: ["Sustantivo", "Adjetivo", "Verbo"], c: 0,
          why: "-tion, -ness y -ment forman sustantivos. Van tras a, the, her." },
        { ex: ["She's a creative person.", "The museum is accessible by bus.", "It's a dangerous road."],
          q: "¿Qué tienen en común creative, accessible y dangerous?",
          o: ["Son adjetivos", "Son adverbios", "Son sustantivos"], c: 0,
          why: "-ive, -ible y -ous forman adjetivos." },
        { ex: ["illegal", "impossible", "irregular", "incorrect"],
          q: "¿De qué depende el prefijo negativo il- / im- / ir- / in-?",
          o: ["De la primera letra de la palabra", "De si es verbo o adjetivo", "Es libre"], c: 0,
          why: "il- ante l, im- ante p/m/b, ir- ante r. El resto suele llevar in- (o un-)." }
      ] },

    { id: "categoria", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "¿Qué forma pide el hueco?",
      items: [
        { q: "It was a very ___ meeting. (PRODUCE)", o: ["productive", "production", "productively", "product"], c: 0, why: "Delante de un sustantivo: adjetivo." },
        { q: "The ___ of the new bridge took two years. (CONSTRUCT)", o: ["construction", "constructive", "constructor", "constructing"], c: 0, why: "Tras the y antes de of: sustantivo." },
        { q: "She answered the questions ___ . (CONFIDENT)", o: ["confidently", "confident", "confidence", "confidential"], c: 0, why: "Modifica al verbo answered: adverbio." },
        { q: "We need to ___ the road to reduce traffic. (WIDE)", o: ["widen", "width", "widely", "wideness"], c: 0, why: "Tras to: verbo. wide + -en." },
        { q: "There are many ___ in learning a language. (DIFFICULT)", o: ["difficulties", "difficulty", "difficult", "difficultly"], c: 0, why: "many pide plural: y → ies." },
        { q: "He has no ___ of cooking at all. (KNOW)", o: ["knowledge", "knowing", "known", "knowledges"], c: 0, why: "knowledge es incontable: nunca knowledges." },
        { q: "The film was really ___ ; I nearly fell asleep. (BORE)", o: ["boring", "bored", "boredom", "boringly"], c: 0, why: "El film provoca el aburrimiento: -ing." },
        { q: "The ___ of the tower is 300 metres. (HIGH)", o: ["height", "highness", "high", "highly"], c: 0, why: "Sustantivo irregular de high." }
      ] },

    { id: "sustantivos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Forma el sustantivo",
      intro: "Escribe el sustantivo derivado de la palabra entre paréntesis.",
      items: [
        { pre: "Getting married was the best", hint: "DECIDE", post: "of my life.", a: ["decision"], show: "decision", why: "decide → decision: -de pasa a -sion." },
        { pre: "Thank you for your", hint: "KIND", post: ".", a: ["kindness"], show: "kindness", why: "Adjetivo + -ness." },
        { pre: "She has the", hint: "ABLE", post: "to solve any problem.", a: ["ability"], show: "ability", why: "able → ability: -le pasa a -ility." },
        { pre: "His", hint: "PERFORM", post: "in the final was outstanding.", a: ["performance"], show: "performance", why: "perform + -ance." },
        { pre: "I spent my", hint: "CHILD", post: "in a small village.", a: ["childhood"], show: "childhood", why: "child + -hood: etapa de la vida." },
        { pre: "Their", hint: "FRIEND", post: "lasted fifty years.", a: ["friendship"], show: "friendship", why: "friend + -ship: relación." },
        { pre: "The", hint: "DEVELOP", post: "of the app took months.", a: ["development"], show: "development", why: "develop + -ment." },
        { pre: "We need more", hint: "AWARE", post: "of the problem.", a: ["awareness"], show: "awareness", why: "aware + -ness." },
        { pre: "The", hint: "STRONG", post: "of the team is its defence.", a: ["strength"], show: "strength", why: "strong → strength (irregular)." },
        { pre: "Can you give me a clear", hint: "EXPLAIN", post: "?", a: ["explanation"], show: "explanation", why: "explain → explanation: desaparece la i." }
      ] },

    { id: "adjetivos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Forma el adjetivo",
      intro: "Escribe el adjetivo derivado de la palabra entre paréntesis.",
      items: [
        { pre: "Thanks, that tip was really", hint: "USE", post: ".", a: ["useful"], show: "useful", why: "use + -ful = útil." },
        { pre: "Climbing without a rope is", hint: "DANGER", post: ".", a: ["dangerous"], show: "dangerous", why: "danger + -ous." },
        { pre: "She's a very", hint: "CREATE", post: "designer.", a: ["creative"], show: "creative", why: "create → creative: cae la e." },
        { pre: "Is the building", hint: "ACCESS", post: "for wheelchair users?", a: ["accessible"], show: "accessible", why: "access + -ible." },
        { pre: "We're looking for a", hint: "RELY", post: "car.", a: ["reliable"], show: "reliable", why: "rely → reliable: y → i." },
        { pre: "Plastic waste is a serious", hint: "ENVIRONMENT", post: "problem.", a: ["environmental"], show: "environmental", why: "environment + -al." },
        { pre: "The flat is small but very", hint: "COMFORT", post: ".", a: ["comfortable"], show: "comfortable", why: "comfort + -able, con m." },
        { pre: "Parents are", hint: "RESPONSE", post: "for their children's safety.", a: ["responsible"], show: "responsible", why: "-ible, no -able como en español." },
        { pre: "It was a", hint: "HOPE", post: "situation: nothing could be done.", a: ["hopeless"], show: "hopeless", why: "El sentido pide «sin esperanza»: -less." },
        { pre: "I can't sleep; the street is too", hint: "NOISE", post: ".", a: ["noisy"], show: "noisy", why: "noise → noisy: cae la e." }
      ] },

    { id: "verbos-adv", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Verbos y adverbios",
      intro: "Escribe el verbo o el adverbio que pide la frase.",
      items: [
        { pre: "The new rules will", hint: "SIMPLE", post: "the process.", a: ["simplify"], show: "simplify", why: "simple → simplify." },
        { pre: "They want to", hint: "MODERN", post: "the old station.", a: ["modernise", "modernize"], show: "modernise", why: "-ise británico; -ize también vale." },
        { pre: "Regular exercise will", hint: "STRENGTH", post: "your back.", a: ["strengthen"], show: "strengthen", why: "strength + -en." },
        { pre: "Can you", hint: "SHORT", post: "this paragraph?", a: ["shorten"], show: "shorten", why: "short + -en." },
        { pre: "I", hint: "APOLOGY", post: "for the delay.", a: ["apologise", "apologize"], show: "apologise", why: "apology → apologise." },
        { pre: "She drives very", hint: "CARE", post: ".", a: ["carefully"], show: "carefully", why: "care → careful → carefully." },
        { pre: "Prices have risen", hint: "DRAMA", post: "this year.", a: ["dramatically"], show: "dramatically", why: "-ic → -ically." },
        { pre: "They lived", hint: "HAPPY", post: "ever after.", a: ["happily"], show: "happily", why: "y → i + -ly." }
      ] },

    { id: "negativos", type: "mcq", icon: "➖", label: "Elige", level: "B2",
      title: "¿Qué prefijo negativo?",
      options: ["un-", "in-", "im-", "il-", "ir-", "dis-"],
      items: [
        { q: "___legal", c: 3, why: "Ante l: illegal." },
        { q: "___possible", c: 2, why: "Ante p: impossible." },
        { q: "___responsible", c: 4, why: "Ante r: irresponsible." },
        { q: "___honest", c: 5, why: "dishonest." },
        { q: "___likely", c: 0, why: "unlikely." },
        { q: "___dependent", c: 1, why: "independent." },
        { q: "___patient", c: 2, why: "impatient." },
        { q: "___agree", c: 5, why: "disagree: dis- con verbos." },
        { q: "___logical", c: 3, why: "illogical." },
        { q: "___employed", c: 0, why: "unemployed." }
      ] },

    { id: "negativos-typed", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Pon la palabra en negativo",
      intro: "El sentido de la frase pide un contrario. Escribe la palabra completa.",
      items: [
        { pre: "I'm afraid your answer is", hint: "CORRECT", post: ".", a: ["incorrect"], show: "incorrect", why: "in- + correct." },
        { pre: "Sorry, I", hint: "UNDERSTAND", post: "what you meant.", a: ["misunderstood"], show: "misunderstood", why: "mis- = mal, y en pasado." },
        { pre: "He's very", hint: "MATURE", post: "for his age.", a: ["immature"], show: "immature", why: "im- ante m: doble m." },
        { pre: "Your comment is", hint: "RELEVANT", post: "to this discussion.", a: ["irrelevant"], show: "irrelevant", why: "ir- ante r: doble r." },
        { pre: "Smoking is not allowed; this is a", hint: "SMOKE", post: "area.", a: ["non-smoking", "non smoking", "nonsmoking"], show: "non-smoking", why: "non- con guion." },
        { pre: "The ending of the film was completely", hint: "EXPECT", post: ".", a: ["unexpected"], show: "unexpected", why: "un- + participio + -ed." },
        { pre: "One", hint: "ADVANTAGE", post: "of living here is the noise.", a: ["disadvantage"], show: "disadvantage", why: "dis- + advantage." }
      ] },

    { id: "prefijos", type: "mcq", icon: "🔧", label: "Elige", level: "B2",
      title: "over-, under-, re-, out-, co-",
      items: [
        { q: "The train was ___crowded: we couldn't even sit down.", o: ["over", "under", "out", "re"], c: 0, why: "Demasiada gente: over-." },
        { q: "Nurses are badly ___paid for the work they do.", o: ["under", "over", "out", "co"], c: 0, why: "Pagados por debajo de lo justo: under-." },
        { q: "Your essay is good, but you need to ___write the conclusion.", o: ["re", "out", "over", "co"], c: 0, why: "Escribir de nuevo: re-." },
        { q: "Women ___number men in this profession.", o: ["out", "over", "under", "re"], c: 0, why: "Superar en número: out-." },
        { q: "She's the ___author of the book.", o: ["co", "re", "out", "over"], c: 0, why: "Autora conjunta: co-." },
        { q: "Never ___estimate your opponent.", o: ["under", "out", "re", "co"], c: 0, why: "Subestimar: underestimate." }
      ] },

    { id: "familias", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada verbo con su sustantivo",
      intro: "Toca un verbo de la izquierda y luego su sustantivo.",
      pairs: [
        ["decide", "decision"], ["compare", "comparison"], ["pronounce", "pronunciation"],
        ["succeed", "success"], ["believe", "belief"], ["maintain", "maintenance"]
      ] },

    { id: "familia-drill", type: "typed", icon: "🔁", label: "Repaso intensivo", level: "B2",
      title: "Una familia, cuatro huecos",
      intro: "Escribe la forma de la palabra entre paréntesis que pide cada frase.",
      items: [
        { pre: "He's so", hint: "DECIDE", post: "that he takes an hour to choose a sandwich.", a: ["indecisive"], show: "indecisive", why: "Adjetivo negativo: in- + decisive." },
        { pre: "Their", hint: "DECIDE", post: "victory ended the war.", a: ["decisive"], show: "decisive", why: "Adjetivo: decisivo." },
        { pre: "The country celebrated fifty years of", hint: "DEPEND", post: ".", a: ["independence"], show: "independence", why: "Sustantivo negativo: in- + dependence." },
        { pre: "She's financially", hint: "DEPEND", post: "now that she has a job.", a: ["independent"], show: "independent", why: "-ent, no -ant." },
        { pre: "The project was", hint: "SUCCEED", post: "; we have to start again.", a: ["unsuccessful"], show: "unsuccessful", why: "Fracasó: un- + successful." },
        { pre: "I stared at him in", hint: "BELIEVE", post: ".", a: ["disbelief"], show: "disbelief", why: "Sustantivo: dis- + belief." },
        { pre: "Your", hint: "PRONOUNCE", post: "has improved a lot.", a: ["pronunciation"], show: "pronunciation", why: "Sin la o de pronounce." },
        { pre: "In", hint: "COMPARE", post: ", the old version was much slower.", a: ["comparison"], show: "comparison", why: "in comparison: no comparation ni compression." },
        { pre: "Leaving the baby alone was totally", hint: "RESPONSIBLE", post: ".", a: ["irresponsible"], show: "irresponsible", why: "Sentido negativo: ir- ante r." },
        { pre: "Taking that much", hint: "RESPONSIBLE", post: "at 20 isn't easy.", a: ["responsibility"], show: "responsibility", why: "-ible → -ibility." }
      ] },

    { id: "ortografia", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra mal escrita o mal formada",
      intro: "Cada frase tiene un único fallo de formación de palabras. Un solo intento.",
      items: [
        { s: "Parents are responsable for their children.", wrong: [2], fix: "Parents are responsible for their children.", why: "-ible en inglés." },
        { s: "This sofa is very confortable.", wrong: [4], fix: "This sofa is very comfortable.", why: "comfortable, con m." },
        { s: "She became independant at eighteen.", wrong: [2], fix: "She became independent at eighteen.", why: "-ent, como en español." },
        { s: "His pronounciation is excellent.", wrong: [1], fix: "His pronunciation is excellent.", why: "pronunciation, sin o tras la n." },
        { s: "In comparation, ours is cheaper.", wrong: [1], fix: "In comparison, ours is cheaper.", why: "comparison." },
        { s: "It was a genocidical regime.", wrong: [3], fix: "It was a genocidal regime.", why: "genocide → genocidal." },
        { s: "He has a lot of knowledges about wine.", wrong: [5], fix: "He has a lot of knowledge about wine.", why: "knowledge es incontable." },
        { s: "The film was so bored that I left.", wrong: [4], fix: "The film was so boring that I left.", why: "La película aburre: boring." },
        { s: "We must take this decission today.", wrong: [4], fix: "We must take this decision today.", why: "Una sola s. Y en británico se dice make or take a decision." }
      ] },

    { id: "trampas", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "Cognados con trampa",
      intro: "Traduce al inglés. Cuida el sufijo y la ortografía.",
      items: [
        { src: "Soy responsable del proyecto.", a: ["i am responsible for the project", "i am in charge of the project"], show: "I'm responsible for the project.", why: "responsible for, con -ible." },
        { src: "Este colchón es muy cómodo.", a: ["this mattress is (very|really) comfortable"], show: "This mattress is very comfortable.", why: "comfortable /ˈkʌmftəbl/." },
        { src: "Mi hermana es muy independiente.", a: ["my sister is (very|really) independent"], show: "My sister is very independent.", why: "-ent." },
        { src: "Necesito mejorar mi pronunciación.", a: ["i need to improve my pronunciation"], show: "I need to improve my pronunciation.", why: "pronunciation." },
        { src: "Vi un anuncio en la tele.", a: ["i saw an? (advert|advertisement|ad|commercial) on (the )?(tv|telly|television)"], show: "I saw an advert on TV.", why: "advert / advertisement, no publicity." },
        { src: "Es una situación ilegal.", a: ["it ('s|is) an illegal situation", "this is an illegal situation"], show: "It's an illegal situation.", why: "illegal: doble l." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Dónde va el acento?",
      intro: "Pulsa Escuchar y elige la sílaba tónica (en mayúsculas).",
      items: [
        { say: "photography", o: ["phoTOgraphy", "PHOtography", "photoGRAphy"], c: 0, why: "-y tras -graph: acento antepenúltimo, en TO." },
        { say: "photographic", o: ["photoGRAphic", "phoTOgraphic", "PHOtographic"], c: 0, why: "-ic: acento justo antes del sufijo." },
        { say: "ability", o: ["aBILity", "Ability", "abiLIty"], c: 0, why: "-ity: acento justo antes del sufijo." },
        { say: "economic", o: ["ecoNOmic", "eCOnomic", "Economic"], c: 0, why: "-ic: NO." },
        { say: "appearance", o: ["apPEARance", "APpearance", "appeaRANCE"], c: 0, why: "-ance no mueve el acento de appear." },
        { say: "comfortable", o: ["COMfortable", "comFORtable", "comforTAble"], c: 0, why: "Primera sílaba, y la segunda casi desaparece: /ˈkʌmftəbl/." },
        { say: "politician", o: ["poliTIcian", "poLItician", "POlitician"], c: 0, why: "-ian: acento justo antes." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Cuida la ortografía de las palabras derivadas.",
      items: [
        { say: "Photography is my favourite hobby.", a: ["photography is my (favourite|favorite) hobby"], show: "Photography is my favourite hobby.", why: "photography: acento en TO." },
        { say: "She has a remarkable ability to listen.", a: ["she has a remarkable ability to listen"], show: "She has a remarkable ability to listen.", why: "remarkable: -able; ability: acento en BIL." },
        { say: "The economic situation is improving.", a: ["the economic situation is improving"], show: "The economic situation is improving.", why: "ecoNOmic." },
        { say: "His explanation was completely irrelevant.", a: ["his explanation was completely irrelevant"], show: "His explanation was completely irrelevant.", why: "explanation sin i; irrelevant con doble r." }
      ] },

    { id: "cloze-b2", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2", exam: "B2 First · Use of English Part 3",
      title: "Learning to cook at thirty",
      intro: "Usa la palabra en mayúsculas para formar una palabra que encaje en cada hueco.",
      text: "For most of my adult life, my {0} (KNOW) of cooking was limited to boiling pasta. My friends found this {1} (BELIEVE), but I simply wasn't {2} (INTEREST) in food. Everything changed when I moved in with a flatmate who was an {3} (EXPERIENCE) chef. She was incredibly {4} (PATIENCE) with me, even when I burnt things. Her {5} (EXPLAIN) were always clear, and she never made me feel {6} (COMFORT). Within six months I could prepare a {7} (HEALTH) meal for six people.",
      gaps: [
        { a: ["knowledge"], show: "knowledge" },
        { a: ["unbelievable"], show: "unbelievable" },
        { a: ["interested"], show: "interested" },
        { a: ["experienced"], show: "experienced" },
        { a: ["patient"], show: "patient" },
        { a: ["explanations"], show: "explanations" },
        { a: ["uncomfortable"], show: "uncomfortable" },
        { a: ["healthy"], show: "healthy" }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál está mal escrita?", o: ["responsable", "responsible", "reliable", "accessible"], c: 0, why: "responsible." },
        { q: "¿Cuál NO es un sustantivo?", o: ["decisive", "decision", "happiness", "childhood"], c: 0, why: "decisive es adjetivo." },
        { q: "¿Qué prefijo negativo NO es correcto?", o: ["unlegal", "illegal", "impossible", "irregular"], c: 0, why: "illegal, con il-." },
        { q: "¿Cuál NO lleva el acento en la primera sílaba?", o: ["photography", "photograph", "comfortable", "feminine"], c: 0, why: "phoTOgraphy." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿Cuál describe un coche que gasta poco?", o: ["an economic car", "an economical car"], c: 1, why: "economical = que ahorra." },
        { q: "¿Cuál es un día importante que pasará a la historia?", o: ["a historic day", "a historical day"], c: 0, why: "historic = histórico, memorable." },
        { q: "¿Cuál significa que no puede trabajar ahora mismo (por un motivo puntual)?", o: ["He's unable to work today.", "He's disabled."], c: 0, why: "unable = no puede; disabled = con discapacidad." },
        { q: "¿Cuál significa «no está interesado»?", o: ["He's uninterested.", "He's disinterested."], c: 0, why: "disinterested = imparcial (aunque en el habla se confunden)." },
        { q: "¿En cuál te aburres tú?", o: ["I'm boring.", "I'm bored."], c: 1, why: "bored = cómo me siento." },
        { q: "¿Cuál se usa para un reloj que aguanta el agua?", o: ["a waterproof watch", "a watery watch"], c: 0, why: "-proof = resistente a." }
      ] },

    { id: "avanzado", type: "typed", icon: "🧗", label: "Completa", level: "C1",
      title: "Afijos menos frecuentes",
      intro: "Forma la palabra que pide la frase.",
      items: [
        { pre: "Shouting at children is often", hint: "PRODUCTIVE", post: ".", a: ["counterproductive", "counter-productive"], show: "counterproductive", why: "counter- = contra: produce el efecto contrario." },
        { pre: "I need a", hint: "WATER", post: "jacket for the hike.", a: ["waterproof"], show: "waterproof", why: "-proof." },
        { pre: "", hint: "MONEY", post: ", the job isn't great, but I love it.", a: ["money-?wise", "money wise"], show: "Money-wise", why: "-wise = en cuanto a." },
        { pre: "He's very", hint: "TRUST", post: "; you can leave your keys with him.", a: ["trustworthy"], show: "trustworthy", why: "-worthy = digno de." },
        { pre: "The", hint: "FREE", post: "of the press is essential.", a: ["freedom"], show: "freedom", why: "-dom." },
        { pre: "There's a", hint: "SHORT", post: "of nurses in the region.", a: ["shortage"], show: "shortage", why: "-age: escasez." },
        { pre: "His", hint: "FAIL", post: "to reply was rude.", a: ["failure"], show: "failure", why: "-ure." },
        { pre: "All patient records are strictly", hint: "CONFIDENCE", post: ".", a: ["confidential"], show: "confidential", why: "-ence → -ential." },
        { pre: "The meeting ended", hint: "EXPECT", post: "early.", a: ["unexpectedly"], show: "unexpectedly", why: "Dos afijos: un- … -ly." },
        { pre: "There was a", hint: "UNDERSTAND", post: "about the date.", a: ["misunderstanding"], show: "misunderstanding", why: "mis- … -ing como sustantivo." }
      ] },

    { id: "compuestos", type: "mcq", icon: "🧱", label: "Elige", level: "C1",
      title: "Compuestos y adjetivos con guion",
      items: [
        { q: "Filling in forms is incredibly ___ .", o: ["time-consuming", "time-consumed", "consuming-time", "time-consumer"], c: 0, why: "time-consuming = que lleva mucho tiempo." },
        { q: "She's very ___ ; she accepts all kinds of ideas.", o: ["open-minded", "open-mind", "minded-open", "open-minding"], c: 0, why: "Adjetivo compuesto con -ed." },
        { q: "The reform will have ___ consequences.", o: ["far-reaching", "far-reached", "reaching-far", "far-reach"], c: 0, why: "far-reaching = de gran alcance." },
        { q: "He's a ___ author; everyone has read him.", o: ["well-known", "good-known", "well-knowing", "known-well"], c: 0, why: "well + participio." },
        { q: "Turn the screw ___ to tighten it.", o: ["clockwise", "clockways", "clock-wise-ly", "clockward"], c: 0, why: "-wise = dirección." },
        { q: "Each minister met their French ___ .", o: ["counterpart", "counterpartner", "co-partner", "outpart"], c: 0, why: "counterpart = homólogo." }
      ] },

    { id: "cloze-c1", type: "cloze", icon: "📝", label: "Texto con huecos", level: "C1", exam: "C1 Advanced · Use of English Part 3",
      title: "The rise of remote work",
      intro: "Usa la palabra en mayúsculas para formar una palabra que encaje en cada hueco. Algunas necesitan dos cambios.",
      text: "Few predicted how {0} (DRAMA) the pandemic would reshape the workplace. For many employees, the {1} (FLEXIBLE) of working from home proved {2} (RESIST). Managers, however, initially {3} (ESTIMATE) the challenges: {4} (COMMUNICATE) became harder, and some staff felt {5} (ISOLATE). Critics argue that remote work can be {6} (PRODUCE) for younger workers, who miss out on informal learning. {7} (FINANCE), on the other hand, companies have saved a {8} (CONSIDER) amount on office space.",
      gaps: [
        { a: ["dramatically"], show: "dramatically" },
        { a: ["flexibility"], show: "flexibility" },
        { a: ["irresistible"], show: "irresistible" },
        { a: ["underestimated"], show: "underestimated" },
        { a: ["communication"], show: "communication" },
        { a: ["isolated"], show: "isolated" },
        { a: ["counterproductive|counter-productive|unproductive"], show: "counterproductive" },
        { a: ["financially"], show: "Financially" },
        { a: ["considerable"], show: "considerable" }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["Her decision was completely unexpected."], why: "Sustantivo + adjetivo negativo." },
        { a: ["He is responsible for the development of the app."], why: "responsible for + sustantivo en -ment." },
        { a: ["In comparison, the old system was unreliable."], why: "In comparison + adjetivo con un- y -able." },
        { a: ["Money-wise, the new job is a considerable improvement."], why: "-wise al principio de la frase." }
      ] },

    { id: "kwt-c1", type: "typed", icon: "🔑", label: "Transformación", level: "C1", exam: "C1 Advanced · Use of English Part 4",
      title: "Reescribe cambiando la categoría",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre tres y seis palabras.",
      items: [
        { src: "It's impossible to predict how he will react.", key: "UNPREDICTABLE", pre: "His", post: ".", a: ["reactions are (completely |totally |utterly )?unpredictable"], show: "reactions are unpredictable", why: "impossible to predict → unpredictable; react → reactions (sujeto plural, verbo are)." },
        { src: "She decided quickly, which impressed everyone.", key: "DECISION", pre: "Everyone was impressed", post: "she made.", a: ["by the (quick|rapid|swift|fast) decision", "by the speed of the decision"], show: "by the quick decision", why: "Verbo → sustantivo con adjetivo." },
        { src: "Nobody expected the team to win.", key: "UNEXPECTED", pre: "The team's", post: ".", a: ["(victory|win) was (completely |totally )?unexpected"], show: "victory was unexpected", why: "win → victory + unexpected." },
        { src: "We didn't succeed in convincing them.", key: "UNSUCCESSFUL", pre: "We", post: "them.", a: ["were unsuccessful in convincing"], show: "were unsuccessful in convincing", why: "not succeed in → be unsuccessful in." }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "She's very responsable.", ok: false, fix: "She's very responsible." },
        { s: "It's an illegal move.", ok: true },
        { s: "That's unpossible.", ok: false, fix: "That's impossible." },
        { s: "Thanks for your kindness.", ok: true },
        { s: "He's independant.", ok: false, fix: "He's independent." },
        { s: "The height of the wall is two metres.", ok: true },
        { s: "I have a lot of knowledges.", ok: false, fix: "I have a lot of knowledge." },
        { s: "Your pronunciation is good.", ok: true },
        { s: "The film was very bored.", ok: false, fix: "The film was very boring." },
        { s: "We need to widen the street.", ok: true },
        { s: "It was a disappointing result.", ok: true },
        { s: "He's very unpatient.", ok: false, fix: "He's very impatient." },
        { s: "This chair is very confortable.", ok: false, fix: "This chair is very comfortable." },
        { s: "Prices rose dramatically.", ok: true },
        { s: "In comparation, it's cheap.", ok: false, fix: "In comparison, it's cheap." },
        { s: "Her childhood was happy.", ok: true },
        { s: "He was irresponsible.", ok: true },
        { s: "We must modernate the system.", ok: false, fix: "We must modernise the system." },
        { s: "That's counterproductive.", ok: true },
        { s: "The strongness of the bridge was tested.", ok: false, fix: "The strength of the bridge was tested." }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Adjetivo y su sustantivo",
      intro: "Encuentra las parejas: cada adjetivo con su sustantivo.",
      pairs: [
        ["high", "height"], ["wide", "width"], ["strong", "strength"], ["able", "ability"],
        ["happy", "happiness"], ["patient", "patience"], ["free", "freedom"], ["generous", "generosity"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "La entrevista de trabajo",
      intro: "Tienes una entrevista en inglés para un puesto en una empresa de diseño. Elige siempre la frase bien formada.",
      nodes: [
        { text: "La entrevistadora te pide que te describas en una frase:",
          o: [
            { t: "I'm reliable, creative and very responsible.", ok: true, fb: "Ella asiente: «Good. Tell me more.»" },
            { t: "I'm relyable, creativ and very responsable.", fb: "Tres palabras mal formadas en una frase: -iable, -ive, -ible." },
            { t: "I'm a reliability and creativity person.", fb: "Usaste sustantivos donde hacían falta adjetivos." }
          ] },
        { text: "Te pregunta por tu mayor logro:",
          o: [
            { t: "My biggest achievement was leading a team of five.", ok: true, fb: "«Impressive.»" },
            { t: "My biggest achieve was leading a team of five.", fb: "Falta el sufijo de sustantivo: achievement." },
            { t: "My biggest achievation was leading a team of five.", fb: "achieve forma el sustantivo con -ment." }
          ] },
        { text: "Te pregunta por un punto débil:",
          o: [
            { t: "I can be a bit impatient when things are slow.", ok: true, fb: "«That's honest. Thank you.»" },
            { t: "I can be a bit unpatient when things are slow.", fb: "Ante p, im-: impatient." },
            { t: "I can be a bit inpatience when things are slow.", fb: "Hace falta el adjetivo impatient, no un sustantivo." }
          ] },
        { text: "Te pregunta por qué quieres el puesto:",
          o: [
            { t: "I'd like more independence and the chance to develop new skills.", ok: true, fb: "«That fits the role perfectly.»" },
            { t: "I'd like more independance and the chance to development new skills.", fb: "independence con e, y tras to va el verbo develop." },
            { t: "I'd like more independent and the chance to develop new skills.", fb: "more + sustantivo: independence." }
          ] },
        { text: "Al final, te pregunta si tienes alguna duda sobre el sueldo:",
          o: [
            { t: "Salary-wise, what range are you considering?", ok: true, fb: "«Good question.» Te da una cifra muy razonable." },
            { t: "Salary-ly, what range are you considering?", fb: "-ly no forma «en cuanto a»: -wise." },
            { t: "About the salarial, what range are you considering?", fb: "salarial no existe en inglés: salary." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Al día siguiente te llaman: el puesto es tuyo." },
        { max: 2, text: "🎉 Pasas a la segunda ronda, con un par de tropiezos." },
        { max: 99, text: "📄 «We'll be in touch.» Repasa la teoría y vuelve a intentarlo." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Un lugar que ha cambiado",
      intro: "Escribe cinco o seis frases sobre un barrio o una ciudad que haya cambiado mucho. Usa la mayor variedad posible de palabras derivadas.",
      checklist: [
        "He usado al menos tres sustantivos derivados (-tion, -ment, -ness, -ity, -hood).",
        "He usado al menos dos adjetivos con prefijo negativo (un-, in-, im-, ir-, dis-).",
        "He usado un verbo en -en, -ise o -ify (widen, modernise, simplify).",
        "He revisado la ortografía: responsible, comfortable, independent.",
        "Reto C1: he incluido un compuesto (time-consuming, far-reaching) o -wise."
      ],
      plan: [
        "Cómo era el lugar en tu infancia (childhood, neighbourhood).",
        "Qué cambios ha habido (development, modernise, widen).",
        "Qué opinas: ventajas y desventajas (advantage, disadvantage, unaffordable)."
      ],
      words: [70, 110],
      model: "During my childhood, my neighbourhood was quiet and fairly unremarkable. Over the last decade, however, its development has been dramatic. The council decided to widen the main street and modernise the old market, and the area has become surprisingly attractive. The improvement is obvious, but there is a clear disadvantage: housing has become unaffordable for many young people. Money-wise, the changes have been a success; socially, the result is more questionable." },

    { id: "redacta-informe", type: "write", icon: "📧", label: "Redacción", level: "C1", exam: "C1 Advanced · Writing Part 2 (informe)",
      title: "Informe sobre las instalaciones de un centro",
      genre: "Informe", words: [220, 260], minutes: 40,
      task: "El director de tu academia de idiomas te pide un informe sobre las instalaciones: qué funciona, qué falla y qué recomiendas mejorar.",
      plan: [
        "Introducción: objetivo del informe.",
        "Puntos fuertes (accessibility, comfortable, reliable).",
        "Puntos débiles (insufficient, unreliable, overcrowded).",
        "Recomendaciones (modernise, simplify, upgrade)."
      ],
      useful: ["The aim of this report is to…", "Overall, the facilities are…", "A major disadvantage is…", "It is strongly recommended that…", "Cost-wise, this would be…"],
      checklist: [
        "Variedad de palabras derivadas, sin repetir la misma base.",
        "Prefijos negativos correctos (insufficient, unreliable).",
        "Encabezados claros y registro formal.",
        "Ortografía de los cognados trampa."
      ],
      model: "Introduction\nThe aim of this report is to assess the facilities at the school and to suggest improvements.\n\nStrengths\nOverall, the classrooms are comfortable and well lit, and the building is fully accessible to wheelchair users. The library, although small, offers a considerable range of graded readers.\n\nWeaknesses\nA major disadvantage is the unreliable wi-fi, which makes online activities frustrating and time-consuming. In addition, the common room is overcrowded at break times, and the number of computers is insufficient for the number of students.\n\nRecommendations\nIt is strongly recommended that the school upgrade its internet connection and modernise the computer room. The booking system for study rooms should also be simplified. Cost-wise, these changes would be relatively affordable, and their impact on student satisfaction would be significant.",
      next: "reescribe el informe como un correo informal a un compañero." }
  ],

  // Recorrido de la unidad: cada etapa enlaza su teoría con su práctica.
  path: [
    { title: "La categoría manda", level: "B2", desc: "Qué forma pide cada hueco", steps: [{ ex: "descubre", pre: true }, { t: "categorias" }, { ex: "categoria" }] },
    { title: "Sustantivos", level: "B2", desc: "-tion, -ment, -ness, -ity, -ance, -ship, -hood", steps: [{ t: "sustantivos" }, { ex: "sustantivos" }, { ex: "memory" }] },
    { title: "Adjetivos, verbos y adverbios", level: "B2", desc: "-ful, -ous, -ive, -able; -en, -ise, -ify; -ly", steps: [{ t: "adjetivos" }, { ex: "adjetivos" }, { t: "verbos" }, { ex: "verbos-adv" }, { ex: "prefijos" }] },
    { title: "Prefijos negativos", level: "B2", desc: "un-, in-, im-, il-, ir-, dis-, mis-, non-", steps: [{ t: "negativos" }, { ex: "negativos" }, { ex: "negativos-typed" }] },
    { title: "Ortografía y familias", level: "B2", desc: "decide → decision → indecisive", steps: [{ t: "ortografia" }, { ex: "familias" }, { ex: "familia-drill" }] },
    { title: "Trampas del español", level: "B2", desc: "responsible, comfortable, independent", steps: [{ t: "trampas" }, { ex: "ortografia" }, { ex: "trampas" }] },
    { title: "Pronunciación", level: "B2", desc: "El acento se mueve: PHOtograph, phoTOgraphy", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Formato Part 3 de First", steps: [{ ex: "cloze-b2" }, { ex: "intruso" }, { ex: "gemelas" }] },
    { title: "Derivaciones avanzadas", level: "C1", desc: "-proof, -wise, counter-, compuestos", steps: [{ t: "avanzado" }, { ex: "avanzado" }, { ex: "compuestos" }, { ex: "ordena" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "cloze-c1" }, { ex: "kwt-c1" }, { ex: "escribe" }, { ex: "redacta-informe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "entrevista", icon: "💼", title: "La entrevista de trabajo", desc: "Cinco respuestas sin una sola palabra mal formada.",
      steps: [{ ex: "historia" }] },
    { id: "corrector", icon: "🔧", title: "El corrector de anuncios", desc: "Una agencia te contrata para revisar textos escritos por hispanohablantes.",
      steps: [
        { say: "Bienvenido a la <b>agencia</b>. Primero, calienta: une cada verbo con su sustantivo." },
        { ex: "familias" },
        { say: "Ahora los textos del cliente. Cada frase tiene una palabra mal formada." },
        { ex: "ortografia" },
        { say: "El cliente dicta en castellano. Cuidado con los cognados." },
        { ex: "trampas" },
        { say: "Última prueba: sesenta segundos contra el reloj." },
        { ex: "contrarreloj" },
        { say: "Textos impecables. La agencia te ofrece un contrato fijo." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "cloze-b2" }, { ex: "cloze-c1" }, { ex: "kwt-c1" }] }
});
