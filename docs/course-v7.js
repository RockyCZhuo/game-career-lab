/* V7: prerequisites, authenticated illustrations, UE 5.9 source links. */
const pathReviews={
'系统策划':[[0,1,2,4,3,5,6,7],'先明确规则和状态，再完成交互与资源配置；上线前验证功能和指标。'],
'数值策划':[[0,1,2,3,4,5,6,7],'先确定变量、随机与公式，再进入经济、平衡和仿真；验收需可复算。'],
'战斗策划':[[0,1,2,3,5,6,4,7,8,9],'先验证可操作的3C和技能反馈，再建立敌人AI、遭遇及调优。'],
'关卡策划':[[0,1,2,3,4,5,6,8,7,9],'先纸面→白盒→引导→脚本→试玩，确认可玩性再做美术协同及性能；白盒阶段即做走通检查。'],
'玩法策划':[[0,1,2,3,4,5,6,7],'优先规则验证和纸面试验，再开发数字原型；不提前投入美术成品。'],
'任务策划':[[0,1,2,3,4,5],'先搭建任务状态与叙事条件，再写脚本和复杂分支；覆盖失败、重置和边界。'],
'剧情/文案策划':[[0,1,2,3,4,5],'从角色和叙事节拍进入可配置文本、互动分支和制作协同。'],
'技术策划':[[0,2,1,3,5,4,6,7,8,9],'先学脚本和引擎逻辑，实做数据与任务，随后抽象编辑器工具和验证。'],
'角色原画':[[0,1,2,3,7,8,4,5,6,9],'先造型、剪影、结构与风格约束，验证制作可行性，再细化色材与三视。'],
'场景原画':[[0,1,2,3,7,4,5,6,8,9],'主题和空间→透视灰模→叙事视觉→明暗色光→细节；最后引擎验证。'],
'3D角色':[[0,1,2,7,3,8,4,5,6,9,10,11],'配件和高模同步；低模拓扑后先做变形预检，再UV、烘焙、材质和导入。'],
'3D场景/道具':[[0,1,2,3,4,6,7,5,8,9],'先规格、模块、网格与贴图，组装场景后再针对实际使用建立LOD、碰撞和优化。'],
'地编':[[0,1,2,3,6,4,5,7,8,9],'先动线、地形、模块、兴趣点，再验证碰撞导航，随后植被、材质及光照。'],
'灯光':[[0,1,2,3,4,5,6,7],'先参考、曝光和灯位，再验证空间可读性与实时性能，后期作为最后修饰。'],
'绑定':[[0,1,2,3,4,5,6,7,8,9],'先骨骼与控制器、权重与变形，再面部、自动化及引擎。'],
'动画':[[0,1,2,3,4,5,7,6,8,9],'先基础动作和过渡，再角色表演；引擎整合之后验证可用性。'],
'特效':[[0,1,3,2,4,5,6,7,8,9],'先信息层、形状和材质贴图，再粒子发射、时序、触发与性能。'],
'游戏UI/UX':[[0,1,2,5,3,4,6,7],'优先任务、架构、线框和可用性测试，再做视觉规范、组件和适配。'],
'技术美术':[[0,4,1,2,3,6,7,5,8,9,10,11],'图形数学与渲染前置；导入与预算确认后再工具脚本、诊断和团队协作。'],
'客户端开发':[[0,1,2,3,4,5,9,6,8,7,10,11],'核心功能、UI和资源基础优先，再联机、性能及回归；不以串联演示替代工程测试。'],
'服务端开发':[[0,1,4,5,2,3,6,7,8,9,10,11],'网络、并发和数据库前置，再会话、权威状态、匹配、安全及压测。'],
'引擎/工具开发':[[0,9,1,2,3,4,5,6,7,8,10,11],'先C++与可复现构建、架构、数学和渲染，再资产管线、编辑器工具与诊断。'],
'QA测试':[[0,1,2,3,4,5],'先从风险和测试用例进入可复现缺陷、回归，再学习自动化和质量评审。'],
'游戏音频':[[0,1,2,3,4,5,6,7],'先声音定位和素材制作，再反馈、混音、音乐、中间件和实机集成。'],
'CG/过场动画':[[0,1,2,3,4,5,6,7,8,9],'剧本→分镜→Animatic锁定节奏，再搭机位、表演和灯光，后期合成及实时验证。'],
'游戏数据分析':[[0,1,2,3,4,5,6,7],'指标口径与SQL先行，清洗后分析留存与付费，实验和可视化基于可复算数据。'],
'运营/发行':[[0,3,1,2,4,5],'先理解产品、用户与社区，再设计版本活动、市场计划和投放指标。'],
'项目管理':[[0,1,3,2,4,5],'项目范围、WBS、沟通机制先行，再建立风险与进度跟踪、质量及复盘。']};
const v7LevelReadings=Object.fromEntries(curriculumV2.tracks.find(t=>t.name==='关卡策划').modules.map((m,i)=>[m.name,v5Readings[i]]));
for(const t of curriculumV2.tracks){const [order,note]=pathReviews[t.name];if(order.length!==t.modules.length||new Set(order).size!==order.length)throw Error('错误的教学顺序 '+t.name);t.modules=order.map(i=>t.modules[i]);t.audit=note}
const ueMap=new Map(ue59Docs.map(d=>[d.id,d]));
const ueMatcher=[
[/编辑器|内容浏览器|场景层级|项目创建|前置环境/,'editor'],[/碰撞|阻挡体积|射线检测/,'collision blockout'],[/输入|按键|角色移动|移动组件/,'input blueprint'],[/状态机|动画状态|混合空间|动画混合/,'state anim'],[/行为树|敌人AI|感知|黑板/,'behavior navigation'],[/技能系统|技能触发|冷却|Gameplay Ability/,'ability blueprint'],[/关卡粗模|白盒|灰盒|空间尺度|灰模|关卡布局|平面图|动线|关卡预制作|空间阅读|遭遇|引导/,'blockout'],[/导航|寻路|可达/,'navigation'],[/蓝图|事件图|事件触发|脚本实现|任务状态|任务脚本|交互触发|引擎逻辑/,'blueprint'],[/数据驱动|数据表|配置表|曲线表/,'data'],[/UMG|游戏UI|界面|UI适配|界面实现|界面组件/,'ui'],[/Niagara|粒子|VFX|发射器|特效触发|粒子时序/,'niagara'],[/PBR|材质|Shader|着色|溶解/,'material'],[/地形|Landscape|地貌/,'landscape'],[/植被|Foliage|草木/,'foliage'],[/PCG|程序化生成|散布/,'pcg'],[/Lumen|全局光照|屏幕追踪/,'lumen'],[/光照|灯光|阴影|光源|后期|曝光/,'light lumen'],[/Nanite|LOD|三角面|高低模|网格性能/,'nanite'],[/FBX|导出导入|引擎导入|资产导入/,'fbx skeletal'],[/Control Rig|IK|骨骼|蒙皮|绑定/,'rig skeletal'],[/重定向|Retarget/,'retarget'],[/动画蓝图|动画实现|动作过渡|动画集成/,'anim state'],[/MetaSound|音频集成|声音事件|音效触发/,'audio'],[/Sequencer|过场|镜头动画|演出|机位/,'sequencer'],[/性能|Profiler|帧耗|内存|性能诊断|优化/,'insights'],[/C\+\+|引擎编程|引擎扩展/,'cpp'],[/联机|多人|同步|网络编程|复制系统/,'network'],[/源代码控制|版本控制|Git|Perforce|提交/,'source'],[/自动化测试|回归自动化/,'test'],[/编辑器工具|工具脚本|工具链|Python/,'python tools'],[/建模模式|几何体工具/,'modeling'],[/打包|发布构建|运行包|平台适配/,'package']];
const ueEligible=(m,t,stage)=>/\bUE[45]?\b|Unreal|虚幻|蓝图/i.test(m.software+' '+(t?.tools||''))||stage==='公共基础'&&/引擎|编辑器|项目|版本控制|打包/.test(m.name);
function v7DocsFor(it,m,t,stage){if(!ueEligible(m,t,stage))return [];const primary=it.theme+' '+it.output,secondary=m.name;let keys=ueMatcher.filter(([r])=>r.test(primary)).flatMap(([,k])=>k.split(' '));if(!keys.length)keys=ueMatcher.filter(([r])=>r.test(secondary)).flatMap(([,k])=>k.split(' '));return [...new Set(keys)].slice(0,3).map(k=>ueMap.get(k)).filter(Boolean)}
const v7ExternalRules=v6RuleList.filter(([re])=>!['/测试|试玩|用例|回归|缺陷|验收|复现|异常|自测|反馈修订/','/编译|构建|代码|Git|脚本|线程|工程|插件|C\\+\\+|C#|CI|调试|工具开发/'].includes(String(re)));
function v7External(it,m){let exact=v7ExternalRules.filter(([re])=>re.test(it.theme+' '+it.output)).flatMap(([,ks])=>ks).filter(k=>k.startsWith('ref:'));return [...new Set(exact)].map(visualGet).filter(Boolean)}
function v7UeFigure(d,img){return '<figure class="ref-figure ue-figure" data-visual="'+esc(img.key)+'"><div class="ref-image-frame"><a href="'+esc(img.src)+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+esc(img.src)+'" alt="'+esc(img.alt)+'" onerror="this.style.display=\'none\';this.parentElement.nextElementSibling.hidden=false"></a><p hidden>源站图像暂不可加载，请访问下方官方原文。</p></div><figcaption><span class="ref-kicker">UE 5.9 官方资料 · '+esc(d.lang)+'</span><h4>'+esc(img.alt)+'</h4><p>Epic Games 官方文档原站图像；未复制、未自托管。</p><a href="'+esc(d.sourceUrl)+'" target="_blank" rel="noopener">截图所在原文 ↗</a> · <a href="'+esc(img.src)+'" target="_blank" rel="noopener">查看原图 ↗</a></figcaption></figure>'}
function v7DocLinks(docs){return docs.length?'<div class="course-reading ue-docs"><b>UE 5.9 官方教程</b><ul>'+docs.map(d=>'<li><a href="'+esc(d.url)+'" target="_blank" rel="noopener">'+esc(d.title)+' ↗</a> · '+esc(d.focus)+(d.lang==='英文原页'?' · <a href="'+esc(d.sourceUrl)+'" target="_blank" rel="noopener">含操作截图的英文页</a>':'')+'</li>').join('')+'</ul></div>':''}
function v5ModuleLinks(t,m,index){if(t?.name!=='关卡策划')return '';let names=v7LevelReadings[m.name]||[];let list=learningResources.filter(r=>names.includes(r.title));return list.length?'<div class="course-reading"><b>本模块参考</b> '+list.map(r=>'<a target="_blank" rel="noopener" href="'+esc(r.url)+'">'+esc(r.title)+' ↗</a>').join(' · ')+'</div>':''}
function enrichedCourseModules(modules,t,stage){let count=0,used=new Set();return modules.map((m,i)=>{let start=count+1,body=m.items.map(it=>{let d=v5LessonFrom(it,m,t?.name||stage),index=++count,docs=v7DocsFor(it,m,t,stage),refs=v7External(it,m);let numericModel=t?.name==='数值策划'&&['岗位专项','就业实战'].includes(stage)&&typeof numericV13Track!=='undefined';if(numericModel){docs=[];refs=[]}let image='',chosen=null;for(let doc of docs){let img=v7BestImage(doc,it,m,used);if(img){used.add(img.key);image=v7UeFigure(doc,img);chosen=img;break}}if(!image){let ref=refs.find(x=>!used.has(x.key));if(ref){used.add(ref.key);image=v6VisualFigure(ref,0,false);chosen=ref}}
return '<details class="lesson"><summary><span class="lesson-heading">第 '+index+' 课时 · '+(typeof v11BilingualTitle==='function'?v11BilingualTitle(d.theme,t?.name):esc(d.theme))+ '</span><span class="tag">1h</span></summary>'+v8LessonHtml(it,m,t,stage)+(typeof v10CourseResources==="function"?v10CourseResources(it,m,t,stage,used):"")+v7DocLinks(docs)+(image?'<div class="visual-label"><b>真实参考图</b><span>观察后再完成原创作业</span></div>'+image:'<p class="career-source">'+(numericModel?'本课以原创可复算模型、图表或工作簿为主要学习证据；原书图表见课时阅读定位。':'本课时以实际制作或文档为参考；为避免重复或误配，不强行配图。')+''+(refs.length?' <a href="'+esc(refs[0].page)+'" target="_blank" rel="noopener">查阅对应原始图例</a>':'')+'</p>')+'</details>'}).join('');return '<details class="module-block enriched-module"><summary><span>'+esc(m.name)+'</span><span class="tag">第 '+start+'–'+count+' 课时 · 4h</span></summary><p class="career-source">学习工具：'+esc(m.software)+'</p>'+(stage==='岗位专项'?v5ModuleLinks(t,m,i):'')+body+'</details>'}).join('')}
function v6VisualIndex(){return '<section class="block"><h2>课程图例库与来源</h2><p>真实图例以任务相关性为先；未找到合适图例的课时不强行配图。原站图像直接引用，未复制书籍图片或未获授权截图。'+visualAssets.length+' 张许可明确的开放资料，'+ue59Docs.length+' 篇 UE 5.9 官方章节与 '+ue59Docs.reduce((n,d)=>n+d.images.length,0)+' 项源站图像引用。</p><details><summary>UE 5.9 官方教程与截图索引</summary><ul>'+ue59Docs.map(d=>'<li><a href="'+esc(d.url)+'" target="_blank" rel="noopener">'+esc(d.title)+' ↗</a> · '+esc(d.focus)+' · '+d.images.length+' 项图例</li>').join('')+'</ul><p>资料版权归 Epic Games 等对应权利人。截图链接至官方原站，部分英文页面正文图更完整。</p></details><details><summary>开放图例来源与许可（'+visualAssets.length+' 项）</summary><p><a href="assets/visuals/ATTRIBUTION.html" target="_blank" rel="noopener">完整作者与许可记录 ↗</a></p><div class="ref-gallery all-refs">'+visualAssets.map(r=>v6VisualFigure(visualRefMap.get('ref:'+r.id),0,true)).join('')+'</div></details></section>'}


