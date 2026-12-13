/* V153 — graph-driven fictional game system laboratory */
const S153={types:{action:['玩家动作','#78c7ec'],store:['状态／资源','#78c997'],condition:['条件判断','#f2c47c'],change:['状态修改','#d6a2f3'],delay:['延时节点','#a9b6ca'],event:['事件广播','#e8a882'],feedback:['反馈提示','#edd38c'],goal:['目标结算','#ed8c79']},w:840,h:470,maxNodes:40};
const s153Copy=x=>JSON.parse(JSON.stringify(x));
function s153Node(id,type,name,x,y,props={}){return {id,type,name,x,y,...props}}
function s153Preset(which){
 const N=s153Node;let nodes=[],edges=[];const E=(a,b,when='next')=>edges.push({from:a,to:b,when});
 if(which==='quest'){
 nodes=[N('n1','action','调查线索',35,55),N('n2','store','线索',35,340,{initial:0,max:3}),N('n3','change','记录线索',220,55,{ref:'n2',delta:1}),N('n4','action','提交报告',35,200),N('n5','condition','至少2条线索？',220,200,{ref:'n2',op:'>=',value:2}),N('n6','feedback','线索不足',410,280,{message:'还需要更多线索'}),N('n7','goal','报告验收',630,150,{message:'任务完成'}),N('n8','feedback','记录完成',410,55,{message:'线索已登记'})];E('n1','n3');E('n3','n8');E('n4','n5');E('n5','n7','yes');E('n5','n6','no');
 }else if(which==='cooldown'){
 nodes=[N('n1','action','启动设备',35,75),N('n2','store','设备电量',35,350,{initial:3,max:5}),N('n3','condition','电量至少1？',210,75,{ref:'n2',op:'>=',value:1}),N('n4','change','扣除电量',385,75,{ref:'n2',delta:-1}),N('n5','delay','冷却2秒',560,75,{seconds:2}),N('n6','change','恢复电量',560,240,{ref:'n2',delta:1}),N('n7','feedback','资源不足',385,270,{message:'电量不足'}),N('n8','feedback','设备就绪',740,240,{message:'设备已恢复'})];E('n1','n3');E('n3','n4','yes');E('n3','n7','no');E('n4','n5');E('n5','n6');E('n6','n8');
 }else if(which==='feedback'){
 nodes=[N('n1','action','完成探索',25,55),N('n2','store','声望',25,350,{initial:0,max:12}),N('n3','change','获得声望',190,55,{ref:'n2',delta:2}),N('n4','condition','是否达到8？',365,55,{ref:'n2',op:'>=',value:8}),N('n5','feedback','继续探索',565,150,{message:'还未达到目标'}),N('n6','event','广播解锁',560,30,{event:'unlock'}),N('n7','feedback','界面提示解锁',35,190,{message:'新区域已解锁',listen:'unlock'}),N('n8','goal','长期目标达成',735,30,{message:'新区域开放'})];E('n1','n3');E('n3','n4');E('n4','n5','no');E('n4','n6','yes');E('n6','n8');
 }else{
 nodes=[N('n1','action','采集原料',25,40),N('n2','store','原料',25,340,{initial:0,max:12}),N('n3','change','增加原料',220,40,{ref:'n2',delta:2}),N('n4','action','制作信标',25,190),N('n5','condition','原料至少4？',220,190,{ref:'n2',op:'>=',value:4}),N('n6','change','消耗原料',420,150,{ref:'n2',delta:-4}),N('n7','delay','制作1秒',590,150,{seconds:1}),N('n8','store','信标数量',420,340,{initial:0,max:6}),N('n9','change','获得信标',590,310,{ref:'n8',delta:1}),N('n10','feedback','原料不足',420,245,{message:'材料不足，先采集'}),N('n11','goal','制作完成',740,310,{message:'信标已制作'})];E('n1','n3');E('n4','n5');E('n5','n6','yes');E('n5','n10','no');E('n6','n7');E('n7','n9');E('n9','n11');
 }
 return {nodes,edges}
}
function s153Valid(g){let ids=new Set(g.nodes.map(n=>n.id)),store=new Set(g.nodes.filter(n=>n.type==='store').map(n=>n.id)),issues=[];
 if(!g.nodes.some(n=>n.type==='action'))issues.push('缺少玩家动作入口');
 for(let n of g.nodes){let out=g.edges.filter(e=>e.from===n.id);if(['change','condition'].includes(n.type)&&!store.has(n.ref))issues.push(n.name+'：未关联资源');
 if(n.type==='condition'&&(!out.some(e=>e.when==='yes')||!out.some(e=>e.when==='no')))issues.push(n.name+'：需要是／否两条分支');
 if(['action','change','delay','event'].includes(n.type)&&!out.length)issues.push(n.name+'：未连接下游（允许终止，但需确认）');
 if(n.type==='store'&&n.initial>n.max)issues.push(n.name+'：初值大于上限')}
 for(let e of g.edges)if(!ids.has(e.from)||!ids.has(e.to))issues.push('连接端点不存在');
 return issues
}
function s153Init(g){return {time:0,values:Object.fromEntries(g.nodes.filter(n=>n.type==='store').map(n=>[n.id,Math.max(0,Math.min(n.max??99,n.initial??0))])),queue:[],logs:[],active:[],actions:0,processed:0,blocked:0,denied:0,goals:0,last:'就绪',errors:0,serial:0,halted:false}}
function s153Log(s,n,text){s.last=text;s.logs.push({t:+s.time.toFixed(2),node:n?.name||'运行时',text});if(s.logs.length>150)s.logs.shift()}
function s153Enqueue(s,id,at,depth=0){if(s.queue.length>=400||depth>100){s.errors++;s.halted=true;s.queue=[];s153Log(s,null,'执行链过长或队列过大，已暂停。检查循环中的条件或延时。');return}s.queue.push({id,at,depth,order:s.serial++})}
function s153Trigger(g,s,id){if(s.halted)return false;let n=g.nodes.find(n=>n.id===id&&n.type==='action');if(!n)return false;s.actions++;s153Enqueue(s,id,s.time);s153Tick(g,s,0);return true}
function s153Tick(g,s,dt){if(s.halted)return;s.time+=dt;if(s.time-(s.activeAt??-1)>.35)s.active=[];let count=0;
 const next=(n,when='next',delay=0,depth=0)=>g.edges.filter(e=>e.from===n.id&&e.when===when).forEach(e=>s153Enqueue(s,e.to,s.time+delay,depth+1));
 while(!s.halted&&s.queue.some(q=>q.at<=s.time+1e-7)){
  if(++count>180){s.halted=true;s.errors++;s.queue=[];s153Log(s,null,'同一时刻事件过多，已暂停。请检查无延时循环。');break}
  s.queue.sort((a,b)=>a.at-b.at||a.order-b.order);let q=s.queue.shift(),n=g.nodes.find(x=>x.id===q.id);if(!n)continue;
  s.processed++;if(!s.active.includes(n.id))s.active.push(n.id);s.activeAt=s.time;let v=s.values[n.ref],ref=g.nodes.find(x=>x.id===n.ref);
  if(n.type==='action'){s153Log(s,n,'玩家动作');next(n,'next',0,q.depth)}
  else if(n.type==='condition'){if(v===undefined){s.errors++;s153Log(s,n,'缺少状态引用');continue}let pass=n.op==='<'?v<n.value:n.op==='=='?v===n.value:v>=n.value;if(!pass)s.denied++;s153Log(s,n,v+' '+n.op+' '+n.value+' → '+(pass?'是':'否'));next(n,pass?'yes':'no',0,q.depth)}
  else if(n.type==='change'){if(v===undefined){s.errors++;s153Log(s,n,'缺少状态引用');continue}let nv=v+n.delta;if(nv<0){s.blocked++;s153Log(s,n,'资源不足，操作拒绝');continue}s.values[n.ref]=Math.max(0,Math.min(ref.max??99,nv));s153Log(s,n,ref.name+' '+v+' → '+s.values[n.ref]);next(n,'next',0,q.depth)}
  else if(n.type==='delay'){s153Log(s,n,'等待 '+n.seconds+' 秒');next(n,'next',Math.max(.1,n.seconds||.1),0)}
  else if(n.type==='event'){s153Log(s,n,'广播 '+n.event);for(let t of g.nodes)if(t.listen&&t.listen===n.event&&t.id!==n.id)s153Enqueue(s,t.id,s.time,q.depth+1);next(n,'next',0,q.depth)}
  else if(n.type==='feedback'){s153Log(s,n,n.message||n.name);next(n,'next',0,q.depth)}
  else if(n.type==='goal'){s.goals++;s153Log(s,n,n.message||'目标完成');next(n,'next',0,q.depth)}
  else if(n.type==='store'){s153Log(s,n,'状态节点：'+s.values[n.id]);next(n,'next',0,q.depth)}
 }
}
function s153Validate(raw){
 if(!raw||!Array.isArray(raw.nodes)||!Array.isArray(raw.edges)||raw.nodes.length>S153.maxNodes||raw.edges.length>100)return null;
 const ids=new Set(),nodes=[];function num(v,d,min,max){return Number.isFinite(+v)?Math.min(max,Math.max(min,+v)):d}
 for(let n of raw.nodes){if(!n||!Object.hasOwn(S153.types,n.type)||!/^n\d+$/.test(n.id)||ids.has(n.id))return null;ids.add(n.id);nodes.push({id:n.id,type:n.type,name:String(n.name||S153.types[n.type][0]).slice(0,36),x:num(n.x,20,0,740),y:num(n.y,20,0,420),initial:num(n.initial,0,0,999),max:num(n.max,99,1,999),ref:String(n.ref||''),delta:num(n.delta,1,-999,999),op:['>=','<','=='].includes(n.op)?n.op:'>=',value:num(n.value,1,0,999),seconds:num(n.seconds,1,.1,30),event:String(n.event||'event').slice(0,24),listen:String(n.listen||'').slice(0,24),message:String(n.message||n.name||'反馈').slice(0,80)})}
 return {nodes,edges:raw.edges.filter(e=>e&&ids.has(e.from)&&ids.has(e.to)&&['next','yes','no'].includes(e.when)).map(e=>({from:e.from,to:e.to,when:e.when}))}
}
