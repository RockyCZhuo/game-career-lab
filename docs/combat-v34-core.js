/* 60 Hz deterministic gameplay model; visuals and audio never decide hits. */
const cb34Clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),cb34Rad=n=>n*Math.PI/180;
const cb34Wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const cb34Toward=(a,b,max)=>a+cb34Clamp(cb34Wrap(b-a),-max,max);
const cb34Approach=(a,b,max)=>a<b?Math.min(b,a+max):Math.max(b,a-max);
const cb34Dist=(x,y,p)=>Math.hypot(x-p.x,y-p.y);
const cb34Round=(n,p=2)=>Math.round(n*10**p)/10**p;
function cb34Log(s,type,extra={}){s.log.push({t:cb34Round(s.real,3),sim:cb34Round(s.sim,3),type,...extra});if(s.log.length>300)s.log.shift()}
function cb34Rng(s){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return s.seed/4294967296}
function cb34Cue(s,type,power=1){s.cues.push({type,power});if(s.cues.length>40)s.cues.shift()}
function cb34Enemy(id,kind,x,y,hp){return {id,kind,x,y,baseX:x,baseY:y,hp,max:hp,angle:Math.PI,state:'idle',timer:0,cd:.7+id*.24,attackType:'strike',attackDir:0,cycle:0,stun:0,poise:0,vx:0,vy:0,react:0,flash:0,dead:false,death:0,respawn:0,moveDir:1,hitAngle:0}}
function cb34Init(mission='training'){
 if(!cb34MissionModes.has(mission))mission='training';
 const es=mission==='training'?[cb34Enemy(1,'dummy',330,270,120)]:mission==='moving'?[cb34Enemy(1,'moving',350,245,140)]:mission==='duel'?[cb34Enemy(1,'duelist',510,270,160)]:mission==='pressure'?[cb34Enemy(1,'shooter',755,150,70),cb34Enemy(2,'duelist',520,350,140)]:[cb34Enemy(1,'duelist',570,260,100),cb34Enemy(2,'flanker',700,115,75),cb34Enemy(3,'shooter',770,405,70)];
 return {mission,x:220,y:270,vx:0,vy:0,angle:0,hp:100,stamina:100,keys:{left:false,right:false,up:false,down:false,guard:false},guardSince:-100,lockId:null,attack:null,pending:null,dodge:null,dodgeCD:0,hurtProtected:0,hurtStun:0,sim:0,real:0,freeze:{ticks:0,scope:'actors',targets:[]},slow:0,combo:0,comboTimer:0,enemies:es,projectiles:[],particles:[],rings:[],trail:[],numbers:[],ghosts:[],cues:[],log:[],seed:7021,cam:{x:cb34W/2,y:cb34H/2,z:1},fx:{shake:0,shakeMax:0,kick:0,zoom:0,angle:0,hurt:0},done:false,lost:false,stats:{attacks:0,hits:0,totalContacts:0,misses:0,damage:0,defeats:0,hurt:0,damageTaken:0,dodges:0,evades:0,guards:0,parries:0,breaks:0,rejects:0,buffered:0,expired:0,cancels:0,stuns:0,pausedFrames:0,slowFrames:0,shots:0,blockedInvuln:0,zone:0,last:null}};
}
function cb34Target(s,id){return s.enemies.find(e=>e.id===id&&!e.dead)||null}
function cb34Find(s,cfg,angle=s.angle,unrestricted=false){
 return s.enemies.filter(e=>!e.dead).map(e=>({e,d:cb34Dist(s.x,s.y,e),da:Math.abs(cb34Wrap(Math.atan2(e.y-s.y,e.x-s.x)-angle))})).filter(v=>v.d<=cfg.lockDist&&(unrestricted||v.da<=cb34Rad(cfg.lockAngle))).sort((a,b)=>a.d-b.d||a.da-b.da||a.e.id-b.e.id)[0]?.e||null
}
function cb34Aim(s,x,y){if(Math.hypot(x-s.x,y-s.y)<4)return;if(!s.attack&&!s.dodge&&s.hurtStun<=0){s.angle=Math.atan2(y-s.y,x-s.x);s.lockId=null}}
function cb34Lock(s,cfg){
 let available=s.enemies.filter(e=>!e.dead&&cb34Dist(s.x,s.y,e)<=cfg.lockDist).sort((a,b)=>cb34Dist(s.x,s.y,a)-cb34Dist(s.x,s.y,b)||a.id-b.id);if(!available.length){s.lockId=null;cb34Log(s,'lock-none');return}
 let ix=available.findIndex(e=>e.id===s.lockId);if(ix===available.length-1){s.lockId=null;cb34Log(s,'lock-off')}else{s.lockId=available[ix+1].id;cb34Log(s,'lock',{target:s.lockId})}
}
function cb34Direction(s){let x=Number(s.keys.right)-Number(s.keys.left),y=Number(s.keys.down)-Number(s.keys.up),len=Math.hypot(x,y);return len?{x:x/len,y:y/len,angle:Math.atan2(y,x),moving:true}:{x:0,y:0,angle:s.angle,moving:false}}
function cb34CanCancel(s,cfg){
 let a=s.attack;return !!(cfg.cancel&&a&&a.age+1e-8>=a.wind+a.active+a.recover*cfg.cancelAt/100)
}
function cb34FinishAttack(s,a){
 if(a.finalized||a.shape==='projectile'&&a.fired)return;
 a.finalized=true;if(!a.hit.length){s.stats.misses++;s.combo=0;s.stats.last={result:'空挥',attack:a.key,damage:0,stopMs:0,frames:0,targets:[],mode:a.shape};cb34Log(s,'whiff',{attack:a.key,shape:a.shape})}
}
function cb34CanAct(s,cfg,k){if(s.done||s.lost||s.freeze.ticks>0||s.hurtStun>0||s.dodge)return false;if(s.attack&&!cb34CanCancel(s,cfg))return false;if(k==='dodge'&&s.dodgeCD>0)return false;if(s.keys.guard&&k!=='dodge')return false;return true}
function cb34Pay(s,cfg,n){if(!cfg.stamina)return true;if(s.stamina+1e-6<n){s.stats.rejects++;cb34Log(s,'insufficient-stamina',{need:n,actual:cb34Round(s.stamina,1)});return false}s.stamina=Math.max(0,s.stamina-n);return true}
function cb34AttackData(cfg,key){let heavy=key==='heavy',p=heavy?'heavy':'light';return {key,age:0,wind:cfg[p+'Wind']/1000,active:cfg[p+'Active']/1000,recover:cfg[p+'Recover']/1000,dmg:cfg[p+'Damage'],reach:cfg.range*(heavy?1.18:1),arc:cb34Rad(cfg.arc*(heavy?.8:1)),shape:cfg.shape,swordRadius:cfg.swordRadius,hurtRadius:cfg.hurtRadius,sampleFrames:cfg.sampleFrames,maxHits:heavy?cfg.maxTargets:1,bulletSpeed:cfg.bulletSpeed,bulletRange:cfg.bulletRange,lungeLeft:cfg.lunge,hit:[],damage:0,lastTip:null,lastSample:null,activeFrames:0,trail:null,fired:false,finalized:false}}
function cb34StartAction(s,cfg,key,buffered=false,requested=s.real){
 if(!cb34CanAct(s,cfg,key))return false;
 let cost=key==='dodge'?cfg.dodgeCost:key==='heavy'?cfg.heavyCost:cfg.lightCost;if(!cb34Pay(s,cfg,cost))return true;
 if(s.attack){cb34FinishAttack(s,s.attack);s.attack=null;s.stats.cancels++;cb34Log(s,'cancel',{to:key})}
 if(buffered)s.stats.buffered++;
 if(key==='dodge'){let d=cb34Direction(s);s.dodge={age:0,duration:cfg.dodgeDuration/1000,angle:d.angle,speed:cfg.dodgeSpeed,invStart:cfg.iStart/1000,invEnd:(cfg.iStart+cfg.iDuration)/1000};s.dodgeCD=cfg.dodgeCD/1000;s.stats.dodges++;cb34Log(s,'dodge',{invStartMs:cfg.iStart,invDurationMs:Math.min(cfg.iDuration,Math.max(0,cfg.dodgeDuration-cfg.iStart)),buffered});if(cfg.sound)cb34Cue(s,'dash');return true}
 let a=cb34AttackData(cfg,key),target=cb34Target(s,s.lockId)||(cfg.autoLock?cb34Find(s,cfg):null);a.angle=s.angle;a.target=target?.id||null;a.requested=requested;a.started=s.real;s.attack=a;s.stats.attacks++;cb34Log(s,'attack',{attack:key,shape:a.shape,windupMs:Math.round(a.wind*1000),activeMs:Math.round(a.active*1000),recoveryMs:Math.round(a.recover*1000),latencyMs:Math.round((s.real-requested)*1000),target:a.target,buffered});return true
}
function cb34Input(s,key,down,cfg){if(s.done||s.lost)return;if(key==='lock'){if(down)cb34Lock(s,cfg);return}if(Object.hasOwn(s.keys,key)){if(key==='guard'&&down&&!s.keys.guard){s.guardSince=s.real;cb34Log(s,'guard-start')}s.keys[key]=down;return}if(!down||!['light','heavy','dodge'].includes(key))return;
 if(cb34StartAction(s,cfg,key,false,s.real))return;if(cfg.buffer>0){s.pending={key,requested:s.real,until:s.real+cfg.buffer/1000};cb34Log(s,'buffer',{action:key,ms:cfg.buffer})}else{s.stats.rejects++;cb34Log(s,'input-rejected',{action:key,reason:'忙碌或冷却'})}
}
function cb34Release(s){for(let k in s.keys)s.keys[k]=false}
function cb34TryPending(s,cfg){if(!s.pending)return;if(s.real>s.pending.until+1e-8){s.stats.expired++;cb34Log(s,'buffer-expired',{action:s.pending.key});s.pending=null;return}let p=s.pending;if(cb34StartAction(s,cfg,p.key,true,p.requested))s.pending=null}
function cb34Bound(p){p.x=cb34Clamp(p.x,32,cb34W-32);p.y=cb34Clamp(p.y,60,cb34H-33)}
function cb34Separate(s){for(let e of s.enemies){if(e.dead)continue;let dx=s.x-e.x,dy=s.y-e.y,d=Math.hypot(dx,dy);if(d<38){let a=d>.001?Math.atan2(dy,dx):Math.PI;s.x=e.x+Math.cos(a)*38;s.y=e.y+Math.sin(a)*38;cb34Bound(s)}}}
function cb34SegDist(x,y,a,b){let dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,t=l?cb34Clamp(((x-a.x)*dx+(y-a.y)*dy)/l,0,1):0;return Math.hypot(x-a.x-dx*t,y-a.y-dy*t)}
function cb34Tip(s,a,ratio){let ang=a.angle-a.arc+2*a.arc*cb34Clamp(ratio,0,1);return {x:s.x+Math.cos(ang)*a.reach,y:s.y+Math.sin(ang)*a.reach,ang}}
function cb34Spark(s,cfg,x,y,ang,heavy,kind='spark'){let n=kind==='death'?16:Math.min(100,Math.round(cfg.particleCount*(heavy?cfg.heavyFactor:1)));
 for(let i=0;i<n;i++){let q=cb34Rng(s),a=ang+(cb34Rng(s)-.5)*(kind==='death'?Math.PI*2:1.9),life=cfg.particleLife/1000*(.65+q*.7),v=cfg.particleSpeed*(.35+q);s.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life,max:life,kind,size:1.8+q*4})}if(s.particles.length>350)s.particles.splice(0,s.particles.length-350)}
