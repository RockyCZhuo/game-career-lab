/* Editorial course layer: definitions before reading, source-specific classroom text, document specimens, handoff diagrams. */
const ed29OldTitleMatches=v11TitleMatches;
function ed29AllMatches(text,role){
 const matches=ed29OldTitleMatches(text,role).map(x=>({...x}));
 const candidates=ed29TitleTerms.flatMap(term=>term.aliases.map(alias=>({term,alias}))).sort((a,b)=>b.alias.length-a.alias.length);
 for(const {term,alias} of candidates){
  if(matches.some(x=>x.term.zh===term.zh||x.term.id===term.id))continue;
  const at=v11Occurrences(text,alias.toLowerCase(),/^[A-Za-z0-9]/.test(alias)).find(([a,b])=>!matches.some(x=>a<x.end&&b>x.start));
  if(at)matches.push({start:at[0],end:at[1],term,latin:/^[A-Za-z0-9]/.test(alias)});
 }
 return matches.sort((a,b)=>a.start-b.start);
}
v11TitleMatches=ed29AllMatches;
function ed29Role(t,stage){return stage==='公共基础'?'公共基础':stage==='专业基础'?t?.group||'公共基础':t?.name||'公共基础'}
function ed29Sentence(s){return String(s||'').trim().replace(/^[；。\s]+/,'').replace(/[；。\s]+$/,'')+'。'}
function ed29Trim(s,n=240){s=String(s||'').trim();return s.length>n?s.slice(0,n).replace(/[、；，\s]+$/,'')+'…':s}
function ed29Terms(it,m,t,stage,p){
 const role=ed29Role(t,stage),title=ed29AllMatches(it.theme,t?.name).map(x=>x.term);
 if(title.length)return{title,kind:'title'};
 const a=ed29AllMatches(m.name+' '+it.output,t?.name).map(x=>x.term);
 if(a.length)return{title:a.slice(0,3),kind:'module'};
 return{title:[],kind:'concept',concept:p.v14?.concept||p.intro};
}
function ed29TermHtml(it,m,t,stage,p){
 const terms=ed29Terms(it,m,t,stage,p);
 return '<section class="ed29-terms"><h4>先读概念</h4>'+ (terms.title.length?'<div class="ed29-term-grid">'+terms.title.map(x=>'<article class="ed29-term"><h5>'+esc(x.zh)+' <small>'+esc(x.en)+'</small></h5><p>'+esc(x.definition)+'</p><p><b>开发实例：</b>'+esc(x.example)+'</p></article>').join('')+'</div>':'<article class="ed29-term"><h5>'+esc(it.theme)+'</h5><p>'+esc(terms.concept)+'</p><p><b>开发实例：</b>'+esc(p.v14?.demonstration||p.work)+'</p></article>')+'</section>';
}
function ed29Citations(it,m,t,stage,p){
 const role=ed29Role(t,stage),lookup=role+'|'+(t?.name||''),text=[it.theme,it.output,m.name].join(' '),list=[],seen=new Set();
 function add(a){if(!a.title||seen.has(a.title))return;seen.add(a.title);list.push(a)}
 const quotes=ed29Quotes.filter(q=>q.scope.split('|').some(s=>lookup.split('|').includes(s))&&q.match.test(it.theme+' '+m.name));
 for(const q of quotes.slice(0,1))add({...q,type:'书籍原文短引'});
 if(stage==='公共基础'){
  const l=ccLessons[curriculumV2.common.findIndex(x=>x.name===m.name)*4+m.items.indexOf(it)];
  for(const rd of (l?.reading||[]).slice(0,2)){const b=ccBooks[rd.key];add({title:b.title,location:rd.loc,type:'书籍方法 · 教研转述',note:b.scope})}
 }
 if(p.v18){for(const k of p.v18.keys.slice(0,2)){const b=v18Books[k];if(b)add({title:b.title+' · '+b.author,location:p.v18.loc||b.loc,type:'书籍方法 · 教研转述',note:p.v18.principle+'。'+p.v18.operation});}}
 const main=v14Sources[p.v14?.source];
 if(main)add({title:main[0],location:main[1],url:main[2],type:main[2]?'研发资料 · 教研转述':'书籍方法 · 教研转述',note:p.v14.concept});
 if(stage==='岗位专项'){
  const index=t.modules.indexOf(m)+1,lesson=m.items.indexOf(it)+1,assigned=v10RoleMap.get(v10AssignKey(t.name,index,lesson))||[];
  const article=assigned.find(a=>a.type==='article');
  if(article)add({title:article.row.title+' · '+article.row.provider,url:article.row.url,location:'研发文章',type:'网络研发资料 · 教研转述',note:article.row.focus+'。本课应用：'+article.practice});
 }
 const web=ed29Web.filter(x=>x.roles.split('|').includes(t?.name||role)&&x.match.test(text));
 const selected=web.find(x=>['rig-chain','anim-chain','hit','net','blockout','hud','ta','audio','analytics','qa','live-ops','pm','playtest','steam'].includes(x.key))||web[0];
 if(selected)add({title:selected.title,location:'公开行业实践',url:selected.url,note:selected.process,type:'网络研发资料 · 教研转述',key:selected.key});
 if(!list.some(x=>x.url)){
  const fallback=ed29Web.find(x=>x.key===ed29RoleWebFallback[role]);
  if(fallback)add({title:fallback.title,url:fallback.url,location:'岗位关联阅读 · 工序背景',note:fallback.process,type:'网络研发资料 · 教研转述',key:fallback.key});
 }
 if(!list.some(x=>x.type.includes('书籍'))){
  const b=(t?.name&&v18BooksForRole(t.name)[0]);
  if(b&&b.loc){add({title:b.title+' · '+b.author,location:b.loc,note:b.focus,type:'书籍方法 · 岗位关联阅读'});}
  else{const src=v14Sources[ed29BookFallback[role]?.[0]];if(src)add({title:src[0],location:src[1],note:'按本课主题查阅相关章节。',type:'书籍方法 · 岗位关联阅读'});}
 }
 return list;
}
function ed29Footnotes(list,offset=0){return list.map((a,i)=>'<sup class="ed29-foot"><button type="button" class="ed29-cite" data-ed29-source="'+esc(JSON.stringify(a))+'" onclick="ed29OpenCitation(this)" aria-label="'+esc('查看参考 '+(i+1+offset)+' '+a.title)+'">['+(i+1)+']</button></sup>').join('')}
function ed29OpenCitation(el){
 let a;try{a=JSON.parse(el.dataset.ed29Source)}catch{return}
 let d=document.getElementById('ed29-reference-dialog');if(!d){d=document.createElement('dialog');d.id='ed29-reference-dialog';d.className='ed29-dialog';document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d)d.close()});}
 d.innerHTML='<div class="ed29-dialog-body"><button type="button" class="ed29-dialog-close" onclick="this.closest(\'dialog\').close()" aria-label="关闭引用">×</button><div class="ed29-source-type">'+esc(a.type)+'</div><h3>'+esc(a.title)+'</h3><p class="ed29-source-location">'+esc(a.location||'公开资料原文')+'</p>'+(a.quote?'<blockquote lang="'+(/^[A-Za-z]/.test(a.quote)?'en':'zh-CN')+'">'+esc(a.quote)+'</blockquote><p><b>用于本课：</b>'+esc(a.note||'')+'</p>':'<p><b>内容摘要：</b>'+esc(a.note||'')+'</p><small>教学归纳，非原文逐字引用。</small>')+(a.url?'<p><a href="'+esc(a.url)+'" target="_blank" rel="noopener noreferrer">阅读原始资料 ↗</a></p>':'<p><a href="#resources/books-all" onclick="this.closest(\'dialog\').close()">在推荐书籍中查找 ↗</a></p>')+'</div>';
 if(!d.open)d.showModal();
}
function ed29SourceBlock(it,m,t,stage,p){
 const list=ed29Citations(it,m,t,stage,p),web=list.find(x=>x.key)||list.find(x=>x.url);
 if(!web)return '';
 return '<aside class="ed29-industry"><h4>研发实践</h4><p>'+esc(web.note)+ed29Footnotes([web],list.indexOf(web))+'</p><p><b>课堂任务：</b>'+esc(p.v14?.demonstration||p.work)+'</p></aside>';
}
function ed29DocType(it,stage){
 const o=it.output||'';
 // Only written outputs, tables and structured diagrams, not every rendered asset or executable.
 if(!/表|单|文档|策划案|说明|记录|简报|报告|分析|复盘|计划|矩阵|清单|字典|目录|备忘|规格|规范|用例|日志|方案|流程图|关系图|时序图|状态图|模型图|地图标注|设计意图|证据|总结|评审|需求|授权|剧本|对白|分镜|参考板|草案|答卷|简历|看板/.test(o))return null;
 const h=it.theme+' '+o;
 if(/一页.*简报|概念简报|设计说明|设计文档|策划案|GDD/.test(o))return ed29DocTypes.find(x=>x[0]==='设计规格／GDD');
 if(/技能配置|技能表|状态表|事件表|时序表|接口字段|配置表/.test(o))return ed29DocTypes.find(x=>x[0]==='状态与事件表');
 const preferred=ed29DocTypes.find(x=>x[1].test(o));
 return preferred||ed29DocTypes.find(x=>x[1].test(h))||ed29DocTypes.at(-1);
}
function ed29SampleRows(type,it,m,t,stage,p){
 const role=ed29Role(t,stage),name=type[0],rows=type[3].map(r=>[...r]);
 // A populated example uses actual lesson material; unexecuted checks stay pending. 
 if(name==='伤害／成长计算工作簿'){
  if(/概率|随机|掉落|期望/.test(it.theme+' '+it.output))return [['DROP-01','权重3 / (3+1)','75%','两项概率之和100%'],['DROP-02','权重1 / (3+1)','25%','固定种子运行1000次后另记频数'],['DROP-03','权重0 / 4','0%','校验全零权重非法']];
  if(/经济|产耗|资源|币|通胀/.test(it.theme+' '+it.output))return [['RES-01','初始100 + 产出30 − 消耗20','110','库存不得为负'],['RES-02','初始110 +30 −40','100','同周期净产出 −10'],['RES-03','初始100 +0 −120','拒绝','不足时禁止扣减']];
  if(/成长|经验|等级/.test(it.theme+' '+it.output))return [['LV-01','目标10分钟 × 20经验/分','200 XP','由目标时间反推门槛'],['LV-02','目标15分钟 × 20经验/分','300 XP','增量门槛'],['LV-03','200 + 300','500 XP','累计经验口径']];
  return rows;
 }
 if(name==='数据分析／指标口径'){
  if(/留存/.test(it.theme+' '+it.output))return [['C-01','D0新增用户去重','100','固定注册日'],['C-02','D1登录且属于D0队列','62','去重 user_id'],['C-03','D1留存 = 62 / 100','62%','明确时区和日期']];
  if(/付费|收入/.test(it.theme+' '+it.output))return [['PAY-01','同期活跃','100','玩家去重'],['PAY-02','付费10人；收入150','150元','模拟课堂值'],['PAY-03','付费率10%；ARPPU=150/10','15元','说明币种及退款']];
  return rows;
 }
 if(name==='缺陷报告／测试用例表'){
   rows[0][1]=ed29Trim(p.v14?.demonstration||p.work,150);rows[0][2]=ed29Trim(p.criterion,130);
   if(/动画|绑定|角色|场景|灯光|特效|UI/.test(role)){rows[1][1]='将相同资产置于第二姿态／机位或设备';rows[1][2]='结构、尺度及表现满足既定约束';rows[2][1]='缺失引用或导出规格不符';rows[2][2]='验收退回并记录资产ID';}
   return rows;
 }
 if(name==='设计规格／GDD'){
   const patterns={
    '战斗策划':[['SK-01','待机；攻击输入，体力≥10','准备12帧；有效4帧；恢复16帧','记录帧表与命中窗'],['SK-02','有效帧；目标进入扇形判定区','扣除10体力；触发命中事件','只结算一次；反馈与判定对齐'],['AI-01','敌人失去目标或障碍阻挡','转入搜索状态；3秒后退战','状态日志可追踪']],
    '关卡策划':[['LV-01','玩家由入口出发','识别主线地标，沿可通行主路前进','第一次游玩路径可记录'],['LV-02','玩家选择支路','获得探索奖励后回到主路','支路有明确入口和出口'],['LV-03','死亡、退出或返回','按约定检查点复位','无阻塞及重复奖励']],
    '系统策划':[['SYS-01','进入探索区；背包有空位','沿路线A或B获取资源，记录资源ID','两条路线均可完成'],['SYS-02','玩家到达补给点；库存充足','消耗材料换取补给；更新状态','库存和UI同步'],['SYS-03','中途退出或库存不足','保存进度或给出原因提示','重入后无重复结算']],
    '玩法策划':[['GAME-01','玩家进入初始局面','发放相同初始资源；开放行动选择','两类策略可尝试'],['GAME-02','采取冒险行动或保守行动','按相应规则结算风险与奖励','记录策略和收益'],['GAME-03','达到胜负条件','结算并回到准备阶段','重置后无残留']],
    '任务策划':[['Q-01','未接取；与NPC交互','创建任务ID，显示目标','状态为Accepted'],['Q-02','满足目标事件，选择A或B','更新分支标志并开启相应对白','不串支线'],['Q-03','完成并领取奖励','原子保存领奖标志和奖励流水','重进不重复发放']],
    '游戏UI/UX':[['UI-01','进入功能页面','呈现标题、任务、主操作及返回','主操作易识别'],['UI-02','资源不足或等待','禁用确认，区分加载与失败','可通过提示恢复'],['UI-03','切换宽高比或手柄','重排布局与焦点','所有关键操作可达']]
   };
   if(patterns[role])return patterns[role];
   rows[0][1]=ed29Trim(p.v14?.concept||p.intro,150);rows[0][2]=ed29Trim(p.work,130);rows[0][3]=ed29Trim(p.criterion,115);
   return rows;
 }
 if(name==='状态与事件表'){
  if(['战斗策划','战斗与玩法策划'].includes(role)||role==='动画'||role==='特效')return [['ATT-01','Ready；攻击输入且资源充足','进入准备；12帧','Windup'],['ATT-02','第12–15帧；目标处于有效盒','检测命中；触发音效/特效','Active'],['ATT-03','有效窗结束；16帧恢复','按取消条件接续或退回','Recovery → Ready']];
  if(role==='任务策划'||role==='剧情/文案策划')return [['Q-01','未接取；与NPC对话','写任务ID，显示目标','Accepted'],['Q-02','已接取；满足条件A/B','更新完成事实，开启领奖','Completed'],['Q-03','Completed；领取且未发放','原子写奖励与已领标记','Rewarded']];
  if(role==='服务端开发'||role==='客户端开发')return [['MSG-01','合法 requestId / session','校验身份与字段','Accepted'],['MSG-02','首次 requestId','执行业务；写入结果','Committed'],['MSG-03','相同 requestId 重放','返回既有结果；不重复执行','Committed']];
  return rows;
 }
 if(name==='制作排期／职责看板'){
  const f=ed29FlowData(t,stage);rows[0]=['P-01',f[0],f[1]+' · D1','待确认'];rows[1]=['P-02','P-01 · '+f[2],ed29Trim(it.output,100)+' · D2','等待前置'];rows[2]=['P-03','P-02 · '+f[4],f[5]+' · D3','待验收'];
  return rows;
 }
 if(name==='资产规格／验收清单'){
  const f=ed29FlowData(t,stage);rows[0]=['ASSET-01',ed29Trim(it.output,100),f[0],ed29Trim(p.feature,90)];rows[1]=['ASSET-02','示例导出／预览件',f[2],ed29Trim(p.evidence,130)];rows[2]=['ASSET-03','下游测试件',f[4],f[7]];
  return rows;
 }
 if(name==='视觉／叙事审阅表'){rows[0][1]=ed29Trim(p.v14?.concept||p.intro,105);rows[1][1]=ed29Trim(p.v14?.demonstration||p.work,140);rows[2][1]=ed29Trim(it.output,100);rows[2][2]=ed29Trim(p.criterion,110);return rows}
 rows[0][1]=ed29Trim(p.v14?.concept||p.intro,130);rows[1][1]=ed29Trim(p.work,140);rows[2][1]=ed29Trim(p.criterion,130);
 return rows;
}
function ed29DocHtml(it,m,t,stage,p){
 const type=ed29DocType(it,stage);if(!type)return '';
 const [name,_,cols]=type,rows=ed29SampleRows(type,it,m,t,stage,p),sheet=/表|工作簿|清单|看板|口径|矩阵/.test(name),file=it.output.replace(/[\/\\:*?"<>|]/g,'-').slice(0,40)+(sheet?'.xlsx':'.docx');
 const spec={title:it.output,role:ed29Role(t,stage),purpose:ed29Trim(p.v14?.concept||p.intro,230),task:ed29Trim(p.work,340),evidence:ed29Trim(p.evidence,300),cols,rows,sheet,file};
 return '<section class="ed29-document"><h4>文档产出示例</h4><button class="ed29-doc-download" type="button" data-ed29-doc="'+esc(JSON.stringify(spec))+'" onclick="ed29DownloadDoc(this)">下载 '+(sheet?'Excel 工作簿':'Word 文档')+' ↗</button><div class="ed29-doc-window"><div class="ed29-doc-top"><span class="ed29-file-icon">'+(sheet?'X':'W')+'</span><div><b>'+esc(file)+'</b><small>课堂示例 · v0.1 · 草稿</small></div><span class="ed29-file-type">'+(sheet?'工作簿':'文档')+'</span></div><div class="ed29-doc-ribbon"><span>文件</span><span>开始</span><span>插入</span><span>审阅</span><span>'+esc(sheet?'数据':'布局')+'</span></div><div class="ed29-doc-sheet"><div class="ed29-doc-head"><div>GAME CAREER LAB / TRAINING SAMPLE</div><h5>'+esc(it.output)+'</h5><p>'+esc(name)+' · '+esc(p.v14?.case||'原创课堂练习')+'</p></div><div class="ed29-doc-meta"><span><b>责任：</b>'+esc(ed29Role(t,stage))+'</span><span><b>版本：</b>V0.1</span><span><b>状态：</b>待验收</span></div><p class="ed29-doc-text"><b>目的／范围</b><br>'+esc(ed29Trim(p.v14?.concept||p.intro,230))+'</p><p class="ed29-doc-text"><b>具体任务与操作</b><br>'+esc(ed29Trim(p.work,340))+'</p><div class="ed29-table-scroll"><table><thead><tr>'+cols.map(s=>'<th>'+esc(s)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="ed29-doc-text"><b>验收与附件</b><br>'+esc(ed29Trim(p.evidence,300))+'</p><div class="ed29-doc-rev">修订记录：V0.1 · 示例初稿 · 评审状态待确认</div></div><div class="ed29-doc-bottom"><span>第 1 页 / 示例结构</span><span>100%</span></div></div><p class="ed29-doc-note">原创填写示例（含假设数据），不是任何企业的内部文档或真实测试结果。按本课要求在 Word、Excel、Notion 或对应工具中完成自己的版本。</p></section>';
}
const ed29FoundationFlow={'策划':'系统策划','美术':'3D场景/道具','程序':'客户端开发','测试':'QA测试','音频':'游戏音频','CG':'CG/过场动画','运营数据':'游戏数据分析','项目管理':'项目管理'};
function ed29FlowData(t,stage){const r=ed29Role(t,stage);return ed29Flows[ed29FoundationFlow[r]||r]||['制作人/主策划','项目需求、分工及验收目标','设计／制作责任人','规格、样件及具体交付','美术、程序及相关下游','实现、集成与接收检查','QA/项目管理','复测、评审与版本确认']}
function ed29HasFlow(it,m,stage){return /对接|交接|协作|跨岗|管线|联调|接口|交付|移交|验收|依赖|导入|导出|串测|集成|审批|发布|资源规范|生产|制作流程|模型师|纳入|同步|完整流程|异常恢复/.test(it.theme+' '+it.output+' '+m.name)}
function ed29FlowHtml(it,m,t,stage,p){
 if(!ed29HasFlow(it,m,stage))return '';
 const f=ed29FlowData(t,stage),roles=[f[0],f[2],f[4],f[6]],actions=[f[1],ed29Trim(it.output,115)+'；'+f[3],f[5],f[7]],titles=['上游需求／评审','本岗制作及确认','下游接收／联调','验收与反馈'];
 return '<section class="ed29-flow"><h4>研发对接流程</h4><ol class="ed29-flow-chart">'+roles.map((r,i)=>'<li><span class="ed29-flow-step">0'+(i+1)+'</span><h5>'+titles[i]+'</h5><strong>'+esc(r)+'</strong><p>'+esc(actions[i])+'</p></li>').join('')+'</ol><div class="ed29-feedback"><span>↶</span><p><b>不通过：</b>'+esc(f[6])+' 将版本、复现步骤及问题退回 '+esc(f[2])+'，按原始条件修订；若需求或预算变更，退回 '+esc(f[0])+' 确认后再交付。</p></div><p class="ed29-flow-note"><b>通过条件：</b>'+esc(ed29Trim(p.criterion,230))+' 角色与流程为典型教学项目分工，实际团队由项目规模与JD决定。</p></section>';
}
const ed29PreviousPlan=v8Plan;
v8Plan=function(it,m,t,stage){
 const p=ed29PreviousPlan(it,m,t,stage),ctx=p.v14;
 if(!ctx)return p;
 if(stage==='公共基础'){
  p.intro=p.intro.replace(/ 新书方法与课堂验证：结合已收录著作的具体教学方法。/g,'');
 }else{
  const a=ed29Sentence(ctx.concept),demo=ed29Sentence(ctx.demonstration),caseLabel=ctx.case;
  let intro=a;
  if(!a.includes(demo.slice(0,Math.min(demo.length,25))))intro+=' 在'+caseLabel+'中，'+demo.replace(/^(课堂|教师)(演示|示范)[:：]?/,'');
  if(p.v18)intro+=' '+ed29Sentence(p.v18.operation);
  p.intro=intro;
  // Replace generic scaffolding with existing task-specific actions and direct assessment sentences.
  const c=p.agenda;
  if(c.length>=4){
   c[0].body=ed29Sentence(ctx.concept)+(ctx.phase&&ctx.related?' '+ed29Sentence(ctx.related):'');
   c[1].body=ed29Sentence(ctx.demonstration)+(ctx.demonstration.includes(p.feature)?'':' 工具操作：'+ed29Sentence(p.feature));
   const prior=m.items[m.items.indexOf(it)-1]?.output;
   c[2].body=(prior?'输入：'+prior+'。':'')+ed29Sentence(p.work)+(p.v18?' '+ed29Sentence(p.v18.operation):'');
   c[3].body=ed29Sentence(p.criterion)+' '+ed29Sentence(p.evidence)+(p.v18?' '+ed29Sentence(p.v18.check):'');
  }
 }
 return p;
};
const ed29PreviousHtml=v8LessonHtml;
v8LessonHtml=function(it,m,t,stage){
 const p=v8Plan(it,m,t,stage),refs=ed29Citations(it,m,t,stage,p);
 let html=ed29PreviousHtml(it,m,t,stage);
 html=html.replace('<h4>课时介绍</h4>',ed29TermHtml(it,m,t,stage,p)+'<h4>课时介绍</h4>');
 html=html.replace(/(<p class="lesson-intro">[\s\S]*?)(<\/p>)/,(_all,a,b)=>a+ed29Footnotes(refs)+b);
 // Keep figures, three-engine links, labs, classroom notes, and exact extra articles; consolidate only repetitive source prose.
 html=html.replace(/<aside class="v14-teaching-source">[\s\S]*?<\/aside>/g,'').replace(/<aside class="v18-reading-note">[\s\S]*?<\/aside>/g,'');
 const extras=ed29SourceBlock(it,m,t,stage,p)+ed29DocHtml(it,m,t,stage,p)+ed29FlowHtml(it,m,t,stage,p);
 // Insert once below the lesson's delivery section (before subsequent glossary/reading/game blocks).
 const mark='</section></div>',start=html.indexOf('<section class="v8-delivery">'),at=start<0?-1:html.indexOf(mark,start);
 return at<0?html+extras:html.slice(0,at)+mark+extras+html.slice(at+mark.length);
};
const ed29PreviousClassroom=ccLessonPage;
ccLessonPage=function(l){
 const m=curriculumV2.common[l.module],it=m?.items[l.number-1-l.module*4];if(!it)return ed29PreviousClassroom(l);
 const p=v8Plan(it,m,null,'公共基础'),base=ed29PreviousClassroom(l);
 return base.replace('<p>'+esc(l.intro)+'</p>',ed29TermHtml(it,m,null,'公共基础',p)+'<p>'+esc(p.intro)+ed29Footnotes(ed29Citations(it,m,null,'公共基础',p))+'</p>').replace('<div class="cc-bottom-grid">',ed29DocHtml(it,m,null,'公共基础',p)+ed29FlowHtml(it,m,null,'公共基础',p)+'<div class="cc-bottom-grid">');
};
