import React, { useEffect, useState } from 'react';
import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { WorkProcessSection } from './components/WorkProcessSection';
import { FaqSection } from './components/FaqSection';
import { CtaBannerSection } from './components/CtaBannerSection';
import { FooterSection } from './components/FooterSection';
import { ScrollProgressBar } from './components/Reveal';
import { Cursor, Grain, Preloader, SmoothScroll } from './components/Experience';
import { LiveWorkIndex } from './components/LiveWorkIndex';
import { BrandStudio } from './components/BrandStudio';
import { PageTransition, VelocityMarquee } from './components/Motion';
import { LiveLine } from './components/LiveLine';
import {
  PreviewStudioModal,
  QuoteModal,
} from './components/QuoteAndPreviewModals';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { ProjectsCatalogPage } from './pages/ProjectsCatalogPage';
import { SectorLandingPage } from './pages/SectorLandingPage';
import {
  ActiveDesignSelection,
  BRAND,
  Lang,
  SECTOR_CATEGORIES,
  buildWhatsAppUrl,
} from './data/realwebData';
import {
  getCategoryIdBySectorSlug,
  getLegalDocBySlug,
  getPageMeta,
} from './data/pagesData';
import { getCurrentPath } from './utils/router';
import { NotFoundPage } from './pages/NotFoundPage';
import { isKnownRoute, metaFor, ogImageFor } from './seo';

