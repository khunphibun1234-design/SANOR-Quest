const {test,expect}=require('./fixtures');const {watch,MISSION_TIMEOUT}=require('./helpers');const {playMission}=require('./story-helper');
const done=(world,ids)=>{localStorage.clear();for(const id of ids)SanorProfile.record(world,id,{xp:300,done:true});};
test('Map 01 mission 3: An Afternoon in the Garden',async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
  await page.goto('/home/?quality=low&speed=4');await page.evaluate(()=>{localStorage.clear();localStorage.setItem('sanor-home-welcome-v1',JSON.stringify({version:1,studiedTable:true,name:'Ploy',done:true}));SanorProfile.record('01','table',{xp:300,done:true});});
  await page.goto('/home/?quality=low&speed=4&mission=garden');
  await expect(page.locator('#missionTitle')).toHaveText('An Afternoon in the Garden');
  await page.click('#startBtn');
  await playMission(page,{card:{thanks:'Thank you for visiting my home.',together:'We played chess together.',again:'Please come again soon.'}});
  await expect(page.locator('#reportContent')).toContainText('260 XP');               // 8 questions × 20 + 100
  expect(await page.evaluate(()=>[SanorProfile.activity('01','garden').done,SanorProfile.stamps('01').some(s=>s.id==='home-garden-done')])).toEqual([true,true]);
  expect(errors).toEqual([]);});
test('Map 01 bonus: Video Call Home Tour (locked until the 3 main missions, speaking, call frame)',async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
  await page.goto('/');await page.evaluate(()=>{localStorage.clear();SanorProfile.record('01','welcome',{xp:300,done:true});});await page.reload();
  await expect(page.locator('#missionList li.bonus')).toHaveClass(/locked/);await expect(page.locator('#missionName')).toHaveText('1 of 3 completed');
  await page.evaluate(()=>{for(const m of ['table','garden'])SanorProfile.record('01',m,{xp:300,done:true});});await page.reload();
  await expect(page.locator('#missionList li.bonus')).not.toHaveClass(/locked/);await expect(page.locator('#missionName')).toHaveText('3 of 3 completed');
  await page.goto('/home/?quality=low&speed=4&mission=videocall');
  await expect(page.locator('#missionTitle')).toHaveText('Video Call Home Tour');await expect(page.locator('#missionNumber')).toHaveText('BONUS MISSION');
  await expect(page.locator('#callFrame')).toBeHidden();
  await page.click('#startBtn');await expect(page.locator('#callFrame')).toBeVisible();
  await playMission(page,{card:{favourite:'My favourite room is the garden.',there:'We water the plants there.'}});
  await expect(page.locator('#reportContent')).toContainText('340 XP');               // 12 questions × 20 + 100
  await expect(page.locator('#nextMission')).toBeHidden();
  expect(await page.evaluate(()=>SanorProfile.activity('01','videocall').done)).toBe(true);
  expect(errors).toEqual([]);});
test('Map 02 bonus: Morning News on School Radio (news notepad, Auntie Noi, ON AIR)',async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
  await page.goto('/school/?quality=low&speed=4');await page.evaluate(()=>{localStorage.clear();for(const m of ['timetable','tour','club'])SanorProfile.record('02',m,{xp:300,done:true});});
  await page.goto('/school/?quality=low&speed=4&mission=radio');
  await expect(page.locator('#missionTitle')).toHaveText('Morning News on School Radio');await expect(page.locator('#missionNumber')).toHaveText('BONUS MISSION');
  await page.fill('#playerName','Ploy');await page.click('#startBtn');
  await expect(page.locator('#newsPad')).toContainText('0 / 4');
  await playMission(page,{card:{news:'The library has new English books.',when:'It is on Wednesday.'}});
  await expect(page.locator('#reportContent')).toContainText('340 XP');               // 12 questions × 20 + 100
  await expect(page.locator('#newsPad')).toBeHidden();
  expect(await page.evaluate(()=>SanorProfile.activity('02','radio').done)).toBe(true);
  expect(errors).toEqual([]);});
