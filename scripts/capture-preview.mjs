import { chromium,devices } from '@playwright/test';
import fs from 'node:fs';
fs.mkdirSync('docs/screenshots',{recursive:true});
const browser=await chromium.launch({channel:'msedge',headless:true});
try {
 for(const [name,options] of [['desktop',{viewport:{width:1440,height:1000}}],['mobile',{...devices['iPhone 13'],defaultBrowserType:'chromium',deviceScaleFactor:1}]]){
  const context=await browser.newContext(options);
  const page=await context.newPage();
  await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});
  await page.evaluate(async()=>{await document.fonts.ready;document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,0);});
  await page.screenshot({path:`docs/screenshots/${name}-home-viewport.png`});
  await context.close();
 }
 console.log('Captured desktop and mobile preview viewports.');
}finally{await browser.close();}
