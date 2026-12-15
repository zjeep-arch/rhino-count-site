// Browser regression checks for the locally built static site, using the runner's Chrome.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,resolve,sep} from 'node:path';
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
import assert from 'node:assert/strict';
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.svg':'image/svg+xml','.json':'application/json','.jpg':'image/jpeg'};
const server=createServer(async(req,res)=>{
 try{
  let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(p.endsWith('/'))p+='index.html';
  const f=resolve('.'+p);
  if(!f.startsWith(resolve('.')+sep)||!mime[extname(f)]||p.includes('/.'))throw Error('Not a static asset');
  const bytes=await readFile(f);
  res.writeHead(200,{'Content-Type':mime[extname(f)],'Content-Length':bytes.length});res.end(bytes);
 }catch{res.writeHead(404);res.end()}
});
await new Promise(done=>server.listen(0,'127.0.0.1',done));
const url='http://127.0.0.1:'+server.address().port;
const driver=spawn('chromedriver',['--port=9515'],{stdio:'inherit'});
let session='';
async function wd(method,path,data){
 const r=await fetch('http://127.0.0.1:9515'+session+path,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(25000)});
 const {value}=await r.json();if(!r.ok)throw Error(value.message);return value;
}
const run=(fn,...args)=>wd('POST','/execute/sync',{script:'return ('+fn.toString()+')(...arguments)',args});
const visit=async path=>{await wd('POST','/url',{url:url+path});await delay(450)};
const metrics=()=>run(()=>{
 const pet=document.querySelector('#rhinoPetBtn'), b=pet.getBoundingClientRect();
 const hit=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);
 return {w:innerWidth,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
   pet:[b.x,b.y,b.width,b.height],visible:b.width>0&&b.left>=0&&b.right<=innerWidth&&b.top>=0&&b.bottom<=innerHeight&&pet.contains(hit)&&pet.querySelector('img').naturalWidth>0,
   plane:document.querySelectorAll('.post-plane').length,old:!!document.querySelector('#now,.tw-plane'),
   stages:document.querySelectorAll('.scene-light').length,menu:document.querySelector('#menuBtn')?.getBoundingClientRect().width};
});
try{
 for(let i=0;i<40;i++){try{await wd('GET','/status');break}catch{await delay(100)}}
 const init=await wd('POST','/session',{capabilities:{alwaysMatch:{browserName:'chrome','goog:chromeOptions':{args:['--headless','--disable-dev-shm-usage','--no-first-run','--mute-audio','--window-size=1440,960']}}}});
 session='/session/'+init.sessionId;
 console.log('Chrome',init.capabilities.browserVersion);
 for(const w of [1440,1024,390]){
  await wd('POST','/window/rect',{width:w,height:960,x:0,y:0});
  if(w===390)await wd('POST','/goog/cdp/execute',{cmd:'Emulation.setDeviceMetricsOverride',params:{width:390,height:844,deviceScaleFactor:1,mobile:true}});
  await visit('/');
  const initial=await metrics();console.log('Homepage',w,JSON.stringify(initial));
  assert.equal(initial.w,w);assert.equal(initial.overflow,0);assert(initial.visible);assert.equal(initial.plane,1);assert(!initial.old);assert.equal(initial.stages,9);
  const paint=()=>run(()=>document.querySelector('.scene-light').toDataURL());
  const first=await paint();await delay(240);assert(first!==(await paint()),'Sky animation did not advance');
  await run(()=>document.querySelector('#tw-play').click());
  assert(await run(()=>document.querySelector('video').paused && document.body.classList.contains('tw-paused')));
  await run(()=>document.querySelector('#tw-play').click());
  await run(()=>document.querySelector('.post-plane').click());
  assert(await run(()=>document.querySelector('.post-plane').getAnimations().length>0));
  await run(()=>document.querySelector('#rhinoPetBtn').click());await delay(230);
  assert(await run(()=>document.querySelector('#rhinoPet').dataset.pose==='celebrate'));
  if(w===390){
   assert(initial.menu>0);await run(()=>document.querySelector('#menuBtn').click());
   assert(await run(()=>document.querySelector('#menuBtn').getAttribute('aria-expanded')==='true'));
   await run(()=>document.querySelector('#menuBtn').click());
  }
  const artwork=await run(()=>[...document.querySelectorAll('.reading-card,#picks .pick-card')].map(e=>getComputedStyle(e,'::before').backgroundImage));
  console.log('Art',artwork.map(s=>s.split('/').pop()).join(' '));assert.equal(new Set(artwork).size,7);assert(artwork.every(s=>s.includes('scene-')));
  for(const id of ['profile','notes','picks','builds','daily','manifesto','contact']){
   await run(id=>document.getElementById(id).scrollIntoView({behavior:'instant'}),id);await delay(180);
   const m=await metrics();assert(m.visible,id+' companion offscreen or covered');assert.equal(m.overflow,0);
   if(id==='profile'){
    await run(()=>document.querySelector('.pf-root-front').click());await delay(120);
    assert(await run(()=>document.querySelector('.pf-root-front').getAttribute('aria-expanded')==='true' && document.querySelectorAll('.pf-file').length===8));
    await run(()=>document.querySelector('.pf-root-front').click());await delay(170);
   }
   if(id==='picks'){
    const filtered=await run(()=>{document.querySelector('[data-filter="X"]').click();return getComputedStyle(document.querySelector('#picks .pick-card'),'::before').backgroundImage});
    assert(filtered.includes('scene-rails.webp'));await run(()=>document.querySelector('[data-filter="ALL"]').click());
   }
  }
  assert(await run(()=>document.querySelector('video').paused));
  for(const p of ['/picks/','/ai-daily/','/notes/']){
   await visit(p);const m=await metrics();console.log(p,JSON.stringify(m));assert.equal(m.overflow,0);assert(m.visible);assert.equal(m.stages,1);
  }
  console.log('PASS responsive',w);
 }
}finally{
 if(session)await wd('DELETE','').catch(()=>{});
 driver.kill();server.close();
}
