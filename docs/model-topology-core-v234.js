/* V166 — original parametric character cage and linear skin deformation. */
const M166={regions:{torso:'躯干',head:'头部',armL:'左臂',armR:'右臂',legL:'左腿',legR:'右腿'},colors:{torso:'#91a9c6',head:'#c6ad8d',armL:'#85ada7',armR:'#85ada7',legL:'#a6a0ce',legR:'#a6a0ce'}};
const m166Copy=x=>JSON.parse(JSON.stringify(x)),m166Clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),m166Rad=d=>d*Math.PI/180;
const m166Sub=(a,b)=>a.map((v,i)=>v-b[i]),m166Add=(a,b)=>a.map((v,i)=>v+b[i]),m166Len=v=>Math.hypot(...v),m166Cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],m166Mix=(a,b,t)=>a.map((v,i)=>v*(1-t)+b[i]*t);
function m166Rx(v,d){let a=m166Rad(d),c=Math.cos(a),s=Math.sin(a);return [v[0],v[1]*c-v[2]*s,v[1]*s+v[2]*c]}
function m166Rz(v,d){let a=m166Rad(d),c=Math.cos(a),s=Math.sin(a);return [v[0]*c-v[1]*s,v[0]*s+v[1]*c,v[2]]}
function m166Preset(k='balanced'){let c={radial:12,bodyRings:5,limbRings:2,jointLoops:2,blend:.22,weight:'smooth',tri:false,shoulder:1,waist:.76,hip:.9,head:1,arm:1,leg:1,elbow:0,knee:0,shoulderPose:0,hipPose:0,pose:false,view:'solid',yaw:28,pitch:8,zoom:1,skeleton:false,isolate:false,selected:'armL',overrides:{}};if(k==='low')Object.assign(c,{radial:6,bodyRings:3,limbRings:0,jointLoops:0,blend:.16});if(k==='dense')Object.assign(c,{radial:20,bodyRings:8,limbRings:4,jointLoops:4,blend:.3});return c}
function m166Profile(t,arr){let j=arr.findIndex(a=>a[0]>=t);if(j<=0)return arr[Math.max(0,j)][1];let a=arr[j-1],b=arr[j],f=(t-a[0])/(b[0]-a[0]);return a[1]*(1-f)+b[1]*f}
function m166Rings(c,region){let a=[0,.5,1];for(let i=1;i<=c.limbRings;i++){a.push(i/(c.limbRings+1)*.38,.62+i/(c.limbRings+1)*.38)}let n=c.overrides[region]?.loops??c.jointLoops;for(let i=1;i<=n;i++){let d=i/(n+1)*.18;a.push(.5-d,.5+d)}return [...new Set(a.map(v=>+v.toFixed(4)))].sort((a,b)=>a-b)}
function m166Weight(t,c){let w=m166Clamp((t-(.5-c.blend/2))/Math.max(.01,c.blend),0,1);return c.weight==='hard'?(t>=.5?1:0):c.weight==='smooth'?w*w*(3-2*w):w}
function m166Mesh(c){let vertices=[],rest=[],faces=[],edges=new Map(),bones=[];
 function face(ids,region){if(c.tri&&ids.length===4){faces.push({ids:[ids[0],ids[1],ids[2]],region},{ids:[ids[0],ids[2],ids[3]],region})}else faces.push({ids,region})}
 function tube(region,positions,profile,transform){
 let base=vertices.length,ov=c.overrides[region]||{},n=ov.radial||c.radial,thickness=ov.thickness??1,ascending=profile(positions.at(-1)).y>profile(positions[0]).y;
 for(let t of positions){let p=profile(t);for(let j=0;j<n;j++){let a=j*2*Math.PI/n,pt=[Math.cos(a)*p.rx*thickness,p.y,Math.sin(a)*p.rz*thickness];rest.push(transform(pt,t,false));vertices.push(transform(pt,t,c.pose))}}
 for(let i=0;i<positions.length-1;i++)for(let j=0;j<n;j++){let a=base+i*n+j,b=base+i*n+(j+1)%n;face(ascending?[a,a+n,b+n,b]:[a,b,b+n,a+n],region)}
 // Closed ends by actual triangle fan vertices, not a synthetic count.
 for(let [ring,flip] of [[0,true],[positions.length-1,false]]){let t=positions[ring],p=profile(t),a=vertices.length;rest.push(transform([0,p.y,0],t,false));vertices.push(transform([0,p.y,0],t,c.pose));for(let j=0;j<n;j++){let b=base+ring*n+j,d=base+ring*n+(j+1)%n;face(flip!==ascending?[a,d,b]:[a,b,d],region)}}
 }
 let bodyY=[1.85,3.3],bodyTs=Array.from({length:c.bodyRings+2},(_,i)=>i/(c.bodyRings+1));tube('torso',bodyTs,t=>({y:bodyY[0]+t*(bodyY[1]-bodyY[0]),rx:m166Profile(t,[[0,.43*c.hip],[.25,.36*c.waist],[.55,.41*c.waist],[.85,.59*c.shoulder],[1,.49*c.shoulder]]),rz:m166Profile(t,[[0,.28],[.4,.24],[.8,.3],[1,.23]])}),v=>v);
 let headTs=Array.from({length:7},(_,i)=>i/6);tube('head',headTs,t=>({y:3.32+t*.86*c.head,rx:Math.max(.025,Math.sin(Math.PI*t)*.36*c.head),rz:Math.max(.025,Math.sin(Math.PI*t)*.29*c.head)}),v=>v);
 for(let side of [-1,1]){
 let suffix=side===-1?'L':'R',armLength=1.55*c.arm,armOrigin=[side*.59*c.shoulder,3.16,0],spread=side*16,elbow=[0,-armLength*.5,0],armAng=side*c.shoulderPose;
 function armTf(v,t,pose){let a=v;if(pose){let bent=m166Add(elbow,m166Rx(m166Sub(v,elbow),-c.elbow));a=m166Mix(v,bent,m166Weight(t,c));}return m166Add(armOrigin,m166Rz(a,spread+(pose?armAng:0)))}
 tube('arm'+suffix,m166Rings(c,'arm'+suffix),t=>({y:-t*armLength,rx:m166Profile(t,[[0,.17],[.2,.18],[.5,.135],[.8,.12],[1,.09]]),rz:m166Profile(t,[[0,.18],[.5,.135],[1,.095]])}),armTf);
 bones.push({region:'arm'+suffix,points:[armTf([0,0,0],0,c.pose),armTf(elbow,.5,c.pose),armTf([0,-armLength,0],1,c.pose)]});
 let legLength=1.8*c.leg,legOrigin=[side*.27*c.hip,1.92,0],knee=[0,-legLength*.5,0];
 function legTf(v,t,pose){let a=v;if(pose){let bent=m166Add(knee,m166Rx(m166Sub(v,knee),c.knee));a=m166Mix(v,bent,m166Weight(t,c));a=m166Rx(a,-c.hipPose)}return m166Add(legOrigin,a)}
 tube('leg'+suffix,m166Rings(c,'leg'+suffix),t=>({y:-t*legLength,rx:m166Profile(t,[[0,.23],[.25,.21],[.5,.155],[.75,.16],[1,.105]]),rz:m166Profile(t,[[0,.23],[.5,.15],[.8,.16],[1,.11]])}),legTf);
 bones.push({region:'leg'+suffix,points:[legTf([0,0,0],0,c.pose),legTf(knee,.5,c.pose),legTf([0,-legLength,0],1,c.pose)]});
 }
 for(let f of faces)for(let i=0;i<f.ids.length;i++){let a=f.ids[i],b=f.ids[(i+1)%f.ids.length],key=[a,b].sort((a,b)=>a-b).join(':');if(!edges.has(key)){let r=m166Len(m166Sub(rest[a],rest[b])),p=m166Len(m166Sub(vertices[a],vertices[b]));edges.set(key,{a,b,ratio:r>.00001?p/r:1,region:f.region})}}
 let es=[...edges.values()],area=es.filter(e=>e.region===c.selected),bad=area.filter(e=>e.ratio>1.4||e.ratio<.65).length,local={region:c.selected,edges:area.length,flagged:bad,percent:+(100*bad/Math.max(1,area.length)).toFixed(2),tris:faces.filter(f=>f.region===c.selected).reduce((s,f)=>s+f.ids.length-2,0)};return {vertices,rest,faces,edges:es,bones,stats:{local,verts:vertices.length,faces:faces.length,tris:faces.reduce((a,f)=>a+f.ids.length-2,0),quads:faces.filter(f=>f.ids.length===4).length,edges:es.length,maxStretch:Math.max(1,...es.map(e=>e.ratio)),minStretch:Math.min(1,...es.map(e=>e.ratio)),distorted:es.filter(e=>e.ratio>1.4||e.ratio<.65).length}}}
