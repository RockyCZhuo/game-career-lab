/* Shared, data-level pagination. Filter first, then render at most 40 records. */
const dbPageSize27=40;
const dbPageCount27=n=>Math.max(1,Math.ceil(n/dbPageSize27));
function dbClamp27(n,total){return Math.max(1,Math.min(total,Math.trunc(Number(n))||1))}
function dbPageNumbers27(current,total){
 if(total<=9)return Array.from({length:total},(_,i)=>i+1);
 let keep=[...new Set([1,total,...Array.from({length:5},(_,i)=>current-2+i).filter(x=>x>1&&x<total)])].sort((a,b)=>a-b),a=[];
 for(let x of keep){if(a.length&&x-Number(a.at(-1))>1)a.push('…');a.push(x)}return a
}
function dbPager27(container,p,total,move,{prefix='db',inputId=prefix+'-page',jumpId=prefix+'-jump',prevId=prefix+'-prev',nextId=prefix+'-next',top=null}={}){
 let el=typeof container==='string'?document.querySelector(container):container;if(!el)return;
 p=dbClamp27(p,total);el.classList.add('db-pagination');el.setAttribute('role','navigation');el.setAttribute('aria-label','列表分页');
 el.innerHTML='<div class="db-page-status" aria-live="polite">第 <strong>'+p+'</strong> / '+total+' 页 <span>· 每页最多 40 条</span></div><div class="db-page-nav"><button type="button" id="'+prevId+'" class="secondary db-page-arrow" '+(p===1?'disabled':'')+'>‹ 上一页</button><div class="db-page-numbers">'+dbPageNumbers27(p,total).map(n=>n==='…'?'<span class="db-page-ellipsis" aria-hidden="true">…</span>':'<button type="button" class="secondary db-page-num'+(n===p?' current':'')+'" data-db-page="'+n+'" '+(n===p?'aria-current="page" disabled':'')+' aria-label="第 '+n+' 页">'+n+'</button>').join('')+'</div><button type="button" id="'+nextId+'" class="secondary db-page-arrow" '+(p===total?'disabled':'')+'>下一页 ›</button></div><form class="db-page-jump"><label for="'+inputId+'">跳至</label><input id="'+inputId+'" type="number" inputmode="numeric" min="1" max="'+total+'" step="1" value="'+p+'" aria-label="目标页码"><button type="submit" id="'+jumpId+'" class="secondary">跳转</button></form>';
 const go=n=>move(dbClamp27(n,total)),byId=id=>el.querySelector('#'+id);
 byId(prevId).onclick=()=>go(p-1);byId(nextId).onclick=()=>go(p+1);
 el.querySelectorAll('[data-db-page]').forEach(b=>b.onclick=()=>go(b.dataset.dbPage));
 const jump=e=>{e.preventDefault();go(byId(inputId).value)};
 el.querySelector('.db-page-jump').onsubmit=jump;byId(jumpId).onclick=jump;
 if(top&&total>1){let root=typeof top==='string'?document.querySelector(top):top;if(root){let old=root.querySelector(':scope > .db-pagination-top');if(old)old.remove();let bar=document.createElement('div');bar.className='db-pagination db-pagination-top';root.prepend(bar);dbPager27(bar,p,total,move,{prefix:prefix+'-top'})}}
}
const dbListState27=new WeakMap();
function dbPack27(rows,weight){
 if(!weight){let pages=[];for(let i=0;i<rows.length;i+=dbPageSize27)pages.push(rows.slice(i,i+dbPageSize27));return pages.length?pages:[[]]}
 let pages=[],cur=[],n=0;for(let row of rows){let w=Math.max(1,Number(weight(row))||1);if(cur.length&&n+w>dbPageSize27){pages.push(cur);cur=[];n=0}cur.push(row);n+=w}if(cur.length)pages.push(cur);return pages.length?pages:[[]]
}
function dbList27(selector,rows,render,{keepPage=false,bind=null,weight=null}={}){
 let root=document.querySelector(selector);if(!root)return;
 let pages=dbPack27(rows,weight),previous=dbListState27.get(root),p=dbClamp27(keepPage?previous?.page:1,pages.length),prefix=root.id+'-v27';
 function draw(scroll=false){
  dbListState27.set(root,{page:p});
  root.innerHTML=render(pages[p-1],{page:p,total:pages.length,count:rows.length})+'<div class="db-pagination" id="'+prefix+'-pager"></div>';
  dbPager27(root.querySelector('#'+prefix+'-pager'),p,pages.length,n=>{p=n;draw(true)},{prefix,top:root});
  if(bind)bind(root);
  if(scroll)root.scrollIntoView({block:'start',behavior:'auto'});
 }
 draw();
}
