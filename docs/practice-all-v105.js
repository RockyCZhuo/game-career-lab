/* V105: one practice flow and one untracked course search for every role. */
const gcl105HasFlow=t=>!!(t&&gcl103Flows[t.name]);
gcl103Guide=function(t){
 const f=gcl103Flows[t.name];if(!f)return '';
 const modules=v38Modules(t,2);
 const unitLinks=modules.map((m,i)=>'<a href="'+esc(v38CourseHref(t.name,2,i,0))+'">'+esc(m.name)+' →</a>').join('');
 const related=(f.sources||[]).map(x=>'<li><a href="'+esc(x[1])+'" target="_blank" rel="noopener">'+esc(x[0])+' ↗</a></li>').join('');
 return '<section class="gcl103-guide"><h2>'+esc(t.name)+' · 实操学习流程</h2><p class="gcl105-flow-subtitle">'+esc(f.name)+'</p><div class="gcl105-handoff"><b>真实项目中的对接关系</b><p>'+esc(f.handoff||'')+'</p><small>实际研发不是六个阶段依次做完才交给别人。制作、联调、测试和修改往往反复交错。以下是入门练习的组织顺序，成果在自己的软件及本地项目中保存。</small></div><ol class="gcl103-steps">'+f.steps.map(x=>'<li><h4>'+esc(x[0])+'</h4><p>'+esc(x[1])+'</p><p><b>练习产出：</b>'+esc(x[2])+'</p><p><b>验收：</b>'+esc(x[3])+'</p></li>').join('')+'</ol>'+(f.docs?'<details><summary>系统策划常见功能文档（按系统类型）</summary><ul>'+f.docs.map(x=>'<li><b>'+esc(x[0])+'：</b>'+esc(x[1])+'</li>').join('')+'</ul></details>':'')+'<details open><summary>对应的岗位专项课程</summary><nav class="gcl105-flow-units">'+unitLinks+'</nav></details><details open><summary>研发资料、实际从业经验与工具文档</summary><p>阅读公开项目或从业者经验时，先核对作者、项目、年份与证据。不同公司流程可能不同；知乎观点不是企业招聘要求。</p><ul>'+related+'</ul></details><p><a href="#interview/mock/'+encodeURIComponent(t.name)+'">岗位求职模拟练习 ↗</a></p></section>';
};
const gcl105DashBase=gclDashboard;
gclDashboard=function(t){return gcl105DashBase(t).replace(/<button[^>]*id="gcl-my-learning"[^>]*>[^<]*<\/button>/,'')};
gclBindDashboard=function(t){
 const host=$('#gcl-tools'),toggle=$('#gcl-search-toggle');if(!host||!toggle)return;
 $('#gcl47-open')?.addEventListener('click',()=>gcl47OpenProject(t));
 toggle.onclick=()=>{document.querySelector('#v38-role-hero')?.classList.remove('gcl47-project-open');host.hidden=false;host.innerHTML='<label>搜索本岗位课时<input id="gcl-search" placeholder="输入课时、知识点、产出或软件"></label><div id="gcl-results"></div>';const rows=gclRouteRows(t),result=$('#gcl-results'),input=$('#gcl-search');function draw(q,page=1){const words=q.toLowerCase().trim().split(/\s+/).filter(Boolean),selected=rows.filter(x=>words.every(w=>(x.it.theme+' '+x.it.output+' '+x.m.name+' '+x.m.software).toLowerCase().includes(w)));result.innerHTML=selected.length?selected.slice((page-1)*40,page*40).map(x=>'<article><a href="'+esc(x.href)+'">'+esc(x.it.theme)+'</a> <small>'+esc(v38Stages[x.s]+' · '+x.m.name)+'</small></article>').join('')+(selected.length>40?'<div class="gcl-pagination">'+Array.from({length:Math.ceil(selected.length/40)},(_,i)=>'<button type="button" class="secondary" data-gcl-page="'+(i+1)+'" aria-current="'+(i+1===page?'page':'false')+'">'+(i+1)+'</button>').join('')+'</div>':''):'<p>没有匹配课时。</p>';result.querySelectorAll('[data-gcl-page]').forEach(b=>b.onclick=()=>draw(q,+b.dataset.gclPage))}input.oninput=e=>draw(e.target.value);input.focus();draw('')};
};
