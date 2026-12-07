/* WEBPHN's 3D Brand Sculpture: Hardware-accelerated WebGL 3D extruded W. + Orbital Rings + Metallic Lighting (with 2D Canvas fallback). */
(() => {
  'use strict';

  const TAU = Math.PI * 2;
  const YELLOW = [244, 208, 63];
  const TEAL = [46, 125, 154];
  const clamp = (v, low = 0, high = 1) => Math.max(low, Math.min(high, v));
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  let instance = null;

  /* 3D Math Helpers */
  function rotateVec(p, rx, ry, rz) {
    const cx = Math.cos(rx), sx = Math.sin(rx);
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const cz = Math.cos(rz), sz = Math.sin(rz);
    const y1 = p[1] * cx - p[2] * sx;
    const z1 = p[1] * sx + p[2] * cx;
    const x2 = p[0] * cy + z1 * sy;
    const z2 = -p[0] * sy + z1 * cy;
    return [x2 * cz - y1 * sz, x2 * sz + y1 * cz, z2];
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
    const f = 1 / Math.tan(fov / 2);
    const nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0,
    ]);
  }

  function matRotateXYZ(rx, ry, rz) {
    const cx = Math.cos(rx), sx = Math.sin(rx);
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const cz = Math.cos(rz), sz = Math.sin(rz);
    const mx = new Float32Array([1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, 0, 0, 0, 1]);
    const my = new Float32Array([cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1]);
    const mz = new Float32Array([cz, sz, 0, 0, -sz, cz, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    return matMul(mz, matMul(my, mx));
  }

  function matTranslate(x, y, z) {
    return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
  }

  /* Build extruded 3D W mesh + sphere dot */
  function buildWGeometry() {
    // W outline in XY (y-up)
    const poly = [
      [-0.54, 0.32], [-0.34, 0.32], [-0.25, -0.13], [-0.09, 0.32], [0.08, 0.32],
      [0.22, -0.13], [0.35, 0.32], [0.54, 0.32], [0.33, -0.34], [0.14, -0.34],
      [-0.01, 0.08], [-0.16, -0.34], [-0.36, -0.34],
    ];
    // Triangulate front/back W cleanly via strip quads (4 strokes of W)
    const frontTris = [
      0, 1, 12, 1, 2, 12, 2, 11, 12,
      2, 3, 11, 3, 4, 11, 4, 10, 11,
      4, 5, 10, 5, 9, 10,
      5, 6, 9, 6, 7, 9, 7, 8, 9,
    ];
    const zF = 0.095, zB = -0.095;
    const pos = [], norm = [];
    const pushTri = (a, b, c, n) => {
      pos.push(...a, ...b, ...c);
      norm.push(...n, ...n, ...n);
    };

    for (let i = 0; i < frontTris.length; i += 3) {
      const a = poly[frontTris[i]], b = poly[frontTris[i + 1]], c = poly[frontTris[i + 2]];
      pushTri([a[0], a[1], zF], [b[0], b[1], zF], [c[0], c[1], zF], [0, 0, 1]);
      pushTri([a[0], a[1], zB], [c[0], c[1], zB], [b[0], b[1], zB], [0, 0, -1]);
    }
    for (let i = 0; i < poly.length; i++) {
      const p1 = poly[i], p2 = poly[(i + 1) % poly.length];
      const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
      const len = Math.hypot(dx, dy) || 1;
      // Outward normal for clockwise poly in XY
      const nx = -dy / len, ny = dx / len;
      const v1 = [p1[0], p1[1], zF], v2 = [p2[0], p2[1], zF];
      const v3 = [p2[0], p2[1], zB], v4 = [p1[0], p1[1], zB];
      pushTri(v1, v4, v3, [nx, ny, 0]);
      pushTri(v1, v3, v2, [nx, ny, 0]);
    }

    // Add 3D sphere dot at (0.57, -0.27, 0)
    const cx = 0.57, cy = -0.27, cz = 0, r = 0.068;
    const segs = 12, rings = 8;
    for (let lat = 0; lat < rings; lat++) {
      const t1 = (lat / rings) * Math.PI, t2 = ((lat + 1) / rings) * Math.PI;
      for (let lon = 0; lon < segs; lon++) {
        const p1 = (lon / segs) * TAU, p2 = ((lon + 1) / segs) * TAU;
        const pt = (th, ph) => [
          cx + r * Math.sin(th) * Math.cos(ph),
          cy + r * Math.cos(th),
          cz + r * Math.sin(th) * Math.sin(ph),
        ];
        const nrm = v => [(v[0] - cx) / r, (v[1] - cy) / r, (v[2] - cz) / r];
        const a = pt(t1, p1), b = pt(t2, p1), c = pt(t2, p2), d = pt(t1, p2);
        pos.push(...a, ...b, ...c, ...a, ...c, ...d);
        norm.push(...nrm(a), ...nrm(b), ...nrm(c), ...nrm(a), ...nrm(c), ...nrm(d));
      }
    }
    return { pos: new Float32Array(pos), norm: new Float32Array(norm), count: pos.length / 3 };
  }

  function createWebGLOrbit(canvas) {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' });
    if (!gl) return null;

    // 1. Mesh shader (Metallic Gold W.)
    const meshVS = `
      attribute vec3 aPos;
      attribute vec3 aNorm;
      uniform mat4 uProj;
      uniform mat4 uView;
      uniform mat4 uModel;
      varying vec3 vNorm;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = uModel * vec4(aPos, 1.0);
        vWorldPos = wp.xyz;
        vNorm = mat3(uModel) * aNorm;
        gl_Position = uProj * uView * wp;
      }
    `;
    const meshFS = `
      precision mediump float;
      varying vec3 vNorm;
      varying vec3 vWorldPos;
      void main() {
        vec3 N = normalize(vNorm);
        vec3 V = normalize(vec3(0.0, 0.0, 4.4) - vWorldPos);
        vec3 L1 = normalize(vec3(1.2, 1.4, 2.0));
        vec3 L2 = normalize(vec3(-1.5, -0.6, 1.1));
        vec3 H1 = normalize(L1 + V);
        float diff1 = max(dot(N, L1), 0.0);
        float diff2 = max(dot(N, L2), 0.0);
        float spec = pow(max(dot(N, H1), 0.0), 42.0);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.5);

        vec3 baseGold = vec3(0.957, 0.816, 0.247);
        vec3 deepGold = vec3(0.45, 0.34, 0.07);
        vec3 tealRim = vec3(0.22, 0.62, 0.74);
        vec3 col = deepGold * 0.42 + baseGold * diff1 * 0.92 + tealRim * diff2 * 0.35 + vec3(1.0, 0.96, 0.72) * spec * 0.85 + baseGold * fresnel * 0.45;
        gl_FragColor = vec4(col, 1.0);
      }
    `;

    // 2. Ring & Particle shader
    const lineVS = `
      attribute vec3 aPos;
      uniform mat4 uProj;
      uniform mat4 uView;
      uniform mat4 uModel;
      uniform float uPointSize;
      varying float vDepth;
      void main() {
        vec4 wp = uModel * vec4(aPos, 1.0);
        vDepth = wp.z;
        gl_Position = uProj * uView * wp;
        gl_PointSize = uPointSize;
      }
    `;
    const lineFS = `
      precision mediump float;
      uniform vec3 uColor;
      uniform float uAlpha;
      uniform float uIsPoint;
      varying float vDepth;
      void main() {
        float near = clamp((vDepth + 1.2) / 2.4, 0.15, 1.0);
        float a = uAlpha * (0.28 + near * 0.72);
        if (uIsPoint > 0.5) {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          a *= smoothstep(1.0, 0.0, d);
          a = pow(a, 1.25);
        }
        gl_FragColor = vec4(uColor * a, a);
      }
    `;

    function makeProg(vsS, fsS) {
      const c = (t, s) => {
        const sh = gl.createShader(t);
        gl.shaderSource(sh, s);
        gl.compileShader(sh);
        return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
      };
      const vs = c(gl.VERTEX_SHADER, vsS), fs = c(gl.FRAGMENT_SHADER, fsS);
      if (!vs || !fs) return null;
      const p = gl.createProgram();
      gl.attachShader(p, vs);
      gl.attachShader(p, fs);
      gl.linkProgram(p);
      return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
    }

    const meshProg = makeProg(meshVS, meshFS);
    const lineProg = makeProg(lineVS, lineFS);
    if (!meshProg || !lineProg) return null;

    const geom = buildWGeometry();
    const wPosBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, wPosBuf);
    gl.bufferData(gl.ARRAY_BUFFER, geom.pos, gl.STATIC_DRAW);
    const wNormBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, wNormBuf);
    gl.bufferData(gl.ARRAY_BUFFER, geom.norm, gl.STATIC_DRAW);

    const ringPlanes = [
      { x: 0.36, y: 0.18, z: -0.58, color: [0.957, 0.816, 0.247], phase: 0 },
      { x: 1.26, y: 0.42, z: 0.56, color: [0.22, 0.62, 0.76], phase: 2.1 },
      { x: 0.72, y: 1.05, z: 1.15, color: [0.957, 0.816, 0.247], phase: 4.2 },
    ];
    const ringSegs = 128;
    const ringBufs = ringPlanes.map(rp => {
      const pts = [];
      for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * TAU;
        const v = rotateVec([Math.cos(a), Math.sin(a), 0], rp.x, rp.y, rp.z);
        pts.push(v[0], v[1], v[2]);
      }
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW);
      return { buf: b, rp };
    });

    const nodeBuf = gl.createBuffer();
    const dustPts = [];
    for (let i = 0; i < 42; i++) {
      const a = i * 2.39996;
      const rad = 0.75 + (i % 7) * 0.14;
      dustPts.push(Math.cos(a) * rad, Math.sin(a * 1.7) * 0.85, Math.sin(a) * rad);
    }
    const dustBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, dustBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dustPts), gl.STATIC_DRAW);

    return {
      draw(state) {
        const w = canvas.width, h = canvas.height;
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        const aspect = w / Math.max(1, h);
        const proj = matPerspective(0.62, aspect, 0.1, 20);
        const view = matTranslate(0, 0.04, -3.55);

        const gx = -0.26 + (state.progress - 0.5) * 0.22 + state.pointerY * 0.14;
        const gy = 0.18 + Math.sin(state.clock * 0.24) * 0.36 + (state.progress - 0.5) * 0.95 + state.pointerX * 0.25;
        const gz = -0.10 + Math.sin(state.clock * 0.14) * 0.08;
        const ringModel = matRotateXYZ(gx, gy, gz);

        // Draw 3D W emblem
        gl.enable(gl.DEPTH_TEST);
        gl.disable(gl.BLEND);
        gl.useProgram(meshProg);
        const xTilt = -0.07 + state.pointerY * 0.12;
        const yTilt = -0.13 + state.pointerX * 0.24 + (state.progress - 0.5) * 0.26 + Math.sin(state.clock * 0.45) * 0.07;
        const wModel = matRotateXYZ(xTilt, yTilt, -0.06);

        gl.uniformMatrix4fv(gl.getUniformLocation(meshProg, 'uProj'), false, proj);
        gl.uniformMatrix4fv(gl.getUniformLocation(meshProg, 'uView'), false, view);
        gl.uniformMatrix4fv(gl.getUniformLocation(meshProg, 'uModel'), false, wModel);

        const mPos = gl.getAttribLocation(meshProg, 'aPos');
        gl.bindBuffer(gl.ARRAY_BUFFER, wPosBuf);
        gl.enableVertexAttribArray(mPos);
        gl.vertexAttribPointer(mPos, 3, gl.FLOAT, false, 0, 0);

        const mNorm = gl.getAttribLocation(meshProg, 'aNorm');
        gl.bindBuffer(gl.ARRAY_BUFFER, wNormBuf);
        gl.enableVertexAttribArray(mNorm);
        gl.vertexAttribPointer(mNorm, 3, gl.FLOAT, false, 0, 0);

        gl.drawArrays(gl.TRIANGLES, 0, geom.count);

        // Draw Orbital Rings & Additive Glow Nodes
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.depthMask(false);
        gl.useProgram(lineProg);

        gl.uniformMatrix4fv(gl.getUniformLocation(lineProg, 'uProj'), false, proj);
        gl.uniformMatrix4fv(gl.getUniformLocation(lineProg, 'uView'), false, view);
        gl.uniformMatrix4fv(gl.getUniformLocation(lineProg, 'uModel'), false, ringModel);
        const lPos = gl.getAttribLocation(lineProg, 'aPos');
        gl.enableVertexAttribArray(lPos);

        const nodeCoords = [];
        const nodeColors = [];
        ringBufs.forEach(({ buf, rp }, idx) => {
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.vertexAttribPointer(lPos, 3, gl.FLOAT, false, 0, 0);
          gl.uniform3fv(gl.getUniformLocation(lineProg, 'uColor'), rp.color);
          gl.uniform1f(gl.getUniformLocation(lineProg, 'uAlpha'), 0.65);
          gl.uniform1f(gl.getUniformLocation(lineProg, 'uIsPoint'), 0.0);
          gl.uniform1f(gl.getUniformLocation(lineProg, 'uPointSize'), 1.0);
          gl.drawArrays(gl.LINE_LOOP, 0, ringSegs);

          for (let j = 0; j < 3; j++) {
            const a = rp.phase + j * TAU / 3 + state.clock * (idx === 1 ? -0.26 : 0.22);
            const pt = rotateVec([Math.cos(a), Math.sin(a), 0], rp.x, rp.y, rp.z);
            nodeCoords.push(pt[0], pt[1], pt[2]);
            nodeColors.push(rp.color);
          }
        });

        // Glowing nodes
        gl.uniform1f(gl.getUniformLocation(lineProg, 'uIsPoint'), 1.0);
        for (let k = 0; k < nodeColors.length; k++) {
          gl.bindBuffer(gl.ARRAY_BUFFER, nodeBuf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(nodeCoords.slice(k * 3, k * 3 + 3)), gl.DYNAMIC_DRAW);
          gl.vertexAttribPointer(lPos, 3, gl.FLOAT, false, 0, 0);
          gl.uniform3fv(gl.getUniformLocation(lineProg, 'uColor'), nodeColors[k]);
          gl.uniform1f(gl.getUniformLocation(lineProg, 'uAlpha'), 1.0);
          gl.uniform1f(gl.getUniformLocation(lineProg, 'uPointSize'), (k % 3 === 0 ? 18.0 : 11.0) * state.dpr);
          gl.drawArrays(gl.POINTS, 0, 1);
        }

        // Dust particles
        gl.bindBuffer(gl.ARRAY_BUFFER, dustBuf);
        gl.vertexAttribPointer(lPos, 3, gl.FLOAT, false, 0, 0);
        gl.uniformMatrix4fv(gl.getUniformLocation(lineProg, 'uModel'), false, matRotateXYZ(gx * 0.4, state.clock * 0.06 + gy * 0.4, 0));
        gl.uniform3fv(gl.getUniformLocation(lineProg, 'uColor'), [0.55, 0.82, 0.90]);
        gl.uniform1f(gl.getUniformLocation(lineProg, 'uAlpha'), 0.42);
        gl.uniform1f(gl.getUniformLocation(lineProg, 'uPointSize'), 4.0 * state.dpr);
        gl.drawArrays(gl.POINTS, 0, dustPts.length / 3);

        gl.depthMask(true);
        gl.disable(gl.BLEND);
        gl.disable(gl.DEPTH_TEST);
      },
      destroy() {
        gl.deleteBuffer(wPosBuf);
        gl.deleteBuffer(wNormBuf);
        gl.deleteBuffer(nodeBuf);
        gl.deleteBuffer(dustBuf);
        ringBufs.forEach(r => gl.deleteBuffer(r.buf));
      },
    };
  }

  /* 2D Canvas Fallback */
  function createFallback2DOrbit(canvas) {
    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return null;
    const rotate2 = (p, x, y, z) => {
      const cx = Math.cos(x), sx = Math.sin(x), cy = Math.cos(y), sy = Math.sin(y), cz = Math.cos(z), sz = Math.sin(z);
      const py = p.y * cx - p.z * sx, pz = p.y * sx + p.z * cx;
      const px = p.x * cy + pz * sy, dz = -p.x * sy + pz * cy;
      return { x: px * cz - py * sz, y: px * sz + py * cz, z: dz };
    };
    const project = (pt, rad, cx, cy) => {
      const p = 4.4 / (4.4 - pt.z);
      return { x: cx + pt.x * rad * p, y: cy + pt.y * rad * p, z: pt.z, scale: p };
    };
    return {
      draw(state) {
        const w = state.width, h = state.height, dpr = state.dpr;
        const radius = Math.min(w * 0.385, h * 0.375);
        const centerX = w * 0.5, centerY = h * 0.445;
        context.setTransform(dpr, 0, 0, dpr, 0, 0);
        context.clearRect(0, 0, w, h);
        const gx = -0.30 + (state.progress - 0.5) * 0.17 + state.pointerY * 0.10;
        const gy = 0.18 + Math.sin(state.clock * 0.105) * 0.30 + (state.progress - 0.5) * 0.85 + state.pointerX * 0.16;
        const gz = -0.12 + Math.sin(state.clock * 0.08) * 0.08;
        const rings = [
          { x: 0.36, y: 0.18, z: -0.58, color: YELLOW },
          { x: 1.26, y: 0.42, z: 0.56, color: TEAL },
          { x: 0.72, y: 1.05, z: 1.15, color: YELLOW },
        ];
        rings.forEach(r => {
          context.beginPath();
          for (let i = 0; i <= 96; i++) {
            const a = (i / 96) * TAU;
            const pt = project(rotate2(rotate2({ x: Math.cos(a), y: Math.sin(a), z: 0 }, r.x, r.y, r.z), gx, gy, gz), radius, centerX, centerY);
            if (i === 0) context.moveTo(pt.x, pt.y); else context.lineTo(pt.x, pt.y);
          }
          context.strokeStyle = rgba(r.color, 0.5);
          context.lineWidth = 0.9;
          context.stroke();
        });
        const points = [[-0.54, -0.32], [-0.34, -0.32], [-0.25, 0.13], [-0.09, -0.32], [0.08, -0.32], [0.22, 0.13], [0.35, -0.32], [0.54, -0.32], [0.33, 0.34], [0.14, 0.34], [-0.01, -0.08], [-0.16, 0.34], [-0.36, 0.34]];
        const front = points.map(([x, y]) => project(rotate2({ x, y, z: 0.09 }, -0.07 + state.pointerY * 0.05, -0.13 + state.pointerX * 0.12, -0.07), radius, centerX, centerY));
        context.beginPath();
        front.forEach((p, idx) => idx ? context.lineTo(p.x, p.y) : context.moveTo(p.x, p.y));
        context.closePath();
        context.fillStyle = '#f4d03f';
        context.fill();
      },
      destroy() {},
    };
  }

  function mount(host) {
    const element = typeof host === 'string' ? document.querySelector(host) : host;
    if (!element || typeof element.appendChild !== 'function') return null;
    if (instance?.host === element) return api;
    destroy();

    const canvas = document.createElement('canvas');
    canvas.className = 'night-orbit-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;opacity:0;transition:opacity 0.5s ease;';
    element.appendChild(canvas);

    const renderer = createWebGLOrbit(canvas) || createFallback2DOrbit(canvas);
    if (!renderer) { canvas.remove(); return null; }

    const fallback = element.querySelector('.orbit-art');
    const fallbackDot = fallback?.querySelector('.orbit-dot');
    const fallbackOpacity = fallback?.style.opacity || '';
    const fallbackAnimation = fallbackDot?.style.animation || '';
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cleanup = [];
    const state = {
      host: element, canvas, fallback, frame: 0, width: 0, height: 0, dpr: 1,
      visible: false, reduced: motion.matches, paused: !!element.closest('[data-phn-motion-paused="true"]'),
      lastTime: 0, clock: 0, progress: 0, targetProgress: 0, externalProgress: null,
      pointerX: 0, pointerY: 0, targetPointerX: 0, targetPointerY: 0, destroyed: false,
    };
    instance = state;

    const listen = (t, ev, cb, opt) => { t.addEventListener(ev, cb, opt); cleanup.push(() => t.removeEventListener(ev, cb, opt)); };
    const showFallback = () => {
      canvas.style.opacity = '0';
      if (fallback) fallback.style.opacity = fallbackOpacity;
      if (fallbackDot) fallbackDot.style.animation = state.reduced ? 'none' : fallbackAnimation;
      element.classList.remove('has-night-orbit');
    };
    const stop = () => { if (state.frame) cancelAnimationFrame(state.frame); state.frame = 0; state.lastTime = 0; };
    const runnable = () => !state.destroyed && !state.reduced && !state.paused && state.visible && !document.hidden && state.width > 0 && state.height > 0;

    function sync() {
      if (state.reduced) { stop(); showFallback(); }
      else if (runnable() && !state.frame) state.frame = requestAnimationFrame(tick);
      else if (!runnable()) stop();
    }

    function measureScroll() {
      if (state.externalProgress !== null) { state.targetProgress = state.externalProgress; return; }
      const box = element.getBoundingClientRect();
      state.targetProgress = clamp((window.innerHeight - box.top) / (window.innerHeight + box.height));
    }

    function resize() {
      const box = element.getBoundingClientRect();
      state.width = Math.max(0, box.width);
      state.height = Math.max(0, box.height);
      state.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const width = Math.max(1, Math.round(state.width * state.dpr));
      const height = Math.max(1, Math.round(state.height * state.dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        if (state.paused) showFallback();
      }
      measureScroll();
      sync();
    }

    function tick(timestamp) {
      state.frame = 0;
      if (!runnable()) return;
      const elapsed = state.lastTime ? Math.min((timestamp - state.lastTime) / 1000, 0.05) : 1 / 60;
      state.lastTime = timestamp;
      state.clock += elapsed;
      const easing = 1 - Math.exp(-elapsed * 6);
      state.progress += (state.targetProgress - state.progress) * easing;
      state.pointerX += (state.targetPointerX - state.pointerX) * easing;
      state.pointerY += (state.targetPointerY - state.pointerY) * easing;
      try {
        renderer.draw(state);
        if (canvas.style.opacity !== '1') {
          canvas.style.opacity = '1';
          if (fallback) fallback.style.opacity = '0';
          element.classList.add('has-night-orbit');
        }
      } catch {
        stop(); showFallback(); return;
      }
      state.frame = requestAnimationFrame(tick);
    }

    listen(element, 'pointermove', e => {
      if (e.pointerType === 'touch') return;
      const box = element.getBoundingClientRect();
      state.targetPointerX = clamp((e.clientX - box.left) / Math.max(1, box.width) * 2 - 1, -1, 1);
      state.targetPointerY = clamp((e.clientY - box.top) / Math.max(1, box.height) * 2 - 1, -1, 1);
    }, { passive: true });
    listen(element, 'pointerleave', () => { state.targetPointerX = state.targetPointerY = 0; });
    listen(window, 'scroll', measureScroll, { passive: true });
    listen(window, 'resize', resize, { passive: true });
    listen(document, 'visibilitychange', sync);
    listen(window, 'webphn:motion', e => { state.paused = !!e.detail?.paused; sync(); });

    const onMotion = () => { state.reduced = motion.matches; sync(); };
    listen(motion, 'change', onMotion);

    const observer = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(entries => {
      state.visible = entries.some(en => en.isIntersecting);
      sync();
    }, { threshold: 0 }) : null;
    if (observer) { observer.observe(element); cleanup.push(() => observer.disconnect()); }
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro) { ro.observe(element); cleanup.push(() => ro.disconnect()); }

    state.cleanup = () => {
      state.destroyed = true;
      stop();
      cleanup.forEach(fn => fn());
      renderer.destroy();
      canvas.remove();
      if (fallback) fallback.style.opacity = fallbackOpacity;
      if (fallbackDot) fallbackDot.style.animation = fallbackAnimation;
      element.classList.remove('has-night-orbit');
    };

    resize();
    state.progress = state.targetProgress;
    if (state.reduced) showFallback();
    return api;
  }

  function update(progress) {
    if (!instance || !Number.isFinite(progress)) return;
    instance.externalProgress = clamp(progress);
    instance.targetProgress = instance.externalProgress;
  }

  function destroy() {
    instance?.cleanup?.();
    instance = null;
  }

  const api = { mount, update, destroy };
  window.WebphnOrbit = api;
})();
