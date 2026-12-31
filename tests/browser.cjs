const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
 const browser = await chromium.launch({executablePath: process.env.CHROMIUM || '/usr/bin/chromium', args:['--no-sandbox']});
 const site = process.env.SITE_URL || 'http://127.0.0.1:8765';
 try {
  for (const width of [320, 390, 768, 1280]) {
   const page = await browser.newPage({viewport:{width,height:900}});
   const errors = []; const foreign = [];
   page.on('pageerror', e=>errors.push(e.message));
   page.on('requestfailed', r=>errors.push(r.url()+' '+r.failure()?.errorText));
   page.on('request', r=>{if(!r.url().startsWith(site + '/')) foreign.push(r.url())});
   for (const path of ['/', '/plus', '/privacy','/terms','/support','/for-reviewers']) {
    const response=await page.goto(site+path); assert.equal(response.status(),200);
    await page.locator('footer').scrollIntoViewIfNeeded();
    await page.waitForFunction(()=>Array.from(document.images).every(i=>{i.loading="eager";return i.complete&&i.naturalWidth>0}));
    assert.equal(await page.locator('h1').count(),1);
    const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth, viewport:innerWidth}));
    assert.ok(size.scroll<=size.viewport, width+' '+path+' overflow: '+JSON.stringify(size));
    assert.equal(await page.locator('footer a').count(),5);
    assert.equal(await page.locator('a[href="/for-reviewers"]').count(),0);
    if(path==='/for-reviewers'){
     assert.match(response.headers()['x-robots-tag'],/noindex/);
     assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'noindex');
     assert.match(await page.locator('main').innerText(),/Cancel checkout and restore/);
    } else assert.equal(await page.locator('footer a[aria-current=page]').getAttribute('href'),path);
    if(path==='/') assert.equal(await page.locator('img').count(),5);
    if (process.env.SCREENSHOT_DIR) await page.screenshot({path:process.env.SCREENSHOT_DIR+'/'+width+(path==='/'?'-home':path.replace('/','-'))+'.png',fullPage:true});
   }
   await page.locator('footer').getByRole('link',{name:'Privacy Policy'}).click();
   assert.equal(new URL(page.url()).pathname,'/privacy');
   await page.locator('footer').getByRole('link',{name:'Terms of Service'}).click();
   assert.equal(new URL(page.url()).pathname,'/terms');
   await page.locator('footer').getByRole('link',{name:'Home'}).click();
   await page.getByRole('link',{name:'How it works'}).click();
   assert.equal(new URL(page.url()).hash,'#how');
   await page.getByRole('link',{name:'Explore DearPaint+'}).click();
   assert.equal(new URL(page.url()).pathname,'/plus');
   assert.deepEqual(errors,[]); assert.deepEqual(foreign,[]);
   console.log('PASS', width, 'px: all 6 routes, images, overflow, footer links, anchors, no external requests or errors');
   await page.close();
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
