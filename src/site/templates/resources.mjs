import { e, blocks } from "./html.mjs";
import { illustration } from "./illustration.mjs";
import { breadcrumbs } from "./guide.mjs";
import { install } from "./launch.mjs";
import { renderTool } from "./tool.mjs";
import { comparison } from "../content/comparisons.mjs";

const slugs = {
  de: ["werkzeuge", "checkout-tests", "ueber-uns"],
  en: ["tools", "checkout-tests", "about"],
  es: ["herramientas", "pruebas-de-pago", "quienes-somos"],
  fr: ["outils", "tests-de-paiement", "a-propos"],
  it: ["strumenti", "test-checkout", "chi-siamo"],
  pt: ["ferramentas", "testes-no-checkout", "sobre-nos"],
  nl: ["hulpmiddelen", "checkout-tests", "over-ons"],
  pl: ["narzedzia", "testy-kasy", "o-nas"],
};
const topics = {
  bulk: ["bulk", "csv"],
  combo: ["code", "express"],
  generator: ["link", "welcome"],
  csv: ["csv", "limits"],
  products: ["products", "customers"],
  compare: ["stack", "debug"],
  shipping: ["margin", "help"],
  plans: ["schedule", "creator"],
  newsletter: ["newsletter", "bulk"],
};
const related = {
  bulk: "csv",
  csv: "bulk",
  generator: "bulk",
  products: "combo",
  combo: "shipping",
  compare: "plans",
  plans: "compare",
  newsletter: "bulk",
  shipping: "combo",
};
const reports = { bulk: "bulk", shipping: "help", stack: "stack", limits: "limits", products: "products" };
export function withResources(lang, resources) {
  const paths = { ...lang.paths };
  const [hub, tests, about] = slugs[lang.code].map((s) => paths.home + s + "/");
  const tools = Object.fromEntries(Object.keys(topics).map((k) => [k, hub + resources.pages[k].slug + "/"]));
  return { ...lang, resources, paths: { ...paths, hub, tests, about, tools } };
}
export function resourcePages({ resources: r, paths }) {
  return [
    ...["hub", "tests", "about"].map((key) => ({
      key,
      path: paths[key],
      title: r[key + "Title"] || r[key],
      description: r[key + "Intro"],
    })),
    ...Object.keys(topics).map((tool) => ({
      tool,
      key: "tool-" + tool,
      path: paths.tools[tool],
      title: r.pages[tool].title,
      description: r.pages[tool].intro,
    })),
  ];
}
function link(path, text) {
  return `<a href="${e(path)}">${e(text)}</a>`;
}
const article = (lang, key) => lang.guides.find((g) => g.key === key);
function articleLink(lang, key) {
  const g = article(lang, key);
  return link(lang.paths.guides + g.slug + "/", g.title);
}
function directory(lang) {
  const { resources: r, paths } = lang;
  return `<div class="container resource-body">
 <ul class="guide-grid">${Object.entries(topics)
   .map(([key, [topic]], i) => {
     const g = article(lang, topic),
       tool = r.pages[key];
     return `<li class="guide-card"><a href="${e(paths.tools[key])}">
    <img class="guide-thumb" src="${e(g.image.src)}" ${illustration(g, "(max-width: 700px) 94vw, (max-width: 1000px) 45vw, 370px")} width="1200" height="630" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
    <span class="guide-card-body">
    <span class="guide-card-title">${e(tool.title)}</span>
    <span class="guide-card-text">${e(tool.intro)}</span>
    <span class="guide-card-meta">${e(r.use)} →</span></span></a></li>`;
   })
   .join("")}</ul>
 <p class="help-links">${link(paths.tests, r.tests)} · ${link(paths.guides, lang.ui.guidesLabel)}</p></div>`;
}

function reportTable(lang, key) {
  const { product: t, home: h, fields: f, resources: r } = lang;
  if (key !== "limits") return comparison(lang, f, reports[key]);
  const euro = new Intl.NumberFormat(lang.locale, { style: "currency", currency: "EUR" });
  return {
    head: [t.batch, h.total, t.used, t.unused],
    rows: [
      [f.combo, euro.format(132.9), r.excluded, r.accepted],
      [f.discountOnly, euro.format(55.99), r.excluded, r.accepted],
    ],
  };
}

