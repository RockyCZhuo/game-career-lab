/* V34 original classroom arena. Numbers are intentionally editable teaching parameters, not commercial-game data. */
const cb34W=960,cb34H=540,cb34DT=1/60;
const cb34Book=[
 ['1.3','攻击追踪和连击','作者以连击动作游戏说明：自动锁定、追踪角度/距离/速度及连续招式的命中辅助可以降低操作压力；过强的辅助会削弱距离判断。','对比纯手动、自动锁定和追踪；改变攻击追踪但保持基础伤害。'],
 ['1.5 / 1.10','攻击终点、体力和距离博弈','书中把攻击的结束条件、耐力与防御/闪避成本关联到攻守节奏，并讨论近距离动作对距离和出手时机的要求。','比较无限体力与有限耐力，分析攻击承诺与反击机会。'],
 ['1.9','预输入与连击容错','章节比较是否允许提前输入及其时间长度，指出较长的输入保留会提升连击可用性，也可能让角色难以收招。','在同一后摇比较0/100/250ms缓冲，记录被接受和被拒绝的按键。'],
 ['1.14','攻防牵制与帧差','把攻击、防御、破防与闪避放在互相限制的关系中，并通过双方能再次行动的时序解释有利、不利。','比较短预警与长预警、格挡消耗、精确反击窗口、取消时机。'],
 ['1.15','转身、旋转和手感','角色转向可以立即发生，也可以设定转向过程；移动与旋转策略影响动作响应、真实感和位置控制。','调节速度、加减速和转向上限，用同一目标比较转身与落点。'],
 ['1.16','受伤反应和无敌','受伤硬直及无敌时段直接改变连续受击后的可控制性和难度，不能仅当作动画表现。','设置受伤保护、闪避无敌窗和硬直，观察连击是否过强或防御是否无代价。'],
 ['2.3 / 2.6 / 2.9','多敌人与攻击机会','敌人围攻不只是数量；敌人攻击时机、可见预警、势力范围、敌人职责与攻击间隔会改变玩家负担。','调敌人同时出手上限、追击距离、预警和伤害，比较单敌人与多人。'],
 ['2.10','敌人反应与命中停顿','章节将敌人踉跄、受伤表现、命中停止与击破表现分为不同手段；停止时长和敌人反应程度会改变重量感。','分别改逻辑硬直、姿态强度、轻/重命中停顿、击退和击破，不给命中停顿之外的视觉项偷偷加伤害。'],
 ['4.1 / 4.2','角色碰撞、攻击范围与漏检','区分移动碰撞和攻击检测；高速攻击可能在离散采样中穿过目标，沿连续运动轨迹检测可以降低漏判。','显示受击圆、攻击扇区、刀尖采样或连续扫掠，验证边缘与快速攻击。'],
 ['5.3 / 5.4 / 5.6 / 5.8','战斗镜头和信息可读性','镜头应帮助玩家获得必要信息，同时控制方向、距离、追随、遮挡与突然运动。','以二维相机简化学习：全景、跟随玩家、双人构图、距离和跟随速度；不声称实现3D穿墙或商业游戏镜头。']
];
const cb34Fields=[];
const cb34Field=(group,k,title,en,type,value,min,max,step,unit,help,ref,scope='both')=>cb34Fields.push({group,k,title,en,type,value,min,max,step,unit,help,ref,scope});
const cb34R=(g,k,t,en,v,lo,hi,st,u,h,r,scope)=>cb34Field(g,k,t,en,'range',v,lo,hi,st,u,h,r,scope);
const cb34T=(g,k,t,en,v,h,r,scope)=>cb34Field(g,k,t,en,'toggle',v,null,null,null,'',h,r,scope);
const cb34S=(g,k,t,en,v,options,h,r,scope)=>cb34Field(g,k,t,en,'select',v,options,null,null,'',h,r,scope);
const cg='操作与目标',ag='攻击数据与判定',dg='防御、体力与时间窗',eg='敌人节奏与遭遇',vg='命中反馈开关',hg='停顿、受击与冲量',fg='动作、粒子与声效',mg='镜头与信息';
cb34R(cg,'speed','移动速度','Move speed',235,100,390,5,'px/s','最大移动速度。','1.15');
cb34R(cg,'accel','加速度','Acceleration',1500,300,3000,100,'px/s²','低值有明显启动延迟；只改变运动。','1.15');
cb34R(cg,'brake','制动','Deceleration',2300,300,3500,100,'px/s²','放开方向键后的制动速度。','1.15');
cb34R(cg,'turn','转向速度','Turn rate',900,90,1800,30,'°/s','转向每秒最大角度；自动追踪另有速度。','1.15');
cb34T(cg,'autoLock','自动锁定','Soft target lock',true,'出招时在面对方向寻找合适目标，不改变攻击半径。','1.3');
cb34R(cg,'lockDist','目标搜索半径','Target distance',260,70,380,10,'px','超出时不自动锁定或解除手动锁定。','1.3');
cb34R(cg,'lockAngle','目标搜索半角','Target cone',60,10,180,5,'°','以角色朝向为中心的半角；越大越容易选中侧方目标。','1.3');
cb34T(cg,'track','前摇追踪','Attack tracking',true,'攻击前摇阶段跟随锁定目标；进入生效帧后朝向固定。','1.3');
cb34R(cg,'trackRate','前摇追踪速度','Tracking rate',720,0,1800,30,'°/s','零表示不修正朝向；仅追踪开启时改变。','1.3');
cb34R(cg,'lunge','攻击接近距离','Lunge distance',20,0,100,5,'px','追踪阶段最多向目标移动的距离（不能跨越目标中心）。','1.3');
cb34S(ag,'shape','攻击判定模式','Hit detection','sector',[['sector','扇区判定'],['sample','离散刀尖'],['swept','连续刀尖扫掠'],['projectile','远程投射物']],'不同检测方式，展示离散采样可能漏掉目标。','4.1 / 4.2');
cb34R(ag,'lightWind','轻击前摇','Light startup',130,30,550,10,'ms','从接受输入到开始判定，新出招读取。','1.3');
cb34R(ag,'lightActive','轻击生效','Light active',110,20,300,10,'ms','生效帧中的受击检测，同一目标每招至多一次。','4.1 / 4.2');
cb34R(ag,'lightRecover','轻击后摇','Light recovery',250,30,700,10,'ms','出招后不能立即自由行动的时长。','1.14');
cb34R(ag,'heavyWind','重击前摇','Heavy startup',310,50,900,10,'ms','重击前摇对攻击承诺的影响。','1.5 / 1.10');
cb34R(ag,'heavyActive','重击生效','Heavy active',150,20,400,10,'ms','判定持续时间，比较距离与命中。','4.1 / 4.2');
cb34R(ag,'heavyRecover','重击后摇','Heavy recovery',440,70,1100,10,'ms','重击后的反击窗口。','1.14');
cb34R(ag,'lightDamage','轻击伤害','Light damage',14,1,50,1,'HP','只影响轻击真实结算。','1.5 / 1.10');
cb34R(ag,'heavyDamage','重击伤害','Heavy damage',30,1,80,1,'HP','只影响重击真实结算。','1.5 / 1.10');
cb34R(ag,'range','攻击距离','Attack reach',126,55,260,5,'px','重击距离为该值1.18倍；投射物射程另设。','4.1 / 4.2');
cb34R(ag,'arc','攻击扇区半角','Attack half angle',55,15,120,5,'°','用于扇区及刀尖扫掠；重击稍窄。','4.1 / 4.2');
cb34R(ag,'hurtRadius','受击半径','Hurtbox radius',22,8,38,1,'px','改变真实检测圆，不改变绘制角色大小。','4.1 / 4.2');
cb34R(ag,'swordRadius','刀尖检测半径','Weapon radius',10,3,24,1,'px','离散与连续刀尖的检测粗细。','4.1 / 4.2');
cb34R(ag,'sampleFrames','离散采样间隔','Sampling interval',3,1,8,1,'帧','刀尖模式采样间隔越大越易漏检；连续扫掠每步查轨迹。','4.1 / 4.2');
cb34R(ag,'maxTargets','重击最多目标','Max heavy targets',2,1,3,1,'个','轻击限1名；不同帧仍按唯一ID去重。','2.3 / 2.6 / 2.9');
cb34R(ag,'bulletSpeed','投射物速度','Projectile speed',680,180,1000,20,'px/s','远程判定的实际飞行速度；近战模式不生效。','4.1 / 4.2');
cb34R(ag,'bulletRange','投射物射程','Projectile range',520,150,780,10,'px','远程射程；超出后消失并记录空挥。','4.1 / 4.2');
cb34T(ag,'debug','显示实际判定盒','Hitbox overlay',true,'显示锁定、攻击范围、受击圆与刀尖采样点；只影响可视化。','4.1 / 4.2');
cb34R(dg,'buffer','输入缓存','Input buffer',150,0,400,10,'ms','忙碌期间保留最后一个攻击/闪避指令。0为不缓存。','1.9');
cb34T(dg,'cancel','允许后摇取消','Recovery cancel',true,'在指定后摇时间点后，闪避或下一击可打断当前动作。','1.14');
cb34R(dg,'cancelAt','取消开始点','Cancel window',65,0,100,5,'%','以当前招式后摇百分比计。','1.14');
cb34T(dg,'stamina','使用体力资源','Stamina',true,'攻击、格挡、闪避消耗体力，资源不足的动作被拒绝。','1.5 / 1.10');
cb34R(dg,'regen','体力恢复速度','Stamina regeneration',22,5,65,1,'/s','空闲且不格挡时恢复。','1.5 / 1.10');
cb34R(dg,'lightCost','轻击体力消耗','Light cost',8,0,35,1,'','开启体力时结算。','1.5 / 1.10');
cb34R(dg,'heavyCost','重击体力消耗','Heavy cost',22,0,60,1,'','开启体力时结算。','1.5 / 1.10');
cb34R(dg,'dodgeCost','闪避体力消耗','Dodge cost',16,0,50,1,'','开启体力时结算。','1.5 / 1.10');
cb34R(dg,'guardCost','格挡体力消耗','Guard cost',19,0,70,1,'','每次成功格挡时消耗；重击提高成本。','1.14');
cb34R(dg,'guardAngle','格挡有效半角','Guard cone',65,20,150,5,'°','背后攻击或破防不可格挡。','1.14');
cb34R(dg,'parry','精准格挡窗','Parry window',120,0,280,10,'ms','按下防御后该时长内受到可格挡攻击，触发反制硬直。0关闭。','1.14');
cb34R(dg,'dodgeDuration','闪避时长','Dodge duration',230,120,600,10,'ms','完整动作时长，不等于无敌时长。','1.16');
cb34R(dg,'dodgeSpeed','闪避速度','Dodge speed',520,180,800,20,'px/s','闪避按当前移动方向或朝向位移。','1.16');
cb34R(dg,'iStart','闪避无敌起点','Invulnerability start',40,0,250,10,'ms','自闪避开始计算，超过动作结束不会生效。','1.16');
cb34R(dg,'iDuration','无敌持续','Invulnerability duration',140,0,350,10,'ms','与闪避总时长取交集，0无无敌。','1.16');
cb34R(dg,'dodgeCD','闪避冷却','Dodge cooldown',460,0,1300,20,'ms','从闪避开始计时。','1.5 / 1.10');
cb34R(dg,'hurtGuard','受伤保护','Hurt invulnerability',350,0,900,10,'ms','受到真实伤害后避免重复受击。','1.16');
cb34R(dg,'hurtStun','玩家受击硬直','Player hitstun',200,0,650,10,'ms','真实受击后失去行动权；伤害不由视觉强度决定。','1.16');
cb34R(eg,'enemySpeed','敌人追击速度','Enemy speed',100,35,220,5,'px/s','改变敌人接近及绕行速度。','2.3 / 2.6 / 2.9');
cb34R(eg,'enemyWind','敌人预警','Enemy windup',600,200,1500,25,'ms','蓝色攻击可格挡，红色为破防；远程也有预警。','2.3 / 2.6 / 2.9');
cb34R(eg,'enemyRecover','敌人恢复','Enemy recovery',650,100,1600,25,'ms','敌人出手后的可反击窗口。','2.3 / 2.6 / 2.9');
cb34R(eg,'enemyGap','敌人攻击间隔','Enemy interval',1200,300,3200,50,'ms','恢复结束后下一攻击冷却。','2.3 / 2.6 / 2.9');
cb34R(eg,'enemyReach','敌人近战范围','Enemy reach',105,55,180,5,'px','超出范围时可通过走位躲开。','2.3 / 2.6 / 2.9');
cb34R(eg,'enemyDamage','敌人攻击伤害','Enemy damage',18,5,40,1,'HP','破防型伤害为1.2倍。','2.3 / 2.6 / 2.9');
cb34R(eg,'enemySlots','同时预警敌人数','Attack slots',1,1,3,1,'个','多敌人场景控制同一时刻可以出招的数量。','2.3 / 2.6 / 2.9');
cb34R(eg,'leash','敌人追击上限','Leash radius',520,120,850,10,'px','离开出生点过远时敌人返回。','2.3 / 2.6 / 2.9');
cb34R(eg,'movingSpeed','移动训练靶速度','Moving target speed',65,15,220,5,'px/s','移动靶模式的横向位移速度。','4.1 / 4.2');
cb34T(eg,'infinite','训练靶自动复位','Infinite target',true,'固定/移动靶归零后短时间复位；实战敌人不复活。','2.10');
for(const [k,title,en,help,ref] of [
 ['anticipation','蓄势姿势','Anticipation','动作前摇可视化；关闭不改变时序。','1.3'],['trail','挥砍轨迹','Attack trail','空挥也出现的挥动轨迹，与命中粒子独立。','2.10'],['stop','命中停顿','Hit stop','命中后按独立参数冻结，不冻结视觉播放与墙钟。','2.10'],['react','受击姿态','Hit reaction','目标的局部形变，不改变逻辑硬直。','2.10'],['hitstun','敌人逻辑硬直','Hitstun','满足韧性阈值时暂停敌人的攻击与移动。','1.16'],['knock','击退','Knockback','位移改变下一次站位；与硬直独立。','2.10'],['flash','局部命中高亮','Hit flash','局部明暗反馈，不产生全屏闪烁。','2.10'],['sparks','命中特效','Hit particles','接触点粒子及冲击环。','2.10'],['shake','镜头震动','Camera shake','命中后短时衰减，不改变世界坐标。','5.3 / 5.4 / 5.6 / 5.8'],['kick','方向镜头冲量','Directional kick','沿真实攻击方向短推、归位。','5.3 / 5.4 / 5.6 / 5.8'],['zoom','重击推镜','Camera punch-in','重击命中短时拉近。','5.3 / 5.4 / 5.6 / 5.8'],['slow','重击慢动作','Slow motion','与停顿分离，重击命中后短时降低世界步速。','1.9'],['sound','声音反馈','SFX','空挥、命中、格挡、闪避有独立合成声。','2.10'],['numbers','伤害数字','Damage numbers','显示真实损失而非添加伤害。','2.10'],['death','击破反馈','Defeat FX','归零时粒子及完成环。','2.10'],['guardFx','防御反馈','Guard feedback','格挡和精准格挡的蓝色/金色环。','1.14'],['afterimage','闪避残影','Afterimage','闪避路径的短暂轮廓，非无敌证明。','1.16']
])cb34T(vg,k,title,en,true,help,ref);
cb34R(hg,'lightStop','轻击停顿','Light hit stop',42,0,150,1,'ms','按60Hz量化，实际帧数显示在日志。','2.10');
cb34R(hg,'heavyStop','重击停顿','Heavy hit stop',90,0,220,1,'ms','独立于轻击，不自动使用倍数。','2.10');
cb34S(hg,'stopScope','停顿范围','Freeze scope','actors',[['actors','攻击者＋受击者'],['world','整个战场']],'局部停顿时其他敌人仍可推进；两者均保留墙钟与输入记录。','2.10');
cb34R(hg,'enemyStun','轻击基础硬直','Enemy hitstun',180,0,650,10,'ms','轻击/重击硬直随力量增长；需触发韧性阈值。','1.16');
cb34R(hg,'poise','敌方韧性阈值','Poise',1,1,6,1,'','轻击累积1、重击累积2；达到阈值才硬直并清零累计。','2.10');
cb34R(hg,'impulse','轻击击退冲量','Knockback impulse',140,0,450,10,'px/s','重击按倍率乘；目标质量决定速度变化。','2.10');
cb34R(hg,'mass','目标相对质量','Target mass',1,0.5,3,0.1,'×','相同冲量作用于更重目标，位移越小。','2.10');
cb34R(hg,'damping','击退阻尼','Knockback damping',7,2,16,0.5,'/s','控制击退位移衰减。','2.10');
cb34R(hg,'slowScale','慢动作速率','Time scale',0.5,0.2,0.9,0.05,'×','重击命中时改变短时仿真速度；停止优先。','1.9');
cb34R(hg,'slowDuration','慢动作持续','Slow motion duration',200,0,650,10,'ms','按墙钟计时。','1.9');
cb34R(fg,'reactPower','受击形变幅度','Reaction strength',0.25,0,0.6,0.025,'','仅绘制目标姿态。','2.10');
cb34R(fg,'reactDuration','受击姿态时长','Reaction duration',250,40,650,10,'ms','视觉反馈持续，与硬直可以不同。','2.10');
cb34R(fg,'flashDuration','局部高亮时长','Flash duration',95,20,250,5,'ms','单次局部高亮，避免全屏闪烁。','2.10');
cb34R(fg,'trailDuration','轨迹留存','Trail duration',160,30,450,10,'ms','挥刀轨迹消散时间。','2.10');
cb34R(fg,'trailOpacity','轨迹透明度','Trail opacity',0.65,0.1,1,0.05,'','仅绘制，伤害不变。','2.10');
cb34R(fg,'particleCount','轻击粒子数','Particles per light hit',12,0,40,1,'','重击按倍率；总量上限避免卡顿。','2.10');
cb34R(fg,'particleLife','粒子寿命','Particle lifetime',320,70,700,10,'ms','控制粒子的可见时间。','2.10');
cb34R(fg,'particleSpeed','粒子初速','Particle speed',180,40,400,10,'px/s','接触点沿攻击方向飞散。','2.10');
cb34R(fg,'heavyFactor','重击反馈倍率','Heavy multiplier',1.8,1,2.5,0.1,'×','影响粒子数、击退、视觉冲击；不改伤害或独立停顿。','2.10');
cb34R(fg,'volume','声音响度','SFX level',0.45,0,1,0.05,'','低电平原创合成音，不控制系统音量。','2.10');
cb34R(fg,'pitch','命中音高','Impact pitch',1,0.65,1.6,0.05,'×','改变接触声频率，非声学响度。','2.10');
cb34S(fg,'material','目标材质音','Impact material','metal',[['metal','金属'],['wood','木质'],['soft','软质']],'不同波形与衰减，音效不影响伤害。','2.10');
cb34S(mg,'camera','镜头构图','Camera framing','full',[['full','全场固定'],['player','玩家跟随'],['duel','双目标构图']],'二维镜头学习：全景信息与聚焦的取舍。','5.3 / 5.4 / 5.6 / 5.8');
cb34R(mg,'cameraZoom','基础镜头距离','Camera zoom',1.25,1,1.9,0.05,'×','跟随/双目标模式的缩放；固定全景保持1倍。','5.3 / 5.4 / 5.6 / 5.8');
cb34R(mg,'cameraFollow','镜头响应','Camera damping',7,1,20,0.5,'/s','值越高跟随越快。','5.3 / 5.4 / 5.6 / 5.8');
cb34R(mg,'shakePx','震动幅度','Shake amplitude',5,0,12,0.5,'px','仅镜头偏移，可设置0。','2.10');
cb34R(mg,'shakeMs','震动时长','Shake duration',180,40,400,10,'ms','命中时间起算，逐渐衰减。','2.10');
cb34R(mg,'kickPx','方向冲量','Camera kick',7,0,20,1,'px','按攻击方向偏移，逐渐归位。','2.10');
cb34R(mg,'zoomAmount','重击推进量','Punch-in zoom',0.035,0,0.12,0.005,'×','短时推进，独立于基础镜头距离。','2.10');
const cb34Defaults=Object.fromEntries(cb34Fields.map(f=>[f.k,f.value]));
const cb34Fx=cb34Fields.filter(x=>x.group===vg).map(x=>x.k);
const cb34Missions=[['training','固定训练靶'],['moving','移动靶 / 命中检测'],['duel','单敌 · 躲闪反击'],['pressure','远程压制 · 混合敌人'],['hold','守点 · 多敌协同']];
const cb34MissionModes=new Set(cb34Missions.map(x=>x[0]));
const cb34PresetList={
 combat:[
 ['precision','A · 距离与反击','duel',{autoLock:false,track:false,lightRecover:380,heavyRecover:650,stamina:true,enemyWind:760,enemySlots:1,buffer:80,autoLock:false,stop:true,knock:true,slow:false,camera:'duel'}],
 ['flow','B · 追踪与连段','hold',{autoLock:true,track:true,trackRate:1100,lightRecover:150,heavyRecover:320,buffer:260,lunge:45,enemySlots:1,stamina:false,slow:false,camera:'full'}],
 ['pressure','C · 远程压制','pressure',{shape:'projectile',bulletRange:550,bulletSpeed:620,heavyRecover:400,enemySlots:2,autoLock:false,track:false,stamina:true,camera:'player',slow:false}],
 ['hold','D · 守点与围攻','hold',{enemySlots:3,enemyWind:580,enemyGap:800,stamina:true,guardCost:28,shape:'sector',camera:'full',slow:false}]
 ],
 impact:[
 ['base','A · 纯逻辑判定','training',{...Object.fromEntries(cb34Fx.map(k=>[k,false])),autoLock:false,track:false,stamina:false,camera:'full',lunge:0,debug:true}],
 ['balanced','B · 清晰反馈','training',{...Object.fromEntries(cb34Fx.map(k=>[k,true])),slow:false,shake:false,zoom:false,kick:false,knock:false,stamina:false,autoLock:false,track:false,lunge:0,debug:true}],
 ['heavy','C · 重击重量','training',{...Object.fromEntries(cb34Fx.map(k=>[k,true])),lightStop:50,heavyStop:105,impulse:180,heavyFactor:2,particleCount:18,shakePx:7,stamina:false,autoLock:false,track:false,lunge:0}],
 ['quiet','D · 低动态舒适','training',{...Object.fromEntries(cb34Fx.map(k=>[k,false])),anticipation:true,trail:true,react:true,hitstun:true,numbers:true,guardFx:true,stamina:false,autoLock:false,track:false,lunge:0}]
 ]
};
function cb34Config(mode,preset){const p=cb34PresetList[mode].find(x=>x[0]===preset)||cb34PresetList[mode][0];return {...cb34Defaults,...p[3],preset:p[0]}}
function cb34Mission(mode,preset){return (cb34PresetList[mode].find(x=>x[0]===preset)||cb34PresetList[mode][0])[2]}
const cb34Meta={
 combat:{title:'战斗体验拆解官',subtitle:'战斗机制 · 3C、攻击追踪、攻防与敌人节奏',goal:'比较距离反击、远程压制、守点围攻。每轮选择一个机制，修改参数，重新对战并记录命中、体力、受击、格挡/闪避和行动时序。',deliver:'战斗核心体验拆解：操作循环、攻击规则、敌人职责、两轮方案参数、真实对战结果、优缺点及下一轮试验。'},
 impact:{title:'打击感实验场',subtitle:'打击反馈 · 时间、受击、冲量、动作、镜头和声音',goal:'从纯判定开始，在固定靶或移动靶上只更改一个反馈元素，再比较完整反馈；最后在实战检验读图、连续攻击和防御。',deliver:'打击反馈规格：轻重攻击时序、真实命中、独立反馈清单、轻重强度、两组A/B指标和主观观察。'}
};
