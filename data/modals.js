/* Unidad: Modal verbs (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 26-37;
   Advanced Grammar in Use (3.ª ed.) unidades 18-28. Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "modals",
  title: "Modal verbs",
  subtitle: "Deducción, obligación, permiso y modales en pasado",
  block: "Verbos",
  icon: "🧭",
  // Palabras de pronunciación delicada: se muestra su IPA (británico) solo la primera vez que aparecen en la teoría.
  ipa: {
    could: "kʊd", should: "ʃʊd", would: "wʊd", must: "mʌst", ought: "ɔːt", able: "ˈeɪbl",
    "needn't": "ˈniːdnt", "mustn't": "ˈmʌsnt", allowed: "əˈlaʊd", managed: "ˈmænɪdʒd", supposed: "səˈpəʊzd", hardly: "ˈhɑːdli"
  },

  theory: [
    { id: "deduccion", level: "B2", title: "Deducción en presente: must, can't, might, could", html: `
      <p>Cuando no sabemos algo con certeza, el inglés gradúa la seguridad con un modal. El español lo hace con «debe de», «no puede ser», «a lo mejor».</p>
      <table class="grid">
        <tr><th>Seguridad</th><th>Modal</th><th>Ejemplo</th></tr>
        <tr><td>Casi seguro que sí</td><td><b>must</b></td><td><span class="en">The lights are on. They <b>must</b> be at home.</span></td></tr>
        <tr><td>Es posible</td><td><b>might / may / could</b></td><td><span class="en">She <b>might</b> be stuck in traffic.</span></td></tr>
        <tr><td>Casi seguro que no</td><td><b>can't</b></td><td><span class="en">That <b>can't</b> be Tom. He's in Japan.</span></td></tr>
      </table>
      <p>Lo contrario de <i>must</i> en deducción es <b>can't</b>, nunca <s>mustn't</s>. Y para «puede ser» en positivo no se usa <i>can</i>: <s>He can be at home now</s> → <span class="en">He <b>could / might</b> be at home now.</span></p>
      <p>Tu calco más visible: contestar <s>Can be.</s> El inglés necesita sujeto y prefiere <i>could</i> o <i>might</i>: <span class="en"><b>It could be.</b></span> / <span class="en"><b>It might be.</b></span> / <span class="en"><b>Could be.</b></span> (coloquial, pero con could). También <span class="en">Maybe.</span> o <span class="en">Possibly.</span></p>
      <p>Para algo en curso: <span class="en">He must <b>be working</b> late.</span></p>` },
    { id: "obligacion", level: "B2", title: "Obligación: must, have to, mustn't, don't have to", html: `
      <ul>
        <li><b>must</b>: obligación que siente quien habla o normas escritas. <span class="en">I must call my mum tonight.</span> <span class="en">Passengers must wear a seatbelt.</span></li>
        <li><b>have to</b>: obligación externa, y la única forma para pasado y futuro. <span class="en">I have to wear a uniform at work.</span> <span class="en">I <b>had to</b> wait an hour.</span> <span class="en">You'll <b>have to</b> book.</span></li>
      </ul>
      <p>En negativa cambian por completo:</p>
      <table class="grid">
        <tr><th>mustn't</th><th>don't have to / needn't</th></tr>
        <tr><td>Está prohibido: «no debes».<br><span class="en">You <b>mustn't</b> smoke here.</span></td><td>No es necesario: «no hace falta».<br><span class="en">You <b>don't have to</b> come if you're tired.</span></td></tr>
      </table>
      <p>Errores típicos: <s>must to go</s> (los modales van con infinitivo sin <i>to</i>), <s>I musted</s> (no tienen pasado: <i>had to</i>), <s>Do you must…?</s> (pregunta: <span class="en">Must you…? / Do you have to…?</span>).</p>
      <p>Consejo: <b>should</b> / <b>ought to</b> = «deberías». <span class="en">You <b>should</b> see a doctor.</span> <span class="en">You <b>ought to</b> apologise.</span> Más fuerte, con amenaza implícita: <b>had better</b> + infinitivo: <span class="en">You<b>'d better</b> leave now or you'll miss the train.</span> (no <s>had better to</s>, no <s>have better</s>).</p>` },
    { id: "capacidad", level: "B2", title: "Capacidad y permiso: can, could, be able to, may", html: `
      <ul>
        <li><b>can / could</b>: capacidad general en presente y pasado. <span class="en">I could swim when I was five.</span></li>
        <li><b>be able to</b> para los tiempos que <i>can</i> no tiene: <span class="en">I'd love to <b>be able to</b> play the piano.</span> <span class="en">I haven't <b>been able to</b> sleep.</span> Siempre con <b>to</b> + infinitivo: <s>able of doing</s>, <s>able to paying</s>.</li>
        <li>Un logro concreto en el pasado: <b>was able to / managed to</b>, no <i>could</i>. <span class="en">The fire spread fast, but everyone <b>managed to</b> escape.</span> En negativa sí vale: <span class="en">I <b>couldn't</b> open it.</span></li>
      </ul>
      <p>Permiso y peticiones, de menos a más formal:</p>
      <ul>
        <li><span class="en"><b>Can</b> I use your phone?</span> / <span class="en"><b>Could</b> I use your phone?</span> / <span class="en"><b>May</b> I use your phone?</span></li>
        <li><span class="en"><b>Could you</b> open the window?</span> / <span class="en"><b>Would you mind</b> open<b>ing</b> the window?</span> (tras <i>mind</i>, -ing; respuesta afirmativa: <span class="en">No, not at all.</span>)</li>
        <li><span class="en">Would you mind <b>if I</b> opened the window?</span></li>
      </ul>` },
    { id: "pasado", level: "B2", title: "Modales en pasado: must have, can't have, should have", html: `
      <p>Modal + <b>have</b> + participio para deducir o juzgar el pasado:</p>
      <table class="grid">
        <tr><th>Forma</th><th>Significado</th><th>Ejemplo</th></tr>
        <tr><td>must have done</td><td>seguro que pasó</td><td><span class="en">The road's wet. It <b>must have rained</b>.</span></td></tr>
        <tr><td>can't / couldn't have done</td><td>imposible que pasara</td><td><span class="en">She <b>can't have seen</b> me. She didn't say hello.</span></td></tr>
        <tr><td>might / may / could have done</td><td>quizá pasó</td><td><span class="en">I <b>might have left</b> it on the bus.</span></td></tr>
        <tr><td>should have done</td><td>era lo correcto y no se hizo</td><td><span class="en">You <b>should have told</b> me.</span></td></tr>
        <tr><td>shouldn't have done</td><td>se hizo y no debía</td><td><span class="en">I <b>shouldn't have eaten</b> so much.</span></td></tr>
      </table>
      <p>«Debí haberlo dicho» no es <s>I must have said it</s> (eso es «seguro que lo dije»): es <span class="en">I <b>should have said</b> it.</span> Y tras <i>have</i>, participio: <s>should have went</s> → <span class="en">should have gone</span>.</p>
      <p><i>Could have</i> también es una posibilidad que no ocurrió: <span class="en">You <b>could have</b> hurt yourself!</span> (podrías haberte hecho daño).</p>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: must've, can frente a can't, could", html: `
      <p>En los modales en pasado, <i>have</i> casi desaparece: se reduce a /əv/, como si se escribiera «must of». Eso no significa que debas escribir <s>must of</s>.</p>
      <table class="grid">
        <tr><th>Escrito</th><th>Suena</th><th>Escucha</th></tr>
        <tr><td><span class="en">must have</span></td><td>/ˈmʌstəv/</td><td><span class="en">It must've been expensive.</span> <button class="spk" data-say="It must've been expensive.">🔊</button></td></tr>
        <tr><td><span class="en">should have</span></td><td>/ˈʃʊdəv/</td><td><span class="en">You should've told me.</span> <button class="spk" data-say="You should've told me.">🔊</button></td></tr>
        <tr><td><span class="en">might have</span></td><td>/ˈmaɪtəv/</td><td><span class="en">She might've forgotten.</span> <button class="spk" data-say="She might've forgotten.">🔊</button></td></tr>
        <tr><td><span class="en">can't have</span></td><td>/ˈkɑːntəv/</td><td><span class="en">He can't have known.</span> <button class="spk" data-say="He can't have known.">🔊</button></td></tr>
      </table>
      <p><b>can</b> frente a <b>can't</b>: en afirmativa <i>can</i> es débil, /kən/, casi sin vocal; en negativa es fuerte y larga, /kɑːnt/, y la /t/ final a menudo no se oye. La diferencia está en la vocal, no en la t.</p>
      <ul>
        <li><span class="en">I can come.</span> <button class="spk" data-say="I can come.">🔊</button> /aɪ kən ˈkʌm/</li>
        <li><span class="en">I can't come.</span> <button class="spk" data-say="I can't come.">🔊</button> /aɪ ˈkɑːnt kʌm/</li>
      </ul>
      <p><i>could, should, would</i> llevan /ʊ/ corta, y la <i>l</i> es muda: no los alargues a «cuuud». <span class="en">could</span> <button class="spk" data-say="could">🔊</button> <span class="en">should</span> <button class="spk" data-say="should">🔊</button> <span class="en">mustn't</span> <button class="spk" data-say="mustn't">🔊</button> /ˈmʌsnt/ (la primera t es muda).</p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "needn", level: "C1", title: "needn't have frente a didn't need to", html: `
      <ul>
        <li><span class="en">I <b>needn't have cooked</b> so much.</span> Lo hice y no hacía falta (sobró comida).</li>
        <li><span class="en">I <b>didn't need to</b> cook.</span> No hacía falta, y normalmente no lo hice (aunque el contexto puede decir lo contrario).</li>
      </ul>
      <p>Pasa lo mismo con <span class="en">You <b>needn't have</b> bothered</span> (te has molestado sin necesidad), muy frecuente para agradecer.</p>` },
    { id: "c1", level: "C1", title: "will y would para hábitos y suposiciones; may well, might as well", html: `
      <ul>
        <li><b>will</b> para suposiciones sobre el presente: <span class="en">There's the doorbell. <b>That'll be</b> the postman.</span> (será el cartero)</li>
        <li><b>will / would</b> para hábitos típicos, a menudo con crítica: <span class="en">She<b>'ll</b> sit there for hours without saying a word.</span> <span class="en">When I was a child, my grandfather <b>would</b> tell us stories.</span> Con acento fuerte en <i>will</i>, irritación: <span class="en">He <b>WILL</b> leave his socks everywhere.</span></li>
        <li><b>may well / might well / could well</b> = es bastante probable: <span class="en">Prices <b>may well</b> go up again.</span></li>
        <li><b>might as well / may as well</b> = ya que estamos, total: <span class="en">The bus isn't coming. We <b>might as well</b> walk.</span></li>
        <li><b>could hardly</b> = apenas podía: <span class="en">I <b>could hardly</b> breathe.</span></li>
        <li><b>be supposed to / be meant to</b> = se supone que (norma, plan o fama): <span class="en">You<b>'re supposed to</b> wear a helmet.</span> <span class="en">This film <b>is meant to</b> be brilliant.</span> En pasado, plan fallido: <span class="en">I <b>was supposed to</b> call her, but I forgot.</span></li>
      </ul>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["He's been running. He must be tired.", "That can't be Sara. She's in Rome.", "She might be in the library."],
          q: "¿Qué expresan must, can't y might en estas frases?",
          o: ["Distintos grados de seguridad", "Obligación y prohibición", "Capacidad"], c: 0,
          why: "Son deducciones: must (casi seguro), might (posible), can't (imposible)." },
        { ex: ["You mustn't touch that. It's hot.", "You don't have to come. It's optional."],
          q: "¿Significan lo mismo mustn't y don't have to?",
          o: ["No: prohibido frente a no necesario", "Sí, los dos prohíben", "Sí, los dos son consejos"], c: 0,
          why: "mustn't = no debes; don't have to = no hace falta." },
        { ex: ["It must have rained.", "You should have told me.", "She can't have seen us."],
          q: "¿Qué estructura tienen en común?",
          o: ["Modal + have + participio", "Modal + to + infinitivo", "Modal + -ing"], c: 0,
          why: "Para hablar del pasado, el modal no cambia: cambia lo que va detrás (have + participio)." }
      ] },

    { id: "deduce-b2", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "must, can't, might, could",
      items: [
        { q: "She's been travelling for twenty hours. She ___ be exhausted.", o: ["must", "can't", "mustn't", "should"], c: 0, why: "Deducción casi segura: must." },
        { q: "That ___ be the right address. There's no number 80 on this street.", o: ["can't", "mustn't", "must", "doesn't have to"], c: 0, why: "Imposible: can't, nunca mustn't." },
        { q: "I'm not sure where Tom is. He ___ be at the gym.", o: ["might", "must", "can", "can't"], c: 0, why: "Posibilidad: might / could / may. Can no se usa para una posibilidad concreta." },
        { q: "—Is that Lucía's car? —I'm not sure. ___", o: ["It could be.", "Can be.", "It can be.", "Could."], c: 0, why: "Hace falta sujeto y could/might: It could be." },
        { q: "Don't phone now. They ___ having dinner.", o: ["might be", "might", "must to be", "can be"], c: 0, why: "Acción en curso: might be + -ing." },
        { q: "You ___ be hungry already! You've just had lunch.", o: ["can't", "mustn't", "don't have to", "might not"], c: 0, why: "Lo contrario de must en deducción es can't." }
      ] },

    { id: "obliga", type: "mcq", icon: "📋", label: "Elige", level: "B2",
      title: "must, have to, mustn't, don't have to",
      options: ["mustn't", "don't have to", "had to", "must"],
      items: [
        { q: "You ___ park here. It's for ambulances only.", c: 0, why: "Prohibido: mustn't." },
        { q: "It's Saturday tomorrow, so I ___ get up early.", c: 1, why: "No hace falta: don't have to." },
        { q: "The trains were on strike, so I ___ take a taxi.", c: 2, why: "Pasado de must/have to: had to." },
        { q: "I really ___ stop eating so much sugar.", c: 3, why: "Obligación que siente quien habla: must." },
        { q: "You ___ bring anything. We've got plenty of food.", c: 1, why: "No es necesario." },
        { q: "You ___ tell anyone. It's a secret.", c: 0, why: "Prohibición: no debes contarlo." }
      ] },

    { id: "consejo", type: "mcq", icon: "💡", label: "Elige", level: "B2",
      title: "should, ought to, had better",
      items: [
        { q: "You look awful. You ___ see a doctor.", o: ["should", "should to", "ought", "had better to"], c: 0, why: "should + infinitivo sin to." },
        { q: "We ___ to leave a tip. The service was great.", o: ["ought", "should", "had better", "must"], c: 0, why: "ought es el único que lleva to." },
        { q: "You'd ___ hurry or you'll miss the flight.", o: ["better", "best to", "rather", "better to"], c: 0, why: "had better + infinitivo, con consecuencia implícita." },
        { q: "You'd better ___ tell her yet.", o: ["not", "don't", "not to", "no"], c: 0, why: "Negativa: had better not + infinitivo." }
      ] },

    { id: "huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Completa con el modal adecuado",
      intro: "Escribe solo lo que falta (puede ser más de una palabra). Puedes usar contracciones.",
      items: [
        { pre: "I've lost my keys, so I", hint: "obligación, pasado", post: "call a locksmith.", a: ["had to"], show: "had to", why: "must no tiene pasado: had to." },
        { pre: "Since the operation, she", hint: "able, present perfect, negativa", post: "walk without help.", a: ["has not been able to"], show: "hasn't been able to", why: "can no tiene present perfect: been able to." },
        { pre: "The door was jammed, but we finally", hint: "manage", post: "open it.", a: ["managed to", "were able to"], show: "managed to", why: "Logro concreto en el pasado: managed to / were able to, no could." },
        { pre: "", hint: "petición formal con mind", post: "closing the door, please?", a: ["would you mind"], show: "Would you mind", why: "Would you mind + -ing." },
        { pre: "I'd love to", hint: "capacidad", post: "speak Japanese.", a: ["be able to"], show: "be able to", why: "Tras to, can no existe: be able to." },
        { pre: "In the future, you'll", hint: "obligación", post: "show a digital ID.", a: ["have to", "need to"], show: "have to", why: "Futuro de must: will have to." },
        { pre: "We", hint: "prohibido", post: "use our phones during the exam.", a: ["must not", "are not allowed to", "can not"], show: "mustn't", why: "Prohibición: mustn't / aren't allowed to / can't." }
      ] },

    { id: "pasado-mcq", type: "mcq", icon: "⏪", label: "Elige", level: "B2",
      title: "Deducción y crítica en el pasado",
      items: [
        { q: "The ground is wet. It ___ in the night.", o: ["must have rained", "must rain", "must have rain", "should have rained"], c: 0, why: "Deducción segura sobre el pasado: must have + participio." },
        { q: "She ___ the email. She replied to it an hour ago.", o: ["must have read", "can't have read", "shouldn't have read", "mustn't have read"], c: 0, why: "Respondió, luego lo leyó seguro." },
        { q: "He ___ the exam. He didn't even study.", o: ["can't have passed", "mustn't have passed", "must have passed", "shouldn't pass"], c: 0, why: "Imposible: can't have." },
        { q: "I failed. I ___ harder.", o: ["should have studied", "must have studied", "should study", "should have study"], c: 0, why: "Arrepentimiento: should have + participio." },
        { q: "I'm not sure where my wallet is. I ___ it in the taxi.", o: ["might have left", "must leave", "might left", "can have left"], c: 0, why: "Posibilidad en pasado: might / may / could have." },
        { q: "You ___ all that cake. Now you feel sick.", o: ["shouldn't have eaten", "mustn't have eaten", "can't have eaten", "shouldn't eat"], c: 0, why: "Crítica: shouldn't have." }
      ] },

    { id: "pasado-typed", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Modal + have + participio",
      intro: "Completa con el modal y el verbo entre paréntesis.",
      items: [
        { pre: "Nobody answered. They", hint: "must / go out", post: ".", a: ["must have gone out"], show: "must have gone out", why: "Tras have, participio: gone, no went." },
        { pre: "You", hint: "should / tell", post: "me you were vegetarian!", a: ["should have told"], show: "should've told", why: "Reproche: should have + told." },
        { pre: "She", hint: "can't / see", post: "us. She was looking the other way.", a: ["can not have seen", "could not have seen"], show: "can't have seen", why: "Imposible en pasado: can't / couldn't have." },
        { pre: "I", hint: "might / leave", post: "my umbrella at the office.", a: ["(might|may|could) have left"], show: "might have left", why: "Posibilidad en pasado." },
        { pre: "We", hint: "shouldn't / buy", post: "such a big car. It doesn't fit in the garage.", a: ["should not have bought"], show: "shouldn't have bought", why: "Arrepentimiento: shouldn't have + bought." },
        { pre: "Be careful! You", hint: "could / break", post: "your neck!", a: ["could have broken"], show: "could have broken", why: "Algo que pudo pasar y no pasó: could have." }
      ] },

    { id: "del-espanol", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "«Debe de», «puede ser», «debí haber»",
      intro: "Traduce al inglés. Cuidado con los calcos.",
      items: [
        { src: "—¿Es suyo? —Puede ser.", a: ["(it )?(could|might|may) be", "maybe", "possibly"], show: "It could be.", why: "Nunca Can be: sujeto + could/might." },
        { src: "Debe de estar en casa.", a: ["(he|she|they|you) must be (at )?home", "(he|she|they|you) must be in"], show: "She must be at home.", why: "«Debe de» (deducción) = must." },
        { src: "No puede ser verdad.", a: ["(it|that) can not be true", "(it|that) could not be true"], show: "That can't be true.", why: "Imposible: can't, no mustn't." },
        { src: "Debería haberte llamado.", a: ["i should have (called|phoned|rung) you", "i ought to have (called|phoned|rung) you"], show: "I should have called you.", why: "Reproche o arrepentimiento: should have + participio." },
        { src: "No hace falta que vengas.", a: ["you do not (have|need) to come", "you need not come", "there is no need (for you )?to come"], show: "You don't have to come.", why: "No necesario: don't have to / needn't, no mustn't." },
        { src: "No fui capaz de dormir.", a: ["i (was not able to|could not|did not manage to) sleep"], show: "I wasn't able to sleep.", why: "able to + infinitivo, nunca able of." },
        { src: "Seguro que se le olvidó.", a: ["(he|she|they) must have forgotten( it| about it)?"], show: "She must have forgotten.", why: "Deducción en pasado: must have + participio." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar las veces que quieras y elige la frase exacta.",
      items: [
        { say: "I can come tomorrow.", o: ["I can come tomorrow.", "I can't come tomorrow."], c: 0, why: "can débil /kən/: vocal casi inexistente." },
        { say: "I can't come tomorrow.", o: ["I can't come tomorrow.", "I can come tomorrow."], c: 0, why: "can't fuerte y larga /kɑːnt/." },
        { say: "It must've been expensive.", o: ["It must've been expensive.", "It must be expensive.", "It must have expensive."], c: 0, why: "must've /ˈmʌstəv/: la /əv/ es breve." },
        { say: "You should've told me.", o: ["You should've told me.", "You should tell me.", "You should told me."], c: 0, why: "should've suena «shúdev»." },
        { say: "She might've forgotten.", o: ["She might've forgotten.", "She might forget.", "She might forgotten."], c: 0, why: "might've + participio." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa. Vale con o sin contracciones, pero no escribas «of».",
      items: [
        { say: "You should've told me.", a: ["you should have told me"], show: "You should've told me.", why: "Se oye /əv/, se escribe have." },
        { say: "He can't have known.", a: ["he can not have known"], show: "He can't have known.", why: "can't fuerte, have débil." },
        { say: "We mustn't be late.", a: ["we must not be late"], show: "We mustn't be late.", why: "mustn't /ˈmʌsnt/: la primera t no suena." },
        { say: "Would you mind waiting a moment?", a: ["would you mind waiting (a moment|a minute|a second)"], show: "Would you mind waiting a moment?", why: "would /wʊd/ con /ʊ/ corta." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "You must to wear a helmet on site.", wrong: [2], fix: "You must wear a helmet on site.", why: "Los modales van sin to." },
        { s: "She mustn't be at work. Her car isn't there.", wrong: [1], fix: "She can't be at work. Her car isn't there.", why: "Deducción negativa: can't." },
        { s: "I'm not able of concentrating with this noise.", wrong: [3], fix: "I'm not able to concentrate with this noise.", why: "able to + infinitivo." },
        { s: "You should have went to the doctor.", wrong: [3], fix: "You should have gone to the doctor.", why: "Tras have, participio: gone." },
        { s: "We had better to leave before it gets dark.", wrong: [3], fix: "We had better leave before it gets dark.", why: "had better + infinitivo sin to." },
        { s: "Would you mind to open the window?", wrong: [3], fix: "Would you mind opening the window?", why: "mind + -ing." },
        { s: "He could escape before the police arrived.", wrong: [1], fix: "He managed to escape before the police arrived.", why: "Logro concreto: managed to / was able to." },
        { s: "You mustn't pay now. You can pay later.", wrong: [1], fix: "You don't have to pay now. You can pay later.", why: "No es necesario: don't have to." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "I'm sure she forgot about the meeting.", key: "MUST", pre: "She", post: "about the meeting.", a: ["must have forgotten"], show: "must have forgotten", why: "I'm sure + pasado → must have + participio." },
        { src: "It wasn't necessary for us to bring food.", key: "HAVE", pre: "We", post: "bring food.", a: ["did not have to"], show: "didn't have to", why: "wasn't necessary → didn't have to." },
        { src: "It was a mistake to lend him money.", key: "SHOULD", pre: "I", post: "him money.", a: ["should not have lent"], show: "shouldn't have lent", why: "Error pasado → shouldn't have + participio." },
        { src: "It's impossible that he wrote this.", key: "CAN'T", pre: "He", post: "this.", a: ["can not have written"], show: "can't have written", why: "Imposible en pasado: can't have." },
        { src: "Smoking is not permitted in the building.", key: "ALLOWED", pre: "You", post: "in the building.", a: ["are not allowed to smoke"], show: "aren't allowed to smoke", why: "not permitted → not allowed to." },
        { src: "I'd advise you to apologise.", key: "BETTER", pre: "You", post: "apologise.", a: ["('d|had) better"], show: "'d better", why: "Consejo fuerte: had better." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿En cuál está prohibido?", o: ["You don't have to use your phone.", "You mustn't use your phone."], c: 1, why: "mustn't = prohibido." },
        { q: "¿En cuál quien habla está casi seguro?", o: ["He must have left.", "He might have left."], c: 0, why: "must = casi seguro; might = quizá." },
        { q: "¿En cuál se compró pan aunque no hacía falta?", o: ["I needn't have bought bread.", "I didn't need to buy bread."], c: 0, why: "needn't have: se hizo innecesariamente." },
        { q: "¿Cuál es un reproche?", o: ["You must have called.", "You should have called."], c: 1, why: "should have: no lo hiciste y debías." },
        { q: "¿En cuál consiguió salir del edificio en llamas?", o: ["He could leave the building.", "He was able to leave the building."], c: 1, why: "Logro concreto: was able to." },
        { q: "¿Cuál es una deducción sobre ahora mismo?", o: ["That'll be the courier.", "That'll be the courier tomorrow."], c: 0, why: "will de suposición presente: será el mensajero." }
      ] },

    { id: "needn", type: "mcq", icon: "🧺", label: "Elige", level: "C1",
      title: "needn't have, didn't need to, could hardly",
      items: [
        { q: "I took an umbrella, but it didn't rain. I ___ it.", o: ["needn't have taken", "didn't need to take", "mustn't have taken", "couldn't take"], c: 0, why: "Lo llevé sin necesidad: needn't have." },
        { q: "Thanks for the flowers! You really ___ .", o: ["needn't have", "didn't need", "mustn't have", "shouldn't"], c: 0, why: "Fórmula de agradecimiento: You needn't have." },
        { q: "The room was so smoky I ___ see.", o: ["could hardly", "couldn't hardly", "hardly could not", "can hardly not"], c: 0, why: "hardly ya es negativo: could hardly." },
        { q: "It was a public holiday, so I ___ go to work, and I stayed in bed.", o: ["didn't need to", "needn't have", "mustn't", "couldn't hardly"], c: 0, why: "No era necesario y no fui." }
      ] },

    { id: "c1-usos", type: "mcq", icon: "🧠", label: "Elige", level: "C1",
      title: "will, would, may well, might as well, supposed to",
      items: [
        { q: "Someone's at the door. ___ my sister. She said she'd pop round.", o: ["That'll be", "That must to be", "That can be", "That's being"], c: 0, why: "will para suposición: that'll be." },
        { q: "When we were kids, our dad ___ take us fishing every Sunday.", o: ["would", "will", "used", "was used to"], c: 0, why: "would para hábito pasado (acciones, no estados)." },
        { q: "There's nothing on TV. We ___ go to bed.", o: ["might as well", "may well", "had well", "could as well"], c: 0, why: "might as well = total, ya que no hay nada mejor." },
        { q: "Interest rates ___ rise again next year, according to analysts.", o: ["may well", "might as well", "would", "are meant"], c: 0, why: "may well = es bastante probable." },
        { q: "You ___ to wear trainers in the gym, not boots.", o: ["are supposed", "suppose", "are supposing", "should"], c: 0, why: "be supposed to = es la norma." },
        { q: "This restaurant ___ to be the best in town.", o: ["is meant", "means", "is meaning", "must"], c: 0, why: "be meant to = dicen que es." }
      ] },

    { id: "kwt-c1", type: "typed", icon: "🔑", label: "Transformación", level: "C1", exam: "C1 Advanced · Use of English Part 4",
      title: "Modales con matiz",
      intro: "Completa con entre tres y seis palabras, incluida la palabra clave.",
      items: [
        { src: "It wasn't necessary for you to wash the dishes, but thanks.", key: "NEEDN'T", pre: "You", post: "the dishes, but thanks.", a: ["need not have washed"], show: "needn't have washed", why: "Hecho innecesariamente: needn't have + participio." },
        { src: "The plan was for me to meet her at six, but I forgot.", key: "SUPPOSED", pre: "I", post: "her at six, but I forgot.", a: ["was supposed to meet"], show: "was supposed to meet", why: "Plan fallido: was supposed to." },
        { src: "It's quite likely that they'll cancel the match.", key: "WELL", pre: "They", post: "the match.", a: ["(may|might|could) well cancel"], show: "may well cancel", why: "Muy probable: may well." },
        { src: "There's no reason not to walk, since the bus isn't coming.", key: "AS", pre: "We", post: "walk, since the bus isn't coming.", a: ["(might|may) as well"], show: "might as well", why: "Sin mejor alternativa: might as well." },
        { src: "I was very tired and almost unable to keep my eyes open.", key: "HARDLY", pre: "I was so tired I", post: "my eyes open.", a: ["could hardly keep"], show: "could hardly keep", why: "Casi incapaz: could hardly." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden. Toca una ya colocada para devolverla.",
      items: [
        { a: ["You should have told me earlier."], why: "should have + participio." },
        { a: ["She can't have seen the message."], why: "can't have + participio." },
        { a: ["Would you mind closing the window?"], why: "Would you mind + -ing." },
        { a: ["We might as well take a taxi."], why: "might as well + infinitivo." },
        { a: ["I wasn't able to finish the report."], why: "able to + infinitivo." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO es correcta?", o: ["She musts go.", "She must go.", "She has to go.", "She'd better go."], c: 0, why: "Los modales no llevan -s." },
        { q: "¿Cuál NO es correcta?", o: ["Can be.", "It could be.", "Could be.", "It might be."], c: 0, why: "Can be no responde «puede ser»." },
        { q: "¿Cuál NO expresa deducción?", o: ["You mustn't smoke here.", "It must be late.", "He can't be serious.", "They might be lost."], c: 0, why: "mustn't es prohibición." },
        { q: "¿Cuál NO es correcta?", o: ["I will can help you.", "I'll be able to help you.", "I can help you tomorrow.", "I could help you tomorrow."], c: 0, why: "Dos modales seguidos no: will be able to." }
      ] },

    { id: "match", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Cada modal con su significado",
      intro: "Toca un modal de la izquierda y luego su significado.",
      pairs: [
        ["mustn't", "está prohibido"], ["don't have to", "no hace falta"], ["can't be", "es imposible"],
        ["must have", "seguro que pasó"], ["should have", "debió y no lo hizo"], ["might as well", "total, ya que…"]
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "The missing laptop",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "When I got to the office, my laptop wasn't on my desk. Someone {0} have moved it, I thought, because I was sure I'd left it there. My colleague said it {1} have been the cleaners, but they never touch anything. Then I remembered: I had taken it home. I {2} have checked my bag before panicking! I was so embarrassed I could {3} look at anyone. Next time I'll {4} to be more careful, or I'd {5} buy a bag with a big label.",
      gaps: [
        { a: ["must"], show: "must" },
        { a: ["might|may|could"], show: "might" },
        { a: ["should"], show: "should" },
        { a: ["hardly|barely|scarcely"], show: "hardly" },
        { a: ["have|need|try"], show: "have" },
        { a: ["better"], show: "better" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Decide lo más rápido que puedas. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "You must to be careful.", ok: false, fix: "You must be careful." },
        { s: "She can't be at home. Her car's gone.", ok: true },
        { s: "Can be.", ok: false, fix: "It could be." },
        { s: "I should have studied more.", ok: true },
        { s: "He must have went home.", ok: false, fix: "He must have gone home." },
        { s: "You don't have to come if you're busy.", ok: true },
        { s: "I'm able of doing it.", ok: false, fix: "I'm able to do it." },
        { s: "We'd better leave now.", ok: true },
        { s: "We had better to leave now.", ok: false, fix: "We had better leave now." },
        { s: "Would you mind opening the door?", ok: true },
        { s: "Would you mind to open the door?", ok: false, fix: "Would you mind opening the door?" },
        { s: "I will can come tomorrow.", ok: false, fix: "I'll be able to come tomorrow." },
        { s: "That'll be the postman.", ok: true },
        { s: "She mustn't be Spanish. Her accent is Irish.", ok: false, fix: "She can't be Spanish." },
        { s: "We might as well start.", ok: true },
        { s: "I couldn't hardly hear.", ok: false, fix: "I could hardly hear." },
        { s: "You needn't have bothered.", ok: true },
        { s: "Do you must work tomorrow?", ok: false, fix: "Do you have to work tomorrow?" },
        { s: "I had to wait for an hour.", ok: true },
        { s: "You should of told me.", ok: false, fix: "You should have told me." }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2",
      title: "Del español al modal",
      intro: "Encuentra las parejas: cada expresión española con su equivalente inglés.",
      pairs: [
        ["debe de estar", "must be"], ["no puede ser", "can't be"], ["puede que esté", "might be"], ["debí haberlo hecho", "should have done"],
        ["no hace falta", "don't have to"], ["más vale que", "had better"], ["se supone que", "be supposed to"], ["conseguí", "managed to"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "El misterio del piso compartido",
      intro: "Alguien se ha comido tu tarta en el piso que compartes en Londres. Investiga eligiendo siempre la frase bien construida.",
      nodes: [
        { text: "Abres la nevera: la tarta ha desaparecido. Tu compañero Sam pregunta qué pasa. Dices:",
          o: [
            { t: "Someone must have eaten my cake!", ok: true, fb: "Sam abre mucho los ojos: «Not me, I swear!»" },
            { t: "Someone must eat my cake!", fb: "Suena a orden: «¡alguien tiene que comerse mi tarta!». Pasado: must have eaten." },
            { t: "Someone should have ate my cake!", fb: "Dos problemas: should have es reproche, y el participio es eaten." }
          ] },
        { text: "Sam dice que estuvo en el trabajo todo el día. Tú le crees:",
          o: [
            { t: "Then it can't have been you.", ok: true, fb: "«Exactly. What about Priya?»" },
            { t: "Then it mustn't have been you.", fb: "Deducción negativa: can't have, no mustn't have." },
            { t: "Then can't be you.", fb: "Falta sujeto, y para el pasado hace falta have been." }
          ] },
        { text: "Sam pregunta si fue Priya. No lo sabes con seguridad:",
          o: [
            { t: "It might have been. She was home all afternoon.", ok: true, fb: "Sam asiente: «Let's ask her.»" },
            { t: "Can be. She was home all afternoon.", fb: "Calco de «puede ser»: It might have been / It could be." },
            { t: "It must be. She was home all afternoon.", fb: "Demasiado seguro, y la tarta desapareció en el pasado." }
          ] },
        { text: "Priya confiesa, avergonzada. Le dices con calma:",
          o: [
            { t: "You should have asked me first.", ok: true, fb: "«You're right. I'm so sorry.»" },
            { t: "You must have asked me first.", fb: "Eso significa «seguro que me preguntaste». Reproche: should have." },
            { t: "You should asked me first.", fb: "Falta have: should have asked." }
          ] },
        { text: "Priya se ofrece a comprarte otra, pero ya es tarde:",
          o: [
            { t: "You don't have to. Just buy one tomorrow.", ok: true, fb: "Priya sonríe aliviada y promete una tarta de chocolate." },
            { t: "You mustn't. Just buy one tomorrow.", fb: "mustn't prohíbe; querías decir que no hace falta." },
            { t: "You haven't to. Just buy one tomorrow.", fb: "No es inglés estándar (como mucho, haven't got to en registro coloquial). Lo normal: You don't have to." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Detective impecable. Al día siguiente hay tarta para todo el piso." },
        { max: 2, text: "🎉 Caso resuelto, con un par de tropiezos." },
        { max: 99, text: "🍰 El caso sigue abierto. Repasa la teoría y vuelve a la cocina." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Un error que cometí",
      intro: "Escribe cinco o seis frases sobre algo que salió mal: qué pasó, qué crees que causó el problema y qué deberías haber hecho.",
      checklist: [
        "He hecho al menos una deducción en pasado (must have, can't have, might have).",
        "He usado should have o shouldn't have para un arrepentimiento.",
        "He distinguido mustn't de don't have to si hablo de normas.",
        "Tras have he puesto siempre participio (gone, eaten, told).",
        "Reto C1: he incluido needn't have, was supposed to o might as well."
      ],
      plan: [
        "Cuenta brevemente qué salió mal.",
        "Deduce causas con must have / might have / can't have.",
        "Cierra con lo que deberías haber hecho y lo que harás la próxima vez."
      ],
      words: [70, 110],
      model: "Last month I missed a flight to Dublin. I was supposed to be at the airport by six, but I got there at half past. The alarm must have failed, or I might have switched it off in my sleep. It can't have been the taxi's fault, because it arrived on time. I should have checked in online, and I shouldn't have stayed up so late. I needn't have packed so much either: I had to pay for a new ticket anyway." },

    { id: "redacta-correo", type: "write", icon: "📧", label: "Redacción", level: "B2", exam: "B2 First · Writing Part 2 (carta o correo)",
      title: "Consejos para un nuevo compañero de piso",
      genre: "Correo informal", words: [120, 160], minutes: 25,
      task: "Un estudiante inglés va a vivir en tu piso compartido. Escríbele explicando las normas de la casa, lo que no hace falta que traiga y algunos consejos para sus primeras semanas.",
      plan: [
        "Bienvenida breve.",
        "Normas: must / mustn't / have to.",
        "Lo que no es necesario: don't have to / needn't.",
        "Consejos: should, ought to, had better."
      ],
      useful: ["You'll have to…", "You mustn't…", "You don't have to bring…", "You'd better…", "You're supposed to…"],
      checklist: [
        "mustn't solo para prohibiciones; don't have to para lo que no hace falta.",
        "Ningún modal + to (must to ✗) salvo ought to, have to, be able to.",
        "had better sin to.",
        "Tono informal: contracciones y preguntas al lector."
      ],
      model: "Hi Oliver,\n\nWe're really looking forward to having you in the flat! Here are a few things you should know.\n\nThere aren't many rules, but you mustn't leave dirty dishes in the sink overnight, and you have to take the bins out on Thursdays when it's your turn. We're also supposed to keep the noise down after eleven, because the neighbours are quite strict.\n\nYou don't have to bring sheets or towels: we've got plenty. You needn't buy a bike either, as the metro is just round the corner.\n\nAs for advice, you'd better get a transport card in your first week, because it's much cheaper. You should also try the bakery downstairs. It might well become your favourite place!\n\nSee you soon,\nLaura",
      next: "reescribe las normas como un aviso formal para el portal del edificio." }
  ],

  // Recorrido de la unidad: cada etapa enlaza su teoría con su práctica.
  path: [
    { title: "Deducción en presente", level: "B2", desc: "must, can't, might, could y «puede ser»", steps: [{ ex: "descubre", pre: true }, { t: "deduccion" }, { ex: "deduce-b2" }] },
    { title: "Obligación y consejo", level: "B2", desc: "must, have to, mustn't, should, had better", steps: [{ t: "obligacion" }, { ex: "obliga" }, { ex: "consejo" }] },
    { title: "Capacidad y permiso", level: "B2", desc: "can, be able to, managed to, would you mind", steps: [{ t: "capacidad" }, { ex: "huecos" }, { ex: "match" }] },
    { title: "Modales en pasado", level: "B2", desc: "must have, can't have, should have", steps: [{ t: "pasado" }, { ex: "pasado-mcq" }, { ex: "pasado-typed" }, { ex: "del-espanol" }] },
    { title: "Pronunciación", level: "B2", desc: "must've, can frente a can't", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo lo anterior, mezclado", steps: [{ ex: "detective" }, { ex: "kwt-b2" }, { ex: "redacta-correo" }] },
    { title: "needn't have y could hardly", level: "C1", desc: "Necesidad en pasado", steps: [{ t: "needn" }, { ex: "needn" }, { ex: "gemelas" }] },
    { title: "Matices C1", level: "C1", desc: "will de suposición, may well, supposed to", steps: [{ t: "c1" }, { ex: "c1-usos" }, { ex: "kwt-c1" }, { ex: "ordena" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "tarta", icon: "🍰", title: "El misterio del piso compartido", desc: "Cinco deducciones para descubrir quién se comió tu tarta.",
      steps: [{ ex: "historia" }] },
    { id: "normas", icon: "📜", title: "El revisor de normas", desc: "Una residencia de estudiantes te pide revisar sus carteles y avisos.",
      steps: [
        { say: "Bienvenido. Nuestros carteles confunden <b>prohibido</b> con <b>no hace falta</b>. Calienta: une cada modal con su significado." },
        { ex: "match" },
        { say: "Ahora revisa los avisos. Cada frase tiene un fallo." },
        { ex: "detective" },
        { say: "La directora dicta en castellano. Cuidado con «puede ser» y «no hace falta»." },
        { ex: "del-espanol" },
        { say: "Última prueba: sesenta segundos contra el reloj." },
        { ex: "contrarreloj" },
        { say: "Carteles impecables. Los residentes ya saben qué pueden y qué no." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "cloze" }, { ex: "kwt-b2" }, { ex: "kwt-c1" }] }
});
