import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Lock,
  Maximize2,
  MessageCircle,
  Monitor,
  MonitorSmartphone,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  ActiveDesignSelection,
  COPY,
  Lang,
  SECTOR_CATEGORIES,
  SectorCategory,
  buildWhatsAppUrl,
  getPrimaryDesign,
} from '../data/realwebData';
import { SECTOR_PAGE_DETAILS, getSectorSlug } from '../data/pagesData';
import { navigateTo } from '../utils/router';
import { LiveThumbFrame } from '../components/LiveThumbFrame';
import { SparkleStar } from '../components/OrangePillButton';
import { Reveal } from '../components/Reveal';

interface SectorLandingPageProps {
  category: SectorCategory;
  lang: Lang;
  onPreviewDesign: (selection: ActiveDesignSelection) => void;
  onOpenQuote: (topic?: string) => void;
}

type StageMode = 'dual' | 'desktop' | 'mobile';

export const SectorLandingPage: React.FC<SectorLandingPageProps> = ({
  category,
  lang,
  onPreviewDesign,
  onOpenQuote,
}) => {
  const isTr = lang === 'tr';
  const t = COPY[lang].projects;
  const pageDetail = SECTOR_PAGE_DETAILS[category.id]?.[lang];

  const [designIdx, setDesignIdx] = useState(0);
  const [mode, setMode] = useState<StageMode>('dual');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    const firstLive = category.designs.findIndex((d) => Boolean(d.liveUrl));
    setDesignIdx(firstLive >= 0 ? firstLive : 0);
  }, [category.id]);

  const activeDesign =
    category.designs[designIdx] || getPrimaryDesign(category);
  const catInfo = category[lang];
  const designInfo = activeDesign[lang];
  const isLive = Boolean(activeDesign.liveUrl);

  const quoteTopic = `${catInfo.sector} — ${t.designLabel} ${activeDesign.variant} (${designInfo.styleLabel})`;
  const displayUrl = activeDesign.liveUrl
    ? activeDesign.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `realweb.studio/${category.id}/tasarim-${activeDesign.variant}`;

  const primaryLiveIdx = category.designs.findIndex((d) => Boolean(d.liveUrl));

  const handleSectorQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const detail = `${quoteTopic} | ${name} (${company || '-'}) — ${note || '-'}`;
    window.open(buildWhatsAppUrl(lang, detail), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] pt-28 pb-24 lg:pt-36 lg:pb-28">
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-white/60">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className="hover:text-[#FF6B1E]"
            >
              {isTr ? 'Anasayfa' : 'Home'}
            </a>
            <span>/</span>
            <a
              href="/projeler"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/projeler');
              }}
              className="hover:text-[#FF6B1E]"
            >
              {isTr ? 'Tüm Tasarımlar' : 'All Designs'}
            </a>
            <span>/</span>
            <span className="text-[#FF6B1E]">{catInfo.sector}</span>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('/projeler')}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#151515] px-4 py-2 text-xs font-semibold text-white/80 transition-colors hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isTr ? 'Tüm Sektörler' : 'All Sectors'}
          </button>
        </div>

        {/* Sector Hero Heading */}
        <Reveal variant="blur" immediate delay={40} duration={760}>
          <div className="mb-10 max-w-[880px]">
          <span className="rw-subtitle">
            <SparkleStar />
            {category.index} · {catInfo.sector} · {category.designs.length}{' '}
            {t.designsCountSuffix}
          </span>

          <h1 className="text-[clamp(32px,4.6vw,58px)] font-bold leading-[1.09] tracking-tight text-white">
            {pageDetail ? pageDetail.heroTitle : catInfo.sector}{' '}
            <span className="text-[#FF6B1E]">
              {pageDetail ? pageDetail.heroAccent : ''}
            </span>
          </h1>

          {pageDetail && (
            <p className="mt-4 max-w-[700px] text-[16px] leading-[1.82] text-[#9A9CA3]">
              {pageDetail.heroSub}
            </p>
          )}
          </div>
        </Reveal>

        {/* Dedicated Sector Interactive Studio Stage */}
        <Reveal variant="scale" immediate delay={160} duration={820}>
          <div className="group/stage relative overflow-hidden rounded-[32px] border border-white/[0.14] bg-[#151515] p-3.5 shadow-[0_32px_95px_rgba(0,0,0,0.7)] sm:p-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6B1E]/75 to-transparent"
          />

          {/* Design Variant Switcher Tabs */}
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0D0D0D] p-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {category.designs.map((design, idx) => {
                const selected = idx === designIdx;
                const designLive = Boolean(design.liveUrl);
                return (
                  <button
                    key={design.id}
                    type="button"
                    onClick={() => setDesignIdx(idx)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                      selected
                        ? 'bg-[#FF6B1E] text-white shadow-[0_6px_18px_rgba(255,107,30,0.35)]'
                        : 'text-white/65 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        designLive
                          ? selected
                            ? 'bg-white'
                            : 'bg-emerald-400'
                          : selected
                          ? 'bg-white/75'
                          : 'bg-amber-400/75'
                      }`}
                    />
                    <span className="font-mono text-[10.5px]">
                      {t.designLabel} {design.variant}
                    </span>
                    <span className="opacity-50">·</span>
                    <span>{design[lang].styleLabel}</span>
                    {!designLive && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] uppercase ${
                          selected
                            ? 'bg-black/25 text-white'
                            : 'bg-white/10 text-white/55'
                        }`}
                      >
                        {isTr ? 'Yakında' : 'Soon'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {isLive && activeDesign.liveUrl && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onPreviewDesign({ category, design: activeDesign })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B1E] px-4 py-2 text-xs font-bold text-white hover:bg-white hover:text-black"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  {t.previewBtn}
                </button>
                <a
                  href={activeDesign.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#151515] px-4 py-2 text-xs font-semibold text-white/85 hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
                >
                  {t.visitBtn}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Framed macOS Browser Window */}
          <div className="overflow-hidden rounded-[22px] border border-white/[0.12] bg-[#0D0D0D]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#1A1A1A] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20 group-hover/stage:bg-[#FF5F56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20 group-hover/stage:bg-[#FFBD2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20 group-hover/stage:bg-[#27C93F]" />
              </div>

              <div className="flex min-w-0 flex-1 max-w-[380px] items-center justify-between gap-2 rounded-full border border-white/[0.08] bg-[#0D0D0D] px-3.5 py-1 font-mono text-[11px] text-white/65">
                <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                  {isLive ? (
                    <Lock className="h-3 w-3 shrink-0 text-white/60" />
                  ) : (
                    <Clock className="h-3 w-3 shrink-0 text-amber-400" />
                  )}
                  <span className="truncate">{displayUrl}</span>
                </span>
                <span
                  className={`shrink-0 text-[9.5px] font-bold tracking-wider ${
                    isLive ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {isLive ? t.liveBadge : t.upcomingBadge}
                </span>
              </div>

              <div className="inline-flex items-center rounded-full border border-white/10 bg-[#0D0D0D] p-0.5">
                <button
                  type="button"
                  onClick={() => setMode('dual')}
                  className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold sm:inline-flex ${
                    mode === 'dual'
                      ? 'bg-[#FF6B1E] text-white'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  <MonitorSmartphone className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">{t.dualMode}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('desktop')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    mode === 'desktop'
                      ? 'bg-[#FF6B1E] text-white'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setMode('mobile')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    mode === 'mobile'
                      ? 'bg-[#FF6B1E] text-white'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {isLive && activeDesign.liveUrl ? (
              <div
                role="button"
                tabIndex={0}
                onClick={() =>
                  onPreviewDesign({ category, design: activeDesign })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onPreviewDesign({ category, design: activeDesign });
                  }
                }}
                className="relative aspect-[16/9.5] w-full cursor-pointer overflow-hidden bg-[#0E0E0E]"
              >
                {mode === 'mobile' ? (
                  <div
                    className="flex h-full w-full items-center justify-center p-6"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 35%, rgba(255,107,30,0.22), #0D0D0D 68%)',
                    }}
                  >
                    <div className="relative h-full max-h-[480px] aspect-[9/19] overflow-hidden rounded-[32px] border-[6px] border-[#2B2B2B] bg-[#0A0A0A] shadow-2xl">
                      <LiveThumbFrame
                        liveUrl={activeDesign.liveUrl}
                        title={designInfo.title}
                        indexLabel={`${category.index} · ${activeDesign.variant}`}
                        eager
                        virtualWidth={390}
                        virtualHeight={844}
                        className="h-full w-full"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <LiveThumbFrame
                      liveUrl={activeDesign.liveUrl}
                      title={designInfo.title}
                      indexLabel={`${category.index} · ${activeDesign.variant}`}
                      eager
                      virtualWidth={1280}
                      virtualHeight={820}
                      className="h-full w-full"
                    />
                    {mode === 'dual' && (
                      <div className="pointer-events-none absolute right-5 bottom-5 z-20 hidden aspect-[9/19] w-[170px] overflow-hidden rounded-[26px] border-[4px] border-[#2A2A2A] bg-[#0A0A0A] shadow-[0_26px_65px_rgba(0,0,0,0.92)] sm:block lg:w-[195px]">
                        <LiveThumbFrame
                          liveUrl={activeDesign.liveUrl}
                          title={designInfo.title}
                          indexLabel={`${category.index} · ${activeDesign.variant}`}
                          eager
                          virtualWidth={390}
                          virtualHeight={844}
                          className="h-full w-full"
                        />
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <div
                className="flex aspect-[16/9.5] w-full flex-col items-center justify-center p-8 text-center"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 25%, rgba(255,107,30,0.18), #0E0E0E 70%)',
                }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B1E]/40 bg-[#FF6B1E]/15 px-4 py-1.5 font-mono text-xs font-semibold text-[#FF6B1E]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t.designLabel} {activeDesign.variant} · {designInfo.styleLabel}
                </span>
                <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                  {designInfo.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#9A9CA3]">
                  {designInfo.summary}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenQuote(quoteTopic)}
                    className="rounded-full bg-[#FF6B1E] px-5 py-2.5 text-xs font-bold text-white hover:bg-white hover:text-black"
                  >
                    {t.upcomingCta}
                  </button>
                  {primaryLiveIdx >= 0 && (
                    <button
                      type="button"
                      onClick={() => setDesignIdx(primaryLiveIdx)}
                      className="rounded-full border border-white/15 bg-black/60 px-5 py-2.5 text-xs font-semibold text-white/85 hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
                    >
                      {t.backToLiveBtn}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
          </div>
        </Reveal>

        {/* 6 Sector-Specific Capabilities Grid */}
        {pageDetail && (
          <section className="mt-20">
            <Reveal variant="up" duration={740}>
              <div className="mb-10 max-w-[700px]">
                <span className="rw-subtitle">
                  <SparkleStar />
                  {isTr ? 'Sektöre Özel Özellikler' : 'Tailored Sector Capabilities'}
                </span>
                <h2 className="rw-h2">
                  {catInfo.sector}{' '}
                  <span className="text-[#FF6B1E]">
                    {isTr ? 'İçin Neler Sunuyoruz?' : 'Included Features'}
                  </span>
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {pageDetail.highlights.map((hl, i) => (
                <Reveal
                  key={hl.title}
                  variant="up"
                  delay={(i % 3) * 90}
                  duration={720}
                >
                  <div className="relative h-full overflow-hidden rounded-[24px] border border-white/[0.11] bg-[#151515] p-6 transition-colors hover:border-[#FF6B1E]/50">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    />
                    <div className="mb-4 flex items-center justify-between">
                      <CheckCircle2 className="h-5 w-5 text-[#FF6B1E]" />
                      <span className="font-mono text-xs font-bold text-white/30">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white">
                      {hl.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9A9CA3]">
                      {hl.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* Sector-Locked Inline Fast Quote Card */}
        <Reveal variant="scale" delay={80} duration={780}>
          <section className="mt-20">
          <div className="relative overflow-hidden rounded-[30px] border border-[#FF6B1E]/35 bg-[#151515] p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="rw-subtitle">
                  <SparkleStar />
                  {isTr ? '3–5 İş Gününde Teslim' : 'Turnkey in 3–5 Days'}
                </span>
                <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
                  {catInfo.sector}{' '}
                  <span className="text-[#FF6B1E]">
                    {isTr
                      ? 'Sitenizi Hemen Başlatalım'
                      : 'Website Ready to Launch'}
                  </span>
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#9A9CA3]">
                  {isTr
                    ? `Seçili tasarım (${t.designLabel} ${activeDesign.variant} · ${designInfo.styleLabel}) logonuz, renkleriniz ve içeriklerinizle markanıza özel uyarlanır.`
                    : `Your selected concept (${t.designLabel} ${activeDesign.variant} · ${designInfo.styleLabel}) is tailored to your brand identity and domain.`}
                </p>
              </div>

              <form
                onSubmit={handleSectorQuote}
                className="space-y-3.5 rounded-[24px] border border-white/10 bg-[#0D0D0D] p-6 lg:col-span-6"
              >
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isTr ? 'Adınız Soyadınız' : 'Your Name'}
                    className="w-full rounded-2xl border border-white/12 bg-[#151515] px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none focus:border-[#FF6B1E]"
                  />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={isTr ? 'Kurum / Marka Adı' : 'Brand / Clinic'}
                    className="w-full rounded-2xl border border-white/12 bg-[#151515] px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none focus:border-[#FF6B1E]"
                  />
                </div>

                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={
                    isTr
                      ? 'Kısa notunuz veya istediğiniz ek özellikler...'
                      : 'Brief note or custom requirements...'
                  }
                  className="w-full resize-none rounded-2xl border border-white/12 bg-[#151515] px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none focus:border-[#FF6B1E]"
                />

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B1E] px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white hover:text-black"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {isTr
                      ? `${catInfo.shortLabel} İçin WhatsApp Teklifi Al`
                      : `Get ${catInfo.shortLabel} Quote on WhatsApp`}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
          </section>
        </Reveal>

        {/* Quick Switcher to Other 6 Sectors */}
        <section className="mt-16 border-t border-white/[0.09] pt-10">
          <p className="mb-4 font-mono text-xs uppercase tracking-wider text-white/60">
            {isTr ? 'Diğer Sektör Sayfalarımız' : 'Explore Other Sectors'}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {SECTOR_CATEGORIES.filter((c) => c.id !== category.id).map((c) => {
              const url = `/sektor/${getSectorSlug(c.id)}`;
              return (
                <a
                  key={c.id}
                  href={url}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(url);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#151515] px-4 py-2 text-xs font-semibold text-white/80 transition-colors hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
                >
                  <span className="font-mono text-[10px] text-[#FF6B1E]">
                    {c.index}
                  </span>
                  <span>{c[lang].sector}</span>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
