/* Motor de la web: navegación, progreso y un renderizador por tipo de ejercicio.
   El contenido vive en data/*.js; aquí no hay nada específico de ningún tema. */
(function () {
  "use strict";
  const UNITS = window.UNITS || [];
  const app = document.getElementById("app");

  // ---------- utilidades ----------
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat(Infinity)) {
      if (c == null || c === false) continue;
      e.append(c.nodeType ? c : document.createTextNode(c));
    }
    return e;
  }
  const btn = (label, onclick, cls) => h("button", { class: "btn " + (cls || ""), onclick, type: "button" }, label);
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  // Si la respuesta es errónea, la solución no se muestra hasta que se pide.
  // o.onReveal: al pedir la solución; o.onRetry: si existe, ofrece otro intento (no cambia la nota).
  function feedback(ok, why, extra, o) {
    o = o || {};
    const sol = [extra ? h("div", { class: "fix" }, extra) : null, why ? h("div", { class: "why" }, why) : null].filter(Boolean);
    if (ok) return h("div", { class: "fb ok" }, h("b", {}, "✓ Correcto"), ...sol);
    const box = h("div", { class: "fb bad" }, h("b", {}, "✗ No es eso"));
    const row = h("div", { class: "row" });
    if (o.onRetry) row.append(tip(btn("↺", function () { box.remove(); o.onRetry(); }, "ghost"), "Intentarlo otra vez"));
    if (sol.length || o.onReveal) row.append(btn("Solución", function () {
      row.remove(); box.append(...sol); if (o.onReveal) o.onReveal();
    }, "ghost"));
    box.append(row);
    return box;
  }
  // Botón con solo icono: el texto va en la etiqueta accesible y en el tooltip.
  const tip = (b, label) => { b.title = label; b.setAttribute("aria-label", label); return b; };
  // Coloca un bloque antes del botón «Siguiente», si ya existe.
  const place = (stage, el) => { const nb = stage.querySelector(":scope > .nextbtn"); nb ? stage.insertBefore(el, nb) : stage.append(el); };
  // Convierte ___ en un hueco visible.
  const withGap = (s) => String(s).replace(/_{3,}/g, '<span class="blank"></span>');

  // ---------- audio ----------
  // Si el texto tiene grabación en audio/ (data/audio.js, generado con tools/make_audio.py), suena esa;
  // si no, la voz sintética del navegador.
  // Hay un juego de grabaciones por acento (gb, us); el elegido se guarda con el progreso.
  const AUDIO = window.AUDIO || {}, ACCENTS = { gb: ["UK", "británico"], us: ["US", "americano"] };
  const accent = () => (AUDIO[P.accent] ? P.accent : AUDIO.gb ? "gb" : Object.keys(AUDIO)[0] || "gb");
  const clip = text => (AUDIO[accent()] || {})[text];
  let player = null;
  function hush() {
    if (player) { player.pause(); player = null; }
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  }
  function speak(text, rate) {
    const file = clip(text);
    if (!file) return tts(text, rate);
    hush();
    const a = player = new Audio("audio/" + file);
    a.playbackRate = rate ? 0.7 : 1;
    a.play().catch(function () { if (player === a) { player = null; tts(text, rate); } });
    return true;
  }
  const canSpeak = text => !!clip(text) || "speechSynthesis" in window;
  function tts(text, rate) {
    if (!("speechSynthesis" in window)) return false;
    const u = new SpeechSynthesisUtterance(text);
    const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
    const loc = accent() === "us" ? /en[-_]US/i : /en[-_]GB/i;
    const v = vs.find(v => loc.test(v.lang) && /natural|google/i.test(v.name)) || vs.find(v => loc.test(v.lang)) || vs.find(v => /natural|google/i.test(v.name)) || vs[0];
    if (v) u.voice = v;
    u.lang = v ? v.lang : "en-GB"; u.rate = rate || 0.95;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
    return true;
  }
  if ("speechSynthesis" in window) speechSynthesis.getVoices(); // las voces se cargan en diferido
  document.addEventListener("click", function (e) { const b = e.target.closest("[data-say]"); if (b) speak(b.dataset.say); });
  function audioBar(text) {
    if (!canSpeak(text)) return h("p", { class: "fb bad" }, "Este navegador no tiene síntesis de voz. Prueba con Chrome o Edge.");
    setTimeout(() => speak(text), 250);
    return h("div", { class: "row audio" }, btn("🔊 Escuchar", () => speak(text), "primary"), btn("🐢 Despacio", () => speak(text, 0.6)));
  }

  // ---------- progreso ----------
  const KEY = "ingles-web-v1";
  let P = { done: {}, fails: {} };
  try { P = Object.assign(P, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* sin almacenamiento */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* idem */ } };
  function record(u, ex, res, opts) {
    const key = u.id + "/" + ex.id, prev = P.done[key];
    if (!opts.only) {
      const ratio = res.total ? res.score / res.total : 1;
      P.done[key] = { s: res.score, t: res.total, d: Date.now(), best: Math.max(ratio, prev ? prev.best || 0 : 0) };
    }
    if (res.fails) { if (res.fails.length) P.fails[key] = res.fails; else delete P.fails[key]; }
    save(); navBadge();
  }
  // Selector de acento en la cabecera
  const accBtn = document.getElementById("accent");
  if (accBtn) {
    const paint = function () {
      const a = ACCENTS[accent()] || ACCENTS.gb, label = "Acento del audio: " + a[1] + ". Pulsa para cambiar.";
      accBtn.textContent = "🔊 " + a[0]; accBtn.title = label; accBtn.setAttribute("aria-label", label);
    };
    accBtn.hidden = Object.keys(AUDIO).length < 2;
    accBtn.addEventListener("click", function () {
      const ks = Object.keys(ACCENTS).filter(k => AUDIO[k]);
      P.accent = ks[(ks.indexOf(accent()) + 1) % ks.length]; save(); hush(); paint();
    });
    paint();
  }
  const failCount = () => Object.values(P.fails).reduce((n, a) => n + a.length, 0);

  // ---------- renderizadores ----------
  // Cada uno recibe (ejercicio, contenedor, done, opciones) y llama a done({score,total,fails}).
  const R = {};

  // Flujo común para ejercicios de ítems sueltos: uno cada vez, con corrección inmediata.
  function itemFlow(ex, root, done, opts, renderItem) {
    const idxs = opts.only || ex.items.map((_, i) => i);
    let k = 0, score = 0;
    const fails = [];
    const bar = h("div", { class: "prog" }), stage = h("div", { class: "stage" });
    root.append(bar, stage);
    (function next() {
      if (k >= idxs.length) { bar.lastChild.style.width = "100%"; return done({ score, total: idxs.length, fails }); }
      bar.innerHTML = "";
      bar.append(h("span", {}, (k + 1) + " / " + idxs.length), h("i", { style: "width:" + (100 * k / idxs.length) + "%" }));
      stage.innerHTML = "";
      const i = idxs[k];
      renderItem(ex.items[i], stage, function (ok) {
        if (ok) score++; else fails.push(i);
        const b = btn(k + 1 < idxs.length ? "Siguiente →" : "Ver resultado", () => { b.remove(); k++; next(); }, "primary nextbtn");
        stage.append(b); b.focus();
      });
    })();
  }

  R.mcq = function (ex, root, done, opts) {
    itemFlow(ex, root, done, opts, function (it, stage, answered) {
      const options = it.o || ex.options;
      let order = options.map((_, i) => i);
      if (!ex.fixed && it.o) order = shuffle(order);
      if (it.ex) stage.append(h("ul", { class: "examples" }, it.ex.map(s => h("li", { class: "en" }, s))));
      if (it.say) stage.append(audioBar(it.say));
      const q = it.q || "¿Qué has oído?";
      stage.append(h("p", { class: "q" + (/[¿?]/.test(q) ? "" : " en"), html: withGap(q) }));
      const box = h("div", { class: "opts" + (options.some(o => o.length > 28) ? " col" : "") });
      let locked = false, first = true;
      const right = () => [...box.children][order.indexOf(it.c)];
      order.forEach(function (i) {
        const b = h("button", { class: "opt", type: "button" }, options[i]);
        b.addEventListener("click", function () {
          if (locked || b.disabled) return; locked = true;
          const ok = i === it.c;
          b.classList.add(ok ? "ok" : "bad");
          const fb = feedback(ok, it.why, null, {
            onReveal: () => { locked = true; right().classList.add("ok"); },
            onRetry: () => { b.disabled = true; locked = false; }
          });
          place(stage, fb);
          if (first) { first = false; answered(ok); } else if (ok) fb.firstChild.textContent = "✓ Ahora sí";
        });
        box.append(b);
      });
      stage.append(box);
    });
  };

  R.typed = function (ex, root, done, opts) {
    itemFlow(ex, root, done, opts, function (it, stage, answered) {
      if (it.say) stage.append(audioBar(it.say));
      if (it.src) stage.append(h("p", { class: "src" }, it.src));
      if (it.key) stage.append(h("p", { class: "key" }, it.key));
      const input = h("input", { type: "text", class: "ans" + (it.pre || it.post ? "" : " wide"), autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Tu respuesta" });
      const line = h("p", { class: "line en" });
      if (it.pre) line.append(it.pre + " ");
      line.append(input);
      if (it.hint) line.append(h("span", { class: "hint" }, " (" + it.hint + ") "));
      if (it.post) line.append((/^[.,;:!?]/.test(it.post) ? "" : " ") + it.post);
      const check = btn("Comprobar", go, "primary");
      stage.append(line, check);
      input.addEventListener("keydown", e => { if (e.key === "Enter" && !input.disabled) { e.preventDefault(); go(); } });
      setTimeout(() => input.focus(), 30);
      let first = true;
      function go() {
        if (!Check.norm(input.value)) { input.value = ""; return input.focus(); } // vacío o solo signos
        input.disabled = true; check.remove();
        const ok = Check.matches(input.value, it.a);
        input.classList.remove("ok", "bad"); input.classList.add(ok ? "ok" : "bad");
        const fb = feedback(ok, it.why, "Respuesta: " + it.show, {
          // Otro intento (la nota es la del primero). En traducción libre se decide con los botones de abajo.
          onRetry: ex.lenient ? null : function () {
            input.disabled = false; input.classList.remove("bad"); place(stage, check); input.focus(); input.select();
          }
        });
        if (ok && !first) fb.firstChild.textContent = "✓ Ahora sí";
        place(stage, fb);
        if (!first) return;
        first = false;
        if (!ok && ex.lenient) {
          // En traducción libre caben variantes que la lista no prevé.
          let settled = false;
          const alt = btn("Mi versión también es válida", function () {
            if (settled) return; settled = true; alt.remove(); note.remove();
            fb.className = "fb ok"; fb.firstChild.textContent = "✓ La damos por buena";
            answered(true);
          }, "ghost");
          const note = btn("Era un error", function () { if (settled) return; settled = true; alt.remove(); note.remove(); answered(false); }, "ghost");
          stage.append(h("div", { class: "row" }, alt, note));
        } else answered(ok);
      }
    });
  };

  R.error = function (ex, root, done, opts) {
    itemFlow(ex, root, done, opts, function (it, stage, answered) {
      const line = h("p", { class: "tokens en" });
      let locked = false, first = true;
      it.s.split(/\s+/).filter(Boolean).forEach(function (w, i) {
        const t = h("button", { class: "tok", type: "button" }, w);
        t.addEventListener("click", function () {
          if (locked || t.disabled) return; locked = true;
          const ok = it.wrong.includes(i);
          t.classList.add(ok ? "ok" : "bad");
          const fb = feedback(ok, it.why, "Correcta: " + it.fix, {
            onReveal: () => { locked = true; it.wrong.forEach(j => line.children[j].classList.add("ok")); },
            onRetry: () => { t.disabled = true; locked = false; }
          });
          if (ok && !first) fb.firstChild.textContent = "✓ Ahora sí";
          place(stage, fb);
          if (first) { first = false; answered(ok); }
        });
        line.append(t);
      });
      stage.append(line);
    });
  };

  R.order = function (ex, root, done, opts) {
    itemFlow(ex, root, done, opts, function (it, stage, answered) {
      const words = it.a[0].replace(/[.,!?]/g, "").trim().split(/\s+/).map((w, i) => (i === 0 && w !== "I" ? w.toLowerCase() : w));
      const out = h("div", { class: "built", "aria-label": "Tu frase" }), bank = h("div", { class: "bank" });
      let locked = false;
      shuffle(words).forEach(function (w) {
        const t = h("button", { class: "tok", type: "button" }, w);
        t.addEventListener("click", function () { if (!locked) (t.parentNode === bank ? out : bank).append(t); });
        bank.append(t);
      });
      let first = true;
      const check = btn("Comprobar", function () {
        if (bank.children.length) return;
        locked = true; check.remove();
        const mine = Check.norm([...out.children].map(t => t.textContent).join(" "));
        const ok = it.a.some(a => Check.norm(a) === mine);
        out.classList.remove("ok", "bad"); out.classList.add(ok ? "ok" : "bad");
        const fb = feedback(ok, it.why, it.a[0], {
          onRetry: () => { locked = false; out.classList.remove("bad"); place(stage, check); }
        });
        if (ok && !first) fb.firstChild.textContent = "✓ Ahora sí";
        place(stage, fb);
        if (first) { first = false; answered(ok); }
      }, "primary");
      stage.append(out, bank, check);
    });
  };

  R.cloze = function (ex, root, done) {
    const inputs = [];
    const p = h("p", { class: "cloze en" });
    ex.text.split(/\{(\d+)\}/).forEach(function (part, i) {
      if (i % 2 === 0) return p.append(part);
      const inp = h("input", { type: "text", class: "ans small", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Hueco " + (+part + 1) });
      inputs[+part] = inp; p.append(h("sup", {}, String(+part + 1)), inp);
    });
    let first = true;
    const extra = h("div", { class: "row" });
    const check = btn("Comprobar", function () {
      check.remove(); extra.innerHTML = "";
      let score = 0;
      const wrong = [];
      inputs.forEach(function (inp, i) {
        if (inp.classList.contains("ok")) { score++; return; }
        const ok = Check.matches(inp.value, ex.gaps[i].a);
        inp.disabled = true; inp.classList.remove("bad"); inp.classList.add(ok ? "ok" : "bad");
        if (ok) score++; else wrong.push(i);
      });
      if (wrong.length) {
        const retry = tip(btn("↺", function () {
          extra.innerHTML = "";
          wrong.forEach(i => { inputs[i].disabled = false; });
          inputs[wrong[0]].focus(); inputs[wrong[0]].select();
          root.insertBefore(check, extra);
        }, "ghost"), "Corregir los huecos en rojo");
        const reveal = btn("Solución", function () {
          extra.innerHTML = "";
          wrong.forEach(i => inputs[i].after(h("span", { class: "corr" }, " " + ex.gaps[i].show + " ")));
        }, "ghost");
        extra.append(h("span", { class: "muted" }, (inputs.length - wrong.length) + " / " + inputs.length + " bien"), retry, reveal);
      }
      if (first) { first = false; done({ score, total: inputs.length }); }
    }, "primary");
    root.append(p, check, extra);
  };

  R.match = function (ex, root, done) {
    const L = h("div", { class: "mcol" }), Rr = h("div", { class: "mcol" });
    let sel = null, left = ex.pairs.length, misses = 0;
    shuffle(ex.pairs.map((p, i) => [p[0], i])).forEach(([t, i]) => L.append(card(t, i, true)));
    shuffle(ex.pairs.map((p, i) => [p[1], i])).forEach(([t, i]) => Rr.append(card(t, i, false)));
    function card(text, id, isLeft) {
      const b = h("button", { class: "mcard en", type: "button" }, text);
      b.addEventListener("click", function () {
        if (b.classList.contains("ok")) return;
        if (isLeft) { if (sel) sel.el.classList.remove("sel"); sel = { el: b, id }; b.classList.add("sel"); return; }
        if (!sel) return;
        if (sel.id === id) {
          sel.el.classList.remove("sel"); sel.el.classList.add("ok"); b.classList.remove("bad"); b.classList.add("ok");
          b.style.order = sel.el.style.order = String(ex.pairs.length - left); // las parejas hechas suben alineadas
          sel = null;
          if (--left === 0) done({ score: Math.max(0, ex.pairs.length - misses), total: ex.pairs.length });
        } else {
          misses++; b.classList.add("bad"); setTimeout(() => b.classList.remove("bad"), 500);
        }
      });
      b.style.order = "99";
      return b;
    }
    root.append(h("div", { class: "match" }, L, Rr));
  };

  R.speed = function (ex, root, done) {
    const start = btn("Empezar", run, "primary big");
    root.append(start);
    function run() {
      root.innerHTML = "";
      const deck = shuffle(ex.items), log = [];
      let i = 0, left = ex.seconds, over = false;
      const clock = h("div", { class: "clock" }, String(left));
      const sent = h("p", { class: "speedq en" });
      const no = btn("✗ Incorrecta", () => answer(false), "no"), yes = btn("✓ Correcta", () => answer(true), "yes");
      root.append(clock, sent, h("div", { class: "row center" }, no, yes));
      const onKey = e => { if (e.key === "ArrowRight") answer(true); else if (e.key === "ArrowLeft") answer(false); };
      document.addEventListener("keydown", onKey);
      const tid = setInterval(function () {
        if (!document.body.contains(clock)) return stop(); // el usuario salió del ejercicio
        clock.textContent = String(--left);
        if (left <= 10) clock.classList.add("hot");
        if (left <= 0) finish();
      }, 1000);
      function stop() { over = true; clearInterval(tid); document.removeEventListener("keydown", onKey); }
      function show() { sent.textContent = deck[i].s; }
      function answer(v) {
        if (over) return;
        const ok = deck[i].ok === v;
        log.push({ it: deck[i], ok });
        sent.classList.remove("flash-ok", "flash-bad"); void sent.offsetWidth; sent.classList.add(ok ? "flash-ok" : "flash-bad");
        if (++i >= deck.length) finish(); else show();
      }
      function finish() {
        if (over) return; stop();
        root.innerHTML = "";
        const wrong = log.filter(l => !l.ok);
        root.append(h("p", { class: "q" }, "Has respondido " + log.length + " frases en " + (ex.seconds - Math.max(left, 0)) + " segundos."));
        if (wrong.length) root.append(h("div", { class: "fb bad" }, h("b", {}, "Para repasar"),
          h("ul", {}, wrong.map(l => h("li", {}, h("span", { class: "en" }, l.it.s), " — ", l.it.ok ? "era correcta." : ["incorrecta. ", h("span", { class: "en fixed" }, l.it.fix)])))));
        done({ score: log.length - wrong.length, total: log.length || 1 });
      }
      show();
    }
  };

  R.memory = function (ex, root, done) {
    const cards = shuffle(ex.pairs.flatMap((p, i) => [{ t: p[0], id: i, en: true }, { t: p[1], id: i }]));
    const grid = h("div", { class: "memory" }), info = h("p", { class: "muted" }, "Intentos: 0");
    let open = [], moves = 0, found = 0, busy = false;
    cards.forEach(function (c) {
      const b = h("button", { class: "mem" + (c.en ? " en" : ""), type: "button", "aria-label": "Carta" }, h("span", {}, c.t));
      b.addEventListener("click", function () {
        if (busy || b.classList.contains("up")) return;
        b.classList.add("up"); open.push({ b, c });
        if (open.length < 2) return;
        info.textContent = "Intentos: " + (++moves);
        const [x, y] = open; open = [];
        // Dos cartas casan si son la misma pareja o si el texto es idéntico al de la pareja (reversos repetidos).
        const same = x.c.id === y.c.id || (!!x.c.en !== !!y.c.en && ex.pairs[(x.c.en ? x : y).c.id][1] === (x.c.en ? y : x).c.t);
        if (same) {
          x.b.classList.add("ok"); y.b.classList.add("ok");
          if (++found === ex.pairs.length) done({ score: Math.max(1, ex.pairs.length - Math.max(0, moves - ex.pairs.length * 2)), total: ex.pairs.length, note: moves + " intentos" });
        } else { busy = true; setTimeout(() => { x.b.classList.remove("up"); y.b.classList.remove("up"); busy = false; }, 900); }
      });
      grid.append(b);
    });
    root.append(info, grid);
  };

  R.story = function (ex, root, done) {
    let n = 0, errors = 0, clean = 0;
    const log = h("div", { class: "story" });
    root.append(log);
    (function node() {
      if (n >= ex.nodes.length) {
        const end = ex.endings.find(e => errors <= e.max);
        log.append(h("div", { class: "ending" }, end.text));
        return done({ score: clean, total: ex.nodes.length });
      }
      const nd = ex.nodes[n];
      let missed = false;
      const box = h("div", { class: "scene" }, h("p", {}, nd.text));
      const opts = h("div", { class: "opts col" });
      shuffle(nd.o).forEach(function (o) {
        const b = h("button", { class: "opt en", type: "button" }, o.t);
        b.addEventListener("click", function () {
          if (b.disabled || opts.classList.contains("locked")) return;
          if (o.ok) {
            opts.classList.add("locked"); b.classList.add("ok");
            if (!missed) clean++;
            box.append(h("p", { class: "after" }, o.fb));
            const go = btn(n + 1 < ex.nodes.length ? "Continuar →" : "Ver el final", () => { go.remove(); n++; node(); }, "primary");
            box.append(go); go.focus();
          } else {
            b.disabled = true; b.classList.add("bad");
            if (!missed) { missed = true; errors++; }
            box.querySelectorAll(".oops").forEach(e => e.remove());
            box.append(h("p", { class: "oops" }, o.fb));
          }
        });
        opts.append(b);
      });
      box.append(opts); log.append(box);
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    })();
  };

  // Errores propios (informe de las clases de Preply): en cada redacción se revisan dos al azar.
  const MY_ERRORS = [
    "Cada verbo tiene sujeto: nada de «is easy», «can be», «makes sense?» (→ it is / it could be / does that make sense?).",
    "No hay «it's» de relleno tras un sujeto: «my degree is…», no «my degree it's…».",
    "people va en plural: people are, people who speak.",
    "Preguntas indirectas sin inversión: I wonder what he wants, no what does he want.",
    "Preposiciones: related to, married to, work on, confidence in, at home / from home.",
    "Estructuras verbales: avoid + -ing, able to + verbo, make someone do, attend (no assist).",
    "Presente perfecto con for / since («I haven't… for three months»); pasado simple con fechas cerradas.",
    "Participios irregulares bien escritos: taken, forgotten, written; didn't have, no didn't had.",
    "Falsos amigos: degree (no career), grades, trait, attend, noticeable (no notorious)."
  ];
  const countWords = s => (s.trim().match(/[A-Za-z0-9'’-]+/g) || []).length;

  R.write = function (ex, root, done) {
    // Encargo: situación, género y extensión
    if (ex.task) root.append(h("div", { class: "brief" },
      ex.genre ? h("div", { class: "tags" }, h("span", { class: "tag" }, ex.genre), ex.words ? h("span", { class: "tag" }, ex.words[0] + "–" + ex.words[1] + " palabras") : null, ex.minutes ? h("span", { class: "tag" }, "⏱ " + ex.minutes + " min") : null) : null,
      h("p", {}, ex.task)));
    // Paso 1: planificar
    if (ex.plan) root.append(h("h3", { class: "wstep" }, "1 · Planifica"),
      h("ol", { class: "plan" }, ex.plan.map(p => h("li", {}, p))));
    if (ex.useful) root.append(h("details", { class: "useful" }, h("summary", {}, "Lenguaje útil"),
      h("ul", {}, ex.useful.map(u => h("li", { class: "en" }, u)))));
    // Paso 2: escribir
    const ta = h("textarea", { rows: ex.words && ex.words[1] > 120 ? "12" : "7", placeholder: "Write here…", spellcheck: "true", "aria-label": "Tu texto" });
    const meter = h("p", { class: "muted wc" }, "0 palabras");
    ta.addEventListener("input", function () {
      const n = countWords(ta.value);
      meter.textContent = n + " palabras" + (ex.words ? (n < ex.words[0] ? " · te faltan " + (ex.words[0] - n) : n > ex.words[1] ? " · te sobran " + (n - ex.words[1]) : " ✓") : "");
    });
    if (ex.plan) root.append(h("h3", { class: "wstep" }, "2 · Escribe"));
    root.append(ta, meter);
    // Paso 3: revisar (lista de la tarea + dos errores propios)
    const mine = MY_ERRORS.slice().sort(() => Math.random() - .5).slice(0, 2);
    const items = ex.checklist.concat(mine.map(m => "🎯 " + m));
    const list = h("ul", { class: "checklist" }, items.map(c => h("li", {}, h("label", {}, h("input", { type: "checkbox" }), " " + c))));
    const model = h("div", { class: "model en", hidden: true }, ex.model);
    const show = btn("Ver un modelo", () => { model.hidden = false; show.remove(); }, "ghost");
    const copy = btn("Copiar texto", () => { navigator.clipboard && navigator.clipboard.writeText(ta.value); copy.textContent = "Copiado ✓"; }, "ghost");
    const end = btn("He terminado", function () {
      const min = ex.words ? Math.round(ex.words[0] * .6) : 8;
      if (countWords(ta.value) < min) { ta.focus(); meter.textContent += " · escribe al menos " + min + " para terminar"; return; }
      end.remove();
      const n = list.querySelectorAll("input:checked").length;
      done({ score: n, total: items.length, note: "autoevaluación" });
    }, "primary");
    root.append(h("h3", { class: "wstep" }, (ex.plan ? "3 · " : "") + "Revisa"),
      h("p", { class: "muted" }, "Relee el texto una vez por cada punto. 🎯 = tus errores habituales."), list,
      h("div", { class: "row" }, end, show, copy), model,
      ex.next ? h("p", { class: "muted" }, "Para ir más allá: " + ex.next) : null);
  };

  // ---------- reproductor de un ejercicio ----------
  function playExercise(u, ex, root, opts, onEnd, compact) {
    root.innerHTML = "";
    if (compact) { if (ex.intro) root.append(h("p", { class: "muted intro" }, ex.intro)); }
    else root.append(h("div", { class: "exhead" }, h("span", { class: "ico" }, ex.icon),
      h("div", {}, h("div", { class: "tags" }, h("span", { class: "tag" }, ex.label), h("span", { class: "tag lvl" }, ex.level), ex.exam ? h("span", { class: "tag exam" }, ex.exam) : null),
        h("h2", {}, ex.title), ex.intro ? h("p", { class: "muted" }, ex.intro) : null)));
    const body = h("div", { class: "exbody" });
    root.append(body);
    R[ex.type](ex, body, function (res) { record(u, ex, res, opts); onEnd(res, body); }, opts);
  }
  function verdict(res) {
    const r = res.total ? res.score / res.total : 1;
    const msg = r === 1 ? "¡Impecable!" : r >= 0.8 ? "Muy bien." : r >= 0.5 ? "Vas por buen camino." : "Este merece otra vuelta.";
    return h("div", { class: "result" }, h("div", { class: "score" }, res.score + " / " + res.total), h("div", {}, msg + (res.note ? " (" + res.note + ")" : "")));
  }

  // ---------- temario: capítulos, orden y progreso ----------
  const unit = id => UNITS.find(u => u.id === id);
  const exOf = (u, id) => u.exercises.find(e => e.id === id);
  const go = hash => { location.hash = hash; };
  const SITE = "English B2 → C1";
  // El orden de la ruta vive en data/curriculum.js. Sin ese fichero, todas las unidades forman un único capítulo.
  const CUR = window.CURRICULUM || {}, BLOCKS = CUR.blocks || {};
  const blkClass = u => "blk-" + ((BLOCKS[u.block] || {}).key || "otros");
  const CHAPTERS = [], PLACE = {}, ORDER = [];
  (CUR.chapters || []).forEach(function (c) {
    const units = (c.units || []).map(x => ({ u: unit(x.id), why: x.why })).filter(x => x.u && !PLACE[x.u.id]);
    units.forEach(x => { PLACE[x.u.id] = true; });
    if (units.length) CHAPTERS.push(Object.assign({}, c, { units }));
  });
  // Unidades fuera de la ruta (CUR.extra): no cuentan en el progreso general y tienen acceso propio en la portada.
  const EXTRA = (CUR.extra || []).map(x => ({ u: unit(x.id), why: x.why })).filter(x => x.u && !PLACE[x.u.id]);
  EXTRA.forEach(x => { PLACE[x.u.id] = true; });
  const loose = UNITS.filter(u => !PLACE[u.id]);
  if (loose.length) CHAPTERS.push({ id: "otras", title: CHAPTERS.length ? "Otras unidades" : "Unidades", units: loose.map(u => ({ u })) });
  CHAPTERS.forEach(function (c, i) {
    c.n = i + 1;
    c.units.forEach(x => { PLACE[x.u.id] = { ch: c, why: x.why, i: ORDER.length }; ORDER.push(x.u); });
  });
  const OUT = { n: 0, title: "Fuera de la ruta", units: EXTRA };
  EXTRA.forEach(x => { PLACE[x.u.id] = { ch: OUT, why: x.why, i: -1, extra: true }; });
  const ALL = ORDER.concat(EXTRA.map(x => x.u));

  const isDone = (u, id) => !!P.done[u.id + "/" + id];
  // Progreso de una unidad: cuentan los ejercicios de las etapas; juegos, misiones y simulacro van aparte.
  function ustat(u) {
    const s = { d: 0, t: 0, lv: {}, stages: [], xd: 0, xt: 0 };
    (u.path || []).forEach(function (st) {
      const ids = st.steps.filter(x => x.ex).map(x => x.ex), d = ids.filter(id => isDone(u, id)).length;
      const L = s.lv[st.level || "—"] = s.lv[st.level || "—"] || { d: 0, t: 0 };
      s.stages.push({ d, t: ids.length }); s.d += d; s.t += ids.length; L.d += d; L.t += ids.length;
    });
    const extras = (u.games || []).concat((u.missions || []).map(m => "seq:" + m.id), u.mock ? ["seq:" + u.mock.id] : []);
    s.xt = extras.length; s.xd = extras.filter(id => isDone(u, id)).length;
    s.pct = s.t ? s.d / s.t : 0;
    s.status = !s.d ? "new" : s.d < s.t ? "going" : "done";
    s.next = s.stages.findIndex(x => x.d < x.t);
    return s;
  }
  function overall() {
    const o = { d: 0, t: 0, lv: {}, units: 0, today: 0, mocks: 0, mocksT: 0 };
    ORDER.forEach(function (u) {
      const s = ustat(u);
      o.d += s.d; o.t += s.t; if (s.status === "done") o.units++;
      for (const k in s.lv) { const L = o.lv[k] = o.lv[k] || { d: 0, t: 0 }; L.d += s.lv[k].d; L.t += s.lv[k].t; }
      if (u.mock) { o.mocksT++; if (isDone(u, "seq:" + u.mock.id)) o.mocks++; }
    });
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    for (const k in P.done) if ((P.done[k].d || 0) >= t0.getTime()) o.today++;
    o.pct = o.t ? o.d / o.t : 0;
    return o;
  }
  // Paso siguiente: la unidad en la que se trabajó por última vez si sigue abierta; si no, la primera sin terminar de la ruta.
  function nextStep() {
    let last = null, when = 0;
    for (const k in P.done) {
      const d = P.done[k].d || 0;
      if (d > when) { const u = unit(k.split("/")[0]); if (u && PLACE[u.id] && !PLACE[u.id].extra) { when = d; last = u; } }
    }
    const open = u => { const s = ustat(u); return s.t > 0 && s.d < s.t; };
    const u = (last && open(last) && last) || ORDER.find(open);
    if (!u) return null;
    const s = ustat(u);
    return { u, s, n: s.next, st: u.path[s.next], resumed: u === last };
  }

  // ---------- piezas de interfaz ----------
  const pc = p => Math.round(p * 100) + " %";
  // Anillo de progreso con un icono o un texto en el centro.
  function ring(p, size, inner, cls) {
    p = Math.max(0, Math.min(1, p || 0));
    const svg = '<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><circle class="rt" cx="18" cy="18" r="16"/>' +
      (p > 0 ? '<circle class="rv" cx="18" cy="18" r="16" pathLength="100" stroke-dasharray="' + (p * 100).toFixed(1) + ' 100" transform="rotate(-90 18 18)"/>' : "") + "</svg>";
    const e = h("span", { class: "ring " + (cls || ""), role: "img", "aria-label": pc(p) + " completado", style: "--sz:" + size + "px", html: svg });
    e.append(h("span", { "aria-hidden": "true" }, inner));
    return e;
  }
  function bar(p, label) {
    p = Math.max(0, Math.min(1, p || 0));
    return h("span", { class: "bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(Math.round(p * 100)), "aria-label": label || "Progreso" },
      h("i", { style: "width:" + (p * 100).toFixed(1) + "%" }));
  }
  const chip = (text, cls) => h("span", { class: "chip " + (cls || "") }, text);
  const STATUS = { new: "Sin empezar", going: "En curso", done: "Completada" };

  // title: texto, o { head: nodo de cabecera, title: texto para la pestaña }
  function page(title, sub, ...kids) {
    app.innerHTML = "";
    const custom = title && typeof title === "object";
    const head = custom ? title.head : h("header", { class: "phead" }, h("h1", {}, title), sub ? h("p", { class: "muted" }, sub) : null);
    const name = custom ? title.title : title;
    app.classList.toggle("wide", !!(custom && title.wide));
    document.title = name ? name + " · " + SITE : SITE;
    app.append(head, ...kids.flat(Infinity).filter(Boolean));
    window.scrollTo(0, 0);
  }
  const backLink = (hash, label) => h("p", { class: "back" }, h("a", { href: hash }, "← " + label));

  function exCard(u, ex, back, ctx) {
    const d = P.done[u.id + "/" + ex.id];
    const state = !d ? "" : d.best === 1 ? "★" : "✓";
    return h("a", { class: "card ex" + (d ? " done" : ""), href: "#/e/" + u.id + "/" + ex.id + (back ? "?" + back : "") },
      h("span", { class: "ico", "aria-hidden": "true" }, ex.icon),
      h("span", { class: "ctext" }, h("b", {}, ex.label), h("small", {}, (ctx ? ctx + " · " : "") + ex.title)),
      h("span", { class: "tag lvl" }, ex.level),
      h("span", { class: "state", "aria-label": !d ? null : d.best === 1 ? "Hecho sin fallos" : "Hecho" }, state));
  }
  function seqCard(u, s, kind, back, ctx) {
    const done = isDone(u, "seq:" + s.id);
    const mins = s.timer ? Math.round(s.timer / 60) + " min" : null;
    return h("a", { class: "card unit" + (done ? " done" : ""), href: "#/" + kind + "/" + u.id + "/" + s.id + (back ? "?" + back : "") },
      h("span", { class: "ico", "aria-hidden": "true" }, s.icon),
      h("span", { class: "ctext" }, h("b", {}, s.title), h("small", {}, (ctx ? ctx + " · " : "") + s.desc)),
      mins ? h("span", { class: "tag lvl" }, mins) : null,
      h("span", { class: "state", "aria-label": done ? "Hecho" : null }, done ? "✓" : ""));
  }

  // Fila de una unidad en la ruta.
  function unitRow(u, o) {
    o = o || {};
    const s = ustat(u), pl = PLACE[u.id];
    return h("a", { class: "unode " + blkClass(u) + " is-" + s.status + (o.next ? " is-next" : ""), href: "#/u/" + u.id },
      ring(s.pct, 46, s.status === "done" ? "✓" : u.icon),
      h("span", { class: "ctext" },
        h("span", { class: "utitle" }, h("b", {}, u.title), o.next ? h("span", { class: "tag now" }, "Siguiente paso") : null),
        h("small", {}, u.subtitle),
        o.why !== false && pl.why ? h("small", { class: "why" }, pl.why) : null),
      h("span", { class: "umeta" },
        o.chapter ? chip("Capítulo " + pl.ch.n) : chip(u.block || "Unidad"),
        h("small", {}, s.status === "new" ? STATUS.new : s.status === "done" ? STATUS.done : s.d + " / " + s.t)));
  }

  // Mapa de la ruta: capítulos desplegables con sus unidades. o.open: todos abiertos.
  function pathMap(o) {
    o = o || {};
    const nx = nextStep(), all = overall();
    const items = CHAPTERS.map(function (c) {
      const st = c.units.map(x => ustat(x.u)), nd = st.filter(s => s.status === "done").length;
      const d = st.reduce((n, s) => n + s.d, 0), t = st.reduce((n, s) => n + s.t, 0);
      const complete = nd === c.units.length, cur = !!nx && PLACE[nx.u.id].ch === c;
      return h("li", {}, h("details", { class: "chapter" + (complete ? " complete" : "") + (cur ? " current" : ""), open: o.open || cur },
        h("summary", {},
          h("span", { class: "chnum", "aria-hidden": "true" }, complete ? "✓" : String(c.n)),
          h("span", { class: "ctext" },
            h("small", { class: "eyebrow" }, "Capítulo " + c.n + (c.report ? " · " + c.report : "")),
            h("b", {}, c.title), c.goal ? h("small", {}, c.goal) : null),
          h("span", { class: "chprog" }, h("small", {}, nd + " / " + c.units.length + (c.units.length === 1 ? " unidad" : " unidades")), bar(t ? d / t : 0, "Progreso del capítulo")),
          h("span", { class: "chev", "aria-hidden": "true" }, "▾")),
        h("div", { class: "chbody" },
          c.why ? h("p", { class: "chwhy" }, c.why) : null,
          h("ol", { class: "units" }, c.units.map(x => h("li", {}, unitRow(x.u, { next: !!nx && nx.u === x.u })))))));
    });
    if (CUR.goal && all.mocksT) items.push(h("li", {}, h("a", { class: "unode goal" + (all.mocks === all.mocksT ? " is-done" : ""), href: "#/examen" },
      ring(all.mocks / all.mocksT, 46, "🎓"),
      h("span", { class: "ctext" }, h("b", {}, CUR.goal.title), h("small", {}, CUR.goal.text)),
      h("span", { class: "umeta" }, h("small", {}, all.mocks + " / " + all.mocksT + " simulacros")))));
    return h("ol", { class: "path" }, items);
  }

  // ---------- vistas ----------
  const V = {};
  V.home = function () {
    const o = overall(), nx = nextStep();
    const head = h("header", { class: "hero" },
      h("div", { class: "hero-text" },
        h("p", { class: "eyebrow" }, "Tu plan de inglés"),
        h("h1", {}, CUR.title || "English B2 · C1"),
        h("p", { class: "muted" }, CUR.tagline || "Teoría breve y práctica inmediata, unidad a unidad.")),
      h("div", { class: "hero-ring" }, ring(o.pct, 104, pc(o.pct), "big"), h("small", { class: "muted" }, o.d + " de " + o.t + " ejercicios")));

    let cont;
    if (nx) {
      const pl = PLACE[nx.u.id];
      cont = h("section", { class: "next " + blkClass(nx.u), "aria-labelledby": "next-h" },
        h("div", { class: "next-main" },
          h("p", { class: "eyebrow", id: "next-h" }, !o.d ? "Empieza por aquí" : nx.resumed ? "Continúa donde lo dejaste" : "Siguiente paso recomendado"),
          h("h2", {}, h("span", { "aria-hidden": "true" }, nx.u.icon + " "), nx.u.title),
          h("p", { class: "muted" }, "Capítulo " + pl.ch.n + " · " + pl.ch.title),
          h("p", { class: "next-stage" }, h("b", {}, "Etapa " + (nx.n + 1) + " de " + nx.u.path.length + ": "), nx.st.title, " ", nx.st.level ? h("span", { class: "tag lvl" }, nx.st.level) : null),
          h("div", { class: "meter" }, bar(nx.s.pct, "Progreso de la unidad"), h("small", { class: "muted" }, nx.s.d + " / " + nx.s.t))),
        h("a", { class: "btn primary big", href: "#/u/" + nx.u.id }, nx.s.d ? "Continuar" : "Empezar"));
    } else {
      cont = h("section", { class: "next blk-otros" }, h("div", { class: "next-main" },
        h("p", { class: "eyebrow" }, "Ruta completada"),
        h("h2", {}, "Has terminado todas las unidades"),
        h("p", { class: "muted" }, "Lo que queda es mantenerlo: simulacros con tiempo y repaso de lo que falles.")),
        h("a", { class: "btn primary big", href: "#/examen" }, "Ir al examen"));
    }

    const lvTiles = Object.keys(o.lv).sort().map(k => h("div", {}, h("b", {}, pc(o.lv[k].t ? o.lv[k].d / o.lv[k].t : 0)), h("small", {}, "tramo " + k), bar(o.lv[k].t ? o.lv[k].d / o.lv[k].t : 0, "Tramo " + k)));
    const stats = h("div", { class: "stats" },
      h("div", {}, h("b", {}, o.units + " / " + ORDER.length), h("small", {}, "unidades completadas"), bar(ORDER.length ? o.units / ORDER.length : 0, "Unidades completadas")),
      lvTiles,
      h("div", {}, h("b", {}, String(o.today)), h("small", {}, o.today === 1 ? "ejercicio hoy" : "ejercicios hoy")));

    // Las secciones ya están en el menú; aquí solo queda lo que no tiene sitio en él.
    const doors = EXTRA.length ? h("div", { class: "doors" }, EXTRA.map(function (x) {
      const s = ustat(x.u);
      return h("a", { class: "door", href: "#/u/" + x.u.id }, h("span", { class: "big", "aria-hidden": "true" }, x.u.icon), h("b", {}, x.u.title),
        h("small", {}, x.u.subtitle + ". Fuera de la ruta. " + (s.d ? s.d + " / " + s.t + " ejercicios." : "Sin empezar.")));
    })) : null;

    // Copia de seguridad: el progreso vive en este navegador; el fichero permite guardarlo o llevarlo a otro.
    const msg = h("span", { class: "muted", role: "status" });
    const pickFile = h("input", { type: "file", accept: ".json,application/json", hidden: true });
    pickFile.addEventListener("change", function () {
      const file = pickFile.files[0]; if (!file) return;
      const rd = new FileReader();
      rd.onload = function () {
        let d = null;
        try { d = JSON.parse(rd.result); } catch (e) { /* no es JSON */ }
        const data = d && d.app === "ingles-web" ? d.data : null;
        if (!data || typeof data.done !== "object" || typeof data.fails !== "object") { msg.textContent = "Ese fichero no es una copia de esta web."; return; }
        const n = Object.keys(data.done).length, mine = Object.keys(P.done).length;
        if (!confirm("La copia" + (d.date ? " del " + new Date(d.date).toLocaleDateString("es-ES") : "") + " tiene " + n + " ejercicios hechos. Sustituirá al progreso de este navegador (" + mine + " hechos). ¿Continuar?")) { pickFile.value = ""; return; }
        P = Object.assign({ done: {}, fails: {} }, data); save(); route();
      };
      rd.readAsText(file);
    });
    const backup = h("details", { class: "fold backup" },
      h("summary", {}, h("span", { class: "ctext" }, h("b", {}, "Copia de seguridad"), h("small", {}, "El progreso se guarda solo en este navegador. Expórtalo para no perderlo o para llevarlo a otro dispositivo.")), h("span", { class: "chev", "aria-hidden": "true" }, "▾")),
      h("div", { class: "row", style: "padding:0 16px 14px" },
        btn("Exportar progreso", function () {
          const day = new Date().toISOString().slice(0, 10);
          const url = URL.createObjectURL(new Blob([JSON.stringify({ app: "ingles-web", v: 1, date: Date.now(), data: P }, null, 1)], { type: "application/json" }));
          const a = h("a", { href: url, download: "ingles-progreso-" + day + ".json" });
          document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
          msg.textContent = "Copia descargada: ingles-progreso-" + day + ".json";
        }, "primary"),
        btn("Importar progreso", () => pickFile.click()), pickFile, msg));

    page({ head, title: "" }, null, cont, stats, doors,
      h("div", { class: "sechead" }, h("h2", { class: "sec" }, "Tu ruta"), h("a", { href: "#/ruta" }, "Ver el temario completo →")),
      pathMap({}), backup);
  };

  // Temario completo: por capítulos (ruta) o por bloques temáticos.
  function syllabus(mode) {
    const seg = h("div", { class: "seg", role: "group", "aria-label": "Ordenar el temario" },
      h("a", { class: "btn" + (mode === "ruta" ? " on" : ""), href: "#/ruta", "aria-current": mode === "ruta" ? "true" : null }, "Por capítulos"),
      h("a", { class: "btn" + (mode === "bloques" ? " on" : ""), href: "#/biblioteca", "aria-current": mode === "bloques" ? "true" : null }, "Por bloques"));
    if (mode === "ruta") return page("Ruta", "El temario en el orden recomendado, con el motivo de cada paso. Puedes entrar en cualquier unidad cuando quieras.", seg, pathMap({ open: true }));
    const names = Object.keys(BLOCKS).concat([...new Set(UNITS.map(u => u.block || "Otros"))].filter(b => !BLOCKS[b]));
    const nx = nextStep();
    page("Temario por bloques", "Las mismas unidades, agrupadas por tema. Útil para buscar algo concreto.", seg,
      names.map(function (b) {
        const us = ORDER.filter(u => (u.block || "Otros") === b); if (!us.length) return null;
        return h("section", { class: "block blk-" + ((BLOCKS[b] || {}).key || "otros") },
          h("h2", { class: "sec blockh" }, h("span", { class: "dot", "aria-hidden": "true" }), b),
          (BLOCKS[b] || {}).desc ? h("p", { class: "muted blockd" }, BLOCKS[b].desc) : null,
          h("div", { class: "units flat" }, us.map(u => unitRow(u, { chapter: true, why: false, next: !!nx && nx.u === u }))));
      }));
  }
  V.ruta = () => syllabus("ruta");
  V.biblioteca = () => syllabus("bloques");

  // IPA discreto: tras la primera aparición de cada palabra del diccionario de la unidad
  // se añade su transcripción en pequeño; al pulsarla, suena.
  function addIPA(root, dict, seen) {
    const keys = Object.keys(dict);
    const esc = w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest("button, s, th") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    for (let node of nodes) {
      for (;;) {
        const left = keys.filter(w => !seen.has(w));
        if (!left.length) return;
        const m = node.nodeValue.match(new RegExp("\\b(" + left.map(esc).join("|") + ")\\b", "i"));
        if (!m) break;
        const key = left.find(w => w.toLowerCase() === m[1].toLowerCase());
        seen.add(key);
        const after = node.splitText(m.index + m[1].length);
        after.before(h("button", { class: "ipa", type: "button", "data-say": key, title: "Escuchar «" + key + "»" }, "/" + dict[key] + "/"));
        node = after;
      }
    }
  }

  // Unidad: su sitio en la ruta, recorrido por etapas y pruebas finales. Los ejercicios se despliegan en la propia página.
  V.u = function (id) {
    const u = unit(id); if (!u) return go("#/ruta");
    const pl = PLACE[u.id], out = !!pl.extra, pv = out ? null : ORDER[pl.i - 1], nxU = out ? null : ORDER[pl.i + 1];
    const S = []; // por etapa: { box, els[], open[] , refresh }
    const ipaSeen = new Set(); // cada palabra difícil lleva IPA solo la primera vez que sale en la unidad
    let firstOpen = -1;
    const reveal = el => el.scrollIntoView({ behavior: "smooth", block: "start" });

    // Cabecera: se actualiza cada vez que se termina un ejercicio.
    const ringBox = h("div", { class: "uring" }), levels = h("div", { class: "levels" }), status = h("span", { class: "tag" }), contBox = h("div", { class: "row" });
    function refreshHead() {
      const s = ustat(u);
      ringBox.innerHTML = ""; ringBox.append(ring(s.pct, 84, s.status === "done" ? "✓" : u.icon, "big"));
      status.textContent = STATUS[s.status]; status.className = "tag st-" + s.status;
      levels.innerHTML = "";
      Object.keys(s.lv).sort().forEach(k => levels.append(h("div", { class: "level" },
        h("span", {}, h("b", {}, "Tramo " + k), h("small", { class: "muted" }, " " + s.lv[k].d + " / " + s.lv[k].t)), bar(s.lv[k].t ? s.lv[k].d / s.lv[k].t : 0, "Tramo " + k))));
      contBox.innerHTML = "";
      if (s.next >= 0 && S[s.next]) contBox.append(btn((s.d ? "Continuar: " : "Empezar: ") + "etapa " + (s.next + 1) + " · " + u.path[s.next].title, function () {
        const n = ustat(u).next; if (n < 0 || !S[n]) return;
        S[n].box.open = true; reveal(S[n].box); S[n].box.querySelector("summary").focus({ preventScroll: true });
      }, "primary"));
      else if (s.t) contBox.append(h("span", { class: "donemsg" }, "Etapas completadas. "), nxU ? h("a", { class: "btn primary", href: "#/u/" + nxU.id }, "Siguiente unidad: " + nxU.title + " →") : out ? h("a", { class: "btn primary", href: "#/" }, "Volver al inicio") : h("a", { class: "btn primary", href: "#/examen" }, "Ir al examen →"));
      if (s.xt) contBox.append(btn("Simulacro, misiones y juegos (" + s.xd + " / " + s.xt + ")", () => reveal(extras), "ghost"));
      refreshSide(s);
    }

    // Columna lateral: las unidades del capítulo y, dentro de la actual, sus etapas.
    const sideBox = h("div", { class: "side-body" });
    // La etapa que está en pantalla se resalta al desplazarse; la negrita marca la siguiente pendiente.
    let hereN = -1;
    const onScroll = function () {
      if (!document.body.contains(sideBox)) return window.removeEventListener("scroll", onScroll);
      let n = -1;
      S.forEach(function (x, i) { if (x.box.getBoundingClientRect().top < window.innerHeight * .4) n = i; });
      if (n >= 0 && S[n].box.getBoundingClientRect().bottom < 80) n = -1;
      if (n === hereN) return;
      hereN = n;
      sideBox.querySelectorAll(".side-stages > li").forEach((li, i) => li.classList.toggle("here", i === n));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const jump = function (el) { if (el.tagName === "DETAILS") el.open = true; reveal(el); if (!bigScreen()) sideCh.open = false; };
    function refreshSide(s) {
      sideBox.innerHTML = "";
      sideBox.append(h("ol", { class: "side-units" }, pl.ch.units.map(function (x) {
        const cur = x.u === u, xs = cur ? s : ustat(x.u);
        const li = h("li", { class: "is-" + xs.status + (cur ? " cur" : "") },
          h("a", { href: "#/u/" + x.u.id, "aria-current": cur ? "page" : null },
            h("span", { class: "smark", "aria-hidden": "true" }, xs.status === "done" ? "✓" : x.u.icon),
            h("span", { class: "ctext" }, h("b", {}, x.u.title), h("small", {}, xs.status === "going" ? xs.d + " / " + xs.t + " ejercicios" : STATUS[xs.status]))));
        if (cur) li.append(h("ol", { class: "side-stages" },
          (u.path || []).map(function (st, n) {
            const c = xs.stages[n].d === xs.stages[n].t;
            return h("li", { class: (c ? "complete" : n === xs.next ? "now" : "") + (n === hereN ? " here" : "") }, h("button", { type: "button", title: c ? "Etapa completada" : n === xs.next ? "Siguiente etapa pendiente" : null, onclick: () => jump(S[n].box) },
              h("span", { class: "smark", "aria-hidden": "true" }, c ? "✓" : String(n + 1)), h("span", {}, st.title, st.level && !st.title.includes(st.level) ? h("small", {}, " " + st.level) : null)));
          }),
          xs.xt ? h("li", {}, h("button", { type: "button", onclick: () => jump(extras) }, h("span", { class: "smark", "aria-hidden": "true" }, "★"), h("span", {}, "Pon a prueba la unidad", h("small", {}, " " + xs.xd + " / " + xs.xt)))) : null));
        return li;
      })));
    }

    (u.path || []).forEach(function (st, n) {
      const exs = st.steps.filter(x => x.ex), me = { els: [], open: [] };
      const count = h("span", { class: "tag" }), num = h("span", { class: "num" });
      me.refresh = function () {
        const nd = exs.filter(x => P.done[u.id + "/" + x.ex]).length, c = nd === exs.length;
        count.textContent = nd + " / " + exs.length; num.textContent = c ? "✓" : String(n + 1);
        me.box.classList.toggle("complete", c); return c;
      };
      st.steps.forEach(function (x, i) {
        if (!x.ex) {
          const t = u.theory.find(t => t.id === x.t);
          const body = h("div", { html: t.html });
          if (u.ipa && t.ipa !== false) addIPA(body, u.ipa, ipaSeen);
          me.els[i] = h("section", { class: "theory" }, h("div", { class: "kind" }, "📖 Teoría"), h("h3", {}, t.title), body);
          return;
        }
        const ex = exOf(u, x.ex), key = u.id + "/" + ex.id;
        const state = h("span", { class: "state" }), panel = h("div", { class: "inline", hidden: true });
        const head = h("button", { class: "card ex", type: "button", "aria-expanded": "false" }, h("span", { class: "ico", "aria-hidden": "true" }, ex.icon),
          h("span", { class: "ctext" }, h("b", {}, ex.label), h("small", {}, ex.title)),
          ex.exam ? h("span", { class: "tag exam" }, ex.exam) : null, state, h("span", { class: "chev", "aria-hidden": "true" }, "▾"));
        const wrap = h("div", { class: "practice" }, h("div", { class: "kind" }, x.pre ? "🔍 Antes de la teoría" : "✏️ Práctica"), head, panel);
        const mark = function () { const d = P.done[key]; state.textContent = !d ? "" : d.best === 1 ? "★" : "✓"; head.classList.toggle("done", !!d); };
        const close = function () { panel.hidden = true; panel.innerHTML = ""; wrap.classList.remove("open"); head.setAttribute("aria-expanded", "false"); hush(); };
        const open = function (o) {
          panel.hidden = false; wrap.classList.add("open"); head.setAttribute("aria-expanded", "true");
          playExercise(u, ex, panel, o || {}, function (res, body) {
            mark(); me.refresh(); refreshHead();
            const fails = P.fails[key] || [], nx = st.steps[i + 1];
            let next = null;
            if (nx && nx.ex) next = btn("Siguiente ejercicio ↓", () => { close(); me.open[i + 1](); reveal(me.els[i + 1]); }, "primary");
            else if (nx) next = btn("Seguir con la teoría ↓", () => { close(); reveal(me.els[i + 1]); }, "primary");
            else if (S[n + 1]) next = btn("Siguiente etapa ↓", () => { close(); S[n + 1].box.open = true; reveal(S[n + 1].box); }, "primary");
            else next = btn("Fin de las etapas: pruebas de la unidad ↓", () => { close(); reveal(extras); }, "primary");
            body.append(verdict(res), h("div", { class: "row" }, btn("Repetir", () => open({})),
              fails.length && R[ex.type].length === 4 ? btn("Repasar solo los fallos (" + fails.length + ")", () => open({ only: fails.slice() })) : null,
              btn("Cerrar", () => { close(); reveal(wrap); }), next));
          }, true);
        };
        head.addEventListener("click", () => (panel.hidden ? open() : close()));
        mark(); me.els[i] = wrap; me.open[i] = open;
      });
      me.box = h("details", { class: "stagebox", id: "st" + n },
        h("summary", {}, num, h("span", { class: "ctext" }, h("b", {}, st.title), h("small", {}, st.desc)), h("span", { class: "tag lvl" }, st.level), count),
        h("div", { class: "steps" }, me.els));
      if (!me.refresh() && firstOpen < 0) { firstOpen = n; me.box.open = true; }
      S.push(me);
    });

    // Etapas agrupadas por tramo (B2, C1)
    const stages = [];
    (u.path || []).forEach(function (st, n) {
      if (st.level && (n === 0 || u.path[n - 1].level !== st.level)) stages.push(h("h3", { class: "tramo" }, "Tramo " + st.level));
      stages.push(S[n].box);
    });

    const extraCards = [].concat(
      u.mock ? [seqCard(u, u.mock, "x", "u")] : [],
      (u.missions || []).map(m => seqCard(u, m, "m", "u")),
      (u.games || []).map(g => exCard(u, exOf(u, g), "u")));
    const extras = h("section", { class: "extras", id: "extras", "aria-labelledby": "extras-h" },
      h("h2", { class: "sec", id: "extras-h" }, "Pon a prueba la unidad"),
      h("p", { class: "muted" }, "Para después de las etapas: un simulacro con cuenta atrás, misiones y juegos con lo que acabas de practicar."),
      h("div", { class: "list" }, extraCards));

    const head = h("header", { class: "uhead " + blkClass(u) },
      h("nav", { class: "crumbs", "aria-label": "Dónde estás" },
        h("a", { href: out ? "#/" : "#/ruta" }, out ? "Inicio" : "Ruta"), h("span", { "aria-hidden": "true" }, " › "), h("span", {}, out ? pl.ch.title : "Capítulo " + pl.ch.n + " · " + pl.ch.title)),
      h("div", { class: "uhead-main" }, ringBox,
        h("div", { class: "uhead-text" },
          h("div", { class: "tags" }, chip(u.block || "Unidad"), h("span", { class: "tag lvl" }, out ? pl.ch.title : "Unidad " + (pl.i + 1) + " de " + ORDER.length), status),
          h("h1", {}, u.title), h("p", { class: "muted" }, u.subtitle))),
      pl.why ? h("p", { class: "whynow" }, h("b", {}, out ? "Para qué sirve. " : "Por qué ahora. "), pl.why) : null,
      levels, contBox);
    const bigScreen = () => !window.matchMedia || window.matchMedia("(min-width: 1001px)").matches;
    const ci = CHAPTERS.indexOf(pl.ch), chLink = (c, label) => c ? h("a", { href: "#/u/" + c.units[0].u.id, title: c.title }, label) : h("span", {});
    const sideCh = h("details", { class: "side-ch", open: bigScreen() },
      h("summary", {}, h("small", { class: "eyebrow" }, out ? "Repaso personal" : "Capítulo " + pl.ch.n + " de " + CHAPTERS.length), h("b", {}, pl.ch.title), h("span", { class: "chev", "aria-hidden": "true" }, "▾")),
      sideBox,
      out ? null : h("p", { class: "side-nav" }, chLink(CHAPTERS[ci - 1], "← Capítulo " + ci), chLink(CHAPTERS[ci + 1], "Capítulo " + (ci + 2) + " →")));
    const aside = h("aside", { class: "side " + blkClass(u), "aria-label": "Contenidos del capítulo" },
      h("a", { class: "side-back", href: out ? "#/" : "#/ruta" }, out ? "← Volver al inicio" : "← Volver a la ruta"), sideCh);
    refreshHead();

    const side = (x, label, cls) => x
      ? h("a", { class: "card " + cls, href: "#/u/" + x.id }, h("span", { class: "ctext" }, h("small", {}, label), h("b", {}, x.title)))
      : h("span", { class: "card-gap" });
    const prevnext = out ? null : h("nav", { class: "prevnext", "aria-label": "Unidad anterior y siguiente" },
      side(pv, "← Unidad anterior", "prev"),
      nxU ? side(nxU, "Unidad siguiente →", "nextu")
        : h("a", { class: "card nextu", href: "#/examen" }, h("span", { class: "ctext" }, h("small", {}, "Fin de la ruta →"), h("b", {}, (CUR.goal || {}).title || "Examen"))));

    page({ head: h("div", { class: "ulayout" }, aside, h("div", { class: "umain" }, head,
      h("h2", { class: "sec" }, "Etapas"),
      h("p", { class: "muted" }, "Síguelas en orden: cada una explica algo y lo practica a continuación. Los ejercicios se abren aquí mismo."),
      stages, extras.querySelector(".card") ? extras : null, prevnext)), title: u.title, wide: true });
  };

  V.e = function (uid, exid, back) {
    const u = unit(uid), ex = u && exOf(u, exid); if (!ex) return go("#/ruta");
    const backHash = back === "examen" ? "#/examen" : back === "misiones" ? "#/misiones" : "#/u/" + uid;
    const backLabel = back === "examen" ? "Examen" : back === "misiones" ? "Juegos y misiones" : u.title;
    // Dentro del recorrido, el botón principal lleva al paso siguiente de la etapa.
    let nextA = h("a", { class: "btn primary", href: backHash }, "Volver");
    const st = !back && (u.path || []).find(s => s.steps.some(x => x.ex === exid));
    if (st) {
      const nx = st.steps[st.steps.findIndex(x => x.ex === exid) + 1];
      nextA = nx && nx.ex ? h("a", { class: "btn primary", href: "#/e/" + uid + "/" + nx.ex }, "Siguiente ejercicio →")
        : h("a", { class: "btn primary", href: backHash }, nx ? "Seguir con la teoría →" : "Etapa completada: volver a la unidad");
    }
    const stage = h("div", {});
    page({ head: backLink(backHash, backLabel), title: ex.label + " · " + u.title }, null, stage);
    (function run(opts) {
      playExercise(u, ex, stage, opts, function (res, body) {
        const fails = P.fails[uid + "/" + exid] || [];
        body.append(verdict(res), h("div", { class: "row" },
          btn("Repetir", () => run({})),
          fails.length && R[ex.type].length === 4 ? btn("Repasar solo los fallos (" + fails.length + ")", () => run({ only: fails.slice() })) : null,
          nextA));
      });
    })({});
  };

  // Examen: simulacros y ejercicios agrupados por parte de examen. La etiqueta de cada ejercicio
  // («C1 Advanced · Writing Part 2 (informe)») se separa en examen, parte y género.
  let examFilter = "";
  const SKILLS = ["Use of English", "Reading", "Writing", "Listening", "Speaking", "Otros"];
  function examInfo(label) {
    const i = label.indexOf(" · "), exam = i < 0 ? "" : label.slice(0, i);
    const rest = i < 0 ? label : label.slice(i + 3);
    const m = rest.match(/^(.*?)\s*\((.*)\)\s*$/);
    let part = (m ? m[1] : rest).trim();
    if (/^Speaking/.test(part)) part = "Speaking";
    return { exam, part, genre: m ? m[2] : "", skill: (part.match(/^(Use of English|Writing|Speaking|Reading|Listening)/) || [, "Otros"])[1] };
  }
  V.examen = function () {
    const exams = new Set(), groups = {};
    ORDER.forEach(u => u.exercises.filter(e => e.exam).forEach(function (e) {
      const inf = examInfo(e.exam);
      inf.exam.split(/\s*\/\s*/).filter(Boolean).forEach(x => exams.add(x));
      if (examFilter && !inf.exam.includes(examFilter)) return;
      (groups[inf.part] = groups[inf.part] || []).push([u, e, inf]);
    }));
    const o = overall();
    const seg = h("div", { class: "seg", role: "group", "aria-label": "Filtrar por examen" },
      [""].concat([...exams].sort()).map(x => h("button", { class: "btn" + (examFilter === x ? " on" : ""), type: "button", "aria-pressed": String(examFilter === x), onclick: () => { examFilter = x; const y = window.scrollY; V.examen(); window.scrollTo(0, y); } }, x || "Todos")));
    const skills = {};
    Object.keys(groups).sort().forEach(p => (skills[groups[p][0][2].skill] = skills[groups[p][0][2].skill] || []).push(p));
    const parts = (CUR.examParts || {});
    page("Examen", "Simulacros con cuenta atrás y los ejercicios de la ruta ordenados por parte de examen.",
      h("details", { class: "fold" },
        h("summary", {}, h("span", { class: "ctext" }, h("b", {}, "Simulacros cronometrados"), h("small", {}, "Uno por unidad: tres partes seguidas contra el reloj.")), h("span", { class: "tag" }, o.mocks + " / " + o.mocksT), h("span", { class: "chev", "aria-hidden": "true" }, "▾")),
        h("div", { class: "list" }, ORDER.filter(u => u.mock).map(u => seqCard(u, { id: u.mock.id, icon: u.icon, title: u.title, desc: u.mock.title, timer: u.mock.timer }, "x")))),
      h("div", { class: "sechead" }, h("h2", { class: "sec" }, "Por parte de examen"), seg),
      Object.keys(skills).sort((a, b) => SKILLS.indexOf(a) - SKILLS.indexOf(b)).map(sk => [h("h3", { class: "tramo" }, sk), skills[sk].map(function (p) {
        const list = groups[p], nd = list.filter(([u, e]) => isDone(u, e.id)).length;
        return h("details", { class: "fold" },
          h("summary", {}, h("span", { class: "ctext" }, h("b", {}, p), parts[p] ? h("small", {}, parts[p]) : null), h("span", { class: "tag" }, nd + " / " + list.length), h("span", { class: "chev", "aria-hidden": "true" }, "▾")),
          h("div", { class: "list" }, list.map(([u, e, inf]) => exCard(u, e, "examen", [inf.exam, inf.genre, u.title].filter(Boolean).join(" · ")))));
      })]),
      h("p", { class: "muted note" }, "Las partes de comprensión escrita y oral y la mediación de la EOI todavía no están en el temario."));
  };

  // Juegos y misiones, unidad a unidad y en el orden de la ruta.
  V.misiones = function () {
    const nx = nextStep();
    const n = ((P.reto || {}).log || []).length;
    page("Juegos y misiones", "La parte lúdica, separada del estudio. Cada bloque usa lo que se practica en su unidad, así que rinde más después de haber hecho sus etapas.",
      CH ? h("a", { class: "card unit", href: "#/reto" }, h("span", { class: "ico", "aria-hidden": "true" }, "🎲"),
        h("span", { class: "ctext" }, h("b", {}, "Reto de redacción"), h("small", {}, "Un tema, un estilo que cambia y palabras de tus unidades que tienen que aparecer.")),
        h("span", { class: "tag" }, n ? n + (n === 1 ? " hecho" : " hechos") : "Nuevo")) : null,
      CHAPTERS.map(function (c) {
        const boxes = c.units.map(function (x) {
          const u = x.u, s = ustat(u); if (!s.xt) return null;
          const ms = (u.missions || []).map(m => seqCard(u, m, "m")), gs = (u.games || []).map(g => exCard(u, exOf(u, g), "misiones"));
          const nd = (u.missions || []).filter(m => isDone(u, "seq:" + m.id)).length + (u.games || []).filter(g => isDone(u, g)).length;
          if (!ms.length && !gs.length) return null;
          return h("details", { class: "fold " + blkClass(u), open: !!nx && nx.u === u },
            h("summary", {}, h("span", { class: "ico", "aria-hidden": "true" }, u.icon),
              h("span", { class: "ctext" }, h("b", {}, u.title), h("small", {}, STATUS[s.status] === STATUS.new ? "Unidad sin empezar" : "Unidad " + STATUS[s.status].toLowerCase())),
              h("span", { class: "tag" }, nd + " / " + (ms.length + gs.length)), h("span", { class: "chev", "aria-hidden": "true" }, "▾")),
            h("div", { class: "list" }, ms, gs));
        }).filter(Boolean);
        return boxes.length ? [h("h3", { class: "tramo" }, "Capítulo " + c.n + " · " + c.title), boxes] : null;
      }));
  };

  // Reto de redacción: se sortean tema, estilo, palabras y estructuras (data/challenge.js).
  // Las palabras se detectan en el texto; las estructuras se marcan a mano.
  const CH = window.CHALLENGE;
  const pick = (a, n) => shuffle(a).slice(0, n);
  function targetRe(it) {
    let src = it.re;
    if (!src) {
      const ws = it.w.toLowerCase().split(/\s+/), esc = w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const first = ws[0].replace(/(e|y)$/, "");
      src = [esc(first) + "[a-z]*"].concat(ws.slice(1).map(esc)).join("\\s+");
    }
    return new RegExp("(^|[^a-z]|(?='))(" + src.replace(/ /g, "\\s+") + ")(?![a-z])", "i");
  }
  let reto = null; // el reto en pantalla sobrevive a un cambio de vista
  V.reto = function () {
    if (!CH) return go("#/misiones");
    P.reto = P.reto || { n: 6, log: [] };
    const started = new Set(ORDER.filter(u => ustat(u).d > 0).map(u => u.id));
    const pool = function (list, need) { const mine = list.filter(x => started.has(x.u)); return mine.length >= need * 2 ? mine : list; };
    function deal(keep) {
      const n = P.reto.n;
      reto = {
        topic: keep ? reto.topic : pick(CH.topics, 1)[0],
        style: pick(CH.styles.filter(x => !reto || x !== reto.style), 1)[0],
        vocab: keep ? reto.vocab : pick(pool(CH.vocab, n), n),
        structs: keep ? reto.structs : pick(pool(CH.structures, 2), 2),
        text: keep ? reto.text : ""
      };
    }
    if (!reto) deal(false);
    const r = reto, limited = pool(CH.vocab, P.reto.n) !== CH.vocab;
    const seg = h("div", { class: "seg", role: "group", "aria-label": "Cuántas palabras" },
      [4, 6, 8, 10].map(n => h("button", { class: "btn" + (P.reto.n === n ? " on" : ""), type: "button", "aria-pressed": String(P.reto.n === n), onclick: () => { P.reto.n = n; save(); deal(false); V.reto(); } }, n + " palabras")));
    const chips = r.vocab.map(function (it) {
      const pl = PLACE[it.u], li = h("li", { title: pl ? "De la unidad «" + unit(it.u).title + "»" : null }, h("b", { class: "en" }, it.w), h("small", {}, it.es));
      li.re = targetRe(it); return li;
    });
    const structs = r.structs.map(st => h("li", {}, h("label", {}, h("input", { type: "checkbox" }), " " + st.t + " ", h("span", { class: "muted en" }, "(" + st.eg + ")"))));
    const ta = h("textarea", { rows: "12", placeholder: "Write here…", spellcheck: "true", "aria-label": "Tu texto" });
    ta.value = r.text;
    const meter = h("p", { class: "muted wc" });
    const hits = () => chips.filter(c => c.classList.contains("hit")).length;
    function scan() {
      r.text = ta.value;
      const flat = ta.value.replace(/[’‘]/g, "'").replace(/\s+/g, " ");
      chips.forEach(c => c.classList.toggle("hit", c.re.test(flat)));
      const n = countWords(ta.value), w = r.style.words;
      meter.textContent = n + " palabras" + (n < w[0] ? " · te faltan " + (w[0] - n) : n > w[1] ? " · te sobran " + (n - w[1]) : " ✓") + " · " + hits() + " / " + chips.length + " palabras del reto";
    }
    ta.addEventListener("input", scan); scan();
    const mine = pick(MY_ERRORS, 2);
    const errs = h("ul", { class: "checklist" }, mine.map(m => h("li", {}, h("label", {}, h("input", { type: "checkbox" }), " 🎯 " + m))));
    const brief = () => "Topic: " + r.topic + "\nStyle: " + r.style.name + " (" + r.style.reg + ", " + r.style.words[0] + "-" + r.style.words[1] + " words)\nTarget language: " +
      r.vocab.map(v => v.w).join("; ") + "\nStructures: " + r.structs.map(x => x.eg).join(" / ") + "\n\n" + ta.value;
    const copy = btn("Copiar encargo y texto", function () { navigator.clipboard && navigator.clipboard.writeText(brief()); copy.textContent = "Copiado ✓"; }, "ghost");
    const out = h("div", {});
    const end = btn("He terminado", function () {
      const min = Math.round(r.style.words[0] * .6);
      if (countWords(ta.value) < min) { ta.focus(); meter.textContent += " · escribe al menos " + min + " para terminar"; return; }
      const sc = hits() + structs.filter(li => li.querySelector("input").checked).length, tot = chips.length + structs.length;
      P.reto.log.unshift({ d: Date.now(), topic: r.topic, style: r.style.name, s: sc, t: tot, text: ta.value });
      P.reto.log = P.reto.log.slice(0, 12); save();
      end.remove(); out.innerHTML = "";
      out.append(verdict({ score: sc, total: tot, note: "palabras detectadas y estructuras marcadas" }),
        h("p", { class: "muted" }, "El texto queda guardado abajo, en «Retos anteriores». Para una corrección de verdad, copia el encargo con el texto y pásaselo a tu profesora o a un asistente."),
        h("div", { class: "row" },
          btn("Mismo tema, otro estilo", () => { deal(true); reto.text = ""; V.reto(); }, "primary"),
          btn("Reto nuevo", () => { deal(false); V.reto(); })));
    }, "primary");
    const log = P.reto.log.length ? h("details", { class: "fold" },
      h("summary", {}, h("span", { class: "ctext" }, h("b", {}, "Retos anteriores"), h("small", {}, "Los últimos " + P.reto.log.length + ", con su texto.")), h("span", { class: "chev", "aria-hidden": "true" }, "▾")),
      h("div", { class: "list", style: "padding:0 16px 12px" }, P.reto.log.map(x => [
        h("p", { class: "muted", style: "margin:.6em 0 0" }, new Date(x.d).toLocaleDateString("es-ES") + " · " + x.topic + " · " + x.style + " · " + x.s + " / " + x.t),
        h("div", { class: "reto-old en" }, x.text)]))) : null;
    page({ head: h("header", { class: "phead" }, backLink("#/misiones", "Juegos y misiones"), h("h1", {}, "🎲 Reto de redacción"),
      h("p", { class: "muted" }, "Un tema, un estilo y unas cuantas palabras que tienen que aparecer. Repite el mismo tema en otro estilo para notar cómo cambia el registro.")), title: "Reto de redacción" }, null,
      h("div", { class: "row" }, seg, btn("🎲 Reto nuevo", () => { deal(false); V.reto(); }, "ghost"), btn("Otro estilo", () => { deal(true); V.reto(); }, "ghost"), btn("Otro tema", () => { reto.topic = pick(CH.topics.filter(t => t !== reto.topic), 1)[0]; V.reto(); }, "ghost")),
      h("div", { class: "reto-brief" },
        h("div", {}, h("small", { class: "eyebrow" }, "Tema"), h("b", {}, r.topic)),
        h("div", {}, h("small", { class: "eyebrow" }, "Estilo · " + r.style.reg), h("b", {}, r.style.name), h("small", {}, r.style.tip)),
        h("div", {}, h("small", { class: "eyebrow" }, "Extensión"), h("b", {}, r.style.words[0] + "–" + r.style.words[1] + " palabras"), h("small", {}, "El contador avisa si te quedas corto o te pasas."))),
      h("h3", { class: "wstep" }, "Palabras que tienen que aparecer"),
      h("p", { class: "muted" }, "Se marcan solas al escribirlas, en cualquier forma (took up, carrying out)." + (limited ? " Salen solo de las unidades que ya has empezado." : " Salen de todo el temario; cuando avances, se limitarán a lo que hayas estudiado.")),
      h("ul", { class: "targets" }, chips),
      h("h3", { class: "wstep" }, "Y dos estructuras"),
      h("ul", { class: "checklist" }, structs),
      ta, meter,
      h("h3", { class: "wstep" }, "Revisa antes de terminar"), errs,
      h("div", { class: "row" }, end, copy), out, log);
  };

  // Reproduce una secuencia (misión o simulacro): narración y ejercicios alternados, con cuenta atrás opcional.
  function playSeq(u, seq, backHash, backLabel) {
    const stage = h("div", {}), clock = seq.timer ? h("div", { class: "clock fixed", role: "timer", "aria-label": "Tiempo restante" }) : null;
    page({ head: h("header", { class: "phead" }, backLink(backHash, backLabel || "Salir"), h("h1", {}, h("span", { "aria-hidden": "true" }, seq.icon + " "), seq.title), h("p", { class: "muted" }, u.title + " · " + seq.desc)), title: seq.title },
      null, clock, stage);
    let i = 0, S = 0, T = 0, left = seq.timer, tid = null, ended = false;
    const fmt = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    if (clock) {
      clock.textContent = fmt(left);
      tid = setInterval(function () {
        if (!document.body.contains(clock)) return clearInterval(tid);
        clock.textContent = fmt(--left);
        if (left <= 60) clock.classList.add("hot");
        if (left <= 0) end(true);
      }, 1000);
    }
    function end(timeout) {
      if (ended) return; ended = true; clearInterval(tid);
      stage.innerHTML = "";
      P.done[u.id + "/seq:" + seq.id] = { d: Date.now() }; save();
      stage.append(h("h2", {}, timeout ? "Se acabó el tiempo" : "Fin"), verdict({ score: S, total: T || 1 }),
        h("div", { class: "row" }, btn("Repetir", () => playSeq(u, seq, backHash, backLabel)), h("a", { class: "btn primary", href: backHash }, "Volver")));
      window.scrollTo(0, 0);
    }
    (function step() {
      if (ended) return;
      if (i >= seq.steps.length) return end(false);
      const st = seq.steps[i], last = i === seq.steps.length - 1;
      stage.innerHTML = "";
      if (st.say) {
        const b = btn(last ? "Terminar" : "Continuar →", () => { i++; step(); }, "primary");
        stage.append(h("div", { class: "say", html: st.say }), b); b.focus();
      } else {
        playExercise(u, exOf(u, st.ex), stage, {}, function (res, body) {
          if (ended) return;
          S += res.score; T += res.total;
          body.append(verdict(res), btn(last ? "Terminar" : "Continuar →", () => { i++; step(); }, "primary"));
        });
      }
      window.scrollTo(0, 0);
    })();
  }
  V.m = function (uid, id, back) {
    const u = unit(uid), m = u && (u.missions || []).find(x => x.id === id); if (!m) return go("#/misiones");
    if (back === "u") playSeq(u, m, "#/u/" + uid, u.title); else playSeq(u, m, "#/misiones", "Juegos y misiones");
  };
  V.x = function (uid, id, back) {
    const u = unit(uid); if (!u || !u.mock) return go("#/examen");
    if (back === "u") playSeq(u, u.mock, "#/u/" + uid, u.title); else playSeq(u, u.mock, "#/examen", "Examen");
  };

  V.repaso = function () {
    const rows = [];
    ALL.forEach(u => u.exercises.forEach(function (ex) {
      const f = P.fails[u.id + "/" + ex.id];
      if (f && f.length && ex.items) rows.push([u, ex]);
    }));
    if (!rows.length) return page("Repaso", "No tienes fallos pendientes. Los ítems que falles aparecerán aquí hasta que los aciertes.", h("p", {}, h("a", { class: "btn primary", href: "#/" }, "Volver a la ruta")));
    const stage = h("div", {});
    page("Repaso", "Solo los ítems que fallaste, en el orden de la ruta. Al acertarlos, desaparecen de la lista.", stage);
    (function list() {
      stage.innerHTML = "";
      const live = rows.filter(r => (P.fails[r[0].id + "/" + r[1].id] || []).length);
      if (!live.length) return V.repaso();
      const total = live.reduce((n, r) => n + P.fails[r[0].id + "/" + r[1].id].length, 0);
      stage.append(h("p", { class: "muted" }, total + (total === 1 ? " ítem pendiente en " : " ítems pendientes en ") + live.length + (live.length === 1 ? " ejercicio." : " ejercicios.")));
      let prev = null;
      live.forEach(function ([u, ex]) {
        const f = P.fails[u.id + "/" + ex.id];
        if (u !== prev) { stage.append(h("h3", { class: "tramo" }, h("span", { "aria-hidden": "true" }, u.icon + " "), u.title)); prev = u; }
        stage.append(h("button", { class: "card ex", type: "button", onclick: function () {
          playExercise(u, ex, stage, { only: f.slice() }, function (res, body) { body.append(verdict(res), btn("Seguir repasando", () => { list(); window.scrollTo(0, 0); }, "primary")); });
          window.scrollTo(0, 0);
        } }, h("span", { class: "ico", "aria-hidden": "true" }, ex.icon), h("span", { class: "ctext" }, h("b", {}, ex.label), h("small", {}, ex.title)), h("span", { class: "tag bad" }, f.length + (f.length === 1 ? " fallo" : " fallos"))));
      });
    })();
  };

  // ---------- navegación ----------
  function navBadge() {
    const el = document.getElementById("nfails"); if (!el) return;
    const n = failCount(); el.textContent = n ? String(n) : ""; el.hidden = !n;
    if (n) el.setAttribute("aria-label", n + (n === 1 ? " fallo pendiente" : " fallos pendientes"));
  }
  const SECTION = { u: "ruta", e: "ruta", biblioteca: "ruta", m: "misiones", reto: "misiones", x: "examen" };
  let started = false;
  function route() {
    const [path, query] = location.hash.replace(/^#\/?/, "").split("?");
    const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
    const name = V[parts[0]] ? parts[0] : "home";
    let section = SECTION[name] || name;
    if (name === "e" && SECTION[query]) section = SECTION[query]; else if (name === "e" && (query === "examen" || query === "misiones")) section = query;
    document.querySelectorAll("[data-v]").forEach(function (a) {
      const on = a.dataset.v === section;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    hush();
    V[name](parts[1], parts[2], query);
    navBadge();
    // Al cambiar de vista, el foco pasa al contenido (lectores de pantalla y teclado).
    if (started && !app.contains(document.activeElement)) app.focus({ preventScroll: true });
    started = true;
  }
  const skip = document.querySelector(".skip");
  if (skip) skip.addEventListener("click", function (e) { e.preventDefault(); app.focus(); app.scrollIntoView(); });
  window.addEventListener("hashchange", route);
  route();
})();
