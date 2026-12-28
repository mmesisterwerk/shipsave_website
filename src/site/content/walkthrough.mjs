import { libraryNav } from "./library-nav.mjs";
import { comparison, observed } from "./comparisons.mjs";

// A separate publication date for substantive article edits, independent of rebuilds.
export const revised = "2026-12-28";
const support = "https://help.shopify.com/en/manual/discounts/";
const refs = {
  code: support + "discount-methods/discount-codes",
  help: "https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/troubleshooting",
  shipping: support + "discount-types/free-shipping",
  amount: support + "discount-types/percentage-fixed-amount",
  manage: support + "managing-discounts",
  stack: support + "discount-combinations",
  csv: support + "export-discount-codes",
  test: "https://help.shopify.com/en/manual/checkout-settings/test-orders",
};
const plans = {
  code: ["editor", "combo", "minimum rates combines preview", "discount savings under", "shipping"],
  help: ["editor", "combo", "rateName rates cheapest sample", "min cap preview", "help"],
  express: ["editor", "combo", "rates price ratesLive sample", "noRate under savings", "help"],
  margin: ["editor", "combo", "minimum sample price", "discount min cap", "amount"],
  welcome: ["editor", "combo", "segments once combines", "free discount delay", "amount"],
  link: ["editor", "combo", "code article preview", "auto collections series", "code"],
  bulk: ["series", "series", "batch create resume export", "delay perCode free", "csv"],
  csv: ["series", "series", "open refresh export resumePlan", "series perCode free", "manage"],
  products: ["editor", "combo", "catalog fromSpend allEligible", "collections min discount", "shipping"],
  newsletter: ["series", "series", "batch open export", "perCode delay free", "csv"],
  customers: ["editor", "single", "person segments once", "min delay free", "manage"],
  limits: ["series", "series", "once batch refresh", "perCode free discount", "amount"],
  creator: ["series", "series", "copy catalog open export", "series free delay", "code"],
  schedule: ["editor", "single", "copy time stop", "free delay series", "manage"],
  debug: ["editor", "combo", "open minimum rateName combines", "delay collections preview", "help"],
  stack: ["editor", "combo", "combines shipping extra", "free preview min", "code"],
};

function editorial(lang, raw, f, hints) {
  const { product: t } = lang;
  const basic = raw.faq.items;
  const faq = raw.faq.technical.items;
  // Keep the labels of the app and the examples in the same locale.
  const qs = {
    discount: basic[2],
    savings: basic[3],
    auto: basic[5],
    min: faq[0],
    under: faq[2],
    preview: faq[3],
    cap: faq[4],
    noRate: faq[5],
    series: { q: f.aboutSeries, a: f.seriesHint },
    collections: { q: f.aboutCollections, a: f.collectionDelay },
    delay: { q: f.aboutDelay, a: f.usageDelay },
    perCode: { q: t.seriesQ, a: t.seriesA },
    free: { q: t.freeQ, a: t.freeA },
  };
  const notes = {
    code: [f.code, f.codeRequired + " " + f.codeCharacters],
    article: [f.productSelection, f.eligibilityHint],
    minimum: [f.minimum, f.minimumHint],
    rates: [f.freeFor, f.ratesHint],
    rateName: [f.shopRate, f.liveRates],
    ratesLive: [f.shopRate, f.liveRates],
    cheapest: [f.cheapestRate, f.cheapestHint],
    price: [f.allRates, f.expressHint],
    sample: [f.preview, f.previewHint],
    preview: [f.preview, f.previewHint],
    combines: [f.combineOther, f.bothAllow + " " + f.keepShipping],
    shipping: [f.shippingDiscounts, f.shippingAlready],
    extra: [f.productSelection, f.eligibilityHint],
    catalog: [f.productSelection, f.eligibilityHint],
    fromSpend: [f.fromSpend, f.fromSpendHint],
    allEligible: [f.allEligible, f.otherItemsHint],
    person: [f.customerList, f.buyerRule + " " + f.reselectBuyers],
    segments: [f.segments, f.segmentRule + " " + f.buyerPermission],
    once: [f.oncePerCustomer, f.onceHint],
    batch: [f.series, f.seriesHint],
    open: [f.overview, f.offersHint],
    refresh: [f.refresh, f.usageDelay],
    export: [f.csvTitle, f.exportHint],
    resumePlan: [hints.switchPlan, f.planResumeSeries],
    create: [f.createSeries, f.planSeriesGate],
    resume: [hints.ifRejected, f.partialSeries],
    copy: [f.duplicate, f.copyHint],
    time: [f.period, f.endAfterStart + " " + hints.clock],
    stop: [hints.ending, f.endNow + ". " + f.endSet],
  };
  return { qs, notes };
}

export function extended(lang, raw, f, lessons, lists, hints) {
  const n = libraryNav(lang);
  const { qs, notes } = editorial(lang, raw, f, hints);
  const guides = lang.guides.map((g) => {
    const [screenshot, demo, advice, faqKeys, reference] = plans[g.key];
    const p = lessons[g.key];
    const questions = [{ q: p.q, a: p.answer }, ...faqKeys.split(" ").map((k) => qs[k])];
    const table = comparison(lang, f, g.key);
    const practice = {
      id: "case",
      title: p.title,
      body: [
        p.text,
        { h3: observed.has(g.key) ? n.tested + " · " + lang.ui.formatDate(revised) : n.example },
        { table },
      ],
    };
    const settings = {
      id: "editor",
      title: n.settings,
      screenshot,
      body: [
        {
          ul: advice.split(" ").map((k) => {
            const [label, text] = notes[k];
            return "**" + label + "** · " + text;
          }),
        },
      ],
    };
    const original = g.sections;
    const list = lists[g.key];
    const checklist = { id: "checklist", title: list.title, body: [{ ol: list.steps }] };
    const focus = p.focus
      ? [
          {
            id: "example-detail",
            title: p.focus.title,
            body: p.focus.body.map((paragraph) =>
              paragraph.replace(
                /\(guide:([a-z]+)\)/g,
                (_, key) => "(" + lang.paths.guides + lang.guides.find((x) => x.key === key).slug + "/)",
              ),
            ),
          },
        ]
      : [];
    const sections = g.short
      ? [original[0], checklist, practice, ...focus, settings, original[1], original[2]]
      : [...original, checklist, practice, ...focus, settings];
    const sources = [...g.sources];
    if (!sources.some((x) => x.href === refs[reference]))
      sources.push({
        href: refs[reference],
        label:
          "Shopify · " +
          {
            help: lang.product.rates,
            shipping: lang.home.standard,
            code: f.codeListTitle,
            amount: f.discountType,
            csv: f.csvTitle,
            manage: f.overview,
          }[reference],
      });
    const wordCount = JSON.stringify([
      g.intro,
      g.summary,
      sections.map((s) => [s.title, s.body]),
      questions.map((x) => [x.q, x.a]),
    ])
      .replace(/\]\([^)]+\)/g, "")
      .replace(/"(table|head|rows|h3|ol|ul|note)":/g, "")
      .match(/[\p{L}\p{N}]+(?:[-.,’'][\p{L}\p{N}]+)*/gu)?.length;
    return {
      ...g,
      sections,
      sources,
      questions,
      demo,
      wordCount,
      readingMinutes: Math.max(1, Math.ceil(wordCount / 210)),
      dateModified: revised,
    };
  });
  return { ...lang, guides };
}
