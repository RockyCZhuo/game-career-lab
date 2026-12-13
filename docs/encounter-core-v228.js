/* V155: original abstract level-pacing board, editable encounter zones and replay metrics */
const L155={w:28,h:12,types:{floor:['地面','#445360'],wall:['墙体','#18232b'],spawn:['起点','#79c9a0'],goal:['目标','#f4c777'],rest:['休息区','#8baec2'],token:['资源点','#e7c15d'],pulse:['周期障碍','#d47d71'],check:['检查点','#8cc8e9'],switch:['机关','#b9a5ef'],gate:['门锁','#d89b63'],hint:['地标','#b1a5cc']},zones:['引导','练习','挑战','缓冲','综合']};
function l155Preset(kind='arc'){let m=Array.from({length:L155.h},(_,y)=>Array.from({length:L155.w},(_,x)=>[0,L155.h-1].includes(y)||[0,L155.w-1].includes(x)?'wall':'floor'));let put=(x,y,t)=>{if(m[y]?.[x]!=null)m[y][x]=t};
 put(2,6,'spawn');put(25,6,'goal');put(5,6,'hint');put(7,6,'token');put(10,6,'check');put(14,6,'rest');put(19,5,'switch');put(22,6,'gate');put(24,6,'token');
 if(kind==='arc'||kind==='branch'){for(let y=2;y<10;y++)if(y!==6)put(9,y,'wall');for(let y=1;y<11;y++)if(y!==4&&y!==7)put(17,y,'wall');for(let x=11;x<16;x++)put(x,7,'pulse');put(12,4,'token');put(15,4,'check')}
 if(kind==='branch'){for(let x=4;x<9;x++)put(x,8,'wall');for(let x=18;x<25;x++)if(x!==21)put(x,4,'wall');put(6,3,'token');put(24,9,'check')}
 if(kind==='pressure'){for(let x=5;x<25;x+=3)for(let y=3;y<9;y+=2)put(x,y,'pulse');put(13,5,'rest');put(21,7,'check')}
 if(kind==='blank'){return Array.from({length:L155.h},(_,y)=>Array.from({length:L155.w},(_,x)=>x===2&&y===6?'spawn':x===25&&y===6?'goal':'floor'))}
 return m}
function l155Zones(){return [{name:'引导',width:5,intensity:1},{name:'练习',width:6,intensity:2},{name:'挑战',width:6,intensity:4},{name:'缓冲',width:5,intensity:1},{name:'综合',width:6,intensity:3}]}
function l155Zone(z,x){let start=0;for(let i=0;i<z.length;i++){start+=z[i].width;if(x<start)return i}return z.length-1}
function l155Find(m,t){for(let y=0;y<L155.h;y++)for(let x=0;x<L155.w;x++)if(m[y][x]===t)return {x,y};return null}
function l155Init(m){let p=l155Find(m,'spawn')||{x:2,y:6};return {x:p.x,y:p.y,start:p,checkpoint:null,energy:100,resource:0,opened:false,collected:{},time:0,clock:0,done:false,steps:0,failures:0,contacts:0,path:[],heat:{},zones:Array.from({length:5},()=>({time:0,visits:0,steps:0,contacts:0,failures:0,resources:0})),zone:-1,events:[]}}
const l155Key=(x,y)=>x+','+y;
function l155Event(s,t){s.events.push({t:+s.time.toFixed(1),text:t});if(s.events.length>80)s.events.shift()}
function l155Active(x,y,time,cfg,z){let i=l155Zone(z,x),period=cfg.period/Math.max(.65,z[i].intensity*.42);return ((time+(x+y)*.11)%period)/period<cfg.duty/100}
function l155Walk(m,s,x,y){const t=m[y]?.[x];return !!t&&t!=='wall'&&(t!=='gate'||s.opened)}
function l155Run(m,z,s,cfg,keys,dt){if(s.done)return;s.time+=dt;s.clock+=dt;let zi=l155Zone(z,s.x);s.zones[zi].time+=dt;
 if(zi!==s.zone){s.zone=zi;s.zones[zi].visits++;l155Event(s,'进入 '+z[zi].name)}
 if(s.clock<1/cfg.speed)return;s.clock=0;let dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);if(dx&&dy)dy=0;
 if((dx||dy)&&l155Walk(m,s,s.x+dx,s.y+dy)){s.x+=dx;s.y+=dy;s.steps++;s.path.push([s.x,s.y]);if(s.path.length>2000)s.path.shift();s.heat[l155Key(s.x,s.y)]=(s.heat[l155Key(s.x,s.y)]||0)+1;s.zones[l155Zone(z,s.x)].steps++}
 let t=m[s.y]?.[s.x],id=l155Key(s.x,s.y),zone=s.zones[l155Zone(z,s.x)];
 if(t==='token'&&!s.collected[id]){s.collected[id]=true;s.resource++;zone.resources++;s.energy=Math.min(100,s.energy+cfg.pickup);l155Event(s,'拾取资源')}
 if(t==='switch'&&!s.opened){s.opened=true;l155Event(s,'机关已开启，门锁通过')}
 if(t==='check'&&(!s.checkpoint||s.checkpoint.x!==s.x||s.checkpoint.y!==s.y)){s.checkpoint={x:s.x,y:s.y};l155Event(s,'检查点已激活')}
 if(t==='rest')s.energy=Math.min(100,s.energy+cfg.rest);
 if(t==='pulse'&&l155Active(s.x,s.y,s.time,cfg,z)){s.energy=Math.max(0,s.energy-cfg.loss);s.contacts++;zone.contacts++;if(s.energy<=0){s.failures++;zone.failures++;let p=s.checkpoint||s.start;s.x=p.x;s.y=p.y;s.energy=100;l155Event(s,'失败，返回检查点或起点')}}
 if(t==='goal'&&s.resource>=cfg.required){s.done=true;l155Event(s,'通过关卡')}else if(t==='goal'&&s.resource<cfg.required&&s.time-(s.lastWarn||-100)>1){s.lastWarn=s.time;l155Event(s,'资源数量不足，目标未完成')}
}
function l155Audit(m,cfg){let a=l155Find(m,'spawn'),g=l155Find(m,'goal');if(!a||!g)return{ok:false,visited:0,reason:'需要起点与终点'};let tokens=new Set(),found=false,q=[[a.x,a.y,0]],seen=new Set([q[0].join(',')]);for(let i=0;i<q.length;i++){let [x,y,o]=q[i];if(x===g.x&&y===g.y)found=true;if(m[y][x]==='token')tokens.add(x+','+y);for(let [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){let xx=x+dx,yy=y+dy,t=m[yy]?.[xx];if(!t||t==='wall'||t==='gate'&&!o)continue;let p=[xx,yy,o||+(t==='switch')],k=p.join(',');if(!seen.has(k)){seen.add(k);q.push(p)}}}let ok=found&&tokens.size>=cfg.required;return{ok,found,resource:tokens.size,visited:seen.size,reason:(found?'终点可达。':'终点不可达，检查门锁、机关和道路。')+'可达资源 '+tokens.size+' / 需要 '+cfg.required+'。'+(tokens.size<cfg.required?'还缺 '+(cfg.required-tokens.size)+' 个。':'')+'静态检查，周期和能量请实走确认。'}}
