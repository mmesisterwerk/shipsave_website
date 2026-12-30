import { e, inline, blocks } from "./html.mjs";
import { icons } from "./icons.mjs";
import { guideCard } from "./guide.mjs";
import { installTerms } from "./merchant.mjs";
import { install } from "./launch.mjs";
import { csvAttributes } from "./tool.mjs";
import { planBenefits, prices } from "../content/prices.mjs";

function checkout({ home: h, product: t }) {
  const money = (n) => new Intl.NumberFormat(h.locale, { style: "currency", currency: h.currency }).format(n);
  return `<div class="hero-card" id="example-details">
    <div class="hero-card-head"><img src="/assets/icons/logo-96.png" width="32" height="32" alt=""><b>${e(h.preview)}</b></div>
    <div class="switch" id="before-after">
    ${[h.example.before.label, h.example.after.label].map((s, i) => `<button type="button" aria-pressed="${!!i}">${e(s)}</button>`).join("")}</div>
    <div class="basket-line"><img src="/assets/app/example-bag.svg" width="64" height="64" alt=""><div><b>${e(t.bag)}</b><span>1 × ${money(80)}</span></div></div>
    <div aria-live="polite" aria-atomic="true">
    ${[true, false]
      .map(
        (active) => `<div data-receipt="${active}" ${active ? "" : "hidden"}>
      <dl class="receipt">
      <div><dt>${e(h.discount)} · DUO10</dt><dd>${money(active ? -8 : 0)}</dd></div>
      <div><dt>${e(h.standard)}</dt><dd>${active ? `<s>${money(4.9)}</s> ` : ""}${money(active ? 0 : 4.9)}</dd></div>
      <div><dt>${e(h.total)}</dt><dd>${money(active ? 72 : 84.9)}</dd></div></dl>
      <div class="saved">${active ? icons.check : ""} ${e(h.saved)} ${money(active ? 12.9 : 0)}</div></div>`,
      )
      .join("")}
    </div></div>`;
}

function demo({ home: h, product: t, ui, resources }) {
  const c = h.calc;
  const field = (name, label, value, min = 0) =>
    `<label>${e(label)} <span ${name === "amount" ? 'id="unit"' : ""}>(${name === "amount" ? "%" : h.currency})</span><input type="number" step="0.01" min="${min}" max="${name === "amount" ? 100 : 999999}" name="${name}" required value="${value}"></label>`;
  return `<section id="check" class="section section-check"><div class="container">
  <span id="${ui.anchors.process}"></span>${ui.anchors.process === "how-it-works" ? "" : '<span id="how-it-works"></span>'}
  <div class="section-head"><h2>${e(t.demoTitle)}</h2><p>${e(t.sample)}</p></div>
  <div class="demo-frame">
    <div class="switch" id="demo-mode" role="group" aria-label="Demo">
    ${[t.single, t.combo, t.batch].map((s, i) => `<button type="button" aria-pressed="${i === 1}" data-mode="${i}">${e(s)}${i === 2 ? " · Pro" : ""}</button>`).join("")}
    </div>
    <form id="calculator" data-currency="${h.currency}">
      <div class="calc-fields">
        <label>${e(c.type)}<select name="kind"><option value="percent">${e(c.percent)}</option><option value="fixed">${e(c.fixed)}</option></select></label>
        ${field("amount", h.discount, 10, 0.01)}
        ${field("basket", h.cart, 80, 0.01)}
        ${field("minimum", c.minimum, 60)}
        <label id="free-mode">${e(c.shipping)}<select name="mode">${c.modes.map((m, i) => `<option value="${i}">${e(m)}${i === 0 || i === 2 ? " · Pro" : ""}</option>`).join("")}</select></label>
        <label id="cap" hidden>${e(c.cap)} (${h.currency})<input name="cap" type="number" min="0" max="999999" step=".01" required value="5" disabled></label>
        <details class="shipping-details"><summary>${e(t.settings)}</summary><div class="calc-fields">
        ${field("standard", h.standard, 4.9)}${field("express", h.express || "Express", 12.9)}</div></details>
      </div>
      <div class="demo-preview">
        <b id="demo-code">DUO10</b><div aria-live="polite" aria-atomic="true">
        <p id="invalid" hidden>${e(c.invalid)}</p><p id="below" hidden>${e(c.below)}</p>
        <div id="totals"><span>${e(c.standard)}<strong id="normal"></strong></span><span>${e(c.express)}<strong id="fast"></strong></span></div></div>
        <button type="reset" class="reset-demo">${e(c.reset)}</button>
        <noscript>${e(c.noscript)}</noscript>
      </div>
    </form>
    <div id="series" ${csvAttributes(resources,t)} data-used="${e(t.used)}" data-unused="${e(t.unused)}" hidden>
      <form class="series-tools" id="generate">
        <label>${e(t.prefix)}<input name="prefix" maxlength="10" pattern="[a-zA-Z0-9]{1,10}" required value="VIP"></label>
        <label>${e(t.quantity)}<input name="quantity" type="number" min="2" max="1000" required value="1000"></label>
        <button class="button button-primary">${e(t.generate)}</button>
      </form>
      <div class="series-tools">
        <label>${e(t.search)}<input id="query" type="search" maxlength="30"></label>
        <label>${e(t.status)}<select id="filter">${[t.all, t.used, t.unused].map((label, i) => `<option value="${i}">${e(label)}</option>`).join("")}</select></label>
        <button type="button" class="button button-secondary" id="export">${e(t.csv)}</button>
      </div>
      <div class="series-summary" aria-live="polite"><b id="summary"></b><span id="count"></span></div>
      <progress id="progress" aria-label="${e(t.used)}"></progress>
      <ul id="rows"></ul>
      <button id="more" type="button" class="reset-demo">${e(t.more)}</button>
    </div>
    <div class="presets"><b>${e(t.inspire)}</b>${[t.mail, t.vip, t.creators].map((s, i) => `<button type="button" data-example="${i}">${e(s)} ${icons.arrow}</button>`).join("")}</div>
  </div></div></section>`;
}

