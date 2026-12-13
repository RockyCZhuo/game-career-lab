/* V163 — original perspective thumbnail editor. */
const S163={types:{tower:'塔楼',gate:'门廊',house:'屋舍',pillar:'立柱',tree:'树木',rock:'岩块',hill:'远山'},dims:{tower:[2,6,2],gate:[4,4,1],house:[3,3,3],pillar:[.8,4,.8],tree:[2,4,2],rock:[2,1.5,1.8],hill:[8,5,5]},themes:{dawn:['#c98d72','#efd6aa','#9b9180','#d8b6a0','#4f565d','#876c57','#e7b15c'],mist:['#6a8c9d','#b9d4d5','#6d8c83','#a2c5c8','#344b58','#6c8e82','#e0bf8f'],night:['#242b4d','#65718f','#4f5a68','#687c9e','#273144','#526779','#e9b96f']}};
const s163Copy=o=>JSON.parse(JSON.stringify(o)),s163Clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),s163Rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),s163Hex=a=>'#'+a.map(x=>Math.round(s163Clamp(x,0,255)).toString(16).padStart(2,'0')).join(''),s163Mix=(a,b,t)=>s163Hex(s163Rgb(a).map((x,i)=>x*(1-t)+s163Rgb(b)[i]*t));
function s163Object(id,type,x,z){let [w,h,d]=S163.dims[type];return {id,type,x,z,w,h,d,y:0,rot:0,color:''}}
function s163Preset(k='gate'){let objects=[],add=(type,x,z,scale=1)=>{let o=s163Object(objects.length+1,type,x,z);for(let a of ['w','h','d'])o[a]*=scale;objects.push(o)};
 add('hill',-6,24,1.6);add('hill',7,26,1.4);
 if(k==='gate'){add('tower',-2,16,1.2);add('gate',3,12,1.25);add('house',-6,12);add('house',7,17,1.2);add('pillar',-4,8,1.2);add('tree',-7,5,1.3);add('tree',8,7,1.1);add('rock',5,4)}
 if(k==='ruin'){add('gate',0,15,1.6);add('pillar',-4,11,1.6);add('pillar',5,13);add('rock',-6,4,1.7);add('rock',7,8,1.6);add('tree',7,17,1.3)}
 if(k==='village'){add('tower',4,18);add('house',-4,13,1.6);add('house',2,11,1.1);add('tree',-7,6,1.3);add('tree',7,8,1.2);add('rock',-2,5)}
 return {objects,nextId:objects.length+1,focus:k==='ruin'?3:4,theme:k==='ruin'?'mist':k==='village'?'night':'dawn',yaw:0,pitch:-2,eye:2.4,lens:40,distance:5,fog:.7,light:45,contrast:.85,grid:false,thirds:true,perspective:false,view:'color',path:true}}
