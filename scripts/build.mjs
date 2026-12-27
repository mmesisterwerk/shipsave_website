#!/usr/bin/env node
// Static site generator for the DealDuo website.
// Zero dependencies: renders src/site/content/<lang>/index.mjs through the
// templates in src/site/templates and writes the result to ./dist.

import { mkdir, rm, cp, writeFile, readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { siteConfig } from "../site.config.mjs";
import { renderLayout } from "../src/site/templates/layout.mjs";
import { renderHome } from "../src/site/templates/home.mjs";
import { renderGuide, renderGuideIndex } from "../src/site/templates/guide.mjs";
import { renderLegal } from "../src/site/templates/legal.mjs";
import { renderNotFound } from "../src/site/templates/not-found.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const PUBLIC = path.join(ROOT, "public");
const CONTENT_DIR = path.join(ROOT, "src", "site", "content");
const ASSET_SRC = path.join(ROOT, "src", "site", "assets");

const isProduction = process.argv.includes("--production");

async function loadLanguages() {
  const langs = [];
  for (const code of siteConfig.languages) {
    const file = path.join(CONTENT_DIR, code, "index.mjs");
    if (!existsSync(file)) throw new Error(`Missing content for language "${code}": ${file}`);
    const mod = await import(pathToFileURL(file).href);
    const content = mod.default;
    if (content.code !== code) throw new Error(`Language file ${file} declares code "${content.code}"`);
    langs.push(content);
  }
  return langs;
}

function absolute(p) {
  return new URL(p, siteConfig.origin).toString();
}

// Builds the hreflang map for one logical page across all languages.
function alternatesFor(langs, resolvePath) {
  const list = [];
  for (const lang of langs) {
    const p = resolvePath(lang);
    if (p) list.push({ hreflang: lang.hreflang, href: absolute(p) });
  }
  const def = langs.find((l) => l.code === siteConfig.languages[0]);
  const defPath = def ? resolvePath(def) : null;
  if (defPath) list.push({ hreflang: "x-default", href: absolute(defPath) });
  return list;
}

async function writePage(urlPath, html) {
  const rel = urlPath.endsWith("/") ? `${urlPath}index.html` : urlPath;
  const file = path.join(DIST, rel);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html, "utf8");
  return rel;
}

async function hashAssets() {
  // Content hashes for cache-busting query strings (files keep stable names).
  const { createHash } = await import("node:crypto");
  const versions = {};
  for (const name of await readdir(ASSET_SRC)) {
    const buf = await readFile(path.join(ASSET_SRC, name));
    versions[name] = createHash("sha256").update(buf).digest("hex").slice(0, 10);
  }
  return versions;
}

