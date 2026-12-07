(() => {
  'use strict';

  let cleanupFns = [];

  function destroyServices() {
    cleanupFns.forEach(fn => { try { fn(); } catch {} });
    cleanupFns = [];
  }

  function initServices() {
    destroyServices();
    const root = document.getElementById('webphn-services');
    if (!root) return;

    const get = selector => root.querySelector(selector);
    const all = selector => [...root.querySelectorAll(selector)];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const listen = (t, ev, cb, opt) => {
      if (!t) return;
      t.addEventListener(ev, cb, opt);
      cleanupFns.push(() => t.removeEventListener(ev, cb, opt));
    };

    const motionButton = get('.svc-motion');
    let manuallyPaused = false;
    function syncMotion() {
      const paused = manuallyPaused || reduce.matches;
      root.classList.toggle('svc-motion-paused', paused);
      root.toggleAttribute('data-phn-motion-paused', paused);
      if (motionButton) {
        motionButton.hidden = reduce.matches;
        motionButton.setAttribute('aria-pressed', String(paused));
        get('.svc-motion-label').textContent = paused ? 'Bật chuyển động' : 'Dừng chuyển động';
        get('.svc-motion-icon').textContent = paused ? '▷' : 'Ⅱ';
      }
      window.dispatchEvent(new CustomEvent('webphn:motion', { detail: { paused } }));
    }
    listen(motionButton, 'click', () => {
      manuallyPaused = !manuallyPaused;
      syncMotion();
    });
    listen(reduce, 'change', syncMotion);
    syncMotion();

    const chapters = all('.svc-entry[data-service]');
    const rail = get('.svc-rail');
    const heading = document.querySelector('[data-webphn-header]');
    const reader = get('.svc-showcase');
    const markers = new Map(all('.svc-rail a, .svc-index a').map(link => [link, link.hash.slice(1)]));
    const clamp = value => Math.max(-1, Math.min(1, value));
    let current = '';
    let scheduled = 0;
    let pointer = null;
    let previousArt = null;

    function selectChapter(id) {
      if (id === current) return;
      current = id;
      for (const [link, target] of markers) {
        if (target === id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
        if (target === id && link.hasAttribute('data-rail') && rail) {
          const box = link.getBoundingClientRect();
          const bounds = rail.getBoundingClientRect();
          if (box.right > bounds.right - 12) rail.scrollLeft += box.right - bounds.right + 18;
          else if (box.left < bounds.left + 12) rail.scrollLeft += box.left - bounds.left - 18;
        }
      }
    }

    const illustrations = all('.svc-inline-art');
    const sceneObserver = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) target.classList.toggle('svc-in-view', isIntersecting);
    }) : null;
    if (sceneObserver) cleanupFns.push(() => sceneObserver.disconnect());

    function updateChapters() {
      scheduled = 0;
      if (document.hidden) return;
      if (!sceneObserver) {
        for (const art of illustrations) {
          const { top, bottom } = art.getBoundingClientRect();
          art.classList.toggle('svc-in-view', bottom > 0 && top < innerHeight);
        }
      }
      const head = heading ? heading.getBoundingClientRect().bottom : 76;
      const usableTop = head + (rail ? rail.offsetHeight : 0);
      const focusLine = usableTop + (innerHeight - usableTop) * 0.48;
      const bounds = reader.getBoundingClientRect();
      const browsing = bounds.top <= focusLine && bounds.bottom > focusLine;
      root.classList.toggle('svc-browsing', browsing);
      let id = '';
      const moving = !manuallyPaused && !reduce.matches;
      if (bounds.top < innerHeight && bounds.bottom > head) {
        for (const chapter of chapters) {
          const box = chapter.getBoundingClientRect();
          if (box.top <= focusLine && box.bottom > focusLine) id = chapter.id;
          if (moving && box.bottom > 0 && box.top < innerHeight + 32) {
            const depth = clamp((box.top + box.height / 2 - focusLine) / ((box.height + innerHeight - usableTop) / 2));
            chapter.style.setProperty('--svc-depth', depth.toFixed(4));
          }
        }
      }
      selectChapter(id);
      const art = moving && browsing ? pointer?.art : null;
      if (previousArt && previousArt !== art) {
        previousArt.style.removeProperty('--svc-pointer-x');
        previousArt.style.removeProperty('--svc-pointer-y');
      }
      if (art) {
        const box = art.getBoundingClientRect();
        if (box.width && box.height) {
          art.style.setProperty('--svc-pointer-x', clamp((pointer.x - box.left) / box.width * 2 - 1).toFixed(3));
          art.style.setProperty('--svc-pointer-y', clamp((pointer.y - box.top) / box.height * 2 - 1).toFixed(3));
        }
      }
      previousArt = art;
    }

    function scheduleChapters() {
      if (!scheduled && !document.hidden) scheduled = requestAnimationFrame(updateChapters);
    }

    for (const art of illustrations) {
      sceneObserver?.observe(art);
      listen(art, 'pointermove', event => {
        if (event.pointerType === 'touch' || manuallyPaused || reduce.matches) return;
        pointer = { art, x: event.clientX, y: event.clientY };
        scheduleChapters();
      }, { passive: true });
      listen(art, 'pointerleave', () => {
        pointer = null;
        scheduleChapters();
      });
    }

    listen(window, 'scroll', scheduleChapters, { passive: true });
    listen(window, 'resize', scheduleChapters, { passive: true });
    listen(window, 'hashchange', scheduleChapters);
    listen(window, 'pageshow', scheduleChapters);
    listen(window, 'webphn:motion', scheduleChapters);

    function syncVisibility() {
      root.classList.toggle('svc-document-hidden', document.hidden);
      scheduleChapters();
    }
    listen(document, 'visibilitychange', syncVisibility);
    syncVisibility();
    listen(reader, 'toggle', scheduleChapters, true);
    if (document.fonts) document.fonts.ready.then(scheduleChapters);
    scheduleChapters();

    const choice = get('#svc-choice');
    const briefLink = get('#svc-brief-link');
    if (choice && briefLink) {
      const homeContact = briefLink.href;
      function syncBriefLink() {
        const destination = new URL(homeContact);
        if (choice.value) destination.searchParams.set('webphn_service', choice.value);
        briefLink.href = destination.href;
      }
      all('[data-interest]').forEach(link => listen(link, 'click', () => {
        choice.value = link.dataset.interest;
        syncBriefLink();
      }));
      listen(choice, 'change', syncBriefLink);
      listen(window, 'pageshow', syncBriefLink);
      syncBriefLink();
    }
    cleanupFns.push(() => cancelAnimationFrame(scheduled));
  }

  window.WebphnInitServices = initServices;
  window.WebphnDestroyServices = destroyServices;
  initServices();
})();
