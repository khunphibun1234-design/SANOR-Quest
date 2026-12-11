'use strict';
/* Map 05 · Ubon Festivals: a school festival fair with a festival calendar at the gate, a Thai sweets stall,
 * a river pier for Loy Krathong, a long-boat race on the Mun River, a Candle Festival monument with a moving candle parade, a candle carving yard (Ubon Ratchathani)
 * and a bamboo launch tower with a village rocket for the Rocket Festival (Bun Bang Fai).
 * Places: content/worlds/10-festivals.json */
window.buildFestivalsWorld=function(e){
const K=SQProps(e),{B,C,S,M,D,model,tri}=K;
K.ground('#a9c78e');K.paving(0,1.6,2.0,11.4,'#e6d8b6');K.paving(-3.6,-3.4,5.6,1.6,'#e6d8b6');K.paving(3.0,-3.4,4.4,1.6,'#e6d8b6');K.paving(-3.4,4.2,5.0,1.6,'#e6d8b6');K.finish();
K.fence({color:'#f3e6c8'});
// festival gate (front): red posts, a gold beam and a row of little lanterns
for(const x of [-2.2,2.2]){C(x,1.6,7.9,.13,.13,3.2,'#c8434b',8);K.solid(x,7.9,.4,.4);}B(0,3.2,7.9,5,.4,.24,'#e0a64b');B(0,3.2,7.77,4.2,.26,.02,'#c8434b');
// festival calendar at the gate (front, centre): five coloured festival tiles under a month strip
for(const x of [-1.1,1.1])C(x,.9,6.6,.06,.06,1.8,'#8e7052',8);B(0,1.5,6.6,2.6,1.0,.1,'#8a3b3f');
for(const z of [6.54,6.66]){for(const [i,c] of ['#6fb0d6','#b98bd1','#f2c14e','#7aa66e','#f2a14e'].entries())B(-.96+i*.48,1.45,z,.38,.5,.02,c);B(0,1.84,z,2.2,.12,.02,'#f4e7c2');}
K.solid(0,6.6,2.8,.4);
// Thai sweets stall (west, front): a pink awning, a khanom krok pan and two tables
K.stall({x:-7.6,z:4.2,w:2.2,d:1.4,awning:['#e9a6c0','#f6f3ea'],goods:['#f2c14e','#f4efe6','#7aa66e']});
C(-6.9,1.12,4.6,.32,.32,.06,'#3f3a35',14);for(let i=0;i<6;i++){const a=i*1.047;S(-6.9+Math.cos(a)*.18,1.17,4.6+Math.sin(a)*.18,.05,.03,.05,'#f4efe6',6,3);}
K.table(-5.4,6.4);K.table(-7.6,6.8);
// river and pier (east, front): Loy Krathong
K.finish();K.water(8.0,4.6,2.6,7.0,'#6aa9c4');K.solid(8.0,4.6,2.6,7.0);
B(6.0,.2,4.4,1.6,.16,1.6,'#a78462');for(const [x,z] of [[5.3,3.7],[6.7,3.7],[5.3,5.1],[6.7,5.1]])C(x,.3,z,.06,.06,.6,'#8e7052',6);
K.table(5.0,6.8,'#e5cda5');for(const dx of [-.25,.25]){C(5.0+dx,.82,6.8,.16,.12,.08,'#7aa66e',10);S(5.0+dx,.9,6.8,.06,.06,.06,'#f4a3b8',6,4);}
// long-boat race on the Mun River (west, back): a stretch of river, a finish post with flags and a judges' tent
K.finish();K.water(-6.9,-6.5,4.8,3.4,'#6aa9c4');K.solid(-6.9,-6.5,4.8,3.4);
B(-6.9,.06,-4.7,4.8,.12,.2,'#bfae8a');B(-6.9,.06,-8.3,4.8,.12,.2,'#bfae8a');   // river banks
C(-4.7,1.3,-8.4,.06,.06,2.6,'#8e6a4c',6);B(-4.7,2.4,-8.4,.06,.5,.7,'#c8434b');B(-4.7,2.4,-8.0,.06,.5,.1,'#f6f3ea');   // finish post and flag
for(const x of [-8.9,-7.3])for(const z of [-4.1,-3.5])C(x,1.0,z,.05,.05,2.0,'#8e6a4c',6);B(-8.1,2.05,-3.8,1.9,.1,.9,'#2d3f7c');B(-8.1,.75,-3.8,1.4,.06,.5,'#c19a70');K.solid(-8.1,-3.8,1.9,.9);   // judges' tent
// Candle Festival monument (back, centre), after the one at Thung Si Mueang, Ubon Ratchathani: a golden boat with a
// Garuda prow and a swept stern on a carved plinth, a lotus base, a tall carved wax candle and a tiered spire
const MX=0,MZ=-6.4,LT=K.lathe||e.lathe;
B(MX,.35,MZ,4.6,.7,2.6,'#d9c49a');B(MX,.74,MZ,4.8,.08,2.8,'#e0a64b');for(let i=0;i<9;i++)S(MX-2.0+i*.5,.42,MZ+1.31,.14,.2,.03,'#c48a22',6,3);   // plinth with carved panels
B(MX,1.05,MZ,3.4,.55,1.2,'#c48a22');B(MX,1.36,MZ,3.5,.08,1.3,'#e0a64b');   // boat hull with a gold gunwale
for(const z of [MZ-.66,MZ+.66])for(let i=0;i<7;i++)tri([MX-1.5+i*.5,1.4,z],[MX-1.2+i*.5,1.4,z],[MX-1.38+i*.5,1.78,z],'#e8bd4a');   // flame crests
tri([MX-1.7,.8,MZ-.2],[MX-1.7,1.4,MZ-.2],[MX-2.7,3.0,MZ-.2],'#c48a22');tri([MX-1.7,.8,MZ+.2],[MX-2.7,3.0,MZ+.2],[MX-1.7,1.4,MZ+.2],'#c48a22');   // swept stern blade
tri([MX-1.7,1.4,MZ],[MX-2.4,3.4,MZ],[MX-2.7,3.0,MZ],'#e8bd4a');
C(MX+1.85,1.6,MZ,.24,.36,.9,'#c48a22',12);C(MX+1.85,2.3,MZ,.3,.22,.6,'#e8bd4a',12);S(MX+1.85,2.75,MZ,.24,.24,.24,'#e8bd4a',10,6);   // Garuda prow
C(MX+2.1,2.72,MZ,.03,.09,.36,'#d9a33a',6);LT([[0,0],[.2,0],[.2,.1],[.14,.22],[.15,.32],[.09,.5],[.03,.74],[0,.8]],MX+1.85,2.95,MZ,'#e8bd4a',12);
for(const s of [-1,1])tri([MX+1.75,1.9,MZ+s*.25],[MX+1.3,3.1,MZ+s*.9],[MX+1.1,2.0,MZ+s*.5],'#d9a33a');   // wings
for(const [x,z] of [[-1.1,.3],[-1.1,-.3],[1.1,.3],[1.1,-.3]]){C(MX+x,1.62,MZ+z,.1,.16,.36,'#e8bd4a',8);S(MX+x,1.9,MZ+z,.08,.08,.08,'#e8bd4a',8,5);C(MX+x,2.05,MZ+z,.0,.06,.2,'#d9a33a',6);}   // deck angels
LT([[0,0],[.88,0],[.92,.12],[.72,.24],[.64,.44],[.78,.66],[.8,.94],[.64,1.14],[.48,1.26],[.42,1.44],[.52,1.54],[.36,1.66]],MX,1.4,MZ,'#e8bd4a',24);   // lotus base
for(let i=0;i<8;i++){const a=i*Math.PI/4;S(MX+Math.cos(a)*.8,2.15,MZ+Math.sin(a)*.8,.07,.1,.07,'#d9a33a',6,4);}
const COL=3.0,CB=3.06;C(MX,CB+COL/2,MZ,.3,.36,COL,'#f2c14e',20);for(let i=0;i<=6;i++)C(MX,CB+.1+i*COL/6.3,MZ,.37,.37,.07,'#d9a33a',20);   // carved wax column
for(let i=0;i<5;i++)for(let j=0;j<6;j++){const a=j*Math.PI/3+(i%2)*.52;S(MX+Math.cos(a)*.34,CB+.35+i*.55,MZ+Math.sin(a)*.34,.06,.12,.06,'#e8bd4a',6,4);}   // carved motifs
LT([[0,0],[.32,0],[.42,.12],[.34,.24],[.43,.4],[.3,.6],[.36,.72],[.24,.92],[.28,1.04],[.17,1.28],[.2,1.4],[.11,1.64],[.12,1.72],[.04,1.96],[0,2.1]],MX,CB+COL,MZ,'#e8bd4a',16);   // tiered spire
const TOP=CB+COL+2.1;
K.solid(MX,MZ,4.8,2.8);
for(const x of [-2.2,2.2]){C(x,1.3,-5.0,.03,.03,2.6,'#c9a24a',6);B(x+.2,2.2,-5.0,.36,.7,.02,'#8a6fb0');B(x+.2,2.2,-4.99,.2,.4,.02,'#f2c14e');K.solid(x,-5.0,.3,.3);}   // parade banners
// candle carving yard (east, back): a platform with a backdrop and three wax candles being carved (Ubon Candle Festival)
B(6.8,.3,-6.4,3.6,.6,2.4,'#8e6a4c');B(6.8,.62,-6.4,3.6,.04,2.4,'#c19a70');
B(6.8,2.0,-7.55,3.6,2.4,.12,'#8a3b3f');B(6.8,3.25,-7.55,3.8,.14,.18,'#e0a64b');   // backdrop with a gold top
for(const [i,c] of ['#f2c14e','#e8bd4a','#f2c14e','#e8bd4a'].entries())S(5.5+i*.86,2.3,-7.47,.3,.42,.04,c,8,5);   // wax patterns on the backdrop
for(const x of [5.9,6.8,7.7]){B(x,.72,-6.7,.7,.16,.7,'#6b4f3a');C(x,1.6,-6.7,.32,.36,1.6,'#f2c14e',14);   // wax candles on stands
 for(const y of [1.0,1.6,2.2])C(x,y,-6.7,.38,.38,.08,'#d9a33a',14);S(x,2.48,-6.7,.24,.16,.24,'#e8bd4a',8,4);C(x,2.7,-6.7,.02,.02,.22,'#5b4636',6);}
K.solid(6.8,-6.4,3.6,2.4);
// rocket launch tower (east, middle): a tall bamboo frame for the Rocket Festival (Bun Bang Fai)
for(const [x,z] of [[7.25,-1.75],[7.95,-1.75],[7.25,-1.05],[7.95,-1.05]])C(x,2.3,z,.05,.06,4.6,'#c9b06a',6);
for(const y of [.9,2.0,3.1,4.2]){B(7.6,y,-1.75,.8,.06,.06,'#a8904e');B(7.6,y,-1.05,.8,.06,.06,'#a8904e');B(7.25,y,-1.4,.06,.06,.8,'#a8904e');B(7.95,y,-1.4,.06,.06,.8,'#a8904e');}
B(7.6,4.68,-1.4,.9,.06,.9,'#a8904e');for(const [i,c] of ['#c8434b','#f2c14e','#4f8fa8'].entries())B(7.27,4.4,-1.75+i*.28,.02,.3,.2,c);   // little flags on top
K.solid(7.6,-1.4,1.0,1.0);
K.lamp(-3.2,2.0,'#ffd36e');K.lamp(3.2,2.0,'#ffd36e');K.planter(-3.2,7.4,'#e9a6c0');K.planter(3.2,7.4,'#f2c14e');K.tree(-8.6,.6,.7,'#6fa66a');K.tree(4.6,.0,.6);K.tree(-3.8,-7.9,.6);
K.finish();
const bunting=K.bunting(-2.2,2.2,2.9,7.95,['#c8434b','#f2c14e','#4f8fa8','#f6f3ea']);
// ---- words change the world: visitors arrive, carvers work, the candle parade grows, krathongs float, the candle glows and the long boats race ----
const visitors=['#d9534f','#4f8fa8','#f2c14e','#7aa66e','#b98bd1','#e9806e'].map(c=>K.crowdMesh(c));
const spots=[[-1.4,3.0],[1.4,3.0],[-1.6,-1.4],[1.6,-1.4],[-3.4,-2.0],[-2.2,-2.6],[3.0,-2.0],[4.2,-2.6],[-3.0,5.4],[-4.2,2.6],[3.6,5.6],[4.0,3.0],[-1.2,0.4],[1.2,0.4],[-5.2,-1.6],[5.6,-1.6]];
const carver=['#f4efe6','#6fb0d6','#e9806e'].map(shirt=>{B(0,.42,0,.36,.5,.26,'#3f4f6a');B(0,.8,0,.38,.36,.28,shirt);S(0,1.12,0,.18,.2,.18,'#c58b5e',8,5);S(0,1.24,0,.19,.1,.19,'#2b2522',8,3);
 for(const s of [-1,1])B(s*.14,.86,.2,.07,.07,.32,'#c58b5e');B(.14,.86,.38,.03,.03,.12,'#cfd6dc');return M();});   // carvers with small knives
const krathong=(()=>{C(0,.05,0,.22,.2,.1,'#4f7a4e',10);S(-.06,.14,0,.06,.05,.06,'#f4a3b8',6,3);S(.07,.14,.03,.06,.05,.06,'#f2c14e',6,3);C(0,.25,0,.015,.015,.2,'#fff6d8',5);S(0,.38,0,.03,.05,.03,'#ffd36e',6,3);return M();})();
const glow=(()=>{S(MX,TOP+.15,MZ,.14,.22,.14,'#ffd36e',8,5);S(MX,TOP+.15,MZ,.26,.34,.26,'#fff1b8',8,5);return M();})();
// long boats: a thin hull with a gold prow and a row of rowers in team colours
const boatMesh=shirt=>{B(0,.12,0,3.0,.14,.34,'#7a4a2a');B(0,.2,0,3.0,.03,.38,'#e0a64b');tri([1.45,.12,0],[1.85,.62,0],[1.4,.24,0],'#e8bd4a');C(-1.5,.3,0,.03,.03,.4,'#e8bd4a',6);
 for(let i=0;i<7;i++){const x=-1.1+i*.36;B(x,.34,0,.14,.2,.16,shirt);S(x,.5,0,.07,.08,.07,'#c99a72',6,4);B(x+.08,.3,.2,.04,.04,.36,'#a78462');}return M();};
const boats=[boatMesh('#c8434b'),boatMesh('#2d3f7c')];
// the village rocket: a red body with gold rings, a green naga head on top and a long bamboo tail; smoke puffs when it flies
const rocket=(()=>{C(0,.9,0,.025,.03,1.8,'#c9b06a',6);C(0,2.3,0,.13,.13,1.4,'#c8434b',12);for(const y of [1.75,2.15,2.55,2.9])C(0,y,0,.145,.145,.06,'#e8bd4a',12);
 C(0,3.12,0,.02,.13,.36,'#3f8a5a',10);S(0,3.32,.04,.09,.1,.13,'#3f8a5a',8,5);for(const s of [-1,1])S(s*.05,3.36,.12,.022,.022,.022,'#f2c14e',5,3);
 tri([0,3.38,-.04],[0,3.6,-.14],[0,3.3,-.12],'#e8bd4a');return M();})();
const smoke=(()=>{S(0,0,0,.22,.2,.22,'#e8e4dc',8,5);S(.16,-.18,.05,.16,.15,.16,'#d8d2c6',8,5);return M();})();
// ---- the candle parade: little floats (carved and stamped candles) with dancers go round the square ----
const floatMesh=kind=>{B(0,.28,0,1.2,.3,.62,kind?'#7a2f5c':'#5a2a7a');B(0,.46,0,1.26,.06,.68,'#e0a64b');for(const x of [-.42,.42])for(const z of [-.32,.32])C(x,.14,z,.13,.13,.06,'#3f3a35',10);
 const wax=kind?'#ffd36b':'#f2c14e';C(0,1.0,0,.16,.19,1.0,wax,14);for(const y of [.62,.95,1.3])C(0,y,0,.2,.2,.05,'#d9a33a',14);
 if(kind)for(let i=0;i<4;i++)for(let j=0;j<6;j++){const a=j*1.047+(i%2)*.52;S(Math.cos(a)*.17,.7+i*.18,Math.sin(a)*.17,.035,.035,.035,'#e0a64b',5,3);}   // stamped pieces
 else for(let i=0;i<3;i++)S(.17,.78+i*.2,0,.03,.07,.08,'#c48a22',5,3);   // carved lines
 LT([[0,0],[.2,0],[.14,.16],[.15,.24],[.06,.44],[0,.5]],0,1.5,0,'#e8bd4a',10);S(0,2.08,0,.06,.1,.06,'#ffd36e',6,4);
 for(const s of [-1,1]){tri([-.6,.5,s*.31],[.6,.5,s*.31],[.55,.85,s*.31],'#e8bd4a');}return M();};
const floats=[floatMesh(0),floatMesh(1)];
const dancerMesh=['#d64f8a','#8a2a7a','#3a3a9a'].map(c=>{C(0,.35,0,.12,.24,.7,c,8);C(0,.8,0,.12,.13,.3,'#e0a64b',8);S(0,1.04,0,.1,.11,.1,'#c99a72',8,5);C(0,1.22,0,.0,.07,.22,'#e8bd4a',6);return M();});
const LOOP={x:3.9,z0:-2.6,z1:1.2};const LEN=2*(2*LOOP.x)+2*(LOOP.z1-LOOP.z0);
function along(d){d=((d%LEN)+LEN)%LEN;const W=2*LOOP.x,H=LOOP.z1-LOOP.z0;
 if(d<W)return[-LOOP.x+d,LOOP.z1,1,0];d-=W;if(d<H)return[LOOP.x,LOOP.z1-d,0,-1];d-=H;if(d<W)return[LOOP.x-d,LOOP.z0,-1,0];d-=W;return[-LOOP.x,LOOP.z0+d,0,1];}
let night=0,lastT=0;const GLOW={'#ffd36e':2.2,'#fff1b8':2,'#f2c14e':.8,'#ffd36b':.8,'#e8bd4a':.75,'#d9a33a':.5,'#f2a14e':1.5,'#e9806e':1.1,'#fff6d8':1.2};
return{colliders:K.colliders,render(t,yaw,fx={}){K.render(t);D(bunting);const calm=K.calm();
 const n=Math.min(fx.visitors||0,spots.length);for(let i=0;i<n;i++){const [x,z]=spots[i],b=calm?0:Math.abs(Math.sin(t*2.2+i))*.05;D(visitors[i%visitors.length],model(x,b,z,Math.atan2(-x,-z)));}
 carver.forEach((m,i)=>{const x=5.9+i*.9,lean=calm?0:Math.sin(t*1.6+i*1.3)*.1;D(m,model(x,.64,-5.95,Math.PI+lean));});
 const k=Math.min(fx.krathongs||0,5);for(let i=0;i<k;i++){const z=2.0+((calm?i*1.1:(t*.25+i*1.1))%5.4),x=7.4+(i%2)*.9+(calm?0:Math.sin(t+i)*.1);D(krathong,model(x,.06,z,0));}
 const nGoal=fx.night?1:0,dt=Math.min(.1,Math.max(0,t-lastT));lastT=t;if(Math.abs(nGoal-night)>.001){night+=(nGoal-night)*(calm?1:Math.min(1,dt*2.5));if(Math.abs(nGoal-night)<.01)night=nGoal;e.setNight&&e.setNight(night,GLOW);}
 const nf=Math.min(fx.parade||1,4),gap=LEN/Math.max(nf,3),run=calm?0:t*.55;
 for(let i=0;i<nf;i++){const d=run-i*gap,[x,z,dx,dz]=along(d);D(floats[i%2],model(x,0,z,Math.atan2(-dz,dx)));
  for(let j=0;j<2;j++){const [px,pz,ex,ez]=along(d-1.0-j*.55),side=(j%2?1:-1)*.28,hop=calm?0:Math.abs(Math.sin(t*3+i+j))*.06;D(dancerMesh[(i+j)%3],model(px-ez*side,hop,pz+ex*side,Math.atan2(ex,ez)+(calm?0:Math.sin(t*2+j)*.4)));}}
 if(fx.candle||night>.5)D(glow,model(0,calm?0:Math.sin(t*6)*.02,0,0));
 // the rocket waits in the tower; after the countdown (fx.launch) it whooshes up again and again with a trail of smoke
 const fly=fx.launch&&!calm?(t*.45)%3:0,ry=fly<2.2?fly*fly*3.2:0;D(rocket,model(7.6,ry,-1.4,0));
 if(fly>0&&fly<2.2)for(let i=1;i<=3;i++)D(smoke,model(7.6+Math.sin(t*3+i)*.1,Math.max(.3,ry-i*.7),-1.4,0));
 // two boats in lanes; they race up the river (looping) once fx.race, otherwise they wait at the start
 boats.forEach((m,i)=>{const lap=fx.race&&!calm?((t*(.7+i*.1)+i*.5)%2.2):0;D(m,model(-8.2+lap,.08,-7.2+i*1.3,0,.7));});}};};
