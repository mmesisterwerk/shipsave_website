// Isolated Chrome session. Serve only this build, with no Shopify or external traffic.
import assert from "node:assert/strict";
import { resolve, sep } from "node:path";
import { chromium } from "playwright-core";
import { siteConfig } from "../site.config.mjs";
import { prices } from "../src/site/content/prices.mjs";
import { withResources } from "../src/site/templates/resources.mjs";

const browser = await chromium.launch({ channel: "chrome", headless: true });
const base = "https://website.invalid";
const root = resolve("dist");
const errors = [];
const plans = {
  single: "Free", products: "Free", shipping: "Free", export: "Free",
  concurrent: "Pro", batch: "Pro", advanced: "Pro", threshold: "Pro",
  audience: "Pro", currencies: "Pro", longer: "Pro",
};
try {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    const file = resolve(root, "." + url.pathname.replace(/\/$/, "/index.html"));
    if (url.origin !== base || !file.startsWith(root + sep)) return route.abort();
    return route.fulfill({ path: file });
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(5000);
  for (const lang of siteConfig.languages) {
    const { default: content } = await import("../src/site/content/" + lang + "/index.mjs");
    const { default: resources } = await import("../src/site/content/" + lang + "/resources.mjs");
    const { paths, locale } = withResources(content, resources);
    for (const path of [paths.home, paths.tools.plans]) {
      await page.goto(base + path);
      for (const width of [320, 640, 760, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        if (path === paths.home) {
          await page.evaluate(async () => {
            await document.fonts.ready;
            await Promise.all(document.querySelector(".pricing-grid").getAnimations({ subtree: true }).map(a => a.finished));
          });
          const [monthly, annual] = await page.locator(".pricing-card--highlight .pricing-price").evaluateAll(
            els => els.map(el => {
              const { x, y } = el.getBoundingClientRect();
              return { x, y, size: parseFloat(getComputedStyle(el).fontSize) };
            })
          );
          assert.ok(annual.size < monthly.size);
          assert.ok(annual.x > monthly.x && Math.abs(annual.y - monthly.y) < 6, path + width + JSON.stringify([monthly, annual]));
        }
        const overflow = await page.evaluate(() => {
          const issues = [...document.querySelectorAll(".pricing-card, .pricing-price, .switch button, .tool-result dd")]
            .filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.className || el.tagName);
          if (document.documentElement.scrollWidth > innerWidth + 1) issues.push("page");
          return issues;
        });
        assert.deepEqual(overflow, [], path + " at " + width + "px: " + overflow);
      }
      const home = path === paths.home;
      if (!home) {
        for (const [need, plan] of Object.entries(plans)) {
          await page.selectOption("[name=need]", need);
          assert.equal(await page.textContent("[data-value=plan]"), plan);
          assert.equal(await page.textContent("tr.chosen th"), plan);
        }
      }
      for (const [currency, price] of Object.entries(prices)) {
        await page.selectOption(home ? "#currency" : "[name=currency]", currency);
        const values = await page.locator(home ? "[data-plan]" : ".tool-comparison tbody td:nth-child(3) span").allTextContents();
        const fmt = new Intl.NumberFormat(locale, { style: "currency", currency });
        assert.deepEqual(values, [fmt.format(0), fmt.format(price)], path + currency);
        const year = fmt.format(price * 10);
        if (home) {
          assert.equal(await page.textContent("[data-yearly-price]"), year);
          const tops = await page.locator(".pricing-features li .icon").evaluateAll(
            icons => icons.map(icon => icon.getBoundingClientRect().top)
          );
          assert.equal(tops.length, 10);
          assert.deepEqual(tops.slice(0, 5), tops.slice(5), path + currency);
        }
        else {
          assert.equal(await page.textContent("[data-value=price]"), values[1]);
          assert.equal(await page.textContent("[data-value=yearly]"), year);
          assert.deepEqual(await page.locator(".tool-comparison tbody td:last-child span").allTextContents(), [fmt.format(0),year]);
        }
      }
    }
    console.log(lang, "11 plan choices, 26 currencies on both pages, 4 widths passed");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
