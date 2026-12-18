/* WebGL viewer for one PlantCraft growth sequence.
 *
 * The mesh connectivity is fixed; each stored frame only holds vertex positions, so
 * scrubbing interpolates positions between neighbouring frames. Clicking picks an
 * organ through an offscreen ID pass; the selection is by organ index, which is the
 * same in every frame (that is the cross-frame correspondence being shown). */
(function () {
  "use strict";

  function decode(b64, Type) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Type(bytes.buffer);
  }

  // ---- 4x4 matrices (column-major, as WebGL expects) ----
  function perspective(fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
  }
  function lookAt(eye, target, up) {
    let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
    let l = Math.hypot(zx, zy, zz); zx /= l; zy /= l; zz /= l;
    let xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
    l = Math.hypot(xx, xy, xz); xx /= l; xy /= l; xz /= l;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return new Float32Array([
      xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]), -(yx * eye[0] + yy * eye[1] + yz * eye[2]), -(zx * eye[0] + zy * eye[1] + zz * eye[2]), 1,
    ]);
  }
  function mul(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      let s = 0;
      for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
      o[c * 4 + r] = s;
    }
    return o;
  }

  const VS = `
    attribute vec3 aPos; attribute vec3 aNormal; attribute vec3 aColor; attribute vec3 aIdColor;
    attribute float aOrgan; attribute float aVis;
    uniform mat4 uMVP;
    varying vec3 vNormal; varying vec3 vColor; varying vec3 vIdColor; varying float vOrgan;
    void main() {
      vNormal = aNormal; vColor = aColor; vIdColor = aIdColor; vOrgan = aOrgan;
      gl_Position = aVis > 0.5 ? uMVP * vec4(aPos, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
    }`;
  const FS = `
    precision mediump float;
    varying vec3 vNormal; varying vec3 vColor; varying vec3 vIdColor; varying float vOrgan;
    uniform vec3 uLight; uniform float uMode; uniform float uSel;
    void main() {
      if (uMode > 1.5) {  // pick pass: organ index + 1 in the red channel
        gl_FragColor = vec4((vOrgan + 1.0) / 255.0, 0.0, 0.0, 1.0);
        return;
      }
      vec3 n = normalize(vNormal);
      if (!gl_FrontFacing) n = -n;
      float ndl = dot(n, uLight);
      vec3 base;
      float shade;
      if (uMode > 0.5) {
        base = vIdColor;
        shade = 0.62 + 0.38 * clamp(abs(ndl), 0.0, 1.0);
      } else {
        base = vColor;
        float wrap = pow(clamp(0.35 + 0.65 * ndl, 0.0, 1.0), 1.4);
        shade = 0.42 + 0.14 * n.z + 0.72 * wrap;
      }
      vec3 c = base * shade;
      if (uSel > -0.5) {
        if (abs(vOrgan - uSel) < 0.5) c = mix(c, vec3(0.89, 0.29, 0.28), 0.55) + 0.05;
        else c = mix(c, vec3(dot(c, vec3(0.333))), 0.6) * 0.75 + 0.12;
      }
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`;
  const GVS = `
    attribute vec3 aPos; attribute float aShade; uniform mat4 uMVP; varying float vShade;
    void main() { vShade = aShade; gl_Position = uMVP * vec4(aPos, 1.0); }`;
  const GFS = `
    precision mediump float; varying float vShade;
    void main() {
      float r = clamp(vShade, 0.0, 1.0);
      vec3 ground = vec3(0.78, 0.72, 0.63);
      vec3 shadow = vec3(0.55, 0.50, 0.43);
      vec3 c = mix(shadow, ground, smoothstep(0.0, 0.18, r));
      gl_FragColor = vec4(c, 1.0 - smoothstep(0.55, 1.0, r));
    }`;

  function compile(gl, vs, fs) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([type, src]) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  }

  class PlantViewer {
    constructor(canvas, data, opts) {
      this.canvas = canvas;
      this.data = data;
      this.opts = opts || {};
      const gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true });
      if (!gl) throw new Error("WebGL unavailable");
      this.gl = gl;
      const F = (this.F = data.n_frames), V = (this.V = data.n_vertices);
      const O = (this.O = data.organs.length);
      this.times = data.times;
      const q = decode(data.positions, Uint16Array);
      const lo = data.lo, hi = data.hi;
      this.frames = [];
      for (let f = 0; f < F; f++) {
        const a = new Float32Array(V * 3);
        for (let i = 0; i < V * 3; i++) {
          const ax = i % 3;
          a[i] = lo[ax] + (q[f * V * 3 + i] / 65535) * (hi[ax] - lo[ax]);
        }
        this.frames.push(a);
      }
      this.alive = decode(data.alive, Uint8Array);
      this.faces = decode(data.faces, Uint16Array);
      this.organOf = decode(data.organ_index, Uint8Array);
      const colors = decode(data.colors, Uint8Array);
      this.blocks = [];
      let start = 0;
      data.organs.forEach((o) => { this.blocks.push([start, start + o.vertices]); start += o.vertices; });

      const color = new Float32Array(V * 3), idColor = new Float32Array(V * 3), organ = new Float32Array(V);
      for (let v = 0; v < V; v++) {
        const k = this.organOf[v];
        organ[v] = k;
        for (let c = 0; c < 3; c++) {
          color[v * 3 + c] = colors[v * 3 + c] / 255;
          idColor[v * 3 + c] = data.organs[k].color[c] / 255;
        }
      }
      this.pos = new Float32Array(V * 3);
      this.nrm = new Float32Array(V * 3);
      this.vis = new Float32Array(V);
      this.organVisible = new Uint8Array(O);

      this.prog = compile(gl, VS, FS);
      this.gprog = compile(gl, GVS, GFS);
      const buf = (arr, usage) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, usage); return b; };
      this.bPos = buf(this.pos, gl.DYNAMIC_DRAW);
      this.bNrm = buf(this.nrm, gl.DYNAMIC_DRAW);
      this.bVis = buf(this.vis, gl.DYNAMIC_DRAW);
      this.bCol = buf(color, gl.STATIC_DRAW);
      this.bId = buf(idColor, gl.STATIC_DRAW);
      this.bOrg = buf(organ, gl.STATIC_DRAW);
      this.bIdx = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.bIdx);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, this.faces, gl.STATIC_DRAW);

      // Ground disc (triangle fan): aShade = normalised radius, darker near the stem foot.
      const R = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) * 1.1;
      const cx = (lo[0] + hi[0]) / 2, cy = (lo[1] + hi[1]) / 2;
      const ring = [], shade = [];
      ring.push(0, 0, 0); shade.push(0);
      const N = 72;
      for (let i = 0; i <= N; i++) {
        const a = (i / N) * Math.PI * 2;
        ring.push(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 0); shade.push(1);
      }
      this.groundCount = N + 2;
      this.bGround = buf(new Float32Array(ring), gl.STATIC_DRAW);
      this.bGroundShade = buf(new Float32Array(shade), gl.STATIC_DRAW);

      this.target = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, hi[2] * 0.5];
      this.radius = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2]) * 0.5;
      this.azimuth = this.opts.azimuth !== undefined ? this.opts.azimuth : -20;
      this.elevation = 10;
      this.distance = (this.radius / Math.sin((30 * Math.PI) / 360)) * (this.opts.zoom || 1);
      this.mode = 0;
      this.selected = -1;
      this.t = 1;
      this.light = data.light_dir;
      this.onSelect = null;
      this.onTime = null;
      this.labelEl = this.opts.labels || null;
      this.showLabels = true;
      this.playing = false;
      this._pick = null;
      this._bindInput();
      this.setTime(this.opts.t !== undefined ? this.opts.t : 1);
      new ResizeObserver(() => this.draw()).observe(canvas);
    }

    setTime(t) {
      this.t = Math.min(1, Math.max(0, t));
      const F = this.F, V = this.V, O = this.O;
      const f = this.t * (F - 1);
      const i0 = Math.min(F - 1, Math.floor(f)), i1 = Math.min(F - 1, i0 + 1), w = f - i0;
      const A = this.frames[i0], B = this.frames[i1];
      for (let k = 0; k < O; k++) {
        const a0 = this.alive[i0 * O + k], a1 = this.alive[i1 * O + k];
        const [s, e] = this.blocks[k];
        let visible = 1, src = null;
        if (a0 && a1) src = null;
        else if (!a0 && a1 && w >= 0.5) src = B;
        else visible = 0;
        this.organVisible[k] = visible;
        for (let v = s; v < e; v++) {
          this.vis[v] = visible;
          for (let c = 0; c < 3; c++) {
            const j = v * 3 + c;
            this.pos[j] = !visible ? 0 : src ? src[j] : A[j] + (B[j] - A[j]) * w;
          }
        }
      }
      this._normals();
      const gl = this.gl;
      gl.bindBuffer(gl.ARRAY_BUFFER, this.bPos); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.pos);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.bNrm); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.nrm);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.bVis); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.vis);
      this.draw();
      if (this.onTime) this.onTime(this.t);
    }

    _normals() {
      const n = this.nrm, p = this.pos, f = this.faces;
      n.fill(0);
      for (let i = 0; i < f.length; i += 3) {
        const a = f[i] * 3, b = f[i + 1] * 3, c = f[i + 2] * 3;
        const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2];
        const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        for (const idx of [a, b, c]) { n[idx] += nx; n[idx + 1] += ny; n[idx + 2] += nz; }
      }
      for (let i = 0; i < n.length; i += 3) {
        const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1;
        n[i] /= l; n[i + 1] /= l; n[i + 2] /= l;
      }
    }

    camera() {
      const az = (this.azimuth * Math.PI) / 180, el = (this.elevation * Math.PI) / 180;
      const eye = [
        this.target[0] + this.distance * Math.cos(el) * Math.cos(az),
        this.target[1] + this.distance * Math.cos(el) * Math.sin(az),
        this.target[2] + this.distance * Math.sin(el),
      ];
      const w = this.canvas.width, h = this.canvas.height;
      const proj = perspective((30 * Math.PI) / 180, w / Math.max(h, 1), this.distance * 0.05, this.distance * 6);
      return mul(proj, lookAt(eye, this.target, [0, 0, 1]));
    }

    _resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(this.canvas.clientWidth * dpr), h = Math.round(this.canvas.clientHeight * dpr);
      if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; this._pick = null; }
    }

    _attrib(prog, name, buffer, size) {
      const gl = this.gl, loc = gl.getAttribLocation(prog, name);
      if (loc < 0) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    }

    _drawPlant(mvp, mode) {
      const gl = this.gl, p = this.prog;
      gl.useProgram(p);
      this._attrib(p, "aPos", this.bPos, 3);
      this._attrib(p, "aNormal", this.bNrm, 3);
      this._attrib(p, "aColor", this.bCol, 3);
      this._attrib(p, "aIdColor", this.bId, 3);
      this._attrib(p, "aOrgan", this.bOrg, 1);
      this._attrib(p, "aVis", this.bVis, 1);
      gl.uniformMatrix4fv(gl.getUniformLocation(p, "uMVP"), false, mvp);
      gl.uniform3fv(gl.getUniformLocation(p, "uLight"), this.light);
      gl.uniform1f(gl.getUniformLocation(p, "uMode"), mode);
      gl.uniform1f(gl.getUniformLocation(p, "uSel"), mode > 1.5 ? -1 : this.selected);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.bIdx);
      gl.drawElements(gl.TRIANGLES, this.faces.length, gl.UNSIGNED_SHORT, 0);
      for (const name of ["aPos", "aNormal", "aColor", "aIdColor", "aOrgan", "aVis"]) {
        const loc = gl.getAttribLocation(p, name);
        if (loc >= 0) gl.disableVertexAttribArray(loc);
      }
    }

    draw() {
      this._resize();
      const gl = this.gl;
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const mvp = this.camera();
      if (this.mode === 0) {
        gl.disable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(this.gprog);
        this._attrib(this.gprog, "aPos", this.bGround, 3);
        this._attrib(this.gprog, "aShade", this.bGroundShade, 1);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.gprog, "uMVP"), false, mvp);
        gl.drawArrays(gl.TRIANGLE_FAN, 0, this.groundCount);
        for (const name of ["aPos", "aShade"]) gl.disableVertexAttribArray(gl.getAttribLocation(this.gprog, name));
        gl.disable(gl.BLEND);
      }
      gl.enable(gl.DEPTH_TEST);
      this._drawPlant(mvp, this.mode);
      this._labels(mvp);
    }

    _labels(mvp) {
      const el = this.labelEl;
      if (!el) return;
      el.textContent = "";
      if (!this.showLabels) return;
      const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
      this.data.organs.forEach((o, k) => {
        if (!this.organVisible[k] || !(o.type === "stem" || o.type === "branch" || o.type === "flower")) return;
        const [s, e] = this.blocks[k];
        let x = 0, y = 0, z = 0;
        if (o.type === "flower") {
          for (let v = s; v < e; v++) { x += this.pos[v * 3]; y += this.pos[v * 3 + 1]; z += this.pos[v * 3 + 2]; }
          const n = e - s; x /= n; y /= n; z /= n;
        } else {
          const v = s + Math.floor((e - s) / 2);
          x = this.pos[v * 3]; y = this.pos[v * 3 + 1]; z = this.pos[v * 3 + 2];
        }
        const cx = mvp[0] * x + mvp[4] * y + mvp[8] * z + mvp[12];
        const cy = mvp[1] * x + mvp[5] * y + mvp[9] * z + mvp[13];
        const cw = mvp[3] * x + mvp[7] * y + mvp[11] * z + mvp[15];
        if (cw <= 0) return;
        const sx = (cx / cw * 0.5 + 0.5) * w, sy = (1 - (cy / cw * 0.5 + 0.5)) * h;
        if (sx < 0 || sx > w - 30 || sy < 0 || sy > h) return;
        const d = document.createElement("div");
        d.className = "vl";
        d.textContent = "ID:" + o.id;
        d.style.left = sx + "px";
        d.style.top = sy + "px";
        d.style.color = `rgb(${o.color.join(",")})`;
        if (this.selected === k) d.style.outline = "2px solid #e34948";
        el.appendChild(d);
      });
    }

    pick(clientX, clientY) {
      const gl = this.gl, w = this.canvas.width, h = this.canvas.height;
      if (!this._pick) {
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        const depth = gl.createRenderbuffer();
        gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
        gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
        const fb = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        this._pick = fb;
      }
      const rect = this.canvas.getBoundingClientRect();
      const px = Math.round(((clientX - rect.left) / rect.width) * w);
      const py = Math.round((1 - (clientY - rect.top) / rect.height) * h);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this._pick);
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      this._drawPlant(this.camera(), 2);
      // Search a small neighbourhood so thin stems and petioles are easy to hit.
      const r = 6, size = 2 * r + 1;
      const out = new Uint8Array(size * size * 4);
      gl.readPixels(Math.max(0, px - r), Math.max(0, py - r), size, size, gl.RGBA, gl.UNSIGNED_BYTE, out);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      let best = -1, bestD = Infinity;
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const v = out[(y * size + x) * 4];
        if (!v) continue;
        const d = (x - r) ** 2 + (y - r) ** 2;
        if (d < bestD) { bestD = d; best = v - 1; }
      }
      this.draw();
      return best;
    }

    select(k) {
      this.selected = k;
      this.draw();
      if (this.onSelect) this.onSelect(k);
    }

    setMode(mode) { this.mode = mode; this.draw(); }

    play() {
      if (this.playing) return;
      this.playing = true;
      if (this.t >= 1) this.setTime(0);
      let last = performance.now();
      const step = (now) => {
        if (!this.playing) return;
        const dt = (now - last) / 1000;
        last = now;
        const t = this.t + dt / (this.opts.seconds || 10);
        this.setTime(Math.min(1, t));
        if (t >= 1) { this.playing = false; if (this.opts.onStop) this.opts.onStop(); return; }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    pause() { this.playing = false; }

    _bindInput() {
      const c = this.canvas;
      let down = null, moved = false;
      c.addEventListener("pointerdown", (e) => { down = [e.clientX, e.clientY, this.azimuth, this.elevation]; moved = false; c.setPointerCapture(e.pointerId); });
      c.addEventListener("pointermove", (e) => {
        if (!down) return;
        const dx = e.clientX - down[0], dy = e.clientY - down[1];
        if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
        this.azimuth = down[2] - dx * 0.4;
        this.elevation = Math.max(-5, Math.min(80, down[3] + dy * 0.3));
        this.draw();
      });
      c.addEventListener("pointerup", (e) => {
        if (down && !moved) {
          const k = this.pick(e.clientX, e.clientY);
          this.select(k === this.selected ? -1 : k);
        }
        down = null;
      });
      c.addEventListener("wheel", (e) => {
        e.preventDefault();
        this.distance = Math.max(this.radius * 0.6, Math.min(this.radius * 8, this.distance * Math.exp(e.deltaY * 0.0012)));
        this.draw();
      }, { passive: false });
    }
  }

  window.PlantViewer = PlantViewer;
})();
