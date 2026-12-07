/* V51 lesson review: retain relevant simulations, never imply an old toy is the professional deliverable. */
const gcl51ArchiveEligible=new Set(["lab-006","lab-009","lab-010","lab-011","lab-012","lab-013","lab-016","lab-018","lab-019","lab-020","lab-021","lab-023","lab-026","lab-028","lab-029","lab-030","lab-031","lab-033","lab-034","lab-037","lab-038","lab-039","lab-044","lab-045","lab-046","lab-047","lab-048","lab-054","lab-055","lab-058","lab-062","lab-076","lab-084","lab-095","lab-096","lab-098","lab-107","lab-108","lab-109","lab-112","lab-118","lab-125","lab-128","lab-129","lab-135","lab-136","lab-137","lab-144","lab-145","lab-146","lab-147","lab-151","lab-155","lab-166","lab-167","lab-169","lab-175","lab-178","lab-186","lab-195","lab-196","lab-198","lab-199","lab-201","lab-206","lab-207","lab-210","lab-223","lab-229","lab-230","lab-231","lab-232","lab-237","lab-238","lab-244","lab-245","lab-246","lab-248","lab-253","lab-258","lab-263","lab-264","lab-268","lab-270"]);
const gcl51NativePublic=new Set([5,6,7,8,11,12,13,15,18,19]);
const gcl51LegacySupported={
 'lab-006':'1','lab-009':'2','lab-010':'23','lab-011':'12','lab-012':'1','lab-013':'2','lab-016':'1',
 'lab-020':'023','lab-021':'0123','lab-023':'3','lab-029':'03','lab-030':'12','lab-031':'012',
 'lab-033':'0123','lab-034':'13','lab-037':'0123','lab-038':'0123','lab-039':'123',
 'lab-046':'013','lab-047':'01','lab-048':'123','lab-062':'123','lab-076':'3','lab-084':'123',
 'lab-095':'23','lab-096':'23','lab-098':'012','lab-107':'23','lab-108':'123','lab-109':'23','lab-118':'13',
 'lab-125':'123','lab-128':'013','lab-129':'0123','lab-135':'13','lab-136':'0123','lab-137':'0123',
 'lab-144':'0123','lab-146':'023','lab-147':'013','lab-155':'03','lab-166':'012','lab-167':'0123','lab-169':'2',
 'lab-175':'0123','lab-178':'01','lab-186':'01','lab-195':'13','lab-196':'12','lab-198':'123','lab-199':'03',
 'lab-201':'23','lab-206':'3','lab-207':'02','lab-210':'03','lab-223':'23','lab-229':'1','lab-230':'12',
 'lab-231':'01','lab-232':'123','lab-237':'013','lab-238':'1','lab-244':'123','lab-245':'13','lab-246':'13',
 'lab-248':'023','lab-253':'123','lab-258':'123','lab-264':'3','lab-268':'123','lab-270':'13'
};
const gcl51StudioIndex=new Map(slRecords.map(r=>[r.scope+'|'+r.role+'|'+r.module,r]));
function gcl51LessonInfo(t,s,mi,li,p=null){
 const modules=v38Modules(t,s),m=modules[mi],it=m?.items[li];if(!it)return null;
 const stage=v38StageKeys[s]||'就业实战',key=v40LessonKey(t,s,mi,li),scope=s===0?'公共基础':s===1?t.group:t.name;
 p=p||v8Plan(it,m,s===0?null:t,stage);let previous=li?m.items[li-1]:mi?modules[mi-1].items.at(-1):null,following=m.items[li+1]||modules[mi+1]?.items[0],pm=li?mi:mi-1,pl=li?li-1:modules[mi-1]?.items.length-1;
 let priorStage=s;if(!previous&&(s===2||s===3)){priorStage=s-1;let pmList=v38Modules(t,priorStage);pm=pmList.length-1;pl=pmList[pm]?.items.length-1;previous=pmList[pm]?.items[pl]||null;}
 let id=s===0?'public-'+String(mi*4+li+1).padStart(2,'0'):s===3?'project':gcl51StudioIndex.get(stage+'|'+scope+'|'+m.name)?.id;
 let special=s===2&&(gcl48Defs[id]||gcl46Catalog[id]),status=special?'workbench':id==='lab-001'?'document':s===0&&gcl51NativePublic.has(mi*4+li+1)?'native':s===3?'project':(gcl51LegacySupported[id]||'').includes(String(li))?'native':'worksheet';
 const starter=s===3?{input:'使用本岗位同一项目的已有成品、过程材料与实际源文件：'+gcl47RoleFocus[t.name]?.[0]+'。若缺文件，在本阶段先完成最小样件，不要填虚构结果。',prepare:t.project.acceptance}:gcl51Starters[id];
 return {t,s,mi,li,m,it,p,key,id,scope,stage,status,starter,previous,following,priorStage,prevHref:previous?(priorStage===3?v38ProjectHref(t.name,pm,pl):v38CourseHref(t.name,priorStage,pm,pl)):'',nextHref:following?(s===3?v38ProjectHref(t.name,li===m.items.length-1?mi+1:mi,li===m.items.length-1?0:li+1):v38CourseHref(t.name,s,li===m.items.length-1?mi+1:mi,li===m.items.length-1?0:li+1)):'',pm,pl}
}
function gcl51Family(x){
 const a=x.it.theme+' '+x.it.output;
 if(/答辩|交付|作品集|复盘|打包|归档|评审/.test(a))return 'handoff';
 if(/测试|检查|校验|核验|排查|故障|错误|验证|回归|诊断|盲测|缺陷|异常|验收/.test(a))return 'test';
 if(/曲线|概率|数值|指标|经济|预算|成本|计算|统计|数据分析|留存|漏斗|性能|估时|帧耗|期望|面数/.test(a)&&!/曲线编辑|曲线运动|动画曲线/.test(a))return 'measure';
 if(/流程图|状态机|状态图|关系图|依赖|接口|规则|事件|配置契约|任务结构|系统架构|循环图/.test(a))return 'flow';
 if(/参考|拆解|分析|定位|选择|评估|对比|设定目标|明确目标|识别|提炼|提取|归纳|分类|观察|技能差距|能力雷达|岗位需求/.test(a))return 'analysis';
 if(/文档|清单|计划|简报|规格|需求|表格|方案|设计表/.test(a)||/表|卡|矩阵|报告|记录|说明|字典|计划|对照|图$/.test(x.it.output)&&!/草图|色稿|模型|贴图|光照图|烘焙图|UV图|线框图|三视图/.test(x.it.output))return 'design';
 return 'production'
}
const gcl51Fields={
 analysis:{labels:['观察对象／原文或画面位置','看到的实际行为或特征','判断依据（不是猜测）','设计取舍或下一步'],example:'先填可核对的对象及位置，再写实际观察；最后说明由哪条证据得出结论。'},
 flow:{labels:['开始条件／输入','执行动作或连接','预期输出、状态或反馈','异常条件及处理'],example:'至少一条正常路径、一条边界或异常路径。节点名和条件应具体；箭头表示事件、数据或依赖，不仅是顺序。'},
 measure:{labels:['变量／初始值与单位','计算、工具或采样方法','实际计算或测量结果','对照、边界与解释'],example:'记录同一前提下的真实输入和结果，注明公式或实际测量工具，不能只填“正常”。'},
 test:{labels:['测试对象／版本与前置条件','操作步骤及预期结果','实际结果与证据位置','结论：通过／失败／未测及原因'],example:'至少两条不同测试条件。未运行就写未测，不把预期结果当实测。'},
 handoff:{labels:['交付文件或功能','版本、接收岗位及运行入口','核验方式与实际结果','缺项、限制或接收人反馈'],example:'用实际文件和运行检查说明交付状态；没有完成的材料标缺失而不是打勾。'},
 design:{labels:['需求、对象或约束来源','方案或规则（具体字段）','可验证结果／交付内容','取舍理由、边界或验收'],example:'从原始约束写出可执行方案，再指出哪条规则、文件或画面可以验证。'},
 production:{labels:['源文件、对象与版本','实际使用的工具功能与操作','实际产物／证据文件位置','检查结果及下一步修改'],example:'至少记录两个制作步骤或两种方案；在专业软件中操作，真实保存过程、文件或录屏。'}
};
function gcl51Rubric(x){
 const p=x.p;if(p._gcl51Rubric)return p._gcl51Rubric;const raw=String(p.criterion||'').split(/[；;。]/).map(a=>a.trim()).filter(Boolean);
 const specific=raw.filter(a=>!/^完成「/.test(a)&&!/^清晰呈现.+过程、关键结果|^结构完整、依据明确|^能追溯到对应任务|^具备可复现的最小操作|^记录测试前提、操作、预期|^标明同一问题的修改前后|^节点、边与条件标注明确|^展示核心功能/.test(a));
 const criteria=gcl51Family(x),fallback={
 analysis:'至少记录两个具体观察点，标出原始材料位置；每项判断都有对应证据。',
 flow:'每条路径标清起始条件、执行动作、输出状态；至少验证正常路径与一个异常或边界。',
 measure:'记录实际输入、单位、计算过程或测量工具以及结果；给出一条对照或边界记录。',
 test:'记录版本、前置、执行步骤、预期与实际；至少两种条件，未测不得标通过。',
 handoff:'逐项列文件名、版本、接收方及复现步骤；缺项有记录，能找到实际文件或运行证据。',
 design:'写清需求来源、具体规则/约束与验收条件，至少一个可复核的设计决定。',
 production:'保存专业工具源文件或可运行工程，记录两处实际制作操作、结果和一项检查依据。'
 }[criteria];
 return [...new Set([...specific,...fallback.split(/[；。]/).filter(Boolean)])].join('；')+'。'
}
function gcl51JdCards(t){
 let all=researchJobs().filter(j=>detailedJob(j)&&j.roleIds?.some(id=>t.roleIds.includes(id))&&j.url?.startsWith('https://')),list=all.filter(j=>{try{return roleMatch(j,t)}catch{return false}});if(list.length<2)list=all;
 const out=[],co=new Set();for(const j of list){if(out.length>=3)break;if(co.has(j.company))continue;co.add(j.company);out.push(j)}
 if(out.length<2)for(const j of list)if(!out.includes(j)&&out.length<3)out.push(j);
 return '<div class="gcl51-jd-cards">'+(out.length?out.map(j=>'<article><strong>'+esc(j.company+' · '+j.role)+'</strong><p>站内职责摘要：'+esc(j.description||'原文另见来源')+'</p><p>站内任职要求摘要：'+esc(j.requirements||'原文另见来源')+'</p><small>归档 '+esc(j.checkedAt||j.publishedAt||'日期未注明')+' · 不保证仍在招</small> <a href="'+esc(j.url)+'" target="_blank" rel="noopener">打开招聘原始链接 ↗</a></article>').join(''):'<p>暂无该方向可核对的详细样本。请在招聘JD按企业和岗位筛选一条实际记录，不要用虚构原文。</p>')+'<a href="#jd">打开招聘JD，补充其他企业 ↗</a></div>'
}
function gcl51PriorHtml(x){if(!x.previous){let q=gcl47Get(x.t);return '<p>本阶段第一课：项目「'+esc(q.title)+'」。先核对项目范围和下面的起始材料。</p>'}
 let a=x.priorStage>=1?gcl47Get(x.t).artifacts?.[[x.priorStage,x.pm,x.pl].join('.')]||gclRecord(v40LessonKey(x.t,x.priorStage,x.pm,x.pl)):gclRecord(v40LessonKey(x.t,x.priorStage,x.pm,x.pl)),has=!!(a?.date||a?.evidence||a?.reviewed||a?.files?.length);
 return '<p><a href="'+esc(x.prevHref)+'">'+esc(x.previous.output)+' ↗</a> '+(has?'<span class="gcl51-pill">本机有记录</span>':'<span class="gcl51-pill pending">尚无本机证据</span>')+(a?.source?'<small>文件/位置：'+esc(a.source)+'</small>':'')+'</p>'
}
function gcl51SourceHtml(x,kind='source'){
 let starter=x.starter;if(!starter)return '';
 let live=['workbench','native','document'].includes(x.status),which=live?'浏览器实验对象与作业材料':'从哪里开始';
 return '<section class="gcl51-source" aria-label="操作材料与来源"><div class="gcl51-kicker">课堂起点</div><h4>'+which+'</h4>'+gcl51PriorHtml(x)+
 (live?'<p>网页实验：使用下方可运行的小样、文档或当前页面实际显示的初始条件。小样参数以界面为准，保存真实操作结果。</p>':'')+
 '<details '+(live?'':'open')+'><summary>'+(live?'课后实际制作的起始材料（需要自己准备）':'没有前课成果时：课堂起始材料')+'</summary><p>'+esc(starter.input)+'</p><p><b>准备：</b>'+esc(starter.prepare)+'</p><p class="gcl51-muted">上述自制对象和数值用于课堂；需要实际软件文件或音视频时，由你按说明制作或选取已授权素材，不是网站已提供的完整工程。</p></details>'+gcl51SampleHtml(x.id)+
 (x.s===0&&[0,1].includes(x.mi*4+x.li)?gcl51JdCards(x.t):'')+'</section>'
}
function gcl51TaskBrief(x){return '<div class="gcl51-taskbrief"><h4>这一步怎么做</h4><p><b>本课观察／示范：</b> '+esc(x.p.v14?.demonstration||x.p.feature||x.it.theme)+'</p><p><b>工具功能：</b> '+esc(x.p.feature||x.m.software||x.t.tools)+'</p><p><b>你实际要完成：</b> '+esc(x.p.work||x.it.output)+'</p><p><b>判断：</b> '+esc(gcl51Rubric(x))+'</p><p><b>交付：</b> '+esc(x.it.output)+(x.following?'。下一课使用：<a href="'+esc(x.nextHref)+'">'+esc(x.following.theme)+' ↗</a>':'。将成果登记到作品项目。')+'</p></div>'}
function gcl51PracticeLinks(x){let n=x.s===0?x.mi*4+x.li+1:0;
 if(n===3||n===4)return '<a class="btn" href="#cra/'+encodeURIComponent(x.t.name)+'">打开本岗CRA评估</a>';
 if(n===21||n===22)return '<button class="secondary" data-gcl51-open-project>打开我的作品项目</button>';
 if(n===23||n===24)return '<a class="btn" href="#interview/mock/'+encodeURIComponent(x.t.name)+'">打开本岗位模拟训练</a> <a href="#interview/real/'+encodeURIComponent(x.t.name)+'">查真实问答 ↗</a>';
 return '';
}
function gcl51RowInput(f,text,i,j){return '<textarea rows="2" maxlength="500" aria-label="'+esc(f+' 第'+(i+1)+'行')+'" data-gcl51-row="'+i+'" data-gcl51-col="'+j+'" placeholder="'+esc(f)+'">'+esc(text||'')+'</textarea>'}
function gcl51WorkbookHtml(x,model){const family=gcl51Family(x),meta=gcl51Fields[family],rows=model.rows||[Array(4).fill(''),Array(4).fill('')];return '<section class="gcl51-workbook"><div class="gcl51-wb-title"><div><span>课堂实操 · '+esc(x.scope)+'</span><h3>'+esc(x.it.theme)+'</h3></div><small>真实记录，不是自动专业评分</small></div>'+gcl51TaskBrief(x)+gcl51PracticeLinks(x)+
 '<div class="gcl51-work-source"><label>实际材料（你选择的输入）<select data-gcl51-source><option value="starter" '+(model.source==='starter'?'selected':'')+'>按课堂起始条件准备</option><option value="previous" '+(model.source==='previous'?'selected':'')+'>使用本项目的前序材料</option><option value="own" '+(model.source==='own'?'selected':'')+'>使用自己的公开/授权参考或源件</option></select></label><label>材料名称、文件位置、出处或版本<input maxlength="400" data-gcl51-file value="'+esc(model.file||'')+'" placeholder="例如：文件名、链接、录像时间点或样件版本"><button type="button" class="secondary" data-gcl51-use-starter>记录为课堂样件</button></label></div>'+
 '<p class="gcl51-muted">'+esc(meta.example)+'</p><div class="gcl51-table-wrap"><table><thead><tr><th>序号</th>'+meta.labels.map(a=>'<th>'+esc(a)+'</th>').join('')+'<th>操作</th></tr></thead><tbody>'+rows.map((row,i)=>'<tr><th>'+(i+1)+'</th>'+meta.labels.map((f,j)=>'<td>'+gcl51RowInput(f,row[j],i,j)+'</td>').join('')+'<td><button class="secondary" data-gcl51-remove="'+i+'" '+(rows.length<=2?'disabled':'')+'>移除</button></td></tr>').join('')+'</tbody></table></div><button class="secondary" data-gcl51-add>＋ 添加记录</button><label>本课结论：你为什么采用这个结果？下一课要保留什么？<textarea rows="3" maxlength="1200" data-gcl51-conclusion placeholder="基于上面的实际记录说明一个取舍，并写明仍需检查的条件。">'+esc(model.conclusion||'')+'</textarea></label><div class="gcl51-wb-actions"><button data-gcl51-check>检查记录是否齐全</button><button class="secondary" data-gcl51-save>保存记录</button><button class="secondary" data-gcl51-transfer>带入实践作业</button><button class="secondary" data-gcl51-download>下载 CSV</button></div><p data-gcl51-status role="status">本页面只检查记录完整度，不代替真实软件结果、专业教师或同伴验收。</p></section>'}
