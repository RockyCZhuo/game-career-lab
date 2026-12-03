/* Numeric designer path revamp. Retains shared hours and mappings for every other job. */
const numericV13Track=curriculumV2.tracks.find(t=>t.name==='数值策划');
const numericV13Make=rows=>rows.map(m=>({name:m.name,software:m.software,items:m.items.map(([theme,output])=>({theme,output}))}));
numericV13Track.modules=numericV13Make(numericV13Studio);
numericV13Track.hours=32;numericV13Track.projectHours=16;
numericV13Track.tools='Excel（主工具：结构化表、XLOOKUP/INDEX+MATCH、SUMIFS、SUMPRODUCT、情景与图表） / Python（可复现仿真） / Draw.io / SQL（数据验证） / Word / Git；VBA仅扩展选修';
numericV13Track.deliverable='可复算的数值Excel工作簿：12级成长、属性预算、战斗公式/敌人与平衡矩阵、三资源I/O产耗、掉落概率、14日双策略仿真、经济/成长/战斗三重复盘、CSV配置、监控字典及数值GDD';
numericV13Track.reading='核心：《平衡掌控者：游戏数值经济设计》（似水无痕，Excel、币制、产耗、模拟、统计）；《游戏数值百宝书：成为优秀的数值策划》（袁兆阳，战斗、能力、经济复盘、可视化和模块化）；补充 Sellers 与 Fullerton。真实招聘要求优先。';
numericV13Track.audit='基于校招数理逻辑、模型搭建、配置分析与成熟岗位战斗/经济能力证据重构32h专项：需求定位→成长标杆→属性与战斗底层→能力/敌人→I/O价值→产耗复盘→随机仿真→数据调优和交付。用同一个原创12级RPG贯穿，先建立变量和基本公式再做复杂模拟；公共与方向基础提供数值分支练习，不改变共享课程目标或总课时。';
numericV13Track.project={brief:'原创「星港远征」12级、两职业、三资源的小型数值策划模型',scope:'32h专项积累样例；16h实战指导与评审。12级成长、2职业、3技能、3类敌人、2条养成线、3资源、4种活动、随机配置与14日双参与策略。只需可复算表与脚本；不制作完整游戏，不使用真实付费随机抽取。',acceptance:'公式可复算、配置有ID及单位、三资源逐日收支守恒，≥12对局、概率与随机种子可验证，经济/成长/战斗三类复盘，v1/v2对照、至少6正常与6异常、可复现GDD/CSV/脚本、真实JD作品映射和答辩。'};
const numericV13ProjectModules=numericV13Make(numericV13Project);
const numericV13PreviousProject=v5ProjectModules;
v5ProjectModules=function(t){return t?.name==='数值策划'?numericV13ProjectModules:numericV13PreviousProject(t)};
v8ProjectTest['数值策划']='12级、2职业、3资源、14日双策略；经验/伤害/概率/产耗手算；三重复盘，12对局，6正常+6异常，v1/v2同seed回归。';
// Maintain V10 role/lesson references after the new module order.
const numericV13Remap={
 'gr-873288':[6,2],'gr-898248':[1,1],'sellers-resource':[5,1],'sellers-feedback':[5,4],
 'fullerton-feedback':[4,4],'tabletop-command':[7,1],'tabletop-set':[4,2],'data-pay':[6,4]
};
for(const row of [...v10Articles,...v10BookFigures,...v10Figures])for(const a of row.assign)if(a[0]==='数值策划'&&numericV13Remap[row.id]){[a[1],a[2]]=numericV13Remap[row.id]}
v10BookFigures.push(...numericV13BookFigures);v10RoleMap.clear();v10IndexRows(v10Articles,'article');v10IndexRows(v10BookFigures,'book');v10IndexRows(v10Figures,'figure');
for(const b of numericV13Sources)if(!studyBooks.some(x=>x.title===b.title))studyBooks.push({id:'book-v13-'+b.id,title:b.title,author:b.author,focus:b.use,roles:['数值策划','系统策划','战斗策划'],practice:'依照本书定位完成数值专项的原创Excel、战斗/经济模型与复盘；阅读后与真实JD核对。',url:'',source:'用户提供参考书籍',level:'进阶'});
// Shared course objectives are unchanged; numerical students receive a specific applied example.
const numericV13PublicBridge=[
 ['数值JD岗位定位表：标数学、逻辑、Excel、配置、模型与数据验证。','数值证据卡：三份完整招聘描述分列数学、公式、工具、交付及经验，不混用资深年限。','CRA能力自评：用能复算公式、守恒账、模拟证据评定，不因玩过游戏自动给高分。','确定战斗数值为主、经济数值为备选或反向，列出三项练习成果。'],
 ['观察战斗时长、升级时间与资源选择三种可量化体验。','画「战斗→奖励→养成→解锁→战斗」闭环，标至少两个资源。','把伤害规则写成变量、条件、公式、单位与边界。','比较同奖励不同等待和风险的两种玩法；不要将参与时长等同乐趣。'],
 ['划分数值工作从规划、配表、原型验证到上线监控的交付与责任。','用简化伤害计算表或5级成长表作为可验证原型。','切片验收：仅一个战斗场景、三资源和两条成长线，不做完整游戏。','用3个阶段节点、配置、公式校验和回归证据设完成定义。'],
 ['认识引擎实体的ID、HP、攻击、碰撞与数值配置引用。','检查原创CSV字段、唯一ID、单位及资源合法性；用引擎导入仅作可选演示。','提交一份不同参数版本与变更说明，能恢复基准。','模拟策划向程序交付一张技能表，写字段默认值、异常值和验收。'],
 ['写战斗TTK、升级卡点与库存守恒的三个可检查假设。','记录同伴在两种奖励/成本规则中的行为及选择，不解释为确定因果。','用虚拟事件表计算当日余额、任务完成率及不同参与队列留存。','比较改动前后资源余额和战斗时长，检查匹配条件与护栏。'],
 ['将JD“数学逻辑、配置、数值模型”关联到Excel、概率和三类复盘作品。','为数值作品集准备问题、参数/公式、回归图、可复算源文件的目录。','手算一题虚构掉落期望和一题资源预算；解释取整和模型限制。','90秒介绍为什么调整一个伤害/成本参数、如何复算和测试。'],
];
const numericV13FoundationBridge=[
 ['一页数值GDD：用目标时间与资源目标代替“数值更好”。','为领取资源和升级写状态表，包含失败不扣费、重复不发。','在Excel用可调A、D、HP参数制作一份可交互伤害原型；可用Figma辅助。','以两类玩家行为与极端值测试数值原型，记录v1/v2差异。'],
 ['若使用引擎，创建单个测试Actor并将数值变量暴露为配置；不要求完整游戏。','对比CSV/DataTable或参数变量读取、事件和数值公式，验证单位。','覆盖满级、负数、概率越界、缺失ID、重复领奖及重置。','向系统和程序交接数值配置Schema、公式、枚举说明和测试结果。'],
];
function numericV13LessonInfo(it,m,stage){
 const list=stage==='岗位专项'?numericV13Studio:stage==='就业实战'?numericV13Project:null;
 const module=list?.find(x=>x.name===m.name);let row=module?.items[m.items.findIndex(x=>x===it||x.theme===it.theme)];return row||null;
}
const numericV13PreviousPlan=v8Plan;
v8Plan=function(it,m,t,stage){
 if(t?.name!=='数值策划')return numericV13PreviousPlan(it,m,t,stage);
 const row=numericV13LessonInfo(it,m,stage);
 if(row){let [theme,output,feature,concept,work,check,reading]=row,idx=m.items.findIndex(x=>x===it||x.theme===it.theme),prev=m.items[idx-1]?.output,follow=m.items[idx+1]?.output;
  return {intro:concept+' 本课属于「'+m.name+'」；'+(prev?'以前一课的「'+prev+'」为输入。':'先准备教师提供的小规模原创初始参数及上节工作簿。')+' 围绕「星港远征」完成一项可复算任务：'+work+(follow?'。结果供下一课「'+follow+'」继续引用。':'。本课成果将作为后续模型或实战的可审核输入。'),feature,work,output,evidence:check+" 保留原始参数、计算链、字段单位、版本号和至少一项可复核的失败或边界证据。",format:output.includes('文档')||output.includes('GDD')||output.includes('简报')?'Word/PDF说明＋可编辑源表、配置与测试截图；注明版本及来源。':output.includes('脚本')||output.includes('仿真')?'可运行 .py 或选修 .xlsm、输入CSV/工作簿、输出日志CSV、复算及运行说明。':'可编辑XLSX（含原始输入、公式与校验列）；如含图表，保留源数据及截图；按任务需要附CSV、Draw.io源文件或说明。',criterion:'按具体交付要件逐项验收；正常值、边界值、输入与输出关系必须能独立复算。'+check,bookReading:reading,agenda:[{minutes:10,title:'读书方法与研发问题',body:concept+' 结合原书定位及教师原创样例，写出本课要验证的变量、单位与风险。'},{minutes:12,title:'教师工具功能演示',body:'演示 '+feature+'，展示一组正常结果和一个明显错误；说明如何追踪来源、保存版本与校验公式。'},{minutes:28,title:'学生独立建模与实作',body:work+' 学生保留输入、公式和输出证据；若需长批量仿真，课外完成剩余运行。'},{minutes:10,title:'手算核验、互评与修订',body:'提交「'+output+'」；'+check+' 记录一项修订或未验证的假设。'}]};
 }
 let base=numericV13PreviousPlan(it,m,t,stage);if(stage==='公共基础'||stage==='专业基础'){
  let ms=stage==='公共基础'?curriculumV2.common:curriculumV2.foundation['策划'],i=ms.findIndex(x=>x.name===m.name),j=m.items.findIndex(x=>x===it||x.theme===it.theme),bridge=(stage==='公共基础'?numericV13PublicBridge:numericV13FoundationBridge)[i]?.[j];
  if(bridge){base.intro+=' 数值策划方向课堂应用：'+bridge;base.work+=' 本方向以此情境替换通用示例：'+bridge;base.evidence+=' 数值方向另需保留公式、输入字段、边界值或可观察设计依据。';base.agenda=base.agenda.map((a,k)=>k===2?{...a,body:bridge+' 保留原课程要求的通用产出和检查证据。'}:a);}
 }return base;
};

