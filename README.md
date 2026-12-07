# WEBPHN Agency — WordPress Theme (v1.5.0)

Theme WordPress dành riêng cho **WEBPHN Creative & Digital Brand Agency**, kết hợp trải nghiệm WebGL 3D thời gian thực, smooth inertia scroll, adaptive magnetic cursor và hệ thống trang chuẩn Brand Agency.

## Điểm nổi bật (v1.5.0)

### 1. Trải nghiệm tương tác mượt & WebGL 3D (không phụ thuộc CDN ngoài)
* **Smooth Inertia Scroll & Scroll Velocity** (`webphn-experience.js`): Cuộn chuột quán tính mượt mà, tương thích `position: sticky` và đồng bộ vận tốc cuộn sang các hiệu ứng 3D.
* **Adaptive Magnetic Cursor & 3D Tilt Glare**: Con trỏ đổi nhãn theo ngữ cảnh (`XEM CASE`, `CHI TIẾT`, `KHÁM PHÁ`, `ĐỌC BÀI`, `GỬI BRIEF`), nút bấm hút nhẹ con trỏ và thẻ có ánh sáng 3D bám chuột.
* **PJAX Page Transitions & Preloader**: Chuyển trang mượt giữa **Trang chủ**, **Dịch vụ**, **Sứ mệnh** và **Insights** mà không chớp giật.
* **Hero Video WebGL Shader**: Khúc xạ mặt nước theo chuột từ video biển đêm kết hợp hạt ánh sáng 3D.
* **GPU Fluid Ink (`webphn-motion.js`)**: Nền mực lỏng biển đêm chạy hoàn toàn trên GPU Fragment Shader (có fallback 2D).
* **3D Brand Sculpture (`night-orbit.js`) & Hải đăng Vũng Tàu (`beacon.js`)**: Mô hình 3D WebGL có ánh sáng specular, quỹ đạo phát sáng và tia đèn quét (kèm fallback 2D và tôn trọng `prefers-reduced-motion`).

### 2. Kiến trúc Brand Agency & WordPress
* **Global Header & Footer** (`template-parts/site-header.php`, `template-parts/site-footer.php`) đồng nhất trên toàn site.
* **8 Dịch vụ đồng bộ** giữa Trang chủ (`template-parts/home.php`) và Trang Dịch vụ (`template-parts/services.php`).
* **Insights / Blog** (`index.php`, `archive.php`, `single.php`) theo hệ màu đêm biển & font `Manrope`.
* **Form Brief dự án thực tế** (`functions.php`): lưu trực tiếp vào Custom Post Type **Brief dự án** trong WordPress Admin và gửi email thông báo cho quản trị viên.

## Cấu trúc thư mục

```text
.
├── webphn-agency/            # Thư mục WordPress Theme chính
│   ├── assets/               # Font Manrope, video biển đêm, hình ảnh
│   ├── template-parts/       # home.php, services.php, mission.php, site-header/footer
│   ├── functions.php         # Enqueue assets, CPT webphn_brief, AJAX brief handler
│   ├── webphn-experience.*   # Smooth scroll, cursor, transitions, hero WebGL
│   ├── webphn-motion.*       # Fluid Ink GLSL shader
│   ├── night-orbit.js        # Logo 3D W. & orbital rings (WebGL)
│   └── beacon.js             # Hải đăng Vũng Tàu 3D (WebGL)
├── build-zip.ps1             # Script đóng gói theme ZIP chuẩn WordPress
└── .github/workflows/        # Tự động đóng gói ZIP khi tạo tag release v*
```

## Đóng gói & Cài đặt vào WordPress / LocalWP

Chạy script đóng gói trên Windows PowerShell:

```powershell
.\build-zip.ps1
```

Sau đó trong **WP Admin → Giao diện → Thêm mới → Tải giao diện lên**, chọn file `WEBPHN-WordPress-Theme-v1.5.0.zip`, cài đặt/thay thế và vào **Cài đặt → Đường dẫn tĩnh (Permalinks)** bấm **Lưu thay đổi**.
