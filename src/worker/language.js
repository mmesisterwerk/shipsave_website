// Picks the best supported language from an Accept-Language header.
// Falls back to `fallback` (the x-default language) when nothing matches.

export function pickLanguage(acceptLanguage, supported, fallback) {
  if (!acceptLanguage || supported.length === 0) return fallback;
  const ranked = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      let q = 1;
      for (const p of params) {
        const [k, v] = p.trim().split("=");
        if (k === "q") q = Number.parseFloat(v);
      }
      return { tag: tag.toLowerCase(), q: Number.isFinite(q) ? q : 0, index };
    })
    .filter((e) => e.tag && e.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  for (const { tag } of ranked) {
    const primary = tag.split("-")[0];
    const exact = supported.find((s) => s.toLowerCase() === tag);
    if (exact) return exact;
    const byPrimary = supported.find((s) => s.toLowerCase().split("-")[0] === primary);
    if (byPrimary) return byPrimary;
  }
  return fallback;
}
