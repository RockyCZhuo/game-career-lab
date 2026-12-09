/* V156: procedural animation state machine for an original articulated character */
const A156={states:['Idle','Walk','Run','Jump','Fall','Land','Gesture'],labels:{Idle:'待机',Walk:'行走',Run:'奔跑',Jump:'起跳',Fall:'下落',Land:'落地',Gesture:'招手'},fields:[['walk','行走速度',60,180,5],['run','奔跑速度',140,360,10],['accel','加速度',100,1600,50],['jump','起跳速度',120,480,10],['gravity','重力',300,1600,50],['rate','动画播放倍率',.25,2.5,.05],['stride','步幅表现',10,75,1],['arm','摆臂幅度',0,65,1],['bob','身体起伏',0,20,1],['landTime','落地状态时长',.1,.8,.05],['gestureTime','招手状态时长',.5,3,.1]]};
function a156Preset(name='balanced'){let cfg={walk:110,run:240,accel:850,jump:330,gravity:850,rate:1,stride:36,arm:28,bob:6,landTime:.25,gestureTime:1.5,blend:true,rootMotion:false,autoLand:true,transition:{Idle:.18,Walk:.18,Run:.15,Jump:.08,Fall:.12,Land:.12,Gesture:.2},enabled:Object.fromEntries(A156.states.map(x=>[x,true]))};if(name==='snappy'){cfg.blend=false;cfg.accel=1500;cfg.transition=Object.fromEntries(A156.states.map(x=>[x,.03]))}if(name==='smooth'){cfg.accel=360;cfg.transition=Object.fromEntries(A156.states.map(x=>[x,.45]));cfg.bob=3}if(name==='stylized'){cfg.stride=65;cfg.arm=55;cfg.bob=14;cfg.rate=1.25}return cfg}
const a156Lerp=(a,b,t)=>a+(b-a)*t;
function a156Pose(st,t,c){let f=c.rate,phase=t*f*Math.PI*2,wa=Math.sin(phase*(st==='Run'?1.8:1.2)),wb=Math.sin(phase*(st==='Run'?1.8:1.2)+Math.PI),base={hips:0,torso:0,head:0,armL:9,armR:-9,elbowL:15,elbowR:15,legL:0,legR:0,kneeL:5,kneeR:5,bob:0};
 if(st==='Idle')return {...base,head:Math.sin(phase*.45)*2,bob:Math.sin(phase*.6)*c.bob*.35,armL:10+Math.sin(phase*.5)*3,armR:-10-Math.sin(phase*.5)*3};
 if(st==='Walk'||st==='Run'){let amp=c.stride*(st==='Run'?1.22:.68),arms=c.arm*(st==='Run'?1.2:.66);return {...base,torso:st==='Run'?13:5,head:st==='Run'?-5:-2,armL:wa*arms,armR:wb*arms,elbowL:st==='Run'?48:19,elbowR:st==='Run'?48:19,legL:wb*amp,legR:wa*amp,kneeL:Math.max(0,wa)*amp*.8+8,kneeR:Math.max(0,wb)*amp*.8+8,bob:Math.abs(wa)*c.bob}}
 if(st==='Jump')return {...base,torso:9,armL:-55,armR:-42,elbowL:24,elbowR:25,legL:-25,legR:30,kneeL:45,kneeR:32,bob:4};
 if(st==='Fall')return {...base,torso:4,armL:-30,armR:-45,legs:0,legL:16,legR:-16,kneeL:22,kneeR:20,bob:0};
 if(st==='Land'){let v=Math.max(0,1-t/c.landTime);return {...base,torso:22*v,armL:-20*v,armR:-20*v,legL:-28*v,legR:28*v,kneeL:70*v,kneeR:52*v,bob:-22*v}}
 if(st==='Gesture')return {...base,torso:-4,head:3,armL:13,armR:-145,elbowR:50+Math.sin(phase*2)*30,bob:2};
 return base
}
function a156Init(c){return {x:200,y:0,vx:0,vy:0,facing:1,ground:true,state:'Idle',age:0,time:0,blendAge:0,blendDur:0,fromPose:null,pose:a156Pose('Idle',0,c),logs:[],transitions:0,steps:0,jumps:0,landings:0,distance:0,weights:{Idle:1},preview:'',lastTo:'Idle'}}
function a156Mix(a,b,k){return Object.fromEntries(Object.keys(b).map(q=>[q,a156Lerp(a[q]??b[q],b[q],k)]))}
function a156Change(s,c,to){if(!c.enabled[to])to='Idle';if(s.state===to)return;s.fromPose={...s.pose};s.blendAge=0;s.blendDur=c.blend?c.transition[to]||0:0;s.prevState=s.state;s.logs.push({time:+s.time.toFixed(2),from:s.state,to});if(s.logs.length>80)s.logs.shift();s.state=to;s.lastTo=to;s.age=0;s.transitions++}
function a156Step(s,c,keys,dt){
 s.time+=dt;s.age+=dt;s.steps++;let dir=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),run=!!keys.shift;
 if(dir)s.facing=dir;let desired=dir*(run?c.run:c.walk)*(c.rootMotion?c.rate:1),delta=desired-s.vx;s.vx+=Math.sign(delta)*Math.min(Math.abs(delta),c.accel*dt);
 if(keys.jump&&s.ground){keys.jump=false;s.vy=c.jump;s.ground=false;s.jumps++;a156Change(s,c,'Jump')}
 let old=s.x;s.x=Math.max(32,Math.min(728,s.x+s.vx*dt));s.distance+=Math.abs(s.x-old);
 if(!s.ground){s.vy-=c.gravity*dt;s.y+=s.vy*dt;if(s.y<=0){s.y=0;s.vy=0;s.ground=true;s.landings++;if(c.autoLand)a156Change(s,c,'Land')}}
 if(s.preview){a156Change(s,c,s.preview)}else if(!s.ground)a156Change(s,c,s.vy>0?'Jump':'Fall');
 else if(s.state==='Land'&&s.age<c.landTime){}else if(keys.gesture){keys.gesture=false;a156Change(s,c,'Gesture')}else if(s.state==='Gesture'&&s.age<c.gestureTime&&!dir){}else a156Change(s,c,Math.abs(s.vx)<4?'Idle':Math.abs(s.vx)>c.walk*1.25?'Run':'Walk');
 let target=a156Pose(s.state,s.age,c);s.blendAge+=dt;let k=s.blendDur?Math.min(1,s.blendAge/s.blendDur):1;let eased=k*k*(3-2*k);s.pose=s.fromPose&&k<1?a156Mix(s.fromPose,target,eased):target;s.weights=k<1?{[s.prevState||'Idle']:1-eased,[s.state]:eased}:{[s.state]:1};
}
