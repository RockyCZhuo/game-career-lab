const binding238=(()=>{const role='绑定',data=[["从提灯的手往回找骨骼（Skeleton）","","雾港检灯员举起右手时，灯为什么跟着走？打开「先读我」，先看蓝色手臂。点一下「只转肘」，记住肩、肘和灯各自的位置。","把右腕到根的路径画成四个点。肘角再加 20°，圈出移动的点。点复位，改根 X，比较两次。","转肘时腕点走了一段弧。肘自己没挪窝，灯跟着腕点走。挪根时肩和肘也走了。","交两张标过圆心的图。沿灯座向上能找到腕、肘、肩、根，注明这是简化骨架。","操作、圆心、移动、不移动","只转肘、右肘、腕和灯、肩和肘"],["把关节放在转动中心（Pivot）","","袖口绣线缝在腕上，不能拿它当肘轴。先在伸直和弯曲两帧中找出前臂绕着哪一点转。","把肩到肘、肘到腕两段的起止点标在图上。对照骨架表，画一版把灯直接挂到根的错例，再弯肘。","肘到腕始终长 76 格。错例里灯留在原处，手先离开了灯柄。","从根逐层读图，每个节点只认一个父级。改肘角后上臂长度仍是 92 格。","关节、父级、子级、局部长度","elbow_R、shoulder_R、wrist_R、92"],["用两根箭头分清局部轴与世界轴（Local Axes）","","肘角没动，前臂为什么跟着上臂转了？先看画布左上角的坐标说明。","正向模式把肩设为 0°，肘设为 30°。肩转到 20°。两张图都沿前臂画箭头，标相对上臂和相对画布的角度。","画面向右为零，向下为正。第二张的前臂朝向是 50°，其局部角仍为 30°。","能用肩角加肘角复算朝向。进三维软件后另画关节轴，别照搬画布的正负号。","肩角、肘角、世界角、约定","20、30、50、顺时针为正"],["给左右关节定一套名字（Joint Naming）","","动画师搜 wrist，搜到了两个同名关节。先约定 R 跟着角色，拍反面时保留原名。","打开骨架表，给肩肘腕分左、右两列，根单列。把右腕临时改名为左腕，在纸上按目标名排序查重复。","示意图用背面视角，蓝臂是角色右臂。右腕叫 wrist_R，灯座叫 lamp_socket_R。","旧名和新名能一一对应。交换观察角度后，名字仍指向同一只手。","旧名、新名、父级、冲突","右手腕、wrist_R、elbow_R、无"],["让提灯沿弧线摆动（FK）","","人走路时，手里的灯自然摆动。先让前臂和上臂保持夹角，观察灯沿什么轨迹走。","用正向运动学 FK。肘定在 40°，肩从 10° 调到 30° 再到 50°，在三张图上标出腕点。","三帧的腕都绕肩转。若改成只转肘，弧线圆心移到肘，半径缩成前臂长。","叠三帧能指出圆心。备注控制顺序和回到第一帧的两个角度。","帧、肩、肘、圆心","中间、30、40、肩"],["手够不到灯钩，先算距离（IK）","","灯钩固定在画布 (610,160)。逆向运动学 IK 把腕朝目标送，骨段长度有限，目标未必够得到。","复位，根 X 为 350 存 A，改为 400 存 B。读肩点到钩的距离，与两段之和 168 比较，再看右腕误差。","第一张肩在 (408,208)，直线距离约 207.625，缺约 39.63 格。往右走 50 格后就能挂上。","交 A、B 和算式。分清右腕的距离和整个人所有 IK 误差之和。","根X、目标、距离、腕误差","350、610/160、207.625、39.63"],["交接提灯动作时手腕别跳（IK/FK Matching）","","手靠近灯钩时从自由摆动切到定点。切换前后腕点移动了多少？肘有没有翻到另一侧？","在能碰到钩的姿态切 FK，再切 IK。记下腕点和肘向。用根 X 350 的远目标重试这组操作。","第二次腕没跳，但新目标贴到了腕上。原来的灯钩依然够不着。只看误差归零会误判。","同帧对照腕、肘、旧目标和新目标。另保留一张切换前的失败图。","原目标、新目标、腕漂移、肘向","610/160、610/160、约0、相同"],["先找到手臂的活动边界（Range of Motion）","","手能摸到肩膀吗？在这个模型里，臂长允许折回到离肩 16 格，另有 145° 的屈肘限制。","复位后将目标改成 (488,208)，再挪到 (520,208)。对照肘角、距离和误差。","第一次距离 30 格，在几何长度范围内，肘却已到上限。挪远一些，反而可以触到。","列出过远、限角、可达三种结果。每行只改变目标或根的位置。","目标、距离、限制、处理","488/208、30、屈肘、移远目标"],["让动画师一眼认出手控（Controller）","","负责动画的同学只想把右手放到灯钩上。他会先点关节，还是点空中的方框？","截一张伸手图，分别给根、腕目标、肘向画三种轮廓。遮掉颜色，写下可移动、可旋转和只读的标志。","灯钩是目的地，手腕是求解结果。把两者都画成实心圆，一旦够不到就容易认错。","给同学看灰度稿，请他指出该拖哪里。独练时把同伴判断留空。","控件、轮廓、可改、只读","腕目标、空心圈、位置、腕误差"],["把手留在灯钩上，还是跟着身体走（Space Switching）","","检灯员移开一步。手还挂在墙上时和灯已提在手里时，腕目标应该跟谁走？","复位，世界空间把根 X 从 400 改到 350。再复位，先切随根，再挪到 350。比较目标与实际腕点。","世界目标仍在 610，随根目标到了 560。切空间那一刻没有位移，之后挪根才显出差别。","写出两种用途及偏移量。画一条从根指向目标的驱动箭头。","空间、根位移、目标X、用途","随根、左移50、560、提走"],["把常用姿态做成可复位的属性（Attributes）","","动画师把提灯姿势调乱了。给他一张只靠数字就能回到起点的说明。","选三个最常用的控制项，逐一记单位、初值和边界。输入越界值，移开焦点读实际保留值。","关节角用度，目标位置用画布格。填写 999 后，先看界面实际采用了多少。","复位后再输入表里的值，目标和腕点能回到原位。注明模式改变会改写哪些数。","属性、初值、单位、复位","目标X、610、格、世界空间"],["从腕到灯再到腕，哪里绕成环（Dependency Cycle）","","手驱动灯，灯柄又驱动手。两条约束都很合理，软件却找不到先算谁。","从驱动表画出目标→腕→灯。添上灯→目标这条边，尝试从没有输入的节点开始排序。删去一条边再排。","提灯时腕驱动灯。挂灯后由墙上固定点给出目标。两套关系切换时只保留一个来源。","附失败图和修订后的计算顺序。分别写清挂灯和提灯时谁先动。","状态、先算、后算、断开的边","提灯、腕、灯、灯到目标"],["读懂一个顶点的三份权重（Skin Weights）","","把袖管想成一圈圈线。选中间第 10 环第 0 点，编号从零起算，这个点就是 #160。","比较硬切和柔和两种分配。弯到 90°，读近端、远端、辅助三列。算一次总和，再单独改一列检验。","柔和分配中两根主骨各占一半。若把远端写成 0.8，另外两列不动，总和就会变成 1.3。","交一行原值、一行故意填错的值和修正方法。区别原始权重与归一后的显示。","点号、近端、远端、辅助、和","160、0.5、0.5、0、1"],["抬手时肩线为什么塌下去（Shoulder Weights）","","从背后画一条领口线，标清锁骨和袖山。先想好哪些点应跟胸口，哪些随手臂抬高。","用 FK 将上臂从下垂抬到平举再到斜上。叠画三条肩线。在肩线稿上圈出领口固定点和过渡区。","若领口也随上臂提起，先查领口点有没有受上臂影响。袖管示意只能帮你认权重，肩部还要回到角色网格里测。","交姿态草图和待查顶点。实模验证前，给原因加上「推测」。","姿态、部位、观察、待查","平举、领口、预期稳定、上臂影响"],["找出肘内侧压得最短的边（Joint Deformation）","","弯肘后有些边挤短，有些被拉长。把变形后长度除以原长，等于 1 代表长度没变。","肘部硬切，扭转 26°，弯 100°。圈出最短边。改辅助分配，保持姿态，复查两端点。","最长边比从 3.47 降到 1.48，异常边却从 13 条增到 35 条。极端拉伸减轻了，受影响的范围变大。","记录最短、最长和异常数。用相同方法换膝盖重试，别直接套用肘的数字。","部位、弯曲、扭转、异常边","肘硬切、100、26、13"],["把袖口和手腕的接缝对齐（Skinning Seams）","","袖口和手腕在静止时重合，转腕后却露出一线皮肤。先排查同位置两点是否跟着相同的骨骼。","查接缝表，给两点相同的原位。按远端移动 10 格、近端静止，分别乘远端权重。再统一权重重算。","腕点占 0.8，袖口占 0.5。简化平移下两点相差 3 格。真实衣袖还要保留厚度。","写出计算和修正后的间距。实际穿插另看三维模型的抬手、转腕和回落。","点、远端占比、移动、差距","袖口、0.5、5、3"],["给变形测试定四个停顿点（Pose Sheet）","","提灯动作会经过挺直、半弯和大幅屈肘。录一遍动作很容易错过最坏的一帧。","选肘，扭转定为 26°。保持同一套权重，在回归表依次读 0、45、90、120°。给每档写一句检查重点。","0° 仍有扭转。要看真正的中立样本，还得把扭转也归零。","四帧都标部位、权重和扭转。把挑战姿态与正常动作范围分开写。","弯曲、扭转、分配、关注点","120、26、辅助、内侧折叠"],["分开查弯曲和扭转（Twist）","","肘弯起来像挤皱的布，手腕转起来却像拧毛巾。怎样判断是哪一个动作引起的？","选腕，柔和分配，先把两角归零。仅将扭转加到 80°，存一版。再保持扭转改弯曲到 60°。","即便异常数仍为零，边也可能缩短。读最短比例的小数，观察同一圈点。","交三组读数。指出哪两组能隔离扭转，哪两组能隔离弯曲。","样本、弯曲、扭转、比较对象","转腕、0、80、中立"],["试给袖管加一根辅助骨（Helper Joint）","","直接给第三根骨分权重之前，先问它跟谁转。这里的辅助骨取一半弯曲角和一半扭转角。","选肘部，设 100° 和 26°。用柔和与辅助两套分配看 #160。把辅助份额和另外两项加起来。","辅助骨转 50°、扭 13°，中环分到它 0.55。两根主骨各留 0.225。","记录驱动关系、权重和视觉代价。回到引擎检查额外骨骼能不能保留。","顶点、近端、远端、辅助","160、0.225、0.225、0.55"],["让新旧权重跑同一套姿态（Regression）","","同学说加了辅助骨后效果更好。把测试摆到两套权重最容易出问题的位置，再判断。","肘部扭转固定 26°，硬切和辅助各跑一遍四档回归。在 45° 和 120° 逐列比异常边数和最坏比例。","45° 从 8 条降到 0 条，120° 从 14 条升到 56 条。挂灯会不会经过 120°，得先问动画师。","保留一个支持改动的样本和一个反例，写出保留或退回这版的条件。","姿态、旧异常、新异常、结论","120、14、56、需重查"],["把刺眼拆成眼皮和眉毛的动作（Facial Brief）","","灯突然亮了。检灯员会先闭眼，还是先缩手？从动作发生的那一刻往前后各看几帧。","画中性、眯眼和恢复三格脸，标眉头、上眼皮和下巴。只改一个部位，请读者描述差别。","眼皮闭到一半、眉头压下去，容易读成怀疑。补上闪光时刻，才更像被晃到了。","写清表情持续的帧段，分开记录可见动作和读者猜到的情绪。","帧、部位、动作、触发","12、上眼皮、闭合、灯亮"],["从中性脸试到闭眼（Blend Shape）","","先拿一条眼皮线做相对形变。中性位置记作 0，闭眼记作 1，观察中间状态有没有穿过下眼皮。","拖动闭眼量到 0、0.5、1。按表算上眼皮高度。再画一版以眼球为圆心转动的眼皮骨，标明路径差别。","上眼皮要下降 8 格，半闭时下降 4 格。直线插值便于试表情，绕眼球转还得看侧面。","交三格稿和一种骨骼做法。遇到限定关节驱动的考题，另做眼皮骨，别交形变目标。","闭眼量、起点、终点、当前Y","0.5、0、8、4"],["给灯柄留一个挂点（Socket）","","腕点落在手心，提灯的把手比手心低一截。给把手单独留一个随前臂转动的挂点。","选正向，肩和肘都归零。把灯座偏移从 0 调到 12，再把肘弯到 90°。量腕到灯座的距离。","起初挂点在腕的右边，屈肘后到了下方。两帧相距腕都为 12 格，因为偏移沿前臂局部轴。","画出腕、挂点和灯体。区别挂点随手转与灯体保持竖直这两种规则。","父级、局部偏移、肘角、挂点方向","wrist_R、12、90、下"],["对齐挂灯、闪光和眨眼（Timing）","","如果灯还没挂好，人就闭眼了，观众会以为他在犹豫。先定一帧接触，再排其他动作。","用每秒 24 帧的节拍表。腕到钩、灯亮、眼皮合上各存一张图。把闭眼提前两帧，比较两次读法。","第 10 帧碰钩，第 12 帧亮，第 14 帧闭眼。亮到闭眼隔了 2/24 秒。","交标帧分镜和一版改动。注明图是姿态预演，成片需在动画时间轴上检查。","事件、帧、参照、相差帧","闭眼、14、亮灯、2"],["读出骨架里的名字和父级（Skeleton Query）","","临交付才发现灯座少了一级。先请脚本列出关节和父级，暂时别让它改场景。","打开节点检查页，运行正常样本。对照脚本逐行找 wrist_R，再选缺父级样本。记录在哪一步停下。","节点表能找到灯座，但查不到它指向的 hand_R。名字存在和连接正确是两项检查。","交两次只读输出。手工追到根的结果应和脚本一致。","节点、父级、存在、动作","lamp_socket_R、hand_R、否、停止"],["批量改名前先查重名（Dry Run）","","准备把关节改成 bn_ 开头。旧场景里有个同事已经改过的节点，怎么办？","切到重名样本，比较原名和拟改名两列。先给已带前缀的节点保留原名，再检查两个来源有没有指向同一名字。","wrist_R 和 bn_wrist_R 都会得到 bn_wrist_R。先退回修源表，别把目标名静默加个数字。","冲突时一个也不写。重新运行已命名表时前缀不重复。","原名、拟改名、状态、写入数","wrist_R、bn_wrist_R、冲突、0"],["从关节清单生成控制器计划（Controller Builder）","","已经有右腕控制器，第二次点生成会不会多一个？先写明脚本能改哪些对象。","运行正常节点表，筛出关节，排除根和挂点。按 cc_ 生成控制器名。拿结果再跑一遍，读新增与跳过两列。","第一遍计划创建 cc_wrist_R，第二遍查到同名项，先跳过。真实场景还得核对它的类型和朝向。","交前后两份计划与一张匹配位置草图。生成清单和创建软件节点分开验收。","关节、控件、第一次、第二次","wrist_R、cc_wrist_R、计划创建、跳过"],["让脚本失败时保住原场景（Rollback）","","改了一半才遇到缺失的父级，剩下的节点怎么办？先用副本演练整批取消。","切换循环和缺父级样本，记第一条错误。读检查脚本里写入前的分支。换回正常样本，核对原表未改。","循环样本让腕回到灯座，沿父级走会再次遇到腕。记录这段路径比只写「失败」更有用。","附正常和错误两份日志。说明只读预检能挡什么，真正写入还要怎样撤销。","输入、失败点、写入、恢复","缺父级、hand_R、0、换回原表"],["列出真正要导出的骨骼（FBX Export）","","动画师用来抓手的曲线，运行时要不要带进游戏？先把节点表分成驱动、变形、挂点三栏。","用交接表选网格、变形骨和约定要保留的挂点。核对单位、根、采样段。把控制器结果烘焙到测试副本。","cc_wrist_R 留在源场景，wrist_R 带动网格。若导出器剔除末端空节点，灯座要在引擎另建。","先交导出名单和预期结果。有软件时用副本回读 FBX，附实际结果。","节点、用途、导出、回读","cc_wrist_R、动画手柄、否、待查"],["导入后从根追到右腕（Skeleton Import）","","角色能显示，灯却跑到脚边。先看导入层级，再决定要不要回去改蒙皮。","对照交接表的源端和接收端。逐行查根数量、腕的父级和灯座是否保留。另开空项目复核自己的文件。","样例中腕仍在肘下，缺的是末端挂点。补挂点以后还得检查局部偏移。","给每个差异写处理岗位。模拟表与真实引擎导入结果分开存。","节点、源端、接收端、处理","灯座、存在、缺失、引擎重建"],["长臂动作换给短臂角色（Retargeting）","","同一动作换到个子矮的同事身上，腕点还能摸到钩吗？先让两人站在同一肩位。","读两套臂长。用根 X 400 的肩到钩距离与两副臂长比较。画上臂至腕的链映射，再移动短臂角色靠近钩。","长臂总长 168，短臂 144。目标离肩约 159.4，原地重放会缺一截。","交映射和接触前后两帧。进引擎另查参考姿态、肩高和脚底滑动。","角色、臂长、目标距离、接触","短臂、144、159.4、够不到"],["把人物和门框放到同一把尺上（Scale）","","场景里的人看起来小了一百倍。先量标准尺和身高，再判断是源端、导入设置还是预览镜头。","取表里的 1.8 米与 180 厘米，先统一单位。另算误导成 1.8 厘米时的比例，列出一次只改一个设置的复测顺序。","1.8 米和 180 厘米一样高。若接收端读作 1.8 厘米，就去查单位换算。画布一格没有固定厘米数。","交两种读数、比例和换算过程。别在源端和导入端各放大一次。","源端米、目标厘米、实读厘米、实读比","1.8、180、1.8、0.01"],["给每个手柄配一条测试（Control Coverage）","","逐个试一遍很容易漏掉复位。拿属性表，把根、腕目标、肩肘、眼皮和灯座分给不同测试行。","每项按默认、边界、返回默认走一遍。只在有效模式下记通过，另加从 IK 切 FK 的组合测试。","在 IK 下拖肩角没有作用，不应记成通过。先切正向，再对照角度变化。","明确已测项与计划项。没运行的行留待测，写出一条失败的复现方法。","控件、条件、边界、返回","闭眼量、面部、1、0"],["从问题帧逆推穿插原因（Intersection）","","衣袖折进护腕，先别急着刷权重。记住第一帧交叠和前一帧，确认是哪个部件先越界。","把接缝表中两点的位移画成箭头。再看肘部最短边。列出需要侧面和剖面才能确认的问题。","边长压到原长四成，说明挤得厉害。要说穿模，还得看到两层网格相交。","交一张疑点图和一条可重现路径。给猜测标上待验证，别把异常边数写成穿模数。","部位、证据、假设、下一步","袖口、位移差3格、可能露缝、查侧视"],["只改一圈权重，再放原动作（Weight Correction）","","找到受压的那圈点，先把动作、视角和两端的权重锁住。你能只靠一圈改动看出差别吗？","柔和分配下，选第 10 环。先存 A，再把本环辅助份额改为 0.3，存 B。比较 #160 和第 9 环，跑四档回归。","中心点的两根主骨各分 0.35。邻环不该变。若出现新折痕，退回 A 再试更小的份额。","写出哪 16 个点改了，交同视角前后图。原姿态外再查一档，不能只挑好看的帧。","范围、辅助、近端、远端","160到175、0.3、0.35、0.35"],["写清手柄什么时候会失效（Known Limits）","","把手拖到肩前，肘已经弯到底，手却还在外面。写给动画师的说明应让他知道下一步怎么做。","用第 8 课的近目标复现限角。保存失败帧，标注肩点和目标。再给一个不改骨长的可用目标。","根 X 400 时，先把目标从 (488,208) 移到 (520,208) 试试。若必须摸到原处，请绑定师复核角度范围。","写清模式、触发位置、替代动作和需要返修的条件。","约束、表现、临时办法、交给谁","屈肘上限、够不到近点、目标外移、绑定"],["干净源文件和测试姿态分开交（Handoff）","","接手的人要一份打开就能摆动作的干净文件，你还要保留失败现场。分开保存这两份东西。","复位后存默认工程。另做伸手失败的工程和截图。空白页分别读回，查名称、根位置和腕误差。","交接目录放默认状态，测试目录留根 X 350 的失败帧。有关键帧的演示另存，别混入要求无关键帧的提交。","附两次读回记录、依赖和版本。练习 JSON 只保存预演，三维源文件单独核验。","目录、状态、用途、依赖","测试、根350、复现、先读我"],["把第一次提灯写成三步说明（User Guide）","","同学从空白页开始，手里只有你的说明。他能让灯稳稳落到钩边吗？","写清打开哪个文件、选哪只手、目标填多少。给出成功信号，再说明偏离时怎么复位。让同学照做一次。","先复位。看右腕目标 (610,160)，把根 X 调为 400。右腕误差小于半格，就能停下检查挂点。","交操作卡和一次试读记录。自己复走请注明自查，留一栏给同伴。","步骤、动作、成功信号、恢复","定位、根400、误差小于半格、复位"],["让观众看清控制器和结果（Demo Reel）","","给动画师看手柄，给模型师看袖口。两件事挤在同一个远景里，细节都看不清。","先拍根移动前后，再拍同帧切换，最后放大一圈袖管。每个镜头记操作、结果和停顿处，另存静帧。","第一镜头先停在够不着的姿势，再向右移根。第二镜头让腕点和目标同时可见。","交三镜头分镜和原图。录制后静音看一次，确认观众能分清输入与结果。","镜头、输入、结果、停顿","近景、改根、腕贴合、命中帧"],["解释你保留了哪一版绑定（Technical Breakdown）","","回到第一次挂灯的失败图。哪一项由你修正？哪一项还需要动画师或模型师接着查？","并排放根 350 与 400 的两张图。补一张辅助骨改善一档却损伤另一档的记录。挑一条岗位职责，指出图上能证明的部分。","我没拉长手臂。把角色往右移 50 格，原来的灯钩就够得着了。至于袖子，得等模型回来再验。","交一页说明，标清自做部分、工具提供的部分和未验项。换四足题时重新画受力与接触点。","问题、单项改动、证据、遗留","够不到、根右移50、误差约39.63降至0、袖口待查"]],jd='https://kurogame.jobs.feishu.cn/index/position/7604786267461355812/detail',jj='https://zhaopin.37.com/index.php?a=viewPublishDetail&c=index&id=1704&m=mobile',names=['沿手找骨架','提灯与挂钩','控制和约束','袖口的权重','极限姿态','表情与灯座','批处理预检','换骨架与导入','返修与复验','交接和演示'],refs=[["80 Level · 机械蝎的关节与约束","https://80.lv/articles/setting-up-mechanical-scorpion-rig-in-maya","看作者怎样从分段的活动处决定关节位置。给提灯的手画一个弯曲中心。"],["80 Level · Big Daddy 的混合绑定","https://80.lv/articles/rigging-workflows-behind-a-3d-take-on-bioshock-eclipse-s-big-daddy","四肢混合 IK 和 FK，装饰物单用 FK。提灯时哪一帧需要钉住手？"],["Epic · Control Rig 的正向与反向求解","https://dev.epicgames.com/documentation/unreal-engine/control-rig-forwards-solve-and-backwards-solve-in-unreal-engine?lang=en-US","动画师拖手柄和从已有骨骼姿态反推手柄，分别要按什么顺序算？"],["Autodesk · Maya 绑定蒙皮选项","https://help.autodesk.com/cloudhelp/2025/ENU/Maya-CharacterAnimation/files/GUID-CF2C698A-44BB-4CA0-BCB9-DB36500DA812.htm","查初次绑定时的影响数和归一设置，记录软件中的选项。数值示意采用线性混合。"],["80 Level · Yeyo Studio 的角色和装备测试","https://80.lv/articles/behind-the-rigging-animation-of-fantasy-action-rpg-characters-like-orcs-and-dragons","团队怎样用已有动作检查不同的衣甲？为袖口选一段最可能出问题的动作。"],["Emerald City Games · 公开绑定测试 PDF","https://static1.squarespace.com/static/61aa504aa8449a5f71338378/t/62606b688ec6d14c4af3c9ea/1650486122384/Art%2BTest_Rigging.pdf#page=4","翻到第 4 页，标出允许的驱动方法与提交规范。闭眼草图怎样改成眼皮骨？"],["80 Level · 程序化机械绑定","https://80.lv/articles/setting-up-mechanical-scorpion-rig-in-maya","哪些动作能交给局部控制器重复执行？把需要人工判断的异常留在报告里。"],["Epic · IK 骨架重定向","https://dev.epicgames.com/documentation/unreal-engine/ik-rig-animation-retargeting-in-unreal-engine?lang=en-US","骨长不同时，怎样保证两副骨架在动作的接触帧对齐？"],["80 Level · Yeyo Studio 的测试动作库","https://80.lv/articles/behind-the-rigging-animation-of-fantasy-action-rpg-characters-like-orcs-and-dragons","对比抬手与放下两个方向。哪一个姿态应该收进每次交付都要重跑的动作库？"],["Epic · FBX 骨骼网格管线","https://dev.epicgames.com/documentation/en-us/unreal-engine/fbx-skeletal-mesh-pipeline-in-unreal-engine","接手人拿到网格、骨架和动画时，怎样验证三者能配在一起？"]],sources=[refs[0],refs[4],refs[9]],how=['蓝色是右臂。点「只转肘」，看腕点绕哪儿走。','让手贴住灯钩，再让手臂自由摆动。','挪动根节点，对比目标留在墙上与随身移动。','在袖管图中找第 10 环，先认 #160。','锁定扭转角，用同一组动作复查肘、膝和腕。','眼皮先试半闭。再给提灯加偏移，检查它跟谁走。','节点表先查缺父级、重名和循环，再列出可生成的控制器。','用交接表比对源端、接收端和第二套臂长。','读受压边的端点编号。只改一圈，记录旁边一圈有没有变。','留一份默认姿态，再留一份失败现场。分别导入检查。'],brief='先找动作发生的位置，再看作者用什么方法控制它。保留自己的假设，做完测试再下结论。';
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}

function keeper(){/* V171 — original planar two-bone rig with analytic IK, FK and constraints. */
const R171={limbs:{armL:{name:'左臂',offset:[-58,-64],l1:92,l2:76,a1:155,a2:-36,bend:-1,color:'#f0b067'},armR:{name:'右臂',offset:[58,-64],l1:92,l2:76,a1:25,a2:36,bend:1,color:'#67c2e9'},legL:{name:'左腿',offset:[-28,38],l1:112,l2:105,a1:103,a2:-18,bend:-1,color:'#a4cb8a'},legR:{name:'右腿',offset:[28,38],l1:112,l2:105,a1:77,a2:18,bend:1,color:'#c0ade9'}}};
const r171Clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),r171Copy=x=>JSON.parse(JSON.stringify(x)),r171Rad=a=>a*Math.PI/180,r171Deg=a=>a*180/Math.PI,r171Norm=a=>((a+540)%360)-180,r171Add=(a,b)=>({x:a.x+b.x,y:a.y+b.y}),r171Sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y}),r171Rot=(a,d)=>{let t=r171Rad(d);return {x:a.x*Math.cos(t)-a.y*Math.sin(t),y:a.x*Math.sin(t)+a.y*Math.cos(t)}},r171Vec=(d,l)=>({x:Math.cos(r171Rad(d))*l,y:Math.sin(r171Rad(d))*l}),r171Dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function r171Base(c,k){let a=R171.limbs[k].offset;return r171Add(c.root,r171Rot({x:a[0],y:a[1]},c.root.rot))}
function r171Target(c,l){return l.space==='root'?r171Add(c.root,r171Rot(l.target,c.root.rot)):l.target}
function r171SetTarget(c,k,p){let l=c.limbs[k];l.target=l.space==='root'?r171Rot(r171Sub(p,c.root),-c.root.rot):{x:p.x,y:p.y}}
function r171SetSpace(c,k,space){let l=c.limbs[k],p=r171Target(c,l);l.space=space;r171SetTarget(c,k,p)}
function r171Solve(c,k){let l=c.limbs[k],base=r171Base(c,k),target=r171Target(c,l),x=r171Sub(target,base),d=Math.hypot(x.x,x.y),min=Math.abs(l.l1-l.l2)+.001,max=l.l1+l.l2-.001,D=r171Clamp(d,min,max),a1=l.fk1,a2=l.fk2,desired=null;
 if(l.mode==='ik'){let theta=Math.acos(r171Clamp((D*D-l.l1*l.l1-l.l2*l.l2)/(2*l.l1*l.l2),-1,1))*l.bend,dir=d>.00001?Math.atan2(x.y,x.x):r171Rad(c.root.rot+l.fk1);a1=r171Norm(r171Deg(dir-Math.atan2(l.l2*Math.sin(theta),l.l1+l.l2*Math.cos(theta)))-c.root.rot);a2=r171Deg(theta);desired=[a1,a2]}
 let clipped=false;if(l.limit){let b1=r171Clamp(a1,l.min1,l.max1),b2=r171Clamp(a2,l.min2,l.max2);clipped=Math.abs(b1-a1)>.0001||Math.abs(b2-a2)>.0001;a1=b1;a2=b2}
 let mid=r171Add(base,r171Vec(c.root.rot+a1,l.l1)),end=r171Add(mid,r171Vec(c.root.rot+a1+a2,l.l2));return {base,mid,end,target,a1,a2,desired,clipped,reachable:d>=min-.01&&d<=max+.01,error:r171Dist(end,target),turn:a2,length1:r171Dist(base,mid),length2:r171Dist(mid,end)}}
