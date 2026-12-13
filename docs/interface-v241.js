const interface241=(()=>{const role='游戏UI/UX',data=[["换护符时，玩家要确认什么（Player Task）","","出发前，领航员想多带一点照明时间。先打开「先读我」，认一认现在佩戴的潮汐护符和背包里的引路护符。","点引路，读比较栏，先取消。再选同一件，确认替换。每次回到背包，分别记下焦点在哪儿、谁已佩戴。","引路多照明 4 秒，少 2 点耐久。取消后焦点仍在引路，佩戴的仍是潮汐。只看亮框会把两件事混为一谈。","交两条操作记录和一句任务描述。任务写想达到的结果，暂时不指定按哪几个按钮。","目的、选择、结果、回到","延长照明、引路后取消、仍戴潮汐、引路"],["同一只背包，在手机上怎么看（Usage Context）","","坐在显示器前，目光能在两列属性之间移动。把预览切成窄屏，留意比较数字和确认键会不会隔得太远。","打开引路的比较栏，依次选宽屏、窄屏和长名称。记下哪一行先折行，想确认时需不需要滚动。","标题能换行，比较数值却要保留单位。若「照明」和「秒」分到两屏，学生很难判断增加的是时间还是范围。","交同一状态的两幅截图，标出实际预览宽度。没有真机时注明浏览器模拟。","屏型、场景、检查项、证据","窄屏、长名称、数值和单位、浏览器截图"],["把替换成功写成可检查的条件（Success Criteria）","","到达背包只能说明页面回来了。要知道替换有没有成功，还要检查已佩戴、候选和焦点。","复位后不选物品，查看确认能否操作。选引路并确认，记录返回状态。随后打开潮汐再取消。","第一次确认后佩戴引路，第二次取消不能改回潮汐。最后的焦点在潮汐，候选已经清空。","列三行预期和实际。把「回到背包」与原型实验另要求的「返回营地」分开写。","分支、佩戴、候选、焦点","确认引路、引路、无、引路"],["用一次误读定位问题（Usability Issue）","","你知道圆点代表已佩戴，第一次打开背包的人未必知道。先看不带文字的版本能留下多少线索。","关掉状态文字，选引路再取消，保存画面。只打开状态文字，重复一次。对照事件表，找出可能认错的那一步。","取消后两张卡各有一种高亮。一张是焦点，一张表示佩戴。把「已佩戴」写回潮汐卡能解释差异。","交问题单，写环境、步骤、预期、画面和推测。没有他人试读时标成自查。","操作、现象、推测、验证","取消、两卡均亮、焦点易当成佩戴、补文字再试"],["收纳信息，先分清页面和浮层（Information Architecture）","","营地说明准备情况，背包让人挑物品，比较栏负责解释取舍。想一想，是否每次变化都需要新页面。","看材料里的导航图。给背包、比较栏、等待提示分别标成页面、局部区域或临时状态。给每个节点补一个出口。","在练习中，等待覆盖确认操作，却保留两件护符的属性。若把它画成新页面，就得解释返回会回到哪里。","交一张有入口和出口的结构图，另给取消和超时两条箭头加文字。","节点、类别、进入、离开","比较栏、局部区域、选候选、取消"],["让最先读到的数字有用（Priority）","","领航员只剩一段夜路。让他先读到引路的照明收益，同时别把耐久代价藏进二级说明。","把名称、照明、耐久、背景故事和确认分成三组。切窄屏，画一版只保留做选择所需信息的布局。","照明从 8 到 12 秒，耐久从 6 到 4。只展示绿色的增加值，会让代价从决定里消失。","列出保留和后移的字段，每项写明它支持哪个决定。正负变化都带单位。","字段、优先级、支持决定、位置","耐久、首屏、能否接受损耗、照明下方"],["从营地到护符，再把人送回来（Navigation）","","进入物品详情只需点一次，但离开详情有两种合理去处。准备出发的人想回营地，还想比较的人希望留在背包。","在原型实验用背包预设，打开背包、探索者护符、装备。A 直接回营地，B 连按两次返回。没有实验时先照包内路径表推演。","直接回营地共 4 步，逐级退回共 5 步。多出的那一步能让人继续挑东西，取舍要看任务。","交两条带动作名称的路径，说明每条适合哪一种后续目标。","方式、有效操作、终点、适用","逐级返回、5、营地、途中还能挑选"],["取消以后，光标应该停在哪里（Focus Return）","","两次操作都回到背包，焦点落在第一格和落在刚才那一格，下一次按键会有不同结果。","用 Tab 找到引路，按 Enter 打开比较，再按 Esc 取消。记录哪张卡显示焦点。用鼠标点取消再试。","取消清掉了候选，保留已佩戴的潮汐，焦点回引路。若每次都跳到第一格，要重新找一次目标。","交键盘与指针的返回表。补一个来源消失时的备选焦点，例如清空后落在恢复物品按钮。","来源、退出方式、预期焦点、佩戴","引路、Esc、引路、潮汐"],["画一张可以被改掉的线框（Wireframe）","","先让颜色和装饰靠边。打开线框模式，看玩家能不能凭位置和文字分出当前装备、候选和操作区。","在引路比较状态存下线框。对照包里的空白 SVG，把两个数值放在相邻位置，给确认和取消分别留出区域。","若先读到「确认」，再翻回去找自己选了什么，操作区离决定依据就太远了。把物品名补进操作文案。","交一张线框图和一条改动说明。可以在纸上画，也可改 SVG，保留源件。","区域、读到什么、下一步、改动","比较栏、照明得失、确定是否换、并列数字"],["从按钮画到数据改变（Interaction Flow）","","玩家点确认时，背包还不知道请求成功没有。给「发出请求」和「写入装备」分别找一个位置。","将回执切到手动，选引路并确认。先别回执，记下旧装备。再按成功回执，检查哪一行第一次出现新装备。","发送时仍戴潮汐，收到成功后才换成引路。取消发生在发送前，可以直接关掉比较栏。","交一张流程图，把尚未提交、等待、成功和失败分开，写入位置只标一次。","事件、之前、之后、写入次数","成功回执、潮汐、引路、1"],["区分没东西、不能换和没换成（Empty and Error States）","","背包里没有候选，和有候选但服务没回应，是两个不同的问题。读完提示，玩家应该知道接下来能做什么。","清空背包再恢复，试着选已经佩戴的卡。最后选引路，手动发送后让它超时。抄下三个状态的可用按钮。","背包空时没有替换目标，已佩戴项无需再换，超时则应保留候选和比较结果，让人可以重试。","给三个状态各写一句说明和一个合理动作，核对没有任何一次偷改装备。","状态、保留数据、可用动作、禁止","超时、引路候选、重试、直接写入"],["等待时连点两次会怎样（Pending and Retry）","","用手动回执把短暂的等待停住。此时谁还能改装备，哪些输入应该暂时不起作用？","发一次替换，观察确认被锁住。试按「模拟连点」，再超时、重试、成功。数一数请求和实际写入。","第一次请求超时，重试发出第二次。连点被拦下，没有第三次请求。最终只写入一次。","导出有顺序的事件表。列出请求、被拦截和成功次数，注明这里只模拟前端，服务端仍需防重。","请求、拦截、写入、最终装备","2、1、1、引路"],["把线框接成能走通的原型（Interactive Prototype）","","给一张画面配上按钮动作才算接通。先在原型实验里故意断一条路，看看静态检查能不能发现。","编辑营地的打开背包按钮，动作改无操作。记下不可达页面，恢复成打开背包，再用玩家模式装备并返回。","默认预设只有一个通往背包的入口。断开后背包和详情一起失联。把入口接回，任务还要再走一遍。","交入口修改前后的可达列表和一次完成记录。说明自动检查没覆盖哪些行为。","入口、动作、受影响页面、复测","营地背包键、无操作、背包与详情、恢复后走通"],["给试玩者出任务，不泄露路线（Usability Task）","","测试的是入口是否找得到。如果题面已经写了先点更多，第一步就不能拿来判断入口是否清楚。","读星图观测站的任务卡，删掉按钮名和操作顺序。为护符练习也写一版，规定何时算完成、何时允许放弃。","「你要走夜路，想让照明更久，准备好后告诉我」保留目标。观察者另持一张卡，核对最终佩戴和返回位置。","交受试者任务卡和主持人判断表。找不到同学时先排练，记录标注自行走查。","目标、判断、提示、性质","延长照明、戴上引路、无、自行走查"],["记录第一步和绕路（Observed Path）","","你可能已经记住了怎么走。先把练习的用途限定为检查记录是否完整，找同学试时再看对方会在哪一步犹豫。","在可用性实验选领取奖励，按默认顺序做两轮。A 经更多、资源、数据、领取。B 走快捷入口。点查看结果，展开首步。","A 走 4 步，B 走 2 步。两套预设还改变了命名和字号，直接说某个文案更好就超出了证据。","交匿名路径表，包括中止、误入和重复尝试。自动化与个人练习均不填真人完成率。","方案、首步、动作数、性质","A、更多功能、4、路径演练"],["让两版只差一个入口（Controlled Comparison）","","现在把问题缩小到一个开关。假如标签、位置、颜色都一样，只增加快捷入口，通往奖励的最短路径会变吗？","在可用性实验用「只比较快捷入口」。核对差异清单，完成两轮。再换 BA 顺序跑一对，比较路径并另记熟悉效应。","B 多了直达今日记录的入口，领取只需两次动作。就算第二轮走得更顺，也可能是先前见过任务。","交两对带轮次和唯一改动的记录。写明能证实的路径差异、尚需真人回答的问题。","唯一改动、A步、B步、待测","快捷入口、4、2、首次能否发现"],["把名称、数值和代价排出层次（Typography）","","两张卡上的名字可能很长。先看玩家站在比较栏前要读哪一对数字，再决定哪里用大字、哪里可以收一点。","在窄屏打开长名称，把字号从 16 改成 22。看「秒」是否仍和数值在一起，再用深色、浅色各看一次。","把耐久的 6 和 4 对齐，比把「属性」两个字加粗更能帮助比较。长名称可以折行，数值不能互相盖住。","交两种字号的局部画面和一张文字规范，说明名称、数值和辅助提示各用多大。","元素、字号px、背景、检查","物品名、22、深色、允许换行"],["看图标能否分清选中和佩戴（Iconography）","","看见边框的人可能以为物品已经戴上。把正在比较、已佩戴和键盘焦点分别分配给不同线索。","打开比较栏，关闭状态文字看一次，再打开。把包里的护符图标缩小，画出两种状态标记并配短标签。","对勾配「已佩戴」，空心菱形配「比较中」，焦点用外圈。即使看不出颜色也有别的线索可读。","交同一图标的两态图和一个焦点例子，说明标记是否会盖住物品名。","状态、符号、文字、位置","已佩戴、勾、已佩戴、卡内"],["算一遍卡片能占多少宽（Grid Layout）","","从卡片真正能用的内宽开始。先扣掉中间的间隔，再把剩下的位置平均分给两列。","把布局改成双列。用预览显示的内宽和间距算卡宽，再改成单列看长名。注意容器外边距没有再扣一次。","若内宽 320 像素、间距 16，两列每列是 152。实际宽度不同，应把自己的读数代入。","交带内宽、间隔、列数、卡宽的标注图。四舍五入造成的误差单独写。","内宽px、间距px、列数、卡宽px","320、16、2、152"],["先量文字，再查焦点（Contrast）","","玩家读文字和寻找当前焦点，是两种不同的观看任务。同一套配色可能只解决其中一件。","在可用性实验记下按钮底色和文字颜色，再抄焦点色。只换焦点色，检查两个比值各自怎么变化。","文字与底色没变，文字比值应保持。若外圈贴着另一种背景，还要再看外圈与邻接区域，不能靠一个数字下结论。","交两组色值和比值，注明测的对象。补一张窄屏键盘焦点图。","前景、参照色、控制项、观察","焦点色、按钮面、文字保持、另查外缘"],["把护符卡做成可复用组件（Component）","","两件物品都要显示名称、照明和耐久。把共同结构画一次，让具体数值从数据表里来。","读物品表，对照两张卡，圈出相同位置。填第三行练习数据，画出新物品常态与佩戴态。","名称和值来自物品表，佩戴来自玩家存档，焦点来自输入系统。若把「已佩戴」画死，第二张卡也会带着它。","交一张组件图与字段来源表。用第三件物品验证长名和零值。","字段、来源、变更条件、示例","已佩戴、装备记录、收到成功、引路"],["区分悬停、焦点、选中与禁用（Control States）","","鼠标移过卡片、键盘走到卡片、决定拿它比较，分别是三件事。触屏没有持续悬停，关键提示必须能常驻。","移入引路后先别点，用键盘移焦，再选它。启用手动回执，发请求，看等待时哪些按钮不能点。","停在卡上不改装备，选中只产生候选，等待时不能再次确认。只有成功回执改变佩戴。","交四态矩阵，每行写输入、画面、能做的动作和不得改变的数据。","状态、进入、可用、保持","等待、已发送、等回执、旧装备"],["横向的两列挪到窄屏（Responsive Layout）","","把屏幕变窄，再把名称变长。先找出两列开始挤压数字的位置，才好决定在哪里换成一列。","开长名称和 22 像素字号，在窄屏分别选双列、单列和自动。记录每种实际列数和按钮位置。","自动布局按可用宽度排。若确认被挤到下一屏，还要记录纵向滚动的成本。没有横向溢出只说明过了其中一关。","交一张断点表和最难读的一幅截图。另写长名称如何换行。","场景、布局、检查、补测","窄屏大字、单列、确认位置、触屏滚动"],["同一件物品叫了几个名字（Consistency）","","有人把属性叫照明时间，另一个窗口写亮灯时长。两个词指向同一项数据，玩家却要再判断一次。","沿物品卡、比较栏、结果提示走一遍。核对名称、单位、确认用词，再对照包里的交接词表。","若按钮写「使用」而结果写「已佩戴」，玩家可能以为物品会消耗。让动作名明确指出替换对象。","交术语对照与一个冲突反例。没有发现冲突时，标清哪个版本是人为构造。","位置、原词、建议、来源","确认键、使用、确认替换、课堂反例"],["把护符图交到引擎前（Asset Handoff）","","美术同事交来一个 SVG，客户端需要知道图多大、哪些地方透明，还有它在界面里显示多大。","打开护符.svg，核对画布与留白，填写资源清单。需要位图时从绘图软件导出两种尺寸，在深浅底各看一次。","源图画布 64×64。若显示目标是 32×32，按两倍导出为 64×64。能打开 SVG 不能说明目标引擎已导入。","交清单、源图和一处透明边检查。实际导入时另附格式、设置、设备截图。","资源、画布、显示、状态","护符.svg、64×64、32×32、待导入"],["让装备数据驱动界面（Data Binding）","","背包卡和比较栏都能显示佩戴状态。如果两个地方各存一份，超时以后就可能一处新、一处旧。","手动回执模式下选择引路、确认、超时、重试、成功。每一步比对事件表中的佩戴、候选和等待。","超时后候选仍是引路，佩戴仍是潮汐。最后一次回执才让两处共同读到新装备。","交程序字段到控件的对应表，加一条失败记录。需要写入与只读显示分列。","事件、数据、读取处、允许写入","超时、潮汐、佩戴标记、否"],["手柄的下一格在哪里（Focus Navigation）","","方向导航靠空间相邻，Tab 一般按控件顺序。把两种路线画出来，看看切成单列后能不能找回原来的物品。","先点第一张卡，按右键或下键到引路，Enter 打开，Esc 取消。切窄屏重复，再用 Tab 走。","回到引路后，下一次操作不必从头开始。键盘演练能查焦点丢失，手柄按键映射和平台返回规则还需实机。","交一张焦点图和两次返回位置，标清输入设备、屏型、未测手柄。","输入、布局、退出、焦点","键盘、单列、Esc、引路"],["界面慢，先分开等待和掉帧（Profiling）","","按钮按下后两秒没换装，可能是回执还没来，也可能是画面卡住。先问这两秒里还有哪些元素会动。","停在手动等待状态，切换减弱动效，核对文字是否持续。把包内两组教学帧耗与回执等待分栏。","教学样本里等待同为 800 毫秒，最长一帧分别为 42 和 18 毫秒。两项差值回答的问题不同。","交时间线、最长帧和待查原因。手动等待、教学样本与真实分析器数据分栏。","范围、等待ms、峰值帧ms、性质","A、800、42、教学数据"],["给接手人一份能照做的规格（Specification）","","程序同事想知道按完以后改哪里，测试同事想知道怎样确认改对了。选一次超时，同时写给这两个人。","保存设置，附上物品表和一次失败后的操作表。按触发、反馈、数据、恢复、负责人整理成一页。","超时后保留候选，确认键变重试。客户端负责显示和禁止重复发送，测试核对实际写入次数。","交规格、设置和复验步骤。换一组材料读回设置，确认仍能重演。","事件、反馈、接收、复核","超时、可重试、客户端、候选保留"],["录一段能看清操作的演示（Walkthrough）","","让看录像的人先知道起点和目标。镜头如果从确认按钮开始，就很难判断用户换掉了哪件物品。","写四个镜头，依次展示原装备、比较、超时与重试成功。录屏时保留指针和焦点，失败提示停留到可读。","第一次回执超时，画面里的潮汐没有被替换。最后成功后再给佩戴标记一个停顿，观众就能自己核对。","交四幅关键画面与对应事件号。有录屏条件再附视频，标出演示性暂停。","镜头、操作、核对、保留","第三镜、超时、潮汐仍在、错误提示"],["哪一项修改缩短了路径（Iteration）","","把第 16 课的两份记录摆在一起，先找出改过的字段。改变两件事后，不能把成效只算给其中一件。","用快捷入口单项对照，写清任务、版本与顺序。把两条路径按首步排齐，用不同标记圈出跳过的页面。","A 经过更多和档案，B 可直达记录，示例少走两步。能否发现新增入口仍需首次试用者回答。","交带原始记录编号的前后图与一句有限结论。保留一次未完成的记录或写明未发生。","调整、可证实、待测、依据","快捷入口、少两步、首次发现率、领取操作表"],["把一次换装讲给面试官（Case Study）","","只看高保真画面，面试官看不见你怎样处理一次没成功的请求。挑一个曾经容易误判的分支，让他跟你走一遍。","先摆取消再摆成功，附同一格焦点截图和事件表。把原始问题、个人修改、验证方法、尚未检查的设备写在下面。","「取消后仍戴潮汐，焦点回引路」可以重放核对。「所有新手都更快」需要另一项研究。","交一页可复查案例，附源文件、个人贡献和素材来源。面试时能解释一个没有采用的方案。","问题、决策、证据、限制","误认已换、补状态文字、取消截图、待同伴试读"]],jd='https://campus.changyou.com/recruitment/design.shtml',jj='https://job-boards.greenhouse.io/studiokraftonboard/jobs/8906470002',names=["换装简报","页面与返回","等待与失败","路径试测","视觉层级","组件状态","引擎交接","演示复盘"],refs=[["Xbox · 给玩家足够的上下文","https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/114","检查一张静止画面能说明几件事。人在哪儿、佩戴了什么、现在按下去会怎样？"],["Xbox · 界面导航","https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/112","看返回与层级怎样保持一致。画出你的第一条正常路线和一条退出路线。"],["Bungie · 《命运》界面演讲介绍","https://www.gamedeveloper.com/art/video-building-the-user-interface-for-bungie-s-i-destiny-i-","从物品管理与系统间移动这两个问题出发，找一处需要保留上下文的切换。"],["Games User Research · 从试玩发现问题","https://gamesuserresearch.com/find-usability-issues-in-games-with-playtests/","对照文中的试玩练习。先记能看到的操作，再把原因写成待验证的推测。"],["Xbox · 文字显示","https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101","按实际观看条件检查字号、间距和放大后的布局。换一种显示尺寸再看。"],["Xbox · 焦点位置","https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/113","玩家能否随时辨认自己停在哪个控件？试着把鼠标移开再检查一次。"],["Epic · UMG 制作实践","https://dev.epicgames.com/documentation/unreal-engine/umg-best-practices-in-unreal-engine?lang=en-US","看布局与数据更新怎样影响制作方式。把装饰、固定文字和会变化的属性分开。"],["Celia Hodent · Epic Games 的 UX 实践","https://celiahodent.com/ux-practices-epic-games/","从具体任务回看选择。你依据的是观察、个人判断，还是研究数据？"]],sources=[refs[0],refs[2],refs[3]],moreRefs={4:refs[3],7:refs[2],8:refs[5],13:refs[1],16:refs[7],20:['Xbox · 对比度','https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/102'],23:['Epic · DPI 缩放','https://dev.epicgames.com/documentation/en-us/unreal-engine/dpi-scaling-in-unreal-engine'],26:refs[0],27:refs[5],29:refs[6],31:refs[3]},how=["先取消一次，再确认一次。看看焦点和已佩戴标记是否指向同一件护符。","用导航图画出入口与返回。玩原型实验时，另记从营地出发的路线。","勾选手动回执，依次试等待、连点、超时和重试。","先在随附路径表预演。正式记录用互动实验中的游戏界面原型与可用性测试。","同一份数据，切换窄屏、长名称与字号。值和单位还在一起吗？","开关状态文字，分别用键盘和指针找焦点。","看物品表、回执与帧耗样本，分开填写推演和引擎实测。","保存设置与操作表。交给同伴时，先给任务卡，走完再看参考路径。"],brief="先看交互要帮玩家决定什么，再看别人怎么观察问题。记录自己的结果时，区分作者的做法和自己的推测。";
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(typeof v!=='number'&&/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}

function bag241(){
 const items={A:{name:'潮汐',long:'潮汐 · 雾港领航员的旧船锚',light:8,count:6},B:{name:'引路',long:'引路 · 东堤失而复得的萤石罗盘',light:12,count:4}};
 const initial={font:16,gap:12,width:'wide',layout:'auto',theme:'dark',labels:true,manual:false,long:false,quiet:false};
 const valid=o=>o&&Object.keys(o).length===Object.keys(initial).length&&Object.keys(initial).every(k=>{let x=o[k];return typeof initial[k]==='boolean'?typeof x==='boolean':k==='font'?[16,18,22].includes(x):k==='gap'?[8,12,16,24].includes(x):({width:['wide','narrow'],layout:['auto','one','two'],theme:['dark','light','wire']})[k].includes(x)});
 const fresh=()=>({wear:'A',pick:'',phase:'背包',focus:'A',sends:0,blocks:0,writes:0,log:[],msg:'夜路需要照明更久的护符。请比较后再决定。'});
 function act(s,k,options){
 let old=s.wear,change=s.phase==='等待',chosen=s.pick;
 function done(){s.wear=s.pick;s.focus=s.wear;s.pick='';s.phase='背包';s.writes++;s.msg='替换成功。已佩戴'+items[s.wear].name+'。'}
 if(s.phase==='空包'&&k!=='恢复')return false;
 if(change&&!['成功回执','模拟连点','超时'].includes(k))return false;
 if(change){
 if(k==='成功回执')done();else if(k==='超时'){s.phase='超时';s.focus='confirm';s.msg='请求超时。仍佩戴'+items[s.wear].name+'，可重试或取消。'}
 else{s.blocks++;s.msg='已拦截重复操作。仍在等待第一次请求的回执。'}
 }else if(k==='清空'){s.pick='';s.phase='空包';s.focus='restore';s.msg='背包里没有可换的物品。已佩戴的护符保留。'}
 else if(k==='恢复'){s.phase='背包';s.focus='A';s.msg='物品已恢复。'}
 else if(k==='A'||k==='B'){s.focus=k;if(k===s.wear){s.pick='';s.phase='背包';s.msg='这件已佩戴，请选另一件。'}else{s.pick=k;s.phase='比较';s.focus='cancel';s.msg='看看照明时间和耐久的变化，再决定是否替换。'}}
 else if(k==='取消'&&s.pick){s.focus=s.pick;s.pick='';s.phase='背包';s.msg='已取消。仍佩戴'+items[s.wear].name+'。'}
 else if((k==='确认'||k==='重试')&&s.pick){s.sends++;if(options.manual){s.phase='等待';s.focus='success';s.msg='正在替换。为方便逐步观察，请在回执区决定结果。'}else done()}
 else return false;
 s.log.push([s.log.length+1,items[k]?'查看'+items[k].name:k,items[old].name,items[s.wear].name,items[s.pick]?.name||'无',s.phase,s.focus,s.sends,s.blocks,s.writes]);return true
 }
 const head=['序号','操作','原佩戴','现佩戴','候选','状态','焦点ID','请求','拦截','写入'];
 return {items,initial,valid,fresh,act,head}
}
function run241(){
 const model=bag241(),{items}=model,$=id=>document.getElementById(id),stage=$('work');let opt={...model.initial},s=model.fresh(),slots={};
 const choices={font:['文字 px',16,18,22],gap:['卡间距 px',8,12,16,24],width:['屏型',['wide','宽屏'],['narrow','窄屏']],layout:['卡片',['auto','自动'],['one','单列'],['two','双列']],theme:['外观',['dark','深色'],['light','浅色'],['wire','线框']],labels:['状态文字'],manual:['手动回执'],long:['长名称'],quiet:['减弱动效']};
 function sync(){for(let k in opt){let el=$(k);if(el.type==='checkbox')el.checked=opt[k];else el.value=opt[k]}render()}
 for(let [k,[title,...arr]]of Object.entries(choices)){
 let l=document.createElement('label');l.innerHTML=title+(arr.length?'<select id="'+k+'">'+arr.map(v=>'<option value="'+(v[0]||v)+'">'+(v[1]||v)+'</option>').join('')+'</select>':'<input id="'+k+'" type="checkbox">');$('tools').append(l);$(k).onchange=e=>{let a=e.target;opt[k]=a.type==='checkbox'?a.checked:typeof opt[k]==='number'?+a.value:a.value;render()}
 }
 function table(rows){return '<table><thead><tr>'+model.head.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>'}
 function size(){let w=$('cards').clientWidth;if(!w)return;let cols=opt.layout==='one'||opt.layout==='auto'&&w<360?1:2;$('cards').style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))';$('widths').textContent='卡区内宽 '+w+' px · '+cols+' 列 · 每列 '+((w-(cols-1)*opt.gap)/cols).toFixed(1)+' px'}
 function render(focus=false){
 stage.className=opt.theme+(opt.quiet?' quiet':'');stage.style.maxWidth=opt.width==='wide'?'640px':'346px';stage.style.fontSize=opt.font+'px';$('cards').style.gap=opt.gap+'px';let wait=s.phase==='等待',empty=s.phase==='空包';
 $('manual').disabled=wait;$('state').textContent='目前佩戴 · '+items[s.wear].name;$('message').textContent=s.msg;
 $('cards').innerHTML=empty?'':Object.entries(items).map(([k,v])=>'<button id="'+k+'" data-action="'+k+'" class="item '+(s.wear===k?'worn':s.pick===k?'chosen':'')+'" '+(wait?'disabled':'')+'><b>'+(opt.long?v.long:v.name)+'</b><span>照明 <strong>'+v.light+' 秒</strong></span><span>耐久 <strong>'+v.count+' 点</strong></span><small>'+(s.wear===k?'✓'+(opt.labels?' 已佩戴':''):s.pick===k?'◇'+(opt.labels?' 比较中':''):(opt.labels?'查看对比':'◇'))+'</small></button>').join('');
 let a=items[s.wear],b=items[s.pick];
 $('compare').innerHTML=b?'<b>'+a.name+' → '+b.name+'</b><div>照明　'+a.light+' → '+b.light+' 秒</div><div>耐久　'+a.count+' → '+b.count+' 点</div>':'选择另一件护符，查看替换前后的数值。';
 $('cancel').disabled=$('confirm').disabled=!b||wait;$('confirm').textContent=s.phase==='超时'?'重试':'确认替换';$('confirm').dataset.action=s.phase==='超时'?'重试':'确认';
 $('restore').hidden=!empty;$('empty').hidden=empty;$('empty').disabled=wait;$('receipts').hidden=!wait;
 $('counter').textContent=s.phase+' ｜ 请求 '+s.sends+' ｜ 拦截 '+s.blocks+' ｜ 写入 '+s.writes;
 $('log').innerHTML=table(s.log);size();if(focus)$(s.focus)?.focus({preventScroll:true})
 }
 stage.onclick=e=>{let b=e.target.closest('[data-action]');if(!b||b.disabled)return;if(model.act(s,b.dataset.action,opt))render(true)};
 stage.onfocusin=e=>{if(e.target.matches('button'))s.focus=e.target.id};
 stage.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('button')){e.preventDefault();if(!e.repeat)e.target.click();return}if(e.key==='Escape'&&s.pick&&s.phase!=='等待'){e.preventDefault();$('cancel').click()}
 if(['A','B'].includes(e.target.id)&&['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();$(e.key==='ArrowRight'||e.key==='ArrowDown'?'B':'A').focus()}};
 function dl(name,body,type){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
 $('restart').onclick=()=>{s=model.fresh();render(true)};
 $('defaults').onclick=()=>{opt={...model.initial};s=model.fresh();sync()};
 $('export').onclick=()=>dl('换装记录.csv',csv([model.head,...s.log]),'text/csv;charset=utf-8');
 $('save').onclick=()=>dl('行囊设置.json',JSON.stringify(opt,null,2),'application/json');
 $('file').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{if(f.size>8192||s.phase==='等待')throw Error();let v=JSON.parse(await f.text());if(!model.valid(v))throw Error();opt=v;sync();$('notice').textContent='已读入设置，操作表未变。'}catch{$('notice').textContent='未读入。请检查参数格式，并先处理等待中的请求。'}e.target.value=''};
 for(let k of ['A','B']){$('save'+k).onclick=()=>{slots[k]=JSON.parse(JSON.stringify({s,opt}));$('load'+k).disabled=false;$('memo'+k).textContent=k+' · '+s.phase+' · 佩戴'+items[s.wear].name+' · '+s.log.length+' 条记录 · 写入 '+s.writes+' 次';if(slots.A&&slots.B){let d=Object.keys(opt).filter(f=>slots.A.opt[f]!==slots.B.opt[f]);$('diff').textContent='设置差异　'+(d.map(f=>choices[f][0]).join('、')||'无')+'。每版操作请分别导出。'}};$('load'+k).onclick=()=>{let v=JSON.parse(JSON.stringify(slots[k]));s=v.s;opt=v.opt;sync();$(s.focus)?.focus({preventScroll:true})}}
 window.addEventListener('resize',size);sync();
}
function page(g){return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>雾港行囊 · ${names[g]}</title>
<style>
*{box-sizing:border-box}body{margin:auto;padding:18px;max-width:1080px;background:#101317;color:#f3f5f8;font:16px/1.62 system-ui,sans-serif;overflow-wrap:anywhere}h1{font-size:26px}h2{font-size:19px}h1,h2,summary,a{color:#ffbc7a}p,h2{margin:8px 0}strong{white-space:nowrap}button,input,select{accent-color:#ffab60;max-width:100%;min-height:42px;padding:7px 12px;border-radius:8px;color:inherit;border:1px solid #637483;font:inherit;background:#222e3b}button,summary{cursor:pointer}button:hover:enabled{border-color:currentColor}button:disabled{opacity:.55;cursor:default}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #fca954;outline-offset:2px}input[type=checkbox]{min-width:20px;min-height:20px}input[type=file]{width:100%}summary{padding:9px}details,section,aside{border-radius:12px;background:#1b222c;padding:10px;margin-block:9px}details{padding:2px 8px}.layout{display:grid;grid-template-columns:minmax(0,1fr) 302px;align-items:start;gap:16px}#tools{display:grid;grid-template-columns:1fr 1fr;gap:8px}#tools label{min-width:0;display:flex;align-items:center;justify-content:space-between;gap:4px;flex-wrap:wrap}#tools select{width:100%}#work{--bg:#132335;--card:#22394e;--fg:#f5fbff;--edge:#86e1d4;--sel:#ffbb77;--f:#ffae5f;min-width:0;color:var(--fg);background:var(--bg);border:1px solid #556070;padding:12px;margin-inline:auto}#work.light{--bg:#f0f5fa;--card:#fff;--fg:#101927;--edge:#086163;--sel:#8c4d00;--f:#a43a00}#work.wire{--bg:#fff;--card:#eee;--fg:#111;--edge:#222;--sel:#333;--f:#555;border-radius:0}#work.wire button{border-radius:0}#work button{background:var(--card)}#work .item:disabled{opacity:.85}#work button:focus{outline:3px solid var(--f);outline-offset:2px}#work .chosen{border:2px dashed var(--sel)}#work .worn{border:2px solid var(--edge)}#cards{display:grid;margin:14px 0}.item{display:grid;text-align:left;align-content:start;padding:10px;gap:6px}.item b{line-height:1.32}.item small{font-weight:bold;color:var(--edge)}#work button:hover:enabled{box-shadow:inset 0 0 0 2px var(--fg)}#state{font-weight:750}#compare{padding:12px;background:var(--card);border-radius:8px;margin:10px 0}#message{padding-left:12px;border-left:3px solid var(--edge);min-height:3em}.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:12px 0}.primary,#work #confirm{background:#ffb568;color:#161719;border-color:#b26817;font-weight:700}#work.wire #confirm{background:#222;color:#fff}#receipts{padding:10px;border:1px dashed var(--edge)}@media(prefers-reduced-motion:no-preference){#work:not(.quiet) #receipts:not([hidden]){animation:wait 1.8s infinite alternate}@keyframes wait{to{border-color:transparent}}}#log{overflow:auto}table{border-collapse:collapse;white-space:nowrap}td,th{border:1px solid #475865;padding:6px 10px}th{color:#9be2df}#counter,#notice{color:#aadfef}#slots{display:flex;flex-wrap:wrap;gap:14px}#slots div{flex:1 1 245px}@media(max-width:820px){.layout{display:block}body{padding:9px}section,aside{padding:10px}#tools label{justify-content:space-between}#work{padding:10px}}
</style><h1>雾港行囊 · ${names[g]}</h1><p>${how[g]}</p>
${data.slice(g*4,g*4+4).map((r,i)=>'<details><summary>'+pad(g*4+i+1)+' · '+r[0]+'</summary><p>'+r[2]+'</p><p>'+r[3]+'</p><p>举例　'+r[4]+'</p><p>交什么　'+r[5]+'</p></details>').join('')}
<div class="layout"><div><section id="work" aria-label="背包试用"><div id="state"></div><div id="cards"></div><div id="compare"></div><div class="row"><button id="cancel" data-action="取消">取消</button><button id="confirm">确认替换</button></div><p role="status" id="message"></p>
<div id="receipts" hidden>模拟回执 · 先试连点，再给出结果<div class="row"><button id="double" data-action="模拟连点">模拟连点</button><button id="timeout" data-action="超时">超时</button><button id="success" data-action="成功回执">成功回执</button></div></div>
<button id="empty" data-action="清空">清空背包</button><button id="restore" data-action="恢复">恢复物品</button></section>
<p id="counter" aria-live="polite"></p><p id="widths"></p><p>Tab 移焦，卡片间可用方向键，Enter 选择，Esc 取消。实线表示已佩戴，虚线表示比较中，外圈表示焦点。数字键盘和手柄请另测。</p></div>
<aside><h2>试验设置</h2><div id="tools"></div><p>开手动回执能停在等待状态，模拟连点、超时与重试。回执区只用于课堂演练。</p><div class="row"><button id="restart">重走流程</button><button id="defaults">全部复位</button></div><p>重走清空当前记录，保留设置。复位还会还原设置。两者均保留暂存的 A、B。</p></aside></div>
<section><h2>对照与交接</h2><div id="slots">${['A','B'].map(k=>'<div><button id="save'+k+'">存 '+k+'</button> <button id="load'+k+'" disabled>载入 '+k+'</button><p id="memo'+k+'"></p></div>').join('')}</div><p id="diff"></p><div class="row"><button class="primary" id="export">导出操作表 CSV</button><button id="save">保存设置 JSON</button></div>
<label>读回本系列设置<input type="file" id="file" accept=".json"></label><p role="status" id="notice"></p><p>A/B 暂存包含画面和操作，关闭前请另存。JSON 只传设置。焦点 ID 中 A 是潮汐，B 是引路。操作表只记录触发动作后的焦点，不追踪鼠标移动。</p>
<div id="log" tabindex="0" aria-label="操作表，可横向滚动"></div></section><p>本地演示不与真实服务器通信。其他软件和引擎制作另做。延伸阅读（需联网）　<a href="${refs[g][1]}">${refs[g][0]}</a>　${refs[g][2]}</p>
<script>const csv=${csv.toString()};\n${bag241.toString()}\n(${run241.toString()})();</script></html>`}
async function pack(g){
 let b=bag241(),s=b.fresh();for(let k of ['B','确认','模拟连点','超时','重试','成功回执'])b.act(s,k,{...b.initial,manual:true});
 let svg=(w,h,x)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+x+'</svg>';
 let o={'先读我.html':page(g),'默认设置.json':JSON.stringify(b.initial,null,2),'超时重试范例.csv':csv([b.head,...s.log]),
 '护符.svg':svg(64,64,'<path fill="#367785" stroke="#9be5cf" stroke-width="3" d="M32 5 L52 25 45 49 32 59 19 49 12 25 Z"/><path fill="#ffcc7a" d="M32 14 L39 32 32 47 25 32 Z"/>'),
 '线框.svg':svg(360,470,'<rect width="360" height="470" fill="white"/><g fill="none" stroke="#252525" stroke-width="2"><rect x="14" y="14" width="332" height="48"/><rect x="14" y="78" width="158" height="140"/><rect x="188" y="78" width="158" height="140"/><rect x="14" y="234" width="332" height="134"/><rect x="14" y="384" width="126" height="60"/><rect x="156" y="384" width="190" height="60"/></g>'),
 '导航.svg':svg(680,280,'<rect width="680" height="280" fill="#141c27"/><g font-size="19" fill="#f6f7ff"><text x="22" y="42">背包　→　选另一件　→　比较　→　确认　→　等待</text><text x="22" y="100">取消　←─────────┘　　　　　　　　　│</text><text x="22" y="155">回到原格，保留旧装备　　　　　成功后写入　←┤</text><text x="22" y="205">保留候选，重试或取消　←────────超时　┘</text><text x="22" y="254" fill="#f9b876">补画　空包、恢复、重试后如何接回等待？</text></g>'),
 '物品表.csv':csv([['ID','名称','照明秒','耐久点'],...Object.entries(b.items).map(([k,v])=>[k,v.name,v.light,v.count]),['C','','','']]),
 '路径表.csv':csv([['任务','路线','终点','类型'],['装备','打开背包 → 探索者护符 → 装备 → 返回营地','营地','预设推演'],['装备','打开背包 → 探索者护符 → 装备 → 返回 → 返回','营地','预设推演'],['领奖','更多 → 资源 → 数据 → 领取','已领取','A 推演'],['领奖','今日记录与奖励 → 领取','已领取','B 推演']]),
 '任务卡.txt':'你马上要走一段夜路。让照明维持更久一些，准备好后告诉我。你也可以随时停止。',
 '交接词表.csv':csv([['字段','控件','文字','更新'],['wear','标记','已佩戴','成功回执'],['pick','比较栏','比较中','选择或退出'],['phase','主按钮','重试','请求超时']]),
 '帧耗样本.csv':csv([['教学样本','回执等待ms','帧1ms','帧2ms','帧3ms'],['A',800,16,42,17],['B',800,16,18,17]]),
 '资源清单.csv':csv([['原图','画布','显示','格式','导入状态'],['护符.svg','64×64','32×32','SVG','待导入']])};
 for(let n=4*g+1;n<=g*4+4;n++)o[pad(n)+'-练习.csv']=sheet(n);return o}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 ui241'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
[data-v40-key^="2|游戏UI/UX|"][data-v38-jump],[data-v40-key^="2|游戏UI/UX|"][data-v38-jump] span{white-space:normal!important;min-width:0!important;max-width:100%!important;line-height:1.5;overflow-wrap:anywhere;height:auto!important}
.ui241-kit,.ui241-steps,.ui241{scroll-margin-top:160px;overflow-wrap:anywhere}
.ui241-kit summary,.ui241-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.ui241-kit summary:after,.ui241-steps summary:after{content:' ＋'}
.ui241-kit details[open]>summary:after,.ui241-steps details[open]>summary:after{content:' －'}
.ui241 a,.ui241-kit a,.ui241-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.ui241-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.ui241-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.ui241-kit details{margin:7px 0}.ui241-kit p{margin:6px 0}.ui241-kit button{white-space:normal}
.ui241-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.ui241-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
.ui241-diff{grid-column:1/-1;overflow-wrap:anywhere;background:#112839;color:#ffd4a7;border-left:3px solid #f69452;padding:12px;line-height:1.6;margin-block:8px}
.q177-results-scroll{overflow-x:auto}.q177-results-scroll table{min-width:470px}.q177-results-scroll th{white-space:nowrap}.q177-results-scroll button{min-width:70px}#u160-compare,#q177-pairs,#q177-diff,#u160-route{line-height:1.65;overflow-wrap:anywhere}#u160-note{box-sizing:border-box;width:100%}#u160-compare p,#q177-pairs p,#q177-diff{padding:9px;background:#142938;color:#dff0fa;border-left:3px solid #fdab63}#u160-compare{overflow:auto}#u160-stage button:focus-visible{outline:3px solid #ffb366;outline-offset:-4px}#q177-pairs{scroll-margin:120px 0}.q177-lab button,.u160-lab button{overflow-wrap:anywhere}#q177-session-actions button{white-space:normal}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">搜狐畅游 · 游戏 UI 设计 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>雾港行囊 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，按本课步骤试一次，再填「'+pad(n)+'-练习.csv」。</p><details '+(n===1?'open':'')+'><summary>从哪里找参考</summary><p>'+brief+'</p><ol>'+sources.map(([title,url,tip])=>'<li><a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>　'+tip+'</li>').join('')+'</ol></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>下一组可读回行囊设置。要保留操作经过，请另存操作表。</p></details>','study225 material225 ui241-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-雾港行囊-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 按取消后还戴着哪一件？':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>半小时读'+job+'的工作内容，半小时试选护符。一小时记录确认与取消，一小时画出返回焦点，最后一小时用窄屏复查。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 ui241-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"设计师和程序员各自要证明什么？"],[25,"招聘里提到界面资源，怎样检查一张图标？"],[8,"让别人复查你画的返回箭头。"],[21,"你更喜欢画物品，还是决定它怎样被选中？"],[3,"怎么知道确认已经生效？"],[5,"要做的决定，放在哪一页？"],[11,"失败后还剩哪几项选择？"],[12,"收到回执之前，按钮还能点吗？"],[9,"用线框先测最容易看错的地方。"],[13,"故意断开一个入口，找出受影响的页面。"],[26,"是谁把换装结果交给画面的？"],[23,"同一组件换个屏型还能用吗？"],[29,"超时这条记录交给谁查？"],[7,"回到营地与回到背包有什么差别？"],[30,"录像里要保留哪一刻？"],[24,"两个地方的属性名一致吗？"],[16,"把 A 和 B 缩小到只差一个入口。"],[14,"给同伴说目标，不要告诉他答案。"],[19,"两列卡片各能占多少宽？"],[31,"把能从两段日志里看出的差异画出来。"],[32,"面试官能复现你说的问题吗？"],[29,"用一份交接规格说明改动。"],[10,"画出提交前的取消和提交后的等待。"],[28,"界面卡顿和网络等待如何区分？"],[18,"移除颜色，状态还能看懂吗？"],[6,"这两项属性谁应该先被看见？"],[17,"字放大后有没有遮住代价？"],[20,"焦点的邻接色是什么？"],[21,"引路和潮汐哪些字段可以共用？"],[25,"源图尺寸和显示尺寸为什么不一样？"],[22,"悬停、焦点、选中各改变了什么？"],[27,"键盘试走漏掉了哪些实机问题？"]];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.ui241=n;set('.v40-lesson-head h2',title);intro(el,n);
 if(goal){let jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 let legacy=q('.p224-kit button',el);all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));if(n===1&&legacy){let x=make('<details><summary>另存旧版背包替换装备</summary></details>');q('details',x).append(legacy);q('.ui241-kit',el)?.append(x)}
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(moreRefs[n]?'　<a target="_blank" rel="noopener" href="'+moreRefs[n][1]+'">'+moreRefs[n][0]+' ↗</a>':'')+(n===1||n===32?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 let speak=["先做一个小判断。你点了新护符，原来的护符就该卸下吗？玩家要先看到换来的好处和代价，才有理由按下确认。","同一个数字放在手机上，可能和它的单位隔了一行。等玩家把视线移到确认区，刚刚读到的属性还在眼前吗？","切到另一页是一种界面变化，换好装备是一次数据变化。两者可能挨得很近，分别记录才能找到差错。","先记下屏幕上能看见的事。至于看的人为什么误解，留给下一次试读去查。","一块区域需要多大地方，和它是否值得单独占一页，是两道不同的问题。先画信息属于谁。","玩家要把照明和耐久放在一起权衡。数字离得太远，比较就变成了记忆题。","回到营地省一步，回到背包能接着选。决定按钮去向之前，先写出玩家下一件想做的事。","焦点是下一次输入会送达的位置。判断退出有没有回到原处，要看下一次按键交给了谁。","线框允许你很快换掉一块布局。先用真实的长名字和带单位的数值试，空方块占不满的地方最容易被忽略。","按钮收到点击，说明有人提出了请求。装备数据何时更新，还要等一次可验证的回执。","同一句「操作失败」可能把三种人留在原地。把能恢复的动作写进提示，玩家才知道是换物品、补条件还是稍后再试。","反馈先让人知道刚才那一下已经按到了。等结果回来之前，再按一下应该产生的后果需要提前约定。","纸面箭头不会检查控件能不能按到。看完连接关系，再亲自走一遍，才能看到被盖住的入口。","你说出的每个按钮名都在替试玩者做决定。给他一个有缘由的目标，再把可以判定完成的标准留给记录者。","走错以后返回，也是记录的一部分。回到首页前那几步往往比最后点对的那一下更值得回放。","一段路变短，可能是多了入口，也可能是名字容易认。先把能固定的东西固定，接着只改一个条件。","物品名负责认出对象，数值负责比较，提示负责交代结果。三种文字的任务不同，优先保证做决定时要看的内容。","图形先让人分辨不同，再通过上下文让人理解含义。给图标配上短标签，看看它们有没有表达同一件事。","把卡片区当作一段已经量好的长度。分列以前先扣掉空隙，否则最右侧一定会多出来一截。","文字背景和焦点周围的颜色可能不同。分两次量，才知道要调的是字、按钮还是外圈。","复制一张卡很快，难的是第二件物品换上去以后，仍然只有一个已佩戴标记。","指针碰到和真正按下之间，玩家还可以反悔。把这几个瞬间拆开，便能找到哪些信息不能只靠悬停显示。","宽度变少时，可以减少列数，也可以重新安排次要信息。别让字号总是替其他内容让路。","一个名词换了说法，有时就像多出了一种资源。让同一字段在卡片、详情和提示中叫同一个名字。","画布边长决定文件里存了什么，显示尺寸决定屏幕上能看见什么。两项在交接表里要各占一列。","数据绑定指控件根据数据变化更新显示。这里关心的是谁更新佩戴记录，哪些控件只需要接收它。","方向键需要一个明确的邻居。双列变单列后，原来向右走的路需要重新安排。","一张截图说不清屏幕上那一下停顿。把首个反馈、收到结果和最慢的一帧分别记下来。","交接时挑最容易意见不同的一条异常。让接手人只看规格就说得出发生了什么、接下来可以做什么。","录像的开头应让人认出原状。如果省掉了旧装备，最后那句成功也就失去了参照。","读日志时把同一个任务的起点对齐。再去找第一次走向不同页面的时刻，看看它与改动的入口有没有关系。","一页案例容不下所有练习。选最能说明判断的一次反复，把还缺哪一种验证讲清楚。"][n-1];
 set('.v53-case-heading h4','真实游戏案例 · '+title.split('（')[0]);set('.gcl57-opening',speak);
 let meaning=[["玩家任务","玩家带着某个目的走完的一组行为。换护符只是操作，走夜路时多照明几秒才是目的。"],["使用情境","玩家操作时所在的环境、使用的设备和受到的限制。同一比较栏在横屏和窄屏里要分别检查。"],["成功条件","可以观察和核实的结束标准。替换成功要同时看到引路已佩戴、候选清空和返回位置正确。"],["可用性问题","影响玩家理解、操作或恢复的具体障碍。观察到的现象和对原因的推测应分开。"],["信息架构","内容的分组、命名和组织方式。背包管选择，比较栏把选择的后果说清楚。"],["信息优先级","按照当前决策的重要程度排列信息。照明和耐久比护符来历更早影响决定。"],["界面导航","在界面区域或不同页面间寻找目标和移动的方式。详情可以直接回营地，也可以逐级退回背包。"],["焦点返回","关闭临时界面后恢复可操作位置。例如取消比较，焦点回到刚选择的物品格。"],["线框图","用简化图形表达信息和控件位置的布局草稿，适合早期改变阅读顺序。"],["交互流程","输入、系统响应和状态变化组成的有向路径，既包括确认成功，也包括取消与失败。"],["空状态与错误状态","空状态说明暂时没有可显示的内容，错误状态交代一次操作未按预期完成。恢复手段随原因变化。"],["等待与重试","等待指请求已发出、结果未定。重试是明确失败后再次发送，等待中应避免无意重复。"],["交互原型","可对输入作出响应的界面样本。它能验证用户能否找到路径，模拟回执不能证明服务器已写入。"],["可用性测试任务","请试玩者在给定情境达成可观察的目标。例如让照明维持更久，不透露先点哪个入口。"],["实际路径","试用中真实发生的动作序列。把绕路和后退也计入，才能与设计时的最短路径对照。"],["控制变量比较","保持任务和其余条件一致，只改变要考察的一项。这里单独改变快捷入口。"],["文字排印","利用字形、字号、间距和对齐组织文字。比较两件护符时，要让数值和单位一起读。"],["图标设计","给操作或状态安排可区分的视觉符号。对勾传达佩戴，边框传达焦点。"],["栅格布局","按列、间隔和边距组织控件的方法。卡宽等于扣掉列间空隙后的可用内宽除以列数。"],["对比度","两个颜色之间亮度差异的量化表示。文字相对于底色和焦点相对于相邻区域要分别检查。"],["可复用组件","结构和行为一致，能接收不同数据的界面单元。两件护符共用一套卡片，佩戴状态随数据变化。"],["控件状态","控件因输入或规则变化呈现的外观和可用行为。例如等待时确认键不能再次发送请求。"],["响应式布局","根据实际可用空间改变排列的布局方法。例如缩窄时把两列物品改排为一列。"],["一致性","相同含义的内容在不同页面保持一致的名称、表现和行为。确认键和结果提示要能对上。"],["资源交接","让接手人取得制作源件、运行文件和使用规格的过程。原图尺寸与目标显示尺寸需要分列。"],["数据绑定","建立应用数据和控件显示之间的关系。例如成功回执改变装备记录，佩戴标记和比较栏随之更新。"],["焦点导航","通过按键在可操作控件之间切换输入位置。要同时检查前进、返回和布局改变后的去处。"],["性能分析","用时间与资源样本定位慢在哪里。网络等待和单帧绘制耗时需要不同记录。"],["界面规格","让开发和测试都能操作和核实的行为约定。写清某个输入在什么条件下如何改变状态。"],["原型演示","按任务过程展示输入和结果的说明。剪辑要保留影响判断的关键动作和回执。"],["迭代","根据一个已经识别的问题修改方案，再回到原任务核对结果。保留改动前的那条记录。"],["案例分析","把问题、个人取舍、结果和边界放在一起，读者可以据此检查你的结论。"]][n-1],ts=all('.gcl-term',el);
 if(ts.length){let term=title.split('（')[1].slice(0,-1);ts[0].innerHTML='<summary>'+meaning[0]+' <small>'+term+'</small></summary><p>'+meaning[1]+'</p>';for(let z of ts.slice(1))if(['Quest','Rigging','Git Tag','Matchmaking','Scene','Gameplay','Timing and Rhythm','Route','Rendering Stage',term].includes(q('summary small',z)?.textContent.trim()))z.remove()}
 if(n===1)q('.ui241-steps details',el)?.setAttribute('open','');
 let core=q('.gcl57-core',el);if(core&&!q('.gcl57-opening',el))core.before(make('<p>'+speak+'</p>','ui241'));

 if(n<32){let next=q('.gcl57-next',el);if(next)next.innerHTML='下一课　'+link(n+1,data[n][0]+' →')}
 if(!guide)return;for(let p of all(':scope>p',guide))if(p.textContent.includes('完成后交付'))p.textContent='这次请先做　'+fields+'的记录。';
 set('h3','动手做 · '+title,guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=["打开「先读我」直接操作。浏览器截图留画面，CSV 记数据。","用导航.svg 和路径表标注。原型实验用探索者护符，材料包用潮汐和引路。","线框模式看结构，手动回执停住等待，操作表查重复写入。","用原型实验核对连接，用可用性实验做两轮记录。纸上推演请单独注明。","改字号、背景和间隔，配色比值请在可用性实验核对。","物品表给内容，背包预演查状态与切列，Figma 可另画组件。","用资源表与数据表排演，再把 UMG 的布局、事件和性能放回引擎验证。","设置文件存配置，操作表存步骤。演示可用系统录屏或 OBS。"][g];
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&q('summary',d)?.textContent.includes('对照小样'))d.remove();
 let li=all(':scope>ol>li',guide);
 if(li.length>=3){for(let [i,x] of [begin,op,check].entries()){set('p',x,li[i]);set('.w222-extra',[fields,model,'把尚未试过的情况标为待测，留下原始记录。'][i],li[i])}}
 let submit=all(':scope>p',guide).find(p=>p.textContent.includes('提交文件'));
 let artifact=["两条换装记录","宽窄屏对照","三条验收条件","误读问题单","背包结构图","优先级清单","两条返回路径","焦点返回表","比较栏线框图","写入流程图","三态恢复表","重试记录","可达性检查","试玩任务卡","两轮路径记录","单项对照","文字规范","状态图标组","栅格标注图","两组对比值","组件字段表","控件状态矩阵","布局对照表","用词清单","图标清单","数据对应表","焦点图","帧耗分析练习","交接规格","四镜分镜","迭代对照","一页案例"][n-1];
 set('.v40-lesson-head .gcl-output','先交　'+artifact);
 for(let p of all('p',el))if(p.textContent.startsWith('本课请完成「'))p.remove();
 for(let p of all('h4',guide))if(p.textContent.startsWith('完成后交付'))p.textContent=p.textContent.replace('完成后交付','制作阶段目标');
 if(submit){let old=submit.textContent.replace('提交文件：','');submit.textContent='先交　'+artifact+'，附本课练习表。';submit.after(make('<details><summary>用制作软件复做时再补交</summary><p>'+old+'。附版本和复验条件。预演、预测或模拟样本请分开标注。</p></details>','ui241-pad'))}
 if(n===1)set(':scope>ul>li','确认与取消各留一条操作表，分别写下佩戴与焦点。',guide);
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
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《雾港行囊》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let scores=all('[data-cra31-score][aria-pressed="true"]'),grid=all('.v209-cra-grid article',target);
 if(scores.length===6&&scores.every(b=>b.dataset.value==='0')&&grid.length>=3){
 let url=v38CourseHref(role,0,0,0),heading=q('.v209-cra-heading',target);
 if(heading)heading.innerHTML='<h3>第一周学会检查一次换装</h3><span class="tag">游戏 UI/UX</span>';
 grid[0].innerHTML='<small>01 · 今天</small><h4>界面设计和界面开发分别做什么？</h4><p>选中一件护符，等于已经戴上了吗？</p><a class="btn" href="'+url+'">读岗位职责 →</a>';
 grid[1].innerHTML='<small>02 · 本周</small><ol><li><a href="'+url+'">读懂岗位职责</a><br><small>圈出风格、布局与组件</small></li><li>'+link(1,data[0][0])+'<br><small>分别试取消和确认</small></li></ol><p>'+(q('#cra31-weekly')?.value==='4'?'半小时读职责，半小时试护符。一小时记录两次操作，一小时画焦点返回，最后一小时用窄屏复查。':'分别记下谁被选中，谁已佩戴。')+'</p>';
 grid[2].innerHTML='<small>03 · 复查</small><h4>隔天再看一次</h4><p>取消后焦点回到引路，佩戴标记又该留在哪里？</p><p>有独立修改记录后，再看'+link(32,'如何展示过程')+'。</p>'
 }
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 雾港行囊 →';let p=q('p',sel.parentElement);if(p)p.textContent='夜路要多照明几秒。比较两件护符，试试按取消会怎样。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#ui241-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>从背包练习到交互测试</b><p>网易交互设计的候选人回忆没有公开模块细节。把背包当作自己的练习，准备线框、高保真、可操作源件和演示。用一次取消解释焦点，另用一次超时解释怎样恢复。提交格式以收到的题面为准。</p>'+link(9,'线框')+'　'+link(13,'原型')+'　'+link(30,'演示'):'<b>建造按钮可以连按吗？</b><p>给《岛屿修造坊》列出材料不足、可以建造、等待回执、超时和重复输入的不同结果。先画出消耗发生的位置，再交两种屏型。就业实战另做角色养成或商店，带上组件与异常状态。</p>'+link(11,'空态')+'　'+link(12,'连点')+'　'+link(23,'适配'));
 x.id='ui241-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.ui241||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.ui241='1';a.href=addr(1);a.textContent='试试取消换装 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='选引路再取消。看焦点和已佩戴标记各在哪一格。'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}



 if(name==='jd'){
 let list=q('#v4-jd-list'),s=q('#v207-jd-role');
 if(list&&s){let draw=()=>{q('#ui241-jd')?.remove();if(s.value!==role&&s.selectedOptions[0]?.text!==role)return;
 let d=make('<b>先辨认设计与开发</b><p>'+job+'的校招页面提到视觉风格、布局与界面资源。实习样本中莉莉丝 GUI 涉及图标与横幅，<a href="'+jj+'" target="_blank" rel="noopener">KRAFTON Montréal ↗</a> 的 UI 编程则看开发和调试。投递前请查最新岗位列表。</p><button type="button">切到实习</button> <button type="button" data-campus>看校招设计</button>　'+link(21,'组件')+'　'+link(26,'数据'));d.id='ui241-jd';list.before(d);for(let b of all('button',d))b.onclick=()=>{let t=q('#v4-jd-tier');if(!t)return;let o=Array.from(t.options).find(x=>x.text===(b.hasAttribute('data-campus')?'校招':'实习'));if(o){t.value=o.value;t.dispatchEvent(new Event('change',{bubbles:true}));list.scrollIntoView({block:'start'})}}};
 draw();s.addEventListener('change',()=>queueMicrotask(draw))}
 }
 if(name==='reports')q('#app h1')?.after(make('<details><summary>游戏 UI/UX · 雾港行囊</summary><p>第一份材料解压后打开「先读我」，选引路，先取消再确认。开手动回执，依次点确认、模拟连点、超时、重试、成功回执。最终只应写入一次。设置和操作表要分别保存，A/B 留在当前页。</p><p>原型实验用探索者护符，比较直接和逐级返回。可用性实验用星图奖励，先按「只比较快捷入口」，两轮结束要点「查看两轮结果与导出」。如果同一人先后走两遍，时长可能受熟悉程度影响。</p>'+link(1,'去第一周 →')+'</details>'));
 if(name==='experiments'){
 let guide=q('.v203-lab-first'),id=location.hash.split('/')[1];if(!guide)return;
 if(id==='ui-prototype')guide.innerHTML='<summary>第一步 · 装备后回哪里？</summary><p>按开始玩家测试，打开背包，点探索者护符、装备、返回营地。记 A。重置测试，这次装备后逐级返回，记 B。载入 A 看佩戴和操作记录。哪一条路能继续挑东西？</p>';
 if(id==='usability-lab')guide.innerHTML='<summary>第一步 · 让两轮只差一个入口</summary><p>点只比较快捷入口，再开始两轮。两次都去领观测奖励。完成第二轮后点「查看两轮结果与导出」，核对首步和动作数。没有找到入口也可以结束本轮，保留未完成的过程。</p>';
 }
};
v204LabManifest.u160Mount=['ui-prototype-core-v241.js?v=241','ui-prototype-ui-v241.js?v=241'];
v204LabManifest.q177Mount=['usability-core-v241.js?v=241','usability-ui-v241.js?v=241'];
return {pack,data,addr,bag241}})();