/* V25 original classroom cases, with research and explicit experiment variables. */
const gfResearch=[
 {id:'swink',kind:'书籍 · 原理',title:'Steve Swink — Game Feel: A Game Designer’s Guide to Virtual Sensation',url:'https://www.routledge.com/Game-Feel/Swink/p/book/9780123743282',year:'2009',use:'实时操控、虚拟空间和表现修饰共同构成可感知的控制体验；本课先控制运动，再比较反馈。'},
 {id:'survey',kind:'同行评议 · 框架',title:'Martin Pichlmair & Mads Johansen — Designing Game Feel: A Survey',url:'https://doi.org/10.1109/TG.2021.3072241',year:'2021 / 2022',use:'将设计实践归纳为物理调校、反馈强化和意图支持三类。课堂将三类变量分开，而不是把“好手感”等同于特效叠满。'},
 {id:'celeste',kind:'开发者文章 · Celeste',title:'Maddy Thorson — Celeste & Forgiveness',url:'https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html',year:'2020',use:'开发者解释离开台阶后的跳跃容错、落地前输入缓存、跃升顶点调节等手法；借鉴概念，原创地图与独立实现。'},
 {id:'gmtk',kind:'GMTK · 案例拆解',title:'Why Does Celeste Feel So Good to Play?',url:'https://www.youtube.com/watch?v=yorTG9at90g',year:'2019',use:'观察玩家按键、位移、落地、容错条件之间的关系；与开发者文章互证，记录可测的输入窗口。'},
 {id:'nijman',kind:'开发者演讲 · Vlambeer',title:'Jan Willem Nijman — The Art of Screenshake',url:'https://www.youtube.com/watch?v=AJdEqssNZ-U',year:'2013',use:'观看在逐步添加视觉、物理反馈与镜头处理后，动作体验如何变化；课堂逐个打开开关、保持关卡相同。'},
 {id:'impact',kind:'研究论文 · 动作游戏',title:'What Features Influence Impact Feel? A Study of Impact Feedback in Action Games',url:'https://arxiv.org/abs/2208.06155',year:'2022',use:'论文归纳19项影响打击反馈的特征，在其样本分析中指出命中停顿、声音协调与镜头控制可能重要；相关性不是普适因果。'},
 {id:'gow',kind:'GDC · God of War',title:'Mihir Sheth — Evolving Combat in God of War for a New Perspective',url:'https://media.gdcvault.com/gdc2019/presentations/Sheth_Mihir_EvolvingCombat.pdf',year:'2019',use:'开发者讨论响应性、连段、夸张受击反应、空间推进和易用操控；观察攻击承诺、站位与受击的耦合。'},
 {id:'daniels',kind:'战斗设计师文章 · Street Fighter / God of War',title:'Derek Daniels — The Importance of Hit Pause',url:'https://lowfierce.blogspot.com/2007/03/why-some-games-feel-better-than-others.html',year:'2007',use:'以空挥、普通命中和反击时的停顿及配套反馈为例，比对相同动作命中与未命中的差异；区分暂停与慢速。'}
];
const gfMoveFields=[
 ['response','即时输入响应','Immediate response','意图支持','关闭时人为增加120ms输入延迟；开启时下一模拟步响应。这不是测量设备端到端延迟。'],
 ['accel','加速度过渡','Acceleration','物理调校','开启则逐渐达到最大速度；关闭则立即改变水平速度。观察转身和短步。'],
 ['brake','释放制动','Deceleration','物理调校','开启快速减速；关闭则缓慢滑行。观察停止距离与落点。'],
 ['varJump','可变跳跃高度','Variable jump','物理调校','开启时提前松键能够截短上升；长按跳得更高。'],
 ['coyote','离地容错','Coyote time','意图支持','离开实地边缘后保留约100ms有效跳跃窗口；关闭时必须处于地面。'],
 ['buffer','跳跃输入缓存','Jump buffer','意图支持','提前约130ms按跳，落地时消耗缓存；关闭时空中跳跃指令直接失效。'],
 ['squash','形变与动作','Squash & stretch','反馈强化','起跳拉伸、落地压缩、移动倾斜，只改变绘制尺寸和姿势。'],
 ['trail','轨迹与尘粒','Motion trail & dust','反馈强化','移动拖影、落地尘粒和收集粒子；不修改碰撞体。'],
 ['camera','镜头平滑跟随','Camera smoothing','反馈强化','开启指数平滑跟随，关闭直接跟随；空间和平台不变。'],
 ['audio','交互音效','Sound feedback','反馈强化','起跳、落地、收集使用原创低音量合成音；关闭则静音。']
];
const gfImpactFields=[
 ['anticipation','蓄势与动作姿态','Anticipation / pose','动作表达','轻/重攻击的逻辑前摇固定；开启时绘制蓄势、挥击、后摇和武器回收的不同姿态。'],
 ['trail','挥砍轨迹','Attack trail','视觉表达','攻击有效窗口绘制方向性弧形剑光，空挥也出现；与命中火花独立。'],
 ['stop','命中停顿','Hit stop','时间操控','有效命中才冻结动作与世界逻辑；视觉反馈和输入缓存继续计时。重击停顿为轻击的约两倍。'],
 ['react','受击姿势','Hit reaction','动作反馈','目标发生短时倾斜/挤压和回弹，独立于碰撞、位移和颜色。'],
 ['knock','击退位移','Knockback','物理调校','真实改变目标位置与下一次站位；轻/重攻击不同冲量。关闭后坐标保持，不改变伤害。'],
 ['flash','局部命中高亮','Hit flash','视觉表达','命中目标短暂变亮一次，非全屏闪屏；便于辨认接触点。'],
 ['sparks','命中火花与冲击波','Hit VFX','视觉表达','接触点沿击打方向生成粒子与扩散环，空挥不生成。'],
 ['shake','镜头震动','Camera shake','镜头反馈','在命中瞬间以短暂衰减的偏移表达冲击；可独立调节幅度。'],
 ['kick','方向性镜头冲量','Camera kick','镜头反馈','镜头沿攻击方向短暂推移再归位，区别于周期震动。'],
 ['zoom','重击镜头推进','Camera punch-in','镜头反馈','重击命中时短暂拉近再平滑归位；轻击无此反馈。'],
 ['sound','攻击与命中声音','Attack / impact SFX','听觉反馈','空挥只有挥动声；命中额外播放接触声，重击响度和频谱不同。'],
 ['numbers','伤害数字','Damage numbers','信息反馈','短暂浮动显示该次真实扣除的数值，HP条始终保留。'],
 ['death','击破回馈','Defeat feedback','结果反馈','目标归零后出现原创机械碎片和完成环；无伤害数值修改。']
];
const gfPresets={
 move:[
  {id:'base',name:'A · 朴素原型',on:[]},
  {id:'balanced',name:'B · 灵敏＋清晰',on:gfMoveFields.map(x=>x[0])},
  {id:'physical',name:'C · 只调运动',on:['response','accel','brake','varJump']},
  {id:'support',name:'D · 只加容错',on:['response','coyote','buffer']}
 ],
 impact:[
  {id:'base',name:'A · 纯判定',on:[],stopMs:42,shakePx:5},
  {id:'balanced',name:'B · 清晰快攻',on:['anticipation','trail','stop','react','flash','sparks','sound','numbers','death'],stopMs:42,shakePx:4},
  {id:'heavy',name:'C · 强调重击',on:gfImpactFields.map(x=>x[0]),stopMs:67,shakePx:6},
  {id:'quiet',name:'D · 低动态',on:['anticipation','trail','react','sparks','numbers','death'],stopMs:42,shakePx:5}
 ]
};
const gfLessonMeta={
 move:{title:'信标穿梭 · 游戏感实验场',en:'MOTION LAB',badge:'公共基础 · 设计基础',ref:'#classroom/08',intro:'在同一张原创港区跑酷地图中操控维修机器人，跨越缺口、收集5枚能源芯片并抵达信标。逐个切换运动参数、输入容错和表现反馈，体验手感怎样改变。',goal:'收集5枚芯片，并在出口安全停下；记录两轮的完成时间、落坑、跳跃失败与容错命中。',tags:['物理调校','意图支持','反馈强化'],sourceIds:['swink','survey','celeste','gmtk','nijman'],suggestions:['先使用A原型完成或尝试一次，不改变地图；保存A。','只开启即时响应和制动，观察起停、方向反转及停止距离。','在边缘稍晚按跳、落地稍早按跳，分别测试两个容错开关。','开启动作与尘粒、镜头、声音；保持运动参数不变，记录感觉与实际成功率的差异。'],deliverable:'一页游戏感实验报告：假设、A/B设置、同一地图的实测记录、主观感受、一个不适合该玩法的细节和改进方案。'},
 impact:{title:'冲击工坊 · 实时打击感实验场',en:'IMPACT LAB',badge:'战斗策划 · 打击反馈',ref:'#labs/lab-038/1',intro:'使用原创维修机器人与装甲训练靶交战：移动、轻击、重击、闪避，体验空挥、命中、击破；一键切换或单独关闭每种反馈，并比较相同招式的体感差别。',goal:'固定靶模式用同一轻/重攻击各命中数次并记录A/B；再进入实战模式，利用走位和闪避躲开敌人预警攻击、击破训练靶。',tags:['动作时序','多通道反馈','打击力与可读性'],sourceIds:['impact','nijman','gow','daniels','survey'],suggestions:['A纯判定：先看HP和攻击范围，空挥及命中各试一次。保存A。','只开启命中停顿，再单独打开声音；比较实际接触点、命中时刻和手感。','依次尝试受击、击退、局部高亮、挥砍轨迹、火花、镜头；记录哪项影响下一击站位。','使用轻快、重击与低动态预设比较。保持伤害与招式基础时序不变；说明停顿、击退的玩法影响，而非只评“爽”。'],deliverable:'一份战斗反馈规格表：前摇/生效/后摇、真实命中事件、轻重强度、开关矩阵、空挥与命中测试、A/B实际记录、舒适性及回滚建议。'}
};
