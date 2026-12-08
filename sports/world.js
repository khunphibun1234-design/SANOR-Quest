'use strict';
/* Map 03 · Healthy Sports Day: a running track around a football pitch, a sports hall, the nurse's room,
 * a healthy canteen, a fitness park and a weather board at the gate. Places: content/worlds/07-sports.json */
window.buildSportsWorld=function(e){
const K=SQProps(e),{B,C,S,M,D,model,tri}=K;
K.ground('#a8c78f');K.paving(0,5.6,3.4,3.4);K.paving(-5.6,4.2,2.2,2.2);K.paving(5.6,4.2,2.2,2.2);K.paving(-5.6,-4.2,2.2,2.2);K.finish();
K.fence({color:'#f1ead8'});
// running track (an oval ring of red lanes) around a green football pitch; white lane lines and two goals
S(0,.03,-4.0,4.6,.02,3.1,'#c9735a',40,6);S(0,.045,-4.0,4.32,.02,2.84,'#f4efe6',40,6);S(0,.05,-4.0,4.26,.02,2.78,'#c9735a',40,6);S(0,.065,-4.0,3.5,.02,2.1,'#8cbf6c',40,6);
B(0,.08,-4.0,.05,.01,3.6,'#f4efe6');S(0,.08,-4.0,.55,.01,.55,'#f4efe6',24,4);S(0,.085,-4.0,.48,.01,.48,'#8cbf6c',24,4);
for(const x of [-3.0,3.0]){for(const z of [-4.5,-3.5])C(x,.35,z,.04,.04,.7,'#ffffff',6);B(x,.7,-4.0,.06,.06,1.06,'#ffffff');K.solid(x,-4.0,.3,1.1);}
// start line with lane numbers
for(let i=0;i<4;i++)B(-.9+i*.6,.085,-1.05,.5,.01,.05,'#ffffff');
// sports hall (west, back) with a big round roof window
K.building({x:-7.6,z:-4.4,w:2.8,d:4.6,h:3.4,wall:'#e8eef0',roof:'#4f8fa8',face:1,windows:3,door:'#356f8a'});S(-6.18,2.7,-4.4,.05,.55,.55,'#f2c14e',16,8);
// nurse's room (west, front): white walls and a red cross
K.building({x:-7.8,z:4.2,w:2.4,d:3.2,h:2.6,wall:'#fbfbf8',roof:'#8fb8cf',face:1,windows:2,door:'#6fa8c9'});
B(-6.56,2.1,3.0,.04,.5,.16,'#d9534f');B(-6.56,2.1,3.0,.04,.16,.5,'#d9534f');
// healthy canteen (east, front): a salad and fruit stall and two tables
K.stall({x:7.6,z:4.2,w:2.2,d:1.4,awning:['#7aa66e','#f6f3ea'],goods:['#7aa66e','#f2c14e','#e9806e'],ry:-Math.PI/2});
K.table(5.8,6.4);K.table(7.6,6.8);K.planter(8.6,2.2,'#7aa66e');
// fitness park (east, back): trees, a pull-up bar, steps and a bench
K.tree(8.2,-7.4,.85,'#6fa66a');K.tree(6.2,-7.8,.7);K.tree(8.6,-2.4,.7,'#6fa66a');
for(const x of [5.6,7.0]){C(x,.9,-5.4,.05,.05,1.8,'#5a6b78',8);}B(6.3,1.78,-5.4,1.5,.06,.06,'#5a6b78');K.solid(6.3,-5.4,1.6,.3);
for(let i=0;i<3;i++){B(7.4,.12+i*.12,-3.4+i*.35,1.0,.24+i*.24,.35,'#d8d4c8');}K.solid(7.4,-3.0,1.1,1.1);K.bench(5.2,-6.8,0);
// weather board at the gate (front, centre): a board on two posts with sun, cloud and rain tiles
for(const x of [-1.0,1.0])C(x,.9,6.6,.06,.06,1.8,'#8e7052',8);B(0,1.5,6.6,2.4,1.0,.1,'#2f4f7a');
for(const [i,c] of [['#f2c14e'],['#d8dde4'],['#6fb0d6'],['#a9c7d9'],['#f2a14e']].entries())for(const z of [6.54,6.66])B(-.88+i*.44,1.5,z,.32,.32,.02,c[0]);K.solid(0,6.6,2.6,.4);
// flags and lamps
K.flag(-2.6,6.8);K.flag(2.6,6.8);K.lamp(-3.4,1.2);K.lamp(3.4,1.2);K.planter(-3.2,7.6,'#e9a6c0');K.planter(3.2,7.6,'#f2c14e');
K.finish();
const bunting=K.bunting(-2.6,2.6,3.9,6.8);   // party flags between the two flag poles at the gate (its own mesh)
// ---- words change the world: fans arrive at the track, a podium appears, water bottles, the weather board lights up ----
const fans=['#d9534f','#4f8fa8','#f2c14e','#7aa66e','#b98bd1','#e9806e'].map(c=>K.crowdMesh(c));
const spots=[[-4.9,-6.2],[-4.4,-6.6],[-3.6,-6.9],[-2.6,-7.1],[-1.6,-7.2],[-.6,-7.3],[.6,-7.3],[1.6,-7.2],[2.6,-7.1],[3.6,-6.9],[4.4,-6.6],[4.9,-6.2],[-5.3,-2.0],[5.3,-2.0],[-5.4,-1.2],[5.4,-1.2]];
const podium=(()=>{B(0,.35,0,.7,.7,.7,'#f2c14e');B(-.7,.25,0,.7,.5,.7,'#d8dde4');B(.7,.18,0,.7,.36,.7,'#c98a5a');
 B(0,.71,.36,.2,.2,.02,'#ffffff');B(-.7,.51,.36,.2,.2,.02,'#ffffff');B(.7,.37,.36,.2,.2,.02,'#ffffff');return M();})();
const bottles=(()=>{for(const [x,z] of [[5.6,6.3],[6.0,6.5],[7.4,6.7],[7.8,6.9]]){C(x,.95,z,.06,.06,.24,'#8fd3f0',10);C(x,1.1,z,.035,.035,.05,'#356f8a',8);}return M();})();
const shine=(()=>{B(0,2.12,6.6,2.2,.12,.12,'#fff1b8');S(0,2.5,6.6,.22,.22,.08,'#f2c14e',14,8);return M();})();
const ball=(()=>{S(0,.18,0,.18,.18,.18,'#ffffff',14,10);S(0,.18,0,.1,.185,.1,'#2b2522',8,6);return M();})();
return{colliders:K.colliders,render(t,yaw,fx={}){K.render(t);D(bunting);const calm=K.calm();
 const n=Math.min(fx.fans||0,spots.length);for(let i=0;i<n;i++){const [x,z]=spots[i],b=calm?0:Math.abs(Math.sin(t*3+i))*.08;D(fans[i%fans.length],model(x,b,z,Math.atan2(-x,-4.0-z)));}
 if(fx.podium)D(podium,model(0,0,-6.2,0));
 if(fx.bottles)D(bottles);
 if(fx.forecast)D(shine);
 // a football rolls across the pitch, between the two goals
 const p=calm?0:Math.sin(t*.6)*2.2;D(ball,model(p,0,-4.0+(calm?0:Math.sin(t*1.1)*.5),calm?0:-t*2));}};};
