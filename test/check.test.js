/* Pruebas de robustez de la corrección. Ejecutar: node test/check.test.js */
global.window = globalThis;
require("../js/check.js");
require("../data/conditionals.js");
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

const u = window.UNITS[0];
u.exercises.forEach(function (ex) {
  const items = ex.type === "typed" ? ex.items.map(i => ({ a: i.a, show: i.show }))
    : ex.type === "cloze" ? ex.gaps : [];
  items.forEach(function (it, i) {
    const shows = String(it.show).split(/\s*\/\s*/);
    // la respuesta mostrada debe ser aceptada (si es una sola alternativa limpia)
    shows.forEach(s => { if (!/[()…]/.test(s)) variants(s).forEach(v => t(matches(v, it.a), `${ex.id}#${i}: no acepta ${JSON.stringify(v)}`)); });
    junk.forEach(j => t(!matches(j, it.a), `${ex.id}#${i}: acepta basura ${JSON.stringify(j).slice(0, 30)}`));
  });
});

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