async function main() {
  const started = Date.now();
  if (isProduction && !siteConfig.origin.startsWith("https://")) throw new Error("HTTPS required");
  await rm(DIST, { recursive: true, force: true });
  await mkdir(DIST, { recursive: true });
  await cp(PUBLIC, DIST, { recursive: true });
  await mkdir(path.join(DIST, "assets"), { recursive: true });
  await cp(ASSET_SRC, path.join(DIST, "assets"), { recursive: true });

  const langs = await loadLanguages();
  const assetVersions = await hashAssets();
  const shared = { siteConfig, langs, assetVersions, absolute };
  const sitemap = [];
  const written = [];

  const guideKeys = [...new Set(langs.flatMap((l) => l.guides.map((g) => g.key)))];
  for (const lang of langs) {
    const keys = new Set(lang.guides.map((g) => g.key));
    for (const k of guideKeys) {
      if (!keys.has(k)) throw new Error(`Language "${lang.code}" is missing guide "${k}"`);
    }
  }

  for (const lang of langs) {
    const ctx = { ...shared, lang };

    // Home
    {
      const alternates = alternatesFor(langs, (l) => l.paths.home);
      const html = renderLayout({
        ...ctx,
        page: {
          ...lang.home.meta,
          path: lang.paths.home,
          type: "website",
          alternates,
          includeCheck: true,
          faq: [...lang.home.faq.items, ...lang.home.faq.technical.items].map((f) => ({
            q: f.q,
            a: Array.isArray(f.a) ? f.a.filter((x) => typeof x === "string").join(" ") : f.a,
          })),
        },
        body: renderHome(ctx),
      });
      written.push(await writePage(lang.paths.home, html));
      sitemap.push({ loc: lang.paths.home, alternates, priority: "1.0", changefreq: "weekly" });
    }

    // Guide index
    {
      const alternates = alternatesFor(langs, (l) => l.paths.guides);
      const html = renderLayout({
        ...ctx,
        page: {
          ...lang.guideIndex.meta,
          path: lang.paths.guides,
          type: "website",
          alternates,
          breadcrumbs: [
            { name: lang.ui.homeLinkLabel, path: lang.paths.home },
            { name: lang.ui.guidesLabel, path: lang.paths.guides },
          ],
        },
        body: renderGuideIndex(ctx),
      });
      written.push(await writePage(lang.paths.guides, html));
      sitemap.push({ loc: lang.paths.guides, alternates, priority: "0.8", changefreq: "monthly" });
    }

    // Guides
    for (const guide of lang.guides) {
      const guidePath = `${lang.paths.guides}${guide.slug}/`;
      const alternates = alternatesFor(langs, (l) => {
        const g = l.guides.find((x) => x.key === guide.key);
        return g ? `${l.paths.guides}${g.slug}/` : null;
      });
      const html = renderLayout({
        ...ctx,
        page: {
          title: guide.metaTitle,
          description: guide.description,
          path: guidePath,
          type: "article",
          alternates,
          datePublished: guide.datePublished,
          dateModified: guide.dateModified || guide.datePublished,
          ogImage: guide.image?.src || "/assets/og-image.png",
          breadcrumbs: [
            { name: lang.ui.homeLinkLabel, path: lang.paths.home },
            { name: lang.ui.guidesLabel, path: lang.paths.guides },
            { name: guide.title, path: guidePath },
          ],
        },
        body: renderGuide({ ...ctx, guide, guidePath }),
      });
      written.push(await writePage(guidePath, html));
      sitemap.push({ loc: guidePath, alternates, priority: "0.8", changefreq: "monthly", lastmod: guide.dateModified || guide.datePublished });
    }

    // Legal pages
    for (const key of ["imprint", "privacy", "contact"]) {
      const page = lang.legal[key];
      const p = lang.paths[key];
      const alternates = alternatesFor(langs, (l) => l.paths[key]);
      const html = renderLayout({
        ...ctx,
        page: { ...page.meta, path: p, type: "website", alternates, noindex: page.noindex === true },
        body: renderLegal({ ...ctx, page }),
      });
      written.push(await writePage(p, html));
      if (!page.noindex) sitemap.push({ loc: p, alternates, priority: "0.3", changefreq: "yearly" });
    }
  }

  // Single multilingual 404 page served by Workers assets (not_found_handling).
  {
    const html = renderNotFound(shared);
    written.push(await writePage("/404.html", html));
  }

  // sitemap.xml with hreflang annotations
  {
    const xmlEscape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
    const urls = sitemap
      .map((u) => {
        const links = u.alternates
          .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${xmlEscape(a.href)}"/>`)
          .join("\n");
        const lastmod = u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : "";
        return `  <url>\n    <loc>${xmlEscape(absolute(u.loc))}</loc>${lastmod}\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n${links}\n  </url>`;
      })
      .join("\n");
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
    await writeFile(path.join(DIST, "sitemap.xml"), xml, "utf8");
  }

  // robots.txt
  await writeFile(
    path.join(DIST, "robots.txt"),
    `User-agent: *\nAllow: /\n\n\nSitemap: ${absolute("/sitemap.xml")}\n`,
    "utf8",
  );

  // Machine-readable build manifest (used by tests and check-site script).
  await writeFile(
    path.join(DIST, "build-manifest.json"),
    JSON.stringify(
      {
        builtAt: new Date().toISOString(),
        origin: siteConfig.origin,
        languages: langs.map((l) => l.code),
        pages: written,
        sitemapEntries: sitemap.map((u) => u.loc),
      },
      null,
      2,
    ),
    "utf8",
  );

  console.log(`✓ Built ${written.length} pages for ${langs.map((l) => l.code).join(", ")} in ${Date.now() - started} ms → dist/`);
}

main().catch((err) => {
  console.error(`✗ Build failed: ${err.message}`);
  process.exit(1);
});
