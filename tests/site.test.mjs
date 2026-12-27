import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import worker from "../src/worker/index.js";
import { siteConfig } from "../site.config.mjs";

const read = path => readFileSync("dist" + path, "utf8");
const manifest = JSON.parse(read("/build-manifest.json"));
const pages = new Map(manifest.pages.map(p => [p.replace(/index\.html$/, ""), read(p)]));
const {origin} = siteConfig;

test("Worker selects a language and preserves campaign query strings", async () => {
  for (const [header,lang] of [["fr,en;q=.8,de;q=.9","de"],["en-US","en"],["it","en"]]) {
    const response = await worker.fetch(new Request(origin+"/?utm_source=mail", {headers:{"Accept-Language":header}}));
    assert.equal(response.status,302);
    assert.equal(response.headers.get("location"),origin+"/"+lang+"/?utm_source=mail");
    assert.equal(response.headers.get("vary"),"Accept-Language");
  }
});

test("Routes, assets and sitemap match this build", () => {
  const config = JSON.parse(readFileSync("wrangler.jsonc","utf8"));
  assert.equal(config.routes[0].pattern,new URL(origin).hostname);
  assert.deepEqual(manifest.languages,["en","de"]);
  assert.ok(read("/robots.txt").includes(origin+"/sitemap.xml"));
  assert.equal(pages.size,15);
  assert.ok(!existsSync("dist/brand"));
  assert.deepEqual(readFileSync("dist/favicon.ico"),readFileSync("brand/ship-save-favicon.ico"));
  for (const [path,html] of pages) {
    assert.equal(read("/sitemap.xml").includes("<loc>"+origin+path+"</loc>"),!html.includes('content="noindex'));
  }
});

for (const [path,html] of pages) test(path+" metadata, language pairs and links", () => {
  assert.doesNotMatch(html,/PageSpeed|Turnstile|Ship&Save|undefined|\[object Object\]/i);
  if (path !== "/404.html") {
    assert.equal(html.match(/<h1[ >]/g)?.length,1);
    assert.ok(html.includes('rel="canonical" href="'+origin+path+'"'));
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.ok(graph["@graph"].some(item=>item["@type"]==="WebSite"));
    const pairs = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
    assert.deepEqual(pairs.map(m=>m[1]),["en","de","x-default"]);
    for (const [,lang,url] of pairs) {
      assert.ok(url.startsWith(origin+"/"+(lang==="x-default"?"en":lang)+"/"));
      assert.ok(pages.get(new URL(url).pathname).includes('hreflang="'+path.slice(1,3)+'" href="'+origin+path+'"'));
    }
  }
  for(const [,link] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
    const url = new URL(link,origin+path);
    const target = pages.get(url.pathname);
    assert.ok(target || existsSync("dist"+url.pathname),link);
    if(url.hash) assert.ok(target?.includes('id="'+url.hash.slice(1)+'"'),link);
  }
});
