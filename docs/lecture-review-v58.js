/* Review-aware source routing and reference integration. The lesson renderer uses these
   before writing its source and exercise paragraphs. */
const gcl58ReferenceOld=gcl57References;
function gcl58LessonKey(it,m,t,stage){
 let st=v38StageKeys.indexOf(stage);if(st<0)return '';
 let role=t||cV2.tracks[0],mods=v38Modules(role,st),mi=mods.findIndex(x=>x===m||x.name===m.name),li=mi<0?-1:mods[mi].items.findIndex(x=>x===it||x.theme===it.theme);
 return mi>=0&&li>=0?v40LessonKey(role,st,mi,li):'';
}
const gcl58ExactSources={
 '1|策划|1|1':'v58-signals','1|程序|1|1':'v58-inputmap','2|绑定|0|1':'v58-fk','2|绑定|1|0':'v58-fk','2|绑定|1|1':'v58-ik','2|绑定|1|2':'v58-ik',
 '2|3D角色|7|0':'v58-bake','2|3D角色|10|1':'v58-lod','2|特效|2|1':'v58-blend','2|客户端开发|2|1':'v58-delta','2|客户端开发|3|1':'v58-inputmap','2|引擎/工具开发|0|1':'v58-raii','2|引擎/工具开发|2|2':'v58-lifecycle',
 '2|关卡策划|6|2':'anim-notify','2|剧情/文案策划|0|0':'NarrativeCraft-21-29','2|剧情/文案策划|0|3':'NarrativeCraft-21-29','2|任务策划|1|3':'Madhav-214-12',
 '2|游戏UI/UX|7|1':'ui-principles-22-25','2|游戏UI/UX|7|2':'ui-principles-23-26','2|技术美术|7|2':'git-snapshot','2|引擎/工具开发|6|1':'git-snapshot'
};
const gcl58BookSecondary={
 '2|系统策划|2|1':'v58-pools','2|系统策划|2|2':'v58-state-connections','2|系统策划|3|0':'v58-pools','2|数值策划|0|2':'v58-state-connections','2|数值策划|6|2':'random-seed','2|关卡策划|0|2':'v58-pacing','2|关卡策划|1|0':'level-layout','2|关卡策划|1|1':'level-layout','2|关卡策划|7|0':'level-playtest','2|QA测试|2|1':'qa-automation'
};
function gcl58RefsForKey(key,it,m,t,s,p){
 const existing=gcl58ReferenceOld(it,m,t,s,p),mapping=gcl58BookLessons[key],role=t?.name||'';
 const find=id=>gcl57Sources.find(x=>x.id===id);
 if(mapping){
  const q=find(mapping[0]);const second=find(gcl58BookSecondary[key]);
  if(q)return [{...q,comment:mapping[2],reading:mapping[1]},...(second&&second.id!==q.id?[second]:[])];
 }
 let exact=gcl58ExactSources[key],head=it.theme;
 if(!exact&&(/关卡策划|地编/.test(role))&&/节奏|节点节拍/.test(head))exact='v58-pacing';
 if(!exact&&/绑定/.test(role)&&/IK求解|IK\/FK|反向运动学/.test(head))exact='v58-ik';
 if(!exact&&/3D角色|3D场景\/道具|地编|技术美术/.test(role)&&/LOD|细节等级/.test(head))exact='v58-lod';
 if(!exact&&/3D角色|3D场景\/道具|技术美术/.test(role)&&/投射|烘焙/.test(head))exact='v58-bake';
 if(!exact&&/程序|技术策划|开发/.test(role+' '+t?.group)&&/帧时间|时间步|Delta Time/.test(head))exact='v58-delta';
 if(!exact&&/程序|技术策划|开发/.test(role+' '+t?.group)&&/输入映射|输入响应/.test(head))exact='v58-inputmap';
 if(!exact&&/技术策划|客户端开发|引擎\/工具开发/.test(role)&&/事件和变量|事件订阅|信号/.test(head))exact='v58-signals';
 if(!exact&&/引擎\/工具开发|客户端开发/.test(role)&&/生命周期/.test(head))exact='v58-lifecycle';
 if(!exact&&/剧情\/文案策划|任务策划/.test(role)&&/叙事|文本|对话|对白|角色|剧情|设定/.test(head)&&s===2)exact='NarrativeCraft-21-29';
 const q=find(exact);return q?[q]:existing;
}
const gcl58SourceRowsOld=gclSourceRows;
gclSourceRows=function(it,m,t,stage,p,topic){
 const base=gcl58SourceRowsOld(it,m,t,stage,p,topic),key=gcl58LessonKey(it,m,t,stage),row=gcl58BookLessons[key];
 if(!row)return base;
 const q=gcl57Sources.find(x=>x.id===row[0]);if(!q)return base;
 return v40SourceCards([{title:q.title,location:row[1],type:'新增书籍 · 对应课时阅读',note:row[2]}])+base;
};