function r171Pose(c){return Object.fromEntries(Object.keys(R171.limbs).map(k=>[k,r171Solve(c,k)]))}
function r171SetMode(c,k,mode){let l=c.limbs[k],p=r171Solve(c,k);if(mode===l.mode)return;if(mode==='fk'){l.fk1=p.a1;l.fk2=p.a2}else {r171SetTarget(c,k,p.end);l.bend=p.a2<0?-1:1}l.mode=mode}
function r171Preset(k='rest'){let c={root:{x:400,y:272,rot:0},limbs:{},selected:'armR',grid:true,bones:true,skin:true,controllers:true,reach:true,showPaths:true,play:false,speed:1,time:0,scene:k};for(let [key,a] of Object.entries(R171.limbs)){let base=r171Base(c,key),end=r171Add(r171Add(base,r171Vec(a.a1,a.l1)),r171Vec(a.a1+a.a2,a.l2));c.limbs[key]={mode:key.startsWith('leg')?'ik':'fk',l1:a.l1,l2:a.l2,fk1:a.a1,fk2:a.a2,bend:a.bend,space:'world',target:end,limit:true,min1:-180,max1:180,min2:-145,max2:145}}
 if(k==='reach'){c.limbs.armR.mode='ik';r171SetTarget(c,'armR',{x:610,y:160});c.limbs.armL.mode='ik';r171SetTarget(c,'armL',{x:260,y:265})}
 if(k==='step'){c.root.y=240;r171SetTarget(c,'legL',{x:315,y:496});r171SetTarget(c,'legR',{x:495,y:415});c.limbs.armL.mode='ik';c.limbs.armR.mode='ik';r171SetTarget(c,'armL',{x:245,y:245});r171SetTarget(c,'armR',{x:545,y:184})}
 return c}
