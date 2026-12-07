(() => {
  'use strict';

  let cleanupFns = [];

  function destroyMission() {
    cleanupFns.forEach(fn => { try { fn(); } catch {} });
    cleanupFns = [];
  }

  function initMission() {
    destroyMission();
    const root = document.getElementById('webphn-mission');
    if (!root) return;

    const mobile = window.matchMedia('(max-width: 700px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const button = root.querySelector('#ms-motion-toggle');
    const header = document.querySelector('[data-webphn-header]');
    const deck = root.querySelector('.ms-values');
    const panel = deck.querySelector('.ms-wrap');
    const large = matchMedia('(min-width: 920px) and (min-height: 650px)');
    const photos = [...root.querySelectorAll('[data-ms-depth]')];
    const seats = [...deck.querySelectorAll('.ms-card-seat')];
    const timeline = root.querySelector('.ms-timeline');
    const milestones = [...timeline.querySelectorAll('li')];
    const spirit = root.querySelector('.ms-spirit h2');
    const words = [...spirit.querySelectorAll('.ms-spirit-word')];
    const outcomes = [...root.querySelectorAll('.ms-outcome-list article')];
    const preferenceKey = 'webphn.mission.motion';
    const clamp = value => Math.max(0, Math.min(1, value));
    const listen = (t, ev, cb, opt) => {
      if (!t) return;
      t.addEventListener(ev, cb, opt);
      cleanupFns.push(() => t.removeEventListener(ev, cb, opt));
    };

    let choice = null;
    try { choice = sessionStorage.getItem(preferenceKey); } catch {}
    let enabled = false;
    let frame = 0;
    let scrollDirty = true;
    let layoutDirty = true;
    let lastTime = 0;

    function fraction(node, name, value) {
      const next = value.toFixed(4);
      if (node.style.getPropertyValue(name) !== next) node.style.setProperty(name, next);
    }
    function reveal(node, progress) {
      const amount = clamp(progress);
      fraction(node, '--ms-reveal', amount);
      fraction(node, '--ms-fold', 1 - amount);
    }

    function updateScroll() {
      const height = window.innerHeight;
      const top = header ? Math.max(0, header.getBoundingClientRect().bottom) : 76;
      const visible = box => box.bottom >= 0 && box.top <= height;
      if (layoutDirty) {
        const fits = large.matches && panel.offsetHeight <= height - top + 2;
        deck.classList.toggle('ms-deck-pinned', fits);
        layoutDirty = false;
      }
      for (const photo of photos) {
        const box = photo.getBoundingClientRect();
        if (visible(box)) {
          const travel = (box.top + box.height / 2 - height / 2) / ((height + box.height) / 2);
          fraction(photo, '--ms-travel', Math.max(-1, Math.min(1, travel)));
        }
      }

      const deckBox = deck.getBoundingClientRect();
      if (visible(deckBox)) {
        if (deck.classList.contains('ms-deck-pinned')) {
          const lead = height * 0.28;
          const distance = Math.max(1, deckBox.height - panel.offsetHeight);
          const phase = clamp((lead + top - deckBox.top) / (lead + distance));
          seats.forEach((seat, index) => reveal(seat, (phase - index * 0.22) / 0.48));
        } else {
          seats.forEach((seat, index) => {
            const delay = mobile.matches ? 0 : 0.05 * index;
            reveal(seat, (height * (0.96 - delay) - seat.getBoundingClientRect().top) / (height * 0.39));
          });
        }
      }

      const historyBox = timeline.getBoundingClientRect();
      if (visible(historyBox)) {
        const readingLine = top + (height - top) * 0.56;
        fraction(timeline, '--ms-line-fill', clamp((readingLine - historyBox.top - 10) / Math.max(1, historyBox.height - 10)));
        for (const row of milestones) {
          const rowTop = row.getBoundingClientRect().top;
          row.classList.toggle('ms-reached', rowTop + 10 <= readingLine);
          reveal(row, (height * 0.95 - rowTop) / (height * 0.37));
        }
      }
      const spiritBox = spirit.getBoundingClientRect();
      if (visible(spiritBox)) {
        const progress = (height * 0.97 - spiritBox.top) / (height * 0.56);
        words.forEach((word, index) => reveal(word, (progress - index * 0.18) / 0.64));
      }
      for (const article of outcomes) {
        const box = article.getBoundingClientRect();
        if (visible(box)) reveal(article, (height * 0.97 - box.top) / (height * 0.35));
      }
    }

    const pointerRegions = root.querySelectorAll('.ms-hero, .ms-spirit, .ms-workshop, .ms-card-seat');
    const surfaces = Array.from(pointerRegions, node => ({ node, x: 0, y: 0, targetX: 0, targetY: 0 }));

    function easePointer(time) {
      const elapsed = lastTime ? Math.min(65, time - lastTime) : 17;
      const amount = 1 - Math.exp(-elapsed / 65);
      let moving = false;
      for (const surface of surfaces) {
        if (surface.x === surface.targetX && surface.y === surface.targetY) continue;
        surface.x += (surface.targetX - surface.x) * amount;
        surface.y += (surface.targetY - surface.y) * amount;
        if (Math.abs(surface.targetX - surface.x) < 0.002) surface.x = surface.targetX;
        if (Math.abs(surface.targetY - surface.y) < 0.002) surface.y = surface.targetY;
        fraction(surface.node, '--ms-pointer-x', surface.x);
        fraction(surface.node, '--ms-pointer-y', surface.y);
        if (surface.x !== surface.targetX || surface.y !== surface.targetY) moving = true;
      }
      return moving;
    }

    function paint(time) {
      frame = 0;
      if (!enabled || document.hidden) return;
      if (scrollDirty) {
        updateScroll();
        scrollDirty = false;
      }
      if (easePointer(time)) {
        lastTime = time;
        schedule();
      } else lastTime = 0;
    }

    function schedule() {
      if (!frame && enabled && !document.hidden) frame = requestAnimationFrame(paint);
    }
    function onScroll() { scrollDirty = true; schedule(); }
    function onLayout() { layoutDirty = true; onScroll(); }

    for (const surface of surfaces) {
      listen(surface.node, 'pointermove', event => {
        if (!enabled || event.pointerType === 'touch') return;
        const box = surface.node.getBoundingClientRect();
        if (!box.width || !box.height) return;
        surface.targetX = clamp((event.clientX - box.left) / box.width) * 2 - 1;
        surface.targetY = clamp((event.clientY - box.top) / box.height) * 2 - 1;
        schedule();
      }, { passive: true });
      const release = () => { surface.targetX = 0; surface.targetY = 0; schedule(); };
      listen(surface.node, 'pointerleave', release);
      listen(surface.node, 'pointercancel', release);
    }

    function applyPreference() {
      enabled = choice === 'on' || (choice !== 'off' && !reducedMotion.matches);
      root.classList.toggle('ms-motion-on', enabled);
      if (button) {
        button.hidden = false;
        button.setAttribute('aria-pressed', String(enabled));
        button.title = enabled ? 'Tắt hiệu ứng 3D' : 'Bật hiệu ứng 3D';
      }
      if (enabled) onLayout();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        lastTime = 0;
        deck.classList.remove('ms-deck-pinned');
        for (const surface of surfaces) {
          surface.targetX = surface.x = surface.targetY = surface.y = 0;
          surface.node.style.removeProperty('--ms-pointer-x');
          surface.node.style.removeProperty('--ms-pointer-y');
        }
      }
    }

    listen(button, 'click', () => {
      choice = enabled ? 'off' : 'on';
      try { sessionStorage.setItem(preferenceKey, choice); } catch {}
      applyPreference();
    });
    listen(reducedMotion, 'change', applyPreference);
    listen(window, 'scroll', onScroll, { passive: true });
    listen(window, 'resize', onLayout, { passive: true });
    listen(window, 'pageshow', onLayout);
    listen(root, 'toggle', onLayout, true);
    listen(document, 'visibilitychange', onScroll);
    if (document.fonts) document.fonts.ready.then(onLayout);
    cleanupFns.push(() => cancelAnimationFrame(frame));
    applyPreference();
  }

  window.WebphnInitMission = initMission;
  window.WebphnDestroyMission = destroyMission;
  initMission();
})();
