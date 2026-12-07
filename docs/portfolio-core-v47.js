/* V47: role portfolio projects. Course products are accumulated in one original project per target role. */
const gcl47ProjectKey='gcl-role-projects-v47';
let gcl47Projects=v40LoadLocal(gcl47ProjectKey,{});
const gcl47RoleFocus={
 '系统策划':['可运行或可点击系统原型','循环、状态、经济、配置、接口与测试文件','说明一个完整循环与异常恢复，展示两次迭代'],
 '数值策划':['可复算的数值工作簿','成长、战斗、资源、概率、配置与监控表','现场调整参数，复算差异并说明取舍'],
 '战斗策划':['原创可玩战斗遭遇','动作时序、技能表、敌人行为、测试对照','实机录制与帧窗、反馈、调优的证据'],
 '关卡策划':['原创可玩白盒关卡','拓扑、尺度、节奏、遭遇、脚本与试玩数据','从布局草图到两轮迭代的差异'],
 '玩法策划':['可玩原创机制原型','规则、核心循环、变体与试玩记录','说明获胜条件、策略、问题及改进'],
 '任务策划':['可玩的原创NPC任务链','任务图、条件、对白、脚本与异常用例','演示正常、分支及失败恢复路径'],
 '剧情/文案策划':['原创短篇互动叙事','世界观、角色小传、对白、分支及文本表','播放具体选择路径，解释角色和叙事节拍'],
 '技术策划':['配置驱动的活动/任务工具','字段表、脚本、工具、联调及日志','展示可修改配置、错误提示与复用方式'],
 '角色原画':['原创角色概念设定集','参考研究、剪影、设计变体、三视图及材质分件','解释造型选择并展示可供3D制作的设计稿'],
 '场景原画':['原创场景概念设定集','空间、构图、光色、建筑细节、制作标注','展示主视图、分镜式空间与可制作设计'],
 '3D角色':['引擎可用原创角色','高低模、拓扑、UV、烘焙、PBR、变形及导入','展示转台、引擎效果、规格与性能'],
 '3D场景/道具':['模块化原创小场景套件','模型、模块、UV、材质、LOD、碰撞及实例','展示组装、复用和引擎性能'],
 '地编':['可漫游的原创场景','地形、模块、兴趣点、导航、植被和预算','录制主路漫游，展示编辑器数据与协作'],
 '灯光':['同场景两种实时照明氛围','参考、布光、曝光、色温、后期及性能','固定机位比较两种方案，附参数'],
 '绑定':['可动画可导出的原创Rig','骨架、控制器、约束、蒙皮、姿态与重定向','录制极限姿态和动画接收验证'],
 '动画':['游戏用原创角色动作集','参考、关键帧、曲线、移动、战斗和状态机','实机回放循环、过渡与事件时序'],
 '特效':['可触发的原创技能特效','形状、材质、粒子、时间轴、事件及预算','展示预警、命中、消散和性能对照'],
 '游戏UI/UX':['原创游戏界面及引擎原型','用户任务、IA、线框、状态、组件、响应式与测试','演示完整任务流、异常状态和两种屏幕'],
 '技术美术':['原创可调Shader与资产工具','材质、Shader、管线、脚本、集成和测量','展示参数变体、工具效率及质量对照'],
 '客户端开发':['可运行原创核心游戏工程','源代码、输入、状态、AI、资源、UI及测试','录制运行效果并提供可复现构建说明'],
 '服务端开发':['原创小型房间服务教学项目','协议、房间、状态、数据、日志及正常流程测试','展示本地合法业务场景和可复现服务说明'],
 '引擎/工具开发':['原创编辑器小工具或功能样件','接口、构建、图形功能、资产管线、测试及性能','展示安装、使用、错误提示与效率证据'],
 'QA测试':['原创或授权Demo的测试体系','需求、用例、缺陷、回归及质量报告','展示一条缺陷从发现、修订到复测的证据'],
 '游戏音频':['原创交互音频场景','声音素材、事件表、混音、空间、循环与集成','实机试听多类触发与状态转场'],
 'CG/过场动画':['原创30–60秒实时过场','剧本、分镜、Animatic、镜头、表演、灯光与成片','成片和源工程，展示镜头节奏与制作过程'],
 '游戏数据分析':['虚构游戏日志分析项目','指标、SQL、清洗、看板、实验设计及建议','展示从原始样本到可复算结果与结论'],
 '运营/发行':['原创游戏版本运营方案','产品用户分析、活动、渠道、素材与效果指标','明确预算、定位、目标和复盘依据'],
 '项目管理':['原创小型研发制作计划','章程、WBS、排期、责任、风险、变更及验收','展示一次依赖或变更的决策过程和版本影响']
};
function gcl47Get(t){return gcl47Projects[t.name]||{role:t.name,title:t.project.brief,description:t.project.scope,tools:t.tools,version:'v0.1',platform:'',summary:'',artifacts:{}}}
function gcl47Ensure(t){if(!gcl47Projects[t.name])gcl47Projects[t.name]=gcl47Get(t);gcl47Projects[t.name].artifacts||={};return gcl47Projects[t.name]}
function gcl47Persist(){try{localStorage.setItem(gcl47ProjectKey,JSON.stringify(gcl47Projects));return true}catch{return false}}
const gcl47StageNames=['公共基础与准备','专业基础与样件','岗位专项制作','整合与就业实战'];
const gcl47FolderNames=['01-基础准备','02-专业样件','03-岗位专项','04-项目整合'];
function gcl47Rows(t){return [...gclRouteRows(t),...gcl45ProjectRows(t)].map(x=>({...x,code:[x.s,x.mi,x.li].join('.'),artifactId:[x.s,x.mi,x.li].join('.')}))}
function gcl47Row(t,s,mi,li){return gcl47Rows(t).find(x=>x.s===s&&x.mi===mi&&x.li===li)}
function gcl47Artifact(t,row){return gcl47Get(t).artifacts?.[row.code]||{}}
function gcl47Safe(x){return String(x||'成果').replace(/[\\/:*?"<>|\x00-\x1f]/g,'-').replace(/\.{2,}/g,'-').trim().slice(0,80)||'成果'}
function gcl47Folder(row){return gcl47FolderNames[row.s]+'/'+String(row.mi+1).padStart(2,'0')+'-'+gcl47Safe(row.m.name)+'/'+String(row.li+1).padStart(2,'0')+'-'+gcl47Safe(row.it.output)}
function gcl47ProjectInput(t,row){const all=gcl47Rows(t),same=all.filter(x=>x.s===row.s),i=same.findIndex(x=>x.code===row.code),prev=i>0?same[i-1]:null,next=i+1<same.length?same[i+1]:null;return {prev,next,first:!prev}}
function gcl47Counts(t){let rows=gcl47Rows(t),p=gcl47Get(t);return {all:rows.length,completed:rows.filter(x=>p.artifacts?.[x.code]).length,attached:rows.filter(x=>p.artifacts?.[x.code]?.files?.length).length}}
function gcl47DataFor(t,row){let r=gclRecord(row.key),available={};if(r.activities)available.activities=r.activities;const doc=v40LoadLocal('gcl-v40-doc:'+row.key,null),flow=v40LoadLocal('gcl-v40-flow:'+row.key,null);if(doc)available.document=doc;if(flow)available.flow=flow;return available}
function gcl47EvidenceText(t,row){const r=gclRecord(row.key);return r.evidence||''}
let gcl47DBPromise=null;
function gcl47DB(){if(!('indexedDB' in window))return Promise.reject(Error('当前浏览器不支持本地附件存储'));if(gcl47DBPromise)return gcl47DBPromise;gcl47DBPromise=new Promise((resolve,reject)=>{const q=indexedDB.open('GCL-portfolio-files-v47',1);q.onupgradeneeded=()=>{let db=q.result;if(!db.objectStoreNames.contains('files'))db.createObjectStore('files',{keyPath:'id'})};q.onsuccess=()=>resolve(q.result);q.onerror=()=>{gcl47DBPromise=null;reject(q.error||Error('无法建立本机文件库'))}});return gcl47DBPromise}
async function gcl47DBRequest(mode,op){const db=await gcl47DB();return new Promise((resolve,reject)=>{let tx=db.transaction('files',mode),store=tx.objectStore('files'),request=op(store),result;request.onsuccess=()=>{result=request.result};request.onerror=()=>reject(request.error);tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error||Error('本地附件读写失败'));tx.onabort=()=>reject(tx.error||Error('附件操作取消'))})}
function gcl47FileId(t,row,file){return t.name+'|'+row.code+'|'+Date.now()+'|'+Math.random().toString(36).slice(2,9)+'|'+file.name}
async function gcl47Attach(t,row,file){const project=gcl47Ensure(t),sum=Object.values(project.artifacts).flatMap(a=>a.files||[]).reduce((n,x)=>n+x.size,0);
 if(file.size>20*1024*1024)throw Error(file.name+' 超过单文件20MB；大型工程请记录文件位置或作品链接。');
 if(sum+file.size>100*1024*1024)throw Error('本项目附件超过100MB，请保留大型工程外部路径。');
 const item={id:gcl47FileId(t,row,file),name:file.name,size:file.size,type:file.type};await gcl47DBRequest('readwrite',s=>s.put({...item,blob:file}));
 project.artifacts[row.code] ||= {title:row.it.output,notes:'',source:'',date:new Date().toISOString(),files:[]};project.artifacts[row.code].files ||= [];project.artifacts[row.code].files.push(item);if(!gcl47Persist()){project.artifacts[row.code].files=project.artifacts[row.code].files.filter(x=>x.id!==item.id);await gcl47DBRequest('readwrite',s=>s.delete(item.id));throw Error('本机项目记录空间不足。')}return item
}
async function gcl47RemoveFile(t,row,id){const p=gcl47Ensure(t),a=p.artifacts[row.code];if(!a)return;await gcl47DBRequest('readwrite',s=>s.delete(id));a.files=(a.files||[]).filter(x=>x.id!==id);gcl47Persist()}
function gcl47Zip(files){
 const enc=new TextEncoder(),local=[],central=[];let offset=0,centralSize=0;
 function fields(size,writer){const b=new Uint8Array(size),v=new DataView(b.buffer);writer((p,n)=>v.setUint16(p,n,true),(p,n)=>v.setUint32(p,n>>>0,true));return b}
 for(const [path,content] of files){const name=enc.encode(path),data=content instanceof Uint8Array?content:enc.encode(String(content));let crc=0xffffffff;for(const n of data)crc=(crc>>>8)^ed29CrcTable[(crc^n)&255];crc=(crc^0xffffffff)>>>0;
  const header=fields(30,(u16,u32)=>{u32(0,0x04034b50);u16(4,20);u16(6,0x800);u16(12,33);u32(14,crc);u32(18,data.length);u32(22,data.length);u16(26,name.length)});
  const index=fields(46,(u16,u32)=>{u32(0,0x02014b50);u16(4,20);u16(6,20);u16(8,0x800);u16(14,33);u32(16,crc);u32(20,data.length);u32(24,data.length);u16(28,name.length);u32(42,offset)});
  local.push(header,name,data);central.push(index,name);offset+=header.length+name.length+data.length;centralSize+=index.length+name.length;
 }
 const end=fields(22,(u16,u32)=>{u32(0,0x06054b50);u16(8,central.length/2);u16(10,central.length/2);u32(12,centralSize);u32(16,offset)});return new Blob([...local,...central,end],{type:'application/zip'})
}
async function gcl47Export(t){const p=gcl47Get(t),rows=gcl47Rows(t),focus=gcl47RoleFocus[t.name],included=[],missing=[],files=[];
 const readme=['# '+p.title,'','目标岗位：'+t.name,'当前版本：'+p.version,'目标平台：'+(p.platform||'待填写'),'项目范围：'+p.description,'使用工具：'+p.tools,'','## 最终作品目标',focus?.[0]||t.deliverable,'核心证据：'+(focus?.[1]||t.deliverable),'展示方式：'+(focus?.[2]||t.project.acceptance),'参考验收：'+t.project.acceptance,'','## 作品集说明',p.summary||'待补充：问题、方案、个人贡献、测试结果与迭代。','','## 项目成果'];
 for(const row of rows){const a=p.artifacts?.[row.code];if(!a)continue;const dir=gcl47Folder(row),item={title:a.title||row.it.output,source:a.source||'',notes:a.notes||'',version:a.version||p.version,course:row.it.theme,stage:gcl47StageNames[row.s],review:a.reviewed?'学生自检': '制作记录',featured:!!a.featured,files:[],folder:dir};
 readme.push('- '+gcl47StageNames[row.s]+' / '+row.it.output+'：'+(a.source||'见目录内记录'));
 for(let j=0;j<(a.files||[]).length;j++){const f=a.files[j];let payload;try{payload=await gcl47DBRequest('readonly',s=>s.get(f.id))}catch{}if(payload?.blob){let name=String(j+1).padStart(2,'0')+'-'+gcl47Safe(f.name);files.push([dir+'/'+name,new Uint8Array(await payload.blob.arrayBuffer())]);item.files.push(name)}else missing.push(f.name+'（'+row.it.output+'）')}
 if(a.native&&Object.keys(a.native).length)files.push([dir+'/站内制作记录.json',JSON.stringify(a.native,null,2)]);
 files.push([dir+'/成果说明.md',['# '+item.title,'课时：'+item.course,'版本：'+item.version,'文件或链接：'+item.source,'','## 制作与测试记录',item.notes,'','验收：'+item.review].join('\n')]);included.push(item)
 }
 const selected=included.filter(x=>x.featured);if(selected.length)readme.push('','## 招聘展示精选',...selected.map(x=>'- '+x.title+'（'+x.folder+'）'));if(missing.length)readme.push('','## 未随包导出的附件',...missing.map(x=>'- '+x));
 readme.push('','本包仅包含用户在本机登记与选取的成果；外部大型工程的源文件需另行整理。');
 files.unshift(['README.md',readme.join('\n')],['作品清单.json',JSON.stringify({project:{title:p.title,role:p.role,version:p.version,scope:p.description,tools:p.tools,platform:p.platform,summary:p.summary},artifacts:included,showcase:included.filter(x=>x.featured).map(x=>x.title),missing},null,2)]);
 const zip=gcl47Zip(files);v40Download(zip,gcl47Safe(p.title)+'-'+gcl47Safe(p.version)+'-作品项目.zip');return {included:included.length,missing:missing.length}
}
