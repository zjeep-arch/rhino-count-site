/* Independent, viewport-scoped light and motion for each painting. */
(() => {
 'use strict';
 const q=s=>document.querySelector(s),root=document.documentElement;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const film=q('.tw-film video'), toggle=q('#tw-play'), plane=q('.post-plane');
 let paused=reduce.matches, blocked=false, inView=false, route, flown=false;
 const scenes=[], visible=new Set();
 const {sin,cos,max,min,PI}=Math;
 const fract=n=>n-Math.floor(n), rand=i=>fract(sin(i*145.153+36.46)*6289.45);
 const clamp=n=>max(0,min(n,1));
 let tick=0,last=0,elapsed=0;
 // The short silent film packs the colour frame above its matte for iOS and desktop.
 // Draw only new video frames. The cut-out poster stays visible if playback is unavailable.
 const room=q('.tw-sky');
 let furnished=!room;
 if(room){
  const painting=new Image();
  painting.fetchPriority='high';
  painting.src='assets/letter-window.webp';
  function ready(img,fail){
   return new Promise(resolve=>{
    const done=()=>{if(!img.naturalWidth)room.classList.add(fail);resolve()};
    if(img.complete)done();
    else{img.addEventListener('load',done,{once:true});img.addEventListener('error',done,{once:true})}
   });
  }
  // Reveal all layers as a unit even on a cold connection.
  Promise.all([ready(painting,'unpainted'),ready(q('.tw-desk'),'no-desk'),ready(q('.tw-film img'),'no-poster')]).then(()=>{
   room.classList.add('furnished');furnished=true;sync();
  });
 }
 const portrait=q('.tw-film canvas');
 if(film&&portrait){
  const output=portrait.getContext('2d');
  const sheet=document.createElement('canvas');
  const width=portrait.width,height=portrait.height;
  sheet.width=width;sheet.height=height*2;
  const source=sheet.getContext('2d',{willReadFrequently:true});
  let pending=false;
  function project(){
   pending=false;
   if(!source||!output||film.readyState<2||!inView||paused||document.hidden)return;
   source.drawImage(film,0,0,width,2*height);
   const rgba=source.getImageData(0,0,width,height);
   const mask=source.getImageData(0,height,width,height).data;
   for(let i=0;i<mask.length;i+=4)rgba.data[i+3]=mask[i];
   output.putImageData(rgba,0,0);
   portrait.parentNode.classList.add('playing');
   if(!film.paused)queue();
  }
  function queue(){
   if(pending)return;
   pending=true;
   if(film.requestVideoFrameCallback)film.requestVideoFrameCallback(project);
   else setTimeout(project,67);
  }
  film.addEventListener('playing',queue);
 }
 function playVideo(){
  if(!film)return;
  if(!furnished||!inView||paused||document.hidden||servedAt!==null){film.pause();return}
  if(!film.getAttribute('src'))film.src=film.dataset.src;
  film.muted=true;
  film.play().then(()=>{blocked=false;if(!paused)toggle.textContent='Ⅱ　暂停动效'}).catch(()=>{
   if(inView&&!paused&&!document.hidden&&!action){blocked=true;toggle.textContent='▷　播放短片'}
  });
 }
 // Only one character is visible. Return to the exact frame we interrupted.
 const cup=q('.tw-coffee'),paper=q('.tw-paper'),offer=q('.tw-offer'),issue=q('#tw-issue');
 const dailyLink=q('#dailyLatestBox .daily-latest');
 let servedAt=null,action='',cel=-1,readyCels=false,keyboard=false,lastWave=-20;
 const gestures={
  coffee:[0,1,2,3,4,5,6,7],
  paper:[0,1,2,3,4,5,6,7],
  wave:[8,9,10,11,12,13,12,14,13,12,11,15,10,9,8]
 };
 function showCel(n){
  if(n===cel)return;
  cel=n;
  const rows=action==='coffee'?2:4;
  offer.style.backgroundPosition=(n%4*100/3)+'% '+(Math.floor(n/4)*100/(rows-1))+'%';
 }
 function updateIssue(){
  const day=dailyLink?.querySelector('time')?.dateTime||'';
  const today=new Date(Date.now()+8*3600000).toISOString().slice(0,10);
  const caption=day===today?'今日报纸':day?'最新一期':'日报档案';
  paper.firstElementChild.textContent=caption;
  paper.setAttribute('aria-label','接过'+caption+'，查看 AI 日报');
  const date=issue.querySelector('time'),link=issue.querySelector('a');
  date.dateTime=day;date.textContent=day;
  link.href=day?dailyLink.href:'ai-daily/';
  link.querySelector('strong').textContent=day?dailyLink.querySelector('strong').textContent:'AI 产业日报';
  link.querySelector('.issue-deck').textContent=day?dailyLink.querySelector('.daily-latest-summary').textContent:'浏览往期的 AI 动态与产业观察。';
  link.querySelector('.issue-read').textContent=day?'阅读本期 ↗':'打开档案 ↗';
 }
 function openIssue(){
  if(!issue.hidden)return;
  updateIssue();
  issue.hidden=false;
  paper.setAttribute('aria-expanded','true');
  if(keyboard)issue.querySelector('a').focus({preventScroll:true});
 }
 function finishDesk(resume=true){
  if(!action)return;
  if(action==='paper'){
   issue.hidden=true;
   paper.setAttribute('aria-expanded','false');
  }
  if(action==='coffee'){
   cup.setAttribute('aria-pressed','false');
   cup.firstElementChild.textContent='来杯咖啡？';
  }
  action='';servedAt=null;cel=-1;
  offer.parentNode.classList.remove('serving');
  if(resume)playVideo();
 }
 function startDesk(kind,viaKey=false){
  if(action===kind){finishDesk();return}
  finishDesk(false);
  keyboard=viaKey;
  action=kind;servedAt=elapsed;film.pause();
  if(kind==='coffee'){
   cup.setAttribute('aria-pressed','true');
   cup.firstElementChild.textContent='请慢用！';
  }
  if(kind!=='coffee'&&!readyCels){openIssue();return}
  offer.style.backgroundImage=kind==='coffee'?'url("assets/coffee-cels.webp")':'url("assets/morning-cels.webp")';
  offer.style.backgroundSize=kind==='coffee'?'400% 200%':'400% 400%';
  showCel(paused?7:gestures[kind][0]);
  offer.parentNode.classList.add('serving');
  if(kind==='paper'&&paused)openIssue();
 }
 function animateDesk(t){
  if(!action||!inView)return;
  const age=t-servedAt;
  if(action==='wave'){
   const n=gestures.wave[Math.floor(age/.125)];
   if(n===undefined)finishDesk();else showCel(n);
  }else if(action==='paper'){
   if(!issue.hidden)return;
   showCel(min(7,Math.floor(age/.136)));
   if(age>=1.45)openIssue();
  }else if(age>=4.1)finishDesk();
  else if(age<1.05)showCel(min(7,Math.floor(age/.14)));
  else if(age<3.34)showCel(7);
  else showCel(max(1,6-Math.floor((age-3.34)/.13)));
 }
 if(cup&&paper&&offer&&film&&issue){
  const coffee=new Image(),morning=new Image();
  coffee.onload=()=>{cup.disabled=false};
  coffee.src='assets/coffee-cels.webp';
  morning.onload=()=>{readyCels=true};
  morning.src='assets/morning-cels.webp';
  cup.addEventListener('click',()=>startDesk('coffee'));
  updateIssue();paper.hidden=false;
  if(dailyLink)new MutationObserver(updateIssue).observe(dailyLink,{subtree:true,childList:true,attributes:true,attributeFilter:['href','datetime']});
  paper.addEventListener('click',e=>startDesk('paper',!e.detail));
  issue.querySelector('button').addEventListener('click',()=>{finishDesk();paper.focus({preventScroll:true})});
  document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&action==='paper'){
    finishDesk();paper.focus({preventScroll:true});
   }
  });
  const outside=e=>{
   if(action==='paper'&&!issue.contains(e.target)&&!paper.contains(e.target)&&!cup.contains(e.target))finishDesk();
  };
  document.addEventListener('pointerdown',outside,{passive:true});
  document.addEventListener('focusin',outside);
  offer.parentNode.addEventListener('pointerenter',e=>{
   if(e.pointerType!=='mouse'||paused||!inView||action||!readyCels||elapsed-lastWave<7)return;
   lastWave=elapsed;startDesk('wave');
  });
 }
 function launch(){
  if(!plane||paused||!inView||!plane.animate)return;
  flown=true;
  route?.cancel();
  // One banked flight within the portrait margin. No flight over the text.
  const unit=Math.min(plane.parentElement.offsetWidth,plane.parentElement.offsetHeight*1.14)/100;
  const frames=Array.from({length:51},(_,i)=>{
   const t=i/50,u=1-t,x=unit*(-37*u*u*u-82*u*u*t-38*u*t*t);
   const y=unit*(-53*u*u*u-176*u*u*t-12*u*t*t);
   const bank=sin(PI*t);
   return {transform:'translate('+x+'px,'+y+'px) rotate('+(7+59*bank-18*cos(t*PI*2)*u)+'deg) scale('+(1-.56*u)+','+(1-.56*u-.29*bank)+')',opacity:clamp(t*7)};
  });
  route=plane.animate(frames,{duration:3000,easing:'cubic-bezier(.18,.58,.34,1)',iterations:1});
 }
 plane?.addEventListener('click',launch);
 function sync(){
  if(paused||document.hidden)stopInk();
  if(!inView&&action)finishDesk(false);
  if(paused&&action==='paper'){showCel(7);openIssue()}
  if(paused&&action==='wave')finishDesk(false);
  playVideo();
  film?.closest('.tw-window')?.classList.toggle('tw-sleep',!inView||document.hidden);
  if(route?.playState==='running'&&(paused||!inView||document.hidden))route.pause();
  if(furnished&&!paused&&inView&&!document.hidden){
   if(!flown)launch();
   else if(route?.playState==='paused')route.play();
  }
  if(plane)plane.disabled=paused;
  document.body.classList.toggle('tw-paused',paused);
  if(toggle){
   toggle.textContent=paused?'▷　播放动效':'Ⅱ　暂停动效';
   toggle.setAttribute('aria-pressed',String(paused));
  }
  if(tick)cancelAnimationFrame(tick);
  tick=0;last=0;
  if(!paused&&!document.hidden&&visible.size)tick=requestAnimationFrame(draw);
 }
 function resize(s){
  if(s.card)s.layer.style.height=getComputedStyle(s.el,'::before').height;
  const w=s.layer.clientWidth,h=s.layer.clientHeight;
  if(!w||!h)return;
  const density=s.name==='skyline'?min(max(window.devicePixelRatio||1,1.5),2.5,5120/w):min(window.devicePixelRatio||1,1.5,1500/w,1300/h);
  s.layer.width=Math.round(w*density);s.layer.height=Math.round(h*density);
  Object.assign(s,{w,h});
  s.c.setTransform(density,0,0,density,0,0);
  if((s.name==='sky'||s.name==='skyline')&&paused)paint(s,elapsed);
 }
 const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  let changed=false;
  for(const e of entries){
   const s=scenes.find(a=>a.el===e.target);
   if(!s)continue;
   if(e.isIntersecting){visible.add(s);resize(s)}else visible.delete(s);
   if(s.name==='sky'){inView=e.isIntersecting;changed=true}
  }
  if(changed)sync();
  else if(!paused&&!document.hidden&&visible.size&&!tick)tick=requestAnimationFrame(draw);
 }):null;
 const sizeObserver='ResizeObserver' in window?new ResizeObserver(entries=>{
  for(const entry of entries){const s=scenes.find(a=>a.el===entry.target);if(s&&visible.has(s))resize(s)}
 }):null;
 const stages={'.lake':'lake','#hero-section':'sky','.pf-room':'lamp','#notes':'skyline','#picks .section-head':'shelf','#builds .section-head':'clouds','#daily':'morning','#daily .daily-cover-visual':'steam','#manifesto':'draft','#contact':'sea','.tw-journal .archive-header':'maple','.tw-shelf .archive-header':'music','.tw-morning .page-header':'coast'};
 const listen=(el,event,fn)=>el.addEventListener(event,fn,{passive:true});
 function addScene(el,name,card=false){
  if(!el||!name||scenes.some(s=>s.el===el))return;
  const layer=document.createElement('canvas');layer.className='scene-light';layer.setAttribute('aria-hidden','true');
  const c=layer.getContext('2d');if(!c)return;
  el.append(layer);
  const s={name,el,layer,c,card,x:.5,y:.5,tx:.5,ty:.5,energy:0,until:0,burst:-10,phase:0};
  scenes.push(s);sizeObserver?.observe(el);
  if(observer)observer.observe(el);else {visible.add(s);resize(s);if(name==='sky')inView=true}
  function aim(e){
   if(paused||e.target.closest('button,.lake-nav')||(!card&&name==='skyline'&&e.target.closest('.lake,.reading-card')))return;
   const b=layer.getBoundingClientRect();
   if(!b.width||!b.height||e.clientY>b.bottom||e.clientY<b.top)return;
   s.tx=clamp((e.clientX-b.left)/b.width);s.ty=clamp((e.clientY-b.top)/b.height);
   s.until=elapsed+(e.pointerType==='touch'?1.6:2.6);
   if(e.type==='pointerdown'||(e.type==='pointerenter'&&card)){
    s.burst=elapsed;s.bx=s.tx;s.by=s.ty;
   }
  }
  for(const type of ['pointermove','pointerdown','pointerenter'])listen(el,type,aim);
  listen(el,'pointerleave',e=>{if(e.pointerType!=='touch')s.until=elapsed});
  listen(el,'pointercancel',()=>s.until=elapsed);
  if(card){
   listen(el,'focus',()=>{s.until=elapsed+3;s.tx=.7;s.ty=.4});
   listen(el,'blur',()=>s.until=elapsed);
  }
 }
 for(const [selector,name] of Object.entries(stages))addScene(q(selector),name);
 const night=scenes.find(s=>s.name==='skyline');
 if(night)q('.lake')?.addEventListener('diskchange',()=>{if(!paused)night.burst=elapsed});
 for(const el of document.querySelectorAll('#builds .lab-cover')){
  addScene(el,'lab-'+el.dataset.initial);
  const plate=scenes.find(s=>s.el===el);
  if(!plate)continue;
  const activate=()=>{if(!paused){plate.tx=.72;plate.ty=.34;plate.until=elapsed+2.15}};
  listen(el.parentElement,'focus',activate);
  listen(el.parentElement,'pointerenter',activate);
  listen(el.parentElement,'pointerdown',activate);
  // Touch devices also see a full motion cycle while scrolling past the plate.
  if(matchMedia('(any-pointer:coarse)').matches&&observer){
   const passage=new IntersectionObserver(entries=>{if(entries[0].intersectionRatio>.6)activate()},{threshold:.61});
   passage.observe(el);
  }
 }
 function updateCovers(){
  for(let i=scenes.length-1;i>=0;i--){
   const s=scenes[i];
   if(s.card&&!s.el.isConnected){
    observer?.unobserve(s.el);sizeObserver?.unobserve(s.el);visible.delete(s);scenes.splice(i,1);
   }
  }
  for(const el of document.querySelectorAll('#picks .pick-card,#notes .reading-card')){
   const name=getComputedStyle(el,'::before').backgroundImage.match(/scene-([a-z]+)\.webp/)?.[1];
   addScene(el,name,true);
  }
 }
 updateCovers();
 for(const parent of [q('#picksGrid'),q('#signals-reading')]){
  if(parent)new MutationObserver(updateCovers).observe(parent,{childList:true});
 }
 function draw(time){
  tick=0;
  if(paused||document.hidden||!visible.size)return;
  if(!last||time-last>=39){
   elapsed+=last?min(time-last,75)*.001:0;last=time;
   animateDesk(elapsed);
   for(const s of visible)if(s.w&&s.h)paint(s,elapsed);
  }
  tick=requestAnimationFrame(draw);
 }
 // Follow one shallow viaduct in world space. The gradient and windows are
 // drawn in local carriage coordinates, the bogies follow the curve independently.
 function express(c,w,h,t){
  const k=min(1.22,max(.57,w/1470),h/580),step=104*k;
  const y=x=>h-78-k*(9+15*Math.cos(PI*(x/w+.12)));
  const front=w-(w+step*4)*fract(.43+t/(w<600?12:19));
  c.save();c.globalAlpha=1;
  c.lineJoin='round';
  function rail(offset,width,color){
   c.beginPath();
   for(let x=-4;x<w+6;x+=4)c.lineTo(x,y(x)+offset*k);
   c.strokeStyle=color;c.lineWidth=width*k;c.stroke();
  }
  for(let x=58*k;x<w+30;x+=171*k){
   c.save();c.translate(x,y(x));c.scale(k,k);
   c.fillStyle='#141c37';
   c.beginPath();c.moveTo(-35,7);c.quadraticCurveTo(-6,11,-6,34);
   c.lineTo(-6,180);c.lineTo(7,180);c.lineTo(7,34);c.quadraticCurveTo(8,14,35,7);c.fill();
   c.strokeStyle='#c58a6859';c.lineWidth=1.8;c.beginPath();c.moveTo(-33,8);c.quadraticCurveTo(-6,12,-6,34);c.lineTo(-6,110);c.stroke();
   c.restore();
  }
  rail(5,10,'#17213f');rail(2,4,'#39456a');rail(0,1.3,'#ffda96');rail(6,1,'#6687a1');
  for(let i=0;i<4;i++){
   const X=front+step*(i+.5);
   if(X < -step||X>w+step)continue;
   c.save();c.translate(X,y(X));c.rotate(Math.atan2(y(X+step/2)-y(X-step/2),step));c.scale(k,k);
   if(i===3)c.scale(-1,1);
   const cab=i===0||i===3;
   const body=c.createLinearGradient(0,-24,0,0);
   ['#ffedc2','#ccc3b0','#625c70','#af9f97','#56607d','#2e3555'].forEach((color,j)=>body.addColorStop(j/5,color));
   c.fillStyle='#101834';c.fillRect(cab?-24:-52,-15,cab?76:104,15);
   c.beginPath();c.moveTo(51,-2);c.lineTo(cab?-44:-51,-2);
   if(cab){c.quadraticCurveTo(-62,-4,-37,-17);c.quadraticCurveTo(-27,-24,-13,-24)}
   else c.lineTo(-51,-24);
   c.lineTo(51,-24);c.closePath();c.fillStyle=body;c.fill();
   c.strokeStyle='#272748';c.lineWidth=1;c.stroke();
   c.fillStyle='#243252';c.fillRect(cab?-20:-50,-19,cab?70:100,10);
   c.fillStyle='#b85d47';c.fillRect(cab?-25:-51,-8,cab?76:102,2);
   if(cab){
    c.fillStyle='#212941';c.beginPath();c.moveTo(-43,-13);c.quadraticCurveTo(-31,-22,-18,-22);c.lineTo(-24,-14);c.fill();
    c.fillStyle=i?'#f67253':'#fffbd0';c.shadowColor=i?'#ff6447':'#ffda7e';c.shadowBlur=9;
    c.fillRect(-47,-9,8,2.8);c.shadowBlur=0;
    if(!i){const beam=c.createLinearGradient(-132,0,-43,0);beam.addColorStop(0,'#ffecae00');beam.addColorStop(1,'#ffe7ac85');
     c.fillStyle=beam;c.beginPath();c.moveTo(-46,-8);c.lineTo(-132,-19);c.lineTo(-132,0);c.lineTo(-46,-6);c.fill()}
   }
   for(let p=cab?-16:-46;p<42;p+=10){
    c.fillStyle=(p+i*10)%30===4?'#f6bb71':'#ffe4a3';
    c.fillRect(p,-18,7.6,7);c.fillStyle='#98654680';c.fillRect(p+2,-14,3,3);
   }
   c.fillStyle='#ffefd7';c.fillRect(cab?-14:-49,-23,cab?62:98,.8);
   c.restore();
  }
  c.restore();
 }
 function paint(state,t){
  const {c,w,h,name,el}=state;
  state.energy+=((t<state.until?1:0)-state.energy)*(t<state.until?.18:.09);
  state.x+=(state.tx-state.x)*.19;state.y+=(state.ty-state.y)*.19;
  const {x:xp,y:yp,energy:E}=state;
  state.phase+=E*.38;
  c.clearRect(0,0,w,h);
  c.save();
  function glow(x,y,r,color,a){
   if(a<=0||x<-r||y<-r||x>w+r||y>h+r)return;
   const g=c.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,color);g.addColorStop(1,color+'00');
   c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
  }
  function dot(x,y,r,color,a){
   c.globalAlpha=clamp(a);c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill();
  }
  function cover(ratio,fx=.5,fy=.5){
   const W=max(w,h*ratio),H=W/ratio;
   return [(w-W)*fx,(h-H)*fy,W,H];
  }
  function birds(x,y,s){
   c.strokeStyle='#262235';c.lineWidth=1.5;c.lineCap='round';c.globalAlpha=.82;
   for(let i=0;i<5;i++){
    const a=x-i*19*s,b=y+(i%2?1:-1)*(i*4+sin(t*1.3+i)*6)*s;
    const wing=sin(7*t+i*2.4)*4*s;
    c.beginPath();c.moveTo(a-7*s,b-wing);c.quadraticCurveTo(a-3*s,b-wing-2,a,b+1);c.quadraticCurveTo(a+3*s,b-wing-2,a+7*s,b-wing);c.stroke();
   }
  }
  function beam(x,y,len,spread,angle,a){
   c.save();c.translate(x,y);c.rotate(angle);
   const g=c.createLinearGradient(0,0,len,0);
   g.addColorStop(0,'#fff5be');g.addColorStop(.6,'#ffe3a66b');g.addColorStop(1,'#fff8e000');
   c.fillStyle=g;c.globalAlpha=clamp(a);
   c.beginPath();c.moveTo(0,-1);c.lineTo(len,-spread);c.lineTo(len,spread);c.lineTo(0,1);c.fill();c.restore();
  }
  function glints(x,y,rx,ry){
   for(let i=0;i<53;i++){
    const d=rand(i+3),a=rand(i*3),pulse=.5+.5*sin(2.3*t+43*d);
    c.globalAlpha=.14+.68*pulse;c.fillStyle=i%3?'#fff6c9':'#bedaff';
    c.fillRect(x+(a-.5)*rx+sin(t*1.7+i)*6,y+d*ry+sin(t*1.1+i)*1.5,1+10*pulse,1.15);
   }
  }
  function steam(x,y,s){
   for(let i=0;i<3;i++){
    const f=fract(t*.26+i/3),rise=f*46*s;
    c.strokeStyle='#fff8e8';c.lineWidth=1.9*s;c.globalAlpha=.54*sin(f*PI);
    c.beginPath();c.moveTo(x+i*5*s+dx*rise*.84,y-rise);
    c.bezierCurveTo(x+16*s+dx*rise,y-rise-10*s,x-10*s+dx*rise,y-rise-14*s,x+sin(t+i)*11*s+dx*(rise+27)*1.2,y-rise-27*s);c.stroke();
   }
  }
  const px=xp*w,py=yp*h,age=t-state.burst;
  const dx=(xp-.5)*E,dy=(yp-.5)*E;
  function star(x,y,r,a){
   glow(x,y,r*2,'#ffc95f',a*.54);
   c.fillStyle='#fff6c2';c.globalAlpha=clamp(a);c.beginPath();
   for(let i=0;i<8;i++){
    const k=i%2?.21:1;
    c.lineTo(x+r*k*cos(i*PI/4),y+r*k*1.2*sin(i*PI/4));
   }
   c.closePath();c.fill();
  }
  if(name.startsWith('lab-')){
   const [x,y,W,H]=cover(name==='lab-J'?2:1254/413);
   const X=u=>x+u*W,Y=v=>y+v*H;
   function orbit(cx,cy,rx,ry,angle,color){
    c.beginPath();c.strokeStyle=color;c.lineWidth=1;
    c.globalAlpha=.29+E*.36;c.ellipse(cx,cy,rx,ry,angle,0,PI*2);c.stroke();
    const a=t*1.38+state.phase*.26;
    star(cx+rx*cos(a)*cos(angle)-ry*sin(a)*sin(angle),cy+ry*sin(a)*cos(angle)+rx*cos(a)*sin(angle),3+E*3,.96);
   }
   if(name==='lab-J'){
    const gx=X(.645),gy=Y(.731);
    for(let i=0;i<3;i++){
     const u=fract(t*.54+i/3);
     c.globalAlpha=(.85+.15*E)*sin(u*PI);c.lineWidth=1.65;c.strokeStyle='#e8ff9b';
     c.beginPath();c.ellipse(gx,gy-H*.07*u,W*(.055+.124*u),H*(.01+.035*u),0,0,PI*2);c.stroke();
    }
    glow(gx,gy,W*.16,'#c5ff58',.34+.14*sin(t*3)+.33*E);
    for(let i=0;i<14;i++){
     const u=fract(t*.24+rand(i+7)),side=i%2?1:-1;
     const bx=gx+W*(side*(.11+.05*rand(i)+.06*u)+dx*.19*u+.017*sin(i+t*3)),by=gy-H*u*.65;
     const a=sin(u*PI),r=(.003+.008*rand(i+42))*W;
     dot(bx,by,r,'#c3f947',.52*a);dot(bx-r*.33,by-r*.38,r*.33,'#ffffd8',a);
    }
    for(let i=0;i<3;i++)glow(X(.903+.029*i),Y(.442),W*.028,'#ffab38',.52+.37*sin(t*4+i));
    star(X(.575+.055*dx),Y(.264+dy*.12),5+E*4,.7+.28*sin(t*3));
   }else if(name==='lab-Z'){
    const cx=X(.672),cy=Y(.312);
    orbit(cx,cy,W*.147,H*.17,-.25+dx*.66,'#ffe28d');
    orbit(cx,cy,W*.094,H*.225,.72+dy,'#8eeeef');
    glow(cx,cy,W*.115,'#86eeff',.43+.23*sin(3*t)+.31*E);star(cx,cy,9+E*9,1);
    for(let i=0;i<12;i++)star(X(.18+rand(i+1)*.36),Y(rand(i+4)*.34),1.5+rand(i)*2,.5+.48*sin(t*2+i));
    glow(X(.086),Y(.26),24,'#ff9435',.68+.29*sin(t*3));
   }else if(name==='lab-W'){
    const u=fract(t*.29+state.phase*.014);
    const points=[[.723,.467],[.739,.305],[.68,.334],[.622,.413],[.597,.577],[.652,.549],[.697,.487],[.739,.305]];
    c.beginPath();c.strokeStyle='#fffac5';c.lineWidth=1.9;c.globalAlpha=sin(u*PI);
    const f=u*(points.length-1),i=Math.floor(f),p=points[i],n=points[i+1];
    for(let k=0;k<=i;k++)c.lineTo(X(points[k][0]),Y(points[k][1]));
    const xx=X(p[0]+(n[0]-p[0])*(f-i)),yy=Y(p[1]+(n[1]-p[1])*(f-i));
    c.lineTo(xx,yy);c.stroke();star(xx,yy,4+4*E,sin(PI*u));
    glow(X(.915),Y(.414),W*.04,'#5df8ff',.51+.31*sin(3*t));
    glow(X(.21),Y(.719),W*.082,'#ffad45',.27+.22*sin(2*t));
    c.save();c.translate(X(.493),Y(.537));c.rotate(7*t+state.phase);c.fillStyle='#67412c';c.globalAlpha=.55;
    for(let k=0;k<3;k++){c.rotate(PI*2/3);c.beginPath();c.ellipse(0,H*.08,W*.007,H*.082,.1,0,PI*2);c.fill()}
    c.restore();
   }else{
    steam(X(.73),Y(.8),min(1,w/480));steam(X(.083),Y(.50),.72);
    for(const [a,b] of [[.243,.206],[.982,.112],[.175,.06]])glow(X(a),Y(b),W*.09,'#ff993a',.47+.27*sin(t*3+a*17));
    star(X(.414+.028*sin(2*t+dx)),Y(.185),3+E*6,.64+.29*sin(t*3));
    if(E>.02){
     for(let i=-1;i<=1;i++){
      c.lineWidth=2;c.strokeStyle='#fff2a1';c.globalAlpha=E*(.68+.3*sin(6*t+i));
      c.beginPath();c.moveTo(X(.61+i*.014),Y(.367));c.lineTo(X(.61+i*.029),Y(i?.294:.246));c.stroke();
     }
    }
   }
  }else if(name==='lake'){
   el.paintScreen?.(t,xp,yp,E);
   if(w>455){
    glow(w*.062,h*.335,60,'#ffad45',.36+.11*sin(9*t));
    glow(w*.945,h*.36,55,'#ffbc35',.25+.12*sin(t*2));
    glow(w*.682,h*.181,30,'#ffe3aa',.25+.17*sin(1.5*t));
   }
   for(let i=0;i<23;i++){
    const k=E*(.15+.63*rand(34+i));
    const x=(rand(i+88)*w+22*sin(t*.8+i))*(1-k)+px*k,y=(h*(.38+.45*cos(i*27+t*.34)))*(1-k)+py*k;
    const a=.58+.42*sin(i*5+t*2);
    glow(x,y,9,'#ffb436',.7*a);dot(x,y,1.7,'#fff8b0',a);
   }
  }else if(state.card){
   const [x,y,W,H]=cover(name==='shipyard'?1100/616:1.51,.5,.53);
   if(name==='shipyard'){
    for(const [a,b] of [[.231,.622],[.392,.556],[.133,.766]]){
     const flash=.32+.42*E+.26*sin(16*t+8*a);
     glow(x+a*W,y+b*H,10+6*E,'#a1eaff',flash);
     star(x+a*W,y+b*H,2+3*E,flash);
    }
    glints(w*.63,h*.94,w*.59,h*.09);
   }else if(name==='rhino'){
    glow(x+W*.70,y+H*.25,W*.24,'#ffc252',.19+.24*E);
    birds(fract(t/17+.61)*(w+118),h*(.23+dy*.26+.07*sin(t)),.50+.23*E);
   }else if(name==='lock'){
    const u=t*1.45+dx*5;
    star(x+W*(.388+.124*sin(u)),y+H*(.277-.22*cos(u)),4+6*E,.52+.44*cos(u));
    glow(x+.409*W,y+.571*H,W*.068,'#ffd064',.18+.63*E);
    star(x+W*.804,y+.485*H,4+4*E,.51+.48*sin(t*2));
   }else if(name==='auction'){
    const blink=t%4.7>.22;
    for(const X of [.418,.492]){
     const a=x+W*X,b=y+.321*H;
     if(blink){
      glow(a,b,W*.058,'#ffb747',.46+.48*E);
      dot(a+dx*W*.029,b+dy*H*.04,W*.012,'#60331f',E);
     }else{
      c.fillStyle='#a65832';c.globalAlpha=1;c.beginPath();c.ellipse(a,b,.021*W,.032*H,0,0,2*PI);c.fill();
      c.fillStyle='#542f22';c.fillRect(a-.02*W,b,.04*W,1.3);
     }
    }
    for(let i=0;i<3;i++)dot(x+W*(.651+i*.047),y+H*.158+sin(t*4-i)*E*4,W*.009,'#894534',.55+.42*sin(t*3-i));
   }else if(name==='campus'){
    for(let i=0;i<15;i++){
     const u=fract(rand(i+9)+t*.115);
     c.save();c.translate(w*(.06+rand(i)*.26+u*(.43+dx*.65))+13*sin(i+t*1.6),u*h);
     c.rotate(t*2+i);c.fillStyle=i%2?'#ffbdbe':'#ed4871';c.globalAlpha=.9*sin(PI*u);
     c.beginPath();c.ellipse(0,0,1.6,3.7+E,0,0,2*PI);c.fill();c.restore();
    }
   }else if(name==='whale'){
    const X=x+W*.613,Y=y+H*.745;
    const target=Math.atan2(py-Y,px-X);
    const angle=PI-.43+.14*sin(t);
    beam(X,Y,W*.46,H*.16,angle+E*Math.atan2(sin(target-angle),cos(target-angle)),.36+.44*E);
    for(let i=0;i<18;i++){
     const u=fract(t*.22+rand(i)),r=.8+rand(i*8)*2.6;
     c.strokeStyle='#c2ffff';c.globalAlpha=.74*sin(PI*u);c.lineWidth=.9;c.beginPath();
     c.arc(x+W*(.8+u*(rand(i)*.18-.09+dx*.4))+6*sin(t*3+i),Y-u*H*.72,r*(1+u),0,2*PI);c.stroke();
    }
   }else if(name==='rails'){
    glow(x+W*.52,y+H*.21,W*.055,'#67ffab',.7+.21*sin(t*3));
    steam(x+W*.70,y+H*.72,.64);
    for(let i=0;i<6;i++){
     const u=fract(t*.5+i*.17+dx*.46);
     beam(x+W*(.33+.63*u),y+H*(.38+.16*rand(i)),W*(.06+.13*E),1,.11,.55*sin(PI*u));
    }
   }else if(name==='radio'){
    for(let i=0;i<31;i++){
     const a=(i+1)/32;
     const v=(.1+.9*Math.abs(sin(i*5+t*5)*cos(t*3+i)))*(.08+E*.18)*h*sin(a*PI);
     c.globalAlpha=.6+.35*E;c.fillStyle='#ffdf95';c.fillRect(w*(.06+.88*a),.8*h-v*.5,2,v);
    }
    glow(x+W*.485,y+H*.25,W*.17,'#ffa239',.18+.28*E);
   }
  }else if(name==='sky'){
   for(let i=0;i<42;i++){
    const X=w*(w<=800?1:.52)*rand(i),Y=h*(.79+.05*rand(200+i));
    const a=Math.pow(max(0,sin(t*(.62+rand(85+i))+i*3)),3);
    if(a>.02){glow(X,Y,4,'#ffab55',a*.54);dot(X,Y,.84,'#ffe3a0',a)}
   }
   express(c,w,h,t);
  }else if(name==='lamp'){
   // The canvas is a child of the actual painted plate, even when the stage crops it.
   const tall=w<h, W=tall?1024:1536, H=tall?1536:1024;
   const x=v=>v*w/W,y=v=>v*h/H;
   const X=x(tall?227:420),Y=y(tall?824:483);
   glow(X,Y,x(166),'#ffbd55',.3+.19*E+.08*sin(t*2.1));
   glow(X+x(15+50*dx),Y+y(175+36*dy),x(228),'#ffb450',.14+.045*sin(t*1.8));
   for(let i=0;i<19;i++)dot(x(tall?620+345*rand(i+6):1050+424*rand(i+6)),y(tall?400+74*rand(i):350+59*rand(i)),max(.62,x(1.3)),'#ffdc8a',.38+.34*sin(t+i*5));
   // Both curls start at the liquid surface. Wind only bends the higher portions.
   const rimX=x(tall?99:312),rimY=y(tall?1062:719);
   const mist=c.createLinearGradient(0,rimY,0,rimY-y(158));
   mist.addColorStop(0,'#fff3d9b0');mist.addColorStop(.53,'#ffefc87a');mist.addColorStop(1,'#fff2d900');
   c.lineCap='round';c.strokeStyle=mist;c.lineWidth=max(1.05,x(2.6));
   for(const side of [-1,1]){
    c.globalAlpha=.78+.16*sin(2*t+side);
    c.beginPath();
    for(let i=0;i<=34;i++){
     const a=i/34,drift=side*8+a*(dx*44+sin(10*a-2*t+side*1.5)*(12+10*a));
     c.lineTo(rimX+x(drift),rimY-y(158*a));
    }
    c.stroke();
   }
  }else if(name==='skyline'){
   // Seven irregular points of light. Small flecks of pigment suggest the
   // path through the Milky Way, with open sky between the stars.
   const compact=w<=800, span=compact?min(w*.68,305):min(w*.303,455);
   const size=compact?.83:min(1.12,w/1120+.12);
   const ox=w*.5-span*.5+dx*5,oy=(compact?24:min(h*.175,55))+dy*3;
   const rise=compact?min(63,span*.28):min(span*.233,h*.4);
   const group=[[0,.49,1.03],[.175,.09,.72],[.34,.17,.96],[.526,.53,.73],[.636,.985,.94],[.895,.73,.7],[1,.055,1.15]];
   const points=group.map(([x,y,k])=>[ox+x*span,oy+y*rise,k]);
   const alive=age<2.35, trail=alive?age/2.35:fract(t/16);
   const hot=alive?sin(PI*trail):0;
   const color=['#ffd080','#a5ddff','#ffe096','#b1d8ff','#ffbe79','#c7e7ff','#ffdb97'];
   // Pinpricks of light, softly tinted by the sky. No drawn outlines.
   for(let i=0;i<(compact?23:58);i++){
    const a=.33+.27*sin(t*(.68+rand(i))+i*4.2);
    dot(rand(412+i*7)*w,rand(77+i*4)*h*.72,.35+.43*rand(i),i%3?'#fff4cb':'#baddff',a);
   }
   for(let i=0;i<7;i++){
    const [ax,ay]=points[i],[bx,by]=points[i===6?3:i+1];
    const len=Math.hypot(bx-ax,by-ay),bend=len*(i===6?.078:-.082);
    const count=Math.ceil(len/2.8);
    for(let j=1;j<count;j++){
     const seed=180*i+j,u=(j+rand(seed)*.75)/count;
     const v=sin(u*PI),scatter=rand(seed+631)-.5;
     const d=v*bend+scatter*(2+rand(seed+733)*9)*size;
     const sx=ax+(bx-ax)*u+(ay-by)/len*d;
     const sy=ay+(by-ay)*u+(bx-ax)/len*d;
     const lit=max(0,1-Math.abs(trail*7-i-u)*1.4);
     const a=.12+.27*rand(seed+118)+lit*(.2+.5*hot);
     dot(sx,sy,size*(.32+.65*rand(seed+9)),j%3?'#ffe5af':'#c6deff',a*(.82+.18*sin(t+seed)));
    }
   }
   points.forEach(([x,y,k],i)=>{
    const near=E*clamp(1-Math.hypot(x-px,y-py)/max(52,span*.28));
    const flare=max(0,1-Math.abs(i-trail*7)*1.25)*(.32+hot);
    const breath=.5+.5*sin(1.38*t+5.72*i);
    const r=k*size*(5.6+1.55*breath+3*near+3.9*flare);
    const tint=color[i],warm=!(i%2);
    glow(x,y,r*4.5,tint,.09+.075*breath+.13*near);
    glow(x,y,r*1.9,tint,.44+.16*breath+.12*flare);
    glow(x,y,r*.68,'#fff6d4',.93);
    c.save();c.translate(x,y);c.rotate((rand(i+115)-.5)*.64);
    c.globalAlpha=.91;c.fillStyle=warm?'#fff6cc':'#f0faff';
    // Taper each arm with a separate brush curve rather than a perfect cross.
    c.beginPath();c.moveTo(-.06*r,-1.18*r);
    c.quadraticCurveTo(.09*r,-.13*r,.89*r,-.045*r);
    c.quadraticCurveTo(.13*r,.06*r,.035*r,1.09*r);
    c.quadraticCurveTo(-.1*r,.19*r,-.78*r,.08*r);
    c.quadraticCurveTo(-.12*r,-.05*r,-.06*r,-1.18*r);
    c.fill();c.restore();
    dot(x,y,r*.19,'#ffffef',1);
    for(let j=0;j<11;j++){
     const id=i*29+j,theta=rand(id+94)*PI*2;
     const dist=(.8+rand(id+47)*2.6)*(5+near*3+flare*4)*size;
     const a=(.46+.36*sin(id+t*1.8))*(.65+flare*.45);
     dot(x+cos(theta)*dist,y+sin(theta)*dist,.39+.49*rand(id+72),tint,a);
    }
   });
   const u=fract((t+2)/15)*10;
   if(u<1){
    const X=w*.84-u*min(w*.26,320),Y=9+u*min(h*.47,110);
    beam(X,Y,76,1.2,-.36,.62*sin(u*PI));glow(X,Y,5,'#ffdb9e',sin(u*PI));
   }
  }else if(name==='shelf'||name==='music'){
   for(let i=0;i<5;i++)beam(w*(.76+i*.039),-h*.58,h*2.45,(i%2?18:58),2.16-dx*.54+.09*sin(.68*t),.29+.08*sin(i+t));
   for(let i=0;i<35;i++){
    const f=fract(rand(i)+t*.048);
    dot(w*(.38+rand(i*4)*.49)+19*sin(t*.9+i)+dx*110,h*(1-f),.65+rand(i+8)*1.05,'#fff3b2',.86*sin(PI*f));
   }
  }else if(name==='clouds'||name==='coast'){
   if(name==='clouds'){
    const [x,y,W,H]=cover(3);
    glow(x+.357*W,y+.523*H,.024*W,'#ffc667',.35+.29*E+.14*sin(t*2.9));
    glow(x+.441*W,y+.495*H,.038*W,'#ffb340',.17+.13*E+.05*sin(t*2));
    c.save();c.translate(x+.625*W,y+.534*H);c.scale(.34,1);c.rotate(t*7+state.phase);
    for(let blade=0;blade<3;blade++){
     c.rotate(2*PI/3);c.globalAlpha=.78;c.fillStyle='#583428';c.strokeStyle='#ebb369';
     c.beginPath();c.ellipse(0,-W*.022,W*.008,W*.021,0,0,2*PI);c.fill();c.stroke();
    }
    c.restore();dot(x+.625*W,y+.534*H,W*.0035,'#ffc678',1);
   }else glints(w*.28,h*.6,w*.48,h*.24);
   birds(fract(t/19+.16)*(w+160),h*(.24+dy*.42+.055*sin(.72*t)),.82);
   if(name==='coast')for(let i=0;i<4;i++)glow((fract(rand(i)+t*.028)*1.4-.2)*w,h*(.3+i*.18),w*.21,'#fff0cd',.16);
  }else if(name==='morning'){
   const W=w<=820?h*1254/625:w,x=(w-W)*.61;
   const X=x+W*.612,Y=h*.14;
   glow(X,Y,min(84,W*.04),'#ffcc7b',.11+.06*sin(t*2)+.1*E);
   for(let i=0;i<10;i++){
    const f=fract(t*.19+i*.1);
    const u=x+W*(.574+f*.138),v=h*(.26-.068*sin(PI*f));
    dot(u,v,1.8,'#ffffaa',.91*sin(PI*f));glow(u,v,7,'#ffa148',sin(PI*f));
   }
   birds(w*(1.1-fract(t/23+.37)*1.25),h*(.12+.034*sin(t)+dy*.10),w<620?.48:.8);
   for(let i=0;i<15;i++){
    const f=fract(rand(i+3)+t*.11);
    c.save();c.translate(w*(rand(i+7)+f*.12+dx*.18),h*(.99-.37*f)+12*sin(t+i));c.rotate(2*t+i);
    c.globalAlpha=.95*sin(f*PI);c.fillStyle=i%2?'#fff0b6':'#fda152';c.beginPath();c.ellipse(0,0,2.6,5,0,0,PI*2);c.fill();c.restore();
   }
   for(let i=0;i<2;i++)beam(w*(.83+.11*i),-h*.18,1.25*h,22+8*sin(t+i),1.98-dx*.18+.06*sin(t*.47),.085);
   glow(w*(.24+dx*.65+.16*sin(.4*t)),h*.8,320,'#fdaf56',.18);
  }else if(name==='steam'){
   const [x,y,W,H]=cover(506/335);steam(x+W*.584,y+H*.653,.9);
   glow(x+W*.83,y+H*.2,W*.22,'#ffdb70',.32+.3*E+.21*sin(t));
  }else if(name==='draft'){
   const [left,top,W,H]=w<=820?cover(1254/625,.76):[0,0,w,h];
   const step=Number(el.dataset.stepIndex||0);
   const lampX=left+W*.563,lampY=top+H*.5;
   glow(lampX,lampY,W*.1,'#ffa843',.35+.15*sin(2*t)+E*.15);
   glow(left+W*.071,top+H*.553,W*.073,'#ffb65e',.47+.15*sin(2.6*t));
   glow(left+W*.935,top+H*.255,W*.051,'#ffbc76',.66+.29*sin(t*2));
   for(let k=0;k<4;k++){
    const a=k*PI/2+t*.4;
    star(lampX+W*.095*cos(a),lampY+H*.084*sin(a),k===step?7:3,k===step?1:.55);
   }
  }else if(name==='sea'){
   const [x,y,W,H]=cover(1254/307,w<=800 ? .93 : .85,0);
   const X=x+W*.859,Y=y+H*.167;
   const idle=PI-.085+sin(t*.63)*.21,target=Math.atan2(py-Y,px-X);
   const arc=idle+E*Math.atan2(sin(target-idle),cos(target-idle));
   beam(X,Y,min(1250,w*1.16),85,arc,.46+.23*cos(.63*t)+.23*E);
   glow(X,Y,42,'#ffbc54',.6+.37*sin(t*1.26));dot(X,Y,4.7,'#fff6be',.99);
   glints(x+W*.654,y+.642*H,.16*W,.31*H);
  }else if(name==='maple'){
   for(let i=0;i<12;i++){
    const f=fract(rand(i)+.084*t);
    c.save();c.translate(w*(rand(13+i)-.12*f+dx*.36*f)+24*sin(t+i),f*h);c.rotate(i+t*1.6);
    c.fillStyle=i%2?'#ff9447':'#d64229';c.globalAlpha=.9*sin(PI*f);c.beginPath();c.ellipse(0,0,2.9,6,0,0,2*PI);c.fill();c.restore();
   }
  }
  if((name==='sea'||name==='lake'||name==='coast'||name==='whale')&&age<1.4){
   for(let i=0;i<3;i++){
    const u=clamp((age-i*.18)/1.02);
    if(u===0||u===1)continue;
    c.globalAlpha=.85*(1-u);c.strokeStyle='#fff7cd';c.lineWidth=1.6;
    c.beginPath();c.ellipse(state.bx*w,state.by*h,u*80,u*28,0,0,2*PI);c.stroke();
   }
  }
  c.restore();
 }
 const dial=q('.instrument-number'),work=q('#manifesto');
 if(dial&&work){
  const lens=work.querySelector('.manifesto-instrument');
  const steps=Array.from(work.querySelectorAll('.manifesto-step'));
  const number=()=>{
   const i=Number(work.dataset.stepIndex||0);
   dial.textContent=String(1+i).padStart(2,'0');
   lens.setAttribute('aria-label','切换工作步骤，当前为'+steps[i].querySelector('span').textContent);
  };
  lens.addEventListener('click',()=>steps[(Number(work.dataset.stepIndex||0)+1)%steps.length].click());
  listen(lens,'pointermove',e=>{
   if(paused||e.pointerType!=='mouse')return;
   const b=lens.getBoundingClientRect();
   lens.style.setProperty('--glass-x',(e.clientX-b.left)*75/b.width+10+'%');
   lens.style.setProperty('--glass-y',(e.clientY-b.top)*65/b.height+6+'%');
  });
  number();new MutationObserver(number).observe(work,{attributes:true,attributeFilter:['data-step-index']});
 }
 // Short, event-driven strokes only. Never capture a gesture or replace the native pointer.
 const tracer=document.createElement('div');
 tracer.className='flight-feedback';tracer.setAttribute('aria-hidden','true');
 const ink=tracer.appendChild(document.createElement('canvas'));
 ink.width=ink.height=360;ink.style.width=ink.style.height='180px';
 const pen=ink.getContext('2d');
 tracer.hidden=true;document.body.append(tracer);
 let tracing=0,trail=[],bloom=null;
 function stopInk(){
  cancelAnimationFrame(tracing);tracing=0;trail=[];bloom=null;tracer.hidden=true;
 }
 function trace(now){
  tracing=0;
  if(paused||document.hidden||!pen)return stopInk();
  trail=trail.filter(p=>now-p.time<330);
  if(bloom&&now-bloom.time>710)bloom=null;
  const home=bloom||trail[trail.length-1];
  if(!home)return stopInk();
  tracer.hidden=false;tracer.style.transform='translate3d('+(home.x-90)+'px,'+(home.y-90)+'px,0)';
  pen.setTransform(2,0,0,2,0,0);pen.clearRect(0,0,180,180);
  function spark(x,y,r,a,color){
   pen.fillStyle=color;pen.globalAlpha=clamp(a);pen.beginPath();
   for(let i=0;i<8;i++){
    const k=i%2?.32:1;
    pen.lineTo(x+cos(i*PI/4)*r*k,y+sin(i*PI/4)*r*k*1.24);
   }
   pen.fill();
  }
  pen.shadowColor='#d08238';pen.shadowBlur=5;
  trail.forEach((p,i)=>{
   const u=clamp((now-p.time)/330),end=i===trail.length-1;
   spark(p.x-home.x+90,p.y-home.y+90+10*u,end?5:2.7*(1-u),.94*(1-u*u),i%2?'#9fffee':'#ffdf87');
  });
  if(bloom){
   const u=clamp((now-bloom.time)/710),r=9+52*(1-(1-u)**3);
   pen.strokeStyle='#ffd880';pen.lineWidth=1.5;pen.globalAlpha=(1-u)**2;
   pen.beginPath();pen.ellipse(90,90,r,r*.55,-.45,0,PI*2);pen.stroke();
   for(let i=0;i<9;i++){
    const a=i*PI*2/9+u*.37,d=r*(.67+rand(i)*.47);
    spark(90+cos(a)*d,90+sin(a)*d+u*9,6*(1-u)+1,1-u**2,i%3?'#ffe095':'#80f7e2');
   }
  }
  tracing=requestAnimationFrame(trace);
 }
 function point(x,y,press){
  if(paused||document.hidden||!pen)return;
  const time=performance.now();
  if(press)bloom={x,y,time};
  else{
   if(bloom&&Math.hypot(x-bloom.x,y-bloom.y)>64)bloom=null;
   const p=trail[trail.length-1];if(p&&time-p.time<14)return;
   trail.push({x:x+11,y:y+13,time});if(trail.length>12)trail.shift();
  }
  if(!tracing)tracing=requestAnimationFrame(trace);
 }
 listen(document,'pointermove',e=>{if(e.isPrimary)point(e.clientX,e.clientY,false)});
 listen(document,'pointerdown',e=>{if(e.isPrimary&&e.button===0)point(e.clientX,e.clientY,true)});
 listen(document,'click',e=>{
  if(e.detail||!(e.target instanceof Element))return;
  const b=e.target.getBoundingClientRect();point(b.right-10,b.top+10,true);
 });
 listen(document,'pointercancel',stopInk);
 listen(window,'blur',stopInk);

 if(film){
  const rail=document.createElement('div');rail.className='tw-thread';const marker=document.createElement('i');marker.className='route-star';marker.setAttribute('aria-hidden','true');q('#siteHeader').append(rail,marker);
  const progress=()=>root.style.setProperty('--progress',clamp(window.scrollY/max(1,root.scrollHeight-innerHeight)));
  progress();listen(window,"resize",progress);window.addEventListener('scroll',progress,{passive:true});
  toggle.addEventListener('click',()=>{paused=!paused&&!blocked;sync()});
 }
 reduce.addEventListener('change',()=>{paused=reduce.matches;sync()});
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('resize',()=>{for(const s of visible)resize(s)},{passive:true});
 sync();
})();