import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

/* Ortak koşullar: dokunmatik cihazlarda ve "hareketi azalt" tercihinde ağır efektler kapanır */
const fine = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const calm = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- Marka açılışı (oturum başına bir kez) ---------------- */
export const Preloader: React.FC = () => {
  const [stage, setStage] = useState<'idle' | 'run' | 'out' | 'done'>('idle');
  const [n, setN] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem('rw-intro') || calm()) {
      setStage('done');
      return;
    }
    sessionStorage.setItem('rw-intro', '1');
    setStage('run');
    document.documentElement.style.overflow = 'hidden';
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setStage('out');
        setTimeout(() => {
          setStage('done');
          document.documentElement.style.overflow = '';
        }, 900);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = '';
    };
  }, []);

  if (stage === 'done' || stage === 'idle') return null;
  return (
    <div className={`rw-preloader ${stage === 'out' ? 'is-out' : ''}`} aria-hidden="true">
      <div className="rw-preloader-inner">
        <div className="flex items-center gap-4">
          <span className="rw-preloader-mark">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path className="rw-draw" d="M4 18L10 6L15 14L20 6" />
              <circle cx="20" cy="18" r="2" fill="currentColor" />
            </svg>
          </span>
          <span className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            RealWeb<span className="text-[#FF6B1E]">.</span>
          </span>
        </div>
        <div className="mt-10 flex items-end justify-between gap-10 font-mono text-[11px] uppercase tracking-[0.22em] text-white/60">
          <span>7 sektör · 21 tasarım</span>
          <span className="font-display text-6xl font-extrabold tabular-nums tracking-tight text-white sm:text-7xl">
            {String(n).padStart(3, '0')}
          </span>
        </div>
        <div className="mt-4 h-px w-full bg-white/10">
          <div className="h-px bg-[#FF6B1E] shadow-[0_0_12px_rgba(255,107,30,0.8)]" style={{ width: `${n}%` }} />
        </div>
      </div>
    </div>
  );
};

/* ---------------- Akıcı kaydırma ---------------- */
export const SmoothScroll: React.FC = () => {
  useEffect(() => {
    if (calm() || !fine()) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    // modal açıkken (body overflow hidden) kaydırmayı durdur
    const mo = new MutationObserver(() => {
      if (document.body.style.overflow === 'hidden') lenis.stop();
      else lenis.start();
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ['style'] });
    // sayfa içi bağlantılar Lenis ile yumuşak kaysın
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const el = document.querySelector(a.getAttribute('href')!);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -90 });
      }
    };
    document.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(id);
      mo.disconnect();
      document.removeEventListener('click', onClick);
      lenis.destroy();
    };
  }, []);
  return null;
};

/* ---------------- Özel imleç + mıknatıs düğmeler + açılış ışığı ---------------- */
export const Cursor: React.FC = () => {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [label, setLabel] = useState('');
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!fine() || calm()) return;
    setOn(true);
    document.documentElement.classList.add('rw-has-cursor');
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, id = 0;
    let magnet: HTMLElement | null = null;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement;
      const lab = t.closest('[data-cursor]') as HTMLElement | null;
      setLabel(lab?.dataset.cursor || '');
      setHover(!!t.closest('a,button,[role="button"],select,input,textarea,label'));

      // mıknatıs etkisi
      const m = t.closest('.rw-btn-one,[data-magnetic]') as HTMLElement | null;
      if (magnet && magnet !== m) {
        magnet.style.transform = '';
        magnet = null;
      }
      if (m) {
        const r = m.getBoundingClientRect();
        const dx = (x - (r.left + r.width / 2)) * 0.22;
        const dy = (y - (r.top + r.height / 2)) * 0.32;
        m.style.transform = `translate(${dx}px, ${dy}px)`;
        magnet = m;
      }

      // açılış bölümünde imleci izleyen ışık
      const hero = document.getElementById('home');
      if (hero) {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', `${x - r.left}px`);
        hero.style.setProperty('--my', `${y - r.top}px`);
      }
    };
    const leave = () => {
      if (magnet) magnet.style.transform = '';
      magnet = null;
    };
    // canlı önizleme çerçevelerine girince özel imleci gizle (çerçeve kendi imlecini kullanır)
    const over = (e: MouseEvent) => {
      const inFrame = (e.target as HTMLElement).tagName === 'IFRAME';
      dot.current?.classList.toggle('is-off', inFrame);
      ring.current?.classList.toggle('is-off', inFrame);
    };
    document.addEventListener('mouseover', over);
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('mouseover', over);
      document.documentElement.classList.remove('rw-has-cursor');
    };
  }, []);

  if (!on) return null;
  return (
    <>
      <div ref={ring} className={`rw-cursor-ring ${hover ? 'is-hover' : ''} ${label ? 'has-label' : ''}`} aria-hidden="true">
        <span>{label}</span>
      </div>
      <div ref={dot} className={`rw-cursor-dot ${label ? 'is-hidden' : ''}`} aria-hidden="true" />
    </>
  );
};

/* ---------------- Film greni ---------------- */
export const Grain: React.FC = () => <div className="rw-grain" aria-hidden="true" />;
