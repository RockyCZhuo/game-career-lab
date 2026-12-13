const model234=(()=>{
const role='3D角色',data=[["读修理师三视图，圈出肘部的活动区","","维修班要一个能抬手检查头灯的角色。从正面看，袖子和腰包的边缘几乎挨在一起。换到侧面，这条缝还在吗？","把正、侧、背三张图按鞋底对齐。在头灯、腰包和左肘各画一个圈，分开写看得见的结构和得问原画的事。","腰包能从前面看到。背后没有扣子，不能凭这一点认定它是缝在衣服上的。先问能否拆下。","三处都能在另一视图找到或明确标为遮挡。把肘部活动范围交给动画同事确认。","部位、观察视角、看见什么、待确认","腰包、正面、在角色左边、能否拆下"],["用头高量身高，分清帽顶和下巴","","把含帽的头看成一把尺。原稿里下巴离地 145 厘米，帽顶离地 170 厘米。","用两条线之间的距离作一个 H。换算全高和肘高，再把头高改为 28 厘米，记下哪条线移动了。","原稿 H 是 25 厘米，全身 170 ÷ 25 = 6.8 H。锁住帽顶后，头越大，下巴越低。","正侧图用同一把尺。写清量的是带帽身高，别把帽檐当头顶。","版本、头高厘米、总高厘米、头身比","原稿、25、170、6.8"],["给脸、袖口和装备分面数","","试题里的侦察员和修理师都要弯肘。这轮也借用 12000 个三角形的上限，背包和小件一起算。","按部件填预算表，留出修改余量。在建模软件开三角形统计，再另算三张 1024 方图的基础层占用。","四边面拆开通常占两个三角形。三张未压缩 RGBA8 图共 12 MiB，删一圈边不会改变这个数。","部件预算加余量不超过上限。区分计划值、导出实数和贴图估算。","部件、预算三角形、实测三角形、余量去向","两臂、2000、待测、手肘外侧"],["给动画同事交第一版灰模","","动画想先试抬手。等衣服的车线都画完再交模，发现腰包挡手就晚了。","从交接表倒排。先交尺寸与肘心，再排白模、试弯、重拓扑和贴图。写一个会迫使你退回前一步的问题。","前臂一抬就撞包。先带着侧视图和动画确定包的位置，再决定哪片布料需要重做。","每次交接有接收人、文件、测试动作和退回条件。","时间点、接收人、文件、退回条件","灰模、动画、侧视图与模型、抬手碰包"],["在灰模里标出肩肘腕","","在侧视图找上臂和前臂的交界。先用三个空物体标出肩、肘、腕。","导入修理师.obj，校准米制和竖直方向。把肘心放在离地 1.10 米的袖筒中央，切换正交视图复查。","从正面看，肘心落在手臂中线。侧面若贴在袖子表面，弯臂时袖筒会绕着皮肤转。","保留带标记的基础模型。肩、肘、腕在两个方向都落在体内。","关节、离地米、正面、侧面","左肘、1.10、居中、待查"],["胸腔到骨盆，给腰带留出厚度","","去掉腰包的遮挡，看看腰带到底贴着哪一段。","用两个体块搭胸腔和骨盆，侧视图拉出胸背厚度。把腰带单独放回，旋转躯干检查后腰。","加厚胸腔后，正面剪影几乎不变，背面的带扣却可能陷进去。","交正侧两图，标出腰线、一处接触和一处活动余地。","部位、原形、改动、复核视角","后腰、圆筒、向后加厚、背侧"],["从上臂到手套，找出折点","","拿自己的袖口作参考，看看弯肘时哪一边会堆起皱褶。","分出上臂、前臂和手套。复制一条手臂绕肘心转动，在伸直、直角和 110° 三处截侧图。膝盖也做一次。","直角时两截圆柱相交只说明体块挤在一起。记录范围，留待布线后验证。","肘和膝都标明旋转中心、受挤侧和被拉长侧。","关节、角度、受挤位置、下一步","左肘、90、内侧、留出折弯空间"],["转半圈，找出正面看不见的问题","","侧面的手套和腰包有没有叠成一个形状？先把颜色关掉。","固定比例和地平线，依次保存正面、侧面、背面和斜侧。只挪腰包再拍同样四张。","挪出一点距离，正面可能更清楚，侧面却显得腰包悬空。","两版可以重叠比较。保留一张说明为什么退回的图。","角度、遮挡、改变、代价","侧面、包与手套、前移腰包、检查固定带"],["把灰模留作底稿，再雕大形","","胸前的布料从肩膀垂下。先把袖子和衣身的交界找出来。","复制灰模，分开皮肤、外套与硬件。先在低细分级推轮廓，升一级只加领口厚度。","如果一升细分帽檐就变圆，回到底层调整支撑边，比在高层一点点捏直更快。","能回到底稿。远看肩线清楚，近看领口没有穿进脖子。","版本、对象、细分前、细分后","高模01、衣领、薄片、补厚度"],["帽檐下的眼窝与面颊","","角色低头检查时，帽檐会盖住眉毛。剩下哪些起伏能说明脸的朝向？","先用对称雕刻定位眼眶、鼻梁与颧骨，再关掉对称微调表情。换侧光看脸和颈部的转折。","正面像画上去的鼻子，侧面可能根本没有向前凸出。先改大面再加鼻翼。","在无色材质下提交正侧与斜侧，同伴能辨认鼻尖和下巴的前后。","部位、光向、发现、修改","鼻梁、侧上、轮廓太平、向前推"],["弯肘之后，皱褶从哪里来","","把袖子伸直，再将手抬到胸前。记下先出现折痕的位置。","在副本标出肘窝与袖扣。先塑内侧宽褶，给外侧留出拉平的地方，再做一条固定带。","袖扣勒紧时附近有一圈收束。往整条手臂复制同一条褶，反而看不出哪里在用力。","交伸直和弯曲参考，指出哪条褶会随动作消失。","起点、原因、形状、姿势","袖扣、束紧、短褶、垂手"],["用黑色剪影复核高模","","把高模和灰模都缩到第三人称画面的大小。哪一件装备值得留在外轮廓上？","关透视，按 0、90、180、270 度抓图，录一圈匀速转台。找到轮廓最窄的一帧回头查模型。","加深的领口可能只在近处可见，抬高的头灯却能立刻改变侧影。","四张图脚底位置相同。记录要留下的大形和可以烘到贴图的细节。","角度、轮廓变化、保留方式、理由","90、灯壳突出、几何体、改变侧影"],["从帽子下沿分出头发的大束","","修理师戴着帽子，耳后露出一截头发。先补一个侧面草图，注明这是自己的补设。","沿帽沿画发根，分出鬓角、耳后和后颈三束。用曲线或低面体从根往外排，转头看领口。","发梢看着齐整，头一转却扎进领子里。先缩短后颈这一束。","根部藏在帽沿内，转头不会露出头皮空洞。","发束、起点、风险、改法","后颈、后帽沿、碰衣领、缩短"],["同一束鬓发，试做发片和实体","","鬓角贴着脸。片材从侧面看挺好，转到正面可能只剩一条线。","按同一外形做带透明遮罩的薄片和有厚度的发束。在黑白两种背景前各转半圈，记录边缘和三角形数。","侧面清楚，斜看突然消失。先检查法线与背面剔除，再决定要不要补厚度。","两稿使用相同镜头。把取舍依据写在图下。","方案、视角、边缘、成本","单片、背面、检查剔除、记录三角形"],["腰包挂在哪里，抬手会不会碰","","抓住腰带再松手，看看包的重量落在哪里。","做两个带环，原点放在连接处，临时跟随骨盆。让躯干扭转、前臂上抬，分别从前侧看。","把包绑在胸口，弯腰时包会跟胸腔跑。改挂在骨盆后再检查带扣。","交局部图与连接层级，能移除腰包而不破坏衣身。","配件、父级、试动作、检查点","腰包、骨盆、弯腰、带扣"],["交叠发片怎么闪，先看深度再看面数","","两张有透明边的发片互相交叉。镜头从左转到右时哪一张盖住另一张？","在同一模型上切换混合和透明裁切。记录闪动位置、裁切缺口和渲染统计，另做一次减少发片的试验。","换裁切后边缘变硬，三角形数却没变。透明像素的开销要另看。","两种模式各保留相同角度的图，注明平台、阈值和遗留问题。","模式、阈值、视角、缺点","裁切、0.5、斜侧、边缘生硬"],["有限的边先给轮廓还是关节","","手肘会折，头灯只随头转。两处都加一圈，收益会相同吗？","在高模表面标出外轮廓、弯折带和刚性区。打开吸附重画一段袖筒，分别统计加环前后。","八边截面多一圈，连接带增加八个四边面，三角化后多十六面。","规划图请附一段实测低模和总预算的剩余数。","位置、截面边数、新增圈、新增三角形","袖筒、8、1、16"],["绕眼和嘴铺环，留一次闭眼测试","","沿眼睑画一圈，再沿嘴角画一圈。两条线会在面颊哪里接上？","在脸上吸附铺面，先闭合上下眼睑边缘各自对应的环，再接到鼻翼与面颊。复制半张脸手动合眼。","眼角挤出尖点时，先看许多边是否正好汇在眼睑折线。把汇点移向较平的地方。","交睁眼、闭眼与线框。检查嘴角牵动后有没有翻折。","动作、区域、症状、下一步","合眼、外眼角、出现尖角、移开汇点"],["左肘多加三圈，折痕会变小吗","","先把肘弯到 110°。外侧被拉长，内侧的边可能已经挤成一团。","在左臂单独试两版，肘两边各加零圈和三圈。角度、权重和截面保持一致。抄下检查边总数及异常数。","4 条变成 26 条，还要看分母。4/180 约为 2.2%，26/324 约为 8.0%。这是课堂网格的一次结果。","同时交侧图和比例，指出最挤的一段。模型不同，请写自己的读数。","每侧加环、检查边、异常边、比例","0、180、4、2.22%"],["锁定三角化方向再试弯","","一片不共面的四边形，沿哪条对角线切开会改变弯折时的阴影。","保留可编辑副本。三角化肘窝和膝窝，翻转一条对角线再摆回同一姿势，核对总数。","两版都是两个三角形，反光却可能换边。把交付版的对角线固定下来供烘焙使用。","交一张带统计的线框和一张无网格对照，写明采用哪一版。","区域、姿势、改变、取舍","膝窝、屈膝、翻对角线、检查阴影"],["沿肩肘腕放三根测试骨","","把第五课标过的三个位置调出来，先决定肘该向哪边弯。","在绑定姿势从肩串到腕和手，核对父子与局部轴。先不刷权重，旋转前臂，看手是否跟随。","转动前臂，胸骨也动，先检查选中的父级。轴对齐后再绑模型。","保留能一键回到原姿的测试骨架，手腕随动，肩不跟着跑。","父级、子级、测试、应看到","上臂、前臂、屈肘、手腕随动"],["给肘窝刷一段过渡权重","","找跨过肘心的三圈点。每个点都要决定跟上臂走多少、跟前臂走多少。","锁住无关骨，先给中圈各一半，两旁偏向相邻骨。检查归一化后看数字，再分别试 45° 和 110°。","上臂 0.8、前臂 0.2 是靠肩那一圈的起笔。照搬到手腕，手就会落后。","导出三处顶点值。每点合计为 1，检查有无来自对侧骨的影响。","顶点位置、上臂、前臂、和","肘心、0.5、0.5、1"],["把肘和膝分别弯到 110°","","只看抬到最高的一帧，会漏掉中间擦过腰包的动作。","固定侧机位，逐步摆 0、45、90、110 度。先弯肘再弯膝，最后合起来。记录最早出现穿插的角度区间。","45° 没碰，90° 穿了。回到 60° 试一次，把可疑区间缩小。","交姿势表，分清穿插、塌陷和外侧拉伸。110° 是本题条件。","部位、上次正常、首次异常、加测","肘、45、90、60"],["先改权重，何时需要重排边","","把上一课最难看的角度固定下来。外侧塌了一块，先查点跟错了谁。","存原版。只改权重试一次，还不够就复制另一个版本移边，重新核对权重。复拍完整角度表。","硬件跟着布料一起弯，多半先要检查影响骨。若外弧只有一直段，再考虑补边。","交改前改后与回退文件，说明额外面数换来了什么。","版本、只改什么、原问题、复测","B、权重、带扣扭曲、抬手后再放下"],["用一段袖长标定纹素密度","","同一张图上，脸和袖子分到的像素不同。先量一段直线。","截取 0.25 米长的边，在 1024 图上量它占的像素。算每米像素，再对照脸、袖、鞋三处棋盘。","64 像素除以 0.25 米是 256 px/m。单边长度只代表这个方向，格子被拉长还得查另一边。","交密度表，写明分辨率、单位和脸部需要更多空间的理由。","部位、长度米、像素、每米像素","袖、0.25、64、256"],["从袖子内侧剪开 UV","","把纸卷成袖筒，再想想怎样剪才能平放在桌上。","沿手臂内侧从袖口切到肩部，分离两个端盖。展开、放松，贴上带方向的格子，看字有没有反。","藏在内侧的缝在抬手时仍会露出来。保存举手和垂手两张图。","交缝线和展开图，端盖独立，能从模型指出 UV 上的两条切边。","切口、端点、可见动作、风险","袖内侧、袖口至肩、抬手、花纹错位"],["给每个 UV 岛留出边距","","把两块颜色相反的布放在相邻的岛上，远看时要防止串色。","先按 1024 图留 8 像素净距。换 512 图重算。排好头和衣身再塞小件，核对外框。","8 ÷ 1024 约为 0.0078。坐标不变，图宽减半后净距也只有 4 像素。","分别写岛间最窄处和距画布边缘的余量，留档后再自动排布。","图宽、净距像素、UV距离、复查","1024、8、0.0078125、缩小一档"],["棋盘格变长、重叠与越界","","格子被拉长和两个岛共用同一点，修法不同。","把头部岛向衣身平移，再退回。第二次只拉宽，第三次让右边越过 1。逐项截图后恢复布局。","岛的外框相交时，里面的三角形可能还没碰到。到 UV 编辑器做一次面级确认。","交三种症状的对照，说明哪些是有意镜像，哪些会污染烘焙。","操作、症状、确认方法、恢复","平移、框重叠、选中重叠面、退回原位"],["让低模袖口只接收自己的高模","","袖口离手套很近。投射范围太宽，旁边的东西也会印到袖子上。","先导入袖筒_low.obj，把同位置的袖筒_high.obj 作为细节来源。按名称匹配，开小图试烘。再换自己的部件对。","配对表里写 sleeve_low 对 sleeve_high。若导入器改过对象名，先在软件里确认最终读到的名字。","提交工程、匹配方式和一张投射范围截图。两件套不要各自居中。","低模、高模、匹配、检查","sleeve_low、sleeve_high、按名称、同位置"],["分开看法线和环境光遮蔽","","袖筒上有一圈凸起。希望斜光经过时它会亮起来，凹处则有一点遮蔽。","烘切线空间法线与 AO，各自单独预览。只开法线转光源，再把 AO 单独套在白模上看。","凸起跟着光转明暗，侧影仍然笔直。若要看出外凸的轮廓，就得留几何体。","交两张图与各自效果，标出法线方向约定和 AO 距离。","贴图、观察动作、预期、限制","法线、转灯、亮带移动、轮廓不变"],["追一条投错的黑边","","把投射外距调到接近零，再看凸环有没有缺一截。","保存错误稿，只改外距复烘。若出现别的部件轮廓，恢复原值，单独试名称匹配。","凸环漏了一圈与手套印在袖筒上是相反的线索。前者先看包络是否覆盖凸起，后者先查误投。","两张局部图同一裁切，写下试过的数值和无效的办法。","症状、只改一项、复烘结果、下一查","凸环断裂、增加外距、待测、包络交叉"],["转灯再弯肘，判断接缝来源","","直臂时有一条细线。是颜色断开，还是高光经过时才见得到？","固定姿势先检查纯色和法线，再旋转光源。恢复原灯光后弯肘，沿缝两侧找拉伸。","关闭法线就消失的亮缝，先核对切线和绿色通道。只在弯曲时出现的缝再检查权重。","交一张灯光与姿势的交叉表，圈出能稳定复现的组合。","姿势、灯光、启用、现象","直臂、侧光、纯色、查色差"],["铺出布、皮和金属的底色","","先把头灯关掉。只靠颜色，还能分辨帽壳、灯罩和布带吗？","给外套、腰包、扣件分三组蒙版。只看基础色，缩到游戏距离。去掉画死的反光和阴影。","扣件上一道纯白高光在背光时还亮着，说明它可能画进了底色。","交基础色图和分区预览，各组可单独改色。","区域、材质、底色、检查","袖、帆布、暗蓝、无固定亮边"],["一只带扣，分两次调金属度和粗糙度","","新扣件有裸露金属，也有喷漆。先让它们面对同一扇亮窗。","先锁粗糙度，分出裸金属和油漆。再固定金属度，比较粗糙度 0.2 和 0.7，转动光源。","粗糙度提高后反射往往更宽更散。掉漆边露出金属，要跟着改金属蒙版。","交同角度两组图和通道说明，数据贴图按线性值读入。","区域、金属度、粗糙度、光源","漆面、0、0.7、窗光"],["给常摸的包扣留一道磨痕","","假设修理师每次换工具都拨开同一只扣。手指会先碰哪一边？","在扣件边和包底各画一块独立蒙版。分别调颜色、粗糙度，测试关掉其中一层后的远近差别。","手摸出的光滑和地上蹭出的发白可能只隔几厘米。不要把一张噪声图铺满整件衣服。","交基础、磨痕、合成三稿，每处磨损能说出一个动作。","部位、动作、通道、范围","包扣、推开、粗糙度、拇指接触处"],["把修理师从工棚带到室外","","工棚里的蓝外套到了日光下发灰。先拿一个中灰球放旁边。","锁曝光和镜头，依次换柔光、侧逆光与室外环境。观察灰球、灯罩和布料，再决定是否改材质。","连灰球都偏蓝，先看环境色。只有扣件变暗，再检查金属反射的环境。","交带灰球的三图与一项复核结论，注明哪些地方保持不动。","场景、灰球、角色、下一查","工棚、偏蓝、整体偏蓝、环境"],["把模型尺寸、骨架和贴图列进交接单","","导出前让另一人只看清单，找出绑定姿势和能替换的贴图。","记录根节点、轴向、米制高度和版本。把工作文件和交付副本分开，附带一根一米高的参照柱。","修理师在原场景是 1.70 米。引擎里若与一米柱一样高，先查导出倍率。","交付副本只含需要的网格与骨骼，清单能找到每个源文件。","版本、资产、单位、尺寸","01、修理师、米、1.70"],["第一次导入，只验比例和动作","","打开自己绑定好的模型，回到原姿。材料里的 OBJ 没有骨架，不能用来验动画。","导出 FBX，第一次导入空项目先检查尺寸、根节点和骨架。播放抬手动作，最后接入贴图。","方向或身高错了，先回导出端检查。给场景里的角色手动缩放会把问题留到下次导入。","交导入设置、尺寸截图和动作一帧。重新导入后能复现。","步骤、预期、实际、处理","身高检查、170 厘米、待量、核对单位"],["给两种袖色共用一个材质","","同一件外套需要蓝灰和土黄两个版本，布纹与磨损位置相同。","把袖色和粗糙度做成参数，建两个实例。只在第二份改色，核对第一份和共用贴图。","两份同时变黄，可能改到了父材质的默认值。先看第二份是否启用了覆盖。","交两实例和参数表，切换时法线与蒙版不丢。","实例、覆盖参数、共用贴图、检查","外套B、袖色、布纹、A保持原色"],["跟着脚底和帽檐后退，记第一处跳变","","镜头后退时，一块阴影突然不见。先确定是细节档变了，还是阴影本身变了。","记录画幅和视野，沿直线后退。锁最高细节档再走一遍，比较帽檐阴影、脚底和背包轮廓。","锁定模型后仍然消失的影子，先检查阴影距离与偏移。还没做低模档时先存最高档作基线。","交机位和前后两帧，分开写观察与推测。","镜头、网格档、观察、待查","侧面、最高、帽檐影变浅、阴影距离"],["导入后重算网格、材质和贴图","","打开引擎统计，对照第三课的预算。为什么顶点数比软件里多？","分别抄下三角形、渲染顶点、材质槽和贴图规格。把一条 UV 缝前后的顶点拆分单独圈出来。","同一位置可能有两套 UV，需要两个渲染顶点。材质槽个数也不能直接当作整帧绘制次数。","交预算和实测两列，统一平台、档位和单位。","项目、计划、测量位置、实测","三角形、不超12000、引擎最高档、待填"],["三档网格先减哪里","","试把腰带背面的小扣删掉，远看能发现吗？头灯呢？","从最高档复制中、远两档。先简化隐藏细节，再降截面边数。固定抬手姿势，强制逐档比较后恢复自动切换。","越过切换点时肩膀突然变窄，先把肩线那几条边还回去。","三档都有三角形数、同机位画面和切换条件。回看肘窝。","档位、减去、保留、复查","中档、背扣、肩线、抬手"],["把三张图从 1024 降到 512","","换成远景网格后，贴图还是原来那么大。试把分辨率单独降一级。","按宽乘高乘每像素字节计算三张 RGBA8。加上后续逐级缩小的图，再与引擎压缩格式和驻留统计比较。","基础层从 12 降到 3 MiB。完整链约为 16 和 4 MiB。实际驻留要在目标平台测。","交计算式、压缩设置和实测来源。没有设备读数的位置留空。","图宽、张数、基础层MiB、含小图约MiB","512、3、3、4"],["先修肩线跳动，再查脸部清晰度","","中档肩膀跳一下，脸又因为缩图变糊。把它们拆成两张修订单。","只改肩部轮廓，回放相机路径。再固定网格，增加脸部占用或单独调贴图。核对其他部位损失。","给脸挪出空间，背带的字可能糊了。把背面也放进复测。","终检表标明修复、接受或退回，并附对应帧与开销变化。","问题、只改、复查、决定","肩线跳动、中档外轮廓、同机位切档、待验"],["灯光先照出结构，再谈气氛","","看帽子下面的脸。想让人看清你雕过的眼窝，主灯应该从哪里来？","先拍中性光。固定曝光逐一打开主光、补光和轮廓光，保留一张接近实际游戏的镜头。","逆光描出了肩膀，却把眼睛压黑。抬一点补光，再看脸会不会变平。","交中性、展示和游戏视角三张图，注明灯位。","灯、方向、照亮、代价","轮廓光、背侧、肩线、注意亮边过曝"],["同一圈转台让别人看见布线","","应聘者说肘部重做过。看视频的人能在哪一秒确认？","固定相机，录一圈着色和同速线框。插入屈肘前后近景，给拓扑改变标时间点。","在侧面停一秒，线框半透明叠上来，再切回弯肘。读者不用拖进度条找同一面。","转台没有裁脚，线框和着色对齐，标明播放速度与版本。","时间点、画面、要看哪里、说明","侧面暂停、叠线框、肘窝、加环前后"],["换个目录，重新打开交付包","","把工程拷到另一个目录，暂时让它找不到原来的贴图路径。","收集源文件、导出件、贴图和许可说明。改成相对引用，重新打开副本并播放动作，核对材质。","袖子变成缺图颜色，先看它是否仍指向个人桌面。别为测试删除原始文件。","清单有版本和入口文件。缺依赖时写明安装条件与补救办法。","文件、用途、依赖、迁移结果","角色场景、复看、相对贴图目录、待查"],["一页讲清腰包和手肘是怎么改的","","先挑一张让人立刻看懂角色的游戏视图。下面只讲一次确实做过的修改。","排上最初侧图、失败姿势、修改线框和最终动作。注明个人工作、课堂底稿、预算、测试条件与仍有的限制。","“我给肘部加了三圈”只说了动作。再写一句哪块挤得更厉害、为什么最后选择退回，才看得出判断。","让同伴指出改的是哪里、有什么依据和谁完成了哪些部分。删去无法核实的数字。","问题、证据、我的决定、复核","屈肘褶皱、同角度侧图、改环距、回放伸直到屈肘"]];
const names=['三视与预算','体块与关节','高模与轮廓','发束与装备','拓扑与折弯','测试骨与权重','UV 与密度','烘焙与排错','材质与用痕','导入与检查','细节档与开销','展示与交付'],jd='https://kurogame.jobs.feishu.cn/campus/position/7701601745760110875/detail',refs=[["Using 2D reference images","https://help.autodesk.com/cloudhelp/2020/ENU/Maya-GettingStarted/files/GUID-297946F9-44E6-4FA8-B47D-7C6066C8F272.htm","看图像平面怎样跟正交相机对齐。三视图以同一地面为准。"],["Display the polygon count in the scene view","https://help.autodesk.com/cloudhelp/2023/ENU/Maya-Modeling/files/GUID-53E46D0C-4B7B-4404-AEB0-3BDD1FF8608A.htm","找出三角形计数，看选中手臂与整个场景时数字有何区别。"],["Sculpt using symmetry","https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Modeling/files/GUID-B21585EA-C481-4C5C-8DF6-879BCE96C86C.htm","先看对称轴怎样选，再试着只改一侧的帽檐。"],["Godot · 透明度与裁切","https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html","比较透明混合与裁切对交叉发片边缘的影响。"],["Retopologize a mesh with Quad Draw","https://help.autodesk.com/cloudhelp/2024/ENU/Maya-Modeling/files/GUID-03933C1F-1BA7-4E7E-AAB5-31FB0E6A77B2.htm","看 Quad Draw 怎样沿目标表面添点铺面。先试袖筒，再绕眼角。"],["Paint skin weights","https://help.autodesk.com/cloudhelp/2025/ENU/Maya-CharacterAnimation/files/GUID-7D773C38-F9CF-4141-8ADD-4E0454838BB7.htm","选中前臂骨，看哪些点跟着它走，留意蒙皮权重的归一化。"],["Cut edges of a UV mesh","https://help.autodesk.com/cloudhelp/2016/ENU/Maya/files/GUID-CD91EE45-0F96-4265-9991-F044D4157414.htm","在 UV 编辑器里找到切边操作，再想想哪条缝容易藏起来。"],["Mesh map settings","https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/baking/mesh-map-settings","核对投射距离、法线和遮蔽的烘焙设置。"],["Godot · 标准材质","https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html","看同一表面上粗糙度与金属度各改变了什么。"],["在虚幻引擎中使用FBX方法导入骨骼网格体","https://dev.epicgames.com/documentation/zh-cn/unreal-engine/importing-skeletal-meshes-using-fbx-in-unreal-engine","核对骨骼网格的导出与导入，分清静态体块和绑定文件。"],["Godot · 网格细节档","https://docs.godotengine.org/en/stable/tutorials/3d/mesh_lod.html","对照自动生成和手工准备的档位，注意引擎用什么决定切换。"],["Riot Games · 作品展示建议","https://www.riotgames.com/en/portfolio-and-reel-suggestions","找角色作品里应展示的过程，把其中一项用自己的图讲明白。"]],sources=[["Using 2D reference images","https://help.autodesk.com/cloudhelp/2020/ENU/Maya-GettingStarted/files/GUID-297946F9-44E6-4FA8-B47D-7C6066C8F272.htm","看图像平面怎样跟正交相机对齐。三视图以同一地面为准。"],["库洛游戏 · 角色模型实习生","https://kurogame.jobs.feishu.cn/campus/position/7701601745760110875/detail","岗位样本。圈出一项和网格加线或拓扑有关的任务，招聘状态以官网为准。"],["Matching by Name | Adobe Substance 3D","https://experienceleague.adobe.com/en/docs/substance-3d/bakers/features/matching-by-name","核对低模、高模的名称和后缀。"],["Riot Games · 作品展示建议","https://www.riotgames.com/en/portfolio-and-reel-suggestions","找角色作品里应展示的过程，把其中一项用自己的图讲明白。"]],brief='修理师是本站的原创课堂设定。先从三视图取尺寸。岗位页用来了解工作，软件手册用来查操作。',how=['把滑块留在原位。看正面，再看侧面，想想左肘抬起来会经过哪里。','用灰模和关节表定位。图中人物朝向 −Y，人物左手在正面图右边。','从无色大形开始，复制模型再细分。关掉线框查外形。','先画帽子下露出的发束。把腰包往前挪，再抬手查碰撞。','只改左肘附加环，读左臂网格和全身统计。','调过渡宽度试弯曲，照关节表在自己的模型上绑骨。','取独立袖筒的低模，看切缝和端盖。把棋盘贴到自己的展开图。','将同位置的袖筒高低模导入烘焙工具，试着把凸环投给低模。','对照材料表改袖色，另在自己的软件里调整粗糙度。','用一米柱检查场景比例，带骨的 FBX 要从自己的工程导出。','看三个截面档的三角形数。只改分辨率再算贴图大小。','把两次修改和选择理由写进对照表，交付自己做的部分。'];
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function tailor(){
 const init={head:25,elbow:0,loop:0,reach:9,band:9,angle:0,detail:10,res:1024,wire:false,ink:false,coat:'#317c95',note:''};
 function geo(c,only=''){
 let v=[],f=[],pieces=[],n,grid;
 function part(name,col,r,N=c.detail,arm=false){
 let start=v.length; n=N;
 function point(p){let [x,y,z]=p;
 if(arm){let t=Math.min(1,Math.max(0,.5+(110-z)/(2*c.band))),a=-c.elbow*Math.PI/180*t;
 p=[x,y*Math.cos(a)-(z-110)*Math.sin(a),110+y*Math.sin(a)+(z-110)*Math.cos(a)]}
 v.push(p.map(t=>t/100))}
 for(let [z,w,d,x=0,y=0] of r)for(let i=0;i<n;i++){let a=i*2*Math.PI/n;point([x+w*Math.cos(a),y+d*Math.sin(a),z])}
 for(let [z,w,d,x=0,y=0] of [r[0],r.at(-1)])point([x,y,z]);
 let F=f.length,cap=v.length-2,last=r.length-1;
 function face(ids,uv){f.push({ids,col,uv,name})}
 function capuv(i,h){let a=i*2*Math.PI/n;return [.5+.38*Math.cos(a),(h?.92:.08)+.065*Math.sin(a)]}
 for(let i=0;i<n;i++){
 let a=start+i,b=start+(i+1)%n,X=i/n,Y=(i+1)/n;
 for(let k=0;k<last;k++){
 let A=a+k*n,B=b+k*n,U=.18+.64*k/last,V=.18+.64*(k+1)/last;
 face([A,B,B+n,A+n],[[X,U],[Y,U],[Y,V],[X,V]])}
 face([cap,b,a],[[.5,.08],capuv(i+1,0),capuv(i,0)]);
 face([cap+1,a+last*n,b+last*n],[[.5,.92],capuv(i,1),capuv(i+1,1)])}
 pieces.push([name,v.length-start,(f.length-F)*2-2*n,col])
 }
 if(only){
 const hi=only==='high';
 part('sleeve_'+only,c.coat,(hi?[[0,6],[2,6],[2.25,6.38],[2.85,6.38],[3.1,6],[25,6]]:[[0,6],[25,6]]).map(([z,r])=>[z,r,r]),hi?64:16)
 }else{
 let dark='#577395',gold='#ffab48',belt='#925f4d',skin='#d08f6a',h=170-c.head;
 part('Jacket',c.coat,[[77,20,14],[88,16,12],[100,16,12],[117,19,14],[130,21,12],[138,13,11]]);
 part('Belt',belt,[[90,18,14],[96,18,14]]);
 part('Pouch',gold,[[83,6,4,14,-c.reach],[94,7,5,14,-c.reach],[97,6,4,14,-c.reach]],8);
 part('Collar',dark,[[132,13,11],[142,13,12],[144,10,10]]);
 part('Neck',skin,[[136,7,7],[h+6,7,7]]);
 part('Face',skin,[[h,5,7,0,-3],[h+4,9,10],[160,10,11],[165,8,10]]);
 part('Helmet',gold,[[159,12,14,0,-1],[161,12,14,0,-1],[162,11,12],[168,9,10],[170,5,6]]);
 part('Lamp', '#fff1c4',[[162,3,2,0,-12],[167,3,2,0,-12]],8);
 for(let s of [-1,1]){
 let id=s>0?'L':'R',l=s*10,b=s*26;
 part('Lens_'+id,dark,[[153,4,2,s*4.4,-10],[158,4,2,s*4.4,-10]],8);
 part('Leg_'+id,dark,[[9,7,8,l],[40,8,9,l],[46,8,9,l],[52,9,10,l],[82,10,12,l]]);
 part('Boot_'+id,belt,[[0,9,14,l,-4],[5,9,14,l,-4],[10,8,9,l],[17,8,9,l]]);
 let zs=[81,93,99,110,121,130,136];
 if(s>0)for(let i=1;i<=c.loop;i++){let d=11*i/(c.loop+1);zs.push(110-d,110+d)}
 part('Sleeve_'+id,c.coat,zs.sort((a,b)=>a-b).map(z=>[z,z===136?4:7,z===136?5:8,b]),c.detail,s>0);
 part('Glove_'+id,dark,[[69,5,6,b],[75,7,8,b],[84,7,8,b]],c.detail,s>0)
 }
 }
 return {v,f,pieces,tris:pieces.reduce((s,r)=>s+r[2],0)}
 }
 function obj(m,uv=false){
 let o=['# meters Z up, front -Y',...m.v.map(p=>'v '+p.map(x=>x.toFixed(7)).join(' '))],i=0,last='';
 for(let t of m.f){if(t.name!==last){last=t.name;o.push('o '+last)}
 if(uv)for(let p of t.uv)o.push('vt '+p.join(' '));
 o.push('f '+t.ids.map(x=>(x+1)+(uv?'/'+(++i):'')).join(' '))}
 return o.join('\n')
 }
 function draw(c,a=c.angle){
 let m=geo(c),b=a*Math.PI/180,X=Math.cos(b),Y=Math.sin(b),ps=m.v.map(([x,y,z])=>[100+(x*X+y*Y)*200,370-z*200,y*X-x*Y]),out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 392"><rect width="200" height="392" fill="#1b3145"/>';
 let layers=[];
 for(let t of m.f){let p=t.ids.map(i=>ps[i]),depth=p.reduce((s,u)=>s+u[2],0)/p.length;
 let [[x,y],[u,v],[w,z]]=p;if((u-x)*(z-y)-(v-y)*(w-x)>=-1e-7)continue;
 let col=c.ink?'#010306':t.col,shade=c.ink?0:Math.min(.43,.16+(u-x)/120+(v-y)/180);
 layers.push([depth,'<polygon points="'+p.map(r=>r.slice(0,2).map(x=>x.toFixed(2)).join(',')).join(' ')+'" fill="'+col+'" stroke="'+(c.wire?'#90eee7':col)+'" stroke-width="'+(c.wire?.46:.28)+'"/><polygon points="'+p.map(r=>r.slice(0,2).map(x=>x.toFixed(2)).join(',')).join(' ')+'" fill="black" opacity="'+Math.max(0,shade).toFixed(2)+'"/>'])}
 out+=layers.sort((a,b)=>b[0]-a[0]).map(x=>x[1]).join('');
 for(let [z,s]of [[170,'帽顶'],[170-c.head,'下巴'],[110,'肘'],[93,'腰'],[46,'膝'],[0,'地面']]){let y=370-2*z;out+='<path d="M4 '+y+'H196" stroke="#a7cede" stroke-opacity=".6" stroke-width=".6" stroke-dasharray="3 3"/><text fill="#f4faff" x="4" y="'+(y-3)+'" font-size="8">'+s+' '+z+'</text>'}
 return out+'</svg>'
 }
 return {geo,obj,draw,init}
}
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}

const fields=[['angle','水平转角 °',-180,180,1],['head','含帽头高 cm',22,29,1],['reach','腰包向前 cm',6,20,1],['elbow','左肘弯曲 °',0,130,5],['loop','肘两侧各加环',0,3,1],['band','弯曲过渡半宽 cm',3,20,1],['detail','主要截面边数',6,14,4],['res','三张图边长 px',512,1024,512]];
function fitting(tailor,csv,fields){
 const {geo,obj,draw,init}=tailor(),$=k=>document.getElementById(k),save=(n,b)=>{let a=document.createElement('a'),url=URL.createObjectURL(new Blob([b]));a.href=url;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)};
 let c={...init},ab={};
 function stats(c){let m=geo(c);return [(170/c.head).toFixed(2),m.tris,m.pieces.find(x=>x[0]==='Sleeve_L')[2],c.res**2*12/1048576]}
 function report(c){let [h,n,s,t]=stats(c);return h+' 头身 · 全身 '+n+' 三角形（左袖 '+s+'） · 三张图 '+t+' MiB'}
 function render(){
 $('model').innerHTML=draw(c);$('stat').textContent=report(c);
 for(let [k]of fields){$(k).value=c[k];$('v'+k).textContent=c[k]}
 for(let k of ['wire','ink'])$(k).checked=c[k];
 for(let k of ['note','coat'])$(k).value=c[k];
 for(let k of ['A','B']){let s=ab[k];$('get'+k).disabled=!s;$('fig'+k).innerHTML=s?draw(s):'';$('label'+k).textContent=s?report(s)+'　'+s.note:'尚未保存'}
 $('delta').textContent=ab.A&&ab.B?[...fields,['wire','线框'],['ink','剪影'],['coat','袖色']].filter(([k])=>ab.A[k]!==ab.B[k]).map(([k,n])=>n+' '+ab.A[k]+' → '+ab.B[k]).join(' · ')||'两次设置相同。再试着改变一项。':'先保留 A，再改一个数存 B。'
 }
 for(let [k]of fields)$(k).oninput=e=>{c[k]=+e.target.value;render()};
 for(let k of ['wire','ink'])$(k).onchange=e=>{c[k]=e.target.checked;render()};
 $('coat').oninput=e=>{c.coat=e.target.value;render()};$('note').oninput=e=>c.note=e.target.value;
 for(let k of ['A','B']){$('put'+k).onclick=()=>{ab[k]={...c};render()};$('get'+k).onclick=()=>{c={...ab[k]};render()}}
 $('reset').onclick=()=>{c={...init};render()};
 $('obj').onclick=()=>save('当前修理师.obj',obj(geo(c)));$('svg').onclick=()=>save('当前视图.svg',draw(c));
 $('json').onclick=()=>save('试衣台.json',JSON.stringify({version:234,c,ab}));
 $('csv').onclick=()=>{let ks=[...fields,['coat','外套色'],['wire','线框'],['ink','剪影'],['note','观察']];
 save('试衣对照.csv',csv([['版本',...ks.map(x=>x[1]),'头身','总三角形','左袖三角形','基础级 MiB'],...Object.entries({...ab,当前:c}).map(([k,v])=>[k,...ks.map(([j])=>v[j]),...stats(v)])]))};
 $('file').onchange=async e=>{
 try{let d=JSON.parse(await e.target.files[0].text());
 function check(x){if(!x||fields.some(([k,n,l,h,s])=>!Number.isInteger(x[k])||x[k]<l||x[k]>h||(x[k]-l)%s)||typeof x.coat!=='string'||!/^#[a-f0-9]{6}$/i.test(x.coat)||typeof x.note!=='string'||typeof x.ink!=='boolean'||typeof x.wire!=='boolean')throw Error();return x}
 if(d.version!==234||!d.ab)throw Error();let t={};for(let k of ['A','B'])if(d.ab[k])t[k]=check(d.ab[k]);c=check(d.c);ab=t;render();$('msg').textContent='已载入试衣台。'}
 catch{$('msg').textContent='请选试衣台保存的 JSON。当前稿已保留。'}e.target.value=''
 };render()
}
function html(g){
 let page='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>修理师 · '+names[g]+'</title><style>body{background:#10161f;color:#e0ecf4;font:16px/1.65 system-ui;max-width:960px;margin:auto;padding:15px;overflow-wrap:anywhere}h1,h2,b,a,output{color:#ffbc78}h1{font-size:26px}article,.panel,details{background:#1b2938;padding:14px;border-radius:14px;margin-block:10px}summary{cursor:pointer}label{display:block}output{float:right}input,textarea,button{max-width:100%;font:inherit;box-sizing:border-box;accent-color:#ff9855}input[type=range],textarea,svg{display:block;width:100%}button{padding:6px 10px;background:#ffac67;border:0;border-radius:7px;margin:4px;color:#211a13;cursor:pointer}button:disabled{opacity:.4}.two,.three{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.three{grid-template-columns:repeat(3,minmax(0,1fr))}.box{max-width:260px;margin:auto}#model{position:sticky;top:6px}svg{max-height:480px}#stat{font-weight:bold}#delta{color:#9ee8ee} @media(max-width:620px){.panel{padding:8px;font-size:14px}.three{grid-template-columns:1fr}.two{gap:7px}.three svg{max-height:380px}#model svg{max-height:46vh}button{font-size:15px}}</style><body>';
 page+='<h1>修理师试衣台 · '+names[g]+'</h1><p>'+how[g]+' <a href="#steps">本组四课 ↓</a></p><details><summary>正面、侧面与背面 · 尺寸为厘米</summary><div class="three">'+[0,90,180].map((a,i)=>'<div>'+['正面','左侧','背面'][i]+tailor().draw(tailor().init,a)+'</div>').join('')+'</div></details>';
 page+='<div class="two panel"><div><div id="model"></div></div><div>'+fields.map(([k,t,l,h,s])=>'<label>'+t+' <output id="v'+k+'"></output><input id="'+k+'" type="range" min="'+l+'" max="'+h+'" step="'+s+'"></label>').join('')+'<label><input type="checkbox" id="wire"> 线框</label><label><input type="checkbox" id="ink"> 剪影</label><label>外套 <input type="color" id="coat"></label><button id="reset">还原当前稿</button></div></div><p id="stat"></p>';
 page+='<p>全高 170 厘米。左臂随肘角作示意弯曲，过渡越宽，附近跟着转的点越多。贴图按未压缩 RGBA8 基础级估算。此处没有碰撞检测、正式绑定或烘焙。</p><label>这一步想验证什么？<textarea id="note"></textarea></label><div class="two">'+['A','B'].map(k=>'<div><button id="put'+k+'">存 '+k+'</button><button id="get'+k+'">恢复 '+k+'</button><div id="fig'+k+'" class="box"></div><p id="label'+k+'"></p></div>').join('')+'</div><p id="delta"></p><button id="json">保存工程</button><button id="csv">导出对照表</button><button id="obj">当前体块 OBJ</button><button id="svg">当前视图 SVG</button><label>载入工程 <input id="file" type="file" accept=".json"></label><p id="msg" role="status">离开前请保存工程。OBJ 仅导出当前姿态的几何形状。</p>';
 page+='<h2 id="steps">动手做</h2>'+data.slice(g*4,g*4+4).map(([title,,begin,op,ex,check,columns,sample],i)=>'<article><h3>'+pad(g*4+i+1)+'　'+title+'</h3><p>'+begin+'</p><p>'+op+'</p><p><b>参考做法　</b>'+ex+'</p><p><b>交之前　</b>'+check+'</p><details><summary>填写示例</summary>'+columns.replaceAll('、',' ｜ ')+'<br>'+sample.replaceAll('、',' ｜ ')+'</details></article>').join('');
 page+='<h2>需要联网的参考资料</h2>'+[refs[g],...sources].filter((r,i,a)=>a.findIndex(x=>x[1]===r[1])===i).map(([t,url,p])=>'<p><a href="'+url+'">'+t+'</a>　'+p+'</p>').join('');
 return page+'<script>('+fitting.toString()+')('+[tailor,csv,JSON.stringify(fields)].join(',')+')</script></body></html>'
}
async function pack(g){
 let {geo,obj,init,draw}=tailor(),mesh=geo(init);
 let o={'先读我.html':html(g),'修理师.obj':obj(mesh),'袖筒_low.obj':obj(geo(init,'low'),true),'袖筒_high.obj':obj(geo(init,'high')),
 '一米柱.obj':'o Scale_1m\nv 0 0 0\nv 0.1 0 0\nv 0 .1 0\nv 0 0 1\nv .1 0 1\nv 0 .1 1\nf 3 2 1\nf 4 5 6\nf 1 2 5 4\nf 2 3 6 5\nf 3 1 4 6',
 '正面.svg':draw(init),'左侧.svg':draw(init,90),'背面.svg':draw(init,180),'试弯.svg':draw({...init,angle:90,elbow:110,wire:true}),
 '预算表.csv':csv([['部件','计划三角形'],['头脸与帽',3000],['躯干衣物',2400],['两臂',2000],['腿脚',2200],['包与其他装备',1600],['返工余量',800]]),
 '材料表.csv':csv([['模型部件','几何点','三角形','示意色'],...mesh.pieces]),
 '关节表.csv':csv([['左侧','X米','Y米','Z米','作用'],['肩',.26,0,1.30,'上臂起点'],['肘',.26,0,1.10,'向前弯'],['腕',.26,0,.83,'手套随动'],['膝',.10,0,.46,'另行测试']]),
 '交接表.csv':csv([['阶段','文件','接收人','检查','退回条件'],['灰模','侧图与白模','动画','弯肘','手碰腰包'],...['高模','拓扑','绑定','烘焙','材质','进引擎','归档'].map(t=>[t,'','','',''])]),
 '读我.md':'解压后用浏览器打开先读我.html。每组都带同一套起始材料，上一组的试衣台工程可以载入。用 Blender 导入 OBJ 时选 Z 向上、−Y 前向，米制，按对象拆分。鞋底在地面，人物左边为 +X。修理师是分件体块，交叠处待制作，不含正式骨架、UV 和材质。袖筒是单独的烘焙样件，高低模同在原点，低模带 UV。导入后确认对象名为 sleeve_low 和 sleeve_high。记得保存自己的建模工程。课堂数值不代表招聘要求。'};
 for(let i=1;i<=4;i++)o[pad(g*4+i)+'-练习.csv']=sheet(g*4+i);return o
}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 m234'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
.m234-kit,.m234-steps,.m234{scroll-margin-top:160px;overflow-wrap:anywhere}
.m234-kit summary,.m234-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.m234-kit summary:after,.m234-steps summary:after{content:' ＋'}
.m234-kit details[open]>summary:after,.m234-steps details[open]>summary:after{content:' －'}
.m234 a,.m234-kit a,.m234-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.m234-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.m234-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.m234-kit details{margin:7px 0}.m234-kit p{margin:6px 0}.m234-kit button{white-space:normal}
.m234-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.m234-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.m234-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
#m166-compare article,#u167-compare article{min-width:0;overflow-wrap:anywhere}
#m166-compare p,#u167-compare p{font-size:14px;line-height:1.65}
#m166-compare img,#u167-compare img{width:100%;max-width:100%}
#m166-metrics span,#u167-stats span{min-width:0;overflow-wrap:anywhere}
@media(max-width:860px){.m166-lab :has(>#m166-compare)>*,.u167-lab :has(>#u167-compare)>*{grid-column:1/-1!important;min-width:0}
#m166-compare,#u167-compare{display:grid;width:100%;grid-template-columns:1fr!important}
#m166-note,#u167-note{width:100%}}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">库洛 · 角色模型实习 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>工棚修理师 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，转动试衣台，再填「'+pad(n)+'-练习.csv」。</p><details '+(n===1?'open':'')+'><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>试衣台工程可保存两次对照。修理师 OBJ 是分件体块。练烘焙时请用另外两只同位置的袖筒。</p></details>','study225 material225 m234-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-工棚修理师-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 抬手会碰到腰包吗？':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>先花半小时了解'+job+'的工作方向，半小时辨认正侧背。一小时量头身比例，一小时标肩、肘、腕。最后一小时试两个腰包位置，留下你需要原画确认的一件事。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 m234-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"原画定下哪些形状？哪些动作要问动画？"],[17,"岗位写了网格加线。你想把第一圈加在哪里？"],[21,"从建模到动画，肘部转错了该带什么文件去问谁？"],[5,"试把二维的肘心落到三维空间。"],[12,"离远了只看轮廓，还能认出修理师吗？"],[7,"抬手照明需要哪几段体块让路？"],[15,"拿工具时，包应跟着胸口走还是跟着腰走？"],[10,"眼睛被帽沿挡住时，玩家还能看出角色在看哪里吗？"],[4,"试动作前，动画同事至少需要哪几样东西？"],[5,"几个圆柱就能检验手和腰包会不会碰吗？"],[8,"先挑一个最容易露出问题的视角。"],[23,"把手肘看着怪改写为别人能重现的动作。"],[37,"给交接单添上单位、版本和哪边是正面。"],[38,"导入后先检查脚底和高度。"],[24,"把还没改过的手臂留作对照。"],[32,"手肘有一道亮缝，怎样区分贴图和绑定问题？"],[19,"只改圈数就一定能改善弯折吗？"],[12,"请同伴看看背影，猜猜修理师的身份。"],[41,"一个渲染顶点数，能解释整帧为什么慢吗？"],[44,"复现最初的机位，改过的肩膀还会突然变窄吗？"],[46,"找一秒能看出自己改过哪里的视频。"],[48,"先留一张失败姿势，等有了修改稿再一起排。"],[3,"把侦察员的面数上限分给不同部位。"],[24,"面试官追问为何不继续加面，拿哪组弯肘图来答？"],[2,"用同一个头高量正面与侧面。"],[6,"把胸腔和骨盆分别罩进一个体块。"],[33,"遮住灯光，靠色块能否分清布带和扣件？"],[11,"同样一条皱褶，抬手后形状会怎么变？"],[34,"让一只带扣同时露出漆和裸金属。"],[5,"旋转到侧面，看肘心是否在袖子里。"],[38,"带骨模型和三张贴图各负责什么？"],[47,"把自制内容和需要注明来源的素材分开。"]];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.m234=n;set('.v40-lesson-head h2',title);intro(el,n);
 if(goal){let jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(n===1&&legacy){let x=make('<details><summary>另存旧版方块参考</summary></details>');q('details',x).append(legacy);q('.m234-kit',el)?.append(x)}
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(n===1||n===32||n===48?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 if(!guide)return;
 set('h3','动手做 · '+title,guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=['浏览器打开三视图，按同一比例导入 PureRef 或在纸上标注。','Blender 用正交视图量距离。导入方向为 −Y 前向、Z 向上。','Blender 多级细分或 ZBrush 细分层级。保留低细分底稿。','在 Blender 做发束和腰包，进目标引擎查剔除与透明裁切。','Maya Quad Draw 或 Blender 面吸附。显示三角形和线框。','Maya 权重绘制或 Blender 权重绘制。用姿态模式检查折弯。','UV 编辑器里标缝、展开与打包。棋盘格用来观察方向和拉伸。','Substance 3D Painter 烘焙网格贴图。用名称后缀匹配高低模。','Painter 的填充图层、蒙版与单通道预览。','Blender 导出 FBX，虚幻引擎导入骨骼网格并检查材质实例。','目标引擎的网格预览、LOD 切换及纹理统计。','在引擎里录制，OBS 截取对照，Figma 或幻灯片排版。'][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 if(n<48){let f=q('.v202-finish',guide);if(f)f.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 for(let b of all(':scope>button',guide))if(b.textContent.includes('CSV')||b.classList.contains('w222-save'))b.remove();
 set(':scope>.career-source','练习表第一行是字段，第二行是示例。空行从自己的观察开始。',guide);
 let b=make('<button class="secondary">下载本课练习表</button><button class="secondary">另存步骤与资料</button>','actions225');
 b.firstChild.onclick=()=>v40Download(new Blob([sheet(n)],{type:'text/csv;charset=utf-8'}),pad(n)+'-练习.csv');
 b.lastChild.onclick=()=>v40Download(new Blob([csv([['课题','起点','操作','示例','复核'],[title,begin,op,model,check],refs[g].slice(0,2),['岗位实例',jd],...all('.w222-compare a',guide).map(a=>[a.textContent,a.href])])],{type:'text/csv;charset=utf-8'}),pad(n)+'-步骤与资料.csv');guide.append(b)
}
v40MountLecture=function(root,t,s,m,l,lab=''){
 const el=main(root,t,s,m,l,lab);if(!el||t.name!==role)return el;const n=m*4+l+1;
 if(s===2&&data[n-1])mount(el,n);
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《工棚修理师》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周先量一次模型的比例</h3><span class="tag">从3D角色开始</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>模型交给谁？</h4><p>看看角色建模怎样与原画和动画同事配合。</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>圈出一项网格修改任务</small></li><li>'+link(1,data[0][0])+'<br><small>修理师三视图与活动范围标注</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时看岗位，半小时辨认正侧背。一小时量头身比例，一小时标肩肘腕。最后一小时换个腰包位置，试试抬手。':'先核对三视图的身高，时间充足再标关节和配件。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>转到侧面</h4><p>肘部会擦过腰包吗？把最容易碰到的角度留给动画同事。</p><p>有独立修改记录后，再看'+link(48,'如何展示过程')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 工棚修理师 →';let p=q('p',sel.parentElement);if(p)p.textContent='修理师要抬手检查头灯。先量一量手臂，再看看腰包会不会挡住他。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#m234-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>头部题从哪里起笔</b><p>盛趣的风格化头部来自公开整理。先核对题面给出的角度、时间和提交格式，缺项标为自定。用一个侧面解释帽檐下的眼窝，再交一张闭眼线框。</p>'+link(10,'看面部体块')+'　'+link(18,'试眼睑布线'):'<b>把修理师的检查方法带到《负压船坞》</b><p>侦察员要重新设计。先用 35 分钟读轮廓和预算，把背包装备也计入 12000 三角形。另做肘膝 110° 的对照。面试遇到肩部穿插，先复现角度，再分别试权重和布线。12 小时制作和原创实战另排。</p>'+link(3,'分预算')+'　'+link(23,'查姿势')+'　'+link(24,'答修改理由'));
 x.id='m234-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.m234||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.m234='1';a.href=addr(1);a.textContent='试量角色比例 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='给修理师标出肘心和腰包。试着抬手，哪个角度最容易撞到？'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#m234-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>从岗位要求挑一项试试</b><p>'+job+' 提到网格加线与拓扑优化。先看一段袖子怎么布线，再看屈肘时哪些边挤在一起。岗位状态请以企业页面为准。</p>'+link(17,'布线规划')+'　'+link(19,'屈肘对照'));d.id='m234-jd';list.before(d)};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>3D角色 · 工棚修理师</summary><p>解压材料后打开先读我.html。展开三视图，以含帽头高量身高。试衣台转到 90°，把左肘弯到 110°，写下观察，存 A。只改附加环数存 B。保存工程后下一组能接着看。修理师.obj 是米制体块，另外两个袖筒用于练投射。</p><p>两个互动实验用另一套教学模型。拓扑实验看局部异常边占比，资产实验看 UV、材质与开销。实验的 JSON 留作对照记录，不能载入试衣台。模型导出保留网格，贴图另存。粗糙度在红通道，金属度在绿通道。</p>'+link(1,'看第一周 →')+'</details>'));
 if(name==='experiments'){
 let guide=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!guide)return;
 if(id==='character-topology')guide.innerHTML='<summary>入门任务 · 加环以后，左肘真的弯得更好吗？</summary><p>用均衡预设，打开弯折和拉伸视图，选左臂并隔离。把肘与膝调到 110°。左肘两侧各加 0 环，存 A。改为各 3 环存 B。看肘窝的短边、外弧的长边，再比较异常占比和新增三角形。拖动模型可以转到侧面。</p>';
 if(id==='character-asset')guide.innerHTML='<summary>入门任务 · 减面能省下多少贴图空间？</summary><p>选织物角色，切到棋盘格并选头部。512 存 A，1024 存 B。比较头部密度与贴图开销。然后只换 LOD，观察哪一个数字没变。试把头部岛向左拖到躯干上，再用重新规则排布恢复位置。</p>';
 }
};
v204LabManifest.m166Mount=['model-topology-core-v234.js?v=234','model-topology-ui-v234.js?v=234'];
v204LabManifest.u167Mount=['model-topology-core-v234.js?v=234','model-asset-core-v234.js?v=234','model-asset-ui-v234.js?v=234'];
return {pack,data,addr,tailor}
})();