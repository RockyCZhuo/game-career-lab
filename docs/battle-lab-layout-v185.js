/* V185 — shared shell for the two established motion/impact labs. No gameplay engine or stored data is replaced. */
const BL185={
 move:{title:'游戏感实验场',subtitle:'',distinction:'同一场地，只改一项参数。',steps:[
 ['起停任务','B 预设','<p>A/D 移动；在两处绿区停稳 0.4 秒（速度低于 15 px/s）。</p>',['scene']],
 ['加速与刹车','制动 300 / 2800','<p>相同距离松键，对比停车距离；用 A 反向测试转向。</p>',['params','ab']],
 ['跳跃轨迹','长按 / 短按','<p>同起点跳跃，落地后比较跳高、滞空。</p>',['metrics']],
 ['容错与机动','窗口和平台','<p>离台后跳：0/100/200ms；落地前跳：缓存 0/130ms。D 预设试墙跳、冲刺。</p>',['params']],
 ['镜头与表现','逐项切换','<p>先关全部表现，再逐项开启；物理参数保持不变。</p>',['params']],
 ['记录','A/B + JSON','<p>同场地重开、记录两轮，写出差异和取舍后导出。</p>',['ab']]
 ]},
 impact:{title:'打击感实验场',subtitle:'',distinction:'用固定靶确认命中，再逐项开启反馈。',steps:[
 ['命中与空挥','A 纯判定','<p>固定靶：J 轻击、K 重击；反方向空挥。等待招式结束再攻。</p>',['scene']],
 ['命中停顿','同伤害、不同时序','<p>只开停顿；轻击 42ms、重击 90ms。记录两轮，观察停止帧。</p>',['params','ab']],
 ['姿态、硬直、击退','三种不同结果','<p>分别开受击形变、硬直、击退。观察外观、动作与站位。</p>',['params']],
 ['时间窗与判定','移动靶','<p>开启判定显示，改变碰撞形态、缓存或取消；读攻击时序。</p>',['metrics']],
 ['视觉、声音与镜头','逐项与组合','<p>依次开启轨迹、粒子、音效和镜头，再全开连续攻击。</p>',['params']],
 ['实战与记录','A/B + JSON','<p>守点：进入绿区累计 12 秒或击破全敌；同任务保存两轮后导出。</p>',['ab']]
 ]}
};
function bl185Guide(kind){let a=BL185[kind],labels={scene:'试玩区',params:'参数区',metrics:'实时指标',ab:'A/B记录'},jump=k=>'<button type="button" class="bl185-jump" data-bl185-jump="'+k+'">定位：'+labels[k]+'</button>';return '<section class="bl185-guide" id="bl185-guide" aria-label="简明操作说明"><div class="bl185-area-title"><h3>操作要点（按需展开）</h3><button type="button" data-bl185-jump="scene">↑ 回试玩</button></div><p class="bl185-tiny">'+a.distinction+'</p><div class="bl185-steps">'+a.steps.map((s,i)=>'<details id="bl185-step-'+i+'"><summary><span class="bl185-step-num">0'+(i+1)+'</span><div><b>'+s[0]+'</b><small>'+s[1]+'</small></div></summary><div class="bl185-step-body">'+s[2]+'<div class="bl185-shortcuts">'+s[3].map(jump).join('')+'</div></div></details>').join('')+'</div></section>';}
function bl185Decorate(root,kind){
 let a=BL185[kind],q=s=>root.querySelector(s),play=q('.cb34-play'),stage=q('.cb34-stage'),panel=q('.cb34-inspector'),read=q('.cb34-readout'),bench=q('.cb34-workbench'),intro=q('.cb34-intro'),compare=q('.cb34-compare'),study=q('.cb34-study');if(!play||!stage||!panel||!read||!bench)return;
 root.classList.add('bl185-root','bl185-'+kind,'bl187-full','bl190-focus');
 intro.className='bl185-title';intro.innerHTML=`<div><h2>${a.title}</h2></div><div class="bl187-top-actions"><button type="button" data-bl185-jump="guide">操作要点</button><button type="button" data-bl185-jump="ab">A/B记录</button></div>`;play.insertAdjacentHTML('afterend',bl185Guide(kind));
 const top=q('.cb34-top'),presets=q('.cb34-presets'),task=kind==='move'?q('.mv35-task-choice'):q('#cb34-mission')?.closest('label');
 panel.id=kind==='move'?'mv35-inspector':'cb34-inspector';panel.classList.add('bl185-panel');panel.dataset.bl185Area='params';stage.dataset.bl185Area='scene';read.dataset.bl185Area='metrics';compare.dataset.bl185Area='ab';
 // Reorder actual elements (rather than rebuilding them); existing actions, handlers and storage stay intact.
 panel.prepend(presets);if(task)panel.prepend(task);panel.prepend(bl185Head('场地与参数','guide'));
 stage.prepend(top);let sceneHead=bl185Head('实时试玩','guide');sceneHead.insertAdjacentHTML('beforeend','<div class="bl187-view-actions"><button type="button" data-bl185-expand aria-pressed="true">并排调参</button><button type="button" data-bl185-jump="params">调参数</button><button type="button" data-bl185-jump="metrics">看指标</button></div>');stage.prepend(sceneHead);sceneHead.querySelector('h3').remove();stage.prepend(top);top.querySelector('h2').remove();top.querySelector('.gf-live-label')?.remove();sceneHead.prepend(top);intro.querySelector('.bl187-top-actions').prepend(top);intro.querySelector('.bl187-top-actions').prepend(...sceneHead.querySelector('.bl187-view-actions').children);sceneHead.remove();const start=stage.querySelector(kind==='move'?'#mv35-start':'#cb34-start');const startTop=start.cloneNode(true);startTop.removeAttribute('id');startTop.addEventListener('click',()=>start.click());intro.querySelector('.bl187-top-actions').prepend(startTop);intro.classList.add('bl190-toolbar');const setView=()=>{try{root.style.setProperty('--bl190-max-stage',Math.max(410,window.top.innerHeight-205)+'px')}catch{root.style.setProperty('--bl190-max-stage','650px')}};setView();try{if(root.bl190Resize)window.removeEventListener('resize',root.bl190Resize);root.bl190Resize=setView;window.addEventListener('resize',setView)}catch{}bench.insertBefore(panel,stage);bench.append(read);read.prepend(bl185Head('实时诊断与记录','guide'));
 let description=document.createElement('p');description.className='bl185-hint';description.innerHTML=kind==='move'?'<b>读数：</b>停车、反向或落地后读对应数据。曲线为最近 4 秒。':'<b>读数：</b>出招和命中分别累计；停顿为实际冻结时长。';
 read.insertBefore(description,read.children[1]||null);
 let quick=document.createElement('div');quick.className='bl185-quick-record';quick.innerHTML='<h4>A/B 快捷记录</h4><p>暂停后记录。</p><div><button type="button" data-bl185-record="A">记录 A</button><button type="button" data-bl185-record="B">记录 B</button><button type="button" data-bl185-jump="ab">完整对照 ↓</button></div><small role="status" class="bl185-record-status"></small>';read.insertBefore(quick,read.children[2]||null);
 // Add contextual help at the point of action, not just in the full guide.
 let controls=q('.cb34-main-controls'),controlHint=document.createElement('p');controlHint.className='bl185-hint';controlHint.innerHTML=kind==='move'?'<b>重开 / 检查点：</b>同配置重开清空统计；检查点保留记录。切地图、预设都会重开。':'<b>重开 / 靶子归位：</b>重开清空统计；靶子归位只复原靶子。等待当前动作结束再出招。';controls.after(controlHint);if(kind==='move'){let step=q('#mv35-step-info');if(step)step.textContent='逐帧模式：按键入队，点击 +1 推进一帧；开始/继续返回实时。';let k=stage.querySelectorAll(':scope > .cb34-small');if(k.length>1)k[1].innerHTML='<b>键位：</b>A/D 移动 · 空格/W 跳跃 · Shift 冲跑 · J 冲刺 · S 下落。'}else{let k=stage.querySelector(':scope > .cb34-small');if(k)k.innerHTML='<b>键位：</b>WASD 移动 · J 轻击 · K 重击 · 空格 闪避 · L 格挡 · Q 锁定。点击画面改变朝向。';}
 const help=kind==='move'?'<b>目标</b> 按场地要求收集芯片、到出口或停车。 <b>键位</b> A/D 移动 · 空格/W 跳 · Shift 跑 · J 冲刺 · S 下落。':'<b>目标</b> 命中训练靶并比较反馈。 <b>键位</b> WASD 移动 · J/K 轻/重击 · 空格闪避 · L 格挡 · Q 锁定。'; const strip=document.createElement('div');strip.className='bl190-controls';strip.innerHTML=help;stage.querySelector('.cb34-canvas-frame').after(strip);stage.querySelectorAll(':scope > p.cb34-small, :scope > p.bl185-hint').forEach(p=>p.hidden=true); const special=kind==='move'?'逐帧：按键入队，点 +1 推进；检查点保留记录。':'靶子归位保留玩家状态与统计，等待招式结束后再攻击。';strip.title=special;stage.querySelector('.cb34-main-controls').title=special;let settingHint=document.createElement('p');settingHint.className='bl185-hint';settingHint.innerHTML=kind==='move'?'<b>单变量测试：</b>只改一个开关或滑块，预设用于重开。':'<b>单变量测试：</b>17 项反馈独立开关；强度在开启时生效。基础招式参数下次出招读取。';panel.querySelector('.cb34-inspector-title')?.after(settingHint);
 compare.insertAdjacentHTML('afterbegin',bl185HeadHTML('A/B 对照与交付'));compare.querySelector('.gf-live-label')?.remove();compare.querySelector('h2')?.remove();study.querySelector('.gf-live-label')?.remove();study.querySelector('h2')?.replaceWith(Object.assign(document.createElement('h3'),{textContent:'教研参考与进一步练习'}));study.querySelector('.cb34-study-grid')?.remove();study.classList.add('bl185-sources');
 // The original iframe already forwards site resource links to its parent.
 function locate(k){let n=k==='guide'?q('#bl185-guide'):root.querySelector('[data-bl185-area="'+k+'"]');if(n){try{if(window.frameElement&&window.parent!==window){const frame=window.frameElement.getBoundingClientRect(),nav=window.parent.document.querySelector('header')?.getBoundingClientRect().height||80;window.parent.scrollTo({top:Math.max(0,window.parent.scrollY+frame.top+n.getBoundingClientRect().top-nav-8),behavior:'smooth'});return}}catch{}n.scrollIntoView({behavior:'smooth',block:'start'})}}
 if(root.bl185Abort)root.bl185Abort.abort();root.bl185Abort=new AbortController();root.addEventListener('click',e=>{let b=e.target.closest('button');if(!b||!root.contains(b))return;if(b.hasAttribute('data-bl185-expand')){let full=root.classList.toggle('bl187-full');b.textContent=full?'并排调参':'全宽试玩';b.setAttribute('aria-pressed',String(full));locate('scene')}else if(b.dataset.bl185Jump)locate(b.dataset.bl185Jump);else if(b.dataset.bl185Step!==undefined){let d=q('#bl185-step-'+b.dataset.bl185Step);if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}}else if(b.dataset.bl185Record){let k=b.dataset.bl185Record,sel=kind==='move'?'data-mv35-snapshot':'data-cb34-snapshot';let original=q('['+sel+'="'+k+'"]');if(original){original.click();q('.bl185-record-status').textContent='已记录方案 '+k+'，可在完整 A/B 查看。'}}},{signal:root.bl185Abort.signal});
 function bl185Head(title){let h=document.createElement('div');h.className='bl185-area-title';h.innerHTML='<h3>'+title+'</h3><button type="button" data-bl185-jump="guide">↑ 流程</button>';return h}
 function bl185HeadHTML(title){return '<div class="bl185-area-title"><h3>'+title+'</h3><button type="button" data-bl185-jump="guide">↑ 流程</button></div>'}
}
const bl185MoveOriginal=mv35Mount,bl185CombatOriginal=cb34Mount;
mv35Mount=function(root){bl185MoveOriginal(root);bl185Decorate(root,'move')};
cb34Mount=function(mode,root){bl185CombatOriginal(mode,root);if(mode==='impact')bl185Decorate(root,'impact')};





