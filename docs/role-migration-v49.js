/* V49 safe migration: copy records, never delete either old direction. */
const gcl49MigrationKey='gcl-role-merge-v49';
function gcl49MappedKey(key,allowOverlap=false){let [s,r,m,l]=String(key).split('|');if(!gcl49Aliases.includes(r))return null;let n=+m;if(+s===2){n=gcl49OldIndex(r,n,allowOverlap);if(n==null)return null}else if(+s===3&&r===gcl49Gameplay)n=[0,2,4,5][n]??n;return [s,gcl49Role,n,l].join('|')}
function gcl49MappedArtifact(code,old){let [stage,m,l]=String(code).split('.').map(Number);if(stage===2){m=gcl49OldIndex(old,m,false);if(m==null)return null}else if(stage===3&&old===gcl49Gameplay)m=[0,2,4,5][m]??m;return [stage,m,l].join('.')}
function gcl49Migrate(){
 try{
  if(localStorage.getItem(gcl49MigrationKey))return;
  // Reading and lesson notes: only copy equivalent retained modules, with battle records taking precedence.
  const moveDict=(o)=>{if(!o||typeof o!=='object')return;for(const [k,v] of Object.entries(o)){const n=gcl49MappedKey(k);if(n&&!Object.hasOwn(o,n))o[n]=v}};
  moveDict(v40ReadState);moveDict(gclLearning.lessons);v40SaveLocal(v40ReadKey,v40ReadState);
  if(gclLearning.recent&&gcl49Aliases.includes(gclLearning.recent.role)){let r=gclLearning.recent,n=r.s===2?gcl49OldIndex(r.role,r.mi):r.s===3&&r.role===gcl49Gameplay?([0,2,4,5][r.mi]??0):r.mi;gclLearning.recent={...r,role:gcl49Role,mi:n??0}}
  if(gclLearning.last){for(const old of gcl49Aliases)if(gclLearning.last[old]&&!gclLearning.last[gcl49Role])gclLearning.last[gcl49Role]=gclLearning.last[old]}
  gclStore();
  // Individual documents/flow diagrams are copied under the new lesson key, old keys remain.
  if(typeof localStorage.key==='function')for(let i=localStorage.length-1;i>=0;i--){let k=localStorage.key(i);if(!k)continue;let m=k.match(/^(.*:)([23]\|(?:玩法策划|战斗策划)\|\d+\|\d+)$/);if(m){let after=gcl49MappedKey(m[2]);if(after&&!localStorage.getItem(m[1]+after))localStorage.setItem(m[1]+after,localStorage.getItem(k))}}
  // Do not silently mix different personal project themes.
  if(!gcl47Projects[gcl49Role]){const old=gcl47Projects[gcl49Battle]?gcl49Battle:gcl47Projects[gcl49Gameplay]?gcl49Gameplay:null;if(old){const prev=gcl47Projects[old],copy=JSON.parse(JSON.stringify(prev)),art={};for(const [k,a] of Object.entries(copy.artifacts||{})){let n=gcl49MappedArtifact(k,old);if(n)art[n]=a}copy.role=gcl49Role;copy.artifacts=art;gcl47Projects[gcl49Role]=copy;gcl47Persist()}}
  for(const key of [cra31Key]){let a=JSON.parse(localStorage.getItem(key)||'{}');if(!a[gcl49Role]){let old=a[gcl49Battle]||a[gcl49Gameplay];if(old)a[gcl49Role]=old}if(gcl49Aliases.includes(a.__last))a.__last=gcl49Role;localStorage.setItem(key,JSON.stringify(a))}
  localStorage.setItem(gcl49MigrationKey,'1');
 }catch(e){console.warn('Existing learning files were not removed; role merge migration could retry.',e)}
}
gcl49Migrate();
const gcl49SettingsBase=gcl48SettingsPane;
gcl48SettingsPane=function(t){
 let h=gcl49SettingsBase(t);if(t.name!==gcl49Role)return h;
 let old=[gcl49OldBattle,gcl49OldGameplay].filter(x=>gcl47Projects[x.name]);
 return h+(old.length?'<section class="gcl48-settings"><h3>原岗位项目备份</h3><p>合并教学方向后，旧项目仍保存在当前浏览器。如果原来有两个不同作品，网站不会自动将它们混在一起。可以分别下载原项目。</p>'+old.map(x=>'<button class="secondary" data-gcl49-legacy-project="'+esc(x.name)+'">下载旧「'+esc(x.name)+'」作品 ZIP</button>').join(' ')+'<p data-gcl49-legacy-status role="status"></p></section>':'');
};
if(typeof document.addEventListener==='function')document.addEventListener('click',async e=>{const b=e.target.closest?.('[data-gcl49-legacy-project]');if(!b)return;let t=b.dataset.gcl49LegacyProject===gcl49Battle?gcl49OldBattle:gcl49OldGameplay;const status=b.closest('section').querySelector('[data-gcl49-legacy-status]');b.disabled=true;try{await gcl47Export(t);status.textContent='原项目已导出。'}catch(err){status.textContent='导出未完成：'+err.message}finally{b.disabled=false}});
