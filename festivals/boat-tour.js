'use strict';
/* Map 05 · long-boat race on the Mun River (festivals/boat-tour.html), held after the end of Buddhist Lent.
 * Two long boats race from the start, under the bridge, to the finish; then the next pair races. Tap a place and
 * read / listen to one simple English sentence about it. Layout is approximate (after a teacher's 3D sketch).
 * The shared tour controls are in tour-kit.js. */
SQTour({engine:{background:'#d9e8ec',fog:[90,210],shadowRadius:46},maxDist:130,build(e,K){
const {B,C,S,M,D,model,tri,cube,person,gable}=K,LT=e.lathe,PI=Math.PI;
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const RIVER=10,START=-40,FINISH=40,LANES=[-2.5,2.5],SHIRTS=['#d9534f','#4f8fa8','#f2e6d0','#7aa66e','#b98bd1','#e9806e','#f4efe6','#6fb0d6','#c8434b','#f2c14e'];
// ---------- river and banks: the Mun River runs west → east; steps for the crowd on the south bank ----------
B(0,-.7,0,160,.8,120,'#b9ae8f');
B(0,-.06,-(RIVER+28),160,.15,56,'#a9c78e');B(0,-.06,RIVER+28,160,.15,56,'#a9c78e');
for(const s of [-1,1])B(0,.15,s*(RIVER+.25),160,.5,.5,'#cfccc2');
for(let i=0;i<6;i++){const h=.35+i*.42;B(0,h/2,RIVER+1.05+i*1.1,96,h,1.1,'#d6d2c6');}
for(let i=0;i<6;i++)for(let x=-46;x<=46;x+=.72)if(rnd()<.58&&Math.abs(x)>4.6)person(x+(rnd()-.5)*.2,RIVER+1.0+i*1.1,PI,SHIRTS[(rnd()*SHIRTS.length)|0],.35+i*.42-.02);
for(const s of [-1,1]){for(let x=6;x<=24;x+=6)C(s*x,3.6,RIVER+6.6,.1,.1,3.4,'#7a8088',8);B(s*15,5.35,RIVER+4.3,19,.14,5.4,'#e9ecee');}   // steel shade roofs (either side of the bridge)
for(let i=0,x=-40;x<=40;x+=8,i++)if(Math.abs(x)>6)K.stall({x,z:RIVER+9.6,w:2.4,d:1.5,awning:[['#d8535a','#f6f3ea'],['#3c6fb0','#f6f3ea'],['#2f9a7a','#f6f3ea']][i%3]});
for(let x=-60;x<=60;x+=10)K.lamp(x,RIVER+7.8,'#fff1b8');
K.finish();
K.water(0,0,150,2*RIVER,'#5f9fb5');
// lane buoys and little flags
for(const z of [-5,0,5])for(let x=START-6;x<=FINISH+8;x+=2.6)if(Math.abs(x)>5)cube(x,.12,z,.34,.26,.34,'#f2f2ee');
for(const z of [-5,5])for(let x=START;x<=FINISH;x+=20){C(x,.9,z,.03,.03,1.8,'#888888',5);B(x+.35,1.6,z,.7,.42,.03,'#c8302a');}
K.finish();
// ---------- start and finish: flag poles, banners and rafts ----------
function raft(x,z,w,d,roof){B(x,.25,z,w,.5,d,'#2f5fa8');B(x,.56,z,w,.12,d,'#e8705a');for(const dx of [-1,1])for(const dz of [-1,1])C(x+dx*(w/2-.2),1.6,z+dz*(d/2-.2),.06,.06,2.1,'#d8d8d8',6);
 B(x,2.7,z,w+.4,.16,d+.4,roof);for(let i=0;i<3;i++)person(x-1+i,z,PI/2,['#f4efe6','#3c6fb0','#c8434b'][i],.62);}
for(const z of [-6.5,6.5]){C(START,3,z,.12,.12,6,'#e9e9e9',8);C(FINISH,3.5,z,.12,.12,7,'#e9e9e9',8);}
B(START,5.6,0,.12,1.2,13,'#1d3f8c');B(START,5.6,0,.14,.3,12.4,'#f2f2f2');
B(FINISH,6.4,0,.12,1.6,13,'#c8302a');B(FINISH,6.4,0,.14,.4,12.4,'#f2f2f2');
raft(START-4,-8,6,2.6,'#9aa0a6');raft(FINISH+4,-8,7,3,'#7a3ab8');
K.finish();
// ---------- the bridge across the river, with lamps, banners and people watching ----------
B(0,4.5,0,8,.5,64,'#b9b5ab');B(0,4.78,0,6.2,.06,64,'#5b5d60');for(let z=-30;z<=30;z+=3)B(0,4.82,z,.12,.02,1.2,'#f4efe6');
for(const s of [-1,1]){B(s*3.85,5.25,0,.12,.9,64,'#e9e6dc');for(let z=-30;z<=30;z+=10){C(s*3.85,6.3,z,.05,.05,2.2,'#5b6168',6);S(s*3.85,7.45,z,.18,.18,.18,'#fff1b8',8,5);}}
for(const z of [-8,8,-16,16,-24,24])for(const x of [-2.6,2.6])C(x,2.2,z,.45,.5,4.5,'#a9a59b',10);
for(const s of [-1,1])for(let z=-8.4;z<=8.4;z+=2.1)B(s*4.0,3.6,z,.05,1.7,1.4,['#c8302a','#f2f2f2','#1d3f8c','#f2c14e'][Math.abs(Math.round(z/2.1))%4]);
for(let i=0;i<46;i++){const s=i%2?1:-1;person(s*3.35,-10+rnd()*20,s>0?-PI/2:PI/2,SHIRTS[(rnd()*SHIRTS.length)|0],4.78);}
K.finish();
// ---------- docks and the rescue team (west, south bank) ----------
B(-52,.18,RIVER-1.3,12,.36,2.4,'#2f6fb5');for(let i=0;i<6;i++)person(-56.5+i*1.6,RIVER-1.2+(i%2)*.5,0,'#f07a1e',.36);
// ---------- the far (north) bank: a temple with a golden chedi, a Buddha image under a naga, floating restaurants ----------
const TX=22,TZ=-28;B(TX,.5,TZ,10,1,10,'#efe7d4');
LT([[4,0],[4,.7],[3.3,1],[3.3,1.5],[2.8,1.8],[3.1,3.6],[2.5,5.2],[1.6,6],[1.2,6.6],[.6,9],[.2,11],[0,11.8]],TX,1,TZ,'#e8bd4a',24);
const BX=8,BZ=-22;B(BX,.6,BZ,4,1.2,3,'#efe7d4');LT([[1.4,0],[1.5,.3],[1.2,.5],[0,.55]],BX,1.2,BZ,'#d9a33a',16);
S(BX,2.2,BZ,.9,1.1,.7,'#e8bd4a',10,6);S(BX,3.6,BZ,.42,.5,.42,'#e8bd4a',10,6);C(BX,4.15,BZ,.05,.16,.5,'#e8bd4a',8);
for(let i=0;i<7;i++){const a=(i-3)*.32;S(BX+Math.sin(a)*1.4,4.1+Math.cos(a)*1.0,BZ-.45,.3,.38,.2,'#3d7a63',8,5);}   // naga hood
C(BX,2.6,BZ-.6,.9,.9,2.8,'#3d7a63',10);
K.building({x:34,z:-22,w:6,d:8,h:3,wall:'#fbf8ef',roof:'#d8752f'});gable(34,3.1,-22,6.6,8.6,2.2,'#d8752f');
for(const x of [-30,-18]){B(x,.25,-RIVER+1.4,6,.5,3,'#8e6a4c');B(x,1.6,-RIVER+1.4,4.6,2.2,2.4,'#f1e2c6');gable(x,2.7,-RIVER+1.4,5.4,3.2,1.2,'#b5533c',1);}
for(const [x,z,s] of [[-60,-18,1.4],[-48,-24,1.3],[-36,-20,1.2],[-8,-30,1.4],[44,-18,1.3],[56,-26,1.4],[-62,26,1.3],[-50,30,1.2],[52,28,1.3],[62,22,1.2],[0,-40,1.5],[30,-40,1.3]])K.tree(x,z,s,rnd()<.5?'#6fa66a':'#83a77b');
K.finish();
// ---------- boats: team colours, rowers on both sides, a helmsman standing at the back ----------
const TEAMS=[{c:'red',th:'แดง',hull:'#a8282a',rim:'#2f5fb5',shirt:'#c8302a'},{c:'blue',th:'น้ำเงิน',hull:'#1d3f8c',rim:'#f0c040',shirt:'#2f4fa8'},
 {c:'green',th:'เขียว',hull:'#3f8a3a',rim:'#f0c040',shirt:'#3f9a3a'},{c:'yellow',th:'เหลือง',hull:'#c89a1e',rim:'#c8302a',shirt:'#f2c440'},
 {c:'purple',th:'ม่วง',hull:'#6a2f8a',rim:'#f2f2f2',shirt:'#8a4fb0'},{c:'orange',th:'ส้ม',hull:'#c8641e',rim:'#1d3f8c',shirt:'#f07a1e'}];
for(const t of TEAMS){B(0,.3,0,10,.42,.9,t.hull);S(5,.32,0,1.7,.22,.45,t.hull,10,5);S(-5,.32,0,1.5,.22,.45,t.hull,10,5);B(0,.54,0,10.2,.06,.96,t.rim);
 tri([5.6,.4,0],[7.0,1.9,0],[6.4,.45,0],'#e8bd4a');S(7.0,1.95,0,.16,.2,.12,'#e8bd4a',8,5);tri([-5.4,.4,0],[-6.6,1.3,0],[-6.2,.4,0],'#e8bd4a');
 t.hullMesh=M();
 for(const sd of [-1,1]){cube(0,.62,sd*.24,.26,.34,.24,t.shirt);cube(0,.86,sd*.24,.2,.2,.2,'#c99a72');cube(0,.98,sd*.24,.22,.06,.22,'#2a211c');
  B(.12,.55,sd*.52,.05,.8,.05,'#a78462');B(.12,.16,sd*.56,.16,.3,.04,'#a78462');t['rower'+sd]=M();}}
const helm=(()=>{person(0,0,PI/2,'#f4efe6',.3);return M();})();
const screenBar=TEAMS.map(t=>{cube(0,0,0,.6,.5,.06,t.hull);return M();});
// LED screens on barges by the bridge, facing the crowd on the south bank
for(const x of [-12,12]){B(x,.3,7.9,9,.6,2,'#3a3d42');for(const dx of [-3,3])C(x+dx,2,7.9,.12,.12,3,'#3a3d42',8);B(x,4.2,7.9,8.4,4.6,.3,'#1d1d1f');B(x,4.2,8.07,7.8,4,.04,'#bfe3ff');}
K.finish();
// ---------- the race: count down, race, winner, next pair ----------
const ROWERS=10,PAIRS=[[0,1],[2,3],[4,5]];
const race={no:0,state:'ready',t:0,boats:[{x:START-6,sp:0,str:1,team:0,done:0},{x:START-6,sp:0,str:1,team:1,done:0}],winner:-1};
function newRace(){race.no++;const [a,b]=PAIRS[(race.no-1)%PAIRS.length];race.state='ready';race.t=0;race.winner=-1;
 race.boats.forEach((bt,i)=>{bt.x=START-6;bt.sp=0;bt.done=0;bt.team=i?b:a;bt.str=.94+rnd()*.12;});}
newRace();
const prog=bt=>Math.min(1,Math.max(0,(bt.x+6-START)/(FINISH-START)));
const $=id=>document.getElementById(id);let uiT=0;
function ui(){const st=race.state==='ready'?'Ready …':race.state==='race'?'Go! Row, row, row!':`The ${TEAMS[race.boats[race.winner].team].c} boat wins!`;
 $('liveRace').textContent='Race '+race.no;if($('liveStatus').textContent!==st)$('liveStatus').textContent=st;
 race.boats.forEach((bt,i)=>{const t=TEAMS[bt.team];$('c'+i).style.background=t.hull;$('n'+i).textContent=t.c[0].toUpperCase()+t.c.slice(1);
  $('b'+i).style.width=(prog(bt)*100).toFixed(1)+'%';$('d'+i).textContent=Math.round((1-prog(bt))*500)+' m';});}
const cap=s=>s[0].toUpperCase()+s.slice(1);
const boatPlace=i=>({id:'boat'+(i+1),icon:'🚣',name:'Boat '+(i+1),th:'เรือลู่ที่ '+(i+1),tag:`Lane ${i+1} · ลู่ที่ ${i+1}`,zoom:22,pitch:.6,lookY:1,
 at:()=>[race.boats[i].x+2,4,LANES[i]],
 text:()=>{const t=TEAMS[race.boats[i].team];return{name:cap(t.c)+' boat',th:'เรือสี'+t.th,en:`This is the ${t.c} boat. The rowers row together.`,thSay:`นี่คือเรือสี${t.th} ฝีพายพายเรือพร้อมกัน`};},
 words:[['row','พาย (เรือ)'],['together','พร้อมกัน']]});
const PLACES=[
 {id:'overview',icon:'🧭',name:'Boat race',th:'ประเพณีแข่งเรือยาว แม่น้ำมูล',tag:'Welcome · ยินดีต้อนรับ',pos:[0,2,0],zoom:80,hidden:true,
  en:'Welcome to the long-boat race on the Mun River! It is after the end of Buddhist Lent.',
  thSay:'ยินดีต้อนรับสู่ประเพณีแข่งเรือยาว แม่น้ำมูล! งานจัดหลังวันออกพรรษา',words:[['race','การแข่งขัน'],['river','แม่น้ำ']]},
 boatPlace(0),boatPlace(1),
 {id:'start',icon:'🚩',name:'Start',th:'จุดปล่อยเรือ',tag:'START · จุดเริ่มต้น',pos:[START,7,0],look:[START,2,0],zoom:30,
  en:'This is the start. The boats wait for the signal.',thSay:'นี่คือจุดปล่อยเรือ เรือรอสัญญาณปล่อยตัว',words:[['start','จุดเริ่มต้น'],['wait','รอ']]},
 {id:'finish',icon:'🏁',name:'Finish line',th:'เส้นชัย',tag:'FINISH · เส้นชัย',pos:[FINISH,8,0],look:[FINISH,2,0],zoom:30,
  en:'This is the finish line. The first boat wins!',thSay:'นี่คือเส้นชัย เรือลำแรกที่เข้าเส้นชัยเป็นผู้ชนะ',words:[['finish','เส้นชัย'],['win','ชนะ']]},
 {id:'bridge',icon:'🌉',name:'Bridge',th:'สะพานข้ามแม่น้ำมูล',tag:'The middle of the course · กลางสนาม',pos:[0,8,-12],look:[0,4,0],zoom:34,
  en:'The boats go under the bridge. People cheer on the bridge.',thSay:'เรือแข่งลอดใต้สะพาน ผู้คนส่งเสียงเชียร์อยู่บนสะพาน',words:[['under','ใต้'],['cheer','เชียร์']]},
 {id:'stands',icon:'📣',name:'River bank',th:'อัฒจันทร์กองเชียร์ริมตลิ่ง',tag:'Fans · กองเชียร์',pos:[-24,4.5,RIVER+3],look:[-24,1.5,RIVER+3],zoom:28,
  en:'Families sit on the steps. They wear their team colours.',thSay:'ครอบครัวนั่งบนขั้นบันได พวกเขาใส่เสื้อสีประจำทีม',words:[['family','ครอบครัว'],['wear','สวม / ใส่']]},
 {id:'screen',icon:'📺',name:'Big screen',th:'จอ LED',tag:'By the bridge · หัวสะพาน',pos:[12,7.2,7.9],look:[12,4,7.9],zoom:22,yaw:.2,
  en:'The big screen shows the race live.',thSay:'จอใหญ่ถ่ายทอดสดการแข่งขัน',words:[['screen','จอ'],['live','สด']]},
 {id:'judges',icon:'⚖️',name:"Judges' raft",th:'แพกรรมการ',tag:'By the finish · ข้างเส้นชัย',pos:[FINISH+4,4,-8],look:[FINISH+4,1.5,-8],zoom:20,
  en:'The judges watch the finish line.',thSay:'กรรมการเฝ้าดูเส้นชัย',words:[['judge','กรรมการ'],['watch','ดู']]},
 {id:'rescue',icon:'🦺',name:'Rescue team',th:'หน่วยกู้ภัย',tag:'On the river bank · ริมตลิ่ง',pos:[-52,3,RIVER-1.3],look:[-52,.8,RIVER-1.3],zoom:18,
  en:'Rescue workers wear orange life jackets. They keep everyone safe.',thSay:'เจ้าหน้าที่กู้ภัยใส่เสื้อชูชีพสีส้ม คอยดูแลให้ทุกคนปลอดภัย',words:[['life jacket','เสื้อชูชีพ'],['safe','ปลอดภัย']]},
 {id:'temple',icon:'🛕',name:'Temple',th:'วัดริมฝั่งตรงข้าม',tag:'Across the river · ฝั่งตรงข้าม',pos:[TX,14,TZ],look:[TX,5,TZ],zoom:44,
  en:'There is a temple with a golden chedi on the other side of the river.',thSay:'มีวัดที่มีเจดีย์สีทองอยู่อีกฝั่งของแม่น้ำ',words:[['temple','วัด'],['other side','อีกฝั่ง']]}];
const GLOW={'#fff1b8':2.2,'#bfe3ff':1.4,'#e8bd4a':.6};
return{places:PLACES,follow:'boat1',glow:GLOW,view:{yaw:.55,pitch:.45,dist:84,target:[0,2,0]},
 status:()=>({race:race.no,state:race.state}),
 render(clock,{calm,rdt:dt}){   // the race follows real time, so it keeps going at the same pace on slow devices
 K.render(clock);
 if(!calm){race.t+=dt;
  if(race.state==='ready'&&race.t>4){race.state='race';race.t=0;}
  if(race.state==='race'){race.boats.forEach((bt,i)=>{const target=bt.done?0:7.6*bt.str*(1+.05*Math.sin(clock*.6+i*2.1));bt.sp+=(target-bt.sp)*Math.min(1,dt*(bt.done?.6:.9));bt.x+=bt.sp*dt;
    if(!bt.done&&bt.x+6>=FINISH){bt.done=1;if(race.winner<0)race.winner=i;}});
   if(race.boats.every(bt=>bt.done)){race.state='done';race.t=0;}}
  if(race.state==='done'){race.boats.forEach(bt=>{bt.sp*=Math.max(0,1-dt*.8);bt.x+=bt.sp*dt;});if(race.t>5)newRace();}}
 else if(race.state==='ready'){race.state='race';race.boats.forEach((bt,i)=>bt.x=-6+i*1.5);}
 race.boats.forEach((bt,i)=>{const t=TEAMS[bt.team],z=LANES[i],moving=race.state==='race'&&!bt.done&&!calm;D(t.hullMesh,model(bt.x,Math.sin(clock*1.4+i)*.03,z,0));
  for(let r=0;r<ROWERS;r++){const ph=clock*6+r*.05,dx=moving?Math.sin(ph)*.14:0,bob=moving?Math.max(0,Math.cos(ph))*.05:0,x=bt.x-4.1+r*.88+dx;
   D(t['rower-1'],model(x,bob,z,0));D(t['rower1'],model(x,bob,z,0));}
  D(helm,model(bt.x-5.0,0,z,0));
  for(const sx of [-12,12])for(let s=0;s<10;s++)if(prog(bt)>s/10)D(screenBar[bt.team],model(sx-3.2+s*.7,i?3.4:4.9,8.12,0));});
 if((uiT-=dt)<=0){uiT=.2;ui();}}};
}});
