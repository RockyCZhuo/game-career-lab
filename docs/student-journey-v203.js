/* V203: guided student routes without reinstating course tracking or embedded labs. */
const v203RoleHref=(page,name)=>'#'+page+(name?'/'+encodeURIComponent(name):'');
const v203LastRole=()=>{try{return localStorage.getItem('gcl-student-role')||''}catch{return ''}};
function v203Remember(name){if(cV2.tracks.some(t=>t.name===name))try{localStorage.setItem('gcl-student-role',name)}catch{}}
const v203OldHome=manualHome28;
manualHome28=function(){let role=v203LastRole(),choices='<option value="">请选择目标岗位</option>'+cV2.tracks.map(t=>'<option '+(t.name===role?'selected ':'')+'value="'+esc(t.name)+'">'+esc(t.name)+'</option>').join('');return v203OldHome().replace('<section class="home-nav-section','<section class="v203-start-section"><h2>你现在最需要解决什么？</h2><div class="v203-start-grid"><article class="card"><small>01 · 认识行业</small><h3>我还没选好岗位</h3><p>先认识开发分工，做一次轻量探索，再比较五个方向。</p><a class="btn" href="#trial/quick">12 题快速探索 ↗</a><a href="#roles">看职业路径</a></article><article class="card"><small>02 · 开始学习</small><h3>我已经有目标岗位</h3><p>选择方向，从公共基础或专业基础进入课堂。</p><select aria-label="目标岗位" id="v203-home-role">'+choices+'</select><a class="btn" id="v203-home-course" href="'+v203RoleHref('courses',role)+'">进入岗位课程 ↗</a></article><article class="card"><small>03 · 准备求职</small><h3>我想知道还差什么</h3><p>先用招聘要求核对自己的能力，再完成 CRA 评估、真题练习。</p><a class="btn" href="'+v203RoleHref('cra',role)+'">评估准备度 ↗</a><a href="'+v203RoleHref('jd',role)+'">查找岗位要求</a></article></div></section><section class="home-nav-section')};
document.addEventListener('change',e=>{let x=e.target;if(x.id==='v203-home-role'){v203Remember(x.value);document.querySelector('#v203-home-course').href=v203RoleHref('courses',x.value)}else if(['v5-course-role','cra-role'].includes(x.id)){v203Remember(cV2.tracks[+x.value]?.name)}else if(x.id==='resource-role'){const t=cV2.tracks[+x.value-1];if(t)v203Remember(t.name)}});
window.addEventListener('hashchange',()=>{let raw;try{raw=decodeURIComponent(location.hash.slice(1).split('/').slice(1).join('/')).split('~study~')[0]}catch{}if(raw)v203Remember(raw)});
const v203TrialInit=gcl145Init;
gcl145Init=function(){if(location.hash!=='#trial/quick'){v203TrialInit();return}let root=document.querySelector('#gcl145-content');if(!root)return;
 const candidates=gcl145Questions.map((q,i)=>({q,i})).filter(x=>x.q.kind!=='evidence'),indices=[...new Set(Array.from({length:12},(_,k)=>candidates[Math.floor(k*(candidates.length-1)/11)].i))],answers=Array.from({length:gcl145Questions.length},()=>[]);let step=0,result=false;
 const render=()=>{if(result){let r=gcl145Score(answers);if(r.known<4){root.innerHTML='<div class="gcl145-intro"><h1>暂时还需要更多线索</h1><p>你明确选择了 '+r.known+' 道题。暂不根据少量答案给岗位排名。不确定很正常，可以修改答案，或先阅读职业路径再完成完整版。</p><button data-quick="back" class="secondary">返回修改选择</button> <a class="btn" href="#roles">查看职业路径 ↗</a> <a class="btn" href="#trial">完整版试炼 ↗</a></div>';return}root.innerHTML='<div class="gcl145-intro"><h1>你的五个初步探索方向</h1><p>仅依据这12道情境题的兴趣线索排序，不是能力测验，也不代表录用概率。完整试炼能补充更多证据。</p><div class="v203-quick-results">'+r.top.map((x,i)=>'<article class="card"><h3>'+ (i+1)+' · '+esc(x.name)+'</h3><p>'+esc(x.work)+'</p><b>选择线索</b><ul>'+x.reasons.slice(0,3).map(h=>'<li>'+esc(h.o.label)+'</li>').join('')+'</ul><p><b>先试一件事：</b>'+esc(x.trial)+'</p><a href="'+v203RoleHref('courses',x.name)+'">进入课程 ↗</a> · <a href="'+v203RoleHref('roles',x.name)+'">查看职业路径 ↗</a></article>').join('')+'</div><button data-quick="back" class="secondary">修改选择</button> <a class="btn" href="#trial">继续完整56题试炼 ↗</a></div>';return}
 let i=indices[step],q=gcl145Questions[i],a=answers[i];root.innerHTML='<div class="gcl145-status"><b>快速探索 '+(step+1)+' / '+indices.length+'</b><div class="gcl145-progress"><i style="width:'+((step+1)/indices.length*100)+'%"></i></div></div><article class="gcl145-question"><h1 id="gcl145-title">'+esc(q.title)+'</h1><p>最多选三项。没有接触过或暂时无法判断的题，可以选择“不确定”；不会计入推荐分数。</p><div class="gcl145-options v206-quick-options" role="group" aria-label="多选答案">'+q.choices.map((o,j)=>'<button type="button" data-quick-option="'+j+'" class="gcl145-answer '+(a.includes(j)?'selected':'')+'" aria-pressed="'+a.includes(j)+'"><span class="gcl145-letter" aria-hidden="true">'+String.fromCharCode(65+j)+'</span><span class="v206-quick-label">'+esc(o.label)+'</span><span class="gcl145-tick" aria-hidden="true">'+(a.includes(j)?'✓':'○')+'</span></button>').join('')+'<button type="button" data-quick-option="-1" class="gcl145-answer '+(a.includes(-1)?'selected':'')+'" aria-pressed="'+a.includes(-1)+'"><span class="gcl145-letter" aria-hidden="true">?</span><span class="v206-quick-label">暂时不确定 / 还没了解过</span><span class="gcl145-tick" aria-hidden="true">'+(a.includes(-1)?'✓':'○')+'</span></button></div><p id="v203-quick-note" aria-live="polite">'+(a.includes(-1)?'本题选择不确定':('已选 '+a.length+' / 3 项'))+'</p><div class="gcl145-controls"><button data-quick="prev" class="secondary" '+(step===0?'disabled':'')+'>上一题</button><button data-quick="next" '+(!a.length?'disabled':'')+'>'+(step===indices.length-1?'查看初步推荐':'下一题')+'</button></div><a href="#trial">进入完整试炼</a></article>'};
 root.onclick=e=>{let b=e.target.closest('button');if(!b)return;let a=answers[indices[step]];if(b.hasAttribute('data-quick-option')){let v=+b.dataset.quickOption;if(v===-1){if(a.includes(-1))a.splice(0,a.length);else a.splice(0,a.length,-1)}else if(a.includes(v))a.splice(a.indexOf(v),1);else if(a.includes(-1))a.splice(0,a.length,v);else if(a.length<3)a.push(v);else {root.querySelector('#v203-quick-note').textContent='最多选择三项，请先取消一项。';return}render();[...root.querySelectorAll('[data-quick-option]')].find(n=>+n.dataset.quickOption===v)?.focus({preventScroll:true});return}else if(b.dataset.quick==='prev')step=Math.max(0,step-1);else if(b.dataset.quick==='next'&&a.length){if(step===indices.length-1)result=true;else step++}else if(b.dataset.quick==='back'){result=false;step=0}render()};render();
};
const v203Prereq={
 '系统策划':['绘制|流程|规则','玩家交互循环'], '数值策划':['掌握Excel','定义属性层级'], '战斗与玩法策划':['引擎|输入|原型','提炼最小玩法动词'], '关卡策划':['视口|坐标|Actor|场景搭建|白盒','搭建机制试验场'], '任务策划':['引擎|流程图|编辑器','定义状态及字段'], '剧情/文案策划':['文档|流程图|文本','嵌入玩家行动'], '技术策划':['变量|数据类型|工程','数据类型与函数'], '角色原画':['图层|画布|基础工具','绘制六组剪影'], '场景原画':['图层|透视|画布','绘制平面功能分区'], '3D角色':['建模|网格|坐标','建立头身与骨架'], '3D场景/道具':['建模|网格|坐标','制作标准网格'], '地编':['视口|坐标|地形|场景搭建','创建高低起伏'], '灯光':['视口|引擎|光源','设置曝光'], '绑定':['骨骼|建模|坐标','建立层级'], '动画':['关键帧|曲线|时间轴','制作重心转移'], '特效':['材质|粒子|引擎','设计形状语言'], '游戏UI/UX':['Figma|组件|布局|原型','梳理内容层级'], '技术美术':['材质|坐标|向量','向量与坐标'], '客户端开发':['变量|工程|控制流','变量类型与控制流'], '服务端开发':['工程|变量|控制流','建立服务端项目'], '引擎/工具开发':['工程|变量|控制流','建立工程'], 'QA测试':['测试用例|工具|缺陷','等价类分组'], '游戏音频':['音频|录制|编辑','录制基础音源'], 'CG/过场动画':['分镜|时间轴|镜头','绘制镜头草图'], '游戏数据分析':['Excel|SQL|数据表','建立玩家和事件表'], '运营/发行':['Excel|数据|文档','制定用户分层'], '项目管理':['表格|流程图|工具','拆解工作包']
};
const v203OldPlan=cra31PlanFor;
cra31PlanFor=function(t,i,v,target){let plan=v203OldPlan(t,i,v,target);if(i===1&&(v==null||v<=1)){let rows=cra31Lessons(t),[a,b]=v203Prereq[t.name]||['基础|工具',''],first=rows.find(x=>x.stage===1&&new RegExp(a,'i').test(x.theme))||rows.find(x=>x.stage===0&&new RegExp(a,'i').test(x.theme))||(t.name==='数值策划'?rows.find(x=>x.stage===2&&/掌握Excel/.test(x.theme)):null)||rows.find(x=>x.stage===2&&new RegExp(b,'i').test(x.theme)),second=rows.find(x=>x.stage===2&&new RegExp(b,'i').test(x.theme)&&x.href!==first?.href);if(first){plan.lessons=[first,...(second?[second]:[])];plan.tips='从 '+first.theme+' 开始，不要跳到复杂交付或联调。';plan.action='先完成 '+first.output+'；能独立打开、编辑、保存和重新打开源文件后，再做 '+(second?.output||'下一课的基础练习')+'。';plan.check='关掉教程，独立复现第一份产出；能说明使用的操作、输入和结果。';Object.assign(plan,cra31SelectResources(t,i,v??0,first))}}
 return plan};
