/* GDC case-study talks: topic matched rather than generic game recommendations. */
const v7CaseTalks=[
['https://gdcvault.com/play/1024267/The-Animation-Pipeline-of-Overwatch','The Animation Pipeline of Overwatch','角色动画生产、风格差异与动画工具链','绑定|动画|技术美术|3D角色|CG/过场动画','绘制一个从Rig到引擎动画的交接流程，记录角色差异。'],
['https://gdcvault.com/play/1015553/Build-That-Wall-Creating-the','Build That Wall: Creating the Audio for Bastion','低预算声音制作、反应式旁白和音效','游戏音频|剧情/文案策划|任务策划','为角色三种操作设计有触发条件的音效与旁白。'],
['https://www.gdcvault.com/play/1026975/Breathing-Life-into-Greek-Myth','Breathing Life into Greek Myth: The Dialogue of Hades','多样化对白内容与互动语音','游戏音频|剧情/文案策划|任务策划','为三个叙事状态编写对白与触发规则。'],
['https://www.gdcvault.com/play/1024120/GPU-Based-Run-Time-Procedural','GPU-Based Run-Time Procedural Placement in Horizon: Zero Dawn','GPU生成环境与艺术家规则工具','技术美术|引擎/工具开发|地编|3D场景/道具','画出一套可配置散布规则并测量同场景差异。'],
['https://gdcvault.com/play/1029024/Designing-MARVEL-SNAP','Designing MARVEL SNAP','移动卡牌设计及规则选择','系统策划|数值策划|玩法策划|游戏UI/UX','比较规则边界与每回合信息量。'],
['https://www.gdcvault.com/play/1024272/contactUs','Quest for the Healthy Metagame: Balancing Cards in Clash Royale','卡牌平衡与对战生态','数值策划|系统策划|游戏数据分析|运营/发行','定义平衡观测指标、样本分层和调整规则。'],
['https://gdcvault.com/play/1029343/','The Final Battle of God of War Ragnarok: Techniques for Delivering High-Stakes Sequences','终局遭遇、跨专业生产及风险控制','关卡策划|战斗策划|项目管理|QA测试','拆分一个复杂遭遇并建立风险、测试和艺术交接清单。'],
['https://gdcvault.com/play/1020475/Monetization-Lessons-from-Asian-Free','In-Game and Cinematic Lighting of The Last of Us','实时灯光与过场叙事氛围','灯光|场景原画|地编|CG/过场动画','在同一虚构场景中以两种照明方式引导注意力。'],
['https://gdcvault.com/play/1026903/Art-of-Sky-','Art of Sky: Children of the Light','风格化艺术与环境气氛','场景原画|角色原画|灯光|地编|特效','分析三组色光、剪影与空间层次，制作原创参考方案。'],
['https://gdcvault.com/play/1029205/Launching-MARVEL-SNAP-on-Mobile','Launching MARVEL SNAP on Mobile with a 50-person Studio','移动游戏小团队发布、生产和平台','项目管理|运营/发行|客户端开发','设计发布前检查表与团队交付里程碑。']
];
for(const [url,title,focus,roles,practice] of v7CaseTalks){if(!learningResources.some(r=>r.url===url))learningResources.push({id:'case-talk-'+learningResources.length,source:'GDC Vault',format:'官方讲座',access:'GDC Vault 原发布目录；观看权限以原站为准',kind:'vault',title,focus,url,level:'进阶',roles:roles.split('|'),practice,checkedAt:'2026-12-03'})}

