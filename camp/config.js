'use strict';
/* Map 08 · Weather (3D). Story engine: shared/story.js · content: content/worlds/09-camp.json */
(()=>{const T=Math.PI;
SQStory.start({worldId:'09',slug:'camp',icon:'⛺',build:e=>buildCampWorld(e),
 cast:['player','alex','ranger','monk'],
 camera:{center:[0,.1,-.6],r:31,rNarrow:54},engine:{background:'#e2ecdf',shadowRadius:15},
 // the storm mission starts at the campfire; the others at the gate
 start:id=>id==='storm'?{player:[-2.4,2.2,T],alex:[-1.6,2.6,T]}:{player:[0,4.4,T],alex:[.9,5.2,T]},
 // the ranger waits at the station, leads the trail and the waterfall, takes campers into the hall and sits at the campfire after the storm
 npcs:(id,L)=>{const at=L.state.done?'':L.stage.target;
  const spot={ranger:[5.2,3.0,-T/2],trail:[-4.4,-2.6,T*.75],river:[5.0,-2.8,-T*.75],hall:[.8,-6.0,0],fire:[1.0,1.6,T],board:[1.4,5.8,T]}[at];
  // bonus "A Year in Phibun": on the cool, misty morning a monk walks his alms round past the waterfall
  const monk=id==='year'&&!L.state.done&&L.stage.id==='cool'?[3.4,-3.0,-T/2]:null;
  return{ranger:spot||[5.2,3.0,-T/2],monk};},
 fx:({lessons,current})=>{const S=lessons.storm.state,season=seasonWheel(current,lessons.year);return{season,campers:Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),bigFire:lessons.pack.state.done,
  hornbill:lessons.trail.state.completed.includes('hornbill'),storm:S.completed.includes('soon')&&!S.completed.includes('bestpart'),rainbow:S.done};},
 changeMessage:()=>({en:'⛺ Your words brought a new camper to the campfire!',th:'คำพูดของคุณทำให้มีเพื่อนมานั่งรอบกองไฟเพิ่มอีกหนึ่งคน'})});
// bonus mission "A Year in Phibun": a season wheel and two thermometers (Phibun and London) in the corner.
// The needle turns to the season of the stage, and the scene shows that season's weather (returned to fx)
const SEASONS={hot:['☀️','Hot season','Mar–May',39,15],rainy:['🌧️','Rainy season','Jun–Oct',31,19],cool:['🌫️','Cool season','Nov–Feb',20,8]};
const ANGLE={hot:-60,rainy:60,cool:180};
let wheelKey='';
function seasonWheel(current,L){let el=document.getElementById('seasonWheel');const intro=document.getElementById('intro');
 const on=current==='year'&&L&&intro&&intro.hidden&&!L.state.done,season=on&&SEASONS[L.stage.id]?L.stage.id:'';
 if(!el){if(!on)return '';el=document.createElement('aside');el.id='seasonWheel';el.className='season-wheel';el.setAttribute('aria-label','Seasons in Phibun and London');
  el.innerHTML='<b class="sw-title">🗓️ A year in Phibun</b><div class="sw-row"><div class="sw-dial" aria-hidden="true"><span class="sw-hot">☀️</span><span class="sw-rainy">🌧️</span><span class="sw-cool">🌫️</span><i class="sw-needle"></i></div><div class="sw-temps"><div class="sw-th"><i><b></b></i><small>Phibun</small><em></em></div><div class="sw-th uk"><i><b></b></i><small>London</small><em></em></div></div></div><p class="sw-name"></p>';document.body.appendChild(el);}
 const key=on+'|'+season;if(key===wheelKey)return season;wheelKey=key;el.hidden=!on;if(!on)return '';
 const S=SEASONS[season];el.querySelector('.sw-needle').style.transform='rotate('+(S?ANGLE[season]:0)+'deg)';el.classList.toggle('idle',!S);
 for(const k of Object.keys(SEASONS))el.querySelector('.sw-'+k).classList.toggle('on',k===season);
 const ths=el.querySelectorAll('.sw-th');[S?S[3]:null,S?S[4]:null].forEach((c,i)=>{ths[i].querySelector('b').style.height=(c==null?0:Math.max(6,c/40*100))+'%';ths[i].querySelector('em').textContent=c==null?'?':c+'°C';});
 el.querySelector('.sw-name').textContent=S?S[1]+' · '+S[2]:'Hot · Rainy · Cool';
 return season;}
})();
