/* V10: readings and exact figure locators attached to checked Studio lessons. */
const v10RoleMap=new Map();
const v10AssignKey=(role,module,lesson)=>[role,module,lesson].join('|');
function v10IndexRows(rows,type){
 for(const row of rows)for(const a of row.assign){
  const [role,module,lesson,practice]=a,track=curriculumV2.tracks.find(t=>t.name===role);
  if(!track||!track.modules[module-1]?.items[lesson-1])throw new Error('V10 invalid assignment '+row.id+' '+a.slice(0,3).join('/'));
  const key=v10AssignKey(role,module,lesson);
  if(!v10RoleMap.has(key))v10RoleMap.set(key,[]);
  v10RoleMap.get(key).push({type,row,practice,module,lesson,role});
 }
}
v10IndexRows(v10Articles,'article');v10IndexRows(v10BookFigures,'book');v10IndexRows(v10Figures,'figure');
function v10SafeLink(url,label){return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>'}
function v10ArticleCard(row,practice){
 return '<article class="v10-reference-card v10-article"><div class="v10-ref-tag">'+esc(row.source)+'</div><h4>'+esc(row.title)+'</h4><p class="career-source">'+esc(row.provider)+'</p><p><b>研发要点：</b>'+esc(row.focus)+'</p>'+(practice?'<p><b>本课应用与产出：</b>'+esc(practice)+'</p>':'')+'<div class="v10-ref-links">'+v10SafeLink(row.url,'原文与实际配图')+'</div></article>';
}
function v10BookCard(row,practice){
 return '<article class="v10-reference-card v10-book"><div class="v10-ref-tag">原书图表导读 · 已定位</div><h4>'+esc(row.title)+'</h4><p class="career-source">'+esc(row.book)+'<br>'+esc(row.locator)+'</p><p><b>读图提示：</b>'+esc(row.focus)+'</p>'+(practice?'<p><b>从图表到课堂产出：</b>'+esc(practice)+'</p>':'')+'<p class="v10-rights">请在持有的书籍中查看原图。公开站点不转载商业书籍扫描页。</p></article>';
}
function v10FigureCard(row){
 return '<figure class="v10-reference-card v10-figure" data-visual="v10:'+esc(row.id)+'"><div class="v10-ref-tag">实际工具图例 · '+esc(row.provider)+'</div><h4>'+esc(row.title)+'</h4><a href="'+esc(row.image)+'" target="_blank" rel="noopener noreferrer"><img src="'+esc(row.image)+'" loading="lazy" decoding="async" alt="'+esc(row.title)+'" onerror="this.hidden=true;this.parentElement.insertAdjacentHTML(\'afterend\',\'<p class=&quot;career-source&quot;>图片暂不可载入，请打开原始文档查看。</p>\')"></a><figcaption><p>'+esc(row.focus)+'</p><p class="career-source">'+esc(row.author)+' · '+esc(row.note)+'</p><div class="v10-ref-links">'+v10SafeLink(row.page,'原始章节')+' · '+v10SafeLink(row.image,'原图')+' · '+v10SafeLink(row.licenseUrl,row.license)+'</div></figcaption></figure>';
}
function v10CourseResources(it,m,t,stage,used){
 if(stage!=='岗位专项'||!t)return '';
 let mi=t.modules.findIndex(x=>x===m||x.name===m.name)+1,li=m.items.findIndex(x=>x===it||x.theme===it.theme)+1;
 const list=v10RoleMap.get(v10AssignKey(t.name,mi,li))||[];
 if(!list.length)return '';
 const figures=list.filter(x=>x.type==='figure'&&!used.has('v10:'+x.row.id));figures.forEach(x=>used.add('v10:'+x.row.id));
 const others=list.filter(x=>x.type!=='figure');
 return '<section class="v10-research-section"><div class="eyebrow">RESEARCH TO PRACTICE</div><h4>研发资料、书籍导读与技术图例</h4><p class="career-source">为本课产出选取的阅读和观察对象；练习嵌入现有课堂或课外延伸，不额外增加标准课时。</p><div class="v10-ref-grid">'+others.map(x=>x.type==='article'?v10ArticleCard(x.row,x.practice):v10BookCard(x.row,x.practice)).join('')+figures.map(x=>v10FigureCard(x.row)).join('')+'</div></section>';
}
function v10RoleResearch(t){
 const list=[...v10RoleMap.values()].flat().filter(x=>x.role===t.name),articles=new Set(list.filter(x=>x.type==='article').map(x=>x.row.id)),books=new Set(list.filter(x=>x.type==='book').map(x=>x.row.id)),figures=new Set(list.filter(x=>x.type==='figure').map(x=>x.row.id));
 return '<details class="block v10-role-research"><summary>岗位研发资料索引 · '+articles.size+' 篇行业资料 · '+books.size+' 项原书图表 · '+figures.size+' 张新增工具图例</summary><p>按课堂先后排列。进入对应岗位专项模块并展开具体课时即可查阅完整导读、训练产出与来源。</p><div class="v10-index-list">'+t.modules.map((m,mi)=>{const refs=list.filter(x=>x.module===mi+1);return refs.length?'<details><summary>'+esc(m.name)+' · '+refs.length+' 项</summary><ul>'+refs.map(x=>'<li><b>第'+(mi*4+x.lesson)+'课时 · '+esc(m.items[x.lesson-1].theme)+'</b>：'+esc(x.row.title)+' '+(x.type==='book'?'<span class="career-source">'+esc(x.row.locator)+'</span>':v10SafeLink(x.row.url||x.row.page,'来源'))+'</li>').join('')+'</ul></details>':''}).join('')+'</div></details>';
}
const v10PrevResearchPanel=v8CourseResearchPanel;
v8CourseResearchPanel=function(t){return v10PrevResearchPanel(t)+v10RoleResearch(t)};
const v10PrevVisualIndex=v6VisualIndex;
v6VisualIndex=function(){
 return '<section class="block v10-library"><h2>研发案例和书籍图表引用库</h2><p>本次更新逐项映射到岗位专项具体课时：'+v10GameResRows.length+'篇GameRes研发文章、'+v10OtherRows.length+'篇其他研发资料、'+v10BookFigures.length+'项原书图表导读、'+v10Figures.length+'张核验后的官方图例。真实岗位招聘要求优先于书籍理论及旧项目案例。</p><details><summary>GameRes 游资网研发内容（'+v10GameResRows.length+'篇）</summary><div class="v10-ref-grid">'+v10Articles.filter(x=>x.source==='GameRes 游资网').map(x=>v10ArticleCard(x)).join('')+'</div></details><details><summary>其他行业文章与官方文档（'+v10OtherRows.length+'篇）</summary><div class="v10-ref-grid">'+v10Articles.filter(x=>x.source!=='GameRes 游资网').map(x=>v10ArticleCard(x)).join('')+'</div></details><details><summary>用户书籍图表位置（'+v10BookFigures.length+'项）</summary><div class="v10-ref-grid">'+v10BookFigures.map(x=>v10BookCard(x)).join('')+'</div></details><details><summary>本次新增实际工具图例与许可（'+v10Figures.length+'张）</summary><div class="v10-ref-grid">'+v10Figures.map(v10FigureCard).join('')+'</div></details><p class="career-source">未宣称全部著作逐页精读。已专门核查上述图表、注释和选页；原书图片不公开转载。GameRes、商业游戏及第三方文章图片仅通过原文链接查看；开放手册图片按其许可标注并直接引用。</p></section>'+v10PrevVisualIndex();
};
// Additional entries also appear in self-study filters, distinct from V9 video addition.
for(const r of v10Articles){
 if(learningResources.some(x=>x.url===r.url))continue;
 learningResources.push({...r,roles:[...new Set(r.assign.map(a=>a[0]))],practice:r.assign.map(a=>a[0]+'：'+a[3]).join('；'),level:'进阶',batch:'V10研发阅读'});
}
