// In the margins between chapters, the plane follows the reader's route.
(() => {
 const q=s=>document.querySelector(s), root=document.documentElement, body=document.body;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const hero=q('#hero-section'), film=q('.tw-film video'), toggle=q('#tw-play');
 if(!hero || !film || !toggle) return;
 const sky=q('.tw-sky'), dial=q('.tw-window');
 const sections=Array.from(document.querySelectorAll('main#top > section'));
 const spreads=Array.from(document.querySelectorAll('#builds .section-head,#picks .section-head'));
 const rail=document.createElement('div');
 rail.className='tw-thread';
 q('#siteHeader').append(rail);
 const plane=document.createElement('div');
 plane.className='tw-plane'; plane.setAttribute('aria-hidden','true');
 plane.innerHTML='<svg viewBox="0 0 100 68"><path class="tw-trail" d="M-165 49C-105 90-75 4-111 17S-94 85 22 40"/><path d="M2 19 98 4 42 66 37 36Z" fill="#ff654b" stroke="#ffc2a0" stroke-width="1.25"/><path d="M2 19 98 4 37 36Z" fill="#ffac84"/><path d="M37 36 98 4 48 43 42 66Z" fill="#ac292f"/><path d="M48 43 98 4 64 55Z" fill="#fe8264"/></svg>';
 body.append(plane);
 let paused=reduce.matches, visible=true, frame=0, pointer=0, blocked=false;
 const clamp=t=>Math.min(1,Math.max(0,t));
 function playback(){
  if(document.hidden||!visible||paused){film.pause();return}
  if(!film.getAttribute('src')) film.src=film.dataset.src;
  film.muted=true;
  film.play().then(()=>{blocked=false;if(!paused)toggle.textContent='Ⅱ　暂停动效'}).catch(()=>{if(!paused&&visible&&!document.hidden){blocked=true;toggle.textContent='▷　播放短片'}});
 }
 function layout(){
  frame=0;
  const width=root.clientWidth, height=window.innerHeight, y=window.scrollY;
  const progress=clamp(y/Math.max(1,root.scrollHeight-height));
  root.style.setProperty('--progress',progress);
  body.classList.toggle('tw-end',progress>.94);
  if(paused)return;
  const rect=hero.getBoundingClientRect(), windowBox=dial.getBoundingClientRect();
  const target=height*.49, small=width<=800;
  const boxes=sections.map(section=>section.getBoundingClientRect());
  const anchors=boxes.map(b=>b.top+Math.min(b.height*.4,height*.43));
  let k=0;
  while(k<anchors.length-1 && anchors[k+1]<=target)k++;
  const mix=k===anchors.length-1?0:clamp((target-anchors[k])/Math.max(1,anchors[k+1]-anchors[k]));
  const t=(k+mix),edge=small?11:Math.max(32,(width-1270)/2);
  // Most of the flight stays in the gutters. Cross at a chapter boundary.
  const phase=clamp((mix-.35)*3.33), ease=phase*phase*(3-2*phase);
  let x=edge+(width-2*edge)*(k%2===0?1-ease:ease);
  let py=target+Math.sin(t*Math.PI*2)*height*.13;
  const intro=clamp(y/Math.max(1,rect.height*.63));
  const firstX=windowBox.left+windowBox.width*(small?-.06:.08);
  const firstY=windowBox.top+windowBox.height*(small ? .65 : .86);
  x=firstX+(x-firstX)*intro;
  py=firstY+(py-firstY)*intro;
  const side=k%2===0 && intro>.75?-1:1;
  const scale=1-intro*(small ? .64 : .43);
  const angle=10+Math.sin(t*Math.PI*2)*22;
  plane.style.transform='translate3d('+x+'px,'+py+'px,0) translate(-50%,-50%) scale('+side*scale+','+scale+') rotate('+angle+'deg)';
  plane.style.opacity=String(1-intro*(small ? .35 : .08)-Math.sin(phase*Math.PI)*(small ? .5 : .38));
  if(rect.bottom>0){
   sky.style.setProperty('--lift',Math.min(13,y*.047)+'px');
   sky.style.setProperty('--sw',pointer*8+'px');
  }
  for(const el of spreads){
   const b=el.getBoundingClientRect();
   const dy=(b.top+b.height*.5)/height;
   el.style.setProperty('--drift',(clamp(dy)-.5)*-28+'px');
  }
 }
 function queue(){if(!frame)frame=requestAnimationFrame(layout)}
 function setMotion(off){
  paused=off;
  body.classList.toggle('tw-paused',off);
  plane.hidden=off;
  toggle.setAttribute('aria-pressed',String(off));
  toggle.textContent=off?'▷　播放动效':'Ⅱ　暂停动效';
  playback();queue();
 }
 toggle.addEventListener('click',()=>setMotion(!paused&&!blocked));
 reduce.addEventListener('change',()=>setMotion(reduce.matches));
 document.addEventListener('visibilitychange',playback);
 if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;playback()}).observe(hero);
 hero.addEventListener('pointermove',event=>{if(!paused&&event.pointerType==='mouse'){pointer=event.clientX/root.clientWidth-.5;queue()}},{passive:true});
 window.addEventListener('resize',queue,{passive:true});
 window.addEventListener('scroll',queue,{passive:true});
 if('ResizeObserver' in window)new ResizeObserver(queue).observe(q('#top'));
 setMotion(paused);
})();
