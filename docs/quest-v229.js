/* Quest studio. One local exercise engine drives the lesson handouts. */
const quest229=(()=>{
const role='任务策划',data=[["维修员为什么请你找两件零件","","先读维修员的委托。到仓库捡 A，再到码头找人。先不接单，直接按「交还」看看反馈。","在码头点「对话」→「接单」，交一次。再去工坊捡 B，回码头交还。对着记录画出哪里改变了背包，哪里改变了路。","“潮水快淹到栈桥了，带两件零件回来，我就能把检修道打开。”交完手里是 0，交过的是 2，门已开。","一句委托能让同伴指出地点、人物、数量和开路结果。把第一次被拒的提示放在失败箭头旁。","地点、输入、库存、已交、结果","码头、交还两件、0、2、检修道开放"],["写清交货条件和奖励到账时机","","在码头接单。找齐后先别交，记下路、电池和钱的初值。","交还一次，再试一次。把物品扣除、开放通路、发钱和给电池各列一行，标明谁在什么时候写入。","只有交还成功才结算。背包减两件，开路、加 10 币并拿到一枚旧电池。供电是下一项决定。","库存为 0、1、2 时都试过。交第二次时钱仍为 10，电池不能再拿一枚。","事件、零件变化、余额、电池、通路","首次交还、扣2、10、1、开"],["把不同的开头接回同一个任务","","在节点图上找「接单」。一轮先捡 A，另一轮先找维修员再捡 A。","两轮都回码头记一次快照。取消并重接，看看两条线在哪个节点又指向同一件事。","“听说检修道坏了”和“在仓库发现零件”是两个开头。重接时保留实物，下一步都去工坊。","箭头写出事件和条件。删去可选询问仍能交付。取消后不要凭空多出 A。","起点、事件、条件、到达节点、保留","持有A、重接、未交货、找B、A"],["列出哪些操作应该被拒绝","","先列出接单、交还和取消各自允许的状态。圈出会消耗背包的那一格。","分别在未接单、只拿到 A、集齐、已交付四种状态点交还。再试完成后取消。","拿到第二件只是可交还。交给维修员以后才能开路。已结算时取消应被拒绝，否则可能二次领取。","每项都有输入和可见结果。被拒时核对库存与余额不变。","初态、动作、预期、实测、需核对","已交付、取消、拒绝、不可撤销、余额不变"],["给任务快照里的字段分工","","接单后捡 A，下载快照。用文本编辑器搜索 bag、paid 和 tracked。","再次下载交还后的快照。逐项写类型和默认值，区分需要保存的事实与能由事实推算的界面状态。","bag 是零件编号列表，paid 记录是否结算，tracked 只管显示。可交还来自接单且两件齐全，不能只读箭头。","把已交 2 和库存 0 同时写出来。说明为什么取消追踪不能把任务退回未接取。","字段、类型、初值、写入动作、读者","paid、布尔、false、交还成功、奖励检查"],["少一项前提，交还会成功吗","","保持 2 件、已接单和白天不变。在仓库和码头各交一次。","以可交还为基准，一次只拿走一个前提。把入夜后维修员换位置的情况单列。","已接单、未结算、两件齐全、和维修员同处，四项同时成立才交货。夜间他在工坊，旧坐标不再算数。","位置错误时不能扣货。在夜间换到正确地点，无需重新接单即可成功。","接单、齐全、同地、已结算、可交","是、是、否、否、否"],["风暴打断后从哪一步恢复","","接单后拿一件，点「风暴」，再试拾取和交还。观察哪些动作被挡住。","恢复后补齐并交还。另开一轮，只改成主动取消，比较保留物、追踪和下一个目标。","风暴临时中止接单中的行动，恢复会回到之前的进度。取消解除委托并保留零件，需要重新对话。","中断期间不能偷偷完成，恢复后原件仍在，重接不会多发。","原因、中断前、恢复动作、保留、是否重接","风暴、持有A、恢复、A、否"],["一件物品能被两个任务看到吗","","开启旁支「仓库盘点」。在仓库拿到 A 后重放这条拾取事件。","再捡 B 并交给维修员。对照主线背包、盘点记录和事件号。回仓库再次尝试捡 A。","盘点只记录见过的编号，不消耗零件。主线交货后背包为空，盘点仍有 A 和 B。同一拾取回调不应多算。","区分同一事件重发与同一地点再次互动。两种输入都不会产出第三件。","事件号、主线库存、旁支记录、能否扣物、结果","pick_A、1、A、仅主线、重放无变化"],["让每句对白都能指向下一步","","在白天码头打开对话。先选「再想想」，再打开一次选择接单。","分别在缺一件、两件齐全、交付之后写一句话。每句补可见条件、下一节点和是否扣物。","“仓库那枚你已经找到了，再去工坊看看。”只在有 A 缺 B 时成立。换成只拿到 B，地点也得换。","把两个缺件状态对调，检查提示有没有把人送回已清空的地点。","文本号、条件、对白、后继、消耗","need_B、仅持A、去工坊看看、工坊、无"],["走近、开口和接单是三件事","","在码头读当前提示。点「对话」后尝试离开，观察输入是否仍属于对话框。","先退出，再去仓库远程呼叫。回码头接单，重开对话，确认不会重复创建任务。","靠近可以看到维修员，点对话才出现选项。退出只还给玩家移动控制，委托内容没变。","远处、对话中、退出后都试过。把每种情况下允许的输入写清。","阶段、可见对象、输入、反馈、控制方","对话中、维修员、去仓库、请先结束对话、对白"],["地图标错了，还是玩家没看见","","先只拿 A，读下一站。打开「错指地点」重做一次，分别看仓库与工坊。","保持物品不动，比较提示文字、实际可拾取地点和标记。再关闭追踪，仅凭场景标签操作。","背包已有 A，文字要求 B，错误标记仍指仓库。能复现的是两种信息相互矛盾，不能据此断言玩家没认真读。","关闭故障后标记指工坊。失去标记仍能从名称、物件与对白找到目标。","观察点、需要、文字、标记、实物","仓库、B、去工坊、仓库、工坊有B"],["用六格预演交还和被拒的时刻","","把一趟交还拆成到码头、对话、拿 A、被拒、补 B、开路六格。","每格画一幅简图，写按了什么、谁回应、画面变了什么。用记录里的步骤号把被拒和补件两格接上。","第 4 格若直接切到开路，读者看不到缺件的后果。保留背包 1 和工坊提示，下一格才有行动依据。","只看六格也能找到欠缺的零件。成功一格须显示门已打开。","格、画面、输入、状态、下一步","4、码头、交还、仍缺B、去工坊"],["接单后隐藏追踪，任务还在吗","","接单并拿到 A。先关闭追踪，再读一次背包和任务状态。","在脚本中找到接单、切换追踪和绘制提示三处。画出谁写入状态，谁只负责读取，重新开启并核对目标。","隐藏追踪时仍是 1 件。继续领取 B 再打开追踪，目标应跳到维修员，不能回到 A。","追踪开关往返两次，物品、余额和完成字段没有变化。","步骤、事件、存量、追踪、显示","2、关闭追踪、1、关、隐藏"],["相同的拾取回调重来一次","","拿 A 后记录事件号。依次点「重放拾取」和「送入错件」。","把这两条输入送进同一张判断表，再捡 B。检查事件白名单和去重分别挡住了哪一种输入。","pick_A 重放时编号已存在。pick_X 是第一次收到但不属于目标。两条都不能把 1 变成 2。","只允许两个不同的有效编号。提交后重放仍不能增加库存。","输入、是否目标、是否见过、计入、库存","pick_X、否、否、否、1"],["交还中途失败，谁来补那十枚币","","两件齐全时打开「写入失败」，尝试交还。把失败前后的背包、路、余额和电池并排放。","关闭故障，重试并保存。读回后再交一次。把扣物、给钱、通路和已结算标志圈为一组。","模拟失败时整组保持原值。成功后 0 件、路开、10 币、1 电池同时成立。这只是本地状态演算，服务端还要验证真实事务。","故障前后零变化。成功重试和读回再交合计只得 10 币。","注入、库存、路、余额、已结算","写入失败、2、关闭、0、否"],["换场景、读档和新开局有什么区别","","在持有 A 时保存。再拿 B 后切换场景，核对是否仍有两件。","读回早先的存档，再点新一轮。把各自的地点、库存、追踪和已结算字段填在四列里。","换场只把人送回码头，进度仍为两件。读档回到仅有 A 的时刻。新一轮从空背包开始并清空页内存档。","独立复测完成后保存再读。下载的 JSON 是查看证据，页内读档只读本轮的快照。","动作、位置、库存、已交、追踪","读档、仓库、1、0、开"],["哪句只是打听，哪句真的用掉电池","","交还两件，先按「问居民」。画出此时还能保留的两个去向，再选择一条。","把询问画成能返回的边，把供电画成不可同时通过的两条边。标明电池从哪里来。","问路不扣电池。点亮灯塔或启动渡船会用掉唯一一枚。想对比另一条路，先在选择前保存。","询问两次仍保留两种选项。供电后没有第二次机会，不能靠重进场景复制。","节点、条件、输入、消耗、去向","居民、已开路、打听、0、返回选择"],["灯塔和渡船会让玩家去哪儿","","在供电前保存。先点亮灯塔，试「看航标」和「乘船」，记下哪里能去。","读回同一存档，改选渡船。重复上轮的两个操作，给两条路线各写一行世界变化。","灯塔亮时能辨认航标，渡船仍停运。船动时可抵达对岸，却读不到夜航标识。两条路都已完成主任务。","两轮只改选择。至少有一个后续操作的可用性发生反转，且余额不变。","选择、电池、航标、过河、余额","渡船、0、不可读、可用、10"],["把任务、界面和世界状态摆在一起","","选择灯塔，保存并切场。分别读路、电池、塔、船、钱和当前提示。","检查塔与船不能同时启动。再开新一轮，在缺 B 时开启错指标记，对比界面异常与真实逻辑异常。","选择前两者都灭也合法。选择后只能有一项启动。背包正确、箭头错误时先检查显示的数据源。","表里包含判定成立的前提。写出哪个观察能证明只是标记出错。","时点、塔、船、电池、结论","交后未选、关、关、1、合法"],["第一次试玩卡在哪里","","给同伴一句目标“让维修员开通检修道”。征得同意后，只记第一次停住的位置与接下来的动作。","保留原话。独自练习时用故障开关复现标记问题，单列为自测。修正标记后按原步骤再走。","“拿 A 后又回到仓库”是动作；“认为两件都在仓库”是猜想。可以追问当时依据了哪条提示。","版本、前置、最短输入、预期、结果和复查俱全。自测不能填写成他人访谈。","来源、版本、输入、观察、待查","自测、错标版、先拿A、箭头指仓库、恢复正常再试"],["让两条路线从新局各走完一次","","打开回归表。先从新一轮跑完灯塔，切场再交还一次。保存日志后从新局改走渡船。","给每条路线单独记开始、交付、选择和最后验证四个步骤号。没试过的项目保留待测。","只用选择前的快照比较结局，能验证差异，却没覆盖两次前置流程。回归要保留两份独立起点。","两轮各得 10 币。重复交还、重放、取消、恢复与错误输入都能找到记录。","轮次、路线、终态、奖励、证据","甲、灯塔、可读航标、10、填写步骤号"],["把一句提示追到负责的人和文件","","从 need_B 找到中文和英文，写出被哪段条件调用、在哪个界面出现。","将维修员、零件、对白、标记、音效占位和触发规则分别列项。修改一句文本后列出需要复查的节点。","need_B 只描述还差 B。翻译不应改变取货点。若资源复用在对白与追踪里，两处都要看。","逐项能追到编号、版本、负责人和试验方式。没有实物的音效标为占位。","编号、来源、触发、读取方、负责人","need_B、对白表、缺B、任务栏与NPC、文案"],["两条录像从哪一秒开始看","","用一段连续录屏展示从空背包到第一次交还。把被拒、开路和供电留在画面里。","第二条保持相同起点，换一个供电对象。用日志步骤对齐录屏时间码，突出供电后的操作差异。","给评审的目录可以写“片段 B，首次交还，随后能乘船”。具体秒数取自自己的文件，不能拿步骤号代替。","两段都能辨认版本和起始状态。录屏未完成时只交镜头计划并注明进度。","文件、时间码、步骤、画面、验证","B片段、待录、交还后、渡船开动、能过河"],["用一个缺陷讲清任务怎样改好","","从自己的日志选一处可复现问题。用一页排出原始条件、玩家行为、改动、两次复测和未解决的限制。","对照《雾城信使》补充昼夜维修员、跨地图和重复回调。把浏览器演算、引擎白模、正式演出分开标注。","先给出错误箭头如何复现，再展示改正后到工坊的记录。面试时解释为什么只改显示而没改交货逻辑。","读者能从文档找到对应图、输入、录像和负责范围。未经制作的工程功能不算完成。","问题、证据、改动、复测、范围","错指仓库、两份日志、修正标记、两路线通过、课堂样例"]];
const names=['交还两件零件','状态与例外','对白与现场','脚本与存档','唯一的电池','回归与交付'];
const jd='https://kurogame.jobs.feishu.cn/campus/position/7674847000715086106/detail';
const refs=[
 ['Paweł Sasko · GDC 任务设计议题','https://gdcvault.com/play/1028897/10-Key-Quest-Design-Lessons','玩家为什么愿意帮忙？先用一句话解释不修检修道会怎样。'],
 ['Godot · 使用信号','https://docs.godotengine.org/zh-cn/stable/getting_started/step_by_step/signals.html','在纸上标出发出拾取事件的对象，以及订阅它的两个任务。'],
 ['inkle · 分支写作教程','https://www.inklestudios.com/ink/web-tutorial/','读 choices 和 diverts 部分，把“再想想”接回原对话。'],
 ['Godot · 保存游戏','https://docs.godotengine.org/zh-cn/stable/tutorials/io/saving_games.html','把需要存储的字段和可以重新计算的显示内容分开。'],
 ['Paweł Sasko · GDC 选择与后果','https://gdcvault.com/play/1028897/10-Key-Quest-Design-Lessons','在做出决定前，玩家能否预见会失去哪种行动？'],
 ['The Level Design Book · 试玩观察','https://book.leveldesignbook.com/process/blockout/playtesting','让试玩者自己选方法，先记下他怎么走，再询问原因。']
];
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
const words={
 offer:['潮水快淹到栈桥了。找两件零件回来，我就能打开检修道。','The tide is rising. Bring me two parts and I can open the service path.'],
 start:['先到仓库拿 A，再去工坊拿 B。','Get A at the warehouse and B at the workshop.'],
 need_A:['还差 A，去仓库看看。','Find part A at the warehouse.'],
 need_B:['还差 B，去工坊看看。','Find part B at the workshop.'],
 ready:['两件齐了，交给维修员。','Hand both parts to the mechanic.'],
 done:['检修道开了。旧电池只能供一处使用。','The path is open. The cell can power just one site.'],
 storm:['潮水涌上来了，先恢复行动。','High water. Resume the job first.'],
 tower:['灯塔亮了，能看清航标了。','The lighthouse reveals the channel marks.'],
 boat:['渡船开动了，可以过河。','The ferry can now cross.']
};
const cases=[
 ['T01','接单后只有 A','交还','仍缺 B，不扣物'],
 ['T02','先拿 A','接单、取消、再接','保留 A，缺 B'],
 ['T03','拿 A 后','重放拾取、送错件','库存仍为 1'],
 ['T04','接单且持一件','风暴、恢复','保留一件'],
 ['T05','持两件回码头','入夜、交还','维修员在工坊，拒绝'],
 ['T06','合法交还前','写入失败、交还','两件仍在，没发钱'],
 ['T07','正常交还后','切场、再交还','10 币，不重发'],
 ['T08','开路拿到电池','询问、供灯塔、再供船','航标可见，渡船停运'],
 ['T09','另起新局完成交还','供渡船、乘船','上对岸，灯塔未亮'],
 ['T10','保存时持 A','拿 B、读档','只有 A，B 可以再取']
];
const initial=()=>({place:'码头',night:false,accepted:false,paused:false,bag:[],seen:[],paid:false,tracked:true,power:'',stocktake:false,observed:[],dialog:false,last:''});
function info(s,words,flags){
 const npc=s.night?'工坊':'码头',near=s.place===npc,n=s.bag.length;
 const state=s.paid?'已交付':s.paused?'风暴中断':!s.accepted?'未接取':n===2?'可交还':'进行中';
 const id=s.paid?s.power||'done':s.paused?'storm':!s.accepted?'offer':!n?'start':n===2?'ready':s.bag.includes('A')?'need_B':'need_A';
 let target=s.paid||s.paused?'无':!s.accepted||n===2?npc:id==='need_B'?'工坊':'仓库';
 if(flags.wrong&&id==='need_B')target='仓库';
 return {npc,near,n,state,id,tip:words[id][0],target:s.tracked?target:'隐藏',money:s.paid?10:0,submitted:s.paid?2:0,battery:s.paid&&!s.power?1:0}
}
function step(s,key,flags,words,info){
 const r=info(s,words,flags);
 if(s.dialog&&!['accept','close'].includes(key))return '请先结束对话';
 if(key==='close'){s.dialog=false;return '结束对话，恢复移动'}
 if(s.paused&&!['resume','cancel'].includes(key))return '风暴中断，请恢复或取消委托';
 if(['码头','仓库','工坊'].includes(key)){s.place=key;return '到达'+key}
 if(key==='clock'){s.night=!s.night;return s.night?'入夜，维修员移到工坊':'天亮，维修员回到码头'}
 if(key==='talk'){if(!r.near)return '这里找不到维修员，请到'+r.npc;s.dialog=true;return '维修员说“'+r.tip+'”'}
 if(key==='accept'){
  if(!s.dialog||!r.near)return '请先和维修员对话';
  s.dialog=false;if(s.paid||s.accepted)return '委托已有记录，不会重复创建';
  s.accepted=true;return '接单成功，已有零件也算'
 }
 if(key==='collect'||key==='repeat'||key==='wrong'){
  const part=key==='wrong'?'X':key==='repeat'?s.last:({仓库:'A',工坊:'B'})[s.place];
  if(!part)return key==='repeat'?'还没有拾取记录':'这里没有目标零件';
  if(!['A','B'].includes(part))return 'pick_X 不是目标物品';
  if(s.seen.includes(part))return 'pick_'+part+(key==='repeat'?' 重放被拒':' 已经取走');
  s.last=part;s.seen.push(part);s.bag.push(part);if(s.stocktake)s.observed.push(part);return 'pick_'+part+' 已入包'
 }
 if(key==='side'){if(s.stocktake)return '盘点已开启';s.stocktake=true;return '从现在起登记新拾取，不补记旧事件'}
 if(key==='submit'){
  if(s.paid)return '已经交还，不再发奖';
  if(!s.accepted)return '还没接单';
  if(!r.near)return '维修员在'+r.npc+'，请当面交还';
  if(r.n!==2)return r.tip;
  if(flags.fail)return '模拟写入失败，整笔未生效';
  s.bag=[];s.paid=true;s.accepted=false;return '收到两件零件。检修道开放，获得 10 币和 1 枚电池'
 }
 if(key==='track'){s.tracked=!s.tracked;return s.tracked?'显示追踪':'隐藏追踪'}
 if(key==='cancel'){if(s.paid)return '已交付，不可撤销';if(!s.accepted)return '还没接单';s.accepted=false;s.paused=false;return '已取消，保留实物和追踪偏好'}
 if(key==='storm'){if(!s.accepted)return '当前没有进行中的委托';s.paused=true;return '行动中断，原物品保留'}
 if(key==='resume'){if(!s.paused)return '当前无需恢复';s.paused=false;return '恢复上次进度'}
 if(key==='travel'){s.place='码头';return '切换场景，回到码头，委托状态保留'}
 if(!s.paid)return '先交货开通检修道';
 if(key==='ask')return '居民说“灯塔能照出航标，渡船能带你过河。只有一枚电池。”';
 if(key==='tower'||key==='boat'){if(s.power)return '电池已经用完';s.power=key;return words[key][0]}
 if(key==='cross'){if(s.place==='对岸')return '已经抵达对岸';if(s.power!=='boat')return '渡船未通电';s.place='对岸';return '已到对岸'}
 if(key==='read')return s.power==='tower'?'看清航标 07':'灯塔未亮，无法辨认'
}
const groups=[
 ['行动',['码头','去码头'],['仓库','去仓库'],['工坊','去工坊'],['talk','对话'],['collect','拾取'],['submit','交还'],['clock','切换昼夜']],
 ['接单与恢复',['cancel','取消委托'],['storm','风暴'],['resume','恢复'],['track','切换追踪'],['travel','切换场景'],['side','仓库盘点']],
 ['检修道',['ask','问居民'],['tower','点亮灯塔'],['boat','启动渡船'],['read','看航标'],['cross','乘船']],
 ['检查与存档',['repeat','重放拾取'],['wrong','送入错件'],['save','保存'],['load','读档'],['new','新一轮']]
];
function drive(initial,info,step,words,csv){
 let $=k=>document.getElementById(k),s=initial(),saved=null,round=1,rows=[];
 const put=(k,t)=>$(k).textContent=t;
 const flags=()=>({fail:$('fail').checked,wrong:$('mis').checked});
 function paint(action,msg){
 let f=flags(),r=info(s,words,f);
 put('top',s.place+' · '+(s.night?'夜':'昼')+'　维修员在'+r.npc+'　'+r.state);
 put('money','库存 '+r.n+'（'+(s.bag.join('、')||'空')+'）　已交 '+r.submitted+'　余额 '+r.money+' 币　电池 '+r.battery);
 put('world','检修道'+(s.paid?'通行':'关闭')+'　灯塔'+(s.power==='tower'?'亮':'灭')+'　渡船'+(s.power==='boat'?'通电':'停运')+'　盘点 '+(s.stocktake?s.observed.join('、')||'空':'未接'));
 put('tip',(s.dialog?'':r.tip+'　')+'标记 → '+r.target);
 put('active',s.dialog&&action==='对话'?'':msg);$('dialog').hidden=!s.dialog;
 $('load').disabled=!saved;$('accept').hidden=s.paid||s.accepted;
 put('who',s.dialog?'维修员　'+r.tip:'');
 for(let el of document.querySelectorAll('[data-place]'))el.setAttribute('aria-pressed',String(el.id===s.place));
 let row=[round,rows.length+1,action,msg,s.place,r.npc,r.state,s.bag.join('+')||'空',r.submitted,r.money,r.battery,s.power||'无',r.target,r.id,s.observed.join('+')||'空',+f.fail,+f.wrong];rows.push(row);
 put('log',rows.slice(-15).reverse().map(v=>'第'+v[0]+'轮 #'+v[1]+'　'+v[2]+' → '+v[3]+'　库存 '+v[7]+' / '+v[9]+'币').join('\n'));
 put('state',JSON.stringify(s,null,2));put('round','第 '+round+' 轮 · 步骤 '+rows.length)
 }
 function download(filename,text,type){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
 }
 $('board').onclick=e=>{
 let b=e.target.closest('button');if(!b)return;
 let k=b.id,msg='';
 if(k==='export')return download('潮灯-事件.csv',csv([['轮次','步骤','输入','结果','位置','维修员','阶段','库存','已交','余额','电池','供电','标记','文本号','盘点','写入故障','标记故障'],...rows]),'text/csv;charset=utf-8');
 if(k==='snapshot')return download('潮灯-快照.json',JSON.stringify({version:1,round,step:rows.length,state:s,derived:info(s,words,flags()),flags:flags()},null,2),'application/json');
 if(k==='new'){round++;s=initial();saved=null;$('mis').checked=$('fail').checked=false;msg='已重开，清空本轮快照与故障开关'}
 else if(k==='save'){saved=structuredClone(s);msg='已在本页保存，覆盖前一个存档'}
 else if(k==='load'&&saved){s=structuredClone(saved);s.dialog=false;msg='读回保存时的状态，结束临时对话。故障开关不随存档改变'}
 else msg=step(s,k,flags(),words,info);
 paint(b.textContent,msg)
 };
 $('board').onchange=e=>{if(e.target.type==='checkbox')paint(e.target.parentNode.textContent,e.target.checked?'开启故障':'关闭故障')};
 paint('开始','从码头出发，可以先捡，也可以先接单。')
}
function graph(){
 const ns=[['未接单',60,120],['接单 · 0 或 1 件',270,120],['齐备 · 2 件',500,120],['开路 · 10 币',720,120],['风暴',270,300],['灯塔',950,50],['渡船',950,220],['已先取两件',270,5]];
 const ls=[[0,1,'接单'],[1,2,'补齐'],[2,3,'当面交还'],[1,4,'中断'],[4,1,'恢复'],[2,4,'中断'],[4,2,'原有两件'],[1,0,'取消'],[2,0,'取消保留实物'],[3,5,'消耗电池'],[3,6,'消耗电池'],[0,7,'先捡'],[7,2,'再接']];
 return '<mxfile><diagram name="潮灯"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/>'+ns.map(([t,x,y],i)=>'<mxCell id="v'+i+'" parent="1" vertex="1" value="'+t+'" style="rounded=1;whiteSpace=wrap;"><mxGeometry x="'+x+'" y="'+y+'" width="150" height="56" as="geometry"/></mxCell>').join('')+ls.map(([a,b,t],i)=>'<mxCell id="e'+i+'" parent="1" edge="1" source="v'+a+'" target="v'+b+'" value="'+t+'" style="curved=1;endArrow=block;"><mxGeometry relative="1" as="geometry"/></mxCell>').join('')+'</root></mxGraphModel></diagram></mxfile>'
}
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}
const brief='雾港的栈桥快被潮水淹没。维修员答应修好检修道，条件是收到仓库的 A 和工坊的 B。白天他在码头，入夜后改去工坊。交还一次会开路，给你 10 币和一枚只能用一次的电池。';
const rules='已拿的零件在接单前也算，取消不会收走。只有交给维修员才扣两件。修好路以后，再决定把电池给灯塔还是渡船。';
const how=['第一次先带一件回去，看看谁告诉你还缺什么。','试试风暴、取消、重放。每次只改一个条件，写下背包和任务各自的变化。','在码头对话，比较接单和再想想。再切换昼夜，看看该去哪里找人。','保存一次，改变背包后再读档。用快照检查哪些变化被还原。','交还后先保存。分别给灯塔和渡船供电，再试读航标与乘船。','两条线分别从新局开始，带上一次失败和恢复记录。'];
function html(g){
 let button=([k,v])=>'<button type="button" id="'+k+'" '+(['码头','工坊','仓库'].includes(k)?' data-place':'')+'>'+v+'</button>';
 let controls=groups.map(([title,...items],i)=>'<fieldset><legend>'+title+'</legend>'+items.map(button).join('')+'</fieldset>').join('');
 let page='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>潮灯 · '+names[g]+'</title><style>*{box-sizing:border-box}body{color:#f9f7f2;background:#101319;max-width:1040px;margin:20px auto;font:16px/1.65 system-ui;padding:0 16px}h1,h2,p{margin:6px 0 12px}h1{font-size:28px}h2{font-size:20px}nav{display:flex;gap:16px;flex-wrap:wrap}article,section{border:1px solid #48525f;border-radius:13px;background:#1d222c;padding:16px;margin:16px 0}a,small,legend,summary{color:#ffc381}fieldset{border:1px solid #4c6174;margin:8px 0;min-width:0;border-radius:10px;padding:7px}button{cursor:pointer;min-height:42px;font:inherit;border:1px solid #718397;border-radius:7px;background:#222e3b;color:#f7faff;margin:3px;padding:4px 11px}button[aria-pressed=true],#submit,#accept{background:#ffad5e;color:#241604;font-weight:700}button:focus-visible,a:focus-visible{outline:3px solid #fff}button:hover{border-color:#ffc381}button:disabled{opacity:.5}summary{padding:6px 0;cursor:pointer}#dashboard{padding:10px 12px;border-radius:9px;background:#112332;color:#dceeff}#top{font-size:18px}#active{display:block;color:#8effd8;font-weight:bold}#dialog{border:1px solid #facc82;padding:8px}#tip{color:#ffd19d}label{display:inline-block;padding:8px}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.7 system-ui}#controls,#tasks{display:grid;grid-template-columns:1fr 1fr;gap:10px}#tasks article{margin:0}#tasks b{color:#ffcb8e}@media(max-width:710px){#controls,#tasks{display:block}#tasks article{margin:12px 0}body{padding:0 8px}section,article{padding:10px}#dashboard{font-size:14px;position:sticky;top:0;z-index:2;box-shadow:0 4px 9px #14141dda}#top{font-size:16px}}@media(max-height:570px){#dashboard{position:static}}</style><body><small>GAME CAREER LAB　·　任务策划　/　原创课堂练习</small><h1>潮灯 · '+names[g]+'</h1><nav><a href="#board">试走</a><a href="#tasks">四课任务</a><a href="#notes">日志和存档</a><a href="#file">文件说明</a></nav><p>'+brief+'</p><p>'+how[g]+'</p><section id="board"><small id="round"></small><div id="dashboard"><b id="top"></b><div id="money"></div><div id="world"></div><div id="tip"></div><output id="active" aria-live="polite"></output><div id="dialog" hidden><div id="who"></div><button id="accept">接单</button><button id="close">再想想 · 结束对话</button></div></div><div id="controls">'+controls+'</div><label><input type="checkbox" id="mis">错指地点（缺 B 时）</label><label><input type="checkbox" id="fail">写入失败（交还时）</label><details><summary>怎么走，怎样算完成</summary><p>按地点按钮直接移动。白天在码头点对话，再接单。去仓库拾取 A，回码头交还，读一遍提示。去工坊拾取 B，回到维修员身边再交还。'+rules+'</p><p>盘点只登记开启后拾取的编号。重放只发送最后一个有效拾取。切换场景只把人送到码头，昼夜另行切换。</p></details><h2 id="notes">操作记录</h2><p>页内存档只有一个，切换新一轮会清空存档，保留各轮日志。离开页面前下载证据，JSON 供查看，不会自动导入。</p><button id="export">导出各轮 CSV</button><button id="snapshot">下载当前快照 JSON</button><details><summary>查看状态字段</summary><pre id="state"></pre></details><details><summary>最近 15 步</summary><pre id="log"></pre></details></section><div id="tasks">'+data.slice(g*4,g*4+4).map(([t,,start,op,model,check],i)=>'<article><small>专项 '+pad(g*4+i+1)+'</small><h2>'+t+'</h2><p>'+start+'</p><p>'+op+'</p><a href="'+pad(g*4+i+1)+'-练习.csv">打开练习表</a><details><summary>对照思路</summary><p>'+model+'</p><b>自查</b><p>'+check+'</p></details></article>').join('')+'</div><section id="file"><h2>用自己的记录替换示例</h2><p>在「潮灯.drawio」中修改节点，打开方式为 diagrams.net 的「从设备打开」。用文本编辑器查看「规则.js」里的 step 和 info，页面内已带相同逻辑，修改副本不会自动改变本页。对白表中每条文本有唯一编号。回归表中的测试需要逐条走，未实测前保留待测。</p><p>这是浏览器中的状态原型。课程要求引擎脚本、实机录像或同伴试玩时，请另做并注明来源。</p><a href="'+refs[g][1]+'">'+refs[g][0]+' ↗</a><p>'+refs[g][2]+'</p></section>';
 return page+'<script>('+drive.toString()+')('+[initial,info,step,JSON.stringify(words),csv].join(',')+')<\/script></body></html>'
}
function pack(g){
 let o={'先读我.html':html(g),'潮灯.drawio':graph(),'对白.csv':csv([['文本号','简中','英文'],...Object.entries(words).map(([k,v])=>[k,...v])]),'规则.js':"const words="+JSON.stringify(words,null,2)+";\n"+[initial,info,step].map((f,i)=>i?f.toString():'const initial='+f.toString()+';').join('\n')+'\n// 示例　let s=initial();step(s,"talk",{},words,info);',
 '回归.csv':csv([['用例','条件','操作','预期','实测','证据'],...cases.map(r=>[...r,'待测',''])]),
 '简报.md':'# 潮灯　任务 '+pad(g+1)+'　'+names[g]+'\n\n'+brief+'\n\n'+rules+'\n\n## 我的任务\n人物与困难 ______\n玩家能做什么 ______\n做完有什么变化 ______\n\n## 交接\n对白号 ______\n地点和时段 ______\n事件和写入字段 ______\n异常与恢复 ______\n\n## 复核\n轮次与步骤 ______\n记录文件 ______\n已验证 ______\n仍需确认 ______\n\n[库洛校招岗位索引]('+jd+') · [课程延伸]('+refs[g][1]+')'};
 for(let n=4*g+1;n<=4*g+4;n++)o[pad(n)+'-练习.csv']=sheet(n);
 if(g===2)o['六格分镜.csv']=csv([['格','草图文件','地点','操作','画面或台词','步骤号'],...[1,2,3,4,5,6].map(i=>[i,'','','','',''])]);
 if(g===5)o['案例页.md']='# 一次任务修订　版本 ______\n\n我负责 ______\n读者需要知道的前置 ______\n\n## 为什么要改\n复现步骤 ______\n原始结果 ______\n改动文件 ______\n\n## 两条路线\n灯塔　日志、录像、时间码 ______\n渡船　日志、录像、时间码 ______\n\n## 仍未验证\n限制 ______\n实测设备 ______';
 return o
}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 q229'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
.q229-kit,.q229-steps,.q229{scroll-margin-top:160px;overflow-wrap:anywhere}
.q229-kit summary,.q229-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.q229-kit summary:after,.q229-steps summary:after{content:' ＋'}
.q229-kit details[open]>summary:after,.q229-steps details[open]>summary:after{content:' －'}
.q229 a,.q229-kit a,.q229-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.q229-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.q229-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.q229-kit details{margin:7px 0}.q229-kit p{margin:6px 0}.q229-kit button{white-space:normal}
.q229-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.q229-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
#q229-hint,#q229-version,#q229-last{background:#152739;color:#dff1ff;border-left:3px solid #ec9d59;padding:10px 14px;line-height:1.65;margin:.6em 0;overflow-wrap:anywhere}
#q229-near{display:flex;gap:6px;flex-wrap:wrap}#q229-near button{min-height:42px}
#q229-log{display:none}
@media(max-width:720px){#q199-trace table{display:none}#q229-log{display:block}#q229-log div{border-bottom:1px solid #445365;padding:9px 0;overflow-wrap:anywhere}#q229-log b{display:block;color:#ffc489}#q229-log small{display:block;color:#cadfec}}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">库洛游戏 · 任务策划校招 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>潮灯 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，按地点移动。先试走，再填「'+pad(n)+'-练习.csv」。</p><details '+(n===1?'open':'')+'><summary>委托内容与交还规则</summary><p>'+brief+'</p><div class="q229-rolecard"><span>仓库 · 零件 A</span><span>工坊 · 零件 B</span><span>码头 · 白天交货</span></div><p>'+rules+'</p></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>日志保留每次输入与结果，页内存档只保留最近一次。退出前请导出 CSV。引擎工程、实机录像和真人观察要另行完成。</p></details>','study225 material225 q229-kit');
 q('button',b).onclick=()=>v40Download(path224.zip(pack(g)),pad(g+1)+'-潮灯-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 试交两件零件':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>先花半小时了解'+job+'的工作范围。用半小时试着交一件和两件零件。接下来一小时画状态图，一小时写委托和奖励，留一小时给取消、重接和第二次交还。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 q229-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const basic=[{1:1,2:22,3:23,4:24,5:3,6:2,7:6,8:15,9:11,10:12,11:10,12:11,13:13,14:14,15:15,16:16,17:9,18:10,19:11,20:12,21:20,22:21,23:22,24:24},{1:1,2:2,3:6,4:17,5:3,6:9,7:19,8:20}];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.q229=n;set('.v40-lesson-head h2',title);intro(el,n);
 if(goal){let jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(n===1||n===22||n===24?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 if(!guide)return;
 set('h3','动手做 · '+title,guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=['打开简报，用纸笔或 diagrams.net 编辑潮灯.drawio。图中留了取消和恢复的回路。','在离线页导出快照和事件表。动作看 CSV，持有物和任务开关看 JSON。','在对白表查文本号，对比分镜格与实际出现的提示。文本表只供改稿，离线页内置原始台词。','用文本编辑器查规则.js。step 处理输入，info 计算提示和可见状态。正式脚本需另接引擎。','比较两轮导出的事件表。先用供电前的存档做对照，再从新局独立复测。','回归表逐条写实测步骤。案例页留出录像时间码、本人负责部分和未验证范围。'][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 if(n<24){let f=q('.v202-finish',guide);if(f)f.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 for(let b of all(':scope>button',guide))if(b.textContent.includes('CSV')||b.classList.contains('w222-save'))b.remove();
 set(':scope>.career-source','练习表第一行是字段，第二行是示例。空行从自己的观察开始。',guide);
 let b=make('<button class="secondary">下载本课练习表</button><button class="secondary">另存步骤与资料</button>','actions225');
 b.firstChild.onclick=()=>v40Download(new Blob([sheet(n)],{type:'text/csv;charset=utf-8'}),pad(n)+'-练习.csv');
 b.lastChild.onclick=()=>v40Download(new Blob([csv([['课题','起点','操作','示例','复核'],[title,begin,op,model,check],refs[g].slice(0,2),['岗位实例',jd],...all('.w222-compare a',guide).map(a=>[a.textContent,a.href])])],{type:'text/csv;charset=utf-8'}),pad(n)+'-步骤与资料.csv');guide.append(b)
}
v40MountLecture=function(root,t,s,m,l,lab=''){
 const el=main(root,t,s,m,l,lab);if(!el||t.name!==role)return el;const n=m*4+l+1;
 if(s===2&&data[n-1])mount(el,n);
 else if(basic[s]?.[n]){let a=basic[s][n];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《潮灯》</b>　'+data[a-1][3]+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let plan=all('.v209-cra-grid li a',target).find(a=>[addr(1),addr(2)].includes(a.hash));if(plan){plan.href=addr(1);plan.textContent=data[0][0];let task=q('small',plan.closest('li'));if(task)task.textContent='任务简报与状态图';
 if(q('#cra31-weekly')?.value==='4'){let p=q('p',plan.closest('article'));if(p)p.textContent='半小时看岗位、半小时试交还，一小时画状态图，一小时写简报，最后一小时取消重接再复测。'}}
 if(plan||!q('.v209-cra-grid',target))target.prepend(make('<b>第一份任务简报</b><p>只捡到一件零件时，维修员应该怎么回应你？'+link(1,'开始第一周 →')+'</p>'));
 return r
};
const draw=dbList27;
dbList27=function(selector,...args){
 const ret=draw(selector,...args);
 if(selector==='#v4-jd-list'){
 q('#q229-jd')?.remove();let list=q(selector);
 if(list&&q('#v207-jd-role')?.value===role&&q('#v4-jd-tier')?.selectedOptions[0]?.text==='实习'&&list.textContent.includes('标题直接匹配 0 条')){
 let tip=make('<b>用哪条职责做作业？</b><p>这次没有直接匹配的实习标题。可以借校招的任务流程与白模职责练手，引用时保留校招标识。'+job+'</p><button class="secondary">改看校招</button>');tip.id='q229-jd';list.before(tip);q('button',tip).onclick=()=>{let e=q('#v4-jd-tier');e.selectedIndex=Array.from(e.options).findIndex(o=>o.text==='校招');e.dispatchEvent(new Event('change',{bubbles:true}))}
 }}return ret
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 任务简报 →';let p=q('p',sel.parentElement);if(p)p.textContent='帮维修员找两件零件。先交一件，再交两件，写下他说了什么，路通了没有。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#q229-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>如何练习任务实作</b><p>公开题目可能缺少可复现素材。需要完整题干时，可到原创模拟题练「三段式可分支任务切片」。</p><a href="#interview/mock/'+encodeURIComponent(role)+'">打开《雾城信使》 →</a>':'<b>从《潮灯》到《雾城信使》</b><p>先用两件零件试出最短失败路径。限时题再加入昼夜位置和跨地图条件。实战要从空场景独立实现 NPC 任务链，记录两条能跑通的路线。</p>'+link(6,'拆条件')+'　'+link(16,'查存档')+'　'+link(21,'做回归'));
 x.id='q229-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.q229||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.q229='1';a.href=addr(1);a.textContent='试交两件零件 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='维修员要两件零件。只带一件回来，写一句让玩家知道接下来去哪儿的对白。'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}


 if(name==='reports')q('#app h1')?.after(make('<details><summary>任务策划 · 潮灯</summary><p>六组练习沿用同一套规则。下载后解压打开「先读我.html」，到码头对话并接单。分别到仓库和工坊取零件，再找维修员交还。对比重复交货、风暴恢复和两个供电结局。退出前导出步骤和快照。任务网络实验用独立的信标预设，联调实验用单箱交接，所需数量以各自规则为准。</p>'+link(1,'看第一周 →')+'</details>'))
 if(name==='experiments'){
 const id=location.hash.split('/')[1],guide=q('.v203-lab-first');
 if(guide&&id==='quest-network')guide.innerHTML='<summary>入门任务 · 两条路都能点亮信标吗？</summary><p>选互斥分支，进入试玩。先接 q1，再到管理员旁按 E，交付后只接 q2 或 q3 之一。q2 要收两份原料，q3 到观测区按 E。交付所选分支后，分别接取并完成 q4 设备、q5 提交处。记录 A，重开走另一条路再记录 B。两轮比较奖励和关闭的分支。事件调试台会绕过走位。</p>';
 if(guide&&id==='quest-handoff')guide.innerHTML='<summary>入门任务 · 切场后物资和奖励还在吗？</summary><p>从标准版开始。和 D 对话，选 A 走上排或选 B 走下排，靠近对应箱子互动。带货后触发风暴，先恢复再切场，确认物品还在，再找 R 交接两次。重开走另一条线。最后只关掉防重复奖励，部署并重试。重新部署会清空旧构建的实走证据，请先导出。</p>';
 }
};
v204LabManifest.q155Mount=['quest-network-core-v229.js?v=229','quest-network-ui-v229.js?v=229'];
v204LabManifest.q199Mount=['quest-handoff-core-v229.js?v=229','quest-handoff-ui-v229.js?v=229'];
return {pack,data,addr,info,step,initial}
})();