const v203OldPlanCard=cra31PlanCard;
cra31PlanCard=function(t,p){let html=v203OldPlanCard(t,p);return html.replace('<h4>课外阅读与视频</h4>','<details class="v203-resource-fold"><summary>课外阅读与视频（按当前主题选择）</summary>').replace('<p class="cra31-checkpoint">','<p>若无法播放 YouTube，优先阅读上面的书籍章节，或在 <a href="'+v203RoleHref('resources',t.name)+'">本岗课外资料</a> 检索同一主题；不要把视频播放时长算作练习。</p></details><p class="cra31-checkpoint">')};
const v203OldJD=v4JDInit;
v4JDInit=function(){v203OldJD();const app=document.querySelector('#app'),directory=app?.querySelector('.company-directory'),search=app?.querySelector('#v4-jd-search');if(!directory||!search)return;let header=[...app.querySelectorAll('h2')].find(x=>x.textContent.includes('岗位证据检索'));if(!header)return;let wrap=document.createElement('section');wrap.className='v203-jd-jobs';header.before(wrap);for(let n=header;n;){let next=n.nextSibling;wrap.append(n);n=next}directory.before(wrap);
 let nav=document.createElement('div');nav.className='v203-switch';nav.innerHTML='<button data-v203-jd="jobs">查找岗位</button><button data-v203-jd="sources" class="secondary">企业与招聘渠道</button>';wrap.before(nav);const show=mode=>{wrap.hidden=mode!=='jobs';directory.hidden=mode!=='sources';directory.open=mode==='sources';nav.querySelectorAll('button').forEach(b=>{b.classList.toggle('secondary',b.dataset.v203Jd!==mode);b.setAttribute('aria-pressed',String(b.dataset.v203Jd===mode))})};nav.onclick=e=>{if(e.target.dataset.v203Jd)show(e.target.dataset.v203Jd)};show('jobs');
 directory.addEventListener('click',e=>{let a=e.target.closest('a[href^="#jd"]');if(a){show('jobs');wrap.scrollIntoView({block:'start'})}});
 let role='';try{role=decodeURIComponent(location.hash.split('/').slice(1).join('/'))}catch{}if(cV2.tracks.some(t=>t.name===role)){search.value=role;search.dispatchEvent(new Event('input',{bubbles:true}))}
 let note=document.createElement('p');note.className='v203-source-note';note.textContent='先查目标岗位，再按职级和证据筛选。公开职位正文比摘要或索引更适合判断技能要求；是否仍在招请核对原始招聘页。';header.after(note);
};
const v203OldLabList=gcl150List;
function v203LabMeta(r){const advanced=/管线|验收|联调|诊断|优化|热更新|专项测试|数据一致性|A\/B|预算|生产模拟/.test(r.name),time=advanced?'30–45 分钟':'15–30 分钟';return {level:advanced?'进阶':'入门体验',time,goal:r.description};}
gcl150List=function(root){v203OldLabList(root);let box=document.createElement('section');box.className='v203-lab-filters block';box.innerHTML='<h2>选择练习主题</h2><div class="v203-filter-grid"><label>岗位<select id="v203-lab-role"><option value="">全部岗位</option>'+[...new Set(gcl150Approved.map(r=>r.role))].map(n=>'<option>'+esc(n)+'</option>').join('')+'</select></label><label>难度<select id="v203-lab-level"><option value="">全部</option><option>入门体验</option><option>进阶</option></select></label><label>关键词<input id="v203-lab-search" placeholder="例如：状态、材质、曲线、关卡"></label></div><p id="v203-lab-empty" hidden>没有匹配项目，请调整筛选条件。</p>';root.prepend(box);let cards=[...root.querySelectorAll('.gcl149-card')];cards.forEach(c=>{let id=c.querySelector('a')?.getAttribute('href').split('/').pop(),r=gcl150Approved.find(x=>x.id===id);if(!r)return;let m=v203LabMeta(r);c.dataset.role=r.role;c.dataset.level=m.level;c.dataset.query=[r.name,r.role,r.description].join(' ').toLowerCase();let tags=c.querySelector('.gcl149-tags');tags?.insertAdjacentHTML('beforeend','<span>'+m.level+'</span><span>'+m.time+'</span>')});let role=box.querySelector('#v203-lab-role'),level=box.querySelector('#v203-lab-level'),q=box.querySelector('#v203-lab-search');const draw=()=>{let count=0;cards.forEach(c=>{c.hidden=!!((role.value&&role.value!==c.dataset.role)||(level.value&&level.value!==c.dataset.level)||!c.dataset.query?.includes(q.value.trim().toLowerCase()));if(!c.hidden)count++});root.querySelectorAll('.gcl157-role-section,.gcl157-discipline').forEach(s=>s.hidden=![...s.querySelectorAll('.gcl149-card')].some(c=>!c.hidden));box.querySelector('#v203-lab-empty').hidden=count!==0};role.onchange=level.onchange=q.oninput=draw;draw()};
const v203OldLabInit=gcl149ExperimentsInit;
gcl149ExperimentsInit=function(pref){v203OldLabInit(pref);let r=gcl150Mode(pref),host=document.querySelector('.gcl149-detail');if(!r||!host)return;let d=document.createElement('details'),m=v203LabMeta(r);d.className='v203-lab-first';d.innerHTML='<summary>第一次体验：'+m.level+' · '+m.time+'</summary><p><b>学习目标：</b>'+esc(m.goal)+'</p><ol><li>先按实验场内的操作说明运行默认方案，观察结果。</li><li>选一个与当前岗位任务相关的参数或规则，修改后用相同输入重试；每次只改变一项。</li><li>记录修改前后两组状态、截图或数字，说明变化是否满足目标。支持导出的实验可保存对应源文件；没有导出时保留截图。</li></ol><p>自由模式下可继续修改多个变量，复查意外结果。</p>';host.firstElementChild.after(d)};
const v203OldResource=v7ResourceInit;
v7ResourceInit=function(pref){v203OldResource(pref);const role=document.querySelector('#resource-role');if(!role)return;let shell=document.createElement('details');shell.className='v203-resource-start block';shell.innerHTML='<summary>不知从哪条资料开始？按目标岗位选择</summary><div id="v203-resource-picks"></div>';let tabs=document.querySelector('.study-tabs');if(!tabs)return;tabs.before(shell);function draw(){let t=cV2.tracks[+role.value-1],body=shell.querySelector('#v203-resource-picks');if(!t){body.innerHTML='<p>先在上方选择岗位，将推荐一份书籍阅读和一项视频练习。</p>';return}let p=cra31PlanFor(t,1,0,'junior'),b=p.book,v=p.video;body.innerHTML='<p><b>先完成：</b><a href="'+p.lessons[0]?.href+'">'+esc(p.lessons[0]?.theme||'本岗基础课')+'</a></p>'+(b?'<article><b>'+esc(b.title)+'</b><p>'+esc(b.loc||b.focus)+'</p><p>'+esc(b.practice||'结合第一课完成练习。')+'</p></article>':'')+(v?'<article><a href="'+esc(v.url)+'" target="_blank" rel="noopener noreferrer">'+esc(v.title)+' ↗</a><p>'+esc(v.practice||v.focus)+'</p></article>':'')+'<p>无法观看视频时，用同主题的书籍、在线文章或引擎手册完成上述练习。<a href="#engines">引擎手册 ↗</a></p>'};role.addEventListener('change',draw);draw()};
/* Keep the search tool; remove the historical progress/resume badges, which are no longer part of the course workflow. */
const v203OldDashboard=gclDashboard;
gclDashboard=function(t){return v203OldDashboard(t).replace(/(<div class="gcl-dashboard">)<div>[\s\S]*?<\/div>/,'$1').replace(/<a class="gcl-resume"[^>]*>[\s\S]*?<\/a>/,'')};
const v203OldQuestions=v4QuestionInit;
v4QuestionInit=function(legacy=false,pref=''){v203OldQuestions(legacy,pref);let role=document.querySelector('#v30-q-role');if(!role)return;let info=document.createElement('div');info.className='v203-source-note';role.closest('.v31-filters,.v30-q-filters,.toolbar')?.after(info);if(!info.isConnected)document.querySelector('#q-body')?.prepend(info);const draw=()=>{let r=role.value;if(!r){info.innerHTML='<p>按实际报考岗位与相邻岗位可迁移考点区分。选择目标岗位，查看是否已有直接公开面试记录。</p>';return}let rows=v30QRecords(),direct=rows.filter(x=>v30QDirect(x,r));info.innerHTML='<p><b>'+esc(r)+'：</b>'+(direct.length?'本库有直接报考该方向的公开记录。相邻岗位记录仅作可迁移考点。':'暂未收录可核实的直接报考该方向的公开记录；不要把其他岗位的题目当作本岗真题。')+' <a href="#interview/mock/'+encodeURIComponent(r)+'">查看本岗原创模拟题 ↗</a></p>'};role.addEventListener('change',draw);draw()};
/* V204 supplementary public candidate records, selected because they directly name the role. */
const v204CandidateRecords=[
 {company:'网龙网络',role:'游戏引擎开发',roles:['引擎/工具开发','客户端开发'],recruit:'校招',batch:'2023届春招',date:'2023-03-01',published:'页面显示5月15日编辑；年份未注明',rounds:'技术一面、HR面；后续测评',kind:'多轮流程与题目回顾',url:'https://www.nowcoder.com/discuss/491916091225128960',qa:[
 {question:'比较曾使用过的自研引擎、Unity 与 Unreal，各自适用什么开发条件？',answer:null},{question:'选一个自己贡献明确的项目，讲解技术难点、实现方式和玩法。',answer:null},{question:'如何诊断游戏性能？如何考虑渲染合批与绘制调用？',answer:null},{question:'讲解 GPU 渲染管线，以及顶点阶段和片元阶段各承担什么工作。',answer:null}],note:'候选人回顾的3月1日技术面约40分钟、HR面约10分钟；3月7日完成测评。此处只摘录公开考点，未提供的答复不补写。'},
 {company:'FunPlus 趣加',role:'游戏引擎开发',roles:['引擎/工具开发','客户端开发'],recruit:'校招',batch:'2023届春招',date:'2023-05-12',published:'页面显示5月15日编辑；年份未注明',rounds:'两次笔试、技术一面',kind:'多轮流程与题目回顾',url:'https://www.nowcoder.com/discuss/492275194971668480',qa:[
 {question:'比较 C++ 引用、指针和智能指针；解释共享所有权和弱引用的意义。',answer:null},{question:'共享所有权如何与 RAII 配合？多线程环境下需要考虑哪些问题？',answer:'候选人说明自己当时不了解 RAII 和多线程实现；曾提出加锁，面试官讨论了原子操作。'},{question:'比较常见排序算法的复杂度、稳定性，以及 Top-K 问题的处理方式。',answer:null},{question:'说明前后不同的渲染阶段、透明物体处理、延迟渲染及 PBR 的基本概念。',answer:null}],note:'原帖记录3月17日及3月24日笔试，5月12日技术面约75分钟；候选人没有公开完整答复。'},
 {company:'4399',role:'技术美术（渲染方向）',roles:['技术美术'],recruit:'校招',batch:'2023届春招',date:'2023-03-09',published:'2024-10-24 编辑',rounds:'笔试、技术一面、HR面',kind:'多轮流程与题目回顾',url:'https://www.nowcoder.com/discuss/469134743590666240',qa:[
 {question:'介绍技术美术的职责和 GPU 渲染流程，说明模型空间至世界空间的变换。',answer:null},{question:'比较前向与延迟渲染、视锥剔除、PBR 贴图和法线贴图。',answer:null},{question:'用已有项目说明卡通渲染效果、光照模型和 DCC 工具使用。',answer:null},{question:'介绍程序化纹理制作、Unity URP 与引擎优化的经验。',answer:null}],note:'原帖记载3月1日笔试、3月9日技术面约30分钟、3月17日HR面约20分钟；未公开的回答和实习细节不推断。'}
].map((r,i)=>({...r,id:'v204-candidate-'+i,source:'公开个人回忆（题意概括）',checked:'2026-12-11',types:['面试']}));
const v204OriginalRecords=v30QRecords;
v30QRecords=function(){let old=v204OriginalRecords(),urls=new Set(old.map(x=>x.url.split('?')[0]));return [...old,...v204CandidateRecords.filter(x=>!urls.has(x.url))]};
const v204LabStudy={
 move:['先用默认值完成一段相同方向的跑跳。','只调整加速度或制动，对比启动和停步的位置。','比较惯性与操作响应；说明哪种参数更适合精准平台动作。'],
 impact:['默认设置攻击同一目标数次。','只开关命中停顿，重复相同动作，再比较镜头反馈。','记录命中前后反馈、控制恢复时机；不要只给“更爽”作为结论。'],
 'enemy-ai':['保持同一场景，观察敌人在未感知、感知与追击状态的切换。','改动感知距离或丢失目标恢复条件，再沿同一路线试玩。','比较状态变化时机与玩家可利用的空隙。'],
 blockout:['用默认入口到目标走一次主路。','新建一条支路或回环，并添加可辨识地标。','走两条路线核对门锁、可达性和实际耗时。'],
 'system-graph':['运行原有资源与事件链，记录初始库存。','创建一条消耗或延时反馈并连接节点。','按相同周期运行，说明循环是否能持续、何时失衡。'],
 'numeric-arena':['记录默认角色属性及固定种子对局结果。','只改变一个成长或技能参数。','运行多局比较胜率和资源，区分单局运气与稳定趋势。'],
 'character-form':['先保存默认剪影和正面造型。','用比例和主形改变职业辨识，再检查侧面。','在缩小显示时比较两种剪影是否仍能读出功能。'],
 economy:['运行默认生产、加工、交易，记录库存。','只改变一种产出或回收节拍，推进相同天数。','观察库存、供需和价格；区分短期变化与长期失衡。'],
 'level-pacing':['按默认路线完成一次试玩。','改变一个遭遇或休息区间，不改变其他区段。','同路线复测各区段用时和失败点，判断节奏是否改善。'],
 'quest-network':['先接取默认任务并记录目标链。','添加一个条件或互斥分支，尝试不同接取顺序。','检验重复交互、未满足前置及完成奖励。'],
 'event-script':['运行默认 Actor 和事件规则。','编辑变量、条件或状态迁移，通过单步追踪运行。','检查事件顺序、未满足条件和同一事件重复触发。'],
 'animation-state':['以相同方向启动、转身和停步。','改变状态过渡时间或混合参数。','比较姿态突变、输入响应与停步连续性。'],
 'particle-material':['保存一个默认发射器效果。','只改变粒子寿命、混合或发射率。','检查画面用途和存活数量，避免以无意义高密度换视觉信息。'],
 'lighting-studio':['在同一镜头下观察主光和阴影。','改变单个光源位置或颜色，保持曝光口径。','比较视觉焦点、暗部可辨识与阴影成本。'],
 'shader-studio':['观察默认材质在固定光源下的表现。','只调整粗糙度或金属度，再切换渲染通道。','说明高光分布变化由哪项输入造成。'],
 'client-runtime':['操控原型记录默认移动和碰撞。','改变组件或时间步参数，保持输入路径。','看日志确认更新、碰撞、渲染顺序和稳定性。'],
 'multiplayer-server':['在默认延迟下轮换控制两个客户端。','提高延迟或丢包，保持同一移动序列。','比较权威状态、预测和插值的差异。'],
 'modular-assets':['用默认规格组装一个转角。','变更枢轴或模块尺寸，复用相同实例。','检查接缝、重叠、预算和替换是否可行。'],
 'ui-prototype':['先在玩家模式完成默认导航任务。','重新布置一个入口或改变组件状态。','切换设备复测可达性、返回和信息层级。'],
 'studio-production':['运行默认工作室排期直至首个里程碑。','变更一个工作包或人员分配。','观察依赖阻塞、成本和交付日期，写出调整理由。'],
 'scene-composition':['保留默认镜头，观察前中后景。','拖动主要体块并调整机位或焦距。','比较视觉焦点、遮挡和空间深度。'],
 'character-style':['保存默认色彩方案。','调整主辅色或明度，头部与造型不变。','切换灰度和小尺寸，检查层次与角色辨识。'],
 'scene-atmosphere':['走一次默认场景，记下第一个叙事线索。','调整灯光氛围或移动一个关键道具。','沿原路线复测线索发现顺序、情绪和可读性。'],
 'character-topology':['观察默认肘膝弯折。','调整局部环线密度或权重过渡。','比较伸展与压缩处的网格形变和边长异常。'],
 'character-asset':['观察默认角色材质与UV图集。','调整纹素密度、贴图尺寸或LOD。','检查接缝、材质与几何成本，保留可交付配置。'],
 'prop-optimization':['查看默认道具的显示和碰撞代理。','更换一档LOD或减少独立材质。','比较远近表现、复用和预算，再确认碰撞不变。'],
 'terrain-sculpt':['从入口步测默认地形。','在阻塞坡段进行平滑或局部雕刻。','沿相同路线复测坡度与可达性，查看高度图。'],
 'foliage-world':['巡查默认植被与主路。','修改密度或局部手工布置，保留动线。','核查碰撞、远景LOD、分区加载及预算。'],
 'rig-controls':['播放默认姿态并观察关节转向。','切换FK与IK或拖动目标。','比较末端可达性、弯曲方向、极限姿势。'],
 'skin-weights':['选择肘部顶点，播放默认弯曲。','重新分配相邻骨骼权重。','在弯曲和扭转姿态中核对归一化、夹角和接缝。'],
 'animation-curves':['播放默认运动，找出接触时间。','修改一段关键帧切线或接触区间。','复测速度曲线和脚滑，检查起止姿态。'],
 'vfx-timing':['观察预警、命中和消散的默认时间。','调整某层时间窗，保持技能逻辑不变。','验证提示是否先于生效，并比较并发预算。'],
 'space-lighting':['巡查默认研究站并找地标。','改一盏灯或时段色光。','复走路径，比较明暗过渡、地标辨识与灯光预算。'],
 'asset-pipeline':['加载默认资产列表，选一条违规记录。','修正命名或规格，观察依赖。','复查已通过资源、有效版本与场景预算。'],
 'usability-lab':['在默认方案完成任务并记录失败点。','改一个入口、信息层级或视觉状态。','使用同任务试测另一版，比较首步、时间和恢复。'],
 'client-loading':['走过默认场景切换，记等待与内存峰值。','调整预载或缓存引用，尝试再次切换。','查看异步队列、释放、故障重试和用户等待。'],
 'server-session':['让多个客户端进入同一房间并完成流程。','使一个本地客户端断线，执行正常恢复。','查看会话、奖励回执及状态是否一致。'],
 'engine-raster':['固定相机，观察默认渲染的深度和剔除。','改动一个几何、剔除或深度设置。','比较遮挡、Overdraw与耗时。'],
 'pcg-tool':['生成默认种子地图并从入口试玩。','调整一项规则或局部修补地图。','批量生成并检查可达、质量约束及种子复现。'],
 'qa-reproduction':['在默认教学版本重现一个功能异常。','写出边界用例、操作步骤和预期，再切换修订版。','执行相同步骤，确认修复和至少一个相邻功能回归。'],
 'qa-performance':['按默认设备走完三信标。','换一档画质或设备模型，保持测试路线。','比较帧时间、内存峰值及输入/安全区兼容情况。'],
 'audio-effects':['试听同一事件的默认效果。','修改包络、裁剪或层叠，再绑定回原事件。','比较可辨识度、响度和触发同步；导出音频。'],
 'spatial-audio':['沿地图固定路线移动侦听器。','改变衰减距离、遮挡或音乐状态。','比较声像、音量和状态音乐切换。'],
 'cinematic-storyboard':['播放默认三维镜头顺序。','改变一个镜头焦距、机位或时长。','检查关键动作有无被遮挡、轴线与衔接。'],
 'cinematic-delivery':['播放默认过场，记录逻辑结束状态。','移动音画或字幕时间点，并尝试跳过。','检查正常完成和跳过后视听与控制权一致。'],
 'telemetry-funnel':['完成一次信标任务，查看实际事件。','调整埋点或导入带缺失/重复的合成样本。','先对齐定义，再比较去重后的漏斗和留存。'],
 'ab-experiment':['分别体验两个默认信标版本。','设定主指标和护栏，运行相同随机化条件。','比较分群和区间，检查样本偏差而非只看均值。'],
 'dialogue-branch':['完成默认对白，记下选择对应结局。','修改节点条件、变量或一个选项。','从初始状态重新遍历所有可达分支，查看版面和逻辑。'],
 'narrative-beats':['探索默认港口并记录人物目标。','移动一段节拍或改变一条世界规则。','复走原路线，检查线索前置、后果和制作范围。'],
 'liveops-calendar':['试玩默认活动并查看周计划。','修改一个时限、门槛或奖励条件。','核查分群可达性、QA时间与值班负载。'],
 'publishing-launch':['试玩默认光路并截取实际画面。','修改一项商店素材或渠道预算。','观察模拟漏斗，复核素材真实性和上线风险。'],
 'system-release':['在默认版本完成一次信标维修。','编辑一项规则或配置，构造重试场景。','对照客户端与权威状态及验收条件。'],
 'quest-handoff':['分别试玩双路线任务。','编辑一条对白或Actor绑定，并检查存档恢复。','核对目标日志、标记、奖励以及任务完成条件。'],
 'data-toolchain':['驾驶默认能量艇并记录配置版本。','按约定修改模板和实例参数，再校验本地JSON。','验证兼容热更新与回退，检查输入、输出和QA证据。'],
 'release-review':['试玩基线和候选版本同一分拣场景。','评审一个缺陷工单、范围和人员容量。','修订后复测并核对发布门槛与回退证据。']
};
const v204PreviousLabInit=gcl149ExperimentsInit;
gcl149ExperimentsInit=function(pref){v204PreviousLabInit(pref);let r=gcl150Mode(pref),d=document.querySelector('.v203-lab-first'),steps=v204LabStudy[r?.id];if(!d||!steps)return;let ol=d.querySelector('ol');ol.innerHTML=steps.map(x=>'<li>'+esc(x)+'</li>').join('');d.querySelector('summary').textContent='入门任务（可展开） · '+v203LabMeta(r).time};
