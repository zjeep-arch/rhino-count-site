// Browser regression checks for the locally built static site, using the runner's Chrome.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,resolve,sep} from 'node:path';
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
import assert from 'node:assert/strict';
const mime={'.ttf':'font/ttf','.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.svg':'image/svg+xml','.json':'application/json','.jpg':'image/jpeg'};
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
 for(const w of [1440,1024,768,390]){
  await wd('POST','/window/rect',{width:w,height:960,x:0,y:0});
  if(w<=1024)await wd('POST','/goog/cdp/execute',{cmd:'Emulation.setDeviceMetricsOverride',params:{width:w,height:w===390?844:1080,deviceScaleFactor:1,mobile:true}});
  await visit('/');
  const initial=await metrics();console.log('Homepage',w,JSON.stringify(initial));
  assert.equal(initial.w,w);assert.equal(initial.overflow,0);assert(initial.visible);assert.equal(initial.plane,1);assert(!initial.old);assert.equal(initial.stages,21);
  const fontInfo=await run(()=>Array.from(document.fonts).filter(f=>/Lora|Brush/.test(f.family)).map(f=>[f.family,f.status]));console.log("typefaces",fontInfo);
  assert(fontInfo.some(f=>f[0].includes('Brush')&&f[1]==='loaded'));
  assert(fontInfo.some(f=>f[0].includes('Lora')&&f[1]==='loaded'));
  const pins=await run(()=>document.querySelectorAll('#siteHeader .nav-pin').length);assert.equal(pins,0);
  await run(()=>document.querySelector('.tw-desk').decode().then(()=>true));
  const study=await run(()=>{
   const el=s=>document.querySelector(s),r=s=>el(s).getBoundingClientRect();
   const a=r('.tw-film'),b=r('.tw-sky'),c=r('.tw-window');
   return {y:(a.bottom-b.top)/b.height,inside:a.top>=c.top&&a.left>=c.left-1&&a.right<=c.right+1,
   film:getComputedStyle(el('.tw-film')).maskImage,single:getComputedStyle(el('.tw-sky')).backgroundImage.includes('letter-window.webp'),
   desk:el('.tw-desk').naturalWidth,hit:el('.tw-film').contains(document.elementFromPoint(a.left+a.width/2,a.top+a.height*.4))};
  });
  console.log('Homepage study',w,study);
  assert(study.inside&&study.desk&&study.single&&study.hit&&study.film==='none'&&study.y>.61&&study.y<.625);
  await delay(650);
  const sky=()=>run(()=>{
    const v=document.querySelector('.tw-film video'),c=document.querySelector('.tw-film canvas'),s=document.querySelector('#hero-section .scene-light');
    const rgba=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
    const rail=s.getContext('2d').getImageData(0,Math.max(0,s.height-240),s.width,200).data;
    let lit=0,x=0;for(let i=0;i<rail.length;i+=4)if(rail[i]>220&&rail[i+1]>150&&rail[i+3]>218){lit++;x+=i/4%s.width}
    let margin=0,opacity=255;
    for(let y=0;y<120;y++)for(let x=0;x<c.width;x++){
     const a=rgba[(y*c.width+x)*4+3];
     if(y<12)margin=Math.max(margin,a);
     if(y>77&&x>186&&x<274)opacity=Math.min(opacity,a);
    }
    return {margin,opacity,playing:!v.paused,time:v.currentTime,edge:rgba[3],face:rgba[4*(c.width*170+258)+3],lit,x:x/lit,
     clear:document.querySelector('.tw-actions').getBoundingClientRect().bottom<s.getBoundingClientRect().bottom-120}
  });
  const before=await sky();await delay(500);const after=await sky();console.log('Homepage film/rail',w,JSON.stringify([before,after]));
  assert(before.playing&&after.time!==before.time&&after.margin<10&&after.opacity>235&&after.face>235&&after.edge<12&&after.clear);
  const coffee=await run(()=>{
    const btn=document.querySelector('.tw-coffee'),r=btn.getBoundingClientRect(),video=document.querySelector('.tw-film video'),desk=document.querySelector('.tw-desk').getBoundingClientRect();
    const v=document.querySelector('.cup-vapor').getBoundingClientRect();
    return [btn.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)),video.duration,r.x+r.width/2,r.y+r.height/2,(v.bottom-desk.y)/desk.height,(v.left+v.width/2-desk.x)/desk.width];
  });
  console.log('Coffee',w,coffee);assert(coffee[0]&&coffee[1]>18&&Math.abs(coffee[4]-.515)<.005&&Math.abs(coffee[5]-.742)<.005);
  await wd('POST','/actions',{actions:[{type:'pointer',id:'mug'+w,parameters:{pointerType:w===1440?'mouse':'touch'},actions:[{type:'pointerMove',x:Math.round(coffee[2]),y:Math.round(coffee[3]),duration:0},{type:'pointerDown',button:0},{type:'pointerUp',button:0}]}]});
  await delay(1550);
  const isServing=()=>run(()=>document.querySelector('.tw-coffee').getAttribute('aria-pressed')==='true'&&document.querySelector('.tw-film video').paused&&getComputedStyle(document.querySelector('.tw-offer')).visibility==='visible'&&document.querySelector('.tw-offer').style.backgroundPosition==='100% 100%');
  assert(await isServing(),'request coffee');
  if(w===1440)await delay(3350);
  else await run(()=>document.querySelector('.tw-coffee').click());
  await delay(200);assert(await run(()=>!document.querySelector('.tw-film video').paused&&!document.querySelector('.tw-film.serving')),'return to film');
  assert(before.lit>10&&Math.abs(before.x-after.x)>3);
  await run(()=>document.body.dispatchEvent(new PointerEvent('pointerdown',{clientX:80,clientY:80,isPrimary:true,bubbles:true,pointerType:'touch'})));await delay(120);
  assert(await run(()=>!document.querySelector('.flight-feedback').hidden));
  const paint=()=>run(()=>document.querySelector('.scene-light').toDataURL());
  const first=await paint();await delay(240);assert(first!==(await paint()),'Sky animation did not advance');
  await run(()=>document.querySelector('#tw-play').click());
  assert(await run(()=>document.querySelector('video').paused && document.body.classList.contains('tw-paused')));
  const parked=await sky();await delay(210);assert.deepEqual(await sky(),parked);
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
  const audit=await run(()=>{
    const $=s=>document.querySelector(s),rect=s=>$(s).getBoundingClientRect();
    const links=[...document.querySelectorAll('#navLinks a')];
    const overlap=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
    return {dates:[...document.querySelectorAll('.reading-card time')].map(e=>e.dateTime),nav:links.every(a=>!a.childElementCount),
      digits:$('.keep-number').getClientRects().length,bio:rect('.pf-intro').bottom<rect('.pf-root').top,
      pet:!['#backToTop','#navLinks','#menuBtn','#headerCta','#tw-play'].some(s=>rect(s).width&&overlap(rect(s),rect('#rhinoPetBtn'))),
      daily:$('.daily-latest-label').dateTime,banner:getComputedStyle($('#builds .section-head'),'::before').backgroundImage.includes('flight-sunset'),
      fonts:[...new Set([...document.querySelectorAll('main *,header *')].filter(e=>e.clientHeight&&e.textContent.trim()).map(e=>getComputedStyle(e).fontFamily))]};
  });
  console.log("Magazine",w,JSON.stringify(audit));assert(audit.dates.length===3&&audit.dates[0]==='2026-12-16'&&audit.nav&&audit.digits===1&&audit.bio&&audit.pet&&audit.daily==='2026-12-17'&&audit.banner);
  await run(()=>document.querySelector('#desk-mode').click());
  await run(()=>document.querySelector('.lake').scrollIntoView({block:'center',behavior:'instant'}));await delay(520);
  const result=await run(()=>{
   const $=s=>document.querySelector('.lake '+s);
   const dim=e=>{const b=e.getBoundingClientRect();return [b.x,b.y,b.width,b.height].map(Math.round)};
   const label=$('.lake-label'),r=label.getBoundingClientRect();
   const sizes=[],files=[], over=[];
   for(const b of document.querySelectorAll('.lake [data-page]')){
    b.click();const a=$('article:not([hidden])'),link=a.querySelector('a');
    sizes.push([a.scrollHeight,a.clientHeight]);
    files.push(link.href);
    for(const n of a.children){
     const z=n.getBoundingClientRect();
     if(z.height && (z.left<r.left-2||z.right>r.right+2||z.top<r.top-5||z.bottom>r.bottom+5))over.push(n.tagName);
    }
   }
   $('.lake-nav [data-step="1"]').click();
   return {label:dim(label),monitor:dim($('.lake-glass')),pc:dim($('.lake-pc')),disk:dim($('.lake-slot')),nav:dim($('.lake-nav')),sizes,over,files:new Set(files).size,
    imgs:[...document.querySelectorAll('.lake img')].map(i=>i.naturalWidth),
    count:$('.lake-glass b').textContent,fonts:['h3','p','a'].map(n=>getComputedStyle($('article:not([hidden]) '+n)).fontSize)};
  });
  console.log('Desk',w,JSON.stringify(result));
  assert.equal(result.files,3);assert.equal(result.count,'01 / 03');assert(result.imgs.every(Boolean));assert.equal(result.over.length,0);
  await delay(430);
  const check=await run(()=>{
   const lake=document.querySelector('.lake'),screen=lake.querySelector('.lake-glass b');
   const link=lake.querySelector('article:not([hidden]) a'),b=link.getBoundingClientRect();
   const hit=link.contains(document.elementFromPoint(b.x+8,b.y+6));
   lake.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));
   const key=screen.textContent;
   for(const [type,clientX] of [['pointerdown',251],['pointermove',150],['pointerup',95]]){
    lake.dispatchEvent(new PointerEvent(type,{clientX,clientY:400,pointerId:42,isPrimary:true,pointerType:'touch',bubbles:true}));
   }
   return {key,swipe:screen.textContent,hit};
  });
  console.log('Controls',JSON.stringify(check));assert(check.hit);assert.equal(check.key,'02 / 03');assert.equal(check.swipe,'03 / 03');
  const crt=()=>run(()=>document.querySelector('.lake-glass canvas').toDataURL());
  let frame=await crt();await delay(330);assert.notEqual(frame===await crt(),true,'CRT motion');
  await run(()=>document.querySelector('#tw-play').click());frame=await crt();await delay(260);assert.equal(frame===await crt(),true,'pause');
  await run(()=>document.querySelector('#tw-play').click());
  await run(()=>document.querySelector('#desk-mode').click());
  for(const sel of ['.reading-card','#picks .pick-card']){
   await run(sel=>document.querySelector(sel).scrollIntoView({block:'center',behavior:'instant'}),sel);
   await delay(520);
   const info=await run(sel=>{
    const el=document.querySelector(sel),canvas=el.querySelector('.scene-light'),r=canvas.getBoundingClientRect();
    el.dispatchEvent(new PointerEvent('pointermove',{clientX:r.left+30,clientY:r.top+25,pointerType:'mouse',bubbles:true}));
    return [r.height,getComputedStyle(el,'::before').height,canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data.some(x=>x>0)];
   },sel);
   console.log('Art motion',sel,info);assert(info[0]>0&&info[2]);
  }
  for(const id of ['profile','notes','picks','builds','daily','manifesto','contact']){
   await run(id=>document.getElementById(id).scrollIntoView({behavior:'instant'}),id);await delay(180);
   const m=await metrics();assert(m.visible,id+' companion offscreen or covered');assert.equal(m.overflow,0);
   if(id==='profile'){
    const scene=await run(()=>{
     const box=document.querySelector('.pf-root').getBoundingClientRect(),room=document.querySelector('.pf-room'),r=room.getBoundingClientRect();
     const c=room.querySelector('canvas'),tall=r.height>r.width,rx=tall?99/1024:312/1536,ry=tall?1062/1536:719/1024;
     const steamAt=side=>{
      const base=rx+side*8/(tall?1024:1536);
      const a=c.getContext('2d').getImageData(Math.round(c.width*base)-2,Math.round(c.height*ry)-4,5,5).data;
      return a.some((p,i)=>i%4===3&&p>40&&a[i-1]>110);
     };
     return {clean:!document.querySelector('.pf-board,.pf-world,.pf-current,.pf-horizon'),asset:getComputedStyle(room).backgroundImage.includes(tall?'desk-tall':'desk-wide'),center:Math.abs(document.documentElement.clientWidth/2-box.left-box.width/2),steam:steamAt(-1)&&steamAt(1),gap:box.left-(r.left+r.width*(tall?.14:.26)),depth:(box.bottom-r.top)/r.height};
    });
    console.log('Profile coffee',w,scene);assert(scene.clean&&scene.asset&&scene.steam&&scene.center<2&&scene.gap>0&&scene.depth>.75&&scene.depth<.87);
    const loc=await run(()=>{const r=document.querySelector('.pf-root-front').getBoundingClientRect();return [Math.round(r.x+r.width*.5),Math.round(r.y+r.height*.5)]});
    const [x,y]=loc;
    await wd('POST','/actions',{actions:[{type:'pointer',id:'finger'+w,parameters:{pointerType:w===1440?'mouse':'touch'},actions:[
     {type:'pointerMove',x,y,duration:0},{type:'pointerDown',button:0},{type:'pointerMove',x,y:y-72,duration:180},{type:'pointerUp',button:0}]}]});
    await delay(1000);
    const pf=await run(()=>{
     const root=document.querySelector('.pf-root-front').getBoundingClientRect(),cards=[...document.querySelectorAll('.pf-file')];
     return {count:cards.length,top:Math.round(cards[0].getBoundingClientRect().y),margin:Math.round(root.y-cards.at(-1).getBoundingClientRect().bottom),pictures:new Set(cards.map(a=>getComputedStyle(a.querySelector('.pf-paper'),'::before').backgroundPosition)).size,
      visible:cards.every(a=>a.getBoundingClientRect().x>=0&&a.getBoundingClientRect().right<=innerWidth&&a.scrollWidth<=a.clientWidth+1&&getComputedStyle(a).opacity==='1')};
    });console.log('Postcards',w,pf);assert(pf.visible&&pf.margin>=0&&pf.pictures===8);
    await run(()=>document.querySelector('.pf-file').click());assert(await run(()=>document.querySelector('.pf-file').classList.contains('is-extracted')));
    assert(await run(()=>document.querySelector('.pf-root-front').getAttribute('aria-expanded')==='true' && document.querySelectorAll('.pf-file').length===8));
    await run(()=>document.querySelector('.pf-root-front').click());await delay(170);
   }
   if(id==='builds'){
    const covers=await run(()=>Array.from(document.querySelectorAll('.lab-cover'),el=>getComputedStyle(el).backgroundImage));
    console.log('Builds',w,covers);assert(new Set(covers).size===4&&covers.every(url=>url.includes('future-')));
    for(const initial of ['J','Z','W','D']){
     const move=await run(initial=>{
      const el=document.querySelector('.lab-cover[data-initial="'+initial+'"]');
      el.scrollIntoView({block:'center',behavior:'instant'});return el.clientHeight;
     },initial);
     await delay(200);
     const print=()=>run(initial=>document.querySelector('.lab-cover[data-initial="'+initial+'"] canvas').toDataURL(),initial);
     const before=await print();await delay(240);assert(move>90&&before!==await print(),initial+' animation');
    }
    const bounds=await run(()=>[...document.querySelectorAll('#builds .lab-card')].map(e=>{
     const b=e.getBoundingClientRect(), children=[...e.querySelectorAll('.lab-cover,.lab-card-footer,h3,.lab-link')];
     return [e.className.slice(9,17),e.clientWidth,e.scrollWidth,e.clientHeight,e.scrollHeight,children.every(a=>{
      const r=a.getBoundingClientRect();
      return r.width&&r.height&&r.left>=b.left-2&&r.right<=b.right+2&&r.bottom<=b.bottom+2&&r.top>=b.top-2;
     })];
    }));
    console.log('Card bounds',w,JSON.stringify(bounds));assert(bounds.length===8&&bounds.slice(0,4).every(b=>b[5]&&b[2]<=b[1]+2&&b[4]<=b[3]+2));
   }
   if(id==='notes'){
    const sky=await run(()=>{
     const s=document.querySelector('#notes'),c=s.querySelector(':scope > .scene-light'),b=c.getBoundingClientRect();
     s.dispatchEvent(new PointerEvent('pointerdown',{clientX:b.left+b.width*.5,clientY:b.top+53,bubbles:true,pointerType:'touch'}));
     return [c.width,c.clientWidth,c.height,getComputedStyle(s).backgroundImage.includes('observatory-panorama'),document.querySelector('.reading-card').getBoundingClientRect().top-b.top];
    });
    console.log('Starfield',w,sky);assert(sky[0]>=sky[1]*1.48&&sky[3]&&sky[4]>100);
    const sample=()=>run(()=>document.querySelector('#notes > .scene-light').toDataURL());
    const first=await sample();await delay(300);assert(first!==await sample());
   }
   if(id==='daily'){
    assert(await run(()=>getComputedStyle(document.getElementById('daily')).backgroundImage.includes('future-morning.webp')));
    await run(()=>document.querySelector('#daily summary').click());assert(await run(()=>document.querySelector('#daily details').open));
    await run(()=>document.querySelector('#daily summary').click());
   }
   if(id==='manifesto'){
    const initialStep=await run(()=>Number(document.querySelector('#manifesto').dataset.stepIndex||0));
    await run(()=>document.querySelector('.manifesto-instrument').click());
    await delay(120);
    const lens=await run(()=>{
     const el=document.querySelector('.manifesto-instrument'),r=el.getBoundingClientRect();
     return [r.width,r.height,document.querySelector('.instrument-number').textContent,el.querySelectorAll('.lens-glass i').length,getComputedStyle(el.querySelector('i')).backgroundImage.includes('atelier-lenses')];
    });
    console.log('Lens',w,lens);assert(lens[0]>140&&Math.abs(lens[0]-lens[1])<2&&lens[2]==='0'+(1+(initialStep+1)%4)&&lens[3]===4&&lens[4]);
    for(const i of [3,1,2,0]){
     await run(i=>document.querySelectorAll('.manifesto-step')[i].click(),i);await delay(60);
     assert.equal(await run(()=>document.querySelector('.instrument-number').textContent),'0'+(i+1));
    }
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
