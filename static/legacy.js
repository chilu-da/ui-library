const p = new URLSearchParams(location.search),
  n = p.get("part"),
  one = !!window.componentHandler,
  root = document.getElementById("stage");
if (p.has("mini")) document.documentElement.dataset.mini = "";
const out = (t) => (document.querySelector("output").textContent = t);
let i = 0;
const icon = (t) => '<i class="material-icons">' + t + "</i>";
const button = (t = "保存", style = "") =>
  one
    ? '<button class="mdl-button mdl-js-button mdl-js-ripple-effect ' +
      style +
      '">' +
      t +
      "</button>"
    : '<button class="mdc-button ' +
      style +
      '"><span class="mdc-button__ripple"></span><span class="mdc-button__label">' +
      t +
      "</span></button>";
const texts = ["受信", "送信"];
const menu = () =>
  texts
    .map(
      (x) =>
        '<li role="menuitem" tabindex="0" class="' +
        (one ? "mdl-menu__item" : "mdc-list-item") +
        '">' +
        x +
        "</li>",
    )
    .join("");
const mdcInput = (k, id, checked = false) =>
  '<div class="mdc-' +
  k +
  '"><input id="' +
  id +
  '" name="sample" aria-label="' +
  k +
  '" class="mdc-' +
  k +
  '__native-control" type="' +
  k +
  '" ' +
  (checked ? "checked" : "") +
  '/><div class="mdc-' +
  k +
  '__background">' +
  (k === "radio"
    ? '<div class="mdc-radio__outer-circle"></div><div class="mdc-radio__inner-circle"></div>'
    : '<svg class="mdc-checkbox__checkmark" viewBox="0 0 24 24"><path class="mdc-checkbox__checkmark-path" fill="none" d="M1.73,12.91 8.1,19.28 22.79,4.59"/></svg><div class="mdc-checkbox__mixedmark"></div>') +
  '</div><div class="mdc-' +
  k +
  '__ripple"></div></div>';