function s163Project(c,W,H){let yaw=c.yaw*Math.PI/180,pitch=c.pitch*Math.PI/180,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),f=W*c.lens/52;return (x,y,z)=>{let zz=z+c.distance,xx=x*cy-zz*sy,rr=x*sy+zz*cy,dy=y-c.eye,Y=dy*cp-rr*sp,Z=dy*sp+rr*cp;return Z<.4?null:[W/2+xx*f/Z,H/2-Y*f/Z,Z]}}
function s163Parts(o){let w=o.w,h=o.h,d=o.d;let b=(x,y,z,W,H,D,shape='box')=>({shape,x,y,z,w:W,h:H,d:D});if(o.type==='gate')return[b(-w*.42,0,0,w*.16,h,d),b(w*.42,0,0,w*.16,h,d),b(0,h*.78,0,w*.84,h*.22,d)];if(o.type==='house'||o.type==='tower'){let n=o.type==='house'?.7:.85;return[b(0,0,0,w,h*n,d),b(0,h*n,0,w*1.12,h*(1-n),d*1.12,'pyramid')]}if(o.type==='tree')return[b(0,0,0,w*.12,h*.75,d*.12),b(0,h*.2,0,w,h*.8,d,'pyramid'),b(0,h*.43,0,w*.72,h*.57,d*.72,'pyramid')];return[b(0,0,0,w,h,d,['rock','hill'].includes(o.type)?'pyramid':'box')]}
function s163Mesh(p){let x=p.x,z=p.z,y=p.y,w=p.w/2,d=p.d/2,h=p.h;let v=[[x-w,y,z-d],[x+w,y,z-d],[x+w,y,z+d],[x-w,y,z+d]];if(p.shape==='pyramid'){v.push([x,y+h,z]);return {v,faces:[[0,1,4],[1,2,4],[2,3,4],[3,0,4],[0,3,2,1]]}}v.push([x-w,y+h,z-d],[x+w,y+h,z-d],[x+w,y+h,z+d],[x-w,y+h,z+d]);return {v,faces:[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7],[0,3,2,1]]}}
function s163Value(hex){let [r,g,b]=s163Rgb(hex);return Math.round(.2126*r+.7152*g+.0722*b)}
function s163Mode(col,mode){let v=s163Value(col);if(mode==='gray')return s163Hex([v,v,v]);if(mode==='three'){v=v<90?48:v<165?125:210;return s163Hex([v,v,v])}return col}
function s163Draw(ctx,c,selected){const W=ctx.canvas.width,H=ctx.canvas.height,p=s163Project(c,W,H),[sky,horizon,ground,fog,shadow,main,accent]=S163.themes[c.theme],vp=p(0,c.eye,10000),hy=vp?vp[1]:H/2,color=k=>s163Mode(k,c.view),grad=ctx.createLinearGradient(0,0,0,H);grad.addColorStop(0,color(sky));grad.addColorStop(s163Clamp(hy/H,.1,.9),color(horizon));grad.addColorStop(1,color(ground));ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);ctx.fillStyle=color(ground);ctx.fillRect(0,s163Clamp(hy,0,H),W,H);
 const poly=(points,col,stroke)=>{if(points.some(x=>!x))return;ctx.beginPath();points.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();ctx.fillStyle=color(col);ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}};
 if(c.path)poly([p(-2,0,0),p(2,0,0),p(1.1,0,29),p(-.5,0,29)],s163Mix(ground,horizon,.26));
 if(c.grid){ctx.strokeStyle='#e5f2f055';for(let x=-14;x<=14;x+=2){let a=p(x,0,0),b=p(x,0,30);if(a&&b){ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}}}
 let faces=[],focusPoints=[],selPoints=[];for(let o of c.objects){let r=o.rot*Math.PI/180,cs=Math.cos(r),sn=Math.sin(r),base=o.color||(o.id===c.focus?accent:o.type==='hill'?s163Mix(main,fog,.45):o.type==='tree'?s163Mix(main,shadow,.25):main),depthFog=s163Clamp((o.z-2)/29,0,1);
 for(let part of s163Parts(o)){let m=s163Mesh(part),pts=m.v.map(([x,y,z])=>p(o.x+x*cs+z*sn,o.y+y,o.z-x*sn+z*cs));if(o.id===c.focus)focusPoints.push(...pts.filter(Boolean));if(o.id===selected)selPoints.push(...pts.filter(Boolean));for(let [i,ix] of m.faces.entries()){let ps=ix.map(k=>pts[k]);if(ps.some(x=>!x))continue;let depth=ps.reduce((n,q)=>n+q[2],0)/ps.length,shade=i===4?.92:.45+.45*(.5+.5*Math.cos((i*90+c.light)*Math.PI/180));let col=s163Mix(s163Mix(shadow,base,s163Clamp(shade*c.contrast+(1-c.contrast)*.75,0,1)),fog,c.fog*depthFog*.85);faces.push({ps,depth,col,id:o.id})}}}
 faces.sort((a,b)=>b.depth-a.depth);for(let f of faces)poly(f.ps,f.col,c.view==='line'?'#e2dbbe80':null);
 let bbox=a=>a.length?[Math.min(...a.map(v=>v[0])),Math.min(...a.map(v=>v[1])),Math.max(...a.map(v=>v[0])),Math.max(...a.map(v=>v[1]))]:null,b=bbox(focusPoints),sel=bbox(selPoints);
 if(c.thirds){ctx.strokeStyle='#f8e8c99a';ctx.setLineDash([5,5]);for(let x of [W/3,W*2/3]){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y of [H/3,H*2/3]){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}ctx.setLineDash([])}
 if(c.perspective&&vp){ctx.strokeStyle='#7cdbefa0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,hy);ctx.lineTo(W,hy);ctx.stroke();for(let x of [0,W/4,W*3/4,W]){ctx.beginPath();ctx.moveTo(vp[0],vp[1]);ctx.lineTo(x,H);ctx.stroke()}ctx.fillStyle='#a0ebff';ctx.font='14px system-ui';ctx.fillText('消失点',vp[0]+8,vp[1]-9);ctx.lineWidth=1}
 if(b&&c.thirds){ctx.strokeStyle='#ffd77c';ctx.lineWidth=2;ctx.strokeRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);ctx.fillStyle='#ffdf9a';ctx.font='14px system-ui';ctx.fillText('焦点',b[0]+5,b[1]-8);ctx.lineWidth=1}
 if(sel&&selected!==c.focus&&c.thirds){ctx.strokeStyle='#cfecf0aa';ctx.setLineDash([3,4]);ctx.strokeRect(sel[0],sel[1],sel[2]-sel[0],sel[3]-sel[1]);ctx.setLineDash([])}
 let center=b?[(b[0]+b[2])/2,(b[1]+b[3])/2]:null,coverage=b?Math.max(0,Math.min(W,b[2])-Math.max(0,b[0]))*Math.max(0,Math.min(H,b[3])-Math.max(0,b[1]))/(W*H):0;
 // Count the projected silhouette once without occluders, then with the same painter order used in the drawing.
 let visible=null,pixels=0,alone=0;
 if(typeof document!=='undefined'&&coverage){
  let canvas=document.createElement('canvas');canvas.width=360;canvas.height=Math.round(H*360/W);let a=canvas.getContext('2d',{willReadFrequently:true});
  if(a){
   a.scale(canvas.width/W,canvas.height/H);
   const count=only=>{a.clearRect(0,0,W,H);
    for(let f of faces){if(only&&f.id!==c.focus)continue;
     a.fillStyle=f.id===c.focus?'#ffffff':'#000000';a.beginPath();f.ps.forEach(([x,y],i)=>i?a.lineTo(x,y):a.moveTo(x,y));a.closePath();a.fill()
    }
    let d=a.getImageData(0,0,canvas.width,canvas.height).data,n=0;for(let i=0;i<d.length;i+=4)if(d[i]>127&&d[i+3]>127)n++;return n
   };
   alone=count(true);pixels=count(false);if(alone)visible=Math.min(100,Math.round(100*pixels/alone))
  }
  canvas.width=0
 }
 return {visible,alone,pixels,inFrame:!!coverage,horizon:Math.round(hy/H*100),coverage:Math.round(coverage*1000)/10,focal:center?center.map((v,i)=>Math.round(v/(i?H:W)*100)):null,layers:[c.objects.filter(o=>o.z<9).length,c.objects.filter(o=>o.z>=9&&o.z<19).length,c.objects.filter(o=>o.z>=19).length]}}
