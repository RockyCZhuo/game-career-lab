/* V2.0 approved curriculum and student resource UI */
const cV2=curriculumV2;
const roleResourceHref=name=>'#resources/'+encodeURIComponent(name);
const courseRoleHref=name=>'#courses/'+encodeURIComponent(name);
const courseTotal=()=>cV2.common.length*4+Object.keys(cV2.foundation).length*8+cV2.tracks.reduce((n,t)=>n+t.hours+t.projectHours,0);
const coursePathHours=t=>24+8+t.hours+t.projectHours;
let v5SelectedTrack=0;
const v5Readings=[
 ['Pre-production','Pacing','How to make a level'],
 ['Layout','Flow'],['Blockout','Metrics'],['Wayfinding','Invisible Intuition: Blockmesh and Lighting Tips to Guide Players and Set the Mood'],
 ['Combat','Classic Combat'],['Scripting','Pacing'],['Scripting','Cinematics and Sequencer'],['Environment Art','Metrics'],['Playtesting','Blockout'],['Playtesting','How to make a level']
];
function v5Criterion(it,role){
 const o=it.output, t=it.theme, name=role||'当前专业方向';
 const checks=[
 [/README|说明书|说明文档|设计简报|GDD|设计说明|规格文件|规范|指南|交接单|交付说明/,'说明目标、输入/约束、执行步骤与验收，第三方能据此复现'],
 [/热区图|性能图|性能报告|Profiler|帧耗|预算|性能证据|性能对照|分配曲线/,'记录同一设备与同一场景的基线、环境、测量值和改变后的结果'],
 [/状态图|状态机|状态蓝图|状态迁移|行为树|分支图|拓扑图|流程图|关系图|依赖图|循环图|时序图|机制图|导航方案/,'节点、边与条件标注明确，至少覆盖正常路径和一条异常或可选路径'],
 [/测试|用例|回归|验收|缺陷|异常|诊断|日志|质量|检查/,'记录测试前提、操作、预期、实际、结论及复现证据，不把未知标作通过'],
 [/白盒|地图|测试场|场景|导航|地形|布局草图|平面图|动线图|遭遇|尺度/,'关键路径、角色尺度与目标标注清楚；涉及引擎时须实机走通并记录至少一处观察'],
 [/配置|参数|字段|字典|Schema|指标|规则表|公式|计算|SQL|曲线|数据表|经济|模拟|实验|模型说明/,'数据字段及单位一致，至少给出可复算/可执行的正常值和边界值'],
 [/原型|功能|蓝图|样例|模块|组件|工程|脚本|代码|接口|插件|运行包|Demo|工具/,'具备可复现的最小操作或运行步骤；展示核心功能，并验证一个错误输入或重置条件'],
 [/线框|三视|姿态|剪影|结构|灰模|UV|贴图|材质|高模|低模|资产|效果|灯光|模型|色稿|草图|配色/,'与参考目标和尺寸一致，保留源文件及清晰视图；标注关键设计决定，检查明显制作错误'],
 [/视频|录像|演示|成片|Animatic|镜头|时序|分镜|动画|音轨|音效|混音|听感|波形/,'播放无明显中断，关键事件、时序、反馈或音画状态可见，附源文件与标注'],
 [/对照|改进|迭代|复盘|对比|修订|修复/,'标明同一问题的修改前后、原因、可验证结果和下一步'],
 [/报告|表|清单|看板|计划|记录|矩阵|说明|卡|案例|作品集|简历|建议|汇报/,'结构完整、依据明确、标注样例数据和结论，能追溯到对应任务与下一步行动']
 ];
 let check=checks.find(([re])=>re.test(o));return '完成「'+o+'」；'+(check?check[1]:'清晰呈现'+t+'的过程、关键结果和至少一项可验证的设计取舍')+'。';
}
function v5LessonFrom(it,m,role){return{theme:it.theme,skill:m.name+' · '+it.theme,software:m.software,task:'以原创小样或已授权素材为例，执行「'+it.theme+'」，完成「'+it.output+'」。建议 10 分钟理解方法、35 分钟制作或分析、15 分钟自测与反馈。',output:it.output,criterion:v5Criterion(it,role)}}
function v5ProjectModules(t){
 const p=t.project,tools=t.tools,mk=(name,software,items)=>({name,software,items:items.map(([theme,output])=>({theme,output}))});
 const scope=mk('命题和验收规划','Word / Excel / 看板',[[p.brief,'原创命题简报'],['明确范围：'+p.scope,'需求范围表'],['对照应届JD提炼可评估技能','JD与作品映射'],['制定完成标准、约束与风险','验收和风险清单']]);
 const pre=mk('方案与技术预验证',tools,[['拆解关键设计和技术任务','流程及资产清单'],['选择原创参考和可授权素材','参考与授权表'],['建立关键模块或资产最小样','验证样例'],['预检软件、依赖、尺度及预算','预制作检查表']]);
 const build=mk('实现核心交付一',tools,[['建立主功能或主资产骨架','核心初版'],['制作主要流程、模型或数据','核心交付样例'],['补齐关键表现、配置或约束','功能/资产完整版本'],['记录资源与工程变更','迭代记录']]);
 const build2=mk('实现核心交付二',tools,[['整合剩余目标与模块','整合版本'],['处理边界、异常与资源限制','边界测试样例'],['根据反馈修正呈现、实现或数据','修改前后对照'],['检验交付能否按规格复现','整合检查清单']]);
 const test=mk('测试和改进','Excel / OBS / 专业工具',[['针对项目具体标准：'+p.acceptance,'专项测试计划'],['执行真实或模拟的专业评测','观察与数据记录'],['定位主要缺陷、预算或体验问题','问题优先级表'],['修正后复测并记录取舍','改进报告']]);
 const end=mk('作品集和求职交付','Git / Figma / PPT / OBS',[[ '整理 '+t.deliverable,'最终作品源文件与清单'],['按目标招聘要求检查证据','JD匹配验收表'],['录制可复现的效果或运行流程','演示录像'],['完成限时答辩并形成下一步计划','作品集案例与复盘']]);
 return t.projectHours===24?[scope,pre,build,build2,test,end]:[scope,build,test,end]
}
function v5ModuleLinks(t,m,index){if(!t||t.name!=='关卡策划')return '';let names=v5Readings[index]||[];let list=learningResources.filter(r=>names.includes(r.title));return list.length?'<div class="course-reading"><b>本模块参考</b> '+list.map(r=>'<a target="_blank" rel="noopener" href="'+esc(r.url)+'">'+esc(r.title)+' ↗</a>').join(' · ')+'</div>':''}
function v5Modules(modules,t,stage){return enrichedCourseModules(modules,t,stage)}
function v5JobEvidence(t){let jobs=researchJobs().filter(j=>detailedJob(j)&&j.roleIds.some(x=>t.roleIds.includes(x)));let weight=j=> (['A','A2'].includes(j.evidence)?10:0)+ (['校招','实习'].includes(j.tier)?5:j.tier==='初级'?4:0);jobs.sort((a,b)=>weight(b)-weight(a));return '<details class="block"><summary>岗位招聘依据 · '+jobs.length+' 条相关完整记录</summary>'+(jobs.length?jobs.slice(0,4).map(evidenceCard).join(''):'<p>当前暂无足够详细岗位证据，保留对应课程作为方向探索，待补充一手JD。</p>')+'<a href="#jd">查阅完整招聘JD数据库 ↗</a></details>'}
function v5Courses(){return title('就业课程中心','')+'<div class="block course-select"><label for="v5-course-role"><b>选择目标岗位</b></label>'+choose('v5-course-role',cV2.tracks.map(t=>t.name))+'<div id="v5-course-path"></div></div><div class="toolbar" role="group" aria-label="课程模块"><button data-course-v2="0">公共基础</button><button data-course-v2="1" class="secondary">专业基础</button><button data-course-v2="2" class="secondary">岗位专项 Studio</button><button data-course-v2="3" class="secondary">就业实战</button><button data-course-v2="4" class="secondary">岗位体验（8h）</button></div><div id="v5-courses"></div>'+v8AllResearch()+v6VisualIndex()}
function v5CourseInit(pref){let index=cV2.tracks.findIndex(t=>t.name===pref);if(index>=0)v5SelectedTrack=index;let select=$('#v5-course-role'),box=$('#v5-courses'),n=pref?2:0;select.value=String(v5SelectedTrack);function draw(){let t=cV2.tracks[+select.value]||cV2.tracks[0];v5SelectedTrack=cV2.tracks.indexOf(t);$('#v5-course-path').innerHTML='<div class="path-steps"><span>24h 公共</span><span>8h '+esc(t.group)+'基础</span><span>'+t.hours+'h 专项</span><span>'+t.projectHours+'h 实战</span><strong>'+coursePathHours(t)+'h</strong></div><p>岗位产出目标：'+esc(t.deliverable)+'</p><a href="'+roleResourceHref(t.name)+'">查看 '+esc(t.name)+' 的课外自学资料 ↗</a>'+v8CourseResearchPanel(t);document.querySelectorAll('[data-course-v2]').forEach(b=>b.classList.toggle('secondary',+b.dataset.courseV2!==n));if(n===0){box.innerHTML='<h2>公共基础 · 24课时</h2>'+v5Modules(cV2.common,t.name==='数值策划'?t:null,'公共基础')}else if(n===1){box.innerHTML='<h2>'+esc(t.group)+'专业方向基础 · 8课时</h2>'+v5Modules(cV2.foundation[t.group],t,'专业基础')}else if(n===2){box.innerHTML='<div class="block"><div class="eyebrow">ROLE STUDIO</div><h2>'+esc(t.name)+' · '+t.hours+' 课时</h2><p><b>学习工具：</b>'+esc(t.tools)+'</p><p><b>参考书籍／方法：</b>'+esc(t.reading)+'</p>'+(t.name==='关卡策划'?'<p><a href="https://book.leveldesignbook.com/" target="_blank" rel="noopener">The Level Design Book 原站 ↗</a></p>':'')+'</div>'+v5JobEvidence(t)+v5Modules(t.modules,t,'岗位专项')}else if(n===4){box.innerHTML='<h2>'+esc(t.name)+' · 岗位体验 8h</h2>'+v5Modules(t.modules.slice(0,2),t,'岗位专项')}else{box.innerHTML='<div class="block"><div class="eyebrow">CAPSTONE</div><h2>'+esc(t.name)+' · 实战 '+t.projectHours+' 课时</h2><p><b>原创项目：</b>'+esc(t.project.brief)+'</p><p><b>建议范围：</b>'+esc(t.project.scope)+'</p><p><b>最终验收：</b>'+esc(t.project.acceptance)+'</p></div>'+v5Modules(v5ProjectModules(t),t,'就业实战')}}
 select.onchange=()=>{n=2;draw()};document.querySelectorAll('[data-course-v2]').forEach(b=>b.onclick=()=>{n=+b.dataset.courseV2;draw()});draw()}
