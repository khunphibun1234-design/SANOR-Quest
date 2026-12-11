'use strict';
/* Map 07 · My Dream Jobs (3D). Story engine: shared/story.js · content: content/worlds/08-jobs.json */
(()=>{const T=Math.PI;
SQStory.start({worldId:'08',slug:'jobs',icon:'💼',build:e=>buildJobsWorld(e),
 cast:['player','alex','nurse','chef','engineer','boon','bua','taeng'],
 camera:{center:[0,.1,-.6],r:31,rNarrow:54},engine:{background:'#eceae2',shadowRadius:15},
 start:id=>id==='dream'?{player:[-3.4,-2.2,T],alex:[-2.6,-1.8,T]}:{player:[0,4.4,T],alex:[.9,5.2,T]},
 // everyone stays by their own booth; the nurse watches the talk once the last mission reaches the stage
 npcs:(id,L)=>{const at=L.state.done?'':L.stage.target;
  // the three hometown heroes of the bonus podcast stay by their own workplaces: the boat, the loom and the som tam stall
  return{nurse:id==='dream'&&at==='stage'?[-1.6,-3.0,T]:[-5.8,-3.2,T/2],chef:[-5.8,5.6,T/2],engineer:[5.8,-3.2,-T/2],
   boon:[-5.4,1.4,T/2],bua:[5.6,1.4,-T/2],taeng:[-4.0,-6.4,0]};},
 fx:({lessons,current})=>(heroCards(current,lessons.heroes),{visitors:Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),star:lessons.jobs.state.done,painting:lessons.skills.state.completed.includes('artist'),lights:lessons.dream.state.completed.includes('hello')}),
 changeMessage:()=>({en:'💼 Your words brought a new visitor to the job fair!',th:'คำพูดของคุณทำให้มีผู้มาเที่ยวงานอาชีพเพิ่มอีกหนึ่งคน'})});
// bonus mission "Hometown Heroes": an ON AIR podcast bar and three collectable hero cards in the corner;
// each card turns over when the interview starts and its facts appear as the student answers
const HEROES=[['🎣','Uncle Boon','Fisherman',['ask1','early','strong'],[['early','⏰ Gets up at 4:00'],['strong','💪 Strong and careful']]],
 ['🧵','Auntie Bua','Silk weaver',['like','because','takes'],[['because','❤️ Beautiful colours'],['takes','⏳ 2 weeks a cloth']]],
 ['🥗','Yai Taeng','Som tam seller',['hello','plates','she'],[['plates','🕕 6:00 to 2:00'],['she','🍽️ 100 plates a day']]]];
let heroKey='';
function heroCards(current,L){let el=document.getElementById('heroCards');const intro=document.getElementById('intro');
 const on=current==='heroes'&&L&&intro&&intro.hidden&&!L.state.done;
 if(!el){if(!on)return;el=document.createElement('aside');el.id='heroCards';el.className='hero-cards';el.setAttribute('aria-label','Hometown Heroes podcast');
  el.innerHTML='<div class="hc-air"><i></i>ON AIR</div><b class="hc-title">🎙️ Hometown Heroes</b><ol></ol><p class="hc-count"></p>';document.body.appendChild(el);}
 const done=on?L.state.completed:[],key=on+'|'+done.join();if(key===heroKey)return;heroKey=key;el.hidden=!on;if(!on)return;
 const live=done.includes('welcome')&&!done.includes('thanks');el.querySelector('.hc-air').classList.toggle('live',live);
 let met=0;el.querySelector('ol').innerHTML=HEROES.map(([icon,name,job,ids,facts])=>{const open=ids.some(i=>done.includes(i)),full=ids.every(i=>done.includes(i));if(full)met++;
  return '<li class="'+(open?'open':'')+(full?' full':'')+'"><span class="hc-pic">'+(open?icon:'?')+'</span><div><b>'+(open?name:'Hero')+'</b><small>'+(open?job:'? ? ?')+'</small>'+
   facts.map(([q,f])=>'<em>'+(done.includes(q)?f:'· · ·')+'</em>').join('')+'</div></li>';}).join('');
 el.querySelector('.hc-count').textContent='Heroes met: '+met+' / 3';}
})();