export const App: React.FC<{ initialPath?: string }> = ({ initialPath }) => {
  const [lang, setLang] = useState<Lang>('tr');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [path, setPath] = useState<string>(() => initialPath ?? getCurrentPath());

  useEffect(() => {
    const saved = window.localStorage.getItem('rw-theme');
    if (saved === 'dark' || saved === 'light') {
      setTheme(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('rw-theme', theme);
  }, [theme]);
  const [activeCatIndex, setActiveCatIndex] = useState(0);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteTopic, setQuoteTopic] = useState<string | undefined>(undefined);
  const [activePreview, setActivePreview] =
    useState<ActiveDesignSelection | null>(null);

  useEffect(() => {
    const onPopState = () => setPath(getCurrentPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const meta = isKnownRoute(path) ? getPageMeta(path, lang) : metaFor(path);
    document.title = meta.title;
    const set = (sel: string, attr: string, val: string) => {
      const el = document.head.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };
    const url = window.location.origin + path;
    set('meta[name="description"]', 'content', meta.description);
    set('meta[property="og:title"]', 'content', meta.title);
    set('meta[property="og:description"]', 'content', meta.description);
    set('meta[property="og:url"]', 'content', url);
    set('meta[property="og:image"]', 'content', window.location.origin + ogImageFor(path));
    set('meta[name="twitter:title"]', 'content', meta.title);
    set('meta[name="twitter:description"]', 'content', meta.description);
    set('link[rel="canonical"]', 'href', url);
  }, [path, lang]);

  const openQuote = (topic?: string) => {
    setQuoteTopic(topic);
    setQuoteOpen(true);
  };

  const handleJumpToCategory = (catIdx: number) => {
    setActiveCatIndex(catIdx);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderPage = () => {
    if (path === '/iletisim') {
      return <ContactPage lang={lang} />;
    }

    if (path === '/projeler') {
      return (
        <ProjectsCatalogPage
          lang={lang}
          onPreviewDesign={setActivePreview}
          onOpenQuote={openQuote}
        />
      );
    }

    if (path.startsWith('/sektor/')) {
      const slug = path.replace('/sektor/', '');
      const catId = getCategoryIdBySectorSlug(slug);
      const foundCategory = SECTOR_CATEGORIES.find((c) => c.id === catId);
      if (foundCategory) {
        return (
          <SectorLandingPage
            category={foundCategory}
            lang={lang}
            onPreviewDesign={setActivePreview}
            onOpenQuote={openQuote}
          />
        );
      }
    }

    const legalSlug = path.replace(/^\//, '');
    const legalDoc = getLegalDocBySlug(legalSlug);
    if (legalDoc) {
      return <LegalPage doc={legalDoc} lang={lang} />;
    }

    if (path !== '/') {
      return <NotFoundPage lang={lang} />;
    }

    return (
      <>
        {/* 01 · Hero (#0D0D0D) — Value Proposition + Cinematic Fade-Edge Marquee */}
        <HeroSection
          lang={lang}
          activeCatIndex={activeCatIndex}
          onJumpToCategory={handleJumpToCategory}
          onPreviewDesign={setActivePreview}
        />

        {/* 02 · 7 Sectors × Multi-Design Interactive Studio Stage (#151515) */}
        <ProjectsSection
          lang={lang}
          activeCatIndex={activeCatIndex}
          onSelectCategory={setActiveCatIndex}
          onPreviewDesign={setActivePreview}
          onOpenQuote={openQuote}
        />

        <LiveLine label={lang === 'tr' ? 'Yayındaki işler' : 'Live work'} className="pt-6" />

        {/* Yayındaki işler dizini */}
        <LiveWorkIndex lang={lang} onPreviewDesign={setActivePreview} />

        {/* Ziyaretçinin kendi markasıyla anlık site önizlemesi */}
        <BrandStudio lang={lang} />

        <VelocityMarquee
          words={lang === 'tr' ? ['Etkileyici', 'Mobil öncelikli', 'SEO hazır', 'Hızlı', '3–5 iş günü'] : ['Striking', 'Mobile-first', 'SEO-ready', 'Fast', '3–5 days']}
        />

        <LiveLine label={lang === 'tr' ? 'Hizmetler' : 'Services'} />

        {/* 03 · 3 Flagship Services Bento Grid (#0D0D0D) */}
        <ServicesSection lang={lang} onSelectService={openQuote} />

        {/* 04 · About Us & Traditional vs. RealWeb Comparison (#151515) */}
        <AboutSection lang={lang} />

        {/* 05 · 4-Step Day-by-Day Horizontal Roadmap (#0D0D0D) */}
        <WorkProcessSection lang={lang} />

        <div className="bg-[#0D0D0D] py-10"><LiveLine label={lang === 'tr' ? 'Sorular' : 'Questions'} /></div>

        {/* 06 · 5+7 Sticky FAQ + Direct WhatsApp Bridge (#151515) */}
        <FaqSection lang={lang} />

        {/* 07 · Inline Fast-Quote Conversion Stage (#0D0D0D) */}
        <CtaBannerSection lang={lang} />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#7A7A7A]">
      <Preloader />
      <SmoothScroll />
      <Cursor />
      <Grain />
      <PageTransition />
      <ScrollProgressBar />
      <Header
        lang={lang}
        currentPath={path}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onChangeLang={setLang}
        onOpenQuote={openQuote}
      />

      <main>{renderPage()}</main>

      {/* Executive Footer (#080808) */}
      <FooterSection lang={lang} />

      {/* Interactive Quote Modal */}
      <QuoteModal
        open={quoteOpen}
        lang={lang}
        initialTopic={quoteTopic}
        onClose={() => setQuoteOpen(false)}
      />

      {/* Full-Screen Desktop / Tablet / Mobile Live Demo Studio */}
      <PreviewStudioModal
        selection={activePreview}
        lang={lang}
        onClose={() => setActivePreview(null)}
        onSelectDesign={setActivePreview}
        onOpenQuote={openQuote}
      />

      {/* Right-Edge Floating Glass Dock (WhatsApp · Phone · Instagram) */}
      {!activePreview && !quoteOpen && (
        <aside
          aria-label={lang === 'tr' ? 'Hızlı İletişim' : 'Quick Contact'}
          className="fixed right-3.5 bottom-5 z-40 sm:right-5 sm:bottom-6"
        >
          <div className="flex flex-col items-center gap-1.5 rounded-full border border-white/15 bg-[#121212]/90 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.75)] backdrop-blur-xl">
            {/* 01 · WhatsApp */}
            <a
              href={buildWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="group relative grid h-11 w-11 place-items-center rounded-full bg-[#25D366]/15 text-[#25D366] transition-all duration-300 hover:scale-105 hover:bg-[#25D366] hover:text-white hover:shadow-[0_0_24px_rgba(37,211,102,0.45)]"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1.5 h-2 w-2 animate-pulse rounded-full bg-[#25D366] ring-2 ring-[#121212] group-hover:bg-white"
              />
              <MessageCircle className="h-[19px] w-[19px]" />
              <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full border border-white/12 bg-[#121212]/95 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-xl backdrop-blur-md transition-all duration-200 group-hover:-translate-x-1 group-hover:opacity-100 sm:block">
                WhatsApp
              </span>
            </a>

            {/* 02 · Phone */}
            <a
              href={BRAND.phoneHref}
              aria-label={lang === 'tr' ? 'Hemen Ara' : 'Call Now'}
              className="group relative grid h-11 w-11 place-items-center rounded-full bg-[#FF6B1E]/15 text-[#FF6B1E] transition-all duration-300 hover:scale-105 hover:bg-[#FF6B1E] hover:text-white hover:shadow-[0_0_24px_rgba(255,107,30,0.45)]"
            >
              <Phone className="h-[18px] w-[18px]" />
              <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full border border-white/12 bg-[#121212]/95 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-xl backdrop-blur-md transition-all duration-200 group-hover:-translate-x-1 group-hover:opacity-100 sm:block">
                {lang === 'tr' ? 'Hemen Ara' : 'Call Now'}
              </span>
            </a>

            {/* 03 · Instagram */}
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="group relative grid h-11 w-11 place-items-center rounded-full bg-white/[0.06] text-pink-400 transition-all duration-300 hover:scale-105 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:shadow-[0_0_24px_rgba(236,72,153,0.4)]"
            >
              <Instagram className="h-[18px] w-[18px]" />
              <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full border border-white/12 bg-[#121212]/95 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-xl backdrop-blur-md transition-all duration-200 group-hover:-translate-x-1 group-hover:opacity-100 sm:block">
                Instagram
              </span>
            </a>
          </div>
        </aside>
      )}
    </div>
  );
};

export default App;
