'use strict';
/* Map 08 · Weather: a riverside nature camp with a weather board at the gate, a campsite with tents,
 * a ranger station, a forest nature trail, a waterfall and pool, a camp hall (sala) and a campfire.
 * The bonus mission adds a hot sun, rain or morning mist, season by season.
 * Places: content/worlds/09-camp.json */
window.buildCampWorld=function(e){
const K=SQProps(e),{B,C,S,M,D,model,tri}=K;
// an A-frame tent: ridge along z, door on the +z side
const tent=(x,z,w,d,h,col,door='#5b4a3a')=>{const f=z+d/2,b=z-d/2,l=x-w/2,r=x+w/2,y=.02,t=h;
 tri([l,y,f],[r,y,f],[x,t,f],col);tri([l,y,b],[x,t,b],[r,y,b],col);
 tri([l,y,f],[x,t,f],[x,t,b],col);tri([l,y,f],[x,t,b],[l,y,b],col);tri([r,y,f],[r,y,b],[x,t,b],col);tri([r,y,f],[x,t,b],[x,t,f],col);
 tri([x-.28,y,f+.01],[x+.28,y,f+.01],[x,h*.62,f+.01],door);K.solid(x,z,w,d);};
K.ground('#a6c88a');
// paths: from the gate to the campfire, then to the hall; stepping stones to the trail and the waterfall
K.paving(0,4.0,1.6,6.0,'#d9c9a3');K.paving(0,-3.2,1.6,4.6,'#d9c9a3');S(0,.03,.4,2.6,.02,2.2,'#d2bf96',28,4);
for(const [x,z] of [[-2,-1.6],[-3,-2.4],[-4,-3.0],[2,-1.6],[3,-2.4],[3.9,-3.2],[-2,2.4],[-3.1,3.1],[2,2.4],[3.1,3.1]])S(x,.05,z,.34,.04,.28,'#cdbd98',10,3);
K.finish();
// a low wooden rail all round and the camp gate (front)
K.fence({color:'#b89466'});
for(const x of [-2.2,2.2]){C(x,1.5,7.9,.13,.13,3.0,'#8e6a4c',8);K.solid(x,7.9,.4,.4);}B(0,3.05,7.9,4.8,.42,.22,'#8e6a4c');B(0,3.05,7.78,3.8,.28,.02,'#f4e7c2');
for(const [i,c] of ['#4f8f5a','#f2c14e','#6fb0d6'].entries())S(-1.1+i*1.1,3.05,7.76,.1,.1,.02,c,10,4);
// weather board at the gate (front, centre): sun, cloud, rain and storm tiles over a thermometer
for(const x of [-1.0,1.0])C(x,.9,6.6,.06,.06,1.8,'#8e7052',8);B(0,1.5,6.6,2.4,1.0,.1,'#2f5f4a');
for(const z of [6.54,6.66]){for(const [i,c] of ['#f2c14e','#dfe5ea','#6fb0d6','#5a6d86'].entries())B(-.75+i*.5,1.65,z,.38,.38,.02,c);B(0,1.2,z,1.6,.08,.02,'#f4efe6');B(-.4,1.2,z+(z<6.6?-.005:.005),.8,.08,.02,'#d9534f');}
K.solid(0,6.6,2.6,.4);
// campsite (west, front): three tents, a washing line and a picnic table
tent(-7.4,3.2,1.6,2.0,1.4,'#f2c14e');tent(-5.2,5.6,1.6,2.0,1.4,'#f2a14e');tent(-7.6,6.6,1.4,1.8,1.3,'#e8b840');
for(const x of [-8.6,-5.8])C(x,.8,1.6,.04,.04,1.6,'#8e7052',6);B(-7.2,1.55,1.6,2.8,.02,.02,'#d8d2c2');
for(const [i,c] of ['#f2c14e','#e9a6c0','#6fb0d6'].entries())B(-8.1+i*.8,1.35,1.6,.4,.38,.03,c);K.table(-4.9,2.4,'#b89466');
// ranger station (east, front): a wooden hut with a green roof, a flag and a notice board of trail rules
K.building({x:7.8,z:4.4,w:2.6,d:3.4,h:2.6,wall:'#c9a77a',roof:'#4f7a4e',face:-1,windows:2,door:'#6b5034',pitched:true});
K.flag(5.9,6.2);K.sign(5.6,2.6,'#4f7a4e');B(5.6,1.85,2.56,.7,.06,.02,'#d9534f');
// nature trail (west, back): a dense little forest, a log path, a very tall old tree and a small one
K.tree(-8.2,-7.6,1.0,'#5f9460');K.tree(-6.2,-7.8,.8);K.tree(-8.6,-5.4,.85,'#6fa66a');K.tree(-8.5,-2.4,.7);K.tree(-5.4,-6.2,.6,'#6fa66a');
C(-7.0,2.6,-4.4,.32,.26,5.2,'#8b6b4a',9);S(-7.0,5.4,-4.4,1.6,1.7,1.6,'#4f8a55',9,6);S(-7.5,4.6,-3.9,1.0,1.1,1.0,'#6fa66a',8,5);K.solid(-7.0,-4.4,.9,.9);
K.tree(-5.6,-3.4,.45,'#99b789');for(let i=0;i<5;i++)B(-6.2+i*.5,.07,-2.4-i*.25,.42,.08,.18,'#a78462',.3);
// waterfall (east, back): a rocky cliff, falling water and a pool with stones
B(7.9,1.6,-7.6,3.0,3.2,1.6,'#8f8a7d');B(7.4,2.6,-7.2,2.0,1.4,1.2,'#a19b8d');S(8.9,3.2,-7.4,.9,.5,.8,'#6fa66a',8,4);S(6.6,3.3,-7.6,.8,.4,.7,'#83a77b',8,4);K.solid(7.9,-7.6,3.0,1.6);
K.finish();K.water(7.2,-5.0,3.6,3.0,'#7dc0d2');
B(7.4,1.8,-6.66,1.1,3.3,.06,'#9fd6ea');B(7.4,1.8,-6.6,.5,3.3,.04,'#e9f7fb');S(7.4,.12,-6.3,.9,.14,.4,'#f4fbfd',10,4);K.solid(7.2,-5.0,3.6,3.0);
K.rock(5.4,-3.6,.7);K.rock(8.9,-3.4,.6);K.rock(5.6,-6.6,.8);
// camp hall (back, centre): an open Thai sala with a pitched roof on six posts
B(0,.2,-6.8,4.6,.4,2.6,'#b89466');for(const x of [-2.1,0,2.1])for(const z of [-7.9,-5.7])C(x,1.4,z,.09,.09,2.4,'#8e6a4c',8);
{const r=2.6,x=0,z=-6.8,w=5.0,d=3.0,top=r+1.3,c='#a8503c';tri([x-w/2,r,z-d/2],[x+w/2,r,z-d/2],[x,top,z-d/2],c);tri([x-w/2,r,z+d/2],[x,top,z+d/2],[x+w/2,r,z+d/2],c);
 tri([x-w/2,r,z-d/2],[x,top,z-d/2],[x,top,z+d/2],c);tri([x-w/2,r,z-d/2],[x,top,z+d/2],[x-w/2,r,z+d/2],c);tri([x+w/2,r,z-d/2],[x+w/2,r,z+d/2],[x,top,z+d/2],c);tri([x+w/2,r,z-d/2],[x,top,z+d/2],[x,top,z-d/2],c);}
B(-1.2,.62,-7.4,1.4,.08,.45,'#c19a70');B(1.2,.62,-7.4,1.4,.08,.45,'#c19a70');K.solid(0,-6.8,4.6,2.6);
// weather station (east of the gate): a white instrument box on legs, a wind-cup mast and a red-and-white windsock
for(const [dx,dz] of [[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])C(3.4+dx,.7,5.4+dz,.04,.04,1.4,'#f4f4ef',6);B(3.4,1.65,5.4,.9,.7,.9,'#f6f6f1');for(const y of [1.45,1.65,1.85])B(3.4,y,5.86,.8,.04,.02,'#d8dad3');B(3.4,2.06,5.4,1.05,.08,1.05,'#e9ebe4');K.solid(3.4,5.4,1.0,1.0);
C(4.6,1.6,4.6,.05,.05,3.2,'#8b939b',8);B(4.6,3.2,4.6,.9,.04,.04,'#8b939b');B(4.6,3.2,4.6,.04,.04,.9,'#8b939b');for(const [dx,dz] of [[.45,0],[-.45,0],[0,.45],[0,-.45]])S(4.6+dx,3.2,4.6+dz,.12,.1,.12,'#5b6168',8,4);K.solid(4.6,4.6,.3,.3);
C(2.6,1.7,7.2,.05,.05,3.4,'#8e7052',8);for(let i=0;i<4;i++)C(2.6+.25+i*.28,3.2-i*.04,7.2,.2-i*.035,.18-i*.035,.28,i%2?'#f6f3ea':'#d9534f',10);K.solid(2.6,7.2,.3,.3);
// campfire (centre): a ring of stones, crossed logs and tree-stump seats
for(let i=0;i<10;i++){const a=i*Math.PI/5;S(Math.cos(a)*.62,.1,.4+Math.sin(a)*.62,.16,.12,.14,'#8f8a7d',6,3);}
B(0,.14,.4,.9,.12,.12,'#7a5a40',.6);B(0,.14,.4,.9,.12,.12,'#7a5a40',-.6);K.solid(0,.4,1.4,1.4);
for(const [x,z] of [[-1.6,-.2],[-1.7,1.0],[1.6,-.2],[1.7,1.0],[-.6,-1.2],[.6,-1.2]]){C(x,.2,z,.26,.28,.4,'#9c7350',12);C(x,.41,z,.24,.24,.02,'#d9b98a',12);}
K.lamp(-3.2,6.0,'#ffe6a8');K.lamp(3.2,6.0,'#ffe6a8');K.tree(-3.6,-7.9,.6,'#6fa66a');K.tree(3.8,-7.9,.65);K.tree(8.6,.2,.7,'#6fa66a');K.tree(-8.7,.4,.65);
K.finish();
// ---- words change the world: campers join the campfire, the fire grows, a hornbill visits, rain falls in the storm and a rainbow follows ----
const campers=['#e9806e','#4f8fa8','#f2c14e','#7aa66e','#b98bd1','#d9534f'].map(c=>K.crowdMesh(c));
const seats=[[-1.7,-.1],[-1.7,.9],[1.7,-.1],[1.7,.9],[-.5,-1.1],[.5,-1.1],[-2.6,1.8],[2.6,1.8],[-2.6,-1.0],[2.6,-1.0],[-.9,2.0],[.9,2.0],[-3.4,.4],[3.4,.4],[-1.4,-2.2],[1.4,-2.2]];
const flame=(()=>{S(0,.35,0,.32,.42,.32,'#f2a14e',10,6);S(0,.5,0,.2,.34,.2,'#f2c14e',8,5);S(0,.62,0,.09,.18,.09,'#fff1b8',8,4);return M();})();
const hornbill=(()=>{S(0,0,0,.26,.2,.36,'#2b2522',10,6);S(0,.06,.32,.14,.14,.14,'#2b2522',8,5);C(0,.06,.52,.05,.02,.26,'#f2c14e',8);B(0,-.06,-.36,.18,.04,.3,'#f4efe6');return M();})();
const drop=(()=>{B(0,0,0,.025,.28,.025,'#8fc4dc');return M();})();
const rainbow=(()=>{['#e9806e','#f2a14e','#f2c14e','#7aa66e','#6fb0d6','#8a6fb0'].forEach((c,i)=>{for(let k=0;k<24;k++){const a=Math.PI*k/23,R=4.6-i*.2;S(Math.cos(a)*R,Math.sin(a)*R,0,.16,.16,.05,c,6,3);}});return M();})();
// bonus "A Year in Phibun": a big hot sun, white morning mist that drifts low over the ground and a pale rain cloud
const sun=(()=>{S(0,0,0,.85,.85,.85,'#ffcf5a',14,8);for(let i=0;i<10;i++){const a=i*Math.PI/5;S(Math.cos(a)*1.25,Math.sin(a)*1.25,0,.16,.16,.16,'#ffe08a',8,5);}return M();})();
const mist=(()=>{S(0,0,0,1.1,.14,.7,'#f3f5f4',10,5);S(.8,.03,.25,.8,.12,.55,'#eef1f0',8,4);S(-.85,0,-.15,.85,.12,.55,'#f6f7f6',8,4);return M();})();
const rainCloud=(()=>{S(0,0,0,1.2,.5,.8,'#a9b3bd',10,5);S(.9,-.1,.1,.8,.4,.6,'#b7c0c9',8,4);S(-.9,-.05,0,.9,.42,.6,'#9ea8b2',8,4);return M();})();
const cloud=(()=>{S(0,0,0,1.2,.5,.8,'#6d7682',10,5);S(.9,-.1,.1,.8,.4,.6,'#7c8591',8,4);S(-.9,-.05,0,.9,.42,.6,'#5f6874',8,4);return M();})();
return{colliders:K.colliders,render(t,yaw,fx={}){K.render(t);const calm=K.calm();
 const n=Math.min(fx.campers||0,seats.length);for(let i=0;i<n;i++){const [x,z]=seats[i],b=calm?0:Math.abs(Math.sin(t*1.8+i))*.03;D(campers[i%campers.length],model(x,b,z,Math.atan2(-x,.4-z)));}
 const s=fx.bigFire?1.35:.8;D(flame,model(0,.05,.4,calm?0:t*.8,calm?s:s*(1+Math.sin(t*9)*.06)));
 if(fx.hornbill)D(hornbill,model(-6.4,4.5+(calm?0:Math.sin(t*1.3)*.05),-4.0,Math.PI/2));
 if(fx.storm){for(const [x,z] of [[-4,-2],[3,-1],[-1,3],[5,2]])D(cloud,model(x,6.2,z,0));
  if(!calm)for(let i=0;i<70;i++){const x=((i*37)%180)/10-9,z=((i*53)%160)/10-8,y=6-((t*7+i*.73)%6);D(drop,model(x,y,z,0));}}
 if(fx.rainbow)D(rainbow,model(0,1.0,-8.6,0));
 // seasons of the bonus mission: hot (sun), rainy (clouds and rain) or cool (morning mist)
 if(fx.season==='hot')D(sun,model(-1.5,5.6,-9.4,0,1+(calm?0:Math.sin(t*2)*.04)));
 if(fx.season==='rainy'){for(const [x,z] of [[-4,-2],[3,-1],[-1,3],[5,2],[-6,-5]])D(rainCloud,model(x,6.4,z,0));
  if(!calm)for(let i=0;i<70;i++){const x=((i*37)%180)/10-9,z=((i*53)%160)/10-8,y=6-((t*7+i*.73)%6);D(drop,model(x,y,z,0));}}
 if(fx.season==='cool')for(const [i,[x,z]] of [[-5,-4],[4.5,-4.5],[-2,1],[3,2.5],[-6,3.5],[0,-6],[6.5,0]].entries())D(mist,model(x+(calm?0:Math.sin(t*.3+i)*.6),.25+(i%3)*.1,z,i));}};};
