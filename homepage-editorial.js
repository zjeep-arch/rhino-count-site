/* Shared static/runtime home sections. Content stays in SITE_DATA. */
(function(root){
  'use strict';
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function hero(d){
    const paths=['M2 13h4l3-9 5 16 3-10 2 3h3','M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10','M5 3h14v18l-7-5-7 5z','M3 4h18v13H9l-6 4zM7 9h10M7 13h6'];
    const links=[['notes','SIGNALS','独立观察'],['builds','BUILDS','交互作品'],['picks','PICKS','阅读书签'],['contact','CONTACT','建立联系']];
    return `<div class="container rc-spread">
      <div class="rc-intro">
        <p class="rc-kicker">RHINO COUNT <i></i> AI &amp; BUSINESS</p>
        <h1>在 AI 的噪音里，<br><em>寻找真正重要的变化。</em></h1>
        <p class="rc-deck">AI 大厂从业者，内容与产品的实践者。<br>记录模型、Agent 与商业的变化，也把判断做成可以体验的作品。</p>
        <div class="rc-actions"><a href="#notes">阅读我的观察 <span>↗</span></a><a href="#builds">探索作品 <span>↗</span></a></div>
        <a class="rc-bio" href="#profile"><img src="assets/hero-portrait.jpg" width="37" height="37" alt="">北京大学 · 本科 <i></i> Content × Product × Marketing</a>
      </div>
      <figure class="rc-stage" aria-label="犀牛伯爵数字形象">
        <div class="rc-sculpture">
          <div class="rc-dial" aria-hidden="true"><div></div></div>
          <img class="rc-poster" src="assets/jade.webp" width="1078" height="800" fetchpriority="high" alt="青玉切面与金色双角构成的犀牛雕塑">
          <canvas hidden role="slider" tabindex="0" aria-label="旋转犀牛，拖动或用方向键调整，Home 复位" aria-valuemin="0" aria-valuemax="359" aria-valuenow="0"></canvas>
          <div class="rc-turn" hidden><button data-turn="-1" aria-label="向左转动犀牛">‹</button><button data-turn="0" title="恢复初始角度" aria-label="恢复犀牛初始角度">拖动旋转 · 360°</button><button data-turn="1" aria-label="向右转动犀牛">›</button></div>
        </div>
        <div class="rc-avatar" hidden><video muted loop playsinline preload="none" poster="assets/hero-portrait.jpg" aria-label="犀牛伯爵的数字分身"><source src="${esc(d.hero.motion.src)}" type="video/mp4"></video><a href="#profile">我的八个侧面 ↗</a></div>
        <button class="rc-mode" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9a9 9 0 0 1 16-3l2 3m0-6v6h-6M21 15a9 9 0 0 1-16 3l-2-3m6 0H3v6"/></svg><span>查看数字分身</span></button>
      </figure>
    </div>
    <nav class="container rc-index" aria-label="内容索引">${links.map(([id,en,zh],i)=>`<a href="#${id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[i]}"/></svg><span><small>0${i+1} / ${en}</small>${zh}</span><b aria-hidden="true">↗</b></a>`).join('')}</nav>`;}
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
