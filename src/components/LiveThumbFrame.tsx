import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

interface LiveThumbFrameProps {
  liveUrl: string;
  title: string;
  indexLabel: string;
  eager?: boolean;
  virtualWidth?: number;
  virtualHeight?: number;
  className?: string;
}

/* Canlı demo adresi → önceden alınmış ekran görüntüsü (hızlı ilk açılış için) */
const POSTERS: Record<string, string> = {
  'burohukuk.netlify.app': 'avukat',
  'baris-aktas-dis-klinigi.netlify.app': 'dis',
  'nobel-dugun-salonu.vercel.app': 'dugun',
  'psikolog-demoo.netlify.app': 'psikolog',
  'diyetisyen-demo-1.netlify.app': 'diyetisyen',
  'fizyoterapist-demoo.netlify.app': 'fizyo',
  'surucu-kursu-demoo.netlify.app': 'surucu',
};
export const posterFor = (liveUrl: string, compact: boolean): string | null => {
  const key = POSTERS[liveUrl.replace(/^https?:\/\//, '').replace(/\/.*$/, '')];
  return key ? `/shots/${key}${compact ? '-mobil' : ''}.webp` : null;
};

/**
 * Canlı demo önizlemesi — "facade" deseni:
 * önce hafif ekran görüntüsü gösterilir; gerçek site (iframe)
 * masaüstünde tarayıcı boşa çıkınca, mobilde ise yalnızca dokunulunca yüklenir.
 */
export const LiveThumbFrame: React.FC<LiveThumbFrameProps> = ({
  liveUrl,
  title,
  indexLabel,
  eager = true,
  virtualWidth = 1280,
  virtualHeight = 820,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isCompact = virtualWidth <= 480;
  const poster = posterFor(liveUrl, isCompact);
  const [live, setLive] = useState(!poster && eager);
  const [loaded, setLoaded] = useState(false);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    setLoaded(false);
    setLive(!poster && eager);
  }, [liveUrl, virtualWidth, poster, eager]);

  // Masaüstünde, görünür olunca ve tarayıcı boşa çıkınca canlı siteye geç
  useEffect(() => {
    if (live) return;
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth >= 1024;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!fine || saveData) return;
    let idle = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
        idle = window.setTimeout(() => (ric ? ric(() => setLive(true), { timeout: 2500 }) : setLive(true)), eager ? 1200 : 400);
      },
      { rootMargin: '150px' }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(idle);
    };
  }, [live, eager, liveUrl]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const recalc = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / virtualWidth);
    };
    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(el);
    return () => ro.disconnect();
  }, [virtualWidth]);

  const host = liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#111111] select-none ${className}`}>
      {/* Ekran görüntüsü (anında) */}
      {poster && (
        <img
          src={poster}
          alt={`${title} — ${isCompact ? 'mobil' : 'masaüstü'} görünüm`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${live && loaded ? 'opacity-0' : 'opacity-100'}`}
        />
      )}

      {/* Görüntü yoksa yükleniyor iskeleti */}
      {!poster && (
        <div
          className={`absolute inset-0 z-10 flex flex-col justify-between transition-opacity duration-500 ${isCompact ? 'p-3.5' : 'p-6 sm:p-8'} ${loaded ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
          style={{ background: 'radial-gradient(ellipse at 75% 20%, rgba(255,107,30,0.16), #111111 72%)' }}
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
            <span>{indexLabel}</span>
            <span className="inline-flex items-center gap-1.5 text-[#FF7A33]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF6B1E]" /> CANLI
            </span>
          </div>
          <div>
            <p className={`font-semibold text-white ${isCompact ? 'text-xs leading-snug' : 'text-lg sm:text-xl'}`}>{title}</p>
            {!isCompact && <p className="mt-1 font-mono text-[11px] text-white/60">{host}</p>}
          </div>
        </div>
      )}

      {/* Canlı aç düğmesi (mobil ve henüz yüklenmemiş durum) */}
      {poster && !live && (
        <button
          type="button"
          data-cursor="Canlı"
          onClick={(e) => {
            e.stopPropagation();
            setLive(true);
          }}
          className={`group absolute z-20 inline-flex items-center gap-2 rounded-full bg-[#0D0D0D]/85 font-semibold text-white shadow-lg ring-1 ring-white/15 backdrop-blur-md transition hover:bg-[#FF6B1E] ${
            isCompact ? 'bottom-2 left-1/2 -translate-x-1/2 px-3 py-1.5 text-[10px]' : 'bottom-4 left-4 px-4 py-2.5 text-[12.5px]'
          }`}
          aria-label={`${title} — canlı siteyi burada aç`}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-70" />
            <span className="h-2 w-2 rounded-full bg-[#25D366]" />
          </span>
          Canlı aç
          <Play className={`${isCompact ? 'h-3 w-3' : 'h-3.5 w-3.5'} fill-current`} />
        </button>
      )}

      {live && (
        <div
          className="pointer-events-none absolute top-0 left-0 origin-top-left"
          style={{ width: `${virtualWidth}px`, height: `${virtualHeight}px`, transform: `scale(${scale})` }}
        >
          <iframe
            key={`${liveUrl}-${virtualWidth}`}
            src={liveUrl}
            title={`${title} (${isCompact ? 'Mobil' : 'Masaüstü'})`}
            loading="lazy"
            tabIndex={-1}
            onLoad={() => setLoaded(true)}
            className={`h-full w-full border-0 bg-white transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>
      )}
    </div>
  );
};