function plans(ctx) {
  const { lang, siteConfig } = ctx;
  const { home: h, product: t } = lang;
  const price = (n) => new Intl.NumberFormat(h.locale, { style: "currency", currency: h.currency }).format(n);
  return `<section id="${lang.ui.anchors.pricing}" class="section section-pricing"><div class="container">
    ${lang.ui.anchors.pricing === "pricing" ? "" : '<span id="pricing"></span>'}
    <div class="section-head"><h2>${e(h.pricing.title)}</h2>
      ${siteConfig.appStoreUrl ? "" : `<p>${e(t.planned)}</p>`}
      <label class="price-picker">${e(t.currency)}
        <select id="currency">${Object.entries(prices)
          .map(
            ([code, n]) =>
              `<option value="${code}" data-price="${n}" ${code === h.currency ? "selected" : ""}>${code}</option>`,
          )
          .join("")}</select>
      </label>
    </div>
    <div class="pricing-grid">${["Free", "Pro"]
      .map(
        (plan, i) => `<article class="pricing-card ${i ? "pricing-card--highlight" : ""}">
      <h3>${plan}</h3><div class="pricing-price" aria-live="polite" data-plan="${plan}">${price(i ? prices[h.currency] : 0)}</div>
      <p>${e(t.billing)}</p>
      <ul class="pricing-features">${planBenefits(t, plan).map((text) => `<li>${icons.check}<span>${e(text)}</span></li>`).join("")}</ul>
      ${i && !siteConfig.appStoreUrl ? `<a class="button button-primary" href="#check" data-batch>${e(t.batch)} · Demo ${icons.arrow}</a>` : install(ctx, i ? "button-primary" : "button-secondary")}
    </article>`,
      )
      .join("")}</div>
    <p class="pricing-note">${e(t.priceNote)}${lang.resources ? ` <a href="${lang.paths.tools.plans}">${e(t.freeQ)}</a>` : ""}</p>
  </div></section>`;
}

