'use strict';
/* Map 05 · Thung Si Mueang Candle Festival tour (festivals/tour.html): a 3D model of the Candle Festival in
 * Ubon Ratchathani. Look around, tap a pin and read / listen to one simple English sentence about each place.
 * Layout is approximate (after a teacher's 3D sketch). Built on shared/sq-three.js + shared/props.js, no extra bundle. */
(function(){
const $=id=>document.getElementById(id);
const canvas=$('scene'),pinsBox=$('pins');
function fail(){$('error').hidden=false;}
if(!window.SQ3||!SQ3.webglAvailable||!SQ3.webglAvailable()){fail();return;}
let e;try{e=SQ3.createEngine(canvas,{background:'#dfe9e6',night:'#1a1733',fog:[85,200],shadowCenter:[0,0,0],shadowRadius:34,sun:2.4});}catch(err){fail();return;}
const K=SQProps(e),{B,C,S,M,D,model,tri}=K,LT=e.lathe;
const calm=K.calm(),PI=Math.PI;
// ---------- ground, roads and the parade route (a rounded loop round the candle monument) ----------
const RX=17,RZ=11,R=3.5,ROAD=3.2;
B(0,-.5,0,100,.8,88,'#c9bd98');B(0,-.06,0,100,.15,88,'#a9c78e');
B(0,.03,RZ,2*RX+ROAD,.06,ROAD,'#8d8a83');B(0,.03,-RZ,2*RX+ROAD,.06,ROAD,'#8d8a83');
for(const s of [-1,1])B(s*RX,.03,0,ROAD,.06,2*RZ-ROAD,'#8d8a83');
for(let x=-RX+4;x<=RX-4;x+=2.4)for(const z of [-RZ,RZ])B(x,.07,z,1.1,.02,.12,'#f4efe6');
for(let z=-RZ+4;z<=RZ-4;z+=2.4)for(const x of [-RX,RX])B(x,.07,z,.12,.02,1.1,'#f4efe6');
B(0,.05,0,14,.06,9,'#e6d8b6');B(0,.05,RZ+3.9,30,.06,3.4,'#e6d8b6');
const SEG=[];{const L1=2*(RX-R),L2=2*(RZ-R),Q=R*PI/2;
 const line=(x,z,dx,dz,len)=>SEG.push({len,at:s=>[x+dx*s,z+dz*s,dx,dz]});
 const arc=(cx,cz,a0)=>SEG.push({len:Q,at:s=>{const a=a0-s/R;return[cx+Math.cos(a)*R,cz+Math.sin(a)*R,Math.sin(a),-Math.cos(a)];}});
 line(-RX+R,RZ,1,0,L1);arc(RX-R,RZ-R,PI/2);line(RX,RZ-R,0,-1,L2);arc(RX-R,-RZ+R,0);
 line(RX-R,-RZ,-1,0,L1);arc(-RX+R,-RZ+R,-PI/2);line(-RX,-RZ+R,0,1,L2);arc(-RX+R,RZ-R,-PI);}
const LEN=SEG.reduce((a,s)=>a+s.len,0);
function along(d){d=((d%LEN)+LEN)%LEN;for(const s of SEG){if(d<=s.len)return s.at(d);d-=s.len;}return SEG[0].at(0);}
// a little seeded random, so the crowd and trees are the same on every visit
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
// ---------- spectators along the route (static), lamps and trees ----------
const SHIRTS=['#d9534f','#4f8fa8','#f2e6d0','#7aa66e','#b98bd1','#e9806e','#f4efe6','#6fb0d6','#c8434b','#3d7a63'];
// a flat 12-triangle box (people are many, so they stay cheap for weak phones)
function cube(x,y,z,w,h,d,col,ry=0){const c=Math.cos(ry),n=Math.sin(ry),P=(a,b,k)=>[x+a*w/2*c+k*d/2*n,y+b*h/2,z-a*w/2*n+k*d/2*c];
 const v=[P(-1,-1,-1),P(1,-1,-1),P(1,1,-1),P(-1,1,-1),P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1)];
 for(const [a,b,q,r] of [[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]]){tri(v[a],v[b],v[q],col);tri(v[a],v[q],v[r],col);}}
function person(x,z,ry,shirt,y=0){cube(x,y+.25,z,.3,.5,.22,'#3f4f6a',ry);cube(x,y+.62,z,.36,.34,.26,shirt,ry);cube(x,y+.92,z,.26,.26,.24,'#d7a77d',ry);cube(x,y+1.08,z,.28,.08,.26,'#2f2925',ry);}
for(const [x0,z0,dx,dz,len] of [[-RX+R,RZ,1,0,2*(RX-R)],[RX,RZ-R,0,-1,2*(RZ-R)],[RX-R,-RZ,-1,0,2*(RX-R)],[-RX,-RZ+R,0,1,2*(RZ-R)]]){
 const nx=dz,nz=-dx;   // the outside of the loop
 for(let s=.4;s<len;s+=.85)for(const [off,keep] of [[2.35,.62],[3.05,.45],[-2.35,.32]]){
  const x=x0+dx*s+nx*off,z=z0+dz*s+nz*off;if(rnd()>keep)continue;
  if(off>0&&z>RZ&&Math.abs(x)<12)continue;   // the grandstand is here
  person(x+(rnd()-.5)*.25,z+(rnd()-.5)*.25,Math.atan2(nx,nz),SHIRTS[(rnd()*SHIRTS.length)|0]);}
 for(let s=3;s<len;s+=6.5)K.lamp(x0+dx*s-nx*2.9,z0+dz*s-nz*2.9,'#fff1b8');}
K.finish();
for(const [x,z,s] of [[-24,13,1.4],[-21,17,1.2],[-14,17.5,1.3],[14,17.5,1.3],[21,17,1.2],[24,12,1.4],[-24,-13,1.3],[-12,-23.5,1.2],[12,-23.5,1.2],[24,-21,1.3],
 [-31,8,1.2],[-33,-9,1.3],[-23,-21,1.4],[31,-8,1.3],[33,11,1.2],[-6,22,1.1],[6,22,1.1],[-9,-7.2,.9],[9,-7.2,.9],[-9,7,.9],[9,7,.9]])K.tree(x,z,s,rnd()<.5?'#6fa66a':'#83a77b');
for(const [x,z] of [[-27,15],[27,16],[-29,-17],[29,-15]])K.palm(x,z,1.3);
K.finish();
// ---------- grandstand (south): stepped seats, a red roof and people watching ----------
const GZ=RZ+5.6;
for(let i=0;i<4;i++){const h=(i+1)*.55;B(0,h/2,GZ+i*1.1,22,h,1.1,'#d8d2c2');B(0,h+.03,GZ+i*1.1-.3,22,.06,.5,'#b9b2a1');}
B(0,1.6,GZ+4.5,22.4,3.2,.3,'#c9c2b0');
for(const x of [-10.8,-3.6,3.6,10.8])for(const z of [GZ-.6,GZ+4.3])C(x,2.4,z,.12,.12,4.8,'#f4efe6',8);
B(0,4.9,GZ+1.85,23,.25,6,'#c8434b');B(0,4.75,GZ-1.15,23.2,.3,.2,'#e0a64b');
for(let i=0;i<4;i++)for(let x=-10;x<=10;x+=.8)if(rnd()<.72)person(x+(rnd()-.5)*.2,GZ+i*1.1,PI,SHIRTS[(rnd()*SHIRTS.length)|0],(i+1)*.55-.2);
for(const x of [-11.2,11.2])K.flag(x,GZ-1.2);
K.finish();
// ---------- City Pillar Shrine (north-east): a white hall with a red stepped roof and a gold top ----------
const SX=20,SZ=-16;
B(SX,.4,SZ,6,.8,6,'#f1ead8');B(SX,.85,SZ,6.3,.1,6.3,'#e0a64b');for(const s of [-1,1])B(SX,.45,SZ+s*3.4,2,.3,.9,'#e6dfcc');
B(SX,2.2,SZ,3.6,2.6,3.6,'#f8f4e8');B(SX,2.0,SZ+1.82,1.2,2,.06,'#8a3b3f');B(SX,2.0,SZ-1.82,1.2,2,.06,'#8a3b3f');
for(const [dx,dz] of [[-1.9,-1.9],[1.9,-1.9],[-1.9,1.9],[1.9,1.9]])C(SX+dx,2.2,SZ+dz,.18,.18,2.6,'#e0a64b',8);
LT([[3.2,0],[3.2,.25],[2.3,.75],[2.2,.95],[1.5,1.5],[1.4,1.7],[.8,2.3],[.7,2.45],[.3,3.3],[.08,4.3],[0,4.6]],SX,3.5,SZ,'#c8434b',4);
C(SX,8.3,SZ,.08,.14,.8,'#e8bd4a',8);S(SX,8.8,SZ,.16,.22,.16,'#e8bd4a',8,5);
for(let a=0;a<8;a++){const x=SX+Math.cos(a*PI/4)*4.2,z=SZ+Math.sin(a*PI/4)*4.2;C(x,.5,z,.1,.1,1,'#f4efe6',6);S(x,1.05,z,.14,.14,.14,'#e8bd4a',6,4);}
K.finish();
// ---------- food and gift stalls (north) with a string of light bulbs ----------
const MZ0=-RZ-6;const TENT=[['#d8535a','#f6f3ea'],['#f0c050','#f6f3ea'],['#3c6fb0','#f6f3ea'],['#2f9a7a','#f6f3ea']];
for(let i=0,x=-15;x<=15;x+=3.4,i++)K.stall({x,z:MZ0,w:2.6,d:1.6,awning:TENT[i%4],goods:[['#f2c14e','#e9806e','#7aa66e'],['#f4efe6','#c48a22','#e9a6c0']][i%2]});
for(let x=-16;x<=16;x+=4)C(x,1.6,MZ0+1.4,.04,.04,3.2,'#5b6168',6);B(0,3.15,MZ0+1.4,32,.03,.03,'#5b6168');
for(let x=-15.6;x<=15.6;x+=1.2)S(x,3.0,MZ0+1.4,.09,.11,.09,'#ffd36e',6,4);
K.finish();
// a pitched roof: ridge along z (axis 0) or along x (axis 1); the two gable ends are gold
function gable(x,y,z,w,d,h,col,axis=0){const P=(a,b,k)=>axis?[x+k*d/2,y+b,z+a*w/2]:[x+a*w/2,y+b,z+k*d/2];
 const a=P(-1,0,-1),b=P(1,0,-1),c=P(1,0,1),f=P(-1,0,1),r1=P(0,h,-1),r2=P(0,h,1);
 tri(a,f,r2,col);tri(a,r2,r1,col);tri(b,r1,r2,col);tri(b,r2,c,col);tri(a,r1,b,'#e8bd4a');tri(f,c,r2,'#e8bd4a');}
// ---------- Ho Trai (west): an old wooden library in a pond ----------
const HX=-29,HZ=-2;
B(HX,.02,HZ,11.2,.08,11.2,'#bfae8a');K.water(HX,HZ,10,10,'#6aa9c4');K.solid(HX,HZ,10,10);
for(const [dx,dz] of [[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7],[0,-1.7],[0,1.7],[-1.7,0],[1.7,0]])C(HX+dx,.75,HZ+dz,.14,.14,1.5,'#5b4636',8);
B(HX,1.55,HZ,4.4,.2,4.4,'#8e6a4c');B(HX,2.55,HZ,3.4,1.8,3.4,'#6b4f3a');
for(const s of [-1,1]){B(HX,2.55,HZ+s*1.71,.9,1.3,.04,'#3f2f25');B(HX+s*1.71,2.55,HZ,.04,1.0,.7,'#3f2f25');}
B(HX,3.5,HZ,4.0,.12,4.0,'#e0a64b');
gable(HX,3.55,HZ,4.6,4.6,1.3,'#4f3a2c',0);gable(HX,3.55,HZ,4.6,4.6,1.3,'#4f3a2c',1);gable(HX,4.55,HZ,2.4,3.2,1.2,'#5b4636',0);gable(HX,4.55,HZ,2.4,3.2,1.2,'#5b4636',1);
C(HX,6.1,HZ,.05,.12,.8,'#e8bd4a',6);S(HX,6.55,HZ,.1,.14,.1,'#e8bd4a',6,4);
B(HX+4.4,1.0,HZ,5.2,.14,1.0,'#a78462');for(const s of [-1,1])B(HX+4.4,1.3,HZ+s*.5,5.2,.06,.06,'#8e7052');
K.finish();
// ---------- Wat Si Ubon Rattanaram (east): a white ordination hall with orange and green roofs ----------
const WX=29,WZ=1;
B(WX,.45,WZ,7.4,.9,12,'#efe7d4');B(WX,.95,WZ,7.6,.1,12.2,'#e0a64b');
B(WX,2.6,WZ,5.0,3.2,9.4,'#fbf8ef');
for(let i=0;i<6;i++)for(const s of [-1,1])C(WX+s*3.1,2.6,WZ-4.3+i*1.72,.2,.2,3.2,'#fbf8ef',10);
for(let i=0;i<5;i++)for(const s of [-1,1])B(WX+s*2.52,2.8,WZ-3.4+i*1.7,.04,1.4,.7,'#7c4a2a');
gable(WX,4.2,WZ,7.4,10.4,1.7,'#d8752f');gable(WX,4.9,WZ,5.4,11.6,1.9,'#2f7a5a');gable(WX,5.6,WZ,3.4,12.6,2.0,'#d8752f');
for(const s of [-1,1]){const z=WZ+s*6.3;tri([WX,7.6,z],[WX,8.5,z+s*.5],[WX,7.9,z+s*.1],'#e8bd4a');}
B(WX-4.4,.35,WZ,1.6,.7,3.2,'#efe7d4');
K.finish();
// ---------- the candle monument (centre), after the one at Thung Si Mueang: a golden boat with a Garuda prow,
//            a lotus base, a tall carved wax candle and a tiered spire. Built small, drawn ×2.4. ----------
const MS=2.4;
const monument=(()=>{B(0,.35,0,4.6,.7,2.6,'#d9c49a');B(0,.74,0,4.8,.08,2.8,'#e0a64b');for(let i=0;i<9;i++)S(-2.0+i*.5,.42,1.31,.14,.2,.03,'#c48a22',6,3);
 B(0,1.05,0,3.4,.55,1.2,'#c48a22');B(0,1.36,0,3.5,.08,1.3,'#e0a64b');
 for(const z of [-.66,.66])for(let i=0;i<7;i++)tri([-1.5+i*.5,1.4,z],[-1.2+i*.5,1.4,z],[-1.38+i*.5,1.78,z],'#e8bd4a');
 tri([-1.7,.8,-.2],[-1.7,1.4,-.2],[-2.7,3.0,-.2],'#c48a22');tri([-1.7,.8,.2],[-2.7,3.0,.2],[-1.7,1.4,.2],'#c48a22');tri([-1.7,1.4,0],[-2.4,3.4,0],[-2.7,3.0,0],'#e8bd4a');
 C(1.85,1.6,0,.24,.36,.9,'#c48a22',12);C(1.85,2.3,0,.3,.22,.6,'#e8bd4a',12);S(1.85,2.75,0,.24,.24,.24,'#e8bd4a',10,6);
 C(2.1,2.72,0,.03,.09,.36,'#d9a33a',6);LT([[0,0],[.2,0],[.2,.1],[.14,.22],[.15,.32],[.09,.5],[.03,.74],[0,.8]],1.85,2.95,0,'#e8bd4a',12);
 for(const s of [-1,1])tri([1.75,1.9,s*.25],[1.3,3.1,s*.9],[1.1,2.0,s*.5],'#d9a33a');
 for(const [x,z] of [[-1.1,.3],[-1.1,-.3],[1.1,.3],[1.1,-.3]]){C(x,1.62,z,.1,.16,.36,'#e8bd4a',8);S(x,1.9,z,.08,.08,.08,'#e8bd4a',8,5);C(x,2.05,z,0,.06,.2,'#d9a33a',6);}
 LT([[0,0],[.88,0],[.92,.12],[.72,.24],[.64,.44],[.78,.66],[.8,.94],[.64,1.14],[.48,1.26],[.42,1.44],[.52,1.54],[.36,1.66]],0,1.4,0,'#e8bd4a',24);
 for(let i=0;i<8;i++){const a=i*PI/4;S(Math.cos(a)*.8,2.15,Math.sin(a)*.8,.07,.1,.07,'#d9a33a',6,4);}
 const COL=3.0,CB=3.06;C(0,CB+COL/2,0,.3,.36,COL,'#f2c14e',20);for(let i=0;i<=6;i++)C(0,CB+.1+i*COL/6.3,0,.37,.37,.07,'#d9a33a',20);
 for(let i=0;i<5;i++)for(let j=0;j<6;j++){const a=j*PI/3+(i%2)*.52;S(Math.cos(a)*.34,CB+.35+i*.55,Math.sin(a)*.34,.06,.12,.06,'#e8bd4a',6,4);}
 LT([[0,0],[.32,0],[.42,.12],[.34,.24],[.43,.4],[.3,.6],[.36,.72],[.24,.92],[.28,1.04],[.17,1.28],[.2,1.4],[.11,1.64],[.12,1.72],[.04,1.96],[0,2.1]],0,CB+COL,0,'#e8bd4a',16);
 return M();})();
const TOP=8.16*MS;K.solid(0,0,4.8*MS,2.8*MS);
const glow=(()=>{S(0,0,0,.14,.22,.14,'#ffd36e',8,5);S(0,0,0,.26,.34,.26,'#fff1b8',8,5);return M();})();
// ---------- the parade: carved and stamped candle floats, each with three dancers ----------
const floatMesh=kind=>{B(0,.28,0,1.2,.3,.62,kind?'#7a2f5c':'#5a2a7a');B(0,.46,0,1.26,.06,.68,'#e0a64b');for(const x of [-.42,.42])for(const z of [-.32,.32])C(x,.14,z,.13,.13,.06,'#3f3a35',10);
 const wax=kind?'#ffd36b':'#f2c14e';C(0,1.0,0,.16,.19,1.0,wax,14);for(const y of [.62,.95,1.3])C(0,y,0,.2,.2,.05,'#d9a33a',14);
 if(kind)for(let i=0;i<4;i++)for(let j=0;j<6;j++){const a=j*1.047+(i%2)*.52;S(Math.cos(a)*.17,.7+i*.18,Math.sin(a)*.17,.035,.035,.035,'#e0a64b',5,3);}   // stamped wax pieces
 else for(let i=0;i<3;i++)S(.17,.78+i*.2,0,.03,.07,.08,'#c48a22',5,3);   // carved lines
 LT([[0,0],[.2,0],[.14,.16],[.15,.24],[.06,.44],[0,.5]],0,1.5,0,'#e8bd4a',10);S(0,2.08,0,.06,.1,.06,'#ffd36e',6,4);
 for(const s of [-1,1])tri([-.6,.5,s*.31],[.6,.5,s*.31],[.55,.85,s*.31],'#e8bd4a');return M();};
const floats=[floatMesh(0),floatMesh(1)];const FS=2.1,NF=4,GAP=LEN/NF;
const dancers=['#d64f8a','#8a2a7a','#3a3a9a'].map(c=>{C(0,.35,0,.12,.24,.7,c,8);C(0,.8,0,.12,.13,.3,'#e0a64b',8);S(0,1.04,0,.1,.11,.1,'#c99a72',8,5);C(0,1.22,0,0,.07,.22,'#e8bd4a',6);return M();});
const bunting=[K.bunting(-11,11,4.6,GZ-1.3,['#c8434b','#f2c14e','#4f8fa8','#f6f3ea'])];
// ---------- places to visit: one simple English sentence each, with Thai ----------
const PLACES=[
 {id:'overview',icon:'🧭',name:'Thung Si Mueang',th:'ทุ่งศรีเมือง',tag:'Welcome · ยินดีต้อนรับ',pos:[0,2,0],zoom:62,hidden:true,
  en:'Welcome to Thung Si Mueang in Ubon Ratchathani! The Candle Festival is in July, the day before Buddhist Lent.',
  thSay:'ยินดีต้อนรับสู่ทุ่งศรีเมือง จังหวัดอุบลราชธานี! งานแห่เทียนพรรษาจัดในเดือนกรกฎาคม ก่อนวันเข้าพรรษา 1 วัน',
  words:[['festival','เทศกาล'],['parade','ขบวนแห่']]},
 {id:'monument',icon:'🕯️',name:'Candle monument',th:'ต้นเทียนจำลองกลางทุ่งศรีเมือง',tag:'The symbol of the festival · สัญลักษณ์ของงาน',pos:[0,TOP+1.5,0],look:[0,9,0],zoom:40,
  en:'This is the big candle monument. It stands on a golden boat with a Garuda at the front.',
  thSay:'นี่คือต้นเทียนจำลองขนาดใหญ่ ตั้งอยู่บนเรือสีทองที่มีครุฑอยู่ด้านหน้า',words:[['candle','เทียน'],['boat','เรือ']]},
 {id:'carved',icon:'🪔',name:'Carved candle float',th:'ต้นเทียนประเภทแกะสลัก',tag:'In the parade · ในขบวนแห่',float:0,zoom:20,
  en:'This candle is carved. People carve pictures on the wax.',
  thSay:'ต้นเทียนนี้เป็นแบบแกะสลัก ผู้คนแกะสลักลวดลายลงบนขี้ผึ้ง',words:[['carve','แกะสลัก'],['wax','ขี้ผึ้ง']]},
 {id:'stamped',icon:'🏵️',name:'Stamped candle float',th:'ต้นเทียนประเภทติดพิมพ์',tag:'In the parade · ในขบวนแห่',float:1,zoom:20,
  en:'This candle is stamped. People press wax onto moulds with Thai patterns and stick the patterns on the candle.',
  thSay:'ต้นเทียนนี้เป็นแบบติดพิมพ์ ผู้คนกดขี้ผึ้งลงบนแม่พิมพ์ลายไทย แล้วนำลวดลายมาติดบนต้นเทียน',words:[['mould','แม่พิมพ์'],['stick','ติด']]},
 {id:'grandstand',icon:'🪑',name:'Grandstand',th:'อัฒจันทร์ชมขบวนแห่',tag:'Watch the parade · จุดชมขบวน',pos:[0,6.2,GZ+1.5],look:[0,2,GZ],zoom:30,
  en:'People sit here and watch the parade.',thSay:'ผู้คนนั่งตรงนี้และชมขบวนแห่',words:[['sit','นั่ง'],['watch','ดู / ชม']]},
 {id:'shrine',icon:'🙏',name:'City Pillar Shrine',th:'ศาลหลักเมืองอุบลราชธานี',tag:'A holy place · สิ่งศักดิ์สิทธิ์',pos:[SX,9.8,SZ],look:[SX,3,SZ],zoom:26,
  en:'This is the City Pillar Shrine. People come here to pray.',thSay:'นี่คือศาลหลักเมือง ผู้คนมาที่นี่เพื่อสักการะ',words:[['shrine','ศาล'],['pray','สวดมนต์ / สักการะ']]},
 {id:'market',icon:'🍢',name:'Food stalls',th:'ซุ้มอาหารและของที่ระลึก',tag:'The festival market · ตลาดงานเทศกาล',pos:[0,4.4,MZ0],look:[0,1,MZ0],zoom:28,
  en:'There are food stalls and gift shops. You can buy sticky rice and grilled chicken here.',
  thSay:'มีร้านอาหารและร้านของที่ระลึก คุณซื้อข้าวเหนียวและไก่ย่างได้ที่นี่',words:[['stall','ร้าน / แผงขายของ'],['buy','ซื้อ']]},
 {id:'hotrai',icon:'📜',name:'Ho Trai (old library)',th:'หอไตรวัดทุ่งศรีเมือง',tag:'Near the park · ใกล้ทุ่งศรีเมือง',pos:[HX,8.6,HZ],look:[HX,3,HZ],zoom:26,
  en:'This is an old library on a pond. The water keeps insects away from the old books.',
  thSay:'นี่คือหอไตรเก่าแก่กลางสระน้ำ น้ำช่วยกันแมลงไม่ให้เข้าไปกัดคัมภีร์ใบลาน',words:[['library','ห้องสมุด / หอไตร'],['pond','สระน้ำ']]},
 {id:'wat',icon:'🛕',name:'Wat Si Ubon Rattanaram',th:'วัดศรีอุบลรัตนาราม',tag:'Near the park · ใกล้ทุ่งศรีเมือง',pos:[WX,9.6,WZ],look:[WX,3,WZ],zoom:30,
  en:'This is Wat Si Ubon Rattanaram. It has a famous Buddha image.',
  thSay:'นี่คือวัดศรีอุบลรัตนาราม มีพระแก้วบุษราคัม พระพุทธรูปที่มีชื่อเสียง',words:[['temple','วัด'],['famous','มีชื่อเสียง']]}];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// a row of place buttons (always reachable by keyboard and screen readers) plus pins floating over the 3D places
const listEls=PLACES.map((p,i)=>{const b=document.createElement('button');b.type='button';b.className='place';b.dataset.go=p.id;
 b.innerHTML=`<span aria-hidden="true">${p.icon}</span><b>${esc(p.name)}</b>`;b.addEventListener('click',()=>select(i));$('placeList').appendChild(b);return b;});
const pinEls=PLACES.map((p,i)=>{if(p.hidden)return null;const b=document.createElement('button');b.className='pin';b.type='button';b.dataset.place=p.id;
 b.innerHTML=`<span aria-hidden="true">${p.icon}</span><b>${esc(p.name)}</b>`;b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.addEventListener('click',()=>select(i));pinsBox.appendChild(b);return b;});
// ---------- the info sheet and its voice ----------
const synth=window.speechSynthesis,canSpeak=!!(synth&&window.SpeechSynthesisUtterance);
let voice=null;function pickVoice(){if(!canSpeak)return;const v=synth.getVoices();voice=v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null;}
if(canSpeak){pickVoice();synth.addEventListener&&synth.addEventListener('voiceschanged',pickVoice);}
function say(text){if(!canSpeak)return;synth.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=.85;if(voice)u.voice=voice;synth.speak(u);}
addEventListener('pagehide',()=>canSpeak&&synth.cancel());
let selected=0;
function fillSheet(p){$('placeTag').textContent=p.tag;$('placeName').textContent=p.name;$('placeTh').textContent=p.th;
 $('placeSay').textContent=p.en;$('placeSayTh').textContent=p.thSay;
 $('placeWords').innerHTML=p.words.map(([w,t])=>`<li><b lang="en">${esc(w)}</b> <span class="th" lang="th">${esc(t)}</span></li>`).join('');
 $('homeBtn').hidden=p.id==='overview';}
$('listen').hidden=!canSpeak;$('listen').addEventListener('click',()=>say(PLACES[selected].en));
// ---------- camera: drag to turn, pinch or scroll to zoom, tap a pin to fly there ----------
const narrow=()=>innerWidth<700;
const cam={x:0,y:2,z:0,yaw:.42,pitch:.5,dist:68},goal={...cam};
function select(i){selected=i;const p=PLACES[i];fillSheet(p);
 const l=p.look||p.pos||[0,2,0];if(p.float===undefined){goal.x=l[0];goal.y=l[1];goal.z=l[2];}
 goal.dist=p.zoom*(narrow()?1.3:1);if(p.id==='overview'){goal.yaw=.42;goal.pitch=.5;}else if(p.float!==undefined)goal.pitch=Math.max(goal.pitch,.8);
 pinEls.forEach((b,j)=>b&&b.classList.toggle('on',j===i));listEls.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
 if(calm)Object.assign(cam,goal);}
$('homeBtn').addEventListener('click',()=>select(0));
$('followBtn').addEventListener('click',()=>select(2));
const ptr=new Map();let pinch=0,moved=0;
canvas.addEventListener('pointerdown',ev=>{canvas.setPointerCapture(ev.pointerId);ptr.set(ev.pointerId,[ev.clientX,ev.clientY]);moved=0;
 if(ptr.size===2){const [a,b]=[...ptr.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);}});
canvas.addEventListener('pointermove',ev=>{const p=ptr.get(ev.pointerId);if(!p)return;const dx=ev.clientX-p[0],dy=ev.clientY-p[1];p[0]=ev.clientX;p[1]=ev.clientY;
 if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(pinch/d);pinch=d;return;}
 moved+=Math.abs(dx)+Math.abs(dy);goal.yaw-=dx*.006;goal.pitch=Math.min(1.35,Math.max(.12,goal.pitch+dy*.004));});
