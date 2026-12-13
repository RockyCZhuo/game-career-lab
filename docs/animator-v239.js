const animator239=(()=>{const role='动画',data=[["从急停动作里找支撑脚（Motion Reference）","","渡船准备离岸，码头引导员赶来按铃。打开「先读我」停在第 6 帧，挡住上半身，看哪只脚还踩在地上。","选「停步按铃」，先播一遍，再看 F0、6、12、15。蓝色是左腿，橙色是右腿。给地面画一条线，把落地的脚圈出来。","F6 蓝脚悬空，橙脚撑住身体。F12 蓝脚刚碰地，人还在往前走。脚落下和人停住是两件事。","交四幅带帧号的观察图。注明来源、24 帧每秒和观察方向。想自拍时用固定侧机位拍普通走停。","来源、帧率、帧号、支撑","码头预演、24、6、右脚"],["量一量落脚后多久沉下去（Timing）","","把上一课的接触图和身体最低的图放在一起。相差的那几帧，正是人把重量交给前脚的时间。","逐帧走过 F10 到 F18。记下左脚第一次贴地和骨盆最低两帧。帧号相减，再除以帧率。","F12 到 F15 包括四张图，中间只有三段时间，合计 3÷24＝0.125 秒。","交节拍表。另算 F0 到 F48 的时长，解释为什么 49 个采样点表示两秒。","事件一、事件二、帧差、秒","左脚接触、下沉最低、3、0.125"],["删到四张还能看出急停吗（Key Pose）","","想象你只能把四张小图给动画师。删去哪一张，会让他以为角色还打算继续走？","取 F6、12、15、24，打开剪影。每张只画头、胸、骨盆和两条腿。抽走 F15，再按原顺序看一次。","没有压低身体的那一张，只看得出迈步和站定。补回去，才有前脚接住身体的意思。","给每张图写一个动词。说明哪些意思能从轮廓看出来，哪些需要连续播放确认。","帧、动词、可见线索、删去后","15、承重、骨盆下降、像轻步"],["写一张动画简报（Animation Brief）","","策划说「快一点」，他指的是赶到铃前快，还是伸手后马上响？先把两件事分开问。","给停步按铃写起始状态、动作目的、接触帧和结束状态。另记能否在接触前取消，标清哪些由策划确认。","本次先约定 F36 手碰铃。要提前响，得先改动作接触，再和程序核对事件，不能只把声音拖早。","一页内能找到玩家输入、可见动作和要商量的问题。保留首版时序。","动作、接触、结束、待确认","停步按铃、36、48、何时能取消"],["把骨盆移到支撑脚上方（Weight Shift）","","引导员迈最后一步时，脚碰地以后身体还要往前送一点。把鼠标停在左脚落点，逐帧看腰带靠近它。","打开轨迹，记 F12、15、18 的骨盆 X、Y 和左脚 X。画一条从腰带垂向地面的线，量它离脚有多远。","F12 腰带还落在前脚后方。到 F15 身体压低，水平距离也缩短。骨盆标记只能近似观察重心。","交三帧叠图。标出承重换脚的位置和骨盆最低处，别把腰点写成全身质心测量。","帧、腰X、脚X、水平差","12、292、336、44"],["按铃之前，手先往哪儿走（Anticipation）","","把放在身前的手直接送出去和先收一下再送出去，两种动作哪个更像着急？","停在 F30。把回收量设成 0 存 A，改到 24 存 B。各播一遍，确认两版都在 F36 接触。","先收手给伸出去的方向留了提示。回收太大，轻轻按铃又像在蓄力。","交两张 F30 和两次接触记录。只改回收量，先别改抵达时间。","方案、回收量、预备帧、接触帧","B、24、30、36"],["手停了，袖口还在动（Follow-through）","","手碰到按钮时不能再往里走。腕上的布条却不必跟手在同一帧停下。","将布条延迟设为零和 3 帧，分别在 F36、39、42 看腕点和条尾。用两种颜色连出路径。","延迟为 3 时，F39 的条尾才走到与 F36 腕点对应的位置。这是一段延时跟随，布料碰撞还要另测。","给出主动作先停的帧和尾部跟上的帧。检查尾部是否穿过按钮。","部位、主帧、跟随帧、延迟","条尾、36、39、3"],["把动作缩到游戏里的大小（Silhouette）","","大图里能看清手指，游戏镜头里常常只剩下一小截手臂。先把动画缩到角落那张小图。","切剪影，看 F30 与 F36。在小图上找手臂和胸口之间的空隙。把手的回收量改小再拍一版。","伸直时手和铃的接触容易看见，回收时手臂可能并进胸口。此时可以试着让肘离开身体。","交同一尺度的两张小图。给看不清的位置画圈，写明要沿哪个方向改。","取景、帧、辨认目标、问题","缩略、30、手腕、和胸口重叠"],["先把四个动作钉到时间轴（Blocking）","","先别急着补中间帧。四张关键图的先后和间隔，已经能告诉我们角色赶不赶时间。","选停步按铃，切到阶梯预览。在 F0、12、15、24 依次暂停，再看 F14。改回平滑重看同一帧。","阶梯下 F14 还停在接触姿势。改回平滑，腰带正往下走。两版共用同一组时间点。","交关键帧清单。把关键姿势、软件补出的中间姿势分列。","帧、阶梯来源、平滑区间、动作","14、12、12到15、下沉"],["读骨盆曲线的坡度（F-Curve）","","同一条折线，在屏幕坐标里向下走，代表人正在下沉。先看纵轴写的是高度还是画布 Y。","选平滑，读取 F12 到 F15 的腰 Y，列出相邻帧差。每段乘 24 得到每秒移动格数，找最大的一段。","Y 从 247 到 265，三帧下沉 18 格。平均速度是 144 格每秒，最快一小段还要看中间帧。","交曲线和三个区间速度。写清正方向以及平均速度与峰值的差别。","起帧、止帧、位移、平均速率","12、15、18、144"],["把接触前的速度留给最后几帧（Spacing）","","手花同样的时间到达按钮，前半程挪得少，后半程就得赶回来。用腕点间距找出这次加速。","回收量保持 24，比较线性、平滑、后段加速三种插值。查 F31、33、35、36 的腕 X，画出间距。","线性时每帧走得一样远。用后段加速时，最后两帧距离更大，看上去更像一下按实。","交三条点列，确认起止帧没变。用数据说明哪一版末段最快。","插值、起帧、止帧、变化","后段加速、30、36、末段间距增大"],["用原速决定，用慢放找原因（Playback Review）","","慢放时好看的动作，原速可能一闪就过去。先完整看一次，把最想倒回去的地方记下来。","同一版先原速再四分之一速。逐帧查接触时刻，最后回到原速。秒数按源动画的 24 帧每秒算。","两次都是 F36 才按到铃。慢放屏幕上要等六秒，源动作仍只用了一秒半。","写一条原速观察和一条慢放证据。不要把播放器倍率写进交付帧率。","接触帧、源秒数、倍率、观看秒数","36、1.5、0.25、6"],["让观众看出他为什么停下（Acting Beat）","","引导员看见船要离开。他是在等铃响，还是已经决定去按？把变化放在视线、身体和手的先后里。","画看见、决定、执行三格。给每格留一个读者可以直接看见的动作，再写你推测的心理。","目光朝按钮移，手还垂着。只凭这一格能说他在看按钮，不能断定他已经决定按下去。","交三格分镜，给两种合理读法各写一句，下一课用姿态区分。","帧、可见动作、推测、另一读法","24、头朝铃、准备按、只在看"],["同一只手，急切和犹豫怎么分（Acting Pose）","","先把手伸出去的帧固定。眼睛早点看过去，观众会不会觉得这个人已经有了打算？","视线起帧分别设为 18 和 30。停在 F24，观察脸侧的指向线与手腕。并排看两张图。","第一张眼睛先转向按钮。第二张手已经要动了，头还没有跟上，读起来更迟疑。","交两张同帧图，说明哪项是你安排的表演，哪项还需要读者确认。","方案、视线起帧、观察帧、接触","早看、18、24、36"],["让目光先到，手再跟上（Eye Lead）","","跟着角色的眼睛看，视线会把注意力带向下一件事。现在量一次他看过去和伸手之间隔了多久。","设视线从 F24 开始，三帧后对准。以 F30 为伸手起点。分别计算开始领先量和到位后停留。","看过去比伸手早 6 帧，真正对准后只等 3 帧。两个数回答的是不同的问题。","标出视线开始、到位、伸手三帧。若对准比伸手还晚，在表中保留负差值。","视线起、视线止、手起、停留帧","24、27、30、3"],["给犹豫留几帧（Beat Revision）","","接触时间不变，但可以让人更早看向按钮。观众会读成犹豫，还是显得有准备？","复制上一课的视线起帧，向前挪六帧。原速播放两版。遮住帧号给同伴看，记下第一句描述。","F18 开始看，F21 对准，到 F30 才伸手，留了 9 帧。间隔变长能确定，情绪需要试读。","交旧版、新版和选择理由。自己看时标为自查，别替别人填答案。","版本、视线停留、观察来源、判断","改前、3、自查、节奏紧"],["待机循环怎样接回第一帧（Idle Loop）","","引导员等下一班船，胸肩轻轻起伏。循环接头最容易露馅，先听节奏，再看接缝。","选待机，逐帧查 F23、24、0、1 的腰 Y 和腕点。循环区间只播 F0 到 F23，保留 F24 做校验。","F24 和 F0 是同一姿势。把两帧都播出来，会在接头多停一个采样间隔。","写清循环长度与实际播放的帧号。除了位置，再看接缝前后的运动方向。","首帧、末播放帧、校验帧、周期秒","0、23、24、1"],["走一步时，另一只脚在哪儿（Walk Cycle）","","切到行走。先跟着蓝脚走完一圈，再回头看橙脚怎样从它身边摆过去。","停在 F0、3、6、9、12。画接触、下沉、经过、抬高、换脚五格。打开原地视图，比较 F0 和 F24。","世界视图中蓝脚从 0 到 12 帧贴在原处。原地视图下它向后走，因为镜头跟着根移动。","五格写清哪只脚托住身体。把相机跟随造成的位移和真实滑动分开。","帧、蓝脚、橙脚、阶段","6、支撑、摆过、经过"],["跑起来以后，地面会空几帧（Flight Phase）","","把走和跑停在 F10。跑步的哪一处差别，单靠把走路播放调快无法得到？","在世界视图逐帧记下两脚同时离地的帧号。再把行走改为更快播放，复查同一帧。","跑步样本在 F9 到 F11 两脚都离地。加快走路只缩短播放时间，原来贴地的脚还在那儿。","交两次腾空的帧段和一张 F10 对照图。数字只描述这套示范动作。","片段、离地起、离地止、样本数","跑步、9、11、3"],["只在支撑期量脚滑（Foot Sliding）","","把整段脚的位移相加，连正常迈步也会被算成脚滑。先确定这一脚什么时候该钉在地上。","选行走，查看世界坐标。把滑移调到 18 存 A，再调回 0 存 B。以 F0 为基准，只读 F0 到 F12 的左脚 X。","坏例的脚从 220 移到 238，地面高度没变。修正后一直在 220。摆腿那半圈本来就要离开原处。","写出测量区间、基准和最大横移。垂直离地另列一项。","方案、接触段、基准X、最大横移","A、0到12、220、18"],["拆开预备、有效和恢复（Action Window）","","用软垫按钮练一次单次动作的时序。动作师画手碰到垫子的画面，策划另外约定哪几帧接受触发。","选停步按铃。把 F24–35、36–38、39–48 写成预备、有效、恢复三段。以包含两端的方式数采样点。","有效段含 F36、37、38 三个采样点。只要求铃响一次，不能因为触发点持续三帧就响三次。","交动作分段和单次触发规则。注明这是课堂约定，正式项目按策划数据核对。","区间、首帧、末帧、采样点","有效、36、38、3"],["让手和软垫在同一帧接触（Contact Pose）","","按钮的位置固定。只看角色先别看亮灯，手第一次落到按钮上是哪一帧？","关闭反馈。看 F35、36、37 的腕点与按钮位置。只改插值再播一次，检查第一帧接触是否改变。","F35 还有距离，F36 手到按钮中心，F37 保持。关掉反馈依然能找出接触帧。","交三张局部图和一行接触条件。标出腕点作为教学接触点的简化。","接触物、接触帧、位置、反馈","软垫、36、430/200、关闭"],["把按压方的恢复和承受方的反应分开（Reaction）","","一边是引导员收手，另一边是铃壳受压回弹。用两行时间轴画，才能看清哪个部件抢了动作。","打开反馈，事件设 F36。单看 F35 到 F42 的铃壳和手。再把事件移到 F39，观察收手时才有反应的版本。","接触后晚三帧，铃才动，看上去像第二次被碰到。换成人物受击动作时，还要另画受力方向和恢复支撑。","交两行时序图。分别标接触、按钮反应和收手，说明何时交给策划确认。","对象、开始帧、参照、延迟帧","铃壳、39、接触36、3"],["撤掉特效，接触还看得清吗（Action Readability）","","试着把动作给没见过它的人看。先不说角色要做什么，只问他看见手碰到了哪里。","固定缩略机位，关反馈、开剪影，原速播放一次。记下读到的动作。再开反馈看第二遍。","如果只有发亮后才看出按钮，先回头检查前臂和按钮之间的空隙，再决定要不要加亮。","交两张同帧图和记录。只有自己试时保留同伴栏为空。","版本、提示、第一眼、证据来源","A、无、手伸向右边、自查"],["进引擎前先核对片段边界（Animation Import）","","循环在制作工具里很顺，放进引擎却卡一下。先查导入时有没有把校验帧一并播进去。","拿交接表把待机、行走和按铃分开。检查骨架、帧率、首尾、根位移和循环选项。再做一行帧率错读的例子。","行走从 0 到 24 是 24 个间隔。在 24 帧每秒下是一秒，按 30 解释就只剩 0.8 秒。","交源端与接收端清单。没有实际导入时，结果写推算。能用引擎后补资产路径和回放。","片段、骨架、帧率、区间、循环","Walk、Dock、24、0到24、是"],["画清走、跑、停之间的条件（State Machine）","","按键松开了，角色还在跑。先读速度，别急着把它当成动画没播完。","运行固定输入。前半秒向右，后半秒加速跑，第 1 秒松开。追踪每次变更的速度，在状态图箭头上填条件。","默认走速 110，跑步阈值为 137.5。松键后速度一点点减小，通常先回到走，再进入待机。","交一张带条件的图和一份日志。区别松键、状态进入和速度为零三个时刻。","原状态、目标、条件、证据","走、跑、速度大于137.5、固定输入"],["让走和跑踩在同一拍（Blend Space）","","速度夹在走与跑之间时，可以给两段动作不同权重。混合前先对齐左脚落地的时刻。","走为 110，跑为 240。把速度代入一维样本表，算 175 时跑的权重。把两段循环停到左脚触地帧再比较。","跑的份额是 (175−110)÷(240−110)＝0.5。两段各占一半，若一条落左脚另一条落右脚，姿态仍会打架。","交三档权重与同步点。阈值切换和持续按速度混合要分开演示。","速度、走权重、跑权重、同步","175、0.5、0.5、左脚接触"],["查清急停时哪一帧突然跳了（Transition）","","松手后角色拖了很远，也可能是减速度小。身体姿势忽然一切，才要去看混合时间。","固定加速度 850。用同一输入跑两次，只把进入待机的混合时间从 0 改成 0.3 秒。对照日志与逐步采样。","两次站住的位置应该相同。混合改变姿势接上的过程，移速仍由加速度控制。","交停止位置、待机首帧、混合完成帧。若改了别的参数，重新做一组。","方案、加速度、待机混合秒、检查","B、850、0.3、姿势过渡"],["把单次动作插进移动循环（Montage）","","引导员正走着，按铃输入进来了。腿是否继续走，手要不要打断原来的摆动，先和策划定好。","用片段表画准备、按下、收手三段，给 F35 和 F39 各写一次取消结果。引擎阶段再把插槽接到姿态输出。","课堂约定接触前取消不响。按完再取消可以提前收手，但已经发过的事件不能重发。","交段落图、插槽作用范围和两个取消样例。标清演算与实机的差别。","输入、所在帧、已接触、结果","取消、35、否、不响"],["把通知点放到手碰铃的那帧（Anim Notify）","","给通知取个能看懂的名字。接收方一看 BellContact，就知道它说的是碰铃这一刻。","选停步按铃，把事件帧依次设为 33、36、39。记录相对接触的偏差。列出由谁接收、何时清掉已触发标志。","F33 提前了 125 毫秒。把事件调到 F36 后再慢放核对。实际声音的设备延迟要分开测。","交三行通知表和防重复规则。另列跨帧播放和提前退出两种测试。","名称、事件帧、偏差毫秒、接收","BellContact、33、提前125、表现逻辑"],["谁在推着角色往前走（Root Motion）","","动作里已经往前走了一段，程序又推了一段。手伸出去时自然会越过按钮。","看行走 F0 和 F24 的根 X，计算净位移。再看原地版，分别填动画驱动、程序驱动、重复驱动三行。","动画净走 120 格。若程序再走 120，简单相加就成 240。镜头跟随只是取景变化，不能代替剥离根运动。","交三种位移预算。标出真实引擎里读取根轨迹和处理碰撞的位置。","方案、动画、程序、合计","重复、120、120、240"],["让亮灯、回弹和接触同拍（Synchronization）","","通知已经对齐，灯还会晚吗？接收方可以再等几帧才显示。先分开记两段延迟。","接触 F36，通知 F36。显示延迟填 3 帧，再归零。查看 F36 到 F39 的灯和按钮。改用四分之一速复核。","日志时间没动，画面却到 F39 才亮。此时改接收方比把动作的通知硬往前拖更好复查。","交接触、通知、显示三列。另测关闭反馈，写清它是否改变手部轨迹。","接触、通知、显示、延迟毫秒","36、36、39、125"],["给接手人一张动作规格表（Clip Specification）","","队友收到了两段同名 Walk。他从哪里知道哪段带位移、哪段可以接回开头？","抄出片段名、骨架、单位、起止帧、帧率、循环点、根位移。另列一个改为原地的版本，命名区分。","Walk_Fwd 的根走 120 格。Walk_InPlace 应在源数据中去掉前进量，只移动镜头不算改好。","交两行规格，写清画布格和引擎厘米间没有默认换算。","片段、帧率、循环长、净位移","Walk_Fwd、24、24帧、120格"],["少存几个点，腰会偏多远（Key Reduction）","","试把每一帧都存下来的轨迹改成隔几帧存一次。省下了多少点，换来了多大误差？","选停步，固定平滑插值。抽样间隔改成 1、4、8，看腰点的线性重建和最大误差帧。回到那一帧查是否丢了下沉。","F0 到 F48 每隔 4 帧存一次，连首尾共 13 点。只知道点数，不能直接推出引擎压缩后文件的字节数。","交点数和腰点误差。鞋底要另查，实机再记压缩方案、字节数和播放耗时。","间隔、原点数、保留数、检查","4、49、13、腰点"],["区分脚滑、悬空和穿地（Foot Contact）","","脚在接触期左右挪动和脚底钻进地面是两类问题。先确定地面 Y，再看符号。","选行走，给左脚加 18 格滑移，垂直偏差保持 0。再把滑移归零，垂直偏差改到 6。两次都查 F0 到 F12。","这里 Y 向下增大，脚点低于地线 6 格属于穿地。横向不动，仍可能有垂直问题。","交两条独立缺陷。标明区间，别把正常摆腿的离地报成错误。","帧段、横移、垂直偏差、判断","0到12、0、向下6、穿地"],["按原来的输入再跑一遍（Regression）","","一次修复让角色更快停住，也可能让跑步切换看起来发硬。重放同一串按键再判断。","固定输入分别用加速度 350 和 1350。对比松键后的滑行距离、归零耗时及跑转走时刻，再手动试一次提前松键。","相同的松键时刻下，加速度大的版本通常停得更快。角色整体前进是滑行，支撑脚相对地面挪动另测。","交两条固定输入和一条手动记录。说明哪些动作仍没覆盖，例如空中收到表演输入。","版本、加速度、松键秒、输入类型","A、350、1、固定"],["把动作源件和播放证据分开交（Handoff）","","下一位同学只拿到一段视频，想把接触推迟三帧却改不了。可编辑的设置应该放在哪儿？","另存停步工程和逐帧表。新开一组材料，读回设置，定位接触帧。再导出与设置同名的图。","JSON 让人复原预演，CSV 用来查某一帧。实际交接还得有制作软件源件、骨架版本和导入说明。","交读回前后对照。注明依赖、可用范围和哪些文件能继续编辑。","文件、内容、接手操作、验证","停步工程、预演参数、读回、定位36帧"],["给动作拆解片排三个镜头（Breakdown Reel）","","招聘方先要看动作本身，再看你改了什么。假如只给十五秒，你会在哪一帧按暂停？","先排固定机位原速，再排 F12 到 F15 的支撑变化，最后放一组改脚滑的同帧对照。每段只留一个标签。","先看完整停步，再放大前脚落地。最后一屏把 18 格变成 0 的证据和改动项放在一起。","交三镜分镜和源图。静音复看一遍，确认能分清角色动作与讲解标记。","顺序、镜头、停帧、要点","2、脚部近景、15、承重"],["把交互演示交给没看过的人（Playable Demo）","","给第一次打开的人一行说明，让他自己找到停步、显示延迟和复位。观察他在哪一步停住。","用材料里的播放、单步、改事件、复位做一轮。再在实机版加入走、跑、松键和取消。给每个输入写预期结果。","把通知改到 39，停在 36 看按钮。按三次下一帧，灯才亮。复位后再跑一次应该恢复同拍。","交预演操作卡和实机待测表。独自操作就写自查，别把预演写成引擎完成版。","起点、操作、预期、平台","36、下一帧三次、39亮、网页预演"],["用一次失败说明你改了什么（Iteration）","","回到第一课的脚印。你现在能用两张图，解释为什么角色明明停了，鞋还往前走吗？","并排行走 A、B，附接触区间和脚点轨迹。再给出固定输入松键距离，说明两次测试回答的问题有何区别。","我把支撑脚横移从 18 格修到 0，按键后的滑行没有因此消失。后者要检查移动逻辑和减速。","交一页案例。标出个人操作、示范程序的作用，以及仍需在真实角色和引擎中复测的部分。","现象、改动、证据、遗留","脚滑、修支撑期轨迹、横移18到0、实机待查"]],jd='https://herogames.jobs.feishu.cn/',jj='https://www.nowcoder.com/jobs/detail/460743',names=['第一次急停','从脚到手','关键帧和曲线','眼神与意图','待机与走跑','接触与恢复','切换动作','通知和位移','动作返修','演示与交接'],refs=[["动作岗位访谈 · 从预演到进引擎","https://cowlevel.net/article/2109229","成员先拍预演，再做正式动作。你会把哪四帧带去和策划商量？"],["Animation Mentor · 让节奏与姿势更清楚","https://www.animationmentor.com/blog/tutorial-push-your-animation-timing-posing/","主动作和跟随都在同一帧停下，看起来会有什么变化？"],["Animation Mentor · 基础步态","https://www.animationmentor.com/blog/tutorial-animating-human-walk-cycle/","先摆接触和经过，再去看身体的起伏，找出骨盆改变方向的时候。"],["Animation Mentor · 走出角色性格","https://www.animationmentor.com/blog/tutorial-animating-sneak-walk-cycle-with-personality/","观察左右不完全对称的手臂和头部。怎样让两个动作的主人看起来性格不同？"],["80 Level · 在 Maya 中检查脚滑","https://80.lv/articles/how-to-fix-foot-sliding-in-animation-using-maya","固定地面后，脚应该在哪一段时间保持不动？把摆腿的时段排除。"],["Emerald City Games · 动画测试 PDF","https://static1.squarespace.com/static/61aa504aa8449a5f71338378/t/61d5f3244f7ecc3ec083876a/1641411365659/Art-Test-Animation.pdf","读第 4 页的三段任务。哪些要求必须从角色本身看出来，不能靠镜头补？"],["Epic · 动作过渡规则","https://dev.epicgames.com/documentation/unreal-engine/transition-rules-in-unreal-engine","怎样进入下一个状态？过渡姿势又要混合多久？把这两项分开记录。"],["Epic · 动画通知","https://dev.epicgames.com/documentation/unreal-engine/animation-notifies-in-unreal-engine?lang=en-US","沿着时间轴找事件。动作过渡时，接收方怎样知道哪一段触发了它？"],["Epic · 动画压缩","https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-compression-in-unreal-engine","区分骨骼与曲线的压缩设置。抽样误差只是决定测试哪一帧的依据。"],["Epic · 动画调试记录","https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-insights-in-unreal-engine","把姿态异常发生时的状态和输入放回同一时间轴，给接手人留一个查找入口。"]],sources=[refs[0],refs[2],['腾讯云开发者社区 · 角色如何动起来','https://developer.cloud.tencent.com/article/1596284?from=15425&frompage=seopage','分开看动作播放和角色的世界位置。']],moreRefs={26:['Epic · 状态机','https://dev.epicgames.com/documentation/unreal-engine/state-machines-in-unreal-engine'],27:['Epic · 同步组','https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-sync-groups-in-unreal-engine'],29:['Epic · 动画蒙太奇','https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-montage-in-unreal-engine'],31:['Epic · 根运动','https://dev.epicgames.com/documentation/unreal-engine/root-motion-in-unreal-engine']},how=['打开停步按铃，先看第 6、12 和 15 帧。','固定接触帧，改手的回收量和布条延迟。','从阶梯预览切到平滑，读腕点每帧走了多远。','手不动，改视线起帧，看角色是否显得犹豫。','对照行走和跑步，找出支撑与腾空的区别。','选停步按铃，关闭发光提示，找手碰到按钮的第一帧。','读交接表，再用固定输入检查走、跑和松键。','设通知和显示两处时间看亮灯。位移试验切到行走。','用轨迹抽样表选出误差最大的一帧。','把参数、画面、逐帧数据分开交给同学。'],brief='先看作者怎样决定接触姿势，再查位置由谁驱动。';
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}

function dock239(){
 /* V156: procedural animation state machine for an original articulated character */
const A156={states:['Idle','Walk','Run','Jump','Fall','Land','Gesture'],labels:{Idle:'待机',Walk:'行走',Run:'奔跑',Jump:'起跳',Fall:'下落',Land:'落地',Gesture:'招手'},fields:[['walk','行走速度',60,180,5],['run','奔跑速度',140,360,10],['accel','加速度',100,1600,50],['jump','起跳速度',120,480,10],['gravity','重力',300,1600,50],['rate','动画播放倍率',.25,2.5,.05],['stride','步幅表现',10,75,1],['arm','摆臂幅度',0,65,1],['bob','身体起伏',0,20,1],['landTime','落地状态时长',.1,.8,.05],['gestureTime','招手状态时长',.5,3,.1]]};
function a156Preset(name='balanced'){let cfg={walk:110,run:240,accel:850,jump:330,gravity:850,rate:1,stride:36,arm:28,bob:6,landTime:.25,gestureTime:1.5,blend:true,rootMotion:false,autoLand:true,transition:{Idle:.18,Walk:.18,Run:.15,Jump:.08,Fall:.12,Land:.12,Gesture:.2},enabled:Object.fromEntries(A156.states.map(x=>[x,true]))};if(name==='snappy'){cfg.blend=false;cfg.accel=1500;cfg.transition=Object.fromEntries(A156.states.map(x=>[x,.03]))}if(name==='smooth'){cfg.accel=360;cfg.transition=Object.fromEntries(A156.states.map(x=>[x,.45]));cfg.bob=3}if(name==='stylized'){cfg.stride=65;cfg.arm=55;cfg.bob=14;cfg.rate=1.25}return cfg}
const a156Lerp=(a,b,t)=>a+(b-a)*t;
function a156Pose(st,t,c){let f=c.rate,phase=t*f*Math.PI*2,wa=Math.sin(phase*(st==='Run'?1.8:1.2)),wb=Math.sin(phase*(st==='Run'?1.8:1.2)+Math.PI),base={hips:0,torso:0,head:0,armL:9,armR:-9,elbowL:15,elbowR:15,legL:0,legR:0,kneeL:5,kneeR:5,bob:0};
 if(st==='Idle')return {...base,head:Math.sin(phase*.45)*2,bob:Math.sin(phase*.6)*c.bob*.35,armL:10+Math.sin(phase*.5)*3,armR:-10-Math.sin(phase*.5)*3};
 if(st==='Walk'||st==='Run'){let amp=c.stride*(st==='Run'?1.22:.68),arms=c.arm*(st==='Run'?1.2:.66);return {...base,torso:st==='Run'?13:5,head:st==='Run'?-5:-2,armL:wa*arms,armR:wb*arms,elbowL:st==='Run'?48:19,elbowR:st==='Run'?48:19,legL:wb*amp,legR:wa*amp,kneeL:Math.max(0,wa)*amp*.8+8,kneeR:Math.max(0,wb)*amp*.8+8,bob:Math.abs(wa)*c.bob}}
 if(st==='Jump')return {...base,torso:9,armL:-55,armR:-42,elbowL:24,elbowR:25,legL:-25,legR:30,kneeL:45,kneeR:32,bob:4};
 if(st==='Fall')return {...base,torso:4,armL:-30,armR:-45,legs:0,legL:16,legR:-16,kneeL:22,kneeR:20,bob:0};
 if(st==='Land'){let v=Math.max(0,1-t/c.landTime);return {...base,torso:22*v,armL:-20*v,armR:-20*v,legL:-28*v,legR:28*v,kneeL:70*v,kneeR:52*v,bob:-22*v}}
 if(st==='Gesture')return {...base,torso:-4,head:3,armL:13,armR:-145,elbowR:50+Math.sin(phase*2)*30,bob:2};
 return base
}
function a156Init(c){return {x:200,y:0,vx:0,vy:0,facing:1,ground:true,state:'Idle',age:0,time:0,blendAge:0,blendDur:0,fromPose:null,pose:a156Pose('Idle',0,c),logs:[],transitions:0,steps:0,jumps:0,landings:0,distance:0,weights:{Idle:1},preview:'',lastTo:'Idle'}}
function a156Mix(a,b,k){return Object.fromEntries(Object.keys(b).map(q=>[q,a156Lerp(a[q]??b[q],b[q],k)]))}
function a156Change(s,c,to){if(!c.enabled[to])to='Idle';if(s.state===to)return;s.fromPose={...s.pose};s.blendAge=0;s.blendDur=c.blend?c.transition[to]||0:0;s.prevState=s.state;s.logs.push({time:+s.time.toFixed(2),from:s.state,to});if(s.logs.length>80)s.logs.shift();s.state=to;s.lastTo=to;s.age=0;s.transitions++}
function a156Step(s,c,keys,dt){
 s.time+=dt;s.age+=dt;s.steps++;let dir=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),run=!!keys.shift;
 if(dir)s.facing=dir;let desired=dir*(run?c.run:c.walk)*(c.rootMotion?c.rate:1),delta=desired-s.vx;s.vx+=Math.sign(delta)*Math.min(Math.abs(delta),c.accel*dt);
 if(keys.jump&&s.ground){keys.jump=false;s.vy=c.jump;s.ground=false;s.jumps++;a156Change(s,c,'Jump')}
 let old=s.x;s.x=Math.max(32,Math.min(728,s.x+s.vx*dt));s.distance+=Math.abs(s.x-old);
 if(!s.ground){s.vy-=c.gravity*dt;s.y+=s.vy*dt;if(s.y<=0){s.y=0;s.vy=0;s.ground=true;s.landings++;if(c.autoLand)a156Change(s,c,'Land')}}
 if(s.preview){a156Change(s,c,s.preview)}else if(!s.ground)a156Change(s,c,s.vy>0?'Jump':'Fall');
 else if(s.state==='Land'&&s.age<c.landTime){}else if(keys.gesture){keys.gesture=false;a156Change(s,c,'Gesture')}else if(s.state==='Gesture'&&s.age<c.gestureTime&&!dir){}else a156Change(s,c,Math.abs(s.vx)<4?'Idle':Math.abs(s.vx)>c.walk*1.25?'Run':'Walk');
 let target=a156Pose(s.state,s.age,c);s.blendAge+=dt;let k=s.blendDur?Math.min(1,s.blendAge/s.blendDur):1;let eased=k*k*(3-2*k);s.pose=s.fromPose&&k<1?a156Mix(s.fromPose,target,eased):target;s.weights=k<1?{[s.prevState||'Idle']:1-eased,[s.state]:eased}:{[s.state]:1};
}

 function stop239(cfg){
 let s=a156Init(cfg),rows=[],x=0,stopped=null,entered=null,blended=null,hitWall=false;
 for(let n=1;n<=420;n++){
  let keys=n<=60?{d:true,shift:n>30}:{};
  a156Step(s,cfg,keys,1/60);
  if(n===60)x=s.x;
  if(s.x>=728)hitWall=true;
  if(n>60){
   if(s.vx===0&&stopped===null)stopped=n;
   if(s.state==='Idle'&&entered===null)entered=n;
   if(entered!==null&&s.state==='Idle'&&s.weights.Idle>=.999999&&blended===null)blended=n;
  }
  rows.push({step:n,input:n<=30?'D':n<=60?'Shift+D':'松开',state:s.state,x:+s.x.toFixed(4),speed:+s.vx.toFixed(4),idleWeight:+(s.weights.Idle||0).toFixed(5),legL:+s.pose.legL.toFixed(3)});
  if(n>=180&&stopped!==null&&blended!==null)break
 }
 return {s,rows,release:x,travel:s.x-x,stopped,entered,blended,hitWall}
}
function stopText239(t){return !t?'':(t.hitWall?'到达画布边缘，距离受限。':'')+'松键后 '+t.travel.toFixed(2)+' px，'+(t.stopped===null?'未停稳':((t.stopped-60)/60).toFixed(3)+' 秒归零')+'。待机进入 / 混合完成步骤 '+(t.entered??'—')+' / '+(t.blended??'—')+'。'}
function stopCSV239(t){return '\ufeff步骤,输入,状态,X,速度,待机权重,左腿角度\r\n'+t.rows.map(r=>Object.values(r).join(',')).join('\r\n')}

 const start={clip:'stop',interp:'smooth',pull:24,drag:3,look:24,slip:0,vertical:0,signal:36,delay:0,sample:4,accel:850,mix:.18};
 const limit=(n,a,b)=>Math.max(a,Math.min(b,n)),ease=t=>t*t*(3-2*t),lerp=(a,b,k)=>a+(b-a)*k,fmt=n=>+n.toFixed(3),end=d=>d.clip==='stop'?48:24;
 function sample(keys,f,kind){
  if(f<=keys[0][0])return keys[0][1];
  for(let i=1;i<keys.length;i++){
   let [t0,a]=keys[i-1],[t1,b]=keys[i];if(f<t1){let t=(f-t0)/(t1-t0);return lerp(a,b,kind==='hold'?0:kind==='late'?t*t:kind==='linear'?t:ease(t))}
  }
  return keys.at(-1)[1]
 }
 function pose(d,f){
  let t=f/24*Math.PI*2,x=300,y=250,tilt=0,left=[324,380],right=[272,380],hand=[352,255],far=[272,254],eye=0,phase='',sw=false;
  if(d.clip==='stop'){
   const k=arr=>sample(arr,f,d.interp),q=arr=>k([0,6,12,15,18,24,30,36,38,42,48].map((t,i)=>[t,arr[i]]));
   x=q([216,254,292,311,318,310,304,314,314,310,310]);y=q([250,240,247,265,257,250,253,247,247,250,250]);
   tilt=q([6,10,6,15,9,4,-4,12,12,5,3]);eye=ease(limit((f-d.look)/3,0,1));
   left=[k([[0,196],[6,248],[12,336],[48,336]]),k([[0,380],[6,344],[12,380],[48,380]])];
   right=[k([[0,256],[15,256],[18,272],[24,286],[48,286]]),k([[0,380],[15,380],[18,359],[24,380],[48,380]])];
   hand=[q([263,300,347,360,364,358,358-d.pull,430,430,372,351]),q([242,219,215,230,229,244,227,200,200,218,251])];
   far=[q([178,224,254,263,271,286,280,261,261,277,288]),q([240,254,241,243,255,250,249,243,243,258,254])];
   phase=f===0?'出发':f<12?'迈步':f===12?'左脚接触':f<=15?'下沉':f<24?'收后脚':f<30?'看向按钮':f<36?'伸手':f<=38?'接触':'收手'
  }else if(d.clip==='idle'){
   y=250+3*Math.cos(t);hand=[337+3*Math.sin(t),y+8];far=[270,y+7];phase='等船'
  }else{
   sw=true;const run=d.clip==='run',speed=run?8:5,stay=run?8:12;
   x=190+speed*f;y=run?246+10*Math.sin(t*2):248+6*Math.sin(t*2);tilt=run?12:5;
   function foot(shift){
    let u=f-shift,cycle=Math.floor(u/24),v=u-cycle*24,home=190+speed*(shift+stay/2+cycle*24),k=limit((v-stay)/(24-stay),0,1);
    return [home+speed*24*ease(k)+(shift?0:d.slip*(v<=stay?v/stay:1-k)),380-(run?46:26)*Math.sin(k*Math.PI)+(shift?0:d.vertical)]
   }
   left=foot(0);right=foot(12);
   hand=[x+12-46*Math.cos(t),y-10-15*Math.abs(Math.cos(t))];far=[x+8+42*Math.cos(t),y-14-15*Math.abs(Math.cos(t))];
   phase=left[1]<379.99&&right[1]<379.99?'双脚离地':run?'跑步':['接触','下沉','经过','抬高'][Math.floor(f%12/3)]
  }
  let chest=[x+tilt,y-79],head=[x+tilt*1.4+eye*5,y-110];
  let light=d.clip==='stop'&&f>=d.signal+d.delay&&f<d.signal+d.delay+7;
  return {f,x,y,tilt,left,right,hand,far,eye,phase,head,chest,light,sw}
 }
 function rows(d){
  let a=Array.from({length:end(d)+1},(_,i)=>pose(d,i)),r=a.filter(p=>p.f%d.sample===0||p.f===end(d));
  let sx=r.map(p=>[p.f,p.x]),sy=r.map(p=>[p.f,p.y]);
  for(let p of a){p.error=Math.hypot(p.x-sample(sx,p.f,'linear'),p.y-sample(sy,p.f,'linear'))}
  let stop=d.clip==='stop',from=stop?12:0,to=d.clip==='run'?8:d.clip==='walk'?12:end(d),support=a.slice(from,to+1);
  return {a,count:r.length,worst:a.reduce((p,q)=>q.error>p.error?q:p),dx:a.at(-1).x-a[0].x,from,to,slide:Math.max(...support.map(p=>Math.abs(p.left[0]-support[0].left[0]))),height:fmt(support[0].left[1]-380)}
 }
 function frameCSV(d){let {a}=rows(d);return '\ufeff帧,秒,腰X,腰Y,左脚X,左脚Y,右脚X,右脚Y,手X,手Y,眼神进度,亮灯,腰点误差,动作\r\n'+a.map(p=>[p.f,fmt(p.f/24),...[p.x,p.y,...p.left,...p.right,...p.hand,p.eye].map(fmt),+p.light,fmt(p.error),p.phase].join(',')).join('\r\n')}
 function trial(d){let c=a156Preset();c.accel=d.accel;c.transition.Idle=d.mix;return stop239(c)}
 return {start,end,rows,frameCSV,trial,log:stopCSV239,summary:stopText239,fmt}
}
function stage239(){
 const api=dock239(),$=k=>document.getElementById(k),keys=Object.keys(api.start),set=(k,t)=>$(k).textContent=t,fmt=api.fmt,xy=p=>p.map(fmt).join(' / ');
 let d={...api.start},a,tab,tr,f=0,run=false,slots={},tickId;
 const line=(c,p,q,col,w=2)=>{c.beginPath();c.lineWidth=w;c.lineCap='round';c.strokeStyle=col;c.moveTo(...p);c.lineTo(...q);c.stroke()},dot=(c,p,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(...p,r,0,Math.PI*2);c.fill()};
 function elbow(p,q,length,sign){let u=q[0]-p[0],v=q[1]-p[1],r=Math.hypot(u,v)||1,z=Math.sqrt(Math.max(0,length*length-r*r/4))*sign/r;return [(p[0]+q[0])/2-v*z,(p[1]+q[1])/2+u*z]}
 function draw(){
  let p=a[f],c=$('view').getContext('2d'),mask=$('sil').checked,world=!$('follow').checked,cam=world?0:300-p.x,L=mask?'#06121e':'#146bad',R=mask?'#06121e':'#ce561d',coat=mask?'#06121e':'#173a4d',dark='#081e31',gold='#f69932';
  c.fillStyle='#d6e4e4';c.fillRect(0,0,620,446);c.save();c.translate(cam,0);
  if(!mask){
   c.fillStyle='#b5d1d5';c.fillRect(-400,288,1400,95);
   c.fillStyle='#95b3bf';c.beginPath();c.moveTo(21,268);c.lineTo(149,268);c.lineTo(129,286);c.lineTo(48,286);c.fill();c.fillRect(56,244,61,24);
   for(let i=0;i<4;i++)c.fillRect(48+i*96,328,18,55);
   if(d.clip==='stop'){c.fillStyle='#637a80';c.fillRect(452,146,28,235);c.fillStyle='#344a57';c.fillRect(449,148,35,8)}
  }
  line(c,[-450,380],[1100,380],dark,3);
  for(let k=-300;k<1000;k+=20)line(c,[k,381],[k,k%100?388:396],'#50717e');
  if(d.clip==='stop'){
   let lit=p.light&&$('lamp').checked;
   c.fillStyle=lit?gold:'#476477';c.fillRect(430,182,40,36);dot(c,[430,200],lit?14:18,lit?'#ffe383':'#ad4532');if(lit)dot(c,[465,130],15,'#ffbc2e')
  }
  if($('track').checked)for(let q of a){dot(c,[q.x,q.y],2,'#49737b');dot(c,q.left,2,'#1675bc');dot(c,q.hand,1.8,'#d57246')}
  let hip=[p.x,p.y],joint=(u,v,len,sign,col,w)=>{let b=elbow(u,v,len,sign);line(c,u,b,col,w);line(c,b,v,col,w*.83);dot(c,b,w*.55,col)};
  for(let [end,color] of [[p.right,R],[p.left,L]]){let ankle=[end[0],end[1]-9];joint(hip,ankle,74,-1,color,19);line(c,[end[0]-4,end[1]-6],[end[0]+16,end[1]-6],color,12)}
  joint(p.chest,p.far,59,1,R,14);line(c,hip,p.chest,coat,39);line(c,[p.x-15,p.y],[p.x+15,p.y],mask?coat:gold,7);
  line(c,p.chest,p.head,coat,15);dot(c,p.head,22,mask?coat:'#eba76a');
  let [hx,hy]=p.head;c.fillStyle=coat;c.fillRect(hx-24,hy-19,45,16);line(c,[hx-12,hy-6],[hx+29,hy-6],mask?coat:gold,6);
  if(!mask){dot(c,[hx+12,hy+4],3,dark);if(d.clip==='stop')line(c,[hx+18,hy+4],[hx+54,hy+30+(Math.min(60,Math.max(0,54*(200-hy)/(430-hx)))-30)*p.eye],'#476477',2)}
  joint(p.chest,p.hand,59,1,L,16);
  let prev=a[Math.max(0,f-d.drag)].hand,tail=[prev[0]-14,prev[1]+30];
  line(c,p.hand,tail,mask?coat:'#d94d38',6);dot(c,p.hand,10,mask?coat:'#f3b775');
  if(!mask){dot(c,hip,4,'white');dot(c,p.left,4,L);dot(c,p.right,4,R)}
  c.restore();c.fillStyle=dark;c.font='bold 20px system-ui';c.fillText('F'+f+'   '+p.phase,18,32);c.font='15px system-ui';c.fillText((world?'世界视图':'原地视图 · 跟随')+'    24 fps    Y ↓',18,55);c.fillText('码头 / 地面 Y = 380',18,424);
  let mini=$('small').getContext('2d');mini.drawImage($('view'),0,0,155,112);
  let z=$('curve').getContext('2d');z.fillStyle='#122534';z.fillRect(0,0,620,118);let tx=i=>18+584*i/(a.length-1);
  for(let i=1;i<a.length;i++)for(let [key,col] of [['y','#ffa458'],['hand','#77d5ff']]){let y=q=>key==='y'?48+1.75*(q.y-250):103-.23*(q.hand[0]-150);line(z,[tx(i-1),y(a[i-1])],[tx(i),y(a[i])],col,2.2)}
  line(z,[tx(f),5],[tx(f),114],'#fff');
  $('frame').value=f;set('frameN','F'+f+' / '+(a.length-1)+' · '+fmt(f/24)+' s');
  set('read','腰 '+xy(hip)+'　手 '+xy(p.hand)+'　条尾 '+xy(tail));set('legs','左脚 '+xy(p.left)+'　右脚 '+xy(p.right));
  set('cue',d.clip==='stop'?'接触 F36 · 通知 F'+d.signal+' · 亮灯 F'+(d.signal+d.delay)+' · '+($('lamp').checked?(p.light?'亮':'暗'):'反馈关闭'):'本段根位移 '+fmt(tab.dx)+' 格。F24 只作接缝检查。');
  set('error','保留 '+tab.count+' / '+a.length+' 点 · 腰点最大误差 '+fmt(tab.worst.error)+' 格，F'+tab.worst.f+'。当前帧误差 '+fmt(p.error));
  set('foot','左脚支撑 F'+tab.from+'–'+tab.to+' · 最大横移 '+fmt(tab.slide)+' 格 · 起始 Y 偏差 '+tab.height+' 格。')
 }
 function stop(){cancelAnimationFrame(tickId);run=false;set('play','播放 ▶')}
 function seek(n){stop();f=Math.min(a.length-1,Math.max(0,n));draw()}
 function refresh(){
  stop();tab=api.rows(d);a=tab.a;f=Math.min(a.length-1,f);$('frame').max=a.length-1;
  for(let b of document.querySelectorAll("[data-f]"))b.disabled=+b.dataset.f>=a.length;for(let k of keys){$(k).value=d[k];if($(k+'N'))set(k+'N',d[k]);$(k).disabled=(['pull','look','interp','signal','delay'].includes(k)&&d.clip!=='stop')||(['slip','vertical'].includes(k)&&!['walk','run'].includes(d.clip))}
  tr=api.trial(d);set('result',api.summary(tr));$('events').innerHTML=tr.s.logs.map(r=>'<li>'+r.time+' s　'+r.from+' → '+r.to+'</li>').join('');draw()
 }
 for(let k of keys)$(k).oninput=()=>{d[k]=typeof api.start[k]==='string'?$(k).value:+$(k).value;if(k==='clip')f=0;refresh()};
 for(let k of ['sil','lamp','track','follow'])$(k).onchange=draw;
 $('frame').oninput=()=>seek(+$('frame').value);$('prev').onclick=()=>seek(f-1);$('next').onclick=()=>seek(f+1);
 $('reset').onclick=()=>{d={...api.start};f=0;for(let k of ['sil','track','follow'])$(k).checked=false;$('lamp').checked=true;$('speed').value='1';refresh()};
 $('play').onclick=()=>{if(run)return stop();if(f>=a.length-1)f=0;run=true;set('play','暂停');let t=performance.now(),base=f;
 function update(now){let next=base+Math.floor(Math.max(0,now-t)*.024*(+$('speed').value));if(d.clip==='stop'&&next>=48){seek(48);return}f=next%24;if(d.clip==='stop')f=next;draw();tickId=requestAnimationFrame(update)}
 tickId=requestAnimationFrame(update)};
 $('speed').onchange=stop;
 for(let b of document.querySelectorAll('[data-f]'))b.onclick=()=>seek(+b.dataset.f);
 $('worst').onclick=()=>seek(tab.worst.f);
 for(let k of ['A','B']){
  $('store'+k).onclick=()=>{stop();slots[k]={d:{...d},f};$('back'+k).disabled=false;set('slot'+k,$('clip').selectedOptions[0].text+' F'+f+' · 腰 '+xy([a[f].x,a[f].y])+' · 手 '+xy(a[f].hand)+' · 横移 '+fmt(tab.slide)+' · '+api.summary(tr))};
  $('back'+k).onclick=()=>{d={...slots[k].d};f=slots[k].f;refresh()}
 }
 function save(name,v){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([v]));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
 $('save').onclick=()=>save('渡船.json',JSON.stringify({id:'ferry239',d,f},null,2));
 $('file').onchange=async e=>{try{let x=JSON.parse(await e.target.files[0].text());if(x.id!=='ferry239'||!keys.every(k=>{let el=$(k),v=x.d[k];return typeof api.start[k]==='string'?[...el.options].some(o=>o.value===v):Number.isFinite(v)&&v>=+el.min&&v<=+el.max&&(k==='mix'||Number.isInteger(v))})||!Number.isInteger(x.f)||x.f<0||x.f>api.end(x.d))throw Error();d=Object.fromEntries(keys.map(k=>[k,x.d[k]]));f=x.f;refresh();set('info','已读回渡船工程')}catch{set('info','未导入。请选择从这里另存的渡船工程。')}e.target.value=''};
 $('photo').onclick=()=>{stop();$('view').toBlob(b=>save(d.clip+'-F'+f+'.png',b))};$('csv').onclick=()=>save(d.clip+(d.slip?'-slip'+d.slip:'')+'-frames.csv',api.frameCSV(d));$('trace').onclick=()=>save('stop-steps-'+d.accel+'.csv',api.log(tr));refresh()
}
function page(g){
 const range=(id,n,min,max,step=1)=>'<label>'+n+' <output id="'+id+'N"></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" id="'+id+'"></label>',select=(id,n,v)=>'<label>'+n+'<select id="'+id+'">'+Object.entries(v).map(([k,t])=>'<option value="'+k+'">'+t+'</option>').join('')+'</select></label>';
 return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>末班渡船 · ${names[g]}</title>
<style>*{box-sizing:border-box}body{background:#10151b;color:#e8eef4;font:16px/1.65 system-ui;margin:0 auto;max-width:1080px;padding:clamp(12px,3vw,26px);overflow-wrap:anywhere}h1{font-size:clamp(22px,4vw,34px)}h1,h2,summary,b,a,output{color:#ffbe80}button,select,input{font:inherit;padding:6px 9px;background:#213348;border:1px solid #57748a;color:white;border-radius:7px;max-width:100%;margin:4px 0;accent-color:orange}input:not([type=checkbox]),select{display:block;width:100%}button,summary{cursor:pointer}button:disabled,input:disabled{opacity:.4}button:hover,button:focus-visible,#play{background:#953e17}canvas{display:block;width:100%;border-radius:10px}#small{width:155px;max-width:100%;margin:10px auto}section,details{padding:12px 16px;background:#1b2531;border-radius:12px;margin:10px 0}.grid,.cols{display:grid;gap:16px;grid-template-columns:minmax(0,2fr) minmax(224px,1fr)}.cols{grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr))}label{display:block}p{margin:8px 0}output{float:right}#legs,#read,#foot,#error,#result{color:#b5e8ff;font-variant-numeric:tabular-nums}nav a{margin-right:1em}h2{font-size:19px}.checks label{display:inline-block;padding-right:12px}aside{align-self:start}small{color:#c7cfda} @media(max-width:710px){.grid{grid-template-columns:minmax(0,1fr)}section,details{padding:10px}} </style>
<body><small>GAME CAREER LAB　/　动画　${pad(g+1)}</small><h1>末班渡船 · ${names[g]}</h1><p>${how[g]}</p>
<nav><a href="#action">逐帧观察</a><a href="#edit">动作参数</a><a href="#stepTest">固定输入</a><a href="#compare">两版对照</a></nav>
${data.slice(4*g,4*g+4).map(([t,,begin,op,model,check],i)=>'<details '+(!i?'open':'')+'><summary>'+pad(g*4+i+1)+' · '+t+'</summary><p>'+begin+'</p><p>'+op+'</p><p><b>交之前</b>　'+check+'</p><details><summary>看完再核对</summary>'+model+'</details></details>').join('')}
<section id="action"><div class="grid"><div><div class="cols">${select('clip','动作',{stop:'停步按铃',idle:'待机',walk:'行走',run:'跑步'})}${select('speed','播放倍率',{'1':'原速','0.25':'四分之一速','0.5':'半速','2':'两倍速'})}</div>
<canvas id="view" width="620" height="446" aria-label="码头引导员动作预演"></canvas>
<button id="play">播放 ▶</button> <button id="prev">上一帧</button> <button id="next">下一帧</button> <button id="reset">复位</button> <button id="photo">存图</button>
<label>时间轴 <output id="frameN"></output><input id="frame" type="range" step="1" min="0" max="48"></label>
${[0,6,12,15,18,24,30,36,39,48].map(f=>'<button data-f="'+f+'">F'+f+'</button>').join(' ')}
<p id="read"></p><p id="legs"></p><p id="cue"></p><canvas width="620" height="118" id="curve" aria-label="腰点与腕点变化"></canvas>
<small>橙线看腰 Y，蓝线看手 X。两条线分别缩放，比较节拍。纵轴数值请看上方读数。原始数据用「导出逐帧表」。</small>
<div class="checks"><label><input type="checkbox" id="sil">纯剪影</label><label><input type="checkbox" id="track">轨迹</label><label><input type="checkbox" id="follow">原地视图</label><label><input type="checkbox" id="lamp" checked>按铃反馈</label></div><p>按蓝左、橙右认腿。原地视图只移动镜头，数字始终按世界坐标读。坐标原点在左上，向下为正。动作均为原创教学预演。</p></div>
<aside id="edit"><h2>停步按铃</h2>${select('interp','姿态间的插值',{smooth:'平滑',linear:'线性',hold:'阶梯',late:'后段加速'})}${range('pull','手的回收量',0,36)}${range('drag','布条延迟（帧）',0,8)}${range('look','视线起帧',15,31)}${range('signal','通知帧',30,42)}${range('delay','显示延迟（帧）',0,6)}
<h2>走跑 · 左脚</h2>${range('slip','支撑期横移（格）',0,30)}${range('vertical','脚底 Y 偏差',-12,12)}<p id="foot"></p>
<h2>游戏机位缩略</h2><canvas id="small" width="155" height="112"></canvas><small>缩至原画布四分之一。切剪影，检查手和身体能否分开。</small></aside></div>
</section><section><h2>轨迹抽样 · 比较腰点位置</h2>${range('sample','每隔几帧保留一点',1,12)}<p id="error"></p><button id="worst">定位最大误差帧</button> <button id="csv">导出逐帧表</button><p>固定保留首尾，两点之间按直线重建，量同帧的平面距离。引擎压缩后的体积另测。</p></section>
<section id="stepTest"><h2>急停 · 固定输入逐步表</h2><p>独立算一段键盘输入，每秒 60 步。前 30 步向右，后 30 步向右跑，接着松开。走速 110，跑速 240。减速和加速共用一个数。这里改的是移动逻辑，上方动画的步态不会跟着变。</p><div class="cols">${range('accel','加速度（格 / 秒²）',100,1600,50)}${range('mix','进入待机的混合秒数',0,1,.01)}</div><p id="result"></p><ol id="events"></ol><button id="trace">导出逐步记录</button></section>
<section id="compare"><h2>对照与保存</h2><div class="cols">${['A','B'].map(k=>'<div><button id="store'+k+'">存 '+k+'</button> <button id="back'+k+'" disabled>恢复 '+k+'</button><p id="slot'+k+'"></p></div>').join('')}</div><p>切换材料组之前，另存当前帧与动作参数。对照槽、播放倍率和显示开关不随工程保存。画面另用「存图」。</p><button id="save">另存渡船工程</button><label>读回渡船 JSON<input type="file" accept=".json" id="file"></label><p role="status" id="info"></p></section>
<script>${dock239.toString()}\n(${stage239.toString()})();</script></body></html>`
}
async function pack(g){
 let api=dock239(),o={'先读我.html':page(g),'交接表.csv':csv([['片段','骨架代号','帧率','区间','循环','根位移格','复核'],['Idle','Dock',24,'0到24','是',0,'24只校验'],['Walk','Dock',24,'0到24','是',120,'落脚'],['Run','Dock',24,'0到24','是',192,'腾空'],['Bell','Dock',24,'0到48','否',94,'36接触']]),'混合与分段.csv':csv([['类别','条件','输入或时段','结果'],['一维混合','走',110,'跑权重0'],['一维混合','中点',175,'请计算'],['一维混合','跑',240,'跑权重1'],['按铃','准备','24到35','可取消'],['按铃','接触','36到38','只发一次'],['按铃','收手','39到48','不重发']]),'阅读来源.csv':csv([['资料','原文','观察'],refs[g],...sources.filter(x=>x!==refs[g]),...Object.entries(moreRefs).filter(([k])=>((+k-1)>>2)===g).map(([k,[t,u]])=>[t,u,'第'+k+'课'])]),'默认动作.csv':api.frameCSV(api.start),'急停输入.csv':api.log(api.trial(api.start))};
 for(let n=4*g+1;n<=4*g+4;n++)o[pad(n)+'-练习.csv']=sheet(n);return o}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 an239'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
[data-v40-key^="2|动画|"][data-v38-jump],[data-v40-key^="2|动画|"][data-v38-jump] span{white-space:normal!important;min-width:0!important;max-width:100%!important;line-height:1.5;overflow-wrap:anywhere;height:auto!important}
.an239-kit,.an239-steps,.an239{scroll-margin-top:160px;overflow-wrap:anywhere}
.an239-kit summary,.an239-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.an239-kit summary:after,.an239-steps summary:after{content:' ＋'}
.an239-kit details[open]>summary:after,.an239-steps details[open]>summary:after{content:' －'}
.an239 a,.an239-kit a,.an239-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.an239-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.an239-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.an239-kit details{margin:7px 0}.an239-kit p{margin:6px 0}.an239-kit button{white-space:normal}
.an239-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.an239-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.an239-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
#a156-compare div,#a173-compare div{min-width:0;overflow-wrap:anywhere}
#a156-compare p,#a173-compare p{font-size:14px;line-height:1.65}
#a156-compare img,#a173-compare img{width:100%;max-width:100%}
#a156-metrics span,#a173-stats span{min-width:0;overflow-wrap:anywhere}
.an239-pairs{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))}.an239-pairs img{display:block;width:100%}.an239-pairs p{margin:4px 0}#a173-note,#a156-note{width:100%;box-sizing:border-box}.an239-pad textarea,.an239-pad input{width:100%;max-width:100%;box-sizing:border-box}.an239-pad textarea{background:#142534;color:#fff;padding:8px;min-height:76px}.an239-pad{overflow-wrap:anywhere;padding:10px 0;line-height:1.6}
@media(max-width:860px){.a156-lab :has(>#a156-compare)>*,.a173-lab :has(>#a173-compare)>*{grid-column:1/-1!important;min-width:0}
#a156-compare,#a173-compare{display:grid;width:100%;grid-template-columns:1fr!important}
#a156-note,#a173-note{width:100%}}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">英雄游戏 · 招聘入口 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>末班渡船 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，按本课步骤试一次，再填「'+pad(n)+'-练习.csv」。</p><details '+(n===1?'open':'')+'><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>保存渡船工程，下组在「先读我」中读回。它只保留最后一组参数，A 和 B 请分别另存。软件交付另做。</p></details>','study225 material225 an239-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-末班渡船-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 脚已经落地，人停住了吗？':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>先用半小时读岗位说明，看看'+job+'的动作设计方向。半小时熟悉播放和单步。一小时标脚落地，一小时找身体最低点，最后一小时画四个姿势。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 an239-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"动画师负责哪几个动作？先从一脚停稳开始。"],[18,"实习岗位的移动动作能用什么证明？"],[2,"你能在画面上标出承担重量的那一帧吗？"],[24,"你更想做游戏动作，还是镜头演出？"],[4,"同样是快，指起手快还是响应快？"],[21,"按铃可以分成哪三个动作阶段？"],[29,"按到一半取消，还应该响吗？"],[30,"反馈早到三帧，玩家会怎么读？"],[3,"正式制作前先交哪四个姿势？"],[9,"先用阶梯播放核对节奏。"],[25,"让一个动作从场景走到引擎。"],[33,"怎样定义能接回开头的片段？"],[29,"手、按钮和事件分别归谁管？"],[25,"一秒钟的动作被错读成多长？"],[37,"参数和演示图，哪份能继续改？"],[30,"写给程序的通知表需要哪几列？"],[6,"只改回收距离，保持按铃的时刻。"],[24,"别说动作名，请同学描述看见了什么。"],[34,"少存了几个点？占全部点的多少？"],[20,"哪一段能支持脚不滑了这个判断？"],[38,"用哪段镜头说明动作贡献？"],[40,"把一次失败剪成能复查的对照。"],[18,"限时标一次行走循环。"],[28,"解释松键后还在走的原因。"],[14,"从姿态读出犹豫或急切。"],[8,"把身体和手臂的空隙留出来。"],[24,"把亮灯关掉，动作还能读清吗？"],[16,"怎样按反馈调整角色的停顿？"],[23,"手、布条和软垫怎样分开动？"],[33,"帧率、单位和根位移归谁填？"],[31,"角色走了两遍，从哪里找原因？"],[34,"少存关键点，体积一定会等比缩小吗？"]];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.an239=n;set('.v40-lesson-head h2',title);intro(el,n);
 if(goal){let jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(n===1&&legacy){let x=make('<details><summary>另存旧版停步四帧静态练习</summary></details>');q('details',x).append(legacy);q('.an239-kit',el)?.append(x)}
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(moreRefs[n]?'　<a target="_blank" rel="noopener" href="'+moreRefs[n][1]+'">'+moreRefs[n][0]+' ↗</a>':'')+(n===1||n===40?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 let speak=["想看脚，就别急着跟镜头走。把地面当成尺，先按住一处看。脚底一旦离开那条线，身体总得有另一处接住它。","同一动作能标出不同的拍子。音效同学关心鞋底碰地的瞬间，动画师还要往后看，确认膝盖有没有把重量接下来。","一张姿势能交代方向，两张才能交代变化。把前后两张叠起来，找出动作转折最大的部位。要是两张几乎重合，可以试着省掉一张。","先交代观众能看见的结果。把「反应要快」改成「手碰到按钮时就亮」，动画、程序和特效才有同一帧可查。","走路时身体可以暂时越过支撑范围，下一脚会接住它。停下来就得收回这段前冲。先找脚落在哪，再问骨盆还往前走了多少。","动作方向发生反转的地方最容易读出意图。伸手前轻轻向回收，会让下一段更清楚。动作幅度还得配合物件的重量。","看腕点时，把布条想成另一个表演者。它被拖着走，停下的节拍也可以稍晚。逐帧看清这点差异，才知道需要几帧延迟。","复杂的服饰会遮住四肢的边界。把人物涂成一整块，手肘和腰之间的小三角就成了判断弯曲方向的线索。","阶梯预览让关键姿势一直留到下一张出现。它有点像翻连环画，能帮你先检查选了哪几张，再决定如何从一张过渡到另一张。","画曲线时把时间放在横轴。相同的时间跨度里，位置差越大，平均速率越高。若腰点在最低处还沿原方向加速，就要找找下一帧发生了什么。","时长决定动作什么时候完成，间距决定过程看上去有多急。同样的六帧，前三帧已经走完大半，后面就会像在小心靠近。","慢放适合找出脚离地一格这样的小问题。是否有力量感，最后还得回到原来的播放速度，连着动作发生前的几帧一起看。","人物看到什么，决定了观众是否能跟上他的选择。先让目光落到一个具体位置，再看手的动作有没有给出合理回应。","同样的手势，配上低头或抬头就会变味。做比较时先保留手的位置，调整视线，把身体其他部位留到下一轮。","看向某处也需要时间。标两道竖线，一道表示开始转向，一道表示视线已经稳定。两者之间的时长和停留时长不要混在一起。","读者说「像在等什么」，先问他是哪一刻这样想。把这句话贴在相应帧的旁边，下一次改动才有明确的起点。","循环的接缝可以藏在一次呼吸里。把末段和开头接起来看，检查胸口有没有突然反向，或平白多停了一拍。","先跟着一只脚走完一圈，再看另一只脚。两只脚分别处在支撑和摆动的哪一段，比急着画手臂更容易解释身体的起伏。","腾空时身体仍在移动。落脚前若让腿瞬间伸直，下一帧又猛地弯回去，脚步会显得发硬。把接触前后各两帧并排放好。","判断脚滑需要一个不动的参照。先固定地面，再去查脚。角色跟随镜头里，地面本来就在向后退。","动作表现和判定窗口可以有不同长度。手压住按钮三帧，反馈只需响一次。先把规则写成两行，确认触发后由谁负责复位。","接触那一刻，主动方和被碰到的物体要在同一个地方。先看空间对不对，再看时间。改灯光无法修复悬空的手掌。","回弹交代按钮受到了力，收手交代角色结束了动作。两条轨迹有各自的节奏。把它们分开看，才容易发现晚到的一拍。","观众第一次看时还不知道答案。若先告诉他按钮在哪，后面的试读就只能说明他会照着提示去找。","片段的起点决定角色从什么姿势接进来，终点决定能否无缝返回。截取时多保留一帧用于比较，导入后再看播放范围。","松开按键只说明目标速度变了。当前速度、动画状态和画面里的姿势各有自己的变化过程，最好把三条记录放在一起读。","把两段脚步错开半拍再混合，最容易看出问题。一个膝盖刚抬起就被另一段里的伸直姿势拉回，脚步会变得含混。","过渡混合能把手臂接顺，不能替角色刹车。如果脚下那段路变长了，先核对起始速度和减速参数，再调整姿势。","接入一次性动作之前，先问下半身还要不要走。全身停下和仅上身按铃，对插槽和分层的要求不同。","一次接触可能同时需要音效、亮灯和交互确认。让三位接手人对着同一帧说清楚各自收到的信号，避免重复播放。","看起来都在往前走的两条片段，根轨迹可能完全不同。把地面固定，单独描出根的位置，再查程序有没有额外施加移动。","给反馈拆出一段等待时间，你就能复现通知准时、亮灯迟到的情形。修复时先找延迟发生在哪一段。","交接表只有「24」还不够。它可能是每秒帧数、采样总数，也可能是结束帧。把字段和单位一起写出来。","动作变化越急，删去中间点的代价通常越大。把最大误差帧和关键姿势对齐，先检查压缩是否削弱了下沉。","一只脚可以水平不动，却陷进地里。给两类偏差分栏，返修时才能决定该改水平轨迹、脚底高度还是整段角色位置。","手动松键时相差一两帧很常见。先交给固定输入重复跑，再用手试，这样既能比较数据，也能知道实际操作是否顺手。","下次接手的人最先需要的是能打开的那份文件。让他不看视频也能找到原动作、当前参数和改动位置。","先把成片给观众看，接着回到影响最明显的那一帧。画面里每多一条辅助线，都应该能回答一个具体问题。","你知道下一步点什么，第一次看的人未必知道。观察他会在哪里停手，尤其留意找不到播放、复位和错误提示的时刻。","保留一个尚未解决的问题会让案例更完整。读者既看见你改动的效果，也能知道它在哪些条件下还没有验证。"][n-1];
 set('.v53-case-heading h4','真实游戏案例 · '+title.split('（')[0]);set('.gcl57-opening',speak);
 let core=q('.gcl57-core',el);if(core&&!q('.gcl57-opening',el))core.before(make('<p>'+speak+'</p>','an239'));
 if(n<25||n>32){for(let item of all('.gcl57-cite,.gcl57-reading-explanation',el))if(item.classList.contains('gcl57-reading-explanation')||item.querySelector('a[href*="unreal-engine"]'))item.remove()}
 if(n<40){let next=q('.gcl57-next',el);if(next)next.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 if(!guide)return;for(let p of all(':scope>p',guide))if(p.textContent.includes('完成后交付'))p.textContent='这次请先做　'+fields+'的记录。';
 set('h3','动手做 · '+title,guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=["包内预演支持逐帧与存图。自摄参考另记真实帧率，OBS 用来录屏。","用剪影、轨迹与缩略视图看身体和腕点。","用曲线图和逐帧表查间距，制作阶段在曲线编辑器复核。","改视线起帧，用同一机位重看两版。","先在世界视图读脚 X，再看原地视图。接触区间单列。","在停步按铃中关闭反馈，单独看手和软垫。","固定输入逐步表核对状态。引擎里用动画蓝图和混合空间复做。","用事件与显示滑杆查时差。UE 另测蒙太奇、通知和根运动。","逐帧表、抽样和急停日志用于复盘，压缩体积另用引擎记录。","JSON 保存预演设置，PNG 和 CSV 给人复查。正式演示另附工程。"][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 let submit=all(':scope>p',guide).find(p=>p.textContent.includes('提交文件'));
 let artifact=["四张观察图","节拍表","四格剪影","一页动画简报","骨盆轨迹图","回收量对照","手和布条路径","同尺度剪影","关键帧清单","三段速度算式","间距点列","两档回放记录","表演分镜","两版同帧图","视线时序","试读记录","待机接缝图","行走五格","腾空区间","脚滑对照表","三段帧表","接触图","反应时序","读图记录","片段交接表","条件图和日志","混合权重表","过渡样本","取消流程图","通知表","根位移预算","亮灯同步表","动作规格表","抽样误差表","两条缺陷","松键复测表","读回记录","三镜分镜","演示操作卡","一页修改说明"][n-1];
 set('.v40-lesson-head .gcl-output','先交　'+artifact);
 for(let p of all('p',el))if(p.textContent.startsWith('本课请完成「'))p.remove();
 for(let p of all('h4',guide))if(p.textContent.startsWith('完成后交付'))p.textContent=p.textContent.replace('完成后交付','制作阶段目标');
 if(submit){let old=submit.textContent.replace('提交文件：','');submit.textContent='先交　'+artifact+'，附本课练习表。';submit.after(make('<details><summary>用制作软件复做时再补交</summary><p>'+old+'。附版本和复验条件。预演、预测或模拟样本请分开标注。</p></details>','an239-pad'))}
 if(n===1)set(':scope>ul>li','圈出落脚、下沉两帧，注明参考来源和帧率。',guide);
 if(n===40)set(':scope>ul>li:last-child','标清文件来源、使用许可和自己负责的部分。',guide);
 if(n<40){let f=q('.v202-finish',guide);if(f)f.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 for(let b of all(':scope>button',guide))if(b.textContent.includes('CSV')||b.classList.contains('w222-save'))b.remove();
 set(':scope>.career-source','练习表第一行是字段，第二行是示例。空行从自己的观察开始。',guide);
 let b=make('<button class="secondary">下载本课练习表</button><button class="secondary">另存步骤与资料</button>','actions225');
 b.firstChild.onclick=()=>v40Download(new Blob([sheet(n)],{type:'text/csv;charset=utf-8'}),pad(n)+'-练习.csv');
 b.lastChild.onclick=()=>v40Download(new Blob([csv([['课题','起点','操作','示例','复核','先交'],[title,begin,op,model,check,artifact],refs[g].slice(0,2),['岗位实例',jd],...all('.w222-compare a',guide).map(a=>[a.textContent,a.href])])],{type:'text/csv;charset=utf-8'}),pad(n)+'-步骤与资料.csv');guide.append(b)
}
v40MountLecture=function(root,t,s,m,l,lab=''){
 const el=main(root,t,s,m,l,lab);if(!el||t.name!==role)return el;const n=m*4+l+1;
 if(s===2&&data[n-1])mount(el,n);
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《末班渡船》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周看懂一次急停</h3><span class="tag">从动画开始</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>动作设计实习会做什么？</h4><p>从待机切到行走，身体哪里先动？</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>圈出和移动有关的职责</small></li><li>'+link(1,data[0][0])+'<br><small>找到接触、承重和停稳</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时看岗位，半小时试逐帧。一小时认支撑脚，一小时看骨盆起伏，最后一小时画四格。':'试着标出脚落地的那一帧。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>隔天再看一次</h4><p>脚落地以后，身体又用了几帧才沉到最低点？</p><p>有独立修改记录后，再看'+link(40,'如何展示过程')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 末班渡船 →';let p=q('p',sel.parentElement);if(p)p.textContent='船快开了。引导员跑来按铃，哪只脚先站稳？';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#an239-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>从按铃练习到公开动画测试</b><p>先用软垫练接触和收势。Emerald City Games 原题要按指定资产做基础攻击、特殊攻击和一段移动循环。保留多视角、过程和耗时。检查动作本身，别用镜头或特效遮住接触。Ubisoft 的回忆只有工作地点沟通。</p>'+link(18,'行走')+'　'+link(21,'帧段')+'　'+link(38,'拆分演示'):'<b>四足巡检机器人怎样急停？</b><p>先给四只脚分别标支撑期，再画急停、转向与开门。面试时分开回答输入延迟和过渡穿插。10 小时模拟 Demo 留出一次相同输入复查。就业实战另做原创角色的待机、移动、攻击和过渡。</p>'+link(5,'重心')+'　'+link(20,'脚滑')+'　'+link(36,'复测'));
 x.id='an239-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.an239||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.an239='1';a.href=addr(1);a.textContent='试着找支撑脚 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='在停步按铃中，看看左脚落地和身体下沉相隔多久。'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#an239-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>按工作内容找动作设计实习</b><p>实习中的相邻方向有英雄游戏「游戏动作设计实习生 RD04」。站内记录列了待机、移动、技能和资产导入，适合拿来核对本课交付。'+job+'　校招的<a href="'+jj+'" target="_blank" rel="noopener">快手过场动画 ↗</a> 更关注演出与镜头。是否开放请查原页。</p><button type="button">切到实习</button>　'+link(18,'移动循环')+'　'+link(25,'导入'));d.id='an239-jd';list.before(d);q('button',d).onclick=()=>{let t=q('#v4-jd-tier');if(!t)return;let o=Array.from(t.options).find(x=>x.text==='实习');if(o){t.value=o.value;t.dispatchEvent(new Event('change',{bubbles:true}));list.scrollIntoView({block:'start'})}}};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>动画 · 末班渡船</summary><p>材料包里打开「先读我」，选停步按铃，先播一次。停在第 12 帧看蓝脚，再走三帧看腰带。逐帧表用于量时间。十组材料可读回同一份渡船 JSON，换组前先保存。</p><p>状态机实验可跑固定输入。只改加速度，跑两次后比较松键距离。去曲线实验选移动步态的 Root X，选 F12 设为 320 存 A，改为 280 存 B。点接触结果里的帧号查脚滑。实验记录和渡船预演各用自己的文件。</p>'+link(1,'去第一周 →')+'</details>'));
 if(name==='experiments'){
 let guide=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!guide)return;
 if(id==='animation-state')guide.innerHTML='<summary>第一步 · 松键后还会走多远？</summary><p>选基础。加速度 350 跑一次固定输入，写说明并记录 A。只改到 1350 再跑，记录 B。比较松键后的距离和速度归零耗时。自己按 D 再松键试一次。</p>';
 if(id==='animation-curves')guide.innerHTML='<summary>第一步 · 用接触区间查脚滑</summary><p>选移动步态、Root X 和第 12 帧关键点。把数值改为 320 保存 A，改回 280 保存 B。比较第一段左脚横移。点帧号看最坏的一帧，再检查最后一段左脚是否也改善了。</p>';
 }
};
v204LabManifest.a156Mount=['animation-state-v156-core.js?v=20261210-156','animation-state-ui-v239.js?v=239'];
v204LabManifest.a173Mount=['rig-controls-v171-core.js?v=20261210-171','animation-curves-core-v239.js?v=239','animation-curves-ui-v239.js?v=239'];
return {pack,data,addr,dock239}})();