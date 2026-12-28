const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const books=JSON.parse(fs.readFileSync("src/official-data.json","utf8"));
(async()=>{
 let b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--disable-gpu"]});
 const p=await b.newPage({viewport:{width:1366,height:850}});
 let errors=[];p.on("pageerror",e=>errors.push(e.message));
 const base=process.env.BASE_URL||"http://127.0.0.1:8133/";
 await p.goto(base+"?s=D",{waitUntil:"domcontentloaded"});await p.locator(".official-shelf").first().waitFor();
 assert.equal(await p.locator("header, .library-tabs, aside").count(),0);
 assert.equal(await p.locator(".official-shelf").count(),14);
 assert.ok(!await p.locator(".official-overview").innerText().then(t=>t.includes("Apple")));
 await p.screenshot({path:"/tmp/new-home.png"});
 for(const book of books){
  await p.goto(base+"?s="+book.section+"&book="+book.key,{waitUntil:"domcontentloaded"});
  await p.locator(".official-index").first().waitFor();
  assert.equal(await p.locator(".official-index a").count(),book.groups.length);
  await p.locator(".official-index a").first().click();
  await p.locator(".official-frame").waitFor();
  const url=await p.locator(".official-frame").getAttribute("src");
  assert.ok(url.startsWith(book.base));
  console.log(book.key,book.groups.length,url);
 }
 await p.goto(base+"?s=M",{waitUntil:"domcontentloaded"});await p.locator(".motion-library").waitFor();
 assert.ok(await p.locator(".motion-sections a").count()>=240);
 await p.locator(".motion-sections a").first().click();
 await p.locator(".motion-target").waitFor();
 await p.getByRole("button",{name:"再生",exact:true}).click();
 assert.ok(await p.locator(".motion-target").getAttribute("class").then(s=>s.includes("animate__animated")));
 await p.setViewportSize({width:390,height:844});await p.goto(base+"?s=D",{waitUntil:"domcontentloaded"});
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await p.screenshot({path:"/tmp/new-mobile.png"});
 assert.equal(errors.length,0,errors.join("\n"));
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
