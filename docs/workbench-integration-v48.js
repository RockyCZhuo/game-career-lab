/* V48 course routing and explicit upstream transfer. */
function gcl48ForLesson(t,s,mi,li){if(s!==2)return null;const d=Object.values(gcl48Defs).find(x=>x.role===t.name&&x.mi===mi);return d?{id:d.id,i:li,route:'#labs/'+d.id+'/'+(li+1)}:null}
const gcl48PrevLabel=v38ActivityLabel;
v38ActivityLabel=function(route){let r=gcl48Route(route);return r?gcl48Defs[r.id].lessons[r.i].theme:gcl48PrevLabel(route)};
const gcl48PrevOrder=gcl44Order;
gcl44Order=function(routes,ctx={}){let r=routes.find(h=>{let z=gcl48Route(h);if(!z)return false;if(!ctx.key)return true;let [stage,role,mi,li]=ctx.key.split('|'),c=gcl48Defs[z.id];return +stage===2&&role===c.role&&+mi===c.mi&&+li===z.i});return r?[r]:gcl48PrevOrder(routes,ctx)};
const gcl48PrevGuide=v40ShowGuide;
v40ShowGuide=function(panel,route){const r=gcl48Route(route);if(!r)return gcl48PrevGuide(panel,route);let host=panel.querySelector('.v38-activity-host'),guide=panel.querySelector('.v40-lab-guide');if(!guide){guide=document.createElement('div');guide.className='v40-lab-guide';host.before(guide)}const d=gcl48Defs[r.id],task=d.tasks[r.i];guide.innerHTML='<div class="gcl46-parent-guide"><b>'+esc(d.lessons[r.i].theme)+'</b><p>'+esc(task.goal)+' 完成后保存「'+esc(d.lessons[r.i].output)+'」。</p></div>'};
const gcl48PrevEvidence=gcl44EvidencePanel;
gcl44EvidencePanel=function(panel,route){if(gcl48Route(route)){panel.querySelector('.gcl44-observation')?.remove();return}return gcl48PrevEvidence(panel,route)};
const gcl48PrevLab=slLabInit;
slLabInit=function(pref){const r=gcl48Route('#labs/'+pref);if(r){gcl48Mount(r.id,r.i);return}return gcl48PrevLab(pref)};
const gcl48PrevMount=v40MountLecture;
v40MountLecture=function(main,t,s,mi,li,lab=''){
 let exact=gcl48ForLesson(t,s,mi,li);if(exact&&lab&&lab!==exact.route)lab=exact.route;
 let lesson=gcl48PrevMount(main,t,s,mi,li,lab);
 if(exact){const pane=lesson.querySelector('#gcl-pane-1');if(pane){for(const a of lesson.querySelectorAll('a[href^="#"]'))if(v38ActivityRoute(a.getAttribute('href'))&&a.getAttribute('href')!==exact.route&&!gcl44Protected(a.getAttribute('href')))a.replaceWith(document.createTextNode(a.textContent.replace(/↗/g,'')));let primary=pane.querySelector('.gcl44-primary');if(primary)primary.textContent='开始 · '+gcl48Defs[exact.id].lessons[exact.i].theme}}
 return lesson
};
const gcl48PrevFrame=v38OpenFrame;
v38OpenFrame=function(panel,route){if(gcl48Route(route)&&innerWidth<1000)v39SetCatalog(false);return gcl48PrevFrame(panel,route)};
const gcl48LegacyBase=v38LegacyRoute;
v38LegacyRoute=function(raw,pref){if(!v38IsEmbed()&&raw==='realtime'){let id=pref.split('/')[1],c=gcl48Defs[id];if(c)return v38CourseHref(c.role,2,c.mi,0,'#labs/'+id+'/1')}return gcl48LegacyBase(raw,pref)};
if(typeof window.addEventListener==='function')window.addEventListener('message',e=>{
 const d=e.data;if(d?.type!=='gcl48-evidence-transfer'||(location.origin!=='null'&&e.origin!==location.origin))return;const frame=[...document.querySelectorAll('.v38-activity-frame')].find(f=>f.contentWindow===e.source);if(!frame)return;
 const host=frame.closest('.v38-activity-host'),r=gcl48Route(host?.dataset.route);if(!r||r.id!==d.id||r.i+1!==d.lesson||d.record?.schema!=='GCL-V48-Lesson-Evidence'||!d.record.checks?.every(x=>x.ok))return;
 const lesson=frame.closest('.v40-lesson'),input=lesson?.querySelector('[data-gcl-evidence]'),key=lesson?.querySelector('[data-v40-read]')?.dataset.v40Read;if(!input||!key)return;let rec=gclRecord(key),line='互动工作台：'+d.record.title+'\n成果：'+d.record.output+' · 版本 '+d.record.version+'\n'+d.record.notes;
 if(!input.value.includes(line)){input.value=(input.value.trim()?input.value.trim()+'\n\n':'')+line;input.dispatchEvent(new Event('input',{bubbles:true}))}
 gclSave(key,{activities:{...(rec.activities||{}),[host.dataset.route]:{saved:true,note:d.record.notes||d.record.output,workbench:d.record,updated:Date.now()}}});
 lesson.querySelector('[data-gcl-tab="2"]')?.click();lesson.querySelector('[data-gcl47-save]')?.click()
});
function gcl48BridgeToV46(id,s){
 const previous={'lab-018':'lab-017','lab-027':'lab-026','lab-044':'lab-043'}[id];if(!previous)return null;let p=gcl48Load(previous);if(!p.saves?.[3])return null;let d=p.data;
 return {label:gcl48Defs[previous].name,description:id==='lab-018'?'读取实际体验目标及循环对象，更新节点名称，保留你画出的连接。':id==='lab-027'?'读取攻击、护甲和生命字段作为战斗结算基线；其他结算参数保留。':'读取预制作简报中的三处空间节点名称，保留拓扑位置和连接。',apply:()=>{if(id==='lab-018'){const names={action:d.verb,resource:d.resource,feedback:d.feedback,choice:d.choice};for(const n of s.nodes)if(names[n.type])n.name=names[n.type];s.graphRun=null;s.upstream={goal:d.experience,scope:d.must}}if(id==='lab-027'){Object.assign(s.values,{attack:d.attack,armor:d.armor,hp:d.hp});s.cases={};s.damageRun=null;s.probRuns={};s.ttkRun=null;s.upstream={source:'成长属性预算',budget:d.budget}}if(id==='lab-044'){const names={entry:d.entry,junction:d.turn,goal:d.exit};for(const n of s.nodes)if(names[n.type])n.name=names[n.type];s.layoutRun=null;s.sightRun=null;s.active=null;s.upstream={goal:d.goal,mechanic:d.mechanic}}gcl46Log(s,'应用前序阶段 '+previous);gcl46Store(s)}}
}
const gcl48Prev46Mount=gcl46Mount;
gcl46Mount=function(id,i){gcl48Prev46Mount(id,i);let root=$('#sl-lab-content'),wb=root?.querySelector('.gcl46-workbench');if(!wb)return;let s=gcl46Load(id),b=gcl48BridgeToV46(id,s);if(!b)return;let box=document.createElement('div');box.className='gcl48-bridge';box.innerHTML='<b>可读取前一阶段：'+esc(b.label)+'</b><p>'+esc(b.description)+'</p><button class="secondary" type="button">应用前序成果</button>';wb.querySelector('.gcl46-brief').after(box);box.querySelector('button').onclick=()=>{if(!confirm('应用前序成果会更新相应字段；已保存的课时记录保留。确认继续？'))return;let latest=gcl46Load(id),bridge=gcl48BridgeToV46(id,latest);bridge?.apply();gcl46Mount(id,i)}};
