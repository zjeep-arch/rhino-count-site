import fs from 'node:fs';
import vm from 'node:vm';
const context={window:{}};
for(const file of ['data.js','homepage-editorial.js'])vm.runInNewContext(fs.readFileSync(file,'utf8'),context);
const {SITE_DATA:d,RhinoEditorial:r}=context.window;
const newest=JSON.parse(fs.readFileSync('ai-daily/feed.json','utf8')).articles.sort((a,b)=>(b.url||b.href).split('/').pop().localeCompare((a.url||a.href).split('/').pop()))[0];
if(newest)d.daily.latest=[{tag:'LATEST · '+newest.date,title:newest.title,desc:newest.excerpt,href:'ai-daily/'+(newest.url||newest.href).split('/').pop()}];
let html=fs.readFileSync('index.html','utf8');
for(const [id,render] of [['hero-section',r.hero],['daily',r.daily]]){
 const re=new RegExp('(<section[^>]*id="'+id+'"[^>]*>)[\\s\\S]*?(</section>)');
 if(!re.test(html))throw Error('Missing '+id);
 html=html.replace(re,(_,a,b)=>a+'\n'+render(d)+'\n'+b);
}
const re=/(<div id="signals-reading">)[\s\S]*?(<\/div>\s*<\/section>)/;
if(!re.test(html))throw Error('Missing reading wrapper');
html=html.replace(re,(_,a,b)=>a+r.reading(d)+b);
fs.writeFileSync('index.html',html);
console.log('Editorial sections synchronized.');

// Keep the small, locally served display font in sync with the fixed heading copy.
// Each unicode-range entry is generated from the subset's cmap.
const css=fs.readFileSync('assets/letterpress.css','utf8');
const range=css.match(/font-family:Beijing Brush;[^}]*unicode-range:([^}]+)/)?.[1]||'';
const glyphs=new Set(Array.from(range.matchAll(/U\+([0-9a-f]+)/gi),m=>parseInt(m[1],16)));
for(const page of ['index.html','picks/index.html','ai-daily/index.html','notes/index.html']){
 const markup=fs.readFileSync(page,'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 for(const [,level,attrs,body] of markup.matchAll(/<h([12])\b([^>]*)>([\s\S]*?)<\/h\1>/gi)){
  if(page!=='index.html'&&level==='2'&&!/id="(latestTitle|naEventsTitle)"/.test(attrs))continue;
  const missing=[...body.replace(/<[^>]*>|\s/g,'')].filter(char=>!glyphs.has(char.codePointAt(0)));
  if(missing.length)throw Error(page+': add missing heading glyphs to the Ma Shan Zheng subset and unicode-range: '+[...new Set(missing)].join(''));
 }
}
console.log('Fixed headings covered by the display font.');
