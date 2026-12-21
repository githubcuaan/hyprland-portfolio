# Kế hoạch triển khai portfolio desktop

Kế hoạch này dựa trên [yêu cầu gốc](./description.md) và
[kiến trúc](./architecture.md); nội dung tạm và lựa chọn giao diện đã chốt
ở [đặc tả giao diện](./visual-spec.md). Triển khai theo thứ tự dưới đây để
mỗi giai đoạn có thể chạy và kiểm tra độc lập. Không sửa hoặc ghi đè thay
đổi đang có ở `app/page.tsx` nếu chưa đối chiếu với công việc hiện tại.

## 0. Chốt nội dung và kiểm tra nền tảng

- [x] Chốt 5 workspace: workspace 1 có terminal ban đầu, bốn workspace
      còn lại trống; **cả năm đều áp dụng tiling** khi có cửa sổ.
- [x] Đặt placeholder có nhãn rõ ràng vào `lib/portfolio.ts`, không tạo
      email, URL hay dự án giả mạo. Xem [đặc tả](./visual-spec.md).
- [x] Chốt bảng màu tối cố định lấy cảm hứng từ Caelestia, nền CSS,
      font chữ, icon SVG, clock, quy tắc tiling và màn hình hẹp trong
      [đặc tả](./visual-spec.md); không nhận là palette chính thức.
- [x] Đã đọc hướng dẫn Next.js 16 về server/client component và rà soát
      thay đổi chưa commit. Trước mỗi phần tiếp theo, đọc thêm hướng dẫn
      tương ứng và không ghi đè công việc đang có.
- [x] Đã đo mốc bằng `pnpm lint` và `pnpm build`: cả hai đều lỗi do
      `app/page.tsx` đang có `return ()` rỗng (thay đổi có sẵn). Chưa
      kiểm tra trang desktop vì ứng dụng chưa build được; xử lý khi bắt
      đầu giai đoạn 1, không tự ghi đè thay đổi hiện tại.

**Hoàn thành khi:** placeholder và thông số thiết kế đã sẵn sàng; lỗi nền
đã được ghi nhận để xử lý khi bắt đầu giai đoạn 1.

## 1. Nền desktop và thiết kế giao diện

- [x] Thay `return ()` rỗng ở `app/page.tsx` bằng điểm vào desktop sau
      khi đối chiếu thay đổi hiện tại; xác nhận lại lint và build.
- [x] Thiết lập metadata, ngôn ngữ tài liệu, kích thước trang, nền desktop
      và hệ màu trong `app/layout.tsx` cùng `app/globals.css`.
- [x] Dựng `Desktop` với top bar, vùng workspace và trạng thái trống.
- [x] Tạo nút launcher, năm nút workspace, vùng tiêu đề cửa sổ focus.
- [x] Tạo `Clock` hiển thị `HH:mm` theo giờ Việt Nam, cập nhật mỗi phút;
      dùng `--:--` trước khi mount để không lệch giờ lúc hydrate.
- [x] Hoàn thiện trạng thái hover, focus, tương phản và phương án màn hình
      nhỏ: có thể cuộn hoặc thu gọn thay vì làm mất điều khiển quan trọng.

**Hoàn thành khi:** trang hiển thị đúng năm workspace và top bar; đồng hồ
đúng `Asia/Ho_Chi_Minh` dù máy người xem đặt múi giờ khác; có thể dùng
nút bằng bàn phím.

### Hướng dẫn triển khai giai đoạn 1

Đây là **code khung cho giai đoạn 1**, chưa phải desktop hoàn chỉnh.
Đối chiếu thay đổi chưa commit trước khi áp dụng; đặc biệt
`app/page.tsx` hiện có `return ()` rỗng. Các đoạn dưới đây dùng đúng cấu
trúc repo hiện tại và [bảng màu đã chốt](./visual-spec.md). Sau khi ghép
code, workspace nào cũng có cùng vùng làm việc; chưa có cửa sổ để tile
cho đến giai đoạn 2–3. Không dựng terminal giả như thể đã hoạt động.

