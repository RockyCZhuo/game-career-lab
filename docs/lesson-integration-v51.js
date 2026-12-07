/* Public core loop: record actual operation before/after; don't ask students to invent verbs. */
const gcl51CCAct=ccAct;
ccAct=function(lab,s,a,arg=''){
 if(ccLabDefs[lab]?.type!=='economy')return gcl51CCAct(lab,s,a,arg);
 s.gcl51Trace ||= [];s.gcl51Answers ||= {};
 if(a==='learn-verb'){let [k,v]=arg.split(':');if(['gather','refine','charge'].includes(k))s.gcl51Answers[k]=v;return}
 if(a==='learn-check'){let required=['gather','refine','charge'],actual=s.gcl51Trace.map(x=>x.action),answers=s.gcl51Answers;let ok=required.every(k=>actual.includes(k)&&answers[k]===k);s.gcl51Derived=ok;s.feedback=ok?'循环观察检查通过。三个动词分别改变矿石、积分和能量，充能让玩家能够继续采集；8回合的胜负目标与本次动词分析分开。':'先实际完成采集、加工和充能，再根据操作记录核对三类动作。对象和结果不是玩家动作。';return}
 let before={turn:s.turn,energy:s.energy,ore:s.ore,credits:s.credits,level:s.level};gcl51CCAct(lab,s,a,arg);
 if(s.turn!==before.turn){s.gcl51Trace.push({action:a,before,after:{turn:s.turn,energy:s.energy,ore:s.ore,credits:s.credits,level:s.level}});s.gcl51Derived=false}
};
const gcl51CCBoard=ccLabBoard;
ccLabBoard=function(lab,s){let h=gcl51CCBoard(lab,s);if(ccLabDefs[lab]?.type!=='economy')return h;
 const trace=s.gcl51Trace||[],names={gather:'采集',refine:'加工',charge:'充能',upgrade:'升级'},state=x=>'能量'+x.energy+' · 矿石'+x.ore+' · 积分'+x.credits+' · 等级'+x.level;
 const rows=trace.map(r=>[names[r.action]||r.action,state(r.before),state(r.after)]);
 const ready=['gather','refine','charge'].every(k=>trace.some(r=>r.action===k));
 h='<div class="gcl51-source"><h4>从实际操作提炼玩法动词</h4><p>这是原创采集加工循环，不需要先填写想象中的动词。先点采集，矿石足够后点加工，再用积分充能；注意每一步前后的数字。</p><p>操作变化会记录在下方。完成大约三个动作即可学习循环，不要求先在8回合中获胜。</p></div>'+h+'<div class="gcl51-source"><h4>观察记录 · 真实操作前后</h4>'+(rows.length?gcl46Table(['玩家操作','操作前','操作后'],rows):'<p>还没有有效动作。先采集一次。</p>')+'</div>';
 if(ready){const qs=[['gather','点击采集按钮并使矿石增加，该行为如何概括？',[['ore','矿石'],['gather','采集'],['increase','矿石增加']]],['refine','消耗矿石并获得积分，该行为如何概括？',[['refine','加工'],['credit','积分'],['success','成功反馈']]],['charge','用积分恢复能量，该行为如何概括？',[['energy','能量'],['charge','充能'],['result','能量恢复']]]];
 h+='<div class="gcl51-source"><h4>从记录归纳动作—状态—反馈</h4>'+qs.map(([k,q,opts])=>'<div class="gcl51-verb-question"><b>'+esc(q)+'</b><div class="cc-actions">'+opts.map(([id,label])=>ccBtn((s.gcl51Answers?.[k]===id?'✓ ':'')+label,'learn-verb',k+':'+id,false,s.gcl51Answers?.[k]===id)).join('')+'</div></div>').join('')+ccBtn('检查动词与循环','learn-check','',false,true)+(s.gcl51Derived?'<p>✓ 可将采集→加工→充能→回到下一次采集画成循环。</p>':'')+'</div>'
 }else h+='<p class="gcl51-muted">完成过采集、加工和充能后，才会出现动词分类；如果本局已经结束，可用原课堂的重新开始按钮重新观察。</p>';return h
};
/* Read actual initial control labels for retained legacy simulations, not the broad engine description. */
function gcl51ControlNames(html,fieldAttr,actAttr){
 if(typeof document.createElement!=='function')return [];
 const e=document.createElement('div');e.innerHTML=html;let prompts=[];
 for(const el of e.querySelectorAll('['+fieldAttr+']')){let text=el.closest('label')?.textContent||el.getAttribute('aria-label')||el.getAttribute('placeholder')||el.getAttribute(fieldAttr)||'';text=String(text).trim().replace(/\s+/g,' ');if(text&&text.length<75)prompts.push(text)}
 for(const el of e.querySelectorAll('button['+actAttr+']')){let text=el.textContent.trim().replace(/\s+/g,' ');if(text&&text.length<=65&&!/^[·\d↑↓←→]+$/.test(text))prompts.push(text)}
 return [...new Set(prompts)].slice(0,12)
}
const gcl51OriginalGuide=v40LabGuide;
v40LabGuide=function(route){
 let g=gcl51OriginalGuide(route);if(!g)return g;
 let [kind,id,idx,mode]=route.replace(/^#/,'').split('/');
 if(kind==='classroom'){
  if(id==='13')return {...g,goal:'识别共享资源与两个独立门实例的属性。',input:'选择门A和门B工具、点击网格放置，分别修改两门的旋转值。',steps:'观察两门引用同一模型、拥有不同坐标及旋转，再使用入口和出口工具形成可走小样。',check:'本课关键是复用同一资源并正确记录两个独立实例的位置和旋转；通路检查是场景补充，不能代替资产与实例区分。'};
  if(id==='06')return {...g,goal:'试玩采集—加工—充能循环，根据真实操作前后的三个资源数值提炼动词。',input:'先点采集（-1能量，+2矿），再点加工（-2矿，+3积分），再点充能（-2积分，+3能量）。',steps:'执行三个动作并查看前后状态记录；选择能概括玩家实际动作的词，再检查循环。',check:'实际完成并记录采集、加工与充能，正确区分动词、对象和反馈；不要求先达到8回合胜利目标。'};
  return g
 }
 if(kind==='labs'&&!gcl48Defs[id]&&!gcl46Catalog[id]){
  let r=slRecordMap.get(id),sc=pgRecordMap.get(id);if(!r)return g;
  if(sc&&mode!=='model'){try{let e=pgEngines[sc.engine],state=e.init(sc),names=gcl51ControlNames(e.view(sc,state),'data-pgf','data-pga'),q=e.eval(sc,state),checks=(q.criteria||[]).map(x=>x.label).filter(Boolean);
   if(names.length)return {...g,goal:sc.game+'：当前网页为简化教学模型，按本课观察任务使用。',input:'初始界面实际控件：'+names.join('、')+'。先运行默认状态，再修改一个与本课直接相关的控件；其他控件保持不变。',steps:'观察页面真实状态或结果；记下默认值、操作及修改后结果。',check:checks.length?'模型实际检查：'+checks.join('；')+'。只说明该网页小样是否满足，它不等于本课专业交付。':'记录模型真实结果，不将页面记录当正式作业。'}
  }catch(e){return g}}
  else{let d=slDefs[r.model],labels=d?.params?.map(x=>x.label)||[];if(labels.length)return {...g,input:'实际模型参数：'+labels.join('、')+'。先保持默认值运行，再选择本课相关的一项参数修改。',check:'核对模型屏幕实际结果、默认和修改后的对照；正式作业另按专业验收。'}}
 }
 return g
};
const gcl51PublicLoop=ccLessons.find(x=>x.id==='06');
if(gcl51PublicLoop)ccLabDefs[gcl51PublicLoop.lab].intro='先实际执行采集、加工和充能，观察每次状态变化并归纳玩法动词。可选进阶挑战：8回合内尽量达到8积分；该挑战不是本课动词观察的通过条件。';
const gcl51LoopPlan=v8Plan;
v8Plan=function(it,m,t,stage){
 let p=gcl51LoopPlan(it,m,t,stage);
 if(stage==='公共基础'&&it.theme==='识别核心玩法动词'){
  p.v14={...p.v14,case:'原创《灯塔加工》',concept:'玩法动词是玩家能够主动执行并造成状态变化的动作。先在本课试玩采集、加工和充能：能量变矿石，矿石变积分，积分恢复能量；充能使下一轮采集成为可能。矿石、积分是对象或资源，胜负是系统结果，不能当作新增玩家动作。',demonstration:'在灯塔加工小样真实执行采集→加工→充能，依据前后数值画反馈闭环。'};
  p.work='提交核心循环图，写明三个实际动作、每步输入输出与反馈；用自己的操作记录标出至少一个资源不足条件及循环返回点。';
  p.criterion='三个动词对应实际行动；写出操作前后状态；循环返回到下一次采集；至少一个资源条件及失败反馈。';
  p._gcl51Rubric=p.criterion;
  return p
 }
 return p
}
