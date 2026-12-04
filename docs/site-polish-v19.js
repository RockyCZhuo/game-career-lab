/* Keep the course pathway focused. References remain accessible, closed initially. */
v8CourseResearchPanel=function(t){
 const research=v10PrevResearchPanel(t).replace('v8-course-research" open','v8-course-research"');
 const articles=v10RoleResearch(t),books=v18BooksForRole(t.name),games=(gameRoleMap[t.name]||[]).map(([id,reason])=>({g:gameDatabase[id],reason})),notes=t.modules.map(m=>v14TeachingMap.get(t.name+'|'+m.name)).filter(Boolean),sources=[...new Set(notes.map(n=>n.source))],project=v14ProjectCards[t.name];
 return '<p class="course-reading"><b>本岗位所用引擎：</b> 在课时内查看功能对应官方手册；<a href="#engines">UE / Unity / Godot 统一索引 ↗</a></p><details class="block v19-role-research"><summary><span>本岗位课纲调研与转化 · 岗位研发资料索引</span><small>课程大纲、研发文章、书籍、案例</small></summary><div class="v19-role-research-inner">'+research+articles+'<details><summary>教研方法与项目产出</summary><p>岗位真实招聘需求优先。以60分钟课堂小样验证专业原理、工具操作和产出；较长制作安排课外继续完成。</p><p><b>岗位实战项目：</b>'+esc(project?project.case+'｜'+project.summary:'以可测试的专项模型或原型建立交付作品证据。')+'</p><ul>'+sources.map(k=>{let s=v14Sources[k];return '<li><b>'+esc(s[0])+'</b> · '+esc(s[1])+(s[2]?' <a href="'+esc(s[2])+'" target="_blank" rel="noopener">阅读原文 ↗</a>':'')+'</li>'}).join('')+'</ul></details><details><summary>新书研读与岗位练习路径</summary><div class="resource-grid">'+books.slice(0,6).map(v7BookCard).join('')+'</div><a href="#resources/books-all/'+encodeURIComponent(t.name)+'">完整推荐书籍 ↗</a><div class="v18-course-games">'+games.slice(0,6).map(({g,reason})=>'<article class="card"><h4>'+esc(g.title)+'</h4><p>'+esc(reason)+'</p><a href="'+esc(g.url)+'" target="_blank" rel="noopener">直接案例资料 ↗</a></article>').join('')+'</div><a href="#resources/games-all/'+encodeURIComponent(t.name)+'">完整参考游戏 ↗</a></details></div></details>';
};
const v19CourseVersions=[
 ['V19.1','优化教研依据、课前/课后阅读及来源索引卡片的深色背景、文字对比度与链接可读性。'],
 ['V19','三引擎手册按研发功能归并，课程关联手册；岗位调研资料合并折叠，课程版本记录统一归档；扩展游戏类型和案例。','reports/genre-research-2026-12-04.json'],
 ['V18','新书研读与方法转化；扩展数值、关卡、系统、UI、原画等岗位课程与案例；书籍提供全文目检索。','reports/book-upgrade-2026-12-04.json'],
 ['V17','GDC官方频道归档与可追溯游戏参考案例。','reports/gdc-channel-2026-12-04.json'],
 ['V14','逐课时讲义重写、专业操作与课堂验证、项目产出与阅读来源。'],
 ['V13','以数值经济、成长、平衡、概率及数据模型重新深化数值策划课程。'],
 ['V11–12','双语专业术语、定义、案例、技术文档及课程页面阅读性改进。'],
 ['V10','研发文章、书籍图表定位、工具图例及课程研究索引。'],
 ['V9','系统策划专题与课外视频学习资料扩展。'],
 ['V8','按岗位参考课程公开大纲，细化逐课时工具功能、60分钟课堂与产出。'],
 ['V5–7','公共、方向基础、岗位专项、就业实战的路径及教研资料；增补工具文档与案例。']
];
const v19CoursesPrev=v5Courses;
v5Courses=function(){return v19CoursesPrev()+'<details class="block v19-course-history" id="course-update-history"><summary>课程中心 · 版本更新记录</summary><p>按版本整理课程相关的改动。当前页面展示已合并的教学内容，不需要在各岗位中逐版本浏览。</p><ol>'+v19CourseVersions.map(([v,d,url])=>'<li><b>'+esc(v)+'</b><p>'+esc(d)+(url?' <a href="'+esc(url)+'" target="_blank" rel="noopener">调研归档 ↗</a>':'')+'</p></li>').join('')+'</ol></details>'};

