/* Unified classroom directory. All historical deep links remain usable. */
const v30PrevClassroom=ccClassroom,v30PrevClassroomInit=ccClassroomInit;
const v30ClassTabs=[['','互动教室总览'],['public','公共基础活动'],['activities','岗位专项/专业基础'],['realtime','实时操控训练'],['game-feel','游戏感与专项工具']];
function v30ClassNav(active=''){return '<div class="v30-class-tabs" role="navigation" aria-label="互动教材分类">'+v30ClassTabs.map(([key,label])=>'<a class="'+(active===key?'current':'')+'" href="#classroom'+(key?'/'+key:'')+'">'+esc(label)+'</a>').join('')+'</div>'}
function v30ClassOverview(){
 const create=(k,title,desc,items,link,cta)=>'<article class="v30-class-card"><span class="eyebrow">'+k+'</span><h2>'+esc(title)+'</h2><p>'+esc(desc)+'</p><ul>'+items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul><a class="btn" href="'+link+'">'+cta+' ↗</a></article>';
 return '<section class="v30-class-hero block"><div class="eyebrow">INTERACTIVE CLASSROOM</div><h2>从课程任务进入，动手验证自己的设计。</h2><p>按学习阶段或实验类型找到课堂活动。在真实软件中继续完成课程要求的工程、文档和作品。</p></section><div class="v30-class-grid">'+
 create('01 · FOUNDATION','公共基础课堂','贯穿24课时的可操作活动、教师演示和课后作业。',['游戏规则、玩家选择和原型','研发流程、协作与测试','求职证据与作品集'],'#classroom/public','进入公共基础')+
 create('02 · SPECIALTY','专业基础与岗位 Studio','按岗位、专业方向、课程阶段和课时筛选操作任务。',['机制与数值实验、关卡和流程编辑','美术、音频、程序与交付模拟','可下载课堂证据'],'#classroom/activities','查找岗位活动')+
 create('03 · REALTIME','实时交互实验室','立即操作游戏对象、参数和场景，观察实际运行反馈。',['角色移动、关卡搭建、敌人 AI','技能战斗、系统分层与动画时序','粒子、音频、网络、镜头和骨骼'],'#classroom/realtime','进入实时练习')+
 create('04 · TOOLKIT','游戏感与设计文档','针对实际研发专项的可操作示例。',['Game Feel：移动、反馈和操作体验','打击感：组合时序、命中、声音及震动','GDD 文档：功能规格和一页设计案'],'#classroom/game-feel','打开专项工具')+'</div><section class="block"><h3>按实际课时进入</h3><p>在课程中心打开目标岗位和课时，使用课时内的互动入口。自由练习也可从本教室进入。</p><a href="#courses">打开课程中心 ↗</a></section>';
}
const v30FeelList=[['游戏感实验场','比较输入响应、移动速度、镜头与即时反馈。','#feel'],['打击感实验场','独立开关动作、停顿、震动、音效和命中反馈。','#feel/impact'],['游戏设计文档互动教材','逐步编写 GDD、一页式 GDD 及执行规格。','#gdd']];
function v30ClassSpecial(){return '<div class="v30-class-grid">'+v30FeelList.map(([t,d,l])=>'<article class="card"><h3>'+esc(t)+'</h3><p>'+esc(d)+'</p><a class="btn" href="'+l+'">进入练习 ↗</a></article>').join('')+'</div>'}
ccClassroom=function(){return title('互动教室','按学习阶段及互动类型查找课堂活动。')+'<div id="v30-class-nav"></div><div id="cc-classroom-content"></div>'}
ccClassroomInit=function(pref=''){
 const n=$('#v30-class-nav'),root=$('#cc-classroom-content');if(!n||!root)return;
 let section=pref.split('/')[0],extra=pref.split('/').slice(1).join('/');
 if(!pref){n.innerHTML=v30ClassNav();root.innerHTML=v30ClassOverview();return}
 if(section==='activities'){n.innerHTML=v30ClassNav(section);root.innerHTML=slLibraryHtml();slLibraryInit(extra);return}
 if(section==='realtime'){n.innerHTML=v30ClassNav(section);root.innerHTML=rtPage();rtInit('');return}
 if(section==='game-feel'){n.innerHTML=v30ClassNav(section);root.innerHTML=v30ClassSpecial();return}
 n.innerHTML=v30ClassNav('public');v30PrevClassroomInit(section==='public'?'':pref);
};
const v30CourseOld=v5Courses;
v5Courses=function(){return v30CourseOld().replace(/href="#courses\/activities"/g,'href="#classroom/activities"').replace('查看全部互动教材','进入互动教室').replace('课程小游戏与互动教材总览','互动教室');}
