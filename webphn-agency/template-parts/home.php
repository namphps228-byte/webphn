<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

get_template_part( 'template-parts/site-header' );
?>
  <main id="webphn-main-content">
    <section class="hero" id="top" aria-labelledby="hero-title">
      <div class="hero-media">
        <video id="hero-video" autoplay muted loop playsinline preload="auto" poster="<?php echo esc_url( get_theme_file_uri( 'assets/hero-poster.jpg' ) ); ?>" aria-label="Cảnh biển thành phố về đêm">
          <source src="<?php echo esc_url( get_theme_file_uri( 'assets/coastal-waves.mp4' ) ); ?>" type="video/mp4">
        </video>
      </div>
      <div class="hero-shade"></div>
      <div class="hero-grain" aria-hidden="true"></div>
      <div class="hero-topline"><span>CREATIVE &amp; DIGITAL BRAND AGENCY</span><span>CẢM HỨNG BIỂN ĐÊM · 10°20′ N 107°05′ E</span></div>
      <div class="hero-main">
        <h1 id="hero-title">
          <?php echo esc_html( get_theme_mod( 'webphn_hero_line_one', 'Ý tưởng lớn.' ) ); ?><br>
          <span><?php echo esc_html( get_theme_mod( 'webphn_hero_line_two', 'Dấu ấn số.' ) ); ?></span>
          <span class="hero-spark" aria-hidden="true"><i class="compass-halo"></i><i class="compass-rotor"><b></b><b></b><b></b></i></span>
        </h1>
        <div class="hero-side">
          <p><?php echo esc_html( get_theme_mod( 'webphn_hero_description', 'Cần được biết đến, được tin chọn hay một nền tảng số khác biệt? WEBPHN kết nối sáng tạo, công nghệ 3D và tăng trưởng theo đúng bài toán thương hiệu.' ) ); ?></p>
          <a class="text-link" href="#needs" data-magnetic="0.18">Tìm giải pháp phù hợp với bạn<span class="link-line"></span></a>
        </div>
      </div>
      <div class="hero-capabilities" aria-label="Những lĩnh vực Webphn hỗ trợ">
        <span>Brand &amp; Visual Studio</span>
        <span>Interactive 3D Web</span>
        <span>Performance &amp; Growth</span>
      </div>
      <div class="hero-bottom">
        <a class="scroll-cue" href="#needs" data-magnetic="0.18"><span class="scroll-mouse" aria-hidden="true"><i></i></span>Cuộn để khám phá</a>
        <p>Bắt đầu từ điều bạn cần.<br>Kết nối cách làm khác biệt.</p>
      </div>
      <div class="hero-bottomline" aria-hidden="true"><span>INDEPENDENT THINKING.</span><span>CONNECTED SOLUTIONS.</span></div>
    </section>

    <section id="needs" class="needs section-pad" aria-labelledby="needs-title">
      <div class="needs-heading reveal">
        <div>
          <div class="section-label"><span class="tiny-spark" aria-hidden="true">✳</span> BẮT ĐẦU TỪ ĐIỀU BẠN CẦN</div>
          <h2 id="needs-title">Doanh nghiệp bạn<br>đang cần <span class="yellow">điều gì?</span></h2>
        </div>
        <p>Không cần biết tên dịch vụ.<br>Cứ bắt đầu bằng điểm nghẽn hiện tại.</p>
      </div>
      <div class="needs-layout">
        <div class="needs-tabs reveal" role="tablist" aria-label="Chọn nhu cầu của doanh nghiệp" aria-orientation="vertical">
          <button id="need-tab-0" role="tab" aria-selected="true" aria-controls="need-panel" data-need="0"><span>Muốn thương hiệu<br> được nhớ đến?</span><i aria-hidden="true">+</i></button>
          <button id="need-tab-1" role="tab" aria-selected="false" aria-controls="need-panel" tabindex="-1" data-need="1"><span>Có lượt xem,<br> nhưng ít khách liên hệ?</span><i aria-hidden="true">+</i></button>
          <button id="need-tab-2" role="tab" aria-selected="false" aria-controls="need-panel" tabindex="-1" data-need="2"><span>Khách cần,<br> nhưng chưa tìm thấy bạn?</span><i aria-hidden="true">+</i></button>
          <button id="need-tab-3" role="tab" aria-selected="false" aria-controls="need-panel" tabindex="-1" data-need="3"><span>Muốn nền tảng số<br> dễ vận hành hơn?</span><i aria-hidden="true">+</i></button>
        </div>
        <div id="need-panel" class="need-panel reveal" role="tabpanel" aria-labelledby="need-tab-0" tabindex="0" data-active="0">
          <div class="need-scene" aria-hidden="true">
            <div class="need-horizon"></div>
            <div class="need-deck">
              <div class="need-tile tile-back"><span>CHẤT RIÊNG</span><div class="tile-symbol">◎</div><i></i><i></i></div>
              <div class="need-tile tile-middle"><span>CÁCH THỂ HIỆN</span><div class="tile-wave"><i></i><i></i><i></i></div><b>creative.</b></div>
              <div class="need-tile tile-front"><span>ĐIỀU BẠN HƯỚNG TỚI</span><div class="tile-spark">✳</div><b>Được nhớ đến.</b><i></i></div>
            </div>
            <span class="scene-coordinate">TỪ BÀI TOÁN ĐẾN CÁCH LÀM</span>
          </div>
          <div class="need-copy" aria-live="polite">
            <span class="need-kicker">HÌNH ẢNH &amp; CÂU CHUYỆN</span>
            <h3 id="need-outcome">Thể hiện chất riêng.<br>Để khách hàng nhận ra bạn.</h3>
            <p id="need-problem">Bạn có giá trị riêng, nhưng hình ảnh và trải nghiệm số chưa truyền tải được tầm vóc đó.</p>
            <div id="need-services" class="need-service-links">
              <button data-need-service="2">Quay chụp &amp; Video</button>
              <button data-need-service="0">Thiết kế Website</button>
            </div>
            <button id="need-contact" class="text-link" data-magnetic="0.16">Cùng gỡ bài toán này<span class="link-line"></span></button>
          </div>
        </div>
      </div>
      <div class="needs-footnote"><span>Chưa rõ bắt đầu từ đâu?</span><a href="#contact">Kể cho chúng tôi điều bạn đang gặp.</a></div>
    </section>

    <section id="about" class="about section-pad" aria-labelledby="about-title">
      <div class="section-label reveal"><span class="tiny-spark" aria-hidden="true">✳</span> VỀ WEBPHN</div>
      <div class="about-heading reveal">
        <h2 id="about-title">Hiểu điều bạn cần.<br><span class="muted">Kết nối</span> cách làm phù hợp.</h2>
        <span class="about-note">SÁNG TẠO · CÔNG NGHỆ 3D · TĂNG TRƯỞNG<br>CÙNG GIẢI MỘT BÀI TOÁN.</span>
      </div>
      <div class="about-grid">
        <div class="brand-sculpture reveal" aria-hidden="true">
          <div class="sculpture-grid"></div>
          <svg class="orbit-art" viewBox="0 0 600 600">
            <defs><radialGradient id="orbGlow"><stop offset="0" stop-color="#F4D03F" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
            <circle cx="300" cy="300" r="290" fill="url(#orbGlow)"/>
            <g fill="none" stroke="#F4D03F" stroke-width=".7">
              <circle cx="300" cy="300" r="230" opacity=".5"/>
              <ellipse cx="300" cy="300" rx="230" ry="88" transform="rotate(-35 300 300)"/>
              <ellipse cx="300" cy="300" rx="230" ry="88" transform="rotate(35 300 300)"/>
              <ellipse cx="300" cy="300" rx="230" ry="88" transform="rotate(90 300 300)"/>
              <circle cx="300" cy="300" r="165" opacity=".25"/>
            </g>
            <text x="300" y="359" text-anchor="middle" fill="#F4D03F" font-family="Arial,sans-serif" font-weight="900" font-style="italic" font-size="185" letter-spacing="-20">W.</text>
            <circle class="orbit-dot" cx="488" cy="168" r="9" fill="#F4D03F"/>
            <path d="M42 300h25m466 0h25M300 42v25m0 466v25" stroke="#2E7D9A"/>
          </svg>
          <span class="sculpture-caption">THINK. CREATE. CONNECT.</span>
        </div>
        <div class="mission-copy reveal">
          <h3>Sáng tạo bắt đầu<br>từ việc hiểu bạn.</h3>
          <p>WEBPHN là Creative &amp; Digital Agency đồng hành cùng doanh nghiệp xây dựng bản sắc thương hiệu, nền tảng web tương tác và hệ thống tăng trưởng bền vững.</p>
          <p>Chúng tôi bắt đầu bằng việc lắng nghe bài toán kinh doanh, hành vi khách hàng và nguồn lực thực tế — từ đó kết nối thiết kế, nội dung, công nghệ 3D và performance marketing thành một thể thống nhất.</p>
          <p class="mission-signoff">Mỗi thương hiệu có một câu chuyện riêng.<br><strong>Chúng tôi giúp câu chuyện đó chạm đúng người.</strong></p>
          <a class="text-link" href="<?php echo esc_url( webphn_mission_url() ); ?>" data-magnetic="0.16">Khám phá sứ mệnh WEBPHN<span class="link-line"></span></a>
        </div>
      </div>
      <div class="principles">
        <article class="reveal" data-tilt-card><span class="principle-symbol" aria-hidden="true">◎</span><h3>Hiểu trước khi làm.</h3><p>Khởi đầu từ mục tiêu thương hiệu và hành vi thật của khách hàng.</p></article>
        <article class="reveal" data-tilt-card><span class="principle-symbol" aria-hidden="true">✳</span><h3>Kết nối để hiệu quả.</h3><p>Thiết kế, công nghệ và truyền thông cùng phục vụ một chiến lược.</p></article>
        <article class="reveal" data-tilt-card><span class="principle-symbol" aria-hidden="true">↔</span><h3>Đồng hành sau bàn giao.</h3><p>Đo lường, tinh chỉnh và nâng cấp liên tục theo nhịp phát triển.</p></article>
      </div>
    </section>

    <section id="services" class="services scroll-section" aria-labelledby="services-title">
      <div class="services-pin pin">
        <div class="section-heading">
          <div>
            <div class="section-label"><span class="tiny-spark" aria-hidden="true">✳</span> HỆ SINH THÁI 8 GIẢI PHÁP</div>
            <h2 id="services-title">Một bài toán.<br>Nhiều cách <span class="yellow">kết nối.</span></h2>
          </div>
          <p>Sáng tạo, công nghệ và tăng trưởng.<br>Chọn đúng điểm chạm doanh nghiệp đang cần.</p>
        </div>
        <div class="service-stage" role="region" aria-roledescription="băng chuyền" aria-label="Tám dịch vụ WEBPHN" tabindex="0">
          <article class="service-card is-active" data-index="0" data-cursor="CHI TIẾT">
            <img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-1.webp' ) ); ?>" alt="Thiết kế website thương hiệu" loading="lazy">
            <div class="service-overlay"></div>
            <span class="service-tag">01 · THIẾT KẾ WEBSITE</span>
            <div class="service-card-copy">
              <h3>Khách ghé xem<br>rồi rời đi?</h3>
              <p>Cấu trúc rõ giá trị, hiệu ứng tương tác mượt mà trên mọi màn hình.</p>
              <button class="service-detail" data-service="0">Xem phạm vi &amp; quy trình <span aria-hidden="true">+</span></button>
            </div>
          </article>

          <article class="service-card" data-index="1" data-cursor="CHI TIẾT">
            <img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-2.jpg' ) ); ?>" alt="Thiết kế landing page chuyển đổi" loading="lazy">
            <div class="service-overlay"></div>
            <span class="service-tag">02 · LANDING PAGE CHIẾN DỊCH</span>
            <div class="service-card-copy">
              <h3>Chiến dịch thiếu<br>nơi chuyển đổi?</h3>
              <p>Tập trung một thông điệp sắc bén, dẫn thẳng tới hành động đăng ký.</p>
              <button class="service-detail" data-service="1">Xem phạm vi &amp; quy trình <span aria-hidden="true">+</span></button>
            </div>
          </article>

          <article class="service-card" data-index="2" data-cursor="CHI TIẾT">
            <img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-3.jpg' ) ); ?>" alt="Quay chụp và sản xuất video" loading="lazy">
            <div class="service-overlay"></div>
            <span class="service-tag">03 · QUAY CHỤP &amp; VIDEO</span>
            <div class="service-card-copy">
              <h3>Có chất riêng,<br>chưa thể hiện?</h3>
              <p>Đưa câu chuyện thương hiệu thành khung hình giàu cảm xúc.</p>
              <button class="service-detail" data-service="2">Xem phạm vi &amp; quy trình <span aria-hidden="true">+</span></button>
            </div>
          </article>

          <article class="service-card" data-index="3" data-cursor="CHI TIẾT">
            <img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-4.jpg' ) ); ?>" alt="Quảng cáo đa kênh" loading="lazy">
            <div class="service-overlay"></div>
            <span class="service-tag">04 · QUẢNG CÁO ĐA KÊNH</span>
            <div class="service-card-copy">
              <h3>Đã tiếp cận đúng<br>khách hàng?</h3>
              <p>Kết nối Google, Meta, TikTok theo phễu chuyển đổi và dữ liệu thực.</p>
              <button class="service-detail" data-service="3">Xem phạm vi &amp; quy trình <span aria-hidden="true">+</span></button>
            </div>
          </article>

          <article class="service-card" data-index="4" data-cursor="CHI TIẾT">
            <div class="seo-art" aria-hidden="true">
              <span class="search-mini">Tìm thấy thương hiệu của bạn <i>⌕</i></span>
              <b>Được tìm thấy.<br>Được tin chọn.</b>
              <span class="seo-bars"><i></i><i></i><i></i><i></i><i></i></span>
            </div>
            <div class="service-overlay"></div>
            <span class="service-tag">05 · SEO &amp; LOCAL DISCOVERY</span>
            <div class="service-card-copy">
              <h3>Khách tìm,<br>đã thấy bạn?</h3>
              <p>Chiến lược nội dung tìm kiếm tự nhiên và bản đồ địa phương.</p>
              <button class="service-detail" data-service="4">Xem phạm vi &amp; quy trình <span aria-hidden="true">+</span></button>
            </div>
          </article>

          <article class="service-card" data-index="5" data-cursor="CHI TIẾT">
            <img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-6.jpg' ) ); ?>" alt="Digital PR và truyền thông cộng đồng" loading="lazy">
            <div class="service-overlay"></div>
            <span class="service-tag">06 · DIGITAL PR &amp; COMMUNITY</span>
            <div class="service-card-copy">
              <h3>Muốn thương hiệu<br>được nhắc tên?</h3>
              <p>Lan tỏa câu chuyện đúng ngữ cảnh cộng đồng, tạo niềm tin tự nhiên.</p>
              <button class="service-detail" data-service="5">Xem phạm vi &amp; quy trình <span aria-hidden="true">+</span></button>
            </div>
          </article>

          <article class="service-card" data-index="6" data-cursor="CHI TIẾT">
            <img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-5.jpg' ) ); ?>" alt="Phát triển ứng dụng số" loading="lazy">
            <div class="service-overlay"></div>
            <span class="service-tag">07 · PHÁT TRIỂN ỨNG DỤNG</span>
            <div class="service-card-copy">
              <h3>Cần trải nghiệm<br>riêng cho người dùng?</h3>
              <p>Thiết kế và lập trình Web App / Mobile App tối ưu vận hành thực tế.</p>
              <button class="service-detail" data-service="6">Xem phạm vi &amp; quy trình <span aria-hidden="true">+</span></button>
            </div>
          </article>

          <article class="service-card" data-index="7" data-cursor="CHI TIẾT">
            <div class="hosting-art" aria-hidden="true">
              <div class="server-line"><i></i><i></i><i></i></div>
              <div class="server-line"><i></i><i></i><i></i></div>
              <div class="server-line"><i></i><i></i><i></i></div>
              <span>webphn<span class="yellow">.vn</span></span>
            </div>
            <div class="service-overlay"></div>
            <span class="service-tag">08 · TÊN MIỀN &amp; HẠ TẦNG CLOUD</span>
            <div class="service-card-copy">
              <h3>Nền tảng có<br>đang ổn định?</h3>
              <p>Triển khai tên miền, SSL, máy chủ tốc độ cao và bảo trì chủ động.</p>
              <button class="service-detail" data-service="7">Xem phạm vi &amp; quy trình <span aria-hidden="true">+</span></button>
            </div>
          </article>
        </div>
        <div class="carousel-bottom">
          <span class="motion-hint">CUỘN ĐỂ KHÁM PHÁ 08 DỊCH VỤ</span>
          <div class="carousel-controls">
            <button data-service-step="-1" class="round-button" aria-label="Dịch vụ trước" data-magnetic="0.25"><span class="chevron left"></span></button>
            <span class="carousel-caption" aria-live="polite"><b id="service-current">01</b><span class="caption-slash">/ 08</span><span id="service-name">Thiết kế Website</span></span>
            <button data-service-step="1" class="round-button" aria-label="Dịch vụ tiếp theo" data-magnetic="0.25"><span class="chevron"></span></button>
          </div>
          <span class="service-progress"><i></i></span>
        </div>
      </div>
    </section>

    <section id="work" class="work scroll-section" aria-labelledby="work-title">
      <div class="work-pin pin">
        <canvas class="phn-ink" data-phn-ink="lagoon" aria-hidden="true"></canvas>
        <div class="section-heading">
          <div>
            <div class="section-label"><span class="tiny-spark" aria-hidden="true">✳</span> Ý TƯỞNG THÀNH HÌNH</div>
            <h2 id="work-title">Mỗi thương hiệu.<br>Một <span class="yellow">thế giới riêng.</span></h2>
          </div>
          <div class="work-intro">
            <p>Các hướng art direction &amp; trải nghiệm số<br>được WEBPHN nghiên cứu và thiết kế trọn vẹn.</p>
            <span class="demo-badge">SELECTED EXPLORATIONS · 2026</span>
          </div>
        </div>
        <div class="work-viewport" tabindex="0" role="region" aria-label="Các dự án và concept website">
          <div class="work-track">
            <button class="project" data-project="0" data-cursor="XEM CASE" aria-label="Xem case study Atelier">
              <div class="project-browser" data-tilt-card>
                <div class="browser-toolbar"><span><i></i><i></i><i></i></span><span>atelier · brand flagship</span><span class="browser-plus">+</span></div>
                <div class="project-screen atelier">
                  <img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-5.jpg' ) ); ?>" alt="Website thương hiệu thời trang Atelier" loading="lazy">
                  <div class="mock-nav"><b>ATELIER</b><span>COLLECTIONS &nbsp; LOOKBOOK</span></div>
                  <div class="mock-copy"><span>NGÔN NGỮ THỜI TRANG TỐI GIẢN</span><h3>Mặc theo<br>cách riêng.</h3><span class="mock-pill">KHÁM PHÁ BỘ SƯU TẬP</span></div>
                  <span class="mock-side">MODERN ESSENTIALS / 2026</span>
                </div>
              </div>
              <div class="project-info"><div><h3>ATELIER</h3><p>Thời trang · Art Direction &amp; Flagship Web</p></div><span class="project-open">Xem case study <i>+</i></span></div>
            </button>

            <button class="project" data-project="1" data-cursor="XEM CASE" aria-label="Xem case study Mây trên đồi">
              <div class="project-browser" data-tilt-card>
                <div class="browser-toolbar"><span><i></i><i></i><i></i></span><span>mây trên đồi · hospitality</span><span class="browser-plus">+</span></div>
                <div class="project-screen mountain">
                  <img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/mountain.png' ) ); ?>" alt="Website trải nghiệm lưu trú Mây trên đồi" loading="lazy">
                  <div class="mock-nav"><b>mây trên đồi.</b><span>LƯU TRÚ &nbsp; TRẢI NGHIỆM</span></div>
                  <div class="mock-copy"><span>CHẠM VÀO THIÊN NHIÊN</span><h3>Chạm vào<br>nhịp chậm.</h3><span class="mock-pill">KHÁM PHÁ KHÔNG GIAN</span></div>
                </div>
              </div>
              <div class="project-info"><div><h3>MÂY TRÊN ĐỒI</h3><p>Lưu trú &amp; Du lịch · Storytelling &amp; Booking UX</p></div><span class="project-open">Xem case study <i>+</i></span></div>
            </button>

            <button class="project" data-project="2" data-cursor="XEM CASE" aria-label="Xem case study Luma Studio">
              <div class="project-browser" data-tilt-card>
                <div class="browser-toolbar"><span><i></i><i></i><i></i></span><span>luma studio · creative production</span><span class="browser-plus">+</span></div>
                <div class="project-screen luma">
                  <img src="<?php echo esc_url( get_theme_file_uri( 'assets/reference/service-6.jpg' ) ); ?>" alt="Website portfolio Luma Studio" loading="lazy">
                  <div class="mock-nav"><b>LUMA<br>STUDIO</b><span>WORK &nbsp; STUDIO &nbsp; CONTACT</span></div>
                  <div class="mock-copy"><span>CHÂN DUNG &amp; BẢN SẮC</span><h3>Đẹp theo<br>chất riêng.</h3><span class="mock-pill">TÁC PHẨM CHỌN LỌC</span></div>
                  <span class="mock-side">CREATIVE PEOPLE. REAL STORIES.</span>
                </div>
              </div>
              <div class="project-info"><div><h3>LUMA STUDIO</h3><p>Studio sáng tạo · Interactive Portfolio</p></div><span class="project-open">Xem case study <i>+</i></span></div>
            </button>
          </div>
        </div>
        <div class="work-bottom">
          <span class="motion-hint">CUỘN DỌC. KHÁM PHÁ NGANG.</span>
          <div class="work-progress"><i></i></div>
          <span class="work-count">01 <span>/ 03</span></span>
        </div>
      </div>
    </section>

    <section id="partners" class="partners section-pad" aria-labelledby="partners-title">
      <div class="partners-heading reveal">
        <div class="section-label"><span class="tiny-spark" aria-hidden="true">✳</span> NĂNG LỰC &amp; LĨNH VỰC TRIỂN KHAI</div>
        <h2 id="partners-title">Đa ngành nghề.<br><span class="muted">Cùng chuẩn chỉn chu.</span></h2>
        <p>Từ bản sắc thương hiệu đến nền tảng 3D tương tác,<br>WEBPHN thiết kế giải pháp vừa vặn từng mô hình.</p>
      </div>
      <div class="logo-marquees" aria-label="Các lĩnh vực và năng lực sáng tạo WEBPHN">
        <div class="logo-row"><div class="logo-track"><span class="logo-serif">FASHION &amp; RETAIL</span><span class="logo-heavy">WEBGL 3D<span class="yellow">✳</span></span><span class="logo-light">Hospitality &amp; Stays</span><span class="logo-outline">BRANDING</span><span class="logo-wide">F&amp;B LIFESTYLE</span><span class="logo-serif" aria-hidden="true">FASHION &amp; RETAIL</span><span class="logo-heavy" aria-hidden="true">WEBGL 3D<span class="yellow">✳</span></span><span class="logo-light" aria-hidden="true">Hospitality &amp; Stays</span><span class="logo-outline" aria-hidden="true">BRANDING</span><span class="logo-wide" aria-hidden="true">F&amp;B LIFESTYLE</span></div></div>
        <div class="logo-row reverse"><div class="logo-track"><span class="logo-wide">ART DIRECTION</span><span class="logo-serif">Tech &amp; SaaS</span><span class="logo-heavy">MOTION</span><span class="logo-light">creative production</span><span class="logo-serif">ARCHITECTURE</span><span class="logo-wide" aria-hidden="true">ART DIRECTION</span><span class="logo-serif" aria-hidden="true">Tech &amp; SaaS</span><span class="logo-heavy" aria-hidden="true">MOTION</span><span class="logo-light" aria-hidden="true">creative production</span><span class="logo-serif" aria-hidden="true">ARCHITECTURE</span></div></div>
        <div class="logo-row"><div class="logo-track"><span class="logo-outline">DIGITAL PR</span><span class="logo-serif">Local Discovery</span><span class="logo-wide">PERFORMANCE ADS</span><span class="logo-heavy">UI/UX</span><span class="logo-light">Brand Storytelling</span><span class="logo-outline" aria-hidden="true">DIGITAL PR</span><span class="logo-serif" aria-hidden="true">Local Discovery</span><span class="logo-wide" aria-hidden="true">PERFORMANCE ADS</span><span class="logo-heavy" aria-hidden="true">UI/UX</span><span class="logo-light" aria-hidden="true">Brand Storytelling</span></div></div>
      </div>
      <div class="partners-footer">
        <span class="sample-note">Nghiên cứu chuyên sâu theo đặc thù từng ngành hàng</span>
        <button class="text-link" id="marquee-toggle">Tạm dừng chuyển động<span class="link-line"></span></button>
      </div>
    </section>

    <section id="process" class="process section-pad" aria-labelledby="process-title">
      <div class="process-heading reveal">
        <div class="section-label"><span class="tiny-spark" aria-hidden="true">✳</span> QUY TRÌNH ĐỒNG HÀNH</div>
        <h2 id="process-title">Rõ ràng từng bước.<br>Trọn vẹn <span class="yellow">khi bàn giao.</span></h2>
      </div>
      <div class="process-grid">
        <article class="process-card reveal" data-tilt-card>
          <span class="process-step">01</span>
          <h3>Khám phá &amp; Định vị</h3>
          <p>Phỏng vấn đội ngũ, rà soát thị trường và chốt mục tiêu thương hiệu trước khi vẽ bất kỳ khung hình nào.</p>
          <span class="process-deliverable">Deliverable: Brand Brief &amp; Sitemap</span>
        </article>
        <article class="process-card reveal" data-tilt-card>
          <span class="process-step">02</span>
          <h3>Ý tưởng &amp; Art Direction</h3>
          <p>Xây dựng hệ thống thị giác, bảng màu, typography và kịch bản tương tác 3D tạo bản sắc riêng.</p>
          <span class="process-deliverable">Deliverable: Moodboard &amp; Prototype</span>
        </article>
        <article class="process-card reveal" data-tilt-card>
          <span class="process-step">03</span>
          <h3>Thiết kế &amp; Lập trình 3D/Web</h3>
          <p>Hiện thực hóa giao diện, shader WebGL mượt 60fps, tối ưu tốc độ tải và chuẩn SEO kỹ thuật.</p>
          <span class="process-deliverable">Deliverable: Production Build &amp; QA</span>
        </article>
        <article class="process-card reveal" data-tilt-card>
          <span class="process-step">04</span>
          <h3>Ra mắt &amp; Tăng trưởng</h3>
          <p>Bàn giao quyền quản trị chủ động, gắn đo lường chuyển đổi và tối ưu chiến dịch truyền thông.</p>
          <span class="process-deliverable">Deliverable: Launch &amp; Growth Plan</span>
        </article>
      </div>
    </section>

    <section id="contact" class="contact section-pad" aria-labelledby="contact-title">
      <div class="contact-left reveal">
        <div class="section-label"><span class="tiny-spark" aria-hidden="true">✳</span> BẮT ĐẦU MỘT ĐIỀU MỚI</div>
        <h2 id="contact-title">Bạn đang<br>cần điều gì<span class="yellow">?</span><br><span class="muted">Cùng gỡ.</span></h2>
        <p>Một thương hiệu mới ra mắt, một website cần lột xác với trải nghiệm 3D hay chiến dịch tăng trưởng chuyển đổi.<br>Hãy kể cho WEBPHN nghe bài toán của bạn.</p>
        <div class="contact-meta-list">
          <span><strong>Phản hồi:</strong> Trong vòng 24 giờ làm việc</span>
          <span><strong>Studio:</strong> Vũng Tàu · Làm việc từ xa toàn quốc</span>
        </div>
        <span class="contact-asterisk" aria-hidden="true">✳</span>
      </div>
      <form id="contact-form" class="contact-form reveal">
        <p class="form-intro">Chia sẻ brief ngắn để đội ngũ chuẩn bị phương án phù hợp.</p>
        <input type="text" name="website_url" tabindex="-1" autocomplete="off" class="webphn-honeypot" aria-hidden="true">
        <div class="form-row">
          <label>Họ và tên <span>*</span><input name="name" autocomplete="name" placeholder="Bạn tên là..." required maxlength="100"></label>
          <label>Thương hiệu / Doanh nghiệp<input name="company" autocomplete="organization" placeholder="Tên thương hiệu của bạn" maxlength="160"></label>
        </div>
        <label>Email hoặc Số điện thoại / Zalo <span>*</span><input name="contact" placeholder="Để chúng mình liên hệ lại" required maxlength="160"></label>
        <fieldset>
          <legend>Dịch vụ bạn quan tâm</legend>
          <div class="service-options">
            <label><input type="checkbox" name="services" value="Thiết kế Website"><span>Website</span></label>
            <label><input type="checkbox" name="services" value="Landing Page Chiến dịch"><span>Landing page</span></label>
            <label><input type="checkbox" name="services" value="Quay chụp & Video"><span>Quay chụp &amp; Video</span></label>
            <label><input type="checkbox" name="services" value="Quảng cáo Đa kênh"><span>Quảng cáo</span></label>
            <label><input type="checkbox" name="services" value="SEO & Local Discovery"><span>SEO</span></label>
            <label><input type="checkbox" name="services" value="Digital PR & Community"><span>Digital PR</span></label>
            <label><input type="checkbox" name="services" value="Phát triển Ứng dụng"><span>Ứng dụng</span></label>
            <label><input type="checkbox" name="services" value="Tên miền & Hạ tầng Cloud"><span>Hosting &amp; Cloud</span></label>
          </div>
        </fieldset>
        <div class="form-row">
          <label>Ngân sách dự kiến
            <select name="budget">
              <option value="Cần tư vấn mức phù hợp">Cần tư vấn mức phù hợp</option>
              <option value="Dưới 20 triệu">Dưới 20 triệu</option>
              <option value="20 – 50 triệu">20 – 50 triệu</option>
              <option value="50 – 100 triệu">50 – 100 triệu</option>
              <option value="Trên 100 triệu">Trên 100 triệu</option>
            </select>
          </label>
          <label>Thời gian mong muốn
            <select name="timeline">
              <option value="Linh hoạt">Linh hoạt theo tiến độ chất lượng</option>
              <option value="Trong 2 tuần">Gấp (Trong 2 tuần)</option>
              <option value="1 – 2 tháng">Tiêu chuẩn (1 – 2 tháng)</option>
              <option value="Dài hạn theo quý">Đồng hành dài hạn theo quý</option>
            </select>
          </label>
        </div>
        <label>Bài toán bạn muốn giải quyết<textarea name="message" placeholder="Doanh nghiệp đang gặp điều gì? Bạn muốn khách hàng cảm nhận gì khi chạm vào thương hiệu?" rows="3" maxlength="3000"></textarea></label>
        <div class="form-footer">
          <p>Thông tin được bảo mật hoàn toàn.<br>Gửi trực tiếp tới đội ngũ phụ trách dự án WEBPHN.</p>
          <button class="button button-yellow" type="submit" data-magnetic="0.2" data-cursor="GỬI BRIEF">Gửi Brief dự án <span class="button-star" aria-hidden="true">✳</span></button>
        </div>
      </form>
    </section>

    <?php get_template_part( 'template-parts/site-footer' ); ?>
  </main>
  <dialog id="detail-dialog" class="detail-dialog" aria-labelledby="dialog-title"><button class="dialog-close" aria-label="Đóng cửa sổ">×</button><div id="dialog-content"></div></dialog>
  <div id="toast" class="toast" role="status"></div>