const up=ev=>{ptr.delete(ev.pointerId);if(ptr.size<2)pinch=0;};
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
canvas.addEventListener('wheel',ev=>{ev.preventDefault();zoom(Math.exp(ev.deltaY*.0012));},{passive:false});
function zoom(k){goal.dist=Math.min(110,Math.max(10,goal.dist*k));}
addEventListener('keydown',ev=>{if(ev.target.closest&&ev.target.closest('input,textarea'))return;const k=ev.key;
 if(k==='ArrowLeft'||k==='q')goal.yaw+=.15;else if(k==='ArrowRight'||k==='e')goal.yaw-=.15;
 else if(k==='ArrowUp')goal.pitch=Math.min(1.35,goal.pitch+.08);else if(k==='ArrowDown')goal.pitch=Math.max(.12,goal.pitch-.08);
 else if(k==='+'||k==='=')zoom(.85);else if(k==='-')zoom(1.18);else return;ev.preventDefault();});
$('zoomIn').addEventListener('click',()=>zoom(.8));$('zoomOut').addEventListener('click',()=>zoom(1.25));
// ---------- day and night ----------
let night=0,nightGoal=0;
const GLOW={'#ffd36e':2.4,'#fff1b8':2.2,'#f2c14e':.8,'#ffd36b':.8,'#e8bd4a':.75,'#d9a33a':.5,'#e0a64b':.35};
$('nightBtn').addEventListener('click',()=>{nightGoal=nightGoal?0:1;const b=$('nightBtn');b.setAttribute('aria-pressed',String(!!nightGoal));
 b.textContent=nightGoal?'☀️':'🌙';b.setAttribute('aria-label',nightGoal?'Switch to day':'Switch to night');document.body.classList.toggle('is-night',!!nightGoal);});
