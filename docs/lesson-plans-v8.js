/* Each row is a four-hour module. Each entry names the actual function, learner activity and tangible evidence; order follows original items, independent of module reordering. */
const lessonV8Profiles={};
function registerV8(scope,raw){for(const line of raw.trim().split(/\n/)){const i=line.indexOf('＝');if(i<0)continue;const name=line.slice(0,i).trim(),items=line.slice(i+1).split('¦').map(x=>{const [feature,work]=x.split('~');return{feature:feature.trim(),work:(work||'').trim()}});if(items.length!==4||items.some(x=>!x.feature||!x.work))throw Error('教案格式：'+scope+' '+name);lessonV8Profiles[scope+'|'+name]=items}}
registerV8('公共基础',`
职业定位＝JD原始职位详情、Excel字段筛选~选择2条目标岗位、1条相邻岗位JD，记录公司/渠道/时间/职级/职责/链接并解释区别¦Excel分类列、条件格式、超链接~把3条JD中的必须、优先、作品要求分别录入三张证据卡，附出处与核查日¦Excel雷达图、数据验证~将能力证据划成6项，先标出已有证据再给0–5自评；制作差距图和三项缺口¦Word标题样式、Excel排序和优先级~选择1个主要岗位与1个备选，列出未来8周技能/作品/求职行动，说明转换条件
设计基础＝Figma FigJam便签、关系连线~拆解3分钟游戏体验，标注玩家目标、行动、即时反馈和情绪峰值¦Draw.io节点连接、箭头/泳道~把一次行动→反馈→奖励→新选择画成闭环，区分主循环和长线循环¦Excel字段表、规则条件列或Figma表格~列出至少5条规则、触发条件、限制与失败处理，验证一个矛盾场景¦Figma线框、Prototype跳转~针对一个体验痛点设计两种方案，比较选择成本和可读性，做一次同伴验证
研发与生产＝Draw.io泳道、Notion数据库看板~按构思、预制作、生产、上线/维护划分工作内容与交接物，标负责人¦Notion任务清单、Excel测试条件列~定义一个最小机制、一项待证伪假设、通过条件及失败后的决策¦Draw.io依赖图、Notion任务属性~把一个垂直切片拆成核心玩法、场景、美术、声音与验证；明确不做项¦Notion日期/状态、Excel里程碑表~为2个里程碑写可验收定义、责任人、截止、阻塞依赖及演示方式
引擎与协作＝UE视口/Outliner/Details或Unity Scene/Hierarchy/Inspector~搭建地面、角色占位和光源，命名三个对象，运行查看¦UE Content Browser导入或Unity Import Settings~导入一个允许使用的网格和纹理，核对单位、材质、命名与许可¦Git status/add/commit/log/restore~提交可运行工程，制造可逆修改并恢复，保存提交SHA和恢复说明¦版本库分支、README、打包目录~模拟策划—程序—美术交接，列资产版本、依赖、操作步骤、验收与责任人
测试与数据＝Excel用例表、数据验证、观察清单~把目标转成测试任务、通过条件和记录字段，不引导测试者答案¦OBS录屏、Excel匿名ID与时间戳~完成两次盲测，记录路径、耗时、失败、原始观察并移除个人信息¦Excel COUNTIFS/SUMIFS、透视表、比例公式~用模拟事件计算次日留存及步骤转化，明确分母、窗口、样本与异常¦Excel对照图、OBS同场景录屏~比较改变前后同一任务成功率和时间，区分观察结论与推断
求职与作品集＝Excel技能列/证据链接、筛选~把3条真实JD必备要求映射至已有作品、缺失证据和补做计划¦Figma页面栅格/组件、Word标题~形成项目封面、职责、方案、过程、结果、测试、反思七段目录¦Word计时答卷或专业工具~使用明确题目和60分钟内的子任务范围提交答卷、思路及验证；注明模拟题¦OBS录制、Word STAR结构~用2分钟介绍个人作品，再答三项追问；列明可核查贡献与改进计划
`);
registerV8('策划',`
策划文档与原型＝Excel目标/规则字段、Figma页面~写1页GDD含目标玩家、核心动词、失败条件、限制和最小交付¦Draw.io状态节点、条件箭头~画出正常、失败、重置三条路径，每条边标触发条件¦Figma Prototype连接、纸牌/标记~做一个5步交互流程或可纸面模拟的规则组，保存初版¦Excel观察表、Figma版本历史~邀请同伴完成核心任务，依据2条观察修改规则并复测
引擎实现与测试＝UE Actor/Component/Level或Unity GameObject/Scene~建立空场景、玩家占位、一个可互动对象，检查比例与命名¦UE Blueprint Event/Branch/变量或Unity事件~连接输入→条件→状态变化→反馈，验证事件只执行一次¦PIE/Play Mode、断点与Print String/Console~测试正常、异常输入、重置和重复触发，记录预期/实际¦README、截图、DataTable/Inspector~写明配置字段、运行路径、边界和依赖，交给同伴复现
`);
registerV8('美术',`
造型与视觉表达＝PureRef参考布局、Photoshop图层~选择合法参考，按色彩/材质/造型分类；提炼3个视觉关键词¦Photoshop选区/自由变换、Blender基础体块~完成三种不同大中小体块与轮廓，检查远景识别¦Photoshop灰度调整、色彩平衡/曲线~同一个体块制作三档明度和两组配色，锁定焦点¦Photoshop图层组/蒙版与批注~根据同伴反馈修正一项结构和一项视觉问题，保留前后图
游戏资产管线＝Blender Object/Edit Mode、Material/UV Editor~检查模型、UV、贴图、材质、骨架关系，绘制资源依赖¦Blender单位/Apply Transform、命名Outliner~使用米制/厘米制换算，记录尺寸、Pivot、文件规则¦FBX导出、UE/Unity Import Settings~导入一个可授权资产，复核旋转、尺度、材质、碰撞¦UE Static Mesh Editor统计、Texture Size/LOD~按样例预算核查面数、贴图像素、内存及授权，列问题
`);
registerV8('程序',`
编程与工程基础＝IDE新建项目/Build、Git init/status/commit~提交能编译运行的Hello Game小工程，说明版本依赖¦IDE编辑器、变量/函数/数组/容器~写一个输入、数值修改、打印结果的小程序；检查非法值¦类与构造析构/生命周期、对象引用~实现一个角色对象和资源引用，画创建/使用/释放图¦IDE断点/Watch/Call Stack、assert~构造正常、边界和错误输入，记录断点值和断言结果
引擎与调试＝UE Tick、Unity Update/FixedUpdate~用日志拆解一帧的输入、模拟、渲染更新顺序¦Enhanced Input或Unity Input System~绑定Move与Interact，观察轴值及按下/保持/释放¦UE Actor Component/Blueprint或Unity MonoBehaviour/ScriptableObject~封装可复用组件和两个配置实例¦UE Insights/Unity Profiler、Console/Output Log~捕获一段稳定与异常运行，记录帧耗、调用与修正
`);
registerV8('测试',`
质量基础＝Excel验收字段、Jira Issue类型~从小型游戏需求定义可观测功能、兼容和稳定目标¦Excel风险影响×概率矩阵~列至少6个故障风险，按影响、频率、可测性排序¦Excel测试用例模板、Jira步骤/预期~写至少4项可复现用例，具体初始状态、操作、预期¦Jira优先级/严重度/附件字段~从样例缺陷写一个严重和一个低严重报告，区分影响与修复优先级
游戏测试协作＝引擎Build/PIE、版本号/设备记录~记录构建号、平台、场景、账号初态和测试日期¦OBS窗口捕获、UE Output Log/Unity Console~录制缺陷前后，提取对应时间戳和日志，不含隐私¦Jira状态流转、Git版本比较~为已修复样例执行原用例与关联回归，记录构建差异¦Excel透视表、Jira看板筛选~统计通过/失败/阻塞/未测，标出未关闭高风险问题
`);
registerV8('音频',`
声音设计基础＝DAW时间线、轨道独听/Solo和Mute~拆解一次动作的预警、主体、尾音与环境层，画时间标记¦Reaper Split/Trim/Fade、Audacity Noise Reduction~采集允许使用的声音，剪出干净片段，检查峰值和爆音¦Reaper EQ/Compressor、AB对比~比较处理前后频段、峰值和动态，保持相近响度¦Excel来源/授权列、DAW文件属性~保存作者、来源、许可证、采样率、处理说明与输出文件
互动音频基础＝Wwise Actor-Mixer/Events或FMOD Events/Assets~绘制素材→事件→游戏对象→输出的关系及触发条件¦Wwise Play Event或FMOD Timeline~建立一个播放事件和停止方式，试听、重命名¦Wwise RTPC或FMOD Parameters、引擎触发器~绑定速度/距离数值到音色或音量并验证两个边界值¦Profiler/DAW试听、匿名反馈~在相同场景比较2个声音版本，记录清晰度、遮盖和延迟
`);
registerV8('CG',`
镜头语言基础＝Photoshop文档图层、Storyboarder镜头卡~将15秒片段拆成情绪目标、角色行动、冲突与结局¦Storyboarder景别/构图、Photoshop裁切~为同一动作设计远景、中景、近景各一张并说明信息量¦Storyboarder镜头顺序/轴线标注~绘制6格分镜，保持视线、运动方向与空间关系¦Storyboarder时间、DaVinci时间线~给每镜设时长，输出仅用草图的Animatic并标节拍
实时制作流程＝UE Level Sequencer、Cine Camera Actor、基础网格~搭建灰模场景和三个机位，校验尺度和180度轴线¦Sequencer Camera Cuts/Transform Track/Keyframes~制作镜头切换和一次平稳移动，确认时间码¦UE灯光/后期、DaVinci音轨/波形~改变一处明暗焦点并将动作和声音对齐¦UE Movie Render Queue、DaVinci Deliver~输出低分辨率预览，检查帧率、时长、文件格式和画面缺陷
`);
registerV8('运营数据',`
产品与数据基础＝Excel生命周期表/Draw.io流程~列立项、测试、上线、稳定运营四阶段目标与指标¦Figma用户旅程、Excel渠道分组~画从曝光、安装、注册、核心行为到回访的路径，标观察点¦SQL字段/Excel指标词典~定义user_id、event_name、event_time及活跃/转化指标分母和窗口¦Excel COUNTIF/重复项、SQL COUNT DISTINCT~用模拟日志找重复、缺失、非法时间戳，记录修复规则
运营分析与表达＝Excel问题树/指标拆解~从一个留存问题提出3个可验证原因和所需事件¦SQL GROUP BY或Pandas groupby、Excel透视表~按新老用户或渠道分群计算两步漏斗，验证分母¦Power BI可视化、Excel图表/切片器~生成留存或转化趋势和对比图，注明数据源和样本¦PPT/Word结论结构~给出观察证据、限制、下一步验证及可执行行动，不将相关性当因果
`);
registerV8('项目管理',`
研发协作基础＝Notion项目数据库、Excel目标字段~编写项目目标、非目标、范围、资源和约束简报¦Excel WBS层级/编号、Jira Epic/Task~分解3个工作包和至少8项可验收任务¦Draw.io依赖箭头、Jira链接、RACI~标出前置依赖、负责/协作/审批人员与交接物¦Jira验收条件/Notion Checklist~为每个工作包规定完成定义和验证方式
进度与风险基础＝Excel日期/工期公式、甘特图~依据前置和可用工时列两个里程碑及缓冲¦Excel风险矩阵、Jira Issue标签~识别范围、技术、资源三类高风险，量化概率影响¦Jira阻塞/依赖链接、Notion变更日志~模拟新增需求，记录影响、审批、取舍与责任¦Excel计划/实际日期差、PPT复盘~计算偏差及影响，提出一项可跟踪改进措施
`);

