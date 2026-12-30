import { merchantLinks } from "./merchant.mjs";
import { libraryNav } from "../content/library-nav.mjs";
import { e, jsonLd } from "./html.mjs";
import { install } from "./launch.mjs";
import {prices, yearlyPrice} from "../content/prices.mjs";
import { icons } from "./icons.mjs";

function languageSwitcher({ lang, langs, page }) {
  const items = langs
    .map((l) => {
      const alt = page.alternates?.find((a) => a.hreflang === l.hreflang);
      const href = alt ? new URL(alt.href).pathname : l.paths.home;
      const current = l.code === lang.code;
      return `<li><a href="${e(href)}" lang="${e(l.code)}" hreflang="${e(l.hreflang)}"${current ? ' aria-current="true"' : ""}>${e(l.nativeName)}</a></li>`;
    })
    .join("");
  return `<nav class="lang-switch" aria-label="${e(lang.ui.languageSwitcherLabel)}"><details class="nav-dropdown lang-dropdown"><summary aria-label="${e(lang.code.toUpperCase())} · ${e(lang.ui.languageSwitcherLabel)}">${e(lang.code.toUpperCase())}</summary><ul>${items}</ul></details></nav>`;
}

export function renderLayout({ siteConfig, lang, langs, page, body, assetVersions, absolute }) {
  const ui = lang.ui;
  const resources = lang.resources ? ["hub", "tests", "about"].map(key =>
    `<li><a href="${e(lang.paths[key])}">${e(lang.resources[key])}</a></li>`) : [];
  const displayName = lang.displayName || siteConfig.productName;
  const canonical = absolute(page.path);
  const title = page.title.includes(siteConfig.productShortName)
    ? page.title
    : `${page.title} | ${siteConfig.productShortName}`;
  const ogImage = absolute(page.ogImage || "/assets/og-image.png");
  const hreflangs = (page.alternates || [])
    .map((a) => `<link rel="alternate" hreflang="${e(a.hreflang)}" href="${e(a.href)}">`)
    .join("\n    ");

  const organization = {
    "@type": "Organization",
    "@id": `${siteConfig.origin}/#organization`,
    name: siteConfig.providerName,
    url: siteConfig.origin,
    logo: { "@type": "ImageObject", url: absolute("/assets/icons/icon-256.png"), width: 256, height: 256 },
  };
  const website = {
    "@type": "WebSite",
    "@id": `${siteConfig.origin}/#website`,
    url: siteConfig.origin,
    name: siteConfig.productName,
    publisher: { "@id": organization["@id"] },
    inLanguage: langs.map((l) => l.locale),
  };
  const app = {
    "@type": "SoftwareApplication", "@id": absolute("/#dealduo"),
    name: siteConfig.productName, url: absolute(lang.paths.home),
    applicationCategory: "BusinessApplication", applicationSubCategory: "Shopify",
    softwareRequirements: "Shopify", operatingSystem: "Web",
    creativeWorkStatus: siteConfig.appStoreUrl ? "Published" : "In development", description: lang.appDescription,
    publisher: {"@id": organization["@id"]}, image: absolute("/assets/icons/icon-256.png"),
  };
  const collection = page.path === lang.paths.guides;
  const webPage = {
    "@type": page.key === "about" ? "AboutPage" : collection || page.key === "hub" ? "CollectionPage" : page.path === lang.paths.contact ? "ContactPage" : "WebPage",
    "@id": canonical + "#page", url: canonical, name: title, description: page.description,
    inLanguage: lang.locale, isPartOf: {"@id": website["@id"]},
    publisher: {"@id": organization["@id"]},
  };
  const graph = [organization, website, webPage];
  const author = { "@id": absolute("/#developer") };
  if (page.guide || page.key === "about" || page.key === "tests") {
    graph.push({ ...author, "@type":"Person", name:siteConfig.providerOwner,
      url:absolute(lang.paths.about), worksFor:{"@id":organization["@id"]} });
    if (page.key === "about") webPage.mainEntity=author;
    else webPage.author=author;
  }
  if(page.dateModified) webPage.dateModified=page.dateModified;
  if (page.includeCheck || page.guide) graph.push(app);
  if (page.includeCheck) {
    app.featureList = lang.home.features;
    if(siteConfig.appStoreUrl){
      app.installUrl=siteConfig.appStoreUrl;
      app.offers=[0,prices[lang.home.currency],yearlyPrice(prices[lang.home.currency])].map((price,i)=>({
        "@type":"Offer",name:i?"Pro":"Free",price,priceCurrency:lang.home.currency,url:siteConfig.appStoreUrl,
        ...(i ? {priceSpecification:{"@type":"UnitPriceSpecification",price,priceCurrency:lang.home.currency,billingDuration:i===2?"P1Y":"P30D"}} : {})
      }));
    }
    app.mainEntityOfPage = {"@id": webPage["@id"]};
    webPage.mainEntity = {"@id": app["@id"]};
    webPage.hasPart = {"@type":"WebPageElement", "@id": canonical+"#check", name:lang.product.demoTitle, description:lang.product.sample};
  }
  if(page.key==="hub") webPage.mainEntity={
    "@type":"ItemList",itemListElement:Object.entries(lang.paths.tools).map(([key,path],index)=>({
      "@type":"ListItem",position:index+1,name:lang.resources.pages[key].title,url:absolute(path)
    }))
  };
  if(page.key==="tests") webPage.hasPart=Object.entries(lang.resources.reportTitles).map(([key,name])=>({
    "@type":"WebPageElement","@id":canonical+"#"+key,name,description:lang.resources.findings[key]
  }));
  if (collection) webPage.mainEntity = {
    "@type":"ItemList", itemListElement: libraryNav(lang).ordered.map((g,i) => ({
      "@type":"ListItem", position:i+1, name:g.title, url:absolute(lang.paths.guides+g.slug+"/"),
    })),
  };
  if (page.type === "article") {
    webPage.mainEntity = {"@id": canonical+"#article"};
    graph.push({
      "@type": "Article",
      isPartOf: {"@id": absolute(lang.paths.guides)+"#page"},
      mentions: {"@id": app["@id"]},
      articleSection: page.guide.kicker,
      abstract: page.guide.intro,
      citation: page.guide.sources.map(s=>s.href),
      "@id": `${canonical}#article`,
      headline: page.guide.title,
      wordCount:page.guide.wordCount,
      description: page.description,
      inLanguage: lang.locale,
      url: canonical,
      mainEntityOfPage: {"@id":webPage["@id"]},
      datePublished: page.datePublished,
      dateModified: page.dateModified,
      image: {"@type":"ImageObject",url:ogImage,width:1200,height:630,caption:page.guide.image.alt},
      author,
      publisher: { "@id": organization["@id"] },
    });
  }
  if (page.breadcrumbs?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: page.breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: absolute(b.path),
      })),
    });
  }
  if (page.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": canonical + "#faq", url: canonical + "#faq",
      name: lang.home.faq.title, inLanguage: lang.locale,
      isPartOf: {"@id": webPage["@id"]}, about: {"@id": app["@id"]},
      mainEntity: page.faq.map((f) => ({
        "@type": "Question",
        "@id": canonical + "#" + f.id,
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.aPlain || f.a },
      })),
    });
  }

  const nav = (page.nav || lang.ui.nav)
    .map((n) => n.href === lang.paths.guides
      ? `<li><details class="nav-dropdown guides-dropdown"><summary>${e(n.label)}</summary><ul><li><a href="${e(lang.paths.guides)}">${e(ui.allGuidesLabel)}</a></li>${resources.slice(0,2).join("")}${libraryNav(lang).topics.map(t=>`<li><a href="${e(lang.paths.guides+"#"+t.id)}">${e(t.name)}</a></li>`).join("")}<li><a href="${e(lang.paths.help)}">${e(lang.product.support)}</a></li></ul></details></li>`
      : `<li><a href="${e(n.href)}">${e(n.label)}</a></li>`)
    .join("");

  const t = lang.product;

  return `<!DOCTYPE html>
<html lang="${e(lang.locale)}" dir="ltr">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${e(title)}</title>
    <meta name="description" content="${e(page.description)}">
    ${page.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
    <link rel="canonical" href="${e(canonical)}">
    ${hreflangs}
    <meta property="og:type" content="${page.type === "article" ? "article" : "website"}">
    <meta property="og:site_name" content="${e(displayName)}">
    <meta property="og:title" content="${e(title)}">
    <meta property="og:description" content="${e(page.description)}">
    <meta property="og:url" content="${e(canonical)}">
    <meta property="og:image" content="${e(ogImage)}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="${page.guide ? 630 : 1200}">
    <meta property="og:image:alt" content="${e(page.guide?.image.alt || displayName)}">
    <meta property="og:locale" content="${e(lang.locale.replace("-", "_"))}">
    ${langs
      .filter((l) => l.code !== lang.code)
      .map((l) => `<meta property="og:locale:alternate" content="${e(l.locale.replace("-", "_"))}">`)
      .join("\n    ")}
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${e(title)}">
    <meta name="twitter:description" content="${e(page.description)}">
    <meta name="twitter:image" content="${e(ogImage)}">
    <meta name="twitter:image:alt" content="${e(page.guide?.image.alt || displayName)}">
    ${page.guide ? `<meta name="author" content="${e(siteConfig.providerOwner)}">
    <meta property="article:published_time" content="${e(page.datePublished)}">
    <meta property="article:modified_time" content="${e(page.dateModified)}">` : ""}
    <meta name="theme-color" content="#1d9cc4">
    <meta name="color-scheme" content="light">
    <link rel="icon" href="/favicon.ico" sizes="32x32">
    <link rel="icon" href="/assets/icons/favicon-32.png" type="image/png" sizes="32x32">
    <link rel="icon" href="/assets/icons/icon-192.png" type="image/png" sizes="192x192">
    <link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">
    <link rel="manifest" href="/site.webmanifest">
    <link rel="stylesheet" href="/assets/styles.css?v=${assetVersions["styles.css"]}">
    <script>document.documentElement.classList.add("js");</script>
    ${jsonLd({ "@context": "https://schema.org", "@graph": graph })}
  </head>
  <body data-lang="${e(lang.code)}">
    <a class="skip-link" href="#main">${e(ui.skipToContent)}</a>
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="${e(lang.paths.home)}" aria-label="${e(siteConfig.productShortName)}: ${e(ui.homeLinkLabel)}">
          <img src="/assets/icons/logo-96.png" srcset="/assets/icons/logo-96.png 1x, /assets/icons/icon-192.png 2x" width="40" height="40" alt="" decoding="async">
          <span class="brand-name"><span>Deal</span><span class="brand-colon">Duo</span></span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" hidden>
          <span class="nav-toggle-bars" aria-hidden="true"></span>
          <span class="visually-hidden">${e(ui.menuLabel)}</span>
        </button>
        <div class="header-nav" id="site-nav">
          <nav class="site-nav" aria-label="${e(ui.mainNavLabel)}"><ul>${nav}</ul></nav>
          ${install({lang,siteConfig},"button-primary header-cta")}
          ${languageSwitcher({ lang, langs, page })}
        </div>
      </div>
    </header>
    <main id="main" tabindex="-1">
${body}
    </main>
    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <img src="/assets/icons/logo-96.png" width="48" height="48" alt="" loading="lazy" decoding="async">
          <div>
            <p class="footer-product">${e(displayName)}</p>
            <p class="footer-tagline">${e(ui.footerTagline)}</p>
            <p class="footer-status">${e(siteConfig.appStoreUrl?t.live:ui.footerStatus)}</p>
          </div>
        </div>
        <nav class="footer-nav" aria-label="${e(ui.footerNavLabel)}">
          <ul>
            <li><a href="${e(lang.paths.home)}#check">${e(ui.ctaCheck)}</a></li>
            <li><a href="${e(lang.paths.guides)}">${e(ui.guidesLabel)}</a></li>
            ${resources.join("")}
            <li><a href="${lang.paths.help}">${e(t.support)}</a></li>
            <li><a href="${lang.paths.updates}">${e(t.updates)}</a></li>
            <li><a href="${e(lang.paths.contact)}">${e(ui.contactLabel)}</a></li>
            <li><a href="${e(lang.paths.imprint)}">${e(ui.imprintLabel)}</a></li>
            <li><a href="${e(lang.paths.privacy)}">${e(ui.privacyLabel)}</a></li>
            ${merchantLinks(lang.code,true)}
          </ul>
        </nav>
      </div>
      <div class="container footer-legal">
        <p>© ${new Date().getFullYear()} ${e(siteConfig.providerName)} · ${e(displayName)}. ${e(ui.footerDisclaimer)}</p>
      </div>
    </footer>
    <div class="mobile-sticky-cta">${install({lang,siteConfig})}</div>
    ${siteConfig.appStoreUrl?"":`<dialog id="install-dialog" aria-labelledby="install-title">
      <form method="dialog"><button class="dismiss" aria-label="${e(t.close)}">×</button></form>
      <img src="/assets/icons/logo-96.png" width="50" height="50" alt="">
      <h2 id="install-title">${e(t.previewInstall)}</h2><p>${e(t.launch)}</p>
      <a data-try class="button button-primary" href="${lang.paths.home}#check">${e(t.demo)}</a>
    </dialog>`}
    <script src="/assets/main.js?v=${assetVersions["main.js"]}" defer></script>
    ${page.includeCheck || ["bulk","csv"].includes(page.tool) ? `<script src="/assets/export.js?v=${assetVersions["export.js"]}" defer></script>` : ""}
    ${page.guide?.calculator ? `<script src="/assets/redemption.js?v=${assetVersions["redemption.js"]}" defer></script>` : ""}
    ${page.tool ? `<script src="/assets/tools.js?v=${assetVersions["tools.js"]}" defer></script>` : ""}
    ${collection || page.guide || page.key === "tests"?`<script src="/assets/library.js?v=${assetVersions["library.js"]}" defer></script>`:""}
    ${page.includeCheck ? `<script src="/assets/check.js?v=${assetVersions["check.js"]}" defer></script>` : ""}
  </body>
</html>
`;
}

export { icons };
