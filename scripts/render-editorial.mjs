import fs from 'node:fs';
import vm from 'node:vm';
const context={window:{}};
for(const file of ['data.js','homepage-editorial.js'])vm.runInNewContext(fs.readFileSync(file,'utf8'),context);
const {SITE_DATA:d,RhinoEditorial:r}=context.window;
const newest=JSON.parse(fs.readFileSync('ai-daily/feed.json','utf8')).articles.sort((a,b)=>(b.url||b.href).split('/').pop().localeCompare((a.url||a.href).split('/').pop()))[0];
if(newest)d.daily.latest=[{tag:'LATEST · '+newest.date,title:newest.title,desc:newest.excerpt,href:'ai-daily/'+(newest.url||newest.href).split('/').pop()}];
let html=fs.readFileSync('index.html','utf8');
// Use the same homepage copy in the HTML response, browser tab and share cards.
const {title,description,keywords}=d.meta;
const escapeHtml=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let head=html.slice(0,html.indexOf('</head>'));
const body=html.slice(head.length);
function setField(pattern,value){
 if(!value?.trim()||[...head.matchAll(pattern)].length!==1)throw Error('Expected one nonempty homepage field: '+pattern);
 head=head.replace(pattern,(_,start,end)=>start+value+end);
}
setField(/(<title>)[^<]*(<\/title>)/g,escapeHtml(title));
for(const [key,value] of Object.entries({description,keywords,'og:title':title,'og:description':description,'twitter:title':title,'twitter:description':description})){
 const pattern=new RegExp('(<meta (?:name|property)="'+key+'" content=")[^"]*(")','g');
 setField(pattern,escapeHtml(value));
}
let sites=0;
head=head.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,json)=>{
 const schema=JSON.parse(json);
 if(schema['@type']!=='WebSite')return tag;
 sites++;
 schema.description=description;
 return '<script type="application/ld+json">\n'+JSON.stringify(schema,null,2).replaceAll('<','\\u003c')+'\n  </script>';
});
if(sites!==1)throw Error('Expected one homepage WebSite schema');
html=head+body;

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
