import { e, blocks } from "./html.mjs";
import { libraryNav } from "../content/library-nav.mjs";
import { planBenefits, prices, yearlyPrice } from "../content/prices.mjs";
import { comparison } from "../content/comparisons.mjs";

export function csvAttributes(r, t) {
  return r
    ? `data-header="${e([r.csvCode, t.status, r.redemptions].join(";"))}" data-redeemed="${e(r.csvUsed)}" data-available="${e(r.csvUnused)}"`
    : "";
}

const field = (name, label, value, step = 0.01, min = 0, max = 999999) =>
  `<label>${e(label)}<input name="${name}" type="number" step="${step}" value="${value}" min="${min}" max="${max}" required></label>`;
const select = (name, label, values, current) =>
  `<label>${e(label)}<select name="${name}">${Object.entries(values)
    .map(([v, s]) => `<option value="${e(v)}"${current === v ? " selected" : ""}>${e(s)}</option>`)
    .join("")}</select></label>`;
const line = (name, text) => `<div><dt>${e(text)}</dt><dd data-value="${name}">—</dd></div>`;
const button = (name, label, extra = "") =>
  `<button type="button" class="button button-primary" data-action="${name}" ${extra}>${e(label)}</button>`;

function example(lang, key) {
  const { resources: r, home: h, product: t } = lang;
  const cash = (n) =>
    new Intl.NumberFormat(lang.locale, { style: "currency", currency: h.currency }).format(n);
  const rows = {
    generator: t.prefix + " VIP → VIP-93CHJ4BF29",
    bulk: "100 × VIP → CSV · VIP-93CHJ4BF29, VIP-MT6R7G35PH, …",
    csv: [r.csvCode, t.status, r.redemptions].join(";") + " → DEMO-001;" + r.csvUsed + ";1",
    combo: h.calc.standard + " · " + cash(100) + " − 10 % + " + cash(0) + " = " + cash(90),
    products: cash(80) + " × 90 % + " + cash(24.9) + " + " + cash(0) + " = " + cash(96.9),
    shipping: "(" + cash(5) + " + " + cash(10) + ") ÷ (40 % − 10 %) = " + cash(50),
    newsletter: "500 − 20 − 30 = 450 · " + t.batch + " × 1",
  };
  return rows[key]
    ? `<p class="tool-example"><strong>${e(libraryNav(lang).example)}</strong> · ${e(rows[key])}</p>`
    : "";
}

