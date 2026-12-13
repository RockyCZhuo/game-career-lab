/* V160: modular kit, geometry preview and grid assembly. One unit = 1 m. */
const M160={size:12,types:{floor:'地板',wall:'墙体',door:'门框',window:'窗框',column:'立柱',stair:'台阶',roof:'屋顶',rail:'起柱栏段',post:'收尾柱'},colors:{rail:'#ec9859',post:'#88d1c3',floor:'#82928e',wall:'#bb8361',door:'#d6a96d',window:'#7eb4ca',column:'#8b8faa',stair:'#b59c78',roof:'#c36f55'},dims:{rail:[1,1,.08],post:[.08,1,.08],floor:[2,.2,2],wall:[2,2.5,.25],door:[2,2.5,.25],window:[2,2.5,.25],column:[.5,2.5,.5],stair:[2,1,2],roof:[2,.25,2]}};
const m160Copy=x=>JSON.parse(JSON.stringify(x)),m160Clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function m160Asset(type,id){let [w,h,d]=M160.dims[type];return {id,type,name:M160.types[type]+'-'+id,w,h,d,color:M160.colors[type],pivot:'corner',lod:0,collider:true}}
function m160Parts(a){let {w,h,d}=a;let p=(x,y,z,W,H,D)=>({x,y,z,w:W,h:H,d:D});if(a.type==='rail'||a.type==='post'){
 let head=p(-d/2,0,0,d,h,d),beam=z=>p(d/2,z,d*.125,w-d,.06,d*.75);
 return a.type==='post'?[head]:[head,beam(h-.06),beam(.46*h)]
 }if(a.type==='door')return [p(0,0,0,w*.18,h,d),p(w*.82,0,0,w*.18,h,d),p(w*.18,h*.8,0,w*.64,h*.2,d)];
 if(a.type==='window')return [p(0,0,0,w*.17,h,d),p(w*.83,0,0,w*.17,h,d),p(w*.17,0,0,w*.66,h*.36,d),p(w*.17,h*.78,0,w*.66,h*.22,d)];if(a.type==='stair'){let n=a.lod?3:5;return Array.from({length:n},(_,i)=>p(0,0,i*d/n,w,h*(i+1)/n,d/n))}
 return [p(0,0,0,w,h,d)]}
