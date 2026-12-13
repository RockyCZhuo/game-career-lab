
/* System Design Studio. Separate curriculum keys from display labels. */
const system226=(()=>{
const role='系统策划';
const data=[["从一次维修写出系统目标","打开维修台，把初始零件设为 4，先预测按下维修会发生什么。再用 5 件完成一单，最后原地重按。","“玩家知道为什么不能修，并能指出修好后去哪”可以用行动核对。看到 4/5 后选择补货，比回答“我懂了”更有用。","在目标卡上写出你想看到的第一次选择，画出缺料和成功两条路。圈出推测，留到第 20 课再问同伴。","玩家要做什么、看到什么、预期选择、实际结果、不做什么、怎样验证","首次修理、4/5 零件、先补货、待试玩、装备升级、记录下一次点击","缺料不扣，成功后指得出可走的新路，重按不再发奖"],["谁有权改库存","把维修台、背包、门画成三个方框。先在背包框里写 5，其他两框暂时不要抄这个数字。","按钮发出请求，背包核对并扣料。维修确认完成后，通道才读取结果。若按钮先减 5，背包又减一次，玩家被收了两次费用。","给每条箭头补上字段名。把库存改到 4，沿箭头走一遍，在不能继续的位置画一条返回线。","对象、读取、允许写入、不能做什么、失败反馈、接收方","通道、完成事件、门的状态、不扣零件、门保持关闭、场景表现","同一字段只有一个写入方，异常不触发开门"],["玩家以为这枚按钮会做什么","进入低保真页，切到隐藏数量的 A 版。先写下你以为点维修会立刻扣料还是先显示报价。","“连续按三次”是观察，“他认为网络卡了”是猜测。相同动作也可能只是没看到所缺材料。","切到 B 版，在界面上标出成本、当前数量和维修收益。为每个猜测写一句不会暗示答案的追问。","时刻、界面线索、动作、猜测、另一种解释、追问","首次点击、没有数量、再按一次、没看到缺料、以为按钮未响应、你刚才在等什么","把动作和对动机的假设分列"],["把一周的需求压到一页","把前面三页排在一起，只保留能回答“看见缺料后会做什么”的内容。","接单、缺料、补货、维修和通行可以走完一轮。装备品质和商店装修都拿掉，仍然能验证第一次选择。","给一名试玩者写一句任务，别在任务里透露要去哪。将 4 件、5 件、重复提交写成三个验收用例。","范围、任务、初始条件、期待行为、失败表现、延期事项","第一单、去下一片区域、4 件、主动补货、连续误按、工位外观","每项必做都有成功和失败的预期"],["从一次维修画到下一笔订单","在完成第一单后先别重置。用 5 个金币买一批 5 件补给，再接下一单。","第一次操作的终点是门开了。金币如果还能换回零件，发奖就会改变下一单的起点。这个练习只看两单，长期风险留到第 16 课。","内圈画提交到反馈，外圈画金币怎样变回可用材料。删掉买料这条边，指出还有哪种方式可以继续。","订单、操作、操作前零件、操作后零件、金币变化、下一步","01、提交、5、0、增加10、买5件补给","圈出哪一笔支出改变了下一个决定"],["谁收到了反馈，隔了多久","把第一单的扣料、门开、选择补货、修改提示分别写在四张卡上。给每张卡填“谁在看”和“多久才知道结果”。","系统更新库存，界面显示余额，玩家判断是否继续，开发者回看测试记录。四种视角都能谈同一次维修，时间刻度不必一一配对。","做一张视角表，再做一条时间轴。把一次立即发生的扣料放在两张图上，写出为什么它有两种读法。","事件、读取者、状态变化、玩家判断、延迟、下一次调整","扣料、背包与玩家、5变0、需要补货、立即、检查是否看清余额","一个动作可以同时出现在两个视角"],["三条循环怎样共用订单","先画一张订单卡，旁边放工位、市场和居民。给三者分别写一条能改变未来订单的规则。","工位投资带来持续产能，属于引擎型循环，这里的引擎指产能来源。市场把钱换成物资。居民需求随服务变化，反过来改变下一批订单。","只拿掉市场补货，依次追问谁还能生产、谁仍有需求、谁缺了中间的资源。标出你的假设。","子系统、驱动因素、投入、产出、回到订单的条件、断开后果","工位、提升产能、升级费、每单多5币、仍有订单、短期收益降低","拿掉市场时能解释哪条路仍可继续"],["补货晚两轮，为什么会多订","打开六轮表。这里单独研究采购，起始 10 件，每轮最多用 3 件，少于 5 件就订一批 5 件。","第 2 轮剩 4 件，订货后货还在路上。第 3 轮账面只剩 1 件，若忽略在途量就会再订。前一笔第 4 轮才入库。","分别看即时、晚两轮、晚两轮且考虑在途的结果。圈出第一次决策不同的轮次，并检查有没有供给不足。","轮次、到货、消耗、期末库存、在途、是否下单、未满足量","2、0、3、4、5、是、0","按先到货后消耗的顺序核对第2到第4轮"],["把订单写成能交接的字段","从接单到开门挑三个名词。把“有足够零件”拆成当前量和本单费用，不要把整句话存成一个数。","库存是随玩家变化的值。费用属于规则配置。把两者都写成 amount，接手者会分不清哪个能修改。","为对象写唯一编号、有效值、初值和写入者。沿一次成功提交核对哪些字段真的会变化。","对象、字段、类型、初值、允许值、写入者、读取者","订单、status、枚举、Available、Available或Active或Completed、订单模块、通道","能追踪一次扣料与一次开门的来源"],["追踪一笔零件和金币的去向","把初始库存改成 8，探索一次加 4，再修一单花 5。把零件和金币记在两列。","先有 12 件，交付后剩 7 件并获得 10 币。若起始只有 4 件且没探索，维修不能先扣成负数再补回来。","列出来源、转换、消耗和失败出口。按操作顺序写清哪一步检查，哪一步改变余额。","操作、零件前、流入、流出、零件后、金币变化、原因","维修、12、0、5、7、10、首次完成","库存、金币和门三项前后值一致"],["订单何时允许提交","在运行页分别改变接单状态、是否在维修台、零件数。每次试验都从已知初态开始。","已完成的订单即使有 10 件也不再发奖。离开工位只改变能否操作，不会自动把已接订单退回未接。","按已完成、未接、离开、缺料、成功的优先顺序填表，另画一张只标订单状态的图。","初态、在工位、库存、第一条命中规则、扣料、结果状态","Active、是、4、缺料、0、Active","同一初态与输入只得到一个结果"],["断线前后，哪些状态可以改变","先试提交前中断，记录背包和门的状态。再做一次已结算但没收到回执的情形。","两次看起来都像没有响应。前者还没结算，后者已经发奖。若都当成新订单处理，第二次可能重复发放。","恢复后用原请求再查一次。把订单、背包、门和金币放在同一行，找出不允许出现的组合。","中断点、请求号、扣料、金币、门、恢复动作、最终结果","回执丢失、R1、5、10、开、重发R1、仍为10币","一次订单只产生一次有效结算"],["第几天开始接不满两单","打开七日账本的基线。库存 8，每天探索两次各得 4 件，最多接两单，每单用 5 件。","前四天每天少 2 件，第四天末正好剩 0。第五天新拿到 8 件，只够修一单，余 3 件。","先手算第 4、5 天，再看表。把理论需求与实际完成分开，解释为什么不能直接填负数。","日、期初、探索收入、实修单数、耗件、期末、缺单","5、0、8、1、5、3、1","第4天剩0，第5天只能完成1单"],["升级之后，还要做几单才回本","升级成本 30 币，单笔报酬从 10 变为 15。先假定订单总能接到，其他开销不变。","每单净增 5 币，正好 6 单才能收回 30 币。在第 6 单前若因为缺料停工，回本日期就会推迟。","对照七日表实际完成的单数，标出回本日。再试第三级的费用与增益，单独注明它们是课堂设定。","升级、成本、每单增益、回收单数、最早日期、限制","1到2、30、5、6、待查账本、零件供应","说明静态回收与实测回收的区别"],["同一周里先补货还是先升级","甲乙都带 8 件和 20 币出发，每天探索两次。当现货加在途不足 7 件时可采购。每天收工后只能选一个动作。","今天付了钱，后天才拿到货。把采购直接算成库存收入，会让补货方案看起来从不停工。","对齐两条策略的第 1、4、7 天。再只改一次到货延迟，指出最早受影响的决定。","方案、天、工位等级、现金、零件、在途、未完成订单","甲、1、待核、待核、6、0、0","列出七天的现金、库存、在途和未接单"],["一条交易规则怎样破坏循环","用纸笔把同一件物品买入再卖回。先按买价 5、卖价 6 算三次，再把卖价降到 5。","三轮后物品回到原处，钱却多了 3 币。即使单独看买卖都合法，组合后仍能持续增币。","检查正常维修的回报是否被误伤。再回看两单练习，说明无限供应时还缺哪些限制。","方案、买价、卖价、往返次数、净增、正常订单结果","原版、5、6、3、3、另测","消除无成本增币后正常订单仍能完成"],["缺料后怎样回到原订单","画出订单页、库存页和维修结果页。先沿缺料路径走一遍，给每次切换写清目的。","补货后如果总回首页，玩家还得重新找原订单。保存订单号，回来时刷新数量，可以少一次寻找。","把返回箭头和取消箭头分开。用同一个编号核对缺料前后的订单，列出界面从谁那里读数据。","页面、玩家问题、读取字段、动作、去向、保留信息","库存、缺几件、parts、探索、订单、订单号","返回时原订单号不丢"],["减少一次来回查库存","在低保真页将库存设为 4，先用 A 版查看数量，再切到 B 版，保持相同任务。","A 版需要打开库存才能确定缺几件。B 版在维修按钮旁显示 4/5。少一次点击不保证玩家知道怎样补货。","从看到订单开始数，直到首次正确选择。把点击路径和犹豫点分开，附一张界面截图。","版本、起点、点击顺序、次数、首次正确选择、仍有疑问","A、订单、查看库存后补货、2、补货、是否知道去哪里","同样资源和任务下比较查看库存的操作数"],["为等待、失败和取消写反馈","逐一试数量不够、处理中、提交前中断、完成、取消。每种状态截下玩家此时看得见的提示。","提交前失败可以再试，回执丢失要先查原请求。两种状态都只写“操作失败”，下一步就会含混。","关掉颜色线索，只看文字。每种状态补一条原因、允许操作和恢复结果。","状态、可见提示、可做动作、禁用项、恢复后状态","缺料、还差1件、去探索、完成订单、保留原单","都有文字和可执行的恢复办法"],["先记动作，再解释犹豫","先读观察样本。把看到的动作和听到的原话单列，再补一种可能的解释。能找到同伴时，给对方一句任务“请打开通往码头的门”。","在库存页停了 8 秒，不能证明玩家看不懂。问“你刚才在找什么”，再决定是否调整信息位置。","把合成样本和真人结果分表。只改一处界面，明确下一次要检查的动作。","来源、编号、时点、动作或原话、可能解释、追问、改动","教学合成、S1、8秒、查看库存、想核对价格、你在找什么、待问","观察、推断、追问分开记录"],["把维修规则写成一张可读的数据表","打开配置页。按行找 repair_a、repair_b，再按列找费用、奖励和门。删掉一个字段，先点校验。","行名决定取哪条规则。costParts 表示需要多少件。门名拼错会导致奖励已经发出却找不到目标门，所以要在运行前拦住。","各试一次缺列、重复行名和无效门名。保留问题所在行、原因和修复后的校验结果。","行名、字段、类型、约束、错误输入、期望提示、负责人","repair_a、costParts、整数、非负、空值、拒绝应用、系统策划","缺字段、重复键、未知门名都能具体报错"],["从两行配置读出不同结果","运行同一座维修台，零件都设为 5。依次选择 repair_a、repair_b，每次都点「按初始值重开」。不要改动作逻辑。","A 的费用 5，能完成并得到 10 币。B 的费用 8，应提示还差 3 件。若两单都成功，检查是否写死了费用。","入门先导出两次记录。进阶把附表导入 UE 的 DataTable，按行取值，另测不存在的行名。","行名、库存、读到的成本、是否找到、输出、日志","repair_b、5、8、是、缺3件、未扣料","同样5件，A能完成，B还差3件"],["重发同一请求会再给一次钱吗","让一次成功提交丢失回执。记下请求号，点重发，再用新的请求号尝试同一订单。","原号重试可以找回已有结果。即使换了请求号，订单已完成这条规则仍然要挡住重复发奖。","分别标注请求号和订单号，画出读状态、校验、一次提交、返回结果的顺序。核对门、金币、库存。","订单号、请求号、提交时刻、响应、库存、金币、是否新结算","01、R1、首次、回执丢失、0、10、是","两种请求都不能重复扣款或发奖"],["费用改成 6，旧订单怎么办","先用 5 件接一单。在草稿里把费用改成 6，点校验、应用。核对旧订单与新开一单分别读到什么。","这份练习在接单时保存费用快照。旧单仍按 5 件处理。新单需要 6 件。新规则不能偷偷改变已经接受的承诺。","试一次错误发布，再回退到上一个有效版本。记录使用中的规则、本单快照、草稿三者的不同。","草稿、运行版、本单成本、新单成本、回退值、核验者","费用6、已应用、5、6、5、待同伴复查","坏表被拒时运行版本和玩家数据不动"],["定义一次可统计的成功","观察目标是首次玩家能否补足材料并修理。先确定谁进入分母，观察什么时候结束。","这里从第一次接单算起，10 分钟内首次完成计成功。重复点击成功提示不会让同一个人计两次。","写明匿名编号、接单事件、完成事件、时间窗、异常记录和自愿退出。另列误按数，避免只看完成率。","指标、对象、分母、分子、时间窗、排除、护栏","首单完成率、首次玩家、接单人数、完成人数、10分钟、重复事件、可退出","分母、完成事件、剔除规则齐全"],["用原始日志重算完成率","打开合成日志，先按匿名编号和秒数排序，再按事件编号去重。仅沿接单、读提示、补货、修复的顺序向前计数。","10 人接单，8 人补货，6 人修复。总完成率为 60%，已经补货的人里有 75% 修复。直接数日志行会把重复上报算进去。","核对乱序行和重复行分别影响哪一步。拆成两组，给出分子与分母，注明样本来自课堂。","阶段、独立人数、上一步人数、相邻转化、累计转化、异常编号","修复、6、8、75%、60%、查重","区分6除以10和6除以8的含义"],["用成本前后一件测试边界","同一份逻辑先测费用 5，再测费用 8。分别输入比费用少一件、刚好、多一件的库存。","费用 8、库存 9 时，成功后剩 1 件。再点一次仍应剩 1 件。只看第一次门开了，发现不了重复扣料。","给六条用例都填预期值，再跑实际结果。加测走远、取消、重新进入。","用例、行名、库存、预期、实际、重试后、通过","B+1、repair_b、9、剩1件且门开、待测、待测、待核","每行都包含预期值、实际值和结果"],["只挪动一条提示，再测一次","用第 18 课的两版界面，固定库存 4 和费用 5。A 要看背包，B 在原地显示数量。记录谁先接触哪一版。","第二次做得更快可能只是熟悉了任务。交换体验顺序，保留有人在 B 版仍误按的那一行。","比较每人第一次误按、是否完成和是否退出。只有自己时写出差别和待验证问题，不写群体偏好。","来源、顺序、版本、误按数、完成、退出、解释限制","个人试走、先A后B、B、待测、待测、待测、已熟悉","说清测试次序的影响，保留不支持结论的记录"],["把规则和证据写到同一份规格里","打开可编辑规格。第一页只留体验目标和范围，第二页开始按规则编号组织条件、数据、界面与用例。","R02 是缺料不扣。用例 T04 把库存设成 4，期望仍为 4。制作人可以读第一页，程序和测试能沿编号找到细节。","任选一条规则，逐项核对表中字段、示例截图和日志文件名。删掉不影响判断的重复段落。","规则号、输入、判定、结果、界面、配置、测试、证据","R02、4件、不足5件、不扣、还差1件、repair_a、T04、待附","一条规则能找到界面、配置、测试和证据"],["把一次费用变更交给四个岗位","把费用从 5 调到 6。分别写给数值、客户端、界面和测试四位接收人，每个人只收到与自己有关的更改。","界面若仍显示 5/5，逻辑即使正确也会让玩家误判。界面读本单快照，程序报告真实值，测试要覆盖旧单和新单。","挑一个冲突，指定一名决策人和一名复测人。没有同伴时标为模拟评审，不代签。","变更、执行人、批准人、需咨询、被通知、验收、状态","费用6、数值、主策、客户端、界面与QA、旧单5新单6、模拟待审","能说出谁批准、谁改、谁检查"],["用两笔订单演示系统循环","从 4 件开始，故意触发一次缺料。探索、修好、买一批补给，再接下一单。第一次提交后试一次重发。","动作链回答怎么修。第二条循环要说明第一笔收入怎样改变了第二笔订单。只按重置开局会把这条证据清掉。","导出两单日志，标出一次失败、一次恢复和两次不同订单结算。保留没有补给时的对照。","订单、操作序列、零件、金币、门、异常、证据位置","01、缺料后探索再维修、3、10、开、缺料、日志记录","连续两单不同号，前一单重复提交不再生效"],["用一条招聘要求组织答辩","找一条带职责正文的岗位记录。选一条规则、一次错误和一段复测记录，准备回答“为什么这样改”。","雾港的已完成订单不能再发奖。换到《星湾邮局》，账号、委托和刷新日要共同决定是否有资格领取，不能只看界面有没有按钮。","把上面的条件迁移到远征营地，指出哪条假设需要重新问清。交一页本地案例，写明个人贡献与未验证部分。","岗位职责、决定、文件与时间点、复测结果、适用范围、追问","功能迭代、提示移到按钮旁、补一段记录、待复查、仅本次练习、跨日如何处理","能用一条岗位职责和一段原始记录讲清个人判断"]];
const modules=['目标与范围','反馈与延迟','对象与条件','七日账本','界面与观察','配置与提交','指标与复测','规格与答辩'];
const pad=i=>String(i).padStart(2,'0');
const csv=rows=>'\ufeff'+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\r\n');
const q=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s));
const addr=(n,r=role)=>v38CourseHref(r,2,Math.floor((n-1)/4),(n-1)%4);
function box(html,c='study225 sys226'){const d=document.createElement('div');d.className=c;d.innerHTML=html;return d}
const sheet=n=>{const d=data[n-1],cols=d[4].split('、');return csv([cols,d[5].split('、'),...Array.from({length:4},()=>cols.map(()=>''))])};
const draftText='repair_id,costParts,rewardCoins,nextDoorId\nrepair_a,5,10,pier\nrepair_b,8,15,wharf';
function logs(){
 let rows=[];for(let i=1;i<=10;i++){
 const id='S'+String(i).padStart(2,'0'),steps=['接单','读提示','补货','修复'];
 for(let j=0;j<(i<=6?4:i<=8?3:i===9?2:1);j++)rows.push([id,i%2?'甲':'乙',j*15+i,id+'-'+j,steps[j]])
 }
 rows.splice(3,0,[...rows[2]]);rows.push(rows.splice(0,1)[0]);return rows
}
const page=(title,content,logic='',payload=[])=>'<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>*{box-sizing:border-box}body{max-width:900px;margin:28px auto;padding:0 18px;background:#151820;color:#edf3f8;font:16px/1.65 system-ui}h1{font-size:27px;margin:4px 0 12px}h2{font-size:20px}a,summary,b{color:#ffba77}small{color:#abccdc}summary,button{cursor:pointer}p{margin:8px 0}button,select,input,textarea{font:inherit;padding:7px 11px;background:#131923;color:#eef7ff;border:1px solid #72889a;border-radius:7px;max-width:100%;margin:4px 3px}textarea{width:100%;font:15px/1.55 Consolas,monospace}input[type=number]{width:88px}button.main{background:#ffac62;color:#21190e;font-weight:650;border:0}button:disabled{opacity:.6}section,article,output{padding:15px 18px;border:1px solid #495160;border-radius:10px;background:#212834;margin:12px 0;display:block;overflow-wrap:anywhere}output{color:#9ce8dc;white-space:pre-line}nav{display:flex;gap:8px;flex-wrap:wrap}nav a{border-bottom:1px solid #f3954d;text-decoration:none;padding:6px}table{width:100%;border-collapse:collapse;text-align:left;font-size:14px}th,td{padding:7px;border-bottom:1px solid #48515c}th{color:#ffc087}.scroll{overflow:auto}.scroll table{min-width:510px}button:focus-visible,summary:focus-visible,a:focus-visible{outline:3px solid #f8c387}#meter{display:flex;gap:6px;flex-wrap:wrap}#meter span{flex:1 1 95px;border-radius:7px;background:#111a24;color:#b7d8ec;padding:10px}#meter strong{display:block;color:#fff;font-size:22px}section:target{border-color:#e99048}label{display:inline-block} [hidden]{display:none!important}@media print{body,section,article,a,small,b,th{background:white;color:#121212}button,nav{display:none}section{break-inside:avoid}}</style><body><small>GAME CAREER LAB　 /　 系统策划　 ·　 雾港练习</small><h1>'+title+'</h1>'+content+(logic?'<script>('+logic.toString()+')('+JSON.stringify(payload)+');<\/script>':'')+'</body></html>';
function desk([start,cfg,events]){
 const $=id=>document.getElementById(id),on=(id,fn)=>$(id).onclick=fn;
 const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 function table(id,cols,rows){$(id).innerHTML='<table><thead><tr>'+cols.split('、').map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+safe(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'}
 function download(name,rows){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
 const defaults=cfg;let active=cfg,old=null,version=1,num=0,request=0,lines=[],job,parts,coins,done,near,locked=false,activeOrder,seen,savedId='',clicked=0,serial=0;
 function parse(text){
 const rows=text.replace(/^\ufeff/,'').trim().split(/\r?\n/);if(rows.shift()!==defaults.split('\n')[0])throw Error('列名或顺序有误。请对照原始配置的第一行。');
 if(!rows.length)throw Error('至少需要一条订单');let found=new Set();
 return rows.map((row,i)=>{const [name,cost,bonus,door,...rest]=row.split(',').map(s=>s.trim());let err=msg=>{throw Error('第 '+(i+2)+' 行　'+msg)};
 if(!/^repair_[a-z0-9_]+$/.test(name))err('行名用 repair_ 开头，后接小写字母、数字或下划线');if(found.has(name))err('重复行名 '+name);
 found.add(name);if(rest.length||![cost,bonus].every(x=>/^\d+$/.test(x)&&Number.isSafeInteger(Number(x))&&Number(x)<=9999))err('需要四列。费用和奖励请填写 0 至 9999 的整数。');
 if(!['pier','wharf'].includes(door))err('未找到门 '+(door||'（空）'));return {name,cost:+cost,bonus:+bonus,door}})
 }
 function menu(){const before=$('row').value;$('row').innerHTML=parse(active).map(x=>'<option>'+x.name+'</option>').join('');if(parse(active).some(x=>x.name===before))$('row').value=before;$('published').textContent='运行版 v'+version+'　'+parse(active).map(x=>x.name+' 费用 '+x.cost).join(' / ')+ '。新规则在下一单读取。';$('undo').disabled=old===null}
 function note(text,id='—'){
 const state=done?'Completed':!activeOrder?'Available':'Active';
 $('out').textContent=text;lines.push([num,id,state,parts,coins,done?'打开':'关闭',job.name,job.cost,job.version,text]);draw()
 }
 function draw(){
 const blind=$('blind').checked;
 $('meter').innerHTML=[['订单 '+num,done?'完成':activeOrder?'已接':'未接'],['零件',blind?'待查看':parts+' / '+job.cost],['金币',coins],['通道 '+job.door,done?'已开':'关闭']].map(([a,b])=>'<span>'+a+'<strong>'+b+'</strong></span>').join('');
 $('stamp').textContent='本单 '+job.name+' · v'+job.version+'　操作 '+clicked+' 次';$('cost').textContent=blind?'维修':'维修 · '+parts+'/'+job.cost;
 $('peek').hidden=!blind;$('again').disabled=!savedId||locked;$('new').disabled=!done||locked;$('cost').disabled=locked;
 $('accept').disabled=activeOrder||done;$('cancel').disabled=!activeOrder||done||locked;
 table('events','订单、请求、状态、零件、金币、通道、规则、费用、快照、结果',lines.slice(-16).reverse())
 }
 function begin(reset){
 if(reset){if(!/^\d{1,4}$/.test($('stock').value))return $('out').textContent='初始库存需要 0 到 9999 的整数';parts=+$('stock').value;coins=0;lines=[];request=0;num=0}
 locked=false;serial++;num++;job={...parse(active).find(x=>x.name===$('row').value),version};done=false;clicked=0;seen=new Set();savedId='';near=true;$('near').checked=true;$('fault').value='normal';activeOrder=!$('available').checked;note(reset?'从当前初始值开始。':'上一单的零件和金币已保留。')
 }
 function finish(id,mode){
 locked=false;if(seen.has(id))return note('原请求已处理，查看结果即可。',id);
 if(done)return note('订单已完成，不重复扣料和发奖。',id);
 if(!activeOrder)return note('尚未接单，先接取订单。',id);
 if(!near)return note('请回到维修台。',id);
 if(parts<job.cost)return note($('blind').checked?'缺料。请先查看库存。':'还差 '+(job.cost-parts)+' 件，探索一次可补 4 件。',id);
 if(mode==='before')return note('提交前断开，本单未更改。用原号重试。',id);
 parts-=job.cost;coins+=job.bonus;done=true;seen.add(id);
 note(mode==='after'?'回执丢失。此处展示的是调试状态，请重发原请求核对。':'已完成，'+(job.door==='pier'?'码头':'货运区')+'通道打开，得到 '+job.bonus+' 币。',id)
 }
 function use(retry){if(locked)return;clicked++;let id=retry?savedId:'R'+(++request);savedId=id;let mode=retry?'normal':$('fault').value;$('fault').value='normal';if(mode==='wait'){locked=true;let capture=serial;note('处理中，等待 1 秒。',id);setTimeout(()=>{if(serial===capture)finish(id,'normal')},1000)}else finish(id,mode)}
 $('draft').value=cfg;menu();begin(true);on('reset',()=>begin(true));on('new',()=>begin(false));on('cost',()=>use(false));on('again',()=>use(true));$('blind').onchange=()=>{if($('blind').checked)$('out').textContent='现在隐藏数量。请暂时遮住日志。';draw()};
 $('near').onchange=()=>{near=$('near').checked;note(near?'回到维修台':'已离开工位')};
 on('peek',()=>{clicked++;note('库存 '+parts+' 件，需要 '+job.cost+' 件。')});on('accept',()=>{activeOrder=true;note('已接单')});on('cancel',()=>{activeOrder=false;note('已取消，没有扣料。')});
 on('explore',()=>{if(locked)return;clicked++;parts+=4;note('探索带回 4 件。')});on('buy',()=>{if(locked)return;clicked++;if(coins<5)return note('金币不足。');coins-=5;parts+=5;note('花 5 币买 5 件。')});
 on('save',()=>download('雾港-操作日志.csv',[['订单','请求','状态','零件','金币','门','行名','费用','版本','反馈'],...lines]));
 function edit(apply){try{const arr=parse($('draft').value);if(apply){old=active;active=$('draft').value;version++;menu()}$('validation').textContent=apply?'应用成功。本单仍按原快照，新开一单读取新值。':'校验通过，共 '+arr.length+' 行，尚未改变运行版本。'}catch(e){$('validation').textContent=e.message+'　运行版不变。'}}
 on('check',()=>edit(false));on('apply',()=>edit(true));on('undo',()=>{if(old===null)return;active=old;old=null;version++;$('draft').value=active;menu();$('validation').textContent='已用上一份有效配置发布新版本。'});on('original',()=>{$('draft').value=defaults;$('validation').textContent='原表示例已填入草稿，尚未应用。'});
 function supply(){let pending=[],n=10,delay=+$('delay').value,rows=[];for(let d=1;d<=6;d++){
 let arrival=pending.filter(x=>x===d).length*5;pending=pending.filter(x=>x>d);n+=arrival;let used=Math.min(3,n);n-=used;let order=n+($('pipe').checked?pending.length*5:0)<5;
 if(order){if(delay)pending.push(d+delay);else n+=5}rows.push([d,arrival+(order&&!delay?5:0),used,n,pending.length*5,order?'是':'否',3-used])}
 table('supply','轮、到货、消耗、期末、在途、下单、未满足',rows)}
 $('delay').onchange=$('pipe').onchange=supply;supply();
 let totals=[];
 function week(){totals=[];for(let pick of ['基线','甲','乙']){let lv=1,gold=20,t=8,transit=[],rows=[];
 for(let day=1;day<=7;day++){
 let arrive=transit.filter(x=>x===day).length*5;transit=transit.filter(x=>x>day);t+=8+arrive;let completed=Math.min(2,Math.floor(t/5));t-=5*completed;gold+=completed*(10+(lv-1)*5);let acts=[];
 function upgrade(){let cost=lv===1?30:60;if(lv<3&&gold>=cost){gold-=cost;lv++;acts.push('升级');return true}}
 function stock(){if(t+5*transit.length<7&&gold>=5){gold-=5;transit.push(day+Number($('lag').value));acts.push('采购');return true}}
 if(pick==='甲')upgrade()||stock();if(pick==='乙')stock()||upgrade();
 rows.push([day,arrive,completed,t,gold,lv,5*transit.length,2-completed,acts.join('')||'—'])}
 totals.push(...rows.map(a=>[pick,...a]));if(pick===$('policy').value)table('week','日、到货、完成、余件、金币、等级、在途、未接、日末',rows)}}
 $('lag').onchange=$('policy').onchange=week;week();on('weekly',()=>download('三种策略.csv',[['策略','日','到货','完成','余件','金币','等级','在途','未接','日末'],...totals]));
 table('raw','匿名编号、组、秒、事件编号、事件',events);
 on('analyse',()=>{let path=['接单','读提示','补货','修复'],rows=[];
 for(let group of ['全部','甲','乙']){let seen=new Set(),users=new Map(),counts=[0,0,0,0];
 for(let [uid,g,t,id,step] of [...events].sort((a,b)=>a[2]-b[2])){
 if(group!=='全部'&&group!==g||seen.has(id))continue;seen.add(id);
 let record=users.get(uid)||{k:0,origin:t};if(path[record.k]!==step||t-record.origin>600)continue;counts[record.k++]++;users.set(uid,record)}
 rows.push([group,...counts,(100*counts[3]/counts[0]).toFixed(1)+'%',(100*counts[3]/counts[2]).toFixed(1)+'%'])}
 table('funnel','分组、接单、读提示、补货、修复、累计、补货到修复',rows)});
 if(start)location.hash=start
}

function simulator(g){
const html='<nav><a href="#station">接单与维修</a><a href="#orders">延迟采购</a><a href="#ledger">七日账本</a><a href="#schema">配置表</a><a href="#stats">日志分析</a></nav>'+
'<section id="station"><h2>雾港 · 维修台</h2><p>先试库存 4，再试 5。接单后先核对库存，修好门后可以花金币补货，接下一单。此处是一份可修改的课堂原型。</p><label>初始零件<input id="stock" type="number" min="0" max="9999" step="1" value="4"></label> <label>下一单<select id="row"></select></label> <label><input type="checkbox" id="available">从未接开始</label><button id="reset">按初始值重开</button><p><small>重开会清空当次日志。「接下一单」会保留余额。页面关闭前请导出。</small></p><div id="meter"></div><p id="stamp"></p><button id="accept">接单</button><button id="cost" class="main">维修</button><button id="explore">探索 +4</button><button id="buy">5 币买 5 件</button><button id="new">接下一单</button><output id="out" aria-live="polite"></output><label><input id="blind" type="checkbox">A 版隐藏数量</label><button id="peek">查看库存</button><label><input id="near" type="checkbox" checked>在工位</label><button id="cancel">取消订单</button><p>下次提交<select id="fault"><option value="normal">正常</option><option value="before">提交前中断</option><option value="after">结算后丢回执</option><option value="wait">处理中等待一秒</option></select><button id="again">重发原请求</button></p><details><summary>调试日志 · 最近 16 条</summary><div id="events" class="scroll"></div></details><button id="save">导出全部日志 CSV</button></section>'+
'<section id="orders"><h2>第 8 课　补货什么时候到？</h2><p>独立练习。期初 10 件，先收货后用料，每轮最多用 3。低于 5 才订 5 件，即时版下单后立即入库。</p><select id="delay" aria-label="延迟"><option value="2">晚两轮</option><option value="0">即时</option></select><label><input type="checkbox" id="pipe">判断是否下单时算入在途量</label><div class="scroll" id="supply"></div></section>'+
'<section id="ledger"><h2>第 13–16 课　七日账本</h2><p>期初 8 件、20 币。每天先到货，再探索两次共得 8 件，最多修两单，每单耗 5。工位三级依次每单得 10、15、20 币，升到二级花 30 币，三级再花 60 币。</p><p>基线不升级也不买。甲先试升级，乙先试采购。每天收工后至多做一项，首选不成立再看另一项。采购条件为现货加在途不足 7 件，花 5 币订 5 件，升级从次日生效。</p><select id="policy" aria-label="策略"><option>基线</option><option>甲</option><option>乙</option></select><select id="lag" aria-label="采购等待"><option value="2">两天后到货</option><option value="1">明天到货</option></select><button id="weekly">导出三套账本</button><div id="week" class="scroll"></div></section>'+
'<section id="schema"><h2>第 21–24 课　配置与快照</h2><p>编辑下方草稿，先校验再应用。首列为唯一行名。费用和奖励填 0 至 9999 的整数，门填 pier 或 wharf。课堂表只接收逗号分隔的四列简单值。</p><textarea id="draft" rows="5" aria-label="配置草稿"></textarea><button id="check">校验草稿</button><button id="apply" class="main">应用到新订单</button><button id="undo">回退上版</button><button id="original">填入初始草稿</button><output id="validation" aria-live="polite">改动草稿不会直接改变运行版。</output><p id="published"></p><a href="#station">回到维修台，核对本单和新单 →</a></section>'+
'<section id="stats"><h2>第 26 课　漏斗复算</h2><p>以下是合成数据。先按人、按秒排序，按事件编号去重，再检查 10 分钟内是否顺序接单、读提示、补货、修复。</p><button id="analyse">核对结果</button><div class="scroll" id="funnel"></div><details><summary>打开原始记录</summary><div id="raw" class="scroll"></div></details></section>';
return page('雾港货运大厅',html,desk,[['station','orders','station','ledger','station','schema','stats','station'][g],draftText,logs()])
}
function diagram(){
 let nodes=[['接单',50,40],['库存足够？',280,40],['扣料并发奖',520,40],['开门',520,210],['补货',280,210],['新订单',50,210]];
 let edges=[[0,1,'请求维修'],[1,2,'是'],[1,4,'否'],[4,1,'库存更新'],[2,3,'已完成'],[3,5,'继续探索'],[5,0,'接下一单']];
 return '<mxfile><diagram name="维修循环"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/>'+nodes.map(([t,x,y],i)=>'<mxCell id="'+(i+2)+'" value="'+t+'" vertex="1" parent="1" style="rounded=1"><mxGeometry x="'+x+'" y="'+y+'" width="145" height="56" as="geometry"/></mxCell>').join('')+edges.map(([a,b,t],i)=>'<mxCell id="e'+i+'" value="'+t+'" edge="1" source="'+(a+2)+'" target="'+(b+2)+'" style="endArrow=classic;'+(i===2?'exitX=0.25;exitY=1;entryX=0.25;entryY=0;':i===3?'exitX=0.75;exitY=0;entryX=0.75;entryY=1;':i===5?'edgeStyle=orthogonalEdgeStyle;exitX=0.5;exitY=1;entryX=0.5;entryY=1;':'')+';" parent="1"><mxGeometry relative="1" as="geometry"/></mxCell>').join('')+'</root></mxGraphModel></diagram></mxfile>'
}
function pack(g){
 let start=4*g+1,out={'demo.html':simulator(g),'维修循环.drawio':diagram()},extra='';
 let add=(name,s,caption)=>{out[name]=s;extra+='<p><a href="'+name+'">'+name+'</a>　'+caption+'</p>'};
 const spec='# 雾港维修　／　版本与作者 ______\n\n## 体验目标\n玩家想去哪里？会看到什么？什么行为算成功？\n\n## 范围与交接\n本期交付 ______　不做 ______　库存写入者 ______　通道接收者 ______\n\n## 规则与验收\nR02　库存 4，费用 5。拒绝提交，保留 4 件，门保持关闭。对应 T04。\nR03　首次成功 ______　重复提交 ______　回执丢失 ______\n\n## 证据\n运行版本 ______　对应配置行 ______　录屏时间 ______　异常记录 ______\n\n## 评审与修订\n决定 ______　依据 ______　执行人 ______　复测人 ______　未验证 ______';
 add('系统规格模板.md',spec,'用任意文本编辑器打开，第一周只写目标、范围和两条规则。');
 if(!g)add('目标卡示范.csv',csv([data[0][4].split('、'),data[0][5].split('、'),['打开码头','5/5 零件','确认维修','扣 5 件、加 10 币、门开','通道动画','观察修好后是否知道去向'],['复查状态','已完成','再点一次','不再发奖','第二份奖励','核对余额']]),'记录里的预期与程序结果分列。');
 if(g===4||g===6)add('观察样本.csv',csv([['来源','编号','任务','时刻','原始记录'],['教学合成','S1','打开码头','8s','展开库存，问零件在哪里找'],['教学合成','S2','打开码头','4s','连续点维修两次，随后探索'],['教学合成','S3','打开码头','11s','选择取消后退出']]),'只能用于练习分析，不能充作真人结果。');
 if(g===5||g===7){
 add('repair.csv','\ufeff'+draftText.replace('repair_id,','Name,'),'UE 导入练习。首列 Name 作为行键，对应课堂里的 repair_id。');
 add('校验练习.csv','\ufeff'+draftText.replace('8,15,wharf',',15,lost'),'故意留空费用并填错门名，粘贴到配置草稿检查。');
 add('读表步骤.txt','先在浏览器里比较两行。再在自己的虚幻引擎工程中创建结构，costParts 和 rewardCoins 用整数，nextDoorId 用 Name。\\n导入 repair.csv，选择 DataTable 和刚建的结构。展开表检查行名 repair_a、repair_b，左列 Name 不再重复建字段。\\n蓝图用 Get Data Table Row 分别输入两个行名，取到行后拆分结构并打印费用和奖励。将第三次行名改成 missing，沿未找到分支写明错误并停止，不按零成本处理。\\n在副本修改费用、重新导入并对照第 24 课的旧单与新单。UE 导入步骤与离线模拟分别验收。\nEpic 官方说明 https://dev.epicgames.com/documentation/en-us/unreal-engine/data-driven-gameplay-elements-in-unreal-engine'.replaceAll('\\n','\n'),'进阶在自己的引擎中复现，包内未含引擎工程。')
 }
 if(g===6)add('合成日志.csv',csv([['匿名编号','组','秒','事件编号','事件'],...logs()]),'包含重复和乱序。先自己统计，再点核对。');
 let html='<p>打开 <a href="demo.html">雾港练习页</a>。默认先试费用 5 的 repair_a。下载的四张练习表均有一行示范，请另存实测结果。可以把 <a href="维修循环.drawio">示例图</a> 导入 diagrams.net，或照着课堂步骤在纸上重画。</p>'+extra;
 for(let i=start;i<start+4;i++){let [title,begin,model,step,cols,row,check]=data[i-1],file=pad(i)+'-练习.csv';out[file]=sheet(i);html+='<article><b>'+pad(i)+'　'+title+'</b><p>'+begin+'</p><p>'+step+'</p><a href="'+file+'">打开练习表</a><details><summary>核对示范</summary><p>'+model+'</p><p>'+check+'</p></details></article>'}
 out['先读我.html']=page('第 '+pad(start)+'–'+pad(start+3)+' 课　'+modules[g],html);return out
}

function kit(n){
 const g=(n-1)>>2,root=box('<div><b>'+pad(4*g+1)+'–'+pad(4*g+4)+'　'+modules[g]+'</b><small>解压后打开「先读我.html」，本课用 '+pad(n)+'-练习.csv。</small></div><button type="button" class="s225-download">下载'+(n===1?'起步包':'材料包')+' ↓</button>','study225 material225 s226-kit');
 q('button',root).onclick=()=>v40Download(path224.zip(pack(g)),pad(g+1)+'-雾港-'+modules[g]+'.zip');return root
}
const shortName=(t,n)=>n===22?'用 UE 数据表读取两条维修规则':n===21?'把规则写成字段表和接口约定':n===26?'从事件日志计算分组转化率':data[n-1][0];
const link=(h,x)=>'<a href="'+h+'">'+esc(x)+'</a>';
const ui=box('<style>.v40-lesson[data-sys226] :is(.s226-kit,.v202-practice-guide,.gcl-artifacts,#gcl-pane-3){scroll-margin-top:158px}.s226-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr));gap:9px;margin:12px 0}.s226-grid>*{padding:12px;background:#192531;border:1px solid #465565;border-radius:9px;color:#f2f6fa}.s226-grid span{display:block;font-size:13px;color:#abd5ee}.s226-hint{padding:12px;border-left:3px solid #efa04c;background:#272124;color:#ffe1bf;line-height:1.7;margin:10px 0}.sys226 .week225 a,.sys226 .week225 button{color:#ffd0a4!important;text-decoration:underline!important;text-underline-offset:4px;text-align:left}.sys226 .week225 button{display:inline-block;min-height:32px;background:transparent!important;box-shadow:none!important;border:0!important;font:inherit!important;padding:0!important}.sys226 details summary{cursor:pointer}.sys226 p,.sys226 li{line-height:1.82}.sys226 .s226-sub{font-size:14px;color:#d7e5ee}.v40-lesson[data-sys226] .gcl-meta{column-gap:12px}.s226-mode{margin:10px 0;color:#b7d9ea;font-size:14px}#s198-map:focus-visible{outline:3px solid #ffae67;outline-offset:2px}@media(max-width:640px){.v40-lesson[data-sys226] .v40-lesson-head h2{font-size:23px!important;line-height:1.45!important}.s226-grid{grid-template-columns:1fr}.sys226 button{white-space:normal!important;overflow-wrap:anywhere}}</style>');
document.head.append(ui.firstChild);
const steps=[
 ['对照岗位要求，圈出“功能设计”或“数据跟踪”',30,0],
 ['打开维修台，从 4 件试到 5 件',30,0],
 ['记录缺料、成功和重复提交',60,2],
 ['用目标卡和流程图说明哪条路开了',60,2],
 ['换一组库存复查，改掉一条没有证据的结论',60,3]
];
function route(el,n){
 let d=document.createElement('details');d.className='study225 sys226';
 d.innerHTML='<summary>'+(n===1?'第一周 · 用 4 小时交出一张目标卡':'学习路线 · '+modules[(n-1)>>2])+'</summary>'+
 (n===1?'<div class="week225">'+steps.map(([x,min,tab],i)=>'<div><b>'+min+' 分</b>'+(i?'<button type="button" data-step="'+i+'">'+x+'</button>':link(v38CourseHref(role,0,0,0),x))+'</div>').join('')+'</div>':'')+
 '<div class="s226-grid">'+modules.map((v,g)=>link(addr(g*4+1),pad(g*4+1)+'–'+pad(g*4+4)+'　'+v)).join('')+'</div><small>先想清楚玩家看到了什么，再画规则，最后才写配置。第 20 课的合成样本可以练记录，正式观察需另约试玩者。</small>';
 d.onclick=e=>{let b=e.target.closest('[data-step]');if(!b)return;
 const i=+b.dataset.step,tab=steps[i][2];d.open=false;
 q('[data-gcl-tab="'+tab+'"]',el)?.click();
 let target=q(i===1?'.s226-kit':i===2?'.v202-practice-guide':i===3?'.gcl-artifacts':'#gcl-pane-3',el);
 if(i===3&&target)target.open=true;
 requestAnimationFrame(()=>target?.scrollIntoView({block:'start'}))};
 q('.v40-lesson-head',el)?.after(d)
}
const refs=[
 '观察一次从等待到通过的变化。指出画面中哪个信号让你相信通道已开。','分清“玩家能携带多少”与“场景里能拾取什么”两条规则。','在第一次操作前暂停，猜下一步会怎样。把预测和实际变化放在两列。','如果只留一个能验证目的的交互，哪些表现可以暂时移走？',
 '只画玩家第一次采集结束后又想去探索的那条线。','找一个立即出现的读数和一个稍后才看见的后果，分别计时。','选择一件物品，追一次生产、交换、再投入的去向。','补给变少时，下一次出发前玩家要多做哪件事？',
 '给画面里两个会互相影响的对象分别命名，分清谁在移动、谁在变状态。','把一次制作前后看到的数量分列，未知的内部折算留空。','暂停在移动受阻处，写出两个可能条件，再各找一条反例。','找两个单独都合理、组合后却改变结果的规则，画出组合顺序。',
 '选择一种消耗品，找出供应跟不上使用的时刻。','对比解锁前后同一个目标，指出省掉的操作。','沿同一目标记录两条获取路线，不同局的市场数据不能直接相减。','跟踪物品买入和卖出的实际差额，留意费用有没有列入。',
 '把开始、选择、恢复三个节点画成页面，标出返回箭头。','数一次查找资源所需的页面切换，入口记为第零步。','选一次不能操作的时刻，记录缺少什么提示。','只记一次犹豫前后的动作，不从镜头猜动机。',
 '挑一条画面上可观察的规则，列出如果把它做成数据需要哪几个字段。','把规则拆成共同逻辑与两组参数。引擎操作请看本课官方手册。','列出一次成功后可观察的变化。记录现象，内部实现写为假设。','假设同一关卡修改一项规则，先写哪一类旧状态不能跟着变化。',
 '把“这里容易迷路”改成带观察起点和终点的问题。','列出计算一个事件比例需要的两种计数。分组前核对分母。','只改一个输入，给出可复查的一次成功和一次失败。','写出你想比较的两种提示，说明必须固定哪些条件。',
 '把看到的一条规则写成有前提、结果和例外的三句话。','分别给场景与界面岗位写一句需求，避免把做法规定得过细。','选两个相邻动作，遮住上一步结果，再看后一个动作能否成立。','给一段关键操作标时间码。用它回答自己的方案为什么需要改。'
];
function upgrade(el,t,m,l){
 const n=m*4+l+1,[topic,begin,model,work,fields,row,check]=data[n-1],guide=q('.v202-practice-guide',el),it=v38Modules(t,2)[m].items[l];
 el.dataset.sys226=n;const set=(s,v,p=el)=>{let x=q(s,p);if(x)x.textContent=v};
 let heading=q('.v40-lesson-head h2',el),old=heading.textContent;
 heading.textContent=shortName(t,n);
 const help=box('<summary>原课题与双语术语</summary>');let def=document.createElement('details');def.className='s226-mode';def.append(help.firstChild,document.createTextNode(old));heading.after(def);
 route(el,n);
 let goal=q('.gcl51-knowledge-note',el),jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump);
 all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal).after(kit(n));
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);
 set('.gcl57-delivery','本课请保留「'+it.output+'」。'+work);set('.gcl57-check','完成检查　'+check+'。');
 set('.v53-case-heading h4','本课案例 · '+topic);
 let cases=q('.v53-main-cases',el);if(cases){q('.v53-case-heading',cases)?.after(box('<b>带着一个问题看</b>　'+refs[n-1],'s226-hint'));let grid=q('.v53-case-grid',cases);if(grid){let rest=all(':scope > article',grid).slice(1);if(rest.length){const more=document.createElement('details');more.className='more225';more.innerHTML='<summary>展开其他对照案例</summary><div class="v53-case-grid"></div>';more.lastElementChild.append(...rest);grid.after(more);grid.classList.add('lead225')}}}
 const visuals={1:['4 件 · 不扣料','5 件 · 开门，加 10 币','重按 · 不再发奖'],8:['第 2 轮 · 余 4，订 5','第 3 轮 · 余 1，在途 5','第 4 轮 · 到货 5，再用 3'],11:['Available · 可接取','Active · 已接单','Completed · 已完成'],13:['第 4 天末 · 剩 0','第 5 天 · 到手 8','只修 1 单 · 剩 3'],22:['repair_a · 费用 5，奖励 10','repair_b · 费用 8，奖励 15','missing · 不结算'],23:['核对订单和费用','一起更新背包和订单','保存结果，再通知通道'],26:['10 人接单','8 人补货','6 人修复'],31:['缺料 → 探索','扣料 → 开门','花币补给 → 新订单']};
 if(visuals[n])q('.v202-worked-example',el)?.after(box(visuals[n].map(v=>'<div>'+v+'</div>').join(''),'s226-grid'));
 if(!guide)return;
 set('h3','本次操作 · '+topic,guide);q('h3',guide)?.after(kit(n));set('h4','从这里开始',guide);set('h4 + p',begin,guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;if(tools)tools.textContent=(n>=21&&n<=24?'浏览器、CSV，进阶用 UE 蓝图和 DataTable。':n<=12?'浏览器、表格和纸笔。可编辑附带的 drawio 源文件。':n<=16?'浏览器账本和电子表格。':n<=20?'浏览器低保真样件，进阶可在 Figma 重画。':n<=28?'浏览器和电子表格，可用自己的日志替换合成样本。':'本地文档、运行日志和录屏。');
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&d.querySelector('summary')?.textContent.includes('对照小样'))d.remove();
 let lis=all(':scope>ol>li',guide);lis.forEach((li,i)=>{set('b',['准备材料','亲自操作','复查结果'][i],li);if(i===1)set('p',work,li);if(i===2)set('.w222-extra',check+'。',li)});
 if(n===1){set('p','打开 demo.html，依次试 4 件、5 件和成功后再点一次。改变初始值后要点「按初始值重开」。',lis[0]);set('p','对照目标卡示范，把你实际看见的提示和希望玩家采取的动作分栏。',lis[2])}
 if(n===22){set('p','把库存设为 5。每次重开都会清空日志，先导出 A 的结果再切换到 B。',lis[0]);set('p','在配置草稿把 A 的成本从 5 改成 6，应用后重开，核对提示。进阶在 UE 重新导入并测试找不到行名的分支。',lis[2])}if(n===26)set('p','按甲乙两组各画一次漏斗。这里的组名只是教学编号，不能从中推测谁更熟悉游戏。',lis[2]);if(n===3)set('p','在纸上或用 Figma 按进入、观察、判断、操作、反馈五步画出玩家第一次修门的经过。',lis[0]);let extra={18:'使用低保真页做两次操作，记录点击路径。',20:'可用合成材料练习写观察记录，明确标注数据来源。',22:'先比较两行的实测日志。进阶导入步骤在「读表步骤.txt」。',23:'先提交中断与重发两份订单日志。',24:'保存应用前后的费用快照与回退结果。',31:'导出连续两单的完整记录和一次失败恢复截图。'};
 if(extra[n]){let f=all(':scope>p',guide).find(p=>p.textContent.includes('提交文件'));if(f){let formal=f.textContent.replace(/^提交文件：/,'');f.textContent='入门　'+extra[n];f.append(document.createElement('br'),'进阶　'+formal)}}
 for(let b of all(':scope>button',guide))if(b.textContent.includes('CSV')||b.classList.contains('w222-save'))b.remove();
 set(':scope>.career-source','练习表字段　'+fields,guide);
 let bar=box('<button class="secondary">本课练习表 · CSV</button><button class="secondary">步骤与参考 · CSV</button>','actions225');
 const download=(s,file)=>v40Download(new Blob([s],{type:'text/csv;charset=utf-8'}),pad(n)+'-'+file+'.csv');
 bar.firstChild.onclick=()=>download(sheet(n),'练习');bar.lastChild.onclick=()=>download(csv([['课题','材料','示范','操作','检查'],[topic,begin,model,work,check],['对照阅读','网页'],...all('.w222-compare a',guide).map(a=>[a.parentElement.querySelector('b')?.textContent||a.textContent,a.href])]),'步骤与参考');guide.append(bar);
 if(n<32){let next=q('.v202-finish',guide);if(next)next.innerHTML='带上「'+esc(it.output)+'」　'+link(addr(n+1),shortName(t,n+1)+' →')}
}
const mount=v40MountLecture;
v40MountLecture=function(main,t,s,m,l,lab=''){
 const el=mount(main,t,s,m,l,lab);if(!el||t.name!==role||s>2)return el;
 if(s===2)upgrade(el,t,m,l);
 else {const points=s===0?{1:[1,'找出一项需要交给程序或界面同学的职责。'],2:[1,'把有明确职责的职位和只有标题的线索分开。'],6:[5,'用库存和金币把一次修理接回下一单。'],7:[11,'画出有材料但尚未接单时的结果。'],16:[30,'给同一个字段指定唯一的负责人。'],17:[25,'定义首次修理成功的条件。'],18:[20,'写下原话，不替试玩者猜原因。'],19:[26,'先确认去重单位，再算完成率。'],20:[28,'区分熟悉效应和界面变化。'],21:[29,'用一个规则编号定位证据。'],22:[32,'展示一次缺料反馈的修改前后。'],23:[23,'用同一请求重试和新号重试分别检查。'],24:[32,'用一条职责复盘自己的选择。']}:{1:[1,'把维修目标写成一页简报。'],2:[11,'画出接单和完成的入口。'],3:[18,'点两种布局，记录查库存的次数。'],4:[20,'用一项观察修改界面。'],5:[22,'先放玩家、工位和门，再给门一个唯一编号。'],6:[23,'把已完成和库存分开保存。'],7:[27,'测试刚好够、少一件和重复提交。'],8:[30,'把触发条件与返回值交给客户端。']};
 const step=points[4*m+l+1];if(step)q('.gcl51-knowledge-note',el)?.after(box('<b>系统策划</b>　'+step[1]+' '+link(addr(step[0]),'专项 '+pad(step[0])+' · '+data[step[0]-1][0]+' →')))}
 return el
};
const catalog=v40Catalog;
v40Catalog=function(t,s,...args){
 let html=catalog(t,s,...args);if(t.name!==role||s!==2)return html;let tmp=box(html);
 for(let a of all('[data-v38-jump]',tmp)){const [m,l]=a.dataset.v38Jump.split(':').map(Number);if(data[4*m+l]){a.title=shortName(t,4*m+l+1);(q('span',a)||a).textContent=a.title}}
 return tmp.innerHTML
};

