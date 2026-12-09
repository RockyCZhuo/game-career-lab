/* V154 — synthetic virtual town economy. No real money or market advice. */
const E154={roles:['采集者','工匠','探索者'],fields:[['population','居民数量',18,90,3],['initial','初始代币／人',10,200,5],['gather','每天采集量',1,10,1],['craftCost','每件制品原料成本',1,6,1],['quest','每日任务发放',0,15,1],['maintenance','每日维护回收',0,12,1],['tax','虚拟市场手续费 %',0,25,1],['demand','每日制品需求／探索者',0,4,1],['eventReward','第十天活动发放／人',0,30,1],['rawPrice','原料初始价',1,15,1],['productPrice','制品初始价',2,40,1],['flex','价格响应强度 %',0,50,5]]};
function e154Preset(k='balanced'){let c={population:36,initial:50,gather:4,craftCost:3,quest:4,maintenance:4,tax:3,demand:1,eventReward:0,rawPrice:3,productPrice:12,flex:15,priceMode:'dynamic'};if(k==='inflation')Object.assign(c,{quest:13,maintenance:1,eventReward:20});if(k==='shortage')Object.assign(c,{gather:2,craftCost:5,demand:2});if(k==='sink')Object.assign(c,{quest:2,maintenance:9,tax:15});if(k==='fixed')c.priceMode='fixed';return c}
const e154R=v=>Number(v.toFixed(2));
function e154Init(c){let pop=Array.from({length:c.population},(_,i)=>({id:i+1,role:i%3,money:c.initial,raw:0,product:0}));return {day:0,agents:pop,player:{id:0,role:3,money:c.initial,raw:0,product:0},rawPrice:c.rawPrice,productPrice:c.productPrice,issued:0,sunk:0,rawMade:0,crafted:0,used:0,trades:0,history:[],log:[],last:{},initialMoney:(c.population+1)*c.initial}}
function e154Log(s,t){s.log.push({day:s.day,text:t});if(s.log.length>60)s.log.shift()}
function e154Trade(c,s,buyer,seller,kind,qty,price){let total=e154R(qty*price);if(qty<=0||seller[kind]<qty||buyer.money+1e-7<total)return false;let fee=e154R(total*c.tax/100);buyer.money=e154R(buyer.money-total);seller.money=e154R(seller.money+total-fee);buyer[kind]+=qty;seller[kind]-=qty;s.sunk=e154R(s.sunk+fee);s.trades++;return true}
function e154Total(s){let p=[...s.agents,s.player];return {money:e154R(p.reduce((n,a)=>n+a.money,0)),raw:p.reduce((n,a)=>n+a.raw,0),product:p.reduce((n,a)=>n+a.product,0),poor:p.filter(a=>a.money<5).length,mean:e154R(p.reduce((n,a)=>n+a.money,0)/p.length),rich:Math.max(...p.map(a=>a.money)),low:Math.min(...p.map(a=>a.money))}}
function e154Market(c,s,kind,buyers,sellers,need,price){let wanted=0,fulfilled=0,supply=sellers.reduce((n,a)=>n+a[kind],0);
 let rotated=sellers.length?sellers.slice(s.day%sellers.length).concat(sellers.slice(0,s.day%sellers.length)):[];for(let b of buyers){let num=need(b);wanted+=num;for(let i=0;i<num;i++){let a=rotated.find(a=>a!==b&&a[kind]>0);if(a&&e154Trade(c,s,b,a,kind,1,price))fulfilled++;else break}}
 return {wanted,fulfilled,supply}}
