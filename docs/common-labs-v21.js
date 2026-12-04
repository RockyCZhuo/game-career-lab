/* All activities are original browser exercises, with local-only student evidence. */
const ccLabDefs={
 roles:{name:'雾港研发分工',type:'match',intro:'你是原创雾港救援项目的制作负责人。把六项具体任务交给最直接负责的岗位，随后解释协作边界。以下为模拟教学任务，不是招聘JD。',options:['系统策划','关卡策划','3D场景/道具','客户端开发','QA测试','项目管理'],items:[['为收集、加工、修复循环写资源规则和边界','系统策划','功能规则及状态由系统侧定义；程序实现。'],['布置路线、掩体和可达区域，制作灰盒','关卡策划','空间、节奏与通路为关卡交付。'],['制作可导入的灯塔门低模、UV和材质','3D场景/道具','美术交付资产；下游验证。'],['实现交互事件、门状态和玩家控制','客户端开发','实际运行逻辑由客户端实现。'],['复现重复领奖并记录步骤、版本与实际结果','QA测试','测试交付可复现证据。'],['安排依赖、验收人与里程碑','项目管理','管理交付与阻塞，而非替代专业设计。']]},
 jd:{name:'JD标注台',type:'match',intro:'以下语句由课堂原创，不冒充企业原文。将它们分为明确任职要求、优先条件、工作职责、推断未核实；请保留真实JD作为另一个作业。',options:['明确任职要求','优先条件','工作职责','推断未核实'],items:[['职位描述：负责新手流程的设计与迭代','工作职责','“负责”说明工作，不等于求职门槛。'],['任职要求：能够独立完成可运行原型','明确任职要求','明确要求可独立完成。'],['有Unity编辑器工具开发经历者优先','优先条件','“优先”是加分，并非绝对门槛。'],['岗位做经济表，所以一定要求会Python','推断未核实','没有原文要求时不能推定。'],['任职要求：具备清晰的文档及协作表达','明确任职要求','明确在任职要求内。'],['参与玩法测试并根据玩家反馈修订','工作职责','任务职责，可进一步查能力证据。']]},
 gap:{name:'技能差距规划器',type:'gap',intro:'为六个维度填入当前可证实等级和学习目标。0=未尝试，1=指导下完成，2=独立小样，3=可反复交付，4=复杂独立交付，5=可指导他人。这里是课堂优先级，不是录用率。'},
 path:{name:'双路径取舍',type:'path',intro:'分别为两条职业路径输入需求匹配、兴趣、证据、学习负担。综合分仅帮助讨论；需求与证据权重更高，负担越高分数越低。'},
 cruise:{name:'雾港巡航',type:'cruise',intro:'你有8点能量和6个行动窗口，需要带回至少4枚信标碎片。安全搜索稳定，冒险搜寻可能多获也可能失去能量，维修消耗时间。选择何时返航，并记录感受。'},
 economy:{name:'灯塔加工',type:'economy',intro:'在8个回合内通过采矿、加工、充能、升级形成资源循环，目标结算时至少8积分。加工需要2矿，得到3积分；升级增加采集量。观察反馈。'},
 rules:{name:'信标门规则实验',type:'rules',intro:'两种版本使用同一目标：拾取钥匙、开门、领取一次奖励。你可以切换为故意缺少守卫条件的实验版，观察非法/重复操作以及重置。'},
 balance:{name:'路线策略对照',type:'balance',intro:'三个路线回报不同：安全恒定，探索在成功和失败间波动，冒险高回报高惩罚。使用相同8个预设种子；只调危险惩罚，再比较均值和波动。'},
 phases:{name:'制作阶段排序',type:'match',intro:'把项目任务放进合理阶段；切片质量验证不等于量产。',options:['构思','预制作','正式制作','后期/交付'],items:[['确定目标体验，尝试纸面规则','构思','优先探索设计假设。'],['完成小而完整的可玩垂直切片','预制作','证明核心体验和质量管线可行。'],['锁定一套资产规范与制作流程','预制作','量产前先验证。'],['按已验证规范制作多组地图资源','正式制作','核心管线稳定后量产。'],['持续集成功能、记录并修复缺陷','正式制作','功能和质量在生产中并行。'],['回归、稳定版本、整理交付与已知问题','后期/交付','以可使用版本为目标。']]},
 prototype:{name:'原型实验配置器',type:'choice',intro:'为同一地图的导航提示实验设计最小原型。选择可证伪假设、单变量、可观察指标与控制条件。完成后可直接进入盲测。',items:[['最可检验的假设',['有箭头后首次玩家完成率更高','地图会更有趣','所有玩家一定喜欢'],0,'明确行为指标和方向。'],['实验只改变什么？',['箭头提示的有无','箭头、地图和移动速度','换完全不同的游戏'],0,'保持其余变量一致。'],['优先记录什么？',['操作步数、完成与否、耗时','自己觉得画面漂亮','只有好评'],0,'观察行为，包括失败。'],['如何安排测试？',['首次玩家按同一任务分别玩一版','同一个人先熟悉A再玩B就推断结论','告诉玩家最佳路线'],0,'避免学习效应与暗示。']]},
 slice:{name:'切片预算挑战',type:'slice',intro:'你有8点制作预算。必须有入口、交互、反馈、结算及测试，其他扩展可延期；选择卡片，核验依赖。',cards:[['entry','入口与目标说明',1,[]],['loop','一个可执行核心交互',2,['entry']],['feedback','状态反馈',1,['loop']],['end','胜负结算',1,['loop','feedback']],['test','两条正常/失败用例',1,['end']],['art','代表性美术表现',2,['loop']],['multi','联机模式',5,['loop','end']],['shop','商城与长线成长',3,['end']],['world','三片新地图',4,['loop']]]},
 milestone:{name:'里程碑依赖板',type:'sort',intro:'通过按卡片加入工作流、上下移动与删除建立任务顺序。不需要唯一排序，但必须遵守依赖，且交付前有验证。',items:[['idea','体验目标与原型假设'],['core','可运行核心交互'],['asset','资源规格及样件'],['integrate','整合并生成候选版本'],['test','盲测与回归记录'],['release','可复现验收包']],deps:{core:['idea'],asset:['idea'],integrate:['core','asset'],test:['integrate'],release:['test']}},
 scene:{name:'雾港场景编辑器',type:'scene',intro:'点击工具再点击网格，布置入口、钥匙、两扇共享门资源的实例、出口及障碍。门能阻碍路径，开放后可通行。检查入口到钥匙、钥匙到出口，以及两门实例独立参数。'},
 assets:{name:'资产导入质检',type:'choice',intro:'模拟一份雾港门资产清单，检查四项可见缺陷。',items:[['模型宽度在编辑器显示200米，而门应为2米。',['检查源单位及导入比例','提高贴图分辨率','重新命名文件'],0,'先检查单位与变换。'],['门体正常但材质呈默认灰色。',['核对材质槽、纹理路径和导入设置','增加三角面数','更换关卡名'],0,'确认引用和材质绑定。'],['两个同名文件覆盖不同版本。',['按项目命名并保留独立版本','直接覆盖旧文件','压缩所有文件'],0,'避免不可追溯覆盖。'],['网上免费下载模型，许可字段为空。',['核查授权后再使用，或自制替代','下载即代表可商用','隐藏来源'],0,'可下载不等于授权。']]},
 git:{name:'模拟版本时间线',type:'git',intro:'只操作浏览器中的虚拟配置，不影响电脑文件。先改合法配置、暂存、提交，再制造错误；通过已保存的快照安全恢复。'},
 handoff:{name:'交接审查员',type:'check',intro:'下游打开雾港项目。选出使陌生同事能够独立验收的必要信息；有些看起来漂亮但不必要。',items:[['可运行入口及目标版本',true],['依赖安装与启动步骤',true],['操作、正常与失败验收',true],['源资源/配置位置及授权',true],['已知问题及负责人',true],['封面上的个人头像',false],['声称效果非常完美',false],['未经授权的素材打包',false]]},
 hypothesis:{name:'假设设计台',type:'choice',intro:'你要测试雾港路标有无。选择能被反证而且不会给答案的研究计划。',items:[['体验目标如何改写？',['首次玩家在60秒内到达信标，完成率提高','让大家感觉完美','保证每位玩家都快乐'],0,'包含对象、任务及阈值。'],['测试者应该得到什么？',['找到信标，不说明最佳路线','直接告诉右转三次','给攻略和障碍答案'],0,'任务说明不暗示解法。'],['怎样记录错误？',['记录时间、操作、阻挡、回退和未完成','只写玩家聪明与否','删除失败记录'],0,'行为与解读分开。'],['样本如何安排？',['匿名编号，尽量相近经验且每人首测一版','只找已看过答案的人','仅选择表现最佳的人'],0,'考虑经验与选择偏差。']]},
 maze:{name:'雾港盲测',type:'maze',intro:'教学测试：请选择测试版本。玩家只接收任务「从入口找到星标」。操作支持箭头按钮或方向键；结束后查看匿名操作日志。'},
 metrics:{name:'模拟数据看板',type:'metrics',intro:'以下十个虚构用户在第1、2天产生事件。计算第1天教程完成率、次日留存、完成教程者次日回访率；同一用户重复事件只计一次。'},
 retest:{name:'复测决策台',type:'choice',intro:'模拟：A 10人任务相同且6人完成，B 10人8人完成，但B测试者中8人已熟悉地图。请判断数据和复测安排。',items:[['A到B完成率的算术变化',['60%→80%，+20个百分点','增加20个人','增长80个百分点'],0,'同分母下可算百分点。'],['能够直接证明路标有效吗？',['不能，熟悉程度是混杂因素','能，一定是路标作用','能，样本够大'],0,'算术差异不是因果。'],['下一轮怎样安排？',['新手随机分配，控制同任务设备，只改路标','修改地图大小和路标','只保留B的成功者'],0,'控制比较条件。'],['报告应如何写？',['保留10人各组，标注限制和复测决定','删除A失败者','写已提升所有玩家留存'],0,'报告实际范围及局限。']]},
 evidence:{name:'作品证据配对',type:'match',intro:'将模拟工作能力与最直接可检查证据配对，避免只写软件名称。',options:['规则表+边界用例','灰盒+路线盲测','源资产+导入截图','运行原型+提交记录','缺陷步骤+回归','计划+验收门槛'],items:[['设计并维护明确功能规则','规则表+边界用例','需要可执行条件和异常。'],['建立布局并观察玩家导航','灰盒+路线盲测','对应布局、动线及行为数据。'],['制作符合规范的三维资产','源资产+导入截图','源文件和实际导入证据。'],['实现可运行交互并追踪变更','运行原型+提交记录','可运行、可定位版本。'],['发现缺陷并验证修复','缺陷步骤+回归','清楚重现与修复证据。'],['组织制作依赖和里程碑','计划+验收门槛','交付门槛而非口号。']]},
 story:{name:'作品集故事线',type:'sort',intro:'将事实组织成能被审阅者复现的作品故事。点击加入，再用上下移动或删除调整；附上实际证据而非虚构结果。',items:[['goal','项目目标与限制'],['why','关键决策与备选方案'],['build','实现过程与个人贡献'],['test','基线测试与失败'],['change','修订与复测证据'],['result','结果、限制、文件链接']],deps:{why:['goal'],build:['why'],test:['build'],change:['test'],result:['change']}},
 timed:{name:'限时设计挑战',type:'timer',seconds:1200,intro:'原创模拟题：低能量雾港的新手经常找不到返航点。按你的目标岗位，提交一个影响明确的小改动方案与最小可验证交付。此题非企业真题。',prompts:['岗位与交付目标','体验问题与可反证假设','方案、工具及最小产出','验收步骤与限制']},
 interview:{name:'面试对练',type:'timer',seconds:120,intro:'请选择问题，启动2分钟计时。回答必须基于真实作品，记录个人负责部分、证据、失败和改进；由同伴互评，不使用AI虚构评分。',questions:['介绍你完成的一个小项目：目标、个人贡献、结果。','说明一次失败测试：你如何定位并修订？','同伴提出不同设计方案时，你如何用证据取舍？','如果一天后必须交付，你会删掉什么、保留什么？'],prompts:['情境与任务','我的行动和具体证据','结果、限制与下一步','同伴评语（自愿填写）']}
};
/* Cycle answer positions in original multiple-choice exercises; correct index follows the permutation. */
for(const d of Object.values(ccLabDefs).filter(x=>x.type==='choice'))d.items=d.items.map(([q,options,answer,why],i)=>{const shift=(i+1)%options.length;return [q,options.slice(shift).concat(options.slice(0,shift)),(answer-shift+options.length)%options.length,why]});
const ccSkillDims=['专业基础','软件工具','作品证据','测试与迭代','沟通表达','跨岗协作'];
const ccSkillWeights=[20,20,25,15,10,10],ccRoutes=['需求匹配','个人兴趣','当前证据','补课负担'];
const ccMazeMap=['S..#...','##.#.#.','...#.#.','.#...#G','.......'];
const ccDirection={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
function ccInit(lab){
 const s={fields:{},log:[],notes:'',complete:false,startedAt:0,feedback:''};
 const type=ccLabDefs[lab].type;
 if(type==='gap'){ccSkillDims.forEach((x,i)=>{s.fields['now'+i]=1;s.fields['goal'+i]=3})}
 if(type==='path'){s.fields.primary='主投岗位';s.fields.secondary='备选岗位';for(let i=0;i<4;i++){s.fields['a'+i]=3;s.fields['b'+i]=3}}
 if(type==='cruise')Object.assign(s,{energy:8,fragments:0,turn:0,ended:false,mode:'A'});
 if(type==='economy')Object.assign(s,{energy:4,ore:0,credits:0,turn:0,level:1,ended:false});
 if(type==='rules')Object.assign(s,{key:false,door:false,claimed:false,reward:0,mode:'A'});
 if(type==='balance')Object.assign(s,{penalty:2,runs:[]});
 if(type==='slice'||type==='check')s.selected=[];
 if(type==='sort')s.order=[];
 if(type==='scene')Object.assign(s,{cells:{0:'start',2:'key',12:'door1',13:'door2',24:'exit'},tool:'wall',fields:{rot1:'0',rot2:'90'}});
 if(type==='git')Object.assign(s,{work:'energy=8',staged:null,commits:[{version:1,text:'energy=8',message:'初始配置'}]});
 if(type==='maze')Object.assign(s,{mode:'A',x:0,y:0,steps:0,blocked:0,backtracks:0,visited:['0,0'],startedAt:0,finishedAt:0,outcome:'等待开始'});
 if(type==='timer')Object.assign(s,{remaining:ccLabDefs[lab].seconds,endAt:0,question:0,finished:false});
 return s
}
function ccLog(s,action,detail){s.log.push({at:new Date().toISOString(),action,detail});if(s.log.length>500)s.log.splice(0,s.log.length-500)}
function ccChooseGrade(lab,s){
 const d=ccLabDefs[lab];let n=0,detail=[];
 if(d.type==='match'){d.items.forEach((x,i)=>{const ok=s.fields['q'+i]===x[1];if(ok)n++;detail.push((i+1)+' '+(ok?'✓':'✗')+' '+x[2])})}
 else{d.items.forEach((x,i)=>{const ok=String(s.fields['q'+i])===String(x[2]);if(ok)n++;detail.push((i+1)+' '+(ok?'✓':'✗')+' '+x[3])})}
 s.complete=n===d.items.length;s.feedback='正确 '+n+'/'+d.items.length+'。 '+detail.join('　');ccLog(s,'核验',s.feedback)
}
function ccCheckOrder(d,s){let errors=[];if(s.order.length!==d.items.length)errors.push('仍有任务未排列');for(const [k,refs] of Object.entries(d.deps)){let i=s.order.indexOf(k);if(i<0)continue;for(const r of refs){if(s.order.indexOf(r)<0||s.order.indexOf(r)>=i)errors.push(d.items.find(x=>x[0]===k)[1]+' 的前置未满足')}}s.complete=!errors.length;s.feedback=errors.length?errors.join('；'):'依赖顺序通过。请补充自己的完成定义和证据。';ccLog(s,'顺序核验',s.feedback)}
function ccMazeAct(s,a){
 if(a==='start'){if(s.startedAt&&!s.finishedAt)return;s.x=0;s.y=0;s.steps=0;s.blocked=0;s.backtracks=0;s.visited=['0,0'];s.startedAt=Date.now();s.finishedAt=0;s.outcome='进行中';s.complete=false;ccLog(s,'开始',s.mode);return}
 if(a==='quit'&&s.startedAt&&!s.finishedAt){s.finishedAt=Date.now();s.outcome='主动退出';ccLog(s,'退出',{steps:s.steps,blocked:s.blocked,elapsed:(s.finishedAt-s.startedAt)/1000});return}
 if(!s.startedAt||s.finishedAt||!ccDirection[a])return;
 const [dx,dy]=ccDirection[a],nx=s.x+dx,ny=s.y+dy;s.steps++;
 if(!ccMazeMap[ny]||!ccMazeMap[ny][nx]||ccMazeMap[ny][nx]==='#'){s.blocked++;ccLog(s,'阻挡',{x:s.x,y:s.y,move:a});return}
 s.x=nx;s.y=ny;const k=nx+','+ny;if(s.visited.includes(k))s.backtracks++;s.visited.push(k);ccLog(s,'移动',{x:nx,y:ny});
 if(ccMazeMap[ny][nx]==='G'){s.finishedAt=Date.now();s.outcome='到达目标';s.complete=true;ccLog(s,'完成',{mode:s.mode,steps:s.steps,blocked:s.blocked,backtracks:s.backtracks,seconds:(s.finishedAt-s.startedAt)/1000})}
}
function ccReach(cells,from,to,closed){const q=[+from],seen=new Set(q);while(q.length){let i=q.shift();if(i===+to)return true;let x=i%5,y=Math.floor(i/5);for(let [dx,dy] of Object.values(ccDirection)){let xx=x+dx,yy=y+dy,j=yy*5+xx;if(xx<0||xx>=5||yy<0||yy>=5||seen.has(j)||cells[j]==='wall'||(closed&&/^door/.test(cells[j]||'')))continue;seen.add(j);q.push(j)}}return false}
function ccAct(lab,s,a,arg=''){
 const d=ccLabDefs[lab],type=d.type;
 if(a==='check'&&['match','choice'].includes(type)){ccChooseGrade(lab,s);return}
 if(a==='check'&&type==='check'){const need=d.items.map((x,i)=>x[1]?String(i):null).filter(x=>x!==null),miss=need.filter(x=>!s.selected.includes(x)),extra=s.selected.filter(x=>!need.includes(x));s.complete=!miss.length&&!extra.length;s.feedback=s.complete?'交接信息合格。可以给另一组独立复现。':'遗漏 '+miss.map(i=>d.items[i][0]).join('、')+'；不必要/不应提交 '+extra.map(i=>d.items[i][0]).join('、');ccLog(s,'交接核验',s.feedback);return}
 if(a==='toggle'&&['slice','check'].includes(type)){s.complete=false;s.feedback='选项已修改，请重新核验。';s.selected=s.selected.includes(arg)?s.selected.filter(x=>x!==arg):[...s.selected,arg];return}
 if(type==='sort'){if(a!=='check'){s.complete=false;s.feedback='顺序已调整，请重新核验。'}if(a==='add'&&!s.order.includes(arg))s.order.push(arg);if(a==='remove')s.order=s.order.filter(x=>x!==arg);if(a==='up'||a==='down'){const i=s.order.indexOf(arg),j=i+(a==='up'?-1:1);if(i>=0&&j>=0&&j<s.order.length)[s.order[i],s.order[j]]=[s.order[j],s.order[i]]}if(a==='check')ccCheckOrder(d,s);return}
 if(type==='gap'||type==='path'){if(a==='check'){s.complete=true;s.feedback='规划已保存。下一步请将分数对应到实际作品证据，而非将其解释成录用概率。';ccLog(s,'规划',s.fields)}return}
 if(type==='cruise'){
  if(a==='mode'){s.mode=arg;s.energy=arg==='B'?10:8;s.fragments=0;s.turn=0;s.ended=false;s.complete=false;ccLog(s,'新一轮',arg);return}if(s.ended)return;
  if(a==='return'){s.ended=true;s.complete=s.fragments>=4&&s.energy>0;s.feedback=s.complete?'带回信标，任务完成。':'提前返航，碎片不足；记录你的取舍。';ccLog(s,'返航',{energy:s.energy,fragments:s.fragments});return}
  if(!['safe','risk','repair'].includes(a))return;s.turn++;if(a==='safe'){s.energy-=1;s.fragments++}if(a==='risk'){let win=[true,false,true,true,false,true][s.turn-1];s.energy-=win?2:3;s.fragments+=win?3:0;s.feedback=win?'冒险成功：+3碎片。':'遭遇风暴，没有碎片。'}if(a==='repair'){s.energy=Math.min(s.mode==='B'?10:8,s.energy+2)}
  if(s.energy<=0||s.turn>=6){s.ended=true;s.complete=s.energy>0&&s.fragments>=4;s.feedback=s.energy<=0?'能量耗尽：失败。':s.complete?'行动窗口结束，自动返航成功。':'行动窗口结束，碎片不足。'}ccLog(s,a,{turn:s.turn,energy:s.energy,fragments:s.fragments});return
 }
 if(type==='economy'){if(s.ended)return;let ok=true;if(a==='gather'&&s.energy>0){s.energy--;s.ore+=s.level+1}else if(a==='refine'&&s.ore>=2){s.ore-=2;s.credits+=3}else if(a==='charge'&&s.credits>=2){s.credits-=2;s.energy+=3}else if(a==='upgrade'&&s.credits>=5&&s.level===1){s.credits-=5;s.level++}else ok=false;if(!ok){s.feedback='资源或升级条件不满足。没有扣除回合。';ccLog(s,'非法行动',a);return}s.turn++;s.feedback='行动完成，观察资源与下一次选择。';if(s.turn===8){s.ended=true;s.complete=s.credits>=8;s.feedback=s.complete?'达到目标，结算成功。':'8回合结束，目标未达成。'}ccLog(s,a,{turn:s.turn,energy:s.energy,ore:s.ore,credits:s.credits,level:s.level});return}
 if(type==='rules'){if(a==='mode'){s.mode=arg;s.key=false;s.door=false;s.claimed=false;s.reward=0;s.complete=false;ccLog(s,'版本切换',arg);return}let msg='';if(a==='key'){s.key=true;msg='取得钥匙。'}if(a==='door'){if(!s.key&&s.mode==='A')msg='禁止：没有钥匙。';else if(!s.door){s.door=true;s.key=false;msg='门打开；钥匙消耗。'}else msg='门已打开。'}if(a==='reward'){if(!s.door)msg='禁止：门未打开。';else if(s.claimed&&s.mode==='A')msg='禁止：已领取。';else{s.claimed=true;s.reward++;msg='奖励 +1。'}}if(a==='reset'){s.key=false;s.door=false;s.claimed=false;s.reward=0;msg='恢复初始状态；历史记录保留。'}s.complete=s.reward===1&&s.mode==='A';s.feedback=msg;ccLog(s,a,{mode:s.mode,key:s.key,door:s.door,reward:s.reward,result:msg});return}
 if(type==='balance'&&a==='run'){const seeds=[.11,.76,.21,.83,.31,.91,.41,.61],p=Number(s.fields.penalty??s.penalty);let values=seeds.map(x=>arg==='安全'?4:arg==='探索'?(x<.6?7:2):x<.5?12:-p);let avg=values.reduce((n,x)=>n+x,0)/8,sd=Math.sqrt(values.reduce((n,x)=>n+(x-avg)**2,0)/8);s.runs.push({route:arg,penalty:p,values,avg,sd});s.complete=new Set(s.runs.map(r=>r.route)).size===3;s.feedback='本轮固定种子结果已追加到对照表。';ccLog(s,'路线实验',s.runs.at(-1));return}
 if(type==='slice'&&a==='check'){const selected=d.cards.filter(x=>s.selected.includes(x[0])),cost=selected.reduce((n,x)=>n+x[2],0),missing=['entry','loop','feedback','end','test'].filter(x=>!s.selected.includes(x)),dependencies=selected.flatMap(x=>x[3].filter(k=>!s.selected.includes(k)).map(k=>x[1]+' 缺 '+k));s.complete=cost<=8&&!missing.length&&!dependencies.length;s.feedback=s.complete?'切片可验收：预算 '+cost+'/8，核心闭环及依赖完整。':'预算 '+cost+'/8；缺核心 '+missing.join('、')+'；依赖 '+dependencies.join('、');ccLog(s,'预算验收',s.feedback);return}
 if(type==='scene'){if(a==='tool')s.tool=arg;if(a==='cell'){s.complete=false;s.feedback='布局已修改，请重新核验。';const i=Number(arg);if(s.tool==='erase'){delete s.cells[i]}else{if(s.tool!=='wall'){for(const k of Object.keys(s.cells))if(s.cells[k]===s.tool)delete s.cells[k]}s.cells[i]=s.tool}}if(a==='check'){const ids=Object.fromEntries(Object.entries(s.cells).map(([i,v])=>[v,i]));let present=['start','key','door1','door2','exit'].every(k=>ids[k]!==undefined);s.complete=present&&ccReach(s.cells,ids.start,ids.key,true)&&ccReach(s.cells,ids.key,ids.exit,false);s.feedback=s.complete?'场景检查通过：入口→钥匙在门关闭时可达；开门后钥匙→出口可达。两门为独立实例。':'检查失败：确保五个对象齐备，且关闭门时可取钥匙、开门后可返回出口。';ccLog(s,'场景检查',s.feedback)}return}
 if(type==='git'){if(a==='edit'){s.work=arg==='bad'?'energy=-5':'energy=10';s.feedback='工作区已修改。'}if(a==='stage'){s.staged=s.work;s.feedback='已暂存当前配置。'}if(a==='commit'){if(s.staged===null){s.feedback='需要先暂存文件。';return}let message=(s.fields.message||'').trim();if(!message){s.feedback='请写提交说明。';return}s.commits.push({version:s.commits.length+1,text:s.staged,message});s.staged=null;s.feedback='提交已创建。'}if(a==='restore'){let c=s.commits[Number(arg)];if(c){s.work=c.text;s.staged=null;s.feedback='模拟工作区恢复为提交 '+c.version+'，历史仍保留。';s.complete=s.commits.length>=2&&s.work==='energy=10'}}ccLog(s,a,{work:s.work,staged:s.staged,commits:s.commits.length});return}
 if(type==='maze'){if(a==='mode'&&(!s.startedAt||s.finishedAt)){s.mode=arg;s.startedAt=0;s.finishedAt=0;s.x=0;s.y=0;s.steps=0;s.blocked=0;s.backtracks=0;s.outcome='等待开始';s.complete=false;ccLog(s,'选择版本',arg)}else ccMazeAct(s,a);return}
 if(type==='metrics'&&a==='check'){let v=[60,40,50],ok=v.map((x,i)=>s.fields['metric'+i]!==undefined&&Math.abs(Number(s.fields['metric'+i])-x)<.01);s.complete=ok.every(Boolean);s.feedback='第1题 '+(ok[0]?'✓':'✗')+' 6/10=60%；第2题 '+(ok[1]?'✓':'✗')+' 4/10=40%；第3题 '+(ok[2]?'✓':'✗')+' 3/6=50%。重复事件不重复计人。';ccLog(s,'指标核验',s.feedback);return}
 if(type==='timer'){if(a==='start'&&!s.endAt&&!s.finished){s.endAt=Date.now()+s.remaining*1000;s.startedAt=Date.now();ccLog(s,'开始计时',s.remaining)}if(a==='pause'&&s.endAt){s.remaining=Math.max(0,Math.ceil((s.endAt-Date.now())/1000));s.endAt=0;ccLog(s,'暂停',s.remaining)}if(a==='finish'){if(s.endAt)s.remaining=Math.max(0,Math.ceil((s.endAt-Date.now())/1000));s.endAt=0;s.finished=true;s.complete=d.prompts.slice(0,3).every((_,i)=>(s.fields['answer'+i]||'').trim());s.feedback=s.complete?'草稿已提交至本机，请同伴按课时验收标准评审。':'草稿已停止。至少补齐前三个证据字段后，再提交。';ccLog(s,'结束',s.remaining)}if(a==='question'){s.question=Number(arg);ccLog(s,'选题',s.question)}return}
}



