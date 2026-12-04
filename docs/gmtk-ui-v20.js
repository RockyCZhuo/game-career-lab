/* Canonical GMTK channel archive. Curated records are linked by video ID, not copied. */
const v20GMTKId=url=>String(url).match(/(?:[?&]v=|youtu\.be\/)([\w-]{11})(?:[&#?\/]|$)/)?.[1]||null;
const v20GMTKCurated=new Map(learningResources.filter(r=>r.kind==='gmtk'&&v20GMTKId(r.url)).map(r=>[v20GMTKId(r.url),r]));
const v20GMTKTopics=Object.values(v20GMTKCategories).map(c=>c[0]);
const v20GMTKSeries=[...new Set(gmtkChannelRows.map(v=>v.series))];
const v20GMTKAliases=[[/zelda/i,'塞尔达传说'],[/mario/i,'超级马里奥'],[/metroid/i,'银河战士'],[/dark souls/i,'黑暗之魂'],[/hollow knight/i,'空洞骑士'],[/hitman/i,'杀手'],[/doom/i,'毁灭战士'],[/celeste/i,'蔚蓝'],[/ori and/i,'奥日'],[/god of war/i,'战神'],[/spider.man|spidey/i,'蜘蛛侠'],[/roguelike/i,'肉鸽'],[/slay the spire/i,'杀戮尖塔'],[/accessib|disability|disabilities/i,'无障碍'],[/game jam/i,'游戏开发挑战'],[/resident evil/i,'生化危机'],[/the last of us/i,'最后生还者'],[/cyberpunk 2077/i,'赛博朋克2077'],[/sp(e|el)lunky/i,'洞穴探险'],[/grand theft auto|rockstar/i,'GTA 侠盗猎车手'],[/balatro/i,'小丑牌']];
const v20GMTKFullIndex=gmtkChannelRows.map(v=>{
 const curated=v20GMTKCurated.get(v.id),topics=v.codes.map(c=>v20GMTKCategories[c][0]),roles=[...new Set([...(curated?.roles||[]),...v.codes.flatMap(c=>v20GMTKCategories[c][1].split('|'))])];
 const resourceId=curated?.id||'gmtk-'+v.id;
 const search=[v.title,v.guide,v.series,...topics,...roles,...v20GMTKAliases.filter(([re])=>re.test(v.title)).map(([,name])=>name),curated?.focus||'',curated?.practice||''].join(' ').toLowerCase();
 return {...v,curated,topics,roles,resourceId,search};
});
function v20GMTKCard(v,learned){
 return '<article class="card gdc-all-card gmtk-catalog-card" data-gmtk-video="'+esc(v.id)+'"><div class="gdc-all-meta"><span class="tag">GMTK 官方</span>'+(v.duration?'<span class="tag muted-tag">'+esc(v.duration)+'</span>':'')+(v.curated?'<span class="tag gdc-curated">精选导读</span>':'')+'</div><h3 lang="en">'+esc(v.title)+'</h3><p class="career-source">'+esc(v.series)+(v.published?' · '+esc(v.published)+'（归档时原站信息）':'')+'</p><div class="gdc-topic-tags">'+v.topics.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div><div class="v20-gmtk-guide"><b>中文学习切入点</b><p>'+esc(v.guide)+'</p>'+(v.curated?'<p><b>精选学习练习：</b>'+esc(v.curated.practice)+'</p>':'')+'</div><div class="role-chips">'+v.roles.map(r=>'<a href="#resources/gmtk-all/'+encodeURIComponent(r)+'">'+esc(r)+'</a>').join('')+'</div><div class="resource-actions"><a class="btn" href="https://www.youtube.com/watch?v='+esc(v.id)+'" target="_blank" rel="noopener noreferrer">打开 GMTK 原视频 ↗</a><button class="secondary" data-gmtk-learned="'+esc(v.resourceId)+'" aria-pressed="'+learned.has(v.resourceId)+'">'+(learned.has(v.resourceId)?'✓ 已学习':'标记已学习')+'</button></div></article>'
}
function v20GMTKCatalogHtml(){
 const options=(a)=>a.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');
 return '<section class="block gdc-catalog v20-gmtk-catalog" id="gmtk-catalog" hidden><div class="gdc-catalog-heading"><div><span class="eyebrow">GAME MAKER’S TOOLKIT · OFFICIAL CHANNEL ARCHIVE</span><h2>GMTK 官方频道 · 全量视频目录</h2><p>Mark Brown 的游戏设计、关卡设计、制作与开发实践公开视频，支持中英文检索、按岗位和系列筛选。</p></div><a class="btn btn-secondary" href="'+esc(gmtkSnapshot.source)+'" target="_blank" rel="noopener">打开官方频道 ↗</a></div><div class="note">归档日期：'+esc(gmtkSnapshot.checkedAt)+'。'+esc(gmtkSnapshot.status)+' 中文导读是基于官方原标题的教研学习切入点，不声称每期视频已观看或全文精读；已有精选导读与此目录复用同一视频。播放与字幕以 YouTube 实际状态为准。</div><div class="resource-sources"><a href="https://www.youtube.com/@GMTK/videos" target="_blank" rel="noopener">官方 Videos ↗</a><a href="https://www.youtube.com/@GMTK/playlists" target="_blank" rel="noopener">官方播放列表 ↗</a><a href="https://gamemakerstoolkit.com/" target="_blank" rel="noopener">GMTK 官方网站 ↗</a><a href="reports/gmtk-channel-2026-12-04.json" target="_blank" rel="noopener">归档与分页核验记录 ↗</a></div><div class="gdc-all-filters"><label>目标岗位<select id="gmtk-role"><option value="">全部岗位</option>'+options(curriculumV2.tracks.map(t=>t.name))+'</select></label><label>学习主题<select id="gmtk-topic"><option value="">全部主题</option>'+options(v20GMTKTopics)+'</select></label><label>课程系列<select id="gmtk-series"><option value="">全部系列</option>'+options(v20GMTKSeries)+'</select></label><label>中英文关键词<input id="gmtk-query" type="search" placeholder="例如 塞尔达、Boss Keys、数值、Unity" aria-label="搜索 GMTK 视频"></label><label class="resource-check"><input type="checkbox" id="gmtk-curated"> 仅精选导读</label><label class="resource-check"><input type="checkbox" id="gmtk-unlearned"> 仅未学习</label></div><div id="gmtk-results"></div><div class="gdc-pagination" id="gmtk-pages"></div></section>'
}
const v20ResourcesPrev=v7Resources;
v7Resources=function(){return v20ResourcesPrev().replace('<button class="secondary" id="study-gdc">','<button class="secondary" id="study-gmtk">GMTK 官方全量目录</button><button class="secondary" id="study-gdc">').replace('<div id="resource-results"></div>','<div id="resource-results"></div>'+v20GMTKCatalogHtml())};
const v20ResourcesInitPrev=v7ResourceInit;
v7ResourceInit=function(pref=""){
 const direct=pref==='gmtk-all'||pref.startsWith('gmtk-all/'),directRole=direct?pref.split('/').slice(1).join('/'):'';
 v20ResourcesInitPrev(direct?directRole:pref);
 let p=1;const roles=curriculumV2.tracks.map(t=>t.name),role=$('#gmtk-role'),tabs=['videos','gmtk','gdc','books','games'];
 const storageKey='gcl-selfstudy-v2';function getLearned(){try{return new Set(JSON.parse(localStorage.getItem(storageKey)||'[]'))}catch{return new Set()}}
 if(roles.includes(directRole))role.value=directRole;
 function redraw(){
  const learned=getLearned(),q=($('#gmtk-query').value||'').trim().toLowerCase(),r=role.value||'',topic=$('#gmtk-topic').value||'',series=$('#gmtk-series').value||'';
  const list=v20GMTKFullIndex.filter(v=>(!r||v.roles.includes(r))&&(!topic||v.topics.includes(topic))&&(!series||v.series===series)&&(!q||q.split(/\s+/).every(w=>v.search.includes(w)))&&(!$('#gmtk-curated').checked||v.curated)&&(!$('#gmtk-unlearned').checked||!learned.has(v.resourceId)));
  const pages=Math.max(1,Math.ceil(list.length/24));p=Math.max(1,Math.min(p,pages));
  $('#gmtk-results').innerHTML='<p class="career-source">第 '+p+' 页 · 学习标记保存在当前浏览器</p><div class="resource-grid gdc-all-grid">'+list.slice((p-1)*24,p*24).map(v=>v20GMTKCard(v,learned)).join('')+'</div>'+(list.length?'':'<div class="note">没有匹配的目录条目，请修改关键词或清除筛选。</div>');
  $('#gmtk-pages').innerHTML='<button class="secondary" id="gmtk-prev" '+(p===1?'disabled':'')+'>上一页</button><label>页码 <input type="number" id="gmtk-page-num" min="1" max="'+pages+'" value="'+p+'"></label><button class="secondary" id="gmtk-jump">跳转</button><button class="secondary" id="gmtk-next" '+(p===pages?'disabled':'')+'>下一页</button>';
  function move(n){p=n;redraw();$('#gmtk-results').scrollIntoView({block:'start',behavior:'smooth'})}
  $('#gmtk-prev').onclick=()=>move(p-1);$('#gmtk-next').onclick=()=>move(p+1);$('#gmtk-jump').onclick=()=>move(Number($('#gmtk-page-num').value)||1);
  document.querySelectorAll('[data-gmtk-learned]').forEach(b=>b.onclick=()=>{const current=getLearned(),id=b.dataset.gmtkLearned;current.has(id)?current.delete(id):current.add(id);try{localStorage.setItem(storageKey,JSON.stringify([...current]))}catch{}redraw()})
 }
 ['gmtk-role','gmtk-topic','gmtk-series','gmtk-query','gmtk-curated','gmtk-unlearned'].forEach(id=>{$('#'+id)[id==='gmtk-query'?'oninput':'onchange']=()=>{p=1;redraw()}});
 for(const x of tabs.filter(t=>t!=='gmtk')){const b=$('#study-'+x),old=b.onclick;b.onclick=()=>{const wasGMTK=!$('#gmtk-catalog').hidden;$('#gmtk-catalog').hidden=true;$('#study-gmtk').classList.add('secondary');old();if(wasGMTK&&x==='videos')$('#resource-role').onchange()}}
 $('#study-gmtk').onclick=()=>{['resource-results','book-section','game-section','gdc-catalog','resource-target'].forEach(id=>$('#'+id).hidden=true);tabs.forEach(x=>$('#study-'+x).classList.toggle('secondary',x!=='gmtk'));const f=document.querySelector('.resource-filter');if(f)f.hidden=true;$('#gmtk-catalog').hidden=false;const n=roles[(+$('#resource-role').value||0)-1];if(n&&!role.value)role.value=n;redraw()};
 if(direct)$('#study-gmtk').onclick()
};


