import { illustration } from "./illustration.mjs";
import { e, inline, blocks, slugify } from "./html.mjs";
import { icons } from "./icons.mjs";
import { libraryNav } from "../content/library-nav.mjs";

export function breadcrumbs(items, label) {
  return `<nav class="breadcrumbs" aria-label="${e(label)}"><ol>${items
    .map((b, i) =>
      i === items.length - 1
        ? `<li aria-current="page">${e(b.name)}</li>`
        : `<li><a href="${e(b.path)}">${e(b.name)}</a></li>`,
    )
    .join("")}</ol></nav>`;
}

export function guideCard(guide, lang, { compact = false, tags = "", priority = false } = {}) {
  const href = `${lang.paths.guides}${guide.slug}/`;
  return `<li class="guide-card${compact ? " guide-card--compact" : ""}"${tags ? ` data-tags="${e(tags)}"` : ""}>
    <a href="${e(href)}">
      ${compact ? "" : `<img class="guide-thumb" src="${e(guide.image.src)}" ${illustration(guide,"(max-width: 700px) 94vw, (max-width: 1000px) 45vw, 370px")} width="1200" height="630" alt="" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}>`}
      <span class="guide-card-body">
        <span class="guide-card-kicker">${e(guide.kicker)}</span>
        <span class="guide-card-title">${e(guide.title)}</span>
        ${compact ? "" : `<span class="guide-card-text">${e(guide.teaser)}</span>`}
        <span class="guide-card-meta">${e(lang.ui.readingTime(guide.readingMinutes))}</span>
      </span>
    </a>
  </li>`;
}

export function renderGuideIndex({ lang }) {
  const gi = lang.guideIndex;
  const t = lang.product;
  const n = libraryNav(lang);
  const crumbs = [
    { name: lang.ui.homeLinkLabel, path: lang.paths.home },
    { name: lang.ui.guidesLabel, path: lang.paths.guides },
  ];
  return `
    <section class="page-hero" aria-labelledby="guides-title">
      <div class="container">
        ${breadcrumbs(crumbs, lang.ui.breadcrumbLabel)}
        <h1 id="guides-title">${e(gi.title)}</h1>
        <p class="lead">${inline(gi.lead)} <a href="${lang.paths.help}">${e(n.help)}</a></p>
        <div data-library>
          <div class="guide-search" role="search">
            ${icons.search}<input type="search" aria-label="${e(n.search)}" placeholder="${e(n.search)}" maxlength="100" autocomplete="off">
            <output aria-live="polite">${lang.guides.length} / ${lang.guides.length}</output>
          </div>
          <div class="guide-filters" role="group" aria-label="${e(lang.ui.guidesLabel)}">
            ${[{ id: "", name: t.all }, ...n.topics].map(({ id, name }) => `<button type="button" data-topic="${id}"${id ? ` id="${id}"` : ""}>${e(name)}</button>`).join("")}
            <button type="button" data-reset hidden>${e(n.reset)}</button>
          </div>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <p id="no-results" role="status" hidden>${e(n.empty)}</p>
        ${n.topics
          .map(
            ({ id, name, items }) => `<section class="library-group" data-topic="${id}"><h2>${e(name)}</h2>
          <ul class="guide-grid">${items.map((g) => guideCard(g, lang, { priority:g.key==="code", tags: [name, { bulk: "1000 bulk CSV", report: "analytics report tracking refund", csv: "export UTF-8", help: "DHL Paket", code: n.tags, express: "Express", link: "URL redirect", newsletter: "E-Mail Email", welcome: "number_of_orders" }[g.key] || "", ...g.sections.map((s) => s.title), ...g.questions.map((q) => q.q)].join(" ") })).join("")}</ul>
        </section>`,
          )
          .join("")}
        <aside class="inline-cta reveal">
          <div>
            <h2>${e(gi.cta.title)}</h2>
            <p>${inline(gi.cta.text)}</p>
          </div>
          <a class="button button-primary" href="${e(lang.paths.home)}#check">${e(lang.ui.ctaCheck)}</a>
        </aside>
      </div>
    </section>
`;
}

