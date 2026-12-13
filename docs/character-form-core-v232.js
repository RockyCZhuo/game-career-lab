/* V154 — original modular, vector character concept construction. */
const C154={styles:['rounded','angular','square'],outfits:['explorer','artisan','courier','guardian'],hats:['none','cap','hood','helmet'],accessories:['none','bag','satchel','scarf','lantern']};
const c154Fields=[['head','头部比例',36,68,1],['shoulder','肩宽',55,130,1],['torso','躯干宽',48,112,1],['waist','腰宽',38,95,1],['hip','胯宽',48,110,1],['arm','手臂长度',76,145,1],['leg','腿部长度',110,205,1],['hands','手部比例',12,28,1],['boot','鞋靴大小',19,42,1],['neck','颈部长度',5,20,1],['asym','左右造型差异',0,22,1],['accessoryX','配件横向偏移',-45,45,1],['accessoryY','配件纵向偏移',-45,45,1]];
const c154Colors=[['main','主色'],['secondary','辅色'],['accent','点缀色'],['skin','皮肤／面部'],['dark','深色材料']];
function c154Preset(n='explorer'){
 let q={head:49,shoulder:96,torso:77,waist:64,hip:75,arm:112,leg:160,hands:20,boot:31,neck:10,asym:0,accessoryX:0,accessoryY:0,style:'rounded',outfit:'explorer',hat:'cap',accessory:'bag',main:'#345f67',secondary:'#ad8e66',accent:'#efa65c',skin:'#d5b18b',dark:'#35404c',brief:'探索与收集资源的旅行者'};
 if(n==='artisan')Object.assign(q,{head:57,shoulder:75,torso:67,waist:58,hip:78,leg:125,arm:95,style:'rounded',outfit:'artisan',hat:'hood',accessory:'satchel',main:'#9a6950',secondary:'#e3cab0',accent:'#7ea4a5',brief:'在工坊处理精细工具的工匠'});
 if(n==='courier')Object.assign(q,{head:42,shoulder:72,torso:60,waist:48,hip:61,leg:190,arm:125,style:'angular',outfit:'courier',hat:'none',accessory:'scarf',main:'#555e8f',secondary:'#8e9fbf',accent:'#f3bd64',brief:'在城市中穿梭的信使'});
 if(n==='guardian')Object.assign(q,{head:45,shoulder:122,torso:102,waist:86,hip:91,leg:140,arm:117,hands:26,boot:38,style:'square',outfit:'guardian',hat:'helmet',accessory:'lantern',main:'#677d94',secondary:'#444b55',accent:'#e8bc72',brief:'维护设施与照明的守护者'});
 return q
}
function c154Color(c,mode){if(mode==='silhouette')return '#28303a';if(mode==='value'){let v=c.slice(1).match(/../g).map(x=>parseInt(x,16)),g=Math.round(.2126*v[0]+.7152*v[1]+.0722*v[2]).toString(16).padStart(2,'0');return '#'+g+g+g}return c}
function c154SVG(q,view='front',mode='color',guides=true){
 const col=k=>c154Color(q[k],mode),outline=mode==='silhouette'?'#28303a':'#28323e',sw=mode==='silhouette'?0:2.3;
 const cx=180,top=44,hh=q.head,hy=top+hh/2,neck=top+hh+q.neck,should=neck+9,waist=should+92,hips=waist+22,ankle=hips+q.leg,base=ankle+q.boot*.55,side=view==='side',back=view==='back',sc=side?.54:1;
 const wh=q.head*sc,sh=q.shoulder*sc,tor=q.torso*sc,ww=q.waist*sc,hip=q.hip*sc,upper=should+q.arm*.52,hand=should+q.arm;
 const px=(v)=>+v.toFixed(1),d=(...p)=>p.map(x=>Array.isArray(x)?x.map(px).join(' '):x).join(' ');
 function shape(path,c,extra=''){return '<path d="'+path+'" fill="'+c+'" stroke="'+outline+'" stroke-width="'+sw+'" stroke-linejoin="round" '+extra+'/>'}
 function rect(x,y,w,h,r,fill,extra=''){return '<rect x="'+px(x)+'" y="'+px(y)+'" width="'+px(w)+'" height="'+px(h)+'" rx="'+r+'" fill="'+fill+'" stroke="'+outline+'" stroke-width="'+sw+'" '+extra+'/>'}
 function circle(x,y,w,h,fill){return '<ellipse cx="'+px(x)+'" cy="'+px(y)+'" rx="'+px(w)+'" ry="'+px(h)+'" fill="'+fill+'" stroke="'+outline+'" stroke-width="'+sw+'"/>'}
 const round=q.style==='rounded'?14:q.style==='square'?2:0;
 let art='';
 // Behind layer, accessories, and body silhouette.
 if(q.accessory==='bag'&&(back||side))art+=rect(cx-(side?0:tor*.4)+q.accessoryX,should+14+q.accessoryY,tor*.8,76,10,col('secondary'));
 if(q.accessory==='scarf')art+=shape(d('M',[cx-ww*.3,should+8],'L',[cx-ww*.55-q.accessoryX,waist+5+q.accessoryY],'L',[cx-ww*.15,waist-9],'Z'),col('accent'));
 const lw=side?hip*.72:hip*.38,le=side?[cx-4,cx+5]:[cx-hip*.25,cx+hip*.25];
 for(let i=0;i<2;i++){let x=le[i],off=i?q.asym*.15:0;art+=shape(d('M',[x-lw*.53,hips],'L',[x+lw*.53,hips],'L',[x+lw*.35,ankle+off],'L',[x-lw*.36,ankle+off],'Z'),col('dark'));art+=rect(x-lw*.53-(side?3:0),ankle-q.boot*.2+off,lw*1.18+(side?q.boot*.55:q.boot*.22),q.boot*.72,round*.4,col('secondary'));}
 const arms=side?[cx+sh*.25]:[cx-sh*.51,cx+sh*.51];arms.forEach((ax,i)=>{let sign=i?1:-1,w=Math.max(11,sh*.22),out=side?0:sign*(q.style==='angular'?11:5);art+=shape(d('M',[ax-w/2,should+7],[ax+w/2,should+7],'L',[ax+out+w*.4,upper],'L',[ax+out+w*.32,hand-5],'L',[ax+out-w*.35,hand-5],'L',[ax+out-w*.48,upper],'Z'),col('main'));art+=circle(ax+out,hand,q.hands*.37,q.hands*.48,col('skin'));});
 art+=rect(cx-wh*.24,top+hh-4,wh*.48,q.neck+12,3,col('skin'));
 let torso=q.style==='rounded'?d('M',[cx-sh/2,should],'Q',[cx,should-20],[cx+sh/2,should],'L',[cx+tor/2,should+50],'Q',[cx+ww/2,waist-16],[cx+hip/2,hips],'L',[cx-hip/2,hips],'Q',[cx-ww/2,waist-16],[cx-tor/2,should+50],'Z'):d('M',[cx-sh/2,should],[cx+sh/2,should],'L',[cx+tor/2,should+56],[cx+ww/2,waist],[cx+hip/2,hips],[cx-hip/2,hips],[cx-ww/2,waist],[cx-tor/2,should+56],'Z');
 art+=shape(torso,col('main'));if(q.outfit==='guardian'){art+=shape(d('M',[cx-sh/2,should],[cx-sh*.25,should-5],[cx-sh*.15,should+35],[cx-sh*.58,should+40],'Z'),col('secondary'));art+=shape(d('M',[cx+sh/2,should],[cx+sh*.25,should-5],[cx+sh*.15,should+35],[cx+sh*.58,should+40],'Z'),col('secondary'))}
 if(q.outfit==='artisan'){art+=rect(cx-tor*.34,should+25,tor*.68,112,8,col('secondary'));art+=rect(cx-tor*.25,waist-4,tor*.5,23,3,col('main'))}
 if(q.outfit==='courier')art+=shape(d('M',[cx-tor*.43,should+6],[cx+tor*.40,should+64],[cx+tor*.28,should+80],[cx-tor*.48,should+23],'Z'),col('accent'));
 if(q.outfit==='explorer'){art+=rect(cx-tor*.35,should+37,tor*.27,24,4,col('secondary'));art+=rect(cx+tor*.08,should+37,tor*.27,24,4,col('secondary'))}
 art+=rect(cx-hip*.47,waist-3,hip*.94,9,3,col('dark'));art+=rect(cx-8,waist-3,16,9,2,col('accent'));
 let head=q.style==='rounded'?circle(cx,hy,wh/2,hh/2,col('skin')):rect(cx-wh/2,top,wh,hh,q.style==='square'?5:12,col('skin'));
 art+=head;
 if(mode!=='silhouette'&&!back){let ey=hy+2;if(side){art+=circle(cx+wh*.3,ey,2.3,3.0,col('dark'))}else{art+=circle(cx-wh*.19,ey,2.2,3,col('dark'));art+=circle(cx+wh*.19,ey,2.2,3,col('dark'))}}
 if(q.hat==='cap'){art+=shape(d('M',[cx-wh*.63,top+hh*.22],'Q',[cx-wh*.54,top-15],[cx+wh*.44,top-7],'L',[cx+wh*.63,top+hh*.22],'Z'),col('secondary'));art+=rect(cx-wh*.68,top+hh*.21,wh*1.45,7,3,col('accent'))}
 if(q.hat==='hood')art+=shape(d('M',[cx-wh*.65,hy+hh*.45],'L',[cx-wh*.62,top+hh*.1],'Q',[cx,top-25],[cx+wh*.62,top+hh*.1],'L',[cx+wh*.66,hy+hh*.45],[cx+wh*.42,hy+hh*.34],[cx+wh*.4,top+hh*.24],[cx-wh*.4,top+hh*.24],[cx-wh*.43,hy+hh*.36],'Z'),col('main'));
 if(q.hat==='helmet')art+=rect(cx-wh*.57,top-8,wh*1.14,hh*.57,round*.5,col('secondary'));
 if(q.accessory==='satchel'||q.accessory==='lantern'||q.accessory==='bag'&&!back&&!side){let ax=cx+(back?-1:1)*(hip*.5+q.accessoryX),ay=waist+14+q.accessoryY,ac=q.accessory==='lantern'?col('accent'):col('secondary');art+='<g class="c154-accessory" data-c154-accessory="true">'+rect(ax-13,ay-16,26,q.accessory==='lantern'?40:31,5,ac)+(mode==='silhouette'?'':rect(ax-10,ay-20,20,8,4,col('dark')))+ '</g>'}
 const scale=Math.min(1,420/base),ty=25;const bg=mode==='silhouette'?'#c4cbd0':'#b5bec8';
 let g=guides?'<g stroke="#6e7c89" stroke-width=".9" stroke-dasharray="5 6" opacity=".7">'+[top,hy,should,waist,hips,ankle,base].map(y=>'<line x1="16" y1="'+(ty+y*scale)+'" x2="344" y2="'+(ty+y*scale)+'"/>').join('')+'<line x1="180" y1="15" x2="180" y2="475"/></g>':'';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 500" role="img" aria-label="'+({front:'正面',side:'侧面',back:'背面'})[view]+'角色造型"><rect width="360" height="500" rx="8" fill="'+bg+'"/>'+g+'<g transform="translate('+(cx-cx*scale)+' '+ty+') scale('+scale+')">'+art+'</g><text x="16" y="487" font-size="12" fill="#283442">'+({front:'FRONT',side:'SIDE',back:'BACK'})[view]+' · '+(mode==='silhouette'?'剪影':mode==='value'?'明度':'色彩')+'</text></svg>'
}
function c154Random(seed){let q=c154Preset();let x=seed>>>0,r=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296};for(let [k,_,min,max] of c154Fields)q[k]=Math.round(min+(max-min)*r());for(let [k,a] of [['style',C154.styles],['outfit',C154.outfits],['hat',C154.hats],['accessory',C154.accessories]])q[k]=a[Math.floor(r()*a.length)];return q}
