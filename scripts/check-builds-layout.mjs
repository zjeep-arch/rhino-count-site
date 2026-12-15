import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync('index.html','utf8');
const context={window:{}};
vm.runInNewContext(readFileSync('data.js','utf8'),context);
vm.runInNewContext(readFileSync('builds-catalog.js','utf8'),context);
const catalog=context.window.BUILDS_CATALOG;
assert(catalog.length>0,'Build catalog is empty');
assert.equal(catalog[0].href,'builds/jelly-baby/','Keep Jelly Lab visible as the first Build');
assert.equal(new Set(catalog.map(x=>x.href)).size,catalog.length,'Duplicate Build entries');
for(const entry of catalog)assert(existsSync(entry.href),'Missing Build destination: '+entry.href);
const block=html.split('/* Creation matrix */')[1]?.split('/* AI daily brief */')[0];
assert(block,'Build renderer not found');
let rendered='';
const document={getElementById:id=>{assert.equal(id,'builds');return {set innerHTML(value){rendered=value;}};}};
const D=context.window.SITE_DATA;
// Exercise the actual renderer with a future oversized article feed and a
// missing legacy tracks field: article data must never leak into Builds.
D.lab.featured=Array.from({length:50},(_,i)=>({title:'Future essay '+i}));
delete D.lab.tracks;
vm.runInNewContext(block,{D,window:context.window,document,esc:String});
assert.equal((rendered.match(/class="lab-card /g)||[]).length,catalog.length,'Every catalog entry must render exactly one lab-card');
assert.equal((rendered.match(/class="lab-card lab-hero/g)||[]).length,1,'Exactly one cover-story hero card');
assert.equal((rendered.match(/class="featured-work"/g)||[]).length,0,'Article feeds must never reintroduce a Featured Work sidebar');
assert(rendered.includes('href="builds/jelly-baby/"'),'Jelly Lab is missing from runtime output');
assert(rendered.includes('class="lab-index '),'Index rows block is missing');
const staticBuild=html.split('<section id="builds">')[1]?.split('</section>')[0];
assert(staticBuild,'Static Builds section missing');
assert.equal((staticBuild.match(/class="lab-card /g)||[]).length,catalog.length,'Prerendered card count must match catalog');
assert.equal((staticBuild.match(/class="lab-card lab-hero/g)||[]).length,1,'Prerendered hero card is missing');
assert(staticBuild.includes('href="builds/jelly-baby/"'),'Prerendered Jelly Lab is missing');
assert(!staticBuild.includes('featured-work'),'Prerendered section must not contain the removed Featured Work sidebar');
assert(html.includes('<script src="builds-catalog.js?'),'Build catalog script must be loaded');
console.log('PASS: Jelly Lab pinned as cover story, '+catalog.length+' cards render and pre-render identically, article feeds cannot leak in.');

// Exercise the actual static build on the Linux validation runner.
if(process.env.GITHUB_ACTIONS==='true' && process.env.GITHUB_EVENT_NAME==='pull_request' && process.platform==='linux') await import('./check-responsive.mjs');