test('Map 03 bonus: Sports Day Photo Diary (Mind, polaroid strip)',async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
  await page.goto('/sports/?quality=low&speed=4');await page.evaluate(()=>{localStorage.clear();for(const m of ['team','nurse','week'])SanorProfile.record('07',m,{xp:300,done:true});});
  await page.goto('/sports/?quality=low&speed=4&mission=photos');
  await expect(page.locator('#missionTitle')).toHaveText('Sports Day Photo Diary');await expect(page.locator('#missionNumber')).toHaveText('BONUS MISSION');
  await page.fill('#playerName','Ploy');await page.click('#startBtn');
  await expect(page.locator('#photoStrip')).toContainText('0 / 4');
  await playMission(page,{card:{caption:'In this photo, Alex is running.',why:'I like it because we won.'}});
  await expect(page.locator('#reportContent')).toContainText('360 XP');               // 13 questions × 20 + 100
  await expect(page.locator('#photoStrip')).toBeHidden();
  expect(await page.evaluate(()=>SanorProfile.activity('07','photos').done)).toBe(true);
  expect(errors).toEqual([]);});
test('Map 04 bonus: Hometown Live (live frame, Tom and Lily, salapao shops)',async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
  await page.goto('/phibun/?quality=low&speed=4');await page.evaluate(()=>{localStorage.clear();for(const m of ['guide','songkran','plans'])SanorProfile.record('03',m,{xp:300,done:true});});
  await page.goto('/phibun/?quality=low&speed=4&mission=vlog');
  await expect(page.locator('#missionTitle')).toHaveText('Hometown Live');await expect(page.locator('#missionNumber')).toHaveText('BONUS MISSION');
  await page.fill('#playerName','Ploy');await page.click('#startBtn');
  await expect(page.locator('#liveFrame')).toContainText('LIVE');
  await playMission(page,{card:{visit:'You can see Kaeng Saphue in Phibun.',try:'You should try Phibun kuay jap.'}});
  await expect(page.locator('#reportContent')).toContainText('360 XP');               // 13 questions × 20 + 100
  await expect(page.locator('#liveFrame')).toBeHidden();
  expect(await page.evaluate(()=>SanorProfile.activity('03','vlog').done)).toBe(true);
  expect(errors).toEqual([]);});
test('Map 05 bonus: Rocket Festival (Uncle Kham, rocket built part by part)',async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
  await page.goto('/festivals/?quality=low&speed=4');await page.evaluate(()=>{localStorage.clear();for(const m of ['calendar','krathong','reporter'])SanorProfile.record('10',m,{xp:300,done:true});});
  await page.goto('/festivals/?quality=low&speed=4&mission=rocket');
  await expect(page.locator('#missionTitle')).toHaveText('Rocket Festival');await expect(page.locator('#missionNumber')).toHaveText('BONUS MISSION');
  await page.fill('#playerName','Ploy');await page.click('#startBtn');
  await expect(page.locator('#rocketPad')).toContainText('Parts: 0 / 4');
  await playMission(page,{card:{when:'The Rocket Festival is in May.',why:'People send rockets up to ask for rain.'}});
  await expect(page.locator('#reportContent')).toContainText('360 XP');               // 13 questions × 20 + 100
  await expect(page.locator('#rocketPad')).toBeHidden();
  expect(await page.evaluate(()=>SanorProfile.activity('10','rocket').done)).toBe(true);
  expect(errors).toEqual([]);});
test("Map 06 bonus: Grandma's Market Stall (customers, cash box)",async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
  await page.goto('/market/?quality=low&speed=4');await page.evaluate(()=>{localStorage.clear();for(const m of ['shopping','meal','party'])SanorProfile.record('04',m,{xp:300,done:true});});
  await page.goto('/market/?quality=low&speed=4&mission=stall');
  await expect(page.locator('#missionTitle')).toHaveText("Grandma's Market Stall");await expect(page.locator('#missionNumber')).toHaveText('BONUS MISSION');
  await page.fill('#playerName','Ploy');await page.click('#startBtn');
  await expect(page.locator('#cashBox')).toContainText('Sales: 0 baht');
  await playMission(page,{card:{sold:'We sold grilled chicken and sticky rice.',price:'Moo ping is 10 baht a stick.'}});
  await expect(page.locator('#reportContent')).toContainText('360 XP');               // 13 questions × 20 + 100
  await expect(page.locator('#cashBox')).toBeHidden();
  expect(await page.evaluate(()=>SanorProfile.activity('04','stall').done)).toBe(true);
  expect(errors).toEqual([]);});
