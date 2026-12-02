import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ActiveDesignSelection, Lang, SECTOR_CATEGORIES } from '../data/realwebData';
import { Reveal } from './Reveal';
import { SparkleStar } from './OrangePillButton';

const SHOT: Record<string, string> = {
  avukat: 'avukat',
  'dis-klinigi': 'dis',
  'dugun-salonu': 'dugun',
  psikolog: 'psikolog',
  diyetisyen: 'diyetisyen',
  fizyoterapist: 'fizyo',
  'surucu-kursu': 'surucu',
};

const host = (u: string) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');

export const LiveWorkIndex: React.FC<{ lang: Lang; onPreviewDesign: (s: ActiveDesignSelection) => void }> = ({ lang, onPreviewDesign }) => {
  const tr = lang === 'tr';
  const items = SECTOR_CATEGORIES.flatMap((category) =>
    category.designs.filter((d) => d.liveUrl).map((design) => ({ category, design, shot: SHOT[category.id] }))
  );
  const [active, setActive] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0 });

  useEffect(() => {
    // önizleme yalnızca imleç listedeyken hareket eder
    if (active === null) return;
    let id = 0;
    const loop = () => {
      const p = pos.current;
      p.cx += (p.x - p.cx) * 0.14;
      p.cy += (p.y - p.cy) * 0.14;
      const tilt = Math.max(-8, Math.min(8, (p.x - p.cx) * 0.08));
      if (prev.current) prev.current.style.transform = `translate3d(${p.cx}px, ${p.cy}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [active === null]); // eslint-disable-line react-hooks/exhaustive-deps

  const onMove = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    pos.current.x = e.clientX - r.left;
    pos.current.y = e.clientY - r.top;
  };

  return (
    <section id="canli-isler" className="relative bg-[#0D0D0D] py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p className="rw-subtitle">
                <SparkleStar /> {tr ? 'Yayındaki işler' : 'Live work'}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="rw-h2 max-w-[760px]">
                {tr ? 'Şu an yayında olan ' : 'Live right now: '}
                <span className="text-[#FF6B1E]">{items.length} {tr ? 'sektör sitesi.' : 'sector sites.'}</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="max-w-sm text-[15px] leading-relaxed">
              {tr
                ? 'Konsept değil, gerçek: her biri kendi alan adında yayında. Birini açın, masaüstü ve mobil görünümünü yan yana inceleyin.'
                : 'Not concepts — each one is live on its own domain. Open one and compare desktop and mobile side by side.'}
            </p>
          </Reveal>
        </div>

        <div ref={box} className="relative mt-14 border-t border-white/10" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
          {items.map((it, i) => (
            <button
              key={it.design.id}
              type="button"
              data-cursor={tr ? 'Aç' : 'Open'}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => onPreviewDesign({ category: it.category, design: it.design })}
              className={`group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-white/10 py-6 text-left transition-colors duration-500 sm:gap-8 lg:py-8 ${
                active !== null && active !== i ? 'lg:opacity-35' : ''
              }`}
            >
              <span className="font-mono text-xs text-white/60">{it.category.index}</span>
              <span className="flex min-w-0 items-center gap-4">
                <img
                  src={`/shots/${it.shot}-mobil.webp`}
                  alt=""
                  loading="lazy"
                  className="h-16 w-12 shrink-0 rounded-md object-cover object-top ring-1 ring-white/10 lg:hidden"
                />
                <span className="min-w-0">
                  <span className="block truncate font-display text-[clamp(22px,4.2vw,58px)] font-bold leading-[1.05] tracking-tight text-white transition-transform duration-500 group-hover:translate-x-3 group-hover:text-[#FF6B1E]">
                    {it.category[lang].sector}
                  </span>
                  <span className="mt-1 block truncate font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                    {it.design[lang].title} · {host(it.design.liveUrl!)}
                  </span>
                </span>
              </span>
              <span className="flex items-center gap-3">
                <span className="hidden items-center gap-1.5 rounded-full border border-[#25D366]/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#25D366] sm:inline-flex">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#25D366]" /> {tr ? 'Yayında' : 'Live'}
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition duration-500 group-hover:rotate-45 group-hover:border-[#FF6B1E] group-hover:bg-[#FF6B1E]">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </span>
            </button>
          ))}

          {/* İmleci takip eden canlı önizleme (masaüstü) */}
          <div
            ref={prev}
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-0 z-20 hidden w-[380px] overflow-hidden rounded-2xl shadow-[0_40px_90px_rgba(0,0,0,0.7)] ring-1 ring-white/15 transition-[opacity,scale] duration-300 lg:block ${
              active === null ? 'scale-90 opacity-0' : 'scale-100 opacity-100'
            }`}
          >
            <div className="flex items-center gap-1.5 bg-[#1b1b1b] px-3 py-2">
              {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />
              ))}
              <span className="ml-2 truncate font-mono text-[10px] text-white/60">{active !== null ? host(items[active].design.liveUrl!) : ''}</span>
            </div>
            <div className="relative aspect-[16/10] bg-[#111]">
              {items.map((it, i) => (
                <img
                  key={it.shot}
                  src={`/shots/${it.shot}.webp`}
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${active === i ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
