const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.env.BASE_URL || "http://127.0.0.1:8133/";
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--no-sandbox","--disable-dev-shm-usage","--disable-gpu"] });
  const p = await browser.newPage({viewport:{width:1024,height:650}});
  const errors = [];
  p.on("pageerror", e => errors.push(e.message));
  const visit = async path => { await p.goto(base+path,{waitUntil:"domcontentloaded"}); await p.locator("main h1").waitFor(); };
  const back = () => p.locator("main a.back").first().click();
  const remember = async () => [new URL(p.url()).search, await p.evaluate(() => scrollY)];
  const same = async ([url,top]) => {
    await p.waitForURL(u => u.search===url);
    await p.waitForFunction(old => Math.abs(scrollY-old)<=3,top);
  };
  const clickWithPosition = async locator => { await locator.scrollIntoViewIfNeeded(); const prev=await remember(); await locator.click(); return prev; };
  try {
    await visit("?s=C&show=128");
    let old=await clickWithPosition(p.locator('a.entry[href="?s=C&id=switch"]').first());
    await p.getByRole("link",{name:"状態",exact:true}).click();
    await back(); await same(old);
    console.log("PASS entire catalogue, page count, scroll and detail tabs");

    await visit("?s=P");
    old=await clickWithPosition(p.locator("a.entry").first());
    await back(); await same(old);
    console.log("PASS pattern details");

    await visit("?s=D&book=material");
    old=await clickWithPosition(p.locator("a.entry").first());
    await back(); await same(old);
    console.log("PASS local collection details");

    await visit("?s=search");
    await p.getByRole("searchbox").fill("スイッチ");
    old=await clickWithPosition(p.locator('a.row[href="?s=C&id=switch"]').first());
    await back(); await same(old);
    assert.equal(await p.getByRole("searchbox").inputValue(),"スイッチ");
    console.log("PASS exact search query and scroll");

    await visit("?s=C&show=128");
    old=await clickWithPosition(p.getByRole("link",{name:"カテゴリ",exact:true}));
    await back(); await same(old);
    await p.getByRole("link",{name:"カテゴリ",exact:true}).click();
    await p.locator("main a.row").filter({hasText:"選択"}).first().click();
    await p.waitForURL(u=>u.searchParams.get("cat")==="選択");
    old=await clickWithPosition(p.locator('a.entry[href="?s=C&id=switch"]').first());
    await back(); await same(old);
    await back(); await p.waitForURL(u=>u.searchParams.get("show")==="128"&&!u.searchParams.has("cat"));
    console.log("PASS category picker cancel, choose, filter and back");

    await visit("?s=D&book=fluent");
    await p.getByRole("searchbox").fill("calendar");
    await p.locator(".catalog-filter select").selectOption("Compat Components");
    old=await clickWithPosition(p.locator(".official-index a").first());
    const variants=p.locator(".official-variants a");
    if(await variants.count()>1) await variants.nth(1).click();
    await back(); await same(old);
    assert.equal(await p.getByRole("searchbox").inputValue(),"calendar");
    assert.equal(await p.locator(".catalog-filter select").inputValue(),"Compat Components");
    console.log("PASS provider filter and example variants");

    await visit("?s=M&filter=fade");
    old=await clickWithPosition(p.locator(".motion-sections a").first());
    await back(); await same(old);
    console.log("PASS motion filter");

    await visit("?s=L&book=shadcn");
    await back(); await p.waitForURL(u=>u.search==="\x3fs=L");
    await visit("?s=C&id=switch");
    await back(); await p.waitForURL(u=>u.searchParams.get("s")==="C"&&u.searchParams.get("cat")==="選択");
    await visit("?s=M");
    let direct=await p.locator(".motion-sections a").first().getAttribute("href");
    await visit(direct); await back(); await p.waitForURL(u=>u.search==="?s=M");
    await visit("?s=D&book=fluent");
    direct=await p.locator(".official-index a").first().getAttribute("href");
    await visit(direct); await back();
    await p.waitForURL(u=>u.searchParams.get("book")==="fluent"&&!u.searchParams.has("group"));
    console.log("PASS direct links resolve to appropriate parent");

    await visit("?s=C&show=128");
    old=await clickWithPosition(p.locator('a.entry[href="?s=C&id=switch"]').first());
    await p.goBack(); await same(old);
    await p.goForward(); await p.waitForURL(u=>u.searchParams.get("id")==="switch");
    await back(); await same(old);
    console.log("PASS browser back and forward");
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exit(1);});
