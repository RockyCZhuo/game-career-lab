/* V185 — shared shell for the two established motion/impact labs. No gameplay engine or stored data is replaced. */
const BL185={
 move:{title:'游戏感实验场',subtitle:'战斗与玩法策划 · 移动、跳跃、容错、镜头与反馈',distinction:'目标：用同一场地和操作比较一个参数。运动规则改变物理，意图支持改变按键接受时机，表现不改变碰撞。',steps:[
 ['先完成一次停车任务','起停试验台 · B 灵敏＋容错', '<p>选择起停试验台，应用 B。A/D 移动，松键停车；两处绿色区域都需落地且速度低于 15 px/s 持续 0.4 秒。其他地图移动接触芯片即可收集，全部收齐后在绿色出口站稳。</p><p>空格跳跃、Shift 冲跑、J 冲刺、S 下落。重开清空本轮，返回检查点保留记录。</p>',['scene','params']],
 ['调校起步、刹车和转向','固定速度，比较制动距离', '<p>B 预设保持 300 px/s，释放制动开启。地面制动分别设 300、2800 px/s²，每次重开后同样按 D、松键至速度为零，再记录 A/B。低制动通常滑得远；反向按 A 后等速度转向再读距离。</p>',['params','scene','ab']],
 ['跳跃轨迹','用实际落地指标检查理论', '<p>目标高度 128 px、到顶时间 380 ms。平坦起点分别长按空格至过顶、短按约 80–100ms，落地后比较实测跳高和滞空时间。竖向速度向下为正；早松、顶点缓降、碰撞都会改变理论结果。</p>',['params','metrics']],
 ['输入容错与机动','分别测试窗口，不混改机制', '<p>跳跃台从边缘走落后按跳，对比离地容错 0/100/200ms；下落快落地时提前按跳，对比缓存关闭/130ms。慢速或逐帧辅助。吊运平台测试携带和动量继承；机动工坊用 D 预设验证墙跳、额外跳、冲刺。</p>',['scene','params','metrics']],
 ['镜头与表现','同一物理参数逐项开启', '<p>同一地图先全部表现关，再单独开启姿态、尘粒、声音、残影、落地震动。比较手感与可读性。镜头固定/即时/平滑跟随改变可见信息；缩放不改变世界速度，视觉开关不改变物理结果。</p>',['params','scene']],
 ['保存结论','A/B + JSON 交付', '<p>同场地重开，只改一项参数，分别记录 A/B。恢复配置重开并非回放；再次记录覆盖该槽。填写体验差异、指标、取舍和下一步，导出 JSON。延迟为内部 60 Hz 教学仿真。</p>',['ab']]
 ]},
 impact:{title:'打击感实验场',subtitle:'战斗与玩法策划 · 判定、时序、受击、冲量与感官反馈',distinction:'目标：先确认真实命中，再逐项开启反馈。停顿、硬直、击退、慢动作改变节奏或站位；姿态、粒子、声音和镜头主要表达结果。',steps:[
 ['确认命中与空挥','A 纯逻辑 · 固定训练靶', '<p>应用 A 纯逻辑判定，保持固定靶。初始朝右，J 轻击约 14 HP、K 重击约 30 HP；攻击反方向可空挥。等待时间轴动作结束再出招。WASD 移动，空格/Shift 闪避，L 格挡，Q 锁定。</p><p>同配置重开清空数据；训练靶归位只复原靶子，不重置玩家或统计。</p>',['scene','metrics']],
 ['独立开启命中停顿','同伤害、不同时序', '<p>A 下打一轻一重并记录。只开命中停顿，轻击 42ms、重击 90ms，重开重试后记录 B。60Hz 量化约 3/5 帧（50/83ms）；伤害不变。墙钟继续，逻辑暂停。</p>',['params','ab']],
 ['区分形变、硬直、击退','分别观察视觉、动作和位置', '<p>受击姿态试幅度 0.25/0.50；硬直切单敌测试 180ms 与韧性阈值；固定靶单开击退，冲量 140、质量 1/2 重开对比位置。靶子归位后再攻。</p>',['params','scene']],
 ['攻击生效与输入时间窗','从真实判定解释漏击', '<p>移动靶，比较扇区/离散刀尖/连续扫掠，开启判定显示。前摇→生效→后摇；待输入可能缓存、过期或拒绝。比较缓存 0/150ms 与后摇取消，观察时间轴与日志。</p>',['params','metrics']],
 ['组合反馈并实玩四次','视觉、声音、镜头独立对照', '<p>分别开轨迹、命中特效、局部高亮、伤害数字、声音及镜头。全开后交替 J/K 四次：每招结束后靶归位再攻；与低动态预设比较，确保清晰且可继续操作。</p>',['params','scene']],
 ['实战与 A/B 交付','确认读图、节奏与反馈规格', '<p>试单敌、远程或守点：蓝色可格挡、红色破防、橙色远程；守点累积 12 秒或击破全部敌人。保持同一任务记录 A/B，导出 JSON，注明实际伤害、时序、反馈与取舍。教学参数不代表真实项目。</p>',['ab','metrics']]
 ]}
};
function bl185Guide(kind){let a=BL185[kind],labels={scene:'试玩区',params:'参数区',metrics:'实时指标',ab:'A/B记录'},jump=k=>'<button type="button" class="bl185-jump" data-bl185-jump="'+k+'">定位：'+labels[k]+'</button>';return '<section class="bl185-guide" id="bl185-guide" aria-label="简明操作说明"><div class="bl185-area-title"><h3>操作要点（按需展开）</h3><button type="button" data-bl185-jump="scene">↑ 回试玩</button></div><p class="bl185-tiny">'+a.distinction+'</p><div class="bl185-steps">'+a.steps.map((s,i)=>'<details id="bl185-step-'+i+'"><summary><span class="bl185-step-num">0'+(i+1)+'</span><div><b>'+s[0]+'</b><small>'+s[1]+'</small></div></summary><div class="bl185-step-body">'+s[2]+'<div class="bl185-shortcuts">'+s[3].map(jump).join('')+'</div></div></details>').join('')+'</div></section>';}
function bl185Decorate(root,kind){
 let a=BL185[kind],q=s=>root.querySelector(s),play=q('.cb34-play'),stage=q('.cb34-stage'),panel=q('.cb34-inspector'),read=q('.cb34-readout'),bench=q('.cb34-workbench'),intro=q('.cb34-intro'),compare=q('.cb34-compare'),study=q('.cb34-study');if(!play||!stage||!panel||!read||!bench)return;
 root.classList.add('bl185-root','bl185-'+kind);
 intro.className='bl185-title';intro.innerHTML=`<div><h2>${a.title}</h2><p>${a.subtitle}</p></div><div class="bl187-top-actions"><button type="button" data-bl185-jump="guide">操作要点</button><button type="button" data-bl185-jump="ab">A/B记录</button></div>`;play.insertAdjacentHTML('afterend',bl185Guide(kind));
 const top=q('.cb34-top'),presets=q('.cb34-presets'),task=kind==='move'?q('.mv35-task-choice'):q('#cb34-mission')?.closest('label');
 panel.id=kind==='move'?'mv35-inspector':'cb34-inspector';panel.classList.add('bl185-panel');panel.dataset.bl185Area='params';stage.dataset.bl185Area='scene';read.dataset.bl185Area='metrics';compare.dataset.bl185Area='ab';
 // Reorder actual elements (rather than rebuilding them); existing actions, handlers and storage stay intact.
 panel.prepend(presets);if(task)panel.prepend(task);panel.prepend(bl185Head('场地与参数','guide'));
 stage.prepend(top);let sceneHead=bl185Head('实时试玩','guide');sceneHead.insertAdjacentHTML('beforeend','<div class="bl187-view-actions"><button type="button" data-bl185-expand>全宽试玩</button><button type="button" data-bl185-jump="params">调参数</button><button type="button" data-bl185-jump="metrics">看指标</button></div>');stage.prepend(sceneHead);bench.insertBefore(panel,stage);bench.append(read);read.prepend(bl185Head('实时诊断与记录','guide'));
 let description=document.createElement('p');description.className='bl185-hint';description.innerHTML=kind==='move'?'<b>读数：</b>“—”表示本轮还未发生所需事件；停车／反向距离要等停止或速度真正反向，跳高和滞空须等落地。事件计数为本轮累计；曲线显示最近约 4 秒。':'<b>读数：</b>命中/出招是本轮累计；一次重击可接触多个敌人，但出招只计一次。停顿 ms 来自实际冻结帧累积；最近结算仅用于最近一击。无出招时命中率没有比较意义。';
 read.insertBefore(description,read.children[1]||null);
 let quick=document.createElement('div');quick.className='bl185-quick-record';quick.innerHTML='<h4>A/B 快捷记录</h4><p>先暂停或等动作结束再记录；配置与指标保存在本机。</p><div><button type="button" data-bl185-record="A">记录 A</button><button type="button" data-bl185-record="B">记录 B</button><button type="button" data-bl185-jump="ab">完整对照 ↓</button></div><small role="status" class="bl185-record-status">记录可在下方查看。</small>';read.insertBefore(quick,read.children[2]||null);
 // Add contextual help at the point of action, not just in the full guide.
 let controls=q('.cb34-main-controls'),controlHint=document.createElement('p');controlHint.className='bl185-hint';controlHint.innerHTML=kind==='move'?'<b>重开 / 检查点：</b>同配置重开清空统计；检查点保留记录。切地图、预设都会重开。':'<b>重开 / 靶子归位：</b>重开清空统计；靶子归位只复原靶子。等待当前动作结束再出招。';controls.after(controlHint);if(kind==='move'){let step=q('#mv35-step-info');if(step)step.textContent='逐帧模式：按键入队，点击 +1 推进一帧；开始/继续返回实时。';let k=stage.querySelectorAll(':scope > .cb34-small');if(k.length>1)k[1].innerHTML='<b>键位：</b>A/D 移动 · 空格/W 跳跃 · Shift 冲跑 · J 冲刺 · S 下落。'}else{let k=stage.querySelector(':scope > .cb34-small');if(k)k.innerHTML='<b>键位：</b>WASD 移动 · J 轻击 · K 重击 · 空格 闪避 · L 格挡 · Q 锁定。点击画面改变朝向。';}
 let settingHint=document.createElement('p');settingHint.className='bl185-hint';settingHint.innerHTML=kind==='move'?'<b>参数分组：</b>开关控制功能是否启用，滑块只调启用后的数值。预设会一次改多项；做单变量测试时不要用预设代替滑块。':'<b>参数分组：</b>17 项反馈开关可独立组合；对应强度在「停顿、受击与冲量」「动作、粒子与声效」「镜头与信息」。开关关闭时对应强度不发挥作用；基础攻击数据从下一次出招读取。';panel.querySelector('.cb34-inspector-title')?.after(settingHint);
 compare.insertAdjacentHTML('afterbegin',bl185HeadHTML('A/B 对照与交付'));compare.querySelector('.gf-live-label')?.remove();compare.querySelector('h2')?.remove();study.querySelector('.gf-live-label')?.remove();study.querySelector('h2')?.replaceWith(Object.assign(document.createElement('h3'),{textContent:'教研参考与进一步练习'}));study.querySelector('.cb34-study-grid')?.remove();study.classList.add('bl185-sources');
 // The original iframe already forwards site resource links to its parent.
 function locate(k){let n=k==='guide'?q('#bl185-guide'):root.querySelector('[data-bl185-area="'+k+'"]');if(n)n.scrollIntoView({behavior:'smooth',block:'start'})}
 if(root.bl185Abort)root.bl185Abort.abort();root.bl185Abort=new AbortController();root.addEventListener('click',e=>{let b=e.target.closest('button');if(!b||!root.contains(b))return;if(b.hasAttribute('data-bl185-expand')){let full=root.classList.toggle('bl187-full');b.textContent=full?'恢复双栏':'全宽试玩';b.setAttribute('aria-pressed',String(full));locate('scene')}else if(b.dataset.bl185Jump)locate(b.dataset.bl185Jump);else if(b.dataset.bl185Step!==undefined){let d=q('#bl185-step-'+b.dataset.bl185Step);if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}}else if(b.dataset.bl185Record){let k=b.dataset.bl185Record,sel=kind==='move'?'data-mv35-snapshot':'data-cb34-snapshot';let original=q('['+sel+'="'+k+'"]');if(original){original.click();q('.bl185-record-status').textContent='已记录方案 '+k+'，可在完整 A/B 查看。'}}},{signal:root.bl185Abort.signal});
 function bl185Head(title){let h=document.createElement('div');h.className='bl185-area-title';h.innerHTML='<h3>'+title+'</h3><button type="button" data-bl185-jump="guide">↑ 流程</button>';return h}
 function bl185HeadHTML(title){return '<div class="bl185-area-title"><h3>'+title+'</h3><button type="button" data-bl185-jump="guide">↑ 流程</button></div>'}
}
const bl185MoveOriginal=mv35Mount,bl185CombatOriginal=cb34Mount;
mv35Mount=function(root){bl185MoveOriginal(root);bl185Decorate(root,'move')};
cb34Mount=function(mode,root){bl185CombatOriginal(mode,root);if(mode==='impact')bl185Decorate(root,'impact')};
