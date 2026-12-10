/* V209: a short actionable CRA prescription; details remain available below. */
function v209CraDraw(){const box=document.getElementById('v209-cra-now'),select=document.getElementById('cra-role');if(!box||!select)return;const t=cV2.tracks[+select.value],target=document.getElementById('cra31-target')?.value||'junior',weekly=Number(document.getElementById('cra31-weekly')?.value)||8;if(!t)return;
 let scores=Array.from({length:6},(_,i)=>{let b=document.querySelector('[data-cra31-score="'+i+'"][aria-pressed="true"]');return b&&Number(b.dataset.value)>=0?Number(b.dataset.value):null}),evaluation=cra31Score(t,scores,target),rated=scores.filter(x=>x!==null).length;
 if(rated!==6){box.innerHTML='<h3>先完成自己的六项评估</h3><p>已评估 '+rated+'/6 项。填完后会根据实际差距生成今天和本周的学习任务；没有相关经验时选0，不要为了提高分数而猜测。</p>';return}
 let gaps=evaluation.gaps.filter(g=>!g.missing&&g.shortfall>0),fallback=false;if(!gaps.length){gaps=evaluation.gaps.filter(g=>g.v<5);fallback=true}let ps=gaps.slice(0,2).map(g=>cra31PlanFor(t,g.i,g.v,target));if(!ps.length){box.innerHTML='<h3>下一步：用真实要求复核</h3><p>你已将六项自评设为最高水平。请对照招聘JD和模拟题，验证独立交付是否稳定；评分不是录用保证。</p><a href="#jd/'+encodeURIComponent(t.name)+'">查岗位要求 ↗</a>';return}
 let p=ps[0],today=p.lessons[0],unique=new Map();ps.forEach(z=>z.lessons.forEach(l=>{if(!unique.has(l.href))unique.set(l.href,l)}));let cap=Math.max(1,Math.min(3,Math.floor(weekly/2))),week=[...unique.values()].slice(0,cap),books=new Map(),videos=new Map();ps.forEach(z=>{if(z.book&&!books.has(z.book.title))books.set(z.book.title,z.book);if(z.video&&!videos.has(z.video.url))videos.set(z.video.url,z.video)});let dim=craDims[p.i]?.name||'当前短板',courseH=week.length,practiceH=Math.max(1,weekly-courseH-1);let criterion='';try{let m=v38Modules(t,today.stage)[today.mi],it=m.items[today.li],plan=v8Plan(it,m,t,v38StageKeys[today.stage]||'就业实战');criterion=String(plan.criterion||'').replace(/^本课请完成「[^」]+」[；;，。]?/,'').split(/[；;。]/).filter(Boolean).slice(0,2).join('；')}catch{}
 if(p.i===1&&p.level<=1)criterion=v209PrereqCheck(t,p,today)||criterion;
 box.innerHTML='<div class="v209-cra-heading"><h3>先解决这一项，而不是一次学完所有资料</h3><span class="tag">'+esc(fallback?'继续精修':'优先短板：'+dim)+'</span></div><div class="v209-cra-grid"><article><small>01 · 今天</small><h4>'+esc(today.theme)+'</h4><p>完成：'+esc(today.output)+'</p><a class="btn" href="'+today.href+'">打开本课 ↗</a></article><article><small>02 · 本周 · '+weekly+' 小时</small><ol>'+week.map(l=>'<li><a href="'+l.href+'">'+esc(l.theme)+'</a><br><small>'+esc(l.output)+'</small></li>').join('')+'</ol><p>'+courseH+'h课堂 · '+practiceH+'h实际制作与复测 · 1h选读</p></article><article><small>03 · 何时提高评分</small><h4>先交付，再复评</h4><p>'+esc(criterion||p.check)+'</p><p>'+esc(p.check)+'</p></article></div><details class="v209-cra-read"><summary>本周参考资料（去重，不必全看）</summary>'+[...books.values()].map(b=>'<p><b>优先阅读：</b>'+esc(b.title)+'<br><small>'+esc(b.loc||b.focus)+'</small></p>').join('')+[...videos.values()].map(v=>'<p><b>选读视频：</b><a href="'+esc(v.url)+'" target="_blank" rel="noopener noreferrer">'+esc(v.title)+' ↗</a></p>').join('')+'<p>读完后回到上面的交付任务。不能播放视频时，从本岗书籍、文章和官方手册借用同主题方法。</p></details>';
}
const v209CraBase=v7CraInit;
v7CraInit=function(pref){v209CraBase(pref);let plan=document.querySelector('#cra31-plan'),schedule=document.querySelector('#cra31-schedule');if(!plan||!schedule)return;let box=document.createElement('section');box.id='v209-cra-now';box.className='v209-cra-now';plan.querySelector('h2')?.after(box);let details=document.createElement('details');details.className='v209-cra-schedule';details.innerHTML='<summary>查看完整四周安排</summary>';schedule.before(details);details.append(schedule);v209CraDraw();let observer=new MutationObserver(()=>v209CraDraw());observer.observe(schedule,{childList:true});};
const v209LabFilters={role:'',level:'',q:''};
const v209ListBase=gcl150List;
gcl150List=function(root){v209ListBase(root);let role=root.querySelector('#v203-lab-role'),level=root.querySelector('#v203-lab-level'),q=root.querySelector('#v203-lab-search');if(!role||!level||!q)return;role.value=v209LabFilters.role;level.value=v209LabFilters.level;q.value=v209LabFilters.q;q.dispatchEvent(new Event('input',{bubbles:true}));const update=()=>{v209LabFilters.role=role.value;v209LabFilters.level=level.value;v209LabFilters.q=q.value};role.addEventListener('change',update);level.addEventListener('change',update);q.addEventListener('input',update);let clear=document.createElement('button');clear.className='secondary';clear.type='button';clear.textContent='清除筛选';clear.onclick=()=>{role.value=level.value=q.value='';q.dispatchEvent(new Event('input',{bubbles:true}));update()};root.querySelector('.v203-filter-grid')?.append(clear)};
const v209ResourceBase=v7ResourceInit;
v7ResourceInit=function(pref){v209ResourceBase(pref);let shell=document.querySelector('.v203-resource-start'),body=shell?.querySelector('#v203-resource-picks');if(!body)return;function label(){let articles=body.querySelectorAll('article');let first=body.querySelector('p b');if(first&&first.textContent==='先完成：')first.textContent='必做练习：';for(let a of articles){if(a.querySelector('.v209-resource-badge'))continue;let s=document.createElement('span');s.className='tag v209-resource-badge';s.textContent=a.querySelector('a')?'选读视频':'优先阅读';a.prepend(s)}}let o=new MutationObserver(label);o.observe(body,{childList:true,subtree:false});label();shell.open=!!document.querySelector('#resource-role')?.value&&document.querySelector('#resource-role').value!=='0'};
function v209PrereqCheck(t,p,l){const checks={
 '关卡策划':'不看教程，创建空测试地图，放置并选择一个Actor，调整位置、旋转、缩放；保存、重开后变换仍有效，运行关卡确认可进入。',
 '数值策划':'在Excel创建可编辑参数与结果区，独立使用查找、相对/绝对引用；改变一个输入后公式结果正确更新，非法输入能被识别。',
 '系统策划':'独立绘制角色、输入、规则、状态与输出图，能说明一个条件改变如何影响反馈；保存可编辑文件。',
 '战斗与玩法策划':'建立最小纸面或Figma原型，能分别执行有效与无效输入，观察结果并指出下一次选择。',
 '任务策划':'独立画任务状态与条件表，验证未接取、满足条件、重复完成三条路径。',
 '剧情/文案策划':'独立建立剧情简报和行为节点，能将对话、行动及触发条件分开并保存版本。',
 '技术策划':'建立变量与条件事件，运行一次正常事件与不满足条件事件，输出可观察日志。',
 '角色原画':'用独立图层绘制大形剪影，统一尺度导出对照；能重新编辑底稿并检查轮廓。',
 '场景原画':'用图层划分前景、中景、远景和主要地标，能导出并编辑平面分区草图。',
 '3D角色':'建立可编辑灰模，正确切换视口、物体变换、尺度和比例；保存源工程。',
 '3D场景/道具':'依据规格建立基本网格与枢轴，复制两件完成拼接并验证尺寸。',
 '地编':'在测试地图创建高低起伏，控制地形画笔尺寸与强度，保存后从入口实际步测。',
 '灯光':'建立固定相机、基础光源和曝光参数，调整一项设置比较前后画面，避免改变多个条件。',
 '绑定':'在DCC建立父子关节，正确设置局部轴和测试姿态；子级变换不误改父级。',
 '动画':'设置关键帧、帧率和时间轴，播放一段简单动作，检查起止姿态。',
 '特效':'理解并操作资产、材质或粒子基本设置；使一次触发产生清楚的可见反馈。',
 '游戏UI/UX':'在Figma建立可编辑布局和一个可点击流程，验证正常路径与返回动作。',
 '技术美术':'在引擎创建简单网格、材质和相机，调整一个参数并观察对应输出。',
 '客户端开发':'独立创建可编译工程、写最小代码，运行并解释输出；从新目录复现构建。',
 '服务端开发':'独立创建本地工程、运行与停止服务，查看正常和错误配置日志。',
 '引擎/工具开发':'独立配置CMake工程，构建并运行最小测试；清除构建目录后仍可复现。',
 'QA测试':'用表格建立输入、前置、预期、实际和状态列，设计正常、边界及异常用例并执行。',
 '游戏音频':'独立录制或导入授权音源，完成剪辑、音量核对与合法格式导出。',
 'CG/过场动画':'使用时间轴设置两个镜头与转场，按相同帧率播放，导出预览并检查连续性。',
 '游戏数据分析':'建立样本事件表，独立执行一次筛选、去重与聚合，手算结果和工具输出一致。',
 '运营/发行':'建立可编辑数据表，核对数据字段、缺失值和重复项，保存一份可复现的清洗结果。',
 '项目管理':'独立建立工作包及责任人、交付物和前置关系表，能识别一条阻塞依赖。'};return checks[t.name]||''}
