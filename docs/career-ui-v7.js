/* Five-stage role paths: sourced evidence, not fabricated grades. */
const v7Tiers=['校招','实习','初级','高级','资深'];
const v7OriginalResearch=researchJobs;let v7JobCache=null;
function v7Normalize(j){
 let tier=j.tier,role=j.role||'',basis=j.levelBasis||'';
 if(tier==='应届/实习'){tier=/实习|\bintern(ship)?\b/i.test(role)?'实习':'校招';basis+='；按招聘标题/类别拆分'}
 if(tier==='中级'){tier='普通社招';basis='经验或标题显示普通社招；不纳入五阶段映射'}
 return {...j,tier,level:tier+' · '+(j.years||''),levelBasis:basis};
}
researchJobs=function(){if(v7JobCache)return v7JobCache;const all=[...v7OriginalResearch(),...careerSupplementV7].map(v7Normalize);const seen=new Set();return v7JobCache=all.filter(j=>{let k=j.url+'|'+j.role;if(seen.has(k))return false;seen.add(k);return true})};
let v7TrackIndex=0,v7Tier='overview',v7TreeMode=false;
const v7RolePatterns={
'系统策划':/系统策划|system(s)? designer|investment designer|产品策划/i,
'数值策划':/数值|mathematician|economy designer/i,
'战斗策划':/战斗|combat|3C Game Designer|hero designer|AI Game Designer/i,
'关卡策划':/关卡|level designer/i,
'玩法策划':/玩法|game(play)? designer|hero designer/i,
'任务策划':/任务|mission designer/i,
'剧情/文案策划':/文案|剧情|叙事|narrative/i,
'技术策划':/技术策划|technical designer/i,
'角色原画':/角色原画|角色概念|游戏原画实习|character concept/i,
'场景原画':/场景原画|场景概念|environment concept/i,
'3D角色':/角色建模|角色模型|3D角色|character artist|character model/i,
'3D场景/道具':/场景模型|场景建模|3D场景实习|道具模型|environment model|prop artist|environment artist/i,
'地编':/地编|场景编辑|level artist|environment artist/i,
'灯光':/灯光|lighting artist/i,
'绑定':/绑定|rigger|rigging|technical animator/i,
'动画':/动画|动作|animator/i,
'特效':/特效|VFX|visual effects/i,
'游戏UI/UX':/UI|UX|GUI|界面|交互设计/i,
'技术美术':/技术美术|technical artist|\bTA\b/i,
'客户端开发':/客户端|client engineer|gameplay programmer|game programmer/i,
'服务端开发':/服务端|服务器|后端|server engineer|backend/i,
'引擎/工具开发':/引擎|工具开发|图形程序|engine programmer|graphics programmer|tools programmer/i,
'QA测试':/测试|\bQA\b|quality assurance|LQA|localization/i,
'游戏音频':/音频|音效|sound designer|audio|音乐制作/i,
'CG/过场动画':/CG|过场|影视|cinematic|剧情演出/i,
'游戏数据分析':/数据分析|数据运营|data analyst|data scientist/i,
'运营/发行':/运营|发行|市场|marketing|live ops|liveops|publishing/i,
'项目管理':/项目管理|制作人|producer|project manager|\bPM\b/i};
const roleMatch=(j,t)=>j.roleIds.some(id=>t.roleIds.includes(id))&&v7RolePatterns[t.name].test(j.role)&&!(/大数据测试|本地化项目管理|UI programming intern/i.test(j.role)&&!(/项目管理/.test(t.name)&&/本地化/.test(j.role)));
function v7Direct(t,tier){return researchJobs().filter(j=>detailedJob(j)&&roleMatch(j,t)&&(!tier||j.tier===tier)).sort((a,b)=>(a.evidence==='A'?0:a.evidence==='A2'?1:2)-(b.evidence==='A'?0:b.evidence==='A2'?1:2))}
function v7History(t,tier){return t.roleIds.map(id=>careerList().find(r=>r.id===id)).filter(Boolean).flatMap(r=>r.levels.filter(l=>l.name===tier).map(l=>({r,l})))}
function v7Related(t,tier){
 let pool=researchJobs().filter(detailedJob);let own=pool.filter(j=>j.roleIds.some(x=>t.roleIds.includes(x)));
 let family=new Set(curriculumV2.tracks.filter(x=>x.group===t.group).flatMap(x=>x.roleIds));
 return [...own.filter(j=>j.tier===tier),...own.filter(j=>j.tier!==tier),...pool.filter(j=>j.tier===tier&&j.roleIds.some(x=>family.has(x)))].filter((j,i,a)=>a.findIndex(x=>x.url===j.url)===i).slice(0,3)}