function v7BestImage(doc,it,m,used){
 const rules=[[/尺度|比例|米|Metrics/iu,/缩放|比例|1米|墙壁/iu],[/布局|平面|动线|空间规划/iu,/平面图|鸟瞰|布局/iu],[/走廊|引导|路径/iu,/走廊|房间|墙壁/iu],[/碰撞|阻挡/iu,/阻挡体积|碰撞/iu],[/事件|触发|逻辑/iu,/事件图|已连接节点|构造/iu],[/变量|配置|参数/iu,/变量|editor-view|Material Properties|Settings/iu],[/材质|Shader|贴图/iu,/Material|material|材质|贴图/iu],[/粒子|发射器|生成|数量/iu,/Spawn|Emitter|Editor/iu],[/时序|生命周期|消散/iu,/Life Cycle|Lifetime/iu],[/速度|运动/iu,/Velocity/iu],[/动画通知|引擎触发/iu,/Notify/iu],[/地形|地貌|雕刻/iu,/Sculpt|Landscape|Ramps/iu],[/植被|绘制/iu,/Paint|Foliage|森林/iu],[/网格面数|LOD|三角/iu,/高模|低模|回退|网格体/iu],[/性能|帧耗|时间/iu,/timing|session|缓存|光线/iu],[/内存|资源/iu,/memory|allocation/iu],[/打包|运行包/iu,/打包项目|打包完成|可执行文件/iu],[/曲线|图表/iu,/curve|graph/iu],[/光照|灯光|颜色/iu,/光源|光照|Lumen|阴影/iu]];
 let primary=it.theme+' '+it.output,match=rules.filter(([r])=>r.test(primary));let candidates=doc.images.filter(x=>!used.has(x.key));if(!candidates.length)return null;
 return candidates.map((x,i)=>({x,i,score:match.reduce((n,[,r])=>n+(r.test(x.alt)?3:0),0)})).sort((a,b)=>b.score-a.score||a.i-b.i)[0].x;
}







