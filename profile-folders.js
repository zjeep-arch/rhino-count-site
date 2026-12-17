/* Independently implemented folder and disk interactions. Content stays in data.js. */
(function (root) {
  'use strict';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const colors = ['#4b7466','#66776f','#a98754','#9b5f4c','#647d76','#866d5a','#737665','#aa7055'];
  const identityKeys = ['主理人','学历','勋章','履历','关注','能力','坐标','频道'];
  const identities = data => identityKeys.map(k => data.profile.cells.find(c => c.k === k)).filter(Boolean);
  function profile(data) {
    const items = identities(data);
    return `<div class="pf-stage" aria-label="犀牛伯爵的八个侧面">
      <div class="pf-room" aria-hidden="true"></div>
      <div class="pf-intro"><h2>你好，我是犀牛伯爵。</h2>
        <p>我在 AI 行业做产品市场，也写下对模型、智能体和科技商业的观察。</p>
        <ul><li>北大校友</li><li>AI 从业者</li><li>内容创作者</li></ul>
      </div>
      <div class="pf-files" id="identity-files" inert>
      ${items.map((c,i)=>{
        const href=c.href;
        const tag=href?'a':'button';
        return `<${tag} class="pf-file" ${href?`href="${esc(href)}"`:'type="button" aria-expanded="false"'} data-profile-file="${i}" style="--col:${i%4};--row:${Math.floor(i/4)};--mobile-col:${i%2};--mobile-row:${Math.floor(i/2)};--i:${i};--tone:${colors[i]};--angle:${[-3,2,-2,3,2,-3,3,-2][i]}deg" aria-label="${esc(c.k)}：${esc(c.v)}"><span class="pf-paper" aria-hidden="true"><span class="pf-number">${String(i+1).padStart(2,'0')}</span></span><span class="pf-front"><b>${esc(c.k)}</b><span>${esc(c.v)}${c.k==='频道'?' ↗':''}</span></span></${tag}>`;
      }).join('')}
      </div>
      <div class="pf-root">
        <button class="pf-root-front" type="button" aria-expanded="false" aria-controls="identity-files"><b>犀牛伯爵</b><span>八张明信片</span></button>
      </div>
      <p class="pf-instruction" aria-live="polite">点击或向上拖动，打开明信片匣</p>
    </div>`;
  }
  function init(data) {
    const profileEl = document.getElementById('profile');
    profileEl.innerHTML = profile(data);
    const scene = profileEl.querySelector('.pf-stage');
    const master = profileEl.querySelector('.pf-root-front');
    const rootFolder = profileEl.querySelector('.pf-root');
    const files = profileEl.querySelector('.pf-files');
    // CSS animations stop outside the viewport; no continuous JavaScript render loop.
    const visibility = new IntersectionObserver(([entry]) => scene.classList.toggle('is-visible', entry.isIntersecting));
    visibility.observe(scene);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let opened = false;
    function setOpen(value) {
      opened=value;
      master.setAttribute('aria-expanded',String(opened));
      scene.classList.toggle('is-open',opened);
      files.inert=!opened;
      master.querySelector('span').textContent=opened?'点击收起':'八张明信片';
      if(scene.getBoundingClientRect().top < -64 || scene.getBoundingClientRect().top > innerHeight*.3){
        scene.scrollIntoView({block:'start',behavior:motion.matches||document.body.classList.contains('tw-paused')?'instant':'smooth'});
      }
      profileEl.querySelector('.pf-instruction').textContent=opened?'点选明信片，或点击木匣收起':'点击或向上拖动，打开明信片匣';
      if(!opened) files.querySelectorAll('.is-extracted').forEach(el=>{el.classList.remove('is-extracted');el.setAttribute('aria-expanded','false');});
    }
    let startY=null,dragY=0,ignoreClick=false;
    master.addEventListener('pointerdown',e=>{if(e.button!==0)return;ignoreClick=false;startY=e.clientY;dragY=0;master.setPointerCapture(e.pointerId);});
    master.addEventListener('pointermove',e=>{if(startY===null)return;dragY=e.clientY-startY;rootFolder.style.setProperty('--pull',Math.max(-48,Math.min(30,dragY))+'px');});
    master.addEventListener('pointerup',()=>{if(startY===null)return;if(Math.abs(dragY)>20){setOpen(dragY<0);ignoreClick=true;}startY=null;rootFolder.style.removeProperty('--pull');});
    master.addEventListener('pointercancel',()=>{startY=null;rootFolder.style.removeProperty('--pull');});
    master.addEventListener('click',e=>{if(ignoreClick&&e.detail){ignoreClick=false;return;}setOpen(!opened);});
    files.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{for(const other of files.querySelectorAll('.is-extracted'))if(other!==button){other.classList.remove('is-extracted');other.setAttribute('aria-expanded','false')}
      const selected=button.classList.toggle('is-extracted');button.setAttribute('aria-expanded',String(selected));}));
    scene.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened){setOpen(false);master.focus();}});
  }
  root.RhinoProfile={profile,init};
})(typeof window!=='undefined'?window:globalThis);
