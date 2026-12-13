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

  // ---------- audio (voz sintética del navegador) ----------
  function speak(text, rate) {
    if (!("speechSynthesis" in window)) return false;
    const u = new SpeechSynthesisUtterance(text);
    const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
    const v = vs.find(v => /en-GB/i.test(v.lang) && /natural|google/i.test(v.name)) || vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /natural|google/i.test(v.name)) || vs[0];
    if (v) u.voice = v;
    u.lang = v ? v.lang : "en-GB"; u.rate = rate || 0.95;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
    return true;
  }
  if ("speechSynthesis" in window) speechSynthesis.getVoices(); // las voces se cargan en diferido
  document.addEventListener("click", function (e) { const b = e.target.closest("[data-say]"); if (b) speak(b.dataset.say); });
  function audioBar(text) {
    if (!("speechSynthesis" in window)) return h("p", { class: "fb bad" }, "Este navegador no tiene síntesis de voz. Prueba con Chrome o Edge.");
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

  // ---------- vistas ----------
  const unit = id => UNITS.find(u => u.id === id);
  const exOf = (u, id) => u.exercises.find(e => e.id === id);
  const go = hash => { location.hash = hash; };
  function page(title, sub, ...kids) {
    app.innerHTML = "";
    app.append(h("header", { class: "phead" }, h("h1", {}, title), sub ? h("p", { class: "muted" }, sub) : null), ...kids.flat(Infinity).filter(Boolean));
    window.scrollTo(0, 0);
  }
  function exCard(u, ex, back) {
    const d = P.done[u.id + "/" + ex.id];
    const state = !d ? "" : d.best === 1 ? "★" : "✓";
    return h("a", { class: "card ex" + (d ? " done" : ""), href: "#/e/" + u.id + "/" + ex.id + (back ? "?" + back : "") },
      h("span", { class: "ico" }, ex.icon),
      h("span", { class: "ctext" }, h("b", {}, ex.label), h("small", {}, ex.title)),
      h("span", { class: "tag lvl" }, ex.level), h("span", { class: "state" }, state));
  }

  const V = {};
  V.home = function () {
    const total = UNITS.reduce((n, u) => n + u.exercises.length, 0);
    const doneN = Object.keys(P.done).length;
    page("English B2 · C1", "Un mismo banco de ejercicios con tres maneras de entrar.",
      h("div", { class: "doors" },
        h("a", { class: "door a", href: "#/biblioteca" }, h("span", { class: "big" }, "📚"), h("b", {}, "Biblioteca"), h("small", {}, "Por tema. Cada etapa explica algo y lo practica a continuación.")),
        h("a", { class: "door b", href: "#/examen" }, h("span", { class: "big" }, "🎓"), h("b", {}, "Examen"), h("small", {}, "Por parte de examen, con simulacros cronometrados.")),
        h("a", { class: "door c", href: "#/misiones" }, h("span", { class: "big" }, "🧭"), h("b", {}, "Juegos y misiones"), h("small", {}, "La parte lúdica, aparte del estudio."))),
      h("div", { class: "stats" },
        h("div", {}, h("b", {}, doneN + " / " + total), h("small", {}, "ejercicios hechos")),
        h("div", {}, h("b", {}, String(failCount())), h("small", {}, "fallos por repasar")),
        h("div", {}, h("b", {}, String(UNITS.length)), h("small", {}, UNITS.length === 1 ? "unidad" : "unidades"))),
      failCount() ? h("p", {}, h("a", { class: "btn primary", href: "#/repaso" }, "Repasar mis fallos")) : null);
  };

  V.biblioteca = function () {
    const ORDER = ["Verbos", "Oración", "Palabra", "Pronunciación"];
    const blocks = [...new Set(UNITS.map(u => u.block || "Otros"))]
      .sort((a, b) => (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99));
    page("Biblioteca", "Unidades por tema.",
      blocks.map(b => [h("h2", {}, b), h("div", { class: "list" }, UNITS.filter(u => (u.block || "Otros") === b).map(function (u) {
        const n = u.exercises.filter(e => P.done[u.id + "/" + e.id]).length;
        return h("a", { class: "card unit", href: "#/u/" + u.id }, h("span", { class: "ico" }, u.icon),
          h("span", { class: "ctext" }, h("b", {}, u.title), h("small", {}, u.subtitle)),
          h("span", { class: "tag" }, n + " / " + u.exercises.length));
      }))]));
  };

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

  // Unidad: recorrido por etapas. Los ejercicios se despliegan en la propia página.
  V.u = function (id) {
    const u = unit(id); if (!u) return go("#/biblioteca");
    const S = []; // por etapa: { box, els[], open[] , refresh }
    const ipaSeen = new Set(); // cada palabra difícil lleva IPA solo la primera vez que sale en la unidad
    let firstOpen = -1;
    const reveal = el => el.scrollIntoView({ behavior: "smooth", block: "start" });
    u.path.forEach(function (st, n) {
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
        const head = h("button", { class: "card ex", type: "button", "aria-expanded": "false" }, h("span", { class: "ico" }, ex.icon),
          h("span", { class: "ctext" }, h("b", {}, ex.label), h("small", {}, ex.title)),
          ex.exam ? h("span", { class: "tag exam" }, ex.exam) : null, state, h("span", { class: "chev" }, "▾"));
        const wrap = h("div", { class: "practice" }, h("div", { class: "kind" }, x.pre ? "🔍 Antes de la teoría" : "✏️ Práctica"), head, panel);
        const mark = function () { const d = P.done[key]; state.textContent = !d ? "" : d.best === 1 ? "★" : "✓"; head.classList.toggle("done", !!d); };
        const close = function () { panel.hidden = true; panel.innerHTML = ""; wrap.classList.remove("open"); head.setAttribute("aria-expanded", "false"); if ("speechSynthesis" in window) speechSynthesis.cancel(); };
        const open = function (o) {
          panel.hidden = false; wrap.classList.add("open"); head.setAttribute("aria-expanded", "true");
          playExercise(u, ex, panel, o || {}, function (res, body) {
            mark(); me.refresh();
            const fails = P.fails[key] || [], nx = st.steps[i + 1];
            let next = null;
            if (nx && nx.ex) next = btn("Siguiente ejercicio ↓", () => { close(); me.open[i + 1](); reveal(me.els[i + 1]); }, "primary");
            else if (nx) next = btn("Seguir con la teoría ↓", () => { close(); reveal(me.els[i + 1]); }, "primary");
            else if (S[n + 1]) next = btn("Siguiente etapa ↓", () => { close(); S[n + 1].box.open = true; reveal(S[n + 1].box); }, "primary");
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
    page(u.icon + " " + u.title, u.subtitle,
      h("p", {}, h("a", { href: "#/biblioteca" }, "← Biblioteca")),
      h("p", { class: "muted" }, "Sigue las etapas en orden. Cada ejercicio se abre aquí mismo al pulsarlo."),
      S.map(x => x.box),
      (u.games || []).length ? h("p", {}, h("a", { href: "#/misiones" }, "🎲 Los juegos y misiones de esta unidad están aparte →")) : null);
    if (firstOpen > 0) S[firstOpen].box.scrollIntoView();
  };

  V.e = function (uid, exid, back) {
    const u = unit(uid), ex = u && exOf(u, exid); if (!ex) return go("#/biblioteca");
    const backHash = back === "examen" ? "#/examen" : back === "misiones" ? "#/misiones" : "#/u/" + uid;
    // Dentro del recorrido, el botón principal lleva al paso siguiente de la etapa.
    let nextA = h("a", { class: "btn primary", href: backHash }, "Volver");
    const st = !back && (u.path || []).find(s => s.steps.some(x => x.ex === exid));
    if (st) {
      const nx = st.steps[st.steps.findIndex(x => x.ex === exid) + 1];
      nextA = nx && nx.ex ? h("a", { class: "btn primary", href: "#/e/" + uid + "/" + nx.ex }, "Siguiente ejercicio →")
        : h("a", { class: "btn primary", href: backHash }, nx ? "Seguir con la teoría →" : "Etapa completada: volver a la unidad");
    }
    const stage = h("div", {});
    page("", "", h("p", {}, h("a", { href: backHash }, "← Volver")), stage);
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

  V.examen = function () {
    const groups = {};
    UNITS.forEach(u => u.exercises.filter(e => e.exam).forEach(e => (groups[e.exam] = groups[e.exam] || []).push([u, e])));
    page("Examen", "Los mismos ejercicios, ordenados por parte de examen.",
      h("div", { class: "list" }, UNITS.filter(u => u.mock).map(u => seqCard(u, u.mock, "x"))),
      Object.keys(groups).sort().map(g => [h("h2", {}, g), h("div", { class: "list" }, groups[g].map(([u, e]) => exCard(u, e, "examen")))]),
      h("p", { class: "muted" }, "Las partes de comprensión, writing y la mediación de la EOI se añadirán con el resto del temario."));
  };

  function seqCard(u, s, kind) {
    return h("a", { class: "card unit", href: "#/" + kind + "/" + u.id + "/" + s.id }, h("span", { class: "ico" }, s.icon),
      h("span", { class: "ctext" }, h("b", {}, s.title), h("small", {}, s.desc)),
      P.done[u.id + "/seq:" + s.id] ? h("span", { class: "state" }, "✓") : null);
  }
  V.misiones = function () {
    page("Juegos y misiones", "La parte lúdica, separada del estudio. Mejor después de haber hecho las etapas de la unidad.",
      h("h2", {}, "Misiones"),
      h("div", { class: "list" }, UNITS.flatMap(u => (u.missions || []).map(m => seqCard(u, m, "m")))),
      h("h2", {}, "Juegos sueltos"),
      h("div", { class: "list" }, UNITS.flatMap(u => (u.games || []).map(g => exCard(u, exOf(u, g), "misiones")))));
  };

  // Reproduce una secuencia (misión o simulacro): narración y ejercicios alternados, con cuenta atrás opcional.
  function playSeq(u, seq, backHash) {
    const stage = h("div", {}), clock = seq.timer ? h("div", { class: "clock fixed" }) : null;
    page(seq.icon + " " + seq.title, seq.desc, h("p", {}, h("a", { href: backHash }, "← Salir")), clock, stage);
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
        h("div", { class: "row" }, btn("Repetir", () => playSeq(u, seq, backHash)), h("a", { class: "btn primary", href: backHash }, "Volver")));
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
  V.m = function (uid, id) { const u = unit(uid), m = u && (u.missions || []).find(x => x.id === id); if (!m) return go("#/misiones"); playSeq(u, m, "#/misiones"); };
  V.x = function (uid) { const u = unit(uid); if (!u || !u.mock) return go("#/examen"); playSeq(u, u.mock, "#/examen"); };

  V.repaso = function () {
    const rows = [];
    for (const key in P.fails) {
      const [uid, exid] = key.split("/"), u = unit(uid), ex = u && exOf(u, exid);
      if (ex && ex.items) rows.push([u, ex, P.fails[key]]);
    }
    if (!rows.length) return page("Repaso", "No tienes fallos pendientes. Los ítems que falles aparecerán aquí hasta que los aciertes.", h("p", {}, h("a", { class: "btn primary", href: "#/biblioteca" }, "Ir a la biblioteca")));
    const stage = h("div", {});
    page("Repaso", "Solo los ítems que fallaste. Al acertarlos, desaparecen de la lista.", stage);
    (function list() {
      stage.innerHTML = "";
      const live = rows.filter(r => (P.fails[r[0].id + "/" + r[1].id] || []).length);
      if (!live.length) return V.repaso();
      stage.append(h("div", { class: "list" }, live.map(function ([u, ex]) {
        const f = P.fails[u.id + "/" + ex.id];
        return h("button", { class: "card ex", type: "button", onclick: function () {
          playExercise(u, ex, stage, { only: f.slice() }, function (res, body) { body.append(verdict(res), btn("Seguir repasando", list, "primary")); });
        } }, h("span", { class: "ico" }, ex.icon), h("span", { class: "ctext" }, h("b", {}, ex.label), h("small", {}, ex.title)), h("span", { class: "tag" }, f.length + (f.length === 1 ? " fallo" : " fallos")));
      })));
    })();
  };

  // ---------- navegación ----------
  function navBadge() {
    const el = document.getElementById("nfails"); if (!el) return;
    const n = failCount(); el.textContent = n ? String(n) : ""; el.hidden = !n;
  }
  function route() {
    const [path, query] = location.hash.replace(/^#\/?/, "").split("?");
    const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
    const name = parts[0] || "home";
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.dataset.v === name || (a.dataset.v === "biblioteca" && (name === "u" || name === "e")) || (a.dataset.v === "misiones" && name === "m") || (a.dataset.v === "examen" && name === "x")));
    (V[name] || V.home)(parts[1], parts[2], query);
    navBadge();
  }
  window.addEventListener("hashchange", route);
  route();
})();
