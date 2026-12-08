/* V42–45 course workspace. Use lesson-specific teaching notes; reading and evidence are separate. */
const gclLearningKey='gcl-learning-v42';
let gclLearning=v40LoadLocal(gclLearningKey,{lessons:{},last:{},milestones:{}});
function gclRecord(key){return gclLearning.lessons?.[key]||{}}
function gclSave(key,patch){gclLearning.lessons ||= {};gclLearning.lessons[key]={...gclRecord(key),...patch,updated:Date.now()};v40SaveLocal(gclLearningKey,gclLearning)}
function gclStore(){v40SaveLocal(gclLearningKey,gclLearning)}
function gclStatus(key){const r=gclRecord(key);return r.reviewed&&r.evidence?'★':v40IsRead(key)?'✓':r.visited?'◐':'○'}
function gclStateLabel(key){return ({'★':'实作自检完成','✓':'已阅读','◐':'学习中','○':'未开始'})[gclStatus(key)]}
function gclPlain(s){
 return String(s||'').trim().replace(/本节(?:课程)?(?:以|交付|产出)[^。]+。?/g,'').replace(/本课(?:形成|产出)[^。]+。?/g,'').replace(/在实际项目中，/g,'').replace(/具体方法：/g,'').replace(/确保能够/g,'确保').replace(/进行(?:一次)?核验/g,'核对').replace(/进行(?:一次)?测试/g,'测试').replace(/进行(?:一次)?验证/g,'验证').replace(/进行(?:一次)?分析/g,'分析').replace(/进行(?:一次)?制作/g,'制作').replace(/可核验/g,'可检查').replace(/可复现/g,'可重现').replace(/并非单纯/g,'并非').replace(/。{2,}/g,'。').trim()
}
function gclParas(s){return gclPlain(s).split(/(?<=[。！？])\s*|[；;]/).map(x=>x.trim()).filter(Boolean).map(x=>'<p>'+esc(x)+'</p>').join('')}
function gclList(s){return '<ul class="gcl-list">'+gclPlain(s).split(/(?<=[。！？])\s*|[；;]/).filter(x=>x.trim()).map(x=>'<li>'+esc(x.trim())+'</li>').join('')+'</ul>'}
function gclTopic(it,m,t,stage,p){
 const scope=stage==='公共基础'?'公共基础':stage==='专业基础'?t?.group:t?.name;
 const exact=it.theme+' '+it.output, flow=['输入条件',it.theme,it.output,'检查结果'];
 // Module/role mappings override loose keywords; other lessons use the authored, exact lesson note.
 if(scope==='关卡策划'||scope==='地编')flow.splice(0,4,'入口与目标','节点/通路','行走与触发','试玩记录');
 if(scope==='游戏UI/UX')flow.splice(0,4,'用户任务','信息与状态','界面/交互方案','可用性测试');
 if(scope==='项目管理')flow.splice(0,4,'需求与资源','任务与负责人','依赖/进度','评审与调整');
 if(scope==='角色原画'||scope==='场景原画')flow.splice(0,4,'设计简报','参考与构思','迭代设计','制作交接');
 if(/核心循环|系统循环|资源流/.test(exact)&&scope==='系统策划')flow.splice(0,4,'玩家目标','行动/消耗','结果/产出','下一次选择');
 const rules=[
  [/核心循环|系统循环|反馈回路|资源流|因果回路|涌现/,'系统循环与因果关系'],
  [/GDD|策划案|功能规格|需求文档|设计文档|交接文档/,'可执行需求与交付规格'],
  [/状态机|规则决策|状态迁移|状态转换/,'规则、状态与边界'],
  [/垂直切片|里程碑|预制作/,'生产阶段与项目范围'],
  [/关键路径|任务依赖|风险清单|排期|看板/,'生产计划与依赖管理'],
  [/概率|权重|保底/,'概率、期望与波动'],
  [/伤害公式|攻击属性|DPS|TTK|减伤/,'战斗数值模型'],
  [/经济系统|资源库存|产耗|货币|通胀/,'游戏经济与资源库存'],
  [/成长曲线|经验曲线|升级门槛/,'成长目标与参数关系'],
  [/打击感|攻击时序|前摇|后摇|有效窗|连招/,'动作阶段与命中反馈'],
  [/3C|移动手感|游戏感|加速度|制动/,'输入、运动与游戏感'],
  [/寻路|敌人AI|敌人行为|行为树|导航网格/,'敌人行为与空间约束'],
  [/关卡白盒|关卡布局|关卡动线|关卡空间|关卡路径/,'白盒、路径与可读性'],
  [/A\/B测试|盲测|原型验证|试玩验证/,'原型验证与观察证据']
 ];
 const allowed={
  '系统循环与因果关系':['系统策划','策划','公共基础','数值策划'],
  '可执行需求与交付规格':['系统策划','策划','公共基础','项目管理','技术策划','游戏UI/UX','任务策划','战斗策划','关卡策划'],
  '规则、状态与边界':['系统策划','策划','公共基础','任务策划','战斗策划','技术策划','客户端开发','游戏UI/UX','服务端开发'],
  '生产阶段与项目范围':['项目管理','公共基础','策划','制作'],
  '生产计划与依赖管理':['项目管理','公共基础','制作'],
  '概率、期望与波动':['数值策划','系统策划','策划','游戏数据分析'],
  '战斗数值模型':['数值策划','战斗策划','策划'],
  '游戏经济与资源库存':['系统策划','数值策划','策划'],
  '成长目标与参数关系':['数值策划','系统策划','策划'],
  '动作阶段与命中反馈':['战斗策划','数值策划','策划','动画','客户端开发','公共基础'],
  '输入、运动与游戏感':['战斗策划','关卡策划','策划','公共基础','客户端开发'],
  '敌人行为与空间约束':['关卡策划','战斗策划','客户端开发','技术策划','策划'],
  '白盒、路径与可读性':['关卡策划','地编','策划','公共基础','3D场景/道具'],
  '原型验证与观察证据':['策划','公共基础','系统策划','关卡策划','游戏UI/UX','游戏数据分析']
 };
 const hit=rules.find(([re,name])=>re.test(it.theme)&&allowed[name]?.includes(scope));
 const support=hit?v40Topics.find(x=>x.title===hit[1]):null;
 return {title:it.theme,principle:p.v14?.concept||p.intro,example:p.v14?.demonstration||p.feature,warning:'',steps:p.feature||'',graph:flow,support}
}
function gclConcepts(it,m,t,stage,p){
 const text=[it.theme,it.output,p.v14?.concept,p.v18?.principle].join(" ");
 const terms=[...v11TermsFor(it,m,t,stage,p),...v30TitleMatches(text,t?.name).map(x=>x.term)];
 const unique=[...new Map(terms.filter(Boolean).map(x=>[x.zh,x])).values()];
 const matched=unique.filter(x=>text.includes(x.zh)||(x.en&&x.en.length>2&&text.toLowerCase().includes(x.en.toLowerCase())));
 return matched.length?'<h3>重点概念</h3>'+matched.slice(0,6).map((x,i)=>'<details class="gcl-term" '+(i===0?'open':'')+'><summary>'+esc(x.zh)+' <small>'+esc(x.en||'')+'</small></summary>'+gclParas(x.definition)+'<p><b>实例：</b>'+esc(x.example||'')+'</p></details>').join(''):''
}
const gclOldFormula=v40FormulaHtml;
// Only formulas triggered by the lesson title/deliverable, not the whole module.
v40FormulaHtml=function(it,m,t,stage){return gclOldFormula(it,{...m,name:''},t,stage)};
function gclTabButton(i,n){return '<button type="button" data-gcl-tab="'+i+'" role="tab" aria-controls="gcl-pane-'+i+'" aria-selected="'+(i===0)+'">'+n+'</button>'}
function gclTabPane(i,body){return '<section id="gcl-pane-'+i+'" class="gcl-pane" role="tabpanel" '+(i?'hidden':'')+'>'+body+'</section>'}
function gclSourceRows(it,m,t,stage,p,topic){
 const all=v40Sources(it,m,t,stage,p,topic),text=it.theme+' '+it.output,scope=stage==='公共基础'?'公共基础':stage==='专业基础'?t?.group:t?.name;
 const notes=all.filter(x=>!x.quote&&x.type?.includes('书籍')&&(!p.v18?.keys||x.location===p.v18.loc));
 const precise=v40BookQuotes.filter(q=>q.match.test(it.theme)&&(!(q.title.includes('游戏UI'))||scope==='游戏UI/UX')&&(!(q.title.includes('Level Design Book'))||['关卡策划','地编'].includes(scope))).slice(0,1).map(q=>({...q,type:'书籍／文章原文短引'}));
 const source=v14Sources[p.v14?.source];
 const primary=source?[{title:source[0],location:p.bookReading||p.v14?.reading,note:'本课方法来源',type:'书籍与技术资料',url:source[2]||''}]:[];
 const picked=[...precise,...primary,...notes];const used=new Set();
 return v40SourceCards(picked.filter(x=>x.title&&!used.has(x.title)&&(used.add(x.title),true)))
}
function gclPractical(it,m,t,stage,p,topic,key){
 const checks=gclPlain(p.criterion).replace(/^本课请完成「[^」]+」[；;，。]?/,'').split(/[；;。]/).map(x=>x.trim()).filter(Boolean),r=gclRecord(key);
 return '<h3>实践作业</h3><div class="gcl-assignment"><h4>'+esc(it.output)+'</h4>'+gclList(p.work)+'<h4>提交形式</h4>'+gclList(p.format)+'<h4>验收清单</h4>'+checks.map((x,i)=>'<label class="gcl-check"><input type="checkbox" data-gcl-rubric="'+i+'" '+(r.rubric?.[i]?'checked':'')+'><span>'+esc(x)+'</span></label>').join('')+'<details><summary>源文件与验证记录要求</summary>'+gclParas(p.evidence)+'</details></div>'+
 '<details class="gcl-artifacts"><summary>编辑、预览与下载课堂模板</summary>'+v40TemplateHtml(it,m,t,stage,p,key)+v40FlowHtml(it,m,t,stage,p,topic,key)+'<div class="v40-example-slot"></div></details>'+
 '<div class="gcl-evidence"><h4>我的实践记录</h4><label>源文件位置 / 作品链接 / 测试结果<textarea data-gcl-evidence rows="3" placeholder="填写文件名、运行结果及修改记录（仅保存在本机）">'+esc(r.evidence||'')+'</textarea></label><button type="button" data-gcl-verify>保存并完成自检</button><p data-gcl-feedback role="status">'+(r.reviewed?'已完成自检；不等于教师评分。':'验收项全部勾选，并填写实践证据后可完成自检。')+'</p></div>'
}
function gclObjectiveQuiz(it,p,key){
 const title=it.theme,table=[
 [/命中.*暴击|暴击.*命中/,'命中率80%，命中后暴击率25%。一次攻击成为暴击的概率是多少？',['25%','20%','80%'],1,'0.8 × 0.25 = 0.2。未命中20%，普通命中60%，暴击20%。'],
 [/关键路径|任务依赖/,'A、B能并行，分别用2天和3天。C须待二者结束，再用4天。最早何时完成？',['第9天','第6天','第7天'],2,'C须等待较慢的B，max(2,3)+4=7天。'],
 [/核心循环|玩家交互循环/,'探索拿到素材，下一步怎样让循环仍有选择？',['无限送素材且无需消耗','消耗素材修复设备，解锁新探索目标','进入一个不影响后续行动的装饰菜单'],1,'循环不仅要求反馈，还要使结果改变下一轮选择。'],
 [/状态机|状态迁移/,'领取奖励后重复触发同一事件，怎样避免重复发放？',['界面隐藏按钮即可','每帧重发一次','校验已领取状态并拒绝重复结算'],2,'状态与结算规则属于业务事实，不能只依靠界面。'],
 [/白盒|Blockout/i,'开始制作关卡白盒时，应先验证什么？',['几何、尺度、路线、交互是否满足目标','高精度材质细节','完整最终美术资源'],0,'白盒主要验证空间与玩法；正式材质适合晚些投入。'],
 [/留存率|次日留存|转化率/,'某日100名新增玩家中，有60名次日回访。该队列次日留存是多少？',['40%','60%','160%'],1,'同一新增队列的回访人数除以起始人数。'],
 [/权重|掉落概率/,'两项奖励权重分别为3和1。第一项被选中的概率是多少？',['33.3%','50%','75%'],2,'3/(3+1)=75%，权重不是百分数。'],
 [/游戏感|移动手感|制动/,'想知道制动参数是否影响停止距离，应怎样对照？',['同时换场景、速度和减速度','保持场景和初速，只调整减速度','只比较特效是否亮眼'],1,'控制其他变量，才容易判断制动改动与停距的关系。']
 ];
 const q=table.find(r=>r[0].test(title));if(!q)return '';
 return '<section class="gcl-quiz"><h3>知识测验</h3><p>'+esc(q[1])+'</p>'+q[2].map((a,i)=>'<label class="gcl-check"><input type="radio" name="gcl-objective" data-gcl-objective="'+i+'" '+(gclRecord(key).choice===i?'checked':'')+'><span>'+esc(a)+'</span></label>').join('')+'<button data-gcl-quiz-submit>检查答案</button><p data-gcl-quiz-result role="status"></p><template data-gcl-quiz-key>'+esc(JSON.stringify([q[3],q[4]]))+'</template></section>'
}
function gclQuiz(it,p,key){
 // A retrieval prompt uses the exact note as feedback; do not pretend to automatically grade design judgement.
 const r=gclRecord(key);
 return gclObjectiveQuiz(it,p,key)+'<section class="gcl-quiz"><h3>回忆与自测</h3><label>不看讲义，说明「'+esc(it.theme)+'」需要解决的核心问题，以及如何检验结果。<textarea rows="3" data-gcl-quiz placeholder="先写自己的判断">'+esc(r.answer||'')+'</textarea></label><details><summary>核对要点与参考答案</summary>'+gclParas(p.v14?.concept||p.intro)+'<h4>如何检查</h4>'+gclParas(p.criterion)+'</details><label class="gcl-check"><input type="checkbox" data-gcl-recall '+(r.recalled?'checked':'')+'>我已对照并修订答案</label></section>'
}
v40CurrentHtml=function(it,m,t,s,mi,li){
 const stage=v38StageKeys[s],role=s===0?null:t,p=v8Plan(it,m,role,stage),topic=gclTopic(it,m,role,stage,p),key=v40LessonKey(t,s,mi,li),r=gclRecord(key);
 const prior=li?m.items[li-1]:mi?v38Modules(t,s)[mi-1].items.at(-1):null;const following=m.items[li+1]||v38Modules(t,s)[mi+1]?.items[0];
 const concept=p.v14?.concept||p.intro; const method=p.v18?.principle||''; const operation=p.v18?.operation||''; const support=topic.support;
 const demo=p.v14?.demonstration||p.feature;
 const sources=gclSourceRows(it,m,role,stage,p,topic);
 const header='<div class="v40-lesson-head"><div class="v40-breadcrumb">'+esc(v38Stages[s])+' / '+esc(m.name)+'</div><h2>'+v11BilingualTitle(it.theme,role?.name)+'</h2><div class="gcl-meta"><span class="gcl-output"><b>本课交付</b> '+esc(it.output)+'</span><span data-gcl-state>'+gclStateLabel(key)+'</span><button type="button" class="secondary" data-gcl-bookmark aria-pressed="'+!!r.star+'">'+(r.star?'★ 已收藏':'☆ 收藏')+'</button>'+v40ReadButton(key)+'</div></div>';
 const knowledge='<h3>学习目标</h3><p>本课请完成「'+esc(it.output)+'」。</p>'+(prior?'<p class="gcl-prereq">开始前，如果还不熟悉这个知识，可以先看：<a href="'+esc(v38CourseHref(t.name,s,li?mi:mi-1,li?li-1:v38Modules(t,s)[mi-1].items.length-1))+'">'+esc(prior.theme)+'</a></p>':'')+
 '<h3>知识讲解</h3>'+gclParas(concept)+(method&&method!==concept?gclParas(method):'')+(support?'<div class="gcl-method"><h4>'+esc(support.title)+'</h4>'+gclParas(support.principle)+'<p><b>常见错误：</b>'+esc(gclPlain(support.warning))+'</p></div>':'')+gclConcepts(it,m,role,stage,p)+
 gcl55ClassroomHtml(it,m,t,s,mi,li,p)+v40FormulaHtml(it,m,role,stage)+
 '<p class="gcl-next-action"><button type="button" data-gcl-go="1">进入互动实验 →</button> <button type="button" class="secondary" data-gcl-go="2">查看作业</button></p>';
 const operationGuide='<section class="gcl-operation-guide" aria-label="案例与操作"><h4>案例与操作</h4><p class="gcl-example-name">'+esc(p.v14?.case||m.name)+'</p>'+gclParas(demo)+(operation&&operation!==demo?gclParas(operation):'')+(support?'<p><b>例：</b>'+esc(gclPlain(support.example))+'</p>':'')+(p.feature&&!demo.includes(p.feature)?'<p><b>工具功能：</b>'+esc(gclPlain(p.feature))+'</p>':'')+'</section>';
 const lab='<h3>互动实验</h3>'+operationGuide+'<div class="v40-interactivity-destination"></div>'+gclQuiz(it,p,key);
 const refs='<h3>阅读与参考资料</h3>'+sources+'<details class="gcl-reference-details"><summary>更多课程资料、视频与工具手册</summary><div class="v40-reference-slot"></div></details>';
 return {p,topic,key,html:header+'<div class="gcl-tabs" role="tablist" aria-label="课时内容">'+['知识讲解','互动实验','实践作业','参考资料'].map((n,i)=>gclTabButton(i,n)).join('')+'</div>'+gclTabPane(0,knowledge)+gclTabPane(1,lab)+gclTabPane(2,gclPractical(it,m,role,stage,p,topic,key)+(s===2?'<section class="gcl-workflow"><h4>项目中的位置</h4>'+(prior?'<p>上一步：'+esc(prior.output)+'</p>':'')+'<p>本步：'+esc(it.output)+'</p>'+(following?'<p>下一步：'+esc(following.output)+'</p>':'<p>进入就业实战：<a href="'+esc(v38ProjectHref(t.name))+'">完成本岗作品项目</a></p>')+'</section>':''))+gclTabPane(3,refs)+
 '<details class="gcl-notes"><summary>我的课时笔记</summary><textarea data-gcl-note rows="4" placeholder="记下你遇到的问题、试过的方法，以及还想验证的地方。">'+esc(r.note||'')+'</textarea><small>自动保存至本机</small></details><div class="gcl-footer"><button class="secondary" data-gcl-prev>← 上一课</button>'+v40ReadButton(key)+'<button data-gcl-next>下一课 →</button></div>'}
}
const gclMountBase=v40MountLecture;
v40MountLecture=function(main,t,s,mi,li,lab=''){
 const key=v40LessonKey(t,s,mi,li),old=gclRecord(key);
 gclSave(key,{visited:true,title:v38Modules(t,s)[mi].items[li].theme,role:t.name,s,mi,li});gclLearning.last ||= {};gclLearning.last[t.name+'|'+s]={mi,li};gclLearning.recent={role:t.name,s,mi,li};gclStore();
 const lesson=gclMountBase(main,t,s,mi,li,lab);
 const tabs=[...lesson.querySelectorAll('[data-gcl-tab]')],panes=[...lesson.querySelectorAll('.gcl-pane')];
 function setTab(i){tabs.forEach((b,j)=>b.setAttribute('aria-selected',String(i===j)));panes.forEach((p,j)=>p.hidden=i!==j);gclSave(key,{tab:i})}
 tabs.forEach((b,i)=>b.onclick=()=>setTab(i));lesson.querySelectorAll('[data-gcl-go]').forEach(b=>b.onclick=()=>setTab(+b.dataset.gclGo));
 // Legacy links to embedded activities now open the visible activity tab first.
 lesson.querySelectorAll('a[href^="#"]').forEach(a=>{if(v38ActivityRoute(a.getAttribute('href')))a.addEventListener('click',()=>setTab(1),true)});
 const star=lesson.querySelector('[data-gcl-bookmark]');star.onclick=()=>{const yes=!gclRecord(key).star;gclSave(key,{star:yes});star.textContent=yes?'★ 已收藏':'☆ 收藏';star.setAttribute('aria-pressed',String(yes))};
 const refresh=()=>{lesson.querySelector('[data-gcl-state]').textContent=gclStateLabel(key);const a=[...document.querySelectorAll('#v38-catalog-list [data-v40-key]')].find(x=>x.dataset.v40Key===key);if(a){const x=a.querySelector('.v40-read-indicator');x.textContent=gclStatus(key);x.title=gclStateLabel(key);x.setAttribute('aria-label',x.title);x.classList.toggle('done',v40IsRead(key)||gclStatus(key)==='★')}};
 const invalidate=()=>{if(gclRecord(key).reviewed){gclSave(key,{reviewed:false});const feedback=lesson.querySelector('[data-gcl-feedback]');if(feedback)feedback.textContent='记录已修改，请再次自检。';refresh()}};
 for(const [sel,prop] of [['[data-gcl-note]','note'],['[data-gcl-quiz]','answer'],['[data-gcl-evidence]','evidence']]){const x=lesson.querySelector(sel);if(!x)continue;x.oninput=()=>{gclSave(key,{[prop]:x.value});if(prop==='evidence')invalidate()}}
 lesson.querySelector('[data-gcl-recall]').onchange=e=>gclSave(key,{recalled:e.target.checked});
 const q=lesson.querySelector('[data-gcl-quiz-submit]');if(q){q.onclick=()=>{let selected=lesson.querySelector('[data-gcl-objective]:checked'),out=lesson.querySelector('[data-gcl-quiz-result]');if(!selected){out.textContent='先选择一个答案。';return}let [correct,explain]=JSON.parse(lesson.querySelector('[data-gcl-quiz-key]').content.textContent.trim()),choice=+selected.dataset.gclObjective,ok=choice===correct;gclSave(key,{choice,quizCorrect:ok,quizAttempts:(gclRecord(key).quizAttempts||0)+1});out.textContent=(ok?'正确。':'不正确，可以重试。')+explain}}
 const checks=[...lesson.querySelectorAll('[data-gcl-rubric]')];checks.forEach((el,i)=>el.onchange=()=>{gclSave(key,{rubric:checks.map(x=>x.checked)});invalidate()});
 const verify=lesson.querySelector('[data-gcl-verify]');if(verify)verify.onclick=()=>{const ok=checks.every(x=>x.checked)&&Boolean(gclRecord(key).evidence?.trim());gclSave(key,{reviewed:ok});lesson.querySelector('[data-gcl-feedback]').textContent=ok?'自检已完成。证据仍需教师或同伴评审。':'请勾选验收项并填写实际作品或验证记录。';refresh()};
 lesson.querySelectorAll('[data-v40-read]').forEach(b=>{const cb=b.onclick;b.onclick=()=>{cb();refresh()}});
 const ms=v38Modules(t,s);const prev=li?[mi,li-1]:mi?[mi-1,ms[mi-1].items.length-1]:null,next=li+1<ms[mi].items.length?[mi,li+1]:mi+1<ms.length?[mi+1,0]:null;
 for(const [sel,pos] of [['[data-gcl-prev]',prev],['[data-gcl-next]',next]]){const b=lesson.querySelector(sel);b.disabled=!pos;b.onclick=()=>{if(pos)location.hash=v38CourseHref(t.name,s,...pos)}}
 const artifacts=lesson.querySelector('.gcl-artifacts');if(!artifacts.querySelector('[data-v40-template],[data-v40-flow],.v40-doc-example'))artifacts.remove();
 // Remove exact duplicate links in the supporting reference area; leave explanatory material intact.
 const ref=lesson.querySelector('.v40-reference-slot'),seen=new Set();
 if(ref)for(const a of ref.querySelectorAll('a[href^="http"]')){const href=a.getAttribute('href');if(seen.has(href)){a.replaceWith(document.createTextNode(a.textContent.replace(/↗/g,'')))}else seen.add(href)}
 setTab(lab?1:old.tab??0);refresh();return lesson
};
const gclCatalogBase=v40Catalog;
v40Catalog=function(t,s,mi,li){return gclCatalogBase(t,s,mi,li).replace(/data-v40-key="([^"]+)"[\s\S]*?<span class="v40-read-indicator ([^"]*)" title="[^"]*" aria-label="[^"]*">[^<]*<\/span>/g,(whole,key)=>whole.replace(/<span class="v40-read-indicator[^>]+>[^<]*<\/span>/,'<span class="v40-read-indicator '+(['✓','★'].includes(gclStatus(key))?'done':'')+'" title="'+gclStateLabel(key)+'" aria-label="'+gclStateLabel(key)+'">'+gclStatus(key)+'</span>'))}
function gclRouteRows(t){return [0,1,2].flatMap(s=>v38Modules(t,s).flatMap((m,mi)=>m.items.map((it,li)=>({s,mi,li,it,m,key:v40LessonKey(t,s,mi,li),href:v38CourseHref(t.name,s,mi,li)}))))}
function gclProgress(t){const rows=gclRouteRows(t);return {rows,read:rows.filter(x=>v40IsRead(x.key)).length,reviewed:rows.filter(x=>gclStatus(x.key)==='★').length}}
function gclDashboard(t){
 const {rows,read,reviewed}=gclProgress(t),recent=gclLearning.recent, resume=recent?.role===t.name?v38CourseHref(t.name,recent.s,recent.mi,recent.li):rows.find(x=>!v40IsRead(x.key))?.href;
 return '<div class="gcl-dashboard"><div><b>'+read+'/'+rows.length+'</b> 已阅读 <span>·</span> <b>'+reviewed+'</b> 实作自检</div>'+(resume?'<a class="gcl-resume" href="'+esc(resume)+'">继续学习 →</a>':'')+'<button type="button" class="secondary" id="gcl-my-learning">学习记录</button><button type="button" class="secondary" id="gcl-search-toggle">搜索课时</button></div><div id="gcl-tools" hidden></div>'
}
function gclSkillTree(t,rows){
 return '<section class="gcl-skills"><h4>岗位能力学习地图</h4><p>从岗位能力出发查找课程。学完后用自己的实际作品重新评估 CRA。</p>'+craDims.map((d,i)=>{const matches=rows.filter(x=>cra31Patterns[i].test(x.it.theme+' '+x.it.output+' '+x.m.name));const complete=matches.filter(x=>gclStatus(x.key)==='★').length,next=matches.find(x=>gclStatus(x.key)!=='★');return '<details><summary>'+esc(d.name)+' · '+complete+'/'+matches.length+' 已自检</summary>'+(matches.length?'<ul>'+matches.map(x=>'<li><a href="'+esc(x.href)+'">'+esc(x.it.theme)+'</a> '+gclStatus(x.key)+'</li>').join('')+'</ul>':'<p>暂无明确关联课时，查看<a href="#cra/'+encodeURIComponent(t.name)+'"> CRA 岗位建议</a>。</p>')+(next?'<p>下一步：<a href="'+esc(next.href)+'">'+esc(next.it.theme)+'</a></p>':'')+'</details>'}).join('')+'</section>'
}
function gclBindDashboard(t){
 let host=$('#gcl-tools');if(!host)return;
 const {rows}=gclProgress(t);
 function display(kind){
 host.hidden=false;
 host.innerHTML=kind==='search'?'<label>搜索本岗位课时<input id="gcl-search" placeholder="输入课时、知识点、产出或软件"></label><div id="gcl-results"></div>':'<div class="gcl-record-head"><h3>我的学习记录</h3><button class="secondary" id="gcl-export">导出记录</button><label class="gcl-import">导入记录<input type="file" id="gcl-import" accept=".json,application/json"></label></div><p>读完和做完是两件事，请分别记录。学习记录保存在当前浏览器，不会上传。</p><h4>收藏与笔记</h4><div id="gcl-results"></div>'+gclSkillTree(t,rows)+'<h4>岗位专项 · 项目阶段</h4><p><b>作品目标：</b>'+esc(t.project.brief)+'</p><div class="gcl-milestones">'+v38Modules(t,2).map((m,mi)=>{const group=rows.filter(x=>x.s===2&&x.mi===mi),done=group.filter(x=>gclStatus(x.key)==='★').length;return '<article><h5>'+esc(m.name)+'</h5><p>实作自检 '+done+'/'+group.length+'</p><ul>'+group.map(x=>'<li><a href="'+esc(x.href)+'">'+esc(x.it.output)+'</a> '+gclStatus(x.key)+'</li>').join('')+'</ul></article>'}).join('')+'</div><a href="'+esc(v38ProjectHref(t.name))+'">进入完整就业实战项目 →</a>';
 const result=$('#gcl-results');
 let page=1;const draw=(q,requested=1)=>{page=requested;let words=q.toLowerCase().trim().split(/\s+/).filter(Boolean),selected=kind==='search'?rows.filter(x=>words.every(w=>(x.it.theme+' '+x.it.output+' '+x.m.name+' '+x.m.software).toLowerCase().includes(w))):rows.filter(x=>gclRecord(x.key).star||gclRecord(x.key).note||gclRecord(x.key).evidence);result.innerHTML=selected.length?selected.slice((page-1)*40,page*40).map(x=>'<article><a href="'+esc(x.href)+'">'+esc(x.it.theme)+'</a> <small>'+esc(v38Stages[x.s]+' · '+x.m.name)+' · '+gclStatus(x.key)+'</small>'+(kind==='records'&&gclRecord(x.key).note?'<p>'+esc(gclRecord(x.key).note)+'</p>':'')+(kind==='records'&&gclRecord(x.key).evidence?'<p>证据：'+esc(gclRecord(x.key).evidence)+'</p>':'')+'</article>').join('')+(selected.length>40?'<div class="gcl-pagination">'+Array.from({length:Math.ceil(selected.length/40)},(_,i)=>'<button type="button" class="secondary" data-gcl-page="'+(i+1)+'" aria-current="'+(i+1===page?'page':'false')+'">'+(i+1)+'</button>').join('')+'</div>':''):'<p>没有匹配记录。</p>';result.querySelectorAll('[data-gcl-page]').forEach(b=>b.onclick=()=>draw(q,+b.dataset.gclPage))};
 if(kind==='search'){$('#gcl-search').oninput=e=>draw(e.target.value);$('#gcl-search').focus();draw('')}else{draw('');$('#gcl-export').onclick=()=>v40Download(new Blob([JSON.stringify({format:'gcl-learning-v42',learning:gclLearning,reading:v40ReadState},null,2)],{type:'application/json'}),'GCL-学习记录.json');$('#gcl-import').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;const data=JSON.parse(await file.text());if(data.format!=='gcl-learning-v42'||!data.learning?.lessons||typeof data.reading!=='object')throw Error('文件格式不正确');const valid=new Set(cV2.tracks.flatMap(x=>[...gclRouteRows(x),...gcl45ProjectRows(x)].map(y=>y.key)));for(const [k,v] of Object.entries(data.learning.lessons)){if(valid.has(k)&&v&&typeof v==='object')gclLearning.lessons[k]={...gclRecord(k),...v}}for(const [k,v] of Object.entries(data.reading))if(valid.has(k)&&v===true)v40SetRead(k,true);const stageKeys=new Set(cV2.tracks.flatMap(t=>v38Modules(t,2).map((m,i)=>t.name+'|'+i)));for(const [k,v] of Object.entries(data.learning.milestones||{}))if(stageKeys.has(k)&&v&&typeof v==='object'){gclLearning.milestones ||= {};gclLearning.milestones[k]={...gclLearning.milestones[k],...v}}gclStore();display('records');location.reload()}catch(err){alert('无法导入：'+err.message)}}}
 }
 $('#gcl-my-learning').onclick=()=>display('records');$('#gcl-search-toggle').onclick=()=>display('search')
}
const gclInitBase=v5CourseInit;
v5CourseInit=function(pref=''){
 const p=v38Parse(pref),recent=gclLearning.recent;
 if(!pref&&recent)pref=recent.role+'~study~'+recent.s+'~'+recent.mi+'~'+recent.li;
 else if(p.role&&p.module===undefined){const t=v38RoleBy(p.role),last=t&&gclLearning.last?.[t.name+'|'+p.stage];if(last)pref=t.name+'~study~'+p.stage+'~'+last.mi+'~'+last.li}
 gclInitBase(pref);
 const t=v38Role(),path=$('#v5-course-path');if(path){path.innerHTML=gclDashboard(t);gclBindDashboard(t)}
 const hero=$('#v38-role-hero');hero?.classList.add('gcl-compact-role');
 const box=$('#v5-courses');if(box&&!box.dataset.gclListener){box.dataset.gclListener='1';box.addEventListener('click',e=>{if(e.target.closest('[data-v40-read],[data-gcl-verify]')){const h=path.querySelector('.gcl-dashboard>div'),p=gclProgress(t);if(h)h.innerHTML='<b>'+p.read+'/'+p.rows.length+'</b> 已阅读 · <b>'+p.reviewed+'</b> 实作自检'}})}
};
const gclCoursesBase=v5Courses;
v5Courses=function(){return gclCoursesBase().replace('<div class="v38-course-research">','<div hidden class="v38-course-research">').replace('<div class="v38-role-kicker">YOUR CAREER PATH · 先选岗位</div>','')};
// CRA retains self-assessment. Course evidence is displayed separately from the score.
// Keep CRA's domain ranking and prefer relevant exercises without completed evidence.
const gclCraPlanBase=cra31PlanFor;
cra31PlanFor=function(t,i,v,target='junior'){
 const p=gclCraPlanBase(t,i,v,target),rows=cra31Lessons(t);
 const incomplete=x=>gclStatus(v40LessonKey(t,x.stage,x.mi,x.li))!=='★';
 const chosen=[];
 for(const x of p.lessons){if(incomplete(x)){chosen.push(x);continue}const alternatives=rows.filter(y=>y.stage===x.stage&&incomplete(y)&&!chosen.some(z=>z.stage===y.stage&&z.mi===y.mi)&&!p.lessons.some(z=>z.stage===y.stage&&z.mi===y.mi)).sort((a,b)=>cra31LessonRank(b,i,p.level)-cra31LessonRank(a,i,p.level));const candidate=alternatives.find(y=>cra31Patterns[i].test(y.theme+' '+y.output+' '+y.module));chosen.push(candidate||x)}
 p.lessons=chosen.sort((a,b)=>a.stage-b.stage||a.mi-b.mi||a.li-b.li);return p
};
const gclCraInit=v7CraInit;
v7CraInit=function(pref){gclCraInit(pref);const sel=$('#cra-role'),target=$('#cra-target');function draw(){const t=cV2.tracks[+sel.value];if(!t)return;const p=gclProgress(t),remaining=p.rows.filter(x=>x.s===2&&gclStatus(x.key)!=='★');let el=$('#gcl-cra-evidence');if(!el){el=document.createElement('section');el.id='gcl-cra-evidence';target.after(el)}el.innerHTML='<h3>课程学习证据</h3><p>已阅读 '+p.read+'/'+p.rows.length+'；实作自检 '+p.reviewed+'。这些是学习记录，不会代替你的 CRA 自评分。</p>'+(remaining[0]?'<p>下一项未完成专项作业：<a href="'+esc(remaining[0].href)+'">'+esc(remaining[0].it.theme)+'</a></p>':'')};draw();sel.addEventListener('change',draw)};

/* Lesson-specific probability calculator, based on independent conditional hit/crit rolls. */
v40Formulas.unshift({match:/命中.*暴击|暴击.*命中/,name:'命中与条件暴击的结果分布',formula:'P(未命中)=1-h；P(普通命中)=h(1-c)；P(暴击)=hc',vars:'h=命中率；c=命中后的暴击率，二者取0–1。单次圆桌法需要把这三个互斥结果按同样的概率划分区间。',example:'h=0.8，c=0.25：未命中20%，普通命中60%，暴击20%。',fields:[['命中率 h',0.8],['条件暴击率 c',0.25]],calc:a=>a.every(v=>v>=0&&v<=1)?'未命中 '+((1-a[0])*100).toFixed(1)+'%；普通 '+(a[0]*(1-a[1])*100).toFixed(1)+'%；暴击 '+(a[0]*a[1]*100).toFixed(1)+'%':'概率需在0–1之间'});
