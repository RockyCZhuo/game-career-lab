/* Original, reproducible numerical examples: charts are model outputs, not copied book figures. */
const numericV13SampleRows=Array.from({length:12},(_,i)=>{
 let l=i+1,attack=100+8*i,defense=60+4*i,hp=420+40*i;
 return {level:l,xp_next:l===12?0:80+30*i+2*i*i,attack,defense,hp,enemy_hp:450+35*i,enemy_defense:60+3*i,xp_per_battle:16+2*i,task_xp:24+8*i,battle_seconds:18+2*i};
});
function numericV13CsvHref(){
 let keys=Object.keys(numericV13SampleRows[0]);
 return 'data:text/csv;charset=utf-8,'+encodeURIComponent('\ufeff'+keys.join(',')+'\r\n'+numericV13SampleRows.map(r=>keys.map(k=>r[k]).join(',')).join('\r\n'));
}
const numericV13Damage=(attack,multiplier,defense,k=100)=>({subtract:Math.max(1,Math.round(attack*multiplier-defense)),ratio:Math.max(1,Math.round(attack*multiplier*k/(k+defense)))});
const numericV13Economy=(income,demand=20,start=20)=>{let balance=start;return Array.from({length:14},(_,i)=>{const before=balance+income,spend=Math.min(demand,before),shortage=demand-spend;balance=before-spend;return {day:i+1,income,spend,shortage,balance}})};
const numericV13Pity=(p=.2,max=5)=>Array.from({length:max},(_,i)=>({attempt:i+1,independent:1-Math.pow(1-p,i+1),pity:i+1===max?1:1-Math.pow(1-p,i+1)}));
const numV13GrowthLabels=Array.from({length:11},(_,i)=>i+1);
const numericV13ChartData={
 '2|2':{title:'经验需求曲线：相同起终点的两个增长方案',desc:'原创课堂样例。等级1至11表示升至下一级，12级封顶（无需经验）。曲线只是配置起点，仍需根据经验来源反推分钟数。',x:'当前等级',y:'单级经验 XP',labels:numV13GrowthLabels,series:[{name:'分段前的二次增长 80+30i+2i²',data:numV13GrowthLabels.map(l=>80+30*(l-1)+2*(l-1)**2)},{name:'线性增长 80+50i',data:numV13GrowthLabels.map(l=>80+50*(l-1))}],note:'i=当前等级−1；两条方案在11级均为580XP。使用课堂CSV及自己的阶段目标，实际公式需校验。'},
 '3|2':{title:'两种伤害公式在防御输入变化下的输出',desc:'A=100，M=1.2，K=100；防御D取0、25、50、75、100、150、200。取整后最低伤害1。',x:'敌人防御 D',y:'单次伤害',labels:[0,25,50,75,100,150,200],series:[{name:'减法 max(1, round(A×M−D))',data:[0,25,50,75,100,150,200].map(d=>numericV13Damage(100,1.2,d).subtract)},{name:'比例 max(1, round(A×M×K/(K+D)))',data:[0,25,50,75,100,150,200].map(d=>numericV13Damage(100,1.2,d).ratio)}],note:'D=100时分别为20和60。教学公式不代表任何商业游戏内部参数。'},
 '4|3':{title:'成长标杆与PVE敌人TTK：可复算的教学样例',desc:'将原创等级表中的玩家攻击、敌人生命与防御带入比例伤害公式；固定1.5秒攻击间隔，首击发生在1.5秒，不考虑暴击/治疗。',x:'角色等级',y:'击杀时长（秒）',labels:numericV13SampleRows.map(r=>r.level),series:[{name:'普通敌人',data:numericV13SampleRows.map(r=>Math.ceil(r.enemy_hp/numericV13Damage(r.attack,1.2,r.enemy_defense).ratio)*1.5)},{name:'精英敌人（生命×1.5）',data:numericV13SampleRows.map(r=>Math.ceil(1.5*r.enemy_hp/numericV13Damage(r.attack,1.2,r.enemy_defense).ratio)*1.5)}],note:'离散TTK=ceil(HP/单次伤害)×间隔；存在冷却、治疗或随机时须改用事件仿真。'},
 '6|3':{title:'14日资源存量：两种投入情景及短缺',desc:'虚构金币初始20、每日需求20，情景A每日获得18，情景B获得25；每次仅可支付现有资源，不允许负余额。',x:'游戏内模拟天数',y:'金币期末库存',labels:Array.from({length:14},(_,i)=>i+1),series:[{name:'A：日供18',data:numericV13Economy(18).map(r=>r.balance)},{name:'B：日供25',data:numericV13Economy(25).map(r=>r.balance)}],note:'A达零后出现未满足消耗（从第11日开始每天2）；B持续积累。此为简化模型，不等同真实玩家经济。'},
 '7|2':{title:'首次获得探索素材的累计成功概率',desc:'基础成功率20%；策略A每次独立，策略B第5次必得，成功后计数归零。无真实支付，纯教学随机机制。',x:'尝试次数',y:'累计成功概率 %',labels:numericV13Pity().map(r=>r.attempt),series:[{name:'固定20%独立概率',data:numericV13Pity().map(r=>Math.round(r.independent*10000)/100)},{name:'第5次必得（保底）',data:numericV13Pity().map(r=>Math.round(r.pity*10000)/100)}],note:'保底模型的期望等待3.3616次；第5次CDF=100%。实际产品应明确公开规则与公平边界。'},
};
function numericV13ChartHtml(module,lesson){
 const d=numericV13ChartData[module+'|'+lesson];if(!d)return '';
 const w=620,h=340,l=70,r=29,t=34,b=65,cw=w-l-r,ch=h-t-b,top=Math.max(...d.series.flatMap(s=>s.data));
 const ymax=Math.ceil(top/(top>100?50:top>10?10:1))*(top>100?50:top>10?10:1);
 const xmin=Math.min(...d.labels),xmax=Math.max(...d.labels);const x=i=>l+((xmax===xmin)?cw/2:(d.labels[i]-xmin)*cw/(xmax-xmin)),y=a=>t+(1-a/ymax)*ch;
 const colors=['#ffb36f','#8acafa'];
 const axis=Array.from({length:5},(_,i)=>{let v=ymax*i/4,yy=y(v);return '<line x1="'+l+'" y1="'+yy+'" x2="'+(w-r)+'" y2="'+yy+'" stroke="#5b515c" stroke-opacity=".55"/><text x="'+(l-9)+'" y="'+(yy+4)+'" fill="#ded7df" text-anchor="end" font-size="15">'+Math.round(v*10)/10+'</text>'}).join('');
 const labels=d.labels.map((a,i)=>'<text x="'+x(i)+'" y="'+(h-b+21)+'" text-anchor="middle" fill="#ded7df" font-size="15">'+esc(a)+'</text>').join('');
 const paths=d.series.map((s,i)=>'<polyline points="'+s.data.map((v,j)=>x(j)+','+y(v)).join(' ')+'" fill="none" stroke="'+colors[i]+'" stroke-width="3.5" stroke-linejoin="round"/>'+s.data.map((v,j)=>'<circle cx="'+x(j)+'" cy="'+y(v)+'" r="3.6" fill="'+colors[i]+'"><title>'+esc(d.labels[j]+'：'+v)+'</title></circle>').join('')).join('');
 let table='<div class="scroll"><table><thead><tr><th>'+esc(d.x)+'</th>'+d.series.map(s=>'<th>'+esc(s.name)+'</th>').join('')+'</tr></thead><tbody>'+d.labels.map((v,i)=>'<tr><td>'+esc(v)+'</td>'+d.series.map(s=>'<td>'+esc(s.data[i])+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 return '<figure class="numeric-v13-chart"><div class="eyebrow">原创可复算课堂模型 · 曲线实际输出</div><h4>'+esc(d.title)+'</h4><p>'+esc(d.desc)+'</p><svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(d.title)+'"><rect x="0" y="0" width="'+w+'" height="'+h+'" rx="12" fill="#18171d"/><text x="'+l+'" y="18" fill="#eae4e0" font-size="16">'+esc(d.y)+'</text>'+axis+'<line x1="'+l+'" y1="'+(h-b)+'" x2="'+(w-r)+'" y2="'+(h-b)+'" stroke="#d4cbd3"/>'+labels+paths+'<text x="'+(l+cw/2)+'" y="'+(h-13)+'" fill="#ded7df" font-size="16" text-anchor="middle">'+esc(d.x)+'</text></svg><div class="numeric-v13-legend">'+d.series.map((s,i)=>'<span><i style="background:'+colors[i]+'"></i>'+esc(s.name)+'</span>').join('')+'</div><figcaption>'+esc(d.note)+'</figcaption><details><summary>查看原始计算结果（可手算核对）</summary>'+table+'</details></figure>';
}

