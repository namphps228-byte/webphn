/* WEBPHN — Vũng Tàu Coastal Signal: WebGL 3D Terrain, Faceted Lighthouse & Volumetric Beam (with 2D Canvas fallback). */
(() => {
  'use strict';

  const TAU = Math.PI * 2;
  const GOLD = [244, 208, 63];
  const CYAN = [86, 188, 208];
  const TEAL = [46, 125, 154];
  const states = new Set();
  const mounted = new WeakMap();
  const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value));
  const color = (rgb, alpha) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`;

  function terrainPoint(radius, angle) {
    const contour = 1 + Math.sin(angle * 3 + 0.7) * 0.055 + Math.cos(angle * 5 - 0.3) * 0.024;
    const taper = 1 - Math.min(1, radius / 1.27);
    return {
      x: Math.cos(angle) * radius * contour * 1.06 + 0.10 * taper,
      z: Math.sin(angle) * radius * contour * 0.78 + 0.025 * taper,
      y: -0.075 + Math.pow(taper, 1.55) * 0.53,
    };
  }

  function buildGeometry() {
    const contours = [];
    for (let ring = 0; ring < 28; ring++) {
      const radius = 0.075 + ring / 27 * 1.19;
      const points = [];
      for (let i = 0; i <= 112; i++) points.push(terrainPoint(radius, i / 112 * TAU));
      contours.push({ points, radius, accent: ring === 19 || ring === 27 });
    }
    const arc = [];
    for (let i = 0; i <= 140; i++) {
      const angle = Math.PI * (0.025 + i / 140 * 0.95);
      arc.push({ x: Math.cos(angle) * 1.04, y: 0.015 + Math.sin(angle) * 1.08, z: 0.055 });
    }
    return { contours, arc };
  }

  function matMul(a, b) {
    const out = new Float32Array(16);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
      }
    }
    return out;
  }

  function matPerspective(fov, aspect, near, far) {
    const f = 1 / Math.tan(fov / 2), nf = 1 / (near - far);
    return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
  }

  function matCamera(yaw, pitch, dist) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const ry = new Float32Array([cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1]);
    const rx = new Float32Array([1, 0, 0, 0, 0, cp, sp, 0, 0, -sp, cp, 0, 0, 0, 0, 1]);
    const tr = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, -0.26, -dist, 1]);
    return matMul(tr, matMul(rx, ry));
  }

  function createWebGLBeacon(canvas, geometry) {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' });
    if (!gl) return null;

    const vsSrc = `
      attribute vec3 aPos;
      uniform mat4 uMVP;
      uniform float uPointSize;
      void main() {
        gl_Position = uMVP * vec4(aPos, 1.0);
        gl_PointSize = uPointSize;
      }
    `;
    const fsSrc = `
      precision mediump float;
      uniform vec4 uColor;
      uniform float uIsPoint;
      void main() {
        vec4 c = uColor;
        if (uIsPoint > 0.5) {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          c.a *= smoothstep(1.0, 0.0, d);
        }
        gl_FragColor = vec4(c.rgb * c.a, c.a);
      }
    `;

    const compile = (t, s) => {
      const sh = gl.createShader(t);
      gl.shaderSource(sh, s);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, vsSrc), fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    const makeBuf = arr => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW);
      return { buf: b, count: arr.length / 3 };
    };

    // Survey Plate + Grid
    const gridVerts = [];
    for (let i = -4; i <= 4; i++) {
      const c = i / 4;
      gridVerts.push(c * 1.4, -0.132, -1.04, c * 1.4, -0.132, 1.04);
      gridVerts.push(-1.4, -0.132, c * 1.04, 1.4, -0.132, c * 1.04);
    }
    const gridBuf = makeBuf(gridVerts);
    const plateBuf = makeBuf([-1.4, -0.13, -1.04, 1.4, -0.13, -1.04, 1.4, -0.13, 1.04, -1.4, -0.13, 1.04]);

    // Bathymetric rings
    const bathyBufs = [];
    for (let ring = 0; ring < 5; ring++) {
      const pts = [], r = 1.32 + ring * 0.085;
      for (let i = 0; i <= 100; i++) {
        const a = (i / 100) * TAU;
        pts.push(Math.cos(a) * r, -0.098, Math.sin(a) * r * 0.73);
      }
      bathyBufs.push({ ...makeBuf(pts), alpha: 0.22 - ring * 0.03 });
    }

    // Terrain Contours
    const contourBufs = geometry.contours.map(c => {
      const arr = [];
      c.points.forEach(p => arr.push(p.x, p.y, p.z));
      return { ...makeBuf(arr), accent: c.accent, inner: 1 - c.radius / 1.3 };
    });

    // Gold Arch
    const arcArr = [];
    geometry.arc.forEach(p => arcArr.push(p.x, p.y, p.z));
    const arcBuf = makeBuf(arcArr);

    // Shoreline
    const shoreArr = [];
    for (let i = 0; i <= 66; i++) {
      const p = terrainPoint(1.16, Math.PI * (1.02 + i / 66 * 0.87));
      shoreArr.push(p.x, p.y + 0.008, p.z);
    }
    const shoreBuf = makeBuf(shoreArr);

    // Lighthouse 3D Tower
    const summit = { x: 0.105, y: 0.447, z: 0.025 };
    const lantern = { x: summit.x, y: summit.y + 0.36, z: summit.z };
    const towerTris = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU, n = ((i + 1) / 8) * TAU;
      const b1 = [summit.x + Math.cos(a) * 0.045, summit.y, summit.z + Math.sin(a) * 0.045];
      const b2 = [summit.x + Math.cos(n) * 0.045, summit.y, summit.z + Math.sin(n) * 0.045];
      const t1 = [summit.x + Math.cos(a) * 0.027, lantern.y - 0.055, summit.z + Math.sin(a) * 0.027];
      const t2 = [summit.x + Math.cos(n) * 0.027, lantern.y - 0.055, summit.z + Math.sin(n) * 0.027];
      towerTris.push(...b1, ...b2, ...t2, ...b1, ...t2, ...t1);
    }
    const towerBuf = makeBuf(towerTris);

    const dynBuf = gl.createBuffer();
    const uMVP = gl.getUniformLocation(prog, 'uMVP');
    const uColor = gl.getUniformLocation(prog, 'uColor');
    const uPointSize = gl.getUniformLocation(prog, 'uPointSize');
    const uIsPoint = gl.getUniformLocation(prog, 'uIsPoint');
    const aPos = gl.getAttribLocation(prog, 'aPos');

    return {
      paint(state) {
        const w = canvas.width, h = canvas.height;
        const time = state.reduced ? 0 : state.clock;
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        const aspect = w / Math.max(1, h);
        const yaw = 0.28 - (state.progress - 0.5) * 0.36 - state.pointerX * 0.14 - Math.sin(time * 0.16) * 0.05;
        const pitch = 0.56 + state.pointerY * 0.06;
        const mvp = matMul(matPerspective(0.55, aspect, 0.1, 30), matCamera(yaw, pitch, 4.3));

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(prog);
        gl.uniformMatrix4fv(uMVP, false, mvp);
        gl.enableVertexAttribArray(aPos);

        const drawBuf = (b, mode, r, g, bl, a, ptSize = 1) => {
          gl.bindBuffer(gl.ARRAY_BUFFER, b.buf);
          gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);
          gl.uniform4f(uColor, r, g, bl, a);
          gl.uniform1f(uIsPoint, mode === gl.POINTS ? 1.0 : 0.0);
          gl.uniform1f(uPointSize, ptSize * state.dpr);
          gl.drawArrays(mode, 0, b.count);
        };

        // Plate + Grid
        drawBuf(plateBuf, gl.TRIANGLE_FAN, 0.02, 0.08, 0.11, 0.45);
        drawBuf(plateBuf, gl.LINE_LOOP, 0.34, 0.74, 0.82, 0.25);
        drawBuf(gridBuf, gl.LINES, 0.18, 0.49, 0.60, 0.16);

        // Bathymetric rings
        bathyBufs.forEach(b => drawBuf(b, gl.LINE_STRIP, 0.18, 0.49, 0.60, b.alpha));

        // Contours
        contourBufs.forEach(c => {
          if (c.accent) drawBuf(c, gl.LINE_STRIP, 0.34, 0.74, 0.82, 0.72);
          else drawBuf(c, gl.LINE_STRIP, 0.18, 0.49, 0.60, 0.22 + c.inner * 0.38);
        });

        // Shoreline + coastal dots
        drawBuf(shoreBuf, gl.LINE_STRIP, 0.96, 0.82, 0.25, 0.65);

        // Lighthouse tower
        drawBuf(towerBuf, gl.TRIANGLES, 0.14, 0.28, 0.32, 0.94);

        // Additive glow pass (arch, sweeping volumetric beam, beacon light, traveling pulse)
        gl.blendFunc(gl.ONE, gl.ONE);
        drawBuf(arcBuf, gl.LINE_STRIP, 0.96, 0.82, 0.25, 0.88);

        const sweep = -0.8 + Math.sin(time * 0.25) * 0.42;
        const beamVerts = [
          lantern.x, lantern.y, lantern.z,
          lantern.x + Math.cos(sweep - 0.17) * 1.95, lantern.y + 0.02, lantern.z + Math.sin(sweep - 0.17) * 1.95,
          lantern.x + Math.cos(sweep + 0.17) * 1.95, lantern.y + 0.02, lantern.z + Math.sin(sweep + 0.17) * 1.95,
        ];
        gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(beamVerts), gl.DYNAMIC_DRAW);
        gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);
        gl.uniform4f(uColor, 0.96, 0.82, 0.25, 0.14);
        gl.uniform1f(uIsPoint, 0.0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        const travelAngle = Math.PI * (0.17 + (0.5 + 0.5 * Math.sin(time * 0.2)) * 0.66);
        const ptsVerts = [
          lantern.x, lantern.y, lantern.z,
          Math.cos(travelAngle) * 1.04, 0.015 + Math.sin(travelAngle) * 1.08, 0.055,
        ];
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(ptsVerts), gl.DYNAMIC_DRAW);
        gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);
        gl.uniform4f(uColor, 0.96, 0.82, 0.25, 0.95);
        gl.uniform1f(uIsPoint, 1.0);
        gl.uniform1f(uPointSize, 22.0 * state.dpr);
        gl.drawArrays(gl.POINTS, 0, 2);

        gl.disable(gl.BLEND);
      },
      destroy() {
        gl.deleteBuffer(gridBuf.buf);
        gl.deleteBuffer(plateBuf.buf);
        gl.deleteBuffer(arcBuf.buf);
        gl.deleteBuffer(shoreBuf.buf);
        gl.deleteBuffer(towerBuf.buf);
        gl.deleteBuffer(dynBuf);
        bathyBufs.forEach(b => gl.deleteBuffer(b.buf));
        contourBufs.forEach(c => gl.deleteBuffer(c.buf));
      },
    };
  }

  function createFallback2DBeacon(canvas, geometry) {
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return null;
    return {
      paint(state) {
        const { width: w, height: h, dpr } = state;
        const time = state.reduced ? 0 : state.clock;
        const scale = Math.min(w * 0.335, h * 0.405);
        const cx = w * 0.50, cy = h * 0.645;
        const yaw = -0.28 + (state.progress - 0.5) * 0.30 + state.pointerX * 0.075 + Math.sin(time * 0.09) * 0.035;
        const pitch = 0.62 + state.pointerY * 0.025;
        const co = Math.cos(yaw), si = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);

        const project = pt => {
          const x = pt.x * co + pt.z * si, z = -pt.x * si + pt.z * co;
          const depth = z * cp - pt.y * sp, perspective = 5.7 / (5.7 + depth);
          return { x: cx + x * scale * perspective, y: cy + (-z * sp - pt.y * cp) * scale * perspective, perspective };
        };
        const line = (pts, stroke, lw = 0.7, close = false) => {
          ctx.beginPath();
          pts.forEach((pt, idx) => { const p = project(pt); if (idx) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
          if (close) ctx.closePath();
          ctx.strokeStyle = stroke;
          ctx.lineWidth = lw;
          ctx.stroke();
        };

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        line(geometry.arc, color(GOLD, 0.85), 2);
        geometry.contours.forEach(c => line(c.points, color(c.accent ? CYAN : TEAL, c.accent ? 0.64 : 0.32), c.accent ? 1 : 0.65));
      },
      destroy() {},
    };
  }

  function mount(target) {
    const canvas = typeof target === 'string' ? document.querySelector(target) : target;
    if (!canvas || typeof canvas.getContext !== 'function') return null;
    if (mounted.has(canvas)) return mounted.get(canvas).handle;

    const geometry = buildGeometry();
    const renderer = createWebGLBeacon(canvas, geometry) || createFallback2DBeacon(canvas, geometry);
    if (!renderer) return null;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cleanup = [];
    const state = {
      canvas, width: 0, height: 0, dpr: 1, frame: 0, lastFrame: 0, clock: 0,
      visible: false, reduced: media.matches, paused: false, destroyed: false, failed: false,
      progress: 0.5, targetProgress: 0.5, pointerX: 0, pointerY: 0, targetX: 0, targetY: 0,
      dirty: true, rendered: false,
    };

    const previousPointerEvents = canvas.style.pointerEvents;
    canvas.style.pointerEvents = 'none';
    canvas.setAttribute('aria-hidden', 'true');

    const on = (node, name, cb, opt) => { node.addEventListener(name, cb, opt); cleanup.push(() => node.removeEventListener(name, cb, opt)); };
    const active = () => !state.destroyed && !state.failed && state.visible && !document.hidden && state.width > 0 && state.height > 0;
    const stop = () => { if (state.frame) cancelAnimationFrame(state.frame); state.frame = 0; state.lastFrame = 0; };

    function render() {
      if (!active()) return;
      try {
        renderer.paint(state);
        state.rendered = true;
        state.dirty = false;
        canvas.dataset.beaconReady = 'true';
      } catch {
        state.failed = true;
        stop();
        canvas.dataset.beaconReady = 'false';
      }
    }

    function sync() {
      if (!active()) { stop(); return; }
      if (state.reduced || state.paused) {
        stop();
        if (!state.rendered || state.dirty) render();
      } else {
        if (!state.rendered || state.dirty) render();
        if (!state.frame && !state.failed) state.frame = requestAnimationFrame(tick);
      }
    }

    function measureProgress() {
      if (!state.visible || state.reduced || state.paused) return;
      const box = canvas.getBoundingClientRect();
      state.targetProgress = clamp((window.innerHeight - box.top) / (window.innerHeight + box.height));
    }

    function resize() {
      const box = canvas.getBoundingClientRect();
      const width = Math.max(0, box.width), height = Math.max(0, box.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (width !== state.width || height !== state.height || dpr !== state.dpr) {
        state.width = width;
        state.height = height;
        state.dpr = dpr;
        canvas.width = Math.max(1, Math.round(width * dpr));
        canvas.height = Math.max(1, Math.round(height * dpr));
        state.dirty = true;
      }
      measureProgress();
      sync();
    }

    function tick(timestamp) {
      state.frame = 0;
      if (!active() || state.reduced || state.paused) return;
      const elapsed = state.lastFrame ? Math.min((timestamp - state.lastFrame) / 1000, 0.045) : 1 / 60;
      state.lastFrame = timestamp;
      state.clock += elapsed;
      const smooth = 1 - Math.exp(-elapsed * 4.2);
      state.pointerX += (state.targetX - state.pointerX) * smooth;
      state.pointerY += (state.targetY - state.pointerY) * smooth;
      state.progress += (state.targetProgress - state.progress) * smooth;
      render();
      if (active() && !state.failed) state.frame = requestAnimationFrame(tick);
    }

    const observer = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(entries => {
      state.visible = entries.some(en => en.isIntersecting);
      measureProgress();
      sync();
    }, { threshold: 0 }) : null;
    if (observer) { observer.observe(canvas); cleanup.push(() => observer.disconnect()); }
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro) { ro.observe(canvas); cleanup.push(() => ro.disconnect()); }

    on(window, 'scroll', measureProgress, { passive: true });
    on(window, 'resize', resize, { passive: true });
    on(document, 'visibilitychange', sync);
    on(window, 'webphn:motion', e => {
      if (typeof e.detail?.paused !== 'boolean') return;
      state.paused = e.detail.paused;
      if (!state.paused) measureProgress();
      sync();
    });

    const pointerHost = canvas.parentElement;
    if (pointerHost) {
      on(pointerHost, 'pointermove', e => {
        if (!state.visible || state.reduced || state.paused || e.pointerType === 'touch') return;
        const box = canvas.getBoundingClientRect();
        state.targetX = clamp((e.clientX - box.left) / Math.max(1, box.width) * 2 - 1, -1, 1);
        state.targetY = clamp((e.clientY - box.top) / Math.max(1, box.height) * 2 - 1, -1, 1);
      }, { passive: true });
      on(pointerHost, 'pointerleave', () => { state.targetX = state.targetY = 0; });
    }
    on(media, 'change', () => {
      state.reduced = media.matches;
      if (state.reduced) { state.clock = 0; state.pointerX = state.pointerY = state.targetX = state.targetY = 0; state.progress = 0.5; state.dirty = true; }
      sync();
    });

    const handle = {
      refresh: resize,
      destroy() {
        state.destroyed = true;
        stop();
        cleanup.forEach(fn => fn());
        renderer.destroy();
        states.delete(state);
        mounted.delete(canvas);
        canvas.style.pointerEvents = previousPointerEvents;
        delete canvas.dataset.beaconReady;
      },
    };
    state.handle = handle;
    states.add(state);
    mounted.set(canvas, state);
    const initial = canvas.getBoundingClientRect();
    state.visible = initial.bottom > 0 && initial.top < window.innerHeight;
    resize();
    state.progress = state.targetProgress;
    return handle;
  }

  function mountAll(root = document) {
    return Array.from(root.querySelectorAll('canvas[data-service-beacon]'), mount).filter(Boolean);
  }
  function destroy(target) {
    if (target) {
      const canvas = typeof target === 'string' ? document.querySelector(target) : target;
      mounted.get(canvas)?.handle.destroy();
    } else Array.from(states).forEach(s => s.handle.destroy());
  }

  window.WebphnBeacon?.destroy?.();
  window.WebphnBeacon = { mount, mountAll, destroy };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => mountAll(), { once: true });
  else mountAll();
})();
