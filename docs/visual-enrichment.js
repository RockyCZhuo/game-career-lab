/* Curated lesson reference images; all external images are locally hosted, licensed and attributed. */
const visualRefMap=new Map(visualAssets.map(r=>['ref:'+r.id,{...r,key:'ref:'+r.id,kind:'external'}]));
const visualBookMap=new Map(visualBookModels.map(r=>['book:'+r.id,{...r,key:'book:'+r.id,kind:'book'}]));
const visualGet=k=>visualRefMap.get(k)||visualBookMap.get(k);
const v6RuleList=[
 [/留存|回访|Cohort|队列热/,'book:cohort,book:dashboard'],
 [/漏斗|转化|渠道流失|新手流程/,'book:funnel,book:dashboard'],
 [/A\/B|AB实验|分流|实验设计|显著|护栏/,'book:experiment,book:dashboard,ref:histogram'],
 [/概率|随机|期望|方差|直方图|分布|采样|平衡模拟/,'book:probability,ref:histogram,ref:mdp'],
 [/资源流|产出消耗|货币|经济|成本曲线|成长曲线|数值模型|养成成本|通胀/,'book:economy,book:probability,book:dashboard'],
 [/玩法动词|核心循环|反馈循环|机制关系|规则组合|交互验证/,'book:loop,book:mechanic,ref:mdp'],
 [/布局|动线|平面图|支路|地标|可选路线|拓扑图|节奏节点/,'book:layout,ref:grid-library,ref:csg-result'],
 [/白盒|灰盒|体块|原型关卡|灰模|CSG|机制试验场/,'ref:csg-result,ref:csg-room,ref:grid-library,book:layout,ref:csg-operation'],
 [/导航|寻路|NavMesh|可达|碰撞|敌人AI|行为树|感知/,'ref:navmesh,book:pathfinding,ref:nav-physics,ref:nav-chunks'],
 [/3C|镜头随动|相机|景深|焦距|机位|镜头运动|景别|视锥/,'book:camera,ref:camera-perspective,ref:camera-tele,ref:camera-dof'],
 [/攻击帧|前摇|后摇|取消|连段|命中|技能时序|打击感|攻击窗口/,'book:combat,ref:anim-blend,ref:anim-timeline,ref:particle-result'],
 [/角色输入|输入映射|按键|角色移动|输入事件|控制模块|输入响应/,'ref:input-map,ref:input-flow,ref:scene3d,book:mechanic'],
 [/状态迁移|状态机|状态图|状态蓝图|条件触发|切换逻辑|状态表|事件逻辑/,'book:story,ref:anim-transition,ref:mdp,book:loop'],
 [/剧情|叙事|任务树|任务链|分支|角色动机|对白|世界观|任务节点/,'book:story,book:mechanic,book:layout,ref:sintel-room'],
 [/拓扑|布线|顶点|三角|低模|高模|结构建模|网格|模型规格|面数/,'ref:retopo,ref:topology,ref:edge-loop,book:mesh,ref:geom'],
 [/UV|接缝|展开|Texel|烘焙|投射|贴图检查/,'ref:uv-cylinder,ref:uv-character,ref:retopo,book:mesh'],
 [/材质|PBR|粗糙|金属|法线|BaseColor|贴图|材质球/,'ref:mat-rough,ref:mat-metal,ref:mat-color,ref:clearcoat,ref:mat-node,ref:mat-shading'],
 [/Shader|HLSL|渲染|节点图|Fresnel|着色|溶解|描边/,'ref:shader-graph,ref:shader-fresnel,ref:mat-node,ref:profiler-3d,book:mesh'],
 [/绑定|骨骼|Rig|IK|FK|蒙皮|权重|变形|控制器|分件/,'ref:rig-bones,ref:rig-chain,ref:rig-weight,ref:rig-piece,ref:rig-complete'],
 [/曲线|插值|关键帧|平滑|缓入|缓出|动画混合|Blend Space|动作循环/,'ref:graph-curve,ref:graph-editor,ref:anim-bezier,ref:anim-blend,book:combat'],
 [/动画|动作|姿势|Pose|脚滑|表演|预备动作/,'ref:anim-blend,ref:anim-timeline,ref:graph-editor,ref:rig-complete,book:combat'],
 [/特效|VFX|粒子|发射器|序列帧|预警|命中爆发|消散|透明/,'ref:particle-result,ref:particle-texture,ref:shader-fresnel,book:combat'],
 [/灯光|光照|曝光|光影|阴影|色温|后期|氛围|色彩分级/,'ref:colorgrade,ref:area-light,ref:shadow,ref:sintel-room,ref:camera-dof'],
 [/角色原画|角色设定|剪影|三视|转面|服饰|人体|配饰|角色概念/,'ref:sintel-sheet,ref:rig-piece,ref:rig-complete,book:visual-study'],
 [/场景原画|构图|环境叙事|透视|空间层次|参考版|参考板|情绪板|色稿|明暗|配色/,'ref:sintel-room,ref:camera-perspective,ref:colorgrade,book:visual-study,book:camera'],
 [/模块化|套件|拼接|场景组装|网格资源|地形|植被|模块拆分/,'ref:grid-library,ref:grid-placement,ref:csg-result,ref:csg-operation,ref:sintel-prop'],
 [/界面|UI|UX|Figma|线框|组件库|信息架构|自适应|交互原型|页面/,'book:ui,ref:ui-containers,ref:ui-grid,ref:ui-theme,ref:ui-preview'],
 [/音频|音效|声音|音轨|听感|混音|Wwise|FMOD|空间声|采集|音源/,'book:audio,ref:audio-buses,ref:audio-routing,ref:audio-3d,ref:audio-reverb'],
 [/分镜|Animatic|过场|剪辑|实时成片|镜头稿|影片|摄像/,'book:camera,ref:camera-perspective,ref:camera-tele,ref:anim-timeline,ref:graph-editor'],
 [/Profiler|性能|优化|显存|内存|帧耗|预算|开销|诊断|负载|压测/,'ref:profiler,ref:profiler-3d,ref:vram,book:dashboard'],
 [/联机|网络|服务端|客户端架构|同步|协议|消息|断线|延迟|TCP|HTTP|心跳|快照/,'book:network,ref:client-server,book:compile'],
 [/数据库|持久化|SQL|数据结构|字段契约|数据表|数据清洗|Schema|指标|看板|数据分析/,'book:dashboard,book:cohort,ref:histogram,book:experiment'],
 [/编译|构建|代码|Git|脚本|线程|工程|插件|C\+\+|C#|CI|调试|工具开发/,'book:compile,ref:scene3d,ref:input-flow,ref:shader-graph'],
 [/测试|试玩|用例|回归|缺陷|验收|复现|异常|自测|反馈修订/,'book:test,ref:profiler,book:experiment'],
 [/排期|WBS|里程碑|范围|计划|任务拆解|制作流程|项目目标|生产流程|版本计划/,'book:production,ref:gantt,book:delta,ref:kanban'],
 [/风险|变更|沟通|协作|阻塞|责任人|优先级|进度偏差/,'book:risk,book:delta,ref:kanban'],
 [/作品集|答辩|交付|案例页|简历|JD|求职|职业定位|录屏|演示视频|源文件/,'book:portfolio,book:test,book:production'],
 [/数据|运营|营销|产品|用户分析|用户画像|用户旅程|渠道|活动|推广|社区/,'book:dashboard,book:funnel,book:experiment,book:cohort'],
 [/原型|设计需求|设计简报|策划文档|体验目标|规则|约束|功能/,'book:loop,book:mechanic,book:ui,book:test']
].map(([re,keys])=>[re,keys.split(',')]);
const v6Defaults={
 '系统策划':'book:loop,book:economy,book:ui,ref:mdp,ref:ui-grid',
 '数值策划':'book:economy,book:probability,ref:histogram,book:dashboard',
 '战斗策划':'book:combat,ref:anim-blend,ref:input-map,book:mechanic',
 '关卡策划':'ref:grid-library,book:layout,ref:csg-result,ref:navmesh,book:pathfinding',
 '玩法策划':'book:mechanic,book:loop,ref:csg-result,book:test',
 '任务策划':'book:story,book:loop,book:mechanic,ref:input-flow',
 '剧情/文案策划':'book:story,book:mechanic,ref:sintel-room',
 '技术策划':'ref:input-flow,ref:scene3d,book:compile,ref:shader-graph',
 '角色原画':'ref:sintel-sheet,ref:rig-piece,ref:rig-complete,book:visual-study',
 '场景原画':'ref:sintel-room,ref:camera-perspective,ref:colorgrade,book:visual-study',
 '3D角色':'ref:sintel-sheet,ref:retopo,ref:topology,ref:uv-character,ref:mat-rough',
 '3D场景/道具':'ref:sintel-prop,ref:grid-library,ref:uv-cylinder,ref:mat-rough,ref:csg-result',
 '地编':'ref:grid-library,ref:csg-result,ref:nav-chunks,book:layout',
 '灯光':'ref:area-light,ref:colorgrade,ref:shadow,ref:sintel-room,ref:camera-dof',
 '绑定':'ref:rig-bones,ref:rig-chain,ref:rig-weight,ref:rig-piece',
 '动画':'ref:rig-complete,ref:anim-blend,ref:graph-editor,book:combat',
 '特效':'ref:particle-result,ref:particle-texture,ref:shader-fresnel,book:combat',
 '游戏UI/UX':'book:ui,ref:ui-containers,ref:ui-theme,ref:ui-preview',
 '技术美术':'ref:shader-graph,ref:mat-node,ref:profiler,ref:topology',
 '客户端开发':'ref:scene3d,ref:input-map,book:compile,book:network',
 '服务端开发':'ref:client-server,book:network,book:compile,book:dashboard',
 '引擎/工具开发':'ref:shader-graph,ref:geom,ref:profiler,book:compile',
 'QA测试':'book:test,ref:profiler,book:risk,book:experiment',
 '游戏音频':'book:audio,ref:audio-buses,ref:audio-3d,ref:audio-routing',
 'CG/过场动画':'book:camera,ref:camera-perspective,ref:camera-dof,ref:graph-editor',
 '游戏数据分析':'book:cohort,book:funnel,book:dashboard,ref:histogram,book:experiment',
 '运营/发行':'book:funnel,book:dashboard,book:experiment,book:cohort',
 '项目管理':'ref:gantt,ref:kanban,book:production,book:delta,book:risk',
 '公共基础':'book:portfolio,book:loop,book:production,book:test'
};
const v6Hash=t=>Array.from(String(t)).reduce((n,c)=>(n*31+c.codePointAt(0))>>>0,7);
function v6Candidates(it,m,t,stage){
 const name=t?.name||stage,primary=(it?.theme||'')+' '+(it?.output||''),secondary=m?.name||'';
 let exact=v6RuleList.filter(([r])=>r.test(primary)).flatMap(([,ks])=>ks),related=v6RuleList.filter(([r])=>r.test(secondary)).flatMap(([,ks])=>ks),fallback=(v6Defaults[name]||v6Defaults['公共基础']).split(',');
 return [...new Set([...exact,...related,...fallback,'book:portfolio'])].map(visualGet).filter(Boolean);
}
function v6Pick(it,m,t,stage,i){let all=v6Candidates(it,m,t,stage);let top=all.slice(0,Math.min(3,all.length));return top[v6Hash((it?.theme||'')+(it?.output||'')+i)%top.length]||all[0]}
function v6ModelImg(r,seed){return r.kind==='external'?r.local:'data:image/svg+xml,'+encodeURIComponent(renderBookModel(r,seed))}
function v6VisualFigure(r,seed=0,compact=false){
 if(!r)return '';
 if(r.kind==='external')return '<article class="v10-reference-card v6-reference-source"><div class="v10-ref-tag">开放资料 · '+esc(r.provider)+'</div><h4>'+esc(r.title)+'</h4><p>'+esc(r.focus)+'</p><p class="career-source">'+esc(r.author||'')+'</p><a href="'+esc(r.page)+'" target="_blank" rel="noopener noreferrer">原始资料 ↗</a>'+(r.licenseUrl?' · <a href="'+esc(r.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(r.license||'许可')+'</a>':'')+'</article>';
 const image=v6ModelImg(r,seed),isBook=r.kind==='book',source=isBook?(r.url?'<a href="'+esc(r.url)+'" target="_blank" rel="noopener">阅读对应方法 ↗</a>':'<span>书籍章节见上方出处</span>'):'<a href="'+esc(r.page)+'" target="_blank" rel="noopener">原始资料 ↗</a> · <a href="'+esc(r.licenseUrl)+'" target="_blank" rel="noopener">'+esc(r.license)+'</a>';
 return '<figure class="ref-figure '+(compact?'ref-compact':'')+'" data-visual="'+esc(r.key)+'"><div class="ref-image-frame"><img loading="lazy" decoding="async" src="'+esc(image)+'" alt="'+esc(r.title)+'" width="'+(isBook?720:r.width||720)+'" height="'+(isBook?360:r.height||360)+'"></div><figcaption><span class="ref-kicker">'+(isBook?'书籍方法 · 原创图示':'开放资料 · '+esc(r.provider))+'</span><h4>'+esc(r.title)+'</h4><p>'+esc(r.focus)+'</p>'+('<p class="ref-credit">'+esc(isBook?r.credit:r.author+'｜'+r.modified)+(r.extraPage?' · <a href="'+esc(r.extraPage)+'" target="_blank" rel="noopener">角色额外署名及许可 ↗</a>':'')+'</p>')+'<div class="ref-links">'+source+'</div></figcaption></figure>';
}
function v6ModuleGallery(m,t,stage,index){let out=[],seen=new Set();for(let [j,it] of m.items.entries()){let choices=v6Candidates(it,m,t,stage);let r=choices.find(x=>!seen.has(x.key));if(r){seen.add(r.key);out.push(r)}if(out.length===3)break}
 if(!out.some(r=>r.kind==='external')){let ext=m.items.flatMap(it=>v6Candidates(it,m,t,stage)).find(r=>r.kind==='external'&&!seen.has(r.key));if(ext){out[Math.min(2,out.length)]=ext}}
 return '<div class="module-visuals"><div class="visual-label"><b>模块参考图组</b><span>结合实际工具界面与设计方法；先观察、再实作</span></div><div class="ref-gallery">'+out.map((r,j)=>v6VisualFigure(r,index*11+j,true)).join('')+'</div></div>';
}
function v6Lesson(it,m,t,stage,i){let d=v5LessonFrom(it,m,t?.name||stage),track=(t?t.name+' · ':'')+stage,ref=v6Pick(it,m,t,stage,i);
 let more=v6VisualFigure(ref,v6Hash(track+d.theme+i),false),orig=lessonVisual(d,i,track);
 return '<details class="lesson"><summary>第 '+(i+1)+' 课时 · '+esc(d.theme)+' <span class="tag">1h · 图例</span></summary><p><b>学习软件：</b>'+esc(d.software)+'</p><p><b>设计/技术技能：</b>'+esc(d.skill)+'</p><p><b>课堂任务：</b>'+esc(d.task)+'</p><p><b>交付：</b>'+esc(d.output)+'</p><div class="lesson-visual-pair"><div><div class="visual-label"><b>01 课堂产出</b><span>原创作业示意</span></div>'+orig+'</div><div><div class="visual-label"><b>02 专业图例</b><span>方法与实际工具参考</span></div>'+more+'</div></div><p class="visual-observe"><b>图例观察任务：</b> '+esc(ref.focus)+'。联系本课时「'+esc(d.theme)+'」，说明参考与自己的作品有什么差异；不要求复制原图。</p><p><b>验收：</b>'+esc(d.criterion)+'</p></details>';
}
function enrichedCourseModules(modules,t,stage){let count=0;let gallery=[],taken=new Set();for(let [i,m] of modules.entries()){let r=m.items.flatMap(it=>v6Candidates(it,m,t,stage)).find(r=>!taken.has(r.key));if(r){gallery.push(r);taken.add(r.key)}if(gallery.length===3)break}
 let first='<section class="stage-visuals"><div class="visual-label"><b>本学习阶段图示精选</b><span>查看下方每课时的详细参考与原创产出</span></div><div class="ref-gallery">'+gallery.map((r,j)=>v6VisualFigure(r,j,true)).join('')+'</div></section>';
 return first+modules.map((m,i)=>{let start=count+1,body=m.items.map(it=>v6Lesson(it,m,t,stage,count++)).join('');return '<details class="module-block enriched-module"><summary><span>'+esc(m.name)+'</span><span class="tag">第 '+start+'–'+count+' 课时 · 4h</span></summary><p class="career-source">学习工具：'+esc(m.software)+'</p>'+(stage==='岗位专项'?v5ModuleLinks(t,m,i):'')+v6ModuleGallery(m,t,stage,i)+body+'</details>'}).join('');
}
function v6VisualIndex(){return '<details class="block visual-index"><summary>课程图例库与来源 · '+visualAssets.length+' 张开放参考图 + '+visualBookModels.length+' 种书籍方法原创图示</summary><p>学院课程的图片由三部分组成：课堂原创产出示意、许可明示的网络/官方文档图片、书籍方法重新设计的教学图。仅发布已核查可使用的材料，未获许可的课本扫描及游戏商业截图不公开。外部工具图例只用于观察共通原理，不等同指定学习软件的截图。</p><p class="career-source"><a href="assets/visuals/ATTRIBUTION.html" target="_blank" rel="noopener">查看完整图片作者与授权记录 ↗</a> · <a href="https://book.leveldesignbook.com/appendix/license" target="_blank" rel="noopener">The Level Design Book 使用许可 ↗</a></p><div class="ref-gallery all-refs">'+visualAssets.map(r=>v6VisualFigure(visualRefMap.get('ref:'+r.id),0,true)).join('')+visualBookModels.map(r=>v6VisualFigure(visualBookMap.get('book:'+r.id),0,true)).join('')+'</div></details>'}

