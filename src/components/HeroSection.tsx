import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ActiveDesignSelection,
  COPY,
  Lang,
  SECTOR_CATEGORIES,
  getDefaultSelection,
} from '../data/realwebData';
import { OrangePillButton } from './OrangePillButton';
import { Reveal } from './Reveal';
import { HeroShowcase, RotatingSector } from './HeroShowcase';
import { SignalField } from './SignalField';

interface HeroSectionProps {
  lang: Lang;
  activeCatIndex: number;
  onJumpToCategory: (catIdx: number) => void;
  onPreviewDesign: (selection: ActiveDesignSelection) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  activeCatIndex,
  onJumpToCategory,
  onPreviewDesign,
}) => {
  const t = COPY[lang].hero;

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0D0D0D] pt-28 pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Dramatic Atmospheric Dark Gradient + Glowing Orange Sphere (hero-object-1) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-[540px] w-[540px] rounded-full opacity-55 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,107,30,0.42) 0%, rgba(255,107,30,0.08) 48%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10%] left-[-8%] h-[420px] w-[420px] rounded-full opacity-35 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,107,30,0.28) 0%, transparent 70%)',
        }}
      />

      {/* İmza: "Canlı Çizgi" sinyal alanı (WebGL) */}
      <SignalField className="absolute inset-0 z-[1] h-full w-full" />

      {/* Gerçek demolardan oluşan canlı vitrin (geniş ekran) */}
      <div className="pointer-events-none absolute right-[1.5%] top-[16%] z-20 hidden min-[1360px]:block">
        <HeroShowcase lang={lang} onPreviewDesign={onPreviewDesign} />
      </div>

      {/* Exact RealWeb 4 Full-Height Animated Vertical Lines (.line-shape-animation) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto flex max-w-[1440px] justify-between px-8"
      >
        <span
          className="rw-vline"
          style={{ '--dur': '7.2s', '--delay': '0s' } as React.CSSProperties}
        />
        <span
          className="rw-vline"
          style={{ '--dur': '9.4s', '--delay': '1.6s' } as React.CSSProperties}
        />
        <span
          className="rw-vline hidden md:block"
          style={{ '--dur': '8.1s', '--delay': '3.1s' } as React.CSSProperties}
        />
        <span
          className="rw-vline"
          style={{ '--dur': '10.2s', '--delay': '0.9s' } as React.CSSProperties}
        />
      </div>

      {/* Main Hero Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        {/* Decorative Orange Curved Line Accent (.line-ani) */}
        <Reveal variant="left" immediate delay={40} duration={700}>
          <svg
            width="112"
            height="24"
            viewBox="0 0 112 24"
            fill="none"
            aria-hidden="true"
            className="mb-6"
          >
            <path
              d="M2 18C28 4 64 2 110 14"
              stroke="#FF6B1E"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="108" cy="14" r="3.5" fill="#FF6B1E" />
          </svg>
        </Reveal>

        {/* Massive 100px Display H1 with Editorial Staggered Line Reveal */}
        <h1 className="rw-h1 max-w-[1050px]">
          <Reveal variant="blur" immediate delay={90} duration={820}>
            <span className="block text-white">{t.titleTop}</span>
          </Reveal>
          <Reveal variant="blur" immediate delay={190} duration={820}>
            <span className="block text-white">
              {t.titleBottom}
              <span className="text-[#FF6B1E]">.</span>
            </span>
          </Reveal>
        </h1>
        <Reveal variant="up" immediate delay={260} duration={820}>
          <RotatingSector lang={lang} />
        </Reveal>

        {/* Signature RealWeb .content-items Row: Spinning Circle Badge Left + Copy & CTA Right */}
        <Reveal variant="up" immediate delay={300} duration={820}>
          <div className="mt-12 flex flex-col items-start gap-10 md:mt-16 md:flex-row md:items-center md:gap-16">
          {/* Rotating Circular Text Badge (.circle-box + .ani-circle) */}
          <button
            type="button"
            onClick={() => onPreviewDesign(getDefaultSelection())}
            aria-label={`${t.circleText}${t.circleText}${lang === 'tr' ? '— canlı stüdyoyu aç' : '— open live studio'}`}
            className="group relative flex h-[136px] w-[136px] shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#151515]/80 backdrop-blur-md transition-colors hover:border-[#FF6B1E]"
          >
            <svg
              viewBox="0 0 140 140"
              className="rw-spin-slow h-[122px] w-[122px]"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="rwCirclePath"
                  d="M 70, 70 m -48, 0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
                />
              </defs>
              <text
                fill="rgba(255,255,255,0.72)"
                fontSize="10.2"
                fontWeight="600"
                letterSpacing="2.4"
              >
                <textPath href="#rwCirclePath">{t.circleText}{t.circleText}</textPath>
              </text>
            </svg>
            <span className="absolute grid h-12 w-12 place-items-center rounded-full bg-[#FF6B1E] text-white transition-transform duration-300 group-hover:scale-110">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </button>

          {/* Description + Sliding Orange Pill CTA */}
          <div className="max-w-[580px] min-[1360px]:max-w-[520px]">
            <p className="text-[16px] leading-[1.85] text-[#9A9CA3] sm:text-[17.5px]">
              {t.desc}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <OrangePillButton href="#projects">{t.cta}</OrangePillButton>

              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
              >
                {t.secondaryCta}
              </a>
            </div>
          </div>
          </div>
        </Reveal>

        {/* Mobil ve tablet için satır içi canlı vitrin */}
        <Reveal variant="up" immediate delay={360} duration={820}>
          <div className="mt-10 min-[1360px]:hidden">
            <HeroShowcase lang={lang} onPreviewDesign={onPreviewDesign} variant="inline" />
          </div>
        </Reveal>

        {/* Option 2: Cinematic Fade-Edge Infinite Marquee Strip (Frameless Editorial) */}
        <Reveal variant="up" immediate delay={440} duration={850}>
          <div className="mt-14 pt-4">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF7A33]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF6B1E]" />
              {t.stripLabel}
            </span>
            <span className="hidden text-xs text-white/60 sm:inline">
              {t.stripHint}
            </span>
          </div>

          <div className="rw-marquee-mask relative overflow-hidden border-y border-white/[0.09] py-5">
            <div className="rw-marquee-track">
              {[0, 1].map((loopIdx) => (
                <div
                  key={loopIdx}
                  aria-hidden={loopIdx === 1}
                  className="flex shrink-0 items-center"
                >
                  {SECTOR_CATEGORIES.map((cat, idx) => {
                    const isSelected = idx === activeCatIndex;
                    return (
                      <React.Fragment key={`${loopIdx}-${cat.id}`}>
                        <button
                          type="button"
                          tabIndex={loopIdx === 1 ? -1 : 0}
                          onClick={() => onJumpToCategory(idx)}
                          className="group inline-flex shrink-0 items-baseline gap-2.5 px-6 py-1 transition-transform duration-300 hover:-translate-y-0.5 sm:px-7"
                        >
                          <span
                            className={`font-mono text-[11px] font-semibold transition-colors ${
                              isSelected
                                ? 'text-[#FF6B1E]'
                                : 'text-[#FF6B1E]/65 group-hover:text-[#FF6B1E]'
                            }`}
                          >
                            {cat.index}
                          </span>
                          <span
                            className={`font-display text-[18px] font-semibold tracking-tight transition-colors sm:text-[21px] ${
                              isSelected
                                ? 'text-white'
                                : 'text-white/75 group-hover:text-[#FF6B1E]'
                            }`}
                          >
                            {cat[lang].shortLabel}
                          </span>
                          <span className="font-mono text-[10px] text-white/60 transition-colors group-hover:text-white/75">
                            ({cat.designs.length})
                          </span>
                        </button>

                        {/* Signature RealWeb 4-Point Orange Sparkle Separator */}
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 18 18"
                          fill="none"
                          aria-hidden="true"
                          className="shrink-0 text-[#FF6B1E]/55"
                        >
                          <path
                            d="M9 0L11.2 6.8L18 9L11.2 11.2L9 18L6.8 11.2L0 9L6.8 6.8L9 0Z"
                            fill="currentColor"
                          />
                        </svg>
                      </React.Fragment>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
