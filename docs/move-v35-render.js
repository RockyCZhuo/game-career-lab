/* Original movement-stage imagery and instrumentation. */
function mv35Text(g,t,x,y,color='#e2f5ff',size=12,align='left'){g.font='600 '+size+'px system-ui,sans-serif';g.textAlign=align;g.fillStyle=color;g.fillText(String(t),x,y)}
function mv35RoundRect(g,x,y,w,h,r,fill,stroke){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=1.5;g.stroke()}}
function mv35Robot(g,x,y,c,face,vx,vy,land,ghost=false){
 let baseW=29,baseH=36,p=c.squash&&!ghost?c.squashPower:0,fall=vy>70,rise=vy<-70,scaleX=1+(land?p*land:rise?-p*.5:0),scaleY=1+(land?-p*land:rise?p*.65:0),tilt=c.squash&&!ghost?mv35Clamp(vx/1000,-.28,.28)*p*2:0;
 g.save();g.translate(x,y);g.rotate(tilt);g.scale(scaleX,scaleY);g.translate(-baseW/2,-baseH);
 mv35RoundRect(g,0,0,baseW,baseH,7,'#183843','#7ceaf1');mv35RoundRect(g,5,5,baseW-10,15,4,'#79e0e2','#b9ffff');g.fillStyle='#10242f';g.fillRect(face>0?baseW-11:7,10,5,5);g.fillStyle='#f6bf70';g.fillRect(baseW/2-3,24,6,6);
 g.fillStyle='#d3eef3';g.fillRect(3,baseH-3,9,4);g.fillRect(baseW-12,baseH-3,9,4);g.restore()
}
function mv35Gem(g,p,selected=false){g.save();g.translate(p.x,p.y);g.rotate(Math.PI/4);g.fillStyle=selected?'#425c5b':'#ffd174';g.strokeStyle=selected?'#7fac97':'#fff1ba';g.lineWidth=2;g.fillRect(-9,-9,18,18);g.strokeRect(-9,-9,18,18);g.fillStyle='#ffedbd';g.fillRect(-4,-4,8,8);g.restore()}
function mv35View(s,c){let sh=c.landingShake&&s.shakeMax?s.shake/s.shakeMax*c.shakePx:0;return {z:s.cam.z,x:mv35W/2-s.cam.x*s.cam.z+Math.sin(s.t*170)*sh,y:mv35H/2-s.cam.y*s.cam.z+Math.cos(s.t*151)*sh*.65}}
function mv35Draw(canvas,s,c){
 let g=canvas.getContext('2d');if(!g)return;g.setTransform(canvas.width/mv35W,0,0,canvas.height/mv35H,0,0);g.clearRect(0,0,mv35W,mv35H);
 let sky=g.createLinearGradient(0,0,0,mv35H);sky.addColorStop(0,'#101d32');sky.addColorStop(.72,'#28566c');sky.addColorStop(1,'#162d43');g.fillStyle=sky;g.fillRect(0,0,mv35W,mv35H);
 const m=mv35Map(s.map),view=mv35View(s,c);
 // Distant original industrial silhouettes, purely illustrative.
 g.globalAlpha=.35;for(let i=-1;i<10;i++){let x=i*155-(s.cam.x*.13)%155;g.fillStyle='#1a3149';g.fillRect(x,218+(i%3)*34,95,300);g.strokeStyle='#608194';g.lineWidth=2;g.strokeRect(x+30,218+(i%3)*34,3,95);for(let k=0;k<3;k++){g.fillStyle='#8ba9a8';g.fillRect(x+15+k*22,277+(i%3)*34,10,10)}}g.globalAlpha=1;
 g.save();g.translate(view.x,view.y);g.scale(view.z,view.z);
 // Grid on the physical playfield: 40 px divisions.
 g.strokeStyle='#9fc0cb17';g.lineWidth=.8;
 let fromX=Math.max(0,Math.floor((-view.x/view.z)/40)*40),toX=Math.min(m.width,(-view.x+mv35W)/view.z+40);
 for(let x=fromX;x<=toX;x+=40){g.beginPath();g.moveTo(x,75);g.lineTo(x,mv35H+60);g.stroke()}for(let y=80;y<=560;y+=40){g.beginPath();g.moveTo(fromX,y);g.lineTo(toX,y);g.stroke()}
 // Reference arrow and pit guides.
 g.fillStyle='#102432';g.fillRect(0,514,m.width,130);
 for(let x=fromX;x<toX;x+=24){g.fillStyle=x%48===0?'#e2a356':'#173748';g.fillRect(x,523,13,5)}
 for(let p of s.platforms){if(p.x+p.w<fromX-100||p.x>toX+100)continue;let moving=!!p.motion;g.fillStyle=p.type==='oneway'?'#386979':moving?'#315d71':'#233849';g.fillRect(p.x,p.y,p.w,p.h);g.strokeStyle=p.type==='oneway'?'#8be3c4':'#7db5c6';g.lineWidth=2;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+p.w,p.y);g.stroke();
  if(p.type==='solid'){g.fillStyle='#315266';g.fillRect(p.x,p.y+5,p.w,12);g.strokeStyle='#49708555';for(let x=p.x+30;x<p.x+p.w;x+=55){g.beginPath();g.moveTo(x,p.y+18);g.lineTo(x,Math.min(p.y+p.h,540));g.stroke()}}else{g.fillStyle='#a6dec4';for(let x=p.x+5;x<p.x+p.w-6;x+=25)g.fillRect(x,p.y+6,13,2);}
  if(moving){let y=p.motion.axis==='x'?p.y+25:p.baseY;g.setLineDash([5,6]);g.strokeStyle='#ffc97f80';g.lineWidth=1.5;g.beginPath();if(p.motion.axis==='x'){g.moveTo(p.baseX-p.motion.amp,y);g.lineTo(p.baseX+p.w+p.motion.amp,y)}else{g.moveTo(p.x+p.w+15,y-p.motion.amp);g.lineTo(p.x+p.w+15,y+p.motion.amp)}g.stroke();g.setLineDash([]);mv35Text(g,'移动平台',p.x+p.w/2,p.y+34,'#a9d4df',10,'center')}
  if(c.debug){g.strokeStyle=p.type==='oneway'?'#6cf0af99':'#83d8ff66';g.lineWidth=1;g.strokeRect(p.x,p.y,p.w,p.type==='oneway'?p.h:Math.min(p.h,540-p.y));}
 }
 for(let [i,z] of (m.zones||[]).entries()){g.fillStyle=s.zones[i]?'#559a79aa':'#315d45b0';g.fillRect(z.a,z.y-8,z.b-z.a,8);g.strokeStyle=s.zones[i]?'#bcffcc':'#70e7a2';g.lineWidth=2;g.strokeRect(z.a,z.y-78,z.b-z.a,78);mv35Text(g,'停车区 '+(i+1)+(s.zones[i]?' ✓':''),(z.a+z.b)/2,z.y-88,'#b8fbcf',11,'center');if(s.zoneIndex===i&&s.zoneHold>0){g.fillStyle='#80e3a6';g.fillRect(z.a,z.y-6,(z.b-z.a)*Math.min(1,s.zoneHold/.4),6)}}
 if(m.exit){let p=m.exit;g.fillStyle='#245a55aa';g.fillRect(p.a,p.y-8,p.b-p.a,8);g.strokeStyle=s.chips.every(Boolean)?'#93f6b0':'#6fa7a9';g.lineWidth=2;g.strokeRect(p.a,p.y-86,p.b-p.a,86);mv35Text(g,s.chips.every(Boolean)?'出口 · 停稳':'出口 · 先收集芯片',(p.a+p.b)/2,p.y-97,'#bcebd1',12,'center')}
 m.chips.forEach((q,i)=>{let p=mv35ChipPosition(s,q);if(!s.chips[i]){mv35Gem(g,p);mv35Text(g,i+1,p.x,p.y-17,'#ffe3a0',10,'center')}});
 // Theoretical reference, never changes the physics or confirms reachable landing.
 if(c.trajectory&&s.ground){let q=mv35Physics(c),speed=(Math.abs(s.vx)>5?Math.abs(s.vx):c.speed)*s.face,duration=q.theoryApex*2;g.setLineDash([4,5]);g.strokeStyle='#ffd77daa';g.lineWidth=1.8;g.beginPath();for(let i=0;i<=48;i++){let t=duration*i/48,x=s.x+speed*t,y=s.y-q.jumpSpeed*t+q.gravity*t*t*.5;if(!i)g.moveTo(x,y);else g.lineTo(x,y)}g.stroke();g.setLineDash([]);mv35Text(g,'恒重力基线',s.x+speed*q.theoryApex,s.y-q.theoryHeight-16,'#f9d78f',10,'center')}
 if(c.debug&&s.trace.length>1){g.strokeStyle='#98e5e888';g.lineWidth=1.5;g.beginPath();for(let i=0;i<s.trace.length;i++){let p=s.trace[i];if(!i||Math.abs(p.x-s.trace[i-1].x)>70)g.moveTo(p.x,p.y);else g.lineTo(p.x,p.y)}g.stroke()}
 if(c.trail){for(let q of s.ghosts){g.globalAlpha=.28*q.life/q.max;mv35Robot(g,q.x,q.y,c,q.face,0,0,0,true);g.globalAlpha=1}}
 if(c.dust){for(let p of s.particles){g.globalAlpha=mv35Clamp(p.life/p.max,0,1);g.fillStyle=p.kind==='chip'?'#ffd985':'#c4e4db';g.fillRect(p.x,p.y,p.size,p.size);g.globalAlpha=1}}
 let land=s.landFx/Math.max(.001,c.squashTime/1000);mv35Robot(g,s.x,s.y,c,s.face,s.vx,s.vy,land);
 if(c.debug){g.strokeStyle='#8df2f5';g.lineWidth=1;g.strokeRect(s.x-c.width/2,s.y-c.height,c.width,c.height);g.strokeStyle='#fece72';g.beginPath();g.moveTo(s.x-c.width/2,s.y+1);g.lineTo(s.x+c.width/2,s.y+1);g.stroke();if(s.coyote>0&&!s.ground){g.strokeStyle='#ffd17b';g.setLineDash([3,3]);g.strokeRect(s.x-c.width/2-4,s.y-c.height-4,c.width+8,c.height+8);g.setLineDash([])}}
 if(s.dash)mv35Text(g,'冲刺',s.x,s.y-c.height-11,'#ffd38f',12,'center');else if(s.sliding)mv35Text(g,'墙面滑落',s.x,s.y-c.height-11,'#b1dfef',11,'center');
 if(c.debug){let cp=s.check;g.fillStyle='#85e6b4';g.fillRect(cp.x-2,cp.y-13,4,13);g.beginPath();g.moveTo(cp.x,cp.y-13);g.lineTo(cp.x+14,cp.y-13);g.lineTo(cp.x,cp.y-22);g.closePath();g.fill()}
 g.restore();
 // Screen-space HUD is unaffected by camera shake or world transforms.
 g.fillStyle='#081726e8';g.fillRect(0,0,mv35W,53);mv35Text(g,'MOTION LAB / '+m.name,14,17,'#94e6e7',12);
 let goal=m.zones.length?s.stats.zoneStops+'/'+m.zones.length+' 停车区':s.stats.pickups+'/'+s.chips.length+' 芯片';mv35Text(g,goal,14,38,'#ffe1a3',13);mv35Text(g,'vx '+Math.round(s.vx)+' px/s  ·  vy '+Math.round(s.vy),320,24,'#cbecf5',13);
 let phase=s.ground?'地面':s.dash?'冲刺':s.sliding?'墙面滑落':s.vy<0?'上升':'下降';mv35Text(g,phase+(s.done?' · 完成':''),mv35W-18,25,s.done?'#a7edbd':'#ffe0a8',14,'right');
 g.fillStyle='#2b5064';g.fillRect(320,36,400,5);g.fillStyle='#85dfc2';g.fillRect(320,36,400*mv35Clamp(s.x/m.width,0,1),5);
 if(s.done){mv35RoundRect(g,264,186,432,126,10,'#0b1927ed','#8df2b8');mv35Text(g,'试验完成！',480,232,'#b5f7ca',28,'center');mv35Text(g,'记录结果，再调整一个变量重新试验。',480,273,'#e5eff4',14,'center')}
}
function mv35Graph(canvas,s){
 let g=canvas.getContext('2d');if(!g)return;const w=canvas.width,h=canvas.height;g.clearRect(0,0,w,h);g.fillStyle='#132337';g.fillRect(0,0,w,h);
 const l=45,r=w-12,t=14,b=h-24,mid=(t+b)/2,scale=(b-t)/2/Math.max(1000,...s.trace.map(p=>Math.abs(p.vy)),...s.trace.map(p=>Math.abs(p.vx)));
 g.strokeStyle='#385773';g.lineWidth=1;for(let i=0;i<=4;i++){let y=t+(b-t)*i/4;g.beginPath();g.moveTo(l,y);g.lineTo(r,y);g.stroke()}g.strokeStyle='#677f8d';g.beginPath();g.moveTo(l,mid);g.lineTo(r,mid);g.stroke();
 let n=Math.max(1,s.trace.length-1),trace=s.trace;
 for(let [key,color] of [['vx','#8fecd6'],['vy','#ffc477']]){g.strokeStyle=color;g.lineWidth=1.8;g.beginPath();trace.forEach((p,i)=>{let x=l+(r-l)*i/n,y=mid-p[key]*scale;if(i)g.lineTo(x,y);else g.moveTo(x,y)});g.stroke()}
 mv35Text(g,'+速度',5,18,'#a3beda',10);mv35Text(g,'0',13,mid+3,'#a3beda',10);mv35Text(g,'−速度',5,b,'#a3beda',10);mv35Text(g,'最近 '+(trace.length?Math.round((trace.at(-1).t-trace[0].t)*10)/10:0)+' 秒',l,h-7,'#bdcede',10);mv35Text(g,'vx 水平',r-70,h-7,'#8fecd6',10,'right');mv35Text(g,'vy 竖向',r,h-7,'#ffc477',10,'right')
}
function mv35Audio(){let ac=null,master=null;return {unlock(){try{let A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!ac){ac=new A();master=ac.createGain();master.gain.value=.12;master.connect(ac.destination)}if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}},
 play(cue,c){if(!ac||ac.state!=='running'||!c.audio||!c.volume)return;try{let p=({jump:[390,690,.125,'triangle'],land:[120,60,.12,'sine'],chip:[750,1100,.17,'sine'],dash:[290,125,.15,'triangle'],fail:[165,48,.2,'triangle'],win:[500,880,.28,'sine']})[cue.type]||[300,200,.12,'sine'],o=ac.createOscillator(),v=ac.createGain(),time=ac.currentTime;o.type=p[3];o.frequency.setValueAtTime(p[0]*c.pitch,time);o.frequency.exponentialRampToValueAtTime(Math.max(20,p[1]*c.pitch),time+p[2]);v.gain.setValueAtTime(Math.min(.42,c.volume*.28*cue.power),time);v.gain.exponentialRampToValueAtTime(.001,time+p[2]);o.connect(v);v.connect(master);o.start(time);o.stop(time+p[2]+.02)}catch{}},
 close(){try{ac?.close()}catch{}ac=null}}}
