import { japaneseName } from "./japanese-names.js";
import { materials, extra } from "./systems.js";
import { books, entries, categories } from "./data.js";
export { categories };
export const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const nav = {
  C: "コンポーネント",
  D: "デザインシステム",
  L: "UIライブラリ",
  F: "基礎要素",
  P: "パターン",
  M: "モーション",
};
// The bare URL is the home screen; query routes retain their previous fallback.
export function sectionFor(params) {
  const s = params.get("s");
  return Object.hasOwn(nav, s) || ["search", "settings", "menu", "compare"].includes(s)
    ? s : params.get("id") ? "C" : params.size === 0 ? "home" : "D";
}
export const items = entries.map(([name, desc, cat, kind, param]) => ({
  name,
  desc,
  cat,
  kind,
  param,
  id: slug(name),
  section: categories[cat][2],
}));
export const index = new Map(items.map((x) => [x.id, x]));
export const byName = (name) => index.get(slug(name));
const alias = {
  "Aspect Ratio": "Aspect Ratio Box",
  Trace: "Execution Trace",
  DatePicker: "Date Picker",
  "Bottom Navigation": "Bottom Navigation Bar",
  "Action Group": "Button Group",
  "Navigation Bar": "Bottom Navigation Bar",
  "Filled Button": "Button",
  "Top App Bar": "App Bar",
  Search: "Search Field",
  Chips: "Choice Chip",
  "Progress Indicator": "Linear Progress",
  Picker: "Select",
  Sheet: "Side Sheet",
  Menu: "Dropdown Menu",
  "Regular Glass": "Liquid Glass Material",
  "Clear Glass": "Liquid Glass Material",
  形状変化: "Shape Morphing",
  Nav: "Navigation Menu",
  Tablist: "Tabs",
  Link: "Link Button",
  Dropdown: "Select",
  Input: "Text Field",
  Field: "Form Field",
  "Tag Picker": "Tag Input",
  "Message Bar": "Banner",
  Persona: "Avatar",
  Tree: "Tree View",
  "Info Label": "Tooltip",
  "Content Switcher": "Segmented Control",
  "UI Shell": "App Bar",
  "Menu Buttons": "Dropdown Button",
  "Structured List": "List",
  "Contained List": "List",
  Multiselect: "Multi-select",
  "Text Input": "Text Field",
  "Inline Loading": "Loading Indicator",
  Modal: "Modal Dialog",
  "AI Label": "Badge",
  Command: "Command Palette",
  "Input OTP": "OTP Input",
  Chart: "Line Chart",
  Resizable: "Resizable Panel",
  Progress: "Linear Progress",
  Empty: "Empty State",
  Message: "Message List",
  Bubble: "Chat Bubble",
  GlassScene: "Liquid Glass Material",
  GlassSurface: "Surface",
  GlassProgressiveBlur: "Blur",
  GlassButton: "Button",
  GlassSwitch: "Switch",
  GlassSlider: "Slider",
  GlassTabBar: "Tab Bar",
  GlassTab: "Tabs",
  GlassSegmented: "Segmented Control",
  GlassSegment: "Segmented Button",
  GlassMenu: "Dropdown Menu",
  GlassMenuItem: "Menu Item",
  GlassMenuSeparator: "Menu Separator",
  GlassMenuLabel: "Menu Group",
  GlassToolbar: "Toolbar",
  GlassGroup: "Group Box",
  GlassSpacer: "Spacer",
  GlassSearch: "Search Field",
  GlassSheet: "Bottom Sheet",
  Menubar: "Menu Bar",
  Label: "Label",
  FloatButton: "Floating Action Button",
  Anchor: "Anchor Navigation",
  Steps: "Stepper",
  ColorPicker: "Color Picker",
  InputNumber: "Number Input",
  Mentions: "Mention Input",
  Transfer: "Transfer List",
  TreeSelect: "Tree Select",
  Upload: "File Upload",
  Flex: "Stack",
  Masonry: "Masonry Grid",
  Splitter: "Split View",
  Descriptions: "Key-value List",
  Statistic: "Statistic Card",
  FAB: "Floating Action Button",
  Breadcrumbs: "Breadcrumb",
  RadioGroup: "Radio Group",
  "Tag Group": "Tag",
  "Action Button": "Button",
  ListView: "List",
  TableView: "Table",
  TreeView: "Tree View",
  "Status Light": "Status Dot",
};
const meta = [
  ["material", "Material Design 3", "Google", "D", "プラットフォーム"],
  ["apple", "Apple HIG", "Liquid Glass", "D", "プラットフォーム"],
  ["fluent", "Fluent 2", "Microsoft", "D", "企業"],
  ["carbon", "Carbon", "IBM", "D", "企業"],
  ["shadcn", "shadcn/ui", "React", "L", "コンポーネント"],
  ["glass", "glassy-liquid", "Liquid Glass for Web", "L", "ガラス表現"],
  ["radix", "Radix Primitives", "React", "L", "ヘッドレス"],
  ["ant", "Ant Design", "Ant Group", "D", "企業"],
  ["mui", "Material UI", "MUI", "L", "コンポーネント"],
  ["spectrum", "React Spectrum", "Adobe", "L", "コンポーネント"],
];
const base = books.map(([, , url, groups], i) => {
  const [key, title, org, section, group] = meta[i];
  const rows = groups
    .flatMap(([topic, names]) =>
      names.map((label) => {
        const item = byName(alias[label] || label);
        return item && { ...item, label, topic, book: key };
      }),
    )
    .filter(Boolean);
  return { key, title, org, section, group, url, rows };
});
const mapPart = (part, key, topic) => {
  const [label, common] = part.split(":");
  const item = byName(common || label);
  if (!item) throw Error("Missing " + part);
  return { ...item, label, topic: topic || categories[item.cat][0], book: key };
};
export const collections = [
  ...materials.map(([key, title, org, url, groups]) => ({
    key,
    title,
    org,
    url,
    section: "D",
    group: "プラットフォーム",
    rows: groups.flatMap(([g, names]) =>
      names.split("|").map((p) => mapPart(p, key, g)),
    ),
  })),
  ...base
    .slice(1)
    .filter((b) => b.key !== "apple")
    .map((b) => {
      const rows = [...b.rows];
      for (const part of extra[b.key]?.split("|") || []) {
        const x = mapPart(part, b.key);
        if (!rows.some((y) => y.label === x.label || y.id === x.id))
          rows.push(x);
      }
      return {
        ...b,
        rows: rows.map((x) => ({
          ...x,
          topic: b.key === "glass" ? x.topic : categories[x.cat][0],
        })),
      };
    }),
];
export const bookOf = (key) => collections.find((b) => b.key === key);
export const first =
  "Button|Icon Button|Switch|Slider|Checkbox|Radio Button|Text Field|Tabs|Select|Linear Progress|Avatar|Breadcrumb|Navigation Rail|Calendar|Dialog|Line Chart|Accordion|Tooltip|Pagination|Color Picker|Segmented Control|Search Field|Table|Toast"
    .split("|")
    .map(byName);
