// Shared helpers for the content build, the audio report and the tests.
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');
const PLANNED=[];   // map numbers held for worlds that are announced but not built yet, e.g. ['11']
const readJSON=f=>JSON.parse(fs.readFileSync(path.join(ROOT,f),'utf8'));
function load(){
  const words=readJSON('content/words.json').words;
  const tests=readJSON('content/tests.json');
  const worlds={};
  for(const f of fs.readdirSync(path.join(ROOT,'content/worlds')).filter(f=>f.endsWith('.json')).sort()){
    const w=readJSON('content/worlds/'+f);worlds[w.id]=w;}
  return {words,worlds,tests};}

// Every line the game can play aloud, with where it lives and the file it needs.
function spokenLines({words,worlds}){
  const out=[];const add=(world,where,t,suggest)=>{if(t&&t.en)out.push({world,where,en:t.en,th:t.th||'',audio:t.audio||null,suggest});};
  for(const w of words){add('words','word: '+w.id,{en:w.en,audio:w.audio},`word-${w.id}.mp3`);if(w.example)add('words','example: '+w.id,w.example,`word-${w.id}-example.mp3`);}
  for(const world of Object.values(worlds))for(const m of world.missions){const p=`${world.id}-${m.id}`;
    if(m.type==='story'){
      for(const [id,q] of Object.entries(m.questions)){add(world.id,`${m.id} · ${id} · line`,q.line,`${p}-${id}-line.mp3`);
        if(q.choices)add(world.id,`${m.id} · ${id} · answer`,q.choices[q.answer],`${p}-${id}-answer.mp3`);
        if(q.answerText)add(world.id,`${m.id} · ${id} · answer`,q.answerText,`${p}-${id}-answer.mp3`);
        if(q.kind==='speak')add(world.id,`${m.id} · ${id} · say aloud`,q.target,`${p}-${id}-say.mp3`);}
      m.speaking.forEach((s,i)=>add(world.id,`${m.id} · speaking ${i+1}`,s,`${p}-speak-${i+1}.mp3`));
      (m.vocabulary||[]).forEach(v=>add(world.id,`${m.id} · word book · ${v.word}`,v.example,`${p}-book-${v.word.replace(/\s+/g,'-')}.mp3`));}
    if(m.type==='tap3d')m.items.forEach(it=>{add(world.id,`${m.id} · ${it.word} · line`,it.line,`${p}-${it.word}-line.mp3`);add(world.id,`${m.id} · ${it.word} · word + line`,it.wordLine,`${p}-${it.word}-wordline.mp3`);});
    if(m.type==='quiz')m.questions.forEach(q=>add(world.id,`${m.id} · ${q.id} · line`,q.line,`${p}-${q.id}-line.mp3`));
    if(m.speak)add(world.id,`${m.id} · speaking task`,m.speak.target,`${p}-speak.mp3`);}
  // the same sentence can appear in several places: one recording serves them all
  const known=new Map(out.filter(l=>l.audio).map(l=>[l.en,l.audio]));
  for(const l of out)if(!l.audio&&known.has(l.en))l.audio=known.get(l.en);
  return out;}

