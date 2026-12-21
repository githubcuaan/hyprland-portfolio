# Kiến trúc portfolio desktop

Tài liệu này cụ thể hóa [mô tả ban đầu](./description.md). Đây là giao diện
desktop **mô phỏng trong trình duyệt**, lấy cảm hứng từ Hyprland, Caelestia,
Waybar, Rofi và Kitty; không chạy trình quản lý cửa sổ hay shell thật.

## Phạm vi và giả định

- Có 5 workspace, đánh số 1–5. Khi vào trang, workspace 1 có một cửa sổ
  terminal; 4 workspace còn lại trống.
- "Tailing window" được hiểu là **tiling window**: cả 5 workspace đều dùng
  cùng một quy tắc tự chia vùng làm việc cho các cửa sổ của riêng mình.
  Workspace trống không có tile; không kéo thả tự do ở bản đầu.
- Terminal "working" nghĩa là nhập và thực thi các lệnh mô phỏng được định
  nghĩa trong ứng dụng. Không chuyển lệnh từ trình duyệt tới shell máy chủ.
- Portfolio hiển thị thông tin cá nhân, dự án và liên hệ qua dữ liệu cấu hình
  và các lệnh terminal. Chưa tự điền thông tin thật khi chưa có nội dung.
- Trạng thái desktop chỉ tồn tại trong phiên tải trang hiện tại. Tải lại trang
  sẽ về workspace 1 với một terminal; chưa lưu vào `localStorage`.

## Cấu trúc thư mục đề xuất

```text
app/
  layout.tsx                 # Metadata, ngôn ngữ, bố cục gốc
  page.tsx                   # Điểm vào của giao diện desktop
  globals.css                # Reset, màu, font, nền, hiệu ứng chung
components/
  desktop/
    Desktop.tsx              # Kết nối trạng thái và các thành phần
    TopBar.tsx               # Launcher, workspace, cửa sổ focus, đồng hồ
    WorkspaceSwitcher.tsx    # Nút chuyển workspace 1–5
    WindowFrame.tsx          # Tiêu đề, focus, maximize, close
    Launcher.tsx             # Tìm và mở ứng dụng kiểu Rofi
    Clock.tsx                # Đồng hồ theo Asia/Ho_Chi_Minh
  apps/
    Terminal.tsx             # Nhập lệnh, lịch sử và kết quả
    Neofetch.tsx             # Màn hình chào khi mở terminal
lib/
  desktop/
    types.ts                 # Kiểu Workspace, Window, AppId, Action
    reducer.ts               # Quy tắc chuyển trạng thái desktop
    commands.ts              # Parser và lệnh terminal được hỗ trợ
    shortcuts.ts             # Phím tắt và ưu tiên xử lý
  portfolio.ts               # Placeholder; sau này thay nội dung thật
public/
  icons/                     # Icon dùng trong giao diện, nếu cần
  wallpapers/                # Hình nền, nếu cần
docs/
  description.md             # Yêu cầu gốc
  architecture.md            # Kiến trúc và quyết định phạm vi
  implementation-plan.md     # Thứ tự triển khai và nghiệm thu
  visual-spec.md             # Placeholder, màu và quyết định giao diện
```

Chỉ tạo thư mục và file khi bắt đầu dùng; không cần scaffold file rỗng.
Các thành phần chỉ dùng ở một nơi có thể bắt đầu trong cùng file và tách ra
khi có lý do rõ ràng.

Giá trị placeholder, mã màu và quy tắc tiling cụ thể được chốt trong
[đặc tả giao diện](./visual-spec.md).

## Luồng dữ liệu

`app/page.tsx` dựng `Desktop`. Trạng thái tương tác nằm trong client
component này; `layout.tsx` vẫn giữ phần metadata và khung trang. Các thành
phần trình bày nhận dữ liệu và callback, không tự duy trì bản sao danh sách
cửa sổ hay workspace.

