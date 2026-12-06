/* Cross-reference the exact game titles from source metadata and local reading locators. */
const v30Channels={G:'GDC 官方',M:'GMTK',K:'樱井政博官方'};
const v30VideoKind={title:'标题明确案例',description:'发布者简介提及',chapter:'作者章节/获选作品',footage:'作者 Games Shown 展示'};
const v30Platforms={S:'steam',P:'pc',M:'phone',I:'ios',A:'android','5':'playstation',X:'xbox',N:'nintendo',R:'historical',V:'vr',T:'board',B:'browser'};
Object.assign(platformLabels,{phone:'移动平台线索',playstation:'PlayStation 系列',nintendo:'Nintendo 系列',historical:'历史平台 / 街机',vr:'VR / 体感',board:'桌游 / 纸面',browser:'网页 / 独立原型',unknown:'平台待核验'});
const v30ExtraBooks=[
 {title:v30GameBookNames[41],author:'Clara Fernández-Vara',roles:['系统策划','玩法策划','关卡策划','剧情/文案策划','任务策划','游戏数据分析'],focus:'结合具体作品分析游戏形式、体验、叙事与文化语境。'},
 {title:v30GameBookNames[42],author:'Jesse Terrance Daniels',roles:['系统策划','玩法策划','数值策划','关卡策划','项目管理'],focus:'桌游设计、规则原型、试玩与实体制作。'},
 {title:v30GameBookNames[43],author:'Greg Penninck、Stuart Butler',roles:['技术美术','特效','灯光','3D角色','3D场景/道具','引擎/工具开发'],focus:'虚幻引擎实时材质、Niagara 与特效优化。'},
 {title:v30GameBookNames[44],author:'Michael Breault',roles:['剧情/文案策划','任务策划','系统策划','玩法策划','关卡策划','CG/过场动画'],focus:'游戏叙事设计、角色、世界、文档和玩家体验。'}
];
for(const [i,b] of v30ExtraBooks.entries())if(!studyBooks.some(x=>x.title===b.title))studyBooks.push({...b,id:'book-v30-'+i,source:'教研书目',level:'进阶',loc:'原书章节及游戏案例定位',practice:'结合书中案例完成自己的分析与验证。',url:''});
const v30VMap=new Map();
for(const [id,title] of gdcChannelRows){const roles=[...new Set(v17TopicRules.filter(r=>r[2].test(title)).flatMap(r=>r[1].split('|')).filter(Boolean))];v30VMap.set(id,{title,roles,channel:'G'})}
for(const v of v20GMTKFullIndex)v30VMap.set(v.id,{title:v.title,roles:v.roles,channel:'M'});
for(const v of skSearchRows)v30VMap.set(v.id,{title:v.cn+'｜'+v.title,roles:v.roles,channel:'K'});
function v30RoleFocus(role){return v17RoleMethods[role]?.[1]||'拆分参考对象的可观察规则、制作选择、实际体验与验收证据'};
function v30BookPage(e){return (e[3]==='书籍章节题名提及'?'EPUB章节文件序号 ':'PDF文件页 ')+e[1].join('、')+(e[2]>e[1].length?'等 '+e[2]+' 页':'')+(e[4]?' · 机制索引 '+e[4]:'')}
function v30BookTitle(i){return v30GameBookNames[i]||'书目索引'}
function v30CaseType(platforms){if(platforms.includes('board'))return '桌游机制案例';if(platforms.includes('browser'))return '网页 / Game Jam 或独立原型';if(platforms.includes('phone')||platforms.includes('android')||platforms.includes('ios'))return '电子游戏 · 移动平台线索';if(platforms.includes('vr'))return '电子游戏 · VR / 体感';return '电子游戏 · 参考资料案例'}
function v30RoleEvidence(g,role){const evidence=g.v30Videos.filter(v=>v.roles.includes(role)),b=g.v30Books.filter(x=>(studyBooks[x[0]]?.roles||[]).includes(role));return evidence.length?('通过'+v30Channels[evidence[0].ch]+'的'+v30VideoKind[evidence[0].kind]+'，观察'+v30RoleFocus(role)+'。'):b.length?('按'+v30BookTitle(b[0][0])+'的原书定位，结合'+v30RoleFocus(role)+'。'):'从游戏可观察经验归纳本岗的设计、制作或验证方法。'}
for(const row of v30GameRows){
 const [idOrTitle,plat,refs,bookRows,aliases,years,links]=row;
 const vids=refs.map(([ch,id,kind,link])=>{const v=v30VMap.get(id);return v?{id,ch,kind,link,title:v.title,roles:v.roles||[],url:'https://www.youtube.com/watch?v='+id}:null}).filter(Boolean);
 const existing=typeof idOrTitle==='number',roleScores=new Map(),addRole=(r,score)=>{if(curriculumV2.tracks.some(t=>t.name===r))roleScores.set(r,(roleScores.get(r)||0)+score)};
 for(const r of vids)for(const role of r.roles)addRole(role,r.kind==='title'?4:r.kind==='chapter'?3:r.kind==='description'?2:1);
 for(const b of bookRows){if(b[3]==='书籍机制索引'){for(const r of ['系统策划','数值策划','玩法策划','QA测试'])addRole(r,3);continue}for(const r of studyBooks[b[0]]?.roles||[])addRole(r,1)}
 if(!roleScores.size)for(const role of ['系统策划','玩法策划'])addRole(role,1);
 let g=existing?gameDatabase[idOrTitle]:null;
 if(!g){
  const platforms=[...new Set([...plat].map(p=>v30Platforms[p]).filter(Boolean))];if(!platforms.length)platforms.push('unknown');
  g={id:gameDatabase.length,title:idOrTitle,platforms,type:v30CaseType(platforms),source:vids[0]?v30Channels[vids[0].ch]+' · '+v30VideoKind[vids[0].kind]:'书籍阅读定位',url:vids[0]?.url||'#resources/books-all',focus:vids.length?'从对应视频的明确案例或展示清单观察游戏，按照出处区分讨论对象与片段展示。':'从原书明确题名或机制索引定位该作品的分析对象。',exercise:'选择与目标岗位相关的一段真实游戏体验，记录规则、输入输出、制作限制和比较条件；以原文/视频证据核对，再完成自己的小型原创验证。',refs:[],methods:[],bookEvidence:[],v30New:true};
  gameDatabase.push(g)
 }
 g.v30Videos=vids;g.v30Books=bookRows;g.v30Aliases=aliases;g.v30Years=years;g.v30Links=links;g.v30Roles=[...roleScores.keys()];
 for(const [role,score] of roleScores){const list=v17CaseRoleMap[role];if(!list)continue;if(!list.some(r=>r[0]===g.id))list.push([g.id,v30RoleEvidence(g,role)]);}
}
const v30GamePrevious=gameCard;
function v30SourceDetails(g){
 const refs=g.v30Videos||[],books=g.v30Books||[];let parts=[];
 for(const ch of ['G','M','K']){const r=refs.filter(v=>v.ch===ch);if(!r.length)continue;parts.push('<details class="v30-source-list"><summary>'+esc(v30Channels[ch])+'（'+r.length+'）</summary><ul>'+r.map(v=>'<li><span class="tag muted-tag">'+esc(v30VideoKind[v.kind])+'</span> <a href="'+esc(v.url)+'" target="_blank" rel="noopener noreferrer">'+esc(v.title)+' ↗</a>'+(v.link?' <a href="'+esc(v.link)+'" target="_blank" rel="noopener noreferrer">作者提供的作品链接 ↗</a>':'')+'</li>').join('')+'</ul></details>')}
 if(books.length)parts.push('<details class="v30-source-list"><summary>原书讨论/题名与机制索引（'+books.length+'）</summary><ul>'+books.map(b=>'<li><strong>'+esc(v30BookTitle(b[0]))+'</strong><br><span class="tag muted-tag">'+esc(b[3])+'</span> '+esc(v30BookPage(b))+'</li>').join('')+'</ul><p class="career-source">页码是本地PDF文件页序号，EPUB为文件章节序号。题名出现用于定位原书内容；请查阅完整合法版本。</p></details>');
 if(g.v30Links?.length)parts.push('<details class="v30-source-list"><summary>创作者提供的产品链接</summary><ul>'+g.v30Links.map(u=>'<li><a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(u)+' ↗</a></li>').join('')+'</ul></details>');
 return parts.join('')
}
gameCard=function(g,reason){
 if(!g.v30Videos&&!g.v30Books)return v30GamePrevious(g,reason);
 const additions=v30SourceDetails(g);
 if(!g.v30New)return v30GamePrevious(g,reason).replace('</article>',(additions?'<div class="v30-case-evidence"><h4>扩充案例来源</h4>'+additions+'</div>':'')+'</article>');
 const direct=g.v30Videos.some(v=>v.kind!=='footage')||g.v30Books.length>0;
 return '<article class="card game-case v30-game-card"><div class="role-chips">'+g.platforms.map(p=>'<span class="tag">'+esc(platformLabels[p]||p)+'</span>').join('')+'</div><h3>'+esc(g.title)+'</h3><p class="career-source">'+esc(g.type)+(g.v30Years.length?' · 资料标注版本/年份 '+esc(g.v30Years.join('、')):'')+'</p><p class="career-source">'+(direct?'有明确题名、章节、简介或书籍定位':'仅发布者展示清单；供观察，深度讨论待核')+'</p>'+(g.v30Aliases.length?'<p class="career-source">其他译名：'+esc(g.v30Aliases.slice(0,4).join('、'))+'</p>':'')+(reason?'<p><b>对应岗位：</b>'+esc(reason)+'</p>':'')+'<p><b>观察任务：</b>'+esc(g.exercise)+'</p><div class="v30-case-evidence">'+additions+'</div><p class="career-source">平台为作者资料或历史平台线索，当前可购、可运行及具体主机世代须向官方核查。</p></article>';
};
// Preserve the 2–10 CRA suggestions, and prioritize a small number of direct new case sources where they match the role.
for(const [role,entries] of Object.entries(v17CaseRoleMap)){const top=entries.filter(([id])=>gameDatabase[id]?.v30New&&gameDatabase[id].v30Videos.some(v=>v.kind==='title'&&v.roles.includes(role))).sort((a,b)=>gameDatabase[b[0]].v30Videos.filter(v=>v.kind==='title'&&v.roles.includes(role)).length-gameDatabase[a[0]].v30Videos.filter(v=>v.kind==='title'&&v.roles.includes(role)).length).slice(0,3);const old=gameRoleMap[role]||[];gameRoleMap[role]=[...new Map([...top,...old,...entries].map(r=>[r[0],r])).values()].slice(0,10)}
const v30ResourcesPrev=v7Resources;
v7Resources=function(){return v30ResourcesPrev().replace('<option value="xbox">Xbox</option></select><input id="study-game-search"','<option value="xbox">Xbox</option><option value="playstation">PlayStation 系列</option><option value="nintendo">Nintendo 系列</option><option value="historical">历史平台/街机</option><option value="board">桌游</option><option value="vr">VR</option><option value="browser">网页 / Game Jam</option><option value="unknown">平台待核验</option></select><select id="v30-game-source" aria-label="案例来源"><option value="">全部案例来源</option><option value="direct">标题明确/作者章节/简介</option><option value="G">GDC 官方视频</option><option value="M">GMTK 视频</option><option value="K">樱井政博视频</option><option value="book">书籍正文/机制索引</option><option value="footage">仅作者展示清单</option></select><input id="study-game-search"').replace('<div id="study-game-results"></div>','<p class="career-source">视频条目区分明确讨论、发布者简介、作者章节和 Games Shown 展示清单。书籍按原书位置查找；各源的可得性和核验说明见<a href="reports/game-case-v30-2026-12-06.json" target="_blank" rel="noopener">调研归档 ↗</a>。</p><div id="study-game-results"></div>');}
const v30ResourceInitPrev=v7ResourceInit;
v7ResourceInit=function(pref=''){
 v30ResourceInitPrev(pref);const role=$('#resource-role'),platform=$('#study-game-platform'),query=$('#study-game-search'),source=$('#v30-game-source');if(!role||!platform||!query||!source)return;
 const names=['全部岗位',...curriculumV2.tracks.map(t=>t.name)];
 function draw(){let n=names[+role.value||0],p=platform.value||'all',q=(query.value||'').toLowerCase().trim(),s=source.value;
  let mapped=n==='全部岗位'?gameDatabase.map(g=>({g,reason:''})):(v17CaseRoleMap[n]||[]).map(([id,reason])=>({g:gameDatabase[id],reason}));
  const list=mapped.filter(({g,reason})=>{
   if(!g)return false;let v=g.v30Videos||[],b=g.v30Books||[],bookText=b.map(x=>v30BookTitle(x[0])).join(' '),words=q.split(/\s+/).filter(Boolean),text=JSON.stringify([g.title,g.type,g.focus,g.v30Aliases,g.v30Years,v.map(r=>r.title),bookText,reason,g.refs,g.bookEvidence]).toLowerCase();
   return (!q||words.every(w=>text.includes(w)))&&(p==='all'||(p==='mobile'?g.platforms.some(x=>['android','ios','phone'].includes(x)):p==='single'?/单机/.test(g.type):g.platforms.includes(p)))&&(!s||(s==='book'?(b.length||g.bookEvidence?.length):s==='direct'?v.some(r=>r.kind!=='footage'):s==='footage'?(v.some(r=>r.kind==='footage')&&!v.some(r=>r.kind!=='footage')&&!b.length):v.some(r=>r.ch===s)));
  });dbList27('#study-game-results',list,rows=>'<div class="resource-grid">'+rows.map(({g,reason})=>gameCard(g,reason)).join('')+'</div>'+(list.length?'':'<p>未匹配游戏，请调整筛选条件。</p>'))}
 let old=role.onchange;role.onchange=()=>{old?.();draw()};platform.onchange=query.oninput=source.onchange=draw;
 const button=$('#study-games'),click=button.onclick;button.onclick=()=>{click?.();draw()};draw()
}
