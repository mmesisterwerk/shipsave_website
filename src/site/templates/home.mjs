import { e, inline, blocks, jsonLd } from "./html.mjs";
import { icons } from "./icons.mjs";

function receipt(h, after, compact = false) {
  const format = new Intl.NumberFormat(h.locale, {style: "currency", currency: h.currency});
  const rows = [[h.cart, 80], [h.discount, after ? -8 : 0], [h.standard, after ? 0 : 4.9]];
  return `<dl class="receipt">${rows.map(([key,value]) =>
    `<div><dt>${e(key)}</dt><dd>${format.format(value)}</dd></div>`).join("")}
    <div><dt>${e(h.total)}</dt><dd>${format.format(after ? 72 : 84.9)}</dd></div></dl>
    ${compact ? `<div class="saved">${icons.check} ${e(h.saved)} ${format.format(12.9)}</div>` : ""}`;
}

function faqList(items, name) {
  return `<div class="faq-list">${items
    .map(
      (f, i) => `<details class="faq-item" name="${e(name)}"${i === 0 ? "" : ""}>
      <summary><span>${e(f.q)}</span><span class="faq-chevron" aria-hidden="true"></span></summary>
      <div class="faq-answer">${blocks(Array.isArray(f.a) ? f.a : [f.a])}</div>
    </details>`,
    )
    .join("")}</div>`;
}

function legacyAnchor(id, currentId) {
  return id === currentId ? "" : `<span class="anchor-alias" id="${e(id)}" aria-hidden="true"></span>`;
}

