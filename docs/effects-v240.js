const effects240=(()=>{const role='特效',data=[["玩家看见哪一刻才知道修好了（Effect Brief）","","维修台收到输入，过一会儿才回报成功。打开「先读我」，先不看文字，找出环上缺口合起来的瞬间。","用默认值播放，停在 0、150、500 毫秒各存一张图。试一次提前取消，哪张图绝不能出现？","0 时缺口还在，150 毫秒环闭合，500 毫秒只剩台座。若取消也亮整圈，玩家会提前离开。","写三行简报，每行注明触发、视觉线索和玩家可以采取的动作。","时刻ms、触发、线索、行动","150、收到成功、环闭合、可以离开"],["把亮边和有效范围叠起来（Effective Range）","","维修台能覆盖多远由玩法决定。打开标尺，灰色虚线表示有效半径，向外散开的光点不扩大这个范围。","停在 100 毫秒存 A，把环半径从 80 改到 96 存 B。量右侧亮边到虚线的距离。","离中心 88 单位的信标落在 B 的亮边内，却超过 80 的范围。按 B 摆位置就会白跑一趟。","交两张同尺度叠图，写明单位、误差方向和一个会误判的位置。","规则半径、亮边半径、向外误差、观察点","80、96、16、88"],["不用颜色区别友方和干扰源（Telegraph）","","两种装置可能同时工作。把友方画成圆环，干扰源画成三角，再去考虑给它们上什么颜色。","100 毫秒时分别存圆与三角，打开灰度并交换颜色。先看外形，再问同学是否能说出含义。","两张图去掉颜色后仍有曲边与尖角之分。哪一个代表友方，还要靠项目约定教给玩家。","给两种轮廓各附一行图例。独自练习时只写形状差异，理解率留待试读。","阵营、轮廓、颜色、灰度线索","友方、圆环、青、弧线"],["给确认和退场各标一个时间（Timing）","","特效师要和程序核对事件，动画师常按帧看画面。先用同一个零点把两种时间写到一起。","把成功设为 150 毫秒，比较 20 和 30 帧每秒时第一张能看到闭环的画面，最后查 500 毫秒。","从第 0 帧开始，20 帧每秒的第 3 帧刚好赶上。30 帧每秒要到第 5 帧，约 167 毫秒。","写事件表，分开列出事件时刻和第一个可见采样。保留消散终点。","帧率、事件ms、首帧、采样ms","30、150、5、166.7"],["在缩略图中找主轮廓（Shape Language）","","完整的大图能看到细节，俯视镜头里玩家先看到的是一块轮廓。把维修环缩小再评价。","停在 100 毫秒，切换近景和远景。画一版圆弧、一版三角，标出开口所在方向。","圆弧的缺口朝上，三角的顶角也在上方。缩小后先看得清尖角，未必看得清线宽差异。","交相同背景下的两组缩略图，保留一处两种尺度都能认出的特征。","机位、形状、辨认线索、待查","远景、三角、尖角、缺口宽度"],["给预告留一个缺口（Anticipation）","","玩家在等系统确认。若从第一张图起就是整圈，最后只能靠亮度变化猜结果。","选圆形，截 0、100、150 毫秒。沿弧描三张草图，再把中间一张换成提前闭合的反例。","100 毫秒时缺口应还在。把那一帧画满会比程序回报早 50 毫秒。","交三张正例和一张反例，标出错误发生在什么时刻。","时刻ms、应有形态、误画、提前ms","100、开口、闭合、50"],["普通和关键维修怎么分强弱（Hierarchy）","","两种维修服务的范围相同。玩家需要知道哪一次更重要，却不该从效果猜出更远的距离。","固定半径 80，在 200 毫秒对照 12 和 48 个光点。收起标尺后看中心是否仍清楚。","光点增至四倍，边界仍在同一处。新版本若挡住接口图标，先减少中心附近的装饰。","交一对同帧图，列出唯一改动和不许变化的规则。","级别、粒子请求、半径、保留项","普通、12、80、闭合时点"],["把反馈放回明暗两种地面（Readability）","","维修环最后要放回场景里。去掉辅助线，看看换地面后哪个轮廓会先消失。","同一帧切深色和浅色背景，再开灰度。记录边缘、中心、散点三处的可见情况。","浅地上的白点可能融进地面。若闭环还能看见，就先试着加深边线，别把所有层一起提亮。","交两张等大的测试图。圈出一处难读的边，写下一次只改哪一项。","背景、机位、难点、改法","浅色、远景、亮点边缘、加深描边"],["画一张能反复用的粒子贴图（Texture）","","先打开包里的光点 SVG。中心、边缘和透明留白各承担一件事，放大后看看它们如何过渡。","把 64 像素小图放到深浅两块底上，另存一版硬边圆。需要导入引擎时用绘图软件导出透明 PNG。","外圈透明度降到零，方形卡片的边才不会一闪而过。预览里关闭光点能辨认哪部分来自环。","交带透明通道的原图或改过的 SVG 与两种底色的检查图。","边长px、中心、外缘、检查底","64、不透明、透明、深灰与白"],["比较普通透明与加色（Blending）","","同一团光叠在浅地和深地上，结果可能差得很远。把地面当作第二个参与计算的颜色。","在 200 毫秒增加光点密度，只切换普通与加色。另用一个通道的值估算中心亮度。","简化线性算例中源色 0.8、底色 0.4、透明度 0.5，普通混合得 0.6，加色得 0.8。浏览器截图另记。","交同帧图和两道算式。注明色彩空间、截断和叠层会影响实图。","源、底、透明度、普通、加色","0.8、0.4、0.5、0.6、0.8"],["让纹理沿阈值退去（Dissolve）","","把光环想成一串有编号的小段。提高阈值，部分小段彻底退出，留下的部分仍可以很亮。","在 200 毫秒把溶解从 0 调到 50 再到 100。用包内遮罩表核对哪一段先消失。","阈值 50 时，遮罩值 25 的段被舍弃，75 的段保留。和把整圈透明度降一半对比边界。","交三张阈值图和一行比较规则。制作阶段再附节点图。","阈值、遮罩值、比较、可见","50、75、大于等于、是"],["调换半透明层的顺序（Sorting）","","两个半透明物体占同一个像素时，后画的颜色会盖住一部分先画的结果。","选普通混合、200 毫秒，打开遮挡板，切换前后顺序。保持相机和颜色相同，截取右半圈。","灰板最后画时，环的右侧被压暗。把灰板放到底下，边线会回来。加色部分另做一组。","交局部对照和从底到顶的绘制顺序。写清哪一层应该在前面。","混合、末层、观察点、结果","普通、灰板、右边缘、变暗"],["一次喷出与持续发射（Emitter）","","维修完成只确认一次，运行中的微光才需要持续补点。先把两种发射方式记在不同栏。","在粒子实验选一次爆发，关持续，设 60 个采一秒。再只把持续改为每秒 30 个，重跑。","第一组只请求 60 个，第二组一秒共请求 90 个。存活数还受寿命、出界和上限影响。","交两次采样和种子。没进实验时先按发射表做预测，结果分栏。","一次个数、每秒速率、秒、请求数","60、30、1、90"],["光点从哪儿出发（Emission Shape）","","中心冒出的火花与沿边缘亮起的点传达不同的来源。先找原点，再看运动方向。","在粒子实验设初速 0，分别选点和环，半径 60。暂停后爆发一次，再加速度看扩散。","点发射器最初所有粒子重合。环发射器初始位置就在圆周上，方向仍要单独设置。","画出初始位置和稍后一帧，分别用点与箭头标记。","形状、初速、半径、起始分布","环、0、60、圆周"],["决定光点什么时候退场（Lifetime）","","若光点还在，下一次维修会和上次混在一起。先把随机寿命关掉，看一批点的共同终点。","预演设发光 150 毫秒，寿命 200 毫秒，查 349 和 350。再延长到 500，检查台座退场以后。","第一组在 350 毫秒结束。第二组到 650 毫秒才结束，比默认环多留 150 毫秒。","交两段时间轴，注明最后可见和首次不可见的时刻。","发光ms、寿命ms、退场ms、超过环ms","150、500、650、150"],["分开检验边线和散点（Layering）","","先让维修环单独讲完结果，再检查散点贡献了什么。把所有层打开留到最后。","选 200 毫秒，分别关光点、关环、全开。用相同裁切把三张图排成一行。","只留环时仍能看出缺口合上。只留散点时能看出发生了变化，却很难说清范围。","交分层图和合成图。替每层写一句删掉它后损失的信息。","层、传达内容、移除影响、优先级","环、状态与范围、无法判断闭合、先保留"],["检查预警有没有空档（Telegraph Window）","","玩家在等维修脉冲到来。预告开得早也可能中途断掉，先看看轮廓到底亮了多久。","时序实验保持检测开始 1.4 秒，把轮廓结束改到 1.1。跳到检测前，和默认版对读。","首帧就亮，提前量仍有 1.4 秒，实际覆盖只有 1.1 秒。最后 0.3 秒恰好没人提醒。","交两条带空档的时间线。没有引擎也能在纸上涂出空白段。","检测秒、轮廓结束秒、空档秒、修订","1.4、1.1、0.3、延长轮廓"],["命中时亮，还是亮了才命中（Impact）","","当维修脉冲扫过机器人，系统先记接触，亮光却可能迟到。让事件与表现各走一条轨。","在预演把成功留在 150 毫秒，只改发光到 250。截 200 毫秒，和同步版比较环上缺口及散点。","闭合准时，散点晚 100 毫秒。玩家能看出已修好，但强化提示还没跟上。","交同步和迟到两图。写出发光减事件的有符号差，说明改哪条轨。","事件ms、发光ms、时差ms、改动","150、250、100、发光前移"],["给余效安排退路（Afterglow）","","上一轮的余光会占用下一轮预告的空间。把第二次开始的时间也写进本课的表。","发光 150、寿命 500，假设 550 毫秒重新触发。查看上一轮在 550 的画面，再把寿命缩为 300。","原版要到 650 毫秒才清空，和下一轮重叠 100 毫秒。缩短后到 450 就结束。","交两张退场图。区分实际单次预演和纸面推算的两次重叠。","上轮结束ms、下轮开始ms、重叠ms、性质","650、550、100、推算"],["对齐爆发与接触窗口（Synchronization）","","一张截图能证明两个信号同时出现过，却不能说明覆盖了整个检测窗口。把两段时间投到一把尺上。","时序实验保留默认爆发 1.4 到 1.7 秒。存 A，只把检测开始提到 1.1 秒，存 B 并导出。","B 的检测持续 0.6 秒，重合只有 0.3 秒，覆盖一半。想恢复同步，先和玩法确认哪一侧是准时的。","交 A/B 及交集算式。核对起点差值与覆盖率两项。","检测秒、重合秒、覆盖率、晚到秒","0.6、0.3、50%、0.3"],["谁发出成功通知（Event）","","按下维修键后，玩法可能拒绝这次操作。若特效直接把输入当成成功，错误就发生在第一步。","读事件表，画出请求、确认、取消三条线。预演在 100 毫秒取消，停到 200 查看闭环和散点。","取消早于确认，该轮没有成功通知。即使时钟走过 150 毫秒也不能补播。","交事件图和取消截图，标明发送者、接收者与失效条件。","发送方、事件、接收方、失效条件","玩法、维修完成、表现层、先取消"],["挂点跟随谁移动（Attachment）","","维修臂抬起时，接口上的光点该跟着动，地面的范围环却要留在原处。先替两层各选参照物。","打开包里的挂点表，按父点加局部偏移计算两帧位置。画一版跟随、一版留在世界里。","没有旋转和缩放时，父点从 100 移到 140，偏移为 8，跟随点从 108 到 148。地环仍在 108。","交坐标表与两张草图。若有旋转，标明要交给引擎做变换。","父点X、局部X、跟随X、固定X","140、8、148、108"],["持续维修如何接回第一拍（Loop）","","机器运转时的小光可以重复，完成确认只能发一次。先把这两条时间线拆开。","看循环表，把 0、250、500、750 四个采样排两轮，比较第 750 到下一轮 0 的变化。另列结束通知。","亮度按 40、60、80、60 循环，收尾走回 40。若把末尾的 40 再复制一遍，最低处会多停一拍。","交两轮亮度折线和单独的结束事件，确认没有重复报喜。","周期ms、采样间隔ms、末值、首值","1000、250、60、40"],["打断后再触发一次（Re-entry）","","离开维修台再回来，旧的光点、颜色和通知都可能留下。用两次触发检查对象是否真的干净。","在时序实验进测试模式，触发后马上打断并暂停。记活动与回收数，再触发，查看创建和复用的变化。","单实例、无自动重复时，打断后活动为 0，池中有 1 个。再次触发应检查复用计数及起始帧。","交两次触发日志。分开记录视觉残留、对象回收和重复回调。","动作、活动、池内、关注","打断、0、1、重入首帧"],["从参考提取两条风格规则（Art Direction）","","把设计师给的参考缩到游戏里实际会看到的大小。描述你还能认出的形状和节奏，再考虑用什么材质。","读本组访谈，选一段效果写出处。另取维修环的远景图，给环与散点各写一条约束。","例如主轮廓一笔连成，散点不越过下一台机器。这是维修项目的选择，不能把规则归给参考作者。","交有来源的观察、自己的约定和违反约定的反例各一条。","对象、规则、观察条件、反例","确认环、轮廓连续、远景、阈值过高"],["换元素还看得懂吗（Variant）","","一套维修特效要给冷却和供能两种装置使用。颜色可以变，完成时间和接口位置需保持。","保存青色 A，改橙色存 B。再只切形状做第三次对照，观察远景和灰度图。","换色不会改变 150 毫秒闭环。若两种装置也要在灰度下区分，可以再给其中一种加尖角。","交两组对比和共用参数表。一次只换一项，注明哪些属于装置，哪些属于阵营。","变体、色彩、共用事件ms、共用半径","供能、橙、150、80"],["同屏出现几组散点（Density）","","单个维修台在空场里很好看。三处同时触发时，先数有多少信息要挤进同一画面。","时序实验把并发从 1 改到 3，粒子层留 36，再改到 18。分别记预计同时粒子数和看不清的轮廓。","三组同相位时预计从 108 降到 54。投影计数无法告诉你玩家会先看哪里。","交三组设置和同机位图，标一处仍需视觉检查的位置。","并发、每组、预计总数、待查","3、18、54、重叠处"],["请人先说看见了什么（Recognition）","","创作者知道每个符号的含义，第一次看的人却未必。把问题拆成看到什么和打算怎么做。","去掉标尺和状态文字，只给同学看 100 与 200 毫秒两张图。先听描述，再问哪一张可以离开。","有人能说出亮环闭合，却不知道可以离开，此时要补规则提示。这里是假设，不能填进实测栏。","交提问卡和空白记录表。有试读者再写原话，自己预演要标明。","图号、提问、原话、性质","B、现在能离开吗、待填、待试读"],["数清请求和实际生成（Particle Budget）","","限制为 100 个时，请求 120 个并不会得到 120 个。把没生成的部分也算进复盘。","粒子实验选一次爆发，设上限 100、种子 42，采一秒存 A。爆发改 60 存 B。","A 生成 100，超限 20。B 生成 60，超限 0。寿命和出界会改变存活，不能用存活数反推请求量。","交两份计数及设置。用生成加超限核对请求，采样中途不改上限。","请求、生成、超限、上限","120、100、20、100"],["透明区域也可能花时间（Overdraw）","","光点的亮心很小，承载它的透明方片却可能很大。先在纸上比较两个方片占用的面积。","用包内覆盖表，算 60 张 64 方片与 60 张 32 方片的总面积，再画两个互相覆盖的方块。","不裁切时总面积为 245760 和 61440 平方像素。两片重叠处可能重复着色，面积比不能直接换算为帧耗。","交面积算式和交叠草图。引擎里的过绘视图与 GPU 数据单独记录。","张数、边长px、总面积px²、类型","60、32、61440、几何估算"],["先减寿命还是先改材质（Optimization）","","维修环必须在成功帧读得清，允许让位的是之后的装饰。先挑一个不会伤到确认的变量。","固定 60 点和普通混合，寿命从 500 缩到 200。回到原值再换加色，对照 200 和 400 毫秒。","短寿命版在 400 毫秒已无散点。换混合版仍有点，亮度才是这次观察对象。哪种更快要另测。","交基准和两次单项改动。分别记录读图损失及待测成本。","改动、检查ms、散点、性能","寿命200、400、无、待测"],["在同一条件下测帧耗（Profiling）","","先检查两次测试能否比较。设备、分辨率、相机、并发与预热条件有一项不一致，就先重跑。","只用包里标作教学的六次计时排练。把 A 和 B 各三次从小到大排，取中间值。","教学 A 为 2.1、2.4、2.2 毫秒，B 为 2.0、1.9、2.1。中位数相差 0.2 毫秒，不能当作自己机器的成绩。","交教学算式与空白实测表。有设备再附原始捕获和测量范围。","组别、单位、中位数、性质","A、ms、2.2、教学样本"],["看文件名能找到哪一层（Naming）","","接手人只说确认环晚到了。让他从名字判断该打开主环、散点还是材质，并找到对应版本。","给 SVG、参数和演示图另存带类型的副本。用包内索引反查一次，不改源文件名。","FX_Repair_Ring_A 说明对象和变体，T_Repair_Dot 表示贴图。前缀按本课约定，团队规范优先。","交三条文件名与用途、依赖、当前版本的对应表。","名称、类型、用途、版本","T_Repair_Dot、贴图、光点、01"],["让程序读懂时间表（Interface）","","程序拿到一个 150，无法判断是第几帧还是多少毫秒。先给每个值配上名字和单位。","保存预演参数，打开 JSON 对照 event 与 flash。另存副本，把 event 改成字符串后尝试读回。","event 为 150 表示成功时刻，flash 为 250 表示晚 100 毫秒发光。无效类型应被拒绝，原画面保留。","交字段字典与一次错误读入记录。写明范围、默认值和错误提示。","字段、单位、类型、默认","event、ms、整数、150"],["把提示音、接触和光排在一起（Cue Sheet）","","接口合拢的动作、声音和闭环归不同同事处理。每一轨都要有可以复查的标记。","按包内交接表把动作接触 150、音效 170、光点 250 标到同一时间轴。用预演核对可见部分。","相对接触，声音晚 20 毫秒，散点晚 100。预演没有声轨，实际听感要回到游戏里查。","交三轨表，分别写负责人和验证环境。别把设计目标填成录到的时刻。","轨道、目标ms、相对接触ms、验证","提示音、170、20、引擎待听"],["把一次返修写到可以重现（Regression）","","同事说取消后还亮了一下。问清是成功环、散点还是背景在亮，再定复现点。","对照不取消与 100 毫秒取消两版。分别在 99、100、200 毫秒取图，再试与确认同刻取消。","本例约定同刻取消优先。100 时已回收，200 不应出现确认。没有复现的现象仍需留着环境条件。","交预期和实际分列的回归单。附参数文件和需转交的岗位。","取消ms、观测ms、预期、转交","100、200、无确认、玩法程序"],["移走一张贴图会怎样（Dependencies）","","先分清预演自带的绘图逻辑和交给材质师的纹理源。两者看着像，依赖却不同。","复制整个练习目录，在副本中把光点 SVG 改名，再离线重开预演并读回参数。不要改动原工程。","预演用画布直接绘制，仍能显示。制作清单中若有人要接着改贴图，缺源文件仍属漏交。","交目录清单及一次缺件试验，分列运行需要和制作需要。","文件、运行必需、制作用途、检查","光点.svg、否、纹理源、单独打开"],["三种尺度分别给谁看（Framing）","","面试官先看玩家能否读懂，再看你怎么做到。每次切镜头都要多回答一个问题。","同停 200 毫秒，远景看边界，中景看成功，近景看边缘。三张图都用同一组参数。","远景里最细的散点可能不见了。若缺口变化还清楚，就有理由把散点留给近景。","交带时刻与尺度的三张图，注明这里是二维缩放。引擎中另录实际相机。","尺度、时刻ms、观察点、补测","远景、200、闭环、游戏相机"],["录一段能复查的演示（Breakdown）","","第一次播放让人感受节奏，第二遍才需要看标记。把设置页放在有争议的那帧旁边。","做一张分镜单，依次排完整播放、单环、散点、延迟版。存 PNG 和 JSON，有录屏软件再按单录。","在延迟版 200 毫秒暂停，右边标 150 确认与 250 发光。观众可以用文件重放这一刻。","交四格分镜与可复现设置。有视频时加时间码，说明哪些画面经过慢放。","段落、机位、设置、说明","延迟、中景、发光250、停在200"],["用两版证据说明取舍（Case Study）","","回到最初的问题，玩家什么时候可以离开维修台？选一组确实改过的参数，解释为什么保留这一版。","把简报、同帧对照、取消记录和未测事项排成一页。请人照参数重放，再写下一次要查什么。","把发光从 250 提前到 150 后，200 毫秒已出现散点。能否更快理解还要有人试读，性能也要另测。","交一页复盘和可读回的参数，标清素材来源、本人工作和证据边界。","问题、改动、证据、待测","提示偏晚、提前100毫秒、200毫秒对照、首次理解"]],jd='https://herogames.jobs.feishu.cn/',jj='https://lilithgames.jobs.feishu.cn/intern/position/7711196483551234331/detail',names=["确认时刻","轮廓试读","透明贴图","粒子分层","脉冲时序","触发回收","元素变体","性能复验","事件交接","案例回放"],refs=[["Riot · 怎样把最重要的信息放在前面","https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/","在文章提到的层级、噪声与响应中选一条，说明为什么维修成功需要单独的形状。"],["David Gao · 从构思到拆层","https://80.lv/articles/vfx-breakdown-fire-lightning-spell-in-ue4","看作者怎样拆分一次效果，再给各种构件选择制作工具。哪部分缩小后还必须保留？"],["Unity · 序列帧模块","https://docs.unity3d.com/2022.3/Documentation/Manual/PartSysTexSheetAnimModule.html","比较一张纹理和多帧图集的用途。练习只用单张光点，翻页动画另查格数与播放速度。"],["Simran Vaidya · 用 Niagara 做水系效果","https://80.lv/articles/making-vfx-with-unreal-engine-s-niagara","找出效果中承担主体与辅助的部分，把形状、运动和所用工具分栏。"],["Riot · 技能的可读性","https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/","按玩家需要作反应的时刻检查提示。画面最亮的一刻是否对应重要事件？"],["Epic · 动画通知","https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-notifies-in-unreal-engine","看一次性通知和有持续时间的通知状态分别适合哪个环节。中途停止时谁负责回收？"],["Matt Schwartz · 从写实到风格化","https://80.lv/articles/from-realism-to-stylization-game-vfx-production","读星座效果的制作思路，选一个用形状、颜色或节奏就能描述的特征。"],["Epic · Niagara 伸缩性与实践","https://dev.epicgames.com/documentation/unreal-engine/scalability-and-best-practices-for-niagara","区别实例开销、发射数量与剔除。哪项要在目标平台测量才能决定？"],["Epic · Niagara 调试器","https://dev.epicgames.com/documentation/en-us/unreal-engine/niagara-debugger-for-unreal-engine","查播放控制和调试信息，列一份同事复现时必须使用的设置。"],["Emerald City Games · 公开 VFX 测试 PDF","https://static1.squarespace.com/static/61aa504aa8449a5f71338378/t/61d5f69520773676f1d82ef1/1641412247522/Art-Test-VFX.pdf","看第 3、4 页对过程、分镜和工程的要求。按题交付前先确认自己可使用哪些资产。"]],sources=[refs[0],refs[1],refs[3]],moreRefs={10:refs[9],13:refs[8],17:refs[1],29:refs[8],32:refs[8],35:refs[5],39:refs[1]},how=["先播放维修过程，拖到 150 毫秒。环上还有缺口吗？","保存不同轮廓，在远景和灰度下重看。","用光点.svg 和遮罩表检查混合、溶解与前后顺序。","预演用来拆层，连续发射和粒子轨迹请到互动实验的「实时粒子与材质」试。","预演按毫秒。另用互动实验的「技能特效时序与可读性」测试秒级窗口。","用挂点表和循环表练习。对象池的回收与复用在时序实验里查。","在同一帧换形状和颜色，试读时别提前给出答案。","包内有三组估算和计时练习。实机结果用自己的测量表另记。","读回参数，逐项核对交接表，保留一次出错的记录。","同一组设置留三张画面，再交给同学按参数复查。"],brief="先把可见的形状和时间写下来。参考作者用的工具和自己的试验设置分开记。";
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}

function bench240(){
 const base={time:150,event:150,flash:150,end:500,life:350,cancel:-1,radius:80,count:36,cut:0,fps:20,shape:'circle',tone:'cyan',zoom:'mid',blend:'normal',board:'off',light:false,gray:false,guide:true,ring:true,dots:true},ranges={time:[0,1200],event:[50,400],flash:[0,600],end:[401,900],life:[50,600],cancel:[-1,1000],radius:[40,110],count:[0,120],cut:[0,100]},opts={fps:[20,24,30,60],shape:['circle','tri'],tone:['cyan','orange'],zoom:['far','mid','near'],blend:['normal','add'],board:['off','back','front']};
 function valid(s){return s&&typeof s==='object'&&Object.keys(s).length===Object.keys(base).length&&Object.keys(base).every(k=>{let v=s[k],r=ranges[k];return r?Number.isInteger(v)&&v>=r[0]&&v<=r[1]:opts[k]?opts[k].includes(v):typeof v==='boolean'})}
 function read(s,t=s.time){
 let off=s.cancel>=0&&t>=s.cancel,ok=!off&&t>=s.event,frame=Math.ceil(s.event*s.fps/1000),flash=!off&&s.dots&&t>=s.flash&&t<s.flash+s.life&&s.count>0,ring=!off&&s.ring&&t<s.end&&s.cut<100;
 return {off,ok,frame,first:1000*frame/s.fps,flash,ring,state:off?'已打断':!ok?'等待回报':'已确认',edge:!ring?'无':ok?s.cut?'已合拢后局部溶解':'闭合':'有缺口',points:flash?s.count:0}}
 const mask=i=>i*25%100,rows=s=>[['毫秒','状态','轮廓','光点','半径','发光相对事件ms'],...Array.from({length:1201},(_,t)=>{let a=read(s,t);return [t,a.state,a.edge,a.points,s.radius,s.flash-s.event]})];return {base,ranges,opts,valid,read,mask,rows}
}
function stage240(){
 const b=bench240(),$=k=>document.getElementById(k),canvas=$('stage'),ctx=canvas.getContext('2d'),slots={},controls=$('controls'),title={time:'观察时刻 ms',event:'成功 ms',flash:'发光 ms',end:'环退场 ms',life:'光点寿命 ms',cancel:'取消 ms（−1 关闭）',radius:'环半径',count:'光点数',cut:'溶解阈值',fps:'帧率',shape:'形状',tone:'颜色',zoom:'机位',blend:'光点混合',board:'遮挡板',light:'浅色地面',gray:'灰度',guide:'标尺',ring:'环',dots:'光点'},labels={shape:['圆环','三角'],tone:['青','橙'],zoom:['远景','中景','近景'],blend:['普通','加色'],board:['关闭','环后','环前']};
 let s={...b.base},request=0;
 for(let k in s){let r=b.ranges[k],o=b.opts[k],a=document.createElement('label');a.innerHTML=title[k]+(r?'<input type="number" id="'+k+'" min="'+r[0]+'" max="'+r[1]+'">':o?'<select id="'+k+'">'+o.map((x,i)=>'<option value="'+x+'">'+(labels[k]?.[i]||x)+'</option>').join('')+'</select>':'<input type="checkbox" id="'+k+'">');controls.append(a);
 $(k).oninput=()=>{stop();let el=$(k),v=r||k==='fps'?el.valueAsNumber??+el.value:o?el.value:el.checked;if(k==='fps')v=+el.value;if(!b.valid({...s,[k]:v})){$('msg').textContent='请按范围填写整数。';return}s[k]=v;$('msg').textContent='';paint()};
 $(k).onchange=()=>{ $(k).value=s[k] }}
 function sync(){for(let k in s){if(typeof s[k]==='boolean')$(k).checked=s[k];else $(k).value=s[k]}paint()}
 function stop(){cancelAnimationFrame(request);$('play').textContent='播放'}
 function paint(){
 let t=s.time,d=b.read(s),r=s.radius,q=ctx,col=s.gray?'#bbbbbb':s.tone==='cyan'?'#39e2dc':'#ff943f',bg=s.light?'#e4e5e8':'#0e1725',v={far:.48,mid:1,near:1.36}[s.zoom];$('seek').value=t;$('time').value=t;
 q.save();q.fillStyle=bg;q.fillRect(0,0,680,360);q.translate(340,180);q.scale(v,v);q.strokeStyle=s.light?'#c6c8cc':'#26303c';for(let j=-720;j<=720;j+=40){q.beginPath();q.moveTo(j,-380);q.lineTo(j,380);q.moveTo(-720,j);q.lineTo(720,j);q.stroke()}
 q.fillStyle='#495463';q.fillRect(-18,-18,36,36);q.fillStyle='#8995a0';q.fillRect(-10,-10,20,20);
 function pt(i,R){let a=i/48*Math.PI*2-Math.PI/2,p=a=>[R*Math.cos(a),R*Math.sin(a)];if(s.shape==='circle')return p(a);let j=Math.floor(i/16),u=(i%16)/16,w=p(j*2*Math.PI/3-Math.PI/2),z=p((j+1)*2*Math.PI/3-Math.PI/2);return w.map((x,n)=>x+(z[n]-x)*u)}
 function board(){q.fillStyle='rgba(94,94,100,.82)';q.fillRect(15,-105,96,210)}
 if(s.board==='back')board();
 if(d.ring){q.lineWidth=8;q.strokeStyle=col;q.beginPath();for(let i=0;i<48;i++){if(b.mask(i)<s.cut||!d.ok&&(i<4||i>=44))continue;q.moveTo(...pt(i,r));q.lineTo(...pt(i+1,r))}q.stroke()}
 if(d.flash){q.save();q.globalCompositeOperation=s.blend==='add'?'lighter':'source-over';let t1=(t-s.flash)/s.life;q.globalAlpha=.9-.6*t1;q.fillStyle=col;for(let i=0;i<d.points;i++){let a=i*2.39996,R=10+(40+i%7*12)*t1;q.beginPath();q.arc(Math.cos(a)*R,Math.sin(a)*R,3+i%3,0,2*Math.PI);q.fill()}q.restore()}
 if(s.board==='front')board();if(s.guide){q.lineWidth=2;q.setLineDash([4,4]);q.strokeStyle=s.light?'#292929':'#fff';q.beginPath();q.arc(0,0,80,0,Math.PI*2);q.stroke()}q.restore();
 if(s.guide){q.fillStyle=s.light?'#17191c':'#fff';q.font='16px sans-serif';q.fillText('基准半径 80  ·  '+t+' ms',18,28)}
 $('result').textContent=t+' ms ｜ '+d.state+' ｜ 环'+d.edge+' ｜ 光点 '+d.points+' ｜ 发光计划差 '+(s.flash-s.event)+' ms';
 $('frame').textContent=s.cancel>=0&&s.cancel<=s.event?'本轮成功被取消。':'按 '+s.fps+' 帧/秒，成功时刻到达后的首个采样为 F'+d.frame+'（'+d.first.toFixed(1)+' ms）。'+(s.cancel>s.event&&s.cancel<=d.first?'该采样前已被打断。':'');
 }
 $('seek').oninput=()=>{stop();s.time=+$('seek').value;paint()};
 $('play').onclick=()=>{stop();let start=performance.now();$('play').textContent='重播';let tick=()=>{s.time=Math.min(1200,Math.floor(performance.now()-start));paint();if(s.time<1200)request=requestAnimationFrame(tick);else stop()};tick()};
 $('pause').onclick=stop;$('reset').onclick=()=>{stop();s={...b.base};sync();$('msg').textContent='已回到默认设置。'};
 for(let k of ['A','B']){$('save'+k).onclick=()=>{stop();slots[k]={...s};$('go'+k).disabled=false;$('pic'+k).src=canvas.toDataURL();$('desc'+k).textContent=k+' · '+$('result').textContent+' · 半径 '+s.radius+' · 寿命 '+s.life+' ms · '+s.count+' 个';if(slots.A&&slots.B)$('diff').textContent=Object.keys(s).filter(x=>slots.A[x]!==slots.B[x]).map(x=>title[x]+' '+slots.A[x]+' → '+slots.B[x]).join(' ｜ ')||'设置相同'};$('go'+k).onclick=()=>{stop();s={...slots[k]};sync()}}
 function dl(file,data,type){let a=document.createElement('a');a.download=file;a.href=URL.createObjectURL(new Blob([data],{type}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
 $('json').onclick=()=>dl('维修.json',JSON.stringify(s,null,2),'application/json');$('png').onclick=()=>canvas.toBlob(t=>dl('维修-'+s.time+'.png',t,'image/png'));$('csv').onclick=()=>dl('维修.csv','\ufeff'+b.rows(s).map(r=>r.join(',')).join('\r\n'),'text/csv;charset=utf-8');
 $('file').onchange=async e=>{stop();let f=e.target.files[0];if(!f)return;try{if(f.size>10000)throw Error();let x=JSON.parse(await f.text());if(!b.valid(x))throw Error();s=x;sync();$('msg').textContent='已读回设置。'}catch{$('msg').textContent='格式、字段或数值不符，保留原设置。'}e.target.value=''};sync()
}
function page(g){return `<!DOCTYPE html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>维修回路 · ${names[g]}</title><style>
*{box-sizing:border-box}body{background:#101319;color:#f0f1ed;font:16px/1.65 system-ui,sans-serif;max-width:1060px;padding:14px;margin:auto;overflow-wrap:anywhere}button,input,select{font:inherit;color:inherit;background:#24303e;border:1px solid #667994;border-radius:7px;padding:6px;max-width:100%;margin:3px}button{cursor:pointer}button:disabled{opacity:.56}button:focus-visible,input:focus-visible{outline:3px solid #ffc76d}#play{background:#ffab5e;color:#14191d}h1,h2,summary,#result,a{color:#ffc088}h1{font-size:26px}summary{cursor:pointer;padding:8px}details,section{background:#181f29;padding:12px;border-radius:12px;margin:10px 0}.pair{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:12px;align-items:start}.screen{position:sticky;top:5px}#controls{display:grid;grid-template-columns:1fr 1fr;gap:4px}label{min-width:0}input:not([type=checkbox]),select,canvas,img[src]{width:100%;display:block}p{margin:6px 0}input{accent-color:#ffab5e}#msg{color:#9af6eb}.slots{display:grid;grid-template-columns:1fr 1fr;gap:8px}@media(max-width:745px){.pair{display:block}.screen{position:static}body{padding:9px}section{padding:8px}button{min-height:42px}}
</style><h1>维修回路 · ${names[g]}</h1><p>${how[g]}</p><p>按播放从头看一遍。拖时间条或填毫秒数，存 A 后只改一项再存 B。需要带到下一组时，先切回想保留的版本并保存参数。</p>
${data.slice(4*g,4*g+4).map((r,i)=>'<details><summary>'+pad(4*g+i+1)+' · '+r[0]+'</summary><p>'+r[2]+'</p><p>'+r[3]+'</p><p>举例　'+r[4]+'</p><b>'+r[5]+'</b><p>练习表　'+r[6]+'</p></details>').join('')}
<div class="pair"><section class="screen"><canvas id="stage" width="680" height="360" aria-label="信标维修反馈"></canvas><input id="seek" type="range" min="0" max="1200" aria-label="时间毫秒"><button id="play">播放</button><button id="pause">暂停</button><button id="reset">默认值</button><button id="saveA">存 A</button><button id="saveB">存 B</button><p id="result"></p><p id="frame"></p><div class="slots">${['A','B'].map(k=>'<div><img id="pic'+k+'" alt=""><p id="desc'+k+'"></p><button disabled id="go'+k+'">载入 '+k+'</button></div>').join('')}</div><p id="diff"></p></section><section><div id="controls"></div><p id="msg" role="status"></p><button id="png">存图 PNG</button><button id="json">保存参数 JSON</button><button id="csv">逐毫秒表 CSV</button><label>读回本系列参数<input type="file" id="file" accept=".json"></label></section></div>
<p>起点为 0 毫秒，区间包括起点、不含终点。取消当刻清空所有效果。同刻先取消。为练习排错，发光可以早于确认。帧率只改变采样换算，播放使用浏览器时钟。虚线表示规则圆，三角用于形状识别练习。溶解每四段循环一次。</p><p>这是离线二维演示，不测 GPU。运行只需此页。附带的 SVG 供制作练习，原始工程和真实录屏另存。A/B 暂存于本页，关闭前分别导出。</p><p>延伸阅读（联网）　<a href="${refs[g][1]}">${refs[g][0]}</a>　${refs[g][2]}</p>
<script>${bench240.toString()}\n(${stage240.toString()})();</script></html>`}
async function pack(g){
 let b=bench240(),o={'先读我.html':page(g),'默认参数.json':JSON.stringify(b.base,null,2),'默认观测.csv':csv(b.rows(b.base)),
 '光点.svg':'<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><defs><radialGradient id="g"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs><circle cx="32" cy="32" r="31" fill="url(#g)"/></svg>',
 '遮罩.csv':csv([['序号','遮罩值','阈值50可见'],...Array.from({length:48},(_,i)=>[i,b.mask(i),b.mask(i)>=50?'是':'否'])]),
 '交接表.csv':csv([['毫秒','轨道','内容','责任'],[0,'请求','亮开口环','玩法'],[100,'取消用例','可选打断并回收','程序'],[150,'接触','成功闭环','动画与特效'],[170,'声音','提示音目标','音频'],[250,'延迟用例','光点晚到','特效']]),
 '挂点.csv':csv([['帧','父点X','局部X','跟随X','固定X'],[0,100,8,108,108],[1,140,8,'','']]),
 '循环.csv':csv([['毫秒','亮度'],[0,40],[250,60],[500,80],[750,60]]),
 '覆盖.csv':csv([['数量','边长px','方片面积合计'],[60,64,''],[60,32,'']]),
 '估算.csv':csv([['一次','每秒','观察秒','上限','请求数'],[60,30,1,100,''],[120,0,1,100,''],[60,0,1,100,'']]),
 '计时.csv':csv([['教学样本','第1次ms','第2次ms','第3次ms'],['A',2.1,2.4,2.2],['B',2,1.9,2.1]]),
 '实测.csv':csv([['设备','构建','分辨率','视角','并发','预热','测量范围','原始记录','耗时ms'],Array(9).fill('')]),
 '索引.csv':csv([['文件','用途'],['先读我.html','预演与练习'],['光点.svg','纹理源'],['默认参数.json','预演设置'],['默认观测.csv','对照表']])};
 for(let n=4*g+1;n<=g*4+4;n++)o[pad(n)+'-练习.csv']=sheet(n);return o}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 fx240'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
[data-v40-key^="2|特效|"][data-v38-jump],[data-v40-key^="2|特效|"][data-v38-jump] span{white-space:normal!important;min-width:0!important;max-width:100%!important;line-height:1.5;overflow-wrap:anywhere;height:auto!important}
.fx240-kit,.fx240-steps,.fx240{scroll-margin-top:160px;overflow-wrap:anywhere}
.fx240-kit summary,.fx240-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.fx240-kit summary:after,.fx240-steps summary:after{content:' ＋'}
.fx240-kit details[open]>summary:after,.fx240-steps details[open]>summary:after{content:' －'}
.fx240 a,.fx240-kit a,.fx240-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.fx240-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.fx240-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.fx240-kit details{margin:7px 0}.fx240-kit p{margin:6px 0}.fx240-kit button{white-space:normal}
.fx240-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.fx240-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.fx240-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
#p156-compare div,#v174-compare div{min-width:0;overflow-wrap:anywhere}
#p156-compare p,#v174-compare p{font-size:14px;line-height:1.65}
#p156-compare img,#v174-compare img{width:100%;max-width:100%}
#p156-metrics span,#v174-stats span{min-width:0;overflow-wrap:anywhere}
.fx240-pairs{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))}.fx240-pairs img{display:block;width:100%}.fx240-pairs p{margin:4px 0}#v174-note,#p156-note{width:100%;box-sizing:border-box}.fx240-pad textarea,.fx240-pad input{width:100%;max-width:100%;box-sizing:border-box}.fx240-pad textarea{background:#142534;color:#fff;padding:8px;min-height:76px}.fx240-pad{overflow-wrap:anywhere;padding:10px 0;line-height:1.6}
@media(max-width:860px){.p156-lab :has(>#p156-compare)>*,.v174-lab :has(>#v174-compare)>*{grid-column:1/-1!important;min-width:0}
#p156-compare,#v174-compare{display:grid;width:100%;grid-template-columns:1fr!important}
#p156-note,#v174-note{width:100%}}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">英雄游戏 · 招聘入口 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>维修回路 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，按本课步骤试一次，再填「'+pad(n)+'-练习.csv」。</p><details '+(n===1?'open':'')+'><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>保存维修参数，下组在「先读我」中读回。它只保留最后一组参数，A 和 B 请分别另存。软件交付另做。</p></details>','study225 material225 fx240-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-维修回路-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 亮起就能走了吗？':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>半小时从实习职责里找出制作和测试，看看'+job+'。用半小时熟悉暂停，一小时留三帧，一小时核对范围，最后一小时做一次取消对照。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 fx240-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"玩家什么时候可以离开维修台？"],[13,"实习任务里，哪些层要独立配置？"],[18,"同一张图，玩家与特效师会看哪里？"],[25,"你更愿意画轮廓还是调发射器？"],[6,"玩家做了什么，系统又在什么时候回答？"],[4,"把确认拆成几个能截图的瞬间。"],[21,"玩家离开后，还要不要亮？"],[8,"反馈会不会被地面吃掉？"],[5,"先交一版两种尺度都认得的轮廓。"],[7,"先比数量，再比颜色。"],[22,"确认环应留在世界里还是跟接口走？"],[23,"工作中的微光能否接回第一帧？"],[35,"三位同事分别要哪一个时间点？"],[20,"检测和画面重叠了多长？"],[37,"接手人能找到原始纹理吗？"],[34,"交接表上的数字用什么单位？"],[26,"只改颜色，哪些信息会消失？"],[28,"别提前告诉同学答案。"],[29,"少生成的粒子占请求数多少？"],[32,"中位数能代替原始捕获吗？"],[38,"给玩家和给面试官看同一机位吗？"],[40,"用一张迟到的截图解释返工。"],[30,"算算透明方片占了多大面积。"],[24,"同一个对象用第二次会怎样？"],[5,"先认主形，暂时关掉光点。"],[2,"边缘多出一截会怎样？"],[3,"灰度下还能区分两种装置吗？"],[25,"参照图里，哪一条能写进风格规范？"],[9,"一张纹理的边缘为什么需要留白？"],[10,"白点压在浅色地面上还看得见吗？"],[12,"确认环被哪一层遮住了？"],[31,"先试着缩短散点寿命。"]];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.fx240=n;set('.v40-lesson-head h2',title);intro(el,n);
 if(goal){let jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(n===1&&legacy){let x=make('<details><summary>另存旧版维修成功的半秒钟</summary></details>');q('details',x).append(legacy);q('.fx240-kit',el)?.append(x)}
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(moreRefs[n]?'　<a target="_blank" rel="noopener" href="'+moreRefs[n][1]+'">'+moreRefs[n][0]+' ↗</a>':'')+(n===1||n===40?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 let speak=["维修按钮按下去就亮，确实显得灵敏。可要是资源不足，玩家刚看见的亮光又该怎么解释？给请求和结果各留一种形状，失败时就不必收回一个已经许下的承诺。","把自己放在有效范围的边缘。多画的那一小截，正是玩家以为能修好、实际却没有反应的地方。检查时先看最容易站错的点。","色彩有时会被环境光改变。尖角、圆弧和开口方向可以给颜色作补充。记得先让玩家有机会学会这份图例。","程序发消息的时刻可以夹在两帧之间。逐帧查验时，要找的是跨过这条线的第一张画面。","远处先读到轮廓，走近以后才能分辨边缘的纹理。把顺序反过来做，容易花很久去雕一个玩家看不到的细节。","一张草图很难交代等待。把前一拍留下，下一张图里的变化才有了意义。","紧急维修需要抢到注意力。若把整个环一起放大，装置能修多远也跟着变得可疑。","把确认环贴到地面上再评价。边缘一旦和地面同样亮，即便换个色相也可能看不清。","小光点通常画在有透明通道的方片里。检查贴图时从四角往里看，最容易发现边界。","普通混合会降低底色的贡献。加色保留底色后再把光加上去，亮背景上很快就分不出层次。","溶解用一张遮罩决定哪里先退。阈值每提高一次，留下的区域就少一些。","透明的东西也有前后。把顺序换一次，若问题跟着换了边，应先查绘制次序。","发射器每秒补多少点和触发时一下给多少点，是两张不同的账。","一批光点从圆周出发，未必都向外飞。出生位置和初速度要分别画出来。","把一颗粒子从出现跟到消失，再回头看整团光。容易混淆的两个时间是停止发射和最后一颗退出。","把装饰暂时藏起来。如果玩家连哪里有效都说不出来，先修主形。","第一眼见过预告，不代表关键时刻还能看到边线。把中间没有轮廓的时间也量出来。","命中有时只是一个逻辑事件。用亮光告诉玩家事情发生了，两者之间的间隔就成了反馈延迟。","上一轮留下的余光，可能恰好盖住下一轮需要看清的起手。","两个窗口都从同一帧开始，结束却可能相隔很久。起点与覆盖率要一起读。","表现层收到的第一条消息往往只表示请求发出。把确认留给真正掌握规则结果的那一方。","维修臂抬起来，接口上的光就该跟着抬。地面的有效范围由另一套坐标决定。","循环结尾还要再接一次开头。两头都留同一帧，最安静的那一拍就可能被拉长。","对象回收后可以再次借出。上一次留下的状态往往要到第二次使用才会暴露。","先把喜欢的效果描述成同事能重复的动作，例如只让主轮廓跨过整个画面。","变体需要让玩家既认得这是一家装置，又能辨认这次是哪种工作。","同一时间有三处维修，画面中要读的线索也在叠加。先保住每处独立的边界。","问对方「是不是修好了」已经给了线索。先听他描述画面，才能知道他注意到了什么。","上限先截掉一部分请求，寿命又带走一部分存活点。只看最后的画面会漏掉第一步。","屏幕上看不见的透明边缘，有时也会参与计算。用方片面积找疑点，再拿实际测量去查。","每次只改一个变量，才能把画面上的损失追到具体设置。","一帧变快可能只是相机移开了。先把两次运行的条件逐条对上。","一张表能帮接手人从效果找到贴图，也该能从贴图反查谁在用它。","参数名、单位和允许的值写齐，读入失败时才知道该让谁修。","用同一条接触线去量光和声音，分别记录目标时刻和真正看到、听到的时刻。","一次取消要测临界点的前一刻、同一刻和后一刻。双方对同刻优先级的理解尤其容易不同。","打包前先拷贝一份再试删。能播放和能继续编辑，各自有一份必需文件。","远景检查能不能读懂，近景检查边缘是否干净。两者都需要保留原来的观察时刻。","第一遍完整播放，第二遍再暂停。这样读者既看见节奏，也能找到你动过的参数。","只凭两张图能证明画面有变化。若要进一步说玩家理解更快，还得有独立的读图记录。"][n-1];
 set('.v53-case-heading h4','真实游戏案例 · '+title.split('（')[0]);set('.gcl57-opening',speak);
 let core=q('.gcl57-core',el);if(core&&!q('.gcl57-opening',el))core.before(make('<p>'+speak+'</p>','fx240'));

 if(n<40){let next=q('.gcl57-next',el);if(next)next.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 if(!guide)return;for(let p of all(':scope>p',guide))if(p.textContent.includes('完成后交付'))p.textContent='这次请先做　'+fields+'的记录。';
 set('h3','动手做 · '+title,guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=["预演用毫秒条、标尺和取消时刻，Figma 可选做排版。","用灰度、远景与主环开关辨认主次。","打开光点.svg。预演用几何点代替贴图，制作时再用材质编辑器核对。","预演用开关拆层。速度和形状请在粒子实验编辑器调整。","打开时序实验，用「检测前」和「看首次爆发」定位。","挂点和循环先用 CSV 排练，再去时序实验触发、打断并回收。","用灰度、形状和背景做单项对比，另备两张供人试读的图。","粒子实验做一秒采样，包里计算面积。真实开销请用引擎分析器捕获。","文本编辑器查看 JSON，事件表按毫秒交给动画和音频。","在预演存图与导出参数，实际录屏可用 OBS。"][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 let submit=all(':scope>p',guide).find(p=>p.textContent.includes('提交文件'));
 let artifact=["三帧简报","范围叠图","阵营图例","确认时序","缩略形状板","预告草稿","强弱对照","明暗检查图","透明纹理","混合对照","三档阈值图","排序对照","发射观测表","发射方向图","寿命轴","三张拆层图","预警空档图","亮点时差表","余效重叠图","窗口对照","事件图","挂点示意","循环折线","重入记录","风格规则","两种配色","同屏对照","读图提问卡","粒子预算表","交叠草图","单项修改表","计时练习","资源索引","参数字典","三轨交接表","取消回归单","依赖检查","三景对照","四格分镜","一页复盘"][n-1];
 set('.v40-lesson-head .gcl-output','先交　'+artifact);
 for(let p of all('p',el))if(p.textContent.startsWith('本课请完成「'))p.remove();
 for(let p of all('h4',guide))if(p.textContent.startsWith('完成后交付'))p.textContent=p.textContent.replace('完成后交付','制作阶段目标');
 if(submit){let old=submit.textContent.replace('提交文件：','');submit.textContent='先交　'+artifact+'，附本课练习表。';submit.after(make('<details><summary>用制作软件复做时再补交</summary><p>'+old+'。附版本和复验条件。预演、预测或模拟样本请分开标注。</p></details>','fx240-pad'))}
 if(n===1)set(':scope>ul>li','标明闭合时刻，并写出哪种情况下不能亮。',guide);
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
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《维修回路》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周看懂一次维修反馈</h3><span class="tag">从特效开始</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>特效实习要帮谁读懂结果？</h4><p>点亮的环上还有缺口，玩家能走了吗？</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>圈出和引擎测试有关的职责</small></li><li>'+link(1,data[0][0])+'<br><small>找出请求、确认和消散</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时读职责，半小时学暂停。一小时标三帧，一小时看范围，最后一小时试取消。':'找出维修环闭合的瞬间。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>隔天再看一次</h4><p>100 毫秒就取消了，150 毫秒还应该亮整圈吗？</p><p>有独立修改记录后，再看'+link(40,'如何展示过程')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 维修回路 →';let p=q('p',sel.parentElement);if(p)p.textContent='信标上的光环亮了。看哪里才知道修好了？';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#fx240-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>从维修环到 Unity Timeline 测试</b><p>先把动作和特效放到同一时间线上，再读 Emerald City Games 公开题。原题在给定工程内制作，要求说明参考与过程。可先练习不露接缝的循环，核对序列帧与着色器的取舍。课堂预演只作准备。</p>'+link(11,'溶解')+'　'+link(23,'循环')+'　'+link(39,'拆分演示'):'<b>护盾破裂时还能看清地面预警吗？</b><p>用《铃火工房》的俯视机位分别画出预警、破裂和消散，列出必须保住的轮廓。回答性能问题时分清粒子数和实测开销。模拟 Demo 留一组相同条件的复测，实战另交原创技能效果。</p>'+link(17,'预警')+'　'+link(29,'预算')+'　'+link(32,'复测'));
 x.id='fx240-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.fx240||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.fx240='1';a.href=addr(1);a.textContent='找出确认的一帧 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='停在 150 毫秒，找出维修环上消失的缺口。'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#fx240-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>读一条特效实习职责</b><p>英雄游戏的 UE 特效实习样本提到拆分和资源配置。'+job+'　<a href="'+jj+'" target="_blank" rel="noopener">莉莉丝特效实习 ↗</a> 还涉及引擎测试与反馈。用分层图解释制作，用取消记录解释测试。请在原站复核招聘状态。</p><button type="button">切到实习</button>　'+link(16,'分层')+'　'+link(36,'回归'));d.id='fx240-jd';list.before(d);q('button',d).onclick=()=>{let t=q('#v4-jd-tier');if(!t)return;let o=Array.from(t.options).find(x=>x.text==='实习');if(o){t.value=o.value;t.dispatchEvent(new Event('change',{bubbles:true}));list.scrollIntoView({block:'start'})}}};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>特效 · 维修回路</summary><p>在材料包里打开「先读我」，按播放。把观察时刻设为 150 毫秒，看圆环是否闭合。存 A 后把取消设为 100，存 B，回看两版的差异。「保存参数」只保存当前一版，下一组可以读回。原版静态练习仍在第一课。</p><p>粒子实验选星形爆发，上限 100，先后让 120 和 60 个光点参加一秒采样。时序实验把检测开始改成 1.1 秒，比较开始和首次爆发。实验各自导出记录，与维修参数分开保存。</p>'+link(1,'去第一周 →')+'</details>'));
 if(name==='experiments'){
 let guide=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!guide)return;
 if(id==='particle-material')guide.innerHTML='<summary>第一步 · 120 个光点，为什么只出现 100 个？</summary><p>选星形爆发，到运行与预算，把上限设为 100。固定采样 1 秒，填说明记 A。只把爆发改成 60 再采样记 B。核对生成、超限和存活数。</p>';
 if(id==='vfx-timing')guide.innerHTML='<summary>第一步 · 晚了多久？</summary><p>保留默认值存 A。把检测开始改成 1.1 秒存 B。先看检测起点，再看首次爆发，比较两帧以及覆盖率。恢复 A 后进入巡航，触发、打断，再触发一次看看回收记录。</p>';
 }
};
v204LabManifest.p156Mount=['particles-core-v240.js?v=240','particles-ui-v240.js?v=240'];
v204LabManifest.v174Mount=['vfx-timing-v174-core.js?v=20261210-174','timing-ui-v240.js?v=240'];
return {pack,data,addr,bench240}})();