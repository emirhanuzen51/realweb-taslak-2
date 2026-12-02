import React, { useEffect, useRef, useState } from 'react';

/**
 * RealWeb imzası: "Canlı Çizgi".
 * Logodaki zikzak + nokta motifinden türeyen, turuncu ışıktan sinyal dalgaları.
 * Kütüphanesiz tek geçişli WebGL shader; görsel dosya yok.
 * - İçerik önce HTML ile çizilir, shader tarayıcı boşa çıkınca başlar
 * - Ekran dışında / sekme gizliyken durur, DPR ≤ 1.5
 * - prefers-reduced-motion → tek durağan kare; WebGL yoksa sessizce gizlenir
 */
const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision mediump float;
uniform vec2 r;      // çözünürlük
uniform float t;     // zaman
uniform vec2 m;      // imleç (0-1)
uniform float mi;    // imleç etkisi
uniform float n;     // çizgi sayısı

float tri(float x){ return abs(fract(x)-.5)*4.-1.; }

// logodaki zikzağı andıran, ritmik ve hafifçe yumuşatılmış sinyal
float sig(float x, float k){
  float z = tri(x*1.15 + k*.21 - t*.06);
  float s = sin(x*2.3 - t*.45 + k*1.7);
  return mix(z, s, .22 + .08*sin(t*.25 + k));
}

void main(){
  vec2 uv = gl_FragCoord.xy / r;
  float ar = r.x / r.y;
  bool portrait = ar < 1.;
  vec2 q = vec2(uv.x*ar, uv.y);

  // yerleşim: yatayda sağ yarı (vitrinin arkası), dikeyde mobilde en alt bant
  float cy = portrait ? .075 : .875;
  float spread = portrait ? .05 : .055;
  vec3 col = vec3(0.);
  float a = 0.;

  vec2 mm = vec2(m.x*ar, m.y);
  float bend = exp(-pow((q.x-mm.x)*2.6, 2.)) * (mm.y - cy) * .45 * mi;

  for (float i = 0.; i < 7.; i++) {
    if (i >= n) break;
    float k = i / max(n-1., 1.);
    float amp = (portrait ? .022 : .03) + .012*k;
    float base = cy + (k-.5)*spread;
    float y = base + amp*sig(q.x*1.6 + i*.55, i) + bend*(1.-k*.5);
    float d = abs(q.y - y);
    float w = (portrait ? .0011 : .0016) + .0016*(1.-k);
    float g = pow(w / (d + .0012), 1.3);
    vec3 c = mix(vec3(1., .42, .12), vec3(1., .7, .42), k);
    col += c * g * (.5 + .5*(1.-k));
    a += g;

    // çizgi üzerinde akan ışık noktaları (logodaki nokta)
    float px = fract(t*.03*(1.+k) + k*.37) * (ar + .4) - .2;
    float py = base + amp*sig(px*1.6 + i*.55, i) + bend*(1.-k*.5);
    float pd = length(q - vec2(px, py));
    float glow = .00045 / (pd*pd + .00035);
    col += vec3(1., .86, .72) * glow * .5;
    a += glow * .45;
  }

  // metin okunurluğu: masaüstünde sol yarı tamamen boş; mobilde yalnızca alt bant
  float fx = portrait ? smoothstep(0., .25, uv.x) * smoothstep(1., .75, uv.x) : smoothstep(.5, .7, uv.x);
  float fy = portrait ? smoothstep(.2, .02, uv.y) : smoothstep(.74, .82, uv.y) * smoothstep(.99, .93, uv.y);
  float fade = fx * fy;
  col *= fade; a *= fade;
  gl_FragColor = vec4(col, clamp(a*.75, 0., .9));
}`;

export const SignalField: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 768;
    let gl: WebGLRenderingContext | null = null;
    let raf = 0, started = false, visible = true, alive = true;
    let mx = 0.75, my = 0.5, tmx = 0.75, tmy = 0.5, mi = 0, tmi = 0;
    const t0 = performance.now();

    const init = () => {
      gl = cv.getContext('webgl', { premultipliedAlpha: false, antialias: false, alpha: true, powerPreference: 'low-power' });
      if (!gl) return false;
      const sh = (type: number, src: string) => {
        const s = gl!.createShader(type)!;
        gl!.shaderSource(s, src);
        gl!.compileShader(s);
        return gl!.getShaderParameter(s, gl!.COMPILE_STATUS) ? s : null;
      };
      const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return false;
      const pr = gl.createProgram()!;
      gl.attachShader(pr, vs);
      gl.attachShader(pr, fs);
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
      gl.useProgram(pr);
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(pr, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      const u = (k: string) => gl!.getUniformLocation(pr, k);
      (cv as HTMLCanvasElement & { u?: Record<string, WebGLUniformLocation | null> }).u = { r: u('r'), t: u('t'), m: u('m'), mi: u('mi'), n: u('n') };
      return true;
    };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);
      const w = Math.max(1, Math.floor(cv.clientWidth * dpr));
      const h = Math.max(1, Math.floor(cv.clientHeight * dpr));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
    };

    const draw = (now: number) => {
      if (!gl) return;
      const U = (cv as HTMLCanvasElement & { u?: Record<string, WebGLUniformLocation | null> }).u!;
      mx += (tmx - mx) * 0.06;
      my += (tmy - my) * 0.06;
      mi += (tmi - mi) * 0.04;
      size();
      gl.viewport(0, 0, cv.width, cv.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(U.r, cv.width, cv.height);
      gl.uniform1f(U.t, calm ? 12 : (now - t0) / 1000);
      gl.uniform2f(U.m, mx, my);
      gl.uniform1f(U.mi, mi);
      gl.uniform1f(U.n, small ? 4 : 7);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      if (!alive) return;
      if (visible && !document.hidden) draw(now);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (started || !alive) return;
      started = true;
      if (!init()) return;
      setOk(true);
      if (calm) {
        draw(performance.now());
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver((e) => (visible = !!e[0]?.isIntersecting), { threshold: 0 });
    io.observe(cv);
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      tmx = (e.clientX - r.left) / r.width;
      tmy = 1 - (e.clientY - r.top) / r.height;
      tmi = tmy > 0 && tmy < 1 ? 1 : 0;
    };
    window.addEventListener('pointermove', move, { passive: true });
    const lost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      setOk(false);
    };
    cv.addEventListener('webglcontextlost', lost);

    // İçerik (LCP) çizildikten sonra başla
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const kick = window.setTimeout(() => (ric ? ric(start, { timeout: 1800 }) : start()), 350);

    return () => {
      alive = false;
      clearTimeout(kick);
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', move);
      cv.removeEventListener('webglcontextlost', lost);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={`pointer-events-none transition-opacity duration-[1600ms] ${ok ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  );
};