**Bước 1 — `app/page.tsx`:** thay phần `return ()` rỗng và import `Image`
không dùng. Trang là Server Component, chỉ dựng client boundary `Desktop`.

```tsx
import Desktop from "@/components/desktop/Desktop";

export default function Home() {
  return <Desktop />;
}
```

**Bước 2 — `app/layout.tsx`:** giữ `next/font/google` và
`LayoutProps<"/">` hiện có. Đổi metadata khởi tạo, `lang` và class body;
không đưa tên placeholder vào metadata như một thông tin thật.

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "dnhfan portfolio",
  description: "Portfolio mô phỏng desktop Linux trong trình duyệt.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
```

**Bước 3 — `components/desktop/Desktop.tsx`:** đây là component duy
nhất giữ trạng thái chuyển workspace ở giai đoạn 1. Giai đoạn 2 sẽ thay
`useState` bằng reducer cửa sổ; không thêm một bản sao trạng thái khác.
Màn hình trống là thông báo tạm, không phải cửa sổ hoặc tile giả.

```tsx
"use client";

import { useState } from "react";
import Topbar from "./Topbar";

export default function Desktop() {
  const [activeWorkspace, setActiveWorkspace] = useState(1);

  return (
    <main className="desktop">
      <Topbar
        activeWorkspace={activeWorkspace}
        onSwitchWorkspace={setActiveWorkspace}
        activeWindowTitle="Desktop"
      />
      <section
        className="workspace"
        aria-label={`Workspace ${activeWorkspace}`}
      >
        <p className="workspace__empty">
          Workspace {activeWorkspace} · Chưa có cửa sổ
        </p>
      </section>
    </main>
  );
}
```

**Bước 4 — `components/desktop/WorkspaceSwitcher.tsx`:** nút HTML thật
hỗ trợ click, Tab, Enter, Space. `aria-current` cho biết workspace hiện
tại. `Alt+1…5` thuộc giai đoạn 4, không gắn phím tắt tạm ở đây.

```tsx
type Props = {
  activeWorkspace: number;
  onSwitchWorkspace: (workspace: number) => void;
};

export default function WorkspaceSwitcher({
  activeWorkspace,
  onSwitchWorkspace,
}: Props) {
  return (
    <nav className="workspace-switcher" aria-label="Workspaces">
      {[1, 2, 3, 4, 5].map((id) => (
        <button
          key={id}
          type="button"
          className="workspace-switcher__button"
          aria-label={`Workspace ${id}`}
          aria-current={id === activeWorkspace ? "true" : undefined}
          onClick={() => onSwitchWorkspace(id)}
        >
          {id}
        </button>
      ))}
    </nav>
  );
}
```

**Bước 5 — `components/desktop/Clock.tsx`:** format giờ trực tiếp theo
`Asia/Ho_Chi_Minh`, không cộng tay `UTC+7`. Cả server và lần render
client đầu đều hiển thị `--:--`; sau mount mới cập nhật. Timeout canh
đúng ranh giới phút thay vì chạy lệch sau mỗi 60 giây.

```tsx
"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("vi-VN", {
  timeZone: "Asia/Ho_Chi_Minh",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export default function Clock() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    function update() {
      setTime(formatter.format(new Date()));
      timeoutId = setTimeout(update, 60_000 - (Date.now() % 60_000));
    }

    timeoutId = setTimeout(update, 0);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <time className="clock" aria-label={`Giờ Việt Nam: ${time}`}>
      {time}
    </time>
  );
}
```

**Bước 6 — icon, `LaucherButton.tsx` và `Topbar.tsx`:** dùng SVG riêng
`components/desktop/launcher-icon.svg`, import vào nút launcher bằng
`next/image`; không cần Nerd Font hoặc `@font-face`. Nút bị vô hiệu
hóa ở giai đoạn 1; giai đoạn 4 mới mở launcher. Chữ "Menu" vẫn hiện
cạnh icon. Mẫu dưới đây theo tên file hiện có trong repo; có thể đổi
`LaucherButton` thành `LauncherButton` sau nếu đổi cả import liên quan.

```tsx
// components/desktop/LaucherButton.tsx
import Image from "next/image";
import launcherIcon from "./launcher-icon.svg";