function r171Metrics(c,p){let ik=Object.keys(p).filter(k=>c.limbs[k].mode==='ik'),unreach=ik.filter(k=>!p[k].reachable),limited=Object.keys(p).filter(k=>p[k].clipped);return {ik:ik.length,reach:ik.filter(k=>p[k].error<.5).length,unreach,limited,error:ik.reduce((s,k)=>s+p[k].error,0),joints:15}}
function r171Animate(c,t){let k=c.selected,l=c.limbs[k],base=r171Base(c,k),ang=Math.sin(t*1.9)*44+(k.startsWith('arm')?(k==='armL'?155:25):90),rad=(l.l1+l.l2)*(.75+.12*Math.sin(t*2.4));if(l.mode==='ik')r171SetTarget(c,k,r171Add(base,r171Vec(ang+c.root.rot,rad)));else{l.fk1=r171Norm(ang);l.fk2=l.bend*(48+42*Math.sin(t*2.4))}}
function r171Canvas(ctx,c,p){let W=ctx.canvas.width,H=ctx.canvas.height;ctx.fillStyle='#15252d';ctx.fillRect(0,0,W,H);if(c.grid){ctx.strokeStyle='#344956';ctx.lineWidth=1;for(let x=0;x<=W;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=0;y<=H;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}}ctx.strokeStyle='#6f8387';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(20,520);ctx.lineTo(W-20,520);ctx.stroke();ctx.fillStyle='#839ca0';ctx.font='13px system-ui';ctx.fillText('训练平台 / Y = 520',20,545);
 let q=c.root,point=(v,col,r=6)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(v.x,v.y,r,0,7);ctx.fill()},line=(a,b,col,w=2)=>{ctx.lineWidth=w;ctx.strokeStyle=col;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()},poly=(points,color)=>{ctx.fillStyle=color;ctx.beginPath();for(let [i,a] of points.entries())i?ctx.lineTo(a.x,a.y):ctx.moveTo(a.x,a.y);ctx.closePath();ctx.fill()};
 if(c.scene==='reach'){ctx.fillStyle='#647986';ctx.fillRect(592,145,38,31);ctx.strokeStyle='#ffa96b';ctx.strokeRect(592,145,38,31);ctx.fillStyle='#e1e6e7';ctx.font='13px system-ui';ctx.fillText('工作台样件',574,136)}
 if(c.scene==='step'){ctx.fillStyle='#415b69';ctx.fillRect(458,422,100,98);ctx.strokeStyle='#92aab8';ctx.strokeRect(458,422,100,98);ctx.fillStyle='#e1e6e7';ctx.fillText('踏台',481,446)}
 if(c.reach){let l=c.limbs[c.selected],v=p[c.selected];ctx.strokeStyle='#a8daca55';ctx.setLineDash([5,6]);for(let r of [Math.abs(l.l1-l.l2),l.l1+l.l2]){ctx.beginPath();ctx.arc(v.base.x,v.base.y,r,0,7);ctx.stroke()}ctx.setLineDash([])}
 if(c.skin){let tr=(x,y)=>r171Add(q,r171Rot({x,y},q.rot));for(let [k,v] of Object.entries(p)){let spec=R171.limbs[k],wide=k.startsWith('arm')?22:30;ctx.lineCap='round';line(v.base,v.mid,'#2c3d43',wide+10);line(v.mid,v.end,'#2c3d43',wide+6);line(v.base,v.mid,spec.color,wide);line(v.mid,v.end,spec.color,wide*.82);point(v.mid,'#4a626d',wide*.55);point(v.end,spec.color,wide*.46)}poly([tr(-58,-79),tr(58,-79),tr(44,44),tr(-44,44)],'#718b92');poly([tr(-39,-55),tr(39,-55),tr(32,11),tr(-32,11)],'#344d57');point(tr(0,-119),'#8dadb6',34);poly([tr(-26,-132),tr(26,-132),tr(26,-112),tr(-26,-112)],'#233744');point(tr(-12,-122),'#c5e6b3',5);point(tr(12,-122),'#c5e6b3',5);point(tr(0,-20),'#efb46f',10)}
 if(c.bones){let top=r171Add(q,r171Rot({x:0,y:-70},q.rot)),head=r171Add(q,r171Rot({x:0,y:-119},q.rot));line(q,top,'#9cc5d3',4);line(top,head,'#9cc5d3',3);for(let [k,v] of Object.entries(p)){let col=k===c.selected?'#fff0c5':'#d1e2e4';line(q,v.base,'#7a9aa2',2);line(v.base,v.mid,col,3);line(v.mid,v.end,col,3);[v.base,v.mid,v.end].forEach(a=>{point(a,'#17303c',8);point(a,col,4)})}point(q,'#fbba66',10)}
 if(c.controllers){for(let [k,v] of Object.entries(p)){let l=c.limbs[k],col=R171.limbs[k].color,focus=k===c.selected;if(l.mode==='ik'){if(c.showPaths&&v.error>.5){ctx.setLineDash([5,5]);line(v.end,v.target,v.error>1?'#ff896b':'#aee3d0',2);ctx.setLineDash([])}ctx.strokeStyle=focus?'#fff0c5':col;ctx.lineWidth=focus?3:2;let r=11;ctx.strokeRect(v.target.x-r,v.target.y-r,r*2,r*2);line({x:v.target.x-r-5,y:v.target.y},{x:v.target.x+r+5,y:v.target.y},col,1.5);line({x:v.target.x,y:v.target.y-r-5},{x:v.target.x,y:v.target.y+r+5},col,1.5)}else{for(let [a,b] of [[v.mid,'FK1'],[v.end,'FK2']]){ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.arc(a.x,a.y,12,0,7);ctx.stroke();if(focus){ctx.fillStyle='#f1f5f4';ctx.font='11px system-ui';ctx.fillText(b,a.x+14,a.y-10)}}}ctx.fillStyle=focus?'#fff0c5':col;ctx.font='12px system-ui';let a=l.mode==='ik'?v.target:v.end;ctx.fillText(R171.limbs[k].name+' '+l.mode.toUpperCase(),a.x+15,a.y+14)}ctx.strokeStyle='#ffc579';ctx.lineWidth=2;ctx.strokeRect(q.x-16,q.y-16,32,32);ctx.fillStyle='#ffe0ac';ctx.font='12px system-ui';ctx.fillText('Root',q.x+18,q.y+5)}
}


