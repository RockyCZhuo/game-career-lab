/* V205: carry target role across navigation, and prefer references that address the actual lesson. */
function v205SyncNav(name){if(!name||!cV2.tracks.some(t=>t.name===name))return;document.querySelectorAll('#nav a').forEach(a=>{let base=(a.getAttribute('href')||'').split('/')[0];if(['#courses','#roles','#cra','#resources','#jd'].includes(base))a.href=base+'/'+encodeURIComponent(name)});document.querySelectorAll('.v203-start-grid a').forEach(a=>{let base=(a.getAttribute('href')||'').split('/')[0];if(['#courses','#cra','#jd'].includes(base))a.href=base+'/'+encodeURIComponent(name)})}
const v205AfterRender=v38EmbedAfterRender;
v38EmbedAfterRender=function(){v205AfterRender();if(!v38IsEmbed())v205SyncNav(v203LastRole())};
document.addEventListener('change',e=>{if(['v203-home-role','v5-course-role','cra-role','resource-role'].includes(e.target.id))v205SyncNav(v203LastRole())});
const v205Themes=[
 [/视口|Actor|场景搭建|白盒|角色尺度|场景设置|编辑器/,['白盒','灰盒','blockout','blockworld','关卡预制作','尺度','level design','actor']],
 [/剪影|体块|重心|轮廓|角色造型/,['剪影','形状','轮廓','比例','体块','character design','silhouette']],
 [/网格|拓扑|环线|UV|建模|纹素/,['建模','网格','拓扑','UV','geometry','mesh','纹素']],
 [/动画|关键帧|曲线|姿势|骨骼|绑定|FK|IK/i,['动画','运动','关键帧','骨骼','绑定','animation','rigging']],
 [/材质|法线|渲染|Shader|光照|灯光|曝光/i,['渲染','光照','材质','法线','lighting','rendering','shader']],
 [/粒子|特效|预警|发射器/,['粒子','特效','visual effects','particle','vfx']],
 [/玩家交互|核心循环|资源|经济|库存|反馈|规则/,['系统','反馈','循环','规则','经济','system','economy','feedback']],
 [/数值|Excel|概率|属性|伤害|成长/i,['数值','概率','经济','平衡','表格','Excel','成长','balance']],
 [/关卡|路径|空间|动线|地标|回环|遭遇/,['关卡','空间','路径','导航','地图','level design','level']],
 [/变量|控制流|项目工程|函数|编译|数据类型|脚本|容器|对象/,['C++','C#','编程','变量','控制流','函数','算法','programming']],
 [/镜头|分镜|视角|构图|叙事|对白|角色动机/,['镜头','分镜','叙事','剧情','构图','narrative','cinematic']],
 [/界面|UI|交互|导航|原型|布局/i,['界面','交互','原型','UI','用户体验','interface','usability']],
 [/缺陷|用例|验证|测试|回归|质量/,['测试','试玩','缺陷','质量','迭代','test','playtest']],
 [/排期|工作包|里程碑|风险|估算|交付|协作/,['制作流程','进度','风险','里程碑','项目管理','协作','production']],
 [/埋点|数据表|SQL|漏斗|留存|统计|指标/i,['数据分析','SQL','埋点','漏斗','留存','统计','analytics']],
 [/音效|音频|录制|声音|混音|音乐/,['音频','声音','音效','混音','audio','sound','music']],
 [/发行|运营|渠道|市场|用户分层/,['运营','发行','渠道','用户','marketing','publishing']]
];
const v205OldResourceSelect=cra31SelectResources;
cra31SelectResources=function(t,i,v,lesson){let result=v205OldResourceSelect(t,i,v,lesson),topic=v205Themes.find(([rx])=>rx.test(lesson?.theme||''));if(!topic)return result;let words=topic[1],hit=text=>words.reduce((n,w)=>n+(String(text||'').toLowerCase().includes(w.toLowerCase())?1:0),0),books=v18BooksForRole(t.name),rankBook=b=>3*hit(b.title)+5*hit(b.loc)+2*hit(b.focus)+(v<=1&&b.level==='入门'?2:0),rankVideo=r=>5*hit(r.title)+3*hit(r.focus)+hit(r.practice)+(v<=1&&r.level==='入门'?1:0),video=learningResources.filter(r=>r.roles.includes(t.name)&&['gmtk','gdc','vault','sakurai'].includes(r.kind)&&r.url.startsWith('https')&&rankVideo(r)>2).sort((a,b)=>rankVideo(b)-rankVideo(a))[0];let b=books.filter(b=>rankBook(b)>2).sort((a,b)=>rankBook(b)-rankBook(a))[0];if(b){let loc=(b.loc||'').split(/[；;]/).map(s=>s.trim()).filter(Boolean),selected=loc.filter(x=>hit(x)>0).sort((a,b)=>hit(b)-hit(a)).slice(0,2);result.book={...b,loc:selected.length?selected.join('；'):(b.loc||b.focus)}}
 result.video=video||null;if(/Actor|视口|场景搭建/.test(lesson?.theme||'')){let chosen=books.find(b=>/Michael Salmond/.test(b.author));if(chosen)result.book={...chosen,loc:'Ch.1预制作；Ch.3约束/流动/目标'};}return result};
const v205ResourceCard=cra31PlanCard;
cra31PlanCard=function(t,p){let h=v205ResourceCard(t,p);if(!p.video)h=h.replace('<p>若无法播放 YouTube','<p>本课暂无足够贴合的单条视频推荐，先使用课程内参考资料或官方手册。</p><p>若无法播放 YouTube');if(p.i===1&&p.lessons[0]){let l=p.lessons[0],ms=v38Modules(t,l.stage),m=ms[l.mi],it=m?.items[l.li],stage=v38StageKeys[l.stage]||'就业实战',topics=it?v19EngineTopicsFor(it,m,t,stage):[];if(/Actor|视口|场景搭建/.test(l.theme)){let workspace=v19EngineTopics.find(x=>x.id==='workspace');if(workspace&&!topics.some(x=>x.id==='workspace'))topics.unshift(workspace)}if(topics.length){let block='<details class="v203-resource-fold"><summary>对应工具官方手册</summary>'+topics.slice(0,2).map(x=>'<h4>'+esc(x.title)+'</h4><ul>'+x.engines.flat().slice(0,6).map(d=>'<li><a href="'+esc(d.url)+'" target="_blank" rel="noopener noreferrer">'+esc(d.engine+' · '+d.title)+' ↗</a></li>').join('')+'</ul>').join('')+'</details>';h=h.replace('<p class="cra31-checkpoint">',block+'<p class="cra31-checkpoint">')}}return h};