function m160Preset(k='courtyard'){let assets=Object.keys(M160.types).map((t,i)=>m160Asset(t,i+1));let objects=[],add=(a,x,z,y=0,rot=0)=>objects.push({id:objects.length+1,asset:a,x,z,y,rot});if(k==='rail'){for(let i=0;i<4;i++)add(8,4+i,6);add(8,8.1,6,0,270);add(8,8,7,0,270);add(9,8,8)}else if(k==='empty'){}else{for(let x=2;x<=8;x+=2)for(let z=2;z<=8;z+=2)add(1,x,z);if(k==='courtyard'){for(let x=2;x<=8;x+=2){add(x===6?3:2,x,2,.2);add(x===4?4:2,x,9.75,.2)}for(let z=2;z<=8;z+=2){add(2,2,z+2,.2,90);add(z===6?4:2,10,z+2,.2,90)}add(5,4,4,.2);add(5,8,4,.2);add(6,6,6,.2)}else{for(let x=2;x<10;x+=2)add(2,x,2,.2);for(let z=2;z<10;z+=2)add(z===6?3:2,2,z+2,.2,90);add(5,6,6,.2);add(6,4,4,.2);add(7,6,6,2.7)}}return {assets,objects,nextAsset:10,nextId:objects.length+1,snap:1,grid:true,wire:false,isolated:false,yaw:k==='rail'?0:42,pitch:k==='rail'?53:31,zoom:k==='rail'?2:1,mode:'iso'}}
function m160Transform(a,o,x,y,z){let px=a.pivot==='center'&&a.type!=='post'?a.w/2:0,pz=a.pivot==='center'||['rail','post'].includes(a.type)?a.d/2:0;let rad=o.rot*Math.PI/180,c=Math.round(Math.cos(rad)),s=Math.round(Math.sin(rad));return [o.x+(x-px)*c+(z-pz)*s,o.y+y,o.z-(x-px)*s+(z-pz)*c]}
function m160Volumes(a,o){
 return m160Parts(a).map(p=>{
 let u=m160Transform(a,o,p.x,p.y,p.z),v=m160Transform(a,o,p.x+p.w,p.y+p.h,p.z+p.d);
 return {x:Math.min(u[0],v[0]),y:u[1],z:Math.min(u[2],v[2]),X:Math.max(u[0],v[0]),Y:v[1],Z:Math.max(u[2],v[2])}
 })
}
function m160Measure(list){
 let posts=[],tips=[];
 for(let {a,o} of list){
 if(a.type==='rail'||a.type==='post'){
 let center=m160Transform(a,o,0,0,a.d/2);
 posts.push({id:o.id,p:center,h:a.h,width:a.d});
 if(a.type==='rail')tips.push({id:o.id,p:m160Transform(a,o,a.w,0,a.d/2),h:a.h,width:a.d})
 }}
 return tips.map(t=>{
 let near=posts.filter(p=>p.id!==t.id).map(p=>({id:p.id,d:Math.hypot(...p.p.map((x,i)=>x-t.p[i])),height:Math.abs(t.h-p.h),width:Math.abs(t.width-p.width)})).sort((a,b)=>a.d-b.d)[0];
 let ok=!!near&&near.d<.001&&near.height<.001&&near.width<.001;
 return {end:t.id,at:t.p.map(n=>+n.toFixed(3)),next:near?.id??null,cm:near?+(near.d*100).toFixed(2):null,ok,reason:!near?'没有尾柱':near.d>=.001?'柱心偏移':near.height>=.001?'高度不一致':near.width>=.001?'柱宽不一致':'已对齐'}
 })
}
function m160Wave(cfg){
 let n=0,s=['# metre, Y up, rail origin at post centre'],faces=[[4,5,1,0],[5,6,2,1],[6,7,3,2],[7,4,0,3],[7,6,5,4],[1,2,3,0]];
 for(let o of cfg.objects){let a=cfg.assets.find(t=>t.id===o.asset);s.push('o '+a.type+'_'+o.id);
 for(let {x,y,z,w,h,d} of m160Parts(a)){
 for(let p of [[x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d],[x,y+h,z],[x+w,y+h,z],[x+w,y+h,z+d],[x,y+h,z+d]])s.push('v '+m160Transform(a,o,...p).map(t=>t.toFixed(5)).join(' '));
 for(let f of faces)s.push('f '+f.map(k=>k+1+n).join(' '));n+=8
 }}
 return s.join('\n')
}
function m160Bounds(a,o){if(['rail','post'].includes(a.type)){let ps=m160Volumes(a,o);return {minX:Math.min(...ps.map(t=>t.x)),maxX:Math.max(...ps.map(t=>t.X)),minY:o.y,maxY:o.y+a.h,minZ:Math.min(...ps.map(t=>t.z)),maxZ:Math.max(...ps.map(t=>t.Z))}}let p=[[0,0],[a.w,0],[0,a.d],[a.w,a.d]].map(([x,z])=>m160Transform(a,o,x,0,z));return {minX:Math.min(...p.map(v=>v[0])),maxX:Math.max(...p.map(v=>v[0])),minZ:Math.min(...p.map(v=>v[2])),maxZ:Math.max(...p.map(v=>v[2])),minY:o.y,maxY:o.y+a.h}}
function m160Stats(cfg){let b=cfg.objects.map(o=>({o,a:cfg.assets.find(a=>a.id===o.asset)})).filter(v=>v.a);let tris=b.reduce((t,v)=>t+m160Parts(v.a).length*12,0),used=new Set(b.map(v=>v.a.id)),overlaps=[],off=[],joins=new Set();let bounds=b.map(v=>m160Bounds(v.a,v.o));for(let i=0;i<b.length;i++){let a=bounds[i],va=b[i];if(a.minX<-.01||a.minZ<-.01||a.maxX>M160.size+.01||a.maxZ>M160.size+.01)off.push(va.o.id);for(let j=i+1;j<b.length;j++){let c=bounds[j],vb=b[j],xx=Math.min(a.maxX,c.maxX)-Math.max(a.minX,c.minX),zz=Math.min(a.maxZ,c.maxZ)-Math.max(a.minZ,c.minZ),yy=Math.min(a.maxY,c.maxY)-Math.max(a.minY,c.minY);
 if(va.a.collider&&vb.a.collider&&xx>.001&&zz>.001&&yy>.001&&m160Volumes(va.a,va.o).some(p=>m160Volumes(vb.a,vb.o).some(q=>Math.min(p.X,q.X)-Math.max(p.x,q.x)>.001&&Math.min(p.Y,q.Y)-Math.max(p.y,q.y)>.001&&Math.min(p.Z,q.Z)-Math.max(p.z,q.z)>.001)))overlaps.push([va.o.id,vb.o.id]);
 if(!['rail','post'].includes(va.a.type)&&va.a.type===vb.a.type&&Math.abs(va.o.y-vb.o.y)<.02&&((Math.abs(xx)<.001&&zz>.001)||(Math.abs(zz)<.001&&xx>.001)))joins.add(va.o.id+':'+vb.o.id)}}
 let joints=m160Measure(b);return {joints,faults:joints.filter(x=>!x.ok).length,instances:b.length,unique:used.size,tris,meshes:[...used].reduce((t,id)=>t+m160Parts(cfg.assets.find(a=>a.id===id)).length*12,0),overlaps,off,joins:joins.size+joints.filter(x=>x.ok).length}}
