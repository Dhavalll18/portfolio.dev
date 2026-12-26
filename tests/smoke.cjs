const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true});
for(const width of [360,390,768,1366]){
const page=await browser.newPage({viewport:{width,height:900}});const errs=[];page.on('pageerror',e=>errs.push(e.message));
await page.goto('http://127.0.0.1:8000/');assert.equal(await page.title(),'Dhaval Zala — AI & Python Developer');
assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
await page.waitForFunction(()=>document.querySelector('.portrait img').naturalWidth>0);
assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow on '+width+' '+JSON.stringify(await page.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,12).map(e=>[e.tagName,e.className,e.getBoundingClientRect().right]))));
await page.locator('#theme').click();assert.equal(await page.locator('html').getAttribute('data-theme'),'light');await page.reload();assert.equal(await page.locator('html').getAttribute('data-theme'),'light');await page.locator('#theme').click();
if(width<=720){await page.locator('#menu').click();assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'true');await page.locator('#navlinks a').first().click();assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'false')}
await page.locator('#support-panel img').scrollIntoViewIfNeeded();await page.waitForFunction(()=>document.querySelector('#support-panel img').naturalWidth>0);
await page.locator('#cv-tab').click();assert.equal(await page.locator('#cv-tab').getAttribute('aria-selected'),'true');assert.equal(await page.locator('#support-panel').isVisible(),false);assert.equal(await page.locator('#cv-panel').isVisible(),true);
await page.locator('#cv-panel img').scrollIntoViewIfNeeded();await page.waitForFunction(()=>document.querySelector('#cv-panel img').naturalWidth>0);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'CV overflow '+width);
await page.locator('#cv-panel summary').click();assert(await page.locator('#cv-panel details').getAttribute('open')!==null);await page.locator('#cv-tab').focus();await page.keyboard.press('ArrowLeft');assert.equal(await page.locator('#support-tab').getAttribute('aria-selected'),'true');
await page.keyboard.press('Control+k');assert(await page.locator('#command-dialog').isVisible());await page.locator('#command-search').fill('experience');assert.equal(await page.locator('.command-list a:visible').count(),1);await page.keyboard.press('Escape');assert.equal(await page.locator('#command-dialog').isVisible(),false);
await page.getByRole('link',{name:'View résumé'}).click();await page.waitForURL('**/resume.html');assert.equal(await page.locator('h1').innerText(),'Dhaval Zala');assert.equal(errs.length,0,errs.join('\n'));console.log('PASS',width);await page.close()}await browser.close()})().catch(e=>{console.error(e);process.exit(1)});