function gcl51Validate(x,m){let errors=[],rows=Array.isArray(m.rows)?m.rows.filter(r=>Array.isArray(r)&&r.length===4):[];if(!String(m.file||'').trim())errors.push('先写明你使用的实际材料或文件出处。');if(rows.filter(r=>r.every(v=>String(v||'').trim())).length<2)errors.push('至少两行完整记录：四列都要有实际依据。');let filled=rows.filter(r=>r.every(v=>String(v||'').trim()));if(new Set(filled.map(r=>r[0].trim())).size<2)errors.push('两行应记录不同对象、条件或制作步骤。');if(!String(m.conclusion||'').trim())errors.push('写下本课结论与下一步。');return errors}
function gcl51MountWorkbook(host,x,lesson){
 let model=JSON.parse(JSON.stringify(gclRecord(x.key).gcl51Practice||{source:'starter',file:'',rows:[Array(4).fill(''),Array(4).fill('')],conclusion:''}));const persist=()=>gclSave(x.key,{gcl51Practice:model});model.rows=(Array.isArray(model.rows)?model.rows.filter(r=>Array.isArray(r)&&r.length===4).slice(0,20):[]).map(r=>r.map(v=>String(v||'').slice(0,500)));while(model.rows.length<2)model.rows.push(Array(4).fill(''));
 function read(){model.source=host.querySelector('[data-gcl51-source]')?.value||'starter';model.file=host.querySelector('[data-gcl51-file]')?.value||'';model.conclusion=host.querySelector('[data-gcl51-conclusion]')?.value||'';host.querySelectorAll('[data-gcl51-row]').forEach(el=>{if(model.rows[+el.dataset.gcl51Row])model.rows[+el.dataset.gcl51Row][+el.dataset.gcl51Col]=el.value});persist()}
 function draw(){host.innerHTML=gcl51WorkbookHtml(x,model);let status=host.querySelector('[data-gcl51-status]');host.oninput=host.onchange=()=>read();host.querySelector('[data-gcl51-open-project]')?.addEventListener('click',()=>gcl47OpenProject(x.t));host.querySelector('[data-gcl51-use-starter]').onclick=()=>{read();model.source='starter';model.file='课堂样件｜'+x.id+'｜'+x.starter.input.slice(0,180);persist();draw()};host.querySelector('[data-gcl51-add]').onclick=()=>{read();if(model.rows.length<20){model.rows.push(Array(4).fill(''));persist();draw()}else status.textContent='最多20行；更多结果请整理到自己的表格。'};host.querySelectorAll('[data-gcl51-remove]').forEach(b=>b.onclick=()=>{read();if(model.rows.length>2){model.rows.splice(+b.dataset.gcl51Remove,1);persist();draw()}});
  function check(){read();let errs=gcl51Validate(x,model);status.textContent=errs.length?errs.join(' '):'记录齐全。接下来按本课专业验收条件检查实际结果，不能仅凭填表视为完成。';status.classList.toggle('ok',!errs.length);return !errs.length}
  host.querySelector('[data-gcl51-check]').onclick=check;
  host.querySelector('[data-gcl51-save]').onclick=()=>{read();status.textContent='已保存本机课堂记录。尚未进行专业验收。'};
  host.querySelector('[data-gcl51-transfer]').onclick=()=>{if(!check())return;const evidence=lesson.querySelector('[data-gcl-evidence]');if(!evidence)return;let labels=gcl51Fields[gcl51Family(x)].labels,line='实操任务台｜'+x.it.theme+'\n材料：'+model.file+'\n'+model.rows.filter(r=>r.every(v=>v.trim())).map((r,i)=>'记录'+(i+1)+'：'+r.map((v,j)=>labels[j]+'：'+v).join('；')).join('\n')+'\n结论：'+model.conclusion;let before=evidence.value.trim();if(!before.includes(line))evidence.value=(before?before+'\n\n':'')+line;evidence.dispatchEvent(new Event('input',{bubbles:true}));lesson.querySelector('[data-gcl-tab="2"]')?.click();};
  host.querySelector('[data-gcl51-download]').onclick=()=>{read();let lines=[['材料及版本',model.file],gcl51Fields[gcl51Family(x)].labels,...model.rows,['结论',model.conclusion]],csv=lines.map(r=>r.map(v=>'"'+String(v||'').replaceAll('"','""')+'"').join(',')).join('\n');v40Download(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),v40FileName(x.it.output)+'-课堂记录.csv')};
 }draw()
}
/* Replace only unsupported primary activities. Keep verified existing game code and exact workbenches. */
const gcl51OldOrder=gcl44Order;
gcl44Order=function(routes,ctx={}){let a=gcl51OldOrder(routes,ctx);if(ctx.key==='0|shared|1|0'&&a.includes('#classroom/05'))return ['#classroom/05',...a.filter(x=>x!=='#classroom/05')];return a};
const gcl51PreviousClassMount=v40MountLecture;
v40MountLecture=function(main,t,s,mi,li,lab=''){
 const x=gcl51LessonInfo(t,s,mi,li),use=x?.status==='worksheet'?'' :lab;
 const lesson=gcl51PreviousClassMount(main,t,s,mi,li,use);if(!x||!x.starter)return lesson;
 const pane=lesson.querySelector('#gcl-pane-1'),knowledge=lesson.querySelector('#gcl-pane-0');if(!pane)return lesson;lesson.querySelector('[data-gcl-tab="1"]')?.addEventListener('click',()=>{if(innerWidth<1000)v39SetCatalog(false)});
 const source=document.createElement('div');source.innerHTML=gcl51SourceHtml(x);source.className='gcl51-source-slot';
 let head=pane.querySelector('h3');if(head)head.after(source);else pane.prepend(source);
 if(knowledge){const p=document.createElement('p');p.className='gcl51-knowledge-note';p.innerHTML='<b>本课从哪里开始：</b> '+(x.status==='worksheet'?esc(x.starter.input):'先用互动页中实际显示的样例。课后专业制作的起始材料：'+esc(x.starter.input))+' <button class="secondary" data-gcl51-material-jump>查看操作材料与步骤 →</button>';const first=knowledge.querySelector('h3');if(first)first.after(p);else knowledge.prepend(p);p.querySelector('button').onclick=()=>{if(innerWidth<1000)v39SetCatalog(false);lesson.querySelector('[data-gcl-tab="1"]')?.click()}}
 if(x.status==='worksheet'){
  const oldPanel=pane.querySelector('.v38-activity-panel'),dest=pane.querySelector('.v38-activity-destination');let archive=null;if(oldPanel&&gcl51ArchiveEligible.has(x.id)){archive=document.createElement('details');archive.className='gcl51-optional';archive.innerHTML='<summary>本阶段的补充概念示范（不是本课作业）</summary><p class="gcl51-muted">这项小样只能帮助观察阶段中的某个概念；不使用它代替上面的本课实际制作与验收。</p>';archive.append(oldPanel)}else oldPanel?.remove();dest?.remove();
  const host=document.createElement('div');host.className='gcl51-workbook-slot';source.after(host);gcl51MountWorkbook(host,x,lesson);if(archive)host.after(archive);
  // Removed mismatched old games from the required class. Deep-linked archived routes still resolve to this class.
  for(const a of lesson.querySelectorAll('a[href^="#"]'))if(v38ActivityRoute(a.getAttribute('href'))&&!gcl44Protected(a.getAttribute('href'))){a.replaceWith(document.createTextNode(a.textContent.replace(/↗/g,'')))}
  if(lab)lesson.querySelector('[data-gcl-tab="1"]')?.click();
 }else{
  let guide=pane.querySelector('.v40-lab-guide');if(guide){const note=document.createElement('p');note.className='gcl51-native-note';note.innerHTML='<b>本课只观察／执行：</b> '+esc(x.p.v14?.demonstration||x.p.feature)+'。<br><b>课堂记录：</b> '+esc(x.it.output)+'；正式作业另按以下条件核对：'+esc(gcl51Rubric(x));guide.after(note)}
 }
 return lesson
};
const gcl51OldProjectTask=gcl45TaskHtml;
gcl45TaskHtml=function(t,m,mi,li){let x=gcl51LessonInfo(t,3,mi,li),h=gcl51OldProjectTask(t,m,mi,li);if(!x)return h;return h.replace('<h4>制作任务</h4>',gcl51SourceHtml(x)+'<h4>制作任务</h4>')};
const gcl51OldPlan=v8Plan;
v8Plan=function(it,m,t,stage){let p=gcl51OldPlan(it,m,t,stage);p._gcl51Rubric=gcl51Rubric({it,p});if(/清晰呈现.+过程、关键结果|结构完整、依据明确|具备可复现的最小操作|完成「/.test(p.criterion||''))p.criterion=p._gcl51Rubric;return p};
