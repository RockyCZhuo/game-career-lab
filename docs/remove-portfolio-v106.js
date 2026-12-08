/* V106: retire browser portfolio collection for all tracks; keep independent coursework and mock exercises. */
const gcl106DashboardBase=gclDashboard;
gclDashboard=function(t){return gcl106DashboardBase(t).replace(/<button[^>]*id="gcl47-open"[^>]*>[^<]*<\/button>/,'')};
gcl47OpenProject=function(t){if(t&&gcl105HasFlow(t))location.hash=gcl104FlowHref(t)};
gcl47MountTask=function(){};
gcl47ContextHtml=function(){return ''};
gcl48ProjectBoard=function(){return ''};
gcl45ProjectHtml=gcl47ProjectHtmlBase;
gcl51PriorHtml=function(x){return x.previous?'<p>前置学习：<a href="'+esc(x.prevHref)+'">'+esc(x.previous.theme)+' ↗</a>。如果没有前课源件，请按本课起始材料练习。</p>':'<p>从本课的起始材料开始，成果请在自己的电脑保存。</p>'};
const gcl106BriefBase=gcl51TaskBrief;
gcl51TaskBrief=function(x){return gcl106BriefBase(x).replace('。将成果登记到作品项目。','。在本地保存本课练习材料。')};
const gcl106LinksBase=gcl51PracticeLinks;
gcl51PracticeLinks=function(x){const n=x.s===0?x.mi*4+x.li+1:0;return n===21||n===22?'<a class="secondary" href="'+esc(gcl104FlowHref(x.t))+'">查看本岗位实操流程 →</a>':gcl106LinksBase(x)};
const gcl106CurrentBase=v40CurrentHtml;
v40CurrentHtml=function(it,m,t,s,mi,li){let r=gcl106CurrentBase(it,m,t,s,mi,li);r.html=r.html.replace(/<section class="gcl-workflow">[\s\S]*?<\/section>/g,'');return r};
const gcl106MountBase=v40MountLecture;
v40MountLecture=function(main,t,s,mi,li,lab=''){const lesson=gcl106MountBase(main,t,s,mi,li,lab);lesson.querySelectorAll('.gcl47-context,.gcl47-artifact-panel,.gcl48-portfolio,[data-gcl47-project-open],[data-gcl51-open-project]').forEach(e=>e.remove());return lesson};
