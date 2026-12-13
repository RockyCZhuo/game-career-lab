const world236=(()=>{const role='地编',data=[["从入口看见塔，脚下的路就对了吗？","","你接手一张港口灰盒。游客从 A 进来，想经码头登上 D 看海。远处有塔，直奔塔去却会下水。先在图上找出两处要转弯的位置。","解压打开先读我。按东走到 B，再向南去 C，最后往东。碰到路坎就记下脚下坐标和下一个格子。先写清希望游客做什么。","我希望游客在坡道口转向码头。试走却在 (9,8) 停下，还没到能看见路牌的地方。先把这一步修通。","给关卡策划一行任务、一条固定路线和一个能重现的问题。保留失败的走法。","场景、玩家目标、固定路线、第一处受阻","观景道、经码头到高台、A-B-C-D、向东进 (10,8)"],["主路和绕行各要走多远","","沿方格数 A 到 D 的路程。B 以东有条绕去仓库的路，到了 F 还能回来吗？","连 B(16,8)、E(24,8)、F(24,28)、C(16,28)。给 B 到 C 的直路和绕路各标米数。先不走最后一段。","B 到 C 直走 20 米，经过 E 和 F 是 8＋20＋8 米。两条路差 16 米。","图上标明 C 到 D 沿原路折返经过 F。检查这条捷径会不会让游客跳过码头。","分岔、直走米数、绕行米数、可能漏看","B、20、36、从 F 直去 D 漏过 C"],["从哪里看塔会被树挡住","","站在 A，把眼睛想成一根 1.6 米高的杆。树冠只在某些角度压住塔，俯视图上怎样查？","在图上连 A 与 D。沿视线走一半，在 (19,18) 立树。分别保留和移开树，记录塔尖能否露出。","塔尖离基准面 9 米。视线中点高 (1.6＋9)÷2＝5.3 米。树顶高 6 米且树冠覆盖这一点，入口就看不见塔尖。","用同一眼高保留两张图。换到 B 再画一次，别把入口结论套给全程。","机位、遮挡点、射线高度米、修改","A、(19,18)、5.3、把树移出视线"],["给带背包的游客量门洞","","从码头进仓库要穿过一扇门。游客背着行李，正面能过，转身会蹭门吗？","画出 2 米宽的门。给角色留直径 1 米的圆，两侧各画 0.2 米余量。再从门边放进一只宽 0.7 米的箱子。","净宽只剩 1.3 米，大于圆直径，却小于预留的 1.4 米。模型能挤过，仍需核实实际转身动作。","标注门框内沿、箱边和最窄处。把课堂余量和引擎碰撞尺寸分开。","位置、净宽米、预留目标米、待验","仓库门、1.3、1.4、背包转身"],["把四个点铺成一张高度图","","地面边长 40 米，每隔一米打一根桩。把两端也算进去，一排需要几根？","查包内高程表。沿 X 向东、Z 向南找四个节点，标上海拔，再减去入口的 1.5 米。","一排 41 个点，整块 1681 个。码头比入口高 2 米，写入表的值为 3.5 米。","把 OBJ 与表中四角对齐。交接时注明纵轴、间隔和高度单位。","点、列 X、行 Z、高程米、相对高米","C、16、28、3.5、2"],["把坡脚那一格削平","","在 A 和 B 之间只升高一米，为什么第六步迈不上去？","把路坎附加高度从 1 调到 0。对比 x＝9 到 10 两点，分别算反正切，角度制下与 25° 上限比。","修前高差约 1.083 米，一米内约 47.3°。修后高差约 0.083 米，只剩 4.8°。","保留 A、B 两端标高。沿这段找最大单步坡角，不能只报全长的平均值。","区间、水平米、高差米、坡角、判定","9→10、1、1.083、47.3°、超过上限"],["为什么陡一点的路忽然长了草","","如果草覆盖全部缓坡，修平后的主路也会长草。路面绘制该在哪一步插进来？","在图上圈出主路中心线两侧一米。先分水和陆，再给陆上道路留泥土层，最后按坡度分岩石和草。","B 点很平，但在路带内，先判成泥土。远处同样平的坡地才用草。","给同坡度的两个样点分别标材质，圈出手涂覆盖范围。","点、道路内、水下、表层","B、是、否、泥土"],["上坡下坡都再走一趟","","修完路坎，俯视图上已经连起来。体验一下从高处往回走。","回入口，改前向东试六步。削平后重走到 B，再向西回来。换一次水位，记下最先被淹到的格子。","水位 1.6 米时，入口已经在水下。即使第六步很平，也不能从这里起步。","把坡太陡和起点在水下分成两条记录。每条只动一个参数。","起点、方向、路坎米、水位米、结果","A、东、0、1.6、起点淹水"],["栈桥一段到底多长","","从码头到观景台水平长 18 米。仓库有一批两米长的板，直接铺能对齐吗？","在俯视图画九段两米的投影。侧面再画一米总升高。给模型同学注明两米量的是哪条边。","每段上升约 0.111 米，斜边长约 2.003 米。用斜边两米的板原样铺，终点会有误差。","写明吸附端点、方向和单位。在尽头测一次累计差。","段号、水平米、上升米、对齐边","01、2、0.111、入口短边"],["给卸货区留出通道","","码头既要卸货，也有人往观景台走。搬运箱子的人会和游客在哪相遇？","拿两种颜色在 C 附近画出通行带和堆货区，再加一条搬运路径。沿游客路线读一遍交叉点。","箱子集中在 z＝31 一侧，通道到 z＝29。搬运路线跨过通道，路面还要留出等待位置。","标出堆放边界和交叉点。请关卡同学判断排队会不会挡住去 D 的人。","区域、占用范围、冲突、处理","卸货区、z≥31、搬运横穿、岸边等候"],["给转角找一块合适的板","","直板能一块块接上，到了 B，两个方向的边板却会叠在一起。","把转弯处留给一块方形角板，标出进边和出边。先拼两侧各一段，合格后再沿直道复制。","一块两米见方的角板以 B 为中心，两条直段各缩回一米，尽头余下一米就用端件。","留一张替换前后的顶视图，标清端件数量和无法整除的位置。","节点、入边、出边、处理","B、西、南、方板替换交叠"],["接缝看不见，为什么还绊脚","","两块板看上去紧贴，游客却在中间跳了一下。先查贴图能找到原因吗？","画一张侧剖。分别标出可见顶面和碰撞盒顶面。把后半段碰撞盒抬高再压回原高，两次都从同一方向走。","可见面齐平，后块碰撞顶多出 0.12 米。先对齐碰撞再验证，材质留到下一轮。","交一张带尺寸的剖面和复走记录。没进引擎的动作标待测。","板缝、视差米、碰撞差米、复测方向","3→4、0、0.12、向东"],["走到岔路时，下一眼看哪里","","塔在远方，拐进仓库侧路后它会消失一阵。此时靠什么认方向？","选 A、B、F 三个观察点。分别画远塔、中景吊架和近处牌子的轮廓，给每处只留一个最要紧的提示。","在 F，塔在右手边，码头吊架在左边。如果必须先到码头，左侧吊架应先进入视野。","标出观察方向和下一步动作。删掉一个地标再查哪一段丢了方向。","站位、朝向、先看、期望动作","F、南、左侧吊架、向西去 C"],["从一圈水渍读出刚才的事","","码头工人刚把一批货搬上岸。摆三件东西，能不能让人猜出货去了哪里？","在 C 画湿脚印、开箱盖和干燥货垛，检查水迹朝向。去掉其中一件再请人解释。","脚印从船边延伸到仓库，箱盖靠在最后一只箱子旁边。只有水渍也可能是下过雨。","标明可见证据和另一种解释，给通行带留净空。","线索、位置、推测、其他可能","湿脚印、C 到仓库、刚卸货、有人淋雨"],["给远处的塔留一道缝","","前景吊架压住了塔尖。把塔再做高一点，别处会发生什么？","固定 A 的眼高，先查树影，再在构图草稿上平移吊架。保持塔高，用同一画框标出前、中、远三层。","向右移吊架后塔露出来了。B 点也要重看，免得吊架又盖住转向牌。","交同尺寸前后图，注明保持不变的相机参数。","机位、遮挡物、唯一改动、回查点","A、吊架、右移两米、B"],["绕路是迷路，还是想看看仓库","","看见同伴拐向 E，先别提醒。你能从移动轨迹知道他为什么转弯吗？","让同伴从入口去码头，暂时收起标注图。只记首个转向和回头位置，结束后再问他当时在找什么。","走 B-E-F-C 的人可能是想看仓库。只有轨迹时，动机一栏应写未知。","自走只作路线预演。没有同伴就留空访谈栏，别替人作答。","记录类型、经过节点、首次偏离、原因","自走、B-E-F-C、B、待访谈"],["草、护栏和交互区分别挡谁","","草叶碰到脚踝，护栏拦住人，码头触发区要让游客穿过去。三处都设阻挡会怎样？","列玩家、相机和交互检测三列，分别填忽略、重叠或阻挡。用手指沿 C 走一遍，找出会误触发的位置。","提示区与玩家重叠时弹出卸货提示，相机可以穿过，护栏仍阻挡玩家。","逐项写出预期事件。触发成功和能否通行分开记。","对象、玩家、相机、期望事件","提示区、重叠、忽略、显示卸货提示"],["游客能过，跟随者为什么停下","","门内还剩 1.3 米。游客能过去，半径 0.7 米的跟随者会怎样？","在纸上把门框两边各内缩一个代理半径。再用 0.5 米试一遍。有工程时重烘焙导航网格，检查连通区。","半径 0.7 米需要直径 1.4 米。门内少 0.1 米，减小半径只能验证猜想，最终要按实际体型修门。","将几何估计、导航烘焙和真人操控分栏，未烘焙项留待测。","净宽米、代理半径米、中心可移宽米、烘焙结果","1.3、0.5、0.3、待测"],["把码头设成必经点再试走","","走到 D 就算完成，游客还有必要往西去 C 吗？","在离线图上走 A-B-E-F-D，再走 A-B-E-F-C-D。分别记录抵达和经过码头的状态。","第一次沿南边直奔高台，终点对了，却少到一个地方。第二次在 F 折向西，踩到 C 后再回头。","保留两条路径和步数。指出最短路径检查会漏掉哪条条件。","走法、抵达 D、经过 C、完成","A-B-E-F-D、是、否、否"],["把卡住的地方交给下一位同学","","一句门口卡了，接手的人会从哪个方向重走？","写下起点、朝向、角色尺寸和碰撞状态。先移开箱子复测，保留门洞，然后从反方向再走一次。","仓库门内退开 0.2 米，净宽从 1.3 增到 1.5 米。跟随者是否能走还要重烘焙。","工单写清谁改箱位、谁查代理、谁复验两条路线。","地点、操作、修改、交接","仓库门、从外向里、退箱 0.2 米、关卡复测"],["画出一条禁止种树的带","","松树根刚好落在路外，树干还可能伸进来。禁植线应该画多远？","量半路宽一米，树干碰撞半径 0.4 米。沿直线和拐角画外扩范围，再给树和小草各定一条规则。","树心离中线 1.2 米会侵占 0.2 米，至少移到 1.4 米外。草丛还要单查遮挡。","挑一个直段和一个直角检查距离。注明单位、树种和临界点处理。","树种、半径米、距路心米、处理","松树、0.4、1.2、移出禁区"],["同一片林子，近处该留几株","","沿路铺满等间距树苗容易挡住路牌。怎样只减少前排，保留远处的树墙？","固定种子和加载范围，把近路保留比例调低。数变化前后的树，回 A 看塔有没有被指定的前景树遮住。","近路密度改变了，大树仍在视线中点。要把这棵单独标记，别指望随机抽稀一定移除它。","记录种子和近路数量，标出独立控制的树。","种子、保留百分比、固定地标树、需复查","170、40、保留、A 看塔"],["从潮线走到林缘","","同一种草一直铺进海里，潮线还看得出来吗？","选岸边和林缘各一块五米见方的地，记录水位和地面高。画出裸地、矮草和树冠的过渡带。","水下先留空，岸边用短草作断续边缘。远离通道才放高树，给吊架留下背景缺口。","用一条剖面解释两区差别。写明这些是本场景的美术选择。","片区、条件、允许、排除","潮线、临水、碎石、高树"],["扩大加载圈会多画多少面","","站在入口不动，林子看起来没变，为什么还要统计附近的分块？","在同一个坐标固定种子和密度，只改加载半径一格到两格。记加载株数、近远档和估算面数。","远处树即使只画简模，增加分块仍会加面。把两次加载数相减，再看近档有没有跟着变。","列清总数和已加载数。面数不能代替 GPU 毫秒或绘制调用。","站位、半径格、观测量、需另测","A、1、已加载实例、GPU 耗时"],["码头从哪一块地开始铺木板","","游客低头看脚下，也能知道刚到码头吗？","沿 B 到 C 每五米取样。先画泥路，标出 C 前最后两米换板处，单独留一层记录人工修正。","把 z＝26 作为起铺线，走到木板上还能看见吊架。若板路提前十米出现，抵达感就会提早。","保留一张分区图和一列采样点。指出哪一处由功能决定。","坐标、原层、覆盖层、理由","(16,26)、泥土、木板、提示到达"],["雨后栈板的亮斑怎么来的","","同一块板边缘泛白，是纹理变浅还是反光？","固定照明和镜头。复制干板材质实例，只把粗糙度从 0.7 调到 0.3。转动视角，再看亮斑是否随之移动。","先找高光范围的变化。若白线跟着木纹固定不动，回查底色贴图。","给两个实例写明母材质与覆盖参数。没有渲染器，先画预测，实测留空。","实例、粗糙度、固定项、待查","湿板、0.3、底色与光照、高光移动"],["褪掉颜色还能认出泥路吗","","黄草和褐土色相不同，缩小看却连在一起。","选两块相邻区域，记录同一灰度图里的取样值。先拉开道路明度，再移走密集杂草，分开对比。","课堂样值 112 和 118 只差 6 级。把路调到 140 后差 22 级，是否更好走仍需试读。","附取样点和灰度范围。让观察者指出第一眼看见的路口。","区域、灰度一、灰度二、绝对差","路与草、140、118、22"],["跨过泥地与木板的交界","","走近码头，木板忽然比旁边的石块小了一圈。该刷软边还是改纹理比例？","在两边各放一米标尺，数同长度里的重复图案。先改纹理缩放，再决定泥土边缘是否需要混合。","原来一米里排了十块板，目标五块。先把平铺频率减半，保留硬质板边。","交同高度的两张近景，标出重复次数和材质层边界。","区域、原次数每米、目标次数每米、调整","码头、10、5、频率减半"],["让阴影指出台阶高度","","正午的坡脚一片白，游客从哪里看出台阶？","画太阳方向和台阶的投影。保留一个侧光方向，锁定曝光后单改环境填充。","填充过强时立面和踏面亮度接近。先在灰盒里恢复明暗差，再检查贴图。","交一张带箭头的光影草图和两张同曝光结果或预测。","机位、主光、单改项、看哪里","B、西侧、环境填充、台阶边"],["两盏灯分别给谁指路","","从 F 看，塔灯和码头灯都亮，往哪走才不会漏过 C？","在 F 画两个方向的光区。减少塔脚亮度，保留塔尖轮廓，看看码头灯是否先被看到。","塔让人认出终点，低处灯带沿码头延伸。若塔脚比灯带抢眼，容易从 F 直接走到 D。","保留一次走错的预测，再请同伴从 F 指出下一站。","灯位、目标、风险、验证","塔尖、辨方向、过早转向 D、F 点试读"],["夜里还能认出回码头的路吗","","白天靠吊架，夜里靠灯。切换时间时，两处信息怎样接上？","固定 F 朝南，画白天和夜间两帧。记下天空、轮廓和局部灯的变化，再补一帧黄昏。","太阳落下时吊架已经融进背景，码头灯还没亮。把亮灯时点往前移，再看两条线索能否接力。","给三个时段各留一个可识别物，写明曝光策略。","时段、旧提示、新提示、可能断点","黄昏、吊架、灯带、亮灯过晚"],["用三张图检验导视","","你已经熟悉码头，怎样避免自己替第一次来的人找路？","准备 A、B、F 三张无标注图，打乱顺序。逐张问先看见什么、会往哪走。最后再说目标。","朝 F 的图上先看见塔，不代表一定会向塔走。把看到和选择分别记。","注明测试人数和原话。只有自评时列出待验证的假设。","站位、首见、会走向、记录类型","F、塔、D、自评预测"],["在同一段路上量一帧","","港口平均跑得很顺，一转头看树林却卡了一下。整段平均数能解释吗？","看包内帧样本。把 1000 除以 60，逐帧找超时处，按节点圈出峰值。记录设备和分辨率，模拟数据单列。","60 帧的目标约为 16.67 毫秒。C 点一帧花 22 毫秒，先查这帧的 CPU 和 GPU 时间。","标出最慢帧和超时次数。并行耗时别直接相加。","样本、位置、总毫秒、超出约毫秒","课内模拟、C、22、5.33"],["关掉草之前先保存机位","","面向树林时变慢，可能是草叶叠得多，也可能是阴影。","读帧样本中同机位的原版、关闭草影和隐藏草。分别与原版比，找出下一项值得检查的渲染步骤。","关闭草影后总耗时从 22 降到 18 毫秒，仍高于目标。隐藏草还会改变像素覆盖，不能全算作阴影收益。","写一条可以被下一次采样推翻的猜测，注明用什么工具查。","机位、只关、减少毫秒、下一步","C、草影、4、查透明叠绘"],["让远树少画些，近树别跳变","","远树突然消失，和树冠轮廓突然变粗，可能是哪两种设置造成的？","在离线图里固定半径，改近档距离。再固定距离缩小加载圈。分别比较加载株数与近档株数。","只调近档阈值，树还在同一批地块里。缩小加载范围会让一部分树从统计里消失。","写清两个边界。标一个需要进引擎看突变的机位。","调整、保持、主看、回查","近档距离、半径、档位分布、F 朝东"],["沿旧路线核对优化代价","","码头省了几毫秒，观景台看回去却少了一片林。怎么交代这笔代价？","按 A、B、C、D 顺序配对原版和修订样本。逐点比较总帧耗，同时核对远景备注。","修订版 C 点 16 毫秒，D 点却缺树冠。先记录性能达标和画面退化两件事。","保留原数据、复测条件和未通过项。别拿不同路线的峰值作结论。","位置、原毫秒、修订毫秒、画面风险","C、22、16、到 D 回望"],["交图前再查一遍绕路","","码头能到，夜里却有人从仓库直上高台。这个版本能交吗？","建主路、侧路和跳过码头三行，分别列碰撞、导视和任务。从每条走法挑一项复查。","跳过码头仍能到 D。若任务要求先去 C，须由关卡同学处理判定，地编负责提示。","标出阻断项、责任人和通过条件。无法验证的夜景不能填通过。","路径、问题、交给、复测","F-D、漏 C、关卡、检查完成状态"],["让接手的人能复原地图","","只拿到一张地形模型，能找回你改过的水位和植被分布吗？","另存工程，重开页面读回。与 OBJ、高程表和实例表分别比较，记下每份文件会遗漏什么。","OBJ 保存地表几何。水位、树种子和当前脚步要从工程恢复。灯光草图与引擎材质需要另外归档。","让接手者用入口和码头两个坐标核对高度。记录缺件。","文件、可还原、缺失、核对点","地形.obj、地形、灯光与树、C"],["剪一段能看清走法的漫游","","镜头一切，观众就不知道刚才那处岔路接到了哪里。","写一张分镜表。主路先留一段连续画面，再补 F 的回头和 D 的回望，最后叠一张改前图。","第一个剪点放在到达 C 后。补拍从 F 望向吊架的镜头，用同一个吊架把两段接上。","写清机位、动作和片中时间。平面录屏注明预演，正式漫游用引擎画面。","镜头、起点、结束条件、用途","一、A、到 C、证明连通"],["用一次退稿讲清地编做了什么","","假设面试官只看一页。哪两张图能让他知道你修过哪段路？","并排放第六步受阻与修坡后通行的图，补上改动值、复测走法和未验证事项。另选一条岗位要求对照。","我保留入口与坡顶标高，削掉中间一米的突起，单步坡角从 47.3° 降到 4.8°。网格已走通，引擎碰撞还要复测。","标明个人改动、同伴工作、数据来源和限制。请读者复述问题发生在哪。","要求、证据、结果、待复验","场景可玩、同点坡角、可通行、角色碰撞"]],jd="https://kurogame.jobs.feishu.cn/campus/m/position/7674852240129067300/detail",jj="https://ooia5293gn.jobs.feishu.cn/campus/position/7672674830479755561/detail",names=["先走一遍","修通坡道","栈桥拼装","沿路认方向","碰撞和绕路","植被分区","地表过渡","昼夜导视","测一段帧耗","交付与复测"],refs=[["Level Design Book · 导视","https://book.leveldesignbook.com/process/blockout/wayfinding","画出玩家从看到地标到决定转向的那一段。在哪个岔口必须补一次提示？"],["Epic · 雕刻地形","https://dev.epicgames.com/documentation/zh-cn/unreal-engine/landscape-sculpt-tool-in-unreal-engine","找出笔刷范围和强度的分别。要保住坡顶，哪一次修改应先缩小笔刷？"],["Level Design Book · 模块","https://book.leveldesignbook.com/process/blockout/metrics/modular","找一条可以重复使用的边。角板和直板应当在哪里碰面？"],["Level Design Book · 构图","https://book.leveldesignbook.com/process/blockout/massing/composition","沿路线移动时，前景每挡住一次远景，你会依靠什么继续走？"],["Godot · 导航网格","https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_using_navigationmeshes.html","对照代理半径与实际碰撞。调完门洞后，哪份数据需要重新生成？"],["Epic · 植被工具","https://dev.epicgames.com/documentation/unreal-engine/foliage-mode-in-unreal-engine?lang=zh-CN","查密度、半径和坡度限制。给草丛和树干设同一条规则有什么问题？"],["Epic · 地形绘制","https://dev.epicgames.com/documentation/unreal-engine/landscape-paint-mode-in-unreal-engine?lang=zh-CN","找到目标图层。你准备在哪一段保留人工绘制的边界？"],["80 Level · 森林场景","https://80.lv/articles/designing-tranquil-forest-environment-inspired-by-the-last-of-us","挑两个景深层次不同的画面，沿最亮的边缘找走路方向。"],["Epic · 渲染优化","https://dev.epicgames.com/documentation/unreal-engine/guidelines-for-optimizing-rendering-for-realtime-in-unreal-engine?lang=en-US","分开记录网格、材质和屏幕覆盖。哪一种开销不会随着减面一起下降？"],["80 Level · 丛林场景制作","https://80.lv/articles/creating-a-horizon-forbidden-west-inspired-jungle-scene-with-ue5","对照制作过程和最终画面。给你的通路也选一组能看出修改原因的镜头。"]],sources=[["80 Level · 草地、树木与山体","https://80.lv/articles/how-to-create-grasslands-trees-and-mountains-for-a-nature-environment","观察前景草丛与大块山体之间如何过渡。"],["Level Design Book · 地形","https://book.leveldesignbook.com/process/blockout/massing/landscape","看地形如何分隔空间，再回看码头和仓库的相对位置。"],["Epic · 高度图","https://dev.epicgames.com/documentation/unreal-engine/importing-and-exporting-landscape-heightmaps-in-unreal-engine?lang=zh-CN","核对位深与尺寸。课堂采样用于练习，进项目要按引擎规格转换。"]],how=["找到橙色路坎，再向东试六步。记下第一步迈不过去的位置。","先存 A，把路坎降到零存 B。读两点之间的坡角，再走回去。","对照栈桥剖面，标出每一段的水平长度，再画一张转角施工图。","试着移开前景树。在同一处观察，画出仍会挡住路牌的物件。","从 B 绕到仓库，第一次直接去 D。再从 F 回到码头，比较任务结果。","保留种子，只改近路密度。再固定密度，比较两个加载半径。","打开地表采样表，给 z＝26 的接缝画一张比例对照。","先填昼夜观察表，再画同一机位的三张小稿。","从模拟帧表找出最慢的一帧。先说固定了哪些条件，再解释变化。","导出工程，在空白页读回。把地图没有记录的依赖补进交接表。"],brief='雾港是一张教学地图。先对照地形和植被案例，指出作者做过的选择，再说明你会在哪个路口改用别的做法。';
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}


function harbor(){
 const P={A:[4,8,1.5],B:[16,8,2.5],C:[16,28,3.5],D:[34,28,4.5],E:[24,8,2.5],F:[24,28,3.5+8/18]},N=['入口','坡道','码头','高台','仓库','岔口'],start={bump:1,water:.55,tree:1,seed:170,density:80,radius:1,lod:9,trail:[[4,8]],note:''},pos=(x,z)=>z*41+x,deg=dh=>Math.atan(Math.abs(dh))*180/Math.PI;
 function build(c){
 let h=[],m=[],paths=[],trees=[],count=0,near=0,detail=0,p=c.trail.at(-1),tile=x=>Math.min(3,Math.floor(x/10));
 for(let z=0;z<41;z++)for(let x=0;x<41;x++){
 let v=0,d=99;
 for(let [i,j]of ['AB','BC','CD','BE','EF']){
 let [a,b,y]=P[i],[u,w,g]=P[j],t=Math.max(0,Math.min(1,((x-a)*(u-a)+(z-b)*(w-b))/((u-a)**2+(w-b)**2))),f=Math.hypot(x-a-t*(u-a),z-b-t*(w-b));
 if(f<d){v=y+(g-y)*t;d=f}
 }
 if(d===0)paths.push([x,z]);
 let a=Math.min(1,Math.max(0,(d-1)/4)),s=v*(1-a)+a*(.35+4.5*Math.exp(-((x-9)**2+(z-23)**2)/88)+2*Math.exp(-((x-31)**2+(z-15)**2)/95));
 if(x===10&&Math.abs(z-8)<=1)s+=c.bump;
 h.push(s);m.push(d<=1?1:-1);
 let rand=k=>{let v=Math.sin(x*92.2+z*6.7+c.seed*.33+k)*7317;return v-Math.floor(v)};
 let main=x===19&&z===18;
 if(main?!c.tree:d<2||s<c.water+.1||rand(7)>.27||(d<=5&&rand(21)*100>=c.density))continue;
 let loaded=Math.max(Math.abs(tile(p[0])-tile(x)),Math.abs(tile(p[1])-tile(z)))<=c.radius,hi=loaded&&Math.hypot(x-p[0],z-p[1])<=c.lod;
 if(d<=5&&!main)near++;if(loaded)count++;if(hi)detail++;trees.push([x,z,+s.toFixed(3),main?'视线树':'散布树',+loaded,loaded?hi?0:1:'']);
 }
 let at=([x,z])=>h[pos(x,z)],why=(a,b)=>at(a)<=c.water+.05?'脚下淹水':!paths.some(([x,z])=>x===b[0]&&z===b[1])?'离开了预演路线':at(b)<=c.water+.05?'前方淹水':deg(at(b)-at(a))>25?'坡度超限':'',arrived=p[0]===34&&p[1]===28,pier=c.trail.some(([x,z])=>x===16&&z===28),slope=deg(h[pos(10,8)]-h[pos(9,8)]),faces=detail*48+(count-detail)*12;
 let info=[p.join('/'),c.trail.length-1,arrived?'已抵达':'未到高台',pier?'已到码头':'未到码头',slope.toFixed(1),c.tree?'树冠遮挡':'已移开',trees.length,near,count,detail,count-detail,faces];
 return {h,m,paths,trees,info,p,at,why,arrived,pier,slope,faces,config:{h,m,spawn:{x:4,z:8},goal:{x:34,z:28},water:c.water,maxSlope:25}}
 }
 function svg(c){
 let s=build(c),out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 492 492" role="img" aria-label="观景道俯视图，上北下南，虚线从入口指向塔尖"><rect x="-6" y="-6" width="492" height="492" fill="#183349"/>';
 for(let i=0;i<1681;i++){let v=s.h[i],col=v<=c.water+.05?'#245579':s.m[i]===1?'#927855':v<1?'#234d46':v<2?'#356958':v<3?'#568368':'#89a67c';
 out+='<rect x="'+(i%41*12-6)+'" y="'+(Math.floor(i/41)*12-6)+'" width="11.7" height="11.7" fill="'+col+'"/>'}
 for(let [x,z,,name,l,k]of s.trees)out+='<circle cx="'+x*12+'" cy="'+z*12+'" r="'+(name==='视线树'?10:k===0?5:3.5)+'" fill="'+(name==='视线树'?'#ea873f':l?'#113028':'#537168')+'"/>';
 out+='<g fill="none" stroke-width="4"><path d="M48 96H192V336H408 M192 96H288V336" stroke="#ffe4ad"/><path d="M48 96L408 336" stroke-dasharray="6 6" stroke="#efb5e4"/><path d="M120 82V110" stroke="'+(s.slope>25?'#fa5613':'#84fdb9')+'" stroke-width="8"/><polyline stroke="#5cdaff" points="'+c.trail.map(([x,z])=>x*12+','+z*12).join(' ')+'"/></g>';
 Object.keys(P).forEach((id,i)=>{let [x,z]=P[id];out+='<g transform="translate('+x*12+' '+z*12+')"><circle r="6" fill="#fff"/><text y="'+(z===8?-17:29)+'" font-size="18" fill="white" font-weight="bold" text-anchor="middle" stroke="#142331" stroke-width="5" paint-order="stroke">'+id+' '+N[i]+'</text></g>'});
 return out+'<circle cx="'+s.p[0]*12+'" cy="'+s.p[1]*12+'" r="8" fill="#32e7ff" stroke="#081f25" stroke-width="3"/></svg>'}
 function obj(h){let r=['o Walkway'];h.forEach((v,i)=>r.push('v '+i%41+' '+v.toFixed(5)+' '+Math.floor(i/41)));for(let z=0;z<40;z++)for(let x=0;x<40;x++){let i=pos(x,z)+1;r.push('f '+i+' '+(i+41)+' '+(i+1),'f '+(i+1)+' '+(i+41)+' '+(i+42))}return r.join('\n')}
 const prof='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 245"><rect width="680" height="245" fill="#14242c"/><g fill="#fff" font-size="17"><text x="25" y="35">码头到高台 · 九段栈板　每段水平 2 m，累计上升 1 m</text><text x="25" y="68">竖向放大 3 倍 · 从中心线测量</text>'+Array.from({length:9},(_,i)=>'<path d="M'+(60+60*i)+' '+(195-10*i)+'l60 -10" stroke="'+(i%2?'#84dbbe':'#ffbb70')+'" stroke-width="8"/><path d="M'+(60+60*i)+' '+(200-10*i)+'V206" stroke="#91adbc"/>').join('')+'<path d="M60 205H600V105" stroke="#eee" fill="none"/><text x="56" y="230">C　3.5 m</text><text x="512" y="230">D　4.5 m</text></g></svg>';
 return {P,start,build,svg,obj,prof}
}
const sliders=[['bump','路坎附加高度 m',0,1.5,.05],['water','水位 m',0,3,.05],['tree','前景树（0 移开，1 保留）',0,1,1],['seed','种子',1,999,1],['density','近路保留 %',0,100,5],['radius','加载半径（格）',0,3,1],['lod','近档距离 m',3,36,1]];
function desk(harbor,sliders,csv){
 const {start,build,svg,obj}=harbor(),q=x=>document.getElementById(x),copy=x=>JSON.parse(JSON.stringify(x)),keys=['位置 X/Z','步数','高台','码头','第六步坡角 °','塔尖视线','全部树','近路树','加载','近档','远档','估算三角面'],ab={},dirs={w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
 let c=copy(start),s;
 function show(note=''){
 s=build(c);q('map').innerHTML=svg(c);
 for(let [k] of sliders){q(k).value=c[k];q(k+'V').textContent=c[k]}q('note').value=c.note;
 q('status').textContent=(note?note+' · ':'')+'当前 ('+s.p.join(',')+')，高 '+s.at(s.p).toFixed(2)+' 米 · '+s.info[1]+' 步 · '+(s.arrived?s.pier?'完成，已先经码头抵达观景台':'已到高台，还没经过码头':s.info[3])+'。';
 q('summary').textContent='第六步 '+s.info[4]+'° ／ 上限 25° · '+s.info[5]+' · 已加载 '+s.info[8]+' 株，约 '+s.faces+' 面';
 q('grid').innerHTML=keys.map((x,i)=>'<tr><th>'+x+'</th><td>'+s.info[i]+'</td>'+['A','B'].map(k=>'<td>'+(ab[k]?.info[i]??'—')+'</td>').join('')+'</tr>').join('');
 for(let k of ['A','B'])q('memo'+k).textContent=k+'　'+(ab[k]?.note||'暂无说明')
 }
 function step(k){let [x,z]=dirs[k],to=[s.p[0]+x,s.p[1]+z],r=s.why(s.p,to);if(!r)c.trail.push(to);show(r?'去 ('+to.join(',')+') 时'+r:'')}
 for(let [k]of sliders)q(k).oninput=e=>{c[k]=+e.target.value;show()};
 for(let k in dirs)q(k).onclick=()=>step(k);
 document.onkeydown=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;let k=({ArrowRight:'d',ArrowLeft:'a',ArrowUp:'w',ArrowDown:'s'})[e.key]||e.key.toLowerCase();if(Object.hasOwn(dirs,k)){e.preventDefault();step(k)}};
 q('note').oninput=e=>c.note=e.target.value;
 q('back').onclick=()=>{c.trail=[[4,8]];show('已回到入口')};
 for(let k of ['A','B'])q('save'+k).onclick=()=>{ab[k]={info:s.info,note:c.note,settings:sliders.map(([key])=>c[key])};show('已保存 '+k)};
 const download=(name,data)=>{let t=document.createElement('a');t.download=name;t.href=URL.createObjectURL(new Blob([data]));t.click();setTimeout(()=>URL.revokeObjectURL(t.href),5000)};
 q('json').onclick=()=>download('观景道.json',JSON.stringify({version:236,state:c,config:s.config,ab}));
 q('file').onchange=async e=>{let file=e.target.files[0];e.target.value='';if(!file)return;try{
 if(file.size>2500000)throw Error();let d=JSON.parse(await file.text()),v=d.state,ok=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b;
 if(d.version!==236||!sliders.every(([k,,min,max,step])=>ok(v[k],min,max)&&Math.abs(Math.round(v[k]/step)-v[k]/step)<.0001)||typeof v.note!=='string'||!Array.isArray(v.trail)||!v.trail.length||v.trail.length>50000)throw Error();
 let check=build(start);for(let [i,p]of v.trail.entries()){
 if(!Array.isArray(p)||p.length!==2||!p.every(Number.isInteger)||!check.paths.some(([x,z])=>x===p[0]&&z===p[1])||(i?Math.hypot(p[0]-v.trail[i-1][0],p[1]-v.trail[i-1][1])!==1:p.join()!=='4,8'))throw Error()}
 for(let k of ['A','B']){let a=d.ab?.[k];if(a&&(!Array.isArray(a.info)||a.info.length!==keys.length||![...a.info,...a.settings].every(n=>typeof n==='number'||typeof n==='string'&&!/[<>&]/.test(n))||typeof a.note!=='string'))throw Error()}
 c=v;for(let k of ['A','B'])ab[k]=d.ab?.[k];show('已读回工程')
 }catch{show('无法读取，请选本练习另存的观景道.json')}};
 q('log').onclick=()=>download('对照.csv',csv([['版本',...keys,...sliders.map(x=>x[1]),'观察'],...['A','B'].filter(k=>ab[k]).map(k=>[k,...ab[k].info,...ab[k].settings,ab[k].note]),['当前',...s.info,...sliders.map(x=>c[x[0]]),c.note]]));
 q('trees').onclick=()=>download('实例.csv',csv([['X','Z','高程米','类别','加载','LOD'],...s.trees]));
 q('mesh').onclick=()=>download('地形.obj',obj(s.h));q('drawing').onclick=()=>download('当前图.svg',svg(c));show()
}

function page(g){
 let tab=data.slice(g*4,g*4+4),part=tab.map(([title,,task,step,ex,check,cols],n)=>'<article><h3>'+pad(g*4+n+1)+'　'+title+'</h3><p>'+task+'</p><p>'+step+'</p><details><summary>看一份示例</summary>'+ex+'</details><p>核对　'+check+'</p><small>填写 '+pad(g*4+n+1)+'-练习.csv　'+cols+'</small></article>').join('');
 return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>雾港观景道 · '+names[g]+'</title><style>*{box-sizing:border-box}body{max-width:1120px;margin:auto;background:#111820;color:#ebe9e4;padding:16px;font:16px/1.65 system-ui,sans-serif;overflow-wrap:anywhere}h1{font-size:clamp(22px,4vw,32px);margin:0}article,aside,section{border:1px solid #435361;background:#192632;border-radius:14px;padding:14px;min-width:0}section{margin:14px 0}main,.parts{display:grid;grid-template-columns:1.1fr 1fr;gap:14px}svg{width:100%;display:block;border-radius:10px}#map svg{max-height:480px}a,small,summary,output,h3{color:#ffc28c}small{font-size:14px}button,textarea,input{font:inherit;color:#fff;max-width:100%;accent-color:#ff954e}button,textarea{padding:9px 13px;margin:3px;background:#24394a;border-radius:8px;border:1px solid #63859a}summary,button{cursor:pointer}button:hover,button:focus-visible{background:#6a4124}textarea,input{width:100%;margin:4px 0}table{width:100%;font-size:14px;border-collapse:collapse}td,th{padding:4px 2px;text-align:left;border-bottom:1px solid #455869}tr>td:nth-child(2),#status{color:#8ce7d5}p{margin:7px 0}h2,h3{margin:4px 0}#status{min-height:52px}label{display:block}.keys{text-align:center}.keys button{min-width:20%;padding-inline:4px}.keys button,#saveA,#saveB{background:#934013;border-color:#ff9c60}output{float:right}details{margin:8px 0}@media(max-width:760px){main,.parts{grid-template-columns:1fr}body{padding:9px}article,aside,section{padding:10px}}</style><body><small>GAME CAREER LAB　/　地编　/　'+pad(g+1)+'</small><h1>雾港观景道 · '+names[g]+'</h1><p>'+how[g]+'</p><main><article><div id="map"></div><p id="status" aria-live="polite"></p><div class="keys"><button id="a">← 西</button><button id="w">↑ 北</button><button id="s">↓ 南</button><button id="d">→ 东</button></div><button id="back">回入口</button><button id="drawing">保存当前图</button><p>蓝点是你。沿浅色线走，每步一米。用方向键、WASD 或上面的按钮。橙条是路坎，粉色虚线是从入口看塔尖的视线。图上方为北。</p><details><summary>主路、绕行和判定</summary>先向东六步，读出卡住的原因。降低路坎，回入口，向东 12、向南 20、向东 18。另一条路从 B 向东再走 8 步，经 E、F 去 D。想完成任务，要先到 C 再到 D。只允许走中心线。脚下或目标格高程不超过水位加 5 厘米、单步坡角超过 25° 都会停步。每次换条件后，回入口重新走。</details><details><summary>怎么看这张图</summary>入口绝对高度 1.5 米。A 到 D 的视线中点距入口基准面 5.3 米，指定树的树冠覆盖 5 至 6 米。这里只检验这一棵。深色树已加载，灰树只作位置标记。分块边长约十米，按相邻格的最大坐标差决定加载。近档每株按 48 面、远档按 12 面估算，近路指离中心线 2 到 5 米的散布区。树木只示意分布，不参与这里的碰撞。</details></article><aside><h3>只改一项，再走一次</h3><p id="summary"></p>'+sliders.map(([k,t,a,b,v])=>'<label>'+t+' <output id="'+k+'V"></output><input id="'+k+'" type="range" min="'+a+'" max="'+b+'" step="'+v+'"></label>').join('')+'<label>写下改了什么<textarea id="note" rows="2" maxlength="320"></textarea></label><button id="saveA">存 A</button><button id="saveB">存 B</button><button id="json">另存工程</button><label>读回观景道 JSON<input id="file" type="file" accept=".json"></label><small>保存 A、B 用于本页对照。换课前另存工程，下一组用同一份文件接着走。</small></aside></main><section><h2>两次试走</h2><table><thead><tr><th>观测</th><th>当前</th><th>A</th><th>B</th></tr></thead><tbody id="grid"></tbody></table><p id="memoA"></p><p id="memoB"></p><button id="log">导出对照表</button><button id="trees">导出实例表</button><button id="mesh">导出地形 OBJ</button></section><div class="parts">'+part+'</div><section><h3>课后查阅 · 需联网</h3><a href="'+refs[g][1]+'">'+refs[g][0]+' ↗</a><p>'+refs[g][2]+'</p></section><script>('+desk.toString()+')('+[harbor,JSON.stringify(sliders),csv].join(',')+')</script></body></html>'
}
async function pack(g){
 const {start,build,svg,obj,prof,P}=harbor(),v=build(start),b={...start,bump:0},ok=build(b),records=[['课内模拟','节点','CPU毫秒','GPU毫秒','总毫秒','画面'],['原版','A',9,13,14,'入口'],['原版','B',10,14,15,'路牌'],['原版','C',11,21,22,'林缘'],['原版','D',12,17,18,'树冠完整'],['只关草影','C',11,17,18,'草影消失'],['只隐藏草','C',10,14,15,'裸地'],['修订','A',9,12,13,'入口'],['修订','B',10,14,15,'路牌'],['修订','C',11,15,16,'林缘'],['修订','D',11,13,14,'树冠缺块']];
 const grid=csv([['Z / X',...Array.from({length:41},(_,x)=>x)],...Array.from({length:41},(_,i)=>[i,...v.h.slice(i*41,i*41+41).map(x=>x.toFixed(5))])]);
 let o={'先读我.html':page(g),'原图.svg':svg(start),'修坡.svg':svg(b),'栈桥剖面.svg':prof,'地形.obj':obj(v.h),'修坡.obj':obj(ok.h),'高程.csv':grid,'节点.csv':csv([['点','X','Z','绝对高米','相对高米'],...Object.keys(P).map(k=>[k,...P[k],P[k][2]-1.5])]),'地表采样.csv':csv([['X','Z','高程米','原层','拟用覆盖层','检查'],...v.paths.map(([x,z])=>[x,z,v.h[z*41+x].toFixed(4),'泥土',z===28||x===16&&z>=26?'木板':'',''])]),'昼夜观察.csv':csv([['机位','时段','曝光','首见物','下一步','自评或访谈'],...['A','B','F'].flatMap(k=>['白昼','黄昏','夜'].map(t=>[k,t,'','','','']))]),'帧样本.csv':csv(records),'交接表.csv':csv([['内容','源文件','依赖','版本','负责人','复验','未决问题'],...['地形','碰撞','导航','材质','植被','灯光','性能','录屏'].map(t=>[t,'','','','','',''])]),'资料.csv':csv([['来源','链接','读图提示'],refs[g],...sources]),
 '规格.txt':'解压后打开先读我.html。所有数据都是教学样本。地形 41 × 41 点，间距 1 米，X 向东，Z 向南，Y 向上。零点在西北角，入口标高 1.5 米。每段路面两侧各留一米。泥土标记只供练习分区。高度表按 Z 行、X 列读取。OBJ 只提供地表几何，未带碰撞和材质。昼夜、材质、性能课用观测表和帧样本做预演，实际渲染、导航烘焙、性能与影片要另进引擎验证。该包不含引擎和正式三维关卡。'};
 for(let n=g*4+1;n<=g*4+4;n++)o[pad(n)+'-练习.csv']=sheet(n);return o
}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 d236'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
.d236-kit,.d236-steps,.d236{scroll-margin-top:160px;overflow-wrap:anywhere}
.d236-kit summary,.d236-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.d236-kit summary:after,.d236-steps summary:after{content:' ＋'}
.d236-kit details[open]>summary:after,.d236-steps details[open]>summary:after{content:' －'}
.d236 a,.d236-kit a,.d236-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.d236-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.d236-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.d236-kit details{margin:7px 0}.d236-kit p{margin:6px 0}.d236-kit button{white-space:normal}
.d236-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.d236-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.d236-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
#t169-compare div,#f170-compare div{min-width:0;overflow-wrap:anywhere}
#t169-compare p,#f170-compare p{font-size:14px;line-height:1.65}
#t169-compare img,#f170-compare img{width:100%;max-width:100%}
#t169-metrics span,#f170-stats span{min-width:0;overflow-wrap:anywhere}
.d236-pairs{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))}.d236-pairs img{display:block;width:100%}.d236-pairs p{margin:4px 0}#f170-note,#t169-note{width:100%;box-sizing:border-box}.d236-pad textarea,.d236-pad input{width:100%;max-width:100%;box-sizing:border-box}.d236-pad textarea{background:#142534;color:#fff;padding:8px;min-height:76px}.d236-pad{overflow-wrap:anywhere;padding:10px 0;line-height:1.6}
@media(max-width:860px){.t169-lab :has(>#t169-compare)>*,.f170-lab :has(>#f170-compare)>*{grid-column:1/-1!important;min-width:0}
#t169-compare,#f170-compare{display:grid;width:100%;grid-template-columns:1fr!important}
#t169-note,#f170-note{width:100%}}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">库洛 · 3D 场景地编校招 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>雾港观景道 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，用方向键或屏幕按钮走一遍，再填「'+pad(n)+'-练习.csv」。</p><details '+(n===1?'open':'')+'><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>保存观景道工程，下组在「先读我」中读回。OBJ 只有地形。需要引擎交付时，先交网格预演和待验表，再补碰撞、材质与实际帧耗。</p></details>','study225 material225 d236-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-雾港观景道-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 为什么连第六步都迈不过去？':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>先花半小时了解'+job+'的工作方向，半小时在俯视图上找塔和码头。一小时读四个点的高度，一小时试走，最后一小时修掉路坎，绕到仓库试试看。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 d236-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"哪一段属于地编的工作？看校招任务，再亲自走一段。"],[4,"用一份净空表判断你的尺度说明够不够。"],[20,"卡门时，地编先交什么给关卡同学？"],[2,"想改路线，还是给已有路口布景？先画两条走法。"],[3,"站在入口，你最先看到的是什么？"],[19,"在 F 往哪走才能到码头？"],[18,"玩家走过去了，同伴却停下。先量门宽。"],[14,"怎么用脚印暗示码头上刚有人来过？"],[10,"先用两个色块画人流和卸货区。"],[6,"留住坡顶，只削掉挡路的一格。"],[16,"给同伴一张没有箭头的图。"],[20,"把卡住了写成一条能复现的记录。"],[38,"把高程和地表文件分开命名。"],[5,"一米间隔的格子数和点数相同吗？"],[38,"删掉临时依赖之前，另存一份能读回的地图。"],[17,"栏杆挡住角色，相机要跟着受阻吗？"],[8,"每次只改路坎或水位。"],[16,"绕路的人一定迷路了吗？"],[33,"在码头停下，看同一帧的两项计时。"],[34,"草影、草叶，先关哪一个？"],[39,"怎么剪片才看得清主路是连续的？"],[40,"用一处路坎解释改动前后的体验。"],[21,"画出树干不能越过的线。"],[32,"面试评图时从哪里看出游客可能走错？"],[3,"用一条线验证树冠会不会挡塔。"],[13,"沿主路画出远中近三层提示。"],[29,"找出能让台阶显形的光向。"],[27,"去掉颜色还能看见路吗？"],[15,"用前景框出远处的塔尖。"],[4,"用人物高度复核仓库门的尺度。"],[31,"固定 F 的视角看三个时段。"],[38,"哪些材质有权随工程一起交付？"]];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.d236=n;set('.v40-lesson-head h2',title);intro(el,n);
 if(goal){let jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(n===1&&legacy){let x=make('<details><summary>另存旧版四节点读图练习</summary></details>');q('details',x).append(legacy);q('.d236-kit',el)?.append(x)}
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(n===1||n===32||n===40?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 if(!guide)return;
 set('h3','动手做 · '+title,guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=["浏览器打开包里的先读我，纸笔标出路线。第一周不用安装引擎。","用高程表核对格点，地形 OBJ 看坡形。UE 中可另用地形雕刻与平滑。","用栈桥剖面和方格图试拼。进引擎开网格吸附与碰撞显示。","用俯视图和视线剖面画出前中远景。拍摄对照时锁定画幅。","按键步测和路线表核对节点。代理半径要到引擎导航设置中复核。","调保留比例、种子和半径，导出实例表。用植被笔刷复做分布。","查地表表格与米制标尺。渲染阶段另在材质实例中逐项覆盖参数。","用昼夜表做灰度小稿。在引擎固定相机、曝光，分别切换光源。","模拟帧表可用电子表格筛选。真实数据用 Profiler 或 GPU 帧分析器另录。","工程读回检查坐标，交接表查依赖。引擎录屏与平面预演分开命名。"][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 for(let term of all('summary small',el)){
 let s=term.closest('details');if(!s)continue;
 if(n===12&&term.textContent==='UV Seam')s.innerHTML='<summary>模块接缝 <small>Modular Joint</small></summary><p>两件模型拼合的边界。看起来贴平，碰撞面仍可能有高差。检查时先叠加碰撞线，再看表面的图案是否连得上。</p>';
 if(n===28&&term.textContent==='Animation Transition')s.innerHTML='<summary>地表混合 <small>Terrain Layer Blending</small></summary><p>按权重把两种地表材质接在一起。泥地渐渐长出草，可以画一段混合带。木板的硬边则要保留轮廓。</p>'
 }
 let submit=all(':scope>p',guide).find(p=>p.textContent.includes('提交文件'));
 let artifact=['带受阻坐标的俯视图和一行设计简报','标了米数的两条走法','A 与 B 的视线草图','门洞净空图','四点标高表','两版坡角与高程','地表分层图','往返步测表','栈板投影尺寸图','人流与卸货区草图','角板拼装图','接缝剖面与试走记录','三机位地标表','卸货线索草图','同画幅前后图','无提示观察记录','碰撞规则表','门洞内缩示意','两条绕行路线','卡门复现单','禁植边界图','树木前后数量','潮线到林缘剖面','两版实例统计','分区图与采样表','两份材质参数','灰度取样对照','标尺与重复次数','灯位图和灰度草稿','两处光区草图','三个时段的灯光方案','三张图和试读记录','超时帧清单','单项变量对照','加载与换档对照','同机位性能复查表','主路与支路验收单','读回结果与依赖表','分镜表与预演片段','改前改后案例页'][n-1];
 if(submit){let old=submit.textContent.replace('提交文件：','');submit.textContent='先交　'+artifact+'，附本课练习表。';submit.after(make('<details><summary>进引擎后再补交</summary><p>'+old+'。附版本和复验条件。预演、预测或模拟样本请分开标注。</p></details>','d236-pad'))}
 if(n===1)set(':scope>ul>li','先标出路坎和两处转向，保存第一次走不通的记录。',guide);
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
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《雾港观景道》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周试着修通一条观景道</h3><span class="tag">从地编开始</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>地编能改哪里？</h4><p>谁来决定码头的位置？谁来修坡？</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>圈出一项能用试走检查的任务</small></li><li>'+link(1,data[0][0])+'<br><small>沿着主路走，找出挡路的那一格</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时看岗位，半小时认地图。一小时标出四个点，一小时试走，一小时修坡再走。':'从入口向东，记下第六步发生了什么。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>从仓库绕过去</h4><p>高台就在右手边，为什么还得先往左走？</p><p>有独立修改记录后，再看'+link(40,'如何展示过程')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 雾港观景道 →';let p=q('p',sel.parentElement);if(p)p.textContent='从港口向东走，有一格怎么也上不去。试着把它削平，再带游客去看海。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#d236-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>先分清题面和作者自己的选择</b><p>多入口灰材质场景中的银行是作者选题。先对照微缩小屋看构图，再在自己的灰盒里分别验证两处入口。面试回述中的评图问题，可用码头前后两张图练习。</p>'+link(15,'看遮挡')+'　'+link(19,'试走'):'<b>从观景道到《碎石岭》</b><p>笔试先圈出不能动的白盒边界，再给树干划出禁植带。面试要能重现卡门，也要能解释雾天从哪里认路。8 小时 Demo 换到山脊和瀑布，重画路线。另做就业实战时，交三处兴趣点、角色尺度和预算证据。</p>'+link(20,'卡门')+'　'+link(21,'禁植')+'　'+link(31,'黄昏导视'));
 x.id='d236-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.d236||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.d236='1';a.href=addr(1);a.textContent='去观景道修坡 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='从港口往东走六步，看看哪里上不去。'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#d236-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>从校招里找地编任务</b><p>实习筛选下如果只有相邻岗位，可以切到校招。按站内收录的职责，'+job+' 可用来练习把灰盒做成可玩的场景。<a href="'+jj+'" target="_blank" rel="noopener">上海蛮啾 · 场景地编 ↗</a> 可对照地形、植被与道具。实际开放状态请以招聘页为准。</p><button type="button">切到校招</button>　'+link(8,'先走一趟')+'　'+link(21,'画禁植线'));d.id='d236-jd';list.before(d);q('button',d).onclick=()=>{let t=q('#v4-jd-tier');if(!t)return;let o=Array.from(t.options).find(x=>x.text==='校招');if(o){t.value=o.value;t.dispatchEvent(new Event('change',{bubbles:true}));list.scrollIntoView({block:'start'})}}};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>地编 · 雾港观景道</summary><p>材料解压后打开「先读我」。向东走六步，停下读坡角。存 A，路坎降为零，存 B。沿主路从 A 向东 12 步、南 20 步、东 18 步。再从仓库绕行，检查自己有没有漏过码头。另存工程，下次在其他组读回。</p><p>地形和植被实验的「换入自己的地形」可以接收这份 JSON。它们会重置玩家，按整张地图寻路，允许离开道路，也不要求经过 C。植被实验重新生成树木。写好观察再保存两版，离开页面前导出 JSON。切勿把模拟数据当成设备实测。</p>'+link(1,'去第一周 →')+'</details>'));
 if(name==='experiments'){
 let guide=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!guide)return;
 if(id==='terrain-sculpt')guide.innerHTML='<summary>入门任务 · 在山脊上开一道口子</summary><p>选山脊挑战，切到坡度视图，存 A。选定高，半径 10，强度 1，目标 1.2 米。在平面图正中 (20,20) 点两次，等路线出现后存 B。看陡坡样点减少多少。用「向目标探一步」巡查，或点步测用方向键走，踩到终点才算到达。</p>';
 if(id==='foliage-world')guide.innerHTML='<summary>入门任务 · 看不见的树还要加载吗？</summary><p>选山林预设，切到分区视图。把预算调到 10000 面，站在起点。加载半径调到 1，写下观察存 A。只改半径到 2 存 B。看看近档数量和加载总数，分别多了多少？再向前走，观察跨分区时的变化。</p>';
 }
};
v204LabManifest.t169Mount=['world-terrain-core-v236.js?v=236','world-terrain-ui-v236.js?v=236'];
v204LabManifest.f170Mount=['world-terrain-core-v236.js?v=236','world-forest-core-v236.js?v=236','world-forest-ui-v236.js?v=236'];
return {pack,data,addr,harbor}
})();
