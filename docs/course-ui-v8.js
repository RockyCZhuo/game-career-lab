/* V8 role-specific lesson plan renderer. Academic references are researched public syllabi, not copied paid lessons. */
const v8PathAudit={
 '系统策划':'对照机制系统、F2P经济及UX试玩大纲：用需求与循环验证作为入口，先规则/交互原型，再数据配置和上线验证。',
 '数值策划':'结合F2P经济、游戏规则和游戏分析大纲：基础曲线、概率、伤害和产消先行，仿真工具前置于最终策略平衡。',
 '战斗策划':'对照3C与RPG战斗原型：先控制、状态、技能和判定，再数值/反馈、敌人行为与遭遇实测。',
 '关卡策划':'吸收单人、多人及开放关卡的不同设计原则：类型比较→纸面地点路径→尺度白盒→引导/遭遇→盲测→美术协同。',
 '玩法策划':'先纸面规则和设计假设，再Unity/UE数字原型；每一种机制变体都要有公平可比较的验证。',
 '任务策划':'将叙事分支与引擎实现大纲结合，按任务目标、状态、对白、实现、双路径回归组织。',
 '剧情/文案策划':'使用线性剧本、世界设定和交互小说的不同方法；文本ID、条件、任务、制作交接均需可复核。',
 '技术策划':'从脚本基础、蓝图组件、配置契约到工具自助化；需要可复用、可校验、可撤销。',
 '角色原画':'从设计参考、剪影和人体到身份、表情、风格与制作约束；三视图和分件作为实际岗位交付。',
 '场景原画':'用世界设计与场景概念大纲建立功能平面、构图、灰模、视觉叙事、明暗色光与制作标注。',
 '3D角色':'吸收完整游戏资产管线：高模和附件、低模布线、变形预检、UV、烘焙、材质、UE导入与预算。',
 '3D场景/道具':'模块从规格、网格、UV与材质入手，先组装实机，再按实际场景处理LOD和碰撞。',
 '地编':'先空间和路径、地形及可达性，再植被、材质、光照；将PCG和Houdini思路用于可复现规则及性能。',
 '灯光':'从参考、固定曝光、光源与空间入手，再Lumen和反射、后期及同机位性能对照。',
 '绑定':'从Maya骨骼、FK/IK、控制器与权重开始；通过极限姿态、纠正变形和引擎重定向核验。',
 '动画':'参考课程的角色表演和曲线先于循环及复杂实现，提高从动作意图到引擎状态机的连贯性。',
 '特效':'将材质/贴图前置于粒子制作，并把预警、命中与消散连接到技能判定、性能和回归。',
 '游戏UI/UX':'UX任务、信息架构与低保真测试先于视觉精修；组件系统、状态、自适应和引擎适配在后。',
 '技术美术':'图形数学和PBR前置，Shader与风格化→导入管线和资源预算→工具脚本→渲染诊断；以可重用样例和量化证据验证。',
 '客户端开发':'语言、工程、组件和游戏循环先行，接入输入/状态、AI、UI/数据与资源，最后联机、性能和回归。',
 '服务端开发':'网络、并发控制、数据一致性先于房间、同步和匹配；部署与压测使用本地模拟环境。',
 '引擎/工具开发':'C++构建/测试、架构和数学渲染先于插件和数据管线；对效率和性能记录基线。',
 'QA测试':'先风险和覆盖、可复现缺陷与回归，再自动化；重点交付用例、证据、质量门槛和缺陷数据。',
 '游戏音频':'从DAW采录剪辑、反馈、混音、音乐循环进入中间件事件及引擎集成；对照听感和授权。',
 'CG/过场动画':'锁定剧本/分镜/Animatic，再灰模机位、表演、Sequencer、灯光、音频及渲染；低分辨率先验。',
 '游戏数据分析':'从指标定义和SQL基础进入Pandas清洗、留存漏斗、付费与分群、实验和BI看板。',
 '运营/发行':'理解产品和社群之后设计活动与市场传播；区分手游运营和Steam单机发行，模拟预算及效果测量。',
 '项目管理':'项目范围、工作分解、沟通机制早于风险、变更与质量；在每次评审留下可验收证据。'
};
function moveV8(t,name,after){let i=t.modules.findIndex(m=>m.name===name);let item=t.modules.splice(i,1)[0];let j=t.modules.findIndex(m=>m.name===after);if(i<0||j<0||!item)throw Error('顺序错误 '+t.name);t.modules.splice(j+1,0,item)}
for(let t of curriculumV2.tracks){if(t.name==='数值策划')moveV8(t,'仿真与验证','养成与付费边界');if(t.name==='动画')moveV8(t,'角色表演','时序曲线');t.audit=v8PathAudit[t.name]}
const researchedCourseMap=Object.fromEntries(researchedCourses.map(c=>[c.id,c]));
const v8RoleSources=t=>(roleCourseReferences[t.name]||[]).map(id=>researchedCourseMap[id]);
function v8CourseResearchPanel(t){let list=v8RoleSources(t);return '<details class="block v8-course-research" open><summary>本岗位课纲调研与转化 · '+list.length+' 门课程</summary><p>参考 Coursera、Domestika、Udemy 的公开大纲、教学模块和项目要求。岗位真实招聘证据优先，本站为原创中文教案，不复制讲师付费视频与练习；课程版本、字幕和付费要求以原站为准。核查：2026-12-03。</p><div class="v8-research-grid">'+list.map(c=>'<article class="v8-source-card"><div class="eyebrow">'+esc(c.platform)+'</div><h4>'+esc(c.title)+'</h4><p><b>公开大纲重点：</b>'+esc(c.outline)+'</p><p><b>本站教研转化：</b>'+esc(c.application)+'</p><a href="'+esc(c.url)+'" target="_blank" rel="noopener">课程原始大纲 ↗</a></article>').join('')+'</div><div class="course-reading"><b>本岗位学习顺序：</b> '+t.modules.map(m=>esc(m.name)).join(' → ')+'</div></details>'}
function v8AllResearch(){let n=Object.values(roleCourseReferences).reduce((s,a)=>s+a.length,0),platforms=['Coursera','Domestika','Udemy'];return '<details class="block v8-course-research"><summary>完整在线课程调研库 · '+researchedCourses.length+' 门 · '+n+' 次岗位关联</summary><p>每个岗位选取3–5门不同课程，按专业内容选择来源平台，而不是要求同时购买三个平台的课程。优先参考公开内容，工具版本有差异时以目前官方网站文档和真实JD为准。下列均为原始课程页。</p>'+platforms.map(p=>'<details><summary>'+p+' · '+researchedCourses.filter(c=>c.platform===p).length+' 门</summary><div class="v8-research-grid">'+researchedCourses.filter(c=>c.platform===p).map(c=>'<article class="v8-source-card"><h4>'+esc(c.title)+'</h4><p>'+esc(c.outline)+'</p><p class="career-source">参考岗位：'+Object.keys(roleCourseReferences).filter(k=>roleCourseReferences[k].includes(c.id)).map(esc).join('、')+'</p><a target="_blank" rel="noopener" href="'+esc(c.url)+'">公开课纲 ↗</a></article>').join('')+'</div></details>').join('')+'</details>'}
const v8ProjectTest={
'系统策划':'Figma交互/UE PIE，正常、3状态、2异常、配置热改及重入',
'数值策划':'Excel/Python，公式手算、极端参数、固定种子、策略对照',
'战斗策划':'UE PIE/OBS，输入、3行为、状态、判定、反馈、取消与用时',
'关卡策划':'UE PIE/OBS，路线走通、角色尺寸/碰撞、三节奏点、两轮盲测',
'玩法策划':'纸面/UE/Unity试玩，胜负、3种局面、盲测完成与重置',
'任务策划':'UE PIE状态日志，两分支、3节点、重接、重复奖励与失败',
'剧情/文案策划':'Twine/Ink分支测试，至少2路线、变量、文本占位、语气及反馈',
'技术策划':'UE Editor Utility/配置校验，3参数、错误输入、复用、回退及用时',
'角色原画':'Photoshop灰阶和三视叠图，剪影辨识、比例、分件与模型交接',
'场景原画':'PS/Blender机位，平面可达、3构图、焦点、尺度和材质标注',
'3D角色':'Maya/Blender线框与权重、UE导入，预算、UV、烘焙、关节和材质',
'3D场景/道具':'UE组装、漫游、LOD与碰撞、同机位面数/帧耗，模块复用',
'地编':'UE PIE/NavMesh，三兴趣点、主路、坡度、碰撞、导航、帧耗',
'灯光':'UE固定相机曝光，二方案情绪/焦点、色温和GPU帧耗对照',
'绑定':'Maya IK/FK、控制器和极限Pose，权重、扭转、FBX导入',
'动画':'Maya Playblast/UE AnimBP，待机/移动/攻击、脚滑和过渡',
'特效':'UE Niagara Debugger/PIE，范围、触发、判定、三个时段、帧耗',
'游戏UI/UX':'Figma可点击原型/OBS，任务成功率、误点、空态、错误、两种屏幕比例',
'技术美术':'UE/Python工具验证、Profiler，参数变体、无效输入、效率/性能基线',
'客户端开发':'UE/Unity本地Build与单元测试，输入、状态、资源或UI及异常',
'服务端开发':'本地两客户端与k6，连接/房间/同步、重连、持久化、吞吐和延迟',
'引擎/工具开发':'插件加载或工具操作计时、Insights，异常输入、复现和性能',
'QA测试':'Excel/Jira/OBS，需求覆盖、缺陷复现、严重度、回归与自动化小样',
'游戏音频':'Wwise/FMOD与引擎试听，三触发、循环、空间、停止和无削波',
'CG/过场动画':'Sequencer/DaVinci，时长、叙事、轴线、表演、同步与画质/源工程',
'游戏数据分析':'SQL/Notebook复跑，留存、漏斗分母、去重、分群、实验和看板',
'运营/发行':'Excel模拟预算与活动验收，目标、受众、渠道、成本、边界、反馈',
'项目管理':'Jira/Excel桌面演练，WBS依赖、负责人、容量、里程碑、风险及变更'
};
function v8ProjectSpec(t,m,i){let p=t.project,plans=capstoneV8[t.name],test=v8ProjectTest[t.name],core=plans.core;
 const stages={
 '命题和验收规划':[
 ['Word/Notion项目简报、Figma或Excel目标表','写明「'+p.brief+'」的使用者、问题、核心能力目标、个人职责、时间约束与非目标；最多一页及初步验收。'],
 ['Excel需求ID/优先级/依赖字段','把「'+p.scope+'」拆成必做与可选任务，给每项估时、前置、证据输出，先锁最小范围。'],
 ['招聘JD证据卡/Excel技能-作品矩阵','从至少2条目标岗位的可查招聘说明中提取明确技能和作品要求；用「'+t.deliverable+'」映射证据，不把教学建议冒充JD。'],
 ['Excel验收用例和风险矩阵','把「'+p.acceptance+'」变成可测试标准、未达标回退方案、素材/数据许可和关键风险。']],
 '方案与技术预验证':[
 ['Draw.io依赖图/Excel生产清单','按「'+core.map(x=>x.feature).join(' → ')+'」拆解任务与资源；确认接口和先后关系。'],
 ['PureRef/浏览器来源记录、Excel授权表','为'+t.name+'收集方法和已授权素材/数据，记录作者、许可证、URL及允许用途；禁止直接复制商业作品。'],
 [core[0].feature,'建立一个小样，只验证首个关键风险：'+core[0].work+'；先记录输入条件、通过标准和失败。'],
 ['专业工具项目设置/版本清单与本地测试','预检'+t.tools+'的版本、依赖、素材/数据、尺度或设备预算。以「'+p.scope+'」列出能否复现的前置条件。']],
 '测试和改进':[
 [test,'把「'+p.acceptance+'」写成逐项测试计划：前置、步骤、预期、证据、通过阈值和负责者，覆盖正常与至少2个异常。'],
 [test,'按照计划执行同条件验证；收集原始记录、截图/录屏/日志或计算底稿。标清模拟数据、失败、未测及观察限制。'],
 ['Excel问题优先级矩阵/专业调试功能：'+test,'依据证据找到至少一个影响验收的关键问题；标问题、复现、影响、候选原因、可回退改善与优先级。'],
 [test,'只改一个关键变量或产出细节，在相同条件下复测，输出前后对照、通过项、残留风险与取舍。']],
 '作品集和求职交付':[
 ['Git/版本化源文件、README/Excel清单','整理「'+t.deliverable+'」的源文件、输出、依赖、授权、运行或制作步骤、验收记录及个人贡献。'],
 ['Excel JD-证据矩阵/作品集目录','逐项对照目标岗位至少2条可查JD；指出实证能力、对应文件/录像时间码及暂时缺口。'],
 ['OBS/专业工具运行或制作展示、视频时间码','录一段清晰的「'+p.brief+'」介绍，展示核心交付、操作/制作过程、测试或前后对照，保留原始源文件。'],
 ['PPT/Figma案例页、Word复盘','在3分钟答辩里说明目标、个人决策、制作步骤、校验结果、风险与下一步；附参考来源、过程与证据。']]
 };
 if(m.name==='实现核心交付一')return core[i];if(m.name==='实现核心交付二')return plans.extra[i];
 let row=stages[m.name]?.[i];return row&&{feature:row[0],work:row[1]};
}
function v8LessonSpec(it,m,t,stage){let i=m.items.indexOf(it);if(i<0)throw Error('lesson not in module');if(stage==='就业实战')return v8ProjectSpec(t,m,i);let scope=stage==='公共基础'?'公共基础':stage==='专业基础'?t.group:t.name;let e=lessonV8Profiles[scope+'|'+m.name]?.[i];if(!e)throw Error('未编写教案 '+scope+' '+m.name+' '+i);return e}
function v8OutputFormat(o){if(/源文件|工程|源码|脚本|代码|配置|Demo|运行包|工具|插件/i.test(o))return '原始工程或可运行文件 + 版本/依赖与复现说明';if(/录像|视频|Animatic|成片|演示|录屏|转台|音轨/i.test(o))return '可读的MP4/WAV或专业项目文件 + 时间码、规格与原始工程';if(/分析|日志|测试|报告|用例|验收|指标|清单|表|矩阵|计划|记录|清洗|字典/i.test(o))return '可编辑表格/报告 + 原始记录、计算或验证条件';if(/模型|资产|材质|纹理|贴图|动画|骨骼|曲线|场景|白盒|低模|高模|UV|特效|声音/i.test(o))return '专业软件源文件 + 导出或截图 + 参数与检查记录';if(/图|草稿|色稿|线框|分镜|作品页|案例|原型|看板/i.test(o))return '可编辑源文件 + 清晰截图/PDF + 带标注的版本记录';return '可编辑源文件/文档 + 明确版本、过程和验收证据'}
function v8Plan(it,m,t,stage){let spec=v8LessonSpec(it,m,t,stage),d=v5LessonFrom(it,m,t?.name||stage),evidence=v8EvidenceDetails(it,m,t,stage);let idx=m.items.indexOf(it),prev=idx?m.items[idx-1].output:null,follow=m.items[idx+1]?.output;
 let type=/测试|复测|检查|核验|诊断|质量|答辩|回归|验收/.test(it.theme)?'verify':/绘制|制作|雕刻|搭建|构建|实现|录制|配置|导入|创建|编写|布置|建模|蒙皮|烘焙/.test(it.theme)?'make':'analyze';
 let mins=type==='verify'?[8,12,25,15]:type==='make'?[8,12,30,10]:[12,13,25,10];
 let intro='本课聚焦「'+it.theme+'」，属于「'+m.name+'」模块。'+(prev?'以前一课时的「'+prev+'」为输入，':'先准备与本模块有关的原创样例、需求或可授权素材，')+'通过 '+spec.feature+' 这一组具体功能和方法，将岗位技能落到实际任务：'+spec.work+'。'+(follow?'成果将用于下一课的「'+follow+'」，因此要保留原始输入、编辑过程和可核查的结果。':'本课为模块交付/收束节点，要将成果整理为能够检查、复现或交接的版本。');
 let agenda=[
 {minutes:mins[0],title:'知识导入与范例拆解',body:'讲清「'+it.theme+'」解决的专业问题、输入条件与常见错误。'+(prev?'检查上节「'+prev+'」是否可继续使用。':'展示一份小型合法参考或教师自建样例，确定本课目标。')},
 {minutes:mins[1],title:'教师操作演示',body:'实操演示 '+spec.feature+'；讲解关键参数、结果如何观察、保存和排查错误，并请学生复述关键步骤。'},
 {minutes:mins[2],title:type==='verify'?'学生验证与问题定位':type==='make'?'学生实作':'学生分析与方案制作',body:spec.work+'。教师巡视并按任务边界提供反馈，学生独立保存证据。'},
 {minutes:mins[3],title:'验收、互评和修订',body:'提交「'+it.output+'」，依据约定标准检查一次结果。'+(type==='verify'?'记录失败与未测，必要时复测。':'对照一个正常情境及一个边界或备选方案，保留一项改进。')}
 ];
 return{intro,feature:spec.feature,work:spec.work,agenda,output:it.output,format:v8OutputFormat(it.output),evidence,criterion:d.criterion};
}
function v8LessonHtml(it,m,t,stage){let p=v8Plan(it,m,t,stage);return '<div class="v8-lesson-detail"><div class="eyebrow">逐课时教学方案 · 60分钟</div><h4>课时介绍</h4><p class="lesson-intro">'+esc(p.intro)+'</p><section class="v8-feature"><h4>学习软件与具体功能</h4><p><b>建议工具：</b>'+esc(m.software)+'</p><p><b>本课操作：</b>'+esc(p.feature)+'</p></section><h4>课堂构成</h4><div class="v8-agenda">'+p.agenda.map((a,i)=>'<article><span class="v8-minutes">'+a.minutes+' 分钟</span><div><b>'+esc(a.title)+'</b><p>'+esc(a.body)+'</p></div></article>').join('')+'</div><section class="v8-delivery"><h4>必须产出的具体内容</h4><p class="v8-output">'+esc(p.output)+'</p><p>'+esc(p.work)+'</p><p><b>具体交付要件：</b>'+esc(p.evidence)+'</p><p><b>提交形式：</b>'+esc(p.format)+'</p><p><b>验收：</b>'+esc(p.criterion)+'</p></section></div>'}

