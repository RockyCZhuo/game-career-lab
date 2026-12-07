/* V36 — browser-native editable DOCX, and a live document preview sharing its data model. */
const gd36Esc=s=>esc(String(s??''));
const gd36X=s=>ed29XmlEscape(String(s??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,''));
function gd36Model(s,mode,blank=false){
 const draft=blank?{}:s.draft||{},modes=mode==='all'?['one','full','feature']:[mode],value=id=>String(draft[id]??'').trim()||'［待填写］';
 const sections=modes.map(key=>({key,label:gdModes[key].label,steps:gdModes[key].steps.map(([title,_,ids])=>({title,rows:ids.map(id=>({label:gdFieldMap[id].label+' / '+gdFieldMap[id].en,value:value(id),empty:!String(draft[id]??'').trim()}))}))}));
 if(mode==='all'||mode==='feature'){
  const t=blank?gdInitState():s;
  const rules=[['初始能源 / Initial energy',t.rules.initial],['维修所需碎片 / Parts required',t.rules.parts],['维修能源成本 / Energy cost',t.rules.cost],['结算奖励 / Reward',t.rules.reward],['重复结算保护 / Duplicate claim guard',t.rules.protect?'启用':'关闭']].map(([label,value])=>({label,value:String(value)}));
  const tests=(t.tests||[]).map(x=>({label:x.id+' · '+x.title,value:(x.pass===null?'N/A':x.pass?'通过':'失败')+'\n预期：'+x.then+'\n实际：'+x.actual}));
  sections.push({key:'evidence',label:'附录 · 教学原型与评审证据',steps:[{title:'规则台当前配置（不是正式游戏配置）',rows:rules},{title:'验收用例运行记录',rows:tests.length?tests:[{label:'测试结果',value:'尚未运行'}]},{title:'同伴评审清单',rows:gdChecklist.map((label,i)=>({label:'检查 '+(i+1),value:(t.review?.[i]?'已勾选：':'待检查：')+label}))},{title:'修订和同伴反馈',rows:['changeLog','peer'].map(id=>({label:gdFieldMap[id].label+' / '+gdFieldMap[id].en,value:value(id),empty:!String(draft[id]??'').trim()}))}]});
 }
 return {title:String(draft.name||'未命名原创项目'),subtitle:mode==='all'?'GDD 文档与证据包':gdModes[mode].label,version:String(draft.version||'草稿'),note:'Game Career Lab · 课堂草稿：待填写项需要补充；字段齐全不代表设计已通过实机验证。'+(mode==='one'?' 一页文档以精炼表达为目标；较长内容可能跨页。':''),sections};
}
const gd36WordMime='application/vnd.openxmlformats-officedocument.wordprocessingml.document';
function gd36Word(s,mode,blank=false){
 const compact=mode==='one',doc=gd36Model(s,mode,blank),ns=ed29NS+'/wordprocessingml/2006/main',relNs=ed29NS+'/package/2006/relationships',relType=ed29NS+'/officeDocument/2006/relationships/';
 const px=(value)=>String(value??'').replace(/\r\n?/g,'\n').split('\n').map((line,i)=>(i?'<w:br/>':'')+'<w:t xml:space="preserve">'+gd36X(line)+'</w:t>').join('');
 const p=(value,style='Normal')=>'<w:p><w:pPr><w:pStyle w:val="'+style+'"/></w:pPr><w:r>'+px(value)+'</w:r></w:p>';
 const tbl=rows=>'<w:tbl><w:tblPr><w:tblW w:w="'+(compact?10466:9638)+'" w:type="dxa"/><w:tblBorders>'+['top','left','bottom','right','insideH','insideV'].map(x=>'<w:'+x+' w:val="single" w:sz="4" w:color="C9D0D9"/>').join('')+'</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="'+(compact?32:75)+'" w:type="dxa"/><w:left w:w="110" w:type="dxa"/><w:bottom w:w="'+(compact?32:75)+'" w:type="dxa"/><w:right w:w="110" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="'+(compact?3900:3450)+'"/><w:gridCol w:w="'+(compact?6566:6188)+'"/></w:tblGrid>'+rows.map(row=>'<w:tr>'+(String(row.value).length<500?'<w:trPr><w:cantSplit/></w:trPr>':'')+'<w:tc><w:tcPr><w:tcW w:w="'+(compact?3900:3450)+'" w:type="dxa"/><w:shd w:val="clear" w:fill="F1F4F8"/></w:tcPr>'+p(row.label,'Field')+'</w:tc><w:tc><w:tcPr><w:tcW w:w="'+(compact?6566:6188)+'" w:type="dxa"/></w:tcPr>'+p(row.value,row.empty?'Placeholder':'Normal')+'</w:tc></w:tr>').join('')+'</w:tbl>';
 const style=(id,name,sz,color,opts={})=>'<w:style w:type="paragraph" w:styleId="'+id+'"'+(id==='Normal'?' w:default="1"':'')+'><w:name w:val="'+name+'"/>'+(id==='Normal'?'':'<w:basedOn w:val="Normal"/>')+'<w:pPr>'+(opts.keep?'<w:keepNext/><w:keepLines/>':'')+'<w:spacing w:before="'+(compact?Math.min(opts.before||0,65):(opts.before||0))+'" w:after="'+(compact?Math.min(opts.after??60,24):(opts.after??60))+'" w:line="'+(compact?230:276)+'" w:lineRule="auto"/>'+(opts.level!==undefined?'<w:outlineLvl w:val="'+opts.level+'"/>':'')+'</w:pPr><w:rPr>'+(opts.bold?'<w:b/>':'')+'<w:color w:val="'+color+'"/><w:sz w:val="'+sz+'"/><w:szCs w:val="'+sz+'"/></w:rPr></w:style>';
 const styles=ed29XmlHead+'<w:styles xmlns:w="'+ns+'"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Microsoft YaHei" w:cs="Calibri"/><w:lang w:val="zh-CN" w:eastAsia="zh-CN"/></w:rPr></w:rPrDefault></w:docDefaults>'+style('Normal','Normal',compact?18:21,'253040')+style('Title','Title',compact?28:34,'17243B',{bold:true,keep:true,after:90})+style('Heading1','heading 1',compact?22:27,'A34D16',{bold:true,keep:true,before:150,level:0})+style('Heading2','heading 2',compact?19:23,'263C53',{bold:true,keep:true,before:130,level:1})+style('Field','Field Label',compact?16:19,'28405C',{bold:true,after:0})+style('Meta','Meta',compact?16:19,'516176',{after:110})+style('Placeholder','Unfilled Field',compact?16:19,'6C7380')+'</w:styles>';
 const body=p(doc.title,'Title')+p(doc.subtitle+'  |  版本：'+doc.version,'Meta')+p(doc.note,'Meta')+doc.sections.map((section,i)=>p(section.label,'Heading1')+section.steps.map(step=>p(step.title,'Heading2')+tbl(step.rows)).join('')).join('')+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="'+(compact?720:960)+'" w:right="'+(compact?720:1134)+'" w:bottom="'+(compact?720:960)+'" w:left="'+(compact?720:1134)+'" w:header="450" w:footer="450" w:gutter="0"/></w:sectPr>';
 const types=ed29XmlHead+'<Types xmlns="'+ed29NS+'/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>';
 const rel=(target,type)=>ed29XmlHead+'<Relationships xmlns="'+relNs+'"><Relationship Id="rId1" Type="'+relType+type+'" Target="'+target+'"/></Relationships>';
 return new Blob([ed29Zip({'[Content_Types].xml':types,'_rels/.rels':rel('word/document.xml','officeDocument'),'word/document.xml':ed29XmlHead+'<w:document xmlns:w="'+ns+'"><w:body>'+body+'</w:body></w:document>','word/_rels/document.xml.rels':rel('styles.xml','styles'),'word/styles.xml':styles})],{type:gd36WordMime});
}
function gd36Download(s,mode,blank=false){
 const blob=gd36Word(s,mode,blank),url=URL.createObjectURL(blob),a=document.createElement('a'),name=(blank?'空白模板':s.draft.name||'未命名项目').replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_').slice(0,64);
 a.href=url;a.download='GCL-'+(mode==='all'?'GDD证据包':mode==='one'?'OnePageGDD':mode==='full'?'FullGDD':'FeatureSpec')+'-'+name+'.docx';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
function gd36Paper(s,mode){
 const doc=gd36Model(s,mode);return '<article class="gd36-paper"><div class="gd36-paper-brand">GAME CAREER LAB / DESIGN DOCUMENT</div><h3>'+gd36Esc(doc.title)+'</h3><div class="gd36-paper-meta">'+gd36Esc(doc.subtitle)+' · 版本 '+gd36Esc(doc.version)+'</div><p class="gd36-paper-note">'+gd36Esc(doc.note)+'</p>'+doc.sections.map(x=>'<section class="gd36-paper-section"><h4>'+gd36Esc(x.label)+'</h4>'+x.steps.map(step=>'<h5>'+gd36Esc(step.title)+'</h5><table><tbody>'+step.rows.map(r=>'<tr><th scope="row">'+gd36Esc(r.label)+'</th><td'+(r.empty?' class="gd36-blank"':'')+'>'+gd36Esc(r.value)+'</td></tr>').join('')+'</tbody></table>').join('')+'</section>').join('')+'</article>';
}
function gd36Preview(s,mode){
 return '<section class="block gd36-preview" aria-label="Word 文档实时预览"><div class="gd36-head"><div><div class="eyebrow">EDITABLE DOCX · A4</div><h2>Word 文档预览</h2></div><span class="tag">实时草稿</span></div><p>按当前填写字段排版，保留中英文栏目、章节标题和原生表格。下方是 A4 版式示意；实际页数由 Word 根据内容和字体分页。</p><div class="cc-actions gd36-actions"><button type="button" data-gd36-export="'+mode+'">下载当前 Word（.docx）</button><button type="button" class="secondary" data-gd36-export="'+mode+'" data-gd36-blank="1">下载空白 Word 模板</button></div><div class="gd36-paper-wrap" data-gd36-paper="'+mode+'">'+gd36Paper(s,mode)+'</div></section>';
}
gdPreview=gd36Preview;
const gd36ReviewPrev=gdReviewHtml;gdReviewHtml=s=>gd36ReviewPrev(s)+gd36Preview(s,'all');
const gd36InitPrev=gdInit;gdInit=function(pref=''){
 gd36InitPrev(pref);
 const out=$('#gd-content'),mode=pref.split('/')[0];if(!out)return;
 // Original input/button handlers save first. Refresh review and rule board evidence without touching the editable fields.
 const refresh=()=>{const paper=out.querySelector?.('[data-gd36-paper]');if(paper)paper.innerHTML=gd36Paper(gdLoad(),paper.dataset.gd36Paper)};
 out.addEventListener('click',e=>{const b=e.target.closest('[data-gd36-export]');if(b){gd36Download(gdLoad(),b.dataset.gd36Export,b.dataset.gd36Blank==='1');return}if(mode==='review'||e.target.closest('#gd-rule-board'))refresh()});
 out.addEventListener('input',e=>{if(mode==='review'&&e.target.dataset.gdField)refresh()});
 out.addEventListener('change',e=>{if(mode==='review'||e.target.closest('#gd-rule-board'))refresh()});
 const button=out.querySelector?.('#gd-download,#gd-all-download');
 if(button){const b=document.createElement('button');b.type='button';b.dataset.gd36Export=mode==='review'?'all':mode;b.textContent='下载 Word（.docx）';button.parentElement.insertBefore(b,button)}
};
