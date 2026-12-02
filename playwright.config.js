// End-to-end tests. Run: npm test   (starts scripts/test-server.js on port 8092: demo mode, never the real database)
const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({
  testDir:'tests',
  testMatch:/.*\.spec\.m?js/,
  timeout:60_000,
  fullyParallel:true,
  reporter:process.env.CI?[['github'],['list']]:'list',
  use:{baseURL:'http://localhost:8092',trace:'off',
    launchOptions:{args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}},
  webServer:{command:'node scripts/test-server.js 8092',url:'http://localhost:8092',reuseExistingServer:!process.env.CI,stderr:'ignore'}
});