registerV8('系统策划',`
用户与需求定位＝Excel竞品字段/Figma截图批注~拆解一款养成产品的入口、核心行动、阶段目标、资源和反馈，标2处体验证据¦Figma用户旅程、Excel需求分组~为目标玩家画像记录触发场景、动机、痛点和可观察任务，区分事实/假设¦ExcelMoSCoW优先级、条件格式~在资源、工期、平台和设计约束下列需求优先级，说明至少1项不做项¦Excel指标字典、验收条件~将目标转为成功率、耗时、资源变动等可测指标，明确口径与阈值
核心循环与功能架构＝Draw.io节点/连线~建立行动、反馈、奖励、下一行动闭环，验证中断和重入¦Draw.io泳道、依赖箭头~把养成、背包、商店、任务和战斗的依赖分成数据与事件流¦Figma表格/Excel产消字段~为一个资源列来源、去向、单位、结余、上限和状态条件¦Draw.io正负反馈箭头、Excel参数表~识别正反馈滚雪球与负反馈制约，画出两处调节节点及预期
规则与状态逻辑＝Excel对象字段、数据类型和主键~建立玩家/物品/进度实体表，规定ID、默认值、边界¦Draw.io状态图、转换条件~画出未解锁、可领取、已领取等互斥状态，检查非法跃迁¦Excel决策表、条件分支~列出事件、前置条件、执行动作及结果；覆盖重复、失败和取消¦Excel异常用例表、状态回退~对库存满、数据缺失、网络重试指定提示、保留或回滚规则
养成与资源配置＝Excel绝对引用、分阶段曲线~输入等级、经验阈值和资源成本，画1–10级成长曲线¦Excel SUMIFS、库存递推~制作7日资源收支表，列来源、消耗、结存与瓶颈¦Excel IF/LOOKUP、时间成本~计算每个成长节点所需局数、天数和投入，注明假设¦Excel单变量数据表/敏感性图~改一个掉落率或成本，测增长节奏和资源收支变化并比较
系统交互＝Figma Frame/Auto Layout、内容层级~明确玩家任务与信息架构，画关键入口和优先字段¦Figma Prototype、返回/Overlay~设计领取奖励或升级主路径与返回路线，验证无死路¦Figma Variants、状态组件~建立加载、空库存、失败、禁用与确认弹窗状态¦Figma交互原型、OBS测试录像~让同伴无提示完成任务，记录点击错误和时间，修订一处流程
数据驱动实现＝CSV字段、Excel数据验证~确定配置名、类型、唯一ID、默认值、取值区间及示例数据¦UE DataTable RowStruct/Import或Unity ScriptableObject~导入3条配置，用查表显示差异而非硬编码¦Blueprint Event Dispatcher/Branch或Unity事件~实现一次资源变化触发UI和存档事件，验证事件顺序¦DataTable reimport/运行时参数调试~改变一个参数并对照运行结果，验证脏数据的安全回退
上线指标与测试＝Excel事件字典、SQL字段~给关键行为设计事件名、user_id、时间、上下文，避免多计¦SQL COUNT DISTINCT/条件聚合或Excel透视~从模拟行为数据计算3步漏斗，核对分母和去重¦Excel决策表、状态边界~列正常、极端值、重复、缺配置及重入5类测试¦Excel观察→问题→决策表、Figma修订~根据一条观察和一个指标调整功能规则，记录旧新验收
评审与交付＝Word标题/表格/链接、Figma用户流程~组合目标、流程、规则、配置、状态和验收成可追溯系统文档¦Word批注/修订、责任人表~分别模拟程序、美术、测试评审，记录3个阻塞和决策¦Figma/UE运行演示、录屏~以新用户目标走通正常和异常路径，展示配置生效¦PPT决策记录、Excel指标对照~说明方案取舍、风险、测试结果及后续改进
`);
registerV8('数值策划',`
基线和成长曲线＝Excel命名区域/单位列、绝对引用~建立生命、攻击、防御、速度基线，注明角色和单位¦Excel折线图/插值公式~设定1–10级目标节奏与关键节点，比较线性与非线性¦Excel幂函数/段落IF、填充公式~编写成长公式并验证前、后、过渡等级输出¦Excel ROUND/ROUNDUP/边界测试~比较取整前后，检查越界、零值和重复等级
概率与随机＝Excel SUM/SUMPRODUCT、概率表~建立互斥事件概率，验证总和为1与负概率¦Excel期望/方差公式或Python numpy~计算多个结果的平均收益、离散程度并解释风险¦Excel累计概率/条件状态、Python计数器~设计有限次数保底状态，比较有无保底的成功等待分布¦Python随机抽样、Excel直方图~固定样本数记录频率、均值与理论差异；解释抽样误差
战斗公式＝Excel计算链/命名变量~明确基础伤害→倍率→减伤→加成→取整顺序，手算核验¦Excel可变防御曲线/情景表~比较固定减伤和比例减伤的边际效果、零和极限输入¦Excel暴击期望/SUMPRODUCT~计算暴击和多个加成方式，避免乘加混淆；给3组结果¦Excel伤害/攻击间隔/时长公式~测量典型敌人击杀时间，核对恢复、冷却与极端情况
资源经济＝Excel收支账/节点图~标明货币来源、消耗、转换、储存和上限¦Excel SUMIFS/累计余额~模拟7日不同活动频率的产消，标每日结余¦Excel差额/条件格式~用资源缺口、资源等待时间定位3个瓶颈及主因¦Excel情景分析/参数表~模拟产出增长或消耗减少，比较通胀、积压与调整代价
养成与付费边界＝ExcelLOOKUP/递推公式~设计升级成本和经验阈值，明确阶段、单位与材料¦Excel数据分群/场景输入~建立低中高活跃样本，计算不同进度与资源压力¦Excel公平性对照/限制列~比较不付费和付费可达目标、时间差和竞争影响；标设计约束¦Excel极端输入/逻辑断言~模拟资源过量、零资源、重复领取、错误价格，设计限额与回退
策略与平衡＝Excel矩阵/胜率统计~搭建至少3种角色对局假设和主属性输入¦Python参数遍历/Excel数据表~改变一个属性或技能倍率，记录输出敏感度¦Excel支配关系矩阵、排序~找出无代价优势策略并列对策，说明数据限制¦Excel多目标情景对照~对比2种平衡方案和影响人群，选取可回滚的小步调整
仿真与验证＝Python for/函数/numpy~写批量对局或抽样函数，记录输入、输出和迭代次数¦Python random.seed/numpy generator~固定种子并重复运行；改变种子比较分布稳定性¦Pandas groupby/describe、Excel图表~输出均值、分位数、样本数、直方图和原始记录¦Python assert/手算基准~用小样本、边界和已知结果检验仿真假设，列不适用场景
文档与复盘＝Excel公式注释、命名和单位列~整理公式计算顺序、输入输出与边界，保留可复算例¦Excel参数来源/版本号~区分真实公开证据、教研假设与测试数据，标修改历史¦Excel实验分组/统计口径~写指标、随机分组、护栏、样本限制及停止条件¦PPT对照图、Excel底稿~展示一个平衡问题、调整方案、量化差异和剩余不确定性
`);
registerV8('战斗策划',`
战斗体验拆解＝OBS录像时间码、Excel拆解表~拆三次攻击-防御-反馈循环，标输入、预警、判定与结果¦Figma动作选择树~列玩家操作、资源限制、风险回报和可反制窗口¦Excel攻防矩阵~比较敌我各三种动作的距离、时间、反制关系和弱点¦Excel体验指标、Figma简报~明确快慢、重量感、容错等目标和可观察指标
3C设计＝UE Enhanced Input Actions/Mapping Context~设置移动、攻击、闪避输入并验证按下/保持/释放¦CharacterMovement组件速度、Acceleration、Rotation Rate~配置两种移动参数，观察方向切换与停止距离¦Spring Arm、Camera与碰撞探测~配置镜头距离、跟随、遮挡缩短和转向，测试狭窄空间¦PIE录屏、Debug输入/速度~同轨迹比较两套参数，记录操作耗时与玩家反馈
动作与状态＝AnimBP State Machine/Transition Rule~建立Idle、Move、Attack、Hit、Recover状态，标触发条件¦Montage Sections、Anim Notify/Notify State~定义前摇、有效帧、后摇的起止帧和对应事件¦Montage Branch Point/状态条件~在限定窗口允许闪避取消或连击，测试过早过晚输入¦Blueprint状态优先级/调试记录~模拟受击、中断、重复按键与死亡，校验转换
技能设计＝Excel技能配置/角色角色定位~设计两种技能功能、范围、风险、使用条件与对手反制¦DataTable字段、Sphere/Box Trace、Timer~配置范围、冷却、目标过滤，比较参数差异¦Blueprint变量/Branch或GAS Cost/Cooldown~实现资源消耗、冷却和不足提示，避免负值和多扣¦PIE、Draw Debug/Notify~验证释放、命中、非目标、取消及特效触发顺序
敌人AI＝UE Behavior Tree/Blackboard~定义敌人定位、状态与可预期行为，写黑板键¦AI Perception视野/听觉、Blackboard条件~设置感知半径、丢失目标条件及警戒状态¦Behavior Tree Selector/Sequence、MoveTo/Task~实现追击、攻击、返回，限制攻击距离和冷却¦NavMesh/Behavior Tree调试器、PIE~模拟不可达、AI卡住和退出警戒，记录回退
战斗数值＝Excel基础属性/公式表~规定生命、攻击、防御、伤害、攻击间隔及单位¦Excel对局情境/数据验证~配置三类敌人生命、伤害、移动速度，比较威胁¦Excel估算TTK、实测计时~计算并测试击杀时长，解释公式和实际差异¦Excel技能收益/冷却对照~比较伤害、资源消耗、控制、风险、时间，调整一项
打击反馈＝Figma时间轴、战斗事件表~区分未命中、格挡、命中、暴击的视觉/声音/动作信号¦UE Custom Time Dilation/Camera Shake~制作短时停顿和镜头反馈，防止持续影响操作¦Niagara System、Audio Component、Anim Notify~将命中粒子、声音、受击动画对齐事件时间戳¦PIE比较强弱变体、OBS~在相同动作和参数下观察3种反馈等级，检查遮挡和可读
战斗遭遇＝UE Box Trigger、NavMesh、场景白盒~划分战斗起点、安全区、玩家可退路径和投放区域¦UE AI Spawn/数据配置~制作两类敌人的组合和刷新规则，避免无限刷新¦UE静态网格/碰撞、资源Pickup~布置掩体、资源、退路与节奏节点，以地图标注¦PIE/Excel难度记录~试玩3次不同敌群构成，记录死亡、用时、技能选择，调一处
测试与调优＝Excel测试指标/用例表~为目标手感设定命中率、输入延迟、反馈识别和失败原因¦OBS时间码、Excel观察表~记录3次同条件试玩，保留真实观察与异常时间点¦UE调试状态/日志、参数对照~将痛点定位到输入、状态、AI或反馈，提出可测原因¦DataTable改参/PIE回归~只改一个关键变量，复测相同任务，保存前后数据
专业交付＝DataTable/Blueprint注释、Word接口表~整理技能、攻击帧、资源、AI和默认值及使用说明¦UE Package Project/Development Build~打包最小战斗关，清理无用依赖并验证重置¦OBS录制/时间轴剪辑~录制3C、技能、敌人、命中与一次异常恢复¦PPT证据图、Git提交记录~以目标、方案、实现、测试、取舍组织战斗案例
`);
registerV8('关卡策划',`
关卡预制作＝Excel玩法动词/体验轴~以课堂信标关卡为例，填写潜行、跳跃、观察、开门四种动作的规则；为每项写明输入方式、触发条件、反馈结果和空间约束，再写关卡成功条件¦Draw.io空间类型比较、参考链接~比较线性、回环、开放和对战地图的差异，标适用条件¦Excel时间/强度曲线~设计进入、教学、升级、遭遇、缓冲、高潮和结束的节奏节点¦UE Basic Shapes/PIE、Blueprint测试开关~搭建一段最小玩法试验场，确认角色移动跳跃和任务完成
纸面布局和流程＝Draw.io节点/箭头、Figma平面Frame~画目标、入口、出入口、地点与连接，标必须/可选节点¦Figma路径线、颜色编码~标主路、两条支路或回环、回退方式与死路¦Figma视线锥/地标标注~从三个入口位置分析视线、焦点与目标可见性¦Draw.io路径走查/阻塞标记~模拟新玩家走三条路线，记录不可达、迷路及修正
空间尺度与白盒＝UE Modeling工具、角色胶囊体/网格尺寸~测角色高度、速度和跳距，建立统一厘米尺度基准¦UE Measure、网格吸附、Character Movement~测门宽、台阶、落差、跳距与掩体，保留数值截图¦UE Modeling Box/Extrude、Transform/网格吸附~按纸面图搭墙、地面、斜坡和高差，保持可编辑¦PIE、碰撞可视化/录屏~实际走通主路与支路，记录卡住、跨越和相机问题
空间阅读与引导＝UE体块比例/光影、相机视角~用高低、开合和轮廓指示方向，截同视角对照¦UE Actor位置、视线检查、Cine Camera~布置一个远景地标和近景提示，不用文字也能辨向¦UE灯光颜色/强度、材质参数~用明暗、色彩和对比强调路径，避免错误焦点¦PIE新玩家盲走/OBS~不提示方向，观察首次进入选择和回头次数，记录修订
遭遇设计＝UE Box Volume、可通行空间/掩体白盒~建立安全区、敌人区域、进出路径和战斗范围¦UE Blueprint Spawn Actor、DataTable、NavMesh~设置敌群刷新条件、敌人职责及退出逻辑¦UE资源Pickup/Trigger、Excel节奏表~布置补给、风险奖励与高潮前缓冲，避免交互冲突¦PIE/OBS、Excel记录死亡耗时~同条件试玩3次，比较难度梯度，调整一处刷新或资源
谜题与任务＝Excel条件表、Draw.io状态图~规定玩家新学规则、解法、失败条件与提示层级¦UE Blueprint变量/Branch/Interface~做锁、钥匙和门状态，验证持有、未持有及重复开启¦Blueprint状态机/事件、重置函数~实现任务接取、进行、成功、失败和重置¦PIE多路径/测试表~覆盖跳过步骤、错误顺序、掉落物件、失败重试及最短解法
脚本与演出＝UE Trigger Box/Overlap Event~制作一次性及可重复触发器，记录触发条件和取消¦Sequencer Level Sequence/Camera Cuts~策划触发演出、机位和返回控制，测试播放结束¦Blueprint Widget提示/Audio Component~绑定提示、交互反馈和声音，标时序¦Blueprint恢复控制/重入、PIE~模拟跳过演出、死亡、离区和二次进入，验证不会锁死
美术协同和性能＝UE白盒命名/Actor标签、需求清单~标注需替换资产、碰撞、尺度和视觉目标¦UE Directional Light/Point Light/Post Process~制作最小灯光Pass，保持路径可读，不追求最终画质¦UE FBX导入/材质实例和碰撞~替换2件代表资产，校对单位、通路、LOD和授权¦UE NavMesh/Collision/Stat Unit或Insights~核对可走通区域与帧时基线，记录技术约束
用户试玩迭代＝Excel任务脚本/观察字段~写无提示测试任务、成功条件和匿名记录规则¦OBS录屏、Excel路径/时间/失败点~记录3次试玩的走通时间、路线、死亡及停留点¦Figma平面热区标注、Excel聚合~找主要迷路、阻塞和难度峰值，区别观察与解释¦UE修改白盒、PIE、对照录屏~仅改一个地标/路径/遭遇，复测相同任务和证据
白盒交付和作品集＝Draw.io布局+UE截图、Word设计说明~组织目标、路径、尺度、机制、迭代和关卡节奏¦UE PIE、用例回归、Git提交~走通交付路线、重置和异常路径，记录修复版本¦OBS连续录制/时间码标注~录制完整可玩路径，清晰展示白盒、触发、遭遇和结束¦PPT平面→灰模→实机→测试四联页~展示三次设计取舍和个人贡献，可追溯工程
`);
registerV8('玩法策划',`
体验假设＝Figma人物需求卡、Excel样本字段~明确目标玩家、行动动机与任务场景，列体验假设¦竞品拆解表/录像时间戳~比较2款同类游戏核心循环、失败条件、反馈和差异¦Figma选择树/Excel风险收益表~明确操作、选择、挑战及容错，给出可解释的体验目标¦Excel原型成功条件/约束~规定只验证一个机制、一个指标和两类失败，限制范围
核心循环＝Draw.io动作、反馈、资源节点~用3个动词和闭环画最小可玩循环¦Draw.io奖励/风险路径~设计一项收益、一项代价和再次选择，检验是否有支配策略¦Draw.io主次机制层级~将进阶机制接入核心循环，标依赖及退出条件¦Draw.io走查/Excel决策表~测试空资源、重复行动、失败后重置，修正死循环
规则与策略＝Excel规则字段/纸笔卡牌~定义目标、操作、单位、限制、胜负和重置，写五条规则¦Excel条件矩阵、纸面冲突样例~构造至少2个规则冲突，确定优先级与例外¦纸骰/Excel概率与选择表~比较确定性、随机性和玩家选择对策略的影响¦Excel胜负条件/模拟记录~跑完3局，测试平局、超时、资源耗尽和提前获胜
纸面原型＝纸牌/标记、Figma组件~制作能操作的最少卡片、棋盘、规则说明和状态标记¦纸面回合日志、Excel记录~进行3局，记录每局选择、结果和争议规则¦Excel观察/信息清单~识别玩家忘记、重复查询或错误理解的步骤¦Figma修订或纸面规则版本~修改一项规则并再玩，比较选择和反馈
数字原型＝UE Blueprint/Unity Input System~实现行动输入与最小状态变化，建立可重置对象¦Blueprint或C# Component/事件~将核心机制拆成可调用函数，验证成功失败反馈¦GameMode/Manager、配置变量~实现胜负、重置和边界状态，避免重复结束¦UE Package/Unity Build Settings~导出可运行小包并在空白环境验证启动与退出
玩法变体＝DataTable/ScriptableObject数据配置~设计三种参数或布局组合，仅改变可控制变量¦Blueprint/Unity状态与约束~引入时间、资源或空间限制，测试玩家决策差异¦PIE/OBS、Excel局面记录~同样玩家任务下比较变体结果与失败原因¦Excel对照矩阵、原型配置~选出一项有效变体，解释选择依据和保留项
可玩性验证＝Excel测试问题/观察项~定义成功率、回合时长、理解度和非引导任务¦OBS录屏、Excel真实观察字段~记录至少两位同伴的行动、停顿、错误和反馈¦Excel问题聚类/严重度~按共性、影响、可复现度归出主要玩法问题¦引擎配置/规则修订、回归表~修改一个机制并重复同任务，记录差异和局限
交付与复盘＝Word GDD、Excel配置表~整理规则、状态、参数、输入、失败和验收¦Git README/素材来源表~核对原创与许可、依赖、引擎版本和运行说明¦Package/Build、OBS演示~制作能运行的核心玩法测试包与一段演示¦PPT证据链~说明体验假设、纸面→数字的变化、两次测试和取舍
`);
registerV8('任务策划',`
需求与任务结构＝Word任务简报/Draw.io节点~定义任务在玩家旅程中的目标、前置、叙事动机¦Excel奖励与目标字段~配置必做/可选目标、奖励、次数与防重复规则¦Draw.io叙事节点、分支条件~从接取到完成构建关键节拍与NPC/场景需求¦Excel任务边界和状态表~规定解锁、失败、取消、重接及完成标志
任务状态＝Excel状态枚举/唯一ID、Draw.io状态机~定义未接、进行、成功、失败及奖励领取字段¦Draw.io条件箭头、Excel决策表~建立任务触发、解锁、完成和并行依赖逻辑¦Excel失败/回滚用例~明确任务道具丢失、退出、死亡时的保存与重置¦Excel状态转换表/事件日志~测试两任务并行、重复触发及奖励幂等性
剧情和交互＝Twine Passage、Links与变量~编排角色对白、选择、条件及至少一条替代回应¦UE Actor/Blueprint Interface、交互触发~创建NPC交互，根据任务状态显示不同响应¦UE环境标记/Widget或声音提示~设计任务位置、目标线索与非文字引导¦Twine Play/UE PIE~预演任务接取、推进和完成三个阶段，记录矛盾与断点
脚本实现＝Blueprint Event/任务数据表、变量~实现接取、追踪和当前目标UI，验证初始状态¦Blueprint Event Dispatcher/Branch/Collision~实现关键条件检测、事件顺序及防重复¦Blueprint SaveGame/数据更新~发放奖励并保存任务状态，重复触发不多发¦Blueprint重入/Reset、PIE~退出、失败、重新进入后恢复正确任务，记录回归
多分支任务＝Ink knot/stitch或Twine Passage，流程图~编排两条选择路径、共享节点和结局¦Ink变量与条件/UE配置~让选择改变NPC反馈、目标或奖励，记录具体差异¦Excel状态矩阵/脚本试玩~检查两条路线的任务状态、默认值及互斥字段¦PIE/OBS分支串测~跑两条正常路和至少一条异常路，记录复现与修订
验收与交付＝PIE完整流程回归、Excel测试矩阵~从接取到完成奖励跑通且重入可恢复¦Excel任务资源表/Word需求说明~列对白ID、NPC、关卡、流程、触发和交接资源¦OBS双路线录制~呈现选择、结果、状态变化和失败重置¦PPT任务结构+实机+测试证据~展示任务设计动机、状态图、实现和迭代
`);
registerV8('剧情/文案策划',`
世界与角色＝Word世界规则字段、Figma关系板~写3项世界规则、冲突资源、禁忌及对玩法的影响¦Word角色小传/动机与冲突表~为2个角色写目标、阻碍、欲望与可观察行动¦Figma关系线、角色派系图~定义同盟、冲突、转折和影响玩家选择的关系¦Word一致性检查/设定词典~找时间线、动机、世界规则冲突，修订并标来源
叙事结构与节拍＝Word主题句、叙事目标表~明确玩家要知道/感受/完成的三个目标¦Draw.io节拍图/事件顺序~将起因、升级、转折、高潮、结尾对应关键行为¦Draw.io玩家行动与剧情节点~把信息通过交互、目标、失败或探索而非单纯讲述传递¦Figma场景证据板~设计2处环境叙事线索和发现路径，写无文字时可读性
游戏文本与对白＝Excel角色语气列、禁用词/字数~制定角色措辞、情绪、称谓、语气及例句¦Excel文本ID/触发/长度字段~写任务标题、提示、失败和更新文本，保证操作清晰¦Word对白场景/Excel台词字段~完成三种情绪或状态的短对白，注明角色和条件¦Excel LEN、查找替换、文本QA~查长度、歧义、重复、变量占位和翻译风险
分支互动＝Twine Passage/Link或Ink knot~建立至少2次有意义选择与共享回收节点¦Twine变量/set/if或Ink VAR/条件~定义状态、关系、选择标志及默认值¦Twine Play/Ink条件文本~实现选择反馈和变化，记录每条路线对应结果¦分支测试矩阵、Twine Test~覆盖所有选择、状态冲突、重置及未初始化变量
任务和制作协同＝Excel任务目标/对白ID对照、UE触发点~给每个任务阶段配置对白、目标与状态，避免提示错误¦UE Sequencer时间轴/镜头表~标对白表演、镜头、表情、时长与动作需求¦Excel占位符/变量保护、本地化字段~隔离文字与变量，测试不同长度、性别/复数表达¦Excel交付资源清单、版本记录~整合角色、台词、触发、配音、翻译和验收信息
作品与复盘＝Twine Play/OBS路径录制~邀请同伴试玩双方选项，记录理解和情绪反馈¦Word修订/Twine变量检查~根据观察修改节拍、文本或提示，保留前后版本¦OBS录制两种互动结果~展示条件、选择、角色回应与结局，不只朗读文本¦Word/PPT叙事案例~说明世界观、玩家行动、分支、文本质量和迭代依据
`);
registerV8('技术策划',`
策划技术接口＝Draw.io功能/接口图、需求表~拆分一个复杂玩法的输入、逻辑、资源、反馈、依赖¦Excel字段类型/范围/默认值~定义参数契约及失败值处理，给三条示例配置¦Draw.io依赖/事件流~明确客户端、编辑器、数据和资源依赖；标先后与责任人¦Excel验收用例/接口示例~建立正常、边界、非法输入、重复调用和重置条件
引擎逻辑＝UE Actor/Component/Blueprint Class~创建可重用交互Actor和组件，验证两个实例¦Blueprint Event Dispatcher/Interface~建立广播、监听与接口调用，检查绑定解除¦Blueprint Enum/状态分支~创建互斥状态与事件转换，记录进入退出动作¦PIE/Print String/断点~测试未初始化、重复触发、重置及组件销毁
脚本基础＝Lua/Python变量、函数、table/dict~写输入校验及列表查找的两个函数，验证返回值¦Python csv/json或Lua读配置~读取3条记录并解析类型，保存合法配置和拒绝错误行¦条件/循环/函数返回~编写基于配置的条件与事件触发，覆盖两条分支¦try/except、日志与断言~构造丢字段/错误类型，返回清楚错误而非崩溃
数据驱动＝CSV列/UE UStruct、DataTable Row Name~设计唯一ID、类型、默认值、限制及版本字段¦UE DataTable Import/Reimport/Find Row~导入5行配置，验证查表失败和默认数据¦DataTable或运行参数读取~修改两项值，验证无需重写逻辑即可改变结果¦Python校验器/Excel数据验证~检查重复键、范围、引用缺失和格式错误
编辑器工具＝UE Editor Utility/Python资产查询~记录重复操作的耗时、输入、输出和失败情境¦Editor Utility Widget按钮/参数、验证控件~设计批处理输入、预览、执行确认与错误提示¦UE Python Asset Registry/Editor Utility资产操作~对测试目录资产执行批量命名/校验，记录结果¦Undo事务/备份预览与异常捕获~先Dry Run再小批测试，验证撤回及失败日志
任务脚本与关卡＝Blueprint Trigger/Interface、Event~建立触发器与任务事件入口，防止重复调用¦状态枚举/DataTable条件~实现任务状态迁移、失败和重置，记录日志¦DataTable/AI Spawn/奖励接口~从配置驱动敌群和奖励，验证参数修改¦PIE并行任务/反复重入场景~测试两个触发同时发生、重复奖励及重置
可扩展性＝Blueprint Component/函数库、Lua模块~抽离相同的条件检查或交互逻辑为共用组件¦接口定义/默认配置表~定义函数签名、输出和默认参数，制作2个实例¦DataTable/枚举/事件接口~将硬编码常数改为配置，证明新内容无需复制逻辑¦计时/调用次数、代码差异~比较维护步骤、重复节点和扩展成本，给限制
工具链协同＝Git分支/commit diff、CSV规范~制定版本分支、提交和冲突处理约定¦UE Asset Registry、Python正则验证~批量检查文件名、目录、ID、引用和尺寸，报告失败项¦Editor Utility流程/README~设计策划可独立操作的面板、流程、输入输出¦Excel风险/依赖记录~记录工具权限、版本兼容、回退方式及负责人
异常与性能＝Python测试输入/异常用例、PIE~制造缺资源、非法字段、重复事件和空状态¦UE Output Log/Blueprint Debugger、计数日志~定位调用路径、触发次数和错误时间点¦Unreal Insights/Stat Unit、内存记录~采集基线，确定耗时或内存热点与影响¦修改调用/缓存策略、同场景复测~用相同输入比较时间、日志和功能是否正确
交付与演示＝Git ignore/源码精简、测试目录~清除无关资源与敏感信息，保持最小复现工程¦README安装/用法/字段及错误文档~写输入、输出、依赖、失败处理和升级注意项¦OBS配置到运行录制~演示改参数、自动操作、失败提示与恢复¦PPT效率对比、Git diff~说明工具解决的问题、实际时间对照、限制和技术决策
`);
