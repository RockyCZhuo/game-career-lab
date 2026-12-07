/* V50: learn gameplay verbs from an actual playable observation, not pre-filled words. */
const gcl50VerbDef=gcl48Defs['lab-054'];
const gcl50VerbSeed=gcl50VerbDef.seed;
const gcl50ObsDefaults=()=>({obsStarted:0,obsPos:0,obsPicked:0,obsBattery:0,obsBeacon:0,obsDone:0,obsMoves:0,obsLog:'',obsMoveAnswer:'',obsPickAnswer:'',obsUseAnswer:'',obsResultAnswer:''});
gcl50VerbDef.seed=p=>({...gcl50VerbSeed(p),...gcl50ObsDefaults()});
function gcl50Obs(d){return {...gcl50ObsDefaults(),...Object.fromEntries(Object.keys(gcl50ObsDefaults()).filter(k=>Object.hasOwn(d,k)).map(k=>[k,d[k]]))}}
const gcl50Tiles=['起点','通道','墙','出口','通道','电池','通道','信标','通道','墙','通道','通道'];
const gcl50Location=i=>'「'+gcl50Tiles[i]+'」'+(gcl50Tiles[i]==='通道'?'('+String.fromCharCode(65+i%4)+(Math.floor(i/4)+1)+')':'');
function gcl50Event(d,kind,before,after){let log=[];try{log=JSON.parse(d.obsLog||'[]')}catch{}if(!Array.isArray(log))log=[];log.push([kind,before,after]);if(log.length>16){let first=['系统开始','方向移动','拿起电池','使用电池','系统结算'].map(k=>log.findIndex(x=>x[0]===k));log=log.filter((x,i)=>i>=log.length-11||first.includes(i))}d.obsLog=JSON.stringify(log)}
function gcl50VerbAct(d,action,arg){
 for(const [k,v] of Object.entries(gcl50ObsDefaults()))if(!Object.hasOwn(d,k))d[k]=v;
 if(action==='obs-start'){Object.assign(d,gcl50ObsDefaults(),{obsStarted:1});gcl50Event(d,'系统开始','玩家在起点','背包空；信标未亮；出口锁定');return}
 if(!d.obsStarted)return;
 if(action==='obs-answer'&&d.obsDone){let [key,value]=arg.split('|');const fields={move:'obsMoveAnswer',pick:'obsPickAnswer',use:'obsUseAnswer',result:'obsResultAnswer'};if(fields[key])d[fields[key]]=value;return}
 if(d.obsDone)return;
 if(action==='obs-move'){
  let next=Number(arg),cur=d.obsPos;if(!Number.isInteger(next)||next<0||next>=12)return;
  if(Math.abs(next%4-cur%4)+Math.abs(Math.floor(next/4)-Math.floor(cur/4))!==1)return;
  if([2,9].includes(next)||(next===3&&!d.obsBeacon)){gcl50Event(d,'无效移动',gcl50Location(cur),next===3?'出口尚未解锁':'触及墙体，位置不变');return}
  d.obsPos=next;d.obsMoves++;gcl50Event(d,'方向移动',gcl50Location(cur),gcl50Location(next)+'；玩家位置变化');
  if(next===3&&d.obsBeacon){d.obsDone=1;gcl50Event(d,'系统结算','出口已解锁；玩家到达出口','本局完成（结果，不是新增输入动作）')}
 }else if(action==='obs-pick'&&d.obsPos===5&&!d.obsPicked){
  d.obsPicked=1;d.obsBattery=1;gcl50Event(d,'拿起电池','背包电池 0','背包电池 1；场景电池消失')
 }else if(action==='obs-use'&&d.obsPos===7&&d.obsBattery===1&&!d.obsBeacon){
  d.obsBattery=0;d.obsBeacon=1;gcl50Event(d,'使用电池','背包电池 1；信标熄灭','电池 1→0；信标点亮；出口解锁')
 }
}
const gcl50VerbOptions=[
 {key:'move',question:'你从格子A走到格子B，概括这个玩家行为。',evidence:'方向键或点击相邻格子：位置发生变化。',options:['地图','移动','到达出口'],correct:'移动',why:'移动可以执行；地图是对象，出口是目标。'},
 {key:'pick',question:'你在电池格执行拿起操作，概括这个行为。',evidence:'拿起电池：场景物品消失，背包数量0→1。',options:['电池','背包增加','拾取'],correct:'拾取',why:'拾取是玩家动作；电池是对象；背包增加是状态变化。'},
 {key:'use',question:'你用掉电池并使信标点亮，概括这个行为。',evidence:'使用电池：电池1→0，信标从熄灭变为点亮。',options:['激活','信标','灯光亮起'],correct:'激活',why:'激活是玩家操作；信标是对象，亮起是反馈。'},
 {key:'result',question:'到达出口后显示“本局完成”。它属于什么？',evidence:'最终一次仍然是方向移动；系统随后判定完成。',options:['新的玩家动作','系统判定的结果','新的控制按键'],correct:'系统判定的结果',why:'没有额外控制动作；完成是规则判定，不必另列为最小玩法动词。'}
];
const gcl50AnswerKey={move:'obsMoveAnswer',pick:'obsPickAnswer',use:'obsUseAnswer',result:'obsResultAnswer'};
function gcl50VerbPreview(d){
 let s=gcl50Obs(d),log=[];try{log=JSON.parse(s.obsLog||'[]')}catch{}if(!Array.isArray(log))log=[];
 const active=s.obsStarted&&!s.obsDone,valid=(i)=>active&&Math.abs(i%4-s.obsPos%4)+Math.abs(Math.floor(i/4)-Math.floor(s.obsPos/4))===1;
 const board='<div class="gcl50-observe-grid" aria-label="信标维修观察小样">'+gcl50Tiles.map((name,i)=>{let player=s.obsStarted&&i===s.obsPos,kind=[2,9].includes(i)?'wall':i===5?'battery':i===7?'beacon':i===3?'exit':'floor',label=i===5&&s.obsPicked?'空地':i===7&&s.obsBeacon?'信标已亮':i===3?(s.obsBeacon?'出口已开':'出口锁定'):name;return '<button type="button" class="'+kind+(player?' player':'')+'" data-gcl48-act="obs-move" data-arg="'+i+'" '+(valid(i)?'':'disabled')+' aria-label="'+esc(gcl50Location(i))+'">'+(player?'<span>你</span><small>'+esc(label)+'</small>':esc(label))+'</button>'}).join('')+'</div>';
 const status='<div class="gcl50-status"><span>背包电池 <b>'+s.obsBattery+'</b></span><span>信标 <b>'+(s.obsBeacon?'已亮':'未亮')+'</b></span><span>出口 <b>'+(s.obsBeacon?'开放':'锁定')+'</b></span><span>本局 <b>'+(s.obsDone?'完成':s.obsStarted?'进行中':'待开始')+'</b></span></div>';
 const controls='<div class="gcl48-actions gcl50-controls"><button data-gcl48-act="obs-start">'+(s.obsStarted?'重新试玩':'开始试玩')+'</button><button data-gcl48-act="obs-pick" '+(active&&s.obsPos===5&&!s.obsPicked?'':'disabled')+'>拿起电池</button><button data-gcl48-act="obs-use" '+(active&&s.obsPos===7&&s.obsBattery&&!s.obsBeacon?'':'disabled')+'>使用电池</button></div>';
 const observation='<section class="gcl50-observation"><h4>02｜观察刚才实际发生的事</h4><p>左边是玩家输入，后两列是输入前后的状态。只把玩家能够主动执行的行为作为动词候选。</p>'+(log.length?gcl48Table(['实际操作 / 事件','操作前','操作后'],log):'<p class="gcl48-caption">开始试玩后，这里会记录你的真实操作。</p>')+'</section>';
 const classification=s.obsDone?'<section class="gcl50-extract"><h4>03｜从刚才的记录提炼动词</h4><p>这个小样的最小玩法动词只有三类；最后一张卡用来区分动作与结果。选出能描述玩家行为的词，再运行检查。</p>'+gcl50VerbOptions.map(q=>'<article class="gcl50-question"><strong>'+esc(q.question)+'</strong><p>'+esc(q.evidence)+'</p><div class="gcl50-options">'+q.options.map(x=>'<button type="button" class="secondary '+(s[gcl50AnswerKey[q.key]]===x?'chosen':'')+'" data-gcl48-act="obs-answer" data-arg="'+esc(q.key+'|'+x)+'" aria-pressed="'+(s[gcl50AnswerKey[q.key]]===x)+'">'+esc(x)+'</button>').join('')+'</div></article>').join('')+'<p class="gcl48-caption">完成后将得到“观察记录 → 玩家动词 → 状态反馈”动作词卡。下一课在这组动词上设计风险与收益。</p></section>':'<section class="gcl50-extract"><h4>03｜提炼动词</h4><p>先把小样玩通。抵达出口后，系统会让你根据自己的操作记录进行分类，不用提前猜答案。</p></section>';
 return '<section class="gcl50-source"><small>观察对象 · 网站原创微型原型</small><h4>01｜试玩《信标维修》</h4><p><b>你的目标：</b>从起点出发，拿到一块电池，使右侧信标点亮，然后抵达出口。墙不能通过，出口在信标点亮前处于锁定状态。</p><p><b>玩法：</b>点击“开始试玩”，再点与自己相邻的格子（也可使用方向键）；走到电池格点击“拿起电池”，走到信标格点击“使用电池”。注意每次操作造成了什么变化。</p>'+controls+board+status+(log.length?'<p class="gcl48-caption" role="status">最近操作：'+esc(log.at(-1)[0])+' → '+esc(log.at(-1)[2])+'</p>':'')+'</section>'+observation+classification;
}
function gcl50VerbBind(root,state){let d=state.data;
 const focus=e=>{if(e.target.closest?.('[data-gcl48-act="obs-start"],[data-gcl48-act="obs-move"],[data-gcl48-act="obs-pick"],[data-gcl48-act="obs-use"]'))setTimeout(()=>root.focus({preventScroll:true}),0)};
 root.tabIndex=0;if(!root.dataset.gcl50VerbBound){root.dataset.gcl50VerbBound='1';root.addEventListener('click',focus)}
 root.onkeydown=e=>{if(e.target?.matches?.('input,textarea,select'))return;let delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4}[e.key];if(delta==null)return;let n=d.obsPos+delta,b=root.querySelector('[data-gcl48-act="obs-move"][data-arg="'+n+'"]');if(b&&!b.disabled){e.preventDefault();b.click()}};
}
function gcl50VerbRun(d){let s=gcl50Obs(d),done=s.obsDone===1&&s.obsMoves>0&&s.obsPicked===1&&s.obsBeacon===1;let answers=gcl50VerbOptions.map(q=>s[gcl50AnswerKey[q.key]]||'');let passed=done&&gcl50VerbOptions.every((q,i)=>answers[i]===q.correct);
 if(passed){d.moveVerb='移动';d.gainVerb='拾取';d.useVerb='激活';d.finishVerb='撤离（本局目标）';d.goalName='点亮信标并抵达出口';d.resourceName='电池'}
 let checks=[G49('完成观察小样，并实际发生移动、拾取、激活和结算',done,'动词来自你自己的实际操作记录，不是直接填写。'),...gcl50VerbOptions.map((q,i)=>G49('观察卡 '+(i+1)+'：'+q.question,answers[i]===q.correct,answers[i]===q.correct?'正确：'+q.why:'回看实际操作，区分玩家主动行为、游戏对象和操作后的状态。'))];
 let rows=gcl50VerbOptions.map((q,i)=>[q.evidence,answers[i]||'尚未选择',i===3?'系统结果':answers[i]===q.correct?'玩家动作':'待核对玩家动作']);
 let log=[];try{log=JSON.parse(s.obsLog||'[]')}catch{}
 return R49(checks,['观察依据','你的归纳','分类'],rows,{source:'网站原创《信标维修》可玩观察样例',verbs:passed?['移动','拾取','激活']:[],goal:'点亮信标并撤离（系统结果，不计为玩法动词）',observedActions:log,answers});
}
gcl50VerbDef.tasks[0]={
 goal:'先试玩，再从真实玩家行为提炼最小玩法动词。',
 guide:'试玩下方的原创《信标维修》小样。系统会记录每次操作前后的变化；通关后，根据记录选择动作动词，区分对象、反馈和目标。不是从本课标题或预设答案提炼。',
 input:'前一模块的体验目标；本课使用原创可玩《信标维修》作为共同观察对象。',
 fields:[],preview:gcl50VerbPreview,action:gcl50VerbAct,bind:gcl50VerbBind,run:gcl50VerbRun,
 signature:d=>'v50-observation:'+JSON.stringify(d),
 noteLabel:'说说哪个操作证据支持你的动词，以及为什么“通关”不是新增动词。'
};
