/* V151 — fictional grid-based game AI sandbox, using abstract moving tokens. */
const A151={w:22,h:15,cell:32,states:['巡逻','察觉','追踪','接触反馈','恢复','归位','未找到路径']};
function a151Map(preset='loop'){
 let m=Array.from({length:A151.h},(_,y)=>Array.from({length:A151.w},(_,x)=>x===0||y===0||x===A151.w-1||y===A151.h-1?'wall':'floor'));
 const set=(x,y,t)=>{if(m[y]?.[x]!=null)m[y][x]=t};
 if(preset==='maze'||preset==='loop'){for(let y=2;y<13;y++)if(![4,10].includes(y))set(10,y,'wall');for(let x=3;x<9;x++)if(x!==6)set(x,6,'wall');for(let x=12;x<19;x++)if(x!==16)set(x,8,'wall')}
 if(preset==='stuck'){for(let y=2;y<13;y++)set(11,y,'wall');for(let x=2;x<10;x++)set(x,5,'wall');set(6,5,'floor')}
 if(preset==='open'){for(let x=7;x<15;x++)set(x,7,'wall');set(10,7,'floor')}
 set(2,2,'spawn');set(19,12,'goal');set(5,4,'patrol');set(7,10,'patrol');set(16,4,'patrol');set(15,11,'patrol');set(5,11,'agent');set(16,3,'agent');set(18,10,'agent');set(3,9,'marker');
 return m;
}
const a151Dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const a151Key=(x,y)=>x+','+y;
function a151Cells(m,t){let out=[];m.forEach((r,y)=>r.forEach((v,x)=>{if(v===t)out.push({x,y})}));return out}
function a151Walk(m,x,y){return m[y]?.[x]!=null&&m[y][x]!=='wall'}
function a151Neighbors(m,x,y){return [[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>({x:x+dx,y:y+dy})).filter(q=>a151Walk(m,q.x,q.y))}
function a151Path(m,s,t,greedy=false){
 if(!s||!t||!a151Walk(m,t.x,t.y))return [];
 if(greedy){let b=a151Neighbors(m,s.x,s.y).sort((a,b)=>a151Dist(a,t)-a151Dist(b,t))[0];return b&&a151Dist(b,t)<a151Dist(s,t)?[b]:[]}
 let q=[{x:s.x,y:s.y}],seen=new Set([a151Key(s.x,s.y)]),previous=new Map(),end=a151Key(t.x,t.y);
 for(let i=0;i<q.length;i++){let p=q[i],k=a151Key(p.x,p.y);if(k===end){let path=[];while(k!==a151Key(s.x,s.y)){let [x,y]=k.split(',').map(Number);path.unshift({x,y});k=previous.get(k)}return path}
 for(const n of a151Neighbors(m,p.x,p.y)){let id=a151Key(n.x,n.y);if(!seen.has(id)){seen.add(id);previous.set(id,k);q.push(n)}}}return [];
}
function a151Line(m,a,b){let dx=Math.abs(b.x-a.x),dy=-Math.abs(b.y-a.y),sx=a.x<b.x?1:-1,sy=a.y<b.y?1:-1,err=dx+dy,x=a.x,y=a.y;for(let i=0;i<100;i++){if(x===b.x&&y===b.y)return true;if(!a151Walk(m,x,y))return false;let v=2*err;if(v>=dy){err+=dy;x+=sx}if(v<=dx){err+=dx;y+=sy}}return false}
function a151Init(m){
 let spawn=a151Cells(m,'spawn')[0]||{x:2,y:2},pts=a151Cells(m,'patrol'),agents=a151Cells(m,'agent').map((a,i)=>({id:i+1,x:a.x,y:a.y,home:{...a},role:['巡游','追逐','守点'][i%3],state:'巡逻',target:null,route:[],clock:0,seenFor:0,memory:0,recover:0,patrol:i,stuck:0,changes:0,steps:0,contacts:0}));
 return {player:{...spawn},spawn,agents,pts,time:0,playerClock:0,reached:0,contacts:0,events:[],heat:{},steps:0,signal:0};
}
function a151Log(s,a,text){s.events.push({t:+s.time.toFixed(1),id:a?.id||0,text});if(s.events.length>120)s.events.shift()}
function a151State(s,a,st){if(a.state!==st){a.state=st;a.changes++;a151Log(s,a,st)}}
function a151Step(m,s,keys,dt,cfg){
 s.time+=dt;s.signal=Math.max(0,s.signal-dt);s.playerClock+=dt;
 if(keys.signal){keys.signal=false;s.signal=2;a151Log(s,null,'玩家触发虚拟信号')}
 if(s.playerClock>=1/cfg.playerSpeed){
  s.playerClock=0;let dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
  if(dx&&dy)dy=0;if((dx||dy)&&a151Walk(m,s.player.x+dx,s.player.y+dy)){s.player.x+=dx;s.player.y+=dy;s.steps++;let p=a151Key(s.player.x,s.player.y);s.heat[p]=(s.heat[p]||0)+1;if(m[s.player.y][s.player.x]==='goal'){s.reached++;a151Log(s,null,'玩家到达目标点');s.player={...s.spawn}}}
 }
 for(const a of s.agents){
  const dist=a151Dist(a,s.player),visible=dist<=cfg.range&&(cfg.occlusion===false||a151Line(m,a,s.player)),signal=cfg.signal&&s.signal>0&&dist<=cfg.range+2;
  if(visible||signal){a.seenFor+=dt;a.memory=cfg.memory;a.target={...s.player}}else{a.seenFor=0;a.memory=Math.max(0,a.memory-dt)}
  if(a.recover>0){a.recover-=dt;a151State(s,a,'恢复');continue}
  if(dist===0){a.contacts++;s.contacts++;a151State(s,a,'接触反馈');a151Log(s,a,'接触反馈：玩家返回起点');a.recover=cfg.recover;s.player={...s.spawn};continue}
  if(visible||signal){if(a.seenFor>=cfg.delay){a151State(s,a,'追踪')}else a151State(s,a,'察觉')}
  else if(a.memory>0&&a.target)a151State(s,a,'追踪');
  else if((a.repath||cfg.returnHome&&a151Dist(a,a.home)>cfg.leash)&&a151Dist(a,a.home)>0){a151State(s,a,'归位');a.target={...a.home}}
  else{a.repath=false;a151State(s,a,'巡逻');if(a.role==='守点'){a.target={...a.home}}else{let pts=s.pts.length?s.pts:[a.home],i=a.patrol%pts.length;a.target=pts[i];if(a151Dist(a,a.target)===0){a.patrol++;a.target=pts[a.patrol%pts.length]}}}
  if(a.state==='察觉')continue;
  if(a.state==='追踪'&&a.role==='守点'&&a151Dist(a,a.home)>cfg.leash){a151State(s,a,'归位');a.target={...a.home};a.memory=0}
  a.clock+=dt;let speed=cfg.speed*(a.role==='追逐'?1.15:a.role==='守点'?.82:1);
  if(a.clock<1/speed)continue;a.clock=0;a.route=a151Path(m,a,a.target,cfg.nav==='greedy');
  if(a.route.length){let q=a.route[0];a.x=q.x;a.y=q.y;a.steps++;a.stuck=0}
  else if(a.target&&a151Dist(a,a.target)>0){a.stuck++;if(a.stuck>=2){a151State(s,a,'未找到路径');a151Log(s,a,'目标不可达或局部路线阻塞');if(cfg.fallback){a.target={...a.home};a.memory=0;a.repath=true;a.route=a151Path(m,a,a.home);a.stuck=0}}}
 }
}
