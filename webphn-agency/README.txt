WEBPHN AGENCY — THEME WORDPRESS 1.5.0

NÂNG CẤP TRONG PHIÊN BẢN 1.5.0
1. Hệ thống trải nghiệm mượt chuẩn Agency (webphn-experience.js / .css):
   - Smooth Inertia Scroll (Lenis-style) đồng bộ vận tốc cuộn.
   - Adaptive Magnetic Cursor & nút bấm hút con trỏ + tilt glare 3D trên card.
   - Preloader thương hiệu & chuyển trang AJAX mượt (PJAX Curtain Transition) giữa Trang chủ, Dịch vụ, Sứ mệnh và Insights.
2. Nâng cấp WebGL 3D & Shaders (không phụ thuộc CDN ngoài):
   - Hero WebGL Video Shader: khúc xạ mặt nước theo con trỏ chuột + hạt ánh sáng 3D.
   - webphn-motion.js: nâng cấp nền mực biển đêm sang GPU WebGL Fragment Shader.
   - night-orbit.js: khối logo 3D W. kim loại có chiếu sáng specular + vòng quỹ đạo WebGL.
   - beacon.js: mô hình 3D Hải đăng Vũng Tàu + tia đèn quét trên WebGL.
   - Tự động fallback sang Canvas 2D hoặc trạng thái tĩnh khi thiết bị bật Giảm chuyển động (prefers-reduced-motion).
3. Chuẩn hóa Brand Agency:
   - Đồng bộ Global Header (có CTA Bắt đầu dự án) & Global Footer cho toàn site.
   - Thiết kế lại Blog / Insights (index.php, archive.php, single.php) theo hệ thống Manrope Dark Ocean.
   - Đồng bộ 8 dịch vụ thống nhất giữa Trang chủ và Trang Dịch vụ, kèm Quy trình đồng hành 4 bước.
   - Form gửi Brief dự án lưu trực tiếp vào WordPress Admin (mục "Brief dự án") và gửi email tới quản trị viên.

CÀI ĐẶT HOẶC CẬP NHẬT
1. Nén thư mục webphn-agency thành file ZIP (giữ tên thư mục gốc là webphn-agency).
2. WordPress → Giao diện → Thêm mới → Tải giao diện lên → Kích hoạt / Thay thế.
3. Nếu muốn URL đẹp /dich-vu/ và /su-menh/, tạo 2 Trang với slug tương ứng (dich-vu, su-menh) và Xuất bản.
4. Vào Cài đặt → Đường dẫn tĩnh (Permalinks) bấm Lưu để làm mới rewrite rules nếu cần.
