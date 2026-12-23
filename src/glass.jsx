import "glassy-liquid/elements";
import { useState } from "react";
export default function Glass({ x }) {
  const [v, set] = useState(false),
    toggle = () => set(!v);
  const n = x.label;
  const b = (
    <glass-button onClick={toggle}>{v ? "保存済み" : "保存"}</glass-button>
  );
  if (n.includes("Tab") || n.includes("Segment")) {
    const tabs = n.includes("Tab"),
      Group = tabs ? "glass-tab-bar" : "glass-segmented",
      Item = tabs ? "glass-tab" : "glass-segment";
    return (
      <Group value="day">
        <Item
          ref={(el) => {
            el?.setAttribute("value", "day");
          }}
        >
          Day
        </Item>
        <Item
          ref={(el) => {
            el?.setAttribute("value", "week");
          }}
        >
          Week
        </Item>
      </Group>
    );
  }
  if (n.includes("Menu"))
    return (
      <glass-menu onselect={toggle}>
        <glass-button slot="trigger">{v ? "選択済み" : "操作"}</glass-button>
        <glass-menu-label>並べ替え</glass-menu-label>
        <glass-menu-item
          ref={(el) => {
            el?.setAttribute("value", "a");
          }}
        >
          名前順
        </glass-menu-item>
        <glass-menu-separator />
        <glass-menu-item
          ref={(el) => {
            el?.setAttribute("value", "b");
          }}
        >
          日付順
        </glass-menu-item>
      </glass-menu>
    );
  switch (n) {
    case "GlassButton":
      return b;
    case "GlassSwitch":
      return <glass-switch checked aria-label="通知" />;
    case "GlassSlider":
      return <glass-slider value="60" max="100" aria-label="音量" />;
    case "GlassSearch":
      return <glass-search placeholder="検索" />;
    case "GlassScene":
      return <glass-scene>{b}</glass-scene>;
    case "GlassProgressiveBlur":
      return (
        <div className="relative p-5" onClick={toggle}>
          Library
          <glass-progressive-blur style={{ height: v ? 40 : 20 }} />
        </div>
      );
    case "GlassSurface":
      return (
        <glass-surface>
          <button className="px-8 py-4" onClick={toggle}>
            {v ? "閉じる" : "開く"}
          </button>
        </glass-surface>
      );
    case "GlassSheet":
      return (
        <>
          <glass-button onClick={toggle}>開く</glass-button>
          <glass-sheet open={v}>
            <glass-button onClick={toggle}>閉じる</glass-button>
          </glass-sheet>
        </>
      );
    default:
      return (
        <glass-toolbar>
          <glass-group>
            {b}
            <glass-spacer />
            <glass-button onClick={toggle}>編集</glass-button>
          </glass-group>
        </glass-toolbar>
      );
  }
}
