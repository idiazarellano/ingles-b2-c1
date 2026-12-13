/* Unidad: Vowel sounds (B2 con extensión a C1).
   Fuentes del temario: English Pronunciation in Use Intermediate (unidades de vocales, schwa y acento)
   y English Pronunciation in Use Advanced (formas débiles y reducción vocálica). Todos los ejercicios son originales.
   Centrada en lo medido en las clases: la familia /æ ʌ ɑː/ se funde en una sola «a» española;
   /ʊ/ se alarga a «u»; /ɪ/ e /iː/ se mezclan en los dos sentidos. */
(window.UNITS = window.UNITS || []).push({
  id: "vowels",
  title: "Vowel sounds",
  subtitle: "Las vocales que el español junta: /æ ʌ ɑː/, /ɪ iː/, /ʊ uː/",
  block: "Pronunciación",
  icon: "👄",
  // En esta unidad la teoría ya trae su IPA; solo se añade en los apartados que no la llevan.
  ipa: {
    comfortable: "ˈkʌmftəbl", vegetable: "ˈvedʒtəbl", chocolate: "ˈtʃɒklət", photograph: "ˈfəʊtəɡrɑːf",
    photographer: "fəˈtɒɡrəfə", economy: "ɪˈkɒnəmi", economic: "ˌiːkəˈnɒmɪk"
  },

  theory: [
    { id: "mapa", level: "B2", ipa: false, title: "Cinco vocales frente a doce", html: `
      <p>El español tiene cinco vocales y todas tienen la misma duración. El inglés británico tiene <b>doce vocales simples</b> (más los diptongos), y la diferencia entre ellas cambia el significado: <span class="en">cat, cut, cart</span> son tres palabras distintas.</p>
      <p>Lo que se midió en tus clases, de mayor a menor:</p>
      <table class="grid">
        <tr><th>Sonido</th><th>Qué haces</th><th>Frecuencia</th><th>Palabras típicas</th></tr>
        <tr><td>/æ/ <span class="en">cat</span> <button class="spk" data-say="cat">🔊</button></td><td>«a» española</td><td>33 %</td><td><span class="en">have, that, can, master</span></td></tr>
        <tr><td>/ʌ/ <span class="en">cut</span> <button class="spk" data-say="cut">🔊</button></td><td>«a» española</td><td>23 %</td><td><span class="en">but, lunch, just, much</span></td></tr>
        <tr><td>/ʊ/ <span class="en">good</span> <button class="spk" data-say="good">🔊</button></td><td>la alargas a «u»</td><td>20 %</td><td><span class="en">look, good, understood</span></td></tr>
        <tr><td>/ɪ/ ↔ /iː/ <span class="en">ship, sheep</span> <button class="spk" data-say="ship. sheep.">🔊</button></td><td>las mezclas en los dos sentidos</td><td>10 % cada una</td><td><span class="en">it's, this, weekends, she's</span></td></tr>
      </table>
      <p>Las vocales son tu principal problema de pronunciación, por delante de las consonantes. Lo bueno: la «r», la b/v, la «j» y la /θ/ ya están superadas, así que el trabajo está muy concentrado.</p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real. Repite cada palabra en voz alta después de oírla.</p>` },

    { id: "familia-a", level: "B2", ipa: false, title: "La familia de la «a»: /æ/, /ʌ/, /ɑː/", html: `
      <p>Tu «a» española cae justo en medio de las tres, por eso un nativo no sabe cuál has querido decir. En una clase, <span class="en">dark chocolate</span> se entendió como <span class="en">dog</span>.</p>
      <table class="grid">
        <tr><th>Sonido</th><th>Boca</th><th>Palabras</th></tr>
        <tr><td><b>/æ/</b> <button class="spk" data-say="cat. hat. bag. cap. have. that.">🔊</button></td><td>Abre mucho la mandíbula y estira los labios hacia los lados, como si fueras a decir «e» con la boca de «a». Tensa. Suena entre «a» y «e».</td><td><span class="en">cat, hat, bag, cap, have, that, can, master</span></td></tr>
        <tr><td><b>/ʌ/</b> <button class="spk" data-say="cut. hut. bug. cup. but. much.">🔊</button></td><td>Boca a medio abrir, relajada, labios neutros. Corta, como una «a» dicha sin ganas, casi un gruñido: «ah» de sorpresa leve.</td><td><span class="en">cut, hut, bug, cup, but, much, lunch, study</span></td></tr>
        <tr><td><b>/ɑː/</b> <button class="spk" data-say="cart. heart. car. dark. father.">🔊</button></td><td>Boca muy abierta, lengua baja y retirada hacia atrás, como cuando el médico dice «di aaa». <b>Larga</b>. En británico la «r» de <i>cart</i> no se pronuncia.</td><td><span class="en">cart, heart, car, dark, father, half, can't</span></td></tr>
      </table>
      <p>Pares mínimos: <span class="en">cat – cut – cart</span> <button class="spk" data-say="cat. cut. cart.">🔊</button> · <span class="en">hat – hut – heart</span> <button class="spk" data-say="hat. hut. heart.">🔊</button> · <span class="en">bag – bug</span> <button class="spk" data-say="bag. bug.">🔊</button> · <span class="en">cap – cup</span> <button class="spk" data-say="cap. cup.">🔊</button></p>
      <p>Truco: si dudas entre /æ/ y /ʌ/, la /æ/ se nota en las mejillas (sonrisa forzada) y la /ʌ/ no se nota en ninguna parte.</p>` },

    { id: "familia-i", level: "B2", ipa: false, title: "/ɪ/ e /iː/: ship o sheep", html: `
      <p>No es solo una cuestión de duración: también cambia la boca.</p>
      <ul>
        <li><b>/iː/</b> <button class="spk" data-say="sheep. leave. seat. feel. meal.">🔊</button>: labios estirados en sonrisa, lengua alta y tensa. Es como la «i» española, pero más larga: <span class="en">sheep, leave, seat, feel</span>.</li>
        <li><b>/ɪ/</b> <button class="spk" data-say="ship. live. sit. fill. mill.">🔊</button>: boca relajada, lengua un poco más baja. Suena a medio camino entre «i» y «e», y es corta: <span class="en">ship, live, sit, fill</span>.</li>
      </ul>
      <p>Pares: <span class="en">ship – sheep</span> <button class="spk" data-say="ship. sheep.">🔊</button> · <span class="en">live – leave</span> <button class="spk" data-say="live. leave.">🔊</button> · <span class="en">sit – seat</span> <button class="spk" data-say="sit. seat.">🔊</button> · <span class="en">fill – feel</span> <button class="spk" data-say="fill. feel.">🔊</button> · <span class="en">bit – beat</span> <button class="spk" data-say="bit. beat.">🔊</button></p>
      <p>En tus clases fallaban sobre todo palabras muy frecuentes: <span class="en">it's, this, is</span> llevan /ɪ/ (<s>/iːts/</s>), y <span class="en">she's, weekends</span> llevan /iː/. Ojo también con <span class="en">mean</span> /miːn/, que no rima con <span class="en">meme</span>.</p>` },

    { id: "familia-u", level: "B2", ipa: false, title: "/ʊ/ y /uː/: full o fool", html: `
      <ul>
        <li><b>/uː/</b> <button class="spk" data-say="fool. Luke. pool. food. soon.">🔊</button>: labios redondeados y adelantados, como para silbar, y larga. Es tu «u» española alargada: <span class="en">fool, Luke, pool, food, soon</span>.</li>
        <li><b>/ʊ/</b> <button class="spk" data-say="full. look. pull. good. could. put.">🔊</button>: labios apenas redondeados, boca relajada, corta. Casi una «u» dicha con desgana: <span class="en">full, look, pull, good, could, put</span>.</li>
      </ul>
      <p>Pares: <span class="en">full – fool</span> <button class="spk" data-say="full. fool.">🔊</button> · <span class="en">look – Luke</span> <button class="spk" data-say="look. Luke.">🔊</button> · <span class="en">pull – pool</span> <button class="spk" data-say="pull. pool.">🔊</button></p>
      <p>Tu error medido es alargar /ʊ/: <span class="en">look</span> sonaba a <span class="en">Luke</span> y <span class="en">good</span> a «gud» largo. La mayoría de palabras con <b>-oo- + k</b> (<span class="en">book, look, cook, took</span>) y <span class="en">could, would, should, put, full</span> llevan la corta.</p>` },

    { id: "grafia", level: "B2", ipa: false, title: "De la letra al sonido", html: `
      <p>La ortografía inglesa engaña, pero hay tendencias útiles:</p>
      <table class="grid">
        <tr><th>Letra</th><th>Suele sonar</th><th>Ejemplos</th><th>Trampas</th></tr>
        <tr><td><b>a</b> en sílaba cerrada</td><td>/æ/</td><td><span class="en">cat, man, plan, family</span> <button class="spk" data-say="cat. man. plan. family.">🔊</button></td><td><span class="en">want, what, was</span> llevan /ɒ/</td></tr>
        <tr><td><b>ar</b>, <b>a</b> + lf / th / st (británico)</td><td>/ɑː/</td><td><span class="en">car, half, path, last, after</span> <button class="spk" data-say="car. half. path. last. after.">🔊</button></td><td><span class="en">war, warm</span> llevan /ɔː/</td></tr>
        <tr><td><b>u</b> en sílaba cerrada</td><td>/ʌ/</td><td><span class="en">cut, much, lunch, just</span> <button class="spk" data-say="cut. much. lunch. just.">🔊</button></td><td><span class="en">put, full, push</span> llevan /ʊ/</td></tr>
        <tr><td><b>o</b> que suena a /ʌ/</td><td>/ʌ/</td><td><span class="en">love, come, some, money, mother, month, other, son</span> <button class="spk" data-say="love. come. money. month. son.">🔊</button></td><td>¡No son /ɒ/!</td></tr>
        <tr><td><b>ou</b> que suena a /ʌ/</td><td>/ʌ/</td><td><span class="en">country, young, trouble, double, enough</span> <button class="spk" data-say="country. young. trouble. enough.">🔊</button></td><td><span class="en">house</span> /aʊ/</td></tr>
        <tr><td><b>ee, ea, ie</b></td><td>/iː/</td><td><span class="en">sheep, leave, piece</span> <button class="spk" data-say="sheep. leave. piece.">🔊</button></td><td><span class="en">bread, head</span> /e/; <span class="en">been</span> /iː/</td></tr>
        <tr><td><b>oo</b></td><td>/uː/ o /ʊ/</td><td><span class="en">food, soon</span> / <span class="en">book, good</span> <button class="spk" data-say="food. soon. book. good.">🔊</button></td><td><span class="en">blood, flood</span> /ʌ/</td></tr>
      </table>` },

    { id: "schwa", level: "B2", ipa: false, title: "La schwa /ə/: la vocal más frecuente del inglés", html: `
      <p>En las sílabas <b>sin acento</b> casi cualquier vocal se reduce a /ə/, un sonido neutro, breve y relajado (la boca en reposo). El español no reduce: por eso un hispanohablante dice «ba-NA-NA» con tres «a» iguales y suena muy extranjero.</p>
      <ul>
        <li><span class="en">banana</span> /bəˈnɑːnə/ <button class="spk" data-say="banana">🔊</button>: solo la sílaba central es /ɑː/.</li>
        <li><span class="en">about</span> /əˈbaʊt/ <button class="spk" data-say="about">🔊</button>, <span class="en">doctor</span> /ˈdɒktə/ <button class="spk" data-say="doctor">🔊</button>, <span class="en">police</span> /pəˈliːs/ <button class="spk" data-say="police">🔊</button></li>
        <li><span class="en">comfortable</span> <button class="spk" data-say="comfortable">🔊</button> y <span class="en">vegetable</span> <button class="spk" data-say="vegetable">🔊</button> pierden incluso una sílaba; <span class="en">chocolate</span> <button class="spk" data-say="chocolate">🔊</button> tiene dos.</li>
      </ul>
      <p>Regla práctica: localiza la sílaba fuerte, dale una vocal plena y larga, y «aplasta» las demás.</p>` },

    { id: "debiles", level: "B2", ipa: false, title: "Formas débiles: can, was, to, and…", html: `
      <p>Las palabras gramaticales también se reducen a /ə/ cuando no van acentuadas. Esto afecta de lleno a tu /æ/:</p>
      <table class="grid">
        <tr><th>Palabra</th><th>Fuerte</th><th>Débil (lo normal)</th><th>Oye</th></tr>
        <tr><td><span class="en">can</span></td><td>/kæn/</td><td>/kən/</td><td><span class="en">I can swim.</span> <button class="spk" data-say="I can swim.">🔊</button></td></tr>
        <tr><td><span class="en">can't</span></td><td colspan="2">/kɑːnt/: nunca se reduce, vocal larga</td><td><span class="en">I can't swim.</span> <button class="spk" data-say="I can't swim.">🔊</button></td></tr>
        <tr><td><span class="en">that</span> (conjunción)</td><td>/ðæt/</td><td>/ðət/</td><td><span class="en">I think that he's right.</span> <button class="spk" data-say="I think that he's right.">🔊</button></td></tr>
        <tr><td><span class="en">was</span></td><td>/wɒz/</td><td>/wəz/</td><td><span class="en">It was late.</span> <button class="spk" data-say="It was late.">🔊</button></td></tr>
        <tr><td><span class="en">to, for, and, of</span></td><td>/tuː, fɔː, ænd, ɒv/</td><td>/tə, fə, ən, əv/</td><td><span class="en">a cup of tea and a piece of cake</span> <button class="spk" data-say="a cup of tea and a piece of cake">🔊</button></td></tr>
      </table>
      <p>Clave para entender a nativos: en <span class="en">I can go</span> casi no oyes la vocal; en <span class="en">I can't go</span> oyes una /ɑː/ larga (y a menudo ni la «t»). Si dices <i>can</i> con /æ/ plena, te entenderán <i>can't</i>.</p>
      <p>La forma fuerte se usa al final de frase o con énfasis: <span class="en">Yes, I can.</span> <button class="spk" data-say="Yes, I can.">🔊</button> · <span class="en">What's it for?</span> <button class="spk" data-say="What's it for?">🔊</button></p>` },

    { id: "acento", level: "C1", title: "El acento mueve las vocales", html: `
      <p>Cuando una palabra cambia de acento al derivarse, sus vocales cambian con él: la que gana el acento se vuelve plena y la que lo pierde se reduce a /ə/.</p>
      <ul>
        <li><span class="en">photograph – photographer – photographic</span> <button class="spk" data-say="photograph. photographer. photographic.">🔊</button></li>
        <li><span class="en">economy – economic</span> <button class="spk" data-say="economy. economic.">🔊</button></li>
        <li><span class="en">politics – political</span> <button class="spk" data-say="politics. political.">🔊</button></li>
        <li><span class="en">Canada – Canadian</span> <button class="spk" data-say="Canada. Canadian.">🔊</button>: /æ/ acentuada en la primera; en la segunda la /æ/ pasa a /ə/.</li>
      </ul>
      <p>En tus clases te corrigieron el acento de <span class="en">feminine</span> /ˈfemənɪn/ <button class="spk" data-say="feminine">🔊</button> y <span class="en">appearance</span> /əˈpɪərəns/ <button class="spk" data-say="appearance">🔊</button>. Una sílaba fuerte mal colocada arrastra todas las vocales.</p>
      <p>Pares que solo cambian por el acento: <span class="en">a ˈrecord / to reˈcord</span> <button class="spk" data-say="a record. to record.">🔊</button>, <span class="en">a ˈpresent / to preˈsent</span> <button class="spk" data-say="a present. to present.">🔊</button>. En el verbo la primera sílaba se reduce a /rɪ/, /prɪ/.</p>` },

    { id: "c1-matices", level: "C1", ipa: false, title: "Matices: duración ante consonante y vocales de BrE", html: `
      <ul>
        <li><b>Las vocales se acortan ante consonante sorda</b>: <span class="en">bad – bat</span> <button class="spk" data-say="bad. bat.">🔊</button>, <span class="en">rise – rice</span> <button class="spk" data-say="rise. rice.">🔊</button>, <span class="en">bag – back</span> <button class="spk" data-say="bag. back.">🔊</button>. Alargar la vocal ayuda a que se oiga la consonante sonora final, que tú tiendes a ensordecer (/z/ → /s/).</li>
        <li><b>BATH frente a TRAP</b>: en británico estándar <span class="en">bath, glass, after, can't, half</span> llevan /ɑː/; en americano, /æ/. Las dos son correctas; elige una y sé coherente.</li>
        <li><b>/ɒ/ frente a /ɔː/</b>: <span class="en">cot – caught</span> <button class="spk" data-say="cot. caught.">🔊</button>, <span class="en">don – dawn</span> <button class="spk" data-say="don. dawn.">🔊</button>. Y <span class="en">warn</span> /wɔːn/, <span class="en">dark</span> /dɑːk/ y <span class="en">dog</span> /dɒɡ/ son tres vocales distintas <button class="spk" data-say="warn. dark. dog.">🔊</button>.</li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Escucha cada grupo y deduce qué está pasando.",
      items: [
        { ex: ["cat", "cut", "cart"], say: "cat. cut. cart.",
          q: "Escucha las tres palabras. ¿Cuántas vocales distintas oyes?",
          o: ["Tres: corta abierta, corta relajada y larga", "Una sola «a»", "Dos: corta y larga"], c: 0,
          why: "/æ/, /ʌ/ y /ɑː/. Si las dices las tres con la «a» española, el oyente no sabe cuál es." },
        { ex: ["ship – sheep", "live – leave", "sit – seat"], say: "ship. sheep. live. leave. sit. seat.",
          q: "¿Qué cambia entre la primera y la segunda palabra de cada par?",
          o: ["La segunda es más larga y con la boca más estirada", "Nada: son homófonas", "La primera es más larga"], c: 0,
          why: "/ɪ/ es corta y relajada; /iː/, larga y tensa." },
        { ex: ["banana", "about", "doctor"], say: "banana. about. doctor.",
          q: "¿Cómo suenan las vocales de las sílabas sin acento?",
          o: ["Débiles y neutras, casi borradas", "Igual de claras que las acentuadas", "Todas como «a» española"], c: 0,
          why: "Es la schwa /ə/: la vocal más frecuente del inglés." }
      ] },

    { id: "oido-a", type: "mcq", icon: "👂", label: "Oído", level: "B2", fixed: true,
      title: "¿Qué has oído? /æ/, /ʌ/ o /ɑː/",
      intro: "Pulsa Escuchar las veces que quieras y elige la palabra.",
      items: [
        { say: "hat", o: ["hat", "hut", "heart"], c: 0, why: "hat /hæt/: boca abierta y estirada." },
        { say: "cut", o: ["cat", "cut", "cart"], c: 1, why: "cut /kʌt/: corta y relajada." },
        { say: "heart", o: ["hat", "hut", "heart"], c: 2, why: "heart /hɑːt/: larga, boca abierta y lengua atrás." },
        { say: "bug", o: ["bag", "bug"], c: 1, why: "bug /bʌɡ/." },
        { say: "cap", o: ["cap", "cup"], c: 0, why: "cap /kæp/." },
        { say: "cart", o: ["cat", "cut", "cart"], c: 2, why: "cart /kɑːt/: la r no suena en británico." },
        { say: "match", o: ["match", "much"], c: 0, why: "match /mætʃ/." },
        { say: "ran", o: ["ran", "run"], c: 1, why: "run /rʌn/." }
      ] },

    { id: "oido-i", type: "mcq", icon: "👂", label: "Oído", level: "B2", fixed: true,
      title: "¿Qué has oído? /ɪ/ o /iː/",
      intro: "Pulsa Escuchar y elige.",
      items: [
        { say: "ship", o: ["ship", "sheep"], c: 0, why: "ship /ʃɪp/: corta." },
        { say: "leave", o: ["live", "leave"], c: 1, why: "leave /liːv/: larga." },
        { say: "seat", o: ["sit", "seat"], c: 1, why: "seat /siːt/." },
        { say: "fill", o: ["fill", "feel"], c: 0, why: "fill /fɪl/." },
        { say: "beat", o: ["bit", "beat"], c: 1, why: "beat /biːt/." },
        { say: "chip", o: ["chip", "cheap"], c: 0, why: "chip /tʃɪp/." }
      ] },

    { id: "oido-u", type: "mcq", icon: "👂", label: "Oído", level: "B2", fixed: true,
      title: "¿Qué has oído? /ʊ/ o /uː/",
      intro: "Pulsa Escuchar y elige.",
      items: [
        { say: "full", o: ["full", "fool"], c: 0, why: "full /fʊl/: corta." },
        { say: "Luke", o: ["look", "Luke"], c: 1, why: "Luke /luːk/: larga, labios adelantados." },
        { say: "pool", o: ["pull", "pool"], c: 1, why: "pool /puːl/." },
        { say: "could", o: ["could", "cooed"], c: 0, why: "could /kʊd/: la l es muda y la vocal es corta." },
        { say: "should", o: ["should", "shoed"], c: 0, why: "should /ʃʊd/." }
      ] },

    { id: "clasifica-a", type: "mcq", icon: "🗂️", label: "Clasifica", level: "B2", fixed: true,
      title: "¿Qué vocal lleva la sílaba fuerte?",
      intro: "Decide por la regla y luego di la palabra en voz alta.",
      options: ["/æ/ como cat", "/ʌ/ como cut", "/ɑː/ como cart"],
      items: [
        { q: "lunch", c: 1, why: "u en sílaba cerrada: /lʌntʃ/." },
        { q: "master", c: 2, why: "En británico, a + st: /ˈmɑːstə/." },
        { q: "have", c: 0, why: "/hæv/: aunque acabe en e, la a es corta." },
        { q: "money", c: 1, why: "La o de money, love, come suena /ʌ/." },
        { q: "dark", c: 2, why: "ar = /ɑː/: /dɑːk/. No es dog." },
        { q: "family", c: 0, why: "/ˈfæməli/." },
        { q: "country", c: 1, why: "ou = /ʌ/: /ˈkʌntri/." },
        { q: "half", c: 2, why: "a + lf: /hɑːf/, l muda." },
        { q: "black", c: 0, why: "/blæk/." },
        { q: "blood", c: 1, why: "Excepción: oo = /ʌ/ en blood y flood." }
      ] },

    { id: "clasifica-iu", type: "mcq", icon: "🗂️", label: "Clasifica", level: "B2", fixed: true,
      title: "¿Corta o larga?",
      intro: "Decide qué vocal lleva cada palabra.",
      options: ["/ɪ/", "/iː/", "/ʊ/", "/uː/"],
      items: [
        { q: "this", c: 0, why: "/ðɪs/: corta. Era uno de tus fallos más frecuentes." },
        { q: "weekend", c: 1, why: "/ˌwiːkˈend/." },
        { q: "look", c: 2, why: "/lʊk/: oo + k suele ser corta." },
        { q: "food", c: 3, why: "/fuːd/." },
        { q: "been", c: 1, why: "En británico, /biːn/." },
        { q: "good", c: 2, why: "/ɡʊd/." },
        { q: "women", c: 0, why: "/ˈwɪmɪn/: la o suena /ɪ/." },
        { q: "soon", c: 3, why: "/suːn/." },
        { q: "busy", c: 0, why: "/ˈbɪzi/: la u suena /ɪ/." },
        { q: "put", c: 2, why: "/pʊt/, no rima con but." }
      ] },

    { id: "grafia", type: "mcq", icon: "🔤", label: "Letra y sonido", level: "B2",
      title: "La ortografía engaña",
      items: [
        { q: "¿Qué palabra NO lleva /ʌ/?", o: ["put", "but", "love", "young"], c: 0, why: "put /pʊt/. Las demás llevan /ʌ/." },
        { q: "¿Qué palabra NO lleva /æ/?", o: ["want", "plan", "man", "that"], c: 0, why: "want /wɒnt/: tras w, la a suele ser /ɒ/." },
        { q: "¿Qué palabra lleva /iː/?", o: ["piece", "bread", "busy", "head"], c: 0, why: "ie en piece = /iː/. bread y head llevan /e/." },
        { q: "¿Qué palabra rima con mud?", o: ["blood", "food", "good", "wood"], c: 0, why: "blood /blʌd/." },
        { q: "¿Qué palabra rima con bath (británico)?", o: ["path", "math", "Kath", "hath"], c: 0, why: "En británico, path y bath llevan /ɑː/; las otras, /æ/." },
        { q: "¿Qué palabra rima con could?", o: ["good", "food", "mood", "flood"], c: 0, why: "could /kʊd/, good /ɡʊd/." },
        { q: "¿Cómo suena la o de month?", o: ["/ʌ/ como en cut", "/ɒ/ como en hot", "/əʊ/ como en go"], c: 0, why: "/mʌnθ/, igual que mother, other, son." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2", exam: "B2 First / C1 Advanced · Speaking",
      title: "¿Cuál no suena igual?",
      intro: "Tres palabras comparten vocal acentuada. Encuentra la que no.",
      items: [
        { q: "¿Cuál es el intruso?", o: ["cart", "cut", "much", "lunch"], c: 0, why: "cart /ɑː/; las demás /ʌ/." },
        { q: "¿Cuál es el intruso?", o: ["want", "cat", "have", "match"], c: 0, why: "want /ɒ/; las demás /æ/." },
        { q: "¿Cuál es el intruso?", o: ["blood", "food", "soon", "pool"], c: 0, why: "blood /ʌ/; las demás /uː/." },
        { q: "¿Cuál es el intruso?", o: ["seat", "sit", "hit", "fill"], c: 0, why: "seat /iː/; las demás /ɪ/." },
        { q: "¿Cuál es el intruso?", o: ["mood", "book", "could", "put"], c: 0, why: "mood /uː/; las demás /ʊ/." },
        { q: "¿Cuál es el intruso?", o: ["warm", "dark", "heart", "half"], c: 0, why: "warm /ɔː/; las demás /ɑː/." },
        { q: "¿Cuál es el intruso?", o: ["home", "come", "some", "son"], c: 0, why: "home /əʊ/; las demás /ʌ/." }
      ] },

    { id: "ipa-lee", type: "mcq", icon: "🔣", label: "Lee el IPA", level: "B2",
      title: "¿Qué palabra es?",
      intro: "Lee la transcripción fonética y elige la palabra.",
      items: [
        { q: "/kʌp/", o: ["cup", "cap", "carp"], c: 0, why: "/ʌ/ = cup." },
        { q: "/hɑːt/", o: ["heart", "hat", "hut"], c: 0, why: "/ɑː/ = heart." },
        { q: "/liːv/", o: ["leave", "live", "life"], c: 0, why: "/iː/ larga = leave." },
        { q: "/fʊl/", o: ["full", "fool", "fall"], c: 0, why: "/ʊ/ corta = full." },
        { q: "/bæɡ/", o: ["bag", "bug", "beg"], c: 0, why: "/æ/ = bag." },
        { q: "/ˈmʌnθ/", o: ["month", "mouth", "moth"], c: 0, why: "/ʌ/ + /θ/ = month." },
        { q: "/luːk/", o: ["Luke", "look", "lock"], c: 0, why: "/uː/ larga = Luke." },
        { q: "/ʃɪp/", o: ["ship", "sheep", "shop"], c: 0, why: "/ɪ/ corta = ship." }
      ] },

    { id: "ipa-escribe", type: "typed", icon: "⌨️", label: "Escribe", level: "B2",
      title: "Del IPA a la palabra",
      intro: "Escribe la palabra inglesa que corresponde a la transcripción.",
      items: [
        { src: "/ˈkʌlə/", a: ["colour|color"], show: "colour", why: "La o de colour suena /ʌ/." },
        { src: "/bʌt/", a: ["but|butt"], show: "but", why: "/ʌ/ corta." },
        { src: "/kɑːnt/", a: ["can't|can not|cant"], show: "can't", why: "can't nunca se reduce: /ɑː/ larga." },
        { src: "/ɡʊd/", a: ["good"], show: "good", why: "/ʊ/ corta, sin alargar." },
        { src: "/ˈwɪmɪn/", a: ["women"], show: "women", why: "Plural de woman, con /ɪ/ en la primera sílaba." },
        { src: "/ˈstʌdi/", a: ["study"], show: "study", why: "/ʌ/: no es «estadi»." }
      ] },

    { id: "dictado-palabras", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe la palabra que oyes",
      intro: "Escucha y escribe una sola palabra.",
      items: [
        { say: "hut", a: ["hut"], show: "hut", why: "/hʌt/." },
        { say: "sheep", a: ["sheep"], show: "sheep", why: "/ʃiːp/." },
        { say: "pull", a: ["pull"], show: "pull", why: "/pʊl/." },
        { say: "cart", a: ["cart|kart"], show: "cart", why: "/kɑːt/." },
        { say: "bag", a: ["bag"], show: "bag", why: "/bæɡ/." },
        { say: "live", a: ["live"], show: "live", why: "/lɪv/ (verbo)." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe la frase que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "I'd like a cup of tea.", a: ["i 'd like a cup of tea", "i would like a cup of tea"], show: "I'd like a cup of tea.", why: "cup /ʌ/, of reducido a /əv/." },
        { say: "Don't leave your bag on the seat.", a: ["do not leave your bag on the seat"], show: "Don't leave your bag on the seat.", why: "leave y seat con /iː/; bag con /æ/." },
        { say: "Look, the pool is full.", a: ["look the pool is full"], show: "Look, the pool is full.", why: "look y full cortas; pool larga." },
        { say: "My heart sank when I saw the hut.", a: ["my heart sank when i saw the hut"], show: "My heart sank when I saw the hut.", why: "heart /ɑː/, sank /æ/, hut /ʌ/." },
        { say: "I can't come on Sunday.", a: ["i can not come on sunday"], show: "I can't come on Sunday.", why: "can't /ɑː/; come y Sunday /ʌ/." }
      ] },

    { id: "empareja", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Une cada palabra con su transcripción",
      intro: "Toca una palabra y luego su IPA.",
      pairs: [
        ["cat", "/kæt/"],
        ["cut", "/kʌt/"],
        ["cart", "/kɑːt/"],
        ["ship", "/ʃɪp/"],
        ["sheep", "/ʃiːp/"],
        ["full", "/fʊl/"],
        ["fool", "/fuːl/"]
      ] },

    { id: "contexto", type: "mcq", icon: "🗣️", label: "Oído en contexto", level: "B2", exam: "B2 First / C1 Advanced · Speaking",
      title: "¿Qué has oído en la frase?",
      intro: "Escucha la frase entera y elige la palabra que suena. El contexto no siempre ayuda.",
      items: [
        { say: "Can you pass me that cup?", q: "Can you pass me that ___?", o: ["cup", "cap"], c: 0, why: "cup /kʌp/." },
        { say: "She left her hat in the car.", q: "She left her ___ in the car.", o: ["hat", "hut", "heart"], c: 0, why: "hat /hæt/." },
        { say: "I don't want to leave here.", q: "I don't want to ___ here.", o: ["leave", "live"], c: 0, why: "leave /liːv/: larga." },
        { say: "Don't be a fool.", q: "Don't be a ___.", o: ["fool", "full"], c: 0, why: "fool /fuːl/." },
        { say: "There's a bug in the code.", q: "There's a ___ in the code.", o: ["bug", "bag"], c: 0, why: "bug /bʌɡ/." },
        { say: "He bought a cheap ticket.", q: "He bought a ___ ticket.", o: ["cheap", "chip"], c: 0, why: "cheap /tʃiːp/." },
        { say: "I can swim.", q: "¿Puede o no puede?", o: ["Puede (can)", "No puede (can't)"], c: 0, why: "can débil /kən/, casi sin vocal. can't tendría una /ɑː/ larga." },
        { say: "I can't swim.", q: "¿Puede o no puede?", o: ["Puede (can)", "No puede (can't)"], c: 1, why: "/kɑːnt/: vocal larga y abierta." }
      ] },

    { id: "pares", type: "mcq", icon: "🎯", label: "Elige", level: "B2",
      title: "La palabra que tiene sentido",
      intro: "Elige la palabra correcta y dila en voz alta: si confundes la vocal, dices la otra.",
      items: [
        { q: "I'd love a ___ of coffee.", o: ["cup", "cap", "carp"], c: 0, why: "cup /kʌp/. Con «a» española el camarero oye cap." },
        { q: "The doctor listened to my ___.", o: ["heart", "hat", "hut"], c: 0, why: "heart /hɑːt/." },
        { q: "Can you ___ the glass with water?", o: ["fill", "feel"], c: 0, why: "fill /fɪl/, corta." },
        { q: "I'd rather have ___ chocolate.", o: ["dark", "duck", "dock"], c: 0, why: "dark /dɑːk/. En una clase sonó a dog." },
        { q: "Can you ___ the door, please?", o: ["shut", "shot", "shat"], c: 0, why: "shut /ʃʌt/." },
        { q: "The ___ was empty, so we couldn't swim.", o: ["pool", "pull"], c: 0, why: "pool /puːl/." },
        { q: "Mind the ___ on the ceiling!", o: ["bug", "bag"], c: 0, why: "bug /bʌɡ/." }
      ] },

    { id: "schwa", type: "mcq", icon: "🔉", label: "Schwa", level: "B2",
      title: "¿Dónde está la schwa?",
      intro: "Elige la parte que se pronuncia /ə/. Pulsa Escuchar para oírla.",
      items: [
        { say: "banana", q: "banana: ¿qué sílaba NO lleva /ə/?", o: ["ba", "na (la central)", "na (la final)"], c: 1, why: "/bəˈnɑːnə/: la acentuada es plena." },
        { say: "about", q: "about: ¿cómo suena la a inicial?", o: ["/ə/", "/æ/", "/ɑː/"], c: 0, why: "/əˈbaʊt/." },
        { say: "doctor", q: "doctor: ¿cómo suena -or?", o: ["/ə/", "/ɔː/", "/ɒr/"], c: 0, why: "/ˈdɒktə/." },
        { say: "comfortable", q: "comfortable: ¿cuántas sílabas se oyen normalmente?", o: ["3", "4", "5"], c: 0, why: "/ˈkʌmftəbl/: com-fta-ble." },
        { say: "Saturday", q: "Saturday: ¿qué vocal lleva la primera sílaba?", o: ["/æ/", "/ə/", "/ɑː/"], c: 0, why: "/ˈsætədeɪ/: la acentuada es /æ/ y -ur- se reduce." },
        { say: "London", q: "London: ¿cómo suena la segunda o?", o: ["/ə/", "/ɒ/", "/əʊ/"], c: 0, why: "/ˈlʌndən/: la primera es /ʌ/ y la segunda /ə/." }
      ] },

    { id: "debiles", type: "mcq", icon: "🫥", label: "Formas débiles", level: "B2",
      title: "¿Fuerte o débil?",
      intro: "Decide si la palabra en mayúsculas se dice en forma fuerte o débil.",
      options: ["Fuerte", "Débil (/ə/)"],
      items: [
        { q: "I CAN help you tomorrow.", c: 1, why: "Dentro de la frase: /kən/." },
        { q: "Yes, I CAN.", c: 0, why: "Al final de frase: /kæn/." },
        { q: "I'm going TO the shops.", c: 1, why: "/tə/." },
        { q: "Who are you waiting FOR?", c: 0, why: "Preposición al final: /fɔː/." },
        { q: "She said THAT she was tired.", c: 1, why: "Conjunción: /ðət/." },
        { q: "THAT's my car.", c: 0, why: "Demostrativo: siempre /ðæt/." },
        { q: "It WAS a great film.", c: 1, why: "/wəz/." },
        { q: "Fish AND chips.", c: 1, why: "/ən/, a veces solo /n/." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "¿Qué palabra ha entendido el nativo?",
      intro: "Un hispanohablante dijo cada frase con la vocal equivocada y el nativo escribió lo que oyó. Toca la palabra mal entendida.",
      items: [
        { s: "I'd like a cap of coffee, please.", wrong: [3], fix: "I'd like a cup of coffee, please.", why: "cup /ʌ/ dicha con «a» española suena a cap /æ/." },
        { s: "I prefer dog chocolate.", wrong: [2], fix: "I prefer dark chocolate.", why: "dark /ɑː/ larga; acortada suena a dog. Pasó en una clase." },
        { s: "We usually have a big ranch on Sundays.", wrong: [5], fix: "We usually have a big lunch on Sundays.", why: "lunch /ʌ/: no la abras hacia /æ/ ni la hagas «a» española." },
        { s: "I want to leave in London one day.", wrong: [3], fix: "I want to live in London one day.", why: "live /ɪ/ corta. leave /iː/ significa marcharse." },
        { s: "Can you pool the door? It's stuck.", wrong: [2], fix: "Can you pull the door? It's stuck.", why: "pull /ʊ/ corta." },
        { s: "Could you seat down for a moment?", wrong: [2], fix: "Could you sit down for a moment?", why: "sit /ɪ/ corta." }
      ] },

    { id: "acento", type: "mcq", icon: "📍", label: "Acento", level: "C1",
      title: "El acento y sus vocales",
      items: [
        { say: "photographer", q: "photographer: ¿qué sílaba es fuerte?", o: ["pho", "to", "gra", "pher"], c: 1, why: "/fəˈtɒɡrəfə/: el acento salta y la o de pho se reduce." },
        { say: "economic", q: "economic: ¿cómo suena la primera e?", o: ["/iː/ o /e/ plena", "/ə/"], c: 0, why: "/ˌiːkəˈnɒmɪk/: acento secundario, vocal plena. En economy es /ɪ/." },
        { say: "feminine", q: "feminine: ¿dónde va el acento?", o: ["FE-mi-nine", "fe-MI-nine", "fe-mi-NINE"], c: 0, why: "/ˈfemənɪn/: la -ine final es /ɪn/, no /aɪn/." },
        { say: "appearance", q: "appearance: ¿dónde va el acento?", o: ["ap-PEAR-ance", "AP-pear-ance", "ap-pear-ANCE"], c: 0, why: "/əˈpɪərəns/." },
        { say: "Canadian", q: "Canadian: ¿cómo suena la primera a?", o: ["/ə/", "/æ/", "/ɑː/"], c: 0, why: "/kəˈneɪdiən/. En Canada es /æ/." },
        { say: "to record", q: "to record (verbo): ¿cómo suena re-?", o: ["/rɪ/, débil", "/re/, fuerte"], c: 0, why: "Verbo: acento en la segunda, /rɪˈkɔːd/. Sustantivo: /ˈrekɔːd/." }
      ] },

    { id: "opciones-c1", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "C1", exam: "C1 Advanced · Speaking",
      title: "Matices para C1",
      items: [
        { q: "¿En qué par la diferencia es SOLO la duración de la vocal (y la consonante final)?", o: ["bad – bat", "cat – cut", "ship – shop", "full – fall"], c: 0, why: "Misma /æ/, más larga ante consonante sonora." },
        { q: "En británico estándar, ¿qué palabra lleva /ɑː/?", o: ["glass", "gas", "lack", "land"], c: 0, why: "glass pertenece al grupo BATH: /ɡlɑːs/." },
        { q: "¿Qué par NO es un par mínimo de vocales?", o: ["rice – rise", "cot – caught", "hat – heart", "look – Luke"], c: 0, why: "rice/rise cambian la consonante final (/s/–/z/), no la vocal." },
        { q: "¿Qué palabra lleva /ɔː/?", o: ["warn", "want", "wand", "dark"], c: 0, why: "warn /wɔːn/, igual que worn." },
        { q: "En «I think that's the one that he wanted», ¿cómo suenan los dos that?", o: ["/ðæt/ y /ðət/", "Ambos /ðət/", "Ambos /ðæt/", "/ðət/ y /ðæt/"], c: 0, why: "El primero es demostrativo (fuerte); el segundo, relativo (débil)." },
        { q: "¿Qué palabra pierde una sílaba al hablar con naturalidad?", o: ["vegetable", "banana", "computer", "holiday"], c: 0, why: "/ˈvedʒtəbl/." },
        { q: "¿Qué sustantivo/verbo cambia la vocal de la primera sílaba?", o: ["present (n) – present (v)", "answer (n) – answer (v)", "visit (n) – visit (v)", "promise (n) – promise (v)"], c: 0, why: "/ˈpreznt/ frente a /prɪˈzent/." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Speaking",
      title: "Un mensaje en IPA",
      intro: "Escribe en cada hueco la palabra que indica la transcripción.",
      text: "Last {0} /ˈsʌndeɪ/ I went to a café and asked for a {1} /kʌp/ of tea and a slice of {2} /dɑːk/ chocolate cake. The waiter brought me a {3} /bæɡ/ of crisps instead. I tried again, more slowly, and this time I {4} /lʊkt/ him in the eye. He laughed and said I should {5} /liːv/ the ordering to my friend.",
      gaps: [
        { a: ["sunday"], show: "Sunday" },
        { a: ["cup"], show: "cup" },
        { a: ["dark"], show: "dark" },
        { a: ["bag"], show: "bag" },
        { a: ["looked"], show: "looked" },
        { a: ["leave"], show: "leave" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Riman o no?",
      intro: "60 segundos. ¿Las dos palabras tienen la misma vocal acentuada? Teclado: → sí, ← no.",
      seconds: 60,
      items: [
        { s: "cut – love", ok: true },
        { s: "cat – cut", ok: false, fix: "cat /æ/, cut /ʌ/" },
        { s: "heart – cart", ok: true },
        { s: "ship – sheep", ok: false, fix: "ship /ɪ/, sheep /iː/" },
        { s: "good – could", ok: true },
        { s: "food – good", ok: false, fix: "food /uː/, good /ʊ/" },
        { s: "blood – mud", ok: true },
        { s: "put – but", ok: false, fix: "put /ʊ/, but /ʌ/" },
        { s: "month – sun", ok: true },
        { s: "half – laugh", ok: true },
        { s: "want – plant", ok: false, fix: "want /ɒ/, plant /ɑː/" },
        { s: "been – seen", ok: true },
        { s: "live – leave", ok: false, fix: "live /ɪ/, leave /iː/" },
        { s: "busy – fizzy", ok: true },
        { s: "dark – dog", ok: false, fix: "dark /ɑː/, dog /ɒ/" },
        { s: "young – tongue", ok: true },
        { s: "warm – farm", ok: false, fix: "warm /ɔː/, farm /ɑː/" },
        { s: "look – Luke", ok: false, fix: "look /ʊ/, Luke /uː/" },
        { s: "have – cave", ok: false, fix: "have /æ/, cave /eɪ/" },
        { s: "women – swim", ok: true }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2-C1",
      title: "Palabra y transcripción",
      intro: "Encuentra las parejas en el menor número de intentos.",
      pairs: [
        ["hat", "/hæt/"],
        ["hut", "/hʌt/"],
        ["heart", "/hɑːt/"],
        ["live", "/lɪv/"],
        ["leave", "/liːv/"],
        ["look", "/lʊk/"],
        ["Luke", "/luːk/"],
        ["month", "/mʌnθ/"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Un día en Manchester",
      intro: "Elige siempre la palabra con la vocal adecuada. Un error de vocal y te entienden otra cosa.",
      nodes: [
        { text: "En la cafetería de la estación pides algo caliente:",
          o: [
            { t: "A cup of tea, please. /kʌp/", ok: true, fb: "El camarero te sirve un té con leche sin pestañear." },
            { t: "A cap of tea, please. /kæp/", fb: "El camarero mira hacia el perchero de gorras. Tu /ʌ/ ha salido demasiado abierta." },
            { t: "A carp of tea, please. /kɑːp/", fb: "¿Una carpa? El camarero no sirve pescado." }
          ] },
        { text: "Tu compañero de piso te escribe: ¿dónde estás? Respondes por audio:",
          o: [
            { t: "I'm about to leave. /liːv/", ok: true, fb: "«Great, see you in twenty minutes»." },
            { t: "I'm about to live. /lɪv/", fb: "«…Are you OK?». Con /ɪ/ corta has dicho «vivir»." }
          ] },
        { text: "En la tienda buscas un abrigo y el dependiente te pregunta qué talla:",
          o: [
            { t: "Something a bit fuller. /ʊ/", ok: true, fb: "Te trae un abrigo más amplio. Perfecto." },
            { t: "Something a bit fooler. /uː/", fb: "El dependiente no sabe qué responder: fooler no es una palabra." }
          ] },
        { text: "En la cena, alguien pregunta qué postre prefieres:",
          o: [
            { t: "Dark chocolate. /dɑːk/", ok: true, fb: "Te dan la última porción de tarta de chocolate negro." },
            { t: "Dog chocolate. /dɒɡ/", fb: "Silencio en la mesa. Alguien pregunta si tienes perro." },
            { t: "Duck chocolate. /dʌk/", fb: "Pato con chocolate. Interesante propuesta culinaria." }
          ] },
        { text: "Al despedirte, explicas por qué no puedes quedarte más:",
          o: [
            { t: "Sorry, I can't stay. /kɑːnt/", ok: true, fb: "Todos entienden y te despiden con cariño." },
            { t: "Sorry, I can stay. /kən/", fb: "Tus anfitriones sacan otra botella. Con la vocal reducida, has dicho que sí puedes." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Día perfecto: nadie te ha pedido que repitas ni una palabra." },
        { max: 2, text: "🎉 Un par de malentendidos, pero te has hecho entender." },
        { max: 99, text: "📞 Mucha confusión. Repasa la teoría de cada familia y vuelve a intentarlo." }
      ] },

    { id: "escribe", type: "write", icon: "🎙️", label: "Habla y graba", level: "B2-C1", exam: "B2 First / C1 Advanced · Speaking",
      title: "Un minuto sobre tu comida favorita",
      intro: "Escribe un texto corto para leer en voz alta (y grábate con el móvil). Debe obligarte a usar las vocales difíciles.",
      checklist: [
        "He incluido al menos tres palabras con /æ/ (have, that, can, family…).",
        "He incluido al menos tres palabras con /ʌ/ (lunch, much, love, country…).",
        "He incluido palabras con /ʊ/ (good, look, could) y con /iː/ (eat, cheese, sweet).",
        "Al leerlo, he dicho can débil y can't con /ɑː/ larga.",
        "Al escucharme, cada vocal se distingue de la «a» española."
      ],
      plan: [
        "Elige un plato y di cuándo y con quién lo comes.",
        "Describe el sabor y cómo se prepara.",
        "Termina con algo que no puedes comer o no te gusta."
      ],
      words: [60, 100],
      model: "I have to say that my favourite lunch is a big plate of lentils. My family makes them every Sunday, and I love them so much that I could eat them every day. They look simple, but they're very good: we cook them slowly with carrots and a bit of smoked ham. I can't stand dark coffee after lunch, though. I'd rather have a cup of sweet tea." }
  ],

  path: [
    { title: "La familia de la «a»", level: "B2", desc: "/æ/, /ʌ/ y /ɑː/: tu problema número uno", steps: [{ ex: "descubre", pre: true }, { t: "mapa" }, { t: "familia-a" }, { ex: "oido-a" }, { ex: "clasifica-a" }, { ex: "pares" }] },
    { title: "Cortas y largas", level: "B2", desc: "/ɪ iː/ y /ʊ uː/", steps: [{ t: "familia-i" }, { ex: "oido-i" }, { t: "familia-u" }, { ex: "oido-u" }, { ex: "clasifica-iu" }] },
    { title: "De la letra al sonido", level: "B2", desc: "Ortografía y transcripción", steps: [{ t: "grafia" }, { ex: "grafia" }, { ex: "ipa-lee" }, { ex: "empareja" }, { ex: "ipa-escribe" }] },
    { title: "Schwa y formas débiles", level: "B2", desc: "La vocal que no se ve", steps: [{ t: "schwa" }, { ex: "schwa" }, { t: "debiles" }, { ex: "debiles" }] },
    { title: "Consolidación B2", level: "B2", desc: "Oído, dictado y errores reales", steps: [{ ex: "dictado-palabras" }, { ex: "dictado" }, { ex: "contexto" }, { ex: "intruso" }, { ex: "detective" }] },
    { title: "Acento y vocales", level: "C1", desc: "Cuando el acento se mueve, la vocal cambia", steps: [{ t: "acento" }, { ex: "acento" }, { t: "c1-matices" }] },
    { title: "Consolidación C1", level: "C1", desc: "Matices y producción oral", steps: [{ ex: "opciones-c1" }, { ex: "cloze" }, { ex: "escribe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "manchester", icon: "🐝", title: "Un día en Manchester", desc: "Cinco situaciones en las que una vocal cambia lo que entienden.",
      steps: [{ ex: "historia" }] },
    { id: "cafeteria", icon: "☕", title: "Turno de mañana en la cafetería", desc: "Tu primer día como camarero en Londres: hay que entender los pedidos.",
      steps: [
        { say: "Bienvenido a la cafetería. Los clientes hablan deprisa y no repiten. Primero, afina el oído." },
        { ex: "oido-a" },
        { say: "Ahora los pedidos en frase completa. Atento a cup, cap y compañía." },
        { ex: "contexto" },
        { say: "El encargado te pasa las notas del turno anterior: alguien apuntó lo que creyó oír. Encuentra los errores." },
        { ex: "detective" },
        { say: "Hora punta: sesenta segundos para distinguir vocales." },
        { ex: "contrarreloj" },
        { say: "Turno superado. Ni un solo <i>cap of tea</i> servido por error." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de oído y vocales", desc: "Tres pruebas seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "contexto" }, { ex: "opciones-c1" }, { ex: "cloze" }] }
});
