/* SANOR QUEST · shared player profile, XP and passport stamps.
 * One record in localStorage that every world reads and writes, so the town map and the passport
 * can show progress from all worlds. Each world reports per activity with SanorProfile.record().
 *
 *   SanorProfile.record('02','buddy',{xp:60,stamps:[{id:'gate',label:'gate',icon:'🚪'}],done:false});
 *   SanorProfile.totalXp()        → number
 *   SanorProfile.level()          → 'starter' | 'explorer' | 'challenger'
 *   SanorProfile.thaiMode()       → 'show' | 'tap' | 'hide'  (Thai help shown by level)
 *   SanorProfile.th('ต้นไม้')      → '<span class="th" lang="th">ต้นไม้</span>' (escaped)
 */
(function(root){'use strict';
const KEY='sanor-profile-v1';
const XP={step:20,bonus:100};
const LEVELS={
 starter:{thai:'show',en:'Starter',th:'ผู้เริ่มต้น',about:'เห็นคำแปลภาษาไทยตลอด',icon:'🌱'},
 explorer:{thai:'tap',en:'Explorer',th:'นักสำรวจ',about:'ซ่อนคำแปลไว้ แตะเพื่อดูเมื่ออยากรู้',icon:'🧭'},
 challenger:{thai:'hide',en:'Challenger',th:'ผู้ท้าชิง',about:'ภาษาอังกฤษล้วน ไม่มีคำแปล',icon:'🏆'}};
// listed in play order (A1 → A2). no = the map number people see; the id (key) never changes, so saved
// progress, class settings and test results keep working
const WORLDS={
 '01':{no:'01',en:'My Home, My Story',th:'บ้านของฉัน เรื่องของฉัน',icon:'🏠',href:'home/'},
 '02':{no:'02',en:'School of Adventures',th:'โรงเรียนแห่งการผจญภัย',icon:'🏫',href:'school/'},
 '07':{no:'03',en:'Healthy Sports Day',th:'วันกีฬาสุขภาพดี',icon:'🏅',href:'sports/'},
 '03':{no:'04',en:'Phibun Hometown Quest',th:'ภารกิจบ้านเกิดพิบูล',icon:'🏞️',href:'phibun/'},
 '10':{no:'05',en:'Festivals Around Thailand',th:'เทศกาลทั่วไทย',icon:'🏮',href:'festivals/'},
 '04':{no:'06',en:'Market & Food Street',th:'ตลาดและถนนอาหาร',icon:'🛒',href:'market/'},
 '08':{no:'07',en:'Dream Jobs Day',th:'วันอาชีพในฝัน',icon:'💼',href:'jobs/'},
 '09':{no:'08',en:'Weather & Nature Camp',th:'ค่ายธรรมชาติและสภาพอากาศ',icon:'⛺',href:'camp/'},
 '05':{no:'09',en:'Around the World',th:'รอบโลก',icon:'✈️',href:'travel/'},
 '06':{no:'10',en:'Future Makers City',th:'เมืองนักสร้างอนาคต',icon:'🤖',href:'future/'},
 review:{en:'Daily Review',th:'ทบทวนประจำวัน',icon:'🔁',href:'review/',bonus:true}};
// speaking results, best first; adaptive help looks at the last RECENT first-try answers
const SPEECH_RANK={asr:4,self:3,'not-yet':2,skip:1},RECENT=20;
const clean=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fresh=()=>({version:1,name:'',level:'starter',maps:{},recent:[],answers:0,adviceAfter:0,supportOn:false,classLevel:null,tests:{},motion:'auto',recognition:false,feedback:{},createdAt:new Date().toISOString(),updatedAt:null});
let storageOK=true;

function sanitize(s){const out=fresh();if(!s||typeof s!=='object'||s.version!==1)return null;
 out.name=clean(s.name,20);out.level=Object.hasOwn(LEVELS,s.level)?s.level:'starter';
 if(typeof s.createdAt==='string')out.createdAt=s.createdAt;if(typeof s.updatedAt==='string')out.updatedAt=s.updatedAt;
 for(const [id,m] of Object.entries(s.maps||{})){if(!Object.hasOwn(WORLDS,id)||!m||typeof m!=='object')continue;const map={activities:{},stamps:{},speech:{}};
  for(const [a,v] of Object.entries(m.activities||{})){if(!/^[a-z0-9-]{1,24}$/.test(a)||!v)continue;map.activities[a]={xp:Math.max(0,Math.min(5000,Math.round(+v.xp||0))),done:v.done===true,at:typeof v.at==='string'?v.at:null};}
  for(const [k,v] of Object.entries(m.stamps||{})){if(!/^[a-z0-9-]{1,40}$/.test(k)||!v)continue;map.stamps[k]={label:clean(v.label,40),icon:clean(v.icon,8),at:typeof v.at==='string'?v.at:null};}
  for(const [k,v] of Object.entries(m.speech||{})){if(!/^[a-z0-9-]{1,40}$/.test(k)||!v||!SPEECH_RANK[v.best])continue;map.speech[k]={best:v.best,tries:Math.max(0,Math.min(999,+v.tries||0)),score:Math.max(0,Math.min(1,+v.score||0)),at:typeof v.at==='string'?v.at:null};}
  out.maps[id]=map;}
 out.recent=Array.isArray(s.recent)?s.recent.filter(x=>x===0||x===1).slice(-RECENT):[];out.answers=Math.max(0,Math.round(+s.answers||0));out.adviceAfter=Math.max(0,Math.round(+s.adviceAfter||0));out.supportOn=s.supportOn===true;out.classLevel=Object.hasOwn(LEVELS,s.classLevel)?s.classLevel:null;out.motion=['auto','reduce','full'].includes(s.motion)?s.motion:'auto';out.recognition=s.recognition===true;if(s.feedback&&typeof s.feedback==='object')for(const [k,v] of Object.entries(s.feedback))if(/^[a-z0-9]{1,12}\/[a-z0-9-]{1,24}$/.test(k)&&v)out.feedback[k]={fun:+v.fun||0,easy:+v.easy||0,learned:+v.learned||0};
 for(const k of ['pre','post']){const t=s.tests?.[k];if(t&&Number.isInteger(t.score)&&Number.isInteger(t.total)&&t.total>0&&t.score>=0&&t.score<=t.total)out.tests[k]={score:t.score,total:t.total,at:typeof t.at==='string'?t.at:null};}
 return out;}
function load(){try{const s=sanitize(JSON.parse(localStorage.getItem(KEY)));storageOK=true;if(s)return s;}catch{storageOK=false;}return migrate(fresh());}
// First visit after the update: carry over the name and Map 01 progress saved by the older version.
function migrate(p){try{const old=JSON.parse(localStorage.getItem('sanor-home-welcome-v1'));if(old&&old.version===1){p.name=clean(old.name,20);const done=Array.isArray(old.completed)?old.completed.filter(x=>typeof x==='string').length:0;if(done){p.maps['01']={activities:{welcome:{xp:Math.min(10,done)*XP.step+(old.done?XP.bonus:0),done:!!old.done,at:null}},stamps:{}};}}}catch{}return p;}
let state=load();const listeners=new Set();
function save(){state.updatedAt=new Date().toISOString();try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true;}catch{storageOK=false;}emit();}
const eventListeners=new Set();let seq=0;
// active play time (for the pilot): seconds count only while the page is visible and the player did something in the last minute
let tracking=null,activeSecs=0,lastInput=0;
function flushTime(){if(tracking&&activeSecs>=5)event({kind:'time',world:tracking.world,activity:tracking.activity,seconds:Math.round(activeSecs)});activeSecs=0;}
if(root.document){for(const t of ['pointerdown','keydown','touchstart','wheel'])root.document.addEventListener(t,()=>{lastInput=Date.now();},{passive:true,capture:true});
 setInterval(()=>{if(tracking&&root.document.visibilityState==='visible'&&Date.now()-lastInput<60000)activeSecs++;if(activeSecs>=60)flushTime();},1000);
 root.document.addEventListener('visibilitychange',()=>{if(root.document.visibilityState==='hidden')flushTime();});root.addEventListener('pagehide',flushTime);}
function event(e){const ev={id:Date.now().toString(36)+'-'+(seq++).toString(36)+'-'+Math.random().toString(36).slice(2,8),at:new Date().toISOString(),...e};for(const f of eventListeners){try{f(ev);}catch(err){console.error(err);}}}
function emit(){applyThai();for(const f of listeners){try{f(api.get());}catch(e){console.error(e);}}}
root.addEventListener?.('storage',e=>{if(e.key===KEY||e.key===null){state=load();emit();}});

function map(id){if(!Object.hasOwn(WORLDS,id))throw Error('Unknown world '+id);const m=state.maps[id]||(state.maps[id]={activities:{},stamps:{},speech:{}});m.speech=m.speech||{};return m;}
const mapXp=id=>Object.values(state.maps[id]?.activities||{}).reduce((s,a)=>s+a.xp,0);

// ---------- Thai help (scaffolding) ----------
function thaiMode(){return LEVELS[state.classLevel||state.level].thai;}
// reduce motion: the player's choice, or the device setting (prefers-reduced-motion) when left on 'auto'
function reducedMotion(){return state.motion==='reduce'||(state.motion==='auto'&&!!root.matchMedia&&root.matchMedia('(prefers-reduced-motion: reduce)').matches);}
function applyThai(doc=root.document){if(!doc?.documentElement)return;doc.documentElement.dataset.thai=thaiMode();doc.documentElement.dataset.motion=reducedMotion()?'reduce':'full';}
function th(text,tag='span'){return text?`<${tag} class="th" lang="th">${esc(text)}</${tag}>`:'';}
if(root.document){applyThai();
 // Explorer level: Thai is veiled; tapping (or Enter/Space on) a veiled line reveals it.
 const reveal=e=>{const el=e.target.closest?.('.th');if(!el||thaiMode()!=='tap')return;if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;if(!el.classList.contains('open')){e.preventDefault();e.stopPropagation();el.classList.add('open');}};
 root.document.addEventListener('click',reveal,true);root.document.addEventListener('keydown',reveal,true);
 // Keep veiled lines reachable by keyboard and labelled for screen readers.
 const mark=()=>{for(const el of root.document.querySelectorAll('.th')){if(thaiMode()==='tap'&&!el.classList.contains('open')){el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','แตะเพื่อดูคำแปลภาษาไทย');}else{el.removeAttribute('tabindex');el.removeAttribute('role');el.removeAttribute('aria-label');}}};
 new MutationObserver(mark).observe(root.document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['data-thai','class']});
 root.document.addEventListener('DOMContentLoaded',mark);}

// A small header control every page can mount: cycles the three levels.
function mountLevelButton(host){if(!host)return;const b=root.document.createElement('button');b.type='button';b.className='sq-level';
 const paint=()=>{const lock=!!state.classLevel,L=LEVELS[state.classLevel||state.level];b.innerHTML=`<span aria-hidden="true">${lock?'🔒':L.icon}</span><span class="sq-level-text">ภาษาไทย: <b>${{show:'เปิด',tap:'แตะดู',hide:'ปิด'}[L.thai]}</b></span>`;b.classList.toggle('locked',lock);
  b.title=lock?`ครูกำหนดระดับ ${L.th} (${L.en}) ให้ทั้งห้อง · ${L.about}`:`ระดับ ${L.th} (${L.en}) · ${L.about} · คลิกเพื่อเปลี่ยน`;b.setAttribute('aria-label',lock?`ตัวช่วยภาษาไทย: ${L.about}. ครูเป็นผู้กำหนด`:`ตัวช่วยภาษาไทย: ${L.about}. กดเพื่อเปลี่ยนระดับ`);};
 b.onclick=()=>{if(state.classLevel)return;const order=Object.keys(LEVELS);api.setLevel(order[(order.indexOf(state.level)+1)%order.length]);};
 listeners.add(paint);paint();host.append(b);return b;}

const api={XP,LEVELS,WORLDS,KEY,
 mapNo:id=>(WORLDS[id]&&WORLDS[id].no)||id,   // the map number shown to people ("Map 03") for a world id
 get:()=>JSON.parse(JSON.stringify(state)),storageOK:()=>storageOK,
 name:()=>state.name,setName(n){const v=clean(n,20);if(v!==state.name){state.name=v;save();}},
 level:()=>state.classLevel||state.level,setLevel(l){if(state.classLevel)return;if(Object.hasOwn(LEVELS,l)&&l!==state.level){state.level=l;save();}},
 classLevel:()=>state.classLevel,setClassLevel(l){const v=Object.hasOwn(LEVELS,l)?l:null;if(v!==state.classLevel){state.classLevel=v;save();}},
 // speech recognition sends the voice to the browser maker (Google in Chrome), so it stays off until switched on
 recognitionAllowed:()=>state.recognition,setRecognition(v){if(!!v!==state.recognition){state.recognition=!!v;save();}},
 reducedMotion,motion:()=>state.motion,setMotion(m){if(['auto','reduce','full'].includes(m)&&m!==state.motion){state.motion=m;save();}},
 // ---------- pilot data: play time, steps, feedback (sent to the class by shared/sync.js) ----------
 // track(world, activity): count active seconds (page visible and touched/typed in the last 60 s) and send them each minute
 track(world,activity){flushTime();tracking={world,activity};},
 step(world,activity,item,action){event({kind:'step',world,activity,item:String(item).slice(0,64),action});},
 feedback(world,activity,r){state.feedback[world+'/'+activity]={fun:r.fun|0,easy:r.easy|0,learned:r.learned|0};save();event({kind:'feedback',world,activity,fun:r.fun|0,easy:r.easy|0,learned:r.learned|0,comment:String(r.comment||'').slice(0,300)});},
 feedbackGiven:(world,activity)=>!!state.feedback[world+'/'+activity],
 onEvent(f){eventListeners.add(f);return()=>eventListeners.delete(f);},
 // pre/post test: the first attempt is kept
 recordTest(kind,{score,total,answers=[]}){if(!['pre','post'].includes(kind)||state.tests[kind])return false;state.tests[kind]={score,total,at:new Date().toISOString()};save();event({kind:'test',test:kind,score,total,answers});return true;},
 test:kind=>state.tests[kind]?{...state.tests[kind]}:null,
 thaiMode,applyThai,th,esc,mountLevelButton,
 // Report an activity's progress. XP never goes down (replaying keeps your best), stamps are kept forever.
 record(mapId,activity,{xp=0,stamps=[],done=false}={}){const m=map(mapId);const a=m.activities[activity]||(m.activities[activity]={xp:0,done:false,at:null});let changed=false;
  const x=Math.max(0,Math.round(+xp||0));if(x>a.xp){a.xp=x;changed=true;}if(done&&!a.done){a.done=true;a.at=new Date().toISOString();changed=true;}
  for(const s of stamps){const id=String(s.id||'').toLowerCase().replace(/[^a-z0-9-]/g,'-').slice(0,40);if(!id||m.stamps[id])continue;m.stamps[id]={label:clean(s.label,40),icon:clean(s.icon,8),at:new Date().toISOString()};changed=true;}
  if(changed){save();event({kind:'progress',world:mapId,activity,xp:a.xp,done:a.done,stamps:Object.keys(m.stamps).length});}return changed;},
 mapXp,totalXp:()=>Object.keys(state.maps).reduce((s,id)=>s+mapXp(id),0),
 stamps:id=>Object.entries(state.maps[id]?.stamps||{}).map(([k,v])=>({id:k,...v})),
 activity:(id,a)=>({...(state.maps[id]?.activities?.[a]||{xp:0,done:false,at:null})}),
 onChange(f){listeners.add(f);return()=>listeners.delete(f);},
 // ---------- speaking ----------
 // result from SQVoice: {mode:'asr'|'self'|'skip', passed, score}. Keeps the best result per task.
 recordSpeech(mapId,id,r={}){const m=map(mapId);id=String(id).toLowerCase().replace(/[^a-z0-9-]/g,'-').slice(0,40);
  const best=r.mode==='skip'?'skip':!r.passed?'not-yet':r.mode==='asr'?'asr':'self';const cur=m.speech[id]||{best:'skip',tries:0,score:0,at:null};
  event({kind:'speech',world:mapId,activity:id.split('-')[0],item:id,result:best});cur.tries++;if(SPEECH_RANK[best]>=SPEECH_RANK[cur.best]){cur.best=best;cur.at=new Date().toISOString();}cur.score=Math.max(cur.score,+r.score||0);m.speech[id]=cur;save();return{...cur};},
 speech:id=>Object.entries(state.maps[id]?.speech||{}).map(([k,v])=>({id:k,...v})),
 speechStats(){const all=Object.values(state.maps).flatMap(m=>Object.values(m.speech||{}));return{tasks:all.length,spoken:all.filter(v=>v.best==='asr'||v.best==='self').length,recognised:all.filter(v=>v.best==='asr').length,skipped:all.filter(v=>v.best==='skip').length};},
 // ---------- adaptive help ----------
 // Call once per question with whether the FIRST answer was right without a hint.
 // detail: {world, activity, item, label, correct, hint} for the teacher's report (sent by shared/sync.js when in a class)
 logAnswer(firstTry,detail={}){event({kind:'answer',world:detail.world||'',activity:detail.activity||'',item:String(detail.item||'').slice(0,64),label:String(detail.label||'').slice(0,160),correct:detail.correct??!!firstTry,firstTry:!!firstTry,hint:!!detail.hint});state.recent.push(firstTry?1:0);state.recent=state.recent.slice(-RECENT);state.answers++;const a=api.accuracy();
  if(a.n>=8&&a.rate<.5)state.supportOn=true;else if(state.supportOn&&a.rate>=.65)state.supportOn=false;save();},
 accuracy(){const n=state.recent.length;return{n,rate:n?state.recent.reduce((x,y)=>x+y,0)/n:0};},
 // More help (fewer choices, hints shown after a mistake) while first-try accuracy is under 50%.
 support:()=>state.supportOn,
 // 'level-up' when the last answers are over 85% right and there is a level left to try.
 advice(){const a=api.accuracy();if(a.n>=12&&a.rate>.85&&state.level!=='challenger'&&state.answers>=state.adviceAfter)return'level-up';return null;},
 nextLevel(){const o=Object.keys(LEVELS);return o[Math.min(o.length-1,o.indexOf(state.level)+1)];},
 snoozeAdvice(){state.adviceAfter=state.answers+10;save();},
 reset(){state=fresh();save();}};
root.SanorProfile=api;
})(typeof window!=='undefined'?window:globalThis);
