import { useRef, useState, useId } from "react";
import "@material/web/all.js";
import "@material/web/labs/badge/badge.js";
import "@material/web/labs/card/elevated-card.js";
import "@material/web/labs/card/filled-card.js";
import "@material/web/labs/card/outlined-card.js";
import "@material/web/labs/navigationbar/navigation-bar.js";
import "@material/web/labs/navigationtab/navigation-tab.js";
import "@material/web/labs/navigationdrawer/navigation-drawer-modal.js";
import "@material/web/labs/segmentedbutton/outlined-segmented-button.js";
import "@material/web/labs/segmentedbuttonset/outlined-segmented-button-set.js";
export default function Material({ x }) {
  const n = x.label,
    ref = useRef(),
    id = useId(),
    [v, set] = useState(false),
    click = () => set(!v);
  const icon = <md-icon>{v ? "check" : "add"}</md-icon>;
  const tag = "md-" + n.toLowerCase().replaceAll(" ", "-");
  const Tag = tag;
  const tabs = ["Day", "Week"];
  if (n === "Button Group")
    return (
      <div className="flex gap-1">
        {tabs.map((t, i) => {
          const B = !!i === v ? "md-filled-button" : "md-outlined-button";
          return (
            <B key={t} onClick={() => set(!!i)}>
              {t}
            </B>
          );
        })}
      </div>
    );
  if (n === "Split Button" || n === "FAB Menu")
    return (
      <div className="flex gap-1">
        {n === "Split Button" ? (
          <>
            <md-filled-button onClick={click}>
              {v ? "保存済み" : "保存"}
            </md-filled-button>
            <md-filled-icon-button
              id={id}
              aria-label="その他"
              onClick={() => (ref.current.open = true)}
            >
              <md-icon>arrow_drop_down</md-icon>
            </md-filled-icon-button>
          </>
        ) : (
          <md-fab
            id={id}
            aria-label="追加"
            onClick={() => (ref.current.open = true)}
          >
            <md-icon slot="icon">{v ? "check" : "add"}</md-icon>
          </md-fab>
        )}
        <md-menu anchor={id} ref={ref}>
          {["下書き", "コピー"].map((t) => (
            <md-menu-item key={t} onClick={click}>
              {t}
            </md-menu-item>
          ))}
        </md-menu>
      </div>
    );
  if (n === "Navigation Rail" || n === "Top App Bar" || n === "Bottom App Bar")
    return (
      <div
        className={
          "flex gap-3 bg-[#eee8f4] rounded-lg p-2 " +
          (n === "Navigation Rail" ? "flex-col" : "items-center")
        }
      >
        {n === "Top App Bar" && (
          <span className="pl-3">{v ? "検索" : "ホーム"}</span>
        )}
        {["home", "search"].map((t, i) => {
          const B =
            !!i === v ? "md-filled-tonal-icon-button" : "md-icon-button";
          return (
            <B aria-label={t} key={t} onClick={() => set(!!i)}>
              <md-icon>{t}</md-icon>
            </B>
          );
        })}
      </div>
    );
  if (n === "Search")
    return (
      <md-filled-text-field type="search" label="検索">
        <md-icon slot="leading-icon">search</md-icon>
      </md-filled-text-field>
    );
  if (n === "Carousel")
    return (
      <div className="line">
        <md-icon-button aria-label="前へ" onClick={click}>
          <md-icon>chevron_left</md-icon>
        </md-icon-button>
        <md-filled-card style={{ padding: 25 }}>
          {v ? "大阪" : "京都"}
        </md-filled-card>
        <md-icon-button aria-label="次へ" onClick={click}>
          <md-icon>chevron_right</md-icon>
        </md-icon-button>
      </div>
    );
  if (n === "Tooltip")
    return (
      <button
        className="group relative rounded-full p-2 hover:bg-[#eee8f4]"
        aria-label="追加"
        onClick={click}
      >
        <md-icon>add</md-icon>
        <span
          role="tooltip"
          className={
            "absolute -bottom-9 left-0 rounded bg-zinc-800 text-white py-1 px-2 text-xs whitespace-nowrap group-hover:block group-focus:block " +
            (v ? "" : "hidden")
          }
        >
          追加
        </span>
      </button>
    );
  if (n === "Snackbar")
    return (
      <>
        <md-filled-button onClick={click}>保存</md-filled-button>
        {v && (
          <div
            role="status"
            className="absolute bottom-4 flex gap-6 p-3 items-center bg-[#322f35] text-white rounded"
          >
            保存しました<button onClick={click}>元に戻す</button>
          </div>
        )}
      </>
    );
  if (n.endsWith("Sheet"))
    return (
      <>
        <md-filled-button onClick={click}>開く</md-filled-button>
        {v && (
          <div
            className={
              "absolute bg-[#ede6f2] p-6 flex gap-3 items-center justify-between " +
              (n === "Side Sheet"
                ? "flex-col right-0 rounded-l-3xl inset-y-0"
                : "rounded-t-3xl bottom-0 inset-x-0")
            }
          >
            共有<md-text-button onClick={click}>閉じる</md-text-button>
          </div>
        )}
      </>
    );
  if (n.endsWith("Picker"))
    return (
      <md-outlined-text-field
        type={n === "Date Picker" ? "date" : "time"}
        label={n === "Date Picker" ? "日付" : "時刻"}
      />
    );
  if (n.includes("Button") && !n.includes("Segmented"))
    return (
      <Tag aria-label="保存" onClick={click}>
        {n.includes("Icon") ? icon : v ? "保存済み" : "保存"}
      </Tag>
    );
  if (n.includes("FAB")) {
    const Fab = n === "Branded FAB" ? "md-branded-fab" : "md-fab";
    return (
      <Fab
        aria-label="追加"
        size={
          n.startsWith("Small")
            ? "small"
            : n.startsWith("Large")
              ? "large"
              : "medium"
        }
        onClick={click}
        label={n.startsWith("Extended") ? "追加" : undefined}
      >
        <md-icon slot="icon">{v ? "check" : "add"}</md-icon>
      </Fab>
    );
  }
  if (n.includes("Chip"))
    return (
      <md-chip-set>
        {(n === "Chip Set" ? ["旅行", "音楽"] : ["京都"]).map((t) => {
          const C = n === "Chip Set" ? "md-filter-chip" : tag;
          return (
            <C
              key={t}
              label={v && n !== "Filter Chip" ? "選択済み" : t}
              onClick={click}
            />
          );
        })}
      </md-chip-set>
    );
  if (n.endsWith("Tabs")) {
    const Tab = n.startsWith("Primary") ? "md-primary-tab" : "md-secondary-tab";
    return (
      <md-tabs>
        {tabs.map((t) => (
          <Tab key={t}>{t}</Tab>
        ))}
      </md-tabs>
    );
  }
  if (n.includes("Segmented"))
    return (
      <md-outlined-segmented-button-set>
        {tabs.map((t, i) => (
          <md-outlined-segmented-button key={t} label={t} selected={!i}>
            {t}
          </md-outlined-segmented-button>
        ))}
      </md-outlined-segmented-button-set>
    );
  if (n.includes("Navigation") && n !== "Navigation Drawer")
    return (
      <md-navigation-bar>
        {["Home", "Search"].map((t, i) => (
          <md-navigation-tab key={t} label={t} active={!i}>
            <md-icon slot="active-icon">{t.toLowerCase()}</md-icon>
            <md-icon slot="inactive-icon">{t.toLowerCase()}</md-icon>
          </md-navigation-tab>
        ))}
      </md-navigation-bar>
    );
  if (n.includes("Select")) {
    const C = n === "Filled Select" ? "md-filled-select" : "md-outlined-select";
    return (
      <C label="期間">
        {tabs.map((t, i) => (
          <md-select-option key={t} value={t} selected={!i}>
            <div slot="headline">{t}</div>
          </md-select-option>
        ))}
      </C>
    );
  }
  if (n.endsWith("Text Field") || n === "Textarea") {
    const C =
      n === "Outlined Text Field"
        ? "md-outlined-text-field"
        : "md-filled-text-field";
    return <C label="Name" type={n === "Textarea" ? "textarea" : "text"} />;
  }
  if (n.includes("Field"))
    return (
      <Tag label="Name" populated>
        <input aria-label="名前" defaultValue="Yuki" />
      </Tag>
    );
  if (n.includes("Slider"))
    return (
      <md-slider
        aria-label="音量"
        range={n === "Range Slider"}
        value={50}
        value-start="20"
        value-end="60"
        step={n === "Discrete Slider" ? 10 : 1}
        ticks={n.startsWith("Discrete")}
        labeled
      />
    );
  if (n.includes("Progress"))
    return (
      <button aria-label="進捗を変更" onClick={click}>
        <Tag value={v ? 0.85 : 0.45} />
      </button>
    );
  if (n.includes("Menu"))
    return (
      <>
        <md-outlined-button id={id} onClick={() => (ref.current.open = true)}>
          {v ? "週" : "日"} ▾
        </md-outlined-button>
        <md-menu ref={ref} anchor={id}>
          {tabs.map((t, i) => (
            <md-menu-item key={t} onClick={() => set(!!i)}>
              <div slot="headline">{t}</div>
            </md-menu-item>
          ))}
          {n === "Sub Menu" && (
            <md-sub-menu>
              <md-menu-item slot="item">その他</md-menu-item>
              <md-menu slot="menu">
                <md-menu-item>Month</md-menu-item>
              </md-menu>
            </md-sub-menu>
          )}
        </md-menu>
      </>
    );
  if (n.includes("Card"))
    return (
      <Tag style={{ padding: 20 }}>
        <b>旅行の予定</b>
        <md-text-button onClick={click}>
          {v ? "京都駅 10:00" : "詳細"}
        </md-text-button>
      </Tag>
    );
  switch (n) {
    case "Switch":
      return <md-switch aria-label="通知" selected />;
    case "Checkbox":
      return <Tag aria-label="通知" checked />;
    case "Radio":
      return (
        <div className="flex gap-4">
          <md-radio name={id} aria-label="日" checked />
          <md-radio name={id} aria-label="週" />
        </div>
      );
    case "List":
    case "List Item":
      return (
        <md-list>
          {tabs.map((t, i) => (
            <md-list-item type="button" key={t} onClick={() => set(!!i)}>
              {t}
              {!!i === v && <md-icon slot="end">check</md-icon>}
            </md-list-item>
          ))}
        </md-list>
      );
    case "Navigation Drawer":
      return (
        <>
          <md-text-button onClick={click}>メニュー</md-text-button>
          <md-navigation-drawer-modal
            opened={v}
            onnavigation-drawer-changed={(e) => set(e.detail.opened)}
          >
            <md-text-button onClick={click}>閉じる</md-text-button>
          </md-navigation-drawer-modal>
        </>
      );
    case "Dialog":
      return (
        <>
          <md-filled-button onClick={() => ref.current.show()}>
            開く
          </md-filled-button>
          <md-dialog ref={ref}>
            <div slot="headline">変更を保存しますか？</div>
            <md-text-button slot="actions" onClick={() => ref.current.close()}>
              閉じる
            </md-text-button>
          </md-dialog>
        </>
      );
    case "Badge":
      return (
        <button className="relative" onClick={click}>
          <md-icon>mail</md-icon>
          <md-badge value={v ? "1" : "4"} />
        </button>
      );
    case "Divider":
      return (
        <button onClick={click}>
          今日
          <md-divider inset={v} />
          明日
        </button>
      );
    case "Icon":
      return <button onClick={click}>{icon}</button>;
    default:
      return (
        <button
          style={{
            position: "relative",
            padding: 16,
            "--md-elevation-level": v ? "4" : "1",
          }}
          onClick={click}
        >
          <Tag />
          {v ? "選択中" : n}
        </button>
      );
  }
}