function m166Project(c,ctx){let W=ctx.canvas.width,H=ctx.canvas.height,yaw=m166Rad(c.yaw),pitch=m166Rad(c.pitch),cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),scale=Math.min(W/5,H/5.1)*c.zoom;return p=>{let [x,y,z]=p;y-=2.1;let X=x*cy-z*sy,Z=x*sy+z*cy;return [W/2+X*scale,H/2-(y*cp-Z*sp)*scale,Z*cp+y*sp]}}
function m166Color(hex,f){let r=[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*f));return 'rgb('+r.join(',')+')'}
function m166Render(ctx,c,m){let W=ctx.canvas.width,H=ctx.canvas.height,p=m166Project(c,ctx),pts=m.vertices.map(p),visible=f=>!c.isolate||f.region===c.selected;ctx.fillStyle='#1b2d3b';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#637b8a50';ctx.lineWidth=1;for(let x=-2;x<=2;x++){let a=p([x,0,-1]),b=p([x,0,1]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}for(let z=-1;z<=1;z+=.5){let a=p([-2,0,z]),b=p([2,0,z]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
 let list=m.faces.filter(visible).map(f=>{let a=f.ids.map(i=>pts[i]);return {f,a,depth:a.reduce((s,v)=>s+v[2],0)/a.length}}).sort((a,b)=>a.depth-b.depth);
 for(let {f,a} of list){let pos=f.ids.map(i=>m.vertices[i]),n=m166Cross(m166Sub(pos[1],pos[0]),m166Sub(pos[2],pos[0])),shade=.58+.38*Math.abs((n[0]*.35+n[1]*.6+n[2]*.72)/Math.max(.001,m166Len(n)));ctx.beginPath();a.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();ctx.fillStyle=c.view==='wire'?'#283e4d':m166Color(M166.colors[f.region],shade);ctx.fill();ctx.strokeStyle=c.view==='solid'?(f.region===c.selected?'#f7ce89':'#24313d55'):'#adbdc6';ctx.lineWidth=f.region===c.selected?1.05:.6;ctx.stroke()}
 if(c.view==='stretch'){for(let e of m.edges.filter(e=>!c.isolate||e.region===c.selected)){let a=pts[e.a],b=pts[e.b];if(e.ratio>1.4||e.ratio<.65){ctx.strokeStyle=e.ratio>1.4?'#ffb165':'#64d5ed';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}}}
 if(c.skeleton){ctx.lineWidth=3;for(let b of m.bones.filter(b=>!c.isolate||b.region===c.selected)){let points=b.points.map(p);ctx.strokeStyle='#fff1a1';ctx.beginPath();points.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.stroke();for(let v of points){ctx.fillStyle='#ffbe78';ctx.beginPath();ctx.arc(v[0],v[1],4,0,7);ctx.fill()}}}
 ctx.fillStyle='#dce9f2';ctx.font='13px system-ui';ctx.fillText((c.pose?'POSE / 状态变形':'REST / 中立姿势')+' · '+(c.view==='stretch'?'橙色拉伸 / 青色压缩':c.view==='wire'?'线框':'实体'),12,22)
}
function m166OBJ(m,posed=false){let v=posed?m.vertices:m.rest;return '# Game Career Lab original teaching cage\n'+v.map(p=>'v '+p.map(n=>n.toFixed(5)).join(' ')).join('\n')+'\n'+m.faces.map(f=>'f '+f.ids.map(i=>i+1).join(' ')).join('\n')}


