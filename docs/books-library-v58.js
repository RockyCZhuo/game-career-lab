/* New book records: bibliographic metadata, independent teaching summaries, no uploaded originals. */
const v58Books={
 MECH:{title:'《游戏机制：高级游戏设计技术》',author:'Ernest Adams、Joris Dormans（石曦 译）',isbn:'978-7-115-34049-8',level:'进阶',roles:'系统策划|数值策划|战斗与玩法策划|关卡策划|任务策划|技术策划|游戏UI/UX|QA测试|游戏数据分析|项目管理',loc:'第1章 机制与聚焦原型；第2–3章 突现/渐进、复杂系统；第4–6章 内部经济、Machinations与反馈；第7–9章 设计模式、模拟平衡与经济构建；第10–11章 关卡、教学与锁钥；第12章 有意义的机制。',focus:'理解规则、状态与真实玩家行为之间的差异；区分资源流、池、来源、消耗、转换、交易和状态通路。用模型识别经济瓶颈、反馈环、延迟、渐进与突现，随后回到可玩原型验证。',practice:'先为自己的课程项目绘制资源池与通路，再以同一初始值模拟两种策略，写明模型省略了哪些真实玩家行为。关卡方向将任务状态映射为可达节点和锁钥条件，完成白盒试玩。'},
 HI:{title:'《游戏设计入门：理解玩家思维》',author:'Zack Hiwiller（扎克·海维勒，孙懿 译）',isbn:'978-7-115-54455-1',level:'入门',roles:'系统策划|数值策划|战斗与玩法策划|关卡策划|任务策划|剧情/文案策划|技术策划|游戏UI/UX|QA测试|游戏数据分析|运营/发行|项目管理',loc:'第1–4章 问题定义、迭代和实践；第5–8章 纸上原型与游戏测试；第9–12章 心流、决策、随机、目标；第13–18章 MDA、动机、规则、平衡与谜题；第19–22章 选择、策略与边际决策；第24–27章 学习、动机、注意力与记忆；第28–31章 GDD、概率、表格和模拟；第32–34章 表达与产品指标。',focus:'以玩家实际行为为依据理解选择、目标、信息负担和学习过程。掌握问题陈述、纸面原型、测试目标、证真偏差、A/B对照、GDD书面沟通与基本模拟方法；历史市场案例不作为当期市场数据。',practice:'做一页清楚的设计意图和规则说明，运行一轮纸面或软件试玩，记录实际决策、异常及原因假设；用一项调整后的对照原型复测，并展示前后证据。'}
};
for(let [key,b] of Object.entries(v58Books)){
 v18Books[key]=b;let item={...b,id:'book-v58-'+key,roles:b.roles.split('|'),source:'用户书目 · 已研读｜ISBN '+b.isbn,key,url:''};
 if(!studyBooks.some(x=>x.id===item.id||x.title===b.title))studyBooks.push(item);
 for(let role of item.roles){let priority=v18BookPriority[role]??=[];if(!priority.includes(key))priority.splice(Math.min(priority.length,2),0,key)}
}
// Games cited by name in the original texts; keep the same canonical record when it already exists.
const v58BookGames=[
 [517,'MECH','第2章 2.3.3；第3–4章','《文明》是突现与内部经济的案例。观察独立规则怎样组合成发展阶段、资源约束与多种策略。',['系统策划','数值策划','战斗与玩法策划']],
 [752,'MECH','第2章 2.3.3；第9章','系列层面阅读：观察功能解锁、经济构件及进度的互动，具体作品版本以实际体验为准。',['系统策划','数值策划']],
 [589,'MECH','第2章 2.4.3；第11章 11.1','系列中的钥匙与能力可以改变可达路径；拆解一个地点、条件、获得与返回关系，不把所有后续系列作品视为书中案例。',['关卡策划','任务策划','战斗与玩法策划']],
 [608,'MECH','第3章 3.1；第5章 5.4；第6章','经典《吃豆人》机制模型：分别观察豆子资源、得分、结束条件及状态变化；画资源和状态通路后回到原作比较。',['系统策划','数值策划','战斗与玩法策划','关卡策划']],
 [2270,'MECH','第8章 8.2','《地产大亨》/Monopoly 的模拟分析：比较游戏中的运气、收入与资源流；不要把不同地区或改编版本的规则当作相同。',['系统策划','数值策划','游戏数据分析']],
 [2270,'HI','第13章、17章（PDF第206–212页）','原书讨论规则与反馈循环：观察优势如何积累及规则如何改变玩家决策，记录真实规则而非仅讨论输赢。',['系统策划','数值策划','战斗与玩法策划']],
 [834,'MECH','第1章 1.4.5','《孢子》原型案例说明原型聚焦点。先选问题，再选择原型媒介与表现精度。',['系统策划','战斗与玩法策划','项目管理']],
 [447,'HI','第12章 12.1.1','《模拟城市》案例：玩家如何发现和形成目标，观察信息与自设目标，不直接套到每一代作品。',['系统策划','关卡策划','游戏UI/UX']],
 [53,'HI','第9章（PDF第114页）、第12章（PDF第150页）','兴趣曲线及目标案例。记录一段游玩中事件与参与感变化，不把作者个人体验当作全部玩家规律。',['系统策划','战斗与玩法策划','游戏UI/UX','游戏数据分析']],
 [681,'HI','第1章（PDF第31页）、第24及27章（PDF第309、341页）','系列引用涉及操作学习和注意力。对照作品中的引导与信息出现方式，不推断未公开的内部研发流程。',['关卡策划','游戏UI/UX','技术策划']],
 [677,'MECH','第9章 9.1','《星际争霸》作为经济构建类的例子；将资源输入、消耗和阶段结构画成模型，再用可观察玩法核对。',['系统策划','数值策划']],
 [227,'MECH','第6章、第7章','Risk 机制结构用于说明反馈与设计模式；练习时使用课程虚构的资源图和规则对照。',['系统策划','数值策划']],
];
const v58NewGames=[
 {title:'Caesar III（凯撒大帝III）',platforms:['steam','pc'],type:'单机 · 城市建设/经营模拟',url:'https://store.steampowered.com/app/517790/Caesar_3/',key:'MECH',loc:'第9章 9.2.1–9.2.2',note:'原书分析住宅、农场、作坊、市场等经济构件；用资源流图拆出每个构件的输入、转换、存量及产出。',roles:['系统策划','数值策划','游戏数据分析']},
 {title:'Mario Kart 64（马里奥赛车64）',platforms:['nintendo','historical'],type:'赛车 · 历史主机',url:'https://www.nintendo.com/us/store/products/nintendo-64-nintendo-classics-switch/',key:'HI',loc:'第17章（PDF第208–212页）',note:'原书明确讨论赛车玩法中的负反馈和差距调节。观察游戏内规则如何影响不同位置玩家的体验，回到实际版本核验。',roles:['系统策划','数值策划','战斗与玩法策划']},
 {title:'Minesweeper（扫雷）',platforms:['pc','historical'],type:'单机 · 逻辑谜题',url:'https://apps.microsoft.com/collections/curated/microsoft-casual-pc-games?gl=GB&hl=en-GB',key:'HI',loc:'第12章 12.1.2',note:'原书用扫雷讨论玩家怎样理解目标、从信息推断规则。观察数字提示、当前可知信息与合法选择；平台链接为微软现代版本入口，非原书指定版本。',roles:['系统策划','关卡策划','战斗与玩法策划','游戏UI/UX']}
];
for(let g of v58NewGames){let old=gameDatabase.find(x=>x.title===g.title||x.title===g.title.split('（')[0]);if(!old){let id=gameDatabase.length;old={id,title:g.title,platforms:g.platforms,type:g.type,url:g.url,source:'原书明确案例 · 官方平台入口',focus:g.note,exercise:'读原书对应章节，观察合法取得的实际游戏版本，再制作自己的小型验证样例。',refs:[{title:'官方平台／产品入口',url:g.url,source:'官方平台'}],methods:[],bookEvidence:[],v30Videos:[],v30Books:[],v30Aliases:[]};gameDatabase.push(old)}v58BookGames.push([old.id,g.key,g.loc,g.note,g.roles])}
for(let [id,key,loc,note,roles] of v58BookGames){let g=gameDatabase[id];if(!g)continue;g.bookEvidence??=[];if(!g.bookEvidence.some(e=>e.key===key&&e.loc===loc))g.bookEvidence.push({key,name:v58Books[key].title,loc,note,kind:'原书明确案例'});g.v30Roles??=[];for(let role of roles){if(!g.v30Roles.includes(role))g.v30Roles.push(role);let list=v17CaseRoleMap[role];if(list&&!list.some(r=>r[0]===id))list.push([id,note])}}
