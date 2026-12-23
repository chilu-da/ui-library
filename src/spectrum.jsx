import {
  ComboBox,
  Item,
  Picker,
  ActionGroup,
  ActionButton,
  Tooltip,
  TooltipTrigger,
  Avatar,
  StatusLight,
  Badge,
  Calendar,
  CheckboxGroup,
  DatePicker,
  DateRangePicker,
  Divider,
  Image,
  Link,
  ListBox,
  Meter,
  RangeSlider,
  TimeField,
  ToggleButton,
  MenuTrigger,
  Menu,
  ColorArea,
  ColorSwatch,
  Tabs,
  TabList,
  TabPanels,
} from "@adobe/react-spectrum";
import {
  Provider,
  defaultTheme,
  Button,
  Switch,
  Checkbox,
  Slider,
  RadioGroup,
  Radio,
  TextField,
  TextArea,
  ProgressBar,
  ProgressCircle,
  NumberField,
  SearchField,
} from "@adobe/react-spectrum";
import { useState } from "react";
export default function Spectrum({ x }) {
  const [v, set] = useState(false);
  const render = () => {
    switch (x.label) {
      case "ComboBox":
      case "Picker":
      case "Action Group":
      case "ListBox": {
        const C = {
          ComboBox: ComboBox,
          Picker: Picker,
          "Action Group": ActionGroup,
          ListBox: ListBox,
        }[x.label];
        return (
          <C aria-label="行き先" selectionMode="single">
            {["京都", "大阪"].map((t) => (
              <Item key={t}>{t}</Item>
            ))}
          </C>
        );
      }
      case "Action Button":
        return (
          <ActionButton onPress={() => set(!v)}>
            {v ? "保存済み" : "保存"}
          </ActionButton>
        );
      case "Tooltip":
        return (
          <TooltipTrigger>
            <ActionButton>+</ActionButton>
            <Tooltip>追加</Tooltip>
          </TooltipTrigger>
        );
      case "Status Light":
        return <StatusLight variant="positive">接続中</StatusLight>;
      case "Badge":
        return <Badge variant="info">3</Badge>;
      case "Calendar":
        return <Calendar aria-label="日付" />;
      case "Checkbox Group":
        return (
          <CheckboxGroup label="通知">
            <Checkbox value="mail">メール</Checkbox>
            <Checkbox value="app">アプリ</Checkbox>
          </CheckboxGroup>
        );
      case "Date Picker":
        return <DatePicker label="日付" />;
      case "Date Range Picker":
        return <DateRangePicker label="期間" />;
      case "Divider":
        return <Divider size="M" width="150px" />;
      case "Image":
        return <Image src="glass.svg" alt="風景" width={150} />;
      case "Link":
        return <Link onPress={() => set(!v)}>{v ? "閉じる" : "詳細"}</Link>;
      case "Meter":
        return <Meter label="容量" value={64} />;
      case "Range Slider":
        return (
          <RangeSlider label="範囲" defaultValue={{ start: 20, end: 65 }} />
        );
      case "Time Field":
        return <TimeField label="時刻" />;
      case "Toggle Button":
        return <ToggleButton>太字</ToggleButton>;
      case "Action Menu":
      case "Menu":
        return (
          <MenuTrigger>
            <ActionButton>{v || "操作"}</ActionButton>
            <Menu onAction={set}>
              <Item key="保存">保存</Item>
              <Item key="コピー">コピー</Item>
            </Menu>
          </MenuTrigger>
        );
      case "Tabs":
        return (
          <Tabs aria-label="期間">
            <TabList>
              <Item key="d">Day</Item>
              <Item key="w">Week</Item>
            </TabList>
            <TabPanels>
              <Item key="d">今日</Item>
              <Item key="w">今週</Item>
            </TabPanels>
          </Tabs>
        );
    }
    switch (x.name) {
      case "Button":
        return (
          <Button variant="accent" onPress={() => set(!v)}>
            {v ? "保存済み" : "保存"}
          </Button>
        );
      case "Switch":
        return <Switch aria-label="通知" defaultSelected />;
      case "Checkbox":
        return <Checkbox defaultSelected>通知</Checkbox>;
      case "Slider":
        return <Slider label="音量" defaultValue={55} />;
      case "Radio Button":
      case "Radio Group":
        return (
          <RadioGroup
            aria-label="期間"
            orientation="horizontal"
            defaultValue="a"
          >
            <Radio value="a">Day</Radio>
            <Radio value="b">Week</Radio>
          </RadioGroup>
        );
      case "Text Field":
        return <TextField label="Name" />;
      case "Textarea":
        return <TextArea label="メモ" />;
      case "Search Field":
        return <SearchField aria-label="検索" />;
      case "Number Input":
        return <NumberField aria-label="数量" defaultValue={2} />;
      case "Circular Progress":
        return <ProgressCircle aria-label="進捗" value={65} />;
      default:
        return <ProgressBar label="進捗" value={65} />;
    }
  };
  return (
    <Provider theme={defaultTheme} colorScheme="light" background="transparent">
      {render()}
    </Provider>
  );
}
document.head.append(
  Object.assign(document.createElement("link"), {
    rel: "stylesheet",
    href: "app.css",
  }),
);
