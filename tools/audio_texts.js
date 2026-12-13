/* Lista en JSON todos los textos que la web puede pronunciar: botones data-say de la teoría,
   ítems con audio (say) y palabras con IPA. La usa tools/make_audio.py. */
global.window = globalThis;
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
[...html.matchAll(/src="(data\/[^"]+\.js)"/g)].map(m => m[1]).filter(f => !/audio\.js$/.test(f)).forEach(f => require(path.join(root, f)));
const out = new Set();
const decode = s => s.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, "&");
(function walk(v) {
  if (typeof v === "string") { for (const m of v.matchAll(/data-say="([^"]*)"/g)) out.add(decode(m[1])); }
  else if (Array.isArray(v)) v.forEach(walk);
  else if (v && typeof v === "object") Object.values(v).forEach(walk);
})(window.UNITS);
window.UNITS.forEach(function (u) {
  Object.keys(u.ipa || {}).forEach(w => out.add(w));
  u.exercises.forEach(ex => (ex.items || []).forEach(it => { if (it.say) out.add(it.say); }));
});
process.stdout.write(JSON.stringify([...out].filter(s => s.trim())));
