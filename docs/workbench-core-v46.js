/* V46: three connected teaching workbenches. Each lesson has its own operation and criteria. */
const gcl46Catalog={
 'lab-018':{name:'系统循环设计台',role:'系统策划',index:1,kind:'system',tasks:[
  ['构建玩家—系统循环','把行动、资源、反馈与下一次选择接成有效闭环。','先点选节点类型与添加节点，再选择起点、终点和连接条件；执行闭环走查。','有效循环包含四种节点、每个节点可达且资源有合法流向。','玩家-系统循环图'],
  ['分层时间尺度','在上节闭环上添加短时、任务、日常及长期循环。','填写每层名称、触发间隔（秒）和依赖层；点击生成事件表。','四层触发明确、尺度递增、依赖只指向先行层；可解释不同节奏。','多层循环和系统依赖图'],
  ['三类资源循环','比较引擎型、经济型、生态型循环的数量变化。','选择类型，调整初值、产出、消耗与容量；按相同轮数运行3类模型。','每种模型均有实际12轮结果，库存、消耗、增长可复查。','三类资源循环比较图'],
  ['反馈、延迟与涌现','用简化因果反馈模型观察调节效果。','调整强化、平衡和延迟，分别保存A、B的16步运行记录。','对照使用相同初值且至少一个反馈参数不同；解释曲线变化。','因果回路与风险假设图']]},
 'lab-027':{name:'战斗数值结算台',role:'数值策划',index:2,kind:'numeric',tasks:[
  ['战斗判定与结算顺序','明确教学小样的攻击处理顺序和字段。','用上下移动按钮排列事件；分别运行普通、未命中和免疫用例。','本示例的规定顺序一致，三个用例均实际运行且边界正确。','战斗结算流程图与字段规格'],
  ['两种减伤规则','使用同一输入比较减法和比例减伤，并考虑极端值。','填写攻击、系数、减法护甲和比例，生成0值／当前／双倍攻击对照。','两种公式均可复算，最终结果非负；记录边际和选择原因。','伤害公式对比表与边际曲线'],
  ['命中与条件暴击','建立独立判定与单次圆桌的三种互斥结果。','填写命中率、命中后暴击率、种子和样本；分别运行两个方法。','两个方法使用同一参数，理论概率总和100%，解释样本波动。','概率结算表及手算测试'],
  ['攻击时间与TTK','继承伤害与概率参数，将战斗数值转成时间。','输入攻击间隔、每几次攻击触发技能、技能倍率和生命值；运行时间线。','显示实际命中、伤害与时间；有击杀或未击杀记录，并解释近似期望。','战斗时序与TTK计算表']]},
 'lab-044':{name:'关卡拓扑与走图工作台',role:'关卡策划',index:1,kind:'level',tasks:[
  ['绘制节点与连接','在纸面布局中连接玩家入口、目标和中间节点。','选择画笔类型并点击方格新增节点；在连接模式先点起点再点终点。','入口至目标存在连通路径，所有创建的路径节点可到达，无重复连接。','拓扑图'],
  ['主路、支路与回环','主路是从入口到目标的连续路线；支路提供额外探索；回环把已经连通的两个位置再连接，使玩家可以绕行并重新接回原路线。','先连通主路，再添加一个支路节点。选择「连接」，把连线类型切换为支路，从主路连接到新节点；再切换为回环，连接新节点与主路另一处。','主路连通、至少一条支路、至少一条标记为回环且确实形成闭合路径的连接。只画一条回环线而没有另一条路径，不算回环。','布局草图'],
  ['地标与视线','使用同一布局测试玩家在不同位置能否看见地标。','选择“地标”“观察点”“遮挡”工具，点击网格；运行视线检查。','至少2个观察点，1个地标，包含有遮挡及可见的对照。','视线分析图'],
  ['迷路及阻塞检查','使用两版布局进行真实走图并比较。','点击开始走图，点击相邻节点移动；结束/保留A，编辑布局，重走并保留B。','两轮均到达目标，布局确有修改且保留步数、回退、阻塞和解释。','备选布局']]
 }
};
const gcl46Seq=['输入与属性','命中判定','基础系数','减伤规则','暴击倍率','扣减生命'];
const gcl46Key=id=>'gcl-workbench-v46:'+id;
const gcl46Copy=x=>JSON.parse(JSON.stringify(x));
const gcl46N=(x,lo,hi,def=lo)=>Number.isFinite(+x)?Math.max(lo,Math.min(hi,+x)):def;
const gcl46Fmt=(x,n=2)=>Number.isFinite(x)?Number(x.toFixed(n)):'—';
function gcl46Seed(id){
 const k=gcl46Catalog[id].kind,base={schema:'gcl-workbench-v46',id,kind:k,saves:{},notes:{},logs:[],version:1};
 if(k==='system')return {...base,nodes:[{id:1,name:'探索',type:'action'},{id:2,name:'矿石',type:'resource'},{id:3,name:'修复反馈',type:'feedback'},{id:4,name:'新路线',type:'choice'}],edges:[{from:1,to:2,label:'拾取'},{from:2,to:3,label:'消耗'},{from:3,to:4,label:'解锁'}],nextId:5,graphRun:null,loops:[{name:'即时操作',interval:2,dep:-1},{name:'任务推进',interval:90,dep:0},{name:'日常计划',interval:3600,dep:1},{name:'长期发展',interval:86400,dep:2}],timeRun:null,models:{engine:{start:8,inflow:3,outflow:2,cap:30},economy:{start:8,inflow:3,outflow:2,cap:30},ecology:{start:8,inflow:3,outflow:2,cap:30}},modelRuns:{},feedback:{start:10,input:2,reinforce:.2,balance:.3,delay:2},feedbackRuns:{}};
 if(k==='numeric')return {...base,sequence:[...gcl46Seq.slice(0,2),gcl46Seq[4],gcl46Seq[2],gcl46Seq[3],gcl46Seq[5]],cases:{},values:{attack:100,coef:1.2,armor:30,ratio:.25,hit:.8,crit:.25,mult:1.5,seed:42,samples:4000,interval:.8,skillEvery:4,skillMult:1.8,hp:600},damageRun:null,probRuns:{},ttkRun:null};
 return {...base,nodes:[{id:1,x:0,y:2,type:'entry',name:'入口'},{id:2,x:3,y:2,type:'junction',name:'转折'},{id:3,x:7,y:2,type:'goal',name:'目标'}],edges:[{from:1,to:2,type:'main'}],walls:[],landmarks:[],viewpoints:[],nextId:4,layoutRun:null,sightRun:null,trials:{},active:null};
}
function gcl46Load(id){let s=v40LoadLocal(gcl46Key(id),null);return s?.schema==='gcl-workbench-v46'&&s.id===id?s:gcl46Seed(id)}
function gcl46Store(s){v40SaveLocal(gcl46Key(s.id),s)}
function gcl46Log(s,text){s.logs.push({time:new Date().toISOString(),text});if(s.logs.length>80)s.logs.shift();gcl46Store(s)}
const gcl46GraphSig=s=>JSON.stringify([s.nodes,s.edges]);
const gcl46LevelSig=s=>JSON.stringify([s.nodes,s.edges,s.walls,s.landmarks,s.viewpoints]);
function gcl46Bfs(nodes,edges,start,directed=false,filter=()=>true){let q=[start],seen=new Set([start]);for(let i=0;i<q.length;i++){const v=q[i];for(const e of edges.filter(filter)){let n=e.from===v?e.to:!directed&&e.to===v?e.from:null;if(n!==null&&!seen.has(n)&&nodes.some(x=>x.id===n)){q.push(n);seen.add(n)}}}return seen}
function gcl46SystemGraph(s){
 const required=['action','resource','feedback','choice'],types=required.every(k=>s.nodes.some(n=>n.type===k)),starting=s.nodes.find(n=>n.type==='action')?.id,connections=s.edges.length>=4&&s.edges.every(e=>e.from!==e.to&&e.label.trim()&&s.nodes.some(n=>n.id===e.from)&&s.nodes.some(n=>n.id===e.to));
 const reaches=starting!=null&&gcl46Bfs(s.nodes,s.edges,starting,true).size===s.nodes.length;
 const closes=starting!=null&&s.edges.some(e=>e.to===starting&&gcl46Bfs(s.nodes,s.edges,starting,true).has(e.from));
 const reachableType=(from,to)=>s.nodes.filter(n=>n.type===from).some(n=>s.nodes.filter(m=>m.type===to).some(m=>gcl46Bfs(s.nodes,s.edges,n.id,true).has(m.id)));
 const flow=required.every((k,i)=>reachableType(k,required[(i+1)%required.length]));
 return {types,connections,reaches,closes,flow,ok:types&&connections&&reaches&&closes&&flow}
}
function gcl46Time(s){let l=s.loops,valid=l.length===4&&l.every((x,i)=>x.name.trim()&&x.interval>0&&(!i?x.dep<0:x.dep>=0&&x.dep<i)&&(!i||x.interval>l[i-1].interval));return {valid,events:l.flatMap((x,i)=>[1,2,3].map(n=>({name:x.name,time:x.interval*n,layer:i,dependency:x.dep<0?'独立触发':l[x.dep]?.name||'未定义'}))).sort((a,b)=>a.time-b.time)}}
function gcl46Model(kind,c){let stock=c.start,level=1,rows=[],overflow=0,shortage=0;
 for(let t=1;t<=12;t++){let gain=kind==='engine'?c.inflow*level:kind==='ecology'?Math.max(0,c.inflow*stock*(1-stock/c.cap)):c.inflow,available=stock+gain,spent=Math.min(available,c.outflow);if(spent<c.outflow)shortage++;let raw=available-spent;overflow+=Math.max(0,raw-c.cap);stock=Math.min(c.cap,Math.max(0,raw));if(kind==='engine'&&spent>=c.outflow&&c.outflow>0&&t%3===0)level++;rows.push([t,gcl46Fmt(gain),gcl46Fmt(spent),gcl46Fmt(stock),level])}
 return {rows,overflow:gcl46Fmt(overflow),shortage,end:gcl46Fmt(stock)}
}
function gcl46Feedback(c){let rows=[c.start],limited=false;for(let i=1;i<=16;i++){let past=rows[Math.max(0,i-1-c.delay)],cur=rows.at(-1),v=cur+c.input+c.reinforce*past-c.balance*cur;if(v>1000){limited=true;v=1000}rows.push(Math.max(0,v))}return {rows:rows.map(x=>gcl46Fmt(x)),limited,end:gcl46Fmt(rows.at(-1))}}
function gcl46Damage(v,attack=v.attack){let base=attack*v.coef;return {base:gcl46Fmt(base),flat:gcl46Fmt(Math.max(0,base-v.armor)),ratio:gcl46Fmt(Math.max(0,base*(1-v.ratio)))}}
function gcl46Prob(v,mode){let a=0,b=0,c=0,x=v.seed>>>0;const rand=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296};
 for(let i=0;i<v.samples;i++){let r=rand();if(mode==='independent'){if(r>=v.hit)a++;else if(rand()<v.crit)c++;else b++}else if(r<1-v.hit)a++;else if(r<1-v.hit+v.hit*(1-v.crit))b++;else c++}
 let theory=[1-v.hit,v.hit*(1-v.crit),v.hit*v.crit],counts=[a,b,c];return {mode,config:{hit:v.hit,crit:v.crit,seed:v.seed,samples:v.samples},theory,counts,actual:counts.map(x=>x/v.samples)}
}
function gcl46Ttk(v){let seed=v.seed>>>0;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};let remaining=v.hp,rows=[],hitCount=0,critCount=0;
 for(let i=1;i<=250&&remaining>0;i++){const hit=rand()<v.hit,crit=hit&&rand()<v.crit,skill=i%v.skillEvery===0,d=hit?Math.max(0,v.attack*v.coef*(skill?v.skillMult:1)*(1-v.ratio))*(crit?v.mult:1):0;remaining=Math.max(0,remaining-d);if(hit)hitCount++;if(crit)critCount++;rows.push([i,gcl46Fmt(i*v.interval),skill?'技能':'普通',hit?(crit?'暴击':'命中'):'未命中',gcl46Fmt(d),gcl46Fmt(remaining)])}
 const meanDamage=v.attack*v.coef*(1-v.ratio)*v.hit*(1-v.crit+v.crit*v.mult)*(1+(v.skillMult-1)/v.skillEvery);return {rows,hitCount,critCount,done:remaining<=0,ttk:remaining<=0?gcl46Fmt(rows.length*v.interval):null,expected:meanDamage>0?gcl46Fmt(v.hp*v.interval/meanDamage):null}
}
function gcl47Path(nodes,edges,start,goal,exclude=null,filter=()=>true){
 const by=new Set(nodes.map(n=>n.id)),queue=[start],parent=new Map([[start,null]]);if(!by.has(start)||!by.has(goal))return [];
 for(let i=0;i<queue.length;i++){let v=queue[i];if(v===goal)break;for(const e of edges){if(e===exclude||!filter(e))continue;let n=e.from===v?e.to:e.to===v?e.from:null;if(n!==null&&by.has(n)&&!parent.has(n)){parent.set(n,v);queue.push(n)}}}
 if(!parent.has(goal))return [];let p=[];for(let n=goal;n!==null;n=parent.get(n))p.unshift(n);return p
}
function gcl47LoopInfo(s){
 return s.edges.map((e,index)=>({e,index})).filter(x=>x.e.type==='loop').map(({e,index})=>{let path=gcl47Path(s.nodes,s.edges,e.from,e.to,e,x=>[x.from,x.to].sort().join('|')!==[e.from,e.to].sort().join('|'));return {index,from:e.from,to:e.to,path,valid:path.length>=3}})
}
function gcl46LevelCheck(s){
 let entry=s.nodes.find(n=>n.type==='entry'),goal=s.nodes.find(n=>n.type==='goal'),one=s.nodes.filter(n=>n.type==='entry').length===1&&s.nodes.filter(n=>n.type==='goal').length===1;
 let connected=!!entry&&!!goal&&gcl46Bfs(s.nodes,s.edges,entry.id).has(goal.id),all=!!entry&&gcl46Bfs(s.nodes,s.edges,entry.id).size===s.nodes.length,main=!!entry&&!!goal&&gcl46Bfs(s.nodes,s.edges,entry.id,false,e=>e.type==='main').has(goal.id);
 let branch=s.edges.some(e=>e.type==='branch'),loop=gcl47LoopInfo(s).some(x=>x.valid),unique=new Set(s.edges.map(e=>[e.from,e.to].sort().join('|'))).size===s.edges.length;
 return {one,connected,all,main,branch,loop,unique}
}
function gcl46Los(a,b,walls){let x0=a.x,y0=a.y,x1=b.x,y1=b.y,dx=Math.abs(x1-x0),sx=x0<x1?1:-1,dy=-Math.abs(y1-y0),sy=y0<y1?1:-1,err=dx+dy;while(true){if((x0!==a.x||y0!==a.y)&&(x0!==b.x||y0!==b.y)&&walls.some(w=>w.x===x0&&w.y===y0))return false;if(x0===x1&&y0===y1)break;let e=2*err;if(e>=dy){err+=dy;x0+=sx}if(e<=dx){err+=dx;y0+=sy}}return true}
function gcl46Sight(s){return s.viewpoints.flatMap((a,i)=>s.landmarks.map((b,j)=>['观察点 '+(i+1),'地标 '+(j+1),gcl46Los(a,b,s.walls)?'可见':'受阻']))}
function gcl46LevelMove(s,id){let t=s.active;if(!t||t.done)return;let edge=s.edges.find(e=>(e.from===t.pos&&e.to===id)||(e.to===t.pos&&e.from===id));if(!edge){t.blocked++;return}if(t.path.includes(id))t.backtrack++;t.path.push(id);t.pos=id;t.steps++;t.done=s.nodes.find(n=>n.id===id)?.type==='goal'}
function gcl46Checks(s,i){
 const note=!!String(s.notes[i]||'').trim(),yes=(name,ok,detail='')=>({name,ok:!!ok,detail});let c=[];
 if(s.kind==='system'){
 if(i===0){let r=gcl46SystemGraph(s);c=[yes('四种节点齐全',r.types),yes('连线均有条件且不自连',r.connections),yes('全部节点能够从行动到达',r.reaches),yes('完整回路，可再次进入行动',r.closes&&r.flow),yes('当前版本已运行走查',s.graphRun?.sig===gcl46GraphSig(s)&&s.graphRun?.ok)]}
 if(i===1)c=[yes('上节核心循环具有有效连接',gcl46SystemGraph(s).ok,'若首次进入，可返回上一课或使用示范项目。'),yes('四层尺度递增并设定先行依赖',gcl46Time(s).valid),yes('已生成当前事件表',s.timeRun?.sig===JSON.stringify(s.loops)),yes('解释各尺度差异',note)];
 if(i===2)c=[...['engine','economy','ecology'].map(k=>yes(({engine:'引擎型',economy:'经济型',ecology:'生态型'})[k]+'已运行12轮',s.modelRuns[k]?.sig===JSON.stringify(s.models[k]))),yes('说明三类资源结果差异',note)];
 if(i===3){let a=s.feedbackRuns.A,b=s.feedbackRuns.B;c=[yes('已记录16步A',a?.result.rows.length===17),yes('已记录16步B',b?.result.rows.length===17),yes('初值、外部输入相同；调整强化、平衡或延迟',a&&b&&a.cfg.start===b.cfg.start&&a.cfg.input===b.cfg.input&&['reinforce','balance','delay'].some(k=>a.cfg[k]!==b.cfg[k])),yes('解释反馈曲线与延迟',note)]}
 }else if(s.kind==='numeric'){
 if(i===0)c=[yes('当前顺序符合本课堂明确的处理协议',s.sequence.every((x,j)=>x===gcl46Seq[j])),...['normal','miss','immune'].map(k=>yes(({normal:'普通用例',miss:'未命中用例',immune:'免疫用例'})[k]+'已正确运行',s.cases[k]?.sig===JSON.stringify(s.sequence)&&s.cases[k]?.ok))];
 if(i===1)c=[yes('已计算零值、当前、双倍攻击',s.damageRun?.sig===JSON.stringify([s.values.attack,s.values.coef,s.values.armor,s.values.ratio])),yes('结果满足非负边界',s.damageRun?.rows.every(x=>x[2]>=0&&x[3]>=0)),yes('解释两种公式适用性',note)];
 if(i===2){let a=s.probRuns.independent,b=s.probRuns.round;let sig=JSON.stringify({hit:s.values.hit,crit:s.values.crit,seed:s.values.seed,samples:s.values.samples});c=[yes('独立双判定已运行',a&&JSON.stringify(a.config)===sig),yes('单次圆桌已运行',b&&JSON.stringify(b.config)===sig),yes('互斥概率之和为100%',Math.abs(1-(1-s.values.hit+s.values.hit*(1-s.values.crit)+s.values.hit*s.values.crit))<1e-7),yes('解释模拟误差',note)]}
 if(i===3)c=[yes('已运行时间线',s.ttkRun?.sig===JSON.stringify(s.values)),yes('有实际结算记录',s.ttkRun?.result.rows.length>0),yes('说明理论与单轮结果差异',note)];
 }else{
 let r=gcl46LevelCheck(s);
 if(i===0)c=[yes('只有一个入口与目标',r.one),yes('入口到目标连通',r.connected),yes('所有路径节点可达',r.all),yes('连接没有重复',r.unique),yes('进行了当前布局检查',s.layoutRun?.sig===gcl46LevelSig(s))];
 if(i===1)c=[yes('主路连续抵达目标',r.main),yes('至少一条连接类型设为「支路」',r.branch,'支路应连接主路和可选节点。'),yes('至少一条「回环」连线真正闭合',r.loop,r.loop?'已经可以绕行（见上方闭环路径）。':'回环两端还须存在另一条由至少两条连接组成的路径。仅换颜色不算。'),yes('连接/节点无重复且可达',r.unique&&r.all),yes('已检查当前布局',s.layoutRun?.sig===gcl46LevelSig(s)),yes('说明路线选择',note)];
 if(i===2){let a=s.sightRun?.rows||[];c=[yes('至少两个观察点与一个地标',s.viewpoints.length>=2&&s.landmarks.length>=1),yes('有可见和遮挡对照',a.some(x=>x[2]==='可见')&&a.some(x=>x[2]==='受阻')),yes('已检查当前版本',s.sightRun?.sig===gcl46LevelSig(s)),yes('说明地标引导效果',note)]}
 if(i===3){let a=s.trials.A,b=s.trials.B;c=[yes('A版真实走图到达目标',a?.done),yes('B版真实走图到达目标',b?.done),yes('A/B布局不同',a&&b&&a.sig!==b.sig),yes('解释步数、回退、阻挡差异',note)]}
 }
 return c
}
function gcl46Table(head,rows){return '<div class="gcl46-table"><table><thead><tr>'+head.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(String(x??'—'))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function gcl46Btn(label,act,arg='',selected=false){return '<button type="button" class="'+(selected?'gcl46-selected':'secondary')+'" data-gcl46-act="'+esc(act)+'" data-arg="'+esc(arg)+'">'+esc(label)+'</button>'}
function gcl46Field(label,k,v,min,max,step=1){return '<label class="gcl46-field">'+esc(label)+'<input type="number" min="'+min+'" max="'+max+'" step="'+step+'" value="'+esc(v)+'" data-gcl46-field="'+esc(k)+'"></label>'}
function gcl46Text(label,k,v,placeholder=''){return '<label class="gcl46-field">'+esc(label)+'<input maxlength="80" data-gcl46-text="'+esc(k)+'" value="'+esc(v||'')+'" placeholder="'+esc(placeholder)+'"></label>'}
function gcl46Select(label,k,v,options){return '<label class="gcl46-field">'+esc(label)+'<select data-gcl46-select="'+esc(k)+'">'+options.map(([value,name])=>'<option value="'+esc(value)+'" '+(String(v)===String(value)?'selected':'')+'>'+esc(name)+'</option>').join('')+'</select></label>'}
function gcl46Chart(rows,label='存量'){let vals=rows.map(Number).filter(Number.isFinite),max=Math.max(1,...vals),points=vals.map((x,i)=>(35+i*(565/Math.max(1,vals.length-1)))+','+(150-x/max*122)).join(' ');return '<div class="gcl46-chart"><svg viewBox="0 0 640 180" role="img" aria-label="'+esc(label)+'"><g stroke="#4a6576"><path d="M35 20 V150 H600" fill="none"/><path d="M35 89 H600" stroke-dasharray="4 4"/></g><text x="5" y="26" fill="#c9e3f1" font-size="12">'+esc(gcl46Fmt(max))+'</text><text x="12" y="151" fill="#c9e3f1" font-size="12">0</text><polyline points="'+points+'" fill="none" stroke="#ffb371" stroke-width="3" stroke-linejoin="round"/><text x="480" y="171" fill="#c9e3f1" font-size="13">'+esc(label)+'</text></svg></div>'}
/* Shared chart scale and editable graph view. */
function gcl46MultiChart(series,label='数值对照'){
 const max=Math.max(1,...series.flatMap(x=>x.values).filter(Number.isFinite));const palette=['#ffb371','#80d7ee','#9de1a8'];return '<div class="gcl46-chart"><svg viewBox="0 0 640 180" role="img" aria-label="'+esc(label)+'"><g stroke="#4a6576"><path d="M35 20 V150 H600" fill="none"/><path d="M35 89 H600" stroke-dasharray="4 4"/></g><text x="4" y="26" fill="#c9e3f1" font-size="12">'+esc(gcl46Fmt(max))+'</text><text x="12" y="151" fill="#c9e3f1" font-size="12">0</text>'+series.map((x,j)=>'<polyline points="'+x.values.map((v,i)=>(35+i*(565/Math.max(1,x.values.length-1)))+','+(150-v/max*122)).join(' ')+'" fill="none" stroke="'+palette[j]+'" stroke-width="3"/>').join('')+'</svg><div class="gcl46-legend">'+series.map((x,j)=>'<span style="color:'+palette[j]+'">● '+esc(x.name)+'</span>').join('')+'</div></div>'
}
function gcl46GraphSvg(s){const xBy=new Map(s.nodes.map((n,j)=>[n.id,{x:25+j%3*205,y:24+Math.floor(j/3)*100}])),height=Math.max(175,Math.ceil(s.nodes.length/3)*100+15),colors={action:'#ffbf8a',resource:'#81cfde',feedback:'#96d9a8',choice:'#ceb5fd'};return '<div class="gcl46-graph"><svg viewBox="0 0 640 '+height+'" role="img" aria-label="当前有向系统图"><defs><marker id="gcl46-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="#bed9e7"/></marker></defs>'+s.edges.map(e=>{const a=xBy.get(e.from),b=xBy.get(e.to);if(!a||!b)return '';let ax=a.x+72,ay=a.y+20,bx=b.x+72,by=b.y+20,dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy)||1;let normx=dx/len,normy=dy/len,offset=Math.abs(normx)*74+Math.abs(normy)*23;return '<path d="M'+(ax+normx*offset)+' '+(ay+normy*offset)+' L'+(bx-normx*offset)+' '+(by-normy*offset)+'" fill="none" stroke="#bed9e7" stroke-width="2" marker-end="url(#gcl46-arrow)"/>'}).join('')+s.nodes.map(n=>{let p=xBy.get(n.id);return '<g><rect x="'+p.x+'" y="'+p.y+'" width="144" height="42" rx="8" fill="#233749" stroke="'+colors[n.type]+'" stroke-width="2"/><text x="'+(p.x+72)+'" y="'+(p.y+25)+'" text-anchor="middle" font-size="13" fill="#fff">'+esc(n.name.slice(0,10))+'</text><text x="'+(p.x+72)+'" y="'+(p.y+58)+'" text-anchor="middle" font-size="11" fill="'+colors[n.type]+'">'+esc(gcl46Types[n.type])+'</text></g>'}).join('')+'</svg></div>'}
