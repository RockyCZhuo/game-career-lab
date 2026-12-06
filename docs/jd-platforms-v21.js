/* Third-party recruitment sources; official company evidence retains priority. */
const v21Platforms=[
 {id:'boss',name:'BOSS直聘',url:'https://www.zhipin.com/',category:'https://m.zhipin.com/zhaopin/6d41a8043b9aaf7e0nx72d27/',note:'调研公开岗位列表（关卡、系统、UI等）。单岗详情可能触发安全验证，本次保留能复核的列表职责及标题，归为C线索；不声称仍在招。'},
 {id:'zhaopin',name:'智联招聘',url:'https://www.zhaopin.com/',category:'https://www.zhaopin.com/jobdetail/CC443657520J40902998509.htm',note:'公开独立职位页含职责、任职条件和工作地点。注意企业直聘与人力资源/IT服务代招区别，详细摘要标B，当前开放状态需复核。'}
];
v15Platforms.push(...v21Platforms);
v15Platforms.find(p=>p.id==='liepin').note='补查客户端工程师、Cocos及游戏UI岗位；企业与猎头发布均为第三方证据。匿名客户不推断真实工作室，部分详情需登录或安全验证。';
const v21JDStart=v15Jobs.length;
const bossList='https://m.zhipin.com/zhaopin/6d41a8043b9aaf7e0nx72d27/',bossSystem='https://m.zhipin.com/zhaopin/ef1dfb4981a7599a1H152tu0/',bossUI='https://m.zhipin.com/zhaopin/8c342b1b04eff7db03x809u4FQ~~/';
const v21Boss=(company,role,ids,tier,years,city,url,desc,tools='原文未指定',detail='')=>{v15Add('boss',role,ids,tier,years,city,url,desc,'公开列表仅显示部分职责和经验/学历标签，详细任职要求需进入原招聘页核实。',tools,'原文未明确',{company,channel:'BOSS直聘',evidence:'C',status:'2026-12-04 核查官方平台公开索引；独立详情可能需安全验证。非企业官网、非完整JD，不确认当前可投。',basis:'依原标题/招聘索引标签；真实企业职级未知'});if(detail)v15Jobs.at(-1).platformDetail=detail};
v21Boss('蛮啾网络','资深关卡策划（地图生态）',[29,290],'资深','3–5年；本科（索引）','上海',bossList,'参与地图全局规划及生态设计，负责区域、POI和生态分布的规划；协调各组对齐世界观。','原文未指定','https://m.zhipin.com/job_detail/4a321ff48d973e861HN53du4EVVW.html');
v21Boss('友塔游戏','资深关卡策划（模板关卡）',[29,290],'资深','5–10年；本科（索引）','上海',bossList,'开展地图和关卡玩法制作；搭建包含地形、玩法逻辑、区域、物件与路径的模板，通过体验测试检查。','原文未指定','https://m.zhipin.com/job_detail/ee6f8deb8231b47903B82Nu8GFZS.html');
v21Boss('广州4399','关卡策划（PVP地图管线方向）',[29,161,535],'普通社招','3–5年；本科（索引）','广州',bossList,'建立PVP地图设计至美术交付的流程，覆盖需求、白盒、可玩灰盒、迭代、验收标准。','Block-out / 灰盒');
v21Boss('杭州炎魂网络','关卡策划实习生',[29,7,95],'实习','本科（索引）','杭州',bossList,'承担关卡、Boss与技能相关设计和表格配置；整理需求文档，并协调资源与实现进度。','表格配置');
v21Boss('心动','关卡策划（副本/Boss方向）',[29,7],'普通社招','3–5年；本科（索引）','上海',bossList,'设计PVE副本、Boss机制、场景机关，完成副本流程、技能规则与核心机制。');
v21Boss('欢乐动力','游戏关卡策划（白模配置）',[29,290],'普通社招','1–3年；大专（索引）','成都',bossList,'细化已确认白模、优化路径并配置交互与拾取物；搭建基本机关谜题及进行跨关卡移植。','白模、关卡配置','https://m.zhipin.com/job_detail/deb9d46cbba43a430nZy3N60GVtQ.html');
v21Boss('波克城市','游戏系统策划（系统与版本规划）',[51,95],'普通社招','1–3年；本科（索引）','上海',bossSystem,'规划产品系统并追踪实现，平衡商业化目标与体验；确定版本及开发优先级。');
v21Boss('盛和网络','游戏系统策划（功能文档）',[51,117],'普通社招','1–3年；学历不限（索引）','杭州',bossSystem,'承担系统及相关内容的设计，撰写需求及功能文档，与程序配合开发逻辑，并制作系统文案。');
v21Boss('大梦龙途文化传播','游戏界面动效设计师',[403,334,358],'普通社招','1–3年；本科（索引）','深圳',bossUI,'负责界面动效设计与实现，根据项目风格改善互动与动态表现；制作并导入动效资源到引擎。','相关动效工具和引擎（索引未具体列明）');
v15Add('liepin','资深 Unity 客户端工程师（猎头发布）',[455,467,468,469,453],'资深','猎头页面：2年以上 Unity 全职开发；本科','成都','https://www.liepin.com/a/75898425.shtml','客户端架构及核心模块开发；实现UI、战斗、剧情和交互，处理资源、性能、工具链、热更新与跨平台适配，沉淀规范并指导工程师。','Unity 全职开发经验；C#、Lua、面向对象、图形和渲染、数据结构、多线程及异步编程；沟通与独立解决复杂问题。','Unity3D、C#、Lua、Shader','原文未明确',{company:'猎头发布（东方鸿途成都；实际客户未披露）',channel:'猎聘',evidence:'B',date:'平台显示6月16日（未明确年份）',status:'第三方公开索引有职责及要求正文；直接详情可能受访问限制。发布方为猎头，实际客户未披露，非企业官网。',basis:'原标题资深；年限与标题均保留，不映射企业内部级别'});
v15Add('liepin','Cocos游戏客户端主程（平台列表）',[455,453],'普通社招','2年以上；本科（索引）','苏州相城区','https://www.liepin.com/zpcocosyxkhd4ve3/','平台公开分类列出该岗位标题及招聘主体；未取得职责。','详细任职要求未取得。','标题Cocos','原文未明确',{company:'苏州副本科技有限责任公司',channel:'猎聘',evidence:'C',status:'列表线索，页面检索时间与真实发布状态不同，是否承担人事管理待核对。',basis:'原标题主程，管理职责未确认，保留普通社招线索'});
v15Add('liepin','游戏UI重构（游戏美术多方向岗位，列表）',[403,139,425],'普通社招','1年以上；大专（索引）','上海','https://www.liepin.com/city-sh/zpyouxiuimeishu/','平台公开分类列出游戏UI重构职位；未取得具体工作职责。','详细任职要求未取得。','原文未指定','原文未明确',{company:'博彦科技',channel:'猎聘',evidence:'C',status:'公开列表的IT服务企业岗位，实际客户与用工方式需核实；不冒充游戏公司直接招聘。'});
const zhStatus='智联独立公开职位页可读取职责/要求；属于第三方平台，招聘主体及实时可投状态以原页和企业核验为准，不推断内部分级。';
const v21Z=(company,role,ids,tier,years,city,url,desc,req,tools,basis='原文工作经验与职位标题参考')=>v15Add('zhaopin',role,ids,tier,years,city,url,desc,req,tools,'原文未明确',{company,channel:'智联招聘',evidence:'B',status:zhStatus,basis});
v21Z('文思海辉金融','游戏策划（多岗位，战斗 / 系统方向）',[7,51,95],'普通社招','1–3年；正文1年以上，本科优先','上海','https://www.zhaopin.com/jobdetail/CC443657520J40902998509.htm','围绕核心战斗和系统模块设计、验收；参与技能、怪物AI与角色资源制作，推动跨职能实现，并根据玩家反馈和数据迭代。','有完整玩法或功能落地经验，可独立设计常规系统；熟悉战斗或数值及相关游戏类型，具备协作推进能力。UE编辑器及具体项目经历加分。','UE编辑器（加分）');
v21Z('石家庄呼噜猫网络科技有限公司','游戏策划（小游戏）',[7,51,117],'普通社招','公开页1–3年；具体任职条件请原页复核','石家庄','https://www.zhaopin.com/jobdetail/CCL1522635890J40861879011.htm','参与小游戏玩法和体验优化，撰写策划资料，协调美术和程序，结合测试及玩家数据修订。','公开正文列出游戏或内容创作经验、熟悉抖音小游戏的优先条件及协作和办公软件能力；页面更新可能变化。','办公软件');
v21Z('四川智服人力资源有限公司（客户：杭州互仲网络科技有限公司）','游戏测试工程师',[482,525],'普通社招','3–5年；专科及以上','北京','https://www.zhaopin.com/jobdetail/CC854626770J41027581402.htm','设计全流程测试策略、用例和文档，识别玩法和系统风险，跟进缺陷闭环，并改善测试覆盖和工具。','完整手游上线测试经验；软件测试、埋点与游戏逻辑分析、团队协作；掌握编程语言，自动化测试优先。','测试、埋点、编程','平台明确人力资源招聘方及客户，不能当成客户官网直聘');
v21Z('北京思普艾斯科技有限公司上海分公司','高级游戏测试工程师',[482],'高级','页面3–5年；正文2年以上；本科','北京','https://www.zhaopin.com/jobdetail/CCL1483726850J40839563114.htm','功能、可玩性及质量测试；制定计划、用例、报告及跟踪Bug，协作推动解决并提出设计缺失的优化建议。','游戏行业测试经验、了解测试流程，熟悉Git/SVN、Linux基础及敏捷；成功项目经验优先。','Git、SVN、Linux');
v21Z('东微电子ORIENTAL MATERIALS M（平台显示名）','AI游戏制作人',[5,51,534,535],'管理出口','5–10年；正文5年以上，至少2年制作人/主策或核心产品负责人经验','上海','https://www.zhaopin.com/jobdetail/CC810233050J40907454709.htm','规划游戏产品定位、核心玩法、版本路线和交互体验；推进生成角色、动态剧情及养成系统，组织原型验证、数据与迭代。','游戏或互动娱乐经验及制作人/主策/核心负责人经历；AI生成内容与游戏循环结合。其余详细要求以原页为准。','AI生成内容、多模态体验（原页方向）');
const v21Jobs=v15Jobs.slice(v21JDStart).map(j=>{j.researchVersion='V21';return j});careerSupplementV7.push(...v21Jobs);v7JobCache=null;
const v21Channels=['全部来源渠道','企业招聘官网','BOSS直聘','猎聘','智联招聘','58同城','高校就业平台','其他公开来源','V21 补充调研','V15 历史补充'];
const v21InitialJD=v15PrevJd;
v4Jd=function(){
 let html=v21InitialJD(),match=html.match(/<details class="company-directory" open><summary>[^<]*<\/summary>([\s\S]*?)<\/details>/);
 const portal=v15PortalPanel().replace(/^<details[^>]*><summary>[^<]*<\/summary>/,'').replace(/<\/details>$/,'').replace('新增第三方招聘平台','第三方招聘平台 · BOSS / 猎聘 / 智联 / 58').replace('新增官网 · 已取得具体岗位标题或详情','补充官网 · 有具体岗位样本');
 const marker='<h3>补充官网 · 有具体岗位样本</h3>',idx=portal.indexOf(marker),platform=idx>=0?portal.slice(0,idx):portal,extended=idx>=0?portal.slice(idx):'';const merged='<details class="block company-directory v15-portal-directory" open><summary>企业及招聘网站调研</summary>'+platform+'<details class="cc-jd-group"><summary>重点游戏企业招聘官网</summary>'+(match?match[1]:'')+'</details><details class="cc-jd-group"><summary>扩展企业官方招聘来源</summary>'+extended+'</details>'+'<p class="career-source">官方详细JD优先；第三方公开正文与仅显示标题/部分职责的索引分级标记。不展示招聘者个人资料；投递前核对企业身份与在招状态。<a href="reports/jd-platforms-v21-2026-12-04.json" target="_blank" rel="noopener">本次平台调研归档 ↗</a></p></details>';
 if(match)html=html.replace(match[0],merged);else html=html.replace('<h2>岗位证据检索</h2>',merged+'<h2>岗位证据检索</h2>');
 return html.replace('<div id="v4-jd-list"></div>','<div class="v15-filter-row"><label for="v15-jd-source">招聘来源渠道</label>'+choose('v15-jd-source',v21Channels)+'</div><div id="v4-jd-list"></div>')
};
const v21CardPrev=evidenceCard;
evidenceCard=function(j){let card=v21CardPrev(j);if(j.researchVersion==='V21')card=card.replace('</div><h3>','<span class="tag v15-new">V21 平台补充</span></div><h3>');if(j.platformDetail)card=card.replace('</article>',' · <a href="'+esc(j.platformDetail)+'" target="_blank" rel="noopener noreferrer">单岗入口（可能需验证）↗</a></article>');return card};
v4JDInit=function(){let js=researchJobs(),cs=['全部企业',...new Set(js.map(x=>x.company))],ts=['全部职级',...new Set(js.map(x=>x.tier))];function set(){let q=($('#v4-jd-search').value||'').toLowerCase().trim(),c=+$('#v4-jd-company').value||0,t=+$('#v4-jd-tier').value||0,e=+$('#v4-jd-evidence').value||0,s=+$('#v15-jd-source').value||0;let list=js.filter(j=>(!c||j.company===cs[c])&&(!t||j.tier===ts[t])&&(!e||(e===1&&detailedJob(j)&&['A','A2'].includes(j.evidence))||(e===2&&detailedJob(j)&&j.evidence==='B')||(e===3&&!detailedJob(j)))&&(!s||(s===8?j.researchVersion==='V21':s===9?j.researchVersion==='V15':v15Channel(j)===v21Channels[s]))&&(JSON.stringify(j)+' '+v15Channel(j)).toLowerCase().includes(q));dbList27('#v4-jd-list',list,rows=>'<p class="v15-results-count">'+list.length+' 条记录 · '+list.filter(detailedJob).length+' 条较详细职责/要求 · '+list.filter(j=>j.researchVersion==='V21').length+' 条V21平台补充</p><div class="evidence-grid">'+(list.length?rows.map(evidenceCard).join(''):'<p>当前条件无记录，请调整筛选条件。</p>')+'</div>')}['#v4-jd-search','#v4-jd-company','#v4-jd-tier','#v4-jd-evidence','#v15-jd-source'].forEach((s,i)=>$(s)[i?'onchange':'oninput']=set);set()};
const v21PrevReport=v7Report;v7Report=function(){return v21PrevReport()+'<section class="block"><div class="eyebrow">V21 · 2026-12-04</div><h2>公共基础课程与招聘平台补充</h2><p>补充BOSS直聘、猎聘及智联招聘的公开岗位样本，区分索引线索与正文；公共基础课采用24节可操作课程活动及原书方法转化。</p><a href="#classroom">公共基础互动教室 ↗</a> · <a href="reports/public-foundation-v21-2026-12-04.json" target="_blank" rel="noopener">课程教研归档 ↗</a> · <a href="reports/jd-platforms-v21-2026-12-04.json" target="_blank" rel="noopener">招聘平台调研归档 ↗</a></section>'};


