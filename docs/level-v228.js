/* Level design studio — shared route data for sketches, field kit and editor. */
const level228=(()=>{
const role='关卡策划',data=[["从码头出发，写一份能试玩的简报","","在航线图选「直通」，从 A 走到 C，先别按开关，试着去 D。","只把自己做过的动作填进表。再按开关，记下提示变化，写一句不透露路线的任务。","“请从码头离港”给了目标，没替玩家决定走哪条路。C 能看见桥，但按下开关后才能过桥。","行走和操作开关各有可观察结果。此版没有断板，跳跃留作第 4 课的独立试验。","节点、动作、前提、可见变化、下一步","C、接通、站在信标旁、桥灯常亮、去 D"],["同一段路，为什么要再走一次","","从自己的游戏录像里找一次返回熟悉地点的时刻。没有录像先用 G 观察台。","截取离开和返回两个时刻，画出中间走过的边。补一条原作证据时写清版本和时间码。","E 到 G 再回 E 原路折返。B 到 C 再经 F、E 回 B 才有不同的去路和回路。","指出能否换一条边回来。课堂地图与商业游戏的观察分开标注。","来源、起止、路线、返回方式、用途","课堂直通版、E 至 E、E G E、折返、观察"],["把三十秒拆成可以观察的节拍","","把 30 秒当作待验的设计目标。从离开码头到过桥，分成辨认方向、选路、操作三段。","在纸上分配时长，给每段指定一个可见的起止动作。用第一轮记录写下实际耗时。","暂定 5 秒认方向、15 秒到信标、10 秒开桥离开。玩家在 C 反复点出口时，单独记下等待提示的时间。","三段合计 30 秒。表里分开计划、实际和暂停，不能拿节点行进的理论时间代替真人计时。","节拍、开始、结束、预计秒、实测秒","操作、到达 C、抵达 D、10、待测"],["搭一条只测一种动作的短路","","先用 C 到 D 验证桥的通行条件。再单开尺度页，核对跳跃需要测哪些数据。","各走一次未接通和已接通的出口。进阶用两个等高平台试一次跨越，固定速度和起跳点。","桥的通过条件是开关状态。跳跃的限制来自落点和碰撞。把两项拆开才能解释失败。","桥关时有提示，开启后能走。原型没有实测的跳距必须留空。","测试件、初态、输入、预期、实测","信标桥、未接通、去 D、留在 C、待测"],["封住直路，看看回环还在不在","","先走 A B C，原路重开，再把 B 到 C 的直段设为封闭。保留 C 到 D 的开关。","依次走 B E F C，检查两条路中间是否共用一处必经点。把边的方向画在可编辑图上。","直路中间没有其他节点，绕路经过 E、F。两条线在 B 分开，到 C 重合。封路测试只能证明替代路存在，恢复直路后再走一整圈。","恢复后按 B C F E B 走回原点。只走 E G E 不计回环。","封闭边、出发、途经、汇合、能否绕行","B-C、B、E F、C、待测"],["把主路、绕路和死端落到网格","","打开平面图。每格 2 米，坐标从左上角的零开始，向右为列，向下为行。","按格数计算 A 到 D 的直路和绕路。把去 G 再返回的额外距离列在第三行。","直路 4+6+3 格，共 26 米。绕路 4+5+6+5+3 格，共 46 米。E 到 G 往返再加 12 米。","标注测的是格心折线长度。实走可能切角，录像里程另记。","路线、格数、米每格、总米、是否必走","E G E、6、2、12、否"],["从三个机位检查地标","","在 A、B 和 F 分别面朝 C，先用视线页改动中间的挡板，再去三维场景核实。","标出视点、塔顶和挡板。记录哪个位置首次看到目标、哪个位置看不到下一个入口。","看见高塔只能回答大方向。即使顶端露出，B 旁的入口仍有可能被墙遮住。","每条结论配站位、朝向和证据。侧视计算只能检验一条视线。","机位、目标、遮挡物、判断、证据","B、塔顶、中间挡板、待测、同机位截图"],["先分清不想走、找不到和走不过","","封闭 B 到 C，试着从 B 直达 C。再沿 E 去一次 G，取回两条日志。","记录输入、提示和位置是否变化。为一次停顿写出两种解释，再选一个能区分它们的追问。","去 G 看完返回很可能是探索。反复选被封的路，且每次都出现同一提示，说明路线受限。","先写观察，再列可能原因。改提示和改碰撞分别验证。","站位、输入、结果、可能原因、下次验证","B、点 C、位置未变、直路被封、切回直通"],["用角色做尺子量门洞","","尺度页采用宽 0.60 米、高 1.70 米的教学角色。实验场的碰撞半径另为 0.28 米。","量门框两侧内缘间的净距，试 0.60、0.70 和 0.90 米。将角色居中后的单边余量写进表。","0.70 米的门给 0.60 米的角色每侧只留 0.05 米。正中能放下，不保证斜着走也顺畅。","在表头写明原型、单位和碰撞宽度。3D 网格不能代测厘米级净空。","角色宽米、门净宽米、每侧余量米、实走","0.60、0.70、0.05、待测"],["量出能跨过和走得稳的差别","","在尺度页先算等高跨越的理想距离。保留一段助跑，分别试水平起跳和晚半步起跳。","先定好成功标准，再用同一组参数各做五次。按真实落地结果记成功数，单列擦边滑落。","水平速率 4 米每秒、竖直初速 5 米每秒、重力 10 米每二次方秒时，理想滞空 1 秒，水平位移 4 米。","写明等高和匀速假设。斜面、胶囊体、输入延迟都要另测。","水平速率、竖直初速、重力、间隙米、成功数","4、5、10、2、待测"],["把七个节点搭成白盒","","打开附带的白盒坐标表，先搭 A B C D，再补上 E F 和 G。所有通道在同一高度。","在工作副本中封住 B 到 C 的中段。检查 F 能否回到 C，再接通信标到 D。","删掉一条边就能发现错误。若 F 看似贴着 C 却没有贯通，绕路会把人送进死胡同。","保留直通和封闭两份地图。复核 C 的开关、D 前的桥以及 G 的折返点。","节点、列、行、用途、连接","C、12、9、开桥、B F D"],["把实走路径与设计图叠在一起","","先沿主路走一轮，再从 B 经 E、F 去 C，第三轮顺访 G。每轮从相同出生点开始。","保存输入、路径和录像时间码。标一处转角，对照格心长度，注明提前切角或多走的距离。","直达和绕行的格心长度相差 20 米。实际差值若更小，先看转角有没有跨格，再讨论移动速度。","交三条走法。记录测量工具，别把纸面模型的步数写成三维实测。","路线、预计米、实测米、时长秒、差异原因","主路、26、待测、待测、待查"],["在岔口摆两种不同的体块","","把 B 定为固定观察点，先画 C 侧高轮廓和 E 侧低入口。","只把 E 侧墙体抬高一次，比较入口是否还能看见。保持镜头方向、曝光和视场角不变。","远处的塔负责方向，低入口负责让人想靠近。入口完全消失会改变选路，不能只评哪张更漂亮。","保留同机位两图，圈出变化区域。写明哪条路线的辨认可能受影响。","机位、修改量、不变项、入口变化","B、抬高侧墙、镜头与曝光、待测"],["让地标在转角后重新出现","","沿 B E F C 绕行。把看见、看丢、重新看见信标的时刻各记一行。","先只用塔，再在看丢的位置放一块带缺口的标牌。检查 G 是否会被错当成出口。","在 E 看到 G 的标牌，不代表已经知道怎样到 C。到 F 再露出塔顶，才有机会确认方向。","记录第一个误读点。若始终看得见，就写明没有遮挡，不能补造消失记录。","节点、上一线索、当前能见、下一选择","F、侧标、塔顶待核、去 C"],["用灰度检查信标和背景","","在视线页把信标与背景设成相近灰阶，再拉开亮度差，固定几何。","保留两张黑白对照。让入口同时依靠明度和形状，检查另一条支路是否仍能辨认。","背景 80、目标 90 时灰阶差为 10。目标改成 180 后差为 100。这是课堂色阶比较，不能替代引擎曝光测试。","灰度下仍有形状提示。记录显示设备和曝光条件。","机位、背景灰阶、目标灰阶、差值、轮廓","B、80、90、10、待查"],["第一次到 B 时，先听玩家怎么说","","把任务缩成“请从码头离港”。不说塔在哪里，也不点出 E 是绕行入口。","让自愿参加的同伴操作，先记录第一次选择，再问当时在找什么。独自学习可先标注合成样本。","停了 6 秒只说明停顿。玩家若说“我在等灯变色”，再去核对信标有没有传达错误状态。","把动作、原话和判断分栏。合成示例不能计入真人测试人数。","数据来源、位置、动作、原话、解释","教学合成、B、停 6 秒、我在等灯、待核对"],["划出观察、挑战和恢复三段","","用路线页的训练模式。A 到 B 先看启动提示，B 到 C 消耗能量，进入 C 后恢复。","给每段写出进入、离开和失败条件。改走 E F，检查能否避开直路的资源代价。","直路消耗 2 格，绕路每段消耗 1 格，C 补 2 格。短路省时间，长路省峰值消耗。","注明挑战从哪一步开始。返回 A 不应再扣挑战费用。","分区、起点、终点、消耗、恢复","直路、B、C、2、2"],["训练机器人进过一次，还会再出现吗","","训练模式从 A 走到 B，观察提示。回 A 再进 B，最后重开一轮。","分别写首次进入、再次经过、重开三行。把首次提示和持续的通行代价拆开检查。","本轮第一次进入 B 才显示机器人启动。回到 B 不再生成，重新开局后恢复初始状态。","同轮启动次数为一。多次通过仍按该段规则结算。","轮次、进入次数、启动数、事件","一、2、1、返回不再生成"],["放一处补给，让它值得绕路","","训练模式先带 1 格能量到 B，尝试直走。再去 E 的 G 支路取一次补给。","按每步记余额。离开 G 再回来，检查能否反复取。最后比较不取补给的常规路线。","直路要 2 格。起手 1 格能走到 E，去 G 可补 2 格，回来后再过 F。初始满额的玩家不必去 G。","同轮只能领一次。常规初态存在不绕 G 也能离开的路径。","边、期初、消耗、补给、期末","B E、1、1、0、0"],["用同一关区分资源不足和操作失误","","训练模式先按 3 格能量跑一次，再只改成 1 格，保持路线和按键顺序一致。","先记录 B 到 C 的结果。第三轮保持低能量，改走补给路，把它另记为恢复测试。","第二轮在 B 被拦，是资源条件不足。第三轮同时换了路线，不能拿来证明能量变化没有影响。","两轮对照只改能量。恢复路线写清每次补给和剩余。","初始能量、走法、首次受阻、原因、是否恢复","1、A B C、B、少一格、待试"],["先让玩家看懂哪扇门被锁住","","切换到钥匙模式。B 处的门控制 B 到 C 的捷径。D 前的桥始终由 C 控制。","先不拿钥匙，沿 E F 到 C。重开后在 E 拾取钥匙，返回 B 开门。比较两种走法。","教学目标是学会开近路。玩家走绕路也能离港，因此要分别统计开门和到达出口。","能在不开 B 门时完成离港。只有走过开门流程才能标记教学完成。","目标、必要条件、可选条件、判据","离港、接通 C、开 B 门、到 D"],["一把钥匙只开一扇门","","在 E 拿钥匙。先留在 E 试开门，再走到 B。第二轮换一把编号错误的钥匙。","把距离、钥匙号和门状态列成判断表。成功后再按一次，核对钥匙和开门次数。","只有在 B 持有 K01 才能解锁。成功消耗钥匙并保留开门状态。K02 不生效，仍可走绕路。","远处、缺少、错误编号、已开启都有不同反馈。错钥匙可重新领取。","位置、持有、门状态、操作、期望","B、K02、关闭、开门、保持关闭"],["把重来和继续拆成两条状态路径","","用钥匙模式依次在未领取、已持有、开门后保存当前状态。每次只保留最近一次存档。","离开存档位置后读回。比较位置、钥匙、门、桥和演出状态，再选择从头开始。","在 B 开门后保存，读回时门已开，钥匙已消耗。重开后门恢复关闭，钥匙可再次领取。","读档不能复制物品。重开清除本轮存档。记录读档与重开的不同结果。","操作、位置、钥匙、门、桥","开门后读档、B、无、开、关"],["先写预期，再走六条分支","","准备缺钥匙、错钥匙、正常开门、重入、读档及绕行六张用例卡。","沿每张卡的起点走一遍。不要提前替失败的路径改初态。失败后写下最短复现步骤。","绕行成功并不能证明门脚本正常。反过来，门能打开也不能证明 E F C 没被挡住。","六张卡都要有预期和实际。单独核对开门事件与离港事件的次数。","编号、前提、输入、预期、实际","T02、持 K02、在 B 开门、拒绝、待测"],["走近只是提示，按下才提交","","钥匙模式里从 E 带 K01 回到 B，先不要按开门。读一遍当前提示和门状态。","依次试进入、离开、返回、操作、重复操作。进阶在引擎里把范围检测与输入事件分开接线。","返回 B 只改变可用动作。按下开门后才写入状态，第二次操作只读结果。","在 E 操作不会远程开门。离开 B 后不残留可提交提示。","事件、对象、提示、状态写入","进入 B、近路门、可解锁、无"],["开门动画被跳过，门还开着吗","","从钥匙模式取得 K01 并回到 B。点击开门后停在演出阶段，查看状态栏。","分别选「结束演出」和「跳过」。把开门写入、输入恢复、下一次移动按顺序排好。","门在演出开始前已经打开。跳过省掉等待，不能反复发钥匙，也不能把门关回去。","两种结束方式都能从 B 走向 C，事件记录只出现一次成功提交。","顺序、发起方、事件、接收方、结果","1、交互、开门提交、关卡状态、门已开"],["静音以后还能看懂开门结果吗","","勾选提示音后在 C 接通信标，观察桥的形状和文字，再关闭声音重做一轮。","记录缺条件、成功和重复操作三种反馈。把声音、文字和形状分列，不依赖单一颜色。","桥未开时显示断线，接通后变成实线。重复按不再次播放成功提示。","静音仍能判断能否到达 D。若设备没有播放声音，按未验证记录。","状态、屏幕文字、图形、声音、是否明白","桥接通、桥已通、实线、短音、待测"],["在演出中途恢复关卡","","进入开门演出时选择保存，再读回这份快照。把恢复后能否控制列为第一项。","先试从演出中恢复，再试打开门后重开。分别核对钥匙、桥、门和控制权。","本练习把已提交的门状态存下，恢复时清理临时演出。读回后可直接行动，不能再拿第二把钥匙。","读档后可移动、门仍开、未取得额外物品。浏览器关闭会清除练习快照。","中断点、持久状态、临时状态、恢复动作","演出中、门开、禁止移动、清除演出"],["只问一次试玩能回答的问题","","将目标限定为第一次到 B 时，玩家是否能找到通往 C 的方向。先写任务，再写观察点。","预先定义首次选路、停顿超过 5 秒和主动探索。决定什么观察结果会推翻判断。","如果任务只是离港，主动走 E F 也算成功。第一次是否选直路是另一项指标。","记录定义在试玩前完成。样本只有自己时只检验流程。","问题、观察起点、结束、反例、样本","判断方向、首次到 B、首次离开 B、依赖提示、待约"],["用时间码还原一次折返","","读合成观察表。先按记录号和时间排列，再找出同一个人第二次到 B 的时刻。","把每次到达和离开的时间相减，分别标记停留与行走。再用自己的路线导出一份记录。","示例中第一次在 B 从 3 秒停到 9 秒，第二次从 17 秒到 19 秒。总停留 8 秒，不能把中间的行走也算进去。","停留合计能回查到两行记录。自测与合成记录分文件保存。","记录、节点、到达秒、离开秒、停留秒","演练甲、B、3、9、6"],["热区只说明人在哪里停过","","观察页按节点汇总合成记录。先看 B 的次数，再看累计停留，最后读观察备注。","比较同一个人的 B 与 G。为高停留写两个解释，再提出一个能排除其中一个解释的观察办法。","B 来过两次合计 8 秒，G 只去一次却停 9 秒。按访问次数和按时间着色，最显眼的位置不同。","图例必须写清计量单位。没有原话证据时不要把高值直接叫迷路。","节点、次数、停留秒、可查线索","G、1、9、是否主动看景"],["只改一条提示，做第二轮观察","","打开钥匙模式。先保留简短提示，重开后只打开详细提示，仍从 A 出发。","分别记录 B 第一次受阻的文字、下一步选择和到达 C 的过程。两轮保持地图和钥匙位置相同。","详细版指出钥匙所在的 E。重复试玩者已经知道位置，第二轮更快也可能是熟悉效应。","并列展示两个版本。没有独立样本时，把“能理解提示”写成待验证解释。","版本、固定条件、改动、观察、限制","详细、相同地图、指出 E、待测、熟悉效应"],["把通行要求交给场景美术","","在图上圈出 B 门、C 灯和 F 转角。为每件资产分配编号，并注明玩家最先看到它的方向。","按用途、尺寸、碰撞、不可遮挡区填写交接单。附一张从 B 看 C 的视线图。","B 门可以换边框造型，但内缘不能压缩已验过的净宽。灯塔高度调整后需要从原机位重新核对。","每一项有接收岗位、固定条件和复查办法。标注未定尺寸，别把估值当作实测。","资产号、用途、约束、接收方、复核","B01、近路入口、保留净宽、场景美术、角色复走"],["先照亮去向，再调整氛围","","先锁定曝光。分别为 A 的方向判断、B 的分岔和 C 的操作反馈留一张机位卡。","只调整信标局部亮度。比较相同机位的亮度与轮廓，再从 F 检查背面是否也能认出。","入口能看见亮点，不等于知道那是开关。近处还要看清可交互的形状或标记。","区分布光初稿与渲染通道。离线灰阶仅为构图练习，引擎实测需保留曝光参数。","机位、曝光、目标、改动、结果","F、固定、信标背面、增加边缘亮度、待测"],["换一扇门框，重走两条路","","保留原白盒，复制一个版本只换 B 门框。先在尺度页演算两侧各向内伸出 0.10 米的影响。","核对原点、包围盒、碰撞和材质。走一次直路和另一次绕路，用原机位比较提示变化。","原净宽 0.90 米，两侧各伸出 0.10 米后只剩 0.70 米。外框宽度没变也可能更难通过。","签收表附旧版、替换版、复测人和未过项。没有导入资产就标为纸面预验。","资产、原净宽米、单侧侵入米、新净宽米","B01、0.90、0.10、0.70"],["分开验收碰撞、导航和帧耗","","固定设备、分辨率与路径。将玩家手动走过、导航代理走过、帧时间采样拆成三项。","在 B 门前、F 转角、C 信标旁各选一个复测点。进阶用引擎导航调试视图和性能分析器保存证据。","玩家能走过而代理停住，先核对代理半径和导航覆盖。单张画面不能证明整段运行流畅。","每个项目都写工具、版本和原始记录。没有引擎数据时保持未测。","位置、项目、设备或工具、结果、证据","B、导航代理、导航调试视图、待测、待附"],["选一个能演示的关卡问题","","从招聘职责中选空间动线、节奏或美术协作中的一项。只展示与这个问题有关的材料。","用一句话说明你想知道什么，再串起最初的图、失败的走法、改动和复测。","“封住 B 到 C 后还能离港吗”能用两条实际路线回答。只放终点截图看不出中间发生了什么。","明确个人负责范围和未完成项。引用课堂样例时要注明来源。","职责、问题、版本、证据、局限","动线、直路关闭后能否离港、封闭版、路线日志、未做真人测试"],["先修会让玩家无法继续的问题","","复制一个地图，把 B 到 C 关掉，再临时切断 F 到 C。先记录无法离开的初态。","恢复 F 到 C，保持 B 到 C 关闭。再单独测试开关、错误钥匙、演出跳过及重开。","直路和绕路同时断开会阻止通关。修好一条边后要重跑旧用例，不能只看新路。","修复前有复现步骤，修复后仍保留同一测试条件。把装饰调整排在通关问题之后。","编号、复现、影响、改动、复测","L01、封直路并断 F-C、无法离港、复通 F-C、待核"],["用连续录像证明两条路线","","先给直通版录一遍 A B C D。另开封闭版，从 A 经 B E F 到 C 再出 D。","开头展示版本和初始状态。标第一次到 B、接通信标、到达 D 的时间码。另录钥匙与恢复短片。","第二段必须能看见 B 的直路已封，否则观众分不清绕行是主动选择还是必须改道。","连续片段可复查。画面中保留提示与输入反馈，静音也能看懂。","片段、起始版本、检查点、时间码、文件","绕行、封闭、B 受阻、待填、待录"],["用一页说明一次关卡改动","","把简报、图、路径、反馈、改动和复测排到本地案例页。最后读一遍《潮闸救援》的条件。","把雾港的一次开桥换成三个独立闸门。按 4 米每秒和 2 米跨越能力重新量路，标出不能照搬的规则。","原白盒只有一个桥开关。做三道闸门要分别保存状态，改完后需再查各段能否返回。","给出一段可复现操作和一个证据位置。四分钟模拟题和十分钟以内实战分开验收。","任务、条件、保留、重做","潮闸救援、三个闸门、路线复测、门状态与尺度"]];
const names=['从简报到试走','拓扑与绕行','尺度与白盒','视线与导视','遭遇和补给','钥匙与存档','交互与恢复','观察和复测','美术与验收','演示与交接'];
const urls=['layout','layout/flow','blockout/metrics','blockout/wayfinding','combat/encounter','scripting','scripting','blockout/playtesting','blockout','blockout/playtesting'];
const book=g=>'https://book.leveldesignbook.com/process/'+urls[g],jd='https://www.nowcoder.com/jobs/detail/466890';
const nodes={A:[2,9,'码头'],B:[6,9,'岔口'],C:[12,9,'信标'],D:[15,9,'出口'],E:[6,4,'库房'],F:[12,4,'转角'],G:[3,4,'观察台']},edges=['AB','BC','CD','BE','EF','FC','EG'];
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n');
const cases=[['编号','位置','到达秒','离开秒','备注'],['演练甲','A',0,1,'开始'],['演练甲','B',3,9,'读提示'],['演练甲','E',12,14,'查看物品'],['演练甲','B',17,19,'再次查看'],['演练甲','E',22,23,'转向'],['演练甲','G',25,34,'查看水面'],['演练甲','E',36,37,'继续走'],['演练甲','F',40,41,'转弯'],['演练甲','C',44,46,'操作开关'],['演练甲','D',48,48,'到达']];
const tests=[['编号','前置','输入','预期','实测'],['T01','B 无钥匙','开门','留在 B',''],['T02','B 持 K02','开门','拒绝，物品保留',''],['T03','B 持 K01','开门并结束演出','门开，钥匙消耗',''],['T04','门已开','离开再返回 B 开门','不重复提交',''],['T05','演出中存档','读档','门开且可移动',''],['T06','直段封闭','走 B E F C，接通后去 D','到达出口','']];
function map(kind='open'){
 let m=Array.from({length:14},()=>Array.from({length:18},()=>({t:'wall',h:0})));
 for(let [a,b] of edges){let [x,z]=nodes[a],[u,v]=nodes[b];for(let j=Math.min(z,v);j<=Math.max(z,v);j++)for(let i=Math.min(x,u);i<=Math.max(x,u);i++)m[j][i].t='ground'}
 for(let [k,t] of Object.entries({A:'spawn',C:'switch',D:'goal',F:'check',G:'landmark'})){let [x,z]=nodes[k];m[z][x].t=t}
 m[9][14].t='bridge';if(kind==='locked'){m[4][6].t='key';m[9][8].t='gate'}if(kind==='closed')m[9][8].t='wall';return m
}
function drawing(nodes,edges,state={}){
 const xy=k=>[nodes[k][0]*40,nodes[k][1]*40-70];
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 370" role="img" aria-label="雾港节点图，A 经 B 到 C 连接 D，B 还能经 E 和 F 到 C，G 是死端。"><rect width="700" height="370" fill="#101925" rx="16"/>';
 for(let x=0;x<700;x+=40)s+='<path stroke="#243342" d="M'+x+' 0v370"/>';for(let y=10;y<370;y+=40)s+='<path stroke="#243342" d="M0 '+y+'h700"/>';
 for(let id of edges){let [a,b]=id,[x,y]=xy(a),[u,v]=xy(b),block=(id==='BC'&&state.block)||(id==='FC'&&state.cut)||(id==='CD'&&!state.bridge),color=block?'#ed9664':state.used?.includes(id)?'#82e7c8':'#778ca7';
 s+='<path stroke="'+color+'" stroke-width="10" fill="none" '+(block?'stroke-dasharray="9 10"':'')+' d="M'+x+' '+y+' L'+u+' '+v+'"/>'}
 for(let k in nodes){let [x,y]=xy(k),on=state.pos===k;s+='<circle cx="'+x+'" cy="'+y+'" r="'+(on?26:21)+'" stroke="'+(on?'#ffe2bc':'#bacfe1')+'" stroke-width="3" fill="'+(on?'#ffac60':'#203346')+'"/><g text-anchor="middle" fill="#fdfefe" font-family="system-ui" font-size="23"><text x="'+x+'" y="'+(y+8)+'" fill="'+(on?'#151c23':'white')+'">'+k+'</text><text x="'+x+'" y="'+(y>200?y+55:y-36)+'">'+nodes[k][2]+'</text></g>'}
 return s+'<g text-anchor="middle" fill="#ffc88c" font-family="system-ui" font-size="20"><text x="360" y="260">'+(state.block?'直路关闭':'直路可走')+'</text><text x="553" y="235">'+(state.bridge?'桥已通':'桥未通')+'</text><text x="605" y="80">1 格 = 2 米</text></g></svg>'
}
function drawio(){
 let content='<mxfile><diagram name="雾港"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/>';
 for(let [k,[x,z,n]]of Object.entries(nodes))content+='<mxCell id="'+k+'" value="'+k+' '+n+'" vertex="1" parent="1" style="rounded=1;whiteSpace=wrap"><mxGeometry x="'+(x*54-45)+'" y="'+(z*54-100)+'" width="90" height="46" as="geometry"/></mxCell>';
 for(let id of edges)content+='<mxCell id="'+id+'" value="'+(id==='CD'?'接通后通行':id==='BC'?'直段':'')+'" edge="1" source="'+id[0]+'" target="'+id[1]+'" style="endArrow=none" parent="1"><mxGeometry relative="1" as="geometry"/></mxCell>';
 return content+'</root></mxGraphModel></diagram></mxfile>'
}
function run(g,nodes,edges,cases,drawing){
 const $=id=>document.getElementById(id),click=(id,fn)=>$(id).onclick=fn;
 const field=id=>$(id).checked;
 let s,save,events=[],start,round=0,sound;
 const pair=(a,b)=>edges.find(x=>x===a+b||x===b+a);
 function reset(){
  const mode=$('mode').value;
  s={mode,pos:'A',metres:0,used:[],key:'',open:false,bridge:false,energy:+$('energy').value,supply:false,seen:false,scene:false,won:false};
  save=null;start=performance.now();round++;log('新一轮 · '+$('mode').selectedOptions[0].text)
 }
 function log(action,beep=false){
 let t=Math.round((performance.now()-start)/10)/100;
 events.push([round,t,s.mode,s.pos,s.metres,s.key||'无',+s.open,+s.bridge,s.energy,+s.won,action]);
 $('feed').textContent=action;
 $('journal').textContent=events.slice(-10).reverse().map(x=>'第'+x[0]+'轮 '+x[1]+'s · '+x[3]+' · '+x[10]).join('\n');
 if(beep&&field('sound'))try{sound=sound||new AudioContext();sound.resume();let o=sound.createOscillator(),a=sound.createGain();a.gain.value=.055;o.connect(a).connect(sound.destination);o.frequency.value=610;o.start();o.stop(sound.currentTime+.13)}catch{}
 render()
 }
 function render(){
 let lock=s.mode==='closed'||s.mode==='locked'&&!s.open;
 $('map').innerHTML=drawing(nodes,edges,{...s,block:lock,cut:field('cut')});
 $('where').textContent='第 '+round+' 轮 · '+s.pos+' '+nodes[s.pos][2]+' · '+s.metres+' 米 · '+(s.won?'已离港':s.scene?'演出中':s.pos==='C'&&!s.bridge?'请接通桥':s.pos==='B'&&lock?'查看直路状态':'选相邻地点');
 $('status').textContent='直路'+(lock?'关闭':'可走')+'　桥'+(s.bridge?'已通':'未通')+(s.mode==='locked'?'　持有 '+(s.key||'无')+'　开门教学'+(s.open?'完成':'未完成'):'')+(s.mode==='training'?'　能量 '+s.energy+'/3　补给'+(s.supply?'已领':'未领'):'');
 let move=$('moves');move.replaceChildren();
 for(let k in nodes)if(pair(s.pos,k)){let b=document.createElement('button');b.id='to'+k;b.textContent='去 '+k+' '+nodes[k][2];b.disabled=s.scene||s.won;b.onclick=()=>walk(k);move.append(b)}
 $('locked').hidden=s.mode!=='locked';$('training').hidden=s.mode!=='training';$('scene').hidden=!s.scene;$('load').disabled=!save;$('lamp').disabled=s.scene||s.won;
 for(let id of ['get','bad','unlock','take'])$(id).disabled=s.won||s.scene;
 $('save').disabled=s.won;
 }
 function walk(k){
 const from=s.pos,id=pair(from,k);if(!id||s.scene||s.won)return;
 if(id==='BC'&&s.mode==='closed')return log('直段封闭。可以试试 E 与 F 之间的路。');
 if(id==='BC'&&s.mode==='locked'&&!s.open)return log(field('detail')?'直门锁住了。去 E 拿 K01，再回 B 开门，或沿 F 绕行。':'直门锁住了。');
 if(id==='FC'&&field('cut'))return log('F 到 C 的通道中断。');
 if(id==='CD'&&!s.bridge)return log('桥未通，请在 C 接通信标。');
 let suffix='';
 if(s.mode==='training'){
  const cost=from==='B'&&k==='C'?2:from==='B'&&k==='E'||from==='E'&&k==='F'?1:0;
  if(s.energy<cost)return log('能量还差 '+(cost-s.energy)+' 格。去 G 补给或回 A 充能。');
  s.energy-=cost;
  if(k==='A'){s.energy=Math.max(s.energy,2,+$('energy').value);suffix=' · 回港充能至至少 2 格'}
  if(k==='C')s.energy=Math.min(3,s.energy+2);
  if(k==='B'&&!s.seen){s.seen=true;suffix=' · 训练机器人首次启动'}
 }
 s.metres+=(Math.abs(nodes[k][0]-nodes[from][0])+Math.abs(nodes[k][1]-nodes[from][1]))*2;
 s.used.push(id);s.pos=k;s.won=k==='D';log('从 '+from+' 到 '+k+suffix+(s.won?' · 离港成功':''))
 }
 function get(key){if(s.pos!=='E')return log('请先到 E 库房。');if(s.open)return log('捷径已开，不再发放钥匙。');s.key=key;log('已领取 '+key+'，返回 B 可试开门。')}
 click('get',()=>get('K01'));click('bad',()=>get('K02'));
 click('unlock',()=>{if(s.pos!=='B')return log('离门太远，回 B 操作。');if(s.open)return log('门已开，不重复提交。');if(s.key!=='K01')return log(s.key?'钥匙不匹配。可在 E 换领。':field('detail')?'缺少 K01，请去 E 库房。':'缺少钥匙。');s.open=true;s.key='';s.scene=true;log('开门成功，演出中。请选择结束或跳过。',true)});
 for(let id of ['finish','skip'])click(id,()=>{s.scene=false;log((id==='skip'?'跳过':'结束')+'演出，已恢复移动。')});
 click('take',()=>{if(s.pos!=='G')return log('请到 G 观察台领取。');if(s.supply)return log('本轮已领。');s.energy=Math.min(3,s.energy+2);s.supply=true;log('已补给，最高 3 格。')});
 click('lamp',()=>{if(s.pos!=='C')return log('请到 C 接通信标。');if(s.bridge)return log('桥已经接通。');s.bridge=true;log('桥已通，可以去 D。',true)});
 click('save',()=>{save=structuredClone(s);log('已保存进度，读档后临时演出结束。')});
 click('load',()=>{if(save){s=structuredClone(save);s.scene=false;log('已读档，恢复控制。')}});
 click('reset',reset);for(let id of ['mode','energy','cut','detail'])$(id).onchange=reset;
 click('export',()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+[['轮次','秒','规则','节点','格心米','钥匙','直门开','桥通','能量','离港','事件'],...events].map(row=>row.join(',')).join('\r\n')],{type:'text/csv'}));a.download='雾港路线记录.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1800)});
 function lab(){
 let inputs=[...document.querySelectorAll('input[type=number]')];if(inputs.some(i=>!i.checkValidity())){$('ray').replaceChildren();$('view').textContent=$('measure').textContent='请先修正超出范围的数字。';return}
 let [width,door,trim,v,j,h,eye,top,obstacle,bg,fg]=inputs.map(i=>Number(i.value)),gap=door-2*trim-width,sight=(eye+top)*.5;
 $('measure').textContent='每侧余量 '+(gap/2).toFixed(2)+' 米 · '+(gap<=0?'没有通行余量':'仍需实走')+'。理想滞空 '+(2*j/h).toFixed(2)+' 秒，水平位移 '+(2*j*v/h).toFixed(2)+' 米。';
 $('view').textContent='中点视线高 '+sight.toFixed(2)+' 米 · '+(obstacle>=sight?'塔顶被挡':'塔顶露出')+' · 灰阶差 '+Math.abs(bg-fg);
 $('ray').innerHTML='<svg viewBox="0 0 520 225" role="img" aria-label="视点、挡板和塔顶剖面"><rect width="520" height="225" fill="rgb('+bg+','+bg+','+bg+')"/><rect x="445" y="'+(205-top*19)+'" width="30" height="'+top*19+'" fill="rgb('+fg+','+fg+','+fg+')"/><path d="M60 205V'+(205-eye*19)+'L460 '+(205-top*19)+'" fill="none" stroke="#ff9f4d" stroke-width="3"/><path d="M260 205V'+(205-obstacle*19)+'" stroke="#77bedf" stroke-width="7"/></svg>'
 }
 for(let el of document.querySelectorAll('input[type=number]'))el.oninput=lab;lab();
 function heat(){let time=$('unit').value==='time',tot={};for(let [,k,a,b]of cases.slice(1))tot[k]=(tot[k]||0)+(time?b-a:1);
 $('heat').innerHTML=Object.entries(tot).map(([k,n])=>'<p>'+k+' <meter min="0" max="'+Math.max(...Object.values(tot))+'" value="'+n+'"></meter> '+n+(time?' 秒':' 次')+'</p>').join('')}
 $('unit').onchange=heat;heat();$('mode').value=['open','closed','open','open','training','locked','locked','locked','open','closed'][g];reset()
}

