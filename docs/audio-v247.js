const au247=(()=>{const role='游戏音频',data=[["让玩家听出检修结果（Player Experience Goal）","","你在夜班列车上更换继电器。按键后，成功就离开，失败要留在原地，普通点击只表示操作已收到。","先在材料包听点击、接通、拒绝。再把检修结果设为拒绝，看看你会不会把按键声误当成功。","同一次操作可以先有点击声，稍后才有接通声。第一个声音不能替第二个保证结果。","分别写下听到的变化和接下来要做的动作。自己知道答案时，只能记为自查。","事件、特征、下一步、条件","拒绝、音高下降、重新检查、车厢底声开启","听觉目标","听觉目标说明玩家凭声音应当得到什么信息。在嘈杂的车厢里，提示要让视线还在仪表上的玩家决定是否离开。","三条声音与动作对照"],["从按键到结果划分事件（Audio Event）","","假定列车需要等待检修结果。请将玩家按键和机器确认画在两条时间线上。","在检修台先点拒绝再点接通。按记录的顺序画三行，给每行标触发方、能否重复和结束条件。","UI_Click 在按下时响，Repair_OK 等待结果。连续按下两次，不能凭第二次点击多放一遍成功提示。","遮住文件名，只读事件表，仍能知道该在何时播、何时不播。","事件、触发方、条件、结束","Repair_OK、检修逻辑、未完成转完成、自然结束","声音事件","声音事件是游戏向音频系统发出的具名操作。资源可以换，程序和声音设计师共同约定的触发时机需要保持一致。","含触发方的事件表"],["哪一条声音可以交给同学（Source Provenance）","","先查材料包中的来源表，把自制合成、自己录制和外部取得分开。","逐一对照文件名、作者或生成方法、用途和证据。给一条没有来源的假设文件标记暂不用。","课堂的接通音由代码合成。若换成自己录的门扣，应补录制日期、地点和制作者。","别人拿到表能找到对应文件。缺少用途依据时不要把它放进对外演示。","资源、来源、证据、用途","ok.wav、课堂合成、生成说明、试做","素材来源","素材来源记录声音从哪里取得、怎样处理及使用依据。两条听起来相同的声音，也可能需要保留完全不同的交接材料。","可用与待确认清单"],["画一张车厢听点图（Soundscape）","","画一条从驾驶室到检修柜的短路。站在门外时，希望先听见什么？","在图上标持续运转声、局部故障声和不随距离变化的界面声。给门内外各写一条可核对的变化。","门外机器的高频可以变暗。确认按钮属于玩家界面，不应因为检修柜隔墙就消失。","同时标出声源和听者。转身时应有变化的层与应当不变的层各找一个。","听点、对象、预期、例外","门外、设备、较暗、界面不变","声景","声景指从某个听者位置感知到的整体声音环境。先划分持续背景和短时信号，后面才知道哪些变化应由场景控制。","门内外听点图"],["录一组不同力度的卡扣声（Field Recording）","","手边有手机和笔盒就可以开始。找安静房间，先录几秒环境，再合上三次盒盖。","固定位置，逐次改变力度，每次之间留空。没有录音条件时用 raw.wav 练习切段，注明是合成替代。","先听接触那一下，再听桌面传来的余响。若轻重听来相同，回看录音设备是否自行调了增益。","保留未经剪辑的原件和设备说明。替代样本不能当作个人现场录音。","文件、设备、动作、备注","raw.wav、课堂生成、三次合盖、替代样本","原声采集","原声采集是把真实动作和周围环境记录成可编辑的素材。多留一点动作前后的空白，下一课才有余地选噪声样本和起音。","原片与录音条目"],["从底噪里剪出第一下（Noise Reduction and Trim）","","把 raw.wav 导入 Audacity。先听开头 0.25 秒，确认还没有卡扣声。","复制轨道。用开头的底噪取得降噪配置，再对副本轻量降噪。截取 0.35 到 0.72 秒，放大两端试短淡化。","原片第一下在 0.40 秒。若选取噪声时也框进了它，处理后卡扣起音可能一起变弱。","把降噪前后在相近电平下轮流试听。若金属尾音变得断续，撤销处理，只保留剪辑版也可以。","原片、噪声区、保留区、听感","raw.wav、0至0.25秒、0.35至0.72秒、待听","降噪与裁剪","降噪尝试减少背景噪声，裁剪决定保留的时间范围。先确定要留下的动作，再听处理是否伤及动作本身。","未处理与清理版"],["对齐卡扣和箱体的起音（Transient Alignment）","","将 snap.wav 和 body.wav 放在两轨，确认两轨都从零开始。","试听单轨和合成。把低音层延迟 40 毫秒，再回到 0。用包里的层间隔也能做同一轮对照。","短促的一下提示接触时刻，低沉的一层提示箱体大小。拉开间隔后，留意它会不会像两次动作。","两轮只改延时。记录间隔和判断，在时间轴标出第一处清晰起音。","层、偏移毫秒、依据、待核","箱体、40、第一下之后、是否像两次","瞬态对齐","瞬态是声音开头或变化处短而迅速的部分。对齐时要找声音真正发力的位置，文件开头可能还有一段空白。","两层时间线"],["不让音量替变体加分（Level Matching）","","把 step1.wav、step2.wav、step3.wav 排到相邻三轨。先把播放位置和监听设备固定。","在副本上用相同设置处理电平，导出后随机改成甲乙丙，比较脚步的材质与轻重，再回看原名。","同一个最高采样值，可能来自一声很短的点击，也可能来自较长的摩擦。峰值相同不保证感觉同样响。","记录校准办法和残余差异。无人协助时写明自己知道素材来源。","版本、办法、比较项、限制","甲、同一增益基准、尾音、非盲听","电平匹配","电平匹配是让待比较声音在尽量相近的播放条件下出现。降低音量偏好带来的干扰后，再判断是否需要这些变体。","三种脚步对照表"],["塑造金属踏板的重量（Sound Layering）","","上一组已经对齐两层。今天先问，玩家踩下去的是薄盖还是厚踏板？","保持短促接触声不变，分别把箱体层设为 0、50、100%。导出两个差别最清楚的版本。","只听接触声容易注意到材质。加入短低音后，检查起音有没有被盖住，是否还跟得上脚落下的画面。","交两段同长度对照和一次静音拆层，注明最终保留哪一轨及原因。","动作、接触层、箱体量、意图","踏下、保持、50%、较厚","音效分层","音效分层让不同素材分别承担接触、重量和余韵等作用。每添一层，都可以先关掉它，检查玩家会失去哪条信息。","轻重踏板双版本"],["给维修成功和失败留出区别（Interaction Cue）","","关闭车厢底声，先熟悉 click.wav、ok.wav 和 deny.wav。","打开底声，把音量保持不变。在提示辨认里先播放再选答案，记录最容易听错的两个事件。","若第一次点击就像成功音，玩家可能提前离开。试缩短点击音，保留成功音的第二个音符。","记下播放条件、错配方向和尝试次数。把可见文字作为另一条反馈通道。","实际、所选、条件、修改","普通点击、接通、假设误认、缩短点击","交互提示音","交互提示音在操作或状态变化时传递结果。短时间先后出现的两声，尤其需要检查玩家会把哪一声当成最终确认。","提示辨认记录"],["车厢里哪些声音需要一直响（Ambience）","","单听 cabin.wav。请用秒数记下重复的节奏，想象列车停电时哪些层会消失。","在检修台播放整段车厢，加入脚步，再把车厢调到零。分开记录持续声、局部物件和玩家动作。","通风是持续底声，鞋底接触是离散事件。停下脚步以后若仍有相同节奏，先检查底声本身。","指出一处容易暴露循环的细节和一种替代方法。说明断电是否应停止它。","层、开始、结束、断电","通风、通电、断电、淡出","环境声","环境声让玩家听出所在空间和持续活动。将可停掉的设备拆成单独一层，关机时就不必连整间车厢都静音。","环境分层与停机表"],["量出提示和背景的落差（Dynamic Range）","","先把结果选为接通，底声调低，保存 A。记住设备音量，后面别再改它。","把底声提高保存 B。查看最高采样、整段均方根与提示出现处，分别听一次。","峰值没有触顶，提示仍可能被掩盖。请标出它最难辨认的那一刻，别只交一个全段数字。","两版长度和结果必须相同。注明测量窗口，峰值与均方根之差不能当成整部游戏的动态范围。","条件、测量窗口、风险、复核","繁忙、同一段4秒、提示被盖、切回安静","动态范围","动态范围描述较弱与较强声音之间的跨度，具体数值取决于测量方法。对这段短练习，先说明在比哪两处，再给出读数。","安静和繁忙两次观察"],["给提示腾出频段（Equalization）","","让底声与拒绝提示同时出现。先静音底声确认提示原本完整，再恢复混音。","把两条素材分轨导入。只在背景轨用滤波曲线均衡器试一处小幅衰减，旁通对照，记中心频率和增益。","若削弱背景后提示更清楚，但车厢像忽然停机，说明背景的识别特征可能也被削掉了。","写清改了哪一轨。保留旁通版本，听一次没有提示时的背景。","轨道、改动、对照、代价","背景、局部衰减、旁通、检查机械质感","均衡","均衡通过调整不同频率成分的增益来改变声音。分频则把信号按频率范围拆开处理，两者用途有别。","均衡前后分轨"],["提示出现时短暂降低背景（Ducking）","","在同一个四秒场景中让提示和通风同时响。先把避让设成 0%。","保存 A，再把避让调到 60% 存 B。听提示前、提示中和恢复后的底声，查看包里的增益变化。","背景原增益 0.5，在完全避让时剩 0.2。它应在提示结束后回来，否则下一段会显得空。","不要动提示音量。若背景恢复像突然开机，下一轮只改释放时间。","背景增益、避让量、最低增益、复原","0.5、60%、0.2、0.5","自动避让","自动避让指关键信号出现时暂时降低其他声音的增益。它有进入与恢复两个阶段，整轨永久拉低无法检验这两个时刻。","背景避让曲线"],["转身后信标在哪边（Stereo Panning）","","从顶栏的空间音频实验开始。默认巡航位置是 2、2，信标 A 在 8、2，听者面朝东。","保持位置不动，按 Q 左转一次再按 R 转回。查看一号声源的距离和声像，同时检查总线增益。","面朝东时信标在前方，声像为 0。转向北，它到了右侧，声像为正，距离仍是六格。","同一声源，两次仅朝向不同。听不出左右时先检查设备是否为单声道。","朝向、距离、声像、对象","北、6、右侧1、信标A","立体声声像","声像是声音在左右声道间呈现的位置。二维模型可以显示横向方向，不能仅凭居中的声音分辨前方与后方。","两次转身定位图"],["隔墙与开门的同点对照（Occlusion）","","重置为推荐混音。别移动听者，选中一号信标，把当前设置存 A。","关掉遮挡存 B。再恢复 A，用绘墙模式移除第 6 列第 2 行的墙，比较只开一个缺口和全局关闭。","信标 A 的总线后增益从 0.0544 变到 0.17。遮挡也改变低通，不能把所有听感差异都归给音量。","把坐标、朝向和截止频率写在同一行。核对另一声源是否也跟着变了。","对象、遮挡、低通Hz、总线后增益","信标A、开、700、0.0544","声音遮挡","声音遮挡描述传播路径被障碍物阻隔时发生的变化。此处用直线检测、增益和低通做近似，移墙只是开门的课堂替代。","隔墙与开门对照"],["写一段可以认出的音乐动机（Musical Motif）","","听 theme.wav，把头三个音的走向画出来，再用手打出节奏。","在四秒混音里比较常态和警报。保留前面三个音的顺序，另加短促节拍，试着哼出不变的部分。","常态能听出上行轮廓。警报时即使多一层紧张节奏，仍希望玩家知道自己留在同一辆车上。","把不变部分和新增部分各写一行。不要用加大总音量代替变奏。","段落、保留、变化、目的","警报、上行三音、节奏加密、紧迫","音乐动机","音乐动机是一小段能被再次认出的节奏或旋律材料。把同一动机放在不同状态里，可以维持地点或人物的连续性。","动机和变奏标记"],["跨过第二十秒不露接缝（Seamless Loop）","","打开 20 秒的 cabin.wav。先把最后半秒和开头半秒接在一起听。","用包里的跨缝试听，再在软件里把原件首尾相接复制三次。标出 20 秒和 40 秒附近发生的变化。","首尾数值相近仍可能有节奏断裂。检查稳态底声是否忽然抽空，机械脉冲是否多跳了一次。","报告至少两个循环点和一段跨缝试听，若没实际听完三轮，标出已测范围。","文件、接点、检查、结论","cabin.wav、20秒、底声连续性、待听","无缝循环","无缝循环指一段音频回到起点时仍能保持预期的听觉连续性。样本接近零只减少一种突变，不能保证节奏和余响自然。","两处接缝标注"],["把常态、警报、断电分成三层（Adaptive Music）","","设列车常态有底声和旋律，警报要增加节奏，断电时机器停转。","从常态切到警报，再切到断电。按音乐、环境、操作反馈三列记每次应当保留、加入或结束的层。","断电时旋律和电机应退下，玩家的界面反馈仍要工作。若把输出总线静音，这个提示也会一起消失。","分别试听三种状态。把空间巡航的探索、危险、成功另画一张表，说明成功与断电的差别。","状态、音乐、环境、界面","断电、退出、停机、保留","自适应音乐","自适应音乐会随游戏状态改变段落或声层。这里先让多个声层共享时间位置，避免每次警报都重播乐句开头。","三态声层表"],["警报来得及吗（Transition Timing）","","模拟题要求 150 毫秒内响应。先约定从故障事件到警报第一声开始计时。","在台上把警报延时分别设为 80 和 200 毫秒导出。对照时间轴，试连续两次请求警报，再按断电。","80 毫秒的设计值还给设备留有余量。若音乐下一拍要等半秒，就让警报先响，音乐稍后进入。","分开写计划时刻、文件内起点和真机延迟。只有前两项时，硬件表现写待测。","事件、计划毫秒、约束、真机","故障、80、150以内、待测","过渡时机","过渡时机决定新声音从什么时候进入，淡化时长决定进入后多久达到目标。把两者分别记下，才能判断警报慢在哪里。","响应时间线与打断表"],["让事件带着条件去播放（Event Authoring）","","取出第二课的事件表。这次要把文字规则变成能触发的事件对象。","在检修台先卸下结果绑定，再按一次检修。恢复后对比日志。用 FMOD 时新建事件，放入对应文件并记下事件路径。","即使听见点击，结果事件也可能没有资源。日志要分别写请求、资源解析和实际播放。","保留正常与缺绑定各一例。若没在中间件里运行，提交连接草图并标未接入。","请求、资源、分组、状态","Repair_OK、ok.wav、提示、已映射","事件制作","事件制作把素材、播放方式和控制条件组织成游戏能调用的对象。名字对应得上只是第一步，还要确认对象真的持有可播放的内容。","事件对象与路径记录"],["连走六步会重复几次（Random Container）","","准备三条脚步。在检修台把步序设为允许相邻重复，保留默认种子。","记下六个编号，切成避免连号再试。换另一个种子复做，并在中间件中检查自己的随机容器设置。","三种脚步可以按不同顺序出现。避免相邻重复仍可能形成一二一二的规律。","提交两串编号和规则。不要凭一段六步录音声称各种声音出现概率相等。","种子、规则、检查、结论范围","23、避免连号、五对相邻、仅本轮","随机容器","随机容器从候选素材中选一条播放。候选数量、权重和重复限制一起决定玩家连续行动时能听到什么。","可复跑的脚步序列"],["用距离驱动危险强度（Real-Time Parameter Control）","","把空间巡航切到定位侦听器，找到 11、8 的警报。保持危险半径五格，先把听者放在 11、3。","再定位到 11、6 和 11、8。查 RTPC，从距离推算强度，回到圈外看危险层会不会退掉。","模型强度是 1 减距离除以半径，再限制在 0 到 1 之间。距离两格时强度 0.6。","把横轴标为距离，纵轴标为强度。至少验证边界、圈内和中心三个点。","距离、半径、预期、实测","2、5、0.6、待测","实时参数控制","实时参数控制让游戏数值连续影响音频属性。危险强度是输入，节奏层目标增益是输出，二者通常还隔着一条映射曲线。","三点参数图"],["把总线推到最忙的一刻（Mix Headroom）","","给警报、脚步、音乐和接通提示安排一次重叠。先看表头，弄清楚读数在处理前还是处理后取得。","调高底声和箱体，再试总输出增益。先看未截断峰值与越界样本数，出现越界就回退，重新导出。","峰值为 0.5 时，离满刻度约 6 dB。播放器的试听旋钮不会修好文件内部的过载。","写下各层设置和最忙时段。交付版不能保留越界样本，单独标注未做真峰值检测。","版本、测点、观察、处理","繁忙、输出前、峰值偏高、降低混音增益","混音余量","混音余量表示当前电平到约定上限还有多大空间。单独听每轨都正常，多个声音叠加时仍有超出范围的可能。","压力场景峰值表"],["把声音库交给运行版本（SoundBank）","","提取事件表中检修台用到的文件。先对照包里的清单，看缺少一项时哪个事件会无声。","先切未载入再切已载入，记录检修请求。在 Wwise 工程中另查平台、语言、生成输出和加载成功后再发事件的顺序。","本练习的清单只模拟依赖关系。把一组 WAV 放进文件夹，并不会得到引擎可加载的 SoundBank。","列明目标、库名、依赖和加载结果。没有生成工程产物时写「清单模拟」。","平台、库名、状态、影响","课堂、Depot、未载入、结果无声","声音库","SoundBank 是运行时要用的音频结构及相关媒体信息的构建产物。事件可能已经存在于制作工程里，目标平台却还没有拿到最新版本。","声音库交接清单"],["同一个动作为什么响了两次（Event Binding）","","先在维修港拾取第一块电芯。保持原地再按 E，数一数事件记录增加了几行。","新开任务，取消拾取绑定走相同路线。再恢复绑定，比较玩法、事件和声音。画出进入场景注册、离开注销的两个时间点。","第一次拾取成功，第二次提示已收集。若状态只改一次却响两次，应检查重复通知与重复订阅。","给每个事件标出唯一触发方。把无资源、静音和没有事件分开。","动作、状态、事件、播放","再次拾取、已收集、无新增、无","事件绑定","事件绑定把玩法通知连接到音频操作。场景重进后保留旧监听，可能使一次通知执行多次播放。","拾取联调记录"],["距离翻倍后声音还剩多少（Distance Attenuation）","","选信标 A，关闭遮挡，半径设 8，使用线性曲线。把听者放在 4、2。","再放到 2、2。记录测得的 4 格和 6 格，另选 8、10 试半径边界。若要比较两倍距离，可再试 10、2。","半径内系数为 1 减距离除以 8。四格时为 0.5，八格时为零。还要乘声源与总线增益。","换曲线前保留原表。在同一位置算一次完整乘积，再对照界面。","距离、系数、声源增益、总线后","4、0.5、0.8、0.34","距离衰减","距离衰减描述听者离开声源时增益如何变化。选曲线的依据是希望玩家从多远开始注意它，真实引擎的距离单位还需另行换算。","三点距离曲线"],["离开场景后谁来停止循环（Voice Lifecycle）","","在空间实验启用声音。先记下持续声源和音乐层的数量，再试听一次采集反馈。","添加一个声源再删除。关闭声音，确认持续声和音乐层释放。另在检修台连按同一状态，观察是否重新启动。","一次性的采集声能自然结束，车厢循环必须有管理它的对象。关小音量仍可能占着播放资源。","给自然结束、主动停止和被新状态替代各举一个例子，附停止前后计数。","对象、启动、停止、检查","通风、通电、断电、循环数减少","声部生命周期","声部生命周期描述一份播放实例从创建到停止与释放的过程。监听者离开听距时听不见声音，并不能证明实例已经销毁。","启动与停止时序图"],["先写问题再做听辨（Listening Test）","","请听者只回答「收到按键、维修成功、维修失败」中的一个。先说明三个选项，不展示播放顺序。","在检修台完成一轮，再换另一套背景。固定设备和音量，记录实际事件与选择。无人协助时用自查标记。","若成功常被听成普通点击，先查二者的音程和节奏是否太近。记录正确数之外还要留下误认方向。","标明试听条件、次数、是否事先知道顺序。脚本选择只验证界面，不列入听者结果。","听者、实际、选择、条件","自查示例、点击、成功、车厢开","听辨测试","听辨测试用明确问题收集声音被怎样识别的证据。一个人连续听同一顺序会逐渐记住答案，需要在记录中说明。","带条件的误认记录"],["只修改最常错的一对（A/B Comparison）","","从上一张表挑一种误认。没有听者数据时，把「车厢掩住拒绝音」写成待验证假设。","固定拒绝和车厢，存 A。只提高避让量存 B。来回切换复听，导出记录，核对两版其他参数。","如果底声起伏太明显，哪怕提示更突出也要保留这个代价。下一轮再单调恢复时间。","说明保留哪版以及还有什么无法判断。没有真听者时不能写识别率改善。","假设、变量、固定项、代价","提示被盖、避让量、同一底声、起伏可能加大","对照试听","对照试听用尽量相同的条件比较两个版本。只动一个参数，才更容易追查差异来自哪里。","带参数的两版混音"],["交付前再查一遍素材（Delivery Audit）","","把导出的混音与源轨分开放。请另一位同学拿着事件表逐项找文件。","核对最终文件名、版本、格式、制作者、对外使用范围和使用它的事件。用新目录试开一个导出文件。","改名后的脚步文件能播，但事件表还指向旧名，仍然交接失败。第三课查来路，这次查实际采用了哪一版。","移除未使用素材的交付副本，原件留档。待确认来源不要混入可公开版本。","交付文件、引用、来源、核对","ok.wav、Repair_OK、课堂合成、能独立打开","交付核对","交付核对逐项确认成品和它依赖的文件、说明及使用范围一致。最终交付者要能沿着一个事件追到具体版本。","资源与事件终版清单"],["录一段能看懂的交互演示（Implementation Reel）","","先给评审看一次检修操作，再做一次只改变背景的对照。最后留一屏事件表解释为什么这一声会响。","录屏时明确捕获系统内的游戏声，回放检查画面、声音和字幕。附三种触发、一次循环和一处空间变化的定位时间。","同一段里先出现普通点击，再出现结果。字幕分别标出两个触发点，评审就能判断声音早了还是晚了。","给出本人职责、素材来源和工程限制。浏览器练习与引擎实录分别标注，提交前在另一播放器复听。","时间、动作、听点、证据","开头、点击检修、结果与按键分离、事件记录","交互音频演示","交互音频演示用能复查的操作展示声音如何随游戏变化。剪辑应保留输入与反应之间的时间关系，便于别人判断接入是否正确。","带时间定位的演示说明"]],jd='https://kurogame.jobs.feishu.cn/campus/m/position/7674895755848648979/detail',jj='https://lilithgames.jobs.feishu.cn/intern/position/7705998354740545843/detail',
names='听觉目标与事件 原声与剪辑 动作与环境 混音与空间 音乐与状态 中间件控制 引擎联调 听测与交付'.split(' '),refs=[["GameRes · 声音功能设计","https://www.gameres.com/863001.html","读需求转化为功能的过程。制作音色前，谁先告诉你机器已修好？"],["Audacity · 降噪","https://manual.audacityteam.org/man/noise_reduction.html","找 Noise Profile，检查取样段是否真的只含背景噪声。"],["GameRes · 游戏音频不完全指南","https://www.gameres.com/863651.html","写下环境、反馈和动作三类素材的区别，标记需要持续播放的对象。"],["FMOD · 混音","https://fmod.com/docs/2.04/studio/mixing.html","沿信号路径找输入和总线。只降低通风声时，该调整哪条通路？"],["MDN · 按时间排布声音","https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Advanced_techniques","查找声音调度的例子。为什么警报不适合等下一个小节？"],["FMOD · 制作事件","https://www.fmod.com/docs/2.04/studio/authoring-events.html","先找事件实例与触发条件。玩家连按时，哪一层决定重复播放？"],["Audiokinetic · 游戏声音接入","https://www.audiokinetic.com/download/documents/TheWwiseApproach.pdf#page=5","从事件到 SoundBank 再到游戏触发。用这条顺序检查缺少哪一环。"],["FMOD · 性能分析","https://fmod.com/docs/2.04/studio/profiling.html","区分触发、实际播放和资源占用。演示里怎样让评审看到哪一次调用发出了声音？"],["Unreal · 声音衰减与遮挡","https://dev.epicgames.com/documentation/unreal-engine/sound-attenuation-in-unreal-engine?lang=en-US","对照距离曲线和遮挡滤波。请单独验证每一处设置。"],["Godot · 音频流","https://docs.godotengine.org/en/stable/tutorials/audio/audio_streams.html","查找循环和导入设置。判断哪些资源要持续，哪些自然结束。"],["Unity · 空间混合","https://docs.unity3d.com/ja/6000.0/ScriptReference/AudioSource-spatialBlend.html","比较贴着界面的二维声音和来自门后的三维声音。"],["Audacity · 淡入淡出","https://manual.audacityteam.org/man/fades.html","在切口施加短淡化，听听动作开头是否仍然清晰。"],["Audacity · 响度标准化","https://manual.audacityteam.org/man/loudness_normalization.html","先看设定作用在哪些声道，再比较处理后保留下来的音色。"],["GameRes · 游戏音频工业化流程","https://www.gameres.com/905794.html","分列制作、接入、联调需要的文件与负责人。"],["MDN · 网页游戏的声音","https://developer.mozilla.org/en-US/docs/Games/Techniques/Audio_for_Web_Games","先找音乐、事件与加载方式，再用一个例子说明触发时间。"],["Godot · 三维播放器","https://docs.godotengine.org/en/4.4/classes/class_audiostreamplayer3d.html","查找最大距离和衰减模型。把你在浏览器用的格数换成项目单位。"]],
sources=[refs[0],refs[13],refs[6]],moreRefs=Object.fromEntries([13,5,13,8,11,11,12,12,11,0,9,12,12,5,10,8,14,9,3,11,6,0,8,3,9,5,15,14,0,12,13,6].map((k,i)=>[i+1,refs[k]])),
brief='先弄清想让玩家听出什么，再看素材如何跟着一次游戏操作发声。',
how=['只用浏览器就能先听三声，再试一次检修。声音默认关闭，先把试听音量调低。','导入 raw.wav，前 0.25 秒只有底噪。用 snap 与 body 练两轨对齐。','固定脚步顺序，改变箱体层。单听和混音各存一轮。','用四秒混音做对照。练朝向与隔墙时，从顶栏互动实验进入空间巡航。','单听 theme，检查 cabin 的接缝，再比警报的进入时刻。','在检修台试步序、加载和缺绑定。另用巡航实验观察连续参数。','先做清单模拟，再用自己的中间件和引擎工程联调。','先保存听辨条件和两版设置，再导出试听文件与选择记录。'];
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}

function wav(data,rate=24000){let b=new ArrayBuffer(44+data.length*2),v=new DataView(b);function str(off,s){for(let i=0;i<s.length;i++)v.setUint8(off+i,s.charCodeAt(i))}str(0,'RIFF');v.setUint32(4,b.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,data.length*2,true);for(let i=0;i<data.length;i++)v.setInt16(44+i*2,Math.round(Math.min(1,Math.max(-1,data[i]))*32767),true);return b}

function railSounds(){
 const rate=24000,pi=Math.PI*2,sin=Math.sin,crop=x=>Math.min(1,Math.max(0,x)),mk=(len,f)=>Float32Array.from({length:Math.round(rate*len)},(_,i)=>f(i/rate,i)),at=(v,t)=>v[Math.round(t*rate)]||0;
 function rand(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
 const bell=(t,h,d)=>t>=0&&t<d?sin(pi*h*t)*Math.min(1,t/.006,(d-t)/.04)*Math.exp(-3*t/d):0;
 let R=rand(4302),snap=mk(.23,t=>.4*(R()*2-1)*Math.exp(-55*t)*crop(t/.001)),body=mk(.23,t=>.4*bell(t,135,.22)+.14*bell(t,213,.20));
 let sounds={snap,body,click:mk(.12,t=>.4*bell(t,1130,.085)),ok:mk(.46,t=>.4*bell(t,580,.25)+.36*bell(t-.14,870,.32)),deny:mk(.46,t=>.44*bell(t,388,.22)+.43*bell(t-.13,214,.3))};
 sounds.raw=mk(2.6,t=>.015*(R()*2-1)+.018*sin(pi*80*t)+[.4,1.15,1.92].reduce((a,start,i)=>a+(.5+i*.22)*(at(snap,t-start)+at(body,t-start)),0));
 for(let k=1;k<=3;k++)sounds['step'+k]=mk(.34,t=>.35*bell(t,100+k*22,.25)+.14*(R()*2-1)*Math.exp(-t*15)*crop(t/.005));
 sounds.cabin=mk(20,t=>.14*sin(pi*104*t)*(.76+.22*sin(pi*.45*t))+.065*sin(pi*211*t)+.044*sin(pi*662*t)*(.7+.3*sin(pi*1.1*t))+.026*sin(pi*712*t));
 sounds.theme=mk(4,t=>.23*bell(t%.5,[330,392,494,392,294,330,392,294][Math.floor(t*2)],.48));
 sounds.alarm=mk(.46,t=>.35*(bell(t,736,.18)+bell(t-.22,736,.18)));
 function render(c){
 let random=rand(c.seed),steps=[];for(let i=0;i<6;i++){let k=1+Math.floor(random()*3);if(c.rule==='unique'&&steps.at(-1)===k)k=k%3+1;steps.push(k)}
 let state=c.state,event=c.event,alarm=1+c.delay/1000,on=c.bank&&c.bound,cut=state==='off',atAlert=state==='alert',start=2.03;
 let dry=mk(4,t=>{
 let u=t-start,duck=on?1-c.duck*Math.min(crop((u+.04)/.04),crop((.46+c.release/1000-u)/(c.release/1000))):1;
 let env=(at(sounds.cabin,t)*c.bg*duck+at(sounds.theme,t)*.58)*(cut?crop((1.15-t)/.15):1);
 let alert=atAlert&&t>=alarm?at(sounds.alarm,(t-alarm)%.5):0;
 let j=Math.floor((t-.22)/.61),step=j>=0&&j<6?at(sounds['step'+steps[j]],t-.22-j*.61)*.67:0;
 return c.gain*(env+step+alert+at(snap,t-.75)+c.body*at(body,t-.75-c.offset/1000)+at(sounds.click,t-1.85)+(on?at(sounds[event],u):0))
 });
 let peak=0,ss=0,over=0;for(let v of dry){peak=Math.max(peak,Math.abs(v));ss+=v*v;if(Math.abs(v)>1)over++}
 return {dry,stats:{steps:steps.join(' '),peak,rms:Math.sqrt(ss/dry.length),over,alarmMs:atAlert?c.delay:null,result:on?event:!c.bank?'库未加载':'结果未绑定',floor:c.bg*(on?1-c.duck:1)}}
 }
 return {sounds,render}
}
function railDesk(model){
 const {sounds,render}=model,q=id=>document.getElementById(id),set=(id,t)=>q(id).textContent=t,on=(id,f)=>q(id).onclick=f;
 const gainKeys=['body','bg','duck','gain'],nums=['offset','release','delay','seed',...gainKeys],flags=['bank','bound'],opts=['state','event','rule'];
 const settings=()=>Object.fromEntries([...nums,...flags,...opts].map(k=>[k,flags.includes(k)?q(k).checked:nums.includes(k)?Number(q(k).value):q(k).value]));
 let ctx,src,bus,now,slots={},log=[],questions=[],heard=null,lastMode=null,serial=0;
 const names={click:'普通点击',ok:'接通',deny:'拒绝',off:'断电',alert:'警报',normal:'常态'};
 function record(a,b){log.push([log.length+1,a,b]);set('list',log.slice(-7).map(x=>x.join('　')).join('\n'))}
 function stop(){if(src){try{src.stop()}catch{}src=null}lastMode=null;serial++;set('status','已停止')}
 async function play(samples,desc,loop=false){
 stop();let ticket=serial;
 try{if(!ctx){ctx=new AudioContext();bus=ctx.createGain();bus.gain.value=+.01*q('listen').value;bus.connect(ctx.destination)}
 await ctx.resume();if(ticket!==serial||ctx.state!=='running')return false;
 let b=ctx.createBuffer(1,samples.length,24000);b.copyToChannel(samples,0);
 let n=ctx.createBufferSource();n.buffer=b;n.connect(bus);n.loop=loop;n.onended=()=>{n.disconnect();if(src===n){src=null;lastMode=null;set('status','播放结束')}};n.start();src=n;set('status',desc);return true
 }catch{set('status','未能播放，请用支持 Web Audio 的浏览器打开，或直接试听包内 WAV。');return false}}
 const view=p=>{let v=p.stats;return '峰值 '+v.peak.toFixed(3)+' ｜ 均方根 '+v.rms.toFixed(3)+' ｜ 越界 '+v.over+' 个采样\n六步编号 '+v.steps+' ｜ 结果 '+(names[v.result]||v.result)+'\n背景最低增益（避让段） '+(p.cfg.state==='off'?'断电':v.floor.toFixed(2))+' ｜ 警报 '+(v.alarmMs===null?'无':v.alarmMs+' ms'+(v.alarmMs>150?' · 超过练习上限':' · 计划值符合要求'))};
 function refresh(){
 let cfg=settings();now={cfg,...render(cfg)};for(let k of nums)set('v'+k,cfg[k]);set('meter',view(now));q('export').disabled=now.stats.over>0;
 let canvas=q('wave'),g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;g.fillStyle='#101920';g.fillRect(0,0,w,h);
 for(let i=0;i<w;i++){let mx=0;for(let j=Math.floor(i*96000/w);j<(i+1)*96000/w;j++)mx=Math.max(mx,Math.abs(now.dry[j]));g.fillStyle=mx>1?'#ff7474':'#8adbd2';g.fillRect(i,h/2-mx*h/2,1,mx*h)}
 for(let i of [1,1.85,2.03]){g.fillStyle='#ffc486';g.fillRect(w*i/4,0,2,h)}
 }
 for(let k of [...nums,...flags,...opts])q(k).oninput=()=>{stop();heard=null;refresh()};
 q('listen').oninput=()=>{if(bus)bus.gain.value=+.01*q('listen').value;set('vol',q('listen').value+'%')};
 on('stop',stop);on('run',async()=>{let p=now;if(await play(p.dry,'试听四秒检修'))record('检修',names[p.cfg.state]+' · '+p.stats.result+' · '+p.stats.steps)});
 for(let id of ['ok','click','deny','theme','snap','body','cabin','raw','alarm'])on('hear-'+id,()=>play(sounds[id],id+'.wav'));
 on('seam',()=>{let v=sounds.cabin,s=new Float32Array(48000);s.set(v.slice(-24000));s.set(v.slice(0,24000),24000);play(s,'接缝在第 1 秒')});
 for(let k of ['normal','alert','off'])on('mode-'+k,async()=>{if(lastMode===k&&src)return record('忽略重复状态',names[k]);q('state').value=k;refresh();if(await play(now.dry,'循环场景 · '+names[k],true)){lastMode=k;record('替换原循环',names[k])}});
 for(let k of ['A','B']){
 on('save'+k,()=>{slots[k]={cfg:now.cfg,stats:now.stats};set('info'+k,view(now));q('load'+k).disabled=false;
 if(slots.A&&slots.B){let a=slots.A.cfg,b=slots.B.cfg;set('diff',Object.keys(a).filter(x=>a[x]!==b[x]).map(x=>q(x).closest('label').firstChild.textContent.trim()+' '+a[x]+' → '+b[x]).join(' ｜ ')||'两版参数相同')}});
 on('load'+k,()=>{stop();heard=null;for(let [a,v]of Object.entries(slots[k].cfg))if(flags.includes(a))q(a).checked=v;else q(a).value=v;refresh();set('status','已恢复 '+k+'，点试听检修')})
 }
 let deck=[],test=0;
 function restart(){heard=null;deck=['click','deny','ok','click','deny','ok'];for(let i=5;i>0;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}test++;set('judgement','第 '+test+' 轮 · 共六次，点播放开始。')}
 on('again',()=>{stop();restart()});on('ask',async()=>{if(!deck.length)return;let k=deck[0],f=sounds[k],v=Float32Array.from({length:24000},(_,i)=>now.cfg.bg*sounds.cabin[i]+(f[i-4800]||0));
 if(await play(v,'正在播放题目')){heard=k;set('judgement','第 '+(7-deck.length)+' 题 · 请选择听到的提示。')}});
 for(let id of ['click','ok','deny'])on('guess-'+id,()=>{if(!heard){set('judgement',deck.length?'请先播放题目。':'已答完，点新一轮。');return}let a=heard;questions.push([test,7-deck.length,a,id,a===id,now.cfg.bg]);deck.shift();heard=null;set('judgement','实际为'+names[a]+'，你选了'+names[id]+'。'+(deck.length?'还剩 '+deck.length+' 题。':'本轮结束，记得导出。'))});
 function dl(blob,name){let a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1200)}
 on('export',()=>{if(!now.stats.over)dl(new Blob([wav(now.dry)],{type:'audio/wav'}),'夜班轨道-'+now.cfg.state+'.wav')});
 on('report',()=>dl(new Blob([JSON.stringify({model:'课堂合成 · 24 kHz mono',current:now.cfg,stats:now.stats,slots,log,questions},null,2)],{type:'application/json'}),'检修记录.json'));
 on('csv',()=>dl(new Blob([csv([['轮次','题号','实际','所选','相同','背景'],...questions])],{type:'text/csv;charset=utf-8'}),'听辨记录.csv'));
 restart();refresh()
}
function page(g){return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>夜班轨道 · ${names[g]}</title><style>
*{box-sizing:border-box}body{background:#10161e;color:#e7eef4;font:16px/1.7 system-ui;margin:0 auto;padding:16px;max-width:1130px;overflow-wrap:anywhere}
h1,h2,h3,summary,b,a,output{color:#ffbc78}h1{font-size:clamp(24px,4vw,36px)}h2{margin:4px 0}section,details{background:#192530;border:1px solid #384956;border-radius:12px;margin:14px 0;padding:14px;min-width:0}details{padding:9px 14px}summary,a,button{cursor:pointer}
button,select,input[type=number]{font:inherit;padding:6px 10px;background:#263b50;color:white;border-radius:7px;border:1px solid #57728e}input{max-width:100%;accent-color:#ffac56}input[type=range]{display:block;width:100%}button{margin:3px}button:hover,button:focus-visible,button.hot{background:#ffb765;color:#17202c}button:disabled{opacity:.5}img,canvas{display:block;max-width:100%;margin:8px auto}#read,#counts,#slow{display:block;margin:10px 0;color:#96dcf9}.grid,.col{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.pane{overflow:auto;max-height:400px}th,td{padding:5px 10px;border-bottom:1px solid #4c5e6b;white-space:nowrap;text-align:left}th{position:sticky;top:0;background:#274359}pre{white-space:pre-wrap}nav{display:flex;gap:15px;flex-wrap:wrap}label{display:inline-block}
@media(min-width:820px){.col{grid-template-columns:minmax(0,3fr) minmax(0,2fr)}.sticky{align-self:start;position:sticky;top:10px}}@media(max-width:819px){.col{display:block}}@media(max-width:440px){body{padding:8px}.grid{gap:6px}}
input,textarea,select{font:inherit;max-width:100%}input[type=number],input[type=text],input:not([type]),textarea{color:#fff;background:#0f1b24;border:1px solid #587381;border-radius:6px;padding:5px;width:100%}#screen{width:100%;touch-action:none;cursor:grab;border-radius:10px}#screen:focus{outline:2px solid orange}output{display:block;margin:8px auto}#status{color:#98eede;font-weight:bold}#meter{color:#bcdaed}pre{padding:8px;font-size:14px;background:#111b23;border-radius:5px}#tip{color:#ffc997}button{min-height:42px}label{width:auto;max-width:100%;margin:3px 0}input[type=number]{max-width:104px;margin-left:6px}.grid label{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center}@media(min-width:740px){#tune{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:500px){input[type=number]{margin:0}.grid label{display:block}}
input[type=text],textarea{font:inherit;background:#112131;color:#fff;border:1px solid #7592a8;border-radius:8px;padding:7px;width:100%}output{display:block;padding:10px 0;font-weight:bold}pre{font:14px/1.6 system-ui;overflow-wrap:anywhere;color:#bbddf5}nav{border-bottom:1px solid #445e71;padding-bottom:12px}section{scroll-margin-top:8px}label{margin:5px 6px 5px 0}#wave{width:100%;max-height:110px}#meter{line-height:1.8}button,select,input{min-height:40px}input[type=checkbox]{min-height:20px}label{vertical-align:middle}button:focus-visible{outline:3px solid #80e8ef}.control label{display:block;background:#101922;border-radius:10px;padding:10px}.control output{float:right;margin:0}.control input[type=range]{margin-top:6px}.control{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:7px}#diff{color:#ffd292}#wave{background:#101920}nav{gap:10px}button{margin:3px 1px}</style><body><h1>夜班轨道 · ${names[g]}</h1><p>${how[g]}</p>

<nav><a href="#hear">单听源轨</a><a href="#mix">检修台</a><a href="#blind">提示辨认</a><a href="#deliver">导出记录</a></nav>
${data.slice(g*4,g*4+4).map(([title,,begin,op,model,check,fields,example,,,out],i)=>'<details '+(!i?'open':'')+'><summary>'+pad(g*4+i+1)+'　'+title+'</summary><p>'+begin+'</p><p>'+op+'</p><b>请交 '+out+'</b><p>'+check+'</p><details><summary>做完再对照</summary><p>'+model+'</p><p>'+fields+'<br>'+example+'</p></details></details>').join('')}

<section id="hear"><h2>先听三个动作</h2><p>先把设备音量调低。按下是点击，稍后机器才给出接通或拒绝。试听音量不写入导出文件。</p><label>试听音量 <span id="vol">12%</span><input id="listen" type="range" min="0" max="40" value="12"></label>
<div>${[['click','点击'],['ok','接通'],['deny','拒绝'],['snap','金属接触'],['body','箱体'],['raw','模拟原片'],['theme','音乐动机'],['alarm','短警报'],['cabin','20 秒车厢']].map(([id,name])=>'<button id="hear-'+id+'">'+name+'</button>').join('')}<button id="seam">跨缝试听 2 秒</button></div>
<p>raw.wav 是含底噪的合成录音练习。cabin.wav 单独循环，在第 20 秒接回开头。下方四秒片段只用它的前四秒。</p></section>
<section id="mix"><h2>检修台 · 四秒混音</h2><p>0.75 秒踏板落下。1 秒发生故障或断电。1.85 秒按键，2.03 秒给出结果。橙线标状态、按键和结果。单独试听一次后，改一个设置再比较。</p>
<label>场景 <select id="state"><option value="normal">常态</option><option value="alert">警报</option><option value="off">断电</option></select></label><label>结果 <select id="event"><option value="ok">接通</option><option value="deny">拒绝</option></select></label><label>步序 <select id="rule"><option value="any">允许相邻重复</option><option value="unique">避免连号</option></select></label><br><label><input type="checkbox" id="bank" checked>结果库已载入</label> <label><input type="checkbox" id="bound" checked>结果已绑定</label>
<canvas id="wave" width="800" height="126" aria-label="四秒声波包络，越界标红"></canvas><pre id="meter"></pre>
<button id="run" class="hot">试听检修</button><button id="stop">停止全部</button><span id="status" role="status">等待试听</span>
<div class="control">${[['body','箱体比例',0,1,.05,.5],['offset','层间隔 ms',0,100,5,0],['bg','车厢增益',0,2,.05,.5],['duck','避让比例',0,1,.05,0],['release','恢复 ms',50,800,10,220],['delay','警报延时 ms',0,500,10,80],['seed','脚步种子',1,200,1,23],['gain','输出增益',.2,4,.1,.8]].map(([k,t,a,b,s,v])=>'<label>'+t+'<output id="v'+k+'"></output><input type="range" id="'+k+'" value="'+v+'" min="'+a+'" max="'+b+'" step="'+s+'"></label>').join('')}</div>
<p>比例 0.6 表示 60%。避让从结果前 40 毫秒开始，结束后按恢复时间回升。电平数字来自写文件前的采样值。峰值超过 1 会暂停导出，请调低输出增益。试听总线另有音量控制。</p>
<button id="saveA">存 A</button><button id="saveB">存 B</button><button disabled id="loadA">恢复 A</button><button disabled id="loadB">恢复 B</button>
<p id="diff">先存 A，调一个参数再存 B。</p><div class="grid"><pre id="infoA">A 尚未保存</pre><pre id="infoB">B 尚未保存</pre></div>
<h3>重复请求和打断</h3><p>这些按钮让一段四秒样例循环。重复请求同一场景会忽略，切换场景会停止原片、从新片开头播放。这里只演示实例管理。延时针对片内故障，不能测量真机响应。</p>
<button id="mode-normal">常态循环</button><button id="mode-alert">警报循环</button><button id="mode-off">断电循环</button><button onclick="document.getElementById('stop').click()">停止循环</button><pre id="list"></pre></section>
<section id="blind"><h2>提示辨认</h2><p>每轮六题，每个事件两次。这里使用同一套提示和当前车厢增益，其他混音参数不参与。先听再选。新一轮保留之前的作答。</p>
<button id="ask" class="hot">播放题目</button><button id="guess-click">点击</button><button id="guess-ok">接通</button><button id="guess-deny">拒绝</button><button id="again">新一轮</button><output id="judgement"></output></section>
<section id="deliver"><h2>带走记录</h2><p>导出的是当前设置。若要保存两段音频，分别恢复 A、B 再导出并改名。关页前请另存。</p>
<button id="export" class="hot">导出四秒 WAV</button><button id="report">导出设置和记录</button><button id="csv">导出听辨 CSV</button><p>课堂合成，单声道，24 kHz，16 位 PCM。空间实验请从网站顶栏进入。</p><a href="${refs[g][1]}" target="_blank" rel="noopener">${refs[g][0]}（联网选读） ↗</a></section>
<script>const wav=${wav.toString()},csv=${csv.toString()};(${railDesk.toString()})((${railSounds.toString()})());</script></body></html>`}
async function pack(g){let {sounds}=railSounds(),o={'先读我.html':page(g),'生成说明.txt':'所有 WAV 由课堂代码合成，未引入外部采样。raw 是含固定底噪、三个瞬态的合成练习片段。不是实地录音。来源表描述本包，替换素材时请更新。\n'+railSounds.toString(),'来源.csv':csv([['文件','来源','采样率Hz','用途','证据'],...Object.keys(sounds).map(k=>[k+'.wav','课堂代码合成',24000,'听辨与联调','生成说明.txt'])]),'事件清单.csv':csv([['事件','文件','总线','开始','结束'],['UI_Click','click.wav','UI','按下','播完'],['Repair_OK','ok.wav','结果','收到成功','播完'],['Repair_Deny','deny.wav','结果','收到拒绝','播完'],['Cabin','cabin.wav','环境','进入','断电'],['Alarm','alarm.wav','提示','故障','离开警报'],['Step','step1.wav / step2.wav / step3.wav','动作','脚着地','播完']])};for(let [k,v]of Object.entries(sounds))o[k+'.wav']=new Uint8Array(wav(v));for(let n=4*g+1;n<=g*4+4;n++)o[pad(n)+'-练习.csv']=sheet(n);return o}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 au247'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
[data-v40-key^="2|游戏音频|"][data-v38-jump],[data-v40-key^="2|游戏音频|"][data-v38-jump] span{white-space:normal!important;min-width:0!important;max-width:100%!important;line-height:1.5;overflow-wrap:anywhere;height:auto!important}
.au247-kit,.au247-steps,.au247{scroll-margin-top:160px;overflow-wrap:anywhere}
.au247-kit summary,.au247-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.au247-kit summary:after,.au247-steps summary:after{content:' ＋'}
.au247-kit details[open]>summary:after,.au247-steps details[open]>summary:after{content:' －'}
.au247 a,.au247-kit a,.au247-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.au247-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.au247-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.au247-kit details{margin:7px 0}.au247-kit p{margin:6px 0}.au247-kit button{white-space:normal}
.au247-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.au247-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.au247-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
.au247-diff{white-space:normal;flex:1 1 100%;min-width:0}.au247-diff button{white-space:normal;margin:4px}.au247-diff:empty{display:none}.a188-lab #a188-report{max-width:100%;overflow:auto}.a186-lab #a186-compare,.a188-lab #a188-compare{min-width:0;overflow-wrap:anywhere}.a186-lab #a186-delta button{min-height:40px}
@media(max-width:680px){.a188-lab #a188-report table{min-width:0!important;display:block}.a188-lab #a188-report thead{display:none}.a188-lab #a188-report tbody{display:grid;gap:7px}.a188-lab #a188-report tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:7px;background:#142b37;border-radius:8px}.a188-lab #a188-report td{display:block!important;white-space:normal!important;color:#fff!important;font-size:14px!important;min-width:0;text-align:left!important}.a188-lab #a188-report td:first-child{grid-column:1/-1}.a188-lab #a188-report td::before{display:block;color:#b5d1e2;font-size:12px}.a188-lab #a188-report td:nth-child(2)::before{content:'距离'}.a188-lab #a188-report td:nth-child(3)::before{content:'遮挡'}.a188-lab #a188-report td:nth-child(4)::before{content:'声像'}.a188-lab #a188-report td:nth-child(5)::before{content:'低通 Hz'}.a188-lab #a188-report td:nth-child(6)::before{content:'声源'}.a188-lab #a188-report td:nth-child(7)::before{content:'总线后'}.a188-lab button[data-a188-move],.a186-lab button[data-a186-move],.q183-lab button[data-q183-move]{min-width:43px;min-height:44px}}.au247-kit button{max-width:100%}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">库洛 · 音效设计校招样本 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>夜班轨道 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，按本课步骤试一次，再填「'+pad(n)+'-练习.csv」。</p><details><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>导出时核对当前 A/B 设置。把音频、参数和听辨记录分别保存。</p></details>','study225 material225 au247-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-夜班轨道-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 按下就表示修好了吗？':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>半小时读'+job+'，半小时听三声。一小时画触发顺序，一小时分别做接通与拒绝，最后一小时交换试听或自行复核。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 au247-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"音频实习里哪一步需要和程序合作？"],[25,"交付清单里哪些要求要用引擎证明？"],[6,"先用合成原片练一次剪辑。"],[21,"你更愿意制作声音还是接入事件？"],[1,"按下和成功会让人采取什么动作？"],[2,"把一个动词拆成请求和结果。"],[22,"哪种重复能提醒玩家？"],[12,"繁忙场面还能听出结果吗？"],[3,"临时声音可以交到哪一步？"],[10,"只用三声能验证什么？"],[11,"拿一节车厢试通电和断电。"],[31,"在哪次交付前核对版本？"],[4,"听者和声源分别标在哪里？"],[25,"导入 WAV 后还需要什么？"],[31,"文件改名后检查哪份表？"],[26,"进入和退出由谁通知？"],[29,"先写一句听辨问题。"],[29,"记录误认方向。"],[24,"越界采样数和听感各说明什么？"],[30,"两轮试听只改一项。"],[32,"保留一段有按键的演示。"],[20,"警报太慢，先问哪个时刻？"],[2,"把列车检修拆成三个事件。"],[28,"说清停止播放的责任。"],[9,"踩踏声的两层各做什么？"],[6,"从原片找一段底噪。"],[13,"先旁通再听。"],[3,"给原始声音留一条来源。"],[2,"按下何时不代表成功？"],[21,"怎样连接声音与事件？"],[23,"把距离换成危险强度。"],[30,"为修改保留上一版。"]];
const teaching=["听第一声的时候，别急着用「明亮」或「厚重」描述它。把自己放在一扇还没通电的门前。这一声过后，你会等、会再按，还是直接走开？把答案写在音色形容词前面。","假如程序在按键后才发现少了一块电池，点击已经发生，检修却没有成功。给两个动作分配不同的名字，就能在收到失败结果时只换后半段。","从一次导出倒着查，先找到按钮用的文件，再找到处理前的原件。找不到原件时，你甚至不能确定听到的第三声来自自己录的卡扣，还是临时试听的参考。","从车厢过道走到驾驶室，听者离风机更远，却离面前的操纵杆更近。请把风机和操纵杆分别画出来。只有这样，接入时才能决定哪一层需要空间位置。","先摆好录音设备，再动盒盖。手握设备很容易把摩擦也录进去。保留一次力度太轻和一次太重的原片，比较哪一段仍听得出接触后的余响。","想象只听一小段开头，你要告诉软件哪些部分属于噪声。如果从第一声卡扣上取样，软件会把动作的一部分也当成需要去掉的东西。","先把两轨各自开头的空白量出来。若金属层已有 20 毫秒的空白，同一刻按下两轨的播放键也不等于两声同时到达。","三步都来自同一双鞋。可以让声音有轻微差别，但如果第三步像换了房间，玩家可能以为自己跨过了地面边界。请保留这种失败版本作对照。","画面上踏板刚落到底，声音却像还有一次撞击。此时先别加素材。看看箱体层的起音是不是太晚，把它往前拉一小格再听。","区分接通和拒绝时，把前半段都遮住听一次。若两声只靠开头区别，前一声点击稍长就可能盖掉唯一的识别线索。","听循环的时候，最容易被认出来的常常是一次孤零零的敲击。把这种声音从持续底声中单独拿出，才能决定什么时候值得让玩家注意它。","四秒混音的峰值可能落在踏板上，最难听清的却是两秒后的结果提示。先看时间位置，再把两次响声分开讲给混音同学听。","先问最需要保留的是哪一声。若列车通风的质感很重要，可以只在提示出现时做少量调整，给后段恢复原来的风声。","当背景增益从 0.5 降到 0.2，改变的是信号幅度。若盲听时只注意到背景突然抽走，这次避让可能过重。下一轮试着把比例调小。","想象你站在过道里向右看。此时屏幕右侧的信标其实在正前方。先把人的朝向画成箭头，再用左右耳解释刚才的数值。","从起点连一条线到蓝色信标，线会穿过一堵墙。关掉全局遮挡会让所有声源都受影响，而在墙上只开一个缺口能更接近这扇门的需求。","前面三个音先低后高。把它们唱出来，再给每个音敲一个不同的节奏。只要还能听出原来的走向，就有了可以跨场景使用的一小段材料。","剪出末尾和开头拼起来，接点就在中间。比起每次等二十秒，这段短样方便反复确认轻微爆点。检查过它，再回到完整循环听节奏。","让警报加入时，播放器可以接着原来的旋律向前走。把伴奏单独关掉再打开，听一听是回到乐句开头，还是回到它本应走到的位置。","故障发生在混音的第 1 秒。延时 80 毫秒，文件内的警报应在约 1.08 秒开始。渐入和设备缓冲还会影响第一声被人听见的时刻。","在制作软件里按播放能证明文件可用。要交给程序，还要写事件路径、在哪个对象上播放、由谁停止。少写最后一项，循环声可能一直跟到下一关。","种子 23 的允许重复练习会出现连续几个编号 2。先只看一遍六步，再把算法换成避免连号，检查相邻编号怎样变化。","距离两格时，危险强度是 0.6。危险音乐层还有自己的权重，以及被提示音压低的部分。把强度直接当作最后听到的音量会漏掉后两步。","即便调低试听旋钮，导出的文件也不会因此变小。把输出增益单独拉高，看波形里有没有红色，再回退到未越界的设置。","你可能在自己的电脑上听到新声音，同事却还在听旧版。先对照两人的库名、目标平台和生成时间，确认运行的是同一批资源。","互动实验里的第一块电芯就在起点右边第三格。拾取后站在原处再按，日志里应只有一次成功。这让你有机会区分按键次数与有效事件次数。","四格处的线性系数是 0.5。先乘信标本身的 0.8，再乘功能总线的 0.85，得到 0.34。若读数偏低，先查看路径上有没有墙。","请盯住巡航图下的循环数。禁用单个声源只把它静音，删除它才释放对应节点。两种操作可以听起来一样，后台的资源占用却不同。","每题先记实际是什么，再记被选成什么。成功错听成点击和点击错听成成功，前者可能让人多等一下，后者可能让人提前离开。","试把 A 和 B 的参数名遮住，再问哪一段更容易抓住结果出现的时刻。如果你已经背下了顺序，请把这个限制写进报告。","检查一个脚步事件时，别只找到第一条能播放的文件就结束。随机容器还有另外两条，少一条可能只在偶尔几步里表现成沉默。","把声音留在原始时间线上。若为了剪辑节奏把警报提前了半秒，画面再流畅，也很难用它证明互动演示满足了响应要求。"];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.au247=n;set('.v40-lesson-head h2',title);intro(el,n);
 let cards=q('#gcl-pane-3 .v40-source-cards',el);
 if(cards){
 for(let article of all('.v40-reading-card',cards))if(/Michael Dawson|潘翔|骨骼绑定|绑定基本概念/.test(article.textContent))article.remove();
 for(let [name,url,tip] of [moreRefs[n],refs[g]]){let item=document.createElement('article');item.className='v40-reading-card';item.innerHTML='<b>'+name+'</b><p>'+tip+'</p><a href="'+url+'" target="_blank" rel="noopener">阅读原文 ↗</a>';cards.prepend(item)}
 }
 if(goal){let jump=q('button',goal);goal.replaceChildren((n===1?'':'')+begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(n===1&&legacy){let x=make('<details><summary>另存原版「三种交互提示音」</summary></details>');q('details',x).append(legacy);q('.au247-kit',el)?.append(x)}
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(moreRefs[n]?'　<a target="_blank" rel="noopener" href="'+moreRefs[n][1]+'">'+moreRefs[n][0]+' ↗</a>':'')+(n===1||n===32?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 let speak=data[n-1][9].split('。').slice(1).join('。')||begin;
 set('.v53-case-heading h4','真实游戏案例 · '+title.split('（')[0]);set('.gcl57-opening',speak);
 let meaning=[data[n-1][8],data[n-1][9].split('。')[0]+'。'],ts=all('.gcl-term',el);
 if(ts.length){let term=title.split('（')[1].slice(0,-1);ts[0].innerHTML='<summary>'+meaning[0]+' <small>'+term+'</small></summary><p>'+meaning[1]+'</p>';for(let z of ts.slice(1))if(['Quest','Rigging','Git Tag','Scene','Gameplay','Timing and Rhythm','Route','Rendering Stage',term].includes(q('summary small',z)?.textContent.trim()))z.remove()}
 if(n===1)q('.au247-steps details',el)?.setAttribute('open','');
 let core=q('.gcl57-core',el);if(core&&!q('.gcl57-opening',el))core.before(make('<p>'+speak+'</p>','au247'));

 if(core){for(let x of all('.gcl57-cite,.gcl57-reading-explanation,.gcl58-reading',core.parentElement))x.remove();
 let t=document.createElement('p');t.textContent=teaching[n-1];t.className='au247-prose';core.after(t)}
 if(n<32){let next=q('.gcl57-next',el);if(next)next.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 if(!guide)return;for(let p of all(':scope>p',guide))if(p.textContent.includes('完成后交付'))p.textContent='这次请先做　'+fields+'的记录。';
 set('h3','动手做 · '+data[n-1][10],guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=["浏览器试听源轨，表格分列动作与结果。","Audacity 复制轨道、选区、降噪和短淡化。","检修台的箱体比例与车厢增益，另用音频工作站分轨。","工作站均衡曲线和检修台避让量。空间巡航查听点。","时间轴剪辑、循环试听、警报延时。","检修台和 FMOD 或 Wwise 的事件、容器与参数曲线。","课堂清单模拟。引擎中请查资源加载、事件和播放器状态。","提示辨认、设置导出和录屏软件。"][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 let submit=all(':scope>p',guide).find(p=>p.textContent.includes('提交文件'));
 let artifact=data[n-1][10];
 set('.v40-lesson-head .gcl-output','先交　'+artifact);
 for(let p of all('p',el))if(p.textContent.startsWith('本课请完成「'))p.remove();
 for(let p of all('h4',guide))if(p.textContent.startsWith('完成后交付'))p.textContent=p.textContent.replace('完成后交付','制作阶段目标');
 if(submit){let old=submit.textContent.replace('提交文件：','');submit.textContent='先交　'+artifact+'，附本课练习表。';submit.after(make('<details><summary>延伸交付</summary><p>'+old+'。附版本和复验条件。课堂样本与真实项目请分开标注。</p></details>','au247-pad'))}
 for(let p of all(':scope>p',guide))if(p.textContent.startsWith('下一课怎么使用'))p.remove();
 if(n===1)set(':scope>ul>li','普通点击、接通、拒绝要能对应三种动作。',guide);
 if(n===32)set(':scope>ul>li:last-child','保留步骤、结果和未测范围。',guide);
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
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《夜班轨道》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周给列车检修配音</h3><span class="tag">游戏音频</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>按下就算修好了吗？</h4><p>听三段源音，区分点击、接通和拒绝。</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>找出谁决定检修成功</small></li><li>'+link(1,data[0][0])+'<br><small>做两版不同结果的声音</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时读岗位，半小时听三声。一小时画触发顺序，一小时导出两版，一小时复听并核对。没有同伴也可以自查。':'先试听一次拒绝结果。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>隔天再看一次</h4><p>如果没有画面，哪一刻你知道自己该留下重试？</p><p>有独立修改记录后，再看'+link(32,'如何展示过程')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 夜班轨道 →';let p=q('p',sel.parentElement);if(p)p.textContent='先分辨三种提示，再给车厢叠一层通风声。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#au247-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>从片段重设计到可操作演示</b><p>先对照原始出处，区分招聘流程线索和二次整理。自行练习时用有权使用的片段，标出脚步与机械动作的时刻。交付时附一轨环境、一轨反馈，并说明哪些是后期制作。</p>'+link(7,'对齐瞬态')+'　'+link(32,'演示说明'):'<b>把《夜班轨道》带进模拟题</b><p>笔试先画脚步、警报和界面三条通路，再用车厢源轨查 20 秒接缝。把警报延时从 80 调到 200 毫秒，哪版已经超过 150 毫秒？实战另补空间变化和真实接入记录。</p>'+link(2,'事件表')+'　'+link(20,'响应时间')+'　'+link(28,'停止与释放'));
 x.id='au247-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.au247||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.au247='1';a.href=addr(1);a.textContent='试听夜班轨道 → →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='试着用声音把按下按钮和收到结果分开。如果你关注远近变化，再试一次转身定位。'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#au247-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>从拟音到联调，先练哪一步？</b><p>对照<a href="'+jj+'" target="_blank" rel="noopener">莉莉丝音频实习样本 ↗</a>的音效制作、测试与维护，再看'+job+'如何串起采集、混音和引擎集成。两条都是归档内容，是否开放请看原站。</p><button type="button" data-campus>看校招</button> <button type="button">切到实习</button>　'+link(5,'原声采集')+'　'+link(26,'接入测试'));d.id='au247-jd';list.before(d);for(let b of all('button',d))b.onclick=()=>{let t=q('#v4-jd-tier');if(!t)return;let o=Array.from(t.options).find(x=>x.text===(b.hasAttribute('data-campus')?'校招':'实习'));if(o){t.value=o.value;t.dispatchEvent(new Event('change',{bubbles:true}));list.scrollIntoView({block:'start'})}}};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>游戏音频 · 夜班轨道</summary><p>下载专项材料并解压，双击「先读我.html」。先听点击、接通、拒绝。检修台上的三条橙线标记故障、按下和结果时刻。保存 A，改一处设置后保存 B，分别恢复并导出四秒 WAV。听辨可选，换人试听时记录设备和条件。试听音量不改变输出文件。</p><p>在互动音效实验，点地图后右移三格拾取。把上扬提示出点改为 75%，对照存档可查看时长和触发日志。空间实验在起点开关遮挡，比较同一信标的增益。原始声源 WAV 不含空间处理。</p>'+link(1,'去第一周 →')+'</details>'));
 if(name==='experiments'){
 let g=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!g)return;
 if(id==='audio-effects')g.innerHTML='<summary>第一步 · 取一枚电芯</summary><p>先点地图，向右三格，按 E 两次。检查日志，只有第一次应当播放拾取声。上扬提示存 A，出点调到 75% 存 B，试听两个尾音。</p>';
 if(id==='spatial-audio')g.innerHTML='<summary>第一步 · 隔墙的信标</summary><p>在初始听点选信标 A，存 A。关墙体遮挡再存 B。比较低通和总线后增益。恢复 A，按 Q 原地左转，距离没变，声像去了哪一边？</p>';
 }
};
v204LabManifest.a186Mount=[v204LabManifest.a186Mount[0],'audio-effects-ui-v247.js?v=247'];
v204LabManifest.a188Mount=[v204LabManifest.a188Mount[0],'spatial-audio-ui-v247.js?v=247'];return {pack,data,addr,wav,railSounds,railDesk}})();