/* V172 — original vertex-weight painting and linear blend skinning sandbox. */
const W172={rings:21,sides:16,bones:{0:'近端骨',1:'远端骨',2:'辅助骨'},regions:{arm:{label:'肘部',length:4,radius:.37,angle:100,twist:26},leg:{label:'膝部',length:4.6,radius:.47,angle:105,twist:12},wrist:{label:'腕部',length:3,radius:.25,angle:60,twist:80}}};
const w172Clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),w172Copy=x=>JSON.parse(JSON.stringify(x)),w172Id=(r,s)=>r*16+(s+16)%16,w172Rad=a=>a*Math.PI/180;
function w172Norm(w){let s=w.reduce((a,b)=>a+b,0);return s>1e-8?w.map(v=>v/s):[1,0,0]}
function w172Profile(k='soft'){let w=[];for(let r=0;r<21;r++){let t=r/20,far=k==='hard'?(t>=.5?1:0):w172Clamp((t-.27)/.46,0,1);if(k==='soft'||k==='helper')far=far*far*(3-2*far);let h=k==='helper'?Math.max(0,1-Math.abs(t-.5)/.26)*.55:0;for(let s=0;s<16;s++)w.push([(1-far)*(1-h),far*(1-h),h])}return w}
function w172Preset(k='soft'){let regions={};for(let [name,s] of Object.entries(W172.regions))regions[name]={weights:w172Profile(k),bend:s.angle,twist:s.twist};return {regions,region:'arm',bone:1,brush:2,strength:.65,target:.7,operation:'set',normalize:true,mirror:false,wire:true,skeleton:true,pose:true,mode:'weight',yaw:23,pitch:22,zoom:1,speed:1,run:false,time:0}}
function w172Rest(region){let a=W172.regions[region],v=[],faces=[],edges=new Map(),add=(x,y)=>{let k=x<y?x+':'+y:y+':'+x;edges.set(k,[x,y])};for(let r=0;r<21;r++){let t=r/20,x=(t-.5)*a.length,rr=a.radius*(1-.28*Math.abs(t-.5)*2+.10*Math.cos((t-.22)*Math.PI*2));for(let s=0;s<16;s++){let angle=s*Math.PI/8;v.push([x,Math.cos(angle)*rr,Math.sin(angle)*rr*.82])}}for(let r=0;r<20;r++)for(let s=0;s<16;s++){let a=w172Id(r,s),b=w172Id(r,s+1),c=w172Id(r+1,s+1),d=w172Id(r+1,s);faces.push([a,d,c],[a,c,b]);add(a,b);add(a,d);add(d,c);add(b,c)}return {v,faces,edges:[...edges.values()]}}
function w172SetWeight(w,b,value,normalize){let q=w.slice(),x=w172Clamp(value,0,1);q[b]=x;if(!normalize)return q;let others=q.reduce((s,v,i)=>s+(i===b?0:v),0);for(let i=0;i<3;i++)if(i!==b)q[i]=others>1e-8?q[i]*(1-x)/others:(1-x)/2;return q}
function w172Brush(c,r,s){let a=c.regions[c.region].weights,old=w172Copy(a),affected=new Map();for(let R=0;R<21;R++)for(let S=0;S<16;S++){let d2=(x,y)=>Math.hypot(R-x,Math.min(Math.abs(S-y),16-Math.abs(S-y)));let d=d2(r,s);if(c.mirror)d=Math.min(d,d2(r,(16-s)%16));if(d<=c.brush){let f=c.strength*(1-d/(c.brush+.5));affected.set(w172Id(R,S),f)}}
 for(let [i,f] of affected){let r=Math.floor(i/16),s=i%16,v=old[i][c.bone],target=c.target;if(c.operation==='add')target=1;else if(c.operation==='subtract')target=0;else if(c.operation==='smooth'){let neighbors=[[r,s-1],[r,s+1],[Math.max(0,r-1),s],[Math.min(20,r+1),s]];target=neighbors.reduce((sum,[x,y])=>sum+old[w172Id(x,y)][c.bone],0)/4}a[i]=w172SetWeight(old[i],c.bone,v+(target-v)*f,c.normalize)}}
