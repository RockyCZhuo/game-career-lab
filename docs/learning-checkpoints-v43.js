/* V43: review queue, stage checkpoints and portfolio evidence, all stored in the browser. */
function gcl43StageKey(t,mi){return t.name+'|'+mi}
function gcl43StageRecord(t,mi){return gclLearning.milestones?.[gcl43StageKey(t,mi)]||{}}
function gcl43StageSave(t,mi,patch){gclLearning.milestones ||= {};const k=gcl43StageKey(t,mi);gclLearning.milestones[k]={...gcl43StageRecord(t,mi),...patch,updated:Date.now()};gclStore()}
function gcl43ReviewHtml(t,rows){
 const wrong=rows.filter(x=>gclRecord(x.key).quizCorrect===false),recalled=rows.filter(x=>gclRecord(x.key).answer&&!gclRecord(x.key).recalled);
 return '<section class="gcl43-review"><h3>待复习</h3><div class="gcl43-queue">'+(wrong.length?'<h4>错题与重试</h4><ul>'+wrong.map(x=>'<li><a href="'+esc(x.href)+'">'+esc(x.it.theme)+'</a> · 已尝试 '+(gclRecord(x.key).quizAttempts||1)+' 次</li>').join('')+'</ul>':'<p>暂无待重试客观题。</p>')+(recalled.length?'<h4>未核对的自测</h4><ul>'+recalled.map(x=>'<li><a href="'+esc(x.href)+'">'+esc(x.it.theme)+'</a></li>').join('')+'</ul>':'<p>暂无待核对自测。</p>')+'</div><p><small>客观题按答案给出反馈；开放题由学生对照参考要点复核。</small></p></section>'
}
function gcl43StageHtml(t,rows){
 return '<section class="gcl43-stages"><h3>项目阶段验收</h3><p><b>作品目标：</b>'+esc(t.project.brief)+'</p><p>按顺序完成每个阶段。课时自检完成后，再检查各项产出能否组合为一个可评审的版本。</p>'+v38Modules(t,2).map((m,mi)=>{
  const list=rows.filter(x=>x.s===2&&x.mi===mi),complete=list.every(x=>gclStatus(x.key)==='★'),r=gcl43StageRecord(t,mi),checked=complete&&r.checked&&r.evidence;
  return '<details class="gcl43-stage" data-gcl43-stage="'+mi+'"><summary>'+esc(m.name)+' <span>'+list.filter(x=>gclStatus(x.key)==='★').length+'/'+list.length+' 实作 · '+(checked?'★ 已验收（自评）':'○ 待验收')+'</span></summary><ol>'+list.map(x=>'<li><a href="'+esc(x.href)+'">'+esc(x.it.output)+'</a> · '+gclStatus(x.key)+'</li>').join('')+'</ol><label>阶段成果链接 / 文件位置<textarea data-gcl43-stage-evidence rows="2" placeholder="写明版本、文件位置、测试方式及剩余问题">'+esc(r.evidence||'')+'</textarea></label><label class="gcl-check"><input type="checkbox" data-gcl43-stage-check '+(r.checked?'checked':'')+'>已核对全部子任务、项目输入和输出；能打开并检查最终版本。</label><button type="button" data-gcl43-stage-save>保存阶段验收</button><p data-gcl43-stage-status role="status">'+(checked?'已验收（学生自评）':complete?'可填写阶段证据。':'先完成本阶段的课时实作。')+'</p></details>'
 }).join('')+'<a href="'+esc(v38ProjectHref(t.name))+'">继续就业实战与模拟题 →</a></section>'
}
function gcl43PortfolioHtml(t,rows){
 const items=rows.filter(x=>gclRecord(x.key).evidence?.trim()),stage=v38Modules(t,2).map((m,mi)=>({m,r:gcl43StageRecord(t,mi)})).filter(x=>x.r.evidence?.trim());
 return '<section class="gcl43-portfolio"><h3>我的作品证据</h3><p>按岗位整理文件和链接。保留自己的源文件、版本和测试证据。</p>'+(items.length?'<div class="gcl43-evidence-list">'+items.map(x=>'<article><h4><a href="'+esc(x.href)+'">'+esc(x.it.output)+'</a></h4><small>'+esc(v38Stages[x.s]+' / '+x.m.name)+' · '+gclStatus(x.key)+'</small><p>'+esc(gclRecord(x.key).evidence)+'</p></article>').join('')+'</div>':'<p>完成实践作业后填写作品证据，这里会自动归集。</p>')+(stage.length?'<h4>阶段验收证据</h4>'+stage.map(x=>'<article><b>'+esc(x.m.name)+'</b><p>'+esc(x.r.evidence)+'</p></article>').join(''):'')+'<button type="button" data-gcl43-portfolio-export>导出作品证据清单</button></section>'
}
const gcl43BindBase=gclBindDashboard;
gclBindDashboard=function(t){
 gcl43BindBase(t);const original=$('#gcl-my-learning').onclick,host=$('#gcl-tools');
 $('#gcl-my-learning').onclick=()=>{
  original();
  const rows=gclRouteRows(t),old=host.querySelector('.gcl-milestones');if(old){old.remove();const title=[...host.querySelectorAll('h4')].find(x=>x.textContent==='岗位专项 · 项目阶段');if(title){const p=title.nextElementSibling;title.remove();if(p?.tagName==='P')p.remove()}}
  const wrapper=document.createElement('div');wrapper.className='gcl43-learning-extra';
  wrapper.innerHTML='<div class="gcl43-nav" role="tablist"><button data-gcl43-view="0" aria-selected="true">待复习</button><button data-gcl43-view="1" aria-selected="false">阶段验收</button><button data-gcl43-view="2" aria-selected="false">作品证据</button></div><div data-gcl43-pane="0">'+gcl43ReviewHtml(t,rows)+'</div><div data-gcl43-pane="1" hidden>'+gcl43StageHtml(t,rows)+'</div><div data-gcl43-pane="2" hidden>'+gcl43PortfolioHtml(t,rows)+'</div>';
  host.append(wrapper);
  wrapper.querySelectorAll('[data-gcl43-view]').forEach(b=>b.onclick=()=>{const i=b.dataset.gcl43View;wrapper.querySelectorAll('[data-gcl43-view]').forEach(x=>x.setAttribute('aria-selected',String(x===b)));wrapper.querySelectorAll('[data-gcl43-pane]').forEach(x=>x.hidden=x.dataset.gcl43Pane!==i)});
  wrapper.querySelectorAll('[data-gcl43-stage]').forEach(e=>{
   const mi=+e.dataset.gcl43Stage,txt=e.querySelector('[data-gcl43-stage-evidence]'),box=e.querySelector('[data-gcl43-stage-check]'),out=e.querySelector('[data-gcl43-stage-status]');
   txt.oninput=()=>{gcl43StageSave(t,mi,{evidence:txt.value,checked:false});box.checked=false;out.textContent='草稿已保存；请重新核对。'};
   e.querySelector('[data-gcl43-stage-save]').onclick=()=>{const complete=rows.filter(x=>x.s===2&&x.mi===mi).every(x=>gclStatus(x.key)==='★'),ok=complete&&box.checked&&!!txt.value.trim();gcl43StageSave(t,mi,{evidence:txt.value,checked:ok});out.textContent=ok?'阶段自评验收已保存。':'先完成本阶段各课时实作、填写阶段成果并勾选核对项。';if(ok)e.querySelector('summary span').textContent='★ 已验收（自评）'}
  });
  wrapper.querySelector('[data-gcl43-portfolio-export]').onclick=()=>{const lines=['# '+t.name+' · 作品证据','',t.project.brief,''];for(const x of rows){let r=gclRecord(x.key);if(r.evidence?.trim())lines.push('## '+x.it.output,'课时：'+x.it.theme,'状态：'+gclStateLabel(x.key),'',r.evidence,'')};for(let [mi,m] of v38Modules(t,2).entries()){const r=gcl43StageRecord(t,mi);if(r.evidence?.trim())lines.push('## 阶段：'+m.name,r.evidence,'')};v40Download(new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'}),'GCL-'+t.name+'-作品证据.md')};
 }
};
// Classroom guidance is opt-in and does not repeat the student lecture.
const gcl43MountBase=v40MountLecture;
v40MountLecture=function(main,t,s,mi,li,lab=''){
 const lesson=gcl43MountBase(main,t,s,mi,li,lab),m=v38Modules(t,s)[mi],it=m.items[li],p=v8Plan(it,m,s===0?null:t,v38StageKeys[s]);
 const teacher=document.createElement('details');teacher.className='gcl43-teacher';teacher.innerHTML='<summary>教师备课</summary><ol>'+p.agenda.map(x=>'<li><strong>'+esc(x.title)+' · '+x.minutes+'分钟</strong><p>'+esc(gclPlain(x.body))+'</p></li>').join('')+'</ol><small>用于教师组织课堂，不计入学生的学习记录。</small>';lesson.querySelector('.gcl-notes').before(teacher);return lesson
}
