// Static server for the Playwright tests (npm test). Same as `python3 -m http.server`, except that
// shared/config.js is replaced by an empty one: every test runs in demo mode and never touches the real classroom database.
// Usage: node scripts/test-server.js [port]
'use strict';
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..'),PORT=+process.argv[2]||8092;
const DEMO_CONFIG="/* test server: demo mode */\nwindow.SQ_CONFIG={supabaseUrl:'',supabaseAnonKey:'',contact:''};\n";
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8',
 '.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg',
 '.webp':'image/webp','.ico':'image/x-icon','.mp3':'audio/mpeg','.mp4':'video/mp4','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8','.woff2':'font/woff2'};
http.createServer((req,res)=>{
 let p;try{p=decodeURIComponent(new URL(req.url,'http://x').pathname);}catch{res.writeHead(400);return res.end();}
 if(p==='/shared/config.js'){res.writeHead(200,{'Content-Type':TYPES['.js'],'Cache-Control':'no-store'});return res.end(DEMO_CONFIG);}
 let f=path.join(ROOT,path.normalize(p));if(!f.startsWith(ROOT)){res.writeHead(403);return res.end();}
 fs.stat(f,(e,st)=>{
  if(!e&&st.isDirectory()){if(!p.endsWith('/')){res.writeHead(301,{Location:p+'/'+(new URL(req.url,'http://x').search)});return res.end();}f=path.join(f,'index.html');}
  fs.readFile(f,(e2,buf)=>{if(e2){res.writeHead(404,{'Content-Type':'text/plain'});return res.end('Not found');}
   res.writeHead(200,{'Content-Type':TYPES[path.extname(f).toLowerCase()]||'application/octet-stream','Content-Length':buf.length});res.end(req.method==='HEAD'?undefined:buf);});});
}).listen(PORT,()=>console.log('test server on http://localhost:'+PORT));
