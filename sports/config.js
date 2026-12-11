'use strict';
/* Map 03 · Sports Day (3D). Story engine: shared/story.js · content: content/worlds/07-sports.json */
(()=>{const T=Math.PI;
SQStory.start({worldId:'07',slug:'sports',icon:'🏅',build:e=>buildSportsWorld(e),
 cast:['player','alex','coach','nurse','cheer'],
 camera:{center:[0,.1,-.6],r:31,rNarrow:54},engine:{background:'#e4eee6',shadowRadius:15},
 // mission 2 starts with Alex resting on the track; the others start at the gate
 start:id=>id==='nurse'?{player:[0,4.4,T],alex:[.8,-1.6,0]}:{player:[0,4.4,T],alex:[.9,5.2,T]},
 follows:(id,L)=>id!=='nurse'||L.state.completed.includes('matter'),
 // the coach is on the track, or in the fitness park for the exercise plan; the nurse stays by her door
 npcs:(id,L)=>{const at=L.state.done?'':L.stage.target;if(id==='photos')return photoCast(L);
  return{coach:at==='park'||at==='hall'?(at==='park'?[4.0,-5.2,-T/2]:[-5.4,-5.6,T/2]):[1.6,-1.8,T],nurse:[-5.8,5.4,T/2],cheer:null};},
 fx:({lessons,current})=>(photoStrip(current,lessons.photos),{fans:Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),podium:lessons.team.state.done,bottles:lessons.nurse.state.completed.includes('should'),forecast:lessons.week.state.completed.includes('wednesday')}),
 changeMessage:()=>({en:'📣 Your words brought a new fan to the track!',th:'คำพูดของคุณทำให้มีกองเชียร์มาเพิ่มอีกหนึ่งคน'})});
// bonus mission "Sports Day Photo Diary": the coach waits at the board and the field, Mind (head cheerleader) leads the
// cheer team in the park, then cheers by the track for the relay; the nurse hands out water at the canteen.
function photoCast(L){const st=L.state.done?'results':L.stage.id,board=[1.3,6.3,T];
 return{coach:st==='ask'||st==='results'?board:st==='football'?[-5.4,-5.6,T/2]:[1.6,-1.8,T],
  nurse:st==='water'?[6.1,4.4,-T/2]:[-5.8,5.4,T/2],cheer:st==='relay'||st==='results'?[-1.8,-1.9,T/2]:[5.9,-4.3,-T/2]};}
// a camera viewfinder in the corner and a strip of four polaroids that fills up as each photo is described
const SHOTS=[['parade','🎌','The parade','ขบวนพาเหรด'],['football','⚽','Football','ฟุตบอล'],['cheer','📣','The cheer team','กองเชียร์'],['relay','🏃','The relay','วิ่งผลัด']];
let stripKey='',shots=-1;
function photoStrip(current,L){let el=document.getElementById('photoStrip');const intro=document.getElementById('intro');
 const on=current==='photos'&&L&&intro&&intro.hidden&&!L.state.done;
 if(!el){if(!on)return;el=document.createElement('aside');el.id='photoStrip';el.className='photo-strip';el.setAttribute('aria-label','Sports Day photos');document.body.appendChild(el);}
 const got=on?SHOTS.map(([k])=>{const st=L.C.stages.find(s=>s.id===k);return !!st&&st.ids.every(q=>L.state.completed.includes(q));}):[],n=got.filter(Boolean).length,key=on+'|'+got.join();
 if(key===stripKey)return;stripKey=key;el.hidden=!on;if(!on){shots=-1;return;}
 el.innerHTML='<div class="ps-cam"><span class="ps-rec" aria-hidden="true"></span><b>📷 Blue team photos</b><small lang="th">ภาพวันกีฬาสี · '+n+' / 4</small></div><ol>'+SHOTS.map(([k,icon,en,th],i)=>'<li class="'+(got[i]?'got':'')+'"><span class="ps-pic" aria-hidden="true">'+(got[i]?icon:'?')+'</span><span>'+(got[i]?en:th)+'</span></li>').join('')+'</ol>';
 if(shots>=0&&n>shots){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');}shots=n;}
})();
