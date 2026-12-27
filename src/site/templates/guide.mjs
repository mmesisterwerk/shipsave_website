import { e, inline, blocks, slugify } from "./html.mjs";
import { icons } from "./icons.mjs";

function breadcrumbs(items, label) {
  return `<nav class="breadcrumbs" aria-label="${e(label)}"><ol>${items
    .map((b, i) =>
      i === items.length - 1
        ? `<li aria-current="page">${e(b.name)}</li>`
        : `<li><a href="${e(b.path)}">${e(b.name)}</a></li>`,
    )
    .join("")}</ol></nav>`;
}

export function guideCard(guide, lang, { compact = false } = {}) {
  const href = `${lang.paths.guides}${guide.slug}/`;
  return `<li class="guide-card${compact ? " guide-card--compact" : ""}">
    <a href="${e(href)}">
      <span class="guide-card-icon" aria-hidden="true">${icons[guide.icon] || icons.chart}</span>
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
  const crumbs = [
    { name: lang.ui.homeLinkLabel, path: lang.paths.home },
    { name: lang.ui.guidesLabel, path: lang.paths.guides },
  ];
  return `
    <section class="page-hero" aria-labelledby="guides-title">
      <div class="container">
        ${breadcrumbs(crumbs, lang.ui.breadcrumbLabel)}
        <h1 id="guides-title">${e(gi.title)}</h1>
        <p class="lead">${inline(gi.lead)}</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <ul class="guide-grid">
          ${lang.guides.map((g) => guideCard(g, lang)).join("")}
        </ul>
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

export function renderGuide({ lang, guide, guidePath }) {
  const ui = lang.ui;
  const crumbs = [
    { name: ui.homeLinkLabel, path: lang.paths.home },
    { name: ui.guidesLabel, path: lang.paths.guides },
    { name: guide.title, path: guidePath },
  ];
  const sections = guide.sections.map((s) => ({ ...s, id: s.id || slugify(s.title) }));
  const toc = sections.map((s) => `<li><a href="#${e(s.id)}">${e(s.title)}</a></li>`).join("");
  const related = lang.guides.filter((g) => g.key !== guide.key);

  return `
    <article class="guide">
      <header class="page-hero page-hero--guide">
        <div class="container container-narrow">
          ${breadcrumbs(crumbs, ui.breadcrumbLabel)}
          <p class="eyebrow">${e(guide.kicker)}</p>
          <h1>${e(guide.h1 || guide.title)}</h1>
          <p class="lead">${inline(guide.intro || guide.teaser)}</p>
          <p class="guide-meta">${icons.clock}<span>${e(ui.readingTime(guide.readingMinutes))}</span> · <span>${e(ui.updatedOn)} <time datetime="${e(guide.dateModified || guide.datePublished)}">${e(ui.formatDate(guide.dateModified || guide.datePublished))}</time></span></p>
        </div>
      </header>

      <div class="container container-narrow guide-body">
        ${guide.image ? `<figure class="guide-featured-image">
          <picture>
            <source srcset="${e(guide.image.src)}" type="image/webp">
            <img src="${e(guide.image.src)}" alt="${e(guide.image.alt)}" width="1200" height="800" loading="eager" decoding="async">
          </picture>
          ${guide.image.caption ? `<figcaption>${e(guide.image.caption)}</figcaption>` : ""}
        </figure>` : ""}
        ${guide.summary ? `<aside class="summary-box"><h2>${e(ui.summaryLabel)}</h2><ul>${guide.summary.map((s) => `<li>${inline(s)}</li>`).join("")}</ul></aside>` : ""}

        <nav class="toc" aria-labelledby="toc-title">
          <p id="toc-title" class="toc-title">${e(ui.tocLabel)}</p>
          <ol>${toc}</ol>
        </nav>

        ${sections
          .map(
            (s) => `<section class="guide-section" id="${e(s.id)}" aria-labelledby="${e(s.id)}-h">
          <h2 id="${e(s.id)}-h">${e(s.title)}</h2>
          ${s.figure ? s.figure : ""}
          ${blocks(s.body)}
        </section>`,
          )
          .join("\n")}

        <aside class="inline-cta reveal">
          <div>
            <h2>${e(guide.cta?.title || ui.guideCtaTitle)}</h2>
            <p>${inline(guide.cta?.text || ui.guideCtaText)}</p>
          </div>
          <a class="button button-primary" href="${e(lang.paths.home)}#check">${e(ui.ctaCheck)}</a>
        </aside>

        ${
          guide.sources?.length
            ? `<section class="sources" aria-labelledby="sources-h">
          <h2 id="sources-h">${e(ui.sourcesLabel)}</h2>
          <ul>${guide.sources.map((s) => `<li><a href="${e(s.href)}" rel="noopener" target="_blank">${e(s.label)}</a>${s.note ? `: ${e(s.note)}` : ""}</li>`).join("")}</ul>
        </section>`
            : ""
        }

        <p class="guide-disclaimer">${inline(ui.guideDisclaimer)}</p>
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
