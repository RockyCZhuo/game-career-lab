/* V57 student-facing lecture: one teaching thread, original excerpts with context,
   and a clear path from explanation to the artifact and the next real lesson. */
const gcl57StageNames=['公共基础','专业基础','岗位专项'];
const gcl57Canon=x=>String(x||'').normalize('NFKC').replace(/[\s。；，、：:！!？?「」“”]/g,'');
const gcl57End=x=>String(x||'').trim().replace(/[。；;，,]+$/,'')+'。';
const gcl57Distinct=(a,b)=>{let x=gcl57Canon(a),y=gcl57Canon(b);return x.length>0&&(!y.includes(x))&&(!x.includes(y)||y.length<12)};
function gcl57Domain(it,m,t,s,p){
 const base=v53Primary(it,m,s===0?null:t,v38StageKeys[s],p),role=t.name,theme=it.theme+' '+it.output+' '+m.name;
 if(s===0)return base;
 if(s===1&&/运营|数据/.test(t.group))return /实验|AB|A[/]B|假设/.test(theme)?'exp':/运营|发行|传播|渠道/.test(it.theme)?'ops':'data';
 if(s!==2)return base;
 if(role==='游戏数据分析')return /实验|AB|A[/]B|假设/.test(theme)?'exp':'data';
 if(role==='服务端开发'&&['stat','econ','growth','balance','damage'].includes(base))return /事务|一致性|存储|恢复|重试|持久化/.test(theme)?'rollback':'onlineflow';
 if(role==='绑定'){if(/布料|软体/.test(it.theme+' '+m.name))return 'cloth';if(['deliver','gdd','scope','prototype','merge','cloth'].includes(base))return 'rig';}
 if(role==='动画'&&['deliver','gdd','scope','prototype','merge','concept'].includes(base))return 'anim';
 if(role==='角色原画'||role==='场景原画')if(['deliver','gdd','scope','merge'].includes(base))return 'concept';
 if(role==='项目管理'&&base==='career')return /风险|决策|进度|计划|依赖/.test(theme)?'scheduler':'scope';
 if(role==='游戏UI/UX'&&base==='prototype')return 'ui';
 if(role==='3D角色'||role==='3D场景/道具')if(['deliver','merge','gdd'].includes(base)&&/模型|网格|导出|材质|贴图|资产/.test(theme))return /贴图|UV|纹理|烘焙/.test(theme)?'uv':'mesh';
 return base;
}
function gcl57References(it,m,t,s,p){
 let domain=gcl57Domain(it,m,t,s,p),head=it.theme+' '+it.output,body=m.name+' '+(p.intro||'');
 let scored=gcl57Sources.filter(q=>q.groups.includes(domain)).map(q=>{
  const terms=q.match.split('|');let score=terms.reduce((n,k)=>n+(head.toLowerCase().includes(k.toLowerCase())?8:body.toLowerCase().includes(k.toLowerCase())?1:0),0);
  return {q,score};
 }).sort((a,b)=>b.score-a.score);
 if(!scored.length)return [];
 // Prioritize precise title and output matches. A second source is optional:
 // never append an unrelated quotation merely to meet a count.
 const first=scored[0],second=scored.find(x=>x.q.kind!==first.q.kind&&x.score>=8);
 return [first.q,...(second&&first.score>=8&&!(/Monte Carlo|随机种子/.test(head)&&second.q.id.startsWith('Numerical-78'))?[second.q]:[])];
}
const gcl57BridgePrompts={
 career:'岗位需求会随产品和职级变化，所以不能仅凭岗位名或教材分类下结论。',deliver:'交付的关键是接收者能否在不依赖作者口头解释的情况下继续工作。',scope:'范围越大不一定越好，关键是优先验证最影响体验或制作成本的假设。',gdd:'写文档的目标是消除团队对于条件、结果与边界的歧义。',loop:'把一次行为放回连续游玩中观察，它是否改变了玩家的下一次决定？',states:'只画出成功路径容易遗漏规则；状态的失败、取消和重复请求也是设计的一部分。',prototype:'原型的精细程度取决于要验证的问题，不取决于图面是否像正式产品。',econ:'资源的流入、转移和流出不能混为一谈，只有先确定模型边界才有办法计算净变化。',growth:'数值成长要对应阶段和成本，比较相邻阶段的增量比只看终点更容易发现断层。',stat:'同样的数字可能代表百分比、固定值或单位时间增量；计算以前先确认单位与适用范围。',damage:'以下只讨论虚拟游戏中的属性结算，关注的是数值规则、输入范围和运算顺序。',balance:'平衡判断不能只比较一个终点数字，还要检查不同目标、投入及情境下的相对收益。',prob:'概率模型需要区分单次结果、重复试验与条件限制；一次观察不能说明总体分布。',combat:'在游戏中，规则决定操作结果，动画、音频和画面反馈负责让玩家理解这个结果。',feel:'游戏感可以来自输入、运动、声音和视觉表现的组合，不要先把所有参数一起调高。',ai:'游戏角色的行为由感知条件、游戏状态和决策规则共同决定。先想清楚何时转换，再讨论表现。',level:'关卡图纸表达的是设计意图，必须通过玩家在引擎中的实际移动来检验。',world:'空间规模、通行关系与加载范围会互相制约，不应从一张截图推断整个场景的体验。',storyspace:'叙事空间应让玩家通过实际行动获得信息；不要假定每个人都会沿设计者预想的顺序阅读。',narrative:'交互叙事作品既包含文字，也包含玩家何时能听到、看到或改变故事内容的规则。',environment:'场景资产同时具有视觉和制作属性，尺寸、枢轴、拼接边界和复用策略决定它能否进入生产。',ui:'界面设计的对象是玩家完成任务的全过程，不能只检查成功时的静态画面。',access:'一种传达方式在某些玩家及设备上可能失效，应有不依赖单一视觉或声音信号的解释方式。',concept:'原画首先解决设计问题，其次才是绘画表现。视觉特点需要在关键视角和工作交接中保持可辨认。',artstyle:'风格不是滤镜，而是一组能在多个资产上重复使用的造型、色彩和材质约束。',mesh:'网格要同时符合轮廓、变形与运行要求，细分越多并不意味着资产越适合实时游戏。',uv:'三维表面和二维纹理存在映射关系，拉伸、接缝与密度应在实际显示效果中检查。',texturetime:'贴图需求需要配合最终使用范围与资源预算，不能仅以单张源文件的清晰程度判断。',material:'材质参数需要在相同环境条件下比较，否则光源、曝光或后处理会干扰判断。',lighting:'灯光既影响空间辨认，也影响材质与情绪；应以真实镜头和场景动线检验。','lighting-key':'先固定影响画面的其他条件，再调整灯光或曝光参数，才能分辨究竟是什么造成画面变化。',rig:'绑定是从模型形体到可控变形的桥梁。要测试极限姿势和实际动作，不能只看默认姿态。',cloth:'布料效果涉及网格、约束、碰撞和求解过程，必须在相同运动条件下评估。',anim:'动画不仅要在时间轴里成立，还要与玩家输入、状态切换或游戏事件衔接。',face:'面部表现要同时考虑中性姿态、表情组合、可控变形和镜头可读性。',camera:'相机建立玩家能看到的信息范围；最终应从游戏实际操作视角检查，而不只是编辑器预览。',vfx:'特效的重要作用之一是传达游戏发生了什么。效果层过多可能反而遮蔽玩家需要看到的信息。',perf:'性能分析先定位问题发生的条件和时间，再寻找具体消耗，不能从平均帧率推断原因。',stream:'加载与卸载的对象要有明确范围和时机，避免单测一个场景正常、切换时却出现缺失。',engine:'引擎的资源、场景实例和运行时逻辑各有职责，区分之后才容易定位错误。',component:'组件、状态与接口应各自处理明确职责，观察多实例或重复调用时是否仍符合约定。',systems:'先明确每部分对外输入、内部状态与输出，再说明部分之间如何协作。','editorblueprint':'工具要明确输入和输出；既要让一次操作成功，也要让使用者理解错误和重复执行的结果。',net:'单机运行正确不代表联网运行正确；验证时要区分各端观察到的状态与最终一致的状态。',rollback:'游戏中的恢复或回滚需要明确先前状态和重试结果，避免一次异常造成后续状态不一致。',onlineflow:'从完整在线流程看待等待、失败、重连和恢复；不要只验证顺利完成的一次请求。',physics:'引擎内物理结果依赖对象参数、时间和接触条件，测试必须记录相同初始条件。',qa:'测试的目标不是说服别人设计正确，而是用可以重复的证据说明实际与预期是否一致。','qa-tool':'可复核的测试结果必须记录输入、版本、步骤和实际观察，不能只贴一张红色报错截图。','qa-recovery':'复现是定位问题的前提；把初始状态与触发条件尽量缩小，才能让别人确认修复结果。',localization:'本地化不是逐字替换，信息必须在目标语言、界面尺寸和触发语境中仍然成立。',data:'指标只有在口径、时间、样本和使用目的明确时才可比较。',exp:'实验只需验证清楚的假设；同时改变许多变量会使结果难以解释。',ops:'运营方案要把真实玩家行为、资源变化和版本条件联系起来，而非只列活动形式。',marketing:'传播决策应围绕明确人群和可观测结果，不要把浏览量等同于长期玩家价值。',audio:'声音需要在实际游戏情境中检验，不是单听音频文件就能确定是否合适。','sound-event':'游戏音频依赖触发条件、声音资源和运行时事件的对应关系。',audio3d:'空间音频应从玩家在不同位置和朝向的感受出发，保持环境和音源信息可辨认。',music:'交互音乐要兼顾音乐段落的完整性和游戏状态的变化时机。',merge:'合并工作先明确各版本修改的内容和依赖；集成之后还需要重新检查完整流程。',scheduler:'计划中的任务要连接到实际可检验的交付和依赖，进度百分比本身并不说明成果质量。'};
