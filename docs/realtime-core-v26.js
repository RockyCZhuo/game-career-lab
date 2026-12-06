/* V26 real-time engines: continuous 60Hz motion, editable levels, AI and layered systems. */
const rtEngines={};
const rtBase=(cfg)=>({cfg,keys:{},time:0,real:0,log:[],particles:[],cues:[],seed:18731});
function rtLog(s,type,detail=''){s.log.push({t:gfNum(s.time,2),type,detail});if(s.log.length>160)s.log.shift()}
const rtDir=s=>{let x=(s.keys.right?1:0)-(s.keys.left?1:0),y=(s.keys.down?1:0)-(s.keys.up?1:0),l=Math.hypot(x,y)||1;return [x/l,y/l]};
const rtHeld=(s,k,down)=>{s.keys[k]=down};
const rtInput=(s,k,down)=>rtHeld(s,k,down);
function rtTick(s,dt){s.real+=dt;s.time+=dt;gfParticles(s,dt)}
function rtField(k,title,value,min,max,step=1){return {type:'range',k,title,value,min,max,step}}
function rtToggle(k,title,value){return {type:'toggle',k,title,value:!!value}}
function rtSelect(k,title,value,options){return {type:'select',k,title,value,options}}
function rtAct(k,title,selected=false){return {k,title,selected}}
function rtPanel(c,title,subtitle){c.fillStyle=gfGradient(c,0,0,0,gfH,[[0,'#142a3b'],[1,'#0c1925']]);c.fillRect(0,0,gfW,gfH);gfText(c,24,24,title,'#d8ebfb',17);gfText(c,876,24,subtitle,'#9bc2da',12,'right')}
function rtGridBack(c,x,y,w,h,step=36){gfRect(c,x,y,w,h,'#182b36',10,'#577483');c.strokeStyle='#4b687840';c.lineWidth=1;for(let a=x+step;a<x+w;a+=step){c.beginPath();c.moveTo(a,y);c.lineTo(a,y+h);c.stroke()}for(let b=y+step;b<y+h;b+=step){c.beginPath();c.moveTo(x,b);c.lineTo(x+w,b);c.stroke()}}
function rtRobot(c,x,y,face=0,color='#70cbd3'){c.save();c.translate(x,y);c.rotate(face);gfCircle(c,0,1,20,'#101a22aa');gfRect(c,-16,-14,32,28,color,8,'#c6e9ee');gfRect(c,-12,-10,23,20,'#375466',7);gfCircle(c,7,0,8,'#10262e');gfRect(c,7,-3,8,6,'#b9fced',2);gfRect(c,-10,-20,16,6,'#c9ac75',2);gfRect(c,-10,14,16,6,'#c9ac75',2);c.restore()}
// Movement: simulated fixed vs frame-dependent integration, actual stop distance.
const rtMotionObs=[[257,94,40,177],[432,265,46,170],[600,80,45,185]];
const rtMotionGates=[[130,385],[350,140],[520,385],[790,150]];
function rtHitsObs(x,y){return rtMotionObs.some(([a,b,w,h])=>x+15>a&&x-15<a+w&&y+15>b&&y-15<b+h)}
rtEngines.movement={
 init:r=>({...rtBase({speed:245,accel:1400,brake:1800,hz:60,correct:true,follow:true}),x:90,y:380,vx:0,vy:0,face:0,gate:0,bumps:0,distance:0,done:false,stopStart:null,stopDistance:0,history:[]}),
 input:rtInput,fields:s=>[rtField('speed','最高速度（px/s）',s.cfg.speed,120,380,10),rtField('accel','加速度',s.cfg.accel,200,2400,100),rtField('brake','制动减速度',s.cfg.brake,150,3000,100),rtSelect('hz','模拟帧率',s.cfg.hz,[[30,'30 Hz'],[60,'60 Hz'],[120,'120 Hz']]),rtToggle('correct','Delta time 时间修正',s.cfg.correct),rtToggle('follow','运动方向显示',s.cfg.follow)],
 actions:s=>[rtAct('sample','同输入 1 秒对照测量'),rtAct('resetpos','回起点')],
 action(s,k){if(k==='resetpos'){s.x=90;s.y=380;s.vx=s.vy=0;s.gate=0;s.done=false;s.bumps=0;s.distance=0;s.stopStart=null;rtLog(s,'reset','保留参数')}if(k==='sample'){let values=[30,60,120].map(hz=>[hz,gfNum(s.cfg.speed*(s.cfg.correct?1:hz/60))]);s.history.push(values);rtLog(s,'timing',values.map(x=>x[0]+'Hz:'+x[1]+'px').join(' / '))}},
 step(s,dt){rtTick(s,dt);if(s.done)return;let [dx,dy]=rtDir(s),factor=s.cfg.correct?1:s.cfg.hz/60,delta=dt*factor,oldx=s.x,oldy=s.y,was=Math.hypot(s.vx,s.vy);if(dx||dy){s.face=Math.atan2(dy,dx);s.stopStart=null}else if(was>0&&s.stopStart===null)s.stopStart=[s.x,s.y];
 s.vx=gfApproach(s.vx,dx*s.cfg.speed,(dx||dy?s.cfg.accel:s.cfg.brake)*delta);s.vy=gfApproach(s.vy,dy*s.cfg.speed,(dx||dy?s.cfg.accel:s.cfg.brake)*delta);
 let nx=gfClamp(s.x+s.vx*delta,45,855),ny=gfClamp(s.y+s.vy*delta,69,440);
 if(rtHitsObs(nx,s.y)){s.vx=0;if(Math.abs(nx-s.x)>.05)s.bumps++}else s.x=nx;
 if(rtHitsObs(s.x,ny)){s.vy=0;if(Math.abs(ny-s.y)>.05)s.bumps++}else s.y=ny;
 s.distance+=Math.hypot(s.x-oldx,s.y-oldy);if(s.stopStart&&Math.hypot(s.vx,s.vy)<1)s.stopDistance=gfNum(Math.hypot(s.x-s.stopStart[0],s.y-s.stopStart[1]));
 let gate=rtMotionGates[s.gate];if(gate&&Math.hypot(s.x-gate[0],s.y-gate[1])<33){s.gate++;rtLog(s,'checkpoint','通过 '+s.gate);gfBurst(s,s.x,s.y,'spark',12);if(s.gate===4){s.done=true;rtLog(s,'complete','完成实时试车路线')}}},
 draw(c,s){rtPanel(c,'3C · 运动方向 / 速度 / 碰撞','在同一场地通过4个检查点');rtGridBack(c,30,55,840,400,40);for(let [x,y,w,h] of rtMotionObs){gfRect(c,x,y,w,h,'#354c58',5,'#a6bbc2');for(let a=y+8;a<y+h-8;a+=21)gfRect(c,x+4,a,w-8,4,'#ce9b68',2)}for(let i=0;i<4;i++){let [x,y]=rtMotionGates[i];gfCircle(c,x,y,28,i<s.gate?'#387c6a':i===s.gate?'#bd8e4b50':'#2f4964',i===s.gate?'#ffca75':'#7695ab',2);gfText(c,x,y,i<s.gate?'✓':i+1,i===s.gate?'#ffe3ad':'#e5f1f9',19,'center')}
 if(s.cfg.follow){c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x+s.vx*.28,s.y+s.vy*.28);c.lineWidth=3;c.strokeStyle='#afe6ff';c.stroke()}rtRobot(c,s.x,s.y,s.face);gfDrawParticles(c,s);if(s.done){gfRect(c,285,185,330,95,'#193f43ec',10,'#8fe3c8');gfText(c,450,225,'✓ 全部校验点通过','#c4fbe4',26,'center');gfText(c,450,254,'保存并用另一配置重跑','#d3e7ef',14,'center')}},
 metrics:s=>[['检查点',s.gate+'/4'],['速度',gfNum(Math.hypot(s.vx,s.vy),0)+' px/s'],['制动距离',s.stopDistance+' px'],['碰撞计数',s.bumps],['路径长度',gfNum(s.distance,0)+' px'],['模拟时间',gfNum(s.time,1)+' s']],
 info:s=>s.history.length?'1秒同输入：'+s.history.at(-1).map(x=>x[0]+'Hz → '+x[1]+'px').join(' · ')+'。时间修正开启时每秒位移一致。':'开启/关闭 Delta time 时间修正，运行1秒对照，再亲自试车。'
};
// Editable map: real player movement, key/door, pathfinding and optional enemy AI.
const rtMapCols=13,rtMapRows=8,rtCell=51,rtMX=20,rtMY=56,rtMapSize=rtMapCols*rtMapRows;
const rtTileNames=['地面','墙体/碰撞','信标钥匙','门锁','出口','引导地标','危险区','巡逻点','植被','减速地形'];
const rtTileColors=['#293c49','#455363','#327a7e','#997245','#517952','#375979','#7d4244','#805e8b','#3b6257','#635e43'];
const rtIx=(x,y)=>y*rtMapCols+x,rtCoord=i=>[i%rtMapCols,Math.floor(i/rtMapCols)],rtCellCenter=i=>{let [x,y]=rtCoord(i);return [rtMX+x*rtCell+rtCell/2,rtMY+y*rtCell+rtCell/2]};
const rtCellAt=(x,y)=>{let a=Math.floor((x-rtMX)/rtCell),b=Math.floor((y-rtMY)/rtCell);return a<0||a>=rtMapCols||b<0||b>=rtMapRows?-1:rtIx(a,b)};
const rtStart=rtIx(1,1),rtKey=rtIx(3,2),rtExit=rtIx(11,6);
function rtMapTiles(row,ai){let t=Array(rtMapSize).fill(0),variant=pgRecordMap.get(row.id)?.variant||'layout';for(let x=0;x<rtMapCols;x++)t[rtIx(x,0)]=t[rtIx(x,7)]=1;for(let y=0;y<rtMapRows;y++)t[rtIx(0,y)]=t[rtIx(12,y)]=1;for(let y=1;y<7;y++)t[rtIx(6,y)]=1;t[rtIx(6,3)]=variant==='puzzle'?3:0;t[rtIx(6,5)]=variant==='route'||variant==='layout'?0:1;
 for(let [x,y] of [[3,4],[4,4],[8,1],[9,5]])t[rtIx(x,y)]=1;t[rtKey]=2;t[rtExit]=4;t[rtIx(5,3)]=5;t[rtIx(8,5)]=6;if(ai){t[rtIx(9,2)]=7;t[rtIx(10,6)]=7}if(['terrain','vegetation','lighting','lightwalk','artpass'].includes(variant)){t[rtIx(8,2)]=8;t[rtIx(10,4)]=9}return t}
