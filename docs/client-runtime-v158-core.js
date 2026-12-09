/* V158 — a small, editable educational game runtime. World coordinates are pixels. */
const C158={w:900,h:500,types:{player:'玩家',platform:'平台',core:'能量晶体',switch:'开关',door:'门',goal:'出口',pad:'弹跳台',zone:'减速区'},colors:{player:'#a7d9ff',platform:'#637a98',core:'#ffd06c',switch:'#62d5b0',door:'#ed9573',goal:'#99e5a8',pad:'#e8b5e8',zone:'#729cca'}};
const c158Clone=x=>JSON.parse(JSON.stringify(x)),c158Clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function c158Object(id,type,x,y){let dim={player:[32,44],platform:[140,25],core:[22,22],switch:[44,18],door:[35,115],goal:[54,90],pad:[76,20],zone:[100,60]}[type]||[44,44];return {id,type,x,y,w:dim[0],h:dim[1],enabled:true,solid:['platform','door'].includes(type),channel:'A',strength:type==='pad'?560:.5}}
function c158Preset(kind='training'){
 let objs=[c158Object(1,'player',50,420),{...c158Object(2,'platform',0,470),w:900,h:30},c158Object(3,'platform',180,370),c158Object(4,'platform',390,300),c158Object(5,'core',230,345),c158Object(6,'core',440,270),c158Object(7,'core',570,440),c158Object(8,'switch',645,452),{...c158Object(9,'door',740,355),h:115},c158Object(10,'goal',825,380)];
 if(kind==='physics')objs=[objs[0],objs[1],c158Object(3,'pad',140,450),{...c158Object(4,'platform',250,260),w:130},c158Object(5,'core',285,235),c158Object(6,'zone',460,410),{...c158Object(7,'platform',560,370),w:170},c158Object(8,'core',625,343),c158Object(9,'goal',830,380)];
 if(kind==='empty')objs=[objs[0],objs[1],objs[9]];
 return {objects:objs,settings:{gravity:950,speed:260,accel:1450,jump:470,friction:1800,loop:'fixed',hz:60,renderHz:60,input:true,physics:true,collision:true,triggers:true,requireAll:true,debug:true},nextId:11};
}
function c158Rect(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function c158State(cfg){let p=cfg.objects.find(o=>o.type==='player'&&o.enabled)||{x:50,y:420,w:32,h:44};return {p:{...p,vx:0,vy:0,grounded:false},time:0,steps:0,frames:0,contacts:0,checks:0,events:[],collected:[],channels:{},near:[],state:'待机',won:false,falls:0,jumps:0,elapse:0}}
function c158Log(s,event,id,detail=''){s.events.push({t:s.time.toFixed(2),event,id,detail});if(s.events.length>80)s.events.shift()}
function c158Tick(cfg,s,keys,dt){
 const q=cfg.settings,p=s.p,objs=cfg.objects.filter(o=>o.enabled&&o.type!=='player');s.time+=dt;s.steps++;s.checks=0;s.near=[];
 const prevGround=p.grounded;let dir=q.input?(+!!keys.right-+!!keys.left):0;
 let velocity=dir*q.speed;let slow=1;for(const o of objs)if(o.type==='zone'&&q.triggers&&c158Rect(p,o))slow=Math.min(slow,o.strength);
 let change=(dir?q.accel:q.friction)*dt; p.vx+=c158Clamp(velocity*slow-p.vx,-change,change);
 if(q.input&&keys.jump&&!keys.jumpUsed&&p.grounded){p.vy=-q.jump;p.grounded=false;s.jumps++;c158Log(s,'Jump',p.id);keys.jumpUsed=true}
 if(!keys.jump)keys.jumpUsed=false;
 if(q.physics)p.vy+=q.gravity*dt;else p.vy=0;
 let solids=objs.filter(o=>o.solid&&!(o.type==='door'&&s.channels[o.channel]));let dx=p.vx*dt,dy=p.vy*dt;
 p.x+=dx;if(q.collision)for(let o of solids){s.checks++;if(c158Rect(p,o)){p.x=dx>0?o.x-p.w:o.x+o.w;p.vx=0;s.contacts++}}
 p.x=c158Clamp(p.x,0,C158.w-p.w);
 p.y+=dy;p.grounded=false;
 if(q.collision)for(let o of solids){s.checks++;if(c158Rect(p,o)||dy>0&&Math.abs(p.y+p.h-o.y)<.1&&p.x+p.w>o.x&&p.x<o.x+o.w){if(dy>=0){p.y=o.y-p.h;p.grounded=true;if(!prevGround)c158Log(s,'Land',o.id)}else p.y=o.y+o.h;p.vy=0;s.contacts++}}
 if(p.y>C158.h+65){let p0=cfg.objects.find(x=>x.type==='player'&&x.enabled)||{x:50,y:420};p.x=p0.x;p.y=p0.y;p.vx=p.vy=0;s.falls++;c158Log(s,'Respawn',p.id,'跌出场景，回到起点')}
 if(q.triggers) for(let o of objs){if(!c158Rect(p,o)&&!(o.type==='switch'&&Math.abs(p.x+p.w/2-o.x-o.w/2)<40&&Math.abs(p.y+p.h-o.y)<28))continue;s.near.push(o.id);
 if(o.type==='core'&&!s.collected.includes(o.id)){s.collected.push(o.id);c158Log(s,'Pickup',o.id)}
 if(o.type==='switch'&&q.input&&keys.use&&!keys.useUsed){s.channels[o.channel]=!s.channels[o.channel];keys.useUsed=true;c158Log(s,'Signal',o.id,o.channel+' = '+s.channels[o.channel])}
 if(o.type==='pad'&&p.vy>=0&&Math.abs(p.y+p.h-o.y)<28){p.vy=-o.strength;p.grounded=false;c158Log(s,'Bounce',o.id)}
 if(o.type==='goal'&&!s.won&&(!q.requireAll||objs.filter(x=>x.type==='core').every(x=>s.collected.includes(x.id)))){s.won=true;c158Log(s,'Goal',o.id,'关卡完成')}
 }
 if(!keys.use)keys.useUsed=false;let state=s.won?'完成':p.grounded?(Math.abs(p.vx)>12?'移动':'待机'):p.vy<0?'起跳':'下落';if(state!==s.state){c158Log(s,'State',p.id,s.state+' → '+state);s.state=state}
}
function c158Render(ctx,cfg,s,sel,edit,trail){
 let {w,h}=C158;ctx.clearRect(0,0,w,h);let bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#15263b');bg.addColorStop(1,'#263442');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 ctx.strokeStyle='#ffffff0b';ctx.lineWidth=1;for(let x=0;x<w;x+=25){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}for(let y=0;y<h;y+=25){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}
 ctx.font='13px system-ui';ctx.fillStyle='#8eacbf';ctx.fillText('RUNTIME / 维修站',18,24);
 if(!edit&&trail.length){ctx.strokeStyle='#b9defd80';ctx.beginPath();trail.forEach((o,i)=>i?ctx.lineTo(o[0],o[1]):ctx.moveTo(o[0],o[1]));ctx.stroke()}
 function obj(o){if(!o.enabled){ctx.globalAlpha=.22}let x=o.x,y=o.y,ow=o.w,oh=o.h,k=o.type;let passed=k==='door'&&s.channels[o.channel],gone=k==='core'&&s.collected.includes(o.id);if(!edit&&(passed||gone))ctx.globalAlpha=.18;
 ctx.fillStyle=C158.colors[k];ctx.strokeStyle='#d1e2ee';ctx.lineWidth=1.4;
 if(k==='core'){ctx.beginPath();ctx.moveTo(x+ow/2,y);ctx.lineTo(x+ow,y+oh/2);ctx.lineTo(x+ow/2,y+oh);ctx.lineTo(x,y+oh/2);ctx.closePath();ctx.fill();ctx.stroke()}
 else if(k==='player'){ctx.fillStyle='#9cd4f3';ctx.fillRect(x+4,y+3,ow-8,oh-7);ctx.fillStyle='#10243b';ctx.fillRect(x+9,y+9,ow-18,11);ctx.fillStyle='#e3f4ff';ctx.fillRect(x+12,y+11,5,4)}
 else if(k==='zone'){ctx.globalAlpha*=.34;ctx.fillRect(x,y,ow,oh);ctx.strokeRect(x,y,ow,oh);ctx.globalAlpha=1}
 else {ctx.fillRect(x,y,ow,oh);ctx.strokeRect(x+.5,y+.5,ow-1,oh-1);if(k==='goal'){ctx.fillStyle='#203c3c';ctx.fillRect(x+8,y+8,ow-16,oh-8);ctx.fillStyle='#d2ffe2';ctx.fillText('EXIT',x+9,y+25)}if(k==='door'){ctx.fillStyle='#703b34';for(let j=7;j<oh;j+=14)ctx.fillRect(x+2,y+j,ow-4,3)}}
 ctx.globalAlpha=1;if(cfg.settings.debug||edit){ctx.strokeStyle=o.solid?'#fff1bc':'#8de2db';ctx.setLineDash(o.solid?[]:[4,3]);ctx.strokeRect(x,y,ow,oh);ctx.setLineDash([]);ctx.fillStyle='#f4ead9';ctx.fillText('#'+o.id+' '+C158.types[k]+(['door','switch'].includes(k)?'/'+o.channel:''),x+3,Math.max(39,y-6))}
 if(o.id===sel&&edit){ctx.lineWidth=2.5;ctx.strokeStyle='#ffad61';ctx.strokeRect(x-3,y-3,ow+6,oh+6)}
 }
 cfg.objects.filter(o=>o.type!=='player').forEach(obj);if(edit)cfg.objects.filter(o=>o.type==='player').forEach(obj);else obj({...s.p,type:'player',enabled:true});
 if(!edit){ctx.fillStyle='#0e1929c8';ctx.fillRect(8,36,250,46);ctx.fillStyle='#e2f0ff';ctx.fillText('收集 '+s.collected.length+'/'+cfg.objects.filter(o=>o.type==='core'&&o.enabled).length+' · '+s.state+' · '+s.time.toFixed(1)+'s',18,55);ctx.fillText(s.won?'出口已通过，暂停后可继续编辑':'A/D 移动 · Space 跳跃 · E 接通信号',18,73)}
}
