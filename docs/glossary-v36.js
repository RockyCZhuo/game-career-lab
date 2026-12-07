/* V36: curated production vocabulary. Chinese definitions and examples are original summaries, not quotations. */
const v36TermSources={
 full:['Tracy Fullerton · Game Design Workshop (5th ed.) · Ch.2–5 游戏元素与动态；Ch.6–9 原型与试玩；Ch.14 设计沟通',''],
 logic:['李宇 ·《游戏设计的底层逻辑》· 第7章玩法系统化设计、第3部分游戏模块设计',''],
 technique:['大野功二 ·《游戏设计的236个技巧》· 角色动作、镜头与空间定向相关案例',''],
 narrative:['Flint Dille / John Zuur Platten ·《游戏编剧与设计指南》· 电影语言、角色及互动叙事',''],
 lemar:['Richard Lemarchand ·《妙趣横生的游戏制作之旅》· 原型、宏观设计、全面制作、里程碑评审（第20章）',''],
 irish:['Dan Irish · The Game Producer’s Handbook · Scheduling, Risk, Accepting Milestones',''],
 madhav:['Sanjay Madhav · Game Programming Algorithms and Techniques · Game Loop、Math、AI、Graphics、Networking',''],
 dawson:['Michael Dawson · Beginning C++ Through Game Programming · 类、对象、引用、指针与容器',''],
 environment:['《游戏造梦师游戏场景开发与设计》· 场景资产、材质与引擎制作；教学示例为项目约定',''],
 gameres:['GameRes / 魏泽征游戏设计研究所 · 如何写好游戏系统策划案？','https://www.gameres.com/904506.html'],
 blockout:['The Level Design Book · Blockout（关卡灰盒与迭代）','https://book.leveldesignbook.com/process/blockout'],
 metrics:['The Level Design Book · Metrics（可测试的空间尺度）','https://book.leveldesignbook.com/process/blockout/metrics'],
 fbx:['Epic 官方手册 · FBX Import Options Reference（UE）','https://dev.epicgames.com/documentation/unreal-engine/fbx-import-options-reference-in-unreal-engine'],
 meta:['Epic 官方手册 · FBX Asset Metadata Pipeline','https://dev.epicgames.com/documentation/unreal-engine/fbx-asset-metadata-pipeline-in-unreal-engine'],
 naming:['Epic 官方手册 · Recommended Asset Naming Conventions','https://dev.epicgames.com/documentation/en-us/unreal-engine/recommended-asset-naming-conventions-in-unreal-engine-projects'],
 godot:['Godot 官方手册 · Import configuration','https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/import_configuration.html'],
 gltf:['Khronos Group · glTF（开放3D资产交换规范）','https://www.khronos.org/gltf/'],
 git:['Pro Git · Git Branching','https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell'],
 scrum:['Scrum Guide（2020）· Backlogs, Sprint, Increment, Commitments','https://scrumguides.org/scrum-guide.html'],
 done:['Scrum.org · The Definition of Done','https://www.scrum.org/resources/definition-done'],
 unity:['Unity 官方文档 · Production Pipeline architecture','https://docs.unity.com/en-us/unity-production-pipeline/overview'],
 access:['Microsoft · Xbox Accessibility Guidelines（归档版3.2）','https://learn.microsoft.com/en-us/xbox/accessibility/guidelines'],
 gmtk:['Game Maker’s Toolkit · Why Does Celeste Feel So Good to Play?','https://www.youtube.com/watch?v=yorTG9at90g'],
 tag:['Git 官方文档 · git-tag','https://git-scm.com/docs/git-tag'],
 artpass:['The Level Design Book · Environment Art','https://book.leveldesignbook.com/process/env-art'],
 notify:['Epic 官方手册 · Animation Notifies','https://dev.epicgames.com/documentation/unreal-engine/animation-notifies-in-unreal-engine'],
 automation:['Epic 官方手册 · Automation Test Framework','https://dev.epicgames.com/documentation/unreal-engine/automation-test-framework-in-unreal-engine'],
 framework:['Epic 官方手册 · Gameplay Framework Quick Reference','https://dev.epicgames.com/documentation/unreal-engine/gameplay-framework-quick-reference-in-unreal-engine'],
 gas:['Epic 官方手册 · Gameplay Ability System','https://dev.epicgames.com/documentation/unreal-engine/gameplay-ability-system-for-unreal-engine'],
 asset:['Unity 官方文档 · Asset workflow','https://docs.unity3d.com/es/current/Manual/AssetWorkflow.html'],
 pattern:['Robert Nystrom · Game Programming Patterns','https://gameprogrammingpatterns.com/'],
 worker:['MDN · Using Web Workers','https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers']
};
const v36TermText=`
#策划与玩法
体验支柱|Design Pillar|设计支柱/Design Pillars|少数用于取舍设计决策的目标体验原则；应能指导选择，而非罗列全部功能。|潜行游戏以信息可读、逃脱自由为支柱，删掉必须正面交火的任务。|full
形式元素|Formal Elements|形式化元素|定义一局如何成立的玩家、目标、规则、程序、资源、冲突、边界和结果等组成。|两人抢旗时明确起点、得分、越界、回合结束和胜负。|full
戏剧元素|Dramatic Elements|戏剧性元素|以挑战、角色、故事和情境等增强参与动机及情绪意义的设计元素。|撤离前加入同伴遇险，让携带物资的取舍有情绪重量。|full
玩家交互模式|Player Interaction Pattern|玩家关系模式|描述玩家与系统或其他玩家建立竞争、合作等关系的方式。|四人协作打Boss与一人挑战系统使用不同的复活、协作和结算逻辑。|full
机制组合|Mechanic Combination|机制联动|多个规则相互作用后产生新的行为或策略；需检查交互边界。|冰面降低摩擦，击退让敌人滑向陷阱，两个规则组合出新解法。|logic
单局结构|Match Structure|对局结构|一局从准备、参与、结算到退出的阶段及阶段间转换条件。|战术竞技划分选点、搜集、交战、撤离，记录中途掉线处理。|logic
局外成长|Meta Progression|局外养成/Meta-game Progression|跨越单场对局保留的成长、解锁或长期目标，不等同于局内等级。|肉鸽游戏结束后用永久代币解锁下一局武器。|logic
可选策略|Strategic Choice|策略选择|玩家基于目标、信息和代价在可行行动中作出的有意义决策。|选择先升级护盾还是输出，不让同一选项在所有条件下都更优。|full
风险回报|Risk–Reward|Risk Reward/风险收益|高收益行为伴随失去资源、失败或暴露的可能，需令玩家理解代价。|进入高警戒仓库得到稀有零件，但撤离失败会失去本局战利品。|full
反制窗口|Counterplay Window|反制机会/Counterplay|技能或威胁留给对手预判、规避或反击的机会，不一定是固定帧数。|重击前有蓄力声和红色范围，允许翻滚离开后反击。|technique
输入缓冲|Input Buffer|指令缓存/Buffer Window|短时间保存提前输入的命令，在允许执行时消费，超时失效。|前一攻击收招前按跳跃，缓冲在恢复可行动时触发一次。|gmtk
土狼时间|Coyote Time|离地宽容/离台宽容|平台动作中离开支撑后保留极短跳跃机会，容纳输入误差。|角色跑出边沿后60毫秒内仍能跳；具体时长是原型参数，不是标准。|gmtk
难度峰值|Difficulty Spike|难度尖峰|某段挑战相对前后突然升高，可能由复杂度、操作或信息不足造成。|第三关同时要求新跳跃和高速敌人，试玩发现大量失败，拆成两步教学。|full
教学迁移|Transfer of Learning|技能迁移|玩家把之前学会的规则运用于新的情境。|先让玩家用推箱压板，再要求在有敌人的房间复用同一机制。|full
空间地标|Landmark|地标|帮助玩家定位或判断前进目标的显著环境对象。|用远处发光塔作为回城方向，避免所有岔路看起来相同。|blockout
可供性|Affordance|行动可供性|对象的形态、提示和语境传达玩家可能采取的行动。|明显可攀爬的边缘与纯装饰墙采用不同几何和材质。|full
叙事分支汇合|Branch and Converge|分支合流/Branch Convergence|多条叙事路径根据状态汇合到共享节点，以限制内容规模并保留选择结果。|三种救援选择最终到达港口，但对话和同伴状态因选择而异。|narrative
对白条件|Dialogue Condition|条件对白|决定某句或某分支何时可显示的任务、属性或历史条件。|商人仅在任务已完成且未领奖时提示下一步。|narrative
GDD一页文档|One-page GDD|一页GDD/One Page GDD|以简短版式统一游戏定位、循环、体验目标和首版范围，不能代替详细规则。|用一张A4页说明玩家动作、目标、平台、核心功能与验证指标。|lemar
功能规格|Feature Specification|Feature Spec/功能详细设计|把一个功能的输入、条件、状态、反馈、依赖、例外和验收写成可实现的要求。|为仓库维修写资源扣除、重复点击和退出重进的处理。|gameres
#程序与架构
封装|Encapsulation|信息隐藏|把数据及操作收束在对象或模块内，通过约定接口维护不变量。|生命值不能从任意UI脚本直接写入；由受伤接口控制下限。|dawson
继承|Inheritance|类继承|子类复用或扩展父类的行为和约定；不表示所有复用都应通过继承。|武器基类提供装备接口，近战和远程武器分别定义攻击策略。|dawson
多态|Polymorphism|多态调用|调用方通过共同接口操作不同实现，无需逐个判断具体类型。|同一个交互按键调用开门、拾取、对话对象各自的Interact实现。|dawson
引用|Reference|对象引用机制|对已有对象或值的访问方式，不等同于创建独立副本；具体语义随语言而变。|角色与血条持有同一个生命组件，改血量后同步读取。|dawson
指针|Pointer|内存指针|在C/C++中表示对象或函数地址的值，需要理解有效期和空指针风险。|目标死亡后不继续通过失效指针查询其位置，使用安全句柄或检查。|dawson
悬空引用|Dangling Reference|悬空指针/Dangling Pointer|引用或指针所指向的对象生命周期已结束，继续访问会出错。|异步寻路完成时原敌人已被销毁，回调先验证对象有效性。|dawson
所有权|Ownership|内存所有权/对象所有权|约定哪个模块负责对象的生命周期、释放与转移。|战斗关卡负责生成敌人，离开场景由其释放敌人资源。|dawson
值语义|Value Semantics|值类型语义|值通常按自身内容复制、赋值与比较，不依赖共享对象身份。|把角色当前位置复制到投射物的起点，不随角色后续移动改变。|dawson
向量点积|Dot Product|点乘/内积|两个向量的点积描述方向相似性；归一化向量点积等于夹角余弦。|敌人视野检测中比较前向与玩家方向的点积是否超过阈值。|madhav
向量叉积|Cross Product|叉乘/外积|三维向量运算产生垂直于两输入方向的向量，大小与夹角有关。|沿道路方向与向上方向叉乘得到道路侧向，用于摆放护栏。|madhav
四元数|Quaternion|旋转四元数|可表示三维旋转；常用于组合旋转、插值，避免特定欧拉角表示问题。|第三人称摄像机按四元数插值从旧朝向过渡到目标朝向。|madhav
插值|Interpolation|线性插值/Lerp|根据端点和参数计算中间值；线性插值仅是其中一种。|血条每帧逐步接近目标血量，而逻辑数值立即扣除。|madhav
空间分区|Spatial Partitioning|空间索引|组织空间对象以减少邻近查询或碰撞检测的候选数量。|按网格存储敌人，只检查玩家附近格子的对象。|madhav
广相检测|Broad Phase|粗碰撞检测|快速剔除不可能相撞的对象对，输出需要精确检测的候选。|先比较AABB重叠，只让靠近角色的箱子进入下一步。|madhav
窄相检测|Narrow Phase|精确碰撞检测|对广相候选执行更精确形状检测，通常得到接触信息。|检查角色胶囊与具体台阶碰撞形状是否真正接触。|madhav
轴对齐包围盒|Axis-Aligned Bounding Box|AABB|沿世界或指定坐标轴对齐的盒形边界，常用于快速空间查询。|为石块查询附近投射物，先用AABB筛选再做形状检测。|madhav
实体组件系统|Entity Component System|ECS|以实体标识、组件数据和系统处理分离组织游戏对象与行为的架构。|位置和速度组件由运动系统批量更新，而非每个对象独立运行脚本。|madhav
命令模式|Command Pattern|命令设计模式|把操作及其参数表示为对象或记录，可用于排队、重放和撤销。|把玩家移动与按键请求记录成命令后交给回合逻辑。|pattern
观察者模式|Observer Pattern|订阅发布/Observer|对象发生变化时通知订阅者，降低直接依赖。|背包发生变化后通知任务和UI，避免背包模块维护两个界面。|pattern
竞态条件|Race Condition|竞争条件/竞态|结果依赖多个操作发生的时序，可能在并发下违反预期。|两个请求同时尝试领取余额不足的商品，需原子校验和扣除。|worker
工作线程|Worker Thread|后台工作线程|承担非主线程任务的执行线程；与主线程交换数据需考虑同步和平台限制。|在Web互动教材中让Worker运行大量蒙特卡洛样本，主界面仍可操作。|worker
序列化|Serialization|对象序列化|将数据转换为可保存、传输或恢复的表示，同时处理字段版本和格式。|把存档角色等级、物品ID写入文件，载入时转换回运行数据。|madhav
网络插值缓冲|Interpolation Buffer|实体插值缓冲|暂存网络状态，在稍早时间线上插值呈现，降低抖动但引入展示延迟。|敌人快照间隔50毫秒，客户端保留缓冲进行平滑移动。|madhav
玩法框架|Gameplay Framework|游戏玩法框架|组织游戏规则、玩家控制、角色实体及状态的基础类与协作方式，具体实现因引擎而异。|UE中用PlayerController处理输入，Pawn负责可控制实体，GameMode定义规则。|framework
游戏玩法效果|Gameplay Effect|GE|在UE GAS中描述对角色属性等施加的规则，可定义持续时间和修饰器。|中毒效果持续5秒，每秒按配置扣除生命。|gas
玩法标签|Gameplay Tag|Gameplay Tags|UE中以分层名称标记状态、能力或内容，便于查询与规则判断。|角色拥有 State.Stunned 标签时禁止发动主动技能。|gas
#美术与资产
基色贴图|Base Color Map|Albedo/漫反射基色|描述材质基础颜色；具体金属/漫反射含义取决于PBR工作流。|金属门基色不烘入动态光影，粗糙度控制反射清晰度。|gltf
环境遮蔽|Ambient Occlusion|AO贴图/AO|估计表面局部受周围几何遮挡后环境光减少的程度。|台阶缝隙保留轻微遮蔽信息，与实时阴影区分。|gltf
自发光贴图|Emissive Map|Emissive/发光贴图|描述表面哪些区域以自发光效果呈现及其颜色；不必然照亮周围。|终端屏幕使用自发光高亮，与场景灯光分开调试。|gltf
透明度遮罩|Opacity Mask|Alpha Mask/Alpha Cutout|依据纹理透明通道阈值决定像素是否绘制，不同于连续透明混合。|植物叶片用遮罩裁切轮廓而非每张叶子建复杂几何。|gltf
材质球参数|Material Parameter|材质参数|在材质实例或对应资源可变的粗糙度、颜色等数据。|同一门材质通过颜色和锈蚀参数制作不同场景版本。|gltf
UV第二通道|Secondary UV Channel|UV2/Lightmap UV|与主纹理UV独立的额外UV通道，可按目标引擎用于光照图或其他数据。|大型建筑主UV可重复，烘焙光照使用不重叠的第二通道。|fbx
贴图通道打包|Texture Channel Packing|ORM贴图/Mask Packing|将多个灰度信息装入一张纹理的不同颜色通道，需遵循项目通道约定。|按glTF材质约定以G通道保存粗糙度、B通道保存金属度。|gltf
纹理坐标原点|Texture Coordinate Origin|UV原点|约定纹理坐标的原点和方向，导出导入时可能需要转换。|不同工具对V方向处理不同，导入后用带箭头测试图核对。|gltf
形态目标|Morph Target|Blend Shape/混合形状|在基础网格上保存顶点变化，用权重控制表情或其他连续变形。|脸部用张口、闭眼形态目标在动画里组合对应表情。|fbx
骨骼参考姿势|Reference Pose|绑定姿势/Bind Pose/Rest Pose|用于定义骨骼和网格参考空间的基准姿势，具体含义依软件流程而异。|导入角色后检查参考姿势、骨骼方向及重定向动画是否正确。|fbx
动画根骨|Root Bone|根骨骼|骨骼层级的根节点，常用于统一角色整体变换或根运动。|把角色行走位移导出到约定的根骨，再在引擎决定取用方式。|fbx
动画片段|Animation Clip|动画序列/Animation Sequence|特定时间范围内的一组动画数据，可作为独立资源复用。|把角色待机、行走和轻攻击分别导出，按实际帧长检查。|fbx
骨骼影响数|Bone Influence Count|顶点骨骼影响数|单个网格顶点受多少骨骼权重影响；上限由引擎、平台和项目预算决定。|移动端角色检查手指和肩部权重，优化时避免超过项目约定上限。|fbx
网格法线平滑|Smoothing Groups|平滑组/法线平滑|控制相邻多边形视觉上平滑或呈硬边的法线关系。|机械箱边缘保留硬边，弧形扶手在分段间保持平滑。|fbx
顶点色|Vertex Color|Vertex Color Attribute|保存在顶点上的颜色数据，可用于遮罩、渐变或其他渲染参数。|给地面顶点绘制泥土遮罩，让着色器混合两种材质。|fbx
碰撞代理|Collision Proxy|简化碰撞网格/Collision Mesh|为物理查询使用的简化形状，不必与渲染模型完全一致。|椅子详细模型用几块简单盒或凸体表达可碰撞区域。|fbx
套件部件|Modular Kit Piece|模块套件/Kit Piece|按可拼接的尺寸、枢轴和接口设计的资产单位。|墙、门、角柱用统一网格尺度，关卡能快速拼装不留缝。|environment
资产元数据|Asset Metadata|资源元信息|描述资产来源、作者、版本或用途的结构化信息，不等同于模型本身。|在FBX导入元数据中读取作者、外包批次与验收标记。|meta
美术精修通次|Art Pass|美术通次/环境美术Pass|在布局可玩基础上按视觉目标完成多个美术制作或调整阶段。|灰盒通过尺度测试后，先做大形体和风格，再补材质、装饰、灯光。|artpass
素材资产ID|Asset GUID|Globally Unique Identifier/GUID|引擎用稳定标识引用资源，而非仅依赖人可读文件名；实现方式因引擎而异。|Unity移动纹理时保留配套meta文件，预制件仍能引用其原ID。|asset
纹理导入过滤|Texture Filter Mode|纹理过滤模式|决定像素或纹素之间采样的方式，影响清晰度与表现。|像素画选择符合画风的点采样，3D远处纹理另评估过滤方案。|asset
#项目管理
预制作|Pre-production|前期制作/Preproduction|正式规模化生产前验证体验、技术、资源及成本，形成可执行范围。|用垂直切片验证战斗、UI和资产速度，决定首版关卡数量。|lemar
全面制作|Full Production|正式制作/Production Phase|按已验证的方法扩展功能和内容，并持续集成及评审。|按已确认的敌人流程批量制作四种新敌人，每个都要达到验收。|lemar
产品待办列表|Product Backlog|PBL/产品Backlog|按价值与工作需要排序、持续更新的产品工作列表。|把撤离点Bug、下一地图和手柄适配列入待办，并不断排序。|scrum
迭代待办列表|Sprint Backlog|Sprint待办|Scrum团队针对迭代目标选择的产品工作和实现计划。|本轮目标是完整首章试玩，选择开门、拾取与相应测试工作。|scrum
迭代目标|Sprint Goal|Sprint目标|为单次迭代明确的共同目标，帮助团队调整实现计划而不丢失方向。|两周内让新玩家独立完成新手任务，非目标装饰延期。|scrum
产品目标|Product Goal|产品愿景目标|描述产品未来目标状态，作为长期规划和优先级依据。|小团队目标是可稳定完成一局的合作撤离原型，而非开放世界。|scrum
增量|Increment|可用增量|在以前成果基础上新增的可用产品成果，须达到共同完成定义。|集成的新关卡含可通关逻辑、关键反馈和通过的测试，不只是素材文件。|scrum
迭代评审|Sprint Review|迭代展示/Review|Scrum中检查本轮成果及进展，与利益相关者讨论调整。|演示实机房间流程，根据试玩意见修改后续待办。|scrum
迭代回顾|Sprint Retrospective|复盘会/Retro|团队检查工作方式并选择能提升质量和效率的改进措施。|发现资源提交过晚引起构建失败，下一轮提前半天做集成检查。|scrum
范围蔓延|Scope Creep|需求蔓延/范围膨胀|未正式评估成本和影响的新增范围持续扩大。|原本只有三种敌人，后续无排期就加变体、宠物和养成，制作被拖延。|irish
估算与预留|Estimate and Contingency|工期估算/预留时间|基于已知信息估计工时，同时为已识别的不确定性预留空间。|外包动画返工风险较高，排期留专门返修时间而非默认为当天完成。|irish
里程碑验收|Milestone Acceptance|里程碑审批/阶段验收|按预先约定的成果和质量条件检查某阶段，记录接受、退回或有条件接受。|垂直切片需能连续游玩十分钟并记录缺陷，不能仅靠演示视频。|irish
瓶颈资源|Resource Bottleneck|产能瓶颈|限制整个任务链实际产出速度的紧缺资源或环节。|只有一位技术美术能修角色导入，增加建模人员也不能缩短该环节。|irish
风险登记册|Risk Register|风险台账/风险清单|记录风险、触发条件、发生可能性、影响、责任人与应对的跟踪表。|跨平台构建不稳定列明负责人、验证截止日期和替代方案。|irish
利益相关者|Stakeholder|项目干系人|受项目决策或结果影响、能影响项目的人员或组织。|制作人、发行、技术负责人和目标平台方对阶段交付有不同需求。|irish
变更请求|Change Request|CR/需求变更单|提出修改基线需求的可追溯请求，需记录影响、批准和生效范围。|改单次攻击冷却时同步评估动画、网络、数值表及QA历史用例。|irish
#跨岗对接
交接清单|Handoff Checklist|对接清单/交付检查单|交付方和接收方共同确认文件、版本、输入、验证及缺失项的约定。|角色策划提供动作ID与判定时序，美术交动画，程序集成，QA核对失败用例。|gameres
依赖交付|Dependent Deliverable|前置交付/依赖项交付|下游开始特定工作前必须获得或确认的上游成果。|UI需等系统策划确认状态和文案字段后才能稳定实现。|irish
资源清单|Asset List|Asset Manifest/资产清单|记录所需资产ID、规格、状态、负责人及其引用关系的表或清单。|关卡列出门、箱、敌人和声音资源，每项关联用途及实际文件。|environment
需求追溯|Requirements Traceability|需求追踪/Traceability|把需求连接设计、实现、测试及变更，便于检查遗漏和影响。|功能ID F-014 对应配置项、UI状态、程序任务和 QA-014 验收用例。|gameres
功能负责人|Feature Owner|功能Owner|对功能目标、决策、协调与进度结果承担明确职责的人；项目可采用不同分工。|背包功能Owner组织策划、UI、客户端和QA确认容量变更。|irish
配置字段字典|Data Dictionary|字段字典/配置字典|描述字段名、类型、单位、默认值、约束、是否必填和用途的资料。|冷却字段使用秒、非负浮点，程序据此加载，策划和QA使用同一口径。|gameres
数据契约|Data Contract|数据合同|生产者与消费者就数据结构、语义、版本及质量条件达成的约定。|关卡触发事件确定 eventId、目标ID、时戳、错误状态和版本兼容。|gameres
事件命名规范|Event Naming Convention|事件字典|对程序、音频、UI等订阅的事件名称、参数及触发时机建立约定。|约定 Attack_Hit 仅在有效命中时发出，包含攻击者和目标ID，避免空挥播命中音。|gameres
坐标空间约定|Coordinate Space Convention|世界坐标/局部坐标规范|明确交付数据的坐标系、轴向、单位、原点和变换规则。|关卡交出生点时注明世界坐标与朝向；角色动作位移按局部轴解释。|fbx
角色规格表|Character Specification|角色规格/Character Sheet|约定尺寸、轮廓、骨骼、动画、碰撞等下游制作约束的文档。|角色表注明身高、根骨朝向、动画列表、武器插槽及预算。|fbx
动画事件表|Animation Event Sheet|动作事件需求表|记录动画关键事件名、时间点、参数和触发场景，供逻辑、特效与音频对接。|重攻击在命中窗开始发 AttackWindowOpen，效果和音效由结果事件触发。|notify
资源替换协议|Asset Replacement Contract|占位替换约定|明确临时资源换成正式资源时需保持的名称、接口、枢轴或行为。|灰盒门替换正式门时保留碰撞尺寸、交互点及动画调用约定。|blockout
界面状态表|UI State Matrix|界面状态矩阵|为交互组件列明正常、等待、错误、禁用等状态和转换条件。|商店购买按钮在余额不足显示原因，服务端确认前禁用再次提交。|gameres
文案键值|Localization Key|String ID/本地化键|使用稳定标识将文本与界面逻辑分离，允许语言独立维护。|错误码映射 shop.insufficient_currency，各语言翻译而不修改客户端脚本。|gameres
需求签收|Requirement Sign-off|需求确认/规格确认|接收方明确理解当前版本需求、范围和待确认项，并记录确认结果。|程序、美术、QA会签道具交互方案，未确定的失败动画标注后续决策日期。|irish
#研发工作流
设计简报|Design Brief|创意简报/设计任务书|说明目标、受众、限制、交付物和评价方法的短文档，用于启动工作。|在委托角色原画之前给出角色身份、世界观、镜头距离和交付形式。|full
假设验证回路|Hypothesis Validation Loop|验证闭环|以明确假设→原型或实验→收集证据→判断→修改的循环降低不确定性。|假设入口颜色能改善引路，灰盒A/B试玩后记录首次到达时间。|lemar
内部试玩|Internal Playtest|内部Playtest|开发团队或内部测试者在指定版本中游玩以发现问题和验证假设。|程序、美术和策划交换试玩新关卡，记录版本和观察现象。|full
外部试玩|External Playtest|外测/External Playtesting|让未参与制作的目标玩家按自然而非讲解方式操作，获得更独立的反馈。|找新玩家测试撤离教程，观察能否不看开发者提示完成任务。|full
原型废弃|Throwaway Prototype|一次性原型|专为验证一个问题制作、验证后不必进入正式工程的原型。|纸面道具合成证明策略可行后重写为可保存数据的正式系统。|lemar
第一可玩版|First Playable|可玩初版|团队定义的早期可运行版本，用于验证部分核心体验，不等同于完整垂直切片。|能走、攻击、完成一个小遭遇，不要求正式画面或全部内容。|lemar
功能冻结|Feature Freeze|特性冻结|为稳定生产或发布停止加入新的功能，例外需正式批准。|Beta前冻结新玩法，只允许修严重缺陷和已批准内容。|irish
内容冻结|Content Freeze|内容锁定|停止新增或大幅调整内容，以留出本地化、回归、发布准备时间。|所有任务文本和地图布局确定后，新增剧情要走变更评估。|irish
分支|Branch|Git分支/开发分支|指向提交历史中某位置的可移动引用，用来分离开发工作。|创建 feature/inventory 分支实现背包，验证后合入共享分支。|git
合并|Merge|Git合并|将不同历史的修改整合，必要时解决冲突。|美术和策划都改同一关卡，应先沟通、确认合并工具与目标布局。|git
合并冲突|Merge Conflict|版本冲突|版本管理系统无法自动决定不同修改如何整合时需要人工处理的情况。|两个分支改同一任务配置ID，负责策划确认应保留哪一条数据。|git
标签|Git Tag|版本标签/Tag|指向特定提交的标记，常用于标识可追溯的构建或发布版本。|试玩版本 v0.3.0 标签指向已验收提交，QA据此找回原始版本。|tag
导入预设|Import Preset|资源导入预设|针对一类资产复用的导入参数组合，避免不同成员重复手调。|角色动画模板规定单位、骨骼、压缩与导入内容，验收时核对。|godot
重新导入|Reimport|资产重导入|源资产更新后按导入规则重新生成引擎资源，同时检查引用和定制信息。|模型师修正墙的枢轴后，关卡验证已有实例仍正确位置。|godot
资源验证|Asset Validation|资产自动校验|根据项目自定义约束检测命名、模型数据、引用或导入参数的不符合项。|提交新地形前检查命名和贴图分辨率，并列出失败的文件。|unity
构建流水线|Build Pipeline|打包流水线/构建管线|从源代码与资产到可分发构建包的自动化步骤及依赖。|版本提交后校验数据、编译、导入资源、导出PC包并保存日志。|unity
构建冒烟检查|Smoke Test|冒烟测试|构建完成后短时间检查最核心功能是否正常，以决定是否进行详细测试。|启动游戏、进入主菜单、开新局、完成保存，失败就暂停全面QA。|automation
问题分诊|Bug Triage|缺陷分流/缺陷评审|对新缺陷核对证据、严重度、优先级、归属和修复版本。|把无法结算列最高修复优先级，字体边距问题安排后续。|irish
功能测试|Functional Test|功能验收测试|检查目标功能在实际环境中的输入、行为和输出，而非只孤立验证函数。|加载测试地图，角色拾取钥匙开门后记录任务状态是否正确。|automation
内容压力测试|Content Stress Test|资源压力测试|大规模加载或运行资产，检查崩溃、引用错误及资源压力。|自动遍历全部关卡并记录加载错误、内存峰值和蓝图编译问题。|automation
截图对比测试|Screenshot Comparison Test|图像回归/视觉回归|以基准画面和可接受差异条件发现不同版本间的非预期渲染变化。|固定摄像机、天气和分辨率截取战斗场景，人工复核超阈值差异。|automation
#规范与标准
资产前缀规范|Asset Prefix Convention|类型前缀/Asset Prefix|使用约定前缀识别不同资产类型；这是团队约定或引擎推荐，不是通用强制标准。|例：UE示例以 SM_ 标识静态网格、MI_ 标识材质实例。|naming
文件夹结构规范|Folder Structure Convention|目录规范/资源目录|明确资产、脚本、场景与共享内容在工程内的组织方式。|团队约定角色放 Characters，关卡放 Maps，第三方插件与自制资源区分。|naming
资产命名唯一性|Asset Name Uniqueness|命名冲突规则|在约定命名范围内让资源标识无歧义，便于查找和自动化处理。|两款门分别命名为 SM_Door_Industrial_A 和 SM_Door_Rusty_A，避免同名替换。|naming
尺度基准表|Metric Sheet|尺寸标尺/Metric Standards|对关卡可通行宽度、阶高、跳距等参数约定可测试的参考值。|先实测角色胶囊与跳跃距离，设计师据此调整门洞和平台间距。|metrics
导出轴向|Export Axis Convention|轴向规范/Up Axis|工具间导入导出时关于上轴、前轴和单位的明确约定。|用1米立方体和方向箭头检验DCC到引擎比例与朝向。|fbx
glTF|GL Transmission Format|glTF 2.0/GLB|Khronos维护的面向传输与运行时使用的3D资产开放格式规范；GLB是其二进制容器。|向Web模型预览器交付GLB，检查材质、纹理、网格等是否正确。|gltf
FBX|Filmbox|FBX格式|常见3D资产交换文件格式，可承载网格、骨骼、动画等内容；工具版本支持不同。|角色组从DCC导出带骨骼的FBX，按目标引擎导入选项验证。|fbx
纹理色彩空间|Texture Color Space|sRGB/Linear/线性纹理|明确纹理数据是否编码为sRGB以及渲染时如何转换；数值贴图通常按线性数据处理。|基色采用相应色彩编码，粗糙度不被错误的sRGB转换改变。|gltf
采样频率|Animation Sample Rate|动画采样率|每秒记录多少动画采样点；源帧率、导入设置和引擎运行不必相同。|动画交付前确认30或60采样率是本项目选择，核对攻击窗口及长度。|fbx
性能预算分配|Performance Budget Allocation|Budget Allocation|把总帧时间、内存或加载容量目标分配到各子系统并实测。|目标60FPS时单帧约16.67毫秒，但CPU/GPU预算需结合并行与实测。|madhav
资源验收规格|Asset Acceptance Specification|资源验收规范/Asset QA|对资产类型、格式、有效数据、视觉效果和目标平台预算定义可核验条件。|敌人模型验收包含贴图、碰撞、骨骼、命名、导入截图及实机检查。|fbx
验收条件|Acceptance Criteria|AC/验收标准|针对单项需求规定可判断通过或不通过的条件，与团队整体完成定义不同。|余额不足点击购买：库存和余额不变，显示指定错误提示。|done
入口条件|Definition of Ready|DoR/就绪条件|部分团队用来判断工作能否进入实施的约定；它不是Scrum Guide强制工件。|任务有范围、输入输出、依赖、负责人和可测试示例后才能排期。|done
验收情境|Given–When–Then|GWT/Given When Then|用前置条件、操作或事件、可观察结果表达可执行的验收例。|Given能源为1，When尝试维修需2，Then不扣能源且显示不足。|gameres
可访问性选项|Accessibility Options|辅助功能/可访问性设置|提供不同能力玩家可调整的信息、输入或表现方式，不等同于降低所有难度。|设置允许调字幕大小、关闭镜头抖动、修改输入与颜色提示。|access
按键重映射|Input Remapping|按键改绑/Key Remapping|让玩家按自身输入设备和偏好重新分配游戏操作。|允许攻击、冲刺和交互绑定不同按钮，提示文本随新绑定更新。|access
非色彩冗余提示|Redundant Non-color Cue|非颜色提示|重要信息除了颜色还用图形、文字、位置或声音等可辨识方式表达。|敌我标记同时有形状和文字，不只用红绿区别。|access
字幕可读性|Subtitle Readability|Caption Readability|确保玩家在不同场景中能看清字幕和必要声音信息。|字幕提供字号和背景设置，标明屏外说话者及关键声音事件。|access
`;
const v36AddedTerms=[];let v36Category='';
for(const line of v36TermText.trim().split('\n')){
 if(!line.trim())continue;if(line.startsWith('#')){v36Category=line.slice(1);continue}
 const [zh,en,a,definition,example,source]=line.split('|');const k=v30TermKey(zh);
 if(v30TermByZh.has(k))continue;const reference=v36TermSources[source];if(!reference)throw Error('Missing glossary source: '+source);
 const term={id:'v36-'+v36AddedTerms.length,zh,en,aliases:[...new Set([zh,en,...a.split('/')])],definition,example,category:v36Category,source:'v36-'+source,reference};
 v36AddedTerms.push(term);v30Terms.push(term);v30TermByZh.set(k,term);
}
// Correct obvious legacy categories and make cross-disciplinary topics discoverable by their primary use.
// Search always includes all entries regardless of category.
const v36Classify={
 '策划与玩法':'游戏设计文档 体验目标 设计假设 竞品分析 设计评审 需求拆解 技能设计 战斗手感 规则 玩法 胜负条件',
 '程序与架构':'面向对象 数据结构 对象引用 接口 代码审查 并发 数据库 状态快照 服务端权威 权威服务端',
 '美术与资产':'概念设计 三视图 角色身份 体块 高低模 资源命名 贴图集 材质实例 UV展开 拓扑布线 骨架 项目美术需求',
 '项目管理':'甘特图 工作分解结构 责任矩阵 职责矩阵 里程碑 项目范围 风险矩阵 风险缓解 版本计划 项目计划 估时偏差 关键路径 阻塞 任务依赖网络',
 '跨岗对接':'资产交接 对接协议 接口契约 交付物 核心交付 美术需求 表现同步 动画同步 动画参考 文件交换格式',
 '研发工作流':'导入管线 版本控制 提交 持续集成 构建 运行包 资产预算 制作阶段 垂直切片 原型验证 回归测试 发布候选',
 '规范与标准':'完成定义 尺度规范 质量目标 质量门槛 测试覆盖 配置模式 数据口径 验收 版权许可'
};
for(const [category,names] of Object.entries(v36Classify))for(const zh of names.split(' ')){const term=v30TermByZh.get(v30TermKey(zh));if(term)term.category=category}
v30ExtraTerms.push(...v36AddedTerms);
v30TitleLookup=null;
// A change is the modification itself; a change request is the tracked proposal. Keep both concepts distinct.
const v36LegacyChange=v30TermByZh.get(v30TermKey('变更'));
if(v36LegacyChange){v36LegacyChange.en='Change';v36LegacyChange.aliases=[...new Set(['变更','Change',...v36LegacyChange.aliases.filter(x=>x!=='Change Request')])];v36LegacyChange.definition='已经确认的需求、资产或计划发生修改；应同步受影响的文档、实现与验证。';v36LegacyChange.example='批准增加取消条件后，更新状态表、配置和回归用例；提出修改时另建变更请求。';v36LegacyChange.category='项目管理';v36LegacyChange.reference=v36TermSources.irish}
