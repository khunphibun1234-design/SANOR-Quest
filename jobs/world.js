'use strict';
/* Map 06 · Dream Jobs Day: a job fair in a town square with a nurse's booth, an engineer's booth, a chef's kitchen,
 * an art studio, a talk stage and a job fair map at the gate. Places: content/worlds/08-jobs.json */
window.buildJobsWorld=function(e){
const K=SQProps(e),{B,C,S,M,D,model}=K;
K.ground('#b2cd96');K.paving(0,.4,5.2,13.6,'#ece3cc');K.paving(-5.4,4.2,2.4,2.4);K.paving(5.4,4.2,2.4,2.4);K.paving(-5.4,-4.0,2.4,2.4);K.paving(5.4,-4.0,2.4,2.4);
for(let z=-4.6;z<7.6;z+=1.4)B(0,.08,z,.9,.012,.5,'#d9cba8');K.finish();   // stepping stones along the square
K.fence({color:'#f3ead6'});
// nurse's booth (west, back): a blue tent with a white cross sign, a bed and a heart monitor
K.stall({x:-7.4,z:-4.4,w:2.0,d:2.8,awning:['#3f78b5','#f6f3ea'],goods:['#f4f7fa','#8fd3f0','#e9806e']});
B(-6.3,3.25,-4.4,.06,.6,1.4,'#3f78b5');B(-6.26,3.25,-4.4,.04,.42,.14,'#ffffff');B(-6.26,3.25,-4.4,.04,.14,.42,'#ffffff');
B(-7.6,.42,-6.9,1.0,.3,1.7,'#f4f7fa');B(-7.6,.62,-7.55,.8,.1,.35,'#cfe3f0');for(const [x,z] of [[-8.05,-6.1],[-7.15,-6.1],[-8.05,-7.7],[-7.15,-7.7]])B(x,.14,z,.06,.28,.06,'#8b939b');
C(-6.5,.65,-6.9,.04,.04,1.3,'#8b939b',6);B(-6.5,1.4,-6.9,.08,.34,.42,'#2f4f7a');B(-6.45,1.4,-6.9,.02,.2,.32,'#7ad3a0');K.solid(-7.4,-6.9,1.6,2.0);
// engineer's booth (east, back): a yellow tent with a gear sign, a crane and a model bridge
K.stall({x:7.4,z:-4.4,w:2.0,d:2.8,awning:['#f2c14e','#f6f3ea'],goods:['#f2c14e','#8b939b','#f2c14e']});
B(6.3,3.25,-4.4,.06,.6,1.4,'#e0a64b');S(6.26,3.25,-4.4,.04,.2,.2,'#ffffff',12,6);S(6.25,3.25,-4.4,.04,.09,.09,'#e0a64b',10,6);
C(8.5,1.7,-7.2,.07,.07,3.4,'#f2c14e',8);B(7.9,3.4,-7.2,1.6,.1,.1,'#f2c14e');B(7.3,3.0,-7.2,.02,.8,.02,'#5a6b78');B(7.3,2.55,-7.2,.25,.12,.25,'#8b939b');B(8.5,.12,-7.2,.6,.24,.6,'#5a6b78');K.solid(8.5,-7.2,.6,.6);
K.table(5.6,-7.0,'#dfe7ec');B(5.6,.98,-7.0,.95,.05,.22,'#f2c14e');for(const dx of [-.3,0,.3])B(5.6+dx,.88,-7.0,.04,.16,.04,'#e0a64b');B(5.6,1.12,-7.0,.95,.03,.03,'#d9534f');
// chef's kitchen (west, front): a food stall with pots and two tables
K.stall({x:-7.6,z:4.2,w:2.2,d:1.4,awning:['#d9534f','#f6f3ea'],goods:['#e9806e','#f2c14e','#7aa66e']});
for(const z of [3.8,4.6])C(-6.9,1.2,z,.2,.18,.26,'#8b939b',10);K.table(-5.6,6.6);K.table(-7.6,6.9);
// art studio (east, front): a purple stall and two easels with pictures
K.stall({x:7.6,z:4.2,w:2.2,d:1.4,awning:['#b98bd1','#f6f3ea'],goods:['#e9806e','#6fb0d6','#f2c14e']});
for(const [x,z,c] of [[5.6,6.6,'#6fb0a8'],[7.2,7.0,'#e9a6c0']]){for(const dx of [-.3,.3])B(x+dx,.75,z,.05,1.5,.05,'#8e7052');B(x,.55,z,.7,.05,.1,'#8e7052');
 B(x,1.25,z,.8,.6,.04,'#fbf7ee');B(x,1.25,z+.03,.55,.38,.02,c);K.solid(x,z,.8,.4);}
// talk stage (back, centre): a platform, steps, a blue backdrop with a yellow banner and two benches for the audience
B(0,.3,-6.7,5,.6,2.2,'#8e6a4c');B(0,.62,-6.7,5,.04,2.2,'#c19a70');B(0,.15,-5.42,1.3,.3,.4,'#a78462');
B(0,2.1,-7.75,5,2.4,.12,'#2f4f7a');B(0,2.9,-7.67,3.6,.55,.04,'#f2c14e');C(1.6,1.1,-6.9,.04,.04,.9,'#5b6168',6);S(1.6,1.6,-6.9,.07,.1,.07,'#2b2522',8,5);
K.solid(0,-6.7,5,2.4);K.bench(-2.8,-3.6,0);K.bench(2.8,-3.6,0);
// job fair map at the gate (front, centre) and the entrance arch
for(const x of [-1.0,1.0])C(x,.9,6.6,.06,.06,1.8,'#8e7052',8);B(0,1.5,6.6,2.4,1.0,.1,'#356f53');
for(const z of [6.54,6.66])for(const [i,c] of ['#d9534f','#8fd3c7','#e0a64b','#b98bd1','#f2c14e'].entries())B(-.88+i*.44,1.5,z,.32,.32,.02,c);K.solid(0,6.6,2.6,.4);
for(const x of [-2.3,2.3]){C(x,1.6,7.9,.12,.12,3.2,'#b98bd1',10);K.solid(x,7.9,.4,.4);}B(0,3.3,7.9,5,.5,.2,'#f2c14e');B(0,3.3,7.79,4.2,.3,.02,'#d9534f');
K.lamp(-3.2,1.0);K.lamp(3.2,1.0);K.planter(-3.4,6.4,'#e9a6c0');K.planter(3.4,6.4,'#7aa66e');K.tree(-8.4,-.4,.75);K.tree(8.4,-.4,.75,'#6fa66a');
K.finish();
const bunting=K.bunting(-2.3,2.3,2.9,7.95);
// ---- words change the world: visitors arrive, a star appears over the map, a finished painting, the stage lights up ----
const visitors=['#d9534f','#4f8fa8','#f2c14e','#7aa66e','#b98bd1','#e9806e'].map(c=>K.crowdMesh(c));
const spots=[[-2.0,-2.8],[-1.2,-2.6],[1.2,-2.6],[2.0,-2.8],[-3.6,-2.4],[3.6,-2.4],[-3.4,2.2],[3.4,2.2],[-2.6,3.2],[2.6,3.2],[-3.6,-.6],[3.6,-.6],[-1.6,1.0],[1.6,1.0],[-2.4,-1.6],[2.4,-1.6]];
const star=(()=>{S(0,0,0,.28,.28,.07,'#f2c14e',10,6);S(0,0,.02,.16,.16,.06,'#fff1b8',8,5);return M();})();
const painting=(()=>{B(5.6,1.25,6.66,.55,.38,.03,'#f2c14e');S(5.6,1.3,6.69,.12,.12,.02,'#d9534f',10,6);B(5.6,1.14,6.69,.5,.08,.02,'#7aa66e');return M();})();
const lights=(()=>{for(const x of [-2.2,2.2]){C(x,1.6,-7.4,.05,.05,2,'#5b6168',6);S(x,2.7,-7.3,.2,.2,.2,'#fff1b8',10,6);}B(0,.66,-6.4,2.6,.01,1.2,'#fff4c9');return M();})();
const balloon=(()=>{S(0,0,0,.26,.32,.26,'#e9806e',10,6);B(0,-.6,0,.01,.9,.01,'#9b8a6c');return M();})();
return{colliders:K.colliders,render(t,yaw,fx={}){K.render(t);D(bunting);const calm=K.calm();
 const n=Math.min(fx.visitors||0,spots.length);for(let i=0;i<n;i++){const [x,z]=spots[i],b=calm?0:Math.abs(Math.sin(t*2.4+i))*.05;D(visitors[i%visitors.length],model(x,b,z,Math.atan2(-x,-6.7-z)));}
 if(fx.star)D(star,model(0,2.55+(calm?0:Math.sin(t*2)*.08),6.6,calm?0:t*1.5));
 if(fx.painting)D(painting);
 if(fx.lights)D(lights);
 // balloons float by the arch
 for(const [i,x] of [-2.3,2.3].entries())D(balloon,model(x,3.9+(calm?0:Math.sin(t*1.6+i)*.12),7.9,0));}};};
