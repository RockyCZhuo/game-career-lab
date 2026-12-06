/* New official manual entries: verified public documentation, not invented cross-engine equivalents. */
const v33ManualDocs=[
 ['ue-worldpartition','UE 5.9','World Partition 世界分区','https://dev.epicgames.com/documentation/unreal-engine/world-partition-in-unreal-engine?lang=en-US','Runtime Grid、Streaming Source、网格单元加载及卸载'],
 ['ue-levelinstance','UE 5.9','Level Instancing 关卡实例','https://dev.epicgames.com/documentation/unreal-engine/level-instancing-in-unreal-engine?lang=zh-CN','重复子场景、编辑上下文、组件复用'],
 ['ue-hlod','UE 5.9','World Partition HLOD 层级细节','https://dev.epicgames.com/documentation/unreal-engine/world-partition-hierarchical-level-of-detail-in-unreal-engine','HLOD Layer、代理网格、远景开销'],
 ['unity-loadscene','Unity 6.0','SceneManager.LoadSceneAsync 异步加载','https://docs.unity3d.com/6000.0/Documentation/ScriptReference/SceneManagement.SceneManager.LoadSceneAsync.html','异步场景加载、完成状态、场景索引'],
 ['unity-additivescene','Unity 6.0','LoadSceneMode.Additive 叠加场景','https://docs.unity3d.com/6000.0/Documentation/ScriptReference/SceneManagement.LoadSceneMode.Additive.html','叠加加载、场景组织、卸载'],
 ['godot-background','Godot','Background loading 背景加载','https://docs.godotengine.org/en/stable/tutorials/io/background_loading.html','ResourceLoader.load_threaded_request、查询加载进度'],
 ['godot-sceneswap','Godot','Change scenes manually 场景切换','https://docs.godotengine.org/en/stable/tutorials/scripting/change_scenes_manually.html','实例化、挂载与移除场景；资源、内存与处理状态权衡'],
 ['ue-metasounds','UE 5.9','MetaSounds Quick Start 节点式声音','https://dev.epicgames.com/documentation/en-us/unreal-engine/metasounds-quick-start','Source、Trigger、节点图、衰减和游戏驱动输入'],
 ['ue-mrq','UE 5.9','Movie Render Pipeline / Queue 电影渲染队列','https://dev.epicgames.com/documentation/unreal-engine/movie-render-pipeline-in-unreal-engine','MRQ插件、渲染作业、输出与画质预设'],
 ['unity-recorder','Unity 6.0','Recorder 5.1 录制包','https://docs.unity3d.com/Packages/com.unity.recorder@5.1/manual/index.html','安装指定包、相机录制、图像或动画输出'],
 ['godot-movie','Godot','Movie Maker 离线影片输出','https://docs.godotengine.org/en/stable/tutorials/animation/creating_movies.html','开启Movie Maker、输出路径、固定时间步、音画记录']
].map(([id,engine,title,url,functions])=>({id,engine,title,url,functions,checkedAt:'2026-12-06',version:engine==='UE 5.9'?'Unreal Engine 5.9':engine==='Unity 6.0'?'Unity 6.0 / 指定包':'Godot stable'}));
v33ManualDocs.forEach(d=>v19EngineDocs.set(d.id,d));
function v33Doc(id){return v19EngineDocs.get(id)}
v19EngineTopics.push({id:'streaming',title:'大世界、关卡实例与异步流送',aliases:['World Partition','Level Instance','HLOD','资源流送','场景流送','异步场景加载','大世界分区'],guide:'UE World Partition包含自动分区与HLOD工作流；Unity以下列异步/叠加场景API组织资源，Godot使用逐步加载与场景节点管理。三者不是同名系统，验证同一场景的加载边界、卡顿和内存。',engines:[['ue-worldpartition','ue-levelinstance','ue-hlod'],['unity-loadscene','unity-additivescene'],['godot-background','godot-sceneswap']].map(ids=>ids.map(v33Doc))});
v19EngineTopics.find(x=>x.id==='audio').engines[0].push(v33Doc('ue-metasounds'));
const v33Cinematic=v19EngineTopics.find(x=>x.id==='cinematic');v33Cinematic.engines[0].push(v33Doc('ue-mrq'));v33Cinematic.engines[1].push(v33Doc('unity-recorder'));v33Cinematic.engines[2].push(v33Doc('godot-movie'));
/* #engines/topic~doc opens the selected topic and scrolls to that particular documentation card. */
const v33ManualInit=v19EngineInit;
v19EngineInit=function(pref){let [topic,doc]=String(pref||'').split('~');v33ManualInit(topic);if(!doc)return;const entry=v19EngineTopics.find(t=>t.id===topic);if(!entry?.engines.flat().some(d=>d.id===doc))return;setTimeout(()=>{const e=[...document.querySelectorAll('#engine-results [data-doc]')].find(el=>el.dataset.doc===doc);if(!e)return;e.classList.add('v33-manual-focus');e.setAttribute('tabindex','-1');e.scrollIntoView({block:'center',behavior:'auto'});e.focus?.({preventScroll:true});},80)};
