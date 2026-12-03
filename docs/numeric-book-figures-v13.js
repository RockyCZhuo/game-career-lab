/* Exact selected-page locations in the two supplied books. Public site does not republish scans. */
const numericV13BookFigures=[
['balance-resource-flow','balance','第1章 图1-1 · PDF 14','资源与系统的流向图','从各玩法的资源产出，经中转分配、交易与消耗流向各成长模块；先确认全局方向再拆分配置。',1,3,'在原创案例标出玩法、三资源、兑换、养成、回收及依赖。'],
['balance-excel','balance','第2章 图2-42、2-43 · PDF 43','Excel排名去重与档位划分案例','观察重复排名的处理，以及按升序阈值匹配区间的工作方式。',1,2,'用自己数据验证档位边界和重复ID，不照搬书中的单元格。'],
['balance-xp','balance','第3章 图3-3 · PDF 67','根据击杀数量和时间反推升级经验','表中关联等级、击杀次数、耗时、单怪经验、单级XP、累计XP；时间是体验的控制变量。',2,2,'用12级原创数据计算升级时间和累计经验，手算一个等级。'],
['balance-xp-comparison','balance','第3章 图3-6 · PDF 70','有任务与纯击杀的升级时间曲线对照','观察新增任务经验后两条升级时间曲线之间的差异，注意横轴等级、纵轴时长。',2,2,'在同一基线中比较任务/战斗两种经验获取策略。'],
['balance-allocation','balance','第4章 图4-56与4.4节 · PDF 161','参数改动前的日序列与升级节点','用日序列的等级及一次性任务数观察投放节奏，依据目标修正XP及资源；不是通用行业等级标准。',6,3,'用原创第1、3、7、14日目标作前后复盘。'],
['balance-vba','balance','第5章 图5-21 · PDF 205；图5-22 PDF 206','批量随机模拟前后消耗对照','更改消费参数后保持模拟逻辑，分别记录结果并检查比例差异，防止旧数据覆盖。',7,3,'固定随机种子，用Python或选修VBA比较两次资源消耗。'],
['balance-logs','balance','第6章 图6-14 · PDF 265','服务器级金币存量和分类产耗统计','同一服务器统计库存与多个流入流出渠道；区分设计单人产耗与服务器整体数据。',8,2,'构造虚拟事件表按日期、服务器和资源汇总。'],
['numerical-combat','numerical','第1章 图1-2 · PDF 23','属性、战斗框架、能力量化和AI关系','战斗底层公式把属性与战斗结果连接；能力与敌人强度不断相互校验。',3,1,'梳理两职业和三技能的结算框架，标能力与难度依赖。'],
['numerical-io','numerical','第1章 图1-3 · PDF 25','经济I/O与两类模型','产出模型和消耗模型围绕资源流转体系连接，不能只设计奖励而忽略用途。',5,1,'对同三资源分别建立In和Out表及每日库存公式。'],
['numerical-budget','numerical','第3章 3.3.2 属性切分示例 · PDF 120','多成长模块属性分配表','按属性列、模块行分配预算并统计剩余空间；同类基础属性投入应符合底层平衡目标。',2,4,'按40/35/15/10的原创预算切分，验证总量和剩余。'],
['numerical-model-links','numerical','第8章 图8-1 · PDF 377–379','数值模型之间的依赖图','基础成长、属性、养成、强度、消费、产出及三类复盘构成可迭代的模型体系。',1,3,'按作品范围建立可追踪工作簿依赖，验证一次上游调参。'],
['numerical-growth-review','numerical','第5章 表5-6 · PDF 300','累计资源产出数据与周期成长复盘','以周期索引累计资源，并结合消耗矩阵反推可达到的成长节点。',8,1,'比较两类虚构玩家14日资源与成长，核对累计值。'],
].map(([id,source,locator,title,focus,module,lesson,practice])=>({id:'v13-'+id,book:numericV13Sources.find(x=>x.id===source).title+' · '+numericV13Sources.find(x=>x.id===source).author,locator,title,focus,assign:[['数值策划',module,lesson,practice]],checkedAt:'2026-12-04',rights:'仅公开原创导读及图表位置，不公开原书图片。'}));