function gcl57Prior(t,s,mi,li,m){
 const mods=v38Modules(t,s);if(li>0)return {it:m.items[li-1],mi,li:li-1,s};if(mi>0){let prev=mods[mi-1];return {it:prev.items[prev.items.length-1],mi:mi-1,li:prev.items.length-1,s}}return null;
}
function gcl57Next(t,s,mi,li,m){
 const mods=v38Modules(t,s);if(li+1<m.items.length)return {it:m.items[li+1],mi,li:li+1,s};if(mi+1<mods.length)return {it:mods[mi+1].items[0],mi:mi+1,li:0,s};return null;
}
function gcl57Jump(t,x){return '<a class="gcl57-lesson-link" href="'+esc(v38CourseHref(t.name,x.s,x.mi,x.li))+'">'+esc(x.it.theme)+'</a>'}
function gcl57Citation(q,n){let title=esc(q.title),loc=q.kind==='book'?' · '+esc(q.locator):'';return '<figure class="gcl57-cite" data-gcl57-source="'+esc(q.id)+'"><blockquote lang="'+(/^[\x00-\x7f]/.test(q.quote)?'en':'zh-CN')+'">'+esc(q.quote)+'</blockquote><figcaption>['+n+'] '+(q.kind==='book'?'书籍原文 · ':'网络原文 · ')+(q.url?'<a href="'+esc(q.url)+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a>':title+loc)+'</figcaption></figure><p class="gcl57-reading-explanation">'+esc(q.comment)+'</p>'}
function gcl57UsefulCriterion(p,domain,note,extra){
 let chunks=String(p.criterion||'').split(/[；;。]+/).map(x=>x.trim()).filter(x=>x&&!/按具体交付要件|保存专业工具源文件|至少记录两个具体观察点|每项判断都有对应证据|记录版本、前置、执行步骤、预期与实际|保留源文件及清晰视图|清晰呈现.*过程|按本课目标提交|对照上述验收/.test(x));
 let check=p.v18?.check;
 if(check&&!chunks.includes(check))chunks.push(check);
 chunks=chunks.filter((x,i)=>chunks.indexOf(x)===i&&gcl57Distinct(x,note)&&(!extra||gcl57Distinct(x,extra)));
 return chunks.slice(0,2);
}
function gcl57Opening(t,s,mi,li,m,prior,domain,note){
 if(!prior)return '<p class="gcl57-opening">'+esc(gcl57BridgePrompts[domain]||'从一个实际制作问题入手，先确定判断依据，再考察具体实现。')+'</p>';
 // Adjacent tasks may be parallel, not necessarily mandatory dependencies.
 // Connect within a module; a module boundary is called out explicitly.
 if(li===0)return '<p class="gcl57-opening">前一模块以'+gcl57Jump(t,prior)+'收尾，接下来转入「'+esc(m.name)+'」。'+esc(gcl57BridgePrompts[domain]||'这一模块关注新的制作问题。')+'</p>';
 let out=prior.it.output,cur=m.items[li].theme;
 const prefix=/测试|验证|检验|复核|评估|复盘|优化|迭代|修正/.test(cur)?
   '前一节（'+gcl57Jump(t,prior)+'）的成果是「'+esc(out)+'」。现在要进一步检查相关判断能否在实际条件下成立。':
   /交付|对接|集成|发布|汇报|整理|打包/.test(cur)?
   '上一节'+gcl57Jump(t,prior)+'关注的是制作本身；现在把视线转向成果怎样被其他成员接收、检查和使用。':
   '从上一节'+gcl57Jump(t,prior)+'的「'+esc(out)+'」继续往下看。'+esc(gcl57BridgePrompts[domain]||'这个阶段的工作还要考虑接收方的需求。');
 return '<p class="gcl57-opening">'+prefix+'</p>';
}
function gcl55ClassroomHtml(it,m,t,s,mi,li,p){
 const key=v40LessonKey(t,s,mi,li),note=gcl55Expanded[key];if(!note)return '';
 const primary=gcl57Domain(it,m,t,s,p),refs=typeof gcl58RefsForKey==='function'?gcl58RefsForKey(key,it,m,t,s,p):gcl57References(it,m,t,s,p);
 const prior=gcl57Prior(t,s,mi,li,m),next=gcl57Next(t,s,mi,li,m),extra=(typeof gcl58Examples!=='undefined'&&gcl58Examples[key])||gcl57StudentExamples[key]||gcl55ExtraExample(key);
 let body=gcl57Opening(t,s,mi,li,m,prior,primary,note)+'<p class="gcl57-core">'+esc(note)+'</p>';
 // Original source stays in the relevant explanation, with its own note and exact locator.
 if(refs.length){body+=gcl57Citation(refs[0],1);if(refs[0].reading)body+='<p class="gcl58-reading">建议继续阅读：'+esc(refs[0].reading)+'。 <a href="#resources/books-all" class="gcl58-books-link">课外自学书库 ↗</a></p>';if(refs.length>1&&gcl57Distinct(refs[0].comment,refs[1].comment))body+=gcl57Citation(refs[1],2)}
 if(extra&&gcl57Distinct(extra,note))body+='<p class="gcl57-worked">'+esc(gcl57End(extra))+'</p>';
 else {
  let c=p.v14?.case||'',demo=p.v14?.demonstration||p.v18?.operation||'';
  // Avoid the old agenda fragments and undefined examples. These are clearly marked as
  // the existing in-class demonstration, not claims about a commercial title.
  if(c&&demo&&gcl57Distinct(demo,note)&&!/^教师|^学生|^工具操作/.test(demo)){
   body+='<p class="gcl57-worked">在课堂示例「'+esc(c.replace(/^原创「(.*)」(.*)$/,'原创《$1》$2').replace(/「/g,'《').replace(/」/g,'》'))+'」中，可以'+esc(gcl57End(demo.replace(/^可以/,"")))+'</p>';
  } else if(demo&&gcl57Distinct(demo,note))body+='<p class="gcl57-worked">试着把刚才的判断用到具体操作中：'+esc(gcl57End(demo))+'</p>';
 }
 let criteria=(typeof gcl58Checks!=='undefined'&&gcl58Checks[key])?[gcl58Checks[key]]:gcl57UsefulCriterion(p,primary,note,extra);
 // Read the real expected artifact, not another copy of the classroom timetable.
 let work=String(p.work||'').trim();
 let brief=work.replace(new RegExp('^'+it.output.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[：:]\\s*'),'');
 if(brief.length>260){let seg=brief.split(/[。；]/).filter(Boolean);brief=seg.filter(x=>gcl57Distinct(x,note)).slice(0,2).join('；')||seg[0]}
 let deliver=brief&&gcl57Distinct(brief,note)&&gcl57Distinct(brief,extra||'')?
   '将理解落实到「'+it.output+'」时，具体要处理：'+gcl57End(brief):
   '用「'+it.output+'」把上述判断记录下来，便于在互动练习或实际工程中复查。';
 body+='<p class="gcl57-delivery">'+esc(deliver)+'</p>';
 if(!criteria.length){let exact=String(p.v18?.check||p.criterion||'').split(/[；。]/).filter(Boolean).slice(0,2);criteria=exact.length?exact:['对照课堂示例检查「'+it.output+'」的实际结果，并记录一处需要调整的地方']}
 body+='<p class="gcl57-check"><strong>完成后如何判断？</strong> '+esc(gcl57End(criteria.join('；')) )+'</p>';
 if(next){let first=next.mi!==mi;body+='<p class="gcl57-next">保存「'+esc(it.output)+'」及检查结果。'+(first?'下一模块从':'接下来是')+gcl57Jump(t,next)+'，对应的产出为「'+esc(next.it.output)+'」。</p>'}
 else body+='<p class="gcl57-next">保存「'+esc(it.output)+'」及其检查依据。本阶段的作品资料可以在学习成果中统一整理，作为后续制作和作品集说明的材料。</p>';
 return '<section class="gcl55-lecture gcl57-lecture" data-gcl55-lesson="'+esc(key)+'" data-gcl57-domain="'+esc(primary)+'" aria-label="课堂展开"><h3>课堂展开</h3><article class="gcl55-main gcl57-prose">'+body+'</article></section>';
}
