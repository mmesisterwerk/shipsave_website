import { e, inline, blocks } from "./html.mjs";

export function renderLegal({ lang, page, siteConfig }) {
  const ui = lang.ui;
  const html = `
    <section class="page-hero" aria-labelledby="legal-title">
      <div class="container container-narrow">
        <nav class="breadcrumbs" aria-label="${e(ui.breadcrumbLabel)}"><ol><li><a href="${e(lang.paths.home)}">${e(ui.homeLinkLabel)}</a></li><li aria-current="page">${e(page.meta.title)}</li></ol></nav>
        <h1 id="legal-title">${e(page.h1 || page.meta.title)}</h1>
        ${page.lead ? `<p class="lead">${inline(page.lead)}</p>` : ""}
      </div>
    </section>
    <section class="section">
      <div class="container container-narrow legal-body">
        ${page.placeholderWarning ? `<aside class="note note--warning" role="note" data-legal-review>${inline(page.placeholderWarning)}</aside>` : ""}
        ${page.sections
          .map(
            (s, i) => `<section class="legal-section" aria-labelledby="legal-s${i}">
          <h2 id="legal-s${i}">${e(s.title)}</h2>
          ${blocks(s.body)}
        </section>`,
          )
          .join("\n")}
        ${page.lastUpdated ? `<p class="legal-updated">${e(ui.updatedOn)} <time datetime="${e(page.lastUpdated)}">${e(ui.formatDate(page.lastUpdated))}</time></p>` : ""}
      </div>
    </section>
`;
  const encodedEmail = Array.from(siteConfig.contactEmail, (char) => `&#${char.codePointAt(0)};`).join("");
  return html.replaceAll(e(siteConfig.contactEmail), encodedEmail);
}
