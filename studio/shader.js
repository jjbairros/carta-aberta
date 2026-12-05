/* ==========================================================================
   CARTA ABERTA · STUDIO CELESTIAL
   1) Real-time WebGL GLSL Celestial Clouds & Sunlit God-Rays (OpenShaders)
   2) 2D Canvas Ascending Golden Bokeh & Twinkling 4-Point Heavenly Starlight
   3) Optional Web Audio API Crystalline Sacred Chimes (Bencho Sounds)
   ========================================================================== */

(function () {
  const glCanvas = document.getElementById('celestialCanvas');
  const starCanvas = document.getElementById('starlightCanvas');
  let gl = null;
  let program = null;
  let sctx = null;
  let rafId = null;
  let startTime = performance.now();
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pointer = { x: 0.5, y: 0.28 };
  let targetPointer = { x: 0.5, y: 0.28 };

  const VERT = `
    attribute vec2 aPos;
    void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
  `;

  const FRAG = `
    precision mediump float;
    uniform vec2 uRes;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uDark;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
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
      vec2 p = (gl_FragCoord.xy - 0.5 * uRes.xy) / min(uRes.x, uRes.y);
      float t = uTime * 0.13;

      vec2 q = vec2(fbm(p * 1.35 + vec2(t, -t * 0.55)), fbm(p * 1.55 + vec2(-t * 0.45, t * 0.7)));
      float clouds = fbm(p * 1.7 + q * 1.4 + vec2(t * 0.3, t * 0.22));

      vec2 sunPos = vec2((uMouse.x - 0.5) * 0.32, 0.52 - (uMouse.y - 0.28) * 0.16);
      float dist = length(p - sunPos);
      float angle = atan(p.y - sunPos.y, p.x - sunPos.x);
      float rays = pow(0.5 + 0.5 * sin(angle * 8.0 + uTime * 0.24 + clouds * 2.1), 2.5);
      float halo = exp(-dist * 1.65) * (0.64 + 0.36 * rays);

      // Branco Celestial: Alabaster Pearl + Ethereal Sky Mist + Warm Cathedral Gold
      vec3 lightBase = vec3(0.992, 0.990, 0.985);
      vec3 lightSky  = vec3(0.915, 0.948, 0.994);
      vec3 lightGold = vec3(1.000, 0.952, 0.825);
      vec3 lightCol  = mix(lightBase, lightSky, smoothstep(0.24, 0.88, clouds) * 0.50);
      lightCol       = mix(lightCol, lightGold, clamp(halo * 0.85, 0.0, 0.88));
      lightCol      += vec3(1.0, 0.995, 0.96) * pow(max(0.0, 1.0 - dist * 1.4), 3.0) * 0.16;

      // Quarta Vigilia: Midnight Sanctuary + Celestial Sapphire + Candle Gold
      vec3 darkBase = vec3(0.038, 0.052, 0.088);
      vec3 darkSky  = vec3(0.085, 0.128, 0.215);
      vec3 darkGold = vec3(0.39, 0.295, 0.155);
      vec3 darkCol  = mix(darkBase, darkSky, smoothstep(0.22, 0.86, clouds) * 0.62);
      darkCol       = mix(darkCol, darkGold, clamp(halo * 0.62, 0.0, 0.66));

      gl_FragColor = vec4(mix(lightCol, darkCol, uDark), 1.0);
    }
  `;

  // Floating celestial motes & twinkling 4-point stars
  const motes = Array.from({ length: 48 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: i % 5 === 0 ? 2.6 + Math.random() * 2.2 : 1.0 + Math.random() * 1.8,
    vy: 0.004 + Math.random() * 0.011,
    vx: (Math.random() - 0.5) * 0.004,
    phase: Math.random() * Math.PI * 2,
    star: i % 4 === 0,
  }));

  function isCurrentlyDark() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const content = meta ? meta.getAttribute('content') : 'light dark';
    if (content === 'dark') return true;
    if (content === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function initCanvases() {
    if (glCanvas) {
      try {
        gl = glCanvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
        if (gl) {
          const vs = gl.createShader(gl.VERTEX_SHADER);
          gl.shaderSource(vs, VERT);
          gl.compileShader(vs);
          const fs = gl.createShader(gl.FRAGMENT_SHADER);
          gl.shaderSource(fs, FRAG);
          gl.compileShader(fs);
          program = gl.createProgram();
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          gl.useProgram(program);
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
          const loc = gl.getAttribLocation(program, 'aPos');
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        }
      } catch {
        gl = null;
      }
    }
    if (starCanvas) {
      sctx = starCanvas.getContext('2d');
    }
    resize();
    renderFrame(performance.now());
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (glCanvas && gl) {
      const w = Math.max(1, Math.floor(window.innerWidth * dpr * 0.55));
      const h = Math.max(1, Math.floor(window.innerHeight * dpr * 0.55));
      if (glCanvas.width !== w || glCanvas.height !== h) {
        glCanvas.width = w;
        glCanvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }
    if (starCanvas && sctx) {
      const sw = Math.max(1, Math.floor(window.innerWidth * dpr));
      const sh = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (starCanvas.width !== sw || starCanvas.height !== sh) {
        starCanvas.width = sw;
        starCanvas.height = sh;
      }
    }
  }

  function drawStarlight(t, dark) {
    if (!sctx || !starCanvas) return;
    const w = starCanvas.width;
    const h = starCanvas.height;
    sctx.clearRect(0, 0, w, h);

    for (const m of motes) {
      if (!paused) {
        m.y -= m.vy * 0.016;
        m.x += m.vx * 0.016;
        if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
        if (m.x < -0.04) m.x = 1.04;
        if (m.x > 1.04) m.x = -0.04;
      }
      const twinkle = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.4 + m.phase), 2);
      const px = m.x * w;
      const py = m.y * h;
      const alpha = twinkle * (dark ? 0.68 : 0.58);

      if (m.star) {
        // Delicate 4-point celestial sparkle
        const arm = m.r * 3.1;
        sctx.save();
        sctx.translate(px, py);
        sctx.fillStyle = dark ? `rgba(248, 224, 162, ${alpha})` : `rgba(196, 152, 68, ${alpha})`;
        sctx.beginPath();
        sctx.moveTo(0, -arm);
        sctx.quadraticCurveTo(0, 0, arm, 0);
        sctx.quadraticCurveTo(0, 0, 0, arm);
        sctx.quadraticCurveTo(0, 0, -arm, 0);
        sctx.quadraticCurveTo(0, 0, 0, -arm);
        sctx.fill();
        sctx.restore();
      } else {
        // Soft sunlit bokeh orb
        const rad = m.r * 3.4;
        const grad = sctx.createRadialGradient(px, py, 0, px, py, rad);
        if (dark) {
          grad.addColorStop(0, `rgba(255, 240, 198, ${alpha})`);
          grad.addColorStop(1, 'rgba(255, 240, 198, 0)');
        } else {
          grad.addColorStop(0, `rgba(222, 178, 92, ${alpha * 0.85})`);
          grad.addColorStop(0.45, `rgba(255, 250, 232, ${alpha * 0.55})`);
          grad.addColorStop(1, 'rgba(255, 250, 232, 0)');
        }
        sctx.fillStyle = grad;
        sctx.beginPath();
        sctx.arc(px, py, rad, 0, Math.PI * 2);
        sctx.fill();
      }
    }
  }

  function renderFrame(now) {
    pointer.x += (targetPointer.x - pointer.x) * 0.05;
    pointer.y += (targetPointer.y - pointer.y) * 0.05;
    const elapsed = (now - startTime) * 0.001;
    const dark = isCurrentlyDark();

    if (gl && program) {
      gl.uniform2f(gl.getUniformLocation(program, 'uRes'), glCanvas.width, glCanvas.height);
      gl.uniform1f(gl.getUniformLocation(program, 'uTime'), elapsed);
      gl.uniform2f(gl.getUniformLocation(program, 'uMouse'), pointer.x, pointer.y);
      gl.uniform1f(gl.getUniformLocation(program, 'uDark'), dark ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    drawStarlight(elapsed, dark);

    if (!paused) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', e => {
    targetPointer.x = e.clientX / Math.max(1, window.innerWidth);
    targetPointer.y = e.clientY / Math.max(1, window.innerHeight);
  }, { passive: true });

  window.CartaShader = {
    setPaused(next) {
      paused = Boolean(next);
      document.documentElement.toggleAttribute('data-motion-paused', paused);
      if (paused) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else {
        rafId = requestAnimationFrame(renderFrame);
      }
    },
    isPaused() { return paused; },
    redrawOnce() { renderFrame(performance.now()); },
  };

  if (paused) document.documentElement.setAttribute('data-motion-paused', '');

  // Synthesized Sacred Tactile Chime Engine (zero hosted audio files!)
  let audioCtx = null;
  let soundEnabled = false;

  function ensureAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  }

  window.CartaSound = {
    toggle() {
      soundEnabled = !soundEnabled;
      if (soundEnabled) this.chime('celestial');
      return soundEnabled;
    },
    isEnabled() { return soundEnabled; },
    chime(kind = 'tap') {
      if (!soundEnabled) return;
      try {
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const freqs = kind === 'celestial' ? [523.25, 659.25, 783.99, 1046.5] : kind === 'soft' ? [440, 659.25] : [587.33];
        freqs.forEach((f, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + i * 0.055);
          gain.gain.setValueAtTime(0.0001, now + i * 0.055);
          gain.gain.exponentialRampToValueAtTime(kind === 'celestial' ? 0.042 : 0.028, now + i * 0.055 + 0.025);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + (kind === 'celestial' ? 0.65 : 0.24));
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + i * 0.055);
          osc.stop(now + i * 0.055 + 0.7);
        });
      } catch {}
    },
  };

  initCanvases();
})();
