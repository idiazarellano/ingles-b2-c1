/* Comprobación de respuestas escritas. Funciona en navegador y en Node (para validar los datos). */
(function (g) {
  // Normaliza una respuesta: minúsculas, sin puntuación, contracciones expandidas.
  // 'd y 's son ambiguas (had/would, is/has), así que solo se separan: "I'd" -> "i 'd".
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[’‘`´]/g, "'")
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
    return patterns.some(function (p) { return new RegExp("^(?:" + p + ")$").test(n); });
  }
  g.Check = { norm: norm, matches: matches };
})(typeof window !== "undefined" ? window : globalThis);
