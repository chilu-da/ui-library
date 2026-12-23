// Each mapping uses a component's documented name and an entry in the common index.
const m1 = [
  [
    "ボタン",
    "Raised Button:Button|Colored Button:Filled Button|Flat Button:Text Button|Icon Button|Floating Action Button|Mini FAB:Floating Action Button",
  ],
  [
    "選択・入力",
    "Checkbox|Radio:Radio Button|Icon Toggle:Toggle Button|Switch|Slider|Textfield:Text Field|Floating Label:Floating Label|Expandable Textfield:Search Field|Multiline Textfield:Textarea",
  ],
  [
    "ナビゲーション",
    "Tabs|Menu:Dropdown Menu|Layout:App Bar|Drawer:Navigation Drawer|Footer:Sticky Footer",
  ],
  [
    "表示",
    "Badge|Chip|Contact Chip:Chip|Deletable Chip:Input Chip|Card|List|Data Table|Grid|Typography:Typography Scale",
  ],
  [
    "フィードバック",
    "Dialog|Snackbar|Toast|Tooltip|Progress:Linear Progress|Indeterminate Progress|Spinner",
  ],
];
const m2 = [
  [
    "ボタン",
    "Raised Button:Button|Contained Button:Filled Button|Text Button|Outlined Button|Icon Button|Icon Button Toggle:Toggle Button|Floating Action Button|Extended FAB|Mini FAB:Floating Action Button",
  ],
  [
    "選択・入力",
    "Checkbox|Radio:Radio Button|Switch|Slider|Discrete Slider|Range Slider|Text Field|Outlined Text Field|Textarea|Select|Form Field|Chip|Filter Chip|Choice Chip|Input Chip",
  ],
  [
    "ナビゲーション",
    "Top App Bar:App Bar|Tabs|Drawer:Navigation Drawer|Menu:Dropdown Menu|Menu Surface:Popup Menu",
  ],
  [
    "表示",
    "Card|Outlined Card|List|Data Table|Layout Grid|Typography:Typography Scale|Elevation",
  ],
  [
    "フィードバック",
    "Dialog|Snackbar|Banner|Tooltip|Linear Progress|Circular Progress|Indeterminate Progress|Ripple:Pressed State",
  ],
];
const m3 = [
  [
    "ボタン",
    "Filled Button:Button|Elevated Button|Filled Tonal Button:Tonal Button|Outlined Button|Text Button|Icon Button|Filled Icon Button:Icon Button|Filled Tonal Icon Button:Icon Button|Outlined Icon Button:Icon Button|FAB:Floating Action Button|Branded FAB:Floating Action Button|Extended FAB|Small FAB:Floating Action Button|Large FAB:Floating Action Button",
  ],
  [
    "入力・選択",
    "Checkbox|Radio:Radio Button|Switch|Slider|Range Slider|Discrete Slider|Filled Select:Select|Outlined Select:Select|Filled Text Field:Text Field|Outlined Text Field|Textarea|Filled Field:Form Field|Outlined Field:Form Field",
  ],
  [
    "チップ",
    "Assist Chip|Filter Chip|Input Chip|Suggestion Chip|Chip Set:Choice Chip",
  ],
  [
    "メニュー・移動",
    "Menu:Dropdown Menu|Menu Item|Sub Menu:Submenu|Select Option:Native Select|Primary Tabs:Tabs|Secondary Tabs:Tabs",
  ],
  [
    "表示・状態",
    "Dialog|Divider|Elevation|Focus Ring|Icon:Iconography|List|List Item|Circular Progress|Linear Progress|Ripple:Pressed State",
  ],
  [
    "組み合わせ例",
    "Button Group|Split Button|FAB Menu|Navigation Rail|Top App Bar:App Bar|Bottom App Bar|Search:Search Field|Carousel|Side Sheet|Bottom Sheet|Snackbar|Tooltip|Date Picker|Time Picker",
  ],
  [
    "Labs",
    "Badge|Elevated Card|Filled Card|Outlined Card|Navigation Bar:Bottom Navigation Bar|Navigation Drawer|Navigation Tab:Tab Bar|Segmented Button|Segmented Button Set:Segmented Control",
  ],
];
export const materials = [
  [
    "m1",
    "Material Design 1",
    "Material Design Lite",
    "https://github.com/google/material-design-lite",
    m1,
  ],
  [
    "m2",
    "Material Design 2",
    "Material Components Web",
    "https://github.com/material-components/material-components-web",
    m2,
  ],
  [
    "material",
    "Material Design 3",
    "Material Web",
    "https://material-web.dev/",
    m3,
  ],
];
export const extra = {
  shadcn:
    "Alert|Aspect Ratio:Aspect Ratio Box|Avatar|Breadcrumb|Button Group|Calendar|Checkbox|Collapsible|Combobox|Command:Command Palette|Context Menu|Date Picker|Dialog|Direction:Text Direction|Dropdown Menu|Empty:Empty State|Field:Form Field|Hover Card|Input Group|Item:List Item|Kbd:Keyboard Shortcut|Label:Label|Menubar:Menu Bar|Native Select|Popover|Radio Group|Scroll Area|Select|Separator|Sheet:Side Sheet|Sidebar|Slider|Sonner:Toast|Spinner|Switch|Table|Tabs|Textarea|Toggle|Toggle Group|Tooltip|Typography:Typography Scale",
  apple:
    "Activity Indicator|Alert Dialog|App Icon|Badge|Button Group|Calendar|Color Picker|Context Menu|Disclosure|Dock|Drag and Drop|File Picker|Gauge|Grid|Group Box|Image|Label|Live Activity|Map View|Menu Bar|Page Control|Panel|Password Input|Picker:Select|Play / Pause Button|Progress Indicator:Linear Progress|Radio Button|Rating|Scroll View:Scroll Area|Search Bar|Segmented Control|Share Sheet|Side Sheet|Sidebar|Slider|Split View|Status Bar|Stepper:Number Stepper|Switch|Tab Bar|Text Field|Time Picker|Toggle Button|Toolbar|Tooltip|Virtual Keyboard|Window|Window Controls|Action Sheet|Control Center|Dynamic Island|Home Screen|Lock Screen|App Library|App Switcher|Navigation Stack|Toolbar|Bottom Sheet|Outline View|File Icon|Wallet:Digital Wallet|Game Controller:Virtual Joystick|Spatial Window|Spatial Panel|Immersive Toolbar|Ornament|Material:Liquid Glass Material",
  fluent:
    "Accordion|Alert|Avatar|Badge|Breadcrumb|Button Group|Calendar|Card|Carousel|Checkbox|Color Picker|Combobox|Data Grid|Date Picker|Dialog|Divider|Drawer|Dropdown:Select|Field:Form Field|Image|Input:Text Field|Label|Link:Link Button|List|Menu:Dropdown Menu|Message Bar:Banner|Nav:Navigation Menu|Overflow:Overflow Menu|Persona:Profile Card|Popover|Progress Bar:Linear Progress|Radio Group|Rating|Search Box:Search Field|Select|Skeleton|Slider|Spin Button|Spinner|Split Button|Switch|Table|Tabs|Tag|Tag Group:Tag Input|Text:Typography Scale|Textarea|Time Picker|Toast|Toggle Button|Toolbar|Tooltip|Tree:Tree View",
  carbon:
    "Accordion|Breadcrumb|Button|Button Group|Checkbox|Code Snippet:Code Block|Combo Box:Combobox|Contained List|Content Switcher:Segmented Control|Copy Button|Data Table|Date Picker|Dropdown:Select|File Uploader:File Upload|Fluid Text Input:Text Field|Form|Icon Button|Inline Loading:Loading Indicator|Link:Link Button|List|Loading:Spinner|Menu:Dropdown Menu|Modal:Dialog|Multi-select|Notification|Number Input|Overflow Menu|Pagination|Popover|Progress Bar:Linear Progress|Progress Indicator:Step Progress|Radio Button|Search:Search Field|Select|Skeleton|Slider|Stack|Tabs|Tag|Text Area:Textarea|Text Input:Text Field|Tile|Time Picker|Toggle:Switch|Tooltip|Tree View|UI Shell:App Bar",
  radix:
    "Alert Dialog|Aspect Ratio:Aspect Ratio Box|Avatar|Checkbox|Collapsible|Context Menu|Dialog|Dropdown Menu|Form|Hover Card|Label|Menubar:Menu Bar|Navigation Menu|Popover|Progress:Linear Progress|Radio Group|Scroll Area|Select|Separator|Slider|Switch|Tabs|Toast|Toggle|Toggle Group|Toolbar|Tooltip",
  ant: "Alert|Anchor:Anchor Navigation|AutoComplete:Autocomplete|Avatar|Badge|Breadcrumb|Button|Calendar|Card|Carousel|Cascader|Checkbox|Collapse:Accordion|Color Picker|Date Picker|Descriptions:Description List|Divider|Drawer|Dropdown:Dropdown Menu|Empty:Empty State|Flex:Stack|Float Button:Floating Action Button|Form|Grid|Image|Input:Text Field|Input Number:Number Input|Layout:Layout Grid|List|Masonry:Masonry Grid|Mentions:Mention Input|Menu:Navigation Menu|Message:Toast|Modal:Dialog|Notification|Pagination|Popconfirm:Confirmation Dialog|Popover|Progress:Linear Progress|QR Code|Radio:Radio Button|Rate:Rating|Result:Confirmation Screen|Segmented:Segmented Control|Select|Skeleton|Slider|Space:Spacer|Spin:Spinner|Splitter:Resizable Panel|Statistic:Statistic Card|Steps:Stepper|Switch|Table|Tabs|Tag|Time Picker|Timeline|Tooltip|Tour:Coach Mark|Transfer:Transfer List|Tree:Tree View|Tree Select|Typography:Typography Scale|Upload:File Upload|Watermark:Text Highlight",
  mui: "Alert|Accordion|App Bar|Autocomplete|Avatar|Backdrop|Badge|Bottom Navigation:Bottom Navigation Bar|Box:Panel|Breadcrumbs:Breadcrumb|Button|Button Group|Card|Checkbox|Chip|Circular Progress|Container:Panel|Data Grid|Date Picker|Dialog|Divider|Drawer|FAB:Floating Action Button|Grid|Icon Button|Image List:Image Gallery|Linear Progress|Link:Link Button|List|Masonry:Masonry Grid|Menu:Dropdown Menu|Modal:Modal Dialog|Pagination|Paper:Surface|Popover|Popper:Popup|Radio Group|Rating|Select|Skeleton|Slider|Snackbar|Speed Dial|Stack|Stepper|Switch|Table|Tabs|Text Field|Textarea Autosize:Textarea|Timeline|Toggle Button|Tooltip|Typography:Typography Scale",
  spectrum:
    "Action Button:Button|Action Group:Button Group|Action Menu|Avatar|Badge|Breadcrumbs:Breadcrumb|Button|Button Group|Calendar|Checkbox|Checkbox Group:Checklist|Color Area:XY Pad|Color Field:Color Picker|Color Slider:Slider|Color Swatch|Color Wheel:Color Picker|ComboBox:Combobox|Date Picker|Date Range Picker|Dialog|Divider|Disclosure|Form|Grid|Icon:Iconography|Image|Inline Alert:Alert|Link:Link Button|ListBox:Selection List|Menu:Dropdown Menu|Meter|Number Field:Number Input|Picker:Select|Progress Bar:Linear Progress|Progress Circle:Circular Progress|Radio Group|Range Slider|Search Field|Slider|Status Light:Status Dot|Switch|TableView:Table|Tabs|Tag Group:Tag Input|Text Area:Textarea|Text Field|Time Field:Time Picker|Toast|Toggle Button|Tooltip|TreeView:Tree View",
};
