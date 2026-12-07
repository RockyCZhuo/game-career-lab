/* V49: unified battle & gameplay direction; external job titles stay unmodified. */
const gcl49Battle='战斗策划',gcl49Gameplay='玩法策划',gcl49Role='战斗与玩法策划';
const gcl49Aliases=[gcl49Battle,gcl49Gameplay],gcl49Canon=r=>gcl49Aliases.includes(r)?gcl49Role:r;
const gcl49Unique=a=>[...new Set(a)],gcl49Tags=a=>gcl49Unique(a.map(gcl49Canon));
const gcl49TrackB=cV2.tracks.find(t=>t.name===gcl49Battle),gcl49TrackG=cV2.tracks.find(t=>t.name===gcl49Gameplay);
// Keep immutable legacy module order for links, archived projects and local data.
const gcl49OldBattle={...gcl49TrackB,modules:[...gcl49TrackB.modules]},gcl49OldGameplay={...gcl49TrackG,modules:[...gcl49TrackG.modules]};
const gcl49Order=[
 [gcl49Battle,0],[gcl49Gameplay,1],[gcl49Gameplay,2],[gcl49Gameplay,3],[gcl49Gameplay,4],
 [gcl49Battle,1],[gcl49Battle,2],[gcl49Battle,3],[gcl49Battle,4],[gcl49Battle,5],
 [gcl49Battle,6],[gcl49Battle,7],[gcl49Gameplay,5],[gcl49Battle,8],[gcl49Battle,9]
];
const gcl49OldIndex=(role,mi,allowOverlap=true)=>{
 const ix=gcl49Order.findIndex(([r,j])=>r===role&&j===mi);
 if(ix>=0)return ix;
 return allowOverlap&&role===gcl49Gameplay?({0:0,6:13,7:14}[mi]??null):null
};
const gcl49T={...gcl49TrackB,name:gcl49Role,roleIds:gcl49Unique([...gcl49TrackB.roleIds,...gcl49TrackG.roleIds]),
 modules:gcl49Order.map(([r,i])=>(r===gcl49Battle?gcl49OldBattle:gcl49OldGameplay).modules[i]),
 tools:'Excel / Draw.io / Figma / UE 蓝图或 Unity C# 或 Godot GDScript / 动画及AI编辑器 / Git / OBS',
 deliverable:'原创核心玩法及战斗原型、规则与状态文档、动作和反馈规格、可玩模式、测试对照与作品集',
 reading:'Game Design Workshop；《游戏设计艺术》；《游戏设计进阶：一种系统方法》；《竞技游戏设计实战指南》；《游戏设计的236个技巧》；《体验引擎》',
 project:{brief:'雾港信标：原创玩法及战斗垂直切片',scope:'一个核心玩法循环，一个可控角色与一个对手，三种可比较的策略情境；完成目标、风险与反馈、胜负/重置，保留纸面到数字原型的迭代证据',acceptance:'无需口头说明可完成一局；规则及状态可复现，移动镜头、攻防、反馈和胜负重置可玩；固定条件比较至少一次修改并记录失败与异常'}
};
gcl49T.hours=gcl49T.modules.length*4;
cV2.tracks.splice(cV2.tracks.indexOf(gcl49TrackB),1,gcl49T);cV2.tracks.splice(cV2.tracks.indexOf(gcl49TrackG),1);
const gcl49Join=(a,b)=>gcl49Unique([...(a||[]),...(b||[])]),gcl49PairMaps=[roleCourseReferences,v18BookPriority,ed29BookFallback];
for(const map of gcl49PairMaps)map[gcl49Role]=gcl49Join(map[gcl49Battle],map[gcl49Gameplay]);
for(const old of gcl49Aliases)delete roleCourseReferences[old];
for(const map of [v6Defaults,v8PathAudit,v8ProjectTest,ed29RoleWebFallback,v11RoleDocAllow])if(map[gcl49Battle]!==undefined||map[gcl49Gameplay]!==undefined)map[gcl49Role]=gcl49Unique([map[gcl49Battle],map[gcl49Gameplay]].filter(Boolean)).join(map===v11RoleDocAllow?' ':'；');
v8PathAudit[gcl49Role]='先明确玩家目标、核心循环和规则，先纸面后数字原型；再实现3C、动作、技能、数值、反馈与敌人，最后以遭遇、玩法变体和对照测试收束为同一作品。';
v8ProjectTest[gcl49Role]='盲测目标与胜负、规则边界、按键和状态回归、三种策略/局面的对照、场景重置和可运行打包';
v6Defaults[gcl49Role]=gcl49Unique([v6Defaults[gcl49Battle],v6Defaults[gcl49Gameplay]].filter(Boolean)).join(',');
ed29RoleWebFallback[gcl49Role]=ed29RoleWebFallback[gcl49Battle]||ed29RoleWebFallback[gcl49Gameplay];
pathReviews[gcl49Role]=[gcl49T.modules.map((_,i)=>i),v8PathAudit[gcl49Role]];
v7RolePatterns[gcl49Role]=/战斗|玩法|combat|gameplay|game designer|3C Game Designer|hero designer|AI Game Designer|机制设计/i;
const gcl49Specialties=[
 ['核心玩法 / Gameplay Design','从目标、动词、规则、限制和反馈建立最小循环；先纸面验证，再用数字原型确认胜负、重置及有意义的选择。'],
 ['游戏模式与策略','定义关卡挑战、PVE/PVP或合作模式的流程、资源、阵营及胜负；设计变体并用对照记录验证策略空间。'],
 ['3C / 操作与游戏感','角色、镜头、控制、输入缓冲、移动、锁定和反馈；固定测试场比较响应时间和可读性。'],
 ['角色、动作与技能','设计定位、状态、前后摇、取消、判定、冷却、消耗与反制；交接动画、客户端、特效和音频。'],
 ['敌人AI与遭遇','确定敌人职责、感知、行为转换、预兆和回撤，设计组合、掩体、节奏与难度。'],
 ['战斗平衡与体验调优','与数值策划核对HP、伤害、TTK和收益；用参数表、帧表、试玩记录及固定条件复测。']
];
v15Tracks[gcl49Role]={specialties:gcl49Specialties,exits:[['玩法/战斗专家（IC）','独立负责关键机制、模式、角色或战斗规格，能用实际原型和测试证据说明设计取舍。'],['玩法或战斗组长 / Gameplay / Combat Lead','负责设计方向、规则与体验质量、跨系统依赖、跨职能交付和团队评审。'],['主策划 / Lead Designer','统筹核心体验、玩法体系、产品目标与资源限制，建立跨项目评审及制作标准。']],exitIds:gcl49Join(v15Tracks[gcl49Battle].exitIds,v15Tracks[gcl49Gameplay].exitIds)};
ed29Flows[gcl49Role]=['主策划/系统/关卡策划','体验目标、项目规则、空间与资源限制',gcl49Role,'机制规则、状态、动作时序、判定与胜负规格','客户端、动画、UI、特效、音频','实现可玩机制、状态、反馈与结算','QA测试、关卡及数值策划','策略、命中、胜负、重置与异常回归'];
v17RoleMethods[gcl49Role]=['Game Design Workshop；《游戏设计的236个技巧》','比较核心循环、规则约束、操作、反馈、攻防与策略局面',v17RoleMethods[gcl49Gameplay][2],'从体验目标推导最小机制、可玩验证和迭代依据'];
v19RoleCommon[gcl49Role]='把体验目标转为规则、核心循环、可运行玩法和策略挑战；若项目包含战斗，进一步负责操作、技能、AI、遭遇、反馈和对局测试。';
const gcl49OriginalRoles=[...v19RoleOrder];v19RoleOrder.splice(0,v19RoleOrder.length,...gcl49Tags(gcl49OriginalRoles));
for(const genre of v19GenreDefs){let b=genre.roles.find(r=>r.role===gcl49Battle),g=genre.roles.find(r=>r.role===gcl49Gameplay);if(!b&&!g)continue;let merged={role:gcl49Role,staff:b&&g?gcl49Unique([b.staff,g.staff]).join(' / '):(b||g).staff,work:[...(g?.work||[]).map(x=>'玩法与模式：'+x),...(b?.work||[]).map(x=>'战斗与交互：'+x)],output:gcl49Unique([g?.output,b?.output].filter(Boolean)).join('；')};let i=genre.roles.findIndex(r=>gcl49Aliases.includes(r.role));genre.roles=genre.roles.filter(r=>!gcl49Aliases.includes(r.role));genre.roles.splice(i,0,merged)}
// Preserve the exact original lesson sources under the canonical role/module key.
for(const [old,mi] of gcl49Order){let m=(old===gcl49Battle?gcl49OldBattle:gcl49OldGameplay).modules[mi],from=old+'|'+m.name,to=gcl49Role+'|'+m.name;lessonV8Profiles[to]=lessonV8Profiles[from];for(const map of [v14TeachingMap,v18LessonMap])if(map.has(from))map.set(to,map.get(from))}
for(const [k,rows] of [...v10RoleMap]){let [role,mi,li]=k.split('|');if(!gcl49Aliases.includes(role))continue;let n=gcl49OldIndex(role,+mi-1);if(n==null)continue;const key=v10AssignKey(gcl49Role,n+1,+li),existing=v10RoleMap.get(key)||[];v10RoleMap.set(key,[...existing,...rows.map(r=>({...r,role:gcl49Role,module:n+1}))])}
// Shared course activity catalogue: retain stable lab IDs, update the real module and lesson binding.
const gcl49OldLabRoutes={'lab-053':'lab-033','lab-059':'lab-041','lab-060':'lab-042'};
for(const r of slRecords){if(!gcl49Aliases.includes(r.role))continue;let n=gcl49OldIndex(r.role,r.index,false);if(n==null)continue;r.role=gcl49Role;r.index=n;r.module=gcl49T.modules[n].name;r.m=gcl49T.modules[n]}
for(const [old,mi] of gcl49Order){let n=gcl49OldIndex(old,mi);for(const x of pgScenarios.filter(x=>x.role===old&&x.index===mi)){x.role=gcl49Role;x.index=n}}
slStudio[gcl49Role]=gcl49Order.map(([r,i])=>slStudio[r][i]);
gcl47RoleFocus[gcl49Role]=['可玩原创核心机制及战斗模式垂直切片（含胜负与重置）','体验假设、核心循环、纸面及数字原型、动作帧表、技能和敌人配置、玩法变体及测试对照','演示玩家如何做选择、目标如何完成、攻防反馈如何运作，以及一次有证据的改进'];
capstoneV8[gcl49Role]={core:[
 {feature:'Draw.io/纸面组件/Excel',work:'将玩家目标、动词、资源、失败、胜负及三种策略整理成规则表，完成一次纸面试玩'},
 {feature:'任一引擎输入、状态和配置资源',work:'实现可重置核心循环、胜负、角色移动及镜头；保留调试变量与最小关卡'},
 {feature:'状态机、动画通知、碰撞与计时器',work:'实现三种虚构攻击行为、冷却、取消、判定与反馈，验证失败条件'},
 {feature:'Git/配置表/运行录像',work:'保存可玩的规则、状态和参数基线；注明每个交付文件与运行条件'}
],extra:[
 {feature:'敌人AI/行为树/导航/状态',work:'实现感知、攻击前兆、追击与回撤；构建一个可复位的遭遇'},
 {feature:'关卡编辑器/事件/数据资源',work:'加入目标、限制或风险不同的玩法变体；复用核心规则并保持胜负可达'},
 {feature:'OBS/Excel/引擎调试',work:'固定初始条件试玩三种策略，记录失败原因、反馈、时间；只改一个关键变量并复测'},
 {feature:'打包/测试报告/版本管理',work:'核对异常、胜负、重置、反馈同步及独立运行，整理可复现工程与案例页'}
]};
v14ProjectCards[gcl49Role]={...v14ProjectCards[gcl49Battle],role:gcl49Role,case:'雾港信标：守卫与撤离',summary:'先用一个可辨认、可复位的短循环验证策略，再把规则落实为可控角色、敌人、命中反馈和三种局面；同一工程持续迭代。',planning:['明确目标玩家、体验假设、胜负和非目标','纸面拆解核心循环与三种选择','明确可控角色、对手、场景和风险反馈的最小范围','建立JD能力与可测验收表'],prototype:['制作纸面棋格及资源卡，比较选择代价','将状态、输入、目标条件与异常组成最小流程','数字原型先验证胜负和重置，不提前制作大量美术','确认3C、角色碰撞、状态、尺度与版本基线'],core:['连接输入、移动、技能和目标状态','确定各攻击的生效窗、恢复、取消及打断','实现判定、资源、冷却和反馈','检查核心循环能完成且可重玩'],extra:['建立可读敌人和行为反制','把反馈时序与实际事件对齐','用共享规则制作不同策略局面','在独立运行版本复测重置与异常'],tests:['固定版本和初始条件，记录三种策略及结果','验证输入、状态、胜负、重置、资源边界','用失败录像定位最先出现的问题','只修改一个变量，再跑同一条件对照'],portfolio:['归档可玩Demo、完整规则、帧表、配置和测试记录','说明自己承担的职责与企业JD能力','录制成功、失败、重玩和不同策略','展示原始假设及真实结果如何推动修改']};
v18ProjectUpgrade[gcl49Role]=['D+E+C+HIT','把体验假设转成核心循环、选择、动作与反制的最小验证标准','纸面原型验证规则；数字原型校验操作、反馈、状态和三种局面','用可玩版本、规则与帧表、胜负回归及修改前后测试说明设计'];
// CRA provides one merged checklist and actual course indices.
craAdvice[gcl49Role]=[
 ['纸面原型/Draw.io：核心循环、分支与状态图；Excel：规则表、资源和技能参数；任一引擎：输入、事件、碰撞、变量与场景重置','引擎状态机、动画通知、行为树或同类AI、数据驱动技能、可调参数与调试显示','Profiler、联机玩法同步、遥测、程序化变体和可访问性选项'],
 ['体验假设、机制循环、规则边界、选择与风险收益；3C和状态时序','技能与AI、模式胜负、遭遇、难度及反馈调优；对照试玩和数据记录','多人公平性、复杂机制组合、无障碍、性能和跨团队取舍'],
 ['可玩的核心机制与战斗Demo；规则表、动作状态/帧表、胜负和重置测试','三种策略情境、敌人配置、反馈时序及修改前后记录','可扩展模式或联机原型、调优工具、复盘与异常证据']
];
function gcl49RemapCra(s,role){return s.replace(/(^|[~,])2\.(\d+)\.(\d+)/g,(all,sep,m,l)=>{let n=gcl49OldIndex(role,+m);return n==null?all:sep+'2.'+n+'.'+l})}
cra33Links[gcl49Role]=[
 ['核心循环与流程~2.1.0,2.1.2~~|状态与规则~2.2.0,2.2.3,2.3.0~~','规则参数与策略矩阵~2.2.1,2.2.2~data|技能与冷却~2.7.1,2.7.2~data','输入映射与移动~2.4.0,2.5.0,2.5.1~input,movement|事件与碰撞~2.4.1,2.7.3,2.9.0~script,collision|胜负和重置~2.4.2~script,testing'],
 ['动作状态机~2.6.0,2.6.2~animation:ue-state|动画事件~2.9.1,2.9.2~anim-event|敌人AI~2.10.1,2.10.2~ai:ue-behavior|技能架构~2.7.1,2.7.3~ability:ue-ability|玩法变体~2.12.0,2.12.2~data'],
 ['运行调试~2.13.2,技术策划@2.8.2~performance,testing|联机机制同步~客户端开发@2.8.2,客户端开发@2.8.3~network~related|数据与可扩展玩法~2.12.1,2.14.0~data']
];
const gcl49GamePairs=(a,b)=>{let map=new Map();for(const [id,why] of [...a,...b])if(!map.has(id))map.set(id,why);return [...map].map(([id,r])=>[id,r])};
gameRoleMap[gcl49Role]=gcl49GamePairs(gameRoleMap[gcl49Battle].slice(0,5),gameRoleMap[gcl49Gameplay].slice(0,5));
for(const r of gcl49GamePairs(gameRoleMap[gcl49Battle],gameRoleMap[gcl49Gameplay]))if(gameRoleMap[gcl49Role].length<10&&!gameRoleMap[gcl49Role].some(x=>x[0]===r[0]))gameRoleMap[gcl49Role].push(r);
v17CaseRoleMap[gcl49Role]=gcl49GamePairs(v17CaseRoleMap[gcl49Battle],v17CaseRoleMap[gcl49Gameplay]);
// Normalize only classification tags. Source company/job names, quotes, URLs and question titles are unchanged.
function gcl49TagRecord(x){if(x&&Array.isArray(x.roles))x.roles=gcl49Tags(x.roles);if(x&&Array.isArray(x.v30Roles))x.v30Roles=gcl49Tags(x.v30Roles);return x}
for(const a of [learningResources,studyBooks,v9VerifiedVideos,v17FullVideoIndex,v20GMTKFullIndex,skRows,skSearchRows,v30ExtraBooks,gameDatabase,v32RealEvidence])for(const x of a){gcl49TagRecord(x);for(const v of x.v30Videos||[])gcl49TagRecord(v)}
for(const x of v30VMap.values())gcl49TagRecord(x);
for(const a of [slQuickAll,rtAudit])for(let i=a.length-1;i>=0;i--){let x=a[i];if(gcl49OldLabRoutes[x.id])a.splice(i,1);else if(gcl49Aliases.includes(x.role))x.role=gcl49Role;}
for(let i=slRecords.length-1;i>=0;i--)if(gcl49OldLabRoutes[slRecords[i].id])slRecords.splice(i,1);
for(const x of v32MockCache){if(gcl49Aliases.includes(x.role)){const old=x.role;x.role=gcl49Role;x.roles=[gcl49Role];x.context=old===gcl49Battle?'《雾港信标》· 守卫战斗子模块：第三人称近战，原型拥有回避、轻击和格挡。':'《雾港信标》· 补给玩法子模块：玩家用气流和缆绳搬运货物。'}} // Two original authored sets, stable problem IDs and progress.
const gcl49QBefore=v30QRecords;v30QRecords=function(){return gcl49QBefore().map(gcl49TagRecord)};
const gcl49DemoBefore=v31DemoObjects;v31DemoObjects=function(){return gcl49DemoBefore().map(gcl49TagRecord)};
const gcl49QDirectBefore=v30QDirect;v30QDirect=function(r,role){return role===gcl49Role?gcl49Aliases.some(n=>gcl49QDirectBefore(r,n))||/gameplay|combat/i.test(r.role):gcl49QDirectBefore(r,role)};
const gcl49OldRoute=v38LegacyRoute;
v38LegacyRoute=function(raw,pref){
 if(v38IsEmbed())return gcl49OldRoute(raw,pref);
 if(raw==='courses'){
  let p=v38Parse(pref);if(gcl49Aliases.includes(p.role)){let m=p.module;if(p.stage===2&&m!=null)m=gcl49OldIndex(p.role,m);else if(p.stage===3&&p.role===gcl49Gameplay&&m!=null)m=[0,2,4,5][m]??0;return p.stage===3?v38ProjectHref(gcl49Role,m??null,p.lesson??null):v38CourseHref(gcl49Role,p.stage,m??null,p.lesson??null,p.lab&&gcl49OldLabRoutes[p.lab.split('/')[1]]?'':p.lab||'')}
 }
 if(raw==='interview'&&/^(real|demo)\//.test(pref)){let parts=pref.split('/');if(gcl49Aliases.includes(parts[1])){parts[1]=gcl49Role;return '#interview/'+parts.map(encodeURIComponent).join('/')}}
 if(raw==='interview'&&pref.startsWith('mock/')){let parts=pref.split('/'),r=parts[1];if(gcl49Aliases.includes(r)){parts[1]=gcl49Role;if(r===gcl49Gameplay&&parts[2]==='project'&&parts[3]!=null)parts[3]=[0,2,4,5][+parts[3]]??0;return '#interview/'+parts.map(encodeURIComponent).join('/')}}
 if(['cra','roles','resources','jd'].includes(raw)){let parts=pref.split('/'),last=parts.at(-1);if(gcl49Aliases.includes(last)){parts[parts.length-1]=gcl49Role;return '#'+raw+'/'+parts.map(encodeURIComponent).join('/')}}
 if(['labs','realtime'].includes(raw)){let parts=pref.split('/'),j=parts.findIndex(x=>gcl49OldLabRoutes[x]);if(j>=0){parts[j]=gcl49OldLabRoutes[parts[j]];return gcl49OldRoute(raw,parts.join('/'))}}
 return gcl49OldRoute(raw,pref)
};


// A role shortcut searches both original recruitment titles without rewriting them.
const gcl49JdMarkup=v4Jd;v4Jd=function(){return gcl49JdMarkup().replace('<h2>岗位证据检索</h2>','<h2>岗位证据检索</h2><p class="career-source"><a href="#jd/'+encodeURIComponent(gcl49Role)+'">战斗与玩法策划（合并方向） ↗</a> · 企业原始招聘名称与职级照原记录显示。<a href="#jd">全部岗位 ↗</a></p>')};
const gcl49JdInit=v4JDInit;v4JDInit=function(){gcl49JdInit();if(decodeURIComponent(location.hash)==='#jd/'+gcl49Role){let input=$('#v4-jd-search');if(input){input.value=gcl49Role;input.dispatchEvent(new Event('input',{bubbles:true}))}}};
const gcl49CareerDetail=v7Detail;v7Detail=function(){gcl49CareerDetail();if(curriculumV2.tracks[v7TrackIndex]?.name===gcl49Role){let box=$('#career-detail'),pills=box?.querySelector('.tier-pills');if(pills){let d=document.createElement('p');d.className='career-source';d.textContent='教学方向合并了玩法规则、模式与战斗设计。招聘信息仍保留企业原称；系统策划侧重跨系统功能、资源和长线依赖。';pills.after(d)}const all=box?.querySelector('a[href="#jd"]');if(all){all.href='#jd/'+encodeURIComponent(gcl49Role);all.textContent='查战斗与玩法招聘 ↗'}}};

const gcl49QuestionInit=v4QuestionInit;v4QuestionInit=function(legacy=false,pref=''){gcl49QuestionInit(legacy,pref);let [type,r]=pref.split('/');if(r===gcl49Role&&['real','demo'].includes(type)){let s=$(type==='real'?'#v30-q-role':'#v31-demo-role');if(s){s.value=gcl49Role;s.dispatchEvent(new Event('change',{bubbles:true}))}}};
