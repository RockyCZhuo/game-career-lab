/* V46 state, inter-lesson persistence and accessible task UI. */
function gcl46StateValid(data,id){
 if(!data||data.id!==id||data.schema!=='gcl-workbench-v46'||data.kind!==gcl46Catalog[id].kind||!data.saves||!data.notes||!Array.isArray(data.logs))return false;
 if(data.kind==='system')return Array.isArray(data.nodes)&&data.nodes.length<=14&&data.nodes.every(n=>Number.isInteger(n.id)&&typeof n.name==='string'&&Object.hasOwn(gcl46Types,n.type))&&Array.isArray(data.edges)&&data.edges.every(e=>Number.isInteger(e.from)&&Number.isInteger(e.to)&&typeof e.label==='string')&&Array.isArray(data.loops)&&data.loops.length===4&&data.loops.every(l=>typeof l.name==='string'&&Number.isFinite(l.interval)&&Number.isFinite(l.dep))&&data.models&&['engine','economy','ecology'].every(k=>data.models[k]&&['start','inflow','outflow','cap'].every(z=>Number.isFinite(data.models[k][z])))&&data.feedback&&['start','input','reinforce','balance','delay'].every(k=>Number.isFinite(data.feedback[k]))&&data.modelRuns&&data.feedbackRuns;
 if(data.kind==='numeric')return Array.isArray(data.sequence)&&data.sequence.length===gcl46Seq.length&&new Set(data.sequence).size===gcl46Seq.length&&data.sequence.every(n=>gcl46Seq.includes(n))&&data.values&&Object.keys(gcl46Seed(id).values).every(k=>Number.isFinite(data.values[k]))&&data.cases&&data.probRuns;
 return Array.isArray(data.nodes)&&data.nodes.length<=30&&data.nodes.every(n=>Number.isInteger(n.id)&&Number.isInteger(n.x)&&Number.isInteger(n.y)&&n.x>=0&&n.x<8&&n.y>=0&&n.y<6&&Object.hasOwn(gcl46NodeTypes,n.type)&&typeof n.name==='string')&&Array.isArray(data.edges)&&data.edges.every(e=>Number.isInteger(e.from)&&Number.isInteger(e.to)&&Object.hasOwn(gcl46EdgeTypes,e.type))&&['walls','landmarks','viewpoints'].every(k=>Array.isArray(data[k])&&data[k].length<=48&&data[k].every(n=>Number.isInteger(n.x)&&Number.isInteger(n.y)&&n.x>=0&&n.x<8&&n.y>=0&&n.y<6))&&data.trials;
}
function gcl46Normalize(data,id){
 if(!gcl46StateValid(data,id))throw Error('不是本工作台的有效项目文件。');
 let s=gcl46Copy(data),base=gcl46Seed(id);
 s.logs=s.logs.filter(x=>x&&typeof x.text==='string').slice(-80);
 s.notes=Object.fromEntries(Object.entries(s.notes).filter(([k,v])=>/^[0-3]$/.test(k)&&typeof v==='string').map(([k,v])=>[k,v.slice(0,4000)]));
 if(s.kind==='numeric'){let x=s.values,range={attack:[0,1000],coef:[0,5],armor:[0,1000],ratio:[0,1],hit:[0,1],crit:[0,1],mult:[1,5],seed:[0,4294967295],samples:[100,20000],interval:[.1,5],skillEvery:[1,20],skillMult:[1,4],hp:[1,20000]};for(const [k,v] of Object.entries(range))x[k]=gcl46N(x[k],...v);for(const k of ['seed','samples','skillEvery'])x[k]=Math.round(x[k]);}
 if(s.kind==='system'){s.loops.forEach((l,i)=>{l.interval=gcl46N(l.interval,1,604800);l.dep=Math.round(gcl46N(l.dep,-1,3))});for(const x of Object.values(s.models)){x.cap=gcl46N(x.cap,1,100);x.start=gcl46N(x.start,0,x.cap);x.inflow=gcl46N(x.inflow,0,20);x.outflow=gcl46N(x.outflow,0,20)}let f=s.feedback;f.start=gcl46N(f.start,0,100);f.input=gcl46N(f.input,0,20);f.reinforce=gcl46N(f.reinforce,0,1);f.balance=gcl46N(f.balance,0,1);f.delay=Math.round(gcl46N(f.delay,0,8))}
 if(s.nodes)s.nextId=Math.max(1,...s.nodes.map(n=>n.id+1));
 // Clear derived runtime results on import. Recompute locally before claiming completion.
 for(const k of ['graphRun','timeRun','damageRun','ttkRun','layoutRun','sightRun','active'])if(Object.hasOwn(s,k))s[k]=null;
 for(const k of ['modelRuns','feedbackRuns','probRuns','cases','trials'])if(Object.hasOwn(s,k))s[k]={};
 s.saves={};return s
}
function gcl46Evidence(s,i){
 const meta=gcl46Catalog[s.id].tasks[i],checks=gcl46Checks(s,i),data=s.kind==='system'?[{nodes:s.nodes,edges:s.edges,result:s.graphRun},{loops:s.loops,result:s.timeRun},{models:s.models,results:s.modelRuns},{feedbackRuns:s.feedbackRuns}][i]:s.kind==='numeric'?[{sequence:s.sequence,cases:s.cases},{model:s.values,result:s.damageRun},{model:s.values,results:s.probRuns},{model:s.values,result:s.ttkRun}][i]:[{nodes:s.nodes,edges:s.edges},{nodes:s.nodes,edges:s.edges},{landmarks:s.landmarks,viewpoints:s.viewpoints,walls:s.walls,result:s.sightRun},{nodes:s.nodes,edges:s.edges,walls:s.walls,trials:s.trials}][i];
 return {schema:'GCL-V46-Lesson-Evidence',id:s.id,lesson:i+1,title:meta[0],output:meta[4],version:s.version,checks,notes:s.notes[i]||'',data:gcl46Copy(data),time:new Date().toISOString()}
}
function gcl46Mount(id,i){
 const meta=gcl46Catalog[id],task=meta.tasks[i],root=$('#sl-lab-content');if(!root)return;
 let s=gcl46Load(id);if(!gcl46StateValid(s,id))s=gcl46Seed(id);
 let ui={tool:i===2?'landmark':i===3?'play':'link',edgeType:'main',model:'engine',message:''};
 root.innerHTML='<section class="gcl46-workbench"><div class="gcl46-header"><div><span class="gcl46-kicker">岗位项目 · '+esc(meta.role)+'</span><h2>'+esc(meta.name)+'</h2></div><span data-gcl46-version>项目版本 '+s.version+'</span></div><div class="gcl46-steps" data-gcl46-steps></div><div class="gcl46-brief"><div><h3>'+String(i+1).padStart(2,'0')+' · '+esc(task[0])+'</h3><p>'+esc(task[1])+'</p><p><b>怎么做：</b>'+esc(task[2])+'</p><p><b>完成条件：</b>'+esc(task[3])+'</p></div><aside><b>本课交付</b><p>'+esc(task[4])+'</p><small>'+ (i===0?'从示范小样开始，完成后保存。':s.saves[i-1]?'已读取前课保存成果；在同一项目上继续。':'目前使用示范初始材料；可返回上一课补充。')+'</small></aside></div><div class="gcl46-controls" data-gcl46-body></div><p data-gcl46-message role="status" class="gcl46-status">开始操作，查看实时检查。</p><section class="gcl46-checks"><h3>当前任务检查</h3><ul data-gcl46-checks></ul><label>我的分析或设计理由<textarea rows="3" maxlength="4000" data-gcl46-note placeholder="写下你改变的内容、结果，以及下一课需要沿用的部分。">'+esc(s.notes[i]||'')+'</textarea></label><div class="gcl46-mode">'+gcl46Btn('保存本课成果','save')+((typeof gcl103Flows!=='undefined'&&gcl103Flows[meta.role])?'':gcl46Btn('写入实践作业','transfer'))+gcl46Btn('下载本课成果 JSON','download')+gcl46Btn('下载可编辑图表','artifact')+'</div><small data-gcl46-saved></small></section><details class="gcl46-project-actions"><summary>项目文件与操作记录</summary><p>同一阶段四节课共用当前浏览器中的项目状态；下载项目后可在另一台设备继续。导入只恢复可编辑数据，结果需重新计算。</p><div class="gcl46-mode">'+gcl46Btn('导出整个阶段项目','export')+'<label class="gcl46-file">导入项目<input type="file" data-gcl46-import accept="application/json,.json"></label>'+gcl46Btn('恢复原始示范','reset')+'</div><ul data-gcl46-logs></ul></details></section>';
 const body=root.querySelector('[data-gcl46-body]'),message=root.querySelector('[data-gcl46-message]'),note=root.querySelector('[data-gcl46-note]');
 function renderChecks(){let checks=gcl46Checks(s,i),all=checks.every(x=>x.ok);
 root.querySelector('[data-gcl46-checks]').innerHTML=checks.map(x=>'<li class="'+(x.ok?'pass':'fail')+'"><span>'+(x.ok?'✓':'○')+'</span><div>'+esc(x.name)+(x.detail?'<small>'+esc(x.detail)+'</small>':'')+'</div></li>').join('');
 root.querySelector('[data-gcl46-saved]').textContent=(s.saves[i]?'已有保存记录 · '+s.saves[i].time.slice(0,10):'尚未保存本课成果')+'；'+(all?'当前验收条件已满足。':'检查未通过的项目后继续调整。');
 root.querySelector('[data-gcl46-steps]').innerHTML=meta.tasks.map((x,j)=>'<div class="'+(j===i?'current':'')+'"><span>'+(j+1)+'</span><strong>'+esc(x[0])+'</strong><small>'+(s.saves[j]?'✓ 已保存':'待完成')+'</small></div>').join('');
 root.querySelector('[data-gcl46-version]').textContent='项目版本 '+s.version;
 }
 function render(){body.innerHTML=gcl46RenderBody(s,i,ui);message.textContent=ui.message||'根据上方任务操作；检查结果会更新。';root.querySelector('[data-gcl46-logs]').innerHTML=s.logs.slice(-8).map(x=>'<li>'+esc(x.text)+'</li>').join('')||'<li>暂无操作。</li>';renderChecks()}
 function validate(){let checks=gcl46Checks(s,i);if(!checks.every(x=>x.ok)){ui.message='还有验收项未满足。请完成本课操作并填写需要的观察。';render();return null}return gcl46Evidence(s,i)}
 function download(data,name){v40Download(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),name)}
 function save(){let e=validate();if(!e)return null;s.version++;e.version=s.version;s.saves[i]={time:e.time,output:e.output,version:s.version,evidence:e};gcl46Log(s,'本课成果已保存：'+task[4]);ui.message='已保存项目版本 '+s.version+'；下一课自动读取。';render();return e}
 root.onclick=e=>{const b=e.target.closest('[data-gcl46-act]');if(!b||!root.contains(b))return;const action=b.dataset.gcl46Act,arg=b.dataset.arg;
  if(action==='save'){save();return}
  if(action==='transfer'){let record=save();if(!record)return;if(parent===window){ui.message='目前在独立工作台；可下载成果后填入课时的实践作业。';render();return}parent.postMessage({type:'gcl46-evidence-transfer',id,lesson:i+1,record},location.origin==='null'?'*':location.origin);ui.message='成果已发送到课时作业，仍需核对正式作品的其他验收项。';render();return}
  if(action==='artifact'){if(!validate())return;const a=gcl46Artifact(s,i);v40Download(new Blob([a.content],{type:a.type}),a.name);return}
  if(action==='download'){let record=validate();if(record)download(record,'GCL-'+id+'-lesson-'+(i+1)+'.json');return}
  if(action==='export'){download(s,'GCL-'+id+'-project.json');return}
  if(action==='reset'){if(!confirm('恢复本阶段示范将清除四课共享的当前项目与保存记录。建议先导出，确认恢复？'))return;s=gcl46Seed(id);gcl46Store(s);note.value='';ui.message='已恢复原始示范。';render();return}
  gcl46Act(s,i,ui,action,arg);render()
 };
 function handleField(e){let x=e.target,k=x.dataset.gcl46Field||x.dataset.gcl46Text||x.dataset.gcl46Select;if(!k)return;if(x.type==='number'&&x.value==='')return;gcl46SetField(s,i,ui,k,x.value,x);message.textContent='参数已更新；需要时重新运行检查。';if(k.startsWith('edgeKind:'))render();else renderChecks()}
 body.oninput=e=>{if(e.target.matches('input[data-gcl46-field],input[data-gcl46-text]'))handleField(e)};
 body.onchange=e=>{if(e.target.matches('select[data-gcl46-select]'))handleField(e)};
 note.oninput=()=>{s.notes[i]=note.value;gcl46Store(s);renderChecks()};
 root.querySelector('[data-gcl46-import]').onchange=async e=>{let file=e.target.files?.[0];if(!file)return;try{if(file.size>4e6)throw Error('项目文件过大');let data=gcl46Normalize(JSON.parse(await file.text()),id);if(!confirm('导入将替换本阶段当前项目。确认继续？'))return;s=data;gcl46Store(s);note.value=s.notes[i]||'';ui.message='已导入可编辑项目。请重新运行对应课时验收。';render()}catch(err){ui.message='导入失败：'+err.message;render()}finally{e.target.value=''}};
 window.gcl46Read=()=>({id,lesson:i+1,state:gcl46Copy(s),checks:gcl46Checks(s,i)});
 render()
}
/* Professional output formats in addition to the resumable JSON project. */
function gcl46Csv(rows){return '\uFEFF'+rows.map(row=>row.map(x=>{let s=String(x??'');if(typeof x==='string'&&/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}).join(',')).join('\r\n')}
function gcl46Artifact(s,i){
 const output=gcl46Catalog[s.id].tasks[i][4];
 const graph=(nodes,edges)=>({content:v40GraphDrawio({nodes,edges},output),type:'application/xml;charset=utf-8',name:output+'.drawio'});
 const csv=rows=>({content:gcl46Csv(rows),type:'text/csv;charset=utf-8',name:output+'.csv'});
 if(s.kind==='system'&&i===0)return graph(s.nodes.map((n,j)=>({id:'n'+n.id,label:n.name,detail:gcl46Types[n.type],x:20+j%3*330,y:20+Math.floor(j/3)*140})),s.edges.map((e,j)=>({id:'e'+j,from:'n'+e.from,to:'n'+e.to,label:e.label})));
 if(s.kind==='system'&&i===1)return graph(s.loops.map((n,j)=>({id:'n'+j,label:n.name,detail:n.interval+'秒触发一次',x:20+j%2*330,y:20+Math.floor(j/2)*140})),s.loops.flatMap((n,j)=>n.dep>=0?[{id:'e'+j,from:'n'+n.dep,to:'n'+j,label:'先行依赖'}]:[]));
 if(s.kind==='system'&&i===2)return csv([['模型','轮','产出','消耗','库存','等级'],...Object.entries(s.modelRuns).flatMap(([k,r])=>r.result.rows.map(x=>[gcl46ModelNames[k],...x]))]);
 if(s.kind==='system'&&i===3)return csv([['步','方案 A','方案 B'],...s.feedbackRuns.A.result.rows.map((x,j)=>[j,x,s.feedbackRuns.B.result.rows[j]])]);
 if(s.kind==='numeric'&&i===0)return csv([['用例','阶段','结果'],...Object.entries(s.cases).flatMap(([k,r])=>r.trace.map(x=>[k,...x]))]);
 if(s.kind==='numeric'&&i===1)return csv([['攻击输入','减法伤害','比例伤害'],...s.damageRun.curve]);
 if(s.kind==='numeric'&&i===2)return csv([['判定方案','互斥结果','理论概率','样本数','实测概率'],...Object.entries(s.probRuns).flatMap(([k,r])=>['未命中','普通命中','暴击'].map((x,j)=>[k,x,r.theory[j],r.counts[j],r.actual[j]]))]);
 if(s.kind==='numeric'&&i===3)return csv([['次数','时间/秒','类型','判定','伤害','剩余生命'],...s.ttkRun.result.rows]);
 if(s.kind==='level'&&i<=1)return graph(s.nodes.map(n=>({id:'n'+n.id,label:n.name,detail:gcl46NodeTypes[n.type],x:30+n.x*310,y:20+n.y*140})),s.edges.map((e,j)=>({id:'e'+j,from:'n'+e.from,to:'n'+e.to,label:gcl46EdgeTypes[e.type]})));
 if(s.kind==='level'&&i===2)return csv([['观察点','地标','视线'],...s.sightRun.rows]);
 return csv([['版本','步数','回退','阻塞','路径（节点ID）'],...['A','B'].map(k=>{let t=s.trials[k];return [k,t.steps,t.backtrack,t.blocked,t.path.join(' → ')]})])
}
