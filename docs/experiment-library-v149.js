/* V149 — independent experiment catalogue and course-only reading/workspace. */
const gcl149Native=r=>'#experiments/native/'+encodeURIComponent(r.replace(/^#/,''));
const gcl149New=(role,mi,li)=>'#experiments/studio/'+encodeURIComponent(role)+'~'+mi+'~'+li;
function gcl149Role(n){return ['玩法策划','战斗策划'].includes(n)?'战斗与玩法策划':n}
function gcl149LabType(r){
 if(gcl48Defs[r.id]||gcl46Catalog[r.id])return '实操工作台';
 if(pgRecordMap.has(r.id))return '岗位训练游戏';
 return r.model==='review'?'交付核验':'参数与规则模型';
}
function gcl149Entries(){
 const list=[];
 const add=(scope,role,type,title,detail,links)=>list.push({scope,role:gcl149Role(role),type,title,detail,links});
 for(const l of ccLessons)add('公共基础','公共基础','基础课堂活动',l.theme,ccLabDefs[l.lab]?.name||l.output,[{name:'打开课堂活动',href:gcl149Native('#classroom/'+l.id)}]);
 for(const r of slRecords){
  const pg=pgRecordMap.get(r.id),wb=gcl48Defs[r.id]||gcl46Catalog[r.id],links=r.lessons.map((l,i)=>({name:l.theme,href:gcl149Native('#labs/'+r.id+'/'+(i+1)),model:pg?gcl149Native('#labs/'+r.id+'/'+(i+1)+'/model'):''}));
  add(r.scope,r.role,gcl149LabType(r),r.module,wb?.name||pg?.game||slModelName(r),links);
 }
 for(const [kind,meta] of Object.entries(rtKinds))add('通用实验','通用实验','实时交互',meta.label,'自由操作与实时反馈',[{name:'打开实时沙盒',href:gcl149Native('#realtime/'+kind)}]);
 for(const r of rtUpgrades)add(r.scope,r.role,'实时交互',r.module+' · '+r.title,rtKinds[r.kind]?.label||r.reason,[{name:'打开实时实验',href:gcl149Native(r.link)}]);
 for(const [label,route] of [['游戏感实验场','#feel/move'],['打击感实验场','#feel/impact'],['战斗体验拆解官','#feel/combat']])add('通用实验','战斗与玩法策划','实时交互',label,'实时操控、参数调整与体验对照',[{name:'打开实验',href:gcl149Native(route)}]);
 for(const [mode,m] of Object.entries(gdModes))add('专业基础','策划','文档与设计工具',m.label,'游戏设计文档写作、实时预览与交付',[{name:'打开写作工作台',href:gcl149Native('#gdd/'+mode)}]);
 if(!Object.hasOwn(gdModes,'review'))add('专业基础','策划','文档与设计工具','文档审查与版本迭代','GDD文档校核',[{name:'打开审查工作台',href:gcl149Native('#gdd/review')}]);
 const data=[['系统策划',gcl147System],['数值策划',gcl148Numeric]];
 for(const [role,items] of data){const t=v38RoleBy(role);v38Modules(t,2).forEach((m,mi)=>add('岗位专项',role,'案例与模型实验',m.name,'课时主题实验 · '+role,m.items.map((it,li)=>({name:items[mi*4+li]?.[1]||it.theme,href:gcl149New(role,mi,li)}))))}
 return list;
}
const gcl149Catalog=gcl149Entries();
const gcl149Scopes=['公共基础','专业基础','岗位专项','通用实验'];
const gcl149Types=[...new Set(gcl149Catalog.map(r=>r.type))];
function gcl149ExperimentsPage(){return '<section class="page-heading"><div class="eyebrow">GAME CAREER LAB · INTERACTIVE EXPERIMENTS</div><h1>互动实验</h1><p>独立练习库：按课程方向、岗位或互动类型查找，打开对应实验即可操作。</p></section><div id="gcl149-experiments"></div>'}
function gcl149CatalogView(root,initial=''){
 const opts=(xs)=>xs.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');
 root.innerHTML='<section class="gcl149-filters block"><div class="gcl149-scope-tabs" role="group" aria-label="实验分类"><button type="button" data-gcl149-scope="" class="secondary">全部实验</button>'+gcl149Scopes.map(s=>'<button type="button" data-gcl149-scope="'+esc(s)+'" class="secondary">'+esc(s)+'</button>').join('')+'</div><div class="gcl149-selects"><label>岗位／专业方向<select id="gcl149-role"><option value="">全部方向</option>'+opts([...new Set(gcl149Catalog.map(r=>r.role))])+'</select></label><label>实验类型<select id="gcl149-type"><option value="">全部类型</option>'+opts(gcl149Types)+'</select></label><label>搜索实验<input type="search" id="gcl149-search" placeholder="实验、课时、工具、岗位关键词"></label></div></section><div id="gcl149-list"></div><div class="gcl149-pager" id="gcl149-pager"></div>';
 let scope=gcl149Scopes.includes(initial)?initial:'',page=1;const $=x=>root.querySelector(x),role=$('#gcl149-role'),type=$('#gcl149-type'),search=$('#gcl149-search'),list=$('#gcl149-list'),pager=$('#gcl149-pager');const filters=[...root.querySelectorAll('[data-gcl149-scope]')];
 function draw(){
  const words=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const hits=gcl149Catalog.filter(x=>(!scope||x.scope===scope)&&(!role.value||x.role===role.value)&&(!type.value||x.type===type.value)&&words.every(w=>[x.title,x.detail,x.role,x.scope,x.type,...x.links.map(l=>l.name)].join(' ').toLowerCase().includes(w)));
  const total=Math.max(1,Math.ceil(hits.length/40));page=Math.min(page,total);
  filters.forEach(b=>{const active=b.dataset.gcl149Scope===scope;b.classList.toggle('secondary',!active);b.setAttribute('aria-pressed',String(active))});
  list.innerHTML=hits.length?'<div class="gcl149-grid">'+hits.slice((page-1)*40,page*40).map(x=>'<article class="gcl149-card card"><div class="gcl149-tags"><span>'+esc(x.scope)+'</span><span>'+esc(x.role)+'</span><span>'+esc(x.type)+'</span></div><h3>'+esc(x.title)+'</h3><p>'+esc(x.detail)+'</p>'+(x.links.length===1?'<a class="btn" href="'+esc(x.links[0].href)+'">'+esc(x.links[0].name)+' ↗</a>':'<details><summary>展开实验</summary><ol>'+x.links.map(l=>'<li><a href="'+esc(l.href)+'">'+esc(l.name)+' ↗</a>'+(l.model?'<a class="gcl149-model" href="'+esc(l.model)+'">参数／交付模型</a>':'')+'</li>').join('')+'</ol></details>')+'</article>').join('')+'</div>':'<p class="block">没有匹配的实验，请调整筛选条件。</p>';
  pager.innerHTML=total>1?'<button type="button" data-page="'+(page-1)+'" '+(page===1?'disabled':'')+'>上一页</button>'+Array.from({length:total},(_,i)=>'<button type="button" data-page="'+(i+1)+'" class="'+(page===i+1?'':'secondary')+'" '+(page===i+1?'aria-current="page"':'')+'>'+String(i+1)+'</button>').join('')+'<button type="button" data-page="'+(page+1)+'" '+(page===total?'disabled':'')+'>下一页</button>':'';
 }
 filters.forEach(b=>b.onclick=()=>{scope=b.dataset.gcl149Scope;page=1;draw()});[role,type].forEach(x=>x.onchange=()=>{page=1;draw()});search.oninput=()=>{page=1;draw()};pager.onclick=e=>{let b=e.target.closest('[data-page]');if(b&&!b.disabled){page=+b.dataset.page;draw();list.scrollIntoView({block:'start'})}};draw();
}
const gcl149SystemMount=gcl147MountSystem,gcl149NumericMount=gcl148Mount;
// Keep the relocated builders available to the new route, but do not mount them in ordinary lessons.
gcl147MountSystem=function(){};
gcl148Mount=function(){};
function gcl149ExperimentsInit(pref=''){
 const root=document.querySelector('#gcl149-experiments');if(!root)return;
 if(pref.startsWith('native/')){
  const route='#'+pref.slice(7);
  if(!v38ActivityRoute(route)&&!/^#(?:classroom\/\d{2}|gdd\/review|realtime\/[a-z]+)$/.test(route)){gcl149CatalogView(root);return}
  const label=v38ActivityLabel(route)||'互动实验';
  root.innerHTML='<div class="gcl149-detail"><a class="btn btn-secondary" href="#experiments">← 返回实验目录</a><h2>'+esc(label)+'</h2><div id="gcl149-native-host"></div></div>';
  const frame=document.createElement('iframe'),u=new URL(location.href);u.searchParams.set('embed','course');u.searchParams.set('experiment','1');u.hash=route;frame.src=u.href;frame.title=label;frame.className='v38-activity-frame gcl149-frame';frame.allow='fullscreen';frame.setAttribute('allowfullscreen','');root.querySelector('#gcl149-native-host').append(frame);return;
 }
 if(pref.startsWith('studio/')){
  const [name,ms,ls]=pref.slice(7).split('~'),t=v38RoleBy(name),mi=+ms,li=+ls;
  if(!t||!['系统策划','数值策划'].includes(t.name)||!Number.isInteger(mi)||!Number.isInteger(li)||!v38Modules(t,2)[mi]?.items[li]){gcl149CatalogView(root);return}
  root.innerHTML='<div class="gcl149-detail"><a class="btn btn-secondary" href="#experiments">← 返回实验目录</a><article class="gcl149-relocated"><section id="gcl-pane-1"></section></article></div>';
  const article=root.querySelector('.gcl149-relocated');(name==='系统策划'?gcl149SystemMount:gcl149NumericMount)(article,t,mi,li);
  article.querySelectorAll('.gcl147-advanced,[data-gcl147-analysis],[data-gcl148-analysis]').forEach(el=>el.remove());return;
 }
 gcl149CatalogView(root,pref);
}
function gcl149IsExperimentLink(h){return v38ActivityRoute(h)||/^#(?:experiments|classroom|labs|feel|gdd|realtime|courses\/activities)(?:$|\/)/i.test(h||'')}
function gcl149CleanCourse(root){
 if(!root)return;
 const old=root.querySelector('#gcl-pane-1'),knowledge=root.querySelector('#gcl-pane-0');
 // Case explanations are course reading, not an experiment runner.
 if(old&&knowledge){const guide=old.querySelector('.gcl-operation-guide');if(guide){const next=knowledge.querySelector('.gcl-next-action');if(next)next.before(guide);else knowledge.append(guide)}}
 root.querySelectorAll('#gcl-pane-1,[data-gcl-tab="1"],[data-gcl-go="1"],.v38-activity-panel,.v40-interactivity-destination,.sl-course-shortcut,.cc-inline,.sl-inline,.gf-course-entry,.gd-course-entry,.pg-lesson-entry,.gcl147-experiment,.gcl147-advanced,.gcl44-observation,.gcl-quiz').forEach(e=>e.remove());
 root.querySelectorAll('a[href]').forEach(a=>{const raw=a.getAttribute('href');if(gcl149IsExperimentLink(raw)||(/(?:^|\/)#(?:experiments|labs|classroom|gdd|feel|realtime)(?:$|\/)/i.test(raw||'')))a.remove()});
 // Any lesson saved on the removed tab should enter knowledge instead.
 const tabs=[...root.querySelectorAll('[data-gcl-tab]')];if(tabs.length&&!tabs.some(b=>b.getAttribute('aria-selected')==='true'))tabs.find(b=>b.dataset.gclTab==='0')?.click();
}
const gcl149PreviousEmbed=v38EmbedLessons;
v38EmbedLessons=function(root){if(root?.querySelector('.v40-lesson'))return;return gcl149PreviousEmbed(root)};
const gcl149PrevLecture=v40MountLecture;
v40MountLecture=function(main,t,s,mi,li,lab=''){const lesson=gcl149PrevLecture(main,t,s,mi,li,'');gcl149CleanCourse(lesson);return lesson};
const gcl149CourseInit=v5CourseInit;
v5CourseInit=function(pref=''){gcl149CourseInit(pref);gcl149CleanCourse(document.querySelector('#app'))};
const gcl149LegacyBase=v38LegacyRoute;
v38LegacyRoute=function(raw,pref){
 if(v38IsEmbed())return '';
 if(raw==='classroom'&&(!pref||pref==='activities'||pref==='realtime'||pref.startsWith('activities/')))return '#experiments';
 if(raw==='courses'&&(pref==='activities'||pref.startsWith('activities/')))return '#experiments';
 if(['classroom','labs','feel','gdd','realtime'].includes(raw)){if(!pref&&['labs','realtime','classroom'].includes(raw))return '#experiments';let route='#'+raw+(pref?'/'+pref:'');return gcl149Native(route)}
 if(raw==='courses'){const p=v38Parse(pref);if(p.lab){const t=v38RoleBy(p.role)||v38Role();return v38CourseHref(t.name,p.stage,p.module,p.lesson)}}
 return gcl149LegacyBase(raw,pref)
};
const gcl149AfterEmbed=v38EmbedAfterRender;
v38EmbedAfterRender=function(){gcl149AfterEmbed();if(v38IsEmbed()&&new URLSearchParams(location.search).get('experiment')==='1'){document.querySelectorAll('#app a[href^="#courses"]').forEach(a=>a.remove())}};
