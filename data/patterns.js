/* Unidad: Verb patterns (B2 con extensión a C1).
   Fuentes del temario: English Grammar in Use (5.ª ed.) unidades 53-66;
   Advanced Grammar in Use (3.ª ed.), unidades de verb patterns. Todos los ejercicios son originales. */
(window.UNITS = window.UNITS || []).push({
  id: "patterns",
  title: "Verb patterns",
  subtitle: "Verbo + -ing, to, make/let, want sb to, would rather",
  block: "Verbos",
  icon: "🧬",
  ipa: {
    avoid: "əˈvɔɪd", suggest: "səˈdʒest", consider: "kənˈsɪdə", refuse: "rɪˈfjuːz", manage: "ˈmænɪdʒ",
    regret: "rɪˈɡret", rather: "ˈrɑːðə", capable: "ˈkeɪpəbl", attend: "əˈtend", insist: "ɪnˈsɪst",
    recommend: "ˌrekəˈmend", essential: "ɪˈsenʃl", deny: "dɪˈnaɪ", afford: "əˈfɔːd", persuade: "pəˈsweɪd"
  },

  theory: [
    { id: "ing", level: "B2", title: "Verbos que piden -ing", html: `
      <p>Tras estos verbos el segundo verbo va en <b>-ing</b>, aunque en español usemos infinitivo:</p>
      <p><b>avoid, enjoy, mind, suggest, consider, finish, keep, deny, risk, imagine, miss, practise, admit, put off, give up, can't help, can't stand, it's worth, it's no use</b></p>
      <ul>
        <li><span class="en">I always avoid <b>talking</b> about politics.</span> <s>avoid to talk</s> («evitar hablar»)</li>
        <li><span class="en">Would you mind <b>closing</b> the window?</span></li>
        <li><span class="en">She suggested <b>going</b> by train.</span> <s>suggested to go</s></li>
        <li><span class="en">I can't help <b>laughing</b> when he does that.</span></li>
      </ul>` },
    { id: "to", level: "B2", title: "Verbos que piden to + infinitivo", html: `
      <p><b>decide, hope, manage, refuse, agree, offer, promise, plan, afford, seem, pretend, threaten, learn, fail, tend, arrange</b></p>
      <ul>
        <li><span class="en">We managed <b>to finish</b> on time.</span></li>
        <li><span class="en">He refused <b>to answer</b>.</span></li>
        <li>Negativa: <b>not</b> delante de <i>to</i>: <span class="en">I decided <b>not to go</b>.</span> <s>to don't go</s>, <s>to not going</s></li>
      </ul>
      <p>Ojo: <b>hope</b> no admite objeto + to. «Espero que estés bien» es <span class="en">I hope <b>you are</b> well</span>, nunca <s>I hope you to be</s>.</p>` },
    { id: "obj", level: "B2", title: "Verbo + persona + to: want sb to", html: `
      <p>«Quiero que vengas» no lleva <i>that</i> en inglés: <span class="en">I want <b>you to come</b>.</span> <s>I want that you come</s></p>
      <p>Igual con <b>want, would like, expect, ask, tell, advise, allow, encourage, persuade, remind, warn, invite, need</b>:</p>
      <ul>
        <li><span class="en">They expect <b>us to finish</b> by Friday.</span></li>
        <li><span class="en">She told <b>me not to worry</b>.</span></li>
      </ul>
      <p>Pero <b>suggest</b> y <b>recommend</b> no siguen este patrón: <span class="en">He suggested <b>that I apply</b>.</span> <s>suggested me to apply</s></p>` },
    { id: "make", level: "B2", title: "make, let, have, help: infinitivo sin to", html: `
      <ul>
        <li><b>make</b> sb do (obligar o provocar): <span class="en">It makes me <b>feel</b> nervous.</span> <s>makes me to feel</s> («hace que me sienta»)</li>
        <li><b>let</b> sb do (permitir): <span class="en">My parents let me <b>stay</b> up late.</span></li>
        <li><b>have</b> sb do (encargar): <span class="en">I'll have the receptionist <b>call</b> you.</span></li>
        <li><b>help</b> sb (to) do: las dos valen: <span class="en">She helped me (to) move.</span></li>
      </ul>
      <p>En pasiva <i>make</i> recupera el <i>to</i>: <span class="en">We were made <b>to wait</b>.</span> <i>let</i> no tiene pasiva: se usa <span class="en">be allowed to</span>.</p>` },
    { id: "cambio", level: "B2", title: "Verbos que cambian de significado", html: `
      <table class="grid">
        <tr><th>Verbo</th><th>+ to</th><th>+ -ing</th></tr>
        <tr><td>remember / forget</td><td>acordarse de hacer algo (antes): <span class="en">Remember to lock the door.</span></td><td>recordar algo hecho: <span class="en">I remember locking it.</span></td></tr>
        <tr><td>stop</td><td>pararse para hacer otra cosa: <span class="en">We stopped to buy water.</span></td><td>dejar de: <span class="en">I stopped smoking.</span></td></tr>
        <tr><td>try</td><td>intentar (esfuerzo): <span class="en">I tried to open it.</span></td><td>probar (experimento): <span class="en">Try restarting it.</span></td></tr>
        <tr><td>regret</td><td>lamentar comunicar: <span class="en">We regret to inform you…</span></td><td>arrepentirse: <span class="en">I regret saying that.</span></td></tr>
        <tr><td>go on</td><td>pasar a otra cosa: <span class="en">She went on to become CEO.</span></td><td>seguir con lo mismo: <span class="en">He went on talking.</span></td></tr>
        <tr><td>mean</td><td>tener intención: <span class="en">I didn't mean to hurt you.</span></td><td>implicar: <span class="en">It means getting up at six.</span></td></tr>
      </table>` },
    { id: "able", level: "B2", title: "able to, capable of, would rather, it's important that", html: `
      <ul>
        <li><b>be able to</b> + infinitivo: <span class="en">I wasn't able <b>to concentrate</b>.</span> <s>able of doing</s>. Con preposición: <b>capable of</b> + -ing: <span class="en">She's capable of <b>doing</b> it.</span></li>
        <li><b>would rather</b> + infinitivo sin to (uno mismo): <span class="en">I'd rather <b>stay</b> in.</span> Para otra persona, + pasado: <span class="en">Would you rather I <b>ignored</b> it?</span> <s>Do you prefer I ignore it?</s></li>
        <li><b>prefer</b>: <span class="en">I prefer <b>walking</b> to driving.</span> / <span class="en">I'd prefer <b>you to stay</b>.</span></li>
        <li><b>It's important that</b> + oración: <span class="en">It's important <b>that you don't</b> learn it by heart.</span> o <span class="en">It's important <b>for you not to</b> learn it…</span> <s>important you to don't</s></li>
      </ul>` },
    { id: "prep", level: "B2", title: "Preposición + -ing; look forward to, be used to", html: `
      <p>Tras cualquier preposición, el verbo va en <b>-ing</b>: <span class="en">She left <b>without saying</b> goodbye. I'm interested <b>in learning</b> Arabic.</span></p>
      <p>Cuidado con el <b>to</b> que es preposición: <span class="en">I look forward to <b>hearing</b> from you. I'm used to <b>getting up</b> early. I object to <b>paying</b>.</span></p>
      <p>Regla rápida: si detrás puedes poner un sustantivo (<i>I look forward to the weekend</i>), el <i>to</i> es preposición y pide -ing.</p>` },
    { id: "calcos", level: "B2", title: "Calcos de verbos que conviene vigilar", html: `
      <ul>
        <li>«asistir a clase» → <span class="en"><b>attend</b> a class</span>. <i>assist</i> significa ayudar.</li>
        <li>«llevar a cabo» → <span class="en"><b>carry out</b> an experiment</span>, no <s>carry</s> a secas.</li>
        <li>«profundizar en» → <span class="en"><b>go deeper into</b> / <b>go into</b> detail</span>. <s>deep in</s> no es verbo.</li>
        <li>«casarse con» → <span class="en">get married <b>to</b></span>, no <s>with</s>.</li>
        <li>«ten cuidado con» alguien → <span class="en"><b>watch out for</b> / <b>beware of</b></span>; <i>be careful with</i> es para objetos frágiles.</li>
      </ul>` },
    { id: "pron", level: "B2", ipa: false, title: "Cómo suena: to débil y la terminación -ing", html: `
      <table class="grid">
        <tr><th>Escrito</th><th>Suena</th><th>Fíjate</th></tr>
        <tr><td><span class="en">want to go</span> <button class="spk" data-say="I want to go.">🔊</button></td><td>/tə/</td><td><i>to</i> sin acento casi es «te» con vocal neutra. Solo suena /tuː/ al final o con énfasis.</td></tr>
        <tr><td><span class="en">managed to</span> <button class="spk" data-say="We managed to finish.">🔊</button></td><td>/ˈmænɪdʒd tə/</td><td>La -ed se funde con la t de <i>to</i>.</td></tr>
        <tr><td><span class="en">talking</span> <button class="spk" data-say="talking">🔊</button></td><td>/ˈtɔːkɪŋ/</td><td>Termina en /ŋ/, sonido nasal en el velo del paladar, como la n de «tengo». No es /n/ (<i>talkin'</i>, coloquial) ni lleva /g/ fuerte.</td></tr>
        <tr><td><span class="en">thing / thin</span> <button class="spk" data-say="thing. thin.">🔊</button></td><td>/θɪŋ/ – /θɪn/</td><td>Si dices /n/, <i>sing</i> se oye como <i>sin</i>.</td></tr>
      </table>
      <p>Frase entera: <span class="en">I'm looking forward to seeing you.</span> <button class="spk" data-say="I'm looking forward to seeing you.">🔊</button></p>
      <p class="muted">La voz es una grabación sintética con acento británico: sirve para entrenar el oído, pero no sustituye a un hablante real.</p>` },
    { id: "subj", level: "C1", title: "Subjuntivo: insist that he be", html: `
      <p>Tras <b>insist, suggest, recommend, demand, propose, request</b> y <b>it is essential / vital / important that</b>, el registro formal usa el verbo en forma base, sin <i>s</i> y sin tiempo:</p>
      <ul>
        <li><span class="en">The board insisted that he <b>be</b> informed.</span></li>
        <li><span class="en">It is essential that every applicant <b>submit</b> a CV.</span></li>
        <li>Negativa: <span class="en">I recommend that she <b>not sign</b> it.</span></li>
      </ul>
      <p>En inglés británico también vale <i>should</i>: <span class="en">insisted that he should be informed</span>, o el presente normal en registro informal.</p>` },
    { id: "perf", level: "C1", title: "Infinitivos y gerundios perfectos y pasivos", html: `
      <ul>
        <li><b>to have done</b>: anterioridad: <span class="en">He seems <b>to have left</b>.</span> <span class="en">I'd like <b>to have seen</b> it.</span></li>
        <li><b>having done</b>: <span class="en">She denied <b>having taken</b> it.</span> (también <i>denied taking</i>)</li>
        <li><b>to be done</b>: <span class="en">I expect <b>to be told</b>.</span></li>
        <li><b>being done</b>: <span class="en">I hate <b>being interrupted</b>.</span> <span class="en">She avoided <b>being seen</b>.</span></li>
      </ul>` },
    { id: "sentidos", level: "C1", title: "Verbos de percepción: see sb do / doing", html: `
      <ul>
        <li>Infinitivo sin to: acción completa: <span class="en">I saw him <b>cross</b> the road.</span> (de principio a fin)</li>
        <li>-ing: acción en curso, un fragmento: <span class="en">I saw him <b>crossing</b> the road.</span></li>
        <li>En pasiva, con to: <span class="en">He was seen <b>to leave</b>.</span></li>
      </ul>
      <p>Igual con <b>hear, watch, notice, feel</b>.</p>` }
  ],

  exercises: [
    { id: "descubre", type: "mcq", icon: "🔍", label: "Descubre la regla", level: "B2", fixed: true,
      title: "Antes de leer la teoría",
      intro: "Lee los ejemplos y deduce la regla tú mismo.",
      items: [
        { ex: ["I avoid driving at night.", "Do you mind waiting?", "She suggested taking a taxi.", "I enjoy cooking."],
          q: "¿Qué forma tiene el segundo verbo?", o: ["-ing", "to + infinitivo", "infinitivo sin to"], c: 0,
          why: "avoid, mind, suggest y enjoy piden -ing, aunque en español digamos «evitar conducir»." },
        { ex: ["We decided to leave.", "He refused to pay.", "I hope to see you soon.", "They managed to escape."],
          q: "¿Y aquí?", o: ["to + infinitivo", "-ing", "infinitivo sin to"], c: 0,
          why: "decide, refuse, hope y manage piden to + infinitivo." },
        { ex: ["It made me laugh.", "Let me help.", "I'll have him call you."],
          q: "¿Qué tienen en común?", o: ["Persona + infinitivo sin to", "Persona + to + infinitivo", "Persona + -ing"], c: 0,
          why: "make, let y have: infinitivo sin to. «Hace que me ría» no es «makes me to laugh»." }
      ] },

    { id: "ing-to", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "B2",
      title: "-ing o to",
      items: [
        { q: "I always avoid ___ about money with friends.", o: ["talking", "to talk", "talk", "to talking"], c: 0, why: "avoid + -ing." },
        { q: "We finally managed ___ a table.", o: ["to book", "booking", "book", "to booking"], c: 0, why: "manage + to." },
        { q: "Would you mind ___ a bit louder?", o: ["speaking", "to speak", "speak", "that you speak"], c: 0, why: "mind + -ing." },
        { q: "He refused ___ the contract.", o: ["to sign", "signing", "sign", "to signing"], c: 0, why: "refuse + to." },
        { q: "Have you considered ___ abroad?", o: ["studying", "to study", "study", "for studying"], c: 0, why: "consider + -ing." },
        { q: "I can't afford ___ a new laptop right now.", o: ["to buy", "buying", "buy", "to buying"], c: 0, why: "afford + to." },
        { q: "She couldn't help ___ when she saw his face.", o: ["laughing", "to laugh", "laugh", "laughed"], c: 0, why: "can't help + -ing = no poder evitar." },
        { q: "They agreed ___ the meeting.", o: ["to postpone", "postponing", "postpone", "on postpone"], c: 0, why: "agree + to." }
      ] },

    { id: "huecos", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "Pon el verbo en su forma correcta",
      intro: "Escribe solo lo que falta.",
      items: [
        { pre: "I've given up", hint: "eat", post: "meat.", a: ["eating"], show: "eating", why: "give up + -ing." },
        { pre: "She promised", hint: "not tell", post: "anyone.", a: ["not to tell"], show: "not to tell", why: "promise + to; not va delante de to." },
        { pre: "It's no use", hint: "complain", post: "now.", a: ["complaining"], show: "complaining", why: "it's no use + -ing." },
        { pre: "They threatened", hint: "call", post: "the police.", a: ["to call"], show: "to call", why: "threaten + to." },
        { pre: "Do you fancy", hint: "go", post: "out tonight?", a: ["going"], show: "going", why: "fancy + -ing." },
        { pre: "He seems", hint: "know", post: "everyone here.", a: ["to know"], show: "to know", why: "seem + to." },
        { pre: "I'm thinking of", hint: "change", post: "jobs.", a: ["changing"], show: "changing", why: "Tras preposición, -ing." }
      ] },

    { id: "obj-to", type: "typed", icon: "👉", label: "Completa", level: "B2",
      title: "Quiero que… → want sb to",
      intro: "Completa con la persona entre paréntesis y el verbo.",
      items: [
        { pre: "My boss wants", hint: "me / work", post: "on Saturday.", a: ["me to work"], show: "me to work", why: "want + persona + to." },
        { pre: "They expect", hint: "us / be", post: "on time.", a: ["us to be"], show: "us to be", why: "expect sb to." },
        { pre: "She told", hint: "him / not wait", post: "for her.", a: ["him not to wait"], show: "him not to wait", why: "tell sb not to." },
        { pre: "Can you remind", hint: "me / buy", post: "milk?", a: ["me to buy"], show: "me to buy", why: "remind sb to." },
        { pre: "I'd like", hint: "you / meet", post: "my sister.", a: ["you to meet"], show: "you to meet", why: "would like sb to." },
        { pre: "The teacher advised", hint: "them / read", post: "more.", a: ["them to read"], show: "them to read", why: "advise sb to." }
      ] },

    { id: "make-let", type: "mcq", icon: "🎛️", label: "Elige", level: "B2",
      title: "make, let, have, help",
      items: [
        { q: "Sad films always make me ___ .", o: ["cry", "to cry", "crying", "cried"], c: 0, why: "make sb + infinitivo sin to." },
        { q: "My parents didn't let me ___ out late.", o: ["go", "to go", "going", "went"], c: 0, why: "let sb do." },
        { q: "We were made ___ for two hours.", o: ["to wait", "wait", "waiting", "waited"], c: 0, why: "En pasiva, make lleva to." },
        { q: "I'll have my assistant ___ you the details.", o: ["send", "to send", "sending", "sent"], c: 0, why: "have sb do = encargar." },
        { q: "Could you help me ___ this box?", o: ["carry", "carrying", "for carry", "carried"], c: 0, why: "help sb (to) do; aquí la opción válida es sin to." },
        { q: "Students aren't ___ to use phones in class.", o: ["allowed", "let", "made", "had"], c: 0, why: "let no tiene pasiva: be allowed to." }
      ] },

    { id: "cambio-mcq", type: "mcq", icon: "🔄", label: "Elige", level: "B2",
      title: "Mismo verbo, otro significado",
      items: [
        { q: "Did you remember ___ the door? It's open.", o: ["to lock", "locking"], c: 0, why: "Acordarse de hacer algo pendiente: to." },
        { q: "I clearly remember ___ the door. Someone else opened it.", o: ["locking", "to lock"], c: 0, why: "Recuerdo algo que hice: -ing." },
        { q: "We stopped ___ petrol on the way.", o: ["to get", "getting"], c: 0, why: "Paramos para echar gasolina: to (finalidad)." },
        { q: "If the printer doesn't work, try ___ it off and on again.", o: ["turning", "to turn"], c: 0, why: "Probar como experimento: -ing." },
        { q: "We regret ___ you that the flight has been cancelled.", o: ["to inform", "informing"], c: 0, why: "regret to inform: lamentar comunicar." },
        { q: "After the talk, she went on ___ questions for an hour.", o: ["answering", "to answer"], c: 0, why: "Siguió haciendo lo mismo: -ing." },
        { q: "Sorry, I didn't mean ___ you.", o: ["to interrupt", "interrupting"], c: 0, why: "mean to = tener intención." }
      ] },

    { id: "cambio-typed", type: "typed", icon: "✏️", label: "Completa", level: "B2",
      title: "to o -ing según el significado",
      items: [
        { pre: "Don't forget", hint: "call", post: "your grandmother tomorrow.", a: ["to call"], show: "to call", why: "Algo pendiente: to." },
        { pre: "I'll never forget", hint: "see", post: "the sea for the first time.", a: ["seeing"], show: "seeing", why: "Recuerdo de algo vivido: -ing." },
        { pre: "I tried", hint: "open", post: "the jar, but it was too tight.", a: ["to open"], show: "to open", why: "Intento fallido: to." },
        { pre: "Taking this job would mean", hint: "move", post: "to Leeds.", a: ["moving"], show: "moving", why: "mean = implicar: -ing." },
        { pre: "I regret", hint: "not learn", post: "German when I lived in Berlin.", a: ["not (learning|having learned|having learnt)"], show: "not learning", why: "Arrepentimiento: -ing; not delante." }
      ] },

    { id: "able-rather", type: "mcq", icon: "⚖️", label: "Elige", level: "B2",
      title: "able, capable, would rather, important that",
      items: [
        { q: "I wasn't able ___ on the lecture.", o: ["to concentrate", "of concentrating", "concentrating", "to concentrating"], c: 0, why: "able to; capable of. «Capaz de» engaña." },
        { q: "She's perfectly capable ___ it herself.", o: ["of doing", "to do", "doing", "of do"], c: 0, why: "capable of + -ing." },
        { q: "Would you rather I ___ the email?", o: ["ignored", "ignore", "to ignore", "ignoring"], c: 0, why: "would rather + otra persona + pasado." },
        { q: "I'd rather ___ at home tonight.", o: ["stay", "to stay", "staying", "stayed"], c: 0, why: "would rather + infinitivo sin to para uno mismo." },
        { q: "It's important ___ learn the list by heart.", o: ["that you don't", "you to don't", "that you not to", "you don't to"], c: 0, why: "It's important that + oración completa." },
        { q: "I hope ___ feeling better.", o: ["you're", "you to be", "that you to be", "you being"], c: 0, why: "hope + oración: I hope you're…" },
        { q: "I'd prefer ___ me first.", o: ["you to ask", "that you asking", "you ask to", "asking you"], c: 0, why: "would prefer sb to do." }
      ] },

    { id: "prep-ing", type: "typed", icon: "🧷", label: "Completa", level: "B2",
      title: "Preposición + -ing y el to traicionero",
      items: [
        { pre: "I look forward to", hint: "hear", post: "from you.", a: ["hearing"], show: "hearing", why: "look forward to + -ing: to es preposición." },
        { pre: "She's used to", hint: "work", post: "nights.", a: ["working"], show: "working", why: "be used to + -ing = estar acostumbrado." },
        { pre: "He left without", hint: "say", post: "goodbye.", a: ["saying"], show: "saying", why: "without + -ing." },
        { pre: "I'm not very good at", hint: "remember", post: "names.", a: ["remembering"], show: "remembering", why: "good at + -ing." },
        { pre: "Thank you for", hint: "come", post: ".", a: ["coming"], show: "coming", why: "for + -ing." },
        { pre: "When I was a child I used to", hint: "walk", post: "to school.", a: ["walk"], show: "walk", why: "used to (hábito pasado) + infinitivo. Distinto de be used to." }
      ] },

    { id: "calcos-mcq", type: "mcq", icon: "🪤", label: "Elige", level: "B2",
      title: "El verbo justo",
      items: [
        { q: "Are you going to ___ the conference in May?", o: ["attend", "assist", "assist to", "attend to"], c: 0, why: "Asistir a un evento: attend." },
        { q: "The lab ___ several experiments last year.", o: ["carried out", "carried", "made out", "brought"], c: 0, why: "llevar a cabo: carry out." },
        { q: "I'd like to ___ that topic in the next class.", o: ["go deeper into", "deep in", "deepen in", "profound"], c: 0, why: "profundizar en: go deeper into / go into." },
        { q: "His sister got married ___ a German engineer.", o: ["to", "with", "by", "for"], c: 0, why: "get married to." },
        { q: "___ people who promise you easy money.", o: ["Watch out for", "Take care with", "Care of", "Look after"], c: 0, why: "Prevenir sobre personas: watch out for / beware of." }
      ] },

    { id: "oido", type: "mcq", icon: "👂", label: "Oído", level: "B2",
      title: "¿Qué has oído?",
      intro: "Pulsa Escuchar y elige la frase exacta.",
      items: [
        { say: "I want to go.", o: ["I want to go.", "I want you go.", "I wanted go."], c: 0, why: "to débil /tə/: casi no se oye, pero está." },
        { say: "She stopped talking.", o: ["She stopped talking.", "She stopped to talk.", "She stops talking."], c: 0, why: "Terminación /ɪŋ/." },
        { say: "He's thinking.", o: ["He's thinking.", "He's thinkin' it.", "He thinks."], c: 0, why: "/ˈθɪŋkɪŋ/: dos /ŋ/." },
        { say: "I'm used to it.", o: ["I'm used to it.", "I used to it.", "I'm using it."], c: 0, why: "used to suena /juːstə/." },
        { say: "Let me try.", o: ["Let me try.", "Let me to try.", "Let me trying."], c: 0, why: "let + infinitivo sin to." }
      ] },

    { id: "dictado", type: "typed", icon: "🎧", label: "Dictado", level: "B2",
      title: "Escribe lo que oyes",
      intro: "Escucha y escribe la frase completa.",
      items: [
        { say: "I'm looking forward to seeing you.", a: ["i am looking forward to seeing you"], show: "I'm looking forward to seeing you.", why: "to + -ing." },
        { say: "She made me wait outside.", a: ["she made me wait outside"], show: "She made me wait outside.", why: "make + infinitivo sin to." },
        { say: "We managed to finish in time.", a: ["we managed to finish (in|on) time"], show: "We managed to finish in time.", why: "El to débil se pega a managed." },
        { say: "Would you mind opening the window?", a: ["would you mind opening the window"], show: "Would you mind opening the window?", why: "mind + -ing." }
      ] },

    { id: "detective", type: "error", icon: "🕵️", label: "Caza el error", level: "B2",
      title: "Toca la palabra que está mal",
      intro: "Cada frase tiene un único fallo. Un solo intento.",
      items: [
        { s: "I always avoid to talk about my job.", wrong: [3, 4], fix: "I always avoid talking about my job.", why: "avoid + -ing." },
        { s: "It doesn't make me to do anything.", wrong: [4], fix: "It doesn't make me do anything.", why: "make sb do, sin to." },
        { s: "I hope you to be as happy as I am.", wrong: [3, 4], fix: "I hope you are as happy as I am.", why: "hope + oración, no objeto + to." },
        { s: "Are you able of doing it alone?", wrong: [3, 4], fix: "Are you able to do it alone?", why: "able to do; capable of doing." },
        { s: "She suggested me to apply for the job.", wrong: [2], fix: "She suggested that I apply for the job.", why: "suggest no admite persona + to." },
        { s: "I'm looking forward to see you.", wrong: [4], fix: "I'm looking forward to seeing you.", why: "to preposición + -ing." },
        { s: "I want that you come with me.", wrong: [2], fix: "I want you to come with me.", why: "want sb to, sin that." }
      ] },

    { id: "kwt-b2", type: "typed", icon: "🔑", label: "Transformación", level: "B2", exam: "B2 First · Use of English Part 4",
      title: "Reescribe con la palabra clave",
      intro: "Completa la segunda frase para que signifique lo mismo. Usa la palabra dada sin cambiarla, entre dos y cinco palabras.",
      items: [
        { src: "\"Don't forget to bring your passport,\" she said to me.", key: "REMINDED", pre: "She", post: "my passport.", a: ["reminded me to (bring|take)"], show: "reminded me to bring", why: "remind sb to." },
        { src: "My parents didn't allow me to go to the party.", key: "LET", pre: "My parents", post: "to the party.", a: ["(did not|would not) let me go"], show: "didn't let me go", why: "allow sb to → let sb do." },
        { src: "I'd prefer to stay at home tonight.", key: "RATHER", pre: "I", post: "at home tonight.", a: ["(would|'d) rather stay"], show: "'d rather stay", why: "would prefer to → would rather + infinitivo." },
        { src: "I find it hard to get up early.", key: "USED", pre: "I", post: "up early.", a: ["(am not|'m not) used to getting", "(am|'m) not (yet )?used to getting"], show: "'m not used to getting", why: "be used to + -ing." },
        { src: "Perhaps we could go by bus, Ana said.", key: "SUGGESTED", pre: "Ana", post: "by bus.", a: ["suggested (going|that we (should )?go)"], show: "suggested going", why: "suggest + -ing / that…" },
        { src: "He succeeded in fixing the car.", key: "MANAGED", pre: "He", post: "the car.", a: ["managed to fix"], show: "managed to fix", why: "succeed in -ing → manage to." }
      ] },

    { id: "empareja", type: "match", icon: "🔗", label: "Empareja", level: "B2",
      title: "Une cada comienzo con su final",
      intro: "Toca una mitad de la izquierda y luego su pareja.",
      pairs: [
        ["She kept", "interrupting me."],
        ["They persuaded me", "to stay."],
        ["The film made me", "cry."],
        ["I'm tired of", "waiting."],
        ["We can't afford", "to wait any longer."],
        ["Would you rather I", "left?"]
      ] },

    { id: "traduce", type: "typed", icon: "🇪🇸", label: "Del español", level: "B2", lenient: true,
      title: "Traducción con trampa",
      intro: "Traduce al inglés sin calcar la estructura española.",
      items: [
        { src: "Quiero que me llames mañana.", a: ["i want you to (call|phone|ring) me tomorrow"], show: "I want you to call me tomorrow.", why: "Querer que → want sb to." },
        { src: "Espero que estés bien.", a: ["i hope (you are|that you are|you are doing|you are keeping) well", "i hope you are (ok|okay|fine|all right|alright)"], show: "I hope you're well.", why: "hope + oración." },
        { src: "Siempre evito hablar de política.", a: ["i always avoid (talking|speaking) about politics"], show: "I always avoid talking about politics.", why: "avoid + -ing." },
        { src: "Eso hace que me sienta mejor.", a: ["(that|it) makes me feel better"], show: "That makes me feel better.", why: "make sb do." },
        { src: "¿Prefieres que no diga nada?", a: ["would you rather i (did not say|said nothing) (anything)?", "would you prefer (me|it if i) (not to say|did not say) anything", "would you rather i did not say anything"], show: "Would you rather I didn't say anything?", why: "would rather + sujeto + pasado." },
        { src: "Es importante que no te lo aprendas de memoria.", a: ["it( is| 's) important (that )?you (do not|should not) (learn|memorise|memorize) it( by heart)?", "it( is| 's) important (for you )?not to (learn|memorise|memorize) it( by heart)?"], show: "It's important that you don't learn it by heart.", why: "important that + oración, o for sb not to." },
        { src: "No fui capaz de dormir.", a: ["i (was not|was not) able to sleep", "i could not sleep", "i (could not|was not able to) get to sleep"], show: "I wasn't able to sleep.", why: "able to + infinitivo." }
      ] },

    { id: "opciones-c1", type: "mcq", icon: "🎯", label: "Opción múltiple", level: "C1", exam: "C1 Advanced · Use of English Part 1",
      title: "Estructuras avanzadas",
      items: [
        { q: "The committee insisted that the report ___ published immediately.", o: ["be", "is", "was", "being"], c: 0, why: "Subjuntivo tras insist that." },
        { q: "He claims ___ the suspect before.", o: ["never to have met", "never meeting", "to never meet", "having never met to"], c: 0, why: "Infinitivo perfecto: anterioridad." },
        { q: "Nobody likes ___ what to do.", o: ["being told", "to tell", "telling", "be told"], c: 0, why: "Gerundio pasivo." },
        { q: "The thief was seen ___ the building at midnight.", o: ["to enter", "enter", "entered", "of entering"], c: 0, why: "Percepción en pasiva: to." },
        { q: "It is vital that every employee ___ the policy.", o: ["read", "reads to", "to read", "reading"], c: 0, why: "Subjuntivo: forma base sin s." },
        { q: "She denied ___ the documents.", o: ["having destroyed", "to have destroyed", "to destroy", "destroy"], c: 0, why: "deny + -ing (perfecto)." },
        { q: "I heard someone ___ my name, so I turned round.", o: ["call", "to call", "called", "for calling"], c: 0, why: "Acción completa y breve: infinitivo sin to." },
        { q: "I'd like ___ the look on his face!", o: ["to have seen", "having seen", "seeing", "to see had"], c: 0, why: "would like to have done: algo que no pudimos ver." }
      ] },

    { id: "registro", type: "typed", icon: "🎩", label: "Cambia el registro", level: "C1",
      title: "Del coloquial al formal",
      intro: "Reescribe a partir del comienzo dado.",
      items: [
        { src: "He should be told straight away — they insisted.", pre: "They insisted that he", post: "straight away.", a: ["(should )?be told"], show: "be told", why: "Subjuntivo pasivo." },
        { src: "Every candidate must bring ID. That's essential.", pre: "It is essential that every candidate", post: "ID.", a: ["(should )?bring"], show: "bring", why: "Forma base, sin s." },
        { src: "It seems that she left early.", pre: "She seems", post: "early.", a: ["to have left"], show: "to have left", why: "Infinitivo perfecto." },
        { src: "I don't like it when people ignore me.", pre: "I don't like", post: ".", a: ["being ignored"], show: "being ignored", why: "Gerundio pasivo." },
        { src: "After she had finished the report, she went home.", pre: "She went home after", post: "the report.", a: ["having finished"], show: "having finished", why: "Gerundio perfecto tras preposición." }
      ] },

    { id: "gemelas", type: "mcq", icon: "👯", label: "Frases gemelas", level: "B2-C1", fixed: true,
      title: "Casi iguales, pero no significan lo mismo",
      items: [
        { q: "¿En cuál ha dejado de fumar?", o: ["He stopped smoking.", "He stopped to smoke."], c: 0, why: "stop -ing = dejar; stop to = parar para." },
        { q: "¿En cuál vio la escena entera?", o: ["I saw her crossing the road.", "I saw her cross the road."], c: 1, why: "Infinitivo sin to = acción completa." },
        { q: "¿Cuál habla de un hábito del pasado que ya no existe?", o: ["I used to live alone.", "I'm used to living alone."], c: 0, why: "used to + infinitivo." },
        { q: "¿En cuál pasa a otra actividad?", o: ["She went on to talk about prices.", "She went on talking about prices."], c: 0, why: "go on to = pasar a." },
        { q: "¿Cuál es un experimento?", o: ["Try to add salt.", "Try adding salt."], c: 1, why: "try -ing = probar." }
      ] },

    { id: "ordena", type: "order", icon: "🧩", label: "Ordena", level: "B2-C1",
      title: "Construye la frase",
      intro: "Toca las palabras en orden.",
      items: [
        { a: ["Would you rather I didn't come?"], why: "would rather + sujeto + pasado." },
        { a: ["My manager made me rewrite the whole report."], why: "make sb do." },
        { a: ["I'm really looking forward to meeting you."], why: "to + -ing." },
        { a: ["The board insisted that she be consulted."], why: "Subjuntivo pasivo." },
        { a: ["He seems to have forgotten about it."], why: "Infinitivo perfecto." }
      ] },

    { id: "intruso", type: "mcq", icon: "🚫", label: "El intruso", level: "B2-C1",
      title: "Una no encaja",
      items: [
        { q: "¿Cuál NO va con -ing?", o: ["decide", "avoid", "enjoy", "consider"], c: 0, why: "decide + to." },
        { q: "¿Cuál NO va con to?", o: ["suggest", "refuse", "manage", "hope"], c: 0, why: "suggest + -ing o that." },
        { q: "¿Cuál NO admite persona + to?", o: ["make", "want", "expect", "persuade"], c: 0, why: "make sb do (en activa)." },
        { q: "¿Cuál es incorrecta?", o: ["It's important you to be there.", "It's important that you be there.", "It's important for you to be there.", "It's important that you are there."], c: 0, why: "Falta for: for you to be." }
      ] },

    { id: "cloze", type: "cloze", icon: "📝", label: "Texto con huecos", level: "B2-C1", exam: "B2 First / C1 Advanced · Use of English Part 2",
      title: "Learning to let go",
      intro: "Escribe una sola palabra en cada hueco.",
      text: "When I started my new job, I couldn't help {0} nervous. My manager wanted me {1} take notes at every meeting, and she wouldn't {2} me leave until everything was done. I wasn't used {3} working such long hours. Eventually I suggested {4} the team share the tasks, and she agreed. Looking back, I don't regret {5} that conversation.",
      gaps: [
        { a: ["feeling|being|getting"], show: "feeling" },
        { a: ["to"], show: "to" },
        { a: ["let"], show: "let" },
        { a: ["to"], show: "to" },
        { a: ["that"], show: "that" },
        { a: ["having"], show: "having" }
      ] },

    { id: "contrarreloj", type: "speed", icon: "⏱️", label: "Contrarreloj", level: "B2-C1",
      title: "¿Correcta o incorrecta?",
      intro: "60 segundos. Teclado: → correcta, ← incorrecta.",
      seconds: 60,
      items: [
        { s: "I avoid to drive at night.", ok: false, fix: "I avoid driving at night." },
        { s: "She made me laugh.", ok: true },
        { s: "I hope you to enjoy it.", ok: false, fix: "I hope you enjoy it." },
        { s: "We decided not to go.", ok: true },
        { s: "He let me to use his car.", ok: false, fix: "He let me use his car." },
        { s: "I'm looking forward to hearing from you.", ok: true },
        { s: "She's able of doing it.", ok: false, fix: "She's able to do it." },
        { s: "Would you rather I left?", ok: true },
        { s: "I want that you help me.", ok: false, fix: "I want you to help me." },
        { s: "They expect us to finish today.", ok: true },
        { s: "It's important you to don't forget.", ok: false, fix: "It's important that you don't forget." },
        { s: "I can't help thinking about it.", ok: true },
        { s: "She suggested me to wait.", ok: false, fix: "She suggested that I wait." },
        { s: "I attended a course last year.", ok: true },
        { s: "I assisted to a wedding.", ok: false, fix: "I attended a wedding." },
        { s: "He got married with a teacher.", ok: false, fix: "He got married to a teacher." },
        { s: "We were made to wait.", ok: true },
        { s: "I'm used to work late.", ok: false, fix: "I'm used to working late." },
        { s: "They insisted that he be present.", ok: true },
        { s: "Do you mind to close the door?", ok: false, fix: "Do you mind closing the door?" }
      ] },

    { id: "memory", type: "memory", icon: "🃏", label: "Memory", level: "B2-C1",
      title: "Calcos y su versión correcta",
      intro: "Encuentra las parejas.",
      pairs: [
        ["asistir a", "attend"],
        ["llevar a cabo", "carry out"],
        ["profundizar en", "go deeper into"],
        ["casarse con", "get married to"],
        ["evitar hacer", "avoid doing"],
        ["hacer que hagas", "make you do"],
        ["ser capaz de", "be able to"],
        ["tener cuidado con", "watch out for"]
      ] },

    { id: "historia", type: "story", icon: "📖", label: "Historia interactiva", level: "B2-C1",
      title: "La boda en Mánchester",
      intro: "Te han invitado a la boda de una amiga inglesa. Elige siempre la frase bien construida.",
      nodes: [
        { text: "Contestas a la invitación:",
          o: [
            { t: "I'd love to attend your wedding!", ok: true, fb: "La novia responde con tres corazones." },
            { t: "I'd love to assist to your wedding!", fb: "Suena a que vas a ayudar con el catering. Asistir = attend." },
            { t: "I'd love attending to your wedding!", fb: "attend no lleva to, y would love va con to." }
          ] },
        { text: "Te pregunta con quién se casa su hermana. Explicas:",
          o: [
            { t: "Her sister is getting married to a German.", ok: true, fb: "Correcto: married to." },
            { t: "Her sister is getting married with a German.", fb: "Casarse con → married to." },
            { t: "Her sister is marrying with a German.", fb: "marry no lleva preposición: marry someone." }
          ] },
        { text: "En la recepción, el padrino te cuenta que el discurso le pone nervioso. Le dices:",
          o: [
            { t: "Don't let it make you feel nervous.", ok: true, fb: "Sonríe y se relaja." },
            { t: "Don't let it make you to feel nervous.", fb: "make sb do, sin to." },
            { t: "Don't let it to make you feel nervous.", fb: "let sb do, sin to." }
          ] },
        { text: "Te ofrecen sentarte en la mesa de los niños o con los tíos. Preguntas a tu pareja:",
          o: [
            { t: "Would you rather we sat with the kids?", ok: true, fb: "Elegís a los niños. Gran decisión." },
            { t: "Do you prefer we sit with the kids?", fb: "Se entiende, pero suena a calco: would you rather we sat." },
            { t: "Would you rather us to sit with the kids?", fb: "would rather + sujeto + pasado." }
          ] },
        { text: "Al despedirte, le escribes a la novia:",
          o: [
            { t: "Thanks for inviting me. I look forward to seeing you soon!", ok: true, fb: "Mensaje perfecto." },
            { t: "Thanks for invite me. I look forward to see you soon!", fb: "Tras for y look forward to: -ing." },
            { t: "Thanks to invite me. I hope you to come to Spain!", fb: "Thanks for inviting; I hope you come." }
          ] }
      ],
      endings: [
        { max: 0, text: "🏆 Te piden que des un discurso en la próxima boda de la familia." },
        { max: 2, text: "🎉 Una noche estupenda con un par de tropiezos." },
        { max: 99, text: "💐 Repasa la teoría antes de la siguiente boda." }
      ] },

    { id: "escribe", type: "write", icon: "✍️", label: "Escritura guiada", level: "B2-C1",
      title: "Lo que me cuesta y lo que disfruto",
      intro: "Escribe cuatro o cinco frases sobre tus hábitos: qué evitas, qué disfrutas, qué te hace sentir bien y qué preferirías cambiar.",
      checklist: [
        "He usado al menos dos verbos + -ing (avoid, enjoy, can't help…).",
        "He usado un verbo + to (decide, manage, hope…).",
        "He usado make o let + infinitivo sin to.",
        "He usado would rather.",
        "Reto C1: un infinitivo perfecto (seem to have…) o gerundio pasivo (being told)."
      ],
      words: [60, 100],
      model: "I really enjoy cooking for friends, but I avoid inviting more than six people. Big groups make me feel anxious. Last year I decided to take a cooking course, and I managed to learn a few Thai dishes. I'd rather spend an evening at home than go to a crowded bar. I hate being rushed, so I always try to plan ahead." },

    { id: "redacta-correo", type: "write", icon: "📧", label: "Redacción", level: "B2", exam: "B2 First · Writing Part 2 (correo)",
      title: "Respuesta a una oferta de curso",
      genre: "Correo semiformal", words: [120, 160], minutes: 30,
      task: "Una escuela de idiomas te ofrece un curso intensivo. Escribe al coordinador: explica qué esperas aprender, qué te cuesta, qué preferirías en cuanto a horario y pídele que te envíe más información.",
      plan: [
        "Saludo y motivo del correo.",
        "Qué esperas conseguir (hope to, would like to).",
        "Qué te cuesta (I find it hard…, I'm not used to…).",
        "Preferencias (I'd rather…, I'd prefer you to…).",
        "Petición y cierre (I look forward to hearing…)."
      ],
      useful: ["I'm interested in improving…", "I'd rather attend in the evenings.", "Would it be possible for you to send me…?", "I'm not used to speaking in public.", "I look forward to hearing from you."],
      checklist: [
        "attend, no assist, para asistir a clase.",
        "Tras preposición y look forward to: -ing.",
        "Ningún want that / hope you to.",
        "would rather + infinitivo sin to."
      ],
      model: "Dear Mr Hughes,\n\nThank you for your email about the intensive course. I'm very interested in attending it this summer.\n\nI hope to improve my speaking above all. I can read quite well, but I'm not used to speaking in front of other people, and I often avoid joining in discussions. I would like the course to help me feel more confident.\n\nAs for the timetable, I'd rather attend in the mornings, as I work in the afternoons. Would it be possible for you to send me the full schedule and the price?\n\nI look forward to hearing from you.\n\nYours sincerely,\nLaura Gómez",
      next: "escribe la versión informal para contárselo a un amigo." }
  ],

  path: [
    { title: "-ing o to", level: "B2", desc: "Los dos grandes grupos", steps: [{ ex: "descubre", pre: true }, { t: "ing" }, { t: "to" }, { ex: "ing-to" }, { ex: "huecos" }] },
    { title: "Persona + verbo", level: "B2", desc: "want sb to, make, let, have, help", steps: [{ t: "obj" }, { ex: "obj-to" }, { t: "make" }, { ex: "make-let" }, { ex: "empareja" }] },
    { title: "Cambio de significado", level: "B2", desc: "remember, stop, try, regret, go on, mean", steps: [{ t: "cambio" }, { ex: "cambio-mcq" }, { ex: "cambio-typed" }] },
    { title: "Capacidad, preferencia, importancia", level: "B2", desc: "able to, would rather, it's important that, preposición + -ing", steps: [{ t: "able" }, { ex: "able-rather" }, { t: "prep" }, { ex: "prep-ing" }] },
    { title: "Calcos de verbos", level: "B2", desc: "attend, carry out, go into, married to", steps: [{ t: "calcos" }, { ex: "calcos-mcq" }] },
    { title: "Pronunciación", level: "B2", desc: "to débil y -ing", steps: [{ t: "pron" }, { ex: "oido" }, { ex: "dictado" }] },
    { title: "Consolidación B2", level: "B2", desc: "Todo mezclado", steps: [{ ex: "detective" }, { ex: "kwt-b2" }, { ex: "traduce" }, { ex: "redacta-correo" }] },
    { title: "Formas avanzadas", level: "C1", desc: "Subjuntivo, infinitivos perfectos y pasivos, percepción", steps: [{ t: "subj" }, { t: "perf" }, { t: "sentidos" }, { ex: "registro" }, { ex: "gemelas" }, { ex: "ordena" }] },
    { title: "Consolidación C1", level: "C1", desc: "Formato de examen y producción", steps: [{ ex: "opciones-c1" }, { ex: "intruso" }, { ex: "cloze" }, { ex: "escribe" }] }
  ],
  games: ["contrarreloj", "memory", "historia"],

  missions: [
    { id: "boda", icon: "💒", title: "La boda en Mánchester", desc: "Cinco momentos de una boda inglesa. Tu gramática decide.",
      steps: [{ ex: "historia" }] },
    { id: "correctora", icon: "🧑‍🏫", title: "Correctora de calcos", desc: "Una academia te contrata para limpiar textos de alumnos hispanohablantes.",
      steps: [
        { say: "Bienvenida a la academia. Los alumnos traducen del español palabra por palabra. Empieza por el archivo de errores." },
        { ex: "detective" },
        { say: "Ahora traduce tú, sin calcar." },
        { ex: "traduce" },
        { say: "Última prueba: sesenta segundos de frases." },
        { ex: "contrarreloj" },
        { say: "Contrato renovado. Los alumnos ya no evitan <i>to talk</i>: evitan <i>talking</i>." }
      ] }
  ],

  mock: { id: "simulacro", icon: "⏲️", title: "Mini-simulacro de Use of English", desc: "Tres partes de examen seguidas con cuenta atrás de 12 minutos.", timer: 720,
    steps: [{ ex: "opciones-c1" }, { ex: "cloze" }, { ex: "kwt-b2" }] }
});
