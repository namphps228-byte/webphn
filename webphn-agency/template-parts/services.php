<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

get_template_part( 'template-parts/site-header' );
?>
<div id="webphn-services">
  <main id="webphn-main-content">
    <section class="svc-hero" aria-labelledby="svc-title">
      <div class="svc-hero-atmosphere" aria-hidden="true"></div>
      <canvas class="phn-ink" data-phn-ink="lagoon" aria-hidden="true"></canvas>
      <div class="svc-hero-grid svc-width">
        <div class="svc-intro">
          <p class="svc-eyebrow"><span class="svc-cross" aria-hidden="true">✳</span> Hệ sinh thái dịch vụ WEBPHN</p>
          <h1 id="svc-title">Dịch vụ số,<br><em>đúng nhu cầu.</em></h1>
          <p class="svc-lede">Từ xây dựng bản sắc thị giác, website 3D tương tác đến tăng trưởng đa kênh — chọn đúng giải pháp để giải quyết bài toán doanh nghiệp đang gặp.</p>
          <a class="svc-primary" href="#danh-muc" data-magnetic="0.2">Khám phá 8 giải pháp <span aria-hidden="true">↓</span></a>
        </div>
        <figure class="svc-beacon">
          <canvas data-service-beacon aria-hidden="true"></canvas>
          <figcaption><span class="svc-signal" aria-hidden="true"></span> Hải đăng Vũng Tàu · 10°20′ N 107°05′ E</figcaption>
        </figure>
      </div>
      <div class="svc-hero-base svc-width">
        <a href="#danh-muc"><span class="svc-scroll-icon" aria-hidden="true"></span> Cuộn để khám phá từng giải pháp</a>
        <button class="svc-motion" type="button" aria-pressed="false" hidden><span class="svc-motion-icon" aria-hidden="true">Ⅱ</span><span class="svc-motion-label">Dừng chuyển động</span></button>
      </div>
    </section>

    <section id="danh-muc" class="svc-directory svc-width" aria-labelledby="svc-dir-title">
      <div class="svc-section-intro"><h2 id="svc-dir-title">Tìm nhanh giải pháp<span>.</span></h2><a href="#tu-van">Mình cần tư vấn chọn dịch vụ <span aria-hidden="true">↗</span></a></div>
      <nav class="svc-index" aria-label="Chọn một trong tám dịch vụ">
        <a href="#website"><span class="svc-index-no">01</span><span>Thiết kế Website</span><span class="svc-index-arrow" aria-hidden="true">↘</span></a>
        <a href="#landing-page"><span class="svc-index-no">02</span><span>Landing Page</span><span class="svc-index-arrow" aria-hidden="true">↘</span></a>
        <a href="#video"><span class="svc-index-no">03</span><span>Quay &amp; dựng Video</span><span class="svc-index-arrow" aria-hidden="true">↘</span></a>
        <a href="#quang-cao"><span class="svc-index-no">04</span><span>Quảng cáo đa kênh</span><span class="svc-index-arrow" aria-hidden="true">↘</span></a>
        <a href="#seo"><span class="svc-index-no">05</span><span>SEO &amp; Local Discovery</span><span class="svc-index-arrow" aria-hidden="true">↘</span></a>
        <a href="#seeding"><span class="svc-index-no">06</span><span>Digital PR &amp; Community</span><span class="svc-index-arrow" aria-hidden="true">↘</span></a>
        <a href="#ung-dung"><span class="svc-index-no">07</span><span>Phát triển Ứng dụng</span><span class="svc-index-arrow" aria-hidden="true">↘</span></a>
        <a href="#ten-mien-hosting"><span class="svc-index-no">08</span><span>Tên miền &amp; Cloud</span><span class="svc-index-arrow" aria-hidden="true">↘</span></a>
      </nav>
    </section>

    <section class="svc-showcase" aria-labelledby="chapters-title">
      <h2 class="svc-sr-only" id="chapters-title">Khám phá từng dịch vụ</h2>
      <nav class="svc-rail" aria-label="Chuyển tới dịch vụ">
        <div class="svc-rail-track svc-width">
          <a href="#website" data-rail>Website</a>
          <a href="#landing-page" data-rail>Landing page</a>
          <a href="#video" data-rail>Video</a>
          <a href="#quang-cao" data-rail>Quảng cáo</a>
          <a href="#seo" data-rail>SEO</a>
          <a href="#seeding" data-rail>Digital PR</a>
          <a href="#ung-dung" data-rail>Ứng dụng</a>
          <a href="#ten-mien-hosting" data-rail>Cloud &amp; Tên miền</a>
        </div>
      </nav>

      <div class="svc-entries">
        <!-- 01 Website -->
        <article class="svc-entry" id="website" data-service aria-labelledby="title-website">
          <div class="svc-chapter-inner svc-width">
            <header class="svc-chapter-heading">
              <div class="svc-entry-top"><span class="svc-no">01 / 08</span><span class="svc-category">Thiết kế &amp; Lập trình 3D Web</span></div>
              <h3 id="title-website">Thiết kế website</h3>
            </header>
            <div class="svc-inline-art"><div class="svc-art svc-art--website" aria-hidden="true">
              <div class="svcm-scene svcm-website">
                <span class="svcm-floating-label svcm-website-label">FLAGSHIP EXPERIENCE</span>
                <div class="svcm-web-browser">
                  <div class="svcm-browser-chrome"><span class="svcm-browser-dots"><i></i><i></i><i></i></span><span>mây trên đồi · stays &amp; stories</span><i class="svcm-browser-menu"></i></div>
                  <div class="svcm-web-page">
                    <div class="svcm-web-nav"><b>mây.</b><span>LƯU TRÚ &nbsp; KHÁM PHÁ &nbsp; VỀ CHÚNG TÔI</span><span class="svcm-web-book">Đặt chỗ</span></div>
                    <div class="svcm-web-hero"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/mountain.png' ) ); ?>" alt="" loading="lazy" decoding="async"><div class="svcm-web-hero-copy"><span>CHẠM VÀO THIÊN NHIÊN</span><b>Nơi nhịp sống<br>chậm lại.</b><span class="svcm-web-pill">Tìm một khoảng riêng</span></div><span class="svcm-web-vertical">CRAFTED BY WEBPHN STUDIO</span></div>
                    <div class="svcm-web-foot"><span>NGHỈ GIỮA THIÊN NHIÊN</span><span>MỘT HÀNH TRÌNH CỦA RIÊNG BẠN</span><i>✳</i></div>
                  </div>
                </div>
                <div class="svcm-web-caption"><span class="svcm-web-star">✳</span><span>Không gian riêng.<br>Trải nghiệm khác biệt.</span></div>
              </div>
            </div></div>
            <div class="svc-entry-copy">
              <p class="svc-need">Khách hàng cần cảm nhận tầm vóc thương hiệu ngay từ giây đầu tiên và dễ dàng đi đến bước liên hệ.</p>
              <p class="svc-desc">WEBPHN kiến tạo website chuẩn nhận diện, kết hợp chuyển động mượt mà, tương tác 3D có chủ đích và hệ quản trị linh hoạt.</p>
              <div class="svc-meta-pills">
                <span><strong>Bàn giao:</strong> UI/UX Figma, Code chuẩn tốc độ &amp; CMS</span>
                <span><strong>Thời gian:</strong> 3 – 6 tuần</span>
              </div>
              <details open>
                <summary>Phạm vi thực hiện</summary>
                <ul>
                  <li>Kiến trúc thông tin, luồng trải nghiệm và thiết kế giao diện theo bản sắc riêng.</li>
                  <li>Lập trình responsive đa thiết bị, hiệu ứng cuộn &amp; tương tác mượt 60fps.</li>
                  <li>Thiết lập SEO kỹ thuật, tối ưu tốc độ tải và hướng dẫn đội ngũ vận hành.</li>
                </ul>
              </details>
              <a class="svc-consult" href="#tu-van" data-interest="website">Trao đổi về website <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div class="svc-chapter-foot svc-width"><a href="#danh-muc">Danh mục dịch vụ</a><a href="#landing-page">Tiếp theo · Landing page <span aria-hidden="true">↓</span></a></div>
        </article>

        <!-- 02 Landing Page -->
        <article class="svc-entry" id="landing-page" data-service aria-labelledby="title-landing-page">
          <div class="svc-chapter-inner svc-width">
            <header class="svc-chapter-heading">
              <div class="svc-entry-top"><span class="svc-no">02 / 08</span><span class="svc-category">Trang đích chiến dịch</span></div>
              <h3 id="title-landing-page">Landing page</h3>
            </header>
            <div class="svc-inline-art"><div class="svc-art svc-art--landing-page" aria-hidden="true">
              <div class="svcm-scene svcm-landing">
                <div class="svcm-landing-orb"></div>
                <div class="svcm-landing-browser">
                  <div class="svcm-browser-chrome svcm-chrome-warm"><span class="svcm-browser-dots"><i></i><i></i><i></i></span><span>forme · ra mắt bộ sưu tập</span><i class="svcm-browser-menu"></i></div>
                  <div class="svcm-landing-page"><div class="svcm-landing-nav"><b>forme.</b><span>BỘ SƯU TẬP MỚI</span><span>MENU ≡</span></div><div class="svcm-landing-hero"><div class="svcm-landing-copy"><span>TỐI GIẢN &amp; TINH TẾ</span><b>Đẹp theo<br>cách bạn.</b><p>Những điều giản dị.<br>Một dấu ấn riêng.</p><span class="svcm-landing-cta">Khám phá ngay <i>+</i></span></div><div class="svcm-landing-photo"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-6.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"><span>EVERYDAY / ESSENTIALS</span></div></div><div class="svcm-landing-bottom"><span>THOUGHTFULLY MADE.</span><span>CONVERSION FOCUSED.</span><i>✳</i></div></div>
                </div>
                <div class="svcm-landing-sticker"><span>CAMPAIGN<br>READY</span><i>✳</i></div>
              </div>
            </div></div>
            <div class="svc-entry-copy">
              <p class="svc-need">Chiến dịch đã kéo được lượng truy cập lớn, nhưng khách vẫn chần chừ chưa để lại thông tin hoặc đặt mua.</p>
              <p class="svc-desc">Chúng tôi cô đọng giá trị sản phẩm/ưu đãi thành một trang đích mạch lạc, dẫn dắt tâm lý mượt mà từ chú ý đến hành động.</p>
              <div class="svc-meta-pills">
                <span><strong>Bàn giao:</strong> Copywriting, Trang đích &amp; Tracking</span>
                <span><strong>Thời gian:</strong> 7 – 14 ngày</span>
              </div>
              <details open>
                <summary>Phạm vi thực hiện</summary>
                <ul>
                  <li>Xây dựng cấu trúc thông điệp, bằng chứng tin cậy và CTA theo mục tiêu chiến dịch.</li>
                  <li>Thiết kế giao diện mobile-first, tích hợp form thu lead tự động.</li>
                  <li>Cấu hình Pixel, GA4 &amp; sự kiện đo lường tỷ lệ chuyển đổi.</li>
                </ul>
              </details>
              <a class="svc-consult" href="#tu-van" data-interest="landing-page">Trao đổi về landing page <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div class="svc-chapter-foot svc-width"><a href="#danh-muc">Danh mục dịch vụ</a><a href="#video">Tiếp theo · Quay &amp; dựng video <span aria-hidden="true">↓</span></a></div>
        </article>

        <!-- 03 Video -->
        <article class="svc-entry" id="video" data-service aria-labelledby="title-video">
          <div class="svc-chapter-inner svc-width">
            <header class="svc-chapter-heading">
              <div class="svc-entry-top"><span class="svc-no">03 / 08</span><span class="svc-category">Sản xuất hình ảnh &amp; Film</span></div>
              <h3 id="title-video">Quay &amp; dựng video</h3>
            </header>
            <div class="svc-inline-art"><div class="svc-art svc-art--video" aria-hidden="true">
              <div class="svcm-scene svcm-video">
                <div class="svcm-monitor-stand"></div>
                <div class="svcm-monitor"><div class="svcm-monitor-top"><span>WEBPHN · CREATIVE PRODUCTION</span><span class="svcm-rec"><i></i> REC</span></div><div class="svcm-monitor-picture"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/hero-poster.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"><span class="svcm-frame-corner svcm-frame-tl"></span><span class="svcm-frame-corner svcm-frame-tr"></span><span class="svcm-frame-corner svcm-frame-bl"></span><span class="svcm-frame-corner svcm-frame-br"></span><div class="svcm-film-title"><span>MỘT CÂU CHUYỆN TRONG TỪNG KHUNG HÌNH</span><b>THÀNH PHỐ.<br>MỘT GÓC NHÌN.</b></div><span class="svcm-play-icon"></span><span class="svcm-timecode">00:00:12:08</span></div><div class="svcm-monitor-controls"><span>◀ &nbsp; ▷ &nbsp; ▶</span><i></i><span>4K / 25 FPS</span></div></div>
                <div class="svcm-filmstrip"><span class="svcm-filmstrip-holes svcm-filmstrip-top"></span><div class="svcm-film-frames"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/hero-poster.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-6.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/mountain.png' ) ); ?>" alt="" loading="lazy" decoding="async"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-3.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/hero-poster.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-6.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/mountain.png' ) ); ?>" alt="" loading="lazy" decoding="async"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-3.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/hero-poster.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"></div><span class="svcm-filmstrip-holes svcm-filmstrip-bottom"></span></div>
              </div>
            </div></div>
            <div class="svc-entry-copy">
              <p class="svc-need">Sản phẩm có chất lượng thật, không gian có cá tính, nhưng hình ảnh truyền thông vẫn mờ nhạt trên màn hình.</p>
              <p class="svc-desc">Từ ý tưởng kịch bản đến quay dựng 4K và chỉnh màu điện ảnh, WEBPHN giúp thương hiệu hiện lên sống động trên cả website lẫn mạng xã hội.</p>
              <div class="svc-meta-pills">
                <span><strong>Bàn giao:</strong> Brand Film, Short Reels/TikTok &amp; Bộ ảnh</span>
                <span><strong>Thời gian:</strong> 1 – 3 tuần</span>
              </div>
              <details open>
                <summary>Phạm vi thực hiện</summary>
                <ul>
                  <li>Phát triển concept, storyboard và kế hoạch sản xuất bám sát mục đích sử dụng.</li>
                  <li>Tổ chức quay phim, chụp ảnh sản phẩm/chân dung/không gian và thu âm.</li>
                  <li>Hậu kỳ dựng nhịp, color grading, sound design và xuất đa định dạng.</li>
                </ul>
              </details>
              <a class="svc-consult" href="#tu-van" data-interest="video">Trao đổi về video <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div class="svc-chapter-foot svc-width"><a href="#danh-muc">Danh mục dịch vụ</a><a href="#quang-cao">Tiếp theo · Quảng cáo đa kênh <span aria-hidden="true">↓</span></a></div>
        </article>

        <!-- 04 Quảng cáo đa kênh -->
        <article class="svc-entry" id="quang-cao" data-service aria-labelledby="title-quang-cao">
          <div class="svc-chapter-inner svc-width">
            <header class="svc-chapter-heading">
              <div class="svc-entry-top"><span class="svc-no">04 / 08</span><span class="svc-category">Google · Meta · TikTok</span></div>
              <h3 id="title-quang-cao">Quảng cáo đa kênh</h3>
            </header>
            <div class="svc-inline-art"><div class="svc-art svc-art--quang-cao" aria-hidden="true">
              <div class="svcm-scene svcm-ads">
                <div class="svcm-ad-poster svcm-ad-left"><span class="svcm-ad-brand">STUDIO / N</span><b>CHẤT<br>RIÊNG.</b><img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-3.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"><span class="svcm-ad-foot">ĐÚNG THÔNG ĐIỆP.</span></div>
                <div class="svcm-ad-poster svcm-ad-right"><span class="svcm-ad-brand">NOVA</span><div class="svcm-ad-sun"></div><b>THE<br>NEXT<br>MOVE.</b><span class="svcm-ad-foot">TĂNG TRƯỞNG BỀN VỮNG.</span></div>
                <div class="svcm-ad-poster svcm-ad-main"><span class="svcm-ad-brand">FORME. <i>✳</i></span><img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-5.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"><div class="svcm-ad-main-shade"></div><b>GO<br>YOUR<br>WAY.</b><span class="svcm-ad-main-pill">KHÁM PHÁ CHẤT RIÊNG <i>+</i></span><span class="svcm-ad-foot">HIỆU QUẢ TRÊN DỮ LIỆU.</span></div>
                <span class="svcm-ads-caption">MỘT Ý TƯỞNG. ĐA ĐIỂM CHẠM.</span>
              </div>
            </div></div>
            <div class="svc-entry-copy">
              <p class="svc-need">Bạn muốn mở rộng tệp khách hàng nhưng chưa biết phân bổ ngân sách, test nội dung và đọc chỉ số chuyển đổi sao cho hiệu quả.</p>
              <p class="svc-desc">WEBPHN thiết kế chiến dịch quảng cáo gắn liền giữa creative và performance trên Google, Facebook và TikTok theo mục tiêu đo được.</p>
              <div class="svc-meta-pills">
                <span><strong>Bàn giao:</strong> Media Plan, Creative Ads &amp; Dashboard báo cáo</span>
                <span><strong>Hình thức:</strong> Theo chiến dịch / Retainer tháng</span>
              </div>
              <details open>
                <summary>Phạm vi thực hiện</summary>
                <ul>
                  <li>Hoạch định kênh, chân dung khách hàng mục tiêu và cấu trúc ngân sách.</li>
                  <li>Sản xuất thông điệp, hình ảnh/video quảng cáo và A/B testing nhiều góc tiếp cận.</li>
                  <li>Theo dõi CPA/ROAS và tối ưu định kỳ theo dữ liệu thực tế.</li>
                </ul>
              </details>
              <a class="svc-consult" href="#tu-van" data-interest="quang-cao">Trao đổi về quảng cáo <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div class="svc-chapter-foot svc-width"><a href="#danh-muc">Danh mục dịch vụ</a><a href="#seo">Tiếp theo · SEO &amp; Local Discovery <span aria-hidden="true">↓</span></a></div>
        </article>

        <!-- 05 SEO -->
        <article class="svc-entry" id="seo" data-service aria-labelledby="title-seo">
          <div class="svc-chapter-inner svc-width">
            <header class="svc-chapter-heading">
              <div class="svc-entry-top"><span class="svc-no">05 / 08</span><span class="svc-category">Tìm kiếm tự nhiên &amp; Bản đồ</span></div>
              <h3 id="title-seo">SEO &amp; Local Discovery</h3>
            </header>
            <div class="svc-inline-art"><div class="svc-art svc-art--seo" aria-hidden="true">
              <div class="svcm-scene svcm-local">
                <div class="svcm-map-plane"><svg viewBox="0 0 500 375" preserveAspectRatio="none" aria-hidden="true"><rect width="500" height="375" fill="#a9c6bc"/><path d="M343-20C301 53 386 79 357 143S321 224 389 259s42 87 22 142H530V-20Z" fill="#297782"/><g fill="none" stroke="#398994" stroke-width="1.5"><path d="M376-15c-45 76 30 86 17 145s-22 75 20 111 51 87 31 148"/><path d="M405-15c-45 76 30 86 17 145s-22 75 20 111 51 87 31 148"/><path d="M434-15c-45 76 30 86 17 145s-22 75 20 111 51 87 31 148"/></g><g fill="#bfd1be" stroke="#91b3a7" stroke-width="1"><path d="M12 20h78v60H12zM112 14h82v66h-82zM218 15h79v65h-79zM15 108h77v72H15zM118 108h79v72h-79zM224 105h83v76h-83zM15 212h78v63H15zM120 211h78v66h-78zM225 210h90v67h-90zM12 306h83v60H12zM120 306h82v60h-82zM227 305h86v63h-86z"/></g><g fill="none" stroke="#e8e6d5" stroke-width="14" stroke-linecap="round"><path d="M101-15v405M210-15v405M323-15v405M-15 95h365M-15 195h370M-15 291h405"/></g><g fill="none" stroke="#f7f3e3" stroke-width="5"><path d="M101-15v405M210-15v405M323-15v405M-15 95h365M-15 195h370M-15 291h405"/></g><path d="M73 360 112 302 216 302 216 195 284 195" stroke="#efbd3c" stroke-width="6" stroke-dasharray="8 5" fill="none" stroke-linejoin="round"/><g fill="#7fa68e"><circle cx="45" cy="145" r="12"/><circle cx="62" cy="153" r="9"/><circle cx="264" cy="334" r="13"/><circle cx="281" cy="342" r="9"/><circle cx="260" cy="349" r="9"/></g></svg><span class="svcm-map-label svcm-map-label-one">PHỐ BIỂN</span><span class="svcm-map-label svcm-map-label-two">GẦN BẠN</span><span class="svcm-map-dot svcm-map-dot-one"></span><span class="svcm-map-dot svcm-map-dot-two"></span></div>
                <div class="svcm-map-search"><i></i><span>Dịch vụ gần bạn</span><b>≡</b></div><div class="svcm-map-pin"><span>✳</span></div><div class="svcm-local-card"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/hero-poster.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"><div><span>LOCAL DISCOVERY</span><b>Thương hiệu của bạn</b><p>Gần hơn với khách hàng.</p><span class="svcm-local-pill">Tìm hiểu địa điểm <i>+</i></span></div></div><span class="svcm-local-coordinate">10°20′ N &nbsp; 107°05′ E</span>
              </div>
            </div></div>
            <div class="svc-entry-copy">
              <p class="svc-need">Khách hàng đang chủ động tìm kiếm giải pháp bạn cung cấp, nhưng đối thủ lại xuất hiện trước trên Google &amp; Maps.</p>
              <p class="svc-desc">WEBPHN xây dựng hệ thống nội dung có chiều sâu, tối ưu kỹ thuật tìm kiếm và hoàn thiện Hồ sơ doanh nghiệp Google để đón đúng nhu cầu tự nhiên.</p>
              <div class="svc-meta-pills">
                <span><strong>Bàn giao:</strong> SEO Audit, Topic Cluster &amp; Google Maps</span>
                <span><strong>Thời gian:</strong> 2 – 6 tháng</span>
              </div>
              <details open>
                <summary>Phạm vi thực hiện</summary>
                <ul>
                  <li>Nghiên cứu từ khóa theo hành trình tìm kiếm và lập kế hoạch nội dung chuẩn chuyên môn.</li>
                  <li>Tối ưu cấu trúc on-page, schema markup và tốc độ trải nghiệm trang.</li>
                  <li>Chuẩn hóa Google Business Profile giúp tăng lượt chỉ đường và cuộc gọi.</li>
                </ul>
              </details>
              <a class="svc-consult" href="#tu-van" data-interest="seo">Trao đổi về SEO <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div class="svc-chapter-foot svc-width"><a href="#danh-muc">Danh mục dịch vụ</a><a href="#seeding">Tiếp theo · Digital PR &amp; Community <span aria-hidden="true">↓</span></a></div>
        </article>

        <!-- 06 Digital PR & Community -->
        <article class="svc-entry" id="seeding" data-service aria-labelledby="title-seeding">
          <div class="svc-chapter-inner svc-width">
            <header class="svc-chapter-heading">
              <div class="svc-entry-top"><span class="svc-no">06 / 08</span><span class="svc-category">Truyền thông cộng đồng &amp; Niềm tin</span></div>
              <h3 id="title-seeding">Digital PR &amp; Community</h3>
            </header>
            <div class="svc-inline-art"><div class="svc-art svc-art--seeding" aria-hidden="true">
              <div class="svcm-scene svcm-community">
                <div class="svcm-community-disc"></div>
                <div class="svcm-thread"><div class="svcm-thread-header"><span class="svcm-community-icon"><i></i><i></i></span><div><b>Thảo luận thương hiệu</b><span>CỘNG ĐỒNG CHUYÊN NGÀNH</span></div><span class="svcm-thread-more">···</span></div><div class="svcm-thread-post"><span>GÓC NHÌN THƯƠNG HIỆU</span><b>Một câu hỏi hay.<br>Một kết nối thật.</b><p>Điều gì khiến khách hàng chủ động<br>nhớ và giới thiệu thương hiệu của bạn?</p></div><div class="svcm-thread-comment"><span class="svcm-community-avatar svcm-avatar-orange">?</span><div><b>Bắt đầu bằng sự tò mò.</b><span class="svcm-comment-line"></span><span class="svcm-comment-line svcm-comment-short"></span></div></div><div class="svcm-thread-comment"><span class="svcm-community-avatar svcm-avatar-blue">✳</span><div><b>Tiếp nối bằng sự thấu hiểu.</b><span class="svcm-comment-line"></span><span class="svcm-comment-line svcm-comment-short"></span></div></div><div class="svcm-thread-reply"><span>Chia sẻ góc nhìn của bạn...</span><i>+</i></div></div>
                <div class="svcm-comment-float svcm-comment-float-one"><span class="svcm-small-avatar">✳</span><span>Lắng nghe trước.<br><b>Kết nối sau.</b></span></div><div class="svcm-comment-float svcm-comment-float-two"><i class="svcm-chat-outline"></i><span>Niềm tin thương hiệu<br><b>lan tỏa tự nhiên.</b></span></div>
              </div>
            </div></div>
            <div class="svc-entry-copy">
              <p class="svc-need">Bạn muốn thương hiệu xuất hiện tự nhiên trong các cuộc trò chuyện đúng tệp và lắng nghe phản hồi thật từ thị trường.</p>
              <p class="svc-desc">WEBPHN xây dựng tuyến nội dung thảo luận minh bạch, điều phối tương tác cộng đồng văn minh để nuôi dưỡng uy tín dài hạn.</p>
              <div class="svc-meta-pills">
                <span><strong>Bàn giao:</strong> Community Plan, Content Kit &amp; Insight Report</span>
                <span><strong>Hình thức:</strong> Theo chiến dịch ra mắt / Hàng tháng</span>
              </div>
              <details open>
                <summary>Phạm vi thực hiện</summary>
                <ul>
                  <li>Tuyển chọn cộng đồng, group chuyên ngành và ngữ cảnh xuất hiện phù hợp định vị.</li>
                  <li>Biên soạn tuyến bài chia sẻ giá trị, hỏi đáp và kịch bản phản hồi chuẩn giọng điệu thương hiệu.</li>
                  <li>Tổng hợp phản hồi thị trường để cải thiện sản phẩm và thông điệp.</li>
                </ul>
              </details>
              <a class="svc-consult" href="#tu-van" data-interest="seeding">Trao đổi về Digital PR <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div class="svc-chapter-foot svc-width"><a href="#danh-muc">Danh mục dịch vụ</a><a href="#ung-dung">Tiếp theo · Phát triển ứng dụng <span aria-hidden="true">↓</span></a></div>
        </article>

        <!-- 07 Phát triển ứng dụng -->
        <article class="svc-entry" id="ung-dung" data-service aria-labelledby="title-ung-dung">
          <div class="svc-chapter-inner svc-width">
            <header class="svc-chapter-heading">
              <div class="svc-entry-top"><span class="svc-no">07 / 08</span><span class="svc-category">Product &amp; Web/Mobile App</span></div>
              <h3 id="title-ung-dung">Phát triển ứng dụng</h3>
            </header>
            <div class="svc-inline-art"><div class="svc-art svc-art--ung-dung" aria-hidden="true">
              <div class="svcm-scene svcm-app">
                <div class="svcm-app-disc"></div><span class="svcm-app-caption">VẬN HÀNH MƯỢT MÀ.</span>
                <div class="svcm-phone-back"><span class="svcm-camera-bump"><i></i><i></i><i></i><span></span></span><span class="svcm-phone-back-logo">✳</span><span class="svcm-phone-back-bottom">DESIGNED TO CONNECT</span></div>
                <div class="svcm-phone-front"><span class="svcm-phone-button svcm-phone-button-one"></span><span class="svcm-phone-button svcm-phone-button-two"></span><div class="svcm-phone-screen"><div class="svcm-phone-status"><span>9:41</span><i></i><span>▮▮ ▰</span></div><span class="svcm-phone-island"></span><div class="svcm-app-nav"><b>mộc.</b><span>☰</span></div><div class="svcm-app-greeting"><span>TRẢI NGHIỆM LIỀN MẠCH</span><b>Vừa vặn<br>chất riêng.</b></div><div class="svcm-app-product"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-5.jpg' ) ); ?>" alt="" loading="lazy" decoding="async"><span>NEW ARRIVALS</span><i>+</i></div><div class="svcm-app-product-info"><b>Everyday essentials</b><span>Đặt lịch nhanh <i>+</i></span></div><div class="svcm-app-bottom-nav"><i class="svcm-app-home"></i><i class="svcm-app-grid"></i><i class="svcm-app-bag"></i><i class="svcm-app-person"></i></div><span class="svcm-phone-home"></span></div></div>
                <div class="svcm-app-float"><span>✳</span><div>CHI TIẾT NHỎ.<br><b>TRẢI NGHIỆM LỚN.</b></div></div>
              </div>
            </div></div>
            <div class="svc-entry-copy">
              <p class="svc-need">Quy trình đặt lịch, chăm sóc khách hàng hay quản lý nội bộ còn nhiều thao tác thủ công rời rạc.</p>
              <p class="svc-desc">WEBPHN thiết kế luồng sản phẩm tinh gọn và phát triển ứng dụng web/mobile bám sát thói quen sử dụng thật của khách hàng.</p>
              <div class="svc-meta-pills">
                <span><strong>Bàn giao:</strong> Product Spec, UI System &amp; Source Code</span>
                <span><strong>Thời gian:</strong> 4 – 10 tuần</span>
              </div>
              <details open>
                <summary>Phạm vi thực hiện</summary>
                <ul>
                  <li>Phân tích bài toán, thiết kế user flow và giao diện tối ưu thao tác một chạm.</li>
                  <li>Phát triển tính năng, API tích hợp CRM/Thanh toán và quản trị phân quyền.</li>
                  <li>Kiểm thử toàn luồng, bàn giao tài liệu kỹ thuật và đào tạo sử dụng.</li>
                </ul>
              </details>
              <a class="svc-consult" href="#tu-van" data-interest="ung-dung">Trao đổi về ứng dụng <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div class="svc-chapter-foot svc-width"><a href="#danh-muc">Danh mục dịch vụ</a><a href="#ten-mien-hosting">Tiếp theo · Tên miền &amp; Cloud <span aria-hidden="true">↓</span></a></div>
        </article>

        <!-- 08 Tên miền & Hosting -->
        <article class="svc-entry" id="ten-mien-hosting" data-service aria-labelledby="title-ten-mien-hosting">
          <div class="svc-chapter-inner svc-width">
            <header class="svc-chapter-heading">
              <div class="svc-entry-top"><span class="svc-no">08 / 08</span><span class="svc-category">Hạ tầng &amp; Vận hành an toàn</span></div>
              <h3 id="title-ten-mien-hosting">Tên miền &amp; Hạ tầng Cloud</h3>
            </header>
            <div class="svc-inline-art"><div class="svc-art svc-art--ten-mien-hosting" aria-hidden="true">
              <div class="svcm-scene svcm-hosting">
                <div class="svcm-host-floor"></div><div class="svcm-host-ring"></div>
                <div class="svcm-server-stack">
                  <div class="svcm-server svcm-server-one"><span class="svcm-server-top">WEBPHN / INFRASTRUCTURE</span><i class="svcm-server-vent"></i><span class="svcm-server-slots"><i></i><i></i><i></i><i></i></span><span class="svcm-server-leds"><i></i><i></i></span><b>01</b></div>
                  <div class="svcm-server svcm-server-two"><span class="svcm-server-top">SECURE STORAGE / BACKUP</span><i class="svcm-server-vent"></i><span class="svcm-server-slots"><i></i><i></i><i></i><i></i></span><span class="svcm-server-leds"><i></i><i></i></span><b>02</b></div>
                  <div class="svcm-server svcm-server-three"><span class="svcm-server-top">HIGH SPEED / 99.9% UPTIME</span><i class="svcm-server-vent"></i><span class="svcm-server-slots"><i></i><i></i><i></i><i></i></span><span class="svcm-server-leds"><i></i><i></i></span><b>03</b></div>
                </div>
                <div class="svcm-domain-card"><span class="svcm-domain-icon">⌘</span><span class="svcm-domain-label">NGÔI NHÀ SỐ CỦA BẠN</span><b>yourbrand<span>.vn</span></b><div><span>TÊN MIỀN CHÍNH CHỦ</span><i>✳</i></div></div>
                <span class="svcm-hosting-caption">NỀN TẢNG VỮNG CHẮC SAU MỌI TRẢI NGHIỆM.</span>
              </div>
            </div></div>
            <div class="svc-entry-copy">
              <p class="svc-need">Bạn cần đăng ký tên miền chính chủ, chuyển hệ thống sang cloud ổn định hoặc có đội ngũ theo dõi kỹ thuật dài lâu?</p>
              <p class="svc-desc">WEBPHN thiết lập tên miền, SSL, máy chủ tốc độ cao và cơ chế sao lưu tự động — bàn giao đầy đủ quyền kiểm soát minh bạch.</p>
              <div class="svc-meta-pills">
                <span><strong>Bàn giao:</strong> Quyền quản trị gốc, SSL &amp; Auto Backup</span>
                <span><strong>Thời gian:</strong> 1 – 3 ngày</span>
              </div>
              <details open>
                <summary>Phạm vi thực hiện</summary>
                <ul>
                  <li>Tư vấn tên miền thương hiệu và cấu hình cloud server theo lưu lượng truy cập.</li>
                  <li>Cài đặt HTTPS, tường lửa cơ bản, tối ưu cache và di chuyển dữ liệu an toàn.</li>
                  <li>Bàn giao thông tin quản trị chính chủ và theo dõi lịch gia hạn định kỳ.</li>
                </ul>
              </details>
              <a class="svc-consult" href="#tu-van" data-interest="ten-mien-hosting">Trao đổi về hạ tầng <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div class="svc-chapter-foot svc-width"><a href="#danh-muc">Danh mục dịch vụ</a><a href="#tu-van">Gửi brief dự án <span aria-hidden="true">↓</span></a></div>
        </article>
      </div>
    </section>

    <section class="svc-contact" id="tu-van" aria-labelledby="svc-contact-title">
      <div class="svc-contact-inner svc-width">
        <div><p class="svc-eyebrow"><span class="svc-cross" aria-hidden="true">✳</span> Cùng làm dự án</p><h2 id="svc-contact-title">Bạn muốn bắt đầu<br><em>từ đâu?</em></h2></div>
        <div class="svc-contact-actions"><label for="svc-choice">Giải pháp bạn quan tâm</label>
          <select id="svc-choice">
            <option value="">Mình cần tư vấn chọn dịch vụ</option>
            <option value="website">Thiết kế website</option>
            <option value="landing-page">Landing page</option>
            <option value="video">Quay &amp; dựng video</option>
            <option value="quang-cao">Quảng cáo đa kênh</option>
            <option value="seo">SEO &amp; Local Discovery</option>
            <option value="seeding">Digital PR &amp; Community</option>
            <option value="ung-dung">Phát triển ứng dụng</option>
            <option value="ten-mien-hosting">Tên miền &amp; Hạ tầng Cloud</option>
          </select>
          <a class="svc-primary" id="svc-brief-link" href="<?php echo esc_url( home_url( '/#contact' ) ); ?>" data-magnetic="0.2" data-cursor="BRIEF">Tiếp tục gửi brief dự án <span aria-hidden="true">↗</span></a>
          <p>Dịch vụ bạn chọn sẽ được điền sẵn vào biểu mẫu liên hệ.</p>
        </div>
      </div>
    </section>
  </main>
  <?php get_template_part( 'template-parts/site-footer' ); ?>
</div>
