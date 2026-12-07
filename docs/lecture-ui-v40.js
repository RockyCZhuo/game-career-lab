/* V40: one selected lesson, self-study lecture, local reading state and editable outputs. */
const v40ReadKey='gcl-v40-reading';
let v40ReadState=v40LoadLocal(v40ReadKey,{});
function v40LessonKey(t,s,mi,li){return [s,s===0?'shared':s===1?t.group:t.name,mi,li].join('|')}
function v40IsRead(key){return v40ReadState[key]===true}
function v40SetRead(key,yes){if(yes)v40ReadState[key]=true;else delete v40ReadState[key];v40SaveLocal(v40ReadKey,v40ReadState)}
function v40Catalog(t,s,mi,li){
 return v38Modules(t,s).map((m,i)=>'<details class="v38-cat-module" open><summary><span class="v38-cat-num">'+String(i+1).padStart(2,'0')+'</span><b>'+esc(m.name)+'</b></summary><ul>'+m.items.map((it,j)=>{const key=v40LessonKey(t,s,i,j),read=v40IsRead(key),current=mi===i&&li===j;return '<li><a data-v38-jump="'+i+':'+j+'" data-v40-key="'+esc(key)+'" class="'+(current?'v38-active':'')+'" '+(current?'aria-current="location" ':'')+'href="'+esc(v38CourseHref(t.name,s,i,j))+'"><span>'+esc(it.theme)+'</span><span class="v40-read-indicator '+(read?'done':'')+'" title="'+(read?'已阅读':'未阅读')+'" aria-label="'+(read?'已阅读':'未阅读')+'">'+(read?'✓':'○')+'</span></a></li>'}).join('')+'</ul></details>').join('');
}
function v40ReadButton(key){let yes=v40IsRead(key);return '<button type="button" class="v40-read-button '+(yes?'done':'')+'" data-v40-read="'+esc(key)+'" aria-pressed="'+yes+'">'+(yes?'✓ 已阅读 · 取消标记':'○ 标记为已阅读')+'</button>'}
function v40UpdateRead(root,key){const yes=v40IsRead(key);root.querySelectorAll('[data-v40-read]').forEach(b=>{b.classList.toggle('done',yes);b.setAttribute('aria-pressed',String(yes));b.textContent=yes?'✓ 已阅读 · 取消标记':'○ 标记为已阅读'});for(const a of document.querySelectorAll('#v38-catalog-list [data-v40-key]'))if(a.dataset.v40Key===key){const x=a.querySelector('.v40-read-indicator');x.textContent=yes?'✓':'○';x.classList.toggle('done',yes);x.title=yes?'已阅读':'未阅读';x.setAttribute('aria-label',x.title)}}
function v40Sources(it,m,t,stage,p,topic){
 const list=ed29Citations(it,m,t,stage,p),raw=it.theme+' '+it.output+' '+m.name,role=ed29Role(t,stage);
 const direct=v40BookQuotes.filter(q=>q.match.test(raw)&&(!q.title.includes('游戏UI')||/UI|界面|交互/.test(raw)||['游戏UI/UX','系统策划','技术策划'].includes(role))).slice(0,1).map(q=>({...q,type:'书籍／文章原文短引'}));
 const dedup=new Map();for(const r of [...direct,...list]){const k=r.title.match(/《([^》]+)》/)?.[1]||r.title.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g,'');if(!dedup.has(k))dedup.set(k,r)}
 return [...dedup.values()];
}
function v40SourceCards(sources){
 if(!sources.length)return '';
 const render=r=>'<article class="v40-reading-card"><div class="v40-source-label">'+(r.quote?'书籍／文章原文短引':'内容导读 · 教学转述')+'</div><h5>'+esc(r.title)+'</h5><small>'+esc(r.location||'公开资料正文')+'</small>'+(r.quote?'<blockquote>'+esc(r.quote)+'</blockquote>':'')+(r.note?'<p>'+esc(r.note)+'</p>':'')+(r.url?'<a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">阅读原文 ↗</a>':'<a href="#resources/books-all">查找原书 ↗</a>')+'</article>';
 return '<div class="v40-source-cards">'+sources.slice(0,3).map(render).join('')+'</div>'+(sources.length>3?'<details class="v40-more-reading"><summary>其他参考章节与文章</summary><div class="v40-source-cards">'+sources.slice(3).map(render).join('')+'</div></details>':'');
}
function v40ConceptList(it,m,t,stage,p,topic){
 const text=[it.theme,it.output,m.name,p.intro,p.feature,p.work,topic.title,topic.principle].join(' '),terms=[...v11TermsFor(it,m,t,stage,p),...v30TitleMatches(text,t?.name).map(x=>x.term)];
 const unique=[...new Map(terms.filter(Boolean).map(x=>[x.zh,x])).values()];
 return unique.length?'<div class="v40-concept-grid">'+unique.map(x=>'<article><h4>'+esc(x.zh)+' <small lang="en">'+esc(x.en)+'</small></h4><p>'+esc(x.definition)+'</p><p><b>开发实例：</b>'+esc(x.example)+'</p>'+(x.reference?'<small class="career-source">'+esc(x.reference[0])+(x.reference[1]?' · <a target="_blank" rel="noopener noreferrer" href="'+esc(x.reference[1])+'">资料 ↗</a>':'')+'</small>':'')+'</article>').join('')+'</div>':'<article class="v40-concept-fallback"><h4>'+esc(topic.title)+'</h4><p>'+esc(p.v14?.concept||topic.principle)+'</p><p><b>示例：</b>'+esc(topic.example)+'</p></article>';
}
function v40FormulaHtml(it,m,t,stage){
 const text=it.theme+' '+it.output+' '+m.name,forms=v40Formulas.map((r,i)=>({r,i})).filter(({r})=>r.match.test(it.theme+' '+it.output)).slice(0,3);
 if(!forms.length&&/数值策划|游戏数据分析|客户端开发|引擎\/工具开发|技术美术|项目管理/.test(t?.name||''))forms.push(...v40Formulas.map((r,i)=>({r,i})).filter(({r})=>r.match.test(m.name)).slice(0,1));
 return forms.length?'<section class="v40-formulas"><h4>本课公式与可复算示例</h4>'+forms.map(({r,i})=>'<article class="v40-formula" data-v40-formula="'+i+'"><h5>'+esc(r.name)+'</h5><code>'+esc(r.formula)+'</code><p><b>变量与条件：</b>'+esc(r.vars)+'</p><p><b>演算：</b>'+esc(r.example)+'</p><div class="v40-formula-input">'+r.fields.map(([n,v],j)=>'<label>'+esc(n)+'<input type="number" step="any" value="'+v+'" data-v40-formula-input="'+j+'"></label>').join('')+'</div><p><b>当前计算结果：</b><output data-v40-formula-result>'+esc(r.calc(r.fields.map(x=>x[1])))+'</output></p></article>').join('')+'</section>':'';
}
function v40BindFormulas(root){for(const e of root.querySelectorAll('[data-v40-formula]')){const f=v40Formulas[+e.dataset.v40Formula],out=e.querySelector('[data-v40-formula-result]');e.addEventListener('input',()=>{const values=[...e.querySelectorAll('[data-v40-formula-input]')].map(i=>i.value.trim()===''?NaN:Number(i.value));out.textContent=values.every(Number.isFinite)?f.calc(values):'请输入有效数值'})}}
function v40RelationHTML(topic){return '<div class="v40-relation" role="img" aria-label="'+esc(topic.graph.join('，然后'))+'">'+topic.graph.map((x,i)=>'<div><small>'+String(i+1).padStart(2,'0')+'</small><strong>'+esc(x)+'</strong></div>'+(i<topic.graph.length-1?'<span aria-hidden="true">→</span>':'')).join('')+'</div>'}
const v40JDCache=new Map();
function v40JD(t,it,topic,stage){
 if(!t||stage==='公共基础')return '';
 if(!v40JDCache.has(t.name))v40JDCache.set(t.name,researchJobs().filter(j=>detailedJob(j)&&j.roleIds?.some(r=>t.roleIds.includes(r))&&['A','A2'].includes(j.evidence)));
 const jobs=v40JDCache.get(t.name)||[],terms=topic.title.split(/[、与／和]/).filter(x=>x.length>1),score=j=>terms.reduce((n,x)=>n+((j.description+' '+j.requirements).includes(x)?5:0),0)+(['校招','实习','初级'].includes(j.tier)?4:0);
 const j=[...jobs].sort((a,b)=>score(b)-score(a))[0];if(!j)return '';
 return '<aside class="v40-jd"><small>岗位职责参照 · 公开JD摘要</small><h5>'+esc(j.company+' · '+j.role)+'</h5><p>'+esc(j.description)+'</p><p><b>能力要求：</b>'+esc(j.requirements)+'</p><a href="'+esc(j.url)+'" target="_blank" rel="noopener noreferrer">查看招聘原始来源 ↗</a></aside>';
}
function v40SpecificAgenda(phases){
 return phases.length?'<details class="v40-specific-agenda" open><summary>本课执行安排</summary><ol>'+phases.map(x=>'<li><b>'+esc(x.title)+'</b><p>'+esc(x.body)+'</p></li>').join('')+'</ol></details>':'';
}
function v40CurrentHtml(it,m,t,s,mi,li){
 const stage=v38StageKeys[s],role=stage==='公共基础'?(t.name==='数值策划'?t:null):t,p=v8Plan(it,m,role,stage),topic=v40TopicFor(it,m,role,stage,p),sources=v40Sources(it,m,role,stage,p,topic),flow=ed29FlowData(role,stage),key=v40LessonKey(t,s,mi,li);
 const intro=p.intro,previous=li?m.items[li-1].output:'',next=m.items[li+1]?.output||'',context=stage==='公共基础'?'全组成员需要能理解并验证这一交付。':stage==='专业基础'?'本课是'+t.group+'方向的共通技能；不同岗位在具体项目中的职责以实际规格为准。':t.name+'负责本课交付中的专业判断和执行证据，与相关上下游明确范围。';
 const phases=p.agenda||[],steps=topic.steps.split('；').filter(Boolean),specific=phases[1]?.body||p.v14?.demonstration||p.feature;
 const out='<div class="v40-lesson-head"><div class="v40-breadcrumb">'+esc(v38Stages[s])+' / '+esc(m.name)+'</div><h2>'+v11BilingualTitle(it.theme,role?.name)+'</h2><div class="v40-head-bottom"><div><span>本课产出</span><strong>'+esc(it.output)+'</strong></div>'+v40ReadButton(key)+'</div><div role="navigation" class="v40-section-nav" aria-label="本课章节"><a href="#v40-intro">课时说明</a><a href="#v40-concepts">重点概念</a><a href="#v40-structure">课堂构成</a><a href="#v40-output">实践产出</a></div></div>'+
 '<section class="v40-section" id="v40-intro"><div class="v40-section-title"><span>01</span><h3>课时说明</h3></div><p class="v40-lead">'+esc(intro)+'</p><div class="v40-explain"><h4>'+esc(topic.title)+'</h4><p>'+esc(topic.principle)+'</p><p><b>开发案例：</b>'+esc(topic.example)+'</p><p><b>常见误区：</b>'+esc(topic.warning)+'</p></div><div class="v40-context-grid"><article><h4>开发过程中的定位</h4><p>'+(previous?'以上一课的「'+esc(previous)+'」为输入。':'本模块开始先确认当前项目目标、输入及限制。')+' 本课形成「'+esc(it.output)+'」，'+(next?'作为下一课「'+esc(next)+'」的输入之一。':'用于模块交付、评审与下一阶段集成。')+'</p></article><article><h4>岗位职责与上下游</h4><p>'+esc(context)+'</p><p><b>上游：</b>'+esc(flow[0])+' · '+esc(flow[1])+'</p><p><b>本岗交付：</b>'+esc(it.output)+'；<b>下游：</b>'+esc(flow[4])+' · '+esc(flow[5])+'</p></article></div>'+v40JD(role,it,topic,stage)+'<h4>书籍与行业原文导读</h4>'+v40SourceCards(sources)+'</section>'+
 '<section class="v40-section" id="v40-concepts"><div class="v40-section-title"><span>02</span><h3>重点概念</h3></div>'+v40ConceptList(it,m,role,stage,p,topic)+v40RelationHTML(topic)+v40FormulaHtml(it,m,role,stage)+'</section>'+
 '<section class="v40-section" id="v40-structure"><div class="v40-section-title"><span>03</span><h3>课堂构成</h3></div><article class="v40-teach-step"><div><span>1</span><h4>知识讲解与案例拆解</h4></div><p>'+esc(p.v14?.concept||phases[0]?.body||topic.principle)+'</p><p>'+esc(topic.example)+'</p><p><b>先判断：</b>'+esc(topic.warning)+'</p>'+(sources[0]?'<p class="v40-lesson-citation">依据：'+esc(sources[0].title)+' · '+esc(sources[0].location||'正文')+ed29Footnotes(sources.slice(0,1))+'</p>':'')+'</article><article class="v40-teach-step"><div><span>2</span><h4>教师操作演示与工具</h4></div><p><b>工具：</b>'+esc(m.software)+'</p><p><b>本课具体功能：</b>'+esc(p.feature)+'</p><p><b>演示任务：</b>'+esc(specific)+'</p><ol>'+steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><p><b>观察要点：</b>'+esc(p.v14?.demonstration||topic.warning)+'</p>'+v40SpecificAgenda(phases)+'</article><article class="v40-teach-step"><div><span>3</span><h4>互动练习：在小样中验证</h4></div><p>阅读本活动的目标、输入方法、操作步骤和完成判定后开始。完成课堂实验并记录结果，再转入真实软件实作。</p><div class="v40-interactivity-destination"></div></article><article class="v40-teach-step"><div><span>4</span><h4>独立制作、对照和复盘</h4></div><p>'+esc(p.work)+'</p><p><b>验证标准：</b>'+esc(p.criterion)+'</p><p><b>证据：</b>'+esc(p.evidence)+'</p></article></section>'+
 '<section class="v40-section" id="v40-output"><div class="v40-section-title"><span>04</span><h3>实践产出</h3></div><div class="v40-output-card"><h4>'+esc(it.output)+'</h4><p><b>制作任务：</b>'+esc(p.work)+'</p><p><b>提交形式：</b>'+esc(p.format)+'</p><p><b>文件和证据：</b>'+esc(p.evidence)+'</p><p><b>验收：</b>'+esc(p.criterion)+'</p></div>'+v40TemplateHtml(it,m,role,stage,p,key)+v40FlowHtml(it,m,role,stage,p,topic,key)+'<div class="v40-example-slot"></div></section>'+
 '<section class="v40-section" id="v40-reference"><div class="v40-section-title"><span>05</span><h3>课时参考资料与实际图例</h3></div><div class="v40-reference-slot"></div></section><div class="v40-end"><p>完成阅读并核对本课知识及实操要求后，标记阅读状态。</p>'+v40ReadButton(key)+'</div>';
 return {html:out,p,topic,key};
}
function v40ExtractOld(t,s,mi,li){
 const stage=v38StageKeys[s],role=s===0?(t.name==='数值策划'?t:null):t,m=v38Modules(t,s)[mi],temp=document.createElement('template');temp.innerHTML=v5Modules([m],role,stage);
 return temp.content.querySelectorAll('details.lesson')[li]||null;
}
function v40MountLecture(main,t,s,mi,li,lab=''){
 const ms=v38Modules(t,s),m=ms[mi],it=m.items[li],data=v40CurrentHtml(it,m,t,s,mi,li),old=v40ExtractOld(t,s,mi,li);
 main.innerHTML='<article class="v40-lesson lesson" id="v38-lesson-'+mi+'-'+li+'">'+data.html+'</article>';
 const lesson=main.querySelector('.v40-lesson'),ref=lesson.querySelector('.v40-reference-slot'),example=lesson.querySelector('.v40-example-slot');
 if(old){
  old.querySelector('summary')?.remove();
  for(const e of old.querySelectorAll('.ed29-document')){const d=document.createElement('details');d.className='v40-doc-example';d.innerHTML='<summary>查看已填写的课堂示例</summary>';d.append(e);example.append(d)}
  old.querySelectorAll('.ed29-terms,.v11-term-section,.v11-terms-none,.lesson-intro,.v8-feature,.v8-agenda,.v8-delivery,.ed29-flow,.ed29-industry').forEach(x=>x.remove());
  old.querySelectorAll('.eyebrow').forEach(e=>{if(e.textContent.trim()==='逐课时教学方案 · 60分钟')e.remove()});
  old.querySelectorAll('h4').forEach(e=>{if(['课时介绍','课堂构成','必须产出的具体内容'].includes(e.textContent.trim()))e.remove()});
  ref.append(...old.childNodes);
 }
 v38EmbedLessons(lesson.parentElement);
 const panel=lesson.querySelector('.v38-activity-panel');if(panel){const first=panel.querySelector('[data-v38-activity]');if(first)v40ShowGuide(panel,first.dataset.v38Activity)}
 if(lab&&panel){let b=[...panel.querySelectorAll('[data-v38-activity]')].find(x=>x.dataset.v38Activity===lab);if(!b&&v38ActivityRoute(lab)){b=document.createElement('button');b.type='button';b.dataset.v38Activity=lab;b.textContent=v38ActivityLabel(lab);b.setAttribute('role','tab');panel.querySelector('.v38-activity-tabs').append(b)}if(b)b.click()}
 v40BindFormulas(main);v40BindTemplate(main);v40BindFlow(main);
 main.querySelectorAll('[data-v40-read]').forEach(b=>b.onclick=()=>{const k=b.dataset.v40Read;v40SetRead(k,!v40IsRead(k));v40UpdateRead(main,k)});
 lesson.querySelectorAll('.v40-section-nav a').forEach(a=>a.onclick=e=>{e.preventDefault();lesson.querySelector(a.getAttribute('href'))?.scrollIntoView({block:'start',behavior:'smooth'})});
 return lesson;
}
v5CourseInit=function(pref=''){
 const p=v38Parse(pref),t=v38RoleBy(p.role)||v38Role(),s=Math.min(2,Math.max(0,p.stage===4?2:p.stage||0));v5SelectedTrack=cV2.tracks.indexOf(t);
 const select=$('#v5-course-role'),main=$('#v5-courses'),catalog=$('#v38-catalog-list'),ms=v38Modules(t,s);select.value=String(v5SelectedTrack);
 $('#v5-course-path').innerHTML='<div class="v38-selected-role"><span>'+esc(t.group)+'</span><strong>'+esc(t.name)+'</strong></div><p><b>岗位产出：</b>'+esc(t.deliverable)+'</p><div class="v38-role-links"><a href="'+roleResourceHref(t.name)+'">课外自学 ↗</a><a href="#engines">引擎手册 ↗</a><a class="v38-project-link" href="'+esc(v38ProjectHref(t.name))+'">就业实战与模拟题库 ↗</a></div>'+v8CourseResearchPanel(t).replace(/<p class="course-reading">[\s\S]*?<\/p>/,'');
 document.querySelectorAll('[data-course-v2]').forEach(b=>{let on=+b.dataset.courseV2===s;b.classList.toggle('secondary',!on);b.setAttribute('aria-current',on?'page':'false');b.onclick=()=>{location.hash=v38CourseHref(t.name,+b.dataset.courseV2)}});
 $('#v39-catalog-context').textContent=s===0?v38Stages[s]:(s===1?t.group:t.name)+' · '+v38Stages[s];
 let mi=Math.min(ms.length-1,Math.max(0,p.module??0)),li=Math.min(ms[mi].items.length-1,Math.max(0,p.lesson??0));
 function show(a,b,lab='',scroll=false){mi=a;li=b;catalog.innerHTML=v40Catalog(t,s,mi,li);const el=v40MountLecture(main,t,s,mi,li,lab);if(scroll)setTimeout(()=>el.scrollIntoView({block:'start'}),60)}
 show(mi,li,p.lab,p.module!==undefined);
 catalog.addEventListener('click',e=>{let a=e.target.closest('[data-v38-jump]');if(!a)return;e.preventDefault();let [i,j]=a.dataset.v38Jump.split(':').map(Number);if(!ms[i]?.items[j])return;const href=a.getAttribute('href');if(innerWidth<1000)v39SetCatalog(false);history.replaceState(null,'',href);show(i,j,'',true)});
 $('#v38-catalog-toggle').onclick=()=>v39SetCatalog(false,true);$('#v39-catalog-open').onclick=()=>v39SetCatalog(true,true);v39SetCatalog(v39CatalogExpanded);
 select.onchange=()=>{let role=cV2.tracks[+select.value];if(role)location.hash=v38CourseHref(role.name,s)};
};