function validate({words,worlds}){
  const errors=[],need=(c,msg)=>{if(!c)errors.push(msg);};
  const ids=new Set();for(const w of words){need(w.id&&w.en&&w.th,`word ${w.id}: id, en and th are required`);need(!ids.has(w.id),`word ${w.id}: duplicate`);ids.add(w.id);
    need(['Pre-A1','A1','A2','B1'].includes(w.cefr),`word ${w.id}: cefr must be Pre-A1, A1, A2 or B1`);need(Array.isArray(w.worlds)&&w.worlds.every(x=>worlds[x]),`word ${w.id}: unknown world`);}
  // "no" is the map number players and teachers see (play order); "id" stays fixed so saved data keeps working
  // PLANNED: map numbers held for worlds shown as "Coming soon" on the town page (no content yet)
  const nos=[...Object.values(worlds).map(w=>w.no),...PLANNED].sort();need(nos.every((n,i)=>n===String(i+1).padStart(2,'0')),`worlds: "no" must number the maps 01…${String(nos.length).padStart(2,'0')} once each`);
  for(const world of Object.values(worlds)){const W=`world ${world.id}`;need(world.title?.en&&world.title?.th,`${W}: title.en and title.th are required`);
    // bonus missions: optional story missions after the main ones; they never count towards "3 of 3 completed"
    for(const id of world.bonus||[]){const m=world.missions.find(x=>x.id===id);need(m&&m.type==='story'&&m.bonus===true,`${W}: bonus ${id} must be a story mission with "bonus": true`);need(!(world.missionOrder||[]).includes(id),`${W}: bonus ${id} must not be in missionOrder`);if(m)need(m.summary?.en&&m.summary?.th,`${W} mission ${id}: summary en/th is required`);}
    if(world.missionOrder)for(const id of world.missionOrder){const m=world.missions.find(x=>x.id===id);need(m,`${W}: missionOrder names unknown mission ${id}`);if(m)need(m.summary?.en&&m.summary?.th,`${W} mission ${id}: summary en/th is required`);}
    for(const m of world.missions){const M=`${W} mission ${m.id}`;
      const checkQ=(q,id)=>{const Q=`${M} question ${id}`;need(q.line?.en,`${Q}: line.en is required`);need(q.line?.th,`${Q}: line.th (Thai) is required`);
        if(['choice','listen'].includes(q.kind))need(Array.isArray(q.choices)&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.choices.length,`${Q}: answer must point at a choice`);
        if(q.kind==='order')need(Array.isArray(q.tokens)&&q.tokens.length>1,`${Q}: order needs tokens`);
        if(q.kind==='speak')need(q.target?.en&&q.target?.th,`${Q}: speak needs target en/th`);
        need(['choice','listen','order','speak'].includes(q.kind),`${Q}: unknown kind ${q.kind}`);
        if(q.hint)need(q.hint.th,`${Q}: hint.th (Thai) is required`);};
      if(m.type==='story'){const places=world.places||{};need(Object.keys(places).length,`${W}: story missions need world "places"`);
        for(const [id,q] of Object.entries(m.questions)){checkQ(q,id);if(q.at)need(places[q.at],`${M} question ${id}: unknown place ${q.at}`);
          if(q.table)need(q.table.caption?.en&&q.table.caption?.th&&Array.isArray(q.table.rows),`${M} question ${id}: table needs caption en/th and rows`);}
        const used=new Set();
        for(const s of m.stages){need(places[s.target],`${M} stage ${s.id}: unknown place ${s.target}`);need(s.title&&s.th&&s.go,`${M} stage ${s.id}: title, th and go are required`);
          for(const q of s.questions){need(m.questions[q],`${M} stage ${s.id}: unknown question ${q}`);need(!used.has(q),`${M}: question ${q} is used twice`);used.add(q);if(s.anyOrder)need(m.questions[q]?.at,`${M} stage ${s.id}: any-order questions need "at"`);}}
        need(m.stages.at(-1).questions.length===0,`${M}: the last stage must be the finale (no questions)`);
        need(Object.keys(m.questions).every(q=>used.has(q)),`${M}: every question must belong to a stage`);}
      else if(m.type==='quiz')m.questions.forEach(q=>checkQ(q,q.id));
      else if(m.type==='tap3d'){const names=m.items.map(i=>i.word);m.items.forEach((it,i)=>{need(it.line?.en&&it.line?.th,`${M} item ${it.word}: line en/th required`);need(it.choices.includes(it.word)&&it.choices.every(c=>names.includes(c)),`${M} item ${it.word}: choices must include the answer and only known items`);});}
      else errors.push(`${M}: unknown mission type ${m.type}`);
      // every mission needs one speaking task (Phase 3 rule)
      need(m.speak||(m.speaking&&m.speaking.length),`${M}: needs a speaking task ("speak" or "speaking")`);
      if(m.speak)need(m.speak.id&&m.speak.target?.en&&m.speak.target?.th&&m.speak.prompt?.en&&m.speak.prompt?.th,`${M}: speak needs id, prompt en/th and target en/th`);
      (m.speaking||[]).forEach((x,i)=>need(x.en&&x.th,`${M}: speaking ${i+1} needs en and th`));
      if(m.card){need(m.card.intro?.en&&m.card.intro?.th,`${M}: card.intro en/th required`);for(const f of m.card.fields){const F=`${M} card field ${f.id}`;need(f.label?.en&&f.label?.th&&f.help?.en&&f.help?.th&&f.example?.en,`${F}: label, help (en/th) and example are required`);
        need(f.rules&&f.rules.minWords>0,`${F}: rules.minWords is required`);for(const r of [...(f.rules?.all||[]),...(f.rules?.any||[])]){try{new RegExp(r,'i');}catch{errors.push(`${F}: bad pattern ${r}`);}}
        need(f.example&&require('../shared/mission.js').checkWriting(f.example.en,f.rules),`${F}: the example must pass its own rules`);}}}}
  if(arguments[0].tests){const T=arguments[0].tests;need(T.title?.en&&T.title?.th,'tests: title en/th required');
    need(T.forms?.pre?.parts&&T.forms?.post?.parts,'tests: forms.pre and forms.post are required (two parallel forms)');
    const seen=new Set(),byForm={};
    for(const [form,F] of Object.entries(T.forms||{})){byForm[form]=new Map();
      for(const part of F.parts||[]){need(part.title?.en&&part.title?.th&&part.instruction?.en&&part.instruction?.th,`tests ${form} part ${part.id}: title and instruction en/th required`);
        for(const it of part.items){need(!seen.has(it.id),`tests: duplicate item ${it.id}`);seen.add(it.id);byForm[form].set(it.id,{...it,part:part.id});
          need(it.prompt?.en&&Array.isArray(it.choices)&&it.choices.length>=2&&Number.isInteger(it.answer)&&it.answer>=0&&it.answer<it.choices.length,`tests item ${it.id}: prompt, choices and a valid answer are required`);
          if(it.word)need(words.some(w=>w.id===it.word),`tests item ${it.id}: unknown word ${it.word}`);
          if(it.map!==undefined)need(Object.hasOwn(arguments[0].worlds||{},it.map),`tests item ${it.id}: unknown map ${it.map}`);}}}
    // every post item is the parallel of one pre item: same map and same part, and each pre item is used once
    if(byForm.pre&&byForm.post){need(byForm.pre.size===byForm.post.size,`tests: pre has ${byForm.pre.size} items but post has ${byForm.post.size}`);const used=new Set();
      for(const it of byForm.post.values()){const a=byForm.pre.get(it.pair);need(a,`tests post item ${it.id}: "pair" must name a pre item`);
        if(a){need(!used.has(a.id),`tests: pre item ${a.id} is paired twice`);used.add(a.id);need(a.map===it.map&&a.part===it.part,`tests post item ${it.id}: must have the same map and part as ${a.id}`);}}}}
  return errors;}
module.exports={ROOT,PLANNED,load,validate,spokenLines};
