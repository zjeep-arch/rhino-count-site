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
  if(s.card)s.layer.style.height=getComputedStyle(s.el,'::before').height;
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
 const stages={'.lake':'lake','#hero-section':'sky','.pf-stage':'lamp','#notes':'skyline','#picks .section-head':'shelf','#builds .section-head':'clouds','#daily':'morning','#daily .daily-cover-visual':'steam','#manifesto':'draft','#contact':'sea','.tw-journal .archive-header':'maple','.tw-shelf .archive-header':'music','.tw-morning .page-header':'coast'};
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
   for(const s of visible)if(s.w&&s.h)paint(s,elapsed);
  }
  tick=requestAnimationFrame(draw);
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
  if(name==='lake'){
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
   const [x,y,W,H]=cover(1.51,.5,.53);
   if(name==='rhino'){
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
   const [x,y,W,H]=cover(2,w<=800 ? .22 : .5,w<=800 ? .5 : .62);
   glow(w*(.56+dx*.48+.07*sin(t*.35)),h*.62,w*.36,'#ff9055',.17+.065*sin(.87*t));
   for(let i=0;i<95;i++){
    const X=x+W*rand(i),Y=y+H*(.796+.14*rand(200+i));
    const a=Math.pow(max(0,sin(t*(.62+rand(85+i))+i*3)),3);
    if(a>.02){glow(X,Y,5,'#ffab55',a*.6);dot(X,Y,.95,'#ffe3a0',a)}
   }
   glow(x+W*.052,y+H*.228,13,'#ff392a',.95*Math.pow(max(0,sin(t*3)),4));
   birds(w*(.38+fract(t/24+.12)*.76),h*(.48+dy*.36+.026*sin(t*.89)),w<600 ? .62 : .88);
   for(let i=0;i<21;i++)dot(w*rand(i*2),h*(.06+rand(i+1)*.32),rand(i)*.95+.28,'#fff5c5',.42+.38*sin(t*1.8+i));
  }else if(name==='lamp'){
   const [x,y,W,H]=cover(764/508,.5,.54);
   const X=x+W*.337,Y=y+H*.472;
   glow(X,Y,W*.115,'#ffbb50',.44+.34*E+.16*sin(t*2.1)+.055*sin(7*t));
   glow(X+dx*W*.35,Y+H*.24+dy*H*.25,W*.185,'#ffb450',.24+.095*sin(t*1.8));
   glow(x+W*.548,y+H*.585,W*.068,'#a9cfff',.16+.10*sin(t*2.6));
   for(let i=0;i<24;i++)dot(x+W*(.64+.27*rand(i+6)),y+H*(.39+.065*rand(i)),1.2,'#ffe296',.45+.42*sin(t+i*5));
   steam(x+W*.176,y+H*.59,min(1.65,w/650));
  }else if(name==='skyline'){
   for(let i=0;i<64;i++){
    const a=.45+.43*sin(t*(1.1+rand(i))+i*4.2),x=rand(500+i)*w,y=rand(180+i)*h*.55;
    dot(x,y,.5+rand(i),i%3?'#fff7d1':'#afcaff',a);
    if(i%7===0)glow(x,y,9,'#ffffff',.48*a);
   }
   if(E>.01){
    for(let i=0;i<7;i++){
     const X=px+(rand(i+10)-.5)*163,Y=py+(rand(i*11)-.5)*96;
     c.beginPath();c.moveTo(px,py);c.lineTo(X,Y);c.lineWidth=.75;c.strokeStyle='#ffddaa';c.globalAlpha=.49*E;c.stroke();
     star(X,Y,3+sin(i+t*3),E);
    }
   }
   const cycle=Math.floor((t+1)/7),u=fract((t+1)/7)*5;
   if(u<1){
    const X=w*(.52+.46*rand(cycle+8))-u*min(w*.4,370),Y=h*.035+u*min(160,h*.35);
    beam(X,Y,120,1.65,-.42,.85*sin(u*PI));glow(X,Y,7,'#ffecd5',sin(u*PI))
   }
  }else if(name==='shelf'||name==='music'){
   for(let i=0;i<5;i++)beam(w*(.76+i*.039),-h*.58,h*2.45,(i%2?18:58),2.16-dx*.54+.09*sin(.68*t),.29+.08*sin(i+t));
   for(let i=0;i<35;i++){
    const f=fract(rand(i)+t*.048);
    dot(w*(.38+rand(i*4)*.49)+19*sin(t*.9+i)+dx*110,h*(1-f),.65+rand(i+8)*1.05,'#fff3b2',.86*sin(PI*f));
   }
  }else if(name==='clouds'||name==='coast'){
   const [x,y,W,H]=cover(764/508);
   if(name==='clouds'){
    glow(x+.575*W,y+.575*H,.09*W,'#ffb340',.32+.37*E+.18*sin(t*2.9));
    c.save();c.translate(x+.81*W,y+.53*H);c.rotate(t*8+state.phase);c.globalAlpha=.46;c.fillStyle='#5d3725';
    c.beginPath();c.ellipse(0,0,W*.008,W*.033,0,0,2*PI);c.fill();c.restore();
   }else glints(w*.28,h*.6,w*.48,h*.24);
   birds(fract(t/19+.16)*(w+160),h*(.24+dy*.42+.055*sin(.72*t)),.82);
   for(let i=0;i<4;i++)glow((fract(rand(i)+t*.028)*1.4-.2)*w,h*(.3+i*.18),w*.21,'#fff0cd',.16);
  }else if(name==='morning'){
   for(let i=0;i<5;i++)beam(w*(.7+.053*i),-h*.72,2.7*h,48+24*sin(i),2.06-dx*.52+.11*sin(t*.47),.36);
   glow(w*(.24+dx*.65+.16*sin(.4*t)),h*.8,320,'#fdaf56',.18);
  }else if(name==='steam'){
   const [x,y,W,H]=cover(506/335);steam(x+W*.584,y+H*.653,.9);
   glow(x+W*.83,y+H*.2,W*.22,'#ffdb70',.32+.3*E+.21*sin(t));
  }else if(name==='draft'){
   c.strokeStyle='#b96e3b';c.lineWidth=1.3;
   for(let i=0;i<3;i++){
    const a=t*.15+i*.77+dx*2.7+dy*1.8;
    c.globalAlpha=.18;c.beginPath();c.arc(w*.8,h*.56,106+i*42,a,a+3.85);c.stroke();
    dot(w*.8+(106+i*42)*cos(a),h*.56+(106+i*42)*sin(a),3,'#b96e3b',.57);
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