export default function LaucherButton() {
  return (
    <button
      type="button"
      className="topbar__launcher"
      aria-label="Mở launcher"
      title="Launcher sẽ có ở giai đoạn 4"
      disabled
    >
      <Image
        src={launcherIcon}
        alt=""
        aria-hidden="true"
        className="topbar__icon"
        width={18}
        height={18}
        unoptimized
      />
      <span>Menu</span>
    </button>
  );
}
```

File `launcher-icon.svg` đã có trong repo. Cấu hình `type: "asset"`
cho `*.svg` trong `next.config.ts` và khai báo module ở `types/svg.d.ts`
cũng đã có; giữ chúng để import SVG thành URL, không thêm SVGR.
Nếu tách SVG ra khỏi file JSX khác, chỉ cần cập nhật đường dẫn import.
Khi có cửa sổ, `activeWindowTitle` lấy từ cửa sổ đang focus.

```tsx
// components/desktop/Topbar.tsx
import Clock from "./Clock";
import LaucherButton from "./LaucherButton";
import WorkspaceSwitcher from "./WorkspaceSwitcher";

type Props = {
  activeWorkspace: number;
  onSwitchWorkspace: (workspace: number) => void;
  activeWindowTitle: string;
};

export default function Topbar({
  activeWorkspace,
  onSwitchWorkspace,
  activeWindowTitle,
}: Props) {
  return (
    <header className="topbar">
      <LaucherButton />
      <WorkspaceSwitcher
        activeWorkspace={activeWorkspace}
        onSwitchWorkspace={onSwitchWorkspace}
      />
      <span className="topbar__title" title={activeWindowTitle}>
        {activeWindowTitle}
      </span>
      <Clock />
    </header>
  );
}
```

**Bước 7 — `app/globals.css`:** giữ `@import "tailwindcss"` và map
font đang có; thay màu mặc định trắng/sáng bằng token ở đặc tả. Đặt
focus ring rõ ràng, cho top bar xuống dòng khi màn hình hẹp. Đây là CSS
khung, bổ sung kiểu window/terminal/launcher ở các giai đoạn sau.

```css
@import "tailwindcss";

:root {
  color-scheme: dark;
  --desktop-bg: #0b1118;
  --surface: #101820;
  --surface-raised: #1b2732;
  --terminal-bg: #0d141b;
  --border: #394959;
  --text: #ecf3fb;
  --text-muted: #b9c8da;
  --accent: #9ccbfb;
  --accent-hover: #c3e3ff;
  --accent-ink: #101418;
  --secondary: #d3bfe6;
  --focus-ring: #96f1f1;
  --danger: #f1a7a7;
}

