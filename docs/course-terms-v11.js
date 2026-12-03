/* V11 diagnostics and bilingual glossary + parallel official engine readings. */
const v11Latin=/[A-Za-z0-9]/;
const v11Word=/[A-Za-z0-9_]/;
const v11AliasList=glossaryV11.flatMap(term=>term.aliases.map(alias=>({term,alias,lower:alias.toLowerCase(),latin:/^[A-Za-z0-9]/.test(alias)}))).sort((a,b)=>b.alias.length-a.alias.length);
function v11Occurrences(text,search,latin){
 let low=text.toLowerCase(),out=[],i=0;
 while((i=low.indexOf(search,i))>=0){let end=i+search.length;
  if(!latin||((!i||!v11Word.test(text[i-1]))&&(end>=text.length||!v11Word.test(text[end]))))out.push([i,end]);
  i=end;
 }
 return out;
}
function v11ContextAlias(a,role){
 if(role==='数值策划'&&a.term.zh==='绑定')return false;
 if(a.term.zh==='绑定资源'&&a.alias==='绑定'&&role!=='数值策划')return false;
 return true;
}
function v11TitleMatches(text,role){
 let found=[];const used=new Set();
 for(const a of v11AliasList){
  if(!v11ContextAlias(a,role))continue;
  if(used.has(a.term.id))continue;
  let candidates=v11Occurrences(text,a.lower,a.latin);
  let at=candidates.find(([s,e])=>!found.some(o=>s<o.end&&e>o.start));
  if(at){found.push({start:at[0],end:at[1],term:a.term,latin:a.latin});used.add(a.term.id)}
 }
 return found.sort((a,b)=>a.start-b.start);
}
function v11BilingualTitle(theme,role){
 let last=0,html='';const matches=v11TitleMatches(theme,role);
 for(const a of matches){let original=theme.slice(a.start,a.end);let label=a.latin?(a.term.zh===original?a.term.en:a.term.zh+' · '+a.term.en):a.term.en;
  html+=esc(theme.slice(last,a.end))+'<span class="v11-title-term">（'+esc(label)+'）</span>';last=a.end}
 return html+esc(theme.slice(last));
}
function v11PlanText(it,m,t,stage,p){return [it.theme,it.output,m.name,m.software,p.intro,p.feature,p.work,p.evidence,p.format,p.criterion,...(p.agenda||[]).flatMap(x=>[x.title,x.body])].filter(Boolean).join(' ')}
function v11TermsFor(it,m,t,stage,p=v8Plan(it,m,t,stage)){
 let text=v11PlanText(it,m,t,stage,p),main=it.theme+' '+it.output+' '+m.name,found=new Map();
 for(const a of v11AliasList){if(found.has(a.term.id)||!v11ContextAlias(a,t?.name))continue;let title=v11Occurrences(main,a.lower,a.latin).length>0;
  if(title||v11Occurrences(text,a.lower,a.latin).length)found.set(a.term.id,{term:a.term,primary:title,alias:a.alias});
 }
 return [...found.values()].sort((a,b)=>Number(b.primary)-Number(a.primary)||a.term.zh.localeCompare(b.term.zh,'zh-CN')).map(x=>x.term);
}
function v11TermCard(term){
 const [name,url]=term.reference;
 return '<article class="v11-term-card" data-term="'+esc(term.id)+'" data-search="'+esc((term.zh+' '+term.en+' '+term.aliases.join(' ')+' '+term.definition).toLowerCase())+'"><h5>'+esc(term.zh)+' <span>'+esc(term.en)+'</span></h5><p><b>定义：</b>'+esc(term.definition)+'</p><p><b>开发实例：</b>'+esc(term.example)+'</p><p class="career-source"><b>参考：</b>'+esc(name)+(url?' · <a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">查阅原始资料 ↗</a>':'')+'</p></article>';
}
function v11TermsHtml(terms){
 if(!terms.length)return '<p class="career-source v11-terms-none">本课为通用规划或实践，未匹配到专业术语库中的专有名词。</p>';
 return '<details class="v11-term-section"><summary><span>专业术语 · 中文 / English</span><span class="tag">'+terms.length+' 项术语</span></summary><div class="v11-term-preview">'+terms.map(term=>'<span>'+esc(term.zh)+' <small>'+esc(term.en)+'</small></span>').join('')+'</div><div class="v11-term-grid">'+terms.map(v11TermCard).join('')+'</div></details>';
}
const v11TechRoleSet=new Set(['系统策划','战斗策划','关卡策划','玩法策划','任务策划','技术策划','3D角色','3D场景/道具','地编','灯光','绑定','动画','特效','游戏UI/UX','技术美术','客户端开发','服务端开发','引擎/工具开发','QA测试','游戏音频','CG/过场动画']);
const v11EngineScope=/\b(?:UE\d*|Unity|Godot|Blueprint|Profiler|Niagara|C\+\+|C#|Git)\b|引擎|运行版本|程序化|导航|资产导入|引擎预览|引擎导出|场景集成/i;
const v11RoleDocAllow={
 '系统策划':'unity-scriptable unity-events unity-objects unity-prefabs unity-tests unity-ui unity-build godot-resources godot-signals godot-gdscript godot-nodes godot-instances godot-ui godot-debug godot-export',
 '玩法策划':'unity-scriptable unity-events unity-objects unity-prefabs unity-input unity-collider unity-rigidbody unity-tests unity-build godot-resources godot-signals godot-gdscript godot-nodes godot-instances godot-inputs godot-physics godot-areas godot-export godot-debug',
 '任务策划':'unity-scriptable unity-events unity-objects unity-prefabs unity-collider unity-tests unity-build godot-resources godot-signals godot-gdscript godot-nodes godot-instances godot-areas godot-debug godot-export',
 '关卡策划':'unity-objects unity-prefabs unity-transform unity-collider unity-rigidbody unity-raycast unity-nav unity-camera unity-terrain unity-lights unity-mesh unity-lod unity-profiler unity-build unity-tests unity-anim-events godot-csg godot-grid godot-nav godot-agent godot-character godot-physics godot-ray godot-areas godot-nodes godot-instances godot-lights godot-environment godot-profile godot-debug godot-export godot-tracks',
 '游戏UI/UX':'unity-ui unity-input unity-objects unity-events unity-prefabs unity-profiler unity-tests godot-ui godot-theme godot-inputs godot-signals godot-nodes godot-profile godot-debug',
 '服务端开发':'unity-netcode godot-network',
 '动画':'unity-animation unity-animator unity-blend unity-anim-events unity-profiler unity-camera godot-anim godot-tracks godot-retarget godot-profile',
 '绑定':'unity-animation unity-animator unity-transform unity-mesh godot-retarget godot-anim godot-tracks godot-mesh',
 '灯光':'unity-lights unity-camera unity-material unity-shader unity-profiler unity-build godot-lights godot-environment godot-material godot-shaders godot-profile godot-export',
 '游戏音频':'unity-audio unity-anim-events unity-events unity-profiler unity-build godot-audio godot-streams godot-tracks godot-signals godot-profile godot-export',
 'CG/过场动画':'unity-camera unity-animation unity-animator unity-blend unity-anim-events unity-lights unity-material unity-audio unity-profiler godot-anim godot-tracks godot-retarget godot-lights godot-environment godot-material godot-audio godot-streams godot-profile',
 'QA测试':'unity-tests unity-profiler unity-build unity-netcode godot-debug godot-profile godot-export godot-network',
};
function v11DocsFor(it,m,t,stage,p=v8Plan(it,m,t,stage)){
 let main=[it.theme,it.output,m.name,p.feature].join(' '),secondary=[m.software,p.work,p.evidence].join(' ');
 if(t?.name==='数值策划'&&['岗位专项','就业实战'].includes(stage)&&typeof numericV13Track!=='undefined')return [];
 if(t?.name==='服务端开发'&&stage==='岗位专项'&&!/联机|网络|同步|RPC|会话|房间|权威|快照|重连|连接|协议|断线/.test(it.theme+' '+it.output+' '+m.name))return [];
 if(!v11TechRoleSet.has(t?.name)&&!v11EngineScope.test(main+' '+m.software))return [];
 if((t?.name==='系统策划'||t?.name==='玩法策划'||t?.name==='任务策划'||t?.name==='游戏UI/UX')&&!v11EngineScope.test(main+' '+secondary)&&!/(状态机|配置数据|数据驱动|脚本实现|碰撞|引擎适配|组件状态|界面适配)/.test(main))return [];
 const allow=stage==='岗位专项'?v11RoleDocAllow[t?.name]:null;
 const scores=v11EngineDocs.filter(d=>!allow||allow.split(' ').includes(d.id)).map(d=>{let s=0;for(const alias of d.match.split('|')){
  let latin=/^[A-Za-z0-9]/.test(alias),lower=alias.toLowerCase();
  if(v11Occurrences(main,lower,latin).length)s+=5+Math.min(2,alias.length/5);
  else if(v11Occurrences(secondary,lower,latin).length)s+=1;
 }return {d,s}}).filter(x=>x.s>=5).sort((a,b)=>b.s-a.s);
 return ['Unity 6.0','Godot'].flatMap(engine=>scores.filter(x=>x.d.engine===engine).slice(0,2).map(x=>x.d));
}
function v11DocCard(d){
 return '<article class="v11-doc-card '+(d.engine==='Godot'?'v11-godot':'v11-unity')+'" data-doc="'+esc(d.id)+'"><div class="v11-doc-engine">'+esc(d.engine)+' · 官方</div><h5>'+esc(d.title)+'</h5><p><b>文档技术功能：</b>'+esc(d.functions)+'</p><p><b>与本课对应的操作：</b>'+esc(d.practice)+'</p><a href="'+esc(d.url)+'" target="_blank" rel="noopener noreferrer">打开官方技术文档 ↗</a><small>'+esc(d.version)+' · 2026-12-04 链接核验</small></article>';
}
function v11DocsHtml(docs){
 if(!docs.length)return '';
 return '<details class="v11-doc-section"><summary><span>Unity / Godot 官方技术参考</span><span class="tag">'+docs.length+' 篇</span></summary><p class="career-source">以下为同一研发目标的跨引擎参考，并非要求学生同时学习三个引擎。保留本课指定软件与 UE 5.9 原文，API与行为以各版本官方文档为准。</p><div class="v11-doc-grid">'+docs.map(v11DocCard).join('')+'</div></details>';
}
const v11PreviousLesson=v8LessonHtml;
v8LessonHtml=function(it,m,t,stage){
 const p=v8Plan(it,m,t,stage);
 return v11PreviousLesson(it,m,t,stage)+v11TermsHtml(v11TermsFor(it,m,t,stage,p))+v11DocsHtml(v11DocsFor(it,m,t,stage,p));
};
const v11PreviousIndex=v6VisualIndex;
v6VisualIndex=function(){
 return '<section class="block v11-library"><h2>研发术语词典与跨引擎技术参考</h2><p>术语按课时实际标题、操作、交付与软件语境匹配。定义为教研改写，开发示例为自拟可复现实例；遇到引擎特有名词，标明对应引擎，不混用API。</p><details><summary>中英术语词典 · '+glossaryV11.length+' 项 <span class="tag">可搜索</span></summary><label class="v11-search-label">查找术语<input type="search" placeholder="输入中文、英文或缩写，如 NavMesh" oninput="v11FilterTermLibrary(this)"></label><div class="v11-term-grid v11-all-terms">'+glossaryV11.map(v11TermCard).join('')+'</div></details><details><summary>Unity 6 官方手册与包文档 · '+unityDocRowsV11.length+' 篇</summary><div class="v11-doc-grid">'+v11EngineDocs.filter(x=>x.engine==='Unity 6.0').map(v11DocCard).join('')+'</div></details><details><summary>Godot stable 官方文档 · '+godotDocRowsV11.length+' 篇</summary><div class="v11-doc-grid">'+v11EngineDocs.filter(x=>x.engine==='Godot').map(v11DocCard).join('')+'</div></details></section>'+v11PreviousIndex();
};
function v11FilterTermLibrary(el){let q=el.value.toLowerCase().trim(),list=el.closest('details').querySelectorAll('[data-search]');for(const x of list)x.hidden=q!==''&&!x.dataset.search.includes(q)}
