/* V155 — task network and conditions laboratory */
const Q155={w:16,h:9,events:['talk','collect','visit','switch','submit'],names:{talk:'对话',collect:'收集',visit:'到达',switch:'触发',submit:'提交'},states:['锁定','可接取','进行中','可交付','已完成','失败','互斥关闭']};
function q155Quest(id,name,prereq,kind,key,count,reward,extra={}){return {id,name,prereq,join:'all',kind,key,count,reward,group:'',timeout:0,failKey:'',retry:true,retro:kind==='collect',...extra}}
function q155Preset(n='branch'){
 let quests=[q155Quest('q1','与管理员交谈',[],'talk','guide',1,5),q155Quest('q2','寻找信标材料',['q1'],'collect','ore',2,8),q155Quest('q3','探索观测区',['q1'],'visit','tower',1,6),q155Quest('q4','开启设备',['q2','q3'],'switch','panel',1,12),q155Quest('q5','回到管理员处提交',['q4'],'submit','guide',1,20)];
 if(n==='branch')quests=[q155Quest('q1','接收探索说明',[],'talk','guide',1,5),q155Quest('q2','选择材料路线',['q1'],'collect','ore',2,8,{group:'route'}),q155Quest('q3','选择观测路线',['q1'],'visit','tower',1,7,{group:'route'}),q155Quest('q4','启动信标',['q2','q3'],'switch','panel',1,12,{join:'any'}),q155Quest('q5','完成汇报',['q4'],'submit','guide',1,15)];
 if(n==='timed')quests=[q155Quest('q1','接收限时委托',[],'talk','guide',1,4),q155Quest('q2','限时完成检查',['q1'],'visit','tower',1,10,{timeout:10,failKey:'abort',retry:true}),q155Quest('q3','提交结果',['q2'],'submit','guide',1,10)];
 if(n==='blank')quests=[];
 if(n==='tide')quests=[q155Quest('q1','听维修员说明',[],'talk','guide',1,0),q155Quest('q2','找回两件零件',['q1'],'collect','ore',2,0),q155Quest('q3','交还维修员',['q2'],'submit','guide',1,10)];
 const world=[{id:'o1',x:2,y:2,kind:'talk',key:'guide',label:'管理员'},{id:'o2',x:5,y:2,kind:'collect',key:'ore',label:'原料 A'},{id:'o3',x:7,y:6,kind:'collect',key:'ore',label:'原料 B'},{id:'o4',x:12,y:3,kind:'visit',key:'tower',label:'观测区'},{id:'o5',x:11,y:7,kind:'switch',key:'panel',label:'设备'},{id:'o6',x:2,y:3,kind:'submit',key:'guide',label:'提交处'},{id:'o7',x:13,y:7,kind:'switch',key:'abort',label:'撤销测试'}];
 if(n==='tide')return {quests,world:[{...world[0],label:'维修员'},{...world[1],label:'仓库 A'},{...world[2],label:'工坊 B'},{...world[5],x:3,y:4,label:'交还处'}]};
 return {quests,world}
}
function q155Init(g){let s={time:0,quest:Object.fromEntries(g.quests.map(q=>[q.id,{state:'锁定',progress:0,acceptedAt:null,claimed:false}])),reward:0,logs:[],seen:[],player:{x:1,y:1},used:[],seq:0,lastEvent:null,eventHistory:[]};q155Refresh(g,s);return s}
function q155Log(s,txt){s.logs.push({t:+s.time.toFixed(1),text:txt});if(s.logs.length>120)s.logs.shift()}
function q155Prereq(g,s,q){if(!q.prereq.length)return true;let v=q.prereq.map(id=>s.quest[id]?.state==='已完成');return q.join==='any'?v.some(Boolean):v.every(Boolean)}
function q155Blocked(g,s,q){return !!q.group&&g.quests.some(t=>t.id!==q.id&&t.group===q.group&&['进行中','可交付','已完成'].includes(s.quest[t.id]?.state))}
function q155Refresh(g,s){for(const q of g.quests){let x=s.quest[q.id];if(!x)continue;if(['锁定','可接取','互斥关闭'].includes(x.state)){x.state=q155Blocked(g,s,q)?'互斥关闭':q155Prereq(g,s,q)?'可接取':'锁定'}}}
function q155Accept(g,s,id){let q=g.quests.find(q=>q.id===id),x=s.quest[id];if(!q||!x||x.state!=='可接取')return false;x.state='进行中';x.progress=0;x.acceptedAt=s.time;if(q.retro){x.progress=Math.min(q.count,s.eventHistory.filter(e=>e.kind===q.kind&&e.key===q.key).length);if(x.progress>=q.count)x.state='可交付'}q155Log(s,'接取：'+q.name);q155Refresh(g,s);return true}
function q155Retry(g,s,id){let q=g.quests.find(q=>q.id===id),x=s.quest[id];if(!q||!x||x.state!=='失败'||!q.retry)return false;x.state='锁定';x.progress=0;x.acceptedAt=null;q155Refresh(g,s);q155Log(s,'可重新接取：'+q.name);return true}
function q155Claim(g,s,id){let q=g.quests.find(q=>q.id===id),x=s.quest[id];if(!q||!x||x.state!=='可交付'||x.claimed)return false;x.state='已完成';x.claimed=true;s.reward+=q.reward;q155Log(s,'交付完成：'+q.name+' · 奖励 '+q.reward);q155Refresh(g,s);return true}
function q155Event(g,s,kind,key,eventId){let id=eventId||'event-'+(++s.seq);if(s.seen.includes(id)){q155Log(s,'重复事件被拒绝：'+id);return false}s.seen.push(id);s.lastEvent={kind,key,id};s.eventHistory.push({kind,key,id});q155Log(s,Q155.names[kind]+' '+key);
 for(let q of g.quests){let x=s.quest[q.id];if(x.state!=='进行中')continue;if(q.failKey&&q.failKey===key){x.state='失败';q155Log(s,'失败：'+q.name);continue}if(q.kind===kind&&q.key===key){x.progress=Math.min(q.count,x.progress+1);if(x.progress>=q.count){x.state='可交付';q155Log(s,'达成：'+q.name)}}}q155Refresh(g,s);return true}