function w172SetProfile(c,k){c.regions[c.region].weights=w172Profile(k)}
function w172Normalize(c){c.regions[c.region].weights=c.regions[c.region].weights.map(w172Norm)}
function w172Transform(v,bend,twist){let a=w172Rad(twist),b=w172Rad(bend),x=v[0],y=v[1]*Math.cos(a)-v[2]*Math.sin(a),z=v[1]*Math.sin(a)+v[2]*Math.cos(a);return [x*Math.cos(b)-y*Math.sin(b),x*Math.sin(b)+y*Math.cos(b),z]}
function w172Mesh(c){let m=w172Rest(c.region),g=c.regions[c.region],v=m.v.map((p,i)=>{if(!c.pose)return p;let [a,b,h]=w172Norm(g.weights[i]),d=w172Transform(p,g.bend,g.twist),q=w172Transform(p,g.bend*.5,g.twist*.5);return p.map((x,j)=>x*a+d[j]*b+q[j]*h)}),strain=new Array(v.length).fill(0),ratios=m.edges.map(([a,b])=>{let l=Math.hypot(...m.v[a].map((x,i)=>x-m.v[b][i])),L=Math.hypot(...v[a].map((x,i)=>x-v[b][i])),ratio=L/Math.max(l,1e-7),score=Math.abs(ratio-1);strain[a]=Math.max(strain[a],score);strain[b]=Math.max(strain[b],score);return ratio});return {...m,v,rest:m.v,strain,ratios}}
function w172Stats(c,m=w172Mesh(c)){let a=c.regions[c.region].weights,invalid=a.filter(v=>Math.abs(v.reduce((s,x)=>s+x,0)-1)>.001).length,zero=a.filter(v=>v.reduce((s,x)=>s+x,0)<1e-8).length,bad=m.ratios.filter(x=>x>1.35||x<.65).length;return {verts:m.v.length,tri:m.faces.length,edges:m.edges.length,invalid,zero,bad,min:Math.min(...m.ratios),max:Math.max(...m.ratios),avg:m.ratios.reduce((s,x)=>s+Math.abs(x-1),0)/m.ratios.length,helper:a.reduce((s,w)=>s+w[2],0)/a.length}}
function w172Sweep(c){let r=w172Copy(c),g=r.regions[r.region];r.pose=true;return [0,45,90,120].map(b=>{g.bend=b;let m=w172Mesh(r),s=w172Stats(r,m);return {bend:b,bad:s.bad,max:s.max,min:s.min,invalid:s.invalid}})}

