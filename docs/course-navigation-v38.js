/* V38: course navigator, in-lesson activities, and unified practice/project paths. */
let v39CatalogExpanded=true;
const v38Stages=['公共基础课','专业方向基础','岗位专项'];
const v38StageKeys=['公共基础','专业基础','岗位专项'];
const v38IsEmbed=()=>/(?:^|[?&])embed=course(?:&|$)/.test(location.search||'');
const v38Role=()=>cV2.tracks[v5SelectedTrack]||cV2.tracks[0];
const v38RoleBy=name=>(['战斗策划','玩法策划'].includes(name)?cV2.tracks.find(t=>t.name==='战斗与玩法策划'):null)||cV2.tracks.find(t=>t.name===name)||cV2.tracks.find(t=>t.group===name);
const v38Modules=(t,s)=>s===0?cV2.common:s===1?cV2.foundation[t.group]:s===2?t.modules:v5ProjectModules(t);
const v38CourseHref=(role,s,m=null,l=null,lab='')=>'#courses/'+encodeURIComponent(role)+(m===null?'~stage~'+s:'~study~'+s+'~'+m+'~'+l+(lab?'~lab~'+encodeURIComponent(lab.replace(/^#/,'')):'')); 
const v38ProjectHref=(role,m=null,l=null)=>'#interview/mock/'+encodeURIComponent(role)+'/project'+(m===null?'':'/'+m+'/'+l);
function v38Parse(pref=''){
 let str=String(pref),match=str.match(/^(.+?)~study~(\d+)~(\d+)~(\d+)(?:~lab~(.+))?$/);
 if(match)return {role:match[1],stage:+match[2],module:+match[3],lesson:+match[4],lab:match[5]?'#'+match[5]:''};
 match=str.match(/^(.+?)~stage~(\d+)$/);if(match)return {role:match[1],stage:+match[2]};
 if(str.startsWith('foundation/'))return{role:str.slice(11),stage:1};
 return{role:str,stage:str?2:0};
}
function v38RoleOptions(){
 const groups=[...new Set(cV2.tracks.map(t=>t.group))];
 return '<select id="v5-course-role" aria-label="选择目标岗位">'+groups.map(g=>'<optgroup label="'+esc(g)+'">'+cV2.tracks.map((t,i)=>t.group===g?'<option value="'+i+'">'+esc(t.name)+'</option>':'').join('')+'</optgroup>').join('')+'</select>';
}
v5Courses=function(){
 return title('就业课程中心','')+'<section class="v38-role-hero block" id="v38-role-hero"><div class="v38-role-kicker">YOUR CAREER PATH · 先选岗位</div><label for="v5-course-role" class="v38-role-label">选择目标岗位</label>'+v38RoleOptions()+'<div id="v5-course-path"></div></section><nav class="v38-stage-tabs" role="navigation" aria-label="课程区块">'+v38Stages.map((s,i)=>'<button type="button" data-course-v2="'+i+'">'+esc(s)+'</button>').join('')+'</nav><div class="v38-course-grid"><button id="v39-catalog-open" type="button" aria-controls="v39-catalog-panel" aria-expanded="true" aria-label="展开课程目录" hidden><span aria-hidden="true">☰</span>课程目录</button><aside id="v39-catalog-panel" class="v38-catalog" aria-label="课程目录"><div class="v38-catalog-head"><div><h2>课程目录</h2><small id="v39-catalog-context"></small></div><button id="v38-catalog-toggle" type="button" aria-controls="v39-catalog-panel" aria-expanded="true" aria-label="收起课程目录">‹ 收起</button></div><nav id="v38-catalog-list" aria-label="当前课程完整目录"></nav></aside><div class="v38-course-main" id="v5-courses"></div></div><div class="v38-course-research">'+v8AllResearch()+v6VisualIndex()+'</div>';
};
function v39SetCatalog(open,focus=false){
 v39CatalogExpanded=!!open;const panel=$('#v39-catalog-panel'),rail=$('#v39-catalog-open'),list=$('#v38-catalog-list'),close=$('#v38-catalog-toggle'),app=$('#app');
 if(!panel||!rail||!list||!close||!app)return;
 panel.hidden=!open;list.hidden=!open;rail.hidden=open;app.classList.toggle('v39-catalog-expanded',!!open);
 rail.setAttribute('aria-expanded',String(!!open));close.setAttribute('aria-expanded',String(!!open));
 if(focus)(open?close:rail).focus({preventScroll:true});
}
if(typeof document.addEventListener==='function')document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#app')?.dataset.page==='courses'&&v39CatalogExpanded&&(!$('#v30-term-drawer')||$('#v30-term-drawer').hidden))v39SetCatalog(false,true)});
function v38ModuleHTML(t,stage){
 const ms=v38Modules(t,stage),role=stage===0?(t.name==='数值策划'?t:null):t;
 let html=v5Modules(ms,role,v38StageKeys[stage]||'就业实战');
 return html.replace(/<section class="block cc-course-callout">[\s\S]*?<\/section>/,'').replace(/<span class="tag">第 \d+–\d+ 课时 · 4h<\/span>/g,'').replace(/<span class="tag">1h<\/span>/g,'');
}
function v38Catalog(t,stage){
 return v38Modules(t,stage).map((m,mi)=>'<details class="v38-cat-module" open><summary><span class="v38-cat-num">'+String(mi+1).padStart(2,'0')+'</span><b>'+esc(m.name)+'</b></summary><ul>'+m.items.map((it,li)=>'<li><a data-v38-jump="'+mi+':'+li+'" href="'+esc(v38CourseHref(t.name,stage,mi,li))+'">'+esc(it.theme)+'</a></li>').join('')+'</ul></details>').join('');
}
function v38StripDuration(root){
 root.querySelectorAll('details.module-block > summary .tag,details.lesson > summary .tag').forEach(x=>{if(/\bh\b|\d+h|课时/i.test(x.textContent))x.remove()});
}
function v38MarkCourse(root){
 root.querySelectorAll('details.module-block').forEach((m,mi)=>{m.id='v38-module-'+mi;m.querySelectorAll('details.lesson').forEach((l,li)=>{l.id='v38-lesson-'+mi+'-'+li;const s=l.querySelector('summary');if(s&&s.firstChild?.nodeType===3)s.firstChild.textContent=s.firstChild.textContent.replace(/^第\s*\d+\s*课时\s*·\s*/,'');})});
 v38StripDuration(root);root.querySelectorAll('.eyebrow').forEach(x=>{if(x.textContent.trim()==='逐课时教学方案 · 60分钟')x.remove()});v38EmbedLessons(root);
}
function v38Jump(root,mi,li,lab='',scroll=true){
 const m=root.querySelector('#v38-module-'+mi),l=m?.querySelector('#v38-lesson-'+mi+'-'+li);if(!m||!l)return false;
 m.open=true;l.open=true;document.querySelectorAll('#v38-catalog-list [data-v38-jump]').forEach(a=>{const on=a.dataset.v38Jump===mi+':'+li;a.classList.toggle('v38-active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 if(lab){const panel=l.querySelector('.v38-activity-panel');if(panel){let tab=[...panel.querySelectorAll('[data-v38-activity]')].find(b=>b.dataset.v38Activity===lab);if(!tab&&v38ActivityRoute(lab)){tab=document.createElement('button');tab.type='button';tab.setAttribute('role','tab');tab.dataset.v38Activity=lab;tab.textContent=v38ActivityLabel(lab);panel.querySelector('.v38-activity-tabs').appendChild(tab)}if(tab)tab.click()}}
 if(scroll)setTimeout(()=>l.scrollIntoView({block:'start',behavior:'auto'}),90);return true;
}
v5CourseInit=function(pref=''){
 const p=v38Parse(pref),t=v38RoleBy(p.role)||v38Role();let stage=Math.min(2,Math.max(0,p.stage===4?2:p.stage||0));v5SelectedTrack=cV2.tracks.indexOf(t);
 const select=$('#v5-course-role'),main=$('#v5-courses'),catalog=$('#v38-catalog-list');select.value=String(v5SelectedTrack);
 $('#v5-course-path').innerHTML='<div class="v38-selected-role"><span>'+esc(t.group)+'</span><strong>'+esc(t.name)+'</strong></div><p><b>岗位产出：</b>'+esc(t.deliverable)+'</p><div class="v38-role-links"><a href="'+roleResourceHref(t.name)+'">课外自学 ↗</a><a href="#engines">引擎手册 ↗</a><a class="v38-project-link" href="'+esc(v38ProjectHref(t.name))+'">就业实战与模拟题库 ↗</a></div>'+v8CourseResearchPanel(t).replace(/<p class="course-reading">[\s\S]*?<\/p>/,'');
 document.querySelectorAll('[data-course-v2]').forEach(b=>{let on=+b.dataset.courseV2===stage;b.classList.toggle('secondary',!on);b.setAttribute('aria-current',on?'page':'false');b.onclick=()=>{location.hash=v38CourseHref(t.name,+b.dataset.courseV2)}});
 const head=stage===2?'<div class="v38-stage-head"><h2>'+esc(t.name)+' · '+v38Stages[stage]+'</h2><p><b>学习工具：</b>'+esc(t.tools)+'</p><p><b>参考书籍与方法：</b>'+esc(t.reading)+'</p></div>'+v5JobEvidence(t):'<div class="v38-stage-head"><h2>'+esc(stage===1?t.group+' · '+v38Stages[stage]:v38Stages[stage])+'</h2></div>';
 main.innerHTML=head+v38ModuleHTML(t,stage);v38MarkCourse(main);catalog.innerHTML=v38Catalog(t,stage);$('#v39-catalog-context').textContent=stage===0?v38Stages[stage]:(stage===1?t.group:t.name)+' · '+v38Stages[stage];
 catalog.addEventListener('click',e=>{let a=e.target.closest('[data-v38-jump]');if(!a)return;e.preventDefault();let [mi,li]=a.dataset.v38Jump.split(':').map(Number);if(v38Jump(main,mi,li)){history.replaceState(null,'',a.getAttribute('href'));if(innerWidth<1000)v39SetCatalog(false)}});
 $('#v38-catalog-toggle').onclick=()=>v39SetCatalog(false,true);$('#v39-catalog-open').onclick=()=>v39SetCatalog(true,true);v39SetCatalog(v39CatalogExpanded);
 select.onchange=()=>{let role=cV2.tracks[+select.value];if(role)location.hash=v38CourseHref(role.name,stage)};
 if(p.module!==undefined)v38Jump(main,p.module,p.lesson,p.lab);
};
function v38ActivityRoute(href){if(!href)return false;return /^#(?:classroom\/\d{2}(?:$|\/)|labs\/lab-\d+(?:\/\d+)?(?:\/model)?$|feel(?:\/(?:move|impact|combat))?$|gdd(?:\/(?:one|full|feature|review)(?:\/\d+)?)?$|realtime\/[a-z]+(?:\/[a-z0-9-]+)?$)/i.test(href)}
function v38ActivityLabel(h){
 const [kind,key,index,sub]=h.slice(1).split('/');
 if(kind==='classroom')return '本课互动练习';
 if(kind==='labs'){const g=pgRecordMap.get(key),r=slRecordMap.get(key);return sub==='model'?'结构化模型':g?.game||r&&slModelName(r)||'岗位互动练习'}
 if(kind==='feel')return ({move:'游戏感实验场',impact:'打击感实验场',combat:'战斗体验拆解官'})[key]||'游戏感实验场';
 if(kind==='gdd')return ({one:'一页 GDD 编辑器',full:'完整 GDD 编辑器',feature:'功能规格编辑器',review:'评审与迭代'})[key]||'GDD 编辑器';
 return rtKinds[key]?.label||'实时交互实验';
}
function v38Prioritize(routes){
 let list=[...new Set(routes)].map(h=>h==='#feel'?'#feel/move':h);
 if(list.some(h=>h.startsWith('#gdd/')))list=list.filter(h=>h!=='#gdd');
 list=list.filter(h=>!/^#realtime\/[^/]+$/.test(h)||!list.some(x=>x.startsWith(h+'/')));
 // The combat lab and the upgraded live case are the same runtime; retain the specific lesson model and impact experiment.
 if(list.some(h=>h.startsWith('#labs/lab-033/')))list=list.filter(h=>h!=='#realtime/combat/lab-033'&&h!=='#feel/combat');
 return [...new Set(list)];
}
function v38FrameURL(route){const u=new URL(location.href);u.searchParams.set('embed','course');u.hash=route;return u.href}
function v38OpenFrame(panel,route){
 const host=panel.querySelector('.v38-activity-host'),label=v38ActivityLabel(route);if(host.dataset.route===route&&host.querySelector('iframe'))return;
 host.dataset.route=route;panel.querySelectorAll('[data-v38-activity]').forEach(b=>{const active=b.dataset.v38Activity===route;b.setAttribute('aria-selected',String(active));b.classList.toggle('v38-active',active)});
 const frame=document.createElement('iframe');frame.className='v38-activity-frame';frame.title=label;frame.allow='fullscreen';frame.setAttribute('allowfullscreen','');frame.src=v38FrameURL(route);host.replaceChildren(frame);
}
function v38EmbedLessons(root){
 for(const lesson of root.querySelectorAll('details.lesson,.v40-lesson')){
  let as=[...lesson.querySelectorAll('a[href^="#"]')],routes=v38Prioritize(as.map(x=>x.getAttribute('href')).filter(v38ActivityRoute));
  if(!routes.length)continue;
  const panel=document.createElement('section');panel.className='v38-activity-panel';panel.innerHTML='<div class="v38-activity-heading"><span>● 互动学习</span><h4>本课互动教材</h4></div><div class="v38-activity-tabs" role="tablist">'+routes.map(h=>'<button type="button" role="tab" aria-selected="false" data-v38-activity="'+esc(h)+'">'+esc(v38ActivityLabel(h))+'</button>').join('')+'</div><div class="v38-activity-host"><p>选择上方练习，直接在当前课时内操作。</p></div>';
  const old=[...lesson.querySelectorAll('.cc-inline,.sl-inline,.gf-course-entry,.gd-course-entry')],heading=[...lesson.querySelectorAll('h4')].find(h=>h.textContent.trim()==='课堂构成');
  const slot=lesson.querySelector('.v40-interactivity-destination');if(slot)slot.appendChild(panel);else if(heading)heading.before(panel);else lesson.appendChild(panel);
  old.forEach(x=>x.remove());
  // Inline related-activity links remaining in reading or video sections open the same embedded activity.
  for(const a of as){if(!a.isConnected)continue;let h=a.getAttribute('href');if(v38ActivityRoute(h)){a.removeAttribute('target');a.addEventListener('click',e=>{e.preventDefault();const chosen=routes.includes(h)?h:routes.find(r=>r.startsWith(h+'/'))||routes.find(r=>r.startsWith('#labs/lab-033/'))||routes[0];v38OpenFrame(panel,chosen);panel.scrollIntoView({block:'start'})})}else if(/^#(?:classroom|realtime|courses\/activities)(?:$|\/)/.test(h)){a.remove()}}
  panel.addEventListener('click',e=>{const b=e.target.closest('[data-v38-activity]');if(b)v38OpenFrame(panel,b.dataset.v38Activity)});
 }
}
function v38FindModule(role,scope,module){const t=v38RoleBy(role)||v38Role(),s=scope==='专业基础'?1:2,mi=v38Modules(t,s).findIndex(m=>m.name===module);return mi<0?null:{t,s,mi}}
function v38PublicHref(n,lab=''){let i=Math.max(0,Math.min(cV2.common.length*4-1,n-1));return v38CourseHref(v38Role().name,0,Math.floor(i/4),i%4,lab)}
function v38LabHref(id,index=1,route=''){
 let r=slRecordMap.get(id);if(!r)return '#courses';
 let x=v38FindModule(r.role,r.scope,r.module);return x?v38CourseHref(x.t.name,x.s,x.mi,Math.max(0,Math.min(3,index-1)),route):'#courses';
}
function v38LegacyRoute(raw,pref){
 if(v38IsEmbed())return '';
 if(raw==='courses'){
  if(pref==='activities'||pref.startsWith('activities/')){let t=v38RoleBy(pref.split('/')[1]);return t?v38CourseHref(t.name,2):'#courses'}
  let p=v38Parse(pref);if(p.stage===3){let t=v38RoleBy(p.role)||v38Role();return v38ProjectHref(t.name,p.module??null,p.lesson??null)}return '';
 }
 if(raw==='classroom'){
  if(/^\d{2}$/.test(pref))return v38PublicHref(+pref,'#classroom/'+pref);
  if(pref.startsWith('activities/')){let t=v38RoleBy(pref.split('/')[1]);if(t)return v38CourseHref(t.name,2)}
  if(pref==='game-feel')return v38PublicHref(5,'#feel/move');return '#courses';
 }
 if(raw==='labs'){let [id,ix]=pref.split('/');return id?v38LabHref(id,+ix||1,'#labs/'+pref):'#courses'}
 if(raw==='feel'){if(pref==='combat')return v38CourseHref('战斗策划',2,0,0,'#feel/combat');if(pref==='impact'){let t=v38RoleBy('战斗策划'),mi=t.modules.findIndex(m=>m.name.includes('打击'));return v38CourseHref(t.name,2,mi<0?0:mi,0,'#feel/impact')}return v38PublicHref(5,'#feel/move')}
 if(raw==='gdd'){let mode=pref.split('/')[0],i=({one:0,feature:1,full:2,review:3})[mode]??0;return v38CourseHref('系统策划',1,0,i,'#gdd/'+(mode||'one')+(pref.includes('/')?'/'+pref.split('/')[1]:''))}
 if(raw==='realtime'){let [kind,id]=pref.split('/');if(id?.startsWith('public-'))return v38PublicHref(+id.slice(7),'#realtime/'+pref);if(id?.startsWith('lab-'))return v38LabHref(id,1,'#realtime/'+pref);if(kind){let row=rtAudit.find(r=>r.kind===kind);if(row?.id.startsWith('public-'))return v38PublicHref(+row.id.slice(7),'#realtime/'+pref);if(row?.id.startsWith('lab-'))return v38LabHref(row.id,1,'#realtime/'+pref)}return '#courses'}
 return '';
}
let v38ResizeObserver=null;
function v38EmbedAfterRender(){
 if(!v38IsEmbed())return;
 document.body.classList.add('v38-embed');
 if(v38ResizeObserver)v38ResizeObserver.disconnect();
 const app=$('#app');app.querySelectorAll('a[href="#classroom"],a[href="#realtime"],a[href="#courses/activities"]').forEach(a=>a.remove());
 const report=()=>{const height=Math.ceil(app.getBoundingClientRect().height+20);parent.postMessage({type:'gcl-course-embed-height',height},location.origin==='null'?'*':location.origin)};
 if(typeof ResizeObserver==='function'){v38ResizeObserver=new ResizeObserver(report);v38ResizeObserver.observe(app)}report();
 // Keep browser tools embedded; other site pages open in the parent.
 if(!window.v38EmbedLinks){window.v38EmbedLinks=true;document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');if(v38ActivityRoute(h)){a.removeAttribute('target');return}e.preventDefault();parent.location.hash=h})}
}
if(typeof window.addEventListener==='function')window.addEventListener('message',e=>{if(e.data?.type!=='gcl-course-embed-height'||(location.origin!=='null'&&e.origin!==location.origin))return;for(const f of document.querySelectorAll('.v38-activity-frame'))if(f.contentWindow===e.source){const n=Number(e.data.height);if(Number.isFinite(n))f.style.height=Math.max(560,Math.min(16000,n))+'px'}});
function v38ProjectHtml(t){
 const demo=v32MockCache.find(x=>x.role===t.name&&x.type==='模拟Demo');
 return '<section class="v38-project block"><div class="eyebrow">PORTFOLIO PROJECT · 原创就业实战</div><h2>'+esc(t.name)+' · 就业实战项目</h2>'+(demo?'<div class="v38-project-bridge"><h3>从模拟Demo到作品项目</h3><p><b>限时练习：</b>'+esc(demo.title)+'</p><p><b>基线证据：</b>'+esc(demo.deliver)+'</p><p>先独立完成模拟Demo，再按下方项目范围扩展或另起原创项目。保留可复现的基线、过程文件、测试与修改证据。</p><button type="button" class="secondary" id="v38-back-to-demo">打开本岗位模拟Demo</button></div>':'')+'<h3>'+esc(t.project.brief)+'</h3><p><b>项目范围：</b>'+esc(t.project.scope)+'</p><p><b>最终验收：</b>'+esc(t.project.acceptance)+'</p><div class="v38-project-nav">'+v38Modules(t,3).map((m,i)=>'<button type="button" class="secondary" data-v38-proj-module="'+i+'">'+esc(m.name)+'</button>').join('')+'</div>'+v38ModuleHTML(t,3)+'</section>';
}
function v38MountProject(root,t,target){
 if(root.dataset.role!==t.name){root.innerHTML=v38ProjectHtml(t);root.dataset.role=t.name;v38MarkCourse(root);const demo=root.querySelector('#v38-back-to-demo');if(demo)demo.onclick=()=>{const type=$('#v31-mock-type');type.value='模拟Demo';$('#v31-mock-search').value='';$('#v32-mock-level').value='';$('#v32-mock-status').value='';type.dispatchEvent(new Event('change'));$('#v31-mock-results').scrollIntoView({block:'start'})};root.querySelectorAll('[data-v38-proj-module]').forEach(b=>b.onclick=()=>{let m=root.querySelector('#v38-module-'+b.dataset.v38ProjModule);if(m){m.open=true;m.scrollIntoView({block:'start'})}})}
 if(target)v38Jump(root,target[0],target[1]);
}
