import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const root='https://class.nalaro.digital/';
const html=await readFile('dist/index.html','utf8');
assert.ok(!html.includes('https://nalaroclass.pages.dev/'),'Legacy hostname in HTML');
assert.equal([...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)].length,1);
assert.ok(html.includes('href="'+root+'"'),'Canonical URL missing');
assert.ok(html.includes('property="og:url" content="'+root+'"'));
const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
for(const type of ['WebSite','WebApplication']){const node=graph.find(x=>x['@type']===type);assert.equal(node.url,root);assert.equal(node.publisher['@id'],'https://nalaro.digital/#organization');}
assert.ok((await readFile('dist/robots.txt','utf8')).includes('Sitemap: '+root+'sitemap.xml'));
const sitemap=await readFile('dist/sitemap.xml','utf8');
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]),[root]);
await access('dist/android-chrome-512x512.png');
console.log('Nalaro Class canonical SEO checks passed');
