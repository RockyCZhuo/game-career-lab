const da249=(()=>{const role='游戏数据分析',data=[["两天都来了两人，谁回来了（Daily Active Users）","","先看「三人热身」。把每条登录记在纸上，同一天同一人出现第二次时画圈。","写下两天各自的名单。把第 0 天新来的两人作为起点，逐一去第 1 天找他们。","第 0 天 A、B，第 1 天 A、A、C。两天日活都是 2，昨天的两人里只有 A 回来。","写出两份名单和交集。没有订单资料，付费率这一格先写未知。","日、登录行、不同账号、昨日新增回访","第1天、3、A与C、A","日活跃用户","在约定的一天里至少发生过一次指定活跃行为的不同用户。这里按 UTC 自然日登录计活跃，重复登录仍算一人。","两日名单卡"],["给分母加一条截止线（Eligible Population）","","保持三人样本，把观察截止从第 1 天退回第 0 天。","给 A、B、C 各加一列「次日是否已经过去」。再把截止推回第 1 天，数能进入分母的人。","A 和 B 的次日已能看到，C 刚加入。把 C 算作没有回来会错写成 1/3。","第 0 天显示待观察，第 1 天显示 1/2。说明为何前者不能填零。","观察截至、可判断、已回访、未到期","第1天、A与B、A、C","有效分母","满足入组条件且已走完观察期的人数。先问最晚那位玩家有没有获得同样长的机会。","分母排除清单"],["把一次交货写成事件（Event Schema）","","换到八人主表。找到 A 的 accept、collect、deliver、reward 四行，读一遍字段名。","给交货写触发条件和唯一编号。把「点交货」和「服务器确认收到」分开，标明本样本记哪一个。","A 在第 0 天第 300 秒出现 deliver，表示交货被确认。领奖仍要等 reward。","逐列指出账号、动作、时刻和事件编号。用同一编号重传时不得多计一次。","动作、触发条件、用户、日内秒","deliver、确认交货、A、300","事件模型","将一次可观察行为记录为有名称、时间和主体的行，并约定何时写入。按钮被按下不保证交付成功。","交货事件字典"],["三条异常要怎样处理（Data Quality）","","把主表翻到最后，找一条重传、一条没有时间、一条找不到账号的事件。","先抄行号和原因。分别切换三项清洗规则，每次看行数、人数和不能进入分析的原因。","同一编号只留首条有效记录。空时间无从排序，未知账号不能硬填成已有玩家。","43 行保留 40 行。为三条异常各写一种上游检查办法。","原始行、异常、处理、向谁复核","42、缺秒数、隔离、埋点开发","数据质量","数据在完整、唯一、有效和可关联方面满足具体用途的程度。先保存异常原行，之后才能说明修正影响了谁。","异常回查单"],["一人一行，还是一事一行（Table Grain）","","打开 players.csv 和 events.csv。先不要做连接，在两张表里分别数 A。","用 players.uid 标识账号，用事件编号检查重传。先导入原始层，再为清洗结果建唯一索引。","A 的渠道只需登记一次，登录和任务事件却会留下多行。原表直接限制编号唯一会挡住异常样本。","指出两张表何时允许 uid 重复，并解释保留原始层的理由。","表、每行代表、核对键、预期行数","players、一个账号、uid、8","表粒度","一行数据对应的最小业务对象。把用户的渠道费用复制到每条事件上再求和，会让活跃者被多算。","两表关系图"],["用 SQL 分开数行与数人（Aggregation）","","查看主表第 1 天的 login。此处已有 D 加入，别直接套用三人热身的名单。","对照 queries.sql 的登录查询，把 COUNT(*) 换成 COUNT(DISTINCT uid)，再改查首日领奖。","第 1 天有 A 的两行登录和 C、D 各一行。共四行，三人。","先按账号列出证据，再核实结果为 4 和 3。把日期过滤和行为过滤分别圈出。","日、事件、行、人数","1、login、4、3","聚合","按指定范围把多行记录汇总成一个结果。COUNT(*) 回答发生几次，去重账号回答多少人参与。","两条计数查询"],["让没有回来的玩家留在表里（Left Join）","","从第 0 天注册的 A、B 出发，把第 1 天登录按账号和日期排序编号。","先用 ROW_NUMBER 给 A 的两次登录编号，只取第一条，再左连接到注册表。把回访日条件留在连接里。","A 能连上，B 的右侧为空。把右表日期条件放进最后的 WHERE 会把 B 一起筛掉。","保留两行注册账号。拿未去重的写法跑一遍，指出多出的那行。","账号、注册日、次日首条、计入分母","B、0、空、是","左连接","保留左表所有行并附上匹配的右表行。一人匹配多次会展开多行，因此要先约定每人保留哪次行为。","连接前后明细"],["检查去重会不会误删（Duplicate Detection）","","同时找出 A 的两条次日登录和最后几行里的重复领奖。","按 event_id 分组找重复，再按 uid、日、事件分组比较，保留两条编号不同的真实登录。","同一天同一人登录两次可以成立，同一次领奖上报两次只留一份。","清洗后 A 仍有四条登录。复查空时间和未知账号没有混回去。","检查键、对象、保留行、判断","event_id、A领奖、1、重传","去重键","用来认定多条记录是否指向同一业务事实的字段组合。账号适合数人，不能单独用来删除事件。","误删反例表"],["先验日志，再交给脚本（Log Ingestion）","","对照 events.csv 与 events.jsonl 的首条和末条，看看一行记录在两种格式下怎样表示。","浏览器先看原始行。使用 Python 时在解压目录运行 replay.py，核对列名、空值和行数。","CSV 将缺失秒数留空，JSONL 用 null。别把两者都变成午夜零点。","两种格式都应有 43 行，按行比对编号与缺失位置。","格式、行数、空时间、编码","JSONL、43、null、UTF-8","日志导入","把来源文件按约定解析为可查询的记录。导入成功只说明读得进来，还要检查类型和空值有没有变化。","导入核验单"],["留下能回查的清洗记录（Audit Trail）","","这次接手同事的结果。他只留下「已清洗」三个字。用原始行号把删去的记录找回来。","逐条记录规则和命中行。把去重关掉再打开，比较有效事件总行数与领奖人数。","重复领奖让事件行数加一，但领奖者没有增加。日志量和人数可能朝不同方向变化。","保留每个规则开关及异常清单，检查保留数加隔离数等于输入数。","输入、保留、隔离、能否复原","43、40、3、从原表重跑","清洗记录","说明原始记录为何被接纳或隔离的过程证据。只交干净表，别人无法检查被舍弃的三行。","清洗前后记录"],["把事件压成一人一行（User Features）","","以每位玩家注册当天为第 0 天，取第 0 到 6 天共七个自然日。","用登录日期去重数活跃天，用领奖事件数完成次数，首次领奖减接取时刻算耗时。未到期另标。","A 第 7 天又回来了，但这一天在前七日窗口外。前七天只有第 0、1 天活跃。","A 活跃 2 天，首次领奖距接取 240 秒。没有领奖的 B 耗时留空。","账号、七日活跃天、领奖次数、首奖秒数","A、2、1、240","用户特征","把账号在明确窗口里的行为归纳成可比较的值。没有完成时的空耗时，含义和零秒完成完全不同。","七天特征表"],["重跑后数字应该一样吗（Reproducibility）","","记下主表截止日和清洗开关。导出一次，再恢复默认值重做。","把输入行数、保留行数、任务人数和截止日写进运行说明。只关去重再跑第三次。","默认 43 进、40 留。只关去重应有 41 行，不能用原来那份验收数判定。","两次同条件结果相同，第三次能定位到重复领奖这一行。","版本、去重、保留行、领奖人数","试验版、关、41、3","可复现分析","另一人拿到同样输入和规则后能得到相同结果。修改规则时请留下旧版本，才能解释差异。","三轮运行记录"],["把 D1 和 D7 的人分别圈出来（Retention Rate）","","主表从第 0 天记到第 8 天。每人都从自己的注册日开始数。","先排除回访日还没到的人，再查恰好第 1 或第 7 天有没有登录。把名单与比率一起留下。","次留能判 7 人，回来 A、C、E、G。七留只看 A 至 D，回来 A、B、C。","核对 4/7 和 3/4。两组分母不同，不能直接说流失好转。","间隔、已到期、回访、待观察","7天、4、3、4","留存率","起始队列中在约定日期再次满足活跃条件的人数比例。这次看恰好第七天，不把前七天来过都计入。","两份留存名单"],["同一天里谁是老玩家（Cohort Analysis）","","把主表观察日期设为第 2 天，列出当天登录的每个账号及其注册日。","按首次注册日期切出新老两组，再将同一人放回原注册队列，比较两种表的行标题。","当天 C 已是老玩家，E 和 F 新来。C 仍属于第 1 天注册队列。","当天新 2、老 1。说明日期改变时哪个标签会变。","观察日、账号、注册日、当天身份","2、C、1、老玩家","同期群","因同一时间段内发生的起始行为而被放在一起的一组用户。渠道描述从哪里来，注册队列描述何时开始。","新老交叉表"],["交付在拾取之前，算通过吗（Ordered Funnel）","","按接取、拾取、交货、领奖顺序看任务。默认从接取起 30 分钟，含边界。","从每人首次接取向后找下一个合格动作。分别列出 D 和 F 的时间，再把窗口放到 60 分钟。","D 的交货早于拾取。F 顺序正确却用了 40 分钟。30 分钟内各步为 7、6、4、3 人。","延长到 60 分钟只多一个交货人。比较交货到领奖的 3/4 和全程 3/7。","窗口分钟、接取、拾取、交货、领奖","30、7、6、4、3","有序漏斗","由同一批用户按要求在限定时间内依次达成的步骤人数。只看每种事件是否出现，会把倒序也算进去。","逐人漏斗表"],["少了两个人，先找哪两行（Drop-off Diagnosis）","","固定主表默认条件。把拾取名单减去交货名单，先抄出那两个账号。","分别回看 D 的顺序和 F 的耗时。给客户端写时间问题，给策划写任务时长问题。","放宽窗口能找回 F，仍找不回 D。前者需要查等待过程，后者要查上报顺序。","每条猜测后写一份能推翻它的证据。不要把两种情况都写成主动退出。","账号、异常、待查、负责人","D、先交后取、服务器时间、开发","流失诊断","从某一步未继续进入下一步的用户出发，寻找能解释差异的行为与记录。漏斗缺人只指出要查哪里。","两张异常工单"],["一位玩家下了两单（Paying Users）","","打开 orders.csv，先按订单编号排，标出成功、取消和已全额退款。","按订单号保留一次有效成交。剔除取消与已全退，再分别数订单和付费账号。金额为课堂单位。","A 的两笔 6 和 4 都成立。C 的 12 重传一次，只计一次。","有效 4 单，付费 3 人，合计 30。解释 C 和 A 为什么处理不同。","账号、有效单、金额、排除项","C、1、12、同单重传","付费用户","在指定期间内至少有一笔符合口径的订单的不同用户。这里全额退款订单不贡献金额或人数。","订单勾销表"],["同一笔收入，分给哪群人（ARPU and ARPPU）","","固定第 0 至第 8 天，先数整个期间登录过的人，再列其中实际付费的人。","用 30 分别除以 8 和 3。再把付费率乘付费用户平均收入，核对是否回到全体平均。","期间每活跃用户 3.75，付费者平均 10。3/8 乘 10 也是 3.75。","写明这是整个期间每人平均。禁止把各日活跃人数相加当人数。","期间收入、活跃、付费、ARPU、ARPPU","30、8、3、3.75、10","平均收入","ARPU 用约定的用户群作分母，ARPPU 只用付费用户。在看板里应把这里的用户群注明为期间活跃账号。","收入拆分卡"],["算一位新增的渠道成本（Acquisition Cost）","","拿 channels.csv 的三行费用，按注册账号的首次渠道核对新增数。","从渠道清单向注册汇总做左连接。分别算花费除以新增、点击除以展示。空投放渠道也保留。","港口花 16 来 4 人，浅滩花 24 来 4 人。灯塔花 5 没有新增，不能填成免费。","港口 4、浅滩 6，灯塔每新增成本无定义。说明新增指注册。","渠道、模拟花费、新增、每新增成本","灯塔、5、0、无分母","获客成本","约定范围内的获客投入除以符合条件的新增数。若改用付费用户，指标的业务含义也会改变。","渠道核对表"],["比较渠道前，先看谁来得早（Channel Mix）","","把看板切到港口和浅滩，各记下注册数、已到次日人数和回访者。","保持第 8 天截止，先比较次留，再只看两边都有的注册日。记录排除后的样本量。","港口次留 3/4，浅滩 1/3。两边都有第 1 天注册的玩家，但各只有一人。","注明未到期的 H 来自哪里。只保留共同日期后，不给渠道排优劣。","渠道、注册、到期、次日回访","浅滩、4、3、1","渠道构成","不同来源中人群、进入时间等因素的分布。样本构成不同，观察到的差距可能并非渠道本身带来。","同日小样对比"],["先写一句会被推翻的猜测（Testable Hypothesis）","","换到信标校准。先试玩两版，再对照窗口宽度、速度、练习和提示四处设置。","若只想知道提示有没有用，把其他三项调成一致。预先写下主要指标、方向和应当叫停的变化。","六次中命中至少四次才算完成。默认 B 同时改变多项，只能讨论整套方案。","列出唯一改变的设置，明确退出者是否进入总分母。","变量、主要指标、分母、保护项","提示开关、完成率、全部分配账号、退出率","可检验假设","事先说明改动、预期方向和判定条件的主张。若不管看到什么结果都会推出去，就还缺一道反证条件。","单变量试验卡"],["同版分流为什么会差四成（Random Assignment）","","材料台选相同版本，固定种子 193、600 人。先按经验偏向分配，再切成随机。","列两组人数和新手占比。比较总人数接近时，经验构成能偏离多少。","偏向分配下 A 299 人、B 301 人。两组玩法相同，完成率仍差约 39.35 个百分点。","指出差距来自哪种分配规则。给出为何 600 人不能替代样本规划的理由。","分配、A人数、B人数、有效性","偏向、299、301、不可推因果","随机分配","用事先规定的随机机制决定个体进入的版本。人数接近一半并不保证新手和熟手的比例也接近。","分流审查表"],["把差值和区间一起交出来（Effect Estimate）","","用相同版本随机分配那一轮，抄下两组完成数和总人数。","先算 B 减 A。再读实验场给的差值区间，分别说出区间低端与高端意味着什么。","B 为 141/292，A 为 148/308。差约 +0.24 个百分点，区间约为 −7.71 至 +8.18 个百分点。","检查区间跨零。不能把「没有明确差异」写成「已证明相同」。","A完成、B完成、差值百分点、区间跨零","148/308、141/292、约0.24、是","效果估计","用样本估计两组指标之差，并同时交代不确定性。百分点是两个率直接相减后的单位。","效果区间图"],["主指标没降，就可以发布吗（Guardrail Metric）","","保持随机轮不变，查看退出率差和平均用时差。再把观察日退回第 0 天。","用退出率最多增加 3.5 个百分点的课堂约定复核。把第 0 天的次留分母单独圈出。","随机轮的退出率差约 +3.98 个百分点，越过约定上限。第 0 天还没有次留结果。","分别写护栏预警、样本不足和待观察的原因。预警本身不证明伤害由改动造成。","保护项、界值百分点、实测差百分点、下一步","退出率、3.5、约3.98、复核分流及样本","护栏指标","跟随主要目标一起监测、用于发现不可接受代价的指标。这里用点估计示范预警，正式决策还要检查误差与预定规则。","暂停与复查意见"],["把策划的第一个问题放在首屏（Dashboard Design）","","回到八人主表。假设任务策划只问「交货少了人，能找回哪几位」。","把交货人数和上一步人数摆在一起，下方放一条按账号核对的路径。将订单信息移出这张草图。","第一眼看到 4/6，第二眼能定位 D 与 F，第三步可以试延长窗口。","用手机宽度看一次。不能只显示一个没有人数和时间条件的百分比。","读者、问题、首屏、下一步","任务策划、谁没交货、4/6、点查D与F","看板结构","按照读者的判断顺序组织总览、细分和明细。先画出读者看到异常后要做的下一步，再决定图表种类。","手机看板草图"],["为什么连接后金额翻倍了（Join Cardinality）","","单独取 A 的四条登录和两笔有效订单，画出每一对能连上的行。","按账号直接连接，数行并加金额。再先把两边汇总到一人一行，核对汇总前后的总额。","四次登录碰上两张订单会生成八行。原本的 10 被加到 40。","修完后 A 收入回到 10。列出每个中间表的唯一键。","账号、登录行、订单行、错误收入、修复后","A、4、2、40、10","连接基数","连接两张表时，一边的一行在另一边能匹配几行。双方都有重复键时，一笔金额可能被复制很多次。","连接校验图"],["让筛选条件跟着导出走（Filter Context）","","默认条件存 A。筛港口，截止第 1 天存 B。逐项核对留下的账号和到期人数。","再筛灯塔，查看没有注册的情况。恢复 A，核对导出表内是否写明渠道、时间窗和截止日。","港口截至第 1 天有 A、B、C，只有 A、B 的次日可判。灯塔没有用户。","空分母显示待观察或无样本。清除筛选后次留回到 4/7。","渠道、截至、入组、到期、回访","港口、1、3、2、1","筛选上下文","决定当前数值由哪些数据计算的全部条件。截图一旦离开看板，题头上的日期和渠道就成为复现入口。","筛选回归单"],["给值班同学一条能查的建议（Actionable Finding）","","把 30 分钟和 60 分钟的漏斗并排放好。先只写变化，不替玩家猜原因。","为 F 追查等待时长，为 D 对照服务端和客户端时钟。给每件事指定找谁和何时结束。","延长窗口使交货从 4 变成 5，领奖仍是 3。不能据此声称改版提高了完成率。","建议中写清触发条件、负责人和取消建议的证据。","观察、建议、负责人、撤回条件","D事件倒序、查时间源、埋点开发、确认是合法补交","行动建议","由一项观察引出的具体决定，包含负责方和验证方式。换计算窗口只改变统计结果，游戏体验可能完全未动。","值班简报"],["用空环境重做一次日报（Notebook Reproduction）","","打开 replay.ipynb，从上到下先看输入文件与校验，再看统计结果。没有内核先对照预演台。","将 Notebook 放在解压目录，重启 Python 内核并运行全部。或在同目录执行 python replay.py。","基准应给出 40 行、D1 为 4/7、任务逐步人数 7、6、4、3。","注明 Python 版本与运行位置。浏览器核对和脚本实跑分别记录。","运行方式、有效事件、D1、奖励人数","基准脚本、40、4/7、3","可执行笔记本","把分析说明、代码与输出组织成有顺序的单元的文件。若只靠上次留下的变量才能跑通，换一台机器就会出问题。","重跑记录单"],["给接手人解释一个空值（Data Dictionary）","","让接手人从报告里的次留追到原始登录，写下经手的表和日期判断。","按字段名、类型、来源、缺失含义、校验规则写字典。用 H 和 B 分别测试。","H 尚未到次日，应标未观察。B 已到次日却没回来，应记 0。","两个人的状态能被区分，字典还要说明时区和去重键。","字段、账号、值、原因","次日回访、H、空、尚未到期","数据字典","约定字段如何解释、由谁产生、何时可以使用的说明。把空值和零分开写，读者就能还原分母。","字段追溯卡"],["用三句话汇报一次复查（Insight Brief）","","选 30 分钟交货减少这件事。先给同事一句能复算的发现，再附两条日志。","第二句限定样本和观察窗口。第三句写建议找谁复核。没有访谈就把原因保留为假设。","六名拾取者中四人按时交货。另两人中一人倒序，一人超时。先找开发查倒序。","拿掉图表后仍能说清数字和行动。标明材料是合成教学样本。","事实、界限、请求、证据","少2人、合成30分钟、查事件顺序、D与F日志","分析简报","为明确接收人组织发现、依据和行动的一段短报告。需要交代哪些部分已经看见，哪些仍待查证。","三句话简报"],["下一轮要收集什么证据（Follow-up Study）","","选一项尚未解决的问题。模拟题另给《潮湾日报》样本，先换掉主表的用户与观察日。","若要试任务提示，先验收埋点顺序，再限定首次接取人群、随机方案、主要指标、退出护栏和停止规则。","模拟题里 A、B、C 在第 0 天注册，次日 A、C 回来。旧玩家 X 进日活，不能进入新增队列。","写出次留 2/3、第二天后回访 1/3 与第 1 天日活 3 的不同来源。列出哪项结果会让你放弃改动。","下一轮、前提、主要指标、暂停条件","提示试验、时间顺序有效、按时交货率、护栏触发","后续验证","把目前证据不能回答的问题改写为下一次可执行的调查或实验。若时间戳还不可靠，先修记录再谈改玩法。","验证计划与模拟题对照表"]],jd='https://wepie.jobs.feishu.cn/359597/position/7694184094900980010/detail',jj='https://lilithgames.jobs.feishu.cn/campus/m/position/7672235212021680430/detail',
names='两天的名单 查询与连接 日志清洗 留存与漏斗 收入与渠道 分流实验 看板与复查 日报交接'.split(' '),
refs=[
['Unity · 事件浏览器','https://docs.unity.com/en-us/analytics/events/event-browser','看事件何时被接收、怎样查参数，再核对重复登录和重复上报的区别。'],
['SQLite · 聚合函数','https://sqlite.org/lang_aggfunc.html','分别试 COUNT(*)、COUNT(列) 和 COUNT(DISTINCT 列)。先造一条空值。'],
['pandas · 读入 CSV','https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html','查 dtype 和 na_values。账号以文本读入，检查空秒数。'],
['数数科技 · 四步上手分析','https://support.huaweicloud.com/tecns-internet/tecns_06.html','区分事件、留存和漏斗三类提问。写清由哪个行为开始、何时截止。'],
['GameAnalytics · 指标表','https://docs.gameanalytics.com/events-metrics-and-filtering/metrics/','对比付费人数、收入和活跃分母。先确认平台的日期与去重方法，再和课堂期间口径对照。'],
['微软研究院 · 实验运行检查','https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-during-experiment-stage/','先查分配和采集，再读效果。给准备暂停实验的同学写一条判断条件。'],
['Power BI · 图表交互','https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions?tabs=powerbi-desktop','观察选中一项后，其他图被筛选、突出显示还是保持原样。'],
['Jupyter · 笔记本','https://jupyter-notebook.readthedocs.io/en/latest/notebook.html','分清单元内容与内核中的变量。重启后从头执行，检查是否依赖旧状态。'],
['Google · Flood-It! 游戏示例数据','https://developers.google.com/analytics/bigquery/app-gaming-demo-dataset?hl=en','阅读公开游戏数据的表结构与时间范围。课上用小表练习，不要求开通云端服务。'],
['SQLite · 窗口函数','https://sqlite.org/windowfunctions.html','给同一账号的多次登录排号。试着移除分区条件，查第一个出错的账号。'],
['pandas · 去重键','https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html','对照 subset 与 keep。不要按账号直接删掉整天的其他事件。'],
['pandas · 连接检查','https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html','查 validate 和 indicator。找出没有对应玩家的那条记录。'],
['Unity · 建立漏斗','https://docs.unity.com/en-us/analytics/funnels/create-funnels','给每一步一个可核对的事件。对照平台约束，写明本课的顺序与时间窗。'],
['微软研究院 · 样本配比失配','https://www.microsoft.com/en-us/research/publication/diagnosing-sample-ratio-mismatch-in-online-controlled-experiments-a-taxonomy-and-rules-of-thumb-for-practitioners/?lang=zh-cn','检查计划比例与实际人数。人数吻合后，再查设备、经验和缺失记录。'],
['微软研究院 · 指标解读陷阱','https://www.microsoft.com/en-us/research/publication/a-dirty-dozen-twelve-common-metric-interpretation-pitfalls-in-online-controlled-experiments/','写下一个会让当前解释失效的条件。把观察、推断和决定分开。'],
['Power BI · 钻取明细','https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-drillthrough','从汇总追到一个账号，留意带到明细页的筛选条件。'],
['Python · SQLite 接口','https://docs.python.org/3/library/sqlite3.html','在内存里建库，先读回第一行再跑汇总，核对查询参数与返回值。'],
['莉莉丝 · 数据分析师校招样本',jj,'对照不同阶段的用户行为分析、模型与看板职责，投递以当期招聘页为准。']],
sources=[refs[8],refs[3],refs[5]],moreRefs=Object.fromEntries([4,3,8,10,16,8,9,10,8,10,9,16,4,8,12,14,1,14,11,3,12,13,14,13,15,11,15,3,16,8,17,14].map((k,i)=>[i+1,refs[k]])),
brief='先读游戏数据的字段，再挑一个留存或任务问题。要改玩法时，先把分配条件交代清楚。',
how=['前两课先做三人热身。从第三课换成八人主表，核对 43 行记录。两份数据分开算。','打开主表，看同一账号的登录和订单。先自算再对照 queries.sql。','关闭去重，再打开。到异常区核对原始行号。CSV 与 JSONL 来自同一批记录。','截止第 8 天，试着把任务窗口从 30 改成 60 分钟。次日留存与交货人数分别有什么变化？','订单和投放单独列账。试着切到零新增的灯塔渠道。','用两版相同的校准游戏做对照。保持种子 193，保存偏向与随机两轮。样本独立于主表。','以任务策划的身份选渠道和日期，观察分母，导出结果再复原。','先用浏览器复核基准数。若有 Python，可在解压目录执行 replay.py 或逐格运行 replay.ipynb。'];
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}

function bayData(){
 const players=Array.from('ABCDEFGH',(uid,i)=>({uid,reg_day:[0,0,1,1,2,2,7,8][i],channel:'ABCG'.includes(uid)?'港口':'浅滩'}));
 const events=[],push=(uid,day,second,event)=>{let src=events.length+1;events.push({src,event_id:'e'+String(src).padStart(3,'0'),uid,day,second,event})};
 for(let [i,{uid,reg_day:d}] of players.entries()){
 let days=[[0,1,1,7],[0,7],[1,2,8],[1,3],[2,3],[2,4],[7,8],[8]][i];
 days.forEach((t,k)=>push(uid,t,10+k*15,'login'));
 if(uid!=='H')push(uid,d,100,'accept');
 if('ACDEFG'.includes(uid)){push(uid,d,200,'collect');push(uid,d,uid==='D'?150:uid==='F'?2500:300,'deliver')}
 if('ACE'.includes(uid))push(uid,d,340,'reward')
 }
 events.push({...events.find(x=>x.event==='reward'),src:41});push('B',0,null,'collect');push('Z',0,120,'accept');
 let orders=[['o1','A',0,6,'paid'],['o2','A',0,4,'paid'],['o3','C',1,12,'paid'],['o3','C',1,12,'paid'],['o4','E',2,8,'paid'],['o5','B',0,6,'cancelled'],['o6','F',2,10,'refunded']].map(([order_id,uid,day,amount,state])=>({order_id,uid,day,amount,state}));
 let channels=[['港口',16,1000,60],['浅滩',24,1200,72],['灯塔',5,800,32]].map(([channel,spend,impressions,clicks])=>({channel,spend,impressions,clicks}));
 let warmup=[['A',0],['B',0],['A',1],['A',1],['C',1]].map(([uid,day])=>({uid,day}));
 return {players,events,orders,channels,warmup}
}
function bayTrial(assign,seed=193){
 const A193={rounds:6,need:4,limit:3.6,targets:[.73,.34,.63,.41,.79,.28],channels:['organic','store','campaign'],devices:['desktop','mobile'],skills:['novice','experienced'],cost:{organic:.15,store:1.1,campaign:2.8}};
const a193Copy=x=>JSON.parse(JSON.stringify(x)),a193Clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),a193Rand=s=>{let x=(Number(s)>>>0)||1;return()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}},a193Pct=(n,d)=>d?n/d:null;
function a193Config(k='standard'){let c={A:{width:.17,speed:.82,practice:0,hint:false},B:{width:.23,speed:.72,practice:1,hint:true},seed:193,n:600,share:.5,assign:'random',primary:'complete',mde:.07,baseline:.45,quitLimit:.035,timeLimit:2,device:'all',skill:'all',channel:'all',end:7};if(k==='null'){c.B={...c.A};c.assign='biased'}if(k==='tiny')c.n=100;return c}

 function a193ModelProb(v,skill,device){let base=skill==='novice'?.52:.79;if(device==='mobile')base-=.095;return a193Clamp(base+1.25*(v.width-.17)-.28*(v.speed-.82)+(v.hint?.025:0)+v.practice*.035,.05,.97)}
