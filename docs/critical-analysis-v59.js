/* Critical analysis is included only after an independently authored, source-reviewed
 * bilingual essay exists. No generic/fabricated essay is substituted for missing work. */
function gcl59WordCount(s){
 return (String(s).replace(/\[[\d, ]+\]/g,'').match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)||[]).length;
}
function gcl59AnalysisHtml(key){
 const a=gcl59Analyses[key];if(!gcl61AnalysisEligible.has(key)||!a)return '';
 let count=gcl59WordCount(a.en.join(' '));
 const paragraphs=(ps,lang)=>ps.map(x=>'<p lang="'+lang+'">'+esc(x)+'</p>').join('');
 return '<article class="gcl59-critical" data-gcl59-analysis="'+esc(key)+'" aria-label="批判性游戏分析"><div class="gcl59-heading"><small>CRITICAL GAME ANALYSIS</small><h3>批判性游戏分析</h3></div><h4>'+esc(a.titleZh)+'</h4><p class="gcl59-title-en" lang="en">'+esc(a.title)+'</p><div class="gcl59-meta"><span>研究对象：'+esc(a.game)+'</span><span>英文正文 '+count+' 词</span><span>来源资料细读 · 非亲自实测</span></div><div class="gcl59-prose gcl59-zh">'+paragraphs(a.zh,'zh-CN')+'</div><details class="gcl59-english"><summary><b>English version / 英文全文</b><span>'+count+' words　▾</span></summary><div class="gcl59-prose" lang="en">'+paragraphs(a.en,'en')+'</div></details><div class="gcl59-references"><h5>证据与资料来源</h5><p class="gcl59-scope" lang="en">'+esc(a.scope)+'</p><ol>'+a.sources.map(([name,url])=>'<li>'+(url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+' ↗</a>':esc(name))+'</li>').join('')+'</ol><p class="gcl59-method">分析方法：Clara Fernández-Vara, <i>Introduction to Game Analysis</i>（第3版，2024）第2、4–6章；结合课堂写作指导中的具体论点、细读证据、机制与意义、反思及自检。</p></div></article>';
}
const gcl59ClassroomOld=gcl55ClassroomHtml;
gcl55ClassroomHtml=function(it,m,t,s,mi,li,p){
 const h=gcl59ClassroomOld(it,m,t,s,mi,li,p),key=v40LessonKey(t,s,mi,li),analysis=gcl59AnalysisHtml(key);
 return analysis&&h? h.replace(/<\/section>$/,analysis+'</section>'):h;
};
// Where a more suitable source was located in the existing game library, advertise
// that same game as an extra recommended case for this lesson only.
const gcl59ConceptsOld=gclConcepts;
gclConcepts=function(it,m,t,stage,p){
 const h=gcl59ConceptsOld(it,m,t,stage,p),key=gcl58LessonKey(it,m,t,stage),a=gcl59Analyses[key];
 if(!gcl61AnalysisEligible.has(key)||!a)return h;
 const primary=v53Primary(it,m,t,stage,p),same=(x,y)=>String(x).toLowerCase().normalize('NFKD').replace(/[\W_]/g,'')===String(y).toLowerCase().normalize('NFKD').replace(/[\W_]/g,'');
 if((v53CasePacks[primary]||[]).some(x=>same(x.game,a.game)))return h;
 const source=a.sources.find(x=>x[1]),cite=source?'<a class="v53-case-link" href="'+esc(source[1])+'" target="_blank" rel="noopener noreferrer">'+esc(source[0])+' ↗</a>':'<small>原书案例，详见课时分析。</small>';
 return h.replace('<p class="v53-case-note">','<div class="v53-case-grid"><article class="v53-case gcl59-extra-game"><div class="v53-case-top"><small class="v53-source-chip">补充分析对象</small><h5>'+esc(a.game)+'</h5></div><p>'+esc(a.titleZh)+'</p>'+cite+'</article></div><p class="v53-case-note">');
};
// The methods book was already in the library; refine its recommended chapters.
const gcl59MethodBook=studyBooks.find(b=>/Introduction to Game Analysis/i.test(b.title));
if(gcl59MethodBook){
 gcl59MethodBook.author='Clara Fernández-Vara';
 gcl59MethodBook.focus='游戏的文本性与细读方法；从语境、游戏概述和形式要素中选择证据，提出具体可论证观点，区分游戏内行为、玩家体验、阐释与开发者意图。';
 gcl59MethodBook.loc='2024年第3版：Ch. 2 资料与证据；Ch. 3–5 语境、游戏概述、形式要素；Ch. 6 文章组织与细读（pp. 203–208、223–232、256–257、264–265）；Ch. 7 复查。';
 gcl59MethodBook.practice='选择经过核实的游戏片段；记录场景、行动、规则、反馈、两项证据及一个可检验的限制。完成一篇400–600英文词的论证与完整中文版本，引用原始资料并标明未能确认的部分。';
}
// The supplied analytical sample also points to a well-documented title that was
// absent from the catalogue. Add the canonical game once, with the official source.
if(!gameDatabase.some(g=>/oxygen not included|缺氧/i.test(g.title))){
 const a=gcl59Analyses['2|系统策划|1|3'],id=gameDatabase.length;
 gameDatabase.push({id,title:'Oxygen Not Included（缺氧）',platforms:['steam','pc'],type:'单机 · 殖民地经营模拟',url:a.sources[0][1],source:'Klei 官方产品页 · 游戏机制资料',focus:'资源转换、模拟环境与状态反馈。',exercise:'选择一个虚构游戏对象，分别记录材料输入、产出及其对其他系统状态的影响。',refs:a.sources.filter(x=>x[1]).map(x=>({title:x[0],url:x[1],source:'案例来源'})),methods:[],bookEvidence:[],v30Videos:[],v30Books:[],v30Aliases:['缺氧'],v30Roles:['系统策划','数值策划','游戏数据分析']});
 for(const role of ['系统策划','数值策划','游戏数据分析'])if(v17CaseRoleMap[role])v17CaseRoleMap[role].push([id,'分析游戏内资源转换和反馈关系，区分观察、模型和阐释。']);
}