function e154Adjust(c,old,wanted,fulfilled,supply){if(c.priceMode==='fixed')return old;let ratio=(wanted-supply)/Math.max(1,wanted+supply),change=ratio*c.flex/100;return e154R(Math.max(.5,Math.min(100,old*(1+change))))}
function e154Day(c,s){
 s.day++;let before=e154Total(s),in0=s.issued,out0=s.sunk,trade0=s.trades,crafted0=s.crafted,used0=s.used;let gathers=s.agents.filter(a=>a.role===0),artisans=s.agents.filter(a=>a.role===1),explorers=s.agents.filter(a=>a.role===2);
 for(let p of s.agents){let reward=c.quest+(s.day===10?c.eventReward:0);p.money=e154R(p.money+reward);s.issued=e154R(s.issued+reward)}
 for(let g of gathers){g.raw+=c.gather;s.rawMade+=c.gather}
 let raw=e154Market(c,s,'raw',artisans,gathers,a=>Math.max(0,c.craftCost*2-a.raw),s.rawPrice);
 for(let a of artisans)while(a.raw>=c.craftCost&&a.product<20){a.raw-=c.craftCost;a.product++;s.crafted++}
 let prod=e154Market(c,s,'product',explorers,artisans,a=>Math.max(0,c.demand-a.product),s.productPrice);
 for(let e of explorers){let q=Math.min(c.demand,e.product);e.product-=q;s.used+=q}
 for(let p of s.agents){let cost=Math.min(p.money,c.maintenance);p.money=e154R(p.money-cost);s.sunk=e154R(s.sunk+cost)}
 s.rawPrice=e154Adjust(c,s.rawPrice,raw.wanted,raw.fulfilled,raw.supply);s.productPrice=e154Adjust(c,s.productPrice,prod.wanted,prod.fulfilled,prod.supply);
 let after=e154Total(s);s.last={issued:e154R(s.issued-in0),sunk:e154R(s.sunk-out0),trades:s.trades-trade0,crafted:s.crafted-crafted0,used:s.used-used0,raw,prod};
 s.history.push({day:s.day,money:after.money,raw:after.raw,product:after.product,low:after.low,rich:after.rich,poor:after.poor,rawPrice:s.rawPrice,productPrice:s.productPrice,issued:s.last.issued,sunk:s.last.sunk,unmet:Math.max(0,prod.wanted-prod.fulfilled),trades:s.last.trades});
 if(s.history.length>240)s.history.shift();e154Log(s,'日结：发放 '+s.last.issued+'，回收 '+s.last.sunk+'，制品需求 '+prod.wanted+'，完成 '+prod.fulfilled)
}
function e154PlayerAct(c,s,k){let p=s.player,ok=false;
 if(k==='gather'){p.raw+=c.gather;s.rawMade+=c.gather;ok=true}
 if(k==='craft'&&p.raw>=c.craftCost){p.raw-=c.craftCost;p.product++;s.crafted++;ok=true}
 if(k==='sellRaw'){let buyer=s.agents.find(a=>a.role===1&&a.money>=s.rawPrice);if(buyer)ok=e154Trade(c,s,buyer,p,'raw',1,s.rawPrice)}
 if(k==='sellProduct'){let buyer=s.agents.find(a=>a.role===2&&a.money>=s.productPrice);if(buyer)ok=e154Trade(c,s,buyer,p,'product',1,s.productPrice)}
 if(k==='buyRaw'){let seller=s.agents.find(a=>a.raw>0&&a.role===0);if(seller)ok=e154Trade(c,s,p,seller,'raw',1,s.rawPrice)}
 if(k==='buyProduct'){let seller=s.agents.find(a=>a.product>0&&a.role===1);if(seller)ok=e154Trade(c,s,p,seller,'product',1,s.productPrice)}
 if(k==='quest'){p.money+=c.quest;s.issued=e154R(s.issued+c.quest);ok=true}
 if(k==='maintain'&&p.money>=c.maintenance){p.money-=c.maintenance;s.sunk=e154R(s.sunk+c.maintenance);ok=true}
 if(k==='use'&&p.product>0){p.product--;s.used++;ok=true}
 e154Log(s,'玩家：'+k+' '+(ok?'成功':'条件不足，未执行'));return ok
}
