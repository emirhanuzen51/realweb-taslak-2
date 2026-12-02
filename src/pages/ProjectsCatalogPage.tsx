import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Lock,
  Maximize2,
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
} from '../data/realwebData';
import { getSectorSlug } from '../data/pagesData';
import { navigateTo } from '../utils/router';
import { LiveThumbFrame } from '../components/LiveThumbFrame';
import { SparkleStar } from '../components/OrangePillButton';
import { Reveal } from '../components/Reveal';

interface ProjectsCatalogPageProps {
  lang: Lang;
  onPreviewDesign: (selection: ActiveDesignSelection) => void;
  onOpenQuote: (topic?: string) => void;
}

export const ProjectsCatalogPage: React.FC<ProjectsCatalogPageProps> = ({
  lang,
  onPreviewDesign,
  onOpenQuote,
}) => {
  const isTr = lang === 'tr';
  const t = COPY[lang].projects;
  const [selectedCatId, setSelectedCatId] = useState<string>('all');
  const [onlyLive, setOnlyLive] = useState(false);

  const items = SECTOR_CATEGORIES.filter(
    (cat) => selectedCatId === 'all' || cat.id === selectedCatId
  ).flatMap((category) =>
    category.designs
      .filter((design) => !onlyLive || Boolean(design.liveUrl))
      .map((design) => ({ category, design }))
  );

  return (
    <div className="min-h-screen bg-[#0D0D0D] pt-28 pb-24 lg:pt-36 lg:pb-28">
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-xs text-white/60">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className="transition-colors hover:text-[#FF6B1E]"
            >
              {isTr ? 'Anasayfa' : 'Home'}
            </a>
            <span>/</span>
            <span className="text-[#FF6B1E]">
              {isTr ? 'Tüm Tasarımlar' : 'All Designs'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('/')}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#151515] px-4 py-2 text-xs font-semibold text-white/80 transition-colors hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isTr ? 'Anasayfaya Dön' : 'Back to Home'}
          </button>
        </div>

        {/* Heading */}
        <Reveal variant="blur" immediate delay={40} duration={760}>
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[760px]">
            <span className="rw-subtitle">
              <SparkleStar />
              {isTr
                ? `${TOTAL_SECTORS} Sektör · ${TOTAL_DESIGNS} Tasarım Kataloğu`
                : `${TOTAL_SECTORS} Sectors · ${TOTAL_DESIGNS} Design Catalog`}
            </span>
            <h1 className="text-[clamp(32px,4.5vw,56px)] font-bold leading-[1.1] tracking-tight text-white">
              {isTr ? (
                <>
                  Tüm Sektör{' '}
                  <span className="text-[#FF6B1E]">Tasarım Konseptleri</span>
                </>
              ) : (
                <>
                  All Sector{' '}
                  <span className="text-[#FF6B1E]">Design Concepts</span>
                </>
              )}
            </h1>
          </div>

          {/* Live Only Toggle */}
          <button
            type="button"
            onClick={() => setOnlyLive((v) => !v)}
            className={`inline-flex items-center gap-2.5 self-start rounded-full border px-4 py-2.5 text-xs font-semibold transition-all lg:self-auto ${
              onlyLive
                ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-300'
                : 'border-white/12 bg-[#151515] text-white/75 hover:border-white/30 hover:text-white'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                onlyLive ? 'animate-pulse bg-emerald-400' : 'bg-white/35'
              }`}
            />
            {isTr
              ? `Sadece Canlılar (${LIVE_DESIGNS_COUNT})`
              : `Live Only (${LIVE_DESIGNS_COUNT})`}
          </button>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCatId('all')}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
              selectedCatId === 'all'
                ? 'border-[#FF6B1E] bg-[#FF6B1E] text-white shadow-[0_6px_18px_rgba(255,107,30,0.35)]'
                : 'border-white/12 bg-[#151515] text-white/75 hover:border-white/30 hover:text-white'
            }`}
          >
            {isTr ? `Tümü (${TOTAL_DESIGNS})` : `All (${TOTAL_DESIGNS})`}
          </button>

          {SECTOR_CATEGORIES.map((cat) => {
            const active = selectedCatId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCatId(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-[#FF6B1E] bg-[#FF6B1E] text-white shadow-[0_6px_18px_rgba(255,107,30,0.35)]'
                    : 'border-white/12 bg-[#151515] text-white/75 hover:border-white/30 hover:text-white'
                }`}
              >
                <span
                  className={`font-mono text-[10px] ${
                    active ? 'text-white/90' : 'text-[#FF6B1E]'
                  }`}
                >
                  {cat.index}
                </span>
                <span>{cat[lang].shortLabel}</span>
                <span className="font-mono text-[10px] opacity-65">
                  ({cat.designs.length})
                </span>
              </button>
            );
          })}
        </div>

        {/* Framed Multi-Design Catalog Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map(({ category, design }, idx) => {
            const catInfo = category[lang];
            const designInfo = design[lang];
            const isLive = Boolean(design.liveUrl);
            const sectorUrl = `/sektor/${getSectorSlug(category.id)}`;
            const topicLabel = `${catInfo.sector} — ${t.designLabel} ${design.variant} (${designInfo.styleLabel})`;

            return (
              <Reveal
                key={design.id}
                variant="up"
                delay={(idx % 3) * 85}
                duration={720}
              >
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#151515] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B1E]/55 hover:shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                <div>
                  {/* Framed Browser Preview */}
                  <div className="overflow-hidden rounded-[18px] border border-white/[0.1] bg-[#0D0D0D]">
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-[#1A1A1A] px-3 py-2">
                      <div className="flex items-center gap-1" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-white/20 group-hover:bg-[#FF5F56]" />
                        <span className="h-2 w-2 rounded-full bg-white/20 group-hover:bg-[#FFBD2E]" />
                        <span className="h-2 w-2 rounded-full bg-white/20 group-hover:bg-[#27C93F]" />
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold">
                        {isLive ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400">
                            <Lock className="h-2.5 w-2.5" />
                            {t.liveBadge}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-amber-400">
                            <Clock className="h-2.5 w-2.5" />
                            {t.upcomingBadge}
                          </span>
                        )}
                      </span>
                    </div>

                    {isLive && design.liveUrl ? (
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => onPreviewDesign({ category, design })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onPreviewDesign({ category, design });
                          }
                        }}
                        className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#0E0E0E]"
                      >
                        <LiveThumbFrame
                          liveUrl={design.liveUrl}
                          title={designInfo.title}
                          indexLabel={`${category.index} · ${design.variant}`}
                          eager={false}
                          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/40">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B1E] px-4 py-2 text-xs font-bold text-white opacity-0 shadow-lg transition-all group-hover:opacity-100">
                            <Maximize2 className="h-3.5 w-3.5" />
                            {t.previewBtn}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div
                        className="flex aspect-[16/10] w-full flex-col items-center justify-center p-5 text-center"
                        style={{
                          background:
                            'radial-gradient(ellipse at 50% 25%, rgba(255,107,30,0.14), #0D0D0D 72%)',
                        }}
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6B1E]/35 bg-[#FF6B1E]/10 px-3 py-1 font-mono text-[10px] font-semibold text-[#FF6B1E]">
                          <Sparkles className="h-3 w-3" />
                          {t.designLabel} {design.variant} · {designInfo.styleLabel}
                        </span>
                        <p className="mt-2.5 text-xs text-white/50">
                          {isTr
                            ? 'Canlı önizleme hazırlanıyor'
                            : 'Live preview coming soon'}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Card Copy */}
                  <div className="px-3 pt-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <a
                        href={sectorUrl}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(sectorUrl);
                        }}
                        className="font-mono text-[11px] font-semibold text-[#FF6B1E] hover:underline"
                      >
                        {category.index} · {catInfo.shortLabel}
                      </a>
                      <span className="rounded-full border border-white/10 bg-[#0D0D0D] px-2.5 py-0.5 text-[10.5px] text-white/65">
                        {designInfo.styleLabel}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-semibold text-white transition-colors group-hover:text-[#FF6B1E]">
                      {designInfo.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-[#8E9199]">
                      {designInfo.summary}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.08] px-3 pt-3.5 pb-1">
                  {isLive && design.liveUrl ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onPreviewDesign({ category, design })}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-white transition-colors hover:text-[#FF6B1E]"
                      >
                        <Maximize2 className="h-3.5 w-3.5 text-[#FF6B1E]" />
                        {t.previewBtn}
                      </button>

                      <div className="flex items-center gap-2">
                        <a
                          href={sectorUrl}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo(sectorUrl);
                          }}
                          className="text-xs font-medium text-white/55 hover:text-white"
                        >
                          {isTr ? 'Detay' : 'Details'}
                        </a>
                        <a
                          href={design.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#FF6B1E] hover:bg-[#FF6B1E] hover:text-white"
                        >
                          {t.visitBtn}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => onOpenQuote(topicLabel)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6B1E] hover:text-white"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {t.upcomingCta}
                      </button>
                      <a
                        href={sectorUrl}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(sectorUrl);
                        }}
                        className="text-xs font-medium text-white/55 hover:text-white"
                      >
                        {isTr ? 'Sektör Sayfası →' : 'Sector Page →'}
                      </a>
                    </>
                  )}
                </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
};
