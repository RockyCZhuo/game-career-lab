const qa246=(()=>{const role='QA测试',data=[["把维修规则拆成可观察的结果（Test Basis）","","门锁着，你手里有 5 个零件。先写下按一次维修后门和背包各是什么样，再开测试台。","选 R0，分别输入 4、5、6，每轮点新局再维修。用两列记下门和余量，保留最初的预测。","4 件时门应关着，4 件都在。只录「提示缺料」会漏掉后台扣料的可能。","5 件应当刚好够用。若显示与预期不同，抄下版本和实际值，别改原来的预期。","规则、起始件数、预期门、预期余量、实测","不足、4、关、4、R0 关且余4","测试依据","用来判断结果对错的需求、约定或其他资料叫测试依据。门开是进度，扣料是成本。二者需要分别核实，否则一次看似成功的操作也可能让玩家白白损失资源。","门与库存的需求表"],["哪些玩家会被卡住（Product Risk）","","假定这一关只能捡到 5 件，出口只有一扇门。把刚才 5 件那一行单独圈出。","另设一张还有第 6 件的地图。比较两种地图的 R0 结果，给关卡同学写一条核对请求。","补给点能绕开故障，却救不了已拿完全部零件的存档。","写清谁会受影响、还能做什么、地图条件由谁确认。不要编造玩家占比。","情境、后果、绕行、待确认","总共5件、无法过关、未找到、关卡核对总量","产品风险","产品风险指功能出错后对使用者或业务造成损害的可能性及其影响。能否绕路要结合地图资源来判断，单看维修台没有答案。","风险与地图条件清单"],["给每条规则找一次验证（Requirements Coverage）","","在纸上写三行，缺料不扣、够料开门、已开不再扣。","把 4、5、6 贴进前两行。再加 10 件连续维修两次，将它连到第三行。","三种输入都只按一次，仍有一条规则未试。","按实际执行过的规则数除以 3。执行过且失败也算覆盖，结果另列。","规则、用例、是否执行、结果","已开不扣、10件连按、否、待测","需求覆盖","需求覆盖表示约定范围内哪些需求已经被用例或执行记录触及。请在表头写明采用设计还是执行口径，否则两位同学会报出不同数字。","规则与用例对照表"],["写下可以判定的验收条件（Acceptance Criteria）","","请同学只读「开门后不能重复维修」，问他第二次要看哪两个值。","起始 10 件，第一次余 5 且门开。第二次操作前后各记一行，补上可接受的返回状态。","第二次可以提示已完成。若库存从 5 变 0，即使门一直开着也应失败。","把数量改成 5 连按一次，解释为什么单看余量可能错过问题。","前置、动作、门、剩余、状态","已开余5、再按、开、5、已完成","验收条件","验收条件是团队认可、可以据以判断交付是否合格的具体条件。先约定哪些状态必须不变，再讨论提示的措辞。","双次维修验收单"],["按行为划分输入（Equivalence Partitioning）","","训练台只接受 0 到 99 的整数。把 4、6、空白、负数分别写在卡片上。","按期望行为分组。首次维修试 4 和 6，清空输入再新开一局。另试超上限和小数。","空白需要纠正输入。库存为 0 却是合法存档，维修结果应为缺料。","每组至少有一条记录。若测试的是第二次维修，要另列门的前置状态。","分组、代表值、预期、证据","合法但不足、0、缺料、关门余0","等价划分","等价划分把预期按相同方式处理的数据归入同组。先固定初始状态，才有理由用一个成员代表其他成员。","输入分组卡"],["差一个零件会怎样（Boundary Value Analysis）","","先猜一猜，若程序错把「至少五件」写成「超过五件」，哪个存档能看出差别？","在同一版上重开三局，顺次试 4、5、6。换 R1 复做，把不同的格子标出来。","4 和 6 在两条规则下结论一致。只有 5 正好落在争议点。","将 0 和 99 另列为合法输入端点，别把它们和维修门槛混在一起。","构建、输入、预期余额、实测余额、判定","R0、5、0、5、失败","边界值分析","边界值分析检查有序输入的分界及邻近取值。一个等号就能改变分界点的行为，正常走通一局很容易漏掉它。","两版边界表"],["把开门前后画成状态图（State Transition Testing）","","先画关、开两个圈，把第一次成功的箭头从关连到开。","再画缺料留在关和重复操作留在开的两条回环。用 R1 的 10 件连续两次给回环标注库存。","两条回环看起来相似，但关门时可能缺料，开门时已经没有消费理由。","每条箭头注明起点、条件、动作和终点。标出门正确而库存错误的箭头。","起点、事件、终点、预期变化","已开、再次维修、已开、不扣料","状态转换","状态转换描述系统收到事件后从一个状态进入另一个状态的过程。终点与起点相同也值得验证，因为背包等关联数据仍可能变化。","带库存注释的状态图"],["十分钟先测什么（Test Prioritization）","","假设新包十分钟后要交给关卡组。一次开局和记录用两分钟，最后两分钟用来汇报。","从前面选四次开局排序。把刚好够、重复操作和一组拒绝条件排进去，给未测项写补测时间。","先验 5 件能排查卡关。若改动集中在存档恢复，可以提前检查恢复后的连按。","四轮加汇报不超过十分钟。分别写谁测、先测哪条、哪条留到下一轮。","顺序、条件、耗时、理由","1、5件、2分钟、唯一出口","测试优先级","测试优先级决定有限时间先验证哪些对象。改动范围、失败代价与执行成本都会影响它。","十分钟执行单"],["找到能稳定重现问题的最短操作（Bug Reproduction）","","在 R1 用 10 件连按两次。先单独拿掉第二次，再把起始库存换成 9。","恢复最初条件，每次重新开局，独立复做三次。分别记条件和是否多扣。","9 件首次余 4，余额不足以再次消费。10 件恰好让隐藏的第二次扣料显现。","写下成功复现次数和尝试次数。只改变一个条件后不出现，也是一条有用记录。","版本、初始、动作、复现次数","R1、10、连续维修两次、3次中3次","最小复现步骤","最小复现步骤是仍能触发指定现象的一组精简操作。删掉触发条件会让问题消失，删掉无关绕路则有助于别人定位。","复现与反例记录"],["让同学照着报告重现（Steps to Reproduce）","","先看标题「开门有问题」。把它改成程序同学一眼能选对版本和存档的句子。","按新局、第一次、第二次列三行。把第二次的期望和实际分开。遮住结果，请同学或隔天自己照做。","标题可写「R1 已开门后再按维修，余量从 5 降到 0」。正文补上首次库存为 10。","另一人无需猜初始值。把推测的原因放在附注，删掉没有证据的断言。","版本、步骤、期望、实际","R1、已开再按、余5、余0","复现步骤","复现步骤是别人可以依次执行并观察问题的动作说明。先说清新局条件，再写第一次从哪里开始偏离预期。","可转交的缺陷单"],["把屏幕变化对到日志行（Evidence Capture）","","清空记录，在 R1 做一次 10 件双击，停在第二次扣料之后。","导出操作记录，按局号和步号找出最后两行。截图要带版本和余量，能录屏时标明第二次按下的时间。","画面上门仍然开着。日志里的前值 5 和后值 0 才说明资源发生了变化。","同一局、相邻两步、同一版本。只留课堂数据，交接前检查附件能否打开。","局号、步号、前值、后值、附件","1、2、5、0、操作记录","证据采集","证据采集是保存足以核查问题的输入、环境与观察结果。录像可以看见动作，日志补上画面中不易辨认的数值变化。","带步号的日志与截图"],["卡关和损失怎么定级（Defect Severity）","","比较两份报告，唯一出口开不了，以及已开门后多扣 5 件。","假设材料不可恢复，再假设出门即可补给。分别写影响、绕行和建议处理时间。","唯一出口被锁且没有补给时可判阻断。多扣料若让下个任务无法完成，也可能同样严重。","标明采用课堂分级。每条级别给出依据，修复日期另列交给负责人确认。","现象、影响、绕行、建议","唯一出口锁死、无法推进、无、先阻断交付","严重度","严重度衡量缺陷发生后造成的损害。要排定修复先后，还得考虑多少人会遇到、何时上线以及修复成本。","缺陷分级单"],["给新构建排一轮测试（Test Plan）","","R1 声称修好了刚好 5 件无法开门。先问提交者动了判断还是整个扣料流程。","列出构建号、必须先通的用例和停止条件。先验 5 件，再查缺料和重复，把结果交给关卡与程序。","若基本操作打不开，后续用例先记阻塞，并单列原因。","计划里能找到测试人、样本来源、时间、交接人，以及未完成时怎么处理。","构建、入口、停止条件、复测范围","R1、5件开门、无法启动、4件和10件连按","测试计划","测试计划说明本轮要验证的范围、人员、条件和判断办法。接手的人据此知道先检查什么，什么时候该退回版本。","一轮构建测试计划"],["跑完关键用例并保留失败（Test Execution）","","先手动跑 R1 的 4、5 和 10 件连按，分别做三次新局。","点批量对照。把同一输入的结果与手测并排，没开始的标待测，因前置失败无法继续的标阻塞。","10 件第一次成功，第二次也要看。只截第一步就会把整条用例记成通过。","给每个失败附一个构建号和用例号。手工记录与自动报告分开保留。","用例、动作数、结果、备注","双次10件、2、失败、第二次多扣","测试执行","测试执行指在指定环境下落实用例、观察实际行为并与预期比较。按下按钮只是开始，还要记录判定和证据。","关键用例执行表"],["修复确认后再查相邻流程（Confirmation and Regression）","","用 R0 的 5 件失败记录回到 R1，照原步骤做一次。","在 R1 加跑 10 件连按，再对 R2 重跑两条。另用冷链实验对照 Q-04 和检查点恢复。","5 件恢复正常能关闭原问题。第二次扣料必须另开一条，不能用同一枚通过标记概括。","分两栏写原问题是否修复、相邻流程是否退化。给新故障留下复现条件。","候选、确认、回归、建议","R1、5件通过、连按失败、暂缓","确认测试与回归测试","确认测试重做原先失败的操作，回归测试寻找改动对其他行为造成的不良影响。两项检查回答不同问题。","修复和回归对照表"],["去掉重复记录并追查漏测（Coverage Gap）","","给 10 件连按的记录复制一行，再另记 9 件没有多扣。","按构建、输入和动作找重复执行，再按需求检查缺口。试着删去所有重复操作，看第三条规则还剩哪些证据。","两次相同失败是两次观察。是否同一个缺陷还要看复现条件和修复记录。","保留原始次数，另报独立用例数与完全未触及的规则。","原始记录、不同条件、未测规则、补测","3、2、缺料拒绝、4件开局","覆盖缺口","覆盖缺口是计划要求验证而尚无足够证据的部分。把失败行去重之后，回到规则表才能发现没有运行过的情形。","缺口与补测清单"],["故意写错一次预期（Assertion）","","选 R2，输入 5。先把预测余量改为 1，再开局维修一次。","查看差异，保留失败记录。把预测改回 0，在新局复做。比较只检查门与同时检查余量的区别。","门已经开了，预期余 1 而实际余 0。此时错的是我们给的预期。","只有错误预期会被检出、正确预期能通过，才把这项检查加到批量表。","条件、预期、实际、判定","R2首次5件、1、0、预期写错","断言","断言是程序对某个可核对条件的明确判断。把预期直接抄自实际结果，再漂亮的通过率也失去了判断依据。","一次故意失败和修正记录"],["检查本地输入与返回值（Interface Contract）","","找到包里「接口样本」的四行请求。约定 count 要传整数，不能把字符串当成数量。","运行接口样本，把 5、字符串「5」、缺字段和负数的返回状态并列。核对拒绝后有没有写入存档。","数值 5 可以开门。带引号的 5 在这里必须被拒绝，界面输入框的文字会先做转换。","比较输入类型、结果码和写入标记。仅用本地样本。","输入、类型、结果、写入","缺少count、未定义、INVALID、否","接口契约","接口契约规定调用双方认可的字段、类型、返回结果和副作用。界面接受的文本与函数实际收到的数据可能不同。","接口与存档检查表"],["批量执行时隔离每个新局（Test Isolation）","","先猜哪两条用例需要连续操作。点批量对照，保留第一份结果。","切换反序再跑一次。按版本和用例号对齐两份记录，不按显示行号比较。","10 件第二次维修必须沿用第一次的门状态。下一条 4 件用例必须另开新局。","两轮同一编号的结果应一致，检查两步都在一条记录内。","编号、顺序、逆序、是否一致","R1 T6、失败、失败、一致","测试隔离","测试隔离要求一条用例留下的状态不改变另一条的结果。要测连续动作，就把两步留在同一个用例里。","正序与反序报告"],["追到第一处不一致（Failure Triage）","","在批量结果中找到 R1 的 T6。展开轨迹，从第一步向后查。","对照 R2 同编号，确定最早相异的门或库存。回到单局复做，核对需求与预期有没有写错。","两版首次都余 5。第二次 R1 余 0，R2 余 5，值得交给负责重复交互的同学。","附上失败行和对照行。只写可见差异，根因留待查代码。","用例、首个差异、复做、转交","R1 T6、第2步余0、一致、交互程序","失败分流","失败分流是根据证据判断该先查产品、测试数据、环境还是检查脚本。先保留原始失败，再尝试重跑。","首个差异定位单"],["通过率的分母是什么（Pass Rate）","","一版计划跑 8 条。假定只做了前 4 条，剩下 4 条还没开始。","数出已执行、通过、失败。分别算执行进度和已执行通过率，再用全量报告核实。","若 4 条全过，进度为 4/8，通过率为 4/4。两项数字可以同时成立。","没有执行时写暂无结果。把待测和失败留在不同列。","计划、执行、通过、进度、通过率","8、4、4、50%、100%","通过率","通过率是在明确统计范围内通过的用例占比。本课分母用已执行且有结果的用例，未执行的数量另行报告。","带口径的质量表"],["新失败和旧失败分开数（Failure Trend）","","用相同的八条用例跑三个版本。按编号圈出由红转绿和由绿转红的格子。","分别列持续失败、新增失败、已恢复。再用共同初始状态检查同类现象能否归入一份缺陷单。","5 件首次和 5 件连按可能都被同一个边界条件影响。两条失败并不能确定有两个根因。","若某一版没跑过该条，标不可比。给每个变化附编号。","相邻版本、用例、变化、处理","R0到R1、T3、失败转通过、核对5件","失败趋势","失败趋势是同一组可比测试在多个版本间的结果变化。只看失败总数可能忽略旧问题消失时出现的新问题。","三版变化表"],["为发布会准备一条建议（Release Risk）","","先写下 R2 的功能结果。再到性能实验选低配手机，试按屏幕方向键。","保留原方案，改为兼容触控和键盘再试。区分输入、帧耗时和内存，写下哪些还得用真机确认。","冷链和维修台是两套独立练习。即使功能样本全过，仍没有证据证明目标机型运行正常。","建议注明对象、条件、剩余风险、补测人和下一次判断时间。模型值必须单独标记。","对象、已知、缺口、建议","R2、八条执行、未试真机、补测后再定","发布风险","发布风险是版本交付后仍可能影响使用者的未解决问题或未知情况。测试人员提供证据和建议，最终决定由项目负责人作出。","发布建议与补测单"],["让接班人复做一条结论（Test Completion Report）","","假设明天由另一位同学接手，先告诉他拿哪个版本、哪条记录开始。","把范围、结果、风险和待办写成一页。附批量导出、一次手动复现和未覆盖项。请对方从 10 件存档复做。","开头可以写「R1 在开门后再按会多扣，R2 的 T6 未复现。旧存档升级尚待验证。」","删掉所有找不到证据的结论。用组队邀请题练一次同样的交接，另起一张表。","结论、证据、未测、负责人","重复扣料已复查、R2 T6、旧档迁移、存档测试","测试总结","测试总结记录本轮范围、实际完成情况、偏差与遗留风险。读者顺着一个编号找到输入和原始结果，比读一串孤立数字更有用。","可复查的一页总结"]],jd='https://career.paradoxplaza.com/jobs/8553091-qa-internship-1st-half-2027',jj='https://www.nowcoder.com/jobs/detail/466841',
names='需求与风险 用例与状态 缺陷与证据 确认与回归 自动化与定位 质量与发布'.split(' '),refs=[
['GameRes · 中小团队的单机测试','https://www.gameres.com/862263.html','把文章中会中断进度的问题换成唯一出口打不开。关卡同学还要提供哪条信息？'],
['ISTQB · 基础大纲第 4 章','https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf','参照 4.2 的等价划分、边界和状态转换，解释为什么还要试开门后的按钮。'],
['Chromium · 如何报告问题','https://www.chromium.org/for-testers/bug-reporting-guidelines/','请留意可重复步骤、版本与预期。删掉其中一项，接手的人最先会追问什么？'],
['Epic · 自动化测试框架','https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine','查找 Smoke 和独立执行的建议。启动与功能回归分别需要哪些检查？'],
['Python · unittest','https://docs.python.org/zh-cn/3/library/unittest.html','先找 assertEqual，再看 setUp。哪一步保证每条用例拿到新存档？'],
['Android · 游戏性能分析','https://developer.android.com/games/optimize/gameperformance','查找真机分析工具。要验证低配机卡顿，实验场不能提供哪些实机数据？'],
['Epic · 运行测试与报告','https://dev.epicgames.com/documentation/en-us/unreal-engine/run-automation-tests-in-unreal-engine','找出指定测试和保留报告的步骤。'],
['Android · Netmarble 性能案例','https://developer.android.com/android-performance-analyzer/case-study/netmarble-perf-analyzer','对比真机采样与课堂模型。']],
sources=[refs[0],refs[1],refs[2]],moreRefs=Object.fromEntries([1,2,3,1,4,0,3,0,1,0,6,0,1,6,1,2,3,1,6,2,1,6,7,0].map((k,i)=>[i+1,refs[k]])),
brief='先看游戏团队怎么判断影响，再选测试方法，最后找一份别人能复做的报告。',
how=['先看门，再看背包。输入 5 后点新局，写好预测才按维修。','用 4、5、6 分别开局。要查重复扣料，用 10 件在同一局按两次。','清空记录，重开一局。保存操作记录，附第二次扣料的截图。','运行三版对照，用编号找出刚修好和刚出现的失败。','先试错误预期，再做接口检查和反序复跑。','导出本次对照。另从互动实验打开性能测试，补一条未覆盖的设备风险。'];
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}


function repair246(){
const q=id=>document.getElementById(id),put=(id,v)=>q(id).textContent=v,on=(id,f)=>q(id).onclick=f,log=[],valid=n=>Number.isInteger(n)&&n>=0&&n<=99;
let round=0,s,results=[];
function repair(b,s){
 if(s.open&&b!==1)return 'DONE';
 if(s.open&&s.n<5)return 'DONE';
 if(s.n<(b===0?6:5))return 'LOW';
 s.n-=5;s.open=true;return 'OK'
}
function fresh(){
 let n=q('stock').valueAsNumber;s=null;q('hit').disabled=true;
 if(!valid(n))return put('status','请输入 0 到 99 的整数。旧局已结束，未写入新存档。');
 s={n,open:false,step:0,b:+q('build').value};round++;q('hit').disabled=false;
 put('status','R'+s.b+' · 第 '+round+' 局 · 门关，余 '+s.n+' 件。现在填写预测。')
}
for(let k of ['build','stock'])q(k).oninput=()=>{s=null;q('hit').disabled=true;put('status','请点新局，使用刚才的设置。')};
on('new',fresh);on('hit',()=>{
 if(!s)return;let before=s.n,v=repair(s.b,s),d=s.open?'开':'关',expect=q('guess').valueAsNumber,door=q('door').value,ok=valid(expect)?(expect===s.n&&door===d?'通过':'不一致'):'未填预测';
 log.push(['R'+s.b,round,++s.step,before,door,q('guess').value,d,s.n,v,ok]);put('status','第 '+round+' 局 · 第 '+s.step+' 步 · 门'+d+'，余 '+s.n+' 件 · '+v+' · '+ok);
 put('log',log.slice(-8).map(x=>x[0]+' 局'+x[1]+' 步'+x[2]+'　'+x[3]+' → '+x[7]+' 门'+x[6]+' '+x[8]+'　'+x[9]).join('\n'));q('export').disabled=false
});
on('clear',()=>{log.length=0;round=0;put('log','');q('export').disabled=true;fresh()});
function save(rows,name){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv(rows)],{type:'text/csv;charset=utf-8'}));a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
on('export',()=>save([['构建','局号','步号','操作前','预测门','预测余量','实际门','实际余量','状态码','对照'],...log],'操作记录'));
const cases=[[0,[0]],[4,[4]],[5,[0]],[6,[1]],[9,[4,4]],[10,[5,5]],[5,[0,0]],[99,[94]]];
function run(reverse){results=[];let html='',sum=[];
 for(let b=0;b<3;b++){let passed=0;let list=cases.map(([n,expected],i)=>({n,expected,id:'T'+(i+1)}));if(reverse)list.reverse();
 for(let {n,expected,id} of list){let a={n,open:false},good=true,steps=[];
 expected.forEach((v,i)=>{let result=repair(b,a),want=n>=5,ok=a.n===v&&a.open===want;good=good&&ok;
 let row=['R'+b,id,n,i+1,v,a.n,want?'开':'关',a.open?'开':'关',result,ok?'通过':'失败'];results.push(row);
 steps.push('第'+(i+1)+'步 预期'+row[6]+'余'+v+'，实际'+row[7]+'余'+a.n+' · '+result+' · '+row[9])});
 if(good)passed++;html+='<details><summary style="color:'+(good?'#a6edd4':'#ffb58e')+'">R'+b+' '+id+' · '+n+' 件 × '+expected.length+' 次 · '+(good?'通过':'失败')+'</summary>'+steps.join('<br>')+'</details>'
 }sum.push('R'+b+'　'+passed+'/8 通过')}
 put('totals',(reverse?'逆序':'正序')+' · '+sum.join(' ｜ '));q('out').innerHTML=html;q('save').disabled=false
}
on('run',()=>run(false));on('reverse',()=>run(true));on('save',()=>save([['构建','编号','起始','步骤','预期余量','实际余量','预期门','实际门','状态码','步骤结果'],...results],results[0][1]==='T1'?'批量正序':'批量逆序'));
function api({count}){if(!valid(count))return {status:'INVALID',write:false};let a={n:count,open:false};return {status:repair(2,a),write:a.open}}
on('api',()=>put('return', [{count:5},{count:'5'},{},{count:-1}].map(x=>JSON.stringify(x)+' → '+JSON.stringify(api(x))).join('\n')));
fresh()
}
function page(g){return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>维修台测试室 · ${names[g]}</title><style>
*{box-sizing:border-box}body{background:#10161e;color:#e7eef4;font:16px/1.7 system-ui;margin:0 auto;padding:16px;max-width:1130px;overflow-wrap:anywhere}
h1,h2,h3,summary,b,a,output{color:#ffbc78}h1{font-size:clamp(24px,4vw,36px)}h2{margin:4px 0}section,details{background:#192530;border:1px solid #384956;border-radius:12px;margin:14px 0;padding:14px;min-width:0}details{padding:9px 14px}summary,a,button{cursor:pointer}
button,select,input[type=number]{font:inherit;padding:6px 10px;background:#263b50;color:white;border-radius:7px;border:1px solid #57728e}input{max-width:100%;accent-color:#ffac56}input[type=range]{display:block;width:100%}button{margin:3px}button:hover,button:focus-visible,button.hot{background:#ffb765;color:#17202c}button:disabled{opacity:.5}img,canvas{display:block;max-width:100%;margin:8px auto}#read,#counts,#slow{display:block;margin:10px 0;color:#96dcf9}.grid,.col{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.pane{overflow:auto;max-height:400px}th,td{padding:5px 10px;border-bottom:1px solid #4c5e6b;white-space:nowrap;text-align:left}th{position:sticky;top:0;background:#274359}pre{white-space:pre-wrap}nav{display:flex;gap:15px;flex-wrap:wrap}label{display:inline-block}
@media(min-width:820px){.col{grid-template-columns:minmax(0,3fr) minmax(0,2fr)}.sticky{align-self:start;position:sticky;top:10px}}@media(max-width:819px){.col{display:block}}@media(max-width:440px){body{padding:8px}.grid{gap:6px}}
input,textarea,select{font:inherit;max-width:100%}input[type=number],input[type=text],input:not([type]),textarea{color:#fff;background:#0f1b24;border:1px solid #587381;border-radius:6px;padding:5px;width:100%}#screen{width:100%;touch-action:none;cursor:grab;border-radius:10px}#screen:focus{outline:2px solid orange}output{display:block;margin:8px auto}#status{color:#98eede;font-weight:bold}#meter{color:#bcdaed}pre{padding:8px;font-size:14px;background:#111b23;border-radius:5px}#tip{color:#ffc997}button{min-height:42px}label{width:auto;max-width:100%;margin:3px 0}input[type=number]{max-width:104px;margin-left:6px}.grid label{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center}@media(min-width:740px){#tune{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:500px){input[type=number]{margin:0}.grid label{display:block}}
input[type=text],textarea{font:inherit;background:#112131;color:#fff;border:1px solid #7592a8;border-radius:8px;padding:7px;width:100%}output{display:block;padding:10px 0;font-weight:bold}pre{font:14px/1.6 system-ui;overflow-wrap:anywhere;color:#bbddf5}nav{border-bottom:1px solid #445e71;padding-bottom:12px}section{scroll-margin-top:8px}label{margin:5px 6px 5px 0}</style><body><h1>维修台测试室 · ${names[g]}</h1><p>${how[g]}</p>

<nav><a href="#one">单局维修</a><a href="#batch">批量对照</a><a href="#contract">接口样本</a></nav>
${data.slice(g*4,g*4+4).map(([title,,begin,op,model,check,fields,example,,,out],i)=>'<details '+(!i?'open':'')+'><summary>'+pad(g*4+i+1)+'　'+title+'</summary><p>'+begin+'</p><p>'+op+'</p><b>请交 '+out+'</b><p>'+check+'</p><details><summary>做完再对照</summary><p>'+model+'</p><p>'+fields+'<br>'+example+'</p></details></details>').join('')}

<section id="one"><h2>单局维修</h2><p>门初始关闭。至少 5 件才能修好并开门，一次扣 5 件。缺料或门已开时不再扣料。状态 OK 表示维修成功，LOW 表示不足，DONE 表示已完成。三版都按这份需求检查。</p>
<label>构建 <select id="build"><option value="0">R0 初版</option><option value="1">R1 候选</option><option value="2">R2 复查</option></select></label><label>起始零件<input type="number" min="0" max="99" value="5" id="stock"></label><button id="new">新局</button><br>
<label>预测门 <select id="door"><option>开</option><option>关</option></select></label><label>预测余量<input id="guess" min="0" max="99" type="number" value="0"></label><button class="hot" id="hit">维修</button><output id="status"></output>
<p>预测针对下一次操作。可在同一局再按。这里只显示最近 8 步，导出会保存所有操作。关闭页面前记得另存。</p><pre id="log"></pre><button disabled id="export">导出操作记录</button><button id="clear">清空记录并重开</button></section>
<section id="batch"><h2>三版批量对照</h2><p>每版八条，按门和余量逐步检查。点任意结果展开轨迹。切换顺序前先导出，单局记录不会被批量执行改写。</p><button id="run">批量对照</button><button id="reverse">反序复跑</button><button disabled id="save">导出批量表</button><output id="totals"></output><div id="out"></div></section>
<section id="contract"><h2>本地接口样本</h2><p>R2，count 必须是 0 到 99 的整数，INVALID 表示无效。write 表示有没有写入维修结果。</p><button id="api">检查四份请求</button><pre id="return"></pre></section>
<p><a href="${refs[g][1]}" target="_blank" rel="noopener">${refs[g][0]} ↗</a>（联网选读）　${refs[g][2]}</p><script>const csv=${csv.toString()};(${repair246.toString()})();</script></body></html>`}
async function pack(g){let o={'先读我.html':page(g),'维修台逻辑.txt':repair246.toString()};for(let n=4*g+1;n<=g*4+4;n++)o[pad(n)+'-练习.csv']=sheet(n);return o}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 qa246'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
[data-v40-key^="2|QA测试|"][data-v38-jump],[data-v40-key^="2|QA测试|"][data-v38-jump] span{white-space:normal!important;min-width:0!important;max-width:100%!important;line-height:1.5;overflow-wrap:anywhere;height:auto!important}
.qa246-kit,.qa246-steps,.qa246{scroll-margin-top:160px;overflow-wrap:anywhere}
.qa246-kit summary,.qa246-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.qa246-kit summary:after,.qa246-steps summary:after{content:' ＋'}
.qa246-kit details[open]>summary:after,.qa246-steps details[open]>summary:after{content:' －'}
.qa246 a,.qa246-kit a,.qa246-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.qa246-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.qa246-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.qa246-kit details{margin:7px 0}.qa246-kit p{margin:6px 0}.qa246-kit button{white-space:normal}
.qa246-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.qa246-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.qa246-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
.qa246-diff{white-space:normal;flex:1 1 100%;min-width:0}.qa246-diff button{white-space:normal;margin:4px}#q182-detail,#q183-detail,#q183-gate{overflow-wrap:anywhere}.qa246-kit button{max-width:100%}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">Paradox · QA 实习样本 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>维修台测试室 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，按本课步骤试一次，再填「'+pad(n)+'-练习.csv」。</p><details><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>操作记录与批量表可以分别导出。请在关页前另存。</p></details>','study225 material225 qa246-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-维修台测试室-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 刚好五件，门能开吗？':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>半小时读'+job+'，半小时先写 4、5、6 件的预期。用一小时核对 R0，一小时试 R1 连按，最后一小时写报告并照着复做。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 qa246-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"从职责里找一项能用表格交接的工作。"],[11,"什么材料能证明你能复现问题？"],[6,"先试一次差一个零件的情况。"],[12,"分清报告影响和决定修复顺序。"],[2,"玩家还能拿到第六个零件吗？"],[7,"给维修动作画出前后两格。"],[4,"哪条规则可以直接看到？"],[9,"连续两次按键会有什么变化？"],[13,"哪个阶段有可运行的构建？"],[1,"在纸上预测门和库存。"],[14,"只查一条主线会漏掉什么？"],[23,"交付前需要谁来确认？"],[3,"门与库存应分别连到哪条规则？"],[11,"画面异常如何留证？"],[15,"换构建后保留旧记录。"],[10,"给程序同学一份能复做的步骤。"],[17,"怎样知道检查真的会失败？"],[9,"删掉无关的操作试一次。"],[21,"分母有没有算入未测项？"],[22,"两轮能直接比较吗？"],[19,"批量结果里如何追回一条记录？"],[20,"找最早发生变化的一步。"],[8,"给十分钟排一个执行顺序。"],[24,"用一句话交代风险。"],[4,"写一条能被判定的条件。"],[3,"让每条需求都能找到编号。"],[10,"请隔天的自己复做。"],[12,"比较两份存档的损失。"],[14,"失败和无法开始怎样分别记录？"],[11,"把日志和画面对齐。"],[15,"再试相邻的流程。"],[23,"给未覆盖设备留下补测安排。"]];
const teaching=["维修的目的看似只有开门。请再看一眼背包。门开但余量不对，玩家到下一关才可能发现缺料。测试要把这一笔变化留在记录里。","同一条失败，在练习地图只用绕路，在正式关卡却可能使整个存档报废。向关卡组要一张补给分布图，比猜它的出现频率更有用。","把动作次数加进表格，原本拥挤的「库存」一列就会松开。选了十个数值也可能从来没有第二次点击。","把「不能重复扣」交给下一位执行者时，请告诉他从哪里看剩余件数。只说按钮应该变灰，会无意中把一种界面方案当成了唯一答案。","同样是不能维修，空白框要求输入，四个零件则要回地图探索。这两个结果给玩家的下一步提示并不相同。","想一想货架上恰好五件的存档。如果只拿充裕资源的开发存档跑完整关，你可能一次也碰不到分界点。","把开门后的两次操作放慢一些。画面从开门到开门，状态图上仍要留一根箭头，写上此时不能再扣的资源。","接手版本的人只有十分钟，跑一次要两分钟。四次开局后，把剩下的时间用来讲明哪些玩家还没照顾到。","若一次用十件、一次用六件，第二次都点了维修，出错机会仍然不同。把剩余资源也纳入前置条件，再去删无关操作。","接手者最先需要知道从存档继续还是开新局。把「再点一次」拆成独立步骤，程序同学就能在出错前停下来观察。","局号和步号像两张索引。先用局号排除其他存档，再用步号在录像与数据之间来回查。剪辑时别把第一次扣料剪掉。","多扣一份奖励究竟有多严重？看看玩家在下一处是否还买得起必须的道具。影响程度常常取决于故障发生之后的几分钟。","请把构建号放在计划的第一行。两位同学测出相反结果时，先核对他们是不是拿到了同一份包。","如果前置存档没有到，今天就无法验证迁移。把这次缺席记成失败，会让负责修复的人查找一个尚未被观察到的问题。","在冷链实验里，Q-04 只回答第二个样本装得进去吗。恢复检查点还要另外查。这里的两次确认可用来练习怎样选择回归范围。","同一条用例重跑三次能增加复现证据，不能凭空多出两个不同的场景。保留次数时也请保留条件编号。","错误预期会让正常版本亮红灯。把这一轮错误留作证据，你可以向面试官展示检查逻辑确实能发现差异。","浏览器里的数字输入框让玩家敲键盘，交给函数前会把文字转换成数值。要测试缺失字段，就得在数据交接的地方直接构造样本。","逆序复跑相当于换了一位先到达维修台的玩家。若后一位继承了前一位已经打开的门，运行次序就会改变结果。","当一条用例有两个失败步骤时，先读第一条。后面的错误可能只是因为上一步门没有打开，继续操作已经失去了前提。","一场汇报里可以同时出现百分之百通过和一半尚未执行。把原始分子和分母留在百分数旁边，听者才能估计还有多大把握。","三版面对同一批存档，才好逐格追查变化。若临时加了新的用例，先另列出来，等旧版补测后再比较。","一台手机能完成输入，不代表长时间运行不会卡顿。性能表里用时和内存各有一条界限，两栏都要读完再说结论。","交班的同学拿到总结后，应该能从 T6 找到两次扣料的轨迹。请用这个标准删掉与判断无关的截图，给未验证的旧档留个位置。"];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.qa246=n;set('.v40-lesson-head h2',title);intro(el,n);
 let cards=q('#gcl-pane-3 .v40-source-cards',el);
 if(cards){
 for(let article of all('.v40-reading-card',cards))if(article.textContent.includes('A class is like a blueprint'))article.remove();
 for(let [name,url,tip] of [moreRefs[n],refs[g]]){let item=document.createElement('article');item.className='v40-reading-card';item.innerHTML='<b>'+name+'</b><p>'+tip+'</p><a href="'+url+'" target="_blank" rel="noopener">阅读原文 ↗</a>';cards.prepend(item)}
 }
 if(goal){let jump=q('button',goal);goal.replaceChildren((n===1?'维修规定：至少 5 件才能开门，成功扣 5 件。缺料和已经开门时都不能再扣。':'')+begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(n===1&&legacy){let x=make('<details><summary>另存原版「维修台的边界条件」</summary></details>');q('details',x).append(legacy);q('.qa246-kit',el)?.append(x)}
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(moreRefs[n]?'　<a target="_blank" rel="noopener" href="'+moreRefs[n][1]+'">'+moreRefs[n][0]+' ↗</a>':'')+(n===1||n===24?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 let speak=data[n-1][9].split('。').slice(1).join('。')||begin;
 set('.v53-case-heading h4','真实游戏案例 · '+title.split('（')[0]);set('.gcl57-opening',speak);
 let meaning=[data[n-1][8],data[n-1][9].split('。')[0]+'。'],ts=all('.gcl-term',el);
 if(ts.length){let term=title.split('（')[1].slice(0,-1);ts[0].innerHTML='<summary>'+meaning[0]+' <small>'+term+'</small></summary><p>'+meaning[1]+'</p>';for(let z of ts.slice(1))if(['Quest','Rigging','Git Tag','Scene','Gameplay','Timing and Rhythm','Route','Rendering Stage',term].includes(q('summary small',z)?.textContent.trim()))z.remove()}
 if(n===1)q('.qa246-steps details',el)?.setAttribute('open','');
 let core=q('.gcl57-core',el);if(core&&!q('.gcl57-opening',el))core.before(make('<p>'+speak+'</p>','qa246'));

 if(core){for(let x of all('.gcl57-cite,.gcl57-reading-explanation,.gcl58-reading',core.parentElement))x.remove();
 let t=document.createElement('p');t.textContent=teaching[n-1];t.className='qa246-prose';core.after(t)}
 if(n<24){let next=q('.gcl57-next',el);if(next)next.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 if(!guide)return;for(let p of all(':scope>p',guide))if(p.textContent.includes('完成后交付'))p.textContent='这次请先做　'+fields+'的记录。';
 set('h3','动手做 · '+data[n-1][10],guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=["浏览器打开测试台，表格分列门和库存。","用表格整理输入，状态图可在纸上画。","导出操作记录，截图保留局号和步号。","在表格中按版本和编号筛选。","可用文本编辑器阅读「维修台逻辑.txt」。","用表格算比率，保留原始记录。"][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 let submit=all(':scope>p',guide).find(p=>p.textContent.includes('提交文件'));
 let artifact=data[n-1][10];
 set('.v40-lesson-head .gcl-output','先交　'+artifact);
 for(let p of all('p',el))if(p.textContent.startsWith('本课请完成「'))p.remove();
 for(let p of all('h4',guide))if(p.textContent.startsWith('完成后交付'))p.textContent=p.textContent.replace('完成后交付','制作阶段目标');
 if(submit){let old=submit.textContent.replace('提交文件：','');submit.textContent='先交　'+artifact+'，附本课练习表。';submit.after(make('<details><summary>延伸交付</summary><p>'+old+'。附版本和复验条件。课堂样本与真实项目请分开标注。</p></details>','qa246-pad'))}
 for(let p of all(':scope>p',guide))if(p.textContent.startsWith('下一课怎么使用'))p.remove();
 if(n===1)set(':scope>ul>li','把预期和实测分开，留一行刚好五件的结果。',guide);
 if(n===24)set(':scope>ul>li:last-child','保留步骤、结果和未测范围。',guide);
 if(n<24){let f=q('.v202-finish',guide);if(f)f.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 for(let b of all(':scope>button',guide))if(b.textContent.includes('CSV')||b.classList.contains('w222-save'))b.remove();
 set(':scope>.career-source','练习表第一行是字段，第二行是示例。空行从自己的观察开始。',guide);
 let b=make('<button class="secondary">下载本课练习表</button><button class="secondary">另存步骤与资料</button>','actions225');
 b.firstChild.onclick=()=>v40Download(new Blob([sheet(n)],{type:'text/csv;charset=utf-8'}),pad(n)+'-练习.csv');
 b.lastChild.onclick=()=>v40Download(new Blob([csv([['课题','起点','操作','示例','复核','先交'],[title,begin,op,model,check,artifact],refs[g].slice(0,2),['岗位实例',jd],...all('.w222-compare a',guide).map(a=>[a.textContent,a.href])])],{type:'text/csv;charset=utf-8'}),pad(n)+'-步骤与资料.csv');guide.append(b)
}
v40MountLecture=function(root,t,s,m,l,lab=''){
 const el=main(root,t,s,m,l,lab);if(!el||t.name!==role)return el;const n=m*4+l+1;
 if(s===2&&data[n-1])mount(el,n);
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《维修台测试室》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周试做维修测试</h3><span class="tag">QA测试</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>正好五件，能不能开门？</h4><p>先写下 4、5、6 件的门和余量，再试 R0。</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>找出要把证据交给谁</small></li><li>'+link(1,data[0][0])+'<br><small>核对门和剩余零件</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时读岗位，半小时写预测。一小时核对 R0，一小时用 10 件在 R1 连按，最后一小时写报告并复做。':'先在维修台试 5 件。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>隔天再看一次</h4><p>第二次门还开着，零件有没有少？</p><p>有独立修改记录后，再看'+link(24,'如何展示过程')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 维修台测试室 →';let p=q('p',sel.parentElement);if(p)p.textContent='给你五个零件，修一次门。看看背包和门有没有一起变。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#qa246-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>怎样交给别人复现？</b><p>下方是相邻的开发交付样本。试着在工程说明外附上一条最短操作、一份失败日志和一次修复核对，区分原要求与自己的测试设计。</p>'+link(10,'复现步骤')+'　'+link(11,'留存证据'):'<b>从维修台到组队与结算</b><p>邀请题先列 59、60、61 秒，问清恰好到期时如何判定。结算题把两次通知和两笔实际入账分开。面试谈低端机时，补充机型、包号和复现路线。实战交接时附失败记录与复验结果。</p>'+link(6,'边界')+'　'+link(15,'回归')+'　'+link(24,'交接'));
 x.id='qa246-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.qa246||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.qa246='1';a.href=addr(1);a.textContent='试做维修测试 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p){p.textContent='试用 10 件零件连按两次维修，把多扣的步骤交给同学复做。';let direct=all('li',a.closest('article')).filter(x=>/核对边界输入|构造重复操作|记录测试用例/.test(x.textContent));if(direct.length)p.before(make('<b>这和 QA 有什么关系？</b><p>'+direct.map(x=>x.textContent.includes('核对边界')?'边界检查要比较刚好够用和少一件。':x.textContent.includes('构造重复')?'重复操作能检验是否扣了两次。':'清楚的步骤能让修复者重现同一个问题。').join('')+'</p>'))}}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#qa246-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>测试岗位要交哪些材料？</b><p>读'+job+'，找测试计划与缺陷记录。再对照<a href="'+jj+'" target="_blank" rel="noopener">波克校招样本 ↗</a>里的兼容和性能测试。后者所列投递期已过，仅供拆解职责。当前招聘以原站为准。</p><button type="button" data-campus>看校招</button> <button type="button">切到实习</button>　'+link(13,'计划')+'　'+link(23,'设备风险'));d.id='qa246-jd';list.before(d);for(let b of all('button',d))b.onclick=()=>{let t=q('#v4-jd-tier');if(!t)return;let o=Array.from(t.options).find(x=>x.text===(b.hasAttribute('data-campus')?'校招':'实习'));if(o){t.value=o.value;t.dispatchEvent(new Event('change',{bubbles:true}));list.scrollIntoView({block:'start'})}}};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>QA测试 · 维修台测试室</summary><p>打开专项第一课，下载后解压，双击「先读我.html」。填零件数，点新局，预测门和余量后再按维修。每次按维修只前进一步，新局才会重置。想试重复扣除，请用 10 件在同一局按两次。导出操作记录后再关闭页面。</p><p>顶栏互动实验中，冷链回收可用 Q-04 练修复确认，重放结束自动回到手动。性能测试先试手机方向键，存 A。换优化候选存 B，选齐三个设备和四个场景，跑 A/B。结果格可查原因，CSV 留有失败项。课堂模型不能替代真机测试。</p>'+link(1,'去第一周 →')+'</details>'));
 if(name==='experiments'){
 let g=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!g)return;
 if(id==='qa-reproduction')g.innerHTML='<summary>第一步 · 刚好装满，为什么拿不走？</summary><p>默认版本，点地图后按 D D E，接着 A、五次 S、D、E。记下第二次拾取的库存。执行三个构建，比较 Q-04 与检查点恢复的结果。</p>';
 if(id==='qa-performance')g.innerHTML='<summary>第一步 · 分清输入和卡顿</summary><p>低配手机的原始方案只接键盘。先保存 A，换成两种输入，跑标准路线。三枚信标都采到后，查看帧耗时。另把优化候选存 B，选齐四个场景再对照。</p>';
 }
};
v204LabManifest.q182Mount=[v204LabManifest.q182Mount[0],'qa-reproduction-ui-v246.js?v=246'];
v204LabManifest.q183Mount=[v204LabManifest.q183Mount[0],'qa-performance-ui-v246.js?v=246'];return {pack,data,addr,repair246}})();