/* V150 — retain only the two approved interactive playgrounds. */
const gcl150Approved=[
 {id:'move',role:'战斗与玩法策划',name:'游戏感实验场',route:'#feel/move',description:'实时操控角色，调整移动、加速、制动、跳跃、镜头与反馈参数。'},
 {id:'impact',role:'战斗与玩法策划',name:'打击感实验场',route:'#feel/impact',description:'实时操作原创游戏训练场，单独开关并调整命中反馈、停顿、镜头、动画与声音等元素。'},
 {id:'enemy-ai',role:'战斗与玩法策划',name:'敌人 AI 试验场',mount:host=>v204LoadLab(host,"a151Mount"),description:'自由编辑场景和虚拟AI角色，调整感知、状态机、路径与恢复，实时试玩和 A/B 比较。'},
 {id:'blockout',role:'关卡策划',name:'3D关卡白盒实验场',mount:host=>v204LoadLab(host,"g151Mount"),description:'可编辑3D白盒、实时第一／第三人称试玩、门锁与机关、路径热区、回环可达性和 A/B 验证。'},
 {id:'system-graph',role:'系统策划',name:'游戏系统架构实验场',mount:host=>v204LoadLab(host,"s153Mount"),description:'自由创建、拖动与连接系统节点，定义资源、事件、条件、延时和反馈，运行自制原型并监控事件。'},
 {id:'numeric-arena',role:'数值策划',name:'战斗数值平衡实验场',mount:host=>v204LoadLab(host,"n153Mount"),description:'可操作回合制数值原型，自由调整属性、成长、技能、概率、资源，使用固定种子批量模拟和对局矩阵。'},
 {id:'character-form',role:'角色原画',name:'角色造型设计实验场',mount:host=>v204LoadLab(host,"c154Mount"),description:'自由结合比例、形状语言、服饰、配件与配色，实时生成原创角色正侧背造型、剪影及明度分析。'},
 {id:'economy',role:'数值策划',name:'游戏经济生态实验场',mount:host=>v204LoadLab(host,"e154Mount"),description:'可自由参与虚拟居民经济，调整生产、加工、交易、投放与回收，模拟长期供需、价格及资源库存变化。'},
 {id:'level-pacing',role:'关卡策划',name:'关卡节奏与遭遇实验场',mount:host=>v204LoadLab(host,"l155Mount"),description:'自由布置关卡区间、周期障碍、资源、休息点和机关，实时试玩、记录分区节奏与路径数据。'},
 {id:'quest-network',role:'任务策划',name:'任务网络与条件实验场',mount:host=>v204LoadLab(host,"q155Mount"),description:'创建任务、条件、并行前置、互斥分支和奖励，在原创地图中接取、交互及测试异常。'},
 {id:'event-script',role:'技术策划',name:'事件、状态与脚本实验场',mount:host=>v204LoadLab(host,"t155Mount"),description:'编辑 Actor、变量、事件规则及状态转移，运行可视化原型，用事件队列、断点与单步调试验证。'},
 {id:'animation-state',role:'动画',name:'游戏动画状态机实验场',mount:host=>v204LoadLab(host,"a156Mount"),description:'操控原创骨骼角色，实时比较运动、状态切换、过渡混合、动画曲线与姿态。'},
 {id:'particle-material',role:'特效',name:'实时粒子与材质实验场',mount:host=>v204LoadLab(host,"p156Mount"),description:'自由创建多个发射器、塑造粒子效果、调整生命周期与混合，实时预览与预算监测。'},
 {id:'lighting-studio',role:'灯光',name:'实时灯光摄影棚实验场',mount:host=>v204LoadLab(host,"r157LightMount"),description:'真实WebGL三维灯光，创建多光源、拖动灯位、调整颜色、衰减、曝光、阴影及镜头。'},
 {id:'shader-studio',role:'技术美术',name:'实时 Shader 与渲染实验场',mount:host=>v204LoadLab(host,"r157ShaderMount"),description:'真实三维材质预览，编辑基础色、程序纹理、法线、金属度、粗糙度和风格化节点，诊断渲染通道。'},
 {id:'client-runtime',role:'客户端开发',name:'游戏运行框架实验场',mount:host=>v204LoadLab(host,"c158Mount"),description:'编辑实体、输入和组件，运行原创平台原型，拆解游戏循环、物理、碰撞、事件与渲染；观察状态日志和时间步。'},
 {id:'multiplayer-server',role:'服务端开发',name:'多人游戏服务端实验场',mount:host=>v204LoadLab(host,"n159Mount"),description:'浏览器本地模拟多客户端、权威游戏状态、消息往返、延迟丢失、快照、输入预测与插值；玩家可轮换控制。'},
 {id:'modular-assets',role:'3D场景/道具',name:'模块化资产制作实验场',mount:host=>v204LoadLab(host,"m160Mount"),description:'创建共享模块网格，设置规格、枢轴、实例、LOD与材质，实时组装三维建筑并检查重叠、接缝及预算。'},
 {id:'ui-prototype',role:'游戏UI/UX',name:'游戏界面与交互原型实验场',mount:host=>v204LoadLab(host,"u160Mount"),description:'构建可拖放、缩放、配置组件状态与导航的游戏界面，切换设备和玩家模式，验证完整交互流程。'},
 {id:'studio-production',role:'项目管理',name:'游戏工作室生产模拟实验场',mount:host=>v204LoadLab(host,"p162Mount"),description:'编辑工作包、依赖、人员与制作品质目标，逐日推进项目；观察里程碑、阻塞、成本、滚动排期与范围变更。'},
 {id:'scene-composition',role:'场景原画',name:'构图与空间概念实验场',mount:host=>v204LoadLab(host,"s163Mount"),description:'布置立体灰模与景深层次，调整机位和焦距、空气透视、色彩与明度构图，导出原创构图方案。'},
 {id:'character-style',role:'角色原画',name:'角色色彩与风格实验场',mount:host=>v204LoadLab(host,"t164Mount"),description:'编辑色彩分区、HSL、主辅色与材质，研究环境照明、面部风格、灰度和小尺寸视觉辨识，并对比设定。'},
 {id:'scene-atmosphere',role:'场景原画',name:'场景氛围与视觉叙事实验场',mount:host=>v204LoadLab(host,"a165Mount"),description:'自由调整建筑、氛围、天气和道具线索，进入原创环境探索，记录发现顺序与叙事信息，比较 A/B 方案。'},
 {id:'character-topology',role:'3D角色',name:'角色建模与拓扑实验场',mount:host=>v204LoadLab(host,"m166Mount"),description:'实时生成可导出的原创角色网格，编辑环线、体块和局部密度，观察肘膝弯折、权重过渡与边长变形诊断。'},
 {id:'character-asset',role:'3D角色',name:'角色资产制作实验场',mount:host=>v204LoadLab(host,"u167Mount"),description:'实时编辑真实UV图集、材质与贴图分辨率，在WebGL角色上比较LOD、纹素密度及材质通道并导出资产。'},
 {id:'prop-optimization',role:'3D场景/道具',name:'道具材质与资产优化实验场',mount:host=>v204LoadLab(host,"p168Mount"),description:'实时编辑共享道具几何与材质、距离LOD、复用、碰撞代理与场景预算，通过A/B审查交付资产。'},
 {id:'terrain-sculpt',role:'地编',name:'地形雕刻与可通行性实验场',mount:host=>v204LoadLab(host,"t169Mount"),description:'自由雕刻、平滑、定高、侵蚀与材质涂刷，实时三维预览坡度、水域、可达路线和角色步测，导出高度图及网格。'},
 {id:'foliage-world',role:'地编',name:'植被布置与开放世界环境实验场',mount:host=>v204LoadLab(host,"f170Mount"),description:'编辑程序植被密度、地表、种子和手工实例，保留动线；实时巡查、检测分区加载、LOD、碰撞及预算并导出交付。'},
 {id:'rig-controls',role:'绑定',name:'骨骼绑定与 FK / IK 控制器实验场',mount:host=>v204LoadLab(host,"r171Mount"),description:'驱动原创机器人骨骼，拖动FK关节、IK目标和Root，编辑骨长、弯曲方向、坐标空间及限位，播放姿态回归并导出Rig。'},
 {id:'skin-weights',role:'绑定',name:'蒙皮权重与角色变形实验场',mount:host=>v204LoadLab(host,"w172Mount"),description:'逐顶点涂绘三骨权重，实时查看 WebGL 蒙皮、弯曲与扭转，诊断归一化、边长异常及极限姿态，导出权重和网格。'},
 {id:'animation-curves',role:'动画',name:'动画关键帧与运动曲线实验场',mount:host=>v204LoadLab(host,"a173Mount"),description:'编辑原创机器人多轨关键帧、Hermite切线、接触区间和时序标记，播放姿态、诊断速度与脚滑，导出逐帧数据。'},
 {id:'vfx-timing',role:'特效',name:'技能特效时序与可读性实验场',mount:host=>v204LoadLab(host,"v174Mount"),description:'编辑多层效果时序、形状、材质和粒子；实时巡航验证预警与检测窗、并发预算、实例复用和打断回收。'},
 {id:'space-lighting',role:'灯光',name:'空间布光与时段氛围实验场',mount:host=>v204LoadLab(host,"l175Mount"),description:'原创研究站第一人称巡查，布置点光与聚光，调整时段色光、遮挡、曝光及雾，检查地标可读性和灯光预算。'},
 {id:'asset-pipeline',role:'技术美术',name:'资源导入管线与性能预算实验场',mount:host=>v204LoadLab(host,"a176Mount"),description:'批量审核原创模拟资产的命名、规格与依赖，预览修复、保留有效版本、实际三维代理场景和预算诊断。'},
 {id:'usability-lab',role:'游戏UI/UX',name:'游戏界面可用性与用户体验测试实验场',mount:host=>v204LoadLab(host,"q177Mount"),description:'编辑两套原创游戏界面的信息结构、视觉和状态，进行双轮试测，记录实际任务、首步、错误、时间、恢复和对比度。'},
 {id:'client-loading',role:'客户端开发',name:'客户端资源加载与场景切换实验场',mount:host=>v204LoadLab(host,"r178Mount"),description:'实际操控机器人跨四区域，编辑模拟异步加载队列、资源依赖、预载、缓存引用、故障重试与释放，诊断等待和内存。'},
 {id:'server-session',role:'服务端开发',name:'服务端房间管理与数据一致性实验场',mount:host=>v204LoadLab(host,"s179Mount"),description:'六个本地客户端体验匹配、准备、协作采样、正常断线恢复与奖励回执，观察会话回收、等待和数据一致性。'},
 {id:'engine-raster',role:'引擎/工具开发',name:'引擎渲染管线与性能诊断实验场',mount:host=>v204LoadLab(host,"e180Mount"),description:'真实 CPU 光栅器、可编辑三维几何与相机，观察坐标变换、裁剪、深度、背面剔除、Overdraw及实际计算耗时。'},
 {id:'pcg-tool',role:'引擎/工具开发',name:'程序化内容生成与约束验证实验场',mount:host=>v204LoadLab(host,"p181Mount"),description:'用种子生成房间或洞穴，手工修补地图、诊断可达性与质量约束，实际走图采集并批量验证。'},
 {id:'qa-reproduction',role:'QA测试',name:'游戏功能测试与缺陷复现实验场',mount:host=>v204LoadLab(host,"q182Mount"),description:'试玩原创冷链回收游戏，记录操作并重放，设计边界用例和断言，带证据登记缺陷，比较三个教学构建的修复与回归。'},
 {id:'qa-performance',role:'QA测试',name:'游戏性能与兼容性专项测试实验场',mount:host=>v204LoadLab(host,"q183Mount"),description:'实际巡检三信标，调整设备模型、画质与输入绑定，诊断帧时间、内存峰值和安全区，按风险执行设备矩阵和 A/B 验收。'},
 {id:'audio-effects',role:'游戏音频',name:'互动音效设计与声音编辑实验场',mount:host=>v204LoadLab(host,"a186Mount"),description:'合成原创四类声效，实际波形剪辑、淡化、试听和 WAV 导出；操控维修港触发事件、自定义绑定并执行可选听辨测试。'},
 {id:'spatial-audio',role:'游戏音频',name:'空间音频与互动音乐混音实验场',mount:host=>v204LoadLab(host,"a188Mount"),description:'原创巡航地图中移动侦听器、拖动声源、编辑遮挡与混音总线，实际 Web Audio 试听距离声像、低通与三层状态音乐。'},
 {id:'cinematic-storyboard',role:'CG/过场动画',name:'实时分镜与镜头预演实验场',mount:host=>v204LoadLab(host,"c189Mount"),description:'原创实时三维过场，拖动镜头顺序和时长，设定机位起止、FOV、焦点及道具遮挡，验收关键动作、轴线、取景与节奏。'},
 {id:'cinematic-delivery',role:'CG/过场动画',name:'过场演出与音画联调实验场',mount:host=>v204LoadLab(host,"d190Mount"),description:'原创三维供电演出、姿态/逻辑/音频/字幕/切镜多轨编辑、灯光与真实画布监看；验证正常与跳过后的控制权和逻辑状态。'},
 {id:'telemetry-funnel',role:'游戏数据分析',name:'游戏埋点与漏斗分析实验场',mount:host=>v204LoadLab(host,"d192Mount"),description:'原创信标任务实时产生本地事件，编辑埋点方案与合成样本，质检、去重、受限SQL、注册漏斗和次日留存；以A/B及导出数据验证。'},
 {id:'ab-experiment',role:'游戏数据分析',name:'A/B 实验与用户分群分析实验场',mount:host=>v204LoadLab(host,"a193Mount"),description:'实际试玩两版信标校准；设计随机化、样本量、主指标与护栏，运行固定种子虚拟实验、审查偏向分配、区间及分群留存与渠道。'},
 {id:'dialogue-branch',role:'剧情/文案策划',name:'分支对白与叙事后果实验场',mount:host=>v204LoadLab(host,"n194Mount"),description:'原创视觉小说可实时选择、回退并体验多结局；自由编辑双语对白、节点、条件与变量、拖拽分支图，审查可达性与文本版面并导出。'},
 {id:'narrative-beats',role:'剧情/文案策划',name:'世界观、角色与叙事节拍实验场',mount:host=>v204LoadLab(host,"w195Mount"),description:'原创港口探索，编辑世界规则、三位人物目标与拖拽节拍，比较实际转运后果，审查信息前置、节奏时限与制作工时。'},
 {id:'liveops-calendar',role:'运营/发行',name:'活动策划与版本运营实验场',mount:host=>v204LoadLab(host,"o196Mount"),description:'真实可玩校准活动，编辑周排期、时限、参与门槛、纪念章及 QA，模拟分群可达性和值班负载，并演练社区反馈工单。'},
 {id:'publishing-launch',role:'运营/发行',name:'商店素材、渠道预算与发行上线实验场',mount:host=>v204LoadLab(host,"p197Mount"),description:'试玩原创光路解谜并截取实机画面；编辑商店素材，模拟渠道漏斗、预算审核和上线故障复盘。'},
 {id:'system-release',role:'系统策划',name:'系统规则、配置联调与版本验收实验场',mount:host=>v204LoadLab(host,"s198Mount"),description:'试玩原创信标维修功能，编辑规则规格、资源表、事件与版本；对照客户端和权威状态、重试与验收用例，模拟跨岗位签收。'},
 {id:'quest-handoff',role:'任务策划',name:'任务对白、脚本联调与版本验收实验场',mount:host=>v204LoadLab(host,"q199Mount"),description:'试玩雾港双路线交接任务，编辑中英对白、Actor 与事件绑定，复测目标日志、标记、存档恢复与奖励，再完成任务交付。'},
 {id:'data-toolchain',role:'技术策划',name:'配置数据、工具链与热更新实验场',mount:host=>v204LoadLab(host,"t200Mount"),description:'驾驶原创能量艇；维护模板和实例表、拖动与批处理，校验本地 JSON、兼容热更新、回退与 QA 交付。'},
 {id:'release-review',role:'项目管理',name:'版本变更评审与交付验收实验场',mount:host=>v204LoadLab(host,"p201Mount"),description:'操控原创货物分拣，对比基线和带缺陷候选；评审范围与容量、修复工单、复测风险、跨岗验收和模拟发布/回退。'}
];
const gcl150URL=id=>'#experiments/'+id;
function gcl149ExperimentsPage(){return '<section class="page-heading"><div class="eyebrow">GAME CAREER LAB · INTERACTIVE EXPERIMENTS</div><h1>互动实验</h1><p>可实时操作、自由调整参数的岗位实验场。</p></section><div id="gcl149-experiments"></div>'}
function gcl150List(root){
 const groups=new Map();
 for(const r of gcl150Approved){let g=cV2.tracks.find(t=>t.name===r.role)?.group||'其他研发';if(!groups.has(g))groups.set(g,new Map());let roles=groups.get(g);if(!roles.has(r.role))roles.set(r.role,[]);roles.get(r.role).push(r)}
 root.innerHTML=[...groups].map(([g,roles])=>'<section class="gcl157-discipline"><div class="gcl157-discipline-head"><span>专业方向</span><h2>'+esc(g)+'</h2></div>'+[...roles].map(([role,items])=>'<section class="gcl157-role-section"><h3>'+esc(role)+'</h3><div class="gcl149-grid">'+items.map(r=>'<article class="gcl149-card card"><div class="gcl149-tags"><span>实时互动</span></div><h4>'+esc(r.name)+'</h4><p>'+esc(r.description)+'</p><a class="btn" href="'+gcl150URL(r.id)+'">进入实验场 ↗</a></article>').join('')+'</div></section>').join('')+'</section>').join('');
}
function gcl150Mode(pref){if(pref.startsWith('native/'))pref=pref.slice(7).replace(/^feel\//,'');return gcl150Approved.find(r=>r.id===pref)}
function gcl149ExperimentsInit(pref=''){
 const root=document.querySelector('#gcl149-experiments');if(!root)return;
 const r=gcl150Mode(pref);if(!r){gcl150List(root);return}
 root.innerHTML='<div class="gcl149-detail"><a class="btn btn-secondary" href="#experiments">← 返回实验目录</a><h2>'+esc(r.name)+'</h2><div id="gcl149-native-host"></div></div>';
 if(r.mount){root.querySelector('.gcl149-detail>h2')?.remove();r.mount(root.querySelector('#gcl149-native-host'));return}
 const frame=document.createElement('iframe'),u=new URL(location.href);u.searchParams.set('embed','course');u.searchParams.set('experiment','1');u.hash=r.route;frame.src=u.href;frame.title=r.name;frame.className='v38-activity-frame gcl149-frame';frame.allow='fullscreen';frame.setAttribute('allowfullscreen','');root.querySelector('#gcl149-native-host').append(frame)
}
const gcl150SystemMount=gcl147MountSystem,gcl150NumericMount=gcl148Mount;
gcl147MountSystem=function(){};
gcl148Mount=function(){};
function gcl149IsExperimentLink(h){return v38ActivityRoute(h)||/^#(?:experiments|classroom|labs|feel|gdd|realtime|courses\/activities)(?:$|\/)/i.test(h||'')}
function gcl149CleanCourse(root){
 if(!root)return;
 root.querySelectorAll('#gcl-pane-1,.gcl-operation-guide,[data-gcl-tab="1"],[data-gcl-go="1"],.v38-activity-panel,.v40-interactivity-destination,.sl-course-shortcut,.cc-inline,.sl-inline,.gf-course-entry,.gd-course-entry,.pg-lesson-entry,.gcl147-experiment,.gcl147-advanced,.gcl44-observation,.gcl-quiz').forEach(e=>e.remove());
 root.querySelectorAll('a[href]').forEach(a=>{const raw=a.getAttribute('href');if(gcl149IsExperimentLink(raw)||(/(?:^|\/)#(?:experiments|labs|classroom|gdd|feel|realtime)(?:$|\/)/i.test(raw||'')))a.remove()});
 // Any lesson saved on the removed tab should enter knowledge instead.
 const tabs=[...root.querySelectorAll('[data-gcl-tab]')];if(tabs.length&&!tabs.some(b=>b.getAttribute('aria-selected')==='true'))tabs.find(b=>b.dataset.gclTab==='0')?.click();
}
const gcl149PreviousEmbed=v38EmbedLessons;
v38EmbedLessons=function(root){if(root?.querySelector('.v40-lesson'))return;return gcl149PreviousEmbed(root)};
const gcl149PrevLecture=v40MountLecture;
v40MountLecture=function(main,t,s,mi,li,lab=''){const lesson=gcl149PrevLecture(main,t,s,mi,li,'');gcl149CleanCourse(lesson);return lesson};
const gcl149CourseInit=v5CourseInit;
v5CourseInit=function(pref=''){gcl149CourseInit(pref);gcl149CleanCourse(document.querySelector('#app'))};
const gcl150LegacyBase=v38LegacyRoute;
v38LegacyRoute=function(raw,pref){
 if(raw==='experiments'&&pref){const r=gcl150Mode(pref);if(!r)return '#experiments';if(pref!==r.id)return gcl150URL(r.id)}
 if(['classroom','labs','gdd','realtime'].includes(raw))return '#experiments';
 if(raw==='feel'){const mode=pref||'move';if(!gcl150Approved.some(r=>r.route==='#feel/'+mode))return '#experiments';return v38IsEmbed()?'':gcl150URL(mode)}
 if(raw==='courses'&&(pref==='activities'||pref.startsWith('activities/')))return '#experiments';
 if(raw==='courses'){const p=v38Parse(pref);if(p.lab){const t=v38RoleBy(p.role)||v38Role();return v38CourseHref(t.name,p.stage,p.module,p.lesson)}}
 if(v38IsEmbed())return '';
 return gcl150LegacyBase(raw,pref)
};
const gcl150AfterEmbed=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 gcl150AfterEmbed();
 if(v38IsEmbed()&&new URLSearchParams(location.search).get('experiment')==='1'){
  document.querySelectorAll('#app a[href]').forEach(a=>{const h=a.getAttribute('href')||'';if(h.startsWith('#courses')||(gcl149IsExperimentLink(h)&&!gcl150Approved.some(r=>r.route===h)))a.remove()})
 }
};
