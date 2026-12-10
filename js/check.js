/* Comprobación de respuestas escritas. Funciona en navegador y en Node (para validar los datos). */
(function (g) {
  // Normaliza una respuesta: minúsculas, sin puntuación, contracciones expandidas.
  // 'd y 's son ambiguas (had/would, is/has), así que solo se separan: "I'd" -> "i 'd".
  function norm(s) {
    return String(s == null ? "" : s).normalize("NFC").toLowerCase()
      .replace(/[​-‍﻿­]/g, "")       // caracteres invisibles
      .replace(/[  -  　]/g, " ") // espacios raros
      .replace(/[’‘`´ʼ′]/g, "'")
      .replace(/\s*'\s*(t|ll|ve|m|re|d|s)\b/g, "'$1")     // "don ' t" -> "don't"
      .replace(/\b(do|does|did|is|are|was|were|has|have|had|would|could|should|must|need)nt\b/g, "$1n't") // sin apóstrofo: dont
      .replace(/\b(can|won)t\b/g, "$1't")
      .replace(/\b(i)m\b/g, "i'm")
      .replace(/[“”«»„"]/g, " ")
      .replace(/[–—]/g, " ")
      .replace(/\bwon't\b/g, "will not")
      .replace(/\bcan't\b/g, "can not")
      .replace(/\bcannot\b/g, "can not")
      .replace(/\bshan't\b/g, "shall not")
      .replace(/n't\b/g, " not")
      .replace(/'ll\b/g, " will")
      .replace(/'ve\b/g, " have")
      .replace(/'m\b/g, " am")
      .replace(/'re\b/g, " are")
      .replace(/'(d|s)\b/g, " '$1")
      .replace(/[.,;:!?"()…]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  // Los patrones se escriben ya normalizados y admiten (a|b) y ( opcional)?.
  function matches(input, patterns) {
    const n = norm(input);
    if (!n || !patterns) return false;
    return [].concat(patterns).some(function (p) {
      try { return new RegExp("^(?:" + p + ")$").test(n); } catch (e) { return norm(p) === n; }
    });
  }
  g.Check = { norm: norm, matches: matches };
})(typeof window !== "undefined" ? window : globalThis);
