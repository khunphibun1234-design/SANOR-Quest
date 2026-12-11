'use strict';
/* Map 04 · My Hometown (3D). Story engine: shared/story.js · content: content/worlds/03-phibun.json */
(()=>{const T=Math.PI;
SQStory.start({worldId:'03',slug:'phibun',icon:'🏞️',build:e=>buildPhibunWorld(e),
 cast:['player','alex','grandma','boatman','vendor','clerk','chef'],
 camera:{center:[0,.1,-.6],r:31,rNarrow:54},engine:{background:'#e2ecee',shadowRadius:15},
 start:id=>id==='songkran'?{player:[-2.6,3.4,-T/2],alex:[-2.6,4.3,-T/2]}:id==='plans'?{player:[2.6,-1.6,T],alex:[1.8,-1.4,T]}:{player:[0,6.4,T],alex:[.9,7.6,T]},
 follows:(id,L)=>id!=='guide'||L.state.completed.includes('town'),
 npcs:id=>({grandma:[-5.4,7.4,-T/2],boatman:[4.6,-3.4,0],vendor:[6.0,3.1,-T/2],
  clerk:[-5.6,-2.4,T/2],chef:[6.0,7.0,0]}),          // the snack shop by the rapids and a salapao seller on the road
 // first-try answers light paper lanterns along the river; Songkran brings bunting and water play; the changed-plans mission brings rain
 fx:({lessons,current})=>{liveFrame(current,lessons.vlog);const n=Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),P=lessons.plans;
  return{lanterns:n,songkran:lessons.songkran.state.completed.includes('when'),rain:P.state.completed.includes('instead')&&!P.state.completed.includes('recount')};},
 changeMessage:()=>({en:'🏮 Your words lit a lantern by the Mun River!',th:'คำพูดของคุณจุดโคมริมแม่น้ำมูลขึ้นหนึ่งดวง'})});
// bonus mission "Hometown Live": a vertical live-video frame in the corner with a LIVE badge, a viewer count,
// Tom's and Lily's comments as they arrive and hearts that float up after every answer
let liveKey='',liveN=-1;
function liveFrame(current,L){let el=document.getElementById('liveFrame');const intro=document.getElementById('intro');
 const on=current==='vlog'&&L&&intro&&intro.hidden&&!L.state.done;
 if(!el){if(!on)return;el=document.createElement('aside');el.id='liveFrame';el.className='live-frame';el.setAttribute('aria-label','Live video');
  el.innerHTML='<div class="lf-top"><b class="lf-live">LIVE</b><span class="lf-views">👀 <span></span></span></div><div class="lf-scene" aria-hidden="true">🏞️</div><ol class="lf-chat"></ol><div class="lf-hearts" aria-hidden="true"></div>';document.body.appendChild(el);}
 const done=on?L.state.completed:[],key=on+'|'+done.join();if(key===liveKey)return;liveKey=key;el.hidden=!on;if(!on){liveN=-1;return;}
 const Q=L.C.questions,n=done.length,scene={start:'🏙️',rapids:'🪨',kuayjap:'🍜',buns:'🥟',sunset:'🌅',bye:'🏙️',reflect:'🛕'}[L.stage.id]||'🏞️';
 el.querySelector('.lf-views span').textContent=String(12+n*37);el.querySelector('.lf-scene').textContent=scene;
 const chat=[{who:'Tom',text:'Hi from London! 👋'},{who:'Lily',text:'Hello! ❤️'}];
 for(const id of done){const q=Q[id];if(q&&(q.speaker==='Tom'||q.speaker==='Lily'))chat.push({who:q.speaker,text:String(q.line)});}
 el.querySelector('.lf-chat').innerHTML=chat.slice(-3).map(c=>'<li><b>@'+c.who.toLowerCase()+'_uk</b> '+c.text.replace(/[&<>]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[x]))+'</li>').join('');
 if(liveN>=0&&n>liveN){const h=el.querySelector('.lf-hearts');for(let i=0;i<4;i++){const s=document.createElement('i');s.textContent='♥';s.style.left=(18+i*18)+'%';s.style.animationDelay=(i*.12)+'s';h.appendChild(s);setTimeout(()=>s.remove(),1800);}}
 liveN=n;}
})();
