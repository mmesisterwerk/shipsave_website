// Build immutable, standalone copies for the app. No production website requests.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { merchantDocument, merchantPaths } from '../src/site/templates/merchant.mjs';
import { e, inline, blocks } from '../src/site/templates/html.mjs';
import assert from 'node:assert/strict';

const root = resolve(process.argv[2] || '../shipsave_app');
assert.equal(JSON.parse(readFileSync(join(root, 'package.json'))).name, 'dealduo-dev');
const pages = {};
const version = (await merchantDocument('de','dpa')).version;
for (const lang of ['de','en']) {
  const de = lang === 'de';
  for (const key of ['dpa','notice']) {
    const doc = await merchantDocument(lang,key);
    assert.equal(doc.version,version);
    const title = e(doc.meta.title);
    const main = doc.sections.map(s=>'<h2>'+e(s.title)+'</h2>\n'+blocks(s.body)).join('\n')
      .replaceAll('href="'+merchantPaths[lang].dpa+'"','href="../'+lang+'-dpa/"');
    pages[lang+'-'+key] = `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer">
<title>${title} · DealDuo ${version}</title>
<style>
body{max-width:45rem;padding:1.5rem;margin:auto;font:1rem/1.6 system-ui,sans-serif;color:#142838;overflow-wrap:anywhere}
h1,h2{line-height:1.2;letter-spacing:-.02em;text-wrap:balance}h1{font-size:clamp(1.7rem,5vw,2.25rem)}h2{font-size:1.35rem;margin-top:2rem;break-after:avoid}
nav{display:flex;gap:1rem;flex-wrap:wrap;border-bottom:1px solid #d6e5ec;padding-bottom:1rem}a{color:#006980}
@media print{body{font-size:10pt;padding:0}nav{display:none}p,li{orphans:3;widows:3}}
</style></head>
<body><nav><strong>DealDuo</strong><a href="../${de?'en':'de'}-${key}/" hreflang="${de?'en':'de'}">${de?'English':'Deutsch'}</a>
<a href="../${lang}-${key==='dpa'?'notice':'dpa'}/">${key==='dpa'?(de?'App-Datenschutz':'App privacy'):(de?'Nutzungsbedingungen &amp; AVV':'Terms &amp; DPA')}</a></nav>
<main><h1>${title}</h1><p>DealDuo · Version ${version} · ${doc.lastUpdated}</p><p>${inline(doc.lead)}</p>
${main}</main></body></html>\n`;
  }
}
const digest = createHash('sha256').update(JSON.stringify(pages)).digest('hex');
for(const [id,html] of Object.entries(pages)){
  const dir=join(root,'public','assets','agreements',version,id);
  mkdirSync(dir,{recursive:true});
  const file=join(dir,'index.html');
  if (existsSync(file)) assert.equal(readFileSync(file,'utf8'),html,'Version already exists. Increment the version first.');
  else writeFileSync(file,html);
}
writeFileSync(join(root,'contracts/agreement.json'),JSON.stringify({ version, digest },null,2)+'\n');
console.log('Exported DealDuo',version,digest);
