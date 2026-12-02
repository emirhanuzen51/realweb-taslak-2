import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Lock,
  Maximize2,
  Monitor,
  MonitorSmartphone,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  ActiveDesignSelection,
  COPY,
  LIVE_DESIGNS_COUNT,
  Lang,
  SECTOR_CATEGORIES,
  TOTAL_DESIGNS,
  TOTAL_SECTORS,
  getPrimaryDesign,
} from '../data/realwebData';
import { getSectorSlug } from '../data/pagesData';
import { navigateTo } from '../utils/router';
import { LiveThumbFrame } from './LiveThumbFrame';
import { OrangePillButton, SparkleStar } from './OrangePillButton';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  lang: Lang;
  activeCatIndex: number;
  onSelectCategory: (catIdx: number) => void;
  onPreviewDesign: (selection: ActiveDesignSelection) => void;
  onOpenQuote: (topic?: string) => void;
}

type StageMode = 'dual' | 'desktop' | 'mobile';

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  lang,
  activeCatIndex,
  onSelectCategory,
  onPreviewDesign,
  onOpenQuote,
}) => {
  const t = COPY[lang].projects;
  const [activeDesignIndex, setActiveDesignIndex] = useState(0);
  const [mode, setMode] = useState<StageMode>('dual');

  useEffect(() => {
    const firstLiveIdx = SECTOR_CATEGORIES[activeCatIndex].designs.findIndex(
      (d) => Boolean(d.liveUrl)
    );
    setActiveDesignIndex(firstLiveIdx >= 0 ? firstLiveIdx : 0);
  }, [activeCatIndex]);

  const activeCategory = SECTOR_CATEGORIES[activeCatIndex];
  const activeDesign =
    activeCategory.designs[activeDesignIndex] ||
    getPrimaryDesign(activeCategory);

  const catInfo = activeCategory[lang];
  const designInfo = activeDesign[lang];
  const isLive = Boolean(activeDesign.liveUrl);

  const quoteTopic = `${catInfo.sector} — ${t.designLabel} ${activeDesign.variant} (${designInfo.styleLabel})`;
  const displayUrl = activeDesign.liveUrl
    ? activeDesign.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `realweb.studio/${activeCategory.id}/tasarim-${activeDesign.variant}`;

  const selectCategory = (catIdx: number) => {
    onSelectCategory(catIdx);
    const firstLiveIdx = SECTOR_CATEGORIES[catIdx].designs.findIndex((d) =>
      Boolean(d.liveUrl)
    );
    setActiveDesignIndex(firstLiveIdx >= 0 ? firstLiveIdx : 0);
  };

  const handlePrevDesign = () => {
    if (activeDesignIndex > 0) {
      setActiveDesignIndex(activeDesignIndex - 1);
      return;
    }
    const prevCatIdx =
      (activeCatIndex - 1 + SECTOR_CATEGORIES.length) %
      SECTOR_CATEGORIES.length;
    onSelectCategory(prevCatIdx);
    setActiveDesignIndex(SECTOR_CATEGORIES[prevCatIdx].designs.length - 1);
  };

  const handleNextDesign = () => {
    if (activeDesignIndex < activeCategory.designs.length - 1) {
      setActiveDesignIndex(activeDesignIndex + 1);
      return;
    }
    const nextCatIdx = (activeCatIndex + 1) % SECTOR_CATEGORIES.length;
    onSelectCategory(nextCatIdx);
    setActiveDesignIndex(0);
  };

  const primaryLiveIdx = activeCategory.designs.findIndex((d) =>
    Boolean(d.liveUrl)
  );
  const fallbackLiveDesign = getPrimaryDesign(activeCategory);

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-y border-white/10 bg-[#151515] py-24 lg:py-[120px]"
    >
      {/* Ambient Stage Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-1/4 h-[520px] w-[520px] rounded-full opacity-20 blur-[130px]"
        style={{ background: '#FF6B1E' }}
      />

      <div className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* Split Header + Fullscreen Studio CTA */}
        <Reveal variant="up" duration={760}>
          <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div>
            <span className="rw-subtitle">
              <SparkleStar />
              {t.eyebrow}
            </span>
            <h2 className="rw-h2">
              {t.titleStart}{' '}
              <span className="text-[#FF6B1E]">{t.titleAccent}</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/projeler"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/projeler');
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0D0D0D] px-5 py-3.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
            >
              {lang === 'tr'
                ? `Tüm Katalog (${TOTAL_DESIGNS})`
                : `Full Catalog (${TOTAL_DESIGNS})`}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <OrangePillButton
              onClick={() =>
                onPreviewDesign({
                  category: activeCategory,
                  design: isLive ? activeDesign : fallbackLiveDesign,
                })
              }
            >
              {t.cta}
            </OrangePillButton>
          </div>
          </div>
        </Reveal>

        {/* Mobile / Tablet Quick Horizontal Sector Pills (< lg) */}
        <div className="mb-4 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {SECTOR_CATEGORIES.map((cat, idx) => {
            const isActive = idx === activeCatIndex;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => selectCategory(idx)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? 'border-[#FF6B1E] bg-[#FF6B1E] text-white shadow-[0_8px_22px_rgba(255,107,30,0.35)]'
                    : 'border-white/12 bg-[#0D0D0D] text-white/75 hover:border-white/30 hover:text-white'
                }`}
              >
                <span
                  className={`font-mono text-[10.5px] ${
                    isActive ? 'text-white/90' : 'text-[#FF6B1E]'
                  }`}
                >
                  {cat.index}
                </span>
                <span>{cat[lang].sector}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? 'bg-black/25 text-white'
                      : 'bg-white/10 text-white/65'
                  }`}
                >
                  {cat.designs.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* 12-Column Interactive Studio Stage (Left 4 Cols 7 Categories + Right 8 Cols Multi-Design Stage) */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 xl:gap-7">
          {/* LEFT PANEL (Desktop): 7 Categories with Multi-Design Count Badges */}
          <Reveal
            variant="left"
            delay={90}
            duration={780}
            className="hidden lg:col-span-4 lg:flex"
          >
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-[30px] border border-white/[0.12] bg-[#0D0D0D] p-3.5 shadow-[0_24px_65px_rgba(0,0,0,0.5)]">
            {/* Top 1px Glass Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />

            <div>
              {/* Panel Header */}
              <div className="mb-2 flex items-center justify-between px-3 pt-1.5 pb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
                <span>{t.selectorHint}</span>
                <span className="text-[#FF6B1E]">
                  {activeCategory.index} / 0{TOTAL_SECTORS}
                </span>
              </div>

              {/* 7 Numbered Sector Rows */}
              <div
                className="space-y-1.5"
                role="tablist"
                aria-label={t.eyebrow}
              >
                {SECTOR_CATEGORIES.map((cat, idx) => {
                  const info = cat[lang];
                  const isActive = idx === activeCatIndex;
                  const liveCount = cat.designs.filter((d) =>
                    Boolean(d.liveUrl)
                  ).length;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => selectCategory(idx)}
                      className={`group relative w-full overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 ${
                        isActive
                          ? 'border-[#FF6B1E]/55 bg-[#151515] shadow-[0_12px_32px_rgba(255,107,30,0.1)]'
                          : 'border-transparent bg-transparent hover:border-white/10 hover:bg-white/[0.03]'
                      }`}
                    >
                      {/* Glowing Orange Active Left Bar */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-3 bottom-3 left-0 w-[3px] rounded-r-full bg-[#FF6B1E] transition-all duration-300 ${
                          isActive
                            ? 'scale-y-100 opacity-100'
                            : 'scale-y-50 opacity-0'
                        }`}
                      />

                      <div className="flex items-center justify-between gap-2.5">
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`font-mono text-xs font-bold transition-colors ${
                              isActive
                                ? 'text-[#FF6B1E]'
                                : 'text-white/60 group-hover:text-white/65'
                            }`}
                          >
                            {cat.index}
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`block truncate text-[15px] font-semibold transition-colors ${
                                isActive
                                  ? 'text-white'
                                  : 'text-white/80 group-hover:text-white'
                              }`}
                            >
                              {info.sector}
                            </span>
                            <span className="block truncate text-xs text-white/60">
                              {isActive
                                ? `${t.designLabel} ${activeDesign.variant} · ${designInfo.styleLabel}`
                                : getPrimaryDesign(cat)[lang].title}
                            </span>
                          </div>
                        </div>

                        {/* Multi-Design Count Badge */}
                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold transition-colors ${
                            isActive
                              ? 'border-[#FF6B1E]/50 bg-[#FF6B1E]/15 text-[#FF6B1E]'
                              : 'border-white/10 bg-white/[0.04] text-white/55 group-hover:border-white/20 group-hover:text-white/85'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              liveCount > 0
                                ? 'bg-emerald-400'
                                : 'bg-white/35'
                            }`}
                          />
                          {cat.designs.length} {t.designsCountSuffix}
                        </span>
                      </div>

                      {/* Active Summary */}
                      {isActive && (
                        <p className="mt-2.5 border-t border-white/[0.08] pt-2.5 pl-7 text-[12.5px] leading-[1.6] text-[#9A9CA3]">
                          {designInfo.summary}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Dynamic Multi-Design Status Bar */}
            <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-black/50 px-4 py-3 text-xs text-white/65">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {lang === 'tr'
                  ? `${TOTAL_SECTORS} Sektör · ${TOTAL_DESIGNS} Konsept (${LIVE_DESIGNS_COUNT} Canlı)`
                  : `${TOTAL_SECTORS} Sectors · ${TOTAL_DESIGNS} Concepts (${LIVE_DESIGNS_COUNT} Live)`}
              </span>
              <button
                type="button"
                onClick={() => onOpenQuote(quoteTopic)}
                className="font-semibold text-[#FF6B1E] transition-colors hover:text-white"
              >
                {t.customizeBtn} →
              </button>
            </div>
            </div>
          </Reveal>

          {/* RIGHT STAGE (8 Cols): Level-2 Concept Switcher + macOS Browser + Live iPhone */}
          <Reveal
            variant="scale"
            delay={180}
            duration={820}
            className="lg:col-span-8"
          >
            <div className="group/stage relative flex h-full flex-col justify-between overflow-hidden rounded-[30px] border border-white/[0.14] bg-[#0D0D0D] p-3 shadow-[0_32px_90px_rgba(0,0,0,0.72)] transition-colors duration-500 hover:border-[#FF6B1E]/45 sm:p-4">
            {/* Top 1px Glass Sheen + Ambient Depth Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-[-40px] h-72 w-72 rounded-full opacity-15 blur-[90px] transition-opacity duration-500 group-hover/stage:opacity-30"
              style={{ background: '#FF6B1E' }}
            />

            {/* LEVEL-2: Design Concept Variant Tabs (2-3 Websites Per Category) */}
            <div className="relative z-10 mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/[0.08] bg-[#141414] p-1.5">
              <div className="flex flex-1 flex-wrap items-center gap-1.5">
                {activeCategory.designs.map((design, dIdx) => {
                  const selected = dIdx === activeDesignIndex;
                  const designLive = Boolean(design.liveUrl);
                  return (
                    <button
                      key={design.id}
                      type="button"
                      onClick={() => setActiveDesignIndex(dIdx)}
                      className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                        selected
                          ? 'bg-[#FF6B1E] text-white shadow-[0_6px_18px_rgba(255,107,30,0.35)]'
                          : 'bg-transparent text-white/65 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          designLive
                            ? selected
                              ? 'bg-white'
                              : 'bg-emerald-400'
                            : selected
                            ? 'bg-white/70'
                            : 'bg-amber-400/75'
                        }`}
                      />
                      <span className="font-mono text-[10.5px] opacity-85">
                        {t.designLabel} {design.variant}
                      </span>
                      <span className="hidden sm:inline opacity-60">·</span>
                      <span className="hidden sm:inline">
                        {design[lang].styleLabel}
                      </span>
                      {!designLive && (
                        <span
                          className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
                            selected
                              ? 'bg-black/25 text-white'
                              : 'bg-white/10 text-white/55'
                          }`}
                        >
                          {lang === 'tr' ? 'Yakında' : 'Soon'}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <span className="hidden items-center gap-1.5 pr-2 font-mono text-[10.5px] text-white/60 xl:inline-flex">
                <Layers className="h-3.5 w-3.5 text-[#FF6B1E]" />
                {activeCategory.designs.length} {t.designsCountSuffix}
              </span>
            </div>

            {/* Inner Framed macOS Browser Window */}
            <div className="relative z-10 overflow-hidden rounded-[22px] border border-white/[0.12] bg-[#141414] ring-1 ring-white/[0.05] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
              {/* Minimalist macOS Browser Chrome Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#1A1A1A] px-3.5 py-2.5 sm:px-4">
                {/* Traffic Lights */}
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20 transition-colors duration-300 group-hover/stage:bg-[#FF5F56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20 transition-colors duration-300 group-hover/stage:bg-[#FFBD2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20 transition-colors duration-300 group-hover/stage:bg-[#27C93F]" />
                </div>

                {/* Recessed Live / Concept Address Bar */}
                {isLive ? (
                  <a
                    href={activeDesign.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-w-0 flex-1 max-w-[360px] items-center justify-between gap-2 rounded-full border border-white/[0.08] bg-[#0D0D0D] px-3 py-1 font-mono text-[11px] text-white/65 transition-colors hover:border-[#FF6B1E]/50 hover:text-white"
                  >
                    <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                      <Lock className="h-3 w-3 shrink-0 text-white/60" />
                      <span className="truncate">{displayUrl}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[9.5px] font-bold tracking-wider text-emerald-400">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      {t.liveBadge}
                    </span>
                  </a>
                ) : (
                  <div className="flex min-w-0 flex-1 max-w-[360px] items-center justify-between gap-2 rounded-full border border-white/[0.08] bg-[#0D0D0D] px-3 py-1 font-mono text-[11px] text-white/50">
                    <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                      <Clock className="h-3 w-3 shrink-0 text-amber-400/75" />
                      <span className="truncate">{displayUrl}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[9.5px] font-bold tracking-wider text-amber-400">
                      {t.upcomingBadge}
                    </span>
                  </div>
                )}

                {/* Viewport Mode Switcher (Dual / Desktop / Mobile) */}
                <div
                  className="inline-flex items-center rounded-full border border-white/10 bg-[#0D0D0D] p-0.5"
                  role="group"
                  aria-label="Viewport preview mode"
                >
                  <button
                    type="button"
                    onClick={() => setMode('dual')}
                    title={t.dualMode}
                    className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors sm:inline-flex ${
                      mode === 'dual'
                        ? 'bg-[#FF6B1E] text-white'
                        : 'text-white/55 hover:text-white'
                    }`}
                  >
                    <MonitorSmartphone className="h-3.5 w-3.5" />
                    <span className="hidden xl:inline">{t.dualMode}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('desktop')}
                    title={t.desktopMode}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      mode === 'desktop'
                        ? 'bg-[#FF6B1E] text-white'
                        : 'text-white/55 hover:text-white'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    <span className="hidden xl:inline">{t.desktopMode}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('mobile')}
                    title={t.mobileMode}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      mode === 'mobile'
                        ? 'bg-[#FF6B1E] text-white'
                        : 'text-white/55 hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span className="hidden xl:inline">{t.mobileMode}</span>
                  </button>
                </div>
              </div>

              {/* Live Stage Viewport Canvas OR Elegant Upcoming Concept Blueprint */}
              {isLive && activeDesign.liveUrl ? (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    onPreviewDesign({
                      category: activeCategory,
                      design: activeDesign,
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onPreviewDesign({
                        category: activeCategory,
                        design: activeDesign,
                      });
                    }
                  }}
                  aria-label={`${designInfo.title} — ${t.previewBtn}`}
                  className="relative aspect-[16/10.6] w-full cursor-pointer overflow-hidden bg-[#0E0E0E] sm:aspect-[16/10]"
                >
                  {mode === 'mobile' ? (
                    <div
                      className="flex h-full w-full items-center justify-center p-5"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 35%, rgba(255,107,30,0.22), #0D0D0D 68%)',
                      }}
                    >
                      <div className="relative h-full max-h-[440px] aspect-[9/19] overflow-hidden rounded-[32px] border-[6px] border-[#2B2B2B] bg-[#0A0A0A] shadow-[0_28px_70px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.14)]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2 left-1/2 z-20 h-[14px] w-[54px] -translate-x-1/2 rounded-full border border-white/10 bg-black"
                        />
                        <LiveThumbFrame
                          liveUrl={activeDesign.liveUrl}
                          title={designInfo.title}
                          indexLabel={`${activeCategory.index} · ${activeDesign.variant}`}
                          eager
                          virtualWidth={390}
                          virtualHeight={844}
                          className="h-full w-full"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-1.5 left-1/2 z-20 h-1 w-14 -translate-x-1/2 rounded-full bg-white/35"
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <LiveThumbFrame
                        liveUrl={activeDesign.liveUrl}
                        title={designInfo.title}
                        indexLabel={`${activeCategory.index} · ${activeDesign.variant}`}
                        eager
                        virtualWidth={1280}
                        virtualHeight={820}
                        className="h-full w-full transition-transform duration-700 group-hover/stage:scale-[1.015]"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                      />

                      {mode === 'dual' && (
                        <div className="pointer-events-none absolute right-4 bottom-3.5 z-20 hidden aspect-[9/19] w-[140px] overflow-hidden rounded-[26px] border-[4px] border-[#2A2A2A] bg-[#0A0A0A] shadow-[0_26px_65px_rgba(0,0,0,0.92),0_0_0_1px_rgba(255,255,255,0.14)] transition-transform duration-500 group-hover/stage:-translate-y-1.5 sm:block md:right-5 md:bottom-4 md:w-[162px] xl:w-[178px]">
                          <div
                            aria-hidden="true"
                            className="absolute top-1.5 left-1/2 z-20 h-[11px] w-[42px] -translate-x-1/2 rounded-full border border-white/10 bg-black"
                          />
                          <LiveThumbFrame
                            liveUrl={activeDesign.liveUrl}
                            title={designInfo.title}
                            indexLabel={`${activeCategory.index} · ${activeDesign.variant}`}
                            eager
                            virtualWidth={390}
                            virtualHeight={844}
                            className="h-full w-full"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute bottom-1 left-1/2 z-20 h-1 w-10 -translate-x-1/2 rounded-full bg-white/35"
                          />
                        </div>
                      )}
                    </>
                  )}

                  {/* Subtle Fullscreen Hover Glass Pill */}
                  <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3.5 py-2 text-xs font-semibold text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover/stage:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5 text-[#FF6B1E]" />
                    <span>{t.previewBtn}</span>
                  </div>
                </div>
              ) : (
                /* Architectural Concept Preview Blueprint (When liveUrl Not Added Yet) */
                <div
                  className="relative flex aspect-[16/10.6] w-full flex-col items-center justify-center overflow-hidden p-6 text-center sm:aspect-[16/10] sm:p-10"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 25%, rgba(255,107,30,0.18), #0E0E0E 70%)',
                  }}
                >
                  {/* Subtle Architectural Blueprint Grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                      backgroundSize: '36px 36px',
                    }}
                  />

                  <div className="relative z-10 max-w-[520px]">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B1E]/40 bg-[#FF6B1E]/15 px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#FF6B1E]">
                      <Sparkles className="h-3.5 w-3.5" />
                      {catInfo.sector} · {t.designLabel} {activeDesign.variant} ·{' '}
                      {designInfo.styleLabel}
                    </span>

                    <h3 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {designInfo.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#9A9CA3] sm:text-[15px]">
                      {designInfo.summary}
                    </p>

                    <p className="mt-3 text-xs text-white/60">
                      {t.upcomingDesc}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenQuote(quoteTopic)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#FF6B1E] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white hover:text-black"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {t.upcomingCta}
                      </button>

                      {primaryLiveIdx >= 0 && (
                        <button
                          type="button"
                          onClick={() => setActiveDesignIndex(primaryLiveIdx)}
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-5 py-2.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
                        >
                          {t.backToLiveBtn}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Stage Footer Action Bar */}
            <div className="relative z-10 mt-4 flex flex-col justify-between gap-4 px-2 pt-1 pb-1 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#FF6B1E]/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FF6B1E]">
                    {activeCategory.index} · {t.designLabel}{' '}
                    {activeDesign.variant}
                  </span>
                  <span className="text-xs font-medium text-white/60">
                    {catInfo.sector}
                  </span>
                  <span className="text-white/25">•</span>
                  <span className="text-xs font-medium text-white/75">
                    {designInfo.styleLabel}
                  </span>
                  <span className="text-white/25">•</span>
                  <a
                    href={`/sektor/${getSectorSlug(activeCategory.id)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/sektor/${getSectorSlug(activeCategory.id)}`);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF6B1E] hover:underline"
                  >
                    {lang === 'tr' ? 'Sektör Sayfası' : 'Sector Page'}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
                <h3 className="mt-1.5 truncate text-xl font-semibold tracking-tight text-white sm:text-[22px]">
                  {designInfo.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-[#8E9199] lg:hidden">
                  {designInfo.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                {/* Prev / Next Navigation Across All Designs */}
                <div className="mr-1 inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrevDesign}
                    aria-label="Previous design"
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-[#151515] text-white/80 transition-colors hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextDesign}
                    aria-label="Next design"
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-[#151515] text-white/80 transition-colors hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {isLive && activeDesign.liveUrl ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        onPreviewDesign({
                          category: activeCategory,
                          design: activeDesign,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B1E] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white hover:text-black"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      {t.previewBtn}
                    </button>

                    <a
                      href={activeDesign.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#151515] px-4 py-2.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
                    >
                      {t.visitBtn}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenQuote(quoteTopic)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B1E] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white hover:text-black"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {t.upcomingCta}
                  </button>
                )}

                {/* Customize Action on Mobile (< lg) */}
                {isLive && (
                  <button
                    type="button"
                    onClick={() => onOpenQuote(quoteTopic)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6B1E]/40 bg-[#FF6B1E]/10 px-3.5 py-2.5 text-xs font-semibold text-[#FF6B1E] transition-colors hover:bg-[#FF6B1E] hover:text-white lg:hidden"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {t.customizeBtn}
                  </button>
                )}
              </div>
            </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