function testPage(lang) {
  const { resources: r, paths, ui } = lang;
  const entries = Object.entries(reports).map(([key, topic]) => ({ key, topic, title: r.reportTitles[key] }));
  return `<div class="container reading-layout">
 <nav class="guide-nav" aria-label="${e(ui.tocLabel)}"><details><summary>${e(ui.tocLabel)}</summary>
 <ol>${entries.map((x) => `<li>${link("#" + x.key, x.title)}</li>`).join("")}</ol>
 ${link(paths.about + "#method", r.method)}</details></nav>
 <div class="guide-body">
 <p class="guide-disclaimer">${e(r.testNote)} ${link(paths.about + "#method", r.method)}</p>
 ${entries
   .map(
     ({ key, topic, title }) => `<section class="guide-section" id="${key}">
 <h2>${e(title)}</h2>
 <p>${e(r.findings[key])}</p>
 ${blocks([{ table: reportTable(lang, key) }])}
 <p class="guide-cross">${e(ui.guidesLabel)} · ${articleLink(lang, topic)}</p>
 </section>`,
   )
   .join("")}
 <p>${link(paths.hub, r.hub)} · ${link(paths.guides, ui.allGuidesLabel)}</p>
 </div></div>`;
}

function about({ lang, siteConfig }) {
  const { resources: r, paths, product: t, ui } = lang;
  return `<div class="container container-narrow resource-body guide-body">
 <section class="guide-section"><h2>${e(r.owner)}</h2>
 <p><strong>${e(siteConfig.providerOwner)}</strong> · ${e(siteConfig.providerName)}</p>
 <p>${link(paths.contact, ui.contactLabel)} · ${link(paths.imprint, ui.imprintLabel)} · ${link(paths.privacy, ui.privacyLabel)}</p></section>
 <section class="guide-section" id="method"><h2>${e(r.method)}</h2>
 <p>${e(r.methodText)}</p><p>${e(r.testNote)}</p><p>${link(paths.tests, r.tests)} · ${link(paths.guides, lang.ui.guidesLabel)}</p></section>
 <section class="guide-section"><h2>${e(t.features)}</h2><p>${e(lang.appDescription)}</p>
 <p>${link(paths.help, t.support)} · ${link(paths.updates, t.updates)} · ${link(paths.hub, r.hub)}</p></section></div>`;
}

export function renderResource(ctx) {
  const { lang, page, siteConfig } = ctx;
  const { resources: r, paths, product: t, ui } = lang;
  const { key, tool } = page;
  const target = tool ? "?demo=" + article(lang, topics[tool][0]).demo : "";
  const content =
    key === "hub"
      ? directory(lang)
      : key === "tests"
        ? testPage(lang)
        : key === "about"
          ? about(ctx)
          : `<div class="container resource-body tool-body">
      ${renderTool(lang, tool)}
      <div class="guide-body tool-notes">
      <h2>${e(r.details)}</h2><p>${e(r.pages[tool].tip)}</p>
      <h2>${e(r.readAlso)}</h2>
      <ul><li>${link(paths.tools[related[tool]], r.pages[related[tool]].title)}</li>
      ${topics[tool].map((k) => `<li>${articleLink(lang, k)}</li>`).join("")}</ul>
      </div>
    </div>`;
  return `<article class="resource">
    <header class="page-hero"><div class="container ${key === "about" ? "container-narrow" : ""}">
      ${breadcrumbs(page.breadcrumbs, ui.breadcrumbLabel)}
      <h1>${e(page.title)}</h1>
      <p class="lead">${e(page.description)}</p>
      ${key === "tests" || tool === "compare" ? `<p class="guide-meta">${link(paths.about, siteConfig.providerOwner)} · <time datetime="${page.dateModified}">${e(ui.formatDate(page.dateModified))}</time></p>` : ""}
    </div></header>
    ${content}
    <div class="container container-narrow resource-end">
      <a class="button button-secondary" href="${paths.home}${target}#check">${e(t.demo)}</a>
      ${install(ctx)}
    </div>
  </article>`;
}
