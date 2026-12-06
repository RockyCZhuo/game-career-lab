/* CRA software recommendations: do not change the persistent legacy check keys or other checklist sections. */
const cra33OriginalCheckList=craCheckList;
function cra33FeatureGroups(role,tier,index){
 const entry=cra33Links[role]?.[tier]?.[index];
 if(!entry)return [];
 return entry.split('|').map(s=>{let [name,lessons='',manuals='',match='']=s.split('~');return {name,lessons:lessons.split(',').filter(Boolean).map(ref=>{let at=ref.lastIndexOf('@'),r=at<0?role:ref.slice(0,at),token=at<0?ref:ref.slice(at+1),[stage,mi,li]=token.split('.').map(Number),t=curriculumV2.tracks.find(x=>x.name===r),l=t&&cra31Lessons(t).find(x=>x.stage===stage&&x.mi===mi&&x.li===li);return l?{...l,role:r}:null}).filter(Boolean),
 manuals:manuals.split(',').filter(Boolean).map(v=>{let [id,doc]=v.split(':'),topic=v19EngineTopics.find(x=>x.id===id),d=doc&&topic?.engines.flat().find(x=>x.id===doc);return topic&&(!doc||d)?{id,title:topic.title,doc:d||null,href:'#engines/'+encodeURIComponent(id+(doc?'~'+doc:''))}:null}).filter(Boolean),related:match==='related'}});
}
function cra33FeatureHtml(f,role){return '<div class="cra33-feature"><strong>'+esc(f.name)+'</strong>'+(f.related?'<small class="cra33-related">延伸关联 · 此课练习相邻能力；非该软件完整操作教程</small>':'')+'<div class="cra33-feature-links">'+f.lessons.map(l=>'<a class="cra33-link course" target="_blank" rel="noopener" href="'+esc(l.href)+'" title="'+esc(l.role+' · '+l.module+' · '+l.theme)+'"><span>课程</span>'+esc(l.role!==role?l.role+' · ':'')+esc(l.theme)+' ↗</a>').join('')+f.manuals.map(m=>'<a class="cra33-link manual" target="_blank" rel="noopener" href="'+esc(m.href)+'" title="'+esc(m.doc?.title||m.title)+'"><span>手册</span>'+esc(m.doc?m.doc.engine+' · '+m.doc.title:m.title)+' ↗</a>').join('')+'</div></div>'}
craCheckList=function(t,i,k,str){
 if(i!==0)return cra33OriginalCheckList(t,i,k,str);
 const checked=craCheckState()[t.name]||{};
 return '<div class="cra-checklist cra33-checklist">'+str.split(/[；;]/).map((s,n)=>{let key=i+'-'+k+'-'+n,features=cra33FeatureGroups(t.name,k,n);return '<div class="cra33-check-group"><label class="cra-check-item"><input type="checkbox" data-advice-check="'+key+'" '+(checked[key]?'checked':'')+'><span>'+esc(s.trim())+'</span></label><div class="cra33-feature-list">'+features.map(f=>cra33FeatureHtml(f,t.name)).join('')+'</div></div>'}).join('')+'</div>';
};
const cra33AdviceBase=craAdviceHtml;
craAdviceHtml=function(t,scores,platform){return cra33AdviceBase(t,scores,platform).replace('<h3>掌握软件与具体功能</h3>','<h3>掌握软件与具体功能</h3><p class="cra33-explain">从每组软件功能直接进入对应课时，或进入 UE / Unity / Godot 官方手册的功能分组。跨岗位课程注明岗位；标为「延伸关联」的内容尚非专门软件操作课，不能代替完整工具教程。学习链接在新标签页打开，保留当前评分和勾选。练习完成后再勾选该项。</p>')};
