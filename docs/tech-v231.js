/* Technical Design. The executable lesson and the source sheet share one implementation. */
const tech231=(()=>{
const role='技术策划',data=[["差一件零件，维修台该说什么","","先读雾港工单。A 台修好要五件零件。请先猜库存为四时，按维修会发生什么。","在离线页把开局库存填成 4，开新局后按「开始维修」。改成 5 重开，开始后按两次「完工」。把库存、进度和门分别填入字段表。","库存够只表示允许开工。开工时锁定成本，完工才扣五件并开门。第二次完工，库存仍是零。","从工作簿和状态图应能读出扣料的时刻。用 6 件重跑，门开时应剩 1 件。","库存、输入、返回值、余额、门","4、开始、short、4、关闭"],["把库存和成本写成两列","","找出草稿里的 cost 和运行状态里的 part_count。前者是报价，后者是玩家当下能拿出的数量。","在字段表给两列填上类型、范围、默认值和谁能改。试着让 A 台免费，再把 5 写进引号里，分别校验。","0 是合法库存。成本限定为 1 到 99 的整数，字符串“5”不能直接参与判断。","移除 cost 也要报到具体行。确认错误时有效版本仍能使用。","字段、归属、类型、范围、缺失处理","cost、配置、整数、1至99、拒绝草稿"],["谁能扣料，谁只负责显示","","对着分工图，从按钮沿箭头找到唯一会写库存的地方。想一想提示窗口打开两次是否应该扣两次。","给 A 台开工、完工各记一次输入和返回码。在图上圈出物品栏、门与提示，写到回执经过的边上。","按钮发请求。工单核对当前库存后写一次。门读完成标志，界面读剩余数量，两边都不再扣料。","断开提示这一条箭头，业务结果还能成立。写下哪一层负责显示失败原因。","请求、接收方、返回码、读取者、可写库存","完工、工单、done、门与界面、工单"],["用四次输入验收一扇门","","先在走查表写期望。只改开局库存，A 台始终按五件报价。","库存 4、5、6 各开一局。每局先开工，能开工再完工。最后补一次连续点击。把记录序号抄到表里。","库存 5 是刚好够，6 能查出把余额错误清零的实现。再按一次才看得出是否重复扣料。","缺料时门关，另外两次分别剩 0 和 1。对照日志，不把自己写的期望当实测。","用例、初值、期望、实测、记录序号","刚好够、5、门开余0、待测、待填"],["把能否开工写成函数","","在规则.js 搜索 quote。它接收库存和报价，返回一个原因码，便于界面显示。","先遮住函数体，手算 4 和 5 的结果。再把报价改成 6，保持库存 5。给函数追加一个缺参数的测试。","同样的库存 5，报价 5 返回 ready，报价 6 返回 short。输入无效时返回 invalid，不当成缺料。","调用函数前后库存不变。扣料留在完工分支。","库存、成本、预期码、实际码、副作用","5、6、short、待测、无"],["读入配置，找到出错的那一行","","打开工单.json 和故障.json。先看括号能不能配对，再看每行的内容能不能交给维修台。","载入错表后校验。修第一行的成本，保留第二行的错门引用。再删掉一个逗号，比较两种报错。","缺逗号时还没读出整份表。门号拼错时表已经能读，下一步是查引用。","写明错误所在的阶段、行号或文件位置。不能用 0 补空白后继续开工。","输入、阶段、定位、修法、有效版本","错门、引用、第二行、查门清单、保持不动"],["一次按键只发一次请求","","站在 A 台前，用 5 件库存连续按两次开始。看第二次有没有新建订单。","依次试离开区域、缺料和重复开始。对着规则里的 start 分支，按判断顺序把原因码写进事件表。","进入区域只允许操作。已经开工时再按开始，返回 busy，仍沿用第一次的报价。","同一订单只能完工一次。重复开工和重复完工的提示应能分辨。","地点、输入、之前、返回、之后","A 台、开始、施工中、busy、施工中"],["按日志复现一次写入失败","","先完成一笔正常维修，记下成功回执。再开新局，在完工前勾选「模拟写入失败」。","失败后先查看门、余额和工单。取消勾选，只重试完工。把两次输入连同序号、版本写进缺陷单。","写入失败时仍在施工中。若门先开了，重试时就无法判断库存究竟有没有扣过。","错误发生时余额不变。恢复后得到一次 done，记录里能查到先后顺序。","序号、版本、操作、结果、后续","待填、1、完工、write_failed、去掉故障重试"],["把一座维修台拆成三个对象","","先看场景草图。用方框代表感应区、维修台和门。每个方框只写一个职责。","照接入说明在所选引擎放置区域、按钮和门。没有引擎时先用离线页切换位置，拿到对象名和预期事件。","A 台指向 gate_a。把 B 台也连到 gate_a 会使两张工单争用同一扇门，校验器应报错。","从空场景能指出区域边界、门号和库存所有者。纸面走查与引擎运行分栏。","对象、组件、输入、输出、绑定","A 区、范围检测、玩家进入、允许操作、A 台"],["完工后，门和界面怎样收到消息","","开工再完工，观察日志中通知一栏。找一条被拒绝的记录作对照。","在事件图画出完成消息的两条去路。把打开界面、关闭界面、重新打开排进时间轴，标出订阅和解绑。","一次成功让门和界面分别响应。反复打开界面后数字跳两次，先查旧订阅有没有解除。","离线记录是约定的通知清单。接入引擎后分别打印回调次数，再判断是否重复绑定。","事件、发出者、接收者、触发时点、解绑时点","done、工单、界面、写入成功、界面关闭"],["能取消的施工和不能撤回的完工","","打开状态.drawio。用手指沿着空闲、施工、完成走一遍，再找回到空闲的那条线。","各跑一次开工后取消、开工后完工、完工后取消。为每条边补进入条件、写入和被拒绝时的回应。","施工期的报价只是快照，取消不用退款。完成后再点取消，不能把门关回去。","每个按钮在三种状态下都有确定结果。没有画出的边要写明拒绝原因。","原状态、输入、条件、新状态、库存变化","施工、取消、未完成、空闲、0"],["重开一局时清掉什么","","先让 A 台完工，B 台保持空闲。存一个局内快照，再开一局。","对照恢复快照和新局的库存、门、报价。再改配置版本后尝试恢复旧快照。","开新局按输入框重建两台设备。恢复应读回已扣料的余额。版本不符需拒绝或迁移，本练习选择拒绝。","恢复不再次发送完工通知。分别写出本局状态、版本和测试历史是否跨局保留。","动作、工单、库存、门、通知","恢复、已完成、0、开、不重发"],["给两张工单定一份字段规范","","对照字段表和工单.json，圈出每张工单都要有的 id、cost 和 gate。","把 A、B 的值填进 CSV，故意让两行使用同一编号。再将成本留空，观察不同错误。","A 和 B 是稳定编号。修改成本不应该换编号。重复时程序无法确定应该使用哪行。","表头、类型和范围与第二课一致。能从报错回到具体记录。","字段、约束、合法例、反例、错误阶段","id、唯一、A、重复A、导入"],["从表格导入两行数据","","打开工单.csv，首列 Name 对应行名，另外两列分别是成本和门号。","在离线页选取 CSV 文件并校验。对照工单.json，检查行名怎样变成 id。有 UE 工程时另建相同字段的结构体导入 DataTable。","改排序后仍按 A 查报价。若按行序查找，交换两行就会让 A 台读到 B 的成本。","对比交换前后的报价。CSV 练习仅支持指定表头和无引号的简单值，记录实机导入消息时另列。","行名、目标字段、类型、值、读取方式","A、cost、整数、5、按行名读取"],["施工一半，报价从五改到六","","用 5 件库存开始修 A 台，先别完工。记下工单的报价与版本。","在草稿把 A 的成本改为 6，校验并应用。旧单完工后再用 5 件开新局，比较两次结果。","施工时接的是五件的工单，此后按五件结算。新订单读到六件的报价，五件无法开工。","日志能同时看到生效版本和订单报价。回退配置后，新局按五件重新验证。","订单、开工报价、当前报价、余额、结论","旧单、5、6、0、按锁定价"],["把坏表挡在运行版本之外","","先记下有效版本与 A 的价格。载入故障表，逐条修复，最后再点应用。","依次制造重复编号、负数、门号不存在和版本相同。每次只留一个错，保存校验结果。","第一行合格、第二行不合格时，两行都不发布。否则下一轮无法解释究竟跑了哪一版。","拒绝后仍能用原来的报价开工。全表通过后版本只增加一次。","错误、定位、允许发布、原值、恢复","未知门、B.gate、否、gate_b、改回合法引用"],["进入区域只亮提示","","观察位置栏。离开 A，重新进入 A，先别按开始。","依次走 A、区域外、B。每步记录操作对象与可见提示。再试一次区外开工，标出谁拦截了请求。","进入只选定目标。若自动扣料，玩家路过时就把维修做完了。","连续进入两次不会新建工单。离开后没有旧台的操作目标。","区域、触发、提示、开单、库存","A、进入、可请求维修、否、未变"],["让任务栏跟着工单走","","把第一台维修视作任务目标。把“已到场”“施工中”“已修复”写成三条不同提示。","接近后开工、取消、再开工、完工。给任务栏列出每次应读取的字段，比较离开与取消。","离开只改变当前操作目标，施工仍在。取消才把那一台改回空闲。","任务完成从工单状态读取，不能用“已经按过开始”代替。","输入、台号、之前、之后、目标栏","离开、A、施工、施工、回到A继续"],["同一波事件只能发一次奖励","","打开波次.csv。把三只巡逻机器人撤离看成同一波的三个事件。奖励是下一次修门需要的零件。","在离线页按行送入撤离事件。重复第二个，最后一个送两遍。核对唯一编号数、余额和开工结果。","开局 2 件，三只都撤离后再给 3 件。重复消息只记一次。用这 5 件试修 A 台。","前两只撤离不发奖，第三只到齐只发一笔。把领取与消耗两条记录分开。","事件、唯一计数、奖励、余额、后续","第三只、3、3、5、可以开工"],["两座台共用五件库存","","开局 5 件。在 A 开工，切到 B 也开工。两张单都报了价，但都还没扣料。","先完工 A 再完工 B。重开后交换顺序，最后把库存改成 8 重试。","B 先完成，余 2 件，A 再来就不够了。结算时必须重新检查余额，不能沿用开工时的判断。","每轮写出两次回执和最终余额。失败的那张单可以取消，不出现负库存。","库存、顺序、第一笔、第二笔、余额","5、B再A、成功、缺料、2"],["手工查表最容易漏掉哪一列","","打开三份样表，先别点批量检查。给自己计时，标出各表的第一处错误。","按列写下人工检查动作。再运行批查，比较漏掉的重复编号和跨表门号。","看一行就能判断成本是否为负。想找重复编号，得记得其他行写过什么。这两类检查要分开。","写出实际花费的时间和漏报项。小样太少时不外推整月节省的工时。","步骤、检查对象、人工用时、遗漏、适合自动化","找重号、两行ID、待测、待测、是"],["让报错的人知道下一步点哪里","","把 A 的成本改成负数，观察错误信息离编辑位置有多远。","画一张面板图，把草稿、有效值、校验、应用和回退各放在一个明确的位置。替换一条含糊提示。","“导入失败”不能定位。“第 1 行 cost 应为 1 到 99 的整数，当前有效表未改”能指导下一步。","让读者不用打开源代码，能说出哪格要改，哪一个版本仍在运行。","区域、输入、反馈、下一步、是否写入","校验、错误成本、行与字段、改正重试、否"],["三份表一起查，哪一份可以用","","对照三份样表的文件名。预测坏表排在中间时，第三份还会不会被检查。","按「批查三份样表」，导出报告。逐文件核对行数、错误位置和原因，再改用文件选择器一次选多份 JSON。","第一份正常，第二份有负成本和坏门号，第三份重复了编号。坏表不会中断下一份检查。","报告含每份文件。批查前后当前草稿、有效版本和游戏库存都没改变。","文件、行数、结果、错误、原件","重复.json、2、未通过、编号重复、未改"],["回退配置能退回已花掉的零件吗","","先保存有效表。在新版本中用 6 件修好 A，再回退报价。","写出草稿、有效表和运行状态各自的变化。取消草稿修改，再尝试第二次回退。","回退只还原上一个有效配置，不会返还玩家用掉的库存。若要重新测试，另开一局。","回退后的报价是 5，旧局仍然开门。再次回退应说明没有更早的备份。","动作、版本、价格、门、余额","回退、1、5、开、0"],["共用判断，分开保存进度","","打开规则.js，在 quote 和 act 函数之间画一条边。分别找出 A 和 B 的状态存在哪里。","库存 4 时先让 A 报价，后让 B 报价。给共用的判断函数画输入输出，另画两份工单的存放位置。","同一函数对成本 5 和 3 得出不同结果。若把施工状态也做成全局唯一，B 会误以为 A 的订单属于它。","取消 B 不影响 A。图中能看到共享库存与独立订单的边界。","字段、范围、读取者、写入者、应隔离","施工状态、单台、界面、工单、是"],["给调用者一个说得清的返回值","","找出 quote 的三个分支。调用者需要区分库存不足、配置无效和允许开工。","用测试页分别传入五件、四件和非整数。为每个结果写一条提示。把有效配置的默认值与缺字段行为分开。","预设给 A 填 5。别人传来一份没有 cost 的表不能悄悄补 5，否则填错列也可能被误判为成功。","手写一个调用例和一个错误例。函数只返回判断，不改订单或库存。","调用、库存、报价、返回、界面","quote、4、5、short、还差一件"],["删去脚本里写死的五","","打开硬编码对照.js，圈出直接写在判断和扣料里的两个 5。","只把旧判断改成 4，算一遍四件开工后的余额。再让新实现从配置取价，把 A 改为 4 后重跑。","旧判断会放行，若仍扣五件就出现负数。新代码在开工锁定报价，完工再用同一数值复核。","新稿改价只需动配置。B 台仍按三件报价，不能一起被改成四件。","位置、原值、新值、依赖、复测","A.cost、5、4、开工和完工、B仍需3"],["改一次报价要重测几处","","准备一张变更单，A 的成本提高一件，B 的报价保持。先列需要检查的文件。","给旧脚本和配置版各做一次修改，记录编辑位置、校验、回归项和用时。把学习软件的时间单列。","写入点少了，测试项未必减少。正在施工的快照和库存边界仍要检查。","比较在同样任务下测到的差异，保留没测的项目和复测时间。","方案、修改点、校验项、回归项、用时","配置、1处、值域、旧单与新单、待测"],["区分工作副本和生效版本","","下载有效表和草稿各一份，先看文件里的 version，再看文件名。","为一次成本调整写修改说明。列出基线、候选、评审条件和恢复文件。在版本库中保存差异，或用两个目录手动对照。","文件叫“最终版”不能防止旧表覆盖新数据。候选版本必须高于当前版本，且要与当次评审内容一致。","尝试重复应用同一版，确认被挡住。回退后若重用编号，还要核对实际字段。","基线、候选、修改、检查、恢复","1、2、A改6、两种订单、保留原表"],["门号存在，为什么还要检查绑定","","把门清单和两行配置并排放。先把 gate_b 改成 gate_c，再改成 gate_a。","分别执行校验。前一个名字查无此门，后一个能找到门却被两台同时引用。为两类错误写不同修复建议。","存在性检查只能证明名字可用。本场景还要求一台对应一扇不同的门，必须另查冲突。","恢复后两扇门分别开一次。资产清单只验证课堂约定的标识，实际工程仍要查场景绑定。","来源、引用、存在、占用、结论","B、gate_a、是、A已使用、拒绝"],["把第一次改价交给策划独立完成","","复制干净材料，合上自己的笔记。假设只收到一句话，明天起 A 要多花一件。","按使用说明完成改价、预览、应用、试修和回退。请同伴只看说明走一次，独学时写成自测。","若同伴在草稿里看见 6 就开始试修，说明文档漏写了应用步骤，或者页面没有把有效值放在显眼处。","注明操作者和卡住的步骤。没有外部读者就不声称别人已学会。","操作者、步骤、误解、补充、复测","自测、预览、尚未生效、标注有效报价、待测"],["写清谁来处理一张旧工单","","让一个五件订单停在施工中，另一个人准备提高成本。列出最担心的三件事。","给风险写发生条件、观察位置、负责人和处置。分别处理旧单涨价、错误门号和旧快照恢复。","技术策划先确定旧价承诺，程序核对持久化，测试按旧单与新单两条路径验收。","每项风险都能指出一条具体记录。未经引擎验证的存档兼容保留为待查。","风险、触发、信号、负责人、措施","旧单涨价、施工时换表、回执扣6、技术策划、核对快照"],["先写一条应该失败的测试","","打开自测区，跑一次原稿。挑出一个正常结果作为对照。","把缺门、负成本、重复完工、写入失败分别做成单因素用例。每次记预期、实际和不该改变的字段。","报错只是第一步。写入失败如果仍扣了库存，这个用例就没通过。","四个失败点都要有恢复操作。导出自测与自己的走查记录，注明两者来源。","输入、预期码、保持不变、恢复、实测","写入失败、write_failed、余额和门、取消故障后重试、待测"],["数清一次完工发了几条消息","","开工后连按完工三次。在记录里圈出三条输入、一次成功和两个通知接收者。","在 CSV 中按轮次和返回码筛选，分开数请求、成功和拒绝。把时钟更新等无关事件从统计口径中拿掉。","按键三次只成功一次。门和界面各收到一次结果，不能把两次通知算成两次结算。","找到每个计数对应的行号。未在正式引擎测过的回调频率不要填成实测。","完工输入、成功、拒绝、接收者、扣料次数","3、1、2、门与界面、1"],["把读表和校验分开计时","","打开计时区。先运行一轮预热。一次样本包含五十份两行表，记录设备、浏览器和输入量。","再做五轮，对比解析、校验和生成报告的中位耗时。用浏览器性能工具另取内存快照并标出采样时间。","页面显示的是本地脚本耗时，不能从一个很短的毫秒数推出引擎帧率。内存没采样就写未测。","保留各轮原值和中位数。时钟精度显示为零时增加重复次数再比。","阶段、每轮行数、重复数、中位毫秒、内存","校验、100、5、实测后填、未测"],["修一次重复解析，重跑相同用例","","读计时区的两种实现。第一种每次查询都解析，第二种在同一轮只读一次。","固定输入和查询次数，比较两种实现的总和、解析次数与用时。再应用一份新配置，观察第二次计时有没有读旧值。","缓存只在本轮有效。若下一轮仍沿用旧成本，效率变高也不能通过验收。","两种方法的结果必须相等。解释为什么减少了解析次数却未必每次都更快。","方法、查询次数、解析次数、校验和、耗时","单轮复用、100、1、待测、待测"],["在空目录里重跑交付包","","把材料复制到新目录，先只打开先读我.html，断网试修一次。","列出运行必需项、可编辑源件、测试数据和外部手册。用原稿和故障各走一遍，记录准备步骤。","试修页已内嵌规则。单独修改规则.js 不会改变页面。交付修改版时要同步更新并重跑。","不依赖作者电脑路径。能指出运行的是哪份规则，哪些证据仅属于浏览器。","文件、用途、依赖、验证、限制","规则.js、读源码、本地文本工具、对照页面、另存不自动生效"],["用一页说明教别人修坏表","","把故障样表交给下一位操作者。第一段写打开哪个文件，第二段写应该看到怎样的报错。","补上正确值、应用按钮和回退办法。遮住口头提示重新做一遍，检查读者是否需要猜你说的“这个版本”指哪个。","写出“把第一行成本改成 5，第二行门号改成 gate_b”，比“按规则修复后重新导入”更容易复现。","读者按说明能得到同一有效报价和一次成功回执。区分自测与外部复核。","步骤、输入、预期、出错处理、验证者","校验、故障表、两项错误、按行修复、自测"],["把一次改价录成能核对的短片","","先录五件开工成功，镜头同时保留台号、有效版本与余额。","第二段只改草稿，展示运行仍读旧值。第三段应用后重开，再用五件点击。最后演示回退。","只展示最后的缺料提示，观众无法分辨是成本提高了还是开局库存少了。","用时间码把三个画面对到日志行。静音时也能看出唯一变化。","片段、时间码、有效版本、库存、结果","应用后、待录、2、5、缺料"],["用两份记录回答为什么要锁价","","打开一次中途改价的日志和一次坏表拒绝报告，从中选一条最能解释取舍的证据。","写出需求、选择、代价、反例和未测范围。再到《回声工坊》写一个技能引用检查和两块板同时触发时的处理顺序。","锁价让已开工的玩家按原价完成，但要额外保留订单版本。若所有变更都必须立刻执行，就得另写取消和告知策略。","同伴能从记录还原旧价与新价。求职题换成自己的工程和素材，别把课堂样例当个人项目。","决策、收益、代价、证据、待查","锁价、兑现报价、保留快照、日志序号、跨版本存档"]];
const names=['把需求说清楚','从第一行脚本到日志','对象与事件','配置导入和改价','触发与重入','给同事做工具','复用与维护','版本和交接','测试与性能','独立试用与答辩'];
const jd='https://www.riotgames.com/en/work-with-us/job/8302215/senior-technical-game-designer-unpublished-r-d-product-shanghai-china',other='https://jobs.smartrecruiters.com/Ubisoft2/744000151858160-event-scripter';
const refs=[["Epic · 蓝图实践","https://dev.epicgames.com/documentation/en-us/unreal-engine/blueprint-best-practices-in-unreal-engine","阅读事件驱动与每帧更新的差别。维修按键为什么只在收到请求时结算？"],["Godot · JSON","https://docs.godotengine.org/en/stable/classes/class_json.html","比较语法错误和合法 JSON 中的错误类型。给两者写不同的提示。"],["Godot · 信号","https://docs.godotengine.org/en/stable/getting_started/step_by_step/signals.html","试连一次按钮回调，找到绑定对象和回调函数。再想想何时要解除。"],["Epic · 数据驱动玩法","https://dev.epicgames.com/documentation/en-us/unreal-engine/data-driven-gameplay-elements-in-unreal-engine","对照结构体与表头。看看行名怎样将 A 台和价格连在一起。"],["Godot · Area2D","https://docs.godotengine.org/en/stable/classes/class_area2d.html","用进入和离开信号记录谁还在区域里。别把进入直接接到扣料上。"],["Unity · Undo.RecordObject","https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Undo.RecordObject.html","读懂记录修改前状态的时机，再比较工程里的撤销和本课的配置回退。"],["Godot · 资源","https://docs.godotengine.org/en/stable/tutorials/scripting/resources.html","找出资源可复用的部分。两台能共享配置，施工进度应放在哪？"],["Godot · 版本管理","https://docs.godotengine.org/en/stable/tutorials/best_practices/version_control_systems.html","分辨应提交的源文件与可以重建的缓存。"],["Godot · 性能分析器","https://docs.godotengine.org/en/stable/tutorials/scripting/debug/the_profiler.html","将脚本执行时间和整帧时间分开，标注每组数据在哪个环境采集。"],["Godot · 导出项目","https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html","对照导出预设、目标平台和依赖。列出交付浏览器样例与引擎项目的区别。"]];
const pad=n=>String(n).padStart(2,'0'),csv=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let x=String(v);if(/^[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"'}).join(',')).join('\r\n');

const brief='雾港有两台维修机。A 台用五件零件，B 台用三件，两台共用一个仓库。开工时记下报价，完工时才核对并扣料。谁先交工，谁先领走零件。';
const how=['先用四件试 A。换成五件开新局，开始后按两次完工。','先运行自测，再对照规则.js 里的 quote 和 act。','在 A 开工，到 B 再回来。离开和取消有什么区别？','开工后把 A 的报价改成 6。先读旧订单，再用五件开新局。','带两件开局。三只机器人撤离后，试修 A 台。','先批查三张样表。给第一处错误写一个容易照做的修改步骤。','带四件开局，比较两台的返回码。','保存有效表，再改报价。写下下一次该如何恢复。','先跑自测，再在同一台设备上比较两种读法。','让下一位操作者只读说明，试改一次报价。'];
function engine(){
 const base={version:1,rows:[{id:'A',cost:5,gate:'gate_a'},{id:'B',cost:3,gate:'gate_b'}]};
 const candidate={...base,version:2},bad={version:2,rows:[{id:'A',cost:-1,gate:'gate_a'},{id:'B',cost:3,gate:'gate_c'}]},repeat={version:2,rows:[base.rows[0],base.rows[0]]};
 const copy=x=>JSON.parse(JSON.stringify(x)),format=x=>JSON.stringify(x,null,2);
 function validate(c){
  const out=[],ids=new Set(),doors=new Set();
  if(!Number.isSafeInteger(c?.version)||c.version<1)out.push('version 应为正整数');
  if(!Array.isArray(c?.rows)||c.rows.length!==2)return out.concat('rows 必须有两行');
  c.rows.forEach((r,i)=>{
   let add=t=>out.push('第 '+(i+1)+' 行 '+t);
   if(!['A','B'].includes(r?.id))add('id 仅可填 A 或 B');else if(ids.has(r.id))add('id 重复　'+r.id);
   if(!Number.isInteger(r?.cost)||r.cost<1||r.cost>99)add('cost 应为 1 到 99 的整数');
   if(!['gate_a','gate_b'].includes(r?.gate))add('gate 未找到对应的门');else if(doors.has(r.gate))add('gate 已被另一台占用');
   ids.add(r?.id);doors.add(r?.gate)
  });return out
 }
 function quote(part_count,cost){
  if(!Number.isSafeInteger(part_count)||part_count<0||!Number.isInteger(cost)||cost<1||cost>99)return 'invalid';
  return part_count>=cost?'ready':'short'
 }
 const fresh=n=>({part_count:n,position:'A',A:{state:'idle'},B:{state:'idle'},wave:[]});
 function act(s,c,k,fail=false){
  let id=s.position,job=s[id];
  if(['A','B','out'].includes(k)){s.position=k;return 'move'}
  if(['bot1','bot2','bot3'].includes(k)){
   if(s.wave.includes(k))return 'duplicate';
   s.wave.push(k);if(s.wave.length===3){s.part_count+=3;return 'reward'}return 'seen'
  }
  if(id==='out')return 'outside';
  if(job.state==='done')return 'already';
  if(k==='start'){
   if(job.state==='working')return 'busy';
   const row=c.rows.find(r=>r.id===id),result=quote(s.part_count,row?.cost);
   if(result!=='ready')return result;
   Object.assign(job,{state:'working',price:row.cost,version:c.version,gate:row.gate});return 'started'
  }
  if(job.state!=='working')return 'idle';
  if(k==='cancel'){s[id]={state:'idle'};return 'cancelled'}
  if(k!=='finish')return 'invalid';
  let result=quote(s.part_count,job.price);
  if(result!=='ready')return result;
  if(fail)return 'write_failed';
  s.part_count-=job.price;job.state='done';return 'done'
 }
 function tests(){
  let out=[],check=(k,a,b)=>out.push([k,String(a),String(b),a===b?'通过':'失败']);
  for(let n of [4,5,6,4.5])check('报价判断 '+n,quote(n,5),n===4.5?'invalid':n<5?'short':'ready');
  let s=fresh(5),doIt=(k,fail)=>act(s,base,k,fail);
  doIt('start');check('重复开始',doIt('start'),'busy');check('写入故障',doIt('finish',true),'write_failed');check('失败后余额',s.part_count,5);
  doIt('finish');check('重复完工',doIt('finish'),'already');check('余额',s.part_count,0);
  s=fresh(5);doIt('start');doIt('B');doIt('start');doIt('finish');doIt('A');check('并行结算',doIt('finish'),'short');check('取消',doIt('cancel'),'cancelled');check('余额',s.part_count,2);
  s=fresh(2);for(let k of ['bot1','bot2','bot2','bot3','bot3'])doIt(k);check('去重奖励',s.part_count,5);
  check('坏门号',validate(bad).some(x=>x.includes('gate')),true);check('重复编号',validate(repeat).some(x=>x.includes('id')),true);
  let next=copy(candidate);next.rows[0].cost=6;doIt('start');check('旧单锁价',act(s,next,'finish'),'done');check('新单涨价',act(fresh(5),next,'start'),'short');
  return out
 }
 return {base,candidate,bad,repeat,copy,format,validate,quote,fresh,act,tests}
}
function workshop(engine,csv){
 const {base,candidate,bad,repeat,copy,format,validate,quote,fresh,act,tests}=engine(),$=k=>document.getElementById(k),put=(k,t)=>$(k).textContent=t;
 const labels={idle:'尚未开工',started:'已按当前价开工',already:'已完工，不重复结算',busy:'正在施工，保留原报价',short:'零件不足',outside:'请先进入一座维修台',done:'已扣料，门开了',cancelled:'取消施工，库存未变',write_failed:'写入失败，可重试完工',move:'已切换位置',duplicate:'编号已记录',seen:'记下一只机器人',reward:'全部撤离，领到三件零件',invalid:'输入无效',reset:'库存和工单已重建',restore:'已恢复快照',apply:'新报价生效，施工订单保留原价',back:'已回退报价，库存未改'};
 let c=copy(base),last=null,save=null,s=fresh(5),logs=[],batch=[],round=1,report=[],perf=[];
 const read=()=>JSON.parse($('draft').value),summary=v=>v.rows.map(r=>r.id+' 需 '+r.cost+' 件').join('，');
 function draft(v){$('draft').value=format(v);preview()}
 function log(k,result,was=s.part_count){
  let job=s[s.position]||{},notice=result==='done'?job.gate+' + 界面':'—';
  logs.push([logs.length+1,round,c.version,s.position,k,was,s.part_count,result,job.state||'',job.price??'',job.version??'',notice]);
  put('result',labels[result]+'　·　'+result+'　通知　'+notice);put('version','有效 v'+c.version+'　'+summary(c));put('count','第 '+round+' 局　库存 '+s.part_count+' 件　'+(s.position==='out'?'区域外':'当前 '+s.position+' 台'));
  for(let id of ['A','B']){let j=s[id],price=c.rows.find(r=>r.id===id).cost;
   put(id+'status',id+' 台 · 报价 '+price+' 件');put(id+'job',j.state==='idle'?'空闲 · 门关 · '+(quote(s.part_count,price)==='ready'?'可以开工':'差 '+(price-s.part_count)+' 件'):(j.state==='working'?'施工中 · 门关':'已完成 · 门开')+' · v'+j.version+' 锁价 '+j.price+' 件');
   $(id+'box').className=(id===s.position?'here ':'')+j.state}
  put('wave','已撤离 '+s.wave.length+' / 3');put('state',format(s));put('logs',logs.slice(-15).reverse().map(r=>'#'+r[0]+' 第'+r[1]+'局 v'+r[2]+' '+r[3]+' '+r[4]+' → '+r[7]+'　库存 '+r[5]+' → '+r[6]+'　通知 '+r[11]).join('\n'))
 }
 for(let k of ['A','B','out','start','cancel','finish','bot1','bot2','bot3'])$(k).onclick=()=>{let prev=s.part_count;log(k,act(s,c,k,$('fault').checked),prev)};
 $('new').onclick=()=>{let n=$('n').valueAsNumber;if(!Number.isInteger(n)||n<0||n>999)return put('result','请输入 0 到 999 的整数');round++;s=fresh(n);$('fault').checked=false;log('新局','reset')};
 $('save').onclick=()=>{save=copy({s,c});put('result','已存到页内。刷新后消失。')};
 $('restore').onclick=()=>{if(!save||format(c)!==format(save.c))return put('result','无快照或配置不一致，未恢复');s=copy(save.s);round++;log('恢复','restore')};
 function preview(){
  let v,errors=[];try{v=read();errors=validate(v);
   if(v?.version<=c.version)errors.push('version 要高于 '+c.version);
   if(!errors.length&&v.rows.some(r=>r.gate!==c.rows.find(a=>a.id===r.id).gate))errors.push('本原型不支持直接换门，请保留原绑定')
  }catch{errors=['JSON 语法有误，检查引号、逗号和括号']}
  put('valid',errors.length?errors.join('\n')+'\n有效表未改。':'校验通过　候选 v'+v.version+'　'+summary(v)+'。点应用才会生效。');
  $('valid').className=errors.length?'error':'';return errors.length?null:v
 }
 const next=()=>({...copy(c),version:c.version+1});
 $('draft').oninput=preview;$('validate').onclick=preview;$('clear').onclick=()=>draft(next());
 $('bad').onclick=()=>draft({...copy(bad),version:c.version+1});
 $('raise').onclick=()=>{let n=next();n.rows.find(r=>r.id==='A').cost=6;draft(n)};
 $('apply').onclick=()=>{let v=preview();if(!v)return;last=c;c=v;log('应用','apply');draft(next());put('valid','已应用 v'+c.version+'。编辑区已备好下一版。')};
 $('back').onclick=()=>{if(!last)return put('valid','没有更早的备份');c=last;last=null;log('回退','back');draft(next());put('valid','已回到 v'+c.version+'。编辑区同步重建。')};
 $('file').onchange=async e=>{let f=e.target.files[0];e.target.value='';if(!f)return;
  try{if(f.size>200000)throw Error();let a=(await f.text()).trim(),v;
  if(/\.csv$/i.test(f.name)){let [head,...lines]=a.split(/\r?\n/);if(head!=='Name,cost,gate')throw Error();
    v={version:c.version+1,rows:lines.map(line=>{let cells=line.split(',');if(cells.length!==3)throw Error();let [id,t,gate]=cells;return {id,cost:/^\d+$/.test(t)?Number(t):null,gate}})}
  }else v=JSON.parse(a);draft(v)}catch{put('valid','读取失败。检查文件大小、CSV 表头或 JSON 语法。未写入有效版本。')}};
 function checkAll(arr){batch=[['文件','行数','结果','原因']];for(let [name,v] of arr){let errors=validate(v);batch.push([name,Array.isArray(v?.rows)?v.rows.length:0,errors.length?'未通过':'通过',errors.join(' / ')||'字段正常'])}put('batch',batch.map(r=>r.join('　')).join('\n'))}
 $('scan').onclick=()=>checkAll([['工单.json',candidate],['故障.json',bad],['重复.json',repeat]]);
 $('files').onchange=async e=>{let arr=[];let chosen=Array.from(e.target.files);e.target.value='';if(chosen.length>50)return put('batch','每次最多 50 份');
  for(let f of chosen){let v;try{if(f.size<=200000)v=JSON.parse(await f.text())}catch{}arr.push([f.name,v])}checkAll(arr)};
 $('test').onclick=()=>{report=[['项目','实际','预期','判断'],...tests()];put('tests',report.map(r=>r.join('　')).join('\n'))};
 $('bench').onclick=()=>{
  let input=JSON.stringify(c),rows=[];for(let i=-1;i<5;i++){
   let clock=performance.now(),parse=()=>JSON.parse(input),list=Array.from({length:50},parse),one=performance.now(),checks=list.map(validate),two=performance.now(),str=csv(checks.map((e,i)=>[i,e.length,e.join('/')])),three=performance.now();
   let a=0,b=0;for(let k=0;k<100;k++)a+=parse().rows[k%2].cost;
   let four=performance.now(),data=parse();for(let k=0;k<100;k++)b+=data.rows[k%2].cost;
   let five=performance.now();if(i>=0)rows.push([i+1,one-clock,two-one,three-two,four-three,five-four,a,b,str.length])
  }
  let med=rows[0].map((x,i)=>rows.map(r=>r[i]).sort((a,b)=>a-b)[2]);med[0]='中位';
  perf=[['轮','解析','校验','报告','百次解析','解析一次','总和A','总和B','报告字符'],...rows.concat([med]).map(r=>r.map((x,i)=>i>0&&i<6?x.toFixed(3):x))];put('perf',perf.map(r=>r.join('　')).join('\n'))
 };
 function download(name,v,json=false){let a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([json?format(v):csv(v)],{type:json?'application/json':'text/csv;charset=utf-8'}));document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1200)}
 $('export').onclick=()=>download('维修走查.csv',[['序号','局','有效版本','位置','输入','原库存','余额','返回码','工单','锁价','订单版本','通知'],...logs]);
 $('config').onclick=()=>download('有效表-v'+c.version+'.json',c,true);
 $('source').onclick=()=>{try{download('候选表.json',read(),true)}catch{put('valid','先修复 JSON 语法')}};
 for(let [k,n,get] of [['batch','批查',()=>batch],['tests','自测',()=>report],['perf','计时',()=>perf]])$(k+'csv').onclick=()=>get().length?download(n+'.csv',get()):put(k,'请先运行一次');
 draft(next());log('新局','reset')
}
function sheet(n){let d=data[n-1],r=d[6].split('、');return csv([r,d[7].split('、'),...Array.from({length:6},()=>r.map(()=>''))])}
function diagram(flow){
 let nodes=flow?['交互按钮','工单核验','共享仓库','门','界面']:['空闲','施工中','已完成','写入失败','缺料'];
 let edges=flow?[[0,1,'请求'],[1,2,'复核并扣料'],[1,3,'成功通知'],[1,4,'结果和余额']]:[[0,1,'报价通过'],[1,0,'取消'],[1,2,'扣料成功'],[1,3,'故障'],[3,1,'保留原单'],[0,4,'不足'],[4,0,'拒绝开工'],[1,1,'余额不足，保留工单']];
 let pos=[[50,150],[345,150],[645,150],[345,365],[50,365]];
 return '<mxfile><diagram name="工单"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/>'+nodes.map((t,i)=>'<mxCell id="n'+i+'" value="'+t+'" style="rounded=1;fillColor=#fff2cc;strokeColor=#cc8c36;" parent="1" vertex="1"><mxGeometry x="'+pos[i][0]+'" y="'+pos[i][1]+'" width="138" height="62" as="geometry"/></mxCell>').join('')+edges.map(([a,b,t],i)=>'<mxCell id="e'+i+'" value="'+t+'" source="n'+a+'" target="n'+b+'" edge="1" parent="1"><mxGeometry relative="1" as="geometry">'+(!flow&&[1,4,6].includes(i)?'<Array as="points"><mxPoint x="'+[0,260,0,0,550,0,260][i]+'" y="'+(i===1?78:300)+'"/></Array>':'')+'</mxGeometry></mxCell>').join('')+'</root></mxGraphModel></diagram></mxfile>'
}
function html(g){
 let page=`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>雾港维修站 · ${names[g]}</title>
<style>
*{box-sizing:border-box}body{max-width:900px;background:#10161e;color:#f4f3ed;line-height:1.7;margin:auto;padding:16px;font:17px/1.7 system-ui,sans-serif;overflow-wrap:anywhere}h1,h2,p{margin:.55em 0}h2{font-size:1.2em}h1{font-size:1.7em}section,article{padding:clamp(12px,3vw,24px);margin:16px 0;border:1px solid #384656;background:#192331;border-radius:16px}
a,summary,b,small{color:#ffbf7d}a{margin-right:16px}button,select,textarea,input{font:inherit;max-width:100%;margin:4px 0;padding:7px 11px;color:inherit;background:#29425c;border:1px solid #6186a9;border-radius:7px;min-height:42px}button,summary{cursor:pointer}button:disabled{opacity:.5}input[type=checkbox]{min-height:0;accent-color:#ffb375;width:20px;height:20px;vertical-align:middle}label{display:inline-block;margin-right:14px}textarea{display:block;width:100%;background:#101a25}

#start,#finish,#apply{color:#14191d;background:#ffb374;font-weight:700}.panels{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:12px}.panels div,pre{background:#101821;border:1px solid #344352;padding:12px;border-radius:10px}pre{font:15px/1.65 monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.panels .here{border-color:#ffad6c}.panels .working{background:#2a3457}.panels .done{background:#14483e}#result{padding:10px;border-left:3px solid #ffad70;background:#101b27}#draft{font:15px/1.45 monospace;tab-size:2}summary{padding:8px 0}#valid{color:#b3efd8}.error#valid{color:#ffc190}nav{display:flex;gap:6px;flex-wrap:wrap}label{display:block;margin:6px 0}ol{padding-left:22px}
</style><body><small>技术策划　／　${names[g]}</small><h1>雾港维修站</h1><p>${brief}</p>
<nav><a href="#tasks">本组四课</a><a href="#play">试修</a><a href="#editor">改报价</a><a href="#import">查表</a><a href="#qa">自测与计时</a></nav>
<section id="play"><b id="version"></b><h2>哪一扇门能打开？</h2><p>${how[g]}</p>
<label>开局零件 <input id="n" type="number" step="1" min="0" max="999" value="5"> <button id="new">开新局</button></label>
<p>改完数量请点开新局。新局回到 A 台，清空施工与奖励，保留有效表和历史。</p>
<h2 id="count"></h2><div class="panels"><div id="Abox"><b id="Astatus"></b><p id="Ajob"></p><button id="A">进入 A</button></div><div id="Bbox"><b id="Bstatus"></b><p id="Bjob"></p><button id="B">进入 B</button></div></div>
<p>橙框是当前位置。离开不会取消订单。施工中若零件被另一台领走，完工时会被拒绝。</p>
<button id="start">开始维修</button> <button id="finish">完工</button> <button id="cancel">取消</button> <button id="out">离开区域</button>
<p id="result" role="status"></p>
<label><input type="checkbox" id="fault"> 模拟写入失败（仅影响完工）</label>
<button id="save">存局内快照</button> <button id="restore">恢复快照</button>
<details><summary>机器人撤离 · 一次性奖励</summary><p>依次送入三只机器人的撤离事件，全部到齐送三件。可以重复点击，观察计数。</p><button id="bot1">1 号</button> <button id="bot2">2 号</button> <button id="bot3">3 号</button><p id="wave"></p></details>
<details><summary>当前状态</summary><pre id="state"></pre></details><details open><summary>最近十五步</summary><pre id="logs"></pre></details><button id="export">下载完整走查 CSV</button></section>
<section id="editor"><h2>配置草稿</h2><p>新草稿复制当前价格，版本加一。试着把 A 改成 6。校验只读，应用才改有效表。回退只保留一版，不能退还已花的零件。应用与回退都会重建草稿，请先保存修改。</p>
<button id="raise">预填 A 需六件</button> <button id="bad">载入错表</button> <button id="clear">从有效表重建草稿</button>
<textarea id="draft" rows="16" spellcheck="false" aria-label="配置 JSON"></textarea>
<pre id="valid" role="status"></pre><button id="validate">校验</button> <button id="apply">应用</button> <button id="back">回退一版</button>
<p><button id="config">下载有效表</button> <button id="source">下载草稿</button>　<a href="#play">回去试修</a></p>
<label>载入单份 JSON 或 CSV 到草稿<input id="file" type="file" accept=".json,.csv"></label><small>每份最多 200 KB。CSV 使用 Name,cost,gate 三列简单值，不含引号和嵌套逗号。导入时自动生成下一版本。单份载入会覆盖编辑区。</small></section>
<section id="import"><h2>只读批查</h2><p>只检查表内字段与引用。应用还需核对递增版本和原绑定。批查不会修改草稿。</p><button id="scan">批查三份样表</button><label>或选择多份 JSON<input id="files" type="file" accept=".json" multiple></label><pre id="batch"></pre><button id="batchcsv">下载批查 CSV</button></section>
<section id="qa"><h2>先验结果，再比耗时</h2><p>自测使用内置固定样例。当前订单请在试修区另行验证。</p><button id="test">运行自测</button> <button id="testscsv">下载自测 CSV</button><pre id="tests"></pre>
<p>计时使用当前有效表，一轮预热后连做五轮。每轮解析、校验、生成报告各处理 50 份两行表。另做两组各 100 次查询，比较每次重读与单轮复用。总和相等才比较耗时。单位是毫秒，浏览器计时精度可能显示为零。</p><button id="bench">开始计时</button> <button id="perfcsv">下载计时 CSV</button><pre id="perf"></pre></section><div id="tasks">`+data.slice(g*4,g*4+4).map(([t,,start,op,model,check],i)=>'<article><small>专项 '+pad(g*4+i+1)+'</small><h2>'+t+'</h2><p>'+start+'</p><p>'+op+'</p><a href="'+pad(g*4+i+1)+'-练习.csv">打开练习表</a><a href="#play">试修</a><details><summary>看一例</summary><p>'+model+'</p><b>自查</b><p>'+check+'</p></details></article>').join('')+'</div><section><h2>交付前</h2><p>关闭页面前导出记录。工程接入、实际性能和同伴反馈需另做，课堂模拟数据请注明出处。</p><a href="'+refs[g][1]+'">'+refs[g][0]+' ↗</a><p>'+refs[g][2]+'</p></section>';
 return page+'<script>('+workshop.toString()+')('+engine+','+csv+')<\/script></body></html>'
}
async function book(){
 const rows=[['字段','类型','默认','写入时机','约束','来源'],['part_count','整数','5','开局、完工或波次奖励','不能为负','仓库'],['cost','整数','A为5、B为3','应用新表','1至99','工单配置'],['state','枚举','idle','开始、取消、完工','idle / working / done','独立工单'],['price','整数','空','开工时锁价','完工按此价格','工单'],['gate','字符串','按台绑定','创建配置','门清单内且唯一','场景'],['version','整数','1','配置切换','候选高于当前','配置'],['我的补充','','','','','']];
 const ns='http://schemas.openxmlformats.org/',main=ns+'spreadsheetml/2006/main',rel=ns+'officeDocument/2006/relationships',pack=ns+'package/2006/relationships';
 const relation=(type,to)=>'<Relationships xmlns="'+pack+'"><Relationship Id="rId1" Type="'+rel+'/'+type+'" Target="'+to+'"/></Relationships>';
 return new Uint8Array(await path224.zip({'[Content_Types].xml':'<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>','_rels/.rels':relation('officeDocument','xl/workbook.xml'),'xl/workbook.xml':'<workbook xmlns="'+main+'" xmlns:r="'+rel+'"><sheets><sheet name="工单字段" sheetId="1" r:id="rId1"/></sheets></workbook>','xl/_rels/workbook.xml.rels':relation('worksheet','worksheets/sheet1.xml'),'xl/worksheets/sheet1.xml':'<worksheet xmlns="'+main+'"><cols><col min="1" max="6" width="26" customWidth="1"/></cols><sheetData>'+rows.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(i+1)+'" t="inlineStr"><is><t>'+v+'</t></is></c>').join('')+'</row>').join('')+'</sheetData></worksheet>'}).arrayBuffer())
}
async function pack(g){
 const {base,candidate,bad,repeat,format}=engine();
 let o={'先读我.html':html(g),'字段表.xlsx':await book(),'状态.drawio':diagram(false),'分工.drawio':diagram(true),
 '规则.js':engine.toString()+'\n// 在本机 Node 环境中执行 node 规则.js，或在网页自测区直接运行。\nif(typeof module!=="undefined"){module.exports=engine;if(require.main===module){let results=engine().tests();console.table(results);if(results.some(r=>r[3]!=="通过"))process.exitCode=1}}',
 '硬编码对照.js':'// 旧写法。把判断改成 4，但不改扣料，试算 4 件时的余额。\nfunction oldRepair(n){ if(n>=5) return n-5; return n; }',
 '工单.json':format(candidate),'故障.json':format(bad),'重复.json':format(repeat),
 '工单.csv':'Name,cost,gate\r\nA,5,gate_a\r\nB,3,gate_b',
 '波次.csv':csv([['顺序','消息','预期奖励'],[1,'bot1',0],[2,'bot2',0],[3,'bot2',0],[4,'bot3',3],[5,'bot3',0]]),
 '门清单.csv':csv([['ID','台号','显示规则'],['gate_a','A','A 完成后打开'],['gate_b','B','B 完成后打开']]),
 '走查.csv':csv([['用例','初始','操作','预期','实测','日志序号'],['缺料',4,'A开始','short','',''],['足量',5,'A开始再完工','done','',''],['并发',5,'A和B都开工后先完成B再完成A','第二次缺料','',''],['失败',6,'A开工后模拟失败再完工','不扣料','','']]),
 '接入说明.md':'# 雾港维修站\n\n解压后打开先读我.html。位置在 A，点开始维修，再点完工。门开、余零。导出记录，重复完工只出现 already。\n\n## 场景草图\n\n入口 → A 感应区 → gate_a\n\n　└→ B 感应区 → gate_b\n\n## 将文字演示迁到引擎\n\n1. 新场景放两块感应区、两扇门和一个界面。用零件整数和两个独立状态建数据对象。按门清单绑定门号。\n2. 用进入与离开信号设置当前对象。仅让按钮发送 start、cancel 或 finish。对照规则.js 的 act，开工时拷贝价格和版本。\n3. 完工先检查状态和库存。写入成功才发一次完成事件。门检查台号，界面刷新余额。关闭界面时解除回调。\n4. 打印请求号、版本、台号、余额和回执。按走查.csv 对比。真正的多人项目还需服务端校验与事务处理。\n\n## 交接\n\n页面内嵌相同规则，修改源码副本不会自动改变页面。状态图的错误节点是瞬时返回。用 diagrams.net 从设备打开图稿。工单.json 是第二版候选，字段值与第一版相同。\n\n原配置 ______ 需要改的字段 ______ 恢复办法 ______ 实测环境 ______ 未验范围 ______\n\n[本阶段手册]('+refs[g][1]+')'};
 for(let i=g*4+1;i<=g*4+4;i++)o[pad(i)+'-练习.csv']=sheet(i);
 return o
}
const q=(s,p=document)=>p?.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s)),addr=n=>v38CourseHref(role,2,(n-1)>>2,(n-1)%4),link=(n,t)=>'<a href="'+addr(n)+'">'+t+'</a>';
function make(h,c='study225 t231'){let e=document.createElement('div');e.className=c;e.innerHTML=h;return e}
let style=document.createElement('style');style.textContent=`
.t231-kit,.t231-steps,.t231{scroll-margin-top:160px;overflow-wrap:anywhere}
.t231-kit summary,.t231-steps summary{cursor:pointer;padding:5px 0;color:#ffbf80}
.t231-kit summary:after,.t231-steps summary:after{content:' ＋'}
.t231-kit details[open]>summary:after,.t231-steps details[open]>summary:after{content:' －'}
.t231 a,.t231-kit a,.t231-steps a{color:#ffbf80;text-decoration:underline;text-underline-offset:4px}
.t231-steps div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(216px,100%),1fr));gap:8px;margin:12px 0}
.t231-steps div a{background:#29221e;border:1px solid #795032;padding:9px;border-radius:8px;text-decoration:none}
.t231-kit details{margin:7px 0}.t231-kit p{margin:6px 0}.t231-kit button{white-space:normal}
.t231-rolecard{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.t231-rolecard span{background:#13222e;border:1px solid #426483;color:#cfebff;border-radius:9px;padding:7px 11px}
#t231-near,#t231-carry,#t155-compare p,#t231-proof{background:#142635;border-left:3px solid #ffae6c;color:#e2f1ff;padding:10px 13px;line-height:1.65;overflow-wrap:anywhere;margin:10px 0}
#t231-carry.blocked{background:#392222;border-color:#ff8673}
#t155-compare table{width:100%;table-layout:fixed}#t155-compare td{overflow-wrap:anywhere;white-space:normal}
#t155-log .t231-skip{color:#ffc788}
`;document.head.append(style);
const job='<a href="'+jd+'" target="_blank" rel="noopener">Riot 上海 · 高级技术策划 ↗</a>';
function kit(n){
 const g=(n-1)>>2,d=data[n-1];
 let b=make('<b>雾港维修站 · '+names[g]+'</b><p>'+how[g]+'</p><button type="button" class="s225-download">下载 '+pad(4*g+1)+'–'+pad(4*g+4)+' 课材料包 ↓</button><p>解压打开「先读我.html」，先试修，再填「'+pad(n)+'-练习.csv」。</p><details '+(n===1?'open':'')+'><summary>这一局用什么规则</summary><p>'+brief+'</p><div class="t231-rolecard"><span>A 台 · 5 件</span><span>B 台 · 3 件</span><span>开工锁价，完工扣料</span></div></details><details><summary>练习表样例</summary><p>'+d[6].replaceAll('、',' ｜ ')+'</p><p>'+d[7].replaceAll('、',' ｜ ')+'</p><p>离开练习页前请下载走查记录和有效表。快照只保存在当前页内。引擎工程、实机录像和真人观察要另行完成。</p></details>','study225 material225 t231-kit');
 q('button',b).onclick=async()=>v40Download(path224.zip(await pack(g)),pad(g+1)+'-雾港维修站-'+names[g]+'.zip');return b
}
function intro(el,n){
 let e=make('<details><summary>'+(n===1?'第一周 · 用五件零件修门':'专项路线 · '+names[(n-1)>>2])+'</summary>'+(n===1?'<p>先花半小时了解'+job+'怎样把原型交给团队，先看职责。用半小时试一次缺料、一次够料。一小时填字段表，一小时画开工与完工，最后一小时查重复请求和写入失败。</p><a href="'+v38CourseHref(role,0,0,0)+'">先看岗位定位 →</a>':'')+'<div>'+names.map((x,i)=>link(i*4+1,pad(i*4+1)+'–'+pad(i*4+4)+'　'+x)).join('')+'</div></details>','study225 t231-steps');
 q('.v40-lesson-head',el)?.after(e)
}
const main=v40MountLecture,list=v40Catalog;
v40Catalog=function(t,s,...args){
 const html=list(t,s,...args);if(t.name!==role||s!==2)return html;
 let root=make(html);
 for(let a of all('[data-v38-jump]',root)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),row=data[4*m+l];if(row){a.title=row[0];(q('span',a)||a).textContent=a.title}}
 return root.innerHTML
};


