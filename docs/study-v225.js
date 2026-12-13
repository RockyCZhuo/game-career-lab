
/* V225. Follow a stable lesson key, including across remedial reading. */
const study225=(()=>{
const {role,lessons,names,sheet,group,pad,pack}=port225;
const q=(sel,root=document)=>root.querySelector(sel),all=(sel,root=document)=>[...root.querySelectorAll(sel)];
const url=(r,s,m,l)=>v38CourseHref(r,s,m,l);
const studio=(n,r=role)=>url(r,2,group(n),(n-1)%4);
const first=r=>r===role?studio(1):url(r,0,0,0);
const subtitle=(t,s,m,l)=>{let it=v38Modules(t,s)[m]?.items[l];return course223.lookup(t,s,it).name||it?.theme||''};
function box(html,cls='study225'){let n=document.createElement('div');n.className=cls;n.innerHTML=html;return n}
function go(h,label){return '<a href="'+esc(h)+'">'+esc(label)+'</a>'}
function material(n,standalone=false){
 let g=group(n),data=box('<div><b>'+pad(g*4+1)+'–'+pad(g*4+4)+'　'+names[g]+'</b><small>解压后打开「先读我.html」。本课用 '+pad(n)+'-练习.csv。</small></div><button type="button" class="s225-download">下载'+(n===1?'起步包':'材料包')+' ↓</button>','study225 material225');
 q('button',data).onclick=()=>v40Download(path224.zip(pack(g)),'雾港-'+pad(g+1)+'-'+names[g]+'.zip');return data
}
const arc=[
 ['读出一次选择','把画面里能确定的事记下来，再画出下一步的选择。',0,1,1,1],
 ['写出动作规则','从动词、条件到失败情形，交出一张能照着测试的表。',1,0,1,5],
 ['做出能运行的样件','先用纸走一局，再到数字场景验证输入、重开与移动。',1,1,0,13],
 ['比较两版参数','锁定一个变量，分别检查时序、技能、数值和反馈。',0,4,0,25],
 ['给同伴说明行为','把感知和反馈写成规则，用两种布局检查能否复现。',1,1,3,41],
 ['让别人试玩和复核','观察三次试玩，说明取舍，带着证据进入求职训练。',0,4,1,49]
];
function path(n){
 const d=document.createElement('details');d.className='study225 plan225';
 const row=arc.filter(x=>n>=x[5]).pop()||arc[0];
 d.innerHTML='<summary>'+(n===1?'第一次学 · 这周怎样用 4 小时':'学习路线 · '+row[0])+'</summary>'+
 '<div class="week225">'+[['30 分','读一条岗位职责，圈一个要验证的问题',url(role,0,0,0)],['30 分','看一遍带按键的回放，填写首行',studio(1)],['60 分','找三次操作，写下反馈与下一步',studio(1)],['60 分','把观察画成机制图，标出待验证分支',studio(1)],['60 分','核对一处选择，改掉没有依据的推断',url(role,0,1,3)]].map(x=>'<div><b>'+x[0]+'</b>'+go(x[2],x[1])+'</div>').join('')+'</div>'+
 '<h4>从观察到答辩</h4>'+arc.map(([h,txt,s,m,l,k],i)=>'<p><b>'+pad(i+1)+'　'+h+'</b>　'+txt+'<br>'+go(url(role,s,m,l),'基础 · '+subtitle(v38RoleBy(role),s,m,l))+'　'+go(studio(k),'专项 '+pad(k)+'–'+pad((arc[i+1]?.[5]||61)-1))+'</p>').join('')+
 '<p>'+go(url(role,0,5,0),'带着本地文件进入求职训练')+'　'+go(v38ProjectHref(role),'雾港信标 · 就业实战')+'</p>';return d
}
const tasks={
 1:'在《深海迷航》采集后停下，指出哪条反馈会让你接着下潜或折返。记录一行，和开门动作比较。',
 2:'看《杀戮尖塔》选牌界面。保留跳过选项，写出拿牌和跳过各自放弃了什么。',
 5:'从《深海迷航》的采集片段摘三个动作词。哪一个词描述的其实是目标？',
 6:'看《冰汽时代》的温度变化。决定扩建之前已经能看见哪条代价？',
 7:'选《深海迷航》的氧气和探索距离，给箭头补上一个动词，再试着反过来读。',
 8:'试着指出《杀戮尖塔》里一次没有好选择的时刻。它和无法继续推进有什么区别？',
 9:'取《杀戮尖塔》一张带费用的牌，分别写出费用够和不够时看到的结果。',
 10:'以《冰汽时代》一次资源分配为例。资源减半，原决定还成立吗？',
 11:'在《杀戮尖塔》中记录两次分岔。地图不同的时候，哪些选择还能比较？',
 16:'把《深海迷航》的某条资源条件写成纸面规则。只改一次获取量，将后果标成预测。',
 31:'观察《杀戮尖塔》能量数字，分别对照出牌成功和费用不足，哪一次真正扣了资源？',
 51:'在《深海迷航》的一次折返前暂停，能从画面确定是氧气不足，还是玩家主动掉头吗？'
};
function set(el,sel,text){let x=q(sel,el);if(x)x.textContent=text}
function upgrade(el,t,n){
 const [title,setup,sample,work,fields,check]=lessons[n-1],guide=q('.v202-practice-guide',el),goal=q('.gcl51-knowledge-note',el),m=group(n),l=(n-1)%4,it=v38Modules(t,2)[m].items[l];
 el.dataset.studio225=String(n);let jump=q('button',goal);
 goal.replaceChildren(setup+' ');if(jump)goal.append(jump);
 all('.p224-kit',el).forEach(x=>x.remove());
 q('.v40-lesson-head',el).after(path(n));(q('.p224-prepare',el)||goal).after(material(n));
 set(el,'.v202-worked-example p:last-child',sample);set(el,'.w222-lead p',sample);
 set(el,'.gcl57-worked',n===1?'先分出三个时刻。按键是玩家做的事，圆环是玩家看见的事，“按满一定时间才能开门”则是你对规则的推测。拿下一次长按去检验这条猜想。':'回到开头的示范。'+work);set(el,'.gcl57-delivery','整理「'+it.output+'」时，请保留这些信息　'+(n===1?port225.columns.join('、'):fields)+'。');set(el,'.gcl57-check','做完后检查　'+check);
 if([17,21,26,38].includes(n)){const head=q('.v40-lesson-head h2',el);if(head?.firstChild?.nodeType===3)head.firstChild.data=title;set(el,'.v53-case-heading h4','真实游戏案例 · '+title)}
 if(n===1) {
 const goalText=box('<b>慢提示 · 第 1 行</b><div class="steps225"><span>0.50 秒　按下 E</span><span>0.62 秒　松开</span><span>提示时间太短</span><span>下一次按久一点</span></div><small>先跟着回放填完三行。图源文件在包内，也可以用实践作业下的课堂模板。</small>','study225 example225');
 q('.v202-worked-example',el)?.after(goalText)
 }
 const cases=q('.v53-main-cases',el);
 if(cases&&tasks[n]){
 let head=q('.v53-case-heading',cases);head?.after(box('<b>本课只看一个片段</b>　'+tasks[n],'study225 watch225'));
 let cards=all('.v53-case',cases),match=tasks[n].includes('杀戮尖塔')?1:tasks[n].includes('冰汽时代')?2:0;
 if(cards.length===3){let rest=document.createElement('details');rest.className='more225';rest.innerHTML='<summary>另外两个案例</summary><div class="v53-case-grid"></div>';cards.forEach((x,i)=>{if(i!==match)rest.lastElementChild.append(x)});cases.append(rest);q('.v53-case-grid',cases).classList.add('lead225')}
 }
 if(n===26||n===35){
 let strip=n===26?'<div class="ticks225">'+Array.from({length:24},(_,i)=>'<span data-zone="'+(i<7?0:i<10?1:2)+'">'+i+'</span>').join('')+'</div>准备 7 帧 · 生效 3 帧 · 恢复 14 帧。6 ÷ 24 = 0.25 秒，同样时长在 60 fps 下为 15 帧。':'<div class="steps225"><span>0.4 s</span><span>1.2 s</span><span>2.0 s</span><span>2.8 s</span><span>3.6 s</span></div>从输入计时是 3.6 秒，从首次生效计时是 3.2 秒。';
 q('.v202-worked-example',el)?.after(box(strip))
 }
 if(!guide)return;
 set(guide,'h3',title);set(guide,'h4','从这里开始');set(guide,'h4 + p',setup);
 const tools=all(':scope>h4',guide)[1]?.nextElementSibling;if(tools&&n<=20)tools.textContent=n<5?'浏览器与表格软件。机制图可用课堂模板或 draw.io。':n<17?'打印附页，或用纸笔照图复画。': '浏览器与文本编辑器。先运行样件，再选用自己的引擎复现。';
 q('h3',guide)?.after(material(n));if(n===3)set(guide,':scope>h4:nth-of-type(3) + p','提交文件　两份提示时间记录与一条修改结论。可以附截图或短录像。');
 if(tools&&n>20&&n<57)tools.textContent='入门用浏览器和表格。进阶制作可用 '+tools.textContent+'。';
 for(let d of all('.w222-compare',guide))if(!q('a',d)&&d.querySelector('summary')?.textContent.includes('对照小样'))d.remove();
 const beginner={17:'把门样件调到通过三条测试的状态，交状态表与一段操作记录。',26:'先交一张 24 格帧表与一组换算，动画工程留到进阶。',31:'先交三次输入的能量明细和扣除流程图。',38:'先交两轮读数、开关设置和一次重开记录。',43:'先交样件里的状态变化记录和改过的一项条件。',54:'独学先交三份标明「教学合成」的计数表，随后用真人测试复核。'};
 if(beginner[n]){const deliver=all(':scope > p',guide).find(p=>p.textContent.startsWith('提交文件'));if(deliver){const real=deliver.textContent.slice(5);deliver.textContent='入门交付　'+beginner[n];deliver.append(document.createElement('br'),'进阶交付　'+real)}}
 
 const ol=q(':scope > ol',guide);
 if(ol){
 ol.classList.add('list225');all(':scope>li',ol).forEach((li,i)=>{
 let b=q('b',li),p=q('p',li);if(b)b.textContent=['准备与拆解','制作与对照','检查与交接'][i];
 if(i===1&&p)p.textContent=work;
 if(i===0&&p&&n===17)p.textContent='先运行完成版。断开事件，在 C 按 E，核对日志有没有收到输入。再切到待修版，从 A 试开门。';
 if(i===2){let extra=q('.w222-extra',li);if(extra)extra.textContent=check}
 if(n<=4&&p)p.textContent=[['打开慢提示回放，在 0.50 秒暂停，按七列表的第一行核对输入。','从上次记录找出两种可能的行动，各写一条好处和代价。','用两种提示各播放一遍。先记守卫信号，再记开门时机。','选一条确实发生过的误判，写成一个能观察到的问题。'][n-1],work,['打开机制图样例或课堂模板，保留一条未验证分支。保存观察表、图源件和预览图。','对照两支的条件和结果，圈出真正改变决定的一项。','把两组输入时间对齐，写明唯一改变的条件。','交一份含观察问题、操作步骤、失败判据的简报。'][n-1]][i]
 })
 }
 let ul=q('ul',guide);if(ul&&n===1)ul.innerHTML='<li>有三次输入、反馈和下一次选择，每行能在回放中找到。</li><li>图中至少有一条失败路径。不能从画面确认的原因标成假设。</li>';
 let label=q('.v202-finish',guide);if(label&&n<60)label.innerHTML='下一课会用到「'+esc(it.output)+'」　'+go(studio(n+1),lessons[n][0]+' →');
 all(':scope>button',guide).filter(x=>x.textContent.includes('CSV')||x.classList.contains('w222-save')).forEach(x=>x.remove());
 let btn=box('<button type="button" class="secondary">下载本课练习表 · CSV</button><button type="button" class="secondary">流程、验收与来源 · CSV</button>','actions225');
 q('button',btn).onclick=()=>v40Download(new Blob([sheet(n)],{type:'text/csv;charset=utf-8'}),pad(n)+'-'+title+'.csv');
 btn.lastElementChild.onclick=()=>v40Download(new Blob(['\ufeff'+[['课题','起点','例子','操作','验收'],[title,setup,sample,work,check],['对照阅读','网址'],...all('.w222-compare a',guide).map(a=>[a.parentElement.querySelector('b')?.textContent||a.textContent,a.href])].map(row=>row.map(x=>'"'+x.replace(/"/g,'""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),title+'-步骤.csv');
 set(guide,':scope > .career-source','练习表字段　'+(n===1?port225.columns.join('、'):fields));guide.append(btn)
}

const oldMount=v40MountLecture;
let trip=null;
function back(el,t,s,m,l){
 const origin=url(t.name,s,m,l),foot=q('.gcl-footer',el),prereq=q('.p224-back',el);
 const tab=()=>q('.gcl-tabs [aria-selected=true]',el)?.dataset.gclTab||'0';
 if(prereq){
 const duplicate=prereq.cloneNode(true);q('.v202-practice-guide',el)?.prepend(duplicate)
 }
 for(let a of all('.p224-back a,.plan225 a',el)){
 if(a.hash===origin){
 a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;
 e.preventDefault();
 const step=[...el.querySelectorAll('.week225 a')].indexOf(a),practice=step===2||step===3;
 a.closest('details').open=false;
 q('[data-gcl-tab="'+(practice?2:0)+'"]',el)?.click();
 let target=step===3?q('.gcl-artifacts',el):q(practice?'.v202-practice-guide':'.gcl51-knowledge-note',el);
 if(step===3&&target)target.open=true;
 requestAnimationFrame(()=>target?.scrollIntoView({block:'center'}))
 });
 continue
 }
 a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;
 trip={origin,tab:tab(),target:a.hash,label:subtitle(t,s,m,l),parent:trip?.target===origin?trip:null}
 })
 }
 if(!trip)return;
 if(origin===trip.target){
 const current=trip;
 for(let area of [q('.gcl-tabs',el),foot].filter(Boolean)){
 let chip=box(go(current.origin,'← 回到「'+current.label+'」'),'return225');
 if(area===foot)area.prepend(chip);else area.before(chip);
 }
 }else if(origin===trip.origin){
 const from=trip;trip=trip.parent;
 queueMicrotask(()=>{if(el.isConnected&&tab()!==from.tab)q('[data-gcl-tab="'+from.tab+'"]',el)?.click()})
 }else if(el.isConnected)trip=null
}
v40MountLecture=function(main,t,s,m,l,lab=''){
 const el=oldMount(main,t,s,m,l,lab);if(!el||s>2)return el;
 if(t.name===role){
 if(s===2)upgrade(el,t,4*m+l+1);
 else{
 let idx=s===1?m*4+l+1:m*4+l+1;
 const foundation=s===0?{1:[1,'圈出一项与反馈有关的职责，写下能证明它的一次操作。'],2:[1,'把明确要求和加分项分开。用一个动作例子说明自己能验证什么。'],6:[1,'采集会改变库存。想一想，开门之后哪些东西变了？下一步可以怎样走？'],8:[2,'回到岔路口，写出两种选择的代价，无法从画面确认的动机先留空。'],16:[39,'对照同一个事件的帧号，分别写给动画、音频与测试。'],17:[38,'选命中停顿作唯一变量，预先写下不应该改变的指标。'],18:[54,'不讲解路线。记录首次停顿和下一次操作，观察与解释分开。'],20:[56,'用原始输入复查同一问题，留下两个版本和改动条件。'],21:[57,'先选一条明确职责，再找能直接复核它的源文件。'],22:[59,'把一个问题的修改前后剪到一起，标注自己的职责。'],23:[26,'按模拟题自己的帧率计算，复查首帧与末帧。'],24:[60,'准备一个被推翻的假设和原始记录。']}:
 {1:[4,'把读懂提示的目标、检测办法和失败表现放进一页纸。'],2:[9,'画出开门成功、条件不足与重复操作。'],3:[13,'先用 A–D 路线走一局，保留每个动作的条件。'],4:[16,'留一份改前的卡片，只改一条规则再请人试玩。'],5:[17,'先运行门与状态样件。A 是起点，C 是门旁。走到 C，按 E 验证门的状态，再在引擎空场景中放置两个方块对应玩家和门。'],6:[17,'先断开事件，按 E 看日志。接通后再试。把按键、距离判断、门状态和显示分别写成四行。'],7:[19,'从超时和成功两种状态重开，检查提示、门和结算标记。'],8:[39,'列出触发条件、可以打断的时间、接收岗位和复测方法。']};
 if(foundation[idx]){let [to,body]=foundation[idx],detail=box('<b>战斗与玩法策划</b>　'+body+' '+go(studio(to),'专项 '+pad(to)+' · '+lessons[to-1][0]+' →'));q('.gcl51-knowledge-note',el)?.after(detail);if(s===1&&[3,5,6,7].includes(idx))detail.after(material(to))}
 }
 }
 back(el,t,s,m,l);return el
};
const prevCatalog=v40Catalog;
v40Catalog=function(t,s,...rest){let markup=prevCatalog(t,s,...rest);if(t.name!==role||s!==2)return markup;
 let view=document.createElement('template');view.innerHTML=markup;
 for(let a of all('[data-v38-jump]',view.content)){let [m,l]=a.dataset.v38Jump.split(':').map(Number),n=4*m+l+1;if([17,21,26,38].includes(n)){let title=lessons[n-1][0];(q('span',a)||a).textContent=title;a.title=title}}
 return view.innerHTML
};
if(typeof v32Time==='function')v32Time=function(v){let m=Math.max(0,Math.round(v)),h=Math.floor(m/60);return h?h+' 小时'+(m%60?' '+m%60+' 分':''):m+' 分钟'};
for(let [zh,en,definition,example,aliases] of [
 ['读招','Reading tells','从姿势、声音、场景变化等提示，判断游戏角色下一步可能做什么。','在守卫提示变黄的瞬间暂停，猜它还要多久变红。继续播放，核对自己的判断。',['读招','预警信号','telegraph','动作预兆']],
 ['判定区间','Active frames','动作允许产生游戏效果的那一段逻辑时间。先约定首帧和末帧是否计入。','第 7 至 9 帧都生效，因此判定区间长 3 帧。',['生效段','判定帧']],
 ['预输入','Input buffer','先保存暂时不能执行的操作，等条件满足后再执行，超过有效时间就丢弃。','第 11 帧按键，第 12 帧允许切换。记录应分开写按下与执行。',['指令缓冲','预输入窗口']]
])if(!v30Terms.some(t=>t.zh===zh))v30Terms.push({zh,en,definition,example,aliases,category:'设计与玩法',reference:['雾港教学示例']});
const vOld=dbList27;
const matches={'系统策划':/系统策划|系统设计师|systems? designer/i,'数值策划':/数值|经济策划|平衡策划|economy designer/i,'战斗与玩法策划':/战斗|玩法|combat designer|gameplay designer|hero designer/i,'剧情/文案策划':/文案|剧情|叙事|narrative designer/i,'任务策划':/任务策划|quest designer/i,'技术策划':/技术策划|technical (game )?design/i,'关卡策划':/关卡|level design/i,'角色原画':/角色原画|角色概念/i,'场景原画':/场景原画|场景概念/i,'3D角色':/3d角色|角色模型|character artist/i,'3D场景/道具':/3d场景|道具模型|场景模型|environment artist/i,'游戏UI/UX':/\b(ui|ux)\b|界面设计|游戏UI|交互设计/i,'技术美术':/技术美术|technical artist|\bTA\b/i,'客户端开发':/客户端|client developer/i,'服务端开发':/服务端|服务器|server developer/i,'引擎/工具开发':/引擎|工具开发|工具程序/i,'QA测试':/测试|\bQA\b/i,'游戏音频':/音频|音效|声音|sound design/i,'CG/过场动画':/过场|CG|cinematic/i,'游戏数据分析':/数据分析|数分/i,'运营/发行':/运营|发行|publishing/i,'项目管理':/项目管理|项目经理|project manager|\bPM\b/i};
dbList27=function(selector,rows,draw,options){
 let r=q('#v207-jd-role')?.value;
 if(selector==='#v4-jd-list'&&!r)q('#s225-jd')?.remove();
 if(selector!=='#v4-jd-list'||!r)return vOld(selector,rows,draw,options);
 let direct=j=>(matches[r]||new RegExp(r,'i')).test(j.role||''),hits=rows.filter(direct),other=rows.filter(j=>!direct(j)),count=hits.length;
 let toolbar=q('.v207-jd-explanation');
 if(toolbar)toolbar.textContent='按原职位标题区分直接匹配和相邻岗位。仅有标题时请先查原文，职责和在招状态需另行确认。';
 let root=q(selector),toggle=q('#s225-jd');
 if(!toggle){toggle=box('<label><input type="checkbox"> 只看标题直接匹配</label>','jd225');toggle.id='s225-jd';root.before(toggle);q('input',toggle).onchange=()=>q('#v4-jd-search').dispatchEvent(new Event('input',{bubbles:true}))}
 let only=q('input',toggle).checked;
 return vOld(selector,only?hits:hits.concat(other),function(page,info){
 let view=box(draw(page,info));let head=q('.v15-results-count',view);
 if(head)head.textContent='标题直接匹配 '+count+' 条　·　相邻方向 '+other.length+' 条　·　当前显示范围内有 '+(only?hits:rows).filter(detailedJob).length+' 条较详细记录';
 if(!count)head?.after(box('该条件下没有标题直接匹配的记录。'+(only?'可以取消「只看标题直接匹配」或调整职级。':'相邻岗位可以用来比较技能，请逐条确认具体职责。'),'study225'));
 all('.jd-evidence',view).forEach((card,i)=>{let j=page[i],title=j.role||'',hit=direct(j),hint=/程序|Programmer/i.test(title)?'偏程序实现，先核对技术要求':/系统/.test(title)?'可对照规则设计与条件配置':/关卡/.test(title)?'可对照空间与玩法的配合':/技术设计|Technical/i.test(title)?'可对照原型与工具要求':'请查看原文中的具体分工';card.prepend(box(hit?'标题直接匹配':'相邻方向 · '+(detailedJob(j)?hint:'仅作检索线索，职责待核实'),hit?'direct225':'adjacent225'))});
 return view.innerHTML;
 },options)
};
document.addEventListener('change',e=>{if(e.target.id==='v207-jd-role'&&!e.target.value)q('#s225-jd')?.remove()});

const oldDraw=v209CraDraw;
v209CraDraw=function(...args){
 let result=oldDraw(...args),wrap=q('#v209-cra-now'),sel=q('#cra-role');if(!sel||!wrap)return result;
 let t=cV2.tracks[+sel.value];if(!t)return result;
 const labels=new Map();
 for(let s=0;s<=2;s++)v38Modules(t,s).forEach((m,i)=>m.items.forEach((it,j)=>{let label=subtitle(t,s,i,j);if(label!==it.theme)labels.set(it.theme,label)}));
 let w=document.createTreeWalker(wrap,NodeFilter.SHOW_TEXT,{acceptNode(n){return n.parentElement.closest('select,button,textarea,script,style')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),node;
 while(node=w.nextNode()){if(labels.has(node.data.trim()))node.data=labels.get(node.data.trim())}
 if(t.name===role){
 let h=q('.v209-cra-heading h3',wrap);if(h)h.textContent='先练这一步';let item=box('<b>第一次练习</b>　'+go(first(role),'看见按键后发生了什么？打开首课回放 →')+'<small>每周 4 小时的入门安排在首课。先核对一条职责，再做三行观察和一张机制图。</small>');wrap.prepend(item)
 }
 return result
};
function home(){
 const select=q('#v203-home-role'),cta=q('#v203-home-course');if(!select||!cta)return;
 function refresh(){
 const r=select.value;cta.href=r?first(r):'#courses';cta.textContent=r===role?'开始第一周 →':r?'从公共基础开始 →':'选择岗位后开始 →';
 set(select.parentNode,'p',r===role?'先看一段带按键的回放。第一周做出三行记录和一张机制图。':'选择方向，从基础课开始。已有经验可直接打开岗位专项。');
 let shortcut=q('.shortcut225');if(!shortcut){shortcut=box('','shortcut225');cta.after(shortcut)}
 shortcut.innerHTML=r&&r!==role?go(studio(1,r),'已有基础 · 岗位专项 →'):r?go(url(role,0,0,0),'先了解岗位职责 →'):''
 }
 refresh();select.addEventListener('change',()=>queueMicrotask(refresh))
}
function trial(){
 let target=q('#gcl145-content');if(!target)return;
 function update(){
 for(let a of all('a[href^="#courses/"]',target)){
 let name=decodeURIComponent(a.hash.split('/').slice(1).join('/')).split('~')[0],block=a.closest('article')||a.parentElement;
 if(!name||!cV2.tracks.some(t=>t.name===name)||a.dataset.study225)continue;
 a.dataset.study225='1';a.href=first(name);
 if(name===role||name==='系统策划'){
 const line=all('p',block).find(x=>x.textContent.includes('先试一件事'));
 if(line){line.textContent=name===role?'你更在意按下去之后的感觉吗？看同一扇门的两次操作，比较提示时机怎样改变下一次选择。':'你更在意一套规则能否说得通吗？以开门为例，写出钥匙消耗、重复交互和重置后的库存。'}
 if(name===role)a.textContent='进入第一周 →';
 }
 }}
 update();new MutationObserver(update).observe(target,{childList:true,subtree:true})
}
function interview(){
 const select=q('#v30-q-role,#v31-demo-role,#v31-mock-role');if(!select)return;
 let name=v203LastRole();
 if(!select.value&&name&&[...select.options].some(x=>x.value===name)){select.value=name;select.dispatchEvent(new Event('change',{bubbles:true}))}
 let btn=box('<button type="button" class="secondary">查看全部岗位</button>','clear225');select.parentElement.after(btn);
 q('button',btn).onclick=()=>{select.value='';select.dispatchEvent(new Event('change',{bubbles:true}));btn.hidden=true};
 function changed(){btn.hidden=!select.value;if(select.value)v203Remember(select.value);
 q('.prep225')?.remove();if(select.id==='v31-mock-role'&&select.value===role){
 let p=q('#v32-role-plan');if(p)p.after(box('<b>交卷前的检查</b>　帧率、首帧、区间端点和停顿对象都写清了吗？'+go(studio(26),'回看帧表换算')+'<br>做《雾港信标》时，可以沿用本地状态图、配置和复测表。先列出与本题不同的条件，再决定哪些证据仍适用。','study225 prep225'))
 }}
 changed();select.addEventListener('change',changed)
}
const guides={
 move:['21–24 · 只改变地面制动','选择起停任务，在地面按住 D，等速度稳定后松开。第二轮保持最高速度和松手位置，只调整地面制动。','比较两轮松手速度和制动距离。若初速差得多，再跑一组。不能只用一次跑动断定哪版更舒服。'],
 impact:['37–40 · 单独比较命中停顿','固定训练靶。先关闭所有反馈，等恢复后再按 J，共三次。保存 A，重开后只打开命中停顿，同样操作并保存 B。','先核对两轮的命中数和总点数，再比较累计停顿。三次各停 3 帧，60 Hz 下合计 150 毫秒。能否看清还需请同伴盲测。'],
 'enemy-ai':['41–44 · 找到第一次状态变化','选中一名 AI，点「进入试玩」。用 WASD 走进它的可见区域，再走出，观察状态和事件日志。若没有变化，先检查距离、遮挡和停留时间。','步数只表示它在移动。状态转换为零，表示这轮没记录到切换。写下上一个状态、当前状态和信号变化的时刻。']
};
function labs(){
 let id=location.hash.split('/')[1],text=guides[id];
 if(!text){for(let a of all('#app a[href^="#experiments/"]')){let g=guides[a.hash.split('/')[1]];if(g)a.before(box(g[0],'labtag225'))}return}
 const intro=q('.v203-lab-first');
 if(intro)intro.innerHTML='<summary>入门任务　'+text[0]+'</summary><p>'+text[1]+'</p><p>'+text[2]+'</p>';
 if(id==='enemy-ai'){
 const stats=q('#a151-stats');
 if(!stats){let parent=q('#app'),observer=new MutationObserver(()=>{if(q('#a151-stats')||location.hash!=='#experiments/enemy-ai'){observer.disconnect();if(q('#a151-stats'))labs()}});observer.observe(parent,{subtree:true,childList:true});setTimeout(()=>observer.disconnect(),45000);return}
 if(q('#observe225'))return;
 const readout=box('<b>跟踪所选角色</b><div id="observe225">等待状态变化。先移动，再看事件记录。</div><small>'+text[2]+'</small>');
 stats.after(readout);
 if(typeof a151State==='function'&&!a151State.ready225){
 const base=a151State,step=a151Step;let events=new WeakMap(),working=null;
 a151State=function(s,a,st){
 if(a.state!==st&&working){
 const {m,cfg}=working,d=a151Dist(a,s.player),visible=d<=cfg.range&&(cfg.occlusion===false||a151Line(m,a,s.player));
 let explanation={'追踪':visible?'目标持续可见，达到察觉时间':a.seenFor>0?'虚拟信号触发':'目标移出视野，记忆仍有效','察觉':visible?'首次发现目标':'收到信号','接触反馈':'和目标在同一格','恢复':'接触后的恢复计时','归位':a.repath?'重新寻路':'越过活动范围','巡逻':'当前没有需要跟踪的目标','未找到路径':'找不到可行路线'}[st]||'请核对事件日志';
 events.set(a,{from:a.state,why:explanation,at:s.time.toFixed(1)})
 }return base(s,a,st)};
 a151State.ready225=true;
 a151Step=function(m,s,keys,dt,cfg){
 working={m,cfg};try{return step(m,s,keys,dt,cfg)}finally{working=null;
 let el=q('#observe225'),a=s.agents.find(x=>x.id===Number(q('#a151-agent')?.value));if(el&&a){
 const prev=events.get(a),msg=prev?prev.at+' s　'+prev.from+' → '+a.state+'　'+prev.why:'当前为'+a.state+'，这一轮尚未切换。';if(el.textContent!==msg)el.textContent=msg
 }}}
 }
 
 let inputs=all('[data-a151-field]');if(inputs.length){let bar=box('<button type="button" class="secondary">只调感知和记忆</button>','actions225');
 let parent=inputs[0].closest('label')||inputs[0].parentElement;parent.before(bar);
 q('button',bar).onclick=function(){let on=this.dataset.mode!=='on';this.dataset.mode=on?'on':'';this.textContent=on?'显示全部参数':'只调感知和记忆';for(let x of inputs)if(!['range','memory','delay'].includes(x.dataset.a151Field))(x.closest('label')||x.parentElement).classList.toggle('hide225',on)}
 }
 return
 }
}
function insideLab(){
 let movement=!!q('#mv35-inspector'),p=movement?'mv35':'cb34',panel=q('#'+p+'-settings'),ab=q('#'+p+'-ab');
 if(!panel||q('.switch225'))return;
 const g=guides[movement?'move':'impact'],attr='data-'+p+'-field';
 const bar=box('<button type="button" aria-pressed="false" class="secondary">只看入门参数</button><small>'+g[0]+'</small>','actions225 switch225');
 panel.before(bar);
 q('button',bar).onclick=function(){
 const focus=this.getAttribute('aria-pressed')!=='true';this.setAttribute('aria-pressed',String(focus));this.textContent=focus?'显示全部参数':'只看入门参数';
 for(let group of all('.cb34-param-group',panel)){
 if(focus)group.dataset.open225=group.open?'1':'0';
 let found=0;for(let x of all('['+attr+']',group)){
 let ok=movement?/^(brake|brakeOn|maxSpeed|speed)$/.test(x.getAttribute(attr)):/stop/i.test(x.getAttribute(attr));if(ok)found++;
 (x.closest('label')||x.parentElement).classList.toggle('hide225',focus&&!ok)}
 group.classList.toggle('hide225',focus&&!found);group.open=focus?!!found:group.dataset.open225==='1'
 }
 };
 if(ab)ab.after(box('<b>怎样解释这两轮？</b><p>'+g[2]+'</p><small>导出时补一句「我只改了什么，哪个读数没变，下一轮怎么验证」。</small>'))
}
const after=v38EmbedAfterRender;
v38EmbedAfterRender=function(){
 after();const page=q('#app')?.dataset.page;
 if(page!=='courses')trip=null;
 if(page==='home')home();
 if(page==='trial')trial();
 if(page==='interview')interview();
 if(page==='experiments')labs();
 if(page==='feel')insideLab();
 if(page==='reports'){let el=q('#app h1');el?.after(box('<details><summary>第一次学战斗与玩法策划</summary><p>在首页选岗，进入第一周。下载起步包，解压后打开「先读我.html」，看慢提示、抄一行、做两行，再用快提示复查。补习后点课名返回。实验结果与实习岗位对照时，请区分数据和推测。</p>'+go(first(role),'从第一课开始 →')+'</details>'))}
};
return {upgrade,first,material,arc}
})();