function html(g){
 const fields=[['角色宽',.6,0,3],['门净宽',.9,0,6],['每侧加厚',0,0,2],['水平速度',4,0,15],['起跳速度',5,0,15],['重力',10,1,30],['眼高',1.5,0,4],['塔高',6,1,10],['中点挡板高',3,0,10],['背景灰阶',80,0,255],['目标灰阶',180,0,255]].map(([name,v,lo,hi],i)=>'<label>'+name+'<input id="dim'+i+'" type="number" required value="'+v+'" min="'+lo+'" max="'+hi+'" step="'+(i<9?.01:1)+'"></label>');
 const list=data.slice(g*4,g*4+4).map(([t,,begin,work,model,check],i)=>'<article><small>专项 '+pad(g*4+i+1)+'</small><h2>'+t+'</h2><p>'+begin+'</p><p>'+work+'</p><a href="'+pad(g*4+i+1)+'-练习.csv">打开本课练习表</a><details><summary>完成后对照</summary><p>'+model+'</p><p>'+check+'</p></details></article>').join('');
 return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>雾港 · '+names[g]+'</title><style>*{box-sizing:border-box}body{background:#121923;color:#edf4fd;font:16px/1.7 system-ui;margin:24px auto;padding:0 14px;max-width:920px}h1,h2,h3,p{margin:6px 0 12px}h1{font-size:27px}h2{font-size:20px}h3{font-size:17px}a,summary,b{color:#ffbc79}small{color:#a9c8eb}section,article{border:1px solid #42546d;background:#202b3a;padding:16px;margin:16px 0;border-radius:12px}summary{cursor:pointer;padding:10px 0}button,input,select{font:inherit;padding:6px 10px;border:1px solid #758da9;background:#152232;color:#f7faff;border-radius:7px;margin:5px 6px 5px 0}button{cursor:pointer;min-height:42px}button:disabled{opacity:.5}button:hover{border-color:#ffa75f}input[type=number]{width:92px}label{display:inline-block;margin-right:10px}svg{width:100%;display:block}nav{display:flex;flex-wrap:wrap;gap:12px}output{display:block;padding:9px 12px;background:#13202b;border-left:3px solid #85e1c0;color:#9ee7d8;margin:9px 0}#moves button,#scene button{background:#ffae66;color:#25190f;font-weight:bold}pre{white-space:pre-wrap;font:14px/1.7 system-ui}#heat p{margin:3px}meter{width:65%}[hidden]{display:none!important}#scene{padding:9px;border:1px solid #ffc187}#ray{max-width:580px}table{width:100%;border-collapse:collapse;font-size:14px}td,th{border:1px solid #516078;padding:4px}#status{color:#bbd8ff}button:focus-visible,a:focus-visible{outline:3px solid #ffd390}@media(max-width:500px){section,article{padding:10px}body{padding:0 9px}}</style><body><small>GAME CAREER LAB / 原创课堂样例</small><h1>雾港 · '+names[g]+'</h1><nav><a href="#tasks">四课任务</a><a href="#route">路线</a><a href="#scale">尺度</a><a href="#light">视线</a><a href="#obs">观察</a></nav>'+
 '<p>按相邻地点移动，从 A 到 C 接通桥，再到 D 离港。虚线表示没通，亮圈是当前位置。纸面路线按格心计长，计时含阅读与停顿。桌面和手机都可以用下方按钮。</p>'+
 '<section id="route"><h2>选一条路</h2><label>版本 <select id="mode"><option value="open">直通</option><option value="closed">封闭 B-C</option><option value="training">训练</option><option value="locked">钥匙</option></select></label><label><input type="checkbox" id="cut">切断 F-C</label><label><input type="checkbox" id="detail">详细提示</label><label><input type="checkbox" id="sound">提示音</label><p><small>改版本、断路、详细提示或初始能量会重开并清除快照。路线日志保留到关闭页面，离开前请导出。</small></p>'+
 '<div id="map"></div><b id="where"></b><div id="status"></div><output id="feed" aria-live="polite"></output><div id="moves"></div><div id="scene" hidden>开门已提交。<button id="finish">结束演出</button><button id="skip">跳过</button></div><button id="lamp">在 C 接通信标</button><div id="locked"><p>直门是捷径。可去 E 取 K01 回 B，也能从 F 绕行。K02 用于测试错误。</p><button id="get">取 K01</button><button id="bad">取 K02</button><button id="unlock">在 B 开门</button></div>'+
 '<div id="training"><label>初始能量<select id="energy"><option>3</option><option>1</option><option>2</option></select></label><p>从 B 到 C 花 2 格，B 到 E 和 E 到 F 各花 1 格。反向和其他路段不扣。回 A 充到至少 2 格。到 C 补 2，G 可领一次，最多存 3 格。</p><button id="take">在 G 取补给</button></div>'+
 '<button id="save">存档</button><button id="load">读档</button><button id="reset">从头开始</button><button id="export">导出全部记录 CSV</button><details><summary>最近十条动作</summary><pre id="journal"></pre></details></section>'+
 '<section id="scale"><h2>门洞与跨越</h2><p>长度用米、时间用秒。先把角色放在门正中，再对比不同净空。跳跃只算匀速水平移动和等高落地。</p>'+fields.slice(0,6).join('')+'<output id="measure"></output><h2 id="light">从侧面检查视线</h2><p>左边是视点，中间是挡板，右边是信标。只试一条线，不能推断游戏内整块视野。灰阶输入 0 到 255。</p>'+fields.slice(6).join('')+'<div id="ray"></div><output id="view"></output></section>'+
 '<section id="obs"><h2>观察页 · 教学合成样本</h2><p>这是一次演练，不能据此推断真人意图。点选两种统计方式，看看哪个节点最显眼。</p><select id="unit" aria-label="热区口径"><option value="time">停留秒数</option><option value="count">访问次数</option></select><div id="heat"></div><table>'+cases.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></section><div id="tasks">'+list+'</div>'+
 '<section><h2>把练习带到下一课</h2><p>用 <a href="雾港平面.svg">平面图</a> 标路线，在 diagrams.net 打开「雾港节点.drawio」可修改连接。白盒 JSON 用于三维复走，机关由踩到触发，钥匙自动拾取。分步交互和存档请在当前页面验证。正式工程、真实试玩记录和录像需自行制作。</p><a href="'+book(g)+'">阅读 The Level Design Book ↗</a></section>'+
 '<script>('+run.toString()+')('+g+','+JSON.stringify(nodes)+','+JSON.stringify(edges)+','+JSON.stringify(cases)+','+drawing.toString()+')<\/script></body></html>'
}
function sheet(n){const d=data[n-1],h=d[6].split('、');return csv([h,d[7].split('、'),...Array.from({length:5},()=>h.map(()=>''))])}
function pack(g){
 let x={'先读我.html':html(g),'雾港平面.svg':drawing(nodes,edges),'雾港节点.drawio':drawio(),'坐标.csv':csv([['编号','列','行','地点','直连'],...Object.entries(nodes).map(([k,r])=>[k,...r,edges.filter(e=>e.includes(k)).join(' ')])])};
 for(let i=4*g+1;i<=4*g+4;i++)x[pad(i)+'-练习.csv']=sheet(i);
 for(let [id,title] of [['open','直通'],['closed','封闭'],['locked','捷径锁']])x['白盒-'+title+'.json']=JSON.stringify({schema:'GCL-blockout-v1',map:map(id),cfg:{speed:5.5,jump:5.4,gravity:12,fov:66}});
 x['设计简报.md']='# 雾港离港　版本 ______　作者 ______\n\n任务　请从码头出发，找到离港的方法。\n\n## 玩家动作和条件\n站在 C → 接通信标 → 出口桥可通行。\n看得见什么 ______　若没有做到会看见什么 ______\n\n## 对照路线\n直路 ______　绕行 ______　折返 ______\n\n## 边界\n格心长度只用于估算。实走里程、相机视线和跳距要另测。\n\n## 一次修改\n观察 ______　可能原因 ______　只改 ______　预期 ______　实际 ______　未验证 ______\n\n## 证据\n版本、文件、时间码、设备、数据来源、个人负责范围。';
 x['六条用例.csv']=csv(tests);x['合成观察.csv']=csv(cases);
 if(g===0)x['岗位对照.md']='[英雄游戏 · 关卡策划实习生 / 牛客网]('+jd+')\n\n先阅读岗位对动线、节奏、地域表达和美术协作的要求，注明查阅时间。雾港是练习用的虚构场景。挑一件港口设施，写出为什么放在这里、它如何帮助玩家判断路线，以及哪些历史细节需查证。';
 if(g===9)x['案例页.md']='# 我的关卡问题 ______\n\n我负责的部分 ______\n\n最初假设 ______\n\n[平面图](雾港平面.svg) · 角色和通行尺寸 ______\n\n失败版本与时间码 ______\n\n改动前后的两条连续路线 ______\n\n复测记录与限制 ______\n\n[岗位职责]('+jd+')与这份证据的关系 ______';
 return x
}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 l228'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent='.l155-lab #l155-zone-results,.l155-lab #l155-compare {overflow:auto;max-width:100%}.l155-lab table{min-width:0!important;table-layout:fixed}.l155-lab td,.l155-lab th{padding:5px 2px!important;overflow-wrap:anywhere}.l155-layout>*,.l155-lab *{min-width:0}#l228-hud{background:#171f2e;color:#ffc083;font-weight:bold;padding:.6rem}.l228-kit,.l228,.l228-steps{scroll-margin-top:170px;overflow-wrap:anywhere}.l228-kit svg{display:block;width:100%;max-width:530px;margin:12px auto}.l228 a,.l228-kit a,.l228-steps a{color:#ffc285;text-decoration:underline;text-underline-offset:4px}.l228-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(205px,100%),1fr));gap:9px;margin:1em 0}.l228-steps div a{border:1px solid #634939;background:#271e1a;border-radius:9px;padding:9px 12px;text-decoration:none}.l228-steps summary:after,.l228-kit summary:after{content:" ＋"}.l228-steps details[open]>summary:after,.l228-kit details[open]>summary:after{content:" －"}.l228-kit summary,.l228-steps summary{cursor:pointer;line-height:1.7;padding:6px}.l228-kit button{white-space:normal}.l228-kit p{margin:6px 0}.l228-kit details{margin-top:6px}';document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">英雄游戏 · 关卡策划实习岗位 ↗</a>';
function kit(n){
 let g=(n-1)>>2,d=data[n-1];
 let b=make('<b>雾港实习课 · '+names[g]+'</b><p>解压后打开「先读我.html」，选择「四课任务」中的 '+pad(n)+'。先在副本里填「'+pad(n)+'-练习.csv」，再对照示例。</p><button type="button" class="s225-download">下载 '+pad(g*4+1)+'–'+pad(g*4+4)+' 课材料包 ↓</button><details '+(n===1||n===5?'open':'')+'><summary>读图 · 看清 B 的两条路</summary>'+drawing(nodes,edges)+'<p>从 A 出发。B 到 C 的直路可以封闭或上锁，绕行经过 E 和 F。G 是死端。到 C 接通桥才能去 D。每格 2 米。</p><p>航线图按按钮操作。三维白盒用附带的 JSON，踩到钥匙和开关就生效。实走长度要单独量。动画、灯光、碰撞和性能的正式验证需要实际工程。</p></details><details><summary>练习表怎么填</summary><p>'+d[6]+'</p><p>示例　'+d[7].replaceAll('、',' ｜ ')+'</p><p>'+d[5]+'</p></details>','study225 material225 l228-kit');
 q('button',b).onclick=()=>v40Download(path224.zip(pack(g)),pad(g+1)+'-雾港-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 四小时画出一条能走通的路':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>先花半小时看'+job+'，圈出空间动线和美术交接。再用半小时打开材料包，尝试在桥没接通时离港。用一小时把实际走法画下来，一小时写简报，最后一小时封住直路再试。把两条路线和一句任务说明留给下一课。</p><a href="'+v38CourseHref(role,0,0,0)+'">没接触过策划？先认识岗位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 l228-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};

const basic=[{1:1,2:37,3:33,4:40,5:3,6:4,7:21,8:19,9:9,10:10,11:11,12:12,13:11,14:23,15:25,16:26,17:13,18:14,19:15,20:34,21:29,22:30,23:32,24:40},{1:1,2:2,3:21,4:5,5:17,6:22,7:29,8:32}];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.l228=n;set('.v40-lesson-head h2',title);intro(el,n);
 if(goal){let jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>'+title+'</b><p>'+op+'</p><p>'+check+'</p><a href="'+book(g)+'" target="_blank" rel="noopener">The Level Design Book · '+names[g]+' ↗</a>'+(n===1||n===33||n===37?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 if(n===34)for(let sm of all('details summary small',el))if(sm.textContent.trim()==='Render Pass')sm.closest('details').innerHTML='<summary>布光初稿 <small>Lighting Pass</small></summary><p>先用一轮基础照明把路线和交互物从背景中分出来。这里的 Pass 指一次制作与检查。渲染通道（Render Pass）指渲染管线的一道处理步骤。</p><p>例如固定 B 的机位和曝光，只抬高 C 门边的亮度，观察入口轮廓能否看清。</p>';
 if(!guide)return;
 set('h3','动手做 · '+title,guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=['航线图、纸笔和设计简报。可以直接在平面图上标出动作。','对照坐标表，在 diagrams.net 打开雾港节点.drawio 编辑路线。','先用尺度页估算，再导入白盒地图实走。另搭测试平台测跳距。','用视线页做剖面假设。三维遮挡与玩家选择需要另行验证。','切到训练模式。第一次进 B 会出现机器人提示，能量变化记在状态栏。','用钥匙模式和六条用例表。每轮都从 A 开始。','用钥匙模式。点击存档保留一次快照，读档后检查能否移动。','把自己的路线 CSV 和合成观察表分开存。真人测试前先征得同意。','尺度页和视线页可供估算。工程验收需保存引擎实测值。','打开案例页，另存原始地图、录屏和实测记录。'][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 if(n<40){let f=q('.v202-finish',guide);if(f)f.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 for(let b of all(':scope>button',guide))if(b.textContent.includes('CSV')||b.classList.contains('w222-save'))b.remove();
 set(':scope>.career-source','练习表第一行是字段，第二行是示例。空行从自己的观察开始。',guide);
 let b=make('<button class="secondary">下载本课练习表</button><button class="secondary">另存步骤与资料</button>','actions225');
 b.firstChild.onclick=()=>v40Download(new Blob([sheet(n)],{type:'text/csv;charset=utf-8'}),pad(n)+'-练习.csv');
 b.lastChild.onclick=()=>v40Download(new Blob([csv([['课题','起点','操作','示例','复核'],[title,begin,op,model,check],['The Level Design Book',book(g)],['岗位实例',jd],...all('.w222-compare a',guide).map(a=>[a.textContent,a.href])])],{type:'text/csv;charset=utf-8'}),pad(n)+'-步骤与资料.csv');guide.append(b)
}
v40MountLecture=function(root,t,s,m,l,lab=''){
 const el=main(root,t,s,m,l,lab);if(!el||t.name!==role)return el;const n=m*4+l+1;
 if(s===2&&data[n-1])mount(el,n);
 else if(basic[s]?.[n]){let a=basic[s][n];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到雾港</b>　'+data[a-1][3]+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let plan=all('.v209-cra-grid li a',target).find(a=>a.hash===addr(1));if(plan){plan.textContent=data[0][0];
 if(q('#cra31-weekly')?.value==='4'){let p=q('p',plan.closest('article'));if(p)p.textContent='30 分钟看岗位，30 分钟试走，一小时画图，一小时写简报，最后一小时改路复测。'}}
 if(plan||!q('.v209-cra-grid',target))target.prepend(make('<b>第一份关卡简报</b><p>码头通往出口的路被封住了，你能画出另一条路吗？'+link(1,'开始第一周 →')+'</p>'));
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 关卡简报 →';let p=q('p',sel.parentElement);if(p)p.textContent='先从码头走到信标，再关掉直路。哪里还有路可走？';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#l228-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>先看原题岗位</b><p>回忆题可能缺少原始白盒素材。练习可以用雾港替代，请标明改编范围。</p>':'<b>从雾港到《潮闸救援》</b><p>把一次接通出口桥拆成三个闸门，重画水厂路线。模拟题限四分钟，就业实战另有十分钟以内的关卡要求，先分别写下交付范围。</p>'+link(5,'检查绕路')+'　'+link(24,'验证门的状态')+'　'+link(40,'核对交付'));
 x.id='l228-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.l228||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.l228='1';a.href=addr(1);a.textContent='试走雾港 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='画一条从码头到出口的路，封掉中间一段。你能让玩家找到另一条路吗？'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}

 if(name==='reports')q('#app h1')?.after(make('<details><summary>关卡策划 · 试走雾港</summary><p>每四节课共用一个材料包。解压打开「先读我.html」，从 A 出发，按相邻地点移动。看清 B 的两条去路，到 C 接通桥。离开前导出路线。到三维白盒实验导入同名 JSON，按实际路线再量一遍。节奏实验另用二维格子，先看目标需要几个资源。</p>'+link(1,'试走第一课 →')+'</details>'))
 if(name==='experiments'){
 const id=location.hash.split('/')[1],guide=q('.v203-lab-first');
 if(guide&&id==='blockout')guide.innerHTML='<summary>入门任务 · 不开直门也能离港吗？</summary><p>选「06 雾港捷径」。先看俯视图，出生时面朝地图下方，转身后用 WASD 移动。B 的直门需要钥匙，E 有钥匙。第一轮尝试从 E 经 F 绕到 C，再踩开关离港。第二轮从 E 回 B 走直门。三维版自动拾取并触发。两条路线都经过 E，捡到钥匙不代表走过门。比较两轮的里程和经过的格子，再看检查器如何判断必经点。</p>';
 if(guide&&id==='level-pacing')guide.innerHTML='<summary>入门任务 · 到了终点，为什么还没完成？</summary><p>选空白图，目标设为 1 个资源。先检查，再按 D 直走，记录 A。回编辑模式，在起点和终点之间的同一行放一个资源。重新检查、试走和记录 B。比较两条路线的步数、资源数和完成状态。</p>';
 }
};
v204LabManifest.g151Mount=['blockout-v151-core.js?v=20261210-152','blockout-ui-v228.js?v=228'];
v204LabManifest.l155Mount=['encounter-core-v228.js?v=228','encounter-ui-v228.js?v=228'];
return {map,pack,data,addr}
})();