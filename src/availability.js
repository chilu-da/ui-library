const native = {
  mui: "Button Switch Checkbox Slider Radio Tabs Rating Chip Avatar Badge Divider Select Skeleton Pagination Accordion Alert ToggleButton LinearProgress CircularProgress TextField IconButton Card Tooltip",
  ant: "Button Switch Checkbox Slider Radio Tabs Rate Tag Avatar Badge Divider Select Skeleton Pagination Collapse Alert Progress Input InputNumber Card Tooltip Segmented DatePicker TimePicker ColorPicker",
  fluent:
    "Button Switch Checkbox Slider RadioGroup TabList Badge Avatar Divider Select Skeleton Spinner ProgressBar Input Textarea ToggleButton Card",
  carbon:
    "Button Toggle Checkbox Slider RadioButtonGroup Tag TextInput TextArea InlineLoading ProgressBar Select",
  spectrum:
    "Button Switch Checkbox Slider RadioGroup TextField TextArea ProgressBar ProgressCircle NumberField SearchField",
  shadcn:
    "Button Switch Checkbox Slider RadioGroup Tabs Input Textarea Toggle Badge Avatar Card Dialog Popover Separator Progress ScrollArea Skeleton Tooltip Accordion Table ToggleGroup Label",
  radix:
    "Switch Checkbox Slider RadioGroup Tabs Toggle Avatar Dialog Popover Separator Progress ScrollArea Tooltip Accordion ToggleGroup Label",
};
export function hasNative(x) {
  if (
    x.book === "spectrum" &&
    "ComboBox|Picker|Action Group|ListBox|Action Button|Tooltip|Status Light|Badge|Calendar|Checkbox Group|Date Picker|Date Range Picker|Divider|Image|Link|Meter|Range Slider|Time Field|Toggle Button|Action Menu|Menu|Tabs"
      .split("|")
      .includes(x.label)
  )
    return true;
  if (
    x.book === "carbon" &&
    "Accordion|Breadcrumb|Content Switcher|Number Input|Search|Date Picker|Inline Loading|Notification|Modal|Button Group|Code Snippet|Combo Box|Multiselect|File Uploader|Link|Skeleton|Tile|Time Picker|Tabs|Overflow Menu|Stack"
      .split("|")
      .includes(x.label)
  )
    return true;
  if (
    x.book === "fluent" &&
    "Breadcrumb|Link|Toolbar|Menu|Combobox|Field|Rating|Spin Button|Message Bar|Tooltip|Popover|Dialog|Accordion|Image|Label|Search Box|Table|Tag|Text|Info Label|Avatar Group"
      .split("|")
      .includes(x.label)
  )
    return true;
  if (
    x.book === "mui" &&
    "Button Group|FAB|Autocomplete|Drawer|App Bar|Bottom Navigation|Breadcrumbs|Stepper|Dialog|Snackbar|Backdrop|Box|Paper|Link|List|Modal|Stack|Grid|Table|Typography|Menu|Popover|Popper|Image List"
      .split("|")
      .includes(x.label)
  )
    return true;
  if (
    x.book === "ant" &&
    "AutoComplete|Cascader|TreeSelect|Tree|Mentions|Upload|Table|Steps|Descriptions|Statistic|Carousel|Modal|Drawer|Popconfirm|Popover|QR Code|Spin|Timeline|Typography|Watermark|Empty|Result|Menu|Calendar|Splitter|Space|Flex|List|Breadcrumb|Image|Grid|Form"
      .split("|")
      .includes(x.label)
  )
    return true;
  if (usesPrimitive(x)) return true;
  if (["m1", "m2", "material", "glass"].includes(x.book)) return true;
  const component = {
    Button: "Button",
    Switch: "Switch",
    Toggle: "Toggle",
    Checkbox: "Checkbox",
    Slider: "Slider",
    "Radio Button": "RadioGroup",
    "Radio Group": "RadioGroup",
    Tabs: "Tabs",
    Rating: "Rating",
    Chip: "Chip",
    Tag: "Tag",
    Avatar: "Avatar",
    Badge: "Badge",
    Divider: "Separator",
    Separator: "Separator",
    Select: "Select",
    Skeleton: "Skeleton",
    Pagination: "Pagination",
    Accordion: "Accordion",
    Alert: "Alert",
    "Toggle Button": "Toggle",
    "Linear Progress": "Progress",
    "Circular Progress": "CircularProgress",
    "Text Field": "Input",
    Textarea: "Textarea",
    "Icon Button": "IconButton",
    Card: "Card",
    Tooltip: "Tooltip",
    "Number Input": "NumberField",
    "Search Field": "SearchField",
    Spinner: "Spinner",
    "Segmented Control": "Segmented",
    "Date Picker": "DatePicker",
    "Time Picker": "TimePicker",
    "Color Picker": "ColorPicker",
    Dialog: "Dialog",
    Popover: "Popover",
    "Scroll Area": "ScrollArea",
    Table: "Table",
    "Toggle Group": "ToggleGroup",
    Label: "Label",
  }[x.name];
  const mapped = {
    mui: {
      RadioGroup: "Radio",
      Input: "TextField",
      Toggle: "ToggleButton",
      Separator: "Divider",
      Progress: "LinearProgress",
      Textarea: "TextField",
    },
    ant: {
      RadioGroup: "Radio",
      Rating: "Rate",
      Accordion: "Collapse",
      Separator: "Divider",
      Textarea: "Input",
      NumberField: "InputNumber",
    },
    carbon: {
      Switch: "Toggle",
      Input: "TextInput",
      Textarea: "TextArea",
      Spinner: "InlineLoading",
      Progress: "ProgressBar",
      RadioGroup: "RadioButtonGroup",
    },
    spectrum: {
      Input: "TextField",
      Textarea: "TextArea",
      Progress: "ProgressBar",
      CircularProgress: "ProgressCircle",
    },
    fluent: {
      Tabs: "TabList",
      Progress: "ProgressBar",
      Toggle: "ToggleButton",
      Separator: "Divider",
    },
  };
  return !!native[x.book]
    ?.split(" ")
    .includes(mapped[x.book]?.[component] || component);
}
export const usesPrimitive = (x) =>
  ["shadcn", "radix"].includes(x.book) &&
  "Select|Dropdown Menu|Context Menu|Hover Card|Alert Dialog|Alert|Sheet|Collapsible|Aspect Ratio|Menubar|Navigation Menu|Breadcrumb|Pagination"
    .split("|")
    .includes(x.label);
