/* V153 — fictional turn-based numerical design, deterministic random seeds. */
const N153={roles:['先锋','术式','守护'],actions:['normal','skill','guard','recover'],names:{normal:'基础行动',skill:'技能行动',guard:'防御',recover:'恢复'},colors:['#d8985a','#9caeed','#78b499']};
function n153Preset(kind='balanced'){
 const roles=[{name:'先锋',hp:95,atk:18,def:8,speed:12,hit:90,crit:15,skill:1.7,cooldown:2,cost:3,growth:8,gear:0},{name:'术式',hp:78,atk:22,def:5,speed:10,hit:85,crit:25,skill:2,cooldown:3,cost:4,growth:7,gear:0},{name:'守护',hp:130,atk:13,def:16,speed:7,hit:95,crit:8,skill:1.5,cooldown:2,cost:2,growth:10,gear:0}];
 if(kind==='burst')Object.assign(roles[1],{atk:28,crit:35,skill:2.5,def:3});if(kind==='tank')Object.assign(roles[2],{hp:170,def:24,atk:10});if(kind==='flat')roles.forEach(r=>Object.assign(r,{hp:100,atk:17,def:10,speed:10,hit:90,crit:10,skill:1.6,cooldown:2,cost:3,growth:8,gear:0}));
 return {roles,level:5,growth:'linear',formula:'ratio',k:40,critMult:1.7,regen:1,maxEnergy:6,guardFactor:.6,maxRounds:30,seed:12345,policy:'balanced'}
}
function n153Random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function n153Stats(r,c){let l=c.level-1,n=c.growth==='power'?l**1.35:l;return {...r,hp:Math.round(r.hp+r.growth*n),atk:Math.round(r.atk+r.growth*.35*n+r.gear),def:Math.round(r.def+r.growth*.18*n+r.gear*.4)}}
function n153Init(cfg,a=0,b=1,seed=cfg.seed){let mk=i=>{let st=n153Stats(cfg.roles[i],cfg);return {role:i,...st,health:st.hp,energy:cfg.maxEnergy,cool:0,guard:false,actions:0,damage:0,miss:0,crits:0}};return {a:mk(a),b:mk(b),aId:a,bId:b,round:0,over:false,winner:'',log:[],hpSeries:[],rng:n153Random(seed>>>0),rngCalls:0,seed}}
function n153Act(c,s,who,doer,other,choice){
 if(doer.health<=0)return;
 if(choice==='skill'&&(doer.cool>0||doer.energy<doer.cost))choice='normal';
 doer.actions++;if(choice==='guard'){doer.guard=true;s.log.push([s.round,who,N153.names.guard,'守住本轮',doer.health,other.health]);return}
 if(choice==='recover'){let h=Math.min(doer.hp-doer.health,Math.round(doer.hp*.12));doer.health+=h;doer.energy=Math.min(c.maxEnergy,doer.energy+2);s.log.push([s.round,who,N153.names.recover,'恢复 '+h,doer.health,other.health]);return}
 const skill=choice==='skill';if(skill){doer.energy-=doer.cost;doer.cool=doer.cooldown+1}
 s.rngCalls++;let hit=s.rng()<doer.hit/100;if(!hit){doer.miss++;s.log.push([s.round,who,N153.names[choice],'未命中',doer.health,other.health]);return}
 s.rngCalls++;const crit=s.rng()<doer.crit/100;if(crit)doer.crits++;let raw=doer.atk*(skill?doer.skill:1)*(crit?c.critMult:1),v=c.formula==='flat'?Math.max(1,raw-other.def):raw*c.k/(c.k+other.def),d=Math.max(1,Math.round(v*(other.guard?c.guardFactor:1)));d=Math.min(d,other.health);other.health-=d;doer.damage+=d;s.log.push([s.round,who,N153.names[choice],(crit?'暴击 ':'')+'结算 '+d,doer.health,other.health]);
}
function n153Policy(actor,policy){
 if(policy==='guard'&&actor.health/actor.hp<.45)return actor.energy<3?'recover':'guard';
 if(policy==='normal')return 'normal';
 if(policy==='balanced'&&actor.health/actor.hp<.28&&actor.energy<3)return 'recover';
 return actor.cool<=0&&actor.energy>=actor.cost?'skill':'normal'
}
function n153Round(c,s,actionA='auto',actionB='auto'){
 if(s.over)return; s.round++;
 let a=s.a,b=s.b;for(let p of [a,b]){p.guard=false;p.cool=Math.max(0,p.cool-1);p.energy=Math.min(c.maxEnergy,p.energy+c.regen)}
 let ca=actionA==='auto'?n153Policy(a,c.policy):actionA,cb=actionB==='auto'?n153Policy(b,c.policy):actionB;
 // Defensive actions act at start of the round; other actions use speed with deterministic tie order.
 const order=[{who:'A',p:a,q:b,choice:ca},{who:'B',p:b,q:a,choice:cb}].sort((x,y)=>Number(y.choice==='guard')-Number(x.choice==='guard')||y.p.speed-x.p.speed||x.who.localeCompare(y.who));
 for(let x of order){if(a.health<=0||b.health<=0)break;n153Act(c,s,x.who,x.p,x.q,x.choice)}
 s.hpSeries.push([s.round,a.health,b.health]);if(a.health<=0||b.health<=0||s.round>=c.maxRounds){s.over=true;s.winner=a.health<=0?'B':b.health<=0?'A':'平局'}
}
function n153Sim(c,a,b,seed){let s=n153Init(c,a,b,seed);while(!s.over)n153Round(c,s);return s}
function n153Batch(c,a,b,count=100){let win=0,loss=0,draw=0,total=0,rounds={},dmg=[0,0],hits=[0,0],crits=[0,0];
 for(let i=0;i<count;i++){let s=n153Sim(c,a,b,(c.seed+i*9973)>>>0);if(s.winner==='A')win++;else if(s.winner==='B')loss++;else draw++;total+=s.round;rounds[s.round]=(rounds[s.round]||0)+1;dmg[0]+=s.a.damage;dmg[1]+=s.b.damage;hits[0]+=s.a.actions-s.a.miss;hits[1]+=s.b.actions-s.b.miss;crits[0]+=s.a.crits;crits[1]+=s.b.crits}
 return {a,b,count,win,loss,draw,winRate:win/count*100,avgRounds:total/count,rounds,avgDamage:dmg.map(x=>x/count),avgCrit:crits.map(x=>x/count)}
}
function n153Serializable(s){let {rng,...copy}=s;return JSON.parse(JSON.stringify(copy))}
