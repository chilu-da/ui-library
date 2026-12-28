import { japaneseNames, japaneseName } from "../src/japanese-names.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  collections,
  items,
  index,
  first,
  motion,
  search,
  categories,
  nav,
  sectionFor,
} from "../src/model.js";
import { hasNative } from "../src/availability.js";
assert.equal(index.size, items.length);
assert.ok(items.every(x => Object.hasOwn(japaneseNames,x.name)));
assert.equal(japaneseName("Button"), "ボタン");
assert.equal(japaneseName("Date Picker"), "日付ピッカー");
assert.ok(search("日付ピッカー").some(x=>x.id==="date-picker"));
assert.ok(index.size >= 905);
assert.ok(first.every(Boolean));
for (const x of items) {
  assert.ok(x.id && x.desc && x.kind && x.section);
  assert.ok(categories[x.cat]);
}
for (const b of collections) {
  assert.ok(b.url.startsWith("https://"));
  assert.equal(b.rows.length, new Set(b.rows.map((r) => r.label)).size, b.key);
  for (const x of b.rows)
    assert.ok(index.has(x.id) && x.book === b.key && x.topic, x.label);
  console.log(b.title, b.rows.length);
}
for (const b of collections.slice(0, 3)) {
  for (const id of [
    "button",
    "slider",
    "switch",
    "checkbox",
    "tabs",
    "text-field",
    "dialog",
  ])
    assert.ok(
      b.rows.some((t) => t.id === id && hasNative(t)),
      b.key + " " + id,
    );
}
assert.equal(search("ボタン")[0].id, "button");
assert.equal(search("すいっち")[0].id, "switch");
assert.equal(search("  ").length, 0);
assert.ok(search("material 3 slider").some((t) => t.book === "material"));
assert.ok(motion.length >= 12);
for (const n of [1, 2])
  assert.ok(
    readFileSync("dist/m" + n + ".html", "utf8").includes("m" + n + ".js"),
  );
console.log(
  "Index",
  items.length,
  "collections",
  collections.flatMap((b) => b.rows).length,
);

// Verify the branded favicon is shipped unchanged and the initial shell is dark.
const html = readFileSync("dist/index.html", "utf8");
assert.match(html, /<link rel="icon" type="image\/svg\+xml" href="\/favicon\.svg"\s*\/?\s*>/);
assert.match(html, /<html[^>]*class="dark"[^>]*data-theme="dark"/);
assert.deepEqual(readFileSync("dist/favicon.svg"), readFileSync("static/favicon.svg"));
assert.ok(readFileSync("dist/app.js", "utf8").includes("quick-tools"));

// Home is distinct from the explicit design-system and legacy query routes.
for (const [query, wanted] of Object.entries({
  "": "home", "?": "home", "?s=D": "D", "?s=L": "L",
  "?id=button": "C", "?s=unknown": "D", "?s=unknown&id=button": "C",
  "?book=material": "D", "?s=search&q=button": "search", "?s=compare&id=button": "compare",
  "?s=settings&page=appearance": "settings", "?s=menu": "menu",
  "?s=C&cat=%E9%81%B8%E6%8A%9E&show=128": "C", "?s=F": "F", "?s=P": "P", "?s=M": "M"
})) assert.equal(sectionFor(new URLSearchParams(query)), wanted);
assert.deepEqual(Object.keys(nav), ["C","D","L","F","P","M"]);
assert.ok(readFileSync("dist/app.js", "utf8").includes("home-card"));