function rtMapNeighbors(i){let [x,y]=rtCoord(i);return [[x-1,y],[x+1,y],[x,y-1],[x,y+1]].filter(([a,b])=>a>=0&&a<rtMapCols&&b>=0&&b<rtMapRows).map(([a,b])=>rtIx(a,b))}
function rtBlocked(t,i,key=true){return i<0||t[i]===1||t[i]===3&&!key}
function rtPath(t,start,goal,key=true){if(rtBlocked(t,start,key)||rtBlocked(t,goal,key))return [];let q=[start],prev=new Map([[start,-1]]);for(let p=0;p<q.length;p++){let i=q[p];if(i===goal){let r=[];while(i!==-1){r.unshift(i);i=prev.get(i)}return r}for(let j of rtMapNeighbors(i))if(!prev.has(j)&&!rtBlocked(t,j,key)){prev.set(j,i);q.push(j)}}return []}
function rtPathToKey(t){let k=t.indexOf(2),goal=t.indexOf(4),a=rtPath(t,rtStart,k,false),b=rtPath(t,k,goal,true);return a.length&&b.length?[...a,...b.slice(1)]:[]}
function rtMapCollide(s,x,y,key=true,r=13){return [[x-r,y-r],[x+r,y-r],[x-r,y+r],[x+r,y+r]].some(([a,b])=>rtBlocked(s.tiles,rtCellAt(a,b),key))}
function rtMapWalk(s,obj,dx,dy,key,dt){let nx=obj.x+dx*dt,ny=obj.y+dy*dt,oldx=obj.x,oldy=obj.y;if(!rtMapCollide(s,nx,obj.y,key))obj.x=nx;if(!rtMapCollide(s,obj.x,ny,key))obj.y=ny;return Math.hypot(obj.x-oldx,obj.y-oldy)}
function rtLos(s,a,b){let dist=Math.hypot(a.x-b.x,a.y-b.y),n=Math.ceil(dist/14);for(let i=1;i<n;i++){let t=i/n,j=rtCellAt(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t);if(rtBlocked(s.tiles,j,s.key))return false}return true}
function rtVisionPoly(s,g){let r=s.cfg.vision*(s.keys.sneak?.7:1),a=s.cfg.angle*Math.PI/180,points=[[g.x,g.y]];for(let n=0;n<=28;n++){let theta=g.face-a/2+a*n/28,x=g.x,y=g.y;for(let d=6;d<=r;d+=6){let nx=g.x+Math.cos(theta)*d,ny=g.y+Math.sin(theta)*d;if(rtBlocked(s.tiles,rtCellAt(nx,ny),s.key))break;x=nx;y=ny}points.push([x,y])}return points}
function rtMapActor(s){let [x,y]=rtCellCenter(rtStart);return {x,y,face:0,hp:3}}
function rtPatrol(s){let a=s.tiles.flatMap((x,i)=>x===7?[i]:[]);return a.length?a:[rtIx(9,2),rtIx(10,6)]}
function rtMapGuard(s){let p=rtPatrol(s),[x,y]=rtCellCenter(p[0]);return {x,y,face:Math.PI/2,state:'巡逻',index:0,goal:p[0],path:[],pathTimer:0,search:0,lastSeen:p[0],heard:0,attack:0,seen:0,transitions:0}}
function rtMapReset(s){s.player=rtMapActor(s);s.guard=rtMapGuard(s);s.key=false;s.done=false;s.loss=false;s.bump=0;s.noise=null;s.hurt=0;s.visits=[];s.traces={};s.cool=0;s.elapsed=0;s.path=[];s.keys={};rtLog(s,'reset','保留白盒图')}
function rtMapInit(row,ai=false){let s={...rtBase({brush:1,edit:true,debug:true,aiEnabled:true,vision:165,hearing:170,chase:115,angle:90}),tiles:rtMapTiles(row,ai),rowId:row.id,ai,changes:0,checked:false,bfs:[],visits:[],elapsed:0};rtMapReset(s);s.log=[];return s}
function rtMapSwitch(s,state){if(s.guard.state!==state){rtLog(s,'AI '+s.guard.state+' → '+state,'感知/导航状态');s.guard.transitions++;s.guard.state=state;s.traces[state]=(s.traces[state]||0)+1}}
function rtMapSense(s,dt){let g=s.guard,p=s.player,dist=Math.hypot(p.x-g.x,p.y-g.y),dir=Math.atan2(p.y-g.y,p.x-g.x),vis=dist<=s.cfg.vision*(s.keys.sneak?.7:1)&&Math.cos(dir-g.face)>=Math.cos(s.cfg.angle/2*Math.PI/180)&&rtLos(s,g,p);
 if(vis){g.seen+=dt;g.lastSeen=rtCellAt(p.x,p.y);g.search=1.4;rtMapSwitch(s,'追击');g.goal=g.lastSeen}
 else if(g.state==='追击'){rtMapSwitch(s,'搜索');g.goal=g.lastSeen;g.search=1.4}
 else if(s.noise&&s.noise.t>0&&s.noise.id!==g.heard&&Math.hypot(s.noise.x-g.x,s.noise.y-g.y)<=s.cfg.hearing){g.heard=s.noise.id;g.goal=rtCellAt(s.noise.x,s.noise.y);g.search=1.8;rtMapSwitch(s,'调查')}
 else if(['搜索','调查'].includes(g.state)){g.search-=dt;if(g.search<=0){rtMapSwitch(s,'返回');g.goal=rtPatrol(s)[g.index%rtPatrol(s).length]}}
 let patrol=rtPatrol(s);if(g.state==='巡逻'||g.state==='返回'){if(g.goal<0)g.goal=patrol[0];let [tx,ty]=rtCellCenter(g.goal);if(Math.hypot(g.x-tx,g.y-ty)<10){g.index=(g.index+1)%patrol.length;g.goal=patrol[g.index];rtMapSwitch(s,'巡逻')}}
 g.pathTimer-=dt;if(g.pathTimer<=0){g.pathTimer=.18;let i=rtCellAt(g.x,g.y);g.path=rtPath(s.tiles,i,g.goal,s.key);if(g.path.length>1)g.next=g.path[1];else if(g.path.length===1)g.next=g.goal;else{g.next=-1;if(!g.pathBlocked)rtLog(s,"导航阻断","目标不可达，请修改白盒");g.pathBlocked=true}if(g.path.length)g.pathBlocked=false}
 if(Number.isInteger(g.next)&&g.next>=0){let [x,y]=g.state==='追击'&&g.path.length<=1?[p.x,p.y]:rtCellCenter(g.next),a=x-g.x,b=y-g.y,d=Math.hypot(a,b);if(d>6){g.face=Math.atan2(b,a);let speed=g.state==='追击'?s.cfg.chase:70;rtMapWalk(s,g,a/d*speed,b/d*speed,s.key,dt)}}
 g.attack=Math.max(0,g.attack-dt);if(g.state==='追击'&&dist<33&&!g.attack){g.attack=1.1;p.hp--;s.hurt++;rtLog(s,'hit','守卫接触玩家');if(p.hp<=0){s.loss=true;rtLog(s,'failed','被守卫捕获')}}
}
function rtMapInput(s,k,down){rtHeld(s,k,down);if(down&&k==='action'&&!s.cfg.edit&&s.ai){s.noise={x:s.player.x,y:s.player.y,t:1.4,id:Math.floor(s.time*1000)+1};rtLog(s,'noise','发出诱导音');gfTone(s,'chip')}}
const rtMapEngine=ai=>({
 init:r=>rtMapInit(r,ai),input:rtMapInput,
 fields:s=>[rtSelect('brush','编辑画笔',s.cfg.brush,rtTileNames.map((n,i)=>[i,n])),rtToggle('debug',ai?'显示视锥/AI路径':'显示导航路径',s.cfg.debug),...(ai?[rtToggle('aiEnabled','启用守卫AI',s.cfg.aiEnabled),rtField('vision','视距（像素）',s.cfg.vision,75,260,5),rtField('hearing','听距（像素）',s.cfg.hearing,60,280,5),rtField('angle','视野角（°）',s.cfg.angle,30,170,5),rtField('chase','追击速度',s.cfg.chase,50,210,5)]:[])],
 actions:s=>[rtAct('edit','编辑布置',s.cfg.edit),rtAct('play','实时试玩',!s.cfg.edit),rtAct('scan','寻路/门锁检查'),rtAct('restart','保留布局重开')],
 action(s,k){if(k==='edit'){s.cfg.edit=true;s.keys={};rtLog(s,'edit','回到白盒编辑')}if(k==='play'){rtMapReset(s);s.cfg.edit=false;rtLog(s,'play','白盒实时试玩')}if(k==='scan'){s.bfs=rtPathToKey(s.tiles);s.checked=true;rtLog(s,'bfs',s.bfs.length?'合法路径 '+s.bfs.length+' 格':'不可达：墙体/门锁/信标检查')}if(k==='restart'){rtMapReset(s);s.cfg.edit=false}},
 pointer(s,x,y){if(!s.cfg.edit)return;let i=rtCellAt(x,y);if(i<0||i===rtStart)return;let [a,b]=rtCoord(i);if(a===0||a===12||b===0||b===7)return;let brush=+s.cfg.brush;if(s.tiles[i]===brush)return;if([2,4].includes(brush))for(let j=0;j<s.tiles.length;j++)if(s.tiles[j]===brush)s.tiles[j]=0;s.tiles[i]=brush;s.changes++;s.checked=false;s.bfs=[];rtLog(s,'paint','['+a+','+b+'] '+rtTileNames[brush])},
 step(s,dt){rtTick(s,dt);if(s.cfg.edit||s.done||s.loss)return;s.elapsed+=dt;let p=s.player,[dx,dy]=rtDir(s);if(dx||dy)p.face=Math.atan2(dy,dx);let tile=s.tiles[rtCellAt(p.x,p.y)],speed=(s.keys.sneak?83:182)*(tile===9?.6:1),d=rtMapWalk(s,p,dx*speed,dy*speed,s.key,dt);if((dx||dy)&&d<.1)s.bump++;let i=rtCellAt(p.x,p.y);if(!s.visits.includes(i))s.visits.push(i);tile=s.tiles[i];if(tile===2&&!s.key){s.key=true;gfBurst(s,p.x,p.y,'spark',15);rtLog(s,'collect','信标已拾取，门锁解锁')}
 s.cool=Math.max(0,s.cool-dt);if(tile===6&&!s.cool){p.hp--;s.cool=1;s.hurt++;rtLog(s,'hazard','危险格扣除耐久');if(p.hp<=0)s.loss=true}if(tile===4&&s.key){s.done=true;rtLog(s,'complete','携带信标撤离')};if(s.noise)s.noise.t-=dt;if(ai&&s.cfg.aiEnabled&&!s.done&&!s.loss)rtMapSense(s,dt)},
 draw(c,s){rtPanel(c,ai?'敌人AI实时感知与导航':'白盒编辑 / 真实走图',s.cfg.edit?'编辑模式：点击格子':'试玩模式：WASD / 触控');for(let i=0;i<s.tiles.length;i++){let [ax,ay]=rtCoord(i),x=rtMX+ax*rtCell,y=rtMY+ay*rtCell,t=s.tiles[i];gfRect(c,x+1,y+1,rtCell-2,rtCell-2,rtTileColors[t],4,'#182c39');if(t===1){gfRect(c,x+3,y+3,rtCell-6,12,'#8499a1',2);gfRect(c,x+6,y+16,rtCell-12,3,'#2b4150')};let labels={2:s.key?'':'◆',3:s.key?'⇄':'锁',4:'EXIT',5:'✦',6:'!',7:'P',8:'♣',9:'≈'};if(labels[t])gfText(c,x+rtCell/2,y+rtCell/2,labels[t],['#fff','#cde0ec','#c8ffe0','#ffe0a1'][t]||'#f4e2c2',t===4?12:19,'center',800);if(s.cfg.debug&&s.bfs.includes(i))gfRect(c,x+4,y+4,rtCell-8,rtCell-8,null,4,'#83cbe5')}
 let [sx,sy]=rtCellCenter(rtStart);gfText(c,sx,sy,'S','#a7e7ff',14,'center');let p=s.player;if(ai&&s.cfg.aiEnabled&&!s.cfg.edit){let g=s.guard;if(s.cfg.debug){gfPoly(c,rtVisionPoly(s,g),g.state==='追击'?'#f1736460':'#ffd18130','#f1c17e8f',1.5);for(let i of g.path){let [x,y]=rtCellCenter(i);gfCircle(c,x,y,4,'#faac78')}if(s.noise?.t>0)gfCircle(c,s.noise.x,s.noise.y,(1.4-s.noise.t)*s.cfg.hearing,null,'#8de0ef',2)}rtRobot(c,g.x,g.y,g.face,'#d98175');gfText(c,g.x,g.y-25,g.state,'#ffe1ba',12,'center')}
 if(!s.cfg.edit){rtRobot(c,p.x,p.y,p.face,'#8ce4df');gfDrawParticles(c,s)}let x=705;gfText(c,x,72,'现场状态','#c3deea',14);[['信标',s.key?'已取得':'未获得'],['耐久',p.hp+'/3'],['编辑次数',s.changes],['导航',s.checked?s.bfs.length?'可达':'阻断':'待检查'],['AI',ai?(s.cfg.aiEnabled?s.guard.state:'关闭'):'—'],['通关',s.done?'✓ 完成':s.loss?'失败':'进行中']].forEach(([a,b],i)=>{gfText(c,x,108+i*43,a,'#9dbbd0',11);gfText(c,x,126+i*43,b,'#ffe1ad',17)});if(s.done||s.loss)gfText(c,790,420,s.done?'已撤离':'重新试玩','#f4dfb4',18,'center',800)},
 metrics:s=>[['编辑动作',s.changes],['路径',s.checked?(s.bfs.length?s.bfs.length+' 格':'阻断'):'未检查'],['信标',s.key?'已取得':'待取得'],['探索格数',s.visits.length],['AI转换',ai?s.guard.transitions:'—'],['结果',s.done?'完成':s.loss?'失败':s.cfg.edit?'编辑':'试玩']],
 info:s=>ai?'AI记录：'+Object.entries(s.traces).map(([k,v])=>k+'×'+v).join(' · ')+(s.guard.state==='追击'?'；尝试利用墙体与潜行脱离。':'；视锥表示感知方向，墙体遮挡会阻断视线。'):'实际规则：地面可走、墙体碰撞、信标开启门锁、危险格扣耐久。地标与路径检查为设计证据。'
});rtEngines.layout=rtMapEngine(false);rtEngines.ai=rtMapEngine(true);
// Modular real-time quest pipeline with queue, layer fault injection and persistent state.
const rtLayerNames=[['input','输入层 Input'],['state','数据层 Data'],['rule','规则层 Rules'],['event','事件层 Events'],['view','表现层 View'],['save','持久化层 Save']];
const rtNodePositions=[[104,188],[200,333],[300,188],[392,333],[480,180],[624,318],[790,190]];
function rtSysSpec(row){let v=pgRecordMap.get(row.id)?.variant||'coreloop';if(['questtree','quest','dialogue','branch','narrative','questscript','bridge'].includes(v))return {type:'quest',nodes:[['accept','任务台',155,190],['collect','信标',343,310],['talk','调度员',526,175],['claim','交付终端',752,310]],start:{raw:0,part:0,ready:false,accepted:false,clue:false,claimed:0}};
 if(v==='room')return {type:'room',nodes:[['accept','加入队列',155,190],['collect','准备台',343,310],['talk','开局验证',526,175],['claim','结算台',752,310]],start:{raw:0,part:0,ready:false,accepted:false,clue:false,claimed:0}};
 return {type:'repair',nodes:[...[0,1,2,3].map((_,i)=>['collect','材料 '+(i+1),...rtNodePositions[i]]),['refine','加工台',480,180],['repair','维修台',624,318],['claim','撤离结算',790,190]],start:{raw:0,part:0,ready:false,accepted:false,clue:false,claimed:0}}}
