<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
$mission_studio   = webphn_mission_photo( 'studio', 'Bàn thiết kế với bản in, máy ảnh và khung cửa nhìn ra biển lúc chạng vạng' );
$mission_workshop = webphn_mission_photo( 'workshop', 'Đội ngũ đang chọn ảnh và hoàn thiện bảng màu cho một ý tưởng thương hiệu' );
get_template_part( 'template-parts/site-header' );
?>
<div id="webphn-mission">
  <main id="webphn-main-content">
    <section class="ms-hero" aria-labelledby="ms-title">
      <div class="ms-hero-inner ms-wrap">
        <div class="ms-hero-text">
          <p class="ms-label"><span aria-hidden="true">✳</span> Sứ mệnh &amp; Bản sắc</p>
          <h1 id="ms-title">Chào mừng bạn<br> đến với <em>WEBPHN.</em></h1>
          <p class="ms-lede">Sinh ra từ cảm hứng biển đêm Vũng Tàu, WEBPHN giúp doanh nghiệp kể câu chuyện riêng bằng thiết kế bản sắc, công nghệ 3D Web và những trải nghiệm số có chiều sâu.</p>
          <div class="ms-hero-actions">
            <a class="ms-primary" href="#doi-ngu" data-magnetic="0.2">Gặp đội ngũ WEBPHN <span aria-hidden="true">↓</span></a>
            <button id="ms-motion-toggle" type="button" aria-label="Hiệu ứng 3D" aria-pressed="false" hidden><span class="ms-switch-track" aria-hidden="true"><i></i></span>Hiệu ứng 3D</button>
          </div>
        </div>
        <figure class="ms-studio" data-ms-depth>
          <div class="ms-print"><img src="<?php echo esc_url( $mission_studio['url'] ); ?>" width="1672" height="941" fetchpriority="high" alt="<?php echo esc_attr( $mission_studio['alt'] ); ?>"></div>
          <?php if ( '' !== $mission_studio['caption'] ) : ?><figcaption data-mission-caption="studio"><?php echo esc_html( $mission_studio['caption'] ); ?></figcaption><?php else : ?><figcaption data-mission-caption="studio">WEBPHN Studio · 10°20′ N 107°05′ E</figcaption><?php endif; ?>
        </figure>
      </div>
      <nav class="ms-contents ms-wrap" aria-label="Các phần của trang Sứ mệnh">
        <a href="#doi-ngu">Tầm nhìn</a><a href="#gia-tri">Giá trị</a><a href="#hanh-trinh">Hành trình</a><a href="#nhan-su">Cấu trúc Pod</a><a href="#van-hoa">Văn hóa</a>
      </nav>
    </section>

    <section id="doi-ngu" class="ms-team ms-wrap ms-pad" aria-labelledby="ms-team-title">
      <div class="ms-section-head"><p class="ms-label"><span aria-hidden="true">✳</span> Về chúng tôi</p><h2 id="ms-team-title">Đội ngũ của<br><em>WEBPHN.</em></h2></div>
      <div class="ms-team-copy">
        <p class="ms-statement">Sứ mệnh của chúng tôi là giúp thương hiệu Việt sở hữu trải nghiệm số có tầm vóc và hiệu quả thực chiến.</p>
        <p>Một website đẹp nhưng khách không hiểu sản phẩm, hay một chiến dịch chạy ngân sách lớn nhưng trang đích rời rạc — đều bắt nguồn từ việc thiết kế và chiến lược bị tách rời. Tại WEBPHN, người làm chiến lược, nhà thiết kế thị giác và kỹ sư lập trình 3D ngồi chung một bàn ngay từ ngày đầu.</p>
        <a class="ms-link" href="<?php echo esc_url( webphn_services_url() ); ?>" data-magnetic="0.15">Xem hệ sinh thái 8 dịch vụ <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section id="gia-tri" class="ms-values ms-band" aria-labelledby="ms-values-title"><div class="ms-wrap ms-pad">
      <h2 id="ms-values-title">Điều WEBPHN làm khác<span>.</span></h2>
      <div class="ms-value-grid">
        <div class="ms-card-seat"><article><h3>Hiểu người dùng trước.</h3><p>Chúng tôi lắng nghe câu hỏi khách hàng thường nhắn ở inbox, tại quầy hay qua điện thoại. Đó là dữ liệu quý nhất để kiến tạo thông điệp chạm đúng nỗi đau thật.</p></article></div>
        <div class="ms-card-seat"><article><h3>Prototype sống từ sớm.</h3><p>Thay vì chờ đến cuối dự án mới xem bản hoàn chỉnh, khách hàng được bấm thử bố cục tương tác sớm để cùng tinh chỉnh nhịp điệu và cảm xúc.</p></article></div>
        <div class="ms-card-seat"><article><h3>Trao quyền tự vận hành.</h3><p>Mỗi hệ thống bàn giao đều được thiết kế để đội ngũ doanh nghiệp tự thay nội dung, đăng bài Insights và mở rộng dễ dàng mà không bị phụ thuộc.</p></article></div>
      </div>
    </div></section>

    <section id="hanh-trinh" class="ms-history ms-wrap ms-pad" aria-labelledby="ms-history-title">
      <div class="ms-section-head">
        <p class="ms-label"><span aria-hidden="true">✳</span> Bản sắc &amp; Chuyển mình</p>
        <h2 id="ms-history-title">Hành trình<br>từ phố biển.</h2>
        <p class="ms-note">Từ xưởng thiết kế web tinh gọn tại Vũng Tàu đến Creative &amp; Digital Agency kết nối đa điểm chạm cho doanh nghiệp trên toàn quốc.</p>
      </div>
      <ol class="ms-timeline">
        <li><span>Giai đoạn 01 · Nền móng</span><h3>Bắt đầu từ những trang web chỉn chu.</h3><p>Tập trung vào cấu trúc thông tin mạch lạc, typography tinh tế và tốc độ tải nhanh để doanh nghiệp có ngôi nhà số đáng tin cậy.</p></li>
        <li><span>Giai đoạn 02 · Kết nối</span><h3>Mở rộng thành hệ sinh thái đa điểm chạm.</h3><p>Kết hợp quay dựng hình ảnh, quảng cáo đa kênh, SEO địa phương và ứng dụng vào cùng một chiến lược thương hiệu nhất quán.</p></li>
        <li><span>Giai đoạn 03 · Bứt phá 3D Web</span><h3>Đưa chuyển động tương tác làm lợi thế cạnh tranh.</h3><p>Ứng dụng WebGL, shader thời gian thực và kể chuyện tương tác giúp thương hiệu Việt tạo ấn tượng khó quên ngay trên trình duyệt.</p></li>
      </ol>
    </section>

    <section id="nhan-su" class="ms-people ms-band" aria-labelledby="ms-people-title"><div class="ms-wrap ms-pad">
      <div class="ms-section-head"><p class="ms-label"><span aria-hidden="true">✳</span> Mô hình làm việc</p><h2 id="ms-people-title">Cấu trúc Pod dự án.</h2><p>Mỗi dự án tại WEBPHN được vận hành bởi một nhóm liên chức năng tinh gọn — không đứt gãy thông tin qua nhiều tầng trung gian.</p></div>
      <div class="ms-roles">
        <details open><summary>01 · Brand Strategy &amp; Copywriting</summary><p>Định hình thông điệp lõi, giọng điệu thương hiệu và cấu trúc nội dung dẫn dắt người xem đi đến hành động chuyển đổi.</p></details>
        <details><summary>02 · Art Direction &amp; Motion Design</summary><p>Thiết lập bảng màu, typography, concept 3D, quay dựng video và nhịp chuyển động tạo cá tính độc bản cho thương hiệu.</p></details>
        <details><summary>03 · Creative Engineering (WebGL / WordPress)</summary><p>Hiện thực hóa thiết kế thành sản phẩm chạy mượt 60fps, chuẩn SEO kỹ thuật, bảo mật và dễ dàng quản trị lâu dài.</p></details>
        <details><summary>04 · Performance &amp; Growth Analytics</summary><p>Theo dõi dữ liệu hành vi, tối ưu phễu quảng cáo đa kênh và tìm kiếm tự nhiên để chuyển hóa lượt xem thành doanh thu.</p></details>
      </div>
    </div></section>

    <section id="van-hoa" class="ms-culture ms-wrap ms-pad" aria-labelledby="ms-culture-title">
      <figure class="ms-workshop" data-ms-depth>
        <div class="ms-print"><img src="<?php echo esc_url( $mission_workshop['url'] ); ?>" width="1672" height="941" loading="lazy" decoding="async" alt="<?php echo esc_attr( $mission_workshop['alt'] ); ?>"></div>
        <?php if ( '' !== $mission_workshop['caption'] ) : ?><figcaption data-mission-caption="workshop"><?php echo esc_html( $mission_workshop['caption'] ); ?></figcaption><?php else : ?><figcaption data-mission-caption="workshop">Phiên rà soát bảng màu &amp; concept</figcaption><?php endif; ?>
      </figure>
      <div class="ms-culture-copy">
        <p class="ms-label"><span aria-hidden="true">✳</span> Văn hóa studio</p>
        <h2 id="ms-culture-title">Tỉ mỉ từ<br>chi tiết nhỏ nhất.</h2>
        <p class="ms-statement-sm">Mọi pixel, câu chữ và mili-giây chuyển động đều có lý do tồn tại.</p>
        <p>Ở bàn làm việc WEBPHN, người quay dựng có thể góp ý cho bố cục web, và lập trình viên luôn kiểm tra trải nghiệm thật trên điện thoại như một khách hàng lần đầu ghé thăm. Chúng tôi tin sự chỉn chu ở những chi tiết nhỏ nhất chính là thứ tạo nên đẳng cấp của một thương hiệu.</p>
      </div>
    </section>

    <section class="ms-spirit" aria-labelledby="ms-spirit-title"><div class="ms-spirit-inner ms-wrap">
      <div><p class="ms-label">Tinh thần WEBPHN</p><h2 id="ms-spirit-title"><span class="ms-spirit-word">Sáng tạo.</span><br><span class="ms-spirit-word">Tâm huyết.</span><br><em class="ms-spirit-word">Hiệu quả.</em></h2></div>
      <p>Thử một góc nhìn mới. Chăm chút từng chuyển động nhỏ trên màn hình. Và đo lường xem khách hàng đã thực sự hiểu, tin và chọn bạn hay chưa.</p>
    </div></section>

    <section id="thanh-qua" class="ms-outcomes ms-wrap ms-pad" aria-labelledby="ms-outcomes-title">
      <div class="ms-section-head"><p class="ms-label"><span aria-hidden="true">✳</span> Tiêu chuẩn bàn giao</p><h2 id="ms-outcomes-title">Giá trị sau<br>mỗi hành trình.</h2></div>
      <div class="ms-outcome-list">
        <article><h3>Một bản sắc khó nhầm lẫn.</h3><p>Hình ảnh, ngôn từ và tương tác số hòa thành một tính cách đồng nhất trên mọi điểm chạm.</p></article>
        <article><h3>Một nền tảng làm việc hiệu quả.</h3><p>Website và ứng dụng tải nhanh, dễ cập nhật, kết nối sẵn đo lường phục vụ đội ngũ kinh doanh.</p></article>
        <article><h3>Một lộ trình tăng trưởng rõ ràng.</h3><p>Dữ liệu thực tế từ người dùng trở thành kim chỉ nam cho các chiến dịch mở rộng tiếp theo.</p></article>
        <a class="ms-link" href="<?php echo esc_url( home_url( '/#work' ) ); ?>" data-magnetic="0.15">Xem các Case Studies <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section id="khach-hang" class="ms-clients ms-band" aria-labelledby="ms-client-title"><div class="ms-wrap ms-pad">
      <h2 id="ms-client-title">Lĩnh vực trọng tâm<span>.</span></h2>
      <div class="ms-marks" aria-label="Ba nhóm ngành trọng tâm của WEBPHN"><span>RETAIL &amp; FASHION</span><span>hospitality.</span><span>TECH &amp; SERVICE</span></div>
      <p class="ms-note">Đồng hành cùng doanh nghiệp vừa và nhỏ đang trong giai đoạn tái định vị hoặc bứt phá hiện diện số.</p>
    </div></section>

    <section class="ms-contact ms-wrap" aria-label="Liên hệ làm dự án">
      <p>Bạn muốn kể câu chuyện thương hiệu theo cách khác biệt?</p>
      <a class="ms-primary" href="<?php echo esc_url( home_url( '/#contact' ) ); ?>" data-magnetic="0.2" data-cursor="BRIEF">Bắt đầu dự án cùng WEBPHN <span aria-hidden="true">↗</span></a>
    </section>
  </main>
  <?php get_template_part( 'template-parts/site-footer' ); ?>
</div>
