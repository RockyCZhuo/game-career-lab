/* Fixed-step character controller. AABB movement, one-way platforms and sweep crossings are independent of drawing. */
const mv35Clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const mv35Toward=(v,t,n)=>v<t?Math.min(t,v+n):Math.max(t,v-n);
const mv35Round=(v,n=2)=>Number.isFinite(v)?Math.round(v*10**n)/10**n:null;
const mv35Map=id=>mv35Maps.find(m=>m.id===id)||mv35Maps[0];
function mv35Physics(c){let t=c.apexTime/1000,g=c.jumpModel==='raw'?c.rawGravity:2*c.jumpHeight/(t*t),v=c.jumpModel==='raw'?c.rawVelocity:g*t;return {gravity:g,jumpSpeed:v,theoryHeight:v*v/(2*g),theoryApex:v/g}}
function mv35Log(s,type,details={}){s.log.push({t:mv35Round(s.t,3),type,...details});if(s.log.length>320)s.log.shift()}
function mv35Cue(s,type,power=1){s.cues.push({type,power});if(s.cues.length>40)s.cues.shift()}
function mv35Rng(s){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return s.seed/4294967296}
function mv35PlatformPosition(p,t){let d=p.motion?Math.sin(t*2*Math.PI/p.motion.period+(p.motion.phase||0))*p.motion.amp:0;return {x:p.baseX+(p.motion?.axis==='x'?d:0),y:p.baseY+(p.motion?.axis==='y'?d:0)}}
function mv35Init(id='port'){
 let m=mv35Map(id),ps=m.platforms.map(p=>{let q={...p,baseX:p.x,baseY:p.y,dx:0,dy:0,vx:0,vy:0};Object.assign(q,mv35PlatformPosition(q,0));return q}),g=ps.find(p=>m.start.x>=p.x&&m.start.x<=p.x+p.w&&Math.abs(m.start.y-p.y)<.01);
 return {map:m.id,x:m.start.x,y:m.start.y,vx:0,vy:0,face:1,ground:g?.id||null,wall:0,wallLock:0,coyote:0,jumpReq:null,jumpCount:0,airJumpUsed:false,activeJump:null,dash:null,dashCD:0,airDashUsed:false,dropLeft:0,dropId:null,platformMemory:{x:0,y:0,left:0},keys:{left:false,right:false,jump:false,down:false,sprint:false},input:[],inputSeq:0,t:0,done:false,platforms:ps,chips:m.chips.map(()=>false),zones:m.zones?.map(()=>false)||[],zoneIndex:0,zoneHold:0,exitHold:0,check:{...m.start,id:g?.id||null},safe:true,cam:{x:mv35W/2,y:mv35H/2,z:1},shake:0,shakeMax:0,landFx:0,jumpFx:0,particles:[],ghosts:[],trace:[],cues:[],log:[],seed:45131,prevMove:0,stopOrigin:null,reverse:null,stats:{jumps:0,falls:0,failedJumps:0,coyote:0,buffer:0,bufferExpired:0,airJumps:0,wallJumps:0,wallSlides:0,corner:0,headBumps:0,wallBumps:0,landings:0,dashes:0,dashRejected:0,drop:0,carryFrames:0,inherit:0,reversals:0,maxSpeed:0,lastInputLag:null,lastJumpLatency:null,lastStopDistance:null,lastReverseDistance:null,lastJumpHeight:null,lastApexMs:null,lastAirtimeMs:null,lastDashDistance:null,pickups:0,zoneStops:0}}
}
function mv35Overlap(x,y,c,p){let h=c.width/2;return x+h>p.x+.00001&&x-h<p.x+p.w-.00001&&y>p.y+.00001&&y-c.height<p.y+p.h-.00001}
function mv35XOverlap(x,c,p){return x+c.width/2>p.x+.00001&&x-c.width/2<p.x+p.w-.00001}
function mv35CanOccupy(s,c,x,y,exclude=null){let m=mv35Map(s.map);return x>=c.width/2&&x<=m.width-c.width/2&&!s.platforms.some(p=>p!==exclude&&p.type==='solid'&&mv35Overlap(x,y,c,p))}
function mv35ResolveBody(s,c){
 let hits=s.platforms.filter(p=>p.type==='solid'&&mv35Overlap(s.x,s.y,c,p));if(!hits.length)return;
 let candidates=[];for(let p of hits){candidates.push({x:p.x-c.width/2,y:s.y},{x:p.x+p.w+c.width/2,y:s.y},{x:s.x,y:p.y},{x:s.x,y:p.y+p.h+c.height})}
 candidates.sort((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b.x-s.x,b.y-s.y));
 let q=candidates.find(a=>mv35CanOccupy(s,c,a.x,a.y));if(q){if(q.x!==s.x)s.vx=0;if(q.y!==s.y)s.vy=0;s.x=q.x;s.y=q.y;s.ground=null;mv35Log(s,'collider-resolve')}else{mv35Respawn(s,c,'collider-overlap')}
}
function mv35PlatformActive(s,p){return !(p.type==='oneway'&&s.dropLeft>0&&s.dropId===p.id)}
function mv35GroundNear(s,c,gap=0){return s.platforms.filter(p=>mv35PlatformActive(s,p)&&mv35XOverlap(s.x,c,p)&&p.y>=s.y-.01&&p.y<=s.y+gap+.01).sort((a,b)=>a.y-b.y)[0]||null}
function mv35WallNear(s,c){let l=s.x-c.width/2,r=s.x+c.width/2,top=s.y-c.height,limit=c.wallGrace+.02;let best=null;
 for(let p of s.platforms){if(p.type!=='solid'||s.y<=p.y+.1||top>=p.y+p.h-.1)continue;let dl=l-(p.x+p.w),dr=p.x-r;if(dl>=-.03&&dl<=limit&&(!best||dl<best.d))best={dir:-1,d:dl};if(dr>=-.03&&dr<=limit&&(!best||dr<best.d))best={dir:1,d:dr}}
 return best?.dir||0
}
function mv35Input(s,key,down,c){if(s.done)return;if(!['left','right','jump','dash','down','sprint'].includes(key))return;let delay=c.delay?c.delayMs/1000:0,last=s.input.at(-1),at=Math.max(s.t+delay,last?.at??0);s.input.push({key,down:!!down,pressed:s.t,at,seq:++s.inputSeq});if(s.input.length>120)s.input.splice(0,s.input.length-120);mv35Log(s,down?'input-down':'input-up',{key,requestedDelayMs:Math.round(delay*1000)})}
function mv35Release(s){s.input=[];Object.keys(s.keys).forEach(k=>s.keys[k]=false);s.jumpReq=null;s.prevMove=0;s.stopOrigin=null;s.reverse=null}
function mv35Dust(s,c,x,y,kind,power=1){if(!c.dust)return;let n=Math.min(55,Math.round(c.dustCount*power));for(let i=0;i<n;i++){let q=mv35Rng(s),life=.23+mv35Rng(s)*.25,dir=mv35Rng(s)*2-1;s.particles.push({x,y,vx:dir*(20+q*100),vy:-35-q*65,life,max:life,kind,size:1.5+q*3.5})}if(s.particles.length>300)s.particles.splice(0,s.particles.length-300)}
function mv35StartJump(s,c,req,kind){
 let physics=mv35Physics(c),v=physics.jumpSpeed,xBonus=0,yBonus=0;
 if(kind==='wall'){s.airJumpUsed=false;s.vx=-s.wall*c.wallX;s.face=-s.wall;s.wallLock=c.wallLock/1000;v=c.wallY;s.stats.wallJumps++}
 if(kind==='air'){v*=c.airJumpMult;s.airJumpUsed=true;s.stats.airJumps++}
 if(kind==='coyote')s.stats.coyote++;
 if((kind==='normal'||kind==='coyote'||kind==='buffered')&&c.inherit&&s.platformMemory.left>0){xBonus=s.platformMemory.x*c.inheritAmount;yBonus=s.platformMemory.y*c.inheritAmount;s.vx+=xBonus;s.stats.inherit++;mv35Log(s,'platform-momentum',{vx:mv35Round(xBonus),vy:mv35Round(yBonus)});s.platformMemory.left=0}
 if(kind==='buffered')s.stats.buffer++;
 s.vy=-v+yBonus;s.ground=null;s.coyote=0;s.jumpCount++;s.jumpReq=null;s.stats.jumps++;s.stats.lastJumpLatency=Math.round((s.t-req.pressed)*1000);s.activeJump={startY:s.y,peakY:s.y,t:s.t,apex:null,cut:false,kind};s.jumpFx=.17;mv35Log(s,'jump',{kind,latencyMs:s.stats.lastJumpLatency,initialVy:mv35Round(s.vy),vx:mv35Round(s.vx)});
 if(c.variable&&!s.keys.jump){s.vy*=c.cutFactor;s.activeJump.cut=true;mv35Log(s,'jump-cut',{reason:'缓存输入已释放'})}
 if(c.audio)mv35Cue(s,'jump',kind==='wall'?1.15:1);mv35Dust(s,c,s.x,s.y,'jump')
}
function mv35TryJump(s,c){let r=s.jumpReq;if(!r)return false;if(s.t>r.until+1e-9){s.stats.failedJumps++;s.stats.bufferExpired++;mv35Log(s,'jump-expired',{waitMs:Math.round((s.t-r.pressed)*1000)});s.jumpReq=null;return false}
 if(s.dash)return false;if(s.ground){mv35StartJump(s,c,r,r.wasAir?'buffered':'normal');return true}if(c.coyote&&s.coyote>0&&s.jumpCount===0){mv35StartJump(s,c,r,'coyote');return true}
 let wall=mv35WallNear(s,c);if(c.wallJump&&wall){s.wall=wall;mv35StartJump(s,c,r,'wall');return true}
 if(c.doubleJump&&!s.airJumpUsed&&(s.jumpCount>0||!s.ground)){mv35StartJump(s,c,r,'air');return true}return false
}
function mv35DashStart(s,c){if(!c.dash||s.dash||s.dashCD>0||(!s.ground&&c.airDashOnce&&s.airDashUsed)){s.stats.dashRejected++;mv35Log(s,'dash-rejected',{reason:!c.dash?'disabled':s.dashCD>0?'cooldown':'air-limit'});return}
 let dir=Number(s.keys.right)-Number(s.keys.left)||s.face;s.dash={dir,remaining:c.dashMs/1000,speed:c.dashSpeed,startX:s.x};s.dashCD=c.dashCD/1000;s.face=dir;if(!s.ground)s.airDashUsed=true;s.stats.dashes++;if(c.dashZeroG&&!s.ground)s.vy=0;mv35Log(s,'dash',{durationMs:c.dashMs,speed:c.dashSpeed});if(c.audio)mv35Cue(s,'dash')
}
function mv35DashEnd(s,c,why='time'){if(!s.dash)return;let d=s.dash;s.stats.lastDashDistance=mv35Round(Math.abs(s.x-d.startX),1);mv35Log(s,'dash-end',{reason:why,distance:s.stats.lastDashDistance});s.dash=null;let max=c.speed*(c.sprint&&s.keys.sprint?c.sprintMult:1);s.vx=mv35Clamp(s.vx,-max,max)}
function mv35Process(s,c){let ready=s.input.filter(q=>q.at<=s.t+1e-9);s.input=s.input.filter(q=>q.at>s.t+1e-9);
 for(let q of ready){s.stats.lastInputLag=Math.round((s.t-q.pressed)*1000);mv35Log(s,'input-applied',{key:q.key,down:q.down,delayMs:s.stats.lastInputLag});if(q.key==='dash'){if(q.down)mv35DashStart(s,c);continue}
  let old=s.keys[q.key];s.keys[q.key]=q.down;
  if(q.key==='jump'&&q.down&&!old){s.jumpReq={pressed:q.pressed,until:s.t+(c.buffer?c.bufferMs/1000:0)+1e-9,wasAir:!s.ground};if(!mv35TryJump(s,c)&&(!c.buffer||c.bufferMs===0)){s.stats.failedJumps++;s.jumpReq=null;mv35Log(s,'jump-rejected',{reason:'没有可用跳跃窗口'})}}
  if(q.key==='jump'&&!q.down&&old){if(c.bufferHold&&s.jumpReq){s.jumpReq=null;s.stats.failedJumps++;mv35Log(s,'buffer-cancelled')}if(c.variable&&s.activeJump&&!s.activeJump.cut&&s.vy<0){s.vy*=c.cutFactor;s.activeJump.cut=true;mv35Log(s,'jump-cut',{vy:mv35Round(s.vy)})}}
  if(q.key==='down'&&q.down&&!old&&c.drop&&s.ground){let p=s.platforms.find(p=>p.id===s.ground);if(p?.type==='oneway'){s.dropId=p.id;s.dropLeft=c.dropMs/1000;s.ground=null;s.coyote=0;s.jumpCount=1;s.y+=2;s.vy=75;s.stats.drop++;mv35Log(s,'drop-through',{platform:p.id})}}
 }
}
function mv35Horizontal(s,c,dx){let m=mv35Map(s.map),old=s.x,h=c.width/2,next=mv35Clamp(old+dx,h,m.width-h),hit=0;
 if(dx>0){for(let p of s.platforms){if(p.type!=='solid'||s.y<=p.y+.00001||s.y-c.height>=p.y+p.h-.00001)continue;if(old+h<=p.x+.01&&next+h>p.x){next=Math.min(next,p.x-h);hit=1}}}
 else if(dx<0){for(let p of s.platforms){if(p.type!=='solid'||s.y<=p.y+.00001||s.y-c.height>=p.y+p.h-.00001)continue;if(old-h>=p.x+p.w-.01&&next-h<p.x+p.w){next=Math.max(next,p.x+p.w+h);hit=-1}}}
 s.x=next;if(hit){if(s.wall!==hit){s.stats.wallBumps++;mv35Log(s,'wall-contact',{direction:hit})}s.vx=0;s.wall=hit;if(s.dash)mv35DashEnd(s,c,'wall')}
 return hit
}
function mv35CornerFix(s,c,p,newY){if(!c.corner||c.cornerPx<=0)return false;let h=c.width/2,choices=[p.x-h-s.x,p.x+p.w+h-s.x].filter(d=>Math.abs(d)<=c.cornerPx+.01).sort((a,b)=>Math.abs(a)-Math.abs(b));let d=choices.find(v=>mv35CanOccupy(s,c,s.x+v,newY));if(d==null)return false;s.x+=d;s.stats.corner++;mv35Log(s,'corner-correct',{px:mv35Round(d,1),obstacle:p.id});return true}
function mv35Vertical(s,c,dy){let old=s.y,next=old+dy,land=null;
 if(dy>=0){for(let p of s.platforms){if(!mv35PlatformActive(s,p)||!mv35XOverlap(s.x,c,p))continue;let prevTop=p.y-p.dy;if(old<=Math.max(p.y,prevTop)+.02&&next>=p.y-.001){if(!land||p.y<land.y)land=p}}
  if(land){s.y=land.y;let downV=s.vy;s.vy=0;return {land,downV}}}
 else{let top=old-c.height,nTop=next-c.height;let ceilings=s.platforms.filter(p=>p.type==='solid'&&mv35XOverlap(s.x,c,p)&&top>=p.y+p.h-.01&&nTop<p.y+p.h).sort((a,b)=>b.y+b.h-a.y-a.h);
  for(let p of ceilings){if(!mv35XOverlap(s.x,c,p))continue;if(mv35CornerFix(s,c,p,next))continue;next=Math.max(next,p.y+p.h+c.height);s.vy=0;s.stats.headBumps++;mv35Log(s,'ceiling-contact',{obstacle:p.id});break}}
 s.y=next;return {land:null,downV:0}
}
function mv35Land(s,c,p,downV,wasGround){
 s.ground=p.id;s.coyote=c.coyote?c.coyoteMs/1000:0;s.jumpCount=0;s.airJumpUsed=false;s.airDashUsed=false;s.wallLock=0;
 if(!wasGround){s.stats.landings++;s.landFx=c.squashTime/1000;if(c.landingShake){s.shake=s.shakeMax=c.shakeMs/1000}if(s.activeJump){let a=s.activeJump;s.stats.lastJumpHeight=mv35Round(a.startY-a.peakY,1);s.stats.lastAirtimeMs=Math.round((s.t-a.t)*1000);s.stats.lastApexMs=a.apex==null?null:Math.round((a.apex-a.t)*1000);s.activeJump=null}
  mv35Log(s,'land',{platform:p.id,speed:mv35Round(Math.abs(downV),0),peak:s.stats.lastJumpHeight,airtimeMs:s.stats.lastAirtimeMs});mv35Dust(s,c,s.x,s.y,'land',1.3);if(c.audio)mv35Cue(s,'land',Math.max(.5,Math.min(1.5,Math.abs(downV)/600)))}
 if(p.type==='solid'&&!p.motion&&p.w>=Math.max(85,c.width*2)&&p.y>190){s.check={x:mv35Clamp(s.x,p.x+c.width/2+5,p.x+p.w-c.width/2-5),y:p.y,id:p.id}}
}
function mv35PlatformsStep(s,c,dt){let prior=s.ground,p0=prior?s.platforms.find(p=>p.id===prior):null;for(let p of s.platforms){let q=mv35PlatformPosition(p,s.t);p.dx=q.x-p.x;p.dy=q.y-p.y;p.vx=p.dx/dt;p.vy=p.dy/dt;p.x=q.x;p.y=q.y}
 if(p0?.motion){if(c.carry){s.x+=p0.dx;s.y+=p0.dy;s.stats.carryFrames++}
  if(Math.hypot(p0.vx,p0.vy)>.01){s.platformMemory={x:p0.vx,y:p0.vy,left:c.inheritMs/1000}}
 }else{s.platformMemory.left=Math.max(0,s.platformMemory.left-dt)}
}
function mv35Respawn(s,c,reason='fall'){
 if(reason==='fall'){s.stats.falls++;mv35Log(s,'fall',{checkpoint:s.check.id})}else mv35Log(s,'respawn',{reason});let m=mv35Map(s.map),p=s.platforms.find(p=>p.id===s.check.id);let x=s.check.x,y=s.check.y;if(p&&p.type==='solid'){x=mv35Clamp(x,p.x+c.width/2+4,p.x+p.w-c.width/2-4);y=p.y}
 if(!mv35CanOccupy(s,c,x,y)){x=m.start.x;y=m.start.y;p=s.platforms.find(q=>q.x<=x&&q.x+q.w>=x&&q.y===y)}
 s.x=x;s.y=y;s.vx=s.vy=0;s.ground=p?.id||null;s.coyote=0;s.jumpCount=0;s.airJumpUsed=false;s.airDashUsed=false;s.dash=null;s.dashCD=0;s.dropLeft=0;s.dropId=null;s.wallLock=0;s.wall=0;s.jumpReq=null;s.activeJump=null;s.stopOrigin=null;s.reverse=null;s.platformMemory.left=0;s.input=[];s.exitHold=0;s.zoneHold=0;if(c.audio&&reason==='fall')mv35Cue(s,'fail');s.cam.x=mv35Clamp(x+100,mv35W/2,m.width-mv35W/2);s.cam.y=mv35H/2;mv35Camera(s,c,1)
}
function mv35ChipPosition(s,q){let p=q.platform&&s.platforms.find(p=>p.id===q.platform);return p?{x:p.x+q.dx,y:p.y+q.dy}:{x:q.x,y:q.y}}
function mv35Objectives(s,c,dt){let m=mv35Map(s.map);
 m.chips.forEach((q,i)=>{if(s.chips[i])return;let p=mv35ChipPosition(s,q);if(Math.hypot(s.x-p.x,s.y-c.height/2-p.y)<29){s.chips[i]=true;s.stats.pickups++;mv35Log(s,'pickup',{chip:i+1});if(c.audio)mv35Cue(s,'chip');mv35Dust(s,c,p.x,p.y,'chip',1.4)}});
 if(m.zones?.length){let z=m.zones[s.zoneIndex];if(z&&!s.zones[s.zoneIndex]&&s.x>=z.a&&s.x<=z.b&&s.ground&&Math.abs(s.vx)<15){s.zoneHold+=dt;if(s.zoneHold>=.4){s.zones[s.zoneIndex]=true;s.zoneIndex++;s.zoneHold=0;s.stats.zoneStops++;mv35Log(s,'stop-zone',{zone:s.zoneIndex});if(c.audio)mv35Cue(s,'chip')}}else s.zoneHold=0;if(s.zones.every(Boolean))s.done=true}
 if(m.exit&&s.chips.every(Boolean)&&s.x>=m.exit.a&&s.x<=m.exit.b&&s.ground&&Math.abs(s.vx)<20){s.exitHold+=dt;if(s.exitHold>=.25)s.done=true}else if(m.exit)s.exitHold=0;
 if(s.done){mv35Log(s,'complete',{seconds:mv35Round(s.t),pickups:s.stats.pickups,stops:s.stats.zoneStops});if(c.audio)mv35Cue(s,'win')}
}
function mv35Camera(s,c,dt){
 let m=mv35Map(s.map),z=c.cameraZoom,half=mv35W/(2*z),hh=mv35H/(2*z),baseY=m.start.y-mv35H*.22/z;
 let centerY=mv35Clamp((c.verticalFollow?s.y-mv35H*.22/z:baseY),hh-100,mv35H+95-hh);
 if(c.camera==='fixed'){s.cam.x=mv35Clamp(m.start.x+half*.7,half,m.width-half);s.cam.y=mv35Clamp(baseY,hh-100,mv35H+95-hh);s.cam.z=z;return}
 let center=s.cam.x,look=(s.vx===0?s.face:Math.sign(s.vx))*c.lookahead,target=s.x+look,zone=c.deadzone;
 if(c.camera==='smooth'){let delta=target-center;if(Math.abs(delta)>zone)center=target-Math.sign(delta)*zone;let factor=1-Math.exp(-c.follow*dt);s.cam.x+=(mv35Clamp(center,half,m.width-half)-s.cam.x)*factor;s.cam.z+=(z-s.cam.z)*factor;s.cam.y+=(centerY-s.cam.y)*factor}
 else{s.cam.x=mv35Clamp(target,half,m.width-half);s.cam.z=z;s.cam.y=centerY}
}
function mv35FxTick(s,dt){s.landFx=Math.max(0,s.landFx-dt);s.jumpFx=Math.max(0,s.jumpFx-dt);s.shake=Math.max(0,s.shake-dt);for(let p of s.particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=170*dt;p.vx*=.96}for(let p of s.ghosts)p.life-=dt;s.particles=s.particles.filter(p=>p.life>0);s.ghosts=s.ghosts.filter(p=>p.life>0)}
function mv35Step(s,c,dt=mv35DT){
 mv35FxTick(s,dt);if(s.done){mv35Camera(s,c,dt);return}
 s.t+=dt;s.dashCD=Math.max(0,s.dashCD-dt);s.wallLock=Math.max(0,s.wallLock-dt);s.dropLeft=Math.max(0,s.dropLeft-dt);if(!s.dropLeft)s.dropId=null;
 const hadGround=!!s.ground;mv35PlatformsStep(s,c,dt);mv35ResolveBody(s,c);
 if(s.ground){let p=mv35GroundNear(s,c,.03);if(p){s.ground=p.id;s.y=p.y;s.vy=0;s.coyote=c.coyote?c.coyoteMs/1000:0}else{s.ground=null;s.coyote=c.coyote?c.coyoteMs/1000:0;mv35Log(s,'leave-edge',{coyoteMs:c.coyote?c.coyoteMs:0})}}
 if(!s.ground&&!hadGround)s.coyote=Math.max(0,s.coyote-dt);if(!c.coyote)s.coyote=0;
 mv35Process(s,c);mv35TryJump(s,c);
 let d=Number(s.keys.right)-Number(s.keys.left),was=s.prevMove;
 if(d!==was){if(!d&&was!==0)s.stopOrigin=s.x;else if(d&&was&&d!==was){s.stats.reversals++;s.reverse={start:s.x,dir:d};mv35Log(s,'reverse',{from:was,to:d});mv35Dust(s,c,s.x,s.y,'turn',.5)}if(d)s.stopOrigin=null;s.prevMove=d}
 if(d)s.face=d;
 let oldV=s.vx,physics=mv35Physics(c);
 if(s.dash){s.vx=s.dash.dir*s.dash.speed;s.dash.remaining-=dt;if(c.dashZeroG&&!s.ground)s.vy=0}
 else if(!s.wallLock){let max=c.speed*(c.sprint&&s.keys.sprint?c.sprintMult:1),target=d*max,opposite=d&&s.vx*d<0,amount=(!d?(s.ground?(c.brakeOn?c.brake:300):c.airBrake):(s.ground?(opposite?c.turn:c.accel):(opposite?c.airTurn:c.airAccel)));
  if(d&&!c.accelOn)s.vx=target;else s.vx=mv35Toward(s.vx,target,Math.max(0,amount)*dt)}
 s.stats.maxSpeed=Math.max(s.stats.maxSpeed,Math.abs(s.vx));let beforeMoveGround=!!s.ground;
 mv35Horizontal(s,c,s.vx*dt);
 if(s.reverse&&s.vx*s.reverse.dir>=0){s.stats.lastReverseDistance=mv35Round(Math.abs(s.x-s.reverse.start),1);mv35Log(s,'reverse-result',{distance:s.stats.lastReverseDistance});s.reverse=null}
 if(s.stopOrigin!=null&&Math.abs(s.vx)<.01){s.stats.lastStopDistance=mv35Round(Math.abs(s.x-s.stopOrigin),1);mv35Log(s,'stop-result',{distance:s.stats.lastStopDistance});s.stopOrigin=null}
 let currentGround=s.ground?mv35GroundNear(s,c,c.snap?c.snapPx:.03):null;
 if(s.ground&&!currentGround){s.ground=null;s.coyote=c.coyote?c.coyoteMs/1000:0;mv35Log(s,'leave-edge',{coyoteMs:c.coyote?c.coyoteMs:0})}
 if(currentGround){s.y=currentGround.y;s.vy=0;s.ground=currentGround.id;mv35Land(s,c,currentGround,0,true)}
 if(!s.ground){let vy0=s.vy;
  if(!(s.dash&&c.dashZeroG)){let mult=s.vy>0?c.fallGravity:1;if(c.apexAssist&&s.keys.jump&&s.activeJump&&Math.abs(s.vy)<c.apexBand)mult=c.apexGravity;if(c.fastFall&&s.keys.down&&s.vy>0)mult*=c.fastMul;s.vy=Math.min(c.maxFall,s.vy+physics.gravity*mult*dt)}
  let wall=mv35WallNear(s,c);if(c.wallSlide&&wall&&d===wall&&s.vy>c.wallSlideSpeed){s.vy=c.wallSlideSpeed;if(!s.sliding){s.stats.wallSlides++;mv35Log(s,'wall-slide',{dir:wall})}s.sliding=true}else s.sliding=false;
  let res=mv35Vertical(s,c,s.vy*dt);
  if(s.activeJump){let a=s.activeJump;a.peakY=Math.min(a.peakY,s.y);if(a.apex==null&&vy0<0&&s.vy>=0){a.apex=s.t;mv35Log(s,'apex',{height:mv35Round(a.startY-a.peakY,1),timeMs:Math.round((a.apex-a.t)*1000)})}}
  if(res.land){mv35Land(s,c,res.land,res.downV,beforeMoveGround);mv35TryJump(s,c)}
 }
 s.wall=mv35WallNear(s,c);
 if(s.dash&&s.dash.remaining<=0)mv35DashEnd(s,c);
 if(s.jumpReq)mv35TryJump(s,c);
 if(s.y>mv35H+85)mv35Respawn(s,c);
 if(c.trail&&(s.dash||Math.abs(s.vx)>c.speed*.85)&&Math.round(s.t/dt)%4===0)s.ghosts.push({x:s.x,y:s.y,face:s.face,life:c.trailTime/1000,max:c.trailTime/1000});if(s.ghosts.length>80)s.ghosts.shift();
 s.trace.push({t:mv35Round(s.t,3),x:mv35Round(s.x,2),y:mv35Round(s.y,2),vx:mv35Round(s.vx,1),vy:mv35Round(s.vy,1),ground:!!s.ground});if(s.trace.length>240)s.trace.shift();
 mv35Objectives(s,c,dt);mv35Camera(s,c,dt)
}
function mv35Metrics(s){let v=s.stats;return {...v,seconds:mv35Round(s.t),position:[mv35Round(s.x,1),mv35Round(s.y,1)],velocity:[mv35Round(s.vx,1),mv35Round(s.vy,1)],map:s.map,complete:s.done,ground:!!s.ground,checkpoint:s.check.id}}