const numericV13VideoIds=[
 ['7L8vAGGitr8','urijgWXLYck'],['ul1MSQ8aW00','gkvyYTSKTQY'],['8X4fx-YncqA','_TjTBE9ii8k'],['7rqfbvnO_H0','ul1MSQ8aW00'],
 ['Zrf1cou_yVo','7L8vAGGitr8'],['hbzGO_Qonu0','p5plb-zU5F8'],['dwI5b-wRLic','LWFzPP8ZbdU'],['7rqfbvnO_H0','fl9V0U2SGeI']
];
const numericV13PreviousModuleLinks=v5ModuleLinks;
v5ModuleLinks=function(t,m,i){let prev=numericV13PreviousModuleLinks(t,m,i);if(t?.name!=='数值策划')return prev;let idx=numericV13Studio.findIndex(x=>x.name===m.name);if(idx<0)return prev;
 let vids=numericV13VideoIds[idx].map(id=>learningResources.find(r=>r.url.includes('watch?v='+id))).filter(Boolean);
 return prev+'<div class="course-reading"><b>本模块配套 GMTK / GDC 官方公开视频</b><ul>'+vids.map(v=>'<li><a href="'+esc(v.url)+'" target="_blank" rel="noopener">'+esc(v.title)+' ↗</a> · '+esc(v.focus)+'</li>').join('')+'</ul><p class="career-source">读书、线上视频和原创实践互相验证，不复制或托管付费资料。</p></div>';
};
const numericV13PreviousPanel=v8CourseResearchPanel;
v8CourseResearchPanel=function(t){let html=numericV13PreviousPanel(t);if(t?.name!=='数值策划')return html;return html+'<section class="block numeric-v13-panel"><div class="eyebrow">NUMERICAL DESIGN STUDIO</div><h3>两本数值专著的逐课时转化</h3><p>两个PDF共688页，已提取可读正文并重点核查各章方法、公式、表格与图例。不是简单套书中数值：先以真实校招及经济/战斗JD约束能力，再用一个原创项目验证模型。未宣称每页均已完整精读。</p><div class="v8-research-grid">'+numericV13Sources.map(b=>'<article class="v8-source-card"><div class="eyebrow">用户PDF · ISBN '+esc(b.isbn)+'</div><h4>'+esc(b.title)+'</h4><p>'+esc(b.author)+' · '+b.pages+' PDF页</p><p><b>阅读定位：</b>'+esc(b.reading)+'</p><p><b>课程吸收：</b>'+esc(b.use)+'</p></article>').join('')+'</div><div class="course-reading"><b>真实招聘优先：</b> 库洛校招强调数学和逻辑；三七互娱招聘强调模型、逻辑和分析；库洛经济方向强调产销、交易与独立模型，战斗方向强调战斗数值模块和规划。资深要求只作长期进阶参考。<a href="#jd">查看原始招聘证据 ↗</a></div><p><b>贯穿命题：</b>'+esc(numericV13Track.project.brief)+'。'+esc(numericV13Track.project.scope)+'</p><p><b>教学顺序：</b>'+numericV13Studio.map(m=>esc(m.name)).join(' → ')+'</p><a class="btn" href="'+numericV13CsvHref()+'" download="星港远征-原创数值练习输入.csv">下载原创课堂基础数据 CSV ↓</a><p class="career-source">这是自拟教学数据（非商业项目、非书中样表）。所有数值与参数均可调整，学生需自建公式和验证。</p></section>'};
const numericV13PreviousLesson=v8LessonHtml;
v8LessonHtml=function(it,m,t,stage){let base=numericV13PreviousLesson(it,m,t,stage);if(t?.name!=='数值策划')return base;let r=numericV13LessonInfo(it,m,stage);if(!r)return base;let mi=numericV13Studio.findIndex(x=>x.name===m.name)+1,li=m.items.findIndex(x=>x===it||x.theme===it.theme)+1;return base+'<div class="course-reading numeric-v13-reading"><b>本课数值专著阅读定位：</b> '+esc(r[6])+'<p class="career-source">页码为用户提供PDF第几页；公开只显示原创导读，不复制书籍扫描件。课堂公式与数据为自拟验证案例。</p></div>'+(stage==='岗位专项'?numericV13ChartHtml(mi,li):'')};

