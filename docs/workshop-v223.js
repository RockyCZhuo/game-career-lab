// Presentation labels are separate from the curriculum keys used by bookmarks and essays.
const course223=(()=>{
 const edits={"0||解读目标岗位与职级":{"name":"读懂岗位职责与职级要求","en":"Job Responsibilities and Levels"},"0||从真实JD提取必需和加分项":{"name":"从招聘 JD 中区分必备条件与加分项","en":"Job Requirements"},"0||识别核心玩法动词":{"name":"从玩家操作中找出核心动词，画出玩法循环","en":"Core Gameplay Loop","sample":"按能量、矿石、积分的顺序记账。从（4，0，0）开始，采集后是（3，2，0），加工后是（3，0，3），充能后是（6，0，1）。此时又能采集。","operation":"从零矿石开始先试加工，再改成先采集。在哪一步，玩家多了一个可选动作？","core":"在纸上画出能量、矿石、积分三列。每做一个动作就写一行，把消耗与获得的资源分别圈出来。沿着充能后的能量往回看，下一次采集就接上了。"},"0||评估选择反馈及挑战":{"name":"评估玩家选择、反馈与挑战","en":"Choice and Feedback"},"0||区分构思预制作正式制作":{"name":"区分构思、预制作与正式制作","en":"Production Stages"},"0||认识场景实体和资源":{"name":"识别场景中的实体和资源","en":"Entities and Assets"},"0||执行盲测和记录":{"name":"组织无提示试玩并记录玩家行为","en":"Blind Playtesting"},"0||计算留存转化等指标":{"name":"用模拟数据计算留存率和转化率","en":"Retention and Conversion"},"0||建立JD技能与作品映射":{"name":"对照招聘要求，找出能证明能力的作品","en":"Evidence Mapping"},"0||组织作品集故事":{"name":"用问题、决策和结果组织作品集","en":"Portfolio Storytelling"},"1||制作体验与规则简报":{"name":"用一页 GDD 说明体验目标和玩法规则","en":"One-Page Game Design Document"},"1||创建测试场景及Actor":{"name":"创建测试场景并放置 Actor","en":"Scene and Actor"},"1||检查异常和重置":{"name":"测试异常输入和重置逻辑","en":"Reset Testing"},"2|系统策划|玩家交互循环与核心循环":{"name":"从一次维修操作画到完整的玩法循环","en":"Interaction and Core Loops","input":"打开上一课的一页简报，先画一张订单卡和一张库存卡。写下本课约定，库存满 5 件就能维修，维修扣 5 件，结算得 10 金币。用纸卡推演即可。"},"2|系统策划|资源流量、存量和经济瓶颈":{"name":"比较资源流量与库存，找出经济瓶颈","en":"Stocks and Flows"},"2|数值策划|建立攻击间隔、技能频率和战斗时长TTK":{"name":"用攻击间隔和技能频率估算击败时间","en":"Time to Kill"},"2|数值策划|基于成长标杆生成敌人强度和PVE难度":{"name":"从成长基准推算敌人强度与 PvE 难度","en":"PvE Difficulty Scaling"},"2|数值策划|做可视化差异分析、调参回归和模块化验证":{"name":"比较调参前后的差异，逐模块复测","en":"Parameter Regression Testing"},"2|战斗与玩法策划|提炼最小玩法动词":{"name":"从雾港通行记录提炼最小玩法动词","en":"Gameplay Verbs","input":"读这段雾港通行记录。玩家向右走到阴影里，按观察键看清灯光范围，走到门旁按交互键，门由关变开。沿用上一课的体验目标，先用纸笔拆动作。","sample":"玩家靠近港门后按交互键，门从关闭变为打开，通道亮起。把这行记作「开门」。门是对象，灯亮是反馈，穿过港区是目标。","steps":["画出阴影、灯柱和港门，用棋子代替玩家。照通行记录走一遍，逐行记下按键和操作对象。","给移动、观察、开门各写一张卡，记录输入、允许条件、动作前后状态和反馈。观察可以改变玩家看得到的信息。","把棋子移到门外两格再试开门，标出哪条条件不成立。换一位同学照卡走一遍，看他能否解释两次结果。"],"checks":["三张卡都能据此还原一次操作，开门还写出了失败条件。","能用这些动作组合出一种过港方式，分清目标、输入和结果。"],"operation":"遮住动作名称，请同伴只读输入与状态变化，看看能否猜出做了什么。","core":"把「潜入港区」写在纸上，你还无法据此分配一个按键。再读通行记录，找出玩家能主动发起、又能观察到结果的动作。移动改变位置，观察揭示信息，开门改变通路。","worked":"试着删掉「观察」。如果灯光范围一直可见，玩家仍能选安全路线。如果必须按键才显示范围，删掉它就改变了判断时机。这个差别决定了你要不要单独保留一张动作卡。"},"2|战斗与玩法策划|编制基础规则":{"name":"写清每个动作的触发条件和结果","en":"Action Rules","input":"把动作卡和路线草图并排放好。为移动、观察、开门、离开各写一条可以逐步推演的规则。"},"2|战斗与玩法策划|准备纸面材料":{"name":"用地图和动作卡搭建纸面原型","en":"Paper Prototyping"},"2|战斗与玩法策划|模拟三局":{"name":"用三局纸面试玩记录路线与选择","en":"Paper Playtesting"},"2|战斗与玩法策划|绘制状态机":{"name":"画出角色动作的状态转换图","en":"Character State Machine"},"2|战斗与玩法策划|测试卡住与退战":{"name":"测试敌人卡住和退出战斗时的行为","en":"AI Recovery"},"2|剧情/文案策划|试玩分支":{"name":"试玩两条剧情分支，记录玩家如何理解选择","en":"Branch Playtesting"},"2|技术策划|读写配置":{"name":"读取配置并识别错误数据","en":"Configuration Parsing"},"2|技术策划|实现导入":{"name":"把配置表导入 DataTable","en":"Data Table Import"},"2|技术策划|设计异常场景":{"name":"设计异常输入和失败用例","en":"Negative Testing"},"1||认识模型材质动画和贴图":{"name":"理清模型、材质、贴图与动画的关系","en":"Asset Dependencies"},"1||核对面数内存与版权":{"name":"核对模型面数、内存与使用授权","en":"Asset Audit"},"2|角色原画|沟通修改":{"name":"用部件截图说明修改意见","en":"Design Feedback"},"2|角色原画|头部转面":{"name":"按五官基准线绘制头部转面图","en":"Head Turnaround"},"2|角色原画|检查对齐":{"name":"核对角色三视图的比例与对齐","en":"Orthographic Alignment"},"2|场景原画|校验尺度":{"name":"用角色和道具校验建筑尺度","en":"Scale Reference"},"2|场景原画|设置镜头":{"name":"设置灰模镜头并记录视野范围","en":"Camera Framing"},"2|场景原画|强化主题":{"name":"用场景前后变化表现叙事冲突","en":"Environmental Storytelling"},"2|3D角色|确认面数与贴图预算":{"name":"估算角色三角面数与贴图预算","en":"Geometry and Texture Budgets"},"2|3D角色|塑造躯干":{"name":"用胸腔与骨盆塑造躯干体块","en":"Torso Blockout"},"2|3D角色|塑造四肢":{"name":"塑造四肢体块与关节结构","en":"Limb Blockout"},"2|3D角色|建立大形":{"name":"从基础体块搭建角色高模","en":"High-Poly Blockout"},"2|3D角色|校验剪影":{"name":"用转台和四视图检查角色剪影","en":"Silhouette Review"},"2|3D角色|制作配件":{"name":"制作角色配件并确定固定点","en":"Attachment Points"},"2|3D角色|检查透明排序和面数":{"name":"检查透明部件排序和模型面数","en":"Transparency Sorting"},"2|3D角色|检查变形及面数":{"name":"检查关节变形与三角面数","en":"Deformation and Triangle Count"},"2|3D角色|切缝展开":{"name":"标记切缝并展开角色 UV","en":"UV Unwrapping"},"2|3D角色|复查接缝":{"name":"在不同姿态和光照下检查贴图接缝","en":"Texture Seams"},"2|3D角色|制作底色":{"name":"按材质分区绘制基础色","en":"Base Color"},"2|3D角色|测试阴影和LOD":{"name":"检查角色阴影，记录细节切换基线","en":"Shadow and LOD Baseline","input":"使用刚导入且已设置材质的角色。先只看原始网格 LOD0，固定光源和机位，拍下近景、远景及屈肘姿势。保留这些基准图供后面的减面课使用。","sample":"远景中帽檐投影断开。锁定 LOD0 后仍能看见断口，说明即使不切换网格也会出现这个问题。再固定镜头，只调整一项阴影参数复查。","steps":["记录角色的三角面数、光源方向和相机位置。只有原始网格时，在切换条件一栏填「尚未制作」。","在近、远两处各拍站立与屈肘画面。先看帽檐的几何轮廓，再看地面投影，分别记录变化。","在相同机位复查一处阴影异常。保存截图和设置，后面制作三档 LOD 时再与这组画面对照。"],"checks":["有同一角色的远近和姿态对照，能区分网格轮廓与投影。","没有简化网格时不填切换结果。保存相机和光源参数，能复拍基准图。"],"operation":"如果只用原始网格，投影问题还会出现吗？先把这个结果记下来。","core":"距离变远时，轮廓和阴影可能同时变化。锁定网格可以先排除一次变量。后面制作简化网格时，用相同镜头和动作重拍，才能看出变化是否来自减面。","worked":"基准图旁写下相机距离、姿态和光源方向。下节统计预算，之后再做 LOD1 和 LOD2。"},"2|3D角色|核对预算":{"name":"统计角色网格、材质和贴图开销","en":"Character Asset Budget"},"2|3D角色|制作LOD":{"name":"制作三档角色 LOD 并验证切换","en":"Level of Detail"},"2|3D角色|修整问题":{"name":"修正角色细节跳变与贴图超预算","en":"Asset Optimization"},"2|3D场景/道具|收集参考":{"name":"收集栏杆结构、尺度与材料参考","en":"Prop References"},"2|3D场景/道具|定义预算":{"name":"按模块数量估算场景资产预算","en":"Asset Budget"},"2|3D场景/道具|考虑转角连接":{"name":"设计模块转角的拼接方式","en":"Corner Connections"},"2|3D场景/道具|塑造高模":{"name":"制作带倒角的模块高模","en":"High-Poly Bevels"},"2|3D场景/道具|建立低模":{"name":"按高模轮廓重建低模","en":"Low-Poly Retopology"},"2|3D场景/道具|检查面数":{"name":"统计单件和实例的三角面数","en":"Triangle Count"},"2|3D场景/道具|展开UV":{"name":"规划模块切缝并展开 UV","en":"UV Unwrapping"},"2|3D场景/道具|烘焙法线AO":{"name":"烘焙法线与环境光遮蔽贴图","en":"Normal and AO Baking"},"2|3D场景/道具|检验接缝":{"name":"对照近景与游戏视角检查模块接缝","en":"Seam Inspection"},"2|3D场景/道具|导入套件":{"name":"将场景套件与贴图导入引擎","en":"Asset Import"},"2|3D场景/道具|模块拼接":{"name":"用同一套模块拼出两种布局","en":"Modular Assembly"},"2|3D场景/道具|设置导航":{"name":"检查导航区域、台阶与障碍","en":"Navigation Mesh"},"2|3D场景/道具|测量开销":{"name":"沿固定路线测量场景开销","en":"Performance Baseline"},"2|3D场景/道具|录制漫游":{"name":"录制展示套件拼接的漫游视频","en":"Kit Walkthrough"},"2|地编|建立地标":{"name":"沿路径布置远、中、近地标","en":"Landmarks"},"2|地编|测试导视":{"name":"通过无提示漫游测试地标引导","en":"Wayfinding Test"},"2|地编|设置碰撞":{"name":"按区域设置碰撞规则","en":"Collision Presets"},"2|地编|复测预算":{"name":"沿原路线复测场景性能","en":"Performance Comparison"},"2|地编|录制漫游":{"name":"录制展示地形与导视的漫游视频","en":"Environment Walkthrough"},"2|灯光|设置曝光":{"name":"用灰球和固定机位建立曝光基准","en":"Exposure"},"2|灯光|调整色温":{"name":"比较主光色温与白平衡","en":"Color Temperature"},"2|灯光|控制对比":{"name":"在固定曝光下比较三档明暗对比","en":"Contrast"},"2|灯光|设置主光":{"name":"布置主光并绘制灯位图","en":"Key Light"},"2|灯光|控制阴影":{"name":"调节光源大小，比较阴影边缘","en":"Shadow Softness"},"2|灯光|测试焦点":{"name":"对照两套布光检查视觉焦点","en":"Visual Focus"},"2|灯光|室内光照":{"name":"用窗光与工作灯组织室内照明","en":"Interior Lighting"},"2|灯光|室外光照":{"name":"用太阳光和天空光表现户外时段","en":"Exterior Lighting"},"2|灯光|评估反射":{"name":"在相同材质下对比反射方案","en":"Reflections"},"2|灯光|体积雾":{"name":"用体积雾调整空间层次","en":"Volumetric Fog"},"2|灯光|色彩分级":{"name":"对照中性画面制作两套色调","en":"Color Grading"},"2|灯光|测量帧耗":{"name":"测量灯光对单帧耗时的影响","en":"Frame Time"},"2|灯光|复查画质":{"name":"复核优化后的画质与帧耗","en":"Visual Quality"},"2|灯光|整理灯位":{"name":"按区域和镜头整理灯位参数","en":"Lighting Breakdown"},"2|灯光|录制对比":{"name":"录制同路线的布光对比","en":"Lighting Comparison"},"2|灯光|评审取舍":{"name":"用实测结果说明画质和性能取舍","en":"Lighting Trade-offs"},"2|绑定|建立层级":{"name":"按关节位置建立骨骼层级","en":"Skeleton Hierarchy"},"2|绑定|检查命名":{"name":"核对骨骼名称与左右标记","en":"Joint Naming"},"2|绑定|实现切换":{"name":"设置手臂 IK 与 FK 的切换","en":"IK/FK Switching"},"2|绑定|检查极限":{"name":"用极限姿态检查控制器","en":"Range of Motion"},"2|绑定|定义属性":{"name":"定义控制器属性与可调范围","en":"Control Attributes"},"2|绑定|初始蒙皮":{"name":"完成初始蒙皮并检查关节影响","en":"Skin Binding"},"2|绑定|修正肩部":{"name":"用三个姿态修正肩部权重","en":"Shoulder Weights"},"2|绑定|调整膝肘":{"name":"调整膝肘权重，减少弯曲塌陷","en":"Joint Weights"},"2|绑定|检查接缝":{"name":"检查身体与服装的变形接缝","en":"Skinning Seams"},"2|绑定|检查扭转":{"name":"检查肢体旋转时的扭曲","en":"Twist Deformation"},"2|绑定|复测极限":{"name":"复用原姿态验证极限变形","en":"Pose Regression"},"2|绑定|绑定附件":{"name":"设置附件固定点与跟随关系","en":"Attachment Rigging"},"2|绑定|同步动作":{"name":"同步身体、表情与附件动作","en":"Animation Timing"},"2|绑定|批量命名":{"name":"批量命名骨骼并检查冲突","en":"Batch Renaming"},"2|绑定|处理异常":{"name":"记录绑定工具异常与回退结果","en":"Error Handling"},"2|绑定|导入骨骼":{"name":"将角色骨架导入引擎","en":"Skeleton Import"},"2|绑定|校验尺度":{"name":"核对角色身高与骨架缩放","en":"Scale Validation"},"2|绑定|定位穿模":{"name":"从失败姿态定位穿模部位","en":"Mesh Intersections"},"2|绑定|修复权重":{"name":"修复蒙皮权重并录制前后对照","en":"Weight Correction"},"2|绑定|清理场景":{"name":"清理绑定场景并保留复现姿态","en":"Rig Handoff"},"2|动画|拍摄参考":{"name":"拍摄行走、停步与转向参考","en":"Motion Reference"},"2|动画|分析节奏":{"name":"逐帧标记动作节拍","en":"Timing Breakdown"},"2|动画|检查轮廓":{"name":"从游戏机位检查关键姿势剪影","en":"Pose Silhouette"},"2|动画|编辑曲线":{"name":"调整骨盆与四肢的动画曲线","en":"Animation Curves"},"2|动画|检查节奏":{"name":"对照原速和慢放检查动作节奏","en":"Motion Timing"},"2|动画|修订节拍":{"name":"根据表演意图修订动作节拍","en":"Acting Beats"},"2|动画|制作待机":{"name":"制作可循环的待机动作","en":"Idle Cycle"},"2|动画|制作行走":{"name":"用接触姿制作行走循环","en":"Walk Cycle"},"2|动画|制作跑步":{"name":"区分接触与腾空，制作跑步循环","en":"Run Cycle"},"2|动画|检查脚滑":{"name":"用脚部轨迹检查循环脚滑","en":"Foot Sliding"},"2|动画|导入动作":{"name":"按骨架和帧区间导入动作","en":"Animation Import"},"2|动画|修正突变":{"name":"定位并修正动作过渡突变","en":"Transition Blending"},"2|动画|压缩动画":{"name":"对比动画压缩前后的体积与动作误差","en":"Animation Compression"},"2|特效|确定开始命中消散":{"name":"确定特效的起始、命中与消散时点","en":"Effect Timing"},"2|特效|制作消散":{"name":"制作粒子消散与尾迹","en":"Particle Dissipation"},"2|特效|统一时序":{"name":"对齐特效各层的起止时点","en":"Effect Synchronization"},"2|特效|检查中断":{"name":"测试特效中断、重入与重置","en":"Interruption Testing"},"2|特效|复测帧耗":{"name":"在同一触发条件下复测特效帧耗","en":"Effect Profiling"},"2|特效|反馈修订":{"name":"根据回归记录修订特效","en":"Effect Revision"},"2|特效|清理资源":{"name":"清理特效资源并核对依赖","en":"Asset Cleanup"},"2|游戏UI/UX|分析场景和约束":{"name":"分析界面使用情境和操作限制","en":"Usage Context"},"2|游戏UI/UX|识别痛点":{"name":"从操作记录定位界面问题","en":"Usability Issues"},"2|游戏UI/UX|进度反馈":{"name":"设计等待、成功与失败时的界面反馈","en":"Progress Feedback"},"2|游戏UI/UX|修订流程":{"name":"根据可用性测试修订交互流程","en":"Flow Revision"},"2|游戏UI/UX|制作组件":{"name":"从重复界面元素提取可复用组件","en":"UI Components"},"2|游戏UI/UX|录制交互":{"name":"录制展示关键操作的原型视频","en":"Prototype Walkthrough"},"2|技术美术|空间变换":{"name":"验证局部、世界与视图空间变换","en":"Coordinate Transforms"},"2|技术美术|排查错误":{"name":"用最小材质复现并定位着色错误","en":"Shader Debugging"},"2|技术美术|扫描资产":{"name":"批量扫描资产并输出检查结果","en":"Asset Validation"},"2|技术美术|处理错误":{"name":"处理批量校验失败并记录原因","en":"Batch Error Handling"},"2|客户端开发|编译调试":{"name":"从首条编译诊断定位工程错误","en":"Build Diagnostics"},"2|客户端开发|单元测试":{"name":"为实体行为编写单元测试","en":"Unit Testing"},"2|客户端开发|输入映射":{"name":"配置输入动作、按键与死区","en":"Input Mapping"},"2|客户端开发|移动转向":{"name":"把二维输入转换为角色移动与转向","en":"Movement and Rotation"},"2|客户端开发|相机跟随":{"name":"设置相机跟随偏移与平滑","en":"Camera Follow"},"2|客户端开发|实现感知":{"name":"实现敌人发现和丢失目标的逻辑","en":"AI Perception"},"2|客户端开发|搭建界面":{"name":"按页面结构搭建交互界面","en":"UI Layout"},"2|客户端开发|同步状态":{"name":"用快照同步角色状态","en":"State Synchronization"},"2|客户端开发|复测优化":{"name":"对照同一路径复测性能改动","en":"Performance Comparison"},"2|服务端开发|压测并发":{"name":"用本地模拟数据比较并发处理表现","en":"Concurrency Testing"},"2|服务端开发|定义压测场景":{"name":"设计本地模拟的负载测试情境","en":"Workload Design"},"2|服务端开发|定位瓶颈":{"name":"按处理阶段定位耗时瓶颈","en":"Performance Profiling"},"2|服务端开发|处理重连":{"name":"重连后用快照恢复界面状态","en":"State Recovery"},"2|引擎/工具开发|建立工程":{"name":"创建可构建的 CMake 工程","en":"CMake Project"},"2|引擎/工具开发|编写测试":{"name":"为 C++ 工程添加独立测试目标","en":"Unit Tests"},"2|引擎/工具开发|坐标变换":{"name":"验证对象、父级与世界坐标变换","en":"Coordinate Transforms"},"2|引擎/工具开发|设计窗口":{"name":"设计工具窗口的空白与错误状态","en":"Tool UI States"},"2|引擎/工具开发|复测预算":{"name":"跨场景复测工具性能预算","en":"Performance Validation"},"2|引擎/工具开发|验证升级":{"name":"用旧版样例验证工具升级","en":"Compatibility Testing"},"2|引擎/工具开发|清理工程":{"name":"整理可独立构建的源码包","en":"Source Distribution"},"2|QA测试|场景和状态转换":{"name":"设计场景用例与状态转换测试","en":"State Transition Testing"},"2|QA测试|构造可复现场景":{"name":"构造可稳定复现缺陷的条件","en":"Bug Reproduction","input":"复用商店测试里「刚好足够」与「少一件」两组数据。换到任务交付时，把需求改为两件货物，记录库存为 1 和 2 时的实际结果。"},"2|QA测试|验证修复":{"name":"对照旧版证据验证缺陷修复","en":"Confirmation Testing"},"2|游戏音频|进行层叠":{"name":"对齐声音瞬态并逐层叠加音效","en":"Sound Layering"},"2|游戏音频|比较变体":{"name":"在统一响度下比较音效变体","en":"Sound Variations"},"2|游戏音频|检验遮挡":{"name":"比较无遮挡、遮挡与开门时的听感","en":"Audio Occlusion"},"2|游戏音频|检查过渡":{"name":"检查音乐切换、重复与取消时的过渡","en":"Music Transitions"},"2|游戏音频|创建事件":{"name":"为游戏行为创建声音事件","en":"Audio Events"},"2|游戏音频|实现3D声源":{"name":"设置三维声源和距离衰减","en":"Spatial Audio"},"2|游戏音频|处理停止和切换":{"name":"处理声音停止与事件切换","en":"Audio Transitions"},"2|游戏音频|执行听测":{"name":"设计听测情境并记录结果","en":"Listening Test"},"2|CG/过场动画|安排景别":{"name":"按叙事信息安排镜头景别","en":"Shot Size"},"2|CG/过场动画|导入分镜":{"name":"把分镜与对白排进时间线","en":"Animatic"},"2|CG/过场动画|构建基础场景":{"name":"在灰模场景搭建机位","en":"Camera Blocking"},"2|CG/过场动画|渲染测试":{"name":"试渲染并核对镜头效果","en":"Test Rendering"},"2|CG/过场动画|镜头剪辑":{"name":"按时间码剪辑过场镜头","en":"Sequence Editing"},"2|CG/过场动画|配置输出":{"name":"设置输出帧率、画幅与色彩管理","en":"Render Settings"},"2|游戏数据分析|定义DAU留存付费":{"name":"定义日活跃用户、留存率和付费指标","en":"Metric Definitions"},"2|游戏数据分析|复现结果":{"name":"在 Notebook 中复现留存与漏斗结果","en":"Reproducible Analysis"},"2|项目管理|识别风险":{"name":"从范围和依赖中识别项目风险","en":"Project Risks"},"2|项目管理|模拟变更":{"name":"模拟需求变更并修订排期","en":"Change Impact"},"2|项目管理|跟踪缺陷和回归":{"name":"跟踪缺陷状态与回归结果","en":"Defect Tracking"},"2|技术美术|向量与坐标":{"name":"用两点坐标求位移、长度与单位方向","en":"Displacement and Unit Vectors","worked":"从角色走向目标，位移是（3，4，0）。把两个点都向右平移一格，位移仍然相同。现在把目标移回角色脚下，长度为零，脚本应保留原朝向或跳过更新。"},"2|CG/过场动画|绘制镜头草图":{"name":"用四个关键镜头画出停航分镜","en":"Four-Shot Storyboard","input":"把上一模块的时长表用于一段新的停航过场。守塔员走出门口，看见渡船停航告示，停下脚步。只画四个关键镜头，沿用前一课的总时长限制。","operation":"盖住分镜说明，让同伴按顺序读四张图。在哪一张他知道渡船停航了？","worked":"先遮住第三张告示特写。若同伴知道人物在看东西，却说不出为什么停步，就需要在第三张留下足够的可读信息。"},"2|战斗与玩法策划|组织奖励与风险":{"input":"把上节的移动、观察、开门三张卡放在纸面地图旁。普通门直通出口，旁边另设一间储藏室。给玩家一次选择，比较两条路线的收益和代价。"},"2|战斗与玩法策划|检查循环死角":{"input":"取上节的机制关系图，在纸上把箱子移到出口。试着继续走，记下第一次无法前进的状态和导致它的操作。"},"2|任务策划|定义状态及字段":{"input":"把找回两个零件的任务编号为 q01。送货指把这两件零件交给维修员。把上一课的验收条件写成状态，另补失败和取消两种情况。"},"2|剧情/文案策划|确定主题与叙事目标":{"input":"翻出上节的能源规则。日落前，港工只够给一个设备供电。让他在灯塔和自己的船之间选择，写出两个选择分别会让谁付出代价。"},"2|角色原画|绘制六组剪影":{"input":"守塔员兼任灯塔维修。保留上节修理师的雨具和维修包，把守塔职责加进简报。画六个黑色剪影，缩小后检查人物身份是否还看得出来。"},"2|3D角色|建立头身与骨架":{"input":"把第一模块的角色设定对齐。缺背面时先用正面和侧面确定比例，将看不见的细节标为待确认。课堂角色身高设为 1.7 米。"},"2|绑定|设置FK链":{"input":"先把机械臂的三级父子关系画出来，再把上臂、前臂、末端工具对应到肩、肘、腕。可直接用三根骨骼搭出这条链，低模角色只用来观察跟随效果。"},"2|动画|制作重心转移":{"input":"从转向录像中找出脚掌开始承重的那一帧。沿用这次重心转移，接一个拿工具的动作。用已有角色绑定或简易人偶摆出三秒钟的表演。"},"2|特效|设计形状语言":{"input":"把维修成功特效保留作第一组，另画地面预警和机关激活两个草案。并排缩小后，只看外形能分辨这三条消息吗？"},"2|游戏UI/UX|梳理内容层级":{"input":"把上课的装备替换流程作为背包分支，再加任务列表、详情、地图和设置。先画页面关系，保留从装备详情返回原位置的路径。"},"2|客户端开发|建立实体类":{"input":"打开上节能编译的工程。这次加入玩家、维修工具和可交互门三个对象。先画类图，分别标记每个对象独有的数据和可以共用的行为。"},"2|QA测试|等价类分组":{"input":"把维修台的「够不够」换成商店的「数量是否合法」。用整数 1 到 10 作为允许范围，先假设库存充足，再单独加入库存不足的条件。"},"2|CG/过场动画|确认连续性":{"input":"将四张分镜按轴线图排好，依次翻看，重点检查门口转向和阅读告示。下一模块再把分镜导入时间线。"},"2|游戏数据分析|建立玩家和事件表":{"input":"把上节 A、B、C 三人的合成事件拆成玩家表和事件表。玩家表每人一行，事件表每次行为一行。先保留重复记录和缺失时间，留到清洗课处理。"},"2|运营/发行|制定用户分层":{"input":"把上节的轻度解谜游戏放到雾港试玩场景。按首次进入、完成任务、提交反馈和自愿报名四类合成事件分组，检查同一玩家能否属于多个组。"}};
 function lookup(t,s,it){return edits[s+'|'+(+s===2?t?.name:'')+'|'+it?.theme]||{}}
 const catalog=v40Catalog;
 v40Catalog=function(t,s,m,l){
  const box=document.createElement('template');box.innerHTML=catalog(t,s,m,l);
  const ms=v38Modules(t,s);
  for(const link of box.content.querySelectorAll('[data-v38-jump]')){
   const [i,j]=link.dataset.v38Jump.split(':').map(Number),it=ms[i]?.items[j],e=lookup(t,s,it);
   if(e.name){const label=link.querySelector('span')||link;label.textContent=e.name;link.title=e.name+' · '+e.en}
  }
  return box.innerHTML
 };
 // Only keep broad reading suggestions when the lesson uses the cited technique.
 const matches={
  'Dawson-266-11':/类图|对象|实例|实体类|继承|封装|成员变量|面向对象/,
  'Beardwood-92-3':/关卡|高度|尺度|尺寸|跳跃|宽度|通行|坡度|网格|碰撞体/,
  'Madhav-214-12':/敌人|感知|追击|行为树|AI|状态机/,
  'Fullerton-38-0':/玩家|盲测|同伴|试玩|可玩性|测试者|可用性/,
  'Penninck-33-13':/材质|渲染|光照|画质|着色|阴影|贴图|几何|网格|面数|纹理|特效|批次|Draw Call/,
  'level-playtest':/试玩|地图|动线|关卡|行动路线|白盒|玩家测试/,
  'wwise-event':/触发|中间件|事件|Wwise|参数|音频集成|SoundBank/,
  'anim-blueprint':/蓝图|动画状态|混合|状态机|引擎|动画图/,
  'prefab':/组件|预制|Prefab|场景实例|复用|Actor/,
  'uv':/UV|贴图|纹理|接缝|烘焙|材质/,
  'net':/网络|联机|传输|连接|延迟|同步|协议|客户端|通信|消息|会话|心跳|丢包|重连/
 };
 const refs=gcl58RefsForKey;
 gcl58RefsForKey=function(key,it,m,t,s,p){
  const topic=it.theme+' '+it.output+' '+(gcl55Expanded[key]||'');
  return refs(key,it,m,t,s,p).filter(q=>!Object.hasOwn(matches,q.id)||matches[q.id].test(topic))
 };
 return {lookup}
})();

