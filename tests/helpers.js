// Collect page errors and failed requests so every test can assert a clean page.
exports.watch=page=>{const errors=[];
  page.on('pageerror',e=>errors.push('pageerror: '+e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push('console: '+m.text());});
  page.on('response',r=>{if(r.status()>=400&&!r.url().includes('fonts.g'))errors.push(r.status()+' '+r.url());});
  return errors;};
// Time limit for tests that play a whole 3D mission. On GitHub's runners (2 workers, software WebGL) one mission
// took 4–6 minutes and a slow run went past the old 8-minute limit; locally the same tests take 1–3 minutes.
exports.MISSION_TIMEOUT=15*60_000;
// Join a class in demo mode (this browser only): the pre/post tests are for students in a class.
// Needs a page that loads shared/sync.js (the town map, a world, test/).
exports.joinDemoClass=page=>page.evaluate(async()=>{await SQBackend.teacher.signIn('kru@school');const c=await SQBackend.teacher.createClass('M.2/5');
  await SanorClass.join(c.code,1,'Ploy','1234');return c.code;});
