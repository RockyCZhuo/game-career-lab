/* V202: contextual lesson quality review. A repeated word is not evidence that a formula or glossary definition belongs in a lesson. */
const v202NewTerms=[
 ['工作任务','Task / Work Item','制作与质量',['工作任务','工作包任务','任务时长'],'项目计划中可分配、估算、执行与验收的工作项；不同于玩家在游戏中接取的 Quest。','把制作一扇门拆成规则规格、模型、实现、联调和验收任务。'],
 ['三点估时','Three-Point Estimation','制作与质量',['估算任务时长','估时'],'用乐观、最可能、悲观三个估计表达不确定性；PERT 加权值是计划参考，不是完工承诺。','同一界面预计2、4、8天，先讨论等待和返工条件，再计算计划参考值。'],
 ['风险矩阵','Risk Matrix','制作与质量',['评估概率影响','概率影响'],'在同一评价口径内，用发生可能性与影响程度排序风险，并记录责任、触发条件与响应。','联调延误的概率3、影响4，课堂风险分12；先保留证据和应对时间。'],
 ['反馈延迟','Feedback Delay','设计与玩法',['反馈延迟','延迟'],'一次系统变化经过内部状态积累或时间间隔才影响后续决策的过程；不是仅指网络延迟。','资源生产每小时结算，玩家刚建设新设施时库存不会立刻增加。'],
 ['玩家操作任务','Player Task','UI/UX',['玩家任务'],'玩家为达成当前界面或玩法目标而执行的动作序列，不一定构成叙事任务。','玩家打开背包、比较装备、确认替换并返回地图。'],
 ['数据容器','Data Container / Collection','引擎与程序',['容器'],'用于组织多项数据的数据结构；选择时考虑访问模式、插入删除、顺序、内存与修改成本。','用数组保存队伍顺序；用字典根据物品ID查找背包数量。'],
 ['对象生命周期','Object Lifetime','引擎与程序',['对象生命周期','引用释放','生命周期'],'对象从创建、初始化、使用到释放或销毁的有效区间；所有权和引用规则决定何时还能访问。','C++ 用 unique_ptr 表达独占所有权；释放后不再使用原对象引用。'],
 ['输入验证','Input Validation','引擎与程序',['异常输入','非法输入','验证异常输入'],'在数据或操作进入规则前检查类型、范围、必要条件与反馈；不等于资源加载失败。','技能冷却未结束时拒绝出招并显示原因。'],
 ['数据绑定','Data Binding','UI/UX',['绑定数据','事件和数据','数据绑定'],'建立状态字段与界面控件之间的映射，使数据改变时界面按规则刷新。','背包数量变化时更新图标旁的文本，而不是在显示层重复结算。'],
 ['事件绑定','Event Binding / Subscription','引擎与程序',['绑定事件','绑定交互事件','绑定交互参数','事件绑定'],'将消息、信号或回调与响应逻辑关联，定义注册、触发、注销及重复处理条件。','开门事件触发声音；销毁对象时移除订阅，避免重复执行。'],
 ['界面组件','UI Component','UI/UX',['搭建界面','界面组件'],'承担布局、交互和状态显示的可复用界面元素。','血条读取生命值，按钮处理选择与可用状态。'],
 ['角色可读性','Character Readability','美术与表现',['远景识别','角色辨识度','轮廓识别'],'角色处于不同距离、尺度与背景时，轮廓、比例与主要功能仍可被辨认。','缩小剪影到游戏中远景显示尺寸，检查大型武器及职业轮廓是否清楚。'],
 ['人体结构比例','Anatomical Proportion','美术与表现',['骨骼比例分析','人体比例','头身比'],'依据关节、结构和形体关系分析角色身体各部分的比例；与引擎骨架绑定不同。','以头高为尺度，比较头、胸廓、骨盆和四肢的相对长度。'],
 ['姿势与平衡','Pose and Balance','美术与表现',['构建动态姿势','体块与重心','重心转移'],'通过体块、支撑点与重心投影表现稳定、移动或有意失衡的姿态。','单脚站立时，重心投影需与支撑和动作方向共同判断。'],
 ['蒙皮权重','Skin Weight','美术与表现',['修复权重','基础权重','蒙皮权重','肩部权重','关节权重','权重'],'顶点受各骨骼变换影响的系数，通常在有效影响集合中归一化。','肘部顶点由上臂与前臂共同影响，检查极限弯曲是否产生折叠。'],
 ['蒙皮接缝','Skinning Seam','美术与表现',['检查接缝','蒙皮接缝'],'相邻网格或顶点在变形中需要保持连续的位置与权重关系；不是纹理 UV 缝线本身。','手套与前臂网格在腕部弯曲时不应出现可见裂缝。'],
 ['骨骼局部轴','Local Bone Axes','美术与表现',['校正方向轴','骨骼轴向'],'定义骨骼局部坐标系的方向，用来统一旋转、约束与重定向。','左右胳膊局部轴须符合同一镜像规范，避免输入正值却反向旋转。'],
 ['预备动作','Anticipation','美术与表现',['预备动作'],'主动作前用姿态和速度变化说明意图与蓄力方向；在非战斗动画中也成立。','角色起跳前屈膝，给观众预期即将离地。'],
 ['发力与惯性','Force and Follow-through','美术与表现',['发力与惯性'],'主动作的发力方向及身体各部分由于惯性产生的延迟、跟随与回收。','角色停止奔跑时躯干先减速，衣摆和手臂稍后回收。'],
 ['曲面法线','Surface Normal','引擎与程序',['法线和点乘','曲面法线','法线'],'垂直于表面的方向向量；点积可表达表面相对光线方向的关系，与纹理法线贴图输入不同。','将归一化法线与光方向做点积，用于简单漫反射示意。'],
 ['UV变换','UV Transform','美术与表现',['UV变换','UV 变换'],'对已有纹理坐标进行缩放、平移或旋转，改变采样位置和重复次数。','用UV平移让水面纹理随时间滚动；不必重新展开网格UV。'],
 ['版本回退','Rollback','制作与质量',['回退机制','版本回退'],'在新版本出现阻塞时恢复上一已验收构建或配置，并核对状态及依赖。','新资源导入失败时先保留可用旧版，修正后重新验证。'],
 ['声音变体','Audio Variation','音频',['比较变体','声音变体','随机变体'],'同一功能声音的可替代版本，用于控制重复感、辨识性或动态变化。','脚步语义保持一致，在数个合法素材间随机选择或按表面分类。'],
 ['音乐过渡','Music Transition','音频',['检查过渡','音乐过渡','动态音乐段落'],'两个音乐段落或状态之间的切换策略，包括对拍、淡化、尾音与进入条件。','战斗结束后在小节边界从高强度层过渡到探索层。'],
 ['数据字典','Data Dictionary','数值与数据',['制作数据字典','数据字典','指标字典'],'约定字段名称、类型、单位、来源、允许值及统计口径。','login_time 以 UTC 时间记录；日活按明确地区时区和用户ID去重。']
];
const v202Terms=new Map();for(let [zh,en,category,aliases,definition,example] of v202NewTerms){let term={id:'v202-'+v202Terms.size,zh,en,category,aliases:[zh,en,...aliases],definition,example,reference:["本中心教学释义",""]};v202Terms.set(zh,term);if(!v30TermByZh.has(v30TermKey(zh))){v30TermByZh.set(v30TermKey(zh),term);v30Terms.push(term)}}
const v202RoleRules=[
 [/项目管理/,/估算任务时长|估时/,['三点估时','工作任务']], [/项目管理/,/任务|工作包/,['工作任务']], [/项目管理/,/概率影响|风险矩阵/,['风险矩阵']],
 [/系统策划/,/反馈延迟|强化、平衡、延迟|平衡与延迟/,['反馈延迟']], [/系统策划|游戏UI\/UX/,/玩家任务/,['玩家操作任务']],
 [/客户端开发|服务端开发|引擎\/工具开发|技术策划/,/容器和对象生命周期/,['数据容器','对象生命周期']], [/客户端开发|引擎\/工具开发|技术策划/,/引用释放|对象生命周期/,['对象生命周期']], [/客户端开发|服务端开发|技术策划|QA测试/,/异常输入|非法输入/,['输入验证']], [/客户端开发|技术策划|游戏UI\/UX/,/绑定事件和数据|绑定数据/,['数据绑定','事件绑定']], [/客户端开发|技术策划|游戏音频/,/绑定交互事件|绑定交互参数|绑定事件/,['事件绑定']], [/客户端开发/,/搭建界面/,['界面组件']],
 [/角色原画/,/远景识别|角色辨识度/,['角色可读性']], [/角色原画/,/骨骼比例|头身比/,['人体结构比例']], [/角色原画/,/构建动态姿势|体块与重心/,['姿势与平衡']],
 [/绑定|3D角色|动画/,/权重|蒙皮/,['蒙皮权重']], [/绑定/,/检查接缝/,['蒙皮接缝']], [/绑定/,/校正方向轴/,['骨骼局部轴']],
 [/动画/,/建立预备动作/,['预备动作']], [/动画/,/发力与惯性/,['发力与惯性']],
 [/技术美术|引擎\/工具开发/,/法线和点乘|曲面法线/,['曲面法线']], [/技术美术/,/实现UV变换/,['UV变换']],
 [/技术美术|技术策划|客户端开发|服务端开发|项目管理/,/回退机制|版本回退/,['版本回退']],
 [/游戏音频/,/比较变体|随机变体/,['声音变体']], [/游戏音频/,/检查过渡|动态音乐段落/,['音乐过渡']],
 [/游戏数据分析|运营\/发行/,/制作数据字典|指标字典/,['数据字典']]
];
function v202UnsafeTerm(x,role,text){let z=x.zh,en=x.en||'',r=role||'';if(z==='任务'&&/项目管理/.test(r))return true;if(z==='任务'&&/玩家任务|估算任务时长|工作包|任务分配|研发任务|任务排期/.test(text))return true;if((z==='权重随机'||/Weighted Random/.test(en))&&/3D角色|绑定|动画/.test(r))return true;if(z==='绑定'&&/客户端开发|服务端开发|技术策划|引擎\/工具开发|游戏音频|游戏UI\/UX/.test(r)&&/绑定(事件|交互|数据|参数)/.test(text))return true;if(z==='延迟'&&r==='系统策划'&&/循环|强化|平衡|反馈|涌现/.test(text))return true;if(z==='面向对象'&&/容器和对象生命周期/.test(text))return true;if(z==='景别'&&r==='角色原画'&&/远景识别/.test(text))return true;if(z==='骨架'&&r==='角色原画'&&/骨骼比例/.test(text))return true;if(z==='构建'&&/角色原画|场景原画|技术美术/.test(r)&&!/构建版本|构建包|编译|发布/.test(text))return true;if(z==='加载失败'&&/异常输入/.test(text))return true;if(z==='实体类'&&/搭建界面/.test(text))return true;if(z==='UV缝线'&&r==='绑定'&&/检查接缝/.test(text))return true;if(z==='骨骼层级'&&r==='绑定'&&/方向轴/.test(text))return true;if(z==='攻击时序'&&r==='动画'&&/预备动作|发力与惯性/.test(text)&&!/攻击/.test(text))return true;if(z==='法线贴图'&&/法线和点乘/.test(text))return true;if(z==='UV展开'&&/UV变换/.test(text))return true;if(z==='游戏机制'&&/回退机制/.test(text))return true;if(z==='策略局面'&&r==='游戏音频'&&/比较变体/.test(text))return true;if(z==='动画过渡'&&r==='游戏音频')return true;if(z==='数据结构'&&/制作数据字典/.test(text))return true;return false}
const v202OldTitle=v30TitleMatches;
function v202ContextMatches(text,role){let old=v202OldTitle(text,role).filter(x=>!v202UnsafeTerm(x.term,role,text)),newRows=[];for(let [rr,rx,ns] of v202RoleRules){if(!rr.test(role||'')||!rx.test(text))continue;for(let name of ns){let term=v202Terms.get(name),aliases=term.aliases.filter(a=>a&&a.length>=2).sort((a,b)=>b.length-a.length),pos=null;for(let alias of aliases){let i=text.toLowerCase().indexOf(alias.toLowerCase());if(i>=0&&!newRows.some(x=>i<x.end&&i+alias.length>x.start)){pos=[i,i+alias.length];break}}if(!pos){let m=rx.exec(text);if(m&&!newRows.some(x=>m.index<x.end&&m.index+m[0].length>x.start))pos=[m.index,m.index+m[0].length]}if(pos)newRows.push({start:pos[0],end:pos[1],term,latin:false})}}return [...newRows,...old.filter(x=>!newRows.some(y=>x.start<y.end&&x.end>y.start))].sort((a,b)=>a.start-b.start).filter((x,i,a)=>a.findIndex(y=>y.term.zh===x.term.zh)===i)}
v30TitleMatches=v202ContextMatches;v11TitleMatches=v202ContextMatches;ed29AllMatches=v202ContextMatches;
const v202OldVisible=v53VisibleTerms;
v53VisibleTerms=function(it,m,t,stage,p){const role=t?.name||'',text=[it.theme,it.output,p.v14?.concept,p.v18?.principle].join(' '),first=v202ContextMatches(it.theme,role).map(x=>x.term),other=v202OldVisible(it,m,t,stage,p).filter(x=>!v202UnsafeTerm(x,role,text));if(role==="项目管理"&&/估算任务时长/.test(it.theme))first.push(v202Terms.get("工作任务"));return [...new Map([...first,...other].filter(Boolean).map(t=>[t.zh,t])).values()].slice(0,6)};
const v202OldTermBlock=v53TermBlock;v53TermBlock=function(x,id,primary){return id&&(v53CasePacks[id]||[]).length?v202OldTermBlock(x,id,primary):''};
v40Formulas.push(
 {name:'多时间尺度库存递推',formula:'S(t+n) = S(t)+Σ(Inᵢ−Outᵢ)',vars:'每个周期使用一致时间单位；库存上限、缺料和跨周期奖励需单独定义。',example:'初始5件，每日生产4、消耗3，3日后8件；真实项目还需处理容量和中断。',fields:[['初始库存',5],['每日产出',4],['每日消耗',3],['天数',3]],calc:a=>a.every(x=>x>=0)&&Number.isInteger(a[3])&&a[0]+(a[1]-a[2])*a[3]>=0?(a[0]+(a[1]-a[2])*a[3]).toFixed(2)+' 件':'请核对输入及缺料条件'},
 {name:'三点估时（PERT 示例）',formula:'估时 E = (O + 4M + P) / 6',vars:'O乐观，M最可能，P悲观，单位一致；O≤M≤P。此加权估计不包含人员冲突与计划承诺。',example:'2、4、8天 → (2+16+8)/6≈4.33天。',fields:[['乐观 O',2],['最可能 M',4],['悲观 P',8]],calc:a=>a[0]>=0&&a[0]<=a[1]&&a[1]<=a[2]?((a[0]+4*a[1]+a[2])/6).toFixed(2)+' 天':'请核对 O≤M≤P'},
 {name:'课堂风险分',formula:'R = P × I',vars:'P和I为约定的1–5等级，积只用于教学风险排序，不是实际损失概率或金额。',example:'概率级3、影响级4，风险分12。',fields:[['概率级',3],['影响级',4]],calc:a=>a.every(x=>Number.isInteger(x)&&x>=1&&x<=5)?a[0]*a[1]:'请选择1–5整数'},
 {name:'人体头身比例',formula:'头身数 = 人体总高 ÷ 单个头部高度',vars:'仅作为造型比例的描述量，不代表任意风格的正确答案；需另外检查关节位置及重心。',example:'总高180cm，头部高24cm → 7.5头身。',fields:[['总高',180],['头高',24]],calc:a=>a[0]>0&&a[1]>0?(a[0]/a[1]).toFixed(2)+' 头身':'尺寸须大于0'}
);
function v202FormulaSelection(it,m,t,stage){let th=it.theme,role=t?.name||'',group=t?.group||'',f=(rx,rs)=>rx.test(th)&&rs.test(role),design=/系统策划|数值策划|战斗与玩法策划/,tech=/技术策划|技术美术|客户端开发|服务端开发|引擎\/工具开发|QA测试/,art=/3D角色|3D场景\/道具|地编|动画|绑定|特效|技术美术|灯光|CG\/过场动画/;let names=[];
if(stage==='就业实战')return [];
if(f(/四种循环.*时间尺度/,/系统策划/))names.push('多时间尺度库存递推');
if(f(/估算任务时长|三点估时/,/项目管理/))names.push('三点估时（PERT 示例）');
if(f(/概率影响|风险矩阵/,/项目管理/))names.push('课堂风险分');
if(f(/骨骼比例分析|头身比|人体比例/,/角色原画/))names.push('人体头身比例');
if(f(/概率|掉落|保底|随机属性|期望|命中.*暴击|随机与选择/,design))names.push('加权概率与期望');
if(f(/命中.*暴击|暴击.*命中/,/数值策划/))names.push('命中与条件暴击的结果分布','暴击期望伤害');
if(f(/伤害|DPS|TTK|击杀时长|减伤|攻击间隔/,/数值策划|战斗与玩法策划/))names.push('示例伤害、DPS与击杀时长');
if(f(/对局矩阵|职业平衡复盘|对局胜率/,/数值策划/))names.push('对局胜率与样本规模');
if(f(/属性预算|技能预算/,/数值策划/))names.push('技能能力预算示例');
if(f(/资源流|存量|库存|产耗|通胀|产出与掉落预算|货币/,/系统策划|数值策划/))names.push('资源库存递推');
if(f(/等级.*成长|成长.*阶段|XP|经验|升级|成长复盘|成长曲线/,/数值策划|系统策划/))names.push('阶段成长时间');
if(/留存|转化|漏斗|DAU/.test(th)&&(stage==='公共基础'||group==='运营数据'||/游戏数据分析|运营\/发行|系统策划/.test(role)))names.push('留存与转化率');
if(f(/收入|ARPU|付费人数/,/游戏数据分析|数值策划/))names.push('收入与付费口径');
if(f(/A\/B|AB测试|对照实验|实验分组|分群|统计显著|效果比较/,/游戏数据分析|运营\/发行/))names.push('两组比例差');
if(/帧率|帧时间|帧耗|渲染成本|绘制耗时|性能预算|性能分析/.test(th)&&(tech.test(role)||art.test(role)||/关卡策划/.test(role)))names.push('帧率与每帧时间');
if(f(/移动和转向|移动转向|帧时间无关移动|移动手感|制动|加速/,/战斗与玩法策划|客户端开发/))names.push('移动离散更新与制动近似');
if(f(/向量|点乘|点积|感知条件|实现感知|视角阈值/,/技术美术|引擎\/工具开发|客户端开发|战斗与玩法策划/))names.push('方向点积');
if(f(/发射器|粒子数量|粒子生命周期|粒子寿命|发射率/,/特效/))names.push('稳态存活粒子估算');
if(f(/IK链|IK求解|逆向运动学|FK.*IK|IK.*FK/,/绑定|动画/))names.push('两骨骼可达范围');
if(f(/蒙皮|权重|修正肩部|调整膝肘|修复权重/,/绑定|3D角色/))names.push('线性蒙皮权重归一');
if(f(/先后依赖|关键路径|版本排期|里程碑依赖/,/项目管理/))names.push('任务最早完成时间');
if(f(/帧段|前摇|后摇|攻击时序|关键帧|帧窗|动作时序|演出时序/,/战斗与玩法策划|动画|特效|CG\/过场动画/))names.push('帧数与时间转换');
if(f(/缓入缓出|插值|线性插值|关键帧曲线|动画曲线/,/动画|技术美术|客户端开发|引擎\/工具开发|CG\/过场动画/))names.push('线性插值 Lerp');
if(f(/距离|尺度基准|门距跳距|间距与栅格/,/关卡策划|3D场景\/道具|游戏UI\/UX|引擎\/工具开发/))names.push('二维距离');
if(f(/Texel|纹素密度|UV规范/i,/3D角色|3D场景\/道具|技术美术/))names.push('纹素密度示意');
if(f(/音量|响度|动态范围|分贝|声压/,/游戏音频/))names.push('相对幅度与分贝');
return [...new Set(names)].map(n=>v40Formulas.findIndex(x=>x.name===n)).filter(i=>i>=0).slice(0,3)}
v40FormulaHtml=function(it,m,t,stage){let ids=v202FormulaSelection(it,m,t,stage);return ids.length?'<section class="v40-formulas"><h4>本课可复算模型</h4><p>以下为课堂模型；变量和单位须与实际数据口径一致。</p>'+ids.map(i=>{let r=v40Formulas[i];return '<article class="v40-formula" data-v40-formula="'+i+'"><h5>'+esc(r.name)+'</h5><code>'+esc(r.formula)+'</code><p><b>变量与条件：</b>'+esc(r.vars)+'</p><p><b>演算：</b>'+esc(r.example)+'</p><div class="v40-formula-input">'+r.fields.map(([n,v],j)=>'<label>'+esc(n)+'<input type="number" step="any" value="'+v+'" data-v40-formula-input="'+j+'"></label>').join('')+'</div><p><b>当前结果：</b><output data-v40-formula-result>'+esc(r.calc(r.fields.map(x=>x[1])))+'</output></p></article>'}).join('')+'</section>':''};
const v202Examples={
 '系统策划|四种循环与不同时间尺度':{title:'同一资源的四个时间尺度',html:'<table><thead><tr><th>尺度</th><th>玩家动作</th><th>状态与观察</th></tr></thead><tbody><tr><td>秒</td><td>拾取矿石</td><td>库存 +1 与即时反馈</td></tr><tr><td>分钟</td><td>修理设备</td><td>消耗5件材料；设备解锁</td></tr><tr><td>一局</td><td>撤离后结算</td><td>本局净收益与失败条件</td></tr><tr><td>多日</td><td>升级产能</td><td>逐日产出、消耗、库存上限与瓶颈</td></tr></tbody></table><p>先定义每个循环的起点、状态变化、返回条件，再分别选择适当统计单位。不要将秒级拾取次数直接当成每日库存。</p>',steps:['在纸面或 Draw.io 画四列：秒、分钟、单局、多日；给每列标注入口事件与结束条件。','在表格中写初始库存、单周期产出、消耗及容量；先手算3个周期，再改变一项消耗。','连线说明上一个周期的输出如何影响下一个尺度，检查库存不足是否阻断动作。']},
 '关卡策划|标记主路支路回环':{title:'先画一个能解释的回环',html:'<svg viewBox="0 0 600 248" role="img" aria-label="主线 A B C D 与支线 B E F C 形成回环"><defs><marker id="v202-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#ffb269"/></marker></defs><g fill="none" stroke="#ffb269" stroke-width="4" marker-end="url(#v202-arrow)"><path d="M90 72H210"/><path d="M260 72H371"/><path d="M422 72H520"/></g><g fill="none" stroke="#89d8c8" stroke-width="4"><path d="M235 95 L235 166 H395 V95"/></g><g fill="#263946" stroke="#ffce99" stroke-width="2" text-anchor="middle" font-size="18"><circle cx="64" cy="72" r="26"/><circle cx="235" cy="72" r="26"/><circle cx="395" cy="72" r="26"/><circle cx="546" cy="72" r="26"/><circle cx="235" cy="166" r="25"/><circle cx="395" cy="166" r="25"/></g><g fill="#fff0d1" font-size="18" text-anchor="middle"><text x="64" y="79">A</text><text x="235" y="79">B</text><text x="395" y="79">C</text><text x="546" y="79">D</text><text x="235" y="173">E</text><text x="395" y="173">F</text></g><text x="25" y="225" fill="#cddce5" font-size="15">主路 A→B→C→D；支路 B→E→F→C；B–C 与 B–E–F–C 是两条不同路径。</text></svg><p>将路径 B–C 临时移除，仍能从 B 经 E、F 返回 C，才证明这组连接有独立回路。图上连通不等于白盒中可走通。</p>',steps:['打开上一课拓扑图，先标出入口 A、分叉 B、汇合 C、目标 D。','增加两个可选节点 E、F，并画出与主路不同的连接；用图例区分必经路和可选路。','临时删去一条回环边，检查两端能否走另一条路径；随后在实际白盒中通过角色控制器验证。']},
 '角色原画|调整体块与重心':{title:'观察支撑面与身体重心',html:'<svg viewBox="0 0 590 220" role="img" aria-label="两种剪影站姿与重心垂线示意"><g fill="#77bcb5"><circle cx="152" cy="30" r="17"/><rect x="125" y="49" width="54" height="66" rx="21"/><path d="M128 111L116 182H143L156 112 M166 111L179 182H205L184 111"/></g><g fill="#e4a36e" transform="translate(280 0)"><circle cx="158" cy="30" r="17"/><path d="M125 49L175 54L198 113L143 118Z"/><path d="M148 114L132 183H156L176 117 M176 117L215 183H237L198 113"/></g><g stroke="#ffcf85" stroke-width="2" stroke-dasharray="5 5"><path d="M152 24V192"/><path d="M461 24V192"/></g><g stroke="#9ce7d5" stroke-width="4"><path d="M112 193H205"/><path d="M411 193H518"/></g><text x="58" y="214" font-size="14" fill="#dce7ec">双脚支撑区</text><text x="360" y="214" font-size="14" fill="#dce7ec">偏移姿势与支撑点</text></svg><p>用头、胸廓、骨盆和四肢体块观察姿势，画出重心投影、脚底支撑范围与动作方向。示意图不是人体动力学实测。</p>',steps:['在 Photoshop、Krita 或其他绘画软件中建立独立草稿与参考层；只画头、胸、骨盆和四肢的大形。','重复三种站姿，改变肩胯夹角、腿部支撑和头身比例；为每种画垂直重心线。','缩小为剪影，比较每种姿态是否稳定、功能清楚，保留一份修改前后图。']},
 '客户端开发|容器和对象生命周期':{title:'通过最小代码比较两个容器',html:'<pre><code>#include &lt;iostream&gt;\n#include &lt;vector&gt;\n#include &lt;unordered_map&gt;\n#include &lt;memory&gt;\nstruct Item { int id; };\nint main(){\n  std::vector&lt;int&gt; order{10,20,30};\n  std::unordered_map&lt;int,int&gt; counts{{10,2},{20,1}};\n  std::cout &lt;&lt; order.at(0) &lt;&lt; " " &lt;&lt; counts.at(10) &lt;&lt; "\\n";\n  auto item = std::make_unique&lt;Item&gt;(Item{10});\n  std::cout &lt;&lt; item-&gt;id &lt;&lt; "\\n";\n  item.reset(); // 显式结束独占对象的生命周期\n  if (!item) std::cout &lt;&lt; "released\\n";\n}</code></pre><p>数组适合按顺序遍历，哈希字典适合按 ID 查询；实际复杂度与数据规模需测量。不要在释放对象后继续读取它。</p>',steps:['在本地创建 C++17 控制台工程，逐行输入或复制示范；编译并确认输出 10、2、10 和 released。','分别加入100条物品记录：列表遍历与字典按 ID 查询同一物品，记录查询结果、操作次数和测试规模。','用 unique_ptr 创建与释放测试对象，并用空值检查验证释放后没有继续访问；记录生命周期步骤和单元测试。']},
 '项目管理|估算任务时长':{title:'估时不是承诺：三点估算示例',html:'<table><thead><tr><th>工作任务</th><th>乐观</th><th>最可能</th><th>悲观</th><th>假设</th></tr></thead><tbody><tr><td>需求与规格</td><td>1d</td><td>2d</td><td>3d</td><td>规则范围已确认</td></tr><tr><td>客户端实现</td><td>2d</td><td>4d</td><td>8d</td><td>可能需要返工与等待美术</td></tr><tr><td>联调与 QA</td><td>1d</td><td>2d</td><td>5d</td><td>测试构建可用</td></tr></tbody></table><p>每个估计写明版本、工作范围和假设；估计不是进度百分比，也不是未经协商的截止日。</p>',steps:['在 Excel 建立任务ID、交付件、负责人、O/M/P、依赖、假设列，填入三个示例工作包。','以 (O+4M+P)/6 计算参考估时，单独记录等待与兼职人员容量。','让实施岗位复核假设，标出高不确定项和需要先验证的原型工作，再输出估时表。']}
};
const v202RoleMethods={
 '系统策划':['Draw.io / Excel / Figma','先建立功能的输入、状态与输出；用流程图或表格逐条记录触发条件。','以两组初始状态执行同一条规则，检查分支、容量和重复操作。'],
 '数值策划':['Excel / Sheets / Python','用单独输入区保存可调整参数；写清公式、单位、初始值。','制作至少两组固定条件的计算，检查边界、总量与敏感性。'],
 '战斗与玩法策划':['UE / Unity / Godot','建立可重复的最小测试场，固定角色、目标与起点，再实现当前规则。','逐项调整一个动作或数值，试玩并保存输入、反馈和结果。'],
 '关卡策划':['UE / Draw.io / 白盒','先画空间节点、连接、尺度与事件，再用基础体块表达。','以同一角色控制器走主路和可选路径，记录阻塞、尺度与改动。'],
 '任务策划':['Excel / Draw.io / 引擎事件','为 NPC、目标、触发条件与完成事件建立稳定ID，画状态或对话路径。','运行接取、正常完成、失败恢复与重复领取四类用例。'],
 '剧情/文案策划':['Word / Twine / 表格','确定人物、冲突、信息顺序和玩家可作出的选择；维护文本ID。','通过朗读或分支试玩检查信息是否重复、丢失或与游戏状态冲突。'],
 '技术策划':['UE Blueprint / Unity / Godot / Git','为原型定义输入、类型、组件、事件与可修改参数；在编辑器中建立最小可运行例子。','用正常、空值、错误引用、重置或版本变化的案例检查运行日志。'],
 '角色原画':['Photoshop / Krita / Blender','建立参考、草稿、轮廓与色材层，保留比例和功能设计标注。','缩小、转换灰阶或对照姿态检查辨识度；保留修改前后图。'],
 '场景原画':['Photoshop / Krita / Blender','先确定观察角度、体块、前中后景与主光方向；保留独立草图层。','对照灰阶、远景和角色尺度，说明视觉焦点和移动空间。'],
 '3D角色':['Blender / Maya / ZBrush / Substance','使用模型结构、拓扑、UV或材质中本课对应的工具，先保存可编辑源件。','检查面数、接缝、变形或材质在代表机位下的显示，保留检查数值。'],
 '3D场景/道具':['Blender / Maya / Substance / 引擎','以真实尺度、枢轴、模块接口与本课规格建立资产。','导入引擎检查装配、碰撞、UV、LOD或材质是否符合规格。'],
 '地编':['UE Landscape / Foliage / 关卡编辑','建立地形、资产实例和可通行范围；用分区、坡度、图层或实例密度完成本课。','实走角色通道，检查穿模、路径、接缝和实例预算。'],
 '灯光':['UE Lumen / Unity / Godot','在同一机位建立基础灯光，选定曝光、灯型、阴影和色温中本课变量。','固定其他条件截图对照或测量帧耗，检查可读性与画质。'],
 '绑定':['Blender / Maya','检查骨架命名、轴向和变换，再制作本课的约束、控制器或权重。','在中立和极限姿态进行变形与控制检查，保留源骨架和问题记录。'],
 '动画':['Maya / Blender / 引擎动画编辑器','建立起止姿态、关键帧、曲线、接触点与本课事件。','使用逐帧与循环预览检查速度、重心、脚滑、过渡与导入结果。'],
 '特效':['UE Niagara / Unity VFX / Godot','建立发射器和粒子材质；按需设置速率、寿命、形状、颜色或时序。','在固定镜头和游戏内时序反复触发，检查可读性、重叠与粒子预算。'],
 '游戏UI/UX':['Figma / 引擎 UI','定义用户目标与交互状态，先画低保真流程，再创建组件、布局或可点击原型。','测试正常操作、错误反馈、返回、不同屏幕以及对比度。'],
 '技术美术':['UE / Unity / Godot / Blender','选择本课对应的材质、Shader、工具、导入或渲染功能，先建立最小可复现样例。','分别保存基线与修改版，记录实际画面、数据或性能差异。'],
 '客户端开发':['C++ / C# / Godot / IDE / Git','创建最小可编译模块，定义输入、状态、接口和输出；先实现一个正常用例。','运行单元或场景测试，追加边界、重复输入与异常用例；保存源码和日志。'],
 '服务端开发':['本地模拟 / C++ / C# / Go / SQL','建立本地教学服务状态、请求结构及响应契约，不连接外部生产系统。','通过客户端模拟检查正常请求、断开重连、重复操作及一致性。'],
 '引擎/工具开发':['C++ / Python / 编译调试 / 引擎工具','拆分可复用组件或算法，记录输入、输出、测试规模及版本。','在相同测试数据中比较正确性与耗时，保留失败案例再优化。'],
 'QA测试':['测试表 / 引擎构建 / Profiler','写出运行版本、前置状态、操作步骤、预期和实际结果，明确一条测试目标。','独立执行正常、异常和边界用例，记录复现证据及修复后回归。'],
 '游戏音频':['DAW / Audacity / FMOD 或 Wwise','建立合法源音频和事件命名；设置剪辑、音量、混音或触发参数。','固定音源和听音位置，通过 A/B、事件触发或场景试玩检查效果。'],
 'CG/过场动画':['Blender / Maya / UE Sequencer','建立镜头、表演、时间轨、音效和触发点，标出起止状态。','播放完整序列，检查切镜、连贯性、字幕/声音同步与退出状态。'],
 '游戏数据分析':['Excel / SQL / Python','定义事件ID、统计口径、去重、样本与时间范围；使用合成或合法公开数据。','先手算小样，再执行查询并对照结果；标明缺失值与假设。'],
 '运营/发行':['Excel / 文案 / 原型','建立活动目标、面向用户、规则、素材或渠道假设；以合成数据计划。','核对可达性、预算、风险与发布审核，记录决策不等于真实市场保证。'],
 '项目管理':['Excel / Draw.io / 项目表格','定义工作包、交付物、负责人、依赖及版本，写明完成定义。','检查容量、关键风险与交接证据；以可核验结果而非主观百分比确认完成。']
};
function v202PracticeHtml(x){if(!x)return '';let p=x.p||{},t=x.t,name=t?.name||'',example=v202Examples[name+'|'+x.it.theme],steps=example?.steps;let method=v202RoleMethods[name]||['表格 / 文档 / 合适专业工具','根据本课任务建立一个可编辑小样，保留初始输入与版本。','检查产出对当前需求是否可复核。'];let starter=x.starter?.input||x.previous?.output||'按本课目标准备最小可制作样件';let output=x.it.output,work=p.work||p.feature||x.it.theme;let sequence=steps||[x.s===0?'先明确本课概念与要求，选择课堂示例或自己的小项目。':method[1],work,method[2]];return '<section class="v202-practice-guide"><h3>制作步骤</h3><div class="v202-start"><b>起始材料</b><p>'+esc(starter)+'</p><b>建议工具</b><p>'+esc(x.m.software||p.software||method[0])+'</p></div><ol>'+sequence.filter(Boolean).map((v,i)=>'<li><b>步骤 '+(i+1)+'</b><p>'+esc(v)+'</p></li>').join('')+'</ol><div class="v202-finish"><b>完成后交付：</b>'+esc(output)+'。保存可编辑源件与检查证据。</div></section>'}
const v202OldMount=v40MountLecture;
v40MountLecture=function(main,t,s,mi,li,lab=''){let lesson=v202OldMount(main,t,s,mi,li,lab),x=gcl51LessonInfo(t,s,mi,li);if(!lesson||!x)return lesson;let knowledge=lesson.querySelector('#gcl-pane-0');if(knowledge){let n=knowledge.querySelector('.gcl51-knowledge-note');if(n){let b=n.querySelector('button');n.innerHTML='<b>本课从哪里开始：</b> '+esc(x.starter?.input||x.previous?.output||'根据本课目标准备最小案例。')+' ';if(b){b.textContent='查看实践作业 →';n.append(b);b.onclick=()=>[...lesson.querySelectorAll('[data-gcl-tab]')].find(z=>z.dataset.gclTab==='2')?.click()}}
 let ex=v202Examples[t.name+'|'+x.it.theme];if(ex){let el=document.createElement('section');el.className='v202-worked-example';el.innerHTML='<h4>'+esc(ex.title)+'</h4>'+ex.html;let anchor=[...knowledge.querySelectorAll('h3')].find(z=>z.textContent.trim()==='知识讲解');if(anchor)anchor.after(el);else knowledge.append(el)}
 let article=knowledge.querySelector('.gcl59-critical');if(article&&!article.closest('.v202-analysis-fold')){let d=document.createElement('details'),title=article.querySelector('h4')?.textContent||'批判性游戏分析',game=article.querySelector('.gcl59-meta span')?.textContent||'';d.className='v202-analysis-fold';let sum=document.createElement('summary');sum.textContent='批判性游戏分析 · '+title+' · '+game;d.append(sum);article.before(d);d.append(article)}
}
let tab=[...lesson.querySelectorAll('[data-gcl-tab]')].find(b=>b.dataset.gclTab==='2'),pane=tab?lesson.querySelector('#'+tab.getAttribute('aria-controls')):null;if(pane&&!pane.querySelector('.v202-practice-guide')){let g=document.createElement('div');g.innerHTML=v202PracticeHtml(x);let h=pane.querySelector('h3');if(h)h.after(g.firstElementChild);else pane.prepend(g.firstElementChild)}
lesson.querySelectorAll('.gcl47-context,.gcl47-artifact-panel,.gcl48-portfolio,.gcl-practice-record,.gcl44-recall,.gcl-quiz').forEach(e=>e.remove());return lesson};
const v202CourseInit=v5CourseInit;
v5CourseInit=function(pref=''){if(innerWidth<1000)v39CatalogExpanded=false;else if(!document.querySelector('#v39-catalog-panel'))v39CatalogExpanded=true;v202CourseInit(pref);if(innerWidth<1000)v39SetCatalog(false)};
const v202MobileQuery=matchMedia('(max-width:999px)');v202MobileQuery.addEventListener?.('change',e=>{if(document.querySelector('#app')?.dataset.page==='courses')v39SetCatalog(!e.matches)});
const v202CraInit=v7CraInit;
v7CraInit=function(pref){v202CraInit(pref);const clean=()=>{document.querySelector('#gcl-cra-evidence')?.remove();document.querySelector('#gcl45-cra-progress')?.remove()};clean();document.querySelector('#cra-role')?.addEventListener('change',clean)};
