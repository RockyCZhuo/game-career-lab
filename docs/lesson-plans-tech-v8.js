registerV8('客户端开发',`
项目与C++/C#基础＝Visual Studio/Rider新项目、Git init/commit~建可编译工程与忽略文件，确认版本和运行命令¦C++/C#变量类型、if/switch/for~实现属性修改与条件判断，验证0及非法输入¦函数参数/返回值、vector/List/Array~写数组查找和数据转换，提供正常/空数组结果¦IDE Build/Breakpoint/Watch~定位一个编译错误和一个逻辑错误，记录调用栈及修复
面向对象与数据结构＝class/struct/构造方法~建立角色实体与属性，画字段和方法关系¦vector/map/List/Dictionary、RAII或托管引用~选择合适容器并追踪对象获取、释放生命周期¦Interface/Component/组合~抽离攻击或移动成接口/组件，复用两个对象¦C++ assert或C# NUnit~对数据模块编写正常、重复、空数据和边界测试
游戏循环与时间＝UE Tick/Unity Update 与 FixedUpdate~拆解输入、模拟、物理、呈现的时间顺序¦DeltaTime/CharacterMovement或C# Time.deltaTime~实现帧率无关移动并在两种帧率复测¦Fixed timestep/accumulator~模拟不同更新速度及固定步长，记录步数与时间¦Profiler/Excel曲线~比较30/60fps相同时间内距离误差和表现
输入和移动＝UE Enhanced Input/Unity Input Actions~设置移动、跳跃和交互映射，验证设备/按键¦UE CharacterMovement或Unity Rigidbody/Controller~实现移动、转向、速度和加速度，仅改变一项参数验证¦UE Collision/Trace或Unity Collider/Raycast~实现跳跃、地面检测、碰撞和失败边界¦UE Spring Arm/Camera或Unity Cinemachine跟随~实现相机跟随、目标改变和遮挡，测试狭窄场景
状态和技能＝Enum、State Pattern/Blueprint状态机~实现Idle、Move、Attack、Hit、Dead状态及合法转换¦UE DataTable/Unity ScriptableObject~定义技能ID、目标、范围、冷却、资源和默认配置¦Timer/组件函数、资源验证~实现技能触发、消费、CD、结束和取消¦单元测试/PIE异常输入~测试重复释放、冷却中、资源不足、死亡和重置
AI和逻辑＝UE Blackboard/Behavior Tree或自建FSM~画巡逻、警戒、追击、攻击、返回五状态¦UE AI Perception/Unity触发器或Raycast~配置感知距离、视线、丢失条件和目标过滤¦BT Move To/Task/Attack或Unity NavMeshAgent~实现追击、攻击和冷却，记录事件顺序¦NavMesh可视化/日志~测试不可达路径、障碍、丢失目标和超时恢复
资源加载＝UE Content Browser/Asset Manager或Unity Addressables~定义资源目录、ID、依赖、引用与版本¦UE Async Load Asset/Unity Addressables.LoadAssetAsync~异步加载一个资源并设置完成/失败回调¦Soft Reference/Release、内存Profiler~验证加载、使用、释放生命周期与引用泄漏¦失败回调/Try-Catch、日志~模拟资源缺失、异步取消和重复请求，提供占位
内存与性能＝UE Insights/Memory或Unity Profiler Memory~记录相同场景的分配、GC和帧时间基线¦对象池Pool/Get/Release或自定义队列~实现复用子弹/特效实例，测试多次生命周期¦Profiler Timeline/CPU热点~定位每帧高频函数、分配或重复查找¦同条件Profiler复测~比较分配、帧时间、对象数并验证结果一致
网络基础＝UE Replication/Net Mode或Unity网络框架~区分客户端表现和服务端权威，画消息时序¦UE PIE多玩家/Listen Server~本地启动服务器和两客户端，确认连接与角色归属¦Replicated属性/OnRep/RPC或框架同步事件~同步一个权威状态、校验无效客户端请求¦UE Network Emulation/模拟延迟丢包~测试网络异常、重连或重复操作，记录差异
UI和数据＝UE UMG/Unity Canvas、Widget/Prefab~搭最小HUD与菜单、返回路线¦Blueprint Bind/Dispatcher或C# UnityEvent~将资源、状态变化同步到UI；避免每帧无效绑定¦UE SaveGame/DataTable或JSON序列化~保存配置和局部数据，检查默认值¦离线/损坏数据/加载失败测试~模拟缺字段、错误版本、重复保存，提供恢复提示
工程化与回归＝Git branch/commit/diff与PR评审~建立小功能分支，提供可复现提交并基于diff审查¦NUnit/Automation Test、assert~编写核心移动、技能和配置用例¦CI脚本/UE Build/Unity命令行Build~自动编译、测试、打包，保留失败退出码¦版本Build与回归清单~在干净配置运行包，记录与前版本的功能差异
技术答辩＝源码注释/格式化、Git历史~整理模块、接口和个人贡献，删除无用代码¦README依赖/构建/运行/测试步骤~保证同伴按步骤从零运行，不包含凭据¦OBS运行和IDE关键代码录制~展示正常、异常和性能证据¦PPT架构与决策表~说明设计取舍、复杂度、限制、测试和后续方向
`);
registerV8('服务端开发',`
语言与服务基础＝Go module或Java Maven/C++ CMake、Git~搭最小服务端工程，运行监听示例及版本日志¦Go goroutine/channel或Java Executor/线程~演示并发任务和等待、区分阻塞和异步¦环境变量/配置文件与启动脚本~分离端口、日志级别和本地测试配置，不含密钥¦IDE断点/结构化logger~记录请求ID、时间、错误和调用路径
网络通信＝TCP socket/HTTP request与时序图~分别演示连接和请求响应，说明消息边界¦JSON/Protobuf字段定义、版本和序列号~设计消息类型、ID、长度、校验和错误响应¦socket/read-write或WebSocket/心跳定时器~实现连接、Ping/Pong、超时并释放资源¦超时/断线模拟、日志~测试断线、重连、半包或错误消息；记录可复现结果
游戏会话＝房间状态枚举/状态机~定义空闲、等待、游戏中、结束和销毁状态¦会话ID/token模拟、服务端校验~实现登录会话及无效或过期ID处理（本地）¦房间集合/服务端接口~创建、加入、离开并限制容量，保证原子更新¦单元/集成测试~检查最后玩家离开、重复加入和异常断开
权威状态与同步＝服务端权威状态、消息协议图~区分客户端请求、服务端验证、状态广播和纠正¦固定步长/Tick Loop、输入队列~在服务端更新最小游戏状态并校验输入¦状态快照/序列号/RPC或自定义协议~向两个本地客户端广播状态，避免旧快照覆盖¦网络延迟/丢包/乱序模拟~对照客户端显示与权威状态，记录恢复时间
并发控制＝Go race detector/Java线程分析、共享数据图~识别房间、玩家数据、队列中的竞争与锁粒度¦Go channel/缓冲或BlockingQueue~建立消息队列、消费者、背压和停止机制¦mutex/锁/原子操作~实现共享计数或房间容量线程安全，模拟竞争¦k6/JMeter/本地并发请求~记录并发数、错误率、吞吐与竞态，复测
数据库＝SQL CREATE TABLE/PK/FK/ER图~设计玩家、背包、会话三表与索引¦SQL SELECT/INSERT/UPDATE、参数化查询~实现读取与写入接口，避免拼接输入¦事务BEGIN/COMMIT/ROLLBACK、Redis缓存策略~实现一次资源变更的原子写入与错误回滚¦测试事务失败/断开/重复请求~验证一致性、丢数据防护和缓存状态
匹配与排行＝队列条件/Excel规则矩阵~定义等级或分数差、等待时间、取消条件¦Go/Java队列与匹配函数、超时器~实现排队、按规则撮合及超时退出¦Redis Sorted Set ZADD/ZREVRANGE或SQL ORDER BY~实现分数排行、同分规则和分页¦请求ID/幂等键、测试重试~模拟重复入队、重复积分提交，确保只执行一次
安全与输入验证＝服务端校验/威胁模型~列非法值、超长消息、越权、重复请求等输入风险¦Token Bucket/Rate Limit中间件~在本地实现请求速率限制并记录拒绝原因¦Schema/类型范围检查、参数化查询~校验字段、长度、范围和权限，提供错误码¦序列号/幂等键/顺序测试~模拟乱序、重放和重复提交，验证状态无异常
部署与监控＝Dockerfile/Compose本地容器~封装服务与本地数据库配置，定义端口和依赖¦健康检查HTTP /health/HEALTHCHECK~提供就绪、存活与失败状态，不泄露敏感信息¦结构化日志/指标计数/本地看板~记录请求率、错误、延迟、连接数和资源占用¦Docker restart/模拟故障~模拟服务或依赖停止并恢复，验证会话/数据
负载和性能＝k6脚本/JMeter线程组和请求参数~定义模拟客户端数量、场景、时长和停止条件¦k6 percentile/吞吐/错误率~记录p50/p95、QPS、资源和错误基线¦CPU/内存/数据库慢查询或Go pprof~定位队列、锁、CPU或查询热点¦缓存/队列/索引优化后复测~相同输入比较吞吐和延迟，校验正确性
端到端联调＝UE/Unity本地客户端与协议接口~接入登录、房间连接及状态显示，保留日志¦两客户端与服务端Trace~同时执行回合或操作，验证状态一致和权限¦重连/会话恢复逻辑~模拟断线并重连，恢复正确房间和状态¦端到端异常用例与录像~串测无效消息、重复加入、断线和释放，写缺陷
交付与答辩＝README协议/架构图和配置说明~整理服务边界、接口、数据流和异常响应¦Docker Compose/启动脚本与测试数据~发布可本地复现包，不包含真实凭证或用户数据¦OBS多窗口录制~展示两个客户端、服务端日志、网络异常恢复¦PPT性能和并发取舍~呈现架构、同步、事务、压测及限制
`);
registerV8('引擎/工具开发',`
C++工程基础＝CMakeLists.txt/IDE Build/Git~配置源文件、目标、依赖和Debug/Release，编译小项目¦C++ RAII/unique_ptr/shared_ptr与生命周期~实现资源自动释放样例，检查所有权和泄漏¦vector/map/template/迭代器~建立类型安全容器模块，比较查找/遍历复杂度¦CTest/assert/单元测试框架~对资源、边界和容器编写可自动执行测试
游戏引擎架构＝Draw.io模块接口/C++依赖图~分输入、世界、渲染、资源、脚本等边界与消息¦C++实体组件/UE ActorComponent~实现一个实体组件系统或插件内组件复用¦构造/初始化/Update/销毁时序~定义生命周期与依赖加载顺序，画时序图¦日志/单元测试/加载卸载~测试重复加载、空资源、顺序错误和销毁
图形数学＝C++/Python向量矩阵运算~实现点乘、叉乘、归一化与矩阵乘并核对手算¦Transform矩阵/Object-World坐标~将局部点变换到世界/视图，验证逆变换¦Perspective/Orthographic投影与相机~实现或可视化投影，展示焦距、近平面与坐标¦assert/浮点误差容忍~检验零向量、退化矩阵和精度，说明限制
渲染基础＝C++/HLSL渲染管线图、UE可视化~明确顶点处理、光栅、片元、深度和输出¦OpenGL/UE网格顶点、Index Buffer、Material~创建简单网格与材质，渲染并核验属性¦Texture Sampling/UV/Mipmap~调纹理采样、Wrap/Filter，比较距离变化¦RenderDoc/Frame Debugger~捕获一次帧并识别绘制调用与状态
引擎扩展＝UE Plugins/New Plugin/Build.cs~创建可加载插件模块，定义依赖及入口¦UE C++ Actor Component/UCLASS属性~实现自定义组件和可编辑参数，示例复用¦UE Editor Command/Menu入口~注册工具按钮及命令，支持所选对象¦UE Output Log/插件启停测试~验证加载、卸载、缺依赖及重启
数据与资产管线＝CSV/JSON Schema、UE资产类型~制定字段、类型、ID、路径、版本和验证规则¦Python Asset Registry/UE导入API~从测试目录批量导入网格或配置，记录成功失败¦Python校验/异常捕获~检查错误格式、缺字段、丢资源并输出报告¦Asset Registry/文件统计与CSV输出~生成资源索引，含类型、尺寸、依赖和错误
编辑器工具＝Draw.io用户流程/耗时基线~找重复操作，定义输入、输出、回滚和目标¦UE Slate或Editor Utility Widget/Python UI~搭参数、预览、执行、结果面板¦UE资产API/Python批处理函数~在测试副本实现批量命名、导入或校验¦Undo Transaction/Dry Run、错误提示~验证重名、空选择、部分失败及撤销
程序化生产＝UE PCG Graph/Python参数空间~定义尺寸、密度、坡度、约束和默认种子¦PCG Points/Spline/Static Mesh Spawner或算法~从输入规则生成布局或资产，比较参数变化¦random.seed/PCG Seed~固定种子复现完全一致结果，切换种子产生变体¦碰撞检测/边界与重复统计~检查越界、重叠、间距及生成成本
性能诊断＝Unreal Insights Trace/Session、RenderDoc Capture~采相同场景的帧时间和事件基线¦Insights Timing Tracks/CPU/GPU视图~定位线程、Pass、内存或Draw Call瓶颈¦C++数据布局/缓存/渲染批次调整~做一项小改动，保持正确性并写原因¦相同环境多次性能复测~比较均值、分位数和功能，说明设备与误差
构建与CI＝CMake Preset/Jenkins或CI配置~定义构建目标、依赖缓存和Debug/Release¦CTest自动测试流水线~执行测试、保存日志和失败退出码¦CI失败/回滚到已知提交~模拟编译错误，定位并恢复发布基线¦打包脚本/Artifact~输出可运行包、版本号、依赖和校验清单
兼容性和维护＝UE版本/编译器/依赖矩阵~记录最低和目标版本及插件兼容需求¦异常输入/资源缺失/C++日志~处理失效指针、缺资产与版本差异¦README API说明/最小示例~记录接口、输入输出、默认值、依赖和错误¦升级前后回归/CI~在两个支持的版本或配置测试核心功能
项目交付＝Git源代码/忽略目录和许可证~清理生成文件、测试数据和依赖说明¦README安装、生命周期与示例~提供可复现构建/启用/使用及故障排查¦OBS工具操作与耗时对照~演示输入、预览、执行、结果、错误及回滚¦PPT架构/性能/维护取舍~解释用户价值、技术设计、效率数据和限制
`);
registerV8('QA测试',`
需求与风险＝Excel需求ID/测试矩阵、Jira需求关联~从游戏功能拆10条可测需求，链接风险和用例¦Excel影响×概率矩阵~识别保存、网络、购买模拟、输入、性能等高风险边界¦Excel覆盖矩阵/Test Plan~按冒烟、功能、兼容、回归确定覆盖和优先顺序¦Excel验收字段/Jira验收条件~列通过、失败、阻塞与发布门槛，明确未测事项
用例设计＝Excel等价类划分/合法非法值~为技能或输入参数写正常和非法类别用例¦边界值分析/参数化用例~覆盖最小前后、最大前后、零及空值¦Draw.io状态图/测试状态转换~覆盖状态进入、退出、异常转换与重置¦TestRail/Jira优先级和覆盖追踪~把用例映射需求、风险、测试数据、执行顺序
缺陷复现＝UE/Unity最小测试场景、版本/设备字段~精简到可重复触发缺陷的操作和初始状态¦Excel/Jira Steps, Expected, Actual~写有序操作、预期、实际及发生频率¦OBS录屏、引擎日志/时间戳~对齐录像、日志、崩溃信息并避免私人数据¦Jira Severity/Priority/附件~描述影响范围、严重度、优先级理由及复现场景
回归与版本＝Jira版本/筛选、高风险用例清单~列变更功能、关联风险、构建和执行顺序¦UE/Unity运行版本、TestRail结果~执行关键冒烟、主流程、异常用例，保存证据¦Jira修复状态/版本对照~复现旧问题、验证新版本并运行相关回归¦Excel透视表/覆盖矩阵~统计重复、遗漏、阻塞和未测，给出剩余风险
自动化入门＝Python Pytest assert/fixture~写可重复断言，区分准备、执行和清理¦Postman本地API/JSON断言~测试合法、非法字段、状态码和响应结构¦Pytest参数化/批量执行、JUnit报告~批量执行不同输入，输出通过与失败详情¦测试日志/Exit Code/排查~定位失败的实际/预期差异与环境问题，保留日志
质量评审＝Excel图表/缺陷状态和严重度指标~建立通过率、未关闭问题、失败率及覆盖看板¦透视表/趋势折线~观察缺陷新增与关闭、重开和严重度，避免误读¦风险矩阵/发布门槛~根据未关闭高风险与覆盖证据提出发布建议¦PPT/Excel案例页~组织需求、用例、缺陷、回归、数据和限制
`);
registerV8('游戏音频',`
声音定位＝Reaper音轨/Solo、PureRef参考记录~拆动作前、中、后和环境声，标情绪及可读性目标¦Excel声音事件ID、触发与优先级~列交互、战斗、UI、环境、音乐类别及起止¦Excel授权来源/DAW素材管理~区分自录、开放和授权素材，记录规范与限制¦Reaper标记/声场风格板~定空间、响度层级、音色关键词和避免遮盖的规则
采集与剪辑＝DAW录音输入/电平、Sample Rate~录制3种基础素材，避免削波，保存未处理源¦Reaper Split/Trim/Fade、Noise Reduction~清除噪音和点击声，保留自然尾音¦Reaper多轨/Layer/Item Gain~叠2–3种音源做一组碰撞或反馈音，标各轨用途¦Reaper渲染Region/AB试听~做两种时长/音色变体，保持可比响度
反馈音效＝Reaper Marker/EQ/多轨~把预备、冲击和尾音分轨，校准攻击时间点¦DAW短音剪辑/音高调整~制作确认、取消、错误三种UI音效，区别语义¦Reaper环境轨/循环及声像~制作一段环境底噪及局部声源，避免突兀接缝¦Reaper Peak/RMS/Compressor~检查动态范围、削波和频段遮盖，留混音对照
混音与空间＝Reaper EQ频谱/High Pass/Low Pass~分配低中高频，减少主体与环境冲突¦Reaper轨道增益/Compressor/Bus~混合多轨并比较处理前后响度和动态¦Wwise 3D Positioning/Attenuation或FMOD Distance~定义近远衰减、声像及参考距离¦Wwise Occlusion/FMOD参数或引擎遮挡测试~模拟墙体/距离，检查听感与可理解性
音乐与循环＝DAW节拍网格、MIDI/音轨~制作8小节主题乐句，选节奏和情绪¦Reaper Loop/交叉淡化/零交叉检查~制作长度和衔接一致的无缝循环¦Wwise Interactive Music/State或FMOD Transition~配置探索/战斗两段动态音乐及过渡条件¦DAW/中间件试听不同切换点~比较同步、延迟、乐句完整和突变
中间件事件＝Wwise Event/Play/Stop或FMOD Event Timeline~建一次播放和停止事件，试听并命名¦Wwise Random Container/FMOD Multi Instrument~设置随机样本/音高、音量范围，限制重复¦Wwise RTPC/FMOD Parameter~用速度或距离驱动音量/滤波，并标最小最大值¦Wwise/FMOD Profiler与试听~测试默认值、0、最大和连续变化，检查削波
引擎集成＝Wwise SoundBank生成/UE插件或Unity包~导入银行或FMOD Bank、核对版本和依赖¦UE Blueprint事件/Wwise PostEvent或FMOD Event Emitter~按交互和状态绑定音效，验证不会重复播¦UE/Unity Audio Listener、3D事件和位置~创建可移动声源，验证距离、方向和环境¦Stop/切换/销毁事件和PIE回归~检查暂停、死亡、切换场景、循环结束无残留
听感与交付＝匿名试听表、OBS同场景录制~测试清晰度、方向感、反馈时点和遮盖¦DAW EQ/混音/中间件事件参数~依据观察修一处频段、音量或触发，重新试听¦DAW源工程/WAV、Bank、素材许可和README~整理事件索引、参数、源文件和导出规格¦OBS互动音频录制与案例页~展示事件触发、参数渐变、动态音乐及迭代证据
`);
registerV8('CG/过场动画',`
剧本与目标＝Word剧本字段/Figma情绪板~明确15–30秒片段叙事目标、角色、地点和结局¦Word冲突/情绪节拍表~拆起因、冲突、转折和收束，标每拍情绪变化¦Excel行动表/Storyboarder备注~将角色目标落实为可见动作、道具及视线¦Excel镜头时长/总时长公式~给关键行为分配秒数，限制镜头数量
分镜＝Storyboarder画板/Photoshop图层~绘出6–8格镜头，标动作、景别、方向¦Storyboarder shot size/Camera标记~根据需要选择远中近景和信息顺序¦Photoshop轴线/构图参考线~标180度轴线、视线和运动方向¦分镜顺序预览/修改稿~检查镜头衔接、空间一致、重复信息
Animatic＝DaVinci/Premiere Media Import、Timeline~把分镜按叙事顺序导入时间线，统一帧率¦Timeline Trim/Duration/Marker~调整镜头长度、节奏、转折和停顿¦Audio Track/Scratch Audio~添加合法占位对白和动作声音，标同步点¦预览/同伴观察记录~测试无解释时故事是否清晰，修剪一处
场景与机位＝UE Modeling Mode/Basic Shapes/Level~搭可编辑灰模和角色标尺，保证动线¦UE Cine Camera Actor焦距/Transform~建立三个机位，标高度、视角和构图焦点¦UE Sequencer Camera Cuts/Transform Track~设置切镜及摄影机路径，验证视觉连续¦UE PIE或Sequencer预览、固定轴线~检查行进方向、视线和遮挡是否连贯
角色表演＝Maya/UE Control Rig关键Pose~制作表演起势、转折、结束Pose，与分镜对照¦Maya Set Key/UE Animation Track~完成角色动作曲线或动画轨，锁定时间¦Control Rig/手势和头部视线~调整目光、手势和停顿，体现角色动机¦Playblast/Sequencer Preview~对比节拍、角色动作和镜头起止帧
镜头动画＝Sequencer Transform Track/Keyframe~制作推拉、摇移或跟随镜头，检查速度¦Cine Camera Focal Length/Aperture/Focus Distance~改变焦距和景深，保持主体可读¦Camera Cuts/关键帧插值~配置切换、过渡和相机位置，检查叙事连贯¦Sequencer Preview/场景碰撞~检查穿模、跳变、晃动、遮挡及错误聚焦
灯光和材质＝UE Key/Fill/Rim灯位、环境光~按角色焦点和空间布置主辅光¦UE Light Temperature、Post Process Color Grading~调整氛围色温、色调与明暗¦UE Material Instance/PBR节点~制作重点道具或人物材质，测试光照响应¦UE固定机位Lumen/预览渲染~比较两套光照或材质，查反射、阴影与曝光
剪辑与音频＝DaVinci Edit/Trim/Ripple、时间码~按动作连续与节奏剪切镜头¦Reaper/DaVinci Fairlight录制与音轨~制作占位对白、动作音和环境音，保留许可¦Fairlight音画波形/Marker/EQ~对齐发声、动作和剪辑点，检查动态¦DaVinci复制时间线/Version对照~制作两种剪辑节奏并记录观众反馈
实时渲染与性能＝UE Movie Render Queue Output/帧范围/分辨率~制定低成本预览与最终渲染参数¦UE Stat GPU/Insights及资产检查~检查资源依赖、帧耗与纹理预算¦MRQ Anti-Aliasing、Shadow/Temporal Sample~比较颗粒、阴影、闪烁和时间成本¦MRQ测试输出/DaVinci预览~输出短测试片，确认帧率、时长、色彩和音轨
交付＝MRQ final/DaVinci Deliver~渲染完整原创短片，核对分辨率、帧率与声道¦源工程/分镜/素材许可/README~整理项目、镜头、资产和工作版本¦OBS分镜→灰模→成片对照~展示制作过程、关键镜头与迭代¦PPT镜头决策/个人贡献~解释叙事意图、镜头、动作、光色、性能和不足
`);