function v5Resources(){return title('课外自学资料','SELF-STUDY LIBRARY · 按 28 条岗位路径推荐的官方视频、讲座和在线阅读。')+'<div class="note">YouTube 播放及字幕受地区、平台和账号影响；GDC Vault 部分讲座可能需要账户或订阅。本页仅链接到原始发布，不复制或托管视频。精选资源的原始链接与作者信息已核验。播放与字幕可用性以实际平台为准。</div><div class="resource-sources"><a target="_blank" rel="noopener" href="https://www.youtube.com/@GMTK">GMTK 官方频道 ↗</a><a target="_blank" rel="noopener" href="https://www.youtube.com/@GDCFestivalofGaming">GDC 官方频道 ↗</a><a target="_blank" rel="noopener" href="https://gdcvault.com/free">GDC Vault 免费资料 ↗</a><a target="_blank" rel="noopener" href="https://book.leveldesignbook.com/">The Level Design Book ↗</a></div><section class="block resource-filter"><label>目标岗位'+choose('resource-role',['全部岗位',...cV2.tracks.map(t=>t.name)])+'</label><label>资料来源'+choose('resource-source',['全部来源','GMTK','GDC 官方','GDC Vault','The Level Design Book','官方工具文档','GameRes 游资网','研发文章与文档','樱井政博'])+'</label><label>难度'+choose('resource-level',['全部阶段','入门','进阶'])+'</label><label>查找关键词<input id="resource-search" placeholder="例如白盒、UI、3C、SQL" aria-label="搜索自学资料"></label><label class="resource-check"><input type="checkbox" id="resource-unlearned"> 仅显示未学习</label></section><div id="resource-target"></div><div id="resource-results"></div>'}
function v5ResourceInit(pref){let names=['全部岗位',...cV2.tracks.map(t=>t.name)],sources=['全部来源','GMTK','GDC 官方','GDC Vault','The Level Design Book','官方工具文档','GameRes 游资网','研发文章与文档','樱井政博'],levels=['全部阶段','入门','进阶'];let role=$('#resource-role');if(pref&&names.includes(pref))role.value=String(names.indexOf(pref));let learned=new Set();try{learned=new Set(JSON.parse(localStorage.getItem('gcl-selfstudy-v2')||'[]'))}catch{}function set(keep=false){try{learned=new Set(JSON.parse(localStorage.getItem('gcl-selfstudy-v2')||'[]'))}catch{}let ri=+role.value||0,si=+$('#resource-source').value||0,li=+$('#resource-level').value||0,q=$('#resource-search').value.toLowerCase().trim(),un=$('#resource-unlearned').checked;let list=learningResources.filter(r=>(!ri||r.roles.includes(names[ri]))&&(!si||r.source===sources[si])&&(!li||r.level===levels[li])&&(!un||!learned.has(r.id))&&(!q||JSON.stringify(r).toLowerCase().includes(q)));list.sort((a,b)=>ri?(a.level===b.level?0:a.level==='入门'?-1:1):0);$('#resource-target').innerHTML=ri?'<div class="course-reading"><b>'+esc(names[ri])+' 自学路径</b>　<a href="'+courseRoleHref(names[ri])+'">查看对应岗位专项课 ↗</a></div>':'';dbList27('#resource-results',list,rows=>'<p>学习标记保存在当前浏览器</p><div class="resource-grid">'+rows.map(r=>'<article class="card resource-card"><div class="resource-badges"><span class="tag">'+esc(r.source)+'</span><span class="tag muted-tag">'+esc(r.format)+'</span><span class="tag muted-tag">'+esc(r.level)+'</span>'+'</div><h3>'+esc(r.title)+'</h3><p class="resource-focus">'+esc(r.focus)+'</p><div class="role-chips">'+r.roles.map(x=>'<a href="'+roleResourceHref(x)+'">'+esc(x)+'</a>').join('')+'</div><div class="resource-task"><b>学习后练习</b><p>'+esc(r.practice)+'</p></div><p class="career-source">'+esc(r.access)+'</p>'+(r.playlistUrl?'<p class="career-source">官方来源：<a target="_blank" rel="noopener" href="'+esc(r.playlistUrl)+'">'+esc(r.playlist)+' ↗</a></p>':'')+'<div class="resource-actions"><a class="btn" target="_blank" rel="noopener" href="'+esc(r.url)+'">'+(['gmtk','gdc','vault','sakurai'].includes(r.kind)?'打开官方视频':r.kind==='vault-audio'?'打开官方音频':'阅读原文')+' ↗</a><button class="secondary" data-learned="'+esc(r.id)+'" aria-pressed="'+learned.has(r.id)+'">'+(learned.has(r.id)?'✓ 已学习':'标记已学习')+'</button></div></article>').join('')+'</div>'+(list.length?'':'<div class="note">没有匹配结果，换一个岗位或关键词试试。</div>'),{keepPage:keep===true,bind:root=>root.querySelectorAll('[data-learned]').forEach(b=>b.onclick=()=>{let id=b.dataset.learned;learned.has(id)?learned.delete(id):learned.add(id);try{localStorage.setItem('gcl-selfstudy-v2',JSON.stringify([...learned]))}catch{}set(true)})});}['resource-role','resource-source','resource-level','resource-unlearned'].forEach(id=>$('#'+id).onchange=set);$('#resource-search').oninput=set;set()}









