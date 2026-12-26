const {chromium}=require('playwright');
const assert=require('node:assert/strict');

(async()=>{
  const browser=await chromium.launch({headless:true});
  for(const width of [320,360,390,680,768,1024,1366,1600]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errs=[];
    page.on('pageerror',e=>errs.push(e.message));
    await page.goto('http://127.0.0.1:8000/');
    assert.equal(await page.title(),'Dhaval Zala — AI & Python Developer');
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    await page.waitForFunction(()=>document.querySelector('.portrait img').naturalWidth>0);
    const checkOverflow=async(label)=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),label+' overflow on '+width+' '+JSON.stringify(await page.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+2).slice(0,8).map(e=>[e.tagName,e.className,e.getBoundingClientRect().right]))));
    await checkOverflow('Dark theme');
    await page.locator('#theme').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
    await checkOverflow('Light theme');
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
    await page.locator('#theme').click();
    if(width<=680){
      await page.locator('#menu').click();
      assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'true');
      await page.locator('#navlinks a').first().click();
      assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'false');
    }
    for(const id of ['support-panel','cv-panel']){
      const card=page.locator('#'+id);
      assert(await card.isVisible());
      await card.locator('img').scrollIntoViewIfNeeded();
      await page.waitForFunction(id=>document.querySelector('#'+id+' img').naturalWidth>0,id);
      await card.locator('summary').click();
      assert(await card.locator('details').getAttribute('open')!==null);
      await checkOverflow('Expanded architecture');
      await card.locator('summary').click();
      await card.locator('[data-preview]').click();
      assert(await page.locator('#preview-dialog').isVisible());
      await page.waitForFunction(()=>document.querySelector('#preview-image').naturalWidth>0);
      await page.keyboard.press('Escape');
      assert(!(await page.locator('#preview-dialog').isVisible()));
    }
    await page.keyboard.press('Control+k');
    assert(await page.locator('#command-dialog').isVisible());
    await page.locator('#command-search').fill('experience');
    assert.equal(await page.locator('.command-list a:visible').count(),1);
    await page.locator('#command-search').fill('nonexistent-quick-action');
    assert(await page.locator('#command-empty').isVisible());
    await page.keyboard.press('Escape');
    assert(!(await page.locator('#command-dialog').isVisible()));
    await page.getByRole('link',{name:'View résumé'}).click();
    await page.waitForURL('**/resume.html');
    assert.equal(await page.locator('h1').innerText(),'Dhaval Zala');
    assert.equal(errs.length,0,errs.join('\n'));
    console.log('PASS',width);
    await page.close();
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
