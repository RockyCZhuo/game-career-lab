/* V9 System Designer — original curriculum adaptation from user-provided book PDFs.
 * Sellers printed page numbers are from the Chinese edition; PDF page index = printed p + 16.
 * References are paraphrases and reading locations, not reproduced copyrighted pages.
 */
const systemV9Sources=[
 {title:'《游戏设计进阶：一种系统方法》',author:'Michael Sellers',kind:'用户提供的核心PDF',reading:'第2章 p48、52、60、66、76；第4章 p124；第5章 p168；第6章 p190；第7章 p213、219、229、233、241、252；第8章 p261、273、280；第9章 p288；第10章 p312、334、340（中文版印刷页，实查选页）',use:'理解动态整体而非静态功能：部分、循环、整体；资源流、强化/平衡循环、涌现；把体验、成本收益、平衡和迭代连接到详细设计。'},
 {title:'Game Design Workshop, 5th Edition',author:'Tracy Fullerton',kind:'用户提供的补充PDF',reading:'第5章 Working with System Dynamics，书内 p134–167（PDF第167–200页，核查选页）',use:'对象、属性、行为、关系；系统可能性空间、经济、涌现、信息/控制/反馈与实际试玩调优。'},
 {title:'《游戏设计艺术》第3版',author:'Jesse Schell',kind:'用户提供的补充PDF',reading:'第8章原型与迭代、第12章机制、第13章平衡、第15章界面（PDF目录定位）',use:'以可验证的体验问题为设计起点，结合反馈、可用性、挑战、选择和经济平衡。作为补充章节索引，不冒充逐页精读。'}
];
const systemV9Modules=[
 {name:'整体体验与系统边界',software:'Figma / Excel / Draw.io / Word',book:'Sellers 第5章 p168、第6章 p190；Fullerton 第5章 p134–137',items:[
  ['从整体体验定义系统目标','系统定位与体验目标卡','Figma FigJam便签、Excel需求目标与证据列','选择一项原创营地成长功能，写玩家目标、体验承诺、系统目的、非目标，链接至少2条真实系统策划JD；以可观察行为区分体验目标与功能列表。','整体体验目标先于功能拆分。系统是运行中的相互作用，而不是菜单或功能清单；要先解释它在产品中为什么存在。','Sellers 第5章 p168；第6章 p190'],
  ['拆解产品层级与系统边界','父系统与子系统边界图','Draw.io分组、容器、跨边界箭头','将任务、营地、制作、背包、成长分别标为节点，确定本模块输入、输出、外部依赖和归属；至少画两条跨系统的数据或事件。','从整体、循环和部分间反复切换，既避免堆功能也避免脱离母系统的局部优化。','Sellers 第7章 p252；Fullerton 第5章 p134–137'],
  ['玩家需求和心智模型','玩家旅程与信息假设卡','Figma旅程、体验记录与Excel假设表','选择新手和熟练玩家两组，分别写意图、所见状态、可能预测、操作和反馈；标有证据/待验证假设，观察同伴操作而非替玩家答题。','游戏内部状态与玩家理解并不相同；设计者需要让玩家用反馈修正自己的判断。','Sellers 第4章 p124；第7章 p219'],
  ['确定最小范围和可验证成功标准','一页概念简报与验收清单','Word标题/链接、Excel需求ID和完成定义','写高层愿景、产品描述、所设计子系统的目标、3项必要功能和2项明确不做项；把体验目标转成可核查的完成率、时间或错误次数，标阈值是教学假设。','概念文档保持高层方向与其他详细文档的连接；先确定问题和验收，再分解实现。','Sellers 第6章 p190；第7章 p252']
 ]},
 {name:'循环结构与系统架构',software:'Draw.io / Excel / Figma',book:'Sellers 第2章 p52、60、76；第7章 p219、229、233、241、252',items:[
  ['玩家交互循环与核心循环','玩家-系统循环图','Draw.io有向连线/泳道、时间轴','从玩家当前意图出发画行动→游戏状态变化→可感知反馈→新判断；标输入、输出和失败重试；用一项原型行为验证闭环。','核心循环不只是奖励链，而是玩家意图和系统反馈相互改变的过程。','Sellers 第4章 p124；第7章 p219'],
  ['四种循环与不同时间尺度','多层循环和系统依赖图','Draw.io嵌套容器、Excel时间尺度表','分别画内部模型、玩家判断、玩家与游戏交互、设计者通过测试调整系统的关系；补充秒级操作、单局、日常成长三类尺度，标各自输入/输出。','玩家模型、实际系统及设计者观察属于不同层级；把它们混作一张静态流程图会掩盖重要因果关系。','Sellers 第7章 p213、219、252'],
  ['引擎型、经济型与生态型循环','三类资源循环比较图','Draw.io资源箭头/正负影响、Excel库存与转换表','基于营地的材料、耐久、设施能力建立3个小模型：同资源强化或平衡、跨资源交换强化、跨资源相互制约；标清循环目标、来源/去向与延迟。','区分资源是否在同一类型内流动、交换后是否增益或维持稳定；模型名称不等同游戏技术引擎。','Sellers 第7章 p229、233、241'],
  ['强化、平衡、延迟与涌现','因果回路与风险假设图','Draw.io因果回路正负号、Excel递推','设计设施能力↑→资源产出↑→设施升级↑的强化回路，再设计维护消耗或容量上限约束；固定步数比较两套参数，观察滚雪球、停滞与意外结果。','强化循环会放大小差异，平衡循环可以抑制偏离；简单局部交互可能产生未显式编排的整体行为。符号代表影响方向，不等同好坏。','Sellers 第2章 p60、66、76；Fullerton 第5章 p154、159']
 ]},
 {name:'对象、资源与规则状态',software:'Excel / Draw.io / Figma',book:'Sellers 第2章 p52；第8章 p261、273、280；Fullerton 第5章 p135–137',items:[
  ['对象、属性、行为与关系','系统对象字典与关系图','Excel结构化表/数据验证/唯一ID、Draw.io关系连接','建立营地设施、背包、道具、任务四类对象；每类至少3个属性、2个行为、依赖关系、所有者及默认值；标示哪些属性会随行动变化。','一个对象的静态描述不足以定义系统。需说明对象能做什么、状态如何变化，以及它与其他对象的关系。','Sellers 第8章 p261；Fullerton 第5章 p135–137'],
  ['来源、库存、消耗、转换与判定','资源流与转换契约','Draw.io资源流图、Excel货币/材料字段和单位','以材料、行动点、设施耐久为例，标资源来源、存储、消耗、兑换比例与资格判定；记录库存守恒检查、上下限、转换失败和单位。','资源流让系统可模拟；转换和判定将玩家动作与资源变化联系起来。不能只写一个获得途径列表。','Sellers 第2章 p52；第7章 p229、233'],
  ['规则决策表与状态迁移','状态机和决策表','Draw.io状态图、Excel Enum/IF/数据验证','定义未解锁、可用、执行中、可领取、已领取等适用状态；每条迁移写事件、条件、修改属性、反馈与失败规则；测试非法跳转和重复点击。','局部行为应在明确状态、条件与边界下发生；把详细设计写成可供程序实现和测试的逻辑，而非含糊描述。','Sellers 第8章 p261、280'],
  ['局部规则、复合变化及异常','异常与涌现测试矩阵','Excel条件组合/场景表、Draw.io关系图','用4个对象各自的规则模拟3条行动序列，观察组合后状态变化；测试重复领取、材料不足、满库存、离开重入四类异常，指定拒绝、反馈或回滚。','简单规则组合可能出现意外结果；应先运行系统、检查边界，再根据观察修正而非预设所有结果。','Sellers 第8章 p273；Fullerton 第5章 p154、167']
 ]},
 {name:'资源经济、成长与动态平衡',software:'Excel / Google Sheets（选用） / Draw.io',book:'Sellers 第7章 p229、233、241；第9章 p288；第10章 p312、334、340',items:[
  ['资源流量、存量和经济瓶颈','资源收支与库存模型','Excel SUMIFS / 递推 / 条件格式','为材料、行动点、耐久建立日初值、流入、流出、转换、日末值；模拟7日并逐日核对不为负，指出资源堆积、枯竭及瓶颈所在。','经济不是单纯奖励或价格表，而是资源及价值的动态交换；库存和流量必须区分。','Sellers 第7章 p233；第10章 p334'],
  ['成长阶段与成本收益关系','能力-成本曲线及进程模型','Excel绝对引用、分段函数、折线图','设计5级设施成长，列升级成本、产出能力、所需任务次数、时间及新增选择；绘成本与收益曲线，对照低频/高频玩家的到达节奏。','成本与收益需保持关联，使能力成长对玩家有可理解的价值；增长曲线必须回到体验目标。','Sellers 第10章 p312；第9章 p288'],
  ['多策略模拟：强化、平衡与延迟','双策略7日模拟和敏感性对照','Excel数据表/递推公式、图表与参数单元格','固定初始条件，比较立即消费和投资设施两条策略；分别改变收益、维护成本和产出延迟，记录每日期末资源、能力及可用行动，保留原始参数。','评价动态平衡要观察系统运行结果及玩家可能的选择空间，不要求所有策略数值相等。','Sellers 第7章 p229、233、241；第9章 p288'],
  ['识别套利、通胀、停滞与支配策略','平衡诊断与改动验收报告','Excel情景分析/条件格式、资源转换矩阵','构造A→B→A兑换及极端产消情景，检查无限资源或无代价优势；提出一处成本、冷却或上限调整，复测正常路径、极端情况和新手可达性。','过强强化会累积无意义资源，过强制约会使玩家缺少选择；防套利不能以消灭所有有效选择为代价。','Sellers 第7章 p241；第9章 p288；第10章 p334']
 ]},
 {name:'玩家交互、心智模型与功能原型',software:'Figma / Axure（选用） / OBS',book:'Sellers 第4章 p124；第7章 p219；Fullerton 第5章 p156–161',items:[
  ['从规则映射玩家任务与信息架构','系统信息架构和用户流程','Figma Frame/Auto Layout、Draw.io泳道','将营地操作目标映射为入口、查看材料、选择设施、确认、结果和返回；标系统数据、玩家看到的数据、可操作条件和错误提示。','界面不只是显示全部属性；设计需提供足够信息支持玩家行动和预测结果。','Sellers 第4章 p124；Fullerton 第5章关于信息与控制'],
  ['核心操作、反馈和认知负荷','可点击低保真原型','Figma Prototype On Click/Overlay/Back、Axure交互（选用）','制作查看、兑换、升级三段交互，标明价格、库存、预期收益、消耗与结果；比较一次直接呈现和逐步披露，保留主流程及返回。','玩家通过可感知反馈学习系统；界面反馈与系统内部状态改变要一致。','Sellers 第7章 p219；Fullerton 第5章 p159'],
  ['状态组件、异常反馈及非强迫选择','多状态原型与异常说明','Figma Variants/Component Properties、条件跳转','给可升级、材料不足、库存满、不可用、操作中和成功建立组件状态；允许取消、查看原因及安全返回，重复点击不误导；列2种真实可选策略。','有意义的选择要求信息充足，操作可行，反馈可理解，不能只靠诱导点击或奖励强迫玩家。','Sellers 第4章 p124；第9章 p288'],
  ['玩家观察与低保真迭代','匿名盲测报告及原型改版','Figma可点击原型、OBS/Excel观察表','准备无引导任务，让2名同伴完成查看材料和升级选择；记录首次点击、时间、错误、预测差异与反馈，修正一处流程并复测。','实际玩家的理解是系统设计的观察对象。通过试玩判断原先关于心智模型的假设是否成立。','Fullerton 第5章 p167；Sellers 第10章 p340']
 ]},
 {name:'配置数据、事件接口与研发落地',software:'Excel / CSV / UE5.9 Blueprint / DataTable',book:'Sellers 第8章 p261、280（字段与详细设计）；实现方法为岗位教学转化',items:[
  ['配置Schema和系统接口定义','数据字段与接口规格表','Excel结构化表、数据验证、CSV导出','规定物品ID、设施ID、资源类型、升级成本、产出/维护、状态、默认值、单位、范围、引用关系；制作3条合法和2条错误记录，标服务端/客户端职责。','书籍的对象、属性、值、行为逐项定义对接实际开发：把资源和规则拆成能验证、可迭代的配置契约。','Sellers 第8章 p261、280'],
  ['从表格到UE数据驱动样例','可调DataTable配置工程','UE User Defined Struct、DataTable Import/Reimport、Get Data Table Row','以准备好的UE5.9课堂工程导入3种资源/设施数据，查表展示不同成长值；缺行、错误值使用明确的拒绝和提示，记录导入日志。','教研转化：表格承接详细设计，使策划可以调参验证，避免把规则与常量硬编码到每个蓝图。','Sellers 第8章 p280；UE 5.9 Data Driven Gameplay Elements（官方章节）'],
  ['事件链、事务及状态一致性','运行中的最小功能模块','Blueprint Event Dispatcher / Branch / Function / SaveGame','实现领取任务材料→检查条件→扣除成本→升级设施→更新UI事件；校验资源非负、失败不扣费、重复领取不多发、保存与恢复，画调用顺序。','将行为规则与状态变化一致地实现成运行系统，确保玩家反馈对应真实结果。课堂采用本地单机模拟，不将蓝图样例当生产交易服务。','Sellers 第8章 p261、280；Fullerton 第5章 p136–137'],
  ['配置热调、版本和研发交接','调参验证和复现说明','UE DataTable Reimport/Blueprint Debugger、Git diff/日志','改变两项配置（产出和成本），实际运行对照资源与状态；非法配置被识别；记录版本、改表步骤、运行结果及恢复旧配置的方法。','设计者应在观察结果后反向调整具体部分与循环结构；实现要保持可追踪、可复现。','Sellers 第7章 p252、第8章 p280']
 ]},
 {name:'观察数据、测试与系统迭代',software:'Excel / SQL / UE / OBS',book:'Sellers 第9章 p288；第10章 p340；Fullerton 第5章 p167',items:[
  ['将系统目标转成测试指标与假设','指标字典和测试方案','Excel指标字典、事件表、测试矩阵','定义首次升级成功率、时间、两种策略使用、资源结余、重复领取失败等指标；写分母、窗口、目标、护栏和假设，不以单一留存数据判断全部体验。','平衡评价既关注系统资源和生效过程，也关注整体玩家体验。用数据帮助验证问题，而不是替代设计判断。','Sellers 第9章 p288；第10章 p340'],
  ['事件与模拟日志：路径和分群','埋点事件和漏斗报告','Excel透视表/COUNTIFS或SQL COUNT DISTINCT、GROUP BY','使用教师自建模拟用户事件，记录匿名ID、任务领取、兑换、升级成功/失败、版本；计算3步漏斗并按玩家策略分群，校验去重、分母、缺值。','分析用户真实行为须以明确问题和数据口径为基础；教学数据需明确为模拟，不冒充真实上线数据。','Sellers 第10章 p340；Fullerton 第5章 p167'],
  ['状态回归、极端参数及可玩性测试','边界用例与试玩记录','UE PIE/Blueprint Debugger、OBS/Excel测试用例','以两条策略、低资源、满库存、重复触发、保存重入测试原型；记录操作者、版本、步骤、预期、实际、资源时序和事件；引入同伴盲测观察。','先让系统运行，检查规则是否完整、玩家是否能找到有意义的选择，再调查失败原因。','Fullerton 第5章 p167；Sellers 第9章 p288'],
  ['聚焦一个参数或规则进行复测','迭代前后与取舍报告','Excel对照图、UE配置调整/回归、Figma版本对比','从证据识别一个局部问题，选择一种干预，固定其他变量，复测两条策略和正常/异常结果；报告改动引起的整体体验及成本变化、未验证局限和回滚。','通过设计者循环在整体、循环与部分之间回看目标，防止只优化一个指标而破坏其他系统。','Sellers 第7章 p252；第10章 p340']
 ]},
 {name:'系统详细设计文档与评审交付',software:'Word / Excel / Draw.io / Figma / UE / Git',book:'Sellers 第6章 p190；第7章 p252；第8章 p280；Fullerton 第5章 p167',items:[
  ['分层系统设计文档与可执行规格','完整系统设计GDD及附件索引','Word标题/目录/超链接、Excel结构化表、Draw.io','整理一页系统目标、整体架构和多层循环、对象属性、规则状态、资源模型、UI流程、配置契约、异常与验收；主文档链接各附件和版本。','高层文档表达愿景与系统目标，详细文档精确说明行为和字段；模型能持续测试，避免写完即过期。','Sellers 第6章 p190、第8章 p280'],
  ['跨专业评审与接口交接','需求评审、责任与风险记录','Word批注/修订、Excel需求ID/RACI/验收','模拟程序、美术/UI、QA三方审查；明确资源归属、状态/事件接口、UI资产、错误提示、测试项、开放风险及已决策取舍。','系统策划要用文档、配置与验收将设计意图转成多团队可协作的计划；书籍方法服务实际岗位职责，不替代JD。','Sellers 第8章 p280；腾讯/莉莉丝系统策划招聘证据'],
  ['可玩演示：两个循环及异常恢复','系统原型Demo和回归结果','UE Package Project/PIE、OBS、Git/README','从任务奖励到兑换、设施升级和新一轮任务演示两个交互循环、资源调参；展示材料不足/重复领取与恢复；保留工程版本和运行说明。','系统应作为运行中的整体接受检验。展示状态和资源的真实过程比静态截图更能证明设计。','Sellers 第2章 p48、52；Fullerton 第5章 p167'],
  ['系统设计作品集、答辩和迭代复盘','岗位作品集案例页及下一步计划','Figma/PPT、Excel指标图、Word面试问题','用3分钟说明体验目标、三种循环的设计选择、模型/规则、平衡结果、配置演示、测试及个人贡献；列一个失败案例和下一步可验证计划，对照应届JD。','从整体、循环到部分及反向验证形成完整证据链。课程强调设计推理与团队交接，不仅展示功能成品。','Sellers 第7章 p252、第10章 p340；Fullerton 第5章 p167']
 ]}
];
const systemV9Track=curriculumV2.tracks.find(t=>t.name==='系统策划');
if(!systemV9Track)throw Error('系统策划岗位缺失');
systemV9Track.tools='Excel / Draw.io / Figma 或 Axure / Word / UE 5.9 Blueprint、DataTable / Git / SQL（进阶）';
systemV9Track.deliverable='一份系统设计GDD、整体/多层循环图、对象属性与状态决策表、资源经济及双策略模拟、可玩或可核验原型、配置接口与两轮测试迭代证据';
systemV9Track.reading='核心：《游戏设计进阶：一种系统方法》Michael Sellers（用户PDF第2、4、5–10章）；补充：Game Design Workshop 第5章；《游戏设计艺术》第3版相关章节。招聘JD为优先。';
systemV9Track.audit='基于真实JD与Sellers“整体—循环—部分”方法重构32h Studio：整体体验和边界→多层循环→对象资源与状态→动态平衡→玩家交互→配置和研发实现→数据/试玩迭代→详细设计文档与评审；用一项原创营地系统贯穿，保持原有24h公共、8h专业基础、16h实战。';
systemV9Track.modules=systemV9Modules.map(m=>({name:m.name,software:m.software,items:m.items.map(([theme,output])=>({theme,output}))}));
for(let m of systemV9Modules)lessonV8Profiles['系统策划|'+m.name]=m.items.map(([theme,output,feature,work])=>({feature,work}));
systemV9Track.project={brief:'原创「远征营地」任务奖励—资源兑换—设施成长系统',scope:'一个小型可玩或可交互原型；两个相互作用的循环、至少3类资源、3种以上明确状态、2条可比较策略、5级或5阶段成长、两次测试；用Excel与预制基础工程完成，不制作完整商业游戏。',acceptance:'系统目标和GDD一致；资源收支可复算，两种策略/边界可核验；任务奖励与兑换升级可走通，失败不扣费、重复不多发，配有配置调参、完整状态和两轮验证证据。'};
capstoneV8['系统策划'].core=[
 {feature:'Draw.io因果/资源循环图、Excel对象字典',work:'定义任务提供材料、资源兑换和设施成长的两个相互作用循环；标来源、存储、转换、消耗、状态及依赖，明确心智模型和体验目标。'},
 {feature:'Excel5级成本收益与7日双策略模型、Figma低保真',work:'制作5级成长、3类资源和消费/投资两条策略；加一个平衡机制、延迟与套利测试；将资源和规则映射到界面。'},
 {feature:'UE 5.9 Blueprint / DataTable / Figma交互',work:'使用配置驱动最小可玩样例，串通任务奖励、兑换升级、UI反馈、状态保存及失败/重复校验；保留参数可编辑证据。'},
 {feature:'Word GDD / Git版本记录 / OBS / Excel测试',work:'整合系统关系图、配置、原型及两轮测试；记录改动前后、边界、两条策略及工期取舍。'}
];
v8ProjectTest['系统策划']='Excel和UE/Figma原型：两循环/三资源/五阶段，7日双策略模拟；正常、资源不足、满库存、重复领取、保存重入；配置调参与试玩前后对照';
const systemV9BookPanel=()=>'<section class="block v8-course-research"><h3>系统策划专项：用户PDF的教学转化</h3><p>不是另列理论书单，而是用真实JD要求（原型、复杂流程/状态、配置、边界、上线指标及协作）确定交付，再以教材的系统性方法组织学习和贯穿项目。页码为所提供版本的书内页码；仅公开方法摘要及原创练习，不上传书籍扫描件。</p><div class="v8-research-grid">'+systemV9Sources.map(b=>'<article class="v8-source-card"><div class="eyebrow">'+esc(b.kind)+'</div><h4>'+esc(b.title)+'</h4><p>'+esc(b.author)+'</p><p><b>阅读定位：</b>'+esc(b.reading)+'</p><p><b>课程吸收：</b>'+esc(b.use)+'</p></article>').join('')+'</div><div class="course-reading"><b>真实招聘证据优先：</b> 腾讯和平营地产品策划强调流程、状态、原型和边界；莉莉丝Warline前期系统策划关注引导、任务链、配置、实验和留存；网易校招游戏设计关注机制及原型到生产。<a href="#jd">查看原始证据 ↗</a></div><p><b>贯穿案例：</b>'+esc(systemV9Track.project.brief)+'；用纸面/Excel模型到配置驱动原型逐步检验，不照搬商业游戏。<br><b>目录：</b>'+systemV9Track.modules.map(m=>esc(m.name)).join(' → ')+'</p></section>';
const v9PreviousCoursePanel=v8CourseResearchPanel;
v8CourseResearchPanel=function(t){return v9PreviousCoursePanel(t)+(t.name==='系统策划'?systemV9BookPanel():'')};
const v9PreviousPlan=v8Plan;
v8Plan=function(it,m,t,stage){let p=v9PreviousPlan(it,m,t,stage);if(t?.name==='系统策划'&&stage==='岗位专项'){let mod=systemV9Modules.find(x=>x.name===m.name),row=mod?.items[m.items.indexOf(it)];if(row){p.intro=row[4]+' '+p.intro;p.bookReading=row[5]}}return p};
const v9PreviousLessonHtml=v8LessonHtml;
v8LessonHtml=function(it,m,t,stage){let h=v9PreviousLessonHtml(it,m,t,stage);if(t?.name==='系统策划'&&stage==='岗位专项'){let mod=systemV9Modules.find(x=>x.name===m.name),row=mod?.items[m.items.indexOf(it)];if(row)h+='<div class="course-reading"><b>本课PDF阅读定位：</b> '+esc(row[5])+'<p class="career-source">对应原书观点的教研应用；课时任务和例子为本站原创。</p></div>'}return h};