function sample() {
  switch (n) {
    case "Flat Button":
    case "Text Button":
      return button();
    case "Raised Button":
      return button("保存", one ? "mdl-button--raised" : "mdc-button--raised");
    case "Colored Button":
      return button("保存", "mdl-button--raised mdl-button--colored");
    case "Contained Button":
      return button("保存", "mdc-button--unelevated");
    case "Outlined Button":
      return button("保存", "mdc-button--outlined");
    case "Icon Button":
    case "Icon Button Toggle":
      return one
        ? button(icon("favorite"), "mdl-button--icon")
        : '<button aria-label="お気に入り" class="mdc-icon-button material-icons">favorite_border</button>';
    case "Floating Action Button":
    case "Mini FAB":
    case "Extended FAB":
      return one
        ? button(
            icon("add"),
            "mdl-button--fab mdl-button--colored " +
              (n === "Mini FAB" ? "mdl-button--mini-fab" : ""),
          )
        : '<button class="mdc-fab ' +
            (n === "Mini FAB"
              ? "mdc-fab--mini"
              : n === "Extended FAB"
                ? "mdc-fab--extended"
                : "") +
            '" aria-label="追加"><span class="mdc-fab__ripple"></span><span class="mdc-fab__icon material-icons">add</span>' +
            (n === "Extended FAB"
              ? '<span class="mdc-fab__label">追加</span>'
              : "") +
            "</button>";
    case "Checkbox":
    case "Form Field":
    case "Radio":
    case "Switch":
    case "Icon Toggle": {
      const k =
        n === "Radio"
          ? "radio"
          : n === "Switch"
            ? "switch"
            : n === "Icon Toggle"
              ? "icon-toggle"
              : "checkbox";
      if (!one && k === "switch")
        return '<button class="mdc-switch mdc-switch--selected" type="button" role="switch" aria-label="通知" aria-checked="true"><div class="mdc-switch__track"></div><div class="mdc-switch__handle-track"><div class="mdc-switch__handle"><div class="mdc-switch__shadow"><div class="mdc-elevation-overlay"></div></div><div class="mdc-switch__ripple"></div><div class="mdc-switch__icons"></div></div></div></button>';
      return (k === "radio" ? ["A", "B"] : ["通知"])
        .map((t, j) =>
          one
            ? '<label class="mdl-' +
              k +
              " mdl-js-" +
              k +
              ' mdl-js-ripple-effect" for="c' +
              j +
              '"><input name="c" type="' +
              (k === "radio" ? "radio" : "checkbox") +
              '" id="c' +
              j +
              '" class="mdl-' +
              k +
              "__" +
              (k === "radio" ? "button" : "input") +
              '" ' +
              (!j ? "checked" : "") +
              '><span class="mdl-' +
              k +
              "__label " +
              (k === "icon-toggle" ? "material-icons" : "") +
              '">' +
              (k === "icon-toggle" ? "format_bold" : t) +
              "</span></label>"
            : '<div class="mdc-form-field">' +
              mdcInput(k, "c" + j, !j) +
              '<label for="c' +
              j +
              '">' +
              t +
              "</label></div>",
        )
        .join("");
    }
    case "Slider":
    case "Discrete Slider":
    case "Range Slider": {
      if (one)
        return '<input aria-label="音量" class="mdl-slider mdl-js-slider" type="range" min="0" max="100" value="45">';
      const values = n === "Range Slider" ? [20, 60] : [50];
      return (
        '<div class="mdc-slider ' +
        (values.length > 1
          ? "mdc-slider--range"
          : n === "Discrete Slider"
            ? "mdc-slider--discrete"
            : "") +
        '">' +
        values
          .map(
            (v) =>
              '<input class="mdc-slider__input" type="range" aria-label="値" min="0" max="100" value="' +
              v +
              '" step="' +
              (n === "Discrete Slider" ? 10 : 1) +
              '">',
          )
          .join("") +
        '<div class="mdc-slider__track"><div class="mdc-slider__track--inactive"></div><div class="mdc-slider__track--active"><div class="mdc-slider__track--active_fill"></div></div></div>' +
        values
          .map(
            () =>
              '<div class="mdc-slider__thumb">' +
              (n === "Discrete Slider"
                ? '<div class="mdc-slider__value-indicator-container"><div class="mdc-slider__value-indicator"><span class="mdc-slider__value-indicator-text"></span></div></div>'
                : "") +
              '<div class="mdc-slider__thumb-knob"></div></div>',
          )
          .join("") +
        "</div>"
      );
    }
    case "Textfield":
    case "Text Field":
    case "Floating Label":
    case "Expandable Textfield":
    case "Multiline Textfield":
    case "Textarea":
    case "Outlined Text Field": {
      const area = n.includes("area") || n.startsWith("Multiline"),
        tag = area ? "textarea" : "input",
        outlined = n.startsWith("Outlined");
      if (one)
        return (
          '<div class="mdl-textfield mdl-js-textfield ' +
          (n === "Floating Label"
            ? "mdl-textfield--floating-label"
            : n === "Expandable Textfield"
              ? "mdl-textfield--expandable"
              : "") +
          '">' +
          (n === "Expandable Textfield"
            ? '<label class="mdl-button mdl-js-button mdl-button--icon" for="field">' +
              icon("search") +
              '</label><div class="mdl-textfield__expandable-holder">'
            : "") +
          "<" +
          tag +
          ' class="mdl-textfield__input" id="field" aria-label="名前">' +
          (area ? "</textarea>" : "") +
          '<label class="mdl-textfield__label" for="field">Name</label>' +
          (n === "Expandable Textfield" ? "</div>" : "") +
          "</div>"
        );
      return (
        '<label class="mdc-text-field ' +
        (outlined ? "mdc-text-field--outlined" : "mdc-text-field--filled") +
        (area ? " mdc-text-field--textarea" : "") +
        '">' +
        (outlined
          ? '<span class="mdc-notched-outline"><span class="mdc-notched-outline__leading"></span><span class="mdc-notched-outline__notch"><span class="mdc-floating-label">Name</span></span><span class="mdc-notched-outline__trailing"></span></span>'
          : '<span class="mdc-text-field__ripple"></span><span class="mdc-floating-label">Name</span>') +
        "<" +
        tag +
        ' aria-label="名前" class="mdc-text-field__input">' +
        (area ? "</textarea>" : "") +
        '<span class="mdc-line-ripple"></span></label>'
      );
    }
    case "Tabs":
      return one
        ? '<div class="mdl-tabs mdl-js-tabs mdl-js-ripple-effect"><div class="mdl-tabs__tab-bar"><a href="#day" class="mdl-tabs__tab is-active">Day</a><a href="#week" class="mdl-tabs__tab">Week</a></div><div class="mdl-tabs__panel is-active" id="day">今日</div><div class="mdl-tabs__panel" id="week">今週</div></div>'
        : '<div class="mdc-tab-bar" role="tablist"><div class="mdc-tab-scroller"><div class="mdc-tab-scroller__scroll-area"><div class="mdc-tab-scroller__scroll-content">' +
            texts
              .map(
                (t, j) =>
                  '<button role="tab" class="mdc-tab ' +
                  (!j ? "mdc-tab--active" : "") +
                  '"><span class="mdc-tab__content"><span class="mdc-tab__text-label">' +
                  t +
                  '</span></span><span class="mdc-tab-indicator ' +
                  (!j ? "mdc-tab-indicator--active" : "") +
                  '"><span class="mdc-tab-indicator__content mdc-tab-indicator__content--underline"></span></span><span class="mdc-tab__ripple"></span></button>',
              )
              .join("") +
            "</div></div></div></div>";
    case "Select":
      return (
        '<div class="mdc-select mdc-select--filled"><div class="mdc-select__anchor" role="button" aria-haspopup="listbox" aria-expanded="false" aria-label="フォルダ" tabindex="0"><span class="mdc-select__ripple"></span><span class="mdc-floating-label mdc-floating-label--float-above">フォルダ</span><span class="mdc-select__selected-text-container"><span class="mdc-select__selected-text"></span></span><span class="mdc-select__dropdown-icon">▾</span><span class="mdc-line-ripple"></span></div><div class="mdc-select__menu mdc-menu mdc-menu-surface mdc-menu-surface--fullwidth"><ul role="listbox" class="mdc-list">' +
        texts
          .map(
            (t, j) =>
              '<li role="option" class="mdc-list-item ' +
              (j ? "" : "mdc-list-item--selected") +
              '" aria-selected="' +
              !j +
              '" data-value="' +
              j +
              '"><span class="mdc-list-item__text">' +
              t +
              "</span></li>",
          )
          .join("") +
        "</ul></div></div>"
      );
    case "Menu":
    case "Menu Surface":
      return one
        ? '<button class="mdl-button mdl-js-button" id="open">操作 ▾</button><ul for="open" class="mdl-menu mdl-menu--bottom-left mdl-js-menu">' +
            menu() +
            "</ul>"
        : '<div class="mdc-menu-surface--anchor">' +
            button("受信 ▾", "mdc-button--outlined") +
            '<div class="mdc-menu mdc-menu-surface"><ul class="mdc-list" role="menu">' +
            menu() +
            "</ul></div></div>";
    case "Badge":
      return '<button class="mdl-button mdl-js-button mdl-badge" data-badge="3">受信</button>';
    case "Deletable Chip":
    case "Chip":
    case "Contact Chip":
    case "Filter Chip":
    case "Input Chip":
    case "Choice Chip":
      return one
        ? '<button class="mdl-chip ' +
            (n === "Contact Chip" ? "mdl-chip--contact" : "") +
            '">' +
            (n === "Contact Chip"
              ? '<span class="mdl-chip__contact mdl-color--indigo mdl-color-text--white">A</span>'
              : "") +
            '<span class="mdl-chip__text">旅行' +
            (n === "Deletable Chip" ? " ×" : "") +
            "</span></button>"
        : '<div class="mdc-chip-set mdc-chip-set--filter"><button class="mdc-chip"><span class="mdc-chip__ripple"></span><span class="mdc-chip__text">旅行</span></button></div>';
    case "Card":
    case "Outlined Card":
    case "Elevation":
      return (
        '<div class="' +
        (one
          ? "mdl-card mdl-shadow--2dp"
          : "mdc-card " + (n === "Outlined Card" ? "mdc-card--outlined" : "")) +
        '"><strong>週末の予定</strong>' +
        button("詳細") +
        "</div>"
      );
    case "List":
      return (
        '<ul class="' +
        (one ? "mdl" : "mdc") +
        '-list">' +
        texts
          .map(
            (t) =>
              '<li tabindex="0" class="' +
              (one ? "mdl-list__item" : "mdc-list-item") +
              '">' +
              t +
              "</li>",
          )
          .join("") +
        "</ul>"
      );
    case "Data Table":
      return (
        '<table class="' +
        (one
          ? "mdl-data-table mdl-js-data-table mdl-data-table--selectable"
          : "mdc-data-table__table") +
        '"><thead><tr><th>品名</th><th>数量</th></tr></thead><tbody><tr><td>ペン</td><td>3</td></tr><tr><td>ノート</td><td>1</td></tr></tbody></table>'
      );
    case "Progress":
    case "Linear Progress":
    case "Indeterminate Progress":
      return one
        ? '<div class="mdl-progress mdl-js-progress ' +
            (n.startsWith("Ind") ? "mdl-progress--indeterminate" : "") +
            '"></div>'
        : '<div role="progressbar" class="mdc-linear-progress ' +
            (n.startsWith("Ind") ? "mdc-linear-progress--indeterminate" : "") +
            '"><div class="mdc-linear-progress__buffer"><div class="mdc-linear-progress__buffer-bar"></div></div><div class="mdc-linear-progress__bar mdc-linear-progress__primary-bar"><span class="mdc-linear-progress__bar-inner"></span></div><div class="mdc-linear-progress__bar mdc-linear-progress__secondary-bar"><span class="mdc-linear-progress__bar-inner"></span></div></div>';
    case "Circular Progress":
      return '<div class="mdc-circular-progress" style="width:48px;height:48px" role="progressbar"><div class="mdc-circular-progress__determinate-container"><svg viewBox="0 0 48 48"><circle class="mdc-circular-progress__determinate-circle" cx="24" cy="24" r="18" stroke-width="4" stroke-dasharray="113" stroke-dashoffset="32"/></svg></div></div>';
    case "Spinner":
      return '<div class="mdl-spinner mdl-js-spinner is-active"></div>';
    case "Dialog":
      if (!one)
        return (
          button("開く") +
          '<div class="mdc-dialog"><div class="mdc-dialog__container"><div class="mdc-dialog__surface" role="alertdialog" aria-modal="true"><div class="mdc-dialog__content">変更を保存しますか？</div><div class="mdc-dialog__actions"><button class="mdc-button mdc-dialog__button" data-mdc-dialog-action="close">閉じる</button></div></div></div><div class="mdc-dialog__scrim"></div></div>'
        );
      return (
        button("開く") +
        '<dialog class="' +
        (one ? "mdl-dialog" : "mdc-dialog__surface") +
        '">変更を保存しますか？<form method="dialog">' +
        button("閉じる") +
        "</form></dialog>"
      );
    case "Toast":
    case "Snackbar":
      return (
        button("通知を表示") +
        (one
          ? '<div class="mdl-js-snackbar mdl-snackbar"><div class="mdl-snackbar__text"></div><button class="mdl-snackbar__action"></button></div>'
          : '<aside class="mdc-snackbar"><div class="mdc-snackbar__surface"><div class="mdc-snackbar__label">保存しました</div></div></aside>')
      );
    case "Tooltip":
      return (
        '<button id="help" class="' +
        (one ? "mdl-button mdl-js-button" : "mdc-button") +
        '" aria-describedby="tip">?</button><div role="tooltip" id="tip" class="' +
        (one ? "mdl-tooltip" : "mdc-tooltip") +
        '" for="help">' +
        (one ? "ヘルプ" : '<div class="mdc-tooltip__surface">ヘルプ</div>') +
        "</div>"
      );
    case "Banner":
      return (
        '<div class="mdc-banner mdc-banner--open"><div class="mdc-banner__content">オフラインです' +
        button("閉じる") +
        "</div></div>"
      );
    case "Grid":
    case "Layout Grid":
      return (
        '<div class="' +
        (one ? "mdl-grid" : "mdc-layout-grid") +
        '"><div class="mdc-layout-grid__inner">' +
        [1, 2, 3]
          .map(
            (i) =>
              '<button class="mdl-cell mdl-cell--4-col mdc-layout-grid__cell">' +
              i +
              "</button>",
          )
          .join("") +
        "</div></div>"
      );
    case "Typography":
      return (
        '<button class="' +
        (one ? "mdl-typography--headline" : "mdc-typography--headline5") +
        '">Roboto</button>'
      );
    case "Footer":
      return (
        '<footer class="mdl-mini-footer"><div class="mdl-mini-footer__left-section"><div class="mdl-logo">Library</div>' +
        button("ヘルプ") +
        "</div></footer>"
      );
    case "Drawer":
    case "Layout":
    case "Top App Bar":
      if (!one)
        return (
          '<header class="mdc-top-app-bar" style="top:0"><div class="mdc-top-app-bar__row"><section class="mdc-top-app-bar__section">' +
          button(icon("menu")) +
          'Library</section></div></header><aside class="mdc-drawer mdc-drawer--modal"><div class="mdc-drawer__content"><nav class="mdc-deprecated-list">' +
          texts
            .map(
              (t) =>
                '<button class="mdc-deprecated-list-item">' + t + "</button>",
            )
            .join("") +
          '</nav></div></aside><div class="mdc-drawer-scrim"></div>'
        );
      return (
        '<div class="' +
        (one
          ? "mdl-layout mdl-js-layout mdl-layout--fixed-header"
          : "mdc-top-app-bar") +
        '"><header class="mdl-layout__header"><div class="mdl-layout__header-row mdc-top-app-bar__row">Library</div></header><div class="mdl-layout__drawer mdc-drawer" hidden>受信<br>送信</div></div>'
      );
    default:
      return button("Ripple", "mdc-button--raised");
  }
}
root.innerHTML = sample();
const find = (s) => root.querySelector(s);
let popup, bar, drawer, dialog;
if (one) {
  componentHandler.upgradeDom();
  if (find(".mdl-progress"))
    find(".mdl-progress").MaterialProgress.setProgress(55);
  if (find(".mdl-layout__drawer")) find(".mdl-layout__drawer").hidden = false;
} else {
  const bind = (s, C) => find(s) && new C(find(s));
  dialog = bind(".mdc-dialog", mdc.dialog.MDCDialog);
  drawer = bind(".mdc-drawer", mdc.drawer.MDCDrawer);
  bind(".mdc-switch", mdc.switchControl.MDCSwitch);
  bind(".mdc-slider", mdc.slider.MDCSlider);
  bind(".mdc-text-field", mdc.textField.MDCTextField);
  bind(".mdc-tab-bar", mdc.tabBar.MDCTabBar);
  bind(".mdc-tooltip", mdc.tooltip.MDCTooltip);
  bar = bind(".mdc-snackbar", mdc.snackbar.MDCSnackbar);
  if (n === "Select") bind(".mdc-select", mdc.select.MDCSelect);
  else popup = bind(".mdc-menu", mdc.menu.MDCMenu);
  root
    .querySelectorAll(".mdc-button,.mdc-fab,.mdc-icon-button,.mdc-chip")
    .forEach((b) => new mdc.ripple.MDCRipple(b));
  if (find(".mdc-linear-progress") && !n.startsWith("Ind"))
    new mdc.linearProgress.MDCLinearProgress(
      find(".mdc-linear-progress"),
    ).progress = 0.55;
}
root.oninput = (e) => {
  if (e.target.type === "range") out(e.target.value);
};
root.onclick = (e) => {
  const b = e.target.closest("button,li,tr");
  if (!b) return;
  if (b.tagName === "LI") {
    out(b.textContent);
    if (find(".mdc-button__label"))
      find(".mdc-button__label").textContent = b.textContent + " ▾";
    return;
  }
  if (dialog) {
    if (!b.closest(".mdc-dialog")) dialog.open();
    return;
  }
  if (find("dialog")) {
    if (!b.closest("form")) find("dialog").showModal();
    return;
  }
  if (popup) {
    popup.open = true;
    return;
  }
  if (bar) {
    bar.open();
    return;
  }
  if (find(".mdl-snackbar")) {
    find(".mdl-snackbar").MaterialSnackbar.showSnackbar({
      message: "保存しました",
    });
    return;
  }
  if (n === "Deletable Chip" || n === "Input Chip") {
    b.hidden = true;
    out("削除しました");
    return;
  }
  if (n === "Card" || n === "Outlined Card" || n === "Elevation") {
    const card = b.parentElement;
    card.firstElementChild.textContent =
      i++ % 2 ? "週末の予定" : "土曜日 10:00 京都駅";
    b.textContent = i % 2 ? "閉じる" : "詳細";
    return;
  }
  if (n === "Grid" || n === "Layout Grid") {
    b.style.gridColumn = b.style.gridColumn ? "" : "1 / -1";
    b.style.width = b.style.width ? "" : "100%";
    return;
  }
  if (n === "Badge") b.dataset.badge = Number(b.dataset.badge) + 1;
  else if (n === "Icon Button Toggle" || (n === "Icon Button" && !one))
    b.textContent =
      b.textContent === "favorite" ? "favorite_border" : "favorite";
  else if (n.includes("Chip"))
    b.style.opacity =
      b.style.opacity === ".5" || b.style.opacity === "0.5" ? "1" : ".5";
  else if (n === "Banner")
    find(".mdc-banner").classList.remove("mdc-banner--open");
  else if (n === "Typography")
    b.style.fontWeight = b.style.fontWeight === "700" ? "400" : "700";
  else if (drawer) {
    drawer.open = !drawer.open;
    if (b.closest("aside")) out(b.textContent);
  } else if (n === "Data Table")
    b.style.background = b.style.background ? "" : "#dbdefe";
  else if (!["Tabs", "Switch", "Menu"].includes(n)) out("操作回数 " + ++i);
};
