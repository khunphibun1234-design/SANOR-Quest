const {test,expect}=require('./fixtures');const {watch}=require('./helpers');
const pages=[['town map','/'],['Start: splash','/start/'],['Start: log in','/start/#login'],['Start: register','/start/#register'],['Map 01 home','/home/'],['Map 02 school (3D)','/school/'],['Map 02 quick practice (2D)','/school/quiz.html'],['Map 04 Phibun Hometown','/phibun/'],['Map 05 Ubon Festivals','/festivals/'],['Map 05 Candle Festival tour','/festivals/tour.html?quality=low'],['Map 05 boat race tour','/festivals/boat-tour.html?quality=low'],['Map 06 Market & Food Street','/market/'],['Map 09 Around the World','/travel/'],['Map 10 Future Makers City','/future/'],['Map 03 Healthy Sports Day','/sports/'],['Map 07 Dream Jobs Day','/jobs/'],['Map 08 Weather & Nature Camp','/camp/'],['Daily review','/review/'],['For schools','/schools/'],['Pilot results (coordinator)','/research/'],['Teacher dashboard','/teacher/'],['Pre-test','/test/?kind=pre'],['Privacy policy','/privacy/'],['Consent form','/consent/'],['Teacher guide','/teacher/guide.html'],['Observation sheet','/teacher/observation.html'],['Guide: teachers','/guides/teacher.html'],['Guide: students','/guides/student.html'],['Guide: parents','/guides/parent.html'],['Guide: public','/guides/public.html'],['Guide: committee','/guides/committee.html'],['Guide: innovation expert','/guides/expert-innovation.html'],['Guide: language expert','/guides/expert-language.html'],['Expert content review','/experts/'],['Choose your role','/portal/'],['For parents','/parents/'],['Alex’s Table 3D','/home/table-three.html'],['Alex’s Table 2D','/home/table.html']];
for(const [name,url] of pages){
  test(`${name} loads without errors`,async({page})=>{const errors=watch(page);
    await page.goto(url);await page.waitForTimeout(1500);
    expect(errors).toEqual([]);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    if(!/teacher|privacy|consent|observation|schools|research|guides|portal|experts/.test(url))expect(await page.evaluate(()=>!!window.SanorProfile)).toBe(true);});   // the teacher page has no player profile
}
test('3D pages run on the shared Three.js engine',async({page})=>{
  await page.goto('/home/table-three.html');await page.click('#start');await page.waitForTimeout(800);
  const s=await page.evaluate(()=>window.table3dStatus());
  expect(s.renderer).toBe('three.js r187');expect(s.drawCalls).toBeGreaterThan(10);});
