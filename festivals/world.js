'use strict';
/* Map 05 · Festivals Around Thailand: a school festival fair with a festival calendar at the gate, a Thai sweets stall,
 * a river pier for Loy Krathong, Yi Peng lanterns (north), a Candle Festival float and a candle carving yard (Ubon Ratchathani).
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
// Yi Peng lanterns (west, back): a Lanna-style gate and hanging lanterns on wires
for(const x of [-8.4,-5.2]){C(x,1.5,-6.4,.1,.1,3.0,'#8e6a4c',8);K.solid(x,-6.4,.3,.3);}
tri([-8.8,3.0,-6.4],[-4.8,3.0,-6.4],[-6.8,4.0,-6.4],'#8a3b3f');tri([-8.8,3.0,-6.38],[-6.8,4.0,-6.38],[-4.8,3.0,-6.38],'#8a3b3f');B(-6.8,2.95,-6.4,4.2,.14,.2,'#e0a64b');
for(const z of [-5.4,-3.6])B(-6.8,2.6,z,3.8,.02,.02,'#5b4a3a');for(const x of [-8.6,-5.0])for(const z of [-5.4,-3.6])C(x,1.3,z,.05,.05,2.6,'#5b4a3a',6);
for(const z of [-5.4,-3.6])for(let i=0;i<5;i++)S(-8.2+i*.7,2.35,z,.16,.2,.16,['#f2a14e','#e9806e','#f2c14e'][i%3],8,5);
// Candle Festival float (back, centre): a cart with a tall carved golden candle
B(0,.45,-6.4,3.0,.5,1.8,'#a8503c');for(const x of [-1.2,1.2])for(const z of [-7.3,-5.5])C(x,.3,z,.3,.3,.12,'#3f3a35',12);
B(0,.62,-5.48,3.0,.32,.04,'#8a6fb0');B(0,.62,-7.32,3.0,.32,.04,'#8a6fb0');for(let i=0;i<6;i++)S(-1.25+i*.5,.66,-5.45,.22,.12,.04,'#f6f3ea',8,3);   // purple and white drapes
B(0,.86,-6.4,2.9,.12,1.7,'#e8bd4a');for(let i=0;i<7;i++)S(-1.3+i*.43,.98,-5.62,.1,.08,.08,['#e9a6c0','#f6f3ea','#b98bd1'][i%3],6,3);   // flower garland
C(0,1.9,-6.4,.55,.6,2.4,'#f2c14e',14);for(const y of [1.2,1.9,2.6])C(0,y,-6.4,.63,.63,.12,'#d9a33a',14);C(0,3.2,-6.4,.04,.04,.3,'#5b4636',6);
for(const s of [-1,1]){C(s*1.05,1.5,-6.4,.16,.24,1.1,'#e8bd4a',10);S(s*1.05,2.15,-6.4,.16,.32,.16,'#f2c14e',8,5);C(s*1.05,2.5,-6.4,.01,.06,.3,'#d9a33a',6);   // carved spires
 S(s*.9,1.3,-5.6,.16,.16,.34,'#e8bd4a',8,4);S(s*.9,1.55,-5.32,.12,.14,.14,'#f2c14e',8,4);B(s*.9,1.62,-5.22,.02,.06,.08,'#d9a33a');}   // naga heads at the front
K.solid(0,-6.4,3.2,2.0);
for(const x of [-2.2,2.2]){C(x,1.3,-5.0,.03,.03,2.6,'#c9a24a',6);B(x+.2,2.2,-5.0,.36,.7,.02,'#8a6fb0');B(x+.2,2.2,-4.99,.2,.4,.02,'#f2c14e');K.solid(x,-5.0,.3,.3);}   // parade banners
// candle carving yard (east, back): a platform with a backdrop and three wax candles being carved (Ubon Candle Festival)
B(6.8,.3,-6.4,3.6,.6,2.4,'#8e6a4c');B(6.8,.62,-6.4,3.6,.04,2.4,'#c19a70');
B(6.8,2.0,-7.55,3.6,2.4,.12,'#8a3b3f');B(6.8,3.25,-7.55,3.8,.14,.18,'#e0a64b');   // backdrop with a gold top
for(const [i,c] of ['#f2c14e','#e8bd4a','#f2c14e','#e8bd4a'].entries())S(5.5+i*.86,2.3,-7.47,.3,.42,.04,c,8,5);   // wax patterns on the backdrop
for(const x of [5.9,6.8,7.7]){B(x,.72,-6.7,.7,.16,.7,'#6b4f3a');C(x,1.6,-6.7,.32,.36,1.6,'#f2c14e',14);   // wax candles on stands
 for(const y of [1.0,1.6,2.2])C(x,y,-6.7,.38,.38,.08,'#d9a33a',14);S(x,2.48,-6.7,.24,.16,.24,'#e8bd4a',8,4);C(x,2.7,-6.7,.02,.02,.22,'#5b4636',6);}
K.solid(6.8,-6.4,3.6,2.4);
K.lamp(-3.2,2.0,'#ffd36e');K.lamp(3.2,2.0,'#ffd36e');K.planter(-3.2,7.4,'#e9a6c0');K.planter(3.2,7.4,'#f2c14e');K.tree(-8.6,.6,.7,'#6fa66a');K.tree(4.6,.0,.6);K.tree(-3.8,-7.9,.6);
K.finish();
const bunting=K.bunting(-2.2,2.2,2.9,7.95,['#c8434b','#f2c14e','#4f8fa8','#f6f3ea']);
// ---- words change the world: visitors arrive, carvers work, krathongs float, the candle glows and sky lanterns rise ----
const visitors=['#d9534f','#4f8fa8','#f2c14e','#7aa66e','#b98bd1','#e9806e'].map(c=>K.crowdMesh(c));
const spots=[[-1.4,3.0],[1.4,3.0],[-1.6,-1.4],[1.6,-1.4],[-3.4,-2.0],[-2.2,-2.6],[3.0,-2.0],[4.2,-2.6],[-3.0,5.4],[-4.2,2.6],[3.6,5.6],[4.0,3.0],[-1.2,0.4],[1.2,0.4],[-5.2,-1.6],[5.6,-1.6]];
const carver=['#f4efe6','#6fb0d6','#e9806e'].map(shirt=>{B(0,.42,0,.36,.5,.26,'#3f4f6a');B(0,.8,0,.38,.36,.28,shirt);S(0,1.12,0,.18,.2,.18,'#c58b5e',8,5);S(0,1.24,0,.19,.1,.19,'#2b2522',8,3);
 for(const s of [-1,1])B(s*.14,.86,.2,.07,.07,.32,'#c58b5e');B(.14,.86,.38,.03,.03,.12,'#cfd6dc');return M();});   // carvers with small knives
const krathong=(()=>{C(0,.05,0,.22,.2,.1,'#4f7a4e',10);S(-.06,.14,0,.06,.05,.06,'#f4a3b8',6,3);S(.07,.14,.03,.06,.05,.06,'#f2c14e',6,3);C(0,.25,0,.015,.015,.2,'#fff6d8',5);S(0,.38,0,.03,.05,.03,'#ffd36e',6,3);return M();})();
const glow=(()=>{S(0,3.25,-6.4,.16,.24,.16,'#ffd36e',8,5);S(0,3.25,-6.4,.3,.36,.3,'#fff1b8',8,5);return M();})();
const sky=(()=>{S(0,0,0,.18,.24,.18,'#f2a14e',8,5);S(0,-.16,0,.1,.04,.1,'#ffd36e',6,3);return M();})();
return{colliders:K.colliders,render(t,yaw,fx={}){K.render(t);D(bunting);const calm=K.calm();
 const n=Math.min(fx.visitors||0,spots.length);for(let i=0;i<n;i++){const [x,z]=spots[i],b=calm?0:Math.abs(Math.sin(t*2.2+i))*.05;D(visitors[i%visitors.length],model(x,b,z,Math.atan2(-x,-z)));}
 carver.forEach((m,i)=>{const x=5.9+i*.9,lean=calm?0:Math.sin(t*1.6+i*1.3)*.1;D(m,model(x,.64,-5.95,Math.PI+lean));});
 const k=Math.min(fx.krathongs||0,5);for(let i=0;i<k;i++){const z=2.0+((calm?i*1.1:(t*.25+i*1.1))%5.4),x=7.4+(i%2)*.9+(calm?0:Math.sin(t+i)*.1);D(krathong,model(x,.06,z,0));}
 if(fx.candle)D(glow,model(0,calm?0:Math.sin(t*6)*.02,0,0));
 if(fx.lanterns)for(let i=0;i<10;i++){const x=-8+((i*37)%160)/10,z=-7+((i*53)%120)/10,y=calm?4+i*.3:3+((t*.5+i*.7)%6);D(sky,model(x,y,z,0));}}};};
