/* V155 — tiny local game scripting interpreter. No dynamic JavaScript execution. */
const T155={events:['interact','enter','tick','reset','signal','custom'],ops:['set','add','state','emit','feedback'],states:['idle','active','open','closed','cooldown','done','error']};
function t155Rule(id,actor,event,from='*',cond='',op='>=',value=0,action='state',target='active',amount=0,next=''){return {id,actor,event,from,cond,op,value,action,target,amount,next,enabled:true}}
function t155Preset(k='door'){
 let actors=[{id:'a1',name:'交互门',type:'door',x:7,y:3,state:'closed'},{id:'a2',name:'能量板',type:'sensor',x:4,y:3,state:'idle'},{id:'a3',name:'信标灯',type:'light',x:11,y:3,state:'idle'}],vars=[{name:'energy',value:0},{name:'progress',value:0}],rules=[];
 if(k==='door')rules=[t155Rule('r1','a2','interact','*','','>=',0,'add','energy',1,'signal'),t155Rule('r2','a1','interact','closed','energy','>=',1,'state','open',0,'signal'),t155Rule('r3','a1','interact','open','','>=',0,'state','closed'),t155Rule('r4','a3','signal','*','energy','>=',1,'state','active'),t155Rule('r5','a3','interact','active','','>=',0,'add','progress',1)];
 if(k==='timer'){actors[0].name='计时门';actors[1].name='触发板';rules=[t155Rule('r1','a2','enter','idle','','>=',0,'state','active',0,'signal'),t155Rule('r2','a1','signal','closed','','>=',0,'set','progress',0),t155Rule('r3','a1','signal','closed','','>=',0,'state','open'),t155Rule('r4','a1','tick','open','','>=',0,'add','progress',1),t155Rule('r5','a1','tick','open','progress','>=',3,'state','closed')]}
 if(k==='quest'){actors[0].name='任务设备';actors[1].name='资源箱';actors[2].name='任务标记';rules=[t155Rule('r1','a2','interact','idle','','>=',0,'add','energy',1),t155Rule('r2','a2','interact','idle','energy','>=',1,'state','done'),t155Rule('r3','a1','interact','closed','energy','>=',1,'state','open',0,'signal'),t155Rule('r4','a3','signal','idle','','>=',0,'state','done')]}
 if(k==='blank'){actors=[];vars=[];rules=[]}
 return {actors,vars,rules}
}
function t155Init(g){return {time:0,actors:Object.fromEntries(g.actors.map(a=>[a.id,{state:a.state}])),vars:Object.fromEntries(g.vars.map(v=>[v.name,v.value])),player:{x:1,y:3},queue:[],logs:[],lastRule:'',events:0,steps:0,errors:0,halted:false,seq:0,entered:''}}
function t155Log(s,text){s.logs.push({time:+s.time.toFixed(2),text});if(s.logs.length>120)s.logs.shift()}
function t155Enqueue(s,actor,event,depth=0){if(s.queue.length>400||depth>40){s.halted=true;s.queue=[];s.errors++;t155Log(s,'事件链深度或队列上限已达到，执行暂停。');return}s.queue.push({actor,event,depth,id:++s.seq})}
function t155Broadcast(g,s,event,depth=0){for(let a of g.actors)t155Enqueue(s,a.id,event,depth)}
function t155Process(g,s,max=1){
 s.executedRules=[];let n=0;while(!s.halted&&s.queue.length&&n<max){let e=s.queue.shift(),a=s.actors[e.actor],def=g.actors.find(x=>x.id===e.actor);if(!a||!def)continue;n++;s.events++;const entryState=a.state;t155Log(s,'#'+e.id+' '+def.name+' 收到 '+e.event+' · 进入时 '+entryState);
 // Evaluate source state at entry, then use the latest variables for each matching rule.
 for(let r of g.rules){if(!r.enabled||r.actor!==e.actor||r.event!==e.event||r.from!=='*'&&r.from!==entryState)continue;
 if(r.cond){let v=s.vars[r.cond];if(v===undefined){s.errors++;t155Log(s,r.id+' 无效变量 '+r.cond);continue}let pass=r.op==='=='?v===r.value:r.op==='<'?v<r.value:v>=r.value;if(!pass){t155Log(s,r.id+' 条件未满足　'+r.cond+' 实际 '+v+'，要求 '+r.op+' '+r.value);continue}}
 s.lastRule=r.id;s.executedRules.push(r.id);s.steps++;
 if(r.action==='state'){a.state=r.target;t155Log(s,r.id+' 状态 → '+a.state)}
 else if(r.action==='set'||r.action==='add'){if(!Object.hasOwn(s.vars,r.target)){s.errors++;t155Log(s,r.id+' 未知变量 '+r.target);continue}let old=s.vars[r.target];s.vars[r.target]=Math.max(-999,Math.min(999,r.action==='set'?r.amount:old+r.amount));t155Log(s,r.id+' '+r.target+' '+old+' → '+s.vars[r.target])}
 else if(r.action==='emit'){t155Broadcast(g,s,r.target,e.depth+1);t155Log(s,r.id+' 广播 '+r.target)}
 else if(r.action==='feedback')t155Log(s,r.target);
 if(r.next)t155Broadcast(g,s,r.next,e.depth+1);if(s.halted)break
 }
 if(e.event==='interact'&&!g.rules.some(r=>r.enabled&&r.actor===e.actor&&r.event===e.event&&(r.from==='*'||r.from===entryState)))t155Log(s,'没有适用于 '+entryState+' 的交互规则');
 }return n
}
function t155Audit(g){let errs=[],vars=new Set(g.vars.map(v=>v.name)),a=new Set(g.actors.map(x=>x.id));if(vars.size!==g.vars.length)errs.push('变量重名，运行时会共用同一份值');if(g.vars.some(x=>!x.name.trim()))errs.push('变量名称不可为空');if(!g.actors.length)errs.push('先添加对象，再连接规则');for(let r of g.rules){if(!a.has(r.actor))errs.push(r.id+'：未知Actor');if(r.cond&&!vars.has(r.cond))errs.push(r.id+'：未知条件变量');if(['set','add'].includes(r.action)&&!vars.has(r.target))errs.push(r.id+'：未知写入变量');if(r.action==='state'&&!T155.states.includes(r.target))errs.push(r.id+'：无效状态');if(r.action==='emit'&&!T155.events.includes(r.target))errs.push(r.id+'：无效事件')}return errs}
