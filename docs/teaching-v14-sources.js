/* V14: source-derived pedagogy; cases are original educational scenarios, not reproductions of published games. */
const v14Sources={
  S:['Michael Sellers《游戏设计进阶：一种系统方法》','第2、4、7–10章：系统边界、资源流、反馈、玩家模型与迭代；用户PDF',''],
  F:['Tracy Fullerton · Game Design Workshop (5th ed.)','第3–5、7–11章：形式/戏剧元素、系统动态、原型与试玩；用户PDF',''],
  SC:['Jesse Schell《游戏设计艺术》第3版','第2、5、8、12–17、19–23、28章：机制、平衡、界面、叙事、空间与测试；用户PDF',''],
  L:['Richard Lemarchand《妙趣横生的游戏制作之旅》','第4、10、18–20、23–27章：原型、垂直切片、宏观方案、试玩、里程碑；用户EPUB',''],
  P:['Heather Maxwell Chandler《游戏制作的本质》第3版；Dan Irish · The Game Producers Handbook','Chandler 制作阶段与验收；Irish 第7、8、11章及附录E（工具与资产、协作、质量、里程碑）；用户PDF；结合GameRes项目管理实例','https://www.gameres.com/905925.html'],
  V:['Michael Beardwood · Fundamental Level Design and Analysis A to B','第1、6–7章玩法机制规则对照表和空间气泡图；配合 The Level Design Book 布局与白盒','https://book.leveldesignbook.com/process/layout'],
  LB:['The Level Design Book · Blockout','用粗略空间验证尺度、视线、动线和玩法，先验证再美术','https://book.leveldesignbook.com/process/blockout'],
  LP:['The Level Design Book · Playtesting','早期反复试玩，观察具体路线、理解和实际行为','https://book.leveldesignbook.com/process/blockout/playtesting'],
  LW:['The Level Design Book · Wayfinding','地标、行进空间、视线和玩家主动判断','https://book.leveldesignbook.com/process/blockout/wayfinding'],
  LC:['The Level Design Book · Composition','整体空间构成与一次镜头构图的差别','https://book.leveldesignbook.com/process/blockout/massing/composition'],
  SYS:['GameRes · 如何写好游戏系统策划案？','魏泽征游戏设计研究所：功能目的、规则、流程、边界与执行文档','https://www.gameres.com/904506.html'],
  TQ:['GameRes · 当我们在讨论游戏任务设计时，我们在讨论什么？','任务结构、目标、机制、情节点与节奏的跨职能组织','https://www.gameres.com/915454.html'],
  C:['GameRes · RPG游戏“关卡”&“战斗”设计秘籍','战斗遭遇、敌人、空间与设计节奏；配合 Fullerton 与 Schell 的规则/挑战方法','https://www.gameres.com/889917.html'],
  TI:['GameRes · 一名天美游戏策划的工作内容大致是怎样的？','实际岗位分工、战斗细节、layout与blockout制作','https://www.gameres.com/861232.html'],
  HIT:['GameRes · 游戏动作打击感应该怎么营造？','网易游戏学院动作反馈分析，结合动作状态与技能判定','https://www.gameres.com/841917.html'],
  NAR:['GameRes · 纸面写作之外：游戏的叙事传达手段浅析','同一信息的文本、道具、演出、环境与行动传递；Schell第17、19–21章','https://www.gameres.com/912056.html'],
  INK:['inkle · Writing with Ink','分支、knot、选择、变量、条件及合流','https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md'],
  TAB:['Engelstein / Shalev · Building Blocks of Tabletop Game Design (2nd ed.)','行动选择、集合计分、随机、经济及规则测试；用户PDF',''],
  BE:['似水无痕《平衡掌控者：游戏数值经济设计》；袁兆阳《游戏数值百宝书》','PDF各章与V13逐课时定位：数值模型、成长、战斗、产耗、仿真、三重回顾',''],
  ART:['GameRes · 高品质的游戏美术如何生产？来看看鹅厂的美术开发工作流','天美美术概念、模型、动画、特效与生产交接；Schell第23章','https://www.gameres.com/873383.html'],
  ER:['GameRes · 《艾尔登法环》的美术制作流程','图形团队协同、预设复用、原型检查、规格、量产与评审','https://www.gameres.com/912069.html'],
  CH:['GameRes · 论一个游戏角色是怎么诞生的——原画篇','角色定位、形状语言、材质与下游制作说明','https://www.gameres.com/871843.html'],
  ENV:['GameRes · 专访网易《哈利波特》场景画师','世界特征、画风约束、场景设计与信息表达','https://www.gameres.com/889633.html'],
  LIGHT:['GameRes · 游戏场景中的光影设计','明暗结构、光源、体积与视觉层级','https://www.gameres.com/856500.html'],
  RIG:['GameRes · 建立下个时代的高清游戏美术资源生产管线(五)：绑定篇','骨架、权重、控制器、上游拓扑及下游动画协同','https://www.gameres.com/899728.html'],
  ANIM:['GameRes · 《和平精英》动作设计解密','游戏动画在玩法原型与动作制作中的协作和反馈','https://www.gameres.com/865132.html'],
  FX:['GameRes · 特效不达预期？可能是你在原画阶段就没做好','网易雷火艺术中心：实时特效的形状分层、模型贴图与动作协作','https://www.gameres.com/906094.html'],
  HUD:['GameRes · 端游HUD设计实践与策略','HUD信息优先级、场景识别、沉浸与可读性交互取舍','https://www.gameres.com/904310.html'],
  ACC:['Xbox Accessibility Guidelines','可访问性：可操作性、可辨识性、字幕和替代反馈','https://learn.microsoft.com/en-us/xbox/accessibility/guidelines'],
  M:['Sanjay Madhav · Game Programming Algorithms and Techniques','第1–12章：循环、数学、3D、输入、声音、物理、相机、AI、UI、脚本、联机；用户PDF',''],
  DAW:['Michael Dawson · Beginning C++ Through Game Programming','编译、变量、控制流、数据结构、对象与调试；用户PDF',''],
  NET:['Glenn Fiedler · Snapshot Interpolation','权威状态、快照缓存、插值、延迟与丢包取舍；Madhav第12章','https://gafferongames.com/post/snapshot_interpolation/'],
  GIT:['Git 文档','提交、分支、恢复及协作版本管理','https://git-scm.com/docs'],
  TA:['GameRes · 技术美术：分解优化游戏美术流水线','自动化、资产标准、可重复工具与性能证据','https://www.gameres.com/473578.html'],
  BL:['Blender 官方手册','建模/UV/骨架/动画曲线/材质/相机与灯光；按课程具体官方章节','https://docs.blender.org/manual/en/latest/'],
  UE:['Epic Games · Unreal Engine 5.9 官方文档','场景、蓝图、动画、Niagara、材质、渲染、Insights与打包；与课时UE链接配合使用','https://dev.epicgames.com/documentation/unreal-engine/unreal-engine-5-9-documentation?application_version=5.9&lang=zh-CN'],
  GD:['Godot Engine 官方稳定版文档','节点、场景、信号、资源、输入、导航、音频与性能；按课时官方章节阅读','https://docs.godotengine.org/en/stable/tutorials/index.html'],
  UN:['Unity 6 官方手册','组件、Prefab、动画、UI、Profiler及测试；按课时官方章节阅读','https://docs.unity3d.com/6000.0/Documentation/Manual/UnityManual.html'],
  AUDIO:['GameRes · 游戏音频不完全指南','腾讯游戏学院：音频分类、播放事件、音频资源和平台限制；Madhav第6章','https://www.gameres.com/863651.html'],
  DAT:['《游戏数据分析的艺术》《游戏数据分析实战》','《艺术》第2、3、4、5、6、7、8章（指标、报表、统计、用户、留存、收入、渠道）；《实战》第2、5–8章（指标、市场、用户、付费、版本）；GameRes 埋点与报表','https://www.gameres.com/859983.html'],
  QA:['GameRes · 各阶段游戏测试标准','不同阶段关注功能风险、稳定性、用户行为与回归；Chandler测试章节','https://www.gameres.com/799218.html'],
  STEAM:['Valve · Steamworks Wishlists','发行、用户关注与转化边界；愿望单不等同成交','https://partner.steamgames.com/doc/marketing/wishlist'],
  GAME:['GameRes · 月流水6000W项目的活动运营，是怎么设计活动的？（上）','人群、目标、周期、投放、复盘与限制；历史活动案例的收入并非课程保证或通用目标','https://www.gameres.com/801070.html'],
};
const v14TeachingMap=new Map();
// Module = source key | case label | four independently authored lesson notes with a demonstration focus.
function v14Register(scope, raw){
 for(const line of raw.trim().split(/\n/)){
  if(!line.trim())continue;
  const split=line.indexOf('＝');if(split<0)throw Error('V14 malformed '+scope+' '+line);
  const name=line.slice(0,split).trim(),parts=line.slice(split+1).split('¦'),head=parts.shift().split('|');
  if(head.length!==2||!v14Sources[head[0]]||parts.length!==4)throw Error('V14 module '+scope+' '+name+' '+parts.length);
  const lessons=parts.map(p=>{const segments=p.split('~');if(segments.length!==2||segments[0].length<14||segments[1].length<8)throw Error('V14 lesson '+scope+' '+name+' '+p);return {insight:segments[0],demo:segments[1]}});
  v14TeachingMap.set(scope+'|'+name,{scope,module:name,source:head[0],case:head[1],lessons});
 }
}
