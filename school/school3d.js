'use strict';
/* Map 02 · My School (3D). The story engine is shared/story.js; content is content/worlds/02-school.json.
 * This file says who is where in the school and how the player's words change it. */
(()=>{
const T=Math.PI;
SQStory.start({
 worldId:'02',slug:'school',icon:'🏫',reportHeader:'SANOR QUEST  /  MAP 02',
 build:e=>buildSchoolWorld(e),
 cast:['player','alex','teacher','librarian','vendor'],
 camera:{center:[0,.1,-.2],r:31,rNarrow:54},
 engine:{background:'#e4ebe0',shadowRadius:15},
 start:id=>id==='timetable'?{player:[0,6.4,T],alex:[.9,7.6,T]}:id==='club'?{player:[-3.6,-.2,-T/2],alex:[-3.4,.7,-T/2]}:{player:[0,4.6,T],alex:[.9,5.3,T]},
 follows:(id,L)=>id!=='timetable'||L.state.completed.includes('nervous'),
 npcs:(id,L)=>({
  teacher:id==='radio'?radioTeacher(L):id==='club'&&(L.stage.id==='concert'||L.state.done)?[2.3,-6.0,0]:[5.2,4.9,-T/2],
  librarian:[-5.1,-6.5,T/2],
  vendor:id==='radio'?[5.3,-0.9,-T/2]:null}),          // Auntie Noi at the canteen (bonus mission only)
 // every first-try answer brings a student to the concert audience; joining the club puts up lights and bunting;
 // reading the timetable puts a gold star on the notice board
 fx:({lessons,current})=>{newsPad(current,lessons.radio);const n=Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),club=lessons.club;
  return{audience:n,cheer:club.state.done,star:lessons.timetable.state.done,bunting:club.state.completed.includes('introduce'),lights:club.state.completed.includes('stage')};},
 changeMessage:()=>({en:'🎵 Your words brought a new friend to the school concert!',th:'คำพูดของคุณชวนเพื่อนใหม่มาดูคอนเสิร์ตของโรงเรียน'})});
// bonus mission "Morning News on School Radio": the teacher waits where the news is read, and a corner notepad
// ticks off the four news stories, then turns into an ON AIR panel at the stage microphone
function radioTeacher(L){const st=L.state.done?'onair':L.stage.id;return st==='ask'?[.9,8.0,T]:st==='waikhru'?[-5.2,-.9,T/2]:st==='onair'||st==='reflect'?[1.4,-6.6,0]:[5.2,4.9,-T/2];}
const NEWS=[['holiday','No school next Monday','วันหยุด'],['honest','Fah is an honest student','นักเรียนดีเก็บเงินได้'],['sports','Sports Day on Friday','กีฬาสี'],['waikhru','Wai Khru Day on Thursday','วันไหว้ครู']];
let padKey='';
function newsPad(current,L){let pad=document.getElementById('newsPad');const intro=document.getElementById('intro');
 const on=current==='radio'&&L&&intro&&intro.hidden&&!L.state.done;
 if(!pad){if(!on)return;pad=document.createElement('aside');pad.id='newsPad';pad.className='news-pad';pad.setAttribute('aria-label','News notes');document.body.appendChild(pad);}
 const done=on?NEWS.map(([k])=>isStageDone(L,k)):[],air=on&&L.stage.id==='onair',key=on+'|'+air+'|'+done.join();
 if(key===padKey)return;padKey=key;pad.hidden=!on;if(!on)return;pad.classList.toggle('onair',air);
 pad.innerHTML=air?'<b class="np-air"><i aria-hidden="true"></i>ON AIR</b><span class="np-mic" aria-hidden="true">🎙️<span class="np-wave"><i></i><i></i><i></i><i></i><i></i></span></span><small>School radio · เสียงตามสาย</small>'
  :'<b>📝 News notes</b><small lang="th">สมุดจดข่าว · '+done.filter(Boolean).length+' / 4</small><ol>'+NEWS.map(([k,en,th],i)=>'<li class="'+(done[i]?'got':'')+'"><span aria-hidden="true">'+(done[i]?'✓':i+1)+'</span>'+(done[i]?en:'<em>'+th+'</em>')+'</li>').join('')+'</ol>';}
function isStageDone(L,id){const st=L.C.stages.find(s=>s.id===id);return !!st&&st.ids.every(q=>L.state.completed.includes(q));}
})();
