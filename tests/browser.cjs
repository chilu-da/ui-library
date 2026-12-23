const { chromium } = require('playwright')
const assert = require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']})
try{
 const page=await browser.newPage({viewport:{width:1440,height:900}})
 const host=process.env.BASE_URL||'http://127.0.0.1:8091/'
 const errs=[]
 page.on('pageerror',e=>errs.push(String(e)))
 page.on('console',e=>{if(e.type()==='error')errs.push(e.text())})
 page.setDefaultTimeout(3000)
 const go=q=>page.goto(host+q)
 const shot=async name=>{if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+name+'.png'})}
 const click=async sel=>page.locator(sel).first().click()
 const check=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page.url())
 await go('');await shot('home');await check()
 await click('.tile');await shot('detail');await click('.live button');assert.equal(await page.locator('.live button').textContent(),'完了')
 await click('.sub a:last-child');await page.reload();assert.ok(await page.locator('code').count())
 await click('a[aria-label=検索]');await page.fill('#query','ぱんくず')
 await click('#matches a');assert.equal(await page.locator('h1').innerText(),'Breadcrumb')
 await page.goBack();await page.waitForSelector('#query');assert.equal(await page.inputValue('#query'),'ぱんくず')
 await click('a[aria-label=比較]');await shot('compare');await page.selectOption('#component','switch');await click('.live .switch input')
 await click('a[aria-label=設定]');await click('text=外観');await click('text=テーマ');await click('text=ダーク');await page.reload()
 assert.equal(await page.getAttribute('html','data-theme'),'dark')
 await go('');await shot('dark');await click('#more');assert.equal(await page.locator('.tile').count(),64)
 await page.locator('.tile').last().click();await page.goBack();await page.waitForSelector('#more');assert.equal(await page.locator('.tile').count(),64)
 await page.evaluate(()=>localStorage.clear())
 for(const width of [320,390,768,1000,1280]){
 await page.setViewportSize({width,height:810})
 for(const q of ['', '?s=L','?s=D','?s=L&book=glass','?s=compare','?s=settings','?s=P','?s=M','?s=F','?id=button','?id=navigation-rail','?s=search&q=button']){
 await go(q);await check()
 if(width===390&&!q)await shot('phone')
 if(width===1280&&q.includes('book=glass'))await shot('glass')
 }
 }
 await go('?s=M&id=slide');await click('#replay')
 await go('?id=dialog');await click('[data-sample=dialog]');await page.keyboard.press('Escape')
 assert.equal(errs.length,0,errs.slice(0,5).join('\n'));console.log('Browser checks passed')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
