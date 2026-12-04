/* V14: all courses have a subject-specific classroom note and an original case. */
const v14PreviousPlan=v8Plan;
function v14Sentence(s){s=String(s||'').trim();return s&&!/[。？！]$/.test(s)?s+'。':s}
const v14ProjectPhases={
 '命题和验收规划':'planning','方案与技术预验证':'prototype','实现核心交付一':'core','实现核心交付二':'extra','测试和改进':'tests','作品集和求职交付':'portfolio'
};
function v14LessonContext(it,m,t,stage,p){
 const i=m.items.indexOf(it);
 if(stage!=='就业实战'){
  let scope=stage==='公共基础'?'公共基础':stage==='专业基础'?t.group:t.name,entry=v14TeachingMap.get(scope+'|'+m.name);
  if(!entry)throw Error('V14 missing '+scope+' '+m.name);
  return {...entry,...entry.lessons[i],index:i,phase:''};
 }
 if(t.name==='数值策划'){
  let j=numericV13Project.findIndex(x=>x.name===m.name),r=numericV13LessonInfo(it,m,stage);
  return {source:'BE',case:'原创「星港远征」：12级、2职业、3资源',insight:r[3],demo:v14NumericProjectDemonstrations[j][i],check:r[5],index:i,phase:'numeric'};
 }
 let c=v14ProjectCards[t.name],phase=v14ProjectPhases[m.name];
 if(!c||!phase||!c[phase][i])throw Error('V14 missing project '+t.name+' '+m.name+' '+i);
 const focus=c[phase][i];
 
 const demo=phase==='planning'?['从任务场景中写下玩家/下游使用对象、目标及非目标：','把范围卡拆出最低可交付与扩展项，现场删除不必要需求：','拿真实招聘页面逐项比照项目证据，不杜撰企业要求：','用失败样例和正常样例将风险转成验收条件：'][i]+focus:phase==='prototype'?['将前后置任务连成依赖图：','带着当前项目问题读原始资料，区分方法、可授权材料和禁用素材：','用最小试验样件观察一个关键风险，保留第一次结果：','建立能被另一台机器复现的项目设置并检查：'][i]+focus:phase==='core'||phase==='extra'?v14Sentence(focus)+p.feature+'；'+p.work:phase==='tests'?['先写固定初始条件与成功阈值，再执行：','刻意破坏一个前置条件，保留实际结果：','从失败记录逐项排除候选原因，确定优先修订项：','保存原始基线，仅修改选中的变量并重复相同验证：'][i]+focus:['展开源文件及证据清单，逐项核对：','从一条招聘职责追溯到实际文件或运行时间码：','用完整操作、失败或制作步骤说明项目而非播放精选静态图：','用评审追问检验选择、证据和限制：'][i]+focus;
 const check=phase==='planning'?c.planning[i]:phase==='prototype'?c.prototype[i]:phase==='core'||phase==='extra'?c.tests[Math.min(i,3)]:phase==='tests'?c.tests[i]:c.portfolio[i];
 return{source:c.source,case:c.case,summary:c.summary,insight:focus,demo,check,index:i,phase,related:phase==='planning'?c.planning[(i+1)%4]:phase==='prototype'?c.planning[i]:phase==='core'||phase==='extra'?c.tests[i]:phase==='tests'?c.core[i]:c.planning[(i+2)%4]};
}
function v14LessonMode(it,ctx){
 if(ctx.phase==='planning')return 'plan';
 if(ctx.phase==='prototype')return ctx.index===0||ctx.index===1?'analyze':'make';
 if(ctx.phase==='core'||ctx.phase==='extra')return 'make';
 if(ctx.phase==='tests')return 'verify';
 if(ctx.phase==='portfolio')return 'review';
 let x=it.theme;
 if(/面试|答辩|复盘|交接|交付|作品集|汇报|总结|录制|成片/.test(x))return 'review';
 if(/测试|复测|核验|校验|检查|诊断|验证|定位.*问题|排查|压测|观察|测量|验收|分析异常/.test(x))return 'verify';
 if(/概率|计算|公式|曲线|建模|指标|仿真|数学|分群|实验|SQL|估算|对局|统计/.test(x))return 'model';
 if(/绘制|配置|实现|设计|构建|制作|完成|编写|编辑|创作|创建|搭建|导入|布置|剪辑|塑造|蒙皮|烘焙|雕刻|组装|导出|设置/.test(x))return 'make';
 return 'analyze';
}
const v14Modes={
 analyze:{minutes:[15,12,23,10],titles:['案例阅读与概念辨析','对照示范与判断依据','独立分析与方案','证据核对与讨论']},
 plan:{minutes:[12,13,25,10],titles:['项目约束与问题拆解','教师走查与范围取舍','学生完成项目计划','评审及风险确认']},
 make:{minutes:[8,15,27,10],titles:['制作原理与案例','关键操作示范','学生制作与实测','成品检查与修订']},
 model:{minutes:[12,15,23,10],titles:['变量、口径与计算关系','教师试算或数据示范','独立计算与边界验证','交叉核算与修订']},
 verify:{minutes:[8,12,24,16],titles:['失败条件与判断口径','现场复现与诊断','执行测试、保存实测结果','复查证据与决定改动']},
 review:{minutes:[10,12,23,15],titles:['交付目标与评审问题','示范证据组织','整理演示及互评','答辩追问与版本确认']}
};
v8Plan=function(it,m,t,stage){
 let p=v14PreviousPlan(it,m,t,stage),ctx=v14LessonContext(it,m,t,stage,p),mode=v14LessonMode(it,ctx),cfg=v14Modes[mode];
 const source=v14Sources[ctx.source],numeric=t?.name==='数值策划'&&['岗位专项','就业实战'].includes(stage);
 const system=t?.name==='系统策划'&&stage==='岗位专项',systemConcept=system?systemV9Modules.find(x=>x.name===m.name)?.items[ctx.index]?.[4]:'';
 const bridge=t?.name==='数值策划'&&['公共基础','专业基础'].includes(stage)?p.intro.split('数值策划方向课堂应用：')[1]||'':'';
 // These are independently authored insights and demonstrations, anchored to the original tool/task and source.
 const insight=v14Sentence(ctx.insight),demo=v14Sentence(ctx.demo),caseName=ctx.case;
 if(numeric){
  p.intro=insight+'「星港远征」的课堂计算：'+demo+'本节以「'+p.output+'」记录推导与校验，结果必须能够由输入和公式独立复算。';
 }else if(ctx.phase){
  p.intro='「'+caseName+'」：'+insight+v14Sentence(ctx.related)+'本节交付「'+p.output+'」。';
 }else{
  p.intro=insight+'以'+caseName+'为例，'+v14Sentence(ctx.demo)+'本节产出：'+p.output+'。';
  if(systemConcept)p.intro=v14Sentence(systemConcept)+' '+p.intro;
 }
 if(p.intro.length<100)p.intro+=' '+v14Sentence(p.work); if(p.intro.length<100)p.intro+=' '+(ctx.summary?v14Sentence(ctx.summary):'具体方法：'+v14Sentence(p.feature));
 if(bridge)p.intro+=' 数值策划方向课堂应用：'+bridge;
 const prior=m.items[ctx.index-1]?.output,follow=m.items[ctx.index+1]?.output;
 const lessonCheck=numeric?v14Sentence(ctx.check||p.criterion):ctx.phase?v14Sentence(ctx.check)+' '+v14Sentence(p.criterion):v14Sentence(p.criterion)+' '+v14Sentence(p.evidence);
 const dataInput=prior?'沿用上节「'+prior+'」的输入；':'采用与案例匹配的教师原创样件或学生已有合法素材；';
 const makeTask=bridge?v14Sentence(bridge):v14Sentence(p.work);
 const first=ctx.phase&&ctx.summary?insight+'相关交付条件：'+v14Sentence(ctx.related):insight+'围绕「'+caseName+'」讨论一个实在的研发问题，'+(mode==='verify'?'先约定可判定失败的表现。':mode==='model'?'先明确输入、单位及计算假设。':mode==='make'?'先确认制作条件与目标效果。':'先从案例提取判断条件。');
 let last=lessonCheck+(follow?' 下一节将使用「'+follow+'」；保留通过和未通过的依据。':' 归档本模块或项目的实际验收版本及未解决问题。');
 if(numeric)last=v14Sentence(ctx.check||p.evidence)+' 对照源参数、计算式和单位手算核验，保留失败与修订记录。';
 const [a,b,c,d]=cfg.minutes;
 p.agenda=[
 {minutes:a,title:cfg.titles[0],body:first},
 {minutes:b,title:cfg.titles[1],body:demo+(demo.includes(p.feature)?'':'使用功能：'+v14Sentence(p.feature))},
 {minutes:c,title:cfg.titles[2],body:dataInput+makeTask+(ctx.phase?'项目特定要求：'+insight:'')},
 {minutes:d,title:cfg.titles[3],body:last}
 ];
 p.v14={source:ctx.source,case:caseName,concept:ctx.insight,demonstration:ctx.demo,phase:ctx.phase,reading:source[1]};
 return p;
};
const v14PreviousLesson=v8LessonHtml;
v8LessonHtml=function(it,m,t,stage){
 const p=v8Plan(it,m,t,stage),s=v14Sources[p.v14.source];
 return v14PreviousLesson(it,m,t,stage)+'<aside class="v14-teaching-source"><span class="v14-source-label">教研依据 · 课前/课后阅读</span><p><strong>'+esc(s[0])+'</strong>'+(s[2]?' <a href="'+esc(s[2])+'" target="_blank" rel="noopener noreferrer">打开来源 ↗</a>':'')+'</p><p>'+esc(s[1])+'</p><p class="career-source">以上为原书方法、行业文章或技术文档的教学改写与原创案例，不代表某企业内部流程或作品数据。原书购买/阅读由学习者自行获得。</p></aside>';
};
const v14PreviousResearchPanel=v8CourseResearchPanel;
v8CourseResearchPanel=function(t){
 const notes=t.modules.map(m=>v14TeachingMap.get(t.name+'|'+m.name)),sources=[...new Set(notes.map(n=>n.source))],card=v14ProjectCards[t.name];
 return v14PreviousResearchPanel(t)+'<section class="block v14-research-panel"><div class="eyebrow">V14 · CASE-BASED TEACHING</div><h3>课程教研重写：从知识到可验证制作</h3><p>岗位需求优先；'+t.hours+'小时专项和'+t.projectHours+'小时实战逐课时使用原创研发案例、不同的专业原理、工具演示、制作/分析及实测。公共课及方向基础亦已重写。课内只做可评估的小样，完整资产或较长测试安排课外继续完成，不把大型项目压缩为一小时。</p><p><b>岗位实战项目：</b>'+esc(card?card.case+'｜'+card.summary:'星港远征：12级、两职业、三资源；以数值模型与三类复盘建立作品证据。')+'</p><details><summary>本岗位新增教研阅读定位 · '+sources.length+' 组</summary><ul>'+sources.map(k=>{let s=v14Sources[k];return '<li><b>'+esc(s[0])+'</b> · '+esc(s[1])+(s[2]?' <a href="'+esc(s[2])+'" target="_blank" rel="noopener noreferrer">阅读原文 ↗</a>':'')+'</li>'}).join('')+'</ul></details><p class="career-source">参考内容来自用户提供书籍的相关章节、图表/注释及已查阅网页。讲义、案例和练习为原创教研转化；招聘职责不按旧教材推断。</p></section>';
};
const v14PreviousVisualIndex=v6VisualIndex;
v6VisualIndex=function(){return '<section class="block v14-research-panel"><h2>V14 课程教研阅读来源</h2><p>按原理、行业实践与引擎文档组织。课时中的案例、数据、操作要求和教研表述均为原创教学用途；书籍定位供学生阅读原书，不公开商业书扫描或长篇原文。既有图例库、术语和技术文档见下方。</p><details><summary>全部 '+Object.keys(v14Sources).length+' 组来源</summary><div class="v14-source-grid">'+Object.values(v14Sources).map(s=>'<article class="v14-teaching-source"><b>'+esc(s[0])+'</b><p>'+esc(s[1])+'</p>'+(s[2]?'<a href="'+esc(s[2])+'" target="_blank" rel="noopener noreferrer">原文 ↗</a>':'<small>用户提供著作 · 阅读定位</small>')+'</article>').join('')+'</div></details></section>'+v14PreviousVisualIndex()};