export function renderHome({ siteConfig, lang }) {
  const h = lang.home;
  const ui = lang.ui;
  const anchors = ui.anchors;
  const c = h.calc;

  return `

    <div class="hero-example-surface">
    <div class="hero-bg" aria-hidden="true"><span class="hero-orb hero-orb-1"></span></div>
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero-inner">
        <div class="hero-copy">
          <h1 id="hero-title" class="eyebrow">${e(h.hero.eyebrow)}</h1>
          <p class="hero-headline">${inline(h.hero.title)}</p>
          <p class="lead">${inline(h.hero.lead)}</p>
          <div class="hero-actions">
            <a class="button button-primary button-lg" href="#check">${e(h.hero.ctaPrimary)}</a>
            <a class="button button-ghost button-lg" href="#${e(anchors.process)}">${e(h.hero.ctaSecondary)}</a>
          </div>
        </div>
        <ul class="hero-trust" aria-label="${e(h.hero.trustLabel)}">
          ${h.hero.trust.map((t) => `<li>${icons.check}<span>${e(t)}</span></li>`).join("")}
        </ul>
        <div class="hero-visual reveal">
          <div class="hero-card">
            <div class="hero-card-head"><img src="/assets/icons/logo-96.png" width="32" height="32" alt=""> <b>${e(h.preview)}</b></div>
            <div class="ticket"><span>DUO10</span><strong>${e(h.offer)}</strong></div>
            ${receipt(h, true, true)}
          </div>
        </div>
      </div>
    </section>

    ${legacyAnchor("example", anchors.example)}
    <section class="section section-example" id="${e(anchors.example)}" aria-labelledby="example-title">
      <div class="container">
        <div class="section-head">
          <h2 id="example-title">${e(h.example.title)}</h2>
          <a class="section-scroll-cue" href="#example-details" aria-label="${e(ui.scrollToNextSection)}">
            <span aria-hidden="true">›</span>
          </a>
        </div>
        <div class="example-wrap reveal" id="example-details">
          ${h.example.badge ? `<p class="example-badge">${icons.info}<span>${e(h.example.badge)}</span></p>` : ""}
          <div class="example-grid">
            <div class="example-card example-card--before">
              <h3>${e(h.example.before.label)}</h3>
              ${receipt(h, false)}
            </div>
            <div class="example-arrow" aria-hidden="true">
              ${icons.arrow}
              <div class="example-brand-mark"><img src="/assets/icons/logo-96.png" width="64" height="64" alt=""></div>
            </div>
            <div class="example-card example-card--after">
              <h3>${e(h.example.after.label)}</h3>
              ${receipt(h, true)}
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>

    <section class="section section-check" id="check" aria-labelledby="check-title">
      <div class="container">
        <div class="section-head">
          <h2 id="check-title">${e(h.check.title)}</h2>
          <p class="section-lead">${inline(h.check.lead)}</p>
        </div>
        <div class="check-card reveal">
          <form id="calculator" data-currency="${h.currency}">
            <div class="calc-fields">
              ${[["basket",h.cart,80],["minimum",c.minimum,60],["standard",h.standard,4.9],["express","Express",12.9]].map(([key,label,val]) =>
                `<label>${e(label)} (${h.currency})<input name="${key}" type="number" step="0.01" min="${key==="basket"?0.01:0}" max="999999" required value="${val}"></label>`).join("")}
              <label>${e(c.type)}<select name="kind"><option value="percent">${e(c.percent)}</option><option value="fixed">${e(c.fixed)} (${h.currency})</option></select></label>
              <label>${e(h.discount)} <span id="unit">(%)</span><input name="amount" type="number" min="0.01" max="100" step="0.01" value="10" required></label>
              <label>${e(c.shipping)}<select name="mode">${c.modes.map((m,i)=>`<option value="${i}">${e(m)}</option>`).join("")}</select></label>
              <label id="cap" hidden>${e(c.cap)} (${h.currency})<input name="cap" type="number" min="0" max="999999" step="0.01" required value="5" disabled></label>
            </div>
            <div class="calc-output" aria-live="polite">
              <p id="invalid" hidden>${e(c.invalid)}</p>
              <p id="below" hidden>${e(c.below)}</p>
              <div id="totals"><span>${e(c.standard)} <strong id="normal"></strong></span><span>${e(c.express)} <strong id="fast"></strong></span></div>
            </div>
            <p>${e(c.note)}</p><button class="button button-ghost" type="reset">${e(c.reset)}</button>
            <noscript>${e(c.noscript)}</noscript>
          </form>
        </div>
      </div>
    </section>


    ${legacyAnchor("benefits", anchors.benefits)}
    <section class="section section-benefits" id="${e(anchors.benefits)}" aria-labelledby="benefits-title">
      <div class="container">
        <div class="section-head">
          <h2 id="benefits-title">${e(h.benefits.title)}</h2>
          <p class="section-lead">${inline(h.benefits.lead)}</p>
        </div>
        <ul class="benefit-grid" tabindex="0" aria-label="${e(h.benefits.title)}">
          ${h.benefits.items
            .map(
              (b) => `<li class="benefit-card">
            <span class="benefit-icon">${icons[b.icon] || icons.check}</span>
            <h3>${e(b.title)}</h3>
            <p>${inline(b.text)}</p>
          </li>`,
            )
            .join("")}
        </ul>
      </div>
    </section>


    ${legacyAnchor("how-it-works", anchors.process)}
    <section class="section section-process" id="${e(anchors.process)}" aria-labelledby="process-title">
      <div class="container">
        <div class="section-head">
          <h2 id="process-title">${e(h.process.title)}</h2>
          <p class="section-lead">${inline(h.process.lead)}</p>
        </div>
        <ol class="process">
          ${h.process.steps
            .map(
              (s, i) => `<li class="process-step reveal" style="--delay:${i * 80}ms">
            <span class="process-index" aria-hidden="true">${i + 1}</span>
            <span class="process-icon" aria-hidden="true">${icons[s.icon] || icons.check}</span>
            <h3>${e(s.title)}</h3>
            <p>${inline(s.text)}</p>
          </li>`,
            )
            .join("")}
        </ol>
      </div>
    </section>



    ${legacyAnchor("pricing", anchors.pricing)}
    <section class="section section-pricing" id="${e(anchors.pricing)}" aria-labelledby="pricing-title">
      <div class="container">
        <div class="section-head">
          <h2 id="pricing-title">${e(h.pricing.title)}</h2>
          <p class="section-lead">${inline(h.pricing.lead)}</p>
        </div>
        <div class="pricing-grid">
          ${h.pricing.plans
            .map(
              (p, i) => `<article class="pricing-card reveal${p.highlight ? " pricing-card--highlight" : ""}" style="--delay:${i * 70}ms" aria-labelledby="plan-${i}">
            <p class="pricing-status pricing-status--${e(p.statusKind)}">${e(p.status)}</p>
            <h3 id="plan-${i}">${e(p.name)}</h3>
            <p class="pricing-price">${e(p.price)}</p>
            <p class="pricing-text">${inline(p.text)}</p>
            <ul class="pricing-features">${p.features.map((f) => `<li>${icons.check}<span>${inline(f)}</span></li>`).join("")}</ul>
            ${p.ctaHref ? `<a class="button ${p.highlight ? "button-primary" : "button-secondary"}" href="${e(p.ctaHref)}">${e(p.cta)}</a>` : `<p class="pricing-cta-note">${e(p.cta)}</p>`}
          </article>`,
            )
            .join("")}
        </div>
        ${h.pricing.note ? `<p class="pricing-note">${inline(h.pricing.note)}</p>` : ""}
      </div>
    </section>


    <section class="section section-faq" id="faq" aria-labelledby="faq-title">
      <div class="container container-narrow">
        <div class="section-head">
          <h2 id="faq-title">${e(h.faq.title)}</h2>
          <p class="section-lead">${inline(h.faq.lead)}</p>
        </div>
        ${faqList(h.faq.items, "faq")}
        <h3 class="faq-sub">${e(h.faq.technical.title)}</h3>
        ${faqList(h.faq.technical.items, "faq-tech")}
      </div>
    </section>


    <section class="section section-cta" aria-labelledby="cta-title">
      <div class="container">
        <div class="cta-card reveal">
          <h2 id="cta-title">${e(h.cta.title)}</h2>
          <p>${inline(h.cta.text)}</p>
          <div class="cta-actions">
            <a class="button button-light button-lg" href="#check">${e(h.cta.button)}</a>
            <a class="button button-outline-light button-lg" href="${e(lang.paths.guides)}">${e(h.cta.secondary)}</a>
          </div>
          <p class="cta-beta">${inline(h.cta.betaNote)}</p>
        </div>
      </div>
    </section>
`;
}

export { jsonLd };
