/* ==========================================================================
   CARTA ABERTA STUDIO v2 — WEBGL CELESTIAL SHADER + TACTILE SACRED AUDIO
   Inspired by OpenShaders (openshaders.com) & Bencho Sounds (bencho.dev/sounds)
   ========================================================================== */

(function () {
  const canvas = document.getElementById('celestialCanvas');
  let gl = null;
  let program = null;
  let rafId = null;
  let startTime = performance.now();
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pointer = { x: 0.5, y: 0.35 };
  let targetPointer = { x: 0.5, y: 0.35 };

  const VERT = `
    attribute vec2 aPos;
    void main() {
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  // Ethereal Celestial Clouds + Sunlit Golden God-Rays Fragment Shader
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
      vec2 uv = gl_FragCoord.xy / uRes.xy;
      vec2 p = (gl_FragCoord.xy - 0.5 * uRes.xy) / min(uRes.x, uRes.y);
      float t = uTime * 0.14;

      // Soft drifting heavenly clouds
      vec2 q = vec2(fbm(p * 1.4 + vec2(t, -t * 0.6)), fbm(p * 1.6 + vec2(-t * 0.5, t * 0.8)));
      float clouds = fbm(p * 1.8 + q * 1.35 + vec2(t * 0.35, t * 0.25));

      // Radiant celestial sunbeam glow from top-center + subtle pointer follow
      vec2 sunPos = vec2((uMouse.x - 0.5) * 0.35, 0.48 - (uMouse.y - 0.35) * 0.18);
      float dist = length(p - sunPos);
      float angle = atan(p.y - sunPos.y, p.x - sunPos.x);
      float rays = pow(0.5 + 0.5 * sin(angle * 7.0 + uTime * 0.22 + clouds * 2.2), 2.4);
      float halo = exp(-dist * 1.85) * (0.68 + 0.32 * rays);

      // Light mode: Pure Cloud White + Soft Sky Blue + Champagne Gold Sunlight
      vec3 lightBase = vec3(0.985, 0.990, 0.998);
      vec3 lightSky  = vec3(0.905, 0.945, 0.995);
      vec3 lightGold = vec3(0.998, 0.955, 0.845);
      vec3 lightCol  = mix(lightBase, lightSky, smoothstep(0.25, 0.88, clouds) * 0.52);
      lightCol       = mix(lightCol, lightGold, clamp(halo * 0.82, 0.0, 0.85));
      lightCol      += vec3(1.0, 0.99, 0.96) * pow(max(0.0, 1.0 - dist * 1.5), 3.0) * 0.14;

      // Dark mode (Quarta Vigília): Deep Starry Midnight + Soft Moonlight Indigo + Candle Gold
      vec3 darkBase = vec3(0.043, 0.058, 0.095);
      vec3 darkSky  = vec3(0.090, 0.135, 0.225);
      vec3 darkGold = vec3(0.365, 0.275, 0.155);
      vec3 darkCol  = mix(darkBase, darkSky, smoothstep(0.22, 0.85, clouds) * 0.6);
      darkCol       = mix(darkCol, darkGold, clamp(halo * 0.58, 0.0, 0.62));

      vec3 finalCol = mix(lightCol, darkCol, uDark);
      gl_FragColor = vec4(finalCol, 1.0);
    }
  `;

  function isCurrentlyDark() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const content = meta ? meta.getAttribute('content') : 'light dark';
    if (content === 'dark') return true;
    if (content === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function initShader() {
    if (!canvas) return;
    try {
      gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
      if (!gl) return;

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

      resize();
      renderFrame(performance.now());
    } catch {
      // Graceful fallback to CSS heavenly gradient veil
    }
  }

  function resize() {
    if (!canvas || !gl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.floor(window.innerWidth * dpr * 0.6);
    const h = Math.floor(window.innerHeight * dpr * 0.6);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = Math.max(1, w);
      canvas.height = Math.max(1, h);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
  }

  function renderFrame(now) {
    if (!gl || !program) return;
    pointer.x += (targetPointer.x - pointer.x) * 0.05;
    pointer.y += (targetPointer.y - pointer.y) * 0.05;

    const elapsed = (now - startTime) * 0.001;
    gl.uniform2f(gl.getUniformLocation(program, 'uRes'), canvas.width, canvas.height);
    gl.uniform1f(gl.getUniformLocation(program, 'uTime'), elapsed);
    gl.uniform2f(gl.getUniformLocation(program, 'uMouse'), pointer.x, pointer.y);
    gl.uniform1f(gl.getUniformLocation(program, 'uDark'), isCurrentlyDark() ? 1.0 : 0.0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    if (!paused) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', (e) => {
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
      } else if (gl && program) {
        rafId = requestAnimationFrame(renderFrame);
      }
    },
    isPaused() {
      return paused;
    },
    redrawOnce() {
      if (gl && program) renderFrame(performance.now());
    },
  };

  if (paused) {
    document.documentElement.setAttribute('data-motion-paused', '');
  }

  // Synthesized Sacred Tactile Chime Engine (zero hosted audio files!)
  let audioCtx = null;
  let soundEnabled = false;

  function ensureAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  window.CartaSound = {
    toggle() {
      soundEnabled = !soundEnabled;
      if (soundEnabled) this.chime('soft');
      return soundEnabled;
    },
    isEnabled() {
      return soundEnabled;
    },
    chime(kind = 'tap') {
      if (!soundEnabled) return;
      try {
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const freqs = kind === 'celestial' ? [523.25, 659.25, 783.99] : kind === 'soft' ? [440, 554.37] : [587.33];
        freqs.forEach((f, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + i * 0.055);
          gain.gain.setValueAtTime(0.0001, now + i * 0.055);
          gain.gain.exponentialRampToValueAtTime(kind === 'celestial' ? 0.045 : 0.03, now + i * 0.055 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + (kind === 'celestial' ? 0.55 : 0.22));
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + i * 0.055);
          osc.stop(now + i * 0.055 + 0.6);
        });
      } catch {
        // ignore audio errors
      }
    },
  };

  initShader();
})();
