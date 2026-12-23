const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || undefined,
    args: [
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      ...(process.env.JITLESS ? ["--js-flags=--jitless"] : []),
    ],
  });
  const page = await b.newPage({ viewport: { width: 1366, height: 850 } });
  const errors = new Set();
  page.on("pageerror", (e) => errors.add(e.stack?.slice(0, 350) || e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.add(m.text().slice(0, 220));
  });
  const base = process.env.BASE_URL || "http://127.0.0.1:8133/";
  page.setDefaultTimeout(20000);
  const visit = async (path, file, wait = 350) => {
    await page.goto(base + path, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("h1");
    await page.waitForTimeout(wait);
    const issues = await page.evaluate(() => [
      document.querySelectorAll("[data-error]").length,
      document.documentElement.scrollWidth > innerWidth,
      document.querySelectorAll(".entry").length,
    ]);
    console.log(file, ...issues);
    if (process.env.SHOTS)
      await page.screenshot({ path: process.env.SHOTS + "/" + file + ".png" });
    if (issues[0] || issues[1]) errors.add(file + " layout or component error");
  };
  try {
    await visit("", "home");
    await visit("?s=compare", "compare", 1000);
    await visit("?s=compare&id=switch", "switch", 1000);
    await visit("?s=D&book=material&show=100", "m3", 800);
    await visit("?s=D&book=m2&show=100", "m2", 900);
    await visit("?s=D&book=m1&show=100", "m1", 900);
    await visit("?s=L&book=glass", "glass", 800);
    for (const w of [320, 390, 768, 1024]) {
      await page.setViewportSize({ width: w, height: 820 });
      await visit("", "home" + w);
      await visit("?id=button", "detail" + w);
    }
    if (!process.env.SHORT) {
      await page.setViewportSize({ width: 1366, height: 840 });
      for (const [s, key] of Object.entries({
        D: ["fluent", "carbon", "ant", "apple"],
        L: ["shadcn", "radix", "mui", "spectrum"],
      }))
        for (const name of key)
          await visit("?s=" + s + "&book=" + name + "&show=100", name, 1100);
      for (const s of ["C", "F", "P", "M"])
        await visit("?s=" + s + "&show=1024", s, 1200);
    }
  } finally {
    console.log("errors", errors.size, [...errors].slice(0, 24));
    await b.close();
    if (errors.size) process.exitCode = 1;
  }
})();
