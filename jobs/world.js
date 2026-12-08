'use strict';
/* Map 08 · Dream Jobs Day: a job fair in a town square with a fire station, a science lab, a chef's kitchen,
 * an art studio, a talk stage and a job fair map at the gate. Places: content/worlds/08-jobs.json */
window.buildJobsWorld=function(e){
const K=SQProps(e),{B,C,S,M,D,model}=K;
K.ground('#b2cd96');K.paving(0,.4,5.2,13.6,'#ece3cc');K.paving(-5.4,4.2,2.4,2.4);K.paving(5.4,4.2,2.4,2.4);K.paving(-5.4,-4.0,2.4,2.4);K.paving(5.4,-4.0,2.4,2.4);
for(let z=-4.6;z<7.6;z+=1.4)B(0,.08,z,.9,.012,.5,'#d9cba8');K.finish();   // stepping stones along the square
K.fence({color:'#f3ead6'});
// fire station (west, back): a red building with a big garage door and a fire engine
K.building({x:-7.6,z:-4.4,w:2.8,d:4.6,h:3.2,wall:'#c8504a',roof:'#7a3430',face:1,windows:2,door:'#f2c14e'});
B(-6.17,1.05,-5.6,.05,1.9,1.5,'#e9e2d0');for(let i=0;i<4;i++)B(-6.15,.4+i*.42,-5.6,.05,.04,1.5,'#c9c0aa');
B(-5.0,.62,-7.0,1.0,.8,2.0,'#d9534f');B(-5.0,.78,-5.8,1.0,1.1,.7,'#d9534f');B(-5.0,1.05,-5.47,.8,.4,.04,'#a9d3d6');
B(-5.0,1.08,-7.0,.36,.06,1.8,'#d8dde4');for(const z of [-7.6,-6.6,-5.8])for(const x of [-5.52,-4.48])S(x,.26,z,.08,.26,.26,'#2b2522',10,6);
S(-5.0,1.4,-5.8,.1,.07,.1,'#6fb0d6',8,4);K.solid(-5.0,-6.6,1.2,2.6);
// science lab (east, back): a white building with a big flask on the roof and a test-tube table
K.building({x:7.6,z:-4.4,w:2.8,d:4.6,h:3.2,wall:'#eef3f6',roof:'#5b8fb8',face:-1,windows:3,door:'#356f8a'});
S(7.6,3.95,-4.4,.62,.55,.62,'#8fd3c7',12,8);C(7.6,4.65,-4.4,.18,.18,.6,'#cfe9ef',10);
K.table(5.4,-7.0,'#dfe7ec');for(const [dx,c] of [[-.3,'#e9806e'],[0,'#6fb0d6'],[.3,'#7aa66e']])C(5.4+dx,.92,-7.0,.05,.05,.32,c,8);
// chef's kitchen (west, front): a food stall with pots and two tables
K.stall({x:-7.6,z:4.2,w:2.2,d:1.4,awning:['#e0a64b','#f6f3ea'],goods:['#e9806e','#f2c14e','#7aa66e']});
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