function rtSysInit(row){let spec=rtSysSpec(row);return {...rtBase({layers:Object.fromEntries(rtLayerNames.map(x=>[x[0],true])),speed:215}),spec,x:65,y:251,face:0,data:gfClone(spec.start),view:gfClone(spec.start),stored:gfClone(spec.start),used:[],storedUsed:[],seen:[],storedSeen:[],jobs:[],next:1,near:-1,ok:0,deny:0,lost:0,done:false,bad:0,history:[],last:'待操作'}}
function rtSysValid(s,j){let x=j.read,k=j.kind;if(s.seen.includes(j.id))return '重复请求ID';if(s.spec.type==='repair'){if(k==='collect'&&s.used.includes(j.node))return '材料已经拾取';if(k==='refine'&&x.raw<2)return '至少需要2材料';if(k==='repair'&&(x.part<2||x.ready))return '至少2零件且未完成维修';if(k==='claim'&&(!x.ready||x.claimed))return '需完成维修且只能领取一次'}else{if(k==='accept'&&x.accepted)return '已经接取';if(k==='collect'&&(!x.accepted||x.raw))return '需接取/准备且不可重复';if(k==='talk'&&(!x.raw||x.ready))return '需要目标/准备完成';if(k==='claim'&&(!x.ready||x.claimed))return '前置未完成或已结算'}return ''}
function rtSysCommit(s,j){let d=s.data,k=j.kind;if(k==='accept')d.accepted=true;if(k==='collect'){d.raw++;s.used.push(j.node)}if(k==='refine'){d.raw-=2;d.part++}if(k==='repair'){d.part-=2;d.ready=true}if(k==='talk'){d.clue=true;d.ready=true}if(k==='claim')d.claimed++;s.seen.push(j.id);s.ok++;s.done=d.ready&&d.claimed===1;if(d.raw<0||d.part<0||d.claimed>1){s.bad++;rtLog(s,'破坏状态','负库存或重复发奖')}rtLog(s,'commit',j.kind+' #'+j.id)}
function rtSysQueue(s,kind,node,id){let r={id:id??s.next++,kind,node,stage:0,wait:.09,read:null,denied:false};s.jobs.push(r);rtLog(s,'request',kind+' #'+r.id);if(s.jobs.length>20)s.jobs.shift()}
function rtSysInteract(s){let n=s.spec.nodes[s.near];if(n)rtSysQueue(s,n[0],s.near);else rtLog(s,'交互','走近设施再按 E')}
rtEngines.systems={
 init:rtSysInit, input(s,k,down){rtHeld(s,k,down);if(down&&k==='action')rtSysInteract(s)},
 fields:s=>rtLayerNames.map(([k,title])=>rtToggle('layer-'+k,title,s.cfg.layers[k])),
 actions:s=>[rtAct('interact','E · 与最近设施交互'),rtAct('duplicate','注入重复结算'),rtAct('reconnect','模拟重连')],
 field(s,k,val){if(k.startsWith('layer-')){s.cfg.layers[k.slice(6)]=!!val;rtLog(s,'layer',k.slice(6)+' '+(val?'开启':'关闭'))}},
 action(s,k){if(k==='interact')rtSysInteract(s);if(k==='duplicate'){let old=s.seen.at(-1)||s.next++;rtSysQueue(s,'claim',s.spec.nodes.length-1,old);rtSysQueue(s,'claim',s.spec.nodes.length-1,old);rtLog(s,'fault','同 ID 重复结算请求')}if(k==='reconnect'){s.data=gfClone(s.stored);s.used=[...s.storedUsed];s.seen=[...s.storedSeen];s.jobs=[];if(s.cfg.layers.view)s.view=gfClone(s.stored);s.done=s.data.ready&&s.data.claimed===1;rtLog(s,'reconnect','恢复持久化数据')}},
 step(s,dt){rtTick(s,dt);let [dx,dy]=rtDir(s);if(dx||dy)s.face=Math.atan2(dy,dx);s.x=gfClamp(s.x+dx*s.cfg.speed*dt,30,870);s.y=gfClamp(s.y+dy*s.cfg.speed*dt,92,410);s.near=-1;let near=64;for(let i=0;i<s.spec.nodes.length;i++){let n=s.spec.nodes[i],d=Math.hypot(s.x-n[2],s.y-n[3]);if(d<near){near=d;s.near=i}}
 let j=s.jobs[0];if(!j)return;j.wait-=dt;if(j.wait>0)return;j.wait=.10;let layer=rtLayerNames[j.stage]?.[0],enable=s.cfg.layers[layer];
 if(j.stage===0&&!enable){s.lost++;s.last='输入被丢弃';s.jobs.shift();rtLog(s,'drop','输入层关闭');return}
 if(j.stage===1)j.read=gfClone(enable?s.data:s.spec.start);
 if(j.stage===2&&enable){let reason=rtSysValid(s,j);if(reason){s.deny++;s.last=reason;s.jobs.shift();rtLog(s,'reject',reason);return}}
 if(j.stage===3){if(enable)rtSysCommit(s,j);else{s.lost++;rtLog(s,'event','事件层关闭，未提交')}}
 if(j.stage===4&&enable)s.view=gfClone(s.data);
 if(j.stage===5){if(enable){s.stored=gfClone(s.data);s.storedUsed=[...s.used];s.storedSeen=[...s.seen]}s.last='请求完成 '+j.kind;s.history.push({job:j.kind,id:j.id,data:gfClone(s.data),view:gfClone(s.view),stored:gfClone(s.stored)});s.jobs.shift();return}rtLog(s,layer,enable?'通过':'故障/跳过');j.stage++},
 draw(c,s){rtPanel(c,'分层系统 · 实时交互与事件流','E 交互 · 每层独立开关');rtGridBack(c,20,67,860,335,46);
 for(let i=0;i<s.spec.nodes.length;i++){let [k,n,x,y]=s.spec.nodes[i],near=s.near===i,col=k==='claim'?'#8d7651':k==='collect'?'#357f82':'#426b8b';gfCircle(c,x,y,34,near?'#4ea4be60':'#162936',near?'#c5efff':'#547188',2);gfRect(c,x-23,y-18,46,36,col,7,'#d0dbe3');gfText(c,x,y,k==='collect'?'◆':k==='claim'?'⚑':k==='repair'?'⚙':'▤','#eef8fc',20,'center');gfText(c,x,y+43,n,'#e5ebf3',13,'center');if(s.used.includes(i))gfText(c,x,y-32,'已使用','#a5d1c0',11,'center')}
 rtRobot(c,s.x,s.y,s.face);if(s.near>=0)gfText(c,s.x,s.y-29,'E 交互','#e7f7ff',13,'center');let j=s.jobs[0];for(let i=0;i<rtLayerNames.length;i++){let x=20+i*145,en=s.cfg.layers[rtLayerNames[i][0]],active=j?.stage===i;gfRect(c,x,422,133,42,active?'#7eb4d9':en?'#25435a':'#6e4047',6,active?'#e4f4ff':'#637f92');gfText(c,x+66,436,rtLayerNames[i][1].split(' ')[0],active?'#112837':'#e6f0f5',12,'center');gfText(c,x+66,452,en?(active?'运行中':'ON'):'OFF',active?'#162b39':'#b7cddf',11,'center')}gfText(c,30,53,'真实状态 / UI： '+s.data.raw+'/'+s.view.raw+' 材料  ·  '+s.data.part+'/'+s.view.part+' 零件  ·  领取 '+s.data.claimed+'/'+s.view.claimed,'#d5eaf7',13)},
 metrics:s=>[['材料·数据/UI',s.data.raw+'/'+s.view.raw],['零件·数据/UI',s.data.part+'/'+s.view.part],['前置条件',s.data.ready?'满足':'未完成'],['领取·数据/UI',s.data.claimed+'/'+s.view.claimed],['队列',s.jobs.length],['拒绝 / 缺陷',s.deny+' / '+s.bad]],
 info:s=>'最近请求：'+s.last+'。存档：材料 '+s.stored.raw+'，零件 '+s.stored.part+'，领取 '+s.stored.claimed+'；关闭表现层只造成显示滞后，关闭规则层可能破坏真实状态。'
};
