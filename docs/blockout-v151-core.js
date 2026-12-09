/* V151: original 3D blockout laboratory: data, editor, physics, renderer, and QA. */
const G151={w:18,h:14,cell:2,store:'gcl-blockout-v1'};
const g151Types={
 ground:{n:'地面',c:'#687884'},gap:{n:'落差／空洞',c:'#15191e'},wall:{n:'墙体',c:'#b9a799'},platform:{n:'高台',c:'#8b9bb0'},spawn:{n:'出发点',c:'#6cd6a0'},goal:{n:'终点',c:'#ffcc72'},key:{n:'钥匙',c:'#ffd34e'},gate:{n:'门锁',c:'#d58a47'},check:{n:'检查点',c:'#7dc7fa'},hazard:{n:'危险区',c:'#e06c6a'},landmark:{n:'地标',c:'#b89af7'},switch:{n:'开关',c:'#79dce0'},bridge:{n:'机关桥',c:'#a9b4bf'}
};
function g151Cell(t='ground',height=0){return {t,h:height}}
function g151Empty(){return Array.from({length:G151.h},()=>Array.from({length:G151.w},()=>g151Cell()))}
function g151Preset(name){
 let m=g151Empty(),put=(x,z,t,h=0)=>{if(m[z]?.[x])m[z][x]=g151Cell(t,h)};
 for(let z=0;z<G151.h;z++)for(let x=0;x<G151.w;x++)if(!x||!z||x===G151.w-1||z===G151.h-1)put(x,z,'wall');
 if(name==='branch'){
  for(let z=2;z<12;z++)if(![3,7,10].includes(z))put(8,z,'wall');
  for(let x=4;x<8;x++)put(x,5,'wall');for(let x=9;x<14;x++)put(x,9,'wall');
  put(2,7,'spawn');put(15,7,'goal');put(5,3,'landmark');put(12,3,'check');put(12,10,'key');put(14,7,'gate');
 }else if(name==='height'){
  for(let z=1;z<13;z++)for(let x=5;x<13;x++)put(x,z,'gap');
  for(let x=5;x<13;x++){put(x,6,'platform',Math.min(3,Math.max(1,x-4,13-x,0))*.25);put(x,8,'platform',.25)}
  put(2,6,'spawn');put(15,8,'goal');put(4,6,'check');put(9,6,'landmark',.75);put(13,8,'check');put(3,10,'hazard');
 }else if(name==='puzzle'){
  for(let z=1;z<13;z++)put(8,z,'wall');put(8,4,'gate');put(8,9,'bridge');put(2,7,'spawn');put(15,7,'goal');put(5,3,'key');put(5,10,'switch');put(11,9,'check');put(13,5,'landmark');
 }else{
  put(2,2,'spawn');put(15,11,'goal');for(let z=3;z<11;z++)if(z!==6&&z!==9)put(7,z,'wall');for(let x=9;x<14;x++)if(x!==11)put(x,8,'wall');
  put(5,6,'landmark');put(9,6,'check');put(12,5,'key');put(14,10,'gate');put(11,10,'hazard');put(12,10,'platform',.5);put(13,10,'platform',.5);
 }
 return m;
}
function g151Validate(raw){
 if(!Array.isArray(raw)||raw.length!==G151.h||raw.some(r=>!Array.isArray(r)||r.length!==G151.w))return null;
 let m=raw.map(r=>r.map(c=>({t:Object.hasOwn(g151Types,c?.t)?c.t:'ground',h:Number.isFinite(+c?.h)?Math.max(0,Math.min(2,Math.round(+c.h*4)/4)):0})));
 return m;
}
function g151Clone(m){return m.map(r=>r.map(c=>({...c})))}
function g151Get(m,x,z){return m[Math.floor(z/G151.cell)]?.[Math.floor(x/G151.cell)]||{t:'wall',h:0}}
function g151Find(m,t){for(let z=0;z<G151.h;z++)for(let x=0;x<G151.w;x++)if(m[z][x].t===t)return {x:(x+.5)*G151.cell,z:(z+.5)*G151.cell,h:m[z][x].h};return null}
function g151Solid(c,p){return c.t==='wall'||c.t==='gate'&&!p.key||c.t==='bridge'&&!p.switch}
function g151Surface(c,p){return c.t==='gap'||c.t==='bridge'&&!p.switch?-6:c.h}
function g151Start(m){let s=g151Find(m,'spawn')||{x:3,z:3,h:0};return {x:s.x,z:s.z,y:s.h,vy:0,yaw:0,pitch:0,ground:true,key:false,switch:false,check:null,done:false,time:0,distance:0,jumps:0,falls:0,route:[],heat:{},lastCell:'',events:[],lastEvent:'开始试玩'}}
function g151Event(p,txt){p.lastEvent=txt;p.events.push({time:+p.time.toFixed(2),text:txt});if(p.events.length>60)p.events.shift()}
function g151Respawn(m,p){let s=p.check||g151Find(m,'spawn')||{x:3,z:3,h:0};Object.assign(p,{x:s.x,z:s.z,y:s.h,vy:0,ground:true});p.falls++;g151Event(p,'返回'+(p.check?'检查点':'出发点'))}
function g151Can(m,p,x,z){
 for(const dx of [-.28,.28])for(const dz of [-.28,.28]){const c=g151Get(m,x+dx,z+dz);if(g151Solid(c,p)||g151Surface(c,p)>p.y+.32)return false}return true
}
function g151Tick(m,p,keys,dt,cfg){
 if(p.done)return; p.time+=dt;
 let turn=(keys.arrowright?1:0)-(keys.arrowleft?1:0);p.yaw+=turn*2.1*dt;
 let f=((keys.w||keys.arrowup)?1:0)-((keys.s||keys.arrowdown)?1:0),r=(keys.d?1:0)-(keys.a?1:0);
 const len=Math.hypot(f,r)||1,dx=(Math.sin(p.yaw)*f+Math.cos(p.yaw)*r)/len*cfg.speed*dt,dz=(Math.cos(p.yaw)*f-Math.sin(p.yaw)*r)/len*cfg.speed*dt;
 if(keys.jump&&p.ground){p.vy=cfg.jump;p.ground=false;p.jumps++;g151Event(p,'起跳');keys.jump=false}
 let ox=p.x,oz=p.z;if(g151Can(m,p,p.x+dx,p.z))p.x+=dx;if(g151Can(m,p,p.x,p.z+dz))p.z+=dz;
 p.distance+=Math.hypot(p.x-ox,p.z-oz);
 let c=g151Get(m,p.x,p.z),floor=g151Surface(c,p);
 p.vy-=cfg.gravity*dt;p.y+=p.vy*dt;if(p.y<=floor&&floor>-5){p.y=floor;p.vy=0;p.ground=true}else p.ground=false;
 if(p.y<-3.5){g151Respawn(m,p);return}
 if(p.ground){
 if(c.t==='key'&&!p.key){p.key=true;g151Event(p,'取得钥匙，门锁已解锁')}
 if(c.t==='switch'&&!p.switch){p.switch=true;g151Event(p,'开关启动，机关桥已连接')}
 if(c.t==='check'){let x=(Math.floor(p.x/G151.cell)+.5)*G151.cell,z=(Math.floor(p.z/G151.cell)+.5)*G151.cell;if(!p.check||p.check.x!==x||p.check.z!==z){p.check={x,z,h:c.h};g151Event(p,'激活检查点')}}
 if(c.t==='hazard'){g151Respawn(m,p);return}
 if(c.t==='goal'){p.done=true;g151Event(p,'到达终点！')}
 }
 const x=Math.floor(p.x/G151.cell),z=Math.floor(p.z/G151.cell),cell=x+','+z; p.heat[cell]=(p.heat[cell]||0)+dt;
 if(cell!==p.lastCell){p.lastCell=cell;p.route.push([x,z,+p.time.toFixed(2)]);if(p.route.length>5000)p.route.shift()}
}
function g151Audit(m,cfg){
 const start=g151Find(m,'spawn'),goal=g151Find(m,'goal'),n={spawn:0,goal:0,wall:0,key:0,gate:0,bridge:0,switch:0};
 for(const row of m)for(const c of row)if(Object.hasOwn(n,c.t))n[c.t]++;
 if(!start||!goal)return {n,ok:false,visited:0,reason:'缺少出发点或终点',path:[]};
 const sx=Math.floor(start.x/2),sz=Math.floor(start.z/2),gx=Math.floor(goal.x/2),gz=Math.floor(goal.z/2),q=[[sx,sz,0,0]],seen=new Map(),previous=new Map(),tag=a=>a.join(','),maxRise=cfg.jump*cfg.jump/(2*cfg.gravity)+.30;seen.set(tag(q[0]),q[0]);let found=null;
 for(let i=0;i<q.length;i++){let a=q[i],[x,z,k,s]=a;if(x===gx&&z===gz){found=a;break}for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){let xx=x+dx,zz=z+dz,c=m[zz]?.[xx];if(!c||['wall','gap','hazard'].includes(c.t)||c.t==='gate'&&!k||c.t==='bridge'&&!s||c.h-m[z][x].h>maxRise)continue;let b=[xx,zz,k||+(c.t==='key'),s||+(c.t==='switch')],v=tag(b);if(!seen.has(v)){seen.set(v,b);previous.set(v,tag(a));q.push(b)}}}
 let path=[];if(found){let id=tag(found);while(id){path.unshift(seen.get(id).slice(0,2));id=previous.get(id)}}
 return {n,ok:!!found,visited:new Set([...seen.values()].map(x=>x.slice(0,2).join(','))).size,reason:found?'存在相邻格可行路线；仍需真人试玩验证坡度、跳跃与控制精度。':'未找到相邻格路线；检查墙体、门锁、开关、落差（长跳不在静态检查范围）。',path};
}
function g151MatMul(a,b){let o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o}
function g151Perspective(fov,aspect,n=.08,f=180){let q=1/Math.tan(fov*Math.PI/360);return new Float32Array([q/aspect,0,0,0,0,q,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0])}
function g151Look(eye,at){
 const norm=a=>{let n=Math.hypot(...a)||1;return a.map(v=>v/n)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 let z=norm(eye.map((v,i)=>v-at[i])),x=norm(cross([0,1,0],z)),y=cross(z,x);
 return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1])
}
function g151Renderer(canvas){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:true});if(!gl)return null;
 const shader=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
 const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,'attribute vec3 pos;attribute vec3 col;uniform mat4 vp;varying vec3 clr;void main(){gl_Position=vp*vec4(pos,1.);clr=col;}'));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,'precision mediump float;varying vec3 clr;void main(){gl_FragColor=vec4(clr,1.);}'));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 const buf=gl.createBuffer(),p=gl.getAttribLocation(program,'pos'),c=gl.getAttribLocation(program,'col'),vp=gl.getUniformLocation(program,'vp');gl.enable(gl.DEPTH_TEST);
 const rgb=s=>[parseInt(s.slice(1,3),16)/255,parseInt(s.slice(3,5),16)/255,parseInt(s.slice(5,7),16)/255];
 function box(a,x,y,z,w,h,d,color){
  const v=[[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z],[x,y,z+d],[x+w,y,z+d],[x+w,y+h,z+d],[x,y+h,z+d]],faces=[[[0,1,2,3],.73],[[5,4,7,6],.83],[[4,0,3,7],.64],[[1,5,6,2],.90],[[3,2,6,7],1],[[4,5,1,0],.50]],co=rgb(color);
  for(const [f,s] of faces)for(const i of [0,1,2,0,2,3])a.push(...v[f[i]],...co.map(n=>n*s))
 }
 function draw(m,player,mode,camera,cfg,heat){
  const w=Math.max(1,canvas.clientWidth)*Math.min(2,window.devicePixelRatio||1),h=Math.max(1,canvas.clientHeight)*Math.min(2,window.devicePixelRatio||1);if(canvas.width!==Math.round(w)||canvas.height!==Math.round(h)){canvas.width=Math.round(w);canvas.height=Math.round(h)}
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(.09,.12,.15,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  let a=[],s=G151.cell;
  box(a,-2,-6.2,-2,G151.w*s+4,.2,G151.h*s+4,'#26313c');
  for(let z=0;z<G151.h;z++)for(let x=0;x<G151.w;x++){
   let q=m[z][x],px=x*s,pz=z*s,hh=q.h,color=g151Types[q.t].c;
   if(q.t==='gap'||q.t==='bridge'&&mode==='play'&&!player.switch)continue;
   if(q.t==='gate'&&mode==='play'&&player.key)color='#79937c';
   let tile=color;if(q.t==='ground')tile=(x+z)%2?'#667680':'#73828b';
   box(a,px+.035,-.65,pz+.035,s-.07,hh+.65,s-.07,tile);
   if(q.t==='wall')box(a,px+.035,hh,pz+.035,s-.07,2.8,s-.07,color);
   if(q.t==='gate'&&!(mode==='play'&&player.key))box(a,px+.15,hh,pz+.77,1.7,2.5,.46,color);
   if(q.t==='landmark')box(a,px+.65,hh,pz+.65,.7,2.6,.7,color);
   if(['key','switch'].includes(q.t)&&!(mode==='play'&&(q.t==='key'?player.key:player.switch)))box(a,px+.7,hh+.15,pz+.7,.6,.65,.6,color);
   if(q.t==='goal'||q.t==='spawn'||q.t==='check')box(a,px+.18,hh+.02,pz+.18,1.64,.1,1.64,color);
  }
  if(mode!=='play'||camera.view==='third')box(a,player.x-.22,player.y,player.z-.22,.44,1.2,.44,'#f3f5f6');
  let eye,at;
  if(mode==='play'){const fx=Math.sin(player.yaw),fz=Math.cos(player.yaw);if(camera.view==='third'){eye=[player.x-fx*4,player.y+3.1,player.z-fz*4];at=[player.x+fx*4,player.y+1,player.z+fz*4]}else{eye=[player.x,player.y+1.45,player.z];at=[player.x+fx,player.y+1.45+Math.sin(player.pitch),player.z+fz]}}
  else{let cx=G151.w,cz=G151.h,angle=camera.angle;eye=[cx+Math.sin(angle)*camera.zoom,camera.zoom*.75,cz+Math.cos(angle)*camera.zoom];at=[cx,0,cz]}
  gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(c);gl.vertexAttribPointer(c,3,gl.FLOAT,false,24,12);gl.uniformMatrix4fv(vp,false,g151MatMul(g151Perspective(cfg.fov,canvas.width/canvas.height),g151Look(eye,at)));gl.drawArrays(gl.TRIANGLES,0,a.length/6)
 }
 return {draw,dispose:()=>{gl.deleteBuffer(buf);gl.deleteProgram(program)}}
}