function a193Sim(c){let r=a193Rand(c.seed),rows=[];for(let i=0;i<c.n;i++){let d=Array.from({length:16},r),day=Math.floor(d[0]*7),device=d[1]<.55?'mobile':'desktop',skill=d[2]<.58?'novice':'experienced',channel=A193.channels[Math.min(2,Math.floor(d[3]*3))],pB=c.share;if(c.assign==='biased')pB=a193Clamp(c.share+(skill==='experienced'?.36:-.29)+(device==='desktop'?.06:-.05),.04,.96);let variant=d[4]<pB?'B':'A',v=c[variant],p=a193ModelProb(v,skill,device),quitP=a193Clamp(.055+(skill==='novice'?.08:0)+(device==='mobile'?.03:0)+.08*(v.speed-.82)-.18*(v.width-.17)+v.practice*.018-(v.hint?.025:0),.01,.35),quit=d[5]<quitP,hits=0;for(let k=0;k<6;k++)if(d[6+k]<p)hits++;let completed=!quit&&hits>=A193.need,time=Number((Math.max(1,(quit?2.8:6)*(1.03+.42*(1-p)+.42*d[12])+v.practice*2.2)).toFixed(2)),retained=d[13]<a193Clamp((completed?.49:quit?.10:.23)+(v.hint?.012:0),.05,.8),buyer=!quit&&d[14]<(completed?.12:.025),revenue=buyer?Number((5+15*d[15]).toFixed(2)):0;rows.push({id:'V'+String(i+1).padStart(5,'0'),day,device,skill,channel,variant,quit,hits:quit?null:hits,complete:completed,time,d1:retained,buyer,revenue,cost:A193.cost[channel]})}return rows}
function a193Wilson(k,n,z=1.95996398454){if(!n)return null;let p=k/n,h=z*z,mid=(p+h/(2*n))/(1+h/n),half=z*Math.sqrt(p*(1-p)/n+h/(4*n*n))/(1+h/n);return [Math.max(0,mid-half),Math.min(1,mid+half)]}
function a193Diff(a,b){if(!a.n||!b.n)return null;let pa=a.k/a.n,pb=b.k/b.n,wa=a193Wilson(a.k,a.n),wb=a193Wilson(b.k,b.n),d=pb-pa;return{d,lo:Math.max(-1,d-Math.hypot(pb-wb[0],wa[1]-pa)),hi:Math.min(1,d+Math.hypot(wb[1]-pb,pa-wa[0])),a:wa,b:wb}}
function a193Groups(rows,end){let n=rows.length,eligible=rows.filter(x=>x.day+1<=end),sum=(a,k)=>a.reduce((n,x)=>n+Number(x[k]||0),0),k=sum(rows,'complete'),d1=sum(eligible,'d1'),quit=sum(rows,'quit'),time=n?sum(rows,'time')/n:null;return{n,complete:{k,n,p:a193Pct(k,n)},d1:{k:d1,n:eligible.length,p:a193Pct(d1,eligible.length)},quit:{k:quit,n,p:a193Pct(quit,n)},time,novice:sum(rows.map(x=>({x:x.skill==='novice'})),'x'),mobile:sum(rows.map(x=>({x:x.device==='mobile'})),'x'),buyer:sum(rows,'buyer'),cost:sum(rows,'cost'),revenue:sum(rows,'revenue')}}
function a193Filter(rows,f){return rows.filter(x=>x.day<=f.end&&(f.device==='all'||x.device===f.device)&&(f.skill==='all'||x.skill===f.skill)&&(f.channel==='all'||x.channel===f.channel))}
function a193Summarize(rows,c){let all=rows.filter(x=>x.day<=c.end),f=a193Filter(rows,c),A=a193Groups(f.filter(x=>x.variant==='A'),c.end),B=a193Groups(f.filter(x=>x.variant==='B'),c.end),aAll=a193Groups(all.filter(x=>x.variant==='A'),c.end),bAll=a193Groups(all.filter(x=>x.variant==='B'),c.end),z=all.length?(bAll.n-all.length*c.share)/Math.sqrt(all.length*c.share*(1-c.share)):0,imbalance=Math.max(Math.abs((a193Pct(aAll.novice,aAll.n)||0)-(a193Pct(bAll.novice,bAll.n)||0)),Math.abs((a193Pct(aAll.mobile,aAll.n)||0)-(a193Pct(bAll.mobile,bAll.n)||0))),effect=a193Diff(A[c.primary],B[c.primary]),quitDiff=A.quit.p==null||B.quit.p==null?null:B.quit.p-A.quit.p,timeDiff=A.time==null||B.time==null?null:B.time-A.time,guard=quitDiff!=null&&timeDiff!=null&&quitDiff<=c.quitLimit&&timeDiff<=c.timeLimit,valid=c.assign==='random'&&Math.abs(z)<3&&imbalance<.13,sample=a193Need(c.baseline,c.mde,c.share),enough=A[c.primary].n>=sample.a&&B[c.primary].n>=sample.b;let status=!valid?'分配可信度不足，不作因果判断':!effect?'有效分母不足':!guard?'护栏未通过，不建议推广':(c.device!=='all'||c.skill!=='all'||c.channel!=='all')?'探索性分群，不能代替总体推广判断':!enough?'样本不足，继续收集':effect.lo>0&&effect.d>=c.mde?'候选改进；仍需业务与上线复验':effect.hi<0?'B 可能降低目标指标':'证据尚不足或改善幅度不足';return{A,B,aAll,bAll,z,imbalance,effect,quitDiff,timeDiff,guard,valid,sample,enough,status,observed:f.length,assigned:all.length}}
function a193Need(p,d,share=.5){let pb=a193Clamp(p+d,.001,.999),m=(p+pb)/2,total=Math.ceil((1.96+.84)**2*m*(1-m)/(Math.max(.000001,d*d)*share*(1-share)));let a=Math.ceil(total*(1-share)),b=Math.ceil(total*share);return{total:a+b,a,b}}

 const c=a193Config('null');c.assign=assign;c.seed=seed;let rows=a193Sim(c);return {rows,summary:a193Summarize(rows,c)}
}
function bayCalc(db,p){
 let {end,channel,minutes,dedup,unknown,clock}=p,{players,events,channels,orders}=db;
 let ids=new Set(players.map(x=>x.uid)),seen=new Set(),issues=[],kept=[];
 for(let e of events){let flag=e.second===null?'缺时间':!ids.has(e.uid)?'账号不在玩家表':seen.has(e.event_id)?'编号重传':'';
 let drop=flag==='缺时间'?clock:flag==='账号不在玩家表'?unknown:flag?dedup:false;
 if(flag)issues.push([e.src,e.event_id,flag,drop?'隔离':'留在工作表']);
 if(!drop){kept.push(e);seen.add(e.event_id)}}
 let cohort=players.filter(x=>x.reg_day<=end&&(channel==='全部'||channel===x.channel));
 let pool=new Set(cohort.map(x=>x.uid)),t=x=>x.day*86400+x.second;
 let rows=kept.filter(e=>e.second!==null&&pool.has(e.uid)&&e.day<=end).sort((a,b)=>t(a)-t(b)||a.src-b.src);
 let groups=cohort.map(({uid,reg_day:d,channel})=>{
 let all=rows.filter(e=>e.uid===uid),login=all.filter(e=>e.event==='login'),visits=new Set(login.map(e=>e.day)),steps=[];
 for(let k of ['accept','collect','deliver','reward']){
 let r=all.find(e=>e.event===k&&(!steps.length||(t(e)>=steps.at(-1)&&t(e)<=steps[0]+minutes*60)));
 if(!r)break;steps.push(t(r))}
 let mature=d+6<=end,w=all.filter(x=>x.day<d+7),when=k=>w.find(x=>x.event===k);
 return {uid,d,channel,login:login.length,today:visits.has(end),d1:d+1<=end?+visits.has(d+1):null,d7:d+7<=end?+visits.has(d+7):null,
 days:mature?Array.from(visits).filter(i=>i<d+7).length:null,rewards:mature?w.filter(e=>e.event==='reward').length:null,seconds:when('reward')&&when('accept')?t(when('reward'))-t(when('accept')):null,step:steps.length}
 });
 let count=k=>[groups.filter(v=>v[k]===1).length,groups.filter(v=>v[k]!==null).length],funnel=[1,2,3,4].map(i=>groups.filter(x=>x.step>=i).length);
 let unique=new Set(),paid=orders.filter(o=>o.day<=end&&pool.has(o.uid)&&o.state==='paid'&&!unique.has(o.order_id)&&unique.add(o.order_id)),income=paid.reduce((s,o)=>s+o.amount,0),payers=new Set(paid.map(x=>x.uid)).size;
 let active=groups.filter(x=>x.login).length,ratio=(x,y)=>y?+(x/y).toFixed(2):null;
 return {issues,kept:kept.length,rows,groups,d1:count('d1'),d7:count('d7'),funnel,paid,income,payers,active,arpu:ratio(income,active),arppu:ratio(income,payers)}
}
function bayDesk(root,group,db,calc,trial,csv){
 const q=k=>root.querySelector('#'+k),w=(k,v)=>q(k).innerHTML=v,txt=(k,v)=>q(k).textContent=v;
 const inputs=['channel','end','minutes','dedup','unknown','clock','assignment','seed','day','person','action'];
 let last,slots={};
 const num=x=>x==null?'—':x,pp=x=>x==null?'—':(x*100).toFixed(2)+' 个百分点',rate=(x,y)=>y?x+'/'+y+'　'+(x/y*100).toFixed(1)+'%':'待观察';
 const table=(heads,rs)=>'<div class="scroll" role="region" tabindex="0" aria-label="表格，可左右滚动"><table><thead><tr>'+heads.split(' ').map(k=>'<th scope="col">'+k+'</th>').join('')+'</tr></thead><tbody>'+rs.map(r=>'<tr>'+r.map(v=>'<td>'+num(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 const card=(label,v)=>'<article><small>'+label+'</small><b>'+v+'</b></article>';
 function settings(){return Object.fromEntries(inputs.map(k=>{let e=q(k);return[k,e.type==='checkbox'?e.checked:['end','minutes','seed','day'].includes(k)?Number(e.value):e.value]}))}
 function restore(p){for(let k of inputs){let e=q(k);if(e.type==='checkbox')e.checked=p[k];else e.value=p[k]}draw()}
 function draw(){
 let p=settings(),v=calc(db,p),r=trial(p.assignment,p.seed).summary;
 let list=db.warmup.filter(x=>x.day===p.day).map(x=>x.uid),u=new Set(list),back=['A','B'].filter(x=>u.has(x));
 w('warmRows',table('日 账号 行为',db.warmup.filter(x=>x.day<=p.day).map(x=>[x.day,x.uid,'login'])));
 txt('warmLabel','第 '+p.day+' 天登录 '+list.length+' 行，日活 '+u.size+' 人（'+[...u].join('、')+'）。第 0 天新增的次日回访 '+(p.day?back.join('、')+'，'+rate(back.length,2):'待观察')+'。');
 txt('cleanCount','全表 '+db.events.length+' 行 → 工作表 '+v.kept+' 行。看板另限有效时间、已知账号及当前筛选。');
 w('issues',table('数据行 编号 异常 处理',v.issues));
 w('raw',table('行 编号 用户 日 秒 事件',db.events.map(e=>[e.src,e.event_id,e.uid,e.day,e.second,e.event])));
 let today=v.groups.filter(x=>x.today),newcount=today.filter(x=>x.d===p.end).length;
 w('kpis',card('当天活跃 '+today.map(x=>x.uid).join(' '),today.length+' 人 · 新 '+newcount+' / 老 '+(today.length-newcount))+card('次留',rate(...v.d1))+card('七留',rate(...v.d7))+card('当日登录行',v.rows.filter(x=>x.event==='login'&&x.day===p.end).length+' 行'));
 w('players',table('账号 渠道 注册日 登录行 次留 七留 七天活跃日 七天领奖行 首奖耗时秒 最深步骤',v.groups.map(x=>[x.uid,x.channel,x.d,x.login,x.d1,x.d7,x.days,x.rewards,x.seconds,['未接取','接取','拾取','交货','领奖'][x.step]])));
 w('funnel',v.funnel.map((n,i)=>'<div class="step"><b>'+['接取','拾取','交货','领奖'][i]+' '+n+' 人</b><div class="bar"><i style="width:'+(100*n/(v.funnel[0]||1))+'%"></i></div><span>'+v.groups.filter(x=>x.step>i).map(x=>x.uid).join(' ')+'</span><small>'+(i?'上一步 '+rate(n,v.funnel[i-1]):'起点')+'</small></div>').join(''));
 txt('drop','拾取后未按时交货　'+(v.groups.filter(x=>x.step===2).map(x=>x.uid).join('、')||'无')+'　　全程 '+rate(v.funnel[3],v.funnel[0]));
 let rows=v.rows.filter(x=>(p.person==='全部'||p.person===x.uid)&&(p.action==='全部'||x.event===p.action));
 txt('logsSummary','明细 '+rows.length+' 行 / '+new Set(rows.map(x=>x.uid)).size+' 人。查某个动作不会改动上面的指标。');
 w('logs',table('行 编号 用户 日 秒 事件',rows.map(e=>[e.src,e.event_id,e.uid,e.day,e.second,e.event])));
 w('pay',card('有效订单',v.paid.length+' 单 / '+v.payers+' 人')+card('合成收入',v.income)+card('期间 ARPU',num(v.arpu))+card('期间 ARPPU',num(v.arppu)));
 w('orders',table('订单 账号 日 金额 最终状态',db.orders.filter(o=>o.day<=p.end&&v.groups.some(x=>x.uid===o.uid)).map(x=>Object.values(x))));
 w('sources',table('渠道 花费 展示 点击 新增 每新增成本',db.channels.filter(x=>p.channel==='全部'||x.channel===p.channel).map(c=>{let n=v.groups.filter(x=>x.channel===c.channel).length;return [...Object.values(c),n,p.end===8&&n?(c.spend/n).toFixed(2):null]})));
 w('ab',table('组 分到 完成 完成率 新手 退出 次日回访',['A','B'].map(k=>{let z=r[k];return [k,z.n,z.complete.k,(z.complete.p*100).toFixed(2)+'%',z.novice,z.quit.k,z.d1.k]})));
 txt('effect','B 减 A 为 '+pp(r.effect.d)+'。约 95% 区间 '+pp(r.effect.lo)+' 至 '+pp(r.effect.hi)+'。退出率差 '+pp(r.quitDiff)+'，平均耗时差 '+r.timeDiff.toFixed(2)+' 秒。');
 txt('verdict',r.status+'。目标估算共 '+r.sample.total+' 人，本轮 600 人。');
 last={p,kept:v.kept,rows,players:v.groups,d1:v.d1,d7:v.d7,funnel:v.funnel,income:v.income,ab:r};
 txt('status','主表 · '+p.channel+' ／ 第 0–'+p.end+' 天 ／ 任务 '+p.minutes+' 分钟');
 }
 let initial=settings();
 for(let k of inputs)q(k).onchange=draw;
 q('reset').onclick=()=>restore(initial);
 for(let k of ['A','B']){
 q('save'+k).onclick=()=>{slots[k]=last;q('load'+k).disabled=false;txt('compare',Object.entries(slots).map(([k,v])=>k+'　'+v.p.channel+' 截至第 '+v.p.end+' 天，'+v.p.minutes+' 分钟。留 '+v.kept+' 行，次留 '+rate(...v.d1)+'，漏斗 '+v.funnel.join(' → ')+'。独立实验 '+(v.p.assignment==='biased'?'偏向':'随机')+' / '+v.p.seed+'，差 '+pp(v.ab.effect.d)).join('\n'))};
 q('load'+k).onclick=()=>restore(slots[k].p)
 }
 function save(name,text,type){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1700)}
 q('out').onclick=()=>save('值班记录.json',JSON.stringify({current:last,slots},null,2),'application/json');
 q('csv').onclick=()=>save('值班明细.csv',csv([['渠道条件','起始日','截至日','窗口分钟','去重','账号筛选','行为筛选','行号','编号','账号','日','秒','事件'],...last.rows.map(x=>[last.p.channel,0,last.p.end,last.p.minutes,last.p.dedup,last.p.person,last.p.action,...Object.values(x)])]),'text/csv;charset=utf-8');
 q('cohort').onclick=()=>save('值班指标.csv',csv([['渠道','截至日','窗口分钟','保留行','D1人数','D1分母','D7人数','D7分母','接取','拾取','交货','领奖','收入','独立实验','种子','B减A百分点'],[last.p.channel,last.p.end,last.p.minutes,last.kept,...last.d1,...last.d7,...last.funnel,last.income,last.p.assignment,last.p.seed,+(last.ab.effect.d*100).toFixed(2)]]),'text/csv;charset=utf-8');
 draw()
}
function page(g){
 let opt=(a,v)=>a.map(k=>'<option'+(v===k?' selected':'')+'>'+k+'</option>').join('');
 return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>潮湾值班室 · ${names[g]}</title><style>
 *{box-sizing:border-box}body{background:#101419;color:#edf3fa;max-width:1030px;margin:auto;padding:clamp(10px,3vw,34px);font:16px/1.75 system-ui,sans-serif}h1{font-size:clamp(23px,4vw,34px);line-height:1.4}h2{font-size:20px;margin:.4em 0}header,b,a,summary{color:#ffbb71}summary{cursor:pointer;font-weight:bold}section,details{padding:14px;background:#19242e;border:1px solid #405568;border-radius:12px;margin:12px 0;overflow-wrap:anywhere}p{margin:.45em 0}nav,.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(133px,1fr));gap:7px}nav a,article{background:#132031;border-radius:8px;padding:9px 12px}article b{display:block}button,select{font:inherit;min-height:43px;color:#fff;background:#263a4d;border:1px solid #5a7992;border-radius:7px;padding:5px 10px;margin:4px 0;cursor:pointer}button:disabled{opacity:.45}button:hover{background:#ffad5a;color:#101419}label{display:inline-block;margin:4px 9px 4px 0}input{accent-color:#ff9233}table{border-collapse:collapse;white-space:nowrap;min-width:100%;font-variant-numeric:tabular-nums;text-align:right;font-size:15px}th,td{padding:6px 10px;border-bottom:1px solid #3c5062}th{position:sticky;top:0;background:#284052;color:#f9d8af}tr:nth-child(2n){background:#1e3040}.scroll{overflow:auto;max-height:320px;border-radius:8px;margin:9px 0}.step{display:grid;grid-template-columns:100px 1fr;align-items:center;margin:12px 0;padding:5px}.step span{letter-spacing:2px}.bar{height:13px;border-radius:8px;background:#101923}.bar i{display:block;background:#4bc7cc;height:100%;border-radius:8px}.note,#status,#compare{white-space:pre-line;color:#8ee8dd}section:focus-within{border-color:#d9954a}
 </style><body><main><header>GAME CAREER LAB　/　数据分析　${pad(g+1)}</header><h1>潮湾值班室 · ${names[g]}</h1><p>${how[g]}</p>
 ${data.slice(g*4,g*4+4).map(([title,,a,b,c,d,,,,,art],i)=>`<details ${i===0?'open':''}><summary>${pad(g*4+i+1)}　${title}</summary><p>${a}</p><p>${b}</p><p><b>示范</b>　${c}</p><p><b>复核</b>　${d}</p><p>请交${art}，练习表为 ${pad(g*4+i+1)}-练习.csv。</p></details>`).join('')}
 <nav><a href="#warm">三人热身</a><a href="#check">原始与清洗</a><a href="#main">八人主表</a><a href="#task">任务漏斗</a><a href="#revenue">收入与渠道</a><a href="#trial">分流实验</a><a href="#export">对照与导出</a></nav>
 <p>所有数据均为合成。时间统一按 UTC 计算，数据行号不含表头。较宽的表可左右滑动。</p>
 <details id="warm" ${g===0?'open':''}><summary>三人热身 · 与主表分开计算</summary><p>A 和 B 在第 0 天注册，C 在第 1 天注册。按日看登录，先数行再数人。</p><label>截至第 <select id="day"><option>0</option><option selected>1</option></select> 天</label><div id="warmRows"></div><p class="note" id="warmLabel"></p></details>
 <section id="check"><h2>01　原始记录与清洗</h2><p>先看全部数据。修改规则会改变工作表，原始文件保持不变。</p>
 <label><input id="dedup" type="checkbox" checked> 按事件编号去重</label><label><input id="clock" type="checkbox" checked> 隔离空时间</label><label><input id="unknown" type="checkbox" checked> 隔离未知账号</label>
 <p id="cleanCount"></p><div id="issues"></div><details><summary>查 43 行原始事件</summary><div id="raw"></div></details></section>
 <section id="main"><h2>02　八人主表</h2>
 <label>渠道 <select id="channel">${opt(['全部','港口','浅滩','灯塔'])}</select></label><label>截至第 <select id="end">${opt([0,1,2,3,4,5,6,7,8],8)}</select> 天</label><label>任务窗口 <select id="minutes">${opt([3,5,30,40,60],30)}</select> 分钟</label> <button id="reset">重置全部条件</button>
 <p id="status"></p><div class="grid" id="kpis"></div><div id="players"></div><p>注册后恰好第 1 或 7 天登录才算回访。1 表示已回来，0 表示到期未回，横线表示尚无结果。七天特征看注册日至第 6 天，首次领奖耗时按已观察到的接取与领奖计算。</p></section>
 <section id="task"><h2>03　交货的人都领奖了吗</h2><p>从首次接取计时，只找上一步之后、窗口内的事件，包含截止秒。</p><div id="funnel"></div><p class="note" id="drop"></p>
 <label>只查账号 <select id="person">${opt(['全部',...'ABCDEFGH'])}</select></label><label>只查动作 <select id="action">${opt(['全部','login','accept','collect','deliver','reward'])}</select></label><div id="logsSummary"></div><div id="logs"></div></section>
 <section id="revenue"><h2>04　收入与渠道</h2><div class="grid" id="pay"></div><p>原始订单只取 paid，按订单号去重。cancelled 是取消，refunded 是全额退款。ARPU 以期间登录过的人为分母。金额为课堂单位。</p><div id="orders"></div><div id="sources"></div><p>只有全期花费，截止早于第 8 天时不算每新增成本。零新增也留空。</p></section>
 <section id="trial"><h2>05　相同玩法，两种分配</h2><p>与八人主表相互独立。每次模拟 600 人，两边均用标准 A 的参数。偏向分配更常把熟手分入 B。先存一轮，再只改分配方式。</p>
 <label>分配 <select id="assignment"><option value="biased">偏向</option><option value="random">随机</option></select></label><label>种子 <select id="seed">${opt([193,194,195])}</select></label>
 <div id="ab"></div><p id="effect"></p><p class="note" id="verdict"></p><p>基线 45%，希望看出 7 个百分点的差异，按各半分配估算。退出率最多增加 3.5 个百分点，平均用时最多增加 2 秒。区间用两组 Wilson 区间组合估算。偏向轮只演示混杂，不支持因果结论。随包两张分配明细均用种子 193。</p></section>
 <section id="export"><h2>06　对照与导出</h2><p>这里的两次存档是两轮分析，每轮都含实验的 A、B 两组。重置不会清空存档，关闭网页会清空。</p>
 <button id="saveA">存一轮</button> <button id="saveB">存二轮</button> <button id="loadA" disabled>恢复一轮</button> <button id="loadB" disabled>恢复二轮</button><p id="compare"></p>
 <button id="cohort">当前指标 CSV</button> <button id="csv">当前明细 CSV</button> <button id="out">两轮记录 JSON</button>
 <p>热身表不进主表导出。要交两版明细，请分别恢复后导出。SQL 与 Python 从包内说明开始。<a href="#main">回到筛选</a></p></section>
 <a href="${refs[g][1]}">联网阅读 · ${refs[g][0]}</a></main><script>(${bayDesk.toString()})(document,${g},(${bayData.toString()})(),${bayCalc.toString()},${bayTrial.toString()},${csv.toString()});</script></body></html>`
}
const queries="-- 《潮湾值班室》使用 SQLite 3.25 及以上，时间均为 UTC。\n-- replay.py 将原始文件读入内存。raw_events 中的 src 为数据行序号，不计表头。\nCREATE VIEW valid_rows AS\nSELECT e.*, ROW_NUMBER() OVER (PARTITION BY event_id ORDER BY src) AS copy_no\nFROM raw_events e JOIN players p ON e.uid=p.uid\nWHERE second IS NOT NULL AND second BETWEEN 0 AND 86399;\nCREATE TABLE events AS SELECT src,event_id,uid,day,second,event,day*86400+second AS sec\nFROM valid_rows WHERE copy_no=1;\nCREATE UNIQUE INDEX one_event ON events(event_id);\nCREATE VIEW daily AS\n SELECT day, COUNT(*) AS logs, COUNT(DISTINCT uid) AS users\n FROM events WHERE event='login' GROUP BY day;\n-- 每日只保留最早一次登录。编号打平时按源文件行序。\nCREATE VIEW visits AS\n SELECT uid,day,ROW_NUMBER() OVER(PARTITION BY uid,day ORDER BY second,src) AS rn\n FROM events WHERE event='login';\nCREATE VIEW retention AS\n SELECT lag.n AS lag,COUNT(*) AS mature,COUNT(v.uid) AS back\n FROM players p CROSS JOIN (SELECT 1 AS n UNION ALL SELECT 7) lag\n LEFT JOIN visits v ON p.uid=v.uid AND v.day=p.reg_day+lag.n AND v.rn=1\n WHERE p.reg_day+lag.n<=8 GROUP BY lag.n;\n-- 每个账号首次接取后，依次找符合顺序和窗口的第一条事件。\nCREATE VIEW progress AS\n WITH a AS (SELECT uid,MIN(sec) t1 FROM events WHERE event='accept' GROUP BY uid),\n b AS (SELECT a.*,(SELECT MIN(sec) FROM events WHERE uid=a.uid AND event='collect' AND sec BETWEEN a.t1 AND a.t1+1800) t2 FROM a),\n c AS (SELECT b.*,(SELECT MIN(sec) FROM events WHERE uid=b.uid AND event='deliver' AND sec BETWEEN b.t2 AND b.t1+1800) t3 FROM b)\n SELECT c.*,(SELECT MIN(sec) FROM events WHERE uid=c.uid AND event='reward' AND sec BETWEEN c.t3 AND c.t1+1800) t4 FROM c;\nCREATE VIEW features AS SELECT p.uid,\n CASE WHEN p.reg_day+6<=8 THEN COUNT(DISTINCT CASE WHEN e.event='login' THEN e.day END) END AS active_days,\n CASE WHEN p.reg_day+6<=8 THEN SUM(CASE WHEN e.event='reward' THEN 1 ELSE 0 END) END AS rewards,\n MIN(CASE WHEN e.event='reward' THEN e.sec END)-MIN(CASE WHEN e.event='accept' THEN e.sec END) AS first_seconds\n FROM players p LEFT JOIN events e ON e.uid=p.uid AND e.day BETWEEN p.reg_day AND p.reg_day+6 GROUP BY p.uid;\n-- 此处订单是最终状态，重传行内容完全一致。\nCREATE VIEW paid AS SELECT DISTINCT order_id,uid,day,amount FROM orders WHERE state='paid';\nCREATE VIEW income AS SELECT uid,SUM(amount) AS value FROM paid GROUP BY uid;\nCREATE VIEW costs AS SELECT c.channel,c.spend,COUNT(p.uid) AS acquired,\n 1.0*c.spend/NULLIF(COUNT(p.uid),0) AS cost_per_registration\n FROM channels c LEFT JOIN players p ON p.channel=c.channel GROUP BY c.channel,c.spend;\n-- 单独检视这些结果\nSELECT * FROM daily ORDER BY day;\nSELECT * FROM retention ORDER BY lag;\nSELECT COUNT(t1),COUNT(t2),COUNT(t3),COUNT(t4) FROM progress;\nSELECT * FROM features;\nSELECT * FROM costs;\nSELECT COUNT(*),COUNT(DISTINCT uid),SUM(amount) FROM paid;\n-- 故意做错的连接，再对照先汇总的 income\nSELECT SUM(amount) AS repeated FROM events e JOIN paid p ON e.uid=p.uid WHERE e.event='login' AND e.uid='A';\nSELECT value FROM income WHERE uid='A';",python="\"\"\"把本文件、queries.sql 和 CSV 放在同一文件夹。只读课堂文件，使用内存数据库。\"\"\"\nimport csv, json, sqlite3, sys\nfrom pathlib import Path\n\nroot = Path(__file__).resolve().parent if \"__file__\" in globals() else Path.cwd()\ndef read_table(name):\n    with (root / (name + \".csv\")).open(encoding=\"utf-8-sig\", newline=\"\") as f:\n        return list(csv.DictReader(f))\nprint(\"Python\", sys.version.split()[0], \"SQLite\", sqlite3.sqlite_version)\ndb = sqlite3.connect(\":memory:\")\ndb.executescript(\"\"\"\nCREATE TABLE players(uid TEXT PRIMARY KEY,reg_day INTEGER,channel TEXT);\nCREATE TABLE raw_events(src INTEGER PRIMARY KEY,event_id TEXT,uid TEXT,day INTEGER,second INTEGER,event TEXT);\nCREATE TABLE orders(order_id TEXT,uid TEXT,day INTEGER,amount INTEGER,state TEXT);\nCREATE TABLE channels(channel TEXT PRIMARY KEY,spend INTEGER,impressions INTEGER,clicks INTEGER);\n\"\"\")\ndb.executemany(\"INSERT INTO players VALUES(:uid,:reg_day,:channel)\",read_table(\"players\"))\ndb.executemany(\"INSERT INTO orders VALUES(:order_id,:uid,:day,:amount,:state)\",read_table(\"orders\"))\ndb.executemany(\"INSERT INTO channels VALUES(:channel,:spend,:impressions,:clicks)\",read_table(\"channels\"))\nraw = read_table(\"events\")\nlines = (root / \"events.jsonl\").read_text(encoding=\"utf-8-sig\").splitlines()\nassert len(lines)==len(raw)==43\nfor item,line in zip(raw,lines):\n    for key in (\"src\",\"day\",\"second\"):\n        item[key]=int(item[key]) if item[key] else None\n    assert item==json.loads(line),item\ndb.executemany(\"INSERT INTO raw_events VALUES(:src,:event_id,:uid,:day,:second,:event)\",raw)\ndb.executescript((root / \"queries.sql\").read_text(encoding=\"utf-8-sig\"))\n# CHECKS\ndef query(sql):\n    return db.execute(sql).fetchall()\ndef check(label,sql,expected):\n    result=query(sql)\n    print(label,result)\n    assert result==expected,(label,result,expected)\ncheck(\"有效事件\",\"SELECT COUNT(*) FROM events\",[(40,)])\ncheck(\"第1天登录行与人数\",\"SELECT logs,users FROM daily WHERE day=1\",[(4,3)])\ncheck(\"次日与七日\",\"SELECT * FROM retention ORDER BY lag\",[(1,7,4),(7,4,3)])\ncheck(\"漏斗\",\"SELECT COUNT(t1),COUNT(t2),COUNT(t3),COUNT(t4) FROM progress\",[(7,6,4,3)])\ncheck(\"A的特征\",\"SELECT active_days,rewards,first_seconds FROM features WHERE uid='A'\",[(2,1,240)])\ncheck(\"订单\",\"SELECT COUNT(*),COUNT(DISTINCT uid),SUM(amount) FROM paid\",[(4,3,30)])\ncheck(\"错误连接\",\"SELECT SUM(amount) FROM events e JOIN paid p ON e.uid=p.uid WHERE e.event='login' AND e.uid='A'\",[(40,)])\ncheck(\"正确收入\",\"SELECT value FROM income WHERE uid='A'\",[(10,)])\ncheck(\"零分母\",\"SELECT cost_per_registration FROM costs WHERE channel='灯塔'\",[(None,)])\nprint(\"渠道\",query(\"SELECT * FROM costs\"))\nprint(\"时间点\",query(\"SELECT * FROM progress\"))\n# EXPERIMENT\nfrom collections import Counter\nfor scenario in (\"biased\",\"random\"):\n    ab = read_table(scenario)\n    assert len({r[\"id\"] for r in ab})==len(ab)==600\n    n=Counter(r[\"variant\"] for r in ab)\n    k=Counter(r[\"variant\"] for r in ab if r[\"complete\"]==\"1\")\n    print(scenario, n,k,\"B-A（百分点）\",round(100*(k[\"B\"]/n[\"B\"]-k[\"A\"]/n[\"A\"]),2))\n    assert (n[\"A\"],k[\"A\"],n[\"B\"],k[\"B\"])==((299,85,301,204) if scenario==\"biased\" else (308,148,292,141))\ndb.close()\n";
function notebook(){
 const parts=python.replace(/root = Path\(__file__\).*?\n/,'root = Path.cwd()\n').split(/# (?:CHECKS|EXPERIMENT)\n/);
 return JSON.stringify({nbformat:4,nbformat_minor:5,metadata:{kernelspec:{name:'python3',display_name:'Python 3',language:'python'}},cells:parts.flatMap((s,i)=>[{cell_type:'markdown',id:'note-'+i,metadata:{},source:['## '+['导入和校验两种原始格式，在当前目录执行','对照主表、留存、漏斗和收入','独立实验 · 分配方式换了，玩法相同'][i]]},{cell_type:'code',id:'cell-'+i,metadata:{},outputs:[],execution_count:null,source:[s]}])},null,2)
}
async function pack(g){
 let db=bayData(),o={'先读我.html':page(g),'说明.txt':'解压后用浏览器打开先读我.html。可选复现使用 Python 3.9 或以上，SQLite 3.25 或以上，标准库即可。进入解压目录运行 python replay.py，或用 Jupyter 打开 replay.ipynb 并从头执行。请保留原始文件。规则与阈值均为教学约定。UTC 自然日，日内时间按秒。热身、主表和分流实验分别计算。','events.jsonl':db.events.map(x=>JSON.stringify(x)).join('\n'),'queries.sql':queries,'replay.py':python,'replay.ipynb':notebook()};
 for(let k of ['biased','random'])db[k]=bayTrial(k).rows.map(x=>({id:x.id,variant:x.variant,day:x.day,device:x.device,skill:x.skill,complete:+x.complete,quit:+x.quit,time:x.time,d1:+x.d1}));
 for(let [k,rs]of Object.entries(db))o[k+'.csv']=csv([Object.keys(rs[0]),...rs.map(x=>Object.values(x).map(v=>v??''))]);
 for(let n=g*4+1;n<=g*4+4;n++)o[pad(n)+'-练习.csv']=sheet(n);
 return o
}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 da249'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
[data-v40-key^="2|游戏数据分析|"][data-v38-jump],[data-v40-key^="2|游戏数据分析|"][data-v38-jump] span{white-space:normal!important;min-width:0!important;max-width:100%!important;line-height:1.5;overflow-wrap:anywhere;height:auto!important}
.da249-kit,.da249-steps,.da249{scroll-margin-top:160px;overflow-wrap:anywhere}
.da249-kit summary,.da249-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.da249-kit summary:after,.da249-steps summary:after{content:' ＋'}
.da249-kit details[open]>summary:after,.da249-steps details[open]>summary:after{content:' －'}
.da249 a,.da249-kit a,.da249-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.da249-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.da249-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.da249-kit details{margin:7px 0}.da249-kit p{margin:6px 0}.da249-kit button{white-space:normal}
.da249-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.da249-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.da249-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
.da249-diff{white-space:normal;flex:1 1 100%;min-width:0}.da249-diff button{white-space:normal;margin:4px}.da249-diff:empty{display:none}#d192-diff,#a193-diff{white-space:pre-line;font-size:15px}
.da249-form .da249-inputs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(160px,100%),1fr));gap:9px}.da249-form label{display:grid;gap:5px;min-width:0}.da249-form input{min-width:0;width:100%;box-sizing:border-box;padding:9px}.da249-form output{display:block;color:#8be4db;font-size:1.13rem;margin-top:12px}
.d192-lab #d192-local-csv,.d192-lab #d192-local-sql{min-height:44px;white-space:normal}
@media(max-width:680px){[data-d192-key],#a193-start,#a193-lock,#a193-pause{min-width:44px;min-height:44px}}
.da249-kit button{max-width:100%}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">微派 · 数据分析实习样本 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>潮湾值班室 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，按本课步骤试一次，再填「'+pad(n)+'-练习.csv」。</p><details><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>表中示例供试算。记下截止日、用户范围和去重规则，换条件时另存一轮。</p></details>','study225 material225 da249-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-潮湾值班室-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 日活相同，谁回来了？':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>半小时读'+job+'，半小时看五条记录。一小时手算回访，一小时改截止日试算，一小时核对重复上报并讲给同学听。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 da249-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"实习岗位要求的透视表，能回答是哪两人来过吗？"],[31,"面向任务策划和主管，各留哪一句？"],[9,"没有数据库先核对登录明细。"],[25,"你希望负责查事件，还是给团队做看板？"],[3,"一次点击和一次交付的区别是什么？"],[15,"从接取到领奖，有哪些可见动作？"],[11,"哪段时间算七天？"],[21,"试着把两版的差别缩减到一个。"],[5,"谁写入账号，谁记录行为？"],[2,"先拿三个人查分母。"],[4,"故意让同一条事件再来一次。"],[12,"交给别人跑之前，保存哪几个数字？"],[3,"用触发点标记交货流程。"],[8,"同一条消息被重试，怎样认出来？"],[30,"同一字段换名时，报表要查哪里？"],[16,"交货少了人，找谁回查日志？"],[21,"先写出哪些结果会让你收回猜测。"],[14,"今天的新玩家明天在哪一组？"],[13,"先数人，再比较比率。"],[23,"差异有多大，估计又有多准？"],[31,"拿出一条能复算的发现。"],[28,"哪件事能让建议立即停止？"],[10,"让接手人知道哪几行被隔离。"],[32,"确认下一轮只改一处。"],[25,"立项和上线后会看同一份报表吗？"],[20,"两个渠道的新手比例相同吗？"],[3,"交货确认到底由谁上报？"],[4,"哪一行会让漏斗算错？"],[21,"怎样才知道新提示是否有效？"],[15,"找出哪两个账号没有按时交货。"],[27,"筛选后，显示在哪一张表上？"],[28,"把观察和建议分成两句。"]],teaching=["让三位同学分别举着 A、B、C 三张卡。第一天两人举手，换一天仍是两人。只抄总数，就永远看不出 B 离开了，C 第一次来。把手里的名单保留到下一课。","假设今天是 C 第一次来，你现在还没办法问他明天会不会回来。把这一格留空。和已经等足一天却没有回来的人并排看，空白才有了含义。","策划问有多少人交了货，开发给出了一张按钮点击表。只要有一次请求失败，两人的答案就可能不同。先把交货成功的判断写在事件旁边，再讨论字段。","三条异常的处理理由并不相同。看到空时间，你还知道是谁做了什么，却无法回答先后顺序。保留原始行号，能让负责上报的人准确地查到这一条。","在 A 旁边写一次港口，再把四次登录依次放在下面。现在假设要订正渠道名，如果每条登录都抄一遍渠道，就需要找到每一份副本。","把两列计数并排放。若某天登录行数突然翻倍，人数却稳定，值得先查客户端重试。只看一条折线，最容易把上报变化当成来了更多人。","先把玩家表放左边，给每位玩家留一个位置。右侧还没有回访记录时，B 的位置绝不能消失。试着在纸上删掉这一行，算算剩下的留存率有多离谱。","先问这次去重想保留什么事实。对登录次数而言，A 先后两次上线是两件事。对日活而言，A 只占一个位置。两道题可以用同一张表，却不能共用一次删行操作。","第一次打开 CSV，请先看一眼原始文本。表格软件能把一串账号当作数字，也能把空格当作内容。在脚本里明确列类型，遇到差异才知道从哪一步开始查。","别人问你为什么少了三行时，最有用的是一张能带他返回源文件的表。先写下行号、规则，再决定这条记录只影响时间分析，还是连统计人数也要排除。","把一周画成七个格子，从零开始编号。A 最晚那次登录落在编号七，已经属于下一周。请分别给七日活跃天数和第七日回访圈出范围。","同一份文件今天能跑，明天也能跑，数字却可能变了。先找截止日、时区、清洗开关，再怀疑公式。一次只换一个条件，你才能说清差异来自哪里。","不要从 57% 和 75% 直接画一条上升线。先把分母的名字写出来。后面加入的 E、F、G 还不能回答第七天的问题，他们却已经能回答次日的问题。","C 今天是老玩家，昨天却是新玩家。把报表日期向前挪一天，身份跟着变，注册日期却不变。这正是要保留两列的理由。","把 D 的日志按日内秒数排好，先看 150，再看 200。事件表里确实有一行交货，可是它来得太早。只有在前一步之后找到的交货，才能回答这条任务链的问题。","策划同学怀疑交货点难找。你可以先问他是否知道玩家何时到达。如果只记接取、拾取、交货和领奖，眼前的日志还分不清迷路、等待和离开游戏。","拿订单小票练习。一个人买两次，会有两张独立小票。把同一张小票复印一份，却不该多算一单。核对完编号再汇总金额。","假如只有付费的人被保留在表里，算出来的平均值会更高。拿三位付费者与八位活跃者各算一次，把每个数字适合回答的问题写在旁边。","灯塔这一行没有新增。若从玩家表开始查，连它花出去的五个单位也看不见了。请从花费表开始，让没有带来注册的渠道也在场。","把渠道名字遮住，先看两组玩家分别是哪天来的。如果一边来得晚，很多人还没等到次日。给两边同样的机会，比给两边同样的总人数更重要。","试玩 B 更容易命中，你首先会想到哪个改动？窗口宽了，速度慢了，还有一次练习。哪怕这套改动真的有效，也还说不清其中哪一个最重要。","把熟手往 B 组多放一些，再给两组完全相同的游戏。你会看到一个相当诱人的差值。现在回看是谁被分到了哪一边，试着解释为什么光数分组人数不够。","想象把实验再做一遍。样本量有限，即使两组实际上完全一样，下一轮也不太可能刚好相差零。请把零标在区间上，再决定要用多肯定的语气。","退出率警戒线是在运行前约定的。看到越界后，可以先查退出事件和人群构成。若只是把界线挪到结果上方，下一位读者就失去了判断依据。","如果你只有十秒钟，请试着在表里找到 F。若要翻三页才能确认他在哪一步离开，说明从汇总到明细之间还差一个入口。","先在纸上写四个登录时刻，在右边各配两笔金额。你会看到 A 只花了一次的 6 在四行里反复出现。先分开求和，再把两个结果按账号合在一起。","把筛过的图单独发给同事，他还能猜到你选的是哪一天吗？请先导出再打开一次。若标题里的范围与文件里的范围不同，先处理这个问题。","一位同学主张把交货时间放宽到一小时。先把两个窗口里出现过的领奖人逐一对照。你们刚刚改变的是一条统计条件，玩家实际上还没收到游戏更新。","试着把一份看上去完整的笔记本关掉，从头运行。有时最后几格曾经引用的变量只活在上次会话里。清空再跑，正好把这种遗漏找出来。","字段说明最好放一条容易误判的例子。比如看到空白，接手人习惯先填零。拿出刚注册的 H，告诉他这项回访还没有机会发生。","把长报告缩成三句话时，最容易被删去的往往是分母与观察期。请先划出这两处，再删掉与当下决定无关的图表。","模拟笔试换了一份题目。先用一张空纸写下这次从哪一天、哪几个人开始。把旧样本里的 A 带进新题，结果也许碰巧一样，推理却已经走偏了。"];
function recalc(el,n){
 let spec=({1:['新增次日留存','已到次日的新增账号',2,'其中次日回来的账号',1],2:['观察窗口','已到期人数',0,'回访人数',0],13:['主表次留','已到期账号',7,'回访人数',4],14:['当天新增占比','当天活跃',3,'当天新增',2],15:['拾取到交货','拾取人数',6,'按时交货人数',4],17:['期间付费率','期间活跃人数',8,'付费人数',3],18:['期间 ARPU','期间活跃人数',8,'期间收入',30,1],19:['每新增成本','新增人数',4,'花费',16,1],23:['A 组完成率','分配人数',308,'完成人数',148]})[n];
 let old=q('.v40-formulas',el);if(!spec){old?.remove();return}
 let [title,base,count,part,total,amount]=spec;
 let e=make('<b>核算 · '+title+'</b><p>'+part+' ÷ '+base+(amount?'':' × 100%')+'</p><div class="da249-inputs"><label>'+base+'<input type="number" min="0" step="1" value="'+count+'"></label><label>'+part+'<input type="number" min="0" step="'+(amount?'any':'1')+'" value="'+total+'"></label></div><output aria-live="polite"></output>','study225 da249-form');
 let inputs=all('input',e),run=()=>{let [a,b]=inputs.map(t=>t.valueAsNumber);q('output',e).textContent=!Number.isInteger(a)||!Number.isFinite(b)||a<0||b<0||!amount&&!Number.isInteger(b)?'人数请用非负整数，金额需有效。':a===0?'没有有效分母，先留空。':!amount&&b>a?'人数超出分母，请核对去重与范围。':amount?(b/a).toFixed(2)+' 单位 / 人':(100*b/a).toFixed(2)+'%'};
 e.addEventListener('input',run);run();if(old)old.replaceWith(e);else q('.gcl57-check',el)?.after(e)
}
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.da249=n;set('.v40-lesson-head h2',title);intro(el,n);recalc(el,n);
 let cards=q('#gcl-pane-3 .v40-source-cards',el);
 if(cards){
 for(let article of all('.v40-reading-card',cards))if(/Michael Dawson|潘翔|骨骼绑定|绑定基本概念/.test(article.textContent))article.remove();
 for(let [name,url,tip] of [moreRefs[n],refs[g]]){let item=document.createElement('article');item.className='v40-reading-card';item.innerHTML='<b>'+name+'</b><p>'+tip+'</p><a href="'+url+'" target="_blank" rel="noopener">阅读原文 ↗</a>';cards.prepend(item)}
 }
 if(goal){let jump=q('button',goal);goal.replaceChildren((n===1?'':'')+begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(legacy){let x=make('<details><summary>另存原版起步包</summary></details>');q('details',x).append(legacy);q('.da249-kit',el)?.append(x)}
 for(let x of all('.v202-worked-example p:last-child,.w222-lead p',el))x.textContent=model;set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(moreRefs[n]?'　<a target="_blank" rel="noopener" href="'+moreRefs[n][1]+'">'+moreRefs[n][0]+' ↗</a>':'')+(n===1||n===32?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 let speak=data[n-1][9].split('。').slice(1).join('。')||begin;
 set('.v53-case-heading h4','真实游戏案例 · '+title.split('（')[0]);set('.gcl57-opening',speak);
 let meaning=[data[n-1][8],data[n-1][9].split('。')[0]+'。'],ts=all('.gcl-term',el);
 if(ts.length){let term=title.split('（')[1].slice(0,-1);ts[0].innerHTML='<summary>'+meaning[0]+' <small>'+term+'</small></summary><p>'+meaning[1]+'</p>';for(let z of ts.slice(1))if(['Quest','Rigging','Git Tag','Scene','Gameplay','Timing and Rhythm','Route','Rendering Stage',term].includes(q('summary small',z)?.textContent.trim()))z.remove()}
 if(n===1)q('.da249-steps details',el)?.setAttribute('open','');
 let core=q('.gcl57-core',el);if(core&&!q('.gcl57-opening',el))core.before(make('<p>'+speak+'</p>','da249'));

 if(core){
 let t=document.createElement('p');t.textContent=teaching[n-1];t.className='da249-prose';core.after(t)}
 if(n<32){let next=q('.gcl57-next',el);if(next)next.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 if(!guide)return;for(let p of all(':scope>p',guide))if(p.textContent.includes('完成后交付'))p.textContent='这次请先做　'+fields+'的记录。';
 set('h3','动手做 · '+data[n-1][10],guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=['浏览器三人热身、主表与电子表格筛选。','浏览器明细和 SQLite 的聚合、连接与行号。','CSV、JSONL、清洗开关与 Python 校验。','玩家表、截止日选择和有序漏斗。','订单号去重、渠道清单、电子表格透视汇总。','分流模拟、随机种子、区间与退出率检查。','看板筛选、按账号查看明细，延伸用 Power BI。','Python 标准库、SQLite、Jupyter 和交付说明。'][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 let submit=all(':scope>p',guide).find(p=>p.textContent.includes('提交文件'));
 let artifact=data[n-1][10];
 set('.v40-lesson-head .gcl-output','先交　'+artifact);
 for(let p of all('p',el))if(p.textContent.startsWith('本课请完成「'))p.remove();
 for(let p of all('h4',guide))if(p.textContent.startsWith('完成后交付'))p.textContent=p.textContent.replace('完成后交付','制作阶段目标');
 if(submit){let old=submit.textContent.replace('提交文件：','');submit.textContent='先交　'+artifact+'，附本课练习表。';submit.after(make('<details><summary>延伸交付</summary><p>'+old+'。附版本和复验条件。课堂样本与真实项目请分开标注。</p></details>','da249-pad'))}
 for(let p of all(':scope>p',guide))if(p.textContent.startsWith('下一课怎么使用'))p.remove();
 set(':scope>ul>li','先核对「'+fields.split('、').join('、')+'」这几列。',guide);
 for(let h of all('summary',guide))if(h.textContent.trim()==='对照复核'){let p=h.nextElementSibling;if(p?.tagName==='P')p.textContent=check}
 for(let a of all('a[href*="~study~2~"]',el)){let i=data.findIndex((_,k)=>addr(k+1)===a.hash);if(i>=0&&!a.closest('.da249-steps')&&!a.closest('.v202-finish')&&a.textContent.length>5)a.textContent=data[i][0]}
 
 if(n===1)set(':scope>ul>li:last-child','分别给出昨天的名单和今天的名单。',guide);
 if(n===32)set(':scope>ul>li:last-child','保留步骤、结果和未测范围。',guide);
 if(n<32){let f=q('.v202-finish',guide);if(f)f.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 for(let b of all(':scope>button',guide))if(b.textContent.includes('CSV')||b.classList.contains('w222-save'))b.remove();
 set(':scope>.career-source','练习表第一行是字段，第二行是示例。空行从自己的观察开始。',guide);
 let b=make('<button class="secondary">下载本课练习表</button><button class="secondary">另存步骤与资料</button>','actions225');
 b.firstChild.onclick=()=>v40Download(new Blob([sheet(n)],{type:'text/csv;charset=utf-8'}),pad(n)+'-练习.csv');
 b.lastChild.onclick=()=>v40Download(new Blob([csv([['课题','起点','操作','示例','复核','先交'],[title,begin,op,model,check,artifact],refs[g].slice(0,2),['岗位实例',jd],moreRefs[n].slice(0,2),...all('.w222-compare a',guide).map(a=>[a.textContent,a.href])])],{type:'text/csv;charset=utf-8'}),pad(n)+'-步骤与资料.csv');guide.append(b)
}
v40MountLecture=function(root,t,s,m,l,lab=''){
 const el=main(root,t,s,m,l,lab);if(!el||t.name!==role)return el;const n=m*4+l+1;
 if(s===2&&data[n-1])mount(el,n);
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《潮湾值班室》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周查两天的登录</h3><span class="tag">游戏数据分析</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>两天都来了两人，谁回来了？</h4><p>找出当天新增与昨天回来的玩家。</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>用岗位样本找出 SQL 能回答的一个问题</small></li><li>'+link(1,data[0][0])+'<br><small>先填一张两日名单卡</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时读岗位，半小时看登录行。一小时手算回访，一小时改截止日，一小时查重并复述。':'从五行记录里找出两天都来过的人。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>隔天再看一次</h4><p>A 第 1 天来了两次，能让日活多算一人吗？</p><p>有独立修改记录后，再看'+link(31,'怎样向策划汇报')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 潮湾值班室 →';let p=q('p',sel.parentElement);if(p)p.textContent='用五条登录记录，查出两天里谁回来过。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#da249-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>从用研任务借一个问题</b><p>米哈游的公开回忆属于用户研究。可以拿新手体验练一次配合，先用任务日志找到受阻人群，再设计访谈去问原因。请单独标注日志观察与待访谈问题。</p>'+link(16,'两份异常记录')+'　'+link(31,'拆开事实与解释'):'<b>带一张空表进模拟题</b><p>《潮湾日报》另有注册与登录样本，先换掉练习中的名单。笔试分别写出新增、回访、当天活跃。模拟实作与就业实战再补清洗脚本、数据字典和可以撤回的试验建议。</p>'+link(7,'保留分母')+'　'+link(24,'护栏检查')+'　'+link(29,'重跑结果'));
 x.id='da249-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.da249||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.da249='1';a.href=addr(1);a.textContent='查两天的登录 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='两天日活都是两人。查一查谁是新来的，谁回来了。'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#da249-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>先从一次查重读数据分析岗位</b><p>'+job+'要求 SQL 和表格基础。先查两天名单，再换成脚本。<a href="'+jj+'" target="_blank" rel="noopener">莉莉丝校招样本 ↗</a>还涉及产品阶段、看板与协作。职位是否开放请以当期官网为准。</p><button type="button" data-campus>看校招</button> <button type="button">切到实习</button>　'+link(6,'写第一条查询')+'　'+link(25,'看板草图'));d.id='da249-jd';list.before(d);for(let b of all('button',d))b.onclick=()=>{let t=q('#v4-jd-tier');if(!t)return;let o=Array.from(t.options).find(x=>x.text===(b.hasAttribute('data-campus')?'校招':'实习'));if(o){t.value=o.value;t.dispatchEvent(new Event('change',{bubbles:true}));list.scrollIntoView({block:'start'})}}};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>游戏数据分析 · 潮湾值班室</summary><p>解压后打开「先读我.html」。先从三人热身圈出 A，再看八人主表。观察截至第 8 天，把任务窗口从 30 分钟调到 60 分钟。交货应多一人，领奖保持三人。存两轮后导出 JSON，或下载当前条件下的明细与指标。热身、任务数据和分流实验分开计算。复现可选在解压目录用 Python 执行 replay.py，也可在 Jupyter 从头运行 replay.ipynb。</p><p>埋点实验开启重复上报，再完成撤离，点「只查本地事件」比较去重前后。分流实验选同版偏向分配，先运行再存。改为随机后重新运行，看看两组新手占比。结果只代表合成数据。</p>'+link(1,'去第一周 →')+'</details>'));
 if(name==='experiments'){
 let g=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!g)return;
 if(id==='telemetry-funnel')g.innerHTML='<summary>第一步 · 一个人能不能完成两次？</summary><p>先勾选模拟重复上报，注册并开始。用方向键移动，到信标和出口按 E。路线可以在地图旁展开。撤离后点「只查本地事件」，切换去重再查，比较行数和人数。</p>';
 if(id==='ab-experiment')g.innerHTML='<summary>第一步 · 玩法一样，成绩为何不同？</summary><p>分别试玩 A 和 B。游标进入目标区按空格或锁定。再选相同版本的偏向分配预设，生成并运行，保存快照 1。只换成随机分配，运行并存快照 2。比较新手占比。</p>';
 }
};
v204LabManifest.d192Mount=['harbor-funnel-core-v249.js?v=249','harbor-funnel-ui-v249.js?v=249'];
v204LabManifest.a193Mount=[v204LabManifest.a193Mount[0],'harbor-trial-ui-v249.js?v=249'];return {pack,data,addr,page,bayDesk,bayCalc,bayData,bayTrial}})();