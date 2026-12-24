import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  lazy,
  Suspense,
} from "react";
import { createRoot } from "react-dom/client";
import {
  List as Menu,
  MagnifyingGlass as Search,
  Sliders as Settings2,
  Columns as Columns2,
  CaretRight as ChevronRight,
  CaretLeft as ChevronLeft,
  CaretDown as ChevronDown,
  Check,
  Copy,
  LinkSimple as Link2,
  ArrowUpRight,
  Play,
  ArrowCounterClockwise as RotateCcw,
  GearSix as Settings,
  X,
  SlidersHorizontal,
} from "@phosphor-icons/react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";
import {
  items,
  index,
  byName,
  collections,
  bookOf,
  categories,
  nav,
  first,
  motion,
  search,
  slug,
} from "./model";
import { visibleName, japaneseName } from "./japanese-names.js";
import { guide, lessons } from "./guide";
import Sample from "./sample";
import MotionLibrary from "./motion-library";
import {
  officialBooks,
  officialBook,
  LibraryTabs,
  OfficialOverview,
  OfficialCatalog,
  searchOfficial,
  officialMatch,
  officialGroupHref,
  OfficialEmbed,
} from "./official";
import { hasNative } from "./availability";
const root = document.documentElement;
const label = (x) => x.key ? x.title : visibleName(x.label || x.name, japaneseName(x.name));
const group = (x) => x.topic || x.group || categories[x.cat][0];
const versions = (x) =>
  collections
    .map((b) =>
      b.rows.find(
        (y) => y.id === x.id && hasNative(y) && y.topic !== "組み合わせ例",
      ),
    )
    .filter(Boolean);
const prioritized = [
  "m1",
  "m2",
  "material",
  "shadcn",
  "glass",
  "mui",
  "fluent",
  "carbon",
  "ant",
  "spectrum",
  "radix",
];
const comparable = [...new Set([...first, ...items])].filter(
  (x) => versions(x).length > 1,
);
const href = (s = "C", props = {}) => {
  const p = new URLSearchParams();
  p.set("s", s);
  for (let [key, v] of Object.entries(props))
    if (v != null && v !== "") p.set(key, v);
  return p.size ? "?" + p : "./";
};
const detail = (x) =>
  officialMatch(x)
    ? officialGroupHref(officialMatch(x).book, officialMatch(x).group)
    : x.key
      ? href(x.section, { book: x.key })
      : href(x.book ? bookOf(x.book).section : x.section, {
          book: x.book,
          id: x.id,
          part: x.label,
        });