function q155Tick(g,s,dt){s.time+=dt;for(let q of g.quests){let x=s.quest[q.id];if(x.state==='进行中'&&q.timeout>0&&s.time-x.acceptedAt>=q.timeout){x.state='失败';q155Log(s,'超时：'+q.name)}}q155Refresh(g,s)}
function q155Interact(g,s){let o=g.world.find(o=>o.x===s.player.x&&o.y===s.player.y)||g.world.find(o=>Math.abs(o.x-s.player.x)+Math.abs(o.y-s.player.y)<=1);if(!o){q155Log(s,'请走到物件所在格或相邻一格');return false}if(o.kind==='collect'&&s.used.includes(o.id)){q155Log(s,'该资源已收集');return false}if(o.kind==='collect')s.used.push(o.id);return q155Event(g,s,o.kind,o.key,o.kind==='collect'?'pickup-'+o.id:undefined)}
function q155Audit(g){let ids=new Set(g.quests.map(q=>q.id)),errors=[],visiting=new Set(),done=new Set();function walk(id){if(visiting.has(id)){errors.push('循环依赖：'+id);return}if(done.has(id))return;visiting.add(id);let q=g.quests.find(q=>q.id===id);for(let p of q?.prereq||[]){if(!ids.has(p))errors.push('未知前置：'+p);else walk(p)}visiting.delete(id);done.add(id)}for(let q of g.quests){walk(q.id);if(!g.world.some(o=>o.kind===q.kind&&o.key===q.key))errors.push(q.name+'：地图缺少匹配的交互对象（仍可用事件测试台）');if(q.join==='all'&&q.prereq.some((p,i)=>{let a=g.quests.find(x=>x.id===p);return a?.group&&q.prereq.slice(i+1).some(b=>g.quests.find(x=>x.id===b)?.group===a.group)}))errors.push(q.name+'：全部前置含互斥分支')}if(!g.quests.length)errors.push('图中没有任务。请先新增一个起点。');
 for(let q of g.quests){
 let items=g.world.filter(o=>o.kind===q.kind&&o.key===q.key);
 if(q.kind==='collect'&&items.length&&items.length<q.count)errors.push(q.name+'：地图只有 '+items.length+' 个一次性物件，需要 '+q.count+' 个。增加物件或降低次数。调试事件不能证明地图可通。');
 if(q.failKey&&q.key===q.failKey)errors.push(q.name+'：目标和失败使用相同的键，触发时会先失败。');
 if(q.kind==='collect'&&!q.retro&&items.length)errors.push(q.name+'：先捡不会补记。测试接单前取走物件后能否补足。')
 }
 for(let o of g.world)if(g.world.some(t=>t.id!==o.id&&o.x===t.x&&o.y===t.y))errors.push('格子 '+o.x+','+o.y+' 叠放了多个对象。分开放置再验证交互。');
 return [...new Set(errors)]}
