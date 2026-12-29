import { illustration } from "./illustration.mjs";
import { libraryNav } from "../content/library-nav.mjs";
import { e } from "./html.mjs";
import { icons } from "./icons.mjs";

export function install({ lang, siteConfig }, classes = "button-primary") {
  const { product: t, paths } = lang;
  const live = siteConfig.appStoreUrl;
  return `<a class="button ${classes}" data-install href="${e(live || paths.home + "#installation")}"${live ? "" : ' aria-haspopup="dialog"'}>${e(live ? t.install : t.previewInstall)}${icons.arrow}</a>`;
}

export function prepare(lang, product, guides, config) {
  const t = product;
  const { home: h, ui, paths } = lang;
  const live = !!config.appStoreUrl;
  const demo = t.demo;
  const faq = [
    ...(live ? [] : [{ q: h.faq.items[0].q, a: t.launch }]),
    { q: t.freeQ, a: t.freeA },
    { q: t.switchQ, a: t.switchA },
    { q: t.accessQ, a: t.accessA },
    { q: t.seriesQ, a: t.seriesA },
    h.faq.items[1],
    ...h.faq.technical.items.slice(0, 2),
  ];
  return {
    ...lang,
    product,
    guides: [...lang.guides, ...guides],
    appDescription: t.lead,
    paths: { ...paths, help: paths.home + t.helpPath + "/", updates: paths.home + t.newsPath + "/" },
    ui: {
      ...ui,
      ctaCheck: demo,
      nav: [
        { label: t.navDemo || "Demo", href: paths.home + "#check" },
        { label: t.features, href: paths.home + "#" + ui.anchors.benefits },
        ui.nav[2],
        ui.nav.at(-1),
      ],
    },
    home: {
      ...h,
      meta: { ...h.meta, description: lang.appTitle + ". " + t.lead },
      faq: { ...h.faq, items: faq },
      features: [t.offers, t.products, t.targets, t.rates, t.deadlines, t.tracking],
    },
  };
}

export function resourcePage(lang, key) {
  const { product: t, ui, paths, guides } = lang;
  const help = key === "help";
  const title = help ? t.support : t.updates;
  const description = help ? t.helpLead : t.newsLead;
  const link = (k) => {
    const g = guides.find((g) => g.key === k);
    return `<a href="${paths.guides + g.slug}/">${e(g.title)}</a>`;
  };
  const nav=libraryNav(lang);
  const items = help
    ? [
        [t.first, ["code", "products", "customers", "schedule"]],
        [t.batch, ["bulk", "csv", "newsletter", "creator"]],
        [lang.home.preview, ["debug", "stack", "help", "express"]],
      ]
    : [];
  const body = `<section class="page-hero"><div class="container container-narrow"><a href="${paths.home}">DealDuo</a>
    <h1>${e(title)}</h1><p class="lead">${e(description)}</p></div></section>
    <section class="section"><div class="container container-narrow resource-list">
    ${
      help
        ? items
            .map(
              ([name, keys]) =>
                `<h2>${e(name)}</h2><div class="quick-answers">${keys.map(k=>{
              const g=guides.find(g=>g.key===k);
              return `<details><summary><img src="${g.image.src}" ${illustration(g,"(max-width:600px) 66px, 88px")} width="88" height="46" alt="" loading="lazy">${e(g.title)}</summary><div>
              <p>${e(g.intro||g.teaser)}</p><a href="${paths.guides+g.slug}/">${e(nav.read)} →</a></div></details>`
            }).join("")}</div>`,
            )
            .join("")
        : `<time datetime="2026-12-28">${ui.formatDate("2026-12-28")}</time><h2>${e(t.series)}</h2><p>${e(t.filters)}</p>
      <img src="/assets/app/${lang.code}-series.webp" width="1200" height="835" alt="${e(t.series)}"><p>${link("bulk")}</p>`
    }
    ${help?`<p><a href="${paths.guides}">${e(ui.allGuidesLabel)} →</a></p>`:""}<p><a class="button button-primary" href="${paths.home}#check">${e(t.demo)}</a> <a class="button button-ghost" href="${paths.contact}">${e(ui.contactLabel)}</a></p>
    </div></section>`;
  return { title, description, body };
}