export function renderHome(ctx) {
  const { lang, siteConfig } = ctx;
  const { home: h, ui, product: t, paths } = lang;
  const guide = (key) => lang.guides.find((g) => g.key === key);
  return `<div class="hero-example-surface"><div class="hero-bg" aria-hidden="true"><span class="hero-orb hero-orb-1"></span></div>
  <section class="hero" aria-labelledby="hero-title">
    <div class="container hero-inner">
      <div class="hero-copy">
        <h1 id="hero-title" class="eyebrow">${e(lang.appTitle)}</h1>
        <p class="hero-headline">${inline(h.hero.title)}</p>
        <p class="lead">${e(lang.appDescription)}</p>
        <div class="hero-actions">${install(ctx, "button-primary button-lg")}<a class="button button-ghost button-lg" href="#check">${e(t.demo)}</a></div>
        ${siteConfig.appStoreUrl ? installTerms(lang.code) : `<p class="hero-status">${e(ui.footerStatus)}</p>`}
      </div>
      <div class="hero-visual" id="${ui.anchors.example}">${ui.anchors.example === "example" ? "" : '<span id="example"></span>'}${checkout(lang)}</div>
    </div>
  </section></div>
  ${demo(lang)}
  <section id="${ui.anchors.benefits}" class="section section-benefits"><div class="container">
    ${ui.anchors.benefits === "benefits" ? "" : '<span id="benefits"></span>'}
    <div class="section-head"><h2>${e(t.features)}</h2></div>
    <ul class="feature-list">${h.features.map((s, i) => `<li>${icons[["code", "layers", "users", "gear", "clock", "copy"][i]]}${s === t.tracking ? `<a href="${paths.guides + guide("bulk").slug}/"><span>${e(s)}</span></a>` : `<span>${e(s)}</span>`}</li>`).join("")}</ul>
    <div class="gallery">${["editor", "series"].map((k) => `<a href="/assets/app/${lang.code}-${k}.webp" data-zoom><img src="/assets/app/${lang.code}-${k}.webp" srcset="/assets/thumbs/${lang.code}-${k}-660.webp 660w, /assets/app/${lang.code}-${k}.webp 1200w" sizes="(max-width: 740px) 95vw, 540px" loading="lazy" width="1200" height="835" alt="${e(t[k])}"><span>${e(t[k])} ${icons.search}</span></a>`).join("")}</div>
    <dialog id="zoom"><form method="dialog"><button class="dismiss" aria-label="${e(t.close)}">×</button></form><img alt=""></dialog>
    <div class="comparison"><h3>${e(t.compare)}</h3><p>${e(t.one)}</p>
      <div><span>${e(t.native)}</span><b>${e(t.separate)}</b></div>
      <div><span>DealDuo</span><b>${e(t.included)}</b></div>
      <a href="${paths.guides + guide("code").slug}/">${e(guide("code").title)} ${icons.arrow}</a>
    </div>
  </div></section>
  ${plans(ctx)}
  <section id="faq" class="section section-faq"><div class="container container-narrow">
    <div class="section-head"><h2>${e(h.faq.title)}</h2></div>
    <div class="faq-list">${h.faq.items.map((f, i) => `<details class="faq-item" name="faq" id="faq-${i + 1}"><summary><span>${e(f.q)}</span><span class="faq-chevron" aria-hidden="true"></span></summary><div class="faq-answer">${blocks([f.a])}</div></details>`).join("")}</div>
    <p class="help-links">${lang.resources ? `<a href="${paths.hub}">${e(lang.resources.hub)}</a> · ` : ""}<a href="${paths.help}">${e(t.support)}</a> · <a href="${paths.updates}">${e(t.updates)}</a></p>
  </div></section>
  <section id="installation" class="section section-cta"><div class="container">
    <div class="cta-card"><h2>${e(t.go)}</h2><p>${e(siteConfig.appStoreUrl ? t.live : t.launch)}</p>
      ${siteConfig.appStoreUrl ? installTerms(lang.code) : ""}
      <div class="cta-actions">${siteConfig.appStoreUrl ? install(ctx, "button-light button-lg") : `<a class="button button-light button-lg" href="#check">${e(t.demo)}</a>`}</div>
    </div>
    <ul class="hero-trust">${[t.trust1, t.trust2, t.trust3].map((v) => `<li>${icons.check}${e(v)}</li>`).join("")}</ul>
  </div></section>
  <section class="section home-library"><div class="container"><div class="section-head"><h2>${e(ui.guidesLabel)}</h2></div>
    <ul class="guide-grid">${["code", "bulk", "products"].map((k) => guideCard(guide(k), lang)).join("")}</ul>
    <a class="all-guides" href="${paths.guides}">${e(ui.allGuidesLabel)} ${icons.arrow}</a></div>
  </section>`;
}
