import React, {
  Component,
  lazy,
  Suspense,
  useState,
  useId,
  useEffect,
  useRef,
} from "react";
import {
  Plus,
  Heart,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  House,
  Search,
  UserRound,
  Star,
  Play,
  Pause,
  X,
  Copy,
  Menu,
  Ellipsis,
  Settings,
  ArrowRight,
  ArrowUp,
  Bookmark,
  Folder,
  FileText,
  RefreshCw,
  Lock,
  Trash2,
  Mail,
  CalendarDays,
  ArrowLeft,
  RotateCcw,
  RotateCw,
  Minus,
  ShoppingCart,
  Sun,
  CheckCircle,
  Info,
  Send,
  Pen,
  Share,
  Square,
  Volume2,
  Mic,
  GripVertical,
  MapPin,
  Navigation,
  Compass,
  Move,
  Music,
  ZoomIn,
  Maximize,
  Monitor,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  MoreHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionTrigger,
  AccordionItem,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  TableHeader,
} from "@/components/ui/table";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Primitives from "./primitives";
import { usesPrimitive, hasNative } from "./availability";
import Extended from "./extended";
const libraries = {
  material: lazy(() => import("./material")),
  glass: lazy(() => import("./glass")),
  ant: lazy(() => import("./ant")),
  mui: lazy(() => import("./mui")),
  fluent: lazy(() => import("./fluent")),
  carbon: lazy(() => import("./carbon")),
  spectrum: lazy(() => import("./spectrum")),
};
const Chart = lazy(() => import("./charts"));
class Boundary extends Component {
  state = { bad: false };
  static getDerivedStateFromError() {
    return { bad: true };
  }
  render() {
    return this.state.bad ? (
      <button data-error="true" onClick={() => this.setState({ bad: false })}>
        見本を再読込
      </button>
    ) : (
      this.props.children
    );
  }
}
export default function Sample({ x, mini = false, state, seed = 0 }) {
  const Lib = libraries[x.book],
    props = { x, mini, state, seed };
  return (
    <div
      className={
        "stage " +
        (mini ? "mini" : "live") +
        " " +
        (x.book || "") +
        (state === 2 ? " unavailable" : "")
      }
      inert={mini || undefined}
      aria-hidden={mini || undefined}
      data-id={x.id}
    >
      <div className="specimen">
        <Boundary>
          <Suspense
            fallback={<Skeleton className="w-24 h-9 bg-foreground/10" />}
          >
            {["m1", "m2"].includes(x.book) ? (
              <iframe
                loading={mini ? "lazy" : "eager"}
                title={x.label}
                src={
                  x.book +
                  ".html?part=" +
                  encodeURIComponent(x.label) +
                  (mini ? "&mini" : "")
                }
              />
            ) : usesPrimitive(x) ? (
              <Primitives x={x} />
            ) : Lib && hasNative(x) ? (
              <Lib {...props} />
            ) : x.kind === "chart" ? (
              <Chart {...props} />
            ) : (
              <Example {...props} />
            )}
          </Suspense>
        </Boundary>
      </div>
    </div>
  );
}
const choices = ["Day", "Week", "Month"];
const icons = {
  "Favorite Button": Heart,
  "Close Button": X,
  "Back Button": ArrowLeft,
  "Copy Button": Copy,
  "Share Button": Share,
  "Refresh Control": RefreshCw,
  "Regenerate Button": RefreshCw,
  "Back to Top": ArrowUp,
  "Full-screen Control": Maximize,
  "Bookmark Control": Bookmark,
  "Hamburger Menu": Menu,
  "Overflow Menu": Ellipsis,
};
function Calendar({ range }) {
  const today = new Date(),
    [ym, set] = useState([today.getFullYear(), today.getMonth()]),
    [y, m] = ym,
    [a, pick] = useState([]);
  const offset = new Date(y, m, 1).getDay(),
    days = new Date(y, m + 1, 0).getDate();
  const move = (d) => {
    const t = new Date(y, m + d, 1);
    set([t.getFullYear(), t.getMonth()]);
    pick([]);
  };
  return (
    <div className="rounded-lg bg-background shadow-sm p-3 text-xs w-64">
      <div className="flex justify-between items-center mb-2">
        <button aria-label="前月" onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        {y}年{m + 1}月
        <button aria-label="翌月" onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
      <div className="grid grid-cols-7 text-center gap-y-1">
        {[..."日月火水木金土"].map((t) => (
          <span key={t}>{t}</span>
        ))}
        {Array.from({ length: offset + days }, (_, i) => {
          const day = i - offset + 1;
          return day < 1 ? (
            <span key={i} />
          ) : (
            <button
              key={i}
              className={
                "size-7 rounded " +
                (a.includes(day)
                  ? "bg-primary text-primary-foreground"
                  : a.length === 2 && day > a[0] && day < a[1]
                    ? "bg-blue-200 text-black"
                    : "hover:bg-muted")
              }
              onClick={() =>
                pick(
                  range && a.length === 1
                    ? [a[0], day].sort((a, b) => a - b)
                    : [day],
                )
              }
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
function Example(props) {
  const { x, mini, state, seed } = props,
    { name: n, kind: k, param: p } = x;
  const [v, set] = useState(state === 1 ? 1 : 0),
    [value, change] = useState(""),
    [num, count] = useState(
      state === 1 ? 82 : state === 0 ? 20 : n === "Discrete Slider" ? 60 : 58,
    ),
    [open, show] = useState(false),
    id = useId(),
    timer = useRef(),
    el = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  const toggle = () => set((t) => (t ? 0 : 1)),
    after = (f, ms = 1400) => {
      clearTimeout(timer.current);
      timer.current = setTimeout(f, ms);
    };
  const flash = () => {
    set(1);
    after(() => set(0));
  };
  const disabled = state === 2,
    checked = state === undefined || state === 1;
  const options = p?.includes(",") ? p.split(",") : choices;
  const input = (type = "text", label = "Name") => (
    <Input
      className="w-44 max-w-full bg-background"
      type={type}
      aria-label={n}
      autoComplete="off"
      placeholder={label}
      disabled={disabled}
      defaultValue={state === 1 ? "Yuki" : ""}
      readOnly={n === "Read-only State"}
    />
  );
  const btn = (t, fn = toggle, variant = "default") => (
    <Button variant={variant} onClick={fn} disabled={disabled}>
      {t}
    </Button>
  );
  const menu = (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">
          {k === "icon" ? React.createElement(icons[n]) : value || "操作"}
          {k !== "icon" && <ChevronDown />}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-40 p-1">
        {["編集", "複製", "移動"].map((t) => (
          <Button
            className="w-full justify-start"
            key={t}
            variant="ghost"
            onClick={() => {
              change(t);
              document.dispatchEvent(
                new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
              );
            }}
          >
            {t}
          </Button>
        ))}
      </PopoverContent>
    </Popover>
  );
  if (x.section === "M")
    return (
      <div className={"track " + x.id + (seed ? " playing" : "")}>
        <i />
      </div>
    );
  if (["Hamburger Menu", "Overflow Menu", "Dropdown Button"].includes(n))
    return menu;
  if (n === "Back to Top")
    return (
      <div className="scrollbox" ref={el}>
        <div className="h-52">
          先頭
          <br />
          目次
        </div>
        <Button
          onClick={() => el.current.scrollTo({ top: 0, behavior: "smooth" })}
        >
          先頭に戻る
        </Button>
      </div>
    );
  if (n === "Undo / Redo")
    return (
      <div className="line">
        {btn(<RotateCcw />, () => count(num - 1), "outline")}
        {num}
        {btn(<RotateCw />, () => count(num + 1), "outline")}
      </div>
    );
  if (n === "Password Strength Meter")
    return (
      <div className="stack">
        {inputPassword()}
        <Progress value={Math.min(100, value.length * 9)} />
      </div>
    );
  function inputPassword() {
    return (
      <Input
        value={value}
        onChange={(e) => change(e.target.value)}
        placeholder="文字数"
        type="password"
        autoComplete="off"
      />
    );
  }
  if (n === "File Input") return <Input type="file" aria-label="ファイル" />;
  if (["Time Picker", "Year Picker", "Week Picker", "Month Picker"].includes(n))
    return input(
      n === "Year Picker" ? "number" : n.split(" ")[0].toLowerCase(),
      String(new Date().getFullYear()),
    );
  if (n === "CAPTCHA")
    return (
      <div className="stack">
        <label>
          7 + 5 =
          <Input type="number" onChange={(e) => change(e.target.value)} />
        </label>
        {value && (+value === 12 ? "正解" : "もう一度試してください")}
      </div>
    );

  switch (k) {
    case "button":
    case "outline":
    case "text":
    case "raise":
    case "tonal":
    case "loadbtn":
    case "fab":
    case "pill":
      if (x.cat === 12 && k === "text")
        return <button onClick={toggle}>{v ? x.desc : p || n}</button>;
      return (
        <Button
          variant={
            n === "Destructive Button"
              ? "destructive"
              : k === "outline"
                ? "outline"
                : k === "text"
                  ? "ghost"
                  : k === "tonal" || k === "pill"
                    ? "secondary"
                    : "default"
          }
          disabled={disabled}
          onClick={flash}
          className={
            k === "fab"
              ? "size-12 rounded-full"
              : k === "raise"
                ? "shadow-md"
                : k === "pill"
                  ? "rounded-full"
                  : "min-w-24"
          }
        >
          {v ? (
            k === "loadbtn" ? (
              <RefreshCw className="animate-spin" />
            ) : (
              <Check />
            )
          ) : k === "fab" ? (
            <Plus />
          ) : n === "Button" ? (
            "Button"
          ) : n === "Destructive Button" ? (
            "削除"
          ) : n === "Reaction Button" ? (
            "♡ 12"
          ) : n === "Extended FAB" ? (
            "+ 追加"
          ) : k === "loadbtn" ? (
            "読み込む"
          ) : (
            "保存"
          )}
        </Button>
      );
    case "hold":
      return (
        <Button
          onPointerDown={() => after(() => set(1), 750)}
          onPointerUp={() => clearTimeout(timer.current)}
          onPointerLeave={() => clearTimeout(timer.current)}
          onKeyDown={(e) => {
            if (e.key === " " && !e.repeat) after(() => set(1), 750);
          }}
          onKeyUp={() => clearTimeout(timer.current)}
          onClick={() => v && after(() => set(0))}
        >
          {v ? "確定" : "長押し"}
        </Button>
      );
    case "icon": {
      const I = icons[n] || Plus;
      return (
        <div className="line">
          <Button
            size="icon"
            variant={v ? "default" : "outline"}
            aria-label={n}
            disabled={disabled}
            aria-pressed={!!v}
            onClick={async (e) => {
              if (n === "Copy Button" || n === "Share Button") {
                try {
                  await navigator.clipboard.writeText(location.href);
                  flash();
                } catch {
                  window.prompt("リンク", location.href);
                }
              } else if (
                n === "Full-screen Control" &&
                document.fullscreenEnabled
              ) {
                if (document.fullscreenElement) await document.exitFullscreen();
                else
                  await e.currentTarget.closest(".stage").requestFullscreen();
                toggle();
              } else if (n === "Icon Button") set(v + 1);
              else toggle();
            }}
          >
            {v && ["Copy Button", "Share Button"].includes(n) ? (
              <Check />
            ) : (
              <I />
            )}
          </Button>
          {n === "Icon Button" && !!v && v}
        </div>
      );
    }
    case "fabmenu":
      return (
        <div className="flex flex-col gap-2">
          {v > 0 &&
            [Pen, Copy, Heart].map((I, i) => (
              <Button
                key={i}
                variant="outline"
                size="icon"
                onClick={() => {
                  set(0);
                  change(["編集", "複製", "お気に入り"][i]);
                }}
              >
                <I />
              </Button>
            ))}
          <Button size="icon" className="rounded-full" onClick={toggle}>
            <Plus />
          </Button>
          {value}
        </div>
      );
    case "link":
      return (
        <a
          href="#destination"
          className="underline"
          onClick={(e) => {
            e.preventDefault();
            toggle();
          }}
        >
          {v ? x.desc : p || "詳細"}
        </a>
      );
    case "split":
      return (
        <div className="line">
          {btn(v ? "保存済み" : "保存")}
          {menu}
        </div>
      );
    case "switch":
      return (
        <Switch disabled={disabled} defaultChecked={checked} aria-label={n} />
      );
    case "togglebtn":
      return (
        <Toggle
          variant="outline"
          disabled={disabled}
          defaultPressed={!!v}
          aria-label="太字"
        >
          <Bold />
        </Toggle>
      );
    case "checkrow":
      return (
        <Checkbox
          aria-label={n}
          defaultChecked={
            n.includes("Mixed") || n.includes("Tri-")
              ? "indeterminate"
              : checked && !n.includes("Unchecked")
          }
          disabled={disabled}
          className="size-5"
        />
      );
    case "radiorow":
    case "radiolist":
      return (
        <RadioGroup
          className="line"
          defaultValue={String(v)}
          disabled={disabled}
        >
          {["A", "B"].map((t, i) => (
            <label className="line" key={t}>
              <RadioGroupItem aria-label={t} value={String(i)} />
              {k === "radiolist" && t}
            </label>
          ))}
        </RadioGroup>
      );
    case "slider":
    case "vslider":
    case "scrub":
    case "level":
    case "battery":
    case "blur":
    case "radius":
    case "space":
      return (
        <div className="stack">
          {k === "blur" && (
            <b style={{ filter: "blur(" + num / 15 + "px)" }}>Library</b>
          )}
          {k === "radius" && (
            <div
              className="size-14 bg-foreground"
              style={{ borderRadius: num / 2 }}
            />
          )}
          {k === "space" && (
            <div className="flex" style={{ gap: num }}>
              <Square />
              <Square />
            </div>
          )}
          {n === "Range Slider" ? (
            <div className="stack">
              <input
                type="range"
                aria-label="下限"
                max={num}
                value={v}
                onChange={(e) => set(+e.target.value)}
              />
              <input
                type="range"
                aria-label="上限"
                min={v}
                value={num}
                onChange={(e) => count(+e.target.value)}
              />
              <output>
                {v} – {num}
              </output>
            </div>
          ) : k === "vslider" ? (
            <input
              aria-label={n}
              type="range"
              value={num}
              onChange={(e) => count(+e.target.value)}
              style={{ writingMode: "vertical-lr", direction: "rtl" }}
            />
          ) : (
            <Slider
              aria-label={n}
              className="w-36"
              value={[num]}
              onValueChange={(a) => count(a[0])}
              disabled={disabled}
              step={n === "Discrete Slider" ? 10 : 1}
            />
          )}
          {!mini && n !== "Range Slider" && <output>{num}</output>}
        </div>
      );
    case "select":
      return (
        <select aria-label={n} disabled={disabled} defaultValue={v ? 1 : 0}>
          {(n === "Country Selector"
            ? ["日本", "フランス", "ドイツ"]
            : n === "Language Selector"
              ? ["日本語", "English"]
              : n === "Playback Speed Selector"
                ? ["1×", "1.25×", "1.5×"]
                : n === "Quality Selector"
                  ? ["480p", "720p", "1080p"]
                  : n === "Time Zone Selector"
                    ? ["Asia/Tokyo", "Europe/Paris"]
                    : options
          ).map((t, i) => (
            <option value={i} key={t}>
              {t}
            </option>
          ))}
        </select>
      );
    case "input":
    case "field":
    case "spin":
    case "datetime":
      return input(
        {
          "Date Input": "date",
          "Number Input": "number",
          "Password Input": "password",
          "Email Input": "email",
          "URL Input": "url",
          "Telephone Input": "tel",
          "Currency Input": "number",
          "Percentage Input": "number",
          "Tempo Control": "number",
          "Spin Button": "number",
          "Date-time Picker": "datetime-local",
        }[n],
        p || "Name",
      );
    case "inputgroup":
    case "inline":
    case "floatlabel":
    case "validation":
    case "label":
      return (
        <div className="stack">
          <Label htmlFor={id}>
            {k === "validation" ? "メールアドレス" : p || "名前"}
          </Label>
          <div className="line">
            <Input
              id={id}
              value={value}
              onChange={(e) => change(e.target.value)}
              type={k === "validation" ? "email" : "text"}
            />
            {k === "inputgroup" && btn(<X />, () => change(""), "outline")}
          </div>
          {k === "validation" && value && !value.includes("@") && (
            <span className="text-red-600">＠を含めてください</span>
          )}
        </div>
      );
    case "textarea":
      return (
        <div className="stack">
          <Textarea
            maxLength={100}
            placeholder="メモ"
            onChange={(e) => change(e.target.value)}
          />
          {n === "Character Counter" && value.length + " / 100"}
        </div>
      );
    case "tabs":
      return (
        <Tabs defaultValue="Day">
          <TabsList>
            {choices.slice(0, 2).map((t) => (
              <TabsTrigger value={t} key={t}>
                {t}
              </TabsTrigger>
            ))}
          </TabsList>
          {!mini && (
            <>
              <TabsContent value="Day">今日の予定</TabsContent>
              <TabsContent value="Week">今週の予定</TabsContent>
            </>
          )}
        </Tabs>
      );
    case "group":
    case "chips":
    case "slots":
    case "align":
    case "toolbar":
    case "floatbar":
      return (
        <ToggleGroup
          type={k === "chips" ? "multiple" : "single"}
          variant="outline"
          aria-label={n}
        >
          {(k === "align"
            ? [<AlignLeft />, <AlignCenter />, <AlignRight />]
            : k === "slots"
              ? ["10:00", "11:00", "12:00"]
              : options
          ).map((o, i) => (
            <ToggleGroupItem
              key={i}
              value={String(i)}
              className="bg-background"
            >
              {o}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      );
    case "counter":
    case "stat":
      return (
        <div className="line">
          {btn(<Minus />, () => count(Math.max(0, num - 1)), "outline")}
          <output>{num}</output>
          {btn(<Plus />, () => count(num + 1), "outline")}
        </div>
      );
    case "progress":
    case "ring":
    case "rings":
    case "spinner":
    case "skeleton":
    case "dots": {
      const busy = ["spinner", "skeleton", "dots"].includes(k);
      return (
        <div className="stack">
          {busy ? (
            v ? (
              <Check />
            ) : k === "spinner" ? (
              <RefreshCw className={mini ? "" : "animate-spin"} />
            ) : k === "dots" ? (
              <Ellipsis className="animate-pulse" />
            ) : (
              <div className="space-y-2">
                <Skeleton className="bg-foreground/20 h-5 w-40" />
                <Skeleton className="bg-foreground/10 h-4 w-28" />
              </div>
            )
          ) : k === "progress" ? (
            <Progress value={num} className="w-36 h-1.5 bg-foreground/15" />
          ) : (
            <svg width="74" height="74" viewBox="0 0 80 80">
              {(k === "rings" ? [32, 23, 14] : [30]).map((r) => (
                <circle
                  key={r}
                  cx="40"
                  cy="40"
                  r={r}
                  pathLength="100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeDasharray={(num * r) / 32 + " 100"}
                />
              ))}
            </svg>
          )}
          {!mini &&
            (busy ? (
              btn(v ? "再開" : "完了", toggle, "outline")
            ) : (
              <input
                type="range"
                aria-label="進捗"
                value={num}
                onChange={(e) => count(+e.target.value)}
              />
            ))}
        </div>
      );
    }
    case "avatar":
    case "avatars":
      return (
        <div className="line">
          {(k === "avatars" ? ["A", "B", "C"] : ["A"]).map((t) => (
            <button
              key={t}
              onClick={() => change(value ? "" : t)}
              aria-label="プロフィール"
            >
              <Avatar>
                <AvatarFallback className="bg-zinc-300 text-zinc-700">
                  {value ? t : <UserRound />}
                </AvatarFallback>
              </Avatar>
            </button>
          ))}
          {value && "Yuki"}
        </div>
      );
    case "crumb":
      return (
        <div className="line">
          {["Home", "Library", "Files"]
            .slice(0, mini ? 2 : v || 3)
            .map((t, i) => (
              <React.Fragment key={i}>
                {i > 0 && <ChevronRight />}
                <button onClick={() => set(v ? 0 : i + 1)}>{t}</button>
              </React.Fragment>
            ))}
        </div>
      );
    case "calendar":
      return <Calendar range={n === "Date Range Picker"} />;
    case "accordion":
      return (
        <Accordion
          type="single"
          collapsible
          className="w-52"
          defaultValue={n === "Expanded State" ? "a" : undefined}
        >
          <AccordionItem value="a">
            <AccordionTrigger>営業時間</AccordionTrigger>
            <AccordionContent>10:00 – 18:00</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>定休日</AccordionTrigger>
            <AccordionContent>水曜日</AccordionContent>
          </AccordionItem>
        </Accordion>
      );
    case "card":
    case "panel":
    case "surface":
    case "widget":
    case "profile":
    case "detail":
    case "product":
      return (
        <Card className="w-48">
          <CardHeader className="p-4">
            <CardTitle className="text-base">
              {x.cat === 31
                ? "テーブル 3"
                : n === "Flashcard"
                  ? "library"
                  : n === "Product Card"
                    ? "ノート"
                    : "旅行の予定"}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            {!!v && (
              <div>
                {n === "Flashcard"
                  ? "図書館"
                  : x.cat === 31
                    ? "2名"
                    : n === "Product Card"
                      ? "¥320"
                      : "京都駅 10:00"}
              </div>
            )}
            {btn(v ? "閉じる" : "詳細", toggle, "outline")}
          </CardContent>
        </Card>
      );
    case "dialog":
    case "fullscreen":
    case "drawer":
    case "bottom":
    case "scrim":
    case "lightbox":
    case "lock":
    case "biometric":
      return (
        <Dialog>
          <DialogTrigger asChild>
            <Button>{k === "drawer" ? <Menu /> : "開く"}</Button>
          </DialogTrigger>
          <DialogContent
            className={
              k === "drawer"
                ? "left-0 translate-x-0 h-dvh max-w-sm"
                : k === "bottom"
                  ? "bottom-0 top-auto translate-y-0"
                  : k === "fullscreen"
                    ? "max-w-none h-dvh"
                    : ""
            }
          >
            <DialogTitle>{k === "drawer" ? "メニュー" : n}</DialogTitle>
            <DialogDescription>
              {k === "drawer" ? "受信箱" : x.desc}
            </DialogDescription>
            <DialogClose asChild>
              <Button>閉じる</Button>
            </DialogClose>
          </DialogContent>
        </Dialog>
      );
    case "popover":
    case "hover":
    case "hotspot":
    case "coach":
    case "spotlight":
      return (
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Info />
              詳細
            </Button>
          </PopoverTrigger>
          <PopoverContent>{x.desc}</PopoverContent>
        </Popover>
      );
    case "tooltip":
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" aria-label="追加">
              <Plus />
            </Button>
          </TooltipTrigger>
          <TooltipContent>追加</TooltipContent>
        </Tooltip>
      );
    case "badge":
    case "status":
    case "signal":
      return (
        <button onClick={toggle}>
          <Badge
            variant={v ? "default" : "outline"}
            className={v ? "" : "bg-background"}
          >
            {k === "badge"
              ? v
                ? "既読"
                : p || "3"
              : v
                ? "停止中"
                : p || "接続中"}
          </Badge>
        </button>
      );
    case "alert":
    case "banner":
    case "notice":
    case "toast":
    case "snack":
    case "success":
    case "empty": {
      const transient = k === "toast" || k === "snack";
      return (
        <div className="stack">
          {(!v && !transient) || (v && transient) || mini ? (
            <div
              className="line bg-background shadow-sm p-3 rounded-md"
              role="status"
            >
              <Info />
              {k === "empty" ? "項目なし" : p || "保存しました"}
              <button onClick={toggle} aria-label="閉じる">
                <X />
              </button>
            </div>
          ) : (
            btn(
              "表示する",
              transient
                ? () => {
                    set(1);
                    after(() => set(0), 3000);
                  }
                : toggle,
              "outline",
            )
          )}
        </div>
      );
    }
    case "table":
    case "rank":
      return (
        <Table className="bg-background min-w-48">
          <TableHeader>
            <TableRow>
              <TableHead>品名</TableHead>
              <TableHead>
                <button onClick={toggle}>数量 {v ? "↓" : "↑"}</button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {(v ? [3, 2, 1] : [1, 2, 3]).map((t) => (
              <TableRow key={t}>
                <TableCell>{["ペン", "ノート", "封筒"][t - 1]}</TableCell>
                <TableCell>{t}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      );
    case "scroll":
    case "scrollbar":
    case "sticky":
      return (
        <ScrollArea className="h-40 w-44 bg-background rounded-md p-3">
          {Array.from({ length: 100 }, (_, i) => (
            <div className="p-1" key={i}>
              Item {i + 1}
            </div>
          ))}
        </ScrollArea>
      );
    case "divider":
      return (
        <button
          className="w-40 h-24 flex flex-col items-center justify-around"
          onClick={toggle}
        >
          受信
          <Separator
            orientation={v ? "vertical" : "horizontal"}
            className="bg-foreground/40"
          />
          送信
        </button>
      );
    case "menu":
    case "mega":
    case "menugroup":
    case "cascade":
      return menu;
    case "rating":
      return (
        <div className="line">
          {[1, 2, 3, 4, 5].map((t) => (
            <button key={t} aria-label={t + "点"} onClick={() => set(t)}>
              <Star fill={(v || 3) >= t ? "currentColor" : "none"} />
            </button>
          ))}
        </div>
      );
    case "color":
      return (
        <div className="stack">
          <input
            type="color"
            aria-label="色"
            value={value || "#4665ad"}
            onChange={(e) => change(e.target.value)}
          />
          {value}
        </div>
      );
    case "swatches":
    case "emoji":
    case "iconpicker":
      return (
        <div className="stack">
          <div className="line">
            {(k === "swatches"
              ? ["#223454", "#4c6cae", "#829ed7", "#becde9"]
              : k === "emoji"
                ? ["🙂", "😊", "😮", "🤔"]
                : ["★", "✎", "＋", "♡"]
            ).map((t) => (
              <button
                className="rounded-md size-7"
                aria-label={t}
                key={t}
                style={{ background: k === "swatches" ? t : undefined }}
                onClick={() => change(t)}
              >
                {k !== "swatches" && t}
              </button>
            ))}
          </div>
          {value}
        </div>
      );
    default:
      return <Extended {...props} />;
  }
}
