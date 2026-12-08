/* V104: The planning workflow has its own view beside the three course areas. */
const gcl104FlowHref=t=>'#courses/'+encodeURIComponent(t.name)+'~flow';
const gcl104DashBase=gclDashboard;
gclDashboard=function(t){return gcl104DashBase(t).replace(/<button type="button" id="gcl103-open">[^<]*<\/button>/,'')};
const gcl104OpenBase=gcl47OpenProject;
gcl47OpenProject=function(t){if(gcl103Planner(t)){location.hash=gcl104FlowHref(t);return}return gcl104OpenBase(t)};
const gcl104InitBase=v5CourseInit;
v5CourseInit=function(pref=''){
 const flow=/~flow$/.test(String(pref)),role=flow?String(pref).slice(0,-5):'',t0=flow?v38RoleBy(role):null;
 gcl104InitBase(flow&&gcl103Planner(t0)?t0.name+'~stage~2':pref);
 const t=v38Role(),nav=document.querySelector('.v38-stage-tabs');if(!nav)return;
 nav.querySelector('#gcl104-flow-tab')?.remove();nav.classList.toggle('gcl104-has-flow',gcl103Planner(t));
 if(!gcl103Planner(t))return;
 const btn=document.createElement('button');btn.type='button';btn.id='gcl104-flow-tab';btn.textContent='实操流程';btn.setAttribute('aria-current',flow?'page':'false');if(!flow)btn.classList.add('secondary');btn.onclick=()=>{location.hash=gcl104FlowHref(t)};nav.append(btn);
 if(!flow)return;
 nav.querySelectorAll('[data-course-v2]').forEach(b=>{b.setAttribute('aria-current','false');b.classList.add('secondary')});
 const main=document.querySelector('#v5-courses');if(!main)return;
 main.innerHTML='<div class="gcl104-flow-main"><div class="gcl104-flow-header"><span>岗位专项 · 实操学习</span><a class="secondary" href="'+esc(v38CourseHref(t.name,2))+'">返回岗位专项课时 →</a></div>'+gcl103Guide(t)+'</div>';
 main.querySelector('.gcl103-guide')?.setAttribute('aria-label','岗位实操学习流程');document.querySelectorAll('#v38-catalog-list [aria-current]').forEach(a=>{a.removeAttribute('aria-current');a.classList.remove('v38-active')});
 const catalog=document.querySelector('#v38-catalog-list');catalog?.addEventListener('click',e=>{if(e.target.closest('[data-v38-jump]')){btn.setAttribute('aria-current','false');btn.classList.add('secondary');const stage=nav.querySelector('[data-course-v2="2"]');stage?.setAttribute('aria-current','page');stage?.classList.remove('secondary')}});
 if(innerWidth<1000)v39SetCatalog(false);
};
/* V104: no reading-status or recall-form UI. Keep actual lesson quizzes, content, notes and application checks. */
v40ReadButton=function(){return ''};
v40IsRead=function(){return false};
v40SetRead=function(){};
v40UpdateRead=function(){};
gclStatus=function(key){const r=gclRecord(key);return r.reviewed&&r.evidence?'★':'○'};
gclStateLabel=function(key){return gclStatus(key)==='★'?'实作自检完成':'未自检'};
gclQuiz=function(it,p,key){return gclObjectiveQuiz(it,p,key)};
const gcl104CatalogBase=v40Catalog;v40Catalog=function(t,s,mi,li){return gcl104CatalogBase(t,s,mi,li).replace(/<span class="v40-read-indicator[^"]*"[^>]*>[^<]*<\/span>/g,'')};
const gcl104StatusDashBase=gclDashboard;gclDashboard=function(t){return gcl104StatusDashBase(t).replace(/<div><b>\d+\/\d+<\/b> 已阅读 <span>·<\/span> <b>\d+<\/b> 实作自检<\/div>/,gcl103Planner(t)?'':'<div><b>'+gclProgress(t).reviewed+'</b> 实作自检</div>')};
const gcl104RecordBindBase=gclBindDashboard;gclBindDashboard=function(t){gcl104RecordBindBase(t);document.querySelector('#gcl-my-learning')?.addEventListener('click',()=>{const host=document.querySelector('#gcl-tools');if(!host)return;if(gcl103Planner(t)){host.querySelectorAll('.gcl43-panel,.gcl43-nav,[data-gcl43-pane]').forEach(x=>x.remove());return}let tab=host.querySelector('[data-gcl43-view="0"]'),pane=host.querySelector('[data-gcl43-pane="0"]');if(tab&&pane){tab.remove();pane.remove();host.querySelector('[data-gcl43-view="1"]')?.click()}for(const x of host.querySelectorAll('#gcl-results small'))x.textContent=x.textContent.replace(/ · ○$/,'')})};
const gcl104LessonBase=v40CurrentHtml;v40CurrentHtml=function(it,m,t,s,mi,li){let r=gcl104LessonBase(it,m,t,s,mi,li);r.html=r.html.replace(/<span data-gcl-state>[^<]*<\/span>/g,'');return r};