const v7Coverage=(t,tier)=>{let d=v7Direct(t,tier);return d.some(j=>['A','A2'].includes(j.evidence))?'official':d.length?'secondary':v7History(t,tier).length?'document':v7Related(t,tier).length?'related':'none'};
function v7Metrics(){let a=curriculumV2.tracks.flatMap(t=>v7Tiers.map(x=>v7Coverage(t,x)));return Object.fromEntries(['official','secondary','document','related','none'].map(x=>[x,a.filter(y=>y===x).length]))}
const v7Labels={official:'官网',secondary:'公开转录',document:'历史文档',related:'相邻参照',none:'尚无证据'};
function v7CareerUI(){let s=v7Metrics();return title('职业路径','按28条就业岗位路径拆分校招、实习、初级、高级及资深，整合招聘真实要求、文档专业分支与学习路线。')+'<section class="block career-level-guide"><div class="eyebrow">行业通用职级理解 · 教研参考</div><h2>校招 → 实习 → 初级 → 高级 → 资深</h2><p>校招是招聘渠道、实习是工作形式，并非必须先后晋升。初级、高级、资深才是职业经验与职责层次；公司内部名称不同。</p>'+table(['阶段','关注职责','能力证据'],[['校招','基础任务、潜力与协作','专业基础、课程作品、Demo、笔面试'],['实习','指导下完成真实子任务','学习速度、规范、自测、迭代'],['初级','独立完成边界清楚的任务','可复现小模块/资产、异常检查'],['高级','负责复杂任务、质量和风险','完整模块、性能/数据/质量对照'],['资深','项目方向、标准与指导','可复用流程、关键决策、跨团队影响']])+'<p>按真实招聘类别及明确标题优先归类；无等级标题且经验下限1–2年或5年以上才做初/高级参照。3–4年等普通社招保留在JD数据库；资深含Lead/Principal/专家/管理出口，不将国际职级自动当作中国公司标准。</p></section><div class="grid coverage-grid">'+[[s.official,'官网匹配槽位'],[s.secondary,'公开转录匹配'],[s.document,'历史文档'],[s.related,'相邻样本参照'],[s.none,'尚无可用证据']].map(r=>'<div class="card"><div class="metric">'+r[0]+'</div>'+r[1]+'</div>').join('')+'</div><p class="career-source">共140阶段槽位。官网匹配指岗位标题/范围及阶段相关，历史和相邻证据不是同岗同级在招JD。国际招聘为补充，优先国内真实样本。<a href="#jd">招聘证据库 ↗</a></p><div class="career-tools"><input id="career-search" placeholder="搜索岗位、专业分支、公司或技能"><button id="expand-all">展开全部</button><button id="collapse-all" class="secondary">收起全部</button><button id="career-mode" class="secondary">切换导图 / 大纲</button></div><div class="career-layout"><section class="career-map"><div class="career-root">GAME DEV TEAM <small>职业方向</small></div><div id="career-tree"></div></section><section id="career-detail" class="career-detail" aria-live="polite"></section></div>'+v7DocIndex()}
function v7Tree(){let q=$('#career-search').value.trim().toLowerCase();let tracks=curriculumV2.tracks;let groups=[...new Set(tracks.map(t=>t.group))];$('#career-tree').innerHTML=groups.map(g=>{let rs=tracks.map((t,i)=>[t,i]).filter(([t])=>t.group===g&&(!q||JSON.stringify([t.name,t.deliverable,t.tools,...v7Direct(t)]).toLowerCase().includes(q)||t.roleIds.some(id=>careerList().find(r=>r.id===id)?.name.toLowerCase().includes(q))));return rs.length?'<details class="career-group" '+(q||rs.some(([,i])=>i===v7TrackIndex)?'open':'')+'><summary>'+esc(g)+'</summary><div class="career-branches">'+rs.map(([t,i])=>'<details class="career-role" '+(q||i===v7TrackIndex?'open':'')+'><summary>'+esc(t.name)+' <small>'+v7Tiers.filter(x=>v7Coverage(t,x)==='official').length+'/5 官网</small></summary><div class="career-branches">'+['overview',...v7Tiers].map(x=>'<button class="tier-node '+(i===v7TrackIndex&&x===v7Tier?'selected':'')+'" data-v7role="'+i+'" data-v7tier="'+x+'">'+(x==='overview'?'岗位概览':x)+(x==='overview'?'':' <span class="source-chip source-'+v7Coverage(t,x)+'">'+v7Labels[v7Coverage(t,x)]+'</span>')+'</button>').join('')+'</div></details>').join('')+'</div></details>':''}).join('')||'<p>没有匹配岗位。</p>';
$('#career-tree').querySelectorAll('[data-v7role]').forEach(b=>b.onclick=()=>{v7TrackIndex=+b.dataset.v7role;v7Tier=b.dataset.v7tier;$('#career-tree').querySelectorAll('.selected').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');v7Detail();if(innerWidth<850)$('#career-detail').scrollIntoView({behavior:'smooth',block:'start'})})}
function v7Detail(){let t=curriculumV2.tracks[v7TrackIndex],tier=v7Tier,d=v7Direct(t,tier==='overview'?undefined:tier),h=tier==='overview'?[]:v7History(t,tier),rel=tier==='overview'?[]:v7Related(t,tier);let body='<div class="career-crumb">'+esc(t.group)+' / '+esc(t.name)+'</div><h2>'+esc(t.name)+'</h2><div class="tier-pills">'+['overview',...v7Tiers].map(x=>'<button data-v7detail="'+x+'" class="'+(x===tier?'':'secondary')+'">'+(x==='overview'?'概览':x)+'</button>').join('')+'</div>';
if(tier==='overview'){body+='<h3>岗位与学习目标</h3><p><b>软件建议：</b>'+esc(t.tools)+'</p><p><b>产出：</b>'+esc(t.deliverable)+'</p><h3>专业细分与管理出口</h3>'+t.roleIds.map(id=>careerList().find(r=>r.id===id)).filter(Boolean).map(r=>'<details><summary>'+esc(r.name)+'</summary>'+careerParagraphs(r.overview)+'</details>').join('')+'<p class="career-source">原职业路径专业分支保留作技能参考，不假定每个细分有独立职级。</p>'}
else body+='<h3>'+tier+' · '+v7Labels[v7Coverage(t,tier)]+'</h3>';
if(d.length)body+='<h3>真实岗位要求 · '+d.length+' 条</h3>'+d.map(evidenceCard).join('');
if(h.length)body+='<details '+(!d.length?'open':'')+'><summary>历史文档资料（不等于当前招聘）</summary>'+h.map(({r,l})=>'<h3>'+esc(r.name)+' · '+esc(l.name)+'</h3><h4>职责</h4>'+careerParagraphs(l.职责)+'<h4>要求</h4>'+careerParagraphs(l.要求)).join('')+'</details>';
if(tier!=='overview'&&!d.length){body+='<div class="note">本阶段尚未取得完全匹配的详细JD。以下为实际发布过的同岗其他阶段或同类岗位参照，绝不冒充本岗本阶段要求。</div>'+rel.map(j=>'<div class="career-source">相邻证据：'+esc(j.tier)+' · '+esc(j.role)+'</div>'+evidenceCard(j)).join('');if(!rel.length)body+='<p>未取得可用相邻招聘证据。请查看岗位概览及招聘入口。</p>'}
if(tier==='overview'){let other=researchJobs().filter(j=>detailedJob(j)&&j.roleIds.some(id=>t.roleIds.includes(id))&&!d.some(x=>x.url===j.url));if(other.length)body+='<details><summary>相关普通社招及相邻岗位证据 · '+other.length+' 条</summary>'+other.slice(0,15).map(evidenceCard).join('')+'</details>'}
body+='<div class="career-links"><a class="btn" href="'+courseRoleHref(t.name)+'">岗位学习路径</a><a class="btn" href="'+roleResourceHref(t.name)+'">自学资料与书籍</a><a class="btn" href="#cra/'+encodeURIComponent(t.name)+'">就业自评</a><a href="#jd">全部JD ↗</a></div>';$('#career-detail').innerHTML=body;$('#career-detail').querySelectorAll('[data-v7detail]').forEach(b=>b.onclick=()=>{v7Tier=b.dataset.v7detail;v7Detail();v7Tree()})}
function v7CareerInit(pref){let i=curriculumV2.tracks.findIndex(t=>t.name===pref);if(i>=0)v7TrackIndex=i;v7Tree();v7Detail();$('#career-search').oninput=v7Tree;$('#expand-all').onclick=()=>document.querySelectorAll('#career-tree details').forEach(x=>x.open=true);$('#collapse-all').onclick=()=>document.querySelectorAll('#career-tree details').forEach(x=>x.open=false);$('#career-mode').onclick=()=>{v7TreeMode=!v7TreeMode;$('.career-map').classList.toggle('outline',v7TreeMode)}}
function v7Report(){let s=v7Metrics(),j=researchJobs();return v3Report()+'<section class="block"><h2>2026-12-03 · 职级细化与课程证据复核</h2><p>招聘条目 '+j.length+'，新增国内官网索引、海外官方招聘接口详单 '+careerSupplementV7.length+'（含不同地区/申请资格）。140阶段槽位：官网匹配 '+s.official+'，公开转录 '+s.secondary+'，历史文档 '+s.document+'，相邻参考 '+s.related+'，尚无证据 '+s.none+'。同岗同级缺口未伪造。</p><p>逐岗审查28条课程路径，更新真实图例、UE 5.9官方教程、学生自学书单和CRA建议清单。查看<a href="#roles">职业路径</a>、<a href="#jd">招聘数据库</a>及<a href="#courses">课程中心</a>。</p><p><a href="https://github.com/RockyCZhuo/game-career-lab/blob/main/reports/course-reviews/2026-12-03-v7.json" target="_blank" rel="noopener">V7结构化调研、证据缺口与课程审核归档 ↗</a></p></section><section class="block"><h2>在线课程课纲调研与逐课时教案 V8</h2><p>参考64门 Coursera、Domestika、Udemy 公开课程；28岗位各有3–5门来源；完整1688课时具备介绍、具体软件功能、60分钟课堂拆分、具体产出与验收。真实招聘JD优先，不复制平台付费内容。</p><a href="#courses">查看新版课程中心 ↗</a> · <a href="https://github.com/RockyCZhuo/game-career-lab/blob/main/reports/course-reviews/2026-12-03-v8.json" target="_blank" rel="noopener">结构化课纲调研归档 ↗</a></section><section class="block"><h2>2026-12-04 · 视频资源扩充与系统策划教材深化 V9</h2><p>新增 30 条 GMTK 和65条 GDC 官方 YouTube 视频，均按官方播放列表与oEmbed元信息核验；系统策划32课时 Studio 和16课时实战按用户提供教材重新设计，重点把整体、循环、部分、经济平衡、交互、配置和验证连接成原型。</p><a href="#resources">查询新增视频 ↗</a> · <a href="#courses/'+encodeURIComponent('系统策划')+'">系统策划新版课程 ↗</a> · <a href="https://github.com/RockyCZhuo/game-career-lab/blob/main/reports/course-reviews/2026-12-04-v9.json" target="_blank" rel="noopener">来源及课程转化归档 ↗</a></section>'}



function v7DocIndex(){return '<details class="block"><summary>原岗位职业路径文档 · 73 个专业技能分支与管理出口</summary><p>原文档作为历史专业分类参考，包含主策划/主美/主程、外包、客服、直播、分镜、特定技术模块等。企业是否设独立职位及阶段须以JD为准；这一目录不再显示旧职级。</p>'+careerGroups.map(g=>'<details><summary>'+esc(g.name)+' · '+g.roles.length+' 个节点</summary>'+g.roles.map(r=>'<details><summary>'+esc(r.name)+'</summary>'+careerParagraphs(r.overview)+'<p class="career-source">原始文档岗位介绍，非当前招聘JD。</p></details>').join('')+'</details>').join('')+'</details>'}