function s163Plan(ctx,c,selected){let W=ctx.canvas.width,H=ctx.canvas.height,sx=x=>(x+14)*W/28,sy=z=>H-z*H/30;ctx.clearRect(0,0,W,H);ctx.fillStyle='#192c35';ctx.fillRect(0,0,W,H);for(let [z0,z1,col] of [[0,9,'#344957'],[9,19,'#456167'],[19,30,'#526a72']]){ctx.fillStyle=col;ctx.fillRect(0,sy(z1),W,sy(z0)-sy(z1))}ctx.strokeStyle='#bdd4d52d';for(let x=-14;x<=14;x+=2){ctx.beginPath();ctx.moveTo(sx(x),0);ctx.lineTo(sx(x),H);ctx.stroke()}for(let o of c.objects){ctx.fillStyle=o.color||S163.themes[c.theme][5];ctx.fillRect(sx(o.x-o.w/2),sy(o.z+o.d/2),o.w*W/28,o.d*H/30);ctx.strokeStyle=o.id===c.focus?'#ffd378':o.id===selected?'#d3f4ff':'#d5dddd88';ctx.strokeRect(sx(o.x-o.w/2),sy(o.z+o.d/2),o.w*W/28,o.d*H/30);ctx.fillStyle='#fff4e4';ctx.font='11px system-ui';ctx.fillText('#'+o.id,sx(o.x)-7,sy(o.z)+4)}ctx.fillStyle='#f7b878';ctx.font='12px system-ui';ctx.fillText('▲ 相机',sx(0)-20,H-5)}
