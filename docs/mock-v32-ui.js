/* Assessment patterns: the link is evidence of a hiring method, never an attribution of our invented tasks. */
const v32Patterns={
 system:{label:'机制设计、业务拆解与边界',explain:'公开策划考核常先问游戏及作品，再从一个具体机制追问规则、目的与异常。作业也可能是限时竞品拆解或设计文档。',i:[2,0,1,17,24],d:[16,13]},
 narrative:{label:'世界观、角色表达与互动叙事',explain:'朝夕光年和多家游戏文案公开面经包含人物冲突、剧情反转、临时关键词创作、作品和互动表达。任务策划侧参考相邻文案/系统岗位的内容，模拟另加入原创任务状态和上下游配置。',i:[21,22,23,24,2],d:[16]},
 numeric:{label:'概率、公式反推与数据验算',explain:'数值笔试既有数学与简单编程，也会把公式放回玩家体验；面试有机会重新解释笔试或拆解真实数值。',i:[3,4,5,17],d:[17,16]},
 combat:{label:'技能定位、体验与生态',explain:'战斗方向公开回顾讨论PVP/PVE、角色技能、新旧角色共存以及与不同部门协调。原型练习将体验判断转成可观测参数。',i:[0,2],d:[1,2]},
 level:{label:'关卡拆解、白盒与试玩验证',explain:'真题既包括竞品三消关卡作业，也包括引擎白盒；复盘会追问道具、空间与设计取舍。不同品类不共享同一具体题干。',i:[1,2],d:[27,1,2]},
 art:{label:'参考→生产资产→测试复盘',explain:'公开美术实作分别展示从概念到角色、模块、道具或引擎场景；笔试与面试题较少公开时，用这些实作的生产约束转成教研问题。',i:[],d:[15,4,5,6,7,8,9,24,25]},
 levelart:{label:'模块场景、路线与环境生产',explain:'公开候选人场景实作写明灰材质或小型引擎场景；结合招聘流程中对场景资产融入、工作方法和时间分配的考核。',i:[],d:[24,25,30,5,8]},
 light:{label:'实时照明与场景表现',explain:'场景美术作业可观察照明方法、模块化与中性光交付；本次未找到独立灯光正式笔试，以下是邻近场景岗位证据转化。',i:[],d:[24,25,8]},
 rig:{label:'可动画控制、骨骼变形及交接',explain:'Emerald City Games公开署名的绑定测试明确区分身体/面部、驱动控制和干净文件；模拟改用原创四足角色。',i:[],d:[21]},
 anim:{label:'动作时序、多视图与可生产文件',explain:'Emerald City Games的公开动画测试以及候选人视频岗位作业说明，能看到连续动作、清晰展示与流程记录的重要性。',i:[],d:[20,19]},
 vfx:{label:'引擎特效、工具实现与技术约束',explain:'公开VFX测试要求在项目内完成指定场景效果及创作记录；技术美术借鉴同类Shader与引擎工具考核。',i:[25],d:[22,21,18,7]},
 ui:{label:'交互流程、原型和答辩',explain:'网易交互候选人提交原型、源文件和演示，两轮解释方案；另一公开回顾也围绕作品集及游戏交互。',i:[11,12],d:[28,10]},
 tech:{label:'真实场景编程、工具与可靠性',explain:'游戏技术面经涉及同步、数据结构、内存与项目实现；公开程序作业要求可运行工程或工具交付。',i:[16,18,19,20,25],d:[0,18,23,14]},
 client:{label:'编程基础、网络一致性和功能原型',explain:'公开客户端/服务端面经包含TCP/UDP、帧/状态同步、数据库和实际项目；Unity程序实作提供可运行任务证据。',i:[16,9,18,19,20,25],d:[23,0,29,11]},
 qa:{label:'业务场景测试、异常与回归',explain:'巨人、麦吉太文和米哈游候选人回忆包含掉落、活动宕机恢复、连锁技能、组队邀请和权限测试。',i:[6,7,8,9,10],d:[11,18]},
 audio:{label:'线性配声与交互声音',explain:'高校报道记录了真实声音测试的26秒影像配声；公司招聘说明也确认可能有声音测试。交互声音部分是原创扩展。',i:[],d:[26,31]},
 data:{label:'指标口径、业务诊断与归因',explain:'网易游戏数据分析实习面经和腾讯游戏运营公开转载都考留存、用户分层及埋点诊断；可转成可复算的合成数据练习。',i:[15,14,6],d:[17]},
 ops:{label:'增长、留存、活动与复盘',explain:'公开运营记录按用户增长、留存变化和数据指标追问；公开策划与用研作业则提供分析与方案提交形式。',i:[14,15],d:[16,17]},
 pm:{label:'跨岗协调、排期与风险',explain:'网易项目管理三面公开回忆明确谈到初入团队、负责人沟通、游戏角色排期和PM价值；原创新项目题将排期改为可核算的团队依赖。',i:[13],d:[]}
};
function v32Time(minutes){return minutes>=120?(minutes/60)+'小时':minutes+'分钟'}
function v32MockRows(){
 return v32Packs.flatMap((p,pi)=>p.rows.map((r,j)=>{
  let [t,title,minutes,level,task,deliver,answer,marks]=r,weights=t==='D'?[40,35,25]:t==='I'?[35,40,25]:[40,35,25];
  let criteria=marks.split('|').map((k,i)=>({name:k,points:weights[i]}));
  return {id:'m32-'+String(pi+1).padStart(2,'0')+'-'+(j+1),role:p.role,roles:[p.role],type:{W:'模拟笔试',I:'模拟面试',D:'模拟Demo'}[t],format:t==='D'?'岗位实作':t==='I'?'现场表达与追问':'限时作答',title,minutes,level,context:p.context,tools:p.toolset,task,deliver,answer,criteria,rubric:criteria.map(c=>c.name+c.points).join('；'),pattern:p.pattern,index:j};
 }));
}
const v32MockCache=v32MockRows();
const v32RealEvidence=v30QRecords();
v31MockRows=v32MockRows;
function v32SourceRefs(x){
 let pack=v32Patterns[x.pattern],inRows=v30InterviewRows,dm=v31DemoObjects();
 const ir=(i)=>{let r=inRows[v32IStart+i];return r?{company:r[0],actual:r[1],roles:r[2],url:r[9],label:r[7]+' · '+r[8],evidence:'笔面试公开记录',direct:v30QDirect({role:r[1]},x.role)}:null};
 const dd=(i)=>{let d=dm[i];return d?{company:d.company,actual:d.role,roles:d.roles,url:d.url,label:d.title,evidence:d.source,direct:v30QDirect(d,x.role)||({'动画':/Animation Artist|动画师/,'绑定':/Rigging/,'特效':/VFX Artist/,'游戏音频':/Sound Designer|声音设计/,'3D场景/道具':/环境美术|Environment Artist|3D美术|场景\/道具/,'客户端开发':/Unity开发|Unity程序|programmer/i,'游戏UI/UX':/交互设计|UI\/UX/}[x.role]?.test(d.role)??false)}:null};
 let refs=[...pack.i.map(ir),...pack.d.map(dd)].filter(Boolean);
 for(let r of v32RealEvidence.filter(r=>r.roles.includes(x.role)&&v30QDirect(r,x.role)).slice(0,3))refs.push({company:r.company,actual:r.role,roles:r.roles,url:r.url,label:r.rounds+' · '+r.kind,evidence:'笔面试公开记录',direct:true});
 let relevant=refs.filter(r=>r.roles.includes(x.role));
 if(!relevant.length)relevant=refs;
 const want=x.type==='模拟Demo'?r=>r.evidence!=='笔面试公开记录':r=>r.evidence==='笔面试公开记录';
 relevant.sort((a,b)=>Number(b.direct)-Number(a.direct)||Number(want(b))-Number(want(a)));
 return relevant.filter((r,i,a)=>a.findIndex(y=>y.url===r.url)===i).slice(0,3);
}
function v32ResearchPanel(){
 return '<details class="v32-research"><summary>真题归纳：各岗位考核方式与转化依据</summary><p>这里归纳公开样本的命题形式，不是市场频率统计。未检索到独立岗位直接笔试/面试时，保留相邻岗位来源并明确标注。</p><div class="v32-pattern-list">'+Object.values(v32Patterns).map(p=>'<article><h4>'+esc(p.label)+'</h4><p>'+esc(p.explain)+'</p></article>').join('')+'</div><p><a href="reports/question-research-v32-2026-12-06.json" target="_blank" rel="noopener">查看本轮来源与归档 ↗</a></p></details>';
}
const v32MockStorageKey='gcl_v32_mock_progress';
const v32Progress=(()=>{try{let p=JSON.parse(localStorage.getItem(v32MockStorageKey)||'{}');return p&&typeof p==='object'?p:{}}catch{return {}}})();
function v32Save(){try{localStorage.setItem(v32MockStorageKey,JSON.stringify(v32Progress))}catch{}}
const v32Clocks=new Map();
function v32Clock(x){
 let v=v32Clocks.get(x.id);if(!v){v={remaining:x.minutes*60,deadline:0};v32Clocks.set(x.id,v)}
 let left=v.deadline?Math.max(0,Math.ceil((v.deadline-Date.now())/1000)):v.remaining;
 if(v.deadline&&left===0){v.deadline=0;v.remaining=0}
 return {v,left};
}
function v32ClockText(n){return String(Math.floor(n/3600)).padStart(2,'0')+':'+String(Math.floor(n/60)%60).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function v32Card(x){
 const refs=v32SourceRefs(x),p=v32Patterns[x.pattern],saved=v32Progress[x.id]||{},score=saved.score||[],done=saved.done===true;
 const total=score.reduce((a,b)=>a+(Number(b)||0),0);
 const level=x.level==='基础'?'foundation':'advanced';
 return '<article class="v32-task" id="'+esc(x.id)+'"><div class="v32-task-head"><div><div class="v32-meta"><span class="tag '+level+'">'+esc(x.level)+'</span><span class="tag">'+esc(x.type)+'</span><small>'+esc(x.role)+' · '+esc(x.id.toUpperCase())+'</small></div><h3>'+esc(x.title)+'</h3></div><div class="v32-time"><span>建议用时</span><strong>'+esc(v32Time(x.minutes))+'</strong></div></div><div class="v32-context"><strong>项目背景</strong> '+esc(x.context)+'</div><div class="v32-prompt"><h4>考核任务</h4><p>'+esc(x.task)+'</p><h4>提交要求</h4><p>'+esc(x.deliver)+'</p><p class="v32-tools">可用工具：'+esc(x.tools)+'。练习项目、数值与限制均为原创，不构成任何企业原题。</p></div><div class="v32-controls"><button type="button" class="btn btn-secondary" data-v32-clock="'+x.id+'">开始计时</button><button type="button" class="btn btn-secondary" data-v32-reset="'+x.id+'">重置</button><output data-v32-timer="'+x.id+'" aria-label="剩余时间">'+v32ClockText(v32Clock(x).left)+'</output><label class="v32-done"><input type="checkbox" data-v32-done="'+x.id+'" '+(done?'checked':'')+'> 已完成</label></div><details class="v32-answer"><summary>作答后核对：参考解法 / 实作验收与评分</summary><h4>参考思路 / 验收关键点</h4><p>'+esc(x.answer)+'</p><h4>自评分（满分100，非企业评分线）</h4><p class="v32-tools">每项0＝未体现，约半分＝部分成立但缺重要证据，满分＝关键点完整且可核验。</p><div class="v32-rubric">'+x.criteria.map((c,i)=>'<label><span>'+esc(c.name)+'</span><div><input type="number" min="0" max="'+c.points+'" step="1" value="'+esc(score[i]??0)+'" data-v32-score="'+x.id+':'+i+'" aria-label="'+esc(c.name)+'得分"><span> / '+c.points+'</span></div></label>').join('')+'</div><p class="v32-result">我的总分：<output data-v32-total="'+x.id+'">'+total+'</output> / 100</p></details><details class="v32-evidence"><summary>真实考核方式参考 · 非企业原题</summary><p>'+esc(p.explain)+'</p><ul>'+refs.map(r=>'<li><span class="tag">'+esc(r.direct?'同岗证据':'关联岗位/考核形式')+'</span> <a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.company+' · '+r.actual+' · '+r.label)+' ↗</a><small>'+esc(r.evidence)+'</small></li>').join('')+'</ul><p class="career-source">根据公开样本归纳考核能力，所有模拟任务均重新原创；无公开答案的真题不被当成标准答案。</p></details></article>';
}
function v32MockDraw(initial='',initialRole='',projectTarget=null){
 const box=$('#q-body'),records=v32MockCache,roleOptions=curriculumV2.tracks.map(x=>x.name);
 box.innerHTML='<section class="v32-intro"><div><span class="eyebrow">GCL · PRACTICE STUDIO</span><h2>原创模拟题库与就业实战</h2><p>按岗位完成模拟笔试、面试、Demo和完整作品项目。</p></div><div class="v32-intro-steps"><span>01 限时笔试</span><span>02 专业面试</span><span>03 岗位实作</span><span>04 就业实战项目</span></div></section>'+v32ResearchPanel()+'<div class="v30-q-filters v32-filters"><label>检索关键词<input id="v31-mock-search" type="search" placeholder="概率、Shader、排期、状态机"></label>'+v30QSelect('v31-mock-role','意向岗位',roleOptions)+v30QSelect('v31-mock-type','练习类型',['模拟笔试','模拟面试','模拟Demo','就业实战项目'])+v30QSelect('v32-mock-level','难度',['基础','进阶'])+v30QSelect('v32-mock-status','训练进度',['未完成','已完成'])+'</div><div id="v32-role-plan"></div><div class="v32-results-head" id="v32-summary"></div><div id="v31-mock-results"></div><div id="v38-project-root"></div>';
 if(initial)$('#v31-mock-type').value=initial;const preferred=initialRole||v38Role().name;if(roleOptions.includes(preferred))$('#v31-mock-role').value=preferred;
 function updateClocks(){const host=document.querySelector('#v31-mock-results');if(!host)return;host.querySelectorAll('[data-v32-timer]').forEach(o=>{const x=records.find(r=>r.id===o.dataset.v32Timer);if(!x)return;let {v,left}=v32Clock(x);o.textContent=v32ClockText(left);let b=host.querySelector('[data-v32-clock="'+x.id+'"]');if(b)b.textContent=v.deadline?'暂停计时':left===0?'时间到 · 重置再练':left===x.minutes*60?'开始计时':'继续计时'})}
 if(window.v32ClockInterval)clearInterval(window.v32ClockInterval);
 window.v32ClockInterval=setInterval(()=>{if(!document.querySelector('#v31-mock-results')){clearInterval(window.v32ClockInterval);window.v32ClockInterval=null;return}updateClocks()},500);
 function bind(root){
  root.querySelectorAll('[data-v32-clock]').forEach(b=>b.onclick=()=>{let x=records.find(r=>r.id===b.dataset.v32Clock),{v,left}=v32Clock(x);if(!left)return;if(v.deadline){v.remaining=left;v.deadline=0}else v.deadline=Date.now()+left*1000;updateClocks()});
  root.querySelectorAll('[data-v32-reset]').forEach(b=>b.onclick=()=>{v32Clocks.delete(b.dataset.v32Reset);updateClocks()});
  root.querySelectorAll('[data-v32-done]').forEach(b=>b.onchange=()=>{const id=b.dataset.v32Done;v32Progress[id]={...(v32Progress[id]||{}),done:b.checked};v32Save();if($('#v32-mock-status').value)draw();else drawPlan()});
  root.querySelectorAll('[data-v32-score]').forEach(b=>b.onchange=()=>{const [id,k]=b.dataset.v32Score.split(':'),x=records.find(r=>r.id===id);let prev=v32Progress[id]||{},score=[...(prev.score||[0,0,0])];score[k]=Math.min(x.criteria[k].points,Math.max(0,Math.trunc(Number(b.value)||0)));b.value=score[k];v32Progress[id]={...prev,score};v32Save();const total=root.querySelector('[data-v32-total="'+id+'"]');if(total)total.textContent=score.reduce((s,v)=>s+v,0)});
  updateClocks();
 }
 function drawPlan(){
  let role=$('#v31-mock-role').value,plan=$('#v32-role-plan');if(!role){plan.innerHTML='';return}
  let list=records.filter(x=>x.role===role),count=list.filter(x=>v32Progress[x.id]?.done).length;
  const units=['模拟笔试','模拟面试','模拟Demo'].map(t=>({type:t,items:list.filter(x=>x.type===t)}));
  plan.innerHTML='<section class="v32-role-plan"><div class="v32-plan-head"><div><h3>'+esc(role)+' · 整套训练</h3><p>'+esc(role==='战斗与玩法策划'?'《雾港信标》：机制规则与战斗反馈两组模拟训练；选做题可以独立完成，最终用同一项目整合学习成果。':list[0].context)+' · 完成 '+count+'/'+list.length+'</p></div><a class="btn btn-secondary" href="#courses">返回课程中心 ↗</a></div><div class="v32-exam-grid">'+units.map((u,i)=>'<div class="v32-exam-phase"><small>阶段 0'+(i+1)+' · '+esc(v32Time(u.items.reduce((s,x)=>s+x.minutes,0)))+'</small><h4>'+esc(u.type)+'</h4>'+u.items.map(x=>'<button type="button" class="v32-jump" data-v32-jump="'+x.id+'">'+(v32Progress[x.id]?.done?'✓ ':'')+esc(x.title)+'</button>').join('')+'</div>').join('')+'<div class="v32-exam-phase"><small>阶段 04</small><h4>就业实战项目</h4><button type="button" class="v32-jump" id="v38-project-jump">打开项目课与作品验收</button></div></div></section>';
  const proj=plan.querySelector('#v38-project-jump');if(proj)proj.onclick=()=>{$('#v31-mock-type').value='就业实战项目';$('#v31-mock-search').value='';draw();document.querySelector('#v38-project-root').scrollIntoView({block:'start'})};plan.querySelectorAll('[data-v32-jump]').forEach(b=>b.onclick=()=>{let x=records.find(r=>r.id===b.dataset.v32Jump);$('#v31-mock-search').value='';$('#v31-mock-type').value=x.type;$('#v32-mock-level').value='';$('#v32-mock-status').value='';draw();document.getElementById(x.id)?.scrollIntoView({block:'start',behavior:'smooth'})});
 }
 function draw(){let q=$('#v31-mock-search').value.trim().toLowerCase(),r=$('#v31-mock-role').value,t=$('#v31-mock-type').value,level=$('#v32-mock-level').value,status=$('#v32-mock-status').value;
  let list=records.filter(x=>(!r||x.role===r)&&(!t||x.type===t)&&(!level||x.level===level)&&(!q||[x.title,x.task,x.deliver,x.context,x.tools,x.role,v32Patterns[x.pattern].label].join(' ').toLowerCase().includes(q))&&(!status||(status==='已完成'?v32Progress[x.id]?.done:!v32Progress[x.id]?.done)));
  drawPlan();const project=$('#v38-project-root'),track=curriculumV2.tracks.find(x=>x.name===r),showProject=(!t||t==='就业实战项目');project.hidden=!showProject;$('#v32-summary').hidden=$('#v31-mock-results').hidden=t==='就业实战项目';if(showProject&&track){v38MountProject(project,track,projectTarget);projectTarget=null}else if(showProject){project.dataset.role='';project.innerHTML='<p class="note">请选择意向岗位，查看对应就业实战项目。</p>'}$('#v32-summary').innerHTML='<h3>匹配训练题 <span>'+list.length+'</span></h3><p>原创练习 · 先作答再看验收。</p>';
  dbList27('#v31-mock-results',list,rows=>rows.length?'<div class="v32-task-list">'+rows.map(v32Card).join('')+'</div>':'<div class="note">没有匹配的模拟题；请调整岗位、题型或关键词。</div>',{bind});
 }
 $('#v31-mock-search').oninput=draw;['#v31-mock-role','#v31-mock-type','#v32-mock-level','#v32-mock-status'].forEach(id=>$(id).onchange=draw);draw()
}
v31MockDraw=v32MockDraw;
/* Preserve existing routes and tab labels, so students and bookmarks keep working. */
