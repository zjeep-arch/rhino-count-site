/* Shared static/runtime home sections. Content stays in SITE_DATA. */
(function(root){
  'use strict';
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function hero(d){return `<div class="tw-sky">
   <div class="tw-window">
    <button type="button" class="post-plane" aria-label="再飞一次纸飞机" title="再飞一次" disabled><svg viewBox="0 0 100 68" aria-hidden="true"><path d="M2 19 98 4 42 66 37 36Z" fill="#ff654b" stroke="#ffc2a0" stroke-width="1.25"/><path d="M2 19 98 4 37 36Z" fill="#ffac84"/><path d="M37 36 98 4 48 43 42 66Z" fill="#ac292f"/><path d="M48 43 98 4 64 55Z" fill="#fe8264"/></svg></button>
    <a class="tw-film" href="#profile" aria-label="了解犀牛伯爵">
     <img src="assets/letter-smile.webp" alt="犀牛伯爵坐在窗边的书桌前，抬头微笑" width="480" height="392" fetchpriority="high">
     <video muted loop playsinline preload="none" aria-hidden="true" data-src="assets/letter-daydream.mp4"></video>
     <canvas width="480" height="392" aria-hidden="true"></canvas>
     <span class="tw-offer" aria-hidden="true"></span>
    </a>
    <img class="tw-desk" width="1000" height="666" src="assets/window-desk.webp" alt="" fetchpriority="high">
    <svg class="cup-vapor" aria-hidden="true" viewBox="0 0 48 90" fill="none"><defs><linearGradient id="steam-light" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#fff5cf" stop-opacity=".78"/><stop offset="1" stop-color="#fff5cf" stop-opacity="0"/></linearGradient></defs><g stroke="url(#steam-light)" stroke-width="2.5" stroke-linecap="round"><path d="M20 89C35 64 3 57 20 33S26 13 17 2"/><path d="M28 89C17 66 44 49 30 32S29 14 35 6"/></g></svg>
    <button class="tw-coffee" type="button" aria-label="请我喝咖啡" aria-pressed="false" disabled><span aria-live="polite">来杯咖啡？</span></button>
   </div>
  </div><div class="tw-shade" aria-hidden="true"></div>
  <div class="container tw-scene">
   <div class="tw-intro">
    <div class="tw-label">RHINO COUNT <i></i> 北京来信</div>
    <h1>在 AI 的噪音里，<br><em>寻找真正重要的变化。</em></h1>
    <p>AI 大厂从业者，内容与产品的实践者。<br>记录模型、Agent 与商业的变化，也把判断做成可以体验的作品。</p>
    <div class="tw-actions"><a href="#signals-reading">阅读我的观察 <span>↗</span></a><a href="#builds">探索作品 <span>→</span></a></div>
   </div>
  </div>
  <div class="container tw-bottom"><a href="#profile">向下探索 <span aria-hidden="true">↓</span></a><button type="button" id="tw-play" aria-pressed="false">Ⅱ　暂停动效</button></div>`;}
  function daily(d){
    const x=d.daily;
    const latest=x.latest&&x.latest[0];
    const compactTitle=value=>{const title=String(value??'').replace(/\s*[|｜]\s*20\d{2}年.*$/,'').trim();return title==='AI大模型及安全动态日报'?'AI 大模型与安全动态':title;};
    const events=[
      {month:'NOV',days:'12—13',name:'SGLang Summit',place:'Fort Mason · San Francisco',end:'2026-11-13',url:'https://www.nvidia.com/en-us/events/sglang-summit/'},
      {month:'NOV—DEC',days:'30—04',name:'AWS re:Invent',place:'Las Vegas · Cloud & AI',end:'2026-12-04',url:'https://aws.amazon.com/events/reinvent/'},
      {month:'JAN 2027',days:'06—09',name:'CES 2027',place:'Las Vegas · AI, robotics & more',end:'2027-01-09',url:'https://www.ces.tech/attend/registration-notification'}
    ];
    const eventHtml=events.map(e=>'<li class="daily-event" data-end="'+esc(e.end)+'"><a href="'+esc(e.url)+'" target="_blank" rel="noopener"><span class="daily-event-date"><small>'+esc(e.month)+'</small><strong>'+esc(e.days)+'</strong></span><span class="daily-event-copy"><strong>'+esc(e.name)+'</strong><span>'+esc(e.place)+'</span></span><span class="daily-event-arrow" aria-hidden="true">↗</span></a></li>').join('');
    const latestHtml='<div id="dailyLatestBox"><a class="daily-latest" href="'+esc(latest?latest.href:'ai-daily/')+'"><span class="daily-cover-visual" aria-hidden="true"><span class="daily-cover-title">DAILY<br>SIGNALS</span><svg viewBox="0 0 240 150" focusable="false"><path d="M0 112 38 84 73 101 112 45 145 68 190 30 240 49"/><path d="M0 129 38 101 73 118 112 62 145 85 190 47 240 66"/><path d="M0 145 38 117 73 134 112 78 145 101 190 63 240 82"/><circle cx="190" cy="30" r="14"/><circle cx="190" cy="30" r="3"/></svg><span class="daily-cover-number">FIELD NOTE&nbsp; / &nbsp;08:00</span></span><span class="daily-latest-copy"><span class="daily-latest-label"><i aria-hidden="true"></i> '+esc(latest&&latest.tag?latest.tag:'LATEST BRIEF')+'</span><strong>'+esc(latest?compactTitle(latest.title):'浏览 AI 早报档案')+'</strong><span class="daily-latest-summary">'+esc(latest?latest.desc:'打开日报档案，查看最新一期 AI 动态与产业观察。')+'</span><span class="daily-latest-cta">阅读本期 <b aria-hidden="true">↗</b></span></span></a></div>';
    const markup='<div class="container"><header class="daily-desk-head"><div><span class="daily-kicker"><i aria-hidden="true"></i> AI MORNING BRIEF · 日报</span><p>一页读完昨夜的变化，也看看接下来行业将在哪里相遇。</p></div><span class="daily-desk-index">FIELD NOTES&nbsp; / &nbsp;NORTH AMERICA</span></header><div class="daily-desk-grid"><div class="daily-desk-intro"><span class="daily-intro-index">THE DAILY EDITION&nbsp; · &nbsp;08:00</span><h2><span class="daily-headline-line">给信息做减法，</span><span class="daily-headline-line daily-headline-accent">给判断留时间。</span></h2><p>从模型、产品到资本与产业，把昨夜最值得关注的变化压缩成一份早间速览。少一点追逐，多一点理解。</p><a class="daily-all-link" href="'+esc(x.href)+'">进入日报档案 <span aria-hidden="true">↗</span></a><div class="daily-index-note"><span>01</span><span>NEWS → CONTEXT → JUDGMENT</span><span class="daily-index-rule"></span></div></div><div class="daily-desk-sheet"><div class="daily-sheet-masthead"><span>RHINO COUNT&nbsp; / &nbsp;DISPATCH</span><span>VOL. 01&nbsp; — &nbsp;AI &amp; INDUSTRY</span></div>'+latestHtml+'<details class="daily-events"><summary class="daily-events-toggle"><span class="daily-events-heading"><span>UP NEXT&nbsp; / &nbsp;UNITED STATES &amp; CANADA</span><strong><span class="daily-events-closed">查看北美 AI 活动</span><span class="daily-events-open">收起活动</span></strong></span><span class="daily-event-count" data-daily-event-count aria-label="即将举行的活动数量">03</span><span class="daily-events-toggle-icon" aria-hidden="true">+</span></summary><div class="daily-events-panel"><ol class="daily-event-list" aria-label="北美即将举行的 AI 与科技活动">'+eventHtml+'</ol><p class="daily-event-footnote">日期按活动当地日历显示 · 点击查看官方信息</p></div></details></div></div></div>';
    return markup;
  }
  function reading(d){return `<div class="container editorial-reading"><div class="reading-heading"><div><span class="label">SIGNALS · 观察</span><h2>从一篇文章开始。</h2></div><a class="editorial-textlink" href="notes/">全部观察 ↗</a></div><div class="reading-grid">${d.journal.notes.slice(0,3).map((n,i)=>`<a class="reading-card" href="${esc(n.href)}"><span class="reading-meta">${i===0?'START HERE · 关于这个名字':esc(n.cat+' / '+n.num)}</span><h3>${esc(n.title)}</h3><p>${esc(n.excerpt)}</p><span class="reading-link">阅读全文 ↗</span></a>`).join('')}</div></div>`;}
  root.RhinoEditorial={hero,daily,reading};
})(typeof window!=='undefined'?window:globalThis);
