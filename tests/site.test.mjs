import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import worker from "../src/worker/index.js";
import { siteConfig } from "../site.config.mjs";

import {e} from "../src/site/templates/html.mjs";
import {prices} from "../src/site/content/prices.mjs";
const live = Boolean(siteConfig.appStoreUrl);
const read = path => readFileSync("dist" + path, "utf8");
const manifest = JSON.parse(read("/build-manifest.json"));
const merchantPages = new Set(["/de/app-datenschutz/", "/de/auftragsverarbeitung/", "/en/app-privacy/", "/en/data-processing-agreement/"]);
const pages = new Map(manifest.pages.map(p => [p.replace(/index\.html$/, ""), read(p)]));
const {origin} = siteConfig;

test("Worker selects a language and preserves campaign query strings", async () => {
  for (const [header,lang] of [["fr,en;q=.8,de;q=.9","fr"],["en-US","en"],["sv","en"],["pt-PT,es;q=.7","pt"],["nl-NL","nl"],...siteConfig.languages.map(l=>[l+"-XX",l])]) {
    const response = await worker.fetch(new Request(origin+"/?utm_source=mail", {headers:{"Accept-Language":header}}));
    assert.equal(response.status,302);
    assert.equal(response.headers.get("location"),origin+"/"+lang+"/?utm_source=mail");
    assert.equal(response.headers.get("vary"),"Accept-Language");
  }
});

test("Routes, assets and sitemap match this build", () => {
  const config = JSON.parse(readFileSync("wrangler.jsonc","utf8"));
  assert.equal(config.routes[0].pattern,new URL(origin).hostname);
  assert.deepEqual(manifest.languages,["en","de","nl","es","fr","pl","it","pt"]);
  assert.ok(read("/robots.txt").includes(origin+"/sitemap.xml"));
  assert.equal(pages.size,293);
  assert.ok(!existsSync("dist/brand"));
  assert.deepEqual(readFileSync("dist/favicon.ico"),readFileSync("brand/ship-save-favicon.ico"));
  for (const [path,html] of pages) {
    assert.equal(read("/sitemap.xml").includes("<loc>"+origin+path+"</loc>"),!html.includes('content="noindex'));
  }
});

