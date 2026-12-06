/* Deterministic 60Hz teaching game simulations. Original assets drawn in Canvas.
   Simulation functions do not depend on the DOM and are regression-testable. */
const gfDt=1/60, gfW=900,gfH=480;
const gfClamp=(x,a,b)=>Math.max(a,Math.min(b,x)), gfApproach=(x,y,d)=>x<y?Math.min(y,x+d):Math.max(y,x-d);
const gfNum=(x,n=1)=>Math.round(x*10**n)/10**n;
const gfClone=x=>JSON.parse(JSON.stringify(x));
const gfFields=m=>m==='move'?gfMoveFields:gfImpactFields;
function gfPreset(mode,id){let p=gfPresets[mode].find(x=>x.id===id)||gfPresets[mode][0];return {...Object.fromEntries(gfFields(mode).map(x=>[x[0],p.on.includes(x[0])])),...(mode==='impact'?{stopMs:p.stopMs,shakePx:p.shakePx}:{}),preset:p.id}}
function gfEvent(s,type,data={}){let row={t:gfNum(s.real,3),type,...data};s.log.push(row);if(s.log.length>100)s.log.shift();return row}
function gfTone(s,type,power=1){s.cues.push({type,power});if(s.cues.length>25)s.cues.shift()}
// A repeatable pseudo random stream for original effects, separate from physics.
function gfRandom(s){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return s.seed/4294967296}
function gfBurst(s,x,y,kind,count,angle=0){for(let i=0;i<count;i++){let q=gfRandom(s),a=angle+(gfRandom(s)-.5)*(kind==='spark'?1.7:Math.PI*2),speed=kind==='dust'?28+q*75:65+q*200,life=.18+gfRandom(s)*.38;s.particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life,max:life,kind,size:kind==='dust'?2+q*3:1+q*4})}if(s.particles.length>280)s.particles.splice(0,s.particles.length-280)}
function gfParticles(s,dt){for(let p of s.particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.kind==='dust'?-18:80)*dt;p.vx*=.97}s.particles=s.particles.filter(p=>p.life>0)}
const gfPlatforms=[[0,360],[430,750],[840,1120],[1220,1510],[1600,1940]].map(([a,b])=>({a,b,y:394}));
const gfChips=[165,540,940,1330,1760];
function gfMoveInit(){return {mode:'move',x:90,y:394,vx:0,vy:0,ground:true,groundIndex:0,lastSafe:0,face:1,coyote:0,jumpReq:null,hold:false,keys:{left:false,right:false,jump:false},queue:[],real:0,sim:0,cam:0,chips:Array(5).fill(false),done:false,particles:[],cues:[],log:[],seed:7751,land:0,jumpFx:0,collectFx:0,savedX:90,stats:{jumps:0,fall:0,failedJumps:0,coyote:0,buffer:0,pickups:0,reversals:0,maxSpeed:0,lastJumpLatency:null,lastStopDistance:null}}}
function gfMoveInput(s,key,down,cfg){if(!['left','right','jump'].includes(key))return;if(s.done)return;let delay=cfg.response?0:.12;s.queue.push({key,down,at:s.real+delay,pressed:s.real});if(key==='jump'&&down)gfEvent(s,'jump-input',{delayMs:delay*1000})}
function gfStartJump(s,cfg){let req=s.jumpReq;if(!req||(!s.ground&&!(cfg.coyote&&s.coyote>0)))return false;let grace=!s.ground,buffered=req.airborne&&!grace;s.vy=-560;s.ground=false;s.coyote=0;s.jumpReq=null;s.stats.jumps++;if(grace)s.stats.coyote++;if(buffered)s.stats.buffer++;s.stats.lastJumpLatency=gfNum((s.real-req.pressed)*1000,0);s.jumpFx=.18;gfEvent(s,'jump',{kind:grace?'coyote':buffered?'buffered':'normal',latencyMs:s.stats.lastJumpLatency});if(cfg.trail)gfBurst(s,s.x,s.y-2,'dust',7);if(cfg.audio)gfTone(s,'jump');return true}
function gfMoveStep(s,cfg,dt=gfDt){
 if(s.done){gfParticles(s,dt);return}
 s.real+=dt;s.sim+=dt;
 for(const cmd of s.queue.filter(c=>c.at<=s.real+1e-7)){let old=s.keys[cmd.key];s.keys[cmd.key]=cmd.down;if(cmd.key==='jump'){s.hold=cmd.down;if(cmd.down&&!old){s.jumpReq={pressed:cmd.pressed,until:s.real+(cfg.buffer?.13:dt*.5),airborne:!s.ground};if(!gfStartJump(s,cfg)&&!cfg.buffer){s.jumpReq=null;s.stats.failedJumps++;gfEvent(s,'jump-rejected',{reason:'not grounded'})}}if(!cmd.down&&old&&cfg.varJump&&s.vy<-200)s.vy=-200}}
 s.queue=s.queue.filter(c=>c.at>s.real+1e-7);
 let dx=(s.keys.right?1:0)-(s.keys.left?1:0),want=dx*270,oldV=s.vx;
 if(dx){if(s.face!==dx)s.stats.reversals++;s.face=dx;s.vx=cfg.accel?gfApproach(s.vx,want,(s.ground?1600:1050)*dt):want;s.savedX=s.x}
 else{s.vx=gfApproach(s.vx,0,(cfg.brake?2350:430)*dt);if(oldV!==0&&s.vx===0)s.stats.lastStopDistance=gfNum(Math.abs(s.x-s.savedX))}
 s.stats.maxSpeed=Math.max(s.stats.maxSpeed,Math.abs(s.vx));let wasGround=s.ground,prevY=s.y;
 s.x=gfClamp(s.x+s.vx*dt,12,1928);
 // A stationary ground check and falling intersection share the same collision rule.
 let under=gfPlatforms.findIndex(p=>s.x+9>=p.a&&s.x-9<=p.b);
 if(s.ground&&under===-1){s.ground=false;s.coyote=cfg.coyote?.10:0}
 if(!s.ground){s.vy+=1450*dt;s.y+=s.vy*dt;
  if(under>=0&&s.vy>=0&&prevY<=394.1&&s.y>=394){s.y=394;s.vy=0;s.ground=true;s.groundIndex=under;s.lastSafe=under;s.land=.19;if(!wasGround){gfEvent(s,'landing',{platform:under+1});if(cfg.trail)gfBurst(s,s.x,s.y,'dust',12);if(cfg.audio)gfTone(s,'land')}}
 }else{s.y=394;s.vy=0;s.groundIndex=under;s.lastSafe=under}
 if(s.ground)s.coyote=cfg.coyote?.10:0;else s.coyote=Math.max(0,s.coyote-dt);
 if(s.jumpReq){if(s.real<=s.jumpReq.until+1e-7&&gfStartJump(s,cfg)){}else if(s.real>s.jumpReq.until){s.jumpReq=null;s.stats.failedJumps++;gfEvent(s,'jump-expired',{reason:'no valid jump window'})}}
 if(s.y>510){s.stats.fall++;gfEvent(s,'fall',{platform:s.lastSafe+1});s.x=gfPlatforms[Math.max(0,s.lastSafe)].a+55;s.y=394;s.vx=s.vy=0;s.ground=true;s.jumpReq=null;s.coyote=0;s.cam=gfClamp(s.x-250,0,1040);if(cfg.audio)gfTone(s,'fail')}
 for(let i=0;i<gfChips.length;i++)if(!s.chips[i]&&Math.hypot(s.x-gfChips[i],s.y-23-362)<30){s.chips[i]=true;s.stats.pickups++;s.collectFx=.28;gfEvent(s,'chip',{number:i+1});if(cfg.trail)gfBurst(s,gfChips[i],362,'spark',15);if(cfg.audio)gfTone(s,'chip')}
 if(s.x>1862&&s.ground&&s.chips.every(Boolean)&&Math.abs(s.vx)<20){s.done=true;gfEvent(s,'complete',{seconds:gfNum(s.real,2)});if(cfg.audio)gfTone(s,'win')}
 const camGoal=gfClamp(s.x-340,0,1040);s.cam=cfg.camera?s.cam+(camGoal-s.cam)*(1-Math.exp(-6.5*dt)):camGoal;
 s.land=Math.max(0,s.land-dt);s.jumpFx=Math.max(0,s.jumpFx-dt);s.collectFx=Math.max(0,s.collectFx-dt);if(cfg.trail&&Math.abs(s.vx)>120&&Math.floor(s.sim*60)%5===0)gfBurst(s,s.x-s.face*12,s.y-10,'dust',1);gfParticles(s,dt)
}
// Battle combat rules: identical base attack timing, damage and collision with
// feedback off/on. Knockback changes positions, and stop changes elapsed wall time.
const gfAttacks={light:{label:'轻击',wind:.13,active:.11,recover:.25,dmg:14,range:126,arc:Math.cos(Math.PI*.43),impulse:140},heavy:{label:'重击',wind:.31,active:.15,recover:.44,dmg:30,range:153,arc:Math.cos(Math.PI*.49),impulse:290}};
function gfEnemy(id,x,y,hp){return {id,x,y,baseX:x,baseY:y,hp,max:hp,vx:0,vy:0,react:0,flash:0,direction:0,dead:false,death:0,cd:1.1+id*.35,warn:0,attackDir:0}}
function gfImpactInit(mission='training'){return {mode:'impact',mission,x:220,y:260,angle:0,hp:5,keys:{left:false,right:false,up:false,down:false},attack:null,pending:null,dodge:0,dodgeAngle:0,dodgeCd:0,pause:0,pauseFramesLeft:0,sim:0,real:0,combo:0,comboTimer:0,enemies:[gfEnemy(1,326,260,84),gfEnemy(2,535,175,98),gfEnemy(3,690,345,112)],particles:[],cues:[],log:[],seed:27551,hitRing:[],numbers:[],hitFx:0,shake:0,kick:0,zoom:0,hitAngle:0,done:false,lost:false,stats:{attacks:0,hits:0,misses:0,damage:0,light:0,heavy:0,defeats:0,dodges:0,hurt:0,blocked:0,pausedFrames:0,last:null}}}
function gfBattleInput(s,key,down,cfg){if(['left','right','up','down'].includes(key)){s.keys[key]=down;return}if(!down||!['light','heavy','dodge'].includes(key)||s.done||s.lost)return;s.pending={key,until:s.real+.28};gfBattleTry(s,cfg)}
function gfBattleAim(s,x,y){if(!s.attack&&!s.dodge&&Math.hypot(x-s.x,y-s.y)>5)s.angle=Math.atan2(y-s.y,x-s.x)}
function gfBattleTry(s,cfg){
 if(!s.pending||s.pauseFramesLeft>0||s.attack||s.dodge>0)return;
 let k=s.pending.key;s.pending=null;if(k==='dodge'){if(s.dodgeCd>0)return;s.dodge=.23;s.dodgeCd=.62;s.dodgeAngle=s.angle;s.stats.dodges++;gfEvent(s,'dodge');if(cfg.sound)gfTone(s,'dash');return}
 let a=gfAttacks[k];if(!a)return;s.attack={key:k,age:0,angle:s.angle,resolved:false};s.stats.attacks++;gfEvent(s,'attack',{attack:k,windupMs:Math.round(a.wind*1000),activeMs:Math.round(a.active*1000),recoveryMs:Math.round(a.recover*1000)})
}
function gfBattleResolve(s,cfg){
 let a=s.attack,d=gfAttacks[a.key],angle=a.angle,heavy=a.key==='heavy';
 let candidates=s.enemies.filter(e=>!e.dead).map(e=>({e,dist:Math.hypot(e.x-s.x,e.y-s.y),angle:Math.atan2(e.y-s.y,e.x-s.x)})).filter(v=>v.dist<=d.range&&Math.cos(v.angle-angle)>=d.arc).sort((x,y)=>x.dist-y.dist).slice(0,heavy?2:1);
 if(cfg.sound)gfTone(s,'swing',heavy?2:1);if(!candidates.length){s.stats.misses++;s.combo=0;gfEvent(s,'whiff',{attack:a.key});s.stats.last={result:'空挥',attack:a.key,damage:0,stopMs:0,effects:cfg.trail?['挥砍轨迹']:[]};return}
 s.stats.hits++;s.stats[a.key]++;s.combo++;s.comboTimer=1.7;let total=0,fx=gfImpactFields.filter(x=>cfg[x[0]]).map(x=>x[1]);
 let stop=cfg.stop?gfClamp(cfg.stopMs*(heavy?2:1),0,180):0;let pauseFrames=Math.round(stop/1000/gfDt);s.pauseFramesLeft=Math.max(s.pauseFramesLeft,pauseFrames);s.pause=s.pauseFramesLeft*gfDt;s.hitAngle=angle;s.hitFx=.27;if(cfg.shake)s.shake=.18;if(cfg.kick)s.kick=.18;if(cfg.zoom&&heavy)s.zoom=.25;
 for(let {e,angle:dir} of candidates){let dmg=Math.min(d.dmg,e.hp);e.hp-=dmg;total+=dmg;e.direction=dir;if(cfg.react)e.react=.25;if(cfg.flash)e.flash=.095;if(cfg.knock){e.vx=Math.cos(dir)*d.impulse;e.vy=Math.sin(dir)*d.impulse}
  let cx=e.x-Math.cos(dir)*20,cy=e.y-Math.sin(dir)*20;
  if(cfg.sparks){gfBurst(s,cx,cy,'spark',heavy?24:12,dir);s.hitRing.push({x:cx,y:cy,t:.28,heavy,kind:"spark"})}if(cfg.numbers)s.numbers.push({x:e.x,y:e.y-32,value:dmg,t:.73,heavy});
  if(!e.hp){e.dead=true;e.death=cfg.death?.5:0;s.stats.defeats++;if(cfg.death){gfBurst(s,e.x,e.y,'debris',18,angle);s.hitRing.push({x:e.x,y:e.y,t:.45,heavy:true,kind:"death"})}gfEvent(s,'defeat',{target:e.id})}
 }
 if(cfg.sound)gfTone(s,'hit',heavy?2:1);s.stats.damage+=total;s.stats.last={result:'命中',attack:a.key,damage:total,stopMs:Math.round(pauseFrames*gfDt*1000),effects:fx};gfEvent(s,'hit',{attack:a.key,damage:total,targets:candidates.map(v=>v.e.id),stopMs:s.stats.last.stopMs,effects:fx});
 if(s.enemies.every(e=>e.dead)){s.done=true;gfEvent(s,'complete',{seconds:gfNum(s.real,2)});if(cfg.sound)gfTone(s,'win')}
}
function gfBattleStep(s,cfg,dt=gfDt){
 if(!s.done&&!s.lost||s.pauseFramesLeft>0)s.real+=dt;for(let k of ['hitFx','shake','kick','zoom'])s[k]=Math.max(0,s[k]-dt);s.hitRing=s.hitRing.filter(o=>(o.t-=dt)>0);s.numbers=s.numbers.filter(o=>(o.t-=dt)>0);for(let e of s.enemies){e.react=Math.max(0,e.react-dt);e.flash=Math.max(0,e.flash-dt);e.death=Math.max(0,e.death-dt)}gfParticles(s,dt);
 if(s.pending&&s.real>s.pending.until)s.pending=null;
 if(s.pauseFramesLeft>0){s.pauseFramesLeft--;s.pause=s.pauseFramesLeft*gfDt;s.stats.pausedFrames++;return} s.pause=0;
 if(s.done||s.lost)return;s.sim+=dt;s.comboTimer=Math.max(0,s.comboTimer-dt);if(!s.comboTimer)s.combo=0;s.dodgeCd=Math.max(0,s.dodgeCd-dt);
 let dx=(s.keys.right?1:0)-(s.keys.left?1:0),dy=(s.keys.down?1:0)-(s.keys.up?1:0),len=Math.hypot(dx,dy)||1;
 if(s.dodge>0){s.x+=Math.cos(s.dodgeAngle)*530*dt;s.y+=Math.sin(s.dodgeAngle)*530*dt;s.dodge=Math.max(0,s.dodge-dt)}
 else if(!s.attack){if(dx||dy){s.angle=Math.atan2(dy,dx);s.x+=dx/len*235*dt;s.y+=dy/len*235*dt}}
 s.x=gfClamp(s.x,36,864);s.y=gfClamp(s.y,102,435);gfBattleTry(s,cfg);
 if(s.attack){let a=s.attack,d=gfAttacks[a.key];a.age+=dt;if(a.age>=d.wind+d.active*.35&&!a.resolved){a.resolved=true;gfBattleResolve(s,cfg)}if(a.age>=d.wind+d.active+d.recover){s.attack=null;gfBattleTry(s,cfg)}}
 for(let e of s.enemies){if(e.dead)continue;e.x=gfClamp(e.x+e.vx*dt,36,864);e.y=gfClamp(e.y+e.vy*dt,102,435);e.vx*=Math.exp(-7*dt);e.vy*=Math.exp(-7*dt);
  if(s.mission!=='challenge')continue;let dx=s.x-e.x,dy=s.y-e.y,d=Math.hypot(dx,dy),angle=Math.atan2(dy,dx);e.cd=Math.max(0,e.cd-dt);
  if(e.warn>0){e.warn-=dt;if(e.warn<=0){if(d<104&&Math.cos(angle-e.attackDir)>.3){if(s.dodge>0){s.stats.blocked++;gfEvent(s,'evade',{target:e.id})}else{s.hp=Math.max(0,s.hp-1);s.stats.hurt++;gfEvent(s,'hurt',{target:e.id,hp:s.hp});if(cfg.sound)gfTone(s,'hurt');if(!s.hp){s.lost=true;gfEvent(s,'lost')}}}e.cd=1.5+e.id*.15}}
  else if(!e.cd&&d<125){e.warn=.48;e.attackDir=angle;gfEvent(s,'warning',{target:e.id})}
  else if(d>94){e.x+=dx/d*66*dt;e.y+=dy/d*66*dt}
 }
}
function gfMetrics(mode,s){return mode==='move'?{seconds:gfNum(s.real,2),chips:s.stats.pickups,falls:s.stats.fall,jumps:s.stats.jumps,failedJumps:s.stats.failedJumps,coyote:s.stats.coyote,buffer:s.stats.buffer,lastJumpLatencyMs:s.stats.lastJumpLatency,lastStopDistancePx:s.stats.lastStopDistance,complete:s.done}:{seconds:gfNum(s.real,2),simSeconds:gfNum(s.sim,2),attacks:s.stats.attacks,hits:s.stats.hits,misses:s.stats.misses,damage:s.stats.damage,defeats:s.stats.defeats,lightHits:s.stats.light,heavyHits:s.stats.heavy,dodges:s.stats.dodges,evades:s.stats.blocked,hurt:s.stats.hurt,hp:s.hp,pausedFrames:s.stats.pausedFrames,pausedMs:Math.round(s.stats.pausedFrames*gfDt*1000),complete:s.done,lost:s.lost,last:s.stats.last,mission:s.mission}}
