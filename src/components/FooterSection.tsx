import React, { useEffect, useState } from 'react';
import { Clock, Instagram, MessageCircle, Phone } from 'lucide-react';
import {
  BRAND,
  COPY,
  Lang,
  SECTOR_CATEGORIES,
  buildWhatsAppUrl,
} from '../data/realwebData';
import { LEGAL_DOCS, getSectorSlug } from '../data/pagesData';
import { navigateTo } from '../utils/router';

interface FooterSectionProps {
  lang: Lang;
}

const IstanbulClock: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const f = () =>
      setTime(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' }));
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#25D366]" />
      {lang === 'tr' ? 'İstanbul' : 'Istanbul'} · <span className="tabular-nums text-white/80">{time}</span>
    </span>
  );
};

export const FooterSection: React.FC<FooterSectionProps> = ({ lang }) => {
  const t = COPY[lang].footer;
  const nav = COPY[lang].nav;

  const go = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    navigateTo(to);
  };

  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-white/10 bg-[#080808] pt-20 pb-10 text-white"
    >
      {/* Glowing Ambient Orange Footer Circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] h-[420px] w-[420px] rounded-full opacity-20 blur-[120px]"
        style={{ background: '#FF6B1E' }}
      />

      <div className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* Top Footer Row: Brand Logo + Direct Email & Phone */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/12 pb-12 lg:flex-row lg:items-center">
          <a
            href="/"
            onClick={(e) => go(e, '/')}
            className="flex items-center gap-3.5"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF6B1E] text-white shadow-[0_8px_24px_rgba(255,107,30,0.4)]">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 18L10 6L15 14L20 6" />
                <circle cx="20" cy="18" r="2" fill="currentColor" />
              </svg>
            </span>
            <div>
              <span className="block font-display text-2xl font-extrabold tracking-tight text-white">
                {BRAND.name}
                <span className="text-[#FF6B1E]">.</span>
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/60">
                {BRAND.suffix}
              </span>
            </div>
          </a>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-10">
            <a
              href={`mailto:${BRAND.email}`}
              className="text-xl font-semibold text-white transition-colors hover:text-[#FF6B1E] sm:text-2xl"
            >
              {BRAND.email}
            </a>
            <a
              href={BRAND.phoneHref}
              className="text-xl font-semibold text-[#FF6B1E] transition-colors hover:text-white sm:text-2xl"
            >
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Middle Footer Grid: Executive Summary + Active Channels + 3 Real-Routed Columns */}
        <div className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12">
          {/* Col 1 (4 cols): Brand Summary + Working Hours + Real Channel Icons */}
          <div className="lg:col-span-4">
            <h2 className="text-[38px] font-bold leading-[1.08] tracking-tight text-white sm:text-[44px]">
              <span className="block">{t.talkTop}</span>
              <span className="block text-[#FF6B1E]">{t.talkBottom}</span>
            </h2>

            <p className="mt-4 max-w-sm text-[14.5px] leading-[1.75] text-[#8E9199]">
              {t.talkDesc}
            </p>

            {/* Working Hours Badge */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#121212] px-3.5 py-1.5 font-mono text-[11px] text-white/70">
              <Clock className="h-3.5 w-3.5 text-[#FF6B1E]" />
              <span>{t.hoursLabel}</span>
            </div>

            {/* Active Direct Channel Icon Pills */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={buildWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-[#141414] text-[#25D366] transition-all hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={BRAND.phoneHref}
                aria-label={BRAND.phoneDisplay}
                title={BRAND.phoneDisplay}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-[#141414] text-[#FF6B1E] transition-all hover:-translate-y-0.5 hover:border-[#FF6B1E] hover:bg-[#FF6B1E] hover:text-white"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram (${BRAND.instagramHandle})`}
                title={`Instagram (${BRAND.instagramHandle})`}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-[#141414] text-pink-400 transition-all hover:-translate-y-0.5 hover:border-pink-500 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2 (2 cols): Page Flow */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="mb-5 text-[17px] font-semibold text-white">
              {t.quickLink}
            </h3>
            <ul className="space-y-2.5 text-[14.5px] text-[#8E9199]">
              <li>
                <a
                  href="/"
                  onClick={(e) => go(e, '/')}
                  className="hover:text-[#FF6B1E]"
                >
                  {nav.home}
                </a>
              </li>
              <li>
                <a
                  href="/projeler"
                  onClick={(e) => go(e, '/projeler')}
                  className="hover:text-[#FF6B1E]"
                >
                  {nav.references}
                </a>
              </li>
              <li>
                <a
                  href="/#services"
                  onClick={(e) => go(e, '/#services')}
                  className="hover:text-[#FF6B1E]"
                >
                  {nav.services}
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => go(e, '/#about')}
                  className="hover:text-[#FF6B1E]"
                >
                  {nav.about}
                </a>
              </li>
              <li>
                <a
                  href="/#process"
                  onClick={(e) => go(e, '/#process')}
                  className="hover:text-[#FF6B1E]"
                >
                  {COPY[lang].process.eyebrow}
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => go(e, '/#faq')}
                  className="hover:text-[#FF6B1E]"
                >
                  {COPY[lang].faq.eyebrow}
                </a>
              </li>
              <li>
                <a
                  href="/iletisim"
                  onClick={(e) => go(e, '/iletisim')}
                  className="hover:text-[#FF6B1E]"
                >
                  {nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 (3 cols): Real Legal Policy Pages */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-[17px] font-semibold text-white">
              {t.policies}
            </h3>
            <ul className="space-y-3 text-[14.5px] text-[#8E9199]">
              {LEGAL_DOCS.map((doc) => (
                <li key={doc.slug}>
                  <a
                    href={`/${doc.slug}`}
                    onClick={(e) => go(e, `/${doc.slug}`)}
                    className="transition-colors hover:text-[#FF6B1E]"
                  >
                    {doc[lang].title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 (2 cols): 7 Dedicated Sector SEO Landing Pages */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-[17px] font-semibold text-white">
              {t.solutions}
            </h3>
            <ul className="space-y-2.5 text-[14.5px] text-[#8E9199]">
              {SECTOR_CATEGORIES.map((cat) => {
                const url = `/sektor/${getSectorSlug(cat.id)}`;
                return (
                  <li key={cat.id}>
                    <a
                      href={url}
                      onClick={(e) => go(e, url)}
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#FF6B1E]"
                    >
                      <span>{cat[lang].shortLabel}</span>
                      <span className="font-mono text-[11px] text-white/60">
                        ({cat.designs.length})
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Dev marka yazısı */}
        <div className="relative mb-8 mt-4 select-none" aria-hidden="true">
          <div className="mb-4 flex items-center justify-between">
            <IstanbulClock lang={lang} />
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 sm:inline">
              {lang === 'tr' ? 'Kurumsal web tasarım ajansı' : 'Corporate web design studio'}
            </span>
          </div>
          <p className="rw-wordmark font-display font-extrabold leading-[0.8] tracking-[-0.05em]">
            RealWeb<span className="text-[#FF6B1E]">.</span>
          </p>
        </div>

        {/* Bottom Copyright & Real Active Channels Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-[13.5px] text-[#8E9199] sm:flex-row">
          <p>{t.copyright}</p>
          <div className="flex items-center gap-6 font-medium">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF6B1E]"
            >
              Instagram
            </a>
            <a
              href={buildWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#25D366]"
            >
              WhatsApp
            </a>
            <a href={BRAND.phoneHref} className="hover:text-[#FF6B1E]">
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