function v8EvidenceDetails(it,m,t,stage){
 let o=it.output,x=it.theme+' '+o+' '+m.name;
 if(/UE|Unity/.test(m.software)&&/帧耗|性能|优化|Profiler|内存|Draw Call|过绘/.test(x))return '保存同设备、同场景与同画质设置的基线及修改后结果；标CPU/GPU帧时间、相关计数、改动参数与影响。';
 const rules=[
 [/概率|期望|方差|平衡模拟|仿真|成长曲线|公式|数值模型/,'提交输入值、单位、公式与可复算示例；记录边界值、样本数或种子，以及结果曲线与解释。'],
 [/性能|帧耗|吞吐|压测|Profiler|内存|优化/,'记录测试设备、环境、数据/场景、基线与修改后指标、复测条件和结果；说明未验证的条件。'],
 [/骨骼|绑定|蒙皮|权重|Rig|控制器|极限姿态/,'附关节层级/控制器名称、默认值与关键姿态截图，标权重或变形问题、修订及导出条件。'],
 [/UV|烘焙|低模|高模|拓扑|线框|LOD|面数|三角|网格/,'附源文件、线框或UV截图、单位、面数、贴图尺寸、参数与关键接缝/变形检查。'],
 [/材质|贴图|Shader|PBR|纹理|色材|溶解/,'附材质节点/图层、通道或贴图输出、可调整参数与至少两种条件下的效果预览。'],
 [/音频|音效|混音|音轨|声音|听感|声源|循环音|音乐/,'保存源音频、剪辑/事件工程、时间戳、采样率与音量或参数记录；检查无爆音、循环/触发和素材授权。'],
 [/动画|Pose|姿势|动作|镜头|分镜|Animatic|表演|时序|关键帧/,'备齐关键姿态或镜头时间码、持续帧数、过渡/触发设置和原始项目；输出预览与修订前后证据。'],
 [/色稿|明暗|构图|剪影|三视|造型|图标|视觉|参考板|主视图|造型草图/,'保留可编辑分层文件和目标参考；输出尺寸一致的方案、关键结构/色彩图层及取舍说明。'],
 [/地图|白盒|布局|导航|动线|地形|关卡|尺度|空间|碰撞/,'附可编辑场景或平面、单位、玩家尺度与关键入口/路径/阻挡标注；用可复现截图或走通记录验收。'],
 [/组件库|界面|线框|原型|UI|交互|页面|状态组件/,'提供可操作原型或源文件；标入口、主要路径、状态反馈和返回/异常处理，附操作截图或录屏。'],
 [/配置|参数|接口|Schema|字段|数据表|字典/,'列唯一ID、类型、单位、默认值、范围、错误输入和输出示例；给两条合法记录和一条非法记录并核验。'],
 [/SQL|Notebook|数据集|统计|漏斗|留存|指标|分群|看板|实验/,'附模拟或授权数据、字段口径、分子分母、时间窗口、查询/计算过程及可复算结果，标异常和限制。'],
 [/代码|脚本|工程|工具|插件|程序|Build|运行包|Demo|组件|接口/i,'保存源码/工具参数、依赖版本、输入输出和运行步骤；附正常与异常用例、断言或日志。'],
 [/用例|测试|缺陷|回归|检查|验收|诊断|复测|质量|问题/,'记录环境、版本、前置、步骤、预期、实际、证据和判定；失败项注明复现条件与后续责任。'],
 [/状态|流程|规则|逻辑|依赖|循环|关系图|时序图/,'标节点、条件、流向、数据/事件、结束状态；用正常路径和异常或重复路径走查并留结果。'],
 [/录像|视频|成片|演示|录屏/,'输出清晰可查看的记录，包含版本、操作或制作过程、关键结果及时间码；有对照需保持条件一致。'],
 [/风险|排期|计划|WBS|甘特|里程碑|范围|变更|交付|规范/,'提供可编辑清单，列任务/资源ID、范围、负责人、依赖、截止/版本、验收和风险。'],
 [/复盘|报告|结论|案例|作品集|答卷|简历|汇报|证据/,'明确目标、个人贡献、依据、过程、结果、问题与下一步；链接原始可核查材料并说明局限。']
 ];
 let rule=rules.find(([r])=>r.test(o))||rules.find(([r])=>r.test(it.theme));return rule?rule[1]:'按本课目标提交可编辑成果，记录输入、关键步骤、具体参数或选择、结果及一项可核查的修订或验证。';
}


