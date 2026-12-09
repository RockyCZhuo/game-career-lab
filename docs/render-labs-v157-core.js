/* V157 — analytic 3D WebGL lighting/material playground, no remote library. */
const R157={materials:{clay:{albedo:'#b5a196',rough:.62,metal:0,texture:0,normal:0,emissive:0,rim:0,toon:0,scale:5},metal:{albedo:'#c6a56d',rough:.25,metal:.85,texture:0,normal:0,emissive:0,rim:0,toon:0,scale:5},paint:{albedo:'#527d99',rough:.38,metal:.12,texture:1,normal:.25,emissive:0,rim:.15,toon:0,scale:6},glow:{albedo:'#387da1',rough:.4,metal:.1,texture:2,normal:.15,emissive:.5,rim:.45,toon:0,scale:4}}};
function r157Light(id=1,type=1,x=3,y=5,z=3,color='#ffffff',intensity=2){return {id,type,x,y,z,color,intensity,range:5,cone:42,enabled:true}}
function r157LightingPreset(k='three'){let lights=[r157Light(1,1,3,5,3,'#ffe4bf',3),r157Light(2,1,-4,3,2,'#b5d9ff',1.3),r157Light(3,1,0,3,-4,'#ffc79b',2)];let cfg={lights,ambient:.22,exposure:1,shadow:true,bg:'#18232c',floor:'#78838a',scene:0,cam:{yaw:.55,pitch:.28,distance:6.6},material:{...R157.materials.clay},debug:0};if(k==='soft'){cfg.lights=[r157Light(1,0,2,5,2,'#e9f4ff',1.7)];cfg.ambient=.65}if(k==='noir'){cfg.lights=[r157Light(1,2,3,4,3,'#ffe4c9',4)];cfg.ambient=.035;cfg.floor='#3e454c'}if(k==='warm'){cfg.lights=[r157Light(1,0,-3,2,3,'#ffbf70',2.8),r157Light(2,1,4,4,-1,'#6fb8ff',1.1)];cfg.ambient=.19;cfg.exposure=1.05}return cfg}
function r157ShaderPreset(k='paint'){let c=r157LightingPreset('soft');c.scene=1;c.material={...R157.materials[k]};c.lights=[r157Light(1,0,3,4,3,'#fff0df',2.7),r157Light(2,1,-4,2,1,'#8fbdf4',1.2)];c.ambient=.2;c.cam={yaw:.4,pitch:.21,distance:4.3};return c}
const r157Rgb=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)/255);
const r157Frag=`
precision highp float;
uniform vec2 res;
uniform vec3 eye,focus,bg,floorCol,albedo;
uniform float ambient,exposure,shadowOn,scene,rough,metal,normalPower,emissive,rim,toon,tex,texScale,debugMode;
uniform vec4 lightPos[4],lightColor[4];
uniform vec2 lightInfo[4];
vec2 sphere(vec3 o,vec3 d,vec3 c,float r){vec3 p=o-c;float b=dot(p,d),h=b*b-dot(p,p)+r*r;if(h<0.)return vec2(1000.,0.);float t=-b-sqrt(h);if(t<.001)t=-b+sqrt(h);return vec2(t>0.001?t:1000.,0.);}
float boxHit(vec3 o,vec3 d,vec3 c,vec3 r){vec3 v=sign(d)*max(abs(d),vec3(.00001));v=vec3(v.x==0.?.00001:v.x,v.y==0.?.00001:v.y,v.z==0.?.00001:v.z);vec3 a=(c-r-o)/v,b=(c+r-o)/v,lo=min(a,b),hi=max(a,b);float t=max(max(lo.x,lo.y),lo.z),far=min(min(hi.x,hi.y),hi.z);return far>=max(t,0.001)?(t>.001?t:far):1000.;}
vec2 objects(vec3 o,vec3 d){vec2 h=vec2(1000.,0.);float t;
if(scene<.5){t=sphere(o,d,vec3(-1.65,.8,0.),.8).x;if(t<h.x)h=vec2(t,1.);t=boxHit(o,d,vec3(.15,.7,.15),vec3(.7,.7,.7));if(t<h.x)h=vec2(t,2.);t=boxHit(o,d,vec3(1.75,1.05,-.1),vec3(.45,1.05,.5));if(t<h.x)h=vec2(t,3.);}
else if(scene<1.5){t=sphere(o,d,vec3(0.,1.0,0.),1.0).x;if(t<h.x)h=vec2(t,4.);}
else if(scene<2.5){t=boxHit(o,d,vec3(0.,.92,0.),vec3(.92,.92,.92));if(t<h.x)h=vec2(t,5.);}
else{t=boxHit(o,d,vec3(0.,.9,0.),vec3(1.35,.9,.1));if(t<h.x)h=vec2(t,6.);}
return h;}
vec3 boxNorm(vec3 p,vec3 c,vec3 r){vec3 q=(p-c)/r,a=abs(q);if(a.x>a.y&&a.x>a.z)return vec3(sign(q.x),0.,0.);if(a.y>a.z)return vec3(0.,sign(q.y),0.);return vec3(0.,0.,sign(q.z));}
vec3 normalAt(vec3 p,float id){if(id<.5)return vec3(0.,1.,0.);if(id<1.5)return normalize(p-vec3(-1.65,.8,0.));if(id<2.5)return boxNorm(p,vec3(.15,.7,.15),vec3(.7));if(id<3.5)return boxNorm(p,vec3(1.75,1.05,-.1),vec3(.45,1.05,.5));if(id<4.5)return normalize(p-vec3(0.,1.,0.));if(id<5.5)return boxNorm(p,vec3(0.,.92,0.),vec3(.92));return boxNorm(p,vec3(0.,.9,0.),vec3(1.35,.9,.1));}
vec2 uvAt(vec3 p,vec3 n,float id){if(id==1.||id==4.)return vec2(atan(n.z,n.x)/6.283185+.5,asin(clamp(n.y,-1.,1.))/3.14159+.5);if(abs(n.y)>.5)return p.xz;if(abs(n.x)>.5)return p.zy;return p.xy;}
float pattern(vec2 uv){vec2 u=uv*texScale;if(tex<.5)return 1.;if(tex<1.5)return mod(floor(u.x)+floor(u.y),2.)*.62+.38;if(tex<2.5)return .5+.5*sin(u.x*6.283185)*sin(u.y*6.283185);if(tex<3.5)return .5+.5*sin(u.x*6.283185);return .5+.5*sin(u.x*6.283185+sin(u.y*6.283185));}
void main(){
 vec2 px=(gl_FragCoord.xy/res-0.5)*2.;px.x*=res.x/res.y;
 vec3 f=normalize(focus-eye),right=normalize(cross(f,vec3(0.,1.,0.))),up=normalize(cross(right,f));
 vec3 rd=normalize(f+px.x*right*.64+px.y*up*.64),ro=eye;vec2 h=objects(ro,rd);
 if(rd.y<-.0001){float t=-ro.y/rd.y;if(t>0.001&&t<h.x)h=vec2(t,0.);}
 if(h.x>999.){gl_FragColor=vec4(bg,1.);return;}
 vec3 p=ro+h.x*rd,n=normalAt(p,h.y),base=h.y<.5?floorCol:albedo;float rr=h.y<.5?.85:clamp(rough,.04,1.);float mm=h.y<.5?0.:metal;
 if(scene<.5&&h.y>1.5&&h.y<2.5){base*=vec3(.78,.92,1.1);rr=.45;}
 if(scene<.5&&h.y>2.5&&h.y<3.5){base*=vec3(1.12,.92,.74);rr=.25;mm=.45;}
 vec2 uv=uvAt(p,n,h.y);float pat=pattern(uv);
 if(h.y>.5){base*=pat;if(normalPower>0.){vec3 t=normalize(cross(abs(n.y)>.9?vec3(1.,0.,0.):vec3(0.,1.,0.),n));vec3 b=cross(n,t);n=normalize(n+t*sin(uv.x*texScale*6.283185)*normalPower*.43+b*cos(uv.y*texScale*6.283185)*normalPower*.43);}}
 else{float g=mod(floor(p.x)+floor(p.z),2.);base*=.91+.09*g;}
 vec3 v=normalize(eye-p),outCol=base*ambient*(1.-.45*mm),lic=vec3(0.);
 for(int i=0;i<4;i++){vec4 lp=lightPos[i],lc=lightColor[i];if(lc.a<=0.)continue;vec3 l;float attenuation=1.,dist=100.;if(lp.w<.5){l=normalize(lp.xyz);}else{vec3 delta=lp.xyz-p;dist=length(delta);l=delta/max(dist,.001);attenuation=1./(1.+dist*dist/(lightInfo[i].x*lightInfo[i].x));if(lp.w>1.5){vec3 axis=normalize(vec3(0.,.9,0.)-lp.xyz);float angle=dot(normalize(p-lp.xyz),axis);attenuation*=smoothstep(cos(radians(lightInfo[i].y)),cos(radians(lightInfo[i].y*.72)),angle);}}
 float nd=max(0.,dot(n,l));if(nd<=0.)continue;float vis=1.;if(shadowOn>.5){float t=objects(p+n*.003+l*.012,l).x;if(t<dist-.02)vis=.12;} // analytic object occlusion
 vec3 hv=normalize(l+v);float nh=max(0.,dot(n,hv));float nv=max(.001,dot(n,v));float vh=max(0.,dot(v,hv));float a=rr*rr,a2=a*a,den=nh*nh*(a2-1.)+1.;float D=a2/max(.001,3.14159*den*den);float k=(rr+1.)*(rr+1.)/8.;float G=nv/(nv*(1.-k)+k)*nd/(nd*(1.-k)+k);vec3 F0=mix(vec3(.04),base,mm),F=F0+(1.-F0)*pow(1.-vh,5.);vec3 spec=D*G*F/max(.001,4.*nv*nd);float nl=toon>.5?floor(nd*toon+.01)/max(1.,toon):nd;
 vec3 radiance=lc.rgb*lc.a*attenuation*vis;lic+=radiance*nl;outCol+=radiance*(base*(1.-mm)*nl/3.14159+spec*nd);
 }
 if(h.y>.5)outCol+=base*(emissive+rim*pow(1.-max(0.,dot(n,v)),3.));
 if(debugMode>.5&&debugMode<1.5)outCol=base;else if(debugMode>1.5&&debugMode<2.5)outCol=n*.5+.5;else if(debugMode>2.5&&debugMode<3.5)outCol=vec3(rr,mm,0.);else if(debugMode>3.5)outCol=lic;
 else outCol=pow(max(vec3(0.),vec3(1.)-exp(-outCol*exposure)),vec3(1./2.2));
 gl_FragColor=vec4(clamp(outCol,0.,1.),1.);
}
`;
function r157Renderer(canvas){
 let gl=canvas.getContext('webgl',{alpha:false,preserveDrawingBuffer:true,antialias:false});if(!gl)return null;
 const compile=(t,src)=>{let s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
 let p=gl.createProgram(),vs=compile(gl.VERTEX_SHADER,'attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}'),fs=compile(gl.FRAGMENT_SHADER,r157Frag);gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));let buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);let loc=gl.getAttribLocation(p,'pos');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);gl.useProgram(p);
 const cache=new Map(),u=n=>{if(!cache.has(n))cache.set(n,gl.getUniformLocation(p,n));return cache.get(n)},f=(n,x)=>gl.uniform1f(u(n),x),v=(n,x)=>gl.uniform3fv(u(n),x);
 function render(c){let w=Math.min(900,Math.max(320,canvas.clientWidth)),h=Math.max(200,Math.round(w*canvas.clientHeight/Math.max(1,canvas.clientWidth)));if(canvas.width!==Math.round(w)||canvas.height!==h){canvas.width=Math.round(w);canvas.height=h}gl.viewport(0,0,canvas.width,canvas.height);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 let cam=c.cam,y=cam.yaw,pt=cam.pitch,d=cam.distance,focus=[0,.9,0];let eye=[Math.sin(y)*Math.cos(pt)*d,.9+Math.sin(pt)*d,Math.cos(y)*Math.cos(pt)*d];gl.uniform2f(u('res'),canvas.width,canvas.height);v('eye',eye);v('focus',focus);v('bg',r157Rgb(c.bg));v('floorCol',r157Rgb(c.floor));v('albedo',r157Rgb(c.material.albedo));
 for(let [n,x] of [['ambient',c.ambient],['exposure',c.exposure],['shadowOn',c.shadow?1:0],['scene',c.scene],['rough',c.material.rough],['metal',c.material.metal],['normalPower',c.material.normal],['emissive',c.material.emissive],['rim',c.material.rim],['toon',c.material.toon],['tex',c.material.texture],['texScale',c.material.scale],['debugMode',c.debug]])f(n,x);
 let lpos=[],lcol=[],linfo=[];for(let i=0;i<4;i++){let l=c.lights[i]||r157Light(99,1,1,2,1,'#000000',0);lpos.push(l.x,l.y,l.z,l.type);lcol.push(...r157Rgb(l.color),l.enabled?l.intensity:0);linfo.push(Math.max(.1,l.range),l.cone)}gl.uniform4fv(u('lightPos[0]'),lpos);gl.uniform4fv(u('lightColor[0]'),lcol);gl.uniform2fv(u('lightInfo[0]'),linfo);gl.drawArrays(gl.TRIANGLES,0,6)
 }
 return {render,read:()=>{let out=new Uint8Array(4);gl.readPixels(Math.floor(canvas.width/2),Math.floor(canvas.height/2),1,1,gl.RGBA,gl.UNSIGNED_BYTE,out);return Array.from(out)},dispose:()=>{gl.deleteBuffer(buffer);gl.deleteProgram(p);gl.deleteShader(vs);gl.deleteShader(fs)}}
}
