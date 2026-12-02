import React, { useEffect, useRef, useState } from 'react';
import { ActiveDesignSelection, Lang, SECTOR_CATEGORIES } from '../data/realwebData';

export const SHOT_KEY: Record<string, string> = {
  avukat: 'avukat',
  'dis-klinigi': 'dis',
  'dugun-salonu': 'dugun',
  psikolog: 'psikolog',
  diyetisyen: 'diyetisyen',
  fizyoterapist: 'fizyo',
  'surucu-kursu': 'surucu',
};

export const liveItems = () =>
  SECTOR_CATEGORIES.flatMap((category) =>
    category.designs.filter((d) => d.liveUrl).map((design) => ({ category, design, shot: SHOT_KEY[category.id] }))
  );

const host = (u: string) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');

/* Açılıştaki sırayla değişen sektör satırı */
export const RotatingSector: React.FC<{ lang: Lang }> = ({ lang }) => {
  const words = SECTOR_CATEGORIES.map((c) =>
    lang === 'tr'
      ? ({ avukat: 'avukatlar', 'dis-klinigi': 'diş klinikleri', 'dugun-salonu': 'düğün salonları', psikolog: 'psikologlar', diyetisyen: 'diyetisyenler', fizyoterapist: 'fizyoterapistler', 'surucu-kursu': 'sürücü kursları' } as Record<string, string>)[c.id] + ' için.'
      : c.en.shortLabel.toLowerCase() + '.'
  );
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <p className="mt-6 flex flex-wrap items-baseline gap-x-3 font-display text-[clamp(22px,2.6vw,36px)] font-semibold tracking-tight text-white/60">
      <span>{lang === 'tr' ? 'Şu an yayında:' : 'Live now for'}</span>
      <span className="relative inline-grid h-[1.25em] overflow-hidden align-bottom" aria-live="polite">
        {words.map((w, k) => (
          <span
            key={w}
            className="col-start-1 row-start-1 whitespace-nowrap text-[#FF6B1E] transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateY(${k === i ? 0 : k === (i - 1 + words.length) % words.length ? -110 : 110}%)`,
              opacity: k === i ? 1 : 0,
            }}
          >
            {w}
          </span>
        ))}
      </span>
    </p>
  );
};

