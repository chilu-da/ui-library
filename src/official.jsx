import { visibleName, japaneseName } from "./japanese-names.js";
import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CaretRight as ChevronRight,
  CaretLeft as ChevronLeft,
  ArrowSquareOut as ExternalLink,
  MagnifyingGlass as Search,
  CornersOut as Maximize2,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import officialData from "./official-data.json";
export const officialBooks = officialData;
export const countExamples = (b) =>
  b.groups.reduce((n, g) => n + g.examples.length, 0);
export const officialBook = (key) => officialBooks.find((b) => b.key === key);
const norm = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(
      /[^a-z0-9\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu,
      "",
    );
const lookup = {
  ボタン: "button",
  メニュー: "menu",
  スイッチ: "switch",
  チェックボックス: "checkbox",
  タブ: "tab",
  ダイアログ: "dialog",
  ナビゲーション: "navigation",
  スライダー: "slider",
  カード: "card",
  入力: "input",
  表: "table",
  トースト: "toast",
  検索: "search",
  ドロワー: "drawer",
  カレンダー: "calendar",
  グラフ: "chart",
  ツールチップ: "tooltip",
  ドロップダウン: "dropdown",
};
const queryTerms = (q) =>
  q
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => norm(lookup[t] || t));
export const officialGroupHref = (b, g, example) =>
  "?" +
  new URLSearchParams({
    s: b.section,
    book: b.key,
    group: g.key,
    ...(example ? { example } : {}),
  });
export const officialHref = (b) =>
  "?" + new URLSearchParams({ s: b.section, book: b.key });
export const defaultExample = (g) =>
  g.examples.find(
    (e) => e[0].toLowerCase() === "default" || e[0].endsWith("-demo"),
  ) || g.examples[0];
export const demoURL = (b, e) =>
  b.mode === "story"
    ? b.base +
      "iframe.html?" +
      new URLSearchParams({ id: e[1], viewMode: "story" })
    : b.base + encodeURIComponent(e[1]) + (b.mode === "ant" ? "/" : "");
export const sourceURL = (b, e) =>
  b.mode === "story"
    ? b.base + "?" + new URLSearchParams({ path: "/story/" + e[1] })
    : demoURL(b, e);
