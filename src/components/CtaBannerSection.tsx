import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BRAND,
  COPY,
  Lang,
  SECTOR_CATEGORIES,
  buildWhatsAppUrl,
} from '../data/realwebData';
import { SparkleStar } from './OrangePillButton';
import { Reveal } from './Reveal';

interface CtaBannerSectionProps {
  lang: Lang;
}

export const CtaBannerSection: React.FC<CtaBannerSectionProps> = ({ lang }) => {
  const t = COPY[lang].ctaBanner;
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [sector, setSector] = useState<string>(
    SECTOR_CATEGORIES[0][lang].sector
  );
  const [note, setNote] = useState('');

  useEffect(() => {
    setSector(SECTOR_CATEGORIES[0][lang].sector);
  }, [lang]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const detail = `${sector} | ${name} (${company || '-'}) — ${note || '-'}`;
    window.open(buildWhatsAppUrl(lang, detail), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0D0D0D] py-24 lg:py-[115px]"
    >
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[34px] border border-white/[0.14] bg-[#151515] p-6 shadow-[0_32px_95px_rgba(0,0,0,0.68)] sm:p-10 lg:p-14">
          {/* Top 1px Bright Glass Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6B1E]/75 to-transparent"
          />

          {/* Glowing Ambient Orange Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 h-[360px] w-[460px] rounded-full opacity-20 blur-[120px]"
            style={{ background: '#FF6B1E' }}
          />

          {/* 6 + 6 Split Inline Fast-Quote Stage */}
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 6 Cols: Authoritative Closing Copy + Trust Badges */}
            <Reveal variant="up" delay={60} duration={760} className="lg:col-span-6">
              <span className="rw-subtitle">
                <SparkleStar />
                {t.eyebrow}
              </span>

              <h2 className="rw-h2">
                {t.titleStart}{' '}
                <span className="text-[#FF6B1E]">{t.titleAccent}</span>
              </h2>

              <p className="mt-5 max-w-[540px] text-[15.5px] leading-[1.82] text-[#9A9CA3]">
                {t.desc}
              </p>

              {/* Trust Badges */}
              <div className="mt-7 space-y-3">
                {t.badges.map((badge) => (
                  <div
                    key={badge}
                    className="flex items-center gap-3 text-sm font-semibold text-white/90"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF6B1E]" />
                    <span>{badge}</span>
                  </div>
                ))}
              </div>

              {/* Subtle Direct Call Alternative */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.09] pt-6">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#0D0D0D] px-5 py-2.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#FF6B1E]" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0D0D0D] px-5 py-2.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#25D366] hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                  <span>{t.whatsappBtn}</span>
                </a>
              </div>
            </Reveal>

            {/* Right 6 Cols: Recessed Inline Fast-Quote Form (Zero Extra Modal Friction) */}
            <Reveal variant="scale" delay={180} duration={800} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#0D0D0D] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {t.formTitle}
                    </h3>
                    <p className="mt-1 text-xs text-white/50">{t.formSub}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    ONLINE
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full rounded-2xl border border-white/12 bg-[#151515] px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none transition-colors focus:border-[#FF6B1E]"
                    />
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t.companyPlaceholder}
                      className="w-full rounded-2xl border border-white/12 bg-[#151515] px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none transition-colors focus:border-[#FF6B1E]"
                    />
                  </div>

                  <select
                    aria-label={lang === 'tr' ? 'Sektör seçin' : 'Choose sector'}
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full rounded-2xl border border-white/12 bg-[#151515] px-4 py-3 text-sm font-medium text-white outline-none transition-colors focus:border-[#FF6B1E]"
                  >
                    {SECTOR_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat[lang].sector}>
                        {cat.index} · {cat[lang].sector} ({cat.designs.length}{' '}
                        {COPY[lang].projects.designsCountSuffix})
                      </option>
                    ))}
                    <option value={t.customOption}>{t.customOption}</option>
                  </select>

                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t.notePlaceholder}
                    className="w-full resize-none rounded-2xl border border-white/12 bg-[#151515] px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none transition-colors focus:border-[#FF6B1E]"
                  />

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FF6B1E] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_32px_rgba(255,107,30,0.3)] transition-all hover:bg-white hover:text-black"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.primaryBtn}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