const systemV9StudyLinks={
'整体体验与系统边界':['iIOIT3dCy5w','b2l2ZxNhCSg'],
'循环结构与系统架构':['9gf2MT-IOsg','VdqhHKjepiE'],
'对象、资源与规则状态':['pvOqTunOQB8','qX5-2D8SP5A'],
'资源经济、成长与动态平衡':['Zrf1cou_yVo','7rqfbvnO_H0','ul1MSQ8aW00'],
'玩家交互、心智模型与功能原型':['4Bv45aPMGyI','g0da1KBHZW0','-GV814cWiAw'],
'配置数据、事件接口与研发落地':['n1cd1FhVAWY','pvOqTunOQB8'],
'观察数据、测试与系统迭代':['WGRpglQ87XE','fl9V0U2SGeI','2G84mU3WPaE'],
'系统详细设计文档与评审交付':['1h4M7zDPg1Y','iIOIT3dCy5w']
};
const v9PreviousModuleLinks=v5ModuleLinks;
v5ModuleLinks=function(t,m,i){let h=v9PreviousModuleLinks(t,m,i);if(t?.name!=='系统策划')return h;let ids=systemV9StudyLinks[m.name]||[],items=ids.map(id=>learningResources.find(r=>r.url.includes('watch?v='+id))).filter(Boolean);return h+(items.length?'<div class="course-reading"><b>本模块配套官方视频</b><ul>'+items.map(x=>'<li><a target="_blank" rel="noopener" href="'+esc(x.url)+'">'+esc(x.title)+' ↗</a> · '+esc(x.focus)+'</li>').join('')+'</ul><a href="'+roleResourceHref(t.name)+'">查看系统策划全部课外视频及练习 ↗</a></div>':'')};