for (const [path,html] of pages) test(path+" metadata, language pairs and links", () => {
  const pilotLink = '<a href="https://page-speed-pilot.com/de/#check" rel="noopener" target="_blank">PageSpeed:Pilot</a>';
  const newsletter = path === "/de/ratgeber/shopify-rabattlink-erstellen/";
  if (newsletter) assert.ok(html.includes(pilotLink));
  const rest = newsletter ? html.replace(pilotLink, "") : html;
  assert.doesNotMatch(rest,/page-speed-pilot\.com|PageSpeed|Turnstile|Ship&Save|undefined|\[object Object\]/i);
  if (path !== "/404.html") {
    assert.equal(html.match(/<h1[ >]/g)?.length,1);
    assert.ok(html.includes('rel="canonical" href="'+origin+path+'"'));
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.ok(graph["@graph"].some(item=>item["@type"]==="WebSite"));
    const pairs = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
    assert.deepEqual(pairs.map(m=>m[1]),merchantPages.has(path) ? ["en","de","x-default"] : ["en","de","nl","es","fr","pl","it","pt","x-default"]);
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

test("Guide library, sources, images and application identity match visible content", () => {
  const sitemap = read("/sitemap.xml");
  assert.equal(new Set(manifest.sitemapEntries).size,272);
  assert.equal((sitemap.match(/<loc>/g)||[]).length,272);
  assert.equal((sitemap.match(/<image:image>/g)||[]).length,136);
  const titles = new Set();
  for (const lang of manifest.languages) {
    const articles = [];
    for (const [path,html] of pages) {
      if (!path.startsWith("/"+lang+"/")) continue;
      const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
      const article = graph.find(n=>n["@type"]==="Article");
      const app = graph.find(n=>n["@type"]==="SoftwareApplication");
      if (article || path==="/"+lang+"/") {
        assert.equal(app["@id"],origin+"/#dealduo");
        assert.equal(app.softwareRequirements,"Shopify");
        assert.equal(app.creativeWorkStatus,live?"Published":"In development");
        assert.ok(html.includes(e(app.description)));
      }
      if (!article) continue;
      assert.ok(!titles.has(article.headline));
      titles.add(article.headline);
      assert.ok(article.citation.length>0 && article.citation.every(url=>html.includes('href="'+url+'"')));
      assert.ok(html.includes('alt="'+e(article.image.caption)+'"'));
      assert.ok(sitemap.includes("<image:loc>"+article.image.url+"</image:loc>"));
      articles.push(article.image.url);
    }
    assert.equal(articles.length,17);
    assert.equal(new Set(articles).size,17);
  }
});

for (const lang of manifest.languages) test(lang+" visible FAQ and application match JSON-LD", () => {
  const path = "/"+lang+"/";
  const html = pages.get(path);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
  const faq = graph.find(n=>n["@type"]==="FAQPage");
  const app = graph.find(n=>n["@type"]==="SoftwareApplication");
  assert.ok(html.includes('<meta name="description" content="' + e(app.description) + '">'));
  assert.ok(app.description.includes("CSV"));
  assert.ok(faq.mainEntity.some(q => q.acceptedAnswer.text.includes("300") && q.acceptedAnswer.text.includes("CSV")));
  const seriesLink = html.split('<ul class="feature-list">')[1].split('</ul>')[0].match(/href="([^"]+)"/)[1];
  assert.ok(pages.get(seriesLink).includes("/guides/bulk.webp"));
  assert.equal(faq.about["@id"],app["@id"]);
  assert.equal(faq["@id"],origin+path+"#faq");
  assert.equal(faq.inLanguage.split("-")[0],lang);
  assert.equal(faq.mainEntity.length,live?8:9);
  assert.equal(new Set(faq.mainEntity.map(q=>q.name)).size,live?8:9);
  assert.equal((html.match(/<details class="faq-item"/g)||[]).length,live?8:9);
  for (const q of faq.mainEntity) {
    const id = new URL(q["@id"]).hash.slice(1);
    const block=html.split('id="'+id+'"')[1]?.split('</details>')[0];
    assert.ok(block && block.includes("<span>"+e(q.name)+"</span>"),q.name);
    assert.ok(block.includes("<p>"+e(q.acceptedAnswer.text)+"</p>"),q.name);
  }
  assert.ok(app.featureList.every(f=>html.includes("<span>"+e(f)+"</span>")));
  const hero=html.split('class="hero-copy"')[1].split('class="hero-actions"')[0];
  assert.ok(hero.includes('Shopify') && hero.includes('DealDuo'));
});

test("Every contact, imprint and privacy page has one encoded, usable email link", async () => {
  const expected = new Set(merchantPages);
  for (const code of manifest.languages) {
    const { default: {paths} } = await import("../src/site/content/"+code+"/index.mjs");
    for (const key of ["contact","imprint","privacy"]) expected.add(paths[key]);
  }
  assert.equal(siteConfig.contactEmail, "hi@deal-duo.com");
  for (const [path,html] of pages) {
    assert.ok(!html.includes(siteConfig.contactEmail) && !html.includes("hi@itc-jd.de"),path);
    assert.ok(!html.includes("mailto:"),path);
    const decoded = html.replace(/&#(\d+);/g, (_,n)=>String.fromCodePoint(Number(n)));
    const email = siteConfig.contactEmail;
    assert.equal(decoded.split('href="mailto:'+email+'"').length-1, expected.has(path)?1:0,path);
    if (expected.has(path)) assert.ok(decoded.includes('<a href="mailto:'+email+'">'+email+'</a>'),path);
  }
});

test("Demo, gallery, prices and installation are consistent in every locale", () => {
  assert.equal(Object.keys(prices).length,26);
  for (const currency of ["EUR","USD","CHF","GBP"]) assert.equal(prices[currency],3.99);
  assert.equal(prices.CAD,5.99);
  assert.equal(prices.PLN,17.99);
  assert.equal(prices.JPY,699);
  assert.equal(prices.KRW,5699);
  for (const code of manifest.languages) {
    const home = pages.get("/"+code+"/");
    for (const id of ["demo-mode","calculator","series","currency","export","filter","before-after"]) {
      assert.ok(home.includes('id="'+id+'"'));
    }
    assert.ok(home.includes('max="1000"'));
    for (const [currency,price] of Object.entries(prices)) {
      assert.ok(home.includes('value="'+currency+'" data-price="'+price+'"'));
    }
    for (const img of ["editor","series"]) {
      const path="/assets/app/"+code+"-"+img+".webp";
      assert.ok(home.includes('src="'+path+'"'));
      assert.ok(readFileSync("dist"+path).length<250000);
    }
    for (const [path,html] of pages) {
      if(!path.startsWith("/"+code+"/"))continue;
      assert.ok(html.includes('class="mobile-sticky-cta"'));
      assert.equal(html.includes('id="install-dialog"'),!live);
      const links = [...html.matchAll(/data-install href="([^"]+)"/g)];
      assert.ok(links.length>=2);
      assert.ok(links.every(([,url])=>url===(siteConfig.appStoreUrl||"/"+code+"/#installation")));
      const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
      assert.equal(new Set(ids).size,ids.length,path);
    }
  }
});

test("Changing only the listing URL activates the install path and published prices",async()=>{
  const {renderLayout}=await import("../src/site/templates/layout.mjs");
  const {renderHome}=await import("../src/site/templates/home.mjs");
  const {prepare}=await import("../src/site/templates/launch.mjs");
  const {extraGuides}=await import("../src/site/content/topics.mjs");
  const locale=await Promise.all(siteConfig.languages.map(async code=>{
    const folder="../src/site/content/"+code+"/";
    return Promise.all(["index","product","topics"].map(async k=>(await import(folder+k+".mjs")).default));
  }));
  for (const appStoreUrl of ["","https://apps.shopify.com/test-only"]) {
    const config={...siteConfig,appStoreUrl};
    const langs=locale.map(([l,t,topics])=>prepare(l,t,extraGuides(l,t,topics),config));
    for (const lang of langs) {
      const ctx={siteConfig:config,lang,langs,absolute:p=>origin+p,assetVersions:{}};
      const page={path:lang.paths.home,title:lang.appTitle,includeCheck:true};
      const html=renderLayout({...ctx,page,body:renderHome(ctx)});
      const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
      const app=graph.find(n=>n["@type"]==="SoftwareApplication");
      if(!appStoreUrl){
        assert.ok(!app.installUrl && !app.offers);
        assert.ok(html.includes(e(lang.product.launch)));
        assert.ok(html.includes("data-batch"));
      }else{
        assert.equal(app.installUrl,appStoreUrl);
        assert.deepEqual(app.offers.map(o=>o.price),[0,prices[lang.home.currency]]);
        assert.ok(!html.includes(e(lang.product.launch)));
        assert.ok(!html.includes("install-dialog"));
        assert.match(html,/class="install-terms"[^>]*>[^<]+<a href="\/(de\/auftragsverarbeitung|en\/data-processing-agreement)\//);
        assert.ok(html.includes(e(lang.product.install)));
        assert.equal(html.split('data-install href="'+appStoreUrl+'"').length-1,6);
      }
    }
  }
});

const sitemapRecords = [...read("/sitemap.xml").matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m=>m[1]);
const sitemapByUrl = new Map(sitemapRecords.map(record=>[record.match(/<loc>(.*?)<\/loc>/)[1], record]));
test("Sitemap contains all eight guide collections, translations and original covers",()=>{
  assert.equal(sitemapByUrl.size,sitemapRecords.length);
  assert.equal(sitemapByUrl.size,272);
  assert.equal(sitemapRecords.filter(x=>x.includes("<image:loc>")).length,136);
});
for (const code of siteConfig.languages) test(code+" guide navigation, examples and help remain usable without JavaScript",async()=>{
  const {default:lang}=await import("../src/site/content/"+code+"/index.mjs");
  const {default:t}=await import("../src/site/content/"+code+"/product.mjs");
  const root=lang.paths.guides;
  const index=pages.get(root);
  const help=pages.get(lang.paths.home+t.helpPath+"/");
  assert.equal(index.match(/class="library-group"/g)?.length,4);
  assert.equal(index.match(/class="guide-card"/g)?.length,17);
  assert.equal(help.match(/<details><summary><img/g)?.length,12);
  const articles=[...pages.entries()].filter(([url])=>url.startsWith(root)&&url!==root);
  assert.equal(articles.length,17);
  for (const [url,html] of articles) {
    const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
    const article=graph.find(x=>x["@type"]==="Article");
    const record=sitemapByUrl.get(origin+url);
    assert.ok(article.wordCount>300&&article.dateModified>=article.datePublished,url);
    assert.ok(record.includes("<lastmod>"+article.dateModified+"</lastmod>"),url);
    assert.ok(record.includes("<image:loc>"+article.image.url+"</image:loc>"),url);
    assert.equal(record.match(/hreflang=/g)?.length,9,url);
    const cover='src="'+new URL(article.image.url).pathname+'"';
    assert.ok(html.includes(cover)&&index.includes(cover),url);
    assert.ok(index.includes('href="'+url+'"'),url);
    if (/\/(bulk|newsletter|report)\.webp$/.test(article.image.url)) {
      assert.doesNotMatch(html, /class="walkthrough"|\/assets\/app\/|\(guide:\w+\)/, url);
    } else {
      assert.match(html,new RegExp('class="walkthrough"><a data-zoom href="/assets/app/'+code+'-(editor|series).webp"'));
    }
    assert.equal(html.match(/<details class="faq-item">/g)?.length,4,url);
    assert.ok(html.includes('<td data-label=')&&html.includes('<th scope="row">'),url);
    for(const id of ["case","editor","checklist","faq"]) {
      assert.ok(html.includes('href="#'+id+'"')&&html.includes('id="'+id+'"'),url+"#"+id);
    }
    assert.ok(html.includes('href="'+root+'#'),url);
    assert.match(html,/\?demo=(single|combo|series)#check/);
    assert.doesNotMatch(html,/\[(object Object|undefined)\]|\bundefined\b|\bNaN\b/);
  }
});

test("Redirect HTTP and www once, preserving the path and query, before serving assets",async()=>{
  for(const entry of ["http://deal-duo.com","http://www.deal-duo.com","https://www.deal-duo.com"]){
    for(const suffix of ["/","/de/","/pt/guias/","/assets/styles.css","/de/?utm_source=a%20b&demo=series"]){
      const response=await worker.fetch(new Request(entry+suffix));
      assert.equal(response.status,308);
      assert.equal(response.headers.get("location"),origin+suffix);
    }
  }
  for(const host of [origin,"http://localhost:8787"]){
    const req=new Request(host+"/de/");
    const response=await worker.fetch(req,{ASSETS:{fetch:request=>request}});
    assert.equal(response,req);
  }
  assert.equal(JSON.parse(readFileSync("wrangler.jsonc","utf8")).assets.run_worker_first,true);
});

test("Every indexable page has its own title, headline and description",()=>{
  for(const pattern of [/<title>(.+?)<\/title>/,/<h1[^>]*>(.+?)<\/h1>/,/<meta name="description" content="(.+?)">/]){
    const seen=new Set();
    for(const url of manifest.sitemapEntries){
      const v=pages.get(url).match(pattern)?.[1]?.trim();
      assert.ok(v && !seen.has(v),url+" "+v);
      seen.add(v);
    }
  }
});

for(const code of manifest.languages) test(code+" guide questions, checkout reports and localized tools",async()=>{
  const {default:content}=await import("../src/site/content/"+code+"/index.mjs");
  const {default:r}=await import("../src/site/content/"+code+"/resources.mjs");
  const {withResources,resourcePages}=await import("../src/site/templates/resources.mjs");
  const data=withResources(content,r),paths=data.paths;
  const questions=new Set();
  for(const [path,html] of pages){
    if(!path.startsWith(paths.guides)||path===paths.guides)continue;
    assert.equal(html.match(/class="guide-cross"/g)?.length,3,path);
    assert.ok(html.includes('rel="author" href="'+paths.about+'">'+siteConfig.providerOwner),path);
    for(const [,q] of html.matchAll(/<details class="faq-item"><summary><span>(.*?)<\/span>/g)){
      assert.ok(q&&!questions.has(q),path+" duplicate "+q);
      questions.add(q);
    }
    for(const [,asset] of html.matchAll(/(\/assets\/thumbs\/[\w-]+\.webp) \d+w/g))assert.ok(existsSync("dist"+asset),asset);
  }
  assert.equal(questions.size,68);
  const hub=pages.get(paths.hub),tests=pages.get(paths.tests),about=pages.get(paths.about);
  assert.ok(about.includes('"@type":"AboutPage"') && about.includes(e(r.methodText)));
  assert.doesNotMatch(about,/<a [^>]+><\/a>/);
  assert.equal(tests.match(/<table>/g)?.length,5);
  for(const [id,finding] of Object.entries(r.findings)) {
    assert.ok(tests.includes('id="'+id+'"') && tests.includes("<p>"+e(finding)+"</p>"));
  }
  assert.equal(resourcePages(data).length,12);
  for(const {path,tool} of resourcePages(data)){
    assert.ok(manifest.sitemapEntries.includes(path));
    const html=pages.get(path);
    assert.ok(html.includes(e(tool?r.pages[tool].intro:r[path===paths.hub?"hubIntro":path===paths.tests?"testsIntro":"aboutIntro"])));
    if(!tool)continue;
    assert.ok(hub.includes('href="'+path+'"'),path);
    assert.ok(html.includes('data-tool="'+tool+'"') && html.includes('/assets/tools.js?v='),path);
    assert.ok(html.includes(e(r.pages[tool].tip)));
  }
  assert.match(pages.get(paths.tools.bulk),/max="1000"/);
  for(const [currency,price] of Object.entries(prices))assert.ok(pages.get(paths.tools.plans).includes('value="'+currency+'" data-price="'+price+'"'));
});

for (const code of siteConfig.languages) test(code+" pricing shows the same limits on both pages", async () => {
  const {default:content} = await import("../src/site/content/"+code+"/index.mjs");
  const {default:t} = await import("../src/site/content/"+code+"/product.mjs");
  const {default:r} = await import("../src/site/content/"+code+"/resources.mjs");
  const {withResources} = await import("../src/site/templates/resources.mjs");
  const {paths} = withResources(content, r);
  const home = pages.get(paths.home);
  const plans = pages.get(paths.tools.plans);
  for (const html of [home,plans]) {
    for (const tier of ["free","pro"]) {
      for (let n=1;n<=5;n++) assert.ok(t[tier+n] && html.includes(e(t[tier+n])),tier+n);
    }
    for (const copy of [t.switchA,t.accessA]) assert.ok(html.includes(e(copy)));
    assert.match(t.free5,/\b7\b.*\b14\b/);
    assert.match(t.pro5,/\b90\b/);
    assert.match(t.pro2.replace(/[.\s,]/g,""),/1000/);
    assert.match(t.switchA,/CSV/);
    assert.match(t.accessA,/Free.*Pro/);
  }
  for (const need of ["single","products","shipping","concurrent","batch","advanced","threshold","audience","currencies","longer","export"])
    assert.ok(plans.includes('value="'+need+'"'), need);
  assert.ok(home.includes(e(t.freeA)));
});

test("Linked app documents preserve version, provider details and installation terms", () => {
  for (const [path,html] of pages) {
    if (path === "/404.html") continue;
    const links = [...merchantPages].filter(p=>p.startsWith(path.startsWith("/de/")?"/de/":"/en/"));
    const footer=html.split('<footer class="site-footer">')[1];
    for(const url of links) assert.ok(footer.includes('href="'+url+'"'),path);
    assert.ok(!html.includes("Cloudflare Germany GmbH"));
    if(!merchantPages.has(path)) continue;
    assert.ok(html.includes('Version 1.2'));
    assert.ok(html.includes('datetime="2026-12-30"'));
    assert.doesNotMatch(html,/Arbeitsentwurf|Offen vor Veröffentlichung|Before publication|Draft for review|\bTODO\b/);
    const decoded = html.replace(/&#(\d+);/g, (_,n)=>String.fromCodePoint(Number(n)));
    const email = decoded.match(/href="(mailto:[^"]+\?subject=[^"]+)"/);
    assert.equal(email,null);
    assert.doesNotMatch(decoded, /DealDuo (?:AVV|DPA) 1[.]0|Prepare email|E-Mail vorbereiten/);
    if(path.endsWith("datenschutz/") || path.endsWith("privacy/")) {
      assert.match(decoded,/Vertragsunterlagen|Agreement records/);
    } else {
      assert.doesNotMatch(decoded,/Zustimmen und starten|Accept and start/);
      assert.match(decoded,/Installation oder Nutzung|installing or using DealDuo/);
      assert.match(decoded,/zuvor zugänglich|available to you beforehand/);
      assert.equal(html.match(/<h2 [^>]+>(Anlage|Annex) [A-D]/g).length,4);
    }
  }
});

test("German campaign guides preserve existing URLs and link to each other", () => {
  const root = "/de/ratgeber/";
  const paths = [
    "1000-individuelle-shopify-rabattcodes-erstellen",
    "individuelle-shopify-codes-fur-den-newsletter",
    "shopify-rabattcodes-auswerten",
  ].map((slug) => root + slug + "/");
  for (const path of paths) {
    const body = pages.get(path).split('class="guide-body"')[1].split('id="faq"')[0];
    for (const other of paths) {
      if (other !== path) assert.ok(body.includes('href="' + other + '"'), path + " -> " + other);
    }
  }
  assert.ok(pages.get(paths[0]).includes("Shopify Bulk Codes"));
  assert.ok(pages.get(paths[1]).includes("45 ÷ 450 = 10 %"));
  assert.ok(pages.get(paths[2]).includes("240 € ÷ 3 = 80 €"));
});

for (const code of manifest.languages) test(code + " full campaign guides and daily sample", async () => {
  const {default: lang} = await import("../src/site/content/" + code + "/index.mjs");
  const {default: articles} = await import("../src/site/content/" + code + "/campaigns.mjs");
  const guides = [...pages].filter(([url, html]) =>
    url.startsWith(lang.paths.guides) && /property="og:image" content="[^"]+\/guides\/(report|newsletter|bulk)\.webp"/.test(html)
  );
  assert.equal(guides.length, 3);
  for (const [url, html] of guides) {
    const key = html.match(/property="og:image" content="[^"]+\/guides\/(\w+)\.webp"/)[1];
    const body = html.split('class="guide-body"')[1].split('id="faq"')[0];
    assert.ok(html.includes("<h1>" + e(articles[key].title) + "</h1>"), url);
    for (const [other] of guides) {
      if (url !== other) assert.ok(body.includes('href="' + other + '"'), url + " -> " + other);
    }
    assert.ok(body.includes('id="' + {bulk:"followup", newsletter:"measure", report:"rates"}[key] + '"'));
    assert.equal(body.includes("data-redemption"), key === "report");
    if (key === "report") {
      const file = "/assets/discount-report-" + code + ".csv";
      assert.ok(body.includes('download href="' + file + '"'));
      assert.ok(html.includes('src="/assets/redemption.js?v='));
      const [header, ...rows] = read(file).trim().split(/\r?\n/);
      assert.ok(articles.report.calculator.columns.every((name) => header.includes(name)));
      assert.equal(rows.length, 2);
      const totals = [0, 0, 0, 0, 0];
      for (const row of rows) {
        row.replaceAll('"', '').split(",").slice(1).forEach((value, i) => {
          totals[i] += Math.round(Number(value) * (i === 0 ? 1 : 100));
        });
      }
      assert.deepEqual(totals, [3, 24000, 3000, 1470, 3000]);
    }
  }
});