/* Gerçek demolardan oluşan, imlece göre eğilen vitrin */
export const HeroShowcase: React.FC<{
  lang: Lang;
  onPreviewDesign: (s: ActiveDesignSelection) => void;
  variant?: 'floating' | 'inline';
}> = ({ lang, onPreviewDesign, variant = 'floating' }) => {
  const items = liveItems();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const isInline = variant === 'inline';

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % items.length), 3400);
    return () => clearInterval(id);
  }, [paused, items.length]);

  useEffect(() => {
    if (isInline) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, id = 0, vis = true;
    const io = new IntersectionObserver((e) => (vis = !!e[0]?.isIntersecting));
    if (stage.current) io.observe(stage.current);
    const move = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth - 0.5) * 2;
      ty = (e.clientY / innerHeight - 0.5) * 2;
    };
    const loop = () => {
      id = requestAnimationFrame(loop);
      if (!vis) return;
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      if (stage.current) stage.current.style.transform = `perspective(1400px) rotateY(${-12 + cx * 7}deg) rotateX(${6 - cy * 6}deg)`;
    };
    id = requestAnimationFrame(loop);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      io.disconnect();
      window.removeEventListener('pointermove', move);
    };
  }, [isInline]);

  const cur = items[i];

  if (isInline) {
    return (
      <div
        className="pointer-events-auto relative mx-auto w-full max-w-[560px]"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        <div className="relative w-full pb-12 sm:pb-14">
          {/* masaüstü kartı */}
          <button
            type="button"
            data-cursor={lang === 'tr' ? 'Aç' : 'Open'}
            onClick={() => onPreviewDesign({ category: cur.category, design: cur.design })}
            className="relative ml-auto block w-[92%] overflow-hidden rounded-2xl bg-[#161616] text-left shadow-[0_32px_70px_-24px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.1)] sm:w-[89%]"
            aria-label={`${cur.category[lang].sector} — ${lang === 'tr' ? 'canlı önizlemeyi aç' : 'open live preview'}`}
          >
            <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-3 py-2 sm:px-3.5 sm:py-2.5">
              {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                <span key={c} className="h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5" style={{ background: c }} />
              ))}
              <span className="ml-2 flex-1 truncate rounded-md bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-white/50 sm:ml-3 sm:px-3 sm:py-1 sm:text-[10.5px]">
                {host(cur.design.liveUrl!)}
              </span>
            </div>
            <div className="relative aspect-[16/10]">
              {items.map((it, k) => (
                <img
                  key={it.shot}
                  src={`/shots/${it.shot}.webp`}
                  alt={k === i ? `${it.category[lang].sector} canlı demo ekran görüntüsü` : ''}
                  loading={k < 2 ? 'eager' : 'lazy'}
                  className="absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-[900ms]"
                  style={{ opacity: k === i ? 1 : 0, transform: k === i ? 'scale(1)' : 'scale(1.04)' }}
                />
              ))}
            </div>
          </button>

          {/* telefon kartı */}
          <div className="absolute bottom-2 left-0 w-[26%] min-w-[92px] max-w-[144px] rounded-[18px] bg-[#0a0a0a] p-1 shadow-[0_28px_60px_-16px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.12)] sm:rounded-[24px] sm:p-1.5">
            <div className="relative aspect-[390/844] overflow-hidden rounded-[14px] sm:rounded-[20px]">
              {items.map((it, k) => (
                <img
                  key={it.shot}
                  src={`/shots/${it.shot}-mobil.webp`}
                  alt=""
                  loading={k < 2 ? 'eager' : 'lazy'}
                  className="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-[900ms]"
                  style={{ opacity: k === i ? 1 : 0, transitionDelay: k === i ? '120ms' : '0ms' }}
                />
              ))}
              <span className="absolute left-1/2 top-1 h-2.5 w-9 -translate-x-1/2 rounded-full bg-black sm:top-1.5 sm:h-3.5 sm:w-12" />
            </div>
          </div>

          {/* bilgi rozeti */}
          <div className="absolute bottom-4 right-1 rounded-xl border border-white/10 bg-[#121212]/90 px-3 py-2 shadow-2xl backdrop-blur-xl sm:-right-2 sm:bottom-10 sm:rounded-2xl sm:px-4 sm:py-3">
            <p className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#25D366] sm:gap-2 sm:text-[10px] sm:tracking-[0.18em]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#25D366]" /> {lang === 'tr' ? 'Şu an yayında' : 'Live now'}
            </p>
            <p className="mt-0.5 font-display text-[13px] font-bold text-white sm:mt-1 sm:text-[16px]">
              {cur.category[lang].sector}
            </p>
          </div>
        </div>

        {/* ilerleme */}
        <div className="mt-3 flex justify-end gap-1.5">
          {items.map((it, k) => (
            <button
              key={it.shot}
              type="button"
              onClick={() => setI(k)}
              aria-label={it.category[lang].sector}
              className={`h-1 rounded-full transition-all duration-500 ${k === i ? 'w-8 bg-[#FF6B1E]' : 'w-3 bg-white/20 hover:bg-white/40'}`}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="pointer-events-auto relative h-[520px] w-[560px]"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div ref={stage} className="relative h-full w-full [transform-style:preserve-3d]" style={{ transform: 'perspective(1400px) rotateY(-12deg) rotateX(6deg)' }}>
        {/* masaüstü kartı */}
        <button
          type="button"
          data-cursor={lang === 'tr' ? 'Aç' : 'Open'}
          onClick={() => onPreviewDesign({ category: cur.category, design: cur.design })}
          className="absolute right-0 top-6 w-[500px] overflow-hidden rounded-2xl bg-[#161616] text-left shadow-[0_60px_120px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.1)]"
          aria-label={`${cur.category[lang].sector} — ${lang === 'tr' ? 'canlı önizlemeyi aç' : 'open live preview'}`}
        >
          <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-3.5 py-2.5">
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
              <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
            ))}
            <span className="ml-3 flex-1 truncate rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[10.5px] text-white/50">{host(cur.design.liveUrl!)}</span>
          </div>
          <div className="relative aspect-[16/10]">
            {items.map((it, k) => (
              <img
                key={it.shot}
                src={`/shots/${it.shot}.webp`}
                alt={k === i ? `${it.category[lang].sector} canlı demo ekran görüntüsü` : ''}
                loading={k < 2 ? 'eager' : 'lazy'}
                className="absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-[900ms]"
                style={{ opacity: k === i ? 1 : 0, transform: k === i ? 'scale(1)' : 'scale(1.04)' }}
              />
            ))}
          </div>
        </button>

        {/* telefon kartı */}
        <div className="absolute bottom-0 left-2 w-[150px] rounded-[26px] bg-[#0a0a0a] p-1.5 shadow-[0_50px_90px_-20px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.12)] [transform:translateZ(60px)]">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[21px]">
            {items.map((it, k) => (
              <img
                key={it.shot}
                src={`/shots/${it.shot}-mobil.webp`}
                alt=""
                loading={k < 2 ? 'eager' : 'lazy'}
                className="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-[900ms]"
                style={{ opacity: k === i ? 1 : 0, transitionDelay: k === i ? '120ms' : '0ms' }}
              />
            ))}
            <span className="absolute left-1/2 top-1.5 h-3.5 w-12 -translate-x-1/2 rounded-full bg-black" />
          </div>
        </div>

        {/* bilgi rozeti */}
        <div className="absolute -right-3 bottom-16 rounded-2xl border border-white/10 bg-[#121212]/90 px-4 py-3 shadow-2xl backdrop-blur-xl [transform:translateZ(90px)]">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#25D366]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#25D366]" /> {lang === 'tr' ? 'Şu an yayında' : 'Live now'}
          </p>
          <p className="mt-1 font-display text-[17px] font-bold text-white">{cur.category[lang].sector}</p>
        </div>
      </div>

      {/* ilerleme */}
      <div className="absolute -bottom-8 right-0 flex gap-1.5">
        {items.map((it, k) => (
          <button
            key={it.shot}
            type="button"
            onClick={() => setI(k)}
            aria-label={it.category[lang].sector}
            className={`h-1 rounded-full transition-all duration-500 ${k === i ? 'w-8 bg-[#FF6B1E]' : 'w-3 bg-white/20 hover:bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  );
};
