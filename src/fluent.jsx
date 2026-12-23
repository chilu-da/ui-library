import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbButton,
  Link,
  Toolbar,
  ToolbarButton,
  Menu,
  MenuTrigger,
  MenuList,
  MenuItem,
  MenuPopover,
  Combobox,
  Option,
  Field,
  Rating,
  SpinButton,
  MessageBar,
  MessageBarBody,
  Tooltip,
  Popover,
  PopoverTrigger,
  PopoverSurface,
  Dialog,
  DialogTrigger,
  DialogSurface,
  DialogTitle,
  DialogBody,
  DialogActions,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
  Image,
  Label,
  SearchBox,
  Table,
  TableBody,
  TableRow,
  TableCell,
  Tag,
  Text,
  InfoLabel,
  AvatarGroup,
  AvatarGroupItem,
} from "@fluentui/react-components";
import {
  FluentProvider,
  webLightTheme,
  Button,
  Switch,
  Checkbox,
  Slider,
  RadioGroup,
  Radio,
  TabList,
  Tab,
  Badge,
  Avatar,
  Divider,
  Select,
  Skeleton,
  SkeletonItem,
  Spinner,
  ProgressBar,
  Input,
  Textarea,
  ToggleButton,
  Card,
} from "@fluentui/react-components";
import { useState } from "react";
export default function Fluent({ x }) {
  const [v, set] = useState(false);
  const render = () => {
    switch (x.label) {
      case "Breadcrumb":
        return (
          <Breadcrumb>
            <BreadcrumbItem>
              <BreadcrumbButton onClick={() => set(!v)}>Home</BreadcrumbButton>
            </BreadcrumbItem>
            {!v && <BreadcrumbItem>Files</BreadcrumbItem>}
          </Breadcrumb>
        );
      case "Link":
        return <Link onClick={() => set(!v)}>{v ? "閉じる" : "詳細"}</Link>;
      case "Toolbar":
        return (
          <Toolbar>
            <ToolbarButton onClick={() => set(!v)}>
              {v ? "保存済み" : "保存"}
            </ToolbarButton>
            <ToolbarButton onClick={() => set(false)}>元に戻す</ToolbarButton>
          </Toolbar>
        );
      case "Menu":
        return (
          <Menu>
            <MenuTrigger>
              <Button>{v || "操作"}</Button>
            </MenuTrigger>
            <MenuPopover>
              <MenuList>
                {["保存", "コピー"].map((t) => (
                  <MenuItem key={t} onClick={() => set(t)}>
                    {t}
                  </MenuItem>
                ))}
              </MenuList>
            </MenuPopover>
          </Menu>
        );
      case "Combobox":
        return (
          <Combobox placeholder="行き先">
            {["京都", "大阪"].map((t) => (
              <Option key={t}>{t}</Option>
            ))}
          </Combobox>
        );
      case "Field":
        return (
          <Field label="行き先">
            <Input />
          </Field>
        );
      case "Rating":
        return <Rating defaultValue={3} />;
      case "Spin Button":
        return <SpinButton defaultValue={2} />;
      case "Message Bar":
        return (
          <MessageBar>
            <MessageBarBody>保存しました</MessageBarBody>
          </MessageBar>
        );
      case "Tooltip":
        return (
          <Tooltip content="追加" relationship="label">
            <Button>+</Button>
          </Tooltip>
        );
      case "Popover":
        return (
          <Popover>
            <PopoverTrigger>
              <Button>予定</Button>
            </PopoverTrigger>
            <PopoverSurface>京都駅 10時</PopoverSurface>
          </Popover>
        );
      case "Dialog":
        return (
          <Dialog>
            <DialogTrigger>
              <Button>開く</Button>
            </DialogTrigger>
            <DialogSurface>
              <DialogBody>
                <DialogTitle>予定</DialogTitle>
                <DialogActions>
                  <DialogTrigger action="close">
                    <Button>閉じる</Button>
                  </DialogTrigger>
                </DialogActions>
              </DialogBody>
            </DialogSurface>
          </Dialog>
        );
      case "Accordion":
        return (
          <Accordion collapsible>
            <AccordionItem value="1">
              <AccordionHeader>予定</AccordionHeader>
              <AccordionPanel>京都駅 10時</AccordionPanel>
            </AccordionItem>
          </Accordion>
        );
      case "Image":
        return (
          <Image
            src="glass.svg"
            alt="風景"
            width={160}
            shape={v ? "circular" : "rounded"}
            onClick={() => set(!v)}
          />
        );
      case "Label":
        return (
          <Label>
            行き先
            <Input />
          </Label>
        );
      case "Search Box":
        return <SearchBox placeholder="検索" />;
      case "Table":
        return (
          <Table>
            <TableBody>
              {["京都", "大阪"].map((t) => (
                <TableRow key={t} onClick={() => set(t)}>
                  <TableCell>{t}</TableCell>
                  <TableCell>{v === t ? "✓" : ""}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );
      case "Tag":
        return (
          <Tag dismissible onDismiss={() => set(!v)}>
            {v ? "大阪" : "京都"}
          </Tag>
        );
      case "Text":
        return (
          <Text size={v ? 600 : 400} onClick={() => set(!v)}>
            Library
          </Text>
        );
      case "Info Label":
        return <InfoLabel info="駅名を入力">行き先</InfoLabel>;
      case "Avatar Group":
        return (
          <AvatarGroup>
            {["Yuki", "Aki"].map((name) => (
              <AvatarGroupItem key={name} name={name} />
            ))}
          </AvatarGroup>
        );
    }
    switch (x.name) {
      case "Button":
        return (
          <Button appearance="primary" onClick={() => set(!v)}>
            {v ? "保存済み" : "保存"}
          </Button>
        );
      case "Switch":
        return <Switch defaultChecked />;
      case "Checkbox":
        return <Checkbox defaultChecked label="通知" />;
      case "Slider":
        return <Slider defaultValue={58} />;
      case "Radio Button":
      case "Radio Group":
        return (
          <RadioGroup layout="horizontal" defaultValue="d">
            <Radio value="d" label="Day" />
            <Radio value="w" label="Week" />
          </RadioGroup>
        );
      case "Text Field":
        return <Input placeholder="Name" />;
      case "Textarea":
        return <Textarea />;
      case "Select":
        return (
          <Select>
            <option>Day</option>
            <option>Week</option>
          </Select>
        );
      case "Tabs":
        return (
          <TabList defaultSelectedValue="day">
            <Tab value="day">Day</Tab>
            <Tab value="week">Week</Tab>
          </TabList>
        );
      case "Toggle":
      case "Toggle Button":
        return <ToggleButton>B</ToggleButton>;
      case "Spinner":
        return <Spinner />;
      case "Badge":
        return <Badge>3</Badge>;
      case "Avatar":
        return <Avatar name="Yuki A" />;
      case "Divider":
        return <Divider>今日</Divider>;
      case "Card":
        return <Card onClick={() => set(!v)}>{v ? "10:00" : "予定"}</Card>;
      case "Skeleton":
        return (
          <Skeleton>
            <SkeletonItem size={24} />
          </Skeleton>
        );
      default:
        return <ProgressBar value={0.6} />;
    }
  };
  return (
    <FluentProvider
      theme={webLightTheme}
      style={{
        background: "transparent",
        width: "fit-content",
        minWidth: 125,
        textAlign: "center",
      }}
    >
      {render()}
    </FluentProvider>
  );
}
