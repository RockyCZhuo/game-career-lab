/* Editable artifacts are local to the student's browser. No remote editor or upload. */
const v40EscapeXML=s=>ed29XmlEscape(String(s??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,''));
function v40SaveLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
function v40LoadLocal(key,fallback){try{let a=JSON.parse(localStorage.getItem(key)||'null');return a&&typeof a==='object'?a:fallback}catch{return fallback}}
function v40Download(blob,name){let a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200)}
function v40FileName(s){return String(s||'课堂产出').replace(/[<>:"/\\|?*\u0000-\u001f]/g,'-').slice(0,70)}
function v40FallbackDocType(it){
 const k=it.output;
 if(/JD|岗位定位|招聘证据|能力差距|职业路径|能力雷达/.test(k))return ['岗位证据与能力卡',null,['目标岗位／维度','JD原文摘要及链接','要求／当前证据','行动与验收']];
 if(/体验目标|定位|目标卡|需求卡|概念简报/.test(k))return ['设计目标与验收卡',null,['体验目标／对象','可观察行为及条件','目标指标／约束','验证方法与结论']];
 if(/作品集|作品案例|案例页|答辩/.test(k))return ['作品集案例记录',null,['项目问题／目标','个人贡献／方案取舍','过程文件／原始证据','结果／局限与复盘']];
 if(/参考板|参考卡|风格|情绪板/.test(k))return ['参考素材记录',null,['参考来源／链接','可借鉴特征','用于本课的方案','许可／限制']];
 if(/配置|参数|ID|字典|接口字段/.test(k))return ['配置与字段规格表',null,['字段／ID','类型、单位与范围','默认值／示例','异常校验与备注']];
 if(/测试|用例|缺陷|验收|回归/.test(k))return ['测试与结果记录表',null,['用例ID／版本','前置／操作','预期／实际结果','结论／负责人']];
 return ['设计与验证记录',null,['记录项','输入与条件','方案/实际结果','验收与依据']];
}
function v40TemplateSpec(it,m,t,stage,p){
 const type=ed29DocType(it,stage)||(/GDD/.test(it.output)?ed29DocTypes.find(x=>x[0]==='设计规格／GDD'):/工作簿|参数模型|数值模型|库存模型|成长模型|计算模型/.test(it.output)?ed29DocTypes.find(x=>x[0]==='伤害／成长计算工作簿'):/卡|笔记|登记|报告|计划|说明|方案|规范|记录|清单|字典|表|评审|验收|简报|文档|复盘|摘要|答卷|案例页|作品案例|实验结论|契约|需求规格|问题优先级|参数前后对照/.test(it.output)?v40FallbackDocType(it):null);if(!type)return null;let [name,_,cols]=type,sheet=/表|工作簿|清单|看板|口径|矩阵/.test(name);
 return {title:it.output,role:ed29Role(t,stage),cols,rows:Array.from({length:3},()=>cols.map(()=>'')),purpose:'',task:'',evidence:'',sheet,file:v40FileName(it.output)+(sheet?'.xlsx':'.docx'),template:true,kind:name};
}
function v40TemplateHtml(it,m,t,stage,p,key){
 const spec=v40TemplateSpec(it,m,t,stage,p);if(!spec)return '';
 return '<section class="v40-template" data-v40-template="'+esc(key)+'" data-v40-spec="'+esc(JSON.stringify(spec))+'"><div class="v40-artifact-head"><div><small>EDITABLE TEMPLATE</small><h4>'+esc(spec.kind)+' · '+esc(it.output)+'</h4></div><span class="tag">'+(spec.sheet?'Excel':'Word')+'</span></div><p>先填写自己的项目目标、实际任务和可核验记录，再下载保存。以下为空白模板，示例与正式稿分开。</p><label>目的与范围<textarea data-v40-field="purpose" rows="2" placeholder="写清本次要解决的问题、范围和假设"></textarea></label><label>执行任务与操作<textarea data-v40-field="task" rows="3" placeholder="记录实际步骤、参数或选择"></textarea></label><div class="v40-table-wrap"><table class="v40-template-table"><thead><tr>'+spec.cols.map(c=>'<th>'+esc(c)+'</th>').join('')+'<th>操作</th></tr></thead><tbody data-v40-rows></tbody></table></div><div class="v40-artifact-actions"><button type="button" class="secondary" data-v40-add-row>＋增加一行</button></div><label>验证结果／附件链接<textarea data-v40-field="evidence" rows="3" placeholder="填写测试、结果、失败原因、截图/源文件路径"></textarea></label><div class="v40-artifact-actions"><button type="button" data-v40-template-download>下载填写版 '+(spec.sheet?'Excel（.xlsx）':'Word（.docx）')+'</button><button type="button" class="secondary" data-v40-blank-download>下载空白模板</button><small class="v40-save-label">草稿保存在当前浏览器</small></div></section>';
}
function v40BindTemplate(root){
 for(const section of root.querySelectorAll('[data-v40-template]')){
  const spec=JSON.parse(section.dataset.v40Spec),key='gcl-v40-doc:'+section.dataset.v40Template,saved=v40LoadLocal(key,null),data={...spec,...(saved||{})};data.rows=Array.isArray(data.rows)?data.rows.slice(0,25).map(row=>spec.cols.map((_,i)=>String(row[i]??''))):spec.rows;
  if(!data.rows.length)data.rows=[spec.cols.map(()=> '')];
  const body=section.querySelector('[data-v40-rows]'),save=()=>v40SaveLocal(key,{purpose:data.purpose,task:data.task,evidence:data.evidence,rows:data.rows});
  function drawRows(){body.innerHTML=data.rows.map((r,i)=>'<tr>'+r.map((v,j)=>'<td><textarea aria-label="'+esc(spec.cols[j]+' 第'+(i+1)+'行')+'" rows="2" data-v40-cell="'+i+':'+j+'">'+esc(v)+'</textarea></td>').join('')+'<td><button type="button" class="secondary" data-v40-del-row="'+i+'" aria-label="删除第'+(i+1)+'行">×</button></td></tr>').join('')}
  for(const input of section.querySelectorAll('[data-v40-field]')){input.value=data[input.dataset.v40Field]||'';input.addEventListener('input',()=>{data[input.dataset.v40Field]=input.value;save()})}
  body.addEventListener('input',e=>{const cell=e.target.dataset.v40Cell;if(!cell)return;let [i,j]=cell.split(':').map(Number);data.rows[i][j]=e.target.value;save()});
  body.addEventListener('click',e=>{const b=e.target.closest('[data-v40-del-row]');if(b&&data.rows.length>1){data.rows.splice(+b.dataset.v40DelRow,1);drawRows();save()}});
  section.querySelector('[data-v40-add-row]').onclick=()=>{if(data.rows.length<25){data.rows.push(spec.cols.map(()=>''));drawRows();save()}};
  section.querySelector('[data-v40-template-download]').onclick=()=>v40Download(ed29Package({...spec,purpose:data.purpose||'［待填写］',task:data.task||'［待填写］',evidence:data.evidence||'［待填写］',rows:data.rows.map(r=>r.map(v=>v||'［待填写］'))}),spec.file);
  section.querySelector('[data-v40-blank-download]').onclick=()=>v40Download(ed29Package({...spec,purpose:'［待填写］',task:'［待填写］',evidence:'［待填写］',rows:spec.rows.map(r=>r.map(()=> '［待填写］'))}),v40FileName(spec.title)+'-空白模板'+(spec.sheet?'.xlsx':'.docx'));
  drawRows();
 }
}
function v40FlowNeeded(it,m,stage){return ed29HasFlow(it,m,stage)||/流程|关系|状态|结构|回路|循环|依赖|节点|机制图|时间轴|时序|图谱|路径|布局图|逻辑图|类图|气泡图|节奏图|用户旅程|问题树|行为树|WBS|甘特图|架构|机制拆解图|操作决策图|因果/.test(it.output+' '+it.theme)}
function v40GraphSeed(it,m,t,stage,p,topic){
 const name=it.theme+' '+it.output,role=ed29Role(t,stage),handoff=/对接|交接|协作|跨岗|接口|审批|移交|管线|集成|验收|导入|导出|资源规范/.test(name);
 let titles=topic.graph,details=['输入/前置条件','执行与关键条件','产生可观察状态或数据','核验并反馈'];
 if(handoff){const f=ed29FlowData(t,stage);titles=[f[0],f[2],f[4],f[6]];details=[f[1],it.output+'；'+f[3],f[5],f[7]]}
 if(/状态|规则|触发|异常|事件/.test(name)&&!handoff){titles=['当前状态','触发事件','检查条件','更新或拒绝'];details=['读取当前事实/ID','输入动作与来源','验证前置和边界','记录结果和反馈；非法不变']}
 if(/循环|回路|因果|资源流/.test(name)&&!handoff){titles=['起始资源/状态','玩家行动','系统结果','下一轮'];details=['存量、约束','消耗、事件','产出、状态变化','反馈到下一次选择']}
 if(/分支|任务状态|对白/.test(name)&&!handoff){titles=['前置任务','玩家选择','分支结果A','分支结果B'];details=['未接取/可接取','条件、对话ID','保存选择事实','保存其他结果']}
 const branch=/分支|任务状态|对白/.test(name)&&!handoff,pos=branch?[[12,145],[345,145],[678,30],[678,260]]:[[40,40],[500,40],[500,205],[40,205]];const nodes=titles.map((label,i)=>({id:'n'+(i+1),label,detail:details[i]||'',x:(pos[i]||[i%2===0?40:500,40+Math.floor(i/2)*165])[0],y:(pos[i]||[40,40+Math.floor(i/2)*165])[1]}));
 const edges=/分支|任务状态|对白/.test(name)&&!handoff?[{id:'e1',from:'n1',to:'n2',label:'满足前置'},{id:'e2',from:'n2',to:'n3',label:'选择A'},{id:'e3',from:'n2',to:'n4',label:'选择B'}]:nodes.slice(0,-1).map((n,i)=>({id:'e'+(i+1),from:n.id,to:nodes[i+1].id,label:i===0?'输入':i===1?'执行':'确认'}));
 if(/循环|回路|因果/.test(name)&&!handoff)edges.push({id:'e'+(edges.length+1),from:nodes.at(-1).id,to:nodes[0].id,label:'反馈'});
 return {nodes,edges,nextN:nodes.length+1,nextE:edges.length+1};
}
function v40FlowHtml(it,m,t,stage,p,topic,key){
 if(!v40FlowNeeded(it,m,stage))return '';
 const graph=v40GraphSeed(it,m,t,stage,p,topic);
 return '<section class="v40-flow-editor" data-v40-flow="'+esc(key)+'" data-v40-graph="'+esc(JSON.stringify(graph))+'"><div class="v40-artifact-head"><div><small>FLOWCHART WORKBENCH</small><h4>可编辑流程／关系图 · '+esc(it.output)+'</h4></div></div><p>初始图是本课的结构示意。可拖动节点、修改节点说明与箭头条件，增加或删除节点，导出后在 diagrams.net / Draw.io 继续编辑。图中的箭头必须代表真实的事件、条件或依赖。</p><div class="v40-flow-canvas"><svg viewBox="0 0 960 420" role="img" aria-label="可拖动编辑的关系图" data-v40-svg></svg></div><div class="v40-flow-controls"><div><label>选择节点<select data-v40-node></select></label><label>节点名称<input data-v40-label maxlength="80"></label><label>节点说明<textarea data-v40-detail rows="2"></textarea></label><div class="v40-artifact-actions"><button type="button" data-v40-node-add>新增节点</button><button type="button" class="secondary" data-v40-node-delete>删除所选节点</button></div></div><div><label>起始节点<select data-v40-from></select></label><label>目标节点<select data-v40-to></select></label><label>箭头条件<input data-v40-edge-label placeholder="例：校验通过" maxlength="65"></label><button type="button" data-v40-edge-add>添加连接</button><div class="v40-edge-list" data-v40-edges></div></div></div><div class="v40-artifact-actions"><button type="button" data-v40-flow-drawio>下载 Draw.io 源文件</button><button type="button" class="secondary" data-v40-flow-svg>下载 SVG 图</button><span class="v40-save-label">修改自动保存</span></div><p class="v40-flow-status" role="status"></p></section>';
}
function v40GraphDrawio(graph,title){
 const x=v40EscapeXML,nodeIds=new Set(graph.nodes.map(n=>n.id));
 const cells=graph.nodes.map(n=>'<mxCell id="'+x(n.id)+'" value="'+x(n.label+(n.detail?'\n'+n.detail:''))+'" style="rounded=1;whiteSpace=wrap;html=0;fillColor=#d5e8f6;strokeColor=#547a99;" vertex="1" parent="1"><mxGeometry x="'+Math.round(n.x)+'" y="'+Math.round(n.y)+'" width="270" height="108" as="geometry"/></mxCell>').join('')+graph.edges.filter(e=>nodeIds.has(e.from)&&nodeIds.has(e.to)).map(e=>'<mxCell id="'+x(e.id)+'" value="'+x(e.label)+'" style="edgeStyle=orthogonalEdgeStyle;rounded=0;html=0;endArrow=block;endFill=1;" edge="1" parent="1" source="'+x(e.from)+'" target="'+x(e.to)+'"><mxGeometry relative="1" as="geometry"/></mxCell>').join('');
 return '<?xml version="1.0" encoding="UTF-8"?><mxfile host="app.diagrams.net"><diagram name="'+x(title)+'"><mxGraphModel dx="960" dy="420" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1169" pageHeight="827" math="0" shadow="0"><root><mxCell id="0"/><mxCell id="1" parent="0"/>'+cells+'</root></mxGraphModel></diagram></mxfile>';
}
function v40GraphHeight(g){return Math.max(g.height||420,...g.nodes.map(n=>n.y+125))}
function v40NewNodePosition(g){for(let r=0;r<12;r++)for(let x of [20,345,670]){let y=18+r*135;if(!g.nodes.some(n=>x<n.x+282&&x+282>n.x&&y<n.y+120&&y+120>n.y))return {x,y}}return{x:20,y:v40GraphHeight(g)+15}}
function v40GraphSVG(graph){
 const map=new Map(graph.nodes.map(n=>[n.id,n])),x=esc,split=(s,max)=>{let arr=Array.from(String(s||'')),out=[];for(let i=0;i<arr.length;i+=max)out.push(arr.slice(i,i+max).join(''));return out};
 const lines=graph.edges.map(e=>{const a=map.get(e.from),b=map.get(e.to);if(!a||!b)return '';let ac=[a.x+135,a.y+54],bc=[b.x+135,b.y+54],dx=bc[0]-ac[0],dy=bc[1]-ac[1],dist=Math.hypot(dx,dy)||1,k1=Math.min(Math.abs(135/(dx||.0001)),Math.abs(54/(dy||.0001))),start=[ac[0]+dx*k1,ac[1]+dy*k1],end=[bc[0]-dx*k1,bc[1]-dy*k1];if(e.from===e.to)return '';
 return '<line x1="'+start[0]+'" y1="'+start[1]+'" x2="'+end[0]+'" y2="'+end[1]+'" stroke="#74b5da" stroke-width="3" marker-end="url(#v40-arrow)"/><text x="'+((start[0]+end[0])/2)+'" y="'+((start[1]+end[1])/2-8)+'" text-anchor="middle" font-size="15" fill="#ffd39c" stroke="#17232d" stroke-width="3" paint-order="stroke">'+x(e.label.slice(0,24))+'</text>'}).join('');
 const nodes=graph.nodes.map(n=>'<g data-v40-nodeid="'+x(n.id)+'" transform="translate('+n.x+' '+n.y+')"><rect width="270" height="108" rx="10" fill="#253c52" stroke="#92c8e9" stroke-width="2"/>'+split(n.label,15).slice(0,2).map((s,i)=>'<text x="14" y="'+(24+i*20)+'" fill="#f2f8ff" font-size="19" font-weight="700">'+x(s)+'</text>').join('')+split(n.detail,20).slice(0,2).map((s,i)=>'<text x="14" y="'+(70+i*17)+'" fill="#cbdce9" font-size="14">'+x(s)+'</text>').join('')+'</g>').join('');
 return '<defs><marker id="v40-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L6,3 L0,6 Z" fill="#74b5da"/></marker></defs><rect width="960" height="'+v40GraphHeight(graph)+'" fill="#16212e"/>'+lines+nodes;
}
function v40BindFlow(root){
 for(const section of root.querySelectorAll('[data-v40-flow]')){
  const key='gcl-v40-flow:'+section.dataset.v40Flow,seed=JSON.parse(section.dataset.v40Graph),saved=v40LoadLocal(key,null);let g=saved&&Array.isArray(saved.nodes)&&Array.isArray(saved.edges)?saved:seed;let selected=g.nodes[0]?.id,drag=null;
  const svg=section.querySelector('[data-v40-svg]'),nodeSel=section.querySelector('[data-v40-node]'),label=section.querySelector('[data-v40-label]'),detail=section.querySelector('[data-v40-detail]'),from=section.querySelector('[data-v40-from]'),to=section.querySelector('[data-v40-to]'),edgeLabel=section.querySelector('[data-v40-edge-label]'),status=section.querySelector('.v40-flow-status');
  const save=()=>v40SaveLocal(key,g),say=s=>status.textContent=s;
  function draw(){svg.setAttribute('viewBox','0 0 960 '+v40GraphHeight(g));svg.innerHTML=v40GraphSVG(g);svg.querySelector('[data-v40-nodeid="'+selected+'"] rect')?.setAttribute('stroke','#ffb36a');}
  function selectors(){const opts=g.nodes.map(n=>'<option value="'+esc(n.id)+'">'+esc(n.label||n.id)+'</option>').join(''),prevFrom=from.value,prevTo=to.value;nodeSel.innerHTML=from.innerHTML=to.innerHTML=opts;if(!g.nodes.some(n=>n.id===selected))selected=g.nodes[0]?.id;nodeSel.value=selected||'';from.value=g.nodes.some(n=>n.id===prevFrom)?prevFrom:g.nodes[0]?.id;to.value=g.nodes.some(n=>n.id===prevTo)?prevTo:(g.nodes[1]?.id||g.nodes[0]?.id);let n=g.nodes.find(x=>x.id===selected);label.value=n?.label||'';detail.value=n?.detail||'';section.querySelector('[data-v40-edges]').innerHTML=g.edges.map(e=>'<div><span>'+esc((g.nodes.find(n=>n.id===e.from)?.label||e.from)+' → '+(g.nodes.find(n=>n.id===e.to)?.label||e.to)+' · '+e.label)+'</span><button type="button" class="secondary" data-v40-edge-del="'+esc(e.id)+'" aria-label="删除连线">×</button></div>').join('');draw()}
  nodeSel.onchange=()=>{selected=nodeSel.value;selectors()};label.oninput=()=>{let n=g.nodes.find(x=>x.id===selected);if(n){n.label=label.value;nodeSel.selectedOptions[0].textContent=label.value||n.id;draw();save()}};label.onchange=selectors;detail.oninput=()=>{let n=g.nodes.find(x=>x.id===selected);if(n){n.detail=detail.value;draw();save()}};
  section.querySelector('[data-v40-node-add]').onclick=()=>{if(g.nodes.length>=12){say('最多12个节点；请先整理结构。');return}let id='n'+g.nextN++,i=g.nodes.length;g.nodes.push({id,label:'新节点',detail:'',...v40NewNodePosition(g)});selected=id;g.height=v40GraphHeight(g);selectors();save();say('已新增节点。')};
  section.querySelector('[data-v40-node-delete]').onclick=()=>{if(g.nodes.length<=1){say('至少保留一个节点。');return}g.nodes=g.nodes.filter(n=>n.id!==selected);g.edges=g.edges.filter(e=>e.from!==selected&&e.to!==selected);selectors();save();say('已删除节点及关联连线。')};
  section.querySelector('[data-v40-edge-add]').onclick=()=>{if(from.value===to.value){say('请选择两个不同节点。');return}if(g.edges.length>=24){say('最多24条连线。');return}if(g.edges.some(e=>e.from===from.value&&e.to===to.value&&e.label===edgeLabel.value)){say('相同连线已存在。');return}g.edges.push({id:'e'+g.nextE++,from:from.value,to:to.value,label:edgeLabel.value.trim()||'条件/流向'});selectors();save();say('已添加连线。')};
  section.querySelector('[data-v40-edges]').onclick=e=>{let b=e.target.closest('[data-v40-edge-del]');if(b){g.edges=g.edges.filter(x=>x.id!==b.dataset.v40EdgeDel);selectors();save()}};
  function point(e){let r=svg.getBoundingClientRect();return [(e.clientX-r.left)*960/r.width,(e.clientY-r.top)*v40GraphHeight(g)/r.height]}
  svg.addEventListener('pointerdown',e=>{let node=e.target.closest('[data-v40-nodeid]');if(!node)return;let n=g.nodes.find(x=>x.id===node.dataset.v40Nodeid);if(!n)return;selected=n.id;let [x,y]=point(e);g.height=v40GraphHeight(g);drag={id:n.id,dx:x-n.x,dy:y-n.y};svg.setPointerCapture(e.pointerId);selectors();e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(!drag)return;let n=g.nodes.find(x=>x.id===drag.id),[x,y]=point(e);if(n){n.x=Math.max(8,Math.min(682,x-drag.dx));n.y=Math.max(8,Math.min(v40GraphHeight(g)-116,y-drag.dy));draw()}});
  const finish=()=>{if(drag){drag=null;save()}};svg.addEventListener('pointerup',finish);svg.addEventListener('pointercancel',finish);
  section.querySelector('[data-v40-flow-drawio]').onclick=()=>v40Download(new Blob([v40GraphDrawio(g,'课堂流程图')],{type:'application/xml;charset=utf-8'}),'课堂流程图.drawio');
  section.querySelector('[data-v40-flow-svg]').onclick=()=>v40Download(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 '+v40GraphHeight(g)+'">'+v40GraphSVG(g)+'</svg>'],{type:'image/svg+xml;charset=utf-8'}),'课堂流程图.svg');
  selectors();
 }
}
