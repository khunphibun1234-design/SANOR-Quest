'use strict';
/* Map 05 · Ubon Festivals (3D). Story engine: shared/story.js · content: content/worlds/10-festivals.json */
(()=>{const T=Math.PI;
// day / night: the button in the header; at night the candles and lamps glow
let night=false;const nb=document.getElementById('nightBtn');
if(nb)nb.addEventListener('click',()=>{night=!night;nb.setAttribute('aria-pressed',String(night));nb.textContent=night?'☀️':'🌙';nb.setAttribute('aria-label',night?'Switch to day':'Switch to night');});
SQStory.start({worldId:'10',slug:'festivals',icon:'🕯️',build:e=>buildFestivalsWorld(e),
 cast:['player','alex','grandma','teacher'],
 camera:{center:[0,.1,-.6],r:31,rNarrow:54},engine:{background:'#efe6d6',shadowRadius:15},
 // mission 2 starts at the river pier with Grandma; the others at the gate
 start:id=>id==='krathong'?{player:[3.6,3.2,T/2],alex:[3.4,4.4,T/2]}:{player:[0,4.4,T],alex:[.9,5.2,T]},
 // Grandma makes krathongs on the pier and sells sweets; the teacher hosts the calendar and goes with the reporter
 npcs:(id,L)=>{const at=L.state.done?'':L.stage.target;
  const teach={board:[1.6,5.6,T],boats:[-4.2,-2.6,T*.75],carving:[4.4,-2.6,-T*.75],candle:[1.2,-4.0,0]}[at];
  return{grandma:at==='sweets'?[-6.2,5.2,T/2]:[5.6,4.4,-T/2],teacher:teach||[-1.8,6.0,T]};},
 fx:({lessons})=>({visitors:Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),krathongs:(lessons.krathong.state.completed.includes('invite')?2:0)+(lessons.krathong.state.done?3:0),
  candle:lessons.reporter.state.completed.includes('carrying'),
  // the long boats race once the student says what the rowers do
  race:lessons.calendar.state.completed.includes('rowing')||lessons.reporter.state.completed.includes('hello'),
  // every reporter answer brings another candle float into the parade (up to 4)
  parade:1+lessons.reporter.state.completed.length,night}),
 changeMessage:()=>({en:'🕯️ Your words brought a new visitor to the festival!',th:'คำพูดของคุณทำให้มีผู้มาเที่ยวงานเทศกาลเพิ่มอีกหนึ่งคน'})});})();
