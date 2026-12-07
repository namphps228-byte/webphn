/* Moving pigment: GPU WebGL GLSL Fluid/Ink Shader with 2D Canvas fallback & PJAX lifecycle. */
(() => {
  'use strict';

  const phases = { coast: 1.8, tide: 0.3, lagoon: 4.3, current: 6.2 };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const unit = v => Math.min(1, Math.max(0, v));
  let cleanupFns = [];

  function isPaused() {
    const mission = document.getElementById('webphn-mission');
    if (mission) return !mission.classList.contains('ms-motion-on');
    const services = document.getElementById('webphn-services');
    if (services && services.querySelector('.svc-motion[aria-pressed]')) {
      return services.classList.contains('svc-motion-paused');
    }
    const home = document.querySelector('[data-phn-motion-paused]');
    return home ? home.getAttribute('data-phn-motion-paused') === 'true' : reduced.matches;
  }

  function createWebGLRenderer(canvas, phase) {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
    if (!gl) return null;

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
      uniform float uTime;
      uniform float uAspect;
      uniform vec2 uHand;
      uniform float uPressure;
      uniform float uVelocity;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.02;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = vec2(vUv.x * uAspect, 1.0 - vUv.y);
        float t = uTime * 0.42;

        vec2 eddy = vec2(uAspect * (0.66 + 0.12 * sin(t * 0.95)), 0.52 + 0.16 * sin(t * 1.2 + 1.0));
        vec2 d = p - eddy;
        float r = 0.48 + min(0.28, uAspect * 0.11);
        float falloff = clamp(1.0 - dot(d, d) / (r * r), 0.0, 1.0);
        float angle = falloff * falloff * (3.6 + 1.4 * sin(t));
        float ca = cos(angle), sa = sin(angle);
        vec2 warped = eddy + vec2(d.x * ca - d.y * sa, d.x * sa + d.y * ca);

        // Pointer vortex swirl
        if (uPressure > 0.004) {
          vec2 hp = vec2(uHand.x * uAspect, uHand.y);
          vec2 hd = p - hp;
          float inf = clamp(1.0 - dot(hd, hd) * 6.5, 0.0, 1.0) * uPressure;
          warped += vec2(-hd.y, hd.x) * inf * 1.45;
          warped -= hd * inf * 0.22;
        }

        float n1 = fbm(warped * 2.1 + vec2(t * 0.35, -t * 0.25));
        float n2 = fbm(warped * 4.2 - vec2(t * 0.45, n1 * 1.8) + uVelocity * 0.18);
        float stream = warped.y - 0.53 - 0.20 * sin(warped.x * 2.8 - t) - 0.11 * (n1 - 0.5) - 0.06 * (n2 - 0.5);

        float body = clamp(1.0 - abs(stream) * 3.1, 0.0, 1.0);
        float lamina = 0.5 + 0.5 * sin(stream * 62.0 + n2 * 5.0 - t * 1.4);
        float thread = clamp(1.0 - abs(stream + 0.06 + (n1 - 0.5) * 0.03) * 85.0, 0.0, 1.0);
        float edge = clamp(1.0 - abs(stream - 0.13) * 28.0, 0.0, 1.0) * (0.5 + 0.5 * lamina);

        float warm = clamp(0.22 + 0.58 * sin(warped.x * 3.4 + t * 0.9) + thread * 0.65, 0.0, 1.0);
        float light = body * (0.36 + 0.42 * lamina * lamina) + thread * 0.58;

        vec3 deepTeal = vec3(0.04, 0.19, 0.25);
        vec3 cyanSilk = vec3(0.18, 0.52, 0.64);
        vec3 goldVein = vec3(0.96, 0.82, 0.25);
        vec3 col = deepTeal * body + mix(cyanSilk, goldVein, warm) * light + goldVein * edge * 0.38;

        float alpha = clamp(body * body * 0.66 + lamina * body * 0.16 + thread * 0.34 + edge * 0.28, 0.0, 0.90);
        gl_FragColor = vec4(col * alpha, alpha);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    }
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const loc = n => gl.getUniformLocation(prog, n);
    return {
      resize(w, h) {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const cw = Math.max(1, Math.round(w * dpr));
        const ch = Math.max(1, Math.round(h * dpr));
        if (canvas.width !== cw || canvas.height !== ch) {
          canvas.width = cw;
          canvas.height = ch;
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
      },
      paint(state) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(prog);
        gl.uniform1f(loc('uTime'), state.time + phase);
        gl.uniform1f(loc('uAspect'), state.aspect);
        gl.uniform2f(loc('uHand'), state.x, state.y);
        gl.uniform1f(loc('uPressure'), state.pressure);
        gl.uniform1f(loc('uVelocity'), window.WebphnExperience ? (window.WebphnExperience.getVelocity() / 1600) : 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      },
      destroy() {
        gl.deleteBuffer(buf);
        gl.deleteProgram(prog);
      },
    };
  }

  function createFallback2DRenderer(canvas, phase) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const turns = Math.PI * 2;
    const sine = new Float32Array(4096);
    for (let i = 0; i < sine.length; i++) sine[i] = Math.sin(i * turns / sine.length);
    const sin = a => sine[Math.floor(a * (4096 / turns)) & 4095];
    const cos = a => sin(a + Math.PI / 2);
    let pixels = null, xCoords = null, yCoords = null;

    return {
      resize(w, h) {
        const scale = Math.min(0.55, 340 / w, 220 / h);
        const width = Math.max(1, Math.round(w * scale));
        const height = Math.max(1, Math.round(h * scale));
        if (pixels && canvas.width === width && canvas.height === height) return;
        canvas.width = width;
        canvas.height = height;
        pixels = ctx.createImageData(width, height);
        xCoords = Float32Array.from({ length: width }, (_, i) => (i + 0.5) / height);
        yCoords = Float32Array.from({ length: height }, (_, i) => (i + 0.5) / height);
      },
      paint(state) {
        if (!pixels) return;
        const width = canvas.width, height = canvas.height, data = pixels.data;
        const time = state.time + phase, aspect = state.aspect;
        const eddyX = aspect * (0.67 + 0.13 * sin(time * 0.41));
        const eddyY = 0.52 + 0.18 * sin(time * 0.54 + 1);
        const radius = 0.44 + Math.min(0.28, aspect * 0.10);
        const spin = 4.1 + 1.6 * sin(time * 0.51);
        const handX = state.x * aspect, handY = state.y;
        let n = 0;
        for (let row = 0; row < height; row++) {
          const y = yCoords[row], dy = y - eddyY, handDy = y - handY;
          for (let col = 0; col < width; col++) {
            const x = xCoords[col], dx = x - eddyX;
            const falloff = unit(1 - (dx * dx + dy * dy) / (radius * radius));
            const angle = falloff * falloff * spin;
            let u = eddyX + dx * cos(angle) - dy * sin(angle);
            let v = eddyY + dx * sin(angle) + dy * cos(angle);
            if (state.pressure > 0.005) {
              const handDx = x - handX;
              const inf = unit(1 - (handDx * handDx + handDy * handDy) * 7.5) * state.pressure;
              u -= handDy * inf * 1.3;
              v += handDx * inf * 1.3;
            }
            const ripple = sin(u * 5.3 + v * 2 - time * 0.77);
            const stream = v - 0.55 - 0.19 * sin(u * 2.9 - time * 0.46) - 0.077 * ripple;
            const body = unit(1 - Math.abs(stream) * 3.6);
            const lamina = 0.5 + 0.5 * sin(stream * 79 + 1.1 * ripple);
            const thread = unit(1 - Math.abs(stream + 0.07 + ripple * 0.012) * 98);
            const warm = unit(0.24 + 0.55 * sin(u * 3.8 + time * 0.59) + thread * 0.56);
            const light = body * (0.34 + 0.38 * lamina * lamina) + thread * 0.46;
            const edge = unit(1 - Math.abs(stream - 0.12) * 31) * (0.55 + 0.40 * lamina);
            data[n++] = 14 + light * (39 + 200 * warm) + edge * 34;
            data[n++] = 55 + light * (112 + 48 * warm) + edge * 35;
            data[n++] = 67 + light * (110 - 97 * warm) + edge * 26;
            data[n++] = Math.min(225, body * body * 155 + lamina * body * 38 + thread * 50 + edge * 65);
          }
        }
        ctx.putImageData(pixels, 0, 0);
      },
      destroy() {},
    };
  }

  function destroyInk() {
    cleanupFns.forEach(fn => { try { fn(); } catch {} });
    cleanupFns = [];
  }

  function initInk() {
    destroyInk();
    const canvases = Array.from(document.querySelectorAll('canvas[data-phn-ink]'));
    if (!canvases.length) return;

    const states = new Map();
    let frame = 0;
    let explicitPause;

    function paused() {
      if (typeof explicitPause === 'boolean') return explicitPause;
      return isPaused();
    }

    function resize(state) {
      const box = state.canvas.getBoundingClientRect();
      if (!box.width || !box.height) return;
      state.aspect = box.width / box.height;
      state.renderer.resize(box.width, box.height);
      if (state.visible) state.renderer.paint(state);
    }

    function animate(now) {
      frame = 0;
      if (document.hidden || paused()) return;
      for (const state of states.values()) {
        if (!state.visible) continue;
        const dt = state.last ? Math.min(0.06, (now - state.last) / 1000) : 0.016;
        state.last = now;
        state.time += dt * 0.9;
        const ease = 1 - Math.exp(-dt * 8);
        state.x += (state.targetX - state.x) * ease;
        state.y += (state.targetY - state.y) * ease;
        state.pressure += (state.strength - state.pressure) * ease;
        state.renderer.paint(state);
      }
      wake();
    }

    function wake() {
      const active = !document.hidden && !paused() && Array.from(states.values()).some(s => s.visible);
      if (active && !frame) frame = requestAnimationFrame(animate);
      if (!active && frame) { cancelAnimationFrame(frame); frame = 0; }
    }

    const inView = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        const state = states.get(entry.target);
        if (!state) continue;
        state.visible = entry.isIntersecting;
        state.last = 0;
        if (state.visible) state.renderer.paint(state);
      }
      wake();
    }) : null;

    const sizes = 'ResizeObserver' in window ? new ResizeObserver(entries => {
      for (const entry of entries) {
        const state = states.get(entry.target);
        if (state) resize(state);
      }
      wake();
    }) : null;

    for (const canvas of canvases) {
      const phase = phases[canvas.dataset.phnInk] ?? 2.6;
      const renderer = createWebGLRenderer(canvas, phase) || createFallback2DRenderer(canvas, phase);
      if (!renderer) continue;
      const rect = canvas.getBoundingClientRect();
      const state = {
        canvas, renderer, aspect: 1, last: 0, time: 0,
        visible: !inView || (rect.bottom > 0 && rect.top < window.innerHeight),
        x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5, strength: 0, pressure: 0,
      };
      states.set(canvas, state);
      resize(state);
      sizes?.observe(canvas);
      inView?.observe(canvas);

      const surface = canvas.parentElement;
      const onMove = e => {
        if (e.pointerType === 'touch' || !state.visible || paused()) return;
        const box = canvas.getBoundingClientRect();
        state.targetX = unit((e.clientX - box.left) / Math.max(1, box.width));
        state.targetY = unit((e.clientY - box.top) / Math.max(1, box.height));
        state.strength = 1;
      };
      const onLeave = () => { state.strength = 0; };
      surface.addEventListener('pointermove', onMove, { passive: true });
      surface.addEventListener('pointerleave', onLeave);
      cleanupFns.push(() => {
        surface.removeEventListener('pointermove', onMove);
        surface.removeEventListener('pointerleave', onLeave);
        renderer.destroy();
      });
    }

    const onMotion = e => { explicitPause = e.detail?.paused; wake(); };
    window.addEventListener('webphn:motion', onMotion);
    document.addEventListener('visibilitychange', wake);
    reduced.addEventListener('change', wake);

    const mission = document.getElementById('webphn-mission');
    let mo = null;
    if (mission) {
      mo = new MutationObserver(wake);
      mo.observe(mission, { attributes: true, attributeFilter: ['class'] });
    }

    cleanupFns.push(() => {
      cancelAnimationFrame(frame);
      inView?.disconnect();
      sizes?.disconnect();
      mo?.disconnect();
      window.removeEventListener('webphn:motion', onMotion);
      document.removeEventListener('visibilitychange', wake);
      reduced.removeEventListener('change', wake);
    });

    wake();
  }

  window.WebphnInitInk = initInk;
  window.WebphnDestroyInk = destroyInk;
  initInk();
})();
