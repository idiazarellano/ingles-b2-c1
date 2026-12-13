/* Pruebas de robustez de la corrección. Ejecutar: node test/check.test.js */
global.window = globalThis;
require("../js/check.js");
// Carga todas las unidades en el orden de index.html
const fs = require("fs"), path = require("path");
const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
[...html.matchAll(/src="(data\/[^"]+\.js)"/g)].forEach(m => require("../" + m[1]));
const { matches, norm } = window.Check;
let fails = 0, n = 0;
const t = (cond, msg) => { n++; if (!cond) { fails++; console.log("✗ " + msg); } };

// Variantes que deben seguir siendo correctas
const variants = s => [
  s, "   " + s + "   ", s.toUpperCase(), s + ".", s + " !!", s.replace(/ /g, "   "),
  s.replace(/ /g, " "), "\t" + s + "\n", s.replace(/'/g, "’"), "“" + s + "”",
  "​" + s, s.replace(/'/g, " ' ")
];
// Basura que nunca debe dar por buena una respuesta
const junk = ["", " ", "\n\t ", ".", "???", "'", "...", "a", "the", ".*", "(", "\\", "[", "null", "undefined",
  "x".repeat(5000), "😀", "<b>hola</b>", "' or 1=1 --"];

window.UNITS.forEach(function (u) {
// Referencias: toda etapa, juego, misión o simulacro apunta a algo que existe
const exIds = new Set(u.exercises.map(e => e.id)), thIds = new Set((u.theory || []).map(x => x.id));
t(exIds.size === u.exercises.length, `${u.id}: ids de ejercicio repetidos`);
const steps = [].concat(...(u.path || []).map(s => s.steps), ...(u.missions || []).map(m => m.steps), u.mock ? u.mock.steps : []);
steps.forEach(st => t(!st.ex || exIds.has(st.ex), `${u.id}: falta el ejercicio ${st.ex}`));
steps.forEach(st => t(!st.t || thIds.has(st.t), `${u.id}: falta la teoría ${st.t}`));
(u.games || []).forEach(g => t(exIds.has(g), `${u.id}: falta el juego ${g}`));
u.exercises.forEach(function (ex) {
  if (ex.type === "mcq") (ex.items || []).forEach((it, i) => { const o = it.o || ex.options || []; t(Number.isInteger(it.c) && it.c >= 0 && it.c < o.length, `${u.id}/${ex.id}#${i}: opción correcta fuera de rango`); });
  const items = ex.type === "typed" ? ex.items.map(i => ({ a: i.a, show: i.show }))
    : ex.type === "cloze" ? ex.gaps : [];
  items.forEach(function (it, i) {
    const shows = String(it.show).split(/\s*\/\s*/);
    // la respuesta mostrada debe ser aceptada (si es una sola alternativa limpia)
    shows.forEach(s => { if (!/[()…]/.test(s)) variants(s).forEach(v => t(matches(v, it.a), `${ex.id}#${i}: no acepta ${JSON.stringify(v)}`)); });
    junk.forEach(j => t(!matches(j, it.a), `${ex.id}#${i}: acepta basura ${JSON.stringify(j).slice(0, 30)}`));
  });
});
});

// Temario (data/curriculum.js): cada unidad aparece una sola vez en la ruta y todas existen
const cur = window.CURRICULUM;
t(!!cur && Array.isArray(cur.chapters) && cur.chapters.length > 0, "curriculum: faltan los capítulos");
if (cur && cur.chapters) {
  const placed = [].concat(...cur.chapters.map(c => c.units.map(x => x.id))), ids = window.UNITS.map(u => u.id);
  t(new Set(placed).size === placed.length, "curriculum: unidad repetida en la ruta");
  placed.forEach(id => t(ids.includes(id), `curriculum: la unidad ${id} no existe`));
  ids.forEach(id => t(placed.includes(id), `curriculum: la unidad ${id} no está en ningún capítulo`));
  cur.chapters.forEach(c => { t(!!c.title && !!c.goal && !!c.why, `curriculum: capítulo ${c.id} incompleto`); c.units.forEach(x => t(!!x.why, `curriculum: ${x.id} sin motivo`)); });
  window.UNITS.forEach(u => t(!!(cur.blocks || {})[u.block], `curriculum: bloque sin definir (${u.block})`));
}

// Casos concretos
t(norm("I dont know") === norm("I don't know"), "dont sin apóstrofo");
t(norm("I cant") === norm("I can't"), "cant sin apóstrofo");
t(norm("im here") === norm("I'm here"), "im sin apóstrofo");
t(norm(null) === "" && norm(undefined) === "", "null / undefined");
t(matches("x", "x") === true, "patrón como cadena suelta");
t(matches("a(", ["a("]) === true, "patrón mal formado no rompe");
t(matches("yes", null) === false, "sin patrones");

console.log(`${n - fails} / ${n} pruebas superadas`);
process.exit(fails ? 1 : 0);
