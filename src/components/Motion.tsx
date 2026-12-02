import React, { useEffect, useRef, useState } from 'react';

/* Kaydırma hızına göre eğilen, karşılıklı akan dev yazı şeridi */
export const VelocityMarquee: React.FC<{ words: string[] }> = ({ words }) => {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = 0, v = 0, last = window.scrollY, id = 0, skew = 0, running = false;
    const loop = () => {
      if (!running) return;
      const y = window.scrollY;
      const d = y - last;
      last = y;
      v += (d - v) * 0.12;
      if (!calm) x -= 0.6 + Math.min(14, Math.abs(v)) * 0.35;
      skew += (Math.max(-12, Math.min(12, v * 0.6)) - skew) * 0.15;
      const w = (a.current?.scrollWidth || 2000) / 2;
      if (-x > w) x += w;
      if (a.current) a.current.style.transform = `translate3d(${x}px,0,0) skewX(${-skew}deg)`;
      if (b.current) b.current.style.transform = `translate3d(${-w - x}px,0,0) skewX(${skew}deg)`;
      id = requestAnimationFrame(loop);
    };
    // yalnızca ekrandayken çalış
    const io = new IntersectionObserver((e) => {
      const vis = !!e[0]?.isIntersecting;
      if (vis && !running) {
        running = true;
        last = window.scrollY;
        id = requestAnimationFrame(loop);
      } else if (!vis) {
        running = false;
        cancelAnimationFrame(id);
      }
    });
    if (a.current?.parentElement) io.observe(a.current.parentElement);
    return () => {
      running = false;
      cancelAnimationFrame(id);
      io.disconnect();
    };
  }, []);
  const line = (outline: boolean) =>
    [0, 1].map((k) => (
      <span key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
        {words.map((w) => (
          <span key={w + k} className="flex items-center">
            {outline ? (
              <span data-text={w} className="rw-ghost whitespace-nowrap px-6 font-display text-[clamp(44px,8vw,120px)] font-extrabold leading-none tracking-tight" />
            ) : (
              <span className="whitespace-nowrap px-6 font-display text-[clamp(44px,8vw,120px)] font-extrabold leading-none tracking-tight text-white">{w}</span>
            )}
            <svg width="38" height="38" viewBox="0 0 18 18" className="shrink-0 text-[#FF6B1E]" aria-hidden="true">
              <path d="M9 0L11.2 6.8L18 9L11.2 11.2L9 18L6.8 11.2L0 9L6.8 6.8L9 0Z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </span>
    ));
  return (
    <section aria-label={words.join(', ')} className="relative overflow-hidden bg-[#0D0D0D] py-14 lg:py-20">
      <div ref={a} className="flex w-max will-change-transform">{line(false)}</div>
      <div ref={b} aria-hidden="true" className="mt-4 flex w-max will-change-transform">{line(true)}</div>
    </section>
  );
};

/* Sayfalar arası geçiş perdesi (router'daki rw:leave / rw:enter olaylarıyla çalışır) */
export const PageTransition: React.FC = () => {
  const [phase, setPhase] = useState<'idle' | 'in' | 'out'>('idle');
  useEffect(() => {
    let t = 0;
    const leave = () => setPhase('in');
    const enter = () => {
      setPhase('out');
      t = window.setTimeout(() => setPhase('idle'), 760);
    };
    window.addEventListener('rw:leave', leave);
    window.addEventListener('rw:enter', enter);
    return () => {
      clearTimeout(t);
      window.removeEventListener('rw:leave', leave);
      window.removeEventListener('rw:enter', enter);
    };
  }, []);
  if (phase === 'idle') return null;
  return (
    <div aria-hidden="true" className={`rw-curtain ${phase === 'out' ? 'is-out' : ''}`}>
      <span className="rw-curtain-layer bg-[#FF6B1E]" />
      <span className="rw-curtain-layer bg-[#111111]">
        <span className="font-display text-3xl font-extrabold tracking-tight text-white">
          RealWeb<span className="text-[#FF6B1E]">.</span>
        </span>
      </span>
    </div>
  );
};