test('Map 07 bonus: Hometown Heroes (podcast, hero cards)',async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
  await page.goto('/jobs/?quality=low&speed=4');await page.evaluate(()=>{localStorage.clear();for(const m of ['jobs','skills','dream'])SanorProfile.record('08',m,{xp:300,done:true});});
  await page.goto('/jobs/?quality=low&speed=4&mission=heroes');
  await expect(page.locator('#missionTitle')).toHaveText('Hometown Heroes');await expect(page.locator('#missionNumber')).toHaveText('BONUS MISSION');
  await page.fill('#playerName','Ploy');await page.click('#startBtn');
  await expect(page.locator('#heroCards')).toContainText('Heroes met: 0 / 3');
  await playMission(page,{card:{hero:'Uncle Boon catches fish every day.',dream:"I'd like to be a nurse because I like helping people."}});
  await expect(page.locator('#reportContent')).toContainText('360 XP');               // 13 questions × 20 + 100
  await expect(page.locator('#heroCards')).toBeHidden();
  expect(await page.evaluate(()=>SanorProfile.activity('08','heroes').done)).toBe(true);
  expect(errors).toEqual([]);});
test('Map 08 bonus: A Year in Phibun (season wheel, thermometers)',async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
  await page.goto('/camp/?quality=low&speed=4');await page.evaluate(()=>{localStorage.clear();for(const m of ['pack','trail','storm'])SanorProfile.record('09',m,{xp:300,done:true});});
  await page.goto('/camp/?quality=low&speed=4&mission=year');
  await expect(page.locator('#missionTitle')).toHaveText('A Year in Phibun');await expect(page.locator('#missionNumber')).toHaveText('BONUS MISSION');
  await page.fill('#playerName','Ploy');await page.click('#startBtn');
  await expect(page.locator('#seasonWheel')).toContainText('Hot · Rainy · Cool');
  await playMission(page,{card:{weather:"It's cool and foggy in the morning.",season:'I like the rainy season best because the fields are green.'}});
  await expect(page.locator('#reportContent')).toContainText('360 XP');               // 13 questions × 20 + 100
  await expect(page.locator('#seasonWheel')).toBeHidden();
  expect(await page.evaluate(()=>SanorProfile.activity('09','year').done)).toBe(true);
  expect(errors).toEqual([]);});
test('Map 09 bonus: Ticket to Phibun (route map, fares)',async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
  await page.goto('/travel/?quality=low&speed=4');await page.evaluate(()=>{localStorage.clear();for(const m of ['directions','hotel','lostbag'])SanorProfile.record('05',m,{xp:300,done:true});});
  await page.goto('/travel/?quality=low&speed=4&mission=trip');
  await expect(page.locator('#missionTitle')).toHaveText('Ticket to Phibun');await expect(page.locator('#missionNumber')).toHaveText('BONUS MISSION');
  await page.fill('#playerName','Ploy');await page.click('#startBtn');
  await expect(page.locator('#tripMap')).toContainText('Train or plane?');
  await playMission(page,{card:{how:'Alex will take the night train to Ubon and then a van.',stay:'Alex will stay at a homestay because it is next to the river.'}});
  await expect(page.locator('#reportContent')).toContainText('360 XP');               // 13 questions × 20 + 100
  await expect(page.locator('#tripMap')).toBeHidden();
  expect(await page.evaluate(()=>SanorProfile.activity('05','trip').done)).toBe(true);
  expect(errors).toEqual([]);});
