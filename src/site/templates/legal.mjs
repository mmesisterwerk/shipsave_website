import { merchantLinks, merchantPaths } from "./merchant.mjs";
import { e, inline, blocks } from "./html.mjs";

export function renderLegal({ lang, page, siteConfig, key }) {
  const ui = lang.ui;
  const de = lang.code === "de";
  const encode = (text) =>
    Array.from(text, (char) => `&#${char.codePointAt(0)};`).join("");
  const email = siteConfig.contactEmail;
  let request = "";
  if (page.merchant === "dpa") {
    const subject = "DealDuo " + (de ? "AVV " : "DPA ") + page.version;
    const declaration = page.declaration;
    const fields = de
      ? [
          "Firma und Rechtsform",
          "Anschrift",
          "Shop(s) – myshopify.com",
          "Name und Funktion",
          "Kontakt für Weisungen und Vorfälle",
        ]
      : [
          "Legal name and form",
          "Address",
          "Store(s) – myshopify.com",
          "Name and role",
          "Contact for instructions and incidents",
        ];
    const body = [declaration, "", ...fields.map((f) => f + ": ")].join("\r\n");
    const uri =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    request = `<p class="agreement-request"><a href="${encode(uri)}" class="button button-primary">${de ? "E-Mail vorbereiten" : "Prepare email"}</a> <small>${de ? "Öffnet dein E-Mail-Programm. Prüfe und ergänze die Angaben vor dem Senden." : "Opens your email app. Review and complete the details before sending."}</small></p>`;
  }
  const nav = page.merchant
    ? `
    <div class="document-nav">
      <p>Version ${e(page.version)} · <time datetime="${page.lastUpdated}">${e(ui.formatDate(page.lastUpdated))}</time></p>
      <details><summary>${de ? "Inhalt" : "Contents"}</summary><ul>${page.sections.map((s, i) => `<li><a href="#legal-s${i}">${e(s.title)}</a></li>`).join("")}</ul></details>
      <p><a href="${page.merchant === "notice" ? merchantPaths[lang.code].dpa : merchantPaths[lang.code].notice}">${page.merchant === "notice" ? (de ? "Vereinbarung zur Auftragsverarbeitung" : "Data processing agreement") : de ? "Datenschutzhinweise zur App" : "App privacy notice"}</a> · <a href="${lang.paths.privacy}">${de ? "Website-Datenschutz" : "Website privacy"}</a></p>
    </div>`
    : key === "privacy"
      ? `<p class="document-nav">${merchantLinks(lang.code)}</p>`
      : "";
  const html = `
    <section class="page-hero" aria-labelledby="legal-title">
      <div class="container container-narrow">
        <nav class="breadcrumbs" aria-label="${e(ui.breadcrumbLabel)}"><ol><li><a href="${e(lang.paths.home)}">${e(ui.homeLinkLabel)}</a></li><li aria-current="page">${e(page.meta.title)}</li></ol></nav>
        <h1 id="legal-title">${e(page.h1 || page.meta.title)}</h1>
        ${page.lead ? `<p class="lead">${inline(page.lead)}</p>` : ""}
        ${nav}
      </div>
    </section>
    <section class="section">
      <div class="container container-narrow legal-body">
        ${page.placeholderWarning ? `<aside class="note note--warning" role="note" data-legal-review>${inline(page.placeholderWarning)}</aside>` : ""}
        ${page.sections
          .map(
            (
              s,
              i,
            ) => `<section class="legal-section" aria-labelledby="legal-s${i}">
          <h2 id="legal-s${i}">${e(s.title)}</h2>
          ${blocks(s.body)}
          ${i === 0 ? request : ""}
        </section>`,
          )
          .join("\n")}
        ${page.lastUpdated && !page.merchant ? `<p class="legal-updated">${e(ui.updatedOn)} <time datetime="${e(page.lastUpdated)}">${e(ui.formatDate(page.lastUpdated))}</time></p>` : ""}
      </div>
    </section>
`;
  // Encode the link target as well as its label, including the URI scheme.
  // Browsers resolve the references natively, even without JavaScript.
  const link = `<a href="${encode("mailto:" + email)}">${encode(email)}</a>`;
  return html.replaceAll(e(email), link);
}
