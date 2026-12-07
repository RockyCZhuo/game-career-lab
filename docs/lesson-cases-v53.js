/* V53 · real game cases, curated by knowledge point. The examples describe observation tasks, not secret implementation. */
const v53RoleRules={
 '系统策划':[[/概率|随机|抽样|保底/,'prob'],[/经济|库存|资源流|产耗|来源|消耗|价格|货币|价值|套利/,'econ'],[/状态|规则|对象|异常|互斥|条件|配置/,'states'],[/成长|成本|边际|属性|等级/,'growth'],[/实验|测试|试玩|验证|回归/,'prototype'],[/数据|指标|漏斗|埋点|留存/,'data'],[/目标|需求|范围|文档|规格/,'gdd'],[/界面|交互路径/,'ui'],[/交付|验收|演示|汇报/,'deliver'],[/./,'loop']],
 '数值策划':[[/概率|随机|抽样|保底|期望|方差|掉落|分布|蒙特卡洛|圆桌/,'prob'],[/命中|暴击|伤害|减伤|攻防|DPS|TTK|攻击间隔|技能频率|结算/,'damage'],[/经济|库存|资源流|消耗|货币|产耗|价格|价值|套利/,'econ'],[/职业|强弱|平衡|预算|克制|胜率/,'balance'],[/数值目标|JD|岗位/,'career'],[/Excel|表格|校验|数据|指标|分析|埋点|查找|引用/,'stat'],[/实验|对照|仿真|统计|敏感/,'exp'],[/复盘|作品|交付|答辩/,'deliver'],[/./,'growth']],
 '战斗与玩法策划':[[/镜头|3C|移动|控制|输入|手感|游戏感|制动|角色移动/,'feel'],[/命中|伤害|减伤|平衡|数值|概率|属性|TTK|DPS/,'damage'],[/敌人|AI|行为树|遭遇|感知|路径|掩体/,'ai'],[/特效|粒子|反馈特效/,'vfx'],[/资源|循环|核心玩法|策略|规则/,'loop'],[/原型|测试|调试|验收/,'prototype'],[/./,'combat']],
 '关卡策划':[[/行为树|AI|敌人|遭遇|巡逻|刷新/,'ai'],[/光照|照明|灯光|色彩|明度|视觉焦点/,'lighting'],[/叙事|环境信息|地标|视线|引导/,'storyspace'],[/机关|机制|动词|跳距|门距|试验场|角色尺度/,'level'],[/流程|拓扑|连接|回环|主路|支路|节点|空间|布局|走图|白盒|地图|平面|阻塞|高低|高度/,'level'],[/版本|交付|验收|作品/,'deliver'],[/测试|检查/,'prototype'],[/./,'level']],
 '任务策划':[[/状态|触发|条件|逻辑|异常|脚本|互斥|重入/,'states'],[/对白|对话|分支|叙事|目标|人物|角色|任务/,'narrative'],[/空间|环境|地标/,'storyspace'],[/本地化|翻译/,'localization'],[/./,'narrative']],
 '剧情/文案策划':[[/配音|音频|语音/,'sound-event'],[/镜头|过场|演出|分镜/,'camera'],[/环境|空间|地标/,'storyspace'],[/本地化|翻译|语言/,'localization'],[/./,'narrative']],
 '技术策划':[[/蓝图|节点|脚本/,'editorblueprint'],[/GAS|Ability System/,'gas'],[/测试|校验|验证|缺陷/,'qa-tool'],[/框架|类|对象|组件|接口/,'component'],[/构建|版本|插件|工具|导入|编辑器/,'engine'],[/./,'systems']],
 '角色原画':[[/灯光|色彩|配色|灰阶|明暗|风格/,'artstyle'],[/交付|文件|标注|规范|三视|拆件|拆分|评审/,'deliver'],[/./,'concept']],
 '场景原画':[[/色彩|配色|灰阶|明暗|光照|风格/,'artstyle'],[/模块|资产|交接|拆分|规范|交付/,'deliver'],[/空间|景别|构图|地标|动线|景深|透视/,'environment'],[/./,'concept']],
 '3D角色':[[/UV|烘焙|法线|贴图|纹理|密度|材质/,'uv'],[/蒙皮|权重|绑定|骨骼|变形|姿态/,'rig'],[/LOD|性能|预算|面数|优化/,'texturetime'],[/导入|命名|交付|合并|规范/,'merge'],[/设定|角色身份|比例|造型|剪影/,'concept'],[/./,'mesh']],
 '3D场景/道具':[[/UV|烘焙|法线|贴图|纹理|材质/,'uv'],[/LOD|性能|预算|面数|优化/,'texturetime'],[/模块|拼接|程序化|地形|布局/,'world'],[/导入|命名|交付|合并|规范/,'merge'],[/./,'mesh']],
 '地编':[[/光照|灯光|雾|天气/,'lighting'],[/预算|性能|LO[Dd]|流送|优化/,'stream'],[/路径|地标|白盒|碰撞|导航|动线/,'level'],[/./,'world']],
 '灯光':[[/性能|帧率|渲染|优化|预算/,'render'],[/主光|辅光|轮廓光|光位|光比|明暗|色温/,'lighting-key'],[/镜头|构图|景深|色彩/,'camera'],[/./,'lighting']],
 '绑定':[[/权重|蒙皮|变形|修型|穿模/,'cloth'],[/导出|交付|命名|规范/,'deliver'],[/./,'rig']],
 '动画':[[/面部|表情|口型|演技|表演/,'face'],[/蒙皮|重定向|骨骼|IK|FK|约束/,'rig'],[/镜头|分镜|演出/,'camera'],[/战斗|攻击|命中|前摇|后摇/,'combat'],[/./,'anim']],
 '特效':[[/材质|Shader|着色|贴图|纹理/,'material'],[/性能|过度绘制|预算|优化|帧率/,'render'],[/./,'vfx']],
 '游戏UI/UX':[[/可用性|无障碍|手柄|焦点|认知|视觉障碍/,'access'],[/A\/B|实验|数据|测试|验证|调研/,'prototype'],[/动效|动画|过渡/,'anim'],[/./,'ui']],
 '技术美术':[[/绑定|骨骼|蒙皮|重定向|变形/,'rig'],[/动画|曲线|控制器/,'anim'],[/纹理|贴图|UV|烘焙/,'uv'],[/材质|着色|Shader|金属|粗糙|PBR/,'material'],[/灯光|光照|曝光|色调/,'lighting'],[/特效|粒子|Niagara/,'vfx'],[/LOD|简化|网格|拓扑/,'mesh'],[/性能|渲染|帧|Draw Call|Profiler|预算|内存/,'perf'],[/工具|管线|导入|自动化|流程|命名/,'merge'],[/./,'systems']],
 '客户端开发':[[/向量|矩阵|物理|碰撞|射线|坐标|旋转|投影/,'physics'],[/联机|同步|RPC|网络|预测|快照|延迟/,'net'],[/性能|帧|内存|资源加载|GC|垃圾回收|优化/,'perf'],[/界面|UI|输入/,'ui'],[/动画|状态机|移动|3C/,'feel'],[/GAS|Ability System/,'gas'],[/测试|调试|缺陷/,'qa-tool'],[/构建|版本|编译|Git|工程|交付/,'engine'],[/./,'component']],
 '服务端开发':[[/数据库|SQL|指标|埋点|日志|查询/,'stat'],[/并发|异步|线程|竞态|锁|队列|RPC/,'onlineflow'],[/预测|回滚|快照|延迟|同步/,'rollback'],[/测试|调试|缺陷|验证/,'qa-tool'],[/部署|构建|发布|工程|版本/,'engine'],[/./,'net']],
 '引擎/工具开发':[[/向量|矩阵|坐标|物理|碰撞|射线|投影|旋转/,'physics'],[/绘制|渲染|GPU|光照|Shader|材质/,'render'],[/多线程|并发|异步|主线程|任务队列/,'onlineflow'],[/资源加载|内存|缓存|垃圾回收/,'stream'],[/性能|Profiler|帧|预算|分析|优化/,'perf'],[/组件|类|生命周期|接口|对象/,'component'],[/测试|调试|缺陷|验证/,'qa-tool'],[/./,'engine']],
 'QA测试':[[/本地化|语言/,'localization'],[/性能|压测|帧|内存/,'perf'],[/自动化|脚本|日志|单元测试|工具/,'qa-tool'],[/./,'qa-recovery']],
 '游戏音频':[[/空间|声场|距离|衰减|混响|定位|3D/,'audio3d'],[/作曲|音乐|节拍|循环|配乐/,'music'],[/音源|录制|剪辑|层叠|变体|交互|事件|打击|通知|触发/,'sound-event'],[/./,'audio']],
 'CG/过场动画':[[/角色面部|表情|口型|表演/,'face'],[/灯光|照明|光比|光位/,'lighting'],[/动画|姿势|动作|骨骼|曲线/,'anim'],[/声音|音频|配音/,'sound-event'],[/./,'camera']],
 '游戏数据分析':[[/实验|A\/B|因果|分流|假设|置信|对照/,'exp'],[/SQL|查询|数据清洗|数据库|聚合|口径|表|字段|指标|分母/,'stat'],[/运营|收入|付费|留存|转化|商业|用户/,'ops'],[/./,'data']],
 '运营/发行':[[/传播|营销|素材|商店|愿望单|渠道|受众|获客|投放|公关/,'marketing'],[/统计|数据|实验|指标|口径/,'data'],[/./,'ops']],
 '项目管理':[[/岗位|作品|汇报|面试|答辩/,'career'],[/排期|估算|依赖|工期|计划|WBS|时长|任务|阻塞|路径|同步|协调/,'scheduler'],[/版本|风险|阶段|范围|里程碑|验收|交付|决策|资源|制作|会议/,'scope'],[/./,'scope']]
};
const v53PublicRules=[[/岗位|JD|职级|求职|职业|作品集/,'career'],[/游戏感|手感|移动|输入|角色控制/,'feel'],[/游戏引擎|Unity|Unreal|Godot|编辑器|工程|版本|Git|资源管理/,'engine'],[/原型|试玩|测试|验证|缺陷|迭代/,'prototype'],[/设计文档|GDD|设计简报|玩法规则|机制|约束/,'gdd'],[/循环|动词|资源流|系统/,'loop'],[/构思|制作|里程碑|垂直切片|范围|依赖|交付|流程/,'scope'],[/数据|指标|留存|转化/,'data'],[/体验|动机|选择|挑战/,'gdd'],[/界面|反馈/,'ui']];
const v53GroupRules={
 '策划':[[/文档|规格|规则|需求|设计简报/,'gdd'],[/数值|概率|战斗|属性/,'balance'],[/循环|系统|经济|机制/,'loop'],[/空间|关卡|动线/,'level'],[/测试|验证|试玩|原型/,'prototype'],[/手感|移动|输入/,'feel'],[/任务|叙事|对白/,'narrative'],[/数据|指标/,'data']],
 '美术':[[/UV|烘焙|纹理|贴图|材质/,'uv'],[/网格|模型|建模|LOD|三角/,'mesh'],[/动画|骨骼|绑定|蒙皮/,'rig'],[/交付|资产|命名|文件|规范|导入/,'merge'],[/光照|灯光|色彩|光影|明暗/,'lighting'],[/空间|场景|构图|透视/,'environment'],[/特效|粒子/,'vfx'],[/概念|造型|原画|剪影|比例/,'concept']],
 '程序':[[/物理|向量|坐标|碰撞/,'physics'],[/服务端|网络|同步|联机/,'net'],[/类|对象|组件|生命周期|接口/,'component'],[/性能|渲染|内存|优化/,'perf'],[/测试|调试/,'qa-tool'],[/工程|构建|版本|Git|编译/,'engine']],
 '制作':[[/数据|指标|市场|运营/,'data'],[/计划|依赖|估时|进度/,'scheduler'],[/制作|流程|范围|项目|里程碑|风险/,'scope']]
};
const v53First=(rules,title)=>rules?.find(([r])=>r.test(title))?.[1]||'';
function v53Primary(it,m,t,stage,p){
 const theme=it.theme+' '+it.output,role=t?.name||'',group=t?.group||'';
 if(/公共基础/.test(stage)){let a=v53First(v53PublicRules,theme);if(a)return a}
 if(/专业基础/.test(stage)){let k=Object.keys(v53GroupRules).find(k=>group.includes(k));let a=v53First(v53GroupRules[k],theme);if(a)return a}
 if(t&&v53RoleRules[role]&&!/公共基础/.test(stage)){let rules=v53RoleRules[role],a=v53First(rules.slice(0,-1),theme)||v53First(rules.slice(0,-1),m.name)||v53First(rules,theme);if(a)return a}
 let concept=gclTopic(it,m,t,stage,p).support||v40TopicFor(it,m,t,stage,p);
 return v53TopicPacks[concept?.title]||'prototype';
}
const v53TermPriority=['gas','editorblueprint','godot','unity','ue','lighting-key','stat','statsformula','scheduler','sound-event','mobcamera','texturetime','onlineflow','qa-recovery','render','reward','difficulty','merge','cloth','storyspace','data','exp','narrative','physics','prob','damage','balance','growth','econ','component','engine','perf','stream','localization','camera','rig','anim','mesh','uv','material','audio','ui','level','scope','states','loop'];
const v53ExactPreferred={'游戏机制':'gdd','玩法':'gdd','规则':'states','资源':'loop','状态':'states','结构化数据文本':'component','提交':'engine','变换':'physics','导航':'level','技能预警':'access','无障碍设计':'access','暴击':'damage','概率':'prob','期望值':'prob','游戏经济':'econ','命中停顿':'combat','游戏平衡':'balance','法线贴图':'uv','材质':'material','光照':'lighting','蒙皮':'rig','主光、辅光、轮廓光':'lighting-key','数据埋点':'data','事件埋点':'data','输入校验':'ui','调试器':'qa-tool','攻击时序':'combat','视觉层级':'vfx','透视':'concept','三视图':'concept','主线程':'onlineflow','相机跟随':'mobcamera','骨骼网格':'rig','C#语言':'unity','C++语言':'cpp','Niagara特效系统':'vfx','Niagara 粒子系统':'vfx','Gameplay Ability System':'gas','相对幅度与分贝':'audio','骨骼蒙皮':'rig'};
/* Homonyms must follow the lesson's practical meaning, not the dictionary's first match. */
const v53ContextOptions={
 '资源':['econ','growth','balance','loop','deliver','merge','engine','world','stream','texturetime','audio','sound-event','scope','scheduler'],
 '状态':['states','anim','ui','component','systems','net','rollback','narrative','qa-recovery','editorblueprint','gas'],
 '反馈':['combat','feel','mobcamera','gdd','loop','ui','vfx','audio','sound-event','access','prototype'],
 '路径':['level','storyspace','scheduler','ui','world','ai','narrative'],
 '拓扑':['level','world','mesh'],'节点':['level','narrative','states','editorblueprint','systems','scheduler','loop'],
 '规则':['states','gdd','loop','combat','narrative','systems','level','econ','prob'],
 '约束':['scope','scheduler','gdd','level','mesh','rig','physics','econ','combat'],
 '事件':['states','narrative','sound-event','anim','systems','component','net','data','stat'],
 '任务':['narrative','level','states','scheduler','scope','gdd','qa-recovery'],
 '依赖':['scheduler','scope','engine','component','merge','deliver'],
 '场景':['environment','world','level','lighting','engine','component','camera','mesh'],
 '匹配':['career','net','rollback','balance','ui'],'分支':['narrative','states','level','storyspace','engine'],
 '优先级':['states','scope','scheduler','audio','ui','vfx','net'],'切换':['camera','anim','ui','states','net','rig'],
 '重置':['states','qa-recovery','net','prototype','component'],'延迟':['net','rollback','feel','mobcamera','loop','audio','combat'],
 '节奏':['feel','combat','level','difficulty','narrative','music','anim','camera','ops'],
 '曝光':['lighting','lighting-key','exp','ops','marketing'],'基线':['prototype','perf','exp','qa-recovery','render'],
 '构建':['engine','component','world','mesh','deliver'],'交付':['deliver','merge','career','scope','scheduler','engine'],
 '触发事件':['states','sound-event','anim','systems','component','vfx','narrative'],
 '配置数据':['states','systems','component','data','balance','econ'],'主视觉':['artstyle','environment','marketing','concept'],
 '信息层级':['ui','access','environment','vfx','localization'],'光影对比':['lighting','lighting-key','environment','artstyle'],
 '粒子系统':['vfx','render'],'对象引用':['component','unity','systems']
};
const v53TermFocus={
 '资源':'区分游戏内可消耗资源与制作资源；记录来源、归属、使用或回收方式。',
 '状态':'选择一个实体，列出初始状态、触发事件、新状态和不允许的转换。',
 '材质':'固定观察光照或镜头；比较表面颜色、反光、粗糙程度与纹理细节，不能只看主色。',
 '反馈':'找出输入和游戏反馈之间的时间关系，比较视觉、听觉与规则反馈是否一致。',
 '规则':'用“如果……那么……”记录两条正常规则和一条例外，尝试边界输入。',
 '依赖':'画出前置事项和被阻塞的事项；区分顺序关系和资源依赖。',
 '约束':'列出哪些操作不允许、为什么，以及不满足条件时的反馈。',
 '场景':'选择一个相同视角或功能区域，记录其空间、对象和玩家可交互内容。',
 '事件':'记录触发事件的条件、接收方、结果及重复触发会怎样。',
 '任务':'写明玩家目标、前置条件、进度判定和完成反馈。',
 '风险':'以案例中一个制作或体验问题为起点，列出后果、发生条件及控制办法。',
 '路径':'将开始、可选节点、障碍和结束点画成节点连线，说明每一条边的含义。',
 '交付':'把能观察到的成果拆为文件、接收者和检查标准；不要把内部源件猜测成事实。',
 '节奏':'沿时间轴标出准备、高潮、缓冲与结束，也记录停顿和变化。',
 '迭代':'比较两个可见版本或讲座中的修改理由，明确原问题、改动与复测。',
 '作品集':'选实际工作问题，整理过程证据、结果、限制和自己负责的部分。',
 '光照':'同一对象比较受光面、阴影、环境反光与轮廓，不靠猜测灯光参数。',
 '变更':'写清旧状态、新状态、修改理由及受影响的验证范围。',
 '原型':'先确定最小可验证问题，再记录可观察的输入、输出及失败条件。',
 '玩法':'先从玩家可重复执行的行动入手，再写挑战、反馈和目标。',
 '优先级':'比较多个同时发生的事件或任务，说明哪项优先以及冲突如何处理。',
 '组件':'将对象拆成输入、状态、行为和输出，明确哪一部分拥有数据。',
 '接口':'画调用方、输入规格、输出以及异常处理，区分约定与具体实现。',
 '骨架':'在动作前后找出关节层级和父子关系，区分骨架本身与动画曲线。',
 '骨骼层级':'检查父骨骼变化是否传到相应子节点，并记录局部/世界变换区别。',
 '蒙皮':'观察肘、肩、膝等关节弯曲时网格随骨骼变形；使用自己的资产验证权重。',
 '绑定':'分开检查控制器、骨骼、蒙皮与导出，使用极限姿势核对。',
 '着色器':'关注渲染输入、处理阶段与可见输出，不把最终画面当作源码证据。',
 '纹素密度':'在固定世界尺度上观察纹理细节一致性；用自己的UV与分辨率计算。',
 '法线贴图':'改变观察光线确认表面凹凸表现，区分实际几何和法线信息。',
 'LOD层级':'比较远近景轮廓和细节变化，课堂记录切换条件与性能。',
 '拓扑':'如果是关卡图，重点是节点连通关系；如果是模型，重点是顶点、边与面如何连接。',
 '回滚':'区分游戏网络的状态回滚和工程版本回滚；记录旧状态、修正及新状态。',
 '状态机':'画一个起始状态、转换条件、目标状态，至少测一次非法转换。',
 '核心循环':'从行动、奖励或状态变化、下次可执行行动三个环节追踪一轮。',
 '游戏平衡':'固定版本、玩家群或测试条件，分别查看效果收益及机会成本。',
 '期望值':'从自己的重复试验或课堂假设概率求平均收益，不冒充官方数据。',
 '分母':'先确定进入样本的条件，确保成功事件对应同一批玩家或对局。',
 '留存率':'给出新增队列、起始日期与回访窗口，不能用活跃总数代替。',
 'A/B测试':'写实验假设、唯一变化、主指标和保护指标，区分观察差异与因果。',
 '输入响应':'从按键开始逐帧记录可见动作或反馈出现的时点。',
 '命中停顿':'在游戏录屏中找反馈前后的连续画面，区分停顿、慢动作和镜头震动。',
 '前摇':'标出启动动作到生效前的时间，并观察能否控制角色。',
 '后摇':'标出生效结束至恢复控制的时间，检验下一动作何时可执行。',
 '取消窗口':'逐帧观察第一段动作何时允许接续或中止；用可重复按键验证。',
 '关卡布局':'将真实关卡划成入口、教学空间、中段、分支、目标及返回路径。',
 '空间可读性':'标出镜头中提示方向、目标和风险的元素，判断可见先后。',
 '环境叙事':'找出没有直接对白却传递地点、历史或角色信息的道具或空间线索。',
 '视觉层级':'比较同屏元素的大小、明暗、颜色、距离与运动，记录注意先后。',
 '镜头连续性':'逐镜观察人物视线、方向和动作是否衔接。',
 '构图':'画出轮廓、焦点与视线引导，不以截图细节数量评价。',
 '剪影':'把角色转为纯色轮廓，检查是否仍可辨认身份、姿态和功能。',
 '声音分层':'分别听反馈声、环境声和音乐，记录相互遮盖与优先级。',
 '音画同步':'记录一个可见事件与声音开始的时间，比较提前、滞后或漏播。',
 '权威服务端':'区分客户端显示和服务端确认的概念状态，用本地教学样例验证。',
 '缺陷复现':'记录版本、场景、前置状态、操作路径、预期和实际结果。',
 '测试用例':'从一条规则写正常、边界、异常三种情况，并区分预期和实测。',
 '核心交付':'依据岗位职责明确项目核心产物、验收和证据，而不是复制案例作品。',
 '范围蔓延':'识别新增工作是否改变核心体验、依赖、工期或交付标准，列出本轮不做事项。'
};
function v53ResolveTerm(zh,primary){
 let candidates=v53TermPacks[zh]||[];
 if(v53ContextOptions[zh]?.includes(primary))return primary;
 if(v53ExactPreferred[zh]&&candidates.includes(v53ExactPreferred[zh]))return v53ExactPreferred[zh];
 if(candidates.includes(primary))return primary;
 return v53TermPriority.find(x=>candidates.includes(x))||candidates[0]||null;
}
function v53VisibleTerms(it,m,t,stage,p){
 const text=[it.theme,it.output,p.v14?.concept,p.v18?.principle].join(' '),terms=[...v11TermsFor(it,m,t,stage,p),...v30TitleMatches(text,t?.name).map(x=>x.term)];
 return [...new Map(terms.filter(Boolean).map(x=>[x.zh,x])).values()].filter(x=>text.includes(x.zh)||(x.en&&x.en.length>2&&text.toLowerCase().includes(x.en.toLowerCase()))).slice(0,6)
}
function v53Image(c){
 const vid=c.videoId?'https://i.ytimg.com/vi/'+c.videoId+'/mqdefault.jpg':'',im=c.image;
 if(!im&&!vid)return '';
 const src=im?.url||vid,url=im?.source||c.url,label=im?'Steam 商店截图 · '+im.title:'GDC 官方视频封面（非游戏截图）';
 return '<figure class="v53-case-figure"><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer"><img src="'+esc(src)+'" alt="'+esc(c.game+' · '+label)+'" width="320" height="180" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.hidden=true;this.closest(\'figure\').classList.add(\'v53-image-error\')"></a><figcaption>'+esc(label)+' · <a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">图片来源 ↗</a></figcaption></figure>';
}
function v53CaseCards(id){
 const rows=v53CasePacks[id]||[];
 return '<div class="v53-case-grid" data-v53-pack="'+esc(id||'')+'">'+rows.map(c=>'<article class="v53-case"><div class="v53-case-top"><small class="v53-source-chip">'+esc(c.source)+'</small><h5>'+esc(c.game)+'</h5></div>'+v53Image(c)+'<p>'+esc(c.lesson)+'</p><a class="v53-case-link" href="'+esc(c.url)+'" target="_blank" rel="noopener noreferrer">'+(c.videoId?'▶ '+esc(c.title):'↗ '+esc(c.title))+'</a>'+(c.duration?'<small class="v53-case-duration">视频 '+esc(c.duration)+'</small>':'')+'</article>').join('')+'</div>';
}
function v53MainBlock(id,theme){
 return '<section class="v53-main-cases" aria-label="本课真实案例" data-v53-main="'+esc(id)+'"><div class="v53-case-heading"><h4>真实游戏案例 · '+esc(theme)+'</h4><small>优先开发者讲解</small></div>'+v53CaseCards(id)+'<p class="v53-case-note">案例中的观察与练习为教学解读。视频封面与商店截图仅供辨识来源，不能证明内部参数或代码。</p></section>';
}
function v53TermBlock(x,id,primary){
 let c=v53CasePacks[id]||[];let names=c.map(a=>a.game).join(' · ');
 return '<div class="v53-term-cases" data-v53-term="'+esc(x.zh)+'" data-v53-term-pack="'+esc(id||'')+'"><details class="v53-term-detail"><summary>真实案例：'+esc(names)+'</summary>'+(v53TermFocus[x.zh]?'<p class="v53-focus">'+esc(v53TermFocus[x.zh])+'</p>':'')+v53CaseCards(id)+(id===primary?'<small class="v53-case-note">与本课主案例共用来源，可从这个概念的角度再次分析。</small>':'')+'</details></div>';
}
gclConcepts=function(it,m,t,stage,p){
 const primary=v53Primary(it,m,t,stage,p),matched=v53VisibleTerms(it,m,t,stage,p);
 return v53MainBlock(primary,it.theme)+(matched.length?'<h3>重点概念</h3>'+matched.map((x,i)=>'<details class="gcl-term" '+(i===0?'open':'')+'><summary>'+esc(x.zh)+' <small>'+esc(x.en||'')+'</small></summary>'+gclParas(x.definition)+'<p><b>示例：</b>'+esc(x.example||'')+'</p>'+v53TermBlock(x,v53ResolveTerm(x.zh,primary),primary)+'</details>').join(''):'');
};
const v53OldFormulaHtml=v40FormulaHtml;
v40FormulaHtml=function(it,m,t,stage){
 return v53OldFormulaHtml(it,m,t,stage).replace(/<article class="v40-formula" data-v40-formula="(\d+)">[\s\S]*?<\/article>/g,(h,i)=>{let f=v40Formulas[+i],id=v53ResolveTerm(f.name,'');return h.replace(/<\/article>$/,'<details class="v53-formula-cases"><summary>公式的真实游戏应用场景</summary>'+v53CaseCards(id)+'<p class="v53-case-note">公式为课堂可复算模型；案例不代表游戏采用完全相同的参数或结算公式。</p></details></article>')});
};
const v53ProjectOld=gcl45TaskHtml;
gcl45TaskHtml=function(t,m,mi,li){const it=m.items[li],p=v8Plan(it,m,t,'就业实战');return v53ProjectOld(t,m,mi,li).replace('<summary>教学依据与方法</summary>','<summary>教学依据、真实案例与方法</summary>'+gclConcepts(it,m,t,'就业实战',p))};