/* V199 — shared, aligned presentation for the two gameplay labs; gameplay engines untouched. */
function bl199Polish(root,kind){
 const q=s=>root.querySelector(s),stage=q('.cb34-stage'),panel=q('.cb34-inspector'),read=q('.cb34-readout'),intro=q('.bl190-toolbar'),top=q('.cb34-top'),task=kind==='move'?q('.mv35-task-choice'):q('#cb34-mission')?.closest('label'),touch=q('.cb34-touch'),canvas=q('.cb34-canvas-frame');
 if(!stage||!panel||!read||!intro||!canvas||!task||!top||!touch)return;
 root.classList.add('bl199-aligned');
 const actions=intro.querySelector('.bl187-top-actions');
 actions.querySelector(':scope > button.btn')?.remove(); // keep the original start button beneath the field
 intro.firstElementChild.classList.add('bl199-name');
 intro.firstElementChild.insertAdjacentHTML('afterbegin','<small class="bl199-kicker">战斗与玩法策划</small>');
 const ordered=['guide','params','metrics','ab'];for(const k of ordered){const b=actions.querySelector('[data-bl185-jump="'+k+'"]');if(b)actions.append(b)}
 const sw=actions.querySelector('[data-bl185-expand]');if(sw)actions.append(sw);
 const bar=document.createElement('div');bar.className='bl199-scene-bar';bar.innerHTML='<div class="bl199-scene-label"><span class="bl199-section-num">01</span><b>实时试玩</b></div>';
 const taskWrap=document.createElement('div');taskWrap.className='bl199-task';taskWrap.append(task);
 if(kind==='impact'){let hint=document.createElement('p');hint.className='bl199-mission-hint';const sel=taskWrap.querySelector('#cb34-mission'),hints={training:'固定靶：只改一项反馈，比较同样的出招。',moving:'移动靶：观察攻击时间窗与命中判定。',duel:'单敌：学习闪避、格挡与反击节奏。',pressure:'混合敌人：避开预警与投射物。',hold:'守点：进入绿区累计 12 秒，或击破全部敌人。'},update=()=>hint.textContent=hints[sel.value]||'';taskWrap.append(hint);sel.addEventListener('change',update);update()}
 const run=document.createElement('div');run.className='bl199-run';run.append(top);const start=q(kind==='move'?'#mv35-start':'#cb34-start'),pause=q(kind==='move'?'#mv35-pause':'#cb34-pause');if(start)run.append(start);if(pause)run.append(pause);bar.append(taskWrap,run);stage.insertBefore(bar,canvas);
 const controls=stage.querySelector('.cb34-main-controls'),strip=stage.querySelector('.bl190-controls');if(controls&&strip)controls.after(strip);
 const touchShelf=document.createElement('details');touchShelf.className='bl199-touch-shelf';touchShelf.innerHTML='<summary>屏幕操作键 <small>鼠标 / 触屏</small></summary>';touch.before(touchShelf);touchShelf.append(touch);
 const mq=window.matchMedia('(max-width: 680px), (pointer: coarse)');touchShelf.open=mq.matches;
 if(root.bl199Abort)root.bl199Abort.abort();root.bl199Abort=new AbortController();const change=()=>{if(mq.matches)touchShelf.open=true};mq.addEventListener?.('change',change,{signal:root.bl199Abort.signal});
 const quick=read.querySelector('.bl185-quick-record'),result=q(kind==='move'?'#mv35-metrics':'#cb34-metrics');if(quick&&result)result.after(quick);
 const heads=[[panel,'02','参数与预设'],[read,'03','实时诊断'],[q('#bl185-guide'),'04','操作要点（按需展开）'],[q('.cb34-compare'),'05','A/B 对照与交付']];
 for(const [parent,num,title] of heads){const h=parent?.querySelector('.bl185-area-title h3');if(h){h.innerHTML='<span class="bl199-section-num">'+num+'</span>'+title}}
 const guidance=panel.querySelector('.cb34-inspector-title p');if(guidance)guidance.textContent=kind==='move'?'修改立即生效；进行中的冲刺保持启动时参数。':'修改实时生效；招式时序与判定在下一次出招读取。';
 const originalTitle=panel.querySelector('.cb34-inspector-title h3');if(originalTitle)originalTitle.textContent=kind==='move'?'手感参数':'打击反馈参数';
}
const bl199MoveMount=mv35Mount,bl199ImpactMount=cb34Mount;
mv35Mount=function(root){bl199MoveMount(root);bl199Polish(root,'move')};
cb34Mount=function(mode,root){bl199ImpactMount(mode,root);if(mode==='impact')bl199Polish(root,'impact')};
