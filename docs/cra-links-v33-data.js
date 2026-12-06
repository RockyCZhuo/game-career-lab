/* Course links curated against the actual curriculum, with 0: common, 1: foundation, 2: studio, 3: project. 
 Each checklist row retains its old checkbox id. Syntax functions~role@stage.module.lesson[, ...]~engine-topic[:doc-id][,...]~related (optional). */
const cra33Links={
'系统策划':[
 ['数据验证、查找~数值策划@2.0.1,2.5.0~~|透视与规则表~数值策划@2.7.2,2.2.2~~related','流程及状态条件~1.0.1,2.2.2~~|组件与交互原型~1.0.2,2.4.2~~'],
 ['动态数组与情景模拟~2.3.2,数值策划@2.6.2~~related','配置读取~2.5.1~data:ue-data|触发与状态图~1.1.1,2.5.2~script,collision'],
 ['批量校验~2.6.2,技术策划@2.3.3~~related|行为数据、SQL~2.6.1,游戏数据分析@2.1.1~~','需求追踪~2.7.0,项目管理@2.1.3~~related']
],
'数值策划':[
 ['公式、查找与配置校验~2.0.1,2.2.1~~|成长曲线与透视分析~2.1.1,2.7.2~~','基础统计与CSV~2.6.0,2.6.2,游戏数据分析@2.2.0~~'],
 ['NumPy/Pandas与随机仿真~2.6.2,2.6.3~~|可视化差异~2.7.2~~','SQL聚合~游戏数据分析@2.1.1,游戏数据分析@2.1.2~~'],
 ['求解与参数敏感度~2.3.3,2.5.0~~|实验、模拟框架~2.6.2,2.7.2~~']
],
'战斗策划':[
 ['输入映射~2.1.0~input|角色移动~2.1.1~movement|碰撞与命中~2.5.0~collision|事件/反馈~2.5.2~anim-event,script','技能参数与冷却~2.3.1,2.3.2~data'],
 ['AnimBP与状态机~2.2.0,动画@2.6.1~animation:ue-state|Montage与通知~动画@2.7.0,动画@2.7.1~anim-event|行为树与敌人AI~2.6.1,2.6.2~ai:ue-behavior|GAS和组件技能~2.3.1,2.3.3~ability:ue-ability'],
 ['Profiler与实机调试~2.8.2,技术策划@2.8.2~performance,testing|网络预测~客户端开发@2.8.2,客户端开发@2.8.3~network~related|数据驱动~2.9.0,技术策划@2.3.2~data']
],
'关卡策划':[
 ['视口、Actor与Play~1.1.0,2.2.3~workspace:ue-editor|BSP/Modeling及吸附~2.2.0,2.2.2~blockout:ue-modeling','纸面布局与节点~2.1.0,2.1.1~~'],
 ['Blueprint与触发~2.6.0,2.5.2~script:ue-blueprint,collision|NavMesh和碰撞~2.8.3~navigation:ue-navigation,collision|Sequencer~2.6.1~cinematic:ue-sequencer|灯光导向~2.3.2,2.8.1~lighting'],
 ['PCG~地编@2.5.0,引擎/工具开发@2.8.2~vegetation:ue-pcg~related|World Partition与流送~地编@2.9.0,客户端开发@2.7.1~streaming:ue-worldpartition~related|Insights及性能预算~2.8.3,地编@2.8.0~performance:ue-insights']
],
'玩法策划':[
 ['纸面原型与规则表~2.2.0,2.3.0,2.3.1~~','蓝图/Unity事件、交互~2.4.0,2.4.1~script,collision'],
 ['状态与重置~2.4.0,2.4.2~script|参数配置与调试面板~技术策划@2.3.2,技术策划@2.5.1~data,tools'],
 ['遥测~2.6.0,2.6.1,游戏数据分析@2.0.2~~|程序化生成~引擎/工具开发@2.8.1,引擎/工具开发@2.8.2~vegetation~related|玩家创作编辑工具~技术策划@2.5.1,技术策划@2.5.2~tools~related']
],
'任务策划':[
 ['分支、条件图~2.1.0,2.4.0~~','条件、ID及配置表~2.1.0,2.5.1~~','UE事件与触发~2.1.1,2.3.1~script:ue-blueprint,collision'],
 ['任务状态机~2.1.0,2.3.0~script|数据表~2.5.1,技术策划@2.3.0~data|对话、演出Sequencer~2.2.0,2.2.3~cinematic:ue-sequencer'],
 ['调试、异常可视化~2.4.3,2.5.0~testing|任务工具和自动校验~技术策划@2.5.1,技术策划@2.3.3~tools~related']
],
'剧情/文案策划':[
 ['文档样式、修订~2.5.3,2.5.1~~related','文本ID、角色与配置~2.2.0,2.4.3~~','Twine分支~2.3.0,2.3.2~~'],
 ['对白条件~2.3.1,2.3.2~~|本地化~2.4.2~~|叙事节拍~2.1.1,2.5.1~~|引擎事件~任务策划@2.3.1,2.4.1~script,cinematic'],
 ['Ink/Yarn及对白工具验证~2.3.0,2.3.3~~related|语音演出交接~2.4.1,2.4.3,CG/过场动画@2.7.2~audio,cinematic']
],
'技术策划':[
 ['变量、函数与蓝图事件~2.1.0,2.2.1~script:ue-blueprint|Actor组件~2.2.0~workspace:ue-components','Excel/CSV配置~2.1.1,2.3.1~data','Git~0.3.2,2.7.0~version'],
 ['Blueprint DataTable~2.3.0,2.3.1~data:ue-data|行为树~战斗策划@2.6.2~ai:ue-behavior|编辑器工具/Python校验~2.5.1,2.5.2,2.3.3~tools:ue-python'],
 ['C++接口~2.6.1,客户端开发@2.1.2~script:ue-cpp|Automation Test~2.8.0,客户端开发@2.10.1~testing:ue-test|性能与UGC工具~2.8.2,2.5.2~performance,tools~related']
],
'角色原画':[
 ['PS图层、蒙版、笔刷、选区~2.1.0,2.3.1,1.0.1~~related|色彩~2.6.0,2.6.2~~','PureRef参考整理~2.0.0,2.0.3~~related'],
 ['Blender灰模与姿势/视图~2.5.0,2.2.1~~','PS调色与材质~2.6.1,2.6.2~~'],
 ['三维辅助绘画与材质规范~2.5.2,2.6.1~~|引擎视效检查~2.1.2,1.1.2~assets~related']
],
'场景原画':[
 ['PS透视、构图和绘制~2.2.0,2.2.1,2.5.0~~|蒙版~2.5.1,2.6.1~~related','Blender灰模和相机~2.3.0,2.3.2~camera'],
 ['Kitbash与模块灰模~2.3.0,2.7.0~~related|光影色稿~2.5.0,2.6.1~~|场景布局、材质标注~2.1.0,2.8.1~~'],
 ['UE白盒验证~2.8.0,关卡策划@2.2.2~blockout:ue-blockout|地形、环境叙事工具~2.4.0,地编@2.1.1~terrain']
],
'3D角色':[
 ['ZBrush雕刻、遮罩、细分~2.2.0,2.2.1,2.2.2~~','Maya/Blender拓扑~2.4.0,2.4.2~~|UV~2.6.0,2.6.1~~'],
 ['Substance烘焙~2.7.0,2.7.1~~|PBR和智能材质~2.8.0,2.8.2~material','UE FBX导入~2.9.0,2.9.1~assets:ue-fbx'],
 ['毛发卡~2.3.1,2.3.3~~|绑定与变形预检~2.5.1,2.5.2~rig|LOD/Nanite和性能~2.10.1,2.10.2~mesh:ue-nanite,performance']
],
'3D场景/道具':[
 ['网格模块~2.1.0,2.1.1~~|UV和法线~2.3.0,2.3.2~~','Substance烘焙、贴图~2.3.2,2.4.0,2.4.1~~'],
 ['UE组装~2.5.0,2.5.1~blockout:ue-modeling|碰撞~2.7.1~collision|LOD~2.7.0~mesh|材质实例与照明~2.5.2~material,lighting'],
 ['Trim sheet、程序化材质~2.4.2,技术美术@2.2.2~~related|Nanite、PCG及优化~2.7.3,2.8.1~mesh:ue-nanite,vegetation:ue-pcg,performance']
],
'地编':[
 ['Landscape雕刻/绘制~2.1.1,2.1.2~terrain:ue-landscape|静态网格吸附、模块拼装~2.2.1,2.2.2~blockout,mesh|材质与Foliage~2.6.1,2.5.0~material,vegetation:ue-foliage'],
 ['碰撞与Navigation~2.4.0,2.4.1~collision,navigation|照明~2.7.0,2.7.1~lighting|Level Instance~2.2.2~streaming:ue-levelinstance~related|PCG~2.5.0,2.5.2~vegetation:ue-pcg'],
 ['World Partition、资源流送~2.9.0,客户端开发@2.7.1~streaming:ue-worldpartition~related|HLOD~2.8.2~streaming:ue-hlod,mesh~related|Insights~2.8.0,2.8.1~performance:ue-insights']
],
'灯光':[
 ['光源、曝光和颜色~2.1.0,2.1.1,2.2.0~lighting:ue-light|阴影、Post Process~2.2.2,2.5.1~lighting','相机~CG/过场动画@2.3.1,CG/过场动画@2.5.1~camera'],
 ['Lumen、反射~2.4.0,2.4.2~lighting:ue-lumen|体积雾与HDRI~2.5.0,2.4.0~lighting~related|灯光可视化调试~2.6.1,2.6.3~performance:ue-insights'],
 ['烘焙/实时对照~2.4.0,2.4.1~lighting|色彩管理~2.0.3,2.5.2~~|平台性能~2.6.0,2.6.2~performance']
],
'绑定':[
 ['骨骼层级~2.0.1,2.0.2~rig|蒙皮权重~2.3.0,2.3.1~rig|约束及FK/IK~2.1.0,2.1.1,2.2.1~rig'],
 ['控制器/驱动键~2.2.0,2.2.2~~|变形测试~2.4.0,2.4.1~~|重定向、UE Control Rig~2.7.2~rig:ue-retarget,rig:ue-rig'],
 ['Python批处理~2.6.1,2.6.2~tools:ue-python~related|面部绑定~2.5.0,2.5.1~~|自动校验~2.6.3,2.8.0~~']
],
'动画':[
 ['关键帧、曲线、Dope Sheet~2.2.0,2.2.1,2.2.2~~|Pose~2.0.2,2.3.1~~','视频参考~2.0.0,2.0.1~~'],
 ['AnimBP与Blend Space~2.6.1,2.6.2~animation:ue-state|Montage及通知~2.7.0,2.7.1~anim-event|重定向~绑定@2.7.2~rig:ue-retarget'],
 ['MotionBuilder与动捕清理~2.8.0,2.8.2~~related|程序化动画~2.6.1,2.7.2~animation~related|动画性能~2.8.1,2.8.3~performance']
],
'特效':[
 ['Niagara/VFX发射器、Spawn~2.3.0,2.3.1~vfx:ue-niagara|Lifetime与Velocity~2.3.1,2.3.2~vfx','PS贴图~2.2.0,2.2.1~~'],
 ['材质节点与曲线~2.2.1,2.2.2,2.3.2~material,vfx|碰撞、事件与Animation Notify~2.5.0,2.5.3,动画@2.7.1~collision,script,anim-event'],
 ['HLSL~技术美术@2.3.0,技术美术@2.3.2~material~related|GPU粒子、Flipbook~2.3.3,2.2.0~vfx~related|性能诊断~2.7.1,2.7.3~performance']
],
'游戏UI/UX':[
 ['Figma组件、Variants~2.5.0,2.5.1,2.5.2~~|Auto Layout与原型~2.4.2,2.3.0~~','PS视觉处理~2.4.0,2.4.1~~related'],
 ['交互状态与设计系统~2.2.2,2.5.1,2.7.0~~|UMG/Unity UI~2.6.0,2.6.1~ui:ue-ui,ui:unity-ui|分辨率适配~2.6.2~ui'],
 ['可访问性与手柄导航~2.4.3,2.6.2~ui,input|埋点、性能~2.3.2,2.6.3,游戏数据分析@2.0.2~performance|国际化~剧情/文案策划@2.4.2,2.5.2~~related']
],
'技术美术':[
 ['UE/Unity材质与Shader Graph~2.2.0,2.3.0~material:ue-material,material:unity-shader|Profiler~2.8.0,2.8.1~performance','Blender/Maya资产操作~2.5.0,1.1.1~~','Python基础~2.7.0,2.7.2~tools:ue-python'],
 ['HLSL~2.3.0,2.3.2~material~related|纹理网格预算~2.6.0,2.6.1,2.6.2~mesh,performance|DCC脚本与导入验证~2.5.2,2.7.2~assets,tools'],
 ['RenderDoc/Insights~2.8.0,2.8.1~performance:ue-insights~related|Compute Shader~2.3.0,2.4.2~material~related|PCG~引擎/工具开发@2.8.1,地编@2.5.0~vegetation:ue-pcg|自动化CI~引擎/工具开发@2.1.1,客户端开发@2.10.2~package,testing']
],
'客户端开发':[
 ['C++/C#类、容器与算法~2.0.2,2.1.0,2.1.1~~','IDE断点~2.0.3,1.0.3~testing','Git~2.0.0,2.10.0~version','UE/Unity组件与输入~1.1.2,2.3.0~workspace,input'],
 ['状态系统与数据~2.4.0,2.4.1~script,data|资源加载~2.7.1,2.7.2~assets|界面~2.6.0,2.6.1~ui|网络~2.8.1,2.8.2~network|Profiler~2.9.0,2.9.2~performance'],
 ['异步与对象池~2.7.1,2.9.1~assets,performance:unity-pool|自动化测试~2.10.1~testing|平台适配与CI~2.10.2,2.10.3~package']
],
'服务端开发':[
 ['Go/Java/C++并发~2.0.1,2.2.2~~|网络协议~2.1.0,2.1.1~~','SQL查询与索引~2.3.0,2.3.1,游戏数据分析@2.1.1~~related','Git/Linux~0.3.2,2.8.0~~','HTTP/TCP~2.1.0,2.1.2~~'],
 ['Redis和消息队列~2.2.1,2.9.3~~|权威状态与同步~2.5.0,2.5.2~network|Docker与日志监控~2.8.0,2.8.2~~'],
 ['分布式追踪与压测~2.9.0,2.9.1,2.9.2~~|扩缩容、服务端安全~2.7.0,2.7.1,2.8.3~~related|CI~引擎/工具开发@2.1.0,2.11.1~~']
],
'引擎/工具开发':[
 ['C++内存、线程与容器~2.0.1,2.0.2,服务端开发@2.0.1~~','CMake/Git~2.1.0,0.3.2~~','IDE调试~1.0.3,2.0.3~testing','图形数学~2.3.0,2.3.1~~'],
 ['UE模块/插件~2.5.0,2.5.1~tools:ue-tools|资产导入~2.6.0,2.6.1~assets|Editor tooling~2.5.2,2.7.2~tools|HLSL和Profiler~2.4.1,2.9.1~material,performance'],
 ['Vulkan/DirectX、RenderDoc~2.4.0,2.4.3,2.9.0~performance~related|自动构建跨平台~2.1.0,2.1.3~package']
],
'QA测试':[
 ['Excel用例和缺陷表~2.1.0,2.2.1~~','Jira/TestRail工作流与严重度~2.2.3,2.3.1~~related','录屏和日志~2.2.2~testing'],
 ['Charles/DevTools、UE日志~2.2.2,2.4.1~testing~related|自动化脚本~2.4.0,2.4.2~testing|平台兼容~2.3.1,2.3.2~package'],
 ['CI回归与性能工具~2.4.2,客户端开发@2.10.3~testing,performance|测试数据与风险矩阵~2.1.3,2.5.2~~']
],
'游戏音频':[
 ['采集剪辑、降噪~2.1.0,2.1.1~~|EQ和导出~2.3.0,2.3.1,1.0.1~~','Wwise/FMOD事件~2.5.0,2.6.1~audio'],
 ['参数、RTPC~2.5.2,2.5.3~audio|空间化和混音~2.3.2,2.3.1,2.6.2~audio|引擎触发与循环~2.6.1,2.4.1~audio,script'],
 ['MetaSounds~2.5.0,2.5.2~audio:ue-metasounds~related|音频Profiler~2.7.0,2.7.1~performance~related|动态音乐~2.4.2,2.4.3~audio|批量资源~2.6.0,2.7.2~assets,tools~related']
],
'CG/过场动画':[
 ['分镜工具/PS~2.1.0,2.1.2~~','Blender/Maya相机关键帧~1.1.1,2.3.1,2.5.0~camera','UE Sequencer~2.3.2,2.5.2~cinematic:ue-sequencer'],
 ['Control Rig~绑定@2.2.0,2.4.0~rig:ue-rig|灯光~2.6.0,2.6.1~lighting|镜头轨道/音频~2.5.2,2.7.2~cinematic,audio|Movie Render Queue~2.8.0,2.8.3~cinematic:ue-mrq'],
 ['动捕~动画@2.8.0,2.4.1~~related|实时渲染优化~2.8.1,2.8.2~performance|合成及版本化~2.7.0,2.7.3,0.3.2~version']
],
'游戏数据分析':[
 ['SQL JOIN、聚合、窗口~2.1.1,2.1.2~~','Excel透视~1.1.2,2.6.0~~related','Python Pandas~2.2.0,2.2.1~~','BI图表~2.6.0,2.6.2~~'],
 ['数据清洗~2.2.1,2.2.3~~|留存与漏斗~2.3.0,2.3.2~~|实验分析~2.5.0,2.5.2~~|Dashboard/可复算查询~2.6.2,2.7.0~~'],
 ['dbt与数据仓库~2.1.0,2.7.1~~related|因果推断与数据质量~2.5.3,2.2.1~~related|Git~0.3.2,2.2.3~~']
],
'运营/发行':[
 ['Excel透视与函数~2.4.0,2.4.1,游戏数据分析@2.6.0~~','活动规则、日历与渠道素材~2.2.2,2.3.1,2.3.2~~','BI~1.1.2,游戏数据分析@2.6.2~~'],
 ['SQL基础~游戏数据分析@2.1.1~~|用户分层、留存~2.1.0,游戏数据分析@2.3.0~~|渠道投放、A/B测试~2.4.0,2.4.2~~'],
 ['归因模型~2.4.3,2.5.1~~related|社区舆情工具~2.1.3~~|跨区本地化流程~剧情/文案策划@2.4.2,2.3.3~~related']
],
'项目管理':[
 ['Excel排期与成本~2.1.1,2.1.3~~','Jira/Trello任务、依赖、状态~2.1.0,2.1.2,2.2.1~~','Confluence文档~2.2.3,2.5.0~~related'],
 ['甘特与Sprint~2.1.2,2.1.3~~|风险矩阵~2.3.0,2.3.1~~|质量门禁与跨专业计划~2.4.1,2.2.2~~'],
 ['资源容量~2.0.2,2.5.1~~|自动报表~2.5.0,2.5.3~~related|外包与成本追踪~2.2.0,2.3.2,2.4.0~~related']
]};
