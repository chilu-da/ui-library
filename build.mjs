import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
const read = (p) => fs.readFileSync(p, "utf8");
const write = (p, v) => fs.writeFileSync(p, v);
const copy = (p, t) => fs.copyFileSync("node_modules/" + p, "dist/" + t);
fs.rmSync("dist", { recursive: true, force: true });
fs.cpSync("static", "dist", { recursive: true });
copy("animate.css/animate.min.css", "animate.css");
const lines = (f) =>
  read("source/" + f + ".txt")
    .trim()
    .split(/\r?\n/)
    .filter(Boolean);
const categories = [],
  entries = [],
  books = [];
for (const l of lines("catalog")) {
  if (l.startsWith("# ")) categories.push(l.slice(2).split("|"));
  else {
    let [name, demo, spec] = l.split("|");
    let [k, ...p] = spec.split(":");
    entries.push([name, demo, categories.length - 1, k, p.join(":")]);
  }
}
for (const l of lines("collections")) {
  if (l.startsWith("# ")) books.push([...l.slice(2).split("|"), []]);
  else {
    const [name, vals] = l.split("|");
    books.at(-1)[3].push([name, vals.split(", ")]);
  }
}
write(
  "src/data.js",
  "export const {categories,entries,books}=" +
    JSON.stringify({ categories, entries, books }),
);
execFileSync(
  "node",
  [
    "node_modules/tailwindcss/lib/cli.js",
    "-i",
    "src/styles.css",
    "-o",
    "dist/style.css",
    "--minify",
  ],
  { stdio: "inherit" },
);
const opts = {
  bundle: true,
  minify: true,
  jsx: "automatic",
  target: "es2020",
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "external",
  loader: {
    ".woff2": "file",
    ".woff": "file",
    ".svg": "dataurl",
    ".png": "dataurl",
  },
  alias: { "@": path.resolve("src") },
};
const result = await build({
  ...opts,
  entryPoints: { app: "src/main.jsx" },
  metafile: true,
  outdir: "dist",
  chunkNames: "c-[hash]",
  splitting: true,
  format: "esm",
});
for (const name of fs.readdirSync("dist"))
  if (
    name.startsWith("c-") &&
    name.endsWith(".css") &&
    read("dist/" + name) === read("dist/app.css")
  )
    fs.rmSync("dist/" + name);
for (const n of [1, 2]) {
  const stem =
    n === 1
      ? "material-design-lite/material"
      : "material-components-web/dist/material-components-web";
  for (const ext of ["css", "js"])
    copy(stem + ".min." + ext, "m" + n + "." + ext);
  const file = read("static/material.html").replaceAll("m1.", "m" + n + ".");
  write("dist/m" + n + ".html", file);
}
fs.rmSync("dist/material.html");
for (const w of [400, 500])
  copy(
    "@fontsource/roboto/files/roboto-latin-" + w + "-normal.woff2",
    "r" + w + ".woff2",
  );
copy(
  "@fontsource/material-icons/files/material-icons-latin-400-normal.woff2",
  "icons.woff2",
);
const carbon = read("node_modules/@carbon/styles/css/styles.min.css")
  .replace(/^@charset[^;]*;/, "")
  .replaceAll(":root", ".carbon-scope")
  .replace(/@font-face\s*\{[^}]+\}/g, "");
write("dist/carbon.css", "@scope (.carbon-scope){" + carbon + "}");
let licenses = read("src/components/ui/LICENSE");
const paths = new Set([
  ...Object.keys(result.metafile.inputs)
    .filter((p) => p.startsWith("node_modules/"))
    .map((p) =>
      p
        .split("/")
        .slice(1, p.startsWith("node_modules/@") ? 3 : 2)
        .join("/"),
    ),
  "material-design-lite",
  "animate.css",
  "material-components-web",
  "@fontsource/roboto",
  "@fontsource/material-icons",
]);
for (const p of paths) {
  const dir = "node_modules/" + p;
  if (!fs.existsSync(dir)) continue;
  const file = fs
    .readdirSync(dir)
    .find((f) => /^licen[sc]e(\.txt|\.md)?$/i.test(f));
  if (file) licenses += "\n\n" + p + "\n" + read(dir + "/" + file);
}
write("dist/licenses.txt", licenses);
