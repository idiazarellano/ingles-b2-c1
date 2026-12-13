/* Unidad: Consonant sounds & endings (B2 con extensión a C1).
   Fuentes del temario: English Pronunciation in Use Intermediate (2.ª ed.) y Advanced
   (secciones de consonantes, grupos consonánticos, terminaciones -s/-ed y encadenamiento).
   Las vocales van en una unidad aparte. Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "consonants",
  title: "Consonant sounds & endings",
  subtitle: "/z/ final, /ð/, consonantes finales, -ing y -ed",
  block: "Pronunciación",
  icon: "🗣️",
  // IPA (británico) de palabras clave; se muestra solo la primera vez que aparecen en la teoría.
  ipa: {
    because: "bɪˈkɒz", was: "wɒz", always: "ˈɔːlweɪz", clothes: "kləʊðz", months: "mʌnθs",
    headache: "ˈhedeɪk", asked: "ɑːskt", texts: "teksts", although: "ɔːlˈðəʊ", sixth: "sɪksθ"
  },

  theory: [
    { id: "mapa", level: "B2", title: "Qué trabajar y qué no", html: `
      <p>La medición automática de tus clases ordena así tus problemas de consonantes (los de vocales están en su propia unidad):</p>
      <table class="grid">
        <tr><th>Sonido</th><th>Qué haces</th><th>Frecuencia</th></tr>
        <tr><td>/z/ final <span class="en">is, was, because, days</span> <button class="spk" data-say="is, was, because, days">🔊</button></td><td>La ensordeces a /s/</td><td><b>19 %</b></td></tr>
        <tr><td>-ing /ŋ/ <span class="en">having, talking</span> <button class="spk" data-say="having, talking, doing">🔊</button></td><td>La cierras como /n/</td><td><b>14 %</b></td></tr>
        <tr><td>-t, -d, -k finales <span class="en">don't, started, talked</span> <button class="spk" data-say="don't, started, talked">🔊</button></td><td>Las pierdes</td><td><b>11-18 %</b></td></tr>
        <tr><td>/ð/ <span class="en">the, this, that</span> <button class="spk" data-say="the, this, that">🔊</button></td><td>La dices como /d/</td><td><b>10 %</b></td></tr>
      </table>
      <p><b>Lo que ya haces bien</b> (menos del 3 %, ruido del modelo), así que aquí no se practica: la /r/ inglesa (no vibras), la b/v, la /h/ (no usas la <i>j</i> española), la /θ/ de <span class="en">think</span>, la /ʃ/ de <span class="en">she</span> y la /dʒ/ de <span class="en">job</span>.</p>
      <p>En las clases también se notó: <i>helped</i> sonó a <i>help it</i> y <i>headache</i> a <i>head cake</i>. Las dos cosas son finales de palabra.</p>` },

    { id: "sz", level: "B2", ipa: false, title: "/s/ o /z/: la garganta vibra", html: `
      <p>En español la <i>s</i> casi nunca vibra. En inglés la /z/ es <b>sonora</b>: pon la mano en la garganta y tiene que zumbar, como una abeja. Y aparece por todas partes al final: <span class="en">is, was, has, does, because, his, always</span>, y en la mayoría de plurales.</p>
      <table class="grid">
        <tr><th>/s/ sorda</th><th>/z/ sonora</th></tr>
        <tr><td><span class="en">bus</span> <button class="spk" data-say="bus">🔊</button></td><td><span class="en">buzz</span> <button class="spk" data-say="buzz">🔊</button></td></tr>
        <tr><td><span class="en">price</span> <button class="spk" data-say="price">🔊</button></td><td><span class="en">prize</span> <button class="spk" data-say="prize">🔊</button></td></tr>
        <tr><td><span class="en">place</span> <button class="spk" data-say="place">🔊</button></td><td><span class="en">plays</span> <button class="spk" data-say="plays">🔊</button></td></tr>
        <tr><td><span class="en">rice</span> <button class="spk" data-say="rice">🔊</button></td><td><span class="en">rise</span> <button class="spk" data-say="rise">🔊</button></td></tr>
        <tr><td><span class="en">advice</span> (nombre) <button class="spk" data-say="advice">🔊</button></td><td><span class="en">advise</span> (verbo) <button class="spk" data-say="advise">🔊</button></td></tr>
      </table>
      <p><b>Truco:</b> la vocal antes de /z/ es más larga que antes de /s/. <span class="en">prize</span> dura más que <span class="en">price</span>. Si alargas la vocal, la /z/ sale sola.</p>
      <h4>La regla de -s (plurales, 3.ª persona, 's)</h4>
      <table class="grid">
        <tr><th>Suena</th><th>Cuándo</th><th>Ejemplos</th></tr>
        <tr><td>/s/</td><td>Tras sonido sordo: p, t, k, f, θ</td><td><span class="en">cups, cats, books, laughs, months</span> <button class="spk" data-say="cups, cats, books, laughs, months">🔊</button></td></tr>
        <tr><td>/z/</td><td>Tras vocal o sonido sonoro: b, d, g, v, m, n, l, r, ð…</td><td><span class="en">days, dogs, plays, friends, weekends, lives</span> <button class="spk" data-say="days, dogs, plays, friends, weekends, lives">🔊</button></td></tr>
        <tr><td>/ɪz/</td><td>Tras s, z, ʃ, tʃ, ʒ, dʒ: sílaba extra</td><td><span class="en">buses, prizes, washes, watches, pages</span> <button class="spk" data-say="buses, prizes, washes, watches, pages">🔊</button></td></tr>
      </table>
      <p>La misma regla vale para <i>'s</i>: <span class="en">it's</span> /ɪts/, pero <span class="en">she's</span> /ʃiːz/ y <span class="en">John's</span> /dʒɒnz/. <button class="spk" data-say="It's late. She's tired. John's here.">🔊</button></p>` },

    { id: "dh", level: "B2", ipa: false, title: "/ð/ no es /d/", html: `
      <p>Ya dices bien la /θ/ de <span class="en">think</span>. La /ð/ es la misma posición con la garganta vibrando: es la <i>d</i> suave de «na<b>d</b>a» o «ca<b>d</b>a», con la lengua <b>asomando entre los dientes</b>. El fallo es usar la <i>d</i> fuerte de «<b>d</b>ía», con la lengua pegada detrás de los dientes. Ocurre sobre todo a principio de frase o tras pausa, donde el español pone <i>d</i> oclusiva.</p>
      <table class="grid">
        <tr><th>/d/</th><th>/ð/</th></tr>
        <tr><td><span class="en">day</span> <button class="spk" data-say="day">🔊</button></td><td><span class="en">they</span> <button class="spk" data-say="they">🔊</button></td></tr>
        <tr><td><span class="en">den</span> <button class="spk" data-say="den">🔊</button></td><td><span class="en">then</span> <button class="spk" data-say="then">🔊</button></td></tr>
        <tr><td><span class="en">dare</span> <button class="spk" data-say="dare">🔊</button></td><td><span class="en">there</span> <button class="spk" data-say="there">🔊</button></td></tr>
        <tr><td><span class="en">udder</span> <button class="spk" data-say="udder">🔊</button></td><td><span class="en">other</span> <button class="spk" data-say="other">🔊</button></td></tr>
        <tr><td><span class="en">breed</span> <button class="spk" data-say="breed">🔊</button></td><td><span class="en">breathe</span> <button class="spk" data-say="breathe">🔊</button></td></tr>
      </table>
      <p>Las palabras con /ð/ son casi siempre gramaticales y muy frecuentes: <span class="en">the, this, that, these, those, they, them, there, then, than, though, with</span> <button class="spk" data-say="the, this, that, these, those, they, them, there, then, than, though, with">🔊</button>. Y al final: <span class="en">clothes</span> /kləʊðz/, <span class="en">breathe</span>, <span class="en">smooth</span>.</p>
      <p>Ojo a los pares sustantivo /θ/ – verbo /ð/: <span class="en">breath / breathe</span> <button class="spk" data-say="breath, breathe">🔊</button>, <span class="en">bath / bathe</span>.</p>` },

    { id: "finales", level: "B2", ipa: false, title: "Consonantes finales y -ed", html: `
      <p>El español casi no termina palabras en <i>-t, -d, -k</i>, y el oído las suelta. En inglés esa consonante es a menudo <b>toda la gramática</b>: <span class="en">I don't know</span> frente a <span class="en">I do know</span>, <span class="en">I asked</span> frente a <span class="en">I ask</span>.</p>
      <table class="grid">
        <tr><th>Si la pierdes…</th><th>…se oye</th></tr>
        <tr><td><span class="en">I don't like it</span> <button class="spk" data-say="I don't like it.">🔊</button></td><td><span class="en">I do like it</span> (¡lo contrario!)</td></tr>
        <tr><td><span class="en">I started</span> <button class="spk" data-say="I started yesterday.">🔊</button></td><td><span class="en">I start</span></td></tr>
        <tr><td><span class="en">She asked me</span> <button class="spk" data-say="She asked me.">🔊</button></td><td><span class="en">She ask me</span></td></tr>
        <tr><td><span class="en">headache</span> <button class="spk" data-say="headache">🔊</button></td><td><span class="en">head cake</span> (no metas vocal)</td></tr>
      </table>
      <h4>Las tres -ed</h4>
      <table class="grid">
        <tr><th>Suena</th><th>Cuándo</th><th>Ejemplos</th></tr>
        <tr><td>/t/</td><td>Tras sonido sordo: p, k, s, f, ʃ, tʃ</td><td><span class="en">helped, asked, talked, washed</span> <button class="spk" data-say="helped, asked, talked, washed">🔊</button></td></tr>
        <tr><td>/d/</td><td>Tras vocal o sonido sonoro</td><td><span class="en">played, lived, called, changed</span> <button class="spk" data-say="played, lived, called, changed">🔊</button></td></tr>
        <tr><td>/ɪd/</td><td>Solo tras /t/ y /d/</td><td><span class="en">started, wanted, needed, decided</span> <button class="spk" data-say="started, wanted, needed, decided">🔊</button></td></tr>
      </table>
      <p>Nunca añadas vocal fuera de /ɪd/: <span class="en">helped</span> es una sílaba, /helpt/, no «help-it». Y nunca una <i>e</i> de apoyo antes: <span class="en">Spain, student, school</span> <button class="spk" data-say="Spain, student, school">🔊</button>, no «Espain».</p>
      <p><b>Grupos difíciles:</b> <span class="en">asked</span> /ɑːskt/, <span class="en">texts</span> /teksts/, <span class="en">months</span> /mʌnθs/, <span class="en">sixth</span> /sɪksθ/ <button class="spk" data-say="asked, texts, months, sixth">🔊</button>. Dilos despacio primero, consonante a consonante.</p>` },

    { id: "ing", level: "B2", ipa: false, title: "-ing termina en /ŋ/, no en /n/", html: `
      <p>La /ŋ/ es la <i>n</i> de «ta<b>n</b>go» o «ba<b>n</b>co»: se hace con la <b>parte de atrás de la lengua</b> contra el velo del paladar. La punta de la lengua no toca nada. Si cierras con la punta detrás de los dientes, sale /n/ y <span class="en">talking</span> suena a «talkin'», informal o descuidado.</p>
      <table class="grid">
        <tr><th>/n/</th><th>/ŋ/</th></tr>
        <tr><td><span class="en">sin</span> <button class="spk" data-say="sin">🔊</button></td><td><span class="en">sing</span> <button class="spk" data-say="sing">🔊</button></td></tr>
        <tr><td><span class="en">thin</span> <button class="spk" data-say="thin">🔊</button></td><td><span class="en">thing</span> <button class="spk" data-say="thing">🔊</button></td></tr>
        <tr><td><span class="en">win</span> <button class="spk" data-say="win">🔊</button></td><td><span class="en">wing</span> <button class="spk" data-say="wing">🔊</button></td></tr>
        <tr><td><span class="en">ran</span> <button class="spk" data-say="ran">🔊</button></td><td><span class="en">rang</span> <button class="spk" data-say="rang">🔊</button></td></tr>
        <tr><td><span class="en">ban</span> <button class="spk" data-say="ban">🔊</button></td><td><span class="en">bang</span> <button class="spk" data-say="bang">🔊</button></td></tr>
      </table>
      <p><b>Truco:</b> di «ta<b>n</b>go» y quédate en la <i>n</i>. Ese es el final de <span class="en">having, talking, doing</span> <button class="spk" data-say="having, talking, doing">🔊</button>.</p>
      <p>En británico estándar <b>no</b> hay /g/ después: <span class="en">singer</span> /ˈsɪŋə/, <span class="en">thing</span> /θɪŋ/. Sí la hay en <span class="en">finger, longer, English</span> /ˈɪŋɡlɪʃ/ <button class="spk" data-say="singer, finger, longer, English">🔊</button>.</p>` },

    { id: "linking", level: "C1", ipa: false, title: "Encadenar: consonante + vocal", html: `
      <p>En inglés hablado, la consonante final de una palabra se <b>pega a la vocal</b> de la siguiente. Esto te ayuda: la consonante que tiendes a perder pasa a ser el principio de la sílaba siguiente, y ahí no se pierde.</p>
      <table class="grid">
        <tr><th>Escrito</th><th>Suena</th><th></th></tr>
        <tr><td><span class="en">picked it up</span></td><td>pick-ti-tup</td><td><button class="spk" data-say="I picked it up.">🔊</button></td></tr>
        <tr><td><span class="en">asked about it</span></td><td>ask-ta-bou-tit</td><td><button class="spk" data-say="She asked about it.">🔊</button></td></tr>
        <tr><td><span class="en">it's an apple</span></td><td>it-sa-napple</td><td><button class="spk" data-say="It's an apple.">🔊</button></td></tr>
        <tr><td><span class="en">this is easy</span></td><td>thi-si-zeasy (con /z/)</td><td><button class="spk" data-say="This is easy.">🔊</button></td></tr>
        <tr><td><span class="en">talking about</span></td><td>talkin-ga-bout: la /ŋ/ se oye mejor</td><td><button class="spk" data-say="We were talking about it.">🔊</button></td></tr>
      </table>
      <h4>Cuándo sí se pierde la /t/ o la /d/ (nativo)</h4>
      <p>Entre dos consonantes, los nativos eliden la /t/ o /d/: <span class="en">next day</span> «nex day», <span class="en">last night</span>, <span class="en">mostly</span>, <span class="en">handbag</span> <button class="spk" data-say="next day, last night, mostly, handbag">🔊</button>. Eso es natural. Lo que no hacen es perderla <b>antes de vocal</b> ni cuando es la única marca de gramática: <span class="en">I don't eat</span>, <span class="en">I walked in</span> <button class="spk" data-say="I don't eat meat. I walked in.">🔊</button>.</p>
      <p>Y la /z/ sigue sonora antes de vocal o consonante sonora: <span class="en">is it</span>, <span class="en">was a</span>, <span class="en">because we</span> <button class="spk" data-say="Is it ready? It was a mess, because we were late.">🔊</button>.</p>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Pulsa Escuchar, fíjate en el final y deduce la regla.",
      items: [
        { say: "cats. dogs. buses.", ex: ["cats", "dogs", "buses"], q: "Las tres terminan en -s escrita. ¿Suenan igual?",
          o: ["No: /s/, /z/ y /ɪz/", "Sí, todas /s/", "Sí, todas /z/"], c: 0,
          why: "La -s depende del sonido anterior: sordo /s/, sonoro /z/, sibilante /ɪz/." },
        { say: "price. prize.", ex: ["price", "prize"], q: "¿En cuál dura más la vocal?",
          o: ["prize", "price", "Igual"], c: 0,
          why: "Antes de consonante sonora (/z/) la vocal se alarga. Es la pista que más usan los nativos." },
        { say: "helped. played. wanted.", ex: ["helped", "played", "wanted"], q: "¿Cuál tiene una sílaba más?",
          o: ["wanted", "helped", "played"], c: 0,
          why: "-ed solo añade sílaba (/ɪd/) tras /t/ o /d/." }
      ] },

    { id: "oido-sz", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "/s/ o /z/: ¿qué palabra has oído?",
      intro: "Pulsa Escuchar las veces que quieras. Fíjate en la duración de la vocal.",
      items: [
        { say: "buzz", o: ["bus", "buzz"], c: 1, why: "buzz /bʌz/: vibra y la vocal es algo más larga." },
        { say: "price", o: ["price", "prize"], c: 0, why: "price /praɪs/: vocal corta, /s/ sorda." },
        { say: "plays", o: ["place", "plays"], c: 1, why: "plays /pleɪz/." },
        { say: "rise", o: ["rice", "rise"], c: 1, why: "rise /raɪz/." },
        { say: "advice", o: ["advice", "advise"], c: 0, why: "El nombre advice lleva /s/; el verbo advise, /z/." },
        { say: "He gave me some good advice.", o: ["advice", "advise"], c: 0, why: "Nombre tras some: /s/." },
        { say: "Who won the prize?", o: ["price", "prize"], c: 1, why: "win a prize: /z/." },
        { say: "Can you close the door?", o: ["close /s/ (cerca)", "close /z/ (cerrar)"], c: 1, why: "El verbo close es /kləʊz/; el adjetivo (cerca) es /kləʊs/." }
      ] },

    { id: "clasifica-s", type: "mcq", icon: "🗂️", label: "Clasifica", level: "B2",
      title: "¿Cómo suena la -s?",
      intro: "Decide por el último sonido de la palabra base, no por la letra.",
      options: ["/s/", "/z/", "/ɪz/"],
      items: [
        { q: "weekends", c: 1, why: "weekend termina en /d/, sonora → /z/." },
        { q: "books", c: 0, why: "/k/ sorda → /s/." },
        { q: "pages", c: 2, why: "/dʒ/ → sílaba extra /ɪz/." },
        { q: "she plays", c: 1, why: "Vocal → /z/." },
        { q: "it works", c: 0, why: "/k/ → /s/." },
        { q: "he watches", c: 2, why: "/tʃ/ → /ɪz/." },
        { q: "clothes", c: 1, why: "/ð/ sonora → /z/: /kləʊðz/." },
        { q: "months", c: 0, why: "/θ/ sorda → /s/." },
        { q: "she lives", c: 1, why: "/v/ → /z/." },
        { q: "it's (it is)", c: 0, why: "/t/ → /s/: /ɪts/." },
        { q: "he's (he is)", c: 1, why: "Vocal → /z/: /hiːz/." },
        { q: "the boss's office", c: 2, why: "/s/ + 's → /ɪz/." }
      ] },

    { id: "z-oculta", type: "mcq", icon: "🐝", label: "Elige", level: "B2",
      title: "La /z/ escondida",
      intro: "Muchas palabras con s escrita suenan /z/. Elige la que se pronuncia con /s/ o /z/ según se pida.",
      items: [
        { q: "¿Cuál termina en /z/?", o: ["because", "bus", "us", "this"], c: 0, why: "because /bɪˈkɒz/. Tu palabra más frecuente con /z/ ensordecida." },
        { q: "¿Cuál termina en /s/?", o: ["this", "is", "was", "has"], c: 0, why: "this /ðɪs/. Las otras tres: /z/." },
        { q: "¿Cuál tiene /z/ en medio?", o: ["music", "basic", "faster", "sister"], c: 0, why: "music /ˈmjuːzɪk/." },
        { q: "¿Cuál termina en /z/?", o: ["always", "yes", "nice", "loose"], c: 0, why: "always /ˈɔːlweɪz/." },
        { q: "¿Cuál tiene /s/?", o: ["use (nombre: the use of)", "use (verbo: I use)", "lose", "choose"], c: 0, why: "El nombre use es /juːs/; el verbo, /juːz/." },
        { q: "¿Cuál es correcta?", o: ["his /hɪz/", "his /hɪs/", "his /his/"], c: 0, why: "his, is, as, has, does, was: todas /z/." }
      ] },

    { id: "dictado-z", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones.",
      items: [
        { say: "She plays tennis at weekends.", a: ["she plays tennis (at|on) (the )?weekends"], show: "She plays tennis at weekends.", why: "plays y weekends terminan en /z/." },
        { say: "Who won the prize?", a: ["who won the prize"], show: "Who won the prize?", why: "prize /z/, no price." },
        { say: "It was because of the rain.", a: ["it was because of the rain"], show: "It was because of the rain.", why: "was y because: /z/." },
        { say: "Her eyes are blue.", a: ["her eyes are blue"], show: "Her eyes are blue.", why: "eyes /aɪz/: suena como ice si la ensordeces." },
        { say: "These prices are crazy.", a: ["these prices are crazy"], show: "These prices are crazy.", why: "these /ðiːz/, prices /ˈpraɪsɪz/, crazy /ˈkreɪzi/." }
      ] },

    { id: "oido-dh", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "/ð/ o /d/",
      intro: "Escucha y elige la palabra exacta.",
      items: [
        { say: "they", o: ["day", "they"], c: 1, why: "they: lengua entre los dientes." },
        { say: "den", o: ["den", "then"], c: 0, why: "den: /d/ con la lengua detrás de los dientes." },
        { say: "there", o: ["dare", "there"], c: 1, why: "there /ðeə/." },
        { say: "breathe", o: ["breed", "breathe"], c: 1, why: "breathe /briːð/." },
        { say: "Then we went home.", o: ["Then we went home.", "Den we went home."], c: 0, why: "Tras pausa, cuesta más: then, no den." },
        { say: "I'll take those.", o: ["I'll take those.", "I'll take doze."], c: 0, why: "those /ðəʊz/." }
      ] },

    { id: "sonido-th", type: "mcq", icon: "👅", label: "Clasifica", level: "B2",
      title: "¿/ð/, /θ/ o /d/?",
      intro: "La /θ/ ya la dominas. Distingue cuándo la th es sonora.",
      options: ["/ð/", "/θ/", "/d/"],
      items: [
        { q: "this", c: 0, why: "Palabra gramatical: /ð/." },
        { q: "think", c: 1, why: "/θ/ sorda." },
        { q: "breathe (verbo)", c: 0, why: "Verbo: /ð/." },
        { q: "breath (nombre)", c: 1, why: "Nombre: /θ/." },
        { q: "mother", c: 0, why: "th entre vocales en palabras patrimoniales: /ð/." },
        { q: "Thursday", c: 1, why: "/θ/." },
        { q: "day", c: 2, why: "/d/: la lengua no asoma." },
        { q: "clothes", c: 0, why: "/kləʊðz/." },
        { q: "although", c: 0, why: "/ɔːlˈðəʊ/." },
        { q: "month", c: 1, why: "/mʌnθ/." }
      ] },

    { id: "dictado-dh", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Frases con /ð/",
      intro: "Escucha y escribe. Fíjate en they, then, there.",
      items: [
        { say: "They said there was nothing there.", a: ["they said there was nothing there"], show: "They said there was nothing there.", why: "Cuatro /ð/ y una /θ/ (nothing)." },
        { say: "I'd rather do it the other way.", a: ["i( 'd| would) rather do it the other way"], show: "I'd rather do it the other way.", why: "rather y other: /ð/ entre vocales." },
        { say: "Those clothes are better than these.", a: ["those clothes are better than these"], show: "Those clothes are better than these.", why: "those, clothes, than, these." },
        { say: "Take a deep breath and breathe out.", a: ["take a deep breath and breathe out"], show: "Take a deep breath and breathe out.", why: "breath /θ/, breathe /ð/." }
      ] },

    { id: "clasifica-ed", type: "mcq", icon: "🗂️", label: "Clasifica", level: "B2",
      title: "¿Cómo suena -ed?",
      intro: "Decide por el último sonido del verbo.",
      options: ["/t/", "/d/", "/ɪd/"],
      items: [
        { q: "helped", c: 0, why: "/p/ sorda: /helpt/, una sílaba." },
        { q: "started", c: 2, why: "Tras /t/: /ˈstɑːtɪd/." },
        { q: "asked", c: 0, why: "/ɑːskt/. Tres consonantes al final." },
        { q: "lived", c: 1, why: "/v/ sonora: /lɪvd/." },
        { q: "needed", c: 2, why: "Tras /d/: /ˈniːdɪd/." },
        { q: "talked", c: 0, why: "/tɔːkt/." },
        { q: "changed", c: 1, why: "/dʒ/ sonora: /tʃeɪndʒd/." },
        { q: "washed", c: 0, why: "/ʃ/ sorda: /wɒʃt/." },
        { q: "decided", c: 2, why: "Tras /d/: /dɪˈsaɪdɪd/." },
        { q: "played", c: 1, why: "Vocal: /pleɪd/." },
        { q: "laughed", c: 0, why: "gh = /f/, sorda: /lɑːft/." },
        { q: "used (I used my card)", c: 1, why: "/juːzd/. Ojo: used to (solía) es /juːst/." }
      ] },

    { id: "oido-final", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Está la consonante final?",
      intro: "Escucha y elige la frase exacta. La diferencia es una sola consonante.",
      items: [
        { say: "I don't like it.", o: ["I don't like it.", "I do like it."], c: 0, why: "La /t/ de don't cambia el sentido." },
        { say: "I helped them.", o: ["I helped them.", "I help them.", "I help it them."], c: 0, why: "helped /helpt/, sin vocal añadida." },
        { say: "She asked me.", o: ["She asked me.", "She asks me.", "She ask me."], c: 0, why: "/ɑːskt/." },
        { say: "We started at nine.", o: ["We started at nine.", "We start at nine."], c: 0, why: "-ed /ɪd/ = sílaba extra." },
        { say: "I've got a headache.", o: ["I've got a headache.", "I've got a head cake."], c: 0, why: "headache /ˈhedeɪk/: la /d/ se une a la vocal, sin /k/ antes." },
        { say: "They walked in.", o: ["They walked in.", "They walk in."], c: 0, why: "Antes de vocal la /t/ se pega: walk-tin." },
        { say: "I can't do it.", o: ["I can't do it.", "I can do it."], c: 0, why: "En británico también cambia la vocal, pero la /t/ suele oírse." }
      ] },

    { id: "dictado-final", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "No pierdas el final",
      intro: "Escucha y escribe. Vale con o sin contracciones.",
      items: [
        { say: "I don't think so.", a: ["i do not think so"], show: "I don't think so.", why: "don't: la /t/ se oye débil, pero está." },
        { say: "We talked about it last night.", a: ["we talked about it last night"], show: "We talked about it last night.", why: "talked about: talk-ta-bout." },
        { say: "She asked for the bill.", a: ["she asked for the bill"], show: "She asked for the bill.", why: "asked /ɑːskt/." },
        { say: "He texted me twice.", a: ["he texted me twice"], show: "He texted me twice.", why: "texted /ˈtekstɪd/." },
        { say: "I started the course in March.", a: ["i started the course in march"], show: "I started the course in March.", why: "started /ɪd/." }
      ] },

    { id: "oido-ing", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "/n/ o /ŋ/",
      intro: "Escucha y elige. /ŋ/ no tiene /g/ al final.",
      items: [
        { say: "sing", o: ["sin", "sing"], c: 1, why: "sing /sɪŋ/." },
        { say: "thin", o: ["thin", "thing"], c: 0, why: "thin /θɪn/: punta de la lengua arriba." },
        { say: "wing", o: ["win", "wing"], c: 1, why: "wing /wɪŋ/." },
        { say: "The phone rang.", o: ["The phone ran.", "The phone rang."], c: 1, why: "rang /ræŋ/." },
        { say: "ban", o: ["ban", "bang"], c: 0, why: "ban /bæn/." },
        { say: "What are you doing?", o: ["doing /ŋ/", "doin' /n/"], c: 0, why: "Versión estándar: /ˈduːɪŋ/." }
      ] },

    { id: "pares-match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada palabra con su transcripción",
      intro: "Toca una palabra y luego su IPA. Todo depende de la consonante final.",
      pairs: [
        ["price", "/praɪs/"], ["prize", "/praɪz/"], ["thin", "/θɪn/"], ["thing", "/θɪŋ/"], ["helped", "/helpt/"], ["they", "/ðeɪ/"]
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "La transcripción automática te ha entendido mal",
      intro: "Un programa ha transcrito lo que dijo un hablante español. Toca la palabra que salió mal por la pronunciación.",
      items: [
        { s: "I help it them with the move.", wrong: [1, 2], fix: "I helped them with the move.", why: "helped es /helpt/: una sílaba, sin vocal." },
        { s: "I've got a terrible head cake.", wrong: [4, 5], fix: "I've got a terrible headache.", why: "headache /ˈhedeɪk/." },
        { s: "Who won the first price?", wrong: [4], fix: "Who won the first prize?", why: "prize lleva /z/ y vocal larga." },
        { s: "I do like it at all.", wrong: [1], fix: "I don't like it at all.", why: "Se perdió la /t/ de don't." },
        { s: "Den we went to the beach.", wrong: [0], fix: "Then we went to the beach.", why: "/ð/ con la lengua entre los dientes." },
        { s: "I start the course last year.", wrong: [1], fix: "I started the course last year.", why: "Se perdió el /ɪd/ de started." },
        { s: "The phone ran twice.", wrong: [2], fix: "The phone rang twice.", why: "rang termina en /ŋ/, no en /n/." },
        { s: "Can you give me some advise?", wrong: [5], fix: "Can you give me some advice?", why: "El nombre es advice /s/; advise /z/ es el verbo." }
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "Un día complicado en Londres",
      intro: "En cada escena, tu pronunciación decide si te entienden. Elige lo que dirías (y cómo).",
      nodes: [
        { text: "En una cafetería pides un té. Quieres decir que lo quieres sin azúcar, pero la camarera parece confusa:",
          o: [
            { t: "I don't want sugar, thanks. (marcando bien la /t/ de don't)", ok: true, fb: "«No sugar, got it.»" },
            { t: "I do want sugar. (perdiendo la /t/)", fb: "Te trae dos sobres de azúcar." },
            { t: "I don want sugar.", fb: "Duda. La /t/ antes de consonante puede ser débil, pero tiene que estar." }
          ] },
        { text: "Te preguntan en la estación cuánto costó tu billete. Tú respondes:",
          o: [
            { t: "The price was twenty pounds. (/s/ en price, /z/ en was)", ok: true, fb: "«That's not bad at all.»" },
            { t: "The prize was twenty pounds.", fb: "«Did you win something?» Has dicho premio." },
            { t: "The price wass twenty pounds.", fb: "Se entiende, pero was con /s/ suena muy extranjero." }
          ] },
        { text: "En el hotel quieres explicar que ayudaste a una señora con sus maletas:",
          o: [
            { t: "I helped her with her bags. (/helpt/, una sílaba)", ok: true, fb: "«That's very kind of you.»" },
            { t: "I help it her with her bags.", fb: "La recepcionista no entiende qué es «it»." },
            { t: "I help her with her bags.", fb: "Suena a costumbre, no a algo que ya pasó." }
          ] },
        { text: "Te duele la cabeza. Vas a la farmacia:",
          o: [
            { t: "I've got a headache. (/ˈhedeɪk/)", ok: true, fb: "Te dan paracetamol." },
            { t: "I've got a head cake.", fb: "El farmacéutico se ríe: ¿una tarta de cabeza?" },
            { t: "I've got a headachee.", fb: "No añadas vocal al final." }
          ] },
        { text: "Al despedirte de un compañero por teléfono, preguntas qué está haciendo:",
          o: [
            { t: "What are you doing this evening? (/ŋ/ en doing, /ð/ en this)", ok: true, fb: "«Nothing much. Fancy a drink?»" },
            { t: "What are you doin' dis evening?", fb: "Te entiende, pero suena muy descuidado." },
            { t: "What are you do this evening?", fb: "Se perdió el -ing entero." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Día perfecto: todo el mundo te ha entendido a la primera." },
        { max: 2, text: "🎉 Algún malentendido, pero nada grave." },
        { max: 99, text: "☕ Ha sido un día largo. Repasa los finales de palabra y vuelve a Londres." }
      ] },

    // ---------- C1 ----------
    { id: "oido-linking", type: "mcq", icon: "🔗", label: "Oído", level: "C1",
      title: "Encadenamiento: ¿qué has oído?",
      intro: "Escucha frases a velocidad normal. La consonante final se pega a la vocal siguiente.",
      items: [
        { say: "I picked it up.", o: ["I picked it up.", "I pick it up.", "I picked up."], c: 0, why: "pick-ti-tup: la /t/ de -ed abre la sílaba siguiente." },
        { say: "She asked about it.", o: ["She asked about it.", "She asks about it.", "She ask about it."], c: 0, why: "ask-ta-bou-tit." },
        { say: "This is easy.", o: ["This is easy.", "This easy.", "Is this easy?"], c: 0, why: "thi-si-zeasy: la /z/ de is se pega a easy." },
        { say: "They lived abroad.", o: ["They lived abroad.", "They live abroad."], c: 0, why: "liv-da-broad." },
        { say: "Turn it off.", o: ["Turn it off.", "Turn off.", "Turn it of."], c: 0, why: "tur-ni-toff." },
        { say: "We were talking about it.", o: ["We were talking about it.", "We were talk about it."], c: 0, why: "talkin-ga-bout: la /ŋ/ pasa a la siguiente sílaba." }
      ] },

    { id: "elision", type: "mcq", icon: "✂️", label: "Elige", level: "C1",
      title: "¿Se puede perder esa /t/ o /d/?",
      intro: "Los nativos eliden /t/ y /d/ entre consonantes, pero no antes de vocal ni cuando marcan la gramática.",
      items: [
        { q: "next day", o: ["Sí, «nex day» es natural", "No, debe oírse"], c: 0, why: "Entre /s/ y /d/: elisión normal." },
        { q: "I walked in", o: ["Sí", "No, debe oírse"], c: 1, why: "Antes de vocal: walk-tin." },
        { q: "last night", o: ["Sí, «las night» es natural", "No"], c: 0, why: "Entre /s/ y /n/." },
        { q: "I don't agree", o: ["Sí", "No, debe oírse"], c: 1, why: "Antes de vocal y es la negación." },
        { q: "handbag", o: ["Sí, «hanbag» es natural", "No"], c: 0, why: "/d/ entre /n/ y /b/." },
        { q: "She started it", o: ["Sí", "No, debe oírse"], c: 1, why: "/ɪd/ es una sílaba entera y marca el pasado." },
        { q: "I asked a question", o: ["Sí", "No, debe oírse"], c: 1, why: "Antes de vocal y marca el pasado: ask-ta-question." }
      ] },

    { id: "transcripcion-c1", type: "error", icon: "🕵️", label: "Caza el error", level: "C1",
      title: "Subtítulos automáticos de una entrevista",
      intro: "El programa transcribió mal una palabra (o dos) de cada frase por culpa de la pronunciación. Tócala.",
      items: [
        { s: "I've been working here for six mons.", wrong: [6], fix: "I've been working here for six months.", why: "months /mʌnθs/: no te comas el grupo /nθs/." },
        { s: "She advice us to wait.", wrong: [1], fix: "She advised us to wait.", why: "advised /ədˈvaɪzd/: /z/ + /d/." },
        { s: "The prices rice every year.", wrong: [2], fix: "The prices rise every year.", why: "rise /raɪz/." },
        { s: "We were talkin about the budget.", wrong: [2], fix: "We were talking about the budget.", why: "/ŋ/ final que se pega a about." },
        { s: "I'd rather do it the udder way.", wrong: [5], fix: "I'd rather do it the other way.", why: "other /ˈʌðə/." },
        { s: "He text me twice yesterday.", wrong: [1], fix: "He texted me twice yesterday.", why: "texted /ˈtekstɪd/." },
        { s: "That's a very strange thin to say.", wrong: [4], fix: "That's a very strange thing to say.", why: "thing /θɪŋ/: con /n/ se entiende thin (delgado)." }
      ] },

    { id: "pares-c1", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "C1",
      title: "Pares nombre / verbo",
      intro: "Muchas parejas cambian solo la consonante final: sorda en el nombre, sonora en el verbo.",
      items: [
        { q: "¿Cómo se dice el verbo en «We need to ___ the plan»? (use)", o: ["/juːz/", "/juːs/"], c: 0, why: "Verbo use: /z/. Nombre use: /s/." },
        { q: "«I'll ___ you on the best option.» (advise)", o: ["/ədˈvaɪz/", "/ədˈvaɪs/"], c: 0, why: "Verbo advise /z/." },
        { q: "«The shop is ___ to my flat.» (close)", o: ["/kləʊs/", "/kləʊz/"], c: 0, why: "Adjetivo close (cerca) /s/." },
        { q: "«She went to ___ the baby.» (bathe)", o: ["/beɪð/", "/bɑːθ/"], c: 0, why: "Verbo bathe /ð/; nombre bath /θ/." },
        { q: "«They ___ in a small village.» (lives, verbo)", o: ["/lɪvz/", "/laɪvz/"], c: 0, why: "Verbo: /lɪvz/. Nombre plural lives: /laɪvz/." },
        { q: "¿Qué palabra tiene /ð/ como verbo?", o: ["teethe", "teeth", "tooth", "both"], c: 0, why: "teethe /tiːð/ (echar los dientes)." },
        { q: "«How did you ___ the house?» (house, verbo)", o: ["/haʊz/", "/haʊs/"], c: 0, why: "El verbo to house es /haʊz/." }
      ] },

    { id: "dictado-c1", type: "typed", icon: "🎧", label: "Dictado", level: "C1", exam: "B2 First / C1 Advanced · Speaking",
      title: "Dictado a velocidad normal",
      intro: "Frases largas con encadenamiento, grupos de consonantes y /z/. Vale con o sin contracciones.",
      items: [
        { say: "She asked us whether the prices had risen.", a: ["she asked us (whether|if) the prices had risen"], show: "She asked us whether the prices had risen.", why: "asked us: ask-tus. risen /ˈrɪzn/." },
        { say: "They've lived abroad for six months.", a: ["they have lived abroad for (six|6) months"], show: "They've lived abroad for six months.", why: "lived abroad: liv-da-broad; months /mʌnθs/." },
        { say: "I wasn't thinking about the other options.", a: ["i was not thinking about the other options"], show: "I wasn't thinking about the other options.", why: "thinking about: /ŋ/ encadenada; other /ð/." },
        { say: "He texted me as soon as he'd finished.", a: ["he texted me as soon as he( 'd| had) finished"], show: "He texted me as soon as he'd finished.", why: "texted /ɪd/; as soon as: /z/ + /s/." },
        { say: "These things always happen when you least expect them.", a: ["these things always happen when you least expect them"], show: "These things always happen when you least expect them.", why: "these /z/, things /ŋz/, always /z/, least expect: leas-tex-pect." }
      ] },

    { id: "oido-mix", type: "mcq", icon: "👂", label: "Oído", level: "C1", exam: "B2 First / C1 Advanced · Speaking",
      title: "Escucha y elige: repaso de toda la unidad",
      intro: "Cada frase tiene una trampa de consonante final.",
      items: [
        { say: "She's always worried about the prize.", o: ["She's always worried about the prize.", "She's always worried about the price."], c: 0, why: "prize /praɪz/, vocal larga." },
        { say: "They thought it was a good thing.", o: ["They thought it was a good thing.", "They thought it was a good thin."], c: 0, why: "thing /θɪŋ/." },
        { say: "He changed his mind.", o: ["He changed his mind.", "He change his mind."], c: 0, why: "changed /tʃeɪndʒd/: dos consonantes sonoras." },
        { say: "Then it started raining.", o: ["Then it started raining.", "Then it starts raining.", "Den it started raining."], c: 0, why: "/ð/, -ed /ɪd/ y -ing /ŋ/ en una frase." },
        { say: "Those buses are always late.", o: ["Those buses are always late.", "Those bus is always late."], c: 0, why: "buses /ˈbʌsɪz/: sílaba extra." },
        { say: "I didn't ask, I just guessed.", o: ["I didn't ask, I just guessed.", "I didn't ask, I just guess."], c: 0, why: "guessed /ɡest/." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1",
      title: "Palabras que solo se distinguen por una consonante",
      intro: "Escribe la palabra que pide el contexto: price o prize, rice o rise, advice o advise, thin o thing, breath o breathe…",
      text: "Last month I {0} the first {1} in a photography competition. The {2} was a weekend in Edinburgh, which was lucky, because the {3} of hotels there is crazy. My friend gave me some good {4}: take a deep {5} and enjoy it. I {6} to keep a diary, but the only {7} I wrote was a list of restaurants.",
      gaps: [
        { a: ["won"], show: "won" },
        { a: ["prize"], show: "prize" },
        { a: ["prize|reward"], show: "prize" },
        { a: ["price|cost"], show: "price" },
        { a: ["advice"], show: "advice" },
        { a: ["breath"], show: "breath" },
        { a: ["decided|wanted|tried|planned|meant"], show: "decided" },
        { a: ["thing"], show: "thing" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Verdadero o falso?",
      intro: "60 segundos. ¿La transcripción es correcta? Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "dogs → /dɒɡz/", ok: true },
        { s: "cats → /kætz/", ok: false, fix: "cats → /kæts/" },
        { s: "because → /bɪˈkɒs/", ok: false, fix: "because → /bɪˈkɒz/" },
        { s: "helped → /ˈhelpɪd/", ok: false, fix: "helped → /helpt/" },
        { s: "wanted → /ˈwɒntɪd/", ok: true },
        { s: "they → /ðeɪ/", ok: true },
        { s: "then → /den/", ok: false, fix: "then → /ðen/" },
        { s: "thing → /θɪŋ/", ok: true },
        { s: "singer → /ˈsɪŋɡə/", ok: false, fix: "singer → /ˈsɪŋə/" },
        { s: "finger → /ˈfɪŋɡə/", ok: true },
        { s: "pages → /ˈpeɪdʒɪz/", ok: true },
        { s: "asked → /ɑːskt/", ok: true },
        { s: "is → /ɪs/", ok: false, fix: "is → /ɪz/" },
        { s: "it's → /ɪts/", ok: true },
        { s: "clothes → /kləʊðz/", ok: true },
        { s: "played → /pleɪt/", ok: false, fix: "played → /pleɪd/" },
        { s: "advice (nombre) → /ədˈvaɪs/", ok: true },
        { s: "breathe → /briːθ/", ok: false, fix: "breathe → /briːð/" },
        { s: "rang → /ræn/", ok: false, fix: "rang → /ræŋ/" },
        { s: "needed → /ˈniːdɪd/", ok: true }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Pares mínimos",
      intro: "Encuentra las parejas: cada palabra con la que solo cambia una consonante.",
      pairs: [
        ["bus", "buzz"], ["price", "prize"], ["place", "plays"], ["day", "they"],
        ["den", "then"], ["sin", "sing"], ["ran", "rang"], ["breath", "breathe"]
      ] },

    { id: "escribe", type: "write", icon: "🎙️", label: "Lectura en voz alta", level: "B2-C1",
      title: "Graba y escucha",
      intro: "Escribe un párrafo corto sobre lo que hiciste el último fin de semana, léelo en voz alta grabándote con el móvil y escúchate con la lista delante.",
      checklist: [
        "Todas las /z/ vibran: is, was, because, plurales como days o friends.",
        "Cada -ed tiene su sonido (/t/, /d/ o /ɪd/) y ninguna vocal añadida.",
        "Las -t de don't, didn't, wasn't se oyen.",
        "Los -ing terminan en /ŋ/, con la punta de la lengua suelta.",
        "The, this, they con la lengua entre los dientes, también a principio de frase.",
        "Reto C1: encadeno consonante + vocal (picked it up, asked about it)."
      ],
      plan: [
        "Usa al menos cinco verbos en pasado regular (-ed).",
        "Incluye plurales y because.",
        "Lee primero despacio, luego a velocidad normal."
      ],
      words: [60, 100],
      model: "Last weekend my friends and I decided to visit the coast. We started early because the roads are always busy on Saturdays. When we arrived, it was raining, so we talked about going home, but then the sun came out. We walked along the beach, played cards in a café and watched the boats. I didn't want to leave. On Sunday I washed my clothes and relaxed." },

    { id: "speaking", type: "write", icon: "🗣️", label: "Speaking", level: "C1", exam: "B2 First / C1 Advanced · Speaking",
      title: "Turno largo: comparar dos fotos",
      genre: "Monólogo de un minuto (Speaking Part 2)", words: [120, 160], minutes: 10,
      task: "Imagina dos fotos: en una, una familia cenando en casa; en la otra, unos amigos en un restaurante con mucho ruido. Compáralas y di por qué crees que la gente ha elegido cada sitio. Escribe el guion y léelo en voz alta en un minuto, grabándote.",
      plan: [
        "Abre con una comparación: Both pictures show… whereas…",
        "Especula con verbos en pasado: They've probably decided… They looked…",
        "Usa because, plurales y -ing: they're talking, they're enjoying…",
        "Cierra con tu preferencia."
      ],
      useful: ["Both pictures show people sharing a meal.", "In the first one, they seem to be…", "whereas in the second…", "They've probably chosen it because…", "I'd rather… than…"],
      checklist: [
        "/z/ sonora en because, whereas, plurales y is/was.",
        "/ð/ en the, this, these, they, rather, other y although.",
        "-ing en /ŋ/ en talking, enjoying, having.",
        "-ed sin vocal añadida salvo tras /t/ o /d/ (decided /ɪd/, looked /t/).",
        "Encadenamiento en frases como talking about it, picked it."
      ],
      model: "Both pictures show people sharing a meal, but the atmosphere is very different. In the first one, a family is having dinner at home. They seem relaxed, and they're probably talking about their day. In the second one, a group of friends are eating in a crowded restaurant, whereas the family has chosen a quieter setting. The friends have probably decided to go out because it's a special occasion, maybe someone's birthday. They look as though they're enjoying themselves, although it must be hard to hear each other. Personally, I'd rather eat at home, because I can't stand noisy places, but I can see why people like the energy of restaurants.",
      next: "vuelve a grabarte una semana después y compara las dos grabaciones." }
  ],

  path: [
    { title: "/s/ y /z/", level: "B2", desc: "La garganta vibra: bus y buzz, plurales y 's", steps: [{ ex: "descubre", pre: true }, { t: "mapa" }, { t: "sz" }, { ex: "oido-sz" }, { ex: "clasifica-s" }, { ex: "z-oculta" }, { ex: "dictado-z" }] },
    { title: "/ð/ frente a /d/", level: "B2", desc: "they, then, there con la lengua entre los dientes", steps: [{ t: "dh" }, { ex: "oido-dh" }, { ex: "sonido-th" }, { ex: "dictado-dh" }] },
    { title: "Consonantes finales y -ed", level: "B2", desc: "don't, started, asked, helped", steps: [{ t: "finales" }, { ex: "clasifica-ed" }, { ex: "oido-final" }, { ex: "dictado-final" }] },
    { title: "-ing con /ŋ/", level: "B2", desc: "sing, thing, talking", steps: [{ t: "ing" }, { ex: "oido-ing" }, { ex: "pares-match" }] },
    { title: "Consolidación B2", level: "B2", desc: "Errores reales de transcripción", steps: [{ ex: "detective" }, { ex: "memory" }, { ex: "escribe" }] },
    { title: "Encadenamiento y elisión", level: "C1", desc: "picked it up; next day frente a I don't agree", steps: [{ t: "linking" }, { ex: "oido-linking" }, { ex: "elision" }] },
    { title: "Consolidación C1", level: "C1", desc: "Pares nombre/verbo, dictado rápido y examen oral", steps: [{ ex: "pares-c1" }, { ex: "transcripcion-c1" }, { ex: "dictado-c1" }, { ex: "cloze" }, { ex: "oido-mix" }, { ex: "speaking" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "londres", icon: "💂", title: "Un día complicado en Londres", desc: "Cinco situaciones en las que una consonante decide si te entienden.",
      steps: [{ ex: "historia" }] },
    { id: "subtitulos", icon: "🎬", title: "El corrector de subtítulos", desc: "Una productora te contrata para revisar subtítulos automáticos de entrevistas.",
      steps: [
        { say: "Bienvenido. Nuestro programa de <b>subtítulos automáticos</b> se equivoca cuando el hablante pierde consonantes. Primero, afina el oído." },
        { ex: "oido-final" },
        { say: "Ahora, el primer lote de subtítulos. Encuentra la palabra mal transcrita." },
        { ex: "detective" },
        { say: "El segundo lote es de una entrevista más rápida." },
        { ex: "transcripcion-c1" },
        { say: "Última prueba: sesenta segundos para revisar transcripciones fonéticas." },
        { ex: "contrarreloj" },
        { say: "Subtítulos impecables. La productora te ofrece un contrato fijo." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de comprensión y pronunciación", desc: "Tres pruebas seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "oido-mix" }, { ex: "dictado-c1" }, { ex: "transcripcion-c1" }] }
});
