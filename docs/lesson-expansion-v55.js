/* V55: student lecture prose prepared per actual course key, not a second teacher agenda. */
function gcl55PhaseTitle(title,index,total){
 const custom={'问题导入':'先看课堂问题','概念与原理':'原理和条件','对照原模板':'读懂文档结构','从体验到目标':'体验怎样转成目标','示范One Page':'一页设计文档示例','学生实际写作':'文档的具体内容','交叉评审':'如何判断文档能否使用','歧义检验':'规则中的歧义','形式元素与可执行条件':'形式元素与可执行条件','示范状态与数据':'状态与数据示例','互动规则验证':'如何验证规则','回归与交接':'回归与交接','识别交接对象':'确认上下游','完整GDD章节':'设计文档的完整结构','示范低保真':'低保真原型的用途','制作可点击原型':'如何表达交互流程','验收':'结果如何判断','回看上一稿':'从旧版本发现问题','测试设计':'设计测试','同伴盲测与迭代':'观察与修改','评审发布':'交付判断'};
 if(custom[title])return custom[title];
 if(index===total-1)return '结果如何判断';
 if(index===0)return '为什么需要这样做';
 if(/示范|试算|复现|诊断|例子/.test(title))return '例子与推导';
 if(/实作|制作|计算|方案|独立|互动|测试|验证/.test(title))return '应用与观察';
 return title.replace(/教师|学生/g,'');
}
function gcl55AgendaChunks(body){
 // This is lesson-specific material from the existing prepared agenda. Remove labels
 // and generic evidence boilerplate that now live in the interaction/assignment panes.
 const s=String(body||'').replace(/\u00a0/g,' ').replace(/工具操作：[^。！？]*(?:。|$)/g,'').replace(/按本课目标提交可编辑成果，记录输入、关键步骤、具体参数或选择、结果及一项可核查的修订或验证[；。]?/g,'').replace(/保留原始参数、计算链、字段单位、版本号和至少一项可复核的失败或边界证据[；。]?/g,'').replace(/清晰呈现[^；。]+的过程、关键结果和至少一项可验证的设计取舍[；。]?/g,'').replace(/按具体交付要件逐项验收[；。]?/g,'').replace(/新书方法证据：|对照新书方法：|教师追加示范：|阶段补充演示：|教师示范：/g,'').replace(/学生将该操作落实至本课已有产出，保留对照、原始证据及异常[。]?/g,'').replace(/完成「[^」]+」[；。]/g,'').replace(/(?:请|让)学生/g,'先').replace(/教师现场/g,'现场').replace(/教师试算/g,'试算').replace(/教师讲解/g,'讲解').replace(/教师展示/g,'展示').replace(/教师演示/g,'示例').replace(/学生再/g,'接下来').replace(/学生独立/g,'独立').replace(/学生/g,'同学').replace(/组长展示/g,'展示').replace(/(^|。\s*)讲述/g,'$1理解');
 return s.split(/[。；]+/).map(x=>x.trim()).filter(x=>x.length>1).map(x=>x.replace(/^[；：、\s]+/,'').trim()).filter(Boolean);
}
function gcl55ClassroomHtml(it,m,t,s,mi,li,p){
 const key=v40LessonKey(t,s,mi,li),note=gcl55Expanded[key];if(!note)return '';
 const agenda=p.agenda||[],seen=new Set(),blocks=[];
 // Do not duplicate the preceding dictionary definitions or repeat the same agenda
 // sentence in multiple phases. The new lecture paragraph always remains visible.
 const canon=x=>String(x||'').replace(/[。；，、:：\s！？]/g,'').trim();
 // Exact operation instructions were deliberately moved to the interaction tab in V54.
 // Keep their conceptual meaning in the authored paragraph, not a second copy of the steps.
 const previousConcepts=[p.v14?.concept,p.v18?.principle,p.v14?.demonstration,p.v18?.operation].filter(Boolean).flatMap(gcl55AgendaChunks);
 previousConcepts.forEach(x=>seen.add(canon(x)));
 for(const [i,a] of agenda.entries()){
  let chunks=gcl55AgendaChunks(a.body).filter(x=>{let k=canon(x);if(!k||seen.has(k))return false;seen.add(k);return true});
  // The first concept phase may already be explained immediately above; the lesson's
  // authored paragraph covers it in the expanded text instead of copying it.
  if(!chunks.length)continue;
  let title=gcl55PhaseTitle(a.title,i,agenda.length);
  blocks.push('<article class="gcl55-phase" data-gcl55-phase="'+i+'"><h4>'+esc(title)+'</h4>'+chunks.map(x=>'<p>'+esc(x)+(/[！？，？]$/.test(x)?'':'。')+'</p>').join('')+'</article>');
 }
 const extra=gcl55ExtraExample(key);
 const source=p.bookReading||p.v18?.loc||p.v14?.reading||'';
 return '<section class="gcl55-lecture" data-gcl55-lesson="'+esc(key)+'" aria-label="课堂展开"><h3>课堂展开</h3><article class="gcl55-main"><h4>'+esc(it.theme)+'</h4><p>'+esc(note)+'</p>'+(extra?'<p class="gcl55-extra-example">'+esc(extra)+'</p>':'')+'</article>'+blocks.join('')+(source?'<p class="gcl55-reading"><b>延伸阅读：</b>'+esc(source)+' <button type="button" class="secondary" data-gcl-go="3">查看参考资料 ↗</button></p>':'')+'<p class="gcl55-next">理解上述原理后，使用互动实验中的材料和实际操作来核对。</p></section>';
}