@theme inline {
  --color-background: var(--desktop-bg);
  --color-foreground: var(--text);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

* {
  box-sizing: border-box;
}
html,
body {
  min-height: 100%;
}
body {
  margin: 0;
  color: var(--text);
  background: var(--desktop-bg);
  font-family: var(--font-geist-sans), sans-serif;
}
button {
  cursor: pointer;
}
button:disabled {
  cursor: not-allowed;
  opacity: 0.65;
}
button:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}
.desktop {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}
.topbar {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.65rem 1rem;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
.topbar__launcher {
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  border: 0;
  border-radius: 0.5rem;
  padding: 0.35rem 0.55rem;
  color: var(--text);
  background: var(--surface-raised);
}
.topbar__icon {
  display: block;
  width: 18px;
  height: 18px;
}
.workspace-switcher {
  display: flex;
  gap: 0.35rem;
}
.workspace-switcher__button {
  min-width: 2rem;
  min-height: 2rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  color: var(--text);
  background: var(--surface-raised);
}
.workspace-switcher__button:hover {
  border-color: var(--accent-hover);
}
.workspace-switcher__button[aria-current="true"] {
  color: var(--accent-ink);
  background: var(--accent);
  border-color: var(--accent);
}
.topbar__title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--text-muted);
}
.clock {
  margin-left: auto;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.workspace {
  flex: 1;
  min-width: 0;
  display: grid;
  place-items: center;
  overflow: auto;
  background:
    radial-gradient(circle at 75% 20%, #203141 0, transparent 45%),
    var(--desktop-bg);
}
.workspace__empty {
  padding: 1rem;
  color: var(--text-muted);
}

@media (max-width: 640px) {
  .topbar {
    flex-wrap: wrap;
  }
  .workspace-switcher {
    order: 4;
    width: 100%;
    overflow-x: auto;
  }
  .topbar__title {
    flex: 1;
  }
  .clock {
    margin-left: 0;
  }
}
```

**Bước 8 — kiểm thử:** chạy `pnpm lint`, `pnpm build`, mở trang với
`pnpm dev`; kiểm tra SVG hiển thị không thành ô vuông hoặc có dấu
ngoặc kép, năm nút workspace bằng chuột/Tab/Enter, giờ Việt Nam trên
máy ở múi giờ khác, viewport nhỏ và launcher vẫn bị disabled. Chạy
`node --test tests/launcher-button.test.mjs` để kiểm tra nút dùng SVG.
Nếu build lỗi ở một component khác, ghi nhận riêng; không quy lỗi đó
cho import icon khi Turbopack đã biên dịch SVG thành công.

## 2. Trạng thái workspace và cửa sổ

- [ ] Định nghĩa `AppId`, cửa sổ và action trong `types.ts`; triển khai
      `reducer.ts` với trạng thái khởi tạo ở workspace 1.
- [ ] Tạo `WindowFrame` có tiêu đề, nút maximize/restore, close và dấu
      hiệu focus.
- [ ] Áp dụng cùng quy tắc tile cho cả 5 workspace, theo số cửa sổ của
      từng workspace; không render cửa sổ workspace khác lên màn hình hiện
      tại. Workspace trống hiển thị nền, không tạo tile giả.
- [ ] Cài đặt chọn lại focus khi đóng cửa sổ hoặc đổi workspace; top bar
      luôn phản ánh cửa sổ đang focus.
- [ ] Maximize một cửa sổ mà không làm mất các cửa sổ khác; restore trở
      lại tile. Chuyển workspace không thay đổi vị trí cửa sổ.
- [ ] Kiểm tra reducer với các ca: mở nhiều cửa sổ ở các workspace khác
      nhau, chuyển workspace trống, đóng cửa sổ focus, đóng cửa sổ cuối,
      maximize rồi restore.

**Hoàn thành khi:** mọi workspace xếp tile độc lập theo cùng quy tắc; mỗi
cửa sổ chỉ thuộc một workspace; focus và tiêu đề không bị sai sau các
thao tác; không có cửa sổ bị mất khi đổi workspace.

## 3. Kitty giả lập và nội dung portfolio

- [ ] Tạo `Terminal` có prompt, ô nhập, vùng output cuộn được và
      `Neofetch` hiển thị ngay khi cửa sổ terminal được mở.
- [ ] Xây parser lệnh thuần trong `commands.ts`: tách lệnh, đối số,
      nhận diện lệnh không hợp lệ và trả kết quả không chạy shell thật.
- [ ] Hỗ trợ tối thiểu `help`, `neofetch`, `about`, `projects`, `contact`,
      `clear`, `open terminal`; liên kết trong output mở an toàn.
- [ ] Dùng nội dung trong `lib/portfolio.ts` để `Neofetch` và các lệnh
      đọc cùng một nguồn; hiển thị nhãn "Nội dung mẫu" cho dự án tạm.
- [ ] Giữ output và lịch sử riêng cho từng cửa sổ terminal khi chuyển
      workspace; nếu cửa sổ bị unmount, chuyển trạng thái terminal lên store
      được định danh bằng `window.id`.
- [ ] Kiểm tra parser, lệnh hợp lệ, lệnh sai, `clear` và việc nhập ký tự
      đặc biệt không bị diễn giải như HTML.

**Hoàn thành khi:** có thể nhập lệnh, đọc nội dung portfolio và mở thêm
terminal bằng `open terminal`; không có đường thực thi lệnh hệ thống.

## 4. Launcher và phím tắt

- [ ] Tạo launcher dạng Rofi: nút mở, tìm theo tên ứng dụng, trạng thái
      không có kết quả, `Enter` mở ứng dụng, `Escape` đóng.
- [ ] Đưa danh sách ứng dụng khả dụng vào một nơi dùng chung; bản đầu
      chỉ có Terminal, không hiển thị ứng dụng chưa triển khai.
- [ ] Áp dụng `Ctrl+K`, `Alt+T`, `Alt+1…5` ở cấp desktop; dọn event
      listener khi component unmount.
- [ ] Xác định ưu tiên focus: mở launcher thì focus ô tìm kiếm; đóng
      launcher thì trả focus hợp lý; nhập terminal không bị shortcut thông
      thường cướp phím ngoài các tổ hợp được định nghĩa.
- [ ] Test mở terminal qua launcher, CLI và phím tắt đều tạo cửa sổ mới
      trong workspace đang chọn; test nút workspace khi phím bị hệ thống giữ.

**Hoàn thành khi:** cả thao tác chuột lẫn bàn phím đều đi qua cùng logic
`openWindow` và `switchWorkspace`, không tạo trạng thái khác nhau.

## 5. Hoàn thiện và nghiệm thu

- [ ] So sánh giao diện với tinh thần Hyprland/Caelestia/Waybar/Rofi/Kitty
      nhưng không phụ thuộc vào phần mềm đó; tối ưu bố cục và hiệu ứng nhẹ.
- [ ] Thử đường đi chính: vào trang thấy terminal + neofetch; chuyển
      1→5; mở ít nhất hai terminal ở một workspace khác để kiểm tra tiling;
      quay lại vẫn còn nội dung và bố cục riêng; mở/đóng launcher;
      maximize/restore; đóng cửa sổ cuối rồi mở lại.
- [ ] Thử trên Chromium và một trình duyệt khác, màn hình desktop và
      màn hình nhỏ; ghi rõ shortcut bị trình duyệt/hệ điều hành chiếm nếu có.
- [ ] Chạy `pnpm lint`, `pnpm build`, kiểm tra TypeScript và các test
      được thêm cho reducer, parser; xử lý mọi lỗi mới.
- [ ] Thay README khởi tạo bằng hướng dẫn chạy, danh sách lệnh, phím tắt,
      giới hạn mô phỏng và cách sửa nội dung portfolio.

**Hoàn thành khi:** các đường đi chính hoạt động, không có lỗi console
đáng kể và tài liệu phản ánh đúng sản phẩm chạy được.

## Rủi ro và quyết định cần giữ nhất quán

- `Alt+1…5` có thể bị hệ điều hành hoặc trình duyệt chặn; không thể bảo
  đảm trên mọi máy. Nút workspace luôn phải hoạt động.
- Nếu CSS tiling phức tạp với nhiều cửa sổ, ưu tiên bố cục ổn định cho
  1–3 cửa sổ và cuộn vùng làm việc thay vì cửa sổ quá nhỏ.
- Chỉ thêm thư viện state management hoặc terminal emulator khi reducer
  và terminal mô phỏng không còn đáp ứng được nhu cầu đã xác nhận.
- Chưa có nội dung cá nhân thật; điều này không chặn việc xây desktop.
  Thay placeholder và rà soát giấy phép các tài nguyên mới (nếu có)
  trước khi công bố portfolio. SVG launcher hiện là asset trong repo.
