import {
  Accordion,
  AccordionItem,
  Breadcrumb,
  BreadcrumbItem,
  ContentSwitcher,
  Switch,
  NumberInput,
  Search,
  DatePicker,
  DatePickerInput,
  InlineNotification,
  Modal,
  ButtonSet,
  CodeSnippet,
  ComboBox,
  FileUploader,
  Link,
  Pagination,
  SkeletonText,
  Stack,
  Tile,
  TimePicker,
  Tabs,
  Tab,
  TabList,
  TabPanels,
  TabPanel,
  MultiSelect,
  OverflowMenu,
  OverflowMenuItem,
} from "@carbon/react";
import {
  Button,
  Toggle,
  Checkbox,
  Slider,
  RadioButtonGroup,
  RadioButton,
  Tag,
  TextInput,
  TextArea,
  InlineLoading,
  ProgressBar,
  Select,
  SelectItem,
} from "@carbon/react";
import { useId, useState } from "react";
export default function Carbon({ x }) {
  const id = useId(),
    [v, set] = useState(false);
  const demo = () => {
    switch (x.label) {
      case "Accordion":
        return (
          <Accordion>
            <AccordionItem title="予定">京都駅 10時</AccordionItem>
          </Accordion>
        );
      case "Breadcrumb":
        return (
          <Breadcrumb>
            <BreadcrumbItem>
              <button onClick={() => set(!v)}>Home</button>
            </BreadcrumbItem>
            {!v && <BreadcrumbItem>Files</BreadcrumbItem>}
          </Breadcrumb>
        );
      case "Content Switcher":
        return (
          <ContentSwitcher>
            <Switch name="day" text="Day" />
            <Switch name="week" text="Week" />
          </ContentSwitcher>
        );
      case "Number Input":
        return <NumberInput id={id} label="数量" value={2} />;
      case "Search":
        return <Search id={id} labelText="検索" />;
      case "Date Picker":
        return (
          <DatePicker datePickerType="single">
            <DatePickerInput
              id={id}
              labelText="日付"
              placeholder="mm/dd/yyyy"
            />
          </DatePicker>
        );
      case "Inline Loading":
        return <InlineLoading description="読み込み中" />;
      case "Notification":
        return <InlineNotification title="保存しました" kind="success" />;
      case "Modal":
        return (
          <>
            <Button onClick={() => set(true)}>開く</Button>
            <Modal
              open={v}
              onRequestClose={() => set(false)}
              passiveModal
              modalHeading="予定"
            >
              京都駅 10時
            </Modal>
          </>
        );
      case "Button Group":
        return (
          <ButtonSet>
            <Button kind="secondary" onClick={() => set(false)}>
              戻す
            </Button>
            <Button onClick={() => set(true)}>{v ? "保存済み" : "保存"}</Button>
          </ButtonSet>
        );
      case "Code Snippet":
        return <CodeSnippet type="single">npm run build</CodeSnippet>;
      case "Combo Box":
      case "Multiselect": {
        const C = x.label === "Combo Box" ? ComboBox : MultiSelect;
        return (
          <C
            id={id}
            label="行き先"
            titleText="行き先"
            items={["京都", "大阪"]}
          />
        );
      }
      case "File Uploader":
        return <FileUploader buttonLabel="ファイルを選択" />;
      case "Link":
        return <Link onClick={() => set(!v)}>{v ? "閉じる" : "詳細"}</Link>;
      case "Skeleton":
        return <SkeletonText width="145px" />;
      case "Tile":
        return (
          <Tile onClick={() => set(!v)}>{v ? "京都駅 10時" : "予定"}</Tile>
        );
      case "Time Picker":
        return <TimePicker id={id} labelText="時刻" />;
      case "Tabs":
        return (
          <Tabs>
            <TabList aria-label="期間">
              <Tab>Day</Tab>
              <Tab>Week</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>今日</TabPanel>
              <TabPanel>今週</TabPanel>
            </TabPanels>
          </Tabs>
        );
      case "Overflow Menu":
        return (
          <OverflowMenu>
            <OverflowMenuItem itemText="保存" onClick={() => set(!v)} />
            <OverflowMenuItem itemText="閉じる" />
          </OverflowMenu>
        );
      case "Stack":
        return (
          <Stack gap={v ? 4 : 2}>
            <Button onClick={() => set(!v)}>A</Button>
            <Button onClick={() => set(!v)}>B</Button>
          </Stack>
        );
    }
    switch (x.name) {
      case "Button":
        return (
          <Button onClick={() => set(!v)}>{v ? "保存済み" : "保存"}</Button>
        );
      case "Switch":
      case "Toggle":
        return <Toggle id={id} defaultToggled labelText="通知" />;
      case "Checkbox":
        return <Checkbox id={id} defaultChecked labelText="通知" />;
      case "Slider":
        return <Slider id={id} min={0} max={100} value={58} hideTextInput />;
      case "Radio Button":
      case "Radio Group":
        return (
          <RadioButtonGroup name={id} defaultSelected="d">
            <RadioButton value="d" labelText="Day" />
            <RadioButton value="w" labelText="Week" />
          </RadioButtonGroup>
        );
      case "Tag":
        return <Tag type="blue">旅行</Tag>;
      case "Text Field":
        return <TextInput id={id} labelText="Name" />;
      case "Textarea":
        return <TextArea id={id} labelText="メモ" />;
      case "Spinner":
        return <InlineLoading description="読込中" />;
      case "Select":
        return (
          <Select id={id} labelText="期間">
            <SelectItem value="d" text="Day" />
            <SelectItem value="w" text="Week" />
          </Select>
        );
      default:
        return <ProgressBar value={58} label="進捗" />;
    }
  };
  return <div className="carbon-scope">{demo()}</div>;
}
document.head.append(
  Object.assign(document.createElement("link"), {
    rel: "stylesheet",
    href: "carbon.css",
  }),
);