/* Assignment review. Article IDs stay stable between stages. Classroom adaptations are not employer specifications. */
const workshop222=(()=>{
const articles={
 "2.0": [
  "任务节点",
  "先拆剧情信息，再按节点列动作、场景机关、动线与所需资源。",
  "切蛋糕与分蛋糕——游戏任务策划基础简介 - GameRes游资网",
  "https://www.gameres.com/917445.html"
 ],
 "2.2": [
  "碎片叙事",
  "从玩家实际收集次序检查线索能否拼回完整因果。",
  "补全最后一块故事碎片：收集式剧情设计 - GameRes游资网",
  "https://www.gameres.com/892337.html"
 ],
 "3.0": [
  "动作取舍",
  "用同一情境下不同动作的代价与收益解释玩家选择。",
  "〖长文干货〗动作游戏基础战斗设计浅析 - 论坛 - GameRes游资网",
  "https://www.gameres.com/forum/t/913158"
 ],
 "4.0": [
  "可玩白盒",
  "在粗模里实际走一遍，量尺度、通行时间与视野。",
  "Blockout | The Level Design Book",
  "https://book.leveldesignbook.com/process/blockout"
 ],
 "4.2": [
  "分阶段试玩",
  "平面、白盒和成品各测一次，同一个疑问可以跟到下一版。",
  "Playtesting | The Level Design Book",
  "https://book.leveldesignbook.com/process/blockout/playtesting"
 ],
 "5.1": [
  "参考拆分",
  "分别找造型与制作参考，记录参考中能落实到模型的特征。",
  "Character Production Workflow Overview",
  "https://80.lv/articles/character-production-workflow-overview"
 ],
 "5.2": [
  "造型辨识",
  "把模型截图带回二维软件检查轮廓，明确每个形体的用途。",
  "Character Production from Scratch",
  "https://80.lv/articles/character-production-from-scratch"
 ],
 "6.2": [
  "镜头草图",
  "先在三维里排大形，再截取同机位画面做绘制决策。",
  "Shadow: Making a 3D Environment in Maya, Substance Painter & Unreal",
  "https://80.lv/articles/shadow-making-a-3d-environment-in-maya-substance-painter-unreal"
 ],
 "7.1": [
  "网格复用",
  "从可复用的基础网格出发，说明哪些结构必须保持一致。",
  "Game Character Production: Industry Standards",
  "https://80.lv/articles/game-character-production-industry-standards"
 ],
 "7.2": [
  "概念转模型",
  "把模型和设定来回对照，优先校准脸部等辨识特征。",
  "Game Character Production from a 2D Concept",
  "https://80.lv/articles/game-character-production-from-a-2d-concept"
 ],
 "8.1": [
  "模块制作",
  "高低模、UV、烘焙和材质按同一件资产逐段检查，再拼套件。",
  "Modular Gothic Environment with Procedural Systems & Custom Shaders",
  "https://80.lv/articles/making-of-a-modular-gothic-environment-with-procedural-systems-trim-sheets-custom-shaders"
 ],
 "9.1": [
  "时段对照",
  "同一处场景换时间与光照，比较焦点、亮暗层次和气氛。",
  "Lighting Techniques For Different Times Of Day In Your Project",
  "https://80.lv/articles/breakdown-ue5-abandoned-observatory-cinematic-relighting-studies"
 ],
 "9.2": [
  "光照依据",
  "把光源的物理含义对应到引擎参数，先定曝光再判断效果。",
  "Breakdown: The Science Of Lighting",
  "https://80.lv/articles/breakdown-the-science-of-lighting"
 ],
 "10.2": [
  "绑定工具",
  "把重复的表情形变与控制器操作整理成工具，保留手工校对姿势。",
  "Tips & Tricks on Character Rigging",
  "https://80.lv/articles/tips-tricks-on-character-rigging"
 ],
 "11.0": [
  "动作参考",
  "按要表现的动作收集参考，截取能说明重心转移的姿势。",
  "Insight into Character Animation for Games from Arthur Munoz",
  "https://80.lv/articles/insight-into-character-animation-for-games-from-arthur-munoz"
 ],
 "11.2": [
  "循环动作",
  "日常移动重复出现，检查循环接点与相邻动作之间的衔接。",
  "Insight Into Character Action Animation",
  "https://80.lv/articles/insight-into-character-action-animation"
 ],
 "12.4": [
  "特效分层",
  "先用飘带定动态轮廓，逐层加细节并检查运行成本。",
  "Game VFX Production Case Study in Substance 3D Designer",
  "https://80.lv/articles/the-giant-laser-game-vfx-production-case-study-in-substance-3d-designer"
 ],
 "13.2": [
  "明暗分层",
  "用背景亮区衬出建筑剪影，观察远中近景能否分开。",
  "Setting Up Cinematic Dark Fantasy Environment in Unreal Engine",
  "https://80.lv/articles/how-to-set-up-cinematic-dark-fantasy-canyon-in-unreal-engine"
 ],
 "14.0": [
  "版本验证",
  "把一次构建和测试结果绑定，找到从哪一版开始出现差异。",
  "Running an Automated Test Pipeline for the League Client Update | Riot Games",
  "https://www.riotgames.com/en/news/running-automated-test-pipeline-league-client-update"
 ],
 "14.5": [
  "组件职责",
  "把共享能力、单个界面与跨页数据流拆开，列清对外依赖。",
  "Under the hood of the League Client’s Hextech UI | Riot Games",
  "https://www.riotgames.com/en/news/under-hood-league-client%E2%80%99s-hextech-ui"
 ],
 "14.8": [
  "功能分支",
  "从独立开发分支验证小改动，再决定何时并入同一构建。",
  "Bringing Features to Life in Legends of Runeterra | Riot Games",
  "https://www.riotgames.com/en/news/bringing-features-life-legends-runeterra"
 ],
 "19.1": [
  "范围与计划",
  "范围写清交什么，计划再补人力约束、先后关系和不可用时间。",
  "Effective planning tips to help deliver indie success",
  "https://www.gamedeveloper.com/production/-a-scope-document-is-not-your-plan-laying-the-groundwork-for-indie-success"
 ],
 "19.2": [
  "任务拆分",
  "把上层目标拆成能独立检查的任务，调整顺序时保留父级目标。",
  "Basic Rules for Managing your Game Backlog",
  "https://www.gamedeveloper.com/game-platforms/basic-rules-for-managing-your-game-backlog"
 ],
 "20.0": [
  "小样验证",
  "先做只包含核心操作的原型，把第一次试玩出现的问题带回设计。",
  "How Prototyping Saved Our Game",
  "https://www.gamedeveloper.com/design/how-prototyping-saved-our-game"
 ],
 "21.1": [
  "现场观察",
  "给体验者一致的起点与目标，分开记录看到的动作和事后解释。",
  "Conducting In-house Play Testing",
  "https://www.gamedeveloper.com/production/conducting-in-house-play-testing"
 ],
 "21.2": [
  "谜题复测",
  "利用试玩中玩家的实际解法检查设计者以为已经说明的规则。",
  "Reflections on playtesting and Puzzledorf",
  "https://www.gamedeveloper.com/game-platforms/reflections-on-playtesting-and-puzzledorf"
 ],
 "22.1": [
  "转化口径",
  "分开统计试玩和愿望单，先说明分母与时间窗，再解释差异。",
  "Most people will play your demo and not wishlist it and that is ok – How To Market A Game",
  "https://howtomarketagame.com/2026/06/30/nobody-plays-demos-and-that-is-ok/"
 ],
 "23.0": [
  "留存诊断",
  "从行为数据找中断位置，修改对应体验后再比较留存。",
  "How Homa uses AnalyticsIQ to propel their game into top charts globally — GameAnalytics",
  "https://www.gameanalytics.com/customers/homa"
 ],
 "23.4": [
  "分群观察",
  "按进入时间和生命周期看留存曲线，区分早期理解和后续内容问题。",
  "How to think about retention: From early validation to long-term game health — GameAnalytics",
  "https://www.gameanalytics.com/blog/how-to-think-about-retention-in-games"
 ],
 "24.1": [
  "工具设计",
  "先观察使用者重复的操作，再决定哪些参数应暴露、哪些可以省去。",
  "How to Develop Effective Software Tools",
  "https://80.lv/articles/how-to-develop-effective-software-tools"
 ],
 "26.0": [
  "文档评审",
  "在投入制作前把规则和未决问题写给协作者，尽早收集异议。",
  "How to write a Game Design Document in 2024",
  "https://www.gamedeveloper.com/design/how-to-write-a-game-design-document"
 ],
 "26.1": [
  "循环原型",
  "抽出重复发生的决策，在纸面或早期原型中先验证一次。",
  "How supporting core loops and early prototyping are key to your game's success",
  "https://www.gamedeveloper.com/design/how-supporting-core-loops-and-early-prototyping-are-key-to-your-game-s-success"
 ],
 "27.0": [
  "叙事媒介",
  "检查哪些对白可以交给场景、动作或演出传达。",
  "AGDC: BioWare Charts Writing For Mass Effect",
  "https://www.gamedeveloper.com/game-platforms/agdc-bioware-charts-writing-for-i-mass-effect-i-"
 ],
 "27.2": [
  "支线组织",
  "将各支线分开编排，再检查回到主线时玩家已经掌握的信息。",
  "How to Write a Quest-Based RPG",
  "https://www.gamedeveloper.com/design/how-to-write-a-quest-based-rpg"
 ],
 "28.0": [
  "入行自述",
  "从玩家感受转向可解释的拆解、提案和自己的制作证据。",
  "学员专访 | 从数媒艺术到游戏策划，以热爱奔赴理想！ - 知乎",
  "https://zhuanlan.zhihu.com/p/2057464419786011587"
 ],
 "28.6": [
  "删减复盘",
  "删去一段内容后，找没看过旧稿的人复述故事，检查遗留的信息缺口。",
  "连最好的内容都要删：一支做过“神作”的团队，复盘失控的半年 - 知乎",
  "https://zhuanlan.zhihu.com/p/2078508034951746574"
 ],
 "28.7": [
  "过场表演",
  "挑出关键表情和动作之间的关系，检查镜头有没有留给观众读取的时间。",
  "对话｜《鸣潮》幕后：真正鲜活的事物，永远在向前 - 知乎",
  "https://zhuanlan.zhihu.com/p/2063327970186486150"
 ],
 "28.11": [
  "团队共识",
  "把抽象风格目标转成团队能共同看到的小片段，作为取舍依据。",
  "项目规模暴涨10倍，这个100人团队却扛住了：花小钱办大事 - 知乎",
  "https://zhuanlan.zhihu.com/p/2077179233688994465"
 ],
 "30.1": [
  "角色层级",
  "角色换档时同步检查材质区段和模块组合，面数只是预算的一项。",
  "Creating Characters for a Police Simulator with CC3 & Headshot Plug-In",
  "https://80.lv/articles/creating-characters-for-a-police-simulator-with-cc3-headshot-plug-in"
 ],
 "30.3": [
  "轮廓预算",
  "先把三角面留给外轮廓和形变部位，再削减不影响读形的细节。",
  "Props for Games: Sculpting, Retopology, LODs",
  "https://80.lv/articles/001agt-props-for-games-sculpting-retopology-lods"
 ],
 "32.0": [
  "作品说明",
  "展示关键参考、过程、个人贡献和选择理由，按岗位选取最相关片段。",
  "Portfolio and Reel Suggestions | Riot Games",
  "https://www.riotgames.com/en/portfolio-and-reel-suggestions"
 ],
 "35.4": [
  "对白镜头",
  "从表演采集到镜头修整，分段核对口型、角色视线与最终镜头。",
  "Breakdown: From Phone Mocap To Cinematic Dialogue In UE5",
  "https://80.lv/articles/breakdown-creating-cinematic-dialogue-scene-in-unreal-engine-5-6"
 ],
 "36.1": [
  "等级节奏",
  "从预计升级速度分配各来源经验，用实际占比反查目标。",
  "游戏数值入门：经验产出与角色等级 - GameRes游资网",
  "https://www.gameres.com/849932.html"
 ],
 "40.0": [
  "声音状态",
  "让游戏状态与开关驱动环境层的变化，听切换点是否自然。",
  "Behind the Sound of ‘No Man's Sky‘: A Q&A with Paul Weir on Procedural Audio | A Sound Effect",
  "https://www.asoundeffect.com/no-mans-sky-sound-procedural-audio/"
 ],
 "40.1": [
  "录音到事件",
  "把移动录音分层整理，再按地点与动作检查游戏中的实际触发。",
  "Designing and Implementing Game Audio for 'Dying Light 2 Stay Human' -- with Techland's Sound Team | A Sound Effect",
  "https://www.asoundeffect.com/dying-light-2-gameaudio/"
 ],
 "41.2": [
  "技术预研",
  "把工具带来的制作便利与渲染管线的限制放到同一次选型验证里。",
  "脑洞打开！重庆独游团队正在全速开发一个鲜活“地府” - 知乎",
  "https://zhuanlan.zhihu.com/p/2061138048205824241"
 ],
 "42.2": [
  "试玩访谈",
  "把玩家提出的办法当作待验证假设，做一版变化再观察效果。",
  "对话｜仅8人立项，冲上Top2：B站自研用“小”撬开捉宠赛道 - 知乎",
  "https://zhuanlan.zhihu.com/p/2084774357100925056"
 ],
 "43.2": [
  "界面迭代",
  "对齐同一操作的前后两版菜单和HUD，解释保留或移动信息的理由。",
  "User interface design in Horizon Chase. A natural evolution.",
  "https://www.gamedeveloper.com/production/user-interface-design-in-horizon-chase-a-natural-evolution-"
 ],
 "44.0": [
  "构建顺序",
  "从确定版本取源文件、编译与整理资源，保存每个阶段的结果。",
  "Automating the Build Process",
  "https://www.gamedeveloper.com/programming/automating-the-build-process"
 ],
 "44.2": [
  "版本管理",
  "代码和大型二进制资产分别约定提交方式，确认旧版资源可恢复。",
  "Version control: Effective use, issues and thoughts, from a gamedev perspective",
  "https://www.gamedeveloper.com/production/version-control-effective-use-issues-and-thoughts-from-a-gamedev-perspective"
 ],
 "45.0": [
  "规则可读性",
  "观察玩家能否根据可见信号判断下一步，按可理解性调整游戏行为。",
  "The Fundamental Pillars of a Combat System",
  "https://www.gamedeveloper.com/design/the-fundamental-pillars-of-a-combat-system"
 ],
 "46.1": [
  "材质组织",
  "把贴图、遮罩和引擎参数分开组织，逐层预览再合成。",
  "Using Unreal Engine to Make an Anime-Inspired Stylized Fire Beam VFX",
  "https://80.lv/articles/using-unreal-engine-to-make-an-anime-inspired-stylized-fire-beam-vfx"
 ],
 "47.2": [
  "表格调参",
  "把影响整列的变量独立成输入格，修改一次就能比较整条曲线。",
  "My Approach To Economy Balancing Using Spreadsheets",
  "https://www.gamedeveloper.com/design/my-approach-to-economy-balancing-using-spreadsheets"
 ],
 "48.1": [
  "应聘材料",
  "按岗位原文核对材料格式和顺序，让评审能直接找到对应样本。",
  "Putting Together a Compelling Resume and Demo",
  "https://www.gamedeveloper.com/audio/putting-together-a-compelling-resume-and-demo"
 ],
 "49.0": [
  "缺陷复现",
  "把碰到问题时的版本和操作还原成别人可重复的短步骤。",
  "An Indie Guide to Quality Assurance Testing and Procedures",
  "https://www.gamedeveloper.com/production/an-indie-guide-to-quality-assurance-testing-and-procedures"
 ],
 "49.1": [
  "测试分工",
  "先划分需要覆盖的功能区域，再用测试计划和缺陷记录追踪责任。",
  "Introducing the Quality Assurance Pipeline",
  "https://www.gamedeveloper.com/production/introducing-the-quality-assurance-pipeline"
 ],
 "50.0": [
  "自动化门槛",
  "把每次都要重复的核心检查独立出来，阻塞项失败的构建先退回。",
  "Automated Testing for League of Legends | Riot Games",
  "https://www.riotgames.com/en/news/automated-testing-league-legends"
 ],
 "51.0": [
  "统一时钟",
  "让模拟步骤使用同一时间来源，回看同样的输入能否重现相同结果。",
  "Determinism in League of Legends: Unified Clock | Riot Games",
  "https://www.riotgames.com/en/news/determinism-league-legends-unified-clock"
 ],
 "52.0": [
  "服务分工",
  "按业务链路标注每个服务负责什么，以及哪些信息需要跨模块共享。",
  "Chat Service Architecture: Servers | Riot Games",
  "https://www.riotgames.com/en/news/chat-service-architecture-servers"
 ],
 "52.1": [
  "持久状态",
  "区分会话中暂存的值和下次打开仍要存在的数据，分别验证。",
  "Chat Service Architecture: Persistence | Riot Games",
  "https://www.riotgames.com/en/news/chat-service-architecture-persistence"
 ],
 "53.0": [
  "状态快照",
  "按时间比较已确认状态和客户端显示，标出插值产生的显示差异。",
  "Snapshot Interpolation | Gaffer On Games",
  "https://new.gafferongames.com/post/snapshot_interpolation/"
 ],
 "53.2": [
  "时间步长",
  "固定模拟步长，用不同显示帧率对照同一段运动。",
  "Fix Your Timestep! | Gaffer On Games",
  "https://gafferongames.com/post/fix_your_timestep/"
 ],
 "54.0": [
  "素材录制",
  "按想表现的质感选择声源，给不同录法保留可回听的原始片段。",
  "Featured Blog | How to record a giant mech: Recording sound design with War Robots",
  "https://www.gamedeveloper.com/audio/how-to-record-a-giant-mech-recording-sound-design-with-war-robots"
 ],
 "55.0": [
  "从纸面到白盒",
  "将纸面动线转入可操作空间，通过试玩检查原来的安排。",
  "From pen-and-paper to blockouts: How level designers craft iconic stealthy encounters",
  "https://www.gamedeveloper.com/design/from-pen-and-paper-to-blockouts-how-level-designers-craft-iconic-stealthy-encounters"
 ],
 "55.2": [
  "岗位适配",
  "按目标项目的实际风格挑样本，说明自己做出的视觉判断。",
  "How to level up your career: tips from an Art Director",
  "https://www.gamedeveloper.com/art/how-to-level-up-your-career-tips-from-an-art-director"
 ],
 "56.1": [
  "数据驱动",
  "把高频修改的设计量从代码中分离，让设计者自行调整并查看结果。",
  "From The Ground Up: Creating A Core Technology Group",
  "https://www.gamedeveloper.com/programming/from-the-ground-up-creating-a-core-technology-group"
 ],
 "56.2": [
  "最小引擎",
  "先跑通一次循环与绘制，再决定扩展边界和编辑能力。",
  "How to Make Your Own C++ Game Engine",
  "https://www.gamedeveloper.com/game-platforms/how-to-make-your-own-c-game-engine"
 ],
 "57.0": [
  "工具链",
  "从编辑器一直追踪到引擎读入，逐个写明中间文件由谁产生、谁消费。",
  "Talking About Game Engines and Production Tools",
  "https://www.gamedeveloper.com/production/talking-about-game-engines-and-production-tools"
 ]
};
const legacy='901203673 904506 904599 873288 898248 861232 889917 807950 915454 912056 841917 873383 871843 882084 889633 912069 866553 888826 895789 856500 914491 899728 865132 906094 904310 848287 863651 877812 473578 848457 877616 854044 779463 799218 866795 859983 801070 810076 905925 894629'.split(' ');
const short='体验依赖 文档交接 系统边界 经济收支 成长规划 岗位协作 遭遇节拍 关卡目标 任务结构 叙事载体 动作反馈 美术管线 角色造型 风格探索 场景风格 资产评审 角色流程 世界搭建 构图引导 光影逻辑 光照成本 骨骼约束 动画交互 特效分层 信息层级 交互规范 音频功能 画质预算 管线诊断 表面材质 帧同步 实时联机 后台架构 测试阶段 数据报告 埋点核验 活动规划 发行策略 版本管理 制作取舍'.split(' ');
legacy.forEach((id,i)=>{const a=v10Articles.find(v=>v.id==='gr-'+id);if(a)articles['g'+i]=[short[i],a.focus,a.title,a.url]});
const pairs={};
function pair(id,refs,reason,action,example){pairs[id]={ids:refs.split(' '),reason,action,example}}

// Each comparison records the decision, the additional operation and a checkable miniature.
const methods=`
job|48.1 32.0 28.0|招聘方先看材料能否按要求打开，专业评审接着看具体判断。|从一条真实招聘要求中圈出动词，给它配一个可以直接打开的证据，找不到的标为待练习。|要求写“独立迭代”时，只展示终稿还缺一环。补上原稿、反馈和改动位置，让读者自己对照。
show|32.0 48.1|作品评审关心你做过什么，材料筛选关心如何快速找到。|把最想说明的变化放在开头，附原版位置、修改原因和可重现的步骤。交给没参与制作的人查找。|同伴先看到一张完成图，再从图注打开修改前的同机位画面。若分不清哪部分由你完成，就补上贡献范围。
brief|26.0 g1 28.11|早期文档用来征求意见，执行稿还须让下游知道如何验收。|把一个模糊形容词改成可观察的行为，再给接收者写一条判断完成与否的条件。|“维修更直观”可以改为“缺少零件时，第一次使用的人能指出缺几件和去哪里补”。
loop|g0 26.1|体验分析找出关键选择，早期原型检查选择能否再次发生。|画到下一次可以决策的位置。移除一项奖励再走一遍，比较哪个选择随之消失。|若交完订单后没有材料再接单，画出补货入口和触发条件；这条连线决定循环能否继续。
rules|g2 g1|依赖检查决定哪些状态要读取，执行文档决定何时改写它们。|做一张前后状态对照，分别走满足条件与差一项的两条路径，标出负责写入的系统。|维修需要5件。4件时保留库存和门锁状态，5件时一次扣清并开启通路。重复交互不应再扣一次。
eco|g3 47.2|先核算每轮实际收支，再把会变化的值拆成独立参数。|复制一份基准表。只改变一格输入，沿公式追到第一次改变决策的回合。|初值10，每轮消耗3。第一轮剩7，若同轮再到账5则剩12。先约定到账顺序再比较两表。
curve|g4 47.2|成长节点决定曲线要经过哪里，电子表格让你看见调一个参数会影响哪些等级。|固定起点和终点，单独列出相邻两级的差值，在拐点前后各查一行。|把同一终点下的两条曲线叠在一起。若中段提前解锁，查首次达到门槛的等级，并保留未取整值。
xp|36.1 g4|经验来源影响升级速度，成长规划还要考虑节点与其他系统的关系。|以一次可复算的游玩时段为单位，比较目标值、实际产出和下个解锁点。|计划两分钟升一级，每分钟20经验时需要40经验。若实际只有15，重新计算同一目标所需时间。
proto|20.0 26.1 42.2|一种做法先缩小机制范围，另一种把试做集中在玩家反复遇到的决策上。|去掉一个装饰或次要规则，请同伴只靠当前反馈完成一次选择，记录第一次停顿。|用两张纸分别盖住两个出口。翻开其中一张后，让同伴说出下次会依据什么做选择。
test|21.1 21.2 42.2|现场观察保留真实行为，谜题复盘提醒我们检查设计者预设的解法。|写下预测，再请同伴独立操作。先记时间、动作和结果，最后才问原因。保留一个与预测不同的观察。|示例记录“00:12 返回入口两次”。“没看见提示”仍是猜测，可在下一版只改变提示的位置做对照。
level|55.0 4.0|纸面能比较路线，白盒能暴露距离、视野和转向上的误判。|把草图中的一个关键转折搬到白盒，用玩家相机实际走过，记下最早看见目标的位置。|俯视图里门和路标在同一直线上，玩家视角却被墙角挡住。标出第一次可见点再调整路标。
nav|g18 4.2|构图安排视线，分阶段试玩检查玩家是否真的顺着它走。|暂时关闭文字指引，标注玩家第一次转向与预期路线分开的地方，再只改一个视觉因素。|预期先看到出口，试玩者先走向高亮箱子。降低箱子对比后，用相同起点复测。
enc|g6 4.0|设计稿安排挑战和休息，白盒中的实际通行时间决定两者有无间隔。|在平面图标出提示、选择、恢复三个区域，再用一次连续游玩核对先后次序。|光球刚消失下一块地砖就变色，记录两次反馈的间距，检查玩家有无机会读完第一条信息。
act|3.0 45.0|一种分析比较动作代价，另一种检查玩家是否有足够线索理解选择。|截取一次游戏操作，把输入、规则成立、动画反馈按先后排开，修改一个时机再重放。|同一角色在地面能跳、离地后不能再跳。两次按键都记录下来，检查界面有没有解释第二次的结果。
feel|g10 g22|动画决定动作节奏，声音和画面反馈需要共同指向同一次游戏事件。|在录屏上标出输入、动作关键姿势与反馈到达的帧号。关闭一个表现层再对照。|课堂示例中确认动画在第12帧出现，提示音在第15帧。把声音移到第12帧，比较两版是否更易读。
ai|45.0 56.1|设计要求行为可读，数据驱动让同一行为的切换条件可以单独调试。|选一个虚拟角色状态，列进入、运行、退出三种观测值。在编辑器里切换一个标记，核对节点高亮和画面。|光点移除后，机器人应先取消“靠近”，再回到等待。恢复光点后重新进入，确认没有沿用旧目标。
quest|2.0 g8|剧情节点说明要传达什么，任务结构决定玩家怎样改变当前进度。|在每个节点旁写玩家动作、必要资源和下一状态。任选一次取消或重进，检查能否继续。|已收集1件时离开，返回后仍应显示1/2。若对白说已经交货，检查它读取的节点。
story|27.0 g9 28.6|编剧可以让动作替代对白，叙事设计还要保证玩家确实接触到信息。|把一个事实改用环境或动作交代，遮住对白测试一次，再决定哪里保留必要说明。|用熄灭的灯塔和停航牌交代故障。若玩家仍不明白要找谁，再补一条指向维修员的对白。
branch|27.2 2.2 28.6|支线可以分开写，玩家取得信息的先后却会改变合流后的理解。|把两种到达顺序写在同一个汇合点下，逐句核对角色已经知道的事。|先询问再交付的人知道电池用途。直接交付的人没听过解释，合流对白不能说“正如刚才所说”。
config|56.1 g1|程序要知道字段怎样被读取，策划要知道改动哪一个值会改变规则。|写一行默认配置和一行只改一个字段的副本，记录哪个界面、脚本或提示应该随之变化。|把维修成本从5改成6，库存固定5。检查可用状态、扣除结果和数量提示是否读了同一字段。
tool|24.1 57.0|使用者关心省下哪一步，管线负责人关心工具产物能否继续被使用。|让同伴从一份最小输入走到下游打开结果，记下每个仍须手动修正的字段。|导出器显示成功，接收者却要逐个改文件名。把命名规则移到预览阶段，再用同一批素材复测。
scope|19.1 19.2 28.11|范围给出承诺，任务列表要把承诺拆成有人接手、有时间检查的步骤。|从验收日期反推一条先后依赖，标出最晚交接点，并写明晚一天时可暂缓的内容。|灰盒先交给程序联调，装饰可稍后替换。若两项都延期，优先保证一条可走通的路线。
version|44.2 44.0|版本管理保留原始输入，构建流程检验这些输入能否独立还原结果。|在新目录按版本清单复现一次，只记录实际缺失的文件和依赖，补齐后重做。|素材在原目录可用，换目录后贴图消失。将贴图与相对路径纳入同一版本，再次打开。
handoff|g11 57.0|美术交接按岗位划分责任，工具链按文件流向暴露隐性依赖。|给一件源文件标明制作者、用途、版本和接收端。请对方仅按说明打开并指出缺项。|接收者能打开模型但看不到材质。交接单补上贴图路径、颜色空间与材质槽，再请对方复核。
`;
const production=`
concept|g12 5.2|职业设定决定要保留的识别要素，缩小轮廓能检验这些要素还剩多少。|先写一个功能要求，做两种不同外形。把两张缩到相同高度，盖住文字，请同伴指出辨认依据。|维修员的细小扳手缩小后消失，腰侧工具袋仍能读出轮廓。保留袋子的体积，再决定小件细节。
look|g13 5.1|概念探索需要多种方向，参考整理要交代每条资料实际改变了什么。|给参考标明来源、可借鉴的结构、不能直接沿用的部分，再把选择落到一张自己的草图上。|雨衣参考用于确定肩部遮雨结构，工具包参考用于判断固定位置。把两个功能放在同一轮廓中检查冲突。
scene|6.2 g18|三维灰模解决空间关系，构图检查画面中的注意力先后。|固定视角截取灰模，在上面只画三档明度。把焦点移开一次，比较哪版更能读出空间。|码头塔楼与前景桅杆重合。先平移桅杆保留塔楼剪影，再继续画窗户和灯光。
style|g14 g13|场景画师把风格变成可重复的造型规则，概念迭代要尽早确认制作限制。|从同一主题提炼一条形状规律，分别用在主建筑与小道具上，再检查不同尺寸下是否成立。|屋顶用圆弧，路牌也沿用弧形边缘。缩小后路牌轮廓不清，就减少次级弯折。
char|g16 7.2|角色管线按阶段检查，具体造型则要在二维设定与三维视角之间反复核对。|锁定比例和视角，叠看设定与模型，标出轮廓偏差最大的区域。只修这一处再转到侧面。|正面肩宽吻合，侧面工具包穿进手臂。先给活动留出空隙，再处理小扣件。
mesh|7.1 30.3|可复用网格关心结构一致，面数预算要优先照顾轮廓与形变。|保留基准网格，删减一块平坦区域，再对照关键姿势与外轮廓。记下面数和肉眼可见的变化。|减少平直布面上的边后外形不变，减少肘部环线后弯曲处压扁。恢复后者，改从平面节省。
lod|30.3 30.1|减面先保轮廓和形变，角色实例还须检查各档材质区段及组合部件。|固定姿势和镜头，强制切换每档并叠看边缘。恢复自动切换，记录发生跳变的屏幕占比。|帽檐在低档突然变直。把同等数量的面从帽顶平面移到弧边，再观察轮廓和材质槽是否都保持。
asset|8.1 g11|单件资产要能走完烘焙和贴图流程，交接后还要能放进同一套场景。|用一件资产走完整个导出与重导入过程。保留源件和引擎画面，标出第一次出现差异的环节。|单块墙面烘焙正常，重复拼接才看见接缝。分别检查相邻UV方向、法线和材质实例。
world|g17 8.1 41.2|先确定哪些区域由关卡控制，再选择哪些重复结构交给模块和程序生成。|留下手工摆放的基准区域。切换一个生成或拼接参数，检查道路、边界和可辨认的地标。|铺设植被后路口被盖住。为主路预留不可生成区，再检查岔口从两个方向是否都能辨认。
light|9.1 g19|时段改变整幅画面的光色，明暗关系决定角色和目标能否被辨认。|锁住相机与曝光，以同一画面分别记录主光和合成结果，转灰度检查最亮区域。|黄昏版的窗比入口亮，玩家先看向窗。只降低窗的亮度再比较入口与背景对比。
exposure|9.2 g20|曝光决定画面怎样被读到，实时光照预算影响方案能否持续运行。|记录曝光和光源设置，固定其他参数再改一项。把同机位亮部细节和实际帧耗成对保存。|关掉一盏补光后墙面层次减少。若耗时没有稳定改善，就保留证据再判断是否值得。
rig|g21 10.2|骨骼与权重决定形变，控制器应让动画师重复做出所需姿势。|用中立、极限和回零三帧测试同一个控制器，分别记录控制值与网格变化。|手腕回零后袖口仍被拉长。先确认骨骼是否复位，再查看该圈顶点受哪些骨骼影响。
motion|11.0 11.2|参考影像提供动作支撑关系，循环播放能暴露单帧看不出的节奏问题。|标出支撑、重心转移与落点，在曲线编辑器调整一个关键帧，原速连续播放三遍。|接缝处脚底向后滑。将接触帧与角色位移放在同一时间线上检查，再对照前后两遍。
vfx|g23 12.4|前期拆清表现层能避免返工，动态草稿先确认轮廓和节拍。|每次只开一个表现层，按出现、峰值、消退截三帧，合成后再看提示还清不清楚。|光环清晰，叠加烟雾后边界消失。先缩短烟雾停留，再考虑提高整体亮度。
shader|46.1 g29|贴图和遮罩决定效果作用在哪里，表面响应还要在光照变化中检验。|分别预览输入通道和合成输出，固定材质换一个光照角度，检查变化来自哪个通道。|遮罩边缘在正面看不出，侧光下出现一圈亮边。先单看遮罩再查粗糙度输入。
ui|43.2 g25|菜单演进说明信息为什么移动，交互规范说明移位后各种状态如何响应。|复制一屏保留改前版，标出操作前、等待和完成三态。请同伴不用说明完成一次目标。|玩家点了提交却再次点击。加等待态并显示结果，再观察是否还会重复确认。
hud|g24 43.2|信息层级取决于当前任务，界面迭代要看操作时哪些内容真的被用到。|截取需要立即判断的一帧，遮掉次要信息再展示，观察读懂任务所需的第一眼落点。|材料不足时优先显示缺口与来源，历史记录移到详情。复查长数字和小屏下的对齐。
perf|g28 g20 41.2|管线分析先找耗时集中在哪一步，渲染取舍还要对照实际画面损失。|固定设备、场景与镜头，预热后采两组等长记录。只改一个设置，保留耗时与结果截图。|同一镜头两版都偶发慢帧。把首次加载与稳定运行分开统计，避免把缓存效果算作优化。
code|56.2 14.5|最小运行流程回答何时执行，模块拆分回答哪一处拥有数据。|让最小输入只经过一个入口，记录创建、更新和退出时的数据拥有者，再从空状态重跑。|界面关闭后数值仍变化，先在日志里标出每次订阅与释放，再看重新进入时有几次回调。
time|53.2 51.0|时间步长决定单次更新，统一时钟让多次运行的状态能够比较。|固定一段输入，用两个显示帧率回放，比较相同模拟时刻的状态并注明误差。|每秒移动3个游戏单位。两秒后的目标都是6单位；若高帧率版本走得更远，检查是否按帧累加。
net|52.0 52.1|服务职责决定谁能确认业务状态，持久化方案决定下次进入还能读到什么。|用本地合成房间走过正常进入、保存和再次进入，把临时显示与应保留的业务值分开比对。|上一轮已经确认完成，再次进入时读取完成状态。界面的临时选中框可以清空，进度应保留。
sync|51.0 g30|统一时钟让两端的时刻可比较，输入同步还要求相同起点和事件顺序。|使用同机预设回放并排记录回合号、已确认选择和显示值，标出最早不一致的一行。|两端都显示第3轮，但一端仍显示第2轮图案。先比对确认号，再查画面刷新时刻。
qa|49.0 49.1|个人复现记录要短，团队测试计划要能说明这个问题影响了哪片功能。|从干净起点删掉无关步骤，请第二个人复现，并补一条相邻功能仍然正常的对照。|只有从结算页返回后才出现旧标题。把“完成一局”列成前置条件，再测试从首页进入的路径。
build|14.0 50.0|构建流水线说明何时执行，自动化分层说明哪项失败必须停止交付。|把检查分成启动必过与扩展验证两组，每次记录构建号、预期和实际结果，失败项保留日志。|启动成功但主场景无法打开，核心路径仍未通过。修复后用新构建重跑同一检查。
sound|54.0 g26|采录保留质感选择，音频功能分析决定最终样本在游戏里承担哪条信息。|同一声源保留两种录法，匹配回听响度后按实际场景切换比较，标明哪个瞬间需要被听清。|近录保留按钮触感，远录保留房间反射。在背景音乐下回听，选择仍能听清确认瞬间的一版。
mix|40.0 g26|状态控制决定声音何时改变，混音检查同时响起时哪一层应让位。|为同一段声音写进入、维持、退出条件，录下两个状态之间的过渡和重复触发。|从室外进仓库时雨声变闷，回到室外后恢复。连续进出两遍，检查有没有多叠一层雨声。
film|35.4 27.0 28.7|先判断信息该由谁传达，再用表演和镜头决定观众何时看到它。|静音看一遍，标出信息首次可读的帧。恢复声音后对照视线、表情与切点。|角色看向熄灭的灯，画面却提前切走。把切点移到视线落定后，检查观众能否说出角色发现了什么。
data|g35 23.0|采集链路决定数据能否相信，产品案例从可信记录中定位行为中断。|拿三条合成事件手算一次，再用查询复核。标出每一步的去重键、分母和被排除的记录。|A开始两次、B开始一次，只有A完成。按用户计算为1/2，按开始事件直接相除会得到1/3。
metric|23.4 23.0|留存曲线提出流失发生在哪段时间，产品迭代要把它落到具体行为。|选择同一批新增用户，对齐观察窗口。先查关键动作完成比例，再判断还需要哪项对照。|100名新用户次日有30名返回，留存为30%。仅凭这个数无法判断流失是否发生在教程。
ops|g36 g37 42.2|活动方案决定玩家参与的理由，发行方案还要说明向谁传达、如何收回反馈。|为一个目标人群写入口、参与和领取的完整路径。选一个可能流失的节点，注明反馈渠道与调整条件。|入口点击高而参与少，先核对参加条件是否在点击前可见，再检查奖励规则。
market|22.1 g37|发行计划选择触达渠道，试玩数据检验触达与进一步行动之间的距离。|按同一时段列出曝光、进入和后续行为，注明是否能追踪同一批用户。|本周新增愿望单与本周试玩人数可能来自不同人群。没有用户关联时，只能并列展示两项趋势。
`;
(methods+production).trim().split('\n').filter(Boolean).forEach(line=>pair(...line.split('|')));
const tracks={
'系统策划':'brief loop rules eco ui config test brief',
'数值策划':'curve curve curve curve eco eco eco metric',
'战斗与玩法策划':'act loop rules proto config act motion act curve feel ai enc proto test show',
'关卡策划':'level level level nav enc quest config test world show',
'任务策划':'quest rules story config branch quest',
'剧情/文案策划':'story story story branch quest show',
'技术策划':'config code config config quest tool tool handoff build tool',
'角色原画':'look concept concept concept look char concept char concept show',
'场景原画':'style scene scene scene story scene light asset world show',
'3D角色':'char char char char mesh rig asset asset shader asset lod show',
'3D场景/道具':'asset world mesh asset shader world asset lod perf show',
'地编':'nav world world nav level world shader light perf show',
'灯光':'light exposure light light exposure light exposure show',
'绑定':'rig rig rig rig rig rig tool handoff rig show',
'动画':'motion motion motion motion motion feel motion motion motion show',
'特效':'vfx vfx shader vfx vfx feel vfx perf handoff show',
'游戏UI/UX':'ui ui ui test hud ui ui show',
'技术美术':'perf shader shader shader shader asset perf tool perf vfx tool show',
'客户端开发':'code code time time code ai ui version sync perf build show',
'服务端开发':'net net net net net sync net net build net sync show',
'引擎/工具开发':'code version code shader shader tool tool tool world perf version show',
'QA测试':'qa qa qa build build qa',
'游戏音频':'sound sound sound mix mix mix mix sound',
'CG/过场动画':'film film film scene film film light mix perf show',
'游戏数据分析':'data data data metric data metric data metric',
'运营/发行':'market ops ops market data show',
'项目管理':'scope scope scope scope build scope'
};
const common=[
'job|抄下一个岗位动词，再分别写出自己会做和资深同事需拍板的部分。|同为关卡工作，摆放检查点与决定整章难度曲线需要的证据不同。',
'job|打开两个企业原始页面，逐条标日期、动词、必需或加分；没写明的单列。|“熟悉引擎”可用一段工程操作佐证，“有上线经验优先”应放在加分栏。',
'job|给每个能力格附证据位置，再标出最影响下一次投递的缺项。|能解释数值曲线却交不出计算表时，先补工作簿。雷达图只用于定位缺口。',
'job|选择两个岗位各做一项最小任务，用产出和困难说明取舍。|同一个仓库场景，试画动线与任务分支。比较两份图中自己能独立讲清的决定。',
'loop|先写下想获得的感受，再找到促成感受的一个可见变化。|进仓前只剩一个空格，玩家绕开了普通材料。观察是否真有取舍，别直接猜测动机。',
'loop|把一分钟录像按输入切开，去掉“探索成功”一类结果词。|按键开门、移动、拾取可分别标时刻。把下次选择画回入口。',
'rules|对同一个动作分别改变一个条件，再写出允许与拒绝的结果。|背包还有一格时可拾取，满时物品应留在原地。界面要能解释原因。',
'proto|重放第一次犹豫前后的片段，只改一条反馈。|把门锁图标改成“缺1个零件”，比较两版里玩家下一步去了哪里。',
'scope|把一个创意依次写成提案、验证问题和制作任务。|“港口停电”是设想，先用纸片验证供电选择，再决定制作哪些场景和动画。',
'proto|把验证目标压成一句可以被否定的问题，删掉无关素材。|不用台词，仅靠两盏指示灯，新玩家能否找到有电的门？写下怎样才算没看懂。',
'scope|列出一条从开始到结束的完整路径，标记暂用素材和必须做真的部分。|一间可进入、能维修、可退出的仓库胜过五间只有外墙的仓库。',
'scope|写明每个里程碑由谁打开哪一版、检查什么结果。|第5天交灰盒，验收人从起点走到出口并重置成功。失败则先处理阻塞。',
'code|放入两个共用同一资源的对象，分别改实例和共享资源并观察差别。|只移动箱子A时B应留在原地。修改共用材质后，再看两者颜色。',
'asset|记下源模型长宽、轴向、材质数，在引擎内与基准物对齐。|一米箱体导入后比一米标尺大很多，先查导出单位，再调整源文件。',
'version|在练习副本中提交一次小改动，再从旧版本另建目录恢复。|移动路标后记录版本号。旧版与新版分别打开，检查位置和贴图是否一起恢复。',
'handoff|把一个需要协作的文件交给未参与制作的人，观察他第一次在哪里停下。|模型已发但缺贴图，接收者看到灰色方块。补齐相对路径和预览再验。',
'test|写一个行为预测，同时写什么结果会推翻它。|假设高亮能让人看见入口。记录首次转向，不把最终过关当成已看见的证明。',
'test|观察时把原话、动作和解释分栏，第一次提示的时刻也记下来。|第18秒玩家说“没电”，第24秒返回。先保留原话，暂不判定规则错误。',
'data|用同一批匿名样本计算两项指标，附上分子与分母。|首日4人中次日返回2人，次留50%。首日3人进入教程、2人完成，教程转化为2/3。',
'test|把改动前后放在同一张表，逐栏核对版本、起点和提示。|新版少走一次回头路，但主持人给了提示。先标记不可直接比较，再安排无提示复测。',
'job|一行写一条岗位要求，附上评审打开文件后应先看哪里。|“会做原型”对应可运行文件和第一个选择节点，单张概念图不能证明交互。',
'show|用目标、受阻点、修改、验证四个小标题组织同一案例。|先放改前的迷路录像，再标出路标调整和改后首次转向。',
'job|按练习时间先列必交件，预留最后一段用另一目录检查交付。|若限时30分钟，先给主流程20分钟、边界5分钟、打开文件复核5分钟。',
'show|录一段回答，回听每句“我负责”后能否找到行动和结果。|把“协助优化”改成“我标出迷路点并改了路标，第二次试玩仍有一人走错”。数字须换成实测。'
];
const foundations={
策划:'brief 先写玩家会做的决定，再把可推迟的功能划掉。|rules 在流程箭头上标允许条件和失败时保留的值。|proto 纸面先走通选择和撤销，再把同一路径连进Figma。|test 记录一次无需提示的试玩和一次改动后的复测。|code 用两个相同实例验证场景对象各自保留位置。|config 用开关事件修改一个变量，把读数显示在场景中。|qa 依次测首次进入、重复触发、复位再进入。|handoff 把事件名、参数单位和复位条件交给接收者验证。',
美术:'look 指明每张参考用于造型、色彩还是材料。|concept 保持画布尺寸一致，比较三种大形比例。|light 把配色稿转成灰度检查主体与背景分离度。|style 把反馈圈在原图旁，复画同一区域并解释修改。|asset 追踪一件模型怎样引用材质、贴图与动画。|handoff 用一米参照物核对单位，再用相同前缀整理源件。|asset 在空场景重新导入，对照源图核对轴向与材质。|mesh 分开记录网格面数、纹理占用和每项素材的使用许可。',
程序:'code 从空目录打开工程，记录首个可见输出与构建版本。|code 用同一输入检查函数返回值和集合中实际保存的值。|code 创建两个对象，移除一个后再查询两次。|build 给预期不变量写断言，记录它在哪个状态第一次不成立。|time 将输入、更新、绘制分栏，比较两种帧率的结果。|time 对照按下、保持和松开三个时刻的位移。|config 把速度从逻辑提到可编辑配置，验证两个实例独立。|build 复现一次卡顿，给性能记录附设备、场景和构建号。',
测试:'qa 从一条用户目标写出通过条件和阻塞情形。|qa 标出正常路径中影响其他功能的前置步骤。|qa 让另一人只看步骤复现，删去不影响结果的动作。|qa 将受影响范围与上线紧迫性分开评估。|build 对照版本号启动正确构建，先测主路径。|qa 用同一时刻把录屏与日志对齐。|build 在修正构建重试原路径，再查相邻流程。|build 区分没测和没通过，写出阻塞发布的具体依据。',
音频:'sound 为前景提示、环境底声、音乐分别标记进入时间。|sound 录两遍同一声源，保留原始录音与剪辑片段。|mix 匹配输出响度，再逐个旁路处理器回听。|handoff 在源文件旁存作者、许可与允许使用的范围。|mix 把音频样本名和调用它的游戏事件分列。|mix 验证事件首次播放、停止与再次触发。|mix 选一个连续参数，分低中高三档试听。|sound 随机播放两版，让同伴说出听到的事件和方向。',
CG:'film 先写观众必须认出的情绪变化，再决定镜头数量。|scene 同一角色用远近两个景别，比较背景信息。|film 检查切换前后的视线方向和人物位置。|film 改变一个停顿长度，比较信息出现与切走的距离。|scene 在灰模上锁机位，标出前景遮挡。|film 逐帧核实机位变化与动作关键帧是否对应。|light 固定曝光再对齐声音事件与画面变化。|version 导出短片后核对首尾帧、时长、分辨率和声音。',
运营数据:'metric 按首次进入、持续使用和返回拆开业务问题。|market 为两个渠道分别标注入口与可追踪行为。|data 写清一次事件由什么触发以及如何去重。|data 在合成样本中标出重复和缺失，重算后对照差异。|metric 把问题改写成有时间窗和反例的预测。|data 固定用户群体，逐步统计首次到达人数。|metric 让每条趋势标出时窗和分母，给版本改动加注。|ops 为建议写明受众、决定、验证和停止条件。',
项目管理:'scope 先写最小可交版本，单列可以推迟的需求。|scope 把交付物拆到每项能由一个负责人独立验收。|handoff 每条依赖写一个提供者和接收者。|qa 为每项完成定义加一个可复查结果。|scope 从验收日倒排联调与交接，标明工作日。|scope 给最高影响风险明确一个触发信号和负责人。|scope 新增需求时写出哪项任务要让出时间。|scope 比较计划与实耗，区分等待、返工和估时偏差。'
};
const basics={
策划:'玩家在码头找到钥匙，打开一扇门到达信标。首版只验证钥匙是否改变能去的地方，暂缓制作背包界面。|无钥匙时门保持关闭，取得钥匙后第一次交互将门打开。再按一次应保留打开状态。|两张纸分别画锁门与开门，用一枚纸片代表钥匙。让同伴自行决定走哪张图，主持人只更新状态。|试玩者在门边按了三次才回头。只把“无法开启”改成“需要钥匙”，再看他第一次返回的时刻。|放置两扇门，各自保存 DoorOpen。打开左门后右门仍关闭，借此检查变量的归属。|DoorOpen 从 false 改为 true 后触发一次开门提示，保持按键不应每帧重复播放。|从空手开始，依次测试靠近、拾取、开门、重新加载。最后检查钥匙和门是否都回到起点。|程序接收 OpenDoor 事件，美术提供门轴位置，测试验收缺钥匙和重复交互。用同一个门编号串起三项。',
美术:'用带圆角的方形表现救援箱，三角形指向信标。给参考板每张图加一行“它帮助我决定了什么”。|保持九块几何形不变，只换大小和疏密，比较哪版能让人先看到信标。|深灰仓库、中灰地面、浅灰信标。改成彩色后再转回黑白，检查视觉焦点有没有丢。|同伴把三角指引看成屋顶。缩小屋顶、加大箭头间距，在等大缩略图上复核。|门板和把手分别使用两个材质槽。临时换掉把手贴图，确认门板没有一起变化。|把一米立方体放在门边，导出再导入。门宽与参照物的比值应保持一致。|取一份只有门体和纹理的副本，检查空场景中门轴、朝向和两张贴图是否都正确。|立方体六面全部三角化后有12个三角面。另列贴图尺寸和使用许可，避免把模型统计当成纹理预算。',
程序:'程序启动时输出生命值100，关闭后重开仍输出100。把编译过程和运行结果分别截取。|生命值100，先减少30再恢复10，应得到80。把这两次操作放进同一个函数验证输入顺序。|创建A、B两个对象，给A减30。删除A后查询应返回缺失，B仍为100。|若生命上限设为100，当前95恢复10，断言结果为100。记录首次超出上限的函数位置。|速度每秒5单位，时间步长0.02秒时每次前进0.1单位。50次更新后应到5。|向右保持一秒再松开，记录按下、最后一次移动和停止的时刻，检查松开后位移是否仍增加。|A与B初速都为5，仅将B的配置改成3。两秒后应分别走10和6单位。|保持同一条行走路线，录下正常帧和首次停顿帧的调用情况。标出当时是否第一次加载资源。',
测试:'这扇门需要钥匙，奖励每局只领一次。走通、无钥匙、重复交互、重开四个结果分别验收。|开门成功和只发一次奖励是两项要求。若第一项通过而第二项失败，应保留两条独立结论。|新开一局，拿钥匙，开门，记录奖励，再交互一次。第二次奖励数应和第一次相同。|钥匙缺失导致主路走不通，与提示标点错误分别评估。记录影响玩家和预计修复时间。|A版重复触发会多发奖励，B版加了已领取条件。先保存两个构建号和同一份初始数据。|录像中第8秒第二次交互，日志同刻有两条结算。给缺陷单附上前后各一次操作。|在B版连续交互两次后重开。分别检查本局不能重复领取和新局能够正常领取。|B版主流程通过，重置尚未执行。发布判断中列为待验证，不能把空白填为通过。',
音频:'脚步交代位置，门声确认交互，拾取声确认获得。逐轨静音，听哪条信息会消失。|同一扇门录近、远两版，剪掉起始空白，保留自然尾音。用相同监听音量比较。|给脚步做一份轻微均衡处理，匹配响度后盲听，避免把更响当成更清楚。|自录脚步写采集日期和录制人。外部素材另存授权页面与可使用范围，来源不清就更换。|Step 事件可选两段脚步样本，DoorOpen 指向一段门声。事件名和文件名分别记。|门每次从关闭变为打开时响一次；站在门边不动时不应重复。|同一门声在近、中、远三处试听，记录距离变化与音量曲线的对应关系。|遮住画面播放两组脚步与门声，请同伴判断先后和远近，再对照事件时间线。',
CG:'先看见信标，再靠近，最后离开。三格分镜各写一条观众此时应知道的信息。|全景交代入口与信标距离，近景交代灯亮。两张图互换后检查观众还能否认出地点。|角色在上一镜向右离开，下一镜从画面左侧进入。检查接缝是否像突然折返。|把亮灯镜头的停顿从半秒延至一秒，其他切点不变，比较哪版更容易看见结果。|只用两个盒子表示入口和信标，保留0秒、5秒、10秒三个机位观察点。|镜头从入口推进至信标，把中间键移早一秒。检查速度曲线是否让镜头突然加速。|在灯亮的画面帧标记声音起点，再偏移两帧回听，选出读起来更清楚的版本。|若选24帧每秒，10秒成片应有240帧。按0开始编号时最后一帧为239。',
运营数据:'把A、B、C的第一次进入排成时间线。同一天多次进入仍只计一个人，缺次日记录时不推断原因。|若日志只写了进入和退出，却没有来源渠道，保留未知值。渠道比较需要另补字段。|完成事件在首次满足条件时记一次。把用户ID、事件ID和发生时间分列。|同一个事件ID出现两次，先核对两行是否完全相同，另存去重前后人数。|新手完成6/10，熟练组8/10。用首次卡住的位置提出解释，不能只凭差值推断难度。|两组各10人，合计14人完成。总体70%，新手60%，熟练80%，差20个百分点。|两根柱分别标6/10与8/10，纵轴从0开始。把渠道拆开之前先检查每组样本量。|建议先观察未完成的新手，再测试修改后的第一条提示。把需要继续观察的行为写清楚。',
项目管理:'两周内交一段可运行的流程，分为规则、代码、美术和QA四项。第一版先允许使用占位图。|把“完成规则”拆成进入条件、状态变化和验收例，每一项指定接收者。|代码和美术都等规则确认，QA可先写用例，等两件产物齐备再联调。|“功能完成”改为“QA从新局进入，按一次交互可见结果，重开后状态恢复”。|A用2天，B和C并行用3天与2天，D等两项齐备再用2天。最早在第7天结束。|C晚一天仍可和B同时结束。若B晚一天，D也会顺延。将两者分开管理。|若B从3天变成4天，联调从第6天移到第7天。同步通知美术和QA。|原计划第7天交付，实际第8天交付。把等接口的一天单列，再判断是否需要调整开发估时。'
};
pair('calc','47.2 g4','参数表让一次改动可以追踪，规划步骤提醒我们先选有意义的基准情境。','用同一行输入手算一次，和公式逐项对照。只改变一个变量，检查最先发生变化的中间值。','把基础值和倍率分开存放。基础值100、倍率1.2时结果120，倍率回到1时应恢复100。');
pair('decision','19.1 26.0','计划关注可投入的时间，设计稿关注哪些决定尚未确认。','给关键决定写下提出者、受影响的人与最晚确认时间。假设它晚一天，追踪被迫推迟的任务。','程序等待规则确认时可以先准备测试输入。把能并行的任务单列出来。');
pair('inspection','49.0 14.0','人工复现说明发生条件，版本验证区分原问题和后续改动。','同一输入分别在改前和改后跑一次，记录版本及第一处差异。对未改动的邻近功能也做一次检查。','原版重新打开时仍显示旧值。换新版后同路径再走一次，并检查正常首次进入。');
pair('doc','24.1 57.0','工具设计重视首次使用，管线设计关注交给下一环节的文件是否齐全。','让接收者只按说明打开一次样例，标记第一处需要询问你的地方。补齐文件名、版本或默认值，再试一次。','原目录能够预览，换目录后资源缺失。在说明里列出依赖和相对路径。');
pair('report','g35 23.4','数据采集决定能算什么，分群与时间窗决定数字可以怎样解释。','给主结论补一行数据来源、时间范围和排除条件。换一种合理口径，记录结论有没有改变。','按日汇总与按注册批次汇总可能出现不同趋势。保留两个分母，分别解释。');


Object.assign(articles,{"e0":["保底条件","把触发次数、是否含当前次和成功后归零分别写明。","保底？补正？水位？ 那些用来保护“非洲人”的转蛋抽卡设计 - GameRes游资网","https://www.gameres.com/863623.html"],"e1":["随机体验","观察连续未获得结果的长度和分布，用它解释平均概率看不见的体验差异。","Emotions and Randomness - Loot Drops","https://www.gamedeveloper.com/design/emotions-and-randomness-loot-drops"],"e2":["动作过渡","在运动状态内做混合，另外检查从一个状态离开时有哪些合法去向。","Creating fluid motion transitions with Unity and Mecanim.","https://www.gamedeveloper.com/programming/creating-fluid-motion-transitions-with-unity-and-mecanim-"],"e3":["排期风险","将不确定因素放进实际工期，检查风险发生后会推迟哪次交接。","Risk Management With Development Schedules","https://www.gamedeveloper.com/business/risk-management-with-development-schedules"],"e4":["阶段复盘","把反馈安排在还能改动的节点，留下一项下轮可以验证的行动。","Retrospectives are powerful - do them more often!","https://www.gamedeveloper.com/production/retrospectives-are-powerful---do-them-more-often-"],"e5":["发片制作","从整体发型曲线提炼发片走势，先校验大束的轮廓。","How To Convert XGen Hairstyles To Hair Cards","https://80.lv/articles/3d-artist-shared-maya-xgen-to-hair-cards-workflow"],"e6":["发片贴图","展开与烘焙时检查发片的UV方向和纹理走向是否一致。","Character Creation Pipeline Secrets","https://80.lv/articles/baj-singh-character-creation-technique"],"e7":["画面管线","追踪模型从制作软件到屏幕的过程，把资源成本对应到实际渲染阶段。","GPU Performance for Game Artists","https://www.gamedeveloper.com/programming/gpu-performance-for-game-artists"],"e8":["性能测量","先定位当前最主要的耗时，再用同样条件重新采样。","Optimizing performance of Unity games: A battle tested plan","https://www.gamedeveloper.com/programming/optimizing-performance-of-unity-games-a-battle-tested-plan"]});
pair('chance','e0 e1 47.2','规则文档说明何时触发保底，分布检验说明玩家通常要等多久。','只用无付费的课堂样本。把每次尝试前后计数分开，列出最早和最晚获得结果的轮次，再与模拟分布核对。','约定第三次必得。若前两次未获得，第三次必须成功并将计数归零。若第一次成功，第二次就从零开始。');
pair('blend','e2 11.2','运动循环要检查脚底接触，切换与混合还要看动作结束时的去向。','在循环中段改变一次速度，保存切换前、中、后三帧并标明两只脚的接触位置。','角色在离地时松开方向键。落地后检查是否回到站立状态，脚底有没有额外滑动。');
pair('risk','e3 19.1','范围决定能删掉什么，进度风险决定何时必须做这个选择。','把一条风险放到排期中，分别计算按时和晚一天的验收日期，写下何时由谁决定裁剪范围。','美术预留一天机动时间。若第二天仍未交付，先用占位图跑通验收。');
pair('retro','e4 19.2','复盘指出发生了什么，排入下轮的具体任务才能验证改进。','找出一个发生过的偏差，把改进写成有负责人、检查日期和通过条件的小任务。','两次返工都源于版本号未标。下一次交接由接收者核对清单，记录能否一次打开。');
pair('hair','e5 e6','发束走势决定体积，UV方向决定材质能否沿发束连续。','取一束头发，检查从发根到发梢的曲线方向，再单看贴图坐标，比较转头后的轮廓。','右侧发束贴图方向反了。保留网格，只调整UV方向，对照发根和发梢的明暗过渡。');
pair('profile','e7 e8','渲染流程指出可能花时间的地方，性能采样决定先改哪一处。','锁定相机、设备与分辨率，分别记录基线和只改一个设置的结果，保留原始帧时间。','同一镜头的耗时从18毫秒到16毫秒，只代表这一段采样。另取镜头复验并检查画质损失。');
const drawMock=v32MockDraw;
v32MockDraw=function(initial='',role='',target=null){
 let raw='';try{raw=decodeURIComponent(location.hash)}catch{}
 const m=raw.match(/^#interview\/mock\/(.+?)\/project(?:\/(\d+)\/(\d+))?$/);
 if(m&&tracks[m[1]]){initial='就业实战项目';role=m[1];target=m[2]?[+m[2],+m[3]]:null}
 else if(tracks[raw.slice('#interview/mock/'.length)])role=raw.slice('#interview/mock/'.length);
 return drawMock(initial,role,target)
};

Object.assign(articles,{"n0":["性能定位","先看整体性能曲线，再定位最值得检查的那一段。","Random Acts of Optimization | Riot Games","https://www.riotgames.com/en/news/random-acts-optimization"],"n1":["服务预算","把一次模拟更新所需的处理时间与可用预算分开记录。","VALORANT's 128-Tick Servers | Riot Games","https://www.riotgames.com/en/news/valorants-128-tick-servers"],"n2":["协议边界","按客户端需求区分消息内容和服务内部保存的数据。","Chat Service Architecture: Protocol | Riot Games","https://www.riotgames.com/en/news/chat-service-architecture-protocol"],"n3":["纹素分配","为近看区域保留更多纹素，并检查其他区域是否仍可接受。","Breakdown: Creating a Game-Ready Retro-Futuristic Detector","https://80.lv/articles/breakdown-creating-a-game-ready-retro-futuristic-anomaly-detector"],"n4":["接缝规划","将拆缝、岛间距和烘焙接缝一起检查。","Creating a Stylized Leather Bag in Maya, ZBrush & Substance 3D Painter","https://80.lv/articles/creating-a-stylized-leather-bag-prop-in-maya-zbrush-substance-3d-painter"],"n5":["关节安排","先定关节枢轴，再检查皮肤形变和附属部件是否跟随。","Tutorial: Stylized Character Build-up for Cinematics","https://80.lv/articles/tutorial-stylized-character-build-up-for-cinematics"],"n6":["面部色层","在基础颜色上分区域叠加色彩变化，再观察局部特征。","Sculpting Scars: The ZBrush Workflow Behind the Henby Portrait","https://80.lv/articles/sculpting-scars-the-zbrush-workflow-behind-the-henby-portrait"],"n7":["表面细节","按面部区域分别处理皮肤纹理，检查细节是否影响整体读形。","Old Wise Woman: Character Production Tips & Tricks","https://80.lv/articles/001agt-002mrs-004adk-creating-an-old-wise-woman"],"n8":["组件复盘","用一项实际游戏对象的变化比较组合与继承的维护成本。","Postmortem: Bonnie's Brunch on iPhone","https://www.gamedeveloper.com/production/postmortem-bonnie-s-brunch-on-iphone"]});
pair('cost','n0 n1','性能曲线定位最慢的一段，更新预算帮助判断该先检查哪项工作。','在已有本地样例日志中选取同样长的两段记录，分别算单次耗时和完成任务数，给出单位及统计窗口。','教学样本中10次更新共用50毫秒，平均每次5毫秒。再列出最慢一次，防止平均值遮住波动。');
pair('protocol','n2 52.1','接口说明客户端能读到哪些数据，持久化设计决定哪些值会跨会话保留。','只用本地样例。把一次合法操作写成消息、服务确认和显示结果三列，逐项核对类型、默认值与保存范围。','准备按钮只在当前房间有效。玩家回到大厅后清除准备标记，保留已确认的进度。');
pair('uv','n3 n4','一份案例为重点区域增加纹素，另一份从接缝和间距控制烘焙痕迹。','在模型上贴棋盘格，查找拉伸和密度突变。用相同贴图尺寸烘焙，复查切缝处的法线和边缘渗色。','放大正面UV岛会挤压相邻空间。保留原排布副本，在目标分辨率和远景下同时检查边缘。');
pair('skin','n5 g21','先检查转轴位置，随后才能判断变形异常是不是权重分配引起的。','复制一份中立姿势，对同一关节逐步增加角度。先看骨骼轨迹，再只显示受影响的顶点。','肘部转轴准确但袖口随肩抬起。保持姿势，比较调整前后的顶点权重与袖口位置。');
pair('paint','n6 n7','底色大区分决定整体质感，分区细节要在实际观看距离下才容易判断。','分别保留基础色、大色块和细节叠加后的预览，固定光源，在近景和目标视距交替检查。','关掉细节层后脸型仍清楚。恢复细节时若毛孔盖过轮廓，先缩小细节强度再看。');
pair('component','n8 14.5','把一个对象拆成可组合能力之后，还需给数据和界面划清职责。','改变一个实例的状态，核对共享数据与实例数据。移除该实例后再检查其他对象和界面。','两个物品共享一份图标，各有自己的数量。修改一个物品的数量时，第二个物品不变。');


const projectExamples={
'原创命题简报':'用一页列出要验证的选择，把画面说明和规则条件分开。',
'需求范围表':'把最小可运行路径画成实线，删除后仍可演示的环节画成虚线。',
'JD与作品映射':'取一条职责，附对应的文件名、页码或演示时间码。缺证据的项目留空。',
'验收和风险清单':'在每条风险后写发生信号和保底做法。例行检查时，先查最早影响后续交接的一项。',
'流程及资产清单':'将输入、源件、导出件和接收端列在同一行，标出仍需对方提供的文件。',
'参考与授权表':'给参考和可交付素材分栏。来源页只说明可查看时，不把原图放进提交包。',
'验证样例':'只跑一次代表性操作或一个代表性镜头，把预期与结果留在同一屏。',
'预制作检查表':'试用占位内容走一遍。列出哪些缺项会让下一环节完全无法开始。',
'核心初版':'保留第一次能独立打开的版本，先确认最关键的一个结果。',
'核心交付样例':'把初版交给没参与制作的同学，记下他需要你解释的第一步。',
'功能/资产完整版本':'恢复先前暂时省去的约束，检查原本成立的结论是否改变。',
'迭代记录':'示例行写成“v01 缺少输入说明 → v02 将条件标在入口 → 再交给同伴试用”。',
'整合版本':'将两份源件放入干净目录，查找第一处引用缺失或表现差异。',
'边界测试样例':'选一个刚好达到限制的输入和一个刚好超出的输入，写明两者各自应看到什么。',
'修改前后对照':'给同一个对象截取相同位置的两个版本，标注变化只来自哪里。',
'整合检查清单':'从接收者的环境重新打开成品，分别核对入口、主要结果和结束状态。',
'专项测试计划':'把验收原文拆成假设、固定条件、变化项与失败判据。',
'观察与数据记录':'记录“第12秒返回上一页”，把“看不懂提示”留在待核实原因一栏。',
'问题优先级表':'把阻止验收的缺项放在仅影响观感的细节之前，给两者分别写证据。',
'改进报告':'用同一条件复查旧问题，再追加一个相邻场景，防止修好一处又破坏另一处。',
'最终作品源文件与清单':'为每个输出保留可编辑源件，在清单中写打开顺序、版本与依赖。',
'JD匹配验收表':'请同伴随机挑一条招聘职责，验证能否从表中直接找到对应工作证据。',
'演示录像':'开头展示结果，中段回到关键操作，结尾展示一次调整前后的同条件对照。',
'作品集案例与复盘':'保留一项被放弃的方案，说明当时有哪些限制、依据和仍未解决的问题。'
};


const projectMethods={
'系统策划':'rules|用一笔奖励走完领取、兑换和升级，把库存前后值连到选择结果。',
'数值策划':'eco|从输入参数追到一行结算结果，改动后重新计算相邻两档。',
'战斗与玩法策划':'act|将同一段游戏操作的输入、提示、反馈标到同一条时间线上。',
'关卡策划':'level|把入口到出口的第一次走法画回平面图，标出意外停顿的位置。',
'任务策划':'quest|对照任务状态检查领取、离开和继续时的提示文本。',
'剧情/文案策划':'branch|让两种选择回到同一对白，分别列出玩家和角色已经知道的事。',
'技术策划':'config|用一行配置驱动样例，交给另一人只改一个值并重跑。',
'角色原画':'concept|把正面稿与游戏视角的剪影并排，圈出最能说明职业的部位。',
'场景原画':'scene|将透视草图叠在灰模截图上，用相同机位核对尺度与焦点。',
'3D角色':'char|固定角色姿势和机位，核对模型与设定的比例及关节变化。',
'3D场景/道具':'asset|在同一单位下拼接两件模块，检查接缝、轴心和纹理密度。',
'地编':'world|走一次主要路线，给遮挡目标的场景元素标出坐标与截图。',
'灯光':'light|锁定机位和曝光，对照主光与合成光下的层次。',
'绑定':'rig|在极限姿势与回零之间切换，记录控制器和网格是否同时恢复。',
'动画':'motion|对齐参考与成片的接触帧，检查支撑脚和重心轨迹。',
'特效':'vfx|将轮廓、亮度与消散层各录一遍，再核对合成时刻。',
'游戏UI/UX':'ui|沿用户任务测试正常、等待、取消三种状态，记录每次点击的去向。',
'技术美术':'tool|用相同输入对照手工与工具输出，保留误差和需要人工确认的字段。',
'客户端开发':'code|跟踪一个对象从创建到释放的完整过程，切换场景后再执行一次。',
'服务端开发':'net|在本地样例中用同一回合号核对确认状态与两个客户端显示。',
'引擎/工具开发':'tool|把最小工程交给新使用者，从导入样本一直检查到下游打开结果。',
'QA测试':'qa|交给同伴一份带构建号的短复现记录，核对他停在哪一步。',
'游戏音频':'mix|把触发日志对齐到录音时间线，确认环境变化后旧声音按约定退出。',
'CG/过场动画':'film|将分镜、预演和输出的同一个切点并排，确认关键信息在切走前可读。',
'游戏数据分析':'data|用三条匿名样本手算，再对照查询中的去重键、分母和时间窗。',
'运营/发行':'ops|把一个渠道的触达、参与和反馈对齐到同一时间窗。',
'项目管理':'scope|沿最长依赖逐项核对可用工作日，说明延期时要推迟的任务。'
};
const projStages={
'命题和验收规划':['brief','scope','job','scope'],'方案与技术预验证':['handoff','look','','qa'],'实现核心交付一':['','','','version'],'实现核心交付二':['handoff','qa','test','build'],'测试和改进':['qa','test','qa','test'],'作品集和求职交付':['handoff','job','show','show']
};
function pick(x){
 let {t,s,mi,li,it,m}=x,role=t.name,theme=it.theme;
 if(!s){let [id,operation,example]=common[mi*4+li].split('|');return {id,operation,example}}
 if(s===1){const item=foundations[t.group].split('|')[mi*4+li],cut=item.indexOf(' ');return {id:item.slice(0,cut),example:basics[t.group].split("|")[mi*4+li],operation:item.slice(cut+1)}}
 if(s===3){
 const [base,example]=projectMethods[role].split('|');
 const id=role==='数值策划'?'brief config curve curve eco config eco build data curve curve build brief handoff show show'.split(' ')[mi*4+li]:projStages[m.name]?.[li]||base;
 return {id,example:example+(projectExamples[it.output]||pairs[id].example),operation:['先在本次命题中圈出影响「'+it.output+'」的一个硬条件，写出可观察的结果。','给「'+it.output+'」保留一项做过的选择，写出放弃另一种做法的依据。','抽出「'+it.output+'」的一个关键片段，让接收者只凭这个片段核对要求。','把「'+it.output+'」的初版和复核结果并排存放，列出尚未验证的项目。'][li],third:pairs[base].ids[0]};
 }
 let id=tracks[role].split(' ')[mi];
 const name=theme+' '+it.output;
 if(/真实JD|招聘|岗位证据/.test(name))id='job';
 else if(/答辩|作品集|案例页|演示视频|展示视频|排版作品|作品过程/.test(name))id='show';
 else if(/LOD|减面/.test(name))id='lod';
 else if(/盲测|邀请使用|三次试玩|用户测试|试玩观察|测试策略差异|试玩难度/.test(theme))id='test';
 else if(/版本库|构建打包|清理工程|打包运行|稳定打包/.test(theme))id='version';
 else if(/经验与等级|经验曲线/.test(theme))id='xp';
 else if(/关卡策划|地编/.test(role)&&/回环|白盒|尺度|空间/.test(theme))id='level';
 else if(/行为树|感知条件|攻击和追击/.test(name))id='ai';
 else if(/HUD/.test(theme))id='hud';
 else if(/渲染开销|性能预算|检测动画或特效开销|检查贴图内存|GPU瓶颈/.test(theme))id='perf';
 else if(/服务端开发/.test(role)&&/重连|持久|数据库/.test(theme))id='net';
 else if(/配置表|字段类型|导表|Schema/.test(theme))id='config';
 else if(/编写核心测试|回归|测试报告/.test(theme)&&/开发|QA/.test(role))id='build';
 else if(/技术美术|引擎\/工具开发/.test(role)&&/工具界面|用户操作|错误提示/.test(theme))id='tool';
 if(id==='curve'&&!/曲线|等级成长/.test(theme))id='calc';
 if(role==='项目管理'&&/沟通|协作|需求|变更|责任|风险|决策/.test(theme))id='decision';
 if(role==='游戏数据分析'&&/报告|结论|建议|看板|复盘|报表|展示/.test(theme))id='report';
 if(/处理资源异常|测试丢失资源|修复阻塞|回归测试|验证升级|验证版本回归|编写测试|单元测试|测试加载|异常退出/.test(theme))id='inspection';
 if(/安装|使用说明|打包运行配置|编写文档|整理Shader源码|整理源模型|整理协议和架构|运行说明|源码包|整理动作源文件/.test(theme))id='doc';
 if(/转台|录制漫游|录制动作|录制效果|录制控制|录制工具|录制运行|录制多端|录制互动|录制对比/.test(theme))id='show';
 if(role==='数值策划'&&mi===7&&li<3)id='calc';
 if(role==='服务端开发'&&mi===10)id='net';
 if(role==='3D角色'&&theme==='核对预算')id='mesh';
 if(role==='3D角色'&&theme==='检查贴图内存')id='asset';
 if(role==='技术美术'&&/光照|材质|Shader/.test(theme))id='shader';
 if(role==='QA测试'&&/报告|总结|发布风险/.test(theme))id='qa';
 if(role==='项目管理'&&mi===5)id='decision';
 if(role==='系统策划'&&theme.includes('强化、平衡'))id='eco';
 if(/导出基础测试包|自动化测试/.test(theme))id='build';
 if(/划分里程碑|排期|估算任务时长/.test(theme))id='scope';
 if(role==='3D角色'&&theme==='修整问题')id='inspection';
 if(role==='战斗与玩法策划'&&/技能|冷却|时序|状态/.test(theme)&&mi===6)id='act';
 if(role==='战斗与玩法策划'&&mi===13)id='test';
 if(theme==='比较线性、幂和分段的属性成长')id='curve';
 if(role==='数值策划'&&/保底|随机掉落|Monte Carlo/.test(theme))id='chance';
 if(role==='数值策划'&&/埋点|后台/.test(theme))id='data';
 if(role==='动画'&&mi===6)id='blend';
 if(role==='项目管理'&&mi===3)id='risk';
 if(role==='项目管理'&&mi===5)id='retro';
 if(role==='3D角色'&&/头发|发片|发束/.test(theme))id='hair';
 if(id==='perf'||/性能证据|贴图内存|帧耗|Draw Call/.test(theme))id='profile';
 if(role==='服务端开发'&&[1,2,6,7].includes(mi))id='protocol';
 if(role==='服务端开发'&&mi===9)id='cost';
 if(role==='客户端开发'&&mi===1||role==='引擎/工具开发'&&mi===2)id='component';
 if(role==='3D角色'&&[6,7].includes(mi)||role==='3D场景/道具'&&mi===3)id='uv';
 if(role==='3D角色'&&mi===8)id='paint';
 if(role==='3D角色'&&mi===5||role==='绑定'&&[3,4].includes(mi))id='skin';
 if(theme==='布置展示灯光')id='light';
 if(role==='系统策划'&&theme.includes('路径和分群'))id='data';
 if(role==='技术美术'&&theme==='生成可复用样例')id='tool';
 if(role==='游戏音频'&&theme==='记录素材授权')id='handoff';
 if(role==='引擎/工具开发'&&mi===0&&id==='code')id='component';
 if(role==='项目管理'&&mi===5&&li===3)id='decision';
 const base=projectMethods[role].split('|')[0];
 const third=/show|inspection|build|doc|test|version|handoff|job/.test(id)?pairs[base].ids[0]:null;
 return {id,third};
}
const special={
'数值策划|比较线性、幂和分段的属性成长':{
 input:'用12级做对照。三个方案的1级属性都为100，12级都为188。把未取整的值留给图表，显示时再保留两位小数。',
 sample:'设 n＝等级−1。线性值为100＋8n，幂曲线为100＋88(n/11)²。分段曲线前4次各加11，后7次每次加44/7。第5级三项为132、111.64、144，第6级为140、118.18、150.29。三者第12级都回到188。',
 steps:['在 A2:A13 填入1到12。B2 输入 =100+8*(A2-1)，C2 输入 =100+88*((A2-1)/11)^2，D2 输入 =100+11*MIN(A2-1,4)+44/7*MAX(A2-5,0)。选中 B2:D13 后向下填充。','从 E3 输入 =B3-B2，向右复制至 G3，再向下填到13行。选 A1:D13 插入折线图，检查 D6 到 D7 的增量为何从11变成约6.29。','将解锁线设在140。分别找到第一个达到门槛的等级，再讨论同样的终点为什么会让解锁提前。保留未取整的计算列。'],
 checks:['第1级三列为100，第12级三列为188。每列11次差分的和都应为88。','线性、幂、分段三条线首次达到140应是第6、9、5级。若结果不同，先检查是否把等级直接当成了增长次数。'],
 example:'复算第5级时，n＝4，幂值为100＋88×16/121≈111.64。第6级起改的是分段增量，前4次已经获得的44点要保留。'},
'3D角色|制作LOD':{
 input:'打开向导角色的基准网格，保留原骨架、材质与站立和屈肘两个姿势。作业统一比较LOD0、LOD1、LOD2三档。',
 sample:'课堂预算依次为48,000、24,000、10,000个三角面。若第二档的帽檐突然变直，先恢复弧边细分，再从帽顶平面省回相同面数。检查肘部弯曲时袖口有无塌陷。',
 steps:['在 Blender 中复制基准网格，开启统计显示。在副本上用 Decimate 预览减面幅度，保留帽檐外沿和肘部环线。记录实际三角面数。','在骨骼网格编辑器里导入两档简化网格，分别强制显示 LOD0、1、2。固定镜头，把站姿和屈肘两组截图叠看。','恢复自动选档，缓慢拉远再靠近，记下两次切换的屏幕占比、材质槽和最先跳变的部位。改一处网格后按相同路线重录。'],
 checks:['三档各有实测三角面数、材质槽和同机位截图，标清和课堂预算的差距。','两个姿势均能切换，帽檐与袖口没有突然消失或明显塌陷。附修正前后对照。']},
'项目管理|定义范围及目标':{
 input:'同一份竖切片计划共两周，每周5个工作日。第10个工作日要交一段可走关卡、一项维修功能和可运行构建。',
 sample:'第1日确定范围，第5日灰盒可走、维修能单独验证，第9日联调，第10日交QA验收。正式配音和精修材质暂缓。若第5日规则还没接上，先用占位素材打通主路。',
 steps:['在目标表分开写必须交付、明确不做、完成条件。给每个条目标负责人和最晚交接日。','把十个工作日排成十列，灰盒和规则可以并行，联调要等两者都可用。画出依赖并圈出没有余量的任务。','假设灰盒晚一天，重排剩余工作。写清删掉哪项表现仍能让QA走完一次维修并到达出口。'],
 checks:['两周合计10个工作日，工期与人日分列，联调日期晚于两个依赖的交付时间。','每项必做任务有接收人和检查方法，裁剪后仍能从入口走到结果。']},
'角色原画|收集文化和风格参考':{
 input:'给雨天工作的雾港修理师做一块参考板。收集至少8项独立来源，从中整理6张设计卡。两张卡各对比两项来源，其余四张卡各用一项。',
 sample:'第一张卡把两种雨衣的肩部搭接方式并排，标出抬臂时可能积水的位置；第二张比较两种工具袋固定点。剩下四张分别说明鞋底、面料、配色和轮廓。',
 steps:['在 PureRef 按功能收集8项以上可追溯的参考，给每项标作者、出处及观察部位。','在 Photoshop 排6张卡。前两张各比较两项来源，在图旁写采用哪一点及原因。后四张各提炼一个可画的结构或材质选择。','关掉参考图，用小剪影验证三条决定。请同伴指出职业和防雨结构，把读不出的细节退回参考板。'],
 checks:['至少8项来源均能从6张卡反查，不能把同图的多个裁切当成多个来源。','写出3个关键词，每个能指向具体形状、材质或功能依据。']},
'战斗与玩法策划|实现攻击和追击':{
 sample:'游戏原型里的光点机器人先等候，看到光点后靠近，进入标记区只播放一次彩色触碰动画，再返回起点。若光点中途消失，应取消靠近并在下一轮重新判断。',
 steps:['在黑板中显示目标是否可见、是否抵达和动作是否结束。用三个布尔值分别描述等待、移动、触碰和返回，给返回设置单独状态。','在行为树的选择节点下把返回分支放在重复触发之前。用顺序节点串起可见检查、移动和触碰，触碰完成后清空目标并转入返回。','在游戏编辑器里先完成一次，再在移动途中移除光点，最后恢复光点。录下三次节点高亮，比较有没有旧移动或重复动画。'],
 checks:['一次到达只触发一次反馈，再次出现光点后可以重新响应。','移除目标后不会一直停在移动节点，回到等待时没有旧目标。']}
};
const curveKey='数值策划|比较线性、幂和分段的属性成长';
v212SeedRows[curveKey]=Array.from({length:12},(_,n)=>[String(n+1),...(n===0?['100','100','100','','','','初值']:n===11?['188','188','188','','','','终点校验']:['','','','','','',n===4?'拐点':''])]);
const old212=v212LessonData;
v212LessonData=function(x){const d=old212(x);return d?{...d,...special[x.t.name+'|'+d.theme],...course223.lookup(x.t,x.s,x.it)}:d};
for(const name of ['项目管理','角色原画']){
 const key=Object.keys(special).find(k=>k.startsWith(name+'|')),d=special[key];v208First[name]=[d.input,d.steps,d.checks];v208ExamplesFirst[name]=d.sample
}
special['系统策划|强化、平衡、延迟与涌现']={
 input:'初始库存10，每轮先收上轮以前到期的货，再消耗最多3件。消耗后库存低于5就订5件，每轮最多下单一次，先不看在途量。做即时补货和延迟两轮两张表。',
 sample:'延迟版第1轮剩7，第2轮剩4并下单，第3轮只剩1又订5。第4轮第一批到货后剩3，又发起采购。第5、6轮末分别剩5、7。把在途量也算进采购判断，再看重复下单是否减少。',
 steps:['画“可用库存下降→订单增加→到货增加→库存回升”，在订单到货间标出两轮延迟。另画工位升级与收益的强化回路。','在表中逐轮列期初、到货、实际消耗、下单、期末与在途。即时版下单后当轮入库，延迟版第 t 轮发出的订单在第 t+2 轮开始到账。','复制延迟版，将触发条件改成库存加在途低于5。比较缺货轮数、在途峰值与期末存量，判断减少订单是否带来了新问题。'],
 checks:['原延迟版六轮末库存依次为7、4、1、3、5、7，即时版为7、9、6、8、5、7。每轮都能从期初和收支复算。','查明重复下单发生在哪轮。写明什么样的实测结果会推翻你的判断。']};
v212Lessons['系统策划'][3][6]='轮次|期初|到货|实际消耗|下单|期末|在途|未满足需求';
v212SeedRows['系统策划|强化、平衡、延迟与涌现']=[['1','10','0','3','0','7','0','0'],['2','7','0','3','5','4','5','0'],['3','4','','','','','','']];
const startingReview={
'系统策划':'请没读过简报的人圈出维修前后各能到达的区域。若只能复述功能名，回到目标卡补上玩家行为变化。',
'数值策划':'把JD中的一句数值职责拆成变量、单位和可验证的问题。用三次探索的材料总数手算一次，说明还缺哪项真实依据。',
'战斗与玩法策划':'任选录像中的一次玩家操作，给输入与可见结果分别标时间码。不能从画面确定的内部规则一律写成假设。',
'关卡策划':'沿着码头到信标的草图用手指走一遍，每到转折点说出玩家能做的动作。把没有对应空间的动词圈出来，留到白盒阶段核对。',
'任务策划':'把找回零件的任务分别讲给写对白和制作场景的同伴听。两人能否说出交付对象、所需数量和交付地点？',
'剧情/文案策划':'给一个世界规则写出允许与禁止的两种情况。把角色名字遮住，检查规则是否仍能解释角色的选择。',
'技术策划':'让程序只读需求表，分别推算零件为4和5时维修台应该显示什么。把无法推算的条件补进表里。',
'场景原画':'让同伴在无文字的俯视草图上指出入口、停留处和出口，再看情绪参考是否支持这些功能。',
'3D角色':'在正侧设定上标出同一组头顶、腰线和鞋底基准。两张图不一致时先列给原画确认，暂不擅自改变比例。',
'3D场景/道具':'给参考板上的一个道具找尺度依据。若看不到人或标准件，记录估计范围与后续需要核对的尺寸。',
'地编':'在初始地图上从出生点画到目标。标出最先可能看错方向的路口，说明打算用什么地标引导。',
'灯光':'把一张参考图转成灰度，标出主体最亮面与最暗面。先解释光从哪里来，再考虑在引擎里选什么灯。',
'绑定':'在骨骼图上从手腕沿父级追到根节点，写出抬肩时哪些部件应该跟随。没有控制器也能先核对这条关系。',
'动画':'把参考录像停在脚第一次触地、身体最低和脚离地三帧。逐帧圈出支撑位置，说明哪一帧最能表现重量。',
'特效':'用三张黑白小图表达提示、确认和消退。让同伴按先后顺序排列，检查能否看出哪个瞬间发生了游戏事件。',
'游戏UI/UX':'用一句话写出玩家的目标，暂时遮住按钮名称。请同伴只按需求简报复述如何开始、何时算完成。',
'技术美术':'把一块模型从顶点输入追到屏幕像素。在调试截图上标明你能直接看到的阶段和仍需进一步测量的部分。',
'客户端开发':'将提交内容导出到新目录，按README重新启动，确认第一个可见结果与原工程一致。',
'服务端开发':'从空目录启动同机示例。只检查初始化完成与正常退出两条日志，后续房间功能留到会话模块。',
'引擎/工具开发':'让同伴只按构建说明编译最小目标。把他不得不询问的第一项依赖补进说明，再从空构建目录重试。',
'QA测试':'从需求中挑一条成功条件和一条必须拒绝的条件，给两者各写一个可观察结果。还没有构建时实测栏留空。',
'游戏音频':'把成功、失败和普通交互的参考片段打乱。请同伴只听声音区分三类事件，记录最容易混淆的一对。',
'CG/过场动画':'让同伴按剧本中的动作复述情绪转折。若必须先解释人物背景才能理解，标出需要提前出现的信息。',
'游戏数据分析':'手写三名匿名玩家的两日登录与付费记录，给DAU、次留和付费各圈出参与计算的用户，特别检查重复登录。',
'运营/发行':'选两款同品类产品，逐条标记你对受众的判断来自商店信息、评论还是个人猜测。保留一条反例。'
};

const extra={
 '数值策划|比较线性、幂和分段的属性成长':'把三条线的终点都锁在188，再比较首次达到140的等级。不要在中途将结果取整。',
 '项目管理|定义范围及目标':'把计划标成第1至第10个工作日。一个任务做两天、两个人同时参与，工期仍是两天，投入是四人日。',
 '角色原画|收集文化和风格参考':'在卡片下方留出来源编号。第一张用01和02，第二张用03和04，剩下四张依次用05至08。',
 '3D角色|制作LOD':'把每档的站立与屈肘图排成两行三列。沿帽檐和袖口画两条基准线，指出差异来自面数、骨骼权重还是材质。',
 '关卡策划|标记主路支路回环':'在图上临时遮住 B 到 C 的线，沿 B→E→F→C 走一遍。若只剩通往宝箱的死端，说明支路还没有回接。',
 '战斗与玩法策划|实现攻击和追击':'在编辑器中冻结一次游戏画面，记下当前节点、目标是否仍可见、退出条件三项。恢复播放后验证下一次切换。',
 '游戏数据分析|检查缺失重复':'保留原始表。把两行同ID的记录和一行无时间的记录分开标记，分别统计去重和时间缺失对人数的影响。'
};
const clean=(txt,key)=>{let v=txt.replaceAll('本阶段的作品资料可以在学习成果中统一整理，作为后续制作和作品集说明的材料。','请在本地整理源件、验证记录和交接说明。');
 if(key.startsWith('项目管理|'))v=v.replace(/四周教学切片/g,'两周（10个工作日）的教学切片').replace(/10天雾港/g,'10个工作日的雾港');
 if(key==='3D角色|制作LOD')v=v.replace('至少两档LOD','LOD0、LOD1、LOD2三档').replace('贴图需求需要配合最终使用范围与资源预算，不能仅以单张源文件的清晰程度判断。','先对照上节课的面数预算，找出必须保留的轮廓和形变区域。');
 if(key===curveKey)v=v.replace('同步计算HP、防御和百分比属性，画每级绝对增量与相对增幅，确定整数化规则。','画每级增量图，比较首次达到140的等级。HP与防御属性留作选做。');
 return v};
function review(x){
 const {t,s,it,mi,li}=x,role=t.name,key=role+'|'+it.theme,choice=pick(x),method=pairs[choice.id];
 if(!method)throw Error('Missing workflow '+[role,s,mi,li,choice.id]);
 const ids=[...new Set([...method.ids,choice.third].filter(Boolean))].slice(0,3);
 const d=s===2?(v212LessonData(x)||v211LessonData(x)||{...v208Data(x),sample:v208ExamplesFirst[role]}):null;
 const sample=d?.sample||choice.example||method.example;
 const operation=extra[key]||(s===2&&!mi&&!li&&startingReview[role])||choice.operation||method.action;
 const steps=d?.steps||[choice.operation||method.action,x.p?.work||x.it.theme,method.action];
 const checks=d?.checks||[x.p?.accept||x.p?.check||'让另一人按记录重做一次，指出哪一步得到了预期结果。'];
 const patch=course223.lookup(t,s,it);return {key,method,ids,sample,operation,steps,checks,choice,output:it.output,role,theme:patch.name||it.theme,...patch};
}
function refCard(id,i){
 const [tag,desc,title,url]=articles[id],host=new URL(url).hostname.replace('www.',''),zh=host.includes('zhihu');
 return '<div class="w222-ref"><b>'+['A','B','C'][i]+' · '+esc(tag)+'</b><p>'+esc(desc)+'</p><a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(title)+' ↗</a><small>'+esc(zh?'知乎 · 仅据公开摘要，可能需要登录':host)+'</small></div>'
}
function compare(d){
 return '<details class="w222-compare"><summary>对照阅读 · '+d.ids.map(id=>esc(articles[id][0])).join(' / ')+'</summary><div class="w222-refs">'+d.ids.map(refCard).join('')+'</div><p>'+esc(d.method.reason)+'</p></details>'
}
function sheet(d){
 const rows=[['岗位或方向',d.role],['课题',d.theme],['本次交付',d.output],['课堂例子',d.sample],['对照结论',d.method.reason],...d.ids.map((id,i)=>['资料'+(i+1)+(articles[id][3].includes('zhihu.com')?'（公开摘要）':''),articles[id][2],articles[id][1],articles[id][3]]),['操作','参考步骤','我的实际输入','产出或观察'],...d.steps.map((v,i)=>[i+1,v,'','']),['复核',d.operation,'',''],...d.checks.map(c=>['验收',c,'',''])];
 const csv='\ufeff'+rows.map(row=>[0,1,2,3].map(i=>'"'+String(row[i]??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');
 v40Download(new Blob([csv],{type:'text/csv;charset=utf-8'}),(d.role+'-'+d.output).replace(/[\\/:*?"<>|]/g,'-').slice(0,64)+'-流程与范例.csv')
}
function insert(root,x,project=false){
 if(!root||root.querySelector('.w222'))return;
 if(x.s===0){const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(walker.nextNode()){let n=walker.currentNode;if(n.data.includes('课堂活动导出的匿名学习记录'))n.data=n.data.replace('课堂活动导出的匿名学习记录（JSON）或截图','本课可编辑源件或操作截图')}}
 const d=review(x),el=document.createElement('section');el.className='w222';el.dataset.lecture=[x.s,x.mi,x.li].join('-');el.dataset.refs=d.ids.join(' ');
 const guide=root.querySelector('.v202-practice-guide');
 const sample=project?d.choice.example:d.sample;
 
 const steps=guide?.querySelector('ol'),list=steps?[...steps.querySelectorAll('li p')]:[];
 let exampleNote='';
 if(x.s===2){
  const cols=v212LessonData(x)?.columns||v211SheetColumns[x.t.name]?.[x.li-1]?.split('|')||v221Opening[x.t.name]?.[0]?.split('|');
  if(cols)exampleNote='在练习表中先填「'+cols[0]+'」和「'+cols[1]+'」，再按实际结果补齐其余列。';
 }
 const task=(project||x.s<2&&!d.core)?d.method.action:d.operation;
 
 if(project){d.steps=[x.it.theme,d.operation,d.method.action];d.checks=[x.t.project.acceptance];}
 if(x.s<2){const criteria=[...root.querySelectorAll('.v208-criterion')].map(n=>n.textContent.replace(/^•\s*/,''));if(criteria.length)d.checks=criteria}
 el.innerHTML='<div class="w222-lead"><span>制作示范 · 课堂假设</span><p>'+esc(sample)+'</p></div>'+compare(d)
 +'<div class="w222-action"><b>'+esc(project?'本次交付 · '+d.output:'带着这个问题动手')+'</b><p>'+esc(project?d.operation+task:task)+'</p></div>';
 if(x.s<2&&list.length>=3){
  list[0].textContent=d.operation;
  const work=String(x.p.work||x.p.feature||x.it.theme);
  list[1].textContent=work===d.operation?d.method.action:work;
  list[2].textContent='对照「'+x.it.output+'」复核。'+(d.checks[0]);
  d.steps=list.map(v=>v.textContent)
 }
 if(steps&&x.s===2){
  const nodes=[...steps.children];
  if(nodes.length===3){
   const labels=['准备与拆解','制作与对照','检查与交接'];
   nodes.forEach((item,i)=>{let b=item.querySelector('b');if(b)b.textContent=(i+1)+' · '+labels[i]});
   const strategy=document.createElement('details');strategy.className='w222-compare';
   strategy.innerHTML='<summary>看一份对照小样</summary><p>'+esc(d.method.example)+'</p><small>这是演示方法的独立小样。本课的数值和交付要求以起始材料及验收标准为准。</small>';
   if(x.mi>0&&!special[d.key]&&d.method.example!==d.sample)el.querySelector('.w222-compare').append(strategy);
  }
  const checkpoint=document.createElement('div');checkpoint.innerHTML='<b>对照复核</b><p>'+esc(task)+'</p>';checkpoint.className='w222-proof';
  const last=steps.lastElementChild;
  if(last){last.append(checkpoint.firstChild,checkpoint.lastChild);last.lastElementChild.classList.add('w222-extra')}
  el.querySelector('.w222-action').remove();
 }
 if(steps)steps.before(el);else if(project)root.querySelector('summary')?.after(el);else root.prepend(el);
 const save=document.createElement('button');save.type='button';save.className='secondary w222-save';save.textContent='下载流程与范例（CSV）';save.onclick=()=>sheet(d);
 if(guide){const old=guide.querySelector('[data-v212-sheet],[data-v211-sheet],[data-v221-opening-sheet]');if(old){old.after(save);if(old.nextElementSibling?.nextElementSibling?.classList.contains('career-source'))old.nextElementSibling.nextElementSibling.textContent=exampleNote+' “流程与范例”附对照来源，练习表用于实作。工程和图稿请另存源文件。'}else guide.append(save)}
 else el.append(save);
}
const style=document.createElement('style');style.textContent=`
.w222-jobs{margin:18px 0;padding:18px;border:1px solid #545563;border-radius:12px;background:#191b22}.w222-group,.w222-unit{padding:10px 14px;margin:10px 0;border:1px solid #474d5b;border-radius:8px}.w222-group>summary,.w222-unit>summary{cursor:pointer;color:#ffbd82;line-height:1.75}.w222-unit>summary{color:#f6f6fa}.w222{margin:16px 0;min-width:0;overflow-wrap:anywhere;font-size:15px;line-height:1.75;color:#eeeef4}
.w222 .w222-lead,.w222 .w222-action{padding:14px 18px;background:#192735;border-left:3px solid #86c9ff;border-radius:7px}
.w222 .w222-lead span,.w222 .w222-action b{color:#a7dbff;font-weight:700}
.w222 .w222-action{margin-top:12px}
.w222 p,.w222 .w222-ref p{margin:6px 0;color:#e9ecf2;font-size:15px;line-height:1.75}
.w222 details.w222-compare{margin:10px 0;padding:0 14px 2px;background:#201f24;border:1px solid #58525c;border-radius:8px}
.w222 details.w222-compare>summary{cursor:pointer;padding:12px 0;color:#ffba7a;line-height:1.6;font-size:15px;white-space:normal}
.w222-refs{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));margin-bottom:12px}
.w222 .w222-ref{padding:12px;background:#14161c;border-radius:6px}
.w222-ref b,.w222-ref a{color:#ffbe84}.w222-ref small{display:block;color:#b9bdca;margin-top:4px}.w222-ref a{font-size:14px;text-decoration:underline}
.w222-save{white-space:normal;max-width:100%;margin:6px 4px}.v202-practice-guide .w222-extra{color:#bce3ff;line-height:1.8}
`;document.head.append(style);
const mount=v40MountLecture;
v40MountLecture=function(main,t,s,mi,li,lab=''){
 const lesson=mount(main,t,s,mi,li,lab),x=gcl51LessonInfo(t,s,mi,li);if(!lesson||!x)return lesson;
 const key=t.name+'|'+x.it.theme;
 if(s===2){const k=lesson.querySelector('#gcl-pane-0');if(k){const walker=document.createTreeWalker(k,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode;if(n.parentElement?.closest('blockquote,code,pre,.gcl59-critical,a'))continue;const v=clean(n.data,key);if(n.data!==v)n.data=v}}}
 insert(lesson.querySelector('#gcl-pane-2'),x);return lesson;
};
const mountProject=v38MountProject;

v38MountProject=function(root,t,target){
 const result=mountProject(root,t,target);
 root.dataset.role=t.name;
 root.querySelector('.w222-jobs')?.remove();
 const block=document.createElement('section');block.className='w222-jobs';
 block.innerHTML='<h3>就业实战 · 制作练习</h3><p>'+esc(t.project.brief)+'</p>';
 v38Modules(t,3).forEach((m,i)=>{
  const group=document.createElement('details');group.className='w222-group';
  group.innerHTML='<summary>'+esc(m.name)+'</summary>';
  m.items.forEach((it,j)=>{
   const x=gcl51LessonInfo(t,3,i,j),l=document.createElement('details');l.className='w222-unit';
   l.innerHTML='<summary>'+esc(it.output)+'</summary><p>'+esc(it.theme)+'</p>';
   insert(l,x,true);l.querySelector('.w222').before(l.querySelector(':scope > p'));
   if(target&&+target[0]===i&&+target[1]===j){group.open=true;l.open=true}
   group.append(l);
  });block.append(group)
 });root.prepend(block);
 return result
};
return {review,articles,pairs,tracks,common,foundations,projectMethods,insert};
})();

(()=>{
 const mount=v40MountLecture;
 v40MountLecture=function(main,t,s,m,l,lab=''){
  const el=mount(main,t,s,m,l,lab);if(!el||s>2)return el;
  const items=v38Modules(t,s),it=items[m].items[l],e=course223.lookup(t,s,it),d=workshop222.review(gcl51LessonInfo(t,s,m,l));
  const get=sel=>el.querySelector(sel),set=(sel,v)=>{let n=get(sel);if(n&&v)n.textContent=v};
  if(e.name){
   const h=get('.v40-lesson-head h2');h.textContent=e.name;
   const term=document.createElement('span');term.className='v11-title-term';term.textContent='（'+e.en+'）';h.append(term);
   set('.v53-case-heading h4','真实游戏案例 · '+e.name);
  }
  for(const a of el.querySelectorAll('.gcl-prereq a,.gcl57-lesson-link,.v202-finish a')){
   const raw=a.textContent.trim(),key=raw.replace(/\s*↗$/,'');
   const patch=course223.lookup(t,s,{theme:key});if(patch.name)a.textContent=patch.name+(raw===key?'':' ↗')
  }
  const guide=get('.v202-practice-guide');
  const follow=items[m].items[l+1]||items[m+1]?.items[0],label=course223.lookup(t,s,follow).name;
  if(follow&&label&&guide){
   for(const f of guide.querySelectorAll('.v202-finish'))for(const node of f.childNodes){
    if(node.nodeType===3)node.data=node.data.replace(follow.theme,label)
   }
  }
  const prereq=get('.gcl-prereq a');
  if(prereq)prereq.parentElement.replaceChildren('回看上一课 · ',prereq);
  if(e.input){
    let note=get('.gcl51-knowledge-note'),button=note?.querySelector('button');
    if(note){note.textContent='本课从哪里开始：'+e.input+' ';if(button)note.append(button)}
    set('.v202-practice-guide h4 + p',e.input)
  }
  if(e.core)set('.gcl57-core',e.core);
  if(e.sample)set('.v202-worked-example p:last-child',e.sample);
  if(s===2){
   // The worked assignment and its reading chapter must use the same version.
   const p=get('.gcl57-prose'),del=get('.gcl57-delivery'),check=get('.gcl57-check');
   if(del)del.textContent='制作「'+it.output+'」时，'+d.steps[1].replace(/^请/,'');
   if(check){check.innerHTML='<strong>完成后如何判断？</strong> ';check.append(d.checks.join(' '))}
   if(p){
    const opening=get('.gcl57-opening'),worked=get('.gcl57-worked');
    if(opening&&(!l||e.input||/进一步检查相关判断|处理明确职责|明确每部分对外输入/.test(opening.textContent)))opening.remove();
    if(worked&&e.worked)worked.textContent=e.worked;
    else if(worked&&(/在课堂示例「|试着把刚才的判断|营地|星港远征/.test(worked.textContent)||e.input))worked.remove();
    if(!get('.gcl57-worked')&&del&&e.worked){let ex=document.createElement('p');ex.className='gcl57-worked';ex.textContent=e.worked;del.before(ex)}
   }
   if(guide&&get('.gcl-assignment[hidden]'))get('.gcl-assignment[hidden]').remove();
   if(e.steps)guide?.querySelectorAll('ol>li>p:first-of-type').forEach((n,i)=>{if(e.steps[i])n.textContent=e.steps[i]});
  }
  if(it.theme==='提炼最小玩法动词'||it.theme==='识别核心玩法动词'){
    const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    while(walk.nextNode()){
     const n=walk.currentNode;if(n.parentElement.closest('blockquote,figure,.gcl59-critical'))continue;
     n.data=n.data.replace('先在互动实验试玩《信标维修》：移动到不同格子、拿起物品、使用物品点亮信标。','把通行记录逐行拆开，标记玩家主动发起的操作。').replace('观察操作前后的位置、背包及信标状态，再把具体行为概括为可复用的动作词','核对操作前后的位置、可见信息与门的状态。').replace('例如“拿起电池”是具体操作，概括为“拾取”。','例如“走到阴影里”可以概括为“移动”。').replace('先在本课试玩采集、加工和充能','先在纸上推演采集、加工和充能').replace('积分恢复能量充能','积分恢复能量。充能');
    }
    if(s===0)set('.gcl57-worked',e.sample)
  }
  const next=get('.gcl57-next');
  if(next&&follow){
   const link=next.querySelector('a');
   if(link)next.replaceChildren('下一课 · ',link,'，将完成「'+follow.output+'」。')
  }
  if(next&&m===items.length-1&&l===items[m].items.length-1){
   const target=s<2?v38Modules(t,s+1)[0].items[0]:null;
   const go=document.createElement('a');go.className='gcl57-lesson-link';go.href=s<2?v38CourseHref(t.name,s+1,0,0):v38ProjectHref(t.name);
   go.textContent=target?['进入专业方向基础','进入岗位专项'][s]+' · '+(course223.lookup(t,s+1,target).name||target.theme):'进入'+t.name+'就业实战';
   next.textContent='完成「'+it.output+'」后，';next.append(go);
   const btn=get('[data-gcl-next]');if(btn){const link=go.cloneNode(true);link.textContent=['专业方向基础 →','岗位专项 →','就业实战 →'][s];link.className='btn';btn.replaceWith(link)}
  }
  if(s===2&&!l&&!m||s===1&&!l&&!m){
   let prev=get('[data-gcl-prev]'),from=v38Modules(t,s-1),i=from.length-1;
   if(prev){let back=document.createElement('a');back.className='secondary btn';back.href=v38CourseHref(t.name,s-1,i,from[i].items.length-1);back.textContent=s===1?'← 公共基础课':'← 专业方向基础';prev.replaceWith(back)}
  }
  el.dataset.review='223';return el
 }
})();
