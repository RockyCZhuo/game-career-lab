const technical242=(()=>{const role='技术美术',data=[["一面帆怎样变成像素（Rendering Pipeline）","","打开「先读我」，让时间停在 0 秒。沿着帆的右边挑一个角，记住它和桅杆的距离。","选网格，记 A。换成着色，记 B。把角点、三角形覆盖、表面颜色分别标在两张图旁。","角点给出边界，三角形覆盖的区域才有机会画出条纹。桅杆遮住的部分还要比较前后。","换视图时帆角不能移动。用自己的话指出条纹在哪一步出现。","观察点、网格、着色","帆右上角、能看见三角边、出现条纹"],["帆变黑和被挡住怎样分辨（Depth Test）","","先关风，用着色视图看桅杆与帆交叉处。","光强降到零，观察桅杆。恢复光强，切深度图，再关掉前景遮挡。","帆变暗时桅杆还在。深度图用较亮的灰表示近处，去掉桅杆才露出后面的帆布。","把明暗变化与遮挡边界各圈一处。此处只模拟两层深度。","操作、交叉处、判断","关前景、露出帆布、先查遮挡"],["颜色究竟由谁改动（Material Parameter）","","选着色，固定光强和时间。找到帆中间的实色块与白条。","记 A，只改底色，记 B。再恢复 A，单独改光强。把桅杆当成参照物。","底色选择改了布料，白条仍能认出来。光强会一起改变布料和白条的明暗。","能从两次对照里各排除一个变量，记录色号。","对象、参数、未动项","帆身、底色、光强"],["多切几刀会增加多少工作（Triangle Count）","","切到网格，先数一个格子被分成几个三角形。","让细分从 4 变到 8，记两次顶点数和三角形数。把帆吹弯再看轮廓。","规则方格共享顶点，4 段有 25 个顶点和 32 个三角形，8 段有 81 个顶点和 128 个三角形。","写明面数增加了几倍。判断帧耗还要补哪种测量？","细分、顶点、三角形","8、81、128"],["从帆角指向光源（Unit Vector）","","在方向尺中把帆角 P 当作原点，光源 Q 在右 3 米、前 4 米，高度相同。","填 X 和 Z，算 Q 减 P，再除以长度。两个数一起加倍，最后都归零。","长度为 5 米，单位方向为 (0.6,0,0.8)。距离加倍，方向不变。","零向量时暂停计算，不能除以零。","X与Z、长度、方向","3和4、5米、0.6和0.8"],["光从哪一侧照来（Dot Product）","","帆正面朝局部正 Z，转角为零。沿用上课的 X=3、Z=4。","读法线与光向的点乘。把 Z 改成 0，再改成 −4。切着色图，记录直射项。","依次为 0.8、0、−0.8。正面直射取点乘和零中较大的值，背光时还可能有环境光。","区别原始点乘和截断后的直射，说明为何背面未必全黑。","Z、点乘、直射系数","−4、−0.8、0"],["转动帆，世界里的光往哪边走（Coordinate Space）","","把帆的局部法线记为 (0,0,1)。世界光向保持 (0.6,0,0.8)。","把方向尺绕 Y 转到 90°，看世界法线；再把观察轴转 90°，对比视图空间中的两条向量。","法线转向世界正 X，点乘变成 0.6。统一换到观察坐标后，两条向量分量都可能变化。","同时变换法线和光向，结果仍为 0.6。注明这里的视图轴只用于验算。","帆角度、观察轴、点乘","90度、90度、0.6"],["让帆脚固定，帆顶随风走（Vertex Displacement）","","打开风，切网格，看最下一排顶点。","同一风幅下比较 0 和 1 秒；回到 0 秒，单独增加扰动。标出变化最大的一排。","高度权重从下往上增加。底边的权重为零，周期运动之外还有可重复的扰动。","同一秒同一参数能复原，底边不漂。","时间、风幅、帆脚","1秒、25、固定"],["给帆布分配材质通道（PBR Inputs）","","把帆布看作非金属，先读贴图表里的 1 号和 2 号。","分别列出底色、法线和粗糙度用途。对照管线检查结果，再把粗糙度带进着色器实验。","1 号底色按 sRGB 读取，2 号存方向数据，按课堂约定应为线性。帆布粗糙度先用常量。","写出每项是颜色、方向还是标量。简图只预演参数，完整光照另验。","通道、语义、读取","法线、方向、线性"],["高光变宽还是变亮（Roughness and Metallic）","","到着色器实验，选表面节点，保持灯和相机不动。","用 0.12 和 0.84 各存一次粗糙度，观察亮斑边缘，再固定粗糙度，另做一轮金属度。","同一取样点变亮，并不能说明高光更集中。并排看亮区覆盖范围和峰值位置。","两轮各列一个变化项，保留截图和取样位置。","轮次、变量、范围","第一轮、粗糙度、0.12 到 0.84"],["同一块布怎样交给两位美术（Material Instance）","","假设白天用橙帆，夜间用蓝帆。图案和固定边沿用同一份算法。","分别调色，保存 A 和 B，下载两份参数。用读回检查底色、粗糙度、风幅。","两份参数引用同一绘制函数。生产时可把允许修改的量暴露给材质实例。","互相切换不覆盖另一份。指出哪项结构变化需要回到母材质。","实例、开放项、共享项","日帆、底色、固定边算法"],["把同一面帆搬到阴天（Ambient Light）","","沿用日帆参数，把直射光强降到零。","只改环境光，先取 0.1 再取 0.7。各存一张图，观察白条与底色。","两张图的色号相同，暗部却不同。这份简图用一个常量代替环境照明。","列出引擎复做还需控制的曝光、天空和反射条件。","环境光、直射、固定项","0.7、0、日帆底色"],["拆开位置与表面计算（Vertex and Fragment）","","打开包内的绘图源码，找到 point 与 shade。","改风幅看角点，改条纹偏移看表面。给两个函数各标输入和返回值，再读着色器实验导出的源码。","位置决定形状，表面函数决定颜色。这里每个三角形只取一个颜色，真实片元着色更细。","解释为什么条纹边缘有台阶，不能把简图当作 GPU 逐片元结果。","函数、输入、输出","point、网格坐标、画布位置"],["沿 U 方向移动条纹（UV Transform）","","风幅归零，关闭溶解，选 UV 图。","把偏移设成 0、0.25、1。用最左一列认出 U 的起点，再切着色看图案。","采样坐标增加四分之一，图案往左走。偏移为 1 时重复采样回到原图。","顶点不动。对齐 0 与 1 两张图，检查接缝。","偏移、位置、图案","1、不变、回到起点"],["用遮罩裁掉帆边（Dissolve Mask）","","选遮罩看灰度，找到最暗的一带。","阈值由 0 提到 0.45，切回着色。把边宽从 0 改到 0.08，最后把阈值升到 1。","低于阈值的部分被丢弃，剩下靠近阈值的窄带着橙色。这条边沿裁口走。","确认全消失时没有悬空的亮边；桅杆仍在。","阈值、边宽、位置","0.45、0.08、保留侧"],["帆突然不见了怎么办（Shader Debugging）","","从阈值 1 的空帆开始，先检查是否还有网格。","依次看网格、遮罩、着色。只把阈值恢复到 0，记录第一处符合预期的变化。","网格还在、遮罩有梯度、着色无布料。恢复阈值后出现帆面，先查裁剪条件。","再把它调到 1 重现一次，指出哪种故障不适用此办法。","现象、单项改动、复现","空帆、阈值归零、回到1消失"],["把风格要求变成三个旋钮（Art Direction）","","美术希望远处能认出橙帆，又不想它像一面灯牌。先缩小画面看白条。","列出主色、明暗分区和边缘强度各负责什么。先留一张无边光的图，再只加边光。","底色帮人辨认阵营，白条给出方向，轮廓光太宽就会吞掉白条。","把「很酷」换成缩小后能辨认的具体形状。","目的、旋钮、风险","认出白条、边光、吃掉浅色区域"],["让明暗停在几级（Cel Shading）","","先用连续明暗看布面的褶皱，直射和环境光保持默认。","将色阶设为 3，再改成 5。锁定 3 级后加边光，对照帆中心和边缘。","色阶将连续亮度分段，边光在此按左右边距近似，与按视线夹角算的菲涅耳有区别。","各圈出一个亮度跳变和一个轮廓提亮，别把二者混为一谈。","级数、边光、轮廓","3、0、无附加亮边"],["谁来控制风（Parameter Binding）","","策划要在出港一刻扬帆。先用时间滑杆安排出港前、出港、平稳三个时刻。","分别设风幅 0、40、15，记下 0、1、2 秒的图。另设触发重复时回到起点的规则。","风幅是画布像素的缩放量，时间用于求相位。两项一起记才能复现这个姿势。","向程序交代单位、上限、重复触发和复位值。","时间、风幅、状态","1秒、40、出港"],["缩成图标还能认出帆吗（Readability）","","保留白条和橙帆，让两张图只差边光强度。","在 96 像素宽和原图之间切换。按桅杆、帆边、白条顺序找轮廓断点。","大图看得清的细亮边，缩小后可能与白条粘连。先指出哪两块发生了混淆。","交两种宽度的同一裁切。自己能认出只算初筛，另列陌生人测试任务。","宽度、观察点、复核","96像素、白条、是否与边光连成片"],["顺着木箱找源文件（Asset Dependency）","","在检查台找到 4 号木箱，从网格倒查材质，再查两张贴图。","列出 4→3→1 和 4→3→2。打开 2 号看命名、尺寸和读取方式，再核对 8 号源单位。","文件名能提示类别，引用编号才告诉你谁会受影响。8 号用厘米，本练习交接按米。","画出一条错误如何卡住上层资产。FBX 实物另核比例和轴向。","网格、材质、贴图","4、3、1与2"],["底色和法线能共用预设吗（Import Preset）","","选 2 号法线图，再看 1 号底色。比较通道语义。","预览修复，记下 2 号宽度、颜色空间和压缩。检查 1 号有没有被一起改。","宽 900 调为 1024，读取改线性，BC5 保留。实际重采样后还要看接缝。","说明哪条来自本项目尺寸要求，哪些数据不能套用底色预设。","编号、宽度、读取","2、1024、线性"],["分开看预览、写入和导入（Batch Import）","","重置检查台，先导入一批，记下有效数。","全量预览，数有改动的条目。应用后先别导入，看源件通过数和有效数。再导入。","预览涉及 7 件。应用后源件 19 件合格，第一批有效版本仍只有 9 件，导入才增到 19。","把四个时刻分行写，解释为什么 15 号没自动修好。","时刻、源件通过、有效数","应用未导入、19、9"],["让坏动画留在导入区（Last Known Good）","","沿用第二批，查 14 号待机动画和 13 号角色各引用哪副骨架。","本例行走动作也属于同一角色。将 15 的引用改为 12，导入。再改回 99，重新导入。","第 4 批有一个失败，15 号保留第 3 批有效件。源引用仍为 99，交接前还要修复。","分别读源引用和已用批次。首次导入就失败的资源没有旧件可留。","批次、源引用、生效批次","4、99、3"],["一张贴图占多少显存（Texture Footprint）","","选 1 号，读出尺寸、BC1 和是否有缩小层。","算 1024×1024×0.5 字节，再估整套缩小层。把宽高同时减半重新算。","主层约 0.5 MiB，含缩小层约 0.67 MiB。两边减半，面积变四分之一。","注明估算忽略小块对齐、驻留与平台差别；另列磁盘文件大小来源。","纹理、主层、含缩小层","1、0.50 MiB、约0.67 MiB"],["远处的桶能省多少面（Level of Detail）","","在资源导入实验修好可批修的项目并重新导入，确保场景里能看见桶。","固定观察者，切换自动 LOD，分别记各级实例和估算面数。再移动观察者复核。","一个修至 12000 面的桶，在课堂代理的 45% 档按 5400 面计。真实模型要单做简化版本。","分开记录源面估值与代理实际三角形，复查桶口轮廓。","对象、比例、估算面","桶、45%、5400"],["为何二十八个物件能分成更少组（Draw Submission）","","保持刚才的观察者位置、物件数量和 LOD，先看理论提交组。","只切合批，对照组数与三角面。找出材质槽或层级让同类资产拆开的例子。","模型按资产、细节级和槽位分组；两个同款桶若细节级不同，不能合成同一组。","记下未变化的面数，写出到帧调试器查实际调用的下一步。","对象、拆组原因、复核","桶、细节级不同、帧事件"],["同名的灯具材质能合并吗（Deduplication）","","检查台里找出两个 M_Lamp，比较编号、贴图、颜色和谁在使用。","预览自动改名，检查引用仍指向哪个编号；再写一份如果合并会影响谁的清单。","10 和 19 共用贴图 9，颜色值却不同。改名只解除冲突，无法决定两种表现是否都需要。","先保留差异，列出合并前必须得到美术确认的一项。","编号、共用项、不同项","10和19、贴图9、色值"],["把校验结果分成三类（Asset Validation）","","重置检查台，先不做修复，导出源件表。","按通过、本件错误、依赖阻塞分列，分别核对 1、2、3、4。每个编号只统计一次。","2 自身有多条问题，3 和 4 被上游挡住。消息条数和出问题的文件数不同。","三列相加应为 20。找出应当先修的一层。","编号、分类、先查","3、依赖阻塞、2"],["用刚好过线的样本检验预算（Boundary Test）","","检查台用 8 号桶做单件预算测试。先预览并应用修复，使其他字段符合约定。","把面数设成 11999、12000、12001，分别核对校验。另找一个同名但前缀合格的例子。","预算比较使用大于号，前两次通过，最后一次才报超限。前缀正确不保证名字唯一。","只改变一个字段；写下预期和实际，附失败行。","面数、预期、实际","12000、通过、通过"],["让修复工具先报差异（Dry Run）","","重置后预览全部，找出一条你不愿静默覆盖的改动。","导出预览，应用一次，再预览。对照 8 号的单位、三角形和 15 号引用。","第二次没有可批修改动，15 仍未通过。真实工具需换算几何尺寸并保留原文件。","把无需再改和所有检查通过写成两项。","执行、可改数、遗留","第二次、0、缺失骨架"],["把失败日志交给动画师（Error Log）","","完成一批修复后，筛出 15 号。找 12、13、14 号对照。","列出文件、源引用、目标类型、失败批次和最后有效批次。请动画师确认目标骨架，再改 12 重试。","AN_Helper_Walk 指向本批不存在的 99。若尚无旧版，预览里不应声称能播放。","保留失败和恢复两行记录。引用通过以后还要实机检查动作变形。","文件、缺失项、交接","AN_Helper_Walk、骨架99、动画师确认"],["为一次卡顿留住基准帧（Baseline Capture）","","打开「帧样本」，先看表头的路线、分辨率和采样条件。本表用于练习读数。","选 A 组，把中间帧和最慢帧圈出来。另写一行真实捕获前要记录的设备和版本。","中位帧描述常见开销，最慢帧帮你追查一次异常。五帧远不足以评估长期稳定性。","表头保留教学模拟字样。未采集的设备字段写待测。","样本、条件、用途","A、固定航线、模拟基准"],["从慢帧追到透明层（GPU Bottleneck）","","读 A 组第三帧，比较 CPU、GPU 与透明段。","只减透明层得到 B。对齐第三帧的三个数，计算 GPU 差和透明段差。","GPU 从 22 到 17 毫秒，透明段从 9 到 4。透明段已包含在 GPU 中，不能再加一次。","用这一帧提出假设，补一条能推翻它的复测条件。","帧、GPU差、透明段差","3、减少5毫秒、减少5毫秒"],["减少提交组就会更快吗（Batching）","","回到管线实验，保留 28 个代理物件和相同视角。","在合批开关两侧各导出一次。对照组数、源面和贴图用量。找一个会拆批的改动。","合批可能减少提交，覆盖像素和透明层仍在。这里没有目标设备上的 GPU 计时。","分栏写下模型预测、可见风险和上机应查的线程。","变量、指标、待测","合批、理论组数、提交耗时"],["五帧里有几帧赶得上刷新（Frame Budget）","","沿用 A 和 B 两组，目标先选每秒 60 帧。","用 1000 除以目标帧率，按 GPU 样本数出各组超时帧，切到 30 重算。","60 帧预算约 16.67 毫秒，17 毫秒仍超预算。30 帧的预算约为 33.33 毫秒。","把分母、目标和最慢帧一起写，别用五帧承诺整机流畅。","目标、预算、17毫秒","60、约16.67毫秒、超出"],["是动画还是浪花拖慢了画面（Effect Cost）","","假设出港时同时扬帆和出现浪花。读帧表各组的唯一改动。","以 A 为基准，分别比较 B 的透明段和 C 的动画段。观察 CPU 与 GPU 是否同向变化。","停动画后 CPU 侧的动画时间下降，GPU 仍可能最慢。删掉浪花还会影响速度感。","为两种改动各写一项视觉代价，提出保留反馈的折中方案。","组别、改动、复核","C、停动画、扬帆反馈"],["给特效师一张遮罩预览（Debug Shader）","","调出帆面遮罩，选一个阈值，先预测消失的区域。","保存遮罩和着色两张图，标明灰度由低到高的方向，再把边宽调为零。","暗区先消失。边缘着色只改变可见部分的颜色，阈值决定哪些部分通过。","让接手者只看图例就能指出阈值调大后哪边先缺一块。","视图、暗区、亮区","遮罩、先消失、后消失"],["约定扬帆事件的输入（Event Contract）","","让出港事件传入风幅，先试最小和最大输入。","按触发、重复触发、离港取消各记一行。把数值范围、单位、重复策略和默认值写给程序。","本例约定重触发从 0 秒开始，取消回到静风。材料包用手动调值排演，事件代码留待接入。","写清谁传值，谁复位，越界值取上限还是拒绝。","事件、输入、结果","取消、无、风幅归零"],["资源缺失时玩家还能看到什么（Fallback）","","重置检查台，先用 99 导入，再修成 12 导入。","恢复错误引用，再次导入。比较两次失败的有效版本。另写没有可用动作时的表现约定。","首次失败无行走动作。第二次失败仍有上次有效版本。改用待机只是可选策略，需在游戏里另做。","附两次日志，分别写清现有行为和你提议的兜底。","情况、旧件、建议","首次、没有、显示待机"],["画出美术第一次修图的路线（User Flow）","","同事只知道木箱导入失败，未必知道法线图有错。从 4 号读起。","沿 4→3→2 找原因，画检查、预览、应用、导入。加一条不接受预览时的退出路线。","用户想把木箱放进场景，看到「材质未通过」后还得知道下一步查哪一件。","每个箭头都有动作，终点能看见有效版本。","起点、根因、终点","木箱4、法线2、木箱可用"],["把预览和写入做成两步（Tool Interface）","","刷新检查台，观察还没预览时哪些按钮不能用。","预览后修改 8 号面数，再试应用。对照按钮状态，画出重新预览前后的界面。","源数据变了，先前预览不能继续应用。按钮旁要说明失效原因和恢复方法。","让第一次用的人找到受影响的编号和将被改动的值。","状态、受限动作、恢复","源件改变、应用、重新预览"],["写一条能帮人恢复的报错（Actionable Error）","","把 15 号的引用改成 99，读当前报错，假设收件人只看得到这一行。","补齐对象、问题、核查入口和重试条件。切换到 12 再试，确认建议是否有效。","「行走动作找不到骨架 99。请向动画师核对角色骨架，改好引用后重新导入。」","不能默认所有动画都该用 12。记录修好后错误怎样消失。","对象、问题、下一步","动作15、缺骨架、核对角色"],["让别人只凭提示导入木箱（Usability Test）","","准备一份重置过的检查台。任务只说「让木箱可用，保留你改了什么」。","先自己走一遍记下预期，再邀请同伴独立尝试。记录首次停顿、误点和是否导出了差异。","若自己照说明复做，只能算流程检查。暂时找不到同伴，就把他人的结果留空。","一条观察配一项修改，复测时沿用原任务。","记录人、现象、证据","本人、检查应用前状态、自测"],["让同事找得到着色入口（Shader Source）","","打开绘图源码和实验导出的着色代码，比较文件头和入口。","给 point、shade 和实验的着色入口各写一条注释。圈出时间、风幅、条纹偏移由谁提供。","帆面样例用 JavaScript 画教学简图，实验另有图形着色代码。两份文件不能直接互换。","写明运行环境、修改范围和读者应该先打开的文件。","文件、入口、环境","绘图源码、shade、浏览器"],["从空白页复原出港画面（Reproduction）","","把风幅调到 40，时间停在 1 秒，保存参数和画面。","重新打开材料页，读入刚才的参数。比对网格细分、时间、底色和桅杆。再尝试读入一份表格。","参数存的是作图条件。PNG 便于目测，无法还原所有旋钮。读入失败应保留原图。","用新的窗口复做一遍，记录差异和处理方式。","文件、检查项、预期","帆参数、时间、1秒"],["让性能证据能被复核（Performance Evidence）","","取出管线合批对照、帧表和一张帆的截图。分别写清它们能证明什么。","把理论组数和模拟毫秒分栏，配一对相同视角的图。给实机数据预留一栏。","组数来自场景模型，帧表来自虚构练习，二者不能拼成「合批节省五毫秒」。","核对每个数字的出处、单位、采样范围和不可推断的结论。","证据、来源、不能证明","组数、管线估算、实机提速"],["向美术和程序解释同一次取舍（Technical Review）","","从帆的边光或导入工具选一个决定，先写谁遇到了什么问题。","给美术看变化和代价，给程序看条件与复现。附一项没采用的办法，写出什么证据会让你改选。","保留行走动作的旧版可以继续预览，代价是有人可能把旧动作当新动作。界面同时标出源错误和生效批次。","交一页说明，区分亲手完成、教学模拟、待验证三部分。","决定、代价、复查","保留旧件、误读版本、对照批次"]],jd="https://lilithgames.jobs.feishu.cn/intern/position/7683785229059918086/detail",jj="https://kurogame.jobs.feishu.cn/campus/position/7711572075353409835/detail",
names='从网格到画面 方向与风 材质对照 着色排错 风格与辨识 交接与回退 场景预算 批量校验 帧耗诊断 动态特效 美术工具 复现与讲解'.split(' '),refs=[["Unity · 调试帧","https://docs.unity3d.com/cn/6000.0/Manual/FrameDebugger-debug.html","逐步走过一次绘制。记下目标物件第一次出现在画面里的事件。"],["Unity · Vector3.Dot","https://docs.unity3d.com/cn/2021.3/ScriptReference/Vector3.Dot.html","对照方向相同、垂直和相反时的结果。再试一组未经归一化的输入。"],["Epic · 基于物理的材质","https://dev.epicgames.com/documentation/en-us/unreal-engine/physically-based-materials-in-unreal-engine","按输入含义区分基础色、粗糙度与金属度。问一问哪些适合做成可调量。"],["Godot · 空间着色器","https://docs.godotengine.org/en/stable/tutorials/shaders/shader_reference/spatial_shader.html","从 vertex、fragment 两个入口找 UV 和法线，再对照帆面简图省去了哪些步骤。"],["Riot · VALORANT 的着色与辨识度","https://www.riotgames.com/en/news/valorant-shaders-and-gameplay-clarity","先看竞技画面如何分配明暗，再给帆布定一个远处也要保留的特征。"],["Epic · FBX 内容管线","https://dev.epicgames.com/documentation/en-us/unreal-engine/fbx-content-pipeline","比较静态网格、骨骼网格和动画的交接材料，确认依赖属于哪一环。"],["Godot · 优化三维性能","https://docs.godotengine.org/en/stable/tutorials/performance/optimizing_3d_performance.html","分开查可见对象、细节层级和绘制提交。把本课估值写到实机记录的旁边。"],["Epic · 数据校验","https://dev.epicgames.com/documentation/en-us/unreal-engine/data-validation-in-unreal-engine","辨认单件、关联资源和项目检查的范围。用两条失败记录试写规则。"],["Epic · 性能分析入门","https://dev.epicgames.com/documentation/en-us/unreal-engine/introduction-to-performance-profiling-and-configuration-in-unreal-engine","对齐测试环境和帧预算，确定下一次需要补录哪个线程。"],["Epic · Niagara 伸缩与性能实践","https://dev.epicgames.com/documentation/unreal-engine/scalability-and-best-practices-for-niagara","从特效数量、更新与可见性找可调项。哪些表现需要在低档保留？"],["80 Level · 技术美术怎样做工具和管线","https://80.lv/articles/technical-artist-on-building-tools-pipelines-and-blending-art-with-engineering","从工具服务的对象读起。回到自己的检查台，找一步美术会反复做的事。"],["80 Level · 山间木屋的模块与着色器","https://80.lv/articles/building-a-stylized-mountain-cabin-with-modular-assets-and-custom-shaders","留意作者怎样把整体效果拆成具体制作步骤。用同一思路说明你保留和舍弃的参数。"]],sources=[refs[0],refs[4],refs[10]],moreRefs=Object.fromEntries(data.map((_,i)=>[i+1,refs[[4,3,11,2,11,7,8,10,0,8,7,4][i>>2]]])),
brief='先选与你手头问题最近的一篇。带着自己的图或失败行去找答案。',how=["切网格与着色，记下第一处变化。","用方向尺算光照，再给帆加风。","先分清颜色和数据，再比两组材质。","用遮罩和网格定位消失的帆。","把画面缩到 96 像素，检查白条。","从木箱倒查法线贴图，检查旧版本。","估算贴图开销，再去管线实验看场景。","先预览差异，再决定哪些可以一起改。","帧表是教学模拟，设备实测请另存。","从帧表查开销，用遮罩图说明效果。","让同伴只凭提示试一次，单独记下自己的观察。","保存参数，重新打开页面读回，再解释取舍。"];
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}

function pipeline242(){
/* V176 — synthetic asset pipeline, dependency checks and scene budget sandbox. */
const A176={types:{texture:'贴图',material:'材质',mesh:'静态网格',skeletal:'骨骼网格',skeleton:'骨架',animation:'动画'},prefix:{texture:'T_',material:'M_',mesh:'SM_',skeletal:'SK_',skeleton:'SKEL_',animation:'AN_'},shapes:{crate:'箱体代理',barrel:'圆桶代理',lamp:'灯具／角色代理'},kind:{base:'基础色',normal:'法线',mask:'数据遮罩'}};
const a176Copy=x=>JSON.parse(JSON.stringify(x)),a176Clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),a176POT=n=>Number.isInteger(n)&&n>0&&(n&(n-1))===0;
function a176Asset(id,type,name,extra={}){return {id,type,name,refs:[],width:512,height:512,kind:'base',space:'sRGB',compression:'BC1',mips:true,tri:1500,unit:'m',slots:1,shape:'crate',bones:28,frames:48,color:'#a7b3b6',...extra}}
function a176Preset(k='audit'){let assets=[a176Asset(1,'texture','T_Crate_Base',{width:1024,height:1024}),a176Asset(2,'texture','crate_normal',{kind:'normal',space:'sRGB',compression:'BC5',width:900,height:1024}),a176Asset(3,'material','M_Crate',{refs:[1,2],color:'#b18c59'}),a176Asset(4,'mesh','SM_Crate',{refs:[3],tri:2200,shape:'crate'}),a176Asset(5,'texture','T_Barrel_Base',{width:2048,height:2048,compression:'BC3'}),a176Asset(6,'texture','T_Barrel_Mask',{kind:'mask',space:'linear',compression:'BC1',width:1024,height:1024}),a176Asset(7,'material','M_Barrel',{refs:[5,6],color:'#789da3'}),a176Asset(8,'mesh','barrel_low',{refs:[7],tri:18400,shape:'barrel',unit:'cm',slots:2}),a176Asset(9,'texture','T_Lamp_Base',{width:4096,height:4096,compression:'BC3'}),a176Asset(10,'material','M_Lamp',{refs:[9],color:'#e4c38b'}),a176Asset(11,'mesh','SM_Lamp',{refs:[10],tri:8800,shape:'lamp'}),a176Asset(12,'skeleton','SKEL_Helper',{bones:48}),a176Asset(13,'skeletal','SK_Helper',{refs:[10,12],shape:'lamp',tri:13500,unit:'m',slots:2}),a176Asset(14,'animation','AN_Helper_Idle',{refs:[12],frames:72}),a176Asset(15,'animation','AN_Helper_Walk',{refs:[99],frames:48}),a176Asset(16,'texture','T_Floor_Base',{width:1024,height:1024,compression:'BC1'}),a176Asset(17,'material','M_Floor',{refs:[16],color:'#9eaba5'}),a176Asset(18,'mesh','SM_Floor',{refs:[17],tri:1200,shape:'crate'}),a176Asset(19,'material','M_Lamp',{refs:[9],color:'#b3b5ba'}),a176Asset(20,'texture','T_Detail_Mask',{kind:'mask',space:'sRGB',compression:'RGBA8',width:1024,height:1024})];let c={assets,committed:{},next:21,selected:2,selection:[],filter:'all',query:'',rules:{names:true,pot:true,space:true,unit:true,maxTex:2048,maxTri:12000,maxSlots:3},batchOp:'repair',batchPreview:[],importCount:0,log:[],scene:{4:8,8:6,11:4,13:2,18:8},lod:true,batch:true,triBudget:85000,texBudget:32,drawBudget:35,yaw:38,pitch:45,zoom:1,observer:{x:10,z:2},mode:'scene'};
 if(k==='clean'){c.assets=c.assets.filter(a=>a.id!==19);a176Apply(c,a176Batch(c,c.assets.map(a=>a.id),'repair'));let a=c.assets.find(a=>a.id===15);a.refs=[12];a176Import(c)}return c}
function a176Validate(c){let assets=c.assets,by=new Map(assets.map(a=>[a.id,a])),names=new Map(),r={};for(let a of assets)names.set(a.name,(names.get(a.name)||0)+1);for(let a of assets){let err=[],refs=a.refs.map(id=>by.get(id)),types=refs.filter(Boolean).map(v=>v.type);if(c.rules.names&&(!a.name.startsWith(A176.prefix[a.type])||!/^[A-Za-z][A-Za-z0-9_]*$/.test(a.name)))err.push('命名应使用 '+A176.prefix[a.type]+' 并只含字母数字下划线');if(names.get(a.name)>1)err.push('同名资源冲突');if(refs.some(v=>!v))err.push('引用缺失：'+a.refs.filter(id=>!by.has(id)).join(', '));let allowed={texture:[],material:['texture'],mesh:['material'],skeletal:['material','skeleton'],skeleton:[],animation:['skeleton']}[a.type];if(types.some(t=>!allowed.includes(t)))err.push('引用类型不符合资产契约');if(a.type==='texture'){if(c.rules.pot&&(!a176POT(a.width)||!a176POT(a.height)))err.push('贴图尺寸不是二次幂');if(a.width>c.rules.maxTex||a.height>c.rules.maxTex)err.push('贴图超过最大分辨率');if(c.rules.space&&a.space!==(a.kind==='base'?'sRGB':'linear'))err.push('贴图色彩空间不匹配数据语义');if(a.kind==='normal'&&!['BC5','RGBA8'].includes(a.compression))err.push('法线图应使用 BC5 或未压缩（课堂规范）')}
 if(a.type==='mesh'||a.type==='skeletal'){if(c.rules.unit&&a.unit!=='m')err.push('源单位需转换为 m');if(a.tri>c.rules.maxTri)err.push('源三角面超过单资产预算');if(a.slots>c.rules.maxSlots)err.push('材质槽数超限');if(!types.includes('material'))err.push('缺少材质引用');if(a.type==='skeletal'&&!types.includes('skeleton'))err.push('缺少骨架引用')}
 if(a.type==='material'&&!types.includes('texture'))err.push('缺少贴图引用');if(a.type==='animation'&&!types.includes('skeleton'))err.push('缺少骨架引用');r[a.id]={errors:err,blocked:[],ok:false}}
 let changed=true;while(changed){changed=false;for(let a of assets){let v=r[a.id];if(v.errors.length||v.ok)continue;if(a.refs.every(id=>r[id]?.ok)){v.ok=true;changed=true}}}for(let a of assets){let v=r[a.id];if(!v.ok&&!v.errors.length)v.blocked=a.refs.filter(id=>!r[id]?.ok).map(id=>'依赖 #'+id+' 未通过（缺失、错误或循环）');}return r}
function a176Batch(c,ids,op){let set=new Set(ids),out=[];for(let a of c.assets){if(!set.has(a.id))continue;let b=a176Copy(a);if(op==='repair'||op==='rename'){let pre=A176.prefix[a.type],base=a.name.replace(/[^A-Za-z0-9_]/g,'_');if(!base.startsWith(pre))base=pre+base;if(c.assets.some(v=>v.id!==a.id&&v.name===base))base+='_'+a.id;b.name=base}if(op==='repair'||op==='texture'){if(a.type==='texture'){let near=n=>Math.min(c.rules.maxTex,2**Math.round(Math.log2(Math.max(1,n))));b.width=near(a.width);b.height=near(a.height);b.space=a.kind==='base'?'sRGB':'linear';if(a.kind==='normal')b.compression='BC5'}}if(op==='repair'||op==='mesh'){if(a.type==='mesh'||a.type==='skeletal'){b.unit='m';b.tri=Math.min(b.tri,c.rules.maxTri);b.slots=Math.min(b.slots,c.rules.maxSlots)}}if(op==='budget'&&a.type==='texture'){b.width=Math.max(128,Math.floor(a.width/2));b.height=Math.max(128,Math.floor(a.height/2));b.compression=a.kind==='normal'?'BC5':'BC1'}let dif=Object.keys(b).filter(k=>JSON.stringify(b[k])!==JSON.stringify(a[k])).map(k=>({key:k,from:a[k],to:b[k]}));if(dif.length)out.push({id:a.id,name:a.name,changes:dif})}return out}
function a176Apply(c,report){for(let row of report){let a=c.assets.find(a=>a.id===row.id);if(!a)continue;for(let d of row.changes)a[d.key]=d.to}}
function a176Import(c){let check=a176Validate(c),good=0,failed=0,kept=0;c.importCount++;for(let a of c.assets){if(check[a.id].ok){c.committed[a.id]={...a176Copy(a),revision:c.importCount};good++}else{failed++;if(c.committed[a.id])kept++}}c.log.unshift('导入批次 '+c.importCount+'：通过 '+good+'，错误／阻塞 '+failed+'，保留上一有效版本 '+kept);if(c.log.length>10)c.log.pop();return {good,failed,kept}}

 return {a176Preset,a176Batch,a176Apply,a176Validate,a176Import,A176}
}
const samples=[['组','帧','CPU ms','GPU ms','透明段 ms','动画段 ms'],...['A','B','C'].flatMap((k)=>[0,1,2,3,4].map(i=>[k,i+1,[13,12,15,14,13][i]-(k==='C'?3:0),[19,18,22,20,19][i]-(k==='B'?5:0),[7,6,9,8,7][i]-(k==='B'?5:0),k==='C'?0:3]))];
function paint242(ctx,p){
 const {time,noise,grid,shift,wind,level,glow,threshold,width,light,env,rough,fore,view,base,x,z,spin,eye}=p;
 const rad=deg=>deg*Math.PI/180,dist=Math.hypot(x,z),co=Math.cos,si=Math.sin,N=rad(spin),E=rad(eye);
 const nx=si(N),nz=co(N),lx=dist?x/dist:0,lz=dist?z/dist:0,dot=nx*lx+nz*lz;
 function point(u,v){
  const dx=v*wind*(si(time*2.2+v*4+u)+noise*si(9*v+16*u+time));
  return [94+442*u+dx,342-282*v+30*v*u+10*si(Math.PI*u)*v]
 }
 function shade(u,v){
  const U=(u+shift)%1,m=.72*u+.28*v;
  if(view==='网格')return '#304d61';
  if(view==='深度')return '#777';
  if(view==='UV')return 'rgb('+Math.round(255*U)+','+Math.round(v*255)+',90)';
  if(view==='遮罩')return 'hsl(0 0% '+(m*100)+'%)';
  if(m<threshold)return null;
  if(threshold>0&&m<threshold+width)return '#ffb232';
  const color=U>.17&&U<.31?'fff6da':base.slice(1);
  let curve=.5+.5*co(12*u+3*v+wind*.018*si(v*4+2*time));
  let f=env+light*Math.max(0,dot)*(.34+.55*curve);
  if(level>1)f=Math.round(Math.min(1,f)*(level-1))/(level-1);
  let spec=light*Math.max(0,dot)*Math.pow(curve,2+32*(1-rough))*(1-.8*rough)*70, edge=glow*255*Math.pow(Math.abs(2*u-1),3);
  return 'rgb('+[0,2,4].map(i=>Math.round(Math.min(255,parseInt(color.slice(i,i+2),16)*f+spec+edge))).join(',')+')'
 }
 ctx.fillStyle=view==='深度'?'#222':'#162532';ctx.fillRect(0,0,640,392);
 for(let i=0;i<grid;i++)for(let j=0;j<grid;j++){
  for(let corners of [[[0,0],[1,0],[1,1]],[[0,0],[1,1],[0,1]]]){
   let u=(i+corners[1][0]/3+corners[2][0]/3)/grid,v=(j+corners[1][1]/3+corners[2][1]/3)/grid;
   let color=shade(u,v);if(!color)continue;
   ctx.beginPath();corners.forEach(([a,b],k)=>ctx[k?'lineTo':'moveTo'](...point((i+a)/grid,(j+b)/grid)));ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=view==='网格'?'#88cce0':color;ctx.lineWidth=view==='网格'?.85:1;ctx.stroke()
  }
 }
 if(fore){ctx.fillStyle=view==='深度'?'#ddd':'#be9676';ctx.fillRect(204,32,14,335)}
 let f=n=>String(+n.toFixed(3)),vec=(a,b)=>'('+f(a)+', 0, '+f(b)+')',rot=(a,b)=>vec(a*co(E)-b*si(E),b*co(E)+a*si(E));
 return ((grid+1)**2)+' 个顶点 · '+(grid*grid*2)+' 个三角形'+(dist?'　长度 '+f(dist)+' 米　世界法线 '+vec(nx,nz)+'　光向 '+vec(lx,lz)+'　点乘 '+f(dot)+'　正面直射系数 '+f(Math.max(0,dot))+'　视图法线 '+rot(nx,nz)+'　光向 '+rot(lx,lz):'　长度 0，无法归一化，暂停直射光计算。')
}
function bench242(){
 const {a176Preset,a176Batch,a176Apply,a176Validate,a176Import,A176}=pipeline242();
 const $=x=>document.getElementById(x),copy=x=>JSON.parse(JSON.stringify(x)),out=(f,s,t='text/plain')=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:t}));a.download=f;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
 const range={grid:['细分',4,48,1,24],wind:['风幅',0,50,1,0],time:['秒',0,5,.05,0],noise:['扰动',0,.55,.05,0],light:['光强',0,1.5,.05,.8],env:['环境光',0,1,.05,.25],rough:['粗糙度',0,1,.01,.45],shift:['条纹偏移',0,1,.01,0],threshold:['阈值',0,1,.01,0],width:['边宽',0,.2,.01,.05],level:['色阶（1 连续）',1,6,1,1],glow:['边光',0,1,.05,0],x:['X 米',-10,10,1,3],z:['Z 米',-10,10,1,4],spin:['帆法线 °',-180,180,5,0],eye:['观察轴 °',-180,180,5,0]};
 const keys=Object.keys(range),p={view:'着色',fore:true,base:'#e0682c'},slots={};for(let k of keys){let [name,a,b,c,d]=range[k];p[k]=d;$(keys.indexOf(k)<12?'sliders':'axis').insertAdjacentHTML('beforeend','<label>'+name+' <b id="o'+k+'"></b><input id="'+k+'" type="range" min="'+a+'" max="'+b+'" step="'+c+'" value="'+d+'"></label>')}
 const init=copy(p),ctx=$('screen').getContext('2d');
 function draw(){
  $('base').value=p.base;$('view').value=p.view;$('fore').checked=p.fore;
  for(let k of keys){$(k).value=p[k];$('o'+k).textContent=p[k]}
  $('read').textContent=paint242(ctx,p)
 }
 for(let k of Object.keys(p))$(k).oninput=()=>{p[k]=k==='fore'?$(k).checked:keys.includes(k)?+$(k).value:$(k).value;draw()};
 $('small').onchange=()=>$('screen').style.width=$('small').checked?'96px':'100%';
 $('reset').onclick=()=>{Object.assign(p,init);draw()};
 for(let k of ['A','B']){
  $('save'+k).onclick=()=>{slots[k]=copy(p);$('snap'+k).src=$('screen').toDataURL();$('load'+k).disabled=false;let {A,B}=slots;$('delta').textContent=A&&B?'变化项　'+(Object.keys(p).filter(t=>A[t]!==B[t]).map(t=>(range[t]?.[0]||({view:'视图',fore:'前景',base:'底色'})[t])+' '+A[t]+' → '+B[t]).join('，')||'无'):'已记 '+k};
  $('load'+k).onclick=()=>{Object.assign(p,slots[k]);draw()}
 }
 $('png').onclick=()=>{let a=document.createElement('a');a.href=$('screen').toDataURL();a.download='帆面.png';a.click()};
 $('json').onclick=()=>out('帆参数.json',JSON.stringify(p,null,2),'application/json');
 $('diff').onclick=()=>out('帆面对照.csv',csv([['记录',...Object.keys(p)],...Object.entries({...slots,当前:p}).map(([k,r])=>[k,...Object.keys(p).map(t=>r[t])])]));
 $('file').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let r=JSON.parse(await f.text());if(!r||keys.some(k=>{let [,a,b,step]=range[k],v=r[k];return !Number.isFinite(v)||v<a||v>b||Math.abs((v-a)/step-Math.round((v-a)/step))>1e-6})||typeof r.fore!=='boolean'||!/^#[0-9a-f]{6}$/i.test(r.base)||![...$('view').options].some(o=>o.value===r.view))throw Error();for(let k of Object.keys(p))p[k]=r[k];draw();$('notice').textContent='已读回 '+f.name}catch{$('notice').textContent='未读入，请选择本页保存的帆参数 JSON。保留原画面。'}finally{e.target.value=''}};
 draw();
 let c=a176Preset(),preview=[];
 const cols=['编号','源名称','引用','参数','校验','生效批次'],describe=a=>a.type==='texture'?[a.width+'×'+a.height,A176.kind[a.kind],a.space,a.compression,a.mips?'含缩小层':'无缩小层'].join(' '):a.type==='material'?a.color:a.type==='mesh'||a.type==='skeletal'?a.tri+' 面 '+a.unit:a.bones+' 骨';
 function report(){let check=a176Validate(c);return [cols,...c.assets.map(a=>{let r=check[a.id];return [a.id,a.name,a.refs.join('/')||'无',a.type==='animation'?a.frames+' 帧':describe(a),r.ok?'通过':(r.errors.length?'错误 ':'阻塞 ')+[...r.errors,...r.blocked].join(' / '),c.committed[a.id]?.revision||'无']})]}
 const table=rows=>'<table>'+rows.map((r,i)=>'<tr>'+r.map(t=>i?'<td>'+t+'</td>':'<th>'+t+'</th>').join('')+'</tr>').join('')+'</table>';
 function refresh(note=''){
  let checks=Object.values(a176Validate(c)),good=checks.filter(t=>t.ok).length,err=checks.filter(t=>t.errors.length).length;
  $('list').innerHTML=table(report());$('apply').disabled=!preview.length;$('pre').textContent=note+'　'+preview.map(t=>'#'+t.id+' '+t.changes.map(x=>x.key+' '+x.from+' → '+x.to).join('，')).join('；');
  $('ref15').value=c.assets[14].refs[0];$('tri8').value=c.assets[7].tri;
  $('counts').textContent='通过 '+good+' · 错误 '+err+' · 阻塞 '+(20-good-err)+' · 已有有效版本 '+Object.keys(c.committed).length+'　#15 生效批次 '+(c.committed[15]?.revision||'无');
  $('log').textContent=c.log.join('\n')
 }
 $('batch').onclick=()=>{preview=a176Batch(c,c.assets.map(a=>a.id),'repair');refresh('预览 '+preview.length+' 件')};
 $('apply').onclick=()=>{a176Apply(c,preview);preview=[];refresh('只改了源件。要让变化生效，请导入。')};
 $('commit').onclick=()=>{a176Import(c);refresh('已完成第 '+c.importCount+' 批')};
 $('clear').onclick=()=>{c=a176Preset();preview=[];refresh()};
 for(let [id,n,k] of [['tri8',7,'tri'],['ref15',14,'refs']])$(id).oninput=()=>{preview=[];if(!$(id).checkValidity()||!$(id).value){$('apply').disabled=true;$('pre').textContent='请输入有效正整数，暂时沿用原值。';return}let v=+$(id).value;c.assets[n][k]=n===7?v:[v];refresh('源件已改。要批修请重新预览。')};
 $('export').onclick=()=>out('源件表.csv',csv(report()));$('plan').onclick=()=>out('候选差异.json',JSON.stringify({preview,log:c.log},null,2));refresh();
 function show(){
 let budget=1000/+$('fps').value;$('frames').innerHTML=table(samples);$('slow').textContent='每帧预算 '+budget.toFixed(2)+' 毫秒　GPU 超出帧数　'+['A','B','C'].map(k=>k+' '+samples.slice(1).filter(r=>r[0]===k&&r[3]>budget).length+'/5').join('　')
 }
 $('fps').onchange=show;show()
}
function page(g){
let id=[5,7,10].includes(g)?'assets':[8,9].includes(g)?'perf':'sail';
return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>浮岛风帆 · ${names[g]}</title><style>
*{box-sizing:border-box}body{background:#10161e;color:#e7eef4;font:16px/1.7 system-ui;margin:0 auto;padding:16px;max-width:1130px;overflow-wrap:anywhere}
h1,h2,h3,summary,b,a,output{color:#ffbc78}h1{font-size:clamp(24px,4vw,36px)}h2{margin:4px 0}section,details{background:#192530;border:1px solid #384956;border-radius:12px;margin:14px 0;padding:14px;min-width:0}details{padding:9px 14px}summary,a,button{cursor:pointer}
button,select,input[type=number]{font:inherit;padding:6px 10px;background:#263b50;color:white;border-radius:7px;border:1px solid #57728e}input{max-width:100%;accent-color:#ffac56}input[type=range]{display:block;width:100%}button{margin:3px}button:hover,button:focus-visible,button.hot{background:#ffb765;color:#17202c}button:disabled{opacity:.5}img,canvas{display:block;max-width:100%;margin:8px auto}#read,#counts,#slow{display:block;margin:10px 0;color:#96dcf9}.grid,.col{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.pane{overflow:auto;max-height:400px}th,td{padding:5px 10px;border-bottom:1px solid #4c5e6b;white-space:nowrap;text-align:left}th{position:sticky;top:0;background:#274359}pre{white-space:pre-wrap}nav{display:flex;gap:15px;flex-wrap:wrap}label{display:inline-block}
@media(min-width:820px){.col{grid-template-columns:minmax(0,3fr) minmax(0,2fr)}.sticky{align-self:start;position:sticky;top:10px}}@media(max-width:819px){.col{display:block}}@media(max-width:440px){body{padding:8px}.grid{gap:6px}}
</style><body><nav><a href="#sail">风帆</a><a href="#assets">检查台</a><a href="#perf">帧样本</a></nav>
<h1>${pad(g+1)} / 浮岛风帆 · ${names[g]}</h1><p>${how[g]} <a href="#${id}">去本组练习 ↓</a></p>
${data.slice(g*4,g*4+4).map(([t,,b,o,m,c],i)=>'<details '+(i?'':'open')+'><summary>'+pad(g*4+i+1)+'　'+t+'</summary><p>'+b+'</p><p>'+o+'</p><b>做完再查</b>　'+c+'<details><summary>看看一份示例</summary>'+m+'</details></details>').join('')}
<section id="sail"><h2>01 / 风帆</h2><p>先记 A，只动一个旋钮，记 B。对照图在下方，关页前请另存文件。方向尺的转角只用来验算光照，画面机位固定。</p>
<div class="col"><div class="sticky"><select id="view" aria-label="视图"><option>着色</option><option>网格</option><option>UV</option><option>遮罩</option><option>深度</option></select> <label><input type="checkbox" id="fore">前景桅杆</label> <label><input type="checkbox" id="small">96 像素</label>
<canvas id="screen" width="640" height="392" aria-label="固定底边的风帆"></canvas><button class="hot" id="saveA">记 A</button><button id="saveB">记 B</button><button disabled id="loadA">还原 A</button><button disabled id="loadB">还原 B</button><button id="reset">复位帆面</button><output id="read"></output><p id="delta"></p></div>
<div><label>底色 <input type="color" id="base"></label><div id="sliders" class="grid"></div><h3>方向尺</h3><div id="axis" class="grid"></div></div></div>
<div class="grid"><img id="snapA" alt="A"><img id="snapB" alt="B"></div>
<button id="png">当前 PNG</button><button id="json">保存参数</button><button id="diff">对照 CSV</button> <label>读回帆参数 <input type="file" id="file"></label><span id="notice" role="status"></span>
<p>这是二维教学简图。网格、深度、UV 和遮罩在裁剪前显示，深度只区分前后。光照用一个方向和近似高光，每个三角形取一个颜色。打开「绘图源码.js」查具体算法。</p></section>
<section id="assets"><h2>02 / 资源检查台</h2><p>模拟数据与网站管线实验使用同一套初始规则。先导入，再预览所有改动，应用后重新导入。改数字只会更新表内字段，不会加工真实模型。下表可左右滚动。</p>
<label>8 号面数 <input id="tri8" required type="number" min="1" max="999999"></label> <label>15 号骨架编号 <input id="ref15" type="number" required min="1" max="999"></label><p><button class="hot" id="commit">导入</button><button id="batch">全量预览</button><button id="apply">应用预览</button><button id="clear">重置检查台</button></p><output id="counts"></output><p id="pre"></p><div id="list" class="pane" tabindex="0"></div><pre id="log"></pre><button id="export">源件表 CSV</button><button id="plan">候选差异与日志</button></section>
<section id="perf"><h2>03 / 出港帧样本 · 教学模拟</h2><p>同一路线，1920 × 1080，预热后取连续五帧。A 原样，B 只减透明层，C 相对 A 只停动画。透明段包含在 GPU 时间里，动画段包含在 CPU 时间里。教学样本不对应实际设备。</p>
<label>目标帧率 <select id="fps"><option>60</option><option>30</option></select></label><output id="slow"></output><div id="frames" class="pane" tabindex="0"></div></section>
<script>const csv=${csv.toString()},samples=${JSON.stringify(samples)};
${pipeline242.toString()}
${paint242.toString()}
(${bench242.toString()})();</script></body></html>`
}
async function pack(g){
 let o={'先读我.html':page(g),'绘图源码.js':paint242.toString(),'出港帧-教学模拟.csv':csv(samples),'原始资源.json':JSON.stringify(pipeline242().a176Preset().assets,null,2),'阅读索引.csv':csv([['主题','原文链接','阅读问题'],...refs])};
 for(let n=g*4+1;n<=g*4+4;n++)o[pad(n)+'-练习.csv']=sheet(n);return o
}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 ta242'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
[data-v40-key^="2|技术美术|"][data-v38-jump],[data-v40-key^="2|技术美术|"][data-v38-jump] span{white-space:normal!important;min-width:0!important;max-width:100%!important;line-height:1.5;overflow-wrap:anywhere;height:auto!important}
.ta242-kit,.ta242-steps,.ta242{scroll-margin-top:160px;overflow-wrap:anywhere}
.ta242-kit summary,.ta242-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.ta242-kit summary:after,.ta242-steps summary:after{content:' ＋'}
.ta242-kit details[open]>summary:after,.ta242-steps details[open]>summary:after{content:' －'}
.ta242 a,.ta242-kit a,.ta242-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.ta242-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.ta242-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.ta242-kit details{margin:7px 0}.ta242-kit p{margin:6px 0}.ta242-kit button{white-space:normal}
.ta242-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.ta242-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.ta242-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
.ta242-diff{white-space:normal;flex:1 1 100%;min-width:0}.ta242-diff button{white-space:normal;margin:4px}.a176-bar:has(#a176-audit){flex-wrap:wrap}#r157-diff-csv{margin:8px 0}#a176-audit{width:100%}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">莉莉丝 · 技术美术实习 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>浮岛风帆 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，按本课步骤试一次，再填「'+pad(n)+'-练习.csv」。</p><details '+(n===1?'open':'')+'><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>下一组可读回帆参数。管线练习另存日志，重开时从初始批次开始。</p></details>','study225 material225 ta242-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-浮岛风帆-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 帆上的白条怎么画出来？':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>半小时读'+job+'的工作内容，半小时打开风帆。一小时标注网格和着色，一小时试桅杆遮挡，最后一小时重开文件复现差别。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 ta242-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"岗位里的渲染问题如何观察？"],[45,"把脚本和着色能力分开举证。"],[5,"先试一题方向计算。"],[41,"你更想设计工具还是画效果？"],[20,"玩家远处能认出什么？"],[39,"把扬帆写成一次触发。"],[15,"调高阈值会留下哪一部分？"],[19,"反馈从第几秒开始？"],[17,"何时决定主色？"],[16,"用最少输入重现空帆。"],[46,"让同事从空白页打开样例。"],[23,"先检查源件再交场景。"],[21,"追一次木箱引用。"],[22,"法线图该怎么读？"],[24,"坏件能盖掉上个版本吗？"],[32,"写给动画师的失败行。"],[10,"只改变粗糙度。"],[44,"不要透露木箱错误的答案。"],[36,"数出超时帧所占比例。"],[35,"组数变化能证明提速吗？"],[47,"哪些数字能支持你的结论？"],[48,"尝试讲清一个代价。"],[31,"限时列出待改字段。"],[34,"怎样排除其他卡顿原因？"],[17,"给美术要求配一个旋钮。"],[20,"缩小看轮廓。"],[12,"撤去主光再看布面。"],[43,"写一条同事能照做的建议。"],[21,"从模型追到贴图。"],[5,"先约定米与坐标轴。"],[23,"场景何时更新？"],[25,"贴图占用如何估算？"]];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.ta242=n;set('.v40-lesson-head h2',title);intro(el,n);
 if(goal){let jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(n===1&&legacy){let x=make('<details><summary>另存原版「从网格到像素」与 OBJ 模型</summary></details>');q('details',x).append(legacy);q('.ta242-kit',el)?.append(x)}
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(moreRefs[n]?'　<a target="_blank" rel="noopener" href="'+moreRefs[n][1]+'">'+moreRefs[n][0]+' ↗</a>':'')+(n===1||n===48?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 let speak=["先想一想，只给出帆角的位置，还缺什么才能看到白条？","最前面那根桅杆没有挖掉帆布，它只占住了一部分画面。","把颜色从常量变成可以选的色值，美术就能自己试配色。","细分让布边更容易弯曲，代价先从每个方向多出来的格子算起。","问光从哪儿来时，先把离得多远这件事单独放一边。","两个单位方向越接近，点乘就越靠近一。","把帆转过去，朝前的那一面还在，世界里的「前」却换了方向。","布面有风也得系得住，先决定哪些点不能动。","三张图看起来都有颜色，存的却可能是完全不同的量。","先只动其中一项。","想象同一支船队的不同帆色，哪些修改应该影响全队？","把直射拿掉，布料还看得见，下一步就要查剩下的光从哪里来。","把决定位置和决定颜色的代码分开找。","帆没动，条纹也可以从一边移到另一边。","先看灰度，再猜第一处缺口在哪里。","东西消失时，先问几何还在不在。","美术说「亮一点」，你还需要知道他指的是哪一部分。","先看分界线落在哪里，再讨论需要几档。","风开始吹的那一刻，是谁把数值传给材质？","把图缩小，先前吸引你的细节可能就不见了。","木箱上没有一条坏数据，也可能被贴图挡在场景外。","读进一张法线图之前，先问它的三个通道表示什么。","先看源表，再回头看场景为何没变。","看得见旧动作，仍需确认新动作是否已进场。","拿到一张压缩图片时，先问它到显存里用什么格式。","远处的桶口只占几个像素，还需要保持原来的边数吗？","物件数量相同，组织这些工作的方式可以不同。","两盏灯同名同贴图，也可能被美术调成了不同颜色。","错误会顺着依赖往上传，修复要从能直接动手的地方开始。","上限写着一万二，刚好一万二算不算合格？","先读一行旧值到新值，再决定是否接受整批修改。","把它交给一个看不到你屏幕的人，看看还差哪条信息。","没有路线和采样位置，另一次捕获可能在拍另一片海。","花时间最多的部分值得先查，原因还要通过单项实验确认。","合在一起提交以后，屏幕上的浪花仍然要画出来。","留给一帧的毫秒数越少，一次小波动越容易超时。","看到扬帆时卡顿，先把同一刻发生的动作逐个拆开。","告诉读者黑色代表什么，他才能从图里判断问题。","连续发两次出港，帆该从头动还是接着动？","先查有什么能用，再决定缺失时给玩家看什么。","请从木箱无法使用开始画，不必从工具菜单开始。","重点看看哪些时刻不能允许写入。","一条好提示也会说明哪些决定需要找人确认。","你在旁边教会的步骤，下次独立使用时可能仍会卡住。","接手者需要知道如何运行，也需要知道输入从哪里来。","重新开一页，刚才还记得的设置此时最容易暴露遗漏。","先问数字是从哪里来的，再判断它支持哪一句话。","把决定摆在前面，留一条让同事能亲手复查的路径。"][n-1];
 set('.v53-case-heading h4','真实游戏案例 · '+title.split('（')[0]);set('.gcl57-opening',speak);
 let meaning=[["渲染管线","把场景数据变成图像的一系列处理。"],["深度测试","按深度判断一个片元能否通过的过程。"],["材质参数","送进表面计算的可调输入。"],["三角形数","网格拆分出的三角面数量。"],["单位向量","长度为一、保留方向的向量。"],["点乘","两向量对应分量乘积的和。"],["坐标空间","用指定原点和轴描述位置与方向的参照系。"],["顶点位移","绘制时依照输入改变顶点位置的做法。"],["物理材质输入","描述表面反射性质的一组数值。"],["粗糙度与金属度","前者影响微表面反射的分散程度，后者控制金属与非金属的反射模型混合。"],["材质实例","沿用母材质逻辑、另存参数的材质变体。"],["环境光","来自周围环境的照明。"],["顶点与片元","顶点描述网格上的点，片元是图元覆盖采样位置后产生的候选数据。"],["纹理坐标变换","采样之前对纹理坐标做偏移、缩放或旋转。"],["溶解遮罩","用数值场和阈值控制显示范围的办法。"],["着色器调试","通过隔离输入与中间输出定位绘制异常的过程。"],["美术方向","让画面服务于同一个表现目标的一组取舍。"],["分级着色","把连续光照映射到有限的亮度区间。"],["参数绑定","把事件或外部数据对应到效果输入的关系。"],["画面辨识度","玩家在实际尺寸和环境中区分目标的难易程度。"],["资源依赖","一个资源需要另一个资源才可正常使用的关系。"],["导入预设","按用途预先约定的一组导入选项。"],["批量导入","在同一轮中处理多个源件并更新可用版本的操作。"],["最近有效版本","最近一次成功通过检查并投入使用的副本。"],["纹理内存占用","纹理在给定格式和层级下消耗的存储空间。"],["细节层级","按观察条件选用不同复杂度的表现版本。"],["绘制提交","将一组绘制工作交给图形系统执行的过程。"],["资源去重","核实用途和引用后消除不必要副本的过程。"],["资源校验","对源件自身和引用关系逐项检查。"],["边界测试","在临界值及相邻输入上检查规则。"],["预演","只列拟议改动、暂不写入的执行方式。"],["错误日志","保留失败对象、条件与结果的记录。"],["基准帧","保留测试条件、供后续比较的一帧。"],["图形处理瓶颈","图形处理成为限制帧完成速度的主要环节。"],["合批","在条件允许时合并绘制工作的办法。"],["帧预算","在目标刷新节奏下每帧可用的时间。"],["效果开销","执行效果带来的更新和绘制负担。"],["调试着色器","把计算中的某个量映射成可读颜色的辅助显示。"],["事件契约","触发方与接收方对时机、数据及行为的约定。"],["降级处理","原定资源或功能不可用时采用的备用表现。"],["用户流程","使用者为了完成一件事所经过的动作和判断。"],["工具界面","把可用操作、当前状态和后果呈现给操作者的控件组合。"],["可执行的报错","指出失败对象并给出下一步核查办法的提示。"],["可用性测试","观察目标使用者能否在指定情境下完成任务。"],["着色器源码","描述图形管线中可编程计算的源文件。"],["可复现性","在约定条件下再次得到同一结果的能力。"],["性能证据","包含条件、原始记录和比较方式的测量材料。"],["技术评审","团队共同核对方案、代价和适用范围的过程。"]][n-1],ts=all('.gcl-term',el);
 if(ts.length){let term=title.split('（')[1].slice(0,-1);ts[0].innerHTML='<summary>'+meaning[0]+' <small>'+term+'</small></summary><p>'+meaning[1]+'</p>';for(let z of ts.slice(1))if(['Quest','Rigging','Git Tag','Matchmaking','Scene','Gameplay','Timing and Rhythm','Route','Rendering Stage',term].includes(q('summary small',z)?.textContent.trim()))z.remove()}
 if(n===1)q('.ta242-steps details',el)?.setAttribute('open','');
 let core=q('.gcl57-core',el);if(core&&!q('.gcl57-opening',el))core.before(make('<p>'+speak+'</p>','ta242'));

 if(n<48){let next=q('.gcl57-next',el);if(next)next.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 if(!guide)return;for(let p of all(':scope>p',guide))if(p.textContent.includes('完成后交付'))p.textContent='这次请先做　'+fields+'的记录。';
 set('h3','动手做 · '+title,guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=["用风帆的视图菜单和 PNG 留图，进引擎再查帧事件。","在方向尺里改 X、Z 和转角，风幅在上面。","检查台读贴图，帆参数存变体，着色器实验核对高光。","用文本编辑器打开绘图源码，用网格和遮罩排错。","用 96 像素开关核对图案。","检查台只改教学字段。校验交接文件要另开 DCC 和目标引擎。","检查台看源件，三维实例和预算在资源导入管线实验。","用检查台导出源件表和候选差异，建议保留修复前后两份。","用帧样本表练读数，正式捕获请用引擎分析器。","在帧样本和风帆视图间对照，事件先在纸上排演。","用检查台验证按钮状态，另画一张界面改稿。","读回帆参数，保留源码、条件和原始表格。"][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 let submit=all(':scope>p',guide).find(p=>p.textContent.includes('提交文件'));
 let artifact=["渲染阶段图","遮挡对照","参数索引","网格计数表","方向尺算例","明暗三例","坐标换算表","风幅对照","通道清单","高光比较","两份参数","阴天对照表","入口标注","偏移三联图","裁口示意","故障复现单","风格要求表","明暗分区图","事件曲线","缩略图对照","依赖图","两类预设","导入报告","回退日志","纹理估算表","远近对照图","提交组表","重名处理单","三类校验表","临界值表","候选差异","恢复记录","帧捕获单","慢帧拆分表","合批记录","帧预算表","效果对照表","遮罩图例","事件接口","异常矩阵","修复路线图","工具状态图","错误提示","试玩记录","源码索引","复现清单","证据对照","技术说明页"][n-1];
 set('.v40-lesson-head .gcl-output','先交　'+artifact);
 for(let p of all('p',el))if(p.textContent.startsWith('本课请完成「'))p.remove();
 for(let p of all('h4',guide))if(p.textContent.startsWith('完成后交付'))p.textContent=p.textContent.replace('完成后交付','制作阶段目标');
 if(submit){let old=submit.textContent.replace('提交文件：','');submit.textContent='先交　'+artifact+'，附本课练习表。';submit.after(make('<details><summary>用制作软件复做时再补交</summary><p>'+old+'。附版本和复验条件。预演、预测或模拟样本请分开标注。</p></details>','ta242-pad'))}
 for(let p of all(':scope>p',guide))if(p.textContent.startsWith('下一课怎么使用'))p.remove();
 if(n===1)set(':scope>ul>li','给同一面帆留两张图，分别标出角点和白条。',guide);
 if(n===48)set(':scope>ul>li:last-child','标清文件来源、使用许可和自己负责的部分。',guide);
 if(n<48){let f=q('.v202-finish',guide);if(f)f.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 for(let b of all(':scope>button',guide))if(b.textContent.includes('CSV')||b.classList.contains('w222-save'))b.remove();
 set(':scope>.career-source','练习表第一行是字段，第二行是示例。空行从自己的观察开始。',guide);
 let b=make('<button class="secondary">下载本课练习表</button><button class="secondary">另存步骤与资料</button>','actions225');
 b.firstChild.onclick=()=>v40Download(new Blob([sheet(n)],{type:'text/csv;charset=utf-8'}),pad(n)+'-练习.csv');
 b.lastChild.onclick=()=>v40Download(new Blob([csv([['课题','起点','操作','示例','复核','先交'],[title,begin,op,model,check,artifact],refs[g].slice(0,2),['岗位实例',jd],...all('.w222-compare a',guide).map(a=>[a.textContent,a.href])])],{type:'text/csv;charset=utf-8'}),pad(n)+'-步骤与资料.csv');guide.append(b)
}
v40MountLecture=function(root,t,s,m,l,lab=''){
 const el=main(root,t,s,m,l,lab);if(!el||t.name!==role)return el;const n=m*4+l+1;
 if(s===2&&data[n-1])mount(el,n);
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《浮岛风帆》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周看懂一面帆怎样画出来</h3><span class="tag">技术美术</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>技术美术怎么帮助同事查画面？</h4><p>一面帆突然看不见了，先查光还是模型？</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>找出脚本和着色要求</small></li><li>'+link(1,data[0][0])+'<br><small>对照网格与着色</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时读职责，半小时打开样例。一小时对照网格与着色，一小时查遮挡，一小时关页复现。':'先标出一个角点和一段白条。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>隔天再看一次</h4><p>怎么证明白条被挡住了？</p><p>有独立修改记录后，再看'+link(48,'如何展示过程')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 浮岛风帆 →';let p=q('p',sel.parentElement);if(p)p.textContent='切换网格和着色，看看桅杆后面的帆布还在不在。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#ta242-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>先读交付条件</b><p>站内 Unity 工程仓库规范可借来练交接。它没有给出这道风帆题的要求。先约定版本、资源路径和打开方式，再附上你亲手核过的读回步骤。</p>'+link(21,'依赖图')+'　'+link(46,'复现'):'<b>从风帆换到风动植物</b><p>做《浮岛实验室》时，先说清哪排顶点固定，再分别测试风幅与边缘发光。就业实战另备一个可调着色器和一份有修复前后记录的批量工具，附实际引擎工程。</p>'+link(8,'固定底边')+'　'+link(18,'边光')+'　'+link(31,'批量工具'));
 x.id='ta242-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.ta242||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.ta242='1';a.href=addr(1);a.textContent='画一面风帆 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='看一面帆怎样从三角网格变成一块带白条的布。'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#ta242-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>读技术美术实习时看任务</b><p>'+job+'的站内样本涉及脚本、着色器与美术软件。<a href="'+jj+'" target="_blank" rel="noopener">库洛 · 演出方向 ↗</a>还要看具体演出场景。试着把两条要求各配一份可以复查的材料。投递前请核对官网。</p><button type="button">切到实习</button> <button type="button" data-campus>看校招</button>　'+link(13,'着色')+'　'+link(31,'工具'));d.id='ta242-jd';list.before(d);for(let b of all('button',d))b.onclick=()=>{let t=q('#v4-jd-tier');if(!t)return;let o=Array.from(t.options).find(x=>x.text===(b.hasAttribute('data-campus')?'校招':'实习'));if(o){t.value=o.value;t.dispatchEvent(new Event('change',{bubbles:true}));list.scrollIntoView({block:'start'})}}};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>技术美术 · 浮岛风帆</summary><p>解压后打开「先读我.html」，选网格记 A，切着色记 B。用保存参数和读回帆参数跨课复现。风帆用二维图示，帧样本为模拟。要核对材质高光，在着色器实验中固定机位，只改粗糙度，存 A、B 后另存两次取样。</p><p>资源导入实验从第一批开始。看本件错误和依赖阻塞，先导入，再全选、预览修复、应用、重新导入。查 14 号动作的骨架，核实同一角色后修正 15。检查台与网页使用同一组初始资源、规则与回退方式。检查台重开时重置，记得先保存日志。</p>'+link(1,'去第一周 →')+'</details>'));
 if(name==='experiments'){
 let guide=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!guide)return;
 if(id==='shader-studio')guide.innerHTML='<summary>第一步 · 亮斑有多宽？</summary><p>选表面节点，把粗糙度设为 0.12，记 A，再设到 0.84，记 B。核对变化项，比较亮斑的边缘。中心 RGB 只取一个像素。</p>';
 if(id==='asset-pipeline')guide.innerHTML='<summary>第一步 · 木箱为什么没有进场景？</summary><p>运行验证并导入，保存 A。看 4 号木箱依赖的材质，找到 2 号法线图。全选、预览修复、应用，再次导入，保存 B。还剩哪个动作没有骨架？</p>';
 }
};
v204LabManifest.a176Mount=[v204LabManifest.p168Mount[0],'asset-pipeline-v176-core.js?v=20261210-176','pipeline-ui-v242.js?v=242'];for(let k of ['r157LightMount','r157ShaderMount'])v204LabManifest[k]=[v204LabManifest[k][0],'studio-light-ui-v242.js?v=242'];return {pack,data,addr,bench242}})();