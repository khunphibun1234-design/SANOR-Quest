const {test,expect}=require('./fixtures');const {joinDemoClass}=require('./helpers');const path=require('path');
// WCAG 2.1 AA checks with axe-core on every page (colour contrast, labels, names, structure, …).
const AXE=path.join(__dirname,'../node_modules/axe-core/axe.min.js');
const pages=[['town map','/',null],['passport','/','#passportBtn'],['Map 01 intro','/home/?quality=low',null],['Map 02 intro','/school/?quality=low',null],['Map 02 2D','/school/quiz.html',null],['for schools','/schools/',null],['guide: teachers','/guides/teacher.html',null],['guide: students','/guides/student.html',null],['guide: parents','/guides/parent.html',null],['guide: public','/guides/public.html',null],['guide: committee','/guides/committee.html',null],['choose your role','/portal/',null],['guide: innovation expert','/guides/expert-innovation.html',null],['guide: language expert','/guides/expert-language.html',null],['expert content review','/experts/',null],['for parents (empty)','/parents/',null],['teacher sign in','/teacher/',null],['start splash','/start/',null],['start log in','/start/#login',null],['start register','/start/#register',null],['research gate','/research/',null],['Map 04 intro','/phibun/?quality=low',null],['Map 05 intro','/festivals/?quality=low',null],['Map 05 Candle Festival tour','/festivals/tour.html?quality=low',null],['Map 05 boat race tour','/festivals/boat-tour.html?quality=low',null],['Map 06 intro','/market/?quality=low',null],['Map 09 intro','/travel/?quality=low',null],['Map 10 intro','/future/?quality=low',null],['Map 03 intro','/sports/?quality=low',null],['Map 07 intro','/jobs/?quality=low',null],['Map 08 intro','/camp/?quality=low',null],
  ['daily review','/review/',null],['teacher sign-in','/teacher/',null],['3D table intro','/home/table-three.html?quality=low',null],['privacy policy','/privacy/',null],['consent form','/consent/',null],['teacher guide','/teacher/guide.html',null],['observation sheet','/teacher/observation.html',null]];
async function audit(page,url,click,setup){
  await page.goto(url);await page.evaluate(()=>localStorage.clear());if(setup)await setup(page);await page.reload();await page.waitForTimeout(600);if(click)await page.click(click);await page.waitForTimeout(300);
  await page.addScriptTag({path:AXE});
  const r=await page.evaluate(async()=>{const res=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
    return res.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,where:v.nodes.slice(0,3).map(n=>n.target.join(' ')+' :: '+(n.failureSummary||'').split('\n')[1])}));});
  expect(r).toEqual([]);}
for(const [name,url,click] of pages)test(`accessibility (WCAG 2.1 AA): ${name}`,({page})=>audit(page,url,click));
// the pre-test page before anyone has taken it (the shared fixture would mark it as done)
test.describe('pre-test not taken yet',()=>{test.use({pretestDone:false});
  test('accessibility (WCAG 2.1 AA): pre-test',({page})=>audit(page,'/test/?kind=pre','#begin',joinDemoClass));
  test('accessibility (WCAG 2.1 AA): pre-test without a class (log-in notice)',({page})=>audit(page,'/test/?kind=pre',null));});
