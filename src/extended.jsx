import React, { useState, useRef, useEffect, useId } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  File,
  Folder,
  Search,
  Settings,
  Volume2,
  UserRound,
  ArrowRight,
  ArrowLeft,
  Clipboard,
  Trash2,
  MapPin,
  Navigation,
  Move,
  Plus,
  Minus,
  RefreshCw,
  Compass,
  Play,
  Pause,
  Lock,
  Mic,
  Check,
  GripVertical,
  PanelLeft,
  FileText,
  Music,
  Send,
  Undo2,
  Monitor,
  Maximize,
  ZoomIn,
  X,
  Menu,
  Square,
  Heart,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import JsBarcode from "jsbarcode";
const names = ["京都", "大阪", "神戸", "奈良", "東京"];
const domain = {
  14: ["最近の検索", "保存済み", "候補"],
  15: ["Track A", "Track B", "Track C"],
  16: ["report.pdf", "image.jpg", "data.csv"],
  18: ["Yuki", "Aki", "Ren"],
  19: ["下書き", "見直し", "保存"],
  20: ["Mac", "iPhone", "iPad"],
  21: ["注文", "発送", "配達"],
  23: ["背景", "画像", "テキスト"],
  24: ["index.html", "style.css", "main.js"],
  25: ["ファイル", "アプリ", "設定"],
  30: ["装備", "道具", "スキル"],
  31: ["テーブル 1", "テーブル 2", "テーブル 3"],
  32: ["Vocal", "Bass", "Drums"],
  34: ["通知", "画面表示", "サウンド"],
  35: ["第1章", "第2章", "第3章"],
};
function Sound(hz = 440) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  const c = new Audio(),
    o = c.createOscillator(),
    g = c.createGain();
  o.frequency.value = hz;
  g.gain.value = 0.07;
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.2);
  o.connect(g).connect(c.destination);
  o.start();
  o.stop(c.currentTime + 0.22);
  o.onended = () => c.close();
}
function Pad({ draw, coords, set }) {
  const canvas = useRef();
  function pointer(e) {
    const a = e.currentTarget,
      r = a.getBoundingClientRect(),
      p = [
        ((e.clientX - r.left) * 100) / r.width,
        ((e.clientY - r.top) * 100) / r.height,
      ];
    if (e.type === "pointerdown") a.setPointerCapture(e.pointerId);
    else if (!a.hasPointerCapture(e.pointerId)) return;
    if (draw) {
      const ctx = canvas.current.getContext("2d");
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      if (e.type === "pointerdown") {
        ctx.beginPath();
        ctx.moveTo(p[0] * 4, p[1] * 2);
      }
      ctx.lineTo(p[0] * 4, p[1] * 2);
      ctx.stroke();
    }
    set(p.map((x) => Math.round(Math.max(0, Math.min(100, x)))));
  }
  return (
    <div className="stack">
      <div
        className="relative touch-none bg-white rounded-md overflow-hidden border w-60 h-32"
        onPointerDown={pointer}
        onPointerMove={pointer}
      >
        {draw ? (
          <canvas ref={canvas} width={400} height={200} className="size-full" />
        ) : (
          <>
            <div className="absolute bg-zinc-200 w-px h-full left-1/2" />
            <div className="absolute bg-zinc-200 h-px w-full top-1/2" />
            <Move
              className="absolute -translate-x-1/2 -translate-y-1/2 text-blue-700"
              style={{ left: coords[0] + "%", top: coords[1] + "%" }}
            />
          </>
        )}
      </div>
      {draw ? (
        <Button
          variant="outline"
          onClick={() =>
            canvas.current.getContext("2d").clearRect(0, 0, 400, 200)
          }
        >
          消去
        </Button>
      ) : (
        <output>{coords.join(", ")}</output>
      )}
    </div>
  );
}
function Transport({ k, n, mini }) {
  const el = useRef(),
    [time, at] = useState(0),
    [playing, play] = useState(false);
  const video = ["video", "pip"].includes(k),
    Media = video ? "video" : "audio";
  const toggle = () =>
    el.current.paused
      ? el.current.play().catch(() => play(false))
      : el.current.pause();
  return (
    <div className="stack">
      <Media
        ref={el}
        src="media.mp4"
        playsInline
        controls={["video", "audio", "pip"].includes(k)}
        className={video ? "max-w-full w-80 rounded-lg" : "max-w-full w-64"}
        preload={mini ? "none" : "metadata"}
        onPlay={() => play(true)}
        onPause={() => play(false)}
        onTimeUpdate={(e) => at(e.target.currentTime)}
      />
      {!video && k !== "audio" && (
        <>
          <div className="line">
            {Array.from({ length: 16 }, (_, i) => (
              <button
                key={i}
                aria-label={i / 2 + "秒"}
                onClick={() => (el.current.currentTime = i / 2)}
                style={{
                  height: 12 + 28 * Math.abs(Math.sin(i * 5)),
                  width: 4,
                  background: i / 2 <= time ? "currentColor" : "#93969b",
                }}
              />
            ))}
          </div>
          <div className="line">
            <Button
              size="icon"
              aria-label={playing ? "一時停止" : "再生"}
              onClick={toggle}
            >
              {playing ? <Pause /> : <Play />}
            </Button>
            <input
              type="range"
              aria-label="再生位置"
              min="0"
              max="8"
              step=".01"
              value={time}
              onChange={(e) => (el.current.currentTime = +e.target.value)}
            />
          </div>
        </>
      )}
      {k === "pip" && !mini && document.pictureInPictureEnabled && (
        <Button
          onClick={() => el.current.requestPictureInPicture().catch(() => {})}
        >
          小窓で再生
        </Button>
      )}
      {["Lyrics View", "Captions", "Subtitle Viewer"].includes(n) && (
        <output>
          {["ド", "レ", "ミ", "ファ"][Math.min(3, Math.floor(time / 2))]}
        </output>
      )}
    </div>
  );
}
function Voice({ kind }) {
  const [text, set] = useState(""),
    [recording, toggle] = useState(false),
    instance = useRef();
  useEffect(
    () => () => {
      instance.current?.stop?.();
      instance.current?.stream?.getTracks().forEach((t) => t.stop());
    },
    [],
  );
  async function start() {
    if (recording) {
      instance.current.stop();
      toggle(false);
      return;
    }
    try {
      if (kind === "mic") {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) throw new Error();
        const s = new SR();
        instance.current = s;
        s.lang = "ja-JP";
        s.onresult = (e) => set(e.results[0][0].transcript);
        s.onend = () => toggle(false);
        s.onerror = () => set("音声認識を利用できません");
        s.start();
      } else {
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: true,
          }),
          r = new MediaRecorder(stream);
        instance.current = r;
        r.ondataavailable = (e) => set(URL.createObjectURL(e.data));
        r.onstop = () => stream.getTracks().forEach((t) => t.stop());
        r.start();
      }
      toggle(true);
    } catch {
      set("マイクを利用できません");
    }
  }
  return (
    <div className="stack">
      <Button onClick={start}>
        <Mic />
        {recording ? "停止" : kind === "mic" ? "音声入力" : "録音"}
      </Button>
      {text.startsWith("blob:") ? <audio controls src={text} /> : text}
    </div>
  );
}
export default function Extended({ x, mini }) {
  const { kind: k, param: p, name: n, cat } = x,
    id = useId();
  const [on, toggle] = useState(false),
    [a, set] = useState(0),
    [z, zoom] = useState(45),
    [txt, write] = useState(""),
    [xy, point] = useState([50, 50]),
    [arr, update] = useState([]),
    [rows, sort] = useState(domain[cat] || names.slice(0, 3)),
    [time, second] = useState(0);
  const ref = useRef(),
    drag = useRef(),
    timer = useRef();
  const flip = () => toggle(!on),
    step = () => set((a + 1) % 3),
    pick = (t) =>
      update(arr.includes(t) ? arr.filter((y) => y !== t) : [...arr, t]);
  const btn = (t, f = flip, b = false) => (
    <Button size="sm" variant={b ? "default" : "outline"} onClick={f}>
      {t}
    </Button>
  );
  const range = (min = 0, max = 100) => (
    <input
      type="range"
      aria-label={n}
      min={min}
      max={max}
      value={z}
      onChange={(e) => zoom(+e.target.value)}
    />
  );
  const options = p && p.includes(",") ? p.split(",") : rows;
  const group = (opts = options, f = set) => (
    <div className="line">
      {opts.map((t, i) => (
        <Button
          key={i}
          size="sm"
          variant={a === i ? "default" : "outline"}
          onClick={() => f(i)}
        >
          {t}
        </Button>
      ))}
    </div>
  );
  const text = (placeholder = "入力") => (
    <Input
      aria-label={n}
      className="bg-background w-48"
      placeholder={placeholder}
      value={txt}
      onChange={(e) => write(e.target.value)}
    />
  );
  const next = (
    <div className="line">
      {btn(<ChevronLeft />, () => set((a + 2) % 3))}
      <output>{a + 1} / 3</output>
      {btn(<ChevronRight />, step)}
    </div>
  );
  useEffect(() => {
    if (k === "barcode")
      JsBarcode(ref.current, String(z).padStart(6, "0"), {
        height: 50,
        width: 2,
      });
  }, [z, k]);
  useEffect(() => {
    if (
      !on ||
      ![
        "timer",
        "refresh",
        "sequencer",
        "pianoroll",
        "keyframe",
        "tracks",
        "gantt",
      ].includes(k)
    )
      return;
    const t = setInterval(
      () => second((t) => t + 1),
      k === "timer" ? 1000 : 300,
    );
    return () => clearInterval(t);
  }, [on]);
  useEffect(() => {
    if (n === "Metronome" && on) Sound();
    if (n === "Countdown" && time >= 10) toggle(false);
    if (k === "refresh" && time > 0) toggle(false);
    if (on && ["sequencer", "pianoroll"].includes(k))
      arr
        .filter((v) => v % 8 === time % 8)
        .forEach((i) => Sound(220 + Math.floor(i / 8) * 110));
  }, [time]);
  const start = (e) => {
    drag.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const end = (e) => {
    if (drag.current != null && Math.abs(e.clientX - drag.current) > 20) {
      if (k === "swipe" && n === "Swipe to Delete") toggle(true);
      else sort([...rows.slice(1), rows[0]]);
    }
    drag.current = null;
  };
  const draw = () => {
    switch (k) {
      case "navtop":
      case "navbottom":
      case "sidenav":
      case "rail":
      case "collapse":
      case "appbar":
      case "master":
      case "dock":
      case "stacknav":
      case "home":
      case "desktop":
      case "island":
      case "statusbar": {
        const vertical = ["rail", "sidenav", "collapse", "master"].includes(k);
        const nav = (
          <div className={vertical ? "flex flex-col gap-1" : "line"}>
            {[Home, Search, UserRound].map((I, i) => (
              <Button
                key={i}
                size="sm"
                variant={i === a ? "secondary" : "ghost"}
                aria-pressed={a === i}
                className={k === "rail" ? "flex-col h-14 text-xs" : ""}
                aria-label={["Home", "Search", "Profile"][i]}
                onClick={() => set(i)}
              >
                <I />
                {!on &&
                  k !== "dock" &&
                  !mini &&
                  vertical &&
                  ["Home", "Search", "Profile"][i]}
              </Button>
            ))}
          </div>
        );
        return (
          <div
            className={
              "bg-background p-2 shadow-sm rounded-lg flex gap-3 items-center " +
              (vertical
                ? ""
                : k === "navbottom"
                  ? "flex-col-reverse"
                  : "flex-col")
            }
          >
            {["collapse", "appbar"].includes(k) && btn(<PanelLeft />)}
            {nav}
            {!mini && (
              <div className="min-w-16 text-center">
                {a === 1 ? (
                  <Input
                    aria-label="検索"
                    placeholder="検索"
                    className="w-24"
                  />
                ) : (
                  ["ホーム", "", "アカウント"][a]
                )}
              </div>
            )}
          </div>
        );
      }
      case "pages":
        return group([1, 2, 3, 4, 5]);
      case "steps":
      case "wizard":
      case "routearrow":
      case "carousel":
      case "feed":
      case "timeline":
      case "doc":
      case "wallet":
      case "ticket":
        return (
          <div className="stack">
            <div className="line">
              {rows.map((r, i) => (
                <button
                  className={
                    i <= a ? "h-1 w-12 bg-primary" : "h-1 w-12 bg-primary/20"
                  }
                  key={i}
                  aria-label={r}
                  onClick={() => set(i)}
                />
              ))}
            </div>
            <div className="p-5 rounded bg-background shadow-sm">{rows[a]}</div>
            {next}
          </div>
        );
      case "context":
        return (
          <div
            onContextMenu={(e) => {
              e.preventDefault();
              toggle(true);
            }}
            onPointerDown={() => {
              timer.current = setTimeout(() => toggle(true), 500);
            }}
            onPointerUp={() => clearTimeout(timer.current)}
          >
            {btn(on ? "閉じる" : "操作メニュー")}
            {on &&
              group(["切取", "コピー", "貼付"], (i) => {
                set(i);
                toggle(false);
                write(["切取", "コピー", "貼付"][i]);
              })}
            {txt}
          </div>
        );
      case "pie":
      case "radial":
        return (
          <div className="relative size-40">
            {[Home, Heart, Search, Settings].map((I, i) => (
              <button
                key={i}
                className={
                  "absolute rounded-full p-3 " +
                  (i === a ? "bg-foreground text-background" : "bg-background")
                }
                style={{
                  left: 60 + 52 * Math.sin((i * Math.PI) / 2),
                  top: 60 + 52 * Math.cos((i * Math.PI) / 2),
                }}
                onClick={() => set(i)}
              >
                <I />
              </button>
            ))}
            <span className="absolute left-[72px] top-[70px]">{a + 1}</span>
          </div>
        );
      case "command":
      case "search":
      case "suggest":
      case "results":
      case "highlight":
      case "query":
      case "filter":
        return (
          <div className="stack">
            {text("都市を検索")}
            {(!mini || k !== "search") && (
              <div className="sheet">
                {names
                  .filter((t) => t.includes(txt))
                  .map((t) => (
                    <button key={t} onClick={() => write(t)}>
                      {k === "highlight" && txt ? <mark>{t}</mark> : t}
                      <ChevronRight />
                    </button>
                  ))}
                {!names.some((t) => t.includes(txt)) &&
                  "一致する項目がありません"}
              </div>
            )}
          </div>
        );
      case "editor":
      case "code":
      case "diff":
      case "terminal":
        return (
          <div className="stack">
            {k === "diff" && <del>color: black</del>}
            <textarea
              aria-label={n}
              className={
                "font-mono rounded p-3 bg-background w-56 " +
                (on ? "font-bold" : "")
              }
              value={txt}
              placeholder={
                k === "terminal"
                  ? "help"
                  : k === "editor"
                    ? "本文"
                    : "const value = 42"
              }
              onChange={(e) => write(e.target.value)}
            />
            {k === "terminal"
              ? btn("実行", () =>
                  update([
                    ...arr,
                    txt === "date"
                      ? new Date().toLocaleString()
                      : txt === "clear"
                        ? ""
                        : "help / date / clear",
                  ]),
                )
              : btn(on ? "標準" : "太字")}
            {arr.at(-1)}
          </div>
        );
      case "otp":
      case "keypad":
      case "keyboard":
        return (
          <div className="stack">
            <Input
              aria-label="入力"
              inputMode="numeric"
              value={txt}
              maxLength={6}
              className="tracking-[.6em] bg-background w-48"
              onChange={(e) => write(e.target.value.replace(/\D/g, ""))}
            />
            {k !== "otp" && (
              <div className="grid grid-cols-3 gap-1">
                {[
                  ...(k === "keyboard" ? "ABCDEFGHIJK" : "1234567890"),
                  "⌫",
                ].map((t) => (
                  <button
                    className="rounded bg-background p-2"
                    onClick={() =>
                      write(
                        t === "⌫" ? txt.slice(0, -1) : (txt + t).slice(0, 6),
                      )
                    }
                    key={t}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      case "tokens":
      case "multiselect":
      case "checklist":
      case "settings":
      case "fieldset":
      case "layers":
      case "controls":
      case "transfer":
      case "legend":
        return (
          <div className="stack">
            {k === "tokens" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (txt) pick(txt);
                  write("");
                }}
              >
                {text("タグを入力")}
              </form>
            )}
            <div className="sheet">
              {rows.map((t) => (
                <label key={t}>
                  {t}
                  {k === "settings" || k === "controls" ? (
                    <Switch
                      checked={arr.includes(t)}
                      onCheckedChange={() => pick(t)}
                    />
                  ) : (
                    <Checkbox
                      checked={arr.includes(t)}
                      onCheckedChange={() => pick(t)}
                    />
                  )}
                </label>
              ))}
            </div>
            <div className="line">
              {arr.map((t) => (
                <button key={t} onClick={() => pick(t)}>
                  {t} ×
                </button>
              ))}
            </div>
          </div>
        );
      case "mic":
      case "record":
        return <Voice kind={k} />;
      case "signature":
      case "canvas":
      case "xy":
      case "cursor":
      case "crosshair":
      case "joystick":
      case "gizmo":
      case "guides":
      case "bounds":
      case "viewport":
      case "spatial":
        return (
          <Pad
            draw={k === "signature" || k === "canvas"}
            coords={xy}
            set={point}
          />
        );
      case "tree":
      case "groupedlist":
      case "kv":
      case "files":
      case "list":
      case "notices":
      case "conversation":
      case "row":
      case "treeview":
      case "appicon":
      case "file":
        return (
          <div className="sheet">
            {rows.map((t, i) => (
              <React.Fragment key={i}>
                <button
                  onClick={() => {
                    toggle(a === i ? !on : true);
                    set(i);
                  }}
                >
                  {k === "tree" ? <Folder /> : <FileText />}
                  {t}
                  <ChevronRight className={on && i === a ? "rotate-90" : ""} />
                </button>
                {on && i === a && (
                  <div className="p-3 text-xs">
                    {k === "tree" ? "index.html" : x.desc}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        );
      case "dial":
      case "clock":
      case "wheel":
      case "compass":
      case "hud":
      case "sphere":
        return (
          <div className="stack">
            <button
              onClick={() => zoom((z + 10) % 101)}
              className="size-20 rounded-full bg-background border grid place-items-center"
              style={{ transform: "rotate(" + z * 3.6 + "deg)" }}
            >
              {k === "clock" ? (
                <span className="absolute w-0.5 h-8 bg-foreground bottom-1/2" />
              ) : (
                <Navigation className="size-9" />
              )}
            </button>
            {range()}
            <output>{k === "clock" ? Math.floor(z * 0.12) + ":00" : z}</output>
          </div>
        );
      case "curve":
      case "gradient":
        return (
          <div className="stack">
            {k === "curve" ? (
              <svg viewBox="0 0 180 90" width={180}>
                <path
                  d={"M5 85 C " + z + " 85 " + z + " 5 175 5"}
                  stroke="currentColor"
                  strokeWidth={2}
                  fill="none"
                />
              </svg>
            ) : (
              <div
                className="w-44 h-20 rounded"
                style={{
                  background:
                    "linear-gradient(90deg,#142441,#6186d8 " + z + "%,#f2f6ff)",
                }}
              />
            )}
            {range()}
          </div>
        );
      case "timer":
      case "worldclock":
        return (
          <div className="stack">
            <time className="text-3xl tabular-nums">
              {k === "worldclock" || n === "Digital Clock"
                ? new Date().toLocaleTimeString("ja-JP", {
                    timeZone: [
                      "Asia/Tokyo",
                      "Europe/Paris",
                      "America/New_York",
                    ][a],
                  })
                : new Date(
                    (n === "Countdown" ? Math.max(0, 10 - time) : time) * 1000,
                  )
                    .toISOString()
                    .slice(11, 19)}
            </time>
            {k === "worldclock" || n === "Digital Clock" ? (
              group(["東京", "パリ", "NY"])
            ) : (
              <div className="line">
                {btn(on ? "停止" : "開始")}
                {btn("リセット", () => {
                  toggle(false);
                  second(0);
                })}
              </div>
            )}
          </div>
        );
      case "schedule":
      case "floor":
      case "inventory":
      case "grid":
      case "masonry":
      case "bento":
      case "cards":
      case "stack":
      case "pianoroll":
      case "sequencer":
      case "snap": {
        const audio = ["pianoroll", "sequencer"].includes(k),
          columns = audio ? 8 : 3;
        return (
          <div className="stack">
            <div
              className="grid gap-1"
              style={{ gridTemplateColumns: "repeat(" + columns + ",1fr)" }}
            >
              {Array.from({ length: audio ? 32 : 9 }, (_, i) => (
                <button
                  aria-label={"選択 " + (i + 1)}
                  key={i}
                  aria-pressed={arr.includes(i)}
                  onClick={() => {
                    pick(i);
                    if (audio || n === "Drum Pad") Sound(220 + i * 20);
                  }}
                  className={
                    "rounded " +
                    (audio ? "size-6" : "h-10 w-14") +
                    (arr.includes(i)
                      ? " bg-primary text-primary-foreground"
                      : " bg-background") +
                    (audio && time % 8 === i % 8 ? " ring-1 ring-blue-500" : "")
                  }
                >
                  {audio ? "" : i + 1}
                </button>
              ))}
            </div>
            {audio && btn(on ? "停止" : "再生")}
          </div>
        );
      }
      case "aspect":
      case "splitter":
      case "responsive":
      case "ruler":
      case "crop":
      case "magnifier":
      case "pinch":
      case "imagecompare":
      case "image":
      case "gallery":
      case "minimap":
        return (
          <div className="stack">
            <div className="relative rounded overflow-hidden bg-zinc-300 w-56 h-28">
              <div
                className="h-full bg-blue-200 overflow-hidden flex items-center justify-center"
                style={{ width: z + 1 + "%" }}
              >
                <div className="size-24 rotate-45 bg-blue-500 translate-y-14 shrink-0" />
              </div>
            </div>
            {range()}
          </div>
        );
      case "video":
      case "audio":
      case "media":
      case "wave":
      case "lyrics":
      case "pip":
        return <Transport {...{ k, n, mini }} />;
      case "equalizer":
        return (
          <div className="line">
            {[42, 65, 31, 72].map((v, i) => (
              <input
                key={i}
                aria-label={"レベル " + i}
                type="range"
                defaultValue={v}
                style={{
                  writingMode: "vertical-lr",
                  direction: "rtl",
                  height: 120,
                }}
              />
            ))}
          </div>
        );
      case "sheet":
        return (
          <div className="grid grid-cols-3 gap-px">
            {Array.from({ length: 9 }, (_, i) => (
              <input
                key={i}
                aria-label={"セル " + i}
                className="bg-background p-2 w-16 border"
                defaultValue={i + 1}
              />
            ))}
          </div>
        );
      case "kanban":
      case "handle":
      case "drag":
      case "swipe":
        return (
          <div className="sheet">
            {k === "swipe" && on
              ? btn("元に戻す", flip)
              : rows.map((t, i) => (
                  <div
                    className="line py-2 touch-pan-y"
                    draggable
                    key={t}
                    onDragStart={() => (drag.current = i)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      const r = [...rows];
                      r.splice(i, 0, ...r.splice(drag.current, 1));
                      sort(r);
                    }}
                    onPointerDown={k === "swipe" ? start : undefined}
                    onPointerUp={k === "swipe" ? end : undefined}
                  >
                    <GripVertical />
                    {t}
                    <button
                      aria-label="移動"
                      onClick={() => {
                        const r = [...rows];
                        r.splice((i + 1) % 3, 0, ...r.splice(i, 1));
                        sort(r);
                      }}
                    >
                      <ArrowRight />
                    </button>
                  </div>
                ))}
          </div>
        );
      case "tracks":
      case "keyframe":
      case "gantt":
        return (
          <div className="stack">
            <div className="w-52 relative">
              {[0, 30, 55].map((t) => (
                <div
                  key={t}
                  className="rounded-sm h-5 w-24 my-1 bg-slate-400"
                  style={{ marginLeft: t + "px" }}
                />
              ))}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-blue-600"
                style={{ left: (time % 100) + "%" }}
              />
            </div>
            <input
              aria-label="位置"
              type="range"
              value={time % 100}
              onChange={(e) => second(+e.target.value)}
            />
            {btn(on ? "停止" : "再生")}
          </div>
        );
      case "filepicker":
      case "filecard":
      case "upload":
      case "dropzone":
        return (
          <label
            className="p-5 border border-dashed rounded-lg bg-background cursor-pointer"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              write(e.dataTransfer.files[0]?.name || "");
            }}
          >
            <input
              type="file"
              className="sr-only"
              onChange={(e) => write(e.target.files[0]?.name || "")}
            />
            {txt || "ファイルを選択"}
          </label>
        );
      case "form":
      case "login":
      case "poll":
        return (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              toggle(true);
            }}
          >
            {text("名前")}
            {n === "Repeating Field" &&
              arr.map((i) => <Input key={i} placeholder="名前" />)}
            {n === "Repeating Field" && (
              <button
                type="button"
                onClick={() => update([...arr, arr.length])}
              >
                ＋ 追加
              </button>
            )}
            <Button disabled={!txt}>{on ? "入力済み" : "確認"}</Button>
          </form>
        );
      case "chat":
      case "bubble":
      case "reply":
      case "compose":
      case "thread":
        return (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (txt) update([...arr, txt]);
              write("");
            }}
          >
            <div className="max-h-36 overflow-auto">
              <div className="rounded-xl bg-background px-4 py-2">
                こんにちは
              </div>
              {arr.map((m, i) => (
                <div
                  className="rounded-xl bg-foreground text-background py-2 px-4 mt-2"
                  key={i}
                >
                  {m}
                </div>
              ))}
            </div>
            <div className="line">
              {text("メッセージ")}
              <Button aria-label="送信" size="icon">
                <Send />
              </Button>
            </div>
          </form>
        );
      case "cart":
      case "cartitem":
      case "receipt":
        return (
          <div className="stack">
            <div>コーヒー　¥400</div>
            <div className="line">
              {btn("−", () => set(Math.max(0, a - 1)))}
              {a}
              {btn("＋", () => set(a + 1))}
            </div>
            合計　¥{400 * a}
          </div>
        );
      case "qr":
      case "barcode":
        return (
          <div className="stack">
            {k === "qr" ? (
              <QRCodeSVG value={txt || "UI Library"} />
            ) : (
              <svg ref={ref} />
            )}
            {k === "qr" ? text("文字列") : range()}
          </div>
        );
      case "map":
        return (
          <div className="stack">
            <div className="relative h-32 w-56 bg-slate-200 overflow-hidden rounded-lg text-slate-900">
              <div
                className="absolute inset-0"
                style={{ transform: "scale(" + (1 + z / 200) + ")" }}
              >
                <div className="absolute inset-x-0 h-4 bg-white top-1/2 rotate-12" />
                <div className="absolute inset-y-0 w-6 bg-white left-1/3 -rotate-12" />
                {["駅", "公園", "図書館"].map((t, i) => (
                  <button
                    aria-label={t}
                    key={i}
                    onClick={() => set(i)}
                    className="absolute"
                    style={{ left: 25 + i * 19 + "%", top: 30 + i * 12 + "%" }}
                  >
                    <MapPin
                      className={i === a ? "text-blue-700" : "text-slate-500"}
                    />
                    {a === i && t}
                  </button>
                ))}
              </div>
            </div>
            {range()}
          </div>
        );
      case "window":
      case "floating":
        return (
          <div className="relative w-64 h-40">
            <div
              className="absolute rounded-lg bg-background p-3 shadow-md touch-none"
              style={{ left: xy[0], top: xy[1] }}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = [e.clientX - xy[0], e.clientY - xy[1]];
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture(e.pointerId))
                  point([
                    Math.min(120, Math.max(0, e.clientX - drag.current[0])),
                    Math.min(100, Math.max(0, e.clientY - drag.current[1])),
                  ]);
              }}
            >
              <Move />
              Window
            </div>
          </div>
        );
      case "keys":
        return (
          <button
            className="bg-background border shadow-sm rounded p-4"
            onKeyDown={(e) => {
              if (e.key !== "Tab") {
                e.preventDefault();
                write(e.key);
              }
            }}
          >
            {txt || "キーを入力"}
          </button>
        );
      case "textselect":
        return (
          <Input
            defaultValue="テキストを選択"
            onFocus={(e) => e.target.select()}
          />
        );
      case "type":
      case "theme":
      case "contrast":
      case "morph":
      case "glass":
      case "disabled":
      case "focus":
        return (
          <div className="stack">
            <div
              className={
                "p-4 rounded-md " +
                (on || n === "Dark Theme"
                  ? "bg-zinc-950 text-white"
                  : "bg-background")
              }
              style={{
                fontSize: k === "type" ? 12 + z / 5 : 16,
                borderRadius: k === "morph" ? z : 8,
                opacity: k === "glass" ? 0.35 + z / 160 : 1,
              }}
            >
              {k === "disabled" ? (
                <Button disabled={!on}>保存</Button>
              ) : (
                "Aa 図鑑"
              )}
            </div>
            {["type", "glass", "morph"].includes(k)
              ? range()
              : btn(on ? "元に戻す" : "切り替え")}
          </div>
        );
      case "dashboard":
        return (
          <div className="stack">
            <b className="text-3xl tabular-nums">{z}</b>
            <meter value={z} max="100" />
            {range()}
          </div>
        );
      case "refresh":
        return (
          <button
            className="line"
            onClick={() => {
              second(0);
              toggle(true);
            }}
          >
            <RefreshCw className={on ? "animate-spin" : ""} />
            {on ? "更新中" : "更新"}
          </button>
        );
      case "dpad":
        return (
          <div className="stack">
            <div
              style={{
                transform:
                  "translate(" + (xy[0] - 50) + "px," + (xy[1] - 50) + "px)",
              }}
            >
              ●
            </div>
            {group(["↑", "↓", "←", "→"], (i) => {
              point([50 + [0, 0, -22, 22][i], 50 + [-20, 20, 0, 0][i]]);
              set(i);
            })}
          </div>
        );
      case "tap":
      case "haptic":
        return (
          <Button
            onDoubleClick={() => set(a + 1)}
            onClick={() => {
              if (k === "haptic") {
                navigator.vibrate?.(35);
                set(a + 1);
              }
            }}
          >
            {k === "haptic" ? "振動" : "ダブルタップ"} {a}
          </Button>
        );
      default:
        throw Error("Unsupported component " + n);
    }
  };
  return draw();
}
