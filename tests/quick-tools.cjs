const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const base = process.env.BASE_URL || 'http://127.0.0.1:8133/';
const labels = ['検索', '設定', '比較'];
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args:['--no-sandbox','--disable-dev-shm-usage'] });
  const page = await browser.newPage({ viewport:{width:1024,height:650} });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const panel = page.getByRole('navigation',{name:'共通操作'});
  const visit = async (route) => { await page.goto(base+route,{waitUntil:'domcontentloaded'}); await page.locator('main h1').first().waitFor(); };
  const verify = async (route, width) => {
    await page.setViewportSize({width,height:650});
    await visit(route);
    assert.equal(await panel.getByRole('link').count(),3);
    for (const label of labels) {
      const link = panel.getByRole('link',{name:label,exact:true});
      await link.waitFor({state:'visible'});
      const box=await link.boundingBox();
      assert.ok(box.width>=43.9&&box.height>=43.9, `${width}: target ${label}`);
    }
    const box=await panel.boundingBox();
    assert.ok(box.x>=0 && box.x+box.width<=width+1 && box.y>=0 && box.y<40, 'safe upper right');
    const h1=await page.locator('main h1').first().boundingBox();
    assert.ok(h1.y>=box.y+box.height-1 || h1.x+h1.width<=box.x, 'heading does not overlap global tools');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1), 'no horizontal overflow');
    assert.equal(await page.locator('#app > header').count(), 0);
  };
  try {
    for(const width of [1024,375,320]) {
      for (const route of ['', '?s=C&show=128', '?s=C&id=switch', '?s=search', '?s=settings', '?s=compare']) await verify(route,width);
      await visit('?s=C&show=128');
      const old=await panel.boundingBox();
      await page.evaluate(()=>scrollTo(0,500));
      await page.waitForFunction(()=>scrollY>200);
      const scrolled=await panel.boundingBox();
      assert.ok(scrolled.y<40&&Math.abs(old.x-scrolled.x)<2, 'tools remain visible while scrolling');
    }
    const { nav } = await import('../src/model.js');
    for (const width of [320,390,768,1440]) {
      await page.setViewportSize({width,height:780});
      await visit('');
      const title=page.getByRole('heading',{name:'UI Library',exact:true});
      assert.equal(await title.count(),1);
      const box=await title.boundingBox();
      const available=await page.evaluate(()=>document.documentElement.clientWidth);
      assert.ok(Math.abs(box.x+box.width/2-available/2)<4, 'home title centered');
      assert.equal(await page.locator('.home-card').count(),Object.keys(nav).length);
      for (const [s,label] of Object.entries(nav)) {
        const link=page.locator('.home-grid').getByRole('link',{name:label,exact:true});
        assert.equal(await link.getAttribute('href'),'?s='+s);
        assert.ok(await link.evaluate(el=>el.getBoundingClientRect().width>=44&&el.getBoundingClientRect().height>=44));
      }
      const columns=await page.locator('.home-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
      assert.equal(columns,width<=420?1:width<=760?2:3);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    }
    await page.locator('.home-grid a[href="?s=D"]').click();
    await page.waitForURL(u=>u.search==='?s=D');
    await page.locator('.official-shelf').first().waitFor();
    await page.goBack();
    await page.getByRole('heading',{name:'UI Library',exact:true}).waitFor();
    assert.equal(new URL(page.url()).search,'');
    await page.goForward();
    await page.locator('.official-shelf').first().waitFor();
    await page.getByRole('button',{name:'メニューを開く'}).click();
    await page.getByRole('dialog').getByRole('link',{name:'ホーム',exact:true}).click();
    await page.getByRole('heading',{name:'UI Library',exact:true}).waitFor();
    assert.equal(new URL(page.url()).search,'');
    await panel.getByRole('link',{name:'検索',exact:true}).click();
    await page.locator('main').getByRole('link',{name:'ホーム',exact:true}).waitFor();
    await page.locator('main a.back').first().click();
    await page.getByRole('heading',{name:'UI Library',exact:true}).waitFor();
    console.log('PASS home cards, responsive title and grid, drawer Home, exact home/design-system history, and home back label');
    await visit('?s=C&show=128');
    await panel.getByRole('link',{name:'検索',exact:true}).click();
    await page.getByRole('searchbox').fill('スイッチ');
    assert.equal(await panel.getByRole('link',{name:'検索',exact:true}).getAttribute('aria-current'),'page');
    await panel.getByRole('link',{name:'検索',exact:true}).click();
    assert.equal(await page.getByRole('searchbox').inputValue(),'スイッチ');
    await panel.getByRole('link',{name:'設定',exact:true}).click();
    await page.getByRole('heading',{name:'設定',exact:true}).first().waitFor();
    assert.equal(await panel.getByRole('link',{name:'設定',exact:true}).getAttribute('aria-current'),'page');
    await panel.getByRole('link',{name:'比較',exact:true}).click();
    await page.getByRole('heading',{name:'比較',exact:true}).first().waitFor();
    assert.equal(await panel.getByRole('link',{name:'比較',exact:true}).getAttribute('aria-current'),'page');
    await visit('');
    const icons = await page.locator('link[rel="icon"],link[rel="apple-touch-icon"]').evaluateAll(links=>links.map(l=>l.getAttribute('href')));
    const iconPaths=['/favicon.svg','/favicon.ico?v=b0d4651139',...[16,32,64,128].map(n=>'/favicon-b0d4651139-'+n+'.png'),'/apple-touch-icon.png?v=b0d4651139'];
    assert.deepEqual(icons,iconPaths);
    for (const icon of iconPaths) {
      const url=new URL(icon,base);
      const resp=await page.request.get(url.href);
      assert.ok(resp.ok());
      assert.deepEqual(await resp.body(),fs.readFileSync(path.join(__dirname,'../static',url.pathname.slice(1))));
    }
    assert.deepEqual(errors,[]);
    console.log('PASS persistent quick tools, responsive targets, route behavior, and logo favicon');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exit(1)});
