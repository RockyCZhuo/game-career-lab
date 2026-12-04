/* V17: direct case references and explicitly separate methods for exercises. */
const v17VideoRefById=new Map([...learningResources.filter(r=>/youtube\.com\/watch\?v=/.test(r.url)).map(r=>[r.url.split('v=')[1].split('&')[0],{title:r.title,url:r.url,source:r.source,focus:r.focus}]),...gdcChannelRows.map(([id,title])=>[id,{title,url:'https://www.youtube.com/watch?v='+id,source:'GDC 官方'}])]);
const v17Book=(name,method)=>({name,method});
const v17Cases=[
/* Existing entries: replace dubious slugs with verified official title links where available. */
[0,['Monument Valley'],[''], '用可行走的几何错觉草图检验路径可读性，记录观察者首次误判。','The Level Design Book','白盒构图、导视与空间尺度','https://book.leveldesignbook.com/process/blockout/massing/composition'],
[1,['Designing Social Play for Sky: Children of the Light'],['lZE7Vv2Opuw'],'拆解一段双人合作旅程，画出邀请、反馈、帮助与离开状态，不假设不可见的内部数据。','《游戏设计进阶：一种系统方法》','参与、反馈与相互依赖'],
[2,['Genshin Impact'],['-JFyAdI_rO8'],'选择一处场景，标记区域地标、动漫风格材质和轮廓，制作原创环境风格页。','Color and Light','色光关系与构图'],
[3,['Clash Royale'],['bHLQQh8Ctu4'],'限定一组卡牌和相同局面，建立费用、克制、风险与样本分层表；用假设数据验证而非伪称真实运营数据。','《平衡掌控者：游戏数值经济设计》','资源约束、供需及平衡口径'],
[4,['MARVEL SNAP'],['HjhsY2Zuo-c'],'复盘三回合选择，做一份可执行回合状态机、卡牌配置表和信息优先级草图。','《游戏数值百宝书：成为优秀的数值策划》','规则边界、收益与数值对照'],
[5,['Designing Celeste','Why Does Celeste'],['4RlpMhBKNr0','yorTG9at90g'],'录制一段跳跃关卡，画出教学—练习—变式—检验的节拍，另做原创白盒测试。','Fundamental Level Design and Analysis: A to B','分段目标和难度递进','https://book.leveldesignbook.com/process/blockout/'],
[6,['Dead Cells'],['OfSpBoA6TWw'],'记录一种武器的预备、命中、硬直和恢复，复现自己的动画/动作原型并做边界测试。','Game Design Workshop（第5版）','早期原型与迭代测试'],
[7,['Breathing Life into Greek Myth'],['m5KJSAj4afg','Rnlax6eATVY'],'选取同一事件不同轮回的对白触发条件，画条件表并写可复用事件图。','《游戏设计进阶：一种系统方法》','系统状态、反馈和叙事涌现'],
[8,['God of War Gameplay','The Level Design of God of War','Evolving Combat in'],['kX8Jn3XPoWQ','eSB29qx6sWw','hE5tWF-Ou2k'],'分析近战出招与遭遇入口，录制帧序列，制作自己的敌群配置与响应原型。','Fundamental Level Design and Analysis: A to B','遭遇节拍与空间关系'],
[9,['God of War Ragnarök'],['C5gfkeFXDq8','iA8tpcHwVtg'],'拆解一个高压力界面/战斗环节，列需求、可访问性选项和回归测试计划。','《游戏制作的本质》第3版','范围、里程碑与跨岗位验收'],
[10,['Horizon Zero Dawn','Horizon: Zero Dawn'],['wavnKZNSYqU','2QRCwY382ck','KRJkBxKv1VM'],'用植被密度和地表层次制作规则表，另输出角色资产或编辑器工具的验证说明。','Real-Time Rendering（第4版）','渲染、可见性与资源预算'],
[11,['The Last of Us'],['o66p1QDH7aI','4vQ_HGUtZmk','bE_WP56XUF4'],'对同一叙事段落画环境线索、玩家动作与镜头图；用两套原创光照测试引导差异。','Digital Lighting & Rendering','光照、气氛与曝光层次'],
[12,['Overwatch Gameplay Architecture','The First Person Animation of Overwatch'],['W3aieHjyNvw','7t0hLZd_8Z4'],'从一人称和观战视角观察技能可读性；制作动作交接检查清单与最小联机测试方案。','The Animator\'s Survival Kit','动作预备、节奏与重心'],
[13,['User Research on Destiny'],['izZcrG4WqGI'],'写一次陌生玩家观察计划，区分行为、主观访谈和可复现缺陷；不要推断后台指标。','《游戏数据分析的艺术》','研究问题、指标定义和结果解释'],
[14,['Rollback Networking in Mortal Kombat'],['7jb0FOcImdg'],'定义输入、预测、确认与纠错日志；模拟不同延迟并记录错误状态。','Game Programming Algorithms and Techniques','算法、模拟与性能'],
[15,['Bastion'],[],'对交互状态建立声音触发/重播条件，制作一个三事件互动旁白原型。','The Game Audio Tutorial','交互音频与事件反馈']
];
const v17AddRows=[
['Slay the Spire（杀戮尖塔）','steam|android|ios','PC / 移动单机','7rqfbvnO_H0','卡牌选择、构筑、敌人动作与数据辅助平衡','建立卡牌成本、条件和效果的数据字典；用合成样本比较选取率与风险。','《游戏数值百宝书：成为优秀的数值策划》','假设、模型、目标和数据校验',[['数值策划','比较卡牌费用与效果、构筑强度'],['系统策划','规则组合和单局/长期循环'],['游戏数据分析','对照卡牌指标与样本选择'],['QA测试','构筑组合与边界条件']]],
['Balatro（小丑牌）','android|ios|steam|ps5|xbox','移动 / PC主机单机','zk3S3o1qOHo','扑克计分、乘区、组合与随机性','列出加法/乘法顺序、触发顺序和随机来源，制作电子表格验证边界。','《平衡掌控者：游戏数值经济设计》','乘区、风险收益和资源成长',[['数值策划','计分和概率模型、异常组合'],['系统策划','规则组合、构筑和状态'],['玩法策划','短循环中取舍和随机决策']]],
['Darkest Dungeon（暗黑地牢）','steam|ps5|xbox','PC/主机单机（含兼容版本）','0IUaGQhlPwo','压力、资源与战斗风险','以低/中/高压力状态列队伍行动、恢复和失败条件，观察长期决策。','《游戏设计进阶：一种系统方法》','反馈回路和系统关联',[['系统策划','资源、压力和战斗系统反馈'],['数值策划','风险收益及压力数值'],['玩法策划','高风险循环与策略取舍'],['项目管理','设计复盘与验证顺序']]],
['RimWorld（环世界）','steam|ps5|xbox','PC/主机单机（含兼容版本）','VdqhHKjepiE','涌现式故事、事件与规则交织','绘制角色需求—环境事件—行为的状态依赖图，编写三种原创条件事件。','《游戏设计进阶：一种系统方法》','因果关系、反馈与涌现',[['系统策划','多系统依赖和涌现'],['技术策划','事件、条件和数据配置'],['剧情/文案策划','系统驱动叙事与模板'],['任务策划','动态事件约束'],['玩法策划','玩家主导的循环']]],
['Outer Wilds（星际拓荒）','steam|ps5|xbox','PC/主机单机','QaGu9tGCNbI','好奇心、线索与非线性探索','画线索—地点—知识门槛图；设计三条互相验证且不靠任务箭头的线索。','The Level Design Book','认知地图、路径与信息引导',[['关卡策划','探索空间和知识门槛'],['任务策划','线索依赖和探索目标'],['剧情/文案策划','环境叙事与线索拼接'],['玩法策划','好奇心驱动的探索循环'],['地编','地标与区域识别']]],
['The Witcher 3（巫师3：狂猎）','steam|ps5|xbox','PC/主机单机','nAkH86__g0o','任务目标、选择与世界/角色关系','画任务条件、失败/分支状态及演出交接；选一段城镇路径分析视觉层次。','Fundamental Level Design and Analysis: A to B','地点关系、节点与环境叙事',[['任务策划','任务分支、目标与状态'],['剧情/文案策划','选择后果与世界观一致性'],['关卡策划','任务流与空间关系'],['场景原画','城镇视觉主题与叙事'],['地编','街道、地标与引导'],['3D场景/道具','城镇模块化资产'],['CG/过场动画','对话镜头与表演流程']]],
['Cyberpunk 2077（赛博朋克2077）','steam|ps5|xbox','PC/主机单机','nAkH86__g0o','开放世界任务、音乐、叙事过场','将一段任务切成状态、对白、音频和6镜头分镜，另创作原创样例。','The Visual Story','视觉结构、构图与节奏',[['任务策划','任务状态与目标变化'],['剧情/文案策划','情节与演出衔接'],['CG/过场动画','蒙太奇镜头和信息压缩'],['游戏音频','音乐随叙事变化的观察'],['动画','动作与镜头衔接'],['场景原画','空间主题和环境线索']]],
['Fallout: New Vegas（辐射：新维加斯）','steam|xbox','PC/主机单机（兼容版本）','LR4OxNfzTvU','选择架构、叙事表达与状态','建立选择、阵营状态、后果和任务回收表，写三个原创有取舍的选项。','《游戏设计艺术》第3版','玩家选择、反馈与体验透镜',[['任务策划','阵营分支和任务条件'],['剧情/文案策划','选择后果及角色表达'],['系统策划','状态依赖和规则边界']]],
['Hollow Knight: Silksong（空洞骑士：丝之歌）','steam|ps5|xbox','PC/主机单机','l7xXW0EbK4g','世界布局、区域连接与回环','画探索拓扑与能力门槛，另做10分钟原创白盒路径的回环验证。','The Level Design Book','路径、地标与空间意图',[['关卡策划','区域回环与能力门槛'],['地编','环境地标与区域可辨识'],['玩法策划','探索循环与风险奖励'],['系统策划','解锁规则与依赖']]],
['Elden Ring（艾尔登法环）','steam|ps5|xbox','PC/主机单机（含在线功能）','LvnlvB9n6ic','开放世界动线、地标与探索发现','标记可见/不可见的兴趣点、地形门槛和风险区，绘制原创开放区域动线图。','The Level Design Book','构图、尺度和导航',[['关卡策划','路径与非线性探索引导'],['地编','地貌、地标和兴趣点'],['场景原画','轮廓与空间视觉'],['玩法策划','探索目标与风险奖励']]],
['Hitman 3（杀手：暗杀世界）','steam|ps5|xbox','PC/主机单机（含联网功能）','lfJ-vGXX9ag','沙盒任务、多入口与系统空间','绘制三条通路及身份、警戒与任务条件；以玩家选择验证潜行场景白盒。','Fundamental Level Design and Analysis: A to B','行动空间与目标约束',[['关卡策划','多路线沙盒空间'],['任务策划','目标、伪装和替代方案'],['地编','空间和引导层次'],['项目管理','复杂关卡范围与交接']]],
['Blue Prince（蓝途王子）','steam|ps5|xbox','PC/主机单机','9K7zYN6_-2I','随机拼图、房间规则与长期线索','组装十种虚构房间，写邻接、消耗与抽取规则，用不同种子测试可达性。','Building Blocks of Tabletop Game Design（第2版）','随机抽取、拼放与组合机制',[['数值策划','抽取概率与路径成本'],['系统策划','随机规则与可达性'],['玩法策划','空间拼图与信息决策'],['关卡策划','房间连接和探索结构']]],
['Neon White（霓虹白客）','steam|ps5|xbox','PC/主机单机','xi8ZT2h8z9k','速度挑战、路线、反馈和重复学习','记录三次通关路线与时间差，设计两个训练节拍和可验证的奖励反馈。','Game Design Workshop（第5版）','玩家测试与反馈迭代',[['关卡策划','动线与速度迭代'],['玩法策划','动作规则和路线决策'],['数值策划','时间目标与奖励梯度'],['QA测试','边界和竞速回归']]],
['Guilty Gear Xrd（罪恶装备 Xrd）','steam|ps5','PC/主机对战（含单机/兼容版本）','yhGjCzxJV3E','三维角色模拟二维动画视觉','截取姿态关键帧，分析剪影和着色风格，制作非复刻的原创角色动效。','The Animator\'s Survival Kit','剪影、姿势、节奏',[['角色原画','轮廓与服装视觉语言'],['3D角色','风格化模型与着色'],['动画','关键姿势和节奏'],['绑定','骨骼与姿态适配'],['技术美术','非写实渲染和动画约束'],['特效','风格与轮廓可读性']]],
['Hi-Fi RUSH（完美音浪）','steam|ps5|xbox','PC/主机单机','gdBACyIOCtc','卡通渲染与风格化实时表现','制作原创卡通材质，分离轮廓、阴影色与受光参数，记录性能/风格对比。','Real-Time Rendering（第4版）','非写实渲染与材质实现',[['技术美术','卡通渲染结构'],['3D角色','材质、轮廓和角色造型'],['角色原画','图形化形体、色彩层次'],['特效','色彩和节奏一致性'],['灯光','风格化受光设计']]],
['ABZÛ（智慧之海）','steam|ps5|xbox','PC/主机单机（含兼容版本）','l9NX06mvp2E','水下环境、色彩、构图与视觉风格','制作三张不同深度的色光稿，验证剪影与方向引导；写场景资产尺度表。','Color and Light','色彩、光照、气氛与层次',[['场景原画','色彩与空间叙事'],['3D场景/道具','水下资产组织和造型'],['地编','空间动线与地标'],['灯光','氛围光、色光对比'],['技术美术','水体表现与风格约束']]],
['Returnal（死亡回归）','steam|ps5','PC/主机单机（含合作功能）','qbkb8ap7vts','实时粒子、战斗特效与信息清晰度','对危险弹道/受击反馈做形色层级分析，制作原创粒子原型并测预算。','Real-Time Rendering（第4版）','粒子渲染与性能约束',[['特效','粒子、信息层次与危险提示'],['技术美术','VFX预算与渲染优化'],['战斗策划','弹道规律与反馈可读性'],['灯光','环境和高亮技能分离']]],
['Rain World（雨世界）','steam|ps5|xbox','PC/主机单机（含兼容版本）','sVntwsrjNe4','程序化动画、运动与角色状态','绘制骨骼状态与接触约束，制作原创IK/程序动作测试，记录失败姿态。','Game Programming Algorithms and Techniques','运动、碰撞与实时算法',[['动画','程序化运动与接触反馈'],['绑定','骨骼约束、IK和姿势'],['客户端开发','运动状态、碰撞与调试'],['技术策划','动画与逻辑状态的交接']]],
['Journey（风之旅人）','steam|ios|ps5','移动/PC主机单机（含在线旅伴/兼容）','wt2yYnBRD3U','沙地渲染、环境空间与光照','分离沙纹理、法线和受光变量，制作三种观察角度的原创材质评估图。','Real-Time Rendering（第4版）','着色、材质与光照',[['技术美术','沙粒效果与着色'],['灯光','日照、明暗与氛围'],['地编','空间起伏与视觉引导'],['引擎/工具开发','材质与渲染性能'],['3D场景/道具','材料尺度与重复规律']]],
['Rocket League（火箭联盟）','ps5|xbox','PC/主机在线对战（兼容版本）','ueEmiDM94IE','车辆物理、球体交互与可控性','记录加速、转向、碰撞、反弹的输入/输出，建立小型物理测试场。','Game Programming Algorithms and Techniques','运动学、碰撞与模拟',[['客户端开发','控制、物理与可复现模拟'],['战斗策划','操作反馈与对抗规则'],['引擎/工具开发','刚体和物理性能'],['服务端开发','多人状态与误差观察'],['QA测试','物理边界和重放']]],
['Sea of Thieves（盗贼之海）','steam|ps5|xbox','PC/主机在线','X673tOi8pU8','多人玩法及自动化测试','编写多客户端进入、交互、断线、恢复的测试矩阵，记录可重复步骤。','Game Testing All in One（第4版）','功能、回归和缺陷记录',[['QA测试','自动化测试与联网行为'],['客户端开发','玩法状态与测试接口'],['服务端开发','多客户端同步与容错'],['引擎/工具开发','测试工具和回归流程']]],
['Marvel’s Spider-Man（漫威蜘蛛侠）','steam|ps5','PC/主机单机','KDhKyIZd3O8','技术复盘、系统组织和资源性能','制作开放区域的虚构资产预算、加载优先级和性能采样表。','Game Engine Architecture','资源管理、运行时架构与工具流程',[['引擎/工具开发','资源生命周期与性能'],['客户端开发','开放世界交互和加载架构'],['技术美术','资产预算与优化'],['项目管理','技术风险与性能验收']]],
['Stray Gods（迷途之神）','steam|ps5|xbox','PC/主机单机','cY7JAkOayQM','互动音乐剧与叙事选择','画选择分支、歌词/配乐触发与返回节点，做原创音乐事件图。','The Game Audio Tutorial','交互声音和事件设计',[['游戏音频','互动音乐与状态'],['剧情/文案策划','分支选择与叙事节奏'],['任务策划','互动分支和回收条件'],['CG/过场动画','表演与音乐镜头']]],
['NieR:Automata（尼尔：机械纪元）','steam|ps5|xbox','PC/主机单机（兼容版本）','BrUQdd96qzk','实时音频处理与玩家操作反馈','设计三种状态音频总线，验证衔接、音量与切换条件，不复用原游戏音频。','Game Audio Programming 4: Principles and Practices','实时音频处理与系统接口',[['游戏音频','实时处理与互动反馈'],['客户端开发','音频状态接口与性能'],['技术美术','表现约束与调试']]],
['War Dragons','android|ios','移动在线策略','t3nx0sMi-5A','移动端导航与UX重构','逐屏绘制旧/新导航层级，测试任务路径、触控回馈和信息理解。','The Gamer\'s Brain','认知负荷与用户测试',[['游戏UI/UX','导航重构及可用性'],['系统策划','功能结构与操作路径'],['游戏数据分析','转化、完成率和测量口径'],['QA测试','移动端交互与兼容验证'],['运营/发行','改版沟通及体验风险']]],
['Brawl Stars（荒野乱斗）','android|ios','移动在线对战','p5plb-zU5F8','宝箱移除、经济变化及玩家体验','假设性拆解旧/新奖励路径，列受影响资源、玩家分层、留存风险和测试计划。','《平衡掌控者：游戏数值经济设计》','经济流动、产出回收与调整',[['系统策划','奖励系统和规则迁移'],['数值策划','经济调整与分层模型'],['运营/发行','版本沟通和玩家反馈'],['游戏数据分析','观察分组与验证指标'],['项目管理','重大系统改版风险']]],
['Cult of the Lamb（咩咩启示录）','steam|ps5|xbox','PC/主机单机（含合作功能）','Bp0-lfjDDFk','社交传播及社区策略','用公开素材分析社交主题、受众和传播内容，制定原创作品的渠道试验。','The Game Producer\'s Handbook','项目约束、业务目标与传播计划',[['运营/发行','社交传播和社区定位'],['项目管理','跨团队发布协调'],['游戏数据分析','渠道实验与指标口径'],['玩法策划','经营与战斗循环的体验观察']]],
['天涯明月刀','android|ios','手游 / 另有独立端游版本','article:807950','关卡设计、场景规则与任务关系（研发文章针对端游案例，手游仅作另外的体验参考）','画环境、规则、任务目标和后台事件的依赖图；不将端游技术直接归因手游。','Fundamental Level Design and Analysis: A to B','空间、规则与目标',[['关卡策划','地图与规则、任务目标'],['任务策划','目标与场景交互'],['地编','地貌和路径关系'],['服务端开发','公开端游后台技术案例与架构阅读'],['项目管理','设计与研发交接']]],
['和平精英','android|ios','移动在线对战','article:865132','动作设计、战术行为与角色动画岗位','从公开演示记录持枪、移动、切换与命中特征，制作原创动作状态表。','The Animator\'s Survival Kit','动作姿势、重心与节奏',[['动画','动作采集、编辑和游戏化表达'],['绑定','角色骨骼与武器约束'],['战斗策划','移动状态与射击反馈'],['3D角色','装备尺度和运动适配'],['角色原画','装备剪影与角色视觉']]]
];
v17AddRows.push(
['League of Legends: Wild Rift（英雄联盟手游）','android|ios','移动在线对战','fupHL5p-MtQ','跨端游戏资产管线、资源适配和制作复用','将原创角色的网格、贴图、骨骼与LOD列成移动资产验收表，注明复用与必须重做的部分。','《游戏制作的本质》第3版','交接规范、产能与质量边界',[['3D角色','移动端角色资产与LOD'],['3D场景/道具','可复用资产与规格'],['技术美术','资产管线验证和自动化'],['绑定','骨骼/动画资源兼容性'],['引擎/工具开发','导入工具和资产检查'],['项目管理','资产迁移与跨团队产能']]],
['Clash of Clans（部落冲突）','android|ios','移动在线策略','jl9JCmaF9Y0','长期成长、季节通行证和持续运营','按公开规则绘制赛季任务、奖励层级、时间限制和退出策略；不推断付费数据。','《平衡掌控者：游戏数值经济设计》','资源产出、消耗和长期成长',[['系统策划','长期循环与赛季系统'],['数值策划','资源、奖励梯度和时间价值'],['运营/发行','赛季节奏与活动运营'],['游戏数据分析','版本效果与分层验证'],['项目管理','持续内容交付和版本风险']]],
['Pokémon GO（宝可梦GO）','android|ios','移动在线 / 地理位置玩法','3G8kfLJTVx4','真实地点、实时战斗、网络与移动交互','把位置变化、进入战斗、输入、超时与结束画成状态图，测试不同网络和场景边界。','Game Programming Algorithms and Techniques','状态、实时输入及模拟边界',[['战斗策划','移动端对局规则与响应'],['玩法策划','真实空间与游戏机制'],['客户端开发','位置输入、实时状态及显示反馈'],['服务端开发','联网边界和会话容错'],['QA测试','地理位置、网络和设备验证'],['游戏UI/UX','触控与环境信息']]],
['Angry Birds 2（愤怒的小鸟2）','android|ios','移动游戏','RzZSyjag7cQ','移动游戏设计复盘、关卡与迭代','先记录关卡目标、投射物、失败和反馈；对照复盘主题设计两个可测假设与回归清单。','Game Design Workshop（第5版）','玩家测试、修改与复测',[['关卡策划','关卡目标、障碍与失败节奏'],['玩法策划','物理规则与可学习反馈'],['数值策划','尝试成本、难度与奖励'],['QA测试','失败流程和边界回归'],['项目管理','复盘与迭代优先级']]],
['Plague Inc.（瘟疫公司）','android|ios|steam','移动 / PC单机（发行商公告：中国区商店曾下架，请核对实际可用性）','Izi9dnPwgr0','移动产品移植 PC、规则呈现与跨平台体验','列移动与PC交互差异，制作原创界面改版清单和输入、信息密度、兼容性测试。',"The Gamer's Brain",'认知负荷与交互反馈',[['游戏UI/UX','平台间信息与输入适配'],['客户端开发','跨端UI及兼容约束'],['系统策划','系统规则与界面表达'],['QA测试','平台差异和回归'],['运营/发行','移动到PC的发布策略'],['项目管理','跨平台移植与范围控制']]]
);
const v17Lookup=(id)=>{if(id.startsWith('article:')){const n=id.split(':')[1],v=learningResources.find(r=>r.url.includes('/'+n+'.html'));return v?{title:v.title,url:v.url,source:'GameRes 游资网'}:null}return v17VideoRefById.get(id)||null};
const v17RelatedByCase={
'The Witcher 3':['9vEfH9SJ9mY','chf3REzAjgI'],
'Cyberpunk 2077':['NlAFWaa9UQo','uX9rjMZARVg'],
'Brawl Stars':['VSVAmf5LCuo'],
'War Dragons':[],
'Clash of Clans':['HrUF-LFTs-A'],
'Pokémon GO':['48DOh-QWgaU'],
'天涯明月刀':['article:779463'],
'和平精英':[],
'Dragon':[]
};
function v17FindRefs(ids){return ids.filter(Boolean).map(v17Lookup).filter(Boolean)}
for(const [idx,aliases,ids,exercise,book,method,article] of v17Cases){
 const g=gameDatabase[idx],refs=v17FindRefs(ids);
 for(const a of aliases){const hit=gdcChannelRows.find(v=>v[1].toLowerCase().includes(a.toLowerCase()));if(hit&&refs.length<4&&!refs.some(x=>x.url.endsWith(hit[0])))refs.push(v17Lookup(hit[0]))}
 if(!refs.length||idx===1)refs.push({title:g.source.replace(/^GDC：/,''),url:g.url,source:'GDC Vault'});
 if(idx===11){g.focus='环境、天空光照、博物馆闪回设计与互动叙事节拍'}
 if(refs[0]){g.url=refs[0].url;g.source=refs[0].source+'：'+refs[0].title}
 g.refs=refs;g.exercise=exercise;g.methods=[v17Book(book,method)];if(article)g.methods.push({name:'The Level Design Book · 在线方法',method:'用可视化空间设计方法制作原创验证',url:article})
}
for(const [title,platforms,type,id,focus,exercise,book,method,roles] of v17AddRows){
 const primary=v17Lookup(id);if(!primary)continue;
 const extra=Object.entries(v17RelatedByCase).find(([name])=>title.includes(name))?.[1]||[];
 const refs=[primary,...v17FindRefs(extra)],n=gameDatabase.length;
 const g={id:n,title,platforms:platforms.split('|'),type,url:primary.url,source:primary.source+'：'+primary.title,focus,refs,exercise,methods:[v17Book(book,method)]};gameDatabase.push(g);
 for(const [role,reason] of roles){if(gameRoleMap[role]&&!gameRoleMap[role].some(x=>x[0]===n))gameRoleMap[role].push([n,reason])}
}
// Source-backed methods are separate from games explicitly shown in the source. Every role retains 2–10 recommended cases.
const v17RoleMethods={
'系统策划':['《游戏设计进阶：一种系统方法》','状态、反馈和系统依赖','https://www.gameres.com/904506.html','系统策划案的规则、异常和验收'],
'数值策划':['《游戏数值百宝书：成为优秀的数值策划》','公式、成长、收益与验证','https://www.gameres.com/873288.html','资源数量与价值的经济校核'],
'战斗策划':['《游戏设计艺术》第3版','行为、反馈和感受','https://www.gameres.com/889917.html','战斗与关卡遭遇节拍'],
'关卡策划':['Fundamental Level Design and Analysis: A to B','空间目标、动线与节拍','https://book.leveldesignbook.com/process/blockout/','Blockout 白盒和迭代'],
'玩法策划':['Building Blocks of Tabletop Game Design（第2版）','机制拆解、规则约束及组合','https://www.gameres.com/901203673.html','从体验目标推导系统关系'],
'任务策划':['The Level Design Book','行动目标与空间关系','https://www.gameres.com/915454.html','任务结构与情节/玩法约束'],
'剧情/文案策划':['《游戏设计进阶：一种系统方法》','叙事与系统状态','https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md','分支叙事及条件文本'],
'技术策划':['Game Programming Patterns','状态、事件和组件模式','https://www.gameres.com/904506.html','规格、规则验收与交接'],
'角色原画':['Color and Light','轮廓、明暗与色光','https://www.gameres.com/906094.html','原画阶段的效果沟通'],
'场景原画':['Color and Light','空间气氛与构图','https://book.leveldesignbook.com/process/blockout/massing/composition','空间构图方法'],
'3D角色':['Anatomy for Sculptors','形体比例与结构','https://docs.blender.org/manual/en/latest/modeling/meshes/structure.html','网格结构与资产规范'],
'3D场景/道具':['Real-Time Rendering（第4版）','材质与几何约束','https://docs.blender.org/manual/en/latest/render/shader_nodes/shader/principled.html','材质节点和物理参数'],
'地编':['The Level Design Book','尺度、节奏与空间动线','https://book.leveldesignbook.com/process/blockout/','白盒、场景组装与路线'],
'灯光':['Digital Lighting & Rendering','灯光类型、色温和曝光','https://docs.blender.org/manual/en/latest/render/lights/light_object.html','灯光对象的参数'],
'绑定':['The Animator\'s Survival Kit','姿态与运动关系','https://docs.blender.org/manual/en/latest/animation/constraints/tracking/ik_solver.html','IK 骨骼约束'],
'动画':['The Animator\'s Survival Kit','关键姿势、节奏和重心','https://www.gameres.com/865132.html','游戏动作的生产实践'],
'特效':['Real-Time Rendering（第4版）','粒子表现、实时预算与反馈','https://docs.godotengine.org/en/stable/tutorials/2d/particle_systems_2d.html','粒子系统与参数'],
'游戏UI/UX':['The Gamer\'s Brain','认知负荷、可用性与反馈','https://www.gameres.com/904310.html','端游 HUD 的信息层级'],
'技术美术':['Real-Time Rendering（第4版）','材质、渲染与性能','https://www.gameres.com/473578.html','美术流水线和优化'],
'客户端开发':['Game Programming Algorithms and Techniques','运动、逻辑、结构与性能','https://docs.godotengine.org/en/stable/tutorials/scripting/debug/the_profiler.html','Profiler 性能采样'],
'服务端开发':['Game Programming Algorithms and Techniques','模拟、时序和状态约束','https://gafferongames.com/post/snapshot_interpolation/','快照插值和延迟观察'],
'引擎/工具开发':['Game Engine Architecture','运行时、内存与资产流程','https://docs.godotengine.org/en/stable/tutorials/scripting/debug/the_profiler.html','性能采样及定位'],
'QA测试':['Game Testing All in One（第4版）','测试用例、缺陷和回归','https://www.gameres.com/799218.html','游戏阶段测试标准'],
'游戏音频':['The Game Audio Tutorial','交互音频与混音事件','https://www.gameres.com/863651.html','游戏音频制作过程'],
'CG/过场动画':['The Visual Story','镜头、构图和节奏','https://docs.blender.org/manual/en/latest/render/cameras.html','镜头设置与相机参数'],
'游戏数据分析':['《游戏数据分析的艺术》','指标定义、研究与口径','https://www.gameres.com/866795.html','数据分析报告规范'],
'运营/发行':['《游戏制作的本质》第3版','发布、维护和阶段交付','https://partner.steamgames.com/doc/marketing/wishlist','Steam 愿望单与发布准备'],
'项目管理':['The Game Producer\'s Handbook','计划、范围和依赖管理','https://www.gameres.com/905925.html','项目进度和版本管理']};
const v17CaseRoleMap=Object.fromEntries(Object.entries(gameRoleMap).map(([role,list])=>[role,[...list]]));
for(const [role,map] of Object.entries(gameRoleMap)){
 // Prioritize an explicitly documented newer case, retain core recommendations, and keep CRA bounded.
 const uniq=[...new Map(map.map(x=>[x[0],x])).values()];
 const a=uniq.filter(x=>x[0]>=16),b=uniq.filter(x=>x[0]<16);
 const mobile=a.filter(x=>gameDatabase[x[0]].platforms.some(p=>p==='android'||p==='ios')),first=[...mobile.slice(0,2),...a.filter(x=>!mobile.slice(0,2).some(m=>m[0]===x[0]))].slice(0,5);
 const merged=[...first,...b,...a.filter(x=>!first.some(y=>y[0]===x[0]))].slice(0,10);
 gameRoleMap[role]=merged;
}
const v17PrevGameCard=gameCard;
gameCard=function(g,reason){const base=v17PrevGameCard(g,reason);if(!g.refs)return base;const role=(()=>{const s=$('#resource-role');return curriculumV2.tracks[(+s?.value||0)-1]?.name||curriculumV2.tracks[+$('#cra-role')?.value||0]?.name||''})();const context=reason?v17RoleMethods[role]:null;
return base.replace(/<a href="[^"]+" target="_blank" rel="noopener">[^<]* ↗<\/a><\/article>$/,'<div class="case-action"><b>可交付的案例作业</b><p>'+esc(g.exercise)+'</p></div><div class="case-evidence"><b>直接案例证据</b><ul>'+g.refs.map(r=>'<li><a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.source+'：'+r.title)+' ↗</a></li>').join('')+'</ul><b>关联读书方法（不是该游戏内部资料）</b><ul>'+g.methods.map(m=>'<li class="case-method">'+(m.url?'<a href="'+esc(m.url)+'" target="_blank" rel="noopener">'+esc(m.name)+' ↗</a>':esc(m.name))+'：'+esc(m.method)+'</li>').join('')+(context?(g.methods.some(m=>m.name===context[0])?'':'<li class="case-method">'+esc(context[0]+'：'+context[1])+'</li>')+'<li><a href="'+esc(context[2])+'" target="_blank" rel="noopener">'+esc(context[3])+' ↗</a>（可迁移方法）</li>':'')+'</ul><p class="career-source">基于公开资料和游戏可观察体验设计原创练习；不将推测当作游戏内部实现或真实数据。</p></div></article>')};