export const motion = [
  [
    "Fade",
    "透明度を変えて、同じ場所で表示を切り替える。",
    "表示と非表示",
    "fade",
  ],
  ["Slide", "移動の方向で、前後の画面の位置関係を示す。", "画面遷移", "slide"],
  ["Scale", "操作の起点から表示範囲を広げる。", "表示と非表示", "scale"],
  [
    "Expand",
    "高さを変えて、下に続く内容を押し広げる。",
    "表示と非表示",
    "expand",
  ],
  [
    "Shared Element",
    "同じ要素が一覧から詳細へ移る様子を示す。",
    "画面遷移",
    "shared",
  ],
  [
    "Crossfade",
    "前の表示を消しながら、次の表示を重ねる。",
    "画面遷移",
    "cross",
  ],
  [
    "Shape Morphing",
    "輪郭を連続的に変えて状態の切り替えを示す。",
    "状態変化",
    "morph",
  ],
  [
    "Spring Motion",
    "目標を一度通り過ぎ、戻りながら静止する。",
    "状態変化",
    "spring",
  ],
  ["Easing", "移動の始まりと終わりに速度の差を付ける。", "状態変化", "ease"],
  ["Linear", "同じ速度で進み、経過時間を距離で表す。", "状態変化", "linear"],
  ["Rotation", "回転によって、開閉の向きや進行を示す。", "状態変化", "rotate"],
  ["Press", "押した瞬間に縮め、離すと元の形に戻す。", "状態変化", "press"],
].map(([name, desc, topic, id]) => ({ name, desc, topic, id, section: "M" }));
export const fold = (s) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (a) => String.fromCharCode(a.charCodeAt(0) - 96))
    .replace(/[\s_/・-]/g, "");