function go(to, replace = false, state = {}) {
  if (!replace)
    history.replaceState(
      { ...history.state, top: scrollY, side: document.querySelector("aside")?.scrollTop },
      "",
      location.href,
    );
  history[replace ? "replaceState" : "pushState"](state, "", to);
  window.dispatchEvent(new Event("route"));
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-route]");
  if (
    !a ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.shiftKey ||
    e.defaultPrevented ||
    e.button !== 0
  )
    return;
  e.preventDefault();
  go(a.href);
});
history.scrollRestoration = "manual";
function A({ to, active, children, ...props }) {
  return (
    <a
      data-route=""
      href={to}
      aria-current={active ? "page" : undefined}
      {...props}
    >
      {children}
    </a>
  );
}
function Tool({ to, title, icon: Icon, onClick, expanded }) {
  const style =
    "size-11 p-0 rounded-lg text-foreground [&_svg]:size-[19px]";
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {to ? (
          <Button asChild variant="ghost" className={style}>
            <A to={to} aria-label={title}>
              <Icon />
            </A>
          </Button>
        ) : (
          <Button
            variant="ghost"
            className={style}
            type="button"
            onClick={onClick}
            aria-label={title}
            aria-expanded={expanded}
          >
            <Icon />
          </Button>
        )}
      </TooltipTrigger>
      <TooltipContent>{title}</TooltipContent>
    </Tooltip>
  );
}
function Row({ to, title, value, active }) {
  return (
    <A to={to} className="row">
      <span>{title}</span>
      <small>{value}</small>
      {active ? <Check /> : <ChevronRight />}
    </A>
  );
}
function Back({ to, children }) {
  return (
    <A to={to} className="back">
      <ChevronLeft />
      {children}
    </A>
  );
}
function Header({ s, x }) {
  const menuOpen = s === "menu";
  const toggleMenu = () => {
    if (!menuOpen) go("?s=menu", false, { menuOrigin: true });
    else if (history.state?.menuOrigin) history.back();
    else go("./", true);
  };
  const choices = x && comparable.some((t) => t.id === x.id) ? versions(x) : [];
  const compare = choices.length
    ? href("compare", {
        id: x.id,
        set: x.book
          ? [x.book, choices.find((t) => t.book !== x.book).book].join(",")
          : "",
      })
    : "?s=compare";
  return (
    <header className="sticky top-0 z-30 flex items-center border-b bg-background px-2 lg:px-6">
      <div className="lg:hidden">
        <Tool onClick={toggleMenu} title={menuOpen ? "メニューを閉じる" : "メニュー"} icon={menuOpen ? X : Menu} expanded={menuOpen} />
      </div>
      <A to="./" className="brand">
        UI Library
      </A>
      <nav className="navigation hidden lg:flex" aria-label="メイン">
        {Object.entries(nav).map(([k, t]) => (
          <A key={k} to={href(k)} active={s === k}>
            {t}
          </A>
        ))}
      </nav>
      <div className="flex ml-auto sm:gap-1">
        <Tool to="?s=search" title="検索" icon={Search} />
        <Tool to={compare} title="比較" icon={Columns2} />
        <Tool to="?s=settings" title="設定" icon={Settings} />
      </div>
    </header>
  );
}
function Grid({ list }) {
  return (
    <div className="gallery">
      {list.map((x) => (
        <A key={detail(x)} className="entry group" to={detail(x)}>
          <Sample x={x} mini />
          <span>{label(x)}</span>
        </A>
      ))}
    </div>
  );
}
function GuideList({ list }) {
  return (
    <div className="grid md:grid-cols-2 gap-x-10">
      {list.map((x) => (
        <A key={x.key} to={detail(x)} className="row py-6">
          <div>
            <strong className="text-lg tracking-tight font-semibold">
              {x.title}
            </strong>
            <small className="block mt-1 text-left">{x.org}</small>
          </div>
          <ChevronRight className="ml-auto" />
        </A>
      ))}
    </div>
  );
}
function More({ limit, list, update }) {
  return limit < list.length ? (
    <Button
      variant="outline"
      className="mx-auto flex my-8"
      onClick={() => update({ show: limit + 32 })}
    >
      さらに表示
      <ChevronDown />
    </Button>
  ) : null;
}
const allOf = (s) =>
  s === "M"
    ? motion
    : s === "D" || s === "L"
      ? collections.filter((b) => b.section === s)
      : s === "C"
        ? [
            ...first,
            ...items.filter((x) => x.section === "C" && !first.includes(x)),
          ]
        : items.filter((x) => x.section === s);