const linkProps = { target: "_blank", rel: "noreferrer" };
export function LibraryTabs({ books, selected }) {
  const nav = React.useRef(null);
  React.useEffect(() => {
    nav.current
      ?.querySelector("[aria-current=page]")
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [selected]);

  return (
    <nav ref={nav} className="library-tabs" aria-label="デザインシステム">
      <a data-route="" aria-current={!selected ? "page" : undefined} className={!selected ? "active" : ""} href="?s=D">
        すべて
      </a>
      {books.map((b) => (
        <a
          key={b.key}
          data-route=""
          href={officialHref(b)}
          aria-current={selected === b.key ? "page" : undefined}
          className={selected === b.key ? "active" : ""}
        >
          {b.short || b.title}
        </a>
      ))}
    </nav>
  );
}
export function OfficialOverview({ books }) {
  return (
    <article className="official-overview">
      <div className="heading">
        <h1>デザインシステム</h1>
      </div>
      <div className="official-shelves">
        {books.map((b) => (
          <a
            data-route=""
            className="official-shelf"
            href={officialHref(b)}
            key={b.key}
          >
            <div>
              <strong>{b.title}</strong>
              <small>{b.org}</small>
            </div>
            <div className="official-shelf-meta">
              <span>
                {b.groups
                  ? countExamples(b).toLocaleString() + " 公式実例"
                  : b.rows.length + " 操作例"}
              </span>
              <ChevronRight />
            </div>
            <div className="official-shelf-examples">
              {b.groups
                ? b.groups
                    .slice(0, 5)
                    .map((g) => <span key={g.key}>{visibleName(g.title)}</span>)
                : b.rows
                    .slice(0, 5)
                    .map((g) => <span key={g.label}>{visibleName(g.label, japaneseName(g.name))}</span>)}
            </div>
          </a>
        ))}
      </div>
    </article>
  );
}
export function OfficialEmbed({ book: b, example: e }) {
  return (
    <div className="official-embed">
      <div className="official-embed-bar">
        <span>{visibleName(e[0])}</span>
        <a className="external" href={sourceURL(b, e)} {...linkProps}>
          公式実例を開く <ArrowUpRight />
        </a>
      </div>
      <iframe
        key={e[1]}
        className="official-frame"
        src={demoURL(b, e)}
        title={b.title + " " + e[0]}
        loading="eager"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-forms allow-modals"
      />
    </div>
  );
}
export function OfficialCatalog({ book: b, p, update }) {
  const q = p.filter || "",
    terms = queryTerms(q),
    category = p.category || "";
  const groups = b.groups.filter(
    (g) =>
      (!category || category === g.category) &&
      terms.every((t) =>
        norm(
          g.title + " " + japaneseName(g.title) +
            " " +
            g.category +
            " " +
            g.examples.map((e) => e[0]+" "+japaneseName(e[0])).join(" "),
        ).includes(t),
      ),
  );
  const active = b.groups.find((g) => g.key === p.group) || null;
  const group = active || null;
  const ex =
    group &&
    (group.examples.find((e) => e[1] === p.example) || defaultExample(group));
  const cats = [...new Set(b.groups.map((g) => g.category))];
  const [dense, setDense] = useState(true);
  return (
    <>
      <aside className="official-side">
        <a className="back" data-route="" href="?s=D">
          <ChevronLeft /> デザインシステム
        </a>
        {group ? (
          <>
            <a className="side" data-route="" href={officialHref(b)}>
              すべての部品
            </a>
            {group.examples.map((e) => (
              <a
                key={e[1]}
                data-route=""
                className="side"
                aria-current={e[1] === ex[1] ? "page" : undefined}
                href={officialGroupHref(b, group, e[1])}
              >
                {visibleName(e[0])}
              </a>
            ))}
          </>
        ) : (
          <>
            <a
              className="side"
              data-route=""
              aria-current={!category ? "page" : undefined}
              href={officialHref(b)}
            >
              すべて
            </a>
            {cats.map((c) => (
              <a
                className="side"
                key={c}
                data-route=""
                aria-current={category === c ? "page" : undefined}
                href={officialHref(b) + "&category=" + encodeURIComponent(c)}
              >
                {visibleName(c)}
              </a>
            ))}
          </>
        )}
      </aside>
      <article className="official-article">
        {group ? (
          <>
            <div className="flex items-center justify-between">
              <a data-route="" className="back" href={officialHref(b)}>
                <ChevronLeft />
                {b.title}
              </a>
              <a href={b.home} {...linkProps} className="external">
                公式サイト <ArrowUpRight />
              </a>
            </div>
            <div className="heading">
              <h1>{visibleName(group.title)}</h1>
              <small>{group.examples.length} 実例</small>
            </div>
            <OfficialEmbed book={b} example={ex} />
            <h2>実例</h2>
            <div className="official-variants">
              {group.examples.map((e) => (
                <a
                  data-route=""
                  key={e[1]}
                  aria-current={e[1] === ex[1] ? "page" : undefined}
                  href={officialGroupHref(b, group, e[1])}
                >
                  <span>{visibleName(e[0])}</span>
                  <ChevronRight />
                </a>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="heading">
              <h1>{b.title}</h1>
              <a href={b.home} {...linkProps} className="external">
                公式サイト <ArrowUpRight />
              </a>
            </div>
            <div className="official-toolbar">
              <Input
                type="search"
                aria-label="部品・実例を検索"
                placeholder="部品・実例を検索"
                value={q}
                onChange={(e) => update({ filter: e.target.value })}
              />
              <span>
                {groups.length} グループ /{" "}
                {groups
                  .reduce((n, g) => n + g.examples.length, 0)
                  .toLocaleString()}{" "}
                実例
              </span>
            </div>
            <div className="official-categories md:hidden">
              <a
                data-route=""
                className={!category ? "active" : ""}
                href={officialHref(b)}
              >
                すべて
              </a>
              {cats.map((c) => (
                <a
                  data-route=""
                  key={c}
                  className={category === c ? "active" : ""}
                  href={officialHref(b) + "&category=" + encodeURIComponent(c)}
                >
                  {visibleName(c)}
                </a>
              ))}
            </div>
            {cats
              .filter((c) => !category || c === category)
              .map((c) => {
                const rows = groups.filter((g) => g.category === c);
                return (
                  rows.length > 0 && (
                    <div className="official-group" key={c}>
                      <h2>{visibleName(c)}</h2>
                      <div className="official-index">
                        {rows.map((g) => (
                          <a
                            data-route=""
                            key={g.key}
                            href={officialGroupHref(b, g)}
                          >
                            <span>{visibleName(g.title)}</span>
                            <small>{g.examples.length}</small>
                            <ChevronRight />
                          </a>
                        ))}
                      </div>
                    </div>
                  )
                );
              })}
            {groups.length === 0 && <p>一致する部品・実例がありません。</p>}
          </>
        )}
      </article>
    </>
  );
}
export function searchOfficial(q) {
  const terms = queryTerms(q);
  if (!terms.length) return [];
  const found = [];
  for (const b of officialBooks)
    for (const g of b.groups) {
      const base = norm(b.title + " " + g.title + " " + japaneseName(g.title) + " " + g.category);
      if (terms.every((t) => base.includes(t)))
        found.push({
          title: visibleName(g.title),
          context: b.title,
          href: officialGroupHref(b, g),
        });
      else
        for (const e of g.examples)
          if (terms.every((t) => norm(base + " " + e[0]+ " "+ japaneseName(e[0])).includes(t)))
            found.push({
              title: visibleName(g.title) + " / " + visibleName(e[0]),
              context: b.title,
              href: officialGroupHref(b, g, e[1]),
            });
    }
  return found;
}

export function officialMatch(x) {
  const b = officialBook(x.book);
  if (!b) return null;
  const keys = [norm(x.label), norm(x.name)].filter(Boolean);
  const candidates = b.groups.filter(
    (g) =>
      g.category !== "Blocks" &&
      keys.some((k) => norm(g.title.split(" / ").at(-1)) === k),
  );
  const g =
    candidates.find((g) => g.category === "Components") || candidates[0];
  return g && { book: b, group: g, example: defaultExample(g) };
}
