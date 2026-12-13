/* 数值策划 / course anchors remain stable */
const numeric227=(()=>{
const role='数值策划', source='https://campus.changyou.com/recruitment/plan.shtml';
const lessons=[["三次探索，能不能修好工位","","01需求卡","读畅游校招的数值岗位职责，试着把“建立数学模型”改写成能用表格回答的问题。","初始零件 0，维修要 30。先猜每次拿 8 件要几次，再把单次产量从 10 改为 8。记录企业原话、你的问题和课堂设定。","前三次只有 24 件。第 4 次才够，耗时从 6 分钟变为 8 分钟，维修后余 2 件。","标明来源与日期。遇到探索失败时如何结算，先列为待确认。"],["用编号查找材料和维修成本","","02查找","打开 Items 和 Repair。两张表分管收入和成本，计算页只读编号。","先把 part_A 的产出改成 8，再把查找编号换为 part_B 和 part_X。最后在 Items 把两个编号改成一样，查看提示。","错误编号不能按 0 件处理。用 COUNTIF 检查命中行数，只有一行才允许 VLOOKUP 取值。","恢复 part_A 的 10 件后回到 3 次。让缺失和重复两种编号都被拦下。"],["把库存变化画成依赖图","","03库存","先写下“上次剩下的、本次拿到的、本次花掉的”。每列只回答其中一个问题。","追踪表中第三轮的 30 件。用连线标出 Items、Repair、期初列和期末列，改为 8 件后再读第四行。","第三轮维修前手上有 30 件，结算后是 0。把产出改成 8，第一次扣除推迟一轮。","每轮都有期初加收入减支出等于期末，下一轮只读上轮期末。"],["分清多跑一趟和每趟变慢","","04用时","从第一次出发计时，到材料首次够用为止。排队和维修动画暂时不计。","固定费用 30，依次比较每次 10 件用 2 分、10 件用 3 分、8 件用 2 分。写明每次只改了哪一列。","第二组要 9 分钟，第三组要 8 分钟。前者仍是三次，后者必须跑四次。","次数向上取整再乘用时，别把 3.75 次当作能操作的结果。"],["先统一攻击、防御和倍率的单位","","05属性","在字典里给每项补单位。攻击和防御用点数，技能倍率是无单位的乘数。","基础 100，装备加 20，先乘 1.2 再减 40。分别去掉装备、把防御调到 200，写出下限生效的位置。","默认结算 104，去掉装备后是 80，防御过高时为 1。先扣防御再乘倍率会得到另一组数。","写出运算顺序和最终取整位置，保留基础值与装备列。"],["反推升到五级要多少经验","","06经验","约定每分钟 20 XP。先按每段 2、3、4、5 分钟设计升级费用，然后固定这组费用。","逐段求 XP，再把实际速率换成 15 与 25。核对总时间，画出两条到达曲线。","四段相加 280 XP。慢速到五级用 18 分 40 秒，快速用 11 分 12 秒。","只改玩家速率，不要连升级需求一起改。"],["同一个终点，哪条曲线更早变强","","07曲线","把第一级放在第 2 行，起点 100，终点 188。比较线性、平方和先快后慢三条曲线。","查看第 5 级和第 6 级。检查 E 到 G 列的相邻差，试着把第 5 级之前的增量从 11 改到 12。","默认第 5 级依次为 132、111.64、144。分段后七次增长平分剩余 44 点。","三列各有 11 次变化，总和都为 88。只改变显示精度。"],["用同一笔预算配两组属性","","08分配","每 1 攻击花 2 点，每 1 防御花 1 点。课堂另定 1 预算点换 5 生命。","先算 25 攻、40 防和 50 生命的总价。再把 5 攻换成 10 防，带回第 5 课看结果。","两版均花 100 预算点。总点数相同，只说明造价一样，还需要比较战斗表现。","把第一组攻击多加 1，能指出超支 2 点的原因。"],["护盾在哪一步扣除","","09顺序","用同一个目标，先看命中开关，再看护盾和生命。未命中时不进入护盾结算。","给目标 30 护盾、100 生命，用 104 点结算。再关闭命中，记录两条路径分别在哪一列结束。","命中时先消耗 30 护盾，余下 74 扣生命，剩 26。未命中时护盾不减少。","再试 104 点护盾，说明没有扣生命和没有命中的区别。"],["同样加十点防御，收益相同吗","","10减伤","固定原始值 144。减法最低 1，比例式保留小数，K 取 100。","读防御 40 的一行，再比较 40 到 50、140 到 150 的变化。确认表里显示的是取整前还是取整后。","防御 40 时，减法为 104，比例为 102.86。越接近下限，两条曲线的变化越值得分开看。","列出两个区间各减少多少点。实验场另有最低伤害和取整规则。"],["把命中和暴击拆成两次判断","","11判定","每 100 次行动预计 80 次命中，其中四分之一暴击。把未命中也放进分母。","将普通和暴击分别定为 100、200。对照一次取样的 20%、55%、25% 三段，检查两版暴击到底差在哪儿。","分两次判定时暴击占所有行动的 20%，期望为 100。一次判定给 25% 暴击，期望变为 105。","概率和为 1。若想保持输出相同，把一次判定的暴击改成 20%，普通改成 60%。"],["五次命中，为什么只隔四段时间","","12时序","把出发时刻定在 0，第一击在 0.4 秒，之后每隔 0.8 秒。","虚拟目标有 460 生命，每次减 100。列出每次命中时刻，单独让一次行动未命中，观察结束时刻。","第 5 击发生在 3.6 秒。若多一次未命中，要等到 4.4 秒。","同时报告从出发和从首击计时的时长，并写明未命中的位置。"],["给三种职业定可比的预算","","13职责","让先锋、术式、守护分配同样的 100 点预算。先明确谁要持续输出，谁负责让同伴存活。","从守护的 45、30、25 开始，挪 10 点给输出。为每人拟两个技能，各写一个可以观察的结果。","支援点数减少后，要看同伴在第几回合需要恢复。预算只能说明改动方向。","检查三份预算都为 100，指标写清观察对象和回合数。"],["强化的固定收益与随机附加值","","14装备","先关掉随机项，以基础 100、装备 20、每级强化加 5 算出二级面板。","让 2、4、6 三种附加值等可能出现。列出最低、最高、均值和强化成本，改动等级后重算。","固定项为 130。随机附加后范围 132 到 136，均值 134。","对照第 25 课的另一套权重，说明均值相等是否代表波动相等。"],["用击中次数画出难度边界","","15边界","固定每次 100 点，目标是恰好第 5 次才完成。倒推哪些整数生命值符合要求。","分别输入 400、401、500、501。先写预测，再用第 12 课的时间口径复核。","401 到 500 都需要 5 次。多 1 点生命只在跨过边界时多等一轮。","在下限和上限各保留一对记录，写清假设为每次都命中。"],["换边以后，胜率还说明什么","","16换边","先看同规格对局的 1000 局记录。两个位置能力相同，同速由左边先动。","把先锋放左边和右边各跑一次。第二次用右边获胜数，另记平局。不要把两行左边胜率直接平均。","同规格测试左边赢 668 局。换边后按角色合并，同一角色赢 668 加 332 局，共 2000 局。","写清角色、位置、种子与样本数。换边合并是诊断方法，不足以证明平衡。"],["玩家收到的钱从哪里来","","17交易","一件制品卖 12 币，手续费 3%。同时记买方、卖方和全镇三笔变化。","先写买方的支出，再算卖方实收。换成零手续费再算一遍。","买方少 12，卖方多 11.64，全镇只少 0.36。两人互换物品没有制造代币。","核对内部转移抵消。全镇日常任务只发给自动居民。"],["来回兑换一次会多出多少","","18兑换","假设 10 币换 2 张券，1 张券能换回 6 币。先画出允许的方向。","从 10 币开始，做一次往返。把回兑价改成 5，再试 11 币起步，把没换出的余额也算上。","原规则一趟净增 2，回兑价改成 5 后剩余的 1 币也没有丢失。","凭证不允许回兑时删掉那条边，别把禁用和零价格混为一谈。"],["用完成订单的次数标价格","","19标尺","每单净得 10 币，5 件材料卖 10 币，升级费用 30 币。","算出买得起升级需要几单，再假定升级后每单多赚 5 币，另算回本单数。","从零开始完成 3 单可以买到升级。升级之后还要再做 6 单才抵回成本。","给两个答案分别标出起点，别把已有收入当作增量。"],["库存为什么涨，谁却依然缺货","","20库存","先看单人每天收入 20、支出 15 的账。再看虚拟小镇 10 天后的库存和缺口。","比较两次日发放不同的实验，记下制品价、缺口和库存。找一个仅靠总量回答不了的问题。","日发放从 4 改为 5，镇上第十天多了 306.64 币，未满足需求仍是 12。","用玩家购买力和原料供应分别提出检验，不能凭高余额断定原因。"],["升级花掉的余钱要不要结转","","21升级","从 0 币起步，三级费用各为 20、30、40。每次净赚 8，没花完的钱留给下一级。","先写累计门槛 20、50、90，再向上取整。将单笔净收入改回 10，复核到达时间。","每笔 8 时，完成第 3、7、12 单后依次升级。第二次升级用的是之前剩下的 4 币加上新赚的收入。","累计订单乘单笔净收入，减累计消耗，结果与余钱一致。"],["别把首通奖励算进每天收入","","22来源","首通额外发 20 币，普通任务每次 10 币，每天两次。材料与货币分列。","写出第一天和第二天的实际收入。算 7 天总额，再比较每天都发首通的错误版本。","第一天 40，之后每天 20。一周共 160。错误版本多发 120。","将普通任务改成每天一次，首通仍只入账一次。"],["十四天里，哪天第一次付不起","","23日账","开局 0 币，常规每天 20，少玩每天 10。先付 15 的日常费用，余额不足时跳过并记缺口。","逐日看期初、发放、实际支出和期末。日常结清后，够钱才升一级，每天至多升一次。","常规第 4 天能付第一笔升级费 20。少玩第一天只有 10，记一次不足，钱留在账上。","每行都能复算。比较第一次缺口和十四天末等级，注明跳过支出的规则。"],["不参加活动也能走到哪里","","24活动","在常规路径的第 3 天加一笔 10 币活动奖励。另一组不参加，其他条件不变。","比较两组升级日期。把第 14 天至少完成两次升级作为本例的核心目标，试着把赠送改为 0。","未参加的一组第 4 天和第 10 天升级。参加的一组提前到第 3 天和第 8 天。","分别写出提前几天以及不参加能否到达。别只比较最终余额。"],["平均都是四件，哪一组更稳","","25权重","仍然只掉 2、4、6 件。先用 1、2、1 三个权重，再试 1、1、1。","分别计算概率、件数乘概率和平方偏差的贡献。把所有权重清零，查看校验。","两套的均值都是 4。前者方差 2，后者是 8/3，单位为件数的平方。","权重和为零必须报错。均值与波动分别下结论。"],["第四次必得，最后一格填什么","","26等待","只看免费任务。前 3 次每次有四分之一机会成功，成功后停止并重置。","分别写下首次成功恰在第 1 到第 4 次的概率。再把普通成功率改成 0 和 1。","前三次都未成功的概率为 0.421875，全部落在第 4 格。平均等待 2.734375 次。","四格和为 1，两个极端下平均等待分别为 4 和 1。"],["让别人复现一次随机掉落","","27抽样","使用随包脚本。先固定种子 12345，记录算法、权重和样本数。","运行 10 次和 1000 次，各用相同种子重放一次。再换个种子，只比较同样本量。","前十条记录应可逐条重现。更多样本的均值仍可能偏离 4，别靠换种子挑好看的结果。","交出脚本、种子、版本和误差。把掉落件数与首次成功等待次数分开统计。"],["每天两次小任务还是一次探索","","28策略","甲每天做两次，每次固定 5 件，每次用 1 分钟。乙每天探索一次用 2 分钟，按 1、2、1 权重拿 2、4、6 件。","从零开始，累计 30 件后立刻升级，扣掉 30 件。连续十四天保留超出部分。记录首次达标和剩余。","甲第三天首次升级，十四天共 140 件，足够升四次，余 20。乙请用脚本的同一条序列复核。","两组每天都用 2 分钟。单个种子的结果不能外推到所有玩家。"],["把经济、成长和战斗放在同一行","","29联动","回到首课。六分钟能探索三次，每次 10 件。修好工位就能装上加 20 的装备。","对照有装备、少跑一次、修好却没装备三行。攻击基础 100，每击间隔 0.8 秒，目标生命 460。","修好并装备需要 4 击，耗时 2.8 秒。少跑一次还差 10 件，需要 5 击，耗时 3.6 秒。","说明维修成功和已经装备是两个条件，不能直接由材料总量推出耗时。"],["日志对不上，先查哪一行","","30事件","打开附带的合成事件。每一行都有版本、事件号、期初、收入、消耗与期末。","先手算一遍，按事件号去重，再运行核对.sql。比较库存差额与相邻两行的衔接。","E2 上报两次，去重后只算一次。E3 维修前 30，花了 30 却报余 2，需要追查。","列出重复和余额异常两类问题。保留原日志，不能直接改成想看到的余额。"],["成本只多一件，影响传到哪一步","","31回归","复制第 29 课的六分钟场景。保持每次 10 件和装备加成不变，只把工位成本从 30 改到 31。","比较能否按时维修、需要几次探索、能否装备和遭遇用时。多给两分钟是另一次复测，单独记录。","六分钟时从正好够变成差 1 件。完成时间由 6 变 8 分钟，六分钟时的遭遇耗时由 2.8 变 3.6 秒。","先检查是否仍符合六分钟的阶段目标，再写出保留或回退的理由。"],["把一条改动交给下一位同事","","32交接","给试玩版本写一页说明。把需求、配置、工作簿、实际结果和回退条件放在同一行。","交给同伴一份空白验收单，或隔天只看配置重算。复现 30 与 31 的差异，再迁移到《雾港探矿》。","探矿每天收入 144，维修支出 24，五天可支配 600。累计升级花 540，剩 60。这里的维修是每日支出。","注明每日维修与一次性工位维修的区别。保留不符合目标的版本与原因。"]];
const names=['需求与配表','经验与成长','判定与时序','职业与换边','经济与库存','十四天账本','概率与抽样','版本与交接'];
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),pad=n=>String(n).padStart(2,'0');
const addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+(t||lessons[n-1][0])+'</a>';
const make=(html='',css='study225 n227')=>{const e=document.createElement('div');e.className=css;e.innerHTML=html;return e};
const csv=rows=>'\ufeff'+rows.map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n');
const job='<a href="'+source+'" rel="noopener" target="_blank">畅游校园招聘 · 游戏数值策划 ↗</a>';
const fields=[
 [['每次零件',10,0,60],['工位成本',30,1,200],['每趟分钟',2,1,12]],
 [['每分钟 XP',20,1,200],['分段前四次各加',11,0,22]],
 [['命中率 %',80,0,100],['命中后暴击 %',25,0,100],['目标生命',460,1,2000],['途中落空次数',0,0,10]],
 [['目标在左时左胜',668,0,1000],['目标在右时左胜',668,0,1000],['装备强化等级',2,0,20]],
 [['制品成交价',12,1,50],['手续费 %',3,0,25],['每券回兑',6,0,12]],
 [['日收入',20,0,60],['日常开支',15,0,50],['第 3 天额外赠送',10,0,100]],
 [['中档权重',2,0,20],['抽样次数',1000,1,10000],['随机种子',12345,0,99999999],['前 3 次成功率 %',25,0,100]],
 [['改版维修成本',31,1,100],['可用分钟',6,2,20],['装备加成',20,0,100]]
];
const aims=[
 '初始没有零件。每趟探索必定成功，修一次就停。把产出从 10 减到 8，先猜多跑几趟。',
 '每级分别需要 40、60、80、100 XP。比较升级用时，再用同一等级查看三条属性曲线。',
 '两次判定题用普通 100、暴击 200。下方计时题单独固定每击 100，落空插在第一击后，首击 0.4 秒，间隔 0.8 秒。',
 '两场各 1000 局，无平局。样本取自同规格预设，种子 12345，同速左边先动。下方另算装备范围，改装备不会重跑对局。',
 '两道独立题。买卖发生在镇内，卖家付手续费。兑换从 10 币换 2 券开始，观察一次往返能否凭空赚钱。',
 '先收后付。日常开支不够就跳过，记一次不足，当天不升级。付清后够钱就升一级，每天至多一次，依次花 20、30、40。比较参加与跳过活动。',
 '免费任务掉落 2、4、6 件，权重是 1、可调值、1。另用一条独立随机序列模拟最多四次必得的等待时间。先用 10 次再试 1000 次。',
 '每两分钟取 10 件。修完工位才装备，基础 100，目标生命 460，首击 0.4 秒，间隔 0.8 秒。只改成本时不要同时延长时间。'
];
function calc(g,x){
 const [a,b,c,d]=x,rows=[],p=(...r)=>rows.push(r),r=v=>Math.round(v*1e6)/1e6;
 if(g===0){
  if(!a)return ['没有产出，无法完成。先检查入口，再讨论耗时。',[]];
  const k=Math.ceil(b/a);p('趟次','分钟','期初','收入','维修前','消耗','期末');for(let i=1;i<=k;i++)p(i,i*c,(i-1)*a,a,i*a,i===k?b:0,i*a-(i===k?b:0));
  return ['需要 '+k+' 趟，耗时 '+k*c+' 分钟，维修后剩 '+(k*a-b)+' 件。',rows]
 }
 if(g===1){
  let xp=0;p('等级','累计 XP','到达分钟','线性','平方','分段');for(let i=0;i<=11;i++){if(i>0&&i<5)xp+=20*(i+1);p(i+1,i<5?xp:'—',i<5?r(xp/a):'—',100+i*8,r(100+88*(i/11)**2),r(100+Math.min(i,4)*b+Math.max(0,i-4)*(88-4*b)/7))}
  return ['五级需要 '+r(280/a)+' 分钟。经验练习到五级结束，属性比较延续到十二级。',rows]
 }
 if(g===2){
  let n=Math.ceil(c/100),last=n+(n>1?d:0),hp=c;p('行动','时刻（秒）','是否命中','剩余生命');
  for(let i=0;i<last;i++){let hit=i===0||i>d;if(hit)hp=Math.max(0,hp-100);p(i+1,r(.4+.8*i),hit?'是':'否',hp)}
  return ['暴击占全部行动 '+r(a*b/100)+'%，期望 '+r(a*(1+b/100))+' 点。固定伤害题历时 '+r(.4+.8*(last-1))+' 秒。',rows]
 }
 if(g===3){
  p('目标位置','左胜','右胜','目标胜','目标胜率');p('左',a,1000-a,a,r(a/10)+'%');p('右',b,1000-b,1000-b,r((1000-b)/10)+'%');
  return ['换边合计 '+r((a+1000-b)/20)+'%。另算装备属性范围为 '+(122+c*5)+' 至 '+(126+c*5)+'。',rows]
 }
 if(g===4){
  let fee=Math.round(a*b)/100;p('账户','变化（币）');p('买方',-a);p('卖方',r(a-fee));p('全镇合计',-fee);
  return ['交易回收 '+fee+' 币。兑换往返净变化 '+(2*c-10)+' 币。',rows]
 }
 if(g===5){
  p('路径','日','期初','收入','赠送','实付','不足','升级费用','期末','已升次数');let msg=[];
  for(let mode of ['不参加','参加']){let bal=0,lv=0,fail=0,dates=[];for(let day=1;day<=14;day++){let before=bal,bonus=mode==='参加'&&day===3?c:0;bal+=a+bonus;let ok=bal>=b;if(ok)bal-=b;else fail++;let price=[20,30,40][lv],up=0;if(ok&&price&&bal>=price){up=price;bal-=up;dates.push(day);lv++}p(mode,day,before,a,bonus,ok?b:0,ok?0:1,up,bal,lv)}
  msg.push(mode+'　升级日 '+(dates.join('、')||'无')+'，不足 '+fail+' 天，完成两次升级'+(lv>=2?'达标':'未达标'))}
  return [msg.join('。'),rows]
 }
 if(g===6){
  function random(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
  let pick=random(c),res=random(c^1234567),sum=0,wait=0,z=d/100,t=1-z,expected=1+t+t*t+t**3;
  p('样本','掉落','首次成功次数','累计平均件数','累计平均等待');
  for(let i=1;i<=b;i++){let v=pick()*(a+2),m=v<1?2:v<1+a?4:6,n=1;while(n<4&&res()>=z)n++;sum+=m;wait+=n;p(i,m,n,r(sum/i),r(wait/i))}
  return ['掉落均值 '+r(sum/b)+' 件，理论 4，理论方差 '+r(8/(a+2))+'。平均等待 '+r(wait/b)+' 次，理论 '+r(expected)+'。',rows]
 }
 p('版本','费用','可探索次数','修好需分钟','是否装备','攻击','命中次数','秒');
 for(let cost of [30,a]){let count=Math.floor(b/2),ok=count*10>=cost,atk=100+(ok?c:0),n=Math.ceil(460/atk);p(rows.length===1?'基准':'改版',cost,count,Math.ceil(cost/10)*2,ok?'是':'否',atk,n,r(.4+(n-1)*.8))}
 return ['相同时间内，遭遇耗时变化 '+r(rows[2][7]-rows[1][7])+' 秒。结果只适用于本页规则。',rows]
}
function offline(g,compute){
 const q=id=>document.getElementById(id),inputs=[...document.querySelectorAll('input')];let rows=[];
 function update(){
  if(inputs.some(i=>!i.checkValidity())){q('result').textContent='请在标明的范围内输入整数。';q('data').replaceChildren();q('save').disabled=true;return}
  const [msg,table]=compute(g,inputs.map(i=>+i.value));rows=table;q('save').disabled=!rows.length;q('result').textContent=msg;
  q('data').innerHTML=rows.length?'<table>'+rows.slice(0,41).map((a,i)=>'<tr>'+a.map(c=>i?'<td>'+c+'</td>':'<th>'+c+'</th>').join('')+'</tr>').join('')+'</table>'+(rows.length>41?'<p>预览前 40 行，导出包含全部样本。</p>':''):''
 }
 q('save').onclick=()=>{let a=document.createElement('a'),list=[inputs.map(i=>i.name),inputs.map(i=>i.value),[],...rows];a.href=URL.createObjectURL(new Blob(['\ufeff'+list.map(row=>row.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='数值练习-'+(g+1)+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)};
 q('reset').onclick=()=>{inputs.forEach(i=>i.value=i.defaultValue);update()};inputs.forEach(i=>i.oninput=update);update()
}
function page(g){
 const input=fields[g].map(([label,start,min,max],i)=>'<label>'+label+'<input id="v'+i+'" name="'+label+'" required type="number" step="1" min="'+min+'" max="'+max+'" value="'+start+'"><small>'+min+' – '+max+'</small></label>').join('');
 const list=lessons.slice(g*4,g*4+4).map(([title,_,tab,begin,act,example,check])=>'<section><small>工作表　'+tab+'</small><h2>'+title+'</h2><p>'+begin+'</p><p>'+act+'</p><details><summary>核对示范</summary><p>'+example+'</p><b>'+check+'</b></details></section>').join('');
 return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>数值策划 · '+names[g]+'</title><style>*{box-sizing:border-box}body{margin:32px auto;padding:0 16px;max-width:950px;color:#f2f5f8;background:#151921;font:16px/1.7 system-ui}section{border-radius:12px;background:#222936;border:1px solid #42506a;padding:18px;margin:14px 0}h1,h2,p{margin:5px 0 12px}h2{font-size:20px}label{display:inline-grid;padding:8px 16px 6px 0}small{color:#aed6ea}input,button{background:#161c28;color:#fff;border:1px solid #8298af;font:inherit;padding:6px 10px;border-radius:6px}input{max-width:155px}button,summary{cursor:pointer}button{margin:8px 8px 8px 0}button:disabled{opacity:.5}#save{background:#ffaf61;color:#1a1621;border:none}a,summary{color:#ffb971}output{display:block;color:#9be1d1;margin:12px 0}.scroll{overflow:auto}table{border-collapse:collapse;width:100%;white-space:nowrap}td,th{padding:7px 10px;text-align:right;border-bottom:1px solid #53647f;font-variant-numeric:tabular-nums}th{color:#a8d1f9}</style><body><small>GAME CAREER LAB　/　数值策划　·　教学数据</small><h1>'+names[g]+'</h1><p>打开 <a href="雾港模型.xlsx">雾港模型.xlsx</a>，先另存副本。橙色是输入，浅绿是公式。可以先在本页试算，两边独立保存，网页关闭前请导出。窄屏上可左右滑动表格。</p>'+
 (!g?'<p>'+job+'　用于练习区分企业职责和课堂假设，招聘是否开放请看原页。</p>':g===6?'<p>运行 <a href="抽样.py">抽样.py</a> 可复现默认随机序列。需要 Python 3。</p>':g===7?'<p>用 SQLite 打开空白练习数据库，执行 <a href="核对.sql">核对.sql</a>。先自己读 <a href="事件.csv">事件.csv</a>，再查错。</p>':'')+
 '<section><h2>先做一组对照</h2><p>'+aims[g]+'</p>'+input+'<output aria-live="polite" id="result"></output><button id="save">导出试算 CSV</button><button id="reset">恢复初始值</button><div class="scroll" id="data"></div></section>'+list+'<script>('+offline.toString()+')('+g+','+calc.toString()+')<\/script></body></html>'
}
const events=[['seq','version','event_id','kind','opening','income','cost','closing'],[1,1,'E1','explore',0,10,0,10],[2,1,'E2','explore',10,20,0,30],[3,1,'E2','explore',10,20,0,30],[4,1,'E3','repair_done',30,0,30,2]];
const sql=`-- SQLite · 仅运行于本地课堂样本。seq 为到达顺序。
WITH log(seq,version,event_id,kind,opening,income,cost,closing) AS (
 VALUES (1,1,'E1','explore',0,10,0,10),
        (2,1,'E2','explore',10,20,0,30),
        (3,1,'E2','explore',10,20,0,30),
        (4,1,'E3','repair_done',30,0,30,2)
), ranked AS (
 SELECT *,count(*) OVER (PARTITION BY version,event_id) AS copies,
 row_number() OVER (PARTITION BY version,event_id ORDER BY seq) AS rn FROM log
), cleaned AS (
 SELECT *,lag(closing) OVER (PARTITION BY version ORDER BY seq) AS previous FROM ranked WHERE rn=1
)
SELECT version,event_id,kind,copies,opening-previous AS gap,
 closing-(opening+income-cost) AS error,
 sum(income-cost) OVER (PARTITION BY version ORDER BY seq) AS expected_balance,closing
FROM cleaned ORDER BY seq;`;
const py=`# Python 3. 同一组参数可与随包网页交叉核对。
def rng(seed):
    while True:
        seed = (1664525 * seed + 1013904223) % (2**32)
        yield seed / (2**32)

def simulate(n, seed=12345, middle=2, success=.25):
    drops, waits = rng(seed), rng(seed ^ 1234567)
    items, turns = [], []
    for i in range(n):
        x = next(drops) * (2 + middle)
        items.append(2 if x < 1 else 4 if x < middle + 1 else 6)
        t = 1
        while t < 4 and next(waits) >= success:
            t += 1
        turns.append(t)
    print(n, seed, [items.count(k) for k in (2,4,6)], sum(items)/n, sum(turns)/n)
    return items

simulate(10)
sample = simulate(1000)
print("天 甲累计 乙累计 乙已升 乙剩余")
for day in range(1,15):
    x = sum(sample[:day])
    print(day, day*10, x, x//30, x%30)
`;
function pack(g){
 let out={'先读我.html':page(g),'雾港模型.xlsx':Uint8Array.from(atob(numericBooks227[g]),c=>c.charCodeAt(0))};
 const table=[['课题','表名','版本','我只改了什么','改前','预计','实测','单位','还有什么不能证明']];
 lessons.slice(4*g,4*g+4).forEach(([title,_,tab])=>table.push([title,tab,'','','','','','','']));
 out['复核记录.csv']=csv(table);if(g===6)out['抽样.py']=py;
 if(g===7){out['核对.sql']=sql;out['事件.csv']=csv(events);out['交接清单.md']='# 版本交接\n\n需求与不做项 ______\n\n工位费用、每次产量和计时起点 ______\n\n证据路径、版本和负责人 ______\n\nV1 → V2 只改 ______\n\n预期、观察和例外 ______\n\n回退条件和复测人 ______\n'}
 return out
}
const css=make('<style>.n227 summary{cursor:pointer}.n227 label,.n227 p,.n227 li{line-height:1.78}.n227-jump{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:8px;margin:12px 0}.n227-jump a,.n227-jump button{text-align:left!important;background:#192637!important;color:#d4e8ff!important;border:1px solid #465b74!important;border-radius:9px!important;padding:11px 12px!important;font-size:14px!important;white-space:normal}.n227-jump button:hover,.n227-jump a:hover{border-color:#f68e4b!important}.n227-mini{margin:10px 0 14px;color:#aecfe3;font-size:14px}.n227 b{color:#ffd19e}.n227-math{background:#142831;color:#c3ebef;border-left:3px solid #66caca;padding:13px 15px;line-height:1.75;margin:12px 0 18px;overflow-wrap:anywhere}.n227-kit button{white-space:normal!important}.v40-lesson[data-n227] :is(.n227-kit,.v202-practice-guide,.gcl-artifacts,#gcl-pane-3){scroll-margin-top:155px}.n227-lab{background:#202c36;color:#e7f7ff;border-radius:8px;padding:12px;line-height:1.7;overflow-wrap:anywhere}.n227-lab b{color:#ffc387}@media(max-width:640px){.v40-lesson[data-n227] h2{font-size:23px!important;line-height:1.45!important}.n227-kit{flex-direction:column;align-items:stretch!important}}</style>');document.head.append(css.firstChild);
function kit(n){
 let g=(n-1)>>2;let d=make('<div><b>'+pad(4*g+1)+'–'+pad(4*g+4)+'　'+names[g]+'</b><small>解压后打开「先读我.html」。工作簿请看「'+lessons[n-1][2]+'」，橙色可改，浅绿是公式。</small></div><button type="button" class="s225-download">下载'+(n===1?'起步包':'课堂材料')+' ↓</button>','study225 material225 n227-kit');
 q('button',d).onclick=()=>v40Download(path224.zip(pack(g)),pad(g+1)+'-雾港数值-'+names[g]+'.zip');return d
}
const checks=[
 '至少几次 = 向上取整（维修成本 ÷ 单次产量）。无产出时先找原因，不能直接做除法。',
 'COUNTIF 先数匹配行，再用 VLOOKUP 精确查找。$ 固定查找范围，复制公式时只有查询编号向下移动。',
 '期末 = 期初 + 本轮获得 − 本轮实际扣除。第三轮是否够用，要看扣除前的库存。',
 '耗时 = 完整探索次数 × 每次分钟。将排队另计，才能区分路线和掉落的问题。',
 '结算 = max(1, round((基础 + 装备) × 倍率 − 防御))。round 表示四舍五入到整数。',
 '累计时间 = 累计 XP ÷ 实际每分钟 XP。设计速率只用来制定费用。',
 '相邻增量 = 本级值 − 上级值。11 次增长的总和恰好等于终点减起点。',
 '折算花费 = 2 × 攻击 + 防御 + 生命 ÷ 5。再从总预算中扣除。',
 '先判命中，再消耗护盾。生命损失不能超过当前生命。',
 '比例结算 = 原始值 × K ÷ (K + 防御)。把 K 设为 100 时，100 防御对应一半原始值。',
 '所有行动中的暴击率 = 命中概率 × 命中条件下的暴击概率。',
 '总秒 = 首击时间 +（所需行动数 − 1）× 间隔。最后一击之后不再计时。',
 '先确认预算守恒，再定义角色在同一场遭遇中可比较的结果。',
 '固定面板 = 基础 + 装备 + 强化等级 × 每级加成。随机项另算分布。',
 '恰好需要 n 击时，(n − 1) × 单次伤害 < 生命 ≤ n × 单次伤害。',
 '合并胜率 =（目标在左时的左胜 + 目标在右时的右胜）÷ 两组总场数。平局留在分母。',
 '全镇净变化 = 系统发放 − 实际回收。买家付出的部分成为卖家收入，手续费离开系统。',
 '回兑后 = 换得凭证 × 每券回兑 + 没换出的余额。',
 '回本订单数 = 向上取整（升级价格 ÷ 每单新增净收益）。增量不为正就无法靠它回本。',
 '累计净投放和守恒误差分开看。前者可以很大，后者在完整账本里应当是零。',
 '到达某一档的订单数 = 向上取整（该档累计费用 ÷ 每笔收入）。',
 '累计收入 = 首次奖励 + 每次普通收入 × 总完成次数。',
 '日末 = 期初 + 收入 + 活动 − 实际日常支出 − 实际升级费用。先付日常，后升档。',
 '对照使用相同日常收入。活动赠送只计一天，记录完成日期和没完成的人。',
 '方差是每种结果与均值之差的平方按概率加权的总和。',
 '第四次成功的概率 = 前三次都失败的概率。成功后下一轮重新计数。',
 '一次复现至少要对齐算法、种子、权重、样本量以及取样顺序。',
 '首次达标日取第一次累计量达到 30 的日期。每次升级只扣一次费用，余量继续积累。',
 '从库存到装备再到遭遇耗时。中间任何一步没有生效，都要保留未装备的结果。',
 '误差 = 上报期末 −（期初 + 收入 − 消耗）。同一事件只应结算一次。',
 '对照一在相同时间下只改成本。对照二再多给两分钟，验证多跑一趟能否恢复。',
 '每条结论都能从工作簿追到版本和输入。超出规则的部分写进待确认项。'
];
function intro(el,n){
 const g=(n-1)>>2,d=document.createElement('details');d.className='study225 n227';
 d.innerHTML='<summary>'+(n===1?'第一周 · 四小时交一张数值需求卡':'学习路线 · '+names[g])+'</summary>'+
 (n===1?'<p>先在招聘页圈出“建立数学模型”。接着把一条需求写成可以复算的数字。</p>'+job+'<div class="n227-jump"><a href="'+v38CourseHref(role,0,0,1)+'">30 分钟　核对一条职责</a><button data-lesson="0">30 分钟　试算 8 件和 10 件</button><button data-lesson="2">60 分钟　填写需求和边界</button><button data-lesson="card">60 分钟　整理需求卡</button><button data-lesson="3">60 分钟　查资料，复核口径</button></div>':'')+
 '<div class="n227-jump">'+names.map((x,i)=>link(4*i+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div><small>先保留你的预测，再看公式。换了课堂情景，先核对成本、时间和单位。</small>';
 d.addEventListener('click',e=>{
 let b=e.target.closest('[data-lesson]');if(!b)return;
 let k=b.dataset.lesson;d.open=false;q('[data-gcl-tab="'+(k==='card'?2:k)+'"]',el)?.click();
 let target=q(k==='card'?'.gcl-artifacts':k==='0'?'.n227-kit':k==='2'?'.v202-practice-guide':'#gcl-pane-3',el);
 if(k==='card'&&target)target.open=true;requestAnimationFrame(()=>target?.scrollIntoView({block:'start'}))
 });
 q('.v40-lesson-head',el)?.after(d)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=lessons[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};
const links=["把数值职责改成一个能测量的目标，例如几分钟能修好工位。","用一条带正文的数值岗位作证据，分别抄下职责与工具要求。","用一张能复算的表和一个写不出的公式标记自己的起点。","同时看经济与战斗两个方向，圈出都需要的验证能力。","比较第三次与第四次回城时的感受，先记录等待，再问玩家是否接受。","把探索、入账、维修、再出发画成循环，特别标出维修是否重复发生。","给每条判定写出一个无法继续执行的条件。","同样是发奖励，首通和重复通关会怎样影响下一次选择？","在预制作时先确定探索时长，避免上线前才发现材料门槛超时。","用一个倒计时和一列库存模拟一轮，先确认时间与资源能否对齐。","选择四击与五击的边界，做出可以重复演示的短片段。","把模型、配置与验收拆成三个交接日，明确谁来复算。","标出资源的持有者，以及哪次操作会改变数量。","检查导入前后的资源编号，故意换成一个不存在的编号试试。","保留旧配置，再改动一件成本。用差异表定位受影响字段。","用一条公式说明变量由谁提供、在哪一步验证。","写下怎样的分布结果会让你怀疑权重表有误。","先看同一角色换边后的结果，再请试玩者描述先后手。","统计一次抽样前，先把重复用户与重复事件分开。","同一份初始库存只改变费用，再记录首次够用的时间。","把一条配表职责与自己提交的可复算样表对应起来。","把失效版本也留下，方便说明为什么回退。","限时解释多一件费用如何影响后续体验。","准备一个追问，为什么均值相同的两种奖励会有不同体验？","在简报里补上时间预算、材料来源与完成条件。","从状态转移中寻找库存变化，标出写入顺序。","给不足提示留出数量和下一步去向，看看玩家会不会误解。","把“等太久”改写成可以对照的两组探索耗时。","测试场景里用一个目标观察护盾和生命的扣除顺序。","触发探索事件时按物品编号查表，查不到就停。","修改参数后重开同一场景，回归时只留一个变量。","把事件字段和异常例子一起交给程序同学。"];
const basic=[[1,1,32,32,4,3,9,22,4,3,15,32,3,2,31,32,25,16,30,31,32,31,31,14],[1,3,20,4,9,2,31,30]];
let visit=null;
function mount(el,n){
 const [title,,tab,begin,op,model,check]=lessons[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),head=q('.v40-lesson-head h2',el);
 const set=(s,text,p=el)=>{let node=q(s,p);if(node)node.textContent=text};
 el.dataset.n227=n;
 if(head){let orig=head.textContent;head.textContent=title;let f=document.createElement('details');f.className='n227-mini';f.innerHTML='<summary>原课题与双语术语</summary>';f.append(orig);head.after(f)}
 intro(el,n);
 if(goal){const jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));
 let demo=q('.v202-worked-example',el);
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);
 demo?.after(make('<b>怎么复算</b>　'+checks[n-1],'n227-math'));
 set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 if(n===1)q('.n227-kit',el)?.after(make('<b>从校招职责练习建模</b><p>'+job+'。在游戏数值策划项下找到「建立数学模型，推导数值，配置数值组各项表格」。这条职责来自企业，30 件和 6 分钟是课堂约定。</p>'));
 let grid=q('.v53-case-grid',el);
 if(grid){let more=all(':scope>article',grid).slice(1);if(more.length){let f=document.createElement('details');f.className='more225';f.innerHTML='<summary>展开其他对照案例</summary><div class="v53-case-grid"></div>';f.lastElementChild.append(...more);grid.after(f);grid.classList.add('lead225')}}
 if(!guide)return;
 set('h3','本次操作 · '+tab,guide);q('h3',guide)?.after(kit(n));if(n===1)q('.n227-kit',guide)?.after(make(job+'　进入「游戏数值策划」，查阅建模和配表职责。','n227-math'));set('h4','先写下你的预测',guide);set('h4 + p',begin,guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent='使用支持 XLSX 公式的表格软件。'+(n===27||n===28?'浏览器可直接试算，进阶运行随包的 Python 3 脚本。':n===30?'基础练习对照「事件.csv」，进阶在本地 SQLite 执行「核对.sql」。':'第一次做先看「'+tab+'」。保留原表，改动只放在副本。');
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){
 const prep={1:'打开 01需求卡，先填来源和日期，再写一句你希望玩家什么时候能修好工位。',2:'先在样表里找到 Items 与 Repair。通读 02查找 中的公式，再用空白表从头搭一遍。',7:'工作簿已放好 A 到 H 列。H2 管前四次的增量，请在副本另建一列试算。',16:'读表里的同规格样本，先猜同样属性下哪个位置先动，再试换边。',23:'工作簿把常规和少玩各列十四天。第 2 至 15 行为常规，第 16 至 29 行为少玩。',27:'先用离线页默认参数。若装有 Python 3，在解压目录运行 python 抽样.py，比较脚本结果。',30:'工作表按到达顺序展示原始记录。先圈出重复的事件编号，保留第一次出现的行。',31:'先核对「29联动」第一行，再打开「31回归」。两表独立，请把相同输入抄到两表后再比较。'};
 if(prep[n])set('p',prep[n],li[0]);set('p',op,li[1]);set('.w222-extra',check,li[2]);
 if(n===1)set('p','在需求卡里分别写下企业要求、课堂假设、运行结果和待确认事项。再用第 4 趟的余额做一次反算。',li[2]);
 if(n===7)set('p','把解锁条件设成达到 140，标出三种曲线各自第一次到达的等级。保留工作表里未取整的原值。',li[2]);
 }
 if(n<32){let after=q('.v202-finish',guide);if(after)after.innerHTML='下一课　'+link(n+1,lessons[n][0]+' →')}
 for(let b of all(':scope>button',guide))if(b.textContent.includes('CSV')||b.classList.contains('w222-save'))b.remove();
 set(':scope>.career-source','练习表记录你的判断，工作簿保留计算。引用数据时请注明来源，区分教学参数与实测数据。',guide);
 const buttons=make('<button class="secondary">下载本课复核表</button><button class="secondary">下载步骤与参考</button>','actions225');
 buttons.firstChild.onclick=()=>v40Download(new Blob([csv([['课题','工作表','配置版本','变量和单位','初始值','变化后','我的预测','实测结果','差异原因','证据'],[title,tab,'','','','','','','','']])],{type:'text/csv;charset=utf-8'}),tab+'-复核.csv');
 buttons.lastChild.onclick=()=>v40Download(new Blob([csv([['课题','问题','操作','例子','复核','复算'],[title,begin,op,model,check,checks[n-1]],['资料','原文地址'],...(n===1?[['畅游校招',source]]:[]),...all('.w222-compare a',guide).map(a=>[a.innerText||a.textContent,a.href])])],{type:'text/csv;charset=utf-8'}),tab+'-步骤.csv');
 guide.append(buttons)
}
v40MountLecture=function(root,t,s,m,l,lab=''){
 const el=main(root,t,s,m,l,lab);if(!el||t.name!==role)return el;const n=m*4+l+1;
 if(s===2&&lessons[n-1]){mount(el,n);if(el.isConnected)visit=null}
 else if(basic[s]?.[n-1]){let a=basic[s][n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>用到数值设计时</b>　'+links[(s===0?0:24)+n-1]+' '+link(a,'专项 '+pad(a)+' · '+lessons[a-1][0]+' →')))}
 if(s===2){for(let a of all('.n227-jump a,.p224-back a',el))if(a.hash.includes('~study~0~')||a.hash.includes('~study~1~'))a.addEventListener('click',ev=>{if(!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey)visit={target:a.hash,n}})}else if(visit?.target===v38CourseHref(role,s,m,l)&&!q('.return225',el)){q('.gcl-tabs',el)?.before(make(link(visit.n,'← 回到「'+lessons[visit.n-1][0]+'」'),'return225'))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let heading=q('.v209-cra-heading h3',target);if(heading)heading.textContent='先练这一步';let plan=all('.v209-cra-grid li a',target).find(a=>a.hash===addr(1));if(plan){plan.textContent=lessons[0][0];
 if(q('#cra31-weekly')?.value==='4'){let p=q('p',plan.closest('article'));if(p)p.textContent='30 分看岗位，30 分试算，1 小时填表，1 小时写卡，1 小时复核。'}}
 if(plan||!q('.v209-cra-grid',target))target.prepend(make('<b>第一张数值需求卡</b><p>少发两件零件，会多花多少时间？先看校招建模职责，再做一组对照。'+link(1,'开始第一周 →')+'</p>'));
 return r
};
const draw=dbList27;
dbList27=function(selector,...args){
 const ret=draw(selector,...args);
 if(selector==='#v4-jd-list'){
 q('#n227-jd')?.remove();let list=q(selector);
 if(list&&q('#v207-jd-role')?.value===role&&q('#v4-jd-tier')?.selectedOptions[0]?.text==='实习'&&list.textContent.includes('标题直接匹配 0 条')){
 let tip=make('<b>用哪条职责做作业？</b><p>这次没有直接匹配的实习标题。可以借校招的建模职责练手，引用时保留校招标识。'+job+'</p><button class="secondary">改看校招</button>');tip.id='n227-jd';list.prepend(tip);q('button',tip).onclick=()=>{let e=q('#v4-jd-tier');e.selectedIndex=Array.from(e.options).findIndex(o=>o.text==='校招');e.dispatchEvent(new Event('change',{bubbles:true}))}
 }}return ret
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 数值需求卡 →';let p=q('p',sel.parentElement);if(p)p.textContent='每趟少拿两件零件，修好工位要多等几分钟？先猜一次，再用表格核对。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#n227-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>先看原题岗位</b><p>筛选会包含涉及数值的相邻题目。三消障碍物题属于关卡设计，练习时可以量化消除步数，引用时保留原题类型。</p>':'<b>从工位到《雾港探矿》</b><p>课上修好一次就停。模拟题每天都要扣维修费，先在纸上分开收入、日常支出与升级。到「星港远征」再加职业和资源列。</p>'+link(23,'复习日账')+'　'+link(26,'复习保底')+'　'+link(32,'做完再核对'));
 x.id='n227-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name!=='courses')visit=null;if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.n227||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.n227='1';a.href=addr(1);a.textContent='试算三趟探索 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='把每次能拿到的零件从 10 改为 8，猜一猜多久才能凑齐 30 件。你喜欢先提出假设再用表格核对吗？'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}
 if(name==='reports')q('#app h1')?.after(make('<details><summary>数值策划 · 从工作表复算到导出</summary><p>下载四课材料，解压后打开「先读我.html」。网页试算与工作簿互相独立。先写预测，另存工作簿，改橙色列，核对浅绿公式。第七组带随机抽样脚本，第八组带 SQLite 样例。请保留种子、样本数、版本和计时起点。</p>'+link(1,'打开第一周 →')+'</details>'))
 if(name==='experiments'){
 const id=location.hash.split('/')[1],guide=q('.v203-lab-first');
 if(guide&&id==='numeric-arena')guide.innerHTML='<summary>入门任务 · 同样的属性，为什么左边更常赢？</summary><p>选「同规格对照」，保留种子 12345，样本选 1000。点「运行选定对局」，看看同速时谁先动。接着看换边合计。再把一个角色的基础行动值提高 2，重开后重跑。记录两版左右位置、胜局、平局和平均回合。</p>';
 if(guide&&id==='economy')guide.innerHTML='<summary>入门任务 · 镇里钱更多，缺货就会消失吗？</summary><p>先采集、加工、出售，看看手续费去了哪里。再重置小镇，保持 36 位居民，跑十天，记录 A。只改每日任务发放 4 → 5，重置后同样跑十天，记录 B。两次都不做手动交易。比较期末总币、制品库存和当日缺口。</p>';
 }
};
v204LabManifest.n153Mount=['numeric-arena-core-v227.js?v=227','numeric-arena-ui-v227.js?v=227'];
v204LabManifest.e154Mount=['economy-sandbox-v154-core.js?v=20261210-154','economy-ui-v227.js?v=227'];
return {lessons,pack,calc,addr}
})();
