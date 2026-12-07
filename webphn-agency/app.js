(function () {
  'use strict';

  let homeCleanup = [];

  function destroyHome() {
    homeCleanup.forEach(fn => { try { fn(); } catch {} });
    homeCleanup = [];
  }

  function initHome() {
    destroyHome();
    const home = document.getElementById('webphn-home');
    if (!home) return;

    const $ = (q, root = home) => root.querySelector(q);
    const $$ = (q, root = home) => [...root.querySelectorAll(q)];
    const clamp = (x, low = 0, high = 1) => Math.max(low, Math.min(high, x));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const homeMotionPaused = () => reduce.matches;

    const listen = (target, ev, cb, opt) => {
      if (!target) return;
      target.addEventListener(ev, cb, opt);
      homeCleanup.push(() => target.removeEventListener(ev, cb, opt));
    };

    const serviceNames = [
      'Thiết kế Website',
      'Landing Page Chiến dịch',
      'Quay chụp & Sản xuất Video',
      'Quảng cáo Đa kênh',
      'SEO & Local Discovery',
      'Digital PR & Community',
      'Phát triển Ứng dụng',
      'Tên miền & Hạ tầng Cloud',
    ];

    const serviceDetails = [
      {
        intro: 'Website Flagship mang bản sắc riêng, kết hợp tương tác 3D/motion mượt mà giúp khách hàng hiểu nhanh giá trị và dễ dàng thực hiện bước tiếp theo.',
        timeline: '3 – 6 tuần',
        items: ['Nghiên cứu cấu trúc nội dung và hành trình người dùng.', 'Thiết kế UI/UX độc quyền theo hệ thống nhận diện thương hiệu.', 'Lập trình responsive, hiệu ứng WebGL/Motion tối ưu 60fps.', 'Thiết lập SEO kỹ thuật, bảo mật và hướng dẫn tự quản trị.'],
      },
      {
        intro: 'Trang đích chuyên biệt cho sản phẩm mới hoặc chiến dịch quảng cáo — cô đọng thông điệp sắc bén để tối đa hóa tỷ lệ chuyển đổi.',
        timeline: '7 – 14 ngày',
        items: ['Xây dựng thông điệp, cấu trúc thuyết phục và CTA rõ ràng.', 'Thiết kế giao diện mobile-first tối ưu cho lưu lượng từ quảng cáo.', 'Kết nối form thu lead tự động và kịch bản theo dõi chuyển đổi.', 'Cài đặt Pixel, GA4 và A/B testing các biến thể nội dung.'],
      },
      {
        intro: 'Biến câu chuyện thương hiệu thành hình ảnh và thước phim giàu cảm xúc, đồng bộ giữa website flagship và các nền tảng video ngắn.',
        timeline: '1 – 3 tuần',
        items: ['Phát triển ý tưởng sáng tạo, kịch bản và storyboard chi tiết.', 'Sản xuất ảnh sản phẩm, chân dung đội ngũ và không gian doanh nghiệp.', 'Quay dựng Brand Film, Reels, TikTok và YouTube Shorts 4K.', 'Hậu kỳ chỉnh màu điện ảnh, âm thanh và xuất đa định dạng.'],
      },
      {
        intro: 'Triển khai chiến dịch quảng cáo Google, Meta và TikTok gắn chặt giữa creative thu hút và dữ liệu chuyển đổi thực tế.',
        timeline: 'Theo chiến dịch / Hàng tháng',
        items: ['Hoạch định kênh, tệp đối tượng và phân bổ ngân sách tối ưu.', 'Sản xuất đa dạng creative thử nghiệm góc tiếp cận.', 'Theo dõi chỉ số CPA, CPL, ROAS theo thời gian thực.', 'Báo cáo minh bạch và điều chỉnh liên tục theo dữ liệu.'],
      },
      {
        intro: 'Giúp khách hàng chủ động tìm thấy doanh nghiệp qua nội dung chuyên sâu và thông tin địa phương chính xác trên Google Search & Maps.',
        timeline: '2 – 6 tháng',
        items: ['Audit kỹ thuật website và nghiên cứu bộ từ khóa theo nhu cầu thật.', 'Xây dựng hệ thống topic cluster và bài viết chuyên môn giá trị.', 'Tối ưu schema markup, tốc độ tải và cấu trúc on-page.', 'Hoàn thiện Google Business Profile tăng lượt chỉ đường và gọi điện.'],
      },
      {
        intro: 'Lan tỏa câu chuyện thương hiệu đúng ngữ cảnh cộng đồng, nuôi dưỡng sự tin tưởng tự nhiên và lắng nghe phản hồi thật từ thị trường.',
        timeline: 'Theo đợt ra mắt / Hàng tháng',
        items: ['Tuyển chọn cộng đồng, hội nhóm và kênh thảo luận phù hợp định vị.', 'Biên soạn tuyến bài chia sẻ giá trị, hỏi đáp minh bạch.', 'Điều phối tương tác đúng giọng điệu thương hiệu.', 'Tổng hợp insight khách hàng phục vụ cải tiến sản phẩm.'],
      },
      {
        intro: 'Thiết kế và phát triển Web App / Mobile App tinh gọn, bám sát thao tác thực tế để tối ưu trải nghiệm khách hàng và vận hành nội bộ.',
        timeline: '4 – 10 tuần',
        items: ['Phân tích bài toán, thiết kế luồng người dùng và UI System.', 'Lập trình tính năng cốt lõi, API kết nối CRM/Thanh toán.', 'Kiểm thử toàn diện luồng sử dụng trên đa thiết bị.', 'Bàn giao mã nguồn, tài liệu kỹ thuật và đào tạo vận hành.'],
      },
      {
        intro: 'Hạ tầng tên miền chính chủ, cloud server tốc độ cao và cơ chế sao lưu chủ động để mọi nền tảng số vận hành ổn định 24/7.',
        timeline: '1 – 3 ngày',
        items: ['Tư vấn đăng ký tên miền thương hiệu chính chủ.', 'Cấu hình cloud hosting, CDN và chứng chỉ bảo mật HTTPS/SSL.', 'Thiết lập cache, tường lửa và cơ chế sao lưu tự động.', 'Bàn giao toàn quyền quản trị và nhắc lịch gia hạn định kỳ.'],
      },
    ];

    const header = document.querySelector('[data-webphn-header]');
    const serviceSection = $('#services');
    const stage = $('.service-stage');
    const serviceCards = $$('.service-card');
    const serviceIds = serviceCards.map(card => Number($('.service-detail', card).dataset.service));
    const serviceButtons = serviceCards.map(card => $('.service-detail', card));
    const serviceNumber = $('#service-current');
    const serviceName = $('#service-name');
    const serviceBar = $('.service-progress i');
    const previousService = $('[data-service-step="-1"]');
    const nextService = $('[data-service-step="1"]');
    const workSection = $('#work');
    const workViewport = $('.work-viewport');
    const workTrack = $('.work-track');
    const projects = $$('.project');
    const workCount = $('.work-count');
    const workBar = $('.work-progress i');
    const needSection = $('#needs');
    const needPanel = $('#need-panel');

    const directed = () => innerWidth > 760 && innerHeight > 530 && !reduce.matches;
    const navHeight = () => header ? Math.max(header.offsetHeight, header.getBoundingClientRect().bottom) : 76;

    let serviceActive = -1, projectActive = -1, frame = 0, lastFrameTime = 0;
    let geometryDirty = true, snapOnMeasure = true, mode = directed();
    let currentService = 0, currentWork = 0, currentNeedTilt = 0, pointerTilt = 0, currentPointerTilt = 0;
    let geometry = {};

    function updateServiceCaption(index) {
      if (serviceActive === index) return;
      serviceActive = index;
      serviceNumber.textContent = String(index + 1).padStart(2, '0');
      serviceName.textContent = serviceNames[serviceIds[index]];
      previousService.disabled = index === 0;
      nextService.disabled = index === serviceCards.length - 1;
      serviceCards.forEach((card, i) => {
        card.classList.toggle('is-active', index === i);
        serviceButtons[i].tabIndex = mode && Math.abs(i - index) > 1 ? -1 : 0;
      });
      serviceBar.style.transform = `scaleX(${index + 1})`;
    }

    function updateProjectCaption(progress) {
      const index = Math.round(progress * (projects.length - 1));
      if (index !== projectActive) {
        projectActive = index;
        workCount.firstChild.textContent = `${String(index + 1).padStart(2, '0')} `;
      }
      workBar.style.transform = `scaleX(${1 + progress * 2})`;
    }

    function measureGeometry() {
      const nextMode = directed();
      if (nextMode !== mode) {
        mode = nextMode;
        workViewport.scrollLeft = 0;
        stage.scrollLeft = 0;
        workTrack.style.removeProperty('transform');
        [...serviceCards, ...projects].forEach(node => {
          node.style.removeProperty('transform');
          node.style.removeProperty('opacity');
          node.style.removeProperty('z-index');
        });
        serviceActive = -1;
      }
      const y = scrollY;
      const nav = navHeight();
      const serviceRect = serviceSection.getBoundingClientRect();
      const workRect = workSection.getBoundingClientRect();
      const needRect = needSection.getBoundingClientRect();
      geometry = {
        serviceStart: y + serviceRect.top - nav,
        serviceTravel: Math.max(1, serviceSection.offsetHeight - $('.pin', serviceSection).offsetHeight),
        workStart: y + workRect.top - nav,
        workTravel: Math.max(1, workSection.offsetHeight - $('.pin', workSection).offsetHeight),
        distance: Math.max(0, workTrack.scrollWidth - workViewport.clientWidth),
        viewportWidth: workViewport.clientWidth,
        projectCenters: projects.map(p => p.offsetLeft + p.offsetWidth / 2),
        spacing: Math.min(stage.clientWidth * 0.385, 575),
        needStart: y + needRect.top - innerHeight,
        needTravel: Math.max(1, needRect.height + innerHeight),
      };
      geometryDirty = false;
    }

    function renderService(progress) {
      const position = progress * (serviceCards.length - 1);
      const vel = window.WebphnExperience ? clamp(window.WebphnExperience.getVelocity() / 2200, -1, 1) : 0;
      serviceCards.forEach((card, index) => {
        const gap = index - position;
        const distance = Math.abs(gap);
        const bend = clamp(gap, -1.65, 1.65);
        const depth = -Math.min(distance, 3) * 115;
        card.style.transform = `translate(-50%,-50%) translate3d(${gap * geometry.spacing}px,${Math.min(distance, 2) * 5}px,${depth}px) rotateY(${(-bend * 13 + vel * 4).toFixed(2)}deg) rotateX(${Math.min(distance, 2) * 1.1}deg) scale(${1 - Math.min(distance, 2) * 0.035})`;
        card.style.opacity = String(1 - Math.min(0.82, distance * 0.28));
        card.style.zIndex = String(30 - Math.min(29, Math.round(distance * 5)));
      });
      updateServiceCaption(Math.round(position));
    }

    function renderWork(progress) {
      const offset = geometry.distance * progress;
      const vel = window.WebphnExperience ? clamp(window.WebphnExperience.getVelocity() / 2000, -1, 1) : 0;
      workTrack.style.transform = `translate3d(${-offset}px,0,0) skewX(${(-vel * 1.4).toFixed(2)}deg)`;
      projects.forEach((project, i) => {
        const gap = clamp((geometry.projectCenters[i] - offset - geometry.viewportWidth / 2) / (geometry.viewportWidth * 0.7), -1.5, 1.5);
        const bend = homeMotionPaused() ? 0 : gap;
        project.style.transform = `perspective(1300px) translate3d(0,${Math.abs(bend) * 10}px,${-Math.abs(bend) * 52}px) rotateY(${-bend * 14}deg)`;
      });
      updateProjectCaption(progress);
    }

    function paint(time = performance.now()) {
      frame = 0;
      const dt = Math.min(40, Math.max(1, time - (lastFrameTime || time - 16)));
      lastFrameTime = time;
      const measured = geometryDirty;
      if (measured) measureGeometry();
      const y = scrollY;
      const targetService = clamp((y - geometry.serviceStart) / geometry.serviceTravel);
      const targetWork = clamp((y - geometry.workStart) / geometry.workTravel);
      const targetTilt = (clamp((y - geometry.needStart) / geometry.needTravel) - 0.5) * 14;
      if (snapOnMeasure) {
        currentService = targetService;
        currentWork = targetWork;
        currentNeedTilt = targetTilt;
        snapOnMeasure = false;
      }
      const alpha = homeMotionPaused() ? 1 : 1 - Math.exp(-dt / 105);
      currentService += (targetService - currentService) * alpha;
      currentWork += (targetWork - currentWork) * alpha;
      currentNeedTilt += (targetTilt - currentNeedTilt) * alpha;
      currentPointerTilt += (pointerTilt - currentPointerTilt) * alpha;
      if (Math.abs(targetService - currentService) < 0.0001) currentService = targetService;
      if (Math.abs(targetWork - currentWork) < 0.0001) currentWork = targetWork;

      if (y < 150) document.querySelectorAll('.webphn-desktop-nav a').forEach(link => link.classList.remove('is-active'));

      if (mode) {
        renderService(currentService);
        renderWork(currentWork);
        needPanel.style.setProperty('--need-scroll-tilt', `${currentNeedTilt.toFixed(3)}deg`);
        needPanel.style.setProperty('--need-pointer-x', `${currentPointerTilt.toFixed(3)}deg`);
      } else if (measured || serviceActive < 0) {
        const center = stage.scrollLeft + stage.clientWidth / 2;
        const distances = serviceCards.map(card => Math.abs(card.offsetLeft + card.clientWidth / 2 - center));
        updateServiceCaption(distances.indexOf(Math.min(...distances)));
        updateProjectCaption(clamp(workViewport.scrollLeft / Math.max(1, workTrack.scrollWidth - workViewport.clientWidth)));
      }
      const unsettled = mode && (Math.abs(targetService - currentService) > 0.0001 || Math.abs(targetWork - currentWork) > 0.0001 || Math.abs(targetTilt - currentNeedTilt) > 0.01 || Math.abs(pointerTilt - currentPointerTilt) > 0.01);
      if (unsettled && !document.hidden) frame = requestAnimationFrame(paint);
      else lastFrameTime = 0;
    }

    function schedule() { if (!frame && !document.hidden) frame = requestAnimationFrame(paint); }
    function remeasure() { geometryDirty = true; snapOnMeasure = true; schedule(); }

    function goService(index, options = {}) {
      index = clamp(index, 0, serviceCards.length - 1);
      if (geometryDirty) measureGeometry();
      if (mode) {
        if (options.instant || reduce.matches) currentService = index / (serviceCards.length - 1);
        const dest = geometry.serviceStart + geometry.serviceTravel * index / (serviceCards.length - 1);
        if (window.WebphnExperience && !options.instant) window.WebphnExperience.scrollTo(dest);
        else scrollTo({ top: dest, behavior: options.navigate && !reduce.matches ? 'smooth' : 'instant' });
        schedule();
      } else {
        const card = serviceCards[index];
        if (options.navigate) serviceSection.scrollIntoView({ behavior: reduce.matches ? 'instant' : 'smooth' });
        stage.scrollTo({ left: card.offsetLeft - (stage.clientWidth - card.clientWidth) / 2, behavior: options.instant || reduce.matches ? 'instant' : 'smooth' });
        updateServiceCaption(index);
      }
    }

    function goServiceById(id) { goService(serviceIds.indexOf(id), { navigate: true }); }

    $$('[data-service-step]').forEach(btn => listen(btn, 'click', () => goService(serviceActive + Number(btn.dataset.serviceStep))));
    listen(stage, 'keydown', event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        goService(serviceActive + (event.key === 'ArrowRight' ? 1 : -1), { instant: true });
      }
    });
    listen(stage, 'scroll', () => {
      if (mode) return;
      const center = stage.scrollLeft + stage.clientWidth / 2;
      const distances = serviceCards.map(card => Math.abs(card.offsetLeft + card.clientWidth / 2 - center));
      updateServiceCaption(distances.indexOf(Math.min(...distances)));
    }, { passive: true });
    serviceButtons.forEach((button, i) => listen(button, 'focus', () => {
      if (mode && i !== serviceActive && button.matches(':focus-visible')) goService(i, { instant: true });
    }));
    listen(workViewport, 'scroll', () => {
      if (!mode) updateProjectCaption(clamp(workViewport.scrollLeft / Math.max(1, workTrack.scrollWidth - workViewport.clientWidth)));
    }, { passive: true });
    projects.forEach((project, i) => listen(project, 'focus', () => {
      if (!mode || !project.matches(':focus-visible')) return;
      if (geometryDirty) measureGeometry();
      currentWork = i / (projects.length - 1);
      scrollTo({ top: geometry.workStart + geometry.workTravel * currentWork, behavior: 'instant' });
      schedule();
    }));

    listen(window, 'scroll', schedule, { passive: true });
    listen(window, 'resize', remeasure);
    listen(reduce, 'change', remeasure);
    listen(document, 'visibilitychange', () => {
      if (document.hidden) { cancelAnimationFrame(frame); frame = 0; lastFrameTime = 0; } else remeasure();
    });

    const geometryObserver = new ResizeObserver(remeasure);
    [needSection, $('#about'), $('.services-pin'), $('.work-pin')].filter(Boolean).forEach(node => geometryObserver.observe(node));
    homeCleanup.push(() => geometryObserver.disconnect());

    document.fonts?.ready.then(remeasure);
    const nearObserver = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('motion-near', e.isIntersecting)), { rootMargin: '180px' });
    [serviceSection, workSection].filter(Boolean).forEach(node => nearObserver.observe(node));
    homeCleanup.push(() => nearObserver.disconnect());

    listen(needPanel, 'pointermove', event => {
      if (!mode || event.pointerType === 'touch') return;
      const rect = needPanel.getBoundingClientRect();
      pointerTilt = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5) * 12;
      schedule();
    });
    listen(needPanel, 'pointerleave', () => { pointerTilt = 0; schedule(); });

    homeCleanup.push(() => cancelAnimationFrame(frame));
    measureGeometry();
    paint();
    window.WebphnOrbit?.mount($('.brand-sculpture'));

    /* Needs Tabs */
    const needsData = [
      { kicker: 'HÌNH ẢNH & CÂU CHUYỆN', outcome: 'Thể hiện chất riêng.<br>Để khách hàng nhận ra bạn.', problem: 'Bạn có giá trị riêng, nhưng hình ảnh và trải nghiệm số chưa truyền tải được tầm vóc đó.', services: [2, 0], tile: 'Được nhớ đến.', word: 'creative.', message: 'Tôi muốn hình ảnh và website thể hiện rõ chất riêng thương hiệu hơn.' },
      { kicker: 'TỪ QUAN TÂM ĐẾN HÀNH ĐỘNG', outcome: 'Khách hiểu giá trị.<br>Dễ thực hiện bước tiếp theo.', problem: 'Khách đã quan tâm, nhưng thông điệp và trang đích chưa dẫn đến cuộc trò chuyện hay yêu cầu tư vấn.', services: [1, 3], tile: 'Dễ hành động.', word: 'conversion.', message: 'Tôi đang có lượt xem nhưng ít khách liên hệ. Tôi muốn tối ưu chuyển đổi.' },
      { kicker: 'HIỆN DIỆN ĐÚNG NƠI', outcome: 'Xuất hiện ở nơi<br>khách hàng đang tìm kiếm.', problem: 'Sản phẩm và dịch vụ đã sẵn sàng, nhưng khách hàng tìm kiếm trên Google hay cộng đồng vẫn chưa thấy bạn.', services: [4, 5], tile: 'Được tìm thấy.', word: 'discovery.', message: 'Tôi muốn khách hàng phù hợp dễ tìm thấy doanh nghiệp qua SEO và truyền thông.' },
      { kicker: 'NỀN TẢNG & VẬN HÀNH', outcome: 'Nền tảng vững vàng.<br>Bớt những việc phải lo.', problem: 'Website khó cập nhật, quy trình thủ công rời rạc hoặc hạ tầng thiếu người theo dõi kỹ thuật.', services: [6, 7], tile: 'Vận hành tốt.', word: 'connected.', message: 'Tôi cần giải pháp ứng dụng / hạ tầng ổn định để dễ quản lý và mở rộng hơn.' },
    ];

    const needTabs = $$('[data-need]');
    let selectedNeed = 0;
    function selectNeed(index, focus = false) {
      selectedNeed = index;
      const data = needsData[index];
      needTabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; });
      needPanel.setAttribute('aria-labelledby', `need-tab-${index}`);
      needPanel.dataset.active = String(index);
      $('.need-kicker').textContent = data.kicker;
      $('#need-outcome').innerHTML = data.outcome;
      $('#need-problem').textContent = data.problem;
      $('.tile-front>b').textContent = data.tile;
      $('.tile-middle>b').textContent = data.word;
      $('#need-services').innerHTML = data.services.map(id => `<button data-need-service="${id}">${serviceNames[id]}</button>`).join('');
      if (focus) needTabs[index].focus({ preventScroll: true });
    }

    needTabs.forEach((tab, index) => {
      listen(tab, 'click', () => selectNeed(index));
      listen(tab, 'keydown', event => {
        let next = index;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % needTabs.length;
        else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + needTabs.length) % needTabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = needTabs.length - 1;
        else return;
        event.preventDefault();
        selectNeed(next, true);
      });
    });

    listen($('#need-services'), 'click', event => {
      const button = event.target.closest('[data-need-service]');
      if (button) goServiceById(Number(button.dataset.needService));
    });

    listen($('#need-contact'), 'click', () => {
      needsData[selectedNeed].services.forEach(id => {
        const input = $$('.service-options input')[id];
        if (input) input.checked = true;
      });
      const message = $('[name="message"]');
      if (message && !message.value.trim()) message.value = needsData[selectedNeed].message;
      const target = $('#contact');
      if (window.WebphnExperience && target) {
        const navH = navHeight();
        window.WebphnExperience.scrollTo(window.scrollY + target.getBoundingClientRect().top - navH);
      } else {
        target?.scrollIntoView({ behavior: reduce.matches ? 'instant' : 'smooth' });
      }
    });

    /* Scroll Reveal */
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); revealObserver.unobserve(entry.target); }
    }), { threshold: 0.08 });
    $$('.reveal').forEach(node => revealObserver.observe(node));
    homeCleanup.push(() => revealObserver.disconnect());

    /* Pre-select service from ?webphn_service= */
    const requestedService = new URLSearchParams(location.search).get('webphn_service');
    const briefServices = new Map([
      ['website', 'Thiết kế Website'],
      ['landing-page', 'Landing Page Chiến dịch'],
      ['video', 'Quay chụp & Video'],
      ['quang-cao', 'Quảng cáo Đa kênh'],
      ['seo', 'SEO & Local Discovery'],
      ['seeding', 'Digital PR & Community'],
      ['ung-dung', 'Phát triển Ứng dụng'],
      ['ten-mien-hosting', 'Tên miền & Hạ tầng Cloud'],
    ]);
    if (briefServices.has(requestedService)) {
      const selected = briefServices.get(requestedService);
      const checkbox = $$('.service-options input').find(input => input.value === selected);
      if (checkbox) checkbox.checked = true;
      const message = $('[name="message"]');
      if (message && !message.value.trim()) message.value = 'Mình muốn trao đổi về giải pháp ' + selected + '.';
    }

    /* Marquee & Motion Sync */
    const marquee = $('.logo-marquees');
    const marqueeToggle = $('#marquee-toggle');
    function syncMarqueeToggle() {
      if (!marqueeToggle || !marquee) return;
      const groupPaused = homeMotionPaused();
      marqueeToggle.disabled = groupPaused;
      marqueeToggle.firstChild.textContent = groupPaused ? 'Chuyển động đã tạm dừng' :
        (marquee.classList.contains('paused') ? 'Tiếp tục chuyển động' : 'Tạm dừng chuyển động');
    }
    function syncHomeMotion() {
      const paused = homeMotionPaused();
      if (paused) home.dataset.phnMotionPaused = 'true';
      else home.removeAttribute('data-phn-motion-paused');
      window.dispatchEvent(new CustomEvent('webphn:motion', { detail: { paused } }));
      syncMarqueeToggle();
      schedule();
    }
    listen(reduce, 'change', syncHomeMotion);
    listen(marqueeToggle, 'click', () => {
      marquee.classList.toggle('paused');
      syncMarqueeToggle();
    });
    syncHomeMotion();

    /* Modals: Services & Rich Case Studies */
    const dialog = $('#detail-dialog');
    const dialogContent = $('#dialog-content');
    function openDialog(html) {
      dialogContent.innerHTML = html;
      document.body.classList.add('dialog-open');
      dialog.showModal();
    }
    function closeDialog() { dialog.close(); }
    listen($('.dialog-close'), 'click', closeDialog);
    listen(dialog, 'close', () => document.body.classList.remove('dialog-open'));
    listen(dialog, 'click', e => {
      const rect = dialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) closeDialog();
    });

    $$('[data-service]').forEach(button => listen(button, 'click', () => {
      const i = Number(button.dataset.service);
      const detail = serviceDetails[i];
      if (!detail) return;
      openDialog(`
        <span class="section-label">GIẢI PHÁP WEBPHN · 0${i + 1}</span>
        <h2 id="dialog-title">${serviceNames[i]}</h2>
        <div class="case-meta-row"><span>Thời gian dự kiến: ${detail.timeline}</span><span>Bàn giao trọn gói</span></div>
        <p>${detail.intro}</p>
        <ul>${detail.items.map(item => `<li>${item}</li>`).join('')}</ul>
        <button class="button button-yellow" id="service-to-contact">Trao đổi giải pháp này <span aria-hidden="true">✳</span></button>
      `);
      $('#service-to-contact')?.addEventListener('click', () => {
        closeDialog();
        const input = $$('.service-options input')[i];
        if (input) input.checked = true;
        const target = $('#contact');
        if (window.WebphnExperience && target) {
          window.WebphnExperience.scrollTo(window.scrollY + target.getBoundingClientRect().top - navHeight());
        } else {
          target?.scrollIntoView({ behavior: reduce.matches ? 'instant' : 'smooth' });
        }
      });
    }));

    const caseStudies = [
      {
        title: 'ATELIER — Flagship Thời trang',
        sector: 'Fashion & Lifestyle',
        year: '2026',
        role: 'Brand Direction · UI/UX · Motion Web',
        challenge: 'Khách hàng thời trang cao cấp thường rời trang nhanh nếu giao diện rập khuôn sàn TMĐT, thiếu không gian tôn vinh chất liệu và phom dáng.',
        direction: 'Kiến tạo trải nghiệm lookbook toàn màn hình với nhịp typography tương phản lớn, chuyển cảnh mượt và điểm chạm mua hàng tinh giản.',
        deliverables: ['Hệ thống Art Direction & Typography', 'Website Flagship & Lookbook tương tác', 'Tối ưu hiển thị Mobile & Tốc độ tải'],
        palette: ['#0E1418', '#EAE6DC', '#C8A96A', '#2B3A42'],
      },
      {
        title: 'MÂY TRÊN ĐỒI — Hospitality',
        sector: 'Lưu trú & Du lịch trải nghiệm',
        year: '2026',
        role: 'Storytelling · Booking UX · Visual System',
        challenge: 'Các website khu nghỉ dưỡng thường nhồi nhét bảng giá phòng khiến du khách mất cảm hứng trước khi kịp cảm nhận không gian thiên nhiên.',
        direction: 'Dẫn dắt hành trình từ cảm xúc bình yên của sương núi và ánh sáng tự nhiên, rồi đặt luồng đặt phòng một chạm ở đúng điểm rơi cảm hứng.',
        deliverables: ['Chiến lược kể chuyện điểm đến', 'Giao diện trải nghiệm & luồng Đặt phòng', 'Tối ưu Local SEO & Google Maps'],
        palette: ['#091D24', '#DFECE9', '#2E7D9A', '#F4D03F'],
      },
      {
        title: 'LUMA STUDIO — Portfolio Sáng tạo',
        sector: 'Creative Production',
        year: '2026',
        role: 'Identity · Interactive Portfolio · Showreel',
        challenge: 'Studio quay chụp cần một nền tảng tôn vinh khung hình nghệ thuật và chân dung nhân vật mà không bị giao diện lấn át tác phẩm.',
        direction: 'Sử dụng bố cục tối giản, chữ dọc editorial kết hợp hiệu ứng cuộn ngang và chiếu sáng tinh tế để mỗi dự án nổi bật như một triển lãm.',
        deliverables: ['Nhận diện số & Showreel Layout', 'Website Portfolio tương tác mượt', 'Hệ quản trị dự án linh hoạt'],
        palette: ['#080B0D', '#F2EFE6', '#98A8B0', '#D9B94E'],
      },
    ];

    projects.forEach((project, i) => listen(project, 'click', () => {
      const cs = caseStudies[i];
      if (!cs) return;
      openDialog(`
        <span class="section-label">CASE STUDY · ${cs.sector.toUpperCase()}</span>
        <h2 id="dialog-title">${cs.title}</h2>
        <div class="case-meta-row">
          <span>${cs.role}</span>
          <span>Năm ${cs.year}</span>
        </div>
        ${$('.project-browser', project).outerHTML}
        <div class="case-grid">
          <div><h4>Bài toán đặt ra</h4><p>${cs.challenge}</p></div>
          <div><h4>Định hướng giải pháp</h4><p>${cs.direction}</p></div>
        </div>
        <div class="case-swatches"><span>Bảng màu định hướng:</span>${cs.palette.map(hex => `<i style="background:${hex}" title="${hex}"></i>`).join('')}</div>
        <ul>${cs.deliverables.map(item => `<li>${item}</li>`).join('')}</ul>
        <button class="button button-yellow" id="project-to-contact">Tôi muốn hướng thiết kế tương tự <span aria-hidden="true">✳</span></button>
      `);
      $('#project-to-contact')?.addEventListener('click', () => {
        closeDialog();
        const firstOpt = $$('.service-options input')[0];
        if (firstOpt) firstOpt.checked = true;
        const msg = $('[name="message"]');
        if (msg) msg.value = `Tôi muốn trao đổi về hướng thiết kế tương tự Case Study ${cs.title}.`;
        const target = $('#contact');
        if (window.WebphnExperience && target) {
          window.WebphnExperience.scrollTo(window.scrollY + target.getBoundingClientRect().top - navHeight());
        } else {
          target?.scrollIntoView({ behavior: reduce.matches ? 'instant' : 'smooth' });
        }
      });
    }));

    /* Toast & Real AJAX Brief Submission */
    let toastTimer;
    function toast(message) {
      const target = $('#toast');
      if (!target) return;
      target.textContent = message;
      target.classList.add('visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => target.classList.remove('visible'), 4500);
    }

    const contactForm = $('#contact-form');
    listen(contactForm, 'submit', async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const contact = String(data.get('contact') || '').trim();
      if (!name || !contact) {
        toast('Bạn vui lòng điền họ tên và thông tin liên hệ nhé.');
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Đang gửi brief... <span class="button-star" aria-hidden="true">✳</span>';

      const selectedServices = data.getAll('services');
      const company = String(data.get('company') || '').trim() || 'Chưa cung cấp';
      const budget = String(data.get('budget') || 'Cần tư vấn mức phù hợp');
      const timeline = String(data.get('timeline') || 'Linh hoạt');
      const message = String(data.get('message') || '').trim() || 'Chưa cung cấp';

      let submittedRemote = false;
      let refCode = 'WP-' + String(Date.now()).slice(-5);

      if (window.webphnConfig?.ajaxUrl && window.webphnConfig?.nonce) {
        try {
          const payload = new FormData();
          payload.append('action', 'webphn_submit_brief');
          payload.append('nonce', window.webphnConfig.nonce);
          payload.append('name', name);
          payload.append('company', company);
          payload.append('contact', contact);
          payload.append('budget', budget);
          payload.append('timeline', timeline);
          payload.append('message', message);
          payload.append('website_url', String(data.get('website_url') || ''));
          selectedServices.forEach(s => payload.append('services[]', s));

          const res = await fetch(window.webphnConfig.ajaxUrl, {
            method: 'POST',
            credentials: 'same-origin',
            body: payload,
          });
          const json = await res.json();
          if (json?.success) {
            submittedRemote = true;
            if (json.data?.ref) refCode = json.data.ref;
          }
        } catch {
          submittedRemote = false;
        }
      }

      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;

      const brief = [
        `BRIEF DỰ ÁN WEBPHN · MÃ ${refCode}`,
        '',
        `Họ tên: ${name}`,
        `Thương hiệu: ${company}`,
        `Liên hệ: ${contact}`,
        `Dịch vụ: ${selectedServices.join(', ') || 'Cần tư vấn thêm'}`,
        `Ngân sách dự kiến: ${budget}`,
        `Thời gian mong muốn: ${timeline}`,
        '',
        'BÀI TOÁN DỰ ÁN',
        message,
      ].join('\n');

      const statusHeading = submittedRemote
        ? 'Đã tiếp nhận Brief dự án.'
        : 'Brief đã sẵn sàng gửi đến WEBPHN.';
      const statusCopy = submittedRemote
        ? `Cảm ơn ${name}! Yêu cầu của bạn (mã <strong>${refCode}</strong>) đã được ghi nhận vào hệ thống WEBPHN. Đội ngũ phụ trách sẽ phản hồi trong vòng 24 giờ làm việc.`
        : 'Bạn có thể lưu hoặc sao chép nhanh bản tóm tắt bên dưới để gửi cho đội ngũ tư vấn của chúng tôi.';

      openDialog(`
        <span class="section-label">XÁC NHẬN BRIEF · ${refCode}</span>
        <h2 id="dialog-title">${statusHeading}</h2>
        <p>${statusCopy}</p>
        <pre class="brief-preview"></pre>
        <div class="dialog-actions">
          <button class="button button-yellow" id="copy-brief">Sao chép bản tóm tắt</button>
          <button class="button button-outline" id="download-brief">Tải về tệp .TXT</button>
        </div>
      `);
      $('.brief-preview').textContent = brief;

      if (submittedRemote) {
        form.reset();
        toast(`Đã gửi brief ${refCode} thành công!`);
      }

      $('#download-brief')?.addEventListener('click', () => {
        const url = URL.createObjectURL(new Blob(['\ufeff' + brief], { type: 'text/plain;charset=utf-8' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = `WEBPHN-brief-${refCode}.txt`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        toast('Đã tải tệp brief dự án.');
      });

      $('#copy-brief')?.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(brief);
          toast('Đã sao chép nội dung brief.');
        } catch {
          const selection = getSelection();
          const range = document.createRange();
          range.selectNodeContents($('.brief-preview'));
          selection.removeAllRanges();
          selection.addRange(range);
          toast('Nội dung đã được chọn. Bạn có thể sao chép thủ công.');
        }
      });
    });
  }

  window.WebphnInitHome = initHome;
  window.WebphnDestroyHome = destroyHome;
  initHome();
})();
