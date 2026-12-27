#!/usr/bin/env node
// Pre-publication readiness report. Lists what still has to be configured or
// replaced before the site goes live. Exit code 1 only with --strict.
import { readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { siteConfig } from "../site.config.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const strict = process.argv.includes("--strict");
const findings = [];

function warn(area, message) {
  findings.push({ area, message });
}

async function walk(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(p, out);
    else out.push(p);
  }
  return out;
}

if (!existsSync(DIST)) {
  console.error("dist/ not found – run `npm run build` first.");
  process.exit(1);
}

if (/PLACEHOLDER/i.test(siteConfig.contactEmail)) {
  warn("Contact", "siteConfig.contactEmail is a placeholder.");
}

const placeholderPages = [];
const reviewPages = [];
for (const file of await walk(DIST)) {
  if (!file.endsWith(".html")) continue;
  const html = await readFile(file, "utf8");
  if (/\[(PLATZHALTER|PLACEHOLDER|À COMPLÉTER|SEGNAPOSTO|DO UZUPEŁNIENIA|PENDIENTE|PLAATSHOUDER)/.test(html)) {
    placeholderPages.push(path.relative(DIST, file));
  }
  if (html.includes("data-legal-review")) reviewPages.push(path.relative(DIST, file));
}
if (placeholderPages.length) {
  warn("Legal", `Placeholders remain in: ${placeholderPages.join(", ")} (complete Impressum/Datenschutz/Kontakt and have them legally reviewed).`);
}
if (reviewPages.length) {
  warn("Legal review", `Legal review warnings remain in: ${reviewPages.join(", ")}.`);
}

const wrangler = await readFile(path.join(ROOT, "wrangler.jsonc"), "utf8");
if (!/^\s*"routes"\s*:/m.test(wrangler)) {
  warn("Domain", "No custom domain routes active in wrangler.jsonc – the Worker would deploy to *.workers.dev only.");
}

console.log("DealDuo readiness report");
if (findings.length === 0) {
  console.log("✓ No open items found.");
} else {
  for (const f of findings) console.log(`⚠  [${f.area}] ${f.message}`);
  console.log(`${findings.length} open item(s).`);
  if (strict) process.exit(1);
}