function m160Project(cfg,canvas){let yaw=cfg.yaw*Math.PI/180,pitch=cfg.pitch*Math.PI/180,cs=Math.cos(yaw),sn=Math.sin(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch),scale=canvas.width/17*cfg.zoom;return (x,y,z)=>{let dx=x-6,dz=z-6,X=dx*cs-dz*sn,Z=dx*sn+dz*cs;return [canvas.width/2+X*scale,canvas.height*.58+(Z*sp-y*cp)*scale,Z*cp+y*sp]}}
function m160Draw(ctx,cfg,selected,assetId){let W=ctx.canvas.width,H=ctx.canvas.height,project=m160Project(cfg,ctx.canvas);ctx.clearRect(0,0,W,H);ctx.fillStyle='#192b3c';ctx.fillRect(0,0,W,H);ctx.lineWidth=1;
 if(cfg.grid){for(let i=0;i<=12;i++){ctx.strokeStyle=i%2===0?'#4f6475':'#344858';for(let [p,q] of [[[i,0,0],[i,0,12]],[[0,0,i],[12,0,i]]]){let a=project(...p),b=project(...q);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}}}
 let faces=[],faceIndices=[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]],shade=[.35,1,.62,.78,.51,.88];let parsed=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));let objs=cfg.isolated?[{id:-1,asset:assetId,x:6,z:6,y:0,rot:0}]:cfg.objects;
 for(let o of objs){let a=cfg.assets.find(x=>x.id===o.asset);if(!a)continue;for(let p of m160Parts(a)){let x=p.x,y=p.y,z=p.z,x2=x+p.w,y2=y+p.h,z2=z+p.d;
 let vertices=[[x,y,z],[x2,y,z],[x2,y,z2],[x,y,z2],[x,y2,z],[x2,y2,z],[x2,y2,z2],[x,y2,z2]].map(v=>project(...m160Transform(a,o,...v)));
 for(let i=0;i<6;i++){let vs=faceIndices[i].map(j=>vertices[j]),depth=vs.reduce((sum,v)=>sum+v[2],0)/4;let rgb=parsed(a.color).map(c=>Math.round(c*shade[i]));faces.push({vs,depth,color:'rgb('+rgb.join(',')+')',selected:o.id===selected||cfg.isolated})}}
 }
 faces.sort((a,b)=>a.depth-b.depth);for(let f of faces){ctx.beginPath();f.vs.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(!cfg.wire){ctx.fillStyle=f.color;ctx.fill()}ctx.strokeStyle=f.selected?'#ffcc86':cfg.wire?'#9bb7c9':'#28333d';ctx.lineWidth=f.selected?1.8:1;ctx.stroke()}
 const sel=objs.find(o=>o.id===selected)||cfg.isolated&&objs[0];if(sel){let p=project(sel.x,sel.y,sel.z);ctx.strokeStyle='#ffd38b';ctx.lineWidth=2;ctx.beginPath();ctx.arc(p[0],p[1],6,0,7);ctx.stroke();ctx.fillStyle='#ffe3b8';ctx.font='12px system-ui';ctx.fillText('Pivot',p[0]+8,p[1]-8)}
 ctx.fillStyle='#d8e7f0';ctx.font='13px system-ui';ctx.fillText(cfg.isolated?'模块预览 · 独立模型':'三维组装 · 拖动旋转视角',12,22)}
function m160Plan(ctx,cfg,selected){let W=ctx.canvas.width,H=ctx.canvas.height,g=Math.min(W,H)/12;ctx.clearRect(0,0,W,H);ctx.fillStyle='#172b39';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#536779';for(let i=0;i<=12;i++){ctx.beginPath();ctx.moveTo(i*g,0);ctx.lineTo(i*g,12*g);ctx.moveTo(0,i*g);ctx.lineTo(12*g,i*g);ctx.stroke()}for(let o of cfg.objects){let a=cfg.assets.find(a=>a.id===o.asset);if(!a)continue;let b=m160Bounds(a,o);ctx.globalAlpha=a.type==='floor'?.32:.82;ctx.fillStyle=a.color;ctx.fillRect(b.minX*g,b.minZ*g,(b.maxX-b.minX)*g,(b.maxZ-b.minZ)*g);ctx.globalAlpha=1;ctx.strokeStyle=o.id===selected?'#ffcc8a':'#9caeac';ctx.lineWidth=o.id===selected?2.5:1;ctx.strokeRect(b.minX*g,b.minZ*g,(b.maxX-b.minX)*g,(b.maxZ-b.minZ)*g);if(a.type!=='floor'||o.id===selected){ctx.fillStyle='#fff2d9';ctx.font='10px system-ui';ctx.fillText('#'+o.id,b.minX*g+3,b.minZ*g+10)}}
 if(cfg.objects.find(o=>o.id===selected)){let o=cfg.objects.find(o=>o.id===selected);ctx.fillStyle='#fff2a1';ctx.beginPath();ctx.arc(o.x*g,o.z*g,4,0,7);ctx.fill()}}


