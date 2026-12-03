/* Original schematic examples, generated locally for each lesson. Not student work or employer assets. */
function lessonVisual(d,i,track){
 const x=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c])),
 key=track+' / '+d.theme+' / '+d.output, seed=Array.from(key).reduce((a,c)=>(a*31+c.codePointAt(0))>>>0,2166136261), hue=seed%360,
 p='#'+(hue%2?'44d8bd':'7dd3fc'), bg='#101a2c', muted='#aec1d8', line='#304760',
 R=(a,b,w,h,fill='#17283e',st=line,rx=9)=>'<rect x="'+a+'" y="'+b+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+st+'"/>',
 T=(a,b,s,z=15,fill=muted)=>'<text x="'+a+'" y="'+b+'" font-size="'+z+'" fill="'+fill+'" font-family="Microsoft YaHei, sans-serif">'+x(s)+'</text>',
 L=(a,b,c,e,color=line,width=2)=>'<path d="M'+a+' '+b+' L'+c+' '+e+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round"/>',
 C=(a,b,r,fill=p,st=p)=>'<circle cx="'+a+'" cy="'+b+'" r="'+r+'" fill="'+fill+'" stroke="'+st+'"/>',
 output=d.output, k=key, v=(n)=>15+((seed>>>((n%8)*3))+n*37)%90;
 let scene='',kind='';
 function grid(n=5,m=4){let s='';for(let j=0;j<n;j++){s+=R(44,124+j*33,632,28,j===0?'#29445a':'#17283e',line,4);for(let l=1;l<m;l++)s+=L(44+l*632/m,124+j*33,44+l*632/m,152+j*33);for(let l=0;l<m;l++)s+=T(55+l*632/m,143+j*33,j===0?['项目','条件','结果','验证'][l%4]:l===0?'样例 '+j:l===1?v(j)+' / '+(v(j)+20):l===2?'待测试':'✓',12,j===0?p:muted)}return s}
 function chart(){let s=R(44,110,632,193);for(let j=1;j<=4;j++)s+=L(95,135+j*34,650,135+j*34);let points=Array.from({length:9},(_,j)=>[99+j*68,267-v(j)*1.18]);s+=points.map((pt,j)=>j?L(...points[j-1],...pt,p,3):'').join('')+points.map(pt=>C(...pt,4)).join('');return s+T(59,130,'示意趋势 · 样例数据',12,p)+T(100,294,'起点',12)+T(605,294,'验证',12)}
 function flow(){let nodes=[[49,151,'输入'],[205,151,'处理'],[361,151,'反馈'],[517,151,'验收']];let s=nodes.map(([a,b,n],j)=>R(a,b,130,62,j===2?'#24485a':'#192d45',j===2?p:line)+T(a+18,b+36,n,17)).join('');for(let j=0;j<3;j++)s+=L(nodes[j][0]+130,182,nodes[j+1][0],182,p,3);s+=L(582,213,582,258,p)+L(582,258,114,258,p)+L(114,258,114,213,p);return s+T(292,281,'迭代 / 异常回路',13,p)}
 function map(){let s=R(44,110,632,196,'#182f39');for(let j=0;j<13;j++)s+=L(44+j*48,110,44+j*48,306,'#294a4d',1);for(let j=0;j<7;j++)s+=L(44,110+j*28,676,110+j*28,'#294a4d',1);for(let j=0;j<7;j++){let a=68+j*83,b=132+(v(j)%4)*29;s+=R(a,b,58,42,j%2?'#36545b':'#24495a','#6c8f9d',3)}let pts=[[76,275],[175,237],[255,275],[342,170],[426,236],[570,158],[645,265]];s+=pts.map((pt,j)=>j?L(...pts[j-1],...pt,p,3):'').join('')+pts.map((pt,j)=>C(...pt,6,j===0?'#fbbf24':p)).join('');return s+T(57,128,'俯视平面 / 动线标记',12,'#f0e4ac')}
 function concept(){let s='';for(let j=0;j<3;j++){let a=54+j*209;s+=R(a,112,192,191,j===0?'#213950':'#14283d');let cx=a+96,cy=156;if(/场景|地编|灯光/.test(track)){s+=R(a+20,230,150,46,'#35495b','#5c7b92',1)+R(a+40,176,44,59,'#526a81',line,1)+R(a+100,143,42,92,'#78949b',line,1)+L(a+28,246,a+166,190,p,3)+C(a+46,139,14,'#f8c76c','#f8c76c')}else {s+=C(cx,cy,19,'#839bb3','#9db7cb')+'<path d="M'+(cx-26)+' '+(cy+22)+' L'+(cx+26)+' '+(cy+22)+' L'+(cx+41)+' '+(cy+73)+' L'+(cx+15)+' '+(cy+75)+' L'+(cx+24)+' '+(cy+126)+' L'+(cx+3)+' '+(cy+126)+' L'+cx+' '+(cy+89)+' L'+(cx-5)+' '+(cy+126)+' L'+(cx-26)+' '+(cy+126)+' L'+(cx-16)+' '+(cy+75)+' L'+(cx-42)+' '+(cy+73)+' Z" fill="'+(j===1?p:'#516782')+'" stroke="#9db7cb"/>'}s+=T(a+14,132,['探索 A','探索 B','定稿 C'][j],12,p)}return s}
 function ui(){let s=R(48,110,275,194)+R(346,110,330,194);for(let j=0;j<3;j++)s+=R(62,146+j*46,247,35,'#294960',line,6)+T(76,169+j*46,['功能入口','核心操作','结果反馈'][j],13);s+=T(62,130,'页面结构',12,p)+T(362,130,'交互原型',12,p)+R(362,145,136,100,'#345376')+R(510,145,150,35,'#1e3f56')+R(510,190,150,55,'#1e3f56')+R(362,259,298,32,p,p)+T(450,280,'主要操作',14,bg);return s}
 function storyboard(){let s='';for(let j=0;j<4;j++){let a=46+j*160;s+=R(a,122,146,118,'#1b3145',line,5)+C(a+37+v(j)%55,155,18,'#89a2bb','#aec7da')+L(a+15,219,a+130,178,p,3)+R(a+13,188,33,35,'#3b6078',line,2)+T(a+8,260,'镜头 / 阶段 '+(j+1),12,p)}return s+R(46,275,626,25,'#28465f')+T(60,293,'起点 → 铺垫 → 核心行动 → 反馈',13)}
 function timeline(){let s=R(45,110,630,196);for(let j=0;j<5;j++){let b=130+j*33;s+=T(57,b+16,['起始','准备','动作','反馈','收尾'][j],12)+L(135,b+25,652,b+25)+R(140+j*50,b+3,100+v(j),18,j%2?p:'#537897',line,3)}return s}
 function assets(){let s=R(44,110,310,194)+R(370,110,306,194);s+=T(59,130,'模型 / 结构示意',12,p)+T(385,130,'材质 / 处理预览',12,p);let pts=[[195,150],[270,180],[270,246],[195,275],[120,246],[120,180],[195,208]];for(let j=0;j<6;j++)s+=L(...pts[j],...pts[(j+1)%6],p,2)+L(...pts[j],...pts[6],line,2);for(let pt of pts)s+=C(...pt,3,p);s+='<defs><radialGradient id="mat" cx=".32" cy=".25"><stop stop-color="#d4e1ef"/><stop offset=".5" stop-color="'+p+'"/><stop offset="1" stop-color="#173145"/></radialGradient></defs><circle cx="523" cy="214" r="67" fill="url(#mat)" stroke="'+p+'"/>';return s}
 function effects(){let s=R(44,110,632,194,'#091b30');for(let j=0;j<42;j++){let a=(j*2.399+seed%10),rad=8+(j%15)*6;s+=C(360+Math.cos(a)*rad*2.1,207+Math.sin(a)*rad,2+j%5,j%3?p:'#fbbf24','#234965')}return s+C(360,207,18,'#d1f6ee','#d1f6ee')+T(60,134,'效果预览 · 关键帧',12,p)+T(60,288,'能量 / 色彩 / 命中范围',13)}
 function wave(){let s=R(44,110,632,194);for(let j=0;j<98;j++){let h=6+v(j)%70;s+=L(55+j*6.2,209-h,55+j*6.2,209+h,j%9===0?'#fbbf24':p,2)}return s+T(60,131,'音频示意 · 波形与事件',12,p)+T(60,293,'00:00                       触发                         衰减',12)}
 function radar(){let s=R(44,110,632,196),labs=['策划','美术','程序','测试','音频','CG','运营','PM'],xy=(j,r)=>[340+Math.sin(j*Math.PI/4)*r,209-Math.cos(j*Math.PI/4)*r];for(let r of [24,49,74]){let pts=labs.map((_,j)=>xy(j,r).join(',')).join(' ');s+='<polygon fill="none" stroke="'+line+'" points="'+pts+'"/>'}for(let j=0;j<8;j++){let a=xy(j,74),b=xy(j,95);s+=L(340,209,...a)+T(b[0]-15,b[1]+4,labs[j],11)}let pts=labs.map((_,j)=>xy(j,30+(v(j)%45)).join(',')).join(' ');s+='<polygon points="'+pts+'" fill="'+p+'" fill-opacity=".25" stroke="'+p+'" stroke-width="2"/>';return s+T(62,132,'方向匹配雷达 · 样例',12,p)+T(503,220,'目标岗位：自选',13)+T(503,245,'按证据定位差距',12)}
 function persona(){return R(44,110,632,196)+R(60,129,199,158,'#203b50')+C(160,170,30,'#6f8faa','#9db7cb')+R(110,208,100,57,'#456785')+T(80,280,'匿名示例画像',12,p)+[0,1,2,3].map((j)=>R(277,129+j*41,377,32,'#22394f',line,5)+T(288,150+j*41,['行为：玩法偏好与频率','目标：体验诉求','痛点：阻碍与流失','假设：待观察验证'][j],13)).join('')}
 function sourceCards(){let s='';for(let j=0;j<3;j++){let a=48+j*210;s+=R(a,110,200,196)+T(a+12,134,['官网 JD','公开面经','课程推导'][j],14,p)+T(a+12,162,'来源 / 时间',13)+R(a+12,173,176,15,'#3a556f')+T(a+12,215,'要求 / 结论',13)+R(a+12,226,176,15,'#3a556f')+T(a+12,280,['高优先','待交叉核查','教研建议'][j],12,p)}return s}
 function doc(){return R(47,110,630,196)+T(65,132,'目标 / 约束 / 交付',14,p)+[0,1,2,3].map(j=>R(66,145+j*33,590,26,j%2?'#192f46':'#24415b',line,4)+T(79,163+j*33,['目标','关键内容','测试证据','改进记录'][j],12)).join('')}
 function code(){return R(44,110,632,194,'#111f32')+T(60,132,'可运行样例 / 验证流程',12,p)+['01   input → validate()','02   state = update(input)','03   render(state)','04   assert(expected_result)','05   // record & iterate'].map((s,j)=>T(70,160+j*28,s,15,j%2?p:muted)).join('')}
 if(/雷达|差距诊断/.test(output)){kind='岗位 / 能力雷达';scene=radar()}
 else if(/画像/.test(output)){kind='用户画像';scene=persona()}
 else if(/来源卡/.test(output)){kind='招聘证据卡';scene=sourceCards()}
 else if(/音频|音效|声音|波形/.test(k)){kind='音频事件与波形';scene=wave()}
 else if(/场景原画|角色原画/.test(track)){kind='设计探索图板';scene=concept()}
 else if(/关卡|地编|平面|地图|动线|地形/.test(output+' '+track)&&!/测试|记录|报告|参数|复杂度/.test(output)){kind='布局 / 动线图';scene=map()}
 else if(/3D角色|3D场景|技术美术|绑定|灯光/.test(track)&&!/表|清单|测试|报告|说明|记录|对比/.test(output)){kind='技术资产示意';scene=assets()}
 else if(/特效/.test(track)&&!/性能|参数|表|报告/.test(output)){kind='效果关键帧';scene=effects()}
 else if(/分镜|录像|镜头|Animatic|过场|视频|动画预览/.test(k)){kind='分镜 / 视频帧';scene=storyboard()}
 else if(/动画|帧表|节拍|排期|计划|任务拆解|里程碑|四周/.test(k)){kind='时序 / 计划';scene=timeline()}
 else if(/图表|趋势|曲线|成长图|对照图|性能图|Profiler|差距诊断|模型/.test(output)){kind='数据可视化';scene=chart()}
 else if(/表|清单|记录|预算|矩阵|用例|评分|风险|检查/.test(output)){kind='数据 / 验收表';scene=grid()}
 else if(/原型|页面|组件|UI|UX|交互|工具面板/.test(k)){kind='交互原型';scene=ui()}
 else if(/流程|状态|关系|树|管线|雷达|逻辑|同步|触发/.test(output)){kind='结构与流程';scene=flow()}
 else if(/配置|脚本|功能|代码|Git|C\+\+|README|运行|引擎/.test(output+' '+track)){kind='实现与验证';scene=code()}
 else {kind='文档与成果页';scene=doc()}
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 360" role="img">'+R(0,0,720,360,bg,bg,16)+T(44,34,track+' · 第 '+(i+1)+' 课时',14,p)+T(44,66,d.theme.length>30?d.theme.slice(0,29)+'…':d.theme,22,'#ecf3ff')+T(44,92,'产出：'+(output.length>38?output.slice(0,37)+'…':output),15,'#d1deef')+scene+T(44,337,'GAME CAREER LAB  /  '+kind+' · 原创教学示意',12,muted)+'</svg>';
 return '<figure class="lesson-example"><img loading="lazy" decoding="async" width="720" height="360" alt="'+esc(d.theme+'：'+output+'示意图')+'" src="data:image/svg+xml,'+encodeURIComponent(svg)+'"><figcaption>课堂产出示意 · '+esc(output)+'（原创教学参考，非企业案例或真实学员作品）</figcaption></figure>'
}