test('Map 10 bonus: Phibun 2045 (time capsule)',async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
  await page.goto('/future/?quality=low&speed=4');await page.evaluate(()=>{localStorage.clear();for(const m of ['design','ideas','present'])SanorProfile.record('06',m,{xp:300,done:true});});
  await page.goto('/future/?quality=low&speed=4&mission=city');
  await expect(page.locator('#missionTitle')).toHaveText('Phibun 2045');await expect(page.locator('#missionNumber')).toHaveText('BONUS MISSION');
  await page.fill('#playerName','Ploy');await page.click('#startBtn');
  await expect(page.locator('#timeCapsule')).toContainText('2026 → 2045');
  await playMission(page,{card:{future:'There will be solar boats on the Mun River.',capsule:'I will put my phone in it because it will be very old in 2045.'}});
  await expect(page.locator('#reportContent')).toContainText('360 XP');               // 13 questions × 20 + 100
  await expect(page.locator('#timeCapsule')).toBeHidden();
  expect(await page.evaluate(()=>SanorProfile.activity('06','city').done)).toBe(true);
  expect(errors).toEqual([]);});
for(const [id,card,next] of [
  ['timetable',{time:'English is at half past nine.',favourite:'My favourite lesson is music.'},'Show Your Friend Around'],
  ['tour',{place:'This is our library.',like:'I like the music club.',invite:"Let's go to the canteen."},'Join the Music Club'],
  ['club',{event:'The Music Club Concert',when:'It is on Friday at the stage.',invite:'Please come and listen to Alex!'},'Morning News on School Radio']]){
  test(`Map 02 3D mission: ${id}`,async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
    await page.goto('/school/?quality=low&speed=4');const before={timetable:[],tour:['timetable'],club:['timetable','tour']}[id];
    await page.evaluate(([b])=>{localStorage.clear();for(const x of b)SanorProfile.record('02',x,{xp:300,done:true});},[before]);
    await page.goto('/school/?quality=low&speed=4&mission='+id);
    await page.fill('#playerName','Ploy');await page.click('#startBtn');
    await playMission(page,{card});
    await expect(page.locator('#reportContent')).toContainText('Passport stamp');
    if(next)await expect(page.locator('#nextMission')).toContainText(next);else await expect(page.locator('#nextMission')).toBeHidden();
    const r=await page.evaluate(i=>[SanorProfile.activity('02',i),SanorProfile.stamps('02').some(s=>s.id==='school-'+i+'-done')],id);
    expect(r[0]).toMatchObject({done:true});expect(r[1]).toBe(true);
    expect(errors).toEqual([]);});}
// Story worlds after Map 02: the first story mission of each world, played in 3D from start to report
const {load}=require('./unit/load');const {SQContent}=load(['content/content.js']);
for(const [wid,mid] of [['03','guide'],['04','shopping'],['05','directions'],['06','design'],['07','team'],['08','jobs'],['09','pack'],['10','calendar']]){
  const w=SQContent.worlds[wid],m=w.missions.find(x=>x.id===mid),card=Object.fromEntries(m.card.fields.map(f=>[f.id,f.example.en]));
  test(`Map ${wid} 3D mission: ${mid}`,async({page})=>{test.setTimeout(MISSION_TIMEOUT);const errors=watch(page);
    await page.goto(`/${w.slug}/?quality=low&speed=4`);await page.evaluate(()=>localStorage.clear());
    await page.goto(`/${w.slug}/?quality=low&speed=4&mission=${mid}`);
    await page.fill('#playerName','Ploy');await page.click('#startBtn');
    await playMission(page,{card});
    await expect(page.locator('#reportContent')).toContainText('Passport stamp');
    await expect(page.locator('#nextMission')).toContainText(w.missions.find(x=>x.id===w.missionOrder[1]).title.en);
    const r=await page.evaluate(([wid,mid])=>[SanorProfile.activity(wid,mid).done,SanorProfile.mapXp(wid)],[wid,mid]);
    expect(r).toEqual([true,6*20+100]);
    expect(errors).toEqual([]);});}