registerV8('游戏数据分析',`
指标与口径＝Excel指标字典/SQL字段列表~为DAU、D1/D7留存、付费率和ARPU写定义、分子分母¦Excel时间窗口/日期函数、SQL DATE~区分自然日与滚动窗口、跨时区和新老用户¦SQL CREATE TABLE/事件名及user_id~定义用户与事件表、唯一键、时间、属性及重复事件¦SQL COUNT DISTINCT/NULL、Excel质量检查~发现重复、缺失、异常日期和口径不一致
SQL基础＝SQL CREATE TABLE/INSERT、样例数据~建立用户及事件两表，包含重复、缺值测试行¦SELECT/WHERE/GROUP BY/HAVING~查询日期、事件与人数，按维度聚合并手算核对¦JOIN/CTE/ROW_NUMBER/LAG~计算首次登录、用户行为路径和次日留存，检查多对多¦COUNT DISTINCT/IS NULL/反连接~核验重复、空值、未匹配记录和总量
数据清洗＝Pandas read_csv/dtypes/to_datetime~载入合法模拟日志，统一类型、时区和列名¦isna/drop_duplicates/value_counts~标记缺失、重复、非法和极端值，记录处理策略¦Pandas groupby/merge/agg~构造用户特征：会话数、活跃天、完成步数、渠道¦Python函数/Notebook、固定输入~将清洗步骤封装并保存原始→清洗→特征数据、运行说明
留存与漏斗＝SQL CTE/日期差/COUNT DISTINCT~按首日注册队列计算D1/D7留存，明确分母¦Pandas groupby/pivot_table或SQL Cohort~按新老用户或首日队列生成留存矩阵¦SQL条件聚合/事件时间顺序~计算曝光→进入→完成等3步漏斗，去重并处理顺序¦Excel漏斗图/分群对照~找主要流失环节、按人群验证差异并列解释限制
付费与渠道＝SQL聚合收入、distinct payer~区分总收入、付费人数、活跃人数及退款规则¦Excel公式/SQL分组，ARPU/ARPPU~计算各组人均收入与付费率，处理0分母¦Excel成本/CPA/CAC留存等字段~对模拟渠道预算、获客人数和转化口径做汇总¦SQL/Excel透视表与比较图~比较渠道质量、成本、留存和收入，不把相关性当因果
实验设计＝Excel假设表/主指标与护栏~为一个功能改动写明确假设、主指标、控制变量¦Python random分流/实验ID、样本估算假设~设计实验组和对照组、随机种子、观察窗口¦Python统计描述/比例差及置信区间示例~计算组间差、样本数和不确定性，不夸大显著¦Pandas分群检查/护栏对照~检查分流不均、样本偏差、重复曝光和副作用
可视化与报告＝Power BI页面线框/信息层级~确定看板核心问题、指标卡、趋势、分群和过滤¦Power Query导入/关系模型/DAX measure~连接用户事件与指标表，验证汇总口径¦Power BI slicer/图表/交互过滤~制作渠道、日期、用户分层可交互看板¦PPT结论段/可追溯图表~解释异常、证据、假设、限制和下一步验证
教研实战＝Jupyter Notebook/SQL脚本/固定数据~从原始模拟数据重跑清洗、聚合和图表，检查一致¦Excel/README数据字典、口径和来源~记录每列含义、单位、样本限制和处理规则¦PPT分析叙事/指标图~以业务问题、方法、发现和行动建议汇报¦PPT后续测试与验收~提出具备指标、样本、期限、护栏的下一步验证计划
`);
registerV8('运营/发行',`
产品与用户＝Excel人群标签/Figma画像卡~界定产品品类、核心价值、玩家阶段和需求情境¦Excel竞品对照/公开来源~比较3个同类产品卖点、渠道、活动与差异¦Excel分层/用户旅程~划分新手、活跃、回流等群体，标触点和任务¦Draw.io指标树/Excel目标字段~从产品目标拆活跃、回流、转化等指标及口径
版本与活动＝Excel版本目标/计划表~定义版本阶段、核心受众、内容和成功标准¦Figma/Draw.io活动循环~设计入口、任务、奖励、频率、限制和反馈闭环¦Excel活动配置/规则与奖励表~规定日程、任务ID、奖品、领取条件和异常¦Excel边界用例/资源预算~检查重复、活动过期、资源过量、错时区和公平
市场与内容＝Excel竞品卖点/定位分析~提炼三项可证实产品卖点和受众价值¦Canva/Photoshop画板、尺寸与视觉层级~制作对应两个渠道的原创海报或短视频分镜¦Excel内容日历、Publish日期与目标~规划一周内容主题、渠道、素材、责任及目的¦Figma评审表/渠道受众对比~依据目标受众、平台规格和可读性修订样稿
用户与社区＝Excel用户标签/分群逻辑~以行为、活跃、需求分群，避免收集隐私¦Figma用户反馈流程、Excel工单字段~设计反馈、记录、分类、跟进及闭环¦社区活动方案/日历与规则~设计一个可执行社区活动，列流程、内容和评价¦Excel风险矩阵/应对模板~建立典型舆情分类、升级路径、事实核查与回复原则
投放与数据＝Excel CTR/CVR/CPA公式~使用模拟曝光、点击、转化数据计算指标，写分母¦Excel预算分配/SUMIF/时间计划~分配模拟渠道预算，设置成本上限、试验和复盘¦Excel A/B素材矩阵/分流规则~设计两个变量可控素材，主指标、护栏和样本¦Excel透视表/SQL聚合看板~比较渠道成本、留存和转化，注明归因与数据限制
交付与复盘＝Excel/PPT结果总结和指标表~汇总模拟活动目标、实际、成本和反馈证据¦Excel偏差分析/对照矩阵~找预算、时间、用户与产品偏差，区分事实假设¦版本迭代行动表/负责人和复核日~提出优先级、责任、时间、指标及下一轮验证¦PPT运营案例/作品页~展示产品理解、活动、渠道、数据、复盘和决策
`);
registerV8('项目管理',`
项目目标和约束＝Notion项目简报/ExcelSMART目标字段~写范围、目标、验收、非目标、时间、人力和风险¦Excel里程碑/日期/前置依赖~定义原型、垂直切片、可玩版本的里程碑与通过条件¦Excel资源容量/依赖图~记录策划、程序、美术、测试的可用产能与交接约束¦Jira验收条件/Notion Checklist~为任务与里程碑写完成定义、证据和审批人
工作分解和排期＝Excel WBS编码、Jira Epic/Story/Task~将小型项目拆成可衡量工作包和10项任务¦Excel三点估时或Story Point~记录乐观、常规、悲观时间及假设，并校验容量¦Jira Issue Links/Draw.io依赖~标前置、阻塞、并行关系及关键依赖¦Excel甘特图/Jira Sprint~安排版本、里程碑、责任和缓冲；注明动态更新
风险与进度＝Excel Risk Register/Jira标签~识别技术、范围、人力、品质与外部依赖风险¦Excel概率×影响矩阵~为风险分等级、触发指标和监控频率¦Excel缓解措施/责任人/截止日~写预防、应急、回退措施、负责人¦Jira变更记录/甘特修改~模拟新增需求或延期，评估关键路径、范围和质量影响
沟通和协作＝Excel RACI责任分工~为6–8项跨岗任务定义执行、负责、咨询及知会¦Notion会议模板/Jira更新~设计每日同步、周会、评审时间及决策记录¦Jira Blocked/依赖链接、升级机制~标阻塞原因、影响、责任、下一步和预期解除¦Notion决策日志/版本~记录备选、依据、决策人、影响范围和复核
变更与质量＝Jira Change Request/Excel影响矩阵~估算变更成本、工期、范围和风险，记录审批¦Jira DoD/测试与质量门槛~定义可玩构建、测试通过、素材许可、阻塞关闭¦Jira Defect/回归看板、Excel透视~跟踪缺陷状态、严重度、构建和回归结果¦发布检查清单/演练~模拟版本发布、验收、回滚与通知路径
复盘与交付＝Notion里程碑证据/Git版本与交接包~整理范围、任务、阶段、验收及交付记录¦Excel计划/实际工时和进度差~计算估时偏差，分析原因而非归责¦Notion改善计划/目标日期~提出三项可测行动、责任人、截止及验收¦PPT风险决策案例/汇报~解释范围、计划、协作、风险、变化、交付和改进
`);
