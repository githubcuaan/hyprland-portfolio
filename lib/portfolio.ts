// Nội dung tạm để phát triển giao diện; thay bằng thông tin thật trước khi
// công bố. Không tạo liên kết giả có thể khiến người xem hiểu nhầm.
export const portfolio = {
  name: "Pham Le Dinh An",
  role: "Developer Dang Cap Nhi Viet Nam",
  intro:
    "Hi! I'm Pham Le Dinh An, I do Web app, mobile app and i interested in Opensource dev also.",
  projects: [
    {
      id: "placeholder-project",
      title: "[Tên dự án]",
      description: "[Mô tả ngắn về dự án và vai trò của bạn.]",
      url: null,
      isPlaceholder: true,
    },
  ],
  contact: {
    email: null,
    github: null,
    website: null,
    placeholder: "[Thêm email hoặc liên kết liên hệ tại đây.]",
  },
} as const;
