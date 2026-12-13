/* V160: original game interface prototype, editable screen components and navigation. */
const U160={screens:{camp:'营地',bag:'背包',detail:'装备详情',settings:'设置'},types:{label:'文字',button:'按钮',card:'物品卡片',meter:'进度条',panel:'容器',icon:'图标按钮'},actions:{none:'无操作',camp:'打开营地',bag:'打开背包',detail:'打开装备详情',settings:'打开设置',back:'返回上页',equip:'装备道具',toggle:'切换状态'},devices:{desktop:[640,360],tablet:[600,460],phone:[340,580]},themes:{amber:['#243042','#f4dbc2','#f2a65f','#33465a'],ice:['#152d3b','#e3f4f8','#72cadd','#294352'],light:['#e6e8e8','#263344','#b97035','#c9d4d8']}};
const u160Copy=x=>JSON.parse(JSON.stringify(x)),u160Clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function u160Component(id,type,x,y,w,h,text,action='none'){return {id,type,x,y,w,h,text,action,enabled:true,value:70,style:'normal'}}
function u160Preset(key='inventory'){let id=0,c=(...a)=>u160Component(++id,...a),screens={camp:[c('label',6,5,88,11,'雾港远征 · 营地'),c('panel',6,19,88,43,'任务：整理装备，出发前确认你的探险工具'),c('meter',12,37,76,12,'补给 70%'),c('button',6,70,43,20,'打开背包','bag'),c('icon',54,70,40,20,'设置','settings')],bag:[c('button',4,4,22,11,'← 返回','back'),c('label',30,4,66,11,'行囊 / 选择装备'),c('card',6,23,41,48,'探索者护符','detail'),c('card',53,23,41,48,'备用材料','none'),c('label',8,75,84,13,'选择物品以查看属性')],detail:[c('button',4,4,22,11,'← 返回','back'),c('label',29,4,66,12,'探索者护符'),c('panel',6,22,88,37,'探索工具 · 提升探索准备度'),c('button',6,69,50,22,'装备','equip'),c('button',61,69,33,22,'返回营地','camp')],settings:[c('button',5,4,26,12,'← 返回','back'),c('label',35,4,61,11,'设置'),c('button',8,27,84,18,'开启提示音','toggle'),c('button',8,51,84,18,'返回营地','camp')]};if(key==='blank'){screens={camp:[c('label',5,5,90,12,'新建营地')],bag:[],detail:[],settings:[]}}
return {screens,nextId:id+1,device:'desktop',theme:'amber',grid:true,snap:2}}
function u160State(){return {screen:'camp',history:[],focusStack:[],focusId:null,equipped:false,toggled:false,clicks:0,log:[],complete:false}}
function u160Click(s,c){if(!c.enabled||!c.action||c.action==='none')return false;s.clicks++;let from=s.screen;s.focusId=c.id;if(c.action==='back'){if(s.history.length){s.screen=s.history.pop();s.focusId=s.focusStack.pop()??null}}else if(c.action==='equip')s.equipped=true;else if(c.action==='toggle')s.toggled=!s.toggled;else if(U160.screens[c.action]){if(c.action!==s.screen){s.history.push(s.screen);s.focusStack.push(c.id);s.screen=c.action;s.focusId=null}}
 if(s.equipped&&s.screen==='camp')s.complete=true;s.log.push({n:s.clicks,from,to:s.screen,text:c.text,action:c.action,id:c.id,equipped:s.equipped,focus:s.focusId});if(s.log.length>80)s.log.shift();return true}
function u160Route(cfg){
 let todo=[u160State()],seen=new Set(),hasEquip=false;
 while(todo.length){let s=todo.shift(),k=s.screen+'|'+s.history.join('.')+'|'+s.equipped;if(seen.has(k))continue;seen.add(k);
 if(s.complete)return {ok:true,path:s.log};if(s.equipped)hasEquip=true;
 for(let item of cfg.screens[s.screen]){
 if(!item.enabled||item.action==='none'||item.action==='toggle'||item.action===s.screen||item.action==='equip'&&s.equipped)continue;
 if(U160.screens[item.action]&&s.history.length>=5)continue;
 let next=u160Copy(s);if(u160Click(next,item))todo.push(next)
 }}
 return {ok:false,path:[],why:hasEquip?'可以装备，找不到返回营地的动作。':'没有从营地通向可用装备按钮的路径。'}
}
function u160Audit(cfg){let seen=new Set(['camp']),todo=['camp'];while(todo.length){let k=todo.shift();for(let c of cfg.screens[k])if(c.enabled&&U160.screens[c.action]&&!seen.has(c.action)){seen.add(c.action);todo.push(c.action)}}let [w,h]=U160.devices[cfg.device],touch=[],overlap=[],broken=[];for(let [screen,items] of Object.entries(cfg.screens)){for(let c of items){if(c.action!=='none'&&c.enabled&&Math.min(c.w/100*w,c.h/100*h)<44)touch.push(screen+': #'+c.id);if(c.x+c.w>100.1||c.y+c.h>100.1)broken.push(screen+': #'+c.id);if(c.type==='panel'||c.type==='label')continue;for(let d of items){if(d.id<=c.id||d.type==='panel'||d.type==='label')continue;if(c.x<d.x+d.w&&c.x+c.w>d.x&&c.y<d.y+d.h&&c.y+c.h>d.y)overlap.push([screen,c.id,d.id])}}}
 return {route:u160Route(cfg),count:Object.values(cfg.screens).flat().length,reachable:seen.size,unreachable:Object.keys(U160.screens).filter(k=>!seen.has(k)),touch,overlap,broken,links:Object.values(cfg.screens).flat().filter(c=>c.enabled&&c.action!=='none').length}}