```text
TopBar / Launcher / Terminal / WindowFrame / shortcuts
                         |
                         v
                 desktop actions
                         |
                         v
              reducer: windows, focus,
                workspace, maximize
                         |
                         v
              desktop render / tiling
```

### Trạng thái desktop

- `activeWorkspace`: số từ 1 đến 5.
- `windows`: danh sách cửa sổ với `id`, `appId`, `workspaceId`, `title` và
  `maximized`. Mỗi lần mở terminal tạo một `id` riêng.
- `focusedWindowId`: `id` cửa sổ đang focus trong workspace hiện tại, hoặc
  `null` nếu workspace trống.
- Thứ tự cửa sổ trong mỗi workspace quyết định thứ tự xếp tile và cửa sổ
  được focus sau khi đóng. Không cần mô phỏng z-index khi chỉ có tiling.

Các action tối thiểu: `openWindow`, `closeWindow`, `focusWindow`,
`switchWorkspace`, `toggleMaximize`. Launcher và lệnh `open` dùng chung
`openWindow`, tránh hai cách mở ứng dụng có hành vi khác nhau. Khi đổi
workspace, focus trở về cửa sổ cuối được focus ở workspace đó, nếu có.
Khi đóng cửa sổ đang focus, chọn một cửa sổ còn lại trong cùng workspace;
workspace trống thì tiêu đề trên top bar trở về tên desktop.

Trạng thái nhập lệnh và lịch sử terminal thuộc từng instance `Terminal`;
chuyển workspace không làm mất nội dung khi cửa sổ vẫn còn mở. Nếu cách
render unmount cửa sổ ẩn, phải giữ trạng thái này theo `window.id` ở cấp
desktop thay vì trong component.

### Hiển thị và sự kiện

- Mỗi workspace có vùng tile riêng là phần còn lại dưới top bar. Bản đầu
  dùng cùng một bố cục chia đều ổn định theo số cửa sổ của workspace đó;
  workspace khác không ảnh hưởng đến cách xếp tile. Maximize chỉ che các
  tile khác **trong cùng workspace**, không xóa chúng. Thoát maximize trả
  về bố cục trước đó.
- Launcher mở bằng nút `` hoặc `Ctrl+K`, lọc ứng dụng theo tên và hỗ trợ
  `Enter` để mở, `Escape` để đóng. Đóng launcher không đổi workspace.
- `Alt+1…5` chuyển workspace; `Alt+T` mở terminal ở workspace hiện tại.
  Chỉ chặn hành vi mặc định với tổ hợp phím do ứng dụng xử lý; ưu tiên
  launcher khi đang mở. Một số tổ hợp có thể bị trình duyệt hoặc hệ điều
  hành giữ lại: nút trên giao diện luôn là đường thay thế.
- Đồng hồ dùng múi giờ IANA `Asia/Ho_Chi_Minh`, không dựa vào múi giờ máy
  người xem. Tránh render giờ khác nhau giữa server và client lúc hydrate.
- Nút, ô tìm kiếm, điều khiển cửa sổ và vùng nhập terminal cần nhãn phù
  hợp, thứ tự Tab hợp lý và focus hiển thị rõ.

## Ranh giới an toàn

`lib/desktop/commands.ts` chỉ nhận diện danh sách lệnh cho phép, ví dụ
`help`, `neofetch`, `about`, `projects`, `contact`, `clear` và
`open terminal`. Lệnh không biết trả về hướng dẫn hoặc thông báo lỗi;
không dùng `eval`, API thực thi tiến trình, hay route server chạy lệnh.
Nội dung do người dùng nhập được render như văn bản, không phải HTML.

## Chưa làm ở phạm vi này

Không có shell Linux thật, ứng dụng ngoài terminal, cửa sổ kéo thả,
network/filesystem giả lập, tài khoản, dữ liệu server, trạng thái đồng bộ
giữa thiết bị hoặc hiệu ứng compositor phức tạp. Chỉ thêm các khả năng đó
sau khi bản desktop cơ bản hoạt động và có nội dung portfolio thật.
