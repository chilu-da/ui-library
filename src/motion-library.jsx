import { visibleName, japaneseName } from "./japanese-names.js";
import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import animateIndex from "./animate-index.json";
import { officialBooks, officialGroupHref } from "./official";
const categoryLabels = {
  attention_seekers: "注意・反応",
  back_entrances: "バック入場",
  back_exits: "バック退場",
  bouncing_entrances: "バウンス入場",
  bouncing_exits: "バウンス退場",
  fading_entrances: "フェード入場",
  fading_exits: "フェード退場",
  flippers: "反転",
  lightspeed: "高速移動",
  rotating_entrances: "回転入場",
  rotating_exits: "回転退場",
  sliding_entrances: "スライド入場",
  sliding_exits: "スライド退場",
  specials: "特殊効果",
  zooming_entrances: "ズーム入場",
  zooming_exits: "ズーム退場",
};
const title = (s) =>
  s.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (m) => m.toUpperCase());
const T = (transform, opacity = 1) => ({ transform, opacity });
const frames = {
  画面遷移: {
    Crossfade: [T("scale(1)", 0), T("scale(1)")],
    "Push Navigation": [T("translateX(100%)"), T("translateX(0)")],
    "Pop Navigation": [T("translateX(0)"), T("translateX(100%)", 0)],
    "Modal Present": [
      T("translateY(50px) scale(.94)", 0),
      T("translateY(0) scale(1)"),
    ],
    "Sheet Reveal": [T("translateY(100%)"), T("translateY(0)")],
    "Curtain Reveal": [
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0)" },
    ],
    "Radial Reveal": [
      { clipPath: "circle(0% at 50% 50%)" },
      { clipPath: "circle(100% at 50% 50%)" },
    ],
    "Shared Element": [
      T("translate(-62px,45px) scale(.45)", 0.6),
      T("translate(0,0) scale(1)"),
    ],
    "Fold In": [
      T("perspective(400px) rotateX(-90deg)", 0),
      T("perspective(400px) rotateX(0)"),
    ],
  },
  "レイアウト・形状": {
    "Expand Collapse": [
      T("scaleY(.06)", 0.5),
      T("scaleY(1)"),
      T("scaleY(.06)", 0.5),
    ],
    "Shape Morph": [
      { borderRadius: "8px", transform: "scale(.8)" },
      { borderRadius: "50%", transform: "scale(1)" },
      { borderRadius: "24px", transform: "scale(.9)" },
    ],
    "Resize Width": [{ width: "60px" }, { width: "180px" }, { width: "100px" }],
    "Resize Height": [
      { height: "24px" },
      { height: "104px" },
      { height: "56px" },
    ],
    "Reorder Move": [T("translateY(40px)"), T("translateY(-32px)")],
    "Blur In": [
      { filter: "blur(12px)", opacity: 0 },
      { filter: "blur(0)", opacity: 1 },
    ],
    "Color Transition": [
      { backgroundColor: "#94a3b8" },
      { backgroundColor: "#334155" },
      { backgroundColor: "#64748b" },
    ],
    "Elevation Change": [
      { boxShadow: "0 0 0 #0000" },
      { boxShadow: "0 16px 30px #0003" },
      { boxShadow: "0 2px 5px #0002" },
    ],
    "Border Radius": [
      { borderRadius: "0px" },
      { borderRadius: "28px" },
      { borderRadius: "50%" },
    ],
  },
  "操作・フィードバック": {
    Press: [T("scale(1)"), T("scale(.92)"), T("scale(1)")],
    "Hover Lift": [
      T("translateY(0)"),
      T("translateY(-8px)"),
      T("translateY(0)"),
    ],
    "Toggle Motion": [T("translateX(-34px)"), T("translateX(34px)")],
    "Error Shake": [
      T("translateX(0)"),
      T("translateX(-8px)"),
      T("translateX(8px)"),
      T("translateX(-4px)"),
      T("translateX(0)"),
    ],
    "Success Check": [
      T("scale(0) rotate(-35deg)", 0),
      T("scale(1.18)"),
      T("scale(1)"),
    ],
    "Drag Snap": [
      T("translate(58px,24px)"),
      T("translate(-10px,-4px)"),
      T("translate(0,0)"),
    ],
    "Swipe Dismiss": [T("translateX(0)"), T("translateX(-140px)", 0)],
    "Long Press": [
      T("scale(1)"),
      T("scale(.96)"),
      T("scale(1.04)"),
      T("scale(1)"),
    ],
    "Focus Ring": [
      { outline: "0px solid #64748b", outlineOffset: "0px" },
      { outline: "3px solid #64748b", outlineOffset: "4px" },
    ],
    Ripple: [
      { transform: "scale(.2)", opacity: 0.8 },
      { transform: "scale(2)", opacity: 0 },
    ],
    "Overscroll Bounce": [
      T("translateY(0)"),
      T("translateY(26px)"),
      T("translateY(-8px)"),
      T("translateY(0)"),
    ],
  },
  "連続・進捗": {
    "Continuous Rotation": [T("rotate(0deg)"), T("rotate(360deg)")],
    Pulse: [T("scale(.92)", 0.6), T("scale(1)", 1), T("scale(.92)", 0.6)],
    Breathing: [T("scale(.92)"), T("scale(1.08)"), T("scale(.92)")],
    "Indeterminate Progress": [
      T("translateX(-110%) scaleX(.3)"),
      T("translateX(110%) scaleX(.6)"),
    ],
    "Progress Fill": [T("scaleX(.05)"), T("scaleX(1)")],
    Blink: [{ opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }],
    "Skeleton Sweep": [
      { backgroundPosition: "200% 0" },
      { backgroundPosition: "-200% 0" },
    ],
    Marquee: [T("translateX(100%)"), T("translateX(-100%)")],
    "Step Progress": [
      T("translateX(-60px)"),
      T("translateX(-20px)"),
      T("translateX(20px)"),
      T("translateX(60px)"),
    ],
  },
  "イージング・ばね": {
    Linear: [T("translateX(-66px)"), T("translateX(66px)")],
    "Ease In": [T("translateX(-66px)"), T("translateX(66px)")],
    "Ease Out": [T("translateX(-66px)"), T("translateX(66px)")],
    "Ease In Out": [T("translateX(-66px)"), T("translateX(66px)")],
    Overshoot: [
      T("translateX(-66px)"),
      T("translateX(78px)"),
      T("translateX(60px)"),
      T("translateX(66px)"),
    ],
    "Damped Spring": [
      T("translateX(-66px)"),
      T("translateX(86px)"),
      T("translateX(52px)"),
      T("translateX(73px)"),
      T("translateX(63px)"),
      T("translateX(66px)"),
    ],
    "Elastic Scale": [
      T("scale(.3)"),
      T("scale(1.25)"),
      T("scale(.86)"),
      T("scale(1.05)"),
      T("scale(1)"),
    ],
  },
};
// Individual primitives are composed into reusable motion patterns.
const transforms = {
  移動: {
    "Translate Left": "translateX(-100px)",
    "Translate Right": "translateX(100px)",
    "Translate Up": "translateY(-100px)",
    "Translate Down": "translateY(100px)",
    "Translate Upper Left": "translate(-90px,-90px)",
    "Translate Upper Right": "translate(90px,-90px)",
    "Translate Lower Left": "translate(-90px,90px)",
    "Translate Lower Right": "translate(90px,90px)",
  },
  拡縮: {
    "Scale Up": "scale(1.6)", "Scale Down": "scale(.45)",
    "Scale X": "scaleX(1.8)", "Scale Y": "scaleY(1.8)",
    "Squash X": "scaleX(.35)", "Squash Y": "scaleY(.35)",
    "Stretch and Squash": "scale(1.5,.55)",
  },
  "回転・3D変形": {
    "Turn Clockwise": "rotate(90deg)", "Turn Counterclockwise": "rotate(-90deg)",
    "Half Turn": "rotate(180deg)", "Full Turn": "rotate(360deg)",
    "Skew X": "skewX(32deg)", "Skew Y": "skewY(32deg)",
    "Flip X": "perspective(350px) rotateX(180deg)",
    "Flip Y": "perspective(350px) rotateY(180deg)",
    "Tilt X": "perspective(350px) rotateX(55deg)",
    "Tilt Y": "perspective(350px) rotateY(55deg)",
    "Perspective Depth": "perspective(350px) translateZ(120px)",
    "3D Card Turn": "perspective(350px) rotateY(120deg) rotateX(25deg)",
  },
};
for (const [category, effects] of Object.entries(transforms)) {
  frames[category] = {};
  for (const [name, to] of Object.entries(effects))
    frames[category][name] = [T("none"), T(to)];
}
frames["クリップ・マスク"] = {
  "Wipe Left": [{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0)"}],
  "Wipe Right": [{clipPath:"inset(0 0 0 100%)"},{clipPath:"inset(0)"}],
  "Wipe Down": [{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0)"}],
  "Wipe Up": [{clipPath:"inset(100% 0 0 0)"},{clipPath:"inset(0)"}],
  "Diamond Reveal": [{clipPath:"polygon(50% 50%,50% 50%,50% 50%,50% 50%)"},{clipPath:"polygon(50% -50%,150% 50%,50% 150%,-50% 50%)"}],
  "Iris Close": [{clipPath:"circle(80%)"},{clipPath:"circle(0%)"}],
  "Ellipse Reveal": [{clipPath:"ellipse(0% 50%)"},{clipPath:"ellipse(100% 100%)"}],
  "Diagonal Wipe": [{clipPath:"polygon(0 0,0 0,0 0,0 0)"},{clipPath:"polygon(0 0,100% 0,100% 100%,0 100%)"}],
};
frames["視覚効果"] = {
  "Opacity": [{opacity:0},{opacity:1}],
  "Brightness": [{filter:"brightness(.4)"},{filter:"brightness(1.5)"}],
  "Contrast": [{filter:"contrast(.2)"},{filter:"contrast(2)"}],
  "Saturation": [{filter:"saturate(0)"},{filter:"saturate(2)"}],
  "Grayscale": [{filter:"grayscale(1)"},{filter:"grayscale(0)"}],
  "Hue Rotation": [{filter:"hue-rotate(0deg)"},{filter:"hue-rotate(360deg)"}],
  "Sepia": [{filter:"sepia(1)"},{filter:"sepia(0)"}],
  "Invert": [{filter:"invert(0)"},{filter:"invert(1)"}],
  "Blur Out": [{filter:"blur(0px)",opacity:1},{filter:"blur(14px)",opacity:0}],
  "Shadow Shift": [{boxShadow:"-24px 0px 16px #0004"},{boxShadow:"24px 0px 16px #0004"}],
};
frames["軌道・物理"] = {
  "Projectile": [T("translate(-100px,62px)"),T("translate(-50px,-32px)"),T("translate(0,-65px)"),T("translate(50px,-32px)"),T("translate(100px,62px)")],
  "Orbit": [T("translate(80px,0)"),T("translate(0,80px)"),T("translate(-80px,0)"),T("translate(0,-80px)"),T("translate(80px,0)")],
  "Figure Eight": [T("translate(0,0)"),T("translate(50px,-38px)"),T("translate(100px,0)"),T("translate(50px,38px)"),T("translate(0,0)"),T("translate(-50px,-38px)"),T("translate(-100px,0)"),T("translate(-50px,38px)"),T("translate(0,0)")],
  "Pendulum": [T("rotate(-35deg) translateY(65px)"),T("rotate(35deg) translateY(65px)"),T("rotate(-35deg) translateY(65px)")],
  "Gravity Drop": [T("translateY(-100px)"),T("translateY(80px)"),T("translateY(26px)"),T("translateY(80px)"),T("translateY(62px)"),T("translateY(80px)")],
  "Inertia Glide": [T("translateX(-100px)"),T("translateX(70px)"),T("translateX(96px)"),T("translateX(100px)")],
  "Wave Travel": [T("translate(-100px,0)"),T("translate(-50px,-45px)"),T("translate(0,0)"),T("translate(50px,45px)"),T("translate(100px,0)")],
  "Spiral In": [T("translate(100px,0) scale(.3)"),T("translate(0,70px) scale(.5)"),T("translate(-50px,0) scale(.7)"),T("translate(0,-30px) scale(.9)"),T("translate(0,0) scale(1)")],
  "Elastic Pull": [T("translateX(-80px) scaleX(1.5)"),T("translateX(15px) scaleX(.8)"),T("translateX(-5px)"),T("none")],
  "Damping Rotation": [T("rotate(65deg)"),T("rotate(-33deg)"),T("rotate(15deg)"),T("rotate(-5deg)"),T("rotate(0deg)")],
};
frames["画面部品の動き"] = {
  "Dropdown Open": [T("translateY(-10px) scale(.96)",0),T("none")],
  "Popover Close": [T("none"),T("translateY(-8px) scale(.96)",0)],
  "Tooltip Enter": [T("translateY(6px)",0),T("none")],
  "Toast Enter": [T("translateX(120px)",0),T("none")],
  "Toast Dismiss": [T("none"),T("translateX(120px)",0)],
  "Sidebar Enter": [T("translateX(-100%)"),T("none")],
  "Sidebar Exit": [T("none"),T("translateX(-100%)")],
  "Bottom Sheet Exit": [T("none"),T("translateY(100%)")],
  "Dialog Zoom": [T("scale(.8)",0),T("none")],
  "Dialog Fade Out": [T("none"),T("scale(.96)",0)],
  "Accordion Open": [T("scaleY(0)",0),T("none")],
  "Accordion Close": [T("none"),T("scaleY(0)",0)],
  "Tab Indicator": [T("translateX(-60px)"),T("translateX(60px)")],
  "Carousel Advance": [T("translateX(120%)"),T("none")],
  "Carousel Previous": [T("translateX(-120%)"),T("none")],
  "Notification Appear": [T("translateY(-70px)",0),T("none")],
  "Context Menu": [T("scale(.78)",0),T("none")],
  "Search Expand": [{width:"38px"},{width:"220px"}],
  "Chip Remove": [T("scale(1)"),T("scale(.4)",0)],
  "Chip Add": [T("scale(.4)",0),T("scale(1)")],
  "Checkbox Tick": [T("scale(.1)",0),T("scale(1.12)"),T("scale(1)")],
  "Button Loading": [T("rotate(0deg)"),T("rotate(360deg)")],
  "Like Pop": [T("scale(.8)"),T("scale(1.4)"),T("scale(1)")],
  "Input Error": [T("translateX(0)"),T("translateX(-7px)"),T("translateX(7px)"),T("translateX(0)")],
  "Badge Count": [T("scale(.6)",0),T("scale(1.2)"),T("scale(1)")],
  "List Item Insert": [T("translateY(-20px)",0),T("none")],
  "List Item Remove": [T("none"),T("translateY(-20px)",0)],
  "Card Flip": [T("perspective(400px) rotateY(0)"),T("perspective(400px) rotateY(180deg)")],
};
frames["時間曲線"] = {};
const curve = {
  "Sine In": "cubic-bezier(.12,0,.39,0)", "Sine Out":"cubic-bezier(.61,1,.88,1)",
  "Sine In Out":"cubic-bezier(.37,0,.63,1)",
  "Quad In":"cubic-bezier(.11,0,.5,0)", "Quad Out":"cubic-bezier(.5,1,.89,1)", "Quad In Out":"cubic-bezier(.45,0,.55,1)",
  "Cubic In":"cubic-bezier(.32,0,.67,0)", "Cubic Out":"cubic-bezier(.33,1,.68,1)", "Cubic In Out":"cubic-bezier(.65,0,.35,1)",
  "Quart In":"cubic-bezier(.5,0,.75,0)", "Quart Out":"cubic-bezier(.25,1,.5,1)", "Quart In Out":"cubic-bezier(.76,0,.24,1)",
  "Quint In":"cubic-bezier(.64,0,.78,0)", "Quint Out":"cubic-bezier(.22,1,.36,1)", "Quint In Out":"cubic-bezier(.83,0,.17,1)",
  "Expo In":"cubic-bezier(.7,0,.84,0)", "Expo Out":"cubic-bezier(.16,1,.3,1)", "Expo In Out":"cubic-bezier(.87,0,.13,1)",
  "Circ In":"cubic-bezier(.55,0,1,.45)", "Circ Out":"cubic-bezier(0,.55,.45,1)", "Circ In Out":"cubic-bezier(.85,0,.15,1)",
  "Back In":"cubic-bezier(.36,0,.66,-.56)", "Back Out":"cubic-bezier(.34,1.56,.64,1)", "Back In Out":"cubic-bezier(.68,-.6,.32,1.6)",
  "Step Start":"steps(1,start)", "Step End":"steps(1,end)", "Four Steps":"steps(4,end)", "Eight Steps":"steps(8,end)"
};
for (const name of Object.keys(curve)) frames["時間曲線"][name] = [T("translateX(-100px)"),T("translateX(100px)")];
const ease = {
  ...curve,
  Linear: "linear",
  "Ease In": "ease-in",
  "Ease Out": "ease-out",
  "Ease In Out": "ease-in-out",
  "Step Progress": "steps(4,end)",
};
const recipes = Object.entries(frames).map(([name, all]) => ({
  name,
  items: Object.keys(all).map((n) => ({
    id: "recipe-" + n.toLowerCase().replaceAll(" ", "-"),
    label: n,
    category: name,
    frames: all[n],
  })),
}));
const groups = [
  ...animateIndex.map(([category, items]) => ({
    name: categoryLabels[category] || category,
    items: items.map((n) => ({ id: n, label: title(n), css: n })),
  })),
  ...recipes,
];
const total = groups.reduce((n, g) => n + g.items.length, 0);
const textKey = (s) =>
  s
    .toLowerCase()
    .replace(
      /[^a-z0-9\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu,
      "",
    );
const motionHref = (id) =>
  "?s=M" + (id ? "&animation=" + encodeURIComponent(id) : "");
function Player({ item }) {
  const target = useRef(),
    anim = useRef(),
    [speed, setSpeed] = useState(1000),
    [repeat, setRepeat] = useState(false),
    [playing, setPlaying] = useState(false),
    [seed, setSeed] = useState(0);
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    anim.current?.cancel();
    setPlaying(true);
    const duration = speed;
    if (item.css) {
      el.classList.remove("animate__animated", "animate__" + item.css);
      void el.offsetWidth;
      el.style.setProperty("--animate-duration", duration + "ms");
      el.style.animationIterationCount = repeat ? "infinite" : "1";
      el.classList.add("animate__animated", "animate__" + item.css);
      const end = () => setPlaying(false);
      el.addEventListener("animationend", end);
      return () => {
        el.removeEventListener("animationend", end);
        el.classList.remove("animate__animated", "animate__" + item.css);
      };
    }
    const a = el.animate(item.frames, {
      duration,
      easing: ease[item.label] || "ease-in-out",
      iterations: repeat ? Infinity : 1,
      fill: "both",
    });
    anim.current = a;
    a.onfinish = () => setPlaying(false);
    return () => a.cancel();
  }, [item.id, seed, speed, repeat]);
  return (
    <>
      <div className="motion-player">
        <div className="motion-axis" />
        <div className={"motion-target" + (item.category === "画面部品の動き" ? " contextual" : "") + (item.category === "視覚効果" ? " color-sample" : "")} ref={target}>
          {item.category === "画面部品の動き" && <><span>{item.label.replace(/ (Enter|Exit|Open|Close|Dismiss|Appear|Insert|Remove|Zoom|Expand|Advance|Previous|Fade Out|Pop|Count|Loading|Tick|Error|Add|Flip)$/, "")}</span><i /></>}
        </div>
      </div>
      <div className="motion-controls">
        <Button onClick={() => setSeed((n) => n + 1)}>
          <Play />
          再生
        </Button>
        <Button
          variant="outline"
          aria-pressed={repeat}
          onClick={() => setRepeat(!repeat)}
        >
          <RotateCcw />
          繰り返し
        </Button>
        <div className="motion-duration">
          <label>時間 {speed} ms</label>
          <Slider
            min={150}
            max={2400}
            step={50}
            value={[speed]}
            onValueChange={(v) => setSpeed(v[0])}
          />
        </div>
      </div>
    </>
  );
}
export default function MotionLibrary({ p, update, menuButton }) {
  const q = p.filter || "",
    active = groups.flatMap((g) => g.items).find((i) => i.id === p.animation),
    fluent = officialBooks.find((b) => b.key === "fluent");
  const direct = fluent.groups.filter((g) => g.category === "Motion");
  return (
    <article className="motion-library">
      {active ? (
        <>
          <a data-route="" className="back" href={motionHref()}>
            <ChevronLeft />
            モーション
          </a>
          <div className="heading">
            <h1>{visibleName(active.label)}</h1>
            {active.css && (
              <a
                className="external"
                href="https://animate.style/"
                target="_blank"
                rel="noreferrer"
              >
                Animate.css <ArrowUpRight />
              </a>
            )}
          </div>
          <Player item={active} />
        </>
      ) : (
        <>
          <div className="heading">
            {menuButton}<h1>モーション</h1>
          </div>
          <div className="official-toolbar">
            <Input
              type="search"
              aria-label="モーション検索"
              placeholder="モーション検索"
              value={q}
              onChange={(e) => update({ filter: e.target.value })}
            />
            <span>{total} モーション</span>
          </div>
          <h2>Animate.css</h2>
          <div className="motion-sections">
            {groups
              .slice(0, animateIndex.length)
              .map((g) => ({
                ...g,
                items: g.items.filter((i) =>
                  textKey(g.name + i.label + japaneseName(i.label)).includes(textKey(q)),
                ),
              }))
              .filter((g) => g.items.length)
              .map((g) => (
                <div key={g.name}>
                  <h3>{g.name}</h3>
                  <div className="official-index">
                    {g.items.map((i) => (
                      <a data-route="" key={i.id} href={motionHref(i.id)}>
                        <span>{visibleName(i.label)}</span>
                        <ChevronRight />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
          </div>
          <h2>画面・操作のモーション</h2>
          <div className="motion-sections">
            {recipes
              .map((g) => ({
                ...g,
                items: g.items.filter((i) =>
                  textKey(g.name + i.label + japaneseName(i.label)).includes(textKey(q)),
                ),
              }))
              .filter((g) => g.items.length)
              .map((g) => (
                <div key={g.name}>
                  <h3>{g.name}</h3>
                  <div className="official-index">
                    {g.items.map((i) => (
                      <a data-route="" href={motionHref(i.id)} key={i.id}>
                        <span>{visibleName(i.label)}</span>
                        <ChevronRight />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
          </div>
          <h2>Fluent 公式モーション</h2>
          <div className="official-index">
            {direct
              .filter((g) => textKey(g.title + japaneseName(g.title)).includes(textKey(q)))
              .map((g) => (
                <a
                  data-route=""
                  key={g.key}
                  href={officialGroupHref(fluent, g)}
                >
                  <span>{visibleName(g.title)}</span>
                  <small>{g.examples.length}</small>
                  <ChevronRight />
                </a>
              ))}
          </div>
        </>
      )}
    </article>
  );
}
