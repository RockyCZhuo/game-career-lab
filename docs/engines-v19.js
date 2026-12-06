/* V19 official engines indexed by development goal, never claiming API parity. */
const v19ExtraDocs=[
['ue-components','UE 5.9','Actor / Component 组件','https://dev.epicgames.com/documentation/unreal-engine/components-in-unreal-engine?application_version=5.9&lang=zh-CN','ActorComponent、SceneComponent、PrimitiveComponent'],
['ue-movement','UE 5.9','Movement Components 运动组件','https://dev.epicgames.com/documentation/unreal-engine/movement-components-in-unreal-engine?application_version=5.9&lang=zh-CN','CharacterMovementComponent、Movement Mode'],
['ue-camera','UE 5.9','第一人称相机、Mesh 与动画','https://dev.epicgames.com/documentation/unreal-engine/coder-04-adding-a-firstperson-camera-mesh-and-animation?application_version=5.9&lang=en-US','Camera Component、Yaw、Pitch、角色视角'],
['unity-probuilder','Unity 6.0','ProBuilder 6.0 建模与灰盒','https://docs.unity3d.com/Packages/com.unity.probuilder@6.0/manual/index.html','ProBuilder、几何、网格编辑（安装包）'],
['unity-controller','Unity 6.0','Character Controller 角色控制','https://docs.unity3d.com/6000.0/Documentation/Manual/class-CharacterController.html','CharacterController、Step Offset、Slope Limit'],
['unity-timeline','Unity 6.0','Timeline 1.8 过场和时间轴','https://docs.unity3d.com/Packages/com.unity.timeline@1.8/manual/index.html','Playable Director、Animation/Activation Track（包）'],
['unity-vcs','Unity 6.0','Unity Version Control','https://docs.unity.com/ugs/en-us/manual/devops/manual/unity-version-control','版本控制、工作区、变更与合并（服务）'],
['godot-vcs','Godot','Version control systems 版本控制','https://docs.godotengine.org/en/stable/tutorials/best_practices/version_control_systems.html','可合并资源、Git 插件、忽略缓存'],
['godot-camera','Godot','Camera3D 相机','https://docs.godotengine.org/en/stable/classes/class_camera3d.html','Camera3D、FOV、Near/Far、视口'],
['godot-import','Godot','Importing 3D scenes 导入三维场景','https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/index.html','glTF/FBX、动画与导入设置'],
['godot-skeleton','Godot','Skeleton3D 骨骼','https://docs.godotengine.org/en/stable/classes/class_skeleton3d.html','Skeleton3D、骨骼姿势与父子关系']
].map(([id,engine,title,url,functions])=>({id,engine,title,url,functions,checkedAt:'2026-12-04',version:engine==='UE 5.9'?'Unreal Engine 5.9':engine==='Unity 6.0'?'Unity 6.0 / 指定包':'Godot stable'}));
const v19EngineDocs=new Map([
 ...ue59Docs.map(d=>['ue-'+d.id,{...d,id:'ue-'+d.id,engine:'UE 5.9',functions:d.focus,version:'Unreal Engine 5.9（中文/英文原页）'}]),
 ...v11EngineDocs.map(d=>[d.id,d]),...v19ExtraDocs.map(d=>[d.id,d])
]);
const v19EngineRows=[
['workspace','编辑器、项目与对象组件','编辑器|内容浏览器|场景层级|工程创建|项目设置|Actor|GameObject|节点树|对象组件|组件实现','ue-editor ue-components','unity-objects unity-prefabs','godot-nodes godot-instances','对照对象层级、组件/节点组织、引用关系与实例化。'],
['transform','坐标、变换与枢轴','坐标|Transform|枢轴|旋转|缩放|Node3D|局部坐标|世界坐标|矩阵','ue-editor ue-components','unity-transform','godot-nodes godot-camera','区分世界/局部坐标、轴和单位；引擎默认坐标约定不同，需测量。'],
['blockout','关卡白盒、模块与快速几何','白盒|灰盒|灰模|粗模|空间尺度|关卡布局|模块拆分|模块化场景|地标|纸面布局|几何体|网格吸附|BSP|Blockout|ProBuilder|CSG','ue-blockout ue-modeling','unity-probuilder unity-prefabs unity-transform','godot-csg godot-grid godot-instances','用角色尺寸建立通道、门、平台与模块；对照碰撞、视线和可走性。'],
['input','输入映射、键鼠与手柄','Enhanced Input|Input Map|Input System|输入映射|按键|输入响应|输入Action|手柄|触屏|InputEvent','ue-input','unity-input','godot-inputs','映射 Move/Interact/Attack，验证按下、持续、释放及设备差异。'],
['movement','角色移动、转向与3C','3C|角色移动|角色控制|Character Movement|CharacterController|CharacterBody3D|移动转向|变向|跳跃|急停|手感','ue-movement ue-input','unity-controller unity-input','godot-character godot-inputs','比较同速度的移动、跳跃、转身半径、坡度和控制回馈；不同移动组件语义不相同。'],
['camera','相机、视角与遮挡','Camera|镜头随动|相机|摄像机|镜头|Spring Arm|焦距|视角|遮挡|TPS|FPS|FOV','ue-camera ue-sequencer','unity-camera unity-timeline','godot-camera godot-tracks','同一路径比较相机位置、FOV、遮挡、恢复与镜头切换。'],
['collision','碰撞、射线、触发与命中','碰撞|命中盒|受击盒|Hitbox|Collider|Raycast|射线|触发器|触发区域|Area3D|盲区|视线|阻挡','ue-collision ue-blueprint','unity-collider unity-raycast','godot-physics godot-ray godot-areas','分离阻挡、重叠事件、命中判定和画面；Godot Area2D文档展示触发方法，3D使用Area3D。'],
['physics','刚体与更新循环','刚体|物理|Rigidbody|FixedUpdate|固定步长|游戏循环|帧率|物理模拟|力学','ue-collision ue-movement','unity-rigidbody unity-fixed','godot-physics godot-process','改变固定更新、质量/阻力和帧率，对比移动和碰撞结果。'],
['script','脚本、事件与逻辑状态','蓝图|Blueprint|脚本|事件|状态机|触发逻辑|重置|行为逻辑|GDScript|MonoBehaviour|委托|事件接口','ue-blueprint ue-cpp','unity-events unity-objects','godot-gdscript godot-signals godot-process','以输入→条件→状态→反馈设计可测试事件；蓝图、C#、GDScript不混用。'],
['data','配置资产、表格与资源','数据驱动|配置表|配置Schema|DataTable|属性表|配置数据|ScriptableObject|Resource|技能参数|导入CSV|参数热调','ue-data ue-blueprint','unity-scriptable unity-events','godot-resources godot-gdscript','建立角色/物品配置，检查类型、唯一ID、坏值及共享引用。'],
['navigation','导航、可达空间与寻路','NavMesh|导航|寻路|可达|路径规划|NavigationAgent|AI感知|追击','ue-navigation ue-behavior','unity-nav','godot-nav godot-agent','烘焙导航并验证目标、动态阻碍、失败与重新规划。'],
['ai','行为逻辑、感知和敌人AI','行为树|Behavior Tree|敌人AI|黑板|NPC行为|感知|追击|AI状态|敌群|退战','ue-behavior ue-navigation','unity-nav unity-events','godot-agent godot-signals godot-gdscript','UE行为树为专有实现；Unity/Godot以导航代理和脚本状态/事件组合实现同一教学行为，不假定内置同名行为树。'],
['ability','战斗技能、状态和效果','技能系统|Gameplay Ability|GAS|技能释放|冷却|资源消费|受击|攻击判定|前摇|取消窗口|技能触发','ue-ability ue-blueprint ue-collision','unity-scriptable unity-events unity-collider','godot-resources godot-signals godot-physics','按技能ID、目标、消耗、时序和命中事件设计；GAS是UE专有框架，另两引擎给出组件/事件/资源基础。'],
['animation','动画状态、混合与角色表现','动画状态|动画蓝图|Animation Blueprint|AnimBP|Mecanim|Blend Space|Blend Tree|AnimationTree|动作过渡|状态混合|动画实现','ue-anim ue-state','unity-animation unity-animator unity-blend','godot-anim godot-tracks','设置Idle/Walk/Run/Attack状态，测过渡、优先级与重置。'],
['rig','骨骼、绑定、IK与重定向','Control Rig|IK Rig|FK|IK|骨架|骨骼|蒙皮|权重|绑定|Retarget|重定向|附件','ue-rig ue-skeletal ue-retarget','unity-animation unity-mesh unity-animator','godot-skeleton godot-retarget godot-anim','从骨架、姿势与角色尺寸验证重定向；完整蒙皮制作仍以Maya/Blender等DCC为主。'],
['anim-event','动画事件、碰撞与音效同步','动画通知|Anim Notify|Notify|Animation Event|动画事件|Montage|动画轨道|同步特效|时序帧','ue-anim ue-blueprint','unity-anim-events unity-animator','godot-tracks godot-signals','在真实判定或动作关键帧触发反馈，处理打断、重复和结束。'],
['terrain','地形、地表与网格场景','地形|Landscape|Terrain|地貌|坡面|高度场|地表|地编|地形材质','ue-landscape ue-modeling','unity-terrain unity-material','godot-grid godot-mesh godot-csg','UE Landscape、Unity Terrain含专有编辑器；Godot标准工具提供GridMap、Mesh/CSG，不宣称内置等同高度场编辑器。'],
['vegetation','植被、散布与程序化生成','植被|Foliage|PCG|程序化生成|程序化生产|散布|密度|Procedural|随机种子','ue-foliage ue-pcg','unity-terrain unity-prefabs unity-mesh','godot-grid godot-mesh godot-instances','以密度、坡度、种子和禁区生成可复现实例；引擎PCG框架能力不同。'],
['material','材质、PBR/NPR、着色器','材质|PBR|NPR|Shader|着色|纹理|贴图|粗糙|金属|材质实例|溶解|光照响应','ue-material','unity-material unity-shader','godot-material godot-shaders','同一光照比较底色、Metallic、Roughness/Smoothness，节点/渲染管线参数不同。'],
['vfx','粒子、实时特效和发射器','Niagara|VFX|粒子|发射器|粒子系统|特效|生命周期|Overdraw|消散|VFX Graph','ue-niagara','unity-particle unity-vfxgraph','godot-particles3d godot-particles','配置生命周期、发射率、速度、颜色、碰撞和预算；2D/3D方案区分。'],
['lighting','灯光、阴影、环境与后期','灯光|光照|阴影|Lumen|全局光照|反射|曝光|色温|后期|体积雾|GI|环境光','ue-light ue-lumen','unity-lights unity-material unity-camera','godot-lights godot-environment godot-material','对照光源、阴影、反射、曝光与色彩；Lumen不是Unity或Godot同名特性。'],
['mesh','网格、LOD与渲染预算','Mesh|网格|LOD|Nanite|高低模|三角面|面数|几何|裁剪|实例化','ue-nanite ue-modeling','unity-mesh unity-lod','godot-mesh godot-grid','比较网格屏幕占比、LOD和渲染预算；Nanite没有一一对应的通用机制。'],
['assets','资产导入、材质与资源复用','FBX|glTF|资产导入|引擎导入|导入管线|引擎导出|资源加载|资源复用|Prefab|AssetDatabase|资产管线|模型导入','ue-fbx ue-skeletal','unity-assetdb unity-prefabs unity-assetload','godot-import godot-resources godot-instances','验证单位、Pivot、命名、材质、骨架和导入预设；记录合法资源及版本。'],
['ui','UI、布局、交互与状态','UMG|Widget|UI Toolkit|uGUI|游戏UI|界面|HUD|组件状态|锚点|分辨率|布局容器|焦点导航|界面适配','ue-ui','unity-ui unity-input','godot-ui godot-theme godot-inputs','同一界面实现锚点/容器、状态、数据及输入焦点，实测分辨率与手柄。'],
['audio','音效、声音空间和混音','MetaSound|Audio Mixer|Audio bus|声音|音频|音效|混音|中间件事件|空间声音|SoundBank','ue-audio','unity-audio unity-anim-events','godot-audio godot-streams godot-signals','实现声音事件、总线、音量与停止/恢复；中间件需另读Wwise/FMOD官方。'],
['cinematic','过场、Timeline与演出轨道','Sequencer|Timeline|过场|镜头动画|演出|Animatic|关键帧|分镜|播放轨道|切换镜头','ue-sequencer ue-camera','unity-timeline unity-camera unity-animation','godot-tracks godot-camera godot-anim','用时间轴安排镜头、动画、音频及跳过/恢复控制权；引擎工具不具完全对应功能。'],
['performance','性能分析、内存、GPU与回归','Profiler|Unreal Insights|性能|帧耗|内存|CPU|GPU|Draw Call|帧时间|Overdraw|性能诊断|定位耗时','ue-insights ue-nanite','unity-profiler unity-pool unity-lod','godot-profile godot-debug godot-mesh','固定相机、硬件、质量和运行路径采样，定位瓶颈并复测。'],
['network','联机、RPC与同步','联机|多人|网络|RPC|会话|权威|快照|同步|重连|断线|服务器|Netcode','ue-network','unity-netcode','godot-network','建立两个本地实例测试输入、服务端权威和延迟；不将引擎高层网络当作完整后端安全方案。'],
['testing','测试、调试与自动化','自动化测试|回归自动化|用例|断点|调试|异常|缺陷|日志|测试框架|Assertion|测试包','ue-test ue-insights','unity-tests unity-profiler','godot-debug godot-profile','UE/Unity提供框架，Godot链接调试和性能工具；游戏测试需项目自建断言或测试脚本，不误称等同框架。'],
['tools','编辑器工具、批处理与插件','编辑器工具|工具链|脚本工具|批处理|批量导入|资源校验|EditorPlugin|Python|自动化工具|工具开发|资产检查','ue-tools ue-python','unity-assetdb unity-events','godot-plugins godot-gdscript','编写可撤销、报错可定位的内容校验/批处理工具；遵守各编辑器API。'],
['version','源代码控制、项目协作','版本控制|Git|Perforce|源代码控制|分支|合并|版本库|提交|回滚|协作','ue-source','unity-vcs','godot-vcs','核对文本资源、二进制资产、锁定、忽略文件和冲突恢复；项目不泄露凭据。'],
['package','运行包、平台与构建','打包|导出运行|发布构建|导出项目|运行包|平台适配|Build Profile|Export Presets|自动构建|发布产物','ue-package','unity-build','godot-export','选择目标平台、构建/导出预设并在干净环境运行验证；SDK/授权以平台官方为准。']
];
const v19EngineTopics=v19EngineRows.map(([id,title,aliases,ue,unity,godot,guide])=>({id,title,aliases:aliases.split('|'),guide,engines:[ue,unity,godot].map(s=>s.split(' ').map(k=>{const d=v19EngineDocs.get(k);if(!d)throw Error('Missing manual '+k);return d}))}));
function v19EngineTopicsFor(it,m,t,stage,p=v8Plan(it,m,t,stage)){
 if(t?.name==='数值策划'&&['岗位专项','就业实战'].includes(stage))return [];
 if(t?.name==='服务端开发'&&stage==='岗位专项'&&!/联机|网络|同步|RPC|会话|房间|权威|快照|重连|连接|协议|断线/.test(it.theme+' '+m.name))return [];
 let primary=it.theme+' '+it.output+' '+p.feature,secondary=m.name+' '+m.software,combined=primary+' '+secondary;
 const related=v11TechRoleSet.has(t?.name)||ueEligible(m,t,stage)||v11EngineScope.test(combined);
 if(!related)return [];
 // Do not attach engine docs to pure spreadsheet, painting, writing, management or other non-engine operations.
 if(!v11EngineScope.test(combined)&&!ueEligible(m,t,stage)&&!/(碰撞|引擎|状态机|引擎导入|导航|蓝图|数据驱动|资产导入|动画实现|材质实例|Shader|帧耗|联机|界面适配)/i.test(primary))return [];
 let a=v19EngineTopics.map(d=>{let score=0;for(const word of d.aliases){let latin=/^[A-Za-z0-9]/.test(word),x=word.toLowerCase();if(v11Occurrences(primary,x,latin).length)score+=8+Math.min(3,word.length/3);else if(v11Occurrences(secondary,x,latin).length)score+=2;}return {d,score}}).filter(x=>x.score>=8).sort((a,b)=>b.score-a.score);
 // Existing verified matches backstop lessons with very short names (e.g. project setup).
 if(!a.length){const refs=[...v7DocsFor(it,m,t,stage).map(x=>'ue-'+x.id),...v11DocsFor(it,m,t,stage,p).map(x=>x.id)];a=v19EngineTopics.map(d=>({d,score:d.engines.flat().filter(x=>refs.includes(x.id)).length})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score)}
 return a.slice(0,2).map(x=>x.d);
}
function v19EngineGroup(topic,compact=false){return '<article class="v19-engine-topic" data-topic="'+esc(topic.id)+'"><h3>'+esc(topic.title)+'</h3><p class="v19-engine-guide">'+esc(topic.guide)+'</p><div class="v19-engine-grid">'+['UE 5.9','Unity 6.0','Godot stable'].map((label,i)=>'<section class="v19-engine-col v19-engine-'+i+'"><h4>'+label+' · 官方</h4>'+topic.engines[i].map(d=>'<div class="v19-engine-doc" data-doc="'+esc(d.id)+'"><a href="'+esc(d.url)+'" target="_blank" rel="noopener noreferrer">'+esc(d.title)+' ↗</a><p>'+esc(d.functions||d.focus)+'</p>'+(d.lang==='英文原页'&&d.sourceUrl&&d.sourceUrl!==d.url?'<a class="career-source" href="'+esc(d.sourceUrl)+'" target="_blank" rel="noopener">官方含截图原页 ↗</a>':'')+(d.images?.length?'<details><summary>官方操作截图（'+d.images.length+'）</summary>'+d.images.slice(0,compact?1:3).map(img=>v7UeFigure(d,img)).join('')+'</details>':'')+'</div>').join('')+'</section>').join('')+'</div></article>'}
function v19LessonEngineHtml(topics){return topics.length?'<details class="v19-engine-lesson"><summary><span>三引擎官方手册 · 对应本课操作</span><span class="tag">'+topics.length+' 组功能</span></summary><p class="career-source">同一研发目标的并列学习资料。按课程指定软件完成作业，另两引擎用于迁移对照，并非要求同时学习三个。引擎专有功能明确说明差异。</p>'+topics.map(x=>v19EngineGroup(x,true)).join('')+'<a href="#engines/'+encodeURIComponent(topics[0].id)+'">打开完整三引擎手册索引 ↗</a></details>':''}
const v19LessonPrev=v8LessonHtml;
v8LessonHtml=function(it,m,t,stage){const p=v8Plan(it,m,t,stage),base=v19LessonPrev(it,m,t,stage),html=v19LessonEngineHtml(v19EngineTopicsFor(it,m,t,stage,p));return html?base.replace('<h4>课堂构成</h4>',html+'<h4>课堂构成</h4>'):base};
const v19ResearchPrev=v8CourseResearchPanel;
v8CourseResearchPanel=function(t){const base=v19ResearchPrev(t);return '<section class="block v19-engine-intro"><h3>三引擎官方手册 · UE / Unity / Godot</h3><p>课程中与引擎有关的操作按研发功能并列对应原文，不再将UE独立置于课程最下方。选择本岗位指定引擎；功能差异、版本、包依赖和截图在对应条目内说明。</p><a class="btn btn-secondary" href="#engines">检索统一手册 ↗</a></section>'+base};
function v19EngineLibrary(){return title('三引擎官方手册','ENGINE DOCUMENTATION · 用研发任务找对应功能，不混用引擎专有 API。')+'<section class="block v19-engine-intro"><div class="v19-engine-entry"><a href="https://dev.epicgames.com/documentation/unreal-engine/unreal-engine-5-9-documentation?application_version=5.9&lang=zh-CN" target="_blank" rel="noopener">Unreal Engine 5.9 中文官方 ↗</a><a href="https://docs.unity3d.com/6000.0/Documentation/Manual/index.html" target="_blank" rel="noopener">Unity 6.0 官方 ↗</a><a href="https://docs.godotengine.org/en/stable/" target="_blank" rel="noopener">Godot stable 官方 ↗</a></div><p>按任务归档 '+v19EngineTopics.length+' 组功能。所有课程的关联资料使用同一索引，保留官方原文和UE原站截图；专有系统只作研发目标类比。实际使用版本应与项目一致。</p><label>检索功能、API或软件 <input id="engine-query" type="search" placeholder="例如 白盒、NavMesh、材质、AnimationTree"></label><label>功能分组 <select id="engine-topic"><option value="">全部功能</option>'+v19EngineTopics.map(t=>'<option value="'+esc(t.id)+'">'+esc(t.title)+'</option>').join('')+'</select></label></section><div id="engine-results"></div>'}
function v19EngineInit(pref){const f=$('#engine-topic');if(v19EngineTopics.some(t=>t.id===pref))f.value=pref;function draw(){const q=($('#engine-query').value||'').trim().toLowerCase(),s=f.value||'';const list=v19EngineTopics.filter(t=>(!s||t.id===s)&&(!q||[t.title,t.guide,...t.aliases,...t.engines.flatMap(a=>a.map(d=>d.title+' '+d.functions+' '+d.engine))].join(' ').toLowerCase().includes(q)));dbList27('#engine-results',list,rows=>'<p class="career-source">找到 '+list.length+' 组 · 点击原始官方文档</p>'+rows.map(t=>v19EngineGroup(t)).join('')+(list.length?'':'<div class="note">未找到对应功能，试试中文或英文关键词。</div>'),{weight:t=>t.engines.flat().length})};f.onchange=draw;$('#engine-query').oninput=draw;draw()}

