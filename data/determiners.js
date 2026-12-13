/* Unidad: Artículos, determinantes y concordancia (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 68-91; Destination B2.
   Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "determiners",
  title: "Articles, determiners & agreement",
  subtitle: "Artículos, contables e incontables y concordancia",
  block: "Palabra",
  icon: "🔢",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    advice: "ədˈvaɪs", furniture: "ˈfɜːnɪtʃə", research: "rɪˈsɜːtʃ", evidence: "ˈevɪdəns", either: "ˈaɪðə",
    neither: "ˈnaɪðə", whole: "həʊl", society: "səˈsaɪəti", police: "pəˈliːs", knowledge: "ˈnɒlɪdʒ",
    luggage: "ˈlʌɡɪdʒ", majority: "məˈdʒɒrəti", hospital: "ˈhɒspɪtl", university: "ˌjuːnɪˈvɜːsəti"
  },

  theory: [
    { id: "cero", level: "B2", title: "Hablar en general: sin artículo", html: `
      <p>En español generalizamos con artículo: «<b>la</b> gente», «<b>la</b> sociedad», «<b>la</b> vida», «<b>los</b> perros». En inglés, para hablar de algo <b>en general</b>, el plural y el incontable van <b>sin artículo</b>.</p>
      <table class="grid">
        <tr><th>En general (sin the)</th><th>Concreto (con the)</th></tr>
        <tr><td><span class="en"><b>People</b> are worried about prices.</span></td><td><span class="en"><b>The people</b> in my building are very friendly.</span></td></tr>
        <tr><td><span class="en"><b>Life</b> is too short.</span></td><td><span class="en"><b>The life</b> of a nurse is hard.</span></td></tr>
        <tr><td><span class="en"><b>Society</b> has changed a lot.</span></td><td><span class="en"><b>The society</b> we live in today…</span></td></tr>
        <tr><td><span class="en">I love <b>dogs</b>.</span> / <span class="en"><b>Technology</b> moves fast.</span></td><td><span class="en">I love <b>the dog</b> next door.</span></td></tr>
      </table>
      <p>La pista: si la frase sigue siendo verdad sin señalar un grupo concreto (sin <i>of…</i>, <i>in…</i>, <i>that…</i> detrás), quita el <i>the</i>.</p>` },
    { id: "aan", level: "B2", title: "a / an y los artículos que se nos olvidan", html: `
      <ul>
        <li>Un contable singular <b>nunca va solo</b>: <span class="en">She's <b>an</b> engineer.</span> (no <s>She's engineer</s>). Las profesiones llevan <i>a/an</i>.</li>
        <li><b>a</b> o <b>an</b> según el <b>sonido</b>, no la letra: <span class="en">a university, a European country, an hour, an MBA</span>.</li>
        <li>Muchas expresiones llevan <i>a</i> aunque el español no: <span class="en"><b>a</b> wide variety of, <b>a</b> lot of, <b>a</b> great deal of, what <b>a</b> shame, half <b>an</b> hour, twice <b>a</b> week</span>.</li>
        <li>Al revés: nada de <s>a</s> delante de incontables: <s>a good advice</s>, <s>a bad weather</s>.</li>
      </ul>` },
    { id: "contables", level: "B2", title: "Contables e incontables: las trampas", html: `
      <p>Estas palabras son contables en español pero <b>incontables</b> en inglés: sin plural, sin <i>a/an</i>, verbo en singular.</p>
      <table class="grid">
        <tr><th>Incontable</th><th>Para contar</th></tr>
        <tr><td><span class="en">advice</span></td><td><span class="en">a piece of advice, some advice</span></td></tr>
        <tr><td><span class="en">information</span></td><td><span class="en">a piece of information</span></td></tr>
        <tr><td><span class="en">news</span> (verbo en singular)</td><td><span class="en">a piece of news. The news <b>is</b> good.</span></td></tr>
        <tr><td><span class="en">furniture, luggage, equipment</span></td><td><span class="en">a piece of furniture, a chair</span></td></tr>
        <tr><td><span class="en">research, evidence, knowledge, progress</span></td><td><span class="en">a study, a piece of evidence</span></td></tr>
        <tr><td><span class="en">effort, work, homework, traffic</span></td><td><span class="en">a lot of effort, a job, a task</span></td></tr>
      </table>
      <p>Tu calco más frecuente: <s>many efforts</s> → <span class="en">much effort / a lot of effort</span>.</p>` },
    { id: "cuantificadores", level: "B2", title: "much, many, few, little, some, any, no", html: `
      <table class="grid">
        <tr><th>Con contables (plural)</th><th>Con incontables</th></tr>
        <tr><td><span class="en">many, (a) few, fewer, a number of</span></td><td><span class="en">much, (a) little, less, an amount of</span></td></tr>
      </table>
      <ul>
        <li><b>a few / a little</b> = algunos, un poco (positivo). <b>few / little</b> = pocos, casi nada (negativo).<br><span class="en">I have <b>a few</b> friends here, so I'm fine.</span> / <span class="en"><b>Few</b> people understood the joke.</span></li>
        <li><i>much</i> y <i>many</i> suenan formales en afirmativa: mejor <span class="en">a lot of</span>. En negativa y pregunta, normales: <span class="en">I don't have much time.</span></li>
        <li><b>some</b> en afirmativas y ofrecimientos; <b>any</b> en negativas, preguntas y «cualquiera»; <b>no</b> = not any: <span class="en">There's <b>no</b> milk.</span> = <span class="en">There isn't <b>any</b> milk.</span> Nunca doble negación: <s>There isn't no milk</s>.</li>
      </ul>` },
    { id: "each", level: "B2", title: "each, every, all, both, either, neither", html: `
      <ul>
        <li><b>each / every</b> + singular y verbo en singular: <span class="en">Every student <b>has</b> a laptop.</span> <i>each</i> mira uno a uno (y vale para dos); <i>every</i> mira al grupo (tres o más).</li>
        <li><b>all</b> + plural o incontable: <span class="en">All the students <b>have</b>…</span> <span class="en">all day</span> = todo el día; <span class="en">every day</span> = cada día.</li>
        <li><b>both</b> = los dos; <b>either</b> = uno u otro, cualquiera de los dos; <b>neither</b> = ninguno de los dos.</li>
        <li><span class="en"><b>Neither</b> of my parents <b>speaks</b> English.</span> Con <i>neither of</i> el verbo va en singular en registro formal; en conversación también se oye el plural.</li>
        <li>Nada de doble negación: <s>I don't like neither</s> → <span class="en">I don't like either</span> / <span class="en">I like neither</span>.</li>
      </ul>` },
    { id: "concordancia", level: "B2", title: "Concordancia: people are, everyone is", html: `
      <p>Aquí está tu error estrella: en español «la gente» es singular, pero <b>people es plural</b>.</p>
      <table class="grid">
        <tr><th>Plural</th><th>Singular</th></tr>
        <tr><td><span class="en">people <b>are</b>, people who <b>speak</b>, the police <b>are</b>, my clothes <b>are</b></span></td><td><span class="en">everyone <b>is</b>, everybody <b>knows</b>, nobody <b>has</b>, news <b>is</b>, maths <b>is</b>, the economy <b>is</b></span></td></tr>
      </table>
      <ul>
        <li>El pronombre también concuerda: <span class="en">most of the women who cover <b>their</b> faces</span> (no <s>covers her face</s>).</li>
        <li>Tras <i>everyone</i>, el posesivo neutro es <b>their</b>: <span class="en">Everyone has <b>their</b> own opinion.</span></li>
        <li><b>a number of</b> + plural: <span class="en">A number of students <b>have</b> complained.</span> (= varios). <b>the number of</b> + singular: <span class="en">The number of students <b>has</b> fallen.</span> (= la cifra).</li>
      </ul>` },
    { id: "posesivos", level: "B2", title: "Posesivos: 's, of mine, my wife and I", html: `
      <ul>
        <li>Personas y animales con <b>'s</b>: <span class="en">my sister<b>'s</b> car, my parents<b>'</b> house, the children<b>'s</b> toys</span>. Cosas con <b>of</b>: <span class="en">the end <b>of</b> the film</span>. Tiempo y organizaciones admiten 's: <span class="en">yesterday's meeting, the company's profits</span>.</li>
        <li>«Un amigo mío» → <span class="en">a friend <b>of mine</b></span>, no <s>a friend of me</s>. Igual: <span class="en">some friends of <b>his</b>, a colleague of <b>hers</b>, a cousin of <b>ours</b></span>.</li>
        <li>Partes del cuerpo y ropa llevan posesivo, no artículo: <span class="en">I broke <b>my</b> arm.</span> (no <s>the arm</s>).</li>
        <li>Cortesía: la otra persona primero y <b>I</b> al final: <span class="en"><b>My wife and I</b> had dinner.</span> (no <s>I and my wife</s>).</li>
      </ul>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: the, a y las palabras trampa", html: `
      <table class="grid">
        <tr><th>Escrito</th><th>Suena</th><th>Fíjate</th></tr>
        <tr><td><span class="en">the book</span> <button class="spk" data-say="the book">🔊</button></td><td>/ðə/</td><td>Ante consonante, débil y corto.</td></tr>
        <tr><td><span class="en">the end</span> <button class="spk" data-say="the end">🔊</button></td><td>/ði/</td><td>Ante sonido vocálico, /ði/ (en habla rápida también /ðə/).</td></tr>
        <tr><td><span class="en">a university</span> <button class="spk" data-say="a university">🔊</button></td><td>/ə ˌjuːnɪ-/</td><td>Empieza por /j/: a, no an.</td></tr>
        <tr><td><span class="en">an hour</span> <button class="spk" data-say="an hour">🔊</button></td><td>/ən aʊə/</td><td>La h no suena: an.</td></tr>
      </table>
      <table class="grid">
        <tr><th>Palabra</th><th>Cuidado con</th></tr>
        <tr><td><span class="en">advice</span> <button class="spk" data-say="advice">🔊</button> / <span class="en">advise</span> <button class="spk" data-say="advise">🔊</button></td><td>Nombre con /s/; verbo con /z/.</td></tr>
        <tr><td><span class="en">furniture</span> <button class="spk" data-say="furniture">🔊</button></td><td>Acento en la primera: FUR-ni-ture.</td></tr>
        <tr><td><span class="en">research</span> <button class="spk" data-say="research">🔊</button></td><td>En británico, acento en la segunda: re-SEARCH.</td></tr>
        <tr><td><span class="en">either</span> <button class="spk" data-say="either">🔊</button> / <span class="en">neither</span> <button class="spk" data-say="neither">🔊</button></td><td>/ˈaɪðə/ en británico; /ˈiːðər/ en americano. Las dos valen.</td></tr>
        <tr><td><span class="en">people are</span> <button class="spk" data-say="People are friendly here.">🔊</button></td><td>Une la /l/ con <i>are</i>: «peopl-are».</td></tr>
        <tr><td><span class="en">clothes</span> <button class="spk" data-say="My clothes are wet.">🔊</button></td><td>/kləʊðz/, casi /kləʊz/. No /klaʊdz/ (clouds).</td></tr>
      </table>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "instituciones", level: "C1", title: "go to hospital, at university: el artículo que desaparece", html: `
      <p>Con instituciones, si vamos por su <b>función</b> (curarnos, estudiar, rezar, cumplir condena) no hay artículo. Si vamos al <b>edificio</b> por otro motivo, sí.</p>
      <ul>
        <li><span class="en">She's <b>in hospital</b> with pneumonia.</span> / <span class="en">I went to <b>the hospital</b> to visit her.</span></li>
        <li><span class="en">He's <b>at university</b>.</span> (estudia) / <span class="en">The conference is at <b>the university</b>.</span></li>
        <li>Igual con <span class="en">school, church, prison, bed, work, home</span>: <span class="en">go to bed, be at work, go home</span> (sin <i>to</i>).</li>
        <li>Ojo: el inglés americano dice <span class="en">in the hospital</span>; en británico, <span class="en">in hospital</span>.</li>
      </ul>` },
    { id: "c1cuant", level: "C1", title: "Cuantificadores formales y nombres colectivos", html: `
      <ul>
        <li><b>a great deal of / a large amount of</b> + incontable: <span class="en">a great deal of effort</span>. <b>a large number of</b> + plural: <span class="en">a large number of complaints</span>.</li>
        <li><b>the majority of / most of / half of / 20% of</b>: el verbo concuerda con lo que sigue a <i>of</i>: <span class="en">The majority of voters <b>were</b> undecided.</span> / <span class="en">Half of the money <b>was</b> lost.</span></li>
        <li>Nombres colectivos (<i>team, government, staff, family, audience</i>): en británico, plural si piensas en las personas y singular si piensas en la institución: <span class="en">The team <b>are</b> celebrating.</span> / <span class="en">The team <b>is</b> top of the league.</span></li>
        <li><b>police, staff</b> (personal), <b>cattle</b> van casi siempre en plural: <span class="en">The police <b>have</b> arrested two men.</span></li>
        <li><b>none of</b> + plural: singular en registro formal, plural en el habla. <b>each of</b> + plural: singular.</li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["People are worried about the future.", "Life is unfair.", "Technology changes how we work."],
          q: "Hablan de la gente, la vida y la tecnología en general. ¿Qué artículo llevan?",
          o: ["Ninguno", "the", "a"], c: 0,
          why: "Para generalizar con plurales e incontables, el inglés no usa artículo." },
        { ex: ["She gave me some useful advice.", "The news is terrible.", "We need more information."],
          q: "¿Qué tienen en común advice, news e information?",
          o: ["Son incontables: sin plural ni a/an", "Son siempre plurales", "Solo se usan con the"], c: 0,
          why: "Son contables en español, pero incontables en inglés." },
        { ex: ["People are friendly here.", "The police are investigating.", "Everyone is tired."],
          q: "¿Cuál de estas palabras es singular en inglés?",
          o: ["everyone", "people", "police"], c: 0,
          why: "people y police son plurales; everyone, singular." }
      ] },

    { id: "articulos", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "the, a/an o nada",
      options: ["the", "a / an", "— (nada)"],
      items: [
        { q: "___ people usually have dinner later in Spain than in the UK.", c: 2, why: "Generalización sobre la gente: sin artículo." },
        { q: "___ people I met at the conference were very helpful.", c: 0, why: "Grupo concreto, definido por I met…: the." },
        { q: "My brother is ___ architect.", c: 1, why: "Profesión con contable singular: an architect." },
        { q: "___ life is too short to drink bad coffee.", c: 2, why: "La vida en general: life." },
        { q: "We don't have ___ wide variety of products.", c: 1, why: "a wide variety of: la expresión lleva a." },
        { q: "___ society needs to talk more about mental health.", c: 2, why: "La sociedad en general: society." },
        { q: "Can you pass me ___ salt, please?", c: 0, why: "La sal que está en la mesa, la que los dos vemos." },
        { q: "It takes ___ hour to get there.", c: 1, why: "La h de hour no suena: an hour." }
      ] },

    { id: "general-typed", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "La gente, la vida, la sociedad",
      intro: "Traduce al inglés. Ojo con el artículo y con la concordancia.",
      items: [
        { src: "La gente está harta de los políticos.", a: ["people are (fed up with|sick of|tired of) politicians"], show: "People are fed up with politicians.", why: "Sin the en los dos sitios, y people are." },
        { src: "La vida en una gran ciudad es cara.", a: ["life in a (big|large) city is (expensive|costly)"], show: "Life in a big city is expensive.", why: "Life en general, aunque lleve complemento genérico." },
        { src: "Me encantan los gatos.", a: ["i (love|really like|adore) cats"], show: "I love cats.", why: "Plural en general: sin the." },
        { src: "La gente que habla dos idiomas tiene ventaja.", a: ["people who (speak|can speak) two languages (have|has got|have got) an advantage"], show: "People who speak two languages have an advantage.", why: "people who speak… have, todo en plural." },
        { src: "La tecnología ha cambiado la sociedad.", a: ["technology (has changed|changed) society"], show: "Technology has changed society.", why: "Dos abstractos generales: sin artículo." },
        { src: "Mi hermana es enfermera.", a: ["my sister is a nurse"], show: "My sister is a nurse.", why: "Profesión: a nurse." }
      ] },

    { id: "incontables", type: "mcq", icon: "🧮", label: "Elige", level: "B2",
      title: "Contables e incontables",
      items: [
        { q: "Can I give you ___ ?", o: ["some advice", "an advice", "some advices", "a advice"], c: 0, why: "advice es incontable: some advice o a piece of advice." },
        { q: "The news ___ really good today.", o: ["is", "are", "were", "have been"], c: 0, why: "news es incontable y singular, aunque acabe en -s." },
        { q: "We bought some new ___ for the flat.", o: ["furniture", "furnitures", "furniture pieces of", "a furniture"], c: 0, why: "furniture no tiene plural." },
        { q: "There isn't enough ___ to prove he did it.", o: ["evidence", "evidences", "an evidence", "proofs"], c: 0, why: "evidence es incontable." },
        { q: "She's done a lot of ___ on climate change.", o: ["research", "researches", "a research", "investigations"], c: 0, why: "research es incontable; investigation suena a policía." },
        { q: "You've made ___ effort with your pronunciation.", o: ["a lot of", "many", "a few", "several"], c: 0, why: "effort suele ser incontable: much effort o a lot of effort." },
        { q: "I need ___ information about the course.", o: ["more", "many", "an", "a few"], c: 0, why: "more vale con incontables; many y a few no." }
      ] },

    { id: "cuantos", type: "mcq", icon: "⚖️", label: "Elige", level: "B2",
      title: "much, many, few, little, a few, a little",
      items: [
        { q: "How ___ money did you spend?", o: ["much", "many", "few", "lot"], c: 0, why: "money es incontable: how much." },
        { q: "How ___ people came to the party?", o: ["many", "much", "little", "lot of"], c: 0, why: "people es contable plural." },
        { q: "Don't worry, we've still got ___ time. Let's have a coffee.", o: ["a little", "little", "a few", "few"], c: 0, why: "a little = algo, suficiente (positivo), con incontable." },
        { q: "The film was so bad that ___ people stayed until the end.", o: ["few", "a few", "little", "a little"], c: 0, why: "few = casi nadie (negativo), con contable." },
        { q: "I've got ___ friends in London, so I won't be alone.", o: ["a few", "few", "a little", "much"], c: 0, why: "a few = algunos (positivo)." },
        { q: "There's ___ hope of finding survivors now.", o: ["little", "a little", "few", "a few"], c: 0, why: "little = muy poca (negativo), incontable." },
        { q: "There are ___ cars in the city centre than before.", o: ["fewer", "less", "little", "much"], c: 0, why: "Contables: fewer. less, con incontables (aunque se oye less en el habla)." }
      ] },

    { id: "someany", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "some, any, no",
      intro: "Escribe some, any o no (o un compuesto: something, anyone, nobody…).",
      items: [
        { pre: "Would you like", hint: "some/any", post: "tea?", a: ["some"], show: "some", why: "Ofrecimiento: some, aunque sea pregunta." },
        { pre: "There isn't", hint: "some/any/no", post: "milk left.", a: ["any"], show: "any", why: "Negativa con isn't: any. (No sería doble negación.)" },
        { pre: "There's", hint: "some/any/no", post: "milk left. We need to buy some.", a: ["no"], show: "no", why: "no = not any, con verbo afirmativo." },
        { pre: "I didn't see", hint: "-one/-body", post: "at the office.", a: ["anyone|anybody"], show: "anyone", why: "Negativa: anyone. Con nobody, el verbo sería afirmativo: I saw nobody." },
        { pre: "You can come", hint: "-time", post: "you like.", a: ["any ?time"], show: "any time", why: "any = cualquier: any time / anytime." },
        { pre: "", hint: "-body", post: "knows the answer. It's a mystery.", a: ["nobody|no one|no-one"], show: "Nobody", why: "Nadie + verbo afirmativo en singular: nobody knows." }
      ] },

    { id: "each-every", type: "mcq", icon: "🔀", label: "Elige", level: "B2",
      title: "each, every, all, both, either, neither",
      items: [
        { q: "___ student has to bring a laptop.", o: ["Every", "All", "Both", "Most"], c: 0, why: "every + singular, verbo singular." },
        { q: "I worked ___ day yesterday and I'm exhausted.", o: ["all", "every", "each", "whole"], c: 0, why: "all day = todo el día; every day = cada día." },
        { q: "My parents ___ live in Madrid.", o: ["both", "either", "neither", "each"], c: 0, why: "both = los dos, delante del verbo principal." },
        { q: "I can meet on Monday or Tuesday. ___ day is fine.", o: ["Either", "Both", "Neither", "All"], c: 0, why: "Either + singular = cualquiera de los dos." },
        { q: "___ of my sisters speaks German, so we asked a neighbour to help.", o: ["Neither", "Either", "Both", "None"], c: 0, why: "Ninguna de las dos: neither (none es para tres o más)." },
        { q: "I don't like ___ of them.", o: ["either", "neither", "both", "none"], c: 0, why: "Con verbo negativo, either. I like neither of them también vale." },
        { q: "The teacher spoke to ___ student individually.", o: ["each", "all", "both", "every of"], c: 0, why: "each: uno a uno. Nunca every of (sería every one of)." }
      ] },

    { id: "concordancia-mcq", type: "mcq", icon: "🤝", label: "Concordancia", level: "B2",
      title: "¿Singular o plural?",
      items: [
        { q: "How ___ the people in your village?", o: ["are", "is", "does", "has"], c: 0, why: "people es plural: how are the people…?" },
        { q: "People who ___ two languages earn more.", o: ["speak", "speaks", "is speaking", "has spoken"], c: 0, why: "El relativo concuerda con people: speak." },
        { q: "Everyone ___ to have an opinion about it.", o: ["seems", "seem", "are seeming", "have seemed"], c: 0, why: "everyone es singular." },
        { q: "The police ___ looking for two men.", o: ["are", "is", "was", "has been"], c: 0, why: "police siempre en plural." },
        { q: "A number of students ___ complained about the exam.", o: ["have", "has", "is", "was"], c: 0, why: "a number of = varios: plural." },
        { q: "The number of tourists ___ doubled since 2010.", o: ["has", "have", "are", "were"], c: 0, why: "the number = la cifra: singular." },
        { q: "My clothes ___ still wet.", o: ["are", "is", "was", "has been"], c: 0, why: "clothes solo existe en plural." },
        { q: "Maths ___ my worst subject at school.", o: ["was", "were", "are", "have been"], c: 0, why: "Asignaturas en -s (maths, physics) van en singular." }
      ] },

    { id: "concordancia-typed", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "El verbo y el pronombre que concuerdan",
      intro: "Escribe la forma correcta. Puedes usar contracciones.",
      items: [
        { pre: "Most of the women", hint: "cover", post: "their faces in the photo.", a: ["cover"], show: "cover", why: "women es plural: cover, y their faces." },
        { pre: "Everyone has to bring", hint: "posesivo", post: "own lunch.", a: ["their|his or her"], show: "their", why: "Tras everyone, their es el posesivo natural." },
        { pre: "People in my town", hint: "be", post: "very proud of their football team.", a: ["are"], show: "are", why: "people + are." },
        { pre: "Nobody", hint: "know", post: "where she went.", a: ["knows"], show: "knows", why: "nobody es singular: knows." },
        { pre: "The news", hint: "be", post: "on at nine.", a: ["is"], show: "is", why: "news es singular." },
        { pre: "Each of the rooms", hint: "have", post: "a balcony.", a: ["has"], show: "has", why: "each of + plural lleva verbo en singular." }
      ] },

    { id: "posesivos", type: "typed", icon: "🔑", label: "Del español", level: "B2", lenient: true,
      title: "Un amigo mío y otros posesivos",
      intro: "Traduce al inglés.",
      items: [
        { src: "Un amigo mío vive en Dublín.", a: ["a friend of mine lives in dublin"], show: "A friend of mine lives in Dublin.", why: "a friend of mine, no of me." },
        { src: "Mi mujer y yo cenamos fuera.", a: ["my wife and i (had dinner|ate|went out for dinner|dined) out", "my wife and i (went out for dinner|had dinner out|ate out)"], show: "My wife and I had dinner out.", why: "La otra persona primero; I al final." },
        { src: "Unos amigos suyos (de él) vinieron a la boda.", a: ["some friends of his came to the wedding"], show: "Some friends of his came to the wedding.", why: "of his, no of him." },
        { src: "El coche de mis padres es viejo.", a: ["my parents ?'? car is old"], show: "My parents' car is old.", why: "Plural en -s: solo apóstrofo." },
        { src: "Me he roto el brazo.", a: ["i (have broken|broke) my arm"], show: "I've broken my arm.", why: "Partes del cuerpo: posesivo, no the." },
        { src: "La reunión de ayer fue muy larga.", a: ["yesterday 's meeting was (very|really) long"], show: "Yesterday's meeting was very long.", why: "Expresiones de tiempo admiten 's." }
      ] },

    { id: "posesivos-mcq", type: "mcq", icon: "🧷", label: "Elige", level: "B2",
      title: "'s, of y the",
      items: [
        { q: "We met at ___ .", o: ["my sister's wedding", "the wedding of my sister's", "my sister wedding", "the my sister's wedding"], c: 0, why: "Persona + 's." },
        { q: "I didn't understand ___ .", o: ["the end of the film", "the film's end of", "the film end", "film's the end"], c: 0, why: "Con cosas, preferimos of." },
        { q: "The ___ toys were all over the floor.", o: ["children's", "childrens'", "childs'", "children"], c: 0, why: "Plural irregular sin -s: children's." },
        { q: "She's a colleague of ___ .", o: ["ours", "us", "our", "we"], c: 0, why: "of + pronombre posesivo: of ours." },
        { q: "He hurt ___ while playing tennis.", o: ["his back", "the back", "back", "the his back"], c: 0, why: "Partes del cuerpo: posesivo." }
      ] },

    { id: "pron-oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "People are friendly here.", o: ["People are friendly here.", "People is friendly here.", "The people are friendly here."], c: 0, why: "Escucha la unión «peopl-are» sin artículo delante." },
        { say: "She gave me some advice.", o: ["She gave me some advice.", "She gave me some advise.", "She gave me an advice."], c: 0, why: "advice termina en /s/." },
        { say: "I'll be there in an hour.", o: ["I'll be there in an hour.", "I'll be there in a hour.", "I'll be there in hour."], c: 0, why: "an se une a hour: «a-naʊə»." },
        { say: "My clothes are wet.", o: ["My clothes are wet.", "My clouds are wet.", "My close is wet."], c: 0, why: "clothes /kləʊðz/, no /klaʊdz/." },
        { say: "Neither of them came.", o: ["Neither of them came.", "Either of them came.", "Each of them came."], c: 0, why: "La /n/ inicial de neither." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa.",
      items: [
        { say: "The news is good.", a: ["the news is good"], show: "The news is good.", why: "news + is." },
        { say: "A friend of mine is a teacher.", a: ["a friend of mine is a teacher"], show: "A friend of mine is a teacher.", why: "of mine y a teacher." },
        { say: "Everyone has their own opinion.", a: ["everyone has their own opinion"], show: "Everyone has their own opinion.", why: "everyone has… their." },
        { say: "We bought a piece of furniture.", a: ["we bought a piece of furniture"], show: "We bought a piece of furniture.", why: "furniture: acento en FUR." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "How is the people in your town?", wrong: [1], fix: "How are the people in your town?", why: "people es plural." },
        { s: "People who speaks English find jobs easily.", wrong: [2], fix: "People who speak English find jobs easily.", why: "who se refiere a people: speak." },
        { s: "She gave me a very useful advice.", wrong: [3], fix: "She gave me some very useful advice.", why: "advice es incontable: sin a." },
        { s: "He is a friend of me from university.", wrong: [5], fix: "He is a friend of mine from university.", why: "a friend of mine." },
        { s: "I and my wife went to Lisbon.", wrong: [0, 1, 2, 3], fix: "My wife and I went to Lisbon.", why: "My wife and I: la otra persona primero." },
        { s: "The life is too short to worry.", wrong: [0], fix: "Life is too short to worry.", why: "La vida en general: sin the." },
        { s: "We don't have wide variety of products.", wrong: [3], fix: "We don't have a wide variety of products.", why: "a wide variety of." },
        { s: "You have made many efforts this year.", wrong: [3, 4], fix: "You have made a lot of effort this year.", why: "effort suele ser incontable." },
        { s: "Everyone in the office are on holiday.", wrong: [4], fix: "Everyone in the office is on holiday.", why: "everyone es singular." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "There isn't any sugar in the cupboard.", key: "NO", pre: "There", post: "in the cupboard.", a: ["is no sugar"], show: "is no sugar", why: "not any = no, con verbo afirmativo." },
        { src: "My two brothers are both vegetarians.", key: "NEITHER", pre: "", post: "eats meat.", a: ["neither of my brothers"], show: "Neither of my brothers", why: "Ninguno de los dos: neither of + verbo singular." },
        { src: "Only a few people came to the talk.", key: "MANY", pre: "", post: "came to the talk.", a: ["not (very )?many people"], show: "Not many people", why: "few = not many." },
        { src: "She told me something useful about the course.", key: "PIECE", pre: "She gave me", post: "about the course.", a: ["a (useful )?piece of (useful )?(information|advice)"], show: "a useful piece of information", why: "information se cuenta con a piece of." },
        { src: "Tom is one of my friends.", key: "MINE", pre: "Tom is", post: ".", a: ["a friend of mine"], show: "a friend of mine", why: "one of my friends = a friend of mine." },
        { src: "Every guest received a gift.", key: "EACH", pre: "", post: "received a gift.", a: ["each guest|each of the guests|each one of the guests"], show: "Each guest", why: "every / each + singular." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿En cuál tiene amigos suficientes?", o: ["I have few friends here.", "I have a few friends here."], c: 1, why: "a few = algunos, positivo." },
        { q: "¿En cuál está ingresada?", o: ["She's in hospital.", "She's at the hospital."], c: 0, why: "in hospital = como paciente; at the hospital puede ser de visita." },
        { q: "¿Cuál habla de la cifra?", o: ["A number of people have left.", "The number of people has fallen."], c: 1, why: "the number = la cifra." },
        { q: "¿Cuál habla de las personas del equipo?", o: ["The team is top of the league.", "The team are arguing among themselves."], c: 1, why: "Plural británico: las personas." },
        { q: "¿Cuál habla de la gente en general?", o: ["The people want change.", "People want change."], c: 1, why: "Sin the: generalización. The people puede ser «el pueblo» o un grupo concreto." },
        { q: "¿En cuál estudia allí?", o: ["My son is at university.", "My son is at the university."], c: 0, why: "Sin artículo: es estudiante." }
      ] },

    { id: "instituciones", type: "mcq", icon: "🏥", label: "Elige", level: "C1",
      title: "hospital, university, prison, church",
      options: ["the", "— (nada)"],
      items: [
        { q: "My grandfather has been in ___ hospital for a week.", c: 1, why: "Como paciente: in hospital (británico)." },
        { q: "I went to ___ hospital to visit him.", c: 0, why: "De visita: el edificio." },
        { q: "She went to ___ university in Edinburgh.", c: 1, why: "Estudió allí: go to university." },
        { q: "There's a concert at ___ church on Sunday.", c: 0, why: "Vamos al edificio por un concierto, no a misa." },
        { q: "He spent ten years in ___ prison.", c: 1, why: "Cumplió condena: in prison." },
        { q: "I'm tired. I'm going to ___ bed.", c: 1, why: "go to bed, sin artículo." }
      ] },

    { id: "c1cuant", type: "mcq", icon: "📊", label: "Elige", level: "C1",
      title: "a great deal of, the majority of, colectivos",
      items: [
        { q: "The project required a great ___ of effort.", o: ["deal", "number", "many", "lot of"], c: 0, why: "a great deal of + incontable." },
        { q: "A large ___ of complaints were received.", o: ["number", "amount", "deal", "quantity of"], c: 0, why: "Contable plural: a large number of." },
        { q: "The majority of respondents ___ satisfied with the service.", o: ["were", "was", "is", "has been"], c: 0, why: "El verbo concuerda con respondents (plural)." },
        { q: "Half of the money ___ spent on advertising.", o: ["was", "were", "are", "have been"], c: 0, why: "money es incontable: singular." },
        { q: "The staff ___ unhappy about the new rota.", o: ["are", "is", "has", "was being"], c: 0, why: "staff (personal) va en plural en británico (en EE. UU. se oye is)." },
        { q: "The government ___ announced a new tax.", o: ["has", "have", "Both are possible", "are"], c: 2, why: "Colectivo: en británico, singular y plural son posibles." },
        { q: "Twenty per cent of the population ___ over 65.", o: ["is", "are", "were", "have"], c: 0, why: "population en singular: is." }
      ] },

    { id: "c1-typed", type: "typed", icon: "🔑", label: "Transformación", level: "C1", exam: "C1 Advanced · Use of English Part 4",
      title: "Cuantificadores en registro formal",
      intro: "Completa con entre tres y seis palabras, incluida la palabra clave.",
      items: [
        { src: "Most of the students passed the exam.", key: "MAJORITY", pre: "The", post: "the exam.", a: ["majority of (the )?students passed"], show: "majority of the students passed", why: "the majority of + plural." },
        { src: "She has put a lot of work into this report.", key: "DEAL", pre: "She has put", post: "into this report.", a: ["a (great|good) deal of work"], show: "a great deal of work", why: "a great deal of + incontable." },
        { src: "Fewer people are buying newspapers now.", key: "NUMBER", pre: "The", post: "newspapers is falling.", a: ["number of people (buying|who buy|who are buying)"], show: "number of people buying", why: "the number of + verbo singular." },
        { src: "He was taken to hospital as a patient last night.", key: "ADMITTED", pre: "He", post: "last night.", a: ["was admitted (to|into) hospital"], show: "was admitted to hospital", why: "admitted to hospital, sin artículo (británico)." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["People in big cities are often stressed."], why: "Sin the y con are." },
        { a: ["Can you give me a piece of advice?"], why: "a piece of + incontable." },
        { a: ["Neither of my parents speaks English."], why: "neither of + verbo singular." },
        { a: ["A friend of mine is in hospital."], why: "of mine; in hospital sin the: está ingresado." },
        { a: ["The number of students has fallen."], why: "the number of + singular." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es incontable en inglés?", o: ["suggestion", "advice", "furniture", "luggage"], c: 0, why: "a suggestion, two suggestions." },
        { q: "¿Cuál NO es correcta?", o: ["The news are bad.", "The news is bad.", "That's bad news.", "I've got some news."], c: 0, why: "news: singular." },
        { q: "¿Cuál NO es correcta?", o: ["a friend of me", "a friend of mine", "my friend", "one of my friends"], c: 0, why: "of + pronombre posesivo." },
        { q: "¿Cuál NO es correcta?", o: ["Every students passed.", "All the students passed.", "Each student passed.", "Every student passed."], c: 0, why: "every + singular." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "Moving abroad",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "When I moved to Dublin, a friend of {0} gave me a great {1} of advice. \"{2} people here are very friendly,\" she said, \"but nobody {3} going to invite you home on the first day.\" She was right. During the first few weeks I knew very {4} people, and there was {5} one to have lunch with. Now, two years later, the number of friends I have here {6} grown, and {7} of my neighbours knows my name.",
      gaps: [
        { a: ["mine"], show: "mine" },
        { a: ["deal"], show: "deal" },
        { a: ["most|many"], show: "Most" },
        { a: ["is"], show: "is" },
        { a: ["few"], show: "few" },
        { a: ["no"], show: "no" },
        { a: ["has"], show: "has" },
        { a: ["each|every one"], show: "each" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "People is very kind here.", ok: false, fix: "People are very kind here." },
        { s: "The news is on.", ok: true },
        { s: "Can you give me an advice?", ok: false, fix: "Can you give me some advice?" },
        { s: "She's an engineer.", ok: true },
        { s: "He's engineer.", ok: false, fix: "He's an engineer." },
        { s: "The police are coming.", ok: true },
        { s: "Everyone are here.", ok: false, fix: "Everyone is here." },
        { s: "A friend of mine called.", ok: true },
        { s: "Some friends of him came.", ok: false, fix: "Some friends of his came." },
        { s: "I love the dogs.", ok: false, fix: "I love dogs." },
        { s: "We need more information.", ok: true },
        { s: "We bought new furnitures.", ok: false, fix: "We bought new furniture." },
        { s: "My wife and I are tired.", ok: true },
        { s: "Neither of us knows.", ok: true },
        { s: "There isn't no bread.", ok: false, fix: "There isn't any bread." },
        { s: "a university", ok: true },
        { s: "an university", ok: false, fix: "a university" },
        { s: "The number of cars has risen.", ok: true },
        { s: "I've made many efforts.", ok: false, fix: "I've made a lot of effort." },
        { s: "She's in hospital.", ok: true }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "¿Cómo se cuenta?",
      intro: "Encuentra las parejas: cada incontable con su forma de contarlo.",
      pairs: [
        ["advice", "a piece of advice"], ["furniture", "a chair"], ["news", "a piece of news"], ["bread", "a loaf"],
        ["luggage", "a suitcase"], ["research", "a study"], ["work", "a job"], ["evidence", "a piece of evidence"]
      ] },

    { id: "match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada cuantificador con su significado",
      intro: "Toca uno de la izquierda y luego su significado.",
      pairs: [
        ["a few", "algunos (contable)"], ["few", "pocos, casi ninguno"], ["a little", "un poco (incontable)"],
        ["little", "poco, casi nada"], ["neither", "ninguno de los dos"], ["either", "cualquiera de los dos"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Mudanza a Manchester",
      intro: "Acabas de llegar a Manchester y hablas con tu casera. Elige siempre la frase bien construida.",
      nodes: [
        { text: "Tu casera, Mrs Clarke, te pregunta qué te parece la ciudad. Respondes:",
          o: [
            { t: "The people here are really friendly.", ok: true, fb: "«Oh, we try our best, love!»" },
            { t: "The people here is really friendly.", fb: "Sonríe, pero people pide are." },
            { t: "The people here are really friendlies.", fb: "Los adjetivos no tienen plural en inglés." }
          ] },
        { text: "Te ofrece ayuda con el piso. Le pides:",
          o: [
            { t: "Could you give me some advice about furniture?", ok: true, fb: "«Of course. There's a great second-hand shop round the corner.»" },
            { t: "Could you give me some advices about furnitures?", fb: "advice y furniture no tienen plural." },
            { t: "Could you give me an advice about the furniture?", fb: "advice no admite an." }
          ] },
        { text: "Te pregunta por tu familia. Tu mujer llega la semana que viene:",
          o: [
            { t: "My wife and I are going to live here together.", ok: true, fb: "«Lovely! I'll make some room in the shed for your bikes.»" },
            { t: "I and my wife are going to live here together.", fb: "Cortesía inglesa: My wife and I." },
            { t: "Me and my wife is going to live here together.", fb: "Dos sujetos = plural, y en registro cuidado, My wife and I." }
          ] },
        { text: "Mrs Clarke dice que su hijo trabaja en el hospital y su hija estudia en la universidad. Comentas:",
          o: [
            { t: "So one is at the hospital and the other is at university!", ok: true, fb: "«Exactly, and neither of them has time to visit me!»" },
            { t: "So one is in hospital and the other is at the university!", fb: "in hospital suena a que está ingresado." },
            { t: "So both of them are at university hospital!", fb: "Mezclas los dos sitios." }
          ] },
        { text: "Al despediros, quieres decir que tienes algunos amigos en la ciudad:",
          o: [
            { t: "Don't worry, I have a few friends here already.", ok: true, fb: "«Good. Nobody likes being alone.»" },
            { t: "Don't worry, I have few friends here already.", fb: "few suena triste: casi ninguno." },
            { t: "Don't worry, a friends of me live here.", fb: "some friends of mine." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Mrs Clarke te invita a tomar el té el domingo." },
        { max: 2, text: "🎉 Buena primera impresión, con un par de tropiezos." },
        { max: 99, text: "☕ Mrs Clarke te mira con cariño, pero algo confusa. Repasa la teoría." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "La gente de mi ciudad",
      intro: "Escribe cinco o seis frases sobre cómo es la gente donde vives y qué consejos darías a alguien que llega.",
      checklist: [
        "He generalizado sin the: people, life, society.",
        "people siempre con verbo en plural; everyone y nobody en singular.",
        "advice, information, furniture sin plural ni a/an.",
        "He usado a few o a little en sentido positivo.",
        "Reto C1: he incluido the majority of o a great deal of con la concordancia correcta."
      ],
      plan: [
        "Describe a la gente en general (People here are…).",
        "Da dos consejos (a piece of advice, some useful information).",
        "Termina con una cifra o tendencia (The number of… has…)."
      ],
      words: [70, 110],
      model: "People in my city are open and talkative, but life here moves fast and everyone is always in a hurry. If you've just arrived, here's a piece of advice: learn a few words of the local dialect, because people really appreciate it. You'll find a lot of useful information at the town hall. The majority of newcomers find a flat within a month, although the number of affordable flats has fallen recently." },

    { id: "redacta-ensayo", type: "write", icon: "📄", label: "Redacción", level: "B2", exam: "B2 First · Writing Part 1 (ensayo)",
      title: "¿La tecnología nos aísla?",
      genre: "Ensayo", words: [140, 190], minutes: 40,
      task: "Tu profesor te pide un ensayo: «Technology has made people more isolated». Trata la comunicación, el trabajo y una idea propia.",
      plan: [
        "Introducción general sin artículos de más (Technology, people, society).",
        "Párrafo 1: comunicación (a number of / the number of).",
        "Párrafo 2: trabajo (a great deal of, much, few).",
        "Conclusión con tu opinión."
      ],
      useful: ["It is often said that…", "A number of studies have shown…", "The number of people who… has risen.", "On the other hand, few people would…", "All things considered,…"],
      checklist: [
        "Generalizaciones sin the.",
        "people + verbo en plural en todo el texto.",
        "research, evidence, information en singular.",
        "a number of + plural; the number of + singular."
      ],
      model: "It is often said that technology has made people more isolated. While there is some truth in this, I believe the picture is more complex.\n\nFirstly, communication has changed completely. A number of studies have shown that young people spend hours on their phones every day. However, much of that time is spent talking to friends, and the number of people who keep in touch with relatives abroad has risen dramatically.\n\nSecondly, technology has transformed work. Many employees now work from home, which saves a great deal of time but means that few of them see their colleagues regularly. There is evidence that this can affect mental health.\n\nAll things considered, technology is not the problem in itself. Society needs to learn to use it wisely, so that it brings people together rather than keeping them apart.",
      next: "reescríbelo para C1 Advanced con una sección sobre la investigación (research is…)." }
  ],

  path: [
    { title: "Artículos para generalizar", level: "B2", desc: "people, life, society sin the", steps: [{ ex: "descubre", pre: true }, { t: "cero" }, { t: "aan" }, { ex: "articulos" }, { ex: "general-typed" }] },
    { title: "Contables e incontables", level: "B2", desc: "advice, news, furniture, research", steps: [{ t: "contables" }, { ex: "incontables" }, { ex: "memory" }] },
    { title: "Cuantificadores", level: "B2", desc: "much, many, few, little, some, any, no", steps: [{ t: "cuantificadores" }, { ex: "cuantos" }, { ex: "someany" }, { ex: "match" }] },
    { title: "each, every, both, either", level: "B2", desc: "Distributivos", steps: [{ t: "each" }, { ex: "each-every" }] },
    { title: "Concordancia", level: "B2", desc: "people are, everyone is, the number of", steps: [{ t: "concordancia" }, { ex: "concordancia-mcq" }, { ex: "concordancia-typed" }] },
    { title: "Posesivos", level: "B2", desc: "'s, of mine, my wife and I", steps: [{ t: "posesivos" }, { ex: "posesivos-mcq" }, { ex: "posesivos" }] },
    { title: "Pronunciación", level: "B2", desc: "the, a/an y palabras trampa", steps: [{ t: "pron" }, { ex: "pron-oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "kwt-b2" }, { ex: "redacta-ensayo" }] },
    { title: "Instituciones", level: "C1", desc: "in hospital, at university", steps: [{ t: "instituciones" }, { ex: "instituciones" }, { ex: "gemelas" }] },
    { title: "Cuantificadores formales y colectivos", level: "C1", desc: "a great deal of, the majority of, the team are", steps: [{ t: "c1cuant" }, { ex: "c1cuant" }, { ex: "c1-typed" }, { ex: "ordena" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "manchester", icon: "🏠", title: "Mudanza a Manchester", desc: "Cinco frases para causar buena impresión a tu casera.",
      steps: [{ ex: "historia" }] },
    { id: "editor", icon: "🖊️", title: "El corrector de concordancias", desc: "Una revista te pide revisar las colaboraciones de sus lectores.",
      steps: [
        { say: "Bienvenido a la <b>redacción</b>. Nuestros lectores escriben con mucho entusiasmo y poca concordancia. Empieza por lo fácil." },
        { ex: "concordancia-mcq" },
        { say: "Ahora las cartas al director. Cada una tiene un fallo." },
        { ex: "detective" },
        { say: "El director dicta en castellano: cuidado con «la gente» y «un amigo mío»." },
        { ex: "general-typed" },
        { say: "Cierre de edición: sesenta segundos contra el reloj." },
        { ex: "contrarreloj" },
        { say: "Número impecable. El director te ofrece una columna fija." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "cloze" }, { ex: "kwt-b2" }, { ex: "c1-typed" }] }
});
