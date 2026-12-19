// Build the public search surface from published stories only. No network or npm dependencies.
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const write=(p,s)=>{if(s!==read(p))fs.writeFileSync(p,s)};
const origin='https://rhinocount.cn/';
const url=p=>new URL(p,origin).href;
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const plain=s=>s?.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().replaceAll('&quot;','"').replaceAll('&amp;','&')||'';
const ld=obj=>'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...obj}).replaceAll('<','\\u003c')+'</script>';
const author={'@type':'Person',name:'犀牛伯爵',url:origin};
const sandbox={window:{}};
vm.runInNewContext(read('data.js'),sandbox);
vm.runInNewContext(read('homepage-editorial.js'),sandbox);
const {picks}=sandbox.window.SITE_DATA;
const editorial=sandbox.window.RhinoEditorial;
const journal={notes:editorial.notes(sandbox.window.SITE_DATA)};
const reports=JSON.parse(read('ai-daily/feed.json')).articles.map(a=>({...a,file:(a.url||a.href).split('/').pop()})).sort((a,b)=>b.file.localeCompare(a.file));
const info=new Map([...journal.notes.map(n=>[n.href,n]),...reports.map(a=>['ai-daily/'+a.file,a])]);
const edit=(s,pattern,fn)=>{
 if(!pattern.test(s))throw Error('Template changed: '+pattern);
 return s.replace(pattern,fn);
};
const meta=(s,key)=>s.match(/<meta\b[^>]*>/gi)?.find(t=>t.includes('"'+key+'"')||t.includes("'"+key+"'"))?.match(/\bcontent=(["'])(.*?)\1/i)?.[2];
function decorate(path,html,article=false){
 const issue=article&&path.startsWith('ai-daily/');
 // Replace legacy top-level BlogPosting/Article entries, preserving unrelated JSON-LD.
 let prior={};
 if(issue)html=html.replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>\s*/gi,(tag,json)=>{
   if(!/"@type"\s*:\s*"(?:Article|NewsArticle|BlogPosting|TechArticle)"/.test(json))return tag;
   const node=JSON.parse(json);
   if(!['Article','NewsArticle','BlogPosting','TechArticle'].includes(node['@type']))return tag;
   prior=node;
   return '';
 });
 html=html.replace(/assets\/letterpress\.css\?v=[\w-]+/g,'assets/letterpress.css?v=night44');
 let seenCanonical=false;
 html=html.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi,()=>{
  if(seenCanonical)return '';
  seenCanonical=true;
  return '<link rel="canonical" href="'+url(path)+'">';
 }).replace(/<meta\b[^>]*\bcontent=(["'])\s*\1[^>]*>/gi,t=>/(?:name|property)=["'](?:description|viewport|og:[\w:]+|twitter:\w+)["']/i.test(t)?'':t);
 const head=html.split(/<\/head>/i)[0], link=url(path);
 const title=plain(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1])||info.get(path)?.title;
 if(!title)throw Error('Missing title '+path);
 const desc=plain(meta(head,'description'))||info.get(path)?.excerpt||
  [...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(m=>plain(m[1])).find(t=>t.length>32)?.slice(0,150)||title;
 const image=meta(head,'og:image')||url('og-image.jpg');
 const date=path.match(/\/(\d{4}-\d\d-\d\d)/)?.[1]||head.match(/"datePublished"\s*:\s*"(\d{4}-\d\d-\d\d)/)?.[1];
 const tags=[];
 if(article&&!head.includes('assets/letterpress.css'))tags.push('<link rel="stylesheet" href="../assets/letterpress.css?v=night44">');
 if(!/rel=["']canonical["']/i.test(head))tags.push('<link rel="canonical" href="'+link+'">');
 if(!article&&!head.includes('application/rss+xml'))tags.push('<link rel="alternate" type="application/rss+xml" href="'+url('rss.xml')+'" title="犀牛伯爵 RSS">');
 for(const [key,value] of Object.entries({viewport:'width=device-width,initial-scale=1',description:desc,
  'og:type':article?'article':'website','og:title':title,'og:description':desc,'og:image':image,'og:url':link,'og:site_name':'犀牛伯爵',
  'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':desc,'twitter:image':image})){
  if(!meta(head,key))tags.push('<meta '+(key.startsWith('og:')?'property':'name')+'="'+key+'" content="'+esc(value)+'">');
 }
 if(issue){
  if(!date)throw Error('Missing issue date '+path);
  tags.push(ld({...prior,'@type':'NewsArticle',url:link,headline:info.get(path)?.title||title,description:desc,author,image:url(image),datePublished:prior.datePublished?.startsWith(date)?prior.datePublished:date,mainEntityOfPage:link,inLanguage:'zh-CN'}));
 }else if(article&&!/"@type"\s*:\s*"(?:Article|NewsArticle|BlogPosting|TechArticle)"/.test(head)){
  tags.push(ld({'@type':'Article',headline:title,description:desc,author,image,datePublished:date,mainEntityOfPage:link,inLanguage:'zh-CN'}));
 }
 if(!article&&!head.includes('application/ld+json'))tags.push(ld({'@type':'CollectionPage',url:link,name:title,description:desc,author,inLanguage:'zh-CN'}));
 if(tags.length)html=edit(html,/<\/head>/i,()=>tags.join('\n')+'\n</head>');
 return {html,title,desc,date,link,path};
}
const stories=[];
for(const dir of ['notes','articles','ai-daily']){
 for(const file of fs.readdirSync(dir).sort()){
  const path=dir+'/'+file;
  if(!file.endsWith('.html')||!(/^\d{4}-\d\d-\d\d-/.test(file)||info.has(path))||(!info.has(path)&&/draft|template|preview/i.test(file)))continue;
  let html=read(path).replaceAll('{{FILENAME}}',file);
  if(file.endsWith('-wechat.html')){
   const primary=path.replace('-wechat.html','.html');
   if(!fs.existsSync(primary))continue;
   html=html.replace(/<meta\b[^>]*name=["']robots["'][^>]*>\s*|<link\b[^>]*rel=["']canonical["'][^>]*>\s*/gi,'');
   write(path,html.replace(/<\/head>/i,'<meta name="robots" content="noindex,follow">\n<link rel="canonical" href="'+url(primary)+'">\n</head>'));
   continue;
  }
  if(/<meta\b[^>]*noindex/i.test(html))continue;
  const item=decorate(path,html,true);
  if(!/<a\b[^>]*href=["'](?:\.\.\/|\/|https:\/\/rhinocount\.cn\/|\.\/)/i.test(item.html)){
   item.html=item.html.replace(/<\/body>/i,'<nav aria-label="站内导航" style="text-align:center;padding:24px;font-size:14px"><a href="../">犀牛伯爵</a> · <a href="./">'+({notes:'更多观察',articles:'时评目录','ai-daily':'更多 AI 早报'})[dir]+'</a></nav></body>');
  }
  write(path,item.html);
  delete item.html;
  stories.push(item);
 }
}
stories.sort((a,b)=>(b.date||'').localeCompare(a.date||'')||a.path.localeCompare(b.path));
const publicPaths=new Set(stories.map(x=>x.path));
for(const path of info.keys())if(!publicPaths.has(path))throw Error('Missing published story '+path);
const group=dir=>stories.filter(x=>x.path.startsWith(dir+'/'));
for(const dir of ['notes','ai-daily']){
 const rows=group(dir), path=dir+'/archive/', file=path+'index.html';
 const title=dir==='notes'?'观察笔记':'AI 日报';
 const schema=ld({'@type':'CollectionPage',url:url(path),name:title+'归档',mainEntity:{'@type':'ItemList',numberOfItems:rows.length,
  itemListElement:rows.map((x,i)=>({'@type':'ListItem',position:i+1,url:x.link,name:x.title}))},
  breadcrumb:{'@type':'BreadcrumbList',itemListElement:['',dir+'/',path].map((p,i)=>({'@type':'ListItem',position:i+1,item:url(p),name:['犀牛伯爵',title,'归档'][i]}))}});
 let html=edit(read(file),/<script type="application\/ld\+json">[\s\S]*?<\/script>/,()=>schema);
 const months=new Map();
 for(const row of rows){
  const key=row.date?.slice(0,7)||'其他';
  if(!months.has(key))months.set(key,[]);
  months.get(key).push(row);
 }
 const body=[...months].map(([key,list])=>'<h2 class="month">'+key+' · '+list.length+' 篇</h2>\n<ul class="month-list">\n'+
  list.map(x=>'<li><a href="../../'+esc(x.path)+'"><span class="d">'+(x.date||'—')+'</span><span class="t">'+esc(x.title)+'</span></a>\n<div class="x">'+esc(x.desc)+'</div></li>').join('\n')+'\n</ul>').join('\n');
 html=edit(html,/<p class="count">[\s\S]*?<\/ul>\s*(?=<\/div>\s*<footer)/,()=>'<p class="count">共 '+rows.length+' 篇，按日期倒序</p>\n'+body+'\n');
 write(file,html);
}
const noteCards=journal.notes.map(n=>'<a class="note-item" href="../'+esc(n.href)+'"><span class="note-item-num">'+esc(n.num)+'</span><div class="note-item-main"><div class="note-item-cat">'+esc(n.topic)+(n.date?' · <time datetime="'+n.date+'">'+n.date+'</time>':'')+'</div><h3 class="note-item-title">'+editorial.title(n.title)+'</h3><p class="note-item-excerpt">'+esc(n.excerpt)+'</p></div><span class="note-item-arrow" aria-hidden="true">&rarr;</span></a>').join('');
const dailyCards=reports.slice(0,8).map((a,i)=>'<a class="article-card'+(i?'':' is-featured')+'" href="'+esc(a.file)+'"><div class="art-meta"><span class="cat">'+esc(a.cat||'AI早报')+'</span><span class="date">'+esc(a.date)+'</span></div><h2>'+esc(a.title)+'</h2><p>'+esc(a.excerpt)+'</p><span class="art-arrow" aria-hidden="true"></span></a>').join('');
const pickCards=picks.items.map(it=>'<a class="pick-card" href="'+esc(it.href)+'" target="_blank" rel="noopener"><div class="pick-top"><span class="pick-type pick-type-'+esc(it.type.toLowerCase())+'">'+esc(({YOUTUBE:'YouTube',ARTICLE:'文章'})[it.type]||it.type)+'</span></div><h3>'+esc(it.title)+'</h3><div class="pick-author">'+esc(it.author)+'</div><p class="pick-reason"><span class="pick-reason-label">'+'推荐理由'+'</span>'+esc(it.reason)+'</p><span class="pick-meta">'+esc(it.meta)+' ↗</span></a>').join('');
write('notes/index.html',edit(read('notes/index.html'),/(id="note-list">)[\s\S]*?(<\/div>\s*<footer)/,(_,a,b)=>a+noteCards+b).replace(/共 \d+ 篇观察/,'共 '+journal.notes.length+' 篇观察'));
write('ai-daily/index.html',edit(read('ai-daily/index.html'),/(id="articleList" class="article-list">)[\s\S]*?(<\/div>\s*<div id="loadMoreWrap")/,(_,a,b)=>a+dailyCards+b).replace(/已显示 8 \/ \d+ 篇/,'已显示 8 / '+reports.length+' 篇'));
write('picks/index.html',edit(read('picks/index.html'),/(id="picksGrid" class="picks-grid">)[\s\S]*?<\/main>/,(_,a)=>a+pickCards+'</main>'));
// The main list and the archive each describe their own collection.
const indexFile='ai-daily/index.html';
const issueList=reports.map((row,i)=>({'@type':'ListItem',position:i+1,name:row.title,url:url('ai-daily/'+row.file)}));
write(indexFile,edit(read(indexFile),/<script type="application\/ld\+json">([\s\S]*?)<\/script>/,(_,json)=>ld({...JSON.parse(json),mainEntity:{'@type':'ItemList',numberOfItems:issueList.length,itemListOrder:'https://schema.org/ItemListOrderDescending',itemListElement:issueList}})));
const pages=['','notes/','notes/archive/','articles/','ai-daily/','ai-daily/archive/','picks/','ai-daily/na-events.html'];
for(const p of pages){
 const file=p.endsWith('html')?p:p+'index.html';
 write(file,decorate(p,read(file)).html);
}
const links=[...pages,'dumate/','builds/jelly-baby/','builds/ziwei/',...publicPaths];
const xml='<?xml version="1.0" encoding="UTF-8"?>\n';
write('sitemap.xml',xml+'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+links.map(p=>'  <url><loc>'+esc(url(p))+'</loc></url>').join('\n')+'\n</urlset>\n');
const latest=stories.filter(x=>x.date).slice(0,30);
const rssDate=x=>new Date(x.date+'T00:00:00+08:00').toUTCString();
write('rss.xml',xml+'<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>\n<title>RHINO COUNT · 犀牛伯爵</title><link>'+origin+'</link><description>AI 大模型、Agent 与科技商业观察</description><language>zh-CN</language>\n<atom:link href="'+url('rss.xml')+'" rel="self" type="application/rss+xml"/>\n'+latest.map(x=>'<item><title>'+esc(x.title)+'</title><link>'+esc(x.link)+'</link><guid isPermaLink="true">'+esc(x.link)+'</guid><pubDate>'+rssDate(x)+'</pubDate><description>'+esc(x.desc)+'</description></item>').join('\n')+'\n</channel></rss>\n');
const lines=(dir,count)=>group(dir).slice(0,count).map(x=>'- ['+x.title+']('+x.link+')').join('\n')+'\n\n';
write('llms.txt',read('llms.txt').replace(/^> .+$/m,()=>'> '+sandbox.window.SITE_DATA.meta.description).replace(/全部 \d+ 篇笔记/,'全部 '+group('notes').length+' 篇笔记').replace(/全部 \d+ 期日报/,'全部 '+group('ai-daily').length+' 期日报')
 .replace(/## 最新观察笔记[\s\S]*?(?=## 常读笔记)/,()=>'## 最新观察笔记\n\n'+lines('notes',20)).replace(/## 最新 AI 日报[\s\S]*?(?=## 关于主理人)/,()=>'## 最新 AI 日报\n\n'+lines('ai-daily',8)));
console.log('Search build:',links.length,'URLs,',stories.length,'stories,',latest.length,'RSS items');
