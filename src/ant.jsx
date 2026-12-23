import {
  AutoComplete,
  Cascader,
  TreeSelect,
  Tree,
  Mentions,
  Upload,
  Table,
  Steps,
  Descriptions,
  Statistic,
  Carousel,
  Modal,
  Drawer,
  Popconfirm,
  Popover,
  QRCode,
  Spin,
  Timeline,
  Typography,
  Watermark,
  Empty,
  Result,
  Menu,
  Calendar,
  Splitter,
  Flex,
  Space,
  List,
  Breadcrumb,
  Transfer,
  Anchor,
  Image,
  Form,
  Grid,
  Row,
  Col,
} from "antd";
import {
  Button,
  Switch,
  Checkbox,
  Slider,
  Radio,
  Tabs,
  Rate,
  Tag,
  Avatar,
  Badge,
  Divider,
  Select,
  Skeleton,
  Pagination,
  Collapse,
  Alert,
  Progress,
  Input,
  InputNumber,
  Card,
  Tooltip,
  Segmented,
  DatePicker,
  TimePicker,
  ColorPicker,
} from "antd";
import { useState } from "react";
export default function Ant({ x }) {
  const [v, set] = useState(false),
    toggle = () => set(!v);
  switch (x.label) {
    case "AutoComplete":
      return (
        <AutoComplete
          style={{ width: 170 }}
          options={["京都", "大阪"].map((value) => ({ value }))}
          placeholder="行き先"
          filterOption
        />
      );
    case "Cascader":
      return (
        <Cascader
          options={[
            {
              value: "近畿",
              label: "近畿",
              children: [
                { value: "京都", label: "京都" },
                { value: "大阪", label: "大阪" },
              ],
            },
          ]}
        />
      );
    case "TreeSelect":
    case "Tree": {
      const C = x.label === "Tree" ? Tree : TreeSelect;
      return (
        <C
          style={{ minWidth: 160 }}
          treeData={[
            {
              title: "近畿",
              value: "1",
              key: "1",
              children: [
                { title: "大阪", value: "2", key: "2" },
                { title: "京都", value: "3", key: "3" },
              ],
            },
          ]}
        />
      );
    }
    case "Mentions":
      return (
        <Mentions
          placeholder="@名前"
          options={[{ value: "Yuki", label: "Yuki" }]}
        />
      );
    case "Upload":
      return (
        <Upload beforeUpload={() => false}>
          <Button>ファイルを選択</Button>
        </Upload>
      );
    case "Table":
      return (
        <Table
          size="small"
          pagination={false}
          columns={[
            { title: "商品", dataIndex: "item" },
            {
              title: "数量",
              dataIndex: "qty",
              sorter: (a, b) => a.qty - b.qty,
            },
          ]}
          dataSource={[
            { key: "1", item: "ペン", qty: 4 },
            { key: "2", item: "ノート", qty: 2 },
          ]}
        />
      );
    case "Steps":
      return (
        <Steps
          current={+v}
          onChange={set}
          size="small"
          items={[{ title: "入力" }, { title: "確認" }]}
        />
      );
    case "Descriptions":
      return (
        <Descriptions
          items={[{ key: "1", label: "行き先", children: "京都" }]}
        />
      );
    case "Statistic":
      return (
        <button onClick={toggle}>
          <Statistic title="合計" prefix="¥" value={v ? 1200 : 850} />
        </button>
      );
    case "Carousel":
      return (
        <div style={{ width: 190 }}>
          <Carousel arrows>
            {["京都", "大阪", "奈良"].map((t) => (
              <div key={t}>
                <div className="p-9 bg-slate-700 text-white text-center">
                  {t}
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      );
    case "Modal":
      return (
        <>
          <Button onClick={toggle}>開く</Button>
          <Modal
            open={v}
            onCancel={toggle}
            onOk={toggle}
            title="旅行の予定"
            okText="保存"
            cancelText="閉じる"
          >
            <Input placeholder="行き先" />
          </Modal>
        </>
      );
    case "Drawer":
      return (
        <>
          <Button onClick={toggle}>予定を開く</Button>
          <Drawer open={v} onClose={toggle} title="予定">
            京都駅 10時
          </Drawer>
        </>
      );
    case "Popconfirm":
      return (
        <Popconfirm
          title="削除しますか？"
          okText="削除"
          cancelText="キャンセル"
          onConfirm={toggle}
        >
          <Button>{v ? "削除済み" : "削除"}</Button>
        </Popconfirm>
      );
    case "Popover":
      return (
        <Popover content="京都駅 10時" trigger="click">
          <Button>予定</Button>
        </Popover>
      );
    case "QR Code":
      return (
        <button onClick={toggle}>
          <QRCode value={v ? "京都" : "大阪"} />
        </button>
      );
    case "Spin":
      return <Spin />;
    case "Timeline":
      return <Timeline items={[{ children: "受付" }, { children: "発送" }]} />;
    case "Typography":
      return <Typography.Text editable>旅行の予定</Typography.Text>;
    case "Watermark":
      return (
        <Watermark content="Library">
          <div className="h-28 w-52 bg-white" />
        </Watermark>
      );
    case "Empty":
      return <Empty description="予定なし" />;
    case "Result":
      return <Result status="success" title="保存しました" />;
    case "Menu":
      return (
        <Menu items={["受信", "送信"].map((key) => ({ key, label: key }))} />
      );
    case "Calendar":
      return (
        <div className="w-72">
          <Calendar fullscreen={false} />
        </div>
      );
    case "Splitter":
      return (
        <Splitter style={{ width: 220, height: 90 }}>
          <Splitter.Panel>左</Splitter.Panel>
          <Splitter.Panel>右</Splitter.Panel>
        </Splitter>
      );
    case "Space":
    case "Flex": {
      const C = x.label === "Space" ? Space : Flex;
      return (
        <C size={v ? 24 : 8} gap={v ? 24 : 8}>
          <Button onClick={toggle}>A</Button>
          <Button onClick={toggle}>B</Button>
        </C>
      );
    }
    case "List":
      return (
        <List
          bordered
          dataSource={["京都", "大阪"]}
          renderItem={(t) => (
            <List.Item>
              <Button type="link" onClick={() => set(t)}>
                {t}
                {v === t ? " ✓" : ""}
              </Button>
            </List.Item>
          )}
        />
      );
    case "Breadcrumb":
      return (
        <Breadcrumb
          items={[
            { title: <button onClick={toggle}>Files</button> },
            ...(v ? [] : [{ title: "Photos" }]),
          ]}
        />
      );
    case "Image":
      return <Image width={170} src="glass.svg" alt="風景" />;
    case "Grid":
      return (
        <Row style={{ width: 208 }}>
          <Col span={v ? 16 : 12}>
            <Button onClick={toggle} block>
              A
            </Button>
          </Col>
          <Col flex="auto">B</Col>
        </Row>
      );
    case "Form":
      return (
        <Form onFinish={toggle}>
          <Form.Item
            name="place"
            rules={[{ required: true, message: "行き先を入力してください" }]}
          >
            <Input placeholder="行き先" />
          </Form.Item>
          <Button htmlType="submit">{v ? "保存済み" : "保存"}</Button>
        </Form>
      );
  }
  switch (x.name) {
    case "Button":
      return (
        <Button type="primary" onClick={toggle}>
          {v ? "保存済み" : "保存"}
        </Button>
      );
    case "Switch":
      return <Switch defaultChecked />;
    case "Checkbox":
      return <Checkbox defaultChecked>通知</Checkbox>;
    case "Slider":
      return <Slider style={{ width: 145 }} defaultValue={56} />;
    case "Radio Button":
    case "Radio Group":
      return <Radio.Group options={["Day", "Week"]} defaultValue="Day" />;
    case "Text Field":
      return <Input placeholder="Name" />;
    case "Textarea":
      return <Input.TextArea />;
    case "Tabs":
      return (
        <Tabs items={["Day", "Week"].map((key) => ({ key, label: key }))} />
      );
    case "Segmented Control":
      return <Segmented options={["Day", "Week"]} />;
    case "Rating":
      return <Rate defaultValue={3} />;
    case "Select":
      return (
        <Select
          defaultValue="Day"
          options={["Day", "Week"].map((value) => ({ value }))}
        />
      );
    case "Tag":
      return (
        <Tag.CheckableTag checked={v} onChange={set}>
          旅行
        </Tag.CheckableTag>
      );
    case "Avatar":
      return (
        <button onClick={toggle}>
          <Avatar>{v ? "A" : "B"}</Avatar>
        </button>
      );
    case "Badge":
      return (
        <Badge count={v ? 1 : 3}>
          <Button onClick={toggle}>受信</Button>
        </Badge>
      );
    case "Number Input":
      return <InputNumber defaultValue={5} />;
    case "Date Picker":
      return <DatePicker />;
    case "Time Picker":
      return <TimePicker />;
    case "Color Picker":
      return <ColorPicker defaultValue="#2452ad" />;
    case "Pagination":
      return <Pagination size="small" total={30} />;
    case "Accordion":
      return (
        <Collapse
          items={[{ key: 1, label: "営業時間", children: "10:00 — 18:00" }]}
        />
      );
    case "Card":
      return (
        <Card size="small" title="予定">
          <Button onClick={toggle}>{v ? "京都駅" : "詳細"}</Button>
        </Card>
      );
    case "Alert":
      return <Alert type="success" message="保存しました" closable />;
    case "Skeleton":
      return <Skeleton.Input active />;
    case "Divider":
      return <Divider>今日</Divider>;
    case "Tooltip":
      return (
        <Tooltip title="追加">
          <Button>+</Button>
        </Tooltip>
      );
    default:
      return <Progress percent={60} />;
  }
}
