/* V24: 256 approved specialty-stage scenarios linked to their existing lessons. */
const pgRecordMap=new Map();
for(const x of pgScenarios){
 const r=slRecords.find(r=>r.scope==='岗位专项'&&r.role===x.role&&r.index===x.index);
 if(!r||!pgEngines[x.engine]||pgRecordMap.has(r.id))throw Error('V24 scenario mapping: '+x.role+'/'+x.index);
 pgRecordMap.set(r.id,{...x,id:r.id,module:r.module,r,seed:pgHash(r.id),model:r.model,software:r.software,lessons:r.lessons});
}
if(pgRecordMap.size!==256)throw Error('V24 stage count incorrect');
for(const q of slQuickAll){const g=pgRecordMap.get(q.id);if(g){q.title=g.game;q.task=g.play}}
const pgOldLibrary=slLibraryHtml;
slLibraryHtml=function(){return pgOldLibrary().replace('这里集中全部公共基础活动、专业基础和岗位专项实验入口。互动教材以教学问题和真实岗位操作为依据；重复使用同一模型的模块具有不同实验任务及证据要求。所有内容可直接在浏览器交互，不替代指定软件的真实工程制作。','公共基础及专业基础活动保持原入口；岗位专项按已确认的阶段大纲升级为 256 个任务场景，涵盖规则、战斗、空间、视听、数据、工程和生产共 32 类交互机制。每个场景独立记录进度，并保留原参数实验。浏览器为教学简化原型，不替代真实工程。')};
const pgOldLesson=v8LessonHtml;
v8LessonHtml=function(it,m,t,stage){
 const html=pgOldLesson(it,m,t,stage);if(stage!=='岗位专项'||!t)return html;
 const r=slRecords.find(r=>r.scope===stage&&r.role===t.name&&r.module===m.name),g=r&&pgRecordMap.get(r.id);if(!g)return html;
 const ix=m.items.indexOf(it)+1;
 const panel='<section class="sl-inline pg-lesson-entry"><div class="eyebrow">PLAYABLE STUDIO · 阶段任务</div><h4>'+esc(g.game)+'</h4><p>'+esc(g.play)+'</p><p><b>课时目标：</b>'+esc(it.theme)+'；<b>实际产出：</b>'+esc(it.output)+'</p><a class="btn" href="#labs/'+r.id+'/'+ix+'">进入可操作训练 ↗</a> <a class="btn btn-secondary" href="#labs/'+r.id+'/'+ix+'/model">补充参数/交付实验 ↗</a> <a class="btn btn-secondary" href="#courses/activities">互动教材总览 ↗</a><p class="career-source">先操作模拟 → 检查结果 → 修订 → 导出证据 → 回指定软件完成真实作品。</p></section>';
 return html.replace(/<section class="sl-inline">[\s\S]*?<\/section>/,panel);
};
v19CourseVersions.unshift(['V24','岗位专项全部256阶段升级为实际可操作的教学任务；32类交互机制，课时直达、结果反馈、可保存课堂记录与JSON证据，原模型保留。','reports/playful-studio-v24-2026-12-05.json']);
const pgKey=id=>'gcl-play-v24:'+id;
function pgFresh(g){return {version:1,work:pgEngines[g.engine].init(g),notes:{},actions:[],rounds:[],baseline:null}}
function pgLoad(g){try{let x=JSON.parse(localStorage.getItem(pgKey(g.id))||'null');if(x?.version===1&&x.work&&Array.isArray(x.actions)&&Array.isArray(x.rounds))return x}catch(e){}return pgFresh(g)}
function pgSave(g,s){try{localStorage.setItem(pgKey(g.id),JSON.stringify(s));return true}catch(e){return false}}
function pgDownload(g,s,ix){let data={format:'Game Career Lab · V24 teaching evidence',time:new Date().toISOString(),role:g.role,stage:g.module,game:g.game,lesson:g.lessons[ix-1]?.theme,tool:g.software,approvedDesign:{play:g.play,check:g.check,output:g.output},mechanic:g.engine,variant:g.variant,seed:g.seed,model:'教学合成数据/简化仿真，不代表真实作品、设备性能或企业验收',result:pgEngines[g.engine].eval(g,s.work),state:s.work,baseline:s.baseline,notes:s.notes,actions:s.actions,rounds:s.rounds};let a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'}));a.href=url;a.download=g.id+'-V24-lesson-'+ix+'-evidence.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
const pgPreviousLabInit=slLabInit;
slLabInit=function(pref){
 const [id,index='1',mode='']=pref.split('/'),g=pgRecordMap.get(id);
 if(!g||mode==='model'){
  pgPreviousLabInit(pref);
  if(g){let el=document.querySelector('#sl-lab-content .sl-context');if(el)el.insertAdjacentHTML('afterend','<section class="pg-return"><b>辅助参数/核验实验</b><p>此为保留的原版模块。<a href="#labs/'+id+'/'+index+'">返回《'+esc(g.game)+'》阶段训练 ↗</a></p></section>')}
  return;
 }
 const ix=pgClamp(Number(index)||1,1,g.lessons.length),ctx=slContext(g.r,ix),engine=pgEngines[g.engine],out=$('#sl-lab-content');let s=pgLoad(g);
 out.innerHTML='<section class="block pg-hero"><div class="pg-breadcrumb">岗位专项 / '+esc(g.role)+' / 第 '+(g.index+1)+' 阶段</div><div class="pg-hero-grid"><div><div class="eyebrow">PLAYABLE STUDIO · '+id+'</div><h2>'+esc(g.game)+'</h2><p>'+esc(g.module)+' · '+esc(engine.label)+'</p><div class="pg-lesson-nav">'+g.lessons.map((l,i)=>'<a class="'+(i+1===ix?'pg-selected':'')+'" href="#labs/'+id+'/'+(i+1)+'"><small>课时 '+(i+1)+'</small>'+esc(l.theme)+'</a>').join('')+'</div></div><aside><span class="eyebrow">本课交付</span><h3>'+esc(ctx.it.theme)+'</h3><p>'+esc(ctx.plan.feature)+'</p><p><b>要求：</b>'+esc(ctx.it.output)+'。</p><p class="career-source">实际工具：'+esc(g.software)+'</p></aside></div></section><section class="block pg-workshop"><div class="pg-workhead"><div><div class="eyebrow">LIVE TASK · 操作区</div><h2>'+esc(engine.label)+'</h2></div><div id="pg-banner" role="status"></div></div><div class="pg-work-grid"><div id="pg-board"></div><aside id="pg-eval" aria-live="polite"></aside></div><div class="pg-bottom"><button class="secondary" id="pg-baseline">保存当前基线</button><button class="secondary" id="pg-restart">重开任务（保留课时笔记）</button><a class="btn btn-secondary" href="#labs/'+id+'/'+ix+'/model">辅助参数实验 ↗</a></div></section><section class="block pg-brief"><div class="eyebrow">STUDIO · 实际项目训练</div><h3>本阶段完整项目任务（已确认大纲）</h3><p>'+esc(g.play)+'</p><p><b>项目验收：</b>'+esc(g.check)+'</p><p><b>最终交付：</b>'+esc(g.output)+'</p><p class="pg-hint">网页只实现该阶段核心概念的教学仿真与可操作验证；完整项目要求以本课交付和上方大纲为准。将模拟的过程、失败与复测证据带入 '+esc(g.software)+'，完成真正的工程/源文件和同伴评审。</p></section><section class="block pg-evidence"><div class="eyebrow">LEARNING LOG · 课堂证据</div><h3>从游戏结果到岗位作品</h3><label>本课观察 / 问题根因 / 调整依据 / 下一步专业软件操作<textarea id="pg-notes" rows="5" placeholder="记录一个失败、修改了什么、实际结果、局限，以及如何将它迁移到作品文件。不要填写个人隐私。">'+esc(s.notes[ix]||'')+'</textarea></label><div class="pg-actions"><button id="pg-round">保存本轮证据</button><button class="secondary" id="pg-export">下载证据 JSON</button><a class="btn btn-secondary" href="#courses/activities/'+encodeURIComponent(g.role)+'">本岗位活动总览 ↗</a></div><p class="career-source" id="pg-status">仅当前浏览器本地记录；不自动上传、不代替教师真实评分。</p><details><summary>最近操作与课堂记录</summary><div id="pg-log"></div></details></section>';
 const board=$('#pg-board'),evalEl=$('#pg-eval'),banner=$('#pg-banner');
 function log(){let rows=s.actions.slice(-12).map(x=>[x.step,x.action,x.value,x.pass?'通过':'进行中']);$('#pg-log').innerHTML=pgTable(['步','操作','值','验收状态'],rows)+pgTable(['记录时间','课时','通过','观察'],s.rounds.slice(-8).map(r=>[r.time,r.lesson,r.pass?'是':'否',r.notes||'—']))}
 function render(){
  let q=engine.eval(g,s.work);board.innerHTML=engine.view(g,s.work);evalEl.innerHTML='<div class="pg-eval-top"><h3>实时验收</h3><strong>'+q.criteria.filter(c=>c.pass).length+' / '+q.criteria.length+'</strong></div><ol class="pg-checks">'+q.criteria.map(c=>'<li class="'+(c.pass?'pass':'fail')+'"><span>'+(c.pass?'✓':'○')+'</span><div>'+esc(c.label)+(c.detail?'<small>'+esc(c.detail)+'</small>':'')+'</div></li>').join('')+'</ol><p class="pg-hint">'+(q.pass?'核心训练条件已满足：记录修订依据，回真实软件完成项目交付。':'未满足的条件即为下一步操作目标；尝试、检查、修订、重跑。')+'</p>';banner.innerHTML='<span class="pg-badge '+(q.pass?'pass':'')+'">'+(q.pass?'✓ 核心训练通过':'● 正在训练')+'</span>';
  if(!pgSave(g,s))$('#pg-status').textContent='本机存储不可用，请下载证据后再离开。';log();
 }
 function dispatch(a,v){try{engine.act(g,s.work,a,String(v));const q=engine.eval(g,s.work);s.actions.push({step:(s.actions.at(-1)?.step||0)+1,action:a,value:String(v),pass:q.pass});if(s.actions.length>200)s.actions.shift();render()}catch(e){console.error('Teaching task action error',g.id,e);$('#pg-status').textContent='操作未完成，请检查输入或重开本轮。'}}
 board.onclick=e=>{let el=e.target.closest('[data-pga]');if(el&&board.contains(el)&&!el.disabled){dispatch(el.dataset.pga,el.dataset.pgv||'')}};
 board.onchange=e=>{let el=e.target.closest('[data-pgf]');if(el){if(el.type==='number'){let n=Number(el.value);if(!Number.isFinite(n))return;el.value=pgClamp(n,Number(el.min),Number(el.max))}dispatch('field',el.dataset.pgf+':'+el.value)}};
 $('#pg-notes').oninput=e=>{s.notes[ix]=e.target.value;pgSave(g,s)};
 $('#pg-baseline').onclick=()=>{s.baseline={time:new Date().toISOString(),state:pgCopy(s.work),result:engine.eval(g,s.work)};pgSave(g,s);$('#pg-status').textContent='基线已保存，继续修改并对照。'};
 $('#pg-restart').onclick=()=>{if(!window.confirm('重开当前任务？将清空当前操作状态，保留课时笔记、基线和已保存证据。'))return;s.work=engine.init(g);s.actions=[];render()};
 $('#pg-round').onclick=()=>{s.rounds.push({time:new Date().toISOString(),lesson:ctx.it.theme,pass:engine.eval(g,s.work).pass,notes:s.notes[ix]||'',state:pgCopy(s.work),result:engine.eval(g,s.work)});if(s.rounds.length>20)s.rounds.shift();pgSave(g,s);log();$('#pg-status').textContent='本轮课堂证据已保存。'};
 $('#pg-export').onclick=()=>pgDownload(g,s,ix);
 render();
};
