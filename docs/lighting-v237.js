const lighting237=(()=>{const role='灯光',data=[["第一眼先看见工具箱，还是出口？","","你给雾港仓库值夜班。白班交代你找出黄箱里的扳手，警报响起就从右后方离开。先看日间图三秒，自己最先认出什么？","打开包里的先读我。日间存 A，换警报存 B。把两帧切成灰度再看。沿地上的箱影画一根指向来光的箭头。","我先看到箱盖，再看见右后方的门框。警报时我注意到亮牌，至于它是不是出口，还得看门和通道的形状。","交两张同机位截图。分开记你看到的东西和自己猜的光源位置。","机位、参考来源、首见物、照明线索","仓门、教学日间图、黄箱、影子向右后"],["哪盏灯照到了箱子的暗面","","正面发灰，是窗光太弱，还是另一盏灯把阴影抬得太高？","回到日间。先把补光滑到零，再把主光滑到零。每次只关一盏，复原后再试下一盏。画下两张明暗边界。","关掉左前方的主光，箱子投向右后的影子消失。只关补光时影子还在，球的右侧更暗。","灯位图上每个箭头都配一处变化。没看出差别的那盏可以先删掉试试。","灯号、试法、对照位置、观察","K、关闭主光、箱后地面、长影消失"],["把夜间氛围写成能试走的要求","","夜里维修时需要看清台面，停电后却要立即认出出口。两个目标放在同一帧，目光会被谁抢走？","写两个时刻的第一目标和不能丢的次要信息。盖住灯位图，只看渲染。为同学拟一道不提示方向的问题。","警报响后问「你打算往哪里走」。如果只看见警灯，却说不出门在哪，还得把门框和地面接起来。","交两条可由别人回答的问题。自评写成预测，受试者回答空着等实测。","时段、任务、必须保留、试读问题","夜间、修好机器、出口轮廓、你会在哪里停下来"],["把灰球、黄漆和墙面放在一张卡上","","黄箱在夜里变褐了。先挑一块本来就没有颜色的表面，看看它有没有跟着偏色。","用取样按钮选球、箱、墙，再点画面微调。记录像素坐标和 RGB。切换底色视图，查哪一处本来就偏黄。","灰球的底色三通道相同。光照画面出现差值时，先回查灯色和白平衡，别急着改漆。","在色卡上写明机位和显示模式。换镜头后重新选点。","表面、模式、观察量、含义","球、底色、三个通道相等、中性参照"],["灰球亮一档，细节还在吗？","","固定主光后，把曝光偏移从 0 调到 +1。照片里每个像素都会翻倍吗？","日间用球面中点存 A。只改曝光偏移存 B。比较线性输入倍率和成片 RGB。再调回 0，核对原值。","输入乘以二，亮部经过压缩，屏幕上的通道值不会都翻倍。记录偏移时要注明这里正值增亮。","三次取样的位置相同，回到起点的数值一致。把这个镜头另存作后续基准。","机位、偏移档、输入倍率、复核","仓门、+1、2、回零重取样"],["灯变暖和相机调暖是一件事吗？","","窗外仍是冷天光，台灯换成了暖灯泡。门那边的墙也该跟着变黄吗？","先固定白平衡 6500 K，主光由 6500 改为 3200 K。恢复后只改白平衡。看球面和门口两处。","改主光只影响它照到的区域，改相机白平衡会一起改变出口牌。课内色温换算只作视觉近似。","留三张有标签的图，标明改的是哪一端，以及哪处几乎没变。","版本、主光K、白平衡K、观察","暖灯、3200、6500、球与门分别取样"],["暗侧要留多少补光","","灰球背光面压黑时形体很清楚，旁边的箱扣却不容易找。","在同一帧选球的受光点与背光点。补光依次设为 0、0.5、1，记下两点灰度差。曝光始终为零。","若两点显示灰度为 142 和 58，差值是 84 级。它只描述这一帧，不能据此推出灯具的物理光比。","在三档里选一档，指出继续加光会令哪一层关系变平。","补光、亮点灰度、暗点灰度、差值","教学算例、142、58、84"],["高光里还剩几条边","","门牌很亮，数字却糊在一起。先判断是形状太小，还是亮部被压成同一块颜色。","切换越界提示，观察高亮像素分布。把曝光调高两档再还原，沿牌面选相邻点，查看 RGB 和直方图。","一条通道接近上限时另外两条还可能不同。只有回到成片对照字形，才知道标记还能不能读。","交原图与提示图，写出高低阈值。接近边界的像素不可直接当作曝光错误。","区域、显示判据、再检查、结论","门牌、任一通道≥250、降低曝光观察边缘、待判"],["移动主光，给箱影找个落点","","一道影子把通道边沿盖住了。保持机位不动，你会把窗光往哪边移？","看俯视图，X 正向在右。将主光 X 从 −3 改为 3。对照箱底和地面最远的影尖，给两版各画一条轴线。","灯从左边移到右边，箱影横向偏移也反了。影子长度还受灯高和物体高度影响。","标出 K 的三个坐标和箱底的参照点。把朝向画在图上。","灯号、X、Y、Z、预测影向","K、−3、4、3、右后方"],["给球勾边，别点亮整面墙","","灰球和后墙明度接近，转成灰度很难看清边缘。先想想哪一侧最需要分开。","选夜间，补光保持不动。把后侧轮廓灯从零慢慢升起，分别取球边和相邻墙面的值。","如果球边和墙面一起变亮，差值反而可能变小。先调灯位或缩小作用范围，再试强度。","交两处相邻色样和两张局部图，圈出勾边过亮的位置。","对象、对照点、变量、保留条件","灰球、右边与后墙、轮廓强度、边缘清楚"],["一盏大灯怎样改变影子边缘","","箱角贴着地面，影子伸向远处。哪一端应该先变软？","日间关闭补光，固定灯心和强度，将发光半径从 0 改到 1。分别沿接触点和远端横切阴影。","离箱子越远，越容易看见亮暗交叠的过渡。小样用有限个遮挡采样，出现条带时别把它误作地砖。","用相同缩放看两端。把半影和材质纹理分开标注。","半径米、切线、看哪里、限制","1、横切影尾、明暗过渡宽度、离散采样"],["谁抢走了维修台的注意力","","夜间来修设备的人一进门就看向出口。怎样让他先看到工位，同时还能找到回去的路？","保持台灯不变，单改门灯。把门框与台面各取一处，缩小画面，先比较形状再读数值。","我会先压低门灯，保留窄亮边。若地面也暗到看不见门槛，就要调整光区。","交完整画幅和两块小样。写明第一目标、不能丢的信息与回退条件。","时段、主目标、唯一调节、回退条件","夜间、维修台、门灯、台阶消失"],["把窗光和工作灯接在一起","","窗下的箱子清楚了，工位还需要一盏工作灯吗？","先只看窗光和环境光，再开补光当作台灯。挑箱侧和台沿两个点，看哪一盏决定了接触影的方向。","台灯是为了看见工作面。若墙上又出现一组同样深的影子，先缩小台灯范围。","保留单灯与合灯两帧，给每盏灯写一个必须存在的理由。","位置、灯号、用途、可能干扰","台沿、F、读清边界、双影"],["把仓库搬到露天会怎样","","卸货区没有顶棚。天气由晴转阴，最容易观察的是地上的影子，还是箱子的颜色？","切到堆场。启用平行光，固定曝光。先改变来光方向，再把天空补光单独加大。分别记影长和暗侧读数。","平行光改变的是投射方向。只提高天空补光，阴影会变浅，落点应基本不动。","交晴天和阴天草案，附一个只改天空的中间版。标明课堂天空是均匀近似。","环境、保留项、改动、观察","堆场、太阳方向、天空补光、暗侧变亮"],["不用绿色，怎样让人找到出口","","仓库停电，门牌换成白色，玩家还知道往哪里走吗？","选警报，切灰度。先熄灭门灯，再逐步打开。只看门牌、竖直边和门前地面，标出视线中断的位置。","亮牌可以引人抬头，但没有门框和地面，玩家可能以为那里只是指示牌。","给出一张带方向标记的图和一张无标记测试图。不能只用红绿区分路线。","引导起点、接力位置、玩家动作、失效表现","亮牌、门槛、向门靠近、停在牌下"],["从仓门往里走两步，再看一遍","","在远处看得见出口，走近维修台，箱子会不会把门口挡住？","选仓门、近处、侧边三个机位，每处存两套灯光图。按同一顺序看两遍，写下哪一个机位开始认不出出口。","若两版都只在侧边丢失门框，先查遮挡，再考虑加灯。几何问题交给地编一起看。","同机位两张一组。自己预测和别人实际找到出口的时间分栏。","机位、版本、看见的线索、谁复查","侧边、警报、门牌上沿、地编"],["一盏灯换三种投射方式","","同样想照亮黄箱，平行光、点光和聚光分别会把多少光带到后墙？","固定主光方向参照，依次切三种灯。点光改变距离，聚光收窄锥角。每次记录箱面和门边的变化。","平行光移动时应看方向向量。聚光有边界，锥角收得过小，箱子的远角会掉出光区。","为室外天光、维修灯和定向提示各选一种设置。注明强度为教学系数。","用途、光型、调节、检查点","工位、聚光、锥角、箱子远角"],["关掉动态影后，物体还贴地吗？","","关影能省下什么，又会破坏哪条空间线索？","选日间，切换主光投影开关。看箱根是否仍和地面连在一起。再查帧样本里同一机位的代价。","静帧足以检查接触感，无法证明移动时不会闪烁。另在引擎里移动一件道具，检查阴影是否跟随。","把静态观察、模拟成本和待做的动态测试写在三列里。","测试、接触感、耗时依据、待验","关主光影、箱底变轻、教学样本、移动跟随"],["镜头转过去，球上还映着门吗？","","球面上的亮条随着观察位置在动。它是材质自带的纹理，还是环境反射？","打开球面反射，记下亮牌的位置。对照关反射和开反射的同一帧，再换侧边机位。回到底色图排除纹理。","练习用一条反射射线查找场景里的亮面。项目中可让门牌离开画面，检验屏幕空间反射缺了哪些信息。","写清练习算法和引擎待比方案。比较时保持材质一致。","物体、变量、固定项、待验证","灰球、反射开关、底色与机位、屏幕边缘"],["墙后有一条亮线，先查什么？","","主光投影关掉以后，箱后那片地面亮了。有人把它报成漏光，你会怎样复现？","记录机位和灯号。依次看底色、单灯和完整画面，恢复主光遮挡，再看亮线。不要同时去调曝光。","只有关闭遮挡时亮线才出现，先检查灯是否参与投影。若问题仍在，再查薄面、法线和偏移。","给接手者一组复现步骤、一个排除项和两张同位置截图。","机位、复现动作、排除项、下一查","仓门、关主光影、底色不变、遮挡设置"],["雾里还能看见多远的门？","","近处工具箱还清楚，远处门框先消失。能据此说体积光已经做好了吗？","固定灯和曝光，把雾系数从 0 提到 0.08。对照前后两个物件的取样差。再读手册里体积雾与局部灯相互作用的部分。","小样按距离混合雾色。距离十米时原色权重约为 exp(−0.8)＝0.45。它没有计算光束中的散射。","交远近两对取样，列出必须到引擎里检查的光束和成本。","距离米、系数、原色权重、引擎待测","10、0.08、0.45、体积阴影"],["跨过后期体积的边界","","脚还在门外，墙面色调已经变了。怎样看出这段变化是跟着位置走的？","打开过门表，先定全局基线，再算局部效果权重。对照距边界 4、2、0 米三处。沿原路后退再查。","课堂用四米线性过渡，离边界两米时局部权重为一半。真实项目还要核对优先级和体积权重。","画一条位置与权重的曲线，单独标注引擎的额外设置。","边界外米、半径米、课堂权重、待核","2、4、0.5、优先级"],["同一张底片调冷暖两版","","白平衡已定，导演想看一版冷清和一版温暖的仓库。重新打灯会让这次比较失去什么？","用同一日间底图。保持灯位、白平衡和曝光不变，分别选冷调与暖调。比较黄箱和门灯还能否区分。","调色影响最终画面。若暖版把墙也染成近似箱子的颜色，回退一点，保留任务物的差别。","交中性和两张调色图，注明颜色处理顺序，不把风格选择写成校色结论。","基线、风格、保持、复查","中性、冷调、灯光和曝光、黄箱识别"],["门口突然变亮，是时间还是位置？","","站到同一个门槛上不动，过了几秒画面还在变。先查体积边界还是眼适应？","过门表里找停步后的第 1、3、5 秒。位置不动时读曝光偏移，再把适应关掉重看。","若权重一直是 1，而曝光偏移逐渐接近目标值，应先查适应速度。移动和等待必须拆成两次试验。","交一条带时间点的曲线。另记目标第一次可认出的时刻，没有观察证据就空着。","停留秒、混合权重、曝光偏移档、判断","3、1、0.875、仍在适应"],["把一帧拆到灯光这一项","","仓门画面很流畅，一走近工位就慢下来。目标 60 帧，每帧一共能花多少毫秒？","打开帧样本。先算 1000÷60，分别标出总帧、GPU 与阴影三列。逐行找超时点，再回看机位。","近处第 2 帧合计 19.4 毫秒，比约 16.67 多 2.73。阴影已包含在 GPU 内，再加一次会重复。","注明分辨率、时段和样本性质。练习使用模拟数据，实测栏先留空。","机位、目标帧率、总毫秒、超出毫秒","近处、60、19.4、2.73"],["哪一盏灯值得先查","","项目组问能不能把雾关掉。你要先查清楚关雾和关投影各省多少。","把基线、只关后灯影、只关雾按机位和帧号对齐。用原版 GPU 时间分别减去两版的 GPU 时间。","近处第 2 帧原版 19.0，停用后灯影 16.4，关雾 18.2。前者省 2.6 毫秒，还要看影子是否重要。","列出下一轮先试哪一项，附上会影响决定的画面证据。","同一帧、基线GPU、改后GPU、节省毫秒","近处2、19.0、16.4、2.6"],["先保住玩家脚边的影子","","改版的一角暗下来，游客又找不到出口。一刀切关掉所有阴影之后，该先把哪盏恢复？","给主光、辅光、轮廓灯、门灯标出必须保持的线索。查帧样本的修订版，逐个复核近处和侧边。","我保留主光接触影，先拿后灯影试验。若侧边机位出现穿墙亮斑，就得缩范围或回退。","为每项节省配一个画质底线和回滚条件。","灯号、改动、保留项、回滚信号","R、关后灯投影、主光接触影、墙缝亮斑"],["平均过了，最慢一帧呢？","","修订版三帧平均耗时已经达标，为什么还不能把工位标绿？","按三个机位分别求修订版总耗时均值和最大值。用超过 16.67 毫秒的帧数核对，再查画质备注。","近处三帧 15.8、16.2、17.2 毫秒，平均 16.4。最后一帧超时，要补采更长片段。","明确短样本的局限。交一张含最慢帧与缺陷位置的复查表。","机位、平均毫秒、最大毫秒、超时帧数","近处、16.4、17.2、1"],["让同事在另一个工程复原灯位","","交接时对方只收到一张漂亮的夜景，怎么知道门边亮的是哪一盏？","导出工程和灯位表，在下一组读回。按灯号核对位置、类型、色温来源和强度，再指出哪几项不能直接照搬进引擎。","K 灯的强度是课堂系数。移植时应核对引擎单位、衰减与曝光，按固定样点重新匹配。","交一份四灯清单。让接手者关掉一盏，确认两边说的是同一处。","灯号、说明、计量、复核","K、窗侧主光、教学系数、关灯看箱影"],["锁定机位与输出设置","","两张图大小不一，球也变大了。此时能比较边缘亮度吗？","分别导出 A 和 B。查像素宽高、机位、诊断视图和处理设置。先做一组故意不同的机位，看看哪些证据不能配对。","底色视图不能和最终画面直接比较曝光。展示空间变化时可以换机位，但要单独成对。","把输出说明和文件名放在一起。图像浏览器缩放不改变源文件尺寸。","版本、画面、机位、配对条件","A、成片、仓门、同分辨率和镜头"],["把双时段对照剪成一段路","","观众先看到夜景又跳到另一间屋子，怎样让他看懂你只改了光？","先在仓门切换两种状态，再按近处、侧边顺序重放。写下每个切点和该看的物件，进引擎后按同一路径连续录制。","先用两秒固定窗框位置，第三秒切夜景。工具箱仍在原处，观众能顺着箱影看到主光方向变了。","交一份分镜和配对静帧。最终录像另标设备、相机速度与帧率。","片中位置、机位、动作、观察点","第3秒、仓门、切夜景、箱影"],["用一处暗角讲清取舍","","面试官指着右边问，为什么门口还留了一盏灯？你准备用哪两张图回答？","并排放同机位的开灯与关灯帧。圈门槛，写改动、画面得失和还要查的成本。把练习数据和实机结果分区。","门牌能引人抬头，门槛的亮边才接上通道。我会保留这处提示，先查远处后灯的投影成本。","交一页案例。说清哪项来自自己对照，哪项只是模拟算例，哪项尚无证据。","决策、画面证据、成本来源、待测","保留门灯、门框两帧、课内模拟、目标机GPU"]],jd="https://kurogame.jobs.feishu.cn/campus/position/7674879661679085834/detail",jj="https://www.career.zju.edu.cn/jyxt/sczp/zpztgl/ckZpgwXq.zf?zpxxbh=5AA6D8F20ADDD31CE0653A68DD0E9B18",names=["三秒看图","曝光与中性灰","主光与影子","室内外导视","灯型与遮挡","过门与调色","一帧的预算","交接与复拍"],refs=[["80 Level · 地下设施怎么选布光参考","https://80.lv/articles/how-to-set-up-lighting-for-games-in-unreal-engine-part-1","看作者如何从参考板定下光照条件。给你的日间与警报各找一个能支持判断的视觉细节。"],["Epic · 自动曝光","https://dev.epicgames.com/documentation/unreal-engine/auto-exposure-in-unreal-engine?lang=en-US","对照手动曝光和直方图测光。固定相机后，哪些设置仍会改变成片亮度？"],["Epic · 为场景打光","https://dev.epicgames.com/documentation/unreal-engine/artist-02-light-a-scene?lang=zh-CN","把教程里每种光的作用画在一张小图上。要让影子转向，该动哪一盏？"],["80 Level · Hugo Lafont 的多时段重照","https://80.lv/articles/breakdown-ue5-abandoned-observatory-cinematic-relighting-studies","观察同一地点怎样换时段。你能找出没动过的三条轮廓吗？"],["Epic · 灯光类型与移动性","https://dev.epicgames.com/documentation/unreal-engine/light-types-and-their-mobility-in-unreal-engine?lang=en-US","分开看投射形状与更新方式。哪些变化需要运行时计算？"],["Epic · 后期处理体积","https://dev.epicgames.com/documentation/unreal-engine/post-process-effects-in-unreal-engine?lang=en-US","用混合半径解释门外的变化，再找出眼适应与位置混合的区别。"],["Epic · 性能分析入门","https://dev.epicgames.com/documentation/unreal-engine/introduction-to-performance-profiling-and-configuration-in-unreal-engine?lang=en-US","先确认瓶颈落在哪个处理阶段。如何判断降了阴影以后总帧时却没变？"],["GDC · Insomniac 的照明制作与取舍","https://gdcvault.com/play/1027792/Recalibrating-Our-Limits-Lighting-on","留意团队怎样同时谈画面目标与制作约束。把自己的选择缩成一张能复验的对照图。"]],sources=[["80 Level · 废弃天文台","https://80.lv/articles/breakdown-ue5-abandoned-observatory-cinematic-relighting-studies","先找相机，再看日照改变了哪些区域。"],["80 Level · 科幻室内重照","https://80.lv/articles/relighting-sci-fi-environment-tips-and-tricks","比较原始场景和重照版，观察局部亮点与整体反差。"],["Epic · 体积雾","https://dev.epicgames.com/documentation/unreal-engine/volumetric-fog-in-unreal-engine?lang=en-US","把灯具参与雾效的设置和 GPU 开销放在一起读。"]],how=["日间存 A，警报存 B。看看箱影、工位和门框，写下第一眼看见了什么。","点灰球与暗侧，再调曝光。用两处读数解释变化。","固定仓门机位，换一次灯位，看看箱影朝哪里偏。","从仓库切到堆场，再移到侧边看门。每种机位单独配对。","先选一盏灯，再换光型。底色不变时，观察亮边和遮挡。","先移动距离滑块，再调停留时间。把经过门口和站在原地的变化拆开。","从近处第二帧开始，只关后灯影，比较前后两版，再检查修订版的最慢帧。","把两版参数交给下一位同学。读回工程后试着重拍同一帧。"],brief='先看同一地点的不同光线，找一处没有移动过的东西。顺着它的影子看，往往比单看颜色更容易弄清光从哪里来。';
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}


function warehouse(){
 const W=480,H=288,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),unit=(x,y,z)=>{let r=Math.sqrt(x*x+y*y+z*z)||1;return [x/r,y/r,z/r]},gray=(r,g,b)=>Math.round(.2126*r+.7152*g+.0722*b);
 const cameras=[[0,2.35,8.5],[0,1.95,6.7],[-2.2,2.15,7.6]];
 const fields=[['key','K 主光',0,5,.1],['kx','K 水平 X',-5,5,.5],['temp','K 近似色温 K',2000,9000,100],['radius','K 发光半径 m',0,1.5,.1],['fill','F 台灯补光',0,4,.1],['rim','R 后侧轮廓',0,4,.1],['exit','D 门灯',0,4,.1],['amb','环境补光',0,.7,.01],['ev','曝光偏移（档）',-3,3,.25],['wb','白平衡 K',2000,9000,100],['fog','距离雾系数',0,.2,.01]];
 const opts={cam:['机位','仓门','近处','侧边'],view:['画面','成片','灰度','底色','越界提示'],mode:['主光类型','点光','平行光','聚光'],grade:['调色','中性','冷调','暖调']};
 const init={cam:0,view:0,mode:0,grade:0,amb:.12,key:2.6,kx:-3,fill:.5,rim:.4,exit:.4,radius:0,temp:6500,wb:6500,ev:0,fog:0,shadow:true,reflect:false,yard:false};
 const presets={day:init,night:{...init,amb:.03,key:.3,temp:8500,fill:2.3,rim:.8,exit:.85},alarm:{...init,amb:.02,key:.1,temp:7800,fill:.15,rim:.2,exit:3.4},yard:{...init,amb:.24,key:1.5,fill:0,rim:0,exit:0,yard:true,mode:1}};
 const fixtures=c=>[['K',c.kx,4,3,c.key,c.temp],['F',2,2.5,1.8,c.fill,3200],['R',.7,2.8,-2,c.rim,8500],['D',3,2.4,-3,c.exit,4800]];
 const boxes=[
 [-2.45,0,.15,-.96,.88,1.23,3],[-2.51,.88,.09,-.9,1,1.29,4],[-1.83,.72,1.23,-1.54,.98,1.27,5],
 [-.75,.73,-1.05,1.72,.9,.68,6],[-.68,0,.32,-.49,.73,.61,7],[1.42,0,.32,1.61,.73,.61,7],[-.68,0,-1,-.49,.73,-.77,7],[1.42,0,-1,1.61,.73,-.77,7],
 [-7,-.4,-5,7,0,9,1],[-7,0,-5.2,7,7,-5,2],[2,0,-5,4,2.8,-4.92,8],[1.89,0,-5,2.02,2.94,-4.82,9],[3.98,0,-5,4.11,2.94,-4.82,9],[1.89,2.8,-5,4.11,2.94,-4.82,9],
 [2.4,3.08,-5,3.6,3.42,-4.75,10],[2.96,3.12,-4.75,3.05,3.36,-4.71,8],[2.85,3.23,-4.75,3.16,3.32,-4.71,8],
 [-7.1,0,-5,-7,7,9,2],[7,0,-5,7.1,7,9,2]];
 const colors=[[.32,.48,.67],[.31,.32,.34],[.22,.27,.32],[.92,.46,.04],[.99,.66,.07],[.14,.15,.16],[.38,.24,.16],[.12,.16,.19],[.08,.14,.16],[.68,.73,.68],[.32,.95,.78],[.48,.48,.48]];
 const labels=['天空','地面','墙面','黄箱','箱盖','箱扣','台面','桌脚','门板','门框','门牌','灰球'];
 function hit(x,y,z,a,b,c,end,lit,yard){
 let max=end,index=-1,axis=0,ox=x-.33,oy=y-1.52,oz=z+.12,t=ox*a+oy*b+oz*c,disc=t*t-ox*ox-oy*oy-oz*oz+.62*.62;
 if(disc>0){let r=-t-Math.sqrt(disc);if(r>.0001&&r<max){if(lit)return true;max=r;index=11}}
 let ia=1/(a||1e-10),ib=1/(b||1e-10),ic=1/(c||1e-10);
 for(let i=0,n=lit?9:yard?10:boxes.length;i<n;i++){
 let v=boxes[i],x1=(v[ia>0?0:3]-x)*ia,x2=(v[ia>0?3:0]-x)*ia;if(x1>=max||x2<=0)continue;
 let y1=(v[ib>0?1:4]-y)*ib,y2=(v[ib>0?4:1]-y)*ib;if(y1>x2||y2<x1||y1>=max||y2<=0)continue;
 let z1=(v[ic>0?2:5]-z)*ic,z2=(v[ic>0?5:2]-z)*ic,r=Math.max(x1,y1,z1);
 if(r>.0001&&r<max&&r<=Math.min(x2,y2,z2)){if(lit)return true;max=r;index=v[6];axis=r===x1?(a>0?-1:1):r===y1?(b>0?-2:2):(c>0?-3:3)}
 }
 if(lit)return false;
 if(index<0)return [0,0,0,0,0,0,0,max];
 let X=x+max*a,Y=y+max*b,Z=z+max*c;
 return index===11?[11,X,Y,Z,(X-.33)/.62,(Y-1.52)/.62,(Z+.12)/.62,max]:[index,X,Y,Z,Math.abs(axis)===1?Math.sign(axis):0,Math.abs(axis)===2?Math.sign(axis):0,Math.abs(axis)===3?Math.sign(axis):0,max]
 }
 function temp(k){let v=(k-6500)/4500;return v<0?[1,1+.41*v,1+.81*v]:[1-.42*v,1-.16*v,1]}
 let geometry,tag;
 function render(c){
 let cam=cameras[c.cam],id=c.cam+'-'+c.yard;
 if(tag!==id){tag=id;geometry=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){let [a,b,d]=unit(x+.5-W/2,H*.36-y-.5,-W*.65);geometry.push(hit(...cam,a,b,d,50,false,c.yard))}}
 let tint=temp(c.wb),gain=2**c.ev,lights=fixtures(c).filter(l=>l[4]>0).map(l=>[...l,temp(l[5]),unit(l[1],l[2],l[3])]),img=new Uint8ClampedArray(W*H*4),hist=Array(16).fill(0),high=0,low=0,marks={},grade=[[1,1,1],[.8,.95,1.18],[1.2,1,.79]][c.grade];
 for(let i=0;i<W*H;i++){
 let [k,x,y,z,nx,ny,nz,d]=geometry[i],base=colors[k],r=c.amb,g=c.amb,b=c.amb;
 if(!k){r=g=b=1.8}
 if(k===10){r=g=b=.2+c.exit*.72}
 if(c.view!==2&&k&&k!==10){
 for(let l of lights){
 let key=l[0]==='K',sun=key&&c.mode===1,dx=l[1]-x,dy=l[2]-y,dz=l[3]-z,dist=Math.sqrt(dx*dx+dy*dy+dz*dz)||.001;
 if(key&&c.mode===2&&(dx*l[7][0]+dy*l[7][1]+dz*l[7][2])/dist<.91)continue;
 if(sun){[dx,dy,dz]=l[7];dist=1}
 let fall=(nx*dx+ny*dy+nz*dz)/dist;if(fall<=0)continue;
 let f=fall*l[4]*(sun?1:12/(3+dist*dist));
 if(!key||c.shadow){
 let samples=key&&c.radius>0?9:1,count=0;
 for(let j=0;j<samples;j++){
 let m=key?c.radius*(sun?.08:1):0,u=dx+((j%3)-1)*m,v=dy,w=dz+(Math.floor(j/3)-1)*m;if(j===0&&samples===1){u=dx;w=dz}
 let len=Math.sqrt(u*u+v*v+w*w)||1;
 if(!hit(x+nx*.002,y+ny*.002,z+nz*.002,u/len,v/len,w/len,sun?30:len,true,c.yard))count++
 }f*=count/samples
 }
 r+=l[6][0]*f;g+=l[6][1]*f;b+=l[6][2]*f
 }
 }
 let rgb=[base[0]*r,base[1]*g,base[2]*b];
 if(c.reflect&&k===11){let [a,h,j]=unit(x-cam[0],y-cam[1],z-cam[2]),dot=2*(a*nx+h*ny+j*nz),ref=hit(x+nx*.003,y+ny*.003,z+nz*.003,a-dot*nx,h-dot*ny,j-dot*nz,50,false,c.yard)[0];for(let u=0;u<3;u++)rgb[u]=rgb[u]*.48+colors[ref][u]*(ref===10?c.exit:.55)}
 let fog=Math.exp(-c.fog*d),out=rgb.map((v,j)=>Math.round(255*Math.sqrt(clamp(c.view===2?base[j]:(1-Math.exp(-v*gain/tint[j]))*grade[j]*fog+[.25,.31,.38][j]*(1-fog)))));
 let lum=gray(...out),bright=Math.max(...out)>=250,dark=lum<=18;
 high+=+bright;low+=+dark;hist[lum>>4]++;
 if(c.view===1)out=[lum,lum,lum];if(c.view===3)out=bright?[255,76,40]:dark?[52,149,255]:[lum,lum,lum];
 img.set([...out,255],4*i);
 if(k===11||k===3||k===2||k===9){let v=marks[k]??=[0,0,0];v[0]+=i%W;v[1]+=Math.floor(i/W);v[2]++}
 }
 return {img,hist,high,low,at:(x,y)=>{let i=y*W+x,[r,g,b]=img.slice(4*i,4*i+3);return [labels[geometry[i][0]],x,y,r,g,b,gray(r,g,b)]},mark:k=>{let v=marks[k];if(!v)return null;let x=Math.round(v[0]/v[2]),y=Math.round(v[1]/v[2]),min=Infinity,p;for(let i=0;i<geometry.length;i++)if(geometry[i][0]===k){let X=i%W,Y=Math.floor(i/W),n=(X-x)**2+(Y-y)**2;if(n<min){min=n;p=[X,Y]}}return p}}
 }
 return {W,H,fields,opts,init,presets,fixtures,render}
}

