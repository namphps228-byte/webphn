/* WEBPHN Experience Engine: Smooth Inertia Scroll, Adaptive Magnetic Cursor, Hero WebGL Wave + Particles, Tilt Glare & Seamless Page Transitions */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));

  /* =========================================================
     1. LENIS-STYLE INERTIA SMOOTH SCROLL + VELOCITY BUS
     ========================================================= */
  const scrollState = {
    active: false,
    current: window.scrollY,
    target: window.scrollY,
    velocity: 0,
    raf: 0,
    lastTime: 0,
    programmatic: false,
    listeners: new Set(),
  };

  function maxScrollY() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function hasScrollableAncestor(node, deltaY) {
    let el = node;
    while (el && el !== document.body && el !== document.documentElement) {
      if (el.tagName === 'DIALOG' && el.open) return true;
      const style = getComputedStyle(el);
      const oy = style.overflowY;
      if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 2) {
        if ((deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) ||
            (deltaY < 0 && el.scrollTop > 0)) {
          return true;
        }
      }
      el = el.parentElement;
    }
    return false;
  }

  function emitScroll() {
    const max = maxScrollY();
    const progress = max > 0 ? clamp(scrollState.current / max) : 0;
    const normVel = clamp(scrollState.velocity / 2400, -1, 1);
    document.documentElement.style.setProperty('--scroll-velocity', normVel.toFixed(4));
    for (const fn of scrollState.listeners) {
      try { fn({ y: scrollState.current, velocity: scrollState.velocity, normVelocity: normVel, progress }); } catch {}
    }
  }

  function scrollTick(now) {
    scrollState.raf = 0;
    const dt = scrollState.lastTime ? Math.min(0.05, (now - scrollState.lastTime) / 1000) : 0.016;
    scrollState.lastTime = now;

    const max = maxScrollY();
    scrollState.target = clamp(scrollState.target, 0, max);

    const prev = scrollState.current;
    const ease = 1 - Math.exp(-dt * 9.5);
    scrollState.current += (scrollState.target - scrollState.current) * ease;
    const diff = scrollState.target - scrollState.current;
    if (Math.abs(diff) < 0.45) {
      scrollState.current = scrollState.target;
    }

    scrollState.velocity = (scrollState.current - prev) / Math.max(0.004, dt);
    scrollState.programmatic = true;
    window.scrollTo({ top: scrollState.current, behavior: 'instant' });
    scrollState.programmatic = false;
    emitScroll();

    if (Math.abs(scrollState.target - scrollState.current) >= 0.45 && !document.hidden) {
      scrollState.raf = requestAnimationFrame(scrollTick);
    } else {
      scrollState.velocity = 0;
      scrollState.lastTime = 0;
      emitScroll();
    }
  }

  function startSmoothLoop() {
    if (!scrollState.raf && !document.hidden) {
      scrollState.raf = requestAnimationFrame(scrollTick);
    }
  }

  function smoothScrollTo(y, instant = false) {
    const dest = clamp(y, 0, maxScrollY());
    if (reduceMotion.matches || instant || !finePointer.matches) {
      scrollState.current = scrollState.target = dest;
      scrollState.velocity = 0;
      window.scrollTo({ top: dest, behavior: 'instant' });
      emitScroll();
      return;
    }
    scrollState.target = dest;
    startSmoothLoop();
  }

  window.addEventListener('wheel', event => {
    if (reduceMotion.matches || !finePointer.matches) return;
    if (event.ctrlKey || document.body.classList.contains('dialog-open')) return;
    if (hasScrollableAncestor(event.target, event.deltaY)) return;
    event.preventDefault();
    let delta = event.deltaY;
    if (event.deltaMode === 1) delta *= 36;
    else if (event.deltaMode === 2) delta *= window.innerHeight * 0.85;
    if (!scrollState.raf) {
      scrollState.current = window.scrollY;
      scrollState.target = window.scrollY;
    }
    scrollState.target = clamp(scrollState.target + delta * 1.05, 0, maxScrollY());
    startSmoothLoop();
  }, { passive: false });

  window.addEventListener('scroll', () => {
    if (scrollState.programmatic) return;
    scrollState.current = window.scrollY;
    if (!scrollState.raf) {
      scrollState.target = window.scrollY;
    }
    emitScroll();
  }, { passive: true });

  /* =========================================================
     2. ADAPTIVE MAGNETIC CURSOR & TILT GLARE
     ========================================================= */
  let cursorEl, ringEl, dotEl, labelEl;
  const cursor = {
    x: -100, y: -100, tx: -100, ty: -100,
    dx: -100, dy: -100,
    visible: false, raf: 0, last: 0,
  };

  function ensureCursor() {
    if (!finePointer.matches || reduceMotion.matches) {
      document.documentElement.classList.remove('webphn-has-cursor');
      return;
    }
    document.documentElement.classList.add('webphn-has-cursor');
    if (cursorEl) return;
    cursorEl = document.createElement('div');
    cursorEl.className = 'webphn-cursor';
    cursorEl.setAttribute('aria-hidden', 'true');
    cursorEl.innerHTML = '<div class="webphn-cursor-ring"><span class="webphn-cursor-label"></span></div><div class="webphn-cursor-dot"></div>';
    document.body.appendChild(cursorEl);
    ringEl = cursorEl.querySelector('.webphn-cursor-ring');
    dotEl = cursorEl.querySelector('.webphn-cursor-dot');
    labelEl = cursorEl.querySelector('.webphn-cursor-label');

    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      cursor.tx = e.clientX;
      cursor.ty = e.clientY;
      if (!cursor.visible) {
        cursor.visible = true;
        cursor.x = cursor.dx = cursor.tx;
        cursor.y = cursor.dy = cursor.ty;
        cursorEl.classList.add('is-visible');
      }
      const target = e.target.closest('[data-cursor], .project, .service-card, .webphn-post-card, a, button, summary, label');
      if (target) {
        cursorEl.classList.add('is-hovering');
        const customLabel = target.dataset.cursor ||
          (target.classList.contains('project') ? 'XEM CASE' :
          (target.classList.contains('service-card') ? 'KHÁM PHÁ' : ''));
        if (customLabel) {
          labelEl.textContent = customLabel;
          cursorEl.classList.add('has-label');
        } else {
          cursorEl.classList.remove('has-label');
        }
      } else {
        cursorEl.classList.remove('is-hovering', 'has-label');
      }
      if (!cursor.raf) cursor.raf = requestAnimationFrame(cursorTick);
    }, { passive: true });

    window.addEventListener('pointerdown', () => cursorEl?.classList.add('is-down'), { passive: true });
    window.addEventListener('pointerup', () => cursorEl?.classList.remove('is-down'), { passive: true });
    document.addEventListener('mouseleave', () => {
      cursor.visible = false;
      cursorEl?.classList.remove('is-visible');
    });
  }

  function cursorTick(now) {
    cursor.raf = 0;
    if (!cursor.visible || !cursorEl) return;
    const dt = cursor.last ? Math.min(0.05, (now - cursor.last) / 1000) : 0.016;
    cursor.last = now;
    const ringEase = 1 - Math.exp(-dt * 15);
    const dotEase = 1 - Math.exp(-dt * 34);
    cursor.x += (cursor.tx - cursor.x) * ringEase;
    cursor.y += (cursor.ty - cursor.y) * ringEase;
    cursor.dx += (cursor.tx - cursor.dx) * dotEase;
    cursor.dy += (cursor.ty - cursor.dy) * dotEase;
    ringEl.style.transform = `translate3d(${cursor.x.toFixed(2)}px, ${cursor.y.toFixed(2)}px, 0)`;
    dotEl.style.transform = `translate3d(${cursor.dx.toFixed(2)}px, ${cursor.dy.toFixed(2)}px, 0)`;
    if (Math.hypot(cursor.tx - cursor.x, cursor.ty - cursor.y) > 0.25) {
      cursor.raf = requestAnimationFrame(cursorTick);
    } else {
      cursor.last = 0;
    }
  }

  function bindInteractiveElements(root = document) {
    if (!finePointer.matches || reduceMotion.matches) return;
    root.querySelectorAll('[data-magnetic]').forEach(el => {
      if (el.dataset.magneticBound) return;
      el.dataset.magneticBound = '1';
      const strength = parseFloat(el.dataset.magnetic) || 0.25;
      el.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * strength;
        const y = (e.clientY - (r.top + r.height / 2)) * strength;
        el.style.transition = 'transform 0.12s ease-out';
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      }, { passive: true });
      el.addEventListener('pointerleave', () => {
        el.style.transition = 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)';
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });

    root.querySelectorAll('[data-tilt-card]').forEach(card => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';
      card.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const r = card.getBoundingClientRect();
        const px = clamp((e.clientX - r.left) / Math.max(1, r.width));
        const py = clamp((e.clientY - r.top) / Math.max(1, r.height));
        const rx = (0.5 - py) * 7;
        const ry = (px - 0.5) * 9;
        card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-opacity', '1');
        card.style.transition = 'transform 0.14s ease-out, border-color 0.3s, box-shadow 0.3s';
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -4px, 0)`;
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--glare-opacity', '0');
        card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, box-shadow 0.3s';
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
      });
    });
  }

  /* =========================================================
     3. GLOBAL HEADER / MOBILE DRAWER CONTROLLER
     ========================================================= */
  function initGlobalHeader() {
    const header = document.querySelector('[data-webphn-header]');
    const btn = document.querySelector('.webphn-menu-btn');
    const drawer = document.getElementById('webphn-mobile-drawer');
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (btn && drawer && !btn.dataset.bound) {
      btn.dataset.bound = '1';
      const setOpen = open => {
        drawer.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
      };
      btn.addEventListener('click', () => setOpen(drawer.hidden));
      drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
      document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
      window.addEventListener('resize', () => { if (window.innerWidth > 820) setOpen(false); });
    }
  }

  /* =========================================================
     4. INTERACTIVE HERO WEBGL (Video Refraction + 3D Dust Particles)
     ========================================================= */
  let heroDestroy = null;
  function initHeroWebGL() {
    heroDestroy?.();
    heroDestroy = null;
    if (reduceMotion.matches) return;
    const hero = document.querySelector('.hero');
    const media = document.querySelector('.hero-media');
    const video = document.getElementById('hero-video');
    if (!hero || !media || !video) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'webphn-hero-webgl';
    canvas.setAttribute('aria-hidden', 'true');
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' });
    if (!gl) return;

    const vsSrc = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;
    const fsSrc = `
      precision mediump float;
      varying vec2 vUv;
      uniform sampler2D uTex;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform vec2 uVel;
      uniform vec2 uRes;
      uniform vec2 uTexSize;
      uniform float uScroll;
      uniform float uHasTex;

      vec2 coverUv(vec2 uv, vec2 res, vec2 texSize) {
        vec2 s = res;
        vec2 i = max(texSize, vec2(1.0));
        float rs = s.x / max(1.0, s.y);
        float ri = i.x / max(1.0, i.y);
        vec2 newUv = uv;
        if (rs > ri) {
          float scale = rs / ri;
          newUv.y = (uv.y - 0.5) / scale + 0.5;
        } else {
          float scale = ri / rs;
          newUv.x = (uv.x - 0.5) / scale + 0.5;
        }
        return newUv;
      }

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec2 aspect = vec2(uRes.x / max(1.0, uRes.y), 1.0);
        vec2 d = (vUv - uMouse) * aspect;
        float dist = length(d);
        float wake = exp(-dist * 4.2);
        float ripple = sin(dist * 26.0 - uTime * 3.8) * wake * 0.008;
        vec2 swirl = vec2(-d.y, d.x) * wake * 0.018;
        vec2 disp = normalize(d + 0.0001) * ripple + swirl + uVel * wake * 0.04;

        vec2 uv = coverUv(vec2(vUv.x, 1.0 - vUv.y), uRes, uTexSize);
        uv = (uv - 0.5) * (1.0 - uScroll * 0.08) + 0.5;
        uv.y += uScroll * 0.05;

        vec3 col = vec3(0.02, 0.08, 0.11);
        if (uHasTex > 0.5) {
          float chroma = (0.002 + length(uVel) * 0.025) * wake;
          float r = texture2D(uTex, clamp(uv + disp + vec2(chroma, 0.0), 0.001, 0.999)).r;
          float g = texture2D(uTex, clamp(uv + disp, 0.001, 0.999)).g;
          float b = texture2D(uTex, clamp(uv + disp - vec2(chroma, 0.0), 0.001, 0.999)).b;
          col = vec3(r, g, b);
        }

        // Sea-night grading & golden luminous shimmer around cursor
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(vec3(luma), col, 0.78) * 0.86;
        vec3 gold = vec3(0.957, 0.816, 0.247);
        vec3 teal = vec3(0.18, 0.49, 0.604);
        col += gold * wake * 0.09 + teal * exp(-dist * 2.2) * 0.11;

        // Subtle floating plankton/starlight bokeh
        for (int i = 0; i < 14; i++) {
          float fi = float(i);
          vec2 seed = vec2(hash(vec2(fi, 1.3)), hash(vec2(fi, 7.1)));
          vec2 pos = vec2(
            fract(seed.x + uTime * (0.008 + seed.y * 0.012) + (uMouse.x - 0.5) * (0.04 + seed.x * 0.06)),
            fract(seed.y - uTime * (0.01 + seed.x * 0.014) + uScroll * (0.15 + seed.y * 0.2) + (uMouse.y - 0.5) * 0.04)
          );
          float pd = length((vUv - pos) * aspect);
          float glow = smoothstep(0.014, 0.0, pd) * (0.35 + 0.65 * sin(uTime * 1.5 + fi));
          col += mix(teal, gold, step(0.55, seed.x)) * glow * 0.42;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    }
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    media.appendChild(canvas);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const posterImg = new Image();
    posterImg.crossOrigin = 'anonymous';
    if (video.poster) posterImg.src = video.poster;

    const uLoc = name => gl.getUniformLocation(prog, name);
    const state = {
      mx: 0.5, my: 0.5, tx: 0.5, ty: 0.5, vx: 0, vy: 0,
      scroll: 0, time: 0, last: 0, raf: 0, visible: true, destroyed: false, hasTex: false,
      tw: 1920, th: 1080,
    };

    function resize() {
      const box = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(box.width * dpr));
      canvas.height = Math.max(1, Math.round(box.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    function draw(now) {
      state.raf = 0;
      if (state.destroyed || !state.visible || document.hidden) return;
      const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 0.016;
      state.last = now;
      state.time += dt;

      const prevX = state.mx, prevY = state.my;
      const ease = 1 - Math.exp(-dt * 8);
      state.mx += (state.tx - state.mx) * ease;
      state.my += (state.ty - state.my) * ease;
      state.vx += (((state.mx - prevX) / Math.max(0.008, dt)) * 0.06 - state.vx) * 0.18;
      state.vy += (((state.my - prevY) / Math.max(0.008, dt)) * 0.06 - state.vy) * 0.18;

      const box = hero.getBoundingClientRect();
      state.scroll = clamp(-box.top / Math.max(1, box.height));

      gl.bindTexture(gl.TEXTURE_2D, tex);
      if (video.readyState >= 2 && !video.paused) {
        try {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
          state.tw = video.videoWidth || 1920;
          state.th = video.videoHeight || 1080;
          state.hasTex = true;
        } catch {}
      } else if (!state.hasTex && posterImg.complete && posterImg.naturalWidth) {
        try {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, posterImg);
          state.tw = posterImg.naturalWidth;
          state.th = posterImg.naturalHeight;
          state.hasTex = true;
        } catch {}
      }

      gl.useProgram(prog);
      gl.uniform1i(uLoc('uTex'), 0);
      gl.uniform1f(uLoc('uTime'), state.time);
      gl.uniform2f(uLoc('uMouse'), state.mx, state.my);
      gl.uniform2f(uLoc('uVel'), state.vx, state.vy);
      gl.uniform2f(uLoc('uRes'), canvas.width, canvas.height);
      gl.uniform2f(uLoc('uTexSize'), state.tw, state.th);
      gl.uniform1f(uLoc('uScroll'), state.scroll);
      gl.uniform1f(uLoc('uHasTex'), state.hasTex ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!canvas.classList.contains('is-ready') && state.hasTex) {
        canvas.classList.add('is-ready');
      }
      state.raf = requestAnimationFrame(draw);
    }

    const onMove = e => {
      if (e.pointerType === 'touch') return;
      const r = hero.getBoundingClientRect();
      state.tx = clamp((e.clientX - r.left) / Math.max(1, r.width));
      state.ty = clamp(1 - (e.clientY - r.top) / Math.max(1, r.height));
    };
    const onLeave = () => { state.tx = 0.5; state.ty = 0.5; };
    const io = new IntersectionObserver(entries => {
      state.visible = entries.some(en => en.isIntersecting);
      if (state.visible && !state.raf) state.raf = requestAnimationFrame(draw);
    });
    io.observe(hero);
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', resize, { passive: true });
    resize();
    state.raf = requestAnimationFrame(draw);

    heroDestroy = () => {
      state.destroyed = true;
      cancelAnimationFrame(state.raf);
      io.disconnect();
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', resize);
      canvas.remove();
    };
  }

  /* =========================================================
     5. PRELOADER & SEAMLESS AJAX PAGE TRANSITIONS
     ========================================================= */
  let curtainEl = null;
  let navigating = false;

  function ensureCurtain() {
    if (!curtainEl) {
      curtainEl = document.createElement('div');
      curtainEl.className = 'webphn-transition-curtain';
      curtainEl.setAttribute('aria-hidden', 'true');
      document.body.appendChild(curtainEl);
    }
    return curtainEl;
  }

  function runPreloader() {
    if (reduceMotion.matches) return;
    let seen = false;
    try { seen = sessionStorage.getItem('webphn_preloaded') === '1'; } catch {}
    if (seen) return;
    try { sessionStorage.setItem('webphn_preloaded', '1'); } catch {}

    const pre = document.createElement('div');
    pre.className = 'webphn-preloader';
    pre.setAttribute('aria-hidden', 'true');
    pre.innerHTML = '<div class="webphn-preloader-core"><div class="webphn-preloader-mark">w</div><div class="webphn-preloader-bar"><i></i></div><div class="webphn-preloader-text">CREATIVE · 3D · DIGITAL</div></div>';
    document.body.appendChild(pre);
    const bar = pre.querySelector('i');
    requestAnimationFrame(() => { bar.style.transform = 'scaleX(0.72)'; });
    const finish = () => {
      bar.style.transform = 'scaleX(1)';
      setTimeout(() => {
        pre.classList.add('is-done');
        setTimeout(() => pre.remove(), 600);
      }, 240);
    };
    if (document.readyState === 'complete') setTimeout(finish, 260);
    else window.addEventListener('load', () => setTimeout(finish, 220), { once: true });
    setTimeout(finish, 1400);
  }

  async function syncAssetsFromDocument(nextDoc) {
    const existingHrefs = new Set(Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map(l => l.href));
    const loadPromises = [];
    nextDoc.querySelectorAll('link[rel="stylesheet"]').forEach(link => {
      if (!link.href || existingHrefs.has(link.href)) return;
      const clone = document.createElement('link');
      clone.rel = 'stylesheet';
      clone.href = link.href;
      if (link.id) clone.id = link.id;
      loadPromises.push(new Promise(resolve => {
        clone.onload = resolve;
        clone.onerror = resolve;
        setTimeout(resolve, 2500);
      }));
      document.head.appendChild(clone);
    });
    if (loadPromises.length) await Promise.all(loadPromises);

    const existingSrcs = new Set(Array.from(document.querySelectorAll('script[src]')).map(s => s.src));
    for (const s of Array.from(nextDoc.querySelectorAll('script[src]'))) {
      if (!s.src || existingSrcs.has(s.src)) continue;
      if (s.src.includes('wp-includes') || s.src.includes('wp-admin')) continue;
      await new Promise(resolve => {
        const sc = document.createElement('script');
        sc.src = s.src;
        sc.onload = resolve;
        sc.onerror = resolve;
        document.body.appendChild(sc);
      });
    }
  }

  function mountCurrentView() {
    initGlobalHeader();
    bindInteractiveElements(document);
    initHeroWebGL();
    window.WebphnInitInk?.();
    window.WebphnInitHome?.();
    window.WebphnInitServices?.();
    window.WebphnInitMission?.();
    window.WebphnBeacon?.mountAll?.();
  }

  async function navigateTo(url, pushState = true) {
    if (navigating) return;
    const targetUrl = new URL(url, window.location.href);
    if (targetUrl.origin !== window.location.origin) {
      window.location.href = url;
      return;
    }
    if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) {
      if (targetUrl.hash) {
        const el = document.getElementById(targetUrl.hash.slice(1));
        if (el) {
          if (pushState) history.pushState({}, '', targetUrl.href);
          const navH = document.querySelector('[data-webphn-header]')?.offsetHeight || 76;
          smoothScrollTo(window.scrollY + el.getBoundingClientRect().top - navH);
          return;
        }
      }
    }

    navigating = true;
    const curtain = ensureCurtain();
    curtain.classList.remove('is-leaving');
    if (!reduceMotion.matches) {
      curtain.classList.add('is-entering');
    }

    try {
      const [res] = await Promise.all([
        fetch(targetUrl.href, { credentials: 'same-origin' }),
        reduceMotion.matches ? Promise.resolve() : new Promise(r => setTimeout(r, 420)),
      ]);
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('text/html')) {
        window.location.href = targetUrl.href;
        return;
      }
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const nextApp = doc.getElementById('webphn-app');
      const currApp = document.getElementById('webphn-app');
      if (!nextApp || !currApp) {
        window.location.href = targetUrl.href;
        return;
      }

      // Teardown current view modules cleanly
      heroDestroy?.();
      window.WebphnDestroyHome?.();
      window.WebphnDestroyServices?.();
      window.WebphnDestroyMission?.();
      window.WebphnDestroyInk?.();
      window.WebphnOrbit?.destroy?.();
      window.WebphnBeacon?.destroy?.();

      await syncAssetsFromDocument(doc);

      document.title = doc.title;
      document.documentElement.className = doc.documentElement.className;
      if (finePointer.matches && !reduceMotion.matches) {
        document.documentElement.classList.add('webphn-has-cursor');
      }
      document.body.className = doc.body.className;

      // Update view-specific inline styles/data
      currApp.replaceWith(nextApp);
      if (pushState) history.pushState({}, '', targetUrl.href);

      window.scrollTo({ top: 0, behavior: 'instant' });
      scrollState.current = scrollState.target = 0;

      mountCurrentView();

      if (targetUrl.hash) {
        const anchor = document.getElementById(targetUrl.hash.slice(1));
        if (anchor) {
          const navH = document.querySelector('[data-webphn-header]')?.offsetHeight || 76;
          const dest = Math.max(0, window.scrollY + anchor.getBoundingClientRect().top - navH);
          window.scrollTo({ top: dest, behavior: 'instant' });
          scrollState.current = scrollState.target = dest;
        }
      }
    } catch {
      window.location.href = targetUrl.href;
      return;
    } finally {
      if (!reduceMotion.matches) {
        curtain.classList.remove('is-entering');
        curtain.classList.add('is-leaving');
        setTimeout(() => curtain.classList.remove('is-leaving'), 540);
      }
      navigating = false;
    }
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target === '_blank' || link.hasAttribute('download')) return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname.includes('/wp-admin') || url.pathname.includes('/wp-login') || url.searchParams.has('preview')) return;

    // Same-page hash link
    if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) {
      const target = document.getElementById(url.hash.slice(1));
      if (target) {
        event.preventDefault();
        history.replaceState(null, '', url.hash);
        const navH = document.querySelector('[data-webphn-header]')?.offsetHeight || 76;
        smoothScrollTo(window.scrollY + target.getBoundingClientRect().top - navH);
      }
      return;
    }

    event.preventDefault();
    navigateTo(url.href, true);
  });

  window.addEventListener('popstate', () => {
    navigateTo(window.location.href, false);
  });

  /* =========================================================
     6. PUBLIC API & BOOTSTRAP
     ========================================================= */
  window.WebphnExperience = {
    scrollTo: smoothScrollTo,
    onScroll(fn) { scrollState.listeners.add(fn); return () => scrollState.listeners.delete(fn); },
    getVelocity: () => scrollState.velocity,
    navigate: navigateTo,
    refreshInteractive: () => bindInteractiveElements(document),
  };

  function boot() {
    runPreloader();
    ensureCursor();
    initGlobalHeader();
    bindInteractiveElements(document);
    initHeroWebGL();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