const synonyms = {
  button: "ボタン",
  navigation: "ナビゲーション ナビ",
  tabs: "タブ",
  breadcrumb: "パンくず",
  slider: "スライダー",
  switch: "スイッチ 切り替え トグル",
  checkbox: "チェックボックス",
  radio: "ラジオ",
  select: "セレクト プルダウン",
  menu: "メニュー",
  dialog: "ダイアログ モーダル",
  input: "入力欄",
  search: "検索",
  date: "日付",
  calendar: "カレンダー",
  tooltip: "ツールチップ",
  toast: "トースト",
  avatar: "アバター",
  pagination: "ページ送り ページネーション",
  progress: "プログレス 進捗",
  chart: "グラフ",
  card: "カード",
  glass: "ガラス リキッドグラス",
  sidebar: "サイドバー",
  sheet: "シート",
  drawer: "ドロワー",
  accordion: "アコーディオン",
  rail: "レール",
  field: "フィールド",
  text: "テキスト",
  table: "テーブル 表",
  icon: "アイコン",
  color: "色 カラー",
  bar: "バー",
  group: "グループ",
  picker: "ピッカー",
  chip: "チップ",
  badge: "バッジ",
  loading: "ローディング",
  spinner: "スピナー",
  skeleton: "スケルトン",
  file: "ファイル",
  password: "パスワード",
  grid: "グリッド",
  modal: "モーダル",
  carousel: "カルーセル",
  popover: "ポップオーバー",
};
const docs = [
  ...items,
  ...motion,
  ...collections.flatMap((b) =>
    b.rows.map((x) => ({ ...x, display: x.label, topic: b.title })),
  ),
  ...collections.map((b) => ({ ...b, name: b.title, desc: b.org })),
];
const searchable = docs.map((x) => {
  const name = fold(x.display || x.name);
  const kana = fold(
    x.name
      .toLowerCase()
      .split(" ")
      .map((w) => synonyms[w]?.split(" ")[0] || w)
      .join(""),
  );
  const other = Object.keys(synonyms)
    .filter((k) => name.includes(k))
    .map((k) => synonyms[k]);
  const refs = x.book ? [bookOf(x.book).title, x.name] : [];
  return [
    x,
    name,
    kana,
    fold(
      [
        japaneseName(x.display || x.name, japaneseName(x.name)),
        x.desc,
        x.topic,
        ...(categories[x.cat] || []).slice(0, 2),
        ...other,
        ...refs,
      ].join(" "),
    ),
  ];
});
export function search(q) {
  const terms = q.trim().split(/\s+/).map(fold).filter(Boolean);
  if (!terms.length) return [];
  return searchable
    .map(([x, n, k, d]) => [
      x,
      terms.reduce(
        (s, t) =>
          s +
          (n === t || k === t
            ? 0
            : n.startsWith(t) || k.startsWith(t)
              ? 1
              : n.includes(t) || k.includes(t)
                ? 2
                : d.includes(t)
                  ? 3
                  : Infinity),
        0,
      ),
    ])
    .filter((a) => isFinite(a[1]))
    .sort((a, b) => a[1] - b[1])
    .map((a) => a[0]);
}