function desk(warehouse,csv,frameTable){
 const {W,H,fields,opts,init,presets,fixtures,render}=warehouse(),q=id=>document.getElementById(id),cp=x=>JSON.parse(JSON.stringify(x)),ctx=q('stage').getContext('2d'),hx=q('hist').getContext('2d'),checks=['shadow','reflect','yard'];
 let c=cp(init),pair=[[252,137],[157,164]],which=0,ab={},scene,timer,first=true;
 function read(){return pair.map(p=>scene.at(...p))}
 function info(){
 let spots=read();q('samples').textContent=spots.map(([m,x,y,r,g,b,l],i)=>(i?'② ':'① ')+m+' ('+x+', '+y+')　RGB '+[r,g,b].join('/')+'　灰度 '+l).join('\n')+'\n两点相差 '+Math.abs(spots[0][6]-spots[1][6])+' 级。';
 pair.forEach(([x,y],i)=>{let p=q('dot'+i);p.style.left=100*(x+.5)/W+'%';p.style.top=100*(y+.5)/H+'%'});
 for(let i of [0,1])q('pick'+i).setAttribute('aria-pressed',i===which);
 }
 function paint(){
 if(timer)cancelAnimationFrame(timer);timer=null;
 scene=render(c);ctx.putImageData(new ImageData(scene.img,W,H),0,0);
 if(first){pair=[scene.mark(11),scene.mark(3)];first=false}
 hx.clearRect(0,0,320,68);let max=Math.max(...scene.hist);
 scene.hist.forEach((n,i)=>{hx.fillStyle=i===0?'#6ebee5':i===15?'#ff794c':'#e9cf94';let h=n*64/max;hx.fillRect(i*20+1,66-h,18,h)});
 q('count').textContent='输入 ×'+(2**c.ev).toFixed(2)+'　高亮 '+scene.high+' 像素　暗部 '+scene.low+' 像素';
 q('plan').innerHTML=fixtures(c).map(([k,x,y,z,p])=>'<span style="left:'+((x+6)/12*100)+'%;top:'+((z+5)/10*100)+'%;opacity:'+(p?1:.4)+'">'+k+'</span>').join('');
 info()
 }
 function sync(){
 for(let [k]of fields){q(k).value=c[k];q(k+'V').textContent=c[k]}
 for(let k in opts)q(k).value=c[k];
 for(let k of checks)q(k==='yard'?'outside':k).checked=c[k];paint()
 }
 function update(k,val){c[k]=val;if(q(k+'V'))q(k+'V').textContent=val;if(timer)cancelAnimationFrame(timer);timer=requestAnimationFrame(paint)}
 for(let [k]of fields)q(k).oninput=e=>update(k,+e.target.value);
 for(let k in opts)q(k).onchange=e=>update(k,+e.target.value);
 for(let k of checks)q(k==='yard'?'outside':k).onchange=e=>update(k,e.target.checked);
 for(let k in presets)q(k).onclick=()=>{c={...presets[k],cam:c.cam};q('note').value='';sync()};
 for(let i of [0,1])q('pick'+i).onclick=()=>{which=i;info()};
 for(let k of [11,3,2,9])q('find'+k).onclick=()=>{if(timer)paint();let xy=scene.mark(k);if(!xy){q('samples').textContent='当前画面里看不见这一项。切回仓库，或换个机位。';return}pair[which]=xy;info()};
 q('stage').onclick=e=>{if(timer)paint();let r=e.target.getBoundingClientRect();pair[which]=[Math.min(W-1,Math.floor((e.clientX-r.left)*W/r.width)),Math.min(H-1,Math.floor((e.clientY-r.top)*H/r.height))];info()};
 function record(){if(timer)paint();return cp({c,pair,note:q('note').value})}
 function set(s){c=cp(s.c);pair=cp(s.pair);q('note').value=s.note;sync()}
 function show(){
 let {A,B}=ab;for(let k of ['A','B']){
 let x=ab[k];q('restore'+k).disabled=!x;if(!x)continue;
 let t=render(x.c);q('frame'+k).getContext('2d').putImageData(new ImageData(t.img,W,H),0,0);
 q('cap'+k).textContent=opts.cam[1+x.c.cam]+' · '+opts.view[1+x.c.view]+' · 偏移 '+x.c.ev+' 档 · 灰度 '+x.pair.map(p=>t.at(...p)[6]).join(' / ')+'　'+x.note
 }
 let f=s=>JSON.stringify([s.c.cam,s.c.view,s.c.yard,s.pair]);
 q('diff').textContent=!A||!B?'先后保存 A 和 B，机位与取样位置尽量保持不动。':(f(A)===f(B)?'画幅、视图和取样位置相同。':'机位、环境、视图或取样位置不同，先核对再比较。')+'改动项　'+[...fields.map(([k,n])=>[k,n]),...Object.entries(opts).map(([k,a])=>[k,a[0]]),['shadow','主光投影'],['reflect','球面反射'],['yard','堆场']].filter(([k])=>A.c[k]!==B.c[k]).map(([k,n])=>n).join('、')
 }
 for(let k of ['A','B']){q('save'+k).onclick=()=>{ab[k]=record();show()};q('restore'+k).onclick=()=>{if(ab[k])set(ab[k])}}
 function save(n,x){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([x]));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
 q('png').onclick=()=>{if(timer)paint();q('stage').toBlob(b=>save('仓库-'+opts.cam[1+c.cam]+'-'+opts.view[1+c.view]+'.png',b))};
 q('json').onclick=()=>save('雾港照明.json',JSON.stringify({version:237,current:record(),ab},null,2));
 q('csv').onclick=()=>{let rows=[['方案','机位','视图','点','表面','X','Y','R','G','B','灰度','曝光偏移档','主光K','白平衡K','说明']];
 for(let [key,x] of Object.entries({...ab,当前:record()})){let d=render(x.c);x.pair.forEach((p,i)=>rows.push([key,opts.cam[1+x.c.cam],opts.view[1+x.c.view],i+1,...d.at(...p),x.c.ev,x.c.temp,x.c.wb,x.note]))}save('仓库两点对照.csv',csv(rows))};
 q('lamps').onclick=()=>save('仓库灯表.csv',csv([['灯号','X或向量','Y或向量','Z或向量','强度系数','近似色温K','类型','投影'],...fixtures(c).map(r=>[...r,r[0]==='K'?opts.mode[1+c.mode]:'点光',r[0]!=='K'||c.shadow?'开':'关'])]));
 q('file').onchange=async e=>{let file=e.target.files[0];if(!file)return;e.target.value='';
 function valid(o){let x=o.c;return typeof o.note==='string'&&o.note.length<=340&&Object.keys(x).length===Object.keys(init).length&&fields.every(([k,,a,b])=>Number.isFinite(x[k])&&x[k]>=a&&x[k]<=b)&&checks.every(k=>typeof x[k]==='boolean')&&Object.keys(opts).every(k=>Number.isInteger(x[k])&&x[k]>=0&&x[k]<opts[k].length-1)&&Array.isArray(o.pair)&&o.pair.length===2&&o.pair.every(p=>Array.isArray(p)&&p.length===2&&p.every((v,i)=>Number.isInteger(v)&&v>=0&&v<(i?H:W)))}
 try{if(file.size>60000)throw Error();let d=JSON.parse(await file.text());if(d.version!==237||!valid(d.current)||!Object.keys(d.ab).every(k=>['A','B'].includes(k)&&valid(d.ab[k])))throw Error();
 ab=d.ab;for(let k of ['A','B']){q('frame'+k).getContext('2d').clearRect(0,0,W,H);q('cap'+k).textContent=''}set(d.current);show();q('msg').textContent='已读回照明工程。'}catch{q('msg').textContent='文件未读入。请选择本练习导出的雾港照明.json。'}}
function crossing(){let d=+q('dist').value,t=+q('time').value,v=+q('fade').value,r=+q('radiusZone').value,w=Math.max(0,1-d/r),adapt=q('eye').checked?w*(1-2**(-t/v)):0;
 q('distV').textContent=d+' m';q('timeV').textContent=t+' 秒';q('fadeV').textContent=v+' 秒';q('radiusZoneV').textContent=r+' m';
 q('readout').textContent='局部权重 '+w.toFixed(3)+'　曝光偏移 +'+adapt.toFixed(3)+' 档　输入 ×'+(2**adapt).toFixed(2);
 let pen=q('plot').getContext('2d');pen.fillStyle='#142028';pen.fillRect(0,0,450,125);
 for(let [get,color,b] of [[x=>Math.max(0,1-(6-x)/r),'#ffc685',6-d],[x=>q('eye').checked?w*(1-2**(-x/v)):0,'#85e6ed',t]]){
 pen.strokeStyle=pen.fillStyle=color;pen.lineWidth=2;pen.beginPath();for(let i=0;i<=120;i++){let x=i/20;pen.lineTo(20+x*68,108-92*get(x))}pen.stroke();pen.beginPath();pen.arc(20+68*b,108-92*get(b),5,0,7);pen.fill()}
 }
 if(q('plot')){for(let k of ['time','dist','fade','eye','radiusZone'])q(k).oninput=crossing;crossing()}
 if(q('trial')){let rec=frameTable();function compute(){let k=q('trial').value,n=q('framePos').value,t=1000/Number(q('fps').value),rows=rec.filter(r=>r[0]===k&&r[1]===n),original=rec.filter(r=>r[0]==='原版'&&r[1]===n);
 q('frameResult').textContent='目标 '+t.toFixed(2)+' ms　平均 '+(rows.reduce((s,x)=>s+Number(x[6]),0)/3).toFixed(2)+' ms　超时 '+rows.filter(x=>+x[6]>t).length+' / 3 帧';
 q('frameRows').innerHTML=rows.map((r,i)=>'<tr><td>'+r[2]+'</td><td>'+r[4]+'</td><td>'+r[6]+'</td><td>'+(+original[i][4]-r[4]).toFixed(1)+'</td><td>'+r[7]+'</td></tr>').join('')}
 for(let k of ['trial','framePos','fps'])q(k).onchange=compute;compute()}
 sync();show()
}
function page(g){
 let {fields,opts}=warehouse(),part=data.slice(g*4,g*4+4).map(([title,,task,step,ex,check,cols],n)=>'<article><h3>'+pad(g*4+n+1)+'　'+title+'</h3><p>'+task+'</p><p>'+step+'</p><details><summary>看一份示例</summary>'+ex+'</details><p>核对　'+check+'</p><small>填写 '+pad(g*4+n+1)+'-练习.csv　'+cols+'</small></article>').join('');
 let form=fields.map(([k,t,a,b,v])=>'<label>'+t+' <output id="'+k+'V"></output><input id="'+k+'" type="range" min="'+a+'" max="'+b+'" step="'+v+'"></label>').join(''),switches=Object.entries(opts).map(([k,[name,...items]])=>'<label>'+name+' <select id="'+k+'">'+items.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></label>').join('');
let extra=g===5?'<section><h2>走到门口，停三秒</h2><p>先缩短距离，看橙线的空间混合。到门口后再移动计时滑块，蓝线表示停步后的眼适应。两条曲线各走六格，横轴分别为从门外六米走到门口和等待零到六秒。</p><canvas id="plot" width="450" height="125" style="max-width:560px"></canvas><div class="parts">'+[['dist','距门外沿',0,6,4],['radiusZone','过渡半径',1,6,4],['time','原地停留',0,6,0],['fade','靠近目标一半所用时间',.5,3,1]].map(([k,n,a,b,x])=>'<label>'+n+' <output id="'+k+'V"></output><input type="range" id="'+k+'" min="'+a+'" max="'+b+'" step=".5" value="'+x+'"></label>').join('')+'</div><label><input id="eye" type="checkbox" checked> 开启曝光适应</label><p id="readout"></p><small>独立试算。权重为 1 减去距离除以半径，最低为零。曝光从 0 档向权重对应的档位逼近。课堂示例采用指数适应，不能代替引擎实测。</small></section>':g===6?'<section><h2>同一帧能省多少？</h2><p>课内模拟，1920 × 1080，夜间。只换一个条件。哪一版平均达标，却还有一帧超时？</p><label>版本 <select id="trial"><option>原版</option><option>只关后灯影</option><option>只关雾</option><option>修订</option></select></label><label>机位 <select id="framePos"><option>近处</option><option>仓门</option><option>侧边</option></select></label><label>目标帧率 <select id="fps"><option>60</option><option>30</option></select></label><p id="frameResult"></p><table style="font-size:14px;width:100%;text-align:left"><thead><tr><th>帧</th><th>GPU</th><th>总计</th><th>省下 GPU</th><th>观察</th></tr></thead><tbody id="frameRows"></tbody></table><small>单位毫秒。省下的时间以同机位、同帧号的原版为参照。三帧只够练习判断，无法推断完整项目的帧率。</small></section>':'';
 return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>雾港仓库 · '+names[g]+'</title><style>*{box-sizing:border-box}body{max-width:1140px;margin:auto;background:#14191e;color:#f2eee4;padding:16px;font:16px/1.6 system-ui,sans-serif;overflow-wrap:anywhere}h1{font-size:clamp(22px,4vw,32px);margin:0}article,aside,section{border:1px solid #465361;background:#1b2732;border-radius:12px;padding:15px;min-width:0}section{margin:16px 0}main,.parts,.sets{display:grid;grid-template-columns:1.45fr 1fr;gap:14px;align-items:start}.parts,.sets{grid-template-columns:1fr 1fr}.sets label{min-width:0}canvas{width:100%;display:block;border-radius:5px}#hist{width:min(100%,320px);border-bottom:1px solid #777}#screen{position:relative;margin:8px 0}#stage{cursor:crosshair}#screen i{position:absolute;pointer-events:none;width:14px;height:14px;border:2px solid #ffb300;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 1px black}#screen #dot1{border-color:#5eeaff}a,small,summary,output,h3{color:#ffc28c}small{font-size:14px}button,select,textarea,input{font:inherit;color:#fff;max-width:100%;accent-color:#ff964e}button,select,textarea{padding:8px 10px;margin:3px;background:#233c51;border-radius:7px;border:1px solid #6888a1}summary,button{cursor:pointer}button:hover,button:focus-visible,button[aria-pressed=true],.prime{background:#934013;border-color:#ffb26d}textarea,input:not([type=checkbox]){display:block;width:100%;margin:5px 0}input[type=range]{height:21px}#samples{white-space:pre-line;color:#a1e6dd;font-variant-numeric:tabular-nums}p{margin:6px 0}h2,h3{margin:5px 0}label{display:block}output{float:right}details{margin:9px 0}#plan{width:90%;height:154px;border:1px solid #748693;position:relative;margin:18px auto;background:linear-gradient(90deg,#2a404d 49.6%,#56717a 50%,#2a404d 50.4%)}#plan span{position:absolute;background:#ffba74;color:#101d23;border-radius:50%;padding:1px 7px;transform:translate(-50%,-50%)}@media(min-width:950px) and (min-height:860px){main article{position:sticky;top:7px}}@media(max-width:760px){main,.parts{grid-template-columns:1fr}body{padding:9px}article,aside,section{padding:10px}.sets{gap:5px}button{margin:3px 2px}}</style><body><small>GAME CAREER LAB　/　灯光　/　'+pad(g+1)+'</small><h1>雾港仓库 · '+names[g]+'</h1><p>'+how[g]+'</p>'+extra+'<main><article><button id="day">日间</button><button id="night">夜间</button><button id="alarm">警报</button><button id="yard">堆场</button><div id="screen"><canvas width="480" height="288" id="stage"></canvas><i id="dot0"></i><i id="dot1"></i></div><button id="pick0">① 橙圈</button><button id="pick1">② 蓝圈</button><button id="find11">球</button><button id="find3">箱</button><button id="find2">墙</button><button id="find9">门框</button><p id="samples"></p><small>先选点号，再点画面。也可以用物件名定位。保存画面时会隐藏标记。</small><div class="sets">'+switches+'</div><textarea id="note" rows="2" maxlength="280" placeholder="写下第一眼看见什么，只改了什么" aria-label="观察"></textarea><button class="prime" id="saveA">存 A</button><button class="prime" id="saveB">存 B</button><button id="png">保存画面</button><a href="#compare">看两版 ↓</a><details open><summary>灰度直方图 · 左暗右亮</summary><canvas id="hist" width="320" height="68"></canvas><p id="count"></p><small>任一通道 ≥250 标橙红，灰度 ≤18 标蓝。选择越界提示时，图表统计着色前的成片，点取读数来自当前显示画面。</small></details></article><aside><h3>四盏灯，一部相机</h3><label><input type="checkbox" id="shadow"> 主光投影</label><label><input type="checkbox" id="reflect"> 球面反射</label><label><input type="checkbox" id="outside"> 移走建筑</label>'+form+'<details><summary>灯位俯视图</summary><div id="plan"></div><small>上方朝后墙，右为 X 正向，下为 Z 正向。平行光 K 标示方向参照。Y 为高度。</small></details></aside></main><section id="compare"><h2>同一画幅看两版</h2><div class="parts">'+['A','B'].map(k=>'<div><canvas id="frame'+k+'" width="480" height="288"></canvas><p id="cap'+k+'"></p><button id="restore'+k+'">载入 '+k+'</button></div>').join('')+'</div><p id="diff"></p><button id="csv">两点对照表</button><button id="lamps">当前灯表</button><button id="json">另存工程</button><label>读回工程<input id="file" type="file" accept=".json"></label><p id="msg" role="status"></p><details><summary>数值怎么理解</summary>教学画面为 480 × 288，按射线求物体交点。灯强为系数。主光半径用九次遮挡检测近似，平行光以方向扰动模拟。球面只反射一次并简化被反射面着色。色温使用近似 RGB，曝光偏移每加一档输入乘二，压缩亮部后调色并按距离混入雾色。直方图与灰度只供同图比较。体积雾、烘焙、反射探针和真实帧耗要进项目查。读回时选择本页导出的 JSON。</details></section><div class="parts">'+part+'</div><section><h3>资料 · 联网阅读</h3><a href="'+refs[g][1]+'">'+refs[g][0]+' ↗</a><p>'+refs[g][2]+'</p></section><script>('+desk.toString()+')('+[warehouse,csv,frameTable].join(',')+')</script></body></html>'
}
function frameTable(){let frames=[['课堂模拟·1920×1080·夜间','机位','帧号','CPU毫秒','GPU毫秒','其中阴影毫秒','总毫秒','画面观察']];
 for(let [label,dt,ds,comment] of [['原版',0,0,'原版'],['只关后灯影',2.6,2.6,'复查墙缝'],['只关雾',.8,0,'远景层次减弱'],['修订',3.2,2.4,'观察阴影稳定性']]){
 for(let [pos,arr] of [['仓门',[14,15.5,15.2]],['近处',[19.0,19.4,20.4]],['侧边',[16.8,17.2,17.6]]])arr.forEach((v,i)=>frames.push([label,pos,i+1,8+i,(v-.4-dt).toFixed(1),(v*.3-ds).toFixed(1),(v-dt).toFixed(1),label==='修订'&&pos==='近处'&&i===2?'移动时亮边跳动':comment]))
 }
return frames}

async function pack(g){
 let {fixtures,presets,render}=warehouse(),frames=frameTable();
 let t=[['阶段','边界外距离米','半径米','局部权重','停留秒','自动适应偏移档','固定偏移档','看清目标了吗']];
 for(let x of [5,4,3,2,1])t.push(['靠近',x,4,Math.max(0,1-x/4),0,0,0,'']);
 for(let v of [0,1,2,3,4,5])t.push(['门口停步',0,4,1,v,1-2**(-v),0,'']);
 let b={'先读我.html':page(g),'帧样本.csv':csv(frames),'过门表.csv':csv(t),'灯位.csv':csv([['方案','灯号','X','Y','Z','灯强系数','近似色温K'],...['day','night','alarm'].flatMap(k=>fixtures(presets[k]).map(r=>[k,...r]))]),'试读表.csv':csv([['版本','机位','任务','首见物','首次识别秒','玩家原话','自评或他测','待调整'],...['日间','夜间','警报'].flatMap(k=>['仓门','近处','侧边'].map(p=>[k,p,'','','','','','']))]),'帧耗实测空表.csv':csv([['设备','版本','分辨率','时段','机位','帧号','CPU毫秒','GPU毫秒','总毫秒','画面代价','证据文件'],Array(11).fill('')]),'阅读表.csv':csv([['来源','网址','问题'],refs[g],...sources]),'练习说明.txt':'先解压，双击先读我.html。预设替换灯光和显示设置，保留机位。黄色工具箱在左，右后方是门。先切到成片，再分别标记球和箱，保存 A 和 B。点击另存工程，把 JSON 带到下一组。\n帧样本和过门表均为教学模拟，无真实设备数据。过门表采用线性距离权重和每秒向目标靠近一半的曝光模型。帧样本可对照同机位、同帧号的版本。各计时并行或含子项，请勿直接相加。用引擎时另填实测空表。\n静态参考请查看原始 RGB 的日间、夜间与警报图。可用浏览器打开对应图像。'};
 for(let i=g*4+1;i<=g*4+4;i++)b[pad(i)+'-练习.csv']=sheet(i);
 for(let [k,n] of [['day','日间'],['night','夜间'],['alarm','警报']]){
 let canvas=document.createElement('canvas');canvas.width=480;canvas.height=288;
 canvas.getContext('2d').putImageData(new ImageData(render(presets[k]).img,480,288),0,0);
 let blob=await new Promise(r=>canvas.toBlob(r,'image/png'));b[n+'.png']=new Uint8Array(await blob.arrayBuffer())
 }
 return b
}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 l237'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
.l237-kit,.l237-steps,.l237{scroll-margin-top:160px;overflow-wrap:anywhere}
.l237-kit summary,.l237-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.l237-kit summary:after,.l237-steps summary:after{content:' ＋'}
.l237-kit details[open]>summary:after,.l237-steps details[open]>summary:after{content:' －'}
.l237 a,.l237-kit a,.l237-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.l237-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.l237-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.l237-kit details{margin:7px 0}.l237-kit p{margin:6px 0}.l237-kit button{white-space:normal}
.l237-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.l237-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.l237-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
#l175-compare div,#r157-compare div{min-width:0;overflow-wrap:anywhere}
#l175-compare p,#r157-compare p{font-size:14px;line-height:1.65}
#l175-compare img,#r157-compare img{width:100%;max-width:100%}
#l175-metrics span,#r157-stats span{min-width:0;overflow-wrap:anywhere}
.l237-pairs{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))}.l237-pairs img{display:block;width:100%}.l237-pairs p{margin:4px 0}#r157-note,#l175-note{width:100%;box-sizing:border-box}.l237-pad textarea,.l237-pad input{width:100%;max-width:100%;box-sizing:border-box}.l237-pad textarea{background:#142534;color:#fff;padding:8px;min-height:76px}.l237-pad{overflow-wrap:anywhere;padding:10px 0;line-height:1.6}
@media(max-width:860px){.l175-lab :has(>#l175-compare)>*,.r157-lab :has(>#r157-compare)>*{grid-column:1/-1!important;min-width:0}
#l175-compare,#r157-compare{display:grid;width:100%;grid-template-columns:1fr!important}
#l175-note,#r157-note{width:100%}}
#r157-plan,#r157-canvas{width:100%;max-width:100%;touch-action:none}#r157-plan{height:auto;display:block}.r157-layout>*,.r157-layout section{min-width:0}.r157-screen{position:relative}.l237-dot{position:absolute;pointer-events:none;width:14px;height:14px;transform:translate(-50%,-50%);border:2px solid #ff9e52;border-radius:50%;box-shadow:0 0 0 1px #17222b;z-index:3}#r157-dot1{border-color:#60ddff}.l237-tools{line-height:1.65;padding-top:9px}.l237-tools button{margin:4px}.l237-tools button[aria-pressed=true]{border-color:#ff9637}.l237-tools p,#r157-compare p{overflow-wrap:anywhere}#l175-memo{display:block;width:100%;background:#142331;color:white;padding:9px}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">库洛 · 环境灯光校招索引 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>雾港仓库 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，先看两张同机位的画面，再填「'+pad(n)+'-练习.csv」。</p><details '+(n===1?'open':'')+'><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>换组前另存工程。练习里的曝光按档位调整，灯强用教学系数。需要引擎实测的项目先标待验证。</p></details>','study225 material225 l237-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-雾港仓库-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 为什么白天找箱子，夜里却要先找门？':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>先花半小时了解'+job+'的工作方向，半小时读两张同地点参考。一小时画出光向，一小时只改一盏灯，最后一小时给同机位两张图配上读数和判断。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 l237-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"场景有了模型以后，灯光师还要解决什么问题？"],[3,"把氛围感改写成一条能请玩家试读的要求。"],[29,"灯光交给谁复查，需要留下哪些灯号？"],[2,"先试关一盏灯，看看自己是否喜欢找这种差别。"],[12,"究竟应该先看见工作台还是门口？"],[16,"换个位置，刚才的提示还看得见吗？"],[15,"不用文字怎么提示出口？"],[3,"系统切换到警报，灯光应让谁先被看见？"],[9,"同一套灰盒，先打一盏窗光。"],[11,"接触影该从什么样的白盒开始查？"],[24,"换状态后，镜头会怎样适应？"],[20,"写一条别人可以复现的亮线问题。"],[29,"给光源和机位定一套简短编号。"],[5,"把灰球摆进场景作为中性参照。"],[30,"出图的视图、画幅和命名一致吗？"],[18,"门能动，影子需要跟着动吗？"],[15,"换成灰度也能看懂的信号是什么？"],[16,"邀请同学寻找出口，不要说出它在哪。"],[25,"一帧有多少预算能留给灯光？"],[26,"先测一次只关闭一个效果的结果。"],[31,"怎样让观众看懂只改过一项？"],[32,"拿出同机位两张图，解释为什么留下门灯。"],[27,"假设项目要降档，先关哪盏灯？"],[28,"平均达标后还要复查什么？"],[1,"找一块不会移动的投影参照。"],[9,"顺着影尖画出来光方向。"],[6,"换灯色与白平衡，观察房间两端。"],[23,"同一底片试做两套色调。"],[10,"轮廓光能否让球的边缘分开？"],[11,"改变光源大小，接触点有什么不同？"],[8,"怎样保住漆面最亮的一条细线？"],[30,"把对照图的显示模式写进交接说明。"]];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.l237=n;set('.v40-lesson-head h2',title);intro(el,n);
 if(goal){let jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(n===1&&legacy){let x=make('<details><summary>另存原版日夜观察表</summary></details>');q('details',x).append(legacy);q('.l237-kit',el)?.append(x)}
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(n===1||n===24||n===32?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 if(!guide)return;
 set('h3','动手做 · '+title,guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=["用浏览器打开离线小样，先做灰度观察。可把两张 PNG 拖进 PureRef 标注。","切到球面取样与直方图。手动锁曝光后，再进引擎观察自动适应。","对照动态灯位图、主光投影和发光半径。另在引擎中用光源形状参数复验。","切换仓门、近处和侧边机位。用纸笔把没看清的转角圈出来。","对照成片与底色。引擎阶段再检查移动性、反射和阴影偏差。","先看过门表。UE 后期处理体积与体积雾需另开工程验证。","在电子表格按同机位帧号配对。引擎里再用 GPU 分析器实测。","工程 JSON 读回，PNG 复拍。最终录像另记录镜头路线、分辨率和帧时。"][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 for(let term of all('summary small',el)){
 let s=term.closest('details');if(!s)continue;
 if(n===18&&term.textContent==='Lighting Contrast')s.innerHTML='<summary>动态阴影 <small>Dynamic Shadows</small></summary><p>场景或灯光变化时更新的阴影。移动一只箱子，观察它与地面接触的位置，再测多出来的渲染时间。</p>';
 if(n===30&&term.textContent==='Exposure')s.innerHTML='<summary>输出设置 <small>Output Settings</small></summary><p>生成图像时采用的画幅、尺寸、格式与颜色处理约定。比较同一组灯光时，先确认两张图使用相同设置。</p>'}
 let submit=all(':scope>p',guide).find(p=>p.textContent.includes('提交文件'));
 let artifact='带机位标注的双时段光影板|单灯与合灯示意|两个时段的任务简报|三种表面色卡|灰球基准与回零截图|暖光与白平衡三帧|三档补光取样|越界提示与原图|箱影方向与灯位图|球边与背景取样|软硬影局部对照|同一工位的两套焦点图|分灯与合灯稿|堆场晴阴两版和过渡稿|无标记灰度图与导视图|三机位对照|灯型选择表|投影开关对照|球面反射配对图|异常复现单|远近两处雾色取样|权重曲线|中性与冷暖两版|门口适应曲线|超时帧记录|单项减法表|保留灯与回退清单|三机位复测表|四灯交接表|带输出规格的对照图|分镜与配对帧|一页照明决策'.split('|')[n-1];
 if(submit){let old=submit.textContent.replace('提交文件：','');submit.textContent='先交　'+artifact+'，附本课练习表。';submit.after(make('<details><summary>进引擎后再补交</summary><p>'+old+'。附版本和复验条件。预演、预测或模拟样本请分开标注。</p></details>','l237-pad'))}
 if(n===1)set(':scope>ul>li','在两帧上标出首见物、来光方向和依据。',guide);
 if(n===32)set(':scope>ul>li:last-child','标清文件来源、使用许可和自己负责的部分。',guide);
 if(n<32){let f=q('.v202-finish',guide);if(f)f.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 for(let b of all(':scope>button',guide))if(b.textContent.includes('CSV')||b.classList.contains('w222-save'))b.remove();
 set(':scope>.career-source','练习表第一行是字段，第二行是示例。空行从自己的观察开始。',guide);
 let b=make('<button class="secondary">下载本课练习表</button><button class="secondary">另存步骤与资料</button>','actions225');
 b.firstChild.onclick=()=>v40Download(new Blob([sheet(n)],{type:'text/csv;charset=utf-8'}),pad(n)+'-练习.csv');
 b.lastChild.onclick=()=>v40Download(new Blob([csv([['课题','起点','操作','示例','复核','先交'],[title,begin,op,model,check,artifact],refs[g].slice(0,2),['岗位实例',jd],...all('.w222-compare a',guide).map(a=>[a.textContent,a.href])])],{type:'text/csv;charset=utf-8'}),pad(n)+'-步骤与资料.csv');guide.append(b)
}
v40MountLecture=function(root,t,s,m,l,lab=''){
 const el=main(root,t,s,m,l,lab);if(!el||t.name!==role)return el;const n=m*4+l+1;
 if(s===2&&data[n-1])mount(el,n);
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《雾港仓库》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周先照亮一只工具箱</h3><span class="tag">从灯光开始</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>白天找箱子，夜里找什么？</h4><p>场景已经搭好，你来决定怎么让人看清目标。</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>圈出一项可以通过两张图复核的任务</small></li><li>'+link(1,data[0][0])+'<br><small>固定仓门机位，标光向，保存日夜两张图</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时看岗位，半小时看参考。一小时画光向，一小时换灯，最后一小时对照截图。':'从仓门看进去，找一个光源和一条影子。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>去掉颜色再看</h4><p>只看灰度，工具箱和门还分得开吗？</p><p>有独立修改记录后，再看'+link(32,'如何展示过程')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 雾港仓库 →';let p=q('p',sel.parentElement);if(p)p.textContent='看看同一座仓库白天和停电时有什么变化。先试关一盏灯。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#l237-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>先分清题面和作者自己的选择</b><p>多入口场景和 UE 小屋可练习选机位。InGame Studios 灯光候选人回忆里提到双时段与优化，未公开原测试文件。练习时先写清两个时段分别要找什么。</p>'+link(3,'写目标')+'　'+link(16,'换机位'):'<b>从雾港仓库到《潮炉展厅》</b><p>检修和停电各保留一个任务焦点。预算题从 GPU 19 毫秒开始，列三种单项试验。面试要能区分看不清危险和自动曝光跳变。7 小时 Demo 另做同景双时段，实战再录一段同机位回放。</p>'+link(15,'暗部线索')+'　'+link(24,'曝光适应')+'　'+link(26,'查灯光耗时'));
 x.id='l237-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.l237||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.l237='1';a.href=addr(1);a.textContent='试打第一盏灯 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='同一座仓库，白天找到工具箱，断电后找到出口。'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#l237-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>从校招里找灯光任务</b><p>实习筛选下没有灯光记录时，可以切到校招。按站内收录的职责，'+job+'  提到了环境照明和玩家导向。<a href="'+jj+'" target="_blank" rel="noopener">诗悦网络 · 高校公告 ↗</a> 列出灯光方向，未列全单岗要求。这两条用来练习读岗位，实际开放情况请到招聘网站核实。</p><button type="button">切到校招</button>　'+link(15,'照出门槛')+'　'+link(25,'查帧耗'));d.id='l237-jd';list.before(d);q('button',d).onclick=()=>{let t=q('#v4-jd-tier');if(!t)return;let o=Array.from(t.options).find(x=>x.text==='校招');if(o){t.value=o.value;t.dispatchEvent(new Event('change',{bubbles:true}));list.scrollIntoView({block:'start'})}}};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>灯光 · 雾港仓库</summary><p>第一组材料解压后打开「先读我」。选日间，点灰球，存 A。只改变一盏灯，存 B。观察两点的读数，再切换警报，看原先的通道还能不能认出来。另存工程后，可到下一组读回。取样是画面读数，帧表附的是教学数据。</p><p>互动实验里的摄影棚用曝光倍率，仓库预演用偏移档。倍率 2 对应增加一档，但不同场景不能直接照搬像素值。摄影棚锁定机位后可点两处取样。研究站先确认入口，沿路走到下一处再按 E。存两版再导出对照，换时段会从入口重走。</p>'+link(1,'去第一周 →')+'</details>'));
 if(name==='experiments'){
 let guide=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!guide)return;
 if(id==='lighting-studio')guide.innerHTML='<summary>入门任务 · 关掉补光，哪一面先变暗？</summary><p>选三点布光，锁定机位。点选灯 2，把强度降到 0。分别点「选点 1」「选点 2」，在同一物件的亮侧和暗侧各轻点一下。写下观察，记录 A。只把强度调回 1.3，记录 B。读两处灰度变化。导出取样表。改了镜头或画幅，就重做一对。</p>';
 if(id==='space-lighting')guide.innerHTML='<summary>入门任务 · 终端亮了，沿路就一定看得清吗？</summary><p>切到夜间，选灯 2，把强度降到 0 存 A，调回 1.7 存 B。先确认入口，沿推荐路径步进或用 WASD 巡查，靠近地标再按 E。终端、升降台、出口都通过后再导出路线，看看哪个拐角依然太暗。</p>';
 }
};
v204LabManifest.l175Mount=['space-lighting-v175-core.js?v=20261210-175','station-light-ui-v237.js?v=237'];
for(let key of ['r157LightMount','r157ShaderMount'])v204LabManifest[key]=[v204LabManifest[key][0],'studio-light-ui-v237.js?v=237'];
return {pack,data,addr,warehouse}
})();