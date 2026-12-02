import React, { useEffect, useState } from 'react';
import { ChevronDown, Mail, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import {
  BRAND,
  COPY,
  Lang,
  SECTOR_CATEGORIES,
  TOTAL_DESIGNS,
} from '../data/realwebData';
import { getSectorSlug } from '../data/pagesData';
import { navigateTo } from '../utils/router';
import { OrangePillButton } from './OrangePillButton';

interface HeaderProps {
  lang: Lang;
  currentPath: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onChangeLang: (lang: Lang) => void;
  onOpenQuote: (topic?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  currentPath,
  theme,
  onToggleTheme,
  onChangeLang,
  onOpenQuote,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [corpOpen, setCorpOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = COPY[lang].nav;
  const isProjectsActive =
    currentPath === '/projeler' || currentPath.startsWith('/sektor/');
  const isContactActive = currentPath === '/iletisim';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const go = (to: string) => {
    setProjectsOpen(false);
    setCorpOpen(false);
    setMobileOpen(false);
    navigateTo(to);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || currentPath !== '/'
            ? 'h-[78px] border-b border-white/10 bg-[#0D0D0D]/92 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
            : 'h-[96px] border-b border-white/[0.06] bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              go('/');
            }}
            className="group flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF6B1E] text-white shadow-[0_6px_22px_rgba(255,107,30,0.4)] transition-transform duration-300 group-hover:rotate-6">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 18L10 6L15 14L20 6" />
                <circle cx="20" cy="18" r="2" fill="currentColor" />
              </svg>
            </span>
            <div className="leading-none">
              <span className="block font-display text-[19px] font-extrabold tracking-tight text-white">
                {BRAND.name}
                <span className="text-[#FF6B1E]">.</span>
              </span>
              <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/60">
                {BRAND.suffix}
              </span>
            </div>
          </a>

          {/* Desktop Navigation (Synced with Multi-Page Architecture) */}
          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Main navigation"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                go('/');
              }}
              className={`text-[15px] font-medium transition-colors hover:text-[#FF6B1E] ${
                currentPath === '/' ? 'text-white' : 'text-white/80'
              }`}
            >
              {t.home}
            </a>

            {/* Projects & 7 Sector Landing Pages Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProjectsOpen(true)}
              onMouseLeave={() => setProjectsOpen(false)}
            >
              <a
                href="/projeler"
                onClick={(e) => {
                  e.preventDefault();
                  go('/projeler');
                }}
                className={`inline-flex items-center gap-1 py-2 text-[15px] font-medium transition-colors hover:text-[#FF6B1E] ${
                  isProjectsActive ? 'text-[#FF6B1E]' : 'text-white/85'
                }`}
              >
                {t.references}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    projectsOpen ? 'rotate-180 text-[#FF6B1E]' : ''
                  }`}
                />
              </a>

              {projectsOpen && (
                <div className="absolute left-0 top-full w-64 rounded-2xl border border-white/15 bg-[#151515] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.72)]">
                  <a
                    href="/projeler"
                    onClick={(e) => {
                      e.preventDefault();
                      go('/projeler');
                    }}
                    className="mb-1 flex items-center justify-between rounded-xl bg-[#FF6B1E]/12 px-3.5 py-2.5 text-xs font-bold text-[#FF6B1E] transition-colors hover:bg-[#FF6B1E] hover:text-white"
                  >
                    <span>
                      {lang === 'tr' ? 'Tüm Tasarımlar' : 'All Designs Catalog'}
                    </span>
                    <span className="font-mono text-[10px]">
                      {TOTAL_DESIGNS}
                    </span>
                  </a>

                  <div className="my-1.5 border-t border-white/[0.08]" />

                  {SECTOR_CATEGORIES.map((cat) => {
                    const url = `/sektor/${getSectorSlug(cat.id)}`;
                    return (
                      <a
                        key={cat.id}
                        href={url}
                        onClick={(e) => {
                          e.preventDefault();
                          go(url);
                        }}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                          currentPath === url
                            ? 'bg-white/[0.08] text-[#FF6B1E]'
                            : 'text-white/80 hover:bg-white/[0.05] hover:text-[#FF6B1E]'
                        }`}
                      >
                        <span>
                          <span className="mr-2 font-mono text-[10px] text-[#FF6B1E]/75">
                            {cat.index}
                          </span>
                          {cat[lang].shortLabel}
                        </span>
                        <span className="font-mono text-[10px] text-white/60">
                          ({cat.designs.length})
                        </span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault();
                go('/#services');
              }}
              className="text-[15px] font-medium text-white/85 transition-colors hover:text-[#FF6B1E]"
            >
              {t.services}
            </a>

            {/* Corporate Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCorpOpen(true)}
              onMouseLeave={() => setCorpOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCorpOpen((v) => !v)}
                className="inline-flex items-center gap-1 py-2 text-[15px] font-medium text-white/85 transition-colors hover:text-[#FF6B1E]"
              >
                {t.corporate}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    corpOpen ? 'rotate-180 text-[#FF6B1E]' : ''
                  }`}
                />
              </button>

              {corpOpen && (
                <div className="absolute left-0 top-full w-56 rounded-2xl border border-white/15 bg-[#151515] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                  <a
                    href="/#about"
                    onClick={(e) => {
                      e.preventDefault();
                      go('/#about');
                    }}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-[#FF6B1E]/15 hover:text-[#FF6B1E]"
                  >
                    {t.about}
                  </a>
                  <a
                    href="/#process"
                    onClick={(e) => {
                      e.preventDefault();
                      go('/#process');
                    }}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-[#FF6B1E]/15 hover:text-[#FF6B1E]"
                  >
                    {COPY[lang].process.eyebrow}
                  </a>
                  <a
                    href="/#faq"
                    onClick={(e) => {
                      e.preventDefault();
                      go('/#faq');
                    }}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-[#FF6B1E]/15 hover:text-[#FF6B1E]"
                  >
                    {COPY[lang].faq.eyebrow}
                  </a>
                </div>
              )}
            </div>

            <a
              href="/iletisim"
              onClick={(e) => {
                e.preventDefault();
                go('/iletisim');
              }}
              className={`text-[15px] font-medium transition-colors hover:text-[#FF6B1E] ${
                isContactActive ? 'text-[#FF6B1E]' : 'text-white/85'
              }`}
            >
              {t.contact}
            </a>
          </nav>

          {/* Right: Minimal Phone Icon + TR | EN Switcher + Sliding Orange Quote Button */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={BRAND.phoneHref}
              title={BRAND.phoneDisplay}
              aria-label={
                lang === 'tr'
                  ? `Hemen Ara: ${BRAND.phoneDisplay}`
                  : `Call Now: ${BRAND.phoneDisplay}`
              }
              className="group grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-[#151515] text-white/80 transition-all duration-300 hover:border-[#FF6B1E] hover:bg-[#FF6B1E] hover:text-white hover:shadow-[0_0_20px_rgba(255,107,30,0.4)]"
            >
              <Phone className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
            </a>

            <div
              className="inline-flex items-center rounded-full border border-white/15 bg-[#151515] p-1 font-mono text-[11px] font-semibold"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => onChangeLang('tr')}
                className={`rounded-full px-3 py-1 transition-colors ${
                  lang === 'tr'
                    ? 'bg-[#FF6B1E] text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`rounded-full px-3 py-1 transition-colors ${
                  lang === 'en'
                    ? 'bg-[#FF6B1E] text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={lang === 'tr' ? 'Açık / Koyu tema' : 'Toggle theme'}
              title={theme === 'light' ? 'Koyu mod' : 'Açık mod'}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-[#151515] text-white/85 transition-colors hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <OrangePillButton onClick={() => onOpenQuote()}>
              {t.quote}
            </OrangePillButton>
          </div>

          {/* Mobile Trigger + Quick Phone Icon */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={BRAND.phoneHref}
              aria-label={BRAND.phoneDisplay}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-[#151515] text-[#FF6B1E] transition-colors hover:border-[#FF6B1E] hover:bg-[#FF6B1E] hover:text-white"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={lang === 'tr' ? 'Açık / Koyu tema' : 'Toggle theme'}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-[#151515] text-white"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => onChangeLang(lang === 'en' ? 'tr' : 'en')}
              className="rounded-full border border-white/15 bg-[#151515] px-3 py-1.5 font-mono text-xs font-bold text-white"
            >
              {lang === 'en' ? 'TR' : 'EN'}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#151515] text-white"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Offcanvas Sidebar */}
      <div
        className={`fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setMobileOpen(false)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`ml-auto flex h-full w-full max-w-[340px] flex-col justify-between overflow-y-auto border-l border-white/10 bg-[#0D0D0D] p-7 text-white transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <span className="font-display text-xl font-extrabold">
                {BRAND.name}
                <span className="text-[#FF6B1E]">.</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-5 flex flex-col divide-y divide-white/10">
              {[
                [t.home, '/'],
                [t.references, '/projeler'],
                [t.services, '/#services'],
                [t.about, '/#about'],
                [COPY[lang].process.eyebrow, '/#process'],
                [COPY[lang].faq.eyebrow, '/#faq'],
                [t.contact, '/iletisim'],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(href);
                  }}
                  className="py-3.5 text-base font-medium text-white/90 transition-colors hover:text-[#FF6B1E]"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-3 text-sm text-white/80 hover:text-[#FF6B1E]"
            >
              <Phone className="h-4 w-4 text-[#FF6B1E]" />
              {BRAND.phoneDisplay}
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="flex items-center gap-3 text-sm text-white/80 hover:text-[#FF6B1E]"
            >
              <Mail className="h-4 w-4 text-[#FF6B1E]" />
              {BRAND.email}
            </a>
            <OrangePillButton
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="w-full"
            >
              {t.quote}
            </OrangePillButton>
          </div>
        </div>
      </div>
    </>
  );
};
