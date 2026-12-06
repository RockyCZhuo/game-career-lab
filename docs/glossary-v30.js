/* One vocabulary for course titles, inline definitions, and the global dictionary. */
const v30NewTermsText=`
蓝图可视化脚本|Blueprint Visual Scripting|蓝图/Blueprint/BluePrint|通过节点和连线表达 Unreal Engine 的事件、输入、状态和逻辑。|在 Actor Blueprint 中把开门事件接到时间轴与旋转属性。|ue
游戏对象|GameObject|GameObject/游戏对象|Unity 场景中的实体容器，功能由附加组件提供。|给门 GameObject 添加 Collider、Transform 和交互脚本。|unity
节点和场景|Node and Scene|Node/Scene/节点和场景|Godot 的场景由节点树组织，可以保存并实例化子场景。|建立可复用的敌人场景，节点含 CharacterBody3D、碰撞体和脚本。|godot
脚本化对象|ScriptableObject|ScriptableObject|Unity 中可保存为资源的数据对象，用于共享配置而非场景实例。|制作三份技能数据资产，并由角色组件读取伤害与冷却。|unity
数据资产|Data Asset|Data Asset/数据资产|保存可被运行逻辑引用的结构化配置资源。|在 UE 建技能 Data Asset，在 Unity 使用 ScriptableObject，在 Godot 使用 Resource。|ue
事件分发器|Event Dispatcher|Event Dispatcher/事件分发器|UE 蓝图中的发布订阅机制，监听者可响应对象事件。|生命值变化时广播事件，HUD 监听后刷新血条。|ue
信号|Signal|信号/Godot Signal|Godot 对象发出事件、订阅者连接方法进行响应的机制。|按钮 pressed 信号通知菜单控制器。|godot
导航网格|Navigation Mesh|NavMesh/Nav Mesh/导航网格|由可行走区域构成的多边形表示，用于角色寻路。|烘焙导航网格后让守卫绕过柱体追击玩家。|level
动画通知|Animation Notify|AnimNotify/动画通知/动画事件|在动画时间轴特定时点触发逻辑或表现事件。|第18帧播放脚步音效，第24帧通知命中检测。|ue
动画重定向|Animation Retargeting|Retarget/重定向|把已有动画映射到不同骨架或比例的角色。|将人形跑步动画重定向到较高角色并检查脚滑。|ue
蓝图通信|Blueprint Communication|蓝图通信|在不同蓝图实例之间通过引用、接口或事件分发传递信息。|交互物实现接口，玩家调用而无需知道具体类型。|ue
行为树|Behavior Tree|BT/行为树|用层级节点组织条件、选择、顺序和动作的AI决策结构。|先判断视线，再执行追击或巡逻分支。|ue
环境查询系统|Environment Query System|EQS/环境查询|根据环境候选点和测试条件选择合适位置的UE AI工具。|敌人筛出可达、在攻击距离内且有掩体的点。|ue
Gameplay Ability System|Gameplay Ability System|GAS/Gameplay Ability System|UE 中管理能力、属性、标签、效果与预测的框架。|技能标签控制沉默状态，Gameplay Effect 处理临时攻击力。|ue
Niagara 粒子系统|Niagara Particle System|Niagara|UE 的可编程实时特效系统，由系统、发射器、模块和渲染器组成。|命中事件向 Niagara 传入位置、法线和强度。|ue
视觉效果图|Visual Effect Graph|VFX Graph/Visual Effect Graph|Unity 用节点描述GPU粒子模拟和渲染的工具。|在 VFX Graph 设置生成率、速度、寿命和颜色变化。|unity
程序化内容生成|Procedural Content Generation|PCG/程序化生成|按规则或随机种子批量构建模型、关卡或分布内容。|对地形坡度和植被密度做约束，再生成树木实例。|design
渲染管线|Render Pipeline|渲染管线/Rendering Pipeline|从可见场景、几何、材质和光照到输出图像的一系列渲染阶段。|对比 URP、HDRP 或 UE 默认渲染路径的资源与性能约束。|programming
图形调试器|Graphics Debugger|RenderDoc/Frame Debugger/图形调试|查看一帧绘制调用、状态、纹理和着色器的分析工具。|定位某个透明特效是如何增加过绘的。|programming
性能分析器|Profiler|Profiler/性能分析器/Unreal Insights|采集线程、帧时间、内存及调用信息用于定位瓶颈。|先记录稳定基线，再比较优化前后 CPU 与 GPU 耗时。|programming
帧预算|Frame Budget|帧预算/帧时间预算|为目标帧率分配每帧可使用的时间。|60fps 理论预算约16.67毫秒，各系统的总耗时需在预算内。|programming
图形着色器|Shader|Shader/着色器|描述顶点处理、材质或像素输出的GPU程序。|根据噪声和时间计算溶解遮罩。|programming
物理材质|Physics Material|Physics Material/物理材质|用于碰撞接触时决定摩擦、反弹等物理特性的配置。|冰面设低摩擦、橡胶球设置较高反弹。|unity
碰撞通道|Collision Channel|Collision Channel/碰撞通道/碰撞层|按对象类别和响应规则控制哪些对象相撞或触发。|玩家命中盒只检测敌人受击盒，不阻挡环境。|ue
输入映射|Input Mapping|Input Mapping/Enhanced Input/Input Action|将设备按键或轴映射为抽象游戏动作。|键盘空格与手柄A键均绑定 Jump 动作。|ue
主线程|Main Thread|主线程/Main Thread|承载引擎主要游戏逻辑、对象操作或事件的线程。|限制大量同步资源加载，避免主线程出现长帧。|programming
内存回收|Garbage Collection|GC/垃圾回收|自动识别并处理不再使用的对象内存的机制。|避免每帧创建临时对象，观察 Unity GC 分配。|programming
对象池|Object Pool|Pool/对象池|预先创建或复用对象以减少频繁分配和销毁的管理方式。|子弹离开场景后回收到池，复用并重置状态。|programming
事件埋点|Event Instrumentation|埋点/Event Tracking|在约定的游戏事件发生时采集定义好的字段。|在首次任务完成事件记录任务ID、匿名用户和耗时。|data
数据口径|Metric Definition|数据口径/指标口径|明确指标的时间范围、单位、分子分母和去重规则。|次日留存分母取注册日新增用户，分子取次日回访去重人数。|data
游戏测试矩阵|Test Matrix|测试矩阵/覆盖矩阵|用功能、条件、设备、路径等维度组织测试覆盖。|按设备、联网状态与任务阶段组合测试领奖。|production
任务依赖网络|Dependency Network|任务依赖网络/DAG|表达任务之间前置关系的有向网络；无环结构称DAG。|角色低模完成后开始蒙皮，动画可在绑定样件验证后并行。|production
对接协议|Interface Contract|接口契约/对接协议|约定双方交换的字段、调用方式、有效状态及错误处理。|策划提交技能字段范围，程序执行输入校验并返回错误码。|programming
状态快照|State Snapshot|状态快照/Snapshot|在某一时刻保存系统或对象的完整或增量状态。|服务端发送位置与状态序号，客户端在快照间插值。|network
回滚网络同步|Rollback Netcode|回滚网络/Rollback Netcode|预测远端输入并在真实输入到达后回滚、重模拟校正状态。|格斗对局记录最近帧的输入和状态，测试延迟下纠错。|network
音频中间件|Audio Middleware|Wwise/FMOD/音频中间件|把音频资源、事件、混音、空间与参数接入游戏引擎的工具体系。|按地面材质选择脚步事件，调试音频总线峰值。|audio
声学遮挡|Audio Occlusion|音频遮挡/声学遮挡|障碍物改变声音到达听者时的响度、滤波或空间表现。|关门后降低室内声音高频并播放适当混响。|audio
LOD层级|Level of Detail|LOD/细节层次|按观看距离或屏幕占比选择不同几何、材质或表现复杂度。|远景树木切换低面数模型并验证跳变。|art
HLOD|Hierarchical Level of Detail|HLOD/层次细节网格|将多个远处对象组合为代理LOD以降低绘制与资源管理成本。|把远方街区合并成代理几何，检查切换与可读性。|ue
实例化渲染|Instanced Rendering|Instancing/实例化渲染|共享网格及材质绘制多个具有各自变换的对象。|大面积草地使用实例减少提交开销。|programming
UV展开|UV Unwrap|UV展开/Unwrap|把三维表面映射到二维纹理坐标，安排接缝、岛和密度。|角色网格展开后检查拉伸与接缝处材质。|blender
法线贴图|Normal Map|Normal Map/法线贴图|以纹理编码局部表面法线扰动来表达小尺度细节。|将高模雕刻细节烘焙到低模，固定灯光检查黑斑。|art
骨骼蒙皮|Skinning|Skinning/蒙皮|通过权重将网格顶点绑定到骨骼变换。|肘部顶点按相邻骨骼权重平滑变形。|art
运动匹配|Motion Matching|Motion Matching/运动匹配|根据当前姿态、速度与期望轨迹从动作库检索匹配片段。|输入转向后检索合适的移动帧，并平滑过渡。|ue
技能设计|Ability Design|技能设计/技能角色定位|明确玩家或敌人技能在战斗中的用途、边界、时序和反制。|突进技能有进入范围、消耗、有效帧和恢复窗口。|design
战斗手感|Combat Feel|战斗手感/手感痛点/动作帧表|操作响应、判定、动画、反馈和时间结构共同形成的战斗体验。|比较相同命中伤害下有无停顿与音效的体验差异。|design
UI界面搭建|UI Implementation|搭建界面/界面搭建/UI Implementation|根据交互与视觉稿把布局、控件状态、数据和事件接入程序。|商店页面正常、空、加载、错误及返回状态都可操作。|ui
实体类|Entity Class|实体类|为运行对象定义数据与行为的类或组件组合。|Projectile 组件含速度、寿命和命中事件。|programming
敏感性分析|Sensitivity Analysis|敏感性情景/敏感性分析|逐项改变输入参数，观察输出结果受影响的方向与程度。|将金币产出提高10%比较7日库存曲线。|data
职业平衡|Class Balance|职业平衡/职业平衡复盘|在明确规则、技能和样本条件下比较不同职业的强度与可选策略。|对同等级近战和远程职业测量输出、生存与优劣情景。|system
曲线编辑|Curve Editing|编辑曲线/曲线编辑|调整关键帧之间属性变化的插值与切线。|把攻击挥动从匀速改为加速后快速停止。|blender
环境光|Ambient Lighting|环境光/不同环境光|由环境及间接光提供的整体照明，影响阴影与材质基础色感。|固定曝光在两种天空光下比较角色材质。|art
动画性能|Animation Performance|检查动画和性能/动画性能|动画更新、骨骼计算、混合、蒙皮等在目标硬件中的运行成本。|比较远处角色的骨骼更新频率和剔除方案。|programming
`;
const v30ExtraTerms=v30NewTermsText.trim().split('\n').map((s,i)=>{let [zh,en,a,definition,example,source]=s.split('|');return{id:'v30-'+i,zh,en,aliases:[zh,en,...a.split('/')],definition,example,source,reference:termSourcesV11[source]}});
function v30TermCategory(t){const x=t.zh+' '+t.en+' '+(t.source||'');if(t.source==='ue'||/unity|godot|programming|network|引擎|蓝图|shader|脚本|绘制|渲染|API|源码|编译|内存|协议|服务器/i.test(x))return '引擎与程序';if(/data|numerical|balance|数值|指标|经济|概率|成长|公式|样本|埋点|统计|收益/i.test(x))return '数值与数据';if(/audio|音频|音效|声音|混音/i.test(x))return '音频';if(/art|blender|图像|模型|纹理|材质|动画|骨骼|绑定|灯光|构图|光影|渲染|原画|特效|粒子/i.test(x))return '美术与表现';if(/ui|交互界面|HUD|界面|可用性|用户体验|字体/i.test(x))return 'UI/UX';if(/production|git|制作|排期|里程碑|质量|验证|测试|交接|协作|项目|风险|作品|交付|岗位/i.test(x))return '制作与质量';if(/level|关卡|白盒|路径|导航|遭遇|空间/i.test(x))return '关卡与空间';return '设计与玩法'}
function v30TermSource(category){return ({'引擎与程序':'programming','数值与数据':'data','音频':'audio','美术与表现':'art','UI/UX':'ui','制作与质量':'production','关卡与空间':'level','设计与玩法':'design'})[category]}
const v30Terms=[],v30TermByZh=new Map(),v30TermKey=s=>String(s).normalize('NFKC').toLowerCase().replace(/[\s·•：:／/()（）-]/g,'');
for(const src of [...glossaryV11,...ed29TitleTerms,...v30ExtraTerms]){
 const k=v30TermKey(src.zh),category=v30TermCategory(src),previous=v30TermByZh.get(k);
 let aliases=[...new Set([src.zh,src.en,...(src.aliases||[])])].filter(x=>x&&x.length>1);
 // Keep title aliases as search fields, while resolving ambiguous terms with the matching context below.
 if(previous){previous.aliases=[...new Set([...previous.aliases,...aliases])];if(src.reference&&!previous.reference)previous.reference=src.reference;continue}
 const term={...src,aliases,category,source:src.source||v30TermSource(category),reference:src.reference||termSourcesV11[v30TermSource(category)]};v30TermByZh.set(k,term);v30Terms.push(term);
}
const v30Canonical=term=>v30TermByZh.get(v30TermKey(term.zh))||term;
const v30OldMatches=ed29AllMatches;
function v30TitleMatches(text,role){
 const previous=v30OldMatches(text,role).map(x=>({...x,term:v30Canonical(x.term)}));
 const candidates=v30ExtraTerms.flatMap(term=>term.aliases.map(alias=>({term:v30Canonical(term),alias}))).sort((a,b)=>b.alias.length-a.alias.length);
 for(const {term,alias} of candidates){if(previous.some(x=>x.term.zh===term.zh))continue;let found=v11Occurrences(text,alias.toLowerCase(),/^[A-Za-z0-9]/.test(alias)).find(([a,b])=>!previous.some(x=>a<x.end&&b>x.start));if(found)previous.push({start:found[0],end:found[1],term,latin:/^[A-Za-z0-9]/.test(alias)})}
 return previous.sort((a,b)=>a.start-b.start).filter((x,i,a)=>a.findIndex(y=>y.term.zh===x.term.zh)===i);
}
ed29AllMatches=v30TitleMatches;v11TitleMatches=v30TitleMatches;
const v30OldInline=v11TermsFor;v11TermsFor=function(it,m,t,stage,p=v8Plan(it,m,t,stage)){
 return [...new Map([...v30TitleMatches(it.theme,t?.name).map(x=>x.term),...v30OldInline(it,m,t,stage,p).map(v30Canonical)].map(x=>[x.zh,x])).values()];
};
let v30TitleLookup=null;
function v30BuildTitleLookup(){if(v30TitleLookup)return v30TitleLookup;let rows=[];function add(stage,t,ms){for(const m of ms)for(const it of m.items){const matches=v30TitleMatches(it.theme,t?.name);rows.push({theme:it.theme,stage,role:ed29Role(t,stage),terms:matches.map(x=>x.term.zh)})}}
 add('公共基础',null,curriculumV2.common);for(const [group,ms] of Object.entries(curriculumV2.foundation))add('专业基础',curriculumV2.tracks.find(t=>t.group===group),ms);for(const t of curriculumV2.tracks){add('岗位专项',t,t.modules);add('就业实战',t,v5ProjectModules(t))}v30TitleLookup=rows;return rows}
