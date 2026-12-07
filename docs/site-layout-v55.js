/* V55: game genre cards use the verified exact store ID; career flow is a vertical map. */
const v55PreviousMarketCard=v19MarketCard;
v19MarketCard=function(g){
 const h=v55PreviousMarketCard(g),im=v55GenreImages[g.id];if(!im)return h;
 const figure='<figure class="v55-game-thumb '+(g.id.startsWith('apple-')?'v55-app-icon':'v55-steam-cover')+'"><a href="'+esc(im.origin)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(g.name+' 官方商品页')+'"><img src="'+esc(im.url)+'" alt="'+esc(g.name+' · '+im.kind)+'" width="'+(g.id.startsWith('apple-')?'160':'460')+'" height="'+(g.id.startsWith('apple-')?'160':'215')+'" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.hidden=true;this.closest(\'figure\').classList.add(\'v55-unavailable\')"></a><figcaption><a href="'+esc(im.origin)+'" target="_blank" rel="noopener noreferrer">'+esc(im.kind)+' ↗</a></figcaption></figure>';
 return h.replace('<h3>',figure+'<h3>');
};
const v55DevStages=[
 {stage:'立项与制作规划',en:'Concept & Planning',desc:'明确产品方向、目标玩家、资源限制与阶段验收。市场、策划、技术及美术共同评估可行性。',input:'市场与用户需求、团队能力、预算',output:'立项简报、核心体验目标、范围与制作计划',roles:[['项目管理','范围、里程碑、依赖、风险与团队协调']]},
 {stage:'游戏设计与预制作',en:'Design & Pre-production',desc:'把体验目标拆成可执行的规则、关卡、叙事、交互和配置。多个设计方向同时展开，并在原型中验证。',input:'立项简报、目标体验与制作限制',output:'GDD、功能规格、规则表、关卡白盒、叙事及UI原型',roles:[['系统策划','功能模块、系统循环、状态及配置规格'],['数值策划','成长、经济、战斗数值模型与平衡预算'],['战斗与玩法策划','核心玩法、角色操作、虚拟战斗与游戏反馈'],['关卡策划','空间路线、机制、遭遇及关卡白盒'],['任务策划','任务条件、进度、分支与交互脚本'],['剧情/文案策划','世界观、人物、剧情、对白及文本需求'],['游戏UI/UX','玩家任务、信息架构、界面流程与状态'],['技术策划','设计与实现接口、脚本、数据及工具需求']]},
 {stage:'视觉预制作与技术基础',en:'Look Development & Technical Foundation',desc:'先确定视觉语言、制作规格与技术管线，制作少量代表性资源和工具，确认目标平台能够支持设计。',input:'体验规格、世界观、灰盒、目标平台',output:'原画设定、标准资产、引擎工具及资源制作规范',roles:[['角色原画','角色身份、轮廓、三视图、服饰及材质设定'],['场景原画','景观主题、构图、模块结构与空间视觉设定'],['技术美术','材质、着色、性能预算与美术工具管线'],['引擎/工具开发','引擎模块、编辑器工具、资源管线及构建能力']]},
 {stage:'游戏内容制作',en:'Content Production',desc:'美术、动画、音频与演出分批制作可用资源；与程序同步接入当期构建，收到实机体验、性能和质量反馈后继续修订，不等全部资源完成才集成。',input:'视觉设定、制作规范、白盒、配置、接口与当期问题反馈',output:'分批可导入资源、资产修订版、集成检查及质量改进',roles:[['3D角色','角色模型、高低模、UV与材质'],['3D场景/道具','模块、道具、碰撞、LOD与材质'],['地编','地形、场景组合、兴趣点、碰撞与导航'],['绑定','骨架、控制器、蒙皮及变形测试'],['动画','动作、循环、表演及引擎状态衔接'],['特效','预警、状态反馈、粒子与材质表现'],['灯光','场景光照、明暗层级、氛围与性能'],['游戏音频','声音素材、事件、混音、音乐及引擎接入'],['CG/过场动画','分镜、表演、机位、实时演出与输出']]},
 {stage:'程序实现与系统集成',en:'Implementation & Integration',desc:'程序从原型开始持续开发，滚动接入规则、配置与分批资源；共享可运行构建供内容制作、QA和策划验证；修复问题后重新集成。',input:'规则规格、配置表、资产、接口及缺陷/试玩反馈',output:'持续可运行的客户端、游戏服务、联机与数据集成构建',roles:[['客户端开发','输入、场景逻辑、角色状态、UI、资源加载与表现'],['服务端开发','会话、权威业务状态、数据库、匹配、同步与服务维护']]},
 {stage:'持续测试、质量评审与数据验证',en:'Continuous Playtest, QA & Data',desc:'QA与内容和程序并行准备用例、资产检查、功能测试、集成测试、性能检查及修复回归；数据分析根据当期试玩或日志给出修订依据。测试从原型开始，不是等内容完成后的单独末端工序。',input:'当期构建、分批资源、功能规格、埋点设计与目标指标',output:'缺陷记录、回归结果、试玩观察、数据分析与下一批修订建议',roles:[['QA测试','功能、兼容、性能、边界、缺陷与回归'],['游戏数据分析','指标口径、事件分析、留存漏斗、自制实验与决策证据']]},
 {stage:'发布、运营与持续更新',en:'Launch & Live Operations',desc:'完成发布准备、商品资料、玩家沟通与版本活动，利用玩家反馈和数据确定下一轮改动。立项阶段的市场、用户研究也由运营发行参与。',input:'通过约定质量门槛的版本、公开素材与运营计划',output:'上线版本、运营与发行活动、玩家反馈、下一轮需求清单',roles:[['运营/发行','市场定位、渠道、发布素材、社区及版本活动']]}
];
function v56FlowRoleCards(s){
 return '<div class="v55-flow-roles">'+s.roles.map(([name,desc])=>'<a class="v55-flow-role" data-v55-flow-role="'+esc(name)+'" href="#roles/'+encodeURIComponent(name)+'"><strong>'+esc(name)+' <span aria-hidden="true">↗</span></strong><small>'+esc(desc)+'</small></a>').join('')+'</div>';
}
function v56FlowContract(s,parallel=false){
 return '<div class="v55-flow-contract"><div><b>'+(parallel?'本轮输入':'阶段输入')+'</b><span>'+esc(s.input)+'</span></div><div><b>'+(parallel?'持续交付':'阶段交付')+'</b><span>'+esc(s.output)+'</span></div></div>';
}
function v56FlowStage(i){
 const s=v55DevStages[i];
 return '<li class="v55-flow-stage" data-v56-stage="'+(i+1)+'"><div class="v55-flow-number" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</div><article class="v55-flow-panel"><div class="v55-flow-title"><h3>'+esc(s.stage)+'</h3><small lang="en">'+esc(s.en)+'</small></div><p>'+esc(s.desc)+'</p>'+v56FlowContract(s)+'<h4>主要岗位 · 点击查看职业路径</h4>'+v56FlowRoleCards(s)+'</article></li>';
}
function v56FlowCycle(){
 const lanes=[
  ['04','内容制作','Content Production','分批资产 · 实机效果 · 资源修订'],
  ['05','程序实现与集成','Implementation & Integration','功能与配置 · 持续集成 · 可运行构建'],
  ['06','持续测试与数据验证','Continuous QA & Data','用例 · 试玩 · 缺陷 · 性能 · 回归']
 ];
 const arrows='<div class="v56-cycle-arrow"><div aria-hidden="true">↔</div><small>资源交接<br>集成反馈</small></div>';
 const testArrows='<div class="v56-cycle-arrow"><div aria-hidden="true">↔</div><small>构建验证<br>缺陷与回归</small></div>';
 const map='<div class="v56-cycle-map" role="group" aria-label="同一版本迭代内三个同步工作流：内容和程序双向交换资源及反馈，程序持续提供可测试版本，测试发现的问题回流内容和程序">'+lanes.map((x,i)=>'<div class="v56-cycle-node" data-v56-cycle-node="'+x[0]+'"><span class="v56-cycle-node-id">'+x[0]+'</span><strong>'+esc(x[1])+'</strong><small lang="en">'+esc(x[2])+'</small><p>'+esc(x[3])+'</p></div>'+(i===0?arrows:i===1?testArrows:'')).join('')+'<div class="v56-cycle-feedback"><span aria-hidden="true">↺</span><b>QA、试玩与数据反馈 → 内容修订 + 程序修复 → 再次集成与回归</b><small>三条工作流在每个版本迭代中交叉进行，可同时处理不同功能、资源与测试任务。</small></div></div>';
 const detail=[3,4,5].map((i,j)=>{const s=v55DevStages[i];return '<article class="v56-lane-detail" data-v56-lane="'+(i+1)+'"><div class="v56-lane-title"><span>'+lanes[j][0]+'</span><div><h4>'+esc(s.stage)+'</h4><small lang="en">'+esc(s.en)+'</small></div><span class="v56-lane-badge">并行工作流</span></div><p>'+esc(s.desc)+'</p>'+v56FlowContract(s,true)+'<h4>主要岗位 · 点击查看职业路径</h4>'+v56FlowRoleCards(s)+'</article>'}).join('');
 return '<li class="v55-flow-stage v56-cycle-stage" data-v56-stage="4-6"><div class="v55-flow-number v56-cycle-number" aria-hidden="true">04–06</div><article class="v55-flow-panel v56-cycle-panel" id="career-production-cycle"><div class="v56-cycle-kicker"><span class="v56-cycle-badge">大型项目 · 并行迭代</span><span>多轮同步推进</span></div><div class="v55-flow-title"><h3>正式制作：迭代生产循环</h3><small lang="en">Iterative Production Loop</small></div><p>预制作确认核心规格后，不是美术完成才交程序、程序完成才交QA。以迭代计划、任务看板与共享构建为基础，内容制作、程序开发集成、持续测试与数据验证同时开展。</p>'+map+'<div class="v56-cycle-coordination"><b>贯穿协作：</b>策划持续明确规则与验收条件；技术美术和引擎/工具开发维护资源管线与性能；项目管理协调依赖、范围、进度及风险。QA也会在资源尚未全部完成时准备测试和验证可用的小版本。</div><h4 class="v56-lane-details-label">各条并行工作流的输入、交付和岗位</h4>'+detail+'<div class="v56-cycle-gate"><div class="v56-gate-icon" aria-hidden="true">◇</div><div><strong>本轮版本评审 / 里程碑质量门槛</strong><p>尚有问题或下一批内容：回到第04–06步继续迭代。达到发布阶段约定的稳定性、质量和范围后进入第07步。</p><div class="v56-gate-options"><span>↺ 未达标 / 下一轮迭代</span><span>↓ 达到发布门槛</span></div></div></div></article></li>';
}
function v55DevProcessHtml(){
 return '<section class="block v55-development-flow" id="career-dev-process" aria-labelledby="v55-flow-title"><div class="eyebrow">从立项到迭代</div><h2 id="v55-flow-title">游戏开发进程与岗位分工</h2><p class="v55-flow-intro">以下以大型游戏项目为例：立项与预制作确定目标和规范，正式制作阶段由内容、程序和持续测试/数据三条工作流并行迭代，达到发布条件后再进入发布运营。岗位按主要成果归类，不代表实际入场先后。</p><ol class="v55-flow-timeline">'+[0,1,2].map(v56FlowStage).join('')+v56FlowCycle()+v56FlowStage(6)+'</ol><div class="v55-flow-loop"><strong>↺ 反馈与下一版本</strong><p>上线数据、试玩、缺陷与玩家反馈会回流到设计、制作规划和资源更新，形成下一轮迭代。</p></div></section>';
}
const v55OldCareerUI=v7CareerUI;
v7CareerUI=function(){return v55OldCareerUI()+v55DevProcessHtml()};
const v55OldCareerInit=v7CareerInit;
v7CareerInit=function(pref){v55OldCareerInit(pref);if((pref==='process'||pref==='cycle')&&typeof requestAnimationFrame==='function')requestAnimationFrame(()=>document.querySelector(pref==='cycle'?'#career-production-cycle':'#career-dev-process')?.scrollIntoView({block:'start'}))};
