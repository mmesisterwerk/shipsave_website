import de from "./de/campaigns.mjs";
import en from "./en/campaigns.mjs";
import es from "./es/campaigns.mjs";
import fr from "./fr/campaigns.mjs";
import it from "./it/campaigns.mjs";
import nl from "./nl/campaigns.mjs";
import pl from "./pl/campaigns.mjs";
import pt from "./pt/campaigns.mjs";

const editions = { de, en, es, fr, it, nl, pl, pt };
const revision = "2026-12-30";

// Keep published URLs, even when replacing a guide's title and sections.
export function campaignGuides(lang, product, guides) {
  const edition = editions[lang.code];
  for (const key of ["bulk", "newsletter", "report"]) {
    if (!edition[key]) throw Error("Missing campaign guide " + lang.code + "/" + key);
  }
  const all = [...guides, {
    key: "report",
    slug: edition.report.slug,
    datePublished: revision,
    demo: "series",
    cta: { title: product.batch },
  }];
  const link = (text) => text.replace(/\(guide:([a-z]+)\)/g, (_, key) => {
    const target = all.find((g) => g.key === key);
    if (!target) throw Error("Unknown guide " + lang.code + "/" + key);
    return "(" + lang.paths.guides + target.slug + "/)";
  });
  return all.map((guide) => {
    const article = edition[guide.key];
    if (!article) return guide;
    const sections = article.sections.map((s) => ({
      ...s,
      body: s.body.map((b) => {
        if (typeof b === "string") return link(b);
        if (b.ol) return { ol: b.ol.map(link) };
        if (b.note) return { note: link(b.note) };
        return b;
      }),
    }));
    return {
      ...guide,
      ...article,
      sections,
      dateModified: revision,
      teaser: article.description,
      image: {
        src: "/assets/guides/" + guide.key + ".webp",
        alt: guide.key === "report" ? article.sections.find((s) => s.id === "case").title + " · 270 € − 30 € = 240 €" : guide.image.alt,
      },
    };
  });
}
