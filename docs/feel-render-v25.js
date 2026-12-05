/* Canvas art and audio: all original procedural artwork / synthesized tones. */
function gfRect(c,x,y,w,h,fill,r=0,stroke=null){c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5;c.stroke()}}
function gfCircle(c,x,y,r,fill,stroke=null,line=1){c.beginPath();c.arc(x,y,Math.max(.1,r),0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}}
function gfPoly(c,pts,fill,stroke=null,line=1){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}}
function gfText(c,x,y,value,color='#d6e4eb',size=14,align='left',weight=600){c.font=weight+' '+size+'px system-ui,"Microsoft YaHei",sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(String(value),x,y)}
function gfGradient(c,x1,y1,x2,y2,stops){let g=c.createLinearGradient(x1,y1,x2,y2);stops.forEach(([p,v])=>g.addColorStop(p,v));return g}
function gfDrawParticles(c,s){for(let p of s.particles){c.globalAlpha=gfClamp(p.life/p.max,0,1);let color=p.kind==='dust'?'#9cc6ce':p.kind==='debris'?'#a0c6d5':'#ffd383';if(p.kind==='spark'){c.strokeStyle=color;c.lineWidth=1.5+p.size/3;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.035,p.y-p.vy*.035);c.stroke()}else gfRect(c,p.x-p.size/2,p.y-p.size/2,p.size,p.size,color,1)}c.globalAlpha=1}
function gfDrawCourier(c,s,cfg){
 let walk=Math.min(1,Math.abs(s.vx)/270),a=s.ground?s.sim*19:0,scaleX=1,scaleY=1;if(cfg.squash){scaleX=1+s.land*1.5-s.jumpFx*.55;scaleY=1-s.land*1.2+s.jumpFx*.9}
 if(cfg.trail&&walk>.4){for(let i=4;i>0;i--){c.globalAlpha=.025*(5-i);gfRect(c,s.x-s.face*(15+i*12),s.y-46,30,42,'#79edd2',9)}c.globalAlpha=1}
 c.save();c.translate(s.x,s.y-1);c.scale(s.face*scaleX,scaleY);if(cfg.squash)c.rotate(s.face*walk*.07);
 gfCircle(c,0,-1,16,'#111a22');c.strokeStyle='#7795a3';c.lineWidth=5;c.lineCap='round';
 let step=cfg.squash?Math.sin(a)*8*walk:0;c.beginPath();c.moveTo(-9,-17);c.lineTo(-10+step,-4);c.moveTo(9,-17);c.lineTo(10-step,-4);c.stroke();
 gfRect(c,-15+step,-7,16,7,'#4b6676',2);gfRect(c,-1-step,-7,16,7,'#4b6676',2);
 gfRect(c,-15,-37,30,26,'#154857',8,'#79becc');gfRect(c,-12,-32,24,13,'#285968',5);
 gfRect(c,-20,-34,7,17,'#9f773b',3);gfRect(c,13,-33,8,17,'#d6a458',3);
 gfRect(c,-19,-58,38,24,'#efd4a0',8,'#fff1d0');gfRect(c,-12,-52,27,13,'#142631',4);gfRect(c,0,-49,10,5,'#98fdea',2);
 gfRect(c,-2,-65,4,8,'#9fb3b9',2);gfCircle(c,0,-65,3,'#7af1da');gfCircle(c,-2,-23,3,'#7ef5d9');
 c.restore()
}
function gfDrawMove(c,s,cfg){
 c.fillStyle=gfGradient(c,0,0,0,gfH,[[0,'#0e2535'],[.65,'#304d5b'],[1,'#102029']]);c.fillRect(0,0,gfW,gfH);
 gfCircle(c,720,88,54,'#d69b5f20','#daa66a45',2);
 // Distant port skyline, layered parallax. Visual setting only.
 for(let i=0;i<15;i++){let x=(i*155-s.cam*.2)%1500-130,w=65+(i%3)*18,h=55+(i*47)%128;gfRect(c,x,300-h,w,h,'#25404b');gfRect(c,x+12,292-h,5,h-8,'#385664');for(let j=0;j<3;j++)gfRect(c,x+22+j*12,310-h,5,6,'#9f936745',1)}
 for(let i=0;i<7;i++){let x=i*215-s.cam*.42-50;c.strokeStyle='#45616a';c.lineWidth=3;c.beginPath();c.moveTo(x,300);c.lineTo(x,155);c.lineTo(x+90,155);c.lineTo(x,180);c.stroke();c.beginPath();c.moveTo(x+82,155);c.lineTo(x+82,230);c.stroke()}
 c.fillStyle='#102029';c.fillRect(0,415,gfW,65);
 c.save();c.translate(-s.cam,0);
 for(let p of gfPlatforms){gfRect(c,p.a,p.y,p.b-p.a,86,'#182e37',0,'#42606b');gfRect(c,p.a,p.y-3,p.b-p.a,8,'#88a6a6',1);gfRect(c,p.a,p.y+5,p.b-p.a,5,'#415a65');for(let x=p.a+17;x<p.b-12;x+=44){gfRect(c,x,p.y+21,25,14,'#354b51',2,'#566a6b');gfRect(c,x,p.y+46,25,5,'#faab58',1)}gfRect(c,p.a,p.y+4,10,80,'#aa7546');gfRect(c,p.b-10,p.y+4,10,80,'#aa7546')}
 for(let i=0;i<gfChips.length;i++){let x=gfChips[i],y=362+Math.sin(s.sim*4+i)*3;if(s.chips[i])continue;gfCircle(c,x,y,17,'#ffe68c13','#efd28e65');gfPoly(c,[[x,y-13],[x+11,y],[x,y+13],[x-11,y]],'#ffcf66','#fff0bf',1.4);gfPoly(c,[[x,y-7],[x+6,y],[x,y+7],[x-6,y]],'#fff3b7');gfText(c,x,y-27,'0'+(i+1),'#f2d791',11,'center')}
 for(let i=0;i<gfPlatforms.length-1;i++){let a=gfPlatforms[i].b,b=gfPlatforms[i+1].a;gfText(c,(a+b)/2,446,'GAP '+(i+1),'#dc9d70',11,'center');gfRect(c,a+5,459,b-a-10,2,'#7a5545')}
 // Beacon checkpoint / exit is always visually identifiable.
 let ex=1883;gfRect(c,ex-25,290,50,104,'#233d49',7,'#7d9eaa');gfRect(c,ex-16,300,32,69,s.chips.every(Boolean)?'#6be6bd':'#4b616a',4);gfCircle(c,ex,281,8,s.chips.every(Boolean)?'#b2fbd4':'#cb9855');gfText(c,ex,273,'EXIT','#e9f4ed',12,'center');
 if(cfg.trail)gfDrawParticles(c,s);gfDrawCourier(c,s,cfg);c.restore();
 gfRect(c,20,17,235,48,'#071822d9',10,'#68818c55');gfText(c,34,29,'PORT RUN / 维修区','#aac1cb',10);gfText(c,34,48,'能源 '+s.stats.pickups+' / 5   ·   落坑 '+s.stats.fall,'#fcdfaa',17);
 // Progress map with exact same geography as main viewport.
 gfRect(c,590,20,288,38,'#0a1823d9',8,'#506c78');for(let p of gfPlatforms)gfRect(c,601+p.a/1940*266,40,(p.b-p.a)/1940*266,4,'#9bb1ad',2);gfCircle(c,601+s.x/1940*266,42,5,'#ffba66');gfText(c,869,31,'终点','#f0e0c3',10,'right');
 if(s.done){gfRect(c,260,140,380,135,'#132c2aef',14,'#8ce8be');gfText(c,450,177,'✓ 信标修复完成','#aaf4d6',28,'center',800);gfText(c,450,210,'用时 '+gfNum(s.real,2)+'s · '+s.stats.fall+' 次落坑','#f6e0ab',17,'center');gfText(c,450,244,'保存本轮 A/B 课堂记录','#d0e4e2',13,'center')}
}
function gfDrawRobot(c,x,y,angle,body,eye,pose=0,scale=1,flash=false){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,1);
 gfCircle(c,0,3,25,'#0b131c99');gfPoly(c,[[-19,-19],[8,-24],[25,-12],[26,12],[8,24],[-19,19]],flash?'#ffe8bc':body,'#0a2028',2);
 gfRect(c,-13,-15,23,30,flash?'#fff3d4':'#466370',7,'#83939b');
 gfCircle(c,8,0,12,flash?'#fffdf0':'#213641','#aabbb9');gfRect(c,8,-5,11,10,eye,3);
 gfRect(c,-9,-30,27,13,flash?'#ffedbb':'#b68b51',4,'#edc684');gfRect(c,-9,17,27,13,flash?'#ffedbb':'#b68b51',4,'#edc684');
 if(pose!==null){c.save();c.translate(9,19);c.rotate(pose);gfRect(c,0,-4,48,8,'#e2d2bc',2,'#fff0cb');gfPoly(c,[[48,-7],[61,0],[48,7]],'#fff0d7','#a4b3ad');gfRect(c,0,-9,6,18,'#a87b43',2);c.restore()}c.restore()
}
function gfDrawImpact(c,s,cfg){
 c.fillStyle=gfGradient(c,0,0,0,gfH,[[0,'#111e2b'],[1,'#1b303a']]);c.fillRect(0,0,gfW,gfH);c.save();
 let sh=cfg.shake?s.shake/.18*cfg.shakePx*(s.stats.last?.attack==='heavy'?1:0.66):0,k=cfg.kick?s.kick/.18*10:0,z=cfg.zoom?1+.05*s.zoom/.25:1;
 c.translate(gfW/2+Math.cos(s.real*115)*sh-Math.cos(s.hitAngle)*k,gfH/2+Math.sin(s.real*147)*sh-Math.sin(s.hitAngle)*k);c.scale(z,z);c.translate(-gfW/2,-gfH/2);
 gfRect(c,18,88,864,365,'#273d46',19,'#76909b');gfRect(c,28,99,844,343,'#1a2b35',13,'#3b5763');
 for(let x=60;x<870;x+=48){c.strokeStyle='#38505a66';c.lineWidth=1;c.beginPath();c.moveTo(x,101);c.lineTo(x,441);c.stroke()}for(let y=120;y<442;y+=44){c.strokeStyle='#38505a66';c.beginPath();c.moveTo(29,y);c.lineTo(872,y);c.stroke()}
 for(let x=40;x<870;x+=45)gfRect(c,x,89,24,6,'#a77348',1);gfCircle(c,450,272,150,null,'#63818b40',2);gfCircle(c,450,272,103,null,'#63818b40');gfText(c,450,272,'TRAINING BAY','#75939d25',28,'center',800);
 for(let e of s.enemies){if(e.dead){if(cfg.death&&e.death>0){gfCircle(c,e.x,e.y,25+(1-e.death/.5)*20,'#364d54','#f4d28c',2)}else {gfCircle(c,e.x,e.y,20,'#16252c','#42626b');gfText(c,e.x,e.y,'×','#637b81',18,'center')}continue}
 if(e.warn>0){let a=e.attackDir;c.beginPath();c.moveTo(e.x,e.y);c.arc(e.x,e.y,104,a-1.1,a+1.1);c.closePath();c.fillStyle='#f16d4745';c.fill();c.strokeStyle='#ff875c';c.stroke();gfText(c,e.x,e.y-56,'！预警','#ffa16e',13,'center',800)}
 let r=cfg.react?Math.sin(e.react*42)*e.react*1.6:0,scale=cfg.react?1-e.react*.8:1;gfDrawRobot(c,e.x,e.y,Math.atan2(s.y-e.y,s.x-e.x)+r,'#9d5962','#ff886e',null,scale,cfg.flash&&e.flash>0);
 gfRect(c,e.x-35,e.y-44,70,8,'#0b1720',4);gfRect(c,e.x-35,e.y-44,70*e.hp/e.max,8,'#ee886c',4);gfText(c,e.x,e.y-55,'T'+e.id+' '+e.hp+'/'+e.max,'#dfc1b3',11,'center')
 }
 let a=s.attack,d=a&&gfAttacks[a.key],heavy=a?.key==='heavy',phase=a?(a.age<d.wind?'wind':a.age<d.wind+d.active?'active':'recover'):'idle',pose=0;
 if(cfg.anticipation&&a){pose=phase==='wind'?-.9*(a.age/d.wind):phase==='active'?-1.1+2.3*(a.age-d.wind)/d.active:1.2*(1-(a.age-d.wind-d.active)/d.recover)}else if(a&&phase==='active')pose=.6;
 if(s.dodge>0){c.globalAlpha=.26;for(let i=1;i<=3;i++){gfCircle(c,s.x-Math.cos(s.dodgeAngle)*12*i,s.y-Math.sin(s.dodgeAngle)*12*i,21,'#92f0d0')};c.globalAlpha=1;gfCircle(c,s.x,s.y,28,null,'#7efbd7',2)}
 // Aim guide is persistent game-rule information, not a switchable hit effect.
 c.strokeStyle='#91d9d073';c.lineWidth=2;c.beginPath();c.moveTo(s.x+Math.cos(s.angle)*30,s.y+Math.sin(s.angle)*30);c.lineTo(s.x+Math.cos(s.angle)*60,s.y+Math.sin(s.angle)*60);c.stroke();
 gfDrawRobot(c,s.x,s.y,s.angle,'#52aea8','#afffeb',pose,1,false);
 if(a&&cfg.trail&&phase==='active'){let a0=a.angle,frac=gfClamp((a.age-d.wind)/d.active,0,1);c.beginPath();c.arc(s.x,s.y,d.range*.85,a0-1.35,a0-1.35+2.7*frac+.45);c.strokeStyle=heavy?'#ffd29b':'#a6ffe5';c.lineWidth=heavy?9:5;c.lineCap='round';c.stroke();c.beginPath();c.arc(s.x,s.y,d.range*.7,a0-1.25,a0-1.25+2.5*frac+.12);c.strokeStyle=heavy?'#ff9e5455':'#70e2d264';c.lineWidth=14;c.stroke()}
 for(let h of s.hitRing){if(h.kind==="death"?!cfg.death:!cfg.sparks)continue;let p=1-h.t/(h.heavy?.45:.28);gfCircle(c,h.x,h.y,12+Math.max(0,p)*37,null,h.heavy?'#ffc975':'#e7ffe8',Math.max(1,h.t*10))}
 if(cfg.sparks||cfg.death)gfDrawParticles(c,s);
 if(cfg.numbers)for(let n of s.numbers){c.globalAlpha=gfClamp(n.t/.3,0,1);gfText(c,n.x,n.y-(.73-n.t)*50,'−'+n.value,n.heavy?'#ffd28d':'#f0fff6',n.heavy?27:19,'center',900)}c.globalAlpha=1;
 c.restore();gfRect(c,20,14,250,55,'#0e1925e8',10,'#4e6e7b');gfText(c,33,25,s.mission==='training'?'FIXED TARGET / 固定靶':'LIVE COMBAT / 实战','#aac5ce',11);gfText(c,32,44,'耐久','#c9dae4',14);for(let i=0;i<5;i++)gfRect(c,91+i*30,38,24,13,i<s.hp?'#7ee8c4':'#2c454a',3);
 gfRect(c,614,14,266,55,'#0e1925e8',10,'#4e6e7b');gfText(c,628,25,'COMBO / 当前连击','#a8c1ce',11);gfText(c,628,45,'×'+s.combo+'    击破 '+s.stats.defeats+'/3','#ffd094',18);if(s.pause>0)gfText(c,450,29,'HIT STOP · '+Math.ceil(s.pause*1000)+'ms','#ffce87',15,'center',800);
 if(a){const p=gfClamp(a.age/(d.wind+d.active+d.recover),0,1);gfRect(c,330,44,240,9,'#233741',5);gfRect(c,330,44,240*p,9,phase==='active'?'#ffbc6e':'#72cfc0',5);gfText(c,450,67,phase==='wind'?'前摇':phase==='active'?'生效 / 判定':'后摇','#b9d6de',12,'center')}
 if(s.done||s.lost){gfRect(c,240,152,420,128,'#152330ef',15,s.done?'#80e8bd':'#ed8a68');gfText(c,450,188,s.done?'✓ 训练完成':'训练失败 · 可以重开',s.done?'#a6f5d2':'#f0ab88',26,'center',800);gfText(c,450,225,'命中 '+s.stats.hits+' / '+s.stats.attacks+'  ·  伤害 '+s.stats.damage,'#e0ebef',18,'center');gfText(c,450,253,'保存课堂记录或重开同条件对照','#c2d1da',13,'center')}
}
function gfDraw(canvas,mode,s,cfg){let c=canvas.getContext('2d');if(!c)return;let dp=canvas.width/gfW;c.setTransform(dp,0,0,dp,0,0);c.clearRect(0,0,gfW,gfH);if(mode==='move')gfDrawMove(c,s,cfg);else gfDrawImpact(c,s,cfg)}
function gfAudioBank(){let ac=null,master=null;return {unlock(){try{let C=window.AudioContext||window.webkitAudioContext;if(!C)return false;if(!ac){ac=new C();master=ac.createGain();master.gain.value=.17;master.connect(ac.destination)}if(ac.state==='suspended')ac.resume().catch(()=>{});return true}catch{return false}},play(type,power=1){if(!ac||ac.state!=='running')return;
 let presets={jump:[350,610,.135,'triangle',.18],land:[130,66,.12,'sine',.21],chip:[660,1010,.15,'sine',.23],fail:[160,60,.18,'triangle',.12],win:[440,880,.35,'sine',.2],dash:[260,100,.1,'triangle',.12],swing:[250,80,.13,'triangle',.13],hit:[110,44,.18,'triangle',.30],hurt:[160,70,.16,'sine',.20]},p=presets[type]||presets.land,now=ac.currentTime;
 try{let o=ac.createOscillator(),g=ac.createGain();o.type=p[3];o.frequency.setValueAtTime(p[0]/(power===2?1.3:1),now);o.frequency.exponentialRampToValueAtTime(p[1],now+p[2]);g.gain.setValueAtTime(p[4]*(power===2?1.45:1),now);g.gain.exponentialRampToValueAtTime(.001,now+p[2]);o.connect(g);g.connect(master);o.start(now);o.stop(now+p[2]+.02);if(type==='hit'||type==='swing'){let len=ac.sampleRate*(type==='hit'?.095:.06)|0,b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)**2;let src=ac.createBufferSource(),noise=ac.createGain(),filter=ac.createBiquadFilter();src.buffer=b;filter.type='lowpass';filter.frequency.value=type==='hit'?(power===2?800:1800):2800;noise.gain.value=type==='hit'?.22:.10;src.connect(filter);filter.connect(noise);noise.connect(master);src.start(now)}}catch{}
 },close(){try{ac?.close()}catch{}ac=null}}}
