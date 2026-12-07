/* Preserve all prior course/interaction URLs; upgrade only the two requested labs. */
const cb34PreviousGfPage=gfPage;
gfPage=function(){return cb34PreviousGfPage().replace('<a class="btn btn-secondary" href="#feel/impact">战斗打击感实验</a>','<a class="btn btn-secondary" href="#feel/combat">战斗体验拆解官</a><a class="btn btn-secondary" href="#feel/impact">打击感实验场</a>')};
const cb34PreviousGfInit=gfInit;
gfInit=function(pref){let isStandalone=document.querySelector('#app')?.dataset.page==='feel';if(isStandalone&&(pref==='combat'||pref==='impact'))return cb34Mount(pref,$('#gf-content'));return cb34PreviousGfInit(pref)};
const cb34PreviousRT=rtInit;
rtInit=function(pref){if(pref==='combat/lab-033'){let root=document.querySelector("#rt-content");const record=slRecordMap.get('lab-033');root.innerHTML='<section class="block"><div class="eyebrow">岗位专项 · 战斗与玩法策划</div><h3>战斗体验拆解 · 原课时</h3><div class="pg-lesson-nav">'+record.lessons.map((x,i)=>'<a href="#courses/'+encodeURIComponent('战斗策划~study~2~0~'+i)+'"><small>课时 '+(i+1)+'</small>'+esc(x.theme)+'</a>').join('')+'</div><a href="#labs/lab-033/1/model">保留原结构化模型 ↗</a></section><div id="cb34-content"></div>';cb34Mount('combat',$('#cb34-content'));return}return cb34PreviousRT(pref)};
const cb34PreviousSL=slLabInit;
slLabInit=function(pref){let [id,ix='1',variant='']=String(pref||'').split('/');if(id==='lab-033'&&variant!=='model'){const r=slRecordMap.get(id),i=cb34Clamp(Number(ix)||1,1,r.lessons.length),root=$('#sl-lab-content');root.innerHTML='<section class="block"><div class="eyebrow">岗位专项 · 战斗与玩法策划</div><h3>'+esc(r.module)+'</h3><div class="pg-lesson-nav">'+r.lessons.map((x,k)=>'<a class="'+(k+1===i?'sl-active':'')+'" href="#labs/lab-033/'+(k+1)+'">'+esc(x.theme)+'</a>').join('')+'</div><p><b>本课产出：</b>'+esc(r.lessons[i-1].output)+'</p><a href="#labs/lab-033/'+i+'/model">打开补充结构化模型 ↗</a> · <a href="#courses/'+encodeURIComponent('战斗策划~study~2~0~'+(i-1))+'">返回本课 ↗</a></section><div id="cb34-content"></div>';cb34Mount('combat',$('#cb34-content'));return}return cb34PreviousSL(pref)};
const cb34PrevEntry=gfEntry;
gfEntry=function(mode,desc=''){if(mode==='impact')return '<section class="gf-course-entry"><div class="gf-live-label">◉ LIVE · 实时交互案例</div><h4>打击感实验场</h4><p>从纯判定到命中停顿、硬直、击退、粒子、音效和镜头；每项独立开关并调节强度，记录A/B实测。</p><a class="btn gf-live-link" href="#feel/impact">进入新版打击感实验场 ↗</a></section>';return cb34PrevEntry(mode,desc)};
const cb34PrevLesson=v8LessonHtml;
v8LessonHtml=function(it,m,t,stage){let h=cb34PrevLesson(it,m,t,stage);if(stage==='岗位专项'&&['战斗策划','战斗与玩法策划'].includes(t?.name)&&m.name==='战斗体验拆解'){h=h.replace(/<section class="gf-course-entry">[\s\S]*?<\/section>/,'<section class="gf-course-entry"><div class="gf-live-label">◉ LIVE · 实时交互案例</div><h4>战斗体验拆解官</h4><p>用实际操控比较距离、追踪/预输入、攻防窗口、敌人节奏与镜头构图，参考《游戏设计的236个技巧》对应章节，记录操作和结果。</p><a class="btn gf-live-link" href="#feel/combat">进入战斗体验拆解官 ↗</a> <a href="#feel/impact">独立研究打击反馈 ↗</a></section>')}return h};
const cb34PGR=pgRecordMap.get('lab-033');
if(cb34PGR){cb34PGR.play='比较原创的距离反击、远程压制和守点围攻。即时调整移动、目标追踪、攻防、时序、碰撞和敌人参数；用相同条件记录实际交战。';cb34PGR.check='按同一任务及操作保持控制变量，查看命中、缓存、取消、格挡、受伤和敌人行为日志，解释差异。'}
const cb34Quick=slQuickAll.find(x=>x.id==='lab-033');if(cb34Quick){cb34Quick.title='战斗体验拆解官 · 实时互动';cb34Quick.task=cb34PGR?.play||cb34Meta.combat.goal;cb34Quick.link='#realtime/combat/lab-033'}
const cb34ImpactQuick=slQuickAll.find(x=>x.id==='feel-impact-v25');if(cb34ImpactQuick){cb34ImpactQuick.title='打击感实验场 · 参数实验';cb34ImpactQuick.task=cb34Meta.impact.goal}
const cb34Audit=rtAuditMap.get('lab-033');if(cb34Audit){cb34Audit.title='战斗体验拆解官';cb34Audit.reason='原创实时对战 · 追踪、三角牵制、体力、无敌、敌人节奏及镜头可调';cb34Audit.link='#realtime/combat/lab-033'}
v30FeelList.splice(1,0,['战斗体验拆解官','实时对战：操作、攻击追踪、攻防帧窗、敌人节奏、碰撞和镜头构图。','#feel/combat']);
let cb34FeelEntry=v30FeelList.find(x=>x[2]==='#feel/impact');if(cb34FeelEntry)cb34FeelEntry[1]='17项反馈开关与轻重攻击参数，比较命中、受击、硬直、粒子、声音、慢动作与镜头。';
