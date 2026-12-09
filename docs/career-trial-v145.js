/* V145 — deterministic, local-only multi-select career exploration. */
const gcl145Store='gcl-career-trial-v2';
const gcl145OldStore='gcl-career-trial-v1';
function gcl145Clean(raw){
 let answers=Array.from({length:gcl145Questions.length},(_,i)=>{
  const v=raw?.answers?.[i];if(!Array.isArray(v))return [];
  if(v.includes(-1))return [-1];return [...new Set(v.filter(x=>Number.isInteger(x)&&x>=0&&x<gcl145Questions[i].choices.length))].slice(0,3);
 });
 let step=Number.isInteger(raw?.step)?Math.max(0,Math.min(gcl145Questions.length-1,raw.step)):0;
 return {answers,step,started:!!raw?.started,finished:!!raw?.finished&&answers.every(x=>x.length)};
}
function gcl146Migrate(old){
 if(!old||!Array.isArray(old.answers))return gcl145Clean(null);
 const answers=Array.from({length:gcl145Questions.length},()=>[]);
 let oldStart=0,newStart=0;
 for(let i=0;i<gcl146Counts.length;i++){
  for(let j=0;j<gcl146OldCounts[i];j++)answers[newStart+j]=old.answers[oldStart+j]||[];
  oldStart+=gcl146OldCounts[i];newStart+=gcl146Counts[i];
 }
 const migrated=gcl145Clean({answers,started:old.started,finished:false});
 migrated.step=Math.max(0,migrated.answers.findIndex(a=>!a.length));
 return migrated;
}
function gcl145Load(){try{
 const current=localStorage.getItem(gcl145Store);if(current)return gcl145Clean(JSON.parse(current));
 const old=localStorage.getItem(gcl145OldStore);if(old)return gcl146Migrate(JSON.parse(old));
 return gcl145Clean(null);
}catch{return gcl145Clean(null)}}
let gcl145State=gcl145Load();
function gcl145Save(){try{localStorage.setItem(gcl145Store,JSON.stringify(gcl145State))}catch{}}
function gcl145Affinity(role,opt){
 const shared=opt.dims.reduce((s,d)=>s+(role.major.includes(d)?1:role.minor.includes(d)?.4:0),0)/opt.dims.length;
 return shared+(opt.roles.includes(role.name)?0.85:0);
}
/* Compound roles need evidence from two facets, not a higher prior for overlapping labels.
   Penalties are mild and based on declared preference, never previous access to tools or projects. */
