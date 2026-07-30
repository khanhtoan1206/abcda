# Portfolio — Đặng Khánh Toàn

Website portfolio cá nhân, thuần **HTML/CSS/JavaScript** (không cần backend, không cần build tool),
có trang **Quản trị (admin.html)** để tự chỉnh nội dung ngay trên trình duyệt.

## 🗂 Cấu trúc thư mục
```
├── index.html        Trang chủ
├── admin.html         Trang quản trị nội dung (bảo vệ bằng mật khẩu)
├── css/style.css      Toàn bộ giao diện
├── js/data.js         Dữ liệu mặc định + lớp lưu trữ (localStorage)
├── js/main.js         Toàn bộ logic hiển thị + form liên hệ trang chủ
├── js/admin.js        Toàn bộ logic trang quản trị (CRUD nội dung)
└── assets/            Ảnh đại diện
```

## 🚀 Chạy thử / Triển khai
Vì không cần build, bạn chỉ cần **mở `index.html` bằng trình duyệt**, hoặc deploy miễn phí bằng:
- **GitHub Pages**: đẩy code lên GitHub → Settings → Pages → chọn nhánh → xong.
- **Netlify / Vercel**: kéo-thả cả thư mục vào trang web của họ.

## 🔑 Trang quản trị
Vào `admin.html`, mật khẩu mặc định: **`admin123`**
(đổi ngay trong tab **⚙ Dữ liệu & Bảo mật** sau khi đăng nhập). Mật khẩu chỉ lưu trong trình duyệt, không gửi lên server nào.

Trong trang quản trị bạn có thể chỉnh sửa: Hồ sơ cá nhân, Dự án (kèm danh sách tính năng chi tiết),
Kỹ năng, Lộ trình & nhật ký học tập, Chứng chỉ, Blog, và xem **Tin nhắn liên hệ**.

## ✉️ Form Liên hệ — gửi & nhận tin nhắn thật
Vì đây là site tĩnh (không có server riêng), để "người khác gửi tin nhắn — bạn nhận được" một cách
đáng tin cậy trên mọi thiết bị, form Liên hệ được nối với **Formspree** (dịch vụ nhận form miễn phí):

1. Tạo tài khoản tại [formspree.io](https://formspree.io) (miễn phí, 50 lượt gửi/tháng).
2. Tạo 1 Form mới, copy **Form Endpoint** (dạng `https://formspree.io/f/xxxxxxxx`).
3. Vào `admin.html` → tab **👤 Hồ sơ cá nhân** → mục "💌 Nhận tin nhắn liên hệ qua email thật" → dán endpoint vào → **Lưu thay đổi**.

Sau khi cấu hình, mỗi khi ai đó gửi form ở trang chủ:
- Bạn sẽ **nhận được email thật** tại địa chỉ email đã đăng ký Formspree.
- Tin nhắn cũng được lưu lại trong tab **💌 Tin nhắn** ở trang quản trị (bản sao dự phòng trên trình duyệt hiện tại).

Nếu chưa cấu hình endpoint, tin nhắn vẫn được lưu cục bộ và người gửi sẽ được gợi ý gửi thêm qua email cá nhân để chắc chắn bạn nhận được.

## 💼 Các dự án nổi bật
- **MovieHub** — nền tảng quản lý & xem phim trực tuyến (CMS quản trị phim, adaptive streaming, gợi ý nội dung...)
- **Hệ thống giám sát Camera an ninh bằng AI** — phát hiện người/phương tiện real-time bằng YOLOv8, cảnh báo qua Telegram/Email
- **Hệ thống đặt lịch khám bệnh trực tuyến** — OTP, hồ sơ bệnh án điện tử, kê đơn, xuất PDF
- **End-to-End Secure Text Chat v2** — mã hoá ECDH X25519 + AES-256-GCM + Ed25519 (đề tài FIT4012)
- **Legacy DES Attack & Migration Chat** — phân tích điểm yếu DES và nâng cấp hệ mã hoá

Bạn có thể thêm/sửa/xoá dự án (kèm danh sách tính năng riêng cho từng dự án) trực tiếp trong tab **💼 Dự án** của trang quản trị — trang chủ sẽ tự động đồng bộ, kể cả hộp thoại "Xem chi tiết" của từng dự án.

## 💾 Sao lưu dữ liệu
Toàn bộ nội dung (trừ tin nhắn gửi qua Formspree) lưu trong `localStorage` của trình duyệt. Vào tab
**⚙ Dữ liệu & Bảo mật** để **Xuất file JSON** sao lưu định kỳ, hoặc **Nhập file JSON** khi chuyển máy /
đưa web lên hosting thật.
