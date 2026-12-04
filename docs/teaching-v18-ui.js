/* V18 lesson integration: augment the actual 60-minute plan, not just append a book title. */
const v18PlanPrev=v8Plan;
function v18Context(it,m,t,stage){
 const i=m.items.indexOf(it);if(i<0)return null;
 if(stage==='就业实战'){const x=v18ProjectUpgrade[t.name];if(!x)return null;
 const phase=v14ProjectPhases[m.name]||(m.name.match(/命题|规划|范围/)?'planning':m.name.match(/预验证|原型|模型/)?'prototype':m.name.match(/测试|复盘|监控/)?'tests':m.name.match(/作品|交付|答辩/)?'portfolio':'core');
 // The existing v14 project plan remains the task-specific backbone. Add a focused book-derived method once per project module.
 if(i!==0)return null;
 const phaseIndex=phase==='planning'||phase==='prototype'?1:phase==='tests'||phase==='core'||phase==='extra'?2:3;
 return{keys:x[0].split('+'),loc:'按下列书目定位，结合本项目阶段',principle:x[phaseIndex],operation:x[phaseIndex],check:'在本阶段已有交付物中标明相应证据、失败条件与修订，不另加课时或大型产出。'};
 }
 const scope=stage==='公共基础'?'公共基础':stage==='专业基础'?t.group:t.name,entry=v18LessonMap.get(scope+'|'+m.name);
 if(!entry)return null;return{keys:entry.keys,loc:entry.loc,principle:entry.principle,...entry.tasks[i]};
}
v8Plan=function(it,m,t,stage){
 const p=v18PlanPrev(it,m,t,stage),ctx=v18Context(it,m,t,stage);
 if(!ctx)return p;
 const fix=ctx.operation,check=ctx.check;
 if(stage==='就业实战'){
  p.intro+=' 新书方法用于本项目阶段：'+ctx.principle+'。';
  p.agenda[1].body+=' 阶段补充演示：'+fix+'。';
  p.agenda[2].body+=' 将该方法落实进入本课原有项目产物，不另做完整案例。';
 }else{
  p.intro+=' 结合新书研读：'+ctx.principle+'。本课验证任务：'+fix+'。';
  p.agenda[0].body+=' 对照新书方法：'+ctx.principle+'。';
  p.agenda[1].body+=' 教师追加示范：'+fix+'。';
  p.agenda[2].body+=' 学生将该操作落实至本课已有产出，保留对照、原始证据及异常。';
 }
 p.agenda[3].body+=' 新增检查：'+check+'。';
 p.evidence=p.evidence.replace(/[。；]+$/,'')+'；新书方法证据：'+fix+'。';
 p.criterion=p.criterion.replace(/[。；]+$/,'')+'；'+check+'。';
 p.v18=ctx;return p;
};
const v18LessonPrev=v8LessonHtml;
v8LessonHtml=function(it,m,t,stage){const p=v8Plan(it,m,t,stage),base=v18LessonPrev(it,m,t,stage);if(!p.v18)return base;const c=p.v18;return base+'<aside class="v18-reading-note"><div class="eyebrow">V18 · 新书方法转化</div><b>本课强化方法与阅读定位</b><p>'+esc(c.loc)+'</p><ul>'+c.keys.map(k=>'<li><strong>'+esc(v18Books[k].title)+'</strong><small> · '+esc(v18Books[k].author)+'</small></li>').join('')+'</ul><p><b>课堂验证：</b>'+esc(c.operation)+'</p><p><b>新验收：</b>'+esc(c.check)+'</p><small>原书定位供课前/课后自学；课堂只做60分钟内可完成的小样，教学案例与素材为原创或合法引用。</small></aside>'};
const v18CourseResearchPrev=v8CourseResearchPanel;
v8CourseResearchPanel=function(t){const base=v18CourseResearchPrev(t),books=v18BooksForRole(t.name),games=(gameRoleMap[t.name]||[]).map(([id,reason])=>({g:gameDatabase[id],reason})),mods=t.modules.filter(m=>v18LessonMap.has(t.name+'|'+m.name));if(!books.length)return base;return base+'<section class="block v18-role-research"><div class="eyebrow">V18 · NEW BOOKS AND CASES</div><h3>新书研读与岗位练习路径</h3><p>岗位当前需求与课程原有目标、60分钟分配不变；'+mods.length+'组专项模块融入新书方法，实战阶段以实际交付和测试验收转化。建议按顺序掌握基础和作品方向后精读进阶章节。</p><p><a href="reports/book-upgrade-2026-12-04.json" target="_blank" rel="noopener">查看本次教研更新记录 ↗</a></p><details><summary>本岗推荐书籍与章节</summary><div class="resource-grid">'+books.slice(0,6).map(v7BookCard).join('')+'</div><a class="btn btn-secondary" href="#resources/books-all/'+encodeURIComponent(t.name)+'">进入完整书籍检索 ↗</a></details><details><summary>本岗可参考游戏及对应能力</summary><div class="v18-course-games">'+games.slice(0,6).map(({g,reason})=>'<article class="card"><h4>'+esc(g.title)+'</h4><p>'+esc(reason)+'</p><p class="career-source">'+esc(g.type)+'</p><a href="'+esc(g.url)+'" target="_blank" rel="noopener">直接案例资料 ↗</a></article>').join('')+'</div><a class="btn btn-secondary" href="#resources/games-all/'+encodeURIComponent(t.name)+'">进入完整游戏案例库 ↗</a></details></section>'};
const v18VisualPrev=v6VisualIndex;
v6VisualIndex=function(){return '<section class="block v14-research-panel"><h2>V18 新书籍阅读索引</h2><p>15种书目（重复版本已去重，Sellers原已有条目更新）。公开网站不托管用户的PDF、EPUB或扫描配图；方法及原书位置供学生合法阅读并进行原创验证。</p><details><summary>展开新书阅读定位</summary><div class="v14-source-grid">'+Object.values(v18Books).map(b=>'<article class="v14-teaching-source"><b>'+esc(b.title)+'</b><p>'+esc(b.author)+' · '+esc(b.loc)+'</p><p>'+esc(b.focus)+'</p></article>').join('')+'</div></details><p><a class="btn btn-secondary" href="#resources/books-all">检索全部推荐书籍 ↗</a> <a class="btn btn-secondary" href="#resources/games-all">检索游戏案例 ↗</a></p></section>'+v18VisualPrev()};