function cb34Ring(s,x,y,kind,t=.33){s.rings.push({x,y,kind,life:t,max:t})}
function cb34Damage(s,e,a,cfg,dir){
 if(e.dead||a.hit.includes(e.id)||a.hit.length>=a.maxHits)return false;
 a.hit.push(e.id);let heavy=a.key==='heavy',f=heavy?cfg.heavyFactor:1,dmg=Math.min(a.dmg,e.hp);e.hp-=dmg;a.damage+=dmg;s.stats.totalContacts++;s.stats.damage+=dmg;
 if(a.hit.length===1){s.stats.hits++;s.combo++;s.comboTimer=1.65}
 // Actual hit effects except drawing-only effects are independently configured.
 let stop=cfg.stop?(heavy?cfg.heavyStop:cfg.lightStop):0,frames=Math.round(stop/1000/cb34DT);
 if(frames>0){s.freeze.ticks=Math.max(s.freeze.ticks,frames);s.freeze.scope=cfg.stopScope;if(!s.freeze.targets.includes(e.id))s.freeze.targets.push(e.id)}
 if(cfg.slow&&heavy)s.slow=Math.max(s.slow,cfg.slowDuration/1000);
 if(cfg.react)e.react=cfg.reactDuration/1000;if(cfg.flash)e.flash=cfg.flashDuration/1000;e.hitAngle=dir;
 if(cfg.hitstun){e.poise+=heavy?2:1;if(e.poise>=cfg.poise){e.poise=0;e.stun=Math.max(e.stun,cfg.enemyStun/1000*(heavy?1.55:1));if(e.stun>0){e.state='stun';e.timer=0;s.stats.stuns++;cb34Log(s,'enemy-stun',{target:e.id,ms:Math.round(e.stun*1000)})}}}
 if(cfg.knock){let impulse=cfg.impulse*f/cfg.mass;e.vx=Math.cos(dir)*impulse;e.vy=Math.sin(dir)*impulse}
 let cx=e.x-Math.cos(dir)*14,cy=e.y-Math.sin(dir)*14;
 if(cfg.sparks){cb34Spark(s,cfg,cx,cy,dir,heavy);cb34Ring(s,cx,cy,'hit',cfg.particleLife/1000)}
 if(cfg.numbers)s.numbers.push({x:e.x,y:e.y-26,value:dmg,life:.7,max:.7,heavy});
 if(cfg.shake){s.fx.shake=s.fx.shakeMax=cfg.shakeMs/1000;s.fx.heavy=heavy?f:1}if(cfg.kick)s.fx.kick=.18;if(cfg.zoom&&heavy)s.fx.zoom=.25;s.fx.angle=dir;if(cfg.sound)cb34Cue(s,'hit',f);
 s.stats.last={result:'命中',attack:a.key,damage:a.damage,stopMs:Math.round(frames*cb34DT*1000),frames,targets:[...a.hit],mode:a.shape};cb34Log(s,'hit',{attack:a.key,target:e.id,damage:dmg,actualStopFrames:frames,scope:cfg.stopScope,mode:a.shape});
 if(e.hp<=0){e.dead=true;e.state='dead';e.death=cfg.death?.5:0;e.respawn=cfg.infinite&&['training','moving'].includes(s.mission)?.65:0;s.stats.defeats++;if(cfg.death){cb34Spark(s,cfg,e.x,e.y,dir,heavy,'death');cb34Ring(s,e.x,e.y,'death',.5)}if(s.lockId===e.id)s.lockId=null;cb34Log(s,'defeat',{target:e.id,respawn:e.respawn>0});if(cfg.sound)cb34Cue(s,'defeat')}
 return true
}
function cb34Strike(s,a,cfg,dt){
 let ratio=cb34Clamp((a.age-a.wind)/a.active,0,1),tip=cb34Tip(s,a,ratio);
 if(a.activeFrames===0&&cfg.sound)cb34Cue(s,'swing',a.key==='heavy'?cfg.heavyFactor:1);
 a.activeFrames++;
 if(cfg.trail){s.trail.push({x:s.x,y:s.y,tip,angle:a.angle,arc:a.arc,range:a.reach,life:cfg.trailDuration/1000,max:cfg.trailDuration/1000,heavy:a.key==='heavy'});if(s.trail.length>90)s.trail.shift()}
 if(a.shape==='projectile'){if(!a.fired){a.fired=true;s.stats.shots++;s.projectiles.push({owner:'player',x:s.x+Math.cos(a.angle)*22,y:s.y+Math.sin(a.angle)*22,vx:Math.cos(a.angle)*a.bulletSpeed,vy:Math.sin(a.angle)*a.bulletSpeed,left:a.bulletRange/a.bulletSpeed,attack:a,r:Math.max(6,a.swordRadius*.7),dir:a.angle})}return}
 let previous=a.lastTip||cb34Tip(s,a,0),sample=a.activeFrames%a.sampleFrames===1||a.sampleFrames===1||ratio>=.999;
 let candidates=s.enemies.filter(e=>!e.dead&&!a.hit.includes(e.id)).map(e=>({e,d:cb34Dist(s.x,s.y,e),da:Math.abs(cb34Wrap(Math.atan2(e.y-s.y,e.x-s.x)-a.angle))})).sort((x,y)=>x.d-y.d||x.e.id-y.e.id);
 for(let {e,d,da} of candidates){if(a.hit.length>=a.maxHits)break;let valid=false;if(a.shape==='sector'){let tolerance=Math.asin(cb34Clamp(a.hurtRadius/Math.max(1,d),0,1));valid=d<=a.reach+a.hurtRadius&&da<=a.arc+tolerance}else if(a.shape==='sample'){valid=sample&&Math.hypot(e.x-tip.x,e.y-tip.y)<=a.hurtRadius+a.swordRadius}else if(a.shape==='swept'){valid=cb34SegDist(e.x,e.y,previous,tip)<=a.hurtRadius+a.swordRadius}
  if(valid)cb34Damage(s,e,a,cfg,Math.atan2(e.y-s.y,e.x-s.x))}
 if(sample)a.lastSample=tip;a.lastTip=tip;
}
function cb34PlayerHit(s,e,cfg,origin,kind='strike'){
 if(s.done||s.lost)return;let inv=s.dodge&&s.dodge.age+1e-8>=s.dodge.invStart&&s.dodge.age<s.dodge.invEnd;
 if(inv){s.stats.evades++;cb34Log(s,'evade',{from:e.id,kind});if(cfg.guardFx)cb34Ring(s,s.x,s.y,'evade');return}
 if(s.hurtProtected>0){s.stats.blockedInvuln++;cb34Log(s,'hurt-protected',{from:e.id});return}
 let frontal=Math.abs(cb34Wrap(Math.atan2(origin.y-s.y,origin.x-s.x)-s.angle))<=cb34Rad(cfg.guardAngle);
 if(s.keys.guard&&!s.attack&&!s.dodge&&s.hurtStun<=0&&frontal&&kind!=='break'){
  let precise=cfg.parry>0&&s.real-s.guardSince<=cfg.parry/1000+1e-8,cost=cfg.guardCost*(kind==='ranged'?1:1);
  if(precise||cb34Pay(s,cfg,cost)){s.stats.guards++;if(precise){s.stats.parries++;e.stun=Math.max(e.stun,.7);e.state='stun';e.timer=0;cb34Log(s,'parry',{from:e.id,windowMs:cfg.parry})}else cb34Log(s,'guard',{from:e.id,cost:cfg.stamina?cost:0});if(cfg.guardFx)cb34Ring(s,s.x,s.y,precise?'parry':'guard',.42);if(cfg.sound)cb34Cue(s,precise?'parry':'guard');return}
  s.stats.breaks++;cb34Log(s,'guard-break',{from:e.id,reason:'体力不足'})
 }else if(s.keys.guard&&kind==='break'){s.stats.breaks++;cb34Log(s,'guard-break',{from:e.id,reason:'破防技'})}
 let dmg=Math.min(s.hp,Math.round(cfg.enemyDamage*(kind==='break'?1.2:kind==='ranged'?.78:1)));s.hp-=dmg;s.stats.hurt++;s.stats.damageTaken+=dmg;s.hurtProtected=cfg.hurtGuard/1000;s.hurtStun=cfg.hurtStun/1000;s.fx.hurt=.24;s.vx=s.vy=0;if(s.attack){cb34FinishAttack(s,s.attack);s.attack=null}if(s.dodge)s.dodge=null;s.combo=0;cb34Log(s,'hurt',{from:e.id,damage:dmg,hp:s.hp,kind,protectedMs:cfg.hurtGuard});if(cfg.sound)cb34Cue(s,'hurt');
 if(!s.hp){s.lost=true;cb34Log(s,'lost')}
}
function cb34EnemyStep(s,e,cfg,dt,slots){
 if(e.dead){if(e.respawn>0){e.respawn=Math.max(0,e.respawn-dt);if(!e.respawn){e.hp=e.max;e.dead=false;e.state='idle';e.vx=e.vy=e.react=e.flash=e.poise=e.stun=0;e.x=e.baseX;e.y=e.baseY;cb34Log(s,'target-reset',{target:e.id})}}return slots}
 e.x+=e.vx*dt;e.y+=e.vy*dt;e.vx*=Math.exp(-cfg.damping*dt);e.vy*=Math.exp(-cfg.damping*dt);cb34Bound(e);
 if(e.stun>0){e.stun=Math.max(0,e.stun-dt);if(!e.stun){e.state='recover';e.timer=cfg.enemyRecover/1000*.5}return slots}
 if(e.kind==='dummy')return slots;
 if(e.kind==='moving'){e.y+=e.moveDir*cfg.movingSpeed*dt;if(e.y>405||e.y<125){e.moveDir*=-1;e.y=cb34Clamp(e.y,125,405)}return slots}
 let dx=s.x-e.x,dy=s.y-e.y,d=Math.hypot(dx,dy),ang=Math.atan2(dy,dx),ranged=e.kind==='shooter',leash=cb34Dist(e.baseX,e.baseY,e),reach=cfg.enemyReach*(e.kind==='flanker'?.9:1);
 if(e.state==='windup'){e.timer=Math.max(0,e.timer-dt);if(e.timer<=0){if(ranged){let speed=cfg.bulletSpeed*.62;s.projectiles.push({owner:'enemy',enemy:e.id,x:e.x+Math.cos(e.attackDir)*20,y:e.y+Math.sin(e.attackDir)*20,vx:Math.cos(e.attackDir)*speed,vy:Math.sin(e.attackDir)*speed,left:1.8,r:7,dir:e.attackDir});cb34Log(s,'enemy-shot',{target:e.id})}else if(d<=reach&&Math.abs(cb34Wrap(ang-e.attackDir))<=cb34Rad(e.attackType==='break'?40:70)){cb34PlayerHit(s,e,cfg,{x:e.x,y:e.y},e.attackType)}else cb34Log(s,'enemy-whiff',{target:e.id,kind:e.attackType});e.state='recover';e.timer=cfg.enemyRecover/1000;slots=Math.max(0,slots-1)}return slots}
 if(e.state==='recover'){e.timer=Math.max(0,e.timer-dt);if(e.timer<=0){e.state='idle';e.cd=cfg.enemyGap/1000*(e.kind==='flanker'?.86:1)}return slots}
 if(e.state==='stun')e.state='idle';
 e.cd=Math.max(0,e.cd-dt);e.angle=cb34Toward(e.angle,ang,cb34Rad(540)*dt);
 if(leash>cfg.leash){let q=Math.atan2(e.baseY-e.y,e.baseX-e.x);e.x+=Math.cos(q)*cfg.enemySpeed*dt;e.y+=Math.sin(q)*cfg.enemySpeed*dt;e.state='return';cb34Bound(e);return slots}
 let attackRange=ranged?Math.min(570,cfg.bulletRange):reach+22;
 if(!e.cd&&d<=attackRange&&slots<cfg.enemySlots){e.state='windup';e.timer=cfg.enemyWind/1000*(e.kind==='flanker'?.83:1);e.warnMax=e.timer;e.attackDir=ang;e.cycle++;e.attackType=ranged?'ranged':e.cycle%3===0?'break':'strike';slots++;cb34Log(s,'enemy-warning',{target:e.id,kind:e.attackType,windupMs:Math.round(e.timer*1000)});return slots}
 let want=ranged?260:reach*.76,speed=cfg.enemySpeed*(e.kind==='flanker'?1.3:1);
 if(d>want+16){let a=ang+(e.kind==='flanker'?.38:0);e.x+=Math.cos(a)*speed*dt;e.y+=Math.sin(a)*speed*dt;e.state='chase'}else if(ranged&&d<want-45){e.x-=Math.cos(ang)*speed*.7*dt;e.y-=Math.sin(ang)*speed*.7*dt;e.state='kite'}else e.state='idle';cb34Bound(e);return slots
}
function cb34Projectiles(s,cfg,dt){
 let keep=[];for(let p of s.projectiles){let old={x:p.x,y:p.y};p.x+=p.vx*dt;p.y+=p.vy*dt;p.left-=dt;let used=false;
 if(p.owner==='player'){
  let a=p.attack,es=s.enemies.filter(e=>!e.dead&&!a.hit.includes(e.id)).map(e=>({e,d:cb34SegDist(e.x,e.y,old,p),along:cb34Dist(old.x,old.y,e)})).filter(v=>v.d<=a.hurtRadius+p.r).sort((a,b)=>a.along-b.along);
  if(es.length){cb34Damage(s,es[0].e,a,cfg,p.dir);used=true}
 }else{let e=s.enemies.find(x=>x.id===p.enemy);if(e&&cb34SegDist(s.x,s.y,old,p)<=20+p.r){cb34PlayerHit(s,e,cfg,old,'ranged');used=true}}
 if(!used&&p.left>0&&p.x>=0&&p.x<=cb34W&&p.y>=0&&p.y<=cb34H)keep.push(p);
 else if(p.owner==='player'){let a=p.attack;if(!a.finalized){a.finalized=true;if(!a.hit.length){s.stats.misses++;s.combo=0;s.stats.last={result:'远程空挥',attack:a.key,damage:0,stopMs:0,frames:0,targets:[],mode:a.shape};cb34Log(s,'whiff',{attack:a.key,shape:a.shape})}}}
 }s.projectiles=keep
}
function cb34VisualTick(s,dt){for(let k of ['shake','kick','zoom','hurt'])s.fx[k]=Math.max(0,s.fx[k]-dt);
 for(let e of s.enemies){e.react=Math.max(0,e.react-dt);e.flash=Math.max(0,e.flash-dt);e.death=Math.max(0,e.death-dt)}
 for(let p of s.particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.97;p.vy*=.97}for(let a of ['particles','rings','numbers','trail','ghosts']){if(a!=='particles')s[a].forEach(p=>p.life-=dt);s[a]=s[a].filter(p=>p.life>0)}
}
function cb34CameraStep(s,cfg,dt){let target=cb34Target(s,s.lockId)||cb34Target(s,s.attack?.target)||s.enemies.filter(e=>!e.dead).sort((a,b)=>cb34Dist(s.x,s.y,a)-cb34Dist(s.x,s.y,b))[0],z=cfg.camera==='full'?1:cfg.cameraZoom,x=cfg.camera==='full'?cb34W/2:cfg.camera==='duel'&&target?(s.x+target.x)/2:s.x,y=cfg.camera==='full'?cb34H/2:cfg.camera==='duel'&&target?(s.y+target.y)/2:s.y;let smooth=1-Math.exp(-cfg.cameraFollow*dt);s.cam.z+=(z-s.cam.z)*smooth;let zz=Math.max(1,s.cam.z);s.cam.x+=(cb34Clamp(x,cb34W/(2*zz),cb34W-cb34W/(2*zz))-s.cam.x)*smooth;s.cam.y+=(cb34Clamp(y,cb34H/(2*zz),cb34H-cb34H/(2*zz))-s.cam.y)*smooth}
function cb34Step(s,cfg,wall=cb34DT){
 cb34VisualTick(s,wall);cb34CameraStep(s,cfg,wall);if(s.done||s.lost)return;s.real+=wall;
 if(!cfg.stop){s.freeze.ticks=0;s.freeze.targets=[]}
 const frozen=s.freeze.ticks>0,scope=s.freeze.scope,frozenIds=frozen?[...s.freeze.targets]:[];
 if(frozen){s.freeze.ticks--;s.stats.pausedFrames++;if(!s.freeze.ticks)s.freeze.targets=[]}
 let slow=cfg.slow&&s.slow>0;s.slow=Math.max(0,s.slow-wall);let dt=wall*(slow?cfg.slowScale:1);if(slow&&!frozen)s.stats.slowFrames++;
 if(s.pending&&s.real>s.pending.until+1e-8){s.stats.expired++;cb34Log(s,'buffer-expired',{action:s.pending.key});s.pending=null}
 if(frozen&&scope==='world')return;
 s.sim+=dt;
 if(!frozen){
  s.comboTimer=Math.max(0,s.comboTimer-dt);if(!s.comboTimer)s.combo=0;s.dodgeCD=Math.max(0,s.dodgeCD-dt);s.hurtProtected=Math.max(0,s.hurtProtected-dt);s.hurtStun=Math.max(0,s.hurtStun-dt);
  if(!cfg.stamina)s.stamina=100;else if(!s.attack&&!s.dodge&&!s.keys.guard&&!s.hurtStun)s.stamina=Math.min(100,s.stamina+cfg.regen*dt);
  if(s.lockId){let e=cb34Target(s,s.lockId);if(!e||cb34Dist(s.x,s.y,e)>cfg.lockDist)s.lockId=null}
  cb34TryPending(s,cfg);let input=cb34Direction(s),lock=cb34Target(s,s.lockId);
  if(s.dodge){let d=s.dodge;s.x+=Math.cos(d.angle)*d.speed*dt;s.y+=Math.sin(d.angle)*d.speed*dt;d.age+=dt;if(cfg.afterimage&&Math.floor(d.age/wall)%3===0)s.ghosts.push({x:s.x,y:s.y,angle:d.angle,life:.19,max:.19});if(d.age>=d.duration){s.dodge=null;cb34TryPending(s,cfg)}}
  else if(!s.attack&&!s.hurtStun){let targetAngle=lock?Math.atan2(lock.y-s.y,lock.x-s.x):input.angle;if(input.moving||lock)s.angle=cb34Toward(s.angle,targetAngle,cb34Rad(cfg.turn)*dt);let speed=cfg.speed*(s.keys.guard?.42:1);s.vx=cb34Approach(s.vx,input.x*speed,(input.moving?cfg.accel:cfg.brake)*dt);s.vy=cb34Approach(s.vy,input.y*speed,(input.moving?cfg.accel:cfg.brake)*dt);let len=Math.hypot(s.vx,s.vy);if(len>speed){s.vx*=speed/len;s.vy*=speed/len}s.x+=s.vx*dt;s.y+=s.vy*dt}
  else{s.vx=s.vy=0}
  cb34Bound(s);cb34Separate(s);
  let a=s.attack;if(a){
   if(a.age<a.wind&&cfg.track){let e=cb34Target(s,a.target);if(e&&cb34Dist(s.x,s.y,e)<=cfg.lockDist){let ang=Math.atan2(e.y-s.y,e.x-s.x);a.angle=cb34Toward(a.angle,ang,cb34Rad(cfg.trackRate)*dt);s.angle=a.angle;let d=cb34Dist(s.x,s.y,e),step=Math.min(a.lungeLeft,Math.max(0,d-42),180*dt);if(step>0){s.x+=Math.cos(a.angle)*step;s.y+=Math.sin(a.angle)*step;a.lungeLeft-=step;cb34Bound(s);cb34Separate(s)}}}
   let old=a.age;a.age+=dt;
   if(a.age+1e-9>=a.wind&&old<a.wind+a.active+1e-9){cb34Strike(s,a,cfg,dt)}
   if(a.age>=a.wind+a.active+a.recover-1e-9){cb34FinishAttack(s,a);s.attack=null;cb34TryPending(s,cfg)}
  }
 }
 let slots=s.enemies.filter(e=>!e.dead&&e.state==='windup').length;
 for(let e of s.enemies){if(frozen&&frozenIds.includes(e.id))continue;if(s.done||s.lost)break;slots=cb34EnemyStep(s,e,cfg,dt,slots)}
 cb34Projectiles(s,cfg,dt);cb34Bound(s);cb34Separate(s);
 if(s.mission==='hold'&&Math.hypot(s.x-480,s.y-270)<=105&&!s.lost){s.stats.zone+=dt;if(s.stats.zone>=12){s.done=true;cb34Log(s,'zone-cleared',{seconds:cb34Round(s.stats.zone)})}}
 if(s.enemies.every(e=>e.dead)&&!(['training','moving'].includes(s.mission)&&cfg.infinite)){s.done=true;cb34Log(s,'complete',{defeats:s.stats.defeats});if(cfg.sound)cb34Cue(s,'win')}
}
function cb34ResetTargets(s){for(let e of s.enemies){e.x=e.baseX;e.y=e.baseY;e.vx=e.vy=0;if(['training','moving'].includes(s.mission)){e.hp=e.max;e.dead=false;e.state='idle';e.stun=0;e.poise=0;e.respawn=0}}cb34Log(s,'manual-target-reset')}
function cb34Metrics(s){let v=s.stats;return {...v,zone:cb34Round(v.zone),seconds:cb34Round(s.real),simSeconds:cb34Round(s.sim),hitRate:v.attacks?cb34Round(v.hits/v.attacks*100,1):0,pausedMs:Math.round(v.pausedFrames*cb34DT*1000),hp:s.hp,stamina:cb34Round(s.stamina,1),mission:s.mission,complete:s.done,lost:s.lost}}
