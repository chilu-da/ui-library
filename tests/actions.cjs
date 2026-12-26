const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const { collections } = await import("../src/model.js");
  const b = await chromium.launch({
    executablePath: process.env.CHROME || undefined,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
  });
  const page = await b.newPage({ viewport: { width: 1280, height: 840 } });
  page.setDefaultTimeout(6500);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const base = process.env.BASE_URL || "http://127.0.0.1:8133/";
  const visit = async (path) => {
    await page.goto(base + path, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("h1");
  };
  const check = async (name, f) => {
    try {
      await f();
      console.log("OK", name);
    } catch (e) {
      errors.push(name + " " + e.message.slice(0, 250));
      console.log(errors.at(-1));
    }
  };
  try {
    await check("compare", async () => {
      await visit("?s=compare&id=switch");
      const m1 = page.frameLocator(".m1 iframe"),
        m2 = page.frameLocator(".m2 iframe");
      await m1.locator(".mdl-switch").click();
      assert.equal(await m1.locator("input").isChecked(), false);
      await m2.locator(".mdc-switch").click();
      assert.equal(
        await m2.locator(".mdc-switch").getAttribute("aria-checked"),
        "false",
      );
      const sw = page.locator("md-switch");
      await sw.click();
      assert.equal(await sw.evaluate((el) => el.selected), false);
      await page.getByRole("button", { name: "shadcn/ui" }).click();
      await page.reload();
      // shadcn now links to its official example; do not depend on an
      // external provider's DOM to test our comparison or navigation.
      const selected = page.locator(".compare > div").filter({
        has: page.getByRole("heading", { name: "shadcn/ui", exact: true }),
      });
      const frame = selected.locator("iframe.official-frame");
      await frame.waitFor();
      assert.match(await frame.getAttribute("src"), /^https:\/\/ui\.shadcn\.com\/view\//);
    });
    for (const b of collections.slice(0, 3))
      for (const label of [
        "Dialog",
        "Menu",
        "Slider",
        ...(b.key === "m2" ? ["Select", "Drawer"] : []),
      ]) {
        await check(b.key + " " + label, async () => {
          const x = b.rows.find((x) => x.label === label);
          await visit("?s=D&book=" + b.key + "&id=" + x.id + "&part=" + label);
          const scope =
            b.key === "material"
              ? page.locator(".live")
              : page.frameLocator(".live iframe");
          if (label === "Slider") {
            const el = scope.locator("input[type=range]").first();
            await el.focus();
            const old = Number(await el.inputValue());
            await el.press("ArrowRight");
            await page.waitForTimeout(120);
            assert.ok(Number(await el.inputValue()) > old);
          } else {
            await scope
              .locator(label === "Select" ? ".mdc-select__anchor" : "button")
              .first()
              .click();
            const visible = {
              Dialog: [
                "dialog[open]",
                ".mdc-dialog--open",
                "md-dialog dialog[open]",
              ],
              Menu: [
                ".mdl-menu__container.is-visible",
                ".mdc-menu-surface--open",
                "md-menu-item",
              ],
              Select: [null, ".mdc-menu-surface--open"],
              Drawer: [null, ".mdc-drawer--open"],
            };
            await scope
              .locator(visible[label][["m1", "m2", "material"].indexOf(b.key)])
              .first()
              .waitFor({ state: "visible" });
            if (b.key === "material" && label === "Menu") {
              await scope.locator("md-menu-item").nth(1).click();
              await scope.getByText("週 ▾", { exact: true }).waitFor();
            }
            await page.keyboard.press("Escape");
          }
        });
      }
    await check("search and settings", async () => {
      await visit("");
      await page.getByRole("button",{name:"メニューを開く"}).click();
      await page.getByRole("dialog").getByRole("link",{name:"検索",exact:true}).click();
      await page.getByRole("searchbox").fill("スイッチ");
      // Official examples precede local entries. Choose the local switch
      // explicitly: it is the one the subsequent interaction exercises.
      await page.locator('a.row[href="?s=C&id=switch"]').first().click();
      await page.locator(".live [role=switch]").click();
      await visit("");
      await page.getByRole("button",{name:"メニューを開く"}).click();
      await page.getByRole("dialog").getByRole("link",{name:"設定",exact:true}).click();
      await page.locator("a.row").filter({ hasText: "外観" }).click();
      await page.locator("a.row").filter({ hasText: "テーマ" }).click();
      await page.getByText("ダーク", { exact: true }).click();
      await page.reload();
      await page.locator("html.dark").waitFor();
    });
    await check("drawer returns to opening list", async () => {
      for (const name of ["設定","検索","比較"]) {
        await visit("?s=P");
        await page.getByRole("button",{name:"メニューを開く"}).click();
        await page.getByRole("dialog").getByRole("link",{name,exact:true}).click();
        await page.getByRole("heading",{name,exact:true}).first().waitFor();
        await page.locator("a.back").first().click();
        await page.waitForURL(/s=P$/);
      }
    });
    console.log("errors", errors);
    assert.equal(errors.length, 0);
  } finally {
    await b.close();
  }
})();
