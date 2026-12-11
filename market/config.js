'use strict';
/* Map 06 · Market (3D). Story engine: shared/story.js · content: content/worlds/04-market.json */
(()=>{const T=Math.PI;
SQStory.start({worldId:'04',slug:'market',icon:'🛒',build:e=>buildMarketWorld(e),
 cast:['player','alex','vendor','chef','clerk','mook','tourist','noi','kham'],
 camera:{center:[0,.1,-.4],r:31,rNarrow:54},engine:{background:'#efe9dc',shadowRadius:15},
 start:id=>id==='party'?{player:[0,-3.6,0],alex:[.9,-3.2,0]}:id==='meal'?{player:[2.6,-1.6,T/2],alex:[2.4,-.7,T/2]}:{player:[0,6.6,T],alex:[.9,7.6,T]},
 follows:(id,L)=>id!=='shopping'||L.state.completed.includes('need'),
 // the vendor stands at the stall the story is using; chef at the restaurant; clerk at the gift shop
 npcs:(id,L)=>{const at=L.state.done?'fruit':L.stage.target;const spot={fruit:[-5.6,4.0,T/2],drinks:[5.6,4.0,-T/2],bakery:[-5.6,-1.6,T/2]}[at]||[-5.6,4.0,T/2];
  // bonus "Grandma's Market Stall": one customer at a time comes to Grandma's stall (Mook, a tourist, Auntie Noi, Uncle Kham)
  const who=id==='stall'&&!L.state.done?{mook:'mook',tourist:'tourist',change:'noi',deal:'kham'}[L.stage.id]:'',at2=[5.7,7.5,T/2];
  return{vendor:spot,chef:[5.6,-3.8,-T/2],clerk:[1.2,-5.8,0],mook:who==='mook'?at2:null,tourist:who==='tourist'?at2:null,noi:who==='noi'?at2:null,kham:who==='kham'?at2:null};},
 fx:({lessons,current})=>(cashBox(current,lessons.stall),{shoppers:Object.values(lessons).reduce((s,L)=>s+L.firstTry,0),food:lessons.meal.state.completed.includes('order'),party:lessons.party.state.done}),
 changeMessage:()=>({en:'🛍️ Your words brought a new shopper to the market!',th:'คำพูดของคุณทำให้มีลูกค้ามาที่ตลาดเพิ่มอีกหนึ่งคน'})});
// bonus mission "Grandma's Market Stall": Grandma's cash box in the corner. Each sale drops coins in, adds to the total
// and takes the goods off the stall (the tourist buys the last khao jee, so there is none left for Uncle Kham)
const STOCK=[['khao jee','🍙',1],['sticky rice','🍚',4],['moo ping','🍢',6],['chicken','🍗',4],['fish','🐟',2],['vegetables','🥬',4],['grilled fish','🍱',2]];
const SALES={moo:[35,{'moo ping':3,'sticky rice':1}],try:[5,{'khao jee':1}],fish:[100,{fish:1,vegetables:2}],bye:[120,{'grilled fish':1}],deal:[80,{chicken:3}]};
let boxKey='',boxTotal=-1;
function cashBox(current,L){let el=document.getElementById('cashBox');const intro=document.getElementById('intro');
 const on=current==='stall'&&L&&intro&&intro.hidden&&!L.state.done;
 if(!el){if(!on)return;el=document.createElement('aside');el.id='cashBox';el.className='cash-box';el.setAttribute('aria-label',"Grandma's cash box");
  el.innerHTML='<b class="cb-title">🧺 Grandma\'s stall</b><div class="cb-box" aria-hidden="true"><div class="cb-coins"></div></div><p class="cb-total"></p><ul class="cb-stock"></ul>';document.body.appendChild(el);}
 const done=on?L.state.completed:[],key=on+'|'+done.join();if(key===boxKey)return;boxKey=key;el.hidden=!on;if(!on){boxTotal=-1;return;}
 let total=0;const left=Object.fromEntries(STOCK.map(([n,,q])=>[n,q]));
 for(const id of done)if(SALES[id]){total+=SALES[id][0];for(const [n,q] of Object.entries(SALES[id][1]))left[n]-=q;}
 el.querySelector('.cb-total').textContent='Sales: '+total+' baht';
 el.querySelector('.cb-stock').innerHTML=STOCK.map(([n,icon])=>'<li class="'+(left[n]?'':'out')+'" title="'+n+'">'+icon+'<small>×'+left[n]+'</small></li>').join('');
 if(boxTotal>=0&&total>boxTotal){const c=el.querySelector('.cb-coins');for(let i=0;i<5;i++){const s=document.createElement('i');s.textContent='🪙';s.style.left=(12+i*16)+'%';s.style.animationDelay=(i*.1)+'s';c.appendChild(s);setTimeout(()=>s.remove(),1500);}}
 boxTotal=total;}
})();
