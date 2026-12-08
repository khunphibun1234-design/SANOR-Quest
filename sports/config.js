'use strict';
/* Map 03 · Healthy Sports Day (3D). Story engine: shared/story.js · content: content/worlds/07-sports.json */
(()=>{const T=Math.PI;
SQStory.start({worldId:'07',slug:'sports',icon:'🏅',build:e=>buildSportsWorld(e),
 cast:['player','alex','coach','nurse'],
 camera:{center:[0,.1,-.6],r:31,rNarrow:54},engine:{background:'#e4eee6',shadowRadius:15},
 // mission 2 starts with Alex resting on the track; the others start at the gate
 start:id=>id==='nurse'?{player:[0,4.4,T],alex:[.8,-1.6,0]}:{player:[0,4.4,T],alex:[.9,5.2,T]},
 follows:(id,L)=>id!=='nurse'||L.state.completed.includes('matter'),
 // the coach is on the track, or in the fitness park for the exercise plan; the nurse stays by her door
 npcs:(id,L)=>{const at=L.state.done?'':L.stage.target;
  return{coach:at==='park'||at==='hall'?(at==='park'?[4.0,-5.2,-T/2]:[-5.4,-5.6,T/2]):[1.6,-1.8,T],nurse:[-5.8,5.4,T/2]};},
 fx:({lessons})=>({fans:Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),podium:lessons.team.state.done,bottles:lessons.nurse.state.completed.includes('should'),forecast:lessons.week.state.completed.includes('wednesday')}),
 changeMessage:()=>({en:'📣 Your words brought a new fan to the track!',th:'คำพูดของคุณทำให้มีกองเชียร์มาเพิ่มอีกหนึ่งคน'})});})();
