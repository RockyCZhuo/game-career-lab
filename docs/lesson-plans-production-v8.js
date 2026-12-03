registerV8('绑定',`
骨骼规划＝Maya Joint Tool/参考骨架~从网格比例和动画需求定位骨盆、脊柱、四肢与关键关节¦Maya Joint层级/Parent、Outliner~搭出完整骨骼层级，检查父子与命名¦Orient Joint/Local Rotation Axes~统一关节轴和旋转方向，保存轴向显示图¦Maya Outliner批量命名/Channel Box~核对左右后缀、根骨、零位及重复名称
FK与IK＝Maya FK控制曲线/Parent Constraint~建立肩肘腕的FK控制，验证父子旋转¦IK Handle、Pole Vector Constraint~为腿或臂设置IK与极向控制，测试弯曲方向¦Set Driven Key/Blend属性~实现FK/IK切换并检查姿态匹配¦Maya Pose测试/限位属性~测试极限弯折、伸直和切换，记录翻转
控制器与约束＝Maya NURBS Curve/Group/Freeze Transform~设计可读控制器、颜色与零位¦Maya Parent/Point/Orient Constraint~连接控制器和目标，记录约束方向¦Attribute Editor/Add Attribute/Set Driven Key~建立控制属性、默认值、范围及驱动¦Maya Node Editor/Dependency Graph~检查循环依赖、双重变换和约束冲突
蒙皮权重＝Maya Bind Skin/Influences~创建初始蒙皮，限制影响骨数量，核对归一化¦Paint Skin Weights/Smooth~修改肩部权重，使抬臂与扭转自然¦Component Editor/Paint weights~调整膝、肘及过渡影响，检查极端动作¦Weight normalize与Pose比对~检查接缝、穿模与异常顶点，保留权重前后
变形测试＝Maya姿势库/关键帧测试序列~建立抬臂、蹲伏、扭腰、转头等5个极限Pose¦Maya变形观察、线框/权重检查~定位扭转塌陷、拉伸和局部穿插¦Joint辅助骨/驱动或Corrective Blend Shape~制作一个可控辅助变形并定义触发¦相同Pose回归/Playblast~对比问题前后，检查其他区域无退化
面部与辅助＝Excel表情需求/Maya Blend Shape规划~定义至少4个基本表情、眨眼、嘴形及控制范围¦Maya Duplicate/Blend Shape、Shape Editor~制作基础目标，测试0–1权重及组合¦Maya Parent Constraint/附件控制~绑定武器或饰品到对应控制点，测试转换¦Maya Control attributes/Playblast~同步身体、表情和附件动作，观测极端组合
自动化入门＝Maya Python cmds.ls/listRelatives~读取选中对象、骨骼层级和属性，输出检查列表¦Python循环/命名规则、cmds.rename~在测试副本中批量命名，预览避免碰撞¦Maya Python cmds.circle/group/constraint~根据选中关节生成对应控制器骨架与约束¦try/except、Undo Chunk、日志输出~测试空选择、重名、错误对象，并能撤回
引擎导出＝Maya FBX导出、Select Hierarchy/动画Bake~配置骨架、网格、单位和动画导出¦UE FBX Skeleton/Skeletal Mesh Editor~导入并校验骨骼层级、缩放和骨架对应¦UE IK Rig/IK Retargeter~映射骨骼链、重定向一个标准动作并检查¦UE Skeletal Mesh预览/尺寸对照~比较Maya与UE比例、轴向、脚底及骨架
验收和维护＝Maya控制器清单/属性测试~逐一测试控制器，记录允许范围与预期动作¦Maya碰撞/Playblast/极限Pose~定位穿模、异常位移和约束故障¦Paint Skin Weight/Corrective修订~修正一个重点缺陷并在原姿势复测¦README约束与命名规范~记录已知限制、依赖、默认值和维护注意事项
交付＝Maya场景清理/Outliner/引用~移除临时网格、无关材质和失效引用，保存Rig¦README控制图/操作步骤~写控制器使用、IK/FK、重置及已知限制¦Playblast/OBS录制~展示关节、表情、极限变形和控制操作¦Figma案例页/前后对照~呈现骨骼、控制、权重、问题修复及引擎验证
`);
registerV8('动画',`
动作参考＝OBS或手机参考录像、Maya Image Plane~采集原创动作参考，截起势、发力、结束段¦Excel时间码/节拍表~标动作预备、接触、峰值和恢复的时间¦Maya Pose参考/截图~提炼3–5个关键Pose，标动作线、重心和方向¦Word动作简报/对照板~确定动作目的、情绪、节奏、角色风格与约束
身体力学＝Maya Rig控制器/重心曲线~摆出重量转移的三阶段，检查支撑点¦Maya Set Key/Blocking Stepped Tangents~建立动作前的蓄力与反向预备Pose¦Graph Editor/关键帧调整~塑造发力、惯性和跟随动作，检查关节时序¦Playblast/剪影视图~从正侧观察轮廓、重心和平衡，比较两版
时序曲线＝Maya Time Slider/Set Key、帧表~设起止、关键时间点和Pose，记录帧数¦Graph Editor Tangents/曲线手柄~编辑位移/旋转曲线，消除无意突变¦Graph Editor Ease/缓入缓出~比较线性与加减速，标不同力度和节奏¦Playblast逐帧/速度对比~核对动作节拍、停顿、过冲和连续性
移动循环＝Maya Pose/循环关键帧~制作循环待机，起止姿态、曲线连续¦Maya Time Editor/Graph Editor~做行走循环接触、下沉、通过、高点Pose¦Maya曲线及步幅~制作跑步循环，调整悬空、速度和重心¦Playblast/Motion Trail、脚接触检测~检查脚滑、周期接缝及行走速度匹配
战斗动作＝Maya Time Slider/Excel帧表~定义前摇、命中、恢复和可取消段，标技能意图¦Maya Keyframe/Rig控制器~制作预备、发力、命中Pose与轨迹¦Maya Graph Editor/受击姿态~制作受击和恢复，体现方向、重量、可读性¦Playblast/UE预览~观察不同相机下攻击方向与预警，比较帧段
过渡与混合＝UE Skeletal Mesh/Animation FBX Import~导入待机、行走、跑步并匹配Skeleton¦UE AnimBP State Machine/Transition Rules~使用速度和状态条件控制Idling/Move等转换¦UE Blend Space轴和采样点~制作一维或二维速度方向混合，并测试边界¦UE AnimBP Preview/PIE~记录突变、脚滑和延迟，修改混合时间
动画实现＝UE Animation Montage/Slot/Section~按技能类型配置Montage及播放条件¦UE Anim Notify/Notify State~标命中、音效、特效、交互的时点与状态窗口¦UE Root Motion设置/角色移动对比~验证动画位移与移动组件配合，不产生瞬移¦PIE/动画Debug、OBS~检查同步特效、受击中断及重复触发
角色表演＝参考视频/Storyboarder、Maya Pose~分析角色情绪、行动意图与视线节奏¦Maya关键Pose与Blocking~制作表演起承转合，锁定动作重心¦Maya控制器/Graph Editor、面部或手指~调整视线、手势及停顿，体现动机¦Playblast对照时间码~根据反馈修订节拍，比较情绪传达
优化与质量＝Maya FBX Settings/UE Skeleton统计~核对骨架、帧率、单位、动作长度和命名¦UE Animation Compression设置~比较压缩前后文件大小和关节误差¦UE Preview/Playblast、缺陷表~排查脚滑、穿模、Root Motion错位和循环断点¦PIE状态机/攻击与移动串测~回归连续动作、切换、中断、重置并记录
作品集＝Maya源文件/FBX/README~按动作类型、Rig、帧数和授权整理文件¦OBS/Playblast分段录制~展示参考、关键Pose、曲线、最终动作¦UE可交互示范/PIE录制~展示移动混合、战斗Montage和状态转换¦Figma案例页/对照图~解释时间、重心、动作修订与引擎实现取舍
`);
registerV8('特效',`
战斗信息＝Figma技能事件轴/Excel意图字段~明确技能目标、作用范围、友敌和反制需要¦Figma圆形/锥形预警与尺度标注~绘制有效范围、边缘、中心和误差示意¦Figma色板/可读性对照~设计友方、敌方、危险、增益的颜色和形状区别¦Excel时间轴：开始、有效、命中、尾音~对齐动画、判定、声音和视觉反馈时点
形状与剪影＝Photoshop Shape/Brush/蒙版~制作3种元素形状语言，标尖锐、柔和和方向¦Photoshop图层/Alpha草图~绘预警范围、核心轮廓及边缘衰减¦Photoshop画板变体~同一效果制作轻、中、重三种密度和对比¦缩略图/灰阶/场景叠画~在复杂背景检查范围、敌我和危险提示可辨
粒子系统＝Niagara System/Emitter、Spawn Burst或Unity VFX Graph~创建单发射器并配置基本生成及材质¦Niagara Initialize Particle、Shape Location/Add Velocity~设置出生位置、尺度、速度和方向¦Niagara Lifetime/Scale Color/曲线~调整年龄、颜色、尺寸、衰减并绘变化曲线¦Niagara多Emitter/Renderer~组合核心粒子、飞散、余烬或拖尾，分层预览
材质和贴图＝Photoshop Alpha通道/渐变、Texture Import~绘一张透明粒子纹理，控制边缘和分辨率¦UE Material Blend Mode/Opacity/Emissive/Particle Color~接纹理和颜色节点，验证透明/加法表现¦UE材质Noise/Time/Lerp/Scalar Parameter~实现可调溶解或描边效果，保存材质实例¦UE Shader Complexity/Translucency排序~比较叠层、透明排序及过绘，截异常和修正版
时序与层次＝Niagara预警Emitter/用户参数~制作有明确尺寸、颜色和持续时间的预警¦Niagara Burst/速度、Emission和Scale~制作命中爆发，强调接触/方向并控制遮挡¦Niagara Ribbon/Drag/Alpha曲线~制作余迹、减速和透明消散¦Niagara Timeline/Sequencer预览~整合预警→命中→尾迹，参数与判定时点一致
引擎触发＝Blueprint Event/Spawn System at Location~将技能触发、命中和取消事件分开绑定¦Skeletal Mesh Socket、Spawn System Attached~绑定武器或骨骼挂点，核对朝向和偏移¦Niagara Component Activate/Deactivate、Timer~为持续技能设置循环、停止和资源释放¦PIE中断/重入回归~检查取消、死亡、切场景、重复触发是否残留粒子
风格与变体＝PureRef/Photoshop项目风格表~概括形状、对比、色彩和材质的3条风格规则¦Niagara User Parameters/Material Instance~同一模板制作两种元素颜色/形态变体¦Niagara Spawn Count/Scale/Opacity调整~比较视觉密度、遮挡和层次，记录参数¦PIE敌我背景/色觉与可读性观察~在相同背景辨认范围、方向和危险，修订一项
性能＝Niagara Debugger/Stat Niagara~记录系统、发射器、粒子计数和帧时¦UE Shader Complexity/Quad Overdraw~定位大面积透明叠加与昂贵材质¦Niagara Scalability/Culling、Spawn/Lifetime~优化过量粒子、生命周期和远距离剔除¦同场景Stat GPU/Insights~对照前后帧耗和画质，保留可读性
协作和规范＝Excel VFX命名/资源字段~规定系统、发射器、纹理、材质命名和LOD级别¦DataTable/Excel参数接口~列范围、持续、颜色、强度、挂点、默认值¦Anim Notify/音频事件时序表~与动画/音频对齐预警、命中和消散并标误差¦版本记录/反馈清单~按策划、美术、程序反馈修订并复测
作品集＝UE Content Browser/依赖检查~清理临时资源、命名、贴图许可与特效模板¦UE固定机位/黑背景+实机场景~输出三视角和实际战斗截图，检查可读性¦OBS录制预警→命中→消散及参数调整~展示完整效果、变体、粒子与帧时¦Figma/PPT案例页~解释信息目标、形状、材质、粒子、时序和性能取舍
`);
registerV8('游戏UI/UX',`
用户任务＝Figma用户任务卡/Excel需求列~定义玩家何时为何打开界面、完成动作和成功条件¦Figma旅程图/触点标记~列平台、输入方式、情境、疲劳与窗口约束¦Figma流程节点/任务路径~梳理最少点击路径与返回，标系统状态¦Excel痛点影响/频率矩阵~从观察提炼3个可验证问题和优先级
信息架构＝Figma FigJam/Frame、页面节点~分主页、背包、角色等层级，明确导航结构¦Excel内容优先矩阵/Figma信息分组~按使用频率、重要性和任务阶段分配信息¦Figma导航组件/Tab与返回~选导航方式、状态、置顶或分组并说明¦Figma Prototype/流程走查~检查入口、返回、退出、空状态和跨页面
线框和流程＝Figma Frame/灰度矩形、Auto Layout~制作3个低保真关键页面及主要元素尺寸¦Figma Prototype-On Click/Back/Overlay~把主路径连成可点击任务流程，掌握交互触发¦Figma Variants/状态画板~设计空、加载、错误、禁用、确认状态¦Figma进度组件/Prototype~展示等待、成功、失败反馈，检查闭环
视觉规范＝Figma Color/Text Styles或Variables、PS~制定主色、辅色、状态颜色和文字层级¦Figma矢量/网格、Photoshop素材~制作至少6个统一图标并保持边界、线宽和语义¦Figma Layout Grid/Auto Layout间距~建立标准栅格、边距和间距token¦Figma对比度检查/不同分辨率截图~检查文字、图标、状态与背景辨识
组件和状态＝Figma Component/Instance~创建一个按钮、卡片和信息行可复用组件¦Figma Variants/Component Properties~定义默认、hover、选中、禁用、加载状态¦Figma Auto Layout/Constraints/Resizing~制作宽窄屏变化、长文本与图标的适配¦Figma实例覆盖/组件审查~查重复组件、不一致间距、颜色和状态
原型测试＝Figma Prototype/交互热区~连接三类关键任务，保留返回和异常路径¦Excel测试脚本/任务成功定义~设计无引导任务、完成判据与观察清单¦OBS/Figma原型操作记录~观察至少2名同伴的时间、误点、路径及失败¦Figma版本历史/用户测试对照~修订一处流程或状态，复测相同任务
引擎适配＝UE UMG Widget Blueprint/Unity Canvas导入~导入已授权图标字体、切图与资源目录¦UE Widget Event/绑定变量或Unity UI事件~实现数据更新、按钮、选中与错误状态¦UMG Anchors/Scale Box/DPIScale或Unity Canvas Scaler~验证两种比例与键鼠/手柄导航¦UE Widget Animation/Profiler或Unity UI Profiler~检查动画时序、帧耗和异常状态
作品集＝Figma Design System/组件库/导出~整理颜色、字体、栅格、状态和引擎交付¦OBS原型录屏~展示从入口到完成及异常状态的真实操作¦Figma版本对照/测试记录~用测试任务与观察说明修订而非只展示美图¦Figma/PPT作品页~呈现目标、架构、线框、测试、视觉、组件与实机
`);
registerV8('技术美术',`
实时渲染流程＝UE/Unity Frame Debugger与渲染阶段图~识别几何、深度、光照、透明和后处理，标输入输出¦UE Buffer Visualization/Unity Frame Debugger~对比Depth、Normal、BaseColor，解释差异¦UE Material Instance/Shader参数面板~调整一个材质参数并观察渲染结果¦Stat GPU/Profiler同机位~采帧耗和Draw Call，区分CPU/GPU成本
PBR和材质＝UE Material Editor或Unity Shader Graph/PBR节点~连接BaseColor、Normal、Metallic、Roughness¦材质参数/Material Instance~比较不同金属粗糙值和反射表现¦Scalar/Vector Parameter、Instance/Keyword~将两项属性暴露为可调参数，制作两个实例¦固定光照/HDRI对照~比较两个环境下PBR结果，定位法线或色彩误差
Shader基础＝HLSL vertex/fragment或Shader Graph端口~解释顶点位置、UV、插值和片元输出¦HLSL UV scale/offset、Time节点~实现UV平移或旋转，并提供速度参数¦Noise/Step/Smoothstep/Fresnel节点~制作溶解或描边，控制边缘与透明度¦Shader编译日志/预览节点~定位类型、通道和编译错误，保存前后代码
风格化表现＝PureRef/UE视觉参数板~拆解风格目标为亮暗带、轮廓、颜色及材质限制¦Shader Graph Ramp/Lambert点乘/Fresnel~实现色带或边缘并记录参数¦Time/Noise/Scalar Parameter动态控制~增加可调时间/幅度，测试0值和极端¦同场景截图/Shader Complexity~比较可读性、色彩一致、渲染成本和限制
图形数学＝HLSL/C#向量、Normalize/坐标~写3组向量长度、归一化和方向计算并校验¦Dot Product/Normal、向量夹角~用法线与光方向点乘解释明暗，做可调预览¦Matrix Transform Object/World/View Space~验证同一向量在坐标空间中的变换¦Time/Sin/Noise~制作周期变化及随机扰动，标频率与幅度
脚本工具＝Python pathlib/Blender bpy.data~扫描测试目录对象、网格、材质和文件属性¦Python正则/预算校验、Blender统计~检查命名、三角数、贴图尺寸，输出CSV失败项¦Python函数/bpy批处理~实现选中对象的批量重命名或导出预览¦try/except/日志/Dry Run~处理错误路径、重名及空选择，保持可回退
引擎导入管线＝FBX导出配置/Unity AssetPostprocessor或UE Import Settings~定义坐标、单位、材质、网格及贴图规范¦Import Preset/自动设置默认值~建立一套试验导入预设，记录压缩、LOD、sRGB¦批量导入与日志统计~导入5件样例，验证默认配置和失败反馈¦版本库/备份与回滚步骤~写导入前后、重复导入及失败恢复方案
资源预算＝UE Size Map/Texture Stats或Unity Memory Profiler~统计纹理、网格、材质和内存，记录样例预算¦LOD设置/同视角截图~比较不同LOD的三角、渲染和视觉差异¦Stat RHI/Unity Frame Debugger~定位Draw Call、材质槽及批次，标重复项¦Instancing/Texture Atlas或压缩配置~优化重复资源，保证同等可读性并复测
渲染诊断＝RenderDoc Capture/UE Insights~捕获固定机位基线，保存帧事件树和设置¦RenderDoc Event Browser/GPU时间~定位高开销Pass、Draw Call或透明叠加¦材质实例/Shader variant/批处理调整~修改一个瓶颈，保持其他变量不变¦Profiler前后同场景对比~记录CPU/GPU帧时间、内存和画质差异
特效与动画协同＝Niagara Debugger/Anim Blueprint Profiler~测粒子计数、动画更新和成本，标瓶颈¦UE Material参数/辅助Shader效果~实现动画驱动材质或粒子参数，暴露可调值¦Anim Notify/Blueprint Interface/参数契约~规定触发事件、频率、默认值、挂点¦PIE资源缺失/状态测试~模拟错误Skeleton/丢材质/取消，提供安全回退
工具可用性＝Draw.io用户任务、输入输出图~访谈同伴，确定重复环节、目标和可撤销范围¦UE Editor Utility Widget/Python Qt等面板~搭按钮、参数、预览与结果列表¦校验/提示/异常捕获~错误输入给可理解说明，预演而非直接写入¦同伴操作/计时和观察表~记录两次尝试、失败点、用时和修改建议
交付与复盘＝Git源文件/Shader与Python依赖清单~收录材质、脚本、测试数据及使用许可¦最小演示工程/README~提供安装、运行、参数示例和测试路径¦OBS/Profiler对照~展示工具执行、结果和基线前后指标¦Figma/PPT案例页~说明效率问题、技术选择、权衡和适用限制
`);
