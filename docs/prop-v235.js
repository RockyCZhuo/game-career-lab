const prop235=(()=>{
const role='3D场景/道具',data=[["先看栏杆怎样接在一起","","你要为雾港修船坞做一段能拐弯的栏杆。先看美国国家公园管理局记录的灯塔维修。外廊栏杆和屋顶分别列在拆卸清单里。从这条记录能知道每根柱子相隔多远吗？","打开材料里的正视图和俯视图。给柱、上横杆、下横杆分别标色，再把现场记录、自己的推测、课堂指定的一米柱距分开写。","我从维修记录确认了外廊有栏杆。柱距取一米，是为了配合游戏里的吸附网格。柱子怎么固定还得补一张近照。","参考板有出处、标注和一项待核实尺寸。用三个方块做占位，保留原文件。","部位、参考来源、能确认、仍需确认","立柱、雾港正视图、柱宽八厘米、底座做法"],["一米量的是柱距还是横杆","","在纸上放两根八厘米宽的柱子，中心相距一米。把横杆也切成一米会发生什么？","先量自己的桌沿，记录两个端点和单位。再看样件，分别量柱中心距、柱内净距、单根横杆长。试改柱宽。","两端各扣四厘米，横杆长 100 − 4 − 4 = 92 厘米。柱子加粗到十厘米，中心距不变，横杆缩到九十厘米。","规格表能按中心距重新算出净长。现实量测和游戏设定各用一行。","对象、从哪量、到哪量、厘米","横杆、首柱内侧、次柱内侧、92"],["把一米标尺带进引擎","","同一个文件进两套软件，数值一个写 1，一个写 100。先别动缩放框。","按米导入标尺和栏段，核对 Z 向上。导成 FBX 后与引擎里的一米方块并排，记录单位、朝向与比例。","虚幻默认距离单位是厘米，一米应读作 100 厘米。若只到示例方块的脚面，回看单位转换有没有做两遍。","留一张同地面并排截图和导入设置。还没装引擎时先交源场景量测，另标待验。","环境、单位、读数、核验","建模场景、米、1、与标尺等高"],["六段栏杆，库里究竟要做几件","","四米直段再拐两米，转角只立一根柱。数一数六段横杆要配几根柱子。","从明细表找栏段、尾柱、地板和木箱。按每件的三角形数乘摆放次数。把只算一次的源模型另列一栏。","一段有一根柱和两根横杆，共 36 个三角形。六段加尾柱合计 228 个，库里两件几何只占 48 个。","清单列全实例、独立模型和材质。写清三角形数量没有直接给出绘制次数。","资产、单件三角形、数量、展开总数","栏段、36、6、216"],["先把四米栈道拆成能重复摆的件","","沿栈道走四米，脚下每两米换一块板，手边每一米遇到一根柱。两种节奏怎样对齐？","用方格纸画一条四米边。先摆两块二米见方的板，再标四个栏段原点和一根尾柱，给可复用件写同一个编号。","四段各带左右两根柱，一拼就有三处双柱。每段只带起柱，最后补尾柱，拐弯时也能借下一段的柱。","交带编号和原点的分件图。让同伴只看图列出三种件的数量。","模块、步距米、起点、重复数","地板、2、西南角、2"],["让复制件恰好落在下一格","","选第一块地板。复制后沿 X 移两米，接缝落在整米线上吗？","把地板原点设在西南角顶面，栏段原点放在首柱底面中心。按 1 米吸附，连续复制四个栏段，再把网格隐藏。","柱宽八厘米，第一段几何最左端是 −0.04 米。若拿包围框左边当原点，整条栏就会错开四厘米。","附原点放大图和四个坐标。删除第二段后能原位补回。","件号、原点X、原点Y、吸附步距米","栏段02、1、0、1"],["转角多出的十厘米从哪来","","在退稿里，第四段沿 X 结束，第五段转向 Y。别急着延长横杆，先读转角那根柱的坐标。","先存 A。把第五段起柱 X 从 4.10 改回 4.00，保留角度和后面的段，存 B。放大第四段末端，检查第六段是否也接上。","横杆尽头在 X=3.96。柱心在 4.10 时左边是 4.06，两者隔了十厘米。把柱心移回 4.00，柱面正好接住横杆。","交两版俯视和坐标表。两侧都要对齐，转角只数到一根柱。","接口、预期柱心X、实测X、偏差厘米","04接05、4、4.1、10"],["用同一箱零件拼直线、转角和回折","","仓库只给六段栏和一根尾柱。你能把它们沿三种不同的边排完吗？","依次选直排、折角、回折。每次先清零偏移，抄下转向点、终点、实例和独立资产数。试着不用新增件解决第二次转向。","回折用两段向东、两段向北、两段向西。最后一根柱会回到起点的正北方。","交三张同尺度俯视图。每种排法都有六段、七柱，末端封口，无悬空横杆。","排法、转弯次数、终点XY、柱数","回折、2、0与2、7"],["把木箱边缘做出一道能接光的斜面","","维修工把一只木箱留在栏边。镜头贴近时，直角像刀切的，侧光下没有窄亮边。","取木箱低模另存高模，先应用缩放。在外轮廓试两种倒角宽度，同一盏灯下比较。再做板缝，保留原有外尺寸。","先试 0.02 米，再试 0.05 米。两者近看都能接光，后者可能让整只箱子像软垫。","交两张斜光局部和外尺寸。不要动底面高度或把箱子做大。","对象、倒角米、观察距离、要看什么","箱盖、0.02、近景、亮边连续性"],["木箱哪些棱要靠几何保留","","退到入口看箱子，先找改变外轮廓的棱，再找只在正面可见的刻痕。","从高模复制一份，先拿掉小槽，再减少倒角段数。每步在正面、斜侧和背光下看剪影，和原图叠放。","箱板压痕通常能交给贴图。箱盖突出外缘的那部分从侧面可见，删掉以后法线图也补不回去。","交线框、三角数与一次删错后恢复的说明。高低模保持同一原点。","位置、删掉什么、剪影变化、决定","侧板、刻痕、无、烘入法线"],["同一条箱棱，试硬边和窄倒角","","硬边能让两面受光断开。它能在轮廓上生出一条斜面吗？","留一个硬边立方体，复制后给第二个加一段倒角。固定灯位转相机，再固定相机转灯，检查高光和轮廓。","只改法线，原来的顶点仍在原处。真倒角多出一条面，光线划过时会出现一段过渡。","交两种方案的面数与高光对比，标明哪些硬边需要在下一步拆 UV。","棱、处理、面数变化、还要查","顶边、硬边、几何不增加、UV缝"],["木箱摆了五次，面数怎么算","","场景美术要把同一种箱子搬到五个点。资源浏览器里仍然只有一份模型。","查看木箱低模统计，数出单件三角形。分别放一只和五只，全选后重算，最后只选镜头能看到的三只。","基础箱为六个四边面，三角化得到 12 面。五只展开为 60 面。镜头里三只为 36 面，具体提交还要查引擎。","结构表分清单件、全部摆放与指定视角。另记材质槽数。","模型、单件、五只、可见三只","基础箱、12、60、36"],["把箱子六个面摊开，再找正反","","拆一个纸盒，在正面画箭头。摊平以后，哪两条边重新折起来会相遇？","打开木箱低模，检查六个面的 UV。复制后从背面试另一条切缝路线，展开、贴方向格，再在模型上沿边找回相邻面。","顶面字母正，侧面却倒了。先转动那一块 UV，别为了一个面把整张纹理都翻过来。","交缝线和展开图。圈出一个方向错误和两条应接在一起的边。","面、展开方向、相邻面、待修","顶面、朝北、正面、对齐板纹"],["用一米边校准纹素密度","","正好一米的箱边，若只占 1024 图宽的四分之一，会分到多少像素？","先量一条长一米的 UV 边，按图宽乘 UV 跨度再除实长。换到 512 宽但不动 UV。最后按模拟题算一面四米墙。","1024 × 0.25 ÷ 1 = 256 px/m。同一密度下，四米乘两米的墙面需要 1024 × 512 像素，尚未留边。","两种图宽各留一次测量。写明像素尺寸和正方形贴图规格的区别。","图宽、UV跨度、长度米、每米像素","1024、0.25、1、256"],["用一对木箱试烘法线和遮蔽","","低模顶边是一条直线，高模磨去了一小块。看投射能不能把这道变化带到低模上。","把同位置的 crate_low 和 crate_high 配对。先用小图查看包络是否覆盖倒角，分别输出切线法线与环境光遮蔽，再换正式尺寸。","如果旁边的栏杆印到箱面上，先独立烘这对箱子。孤立木箱的凸角不一定有明显遮蔽，别为了看见黑边把距离拉满。","交两张图、匹配方式和一次错误复现。核对目标引擎的法线方向。","贴图、对象、检查、排错","切线法线、箱盖、亮边连续、查投射距离"],["一道缝，先看几何还是贴图","","把转角调回十厘米偏移，再给箱子换一张有方向的棋盘格。两处都像裂开了。","先关贴图看灰模。恢复转角坐标，再打开棋盘检查箱面方向。固定近景和入口两处机位，开关法线重拍。","灰模仍能透出背景，先查端点。灰模完整，开法线才露亮线，再查切线、留边和贴图导入。","交两类问题各一组图，标出哪次开关改变了现象。","症状、对照、结果、先查","转角透光、灰模、仍有缝、柱心坐标"],["新漆和裸铁为什么反光不同","","挑一块刚刷过漆的栏杆和露铁的边。两处都在同一根金属管上，最外层却不同。","给木板、漆面和裸铁各做一个材质球。先锁粗糙度分开金属度，再只换粗糙度，最后套回栏杆。","完好的普通漆层按非金属处理。掉漆露铁处才换成金属响应。锈层另看，不要把全管刷成金属。","留一张同光照球阵和三份参数。颜色贴图与数据贴图分别检查读入方式。","区域、表面材料、金属度起点、下一查","栏杆中段、完好漆层、0、粗糙度"],["给常扶的地方留手印","","从入口走到转角，你更可能扶上横杆还是贴地的柱脚？","先画手会经过的区域，再让边缘磨损生成器做底稿。擦掉够不到的痕迹，在柱脚另做一层积尘。","如果每条棱都一样亮，箱底也像天天有人摸。先把底边蒙掉，再比较能否看出使用习惯。","交原始蒙版、手改稿及应用图。至少指出一处刻意没磨的边。","区域、动作、改动、原因","上横杆、手扶、局部变光滑、反复摩擦"],["平铺四次，先找到那颗重复的钉子","","盯着四乘四的地板，哪一个小斑点排成了整齐的队列？","打开平铺样张，在半个周期处错位查看边界。先修左右和上下接缝，再把显眼的斑点移到独立贴花层。","边界已经接上，十六道相同的划痕仍能暴露周期。保留木纹，把其中一处换成维修标记。","单张与四乘四各交一份，标明无缝和不显重复分别怎么查。","部位、重复间隔、问题、处理","深色斑点、每格、排成行、移到单独一层"],["换光不换材质，复查木箱","","把木箱从阴影搬到靠海的亮处。正面的颜色发白，是贴图丢了还是光线变了？","放一块灰卡，锁住白平衡、曝光和机位。换阴天、侧光和暖灯三种环境，再看一遍不受光的基础色。","灰卡跟箱子一起发白，先查曝光和光强。只有一道棱刺眼，才回材质找粗糙度。","三种环境同框有参照，注明哪些量没动。保留一条被排除的猜想。","光源、参照、结果、排查方向","侧光、灰卡、同时变亮、看曝光"],["先在空项目验一根栏，再导整套","","整排栏杆导错方向，要逐个挪回去。先拿一件试，检查哪个轴指向下个接口。","导出一根带原点的栏段。导入后从世界原点沿 X 复制一米。检查法线、尺寸与贴图，再导入尾柱、地板和箱子。","旋转时栏杆绕中心打转，先查源原点和导出时是否烘进了平移。单件修好再批量处理。","附导出设置、引擎内一米量测和资产列表。重新导入一次，原有两段仍能接上。","资产、预期方向、核对、失败回到","栏段、沿正X、复制一米、源文件原点"],["在码头边和检修位各拼一遍","","第八课验证了图纸。现在要知道另一位地编在引擎里能否只用同一套件完成两种布局。","一版沿长边直排，一版拐向检修位。两版都放六段栏和一根尾柱。修改一根共享栏的颜色，检查所有引用。","若只有眼前一根变色，检查是不是复制出独立材质或断开预制体连接。把确实要独特的部位另记。","两版保存为独立场景，列明共享资源与例外，抽一处转角量坐标。","场景、源资产、实例数、验证","检修位、共享栏段、6、换色后查六处"],["让检修台上的把手从背景里露出来","","玩家从入口走进来要找到检修台。灰盒里能看见把手，换成成品材质后却淹没了。","固定入口镜头和曝光，先开环境光，再加一盏侧向工作灯。单独调整方向，检查把手与背景的明暗差。","把手的高光和后面横杆叠在一起时，我先把灯偏向台面，留下暗一点的背景。","交关灯与开灯图，灯位标在俯视图上。换到转角再确认没有刺眼反光。","机位、只动什么、要找的物件、复看","入口、工作灯方向、把手、转角"],["推着工具车从 B 走到 C","","工具车先用半径 0.30 米的圆代替。B 到 C 是送货线，遇到障碍时还可以从 E、F 绕一下。","先用折角，箱心 Y 从 1 改成 2，试主路和绕行。保持箱子不动，把栏杆改成直排再各走一次。在引擎里打开碰撞显示，沿栏边走一次。","箱深一米，中心 Y 为 2 时，近边在 1.5。主路中心 Y 为 1，扣掉 0.30 米半径，还剩 0.20 米。即使避开了箱子，折角的栏杆还横在路上。","交两种布局的路线图和实走片段，区分平面预测与引擎结果。没有录像先标待测。","路线、箱心Y、半径米、预测","B到C、1、0.30、被挡"],["木箱放在哪里，才能一伸手就拿到","","检修工从 C 取工具。箱子放到正前方会挡路，放得太远又够不到。","在检修台前画一块站位区，标出手要碰的位置。试两种箱位，从 B 走来、停下、转身，再看回程。","箱子可以靠桌边，开启一侧要朝人。若开盖会扫到栏杆，换朝向再试。","交摆放图，分开画可见外形、接近区和操作时需要的空间。","物件、用途、必须留空、复查","工具箱、拿工具、开盖侧、能转身"],["同一只箱子做三种用途","","空箱、备件箱和退件箱放在一起。关掉标签，还能一眼看出哪只刚被打开吗？","保留同一箱身。第二只换标签和色带，第三只单独做掀起的箱盖。记录新增网格、材质与引用。","只改色带通常可以共用几何。掀起的盖子改变侧影和活动范围，得把盖与箱身拆开。","交三版正侧图和新增资源明细。改源箱身，确认共享关系。","变体、共享、独有、影响","备件箱、箱身、色带、复核材质分组"],["谁刚离开了检修台","","检修班临时离开。怎样让人觉得这里还会有人回来，而非废弃很久？","只选两条痕迹试摆，例如敞开的箱盖和搭在台边的擦布。把说明藏起来，请人猜刚才发生了什么。","敞开的箱子也可能说明失窃。再看工具摆得齐不齐，哪一种解释占上风？","交无字画面和观察记录。独做时写出两种可能，标明推测，别虚构访谈。","看见什么、推测、另一解释、补查","敞开的箱子、正在检修、丢过东西、工具位置"],["重复的栏杆要不要打乱","","一米一根柱，沿路很容易估距离。若每根柱上还有同一块锈斑，会怎样？","锁住柱距与走道。先把同样的磨损贴满六段，再只改两处贴花。远看节奏，近看痕迹。","藏重复感时，先动表面变化。靠随机缩放栏杆去藏锈斑，常把接缝也扯开了。","交同机位前后图、变动清单和转角复测。功能尺寸没有改变。","对象、保留、变化、检查","栏杆、一米柱距、两处贴花、接口对齐"],["远看木箱，先拿掉哪一圈细节","","把镜头从箱盖退到入口。最先看不清的是细板缝、护条，还是箱子的外轮廓？","做近、中、远三档。先删护条，再简化倒角。用同一条后退路线强制切档，最后开自动切换，在临界点往返。","远景箱减到十二个三角形，若箱盖突然变矮，回到中档保住箱盖高度再测。","交三档线框、面数和最显眼的跳变帧。写清阈值按距离还是屏幕占比。","物件、档位、减去、保留","木箱、远、护条与小倒角、箱盖高度"],["给栏杆挡住去路，给入口留下空隙","","栏杆中间看得见海，但角色不能从横杆间走出去。入口恰好相反。","先给直段设一个简盒，转角用两个盒。故意用一只大盒跨过整个折角，沿内侧走一遍，再换回两个。","一只大盒罩住整片 L 形区域，把空出来的内角也封住了。保留两条窄盒就能把位置让还给玩家。","交碰撞叠图与一条应该通过、一条应该被挡的路线。核对渲染与碰撞网格的名称。","部位、代理、应通过、应挡住","转角、两窄盒、内侧、横穿栏杆"],["能走过去，为什么同伴跟不上","","手动操控过了转角，跟随角色还停在原地。它依靠的导航网格可能在这里断开。","打开路线图，标出 B、C、E、F。在引擎按代理半径烘焙导航，检查主路与回环，另在单独副本加台阶重试。","可见地板连着，烘焙时两侧却会为半径留空。先查可走宽度，再试台阶高度，别同时改两处。","交导航覆盖图、代理参数和一次实际寻路。手动行走和寻路分别记结果。","路径、检查项、观察、下一步","B经EF到C、拐点、检查断网、核对半径"],["同一段路录两次，才好比较开销","","第一次走进场景时还有资源在加载。把这一趟直接和第二版比较，会高估修改的效果。","固定平台、画幅、质量档与行走速度。预热后沿 B、E、F、C 录基线，再只改细节档录第二次。抄下同一位置的帧耗。","帧率是每秒多少帧。要问这一帧花了多久，直接读毫秒，并分开看处理器和显卡。","交两次采样文件与四点表。浏览器只能提供几何计数，帧耗栏留给实机。","采样点、版本、CPU毫秒、GPU毫秒","E、基线、待测、待测"],["同一只箱放十次，要画几次","","十个箱子共享网格和材质。打开阴影后，十个可见物件还是十个，渲染工作变了吗？","先固定细节档，记录共享分组和逐件提交两种估算。再在引擎的帧调试器里找主画面、深度和阴影通道。","同一网格可能为主画面和阴影各画一次。浏览器里合成一组，不能直接填作一次 Draw Call。","交分组依据和一帧的事件列表，把估计和实测分栏。","画面、分组依据、理论组数、实际调用","十个相同木箱、同网格同档同材质、1、待测"],["把栏杆并成一件，会多画什么","","站在转角，另一边的栏杆已被墙挡住。整排合并后，引擎还能只剔除被挡住的部分吗？","保留分件、共享实例、静态合并三版。固定材质与机位，比较整排可见和只有一段可见时的提交和三角形。","把六段并在一起，管理对象少了。若可见性按合并后的范围判断，牵出五段看不见的几何也有代价。","交两种机位的三版对照，指出哪些活动件必须保持独立。","方案、机位、可能收益、代价","整排合并、转角、减少提交、剔除变粗"],["贴图缩一档，省下的空间去了哪里","","一只箱子用三张图，五只箱子引用同三张。引擎需要存十五张吗？","按三张 RGBA8 计算 1024 与 512 基础级，再估算完整小图链。检查平台压缩和驻留状态，回到入口看字还能否辨认。","三张 1024 的基础级共 12 MiB，512 共 3 MiB。重复引用同一资源不重复乘五，新增独立贴图另算。","交规格、估算、实际驻留与可读性四列。注明测试平台。","图宽、基础级MiB、含小图约MiB、实测","1024、12、16、待测"],["换目录后还能找到箱盖贴图吗","","美术端看到的箱子完整，交给地编却丢了一张贴图。先查引用落在哪个目录。","在副本分开源模型、导出件、纹理和引擎资产。写下模型与材质对应关系，迁移到空目录重开，再试替换箱盖。","路径若写到自己的桌面，整包拷走也带不走那张图。把文件收进项目，按软件规则修复引用。","交依赖表与重开截图，原件保留。无权随包提供的素材写明替代方法。","入口、依赖、问题、复测","箱盖材质、颜色图、个人目录、移到副本再开"],["做一间供地编试拼的样例关卡","","地编收到文件，想先知道能拼多长、拐多急、哪里能走。你只给一张气氛图，够用吗？","摆一排单件供量尺，旁边搭直线、转角和工作台。标出起点、接口和观察点，安排一次从 B 到 C 再绕回的试玩。","拆走第五段再请同伴补回。若只能靠移动相机和目测，说明原点或吸附说明还缺一步。","关卡中能找到至少五种件、一次替换、两个机位和一条回路。","检验处、操作、应看到、失败回查","转角、替换第五段、原位接合、枢轴"],["打包一份别人能重新拼的套件","","这次交给没看过项目的人。对方应该能在空场景里拼出一段栏、一个转角和一只木箱。","写最短导入顺序，列清软件版本、单位、三档网格、碰撞、贴图与许可。只用交付副本从头搭一次。","第三十六课看原工程能否重开。这次故意从空文件起步，检查遗漏的材质父级和自定义设置。","交压缩包、文件清单和一次从空场景导入的记录。标明课堂底稿与自制部分。","步骤、入口文件、依赖、验收","先量尺度、标尺、米制设置、与一米方块等高"],["录一段能看清拼接误差的漫游","","视频一直向前冲，观众可能根本没看见你修过哪条缝。先找一张转角最清楚的画面。","按入口、近看转角、绕开木箱、回望全景四段排镜头。插入同角度灰模和修正前后特写，标注时间点。","先给一秒俯视看 4.10 米的错误坐标，切回 4.00 米，再从人眼高度慢慢走过。","交视频和时间表。暂停在转角时能看清接头，播放时能看清角色有没有被挡。","时间、镜头、证明什么、叠加","第八秒、俯视转角、坐标修正、前后对照"],["用一页说明一次取舍和一次返工","","面试官问为什么要把尾柱单独拆出来。先找一张能看出双柱或断缝的失败图。","首页放游戏机位和职责，下面摆拆件、修缝、烘焙、碰撞和实测证据。每张图旁只回答一个问题，给原文件或视频时间。","我把每段的尾柱拿掉，直线不再叠柱。转角还差十厘米，查坐标后发现第五段没有吸附。最后用两种布局复验。","读者能指出限制、做法、结果和未解决的问题。课堂模型与原创求职实战分开署名。","问题、证据、决定、复核","重复柱、转角俯视、末尾单独补柱、三种布局"]];
const names=['量柱距','拼转角','做木箱','拆 UV','做表面','进引擎','摆道具','查通行','算开销','交样例'],jd='https://boomingtech.jobs.feishu.cn/263245/position/7636974866650089755/detail',refs=[["美国国家公园管理局 · 卢考特角灯塔维修","https://www.nps.gov/articles/000/cape-lookout-lighthouse-stabilization-project-spring-summer-2026-update.htm","拆卸清单里找外廊栏杆。记录能证明结构存在。尺寸另量，不能从远景照片直接抄。"],["The Level Design Book · 模块套件","https://book.leveldesignbook.com/process/blockout/metrics/modular","对照网格、原点与转角。多拼几次，看哪个接口迫使你修改整个套件。"],["Blender 手册 · 倒角修改器","https://docs.blender.org/manual/en/4.0/modeling/modifiers/generate/bevel.html","找宽度、段数与限制重叠。先改一项，观察邻近的短边。"],["80 Level · Marco Autilio 的空间站模块","https://80.lv/articles/see-how-to-set-up-a-space-station-modular-environment-with-maya-unreal-engine-5","看作者如何先定纹素密度，再把 UV 壳对到同一张装饰条图集。换成箱板边缘试试。"],["Substance 3D Painter · 金属边缘磨损","https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/effects/generators/metal-edge-wear","先检查生成器需要的网格贴图。哪些边被磨亮，要按使用位置再修。"],["虚幻引擎 · FBX 静态网格体管线","https://dev.epicgames.com/documentation/zh-cn/unreal-engine/fbx-static-mesh-pipeline-in-unreal-engine","核对枢轴和碰撞命名。L 形栏要分成几块凸形，才不会把转角封死？"],["80 Level · 旧建筑与道具布置","https://80.lv/articles/combining-workflows-to-create-weathered-rusty-building","找作者做比例参照和挑选生活物件的段落。给检修台补两件能说明用途的东西。"],["Godot · 使用导航网格","https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_using_navigationmeshes.html","对照 cell_size 和 agent_radius，想想为什么画面上连续的地方会断网。"],["Unity · 批处理绘制调用","https://docs.unity3d.com/cn/current/Manual/DrawCallBatching.html","比较共享资源和实际批处理的条件，再打开帧调试器数一遍。"],["Riot Games · 美术作品展示","https://www.riotgames.com/en/portfolio-and-reel-suggestions","挑一项最能说明做法的中间文件，和成品同角度并排。"]],sources=[["美国国家公园管理局 · 卢考特角灯塔维修","https://www.nps.gov/articles/000/cape-lookout-lighthouse-stabilization-project-spring-summer-2026-update.htm","拆卸清单里找外廊栏杆。记录能证明结构存在。尺寸另量，不能从远景照片直接抄。"],["BoomingTech · 3D 场景实习","https://boomingtech.jobs.feishu.cn/263245/position/7636974866650089755/detail","对照建筑、植被与场景物件的工作范围。岗位索引供选题，投递前复查官网。"],["库洛 · 营销中心 3D 场景模型实习","https://kurogame.jobs.feishu.cn/campus/position/7701254802973395226/detail","同为场景模型，宣传镜头和可行走场景要提供的证据不同。"],["GDC · 《辐射 4》的模块化关卡","https://gdcvault.com/play/1023202/-Fallo","观察如何用有限的模块拼出多处室内空间。"]],brief='雾港修船坞是游戏场景。配件和数值是课堂设定。照片与文章用于观察，图表和模型由本站绘制。',how=['先看正视图。量的是两根柱子的中心距，还是中间的空隙？','打开转角退稿。先存 A，再把第五段向西移十厘米，存 B。','同位置的高低模木箱可直接导入。先看轮廓，再看高光。','打开 UV 示意图和 crate_low.obj。图宽不变，只改一条边的占比。','看平铺样张里的深色斑点，试着把它移到独立贴花。','用一米标尺校准场景。地板顶面为零，向东是正 X。','把木箱挪到检修台边。记下哪条路被挡住了。','用路线图复查直行和绕路。再到自己的引擎里烘焙导航。','先改细节档，再单独改贴图。分清计数与实测帧耗。','导出两次试拼的对照表。另存工程，留一份别人可以重开的副本。'];
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function dock(){
 const start={layout:'turn',gap:10,width:8,box:1,radius:30,quality:0,res:1024,shade:false,note:''},colors={rail:'#f9ac52',cap:'#efcf92',box:'#c37651',deck:'#5a8490',table:'#84b9a0',brace:'#485269',pin:'#fff3c4'};
 const faces=[[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];
 function block(x,y,z,w,d,h){
 let X=x+w,Y=y+d,Z=z+h;return {v:[[x,y,z],[X,y,z],[X,Y,z],[x,Y,z],[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],f:faces}
 }
 function beveled(){
 let v=[],f=[];
 for(let [z,r]of [[0,.035],[.035,0],[.965,0],[1,.035]]){
 let b=r+.045,e=1-b,t=1-r;
 for(let [x,y]of [[b,r],[e,r],[t,b],[t,e],[e,t],[b,t],[r,e],[r,b]])v.push([x-.5,y-.5,z])
 }
 for(let j=0;j<3;j++)for(let k=0;k<8;k++){let a=j*8+k,b=j*8+(k+1)%8;f.push([a,b,b+8,a+8])}
 f.push([7,6,5,4,3,2,1,0],[24,25,26,27,28,29,30,31]);
 return {v,f}
 }
 const tris=m=>m.f.reduce((s,f)=>s+f.length-2,0);
 function scan(c){
 let d=c.width/100,q=d/2,shift=c.gap/100,objects=[],posts=[],stations=[],railEnds=[];
 function put(name,type,x,y,a,parts){let C=Math.round(Math.cos(a*Math.PI/180)),S=Math.round(Math.sin(a*Math.PI/180)),at=([u,v,z])=>[x+u*C-v*S,y+v*C+u*S,z];
 objects.push({name,type,x,y,a,parts:parts.map(m=>({v:m.v.map(at),f:m.f})),t:parts.reduce((s,m)=>s+tris(m),0)})}
 let post=()=>block(-q,-q,0,d,d,1);
 let beam=z=>block(q,-.03,z,1-d,.06,.06);
 let x=0,y=0;
 for(let i=0;i<6;i++){
 let a=c.layout==='straight'?0:c.layout==='turn'?(i<4?0:90):i<2?0:i<4?90:180;
 let u=x+(i===4?shift:0),v=y;
 posts.push([u,v]);stations.push([x,y]);put('Rail0'+(i+1),'rail',u,v,a,[post(),beam(.94),beam(.46)]);
 let dx=[1,0,-1][a/90],dy=[0,1,0][a/90];railEnds.push([u+dx,v+dy]);x+=dx;y+=dy;
 }
 posts.push([x,y]);put('EndPost','cap',x,y,0,[post()]);
 for(let i=0;i<6;i++)put('Deck0'+(i+1),'deck',(i%3)*2,i<3?0:2,0,[block(0,0,-.15,2,2,.15)]);
 let crate=c.quality===0?beveled():block(-.5,-.5,0,1,1,1);
 put('Crate','box',3,c.box,0,[crate]);
 put('Bench','table',5.62,1.6,0,[block(0,0,.82,.35,.8,.08),block(.05,.05,0,.25,.1,.82),block(.05,.65,0,.25,.1,.82)]);
 let defects=railEnds.map(([x,y],i)=>Math.round(100*Math.hypot(x-posts[i+1][0],y-posts[i+1][1])));
 let r=c.radius/100,dist=y=>Math.round((Math.max(-.5,Math.abs(c.box-y)-.5)-r)*100);
 let short=dist(1),detour=dist(3),count=t=>objects.filter(o=>!t||o.type===t).reduce((s,o)=>s+o.t,0);
 // Sweep the cart's circular footprint over each axis-aligned leg.
 function blockers(points){
 let hits=new Set();
 for(let i=1;i<points.length;i++){
 let [x,y]=points[i-1],[u,v]=points[i];
 for(let o of objects){
 if(o.type==='deck')continue;
 for(let m of o.parts){
 let xs=m.v.map(v=>v[0]),ys=m.v.map(v=>v[1]);
 let dx=Math.max(0,Math.min(...xs)-Math.max(x,u),Math.min(x,u)-Math.max(...xs)),dy=Math.max(0,Math.min(...ys)-Math.max(y,v),Math.min(y,v)-Math.max(...ys));
 if(Math.hypot(dx,dy)<=r+1e-7)hits.add(o.type==='box'?'木箱':o.type==='table'?'检修台':'栏杆')
 }
 }}
 return [...hits]
 }
 let main=blockers([[1,1],[5,1]]),back=blockers([[1,1],[1,3],[5,3],[5,1]]);
 return {main,back,objects,posts,defects,count,short,detour,mem:c.res*c.res*12/1048576}
 }
 function uv(i){let x=.035+(i%3)*.33,y=.1+Math.floor(i/3)*.5;return [[x,y],[x+.25,y],[x+.25,y+.25],[x,y+.25]]}
 function obj(os,unwrap=false){
 let n=0,t=0,rows=['# metres; +Z up, +X east, +Y north'];
 for(let o of os){rows.push('o '+o.name);for(let m of o.parts){
 for(let v of m.v)rows.push('v '+v.map(x=>x.toFixed(6)).join(' '));
 m.f.forEach((f,i)=>{if(unwrap)for(let [x,y]of uv(i))rows.push('vt '+x.toFixed(6)+' '+y.toFixed(6));rows.push('f '+f.map(id=>(n+id+1)+(unwrap?'/'+(++t):'')).join(' '))});n+=m.v.length
 }}
 return rows.join('\n')
 }
 function svg(w,h,body){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" font-family="sans-serif" font-size="16"><rect width="100%" height="100%" fill="#152431"/>'+body+'</svg>'}
 const label=(x,y,t,f='#f4eee4')=>'<text x="'+x+'" y="'+y+'" fill="'+f+'">'+t+'</text>';
 function view(c,top=false){
 let s=scan(c),X=(x,y)=>top?60+x*100:252+(x-y)*56,Y=(x,y,z)=>top?450-y*100:210+(x+y)*26-z*82,p=([x,y,z])=>[X(x,y),Y(x,y,z)],layers=[],v='';
 for(let o of s.objects)for(let m of o.parts)for(let f of m.f){
 let pts=f.map(i=>p(m.v[i])),[[x,y],[u,w],[a,b]]=pts;
 if(((u-x)*(b-y)-(w-y)*(a-x))*(top?-1:1)<=.0001)continue;
 let depth=f.reduce((n,i)=>{let [x,y,z]=m.v[i];return n+(top?z:x+y+z*.64)},0)/f.length;
 layers.push([depth-(o.type==='deck'?100:0),'<polygon points="'+pts.map(a=>a.join(',')).join(' ')+'" fill="'+(c.shade?'#85939b':colors[o.type])+'" stroke="#10202c" stroke-width=".9"/>'])
 }
 v+=layers.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('');
 if(top){
 for(let [d,pass] of [['M160 350V150H560V350',!s.back.length],['M160 350H560',!s.main.length]])v+='<path fill="none" d="'+d+'" stroke="'+(pass?'#8dffcf':'#ff8b85')+'" stroke-dasharray="10 6" stroke-width="6"/>';
 for(let [k,x,y]of [['B',1,1],['C',5,1],['E',1,3],['F',5,3]])v+='<circle cx="'+X(x,y)+'" cy="'+Y(x,y,0)+'" r="'+c.radius+'" fill="#20314188" stroke="#fff"/>'+label(X(x,y)-6,Y(x,y,0)+6,k);
 s.posts.forEach(([x,y],i)=>{v+=label(X(x,y)+(y?8:-6),Y(x,y,0)+(y?-10:25),i===6?'尾':i+1,'#ffcd85')});
 v+=label(55,28,'北 ↑　地板 6 × 4 m　｜　虚线沿中心走，红色表示遇阻')+label(55,502,'东 →　起点 B (1,1)　终点 C (5,1)　绕行经 E (1,3)、F (5,3)')
 }else v+=label(20,26,'检修台 · 从东北侧斜看　/　橙色为栏段，浅绿为工作台');
 return svg(720,top?525:486,v)
 }
 function front(c){
 let q=c.width*2,s=scan(c),d=c.gap*4,x=130+d;
 let b=label(24,30,'正视 · 第一段　/　中心距 100 cm，柱宽 '+c.width+' cm');
 for(let i of [130,530])b+='<rect x="'+(i-q)+'" y="76" width="'+(2*q)+'" height="400" fill="#dea464"/><path d="M'+i+' 48V493" stroke="#fff" stroke-dasharray="6 6"/>';
 for(let y of [76,268])b+='<rect x="'+(130+q)+'" y="'+y+'" width="'+(400-2*q)+'" height="24" fill="#e7c58a"/>';
 return svg(660,530,b+label(234,185,'横杆长 '+(100-c.width)+' cm')+label(20,290,'高 1 m')+label(94,514,'原点 0')+label(504,514,'正 X · 1 m'))
 }
 function grid(){
 let body='';
 for(let i=0;i<6;i++){let [u,v]=uv(i)[0],x=u*768,y=(.75-v)*768;body+='<rect x="'+x+'" y="'+y+'" width="192" height="192" fill="#458399" stroke="white"/>'+label(x+28,y+85,['底','顶','南','东','北','西'][i]+'面 · UV 0.25')+label(x+28,y+112,'↑ 方向核对')}
 return svg(768,768,body)
 }
 function tile(){
 let b='';for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 let x=i*128,y=j*128;b+='<rect x="'+x+'" y="'+y+'" width="128" height="128" fill="#ad7f5d"/>';
 for(let k=1;k<6;k++)b+='<path d="M'+x+' '+(y+k*20)+'q32 -10 64 0t64 0" stroke="#784e3a" fill="none"/>';
 b+='<ellipse cx="'+(x+43)+'" cy="'+(y+51)+'" rx="14" ry="5" fill="#633e30"/>'
 }return svg(512,512,b)
 }
 return {start,scan,view,front,obj,block,beveled,grid,tile}
}
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}

const fields=[['gap','第 5 段向东偏移 cm',-20,20,1],['width','柱宽 cm',6,16,2],['box','箱心 Y 米',.5,3.5,.1],['radius','车半径 cm',20,50,5],['quality','木箱档位（0 近 / 1 远）',0,1,1],['res','单图边长 px',512,1024,512]];
function manifest(s,csv){return csv([['部件','X米','Y米','绕Z转角','三角形'],...s.objects.map(o=>[o.name,o.x,o.y,o.a,o.t])])}
function workshop(dock,csv,fields,manifest){
 const {start,scan,view,front,obj}=dock(),$=k=>document.getElementById(k),save=(n,b)=>{let a=document.createElement('a'),url=URL.createObjectURL(new Blob([b]));a.href=url;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)};
 let c={...start},ab={},side='plan';
 function stats(c){let s=scan(c);return [100-c.width,s.defects.filter(Boolean).length,s.short,s.detour,s.count(),s.mem,s.main.join('、')||'畅通',s.back.join('、')||'畅通']}
 function report(t){let [l,d,b,r,g,m]=stats(t);return '横杆 '+l+' cm · 错位 '+d+' 处 · 主路距箱 '+b+' cm · 绕行距箱 '+r+' cm · '+g+' 三角形 · '+m+' MiB'}
 function render(){
 let s=scan(c);$('model').innerHTML=side==='front'?front(c):view(c,side==='plan');
 $('stat').textContent=report(c);
 $('diagnose').textContent=(s.defects.some(Boolean)?s.defects.map((v,i)=>v?'第 '+(i+1)+' 段末端离下一柱轴 '+v+' cm':'').filter(Boolean).join('，')+'。':'六个接口都对齐了。')+(s.main.length?'主路遇到'+s.main.join('和')+'。':'主路能走。')+(s.back.length?'绕行遇到'+s.back.join('和')+'。':'绕行能走。')+(s.main.includes('栏杆')?'试改直排，看看主路还缺什么。':'');
 $('coords').textContent=s.posts.map(([x,y],i)=>(i===6?'尾':i+1)+' ('+x.toFixed(2)+', '+y.toFixed(2)+')').join('　');
 for(let [k]of fields){$(k).value=c[k];$('v'+k).textContent=c[k]}
 $('shade').checked=c.shade;$('note').value=c.note;$('layout').value=c.layout;$('feedback').textContent='';
 for(let k of ['A','B']){let s=ab[k];$('get'+k).disabled=!s;$('fig'+k).innerHTML=s?view(s,true):'';$('label'+k).textContent=s?report(s)+'　'+s.note:'尚未保存'}
 $('delta').textContent=ab.A&&ab.B?[['layout','布局'],...fields,['shade','灰模']].filter(([k])=>ab.A[k]!==ab.B[k]).map(([k,n])=>n+' '+ab.A[k]+' → '+ab.B[k]).join(' · ')||'两稿参数相同。':'先存 A，改一项再存 B。'
 }
 for(let [k]of fields)$(k).oninput=e=>{c[k]=+e.target.value;render()};
 $('layout').onchange=e=>{c.layout=e.target.value;render()};$('shade').onchange=e=>{c.shade=e.target.checked;render()};
 for(let k of ['plan','front','iso'])$(k).onclick=()=>{side=k;render()};
 $('check').onclick=()=>{let answer=$('answer').value;$('feedback').textContent=!answer?'填一个长度，再核对。':+answer===100-c.width?'两端各扣半根柱，净长正好 '+answer+' cm。':'从柱心量到柱面，各要扣掉 '+c.width/2+' cm。再算一次。'};
 $('note').oninput=e=>c.note=e.target.value;
 for(let k of ['A','B']){$('put'+k).onclick=()=>{ab[k]={...c};render()};$('get'+k).onclick=()=>{c={...ab[k]};render()}}
 $('reset').onclick=()=>{c={...start};side='plan';render()};
 $('obj').onclick=()=>save('当前修船坞.obj',obj(scan(c).objects));$('svg').onclick=()=>save('当前视图.svg',$('model').innerHTML);
 $('list').onclick=()=>save('部件明细.csv',manifest(scan(c),csv));
 $('json').onclick=()=>save('修船坞工程.json',JSON.stringify({version:235,c,ab,side}));
 $('csv').onclick=()=>{let ks=[['layout','布局'],...fields,['shade','灰模'],['note','记录']];
 save('试拼对照.csv',csv([['版本',...ks.map(x=>x[1]),'净长cm','错位处','主路距箱余量cm','绕行距箱余量cm','三角形','三图MiB','主路阻挡','绕行阻挡'],...Object.entries({...ab,当前:c}).map(([k,v])=>[k,...ks.map(([j])=>v[j]),...stats(v)])]))};
 $('file').onchange=async e=>{
 try{let d=JSON.parse(await e.target.files[0].text());
 function check(x){if(!x||fields.some(([k,n,l,h,s])=>!Number.isFinite(x[k])||x[k]<l||x[k]>h||Math.abs(Math.round((x[k]-l)/s)-(x[k]-l)/s)>1e-6)||!['turn','straight','return'].includes(x.layout)||typeof x.note!=='string'||typeof x.shade!=='boolean')throw Error();return x}
 if(d.version!==235||!d.ab||!['front','plan','iso'].includes(d.side))throw Error();let t={};for(let k of ['A','B'])if(d.ab[k])t[k]=check(d.ab[k]);c=check(d.c);side=d.side;ab=t;render();$('msg').textContent='已载入修船坞工程。'}
 catch{$('msg').textContent='请选择修船坞工程 JSON。当前稿已保留。'}e.target.value=''
 };render()
}
function html(g){
 let page='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>修船坞 · '+names[g]+'</title><style>body{background:#0c141d;color:#e0ecf4;font:16px/1.65 system-ui;max-width:1060px;margin:auto;padding:15px;overflow-wrap:anywhere}h1,h2,b,a,output{color:#ffbb76}h1{font-size:26px}article,.panel,details{background:#1b2938;padding:14px;border-radius:14px;margin-block:10px}summary{cursor:pointer}label{display:block}output{float:right}input,textarea,button,select{max-width:100%;font:inherit;box-sizing:border-box;accent-color:#ff9855}input[type=range],textarea,svg{display:block;width:100%}button,select{padding:6px 10px;background:#ffb575;border:0;border-radius:7px;margin:4px;color:#211a13;cursor:pointer}button:disabled{opacity:.4}.two,.main{display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr))}.main{grid-template-columns:2fr 1fr}#stat{font-weight:bold;color:#ffe4b7}#delta,#feedback,#diagnose{color:#97f4ec} @media(max-width:730px){.main,.two{grid-template-columns:1fr}.main>div:last-child{padding-inline:5px}.panel{padding:10px}.main>div:first-child{background:#1b2938;position:sticky;top:0;z-index:1}#model svg{max-height:32vh}button{font-size:15px}#stat{font-size:14px;margin:4px}#diagnose{margin:0;font-size:14px}}</style><body>';
 page+='<h1>雾港修船坞 · '+names[g]+'</h1><p>'+how[g]+' <a href="#steps">本组四课 ↓</a></p><div class="main panel"><div><button id="front">正视量尺</button><button id="plan">俯视查路</button><button id="iso">斜看模型</button><div id="model"></div><p id="stat"></p><p id="diagnose" aria-live="polite"></p></div><div><label>栏杆布局 <select id="layout"><option value="turn">折角</option><option value="straight">直排</option><option value="return">回折</option></select></label>'+fields.map(([k,t,l,h,s])=>'<label>'+t+' <output id="v'+k+'"></output><input id="'+k+'" type="range" min="'+l+'" max="'+h+'" step="'+s+'"></label>').join('')+'<label><input type="checkbox" id="shade"> 灰模</label><button id="reset">回到退稿</button></div></div>';
 page+='<details open><summary>柱底中心坐标（X, Y）· 米</summary><p id="coords"></p><label>一米柱距，两柱之间的横杆有多长？<input id="answer" type="number" placeholder="厘米"></label><button id="check">核对长度</button> <span id="feedback" role="status"></span></details><details><summary>余量与预算怎么算</summary><p>六个接口逐一比较末端轴线和下一根柱心。主路 Y 为 1，绕行水平段 Y 为 3。用路线中心线到箱心的纵向距离减半个箱深，再减车半径，刚好相切也算被挡。数字只算距箱余量。路线颜色另查栏杆、箱子与工作台，按各部件的平面外框判断。折角会横在主路上，改直排再试。引擎中还需验台阶和导航。</p><p>三角形数含全部摆放件。木箱的三张 RGBA8 方图只估基础级，按宽 × 高 × 12 ÷ 1048576 换算为 MiB。斜视图按面排序，近处遮挡请在模型软件核对。</p></details>';
 page+='<label>记录这次试拼，下一版准备只改哪一项？<textarea id="note"></textarea></label><div class="two">'+['A','B'].map(k=>'<div><button id="put'+k+'">存 '+k+'</button><button id="get'+k+'">恢复 '+k+'</button><div id="fig'+k+'"></div><p id="label'+k+'"></p></div>').join('')+'</div><p id="delta"></p><button id="json">保存工程</button><button id="csv">导出对照表</button><button id="obj">当前模型 OBJ</button><button id="svg">当前视图 SVG</button><button id="list">部件明细</button><label>载入工程 <input id="file" type="file" accept=".json"></label><p id="msg" role="status">离开前保存工程。整场 OBJ 导出几何，带 UV 的低模木箱在材料包中。</p>';
 page+='<h2 id="steps">动手做</h2>'+data.slice(g*4,g*4+4).map(([title,,begin,op,ex,check,columns,sample],i)=>'<article><h3>'+pad(g*4+i+1)+'　'+title+'</h3><p>'+begin+'</p><p>'+op+'</p><p><b>参考做法　</b>'+ex+'</p><p><b>交之前　</b>'+check+'</p><details><summary>填写示例</summary>'+columns.replaceAll('、',' ｜ ')+'<br>'+sample.replaceAll('、',' ｜ ')+'</details></article>').join('');
 page+='<h2>需要联网的参考资料</h2>'+[refs[g],...sources].filter((r,i,a)=>a.findIndex(x=>x[1]===r[1])===i).map(([t,url,p])=>'<p><a href="'+url+'">'+t+'</a>　'+p+'</p>').join('');
 return page+'<script>('+workshop.toString()+')('+[dock,csv,JSON.stringify(fields),manifest].join(',')+')</script></body></html>'
}

async function pack(g){
 let {start,scan,view,front,obj,block,beveled,grid,tile}=dock(),normal={...start,box:2,gap:0},s=scan(normal),item=(name,m,u=false)=>obj([{name,parts:[m]}],u);
 let o={'先读我.html':html(g),'退稿.obj':obj(scan(start).objects),'修订.obj':obj(s.objects),'通行版.obj':obj(scan({...normal,layout:'straight'}).objects),'栏段.obj':obj([s.objects[0]]),'尾柱.obj':item('EndPost',block(-.04,-.04,0,.08,.08,1)),'地板.obj':obj([s.objects[7]]),'标尺.obj':item('Ruler',block(0,0,0,1,.05,.05)),'crate_low.obj':item('crate_low',block(-.5,-.5,0,1,1,1),true),'crate_high.obj':item('crate_high',beveled()),'正视图.svg':front(start),'退稿俯视.svg':view(start,true),'修订俯视.svg':view(normal,true),'通行俯视.svg':view({...normal,layout:'straight'},true),'斜视图.svg':view(normal),'木箱UV.svg':grid(),'平铺样张.svg':tile(),'退稿明细.csv':manifest(scan(start),csv),'修订明细.csv':manifest(s,csv),
 '参考表.csv':csv([['来源','网址','观察提示','实际看见','推测与待确认'],...sources.map(x=>[...x,'',''])]),
 '采样表.csv':csv([['路线点','X','Y','版本','平台与设置','GPU毫秒','CPU毫秒','绘制调用','备注'],...['基线','修改后'].flatMap(k=>[['B',1,1],['E',1,3],['F',5,3],['C',5,1]].map(x=>[...x,k,'','','','','']))]),
 '交接表.csv':csv([['资源','源件','依赖','引擎路径','验证','许可或作者'],...['栏段','尾柱','地板','木箱','检修台'].map(t=>[t,'','','','',''])]),
 '读我.md':'解压全部，再用浏览器打开先读我.html。这个游戏练习不提供现实工程尺寸建议。米制，Z 向上，X 向东，Y 向北。Blender 导入 Wavefront OBJ 可选 Z 向上、−Y 前向，按对象拆分。整场模型保留世界坐标；栏段原点在首柱底部，尾柱单件在原点。退稿的第五段向东偏十厘米，箱子和折角都挡住 B 到 C。修订稿修了接口和箱位，但要走主路还得把栏杆改成直排。请分三次改，分别复测。crate_low 与 crate_high 同位单独导入，低模带一套 UV，顶面宽度占 0.25。高模是倒角练习起点，细节自行补。木箱 UV、平铺样张供读图，未附正式贴图或引擎工程。'};
 for(let i=1;i<=4;i++)o[pad(g*4+i)+'-练习.csv']=sheet(g*4+i);return o
}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 p235'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
.p235-kit,.p235-steps,.p235{scroll-margin-top:160px;overflow-wrap:anywhere}
.p235-kit summary,.p235-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.p235-kit summary:after,.p235-steps summary:after{content:' ＋'}
.p235-kit details[open]>summary:after,.p235-steps details[open]>summary:after{content:' －'}
.p235 a,.p235-kit a,.p235-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.p235-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.p235-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.p235-kit details{margin:7px 0}.p235-kit p{margin:6px 0}.p235-kit button{white-space:normal}
.p235-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.p235-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.p235-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
#m160-compare div,#p168-compare div{min-width:0;overflow-wrap:anywhere}
#m160-compare p,#p168-compare p{font-size:14px;line-height:1.65}
#m160-compare img,#p168-compare img{width:100%;max-width:100%}
#m160-metrics span,#p168-stats span{min-width:0;overflow-wrap:anywhere}
.p235-pairs{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))}.p235-pairs img{display:block;width:100%}.p235-pairs p{margin:4px 0}#p168-note,#m160-note{width:100%;box-sizing:border-box}.p235-pad{padding:10px 0;line-height:1.6}
@media(max-width:860px){.m160-lab :has(>#m160-compare)>*,.p168-lab :has(>#p168-compare)>*{grid-column:1/-1!important;min-width:0}
#m160-compare,#p168-compare{display:grid;width:100%;grid-template-columns:1fr!important}
#m160-note,#p168-note{width:100%}}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">BoomingTech · 3D场景实习 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>雾港修船坞 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，检查转角和路线，再填「'+pad(n)+'-练习.csv」。</p><details '+(n===1?'open':'')+'><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>保存修船坞工程，下一组能接着试拼。整场 OBJ 只含几何。要试烘焙，用单件木箱的高低模。</p></details>','study225 material225 p235-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-雾港修船坞-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 为什么一米栏段只用九十二厘米的横杆？':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>先花半小时了解'+job+'的工作方向，半小时看外廊拆件记录。一小时画柱距和净长，一小时放三个方块。最后一小时拼一个转角，记下改前改后的坐标。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 p235-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"先看一位场景实习生会被分到什么模型，再从栏杆挑一件。"],[4,"把能做道具拆成尺寸、网格和材质三项能检查的要求。"],[21,"地编收下栏杆时，怎样最快知道单位对不对？"],[6,"喜欢画码头，还是更喜欢拼出能走的码头？先放两段。"],[23,"工棚里第一眼最希望玩家看见哪里？"],[24,"把靠近、取工具和原路返回标在俯视图上。"],[31,"角色能走过，同伴却绕路，先查什么参数？"],[25,"箱盖朝哪一边，才会让人知道可以打开？"],[5,"先搭好哪几件，才看得出转角能不能用？"],[8,"用六段栏杆验证三种拼法。"],[37,"一间样例关卡能证明你的套件可以重复使用吗？"],[7,"把拐角接不上这句话写成别人能重现的坐标。"],[36,"给木箱和它的贴图起一组能互相查到的名字。"],[21,"把一米标尺和栏杆一起导入。"],[38,"保留一次修改前的模型和对应清单。"],[30,"把碰撞体交给程序同事时，指出应当通行和阻挡的位置。"],[24,"只挪木箱，原先走不通的路会怎样？"],[27,"遮住文字，请同伴猜刚刚发生了什么。"],[32,"帧耗波动来自设备还是改版？先固定行走路线。"],[34,"哪一处机位会让整排合并不划算？"],[39,"哪一秒能看清你修过的那条缝？"],[40,"保留一张有错的俯视图来说明返工原因。"],[14,"把箱边的密度换算到模拟题里的墙面。"],[33,"如果面试官问为什么共享资产没有让绘制调用下降，你会查哪一帧？"],[1,"在参考图上找一段已知长度，没有就标成估计。"],[5,"从栏杆重复的节奏找出独立部件。"],[17,"在同一盏灯下比较漆面和裸铁。"],[19,"先遮住明显的木结，看看重复感改变多少。"],[11,"试着让斜面只接住一条窄亮边。"],[3,"在视图里量一米，进引擎再核对。"],[20,"锁曝光，换到靠海的亮处再看木箱。"],[38,"交出的每张贴图都能查到作者和使用范围吗？"]];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.p235=n;set('.v40-lesson-head h2',title);intro(el,n);
 if(goal){let jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(n===1&&legacy){let x=make('<details><summary>另存旧版一米栏杆套件</summary></details>');q('details',x).append(legacy);q('.p235-kit',el)?.append(x)}
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(n===1||n===32||n===40?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 if(!guide)return;
 set('h3','动手做 · '+title,guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=["浏览器查正视图与参考表。用纸笔或 PureRef 标图，Blender 的测量工具复核米制尺寸。","用俯视图读回坐标，再在 Blender 里吸附网格，绕 Z 轴转 90°。","在 Blender 里分别查看 crate_low 和 crate_high。应用缩放，再调整倒角与段数。","UV 编辑器看 0 至 1 范围。Painter 用名称后缀匹配两只木箱。","在 Painter 里分层查看金属度、粗糙度和磨损蒙版。用材质预览核对光照。","在引擎中检查 FBX 导入选项、网格枢轴、材质实例与碰撞。","编辑器里分别建立共享网格和材质变体。用游戏相机检查交互站位。","在引擎中开启 LOD、碰撞或导航显示，配合采样表记录两次测试。","用帧调试器读每次绘制。另看纹理导入设置中的压缩与驻留。","保留可编辑源件，在引擎内录屏。用剪辑工具按交付清单逐项标时间。"][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 if(n<40){let f=q('.v202-finish',guide);if(f)f.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 for(let b of all(':scope>button',guide))if(b.textContent.includes('CSV')||b.classList.contains('w222-save'))b.remove();
 set(':scope>.career-source','练习表第一行是字段，第二行是示例。空行从自己的观察开始。',guide);
 let b=make('<button class="secondary">下载本课练习表</button><button class="secondary">另存步骤与资料</button>','actions225');
 b.firstChild.onclick=()=>v40Download(new Blob([sheet(n)],{type:'text/csv;charset=utf-8'}),pad(n)+'-练习.csv');
 b.lastChild.onclick=()=>v40Download(new Blob([csv([['课题','起点','操作','示例','复核'],[title,begin,op,model,check],refs[g].slice(0,2),['岗位实例',jd],...all('.w222-compare a',guide).map(a=>[a.textContent,a.href])])],{type:'text/csv;charset=utf-8'}),pad(n)+'-步骤与资料.csv');guide.append(b)
}
v40MountLecture=function(root,t,s,m,l,lab=''){
 const el=main(root,t,s,m,l,lab);if(!el||t.name!==role)return el;const n=m*4+l+1;
 if(s===2&&data[n-1])mount(el,n);
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《雾港修船坞》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周先拼一段能拐弯的栏杆</h3><span class="tag">从3D场景/道具开始</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>模型交给谁？</h4><p>试着把一米长的栏杆交给地编。</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>圈出一项能用尺寸检查的任务</small></li><li>'+link(1,data[0][0])+'<br><small>栏段标注图和一次转角试拼</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时看岗位，半小时查外廊栏杆。一小时量净长，一小时做方块，最后一小时拐个弯，查接头。':'先从正视图量柱距，再放两段试拼。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>把柱子加粗两厘米</h4><p>一米的柱距不变。横杆得缩短多少，才不会插进柱子？</p><p>有独立修改记录后，再看'+link(40,'如何展示过程')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 雾港修船坞 →';let p=q('p',sel.parentElement);if(p)p.textContent='两根柱子的中心相距一米，横杆该做多长？量完就在转角试拼一下。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#p235-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>先分清题面和作者自己的选择</b><p>钟楼题可练从概念图拆出重复件。灰材质多入口场景里的银行是候选人的选题。试一遍自己的码头布局，把入口、转角和可走的路线画清楚。</p>'+link(5,'分件')+'　'+link(31,'查导航'):'<b>从修船坞到《矿井通风间》</b><p>笔试用新墙面重算纹素密度，第二题分开列几何和绘制预算。面试带上两个视距和一次接缝退稿。12 小时制作要重做矿井设施和开关。另做实战时从五种模块起步，附上碰撞、细节档与预算记录。</p>'+link(14,'算墙面')+'　'+link(33,'读一帧')+'　'+link(7,'排查接缝'));
 x.id='p235-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.p235||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.p235='1';a.href=addr(1);a.textContent='试拼一米栏杆 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='给码头拼两段栏杆。拐个弯后，角上要留几根柱子？'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#p235-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>从岗位要求挑一项试试</b><p>'+job+'  的站内索引涉及建筑和物件。<a href="'+sources[2][1]+'" target="_blank" rel="noopener">库洛营销中心实习 ↗</a>更关注宣传镜头。两条是阅读样例，是否开放请看原页。</p>'+link(5,'建筑拆件')+'　'+link(20,'材质对照'));d.id='p235-jd';list.before(d)};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>3D场景与道具 · 雾港修船坞</summary><p>打开材料包的先读我.html。先在正视图量横杆，再看俯视图，存 A。把第 5 段偏移从 10 改成 0，存 B。再把箱心 Y 改成 2。箱子挪开了，折角还挡着主路。切到直排，再看 B 到 C。保存工程能跨组接着调，OBJ 用于核对几何。</p><p>互动实验另有一套坐标。模块实验用 X、Z 作平面，退稿整体移到 (4,6)。把 5 号实例的 X 改回 8。道具实验用市集比较网格、贴图和提交组数。两项实验各有独立的对照记录，和离线工程分开保存。</p>'+link(1,'看第一周 →')+'</details>'));
 if(name==='experiments'){
 let guide=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!guide)return;
 if(id==='modular-assets')guide.innerHTML='<summary>入门任务 · 修好第 5 段的两个接头</summary><p>点「栏杆退稿」，先记下错位处数，保存 A。第 5 段已经选中，在实例里把 X 从 8.1 改成 8，按回车或点到输入框外，再存 B。看第 4 段末端和第 6 段起柱能否同时接上。试改共享宽度，看看哪些接头又出了问题。</p>';
 if(id==='prop-optimization')guide.innerHTML='<summary>入门任务 · 只改网格，贴图会变小吗？</summary><p>选密集场景，预算设为 1500，关闭自动档。手动选 LOD 0 存 A，选 LOD 1 存 B。比较三角形和贴图开销。改回自动档，在市集用箭头从提灯侧面绕过去，看哪些道具换了档。</p>';
 }
};
v204LabManifest.m160Mount=['dock-kit-core-v235.js?v=235','dock-kit-ui-v235.js?v=235'];
v204LabManifest.p168Mount=['dock-prop-core-v235.js?v=235','dock-prop-ui-v235.js?v=235'];
return {pack,data,addr,dock}
})();