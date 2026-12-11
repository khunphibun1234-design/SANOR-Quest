'use strict';
/* Map 06 · Market: stalls on both sides of a lantern street (Grandma's stall at Phibun morning market among them), a restaurant, a bakery, a drinks stall
 * and a gift shop. Places: content/worlds/04-market.json */
window.buildMarketWorld=function(e){
const K=SQProps(e),{B,C,S,M,D,model,tri}=K;
K.ground('#b5c79a');K.paving(0,0,7.2,17.6,'#e6dcc2');for(let z=-8;z<8.5;z+=1.1)B(0,.075,z,7,.012,.05,'#d6caa9');K.paving(-4.4,3.2,2,1.6);K.paving(-4.4,-2.4,2,1.6);K.paving(4.4,3.2,2,1.6);K.paving(4.4,-2.4,2.4,1.6);K.finish();
K.fence();
// entrance arch with lanterns
for(const x of [-1.9,1.9]){B(x,1.5,8.2,.4,3,.4,'#c8434b');K.solid(x,8.2,.5,.5);}B(0,3.1,8.2,4.4,.4,.5,'#c8434b');B(0,3.1,8.47,3.6,.26,.04,'#f4e7c2');K.finish();
// stalls
K.stall({x:-7.0,z:3.2,w:2.2,d:1.4,awning:['#7aa66e','#f6f3ea'],goods:['#f2c14e','#e9b44c','#7aa66e']});      // fruit
K.stall({x:-7.0,z:-2.4,w:2.2,d:1.4,awning:['#e9a6c0','#f6f3ea'],goods:['#f6e7c4','#e9a6c0','#c98a4b']});      // bakery
K.stall({x:7.0,z:3.2,w:2.2,d:1.4,awning:['#5b9fbf','#f6f3ea'],goods:['#8fd0b4','#f2c14e','#c98a4b']});       // drinks
for(const [x,z] of [[-7.0,6.6],[-7.2,-6.4]])K.stall({x,z,w:1.6,d:1.1,awning:['#f2c14e','#f6f3ea'],goods:['#e9806e','#7aa66e','#f6e7c4']});
// Grandma's stall at Phibun morning market (east, front): sticky rice baskets, a little charcoal grill with moo ping and chicken,
// fish from the Mun River, bunches of vegetables and a price board
K.stall({x:7.0,z:6.6,w:1.8,d:1.1,awning:['#c8434b','#f6f3ea'],goods:['#f4efe6','#e9b44c','#7aa66e']});
C(6.4,1.16,6.35,.13,.1,.18,'#c9a66b',10);C(6.4,1.27,6.35,.135,.135,.04,'#a8874e',10);   // a sticky rice basket (kratip)
B(7.0,1.12,6.3,.5,.1,.26,'#3f3a35');B(7.0,1.18,6.3,.44,.02,.2,'#e9806e');for(let i=0;i<4;i++)B(6.84+i*.1,1.22,6.3,.03,.03,.3,'#a0522d');   // charcoal grill with skewers
for(const dz of [-.12,.12])S(7.55,1.13,6.4+dz,.18,.05,.07,'#8a9aa6',8,4);   // two fish
for(const dz of [-.15,.15])C(7.4,1.15,6.85+dz,.07,.05,.16,'#5a9a4e',8);   // vegetable bunches
C(7.95,.9,6.0,.03,.03,1.8,'#8e7052',6);B(7.95,1.75,6.0,.06,.5,.6,'#f4e7c2');B(7.92,1.86,6.0,.02,.06,.46,'#c8434b');   // price board
K.finish();
// restaurant with outdoor tables, gift shop at the back
K.building({x:7.6,z:-2.6,w:2.8,d:3.6,h:2.8,wall:'#f6e3c4',roof:'#b85c3c',face:-1,windows:3,door:'#8a5a3a'});B(5.9,2.5,-2.6,.05,.4,2.6,'#c8434b');
K.table(4.4,-4.6);K.table(4.4,-.6);
K.building({x:0,z:-7.6,w:4.4,d:2.2,h:2.8,wall:'#e8eef6',roof:'#7a5f9e',faceZ:1,windows:3,door:'#5b4a7a'});B(0,2.55,-6.48,2.4,.4,.05,'#7a5f9e');
K.finish();
// strings of lanterns across the street
for(let z=-5.5;z<7;z+=3){B(0,3.2,z,7.4,.02,.02,'#7a6a52');for(let x=-3.3;x<=3.3;x+=1.1)S(x,3.0,z,.18,.22,.18,['#c8434b','#f2c14e','#e9806e'][Math.abs(Math.round(x))%3],8,5);}
K.tree(-8.6,-0.2,.75);K.tree(8.6,0.6,.75);K.planter(-2.8,6.0);K.planter(2.8,6.0);K.lamp(-3.0,0.4);K.lamp(3.0,-4.0);K.finish();
// ---- words change the world: shoppers arrive with first-try answers; a party table appears when the party is planned ----
const shoppers=['#5e9a85','#e0a64b','#7a5f9e','#c45b5b','#3f7a9e','#9ab06a'].map(c=>K.crowdMesh(c));
const spots=[[-1.6,5.2],[1.4,4.4],[-1.2,1.8],[1.8,1.0],[-1.8,-1.4],[1.2,-2.2],[-1.0,-4.4],[1.6,-5.4],[-2.4,7.0],[2.4,7.4],[-2.6,-6.2],[2.6,-6.8],[0.4,3.0],[-0.4,-3.4],[2.8,2.6],[-2.8,-0.4]];
const party=(()=>{B(0,.72,-.6,1.8,.08,1.1,'#f6f3ea');B(0,.36,-.6,.12,.72,.12,'#8e7052');C(0,.95,-.6,.32,.32,.36,'#f2c4d4',16);C(0,1.18,-.6,.04,.04,.14,'#f2c14e',6);
 for(const [x,c] of [[-.8,'#e9806e'],[.8,'#6fb0a8'],[-.5,'#f2c14e'],[.55,'#b98bd1']]){C(x,1.4,-.6,.01,.01,1.3,'#d6d6d6',4);S(x,2.1,-.6,.2,.26,.2,c,8,5);}return M();})();
const food=(()=>{for(const [x,z] of [[4.4,-4.6],[4.4,-.6]]){C(x-.2,.8,z,.18,.18,.04,'#fbf7ee',12);S(x-.2,.85,z,.12,.05,.1,'#e9b44c',6,3);C(x+.2,.8,z+.15,.12,.1,.12,'#8fd0b4',10);}return M();})();
return{colliders:K.colliders,render(t,yaw,fx={}){K.render(t);
 for(let i=0;i<Math.min(fx.shoppers||0,spots.length);i++){const [x,z]=spots[i],b=K.calm()?0:Math.sin(t*2+i)*.02;D(shoppers[i%shoppers.length],model(x,b,z,i*1.3));}
 if(fx.food)D(food);if(fx.party)D(party,model(0,K.calm()?0:Math.abs(Math.sin(t*1.5))*.04,0));}};};
