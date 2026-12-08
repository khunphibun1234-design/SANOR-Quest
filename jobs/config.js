'use strict';
/* Map 08 · Dream Jobs Day (3D). Story engine: shared/story.js · content: content/worlds/08-jobs.json */
(()=>{const T=Math.PI;
SQStory.start({worldId:'08',slug:'jobs',icon:'💼',build:e=>buildJobsWorld(e),
 cast:['player','alex','firefighter','chef','scientist'],
 camera:{center:[0,.1,-.6],r:31,rNarrow:54},engine:{background:'#eceae2',shadowRadius:15},
 start:id=>id==='dream'?{player:[-3.4,-2.2,T],alex:[-2.6,-1.8,T]}:{player:[0,4.4,T],alex:[.9,5.2,T]},
 // everyone stays by their own workplace; the firefighter watches the talk once the last mission reaches the stage
 npcs:(id,L)=>{const at=L.state.done?'':L.stage.target;
  return{firefighter:id==='dream'&&at==='stage'?[-1.6,-3.0,T]:[-5.8,-3.2,T/2],chef:[-5.8,5.6,T/2],scientist:[5.8,-3.2,-T/2]};},
 fx:({lessons})=>({visitors:Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),star:lessons.jobs.state.done,painting:lessons.skills.state.completed.includes('artist'),lights:lessons.dream.state.completed.includes('hello')}),
 changeMessage:()=>({en:'💼 Your words brought a new visitor to the job fair!',th:'คำพูดของคุณทำให้มีผู้มาเที่ยวงานอาชีพเพิ่มอีกหนึ่งคน'})});})();
