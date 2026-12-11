const {test,expect}=require('./fixtures');const {watch}=require('./helpers');
// The first card of every 3D world: picture, goal, missions with progress, start button and links to the next/previous map.
// [slug, map number shown to players, title] — internal ids stay 01–08 by folder; the shown number follows play order.
const MAPS=[['home','01','My Home'],['school','02','My School'],['sports','03','Sports Day'],['phibun','04','My Hometown'],['festivals','05','Ubon Festivals'],['market','06','Market'],['jobs','07','My Dream Jobs'],['camp','08','Weather'],['travel','09','Travel'],['future','10','Future World']];
for(const [slug,no,title] of MAPS)test(`Map ${no} cover shows the world, its goal and 3 missions`,async({page})=>{
  const errors=watch(page);await page.goto(`/${slug}/?quality=low`);
  const card=page.locator('#intro .map-intro');
  await expect(card.locator('.map-no')).toHaveText(`Map ${no} / 10`);
  await expect(card.locator('#mapTitle')).toContainText(title);
  await expect(card.locator('.map-hero img')).toHaveAttribute('src',`../images/worlds/hero/${slug}.webp`);
  expect(await card.locator('.map-hero img').evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);
  await expect(card.locator('.map-goal')).not.toBeEmpty();
  await expect(card.locator('.mission-option:not(.bonus)')).toHaveCount(3);
  if(['home','school','sports','phibun','festivals','market','jobs','camp','travel','future'].includes(slug))await expect(card.locator('.mission-option.bonus')).toBeDisabled();   // bonus: shown, locked until the 3 main missions
  await expect(card.locator('.mission-option .mo-icon').first()).not.toBeEmpty();
  await expect(card.locator('#missionCount')).toHaveText('0 of 3 completed');
  await expect(card.locator('#startBtn')).toHaveText('Start mission 1 →');
  const prev=card.locator('.map-nav a[aria-label^="Previous"]'),next=card.locator('.map-nav a[aria-label^="Next"]');
  await expect(prev).toHaveCount(no==='01'?0:1);await expect(next).toHaveCount(no==='10'?0:1);
  expect(errors).toEqual([]);});
test('the town cards and the cover arrows follow the play order (A1 → A2) and are numbered Map 01–10 in that order',async({page})=>{
  await page.goto('/');
  expect(await page.locator('#mapCards .art-card').evaluateAll(c=>c.map(x=>x.dataset.map))).toEqual(['01','02','07','03','10','04','08','09','05','06']);
  expect(await page.locator('#mapCards .art-card').evaluateAll(c=>c.map(x=>x.textContent.match(/MAP (\d\d)/)[1]))).toEqual(['01','02','03','04','05','06','07','08','09','10']);
  await page.goto('/school/?quality=low');await page.locator('.map-nav a[aria-label^="Next"]').click();
  await expect(page).toHaveURL(/\/sports\/$/);await expect(page.locator('.map-no')).toHaveText('Map 03 / 10');
  await page.locator('.map-nav a[aria-label^="Next"]').click();await expect(page).toHaveURL(/\/phibun\/$/);});
test('the covers link the maps in play order, through Map 05 and Map 08',async({page})=>{test.slow();   // opens two or more 3D pages: ~55 s on a hosted runner, over the 60 s limit on a slow one
  
  await page.goto('/phibun/?quality=low');await page.locator('.map-nav a[aria-label^="Next"]').click();await expect(page).toHaveURL(/\/festivals\/$/);
  await page.waitForLoadState('domcontentloaded');await expect(page.locator('.map-no')).toHaveText('Map 05 / 10',{timeout:15_000});   // the 3D festival page can be slow to open on a hosted runner
  await page.locator('.map-nav a[aria-label^="Next"]').click();await expect(page).toHaveURL(/\/market\/$/);
  await page.goto('/jobs/?quality=low');await page.locator('.map-nav a[aria-label^="Next"]').click();await expect(page).toHaveURL(/\/camp\/$/);
  await page.locator('.map-nav a[aria-label^="Next"]').click();await expect(page).toHaveURL(/\/travel\/$/);});
test('the arrow on the cover goes to the next map',async({page})=>{
  await page.goto('/festivals/?quality=low');
  await page.locator('.map-nav a[aria-label^="Next"]').click();
  await expect(page).toHaveURL(/\/market\/$/);
  await expect(page.locator('#mapTitle')).toContainText('Market');});
test('the start button stays in view on a phone',async({page})=>{
  await page.setViewportSize({width:390,height:844});await page.goto('/future/?quality=low');
  await expect(page.locator('#startBtn')).toBeInViewport();});
test('the town page shows a text card for each world (no pictures) and marks the chosen one',async({page})=>{
  const errors=watch(page);await page.goto('/');
  const cards=page.locator('#mapCards .map-card');await expect(cards).toHaveCount(10);await expect(page.locator('#mapCards img')).toHaveCount(0);
  await expect(cards.nth(0).locator('h3')).toHaveText('My Home');await expect(cards.nth(0).locator('.card-top')).toHaveText('MAP 01');
  await expect(cards.nth(0).locator('.card-picked')).toBeVisible();await expect(cards.nth(1).locator('.card-picked')).toBeHidden();
  await cards.nth(1).click();await expect(cards.nth(1)).toHaveAttribute('aria-pressed','true');
  await expect(cards.nth(1).locator('.card-picked')).toBeVisible();await expect(cards.nth(0).locator('.card-picked')).toBeHidden();
  await expect(page.locator('#detailArt img')).toHaveAttribute('src','images/worlds/hero/school.webp');
  expect(errors).toEqual([]);});
