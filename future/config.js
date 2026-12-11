'use strict';
/* Map 10 · Future World (3D). Story engine: shared/story.js · content: content/worlds/06-future.json */
(()=>{const T=Math.PI;
SQStory.start({worldId:'06',slug:'future',icon:'🤖',build:e=>buildFutureWorld(e),
 cast:['player','alex','engineer','mayor'],
 camera:{center:[0,.1,-.4],r:31,rNarrow:54},engine:{background:'#e6eef0',shadowRadius:15},
 start:id=>id==='ideas'?{player:[3.0,-1.4,T],alex:[3.8,-1.0,T]}:id==='present'?{player:[-3.4,2.4,-T/2],alex:[-3.4,3.4,-T/2]}:{player:[-1.2,2.0,T],alex:[-.2,2.4,T]},
 // the engineer works in the lab, the makerspace or the energy park; the mayor stays at city hall or watches the stage
 npcs:(id,L)=>{const at=L.state.done?'':L.stage.target;
  return{engineer:{maker:[-6.0,5.2,T/2],energy:[4.2,-5.4,0],garden:[4.0,2.8,T/2]}[at]||[-6.0,-3.0,T/2],mayor:at==='stage'?[0,3.0,0]:[1.2,-5.8,0]};},
 fx:({lessons,current})=>({capsule:timeCapsule(current,lessons.city),citizens:Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),robot:lessons.design.state.completed.includes('fixed'),busStop:lessons.ideas.state.done,screen:lessons.present.state.completed.includes('open')}),
 changeMessage:()=>({en:'🏙️ Your words brought a new citizen to the city!',th:'คำพูดของคุณทำให้มีชาวเมืองมาเพิ่มอีกหนึ่งคน'})});
// bonus mission "Phibun 2045": a time capsule in the corner. Each idea or thing the student chooses drops in,
// the year counts up from 2026 to 2045, and the lid closes after the goodbye.
// Returns 1 while the capsule stands open on the stage, 2 once it is sealed (0: not in this mission)
const ITEMS=[['solar','⛵','Solar boat'],['silk','🧣','Smart silk'],['khaojee','🍙','Khao jee capsule'],['phone','📱','My phone'],['library','📚','New library'],['photo','🖼️','Class photo']];
let capsuleKey='';
function timeCapsule(current,L){let el=document.getElementById('timeCapsule');const intro=document.getElementById('intro');
 const on=current==='city'&&L&&intro&&intro.hidden&&!L.state.done,got=on?L.state.completed:[],sealed=got.includes('seal');
 if(!el){if(!on)return 0;el=document.createElement('aside');el.id='timeCapsule';el.className='time-capsule';el.setAttribute('aria-label','Time capsule for 2045');
  el.innerHTML='<b class="tc-title">⏳ Phibun 2045</b><div class="tc-box"><i class="tc-lid" aria-hidden="true"></i><ul class="tc-items">'+ITEMS.map(()=>'<li></li>').join('')+'</ul></div><p class="tc-year"></p>';document.body.appendChild(el);}
 const key=on+'|'+got.length+'|'+sealed;if(key===capsuleKey)return on?sealed?2:1:0;capsuleKey=key;el.hidden=!on;if(!on)return 0;
 el.querySelectorAll('.tc-items li').forEach((li,i)=>{const [id,icon,name]=ITEMS[i],has=got.includes(id);li.className=has?'in':'';li.textContent=has?icon:'';li.title=has?name:'';});
 const year=sealed?2045:2026+Math.floor(19*got.length/(L.total||13));
 el.querySelector('.tc-year').innerHTML=sealed?'🔒 Open in <b>2045</b>':'<b>'+year+'</b> → 2045';el.classList.toggle('sealed',sealed);
 return sealed?2:1;}
})();
