/* V15 career data presentation. All source claims and teaching synthesis are visually separate. */
const v15OfficialPortalCount=v15PortalRows.filter(p=>p[6]==='positions').length;
function v15SplitOriginal(paragraphs){
 const out=[];
 for(let raw of Array.isArray(paragraphs)?paragraphs:[paragraphs]){
  let s=String(raw??'').replace(/\r\n?/g,'\n').replace(/\u200b/g,'\n').trim();if(!s)continue;
  const marks=[...s.matchAll(/(^|[。！？；;：:\n\s])\s*([1-9]\d?)[.．、）)]\s*|(?<![\dA-Za-z])([1-9]\d?)、\s*/g)].map(m=>({start:m.index+(m[1]?.length||0),end:m.index+m[0].length}));
  if(marks.length){
   const prefix=s.slice(0,marks[0].start).trim();if(prefix)out.push(prefix);
   for(let i=0;i<marks.length;i++){const a=s.slice(marks[i].end,marks[i+1]?.start??s.length).trim();if(a)out.push(a)}
  }else{
   let bits=s.split(/\n+/).flatMap(p=>p.length>170?p.split(/(?<=[。！？；;])/):p.includes('；')?p.split(/(?<=；)/):[p]);
   out.push(...bits.map(x=>x.trim()).filter(Boolean));
  }
 }
 return out;
}
function v15List(items,cls='v15-numbered'){
 return '<ol class="'+cls+'">'+items.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol>';
}
function v15TitledList(items,cls='v15-numbered'){
 return '<ol class="'+cls+'">'+items.map(([title,body])=>'<li><strong>'+esc(title)+'</strong><span>'+esc(body)+'</span></li>').join('')+'</ol>';
}
careerParagraphs=function(a){let rows=v15SplitOriginal(a);return rows.length?v15List(rows,'v15-numbered v15-document-copy'):'<p class="career-source">原文未提供该节点的具体岗位说明；新版教研归纳单独展示。</p>'};
function v15Channel(j){if(j.sourceChannel)return j.sourceChannel;if(/liepin\.com/i.test(j.url||''))return '猎聘';if(/(?:^|\.)58\.com/i.test(j.url||''))return '58同城';return ['A','A2'].includes(j.evidence)?'企业招聘官网':'其他公开来源'}
function v15EvidenceName(j){return j.evidence==='A'?'官网详细JD':j.evidence==='A2'?'官网公开摘要':j.evidence==='B'?'第三方详细岗位':'列表/线索 · 需复核'}
function v15SourceCard(j){
 return '<article class="v15-source-sample"><div><span class="source-chip source-'+(['A','A2'].includes(j.evidence)?'official':j.evidence==='B'?'secondary':'lead')+'">'+esc(v15EvidenceName(j))+'</span><small>'+esc(v15Channel(j))+' · '+esc(j.checkedAt||'日期未标')+'</small></div><a href="'+esc(j.url)+'" target="_blank" rel="noopener noreferrer">'+esc(j.company)+' · '+esc(j.role)+' ↗</a><small>'+esc(j.city||'地点未标')+' ｜ '+esc(j.tier||'阶段未标')+' ｜ '+esc(j.years||'年限未标')+'</small><p>'+esc(j.description||'以原页为准')+'</p>'+(j.evidence==='C'?'<p class="career-source">'+esc(j.status||'详情待确认')+'</p>':'')+'</article>';
}
function v15Rank(j,ids=[]){
 const exact=j.roleIds?.some(id=>ids.includes(id))?0:50;
 const e={A:0,A2:2,B:4,C:9}[j.evidence]??12;
 const recent=j.researchVersion==='V15'?0:2;
 const domestic=/中国|上海|广州|深圳|成都|苏州|北京|福州|杭州|武汉|南京|哈尔滨|西安/.test(j.city||'')?0:1;
 return exact+e+recent+domestic;
}
function v15Unique(list){let seen=new Set();return list.filter(j=>{let k=j.company+'|'+j.role;if(seen.has(k))return false;seen.add(k);return true})}
function v15SamplesFor(ids,limit=4,{management=false,includeOther=false}={}){
 const pool=researchJobs().filter(j=>j.roleIds?.some(id=>ids.includes(id))&&(includeOther||management===!!(j.management||j.tier==='管理出口')));
 return v15Unique(pool.sort((a,b)=>v15Rank(a,ids)-v15Rank(b,ids))).slice(0,limit);
}
function v15NodeDetail(r,{index=false}={}){
 const n=v15RoleNotes[r.id],jobs=v15SamplesFor([r.id],3,{includeOther:true});
 const original=r.overview.length?'<details class="v15-original"><summary>原文说明 · 编号整理（'+v15SplitOriginal(r.overview).length+' 条）</summary><p class="career-source">来源：《游戏开发岗位职业路径-1.docx》；保留原意及原文，调整列表结构。原文为历史岗位分类，不等于当前招聘。</p>'+careerParagraphs(r.overview)+'</details>':'<p class="career-source">原Word文档仅列该岗位/技能节点名称，未提供具体说明。上方为新增教研归纳，非原文。</p>';
 return '<details class="v15-node" '+(index?'':'')+'><summary><span>'+esc(r.name)+'</span><span class="v15-kind">'+esc(n?.kind||'历史节点')+'</span></summary><div class="v15-node-body"><div class="v15-mini-heading">新增专业职责与能力归纳</div>'+v15List(n?.points||[])+original+(jobs.length?'<details class="v15-linked"><summary>关联招聘样本 '+jobs.length+' 条（可能覆盖该技能，不等于独立岗位）</summary>'+jobs.map(v15SourceCard).join('')+'</details>':'<p class="career-source">暂无已映射的独立职位证据；该节点可能是项目内专业组件或管理职责。</p>')+'</div></details>';
}
function v15ManagementSamples(t,c){
 const rank=j=>(j.roleIds.some(id=>t.roleIds.includes(id))?0:30)+v15Rank(j,[...t.roleIds,...c.exitIds]);
 const scoped=researchJobs().filter(j=>j.roleIds.some(id=>[...t.roleIds,...c.exitIds].includes(id))&&(j.management||j.tier==='管理出口'||j.tier==='资深'&&/Principal|首席|专家|负责人|Lead/i.test(j.role)));
 const rows=v15Unique(scoped.sort((a,b)=>rank(a)-rank(b)));
 // A senior IC is visibly different from a management posting.
 return rows.slice(0,5)
}
function v15BranchSection(t){
 const c=v15Tracks[t.name];if(!c)throw Error('V15 missing track '+t.name);
 const branches=t.roleIds.map(id=>careerList().find(r=>r.id===id)).filter(Boolean);
 const exitNodes=c.exitIds.map(id=>careerList().find(r=>r.id===id)).filter(Boolean).filter(r=>!branches.includes(r));
 const direct=v15SamplesFor(t.roleIds,5);
 const exits=v15ManagementSamples(t,c);
 return '<section class="v15-career-branch"><div class="v15-branch-heading"><div class="eyebrow">SPECIALISMS & CAREER EXITS · V15</div><h3>专业细分以及管理出口</h3><p>专业方向反映公开岗位任务及原职业路径的分工。部分是项目内职责或技能，不代表企业一定单列职位。资深专家（IC）与管理路线并列，管理并非晋升必经阶段。</p></div>'+
 '<article class="v15-specialties"><h4><span class="v15-section-number">01</span> 专业细分方向</h4>'+v15TitledList(c.specialties,'v15-numbered v15-titled')+(direct.length?'<details class="v15-linked"><summary>本岗位相关招聘证据 · '+direct.length+' 条</summary><div class="v15-samples">'+direct.map(v15SourceCard).join('')+'</div></details>':'<p class="career-source">尚未得到同类型的可映射岗位；逐级岗位证据仍以本页其他栏为准。</p>')+'</article>'+
 '<article class="v15-management"><h4><span class="v15-section-number">02</span> 专业专家与管理出口</h4>'+v15TitledList(c.exits,'v15-numbered v15-titled')+'<p class="career-source">这些是可能的职业方向和职责差异，不是统一职级、年限或晋升承诺。岗位名称与管理权限须依实际公司JD核对。</p>'+(exits.length?'<details class="v15-linked"><summary>企业发布的管理 / 资深专业岗位样本 · '+exits.length+' 条</summary><div class="v15-samples">'+exits.map(v15SourceCard).join('')+'</div></details>':'<p class="career-source">未取得本方向直接管理岗详细JD；此处保留可能成长方向，不补造招聘证据。</p>')+'</article>'+
 '<article class="v15-doc-branches"><h4><span class="v15-section-number">03</span> 原文档专业节点（可展开）</h4>'+branches.map(r=>v15NodeDetail(r)).join('')+'<h5>关联管理/协作节点</h5>'+exitNodes.map(r=>v15NodeDetail(r)).join('')+'<p class="career-source">每个节点均有编号化新增说明；原文已有介绍另列为编号原文，不将教研新增文字冒充原档案。</p></article></section>';
}
function v15SearchText(t){const c=v15Tracks[t.name];return [c?.specialties,c?.exits,...[...t.roleIds,...(c?.exitIds||[])].map(id=>[careerList().find(r=>r.id===id)?.name,v15RoleNotes[id]?.points])]}
v7DocIndex=function(){
 return '<details class="block v15-doc-index"><summary>原岗位职业路径文档 · '+careerList().length+' 个专业技能分支与管理出口 （编号化）</summary><p>重新核对《游戏开发岗位职业路径-1.docx》，538段非空原文与既有提取完全一致。历史说明用编号列示；原文无正文的节点根据岗位分工和公开招聘做独立教研归纳。保留原文，旧中级职级不重新引入五阶段路径。</p>'+careerGroups.map(g=>'<details class="v15-node-group"><summary>'+esc(g.name)+' · '+g.roles.length+' 个节点</summary>'+g.roles.map(r=>v15NodeDetail(r,{index:true})).join('')+'</details>').join('')+'</details>';
};
function v15PortalPanel({compact=false}={}){
 const portals=Object.values(v15Portals),sampled=portals.filter(p=>p.kind==='positions'),directory=portals.filter(p=>p.kind==='directory');
 const one=p=>'<article class="v15-portal-card"><div class="v15-portal-top"><h4>'+esc(p.company)+'</h4><span class="tag">'+(p.kind==='positions'?'官方岗位样本':'入口/待详单')+'</span></div><p class="career-source">'+esc(p.region)+'</p><p>'+esc(p.note)+'</p><div class="v15-portal-actions"><a href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer">官方招聘入口 ↗</a>'+((p.evidenceUrl!==p.url)?'<a href="'+esc(p.evidenceUrl)+'" target="_blank" rel="noopener noreferrer">核查来源 ↗</a>':'')+'</div>'+(p.kind==='positions'?'<small>'+v15Jobs.filter(j=>j.portalId===p.id).length+' 条本次岗位记录（详细及列表）</small>':'')+'</article>';
 return '<details class="block v15-portal-directory" '+(compact?'':'open')+'><summary>招聘网站及新增企业官方招聘来源 · '+sampled.length+' 家有岗位样本 · '+directory.length+' 家补充入口</summary><p>核查日期：2026-12-04。企业自身域名或企业正式招聘系统与第三方平台分开；公开索引及历史详情不保证仍在招聘。国际样本用于对比专业职责及管理分工，投递资格、地点和语言不同。</p><h3>新增第三方招聘平台</h3><div class="v15-platform-grid">'+v15Platforms.map(p=>'<article class="v15-platform"><h4>'+esc(p.name)+'</h4><p>'+esc(p.note)+'</p><a href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer">进入招聘网站 ↗</a><a href="'+esc(p.category)+'" target="_blank" rel="noopener noreferrer">相关分类 ↗</a><small>'+v15Jobs.filter(j=>j.sourceChannel===p.name).length+' 条公开岗位样本（含细节不足线索）</small></article>').join('')+'</div><h3>新增官网 · 已取得具体岗位标题或详情</h3><div class="v15-portal-grid">'+sampled.map(one).join('')+'</div><details><summary>补充招聘入口 · '+directory.length+' 家（未计入有官网岗位样本的数量）</summary><div class="v15-portal-grid">'+directory.map(one).join('')+'</div></details></details>';
}
const v15PrevCareerUI=v7CareerUI;
v7CareerUI=function(){return v15PrevCareerUI().replace('<div class="career-tools">',v15PortalPanel({compact:true})+'<div class="career-tools">')};
evidenceCard=function(j){
 let cls=['A','A2'].includes(j.evidence)?'official':j.evidence==='B'?'secondary':'lead';
 let ds=v15SplitOriginal(j.description),rs=v15SplitOriginal(j.requirements);
 return '<article class="jd-evidence v15-jd" data-channel="'+esc(v15Channel(j))+'"><div class="v15-jd-tags"><span class="tag source-'+cls+'">'+esc(j.confidence)+'</span><span class="tag">'+esc(v15Channel(j))+'</span>'+(j.researchVersion==='V15'?'<span class="tag v15-new">本次新增</span>':'')+'</div><h3>'+esc(j.company)+' · '+esc(j.role)+'</h3><p class="career-source">'+esc(j.city||'未标地点')+' ｜ '+esc(j.years||j.level||'年限未标')+' ｜ '+esc(j.levelBasis||'')+'</p><h4>岗位职责（摘要）</h4>'+v15List(ds.length?ds:['原文未提供'])+'<h4>任职要求（摘要）</h4>'+v15List(rs.length?rs:['原文未提供'])+'<p><b>学习工具 / 作品：</b>'+esc(j.tools||'原文未指定')+' · '+esc(j.portfolio||'原文未明确')+'</p><p class="career-source">发布/更新：'+esc(j.publishedAt||'未标明')+' ｜ 核查：'+esc(j.checkedAt||'未标明')+'<br>'+esc(j.status||'以企业最新公告为准')+'</p><a target="_blank" rel="noopener noreferrer" href="'+esc(j.url)+'">职位详情 / 列表来源 ↗</a>'+(j.officialUrl&&j.officialUrl!==j.url?'　<a target="_blank" rel="noopener noreferrer" href="'+esc(j.officialUrl)+'">官方招聘入口 ↗</a>':'')+'</article>';
}
const v15PrevJd=v4Jd;
const v15SourceOptions=['全部来源渠道','企业招聘官网','猎聘','58同城','高校就业平台','其他公开来源','本次新增（V15）'];
v4Jd=function(){
 return v15PrevJd().replace('<h2>岗位证据检索</h2>',v15PortalPanel()+'<h2>岗位证据检索</h2>').replace('<div id="v4-jd-list"></div>','<div class="v15-filter-row"><label for="v15-jd-source">招聘来源渠道</label>'+choose('v15-jd-source',v15SourceOptions)+'</div><div id="v4-jd-list"></div>');
};
v4JDInit=function(){
 let js=researchJobs(),cs=['全部企业',...new Set(js.map(x=>x.company))],ts=['全部职级',...new Set(js.map(x=>x.tier))];
 function set(){let q=$('#v4-jd-search').value.toLowerCase(),c=+$('#v4-jd-company').value||0,t=+$('#v4-jd-tier').value||0,e=+$('#v4-jd-evidence').value||0,s=+$('#v15-jd-source').value||0;
 let list=js.filter(j=>(!c||j.company===cs[c])&&(!t||j.tier===ts[t])&&(!e||(e===1&&detailedJob(j)&&['A','A2'].includes(j.evidence))||(e===2&&detailedJob(j)&&j.evidence==='B')||(e===3&&!detailedJob(j)))&&(!s||(s===6?j.researchVersion==='V15':v15Channel(j)===v15SourceOptions[s]))&&(JSON.stringify(j)+' '+v15Channel(j)).toLowerCase().includes(q));
 $('#v4-jd-list').innerHTML='<p class="v15-results-count">'+list.length+' 条记录 · '+list.filter(detailedJob).length+' 条含较完整职责和要求 · '+list.filter(j=>j.researchVersion==='V15').length+' 条本次新增</p><div class="evidence-grid">'+(list.length?list.map(evidenceCard).join(''):'<p>当前条件无记录，请调整筛选条件。')+'</div>';
 }
 ['#v4-jd-search','#v4-jd-company','#v4-jd-tier','#v4-jd-evidence','#v15-jd-source'].forEach((s,i)=>$(s)[i?'onchange':'oninput']=set);set();
};
const v15PrevReport=v7Report;
v7Report=function(){return v15PrevReport()+'<section class="block"><div class="eyebrow">V15 · 2026-12-04</div><h2>职业路径细分、管理出口与招聘来源调研</h2><p>新增'+v15OfficialPortalCount+'家有官网具体岗位样本的游戏企业，另保留'+(v15PortalRows.length-v15OfficialPortalCount)+'家补充招聘入口；加入猎聘、58同城及'+v15Jobs.length+'条公开岗位样本，按详细官网、列表/部分职责和第三方证据分级。28条职业路径及73个原文专业/管理节点已经编号化并补充教研归纳。</p><p>管理岗与专家IC路线分开；公开招聘中的职级、用工、地区与条件如实显示。原文历史说明与新调研分开。</p><a href="#roles">查看职业路径 ↗</a> · <a href="#jd">查看招聘来源与JD ↗</a> · <a href="https://github.com/RockyCZhuo/game-career-lab/blob/main/reports/company-surveys/2026-12-04-v15.json" target="_blank" rel="noopener noreferrer">V15调研归档 ↗</a></section>'};
