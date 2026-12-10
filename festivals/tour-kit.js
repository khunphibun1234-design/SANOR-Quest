'use strict';
/* Map 05 · shared kit for the 3D festival tours (tour.html: Candle Festival, boat-tour.html: long-boat race).
 *   SQTour({engine:{…createEngine options}, build(e,K) → {places, render(clock,{calm,night}), view, follow, glow}})
 * A place: {id, icon, name, th, tag, en, thSay, words:[[en,th],…], zoom, pos:[x,y,z] (pin) | at:()=>[x,y,z] (moving),
 *   look:[x,y,z] (camera target, default pos), hidden (no pin), text:()=>({name,en,thSay}) (changing words)}.
 * The kit draws the place buttons, pins, info card with a 🔊 voice (speechSynthesis), the orbit camera and day / night. */
(function(root){
root.SQTour=function(cfg){
const $=id=>document.getElementById(id);
const canvas=$('scene'),pinsBox=$('pins');
function fail(){$('error').hidden=false;}
if(!root.SQ3||!SQ3.webglAvailable||!SQ3.webglAvailable()){fail();return;}
let e;try{e=SQ3.createEngine(canvas,{background:'#dfe9e6',night:'#1a1733',fog:[85,200],shadowCenter:[0,0,0],shadowRadius:34,sun:2.4,...(cfg.engine||{})});}catch(err){fail();return;}
const K=SQProps(e),calm=K.calm(),{tri}=K;
// a flat 12-triangle box (people are many, so they stay cheap for weak phones)
K.cube=function(x,y,z,w,h,d,col,ry=0){const c=Math.cos(ry),n=Math.sin(ry),P=(a,b,k)=>[x+a*w/2*c+k*d/2*n,y+b*h/2,z-a*w/2*n+k*d/2*c];
 const v=[P(-1,-1,-1),P(1,-1,-1),P(1,1,-1),P(-1,1,-1),P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1)];
 for(const [a,b,q,r] of [[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]]){tri(v[a],v[b],v[q],col);tri(v[a],v[q],v[r],col);}}
K.person=function(x,z,ry,shirt,y=0){K.cube(x,y+.25,z,.3,.5,.22,'#3f4f6a',ry);K.cube(x,y+.62,z,.36,.34,.26,shirt,ry);K.cube(x,y+.92,z,.26,.26,.24,'#d7a77d',ry);K.cube(x,y+1.08,z,.28,.08,.26,'#2f2925',ry);}
// a pitched roof: ridge along z (axis 0) or along x (axis 1); the two gable ends are gold
K.gable=function(x,y,z,w,d,h,col,axis=0){const P=(a,b,k)=>axis?[x+k*d/2,y+b,z+a*w/2]:[x+a*w/2,y+b,z+k*d/2];
 const a=P(-1,0,-1),b=P(1,0,-1),c=P(1,0,1),f=P(-1,0,1),r1=P(0,h,-1),r2=P(0,h,1);
 tri(a,f,r2,col);tri(a,r2,r1,col);tri(b,r1,r2,col);tri(b,r2,c,col);tri(a,r1,b,'#e8bd4a');tri(f,c,r2,'#e8bd4a');}
const W=cfg.build(e,K),PLACES=W.places,V=W.view||{yaw:.42,pitch:.5,dist:68,target:[0,2,0]};
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// a row of place buttons (always reachable by keyboard and screen readers) plus pins floating over the 3D places
const listEls=PLACES.map((p,i)=>{const b=document.createElement('button');b.type='button';b.className='place';b.dataset.go=p.id;
 b.innerHTML=`<span aria-hidden="true">${p.icon}</span><b>${esc(p.name)}</b>`;b.addEventListener('click',()=>select(i));$('placeList').appendChild(b);return b;});
const pinEls=PLACES.map((p,i)=>{if(p.hidden)return null;const b=document.createElement('button');b.className='pin';b.type='button';b.dataset.place=p.id;
 b.innerHTML=`<span aria-hidden="true">${p.icon}</span><b>${esc(p.name)}</b>`;b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.addEventListener('click',()=>select(i));pinsBox.appendChild(b);return b;});
// ---------- the info card and its voice ----------
const synth=root.speechSynthesis,canSpeak=!!(synth&&root.SpeechSynthesisUtterance);
let voice=null;function pickVoice(){if(!canSpeak)return;const v=synth.getVoices();voice=v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null;}
if(canSpeak){pickVoice();synth.addEventListener&&synth.addEventListener('voiceschanged',pickVoice);}
function say(text){if(!canSpeak)return;synth.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=.85;if(voice)u.voice=voice;synth.speak(u);}
addEventListener('pagehide',()=>canSpeak&&synth.cancel());
let selected=0;const words=p=>({...p,...(p.text?p.text():{})});
function fillSheet(p){const q=words(p);$('placeTag').textContent=q.tag;$('placeName').textContent=q.name;$('placeTh').textContent=q.th;
 $('placeSay').textContent=q.en;$('placeSayTh').textContent=q.thSay;
 $('placeWords').innerHTML=q.words.map(([w,t])=>`<li><b lang="en">${esc(w)}</b> <span class="th" lang="th">${esc(t)}</span></li>`).join('');
 $('homeBtn').hidden=i0(p);}
const i0=p=>p===PLACES[0];
$('listen').hidden=!canSpeak;$('listen').addEventListener('click',()=>say(words(PLACES[selected]).en));
// ---------- camera: drag to turn, pinch or scroll to zoom, tap a place to fly there ----------
const narrow=()=>innerWidth<700;
const cam={x:V.target[0],y:V.target[1],z:V.target[2],yaw:V.yaw,pitch:V.pitch,dist:V.dist},goal={...cam};
function select(i){selected=i;const p=PLACES[i];fillSheet(p);
 if(!p.at){const l=p.look||p.pos||V.target;goal.x=l[0];goal.y=l[1];goal.z=l[2];}
 goal.dist=p.zoom*(narrow()?1.3:1);if(i0(p)){goal.yaw=V.yaw;goal.pitch=V.pitch;}else if(p.at)goal.pitch=Math.max(goal.pitch,p.pitch||.8);else if(p.pitch)goal.pitch=p.pitch;
 if(p.yaw!==undefined)goal.yaw=p.yaw;
 pinEls.forEach((b,j)=>b&&b.classList.toggle('on',j===i));listEls.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
 if(calm)Object.assign(cam,goal);}
$('homeBtn').addEventListener('click',()=>select(0));
const followAt=PLACES.findIndex(p=>p.id===W.follow);if($('followBtn'))$('followBtn').addEventListener('click',()=>select(Math.max(0,followAt)));
const ptr=new Map();let pinch=0;
canvas.addEventListener('pointerdown',ev=>{canvas.setPointerCapture(ev.pointerId);ptr.set(ev.pointerId,[ev.clientX,ev.clientY]);
 if(ptr.size===2){const [a,b]=[...ptr.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);}});
canvas.addEventListener('pointermove',ev=>{const p=ptr.get(ev.pointerId);if(!p)return;const dx=ev.clientX-p[0],dy=ev.clientY-p[1];p[0]=ev.clientX;p[1]=ev.clientY;
 if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(pinch/d);pinch=d;return;}
 goal.yaw-=dx*.006;goal.pitch=Math.min(1.35,Math.max(.12,goal.pitch+dy*.004));});
const up=ev=>{ptr.delete(ev.pointerId);if(ptr.size<2)pinch=0;};
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
canvas.addEventListener('wheel',ev=>{ev.preventDefault();zoom(Math.exp(ev.deltaY*.0012));},{passive:false});
function zoom(k){goal.dist=Math.min(cfg.maxDist||110,Math.max(10,goal.dist*k));}
addEventListener('keydown',ev=>{if(ev.target.closest&&ev.target.closest('input,textarea'))return;const k=ev.key;
 if(k==='ArrowLeft'||k==='q')goal.yaw+=.15;else if(k==='ArrowRight'||k==='e')goal.yaw-=.15;
 else if(k==='ArrowUp')goal.pitch=Math.min(1.35,goal.pitch+.08);else if(k==='ArrowDown')goal.pitch=Math.max(.12,goal.pitch-.08);
 else if(k==='+'||k==='=')zoom(.85);else if(k==='-')zoom(1.18);else return;ev.preventDefault();});
$('zoomIn').addEventListener('click',()=>zoom(.8));$('zoomOut').addEventListener('click',()=>zoom(1.25));
// ---------- day and night ----------
let night=0,nightGoal=0;const GLOW=W.glow||{};
$('nightBtn').addEventListener('click',()=>{nightGoal=nightGoal?0:1;const b=$('nightBtn');b.setAttribute('aria-pressed',String(!!nightGoal));
 b.textContent=nightGoal?'☀️':'🌙';b.setAttribute('aria-label',nightGoal?'Switch to day':'Switch to night');document.body.classList.toggle('is-night',!!nightGoal);});
// ---------- frame loop ----------
let last=performance.now(),clock=0;
// ?quality=low (very weak devices, automated tests): draw about 5 times a second, so taps and buttons stay quick
const LOW=/quality=low/.test(location.search);
function frame(now){if(LOW&&now-last<200){requestAnimationFrame(frame);return;}
 const dt=Math.min(.1,(now-last)/1000),rdt=Math.min(1,Math.max(0,(now-last)/1000));last=now;clock+=dt;   // rdt: real time, for races on slow devices
 const p=PLACES[selected];if(p.at){const f=p.at();goal.x=f[0];goal.y=p.lookY||2.5;goal.z=f[2];}
 const k=calm?1:Math.min(1,dt*4);for(const key of ['x','y','z','yaw','pitch','dist'])cam[key]+=(goal[key]-cam[key])*k;
 if(Math.abs(nightGoal-night)>.001){night+=(nightGoal-night)*(calm?1:Math.min(1,dt*2.5));if(Math.abs(nightGoal-night)<.01)night=nightGoal;e.setNight(night,GLOW);}
 const r=cam.dist,cp=Math.cos(cam.pitch),eye=[cam.x+Math.sin(cam.yaw)*r*cp,cam.y+Math.sin(cam.pitch)*r,cam.z+Math.cos(cam.yaw)*r*cp];
 const proj=e.perspective(.8,innerWidth/innerHeight,.5,cfg.far||320);
 if(narrow())proj[9]=-.2;else proj[8]=-.22;   // keep the place in view beside / above the info card
 e.begin(e.mul(proj,e.lookAt(eye,[cam.x,cam.y,cam.z])));e.setTime(clock);
 W.render(clock,{calm,night,dt,rdt});
 PLACES.forEach((q,i)=>{const b=pinEls[i];if(!b)return;const at=q.at?q.at():q.pos;
  const s=e.project(at[0],at[1],at[2]);b.hidden=!s.visible;if(s.visible)b.style.transform=`translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) translate(-50%,-100%)`;});
 e.end();requestAnimationFrame(frame);}
select(0);requestAnimationFrame(frame);
root.tourStatus=()=>({...e.status(),selected:PLACES[selected].id,night,places:PLACES.map(p=>p.id),...(W.status?W.status():{})});
};
})(window);
