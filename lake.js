/* A self-contained, swipeable reading desk. Painting runs on the site's visible-scene clock. */
(() => {
 'use strict';
 const stage=document.querySelector('.lake');
 if(!stage)return;
 const disk=stage.querySelector('.lake-disk'), display=stage.querySelector('.lake-glass');
 const grid=document.querySelector('.reading-grid'),mode=document.getElementById('desk-mode');
 if(!mode||!grid||!grid.children.length)return;
 const cards=[...grid.querySelectorAll('.reading-card')];
 const pages=[],dots=[];
 function showDesk(open){
  if(open&&!pages.length){
   cards.forEach((card,i)=>{
    const article=document.createElement('article'),meta=document.createElement('small');
    meta.textContent=card.querySelector('.reading-meta').textContent;
    const title=card.querySelector('h3').cloneNode(true),summary=card.querySelector('p').cloneNode(true);
    const link=document.createElement('a');link.href=card.href;link.textContent='阅读全文 ↗';
    article.append(meta,title,summary,link);
    article.hidden=i!==0;pages.push(article);stage.querySelector('.lake-label').append(article);
    const dot=document.createElement('button');dot.type='button';dot.dataset.page=i;
    dot.setAttribute('aria-label','查看 '+title.textContent);dot.setAttribute('aria-current',String(i===0));
    stage.querySelector('[data-step="1"]').before(dot);dots.push(dot);
   });
   display.querySelector('b').textContent='01 / '+String(cards.length).padStart(2,'0');
  }
  stage.hidden=!open;grid.hidden=open;
  mode.textContent=open?'卡片模式':'软盘模式';
  mode.setAttribute('aria-expanded',String(open));
 }
 // Progressive enhancement: leave the pre-rendered links intact without JavaScript.
 showDesk(true);
 mode.hidden=false;
 mode.addEventListener('click',()=>showDesk(stage.hidden));
 const ctx=display.querySelector('canvas').getContext('2d');
 const still=()=>document.body.classList.contains('tw-paused')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 let index=0, drag, flip, suppress=0;
 const skies=['#00414b','#624049','#264473','#214756','#4c3564','#61424b','#254777','#135049'];
 const moon=['#ffdc87','#ffb379','#a9e3ff','#bffff4','#ffc6c6','#fee888','#fffada','#ffd68a'];
 // Pixel nightscape and a little walking capybara, hand plotted at 144 × 88.
 function render(t=0,x=.5,y=.5,energy=0){
  if(!ctx)return;
  function rect(color,a,b,w,h){ctx.fillStyle=color;ctx.fillRect(Math.round(a),Math.round(b),w,h)}
  rect(skies[index],0,0,144,88);
  const gold=moon[index],m=115-index*4;
  for(let i=0;i<28;i++)rect(i%3?'#a2ccd4':gold,(i*67+index*3)%143,20+(i*11)%29,1,Math.sin(i+t*2)>.89?2:1);
  for(let k=-8;k<=8;k++){
   const d=Math.floor(Math.sqrt(69-k*k));
   rect(gold,m-d,17+k,2*d,1);
  }
  for(let i=0;i<144;i+=2){
   const j=i+index*24;
   rect('#347079',i,48+9*Math.sin(j*.06)+5*Math.cos(j*.13),2,44);
   rect('#163d4d',i,56+7*Math.cos(j*.09),2,40);
  }
  rect('#51918c',0,64,144,24);
  for(let i=0;i<11;i++)rect(gold,m-7+6*Math.sin(t*2+i*2),65+2*i,6+i%6,1);
  rect('#14373c',0,77,144,11);
  for(let i=0;i<32;i++)rect(i%2?'#509678':'#2d6858',i*5,74+i%5,2,5);
  const left=30+index*6+energy*(x-.5)*34, top=48+Math.floor(Math.sin(t*2));
  ctx.save();ctx.translate(Math.round(left),top);
  const fur='#d58b4a',ink='#3c2528';
  rect(ink,3,22,7,7);rect(ink,23,22,7,7);
  rect(fur,0,10,29,14);rect(fur,3,7,26,17);rect(fur,16,2,18,18);rect(fur,14,5,23,15);
  rect(ink,17,0,5,5);rect('#ffca79',21,2,12,2);rect('#ffca79',3,7,11,2);
  rect('#975540',29,10,11,9);rect(ink,37,10,4,3);rect(ink,26,8,3,t%4<.18?1:3);
  rect('#ffac82',20,12,5,2);
  ctx.restore();
  const flyX=left+47+energy*8*Math.sin(t*2),flyY=36+5*Math.sin(t*3)+energy*20*(y-.5);
  rect(gold,flyX-2,flyY,5,1);rect(gold,flyX,flyY-2,1,5);
 }
 stage.paintScreen=render;
 render();
 function show(i,offset=0){
  const to=(i+pages.length)%pages.length;
  const focus=pages[index].contains(document.activeElement);
  const direction=i<index?-1:1;
  if(to!==index&&!still())stage.dispatchEvent(new Event('diskchange'));
  index=to;
  pages.forEach((page,n)=>{page.hidden=n!==index;dots[n].setAttribute('aria-current',String(n===index))});
  display.querySelector('b').textContent=String(index+1).padStart(2,'0')+' / '+String(pages.length).padStart(2,'0');
  if(focus)pages[index].querySelector('a').focus({preventScroll:true});
  render();
  flip?.cancel();
  if(still()||!disk.animate)return;
  flip=disk.animate([
   {transform:'translateX('+offset+'px)'},
   {transform:'translate(0,-5%) rotate('+direction*3+'deg)',offset:.4},
   {transform:'none'}
  ],{duration:410,easing:'cubic-bezier(.17,.72,.24,1)'});
 }
 stage.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  show(e.key==='Home'?0:e.key==='End'?pages.length-1:index+(e.key==='ArrowRight'?1:-1));
 });
 stage.addEventListener('click',e=>{
  if(e.detail && performance.now()<suppress){e.preventDefault();return}
  const b=e.target.closest('button');
  if(b)show(b.hasAttribute('data-page')?Number(b.dataset.page):index+Number(b.dataset.step));
  else if(e.target.closest('.lake-pc,.lake-disk')&&!e.target.closest('a'))show(index+1);
 },true);
 stage.addEventListener('dragstart',e=>e.preventDefault());
 stage.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||e.target.closest('button'))return;
  drag={x:e.clientX,y:e.clientY,id:e.pointerId};suppress=0;
 });
 stage.addEventListener('pointermove',e=>{
  if(e.pointerId!==drag?.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.locked && (Math.abs(dx)<9||Math.abs(dx)<Math.abs(dy)*1.4))return;
  if(!drag.locked){
   drag.locked=true;
   if(stage.hasPointerCapture(e.pointerId)===false && e.buttons)stage.setPointerCapture(e.pointerId);
  }
  drag.offset=Math.tanh(dx/130)*56;
  if(!still())disk.style.transform='translateX('+drag.offset+'px)';
 });
 function finish(e){
  if(drag?.id!==e.pointerId)return;
  const d=drag;drag=null;disk.style.transform='';
  if(!d.locked)return;
  suppress=performance.now()+360;
  const dx=e.clientX-d.x;
  if(e.type==='pointerup' && Math.abs(dx)>34)show(index+(dx<0?1:-1),d.offset);
 }
 for(const type of ['pointercancel','pointerup','lostpointercapture'])stage.addEventListener(type,finish);
 stage.addEventListener('pointerleave',e=>{if(!drag?.locked)drag=null});
 new MutationObserver(()=>{if(still())flip?.cancel()}).observe(document.body,{attributes:true,attributeFilter:['class']});
})();
