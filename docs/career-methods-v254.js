/* SWOT/STAR teaching aid: concise, original examples; no manufactured recruitment evidence. */
const gcl75SwotSource=['CIPD · SWOT analysis','https://prod.cipd.org/uk/knowledge/factsheets/swot-analysis-factsheet/'];
const gcl75StarSource=['National Careers Service · STAR method','https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method'];
const gcl75SwotRows=[
 ['S','Strengths','优势（内部）','哪些技能或交付成果已经得到证明？','完成过可玩白盒并留有迭代记录。'],
 ['W','Weaknesses','劣势（内部）','哪些岗位能力尚欠缺，或没有作品证据？','还不能独立处理关卡事件与状态。'],
 ['O','Opportunities','机会（外部）','哪些在招岗位、课程或团队机会可利用？','目标企业公开的实习要求与现有作品方向接近。'],
 ['T','Threats','威胁（外部）','哪些竞争、时间和岗位要求变化可能影响计划？','招聘截止时间逼近，作品仍缺少真实试玩证据。']
];
const gcl75StarRows=[
 ['S','Situation','情境','当时是什么项目、阶段、问题？','初版第三人称解谜关卡的部分测试者未能理解推进方向。'],
 ['T','Task','任务','你承担的职责和验收目标是什么？','我负责分析迷路原因，改进关卡的视觉引导。'],
 ['A','Action','行动','你本人具体做了什么，为什么这样做？','我记录移动与停留位置，访谈测试者，调整地标和光照，并做对照试玩。'],
 ['R','Result','结果','发生了什么，证据在哪里？','记录改动前后同一任务的完成情况、测试条件以及迭代文档；只填真实结果。'],
 ['L','Learning','学习与反思（可选）','从这次经历学到什么，下次怎样改进？','意识到停留位置不一定是困惑的起点，下次同时采集玩家意图。']
];
function gcl75Table(rows){return '<div class="gcl75-table-wrap"><table class="gcl75-table"><thead><tr><th>步骤</th><th>自问</th><th>原创教学示例</th></tr></thead><tbody>'+rows.map(([a,en,cn,q,e])=>'<tr><th scope="row"><b>'+esc(a)+' · '+esc(cn)+'</b><small>'+esc(en)+'</small></th><td>'+esc(q)+'</td><td>'+esc(e)+'</td></tr>').join('')+'</tbody></table></div>'}
function gcl75Ref(r){return '<p class="gcl75-ref">方法参考：<a href="'+esc(r[1])+'" target="_blank" rel="noopener noreferrer">'+esc(r[0])+' ↗</a></p>'}
function gcl75Guide(kind,place='',role=''){const isSwot=kind==='swot',workplace=place==='course';return '<details class="gcl75-guide" data-gcl75-guide="'+kind+'"><summary><span class="gcl75-kicker">'+(isSwot?'分析与决策':'经历与证据')+'</span><strong>'+(isSwot?'SWOT 分析法｜SWOT Analysis':'STAR / STAR-L 法则｜行为面试')+'</strong><span>查看方法与范例</span></summary><div class="gcl75-content">'+(isSwot?'<p>把个人、项目或产品的内部优势和劣势，与外部机会和威胁分开，再据此制定行动。不是单纯列四类标签。</p>'+gcl75Table(gcl75SwotRows)+'<div class="gcl75-strategy"><b>由分析形成策略</b><ul><li><b>SO：</b>用已有优势争取机会。</li><li><b>WO：</b>利用课程、实习或合作机会补齐不足。</li><li><b>ST：</b>依托已完成的作品证据应对竞争。</li><li><b>WT：</b>控制作品范围，预留验证与投递时间。</li></ul></div><p><b>项目案例（模拟）：</b>独立解谜游戏：S 核心机制明确；W 内容生产能力有限；O 有待验证的细分受众需求；T 同类产品竞争。下一步先做小型原型、调研竞品并验证需求，不仅凭 SWOT 立项。</p><p><b>使用模板：</b>目标岗位／项目 → S、W、O、T 各写一项带来源的事实 → 选择一条策略 → 责任人、截止日期、验证结果。</p>'+(!workplace?'<a href="#courses/'+encodeURIComponent(gcl254Last()+'~study~0~0~3')+'">职业定位课程 ↗</a>':'<a href="#cra/'+encodeURIComponent(role)+'">进入 CRA 评估 ↗</a>')+gcl75Ref(gcl75SwotSource):'<p>STAR 用来回答经历型问题。先讲背景、说明自己负责什么，再具体描述行动与结果；可增加 L，总结实践反思。</p><p><b>模拟面试问题：</b>请介绍一次依据试玩反馈迭代关卡的经历。以下是原创回答思路，不是企业真题。</p>'+gcl75Table(gcl75StarRows)+'<p><b>证据要求：</b>优先写本人行动、可验证的成果与项目中的实际贡献；没有量化数据可用验收记录或具体作品，不编造数字，不把团队成果全部归为个人。</p><p><b>回答模板：</b>项目背景（S）／我的任务（T）／我的行动与理由（A）／真实成果和证据链接（R）／下次改进（L）。面试时用自然语言连贯讲述，不必逐字读标签。</p>'+(!workplace?'<a href="#courses/'+encodeURIComponent(gcl254Last()+'~study~0~5~3')+'">模拟面试及复盘课程 ↗</a>':'<a href="#interview/mock/'+encodeURIComponent(role)+'">原创模拟题库与就业实战 ↗</a>')+gcl75Ref(gcl75StarSource))+'</div></details>'}
const gcl75CraBase=v7Cra;
v7Cra=function(){return gcl75CraBase().replace('<div class="block cra31-selection">',gcl75Guide('swot','cra')+'<div class="block cra31-selection">')};
const gcl75InterviewBase=v4Questions;
v4Questions=function(){return gcl75InterviewBase().replace('<div class="toolbar v31-question-tabs">',gcl75Guide('star','interview')+'<div class="toolbar v31-question-tabs">')};
const gcl75LectureBase=gcl55ClassroomHtml;
gcl55ClassroomHtml=function(it,m,t,s,mi,li,p){let h=gcl75LectureBase(it,m,t,s,mi,li,p);const key=v40LessonKey(t,s,mi,li);const k=key==='0|shared|0|3'?'swot':(['0|shared|5|1','0|shared|5|3'].includes(key)?'star':'');return k?h.replace('<h3>课堂展开</h3>','<h3>课堂展开</h3>'+gcl75Guide(k,'course',t.name)):h};
for(const [zh,en,aliases,definition,example,category,reference] of [
 ['SWOT 分析法','SWOT Analysis',['SWOT','SWOT分析','优势劣势机会威胁'],'区分组织或个人的内部优势、劣势与外部机会、威胁，并据此确定行动策略。','CRA 自评结合招聘 JD 与真实作品证据，找出待补能力、可利用机会及投递风险。','项目管理',gcl75SwotSource],
 ['STAR 法则','STAR Method',['STAR','STAR法则','行为面试','Situation Task Action Result'],'按情境、任务、行动、结果组织一个具体的工作或项目经历，说明本人做法与可验证成果。','在关卡策划面试中说明一次试玩问题、自己的职责、修改过程及真实验证结果。','项目管理',gcl75StarSource],
 ['STAR-L 法则','STAR + Learning',['STAR-L','STARL','Learning'],'在 STAR 四步之后补充学习与反思，说明这次经历如何改变自己的下一步工作。','作品集复盘说明测试发现的限制、下轮计划与证据采集改进。','项目管理',gcl75StarSource]
]){
 const k=v30TermKey(zh),old=v30TermByZh.get(k);
 if(old){old.aliases=[...new Set([...old.aliases,zh,en,...aliases])];continue}
 const term={id:'v75-'+k,zh,en,aliases:[zh,en,...aliases],definition,example,category,reference,source:'v75-career-methods'};
 v30Terms.push(term);v30TermByZh.set(k,term);v30ExtraTerms.push(term)
}
v30TitleLookup=null;