const v30IndexBefore=v6VisualIndex;
v6VisualIndex=()=>'<p class="career-source"><a href="#manual/figures">课程图例库、书籍图表与研发资料来源 ↗</a></p>';
function v30ArchiveHtml(){const source=v30IndexBefore().replace(/<section class="block v11-library">[\s\S]*?<\/section>/,'').replace('既有图例库、术语和技术文档见下方。','图例及技术文档见下方；术语请使用全站右侧词典。');return '<details class="block manual-research" id="manual-figures"><summary>课程图例库与来源</summary><p>按开放图例、工具手册、书籍图表与行业研发资料查找来源和许可。</p>'+source+'</details>'}
const v30ManualPrev=manualPage28;
manualPage28=function(){return v30ManualPrev().replace('<a href="#manual/archives">调研资料归档</a>','<a href="#manual/archives">调研资料归档</a><a href="#manual/figures">课程图例库与来源</a>').replace(/<\/div><\/div>$/,v30ArchiveHtml()+'</div></div>')};v7Report=manualPage28;
let v30DrawerPage=1,v30DrawerFocus=null;
function v30TermSearch(q='',category=''){
 q=String(q).trim().toLowerCase();const bits=q.split(/\s+/).filter(Boolean),titleNames=new Set();
 if(q.length>=2){for(const l of v30BuildTitleLookup())if(l.theme.toLowerCase().includes(q)||q.includes(l.theme.toLowerCase()))l.terms.forEach(x=>titleNames.add(x))}
 return v30Terms.filter(t=>(!category||t.category===category)&&(!bits.length||bits.every(b=>[t.zh,t.en,t.definition,t.example,...t.aliases].join(' ').toLowerCase().includes(b))||titleNames.has(t.zh)));
}
function v30DrawDrawer(){let q=$('#v30-term-query'),cat=$('#v30-term-category'),root=$('#v30-term-results');if(!q||!cat||!root)return;const rows=v30TermSearch(q.value,cat.value),total=dbPageCount27(rows.length);v30DrawerPage=dbClamp27(v30DrawerPage,total);root.innerHTML=rows.slice((v30DrawerPage-1)*40,v30DrawerPage*40).map(t=>'<article class="v30-dictionary-term"><div class="v30-dictionary-category">'+esc(t.category)+'</div><h3>'+esc(t.zh)+' <small>'+esc(t.en)+'</small></h3><p>'+esc(t.definition)+'</p><p><b>开发实例：</b>'+esc(t.example)+'</p><small class="career-source">'+esc(t.reference?.[0]||'教研定义')+(t.reference?.[1]?' · <a target="_blank" rel="noopener noreferrer" href="'+esc(t.reference[1])+'">查阅资料 ↗</a>':'')+'</small></article>').join('')||'<p>没有匹配术语，请尝试英文、缩写或较短关键词。</p>';dbPager27('#v30-term-pager',v30DrawerPage,total,n=>{v30DrawerPage=n;v30DrawDrawer();root.scrollTop=0},{prefix:'dictionary-v30'});}
function v30ToggleDictionary(show,query=''){let tab=$('#v30-term-toggle'),drawer=$('#v30-term-drawer');if(!tab||!drawer)return;if(show){v30DrawerFocus=document.activeElement;drawer.hidden=false;tab.setAttribute('aria-expanded','true');if(query){$('#v30-term-query').value=query;v30DrawerPage=1}v30DrawDrawer();$('#v30-term-query').focus()}else{drawer.hidden=true;tab.setAttribute('aria-expanded','false');v30DrawerFocus?.focus?.()}}
function v30EnsureDictionary(){if(typeof document.createElement!=='function'||$('#v30-term-toggle'))return;const host=document.createElement('div');host.id='v30-dictionary-host';host.innerHTML='<button type="button" id="v30-term-toggle" aria-expanded="false" aria-controls="v30-term-drawer">术语词典 <span>⌕</span></button><aside id="v30-term-drawer" role="complementary" aria-label="研发术语词典" hidden><div class="v30-dictionary-head"><div><small>GCL REFERENCE</small><h2>研发术语词典</h2></div><button type="button" class="secondary" id="v30-term-close" aria-label="关闭词典">×</button></div><div class="v30-dictionary-filter"><label>搜索术语<input type="search" id="v30-term-query" placeholder="中文、英文、缩写或课时标题" autocomplete="off"></label><label>分类<select id="v30-term-category"><option value="">全部分类</option>'+[...new Set(v30Terms.map(x=>x.category))].map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></label></div><div id="v30-term-results"></div><div id="v30-term-pager"></div></aside>';document.body.appendChild(host);$('#v30-term-toggle').onclick=()=>v30ToggleDictionary($('#v30-term-drawer').hidden);$('#v30-term-close').onclick=()=>v30ToggleDictionary(false);$('#v30-term-query').oninput=$('#v30-term-category').onchange=()=>{v30DrawerPage=1;v30DrawDrawer()};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#v30-term-drawer').hidden)v30ToggleDictionary(false)})}
