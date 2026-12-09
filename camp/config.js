'use strict';
/* Map 08 · Weather & Nature Camp (3D). Story engine: shared/story.js · content: content/worlds/09-camp.json */
(()=>{const T=Math.PI;
SQStory.start({worldId:'09',slug:'camp',icon:'⛺',build:e=>buildCampWorld(e),
 cast:['player','alex','ranger'],
 camera:{center:[0,.1,-.6],r:31,rNarrow:54},engine:{background:'#e2ecdf',shadowRadius:15},
 // the storm mission starts at the campfire; the others at the gate
 start:id=>id==='storm'?{player:[-2.4,2.2,T],alex:[-1.6,2.6,T]}:{player:[0,4.4,T],alex:[.9,5.2,T]},
 // the ranger waits at the station, leads the trail and the waterfall, takes campers into the hall and sits at the campfire after the storm
 npcs:(id,L)=>{const at=L.state.done?'':L.stage.target;
  const spot={ranger:[5.2,3.0,-T/2],trail:[-4.4,-2.6,T*.75],river:[5.0,-2.8,-T*.75],hall:[.8,-6.0,0],fire:[1.0,1.6,T],board:[1.4,5.8,T]}[at];
  return{ranger:spot||[5.2,3.0,-T/2]};},
 fx:({lessons})=>{const S=lessons.storm.state;return{campers:Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),bigFire:lessons.pack.state.done,
  hornbill:lessons.trail.state.completed.includes('hornbill'),storm:S.completed.includes('soon')&&!S.completed.includes('bestpart'),rainbow:S.done};},
 changeMessage:()=>({en:'⛺ Your words brought a new camper to the campfire!',th:'คำพูดของคุณทำให้มีเพื่อนมานั่งรอบกองไฟเพิ่มอีกหนึ่งคน'})});})();