const gcl146Bridges={
 '技术策划':['sys','tech',.23],
 '技术美术':['vis','tech',.26],
 '任务策划':['story','sys',.22],
 '游戏UI/UX':['ux','vis',.13],
 '地编':['space','tech',.20],
 '绑定':['model','tech',.20],
 '特效':['motion','vis',.15],
 'CG/过场动画':['motion','story',.16],
 '数值策划':['num','diag',.14],
 '游戏数据分析':['num','diag',.15],
 '战斗与玩法策划':['play','sys',.15],
 '关卡策划':['space','play',.15],
 '服务端开发':['code','sys',.15],
 '引擎/工具开发':['code','tech',.18],
 '客户端开发':['code','play',.12]
};
function gcl146Bridge(role,clean,dimensions){
 const config=gcl146Bridges[role.name];if(!config)return null;
 const [a,b,penalty]=config,dims=[a,b];
 const counts=dims.map(d=>clean.reduce((n,selected,i)=>{
  const q=gcl145Questions[i];if(q.kind==='evidence'||selected[0]===-1||!selected.length)return n;
  return n+selected.filter(j=>q.choices[j].dims.includes(d)).length/selected.length;
 },0));
 const rates=dims.map(d=>dimensions[d]||0);
 const max=Math.max(...rates),min=Math.min(...rates);
 const balance=max?Math.min(1,min/(max*.65)):0;
 const repeat=Math.min(1,...counts.map(c=>c/2));
 const support=balance*repeat;
 return {dims,counts,rates,support,factor:1-penalty*(1-support),label:support>=.8?'两侧偏好均有线索':support>=.4?'一侧更明显，另一侧有少量线索':'目前主要依赖一侧或线索较少'};
}
function gcl145Score(answers){
 const clean=gcl145Clean({answers}).answers;
 const known=clean.filter((a,i)=>a.length&&a[0]!==-1&&gcl145Questions[i].kind!=='evidence').length;
 const dimensions=Object.fromEntries(Object.keys(gcl145Dims).map(d=>[d,0]));
 const evidenceDimensions=Object.fromEntries(Object.keys(gcl145Dims).map(d=>[d,0]));
 const exposure=Object.fromEntries(Object.keys(gcl145Dims).map(d=>[d,0]));
 for(let i=0;i<clean.length;i++){const q=gcl145Questions[i],a=clean[i];if(!a.length||a[0]===-1)continue;
  if(q.kind!=='evidence')for(const d of Object.keys(gcl145Dims))if(q.choices.some(o=>o.dims.includes(d)))exposure[d]++;
  for(const j of a){const o=q.choices[j];for(const d of o.dims){if(q.kind==='evidence')evidenceDimensions[d]+=1/a.length;else dimensions[d]+=1/a.length}}
 }
 for(const d of Object.keys(dimensions))dimensions[d]=exposure[d]?Math.round(dimensions[d]/exposure[d]*100):0;
 const roles=gcl145Roles.map(role=>{
  let sums=Array(5).fill(0),maxs=Array(5).fill(0),chance=Array(5).fill(0),hits=[],evs=[];
  for(let i=0;i<clean.length;i++){const q=gcl145Questions[i],a=clean[i];if(!a.length||a[0]===-1)continue;
   const possible=Math.max(...q.choices.map(o=>gcl145Affinity(role,o)));if(!possible)continue;
   if(q.kind==='evidence'){for(const j of a){const o=q.choices[j],aff=gcl145Affinity(role,o);if(aff>=.4)evs.push({i,o,aff})}continue}
   maxs[q.ch]+=possible;
   chance[q.ch]+=q.choices.reduce((n,o)=>n+gcl145Affinity(role,o),0)/q.choices.length;
   for(const j of a){const o=q.choices[j],aff=gcl145Affinity(role,o);sums[q.ch]+=aff/a.length;if(aff>0)hits.push({i,o,aff,contribution:aff/a.length,chapter:q.ch})}
  }
  let totalWeight=0,weighted=0;
  const breakdown=gcl145Chapters.map((c,i)=>{if(!maxs[i])return null;const ratio=sums[i]/maxs[i],expected=chance[i]/maxs[i];
   // Correct opportunity bias: a direction with many generic overlaps should not gain a higher baseline.
   let v=ratio>=expected?35+65*(ratio-expected)/Math.max(.000001,1-expected):35*ratio/Math.max(.000001,expected);
   v=Math.max(0,Math.min(100,v));weighted+=v*c[2];totalWeight+=c[2];return Math.round(v)});
  const baseScore=totalWeight?weighted/totalWeight:0;
  const bridge=gcl146Bridge(role,clean,dimensions);const raw=baseScore*(bridge?bridge.factor:1);
  // Evidence contribution is shown separately from preference ranking: no prior opportunities required.
  const ranked=hits.map(h=>({...h,impact:maxs[h.chapter]?h.contribution/maxs[h.chapter]*gcl145Chapters[h.chapter][2]:0})).sort((a,b)=>b.impact-a.impact||b.aff-a.aff||a.i-b.i);
  const reasons=[];for(const h of ranked)if(!reasons.some(r=>r.i===h.i)){reasons.push(h);if(reasons.length===4)break}
  return {...role,score:Math.round(raw),raw,baseScore,bridge,breakdown,reasons,evs:evs.sort((a,b)=>b.aff-a.aff).slice(0,3)};
 }).sort((a,b)=>b.raw-a.raw||b.reasons.length-a.reasons.length||gcl145Roles.indexOf(gcl145Roles.find(r=>r.name===a.name))-gcl145Roles.indexOf(gcl145Roles.find(r=>r.name===b.name)));
 return {known,dimensions,evidenceDimensions,roles,top:roles.slice(0,5)};
}
function gcl145Link(route,name){return '#'+route+'/'+encodeURIComponent(name)}
function gcl145TrialPage(){
 return '<section class="gcl145-shell" id="gcl145-root" aria-labelledby="gcl145-title"><div class="gcl145-brand"><a href="#home">← 首页</a><span>GAME CAREER LAB / CAREER SORTING</span><b>职业探索 · V2</b></div><div id="gcl145-content"></div></section>';
}
function gcl145Init(){
 const host=document.querySelector('#gcl145-content');if(!host)return;
 const e=esc,render=focus=>{
  if(!gcl145State.started){
   host.innerHTML='<div class="gcl145-intro"><div class="gcl145-emblem" aria-hidden="true"><span>✧</span><b>GCL</b><span>✧</span></div><div class="gcl145-kicker">新人入驻 · 五章试炼</div><h1 id="gcl145-title">职业分流试炼</h1><p class="gcl145-lead">一座游戏工作室正在寻找新成员。选择你愿意做的事，找到五个值得尝试的研发方向。</p><div class="gcl145-intro-pills"><span>56 道情境题</span><span>每题最多选 3 项</span><span>27 个岗位</span><span>约 15–25 分钟</span></div><div class="gcl145-path">'+gcl145Chapters.map((c,i)=>'<div><strong>'+String(i+1).padStart(2,'0')+'</strong><b>'+e(c[0])+'</b><small>'+e(c[1])+'</small></div>').join('')+'</div><p class="gcl145-disclaimer">这不是招聘考试或心理测验，没有标准答案。没有软件或项目经验也能完成。答题仅保存在你当前的浏览器中。</p><button class="gcl145-primary" data-trial-action="start">接受试炼 <span aria-hidden="true">→</span></button></div>';
  }else if(gcl145State.finished){host.innerHTML=gcl145ResultHtml(gcl145Score(gcl145State.answers))}
  else{
   const i=gcl145State.step,q=gcl145Questions[i],a=gcl145State.answers[i],done=gcl145State.answers.filter(x=>x.length).length;
   const chapterStart=gcl145Chapters.slice(0,q.ch).reduce((n,x)=>n+x[3],0),within=i-chapterStart+1;
   const remaining=gcl145State.answers.findIndex((v,idx)=>idx!==i&&!v.length);const skip=remaining>=0&&a.length&&gcl145State.answers.some((v,idx)=>idx>i&&v.length);
   host.innerHTML='<div class="gcl145-status"><div><span class="gcl145-kicker">第 '+(q.ch+1)+' 章 / '+e(gcl145Chapters[q.ch][0])+'</span><b>第 '+(i+1)+' / '+gcl145Questions.length+' 题</b></div><div class="gcl145-progress" role="progressbar" aria-label="答题进度" aria-valuenow="'+done+'" aria-valuemin="0" aria-valuemax="'+gcl145Questions.length+'"><i style="width:'+(done/gcl145Questions.length*100)+'%"></i></div><small>已完成 '+done+' 题 · 本章 '+within+'/'+gcl145Chapters[q.ch][3]+'</small></div><div class="gcl145-chapter-nav">'+gcl145Chapters.map((c,j)=>'<span class="'+(j===q.ch?'active':j<q.ch?'past':'')+'">'+String(j+1).padStart(2,'0')+' '+e(c[0])+'</span>').join('')+'</div><article class="gcl145-question"><div class="gcl145-kicker">'+e(gcl145Chapters[q.ch][1])+'</div><h1 id="gcl145-title" tabindex="-1">'+e(q.title)+'</h1><p>选出 1–3 项最符合你的答案。'+(q.kind==='evidence'?'只选择亲自尝试过的内容。':'选择真实偏好，不必猜测正确答案。')+' <strong id="gcl145-count">已选 '+(a[0]===-1?0:a.length)+'/3</strong></p><div class="gcl145-options" role="group" aria-label="多选答案">'+q.choices.map((o,j)=>'<button type="button" data-trial-option="'+j+'" aria-pressed="'+a.includes(j)+'" class="gcl145-answer '+(a.includes(j)?'selected':'')+'"><span class="gcl145-letter">'+String.fromCharCode(65+j)+'</span><span>'+e(o.label)+'</span><span class="gcl145-tick" aria-hidden="true">'+(a.includes(j)?'✓':'○')+'</span></button>').join('')+'<button class="gcl145-answer gcl145-unknown '+(a[0]===-1?'selected':'')+'" data-trial-option="-1" aria-pressed="'+(a[0]===-1)+'"><span class="gcl145-letter">?</span><span>'+(q.kind==='evidence'?'目前还没有尝试过／不确定':'暂时不了解／不确定')+'</span><span class="gcl145-tick" aria-hidden="true">'+(a[0]===-1?'✓':'○')+'</span></button></div><p id="gcl145-message" role="status" class="gcl145-message"></p><div class="gcl145-controls"><button class="gcl145-secondary" data-trial-action="prev" '+(i===0?'disabled':'')+'>← 上一题</button><button class="gcl145-primary" data-trial-action="next" '+(!a.length?'disabled':'')+'>'+(i===gcl145Questions.length-1?'查看推荐结果':'下一题 →')+'</button></div></article><div class="gcl145-foot"><a href="#home">暂时离开（自动保存）</a>'+(skip?'<button class="gcl145-text-button" data-trial-action="missing">跳到下一道未答题 →</button>':'')+'<button class="gcl145-text-button" data-trial-action="reset">重新开始</button></div>';
  }
  if(focus){host.querySelector('h1')?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})}
 };
 host.onclick=ev=>{
  const button=ev.target.closest('button');if(!button||button.disabled)return;
  if(button.hasAttribute('data-trial-jump')){host.querySelector('#gcl145-card-'+button.dataset.trialJump)?.scrollIntoView({behavior:'smooth',block:'start'});return;}
  if(button.hasAttribute('data-trial-option')){
   const i=gcl145State.step,j=Number(button.dataset.trialOption),a=gcl145State.answers[i];if(j===-1){gcl145State.answers[i]=a.includes(-1)?[]:[-1]}else if(a.includes(j)){gcl145State.answers[i]=a.filter(x=>x!==j)}else if(a[0]!==-1&&a.length>=3){host.querySelector('#gcl145-message').textContent='最多选择三项。可以取消一项后再选。';return}else{gcl145State.answers[i]=[...a.filter(x=>x!==-1),j]}
   gcl145Save();render(false);host.querySelector('[data-trial-option="'+j+'"]')?.focus({preventScroll:true});return;
  }
  const action=button.dataset.trialAction;if(!action)return;
  if(action==='start'){gcl145State.started=true;gcl145State.finished=false}
  if(action==='prev')gcl145State.step=Math.max(0,gcl145State.step-1);
  if(action==='next'&&gcl145State.answers[gcl145State.step].length){const empty=gcl145State.answers.findIndex(x=>!x.length);if(gcl145State.step===gcl145Questions.length-1){if(empty>=0)gcl145State.step=empty;else gcl145State.finished=true}else gcl145State.step++}
  if(action==='missing'){const next=gcl145State.answers.findIndex(x=>!x.length);if(next>=0)gcl145State.step=next}
  if(action==='review'){gcl145State.finished=false;gcl145State.step=0}
  if(action==='reset'){if(!window.confirm('清除这次答题记录，重新开始？'))return;gcl145State=gcl145Clean(null)}
  gcl145Save();render(true);
 };
 render(false);
}
function gcl145ResultHtml(result){
 const e=esc,top=result.top,known=result.known,low=known<12;
 if(low)return '<div class="gcl145-intro"><div class="gcl145-kicker">试炼记录</div><h1 id="gcl145-title" tabindex="-1">还需要更多线索</h1><p>你目前回答了 '+known+' 道可用于匹配的倾向题。至少需要 12 道明确选择，才建议给出五个方向；不确定并不是能力不足。</p><button class="gcl145-primary" data-trial-action="review">返回修改答案</button><button class="gcl145-secondary" data-trial-action="reset">重新开始</button></div>';
 const ds=Object.entries(result.dimensions).sort((a,b)=>b[1]-a[1]);const max=Math.max(1,...ds.map(x=>x[1]));
 const dims=ds.map(([d,v])=>'<div class="gcl145-dim"><span>'+e(gcl145Dims[d])+'</span><div class="gcl145-dim-track"><i style="width:'+Math.round(v/max*100)+'%"></i></div><small>'+(!v?'未显现':v>=max*.7?'突出':v>=max*.35?'有迹象':'较少')+'</small></div>').join('');
 const cards=top.map((r,k)=>{
 const strong=r.major.filter(d=>r.reasons.some(h=>h.o.dims.includes(d))),gaps=r.major.filter(d=>!strong.includes(d));
 const bridge=r.bridge;const bridgeHtml=bridge?'<div class="gcl145-proof"><b>复合岗位：两侧倾向</b><p>'+e(bridge.label)+'。重点观察 ' + e(bridge.dims.map(d=>gcl145Dims[d]).join(" × ")) + ' 是否都愿意长期投入。</p><p>'+bridge.dims.map((d,i)=>e(gcl145Dims[d])+'：'+(bridge.counts[i]>=2?'多次选择':bridge.counts[i]>0?'有少量选择':'尚无线索')).join("；")+'</p></div>':'';
 const lead=strong.length?'你的选择在'+strong.map(d=>gcl145Dims[d]).join('、')+'方面提供了线索，与'+r.name+'的日常任务有直接联系。': '你的回答与'+r.name+'的部分协作或工作方式相符，但直接偏好证据较少，建议作为备选探索。';
 const reasons=r.reasons.map(h=>{const relevant=h.o.dims.filter(d=>r.major.includes(d)||r.minor.includes(d));const label=relevant.map(d=>gcl145Dims[d]).join('、')||'题目与岗位工作直接关联';return '<li><small>第 '+(h.i+1)+' 题 · '+e(gcl145Chapters[h.chapter][0])+'</small><strong>你选择了：'+e(h.o.label)+'</strong><p>'+e(label)+'；'+e(h.o.roles.includes(r.name)?'直接匹配该岗位日常场景：'+r.work:'与该岗位'+(h.o.dims.some(d=>r.major.includes(d))?'核心能力':'辅助能力')+'相关。岗位具体工作：'+r.work)+'</p></li>'}).join('');
 const evidence=r.evs.length?'<div class="gcl145-proof"><b>已有尝试（自述）</b><ul>'+r.evs.map(h=>'<li>'+e(h.o.label)+'</li>').join('')+'</ul><small>这只是经验线索，尚未验证完成质量。</small></div>':'<div class="gcl145-proof"><b>已有经验</b><p>目前没有足够直接的经验记录，仍可以从基础课尝试。</p></div>';
 const close=k>0&&top[k-1].raw-r.raw<3?'<small class="gcl145-close">与上一岗位接近，可并列体验</small>':'';
 return '<article id="gcl145-card-'+k+'" class="gcl145-result-card '+(k===0?'gcl145-first':'')+'"><header class="gcl145-card-head"><div><span class="gcl145-rank">TOP '+String(k+1).padStart(2,'0')+'</span><h2>'+e(r.name)+'</h2>'+close+'</div><div class="gcl145-index"><strong>'+r.score+'</strong><span>探索指数 / 100</span></div></header><p class="gcl145-work">'+e(r.work)+'</p><h3>为什么推荐你？</h3><p>'+e(lead)+'</p><details class="gcl145-breakdown"><summary>查看五章匹配依据</summary><div>'+r.breakdown.map((v,j)=>'<span>'+e(gcl145Chapters[j][0])+': '+(v===null?'线索不足':v+' / 100')+'</span>').join('')+'</div></details><h3>哪些回答影响了这项推荐？</h3><ol class="gcl145-reasons">'+(reasons||'<li>当前直接证据较少，此岗位仅为探索方向。</li>')+'</ol>'+bridgeHtml+evidence+'<h3>还需要亲自验证什么？</h3><p>'+e(gaps.length?'你的回答对'+gaps.map(d=>gcl145Dims[d]).join('、')+'的直接证据仍较少，建议先体验再判断。':'你的回答提供了兴趣线索，但还需要通过实际制作确认是否喜欢本岗位的反复迭代与交付。')+'</p><div class="gcl145-try"><b>第一次体验建议</b><p>'+e(r.trial)+'</p></div><div class="gcl145-links"><a class="gcl145-primary" href="'+gcl145Link('courses',r.name)+'">体验岗位课程 ↗</a><a class="gcl145-secondary" href="'+gcl145Link('roles',r.name)+'">职业路径 ↗</a><a class="gcl145-secondary" href="'+gcl145Link('cra',r.name)+'">CRA 评估 ↗</a></div></article>';
 }).join('');
 return '<div class="gcl145-results-head"><span class="gcl145-kicker">试炼完成 · 研发方向揭晓</span><h1 id="gcl145-title" tabindex="-1">属于你的五个探索方向</h1><p>根据 '+known+' 道明确倾向题及已有经验线索，优先推荐以下岗位。指数仅为本次职业探索的相对适配评分，不是就业成功率或能力认定。</p><div class="gcl145-result-badges">'+top.map((r,i)=>'<button type="button" data-trial-jump="'+i+'"><b>'+String(i+1).padStart(2,'0')+'</b> '+e(r.name)+'</button>').join('')+'</div></div><div class="gcl145-graph"><h2>个人研发倾向图谱</h2><p>这些条形图显示你的选择在各维度中的相对集中程度，不是能力分数。</p><div class="gcl145-dims">'+dims+'</div></div><div class="gcl145-result-grid">'+cards+'</div><details class="gcl145-method"><summary>评分方式与其他方向</summary><p>每道多选题等权平均；各岗位按题目可获得的最大分和随机选项基线归一化，避免覆盖领域较广的岗位天然得分较高；五章权重为35%、30%、20%、10%、5%。未尝试的经历与不确定答案不扣分，实际经验单独展示。复合型岗位还会观察两种关键偏好是否均有选择；单侧线索较少时适度降低匹配指数，不因岗位跨领域而自动加分。推荐接近时应并列探索。</p><p>其余方向仍可学习；以下为接近前五的备选：</p><ul>'+result.roles.slice(5,8).map(r=>'<li>'+e(r.name)+' · '+r.score+' / 100 — '+e(r.work)+'</li>').join('')+'</ul></details><div class="gcl145-controls"><button class="gcl145-secondary" data-trial-action="review">修改答案</button><button class="gcl145-primary" data-trial-action="reset">重新试炼</button><a class="gcl145-secondary" href="#home">返回首页</a></div>';
}