return {start:()=>r171Preset('reach'),target:r171SetTarget,space:r171SetSpace,pose:r171Pose,mode:r171SetMode,paint:r171Canvas,skin:w172Preset,mesh:w172Mesh,stats:w172Stats,test:w172Sweep}}
function inspect238(input,occupied=[]){
 let map=new Map(),names=new Set(),lines=[],controls=[],fail=reason=>({ok:false,reason,lines,controls:[],writes:0});
 for(let [name,parent] of input){
  let next=name.startsWith('bn_')?name:'bn_'+name;
  lines.push([name,parent||'—',next]);
  if(names.has(next))return fail('命名冲突 '+next);
  map.set(name,parent);names.add(next)
 }
 for(let [name,parent] of input){
  let seen=[],p=name;
  while(p){if(!map.has(p))return fail('缺父级 '+p);if(seen.includes(p))return fail('循环 '+seen.concat(p).join(' → '));seen.push(p);p=map.get(p)}
  if(parent&&!name.includes('socket')){let x='cc_'+name.replace(/^bn_/,'');controls.push([x,occupied.includes(x)?'跳过':'计划创建'])}
 }
 return {ok:true,reason:'通过预检',lines,controls,writes:0}
}
const joints=[['root',''],['shoulder_R','root'],['elbow_R','shoulder_R'],['wrist_R','elbow_R'],['lamp_socket_R','wrist_R'],['shoulder_L','root'],['elbow_L','shoulder_L'],['wrist_L','elbow_L']];
function desk(nodes){
 const $=x=>document.getElementById(x),api=keeper(),defaults={root:400,x:610,y:160,space:'world',mode:'ik',shoulder:25,elbow:36,offset:0,blink:0,area:'arm',profile:'soft',bend:100,twist:26,ring:10,extra:-.05},keys=Object.keys(defaults);
 let d={...defaults},p,m,slots={},table=[],c,engine;
 const fmt=t=>Number(t.toFixed(2)),xy=a=>[fmt(a.x),fmt(a.y)].join(' / '),line=(e,x1,y1,x2,y2,col,w=2)=>{e.beginPath();e.strokeStyle=col;e.lineWidth=w;e.moveTo(x1,y1);e.lineTo(x2,y2);e.stroke()},val=x=>typeof defaults[x]==='string'?$(x).value:+$(x).value;
 const write=(id,text)=>$(id).textContent=text;
 function render(){
  c=api.start();c.root.x=d.root;api.target(c,'armR',{x:d.x,y:d.y});api.space(c,'armR',d.space);api.mode(c,'armR',d.mode);
  let l=c.limbs.armR;l.fk1=d.shoulder;l.fk2=d.elbow;
  let poses=api.pose(c);p=poses.armR;
  d.shoulder=p.a1;d.elbow=p.a2;
  for(let k of keys){let el=$(k);el.value=d[k];if($(k+'N'))write(k+'N',k==='extra'&&d[k]<0?'沿用预设':typeof d[k]==='number'?fmt(d[k]):d[k]);el.disabled=(['shoulder','elbow'].includes(k)&&d.mode!=='fk')||(['x','y'].includes(k)&&d.mode!=='ik')}
  let e=$('figure').getContext('2d');api.paint(e,c,poses);
  let rad=(p.a1+p.a2)*Math.PI/180,sx=p.end.x+Math.cos(rad)*d.offset,sy=p.end.y+Math.sin(rad)*d.offset;
  line(e,p.end.x,p.end.y,sx,sy,'#ffaf42',4);line(e,sx,sy,sx,sy+18,'#ffaf42',3);e.fillStyle='#ffb74d';e.fillRect(sx-12,sy+18,24,32);e.fillStyle='#fff6c6';e.fillRect(sx-8,sy+23,16,21);
  e.fillStyle='#173443';e.fillRect(d.root-24,142,48,17);e.fillStyle='#fff';for(let i of [-1,1])e.fillRect(d.root+i*12-5,146+8*d.blink,10,Math.max(1,9-8*d.blink));
  e.fillStyle='#ffce8c';e.font='bold 17px system-ui';e.fillText('背面图    X →    Y ↓',20,30);
  let dist=Math.hypot(p.base.x-d.x,p.base.y-d.y);
  let desc=d.mode==='fk'?'正向 · 腕由两段角度决定':(p.clipped?'触及限角':!p.reachable?'超出臂长范围':p.error<.5?'已够到':'未够到')+' · 肩到目标 '+dist.toFixed(3)+' / 腕误差 '+fmt(p.error);
  write('status',desc);write('points','肩 '+xy(p.base)+'　肘 '+xy(p.mid)+'　腕 '+xy(p.end)+'　灯座 '+xy({x:sx,y:sy})+'　眼皮 Y '+fmt(d.blink*8));
  engine=api.skin(d.profile);engine.region=d.area;let r=engine.regions[d.area];r.bend=d.bend;r.twist=d.twist;
  if(d.extra>=0)for(let j=d.ring*16;j<d.ring*16+16;j++){let [a,b]=r.weights[j],h=d.extra;r.weights[j]=[(1-h)*a/(a+b),(1-h)*b/(a+b),h]}
  m=api.mesh(engine);let st=api.stats(engine,m),cx=$('pipe').getContext('2d');
  cx.fillStyle='#101e2a';cx.fillRect(0,0,800,410);
  let proj=([x,y,z])=>[400+118*(x+z*.33),72+118*(y+z*.27)];
  for(let i=0;i<m.edges.length;i++){let [a,b]=m.edges[i],v=m.ratios[i],sel=(a>>4)===d.ring&&(b>>4)===d.ring;line(cx,...proj(m.v[a]),...proj(m.v[b]),sel?'#ffbc5d':v<.65?'#58baff':v>1.35?'#f47188':'#728994',sel?3:1.4)}
  let which=x=>m.edges[m.ratios.indexOf(x)].join('–'),v=d.ring*16;
  write('point','#'+v+'　近端 / 远端 / 辅助　'+r.weights[v].map(t=>+t.toFixed(4)).join(' / '));
  write('stats','最短 '+fmt(st.min)+' (#'+which(st.min)+')　最长 '+fmt(st.max)+' (#'+which(st.max)+')　越界 '+st.bad+' / '+st.edges);
  let rows=api.test(engine);$('rows').innerHTML=rows.map(s=>'<tr><th>'+s.bend+'°</th><td>'+s.bad+'</td><td>'+fmt(s.min)+'</td><td>'+fmt(s.max)+'</td></tr>').join('');
  table=[['部位','分配','扭转','弯曲','越界边','最短','最长','环','本环辅助覆盖'],...rows.map(s=>[d.area,d.profile,d.twist,s.bend,s.bad,s.min,s.max,d.ring,d.extra<0?'无':d.extra])];
 }
 function adjust(k,v){
  if(k==='root'&&d.space==='root')d.x=Math.max(-500,Math.min(1300,d.x+v-d.root));
  if(k==='mode'&&v==='ik'&&d.mode==='fk'){d.x=p.end.x;d.y=p.end.y}
  d[k]=v;render()
 }
 for(let k of keys)if($(k).type==='number')$(k).onchange=()=>{if($(k).reportValidity())adjust(k,val(k));else render()};else $(k).oninput=()=>adjust(k,val(k));
 $('reset').onclick=()=>{d={...defaults};render()};
 $('turn').onclick=()=>{d.mode='fk';d.shoulder=25;d.elbow=30;render()};
 $('figure').onclick=e=>{let s=e.currentTarget.getBoundingClientRect();d.mode='ik';d.x=Math.round(800*(e.clientX-s.left)/s.width);d.y=Math.round(560*(e.clientY-s.top)/s.height);render()};
 const save=(name,x)=>{let a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([x]));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
 $('save').onclick=()=>save('检灯员.json',JSON.stringify({project:'keeper238',d},null,2));
 $('file').onchange=async e=>{try{let x=JSON.parse(await e.target.files[0].text());if(x.project!=='keeper238'||!keys.every(k=>{let el=$(k),v=x.d[k];return typeof defaults[k]==='string'?[...el.options].some(o=>o.value===v):Number.isFinite(v)&&v>=+el.min-1e-7&&v<=+el.max+1e-7&&(k!=='ring'||Number.isInteger(v))}))throw Error();d=Object.fromEntries(keys.map(k=>[k,x.d[k]]));render();write('info','已读回检灯员预演')}catch{write('info','未导入。请选本页另存的检灯员 JSON，参数需在范围内。')}e.target.value=''};
 for(let k of ['A','B']){$('store'+k).onclick=()=>{slots[k]={...d};write('slot'+k,'根 '+d.root+'　'+$('status').textContent+'　'+d.area+' / '+d.profile+' '+d.bend+'° / '+d.twist+'°　'+$('stats').textContent);$('back'+k).disabled=false};$('back'+k).onclick=()=>{d={...slots[k]};render()}}
 $('csv').onclick=()=>save('袖管回归.csv','\ufeff'+table.map(row=>row.join(',')).join('\r\n'));
 for(let k of ['figure','pipe'])$(k+'Pic').onclick=()=>$(k).toBlob(b=>save(k+'.png',b));
 function run(){let a=nodes.map(r=>r.slice()),s=$('sample').value;
 if(s==='missing')a[4][1]='hand_R';if(s==='duplicate')a.push(['bn_wrist_R','elbow_R']);if(s==='cycle')a[3][1]='lamp_socket_R';
 let r=inspect238(a);write('log','原名 · 父级 · 拟改名\n'+r.lines.map(x=>x.join(' · ')).join('\n')+'\n'+r.reason+' · 写入 0\n'+(r.ok?'第一次 / 第二次\n'+inspect238(a,r.controls.map(x=>x[0])).controls.map(([x,v])=>x+' 计划创建 / '+v).join('\n'):'未生成控制器计划'))}
 $('sample').onchange=run;run();render()
}
function page(g){
const range=(k,t,min,max,s=1,type='range')=>'<label>'+t+' <output id="'+k+'N"></output><input required type="'+type+'" min="'+min+'" max="'+max+'" id="'+k+'" step="'+s+'"></label>',select=(k,t,choices)=>'<label>'+t+'<select id="'+k+'">'+Object.entries(choices).map(([v,label])=>'<option value="'+v+'">'+label+'</option>').join('')+'</select></label>';
return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>检灯员 · ${names[g]}</title><style>
*{box-sizing:border-box}body{background:#101217;color:#e7edf3;font:16px/1.7 system-ui;margin:0 auto;max-width:1080px;padding:clamp(12px,3vw,28px);overflow-wrap:anywhere}h1{font-size:clamp(22px,4vw,34px)}h1,h2,summary,b,a,output{color:#ffc083}button,select,input{font:inherit;padding:6px;background:#25374a;border:1px solid #57748a;color:white;border-radius:7px;max-width:100%;margin:4px 0;accent-color:orange}input,select{display:block;width:100%}button,summary{cursor:pointer}button:disabled,input:disabled{opacity:.45}button:hover{background:#924318}canvas{display:block;width:100%;touch-action:manipulation;border-radius:12px}#figure{cursor:crosshair}section,details{padding:12px 16px;background:#1c2430;border-radius:12px;margin:10px 0}section{scroll-margin-top:16px}.grid,.cols{display:grid;gap:12px;grid-template-columns:minmax(0,2fr) minmax(220px,1fr)}.cols{grid-template-columns:repeat(auto-fit,minmax(min(175px,100%),1fr))}label{display:block}p{margin:8px 0}output{float:right}table{width:100%;text-align:center}td,th{background:#152130}pre{white-space:pre-wrap;font-size:15px}#status,#stats,#point{color:#a7e3ff}nav a{margin-right:1em}h2{font-size:20px}@media(max-width:720px){.grid{grid-template-columns:minmax(0,1fr)}section,details{padding:10px}}
</style><body><small>GAME CAREER LAB　/　绑定　${pad(g+1)}</small><h1>雾港检灯员 · ${names[g]}</h1><p>${how[g]}</p>
<nav><a href="#arm">摆姿势</a><a href="#sleeve">查袖管</a><a href="#code">节点检查</a><a href="#files">对照与另存</a></nav>
${data.slice(g*4,g*4+4).map(([t,,begin,op,model,check],i)=>'<details '+(!i?'open':'')+'><summary>'+pad(4*g+i+1)+' · '+t+'</summary><p>'+begin+'</p><p>'+op+'</p><p><b>复查</b>　'+check+'</p><details><summary>做完再看</summary>'+model+'</details></details>').join('')}
<section id="arm"><h2>01　背面图 · 蓝色右臂提灯</h2><p>点画布移动方框，手会去够它。也可直接填目标坐标。肩到肘长 92，肘到腕长 76。向右为 0°，顺时针增加。</p>
<div class="grid"><div><canvas id="figure" width="800" height="560" aria-label="提灯手臂预演"></canvas><p id="status"></p><p id="points"></p><button id="turn">只转肘</button> <button id="reset">全部复位</button> <button id="figurePic">存姿态 PNG</button><p>点「只转肘」会先摆好肩 25°、肘 30°，再拖肘角。切回 IK 时，目标对齐当前腕点。灯座沿前臂延伸，灯身保持竖直。</p></div>
<div>${select('mode','右臂',{ik:'IK · 指定目标',fk:'FK · 改肩肘角'})}${range('root','根 X',300,480)}${select('space','目标跟谁走',{world:'世界 · 挂在墙上',root:'随根 · 带在身边'})}<div class="cols">${range('x','目标 X',-500,1300,'any','number')}${range('y','目标 Y',-300,860,'any','number')}</div>${range('shoulder','肩角',-180,180,.1)}${range('elbow','肘角',-145,145,.1)}</div></div>
<div class="cols">${range('offset','灯座偏移',0,28)}${range('blink','闭眼量',0,1,.05)}</div><p>眼皮从 0 滑到 8 格。节拍示例按每秒 24 帧，第 10 帧挂好，12 帧灯亮，14 帧闭眼。</p></section>
<section id="sleeve"><h2>02　袖管近景 · 单独检查变形</h2><p>上面的角色只看骨架。这里把关节单独放大，按斜投影看网格。橙色是选中的环，蓝线压到原长 65% 以下，红线拉到 135% 以上。</p>
<div class="grid"><div><canvas id="pipe" width="800" height="410" aria-label="关节网格"></canvas><p id="point"></p><p id="stats"></p><table><thead><tr><th>弯曲</th><th>越界</th><th>最短比</th><th>最长比</th></tr></thead><tbody id="rows"></tbody></table><button id="csv">导出四档回归</button> <button id="pipePic">存网格 PNG</button></div><div>
${select('area','部位',{arm:'肘',leg:'膝',wrist:'腕'})}${select('profile','分配',{hard:'硬切',linear:'线性',soft:'柔和',helper:'辅助'})}${range('bend','弯曲',0,130)}${range('twist','扭转',-90,90)}${range('ring','环号',0,20)}${range('extra','本环辅助份额',-.05,1,.05)}<small>最左端沿用预设。其余位置只覆盖当前环，主骨按比例分余量。切环后旧环恢复。</small></div></div></section>
<section id="code"><h2>03　节点检查 · 只读预检</h2>${select('sample','选择节点表',{normal:'正常',missing:'缺父级',duplicate:'重名',cycle:'循环'})}<pre id="log"></pre><p>预演不写入制作软件。详见包内检查脚本和骨架表。</p></section>
<section id="files"><h2>04　对照与另存</h2><p>A、B 暂存在这里，刷新会清空。每版单独另存检灯员 JSON，可在其他组读回当前姿态和袖管参数。节点检查、图片和 A/B 槽不随工程保存。</p><div class="cols">${['A','B'].map(k=>'<div><button id="store'+k+'">存 '+k+'</button> <button id="back'+k+'" disabled>恢复 '+k+'</button><p id="slot'+k+'"></p></div>').join('')}</div><button id="save">另存当前预演</button><label>读回检灯员 JSON<input type="file" accept=".json" id="file"></label><p id="info" role="status"></p></section>
<script>${keeper.toString()}\n${inspect238.toString()}\n(${desk.toString()})(${JSON.stringify(joints)});</script></body></html>`
}
async function pack(g){
let o={'先读我.html':page(g),'骨架表.csv':csv([['节点','父级'],...joints]),'节点预检.js':inspect238.toString()+'\nconst rows='+JSON.stringify(joints)+';\nconsole.log(inspect238(rows));','驱动表.csv':csv([['驱动','结果','条件'],['根','肩','全部'],['肩角','肘位置','FK'],['目标','腕','IK'],['腕','灯座','提灯'],['墙面','目标','挂灯']]),'接缝表.csv':csv([['点','原位','近端','远端','近端平移','远端平移'],['腕',0,.2,.8,0,10],['袖口',0,.5,.5,0,10]]),'交接表.csv':csv([['核查','源端','接收样本','短臂样本'],['根','root','root','root'],['腕父级','elbow_R','elbow_R','elbow_R'],['灯座','wrist_R 下','缺失','腕下'],['上臂格',92,92,80],['前臂格',76,76,64],['角色高','1.8 m','1.8 cm','180 cm']]),'阅读.csv':csv([['文章','网址','带着问题读'],refs[g],...sources.filter(r=>r!==refs[g])])};
for(let n=g*4+1;n<=g*4+4;n++)o[pad(n)+'-练习.csv']=sheet(n);return o}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 b238'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
[data-v40-key^="2|绑定|"][data-v38-jump],[data-v40-key^="2|绑定|"][data-v38-jump] span{white-space:normal!important;min-width:0!important;max-width:100%!important;line-height:1.5;overflow-wrap:anywhere;height:auto!important}
.b238-kit,.b238-steps,.b238{scroll-margin-top:160px;overflow-wrap:anywhere}
.b238-kit summary,.b238-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.b238-kit summary:after,.b238-steps summary:after{content:' ＋'}
.b238-kit details[open]>summary:after,.b238-steps details[open]>summary:after{content:' －'}
.b238 a,.b238-kit a,.b238-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.b238-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.b238-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.b238-kit details{margin:7px 0}.b238-kit p{margin:6px 0}.b238-kit button{white-space:normal}
.b238-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.b238-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.b238-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
#r171-compare div,#w172-compare div{min-width:0;overflow-wrap:anywhere}
#r171-compare p,#w172-compare p{font-size:14px;line-height:1.65}
#r171-compare img,#w172-compare img{width:100%;max-width:100%}
#r171-metrics span,#w172-stats span{min-width:0;overflow-wrap:anywhere}
.b238-pairs{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))}.b238-pairs img{display:block;width:100%}.b238-pairs p{margin:4px 0}#w172-note,#r171-note{width:100%;box-sizing:border-box}.b238-pad textarea,.b238-pad input{width:100%;max-width:100%;box-sizing:border-box}.b238-pad textarea{background:#142534;color:#fff;padding:8px;min-height:76px}.b238-pad{overflow-wrap:anywhere;padding:10px 0;line-height:1.6}
@media(max-width:860px){.r171-lab :has(>#r171-compare)>*,.w172-lab :has(>#w172-compare)>*{grid-column:1/-1!important;min-width:0}
#r171-compare,#w172-compare{display:grid;width:100%;grid-template-columns:1fr!important}
#r171-note,#w172-note{width:100%}}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">库洛 · 怪物模型与绑定 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>雾港检灯员 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，按本课步骤试一次，再填「'+pad(n)+'-练习.csv」。</p><details '+(n===1?'open':'')+'><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>保存检灯员工程，下组在「先读我」中读回。它只保留最后一组参数，A 和 B 请分别另存。软件交付另做。</p></details>','study225 material225 b238-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-雾港检灯员-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 转动肘部，灯跟谁走？':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>先花半小时了解'+job+'的工作方向，半小时读骨架图。一小时只转肘，一小时改根的位置，最后一小时给两张图标圆心和跟随关系。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 b238-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"动画师负责摆动作。谁来决定手臂能怎么摆？"],[14,"在怪物模型职责里圈出需要看变形的地方。"],[6,"能画出手臂，能算出还差多远吗？"],[22,"你更愿意画表情，还是设计眼皮的控制方式？"],[24,"怎样让人看出灯亮得刺眼？"],[5,"提起、走近、挂上，哪一步让灯自然摆动？"],[8,"靠得太近，为什么反而摸不到？"],[7,"角色提灯时手腕突然一跳，会让人误会发生了什么？"],[2,"没画完衣袖之前，哪些轴心可以先定？"],[6,"用两根定长线段试一次挂灯。"],[24,"把挂灯和眨眼放进同一小段演示。"],[33,"给复位成功写一条能检查的条件。"],[23,"灯和挂点分别归谁管？"],[30,"引擎里少了灯座，从哪一行开始查？"],[28,"批量改名中途失败，怎么回去？"],[37,"动画师拿哪份，返修同学拿哪份？"],[18,"只改扭转，观察最短边。"],[9,"让同学找手柄，先别告诉他颜色。"],[33,"统计已测控制项占比，列清分母。"],[20,"异常边多了，为什么还可能保留这一版？"],[35,"哪两张图最能证明你会改权重？"],[40,"怎样讲清一次失败的挂灯动作？"],[12,"限时画一条不会成环的驱动链。"],[36,"向动画师解释一个手柄限制。"],[21,"用三格脸让人读出灯亮的瞬间。"],[2,"肩、肘和腕分别落在哪个体块？"],[15,"看清色块标的是受力还是边长变化。"],[34,"把袖口不对改写成能复现的两帧。"],[13,"皮肤和骨头之间是谁在分配影响？"],[4,"如何在背面图认出右手？"],[31,"同一动作换个小个子，能摸到灯钩吗？"],[37,"交接时附上模型、脚本的授权。"]];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.b238=n;set('.v40-lesson-head h2',title);intro(el,n);
 if(goal){let jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(n===1&&legacy){let x=make('<details><summary>另存旧版机械臂静态读图练习</summary></details>');q('details',x).append(legacy);q('.b238-kit',el)?.append(x)}
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(n===1||n===32||n===40?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 if(!guide)return;for(let p of all(':scope>p',guide))if(p.textContent.includes('完成后交付'))p.textContent='这次请先做　'+fields+'的记录。';
 set('h3','动手做 · '+title,guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=["用包里的角色预演和骨架表找圆心。三维软件里再显示关节局部轴。","正向模式调肩肘角。逆向模式调目标。画布向右和向下为正。","用世界与随根切换试偏移。控制图另标动画师可动的通道。","在袖管上选环，用表格计算近端、远端和辅助三项。肩线与服装要在实模上复核。","用四档回归比同一处关节。异常边只统计网格环线和纵线。","用闭眼量和灯座偏移画分镜，三维表情与时间轴另做。","打开节点检查页，选样本。附带的 JS 可以只读查看，不会改动 Maya。","先用交接表推算。软件阶段再做 FBX 回读、导入与链映射。","用预演和回归表定位异常，三维软件补侧视、剖面和变形录像。","保存工程、PNG 和表格。三维源文件另行做无插件环境检查。"][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 let submit=all(':scope>p',guide).find(p=>p.textContent.includes('提交文件'));
 let artifact=["两张转动图","父子树与错例","两帧轴向图","左右命名表","三点圆弧","距离算式与两图","同帧切换表","三类边界样本","灰度控制布局","两种跟随图","默认值表","依赖图与断环顺序","三列权重及修正","三档肩线草图","肘膝边长表","袖口位移图","四档姿态板","两轴分离记录","辅助骨驱动图","四档前后表","三格表情稿","眼皮插值与转轴草图","灯座局部偏移图","动作节拍表","节点查询结果","改名预检单","两次生成计划","异常日志","导出名单","层级差异表","链映射与接触图","身高换算表","控制项覆盖表","穿插疑点单","同机位权重修正图","限制与替代卡","两份预演与读回记录","操作卡和试读记录","三镜分镜与静帧","一页修改说明"][n-1];
 set('.v40-lesson-head .gcl-output','先交　'+artifact);
 for(let p of all('p',el))if(p.textContent.startsWith('本课请完成「'))p.remove();
 for(let p of all('h4',guide))if(p.textContent.startsWith('完成后交付'))p.textContent=p.textContent.replace('完成后交付','制作阶段目标');
 if(submit){let old=submit.textContent.replace('提交文件：','');submit.textContent='先交　'+artifact+'，附本课练习表。';submit.after(make('<details><summary>用制作软件复做时再补交</summary><p>'+old+'。附版本和复验条件。预演、预测或模拟样本请分开标注。</p></details>','b238-pad'))}
 if(n===1)set(':scope>ul>li','从肘往下找腕点和灯座，配上两张动作图。',guide);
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
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《雾港检灯员》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周让检灯员提起灯</h3><span class="tag">从绑定开始</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>绑定师要交给动画师什么？</h4><p>手提起灯，灯怎么跟着走？</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>圈出一项能用转动关节检查的任务</small></li><li>'+link(1,data[0][0])+'<br><small>只转肘，再挪根，看腕点和灯座</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时看岗位，半小时看骨架。一小时只转肘，一小时挪根，最后一小时标好两张图。':'先转右肘，看腕点沿什么轨迹走。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>试着反过来找</h4><p>从灯座追到肩，腕点是绕哪个关节转的？</p><p>有独立修改记录后，再看'+link(40,'如何展示过程')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 雾港检灯员 →';let p=q('p',sel.parentElement);if(p)p.textContent='先让检灯员弯一下肘。灯跟着谁在动？';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#b238-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>先读清公开题对骨架的要求</b><p>Emerald City Games 要求用关节驱动身体与面部，避免 Blend Shape。骨骼用 bn_，控制器用 cc_。第 22 课的闭眼稿可用于找动作，交题时要换成眼皮骨。测试动画另存，按原题交干净的 Maya 文件。Crytek 和 Studio Gobo 的回忆属相邻的技术动画方向。</p>'+link(22,'眼皮骨')+'　'+link(37,'交接'):'<b>把提灯练习换成四足的机械灯獭</b><p>先画四脚接触点，另排躯干和尾巴。笔试画出 IK 与 FK 交接时要对齐的点，面试演示一键复位，再查导出轴向。10 小时模拟 Demo 预留测试动作的时间。就业实战另做原创双足，附上极限姿态和蒙皮对照。</p>'+link(7,'切换')+'　'+link(20,'姿态')+'　'+link(29,'导出'));
 x.id='b238-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.b238||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.b238='1';a.href=addr(1);a.textContent='试着转动右肘 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='让右臂带动提灯，看看转肘时肩会不会跟着动。'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#b238-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>读两份绑定岗位的分工</b><p>如果实习和校招只列出相邻方向，切到全部职级找这两份样本。'+job+' 侧重怪物网格、骨骼测试和拓扑。<a href="'+jj+'" target="_blank" rel="noopener">三七互娱 · 动作绑定师 ↗</a> 还涉及表情、肌肉和布线。两份样本均未标明职级。开放状态请查原页。</p><button type="button">切到全部职级</button>　'+link(14,'肩线测试')+'　'+link(22,'表情'));d.id='b238-jd';list.before(d);q('button',d).onclick=()=>{let t=q('#v4-jd-tier');if(!t)return;let o=Array.from(t.options).find(x=>x.text==='全部职级');if(o){t.value=o.value;t.dispatchEvent(new Event('change',{bubbles:true}));list.scrollIntoView({block:'start'})}}};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>绑定 · 雾港检灯员</summary><p>第一周打开材料包里的「先读我」，点「只转肘」。把肩、肘、腕和灯座圈出来，再挪动根。复位后把根 X 改成 350，读右腕误差。改回 400，检查手有没有够到原来的目标。</p><p>十组预演能互相读回 JSON，另存图片与练习表。绑定控制器和蒙皮实验各有自己的 A/B 与 JSON 记录，离开前导出。预演只教局部关系，肩线、衣甲、面部骨骼与引擎交接要用三维工具复验。</p>'+link(1,'去第一周 →')+'</details>'));
 if(name==='experiments'){
 let guide=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!guide)return;
 if(id==='rig-controls')guide.innerHTML='<summary>第一步 · 右手离目标还差多少？</summary><p>选伸手预设、右臂、世界空间。目标 X 610、Y 160。根 X 移到 350 写观察存 A，移到 400 存 B。只看右臂误差。恢复 A，先切 FK 再切 IK，目标还有没有留在原地？</p>';
 if(id==='skin-weights')guide.innerHTML='<summary>第一步 · 压缩和拉伸哪一处更严重？</summary><p>选肘部，弯曲 100°，扭转 26°。硬切和辅助各存一版。分别定位最短和最长边，记下端点。最后跑四档回归，找出哪一档最需要返修。</p>';
 }
};
v204LabManifest.r171Mount=['rig-controls-v171-core.js?v=20261210-171','rig-ui-v238.js?v=238'];v204LabManifest.w172Mount=['skin-core-v238.js?v=238','skin-ui-v238.js?v=238'];
return {pack,data,addr,keeper}})();