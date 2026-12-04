/* V18 case evidence: book examples are distinguished from pedagogical transfer. */
const v18CaseRows=[
['王者荣耀 / Honor of Kings','android|ios','移动在线 MOBA（国内外版本有差异）','https://www.honorofkings.com/','C','第3章；第5章；第7.4节（PDF第14、215页）','对局目标、战斗区域、摇杆/技能/HUD/交流信息的组织','用原创3v3地图研究两方交火点和三条路线的到达时间，绘战斗界面五区；分别测试施放与受击体验。',[],[['战斗策划','技能逻辑与反制、施放和受击者'],['关卡策划','战略点、到达时间和交火区'],['系统策划','对局成长、匹配/排行及社交'],['数值策划','技能预算和对局平衡'],['玩法策划','团队角色与资源冲突'],['游戏UI/UX','触屏战斗HUD、技能和信息优先级'],['运营/发行','赛季、匹配与玩家沟通'],['游戏数据分析','对局指标和公平分层'],['项目管理','竞技产品GDD和协同']]],
['PUBG: BATTLEGROUNDS（绝地求生）','steam|ps5|xbox','PC/主机在线 Battle Royale（不等同 PUBG Mobile）','https://store.steampowered.com/app/578080/PUBG_BATTLEGROUNDS/','C','前言（PDF第11–14页）；第3章有限随机','安全区、随机降落/物资、强制进圈与对抗强度','建原创对局模拟：固定缩圈时刻、有限随机落点与物资，绘风险、路线和相遇时间；检验可复现种子。',['j_WGMSO93Do','TJQR1Sfinjk'],[['战斗策划','射击对抗、强制推进与反制'],['关卡策划','视线、掩体、路径和安全区'],['数值策划','限定随机与资源分布'],['系统策划','对局流程及资源反馈'],['玩法策划','重复游玩的约束与变化'],['服务端开发','在线会话、状态和缩圈同步'],['QA测试','极端安全区、出生与断线'],['运营/发行','公开历史上线复盘']]],
['Dota 2','steam','PC在线 MOBA','https://store.steampowered.com/app/570/Dota_2/','C','第3–5章（PDF第60–64、159页）','英雄技能、资源争夺、阵营视觉与地图识别','分析两阵营地形/标志、视野、资源点与英雄策略，绘原创地图的到达时间及技能反制矩阵。',[],[['系统策划','技能、对局资源与长线系统边界'],['数值策划','对局能力与策略平衡'],['战斗策划','施放/受击者与技能组合'],['关卡策划','分路、资源与战略点'],['场景原画','阵营视觉、环境标志与空间层级'],['游戏UI/UX','视野及状态信息优先级'],['玩法策划','团队冲突与策略空间']]],
['League of Legends（英雄联盟）','pc','PC独立客户端 / 在线 MOBA（不等同手游）','https://www.leagueoflegends.com/','C','第2–4章（PDF第21、35、64页）；第6章系统','竞技英雄、技能策略与持续平衡','以公开英雄技能说明建立角色职责/施放者/受击者/反制/成本表；用自制模拟数据说明分层调整，展示美术剪影与制作交接。',['ii_Q4OCoHvU','iqk0I8tO5AI','dhJXtPPfKbg','VwFnQVnO8pE'],[['系统策划','英雄、匹配和排行的系统依赖'],['数值策划','分技能层的平衡及动态策略'],['战斗策划','英雄技能逻辑和反制'],['角色原画','角色语汇、剪影与世界观'],['3D角色','英雄生产框架及材质/比例'],['动画','技能动作和角色差异'],['特效','阵营、预警和技能信息'],['游戏数据分析','英雄指标分层'],['服务端开发','在线会话与服务能力'],['项目管理','英雄内容生产流程']]],
['Hearthstone（炉石传说）','android|ios|pc','移动与PC客户端在线卡牌','https://hearthstone.blizzard.com/','C','第2–3章（PDF第32、40、66、69、74页）','卡牌资源、有限随机、规则组合及玩家信息','用原创卡组建立费用、效果、目标、触发和概率字段，比较信息表达、UI反馈及构筑策略。',['pyjDMPTgxxk','axkPXCNjOh8'],[['系统策划','卡牌规则和构筑循环'],['数值策划','费用、效果及随机分布'],['玩法策划','纸面规则与策略选择'],['游戏UI/UX','手牌、状态和交互反馈'],['游戏数据分析','卡牌使用与胜率分层'],['QA测试','结算、触发顺序及异常']]],
['Counter-Strike 2（反恐精英2；CS:GO旧版案例）','steam','PC在线 PVP FPS；书中讨论历史版本CS:GO','https://store.steampowered.com/app/730/CounterStrike_2/','F','FPS关卡设计（PDF第31–38、56、61、70页）；竞技指南（PDF第22、67、87页）','攻守交火、路线、掩体、信息与公平；旧版与当前版本不同','做原创攻守图，标出生到点时间、交叉路和视线优势；换边验证，并查作弊与输入验证的公开技术分享。',['kTiP0zKF9bc','gd_QeY9uATA'],[['关卡策划','攻守路线、交火线与等时测试'],['战斗策划','武器距离和反制窗口'],['数值策划','资源买枪与对局风险'],['地编','掩体视野、实际碰撞和路径'],['服务端开发','在线公平及输入验证'],['QA测试','地图边界、同步和异常输入'],['游戏数据分析','可解释公平和异常分层']]],
['Portal 2（传送门2）','steam|xbox','PC/主机单机及合作（Xbox兼容版本）','https://store.steampowered.com/app/620/Portal_2/','L','Salmond Ch.6（PDF第122页）；体验引擎第1、5、9章案例','可学习机制、谜题教学与玩家认知','画门、按钮、条件和知识门槛矩阵；以三间原创房间从教学到独立应用，观察是否需要额外文本。',['BYFvwbby2YM'],[['关卡策划','空间谜题、教学和节拍'],['玩法策划','机制组合及挑战—方案'],['任务策划','门锁、状态和线索'],['技术策划','可维护触发和谜题条件'],['客户端开发','交互与碰撞逻辑'],['QA测试','可达性与异常复位']]],
['Halo: Reach（光环：致远星）','steam|xbox','PC/主机单机战役与多人（MCC包含版本）','https://store.steampowered.com/app/976730/Halo_The_Master_Chief_Collection/','L','Salmond Ch.3、8、9 的 Halo 系列案例（PDF第53、149–150页）；FPS系列分析','战斗空间、NPC行为与网络对战；具体版本以原讲座为准','以原创对战和战役样例对比空间路线、攻击行为和联机时延，记录状态差异。',['h47zZrqjgLc','tnzcuJOT1ek'],[['关卡策划','战役遭遇和多人地图差异'],['战斗策划','枪械反馈、敌人行为和空间风险'],['客户端开发','同步与输入表现'],['服务端开发','联网状态及延迟'],['引擎/工具开发','LOD与内容性能'],['QA测试','战役/多人状态和网络测试']]],
['Uncharted 4: A Thief’s End（神秘海域4）','steam|ps5','PC/主机单机（Legacy of Thieves Collection）','https://store.steampowered.com/app/1659420/UNCHARTED_Legacy_of_Thieves_Collection/','L','Salmond Ch.2、3、5（PDF第35–37、88、92页）；236个技巧第1、3、5章系列案例','动作与探索路径、战斗AI、电影化空间和环境生产','分析一段探索和战斗的操作节拍、相机及可见路标；对照脚本敌人与系统行为，用原创灰盒验证。',['G8W7EQKBgcg','bEIX-EQNZuQ','UNxOxiR5T_M','7S-_vuoKgR4'],[['关卡策划','探索、遭遇和空间节奏'],['战斗策划','脚本/系统AI及反制'],['场景原画','影视化场景与环境叙事'],['3D场景/道具','环境材质、分件与生产'],['动画','物理动作与过渡'],['技术美术','环境生产和技术协作'],['CG/过场动画','空间演出与镜头'],['游戏音频','行动和叙事节奏']]],
['Dark Souls（黑暗之魂；Remastered作为可体验版本）','steam|ps5|xbox','PC/主机单机（含联网功能与兼容版本）','https://store.steampowered.com/app/570940/DARK_SOULS_REMASTERED/','T','第1.15–1.16节（转身、受伤反应）；第2–3章','原地旋转、窄空间、受伤/无敌、反馈和挑战学习','录制两种转身及闪避，记录窄道、受击、相机、攻击机会与失败恢复；在原创练习场重做规则而非IP。',['vid5yZRKzs0'],[['战斗策划','转身、攻击时序和反制'],['关卡策划','空间风险、路径与学习'],['动画','原地转动、受击及动作窗口'],['客户端开发','输入、碰撞、状态及相机'],['玩法策划','失败学习、选择代价和策略'],['QA测试','窄道、无敌与重置边界']]],
['Hogwarts Legacy（霍格沃茨之遗）','steam|ps5|xbox','PC/主机单机','https://store.steampowered.com/app/990080/Hogwarts_Legacy/','R','第1章情绪版（原书第5页）；剪影第40页；服饰人文第153页','骑士剪影、服饰调研及角色造型方案迭代','基于现实服饰与身份研究制作原创骑士剪影、3套服装和活动空间图，输出角色三视与资产交接。',[],[['角色原画','图形趋势、情绪版与服饰结构'],['3D角色','厚度、分件和真实材料'],['绑定','服饰与装备的运动范围'],['动画','体块和角色动作可读性'],['场景原画','人文风格与色材一致性']]],
['Diablo IV（暗黑破坏神4）','steam|ps5|xbox','PC/主机在线 ARPG（非离线单机）','https://store.steampowered.com/app/2344520/Diablo_IV/','R','图形趋势及服饰迭代（PDF第32、139、160、174–175页）','暗黑角色风格、装备功能、文化细节及材质对比','分析职业共性与差异，画原创角色套装轮廓、部件、磨损和材质方案；另做自制能力与装备预算。',[],[['角色原画','服装、职业和图形语言'],['3D角色','装备分件和材质实现'],['绑定','复杂装备活动空间'],['特效','技能风格与战斗信息'],['场景原画','暗黑氛围与主题一致性'],['数值策划','养成及战斗能力模型（教研迁移）'],['系统策划','养成/装备系统（教研迁移）']]],
['RiME（霜华）','steam|ps5|xbox','PC/主机单机（兼容版本）','https://store.steampowered.com/app/493200/RiME/','A','PDF第132页 RiME 树庙与遗迹案例','环境构图、色彩、探索发现与遗迹叙事','制作原创遗迹室外到室内色键与灰盒，比较前中后景、地标、环境叙事和第一次进入路径。',[],[['场景原画','遗迹色彩、构图和情绪'],['地编','地标、路径、空间揭示'],['灯光','空间明暗与氛围变化'],['3D场景/道具','遗迹模块及故事物件'],['关卡策划','探索、谜题和玩家阅读'],['CG/过场动画','空间叙事与机位']]],
['Deus Ex（杀出重围，2000）','steam','PC单机经典案例','https://store.steampowered.com/app/6910/Deus_Ex_Game_of_the_Year_Edition/','F','FPS关卡设计PDF第24页设计师访谈','同任务多路线、技能和互动选择（访谈以原作为例）','设计原创设施入口，提供潜入、对抗与资源开锁三种方案；检验条件、交火与任务推进。',['tffX3VljTtI'],[['关卡策划','多路线空间及任务策略'],['任务策划','同目标多个可行条件'],['系统策划','角色能力与规则依赖'],['玩法策划','多解与代价'],['剧情/文案策划','选择后果与环境叙事'],['技术策划','可组合触发和数据条件']]],
['StarCraft II（星际争霸II；系列作为原书分析）','pc','PC独立客户端 / 战役、在线RTS','https://starcraft2.blizzard.com/','E','体验引擎第3、5、6、7章星际争霸系列；竞技指南第3章；UI之道第6章（星际争霸II）','即时战略的操作技能、资源、策略交互、信息和对局平衡','画原创RTS资源—单位—策略矩阵；分析即时操作和隐蔽信息，制作双方同资源不同路径模拟。',[],[['系统策划','资源、科技与核心循环'],['数值策划','多单位战斗和长期策略平衡'],['玩法策划','即时策略与信息博弈'],['游戏UI/UX','基地与单位信息层级'],['战斗策划','单位反制和行动边界'],['游戏数据分析','策略与技能层分群']]],
['Call of Duty（使命召唤系列：旧版地图与近年作品分开研究）','steam|ps5|xbox','PC/主机单人战役与在线对战（因版本而异）','https://www.callofduty.com/','F','FPS关卡设计PDF第32–38、66–100页；Salmond Ch.3、9','经典地图入口、交叉路、视线、战场与复活点；版本差异需注明','绘一张原创厂区战场交叉路和安全区，测试掩体高度、武器优势、进点时差和重生；用录像与缺陷表验证。',['8d0wzyiikXM','E2pYKwdo2Ww'],[['关卡策划','交火布局、出生、掩体与换边'],['战斗策划','武器、节奏与反馈'],['地编','高低掩体、路径及碰撞'],['QA测试','自动化及性能/公平'],['客户端开发','状态、输入和碰撞'],['服务端开发','在线会话与对战同步'],['项目管理','跨团队地图、测试和发布']]]
];
const v18BookCaseExisting=[
 ['Overwatch','C','第3–4章（PDF第84–87、95–102页）','核心战斗、角色技能与玩家对抗；配合原有动画和网络讲座。'],
 ['Elden Ring','R','PDF第110、164页','角色材质的高雅装饰/破败肢体反差用来传达叙事与情绪，而非复刻怪物。'],
 ['Elden Ring','D','第7.3节','同一挑战可由多种方案解决，一种方案也可解决多个挑战。'],
 ['The Last of Us','L','Ch.3、4、5（PDF第50、77–80、89–90页）','场景强度、玩家目的、环境阅读和白盒；原书引用不同作品版本。'],
 ['Horizon Zero Dawn','L','Ch.1、4–6（PDF第23、70、83、120页）','预制作、世界空间、参考与关卡模型。'],
 ['Hitman 3','L','Ch.8（PDF第149–153页，书中为Hitman 2）','系列非线性空间及角色行为案例；具体版本与机制差异要标明。'],
 ['God of War','T','第1章（原书以旧系列、中世纪作品等案例）','动作与转身、受击及镜头规则的历史案例；与2018/诸神黄昏的GDC讲座区分。'],
 ['God of War Ragnarök','P','PDF第197页','攻击命中手柄振动、听觉和操作反馈的观察案例。'],
 ['Clash Royale','C','第3章与第6章竞技系统（关联方法）','将卡牌有限随机、费用、对抗资源和匹配作为教研迁移，并非声称原书详细拆解该版本。'],
 ['Monument Valley','L','Ch.2–4（关联方法）','用空间阅读、玩家动机和谜题门槛进行教学迁移，不声称原书分析此游戏。'],
 ['和平精英','F','第2、4–5章（关联方法）','应用FPS掩体、战线与到达时间方法；国内手游与历史FPS地图不等同。'],
 ['Sky: Children','G','第2章（关联方法）','色彩、构图、灯光和玩家路径分析作为可迁移方法。'],
 ['RimWorld','E','第1、5–8、11章（关联方法）','作者的体验引擎方法用于观察涌现、选择与反馈；不将该游戏说成书内作品。'],
 ['Slay the Spire','D','第7、8章（关联方法）','挑战—方案、多局结构、战斗节奏与策略平衡。'],
 ['Balatro','C','第3.3节（关联方法）','采用有限随机和可见风险进行原创模拟。'],
 ['War Dragons','U','第2、8、10、14章（关联方法）','把公开UX改版案例与功能需求、视觉系统和版本走查结合。'],
 ['Rain World','T','第1–2章（关联方法）','用转身、受击及敌人行为方法观察程序化动作。'],
 ['Cyberpunk 2077','N','PDF第28–48、54–68页（关联方法）','在现有任务/过场GDC与GMTK案例中迁移叙事目标、选择和资源控制。'],
 ['The Witcher 3','N','PDF第64–104页（关联方法）','NPC动机、分支条件与叙事制作资源方法；不声称原书有此游戏案例。'],
 ['Journey','A','色光及环境案例（关联方法）','将原书空间视角和氛围设计应用于已有沙地渲染讲座。'],
 ['ABZÛ','G','第2、5章（关联方法）','构图/色彩/灯光、水体和渲染方法。'],
 ['Returnal','C','第4章施放与受击体验（关联方法）','把粒子预警与真实判定、双方视觉反馈联系。'],
 ['Marvel','G','第4、6章（关联方法）','开放世界资产流程、性能优化与工程验收方法，结合既有公开复盘。'],
 ['Brawl Stars','C','第3、6章（关联方法）','竞技回合、有限随机与公开经济改版结合。'],
 ['Clash of Clans','D','第9–11章（关联方法）','按行为产耗和长期系统模型分析通行证与赛季。'],
 ['Hollow Knight','L','Ch.4–6（关联方法）','空间导航、地标与回环验证并与GMTK公开分析结合。']
];
const v18BookEvidence=(key,loc,note)=>({key,name:v18Books[key].title,loc,note,kind:loc.includes('关联方法')?'迁移方法':'原书明确案例'});
for(const [title,platform,type,url,book,loc,focus,exercise,vids,roles] of v18CaseRows){
 const refs=[...vids.map(v17Lookup).filter(Boolean),{title:'官方产品资料（平台、版本及内容）',url,source:'官方产品页'}];
 const id=gameDatabase.length,g={id,title,platforms:platform.split('|'),type,url:refs[0].url,source:refs[0].source+'：'+refs[0].title,focus,exercise,refs,methods:[v17Book(v18Books[book].title,v18Books[book].focus)],bookEvidence:[v18BookEvidence(book,loc,focus)]};
 gameDatabase.push(g);
 for(const [role,reason] of roles){if(v17CaseRoleMap[role]&&!v17CaseRoleMap[role].some(x=>x[0]===id))v17CaseRoleMap[role].push([id,reason]);}
}
for(const [alias,key,loc,note] of v18BookCaseExisting){let matches=gameDatabase.filter(g=>g.title.includes(alias));if(!matches.length)continue;for(const g of matches){g.bookEvidence??=[];if(!g.bookEvidence.some(e=>e.key===key&&e.loc===loc))g.bookEvidence.push(v18BookEvidence(key,loc,note))}}
/* Keep CRA as a manageable 2–10 recommendations while its full library holds all cases. */
for(const role of Object.keys(v17CaseRoleMap)){const library=v17CaseRoleMap[role],recent=library.filter(x=>x[0]>=50),earlier=gameRoleMap[role]||[];const choose=[...recent.slice(0,3),...earlier,...recent.slice(3)];const distinct=[...new Map(choose.map(x=>[x[0],x])).values()];const mobiles=distinct.filter(x=>gameDatabase[x[0]].platforms.some(p=>p==='android'||p==='ios'));let first=distinct.slice(0,10);if(mobiles.length&& !first.some(x=>gameDatabase[x[0]].platforms.some(p=>p==='android'||p==='ios'))){first[first.length-1]=mobiles[0]}gameRoleMap[role]=first}
platformLabels.pc='PC · 独立客户端';
const v18GameCardPrevious=gameCard;
gameCard=function(g,reason){const base=v18GameCardPrevious(g,reason);if(!g.bookEvidence?.length)return base;return base.replace('</article>','<div class="v18-game-book"><b>书籍案例与阅读定位</b><ul>'+g.bookEvidence.map(e=>'<li><span class="tag muted-tag">'+esc(e.kind)+'</span> <strong>'+esc(e.name)+'</strong><p>'+esc(e.loc)+' · '+esc(e.note)+'</p></li>').join('')+'</ul><p class="career-source">原书案例与可迁移方法已分别标注；历史截图/内容不等于当前版本，方法以可观察体验和公开来源验证。</p></div></article>')};
