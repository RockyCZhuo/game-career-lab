/* V23 GDD writing workshop: original educational transformation of the two supplied templates. */
const gdSources=[
 {title:'用户提供 · One Page Game Design Document Template',where:'Identity / Mantra、Design Pillars、Genre/Story/Mechanics Summary、Features、Interface、Art Style、Music/Sound、Development Roadmap / Launch Criteria。教学重组加入玩法循环、范围取舍、平台与玩家、验收。',url:''},
 {title:'用户提供 · Game Design Document Template',where:'原模板第1–8部分：Introduction、Game Overview、Gameplay、Mechanics、Graphics and Audio、Story and Narrative、Characters、Game World。详细文档根据实际项目裁剪，保持可更新。',url:''},
 {title:'Tracy Fullerton · Game Design Workshop (5th ed.)',where:'Ch.1–5 玩家体验、规则/形式元素、戏剧元素、系统动态；Ch.6–9 创意、原型、数字原型、试玩；Ch.10–11 功能完整、平衡、可访问性；Ch.14 Communicating Your Designs。',url:''},
 {title:'Jesse Schell ·《游戏设计艺术》第3版',where:'第2、5、8、12–16、26–28章：体验、元素、迭代、机制、界面、协作和文档、试玩。',url:''},
 {title:'Richard Lemarchand ·《妙趣横生的游戏制作之旅》',where:'第4–5章原型、第7章目标、第10–14章垂直切片、第17–20章宏观设计与里程碑；把文档变成可验证的制作计划。',url:''},
 {title:'Unity · Start simple: A one-page design document for your first game',where:'先以玩家行动写概念；辨识必需功能，使用范围优先级和清晰完成条件。',url:'https://unity.com/blog/one-page-game-design-document'},
 {title:'GameRes / 魏泽征游戏设计研究所 · 如何写好游戏系统策划案？',where:'目的、概述、模块流程、功能细节、改动原因与日期；用于功能文档的工程可执行性。',url:'https://www.gameres.com/904506.html'},
 {title:'The Level Design Book · Blockout / Playtesting',where:'布局和文档只能表达假设，制作可玩灰盒后实测尺度、引导、遭遇，再迭代。',url:'https://book.leveldesignbook.com/process/blockout'},
 {title:'Epic · Setting Up Your Production Pipeline',where:'资源管理、版本、命名、协作、构建、工具与部署工作流程参考。',url:'https://dev.epicgames.com/documentation/unreal-engine/setting-up-your-production-pipeline-in-unreal-engine?lang=en-US'}
];
const gdF=(id,label,en,how,example,required=true,limit=0)=>({id,label,en,how,example,required,limit});
const gdFields=[
 gdF('name','暂定项目名','Working Title','用可识别的暂定名；不要用已有IP名称冒充原创项目。','雾港信标 Signal Harbor'),
 gdF('identity','一句话定义','Game Identity / Mantra','用「玩家是谁＋反复做什么＋为了什么＋关键约束」写一条可指导决策的句子，少用泛化情绪形容词。','玩家扮演港区救援员，在有限能源下探索、回收信标碎片并修复灯塔后撤离。',true,90),
 gdF('pillars','三条体验支柱','Design Pillars','每条给出体验目标、实际行为信号及一个不支持的设计；支柱不是功能罗列。','风险可读：玩家先看危险再选择路线；行动有代价：能源在探索与维修间取舍；希望可见：修复改变灯塔与反馈。',true,180),
 gdF('audience','目标玩家与需求依据','Audience','写目标玩家、常用平台、游戏经验、情境和预计学习成本。未访谈/检索的内容标为假设；不把人口统计等同于偏好。','假设目标为短时单机关卡探索的玩家，熟悉方向移动但不了解本机制。待用首次试玩核验。'),
 gdF('genre','类型、题材与场景','Genre / Setting','类型帮助定义循环与期望；题材说明空间、时代与角色功能。不要仅写混合所有热门类型。','第三人称动作探索＋轻资源谜题；原创近未来潮汐港口，探索与修理是主行为。'),
 gdF('platform','发行平台与输入','Platform / Input','明确目标设备、操作方式和必要的画幅/性能假设；若多个平台是未来扩展则放非目标。','首版PC键鼠；浏览器教学原型支持键盘和触屏；主机、线上合作不在切片范围。'),
 gdF('concept','概念与独特卖点','Game Concept / USP','在一句定义外说明玩家目标、为什么会反复玩、核心区别及哪里可验证；不要假设市面没有相似作品。','玩家自己决定带多少资源、何时撤离；蓝图可验证风险与资源成本共同驱动探索。'),
 gdF('loop','核心循环','Core Loop','从玩家执行的动词起写，用箭头连接行动→状态变化→反馈→下一次决策。必须能到下一循环或明确终止。','观察危险→选路线→拾取碎片并消耗能源→修复设施/查看反馈→探索或撤离结算。'),
 gdF('features','Must Have 必需功能','Core Features','逐条列若删掉则核心玩法不能成立的功能，每条用动作、对象与结果描述；不列材质、炫光作为孤立卖点。','移动和碰撞；碎片拾取；能源状态；修复信标；撤离与成功/失败；重置。'),
 gdF('optional','Should / Could 延后功能','Optional Features','按重要程度排序，写理由、依赖和制作成本；不要把可有可无的全部当首版必需。','Should：两种路线、可读提示、反馈音效；Could：额外支线与更多角色。',false),
 gdF('nonGoal','Won’t Have 本版本非目标','Non-goals','明确本阶段不做的内容和为何取舍。未来方向保留到独立版本。','不做开放世界、在线联机、付费经济、复杂装备系统，仅完成一条可玩主线。'),
 gdF('interface','操作、界面与信息反馈','Interface / Controls','输入→行为→信息反馈。写按钮、操作方式、HUD看到什么、哪些操作不可用及原因。','WASD/方向键移动，E交互；HUD显示能源及碎片；维修按钮缺资源时灰显并提示缺项；任务完成后显示撤离。'),
 gdF('art','视觉风格与美术参考','Art Style','描述形状语言、构图、色彩、材质、角色与环境识别原则；参考链接记出处，不把参考资产复制到作品。','简化工业港口；暖橙表示安全与工具，蓝灰为潮湿环境；危险另有形状和文字提示。参考链接需自填。'),
 gdF('audio','音乐与声音方向','Music / Sound','写音频事件及要传达的信息、情感、层级和替代反馈；素材来源和许可另行记录。','探索低密度环境音；拾取短确认声；修复状态强化音；警报同时提供视觉/文字提示。使用原创或合法素材。'),
 gdF('roadmap','开发路线图与时间盒','Development Roadmap','用里程碑、计划时间、依赖、负责人和可检查的完成条件；不要只写百分比。','M1第1周：规则纸面原型能完整结算；M2第2周：白盒核心循环；M3第3周：资产/反馈整合；M4第4周：回归及可分享Build。'),
 gdF('launch','版本完成和验收标准','Launch Criteria / DoD','版本范围内的完成标准要可操作：启动、目标、失败、重置、稳定性与交付验证。目标数字为教学假设。','新玩家能启动并完成1次修复撤离；能源不足可恢复/提示；重复结算不发奖；目标设备无阻断缺陷；README和可玩Build齐备。'),
 gdF('docScope','文档范围与读者','Scope / Readers','写本稿是概念、功能还是完整项目级文档，谁阅读、哪些章节引用外部规格；明确版本范围。','v0.2 切片设计稿；读者：主创、策划、程序、美术、QA；具体数值以配置表及FEATURE-001为准。'),
 gdF('version','版本、状态、作者与负责人','Version / Status / Owners','记录版本、日期、拟稿/评审/锁定/变更状态，以及功能负责人和验收人；不用学生真实姓名。','v0.2 / 2026-12-05 / 待评审 / 设计A、实现B、验收C。'),
 gdF('pitch','电梯介绍','Elevator Pitch','用短段说目标玩家、场景、核心行动、体验特点和范围；控制在约75英文词或120–180中文字，不夸大市场数据。','雾港失去航标。玩家在有限能源中探索不同路径，搜集零件后维修灯塔并撤离。一次短任务强调可读风险和机会成本。',true,200),
 gdF('worldStructure','世界结构、玩家与相机','World Structure / Player','写世界是线性、枢纽、箱庭还是开放；玩家角色、数量、视角和摄像机行为。','单人箱庭；1个安全据点、2条探索路线、1个修复目标；第三人称跟随镜头；联机为非目标。'),
 gdF('goals','目标、失败与次要目标','Objectives / Outcomes','区分玩家目标与设计目标；主目标、次目标、失败/超时、重试及结算。','主目标：集齐4碎片，能量≥2时维修并撤离。次要：额外探索支路。能量尽时不能继续拾取，可重启任务。'),
 gdF('progress','进度与挑战曲线','Progression / Difficulty','写新手如何学会行动、变化如何逐步引入、挑战/奖励如何成长；给可验证节点与调节方式。','新手区教拾取和反馈；第二段引入风险路线；第三段验证资源预算；难度变体只修改危险与消耗，保持同一任务目标。'),
 gdF('playFlow','完整体验流程','Play Flow','从启动、教程、主任务、结算到重试的完整玩家旅程；注明跳过、返回和输入条件。','标题→任务说明→起点→探索/拾取→修复→返回出口→结算→重试/退出。取消返回须保留合理状态。'),
 gdF('rules','游戏规则与系统边界','Rules / Systems','逐条区分前置、动作、结果、约束、失败和结束；定义玩家不可见系统、状态存储与重复触发。','拾取一次只能获得一枚碎片并扣1能源；维修需4碎片和2能源，扣除后标记已修复；再次维修不得重复扣费。'),
 gdF('physics','物理与移动','Physics / Movement','写实际可以移动、跳跃、碰撞、转向或推拉的行为，单位/输入与边界；可引用3C和引擎规格。','首版只移动/交互，无跳跃；碰撞阻止穿墙；基础速度、加速度待白盒测量，冻结后进入配置表。'),
 gdF('economy','经济、数值及资源','Economy / Numbers','每个资源写来源、消耗、容量、单位、公式、边界。若无经济系统写不适用原因；原型数值是可调假设。','能源初始8，0–8；拾取成本1；碎片可积累，维修需要且消耗4；完成奖励3积分，不允许重复结算。'),
 gdF('interaction','交互对象与菜单/存档','Player Interaction / Menus / Saving / Options','说明对象、触发范围和操作反馈；菜单、Pause、Save、设置、退出、重试及断线/重进策略按项目裁剪。','仅与碎片、维修台、出口交互；菜单可暂停/重开；重进恢复已确认状态；音量/提示可调，字幕与声音互补。'),
 gdF('assets','资产资源及依赖','Asset Inventory','按Feature ID列模型、贴图、动画、VFX、UI、音频、文本、配置/API；ID、规格、负责人、状态与许可。','ASSET-BEACON-01灯塔占位；UI-ENERGY-01能源HUD；SFX-REPAIR-01维修反馈；CFG-REPAIR-01数值。皆为待制作占位。'),
 gdF('visual','视觉、相机与场景','Visual System / Camera / Landscape','从美术方向到可测信息：画面可识别、镜头距、地标、可视/遮挡、天气、色盲冗余提示及实际资源预算。','关键地标在岔路可见，箱庭用明确入口/出口轮廓引导；镜头遮挡时优先保持玩家和交互点可读。'),
 gdF('ui','UI流程、状态与无障碍','Interface / UX','列页面、状态、入口、返回、错误、加载、成功；输入设备、字号、色彩冗余、声音替代和长文本。','维修面板：未满足→可用→处理中→已完成/失败；快速重复点击不重复扣资源；错误提示具体缺项且可关闭。'),
 gdF('soundDesign','音频系统与事件','Audio System / Game Music','列事件、触发和停止、优先级、音乐状态、空间声及替代视觉；对外资源清单。','探索/危险/成功三音层；拾取、能源低、维修成功和错误提示用事件ID；重复进入不叠加无尽音频。'),
 gdF('backstory','背景与主要叙事','Backstory / Main Plot','只写直接影响体验规则、任务目标、人物动机的背景与主线，不把GDD写成小说。','暴潮使原港区导航失效。维修员必须寻找碎片恢复灯塔，为撤离队伍提供信标；通过环境与互动呈现背景。'),
 gdF('narrative','剧情推进、选择与演出','Plot Progression / Cutscenes','标记事件、玩家可见信息、触发条件和结果，区分互动/过场并明确返回控制。无演出可N/A。','进入港区获得任务→通过碎片位置看到损坏迹象→维修完成点亮灯塔。短反馈动画后立即恢复控制。'),
 gdF('characters','角色、NPC与敌人','Characters','按角色ID列身份、动机、能力、外观/关系、玩法职责；敌人和支援角色各自说明。','CHAR-01维修员：移动/交互，有限能源；NPC-01远端调度：任务提示；ENEMY-01守卫代理（扩展），提供可读危险。'),
 gdF('locations','地点、功能与世界叙事','Locations / World','地图节点与目标、玩法、风险及叙事作用相连；引用平面、尺度和资产资源。','LOC-01安全起点；LOC-02回收仓；LOC-03维修台；LOC-04撤离点。每区用路径与资源区分，不靠文字堆砌。'),
 gdF('levels','教学、主线和可选关卡','Tutorial / Main / Optional Levels','列每个关卡目标、入口/出口、玩家能力、物件、遭遇、引导和验收；额外内容设可选/非目标。','LV-01基础教学入口→探索2条路线→维修→撤离；白盒需验证碰撞与视线，可选支路不阻挡主线。'),
 gdF('tests','测试计划与风险','Playtesting / Risks','设可反证假设、测试条件、正常/异常用例、指标与风险；事实/推断分离，保留失败。','假设：能理解能量不足提示的首次玩家可自行修正；测试同一路线A/B，记录完成、误操作、失败。至少测试缺碎片、缺能量、重复领取。'),
 gdF('changeLog','变更记录与决策','Change Log','日期/版本、改动、原因、影响、评审与回归项。旧稿不可无记录覆盖；未知项写待验证。','v0.1→v0.2：维修成本由3改2，因原型不足能源导致死锁；影响配置/教程/UI，回归用例TC-01/02。'),
 gdF('featureId','功能编号及范围','Feature ID / Version','给可独立实现和验收的功能稳定ID；关联总GDD、版本及Owner。','FEATURE-001 信标维修 v0.2；设计A，程序B，验收C。'),
 gdF('featureGoal','需求、目标与非目标','Feature Goal / Non-goal','说明功能服务哪条体验支柱/玩家问题、用户可感知结果及本期不做什么。','让玩家能根据能源和碎片决定维修时机；本期不做联网互助、升级树。'),
 gdF('preconditions','前置、输入与数据','Preconditions / Inputs','逐条列触发前必要条件、玩家输入、状态/字段、单位、范围及来源。','玩家处于任务内；交互维修台；fragments≥4，energy≥2，repaired=false；配表CFG-REPAIR-01。'),
 gdF('normal','正常流程','Happy Path','用数字步骤写谁触发、系统检查、原子更新、反馈、退出；不要写“系统自动处理”而无条件。','1 点击维修；2 校验条件；3 原子扣4碎片与2能源；4 repaired=true；5 播放反馈并解锁出口；6 返回任务。'),
 gdF('states','状态与迁移','State Machine','按 当前状态 | 事件/条件 | 下一状态 | 数据/反馈 描述；含取消、失败、重试与恢复。','未解锁 → 条件满足 → 可维修；可维修 + 点击 → 已修复；缺条件 → 保持状态/缺项提示；已修复 + 再点击 → 拒绝。'),
 gdF('boundary','异常、优先级与边界','Edge / Failure / Priority','列资源不足、重复操作、缺引用、取消、重置、断线/重进及多个事件同时发生；明确保护和恢复。','少于4碎片/少于2能源拒绝且不扣；已修复禁止再次维修；结算只能一次；重新进入恢复当前已确认状态；重置回到初始。'),
 gdF('formula','公式、参数与配置','Formula / Config','写字段ID、类型、单位、范围、默认、公式、校验与负责来源；数据和表现分离。','repair_parts_required:int=4 [1..6]；repair_energy_cost:int=2 [0..4]；reward_credits:int=3 [0..10]；一次性标记 claimed:boolean。'),
 gdF('events','跨岗事件、UI、资源依赖','Events / UI / Assets','每个事件明确发送者、接收者、触发、payload及重放策略；UI/音效/动画沿同一状态合同。','Evt_RepairSuccess{featureId,playerState}→UI/音频/任务；UI显示已修复；SFX-REPAIR-01；重复事件不能再扣资源。'),
 gdF('acceptance','验收用例与预期结果','Acceptance / Test Cases','按 Given-When-Then 写用例ID和期望，覆盖正常/边界/异常/重复；明确谁验收，不以“感觉好”替代。','TC-01 Given 能源8，拾取4次剩4，When维修，Then碎片0、能源2、已修复；TC-02 资源不足拒绝；TC-03重复结算总奖励仍3。'),
 gdF('measure','数据事件与观察指标','Telemetry / Verification','定义事件、字段及分母、样本与隐私边界；记录假设和观察，不收集不必要的真实学生信息。','repair_attempt, repair_success, repair_denied(reason), extracted；事件样本仅匿名教学日志；完成率分母为启动同版本任务者。'),
 gdF('handoff','依赖、移交与版本审查','Handoff / Review','列程序、美术、音频、QA、其他策划的输入和输出；确认工程链接、版本、状态、测试、已知问题及未决项。','策划提供信标规则与配置；程序提交原型；美术占位资源；UI状态图；QA跑TC-01～05；变更同步v0.2。'),
 gdF('simEvidence','原型/自动用例证据','Prototype / Test Evidence','运行下方互动规则台，保存参数、反馈、通过/失败用例和下一步。仅教学模拟，不是正式引擎结果。','先跑默认参数，再关闭重复领取保护复现缺陷；开启保护再复测，保留改前/改后。',false),
 gdF('peer','同伴评审与改进','Peer Review / Iteration','让不懂你的设计的同伴按文档执行；记对方疑问、实际行为、原因假设、单项修改、复测结果与剩余风险。','同伴误以为能源不足时已扣资源；补明确失败保持原状态；复跑TC-02无消耗。尚需真实引擎核验。',false)
];
const gdFieldMap=Object.fromEntries(gdFields.map(f=>[f.id,f]));
const gdModes={
 one:{label:'一页 GDD · One Page',steps:[
  ['1 · 定义项目和体验','把产品定义写成玩家动作、目标与约束；先写定位和三条体验支柱。',['name','identity','pillars']],
  ['2 · 明确玩家和核心循环','确定目标玩家、类型、平台、概念及循环。未知信息标假设。',['audience','genre','platform','concept','loop']],
  ['3 · 功能范围与操作','只留下让循环成立的必需功能，区分延后和本期不做；明确操作与反馈。',['features','optional','nonGoal','interface']],
  ['4 · 视听方向与完成标准','说明风格与声音如何服务读图，写里程碑和可复现验收。回看整页，凝练到可一眼阅读。',['art','audio','roadmap','launch']]
 ]},
 full:{label:'完整 GDD · 八章结构',steps:[
  ['1 · 导言 Introduction','读者、版本和简短项目介绍。', ['name','docScope','version','pitch','identity','pillars']],
  ['2 · 游戏概述 Game Overview','产品概念、目标玩家、类型、场景、世界和玩家、核心循环及Look & Feel。',['concept','audience','genre','platform','worldStructure','loop','art','audio']],
  ['3 · Gameplay 玩法体验','目标、完整流程、进度和挑战节奏。',['goals','progress','playFlow','features','nonGoal']],
  ['4 · Mechanics 机制系统','将可操作规则、资源、移动、菜单与交互变成可执行口径，同时罗列资源依赖。',['rules','physics','economy','interaction','assets']],
  ['5 · Graphics & Audio 画面与声音','视觉、镜头、场景、UI/UX、音频与事件形成跨岗规格。',['visual','ui','soundDesign']],
  ['6 · Story & Narrative 叙事','只保留支撑玩法和体验的背景、剧情推进与演出约束。',['backstory','narrative']],
  ['7 · Characters 角色','主角、支援角色、敌人的职责、可见差异和资源约束。',['characters']],
  ['8 · Game World 世界与关卡','地区、空间、任务、关卡层级及实际验证方法；非相关章节注明不适用。',['locations','levels']],
  ['附录 · 研发交付、验证与变更','教学扩展：里程碑、完成定义、试玩风险、变更与文档维护。',['roadmap','launch','tests','changeLog']]
 ]},
 feature:{label:'功能详细设计 · Feature Spec',steps:[
  ['1 · 需求与合同','针对一个功能明确ID、体验目标、前置和输入。',['featureId','featureGoal','preconditions']],
  ['2 · 写清可运行逻辑','用流程、状态、条件和实际边界消除歧义，验证非法状态。',['normal','states','boundary']],
  ['3 · 配置及跨岗落实','字段、规则、事件、资产、UI、交接人和版本一致。',['formula','events','handoff']],
  ['4 · 验收并跑原型','按测试用例交互走查并记录证据；再交同伴评审。',['acceptance','measure','simEvidence','peer']]
 ]}
};
const gdLessonPlans=[
 {title:'制作体验与规则简报',mode:'one',intro:'从 One Page GDD 写起，用玩家动词、目标、约束与体验支柱建立团队共识；将功能按必需/延后/非目标拆分，写可验收里程碑，不把GDD写成创意堆叠。',feature:'GDD写作教室：四步骤一页文档；Word/在线文档标题层级、表格、版本、简明段落；用Draw.io表达循环。',output:'一页GDD（浓缩成6–8个信息区块）+ 核心循环图 + 首版范围与验收。',criterion:'一句话有玩家动作与目标；三条支柱有可观察行为；循环可闭合；Must/Should/Could/Won’t分明；目标玩家未知项标假设；里程碑可验证。',agenda:[[5,'对照原模板','阅读一页模板的栏目，把华丽描述改写为玩家行为。'],[10,'从体验到目标','明确受众、平台、三条支柱；标记假设。'],[15,'示范One Page','教师演示雾港信标的一句话、循环和范围取舍；对比写得含糊的错误例子。'],[20,'学生实际写作','进入一页编辑器，独立完成身份、支柱、类型、循环、关键功能、操作、视听与路线图；删掉首版非目标。'],[10,'交叉评审','同伴复述玩法并指出缺失；修改一处后导出Markdown/打印一页，提交图与链接。']]},
 {title:'梳理流程及状态条件',mode:'feature',intro:'在完整GDD中选一个待落地功能；从总需求拆到Feature ID、前置、触发、事件、状态、规则、异常、字段、交接和验收。先写正常路径，再用同一个状态机覆盖资源不足、重复和重进。',feature:'完整GDD第3–4章及功能详细设计编辑器；Draw.io流程/状态图，Excel配置字段、范围与引用；互动维修规则台。',output:'功能详细设计案 + 决策/状态表 + 配置表 + 至少5条验收用例。',criterion:'Feature ID和体验支柱对应；前置/事件可执行；状态与数据分离；异常不扣资源；重复领取幂等；测试含具体预期和实际结果。',agenda:[[5,'歧义检验','老师写“资源够就修复”，学生提出5个无法实现的问题。'],[12,'形式元素与可执行条件','区分输入、条件、状态、规则、反馈、失败和结算；读完整GDD Mechanics章节。'],[13,'示范状态与数据','把拾取、维修、领奖写成状态表与配置字段；示范Given-When-Then和事件ID。'],[20,'互动规则验证','填写Feature Spec，调整维修门槛，运行正常路径及资源不足；关闭一次性保护复现重复结算，再修复并保存对照。'],[10,'回归与交接','同伴只按文档执行，核对输入/输出和失败反馈，导出文档与测试证据。']]},
 {title:'搭建纸面或Figma原型',mode:'full',intro:'从一页GDD扩展到必要的完整章节；优先把游戏目标、玩家流程、资源及界面状态转成可试用原型。文档、流程图和原型各承担不同职责，不能只交漂亮UI。',feature:'完整GDD八章编辑器（按项目裁剪）；Figma组件、交互、变量/状态占位；Draw.io流程；互动规则台及实机白盒参考。',output:'GDD v0.1（至少导言、概述、Gameplay、Mechanics、UI/资源与关卡）+ 可点击/纸面原型。',criterion:'章节与一页GDD一致；界面、行为与规则状态一致；关键资产和依赖有ID；至少一条正常/失败路径可操作；不适用章节有原因。',agenda:[[5,'识别交接对象','回读一页GDD，问程序/美术/QA最需要哪些细节。'],[12,'完整GDD章节','逐章拆解两模板区别：愿景、可玩内容、机制、视听、叙事、人物、世界关卡；用引用去重复。'],[10,'示范低保真','搭建探索→拾取→维修→撤离流程与HUD状态，明确缺资源与重复。'],[23,'制作可点击原型','补齐完整GDD必要章节，在Figma/纸面进行状态原型；参考规则台测试实际条件与反馈。'],[10,'验收','对照Feature ID与原型，交同伴尝试成功、失败、返回；保留截图及明确待验证项。']]},
 {title:'根据同伴试玩调整',mode:'review',intro:'GDD是随项目学习过程更新的协作文档。根据实际行为证据而非喜欢程度改写需求，一次只改变关键变量；更新版本、变更原因、影响范围、验收用例和交接说明。',feature:'GDD评审/完整性自查；试玩事件记录、Excel对照和变更表；版本号与README；下载原型证据。',output:'GDD v0.2 + 同伴试玩记录 + 改前/改后规则与原型 + 变更记录。',criterion:'基线可追溯，记录失败与误解；修订理由来自实际观察；文档、样例、配置及测试一致；标注未验证限制和下一步。',agenda:[[5,'回看上一稿','明确体验目标, 选一项待验证假设。'],[10,'测试设计','定义任务、条件、观察行为及成功阈值；匿名参与，避免暗示。'],[10,'教师示范','用规则台跑缺资源、重复领取和恢复用例，记录失败状态和修复点。'],[25,'同伴盲测与迭代','交换纸面/Figma原型和GDD；只改一个关键条件/反馈；重测并补齐Change Log、验收与交接。'],[10,'评审发布','用评审清单核对One Page、完整章、Feature Spec与测试一致，导出v0.2及剩余风险。']]}
];
const gdChecklist=[
 '一页项目定义、体验支柱和首版范围彼此一致；未验证信息明确标记。',
 '完整GDD的章节与当前版本有关；不适用章节说明原因，不用复制无关内容凑页数。',
 '每个玩法/功能用稳定ID关联流程、状态、数据与资产，关键规则有单位、值域和默认。',
 '正常、资源不足、重复、取消/重进或其他适用边界都有明确预期和实际测试。',
 '程序、美术、UI/音频、QA知道输入、交付、依赖和验收职责；工期与风险明确。',
 '每次修改保留版本、原因、影响和复测记录；原型证据与文档一致。',
 '参考素材、链接和许可明确；作品是本人原创操作与真实测试，不承诺录用。'
];

