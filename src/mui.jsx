import {
  ButtonGroup,
  Fab,
  Autocomplete,
  Drawer,
  AppBar,
  Toolbar,
  BottomNavigation,
  BottomNavigationAction,
  Breadcrumbs,
  Stepper,
  Step,
  StepButton,
  Dialog,
  DialogTitle,
  DialogActions,
  Snackbar,
  Backdrop,
  Box,
  Grid,
  Link,
  List,
  ListItemButton,
  Modal,
  Paper,
  Stack,
  Table,
  TableBody,
  TableRow,
  TableCell,
  Typography,
  Popover,
  Menu,
  Popper,
  ImageList,
  ImageListItem,
} from "@mui/material";
import { useState } from "react";
import {
  Button,
  Switch,
  Checkbox,
  Slider,
  Radio,
  RadioGroup,
  Tabs,
  Tab,
  Rating,
  Chip,
  Avatar,
  Badge,
  Divider,
  Select,
  MenuItem,
  Skeleton,
  Pagination,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
  ToggleButton,
  LinearProgress,
  CircularProgress,
  TextField,
  IconButton,
  Card,
  Tooltip,
} from "@mui/material";
import { Plus, ChevronDown } from "lucide-react";
export default function Mui({ x }) {
  const [v, set] = useState(0),
    toggle = () => set(v ? 0 : 1);
  switch (x.label) {
    case "Button Group":
      return (
        <ButtonGroup>
          {["Day", "Week"].map((t, i) => (
            <Button
              key={t}
              onClick={() => set(i)}
              variant={v === i ? "contained" : "outlined"}
            >
              {t}
            </Button>
          ))}
        </ButtonGroup>
      );
    case "FAB":
      return (
        <Fab color="primary" onClick={toggle}>
          {v ? "✓" : <Plus />}
        </Fab>
      );
    case "Autocomplete":
      return (
        <Autocomplete
          sx={{ width: 180 }}
          options={["京都", "大阪", "奈良"]}
          renderInput={(params) => <TextField {...params} label="行き先" />}
        />
      );
    case "Drawer":
      return (
        <>
          <Button onClick={toggle}>開く</Button>
          <Drawer open={!!v} onClose={toggle}>
            <Button sx={{ m: 4 }} onClick={toggle}>
              閉じる
            </Button>
          </Drawer>
        </>
      );
    case "App Bar":
      return (
        <AppBar position="static">
          <Toolbar>
            <Button color="inherit" onClick={toggle}>
              {v ? "受信" : "送信"}
            </Button>
          </Toolbar>
        </AppBar>
      );
    case "Bottom Navigation":
      return (
        <BottomNavigation value={v} onChange={(_, i) => set(i)} showLabels>
          {["Home", "Files"].map((t) => (
            <BottomNavigationAction key={t} label={t} />
          ))}
        </BottomNavigation>
      );
    case "Breadcrumbs":
      return (
        <Breadcrumbs>
          <Link component="button" onClick={toggle}>
            Home
          </Link>
          {!v && <Typography>Files</Typography>}
        </Breadcrumbs>
      );
    case "Stepper":
      return (
        <Stepper nonLinear activeStep={v}>
          {["入力", "確認"].map((t, i) => (
            <Step key={t}>
              <StepButton onClick={() => set(i)}>{t}</StepButton>
            </Step>
          ))}
        </Stepper>
      );
    case "Dialog":
      return (
        <>
          <Button onClick={toggle}>開く</Button>
          <Dialog open={!!v} onClose={toggle}>
            <DialogTitle>旅行の予定</DialogTitle>
            <DialogActions>
              <Button onClick={toggle}>閉じる</Button>
            </DialogActions>
          </Dialog>
        </>
      );
    case "Snackbar":
      return (
        <>
          <Button onClick={toggle}>保存</Button>
          <Snackbar
            open={!!v}
            message="保存しました"
            onClose={toggle}
            autoHideDuration={2400}
          />
        </>
      );
    case "Backdrop":
      return (
        <>
          <Button onClick={toggle}>表示</Button>
          <Backdrop open={!!v} sx={{ zIndex: 2 }} onClick={toggle}>
            <Button sx={{ color: "white" }} onClick={toggle}>
              閉じる
            </Button>
          </Backdrop>
        </>
      );
    case "Box":
    case "Paper": {
      const C = x.label === "Box" ? Box : Paper;
      return (
        <C
          component="button"
          sx={{ p: v ? 4 : 2, bgcolor: "white" }}
          onClick={toggle}
        >
          予定
        </C>
      );
    }
    case "Link":
      return (
        <Link component="button" onClick={toggle}>
          {v ? "閉じる" : "詳細"}
        </Link>
      );
    case "List":
      return (
        <List>
          {["京都", "奈良"].map((t, i) => (
            <ListItemButton key={t} selected={i === v} onClick={() => set(i)}>
              {t}
            </ListItemButton>
          ))}
        </List>
      );
    case "Modal":
      return (
        <>
          <Button onClick={toggle}>開く</Button>
          <Modal open={!!v} onClose={toggle}>
            <Paper sx={{ p: 4, m: "20vh auto", maxWidth: 250 }}>
              予定<Button onClick={toggle}>閉じる</Button>
            </Paper>
          </Modal>
        </>
      );
    case "Stack":
    case "Grid": {
      const C = x.label === "Stack" ? Stack : Grid;
      return (
        <C
          direction={v ? "column" : "row"}
          container={x.label === "Grid" ? true : undefined}
          spacing={1}
        >
          <Button onClick={toggle}>A</Button>
          <Button onClick={toggle}>B</Button>
        </C>
      );
    }
    case "Table":
      return (
        <Table size="small">
          <TableBody>
            {["京都", "大阪"].map((t, i) => (
              <TableRow key={t} selected={v === i} onClick={() => set(i)}>
                <TableCell>{t}</TableCell>
                <TableCell>{i + 1}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      );
    case "Typography":
      return (
        <Typography
          component="button"
          variant={v ? "h5" : "body1"}
          onClick={toggle}
        >
          Library
        </Typography>
      );
    case "Menu":
    case "Popover":
    case "Popper": {
      const C =
        x.label === "Menu" ? Menu : x.label === "Popover" ? Popover : Popper;
      return (
        <>
          <Button onClick={(e) => set(e.currentTarget)}>表示</Button>
          <C open={!!v} anchorEl={v || null} onClose={() => set(0)}>
            <MenuItem onClick={() => set(0)}>閉じる</MenuItem>
          </C>
        </>
      );
    }
    case "Image List":
      return (
        <ImageList cols={v ? 1 : 2} sx={{ width: 192, height: 120 }}>
          {[0, 1].map((i) => (
            <ImageListItem key={i} onClick={toggle}>
              <img src="glass.svg" alt="風景" />
            </ImageListItem>
          ))}
        </ImageList>
      );
  }
  switch (x.name) {
    case "Button":
      return (
        <Button variant="contained" onClick={toggle}>
          {v ? "保存済み" : "保存"}
        </Button>
      );
    case "Icon Button":
      return (
        <IconButton aria-label="追加" onClick={toggle}>
          <Plus />
          {v || ""}
        </IconButton>
      );
    case "Switch":
      return <Switch defaultChecked inputProps={{ "aria-label": "通知" }} />;
    case "Checkbox":
      return <Checkbox defaultChecked />;
    case "Slider":
      return (
        <Slider
          defaultValue={58}
          valueLabelDisplay="auto"
          sx={{ width: 160 }}
        />
      );
    case "Text Field":
    case "Textarea":
      return (
        <TextField
          label="Name"
          multiline={x.name === "Textarea"}
          size="small"
        />
      );
    case "Radio Button":
    case "Radio Group":
      return (
        <RadioGroup row defaultValue="a">
          <Radio value="a" />
          <Radio value="b" />
        </RadioGroup>
      );
    case "Tabs":
      return (
        <Tabs value={v} onChange={(_, t) => set(t)}>
          <Tab label="Day" />
          <Tab label="Week" />
        </Tabs>
      );
    case "Rating":
      return <Rating defaultValue={3} />;
    case "Select":
      return (
        <Select defaultValue="day">
          <MenuItem value="day">Day</MenuItem>
          <MenuItem value="week">Week</MenuItem>
        </Select>
      );
    case "Chip":
      return (
        <Chip label="旅行" onClick={toggle} color={v ? "primary" : "default"} />
      );
    case "Avatar":
      return <Avatar onClick={toggle}>{v ? "B" : "A"}</Avatar>;
    case "Badge":
      return (
        <Badge badgeContent={v + 1} color="primary">
          <Button onClick={() => set(v + 1)}>受信</Button>
        </Badge>
      );
    case "Pagination":
      return <Pagination count={4} siblingCount={0} />;
    case "Accordion":
      return (
        <Accordion>
          <AccordionSummary expandIcon={<ChevronDown />}>
            営業時間
          </AccordionSummary>
          <AccordionDetails>10:00 — 18:00</AccordionDetails>
        </Accordion>
      );
    case "Tooltip":
      return (
        <Tooltip title="追加">
          <IconButton>
            <Plus />
          </IconButton>
        </Tooltip>
      );
    case "Alert":
      return v ? (
        <Button onClick={toggle}>再表示</Button>
      ) : (
        <Alert onClose={toggle}>保存しました</Alert>
      );
    case "Card":
      return (
        <Card sx={{ p: 2 }}>
          <Button onClick={toggle}>{v ? "閉じる" : "詳細"}</Button>
          {!!v && "京都駅"}
        </Card>
      );
    case "Skeleton":
      return <Skeleton width={150} height={50} />;
    case "Divider":
      return <Divider sx={{ width: 150 }}>今日</Divider>;
    case "Circular Progress":
      return <CircularProgress />;
    case "Toggle Button":
    case "Toggle":
      return (
        <ToggleButton value="bold" selected={!!v} onChange={toggle}>
          B
        </ToggleButton>
      );
    default:
      return (
        <LinearProgress sx={{ width: 170 }} variant="determinate" value={60} />
      );
  }
}
