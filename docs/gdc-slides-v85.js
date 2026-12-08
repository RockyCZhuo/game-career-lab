/* GDC public slides: title matches come from the official slides-only catalogue.
   Direct PDF links are added only after a real HTTP PDF response. */
function gcl85VideoId(href){
 const u=String(href||'');
 const m=u.match(/(?:youtube\.com\/(?:watch\?[^#]*?\bv=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})(?=[^A-Za-z0-9_-]|$)/i);
 return m?m[1]:null;
}
function gcl85FileFor(href){
 const id=gcl85VideoId(href),entry=id&&gcl85SlideByVideo[id];
 return entry?{id,session:entry[0],file:entry[1]||'',title:entry[2]||'',format:entry[3]||'',clip:!!entry[4]}:null;
}
function gcl85Decorate(root){
 if(!root||typeof root.querySelectorAll!=='function')return;
 const anchors=[...root.querySelectorAll('a[href*="youtube.com/"],a[href*="youtu.be/"]')];
 if(root.matches?.('a[href*="youtube.com/"],a[href*="youtu.be/"]'))anchors.unshift(root);
 for(const a of anchors){
  const r=gcl85FileFor(a.getAttribute('href'));const old=a.nextElementSibling;if(old?.dataset?.gcl85Video&&old.dataset.gcl85Video!==r?.id)old.remove();if(!r)continue;if(a.dataset.gcl85File===r.id&&a.nextElementSibling?.dataset?.gcl85Video===r.id)continue;
  if(a.nextElementSibling?.dataset?.gcl85Video===r.id){a.dataset.gcl85File=r.id;continue;}
  const link=document.createElement('a');link.className='gcl85-file-link';link.dataset.gcl85Video=r.id;link.href=r.file||r.session;link.target='_blank';link.rel='noopener noreferrer';
  link.textContent=r.file?(r.clip?'完整演讲 ':'')+(r.format||'文件')+' 讲稿 ↗':'官方讲稿页 ↗';link.title=r.file?'已核验 GDC 官方讲稿文件；'+r.title:'已匹配 GDC 官方公开幻灯片目录；在原页查看讲稿。'+r.title;link.setAttribute('aria-label',link.textContent+'：'+r.title);
  a.dataset.gcl85File=r.id;a.after(link);
 }
}
if(typeof v17CatalogHtml==='function'){const gcl85OldCatalog=v17CatalogHtml;v17CatalogHtml=function(){return gcl85OldCatalog().replace('<div id="gdc-results"></div>','<p class="career-source">附有公开讲稿的视频会显示 PDF（或其他原始文件）入口；已匹配但文件尚未独立核验的显示官方讲稿页。未显示讲稿不代表该视频一定没有讲稿。<a href="https://gdcvault.com/help.php" target="_blank" rel="noopener noreferrer">GDC 讲稿政策 ↗</a></p><div id="gdc-results"></div>')}}
if(typeof document!=='undefined'&&typeof MutationObserver!=='undefined'){
 const gcl85Start=()=>{
  if(!document.body)return;gcl85Decorate(document.body);
  const observer=new MutationObserver(records=>{for(const record of records){for(const n of record.addedNodes)if(n.nodeType===1)gcl85Decorate(n);if(record.type==='attributes'&&record.target.nodeType===1){delete record.target.dataset.gcl85File;gcl85Decorate(record.target)}}});
  observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',gcl85Start,{once:true});else gcl85Start();
}