// The shared course is the same across roles. Keep the selected catalogue on both trips.
function gcl254Last(){
 const saved=typeof v203LastRole==='function'?v203LastRole():'';
 return curriculumV2.tracks.find(t=>t.name===saved)?.name||curriculumV2.tracks[0].name
}
function gcl254Connect(){
 const screen=document.querySelector('#app')?.dataset.page;
 if(screen!=='cra'&&screen!=='interview')return;
 const isCra=screen==='cra',control=document.querySelector(isCra?'#cra-role':'#v30-q-role,#v31-demo-role,#v31-mock-role');
 const name=isCra?curriculumV2.tracks[Number(control?.value)]?.name:control?.value;
 const target=curriculumV2.tracks.some(t=>t.name===name)?name:gcl254Last();
 for(let a of document.querySelectorAll('#app .gcl75-guide a[href^="#courses/"]')){
  a.href='#courses/'+encodeURIComponent(target)+(isCra?'~study~0~0~3':'~study~0~5~3');
 }
}
const gcl254After=v38EmbedAfterRender;
v38EmbedAfterRender=function(...args){const result=gcl254After.apply(this,args);gcl254Connect();return result};
document.addEventListener('change',event=>{
 if(event.target.matches('#cra-role,#v30-q-role,#v31-demo-role,#v31-mock-role'))gcl254Connect()
});
