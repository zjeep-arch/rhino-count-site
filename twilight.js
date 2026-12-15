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
 function playVideo(){
  if(!film)return;
  if(!inView||paused||document.hidden){film.pause();return}
  if(!film.getAttribute('src'))film.src=film.dataset.src;
  film.muted=true;
  film.play().then(()=>{blocked=false;if(!paused)toggle.textContent='Ⅱ　暂停动效'}).catch(()=>{
   if(inView&&!paused&&!document.hidden){blocked=true;toggle.textContent='▷　播放短片'}
  });
 }
 function launch(){
  if(!plane||paused||!inView||!plane.animate)return;
  flown=true;
  route?.cancel();
  // One banked flight within the portrait margin. No flight over the text.
  const unit=plane.parentElement.offsetWidth/100;
  const frames=Array.from({length:51},(_,i)=>{
   const t=i/50,u=1-t,x=unit*(-30*u*u*u+18*u*u*t-78*u*t*t);
   const y=unit*(-72*u*u*u-237*u*u*t-6*u*t*t);
   const bank=sin(PI*t);
   return {transform:'translate('+x+'px,'+y+'px) rotate('+(7+59*bank-18*cos(t*PI*2)*u)+'deg) scale('+(1-.56*u)+','+(1-.56*u-.29*bank)+')',opacity:clamp(t*7)};
  });
  route=plane.animate(frames,{duration:3000,easing:'cubic-bezier(.18,.58,.34,1)',iterations:1});
 }
 plane?.addEventListener('click',launch);
 function sync(){
  playVideo();
  if(route?.playState==='running'&&(paused||!inView||document.hidden))route.pause();
  if(!paused&&inView&&!document.hidden){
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
  const w=s.layer.clientWidth,h=s.layer.clientHeight;
  if(!w||!h)return;
  const density=min(window.devicePixelRatio||1,1.5,1500/w,1300/h);
  s.layer.width=Math.round(w*density);s.layer.height=Math.round(h*density);
  Object.assign(s,{w,h});
  s.c.setTransform(density,0,0,density,0,0);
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
 const stages={'#hero-section':'sky','.pf-stage':'lamp','#notes':'skyline','#picks .section-head':'shelf','#builds .section-head':'clouds','#daily':'morning','#daily .daily-cover-visual':'steam','#manifesto':'draft','#contact':'sea','.tw-journal .archive-header':'maple','.tw-shelf .archive-header':'music','.tw-morning .page-header':'coast'};
 for(const [selector,name] of Object.entries(stages)){
  const el=q(selector);
  if(!el)continue;
  const layer=document.createElement('canvas');layer.className='scene-light';layer.setAttribute('aria-hidden','true');
  const c=layer.getContext('2d');if(!c)continue;
  el.append(layer);
  const s={name,el,layer,c};scenes.push(s);sizeObserver?.observe(el);
  if(observer)observer.observe(el);else {visible.add(s);resize(s);if(name==='sky')inView=true}
 }
 function draw(time){
  tick=0;
  if(paused||document.hidden||!visible.size)return;
  if(!last||time-last>=39){
   elapsed+=last?min(time-last,75)*.001:0;last=time;
   for(const s of visible)if(s.w&&s.h)paint(s,elapsed);
  }
  tick=requestAnimationFrame(draw);
 }
 function paint({c,w,h,name},t){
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
    c.beginPath();c.moveTo(x+i*5*s,y-rise);
    c.bezierCurveTo(x+16*s,y-rise-10*s,x-10*s,y-rise-14*s,x+sin(t+i)*11*s,y-rise-27*s);c.stroke();
   }
  }
  if(name==='sky'){
   const [x,y,W,H]=cover(2,w<=800 ? .22 : .5,w<=800 ? .5 : .62);
   glow(w*(.56+.07*sin(t*.35)),h*.62,w*.36,'#ff9055',.17+.065*sin(.87*t));
   for(let i=0;i<95;i++){
    const X=x+W*rand(i),Y=y+H*(.796+.14*rand(200+i));
    const a=Math.pow(max(0,sin(t*(.62+rand(85+i))+i*3)),3);
    if(a>.02){glow(X,Y,5,'#ffab55',a*.6);dot(X,Y,.95,'#ffe3a0',a)}
   }
   glow(x+W*.052,y+H*.228,13,'#ff392a',.95*Math.pow(max(0,sin(t*3)),4));
   birds(w*(.38+fract(t/24+.12)*.76),h*(.48+.026*sin(t*.89)),w<600 ? .62 : .88);
   for(let i=0;i<21;i++)dot(w*rand(i*2),h*(.06+rand(i+1)*.32),rand(i)*.95+.28,'#fff5c5',.42+.38*sin(t*1.8+i));
  }else if(name==='lamp'){
   const [x,y,W,H]=cover(764/508,.5,.54);
   const X=x+W*.337,Y=y+H*.472;
   glow(X,Y,W*.115,'#ffbb50',.44+.16*sin(t*2.1)+.055*sin(7*t));
   glow(X,Y+H*.24,W*.185,'#ffb450',.24+.095*sin(t*1.8));
   glow(x+W*.548,y+H*.585,W*.068,'#a9cfff',.16+.10*sin(t*2.6));
   for(let i=0;i<24;i++)dot(x+W*(.64+.27*rand(i+6)),y+H*(.39+.065*rand(i)),1.2,'#ffe296',.45+.42*sin(t+i*5));
   steam(x+W*.176,y+H*.59,min(1.65,w/650));
  }else if(name==='skyline'){
   for(let i=0;i<64;i++){
    const a=.45+.43*sin(t*(1.1+rand(i))+i*4.2),x=rand(500+i)*w,y=rand(180+i)*h*.55;
    dot(x,y,.5+rand(i),i%3?'#fff7d1':'#afcaff',a);
    if(i%7===0)glow(x,y,9,'#ffffff',.48*a);
   }
   const cycle=Math.floor((t+1)/7),u=fract((t+1)/7)*5;
   if(u<1){
    const X=w*(.52+.46*rand(cycle+8))-u*min(w*.4,370),Y=h*.035+u*min(160,h*.35);
    beam(X,Y,120,1.65,-.42,.85*sin(u*PI));glow(X,Y,7,'#ffecd5',sin(u*PI))
   }
  }else if(name==='shelf'||name==='music'){
   for(let i=0;i<5;i++)beam(w*(.76+i*.039),-h*.58,h*2.45,(i%2?18:58),2.16+.09*sin(.68*t),.29+.08*sin(i+t));
   for(let i=0;i<35;i++){
    const f=fract(rand(i)+t*.048);
    dot(w*(.38+rand(i*4)*.49)+19*sin(t*.9+i),h*(1-f),.65+rand(i+8)*1.05,'#fff3b2',.86*sin(PI*f));
   }
  }else if(name==='clouds'||name==='coast'){
   const [x,y,W,H]=cover(764/508);
   if(name==='clouds'){
    glow(x+.575*W,y+.575*H,.09*W,'#ffb340',.32+.18*sin(t*2.9));
    c.save();c.translate(x+.81*W,y+.53*H);c.rotate(t*8);c.globalAlpha=.46;c.fillStyle='#5d3725';
    c.beginPath();c.ellipse(0,0,W*.008,W*.033,0,0,2*PI);c.fill();c.restore();
   }else glints(w*.28,h*.6,w*.48,h*.24);
   birds(fract(t/19+.16)*(w+160),h*(.24+.055*sin(.72*t)),.82);
   for(let i=0;i<4;i++)glow((fract(rand(i)+t*.028)*1.4-.2)*w,h*(.3+i*.18),w*.21,'#fff0cd',.16);
  }else if(name==='morning'){
   for(let i=0;i<5;i++)beam(w*(.7+.053*i),-h*.72,2.7*h,48+24*sin(i),2.06+.11*sin(t*.47),.36);
   glow(w*(.24+.16*sin(.4*t)),h*.8,320,'#fdaf56',.18);
  }else if(name==='steam'){
   const [x,y,W,H]=cover(506/335);steam(x+W*.584,y+H*.653,.9);
   glow(x+W*.83,y+H*.2,W*.22,'#ffdb70',.32+.21*sin(t));
  }else if(name==='draft'){
   c.strokeStyle='#b96e3b';c.lineWidth=1.3;
   for(let i=0;i<3;i++){
    const a=t*.15+i*.77;
    c.globalAlpha=.18;c.beginPath();c.arc(w*.8,h*.56,106+i*42,a,a+3.85);c.stroke();
    dot(w*.8+(106+i*42)*cos(a),h*.56+(106+i*42)*sin(a),3,'#b96e3b',.57);
   }
  }else if(name==='sea'){
   const [x,y,W,H]=cover(1254/307,w<=800 ? .93 : .85,0);
   const X=x+W*.859,Y=y+H*.167;
   beam(X,Y,min(1080,w*.88),85,PI-.085+sin(t*.63)*.21,.46+.23*cos(.63*t));
   glow(X,Y,42,'#ffbc54',.6+.37*sin(t*1.26));dot(X,Y,4.7,'#fff6be',.99);
   glints(x+W*.654,y+.642*H,.16*W,.31*H);
  }else if(name==='maple'){
   for(let i=0;i<12;i++){
    const f=fract(rand(i)+.084*t);
    c.save();c.translate(w*(rand(13+i)-.12*f)+24*sin(t+i),f*h);c.rotate(i+t*1.6);
    c.fillStyle=i%2?'#ff9447':'#d64229';c.globalAlpha=.9*sin(PI*f);c.beginPath();c.ellipse(0,0,2.9,6,0,0,2*PI);c.fill();c.restore();
   }
  }
  c.restore();
 }
 if(film){
  const rail=document.createElement('div');rail.className='tw-thread';q('#siteHeader').append(rail);
  const progress=()=>root.style.setProperty('--progress',clamp(window.scrollY/max(1,root.scrollHeight-innerHeight)));
  progress();window.addEventListener('scroll',progress,{passive:true});
  toggle.addEventListener('click',()=>{paused=!paused&&!blocked;sync()});
 }
 reduce.addEventListener('change',()=>{paused=reduce.matches;sync()});
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('resize',()=>{for(const s of visible)resize(s)},{passive:true});
 sync();
})();