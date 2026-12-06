/* V31: employer-owned recruiting directory, with explicit evidence boundaries. */
const v31HistoricalDiscovery='https://www.taptap.cn/moment/595113797958500853';
const v31EmployerRows=[
 ['哔哩哔哩游戏','中国大陆 · 上海','https://jobs.bilibili.com/social/positions','https://jobs.bilibili.com/campus','入口','集团招聘入口已识别；在其中筛选游戏相关业务。动态岗位未取得。','Bilibili'],
 ['快手游戏','中国大陆 · 北京/杭州/上海/广州','https://sogame.kuaishou.com/gamewebsite/kwaiGames/join','https://campus.kuaishou.cn/','岗位','官方页面明确列出系统、战斗、关卡、数值、文案、测试、UE客户端、TA、场景编辑、游戏音频等岗位标题。具体条件仍需查职位。','Kwai Games'],
 ['游卡网络','中国大陆 · 杭州','https://app.mokahr.com/social-recruitment/yokagames/41939#/','https://campus.yokaverse.com/','入口','官方校招页面题名已核对；社招原链接来自行业招聘索引，岗位详情未取得。','Yoka Games'],
 ['疯狂游戏','中国大陆 · 北京','https://official-website.hortorgames.com/#/web/list?recruitTp=social','https://official-website.hortorgames.com/#/web/list','入口','官方招聘站点可识别，动态列表未取得。','Hortor Games'],
 ['英雄游戏','中国大陆 · 北京等','https://www.hero.com/p/join.html','https://careers.hero.com/campus-recruitment/yingxionghr/65922#/','岗位','官方校招索引公开2027届场景原画、角色原画、文案与UE特效、动作、概念设计实习等职责摘要。','Hero Games','https://herogames.jobs.feishu.cn/'],
 ['冰川网络','中国大陆 · 深圳','https://bingchuan1.zhiye.com/social/jobs','https://bingchuan1.zhiye.com/campus/jobs','入口','企业招聘系统已识别，具体职位动态渲染未取得。','Glacier Network'],
 ['深蓝互动','中国大陆 · 广州','https://app.mokahr.com/apply/blueinteractive/38433','https://app.mokahr.com/campus_apply/blueinteractive/38434#/','入口','社会招聘系统名称由公开索引核对；另有公司官网。','Bluepoch','https://www.bluepoch.com/'],
 ['中手游','中国大陆 · 深圳/北京/上海等','https://www.cmge.com/cn/join','','入口','官网列出技术、产品、运营、市场、设计、项目等招聘职能，并直达企业招聘系统。','CMGE'],
 ['悠星网络','中国大陆 · 上海','https://app.mokahr.com/apply/yostar/26843#/','','待复核','企业官网已识别；社招链接来源为历史行业索引，本轮未取得该招聘正文。','Yostar','https://www.yostar.cn/'],
 ['星辉游戏','中国大陆 · 广州','https://app.mokahr.com/social-recruitment/rastar/96228#/jobs','https://app.mokahr.com/campus-recruitment/rastar/96229#/jobs','入口','星辉游戏官网公开招聘入口；企业招聘系统正文未取得。','Rastar Game','https://www.teamtopgame.com/'],
 ['梦加网络','中国大陆 · 厦门','https://app.mokahr.com/apply/mengjia/5941#/','https://app.mokahr.com/campus_apply/mengjia/5942#/','待复核','历史社招/校招入口由行业索引发现，本轮未取得详情；勿据此确认在招。','Mengjia'],
 ['网龙网络','中国大陆 · 福州','https://nd.zhiye.com/social/jobs','https://nd.zhiye.com/campus/jobs','待复核','企业招聘系统源自历史招聘索引，动态页面本轮未读取。','NetDragon','https://ejob.dhu.edu.cn/upload/20240902/3a0a358a249e48efa3141fab7c7c2b4e.pdf'],
 ['友塔游戏','中国大陆 · 上海','https://www.yotta-hr.com/zh/social','https://www.yotta-hr.com/zh/campus','入口','企业招聘官网直接可识别社会及校园招聘入口；具体在招列表需在动态页核对。','Yotta Games'],
 ['紫龙游戏','中国大陆 · 北京/上海','https://www.zlongame.com/html/contact.html','https://app.mokahr.com/campus_apply/zlongame/6103#/','入口','公司站点有人才招聘及研发、技术、设计、运营等栏目；本轮未取得具体岗位。','Zlongame'],
 ['银之心 SGRA','中国大陆 · 广州','https://app-tc.mokahr.com/social-recruitment/sgra/20016#/','https://app-tc.mokahr.com/campus-recruitment/sgra/20017#/','待复核','历史企业招聘入口线索，本轮未取得岗位正文。','SGRA'],
 ['电魂网络','中国大陆 · 杭州','https://www.dianhun.cn/','https://app.mokahr.com/campus-recruitment/dianhun/55953#/','入口','官网加入我们明确有社会与校园招聘；公司2025年度公开报告亦说明入口。','Dianhun'],
 ['点触科技','中国大陆 · 厦门/广州','https://zhaopin.dianchu.com/RecruitmentSocial','https://app.mokahr.com/campus-recruitment/dianchu/144217','入口','校招系统公司名称已由公开索引确认，社会招聘旧入口待复核。','Dianchu'],
 ['君海网络','中国大陆 · 广州','https://jhzp.zhiye.com/','https://jhzp.zhiye.com/campus','入口','企业招聘门户及公司官网可识别。未取得具体岗位正文。','Junhai','https://www.ijunhai.com/'],
 ['勇仕网络','中国大陆 · 厦门','https://app.mokahr.com/social-recruitment/ys4fun/45635#/','https://app.mokahr.com/campus-recruitment/ys4fun/45636/','入口','企业独立校招源可识别，社招详情未取得。','YS4FUN','https://www.ys4fun.com/about/'],
 ['极致游戏','中国大陆 · 厦门/成都','https://us.jzyx.com/job/society.html','https://jzyxgames.jobs.feishu.cn/campus','岗位','官方校招列表公开27届用户研究管培生、游戏策划、产品管培生等方向及部分职责。','JZYX','https://www.jzyx.com/'],
 ['乐府互娱','中国大陆 · 上海','https://app.mokahr.com/apply/lovegames/21946#/home','https://app.mokahr.com/campus_apply/lovegames/21947#/home','待复核','历史企业招聘入口线索；本轮未取得动态职位。','LoveGames'],
 ['番糖游戏','中国大陆 · 上海','https://jobs.fantanggame.com/','https://join.fantanggame.com/','入口','招聘子域打开但动态职位未返回，待具体岗位复核。','Fantang Games'],
 ['麦吉太文','中国大陆 · 北京','https://jobs.magictavern.com/apply/tavern/39917/#/','https://campus.magictavern.com/','待复核','公司网站及高校2027届招聘通知可查；旧社招/校招系统本轮正文未取得。','Magic Tavern','https://www.magictavern.net/'],
 ['乐元素','中国大陆 · 北京/上海','https://app.mokahr.com/apply/leyuansu/2358#/','https://app.mokahr.com/campus_apply/leyuansu/2357#/','待复核','公司官网、历史招聘索引及公开校招线索；未取得当前岗位正文。','Happy Elements','https://leyuansu.com/cn/concatus'],
 ['掌趣科技','中国大陆 · 北京/广州','https://app.mokahr.com/social-recruitment/ourpalm/45614#/','https://app.mokahr.com/campus-recruitment/ourpalm/43628#/','待复核','历史企业招聘系统入口，本轮未取得动态列表。','Ourpalm'],
 ['乐狗游戏','中国大陆 · 成都','https://app.mokahr.com/apply/legougames/6162#/','https://app.mokahr.com/campus_apply/legougames/6163#/','待复核','公司官网和历史招聘系统可溯源，本轮动态招聘正文未取得。','Legou Games','https://www.legougames.com/'],
 ['智明星通','中国大陆 · 北京','https://elex-work.jobs.feishu.cn/campus','https://elex-work.jobs.feishu.cn/campus','入口','企业官方校招子域名称已识别，避免使用历史文章误指乐狗的社招链接。','Elex'],
 ['柠檬微趣','中国大陆 · 北京','https://app.mokahr.com/apply/microfunhr/36715#/','https://app.mokahr.com/apply/microfunhr/75944','入口','校招系统名称由公开索引核对；社会招聘历史入口需再核。','Microfun'],
 ['青瓷游戏','中国大陆 · 厦门','https://www.qcplay.com/','','入口','游戏公司官方网站有招聘导航，具体职位未读取。','Qingci Games'],
 ['奥飞游戏','中国大陆 · 广州','https://www.15166.com/hr/','','入口','官方招聘页面有校招和社招导航，未取得当前职位职责。','Aofei Games'],
 ['乐牛游戏','中国大陆 · 广州','https://www.leniu.com/','https://campus.leniu.com/','入口','官方校园招聘站及公司站已识别；具体当前职位按官网核对。','Leniu'],
 ['百奥家庭互动','中国大陆 · 广州','https://www.baioo.com.hk/','https://app.mokahr.com/campus_apply/aobi/25016','入口','企业官网及独立校招系统名称可核对，当前职务未读取。','BAIOO'],
 ['飞鱼科技','中国大陆 · 厦门','https://feiyu.com/','','待复核','公司官网已由公开索引识别；招聘具体入口及职位需复核。','Feiyu'],
 ['Nintendo 任天堂','国际 · 日本/北美','https://careers.nintendo.com/','','入口','北美官网提供公司及各研发工作室的统一职位入口，未取得具体正文。','Nintendo'],
 ['Sony Interactive Entertainment 索尼互动娱乐','国际 · 全球','https://careers.playstation.com/','','入口','PlayStation 官方招聘页说明设计、编剧、动画、软件、QA、音频及相关工作室入口。','SIE PlayStation'],
 ['Remedy Entertainment','国际 · 芬兰/瑞典','https://www.remedygames.com/careers','','入口','官方职业页面有开放岗位及工作室说明，动态职位未取得。','Remedy'],
 ['IO Interactive','国际 · 丹麦/瑞典/西班牙/英国','https://ioi.dk/careers','','入口','官网职位区域支持地点、团队、项目过滤；公开页面展示 HITMAN 等项目及研发职能。','IOI'],
 ['Valve','国际 · 美国','https://www.valvesoftware.com/en/','','岗位','官方招聘方向包含关卡、角色、环境、动画、特效、声音、软件；官网明确多数为长期求才而非特定空缺。','V社'],
 ['Supercell','国际 · 芬兰/英国等','https://supercell.com/en/careers/','','岗位','官网展示 Senior Game Programmer（Hay Day）、AI/ML Engineer 与 Marketing Tech Lead。','Supercell'],
 ['Larian Studios 拉瑞安','国际 · 欧洲/加拿大/马来西亚等','https://larian.com/careers/','','岗位','官方招聘板可见 Level Designer、Junior Engine Programmer、QA相关职能、Lead Sound Designer 和多类公开投递。','Larian','https://jobs.lever.co/larian/'],
 ['FromSoftware','国际 · 日本','https://careers.fromsoftware.jp/en/openpositions.html','','岗位','英文官网明确列 Concept Artist 与 Environment Concept Artist；职位详细要求可读。','From Software FS'],
 ['Capcom 卡普空','国际 · 日本','https://www.capcom.co.jp/recruit/','','待复核','企业招聘站点由公开搜索索引确认，本轮无法直接读取官网正文。','Capcom'],
 ['Square Enix 史克威尔艾尼克斯','国际 · 日本','https://web.jp.square-enix.com/recruit/career/','https://web.jp.square-enix.com/recruit/fresh/recruitment/','入口','官方社招目录覆盖游戏研发、设计、程序、CG、音频、R&D、制作。','Square Enix'],
 ['Bandai Namco Entertainment 万代南梦宫','国际 · 日本/美国','https://www.bandainamcoent.co.jp/job/','','入口','官方招聘明确校园及经验者入口；另有美国独立招聘页面。','Bandai Namco','https://www.bandainamcoent.com/careers'],
 ['SEGA 世嘉','国际 · 日本/英国','https://sega.co.jp/en/recruit/jobs/','https://sega.co.jp/en/recruit/jobs/','岗位','官方新卒职业说明包含策划、程序、美术、音频、发行及技术方向，区分职业说明和具体职位空缺。','Sega'],
 ['Cygames','国际 · 日本','https://recruit.cygames.co.jp/','https://fresh.cygames.co.jp/recruit/guideline/','入口','官网经验者招聘和新卒入口；招聘公告可见，具体详情应逐条核查。','Cygames'],
 ['Konami 科乐美','国际 · 日本/美国','https://www.konami.com/jobs/en/index.html','','入口','集团招聘页及 Digital Entertainment 招聘入口。','KONAMI','https://www.konami.com/games/us/en/jobs/'],
 ['Game Freak','国际 · 日本','https://www.gamefreak.co.jp/recruit/index/','https://www.gamefreak.co.jp/recruit/new/','入口','官方有新卒、经验者申请和研发岗位介绍。','GameFreak'],
 ['Nexon','国际 · 韩国/全球','https://careers.nexon.com/','','入口','韩文招聘门户题名确认，全球官网提供职业入口；本轮具体列表未读取。','Nexon','https://www.nexon.com/main/en/corporate/careers'],
 ['Pearl Abyss 珍艾碧丝','国际 · 韩国','https://www.pearlabyss.com/en-US/Company/Careers/Intro','','入口','官方职业门户可读，另有具体游戏翻译职位页；本轮仅作为官方入口。','Pearl Abyss'],
 ['NCSOFT','国际 · 韩国','https://careers.ncsoft.com/','','入口','官方招聘门户可访问，具体岗位需逐个核查。','NCSoft'],
 ['Behaviour Interactive','国际 · 加拿大等','https://www.bhvr.com/jobs/','','入口','企业官网有职位查询入口及招聘流程。','BHVR'],
 ['Digital Extremes','国际 · 加拿大','https://www.digitalextremes.com/careers/list','','岗位','官方招聘板列 Warframe Concept Artist、Senior Data Ops and Services Programmer 等。','Digital Extremes','https://job-boards.greenhouse.io/digitalextremes'],
 ['Warner Bros. Games 华纳游戏','国际 · 美国/全球','https://careers.wbd.com/global/en/warner-bros-games','','入口','集团游戏招聘专页，按工作室及岗位进一步查找。','WBGames'],
 ['Bethesda Game Studios','国际 · 美国/加拿大','https://careers.zenimax.com/us/en/bethesda-game-studios','','入口','ZeniMax官方职业板的 Bethesda Game Studios 专页已核对。','Bethesda'],
 ['Paradox Interactive','国际 · 瑞典/欧洲','https://career.paradoxplaza.com/','','岗位','列出 Europa Universalis V 的2D/UI、技术负责人，以及 Triumph Studios 2027上半年 QA/2D美术实习等。','Paradox'],
 ['Techland','国际 · 波兰','https://techland.net/company/careers','','入口','公司招聘页和开放岗位入口已识别，未取得具体职位。','Techland'],
 ['Electronic Arts 艺电','国际 · 全球','https://www.ea.com/careers','','入口','公司官方招聘总入口；动态岗位必须从原页确认。','EA'],
 ['Koei Tecmo 光荣特库摩','国际 · 日本','https://www.koeitecmo.co.jp/recruit/','','入口','官网明确新卒与经验者入口及程序、CG、游戏研发流程介绍。','Koei Tecmo'],
 ['Miniclip','国际 · 欧洲','https://www.miniclip.com/careers','','入口','公司职业入口可识别，具体职位未取得。','Miniclip'],
 ['Rovio','国际 · 芬兰/欧洲','https://www.rovio.com/careers/','','入口','官方招聘页公开职位入口及团队介绍。','Rovio'],
 ['Crytek','国际 · 德国/土耳其','https://www.crytek.com/career','','岗位','官方列表可见 Hunt: Showdown 的系统性能工程负责人、研发管理以及社区运营等。','Crytek']
];
/* Employer title samples are treated as list evidence, never invented job descriptions. */
const v31TitleSampleGroups=[
 ['快手游戏','https://sogame.kuaishou.com/gamewebsite/kwaiGames/join','中国大陆（官网列北京/杭州/上海/广州）',[
 ['系统策划（PVP方向）',[51]],['文案策划',[117]],['客户端开发工程师',[455]],['游戏服务器开发',[474]],['UE客户端开发工程师',[455,462]],['3D动画编导',[490,334]],['3D动作设计师',[334]],['关卡策划',[29]],['数值策划',[95]],['战斗策划',[7]],['技术美术工程师',[425]],['UE客户端性能优化工程师',[467]],['游戏测试工程师',[482]],['3D角色制作设计师',[267]],['3D特效设计师',[358]],['场景编辑（UE5）',[290]],['场景制作',[246]],['角色原画',[200]],['界面美术设计师（GUI）',[403]],['音乐设计师',[485]],['3D影视动画师',[494]],['游戏项目管理',[535]],['场景原画',[221]],['游戏音效师',[486]],['游戏营销策划',[510,498]]
 ]],
 ['Supercell','https://supercell.com/en/careers/','Helsinki / London',[
 ['Senior Game Programmer, Hay Day',[455],'高级'],['Marketing Tech Lead',[510,453],'普通社招']]],
 ['Larian Studios 拉瑞安','https://jobs.lever.co/larian/','原条目所示工作室',[
 ['Level Designer',[29],'普通社招','Guildford'],['Junior Engine Programmer',[462],'初级','Kuala Lumpur'],['Engine Programming Internship',[462],'实习','Kuala Lumpur / Barcelona'],['Lead Engine Programmer',[462,453],'管理出口','Warsaw / Quebec'],['Senior Engine Programmer',[462],'高级','Quebec'],['Junior Graphics Programmer',[464],'初级','Barcelona'],['Lead Sound Designer',[486],'管理出口','Guildford'],['Tech Audio Designer',[486,425],'普通社招','Quebec'],['Gameplay Programmer',[455],'普通社招','Warsaw / Guildford'],['Lighting Artist – Open Application',[380],'普通社招','各工作室'],['Technical Animator or Rigger – Open Application',[312,334],'普通社招','各工作室'],['VFX Artist – Open Application',[358],'普通社招','各工作室'],['Combat Designer – Open Application',[7],'普通社招','各工作室'],['Systems Designer – Open Application',[51],'普通社招','各工作室'],['UI/UX Designer – Open Application',[403,139],'普通社招','各工作室']
 ]],
 ['Digital Extremes','https://job-boards.greenhouse.io/digitalextremes','London, Ontario / 部分远程',[
 ['Senior Data Ops and Services Programmer',[476,525],'高级'],['Product Marketing Manager (Strategist)',[510,501],'普通社招']]],
 ['Paradox Interactive','https://career.paradoxplaza.com/','欧洲工作室',[
 ['2D/UI Artist - Europa Universalis V',[403,196],'普通社招','Sitges, Spain'],['Managing Tech Lead - Europa Universalis V',[453],'管理出口','Sitges, Spain'],['2D Art internship - 1st half 2027',[196],'实习','Delft, Netherlands'],['3D Artist',[244],'普通社招','Tampere, Finland']]],
 ['Crytek','https://www.crytek.com/career','德国/土耳其',[
 ['Senior Development Manager',[535],'高级','Istanbul / Frankfurt'],['Development Director',[534,535],'管理出口','Frankfurt'],['Lead Systems & Performance Engineer',[462,467,453],'管理出口','Frankfurt'],['Community Manager',[498,502],'普通社招','Frankfurt']
 ]]
];
const v31DetailSamples=[
 ['Valve','Level Designer',[29,290,161],'普通社招','无固定年限（长期求才）','Bellevue, WA, USA','https://www.valvesoftware.com/en/jobs?job_id=9','协作规划游玩体验，搭建三维场景，用脚本实现玩法与叙事，并以反馈修改设计。','侧重关卡工具使用、发布产品和反馈迭代经验；未设统一学历或年限。','三维设计工具、脚本','近期完成的关卡或环境案例','官网明确不以填补某个具体岗位为目的，长期求才，不认定存在某一空缺。'],
 ['Valve','3D Character Artist',[267],'普通社招','无固定年限（长期求才）','Bellevue, WA, USA','https://www.valvesoftware.com/en/jobs?job_id=2','完成高模雕刻、游戏低模、PBR贴图；与角色原画和动画同事配合，保证角色能够可信地运动。','高水平有机体和硬表面建模，多风格角色设计、人体结构以及清晰个人贡献；传统美术加分。','ZBrush、Mudbox、3DCoat、PBR流程','相关专业作品集，不接受学生作品集','长期求才；该条不是面向应届学生的实习岗位。'],
 ['FromSoftware','Concept Artist',[200,221,196],'普通社招','大学/研究生毕业证明，或艺术设计相关经历10年（含相关学习）','东京','https://careers.fromsoftware.jp/en/concept_artist.html','根据项目主题设计人物、场景及物件的二维概念；根据领域能力可参与分镜及视频编辑。','具备概念美术经验，能够表达场景并围绕核心设计构建世界；官网另说明英/日语沟通及东京工作要求。','二维绘图与设计工具（提交作品工具说明）','简历、作品集，附所用工具与适配工作室的代表作品','英文本次核查时明确列出；官网页面说明不接受实习申请。'],
 ['Paradox Interactive','QA internship - 1st half 2027',[482],'实习','在读；至少5个月','Triumph Studios · Delft, Netherlands','https://career.paradoxplaza.com/jobs/8553091-qa-internship-1st-half-2027','维护测试计划、登记缺陷、开展多平台测试，处理社区反馈并就新功能和平衡改动向开发反馈。','具备英文书面表达和分析能力，对策略/RPG感兴趣；荷兰或比利时院校相关方向在读，能到Delft现场。','缺陷数据库、测试计划','具备充分的作品集，Mod或业余项目社区反馈经验加分','官网独立实习详情可读；投递资格需特别注意。'],
 ['Digital Extremes','Concept Artist（Warframe）',[196,200,221],'普通社招','原文未指定统一年限','London, Ontario','https://job-boards.greenhouse.io/digitalextremes/jobs/5227518007','创作人物、武器和环境概念，与美术总监和其他研发角色协作并适应已有风格及排期。','扎实人体、透视、观察与速写能力；理解光影、构图、色彩、质感，产出清晰可制作的概念；具备加拿大合法工作资格。','Photoshop、ZBrush或同类工具（优先）','展示艺术判断和多风格完成能力的作品集','官方独立JD明确为当前招聘职位；投递前仍需核对。']
];
const v31OfficialAddedStart=v15Jobs.length;
function v31PortalFor(name){let r=v31EmployerRows.find(x=>x[0]===name);return r?{company:r[0],url:r[2],region:r[1]}:null}
for(const [company,url,loc,rows] of v31TitleSampleGroups){const port=v31PortalFor(company);for(const [role,ids,tier='普通社招',city=loc] of rows){v15Add('v31:'+company,role,ids,tier,'页面仅列标题',city,url,'招聘列表展示该岗位名称；具体职责和工作范围待核对。','详细要求需进入招聘原页复核；本条不计入详细JD。','原文未指定','原文未明确',{company,channel:'企业招聘官网',evidence:'C',status:/Open Application/.test(role)?'明确为开放简历申请，不认定有实际空缺。':'官方公开列表标题；当前可投状态以企业原页面为准。',basis:'按原标题区分实习/Junior/Senior/Lead，普通岗位不臆断职级。'});v15Jobs.at(-1).officialUrl=port?.url||url}}
for(const [company,role,ids,tier,years,city,url,desc,req,tools,portfolio,status] of v31DetailSamples){v15Add('v31:'+company,role,ids,tier,years,city,url,desc,req,tools,portfolio,{company,channel:'企业招聘官网',evidence:'A',status,basis:'官网正文及招聘形式；不推断企业内部职称。'});v15Jobs.at(-1).officialUrl=v31PortalFor(company)?.url||url}
const v31DomesticSamples=[["英雄游戏","UE特效实习生-RD04",[358,425],"实习","北京","https://herogames.jobs.feishu.cn/","为3D手游的技能和场景制作风格化特效，处理资源导入导出、拆分和配置，并协助调整特效材质。","官网公开列表未完整展示任职条件。","UE、特效材质"],["英雄游戏","游戏动作设计实习生-RD04",[334,312],"实习","北京","https://herogames.jobs.feishu.cn/","参与风格化动作设计，进行角色和怪物的蒙皮绑定，制作待机、移动、技能动作，处理资产导入导出及调优。","官网公开列表未完整展示任职条件。","动作制作、蒙皮绑定"],["英雄游戏","概念设计师实习生-RD04",[196,200,221],"实习","北京","https://herogames.jobs.feishu.cn/","参与风格化方案，绘制场景、角色、武器概念、立绘与三视图；协同保证三维制作可行及与世界观一致。","官网公开列表未完整展示任职条件。","概念绘画与三视图"],["英雄游戏","场景原画设计师（2027届秋招）",[221,290],"校招","广州","https://herogames.jobs.feishu.cn/","根据世界设定和美术风格设计场景，和策划、文案配合推进；负责从构思、草图或简易白模到引擎表现的过程。","官网描述强调空间布局和构图、基础绘画及光影色彩、快速表达、协作能力。","原画、白模"],["英雄游戏","角色原画设计师（2027届秋招）",[200,196],"校招","广州","https://herogames.jobs.feishu.cn/","根据需求设计角色、服装、NPC、小道具、图标及立绘，保持设定一致。","官网公开列表未完整展示任职条件。","角色设计及立绘"],["英雄游戏","文案策划（2027Campus秋招）",[117,73],"实习","广州","https://herogames.jobs.feishu.cn/","参与剧本落地、世界和人物设定、剧情逻辑、场景角色美术需求及系统活动文案包装；和演出、音频、美术等岗位配合。","官网公开列表未完整展示任职条件。","需求文档、文本、视觉参考"],["极致游戏","27届 用户研究管培生",[525,526],"校招","厦门","https://jzyxgames.jobs.feishu.cn/campus/position/list?share_token=MzsxNzg3NzIxMjQ1OTc0Ozc2Nzc4NzQyMDkxMzgyMTUyMDk7MDsxLzI","协助行业、产品研发、发行用研，执行问卷、访谈提纲、投放、数据分析及研究报告。","官网公开列表未完整展示任职条件。","问卷、访谈、数据分析"],["极致游戏","27届 产品管培生",[498,525,534],"校招","厦门","https://jzyxgames.jobs.feishu.cn/campus/position/list?share_token=MzsxNzg3NzIxMjQ1OTc0Ozc2Nzc4NzQyMDkxMzgyMTUyMDk7MDsxLzI","结合反馈和游戏指标识别产品问题，支持版本活动、进度、上线测试、日常报表、协作和竞品分析。","官网公开列表未完整展示任职条件。","运营报表、需求文档、竞品分析"]];
for(const [company,role,ids,tier,city,url,desc,req,tools] of v31DomesticSamples){v15Add("v31:"+company,role,ids,tier,"原文未标明",city,url,desc,req,tools,"原文未明确",{company,channel:"企业招聘官网",evidence:"A2",status:"企业官方招聘列表公开职责摘要；部分完整任职条件未提取，具体资格和在招状态以原页为准。",basis:"按企业官方标题及正式/实习标签分组。"});v15Jobs.at(-1).officialUrl=v31PortalFor(company)?.url||url}
const v31NewJDs=v15Jobs.slice(v31OfficialAddedStart).map(j=>{j.researchVersion='V31';j.checkedAt='2026-12-06';return j});
careerSupplementV7.push(...v31NewJDs);v7JobCache=null;
