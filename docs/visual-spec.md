# Nội dung tạm và đặc tả giao diện

Đặc tả này chốt các lựa chọn để triển khai
[kế hoạch](./implementation-plan.md), không tuyên bố sao chép chính xác
bảng màu hoặc tài nguyên của Caelestia.

## Placeholder

Nguồn dữ liệu duy nhất là `lib/portfolio.ts`. Dấu ngoặc vuông cho biết
nội dung chưa được thay bằng thông tin thật:

- Tên: `Pham Le Dinh An`; vai trò: `Web Dev`.
- Giới thiệu: `[Viết 1–2 câu giới thiệu bản thân tại đây.]`.
- Dự án mẫu: `[Tên dự án]` và mô tả trong ngoặc vuông, có
  `isPlaceholder: true` và `url: null`. Phải hiển thị nhãn "Nội dung mẫu";
  không đưa vào danh sách dự án thật hoặc làm liên kết có thể nhấp.
- Liên hệ: `[Thêm email hoặc liên kết liên hệ tại đây.]`. Email, GitHub
  và website đều `null`; không tạo địa chỉ hoặc URL giả.

`neofetch`, `about`, `projects` và `contact` đọc cùng nguồn này. Metadata
trang dùng tên dự án trung tính cho tới khi có tên thật; không dùng các
placeholder như thể đó là thông tin đã xác nhận. Thay dữ liệu và gỡ nhãn
placeholder trước khi công bố portfolio.

## Bảng màu chốt cho bản đầu

Caelestia có chế độ đổi màu động theo wallpaper; bản web này dùng một
**bảng màu tối cố định lấy cảm hứng từ Caelestia**, không gọi đây là màu
chính thức của họ và không đổi màu theo hình nền ở bản đầu. Giá trị CSS
trong `app/globals.css` khi triển khai:

```css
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
```

Nền desktop dùng gradient CSS rất nhẹ trên `--desktop-bg`, không cần ảnh
wallpaper hay nguồn ảnh ngoài. Top bar và launcher dùng `--surface`,
window frame dùng `--surface-raised`, terminal dùng `--terminal-bg`.
Workspace đang chọn dùng `--accent` với chữ `--accent-ink`; link và prompt
dùng `--accent`, chỉ báo focus dùng `--focus-ring`. Chữ chính dùng `--text`,
chữ phụ dùng `--text-muted`. Không dùng `--danger` làm màu chữ nhỏ trên nền
sáng; kiểm tra lại độ tương phản cho mọi tổ hợp khi xây giao diện.

Nguồn tham khảo cho lựa chọn phong cách và việc Caelestia hỗ trợ scheme
động: [README Caelestia shell][caelestia]. Mã hex trên là **quyết định
riêng của dự án**, không trích xuất hay bảo đảm trùng một theme Caelestia.

## Các quyết định giao diện còn lại

- Font chữ giao diện: Geist hiện có trong dự án; terminal: Geist Mono.
  Riêng glyph `` dùng CaskaydiaCove Nerd Font từ [Nerd Fonts][nerd-font].
  Font này mang giấy phép [SIL OFL 1.1][nerd-license]; khi đưa font vào
  dự án ở giai đoạn 1, lưu kèm thông báo bản quyền và giấy phép. Nút
  launcher luôn có chữ "Menu" cạnh icon để còn nhận diện được khi font
  chưa tải; accessible name là "Mở launcher".
- Clock hiển thị `HH:mm`, định dạng 24 giờ bằng `Asia/Ho_Chi_Minh`,
  cập nhật mỗi phút. Trước khi client mount, dùng placeholder `--:--`
  để tránh lệch giờ giữa server và client.
- Mọi workspace dùng cùng quy tắc tiling: một cửa sổ chiếm vùng làm việc;
  hai cửa sổ chia hai cột; từ ba cửa sổ trở lên dùng lưới hai cột, các
  hàng cùng chiều cao. Vùng tile cuộn nếu mỗi tile nhỏ hơn 240px chiều
  cao; không thu nhỏ terminal đến mức không thể dùng.
- Maximize chỉ áp dụng trong workspace của cửa sổ. Launcher nằm trên
  các tile, không thay đổi layout. Màn hình hẹp ưu tiên khả năng cuộn
  ngang vùng tile và giữ điều khiển top bar truy cập được.
- Chuyển workspace bằng `Alt+1…5` và nút top bar; `Alt+T` mở terminal,
  `Ctrl+K` mở launcher. Phím tắt có thể bị hệ điều hành giữ lại, nên
  mọi chức năng cần có cách dùng bằng chuột hoặc Tab.

[caelestia]: https://github.com/caelestia-dots/shell
[nerd-font]: https://github.com/ryanoasis/nerd-fonts/tree/master/patched-fonts/CascadiaCode
[nerd-license]: https://github.com/ryanoasis/nerd-fonts/blob/master/patched-fonts/CascadiaCode/LICENSE