function Catalog({ s, book, p, limit, update }) {
  const list = book
      ? book.rows.filter((x) => hasNative(x) && x.topic !== "組み合わせ例")
      : allOf(s),
    groups =
      !book && "CFP".includes(s)
        ? categories.filter((c) => c[2] === s).map((c) => c[0])
        : [...new Set(list.map(group))];
  const cat = groups.includes(p.cat) ? p.cat : "",
    filtered = cat ? list.filter((x) => group(x) === cat) : list;
  const to = (t) => href(s, { book: book?.key, cat: t });
  const heading = book?.title || nav[s],
    left = ["", ...groups];
  if (p.menu)
    return (
      <section>
        <Back to={to(cat)}>{heading}</Back>
        <h1>カテゴリ</h1>
        {book && <Row title={nav[s]} to={href(s)} />}
        {left.map((t) => (
          <Row key={t} active={t === cat} to={to(t)} title={t || "すべて"} />
        ))}
      </section>
    );
  return (
    <>
      <aside>
        {book && <Back to={href(s)}>{nav[s]}</Back>}
        {left.map((t) => (
          <A key={t} to={to(t)} active={t === cat} className="side">
            {t || "すべて"}
          </A>
        ))}
      </aside>
      <article>
        {book && (
          <div className={cat ? "" : "md:hidden"}>
            <Back to={cat ? to() : href(s)}>{cat ? heading : nav[s]}</Back>
          </div>
        )}
        <div className="heading">
          <h1>{cat || heading}</h1>
          {book && (
            <a
              className="external"
              href={book.url}
              target="_blank"
              rel="noreferrer"
            >
              出典
              <ArrowUpRight />
            </a>
          )}
          <Button variant="ghost" asChild className="md:hidden">
            <A to={href(s, { ...p, menu: 1 })}>
              カテゴリ
              <ChevronDown />
            </A>
          </Button>
        </div>
        {filtered[0]?.key ? (
          <GuideList list={filtered} />
        ) : (
          <Grid list={filtered.slice(0, limit)} />
        )}
        <More {...{ limit, list: filtered, update }} />
      </article>
    </>
  );
}
function SearchPage({ p, limit, update }) {
  const q = p.q || "",
    officialResults = searchOfficial(q),
    list = search(q).filter(
      (x) => !x.book || (hasNative(x) && x.topic !== "組み合わせ例"),
    ),
    input = useRef();
  return (
    <section>
      <h1>検索</h1>
      <div className="relative">
        <Search className="absolute top-3 left-4 size-5 text-muted-foreground" />
        <Input
          ref={input}
          autoFocus
          type="search"
          aria-label="項目名や用途"
          placeholder="項目名や用途"
          value={q}
          onChange={(e) => update({ q: e.target.value, show: null })}
          maxLength={100}
          className="pl-12 h-11 text-base"
        />
      </div>
      {officialResults.length > 0 && (
        <>
          <h2>公式実例</h2>
          {officialResults.slice(0, limit).map((x) => (
            <Row key={x.href} title={x.title} value={x.context} to={x.href} />
          ))}
          {officialResults.length > limit && (
            <More limit={limit} list={officialResults} update={update} />
          )}
        </>
      )}
      {list.length > 0 && q.trim() && <h2>図鑑・ライブラリ</h2>}
      {!q.trim() ? null : !list.length && !officialResults.length ? (
        <p role="status">一致する項目がありません。</p>
      ) : (
        list
          .slice(0, limit)
          .map((x) => (
            <Row
              key={detail(x)}
              title={label(x)}
              value={x.key ? nav[x.section] : group(x)}
              to={detail(x)}
            />
          ))
      )}
      <More {...{ limit, list, update }} />
    </section>
  );
}
function Compare({ p, update }) {
  const x = comparable.find((t) => t.id === p.id) || first[0];
  const choices = versions(x).sort(
    (a, b) => prioritized.indexOf(a.book) - prioritized.indexOf(b.book),
  );
  const selected = choices.filter((y) => p.set?.split(",").includes(y.book));
  const active = selected.length >= 2 ? selected : choices.slice(0, 3);
  return (
    <article>
      <div className="heading">
        <h1>比較</h1>
        <Select value={x.id} onValueChange={(id) => update({ id, set: null })}>
          <SelectTrigger className="w-52 max-w-[65%]" aria-label="比較する項目">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper" className="max-h-[65vh]">
            {comparable.map((r) => (
              <SelectItem key={r.id} value={r.id}>
                {label(r)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-wrap gap-2">
        {choices.map((y) => {
          const checked = active.includes(y);
          return (
            <Button
              key={y.book}
              variant={checked ? "secondary" : "outline"}
              aria-pressed={checked}
              aria-disabled={checked && active.length === 2}
              onClick={() => {
                if (checked && active.length === 2) return;
                update({
                  set: (checked
                    ? active.filter((z) => z !== y)
                    : [...active, y]
                  )
                    .map((z) => z.book)
                    .join(","),
                });
              }}
            >
              <Check className={checked ? "" : "invisible"} />
              {bookOf(y.book).title}
            </Button>
          );
        })}
      </div>
      <div className="compare">
        {active.map((y) => (
          <div key={detail(y)}>
            <h2>{bookOf(y.book).title}</h2>
            {officialMatch(y) ? (
              <OfficialEmbed
                book={officialMatch(y).book}
                example={officialMatch(y).example}
              />
            ) : (
              <Sample x={y} />
            )}
            <Row
              to={detail(y)}
              title={label(y)}
              value={officialMatch(y) ? "公式実例" : "公式パッケージを使用"}
            />
          </div>
        ))}
      </div>
    </article>
  );
}
function CopyTool({ value, share = false }) {
  const [copied, set] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      set(true);
      setTimeout(() => set(false), 1600);
    } catch {
      window.prompt("コピーする内容", value);
    }
  }
  return (
    <Tool
      icon={copied ? Check : share ? Link2 : Copy}
      title={
        copied ? "コピーしました" : share ? "リンクをコピー" : "コードをコピー"
      }
      onClick={copy}
    />
  );
}
function Detail({ s, book, p, x }) {
  const [seed, setSeed] = useState(0),
    n = x.name,
    l = lessons[n] || [],
    cat = group(x);
  const siblings = (book?.rows || allOf(s)).filter((t) => group(t) === cat);
  const related = l[4]
    ? l[4].split("|").map(byName).filter(Boolean)
    : siblings
        .filter((t) => t.id !== x.id)
        .sort((a, b) => (b.kind === x.kind) - (a.kind === x.kind))
        .slice(0, 4);
  const tabs = { "": "概要" };
  if (l[4]) tabs.types = "種類";
  if (
    !book &&
    [
      "Button",
      "Icon Button",
      "Switch",
      "Checkbox",
      "Radio Button",
      "Text Field",
      "Slider",
      "Select",
      "Toggle",
    ].includes(n)
  )
    tabs.states = "状態";
  if (l[1]) tabs.parts = "構造";
  if (s !== "M") tabs.usage = "使い方";
  if (l[3] && !book) tabs.code = "コード";
  const tab = Object.hasOwn(tabs, p.tab) ? p.tab : "",
    refs = versions(x).filter((r) => r.book !== x.book);
  const parent = href(s, { book: book?.key, cat });
  return (
    <>
      <aside>
        <Back to={parent}>{cat}</Back>
        {siblings.map((t) => (
          <A key={detail(t)} to={detail(t)} className="side" active={t === x}>
            {label(t)}
          </A>
        ))}
      </aside>
      <article>
        <div className="md:hidden">
          <Back to={parent}>{cat}</Back>
        </div>
        {book && <Back to={detail(book)}>{book.title}</Back>}
        <div className="heading">
          <h1>{label(x)}</h1>
          <CopyTool value={location.href} share />
        </div>
        {Object.keys(tabs).length > 1 && (
          <nav className="navigation sub flex">
            {Object.entries(tabs).map(([k, t]) => (
              <A to={href(s, { ...p, tab: k })} key={k} active={k === tab}>
                {t}
              </A>
            ))}
          </nav>
        )}
        {(!tab || tab === "parts") && (
          <>
            <div className="relative">
              <Sample key={seed} x={x} seed={seed} />
              <div className="absolute right-2 top-2">
                <Tool
                  title={s === "M" ? "再生" : "初期状態に戻す"}
                  icon={s === "M" ? Play : RotateCcw}
                  onClick={() => setSeed(seed + 1)}
                />
              </div>
            </div>
            <p>{tab ? l[1] : x.desc}</p>
            {book && (
              <div className="flex items-center flex-wrap gap-4 text-sm text-muted-foreground">
                <a
                  href={book.url}
                  target="_blank"
                  rel="noreferrer"
                  className="external"
                >
                  {book.org}
                  <ArrowUpRight />
                </a>
                <span>公式パッケージを使用した図鑑の操作例</span>
              </div>
            )}
            {!tab && book && (
              <Row to={detail(byName(n))} title={label(byName(n))} value="図鑑" />
            )}
            {!tab && refs.length > 0 && (
              <>
                <h2>掲載コレクション</h2>
                {refs.map((y) => (
                  <Row
                    key={y.book}
                    title={bookOf(y.book).title}
                    value={label(y)}
                    to={detail(y)}
                  />
                ))}
              </>
            )}
          </>
        )}
        {tab === "states" && (
          <div className="gallery">
            {["通常", "選択・入力後", "操作不可"].map((t, i) => (
              <div key={t}>
                <Sample x={x} mini state={i} />
                {t}
              </div>
            ))}
          </div>
        )}
        {tab === "usage" && <p>{l[2] || guide[x.cat]}</p>}
        {tab === "code" && (
          <div className="relative bg-muted rounded-lg p-5 pr-14">
            <div className="absolute right-1 top-1">
              <CopyTool value={l[3]} />
            </div>
            <pre className="whitespace-pre-wrap break-words text-sm">
              <code>{l[3]}</code>
            </pre>
          </div>
        )}
        {(tab === "types" ||
          tab === "usage" ||
          (!tab && !l[4] && related.length > 0)) && (
          <>
            {tab !== "types" && <h2>関連項目</h2>}
            <Grid list={related} />
          </>
        )}
      </article>
    </>
  );
}
const settings = {
  appearance: ["外観", ["theme", "background"]],
  display: ["表示", ["density", "names"]],
  access: ["アクセシビリティ", ["motion", "contrast"]],
  about: ["このサイトについて", []],
  theme: ["テーマ", { auto: "システム", light: "ライト", dark: "ダーク" }],
  background: [
    "プレビュー背景",
    { auto: "標準", plain: "ページと同じ", grid: "方眼" },
  ],
  density: ["一覧の間隔", { auto: "標準", compact: "狭い" }],
  names: ["項目名", { auto: "日本語", both: "日本語・英語", english: "英語" }],
  motion: ["動きを減らす", { auto: "システム", reduce: "常に減らす" }],
  contrast: ["コントラスト", { auto: "標準", high: "高くする" }],
};
const setting = (page) => href("settings", { page });
function Preferences({ p, refresh }) {
  const k = Object.hasOwn(settings, p.page) ? p.page : "";
  const [title, values] = settings[k] || [
    "設定",
    ["appearance", "display", "access", "about"],
  ];
  const parent = Object.keys(settings).find(
    (i) => Array.isArray(settings[i][1]) && settings[i][1].includes(k),
  );
  function set(v) {
    root.dataset[k] = v;
    try {
      localStorage.setItem("ui-library:" + k, v);
    } catch {}
    refresh();
  }
  return (
    <section>
      <Back to={k ? setting(parent) : "./"}>
        {settings[parent]?.[0] || (k ? "設定" : "UI Library")}
      </Back>
      <h1>{title}</h1>
      {k === "about" ? (
        <>
          <p>
            UIの名称と操作を調べる図鑑です。各ライブラリの部品と、Web上で操作を体験するための独自の例を収録しています。表示設定はこのブラウザに保存されます。
          </p>
          <a className="row" href="https://github.com/chilu-da/ui-library">
            GitHub
            <ArrowUpRight />
          </a>
          <a href="licenses.txt" className="row">
            ライセンス
            <ArrowUpRight />
          </a>
          <h2>出典</h2>
          {collections.map((b) => (
            <a key={b.key} href={b.url} className="row">
              {b.title}
              <ArrowUpRight />
            </a>
          ))}
        </>
      ) : Array.isArray(values) ? (
        values.map((i) => (
          <Row
            key={i}
            to={setting(i)}
            title={settings[i][0]}
            value={settings[i][1][root.dataset[i]]}
          />
        ))
      ) : (
        Object.entries(values).map(([v, t]) => (
          <button
            key={v}
            onClick={() => set(v)}
            className="row"
            aria-pressed={root.dataset[k] === v}
          >
            {t}
            {root.dataset[k] === v && <Check className="text-blue-600" />}
          </button>
        ))
      )}
    </section>
  );
}
const media = matchMedia("(prefers-color-scheme:dark)");
function theme() {
  root.classList.toggle(
    "dark",
    root.dataset.theme === "dark" ||
      (root.dataset.theme !== "light" && media.matches),
  );
}
theme();
function App() {
  const [route, setRoute] = useState({ key: 0 }),
    [revision, redraw] = useState(0);
  const refresh = () => {
    theme();
    redraw((v) => v + 1);
  };
  const p = Object.fromEntries(new URLSearchParams(location.search));
  const s =
    Object.hasOwn(nav, p.s) ||
    ["search", "settings", "menu", "compare"].includes(p.s)
      ? p.s
      : p.id
        ? "C"
        : "D";
  const book = collections.find((b) => b.key === p.book && b.section === s);
  const x =
    p.id && s !== "compare"
      ? book
        ? book.rows.find(
            (t) => t.id === p.id && (!p.part || p.part === t.label),
          )
        : (s === "M" ? motion : items).find(
            (t) => t.id === p.id && t.section === s,
          )
      : null;
  const limit = Math.min(4096, Math.max(96, parseInt(p.show) || 96));
  const update = (v) => {
    history.replaceState(history.state, "", href(s, { ...p, ...v }));
    refresh();
  };
  useEffect(() => {
    const router = (e) =>
      setRoute((r) => ({ key: r.key + 1, restore: e.type === "popstate" }));
    const keyboard = (e) => {
      if (
        !e.isComposing &&
        !e.target.closest(
          'input,textarea,select,[contenteditable],dialog,[role="dialog"]',
        ) &&
        (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key === "k"))
      ) {
        e.preventDefault();
        go("?s=search");
      }
    };
    const storage = () => {
      preferences();
      refresh();
    };
    addEventListener("route", router);
    addEventListener("popstate", router);
    addEventListener("keydown", keyboard);
    addEventListener("storage", storage);
    media.addEventListener("change", refresh);
    return () => {
      removeEventListener("route", router);
      removeEventListener("popstate", router);
      removeEventListener("keydown", keyboard);
      removeEventListener("storage", storage);
      media.removeEventListener("change", refresh);
    };
  }, []);
  useLayoutEffect(() => {
    const sidebar = document.querySelector("aside"),
      selected = sidebar?.querySelector("[aria-current]");
    if (sidebar && selected)
      sidebar.scrollTop =
        (route.restore ? history.state?.side : null) ??
        Math.max(0, selected.offsetTop - sidebar.clientHeight / 2);
    window.scrollTo(0, route.restore ? history.state?.top || 0 : 0);
    if (s !== "search")
      document.querySelector("main").focus({ preventScroll: true });
    const pageTitle = document.querySelector("h1")?.textContent;
    document.title = !location.search || !pageTitle ? "UI Library" : `${pageTitle} — UI Library`;
  }, [route]);
  const props = { s, p, x, book, limit, update, refresh };
  const isLibrary = s === "D" || s === "L";
  const ob = officialBook(p.book);
  const localBooks = collections
    .filter((b) => !officialBook(b.key) && b.key !== "apple")
    .map((b) => ({
      ...b,
      rows: b.rows.filter((x) => hasNative(x) && x.topic !== "組み合わせ例"),
    }));
  const tabs = [
    ...localBooks.slice(0, 3),
    ...officialBooks,
    ...localBooks.slice(3),
  ];
  const isOfficial = isLibrary && ob;
  return (
    <TooltipProvider delayDuration={450}>
      <Header s={s} x={x} />
      {isLibrary && <LibraryTabs books={tabs} selected={p.book} />}
      <main key={route.key} id="main" tabIndex={-1}>
        {s === "menu" ? (
          <section>
            <h1>メニュー</h1>
            {Object.entries(nav).map(([k, t]) => (
              <Row key={k} to={href(k)} title={t} />
            ))}
          </section>
        ) : s === "settings" ? (
          <Preferences {...props} />
        ) : s === "compare" ? (
          <Compare {...props} />
        ) : s === "search" ? (
          <SearchPage {...props} />
        ) : s === "M" && !p.id ? (
          <MotionLibrary p={p} update={update} />
        ) : isOfficial ? (
          <OfficialCatalog book={ob} p={p} update={update} />
        ) : isLibrary && !p.book ? (
          <OfficialOverview books={tabs} />
        ) : x && (!book || (hasNative(x) && x.topic !== "組み合わせ例")) ? (
          <Detail {...props} />
        ) : p.id || (p.book && !book) ? (
          <section>
            <h1>項目が見つかりません</h1>
            <Row to="?s=search" title="検索" />
          </section>
        ) : (
          <Catalog {...props} />
        )}
      </main>
    </TooltipProvider>
  );
}
createRoot(document.getElementById("app")).render(<App />);
