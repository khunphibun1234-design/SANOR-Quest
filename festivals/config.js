'use strict';
/* Map 05 · Ubon Festivals (3D). Story engine: shared/story.js · content: content/worlds/10-festivals.json */
(()=>{const T=Math.PI;
// day / night: the button in the header; at night the candles and lamps glow
let night=false;const nb=document.getElementById('nightBtn');
if(nb)nb.addEventListener('click',()=>{night=!night;nb.setAttribute('aria-pressed',String(night));nb.textContent=night?'☀️':'🌙';nb.setAttribute('aria-label',night?'Switch to day':'Switch to night');});
SQStory.start({worldId:'10',slug:'festivals',icon:'🕯️',build:e=>buildFestivalsWorld(e),
 cast:['player','alex','grandma','teacher','kham'],
 camera:{center:[0,.1,-.6],r:31,rNarrow:54},engine:{background:'#efe6d6',shadowRadius:15},
 // mission 2 starts at the river pier with Grandma; the others at the gate
 start:id=>id==='krathong'?{player:[3.6,3.2,T/2],alex:[3.4,4.4,T/2]}:{player:[0,4.4,T],alex:[.9,5.2,T]},
 // Grandma makes krathongs on the pier and sells sweets; the teacher hosts the calendar and goes with the reporter;
 // Uncle Kham, the leader of the village rocket team, walks with the student in the bonus mission
 npcs:(id,L)=>{const at=L.state.done?'':L.stage.target;
  if(id==='rocket')return{grandma:at==='sweets'?[-6.2,5.2,T/2]:[5.6,4.4,-T/2],teacher:[-1.8,6.0,T],
   kham:{board:[1.4,5.6,T],carving:[4.4,-2.6,-T*.75],candle:[1.2,-4.0,0],sweets:[-4.4,5.6,-T/2],launch:[6.3,.1,-T/2]}[at]||[1.4,5.6,T]};
  const teach={board:[1.6,5.6,T],boats:[-4.2,-2.6,T*.75],carving:[4.4,-2.6,-T*.75],candle:[1.2,-4.0,0]}[at];
  return{grandma:at==='sweets'?[-6.2,5.2,T/2]:[5.6,4.4,-T/2],teacher:teach||[-1.8,6.0,T],kham:null};},
 fx:({lessons,current})=>(rocketPad(current,lessons.rocket),{visitors:Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),krathongs:(lessons.krathong.state.completed.includes('invite')?2:0)+(lessons.krathong.state.done?3:0),
  candle:lessons.reporter.state.completed.includes('carrying'),
  // the long boats race once the student says what the rowers do
  race:lessons.calendar.state.completed.includes('rowing')||lessons.reporter.state.completed.includes('hello'),
  // every reporter answer brings another candle float into the parade (up to 4)
  parade:1+lessons.reporter.state.completed.length,night,
  // the village rocket flies once the countdown is said
  launch:!!lessons.rocket&&lessons.rocket.state.completed.includes('countdown')}),
 changeMessage:()=>({en:'🕯️ Your words brought a new visitor to the festival!',th:'คำพูดของคุณทำให้มีผู้มาเที่ยวงานเทศกาลเพิ่มอีกหนึ่งคน'})});
// bonus mission "Rocket Festival": a rocket in the corner that is built part by part (body, naga head, patterns, tail);
// after the countdown it counts 3-2-1, whooshes up and shows its height (more first-try answers, a higher rocket)
const PARTS=[['body','parts'],['head','colourful'],['rings','carrying'],['tail','back']];
let padKey='';
function rocketPad(current,L){let el=document.getElementById('rocketPad');const intro=document.getElementById('intro');
 const on=current==='rocket'&&L&&intro&&intro.hidden&&!L.state.done;
 if(!el){if(!on)return;el=document.createElement('aside');el.id='rocketPad';el.className='rocket-pad';el.setAttribute('aria-label','Our rocket');
  el.innerHTML='<b class="rp-title">🚀 Our rocket</b><div class="rp-sky"><div class="rp-rocket"><i class="rp-head">🐉</i><i class="rp-body"><i class="rp-rings"></i></i><i class="rp-tail"></i></div><div class="rp-count" aria-hidden="true"><span>3</span><span>2</span><span>1</span></div></div><p class="rp-note"></p>';document.body.appendChild(el);}
 const done=on?L.state.completed:[],flown=done.includes('countdown'),key=on+'|'+done.join()+'|'+(flown?L.firstTry:'');if(key===padKey)return;padKey=key;el.hidden=!on;if(!on)return;
 let n=0;for(const [part,q] of PARTS){const has=done.includes(q);el.querySelector('.rp-'+part).classList.toggle('on',has);if(has)n++;}
 el.classList.toggle('launched',flown);
 el.querySelector('.rp-note').textContent=flown?'Height: '+(200+60*L.firstTry)+' m':n===PARTS.length?'Ready to launch!':'Parts: '+n+' / '+PARTS.length;}
})();
