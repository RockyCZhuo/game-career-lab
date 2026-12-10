/* V182: local, original gameplay QA simulation; no network or external targets. */
const Q182={W:12,H:9,rows:['############','#S.C..#..E.#','#...K.D....#','#.....#....#','#..#..#..C.#','#..#..D....#','#..C..#....#','#..P.......#','############'],builds:{a:'0.8.0 原始待测版',b:'0.8.1 修复候选',c:'0.8.2 二次候选'},actions:{up:'向上',down:'向下',left:'向左',right:'向右',interact:'交互',restore:'检查点恢复'},fields:{x:'列 X',y:'行 Y',samples:'样本库存',key:'钥匙数',doors:'已打开门数',checkpoint:'检查点已保存',done:'已交付',collected:'已拾取对象数'},severity:{critical:'阻断',major:'严重',minor:'一般'}};
const q182Clone=v=>JSON.parse(JSON.stringify(v)),q182Id=(x,y)=>y*12+x;
function q182New(config){let s={x:1,y:1,samples:0,key:0,doors:[],collected:[],checkpoint:null,done:false,steps:0,status:'部署冷链回收任务。',log:[],history:[]};return s}
function q182Value(s,k){let v=s[k];return Array.isArray(v)?v.length:k==='checkpoint'||k==='done'?(v?1:0):v}
function q182Snapshot(s){return Object.fromEntries(Object.keys(Q182.fields).map(k=>[k,q182Value(s,k)]))}
function q182Step(s,a,c,record=true){
 let dirs={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},msg='';if(s.done&&a!=='restore')msg='任务已交付，请重置或恢复检查点';
 else if(dirs[a]){let dx=dirs[a][0],dy=dirs[a][1],x=s.x+dx,y=s.y+dy,t=Q182.rows[y]?.[x];if(!t||t==='#')msg='墙体阻挡';else if(t==='D'&&!s.doors.includes(q182Id(x,y))){if(s.key>0){s.key--;s.doors.push(q182Id(x,y));s.x=x;s.y=y;msg='消耗钥匙，门已开启'}else msg='锁定：先取得钥匙'}else{s.x=x;s.y=y;msg='移动至 '+x+','+y}}
 else if(a==='restore'){if(!s.checkpoint)msg='尚无检查点';else{let p=q182Clone(s.checkpoint);Object.assign(s,p);if(c.build==='b'){s.samples=0;s.collected=[]}msg='从检查点恢复'}}
 else if(a==='interact'){let t=Q182.rows[s.y][s.x],i=q182Id(s.x,s.y);if(t==='K'&&!s.collected.includes(i)){s.key++;s.collected.push(i);msg='取得钥匙'}else if(t==='C'&&!s.collected.includes(i)){let full=c.build==='a'?s.samples+1>=c.capacity:s.samples+1>c.capacity;if(full)msg='背包已满，未取得样本';else{s.samples++;s.collected.push(i);msg='回收样本 '+s.samples+'/'+c.capacity}}else if(t==='P'){s.checkpoint=q182Clone({x:s.x,y:s.y,key:s.key,samples:s.samples,doors:s.doors,collected:s.collected,done:s.done});msg='保存检查点'}else if(t==='E'){if(s.samples>=c.quota){s.done=true;msg='任务交付成功'}else msg='样本不足：还需 '+(c.quota-s.samples)}else msg='该位置没有可处理的对象'}
 if(!msg)msg='未知操作';s.status=msg;s.steps++;if(record){s.history.push(a);s.log.push({n:s.steps,action:a,message:msg,state:q182Snapshot(s)});if(s.log.length>250)s.log.shift()}return s;
}
const q182Move=(dir,n)=>Array(n).fill(dir);
const q182Route={first:['right','right','interact'],key:['right','right','right','down','interact'],second:['left','down','down','down','down','down','right','interact'],cp:['down','interact']};
/* each preset starts from a new game and has an explicit expected final state, not derived from the tested build */
function q182Cases(){let f=q182Route.first,second=[...f,...q182Route.second],cp=[...second,...q182Route.cp],toExit=[...second,'down',...q182Move('right',6),...q182Move('up',6),'interact'];return [
{id:'Q-01',name:'墙体与输入',risk:'major',capacity:2,quota:2,actions:['up','left'],asserts:[{k:'x',v:1},{k:'y',v:1}]},
{id:'Q-02',name:'锁门无钥匙',risk:'critical',capacity:2,quota:2,actions:['down',...q182Move('right',5)],asserts:[{k:'x',v:5},{k:'doors',v:0}]},
{id:'Q-03',name:'钥匙消耗及门开启',risk:'critical',capacity:2,quota:2,actions:[...q182Route.key,'right','right','left'],asserts:[{k:'x',v:5},{k:'key',v:0},{k:'doors',v:1}]},
{id:'Q-04',name:'容量正好为 2',risk:'critical',capacity:2,quota:2,actions:second,asserts:[{k:'samples',v:2}]},
{id:'Q-05',name:'容量为 1 的下界',risk:'major',capacity:1,quota:1,actions:[...f,'interact'],asserts:[{k:'samples',v:1},{k:'collected',v:1}]},
{id:'Q-06',name:'容量满后的新样本',risk:'major',capacity:1,quota:1,actions:second,asserts:[{k:'samples',v:1},{k:'collected',v:1}]},
{id:'Q-07',name:'重复交互不重复回收',risk:'major',capacity:3,quota:2,actions:[...f,'interact','interact'],asserts:[{k:'samples',v:1},{k:'collected',v:1}]},
{id:'Q-08',name:'检查点恢复保存时的样本',risk:'critical',capacity:3,quota:2,actions:[...cp,'right','restore'],asserts:[{k:'samples',v:2},{k:'x',v:3},{k:'y',v:7},{k:'checkpoint',v:1}]},
{id:'Q-09',name:'完整目标路径验收',risk:'critical',capacity:2,quota:2,actions:toExit,asserts:[{k:'done',v:1},{k:'samples',v:2}]},
{id:'Q-10',name:'无检查点恢复',risk:'minor',capacity:2,quota:2,actions:['right','restore'],asserts:[{k:'x',v:2},{k:'checkpoint',v:0}]}
]}
function q182Run(t,build){let s=q182New(t),c={build,capacity:t.capacity,quota:t.quota};for(let a of t.actions)q182Step(s,a,c);let checks=t.asserts.map(a=>({...a,actual:q182Value(s,a.k),ok:q182Value(s,a.k)===a.v}));return {id:t.id,name:t.name,risk:t.risk,build,ok:checks.every(a=>a.ok),checks,state:s}}
function q182Draw(ctx,s,c){let W=ctx.canvas.width,H=ctx.canvas.height,w=W/12,h=H/9;ctx.clearRect(0,0,W,H);for(let y=0;y<9;y++)for(let x=0;x<12;x++){let t=Q182.rows[y][x],i=q182Id(x,y);ctx.fillStyle=t==='#'?'#203140':(x+y)%2?'#34505b':'#2f4852';ctx.fillRect(x*w,y*h,w,h);ctx.strokeStyle='#152936';ctx.strokeRect(x*w,y*h,w,h);if(t==='#'){ctx.fillStyle='#405b69';ctx.fillRect(x*w+5,y*h+5,w-10,h-10)}else if(t==='D'){ctx.fillStyle=s.doors.includes(i)?'#699984':'#a46439';ctx.fillRect(x*w+3,y*h+6,w-6,h-12);ctx.fillStyle='#e8d3ae';ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.fillText(s.doors.includes(i)?'开':'锁',(x+.5)*w,(y+.5)*h+5)}else if(['K','C','P','E'].includes(t)&&!s.collected.includes(i)){ctx.fillStyle={K:'#f3b74a',C:'#91dbd0',P:'#b4a1f1',E:'#ff9c69'}[t];ctx.beginPath();ctx.roundRect(x*w+8,y*h+8,w-16,h-16,6);ctx.fill();ctx.font='bold 15px system-ui';ctx.fillStyle='#152732';ctx.textAlign='center';ctx.fillText({K:'钥',C:'样',P:'存',E:'交'}[t],(x+.5)*w,(y+.5)*h+5)}}
 ctx.fillStyle='#f8eee3';ctx.strokeStyle='#e9ad6b';ctx.lineWidth=3;ctx.beginPath();ctx.arc((s.x+.5)*w,(s.y+.5)*h,Math.min(w,h)*.27,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#163039';ctx.font='bold 14px system-ui';ctx.textAlign='center';ctx.fillText('我',(s.x+.5)*w,(s.y+.5)*h+5);ctx.textAlign='left';ctx.lineWidth=1}