function redemptionCalculator(t) {
  const ids = ["created", "issued", "redeemed"];
  return `<div class="redemption" data-redemption hidden>
    <h3>${e(t.title)}</h3>
    <div class="redemption-grid">
      ${t.labels.map((label, i) => `<label>${e(label)}
        <input id="${ids[i]}" type="number" inputmode="numeric" min="0" step="1" value="${[10, 6, 3][i]}">
      </label>`).join("")}
    </div>
    <p role="alert" hidden>${e(t.error)}</p>
    <div class="redemption-grid">
      ${t.results.map((label, i) => `<label>${e(label)}
        <output for="${["created redeemed", "issued redeemed", "created issued"][i]}"></output>
      </label>`).join("")}
    </div>
    <button class="button button-secondary" type="button">${e(t.reset)}</button>
  </div>`;
}

export function renderGuide({ siteConfig, lang, guide, guidePath }) {
  const ui = lang.ui;
  const n = libraryNav(lang);
  const topic = n.topics.find((x) => x.items.includes(guide));
  const crumbs = [
    { name: ui.homeLinkLabel, path: lang.paths.home },
    { name: ui.guidesLabel, path: lang.paths.guides },
    { name: guide.title, path: guidePath },
  ];
  const sections = guide.sections.map((s) => ({ ...s, id: s.id || slugify(s.title) }));
  const toc = [...sections, { id: "faq", title: lang.home.faq.title }]
    .map((s) => `<li><a href="#${e(s.id)}">${e(s.title)}</a></li>`)
    .join("");
  const connections = {
    code: ["stack", "link"],
    help: ["express", "debug"],
    express: ["products", "margin"],
    margin: ["express", "code"],
    welcome: ["newsletter", "link"],
    link: ["welcome", "help"],
    bulk: ["csv", "report"],
    csv: ["bulk", "newsletter"],
    products: ["express", "customers"],
    newsletter: ["report", "bulk"],
    report: ["newsletter", "bulk"],
    customers: ["limits", "products"],
    limits: ["customers", "bulk"],
    creator: ["schedule", "csv"],
    schedule: ["creator", "welcome"],
    debug: ["stack", "help"],
    stack: ["code", "debug"],
  };
  const related = connections[guide.key].map((key) => lang.guides.find((g) => g.key === key));

  const r = lang.resources;
  const tools = {code:"combo",help:"combo",express:"combo",margin:"shipping",welcome:"generator",
    link:"generator",bulk:"bulk",csv:"csv",products:"products",newsletter:"newsletter",report:"plans",customers:"products",
    limits:"plans",creator:"bulk",schedule:"plans",debug:"compare",stack:"compare"};
  const reports = {code:"shipping",help:"shipping",express:"shipping",margin:"shipping",bulk:"bulk",
    csv:"bulk",products:"products",newsletter:"bulk",customers:"stack",limits:"limits",creator:"bulk",
    debug:"stack",stack:"stack"};
  const report=reports[guide.key], tool=tools[guide.key];
  const guideLink = (g) => [r.readAlso,lang.paths.guides+g.slug+"/",g.title];
  const crossLinks = {
    checklist:guideLink(related[0]),
    case:report ? [r.readTest,lang.paths.tests+"#"+report,r.reportTitles[report]] : guideLink(related[1]),
    editor:[r.use,lang.paths.tools[tool],r.pages[tool].title],
  };
  const contextLink = ([label,href,title]) =>
    `<p class="guide-cross">${e(label)} · <a href="${e(href)}">${e(title)}</a></p>`;
  return `
    <article class="guide guide-full" id="guide-top">
      <header class="page-hero page-hero--guide">
        <div class="container guide-mast"><div>
          ${breadcrumbs(crumbs, ui.breadcrumbLabel)}
          <a class="eyebrow" href="${lang.paths.guides}#${topic.id}">${e(topic.name)}</a>
          <h1>${e(guide.h1 || guide.title)}</h1>
          <p class="lead">${inline(guide.intro || guide.teaser)}</p>
          <p class="guide-meta"><a rel="author" href="${e(lang.paths.about)}">${e(siteConfig.providerOwner)}</a> · ${icons.clock}<span>${e(ui.readingTime(guide.readingMinutes))}</span> · <span>${e(ui.updatedOn)} <time datetime="${e(guide.dateModified || guide.datePublished)}">${e(ui.formatDate(guide.dateModified || guide.datePublished))}</time></span></p>
        </div>
        ${
          guide.image
            ? `<figure class="guide-featured-image">
            <img src="${e(guide.image.src)}" ${illustration(guide,"(max-width: 600px) 240px, 330px")} alt="${e(guide.image.alt)}" width="1200" height="630" fetchpriority="high" decoding="async">
          ${guide.image.caption ? `<figcaption>${e(guide.image.caption)}</figcaption>` : ""}
        </figure>`
            : ""
        }
      </div></header>
      <div class="container reading-layout">
      <nav class="guide-nav" aria-label="${e(ui.tocLabel)}">
        <details><summary>${e(ui.tocLabel)}</summary>
          <ol>${toc}</ol>
          <a href="${e(lang.paths.guides)}">${icons.arrow} ${e(ui.allGuidesLabel)}</a>
        </details>
      </nav>
      <div class="guide-body">
        ${guide.summary ? `<aside class="summary-box"><h2>${e(ui.summaryLabel)}</h2><ul>${guide.summary.map((s) => `<li>${inline(s)}</li>`).join("")}</ul></aside>` : ""}


        ${sections
          .map(
            (s) => `<section class="guide-section" id="${e(s.id)}" aria-labelledby="${e(s.id)}-h">
          <h2 id="${e(s.id)}-h">${e(s.title)}</h2>
          ${s.figure || ""}
          ${
            s.screenshot
              ? `<figure class="walkthrough"><a data-zoom href="/assets/app/${lang.code}-${s.screenshot}.webp">
          <img alt="${e(lang.product[s.screenshot])}" src="/assets/app/${lang.code}-${s.screenshot}.webp" srcset="/assets/thumbs/${lang.code}-${s.screenshot}-660.webp 660w, /assets/app/${lang.code}-${s.screenshot}.webp 1200w" sizes="(max-width: 760px) 92vw, 720px" width="1200" height="835" loading="lazy"></a>
          <figcaption>${icons.search}${e(lang.product[s.screenshot])} · ${e(lang.product.sample)}</figcaption></figure>`
              : ""
          }
          ${blocks(s.body)}
          ${guide.calculator && s.id === "rates" ? redemptionCalculator(guide.calculator) : ""}
          ${guide.calculator && s.id === "editor" ? `<p><a download href="/assets/discount-report-${lang.code}.csv">${e(guide.calculator.download)}</a></p>` : ""}
          ${crossLinks[s.id] ? contextLink(crossLinks[s.id]) : ""}
        </section>`,
          )
          .join("\n")}

        <dialog id="zoom"><form method="dialog"><button class="dismiss" aria-label="${e(lang.product.close)}">×</button></form><img alt=""></dialog>
        <section id="faq" aria-labelledby="faq-title" class="guide-section">
          <h2 id="faq-title">${e(lang.home.faq.title)}</h2>
          <div class="faq-list">${guide.questions.map(({ q, a }) => `<details class="faq-item"><summary><span>${e(q)}</span><span class="faq-chevron" aria-hidden="true"></span></summary><div class="faq-answer"><p>${inline(a)}</p></div></details>`).join("")}</div>
        </section>
        <aside class="inline-cta reveal">
          <div>
            <h2>${e(guide.cta?.title || ui.guideCtaTitle)}</h2>
            <p>${e(lang.appDescription)}</p>
          </div>
          <a class="button button-primary" href="${e(lang.paths.home)}${guide.demo ? "?demo=" + guide.demo : ""}#check">${e(ui.ctaCheck)}</a>
        </aside>

        ${
          guide.sources?.length
            ? `<section class="sources" aria-labelledby="sources-h">
          <h2 id="sources-h">${e(ui.sourcesLabel)}</h2>
          <ul>${guide.sources.map((s) => `<li><a href="${e(s.href)}" rel="noopener" target="_blank">${e(s.label)}</a>${s.note ? `: ${e(s.note)}` : ""}</li>`).join("")}</ul>
        </section>`
            : ""
        }

        <p class="guide-disclaimer">${report ? e(r.testNote) : inline(ui.guideDisclaimer)}</p>
        <div class="guide-return"><a href="${lang.paths.guides}">${e(ui.allGuidesLabel)}</a><a href="#guide-top">${e(n.top)} ↑</a></div>
      </div>
      </div>

      <section class="section section-related" aria-labelledby="related-h">
        <div class="container">
          <h2 id="related-h">${e(ui.relatedLabel)}</h2>
          <ul class="guide-grid guide-grid--compact">${related.map((g) => guideCard(g, lang, { compact: true })).join("")}</ul>
        </div>
      </section>
    </article>
`;
}
