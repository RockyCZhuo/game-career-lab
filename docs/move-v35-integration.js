/* Only the Game Feel motion lab is replaced. Combat, impact and other teaching routes remain unchanged. */
const mv35PreviousInit=gfInit;
gfInit=function(pref){if(document.querySelector('#app')?.dataset.page==='feel'&&(!pref||pref==='move'))return mv35Mount($('#gf-content'));return mv35PreviousInit(pref)};
const mv35PreviousEntry=gfEntry;
gfEntry=function(mode,desc=''){if(mode==='move')return '<section class="gf-course-entry"><div class="gf-live-label">◉ LIVE · 公共基础实时实验</div><h4>信标穿梭 · 游戏感实验场</h4><p>五处原创试验场：起停转向、跳跃、容错、平台动量、墙面机动与运动反馈。参数实时调节、速度曲线、输入事件、逐帧及 A/B 对照。</p><a class="btn gf-live-link" href="#feel/move">进入新版游戏感实验场 ↗</a></section>';return mv35PreviousEntry(mode,desc)};
const mv35Quick=slQuickAll.find(x=>x.id==='feel-move-v25');if(mv35Quick){mv35Quick.title='游戏感实验场 · 运动参数工作台';mv35Quick.task='五种试验场及实时角色操控、输入容错、跳跃轨迹、平台、碰撞、镜头反馈与A/B数据';mv35Quick.link='#feel/move'}
const mv35Directory=v30FeelList.find(x=>x[0]==='游戏感实验场');if(mv35Directory){mv35Directory[1]='五个实时试验场，比较输入延迟、运动、跳跃、墙面与平台、镜头和反馈。支持逐帧、曲线和对照记录。';mv35Directory[2]='#feel/move'}
Object.assign(gfLessonMeta.move,{title:'信标穿梭 · 游戏感实验场',intro:'五处原创2D试验场，比较手感与玩家意图：运动、跳跃、容错、碰撞、平台、镜头、表现反馈。',goal:'在同一场地改变一个变量，记录速度、制动距离、跳跃高度、容错、响应及失败；再写出设计取舍。'});
