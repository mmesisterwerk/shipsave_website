import { campaignGuides } from "./campaigns.mjs";
import { slugify } from "../templates/html.mjs";

const labels = {
  de: ["So geht’s", "Beispiel", "Gut zu wissen"],
  en: ["How to set it up", "Example", "What to watch for"],
  es: ["Pasos", "Ejemplo", "Ten en cuenta"],
  fr: ["Marche à suivre", "Exemple", "À retenir"],
  it: ["Come procedere", "Esempio", "Da ricordare"],
  nl: ["Zo werkt het", "Voorbeeld", "Let op"],
  pl: ["Krok po kroku", "Przykład", "Warto wiedzieć"],
  pt: ["Como fazer", "Exemplo", "A ter em conta"],
};

const help = "https://help.shopify.com/en/manual/discounts/";
const refs = {
  bulk: "https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd",
  codes: help + "discount-methods/discount-codes",
  amount: help + "discount-types/percentage-fixed-amount",
  manage: help + "managing-discounts",
  stack: help + "discount-combinations",
  csv: help + "export-discount-codes",
};

const topics = [
  ["bulk", "batch", "bulk", "series"],
  ["csv", "csv", "csv", "series"],
  ["products", "products", "amount", "combo"],
  ["newsletter", "mail", "codes", "series"],
  ["customers", "targets", "amount", "single"],
  ["limits", "deadlines", "codes", "series"],
  ["creator", "creators", "manage", "series"],
  ["schedule", "deadlines", "amount", "single"],
  ["debug", "support", "manage", "combo"],
  ["stack", "combo", "stack", "combo"],
];

export function extraGuides(lang, product, articles) {
  if (Object.keys(articles).length !== topics.length) throw Error("Incomplete guide set for " + lang.code);
  const [steps, example, tip] = labels[lang.code];
  const guides = topics.map(([key, label, source, demo]) => {
    const {
      title,
      intro,
      steps: [first, next],
      sample,
      caution,
    } = articles[key];
    if (![title, intro, first, next, sample, caution].every(Boolean)) throw Error(lang.code + "/" + key);
    const kicker = product[label];
    return {
      key,
      short: true,
      demo,
      title,
      kicker,
      slug: slugify(title.replace(/1[ .,]000/, "1000").replace(/ł/gi, "l")),
      datePublished: "2026-12-28",
      readingMinutes: 1,
      metaTitle: title,
      intro,
      description: intro,
      teaser: intro,
      image: { src: "/assets/guides/" + key + ".webp", alt: title },
      sections: [
        { title: steps, body: [{ ol: [first, next] }] },
        { title: example, body: [sample] },
        { title: tip, body: [{ note: caution }] },
      ],
      cta: { title: demo === "series" ? product.batch : product.demoTitle },
      sources: [{ label: "Shopify · " + kicker, href: refs[source] }],
    };
  });
  return campaignGuides(lang, product, guides);
}