function start(){
 let select=q('#v203-home-role'),cta=q('#v203-home-course');if(!select||!cta)return;
 const sync=()=>{if(select.value!==role)return;cta.href=addr(1);cta.textContent='打开第一周 · 维修目标卡 →';q('p',select.parentElement).textContent='先试 4 件和 5 件零件，再说明怎样让玩家知道下一步去哪里。';let more=q('.shortcut225');if(more)more.innerHTML=link(v38CourseHref(role,0,0,0),'先了解岗位职责 →')};
 sync();select.addEventListener('change',()=>queueMicrotask(sync))
}
const oldCra=v209CraDraw;
v209CraDraw=function(...args){let r=oldCra(...args),target=q('#v209-cra-now');if(target&&q('#cra-role')?.selectedOptions[0]?.text===role){
 target.prepend(box('<b>系统策划 · 先做一张目标卡</b><p>先圈出岗位里的功能设计要求，再试缺料、完成和重发三种情况。不会搭引擎工程也能开始。</p>'+link(addr(1),'打开第一周安排 →')));
 for(const a of all('.v209-cra-grid a',target)){if(a.hash===addr(1)&&a.closest('li')){a.textContent=data[0][0];if(q('#cra31-weekly').value==='4'){let p=q('p',a.closest('article'));if(p)p.textContent='30 分看岗位，30 分试规则，1 小时记录，1 小时画图，1 小时复查。'}}}let head=q('.v209-cra-heading h3',target);if(head)head.textContent='先练这一步';
 }return r
};
function quiz(){
 const root=q('#gcl145-content');if(!root)return;
 const apply=()=>{for(let a of all('a[href^="#courses/"]',root)){
 if(a.dataset.system226||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;
 a.dataset.system226='1';a.href=addr(1);a.textContent='进入维修规则练习 →';
 let p=all('p',a.closest('article')||a.parentElement).find(x=>x.textContent.includes('库存')||x.textContent.includes('先试一件事'));if(p)p.textContent='同一个维修按钮，缺 1 件、正好够、已经完成时分别该怎样回应？把三种结果写成规则，看看自己是否喜欢这类推理。'
 }};apply();new MutationObserver(apply).observe(root,{childList:true,subtree:true})
}
function mock(){
 const sel=q('#v31-mock-role');if(!sel)return;
 const add=()=>{q('#s226-transfer')?.remove();if(sel.value!==role)return;let plan=q('#v32-role-plan');if(!plan)return;
 let note=box('<b>从维修台到《星湾邮局》</b><p>先画出已完成的维修订单为什么不能重复领奖。再换成跨日委托，补上账号、任务和业务日三个条件。做远征营地时，另列出哪些资源会带到下一轮。</p>'+link(addr(23),'复查重复提交')+'　'+link(addr(26),'复查完成率'));note.id='s226-transfer';plan.after(note)};
 add();sel.addEventListener('change',add)
}
const prev=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 prev();let page=q('#app')?.dataset.page;
 if(page==='home')start();if(page==='trial')quiz();if(page==='interview')mock();
 if(page==='experiments'){
 const id=location.hash.split('/')[1],intro=q('.v203-lab-first');let graph=id==='system-graph';
 if(intro&&(graph||id==='system-release'))intro.innerHTML=graph?'<summary>入门任务 · 为什么采集一次做不出信标？</summary><p>在默认工坊点「运行原型」。先采集一次再制作，等 1 秒记录 A。重置状态，采集两次再制作，等完成后记录 B。对照原料余额、条件未通过和信标数量。</p><p>这里每次加 2 件，制作需要 4 件。雾港专项课默认需要 5 件，两套练习分别记账。</p>':'<summary>入门任务 · 修好一次，重发有几份奖励？</summary><p>用标准配置部署到试玩。进入地图，向右走一格，分别点北侧和南侧残件。再右移两格，选充电站和维修台。重发维修请求，核对积分。再右移两格打开闸门。</p><p>北港标准规则消耗 4 件和 2 能源。保存 A 后检查待修草稿并保存 B。比较校验结果，未通过时旧版仍运行。草稿对照和试玩记录分开导出。</p>';
 }
 if(page==='reports')q('#app h1')?.after(box('<details><summary>系统策划 · 雾港课堂材料怎么用</summary><p>下载任意四课材料，解压后打开「先读我.html」。第一列是课堂顺序，练习表第二行是示范。操作日志只留在当前页面，重开前请导出。雾港、信标工坊和北港用不同规则，比较时先核对成本与版本。</p>'+link(addr(1),'开始第一周 →')+'</details>'))
};
v204LabManifest.s153Mount=['system-graph-core-v226.js?v=226','system-graph-ui-v226.js?v=226'];
v204LabManifest.s198Mount=['system-release-v198-core.js?v=20261210-198','system-release-ui-v226.js?v=226'];
return {data,pack,addr,modules}
})();
