import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
} from "@/components/ui/context-menu";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
} from "@/components/ui/menubar";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
const periods = ["Day", "Week", "Month"];
export default function Primitives({ x }) {
  const [v, pick] = useState(0);
  const menu = (Item) =>
    periods.map((t, i) => (
      <Item key={t} onSelect={() => pick(i)}>
        {t}
      </Item>
    ));
  const link = <Button variant="outline">{periods[v]}</Button>;
  switch (x.label) {
    case "Select":
      return (
        <Select defaultValue="Day">
          <SelectTrigger aria-label="期間" className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {periods.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    case "Dropdown Menu":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>{link}</DropdownMenuTrigger>
          <DropdownMenuContent>{menu(DropdownMenuItem)}</DropdownMenuContent>
        </DropdownMenu>
      );
    case "Context Menu":
      return (
        <ContextMenu>
          <ContextMenuTrigger className="p-6 bg-background rounded-lg">
            {v ? periods[v] : "右クリックまたは長押し"}
          </ContextMenuTrigger>
          <ContextMenuContent>{menu(ContextMenuItem)}</ContextMenuContent>
        </ContextMenu>
      );
    case "Hover Card":
      return (
        <HoverCard>
          <HoverCardTrigger asChild>
            <Button variant="link">京都駅</Button>
          </HoverCardTrigger>
          <HoverCardContent>京都市下京区</HoverCardContent>
        </HoverCard>
      );
    case "Alert Dialog":
      return (
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button>{v ? "元に戻す" : "下書きを削除"}</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogTitle>
              {v ? "下書きを元に戻しますか？" : "下書きを削除しますか？"}
            </AlertDialogTitle>
            <AlertDialogDescription>旅行の予定</AlertDialogDescription>
            <AlertDialogFooter>
              <AlertDialogCancel>キャンセル</AlertDialogCancel>
              <AlertDialogAction onClick={() => pick(!v)}>
                {v ? "元に戻す" : "削除"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      );
    case "Alert":
      return (
        <Alert className="max-w-64">
          <AlertTitle>オフラインです</AlertTitle>
          <AlertDescription>接続後に同期します。</AlertDescription>
        </Alert>
      );
    case "Sheet":
      return (
        <Sheet>
          <SheetTrigger asChild>
            <Button>予定を開く</Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetTitle>旅行の予定</SheetTitle>
            <SheetDescription>土曜 10時 京都駅で集合</SheetDescription>
          </SheetContent>
        </Sheet>
      );
    case "Collapsible":
      return (
        <Collapsible open={!!v} onOpenChange={pick}>
          <CollapsibleTrigger asChild>
            <Button variant="outline">{v ? "閉じる" : "予定を表示"}</Button>
          </CollapsibleTrigger>
          <CollapsibleContent>京都駅で集合</CollapsibleContent>
        </Collapsible>
      );
    case "Aspect Ratio":
      return (
        <button className="w-44" onClick={() => pick(!v)}>
          <AspectRatio
            ratio={v ? 4 / 3 : 16 / 9}
            className="bg-foreground rounded-md text-background grid place-items-center"
          >
            {v ? "4:3" : "16:9"}
          </AspectRatio>
        </button>
      );
    case "Menubar":
      return (
        <Menubar>
          {["ファイル", "編集"].map((t, i) => (
            <MenubarMenu key={t}>
              <MenubarTrigger>{t}</MenubarTrigger>
              <MenubarContent>
                {(i ? ["元に戻す", "やり直す"] : ["新規作成", "保存"]).map(
                  (n) => (
                    <MenubarItem key={n} onSelect={() => pick(n)}>
                      {n}
                    </MenubarItem>
                  ),
                )}
              </MenubarContent>
            </MenubarMenu>
          ))}
          <output>{v || ""}</output>
        </Menubar>
      );
    case "Navigation Menu":
      return (
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>{periods[v]}</NavigationMenuTrigger>
              <NavigationMenuContent>
                {periods.map((n, i) => (
                  <Button
                    key={n}
                    variant="ghost"
                    className="w-28"
                    onClick={() => pick(i)}
                  >
                    {n}
                  </Button>
                ))}
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      );
    case "Breadcrumb":
      return (
        <Breadcrumb>
          <BreadcrumbList>
            {["Home", "Files", "2026"].slice(0, 3 - v).map((n, i) => (
              <React.Fragment key={n}>
                {i > 0 && <BreadcrumbSeparator />}
                <BreadcrumbItem>
                  {i === 2 - v ? (
                    <BreadcrumbPage>{n}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <button onClick={() => pick(2 - i)}>{n}</button>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      );
    case "Pagination":
      return (
        <Pagination>
          <PaginationContent>
            {[1, 2, 3].map((i) => (
              <PaginationItem key={i}>
                <PaginationLink
                  href="#"
                  isActive={v === i - 1}
                  onClick={(e) => {
                    e.preventDefault();
                    pick(i - 1);
                  }}
                >
                  {i}
                </PaginationLink>
              </PaginationItem>
            ))}
          </PaginationContent>
        </Pagination>
      );
  }
}
