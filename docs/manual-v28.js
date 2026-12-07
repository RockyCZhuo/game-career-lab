/* Student-facing guide. The old reports route remains a stable link. */
const manualLegacyReport28=v7Report;
const manualTopics28=[
 {id:'start',title:'第一次使用：先选岗位',intro:'如果你只是对游戏制作感兴趣，还没确定方向，不必先学所有软件。先弄清楚自己可能做什么工作。',steps:[
  ['打开职业路径','先选两三个感兴趣的岗位，分别看看校招、实习和初级要求。把岗位日常负责的事、常用软件和需要交付的东西写下来。','#roles','职业路径'],
  ['看真实招聘','打开招聘JD，企业官网按名称、地区、资料状态、校招或站内岗位筛选；第三方招聘平台独立查看。再按公司、岗位或职级查岗位证据。遇到不熟悉的术语先记下。优先找有具体职责和任职要求的记录，最后去企业招聘页确认。','#jd','招聘JD'],
  ['确定目标','同一岗位在不同游戏项目里的工作也有区别。比如关卡策划在开放世界和多人对抗项目中，关注的内容不一样。对照游戏类型研究后，先选一个主要方向。','#genres','游戏类型与岗位研究'],
  ['做一次自评','选择目标岗位、准备阶段和每周学习时间。依据目前能展示的作品和实际操作逐项选择0–5分，暂不清楚的选未评估。填完六项才显示完整综合分；按系统推荐的四周计划与单项课外任务学习并保存证据。','#cra','CRA就业准备度评估']
 ]},
 {id:'courses',title:'按课程学习',intro:'选定岗位后，就按照该岗位的课程顺序学习。中途换方向也可以，不需要把所有岗位的课程都学完。',steps:[
  ['选择岗位','进入课程中心，在目标岗位下拉菜单里选自己的方向。选择公共基础课、专业方向基础或岗位专项；左侧课程目录默认展开，可随时手动收起。点击目录只显示当前课时；阅读完成后可主动标记已阅读，符号保存在当前浏览器。就业实战在求职真题的模拟题库中。','#courses','课程中心'],
  ['先修基础','公共基础24课时，专业方向基础8课时。打开每个课时，先看学习目标和准备要求，再按课堂安排完成任务。已掌握的内容通过练习确认即可。','#courses','公共基础课程'],
  ['做岗位专项','岗位专项课程是专业训练的重点。每节课完成自己的过程文件；实战项目与模拟题库合并，用完整项目串联已学内容。','#interview/mock','模拟题库与就业实战'],
  ['合理安排时间','网站的完整单岗位路径按方向约72–104小时。每课按60分钟设计，教师预先准备小样，完整项目、模型、代码和文档在课外继续制作与修改。如想体验某个方向，先完成岗位专项前两个模块，不必重复修读。学习一个专业方向的基础课即可。','#courses','查看学习路径'],
  ['课程与真实岗位','课时软件为学习建议；实际岗位要求以企业招聘JD为准。课内练习和模拟项目用于就业准备，不代表完成课时即可达到招聘要求。公开大纲、书籍和研发文章保留原始来源；标注来源不代表企业官方培训。','#jd','查阅招聘JD']
 ]},
 {id:'practice',title:'做互动练习与项目',intro:'在课时里遇到互动教材，先做一轮原始方案，再换一个参数或设计条件试一遍。观察实际差别，写清楚为什么改。',steps:[
  ['从对应课时进入','先在课程中心选择岗位和课程，再打开对应课时。蓝色互动教材区域可以直接运行练习，无需离开本课。','#courses','课程中心'],
  ['即时操控练习','实时教材有角色移动、关卡编辑、敌人AI、系统分层、动作、时间轴、粒子、音频、网络、镜头和骨骼等练习。先读具体控制方式，再开始操作。','#classroom/realtime','实时互动教材'],
  ['体验手感和打击感','在游戏感实验里比较移动与反馈；在战斗实验里使用轻击、重击、闪避等操作，逐项开关效果。为了看清单一因素的影响，两轮实验尽量使用相同场景和动作。','#feel/move','游戏感实验场'],
  ['写设计文档','GDD教室适合从一页设计意图开始写，随后补充机械规则、状态、数值、交互与测试条件。把它用作课堂草稿，正式项目文档仍应在合适的协作工具内维护。','#gdd','GDD写作教室'],
  ['留好项目文件','网页互动是概念练习，不是完整游戏引擎或专业软件。正式作品需要在课程指定工具内制作，保留源文件、操作记录、截图或录像及修改前后的结果。','#feel/impact','打击感实验场']
 ]},
 {id:'tools',title:'查软件与引擎手册',intro:'遇到一个具体功能不会操作时，不用按整本教程从头翻。先确定项目在用哪个引擎和版本。',steps:[
  ['随手查术语','每个页面右侧都有研发术语词典，输入中文、英文、缩写或课时标题即可查询定义、开发范例与参考资料。按 Esc 或关闭按钮收回；也可以按类别筛选和翻页。','#glossary','打开研发术语词典'],
  ['查对应功能','例如要做寻路、碰撞、材质或动画，在三引擎手册输入关键词，也可按研发功能分组选择。UE、Unity、Godot的链接并列，选你项目实际在用的那一个。','#engines','三引擎官方手册'],
  ['从课时找到原文','课时里的官方手册和工具截图是按任务整理的。按照课程要求完成一个小样，再用官方文档核对接口、版本和设置；不要把不同引擎的专有系统当作同一个API。','#courses','课程中心']
 ]},
 {id:'resources',title:'视频、书籍与游戏案例怎么找',intro:'课外资料不是必刷清单。遇到一个具体问题，再选与本课或作品相关的文章、视频和书籍。',steps:[
  ['先筛选资料','课外自学可以按目标岗位、来源、难度和关键词检索。精选资料给出了学习重点和练习建议。看完后尝试做一个自己的小样，不只记笔记。','#resources','精选资料'],
  ['看设计与制作讲座','GDC、GMTK和樱井政博有单独的官方视频目录。使用对应分类、岗位和中外文关键词缩小范围。精选导读是学习建议，部分目录只核对了原标题和公开简介，观看时以原视频为准。','#resources/gdc-all','GDC官方目录'],
  ['找书和文章','推荐书籍按岗位整理阅读位置；也可搜索书名、作者或方法。借阅、购买正版或访问作者及出版者原站。研发文章可以用来拆解流程，但要分清作者的项目条件和自己的条件。','#resources/books-all','推荐书籍'],
  ['用游戏当案例','从参考游戏案例筛选平台、名称、岗位或来源。先看标题明确、书籍定位及作者章节，再看仅有画面展示清单的案例。展开来源时核对原视频或原书页码；记录实际观察，不要从画面反推内部代码。','#resources/games-all','参考游戏案例'],
  ['翻页与学习标记','数据库每页最多40条，列表上下都能翻页。输入页码可直接跳转；换关键词或筛选条件会回到第一页。视频的「标记已学习」仅记在当前浏览器，换设备不一定同步。','#resources/sakurai-all','樱井政博官方课程']
 ],extras:[['GMTK官方视频','#resources/gmtk-all'],['GDC官方视频','#resources/gdc-all'],['樱井政博官方视频','#resources/sakurai-all']]},
 {id:'career',title:'准备作品集、笔试面试与投递',intro:'快毕业或准备找实习时，把课程产出整理成能让招聘方看明白的作品，不只是展示最终效果。',steps:[
  ['对照目标岗位的JD','把招聘中反复出现的职责、技能和作品要求，与你已有的项目逐项对照。缺少实际经验的部分，用有明确目标的小项目补上。','#jd','招聘JD'],
  ['整理作品集','每个作品尽量说明做了什么、自己负责什么、如何制作、发现了什么问题以及怎样修改。展示必要源文件和可核验结果，遵守团队、版权与保密要求。','#cra','CRA及作品集建议'],
  ['做笔试面试和Demo','在求职真题按岗位、公司、题型、年份月份、春秋招筛选，先看多轮流程和公开问答摘要，再做同类零散题。面试事件日期与发帖日期分开，未注明时不猜测。真实Demo与实作题独立列出，完整公司命题优先。在原创模拟题库按岗位进入一套完整训练：两道具体笔试、两轮情境面试、一个原创实作。按建议用时和题目条件独立完成，之后展开参考思路、交付验收、真实考核方式与自评标准。计时、完成状态及自评分可自行操作；评分和完成标记保存在当前浏览器。','#interview','求职真题与模拟考核'],
  ['重新评估','学完一个阶段后回CRA重新评分。对比自己之前的作品和现在能独立完成的任务，调整下一阶段的学习安排。网站不提供录用概率或企业定级。','#cra','就业准备度评估']
 ]},
 {id:'records',title:'保存学习记录与作品',intro:'网站无需创建账号。你做的自评、互动教材笔记、部分参数和学习标记主要保存在当前浏览器；不是云端学习档案。',steps:[
  ['及时导出','互动教材中有保存实验或下载课堂证据的按钮。做完重要实验后下载JSON，并把截图、录屏、文档和源工程一起整理到自己的项目文件夹。','#classroom/activities','课堂互动练习'],
  ['保管数据','清除浏览器网站数据、换设备或使用隐私窗口，原记录可能就不在了。重要资料请自己备份。不要在课堂模拟页面填写真实姓名、联系方式或公司的内部数据。','#classroom/realtime','实时课堂练习'],
  ['核对外部链接','外部招聘、视频、书籍和文档可能需要账号、订阅或因地区无法访问。网站链接到公开来源，不代替原平台，也不提供未获授权的书籍、课程或视频下载。','#resources','课外自学']
 ]}
];
function manualHome28(){let groups=[['岗位与招聘',[['roles','职业路径'],['jd','招聘JD'],['genres','游戏类型']]],['课程与实践',[['courses','课程中心'],['interview/mock','模拟题库与就业实战']]],['自学与求职',[['engines','引擎手册'],['resources','课外自学'],['interview','求职真题'],['cra','CRA评估']]]];return '<section class="hero manual-home-hero"><div><div class="eyebrow">GAME CAREER LAB</div><h1>游戏行业就业教研中心</h1><div class="manual-home-actions"><a class="btn" href="#manual/start">第一次使用：查看手册 ↗</a><a class="btn btn-secondary" href="#courses">进入课程中心</a></div></div></section>'+groups.map(([n,items])=>'<section class="home-nav-section manual-home-section"><h2>'+esc(n)+'</h2><div class="manual-home-grid">'+items.map(([id,name])=>'<a class="card" href="#'+id+'"><h3>'+esc(name)+'</h3><span>↗</span></a>').join('')+'</div></section>').join('')+'<section class="manual-home-footer"><a href="#reports">网站使用手册 ↗</a></section>'}
function manualVersions28(){
 let extra=[
  ['V47','2026-12-07','28岗位作品项目：选定同一个原创项目，逐课积累成果，链接前序材料、保存实际附件，按岗位导出ZIP及作品说明。关卡纸面布局课增加主路、支路、回环示例及真实路径检查。',[['验收记录','reports/portfolio-v47-2026-12-07.json']]],
  ['V46','2026-12-07','第一批互动重做样板：系统循环、战斗数值结算、关卡拓扑三个阶段，12个独立课时任务；前后课共享项目、可编辑成果及作业证据。保留游戏感和打击感。',[['首批验收记录','reports/workbench-v46-2026-12-07.json']]],
  ['V45','2026-12-07','就业实战项目改为单任务学习工作区；阶段进度、前序材料、验收清单、实践证据与作品清单，关联 CRA 和学习记录。',[['互动及项目验收','reports/activity-project-v45-2026-12-07.json']]],
  ['V44','2026-12-07','按课时推荐主要互动，辅助活动折叠；非保留实验增加 A/B 实际状态对照、结论和实践作业衔接，游戏感与打击感运行代码不变。',[]],
  ['V43','2026-12-07','学习记录新增错题复习、专项阶段自检、作品证据归集及下载；教师备课默认折叠。',[]],
  ['V42','2026-12-07','课程分为知识讲解、互动实验、实践作业、参考资料；阅读和实作自检分开；支持继续学习、搜索、收藏、笔记及本机记录导入导出。CRA显示课程学习证据。符号○未开始、◐学习中、✓已阅读、★完成实作自检。',[['课时重构和验收','reports/course-workspace-v42-2026-12-07.json']]],
  ['V41','2026-12-07','移除真实参考图、外部参考图及官方操作截图的站内展示，保留原始资料、书籍定位及原创教学示意、流程图、公式和文档预览。',[]],
  ['V40','2026-12-07','课程页面改为单课时讲义；四个核心章节、书籍/文章短引、术语解释、公式可复算、交互说明、可编辑Word/Excel模板、流程图编辑与阅读标记。',[['课时重构及验收记录','reports/lecture-upgrade-v40-2026-12-07.json']]],
  ['V39','2026-12-07','课程目录改为左侧固定可收起面板，默认展开；收起时保留边缘入口并释放课程正文空间。切换岗位和阶段保留手动状态。',[]],
  ['V38','2026-12-07','课程中心改为三个课程区块、突出目标岗位筛选、左侧完整课程目录；互动教材嵌入课时；就业实战统一归入模拟题库。',[['课程重构与验收','reports/course-restructure-v38-2026-12-07.json']]],
  ['V37','2026-12-07','精简课程中心：移除重复的总体课时与教学口径说明、阶段简介、重复交付目标和通用提示；保留所选岗位时间、课时、课纲、工具、互动、作业与验收。说明性内容集中至使用手册。',[['课程精简与保留项','reports/course-cleanup-v37-2026-12-07.json']]],
  ['V36','2026-12-07','GDD写作教室提供实时A4 Word版式预览、可编辑DOCX下载、空白模板与评审证据包；研发术语词典补充策划、程序、美术、项目管理、对接、工作流、规范与标准，并明确来源与项目约定。',[['GDD与术语词典教研归档','reports/gdd-glossary-v36-2026-12-07.json']]],
  ['V35','2026-12-06','升级游戏感实验场：加入五处原创运动试验场、可调输入/移动/跳跃/碰撞/机动/镜头/反馈参数、逐帧和速度曲线、A/B实测及实验导出。',[['游戏感教研与验收','reports/motion-lab-v35-2026-12-06.json']]],
  ['V34','2026-12-06','结合大野功二《游戏设计的236个技巧》重制战斗体验拆解官、打击感实验场；新增独立机制、攻防时间窗、碰撞检测、敌人节奏、反馈强度、镜头和音频参数，保留真实操作、对照与证据导出。',[['战斗互动教材教研及验收','reports/combat-labs-v34-2026-12-06.json']]],
  ['V33','2026-12-06','CRA就业学习建议的每组软件功能关联对应课时与引擎手册，链接新标签页打开；补充大世界流送、HLOD、MetaSounds及影视输出官方资料。',[['软件学习关联审校','reports/cra-software-links-v33-2026-12-06.json']]],
  ['V32','2026-12-06','补充真实笔面试与招聘实作资料，标记考生回忆、公司署名公开命题和仅有流程线索；归纳各岗位考核方式，重做28个岗位的原创模拟训练，含笔试、情境面试、实作、验收、计时和本地自评。',[['本轮求职考核调研与模拟题库归档','reports/question-research-v32-2026-12-06.json']]],
  ['V31','2026-12-06','招聘来源归并为第三方招聘平台和企业官网，扩大企业目录及岗位检索；CRA V3按目标、能力分数生成学习计划；真实Demo与实作题独立归档，全部原创笔试、面试、Demo归入原创模拟题库。',[['企业调研归档','reports/jd-employers-v31-2026-12-06.json'],['Demo调研归档','reports/demo-v31-2026-12-06.json'],['CRA评分与验收','reports/cra-v31-2026-12-06.json']]],
  ['V30','2026-12-06','互动教室统一分类、全站研发术语词典右侧抽屉、课程图例归档、推荐游戏案例与公开笔面试证据更新。',[['游戏案例归档','reports/game-case-v30-2026-12-06.json'],['网站验收归档','reports/site-v30-2026-12-06.json']]],
  ['V29','2026-12-06','1688个课时的标题概念、课堂操作与验收重整，加入书籍与研发资料脚注、文档预览及可编辑文件、跨岗流程图。',[['课程审校归档','reports/course-editorial-v29-2026-12-06.json']]],
  ['V28','2026-12-06','首页与导航整理；网站使用手册集中收录学生学习方法、操作说明、版本记录和旧研究归档。',[]],
  ['V27','2026-12-06','数据库列表每页最多40条；新增页码、翻页、直接跳页及筛选重置。',[['数据库',' #resources'.trim()]]],
  ['V26','2026-12-06','普查299个互动入口，109个增加即时操控训练；收录樱井政博日文官方频道300个视频目录条目，对应课程增加导读。',[['实时教材调研','reports/realtime-audit-v26-2026-12-06.json'],['樱井视频归档','reports/sakurai-channel-v26-2026-12-06.json']]],
  ['V25.1','2026-12-06','修复命中停顿结束后无法继续攻击的问题，恢复连续攻击及闪避。',[['打击感实验','#feel/impact']]],
  ['V25','2026-12-05','增加游戏感和战斗打击感实时实验，独立控制反馈要素；交互区域与普通课堂采用不同色系。',[['教研及验收','reports/game-feel-v25-2026-12-05.json']]],
  ['V24','2026-12-05','256个岗位专项阶段增加可操作教学任务，保留参数实验与核验入口。',[['互动教材归档','reports/playful-studio-v24-2026-12-05.json']]],
  ['V23','2026-12-05','策划基础设计文档课程增加一页GDD、完整GDD、规则设计、原型与评审。',[['GDD教研归档','reports/gdd-workshop-v23-2026-12-05.json']]],
  ['V22','2026-12-04','专业基础及28条岗位专项路径增加课程实验室与互动教材总览。',[['实验室归档','reports/studio-labs-v22-2026-12-04.json']]],
  ['V21','2026-12-04','编排公共基础24小时课堂活动及作业；补充BOSS直聘、猎聘与智联招聘的公开岗位。',[['公共基础','reports/public-foundation-v21-2026-12-04.json'],['招聘调研','reports/jd-platforms-v21-2026-12-04.json']]],
  ['V20','2026-12-04','收录GMTK官方频道视频目录，按岗位、主题和系列分类。',[['视频档案','reports/gmtk-channel-2026-12-04.json']]],
  ...v19CourseVersions.filter(([v])=>!['V26','V25','V24','V23','V22','V21'].includes(v)).map(([v,d,u])=>[v,'',d,u?[['调研归档',u]]:[]])
 ];
 let index=extra.findIndex(x=>x[0]==='V14');extra.splice(index,0,['V15','2026-12-04','补充官网招聘样本与猎聘、58同城线索；职业路径的专业分支、管理出口按原文及独立教研归纳呈现。',[['公司招聘调研','https://github.com/RockyCZhuo/game-career-lab/blob/main/reports/company-surveys/2026-12-04-v15.json']]]);
 return extra.concat([['V1–4','2026-12-03','搭建网站，建立职业路径、初始招聘和考题资料、课程与研究归档。',[]]]);
}
function manualArchive28(){return (window.reports||[]).map(r=>'<details class="manual-archive-row"><summary>'+esc(r.title)+'</summary><p>调研范围：'+esc(r.range||r.date)+'</p>'+Object.entries(r.sections||{}).map(([k,v])=>'<h4>'+esc(k)+'</h4><p>'+esc(v)+'</p>').join('')+'<h4>原始来源</h4><ul>'+((r.sources||[]).map(s=>'<li><a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.url)+' ↗</a> · '+esc(s.confidence||'')+'</li>').join(''))+'</ul></details>').join('')||'<p>暂无已归档研究报告。</p>'}
function manualLegacyDetails28(){let old=manualLegacyReport28(),head=v3Report();return old.startsWith(head)?old.slice(head.length):''}
function manualLessonGuides28(){return '<details class="manual-lessons" id="manual-lesson-guides"><summary>公共基础各课时的站内学习指引</summary><p>按课时选择，查看课堂活动与需要使用的网站模块。</p><div class="manual-lesson-grid">'+ccLessons.map(l=>'<article id="manual-lesson-'+l.id+'"><small>第 '+l.number+' 课时</small><h4>'+esc(l.theme)+'</h4><p>'+esc(l.site.how)+'</p><a href="'+esc(l.site.href)+'">打开'+esc(l.site.title)+' ↗</a> · <a href="#classroom/'+l.id+'">返回本课 ↗</a></article>').join('')+'</div></details>'}
function manualPage28(){
 return '<section class="page-heading manual-heading"><div class="eyebrow">GAME CAREER LAB</div><h1>网站使用手册</h1><p>如果你是第一次来，建议先从第一部分开始。已经选定求职方向的同学，可以直接找课程或练习。</p></section><div class="manual-layout"><aside class="manual-toc block"><h2>目录</h2>'+manualTopics28.map((x,i)=>'<a href="#manual/'+x.id+'"><small>'+String(i+1).padStart(2,'0')+'</small>'+esc(x.title)+'</a>').join('')+'<a href="#manual/lesson-guides">公共基础课指引</a><a href="#manual/versions">版本更新记录</a><a href="#manual/archives">调研资料归档</a></aside><div class="manual-main">'+manualTopics28.map((x,i)=>'<section class="block manual-section" id="manual-'+x.id+'"><div class="manual-section-label">'+String(i+1).padStart(2,'0')+'</div><h2>'+esc(x.title)+'</h2><p class="manual-intro">'+esc(x.intro)+'</p><ol class="manual-steps">'+x.steps.map(([h,t,url,label])=>'<li><div><h3>'+esc(h)+'</h3><p>'+esc(t)+'</p><a class="manual-link" href="'+esc(url)+'">'+esc(label)+' ↗</a></div></li>').join('')+'</ol>'+(x.extras?'<div class="manual-extra">'+x.extras.map(([name,url])=>'<a href="'+url+'">'+esc(name)+' ↗</a>').join('')+'</div>':'')+'</section>').join('')+manualLessonGuides28()+'<details class="block manual-versions" id="manual-versions"><summary>版本更新记录</summary><p>这里按版本记录网站调整。各页面直接显示当前可用内容，不再分别列出修改历史。</p><ol class="manual-version-list">'+manualVersions28().map(([v,d,t,links])=>'<li><div class="manual-version-head"><b>'+esc(v)+'</b>'+(d?'<time>'+esc(d)+'</time>':'')+'</div><p>'+esc(t)+'</p>'+links.map(([n,u])=>'<a class="manual-link" href="'+esc(u)+'" '+(u.startsWith('#')?'':'target="_blank" rel="noopener noreferrer"')+'>'+esc(n)+' ↗</a>').join(' ')+'</li>').join('')+'</ol><details class="manual-archive-row manual-history-details"><summary>早期调研详情及原始更新附件</summary>'+manualLegacyDetails28()+'</details></details><details class="block manual-research" id="manual-archives"><summary>招聘及行业调研归档</summary><p>原有周报与来源记录保留于此。招聘含历史和公开索引，不等于当前有开放职位；投递请到企业官网核实。</p>'+manualArchive28()+'</details></div></div>'
}
function manualInit28(pref){if(!pref)return;let target=document.getElementById('manual-'+pref);if(target){if(target.tagName==='DETAILS')target.open=true;let parent=target.closest('details');if(parent)parent.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'auto'}))}}
v7Report=manualPage28;
/* All lesson-specific web-navigation explanations are now in the manual.
   The link remains on each lesson so students can find the exact instruction. */
ccSiteGuide=function(l){return '<p class="career-source"><a href="#manual/lesson-'+esc(l.id)+'">本课站内学习指引 ↗</a></p>'};
/* Display titles describe the activity, not its release number. */
for(let q of slQuickAll){q.title=q.title.replace(' · 实时新版',' · 实时互动');q.task=q.task.replace('；原有模块实验仍保留。','。')}