export function renderTool(lang, key) {
  const { resources: r, home: h, fields: f, product: t, paths } = lang;
  const c = h.calc;
  const cash = (name, label, n) => field(name, label + " (" + h.currency + ")", n);
  const percent = (name, label, n) => field(name, label + " (%)", n, 0.01, 0, 100);
  const download = button("download", r.download);
  let controls = "",
    results = "",
    actions = "",
    extra = "",
    note = "";
  switch (key) {
    case "generator":
    case "bulk": {
      const bulk = key === "bulk";
      controls =
        `<label>${e(t.prefix)}<input name="prefix" value="VIP" pattern="[A-Za-z0-9]{1,10}" maxlength="10" required autocomplete="off" spellcheck="false"><small>${e(r.prefixHint)}</small></label>` +
        (bulk ? field("quantity", t.quantity, 100, 1, 1, 1000) : "") +
        button("generate", bulk ? t.generate : r.next);
      results = bulk ? line("quantity", t.quantity) : line("code", r.csvCode);
      actions = bulk
        ? `<ol class="sample-list"></ol>` + download
        : button("copy", r.copy, `data-copied="${e(r.copied)}"`);
      note = r.local;
      break;
    }
    case "csv":
      controls = select("filter", t.status, { all: t.all, used: t.used, unused: t.unused });
      results = line("quantity", t.quantity);
      actions = `<ol class="sample-list" tabindex="0" aria-label="${e(f.codeListTitle)}"></ol>` + download;
      note = t.sample;
      break;
    case "combo":
      controls =
        cash("basket", h.cart, 100) +
        select("kind", c.type, { percent: c.percent + " (%)", fixed: c.fixed + " (" + h.currency + ")" }) +
        field("discount", h.discount, 10, 0.01, 0, 100) +
        cash("standard", h.standard, 4.99) +
        cash("express", h.express || "Express", 9.99);
      results =
        line("discount", h.discount) +
        line("saved", h.saved + " · " + h.standard) +
        line("express", c.express) +
        line("standard", c.standard);
      break;
    case "products":
      controls =
        cash("eligible", r.eligible, 80) +
        cash("other", r.paid, 24.9) +
        cash("postage", r.postage, 5.99) +
        select("rule", f.freeFor, { spend: f.fromSpend, all: f.allEligible }) +
        cash("minimum", f.minimum, 80);
      results =
        line("discount", h.discount + " · 10 %") + line("postage", r.postage) + line("total", h.total);
      break;
    case "shipping":
      controls =
        cash("postage", r.postage, 5) +
        percent("margin", r.margin, 40) +
        percent("discount", h.discount, 10) +
        cash("target", r.target, 10);
      results = line("threshold", r.required);
      break;
    case "newsletter": {
      const labels = comparison(lang, f, "newsletter").rows.map((row) => row[0]);
      controls =
        field("list", t.mail + " · " + t.all, 500, 1, 0, 100000000) +
        field("duplicates", labels[1], 20, 1, 0, 100000000) +
        field("assigned", labels[2], 30, 1, 0, 100000000);
      results = line("fresh", labels[3]) + line("batches", r.batches);
      actions = `<a class="button button-primary" href="${paths.tools.bulk}">${e(t.generate)}</a>`;
      break;
    }
    case "plans": {
      const format = new Intl.NumberFormat(lang.locale, { style: "currency", currency: h.currency });
      controls =
        select("need", r.need, {
          single: r.simple,
          products: t.products,
          shipping: t.free4,
          concurrent: r.simultaneous,
          batch: t.batch,
          advanced: r.advanced,
          threshold: r.threshold,
          audience: r.audience,
          currencies: r.currencies,
          longer: r.longer,
          export: r.exportExisting,
        }) +
        `<label>${e(t.currency)}<select name="currency">${Object.entries(prices)
          .map(
            ([code, n]) =>
              `<option value="${code}" data-price="${n}" data-yearly="${yearlyPrice(n)}"${h.currency === code ? " selected" : ""}>${code}</option>`,
          )
          .join("")}</select></label>`;
      results = line("plan", "DealDuo") + line("price", t.billing) + line("yearly", t.yearly);
      note = t.saving + " " + t.priceNote;
      extra = blocks([
        {
          table: {
            head: ["DealDuo", t.features, t.billing, t.yearly],
            rows: ["Free", "Pro"].map((plan, i) => [
              plan,
              planBenefits(t, plan).join("\n"),
              format.format(i ? prices[h.currency] : 0),
              format.format(i ? yearlyPrice(prices[h.currency]) : 0),
            ]),
          },
        },
      ]);
      extra += blocks([{ h3: t.switchQ }, t.switchA, { h3: t.accessQ }, t.accessA]);
      break;
    }
    case "compare": {
      const tools = [
        ["DealDuo", paths.tools.combo, f.combo, r.comboTip],
        [
          t.native,
          "https://help.shopify.com/en/manual/discounts/discount-combinations",
          r.basic,
          r.nativeTip,
        ],
        ["OneCode", "https://apps.shopify.com/rm-combo-discounts", r.auto, r.autoTip],
        ["Bulk Discount Code Bot", "https://apps.shopify.com/bulk-discount-generator", r.listOnly, r.listTip],
      ];
      controls = select("choice", r.need, Object.fromEntries(tools.map((row, i) => [i, row[2]])));
      results = line("match", r.match);
      extra = blocks([
        {
          table: {
            head: ["Shopify", r.need, r.details],
            rows: tools.map(([name, href, need, tip]) => [`[${name}](${href})`, need, tip]),
          },
        },
      ]);
      break;
    }
    default:
      throw Error(key);
  }
  return `<noscript><p>${e(c.noscript)}</p></noscript>
 <section class="workbench" aria-label="${e(r.use)}" data-tool="${key}" data-locale="${lang.locale}" data-currency="${h.currency}" data-invalid="${e(r.blank)}" data-impossible="${e(r.impossible)}" ${csvAttributes(r, t)}>
 <div class="tool-fields">${controls}</div>
 <div class="tool-result"><div aria-live="polite" aria-atomic="true"><p class="tool-error" hidden></p><dl>${results}</dl></div>${actions}</div>
 </section>
 ${note ? `<p class="tool-notice">${e(note)}</p>` : ""}
 ${example(lang, key)}
 ${extra ? `<div class="guide-body tool-comparison">${extra}</div>` : ""}`;
}
