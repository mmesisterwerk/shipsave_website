import { e } from "./html.mjs";

// One language-neutral 404 page: Workers static assets serve /404.html for
// every unknown path, so it shows every configured language.
export function renderNotFound({ siteConfig, langs, assetVersions }) {
  const first = langs[0];
  const blocksHtml = langs
    .map(
      (l) => `<section class="nf-block" lang="${e(l.code)}" aria-labelledby="nf-${e(l.code)}">
        <h2 id="nf-${e(l.code)}">${e(l.notFound.title)}</h2>
        <p>${e(l.notFound.text)}</p>
        <p class="nf-links">
          <a class="button button-primary" href="${e(l.paths.home)}">${e(l.notFound.home)}</a>
          <a class="button button-secondary" href="${e(l.paths.guides)}">${e(l.notFound.guides)}</a>
        </p>
      </section>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="${e(first.code)}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>404 | ${e(siteConfig.productShortName)}</title>
    <meta name="robots" content="noindex">
    <link rel="icon" href="/favicon.ico" sizes="32x32">
    <link rel="stylesheet" href="/assets/styles.css?v=${assetVersions["styles.css"]}">
  </head>
  <body class="nf-body">
    <main id="main" class="container container-narrow nf-main">
      <a class="brand" href="${e(first.paths.home)}"><img src="/assets/icons/logo-96.png" width="48" height="48" alt=""><span class="brand-name"><span>Deal</span><span class="brand-colon">Duo</span></span></a>
      <p class="nf-code" aria-hidden="true">404</p>
      ${blocksHtml}
    </main>
  </body>
</html>
`;
}
