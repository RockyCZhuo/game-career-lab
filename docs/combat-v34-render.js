/* Canvas original art. Screen-space effects do not mutate simulation state. */
function cb34View(s,cfg){
 let z=Math.max(1,s.cam.z)*(1+(cfg.zoom?s.fx.zoom/.25*cfg.zoomAmount:0)),shake=cfg.shake&&s.fx.shakeMax?s.fx.shake/s.fx.shakeMax*cfg.shakePx*Math.min(1.4,s.fx.heavy||1):0,kick=cfg.kick?s.fx.kick/.18*cfg.kickPx:0;
 let dx=Math.sin(s.real*147)*shake-Math.cos(s.fx.angle)*kick,dy=Math.cos(s.real*173)*shake*.66-Math.sin(s.fx.angle)*kick;return {x:cb34W/2-s.cam.x*z+dx,y:cb34H/2-s.cam.y*z+dy,z}
}
function cb34WorldPoint(s,cfg,x,y){let v=cb34View(s,cfg);return {x:(x-v.x)/v.z,y:(y-v.y)/v.z}}
function cb34Circle(c,x,y,r,fill,stroke,width=1){c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function cb34Sector(c,x,y,r,ang,half,fill,stroke,width=1){
 c.beginPath();c.moveTo(x,y);c.arc(x,y,r,ang-half,ang+half);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function cb34Text(c,t,x,y,color='#d8e8f5',size=12,align='left'){c.font='600 '+size+'px system-ui, sans-serif';c.textAlign=align;c.fillStyle=color;c.fillText(String(t),x,y)}
function cb34Bar(c,x,y,w,h,now,max,color){c.fillStyle='#0a121d';c.fillRect(x,y,w,h);c.fillStyle=color;c.fillRect(x,y,w*cb34Clamp(now/max,0,1),h);c.strokeStyle='#587181';c.lineWidth=1;c.strokeRect(x,y,w,h)}
function cb34Robot(c,x,y,angle,color,kind='player',rx=1,ry=1,flash=false){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(rx,ry);c.shadowBlur=0;c.lineWidth=2;
 c.fillStyle=kind==='player'?'#102a3a':'#36252a';c.strokeStyle=color;c.beginPath();c.roundRect(-17,-15,33,30,6);c.fill();c.stroke();
 c.fillStyle=flash?'#fff6bf':color;c.fillRect(-9,-10,16,20);c.fillStyle='#102331';c.fillRect(-4,-6,8,12);
 c.fillStyle=kind==='shooter'?'#eac788':color;c.fillRect(14,-6,kind==='shooter'?17:10,12);c.fillStyle='#0d202b';c.fillRect(20,-2,7,4);
 c.fillStyle=color;c.fillRect(-14,-20,13,5);c.fillRect(-14,15,13,5);c.restore()
}
function cb34Draw(canvas,s,cfg){
 let c=canvas.getContext('2d');if(!c)return;const scale=canvas.width/cb34W;c.setTransform(scale,0,0,canvas.height/cb34H,0,0);c.clearRect(0,0,cb34W,cb34H);
 let grad=c.createLinearGradient(0,0,0,cb34H);grad.addColorStop(0,'#101d2c');grad.addColorStop(1,'#102635');c.fillStyle=grad;c.fillRect(0,0,cb34W,cb34H);
 let view=cb34View(s,cfg);c.save();c.translate(view.x,view.y);c.scale(view.z,view.z);c.fillStyle='#172c39';c.fillRect(20,48,cb34W-40,cb34H-72);
 c.lineWidth=1;c.strokeStyle='#29424f';for(let x=40;x<cb34W;x+=40){c.beginPath();c.moveTo(x,48);c.lineTo(x,cb34H-24);c.stroke()}for(let y=48;y<cb34H-23;y+=40){c.beginPath();c.moveTo(20,y);c.lineTo(cb34W-20,y);c.stroke()}
 c.strokeStyle='#5d7b88';c.lineWidth=2;c.strokeRect(20,48,cb34W-40,cb34H-72);c.setLineDash([9,9]);c.strokeStyle='#456273';c.beginPath();c.moveTo(480,48);c.lineTo(480,516);c.stroke();c.setLineDash([]);
 // Original arena markings, not copies of commercial game content.
 for(let [x,y] of [[52,72],[908,72],[52,485],[908,485]]){c.fillStyle='#f5a151';c.fillRect(x-13,y-3,26,6);c.fillRect(x-3,y-13,6,26)}
 if(s.mission==='hold'){cb34Circle(c,480,270,105,'#22534466','#62d6a6',3);cb34Circle(c,480,270,82,null,'#4b977b',1);cb34Text(c,'守点区域 · '+Math.min(12,s.stats.zone).toFixed(1)+'/12 s',480,265,'#b5f7d9',13,'center')}
 if(cfg.debug){
  let a=s.attack,angle=a?.angle??s.angle,arc=a?.arc??cb34Rad(cfg.arc),range=a?.reach??cfg.range,shape=a?.shape??cfg.shape;
  if(shape==='projectile'){c.strokeStyle='#e5bf6170';c.setLineDash([6,7]);c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x+Math.cos(angle)*cfg.bulletRange,s.y+Math.sin(angle)*cfg.bulletRange);c.stroke();c.setLineDash([])}
  else cb34Sector(c,s.x,s.y,range,angle,arc,'#d9aa4320','#f7c86b95',1.5);
  if(cfg.autoLock||s.lockId)cb34Sector(c,s.x,s.y,cfg.lockDist,s.angle,cb34Rad(cfg.lockAngle),null,'#5ccbd14f',1);
  for(let e of s.enemies){if(!e.dead){cb34Circle(c,e.x,e.y,cfg.hurtRadius,'#e48c9618','#ff8c9c',1.7);if(s.lockId===e.id||a?.target===e.id){cb34Circle(c,e.x,e.y,32,null,'#5bf0de',2.5);c.setLineDash([5,5]);c.strokeStyle='#5bf0de';c.beginPath();c.moveTo(s.x,s.y);c.lineTo(e.x,e.y);c.stroke();c.setLineDash([])}}}
  if(a?.lastTip&&a.shape!=='sector'&&a.shape!=='projectile'){cb34Circle(c,a.lastTip.x,a.lastTip.y,a.swordRadius,'#ffda7760','#fff4ae',2);if(a.lastSample&&a.shape==='sample')cb34Circle(c,a.lastSample.x,a.lastSample.y,a.swordRadius+2,null,'#72dfff',2);if(a.shape==='swept'&&a.lastSample){c.strokeStyle='#f9da92';c.lineWidth=3;c.beginPath();c.moveTo(a.lastSample.x,a.lastSample.y);c.lineTo(a.lastTip.x,a.lastTip.y);c.stroke()}}
 }
 // Telegraphs are actual attack state, not generic hit feedback.
 for(let e of s.enemies){if(e.dead||e.state!=='windup')continue;let kind=e.attackType,red=kind==='break',color=red?'#ff677c':kind==='ranged'?'#ffca6b':'#73c9ff',alpha=1-e.timer/(e.warnMax||1);
  if(kind==='ranged'){c.strokeStyle=color;c.lineWidth=3;c.setLineDash([10,8]);c.beginPath();c.moveTo(e.x,e.y);c.lineTo(e.x+Math.cos(e.attackDir)*cfg.bulletRange,e.y+Math.sin(e.attackDir)*cfg.bulletRange);c.stroke();c.setLineDash([])}else{cb34Sector(c,e.x,e.y,cfg.enemyReach*(e.kind==='flanker'?.9:1),e.attackDir,cb34Rad(red?40:70),red?'#ff485035':'#45a9fa24',color,2)}
  cb34Circle(c,e.x,e.y,36,null,color,2+alpha*3);cb34Text(c,red?'破防':kind==='ranged'?'射击':'攻击预警',e.x,e.y-61,color,12,'center');
 }
 for(let g of s.ghosts)if(cfg.afterimage){c.globalAlpha=.22*g.life/g.max;cb34Robot(c,g.x,g.y,g.angle,'#77e9f4','player');c.globalAlpha=1}
 if(cfg.trail){for(let t of s.trail){c.globalAlpha=cb34Clamp(t.life/t.max*cfg.trailOpacity*.2,0,1);c.strokeStyle=t.heavy?'#ffb56b':'#a2f4ff';c.lineWidth=t.heavy?13:8;c.beginPath();c.arc(t.x,t.y,t.range,t.tip.ang-.18,t.tip.ang+.18);c.stroke();c.globalAlpha=1}}
 // Enemy shells, HP and exact state.
 for(let e of s.enemies){if(e.dead&&!e.death)continue;let labels={dummy:'固定靶',moving:'移动靶',duelist:'近战护卫',flanker:'机动敌',shooter:'远程敌'},color=e.kind==='shooter'?'#f1c279':e.kind==='flanker'?'#c4a0ff':'#f0a08a',r=cfg.react?e.react/(cfg.reactDuration/1000):0,flash=cfg.flash&&e.flash>0;
  c.globalAlpha=e.dead?Math.max(.10,e.death/.5):1;cb34Circle(c,e.x+3,e.y+4,26,'#08131c70');cb34Robot(c,e.x,e.y,e.angle+(r?Math.sin(r*Math.PI)*cfg.reactPower:0),flash?'#fff2b0':color,e.kind,1+cfg.reactPower*r,1-cfg.reactPower*r,flash);
  if(e.stun>0){cb34Circle(c,e.x,e.y,27,null,'#ffde87',2);cb34Text(c,'硬直 '+Math.round(e.stun*1000)+'ms',e.x,e.y+43,'#ffe29b',11,'center')}
  if(!e.dead){cb34Bar(c,e.x-27,e.y-38,54,5,e.hp,e.max,color);cb34Text(c,labels[e.kind]+' '+e.hp,e.x,e.y-43,'#e5eaf1',11,'center');if(e.state==='recover')cb34Text(c,'恢复',e.x,e.y+35,'#a4efcf',10,'center')}
  c.globalAlpha=1;
 }
 // Player action and defense state.
 let inv=s.dodge&&s.dodge.age>=s.dodge.invStart&&s.dodge.age<s.dodge.invEnd,fr=s.freeze.ticks>0;
 if(inv)cb34Circle(c,s.x,s.y,28,null,'#9be8ff',3);if(s.keys.guard&&!s.attack&&!s.dodge&&!s.hurtStun){cb34Sector(c,s.x,s.y,36,s.angle,cb34Rad(cfg.guardAngle),'#5d95c52b','#7fc5ff',2)}
 cb34Circle(c,s.x+3,s.y+5,25,'#08131c88');cb34Robot(c,s.x,s.y,s.attack?.angle??s.angle,s.fx.hurt>0?'#ff9c93':'#66e3ef','player');
 if(s.attack){let a=s.attack,phase=a.age<a.wind?'前摇':a.age<a.wind+a.active?'生效':'后摇';if(cfg.anticipation){let theta=phase==='前摇'?a.angle-a.arc*.8:phase==='生效'?cb34Tip(s,a,(a.age-a.wind)/a.active).ang:a.angle+a.arc*.55;c.lineWidth=6;c.strokeStyle=phase==='生效'?'#fff1ac':'#b9e6ed';c.beginPath();c.moveTo(s.x+Math.cos(theta)*12,s.y+Math.sin(theta)*12);c.lineTo(s.x+Math.cos(theta)*47,s.y+Math.sin(theta)*47);c.stroke()}
  cb34Text(c,phase,s.x,s.y+42,phase==='生效'?'#ffe297':'#c8f8ff',12,'center')}
 if(s.dodge)cb34Text(c,inv?'闪避 · 无敌窗':'闪避 · 可受伤',s.x,s.y+42,inv?'#b2f4ff':'#e3e9ed',11,'center');
 if(s.hurtStun>0)cb34Text(c,'受击硬直',s.x,s.y+42,'#ffadab',11,'center');
 cb34Bar(c,s.x-28,s.y-35,56,5,s.hp,100,'#62e0d7');
 for(let p of s.projectiles){let col=p.owner==='player'?'#63eafc':'#ffad62';cb34Circle(c,p.x,p.y,p.r,col,'#fff1bb',1);c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.035,p.y-p.vy*.035);c.stroke()}
 for(let p of s.particles){if(p.kind==='spark'&&!cfg.sparks||p.kind==='death'&&!cfg.death)continue;c.globalAlpha=cb34Clamp(p.life/p.max,0,1);c.fillStyle=p.kind==='death'?'#e99467':'#ffda8c';c.fillRect(p.x,p.y,p.size,p.size);c.globalAlpha=1}
 for(let r of s.rings){if(r.kind==='hit'&&!cfg.sparks||r.kind==='death'&&!cfg.death||!['hit','death'].includes(r.kind)&&!cfg.guardFx)continue;let p=1-r.life/r.max;c.globalAlpha=cb34Clamp(r.life/r.max,0,1);cb34Circle(c,r.x,r.y,12+48*p,null,r.kind==='parry'?'#ffe798':r.kind==='guard'||r.kind==='evade'?'#74d6f7':'#ffbd64',2.5);c.globalAlpha=1}
 if(cfg.numbers)for(let n of s.numbers){c.globalAlpha=cb34Clamp(n.life/.25,0,1);cb34Text(c,'−'+n.value,n.x,n.y-(1-n.life/n.max)*36,n.heavy?'#ffd07f':'#fff7d2',n.heavy?22:16,'center');c.globalAlpha=1}
 c.restore();
 // Screen headers remain stable when world camera moves.
 c.fillStyle='#07131eeb';c.fillRect(0,0,cb34W,45);cb34Text(c,'PLAYER  /  维修战斗员',20,16,'#8fe8f4',11);cb34Bar(c,20,23,175,10,s.hp,100,'#5ce7dc');cb34Text(c,s.hp+'/100',202,32,'#d6f5f2',12);
 cb34Text(c,'STAMINA / 体力',286,16,'#ebc08b',11);cb34Bar(c,286,23,160,10,s.stamina,100,'#f3bd75');cb34Text(c,cfg.stamina?Math.floor(s.stamina):'无限',454,32,'#ffe0b0',12);
 let status=s.done?'训练达成':s.lost?'失败 · 重开':s.freeze.ticks>0?'命中停顿 '+s.freeze.ticks+'f':cfg.slow&&s.slow>0?'慢动作 ×'+cfg.slowScale:s.dodge?'闪避':s.attack?'出招':s.keys.guard?'格挡':'可行动';
 cb34Text(c,status,cb34W-20,29,s.done?'#92f2c3':s.lost?'#ffacac':'#ffd396',16,'right');if(s.combo>1)cb34Text(c,s.combo+' 连击',cb34W-30,80,'#ffd175',24,'right');
 if(s.done||s.lost){c.fillStyle='#07111bdc';c.fillRect(270,182,420,132);c.strokeStyle=s.done?'#5ddeaa':'#f09b92';c.lineWidth=2;c.strokeRect(270,182,420,132);cb34Text(c,s.done?'训练目标已完成':'耐久耗尽',480,235,s.done?'#a0f4d0':'#ffc1af',26,'center');cb34Text(c,'记录数据或使用同配置重开',480,275,'#cedde9',15,'center')}
}
function cb34Audio(){
 let ac=null,gain=null;return {unlock(){try{let A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!ac){ac=new A();gain=ac.createGain();gain.gain.value=.11;gain.connect(ac.destination)}if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}},
 play(cue,cfg){if(!ac||ac.state!=='running'||!cfg.sound||cfg.volume<=0)return;try{
  let modes={swing:[250,95,.12,'triangle',.18],hit:[125,48,.18,'triangle',.3],guard:[360,170,.12,'sine',.2],parry:[780,420,.17,'sine',.28],dash:[310,135,.1,'triangle',.16],hurt:[170,66,.15,'sine',.22],defeat:[180,58,.27,'triangle',.24],win:[480,850,.30,'sine',.17]},p=modes[cue.type]||modes.hit,n=ac.currentTime,material=cue.type==='hit'?{metal:[1.1,1.15,'triangle'],wood:[.85,.7,'sine'],soft:[.72,.54,'sine']}[cfg.material]||[1,1,'triangle']:[1,1,p[3]],pitch=(cue.type==='hit'?cfg.pitch:1)*material[0]/Math.max(1,Math.sqrt(cue.power)),o=ac.createOscillator(),v=ac.createGain();o.type=material[2];o.frequency.setValueAtTime(Math.max(18,p[0]*pitch),n);o.frequency.exponentialRampToValueAtTime(Math.max(18,p[1]*pitch),n+p[2]);v.gain.setValueAtTime(Math.min(.5,p[4]*cfg.volume*Math.sqrt(cue.power)*material[1]),n);v.gain.exponentialRampToValueAtTime(.001,n+p[2]);o.connect(v);v.connect(gain);o.start(n);o.stop(n+p[2]+.02)
 }catch{}},close(){try{ac?.close()}catch{}ac=null}}
}