// ---------- frame loop ----------
const floatAt=[[0,0,0],[0,0,0]];let last=performance.now(),clock=0;
function frame(now){const dt=Math.min(.1,(now-last)/1000);last=now;clock+=dt;
 const p=PLACES[selected];if(p.float!==undefined){const f=floatAt[p.float];goal.x=f[0];goal.y=2.5;goal.z=f[2];}
 const k=calm?1:Math.min(1,dt*4);for(const key of ['x','y','z','yaw','pitch','dist'])cam[key]+=(goal[key]-cam[key])*k;
 if(Math.abs(nightGoal-night)>.001){night+=(nightGoal-night)*(calm?1:Math.min(1,dt*2.5));if(Math.abs(nightGoal-night)<.01)night=nightGoal;e.setNight(night,GLOW);}
 const r=cam.dist,cp=Math.cos(cam.pitch),eye=[cam.x+Math.sin(cam.yaw)*r*cp,cam.y+Math.sin(cam.pitch)*r,cam.z+Math.cos(cam.yaw)*r*cp];
 const proj=e.perspective(.8,innerWidth/innerHeight,.5,320);if(narrow())proj[9]=-.2;else proj[8]=-.22;   // keep the place in view beside / above the info card
 e.begin(e.mul(proj,e.lookAt(eye,[cam.x,cam.y,cam.z])));e.setTime(clock);
 K.render(clock);for(const b of bunting)D(b);D(monument,model(0,0,0,0,MS));
 if(night>.4)D(glow,model(0,TOP+.4+(calm?0:Math.sin(clock*5)*.05),0,0,MS));
 const run=calm?0:clock*1.25;
 for(let i=0;i<NF;i++){const d=run-i*GAP,[x,z,dx,dz]=along(d);D(floats[i%2],model(x,0,z,Math.atan2(-dz,dx),FS));if(i<2)floatAt[i]=[x,0,z];
  for(let j=0;j<3;j++){const [px,pz,ex,ez]=along(d-2.6-j*1.0),side=(j-1)*.75,hop=calm?0:Math.abs(Math.sin(clock*3+i+j))*.1;
   D(dancers[(i+j)%3],model(px-ez*side,hop,pz+ex*side,Math.atan2(ex,ez)+(calm?0:Math.sin(clock*2+j)*.4),1.25));}}
 PLACES.forEach((q,i)=>{const b=pinEls[i];if(!b)return;const at=q.float!==undefined?[floatAt[q.float][0],FS*2.4,floatAt[q.float][2]]:q.pos;
  const s=e.project(at[0],at[1],at[2]);b.hidden=!s.visible;if(s.visible)b.style.transform=`translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) translate(-50%,-100%)`;});
 e.end();requestAnimationFrame(frame);}
select(0);requestAnimationFrame(frame);
window.tourStatus=()=>({...e.status(),selected:PLACES[selected].id,night,places:PLACES.map(p=>p.id)});
})();
