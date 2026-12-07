/* V46 explicit course routing; old protected feel engines and unrelated labs untouched. */
const gcl46Route=route=>{const m=String(route||'').match(/^#labs\/(lab-018|lab-027|lab-044)\/([1-4])$/);return m?{id:m[1],i:+m[2]-1}:null};
function gcl46ForLesson(t,s,mi,li){if(s!==2)return null;const e=Object.entries(gcl46Catalog).find(([,x])=>x.role===t.name&&x.index===mi);return e?{id:e[0],i:li,route:'#labs/'+e[0]+'/'+(li+1)}:null}
const gcl46PreviousLabel=v38ActivityLabel;
v38ActivityLabel=function(route){let r=gcl46Route(route);return r?gcl46Catalog[r.id].tasks[r.i][0]:gcl46PreviousLabel(route)};
const gcl46PreviousOrder=gcl44Order;
gcl44Order=function(routes,ctx={}){let r=routes.find(x=>{let z=gcl46Route(x);if(!z)return false;if(!ctx.key)return true;let [stage,role,mi,li]=ctx.key.split('|'),c=gcl46Catalog[z.id];return +stage===2&&role===c.role&&+mi===c.index&&+li===z.i});return r?[r]:gcl46PreviousOrder(routes,ctx)};
const gcl46PreviousGuide=v40ShowGuide;
v40ShowGuide=function(panel,route){let r=gcl46Route(route);if(!r)return gcl46PreviousGuide(panel,route);let host=panel.querySelector('.v38-activity-host'),guide=panel.querySelector('.v40-lab-guide');if(!guide){guide=document.createElement('div');guide.className='v40-lab-guide';host.before(guide)}const task=gcl46Catalog[r.id].tasks[r.i];guide.innerHTML='<div class="gcl46-parent-guide"><b>本课任务：'+esc(task[0])+'</b><p>'+esc(task[1])+' 完成后保存「'+esc(task[4])+'」，同一项目可供下一课继续。</p></div>'};
const gcl46PreviousEvidence=gcl44EvidencePanel;
gcl44EvidencePanel=function(panel,route){if(gcl46Route(route)){panel.querySelector('.gcl44-observation')?.remove();return}return gcl46PreviousEvidence(panel,route)};
const gcl46PreviousLab=slLabInit;
slLabInit=function(pref){const r=gcl46Route('#labs/'+pref);if(r){gcl46Mount(r.id,r.i);return}return gcl46PreviousLab(pref)};
const gcl46PreviousMount=v40MountLecture;
v40MountLecture=function(main,t,s,mi,li,lab=''){
 const exact=gcl46ForLesson(t,s,mi,li);if(exact&&lab&&lab!==exact.route)lab=exact.route;
 let lesson=gcl46PreviousMount(main,t,s,mi,li,lab);
 if(exact){const pane=lesson.querySelector('#gcl-pane-1');if(pane){for(const a of lesson.querySelectorAll('a[href^="#"]'))if(v38ActivityRoute(a.getAttribute('href'))&&a.getAttribute('href')!==exact.route&&!gcl44Protected(a.getAttribute('href'))){a.replaceWith(document.createTextNode(a.textContent.replace(/↗/g,'')))}let primary=pane.querySelector('.gcl44-primary');if(primary)primary.textContent='开始 · '+gcl46Catalog[exact.id].tasks[exact.i][0]}}
 return lesson
};
const gcl46LegacyBase=v38LegacyRoute;
v38LegacyRoute=function(raw,pref){if(!v38IsEmbed()&&raw==='realtime'){let id=pref.split('/')[1];if(gcl46Catalog[id]){let c=gcl46Catalog[id];return v38CourseHref(c.role,2,c.index,0,'#labs/'+id+'/1')}}return gcl46LegacyBase(raw,pref)};
if(typeof window.addEventListener==='function')window.addEventListener('message',e=>{
 const d=e.data;if(d?.type!=='gcl46-evidence-transfer'||(location.origin!=='null'&&e.origin!==location.origin))return;
 const frame=[...document.querySelectorAll('.v38-activity-frame')].find(f=>f.contentWindow===e.source);if(!frame)return;
 const host=frame.closest('.v38-activity-host'),r=gcl46Route(host?.dataset.route);if(!r||r.id!==d.id||r.i+1!==d.lesson||d.record?.schema!=='GCL-V46-Lesson-Evidence'||!d.record?.checks?.every(x=>x.ok))return;
 const lesson=frame.closest('.v40-lesson'),input=lesson?.querySelector('[data-gcl-evidence]');if(!input)return;
 const key=lesson.querySelector('[data-v40-read]')?.dataset.v40Read;if(!key)return;
 const rec=gclRecord(key),line='互动工作台：'+d.record.title+'\n交付：'+d.record.output+' · 版本 '+d.record.version+'\n验收：'+d.record.checks.map(x=>x.name).join('；')+(d.record.notes?'\n分析：'+d.record.notes:'');
 if(!input.value.includes(line)){input.value=(input.value.trim()?input.value.trim()+'\n\n':'')+line;input.dispatchEvent(new Event('input',{bubbles:true}))}
 gclSave(key,{activities:{...(rec.activities||{}),[host.dataset.route]:{saved:true,note:d.record.notes||d.record.output,workbench:d.record,updated:Date.now()}}});
 lesson.querySelector('[data-gcl-tab="2"]')?.click()
});
const gcl46FrameBase=v38OpenFrame;
v38OpenFrame=function(panel,route){if(gcl46Route(route)&&innerWidth<1000)v39SetCatalog(false);return gcl46FrameBase(panel,route)};
