const pm251=(()=>{const role='项目管理',data=[["第十天，玩家能走过这座桥吗（Project Scope）","","打开「先读我」，先试一回空手修桥，再拿一块木板试一次。观察工具提示、库存和桥面。","把必须出现的结果写给验收人，再把可以延期的内容移到另一栏。先别填完整日历。","第十天，测试同学用交付版从入口拿板、修好桥并走到出口。桥上要不要飘旗，下周再说。","把旗帜撤掉还能过桥吗？把缺料提示撤掉，第一次试玩的人还能知道下一步吗？","必须做到、可以延期、谁来检查、最后期限","用一块木板修桥通行、节庆旗帜、测试、D10","项目范围","这次约定要交付的成果及明确不做的部分。先想象验收人会亲手做什么，范围才有边界。","一页范围单"],["哪一天能把手柄交给别人（Milestone）","","读五张工作卡，找出规则、独立样件、联调和复测的交付日。D1 指第一个工作日。","在 D5 和 D7 各写一段能演示什么。给 D9 留一个由测试独立重走的入口。","D5 可以分开看程序的修桥按钮和场景白盒。D7 才约定同一版本能从入口走到出口。","每一行都写明由谁打开哪个版本。演示视频不能替代可以操作的版本。","日、交付物、接收人、当场检查","D7、联调版、测试、拿板后走到出口","里程碑","用可验证的成果标记项目推进到哪个阶段的检查点。有人说「做完了」，你可以把他的成果放到其中一个节点上。","里程碑验收卡"],["谁在等谁的文件（Task Dependency）","","找到 B 客户端和 C 关卡两张卡，分别用手遮住一张，想想 D 联调还缺什么。","从提供者画箭头到接收者。在 B 到 D 的线上写修桥组件，在 C 到 D 的线上写带定位点的桥面白盒。","B 和 C 都拿到 A 的规则就能开工。D 必须等到组件和场景都到了，少一个都无法在原场景验证。","沿箭头倒着找，D 有两条直接输入。没有新增理由，别把 B 和 C 串行排。","交出、交付物、接收、缺失后果","C、带定位点的桥面、D、组件无处挂接","任务依赖","一项工作要开始或完成时，必须先取得的另一项工作结果。箭头上写得出交付物，往往就能解释这段等待。","交接关系图"],["做到什么程度才算交完（Definition of Done）","","先记下修桥扣几块木板。然后想想，换成别的交互，哪些提交条件仍然要保留？","把玩法的通过条件和每次提交的共用要求分成两列。用一个没写版本号的截图试验。","修桥只扣一块木板是这条需求的条件。能找到版本、能重走、附测试记录，可以约定为团队共用要求。","给别人一份匿名截图时，他能从附件找到相同版本吗？缺一项就写待补。","版本、玩法条件、共用要求、结论","未标注、一次扣一块、构建可追溯、待补","完成定义","团队认定成果达到共同质量要求的一组约定。某次演示恰好成功，还需要留下别人能重现的办法。","双栏验收表"],["把「做关卡」改成一张能接的卡（Work Package）","","在工作卡找 C 和 E。C 的交付物供 D 使用，E 则要复查 D 的结果。","给 C 写输入、产出、负责人、交接对象和验收。再把 E 单列，写出怎么复查存档。","关卡同学交一份标有入口、桥位和出口的白盒。联调人打开后应能找到三个标记。复测另占两天。","只有「完成场景」几个字时，请接手人圈出能实际收下的东西。","编号、负责人、交付物、交给、验收","C、关卡、三点白盒、客户端、能找到桥位","工作包","可以单独分派、估时和检查成果的一组工作。先给笼统的任务加一个接收者，交付物会具体很多。","两张工作卡"],["四天的估计从哪来（Three-Point Estimation）","","读程序同学的三种判断。接口能复用两天，常规接入四天，存档结构要改六天。","用加权估计（乐观值＋4×最可能值＋悲观值）÷6 算 B。把悲观值改到 7 天，先留原数，再看整天交接如何安排。","初算是 4 天。改为 7 后得到 25÷6，约 4.17 天。演练只在日末交接，所以计划留 5 天。","写明三种前提。本次按整天排期的约定要单列，避免把 5 天误报成估计均值。","乐观天、最可能天、悲观天、估计天、排期天","2、4、7、4.17、5","三点估算","用乐观、最可能和悲观三种时长描述估计中的不确定性。给出条件，接手人才能判断是否要重估。","三点估时单"],["两条线并行，谁决定完工日（Critical Path）","","先还原计划。纸上写下 A 一天、B 四天、C 三天、D 两天、E 两天。","把两条路线分别加一遍。联调要等到较晚的一条结束，次日才开始。再把 C 增加一天。","A→B→D→E 共 9 天。经过 C 的线是 8 天。C 增一天后两条都需 9 天。","在两条都卡住工期时，请同时标记两条线。十天期限剩的一天和 C 原来能迟的一天要分开。","路径、合计天、控制完工、项目余量","A到B到D到E、9、是、1天","关键路径","在这张只含先后依赖的网络中，决定最早完工日的最长路径。两条路一样长时，任何一条晚交都会把完工日推后。","关键路径图"],["给测试留出完整的两天（Release Schedule）","","在排期表找 D 的结束日。用手指从下一列向后数出两个工作日给 E。","记下每行的开始和结束。再加一天客户端工期，标出剩余机动时间，别挪走测试。","默认联调 D6–D7，复测 D8–D9。B 多一天后复测移到 D9–D10，最后一天已经用完。","交付日写清截止和预测。数格子时开始日和结束日都要计入。","任务、开始、结束、机动","E、D8、D9、1天","版本排期","把一版要做的工作落在日历上，并留出交接和验收时间的计划。复测属于要排进去的工作。","十日排期"],["出了两种意见，谁来决定（Responsibility Assignment）","","假设美术想加节庆旗帜，测试担心挤占复测。把两种意见抄在同一张卡上。","指定一位执行评估的人、一位作最终取舍的人，再列征询对象和需要知会的人。","项目经理负责收齐工期，制作人决定是否加旗帜。关卡和测试补充成本，执行同学收到最终决定。","把做决定的人和接收文件的人分列。不同项目可以换人，请保留授权依据。","议题、执行、拍板、征询、知会","加旗帜、项目经理、制作人、关卡与测试、客户端","职责分配","明确一项工作由谁执行、谁负责最终决定、问谁和通知谁。接收验收包的人未必有权扩大范围。","责任分工单"],["五分钟站会该留下哪一行（Daily Sync）","","读这句原话「桥差不多了，等一下程序」。请问等待的是哪一个文件。","把 D4 的问题写成一条有负责人和回复时间的行动。把是否追加旗帜另开决策单。","关卡已交桥位。客户端今天 16 时前给出修桥组件路径，联调人 17 时确认能否挂接。","第二天只看这一行，能知道找谁、查哪个结果、何时转给负责人吗？","日、缺项、负责人、回信、检查","D4、组件路径、客户端、16时、17时挂接","日常同步","短时间内交换影响当天计划的变化并约定下一步的沟通。一次站会只要解开一个等待，也有明确价值。","站会行动条"],["同样晚一天，谁需要改约（Cross-team Handoff）","","存默认计划为 A。只让 C 晚一天，存为 B。看 D 的开始日。","还原后换成仅 B 晚一天。写两条通知，分别给联调人和测试。","C 从 D4 变 D5，联调仍在 D6。B 从 D5 变 D6，联调改到 D7，测试也要顺延。","保留两轮的交付物和日期。同样是晚一天，不用给没受影响的小组改约。","变化、原联调日、新联调日、通知对象","B多一天、D6、D7、联调与测试","跨组交接","上游提交可用成果并由下游确认收到、可以继续的过程。关键在于知道下一位同学什么时候真的需要它。","改约通知"],["下周回看，还知道为何没加旗帜吗（Decision Log）","","把「这版先不做」写在一行。隔一小时再读，补上它指哪件事和哪次评审。","在 D5 冻结一个选择，写出放弃哪个备选、由谁决定，以及什么情况可以再提。","D5 制作人决定延后旗帜，把复测窗口留给存档。若主路在 D9 通过，下轮范围会再看。","把这条决定发给没参会的自己。只读记录能分清已批准和还在讨论的事吗？","议题、日期、决定人、结果、重看条件","旗帜、D5、制作人、延后、D9后复议","决策日志","按时间保存选择、依据、决定者和重议条件的记录。以后追查改动时，它能把当时知道的信息还原出来。","范围决策单"],["要是第十天没交成，可能卡在哪（Pre-mortem）","","先假设 D10 验收失败，写下你最想查的一条记录。再回到 D2 看它现在有没有发生。","找出一个能提前看见的信号。把已出现的错误移到问题单，尚未发生的写进风险表。","存档字段还没定，可能导致客户端等一天。若 D3 已拿不到约好的样本，跟进单上就要记实际阻塞。","给两条记录各填一项看得见的证据。别把已经失败的测试归成将来的可能性。","条件、可能后果、观察点、状态","字段未定、联调推迟、D3样本、风险","事前验尸法","在事情发生之前先设想项目已经失败，再追问可能的成因。先让每个人独立列原因，减少被第一种说法带走的机会。","风险与问题清单"],["两个十二分，该先看哪个（Risk Matrix）","","调出两条风险。把字段拖延设为可能性四、影响三，把读档重复扣板设为可能性三、影响四。","用两级数相乘。再看后果能否恢复、还有几天能处理，写出先验证谁。","两项都得 12。重复扣板会让玩家失去已拿到的资源，先拿存档复现。字段确认另约当天负责人。","给 3 和 4 各写一行依据。12 分只用来比较优先级，不能解释为 12% 的机会。","风险、可能性、影响、优先核实","重复扣板、3、4、读档前后库存","风险矩阵","在统一刻度下比较发生可能性和后果严重程度的表格。并列分数下，补看不可逆后果与最迟决策时间。","风险排序卡"],["缓解动作怎样才算起效（Risk Mitigation）","","以读档异常为例，从修桥前存档走到修桥后再重开。先记下库存和桥的状态。","安排客户端修复，测试负责复查。只有同一候选版通过指定用例后，才讨论调低分数。","一次拿两块，修桥剩一块，重开仍是一块且桥保持通行，才能支持本条复查通过。","区分计划采取、已经执行和确有证据三个阶段。没跑过的设备继续列为待测。","负责人、触发、措施、退出证据","客户端、读档扣板、修正结算、重开仍一块","风险缓解","通过提前行动降低风险发生机会或减轻后果。写下谁来做以后，还差一条约定，怎样看出行动真的有效。","缓解与复测单"],["接口晚到两天，先动哪一行（Schedule Recovery）","","把 B 的额外等待调到两天，记录新完工日。先核对多出的时间属于等待还是实际制作。","试一份替代方案。若提前交冻结的样本能少等一天，重新排 D 和 E。再写谁要确认这个前提。","等两天会在 D11 才验完。若样本能省下一天，交付回到 D10。此时已没有整天余量。","提交两张日期表，复测都占两天。若样本不能替代正式配置，仍要报告 D11。","情景、等待天、预测、前提","提前交样本、1、D10、双方确认兼容","排期恢复","在进度偏离后调整工作次序、等待或范围，使团队重新取得可行计划。先标明节省时间的具体来源。","延期恢复表"],["加一道闪光提示，哪些人要腾出时间（Change Impact）","","把等待还原。查看本周三个岗位的剩余小时，先估一次新增提示需要多少程序、美术和复测时间。","比对完整特效、静态提示和暂缓三种方案。对每个岗位分别做可用量减需求量。","本次可用 4、2、2 小时。动态版要 5、3、2，程序和美术各缺 1 小时。静态版 2、1、1，三方都有余量。","容量够用后再查交接日。不要把测试同学空出来的一小时直接塞进程序那一栏。","方案、程序余量、美术余量、测试余量、决定","动态、缺1小时、缺1小时、0、退回","变更影响","接受一项新要求会引起的范围、工时、交接和风险变化。先问要占谁的时间，再判断能否在窗口内交付。","变更评审单"],["能过桥就可以放行吗（Quality Gate）","","载入 RC-1，拿两块木板，修桥，走到出口。记下当时库存。","重开同一存档，再看库存和桥面。把能通关、缺料提示、读档一致三项分开验。","第一次过桥成功，读档后木板从 1 变 0。主路看似畅通，仍要暂停交付。","三个结果逐项填。没重开过的构建写待测。不可用两项通过抵消一项阻断。","版本、通行、重开、结论","RC-1、通过、库存少一块、暂缓","质量门槛","决定交付能否进入下一步的一组必要条件。一个看似细小的存档问题，也能改变整个版本的放行结论。","候选版检查表"],["修好了，为什么还不能关单（Defect Verification）","","对照 RC-1 的修桥前、修桥后和重开后三个数。写清先拿两块木板这条前提。","换成 RC-2，复做同样的动作，再加一次重复修桥。把版本号、库存变化、通过或重开写在一起。","旧版 2→1→0，新版 2→1→1。重复修桥也应维持 1。把新版记录交给原报告人复核。","按顺序重走后再关单。若复现需要旧存档，还要另测从旧版升级的路径。","编号、版本、动作、预期、实际","缺陷01、RC-2、重开存档、剩1块、剩1块","缺陷验证","在明确构建上重现原条件并检查修复结果的过程。修复提交可以作为起点，结论要来自复测。","修复复测单"],["交付之后怎么退回去（Rollback Plan）","","在 RC-2 通过三项检查后，写一句触发条件和一句恢复动作，再点模拟交付。","选择退回已验基线，从入口重新执行拿板、修桥、过桥、重开。另列旧存档兼容性待查。","若再现重复扣板，先暂停发放，保留出错记录，恢复基线并由测试重走。读档丢失是否补偿另议。","交接单要写出退回的版本号。能打开基线不能证明所有损失已恢复。","触发、执行人、目标版本、复验","再次扣板、发布负责人、v1.0、重走并读档","回退预案","出现指定问题时如何停止扩大影响、恢复已验版本并确认结果的安排。先给退路取一个确切的版本号。","放行与回退单"],["怎样证明第七天交过一版（Milestone Evidence）","","从验收结论往回找构建号、任务卡、提交人和当天记录。对比一张没有编号的成功截图。","让同学只拿你的索引打开同一版。独学时合上原页面，从文件名和索引重新找一次。","记录 D7 联调包、D9 回归单，再把 RC-1 和 RC-2 的结果分行。旧版失误仍有保留价值。","不能凭最后一次通过倒填 D7。若当时只有计划，就写预计，另列实际日期。","节点、证据、版本、性质","D7、联调交接计划、待定、预计","里程碑证据","能够支持某一时间点交付结论的版本、记录与复核结果。预测日期和发生日期要有各自的位置。","证据索引"],["晚了一天，是谁多做了一天吗（Estimate Variance）","","读工作日志。B 原估 4 日，实际制作 4 日、等字段 1 日。先不看完工日期，分别算两种偏差。","把制作偏差和经过时长偏差写成两行。再调两天等待，看看项目余量怎么变。","制作耗时偏差 0，经过时长偏差 1 日，相对原估多 25%。下次先确认接口时间，别急着给所有制作估时都乘 1.25。","给偏差写单位、原始值和比较对象。遇到零基数只报差值。","原估天、制作天、等待天、经过偏差天","4、4、1、1","估时偏差","在同一口径下比较实际耗时与事前估计的差异。先还原工作日志，看看新增的一天用在何处。","偏差拆分表"],["下轮谁来证明等待缩短了（Action Item）","","把「加强沟通」划掉。问一句，客户端明天开工前要收到哪份样本。","给一位负责人约定最晚提交时间、存放位置和核对方式。留一栏填下轮实测等待。","策划在 D1 收工前交字段样本，客户端次日开工先读一次。目标是等待由一天降到零，结果要等下一轮。","目标和实绩分栏。若仍然等待，回查样本有没有覆盖读档情形。","行动、负责人、期限、目标、实绩","提交字段样本、策划、D1收工前、等待0天、待测","行动项","复盘后由一位明确负责人在约定时间推进、可以核实结果的具体工作。下一轮要能找到检验它的人和记录。","下一轮行动卡"],["把十天计划讲给制作人听（Decision Brief）","","把 B 等一天和等两天的排期并排，再翻出 RC-1 重开失败记录。","用一分钟说出目前哪项还没验证，最早什么时候能交，今天需要谁做何种取舍。","若样本今天确认，D10 可验完。否则要到 D11。请确认是否延后新提示，保留两天复测，读档问题未过就不发。","请听众复述需要他决定的那件事。把完工预测和可放行结论分别写清。","决定、首选、备选、底线","本版范围、延后提示、重约D11、读档通过","决策简报","把关键证据、取舍和待批准事项交给有权决定者的简短说明。一次好的汇报会留下明确的下一步。","一分钟决策简报"]],jd='https://career.centurygames.cn/campus/jobs?LocId=%5B%7B%22id%22%3A%223501%22%2C%22label%22%3A%22%E7%A6%8F%E5%B7%9E%E5%B8%82%22%7D%5D',jj='https://www.nowcoder.com/jobs/detail/454310',
names='桥的验收 十天怎么排 团队交接 风险与等待 候选版放行 复盘与决定'.split(' '),
refs=[["Game Developer · 里程碑要交什么","https://www.gamedeveloper.com/production/do-you-have-a-firm-definition-of-your-milestones-","对照演示、设计稿与可玩版本的差异，给每个节点配一项当场检查。"],["PMI · 关键路径计算","https://www.pmi.org/learning/library/critical-path-method-calculations-scheduling-8040","看顺推和逆推。遇到两条前置线汇合，先核对各自的完工日。"],["Atlassian · 角色与职责","https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities","比较自己理解的分工与别人期待的分工，列出还没人接的事。"],["Atlassian · 事前推演","https://www.atlassian.com/team-playbook/plays/pre-mortem","先独立写下交付失败的可能原因，再约定可以提前看见的信号。"],["Steam · 发布审核","https://partner.steamgames.com/doc/store/review_process","对照页面说明和送审构建的检查项目，给试玩、问题跟进与复查留出时间。"],["Google SRE · 复盘文化","https://sre.google/sre-book/postmortem-culture/","从一串事件写到下一次可检查的改进，不把时间用在归咎个人。"],["Game Developer · 预制作结束时的成果","https://www.gamedeveloper.com/game-platforms/what-you-should-take-out-of-pre-production","查垂直切片之外还有哪些记录需要团队继续维护。"],["Scrum Guide · 完成定义","https://scrumguides.org/scrum-guide.html","在 Definition of Done 一节找共同的质量要求，再单列修桥规则。"],["GitHub · 任务依赖","https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies","查 blocked by 与 blocking 的方向。把对应前置和后续工作写到卡上。"],["GitHub · 项目视图","https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects","让同一批卡片分别按表格、看板和时间排序，核对负责人有没有丢。"],["Microsoft · 迭代产能","https://learn.microsoft.com/en-us/azure/devops/boards/sprints/set-capacity?view=azure-devops","找出不可用日期，分别计算每位参与者能投入的时间。"],["Atlassian · DACI","https://www.atlassian.com/team-playbook/plays/daci","谁把相关人召集起来，谁最后定夺？拿两个问题检查一条决定。"],["Steam · 测试分支","https://partner.steamgames.com/doc/store/application/branches","关注分支与实际构建的对应关系。复查时别只记分支名称。"],["Game Developer · 制作人的十条经验","https://www.gamedeveloper.com/business/a-producer-s-10-lessons-learned-the-hard-way","阅读关于截止日期和反复改变决定的段落。把一次改变写成可追溯的决定。"],["PMI · 制作排期的基本练习","https://www.pmi.org/learning/library/schedule-101-basic-best-practices-6701","以交付物为起点，核实估计时的人员与技能前提。"],["Microsoft · 查看关键路径","https://support.microsoft.com/en-us/office/show-the-critical-path-of-your-project-in-project-ad6e3b08-7748-4231-afc4-a2046207fd86","改变一个时长后重查关键路径，确认任务还有没有可用余量。"],["牛客 · 搜狐畅游项目管理与用研","https://www.nowcoder.com/jobs/detail/454310","该校招页面显示已结束。把研发协调和用户研究分别标记，辨别复合岗位职责。"],["Game Developer · 制作人工作","https://www.gamedeveloper.com/production/so-you-want-to-be-a-producer","读制作人与各职能沟通的部分，再为第一次入组准备问题。"]],sources=[refs[0],refs[13],refs[16]],moreRefs=Object.fromEntries([6,7,8,7,14,14,15,10,11,17,8,11,8,13,10,15,10,7,12,12,9,14,13,16].map((k,i)=>[i+1,refs[k]])),
brief='先确定测试能拿到什么，再看制作人怎么记录改变。招聘样本可以用来检查职责边界。',
how=['先试空手修桥，再拿一块木板。写下第一次到出口前需要检查的三件事。','五张卡共用一张日历。只让 B 或 C 多一天，存两轮，看联调和复测各挪了几天。','读 D4 的站会留言，给联调人回一句可以执行的答复。再试改交接日。','先看两条同分风险。把等字段的时间改为两天，比较能否在第十天交付。','比较两种提示的工时，再给 RC-1 和 RC-2 各做一次重开测试。','从任务表找出等待时间，带着两个版本的实测记录写一条给制作人的建议。'];
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}



function calendar(pessimistic=6,wait=0,scene=0,change=0){
 let raw=(2+4*4+pessimistic)/6,client=Math.ceil(raw),b=1+client+wait,c=4+scene,start=Math.max(b,c)+1,finish=start+3;
 let tasks=[['A','规则','策划',1,1,'无','用一块板修桥'],['B','组件','客户端',2+wait,b,'A','交付修桥组件'],['C','白盒','关卡',2,c,'A','入口、桥位、出口'],['D','联调','客户端',start,start+1,'B 和 C','组合后能走到出口'],['E','复测','测试',start+2,finish,'D','空手、通行与读档记录']];
 let costs=[[0,0,0],[2,1,1],[5,3,2]][change],left=[4,2,2].map((x,i)=>x-costs[i]);
 return {pessimistic,wait,scene,change,tasks,raw,client,b,c,start,finish,left,slack:10-finish,critical:b>c?'A → B → D → E':b<c?'A → C → D → E':'B、C 两路同时关键',float:Math.abs(b-c)}
}
function bridgeDesk(g,rows,plan){
 const q=id=>document.getElementById(id),num=id=>Number(q(id).value),on=(id,fn)=>q(id).onclick=fn;
 let index=0,entries=['','','',''],snapshots=[],state,history=[],report;
 function task(j){entries[index]=q('notes').value;index=j;let d=rows[j];q('notes').value=entries[j];q('work').textContent=d[2]+' '+d[3];q('sample').textContent=d[4];q('fields').textContent=d[6];q('check').textContent=d[5];q('example').open=false}
 q('lesson').onchange=()=>task(num('lesson'));task(0);
 function render(){
 for(let id of ['pess','wait','scene','p','i'])q('val'+id).textContent=num(id);
 let a=plan(num('pess'),num('wait'),num('scene'),num('change')),days=Math.max(10,a.finish);
 q('chart').style.setProperty('--count',days);q('chart').innerHTML='<b>工作日</b>'+Array.from({length:days},(_,i)=>'<small>'+(i+1)+'</small>').join('')+a.tasks.map(([id,name,who,start,end])=>'<span>'+id+' '+name+'</span>'+Array.from({length:days},(_,i)=>'<i class="'+(i>=10?'late ':'')+(i+1>=start&&i+1<=end?'workday':id==='B'&&i>0&&i+1<start?'waiting':'')+'"></i>').join('')).join('');
 q('readout').textContent='B 加权估计 '+a.raw.toFixed(2)+' 日，排 '+a.client+' 天制作，另等 '+a.wait+' 天。\n联调从 D'+a.start+' 开始，D'+a.finish+' 验完。'+(a.slack>=0?'余 '+a.slack+' 天。':'晚 '+(-a.slack)+' 天。')+'\n'+a.critical+'。两路相差 '+a.float+' 天。';
 q('cards').textContent=a.tasks.map(([id,name,who,start,end,prev,what])=>id+' '+name+'　D'+start+(start!==end?'–D'+end:'')+'　'+who+'\n等 '+prev+'　交 '+what).join('\n\n');
 q('capacity').textContent=['程序','美术','测试'].map((x,i)=>x+(a.left[i]<0?'缺':'余')+Math.abs(a.left[i])+' 小时').join('　')+'\n'+(a.left.some(x=>x<0)?'有人超出可用时间，请先退回。':'时数足够，仍须另查交接顺序。');
 q('risk').textContent='读档异常 '+(num('p')*num('i'))+' 分　字段拖延 4 × 3 = 12 分。';
 report={...a,probabilityRank:num('p'),impactRank:num('i'),risk:num('p')*num('i')}
 }
 function reset(){state={build:q('build').value,stock:0,fixed:false,exit:false,empty:false,reload:null,repeat:false,published:false,log:[]};show('从入口开始，先空手试一次。')}
 function show(t){state.log.push(t);q('bridge').textContent=state.build+'　木板 '+state.stock+' 块　'+(state.fixed?'桥已修好':'桥断开')+'\n'+(state.exit?'已到出口':'入口侧')+'　'+t;
 q('log').textContent=state.log.slice(-6).join('\n');state.pass=state.empty&&state.fixed&&state.exit&&state.reload===true;
 q('release').disabled=!state.pass||state.published;q('back').disabled=!state.published;
 q('gate').textContent='缺料提示 '+(state.empty?'通过':'待测')+' · 过桥 '+(state.exit?'通过':'待测')+' · 重开 '+(state.reload==null?'待测':state.reload?'通过':'失败')+'\n'+(state.published?'已模拟交付，可演练回退。':state.pass?'三项通过，可模拟交付。':'先保留这一版的实测记录。');
 for(let id of ['take','fix','walk','again','clear','build'])q(id).disabled=state.published
 }
 on('take',()=>{if(state.fixed||state.stock>=2)return show('修桥前最多带两块。');state.stock++;show('拿一块板，现有 '+state.stock+' 块。')});
 on('fix',()=>{if(state.fixed){state.repeat=true;return show('桥已修好，不再扣板。')}if(!state.stock){state.empty=true;return show('缺一块木板，先去拿板。')}state.fixed=true;state.stock--;show('已修桥，剩 '+state.stock+' 块。')});
 on('walk',()=>{state.exit=state.fixed;show(state.exit?'到达出口。':'请先修桥。')});
 on('again',()=>{if(!state.fixed)return show('先修好桥再重开。');let old=state.stock;if(!old&&state.reload==null)return show('库存为零看不出差别，请重置并拿两块再修。');if(state.build==='RC-1'&&old)state.stock--;state.reload=state.reload!==false&&old===state.stock;show('重开前 '+old+' → 重开后 '+state.stock+' 块。')});
 function archive(reason){history.push({reason,run:state});reset()}
 q('build').onchange=()=>archive('换版');on('clear',()=>archive('重置试玩'));
 on('release',()=>{if(state.pass){state.published=true;show('模拟交付。')}});on('back',()=>{if(state.published){q('build').value='v1.0';archive('退回基线');show('已回退，请重走并复验。')}});
 for(let id of ['pess','wait','scene','change','p','i'])q(id).oninput=render;
 function save(j){entries[index]=q('notes').value;snapshots[j]=JSON.parse(JSON.stringify({lesson:4*g+index+1,answer:entries[index],report,state}));q('saved'+j).textContent='已存 '+(j?'B':'A')+' · '+(4*g+index+1)+' 课';if(snapshots[0]&&snapshots[1])q('diff').textContent=snapshots.map(({report:r,state:s},i)=>(i?'B':'A')+'　联调 D'+r.start+'，验完 D'+r.finish+'，风险 '+r.risk+' 分\n'+s.build+' · '+(s.reload===null?'未重开':s.reload?'读档一致':'库存异常')+' · '+(s.exit?'已过桥':'未过桥')).join('\n')}
 on('saveA',()=>save(0));on('saveB',()=>save(1));
 on('baseline',()=>{for(let a of document.querySelectorAll('input'))a.value=a.defaultValue;q('build').selectedIndex=0;q('change').selectedIndex=0;archive('还原参数');render()});
 on('export',()=>{entries[index]=q('notes').value;let a=document.createElement('a');a.download='桥头交接-'+(g+1)+'.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({group:g+1,source:'课堂模拟',answers:rows.map((d,i)=>({topic:d[0],fields:d[6],text:entries[i]})),snapshots,report,state,history},null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)});
 reset();render()
}
function page(g){
 const rows=data.slice(g*4,g*4+4),slider=(id,title,v,min,max,step=1)=>'<label>'+title+'　<output id="val'+id+'"></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'" id="'+id+'"></label>',show=(...a)=>a.includes(g)?'':' hidden';
 return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>雾港修桥 · ${names[g]}</title>
<style>*{box-sizing:border-box}body{margin:0 auto;max-width:880px;background:#101215;color:#f8f1e9;padding:16px;font:16px/1.72 system-ui,sans-serif;overflow-wrap:anywhere}small,a,summary,output,b{color:#ffbf83}h1{font-size:clamp(24px,5vw,35px);margin:.2em 0}h2{font-size:20px;margin:0 0 10px}section{margin:14px 0;padding:clamp(12px,3vw,24px);background:#1a2027;border:1px solid #3a424b;border-radius:15px}select,textarea,button{font:inherit;background:#142f40;color:#fff;padding:8px 12px;max-width:100%;min-height:44px;border:1px solid #6688a1;border-radius:9px}select,textarea{width:100%}input{accent-color:#ffad66}input[type=range]{width:100%;display:block;margin:2px 0 10px;height:30px}button,summary{cursor:pointer}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #ffc47f}button:hover{background:#30526a}.go{background:#ffad66;border-color:#ffad66;color:#1b1612;font-weight:700}.go:hover{background:#ffd099}.chart{display:grid;grid-template-columns:5em repeat(var(--count),minmax(0,1fr));gap:2px;align-items:center;font-size:clamp(11px,2.6vw,15px);text-align:center}.chart i{height:21px;background:#29343e;border-radius:2px}.chart i.workday{background:#72daca}.chart .late{outline:1px solid #ff9274}.chart .waiting{background:repeating-linear-gradient(45deg,#8b672e 0 4px,#423420 4px 8px)}button:disabled{opacity:.52;cursor:default}.info{white-space:pre-line;background:#0d151d;border-left:3px solid #74d9cf;padding:10px 14px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:8px}.bar{display:flex;gap:8px;flex-wrap:wrap}p{margin:10px 0}label{display:block}summary{padding:8px 0}</style>
<main><small>游戏行业就业教研中心　/　雾港修桥　${g+1} · 6</small><h1>${names[g]}</h1><p>${how[g]}</p>
<section><label>本组课题<select id="lesson">${rows.map((r,i)=>'<option value="'+i+'">'+(4*g+1+i)+' '+r[0]+'</option>').join('')}</select></label><p id="work"></p><details id="example"><summary>看一次示范</summary><p id="sample"></p></details></section>

<section><h2>桥头试玩 · 本地样件</h2><label>构建<select id="build"><option>RC-1</option><option>RC-2</option><option>v1.0</option></select></label>
<p>先空手修桥。接着拿两块木板，修桥消耗一块。走到出口后重开存档，看剩下的一块还在不在。换版会重置试玩，旧记录随导出保留。</p>
<div class="info" id="bridge" role="status"></div><div class="bar"><button id="take">拿一块</button><button id="fix">修桥</button><button id="walk">过桥</button><button id="again">重开存档</button><button id="clear">重置试玩</button></div>
<p id="gate" class="info"></p><div class="bar"><button id="release">模拟交付</button><button id="back">退回 v1.0</button></div><details><summary>最近六次操作</summary><p id="log" class="info"></p></details></section>
<section><h2>交接日历 · 截止 D10</h2><p>点开下面五张卡，顺着接收人找下一步。A 结束后 B 与 C 并行，两项都到齐才进入 D，最后给 E 留两整天。只在每个工作日末交接。</p><details open><summary>五张工作卡</summary><p id="cards" class="info"></p></details>
<div id="chart" class="chart" aria-label="五项任务的日历，日期见工作卡"></div><small>青色为工作日，斜线为等待，橙框为逾期。</small>
<div class="info" id="readout" role="status"></div><p>B 的乐观估计 2 天，最可能 4 天。调整悲观估计，用（2 ＋ 4 × 4 ＋ 悲观天数）÷ 6 计算。只在排整日班次时向上取整。等待时间另列。</p>
<div class="grid">${slider('pess','B 悲观天数',6,4,9)+slider('wait','B 等待天数',0,0,3)+slider('scene','C 追加天数',0,0,4)}</div>
<p>课堂留言 · D4「桥差不多了，等一下程序。」关卡已经交了白盒，客户端尚未回复组件放在哪里。美术另提议加节庆旗帜，制作人明天定夺。</p><p>独立练习日志 · B 原估 4 日，实际制作 4 日，等字段 1 日。先还原参数，再只改等待天数。这份示范日志不代表上方的实际进度。</p></section>
<section><h2>变更与风险</h2><p>读档重复扣板、字段拖延，哪个先查？可能性 1 到 5 从罕见到频繁，3 有同类先例，4 多次出现。影响 1 到 5 从轻微表现到主路中断，3 影响交接，4 造成资源损失。等级只用于这次比较。</p>
<div class="grid">${slider('p','读档问题可能性',3,1,5)+slider('i','读档问题影响',4,1,5)}</div><p class="info" id="risk"></p>
<label>追加提示方案<select id="change"><option value="0">暂缓</option><option value="1">静态提示 · 2 / 1 / 1 小时</option><option value="2">动态闪光 · 5 / 3 / 2 小时</option></select></label><p>本周程序、美术、测试剩余 4、2、2 小时。这里只估额外工时，不会自动改上面的天数。</p><p id="capacity" class="info"></p></section>
<section><h2>记一条交接</h2><label><span id="fields"></span><textarea rows="4" id="notes" placeholder="按上面几列写下你的观察。换课后可以回来继续填。"></textarea></label><p id="check"></p><div class="bar"><button id="saveA">存为 A</button><button id="saveB">存为 B</button><button id="baseline">还原参数</button><button id="export" class="go">导出记录 ↓</button></div><p role="status"><span id="saved0"></span>　<span id="saved1"></span></p><div class="info" id="diff">存好两轮，这里就能对读结果。</div><small>同一组四课共用两份快照。切换课题会保留草稿，刷新会清空。离开前导出 JSON，含四课笔记、快照和当前条件。所有数据均为课堂模拟。</small></section></main>

<script>(${bridgeDesk.toString()})(${g},${JSON.stringify(rows)},${calendar.toString()})<\/script></html>`
}
function pack(g){let a=calendar(),o={'先读我.html':page(g),'五张工作卡.csv':csv([['编号','任务','负责人','开始日','结束日','等待','验收'],...a.tasks]),'复测单.csv':csv([['构建','空手提示','拿两块后修桥','过桥','重开后库存','结论'],['期望','提示缺板','余1','到达出口',1,'逐项核对'],...['RC-1','RC-2','v1.0'].map(k=>[k,'','','','',''])])};for(let n=g*4+1;n<=g*4+4;n++)o[pad(n)+'-练习.csv']=sheet(n);return o}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 pm251'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
[data-v40-key^="2|项目管理|"][data-v38-jump],[data-v40-key^="2|项目管理|"][data-v38-jump] span{white-space:normal!important;min-width:0!important;max-width:100%!important;line-height:1.5;overflow-wrap:anywhere;height:auto!important}
.pm251-kit,.pm251-steps,.pm251{scroll-margin-top:160px;overflow-wrap:anywhere}
.pm251-kit summary,.pm251-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.pm251-kit summary:after,.pm251-steps summary:after{content:' ＋'}
.pm251-kit details[open]>summary:after,.pm251-steps details[open]>summary:after{content:' －'}
.pm251 a,.pm251-kit a,.pm251-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.pm251-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.pm251-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.pm251-kit details{margin:7px 0}.pm251-kit p{margin:6px 0}.pm251-kit button{white-space:normal}
.pm251-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.pm251-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.pm251-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
.pm251-diff{white-space:normal;flex:1 1 100%;min-width:0}.pm251-diff button{white-space:normal;margin:4px}.pm251-diff:empty{display:none}#p162-diff,#p201-recheck{display:block;font-size:15px}#p162-compare table{width:100%;table-layout:fixed}#p162-compare th,#p162-compare td{overflow-wrap:anywhere} .pm251-kit button{max-width:100%}
@media(max-width:680px){#p162-compare table{font-size:14px}#p201-send,#p162-day,[data-p201-route]{min-height:44px}.pm251-steps{padding:6px 10px!important}.pm251-steps details,.pm251-kit details{padding:8px 10px!important}.pm251-steps summary{padding:4px 0!important}}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">点点互动 · 校招列表，查游戏 PM ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>雾港修桥 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，按本课步骤试一次，再填「'+pad(n)+'-练习.csv」。</p><details><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>表中示例供试算。请注明使用的样本和条件，分开放自己的观察与预计结果。</p></details>','study225 material225 pm251-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-雾港修桥-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 先看桥能不能走':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>半小时读'+job+'，半小时试拿板和过桥。一小时写范围，一小时给测试留交接说明，最后一小时独立重走。排期放到第二组。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 pm251-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"从协调、跟进、复查里选一个动作试一遍。"],[9,"招聘里说跨组沟通，你能拿出一条谁交给谁的记录吗？"],[8,"先排五张卡，再看哪一列还不会填。"],[3,"更喜欢筹划日历，还是亲自验一遍桥？"],[1,"空手修桥时你希望看到什么？"],[4,"从拿起木板到走过桥，哪一步容易漏验？"],[19,"如果重开存档会再次扣板，谁要接手复查？"],[2,"第一次试玩能看到整段体验吗？"],[2,"先确定预制作结束时团队要拿出什么。"],[5,"最小可玩的工作拆到哪一项为止？"],[4,"演示能跑和可以交给测试，还差什么？"],[7,"替两个里程碑分别找一条前置链。"],[3,"谁来给程序交桥面定位点？"],[5,"文件进了工程，接手人如何认出它？"],[21,"从报告能否追到构建号？"],[11,"晚交一天要通知哪一组？"],[18,"主路通过，是否还有其他阻断问题？"],[19,"把对方第一次遇到的错误按顺序记下来。"],[22,"多用一天，相对原估增加多少？"],[15,"有了修复提交还要看哪条证据？"],[21,"用一份联调交接记录说明自己做过什么。"],[24,"给制作人一分钟，他需要做哪个决定？"],[7,"限时算一次并行任务的完工日。"],[10,"第一天进组，先问谁在等什么？"],[1,"本版承诺玩家能做什么？"],[5,"把"],[3,"两条箭头分别送来什么？"],[4,"将共同质量要求与玩法条件分开。"],[8,"测试的两天有没有被当成机动时间？"],[13,"提前一天能看见哪些信号？"],[16,"把已经发生的等待排回日历。"],[22,"比较一行日志中的制作时间与等待时间。"]],teaching=["想象今天就要把样件发给一位没见过它的同事。对方第一眼看见断桥，能做的事是拿板和修桥。把这条最短的路线写清楚，再决定哪些装饰可以等。第一课只交这张单。","两个人各发来一段录像，一段里桥能修好，另一段里可以走到河边。把它们拼起来看，很容易以为已经交付。到联调那天，请用同一个构建从头走一遍。","把前置卡上的「等美术」改成「等桥位的坐标」。有了这几个字，程序就能问，先给定位点、以后再换材质行不行？等待从这里开始有了解法。","测试同学打开截图，确实看得见桥面。再问一句「我去哪里拿这一版？」如果没人答得出来，先补交付信息。游戏里的桥和团队里的交接需要分别检查。","工作拆得越细越好吗？若把给文件命名也单独开一张卡，维护卡片可能比改名更久。先在成果被另一人接手的地方切一刀，再看是否还需要细分。","估时会最有价值的时刻，是程序解释为什么有可能用到六天。这时团队可以先查旧存档能不能直接读，减少不确定性。公式只帮忙记下当时的判断。","把 B 和 C 画在上下两行。D 的左边缘必须落在两行都结束之后。把短的一行向右拖一格，D 有时纹丝不动。这个能移动的距离就是理解余量的起点。","用一支笔圈出 D10。若手头的表没有测试那一行，看起来还剩三天。把两天复测补回去后，真正可以吸收变化的只剩一天。","当大家都愿意提意见时，仍然可能没有人能批准改动。试着写出今天谁能把旗帜移到下轮，谁负责把这个决定送到关卡和测试手里。","会上最值得多问的一句，往往是「你拿到什么就能继续？」若答案只是一个路径，约好谁在几点给出路径，就可以让其他同学先回去工作。","当同事说要晚一天，先看他的交付物挡住哪一项。即使总工期没有变化，关卡那边能用的余量已经减少。把这条变化记下来，免得明天再借一次。","一周后有人问为什么取消旗帜。若记录里只有「会议通过」，你还得把所有人重新叫来。写下当时保住了哪两天，就能回答下一次是否还值得做。","请大家先各自写一条最担心的失败，再开口讨论。否则第一个提到工期的人，很容易让整场讨论都围绕工期，没人记得存档也会出错。","两张卡同分，意味着表格替你做的工作到这里就结束了。下一句应该是「哪件事晚知道一天会更糟？」想清可以恢复的范围，再排验证顺序。","有一份预案和它真的能生效，相差一次操作。让同伴只拿到记录重走。若他不知道开的是哪个版本，这条缓解措施还需要补一行。","时间是在哪里损失的？把等待格和制作格涂成两种颜色。等字段时再加一个写代码的人，未必能让字段更早出现。","把新增提示拆成程序接入、美术交图和测试复查。当两个岗位都缺一小时时，即便某人愿意多留一小时，另一项依赖仍可能没有解决。","试着只拿一块木板去修。库存降到零，重开还是零，错误藏住了。改成先拿两块，剩下的那一块才让重复扣除变得可见。","重开之后界面显示 1，先看看桥有没有一起保留下来。只保住数量却把玩家困在河岸，仍然要把问题单重新打开。","回退回去的是程序还是玩家数据？演练只切回一份已验构建。若线上曾写入错误存档，还需要另外确认兼容性和受影响范围。","从一张周报里的绿色勾开始，找出测试记录里的日期，再查对应构建。中间缺一段，就把这一格留成待核。比起补一个猜来的日期，这样更便于下一班接手。","项目日历多翻了一页，程序当天也许正在忙另一件事。先对照阻塞记录，避免把等文件的一天全算到写代码的头上。","验证一条行动有没有用，最好能在下轮看到它留下的痕迹。字段样本何时送达，什么时候读通，两个时刻一对照就知道有没有再等。","把「预计周五完成」与「周五一定发布」分别念一遍。前一句来自计划，后一句还要等测试证据。最后告诉制作人，今天的哪项选择可以保护那次验证。"];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.pm251=n;set('.v40-lesson-head h2',title);intro(el,n);
 let cards=q('#gcl-pane-3 .v40-source-cards',el);
 if(cards){
 for(let article of all('.v40-reading-card',el))if(/Michael Dawson|Beginning C\+\+|潘翔|骨骼绑定|绑定基本概念/.test(article.textContent))article.remove();
 for(let [name,url,tip] of [moreRefs[n],refs[g]]){let item=document.createElement('article');item.className='v40-reading-card';item.innerHTML='<b>'+name+'</b><p>'+tip+'</p><a href="'+url+'" target="_blank" rel="noopener">阅读原文 ↗</a>';cards.prepend(item)}
 }
 if(goal){let jump=q('button',goal);goal.replaceChildren((n===1?'':'')+begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(legacy){let x=make('<details><summary>另存原版起步包</summary></details>');q('details',x).append(legacy);q('.pm251-kit',el)?.append(x)}
 for(let x of all('.v202-worked-example p:last-child,.w222-lead p',el))x.textContent=model;set('.w222-lead p',model);set('.v202-worked-example h4','课堂示范 · '+data[n-1][10]);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(moreRefs[n]?'　<a target="_blank" rel="noopener" href="'+moreRefs[n][1]+'">'+moreRefs[n][0]+' ↗</a>':'')+(n===1||n===24?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 if(n===6){for(let node of all('.v202-worked-example',el)){if(!q('table',node))continue;node.innerHTML='<h4>五张工作卡 · 默认排期</h4><div class="pm251-roles" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,165px),1fr));gap:8px">'+calendar().tasks.map(([id,name,owner,start,end,prev])=>'<div style="background:#192730;padding:10px;border-radius:8px"><b>'+id+' '+name+'</b><br>'+owner+' · '+(end-start+1)+' 天<br>前置　'+prev+'</div>').join('')+'</div><p>只改 B 的悲观估计。初始值（2 ＋ 4 × 4 ＋ 6）÷ 6 = 4。改成 7 时，原估计变为 25÷6，日末交接要排五天。</p>'}}
 let speak=data[n-1][9].split('。').slice(1).join('。')||begin;
 set('.v53-case-heading h4','真实游戏案例 · '+title.split('（')[0]);set('.gcl57-opening',speak);
 let meaning=[data[n-1][8],data[n-1][9].split('。')[0]+'。'],ts=all('.gcl-term',el);
 if(ts.length){let term=title.split('（')[1].slice(0,-1);ts[0].innerHTML='<summary>'+meaning[0]+' <small>'+term+'</small></summary><p>'+meaning[1]+'</p>';for(let z of ts.slice(1))if(['Matchmaking','Quest','Rigging','Git Tag','Scene','Gameplay','Timing and Rhythm','Route','Rendering Stage',term].includes(q('summary small',z)?.textContent.trim()))z.remove()}
 if(n===1)q('.pm251-steps details',el)?.setAttribute('open','');
 let core=q('.gcl57-core',el);if(core&&!q('.gcl57-opening',el))core.before(make('<p>'+speak+'</p>','pm251'));

 if(core){for(let x of all('.gcl57-cite,.gcl57-reading-explanation,.gcl58-reading',core.parentElement))x.remove();
 let t=document.createElement('p');t.textContent=teaching[n-1];t.className='pm251-prose';core.after(t)}
 if(n<24){let next=q('.gcl57-next',el);if(next)next.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 if(!guide)return;for(let p of all(':scope>p',guide))if(p.textContent.includes('完成后交付'))p.textContent='这次请先做　'+fields+'的记录。';
 set('h3','动手做 · '+data[n-1][10],guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=['桥头试玩、五张工作卡和复测单。','十日排期、三点估算与两份快照。','工作卡与团队留言，写下需要谁在何时答复。','风险刻度、等待天数和排期对照。','工时余量、版本切换、重开存档和模拟回退。','复测记录、等待日志和两轮方案的导出文件。'][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 let submit=all(':scope>p',guide).find(p=>p.textContent.includes('提交文件'));
 let artifact=data[n-1][10];
 set('.v40-lesson-head .gcl-output','先交　'+artifact);
 for(let p of all('p',el))if(p.textContent.startsWith('本课请完成「'))p.remove();
 for(let p of all('h4',guide))if(p.textContent.startsWith('完成后交付'))p.textContent='交付前核对 · '+artifact;
 if(submit){let old=n===24?'给制作人列出决定、工期影响、复查与回退条件':submit.textContent.replace('提交文件：','');submit.textContent='先交　'+artifact+'，附本课练习表。';submit.after(make('<details><summary>延伸交付</summary><p>'+old+'。附版本和复验条件。课堂样本与真实项目请分开标注。</p></details>','pm251-pad'))}
 for(let p of all(':scope>p',guide))if(p.textContent.startsWith('下一课怎么使用'))p.remove();
 let checks=all(':scope>ul>li',guide);if(checks.length){checks[0].textContent='先核对「'+fields+'」这几列。';if(checks[1])checks[1].textContent=check;checks.slice(2).forEach(e=>e.remove())}
 for(let h of all('summary',guide))if(h.textContent.trim()==='对照复核'){let p=h.nextElementSibling;if(p?.tagName==='P')p.textContent=check}
 for(let a of all('a[href*="~study~2~"]',el)){let i=data.findIndex((_,k)=>addr(k+1)===a.hash);if(i>=0&&!a.closest('.pm251-steps')&&!a.closest('.v202-finish')&&a.textContent.length>5)a.textContent=data[i][0]}
 
 if(n===1)set(':scope>ul>li:last-child','能给一位没来开会的同事说清要交哪段体验吗？',guide);
 if(n===24)set(':scope>ul>li:last-child','保留步骤、结果和未测范围。',guide);
 if(n<24){let f=q('.v202-finish',guide);if(f)f.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 for(let b of all(':scope>button',guide))if(b.textContent.includes('CSV')||b.classList.contains('w222-save'))b.remove();
 set(':scope>.career-source','练习表第一行是字段，第二行是示例。空行从自己的观察开始。',guide);
 let b=make('<button class="secondary">下载本课练习表</button><button class="secondary">另存步骤与资料</button>','actions225');
 b.firstChild.onclick=()=>v40Download(new Blob([sheet(n)],{type:'text/csv;charset=utf-8'}),pad(n)+'-练习.csv');
 b.lastChild.onclick=()=>v40Download(new Blob([csv([['课题','起点','操作','示例','复核','先交'],[title,begin,op,model,check,artifact],refs[g].slice(0,2),['岗位实例',jd],moreRefs[n].slice(0,2),...all('.w222-compare a',guide).map(a=>[a.textContent,a.href])])],{type:'text/csv;charset=utf-8'}),pad(n)+'-步骤与资料.csv');guide.append(b)
}
v40MountLecture=function(root,t,s,m,l,lab=''){
 const el=main(root,t,s,m,l,lab);if(!el||t.name!==role)return el;const n=m*4+l+1;
 if(s===2&&data[n-1])mount(el,n);
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《雾港修桥》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周先走一遍桥</h3><span class="tag">项目管理</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>验收人要能走到哪里？</h4><p>读一条协调交付的职责，给接手人留一份试玩说明。</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>找一条需要确认交付的任务</small></li><li>'+link(1,data[0][0])+'<br><small>先走一次主路，再划定范围</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时读岗位，半小时试桥。一小时写范围，一小时给测试留交接单，一小时复查。':'先走过桥，再写出如何检查。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>隔天再看一次</h4><p>两段独立录像能证明联调完成吗？</p><p>有独立修改记录后，再看'+link(3,'谁在等谁')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 雾港修桥 →';let p=q('p',sel.parentElement);if(p)p.textContent='先亲手过桥，再给测试同学写一条可以复查的要求。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#pm251-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>本岗实作练习</b><p>本次没有查到可核实的企业实作题。可以用《机械邮差》练一次两周项目的制作管理。先把工作拆开，再给测试留出两天。</p><a href="#interview/mock/'+encodeURIComponent(role)+'">进入原创模拟题 →</a>　'+link(5,'拆工作包'):'<b>换一组卡片再排一次</b><p>《机械邮差》的 A 到 E 时长不同。把题里给的数字重新填进表格，画出两条路。面试可以从第一天要问谁开始。就业实战再补一份变更记录和候选验收单。</p>'+link(7,'关键路径')+'　'+link(10,'站会提问')+'　'+link(19,'复查缺陷'));
 x.id='pm251-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.pm251||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.pm251='1';a.href=addr(1);a.textContent='试玩修桥，写一份范围单 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='修好一座桥，给验收同学留下过桥步骤。'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#pm251-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>先找谁负责交付</b><p>'+job+'。可按 J13849 找到站内收录样本，对照排期、会议和风险。<a href="'+jj+'" target="_blank" rel="noopener">搜狐畅游项目管理与用研 ↗</a>为已结束的校招样本，另有用户研究职责。实习里的本地化也有额外语言要求。实际招聘以官网为准。</p><button type="button" data-campus>看校招</button> <button type="button">切到实习</button>　'+link(1,'试写范围')+'　'+link(9,'分清职责'));d.id='pm251-jd';list.before(d);for(let b of all('button',d))b.onclick=()=>{let t=q('#v4-jd-tier');if(!t)return;let o=Array.from(t.options).find(x=>x.text===(b.hasAttribute('data-campus')?'校招':'实习'));if(o){t.value=o.value;t.dispatchEvent(new Event('change',{bubbles:true}));list.scrollIntoView({block:'start'})}}};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>项目管理 · 雾港修桥</summary><p>从知识讲解或实践作业下载本组材料。解压后打开「先读我.html」。空手试一次，再拿两块木板修桥。走到出口后重开，对照 RC-1 和 RC-2 的库存。换课会保留本组笔记，刷新前请导出。</p><p>排期先存 A，给 B 加一天等待，再存 B。观察联调和测试是否一起移动。工作室实验恢复快照时会带回原任务和笔记。评审实验换版后，请重新核对四份交接。</p>'+link(1,'去第一周 →')+'</details>'));
 if(name==='experiments'){
 let g=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!g)return;
 if(id==='studio-production')g.innerHTML='<summary>第一步 · 少一个人真的省钱吗？</summary><p>标准团队推进五天，点 7 号卡并记录 A。只把美术从两人调到一人，记录 B。比较预计交付日和预计总成本。分别载入再推进到验收，和预测对账。</p>';
 if(id==='release-review')g.innerHTML='<summary>第一步 · 同一件货物会加两次分吗？</summary><p>基线用屏幕选 A，确认送出后重复提交。换到候选版再试。若屏幕无效，点画布，用 A 和空格送出。查完两处异常再修复、生成新版本、运行回归并完整试玩。</p>';
 }
};
v204LabManifest.p162Mount=[v204LabManifest.p162Mount[0],'shift-studio-ui-v251.js?v=251'];
v204LabManifest.p201Mount=[v204LabManifest.p201Mount[0],'shift-release-ui-v251.js?v=251'];return {pack,data,addr,page,calendar}})();