import React from 'react';
import { CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { COPY, Lang } from '../data/realwebData';
import { OrangePillButton, SparkleStar } from './OrangePillButton';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  lang: Lang;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const t = COPY[lang].about;
  const cmp = t.comparison;

  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-white/10 bg-[#151515] py-24 lg:py-[120px]"
    >
      {/* Subtle Ambient Light Flare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-[-6%] h-80 w-80 rounded-full opacity-15 blur-[110px]"
        style={{ background: '#FF6B1E' }}
      />

      <div className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* TOP ROW: Single Clear Editorial Focus + Frameless 4-Metric Strip */}
        <div className="grid grid-cols-1 items-end gap-10 border-b border-white/[0.09] pb-12 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Cols: Single Authoritative Headline + Concise Story */}
          <Reveal variant="up" duration={760} className="lg:col-span-7">
            <span className="rw-subtitle">
              <SparkleStar />
              {t.eyebrow}
            </span>

            <h2 className="rw-h2">
              {t.titleStart}{' '}
              <span className="text-[#FF6B1E]">{t.titleAccent}</span>
            </h2>

            <p className="mt-5 max-w-[650px] text-[16px] leading-[1.82] text-[#9A9CA3]">
              {t.desc}
            </p>
          </Reveal>

          {/* Right 5 Cols: Frameless Architectural 4-Metric Hairline Grid (No Box Clutter) */}
          <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.09] border-t border-white/[0.09] sm:grid-cols-4 sm:divide-y-0 sm:border-t-0 lg:col-span-5 lg:grid-cols-2 lg:divide-y">
            {t.metrics.map((m, idx) => (
              <Reveal
                key={m.label}
                variant="up"
                delay={idx * 85}
                duration={720}
                className="px-5 py-5 first:pl-0 sm:px-5"
              >
                <span className="block font-display text-[32px] font-extrabold leading-none tracking-tight text-white sm:text-[38px]">
                  {m.val}
                  <span className="text-[#FF6B1E]">.</span>
                </span>
                <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
                  {m.label}
                </span>
              </Reveal>
            ))}
          </div>
        </div>

        {/* BOTTOM ROW: Option A — Traditional Agencies vs. RealWeb Studio Comparison */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left (5 Cols): Traditional Agencies (Muted / Subordinate) */}
          <Reveal
            variant="left"
            delay={90}
            duration={780}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between rounded-[28px] border border-white/[0.08] bg-[#101010]/85 p-7 sm:p-9">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-5">
                <h3 className="text-xl font-semibold text-white/65">
                  {cmp.traditionalTitle}
                </h3>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/60">
                  {cmp.traditionalTag}
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {cmp.traditionalPoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-3.5 text-[14.5px] leading-[1.68] text-white/60"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-white/60">
                      <X className="h-3 w-3" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-white/[0.07] pt-5 font-mono text-[11px] text-white/30">
              {lang === 'tr'
                ? 'Uzun bekleme · Belirsiz sonuç · Yavaş altyapı'
                : 'Long waits · Uncertain outcomes · Heavy templates'}
            </div>
            </div>
          </Reveal>

          {/* Right (7 Cols): RealWeb Studio Edge (Elevated Spotlight Card) */}
          <Reveal
            variant="scale"
            delay={200}
            duration={820}
            className="lg:col-span-7"
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#FF6B1E]/45 bg-[#0D0D0D] p-7 shadow-[0_28px_80px_rgba(0,0,0,0.65)] sm:p-9">
            {/* Top 1px Bright Glass Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6B1E]/80 to-transparent"
            />
            {/* Top-Right Warm Radial Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-25 blur-[90px]"
              style={{ background: '#FF6B1E' }}
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.1] pb-5">
                <h3 className="text-xl font-bold text-white sm:text-[22px]">
                  {cmp.realwebTitle}
                </h3>
                <span className="rounded-full border border-[#FF6B1E]/45 bg-[#FF6B1E]/15 px-3.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#FF6B1E]">
                  {cmp.realwebTag}
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {cmp.realwebPoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-3.5 text-[15px] leading-[1.68] text-white/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B1E]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] pt-6">
              <OrangePillButton href="#process">{t.cta}</OrangePillButton>

              <span className="inline-flex items-center gap-2 text-xs font-medium text-white/60">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF6B1E]" />
                {t.trustNote}
              </span>
            </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
