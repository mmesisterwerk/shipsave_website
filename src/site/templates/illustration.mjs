import { e } from "./html.mjs";

// Keep the original URL as fallback and social preview. Cards never need the full image.
export function illustration(guide, sizes) {
  const match = guide.image.src.match(/^\/assets\/guides\/([a-z]+)\.(png|webp)$/);
  if (!match) throw Error("Missing thumbnail mapping for " + guide.image.src);
  const base = "/assets/thumbs/" + match[1] + "-";
  const wide = match[2] === "png" ? base + "1200.webp" : guide.image.src;
  return (
    'srcset="' +
    [176, 480, 800]
      .map((w) => base + w + ".webp " + w + "w")
      .concat(wide + " 1200w")
      .join(", ") +
    '" sizes="' +
    e(sizes) +
    '"'
  );
}