const bridges=[[1,"对照技术策划和程序两类职责，谁决定什么时候扣料，谁负责把决定写进项目？"],[23,"招聘页写了工具开发时，找一段能证明你会替别人省步骤的操作记录。"],[8,"分开检查会写条件和会复现异常。选一个自己暂时说不清的返回码。"],[40,"比较技术策划与系统策划。哪一份工作更需要你解释数据是怎样进入运行版本的？"],[1,"如果玩家按完维修仍不知道少了几件，下一步会去哪里找原因？"],[11,"从进入、开工、取消、完工里圈出改变库存的动作。"],[4,"把报价定成五件。先用四件试，再以五件试。判断条件应包含等号吗？"],[20,"库存不足以修两台时，先完工哪一台会改变另一张单的命运？"],[3,"正式接入前，先在纸上确定谁收请求、谁能修改库存。"],[5,"用五张纸条当零件，验证报价是否合理。分别记录开工和完工。"],[9,"先让一台设备从进入到开门走通，再加入第二台。"],[12,"把重复完工不扣料写成一个能亲手重测的交付条件。"],[9,"用不同颜色圈出场景里能碰到的对象和看不见的库存数据。"],[30,"检查配置里引用的门能否在场景清单中找到。改展示名会断开绑定吗？"],[29,"保存改价前后的两份表。只看文件名，你敢判断当前生效的是哪一份吗？"],[32,"把改价需求分别交给负责规则、代码和测试的人，给每人写一句明确的问题。"],[20,"假设两台同时开工不会让库存变成负数。写出一次最容易推翻它的操作。"],[31,"请同伴只看说明改报价。记录他第一次把草稿误认成有效版本的地方。"],[34,"模拟数据中十人开工，六人完工。想区分缺料和主动取消，还缺哪个字段？"],[36,"两次测试用相同工单和查询次数，比较输出后再看速度。"],[39,"准备一段能展示从配置到运行全过程的证据，检查是否能看见生效版本。"],[40,"把一次重复扣料的问题写成原始条件、处理办法和复测记录。"],[16,"给自己限时定位重复编号和坏引用，写出行号后再改值。"],[40,"请同伴追问为什么允许两台同时开工。准备一条反例说明代价。"],[1,"把库存、维修输入和开门结果写进一页说明，暂时不谈引擎节点。"],[11,"只画开工、取消、完工三条边。想想施工中又按一次开工会怎样。"],[22,"画一个策划能自己操作的面板，把“校验”和“应用”放在不同位置。"],[31,"找出同伴在哪一步不敢点击。把按钮会影响的版本写在旁边。"],[9,"用方块摆两座维修台。先检查每台绑定的门号。"],[10,"让一次完工只发送一次消息，门和界面各听一次。"],[12,"比较重开与恢复。两种操作都应再扣一次库存吗？"],[32,"给测试同事写一条能复现旧价订单的步骤，标明配置与运行版本。"]];
function mount(el,n){
 let [title,,begin,op,model,check,fields]=data[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),g=(n-1)>>2;
 let set=(s,t,p=el)=>{let a=q(s,p);if(a)a.textContent=t};
 el.dataset.t231=n;set('.v40-lesson-head h2',title);intro(el,n);
 if(goal){let jump=q('button',goal);goal.replaceChildren(begin+' ');if(jump)goal.append(jump)}
 all('.p224-kit',el).forEach(x=>x.remove());(q('.p224-prepare',el)||goal)?.after(kit(n));
 set('.v202-worked-example p:last-child',model);set('.w222-lead p',model);set('.gcl57-delivery','本课操作　'+op);set('.gcl57-check','做完再看　'+check);
 q('.v202-worked-example',el)?.after(make('<b>带着问题读</b><p>'+refs[g][2]+'</p><a href="'+refs[g][1]+'" target="_blank" rel="noopener">'+refs[g][0]+' ↗</a>'+(n===1||n===32||n===40?'　'+job:'')));
 for(let a of all('a.gcl57-lesson-link',el)){let t=data.findIndex((r,i)=>a.hash===addr(i+1));if(t>=0)a.textContent=data[t][0]}
 if(!guide)return;
 set('h3','动手做 · '+title,guide);q('h3',guide)?.after(kit(n));set('h4','先找对起点',guide);set('h4 + p','在练习表里找到这几列　'+fields+'。先填能直接观察的内容，推测另起一行。',guide);
 let tools=all(':scope>h4',guide)[1]?.nextElementSibling;
 if(tools)tools.textContent=['打开字段表.xlsx。状态.drawio 和分工.drawio 可用 diagrams.net 从设备打开，或在纸上重画。','用文本编辑器对照规则.js 和工单.json。先跑自测，再导出亲自按键的走查记录。','先看接入说明里的场景草图。浏览器可以模拟消息，正式引擎回调次数需要在项目里打印。','在配置草稿区选择预设或载入工单.csv。观察草稿、有效报价和施工快照三个位置。','在 A、B 和区域外切换。展开机器人撤离区可手动发送三次撤离和重复事件。','用批查区读取三份样表。导入编辑区会替换草稿，先下载自己的版本。','打开规则.js 与硬编码对照.js。检查同一判断用于 A、B 两台时，写入的是哪张单。','保存有效表和候选表。门清单列出引用关系，交接问题记在接入说明末尾。','在自测与计时区运行对照。脚本耗时与实际引擎性能分开记录，内存需另行采样。','把先读我.html、脚本和记录放在干净目录。录屏或外部试用请自行完成并标注环境。'][g];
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
 else if(s===0||s===1){let [a,tip]=bridges[(s===0?0:24)+n-1];q('.gcl51-knowledge-note',el)?.after(make('<b>把这一步带到《雾港维修站》</b>　'+tip+' '+link(a,'专项 '+pad(a)+' · '+data[a-1][0]+' →')))}
 return el
};
const cra=v209CraDraw;
v209CraDraw=function(...args){
 let r=cra(...args),target=q('#v209-cra-now');if(!target||q('#cra-role')?.selectedOptions[0]?.text!==role)return r;
 let plan=all('.v209-cra-grid li a',target).find(a=>[addr(1)].includes(a.hash));if(plan){plan.href=addr(1);plan.textContent=data[0][0];let task=q('small',plan.closest('li'));if(task)task.textContent='字段表与状态图';
 if(q('#cra31-weekly')?.value==='4'){let p=q('p',plan.closest('article'));if(p)p.textContent='半小时读岗位职责，半小时试修。一小时填字段表，一小时画状态图，留一小时复查重复点击和写入失败。'}}
 if(plan||!q('.v209-cra-grid',target))target.prepend(make('<b>第一张维修工单</b><p>报价五件，带四件去会怎样？'+link(1,'开始第一周 →')+'</p>'));
 return r
};
function entry(){
 let sel=q('#v203-home-role'),btn=q('#v203-home-course');if(!sel||!btn)return;
 const apply=()=>{if(sel.value!==role)return;btn.href=addr(1);btn.textContent='打开第一周 · 雾港维修站 →';let p=q('p',sel.parentElement);if(p)p.textContent='维修台要五件零件。带四件和五件分别试一次，再按一次完工，看看库存。';let more=q('.shortcut225');if(more)more.innerHTML='<a href="'+v38CourseHref(role,0,0,0)+'">先了解岗位职责 →</a>'};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
function exam(){
 const sel=q('#v31-mock-role,#v31-demo-role');if(!sel)return;
 const apply=()=>{q('#t231-transfer')?.remove();if(sel.value!==role)return;let demo=sel.id==='v31-demo-role',root=demo?sel.closest('.filters')||sel.parentElement:q('#v32-role-plan');if(!root)return;
 let x=make(demo?'<b>如何练习技术策划实作</b><p>公开题目可能缺少可复现素材。需要完整题干时，可到原创模拟题练「可配置房间触发器与校验器」。</p><a href="#interview/mock/'+encodeURIComponent(role)+'">打开《回声工坊》 →</a>':'<b>从《雾港维修站》到《回声工坊》</b><p>把工单的编号、成本和门号换成技能表里的编号、冷却和特效引用。先验单行，再查重号。触发器题另加两块板、五秒计时和离开取消。实战要交给另一人独立改表试跑。</p>'+link(16,'拦住错表')+'　'+link(20,'复现重入')+'　'+link(31,'交给同伴试用'));
 x.id='t231-transfer';root.after(x)};
 apply();sel.addEventListener('change',()=>queueMicrotask(apply))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();let name=q('#app')?.dataset.page;
 if(name==='home')entry();if(name==='interview')exam();
 if(name==='trial'){let root=q('#gcl145-content');if(root){
 const run=()=>{for(let a of all('a[href^="#courses/"]',root)){if(a.dataset.t231||a.hash.split('~')[0]!=='#courses/'+encodeURIComponent(role))continue;a.dataset.t231='1';a.href=addr(1);a.textContent='试修一扇门 →';let p=all('p',a.closest('article')||a.parentElement).find(p=>p.textContent.includes('先试一件事'));if(p)p.textContent='带四件和五件零件各试一次维修。再按一次完工，库存应该剩多少？'}};
 run();new MutationObserver(run).observe(root,{childList:true,subtree:true})}}


 if(name==='reports')q('#app h1')?.after(make('<details><summary>技术策划 · 雾港维修站</summary><p>解压下载的材料，打开先读我.html。A 台开工时锁价，完工才扣料。B 台可同时开工。学习改表时先保存有效配置，校验后应用，再用相同库存试一次。离开前导出走查记录、配置和测试结果。十组均可独立运行。</p><p>事件实验记录两次开门条件，观察日志和状态。热更新实验会检查保留本轮能量后能否到达出口。当前局无法继续时可先重开再部署。</p>'+link(1,'看第一周 →')+'</details>'))
 if(name==='experiments'){
 const id=location.hash.split('/')[1],guide=q('.v203-lab-first');
 if(guide&&id==='event-script')guide.innerHTML='<summary>入门任务 · 信标亮了，门却没开</summary><p>选交互门预设并试玩。用 D 向右到能量板按一次 E，再到门左侧按 E，记录 A。回编辑，在规则表点 r2，把比较值从 1 改成 2，重新试玩，沿原路操作并记录 B。看门的状态和 r2 的实际输入。信标只检查能量。计时门在踏上板时自动触发，和此处按键不同。</p>';
 if(guide&&id==='data-toolchain')guide.innerHTML='<summary>入门任务 · 新局能过，旧局为什么过不了？</summary><p>开始后按 D 向右，拿到第一枚就暂停。把 chip_std 参数值改成 2、exit_std 改成 8。旧芯片只给过 1 点，加上剩余三枚最多 7 点。尝试部署，再把出口改成 7。沿中线取两枚，别忘了下方还有一枚。重开后再收集四枚，比较两局余额。</p>';
 }
};
const db=dbList27;
dbList27=function(selector,...args){
 let r=db(selector,...args);if(selector==='#v4-jd-list'){
 q('#t231-jd')?.remove();let host=q(selector);
 if(host&&q('#v207-jd-role')?.value===role&&['实习','校招'].includes(q('#v4-jd-tier')?.selectedOptions[0]?.text)){
 let box=make('<b>职位标题能告诉你多少？</b><p>先核对下方条目的原始批次。只列标题时，可另读两份职责样例。'+job+' 涉及原型、调试和维护。<a href="'+other+'" target="_blank" rel="noopener">Ubisoft · 事件脚本岗 ↗</a> 侧重关卡事件接入。这两条供读职责，不计入本次校招或实习结果。</p>'+link(1,'练习把需求写成测试 →'));box.id='t231-jd';host.before(box)
 }}return r
};
v204LabManifest.t155Mount=['script-core-v231.js?v=231','script-ui-v231.js?v=231'];
v204LabManifest.t200Mount=['data-core-v231.js?v=231','data-ui-v231.js?v=231'];
return {pack,data,addr,engine}
})();