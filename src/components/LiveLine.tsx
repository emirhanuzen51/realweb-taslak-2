import React, { useEffect, useRef, useState } from 'react';

/**
 * "Canlı Çizgi" motifi — logodaki zikzak + nokta.
 * Bölüm ayırıcısı olarak görünür olunca çizilir; üzerinde bir ışık noktası dolaşır.
 */
export const LiveLine: React.FC<{ label?: string; className?: string }> = ({ label, className = '' }) => {
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => {
        if (e[0]?.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // geniş, ritmik zikzak: logodaki "M4 18 L10 6 L15 14 L20 6" kalıbının tekrarı
  const seg = (x: number) => `L${x + 30} 6 L${x + 55} 26 L${x + 80} 6`;
  let d = 'M0 26';
  for (let x = 0; x < 1200; x += 80) d += ' ' + seg(x);
  d += ' L1320 16';

  return (
    <div className={`relative mx-auto w-full max-w-[1320px] px-5 sm:px-8 ${className}`} aria-hidden="true">
      <div className="flex items-center gap-5">
        <svg ref={ref} viewBox="0 0 1320 32" preserveAspectRatio="none" className={`rw-liveline h-6 w-full ${on ? 'is-on' : ''}`}>
          <path d={d} pathLength={1} className="rw-liveline-base" />
          <path id={`ll-${label || 'x'}`} d={d} pathLength={1} className="rw-liveline-draw" />
          <circle r="4" className="rw-liveline-dot">
            <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
              <mpath href={`#ll-${label || 'x'}`} />
            </animateMotion>
          </circle>
        </svg>
        <span className="relative flex h-3 w-3 shrink-0">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#FF6B1E]/60" />
          <span className="h-3 w-3 rounded-full bg-[#FF6B1E]" />
        </span>
        {label && <span className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.22em] text-white/55 sm:block">{label}</span>}
      </div>
    </div>
  );
};
