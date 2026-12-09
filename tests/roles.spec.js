// Roles: the role chooser, the parent report (this device only) and the teacher's forgot-password + admin badge.
// The teacher tests fake a Supabase server with page.route, so nothing reaches a real database.
const {test,expect}=require('./fixtures');const {watch}=require('./helpers');
const SB='https://sb.example.test';
async function fakeSupabase(page,{admin=false}={}){const calls=[];
  await page.route('**/shared/config.js',r=>r.fulfill({contentType:'text/javascript',body:`window.SQ_CONFIG={supabaseUrl:'${SB}',supabaseAnonKey:'sb_publishable_test'};`}));
  await page.route(SB+'/**',async r=>{const u=new URL(r.request().url()),body=r.request().postData();calls.push({path:u.pathname+u.search,method:r.request().method(),body:body&&JSON.parse(body),auth:r.request().headers().authorization||''});
    const json=v=>r.fulfill({contentType:'application/json',body:JSON.stringify(v)});
    if(u.pathname==='/auth/v1/recover')return json({});
    if(u.pathname==='/auth/v1/user')return json({id:'u1',email:'kru@example.test'});
    if(u.pathname==='/auth/v1/token')return json({access_token:'tok',refresh_token:'ref',expires_in:3600,user:{email:'kru@example.test'}});
    if(u.pathname==='/rest/v1/rpc/am_coordinator')return json(admin);
    if(u.pathname==='/rest/v1/rpc/my_classes')return json([]);
    return json(null);});
  return calls;}

test('role chooser lists the seven roles with their pages',async({page})=>{const errors=watch(page);await page.goto('/portal/');
  for(const id of ['student','teacher','admin','parent','committee','experts','language'])await expect(page.locator('#'+id+' .actions a.primary')).toBeVisible();
  await expect(page.locator('#teacher a.primary')).toHaveAttribute('href','../teacher/');await expect(page.locator('#admin a.primary')).toHaveAttribute('href','../research/');
  await expect(page.locator('#parent a.primary')).toHaveAttribute('href','../parents/');expect(errors).toEqual([]);});

test.describe('parent report',()=>{test.use({pretestDone:false});
test('reads progress from this device only',async({page})=>{const errors=watch(page);const out=[];
  page.on('request',r=>{if(!r.url().startsWith('http://localhost'))out.push(r.url());});
  await page.goto('/parents/');await expect(page.locator('.empty-report')).toBeVisible();
  await page.evaluate(()=>{const P=window.SanorProfile;P.setName('Ploy');P.record('01','welcome',{xp:300,done:true,stamps:[{id:'gate',label:'gate',icon:'🚪'}]});P.record('02','tour',{xp:40});P.recordTest('pre',{score:15,total:30});
    localStorage.setItem('sanor-class-v1',JSON.stringify({className:'M.2/5',number:7,nickname:'Ploy',code:'ABC234'}));});
  await page.reload();
  await expect(page.locator('#report')).toContainText('Ploy');await expect(page.locator('#report')).toContainText('M.2/5 · เลขที่ 7');
  await expect(page.locator('.kpis div').first()).toContainText('1 / 30');
  await expect(page.locator('#report')).toContainText('15 / 30 (50%)');
  await expect(page.locator('td.done')).toHaveCount(1);await expect(page.locator('#report')).toContainText('กำลังเล่น');
  expect(out.filter(u=>!/fonts\.(googleapis|gstatic)\.com/.test(u))).toEqual([]);expect(errors).toEqual([]);});});

test('passport links to the parent report',async({page})=>{await page.goto('/');await page.click('#passportBtn');
  await expect(page.locator('#passportDialog a[href="parents/"]')).toBeVisible();});

test('teacher: forgot password e-mails a link back to the dashboard',async({page})=>{const calls=await fakeSupabase(page);await page.goto('/teacher/');
  await page.click('#forgot');await expect(page.locator('#forgotForm')).toBeVisible();
  await page.fill('#forgotForm input[name=email]','kru@example.test');await page.click('#forgotForm button[type=submit]');
  await expect(page.locator('#forgotMsg')).toContainText('ส่งลิงก์ไปแล้ว');
  const c=calls.find(x=>x.path.startsWith('/auth/v1/recover'));expect(c.body).toEqual({email:'kru@example.test'});
  expect(decodeURIComponent(c.path)).toContain('redirect_to=http://localhost:8092/teacher/');expect(c.auth).toBe('');
  await page.click('#forgotBack');await expect(page.locator('#authForm')).toBeVisible();});

test('teacher: the e-mailed link sets a new password, then an admin sees the all-schools link',async({page})=>{const calls=await fakeSupabase(page,{admin:true});
  await page.goto('/teacher/#access_token=recov&refresh_token=r1&expires_in=3600&token_type=bearer&type=recovery');
  await expect(page.locator('#resetForm')).toBeVisible();await expect(page.locator('#authForm')).toBeHidden();
  await page.fill('#resetForm input[name=password]','newpass123');await page.fill('#resetForm input[name=confirm]','different1');await page.click('#resetForm button[type=submit]');
  await expect(page.locator('#resetMsg')).toContainText('ไม่ตรงกัน');
  await page.fill('#resetForm input[name=confirm]','newpass123');await page.click('#resetForm button[type=submit]');
  await expect(page.locator('#classesView')).toBeVisible();
  const put=calls.find(x=>x.path==='/auth/v1/user');expect(put.method).toBe('PUT');expect(put.body).toEqual({password:'newpass123'});expect(put.auth).toBe('Bearer recov');
  await expect(page.locator('#role')).toHaveText('ครู · แอดมิน');await expect(page.locator('#adminLink')).toBeVisible();
  expect(page.url()).not.toContain('access_token');});

test('teacher: an expired link explains what to do; a plain teacher has no admin link',async({page})=>{await fakeSupabase(page);
  await page.goto('/teacher/#error=access_denied&error_code=otp_expired&error_description=expired');
  await expect(page.locator('#authError')).toContainText('หมดอายุ');
  await page.fill('#authForm input[name=email]','kru@example.test');await page.fill('#authForm input[name=password]','password1');await page.click('#authSubmit');
  await expect(page.locator('#role')).toHaveText('ครู');await expect(page.locator('#adminLink')).toBeHidden();});

test('experts: every world renders with answers; the test key needs a teacher sign-in',async({page})=>{const errors=watch(page);
  await page.goto('/experts/');
  for(const [w,no] of [['01','01'],['02','02'],['03','04'],['04','06'],['05','09'],['06','10'],['07','03'],['08','07'],['09','08'],['10','05']]){await page.selectOption('#part',w);await expect(page.locator('#out h2').first()).toContainText('Map '+no);
    expect(await page.locator('#out .ok').count()).toBeGreaterThan(10);expect(await page.locator('#out').innerText()).not.toMatch(/undefined|\[object/);}
  await page.selectOption('#part','words');expect(await page.locator('#out tbody tr').count()).toBeGreaterThan(50);
  await page.selectOption('#part','tests');await expect(page.locator('.gate')).toBeVisible();await expect(page.locator('#out table')).toHaveCount(0);
  await page.goto('/teacher/');await page.click('#demoStart');await page.goto('/experts/#tests');
  await expect(page.locator('table.ioc')).toHaveCount(8);expect(await page.locator('table.ioc tbody tr').count()).toBe(60);
  expect(await page.locator('table.ioc .ok').count()).toBe(60);expect(errors).toEqual([]);});
