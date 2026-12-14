/* Same course factories as the ZIP buttons. No preloading or external dependencies. */
const du252=(()=>{
const roles=["战斗与玩法策划","系统策划","数值策划","关卡策划","任务策划","剧情/文案策划","技术策划","角色原画","场景原画","3D角色","3D场景/道具","地编","灯光","绑定","动画","特效","游戏UI/UX","技术美术","客户端开发","服务端开发","引擎/工具开发","QA测试","游戏音频","CG/过场动画","游戏数据分析","运营/发行","项目管理"],factories=[port225,system226,numeric227,level228,quest229,story230,tech231,art232,scene233,model234,prop235,world236,lighting237,binding238,animator239,effects240,interface241,technical242,client243,server244,engine245,qa246,au247,cg248,da249,op250,pm251],pick=(e,s)=>e.querySelector(s),many=(e,s)=>Array.from(e.querySelectorAll(s)),node=(tag,txt,cl)=>{let e=document.createElement(tag);if(cl)e.className=cl;if(txt!=null)e.textContent=txt;return e},el=(txt,cl)=>node('div',txt,cl),pad=x=>String(x).padStart(2,'0'),html=f=>/\.html?$/i.test(f),mime=f=>({wav:'audio/wav',png:'image/png',svg:'image/svg+xml',js:'text/javascript',css:'text/css',csv:'text/csv',json:'application/json'}[f.split('.').pop()]||'application/octet-stream'),download=(name,v)=>v40Download(new Blob([v],{type:mime(name)}),name);
function btn(label,fn,cls){let b=node('button',label,cls);b.type='button';b.onclick=fn;return b}
let style=node('style');style.textContent=`
.du252-launch{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:12px 0}
.du252-launch button,.du252 button,.du252 select,.du252 textarea,.du252 input{font:inherit;line-height:1.45;box-sizing:border-box;max-width:100%;min-width:0;border:1px solid #53616e;background:#212934;color:#f5f4f1;border-radius:9px;padding:9px 14px;min-height:42px;margin:0;white-space:normal}
.du252-launch button,.du252 button{cursor:pointer;font-size:15px;font-weight:600}
.du252-launch .du252-start,.du252 .du252-primary{background:#ffa45c;color:#181512;border-color:#ffac65}
.du252-launch .s225-download,.du252-launch .du252-off{background:transparent!important;color:#ffbd84!important;border:1px solid #936d51!important;font-size:15px!important;padding:9px 14px!important;margin:0!important}
.du252 :focus-visible,.du252-launch :focus-visible{outline:3px solid #7ae2d4;outline-offset:2px}
.du252 button:hover,.du252-launch button:hover{filter:brightness(1.18)}
.du252 button:disabled{opacity:.5;cursor:default}
body:has(dialog.du252[open]){overflow:hidden}
dialog.du252{--edge:clamp(12px,2vw,28px);padding:0;margin:auto;background:#11151b;color:#f3f2ef;border:1px solid #444e5c;border-radius:17px;width:min(1440px,96vw);height:94dvh;max-height:100dvh;max-width:100vw;overflow:hidden;font:16px/1.65 system-ui,"Microsoft Yahei",sans-serif;text-align:left;box-sizing:border-box}
dialog.du252[open]{display:flex;flex-direction:column}dialog.du252::backdrop{background:#080b11e6}
.du252 *{box-sizing:border-box;overflow-wrap:anywhere}.du252 [hidden]{display:none!important}
.du252 .du252-title{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px var(--edge) 12px;background:#191d24}
.du252 .du252-title strong{display:block;font-size:clamp(17px,1.5vw,23px);line-height:1.4;color:white}
.du252 .du252-title small{display:block;color:#ffb378;letter-spacing:.04em}
.du252 .du252-title button{flex:none}
.du252 .du252-nav{display:flex;align-items:center;gap:8px;padding:8px var(--edge);flex-wrap:wrap;background:#191d24;border-bottom:1px solid #3a424b}
.du252 .du252-nav button{padding:7px 13px;min-height:40px}
.du252 .du252-nav button[aria-pressed=true]{background:#ffae68;color:#181512;border-color:#ffae68}
.du252 .du252-nav .du252-out{margin-left:auto;color:#ffd0a9;background:transparent}
.du252 .du252-stage{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;position:relative}
.du252 .du252-frame{width:100%;height:100%;display:block;border:0;background:#fff}
.du252 .du252-panel{max-width:1040px;margin:auto;padding:var(--edge) var(--edge) 40px}
.du252 .du252-pane{padding:18px;border:1px solid #394956;border-radius:13px;background:#1b232d;margin:12px 0}
.du252 .du252-row{display:flex;gap:9px;align-items:center;flex-wrap:wrap;margin:11px 0}
.du252 .du252-grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(235px,100%),1fr))}
.du252 .du252-grid>*{min-width:0}
.du252 h3{font-size:19px;color:#ffd0a4;margin:0 0 12px}
.du252 p{margin:9px 0}.du252 small{font-size:14px;color:#c6d0df}
.du252 input:not([type=checkbox]),.du252 textarea,.du252 select{display:block;width:100%;margin-block:6px;background:#0f161e}
.du252 input[type=range]{accent-color:#ffab62;padding:0}
.du252 textarea{resize:vertical}.du252 pre,.du252 .du252-result{padding:13px;background:#101820;color:#e1ebf3;border-radius:8px;white-space:pre-wrap;word-break:break-word;max-width:100%;overflow:auto;line-height:1.65}
.du252 .du252-result{border-left:3px solid #71dbce;color:#cbfff9;margin:12px 0}
.du252 pre{font-size:14px}.du252 .du252-view{overflow:auto;max-width:100%;margin:14px auto}
.du252 table{border-collapse:collapse;width:max-content;min-width:100%;max-width:none;table-layout:auto;font-size:15px}
.du252 td,.du252 th{max-width:min(30em,65vw);white-space:pre-wrap;text-align:left;vertical-align:top;border:1px solid #435367;padding:8px 11px;color:#e7eef5}
.du252 th{background:#263443;color:#ffcb96}.du252 .du252-view details{padding:9px 0;min-width:0}.du252 .du252-view summary{cursor:pointer;color:#ffce9d}.du252 .du252-view img,.du252 .du252-view canvas,.du252 audio{max-width:100%;height:auto}.du252 audio{height:50px}
.du252 .du252-message{padding:24px;white-space:pre-wrap;color:#ffce9d}
.du252 .du252-foot{border-top:1px solid #313944;padding:6px var(--edge);background:#191d24;font-size:13px;color:#cad6e4;min-height:30px}
.du252 .du252-lesson{font-weight:600;color:#ffbc84}
@media(max-width:700px){dialog.du252{width:100vw;height:100dvh;border:0;border-radius:0}.du252 .du252-title{padding:9px 12px 6px}.du252 .du252-title small{font-size:12px}.du252 .du252-nav{gap:5px;padding:6px 10px}.du252 .du252-nav button{font-size:14px;padding:6px 10px;min-height:40px}.du252 .du252-pane{padding:12px}.du252 .du252-foot{padding-bottom:max(6px,env(safe-area-inset-bottom))}.du252-launch button{flex:1 1 120px}}
`;document.head.append(style);
function parseCSV(text){
 let list=[],row=[],cell='',inside=false;
 text=text.replace(/^\ufeff/,'').replace(/\r\n?/g,'\n');
 for(let i=0;i<text.length;i++){let ch=text[i];if(ch==='"'){if(inside&&text[i+1]==='"'){cell+='"';i++}else if(inside||!cell)inside=!inside;else cell+=ch}
 else if(!inside&&(ch===','||ch==='\n')){row.push(cell);cell='';if(ch==='\n'){list.push(row);row=[]}}else cell+=ch}
 if(cell||row.length){row.push(cell);list.push(row)}return list
}
const asCSV=rows=>'\ufeff'+rows.map(r=>r.map(v=>{let t=String(v??'');if(/^\s*[=+@-]/.test(t)&&!/^[-+]?\d+(\.\d+)?$/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'}).join(',')).join('\r\n');
function table(rows){let t=node('table');for(let [i,r] of rows.entries()){let tr=node('tr');for(let v of r)tr.append(node(i?'td':'th',v));t.append(tr)}return t}
function fileUri(name,v){let bytes=typeof v==='string'?new TextEncoder().encode(v):v,s='';for(let i=0;i<bytes.length;i+=16384)s+=String.fromCharCode(...bytes.subarray(i,i+16384));return 'data:'+mime(name)+';base64,'+btoa(s)}

function inside(lesson,paths){
 const send=(kind,value)=>parent.postMessage({channel:'kit252',kind,value},'*');
 window.addEventListener('error',e=>{if(e.message)send('issue',e.message.slice(0,140))});
 window.addEventListener('unhandledrejection',e=>send('issue',String(e.reason).slice(0,140)));
 function sample(){
 let values=Array.from(document.querySelectorAll('input,textarea,select')).filter(a=>a.type!=='file'&&a.type!=='password').map((a,i)=>[a.id||a.name||a.getAttribute('aria-label')||'字段'+(i+1),a.type==='checkbox'||a.type==='radio'?a.checked:a.value]);
 let lines=Array.from(document.querySelectorAll('output,[role=status],[aria-live=polite],#status,#result,#gate,#feedback,#delta,#readout,#out:not(button),table tbody,.info,.result,.metrics,pre')).filter(e=>!e.closest('[hidden]')&&(e.innerText||e.textContent).trim()).map(e=>(e.innerText||e.textContent).trim().slice(0,1500)).slice(-16);
 return {values,lines}
 }
 window.addEventListener('message',e=>{if(e.source!==parent)return;if(e.data==='capture252')send('capture',sample());if(e.data==='show252')window.dispatchEvent(new Event('resize'))});
 document.addEventListener('click',e=>{
 let a=e.target.closest('a[href]');if(!a)return;let path=a.getAttribute('href');if(!path)return;
 if(path.startsWith('#')){e.preventDefault();let target=document.getElementById(decodeURIComponent(path.slice(1)));if(target)target.scrollIntoView();else scrollTo(0,0);return}
 if(/^(blob:|data:)/i.test(path))return;
 if(/^https?:/i.test(path)){a.target='_blank';a.rel='noopener noreferrer';return}
 e.preventDefault();try{let f=decodeURIComponent(path.replace(/^\.\//,'').split(/[?#]/)[0]);if(paths.includes(f))send('open',f);else send('missing',f)}catch{}
 },true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')send('close',true)});
 addEventListener('DOMContentLoaded',()=>{
 const st=document.createElement('style');st.textContent='html{max-width:100%;overflow-wrap:anywhere}body{box-sizing:border-box;min-width:0!important}pre{white-space:pre-wrap;overflow:auto}img,video,svg,canvas,audio{max-width:100%}select,textarea,input,button{max-width:100%;min-width:0;box-sizing:border-box}button{cursor:pointer;white-space:normal}table{max-width:100%;overflow-wrap:anywhere} @media(max-width:620px){body{padding-inline:12px!important;margin-inline:auto!important;width:100%!important}main,section,article,aside,.grid,.row,.card,fieldset,.panel,.wrap{min-width:0!important;max-width:100%!important;box-sizing:border-box}button{min-height:40px}table{display:block;overflow-x:auto}input[type=range]{max-width:100%}}';document.head.append(st);
 let selector=document.querySelector('select#lesson');if(selector&&selector.options.length===4){selector.selectedIndex=lesson;selector.dispatchEvent(new Event('change',{bubbles:true}))}
 requestAnimationFrame(()=>requestAnimationFrame(()=>send('ready',{w:document.documentElement.scrollWidth,max:innerWidth,controls:document.querySelectorAll('button,select,input,textarea').length,title:document.title})))
 })
}
function source(file,files,l){
 let src=files[file],paths=Object.keys(files);
 src=src.replace(/(\s(?:src|poster)\s*=\s*)(["'])([^"']+)\2/gi,(all,k,quote,value)=>{
 let n;try{n=decodeURIComponent(value.replace(/^\.\//,''))}catch{return all}
 if(!paths.includes(n)||html(n))return all;return k+quote+fileUri(n,files[n])+quote
 });
 const head='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\' data: blob:; img-src data: blob:; media-src data: blob:; font-src data:; connect-src blob: data:; base-uri \'none\'; form-action \'none\'"><script>('+inside.toString()+')('+l+','+JSON.stringify(paths).replaceAll('<','\\u003c')+')</script>';
 return src.replace(/^(\s*(?:<!doctype[^>]+>)?\s*(?:<html[^>]*>)?\s*(?:<head[^>]*>)?)/i,m=>m+head)
}
function readXML(s){return new DOMParser().parseFromString(s,'application/xml')}
async function unzip(data){
 let z=new DataView(data.buffer,data.byteOffset,data.byteLength),u16=n=>z.getUint16(n,true),u32=n=>z.getUint32(n,true),decoder=new TextDecoder(),out={};
 let k=data.length-22;while(k>=0&&u32(k)!==0x06054b50)k--;if(k<0)throw Error('工作簿格式无法预览');
 let p=u32(k+16);for(let n=0;n<u16(k+10);n++){
 let size=u32(p+20),m=u16(p+10),offset=u32(p+42),start=offset+30+u16(offset+26)+u16(offset+28),name=decoder.decode(data.slice(p+46,p+46+u16(p+28)));
 if(name.endsWith('.xml')){let raw=data.slice(start,start+size);if(m===8)raw=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
 out[name]=readXML(decoder.decode(raw))}
 p+=46+u16(p+28)+u16(p+30)+u16(p+32)
 }return out
}
async function office(area,data){
 let z=await unzip(data),tags=(p,k)=>p?Array.from(p.getElementsByTagNameNS('*',k)):[];
 if(z['word/document.xml']){for(let p of tags(z['word/document.xml'],'p'))area.append(node('p',p.textContent));return}
 let names=tags(z['xl/workbook.xml'],'sheet').map(x=>x.getAttribute('name')),strings=tags(z['xl/sharedStrings.xml'],'si').map(x=>x.textContent);
 area.append(node('small','左右滑动查看各列。这里保留原表公式，试算请切回「在线操作」。'));
 for(let [i,f] of Object.keys(z).filter(n=>/^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).entries()){
 let box=node('details');box.open=!i;box.append(node('summary',names[i]||'工作表 '+(i+1)));let rows=tags(z[f],'row').map(r=>{let row=[];for(let c of tags(r,'c')){let name=c.getAttribute('r')||'',idx=Array.from(name.replace(/[0-9]/g,'')).reduce((v,x)=>v*26+x.charCodeAt(0)-64,0)-1;while(row.length<Math.min(idx,256))row.push('');let v=tags(c,'v')[0]?.textContent??c.textContent,form=tags(c,'f')[0];row.push(form?'='+form.textContent:c.getAttribute('t')==='s'?strings[+v]:v)}return row});let scroller=el(null,'du252-view');scroller.append(table(rows));box.append(scroller);area.append(box)}
}
function objView(area,s){
 let points=[],lines=[];
 for(let l of s.split(/\r?\n/)){let a=l.trim().split(/\s+/);if(a[0]==='v')points.push(a.slice(1,4).map(Number));if(a[0]==='f'||a[0]==='l'){let f=a.slice(1).map(x=>parseInt(x,10)).map(x=>x<0?points.length+x:x-1);for(let i=0;i<f.length;i++)if(i||a[0]==='f')lines.push([f[(i+f.length-1)%f.length],f[i]])}}
 if(!points.length)return;let c=node('canvas'),r=node('input'),h=node('input');c.width=880;c.height=540;c.style.width='100%';let ctx=c.getContext('2d');for(let a of [r,h]){a.type='range';a.min=-180;a.max=180}r.value=30;h.value=-18;r.setAttribute('aria-label','水平旋转');h.setAttribute('aria-label','俯仰角');
 const center=[0,1,2].map(k=>{let v=points.map(p=>p[k]);return(v.reduce((a,b)=>Math.min(a,b))+v.reduce((a,b)=>Math.max(a,b)))/2});points=points.map(p=>p.map((x,i)=>x-center[i]));let scale=242/Math.max(.001,points.reduce((a,p)=>Math.max(a,Math.hypot(...p)),0));
 function draw(){let a=r.value*Math.PI/180,b=h.value*Math.PI/180;ctx.fillStyle='#10212e';ctx.fillRect(0,0,880,540);ctx.strokeStyle='#8de5da';ctx.lineWidth=1.2;let p=points.map(([x,y,z])=>[440+scale*(x*Math.cos(a)+z*Math.sin(a)),270-scale*(y*Math.cos(b)-(z*Math.cos(a)-x*Math.sin(a))*Math.sin(b))]);ctx.beginPath();for(let [x,y] of lines)if(p[x]&&p[y]){ctx.moveTo(...p[x]);ctx.lineTo(...p[y])}ctx.stroke()}
 r.oninput=h.oninput=draw;area.append(node('p','线框预览 · '+points.length+' 个顶点。拖动两个滑块改变方向。'),c,node('small','水平旋转'),r,node('small','俯仰'),h);draw()
}

function exercises(area,mode,g,entries,kit){
 let out=el('','du252-result'),row=el('','du252-row'),values={};out.setAttribute('role','status');let draw=()=>{};
 function field(label,id,v,min,max,step=1){let l=node('label',label),n=node('input');n.type='number';n.value=v;n.min=min;n.max=max;n.step=step;n.dataset.control=id;n.oninput=()=>{values[id]=Math.max(min,Math.min(max,step===1?Math.round(Number(n.value)):Number(n.value)));draw()};n.onchange=()=>{n.value=values[id]};values[id]=v;l.append(n);row.append(l)}
 function choose(label,id,list){let l=node('label',label),s=node('select');for(let name of list)s.add(new Option(name));s.onchange=()=>{values[id]=s.selectedIndex;draw()};values[id]=0;l.append(s);row.append(l)}
 const say=t=>area.append(node('p',t)),print=v=>out.textContent=v;
 if(mode==='paper'){
 if([1,2,3,11,12].includes(g)){
 say('浅绿色圆点是你，从 A 出发。移动、观察、拾取和开门各用一回合。选一条路线走到 D，最后一回合抵达也算成功。换布局或提示会重新开局。');
 let map=new DOMParser().parseFromString(entries['demo.html'],'text/html').querySelector('svg');if(map){map.style.maxWidth='100%';map.style.maxHeight='235px';map.style.width='100%';area.append(map)}
 choose('道路','layout',['L1 全通','L2 关闭 B–C','L3 关闭 E–C']);choose('观察提示','tip',['甲 两条线索','乙 一条线索','丙 无提示']);let move=el('','du252-row');area.append(row,out,move);
 let p,energy,door,pickup,log,info;
 function show(){move.replaceChildren();let end=p==='D'||log.length>=6;
 if(map){many(map,'circle').forEach((c,i)=>{let here='ABCDEF'[i]===p;c.setAttribute('fill',here?'#7af7de':'#ff9e60');c.setAttribute('r',here?'17':'12');c.setAttribute('stroke',here?'white':'none');c.setAttribute('stroke-width','3')});let road=pick(map,'path');if(road)road.setAttribute('d',values.layout===1?'M60 154H190 M385 154H540 M190 154V45H385V154 M190 45L385 154':values.layout===2?'M60 154H540 M190 154V45H385V154':'M60 154H540 M190 154V45H385V154 M190 45L385 154')}
 values.trace=log.slice();print('当前位置 '+p+'　电量 '+energy+'　门'+(door?'已开':'关闭')+'　剩余 '+(6-log.length)+' 回合\n'+log.join(' → ')+'\n'+(p==='D'?'成功过港':end?'本轮结束，试着省下一次操作。':info));
 let step=(t,fn)=>move.append(btn(t,()=>{log.push(t);info='';fn();show()}));
 if(!end){for(let e of ['AB','BC','CD','BE','EF','FC','EC']){if(!e.includes(p)||e==='BC'&&values.layout===1||e==='EC'&&values.layout===2||e==='CD'&&!door)continue;let n=e.replace(p,'');step('到 '+n,()=>p=n)}
 if(p==='C'&&!door&&energy)step('开门',()=>{energy--;door=true});
 if(p==='E'&&!pickup)step('拿电池',()=>{pickup=true;energy++});
 step('观察',()=>{info=['门在 C，电池在 E。','门在 C。','此布局没有提示。'][values.tip]})}
 move.append(btn('重开',()=>draw()))}
 draw=()=>{p='A';energy=1;door=pickup=false;log=[];info='先去 B，看看能走哪条路。';show()};draw();return ()=>({values:{...values},result:out.textContent})
 }
 if(g===6){say('从第 0 帧开始计。试着多留一帧生效时间，检查恢复段从哪一帧开始。');field('准备帧','a',18,1,120);field('生效帧','b',6,1,120);field('恢复帧','c',24,1,120);field('每秒帧数','fps',60,1,240);draw=()=>{let {a,b,c,fps}=values;print('准备 0–'+(a-1)+'　生效 '+a+'–'+(a+b-1)+'　恢复 '+(a+b)+'–'+(a+b+c-1)+'\n共 '+(a+b+c)+' 帧，时长 '+((a+b+c)/fps).toFixed(3)+' 秒。')}}
 if(g===8){say('先把目标从 500 改成 501。第一次在 0.4 秒发生，后续每次间隔 0.8 秒。');field('目标','target',500,1,99999);field('单次事件','hit',100,1,99999);draw=()=>{let count=Math.ceil(values.target/values.hit);print(count+' 次事件，'+(count-1)+' 段等待，总时长 '+(.4+(count-1)*.8).toFixed(1)+' 秒。')}}
 if(g===13){say('读过三条合成记录后，填入你认为的重试次数。C 连点两次重置，实际开了几局？');for(let x of 'ABC')field('记录 '+x,x,0,0,9);draw=()=>print(['A','B','C'].map((x,i)=>x+'　'+(values[x]===[1,0,1][i]?'一致':'请按新开的局数再数一次')).join('\n'))}
 if(g===14){say('交给另一人之前，补上能重走的版本、入口和证据。');for(let v of ['版本','入口文件','我的分工','未解决的问题','录像时间码','推翻结论的条件']){let l=node('label',v),n=node('input');n.oninput=()=>{values[v]=n.value;draw()};l.append(n);row.append(l)}draw=()=>print('已填 '+Object.values(values).filter(t=>t.trim()).length+' / 6 项。请让同伴从入口独立重走。')}
 }else{
 let kind=kit[4];say(kit[3]);
 let rows=parseCSV(entries['范例.csv']).slice(1).filter(x=>x.length>1);
 if(kind==='economy'){field('每次收入','gain',10,1,100);field('维修需要','cost',30,1,500);draw=()=>{let n=Math.ceil(values.cost/values.gain);print('第 '+n+' 次达到条件，届时累计 '+n*values.gain+'，修完余 '+(n*values.gain-values.cost)+'。')}}
 else if(kind==='gate'){field('离门几格','distance',1,1,8);draw=()=>print(values.distance===1?'与门相邻，门打开。':'离得太远。先向门移动。')}
 else if(kind==='data'){field('首日新增','cohort',2,1,100);field('其中次日回访','kept',1,0,100);draw=()=>print(values.kept>values.cohort?'回访人数不能超过原分组。':'次日留存 '+(100*values.kept/values.cohort).toFixed(1)+'%。D7 暂时没有证据。')}
 else if(kind==='pulse'){field('中断时点（毫秒）','ms',150,0,800);draw=()=>print(values.ms<150?'还在预备，停止预备环，不显示成功。':values.ms<500?'已进入主环，检查主环与尾迹。':'半秒已到，应淡出尾迹。')}
 else if(kind==='schedule'){field('联调前追加配音天数','extra',1,0,5);draw=()=>print('若配音串行且不调整其他任务，预计 D'+(10+values.extra)+' 验收。'+(values.extra?'要守住 D10，可将配音移到下一版。':'按原计划交付。'))}
 else if(kind==='tool'){let t=node('textarea');t.value=entries['example.txt']||'';t.setAttribute('aria-label','待统计的文字');row.append(t);t.oninput=()=>draw();draw=()=>{values.content=t.value;print('当前 '+(t.value?t.value.replace(/\n$/,'').split('\n').length:0)+' 行。这里只做浏览器计数，编译项目请用原包。')}}
 else if(kind==='rail'){field('直段数量','parts',2,1,12);field('每段米数','meters',1,.1,10,.1);draw=()=>print('连成一排长 '+(values.parts*values.meters).toFixed(2)+' 米。共用端点后需要 '+(values.parts+1)+' 个柱位。')}
 else if(kind==='wav'){for(let f of Object.keys(entries).filter(f=>f.endsWith('.wav'))){let l=node('label',f),a=node('audio');a.controls=true;a.src=fileUri(f,entries[f]);a.onplay=()=>{values.last=f;draw()};l.append(a);row.append(l)}draw=()=>print(values.last?'刚才播放 '+values.last:'请从较小音量开始。')}
 else if(kind==='server'){choose('配置','config',['v1','缺失']);choose('阶段','phase',['初始化','加入','退出']);draw=()=>print(values.config?'缺少版本配置，停止初始化。':['ready · 人数 0','active · 人数 1','closed · 人数 0'][values.phase])}
 else{let header=parseCSV(entries['范例.csv'])[0];choose('选择一项','sample',rows.map(r=>r[0]));let text=node('textarea');text.placeholder='先写下你的判断，再翻开示范。';text.setAttribute('aria-label','我的判断');let visible=false;
 text.oninput=()=>values.answer=text.value;row.append(text,btn('显示或收起示范',()=>{visible=!visible;draw()}));draw=()=>{let r=rows[values.sample];print(r[0]+'　'+r[1]+'\n'+(visible?r.slice(2).map((v,i)=>header[i+2]+'　'+v).join('\n'):'结合原图和材料判断下一步。'))}}
 }
 area.append(row,out);draw();return ()=>({values:{...values},result:out.textContent})
}

function session(d,meta,files,openFile){
 const {idx,g,l,kit,title}=meta,lesson=g*4+l+1,keys=Object.keys(files),start=keys.find(x=>x==='先读我.html')||keys.find(html);
 let stage=pick(d,'.du252-stage'),nav=pick(d,'.du252-nav'),foot=pick(d,'.du252-foot'),buttons=new Map(),panels=new Map(),sheets=new Map(),captures=[],current='',last='',record=null,readPractice=null,sendTo=null,preview=0;
 const note=t=>foot.textContent=t,work=el(null,'du252-panel'),shelf=el(null,'du252-panel'),form=el(null,'du252-pane'),choice=node('select'),csvs=keys.filter(x=>/\.csv$/i.test(x)),sheetList=node('select'),fields=el(null,'du252-grid'),review=el(null,'du252-result'),duo=el(null,'du252-result'),memo=node('textarea'),head=el(null,'du252-lesson');
 function show(id){
 let p=panels.get(id);if(!p)return;current=id;
 for(let [i,t]of panels)t.hidden=i!==id;for(let [i,b]of buttons)b.setAttribute('aria-pressed',String(i===id));
 stage.scrollTop=0;if(p.tagName==='IFRAME'){if(!p.hasAttribute('srcdoc')){p.srcdoc=source(id,files,l);p.dataset.state='loading'}else p.contentWindow.postMessage('show252','*')}
 if(!['notes','shelf'].includes(id)&&(!last||id==='practice'||id===play&&!isPaper&&!isStatic))last=id;note(id==='notes'?'导出后再离开，关闭窗口会清空本次练习。':id==='shelf'?'列表中的文件来自同一份离线包。':'在此页试做，点「记录与导出」对照两轮。')
 }
 function add(id,label,p,tab=true){
 if(tab){let b=btn(label,()=>show(id));b.dataset.page=id;nav.append(b);buttons.set(id,b)}
 p.dataset.section=id;p.hidden=true;panels.set(id,p);stage.append(p)
 }
 function frame(id,label,tab=true){let f=node('iframe',null,'du252-frame');f.title=title+' · '+label;f.setAttribute('sandbox','allow-scripts allow-downloads allow-popups allow-popups-to-escape-sandbox');f.referrerPolicy='no-referrer';add(id,label,f,tab)}
 let uis=keys.filter(html),play=uis.find(x=>x==='demo.html')||start,extra=uis.filter(x=>x!==start&&x!==play);
 if(start!==play)frame(start,'看步骤');
 let isPaper=!kit&&idx===0&&!/<script/i.test(files[play]),isStatic=!!kit&&!/<script/i.test(files[play]);
 frame(play,isPaper?'原图与规则':isStatic?'看步骤':'在线操作');
 for(let n of extra)frame(n,n.replace(/\.html?$/i,''));
 if(isPaper||isStatic){let x=el(null,'du252-panel');readPractice=exercises(x,isPaper?'paper':'base',g,files,kit);add('practice','动手试试',x)}
 add('shelf','包内文件',shelf);add('notes','记录与导出',work);
 nav.append(btn('离线下载 ↓',openFile,'du252-out'));
 const view=el(null,'du252-view'),saveFile=btn('下载选中文件',()=>download(choice.value,files[choice.value]));
 choice.setAttribute('aria-label','包内文件');for(let k of keys)choice.add(new Option(k,k));
 const switchSheet=btn('填这张表',()=>{sheetList.value=choice.value;edit();show('notes')},'du252-primary');
 let bar=el(null,'du252-row');bar.append(switchSheet,saveFile);shelf.append(node('h3','包内文件'),choice,bar,view);
 async function previewFile(k){
 let ticket=++preview;view.replaceChildren();choice.value=k;switchSheet.hidden=!csvs.includes(k);let v=files[k],pane=el();view.append(pane);
 try{
 if(html(k)){pane.append(btn('打开 '+k,()=>show(k)));return}
 if(csvs.includes(k)){pane.append(node('small','左右滑动查看各列，点「填这张表」写入自己的数据。'),table(parseCSV(v)));return}
 if(/\.wav$/i.test(k)){let a=node('audio');a.controls=true;a.src=fileUri(k,v);pane.append(a);return}
 if(/\.(png|svg)$/i.test(k)){let img=node('img');img.alt=k;img.src=fileUri(k,v);pane.append(img);return}
 if(/\.(xlsx|docx)$/i.test(k)){await office(pane,v);return}
 if(/\.obj$/i.test(k))objView(pane,v);
 if(/\.drawio$/i.test(k)){let xml=readXML(v),cells=many(xml,'mxCell'),labels=new Map(cells.map(c=>[c.id,(c.getAttribute('value')||'').replace(/<[^>]*>/g,' ')]));let rows=cells.filter(c=>c.hasAttribute('source')).map(c=>[labels.get(c.getAttribute('source')),labels.get(c.id),labels.get(c.getAttribute('target'))]);if(rows.length)pane.append(table([['起点','连线','终点'],...rows]))}
 if(typeof v==='string'){let p=node('pre',v.slice(0,80000));if(/\.(obj|drawio)$/.test(k)){let det=node('details');det.append(node('summary','查看源文件'),p);pane.append(det)}else pane.append(p);
 if(v.length>80000)pane.append(btn('继续显示全文',e=>{p.textContent=v;e.currentTarget.remove()}))}
 else pane.append(node('p','此文件可随原包下载。'))
 }catch{if(ticket===preview)pane.append(node('p','无法显示这份源文件。可先打开在线操作，或下载后查看。'))}
 }
 choice.onchange=()=>previewFile(choice.value);
 let elink=choice.value;choice.value=keys.find(k=>!html(k))||elink;
 buttons.get('shelf').onclick=()=>{if(!view.children.length)previewFile(choice.value);show('shelf')};
 function sheetData(name){if(!sheets.has(name)){let rows=parseCSV(files[name]||'观察,改动,结果,还需验证'),headers=rows.shift()||['说明'];sheets.set(name,{headers,rows,draft:[headers.map(()=>'')],at:0})}return sheets.get(name)}
 function active(){return sheetData(sheetList.value)}
 function check(){
 let a=active(),row=a.draft[a.at],empty=a.headers.filter((_,i)=>!row[i].trim());review.textContent=empty.length?'第 '+(a.at+1)+' 行还没填　'+empty.join('、'):'第 '+(a.at+1)+' 行字段已齐。逐项对照操作结果，检查条件和单位。'
 }
 const pred=btn('上一行',()=>{active().at--;edit()}),next=btn('下一行',()=>{active().at++;edit()}),another=btn('加一行',()=>{let a=active();a.at=a.draft.push(a.headers.map(()=>''))-1;edit()}),fillSample=btn('另添一行示例',()=>{let a=active();a.at=a.draft.push(a.headers.map((_,i)=>a.sample[i]||''))-1;edit()});
 let example=el(),ops=el(null,'du252-row');ops.append(pred,next,another,fillSample);
 function edit(){
 let a=active();pred.disabled=!a.at;next.disabled=a.at===a.draft.length-1;fields.replaceChildren();example.replaceChildren();a.sample=a.rows.find(r=>r.some(t=>t.trim()))||null;
 if(kit&&sheetList.value==='练习.csv')a.sample=parseCSV(files['范例.csv'])[1];
 fillSample.hidden=!a.sample;
 if(a.sample)example.append(node('small','样例　'+a.sample.join(' / ')));
 a.headers.forEach((t,i)=>{let lab=node('label',t||'第 '+(i+1)+' 列'),x=node('input');x.value=a.draft[a.at][i];x.oninput=()=>{a.draft[a.at][i]=x.value;check()};lab.append(x);fields.append(lab)});check()
 }
 sheetList.setAttribute('aria-label','选择练习表');for(let k of csvs)sheetList.add(new Option(k,k));if(!csvs.length)sheetList.add(new Option('课堂记录',''));
 sheetList.value=csvs.find(k=>k.startsWith(pad(lesson)+'-练习'))||csvs.find(k=>k==='练习.csv')||csvs.find(k=>k.includes('记录'))||sheetList.value;
 sheetList.onchange=edit;let row=el(null,'du252-row');row.append(btn('导出所填 CSV',()=>{let a=active();download('我的-'+(sheetList.value||'课堂记录.csv'),asCSV([a.headers,...a.draft]))}));form.append(node('h3','把这次操作写进表里'),sheetList,example,fields,ops,review,row);
 memo.rows=3;memo.placeholder='这次只改了什么？哪一条结果会让你重新判断？';memo.setAttribute('aria-label','本轮观察');
 function storeSample(payload){
 let item={page:last,observation:memo.value,values:payload.values,output:payload.lines||payload.result};
 captures.push(item);let text=(u,i)=>'第 '+(i+1)+' 轮 · '+(u.page==='practice'?'动手试试':u.page)+'\n'+(u.observation||'未写观察')+'\n'+(Array.isArray(u.output)?u.output.slice(0,4).join('\n'):String(u.output||'')).slice(0,320);
 let s=captures.map(text).slice(-2).join('\n\n');if(captures.length>1){let [a,b]=captures.slice(-2);if(a.page===b.page){let val=x=>Array.isArray(x)?Object.fromEntries(x):x,x=val(a.values),y=val(b.values),changes=Object.keys(y).filter(k=>JSON.stringify(x[k])!==JSON.stringify(y[k]));s+='\n\n本轮参数变化\n'+(changes.length?changes.slice(0,14).map(k=>k+'　'+x[k]+' → '+y[k]).join('\n'):'表单值没有变化，请对照画面和观察笔记。')}}
 duo.textContent=s;memo.value='';note('已存 '+captures.length+' 轮。导出 JSON 会保留全部记录。')
 }
 let save=btn('记录本轮',()=>{if(last==='practice')storeSample(readPractice());else{let f=panels.get(last);if(!f||f.dataset.state!=='ready'){note('请先打开在线操作，等样例加载。');return}sendTo=f.contentWindow;sendTo.postMessage('capture252','*')}},'du252-primary');
 let back=btn('返回操作',()=>show(last)),saveAll=btn('导出全部记录',()=>{let a={role:roles[idx],lesson,group:g+1,title,material:kit?'原版起步包':'课程材料',rounds:captures,observation:memo.value,sheets:[...sheets].map(([file,s])=>({file,columns:s.headers,rows:s.draft}))};download(roles[idx].replace('/','-')+'-'+pad(lesson)+'-课堂记录.json',JSON.stringify(a,null,2))});
 let controls=el(null,'du252-row');controls.append(save,back,saveAll);let top=el(null,'du252-pane');top.append(node('h3','对照两次操作'),node('small','写下观察，再记录本轮。返回操作只改一项，再存一次。表单值和可读结果会随记录导出，画面变化请自己写下。'),memo,controls,duo);duo.hidden=false;duo.textContent='还没有记录。切换页签不会重置操作。';work.append(head,top,form);head.textContent='专项 '+pad(lesson)+' · '+(kit?'原版练习':'课程练习');
 function receive(ev){
 let pair=[...panels.entries()].find(([k,p])=>p.tagName==='IFRAME'&&p.contentWindow===ev.source),msg=ev.data;if(!pair||msg?.channel!=='kit252')return;
 let [id,p]=pair,{kind,value}=msg;
 if(kind==='ready'){p.dataset.state='ready';p.dataset.metrics=JSON.stringify(value)}
 if(kind==='issue'){p.dataset.issue=value;note('样例未能完成一项操作，请检查输入或使用离线包。')}
 if(kind==='close')d.close();
 if(kind==='capture'&&ev.source===sendTo){sendTo=null;storeSample(value)}
 if(kind==='missing')note('请在包内文件列表核对文件名。');
 if(kind==='open'&&keys.includes(value)){if(html(value))show(value);else{show('shelf');previewFile(value)}}
 }
 window.addEventListener('message',receive);d.addEventListener('close',()=>window.removeEventListener('message',receive),{once:true});
 edit();let first=isPaper||isStatic?'practice':play;show(first);d.dataset.ready='yes'
}

let active=null;
async function open(meta,original){
 if(active?.open)return;if(active)active.remove();
 const {idx,g,l,kit,title}=meta,d=node('dialog',null,'du252'),cap=el(null,'du252-title'),h=el(),nav=el(null,'du252-nav'),stage=el(null,'du252-stage'),foot=el('关闭前请先导出需要保留的记录。','du252-foot');
 active=d;d.setAttribute('aria-label',title+' · 在线体验');nav.setAttribute('role','group');nav.setAttribute('aria-label','材料与操作');foot.setAttribute('role','status');
 h.append(node('small',roles[idx]+' · 专项 '+pad(g*4+l+1)+(kit?' · 原版起步包':'')),node('strong',title));cap.append(h,btn('关闭 ×',()=>d.close(),'du252-close'));stage.append(el('正在打开本课材料…','du252-message'));d.append(cap,nav,stage,foot);
 d.addEventListener('close',()=>{if(active===d)active=null;d.remove()},{once:true});document.body.append(d);d.showModal();
 try{
 let files=await(kit?path224.pack(kit):factories[idx].pack(g));if(!d.open)return;
 stage.replaceChildren();session(d,meta,files,()=>original?original.click():v40Download(path224.zip(files),title+'.zip'))
 }catch(err){d.dataset.error=String(err);nav.replaceChildren();stage.replaceChildren(el('这次没能打开样例。请重试，或先把材料下载到本地。','du252-message'));if(original)nav.append(btn('离线下载 ↓',()=>original.click()))}
}
window.addEventListener('hashchange',()=>{if(active?.open)active.close()});
const mount=v40MountLecture;
v40MountLecture=function(root,t,s,m,l,lab=''){
 let e=mount(root,t,s,m,l,lab),idx=roles.indexOf(t.name);if(!e||s!==2||idx<0)return e;
 let kit=path224.kits[path224.key(t,s,m,l)];
 function pair(b,title,k){
 let row=el(null,'du252-launch'),start=btn('在线体验',()=>open({idx,g:m,l,kit:k,title},b),'du252-start');b.before(row);if(k)start.dataset.legacy='yes';
 b.title=b.textContent;b.textContent='离线下载 ↓';b.setAttribute('aria-label',title+' · 离线下载 ZIP');start.setAttribute('aria-label',title+' · 在线体验');row.append(start,b);return row
 }
 for(let b of many(e,'.material225 button.s225-download')){
 if(b.closest('.du252-launch'))continue;
 let box=b.closest('.material225'),title=pick(box,'b,strong')?.textContent.trim()||roles[idx]+' · 第 '+(m+1)+' 组',row=pair(b,title,null);
 let info=row.nextElementSibling;if(info?.tagName==='P'&&/解压|下载后|下载并/.test(info.textContent))info.prepend(node('span','离线使用　'));
 if(!kit)continue;
 let det=many(box,'details').find(v=>/原版|旧版/.test(pick(v,'summary')?.textContent)&&pick(v,'button'));
 if(!det){det=node('details');det.append(node('summary'));box.append(det)}
 pick(det,'summary').textContent='原版起步包 · '+kit[0];
 let old=pick(det,'button');if(!old){old=btn('下载 ZIP',()=>v40Download(path224.zip(path224.pack(kit)),kit[0]+'.zip'));det.append(old)}
 old.classList.add('du252-off');pair(old,kit[0],kit)
 }
 return e
};
const render=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 render();let app=pick(document,'#app');if(app?.dataset.page!=='reports'||pick(app,'.du252-guide'))return;
 let manual=node('details',null,'study225 du252-guide');
 manual.append(node('summary','课程材料怎么用？在线做一遍，或下载到电脑'));
 for(let line of ['在课程中心选定岗位，打开一节「岗位专项」。在课时说明或实践作业中点「在线体验」。先读题目，记下要观察的结果，再操作样例。若有「原版起步包」，展开后也可以直接试。','第一轮保留默认值，点「记录与导出」，写下画面或声音的变化，点「记录本轮」。返回操作，只改一个条件再记一次。对照两次的输入和结果，想一想，什么情况会让你改变判断？','在「包内文件」里读说明、看源文件，选 CSV 可以填表。表格只检查有没有漏项。导出 CSV 会保存当前填写的表，导出全部记录会把各轮观察和你填过的表存成 JSON。页面关闭后不保留这些内容。','想在本机继续，就点「离线下载」。解压整个 ZIP，打开「先读我.html」。离线包保留原材料，不含你在网页里填的答案。在线预览不会替代工程编译、引擎导入或专业软件编辑。'])manual.append(node('p',line));
 (pick(app,'h1')||pick(app,'h2'))?.after(manual)
};
return {open,roles,factories,source,parseCSV}
})();
