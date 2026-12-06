/* V35 original game-feel classroom arena. All maps, art, and numeric inputs are original teaching models. */
const mv35W=960,mv35H=540,mv35DT=1/60;
const mv35Groups=['输入与意图支持','地面与空中移动','跳跃轨迹与重力','碰撞、墙面与平台','冲刺与额外能力','镜头信息','表现反馈'];
const mv35Fields=[];
function mv35Field(g,k,title,en,type,def,a,b,step,unit,help,ref){mv35Fields.push({group:mv35Groups[g],k,title,en,type,def,min:a,max:b,step,unit,help,ref})}
const mv35R=(g,k,t,en,v,lo,hi,st,u,h,r)=>mv35Field(g,k,t,en,'range',v,lo,hi,st,u,h,r);
const mv35T=(g,k,t,en,v,h,r)=>mv35Field(g,k,t,en,'toggle',v,null,null,null,'',h,r);
const mv35S=(g,k,t,en,v,options,h,r)=>mv35Field(g,k,t,en,'select',v,options,null,null,'',h,r);
mv35T(0,'delay','模拟输入延迟','Input latency',false,'开启后按键及释放均经过同一有序队列。','Swink / 游戏感');
mv35R(0,'delayMs','输入延迟','Latency',80,0,250,5,'ms','实验内部人为延迟，非设备端到端实测。','Swink / 游戏感');
mv35T(0,'coyote','离地容错','Coyote time',true,'仅在从边缘走落后、未使用该次跳跃时保留跳跃资格。','Celeste / Forgiveness');
mv35R(0,'coyoteMs','离地容错窗','Coyote window',100,0,250,5,'ms','比较稍晚跳的成功与误触；不延长真实碰撞面。','Celeste / Forgiveness');
mv35T(0,'buffer','跳跃输入缓存','Jump buffer',true,'空中提前按跳，满足后续落地等条件时执行。','Celeste / Forgiveness');
mv35R(0,'bufferMs','输入缓存窗','Buffer window',130,0,300,5,'ms','超时会在日志记录过期；0代表不缓存。','GMTK / Behind the Code');
mv35T(0,'bufferHold','缓存要求维持按键','Hold-to-buffer',false,'开启后，落地前提前释放则取消缓存；关闭则记忆短按。','Celeste / Forgiveness');
mv35R(1,'speed','最高移动速度','Max speed',300,100,500,10,'px/s','改变最大水平速度；不会影响重力和碰撞尺寸。','GMTK / Behind the Code');
mv35T(1,'accelOn','加速度过渡','Acceleration',true,'关闭后方向输入立即达到目标速度。','GMTK / Behind the Code');
mv35R(1,'accel','地面加速','Ground acceleration',2000,200,4800,100,'px/s²','低值起步较慢，高值响应更快速。','GMTK / Behind the Code');
mv35T(1,'brakeOn','释放制动','Deceleration',true,'关闭后采用低固定制动（300px/s²），作为惯性对照。','大野 §1.2 / 1.15');
mv35R(1,'brake','地面制动','Ground deceleration',2800,200,6000,100,'px/s²','松开移动键，速度逐渐衰减到0。','GMTK / Behind the Code');
mv35R(1,'turn','地面反向加速','Turn acceleration',3600,200,6500,100,'px/s²','改变移动方向时独立加速，观察反转距离。','大野 §1.15');
mv35R(1,'airAccel','空中操控加速','Air acceleration',1250,0,4000,50,'px/s²','低值更难在半空调整落点。','GMTK / Behind the Code');
mv35R(1,'airBrake','空中制动','Air deceleration',450,0,3500,50,'px/s²','空中松键后的减速。','GMTK / Behind the Code');
mv35R(1,'airTurn','空中反向加速','Air turn',1650,0,4500,50,'px/s²','空中反向移动时与普通空中加速分离。','GMTK / Behind the Code');
mv35T(1,'sprint','冲跑模式','Sprint',true,'按住Shift或触控冲跑按钮，可增加水平目标速度。','大野 §1.4');
mv35R(1,'sprintMult','冲跑速度倍率','Sprint speed',1.3,1,1.8,.05,'×','冲跑开启并按住时生效，不改变普通移动速度。','大野 §1.4');
mv35S(2,'jumpModel','跳跃参数模式','Jump model','target',[['target','由高度/到顶时间反推'],['raw','直接设置重力/初速']],'选择使用哪一组基础物理参数。','GMTK / Behind the Code');
mv35R(2,'jumpHeight','目标高度','Jump height',128,50,240,2,'px','基础恒定重力理论高度；容错/顶点/早松会改变实际高度。','GMTK / Behind the Code');
mv35R(2,'apexTime','目标到顶时间','Time to apex',380,200,700,10,'ms','基础恒定重力理论时间，与实际下落时间可分开。','GMTK / Behind the Code');
mv35R(2,'rawGravity','直接重力','Gravity',1780,600,3600,20,'px/s²','仅直接参数模式使用。','GMTK / Behind the Code');
mv35R(2,'rawVelocity','直接跳跃初速','Jump velocity',675,280,900,10,'px/s','仅直接参数模式使用（向上为负速度）。','GMTK / Behind the Code');
mv35T(2,'variable','可变跳高','Variable jump',true,'提前松键将上升速度乘截短倍率；只对正在上升的跳跃应用一次。','GMTK / Behind the Code');
mv35R(2,'cutFactor','松键保留上升速度','Jump cut factor',.42,.16,1,.02,'×','越低越容易小跳；长按时不截短。','GMTK / Behind the Code');
mv35T(2,'apexAssist','顶点缓降','Apex gravity',true,'仍按住跳跃、且纵向速度进入顶点窗才降低重力。','Celeste / Forgiveness');
mv35R(2,'apexGravity','顶点重力倍率','Apex gravity factor',.55,.25,1,.05,'×','只对顶点速度窗生效，不改上升初速。','Celeste / Forgiveness');
mv35R(2,'apexBand','顶点速度窗','Apex speed band',90,20,200,5,'px/s','|vy| 小于此值时可触发顶点缓降。','Celeste / Forgiveness');
mv35R(2,'fallGravity','下落重力倍率','Fall gravity',1.45,.65,3,.05,'×','下降快慢独立于上升；顶点缓降优先。','GMTK / Behind the Code');
mv35R(2,'maxFall','最大下落速度','Fall speed cap',950,350,1400,25,'px/s','防止高速坠落；连续检测避免穿透平台。','大野 §4.1 / 4.2');
mv35T(2,'fastFall','快速下落','Fast fall',true,'空中按住S/↓加快自然下降；上升时不会截断跳跃。','Swink / 游戏感');
mv35R(2,'fastMul','快速下落倍率','Fast-fall gravity',2,1,4,.1,'×','快速下落开启、且正在下降时乘以该倍率。','Swink / 游戏感');
mv35R(3,'width','角色碰撞宽','Collider width',28,16,50,1,'px','实际AABB宽度与原画轮廓分离。','大野 §4.1');
mv35R(3,'height','角色碰撞高','Collider height',36,24,56,1,'px','实际AABB高度；极端参数改变通行条件。','大野 §4.1');
mv35T(3,'corner','头顶拐角修正','Jump corner correction',true,'轻微擦碰天花板边，若侧移少量即可避让则修正；不穿越实体。','Celeste / Forgiveness');
mv35R(3,'cornerPx','最大修正距离','Corner tolerance',8,0,24,1,'px','仅在上升碰撞天花板时检查；0关闭修正距离。','Celeste / Forgiveness');
mv35T(3,'snap','台阶贴地','Ground snap',true,'上一帧在地面且正下方台阶近，可保持贴地；不吸附悬空远平台。','大野 §1.4 / 4.3');
mv35R(3,'snapPx','最大贴地距离','Ground snap distance',6,0,14,1,'px','用于微小落差，较大落差仍自然坠落。','大野 §4.3');
mv35T(3,'drop','下穿单向平台','Drop-through',true,'站在单向平台时按S/↓暂时忽略其顶面；实体地板不能穿过。','大野 §4.3');
mv35R(3,'dropMs','下穿时长','Drop duration',180,80,400,10,'ms','按时长忽略单向平台，仍保留实体地板。','大野 §4.3');
mv35T(3,'carry','移动平台携带','Platform carry',true,'站在移动平台上时与平台平移；关闭后不会随其水平运动。','Celeste / Forgiveness');
mv35T(3,'inherit','跳跃继承平台动量','Lift momentum',true,'离开移动平台后的短窗内将平台速度叠加到跳跃。','Celeste / Forgiveness');
mv35R(3,'inheritAmount','平台速度继承倍率','Momentum multiplier',.8,0,1.4,.05,'×','继承水平及竖向速度；运动参数仍决定后续操控。','Celeste / Forgiveness');
mv35R(3,'inheritMs','动量保留窗','Momentum memory',90,0,250,5,'ms','离开平台或平台短时停止后的保留窗口。','Celeste / Forgiveness');
mv35T(3,'wallSlide','墙面滑落','Wall slide',true,'空中靠近墙、朝墙输入并下降时限制坠落速度。','Celeste / Forgiveness');
mv35R(3,'wallSlideSpeed','墙滑最大下降速度','Wall slide speed',150,40,550,10,'px/s','只有实际靠墙且朝墙输入才生效。','Celeste / Forgiveness');
mv35T(3,'wallJump','蹬墙跳','Wall jump',true,'靠墙且未在地面时可跳向远离墙的方向。','Celeste / Forgiveness');
mv35R(3,'wallGrace','蹬墙检测距离','Wall tolerance',5,0,22,1,'px','碰撞体与墙表面允许的最大距离。','Celeste / Forgiveness');
mv35R(3,'wallX','蹬墙水平初速','Wall push',310,140,560,10,'px/s','向反方向推出，不改变墙体碰撞。','Celeste / Forgiveness');
mv35R(3,'wallY','蹬墙上升初速','Wall jump speed',625,300,900,10,'px/s','实际向上初速。','Celeste / Forgiveness');
mv35R(3,'wallLock','蹬墙后控制锁','Wall control lock',120,0,300,10,'ms','短时间避免持续朝墙输入抵消推出动作。','Celeste / Forgiveness');
mv35T(4,'doubleJump','额外空中跳','Air jump',false,'普通/容错跳后允许一次额外空中跳，落地补充。','Swink / 游戏感');
mv35R(4,'airJumpMult','空中跳跃力度','Air jump force',.85,.55,1.25,.05,'×','额外跳的初速为普通跳的该倍率。','Swink / 游戏感');
mv35T(4,'dash','短程冲刺','Dash',true,'J或触控按键，水平冲刺；不允许穿越实体墙。','大野 §1.4');
mv35R(4,'dashSpeed','冲刺速度','Dash speed',650,250,1000,25,'px/s','冲刺步速与普通移动分离。','Swink / 游戏感');
mv35R(4,'dashMs','冲刺持续','Dash duration',150,60,350,10,'ms','动作占用时长；碰撞时结束。','Swink / 游戏感');
mv35R(4,'dashCD','冲刺冷却','Dash cooldown',600,100,1600,25,'ms','从启动开始计时；未到冷却的请求被拒绝。','Swink / 游戏感');
mv35T(4,'dashZeroG','冲刺中降低重力','Dash pause gravity',true,'开启冲刺期间竖向速度冻结为0，结束恢复重力。','Swink / 游戏感');
mv35T(4,'airDashOnce','空中冲刺限一次','One air dash',true,'空中冲刺消耗次数，落地恢复。','Swink / 游戏感');
mv35S(5,'camera','镜头策略','Camera mode','smooth',[['smooth','平滑跟随'],['instant','即时跟随'],['fixed','固定起点']],'固定模式用于比较可见信息，长关卡需切回跟随。','大野 §5.3 / 5.6');
mv35R(5,'follow','跟随响应','Camera damping',7,1,25,.5,'/s','仅平滑镜头响应速度。','大野 §5.3');
mv35R(5,'deadzone','水平死区','Camera dead zone',75,0,240,5,'px','玩家在该区间内不推动镜头。','大野 §5.3');
mv35R(5,'lookahead','方向预览距离','Camera look ahead',105,0,230,5,'px','基于实际运动方向，把更远区域提前纳入画面。','大野 §5.4 / 5.6');
mv35T(5,'verticalFollow','纵向跟随','Vertical follow',true,'高台与跳跃时跟随高度；关闭则保持固定的纵向视野。','大野 §5.4');
mv35R(5,'cameraZoom','镜头缩放','Camera zoom',1,0.85,1.65,.05,'×','缩放改变可见空间，不改变真实世界的移动速度。','大野 §5.6');
mv35T(5,'landingShake','落地震动','Landing shake',false,'只有真实落地时短暂偏移画面；不改变角色位置。','设计 Game Feel 研究');
mv35R(5,'shakePx','落地震动幅度','Shake amplitude',3,0,9,.5,'px','低动态或敏感用户可保持关闭。','设计 Game Feel 研究');
mv35R(5,'shakeMs','震动持续','Shake duration',140,40,350,10,'ms','真实落地后衰减；与逻辑完全分开。','设计 Game Feel 研究');
mv35T(6,'squash','形变与姿态','Squash and stretch',true,'起跳拉伸、落地压缩、随速度倾斜，实际碰撞体保持不变。','Swink / Game Feel');
mv35R(6,'squashPower','姿态强度','Squash strength',.24,0,.55,.025,'','纯视觉强度，不改变物理。','Swink / Game Feel');
mv35R(6,'squashTime','落地形变时长','Landing squash time',180,60,400,10,'ms','落地后形变恢复时间。','Swink / Game Feel');
mv35T(6,'dust','起落尘粒','Dust particles',true,'实际起跳、落地及反向时触发粒子。','游戏感综述 / amplification');
mv35R(6,'dustCount','每次尘粒数','Dust count',10,0,30,1,'','改变粒子密度，不影响跳跃。','游戏感综述 / amplification');
mv35T(6,'trail','运动残影','Motion trail',true,'冲跑、冲刺的短暂视觉轨迹。','游戏感综述 / amplification');
mv35R(6,'trailTime','残影时长','Trail lifespan',200,60,600,10,'ms','越长越容易观察移动方向。','游戏感综述 / amplification');
mv35T(6,'audio','声音反馈','Audio feedback',true,'实时合成起跳、落地、收集和失败声音；不依赖外部音频。','Swink / Game Feel');
mv35R(6,'volume','音效音量','Sound level',.35,0,1,.05,'','低电平输出，非系统音量。','Swink / Game Feel');
mv35R(6,'pitch','音效音高','Sound pitch',1,.7,1.5,.05,'×','调整音频频率，不改变动作响应。','Swink / Game Feel');
mv35T(6,'debug','显示物理检测与轨迹','Debug collision',true,'显示实际AABB、平台碰撞和近期位置；用于解释跳跃失败。','大野 §4.1 / 4.3');
mv35T(6,'trajectory','显示理论跳跃基线','Ideal jump preview',false,'画出恒定重力和当前目标速度下的理想轨迹；不包含真实碰撞、顶点辅助或早松。','GMTK / Behind the Code');
const mv35Defaults=Object.fromEntries(mv35Fields.map(x=>[x.k,x.def]));
const mv35Fx=['squash','dust','trail','audio','landingShake'];
const mv35Presets=[
 ['direct','A · 纯净基础',{accelOn:false,brakeOn:true,brake:6000,turn:6000,airAccel:2400,variable:false,coyote:false,buffer:false,apexAssist:false,dash:false,doubleJump:false,wallJump:false,wallSlide:false,corner:false,sprint:false,camera:'instant',lookahead:0,deadzone:0,squash:false,dust:false,trail:false,audio:false,landingShake:false}],
 ['balanced','B · 灵敏＋容错',{}],
 ['weight','C · 低加速高惯性',{accel:500,brake:470,turn:700,airAccel:260,airBrake:160,airTurn:400,coyote:false,buffer:false,apexAssist:false,fallGravity:.9,jumpHeight:150,apexTime:510,variable:true,delay:true,delayMs:95,camera:'smooth',follow:3,deadzone:130,lookahead:40}],
 ['agile','D · 空中机动',{speed:330,airAccel:2400,airTurn:3000,brake:3900,turn:5200,doubleJump:true,dash:true,coyoteMs:150,bufferMs:160,wallJump:true,wallSlide:true,landingShake:false}],
 ['quiet','E · 低动态清晰',{squash:false,dust:false,trail:false,audio:false,landingShake:false,camera:'smooth',follow:8,lookahead:70,deadzone:65}]
];
function mv35Config(p){let r=mv35Presets.find(x=>x[0]===p)||mv35Presets[1];return {...mv35Defaults,...r[2],preset:r[0]}}
function mv35Rect(id,x,y,w,h,type='solid',motion=null){return {id,x,y,w,h,type,motion}}
const mv35Maps=[
 {id:'port',name:'信标港区 · 完整路线',intro:'收集5枚能量芯片，跨越高差和缺口，在出口区域稳定停住。',width:2400,start:{x:85,y:420},exit:{a:2240,b:2350,y:420},platforms:[mv35Rect('a',0,420,340,120),mv35Rect('b',410,400,340,140),mv35Rect('c',835,420,330,120),mv35Rect('d',1240,345,295,195),mv35Rect('e',1610,410,300,130),mv35Rect('f',1990,420,410,120)],chips:[{x:185,y:390},{x:610,y:370},{x:1030,y:390},{x:1390,y:315},{x:2180,y:390}],zones:[]},
 {id:'stop',name:'起停试验台 · 准确转向',intro:'依序进入两处绿色停车区，速度低于15 px/s并保持0.4秒；比较惯性及反向距离。',width:1780,start:{x:100,y:420},exit:null,platforms:[mv35Rect('a',0,420,1780,120)],chips:[],zones:[{a:620,b:705,y:420},{a:1210,b:1295,y:420}]},
 {id:'jump',name:'跳跃实验台 · 边缘与矮顶',intro:'跨越不同高度和缺口，观察起跳、容错、低顶修正、提前输入和真实轨迹。收集4枚芯片。',width:2280,start:{x:80,y:420},exit:{a:2135,b:2230,y:420},platforms:[mv35Rect('a',0,420,320,120),mv35Rect('b',395,420,260,120),mv35Rect('ceil',525,230,65,45),mv35Rect('c',730,355,285,185),mv35Rect('d',1090,420,290,120),mv35Rect('p',1170,325,150,12,'oneway'),mv35Rect('e',1465,360,305,180),mv35Rect('f',1850,420,430,120)],chips:[{x:510,y:390},{x:860,y:325},{x:1240,y:295},{x:1670,y:330}],zones:[]},
 {id:'lift',name:'吊运平台 · 动态落点',intro:'跨越移动和升降平台；分别验证平台携带、跳跃动量继承和下穿单向平台。',width:2240,start:{x:80,y:420},exit:{a:2110,b:2200,y:420},platforms:[mv35Rect('a',0,420,360,120),mv35Rect('m1',470,395,135,14,'oneway',{axis:'x',amp:115,period:3.8,phase:0}),mv35Rect('b',765,420,280,120),mv35Rect('m2',1110,330,170,14,'oneway',{axis:'y',amp:76,period:3.3,phase:0}),mv35Rect('c',1360,305,330,235),mv35Rect('f',1790,420,450,120)],chips:[{platform:'m1',dx:68,dy:-28},{x:910,y:390},{platform:'m2',dx:85,dy:-28},{x:1550,y:275},{x:2015,y:390}],zones:[]},
 {id:'wall',name:'机动工坊 · 墙面与冲刺',intro:'接近不同高度的维修墙，试用蹬墙跳、额外跳、冲刺。建议先应用D预设；关闭机动功能可观察难度变化。',width:2350,start:{x:75,y:430},exit:{a:2220,b:2310,y:430},platforms:[mv35Rect('g',0,430,2350,110),mv35Rect('w1',460,310,45,120),mv35Rect('p1',515,300,190,12,'oneway'),mv35Rect('w2',955,240,48,190),mv35Rect('p2',1030,260,190,12,'oneway'),mv35Rect('w3',1560,265,52,165),mv35Rect('p3',1640,300,180,12,'oneway')],chips:[{x:330,y:400},{x:610,y:270},{x:1135,y:230},{x:1733,y:270},{x:2130,y:400}],zones:[]}
];
const mv35Source=[
 {title:'Designing Game Feel: A Survey',who:'Martin Pichlmair、Mads Johansen · 2022',url:'https://researcher.itu.dk/p/en/research-outputs/designing-game-feel-a-survey',summary:'将手感相关设计分为物理运动、感觉放大及玩家意图支持；本实验把不同层的参数和评价指标分开。'},
 {title:'Celeste & Forgiveness',who:'Maddy Thorson · 开发者文章',url:'https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html',summary:'对照离地容错、输入缓存、顶点重力、拐角校正、移动平台动量及墙跳容错的实现思路。课堂为原创地图及数值，不重现该游戏。'},
 {title:'Behind the Code · Platformer Toolkit',who:'GMTK · 2022',url:'https://gmtk.itch.io/platformer-toolkit/devlog/395523/behind-the-code',summary:'从速度、加速度、反向加速、跳跃高度与到顶时间建立可测关系，作为课堂定量对照方法。本站独立实现。'},
 {title:'Can you fix this platformer?',who:'GMTK · 官方视频',url:'https://www.youtube.com/watch?v=zWi0jgghGcI',summary:'观察调节机制前后体验的方法，练习时独立记录主观与客观指标，不照抄关卡或视觉。'},
 {title:'《游戏设计的236个技巧》',who:'大野功二 · 用户提供的书籍',url:'#resources/books-all/'+encodeURIComponent('战斗策划'),summary:'第1.2、1.4、1.15节有关移动、转向和角色操作；第4.1、4.3节碰撞；第5.3、5.4、5.6节镜头跟随与信息。'},
 {title:'Game Feel: A Game Designer’s Guide to Virtual Sensation',who:'Steve Swink',url:'https://www.routledge.com/Game-Feel-A-Game-Designers-Guide-to-Virtual-Sensation/Swink/p/book/9780123743282',summary:'真实操控、虚拟空间和感官反馈共同决定体验。用相同操作条件隔离运动、容错和感官反馈。'}
];
