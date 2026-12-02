import React from 'react';
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Globe,
  Target,
  TrendingUp,
} from 'lucide-react';
import { COPY, Lang } from '../data/realwebData';
import { SparkleStar } from './OrangePillButton';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  lang: Lang;
  onSelectService: (serviceTitle: string) => void;
}

const ICONS = [Globe, Code2, Target];

/* 01 · Micro-UI: Minimalist Browser + Core Web Vitals 98/100 Visual */
const WebDesignVisual: React.FC<{ lang: Lang }> = ({ lang }) => (
  <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D0D0D] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
    {/* Browser Top Bar */}
    <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/20 transition-colors group-hover:bg-[#FF5F56]" />
        <span className="h-2 w-2 rounded-full bg-white/20 transition-colors group-hover:bg-[#FFBD2E]" />
        <span className="h-2 w-2 rounded-full bg-white/20 transition-colors group-hover:bg-[#27C93F]" />
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        98/100 {lang === 'tr' ? 'HIZ' : 'SPEED'}
      </span>
    </div>

    {/* Abstract Layout Wireframe */}
    <div className="mt-3.5 space-y-2.5">
      <div className="rounded-xl border border-white/[0.06] bg-[#151515] p-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="w-2/3 space-y-2">
            <div className="h-2 w-1/3 rounded-full bg-[#FF6B1E]/75" />
            <div className="h-2.5 w-full rounded-full bg-white/20" />
            <div className="h-2 w-4/5 rounded-full bg-white/10" />
          </div>
          <div className="h-12 w-16 shrink-0 rounded-lg border border-[#FF6B1E]/35 bg-[#FF6B1E]/15 transition-transform duration-500 group-hover:scale-105" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((col) => (
          <div
            key={col}
            className="rounded-xl border border-white/[0.06] bg-[#151515] p-3 transition-colors group-hover:border-white/15"
          >
            <div
              className={`h-1.5 w-8 rounded-full ${
                col === 0 ? 'bg-[#FF6B1E]/80' : 'bg-white/20'
              }`}
            />
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10" />
            <div className="mt-1 h-1.5 w-2/3 rounded-full bg-white/[0.06]" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* 02 · Micro-UI: System / API Architecture Node Diagram */
const WebSoftwareVisual: React.FC<{ lang: Lang }> = ({ lang }) => (
  <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D0D0D] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
    <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-white/60">
      <span className="inline-flex items-center gap-1.5">
        <Cpu className="h-3.5 w-3.5 text-[#FF6B1E]" />
        API · SSL 256-BIT
      </span>
      <span className="text-emerald-400">200 OK</span>
    </div>

    <div className="relative flex items-center justify-between gap-2 py-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-white/20"
      />

      {[
        lang === 'tr' ? 'Yönetim Paneli' : 'Admin Panel',
        'REST API',
        lang === 'tr' ? 'Online Randevu' : 'Live Booking',
      ].map((label, i) => (
        <div
          key={label}
          className={`relative z-10 flex flex-col items-center rounded-xl border px-3.5 py-2.5 text-center transition-all duration-300 ${
            i === 1
              ? 'border-[#FF6B1E]/60 bg-[#FF6B1E]/15 text-white shadow-[0_0_24px_rgba(255,107,30,0.22)]'
              : 'border-white/10 bg-[#151515] text-white/80 group-hover:border-white/25'
          }`}
        >
          <span className="font-mono text-[10.5px] font-semibold">{label}</span>
        </div>
      ))}
    </div>
  </div>
);

/* 03 · Micro-UI: Rising Google Ads ROAS & Conversion Chart */
const GoogleAdsVisual: React.FC<{ lang: Lang }> = ({ lang }) => {
  const bars = [26, 38, 34, 52, 64, 78, 94];
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D0D0D] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <span className="block font-mono text-[10px] uppercase tracking-wider text-white/60">
            {lang === 'tr' ? 'Kampanya Paneli' : 'Campaign Panel'}
          </span>
          <span className="font-display text-xl font-extrabold text-white">
            {lang === 'tr' ? 'Dönüşüm' : 'Conversion'}{' '}
            <span className="font-mono text-xs font-semibold text-[#FF6B1E]">
              {lang === 'tr' ? 'TAKİBİ' : 'TRACKING'}
            </span>
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-400">
          <TrendingUp className="h-3 w-3" />
          {lang === 'tr' ? 'Örnek' : 'Sample'}
        </span>
      </div>

      {/* Rising Bar Chart */}
      <div className="flex h-[84px] items-end justify-between gap-2 pt-2">
        {bars.map((pct, i) => {
          const isPeak = i >= bars.length - 2;
          return (
            <div
              key={i}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
            >
              <div
                style={{ height: `${pct}%` }}
                className={`w-full rounded-t-lg transition-all duration-500 ${
                  isPeak
                    ? 'bg-gradient-to-t from-[#FF6B1E]/60 to-[#FF6B1E] shadow-[0_0_20px_rgba(255,107,30,0.35)]'
                    : 'bg-white/[0.1] group-hover:bg-white/[0.18]'
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onSelectService,
}) => {
  const t = COPY[lang].services;
  /* 3 Flagship Services: 12-Col Hero Bento Card + 6+6 Symmetrical Pair */
  const spans = ['lg:col-span-12', 'lg:col-span-6', 'lg:col-span-6'];

  const renderVisual = (idx: number) => {
    if (idx === 0) return <WebDesignVisual lang={lang} />;
    if (idx === 1) return <WebSoftwareVisual lang={lang} />;
    return <GoogleAdsVisual lang={lang} />;
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#0D0D0D] py-24 lg:py-[120px]"
    >
      {/* Subtle Top Orange Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[340px] w-[760px] -translate-x-1/2 rounded-full opacity-15 blur-[120px]"
        style={{ background: '#FF6B1E' }}
      />

      <div className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* Centered Header */}
        <Reveal variant="blur" duration={760}>
          <div className="mx-auto mb-14 max-w-[780px] text-center">
            <span className="rw-subtitle">
              <SparkleStar />
              {t.eyebrow}
            </span>
            <h2 className="rw-h2">
              {t.titleStart}{' '}
              <span className="text-[#FF6B1E]">{t.titleAccent}</span>
            </h2>
          </div>
        </Reveal>

        {/* Symmetrical 3-Service Bento Architecture (12-Col Flagship + 6/6 Pair) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 xl:gap-6">
          {t.items.map((item, idx) => {
            const Icon = ICONS[idx];
            const isFlagship = idx === 0;

            return (
              <Reveal
                key={item.num}
                variant={isFlagship ? 'scale' : 'up'}
                delay={idx * 110}
                duration={780}
                className={spans[idx]}
              >
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[30px] border border-white/[0.12] bg-[#151515] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B1E]/55 hover:shadow-[0_26px_65px_rgba(255,107,30,0.1)] sm:p-9">
                {/* Top 1px Glass Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                {/* Soft Hover Corner Ambient Light */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-0 blur-[80px] transition-opacity duration-500 group-hover:opacity-25"
                  style={{ background: '#FF6B1E' }}
                />

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/12 bg-[#0D0D0D] text-[#FF6B1E] transition-all duration-300 group-hover:border-[#FF6B1E] group-hover:bg-[#FF6B1E] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-wider text-white/60 transition-colors group-hover:text-[#FF6B1E]">
                      0{item.num}
                    </span>
                  </div>

                  <span className="rounded-full border border-white/12 bg-[#0D0D0D] px-3 py-1 font-mono text-[10.5px] font-semibold text-white/70 transition-colors group-hover:border-[#FF6B1E]/40 group-hover:text-[#FF6B1E]">
                    {item.badge}
                  </span>
                </div>

                {/* Middle Body */}
                <div
                  className={`relative z-10 mt-6 ${
                    isFlagship
                      ? 'grid grid-cols-1 items-center gap-8 lg:grid-cols-12'
                      : 'flex flex-1 flex-col justify-between gap-6'
                  }`}
                >
                  <div className={isFlagship ? 'lg:col-span-6' : ''}>
                    <h3
                      className={`font-semibold leading-snug tracking-tight text-white transition-colors group-hover:text-[#FF6B1E] ${
                        isFlagship
                          ? 'text-[26px] sm:text-[32px]'
                          : 'text-[22px] sm:text-[25px]'
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={`mt-3 leading-[1.75] text-[#9A9CA3] ${
                        isFlagship ? 'max-w-xl text-[15.5px]' : 'text-[14.5px]'
                      }`}
                    >
                      {item.desc}
                    </p>

                    {/* Concrete Deliverable Chips */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.deliverables.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-white/[0.09] bg-[#0D0D0D]/80 px-3 py-1 text-[11.5px] font-medium text-white/75"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Custom Micro-UI Visual */}
                  <div className={isFlagship ? 'lg:col-span-6' : ''}>
                    {renderVisual(idx)}
                  </div>
                </div>

                {/* Bottom Action Strip */}
                <div className="relative z-10 mt-7 flex items-center justify-between border-t border-white/[0.09] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(item.title)}
                    className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-white/85 transition-colors hover:text-[#FF6B1E]"
                  >
                    <span>{t.viewDetails}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#FF6B1E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <span className="font-mono text-[10.5px] uppercase tracking-widest text-white/25 transition-colors group-hover:text-white/50">
                    REALWEB STUDIO
                  </span>
                </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
