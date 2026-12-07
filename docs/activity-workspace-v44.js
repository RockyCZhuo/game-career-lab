/* V44: guided hands-on activities, lesson-aware route priority, and actual A/B records. */
const gcl44Protected=r=>/^#feel(?:\/move|\/impact)?$/.test(r)||/^#realtime\/combat(?:\/|$)/.test(r)&&!r.endsWith('/lab-033');
const gcl44Combat=r=>r==='#feel/combat'||r==='#realtime/combat/lab-033'||/^#labs\/lab-033\/\d+$/.test(r);
const gcl44Relevant={
 systems:/循环|系统|状态|规则|事件|变量|反馈|原型|交互|条件|配置|需求/,
 layout:/关卡|空间|尺度|路径|节点|场景|白盒|布局|动线|盲测|动线/,
 ai:/AI|敌人|寻路|行为|感知|导航/i,
 movement:/移动|运动|操作|手感|输入|3C|碰撞|速度|控制/i,
 timeline:/时间|时序|动作|关键帧|动画|帧窗|节奏|过渡/,
 audio:/音频|声音|音效|混音|音量|声音事件|听觉/,
 camera:/镜头|视线|构图|取景|景别/,
 rig:/骨骼|蒙皮|绑定|IK|姿态|变形/i,
 particle:/粒子|特效|发射|寿命|VFX/i,
 network:/网络|联机|同步|预测|延迟|状态|一致性/,
 combat:/战斗|攻击|打击|技能|动作|敌人|连招|时序/
};
function gcl44Order(routes,ctx={}){
 let arr=[...new Set(routes)],title=ctx.title||'',key=ctx.key||'';
 if(arr.includes('#classroom/05')&&arr.includes('#feel/move'))return ['#feel/move',...arr.filter(x=>x!=='#feel/move')];
 if(arr.includes('#feel/impact')&&/打击感|打击反馈|受击反馈|命中反馈|命中停顿/.test(title))return ['#feel/impact',...arr.filter(x=>x!=='#feel/impact')];
 if(arr.includes('#feel/move')&&/游戏感|移动手感|操控手感/.test(title))return ['#feel/move',...arr.filter(x=>x!=='#feel/move')];
 const exactGdd=arr.find(x=>/^#gdd\/(one|feature|full|review)$/.test(x));if(exactGdd&&key.startsWith('1|'))return [exactGdd,...arr.filter(x=>x!==exactGdd&&x!=='#gdd')];
 const live=arr.find(x=>{const [a,k,id]=x.slice(1).split('/');return a==='realtime'&&id&&gcl44Relevant[k]?.test(title)});
 const primary=live||arr.find(x=>/^#classroom\/\d+$/.test(x))||arr.find(x=>/^#labs\/lab-\d+\/\d+$/.test(x))||arr[0];
 // Generic free-form activities are an optional supplement, never a duplicate of a lesson-specific scene.
 arr=arr.filter(x=>{const m=x.match(/^#realtime\/([^/]+)$/);return !m||!arr.some(y=>y.startsWith(x+'/'))&&(gcl44Relevant[m[1]]?.test(title)||x===primary)});
 return primary?[primary,...arr.filter(x=>x!==primary)]:arr
}
function gcl44Context(panel){
 const lesson=panel.closest('.v40-lesson'),key=lesson?.querySelector('[data-v40-read]')?.dataset.v40Read||'',parts=key.split('|');
 if(!key)return {key:'',title:lesson?.querySelector('h2')?.textContent||'',output:''};
 const [s,role,mi,li]=parts,track=+s===0?cV2.tracks[0]:v38RoleBy(role)||cV2.tracks[0],m=v38Modules(track,+s)?.[+mi],it=m?.items[+li],p=it&&v8Plan(it,m,+s===0?null:track,v38StageKeys[+s]);
 return {key,title:it?.theme||'',output:it?.output||'',focus:p?.v14?.demonstration||p?.feature||'',p}
}
const gcl44EmbedBase=v38EmbedLessons;
v38EmbedLessons=function(root){
 gcl44EmbedBase(root);
 for(const panel of root.querySelectorAll('.v38-activity-panel')){
  const tabs=panel.querySelector('.v38-activity-tabs'),buttons=[...tabs.querySelectorAll('[data-v38-activity]')],ctx=gcl44Context(panel),routes=gcl44Order(buttons.map(b=>b.dataset.v38Activity),ctx);
  if(!routes.length)continue;
  const find=r=>buttons.find(b=>b.dataset.v38Activity===r);
  tabs.replaceChildren();const label=document.createElement('div');label.className='gcl44-primary-label';label.textContent='本课推荐';tabs.append(label,find(routes[0]));
  find(routes[0]).classList.add('gcl44-primary');find(routes[0]).textContent='开始 · '+v38ActivityLabel(routes[0]);
  const alternatives=routes.slice(1);if(alternatives.length){const details=document.createElement('details');details.className='gcl44-alternatives';details.innerHTML='<summary>其他练习（'+alternatives.length+'）</summary><div class="gcl44-other-buttons"></div>';details.querySelector('div').append(...alternatives.map(find));tabs.append(details)}
  panel.classList.add('gcl44-activity');panel.querySelector('.v38-activity-heading h4').textContent='课堂实验';
 }
};
const gcl44OldGuide=v40ShowGuide;
function gcl44GuideHtml(route,ctx){
 const g=v40LabGuide(route);if(!g)return '';
 let [kind,id,ix,mode]=route.slice(1).split('/'),p=ctx.p,actual=g.goal,check=g.check,steps=g.steps;
 const isStructured=kind==='classroom'||kind==='gdd'||kind==='labs'&&(!pgRecordMap.has(id)||mode==='model');
 const label=isStructured?'首次作答 / 修订':'基线 / 改动';
 const rows=[['任务',actual],['操作',g.input],['验收',check]];
 return '<div class="gcl44-brief"><div class="gcl44-brief-top"><span class="gcl44-method-tag">'+label+'</span><strong>'+esc(ctx.title||v38ActivityLabel(route))+'</strong></div>'+(ctx.focus?'<p class="gcl44-focus"><b>本课观察：</b>'+esc(gclPlain(ctx.focus))+'</p>':'')+'<ol>'+rows.map(([h,v])=>'<li><b>'+h+'</b><span>'+esc(gclPlain(v))+'</span></li>').join('')+'</ol><details><summary>复做方法与交付</summary><p>'+esc(gclPlain(steps))+'</p><p><b>课堂记录：</b>'+esc(gclPlain(g.evidence))+'</p>'+(ctx.output?'<p><b>课程作业：</b>'+esc(ctx.output)+'</p>':'')+'</details></div>'
}
v40ShowGuide=function(panel,route){
 if(gcl44Protected(route))return gcl44OldGuide(panel,route);
 let host=panel.querySelector('.v38-activity-host'),guide=panel.querySelector('.v40-lab-guide');if(!guide){guide=document.createElement('div');guide.className='v40-lab-guide';host.before(guide)}guide.innerHTML=gcl44GuideHtml(route,gcl44Context(panel));
};
function gcl44JSON(v){return JSON.parse(JSON.stringify(v??null))}
function gcl44MetricsObject(rows){return Object.fromEntries((rows||[]).map(x=>[String(x[0]),String(x[1])]))}
function gcl44Snapshot(route,frame){
 let [kind,id,ix,mode]=route.slice(1).split('/'),doc;
 try{doc=frame.contentDocument;if(!doc||doc.readyState==='loading'||!doc.querySelector('#app'))return null}catch{return null}
 if(kind==='realtime'&&!gcl44Combat(route)){const v=frame.contentWindow.rtLiveRead?.();if(!v)return null;return{input:gcl44JSON({参数:v.state.cfg,布局:v.state.tiles||null}),result:gcl44MetricsObject(v.metrics),observed:!!(v.state.log?.length||v.state.t>0),log:(v.state.log||[]).slice(-6).map(x=>x.type+': '+x.detail),state:v.state.tiles?{tiles:v.state.tiles}:null}}
 if(kind==='classroom'){
  const l=ccLessons.find(x=>x.id===id);if(!l||!doc.querySelector('#cc-board'))return null;const s=ccLoad(l);
  const metrics=Object.fromEntries([...doc.querySelectorAll('#cc-board .cc-stats>div')].map(e=>[e.querySelector('small')?.textContent||'指标',e.querySelector('strong')?.textContent||'—']));const input=Object.fromEntries(Object.entries(s).filter(([k])=>!['log','notes','feedback','complete','startedAt','finishedAt','endAt'].includes(k)));return{input:gcl44JSON(input),result:{...metrics,核验:s.complete?'通过':'未通过',反馈:s.feedback||'尚未核验'},observed:!!s.log.length,log:s.log.slice(-6).map(x=>x.action+': '+(typeof x.detail==='string'?x.detail:JSON.stringify(x.detail)))}
 }
 if(kind==='labs'&&!gcl44Combat(route)){
  const g=pgRecordMap.get(id),r=slRecordMap.get(id);if(!r)return null;
  if(g&&mode!=='model'){
   if(!doc.querySelector('#pg-board'))return null;const s=pgLoad(g),q=pgEngines[g.engine].eval(g,s.work);
   return{input:gcl44JSON(s.work),result:Object.fromEntries(q.criteria.map(x=>[x.label,(x.pass?'通过':'未通过')+(x.detail?' · '+x.detail:'')])),observed:!!s.actions.length,log:s.actions.slice(-6).map(x=>x.action+': '+x.value)}
  }
  if(!doc.querySelector('.sl-lab'))return null;const s=slState(r),d=slDefs[r.model],computed=d?.compute(s.values),input=d?s.values:s.checklist;
  return{input:gcl44JSON(input),result:d?gcl44MetricsObject(computed.metrics):Object.fromEntries(Object.entries(s.checklist||{}).map(([k,v])=>['检查项 '+(+k+1),v.done?'已勾选':'未勾选'])),observed:d?!!s.history.length||JSON.stringify(s.values)!==JSON.stringify(Object.fromEntries(d.params.map(p=>[p.key,p.value]))):Object.values(s.checklist||{}).some(x=>x.done||x.evidence),log:(s.history||[]).slice(-4).map(x=>x.lesson+': '+(x.notes||'已保存'))}
 }
 if(kind==='gdd'){
  if(!doc.querySelector('#gd-content'))return null;const s=gdLoad(),draft=s.draft||{},n=Object.values(draft).filter(x=>typeof x==='string'?x.trim():x&&Object.keys(x).length).length;
  return{input:gcl44JSON({draft:s.draft,rules:s.rules,review:s.review}),result:{草稿字段组:n,规则测试次数:s.tests?.length||0,评审记录:s.history?.length||0},observed:!!(n||s.tests?.length||s.history?.length),log:(s.tests||[]).slice(-3).map(x=>JSON.stringify(x))}
 }
 // Combat experience shares the preserved impact runtime. Its own records stay available.
 return null;
}
function gcl44Diff(a,b){
 if(!a||!b)return [];
 const flat=(v,p='',out={})=>{if(v==null||typeof v!=='object'){out[p||'值']=String(v??'');return out}for(const [k,w] of Object.entries(v)){flat(w,p?p+'.'+k:k,out)}return out};
 const aa=flat(a.input),bb=flat(b.input);return [...new Set([...Object.keys(aa),...Object.keys(bb)])].filter(k=>aa[k]!==bb[k]).slice(0,12).map(k=>[k,aa[k]??'—',bb[k]??'—'])
}
function gcl44Compare(state){
 const a=state.a,b=state.b;if(!a||!b)return '<p>先记录一次初始状态，再运行、调整并记录第二次。</p>';
 const diff=gcl44Diff(a,b),names=[...new Set([...Object.keys(a.result||{}),...Object.keys(b.result||{})])];
 const table=(rows,head)=>'<div class="gcl44-table"><table><thead><tr>'+head.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(String(x).slice(0,260))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 return '<h4>两次实际结果</h4>'+table(names.map(k=>[k,a.result[k]??'—',b.result[k]??'—']),['观察指标','A / 首次','B / 复做'])+(diff.length?'<details><summary>变化的记录项（最多显示12项）</summary>'+table(diff,['参数 / 状态','A','B'])+'</details>':'<p class="gcl44-no-change">输入相同，可作为重复测试；不代表已经完成变量对照。</p>')
}
function gcl44EvidencePanel(panel,route){
 const old=panel.querySelector('.gcl44-observation');if(old)old.remove();
 if(gcl44Protected(route)||gcl44Combat(route))return;
 const ctx=gcl44Context(panel);if(!ctx.key)return;
 const current=gclRecord(ctx.key),existing=current.activities?.[route]||{},state={...existing};
 let el=document.createElement('section');el.className='gcl44-observation';el.innerHTML='<h4>记录实验结果</h4><div class="gcl44-record-actions"><button type="button" class="secondary" data-gcl44-record="a">记录 A / 首次</button><button type="button" class="secondary" data-gcl44-record="b">记录 B / 复做</button><button type="button" class="secondary" data-gcl44-clear>清空本次记录</button></div><div data-gcl44-compare></div><label>结论<textarea data-gcl44-note rows="3" placeholder="我改了什么？哪项指标/反馈变了？下一步如何应用到作品？">'+esc(state.note||'')+'</textarea></label><div class="gcl44-record-actions"><button type="button" data-gcl44-save>保存课堂记录</button><button type="button" class="secondary" data-gcl44-transfer>带入实践作业</button><button type="button" class="secondary" data-gcl44-export>下载记录</button></div><p data-gcl44-status role="status">仅记录当前浏览器中的实际运行结果；不替代作品验收。</p>';
 panel.append(el);const status=el.querySelector('[data-gcl44-status]'),compare=el.querySelector('[data-gcl44-compare]'),note=el.querySelector('[data-gcl44-note]');
 function persist(){const r=gclRecord(ctx.key);gclSave(ctx.key,{activities:{...(r.activities||{}),[route]:{...state,updated:Date.now()}}})}
 function draw(){compare.innerHTML=gcl44Compare(state)}
 el.querySelectorAll('[data-gcl44-record]').forEach(b=>b.onclick=()=>{const frame=panel.querySelector('iframe');if(!frame){status.textContent='先启动课堂实验。';return}let snap;try{snap=gcl44Snapshot(route,frame)}catch(e){status.textContent='无法读取本轮记录，请完成活动后重试。';return}if(!snap){status.textContent='活动尚未加载完成。';return}const slot=b.dataset.gcl44Record;if(slot==='b'&&!state.a){status.textContent='请先记录 A。';return}state[slot]={...snap,recordedAt:new Date().toISOString()};state.saved=false;if(slot==='a')delete state.b;persist();draw();status.textContent='已记录 '+slot.toUpperCase()+'。'+(!snap.observed?' 尚未检测到实际操作，请先运行或改变参数。':'')});
 note.oninput=()=>{state.note=note.value;state.saved=false;persist()};
 function complete(){return !!(state.a&&state.b&&state.b.observed&&state.note?.trim())}
 el.querySelector('[data-gcl44-save]').onclick=()=>{if(!complete()){status.textContent='请记录两次结果，至少第二次有实际操作，并写下结论。';return}state.saved=true;persist();status.textContent='课堂记录已保存。'};
 el.querySelector('[data-gcl44-transfer]').onclick=()=>{if(!complete()){status.textContent='先完成 A/B 记录并写结论。';return}state.saved=true;persist();const lesson=panel.closest('.v40-lesson'),input=lesson?.querySelector('[data-gcl-evidence]');if(!input)return;const prefix='课堂实验：'+v38ActivityLabel(route),line=prefix+'\nA：'+Object.entries(state.a.result||{}).slice(0,4).map(x=>x.join('：')).join('；')+'\nB：'+Object.entries(state.b.result||{}).slice(0,4).map(x=>x.join('：')).join('；')+'\n结论：'+state.note;if(!input.value.includes(line)){input.value=(input.value.trim()?input.value.trim()+'\n\n':'')+line;input.dispatchEvent(new Event('input',{bubbles:true}))}lesson.querySelector('[data-gcl-tab="2"]')?.click();status.textContent='已写入实践作业证据（不自动勾选验收项）。'};
 el.querySelector('[data-gcl44-export]').onclick=()=>{if(!state.a){status.textContent='先记录一次实验。';return}v40Download(new Blob([JSON.stringify({route,lesson:ctx.title,output:ctx.output,...state},null,2)],{type:'application/json'}),'GCL-'+v40FileName(ctx.title)+'-实验.json')};
 el.querySelector('[data-gcl44-clear]').onclick=()=>{if(!confirm('清空当前课时这项实验的 A/B 记录与结论？'))return;for(const key of Object.keys(state))delete state[key];note.value='';persist();draw();status.textContent='已清空本轮记录。'};
 draw()
}
const gcl44FrameBase=v38OpenFrame;
v38OpenFrame=function(panel,route){
 gcl44FrameBase(panel,route);
 for(const d of panel.querySelectorAll('.gcl44-alternatives'))if(d.querySelector('[data-v38-activity][aria-selected="true"]'))d.open=true;
 gcl44EvidencePanel(panel,route);
};
function gcl44FoldNative(e,label){if(!e||e.closest('.gcl44-native-record'))return;const d=document.createElement('details');d.className='gcl44-native-record';const summary=document.createElement('summary');summary.textContent=label;e.before(d);d.append(summary,e)}
function gcl44TrimEmbed(){
 if(v38IsEmbed()&&!gcl44Protected(location.hash)&&!gcl44Combat(location.hash)&&/^#(?:classroom\/\d+|labs\/|realtime\/)/.test(location.hash)){
  document.body.classList.add('gcl44-embedded-lab');
  for(const e of document.querySelectorAll('.cc-lesson-heading,.cc-teacher-card,.cc-bottom-grid,.pg-hero,.pg-brief,.sl-context,.rt-context,.rt-video-ref,.pg-return,.rt-course-entry,#v30-class-nav'))e.classList.add('gcl44-duplicate');
  for(const e of document.querySelectorAll('.pg-evidence,.sl-record,.gf-evidence:has(#rt-save)'))gcl44FoldNative(e,'原活动笔记、日志与下载');
  const note=document.querySelector('#cc-notes');if(note)gcl44FoldNative(note.closest('label'),'原活动观察笔记');
 }else document.body?.classList.remove('gcl44-embedded-lab')
}
const gcl44EmbedAfter=v38EmbedAfterRender;
v38EmbedAfterRender=function(){gcl44TrimEmbed();gcl44EmbedAfter()};
const gcl44StudioInit=slLabInit;
slLabInit=function(pref){gcl44StudioInit(pref);if(v38IsEmbed())gcl44TrimEmbed()};
