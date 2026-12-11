'use strict';
/* Map 09 · Travel (3D). Story engine: shared/story.js · content: content/worlds/05-travel.json */
(()=>{const T=Math.PI;
SQStory.start({worldId:'05',slug:'travel',icon:'✈️',build:e=>buildTravelWorld(e),
 cast:['player','alex','officer','clerk'],
 camera:{center:[0,.1,-.4],r:31,rNarrow:54},engine:{background:'#e8edf0',shadowRadius:15},
 start:id=>id==='lostbag'?{player:[-3.4,-3.6,-T/2],alex:[-3.2,-2.6,-T/2]}:id==='hotel'?{player:[3.6,4.6,T/2],alex:[3.4,5.4,T/2]}:{player:[-1.2,7.4,T],alex:[-.2,7.6,T]},
 follows:(id,L)=>id!=='lostbag'||L.state.completed.includes('missing'),
 // the officer works at the information desk or the lost and found; the clerk at the station or the hotel
 npcs:(id,L)=>{const at=L.state.done?'':L.stage.target;
  return{officer:at==='lost'?[-6.0,4.4,T/2]:[0,-.9,0],clerk:at==='station'?[5.6,-4.0,-T/2]:[6.0,3.4,-T/2]};},
 fx:({lessons,current})=>({van:tripMap(current,lessons.trip),travellers:Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),board:lessons.directions.state.done,bag:lessons.lostbag.state.completed.includes('arrive')}),
 changeMessage:()=>({en:'🧳 Your words helped another traveller find the way!',th:'คำพูดของคุณช่วยให้นักเดินทางอีกคนหาทางเจอ'})});
// bonus mission "Ticket to Phibun": a route map in the corner, Bangkok → Ubon → Phibun.
// Each leg shows its time and fare once the stage reaches it; the train and then the van slide along the line,
// and the total appears at the homestay. Returns true while the van to Phibun should stand in the square
const LEGS=[['🚆','Train','21:05 → 06:40',700],['🚐','Van','about 45 min',60]];
let tripKey='';
function tripMap(current,L){let el=document.getElementById('tripMap');const intro=document.getElementById('intro');
 const on=current==='trip'&&L&&intro&&intro.hidden&&!L.state.done,st=on?L.stage.id:'',got=on?L.state.completed:[];
 const legs=st==='van'||st==='stay'||st==='card'?2:st==='tickets'?1:0,
  at=got.includes('howlong')?2:got.includes('ticket')?1:0;
 if(!el){if(!on)return false;el=document.createElement('aside');el.id='tripMap';el.className='trip-map';el.setAttribute('aria-label','Route from Bangkok to Phibun');
  el.innerHTML='<b class="tm-title">🎫 Ticket to Phibun</b><div class="tm-line" aria-hidden="true"><i class="tm-dot"></i><i class="tm-dot"></i><i class="tm-dot"></i><span class="tm-go"></span></div>'+
   '<div class="tm-names"><span>Bangkok</span><span>Ubon</span><span>Phibun 🏡</span></div><ol class="tm-legs"><li></li><li></li></ol><p class="tm-total"></p>';document.body.appendChild(el);}
 const key=[on,st,at].join('|');if(key===tripKey)return on&&legs===2;tripKey=key;el.hidden=!on;if(!on)return false;
 const go=el.querySelector('.tm-go');go.textContent=at===2||st==='van'?'🚐':'🚆';go.style.left=at*50+'%';
 el.querySelectorAll('.tm-dot').forEach((d,i)=>d.classList.toggle('on',i<=at));
 el.querySelectorAll('.tm-legs li').forEach((li,i)=>{const G=LEGS[i];li.className=i<legs?'on':'';li.innerHTML=i<legs?G[0]+' <span class="tm-kind">'+G[1]+' · </span>'+G[2]+' · <b>'+G[3]+' ฿</b>':(i?'🚐':'🚆')+' ?';});
 const done=st==='stay'||st==='card';el.querySelector('.tm-total').textContent=done?'Total: 760 ฿ · about 10 h 20 min':legs?'Total: …':'Train or plane?';
 el.classList.toggle('arrived',at===2);
 return legs===2;}
})();
