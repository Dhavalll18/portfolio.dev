const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({headless:true});
  for (const width of [360, 390, 768, 1366]) {
    const page = await browser.newPage({viewport:{width,height:900}});
    const errors=[]; page.on('pageerror',e=>errors.push(e.message));
    await page.goto('http://127.0.0.1:8000/');
    assert.equal(await page.title(),'Dhaval Zala — AI & Python Developer');
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow: '+width);
    await page.locator('#work').scrollIntoViewIfNeeded();
    await page.locator('img').last().scrollIntoViewIfNeeded();
    await page.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));
    await page.locator('#theme').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    await page.locator('#theme').click();
    if(width<721){
      await page.locator('#menu').click();
      assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'true');
      await page.locator('#navlinks a').first().click();
      assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'false');
    }
    await page.locator('details summary').first().click();
    assert(await page.locator('details').first().getAttribute('open')!==null);
    await page.getByRole('link',{name:'View résumé'}).click();
    await page.waitForURL('**/resume.html');
    assert.equal(await page.locator('h1').innerText(),'Dhaval Zala');
    assert.equal(errors.length,0,errors.join('\n'));
    console.log('PASS viewport',width);
    await page.close();
  }
  await browser.close()
})().catch(e=>{console.error(e);process.exit(1)});