test('painted mission pictures load on the town panel and the map covers',async({page})=>{
  await page.goto('/');
  for(const id of ['03','04','05','06']){await page.locator(`.map-card[data-map="${id}"]`).click();
    const imgs=page.locator('#missionList .mr-icon img');await expect(imgs).toHaveCount(3);
    for(let i=0;i<3;i++)await expect.poll(()=>imgs.nth(i).evaluate(e=>e.complete&&e.naturalWidth>0)).toBe(true);}
  await page.goto('/travel/?quality=low');
  const art=page.locator('#missionPicker .mo-icon img');await expect(art).toHaveCount(3);
  await expect.poll(()=>art.first().evaluate(e=>e.complete&&e.naturalWidth>0)).toBe(true);});
test('the painted town map has a tap area for each of the ten worlds, in play order',async({page})=>{
  await page.goto('/');const nodes=page.locator('#townMap .town-node');await expect(nodes).toHaveCount(10);
  for(let i=0;i<10;i++){const [slug,no,title]=MAPS[i];await expect(nodes.nth(i)).toHaveAttribute('aria-label',new RegExp(`^Choose Map ${no} ${title.replace(/[&]/g,'\\$&')}`));
    await nodes.nth(i).locator('rect.town-hit').click();await expect(nodes.nth(i)).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('.map-detail h3').first()).toHaveText(title);}});
test('Map 05 has a day / night button that switches the festival to night and back',async({page})=>{
  const errors=watch(page);await page.goto('/festivals/?quality=low');await page.click('#startBtn');
  const nb=page.locator('#nightBtn');await expect(nb).toHaveAttribute('aria-pressed','false');
  await nb.click();await expect(nb).toHaveAttribute('aria-pressed','true');await expect(nb).toHaveAttribute('aria-label','Switch to day');
  await page.waitForTimeout(600);await nb.click();await expect(nb).toHaveAttribute('aria-pressed','false');expect(errors).toEqual([]);});
test('Map 05 warps to the Thung Si Mueang Candle Festival tour, and each place shows an English sentence',async({page})=>{test.slow();   // opens two or more 3D pages: ~55 s on a hosted runner, over the 60 s limit on a slow one
  
  const errors=watch(page);await page.goto('/festivals/?quality=low');
  await page.click('.warp-link[href="tour.html"]');await expect(page).toHaveURL(/\/festivals\/tour\.html/);
  await page.goto('/festivals/tour.html?quality=low');   // automated tests use the lightest 3D setting
  await page.waitForFunction(()=>window.tourStatus&&window.tourStatus().drawCalls>10);
  const s=await page.evaluate(()=>window.tourStatus());expect(s.renderer).toBe('three.js r187');
  await expect(page.locator('#placeName')).toHaveText('Thung Si Mueang');await expect(page.locator('#placeSay')).toContainText('Candle Festival is in July');
  for(const [id,name,say] of [['monument','Candle monument','golden boat'],['stamped','Stamped candle float','moulds'],['carved','Carved candle float','carve'],['hotrai','Ho Trai (old library)','pond']]){
    await page.click(`.place[data-go="${id}"]`);await expect(page.locator(`.place[data-go="${id}"]`)).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('#placeName')).toHaveText(name);await expect(page.locator('#placeSay')).toContainText(say);}
  await page.click('#nightBtn');await expect(page.locator('#nightBtn')).toHaveAttribute('aria-pressed','true');
  await page.click('#homeBtn');await expect(page.locator('#homeBtn')).toBeHidden();
  await expect(page.locator('.back')).toHaveAttribute('href','./');expect(errors).toEqual([]);});
test('Map 05 warps to the long-boat race: two boats race under the bridge and each place shows an English sentence',async({page})=>{test.slow();   // opens two or more 3D pages: ~55 s on a hosted runner, over the 60 s limit on a slow one
  
  const errors=watch(page);await page.goto('/festivals/?quality=low');
  await page.click('.warp-link[href="boat-tour.html"]');await expect(page).toHaveURL(/\/festivals\/boat-tour\.html/);
  await page.goto('/festivals/boat-tour.html?quality=low');
  await page.waitForFunction(()=>window.tourStatus&&window.tourStatus().drawCalls>10);
  await expect(page.locator('#placeSay')).toContainText('after the end of Buddhist Lent');
  await expect(page.locator('#liveRace')).toHaveText('Race 1');await expect(page.locator('#n0')).toHaveText('Red');await expect(page.locator('#n1')).toHaveText('Blue');
  await page.click('.place[data-go="boat1"]');await expect(page.locator('#placeName')).toHaveText('Red boat');await expect(page.locator('#placeSay')).toHaveText('This is the red boat. The rowers row together.');
  for(const [id,say] of [['finish','The first boat wins!'],['bridge','under the bridge'],['rescue','life jackets']]){
    await page.click(`.place[data-go="${id}"]`);await expect(page.locator('#placeSay')).toContainText(say);}
  await expect(page.locator('.acts a[href="tour.html"]')).toBeVisible();expect(errors).toEqual([]);});
