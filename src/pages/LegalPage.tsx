import React from 'react';
import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react';
import { BRAND, Lang } from '../data/realwebData';
import { LEGAL_DOCS, LegalDoc } from '../data/pagesData';
import { navigateTo } from '../utils/router';
import { Reveal } from '../components/Reveal';

interface LegalPageProps {
  doc: LegalDoc;
  lang: Lang;
}

export const LegalPage: React.FC<LegalPageProps> = ({ doc, lang }) => {
  const isTr = lang === 'tr';
  const content = doc[lang];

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
            <span>{isTr ? 'Politikalar' : 'Policies'}</span>
            <span>/</span>
            <span className="text-[#FF6B1E]">{content.title}</span>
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

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 4 Cols: Sticky Legal Document Switcher */}
          <aside className="lg:col-span-4">
            <div className="rounded-[26px] border border-white/[0.12] bg-[#151515] p-5 lg:sticky lg:top-28">
              <div className="mb-4 flex items-center gap-2.5 border-b border-white/[0.08] pb-3.5 font-mono text-xs uppercase tracking-wider text-white/60">
                <ShieldCheck className="h-4 w-4 text-[#FF6B1E]" />
                <span>{isTr ? 'Kurumsal Politikalar' : 'Legal & Policies'}</span>
              </div>

              <nav className="space-y-1.5">
                {LEGAL_DOCS.map((item) => {
                  const active = item.slug === doc.slug;
                  return (
                    <a
                      key={item.slug}
                      href={`/${item.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(`/${item.slug}`);
                      }}
                      className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#FF6B1E] text-white'
                          : 'text-white/70 hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <FileText className="h-4 w-4 shrink-0 opacity-80" />
                      <span className="truncate">{item[lang].title}</span>
                    </a>
                  );
                })}
              </nav>

              <div className="mt-6 border-t border-white/[0.08] pt-4 text-xs text-white/60">
                {isTr ? 'Yasal iletişim:' : 'Legal inquiries:'}{' '}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="font-semibold text-[#FF6B1E] hover:underline"
                >
                  {BRAND.email}
                </a>
              </div>
            </div>
          </aside>

          {/* Right 8 Cols: Clean Executive Reading Surface */}
          <Reveal
            variant="up"
            immediate
            delay={90}
            duration={760}
            className="lg:col-span-8"
          >
            <article className="relative overflow-hidden rounded-[30px] border border-white/[0.12] bg-[#151515] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.5)] sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />

            <span className="inline-block rounded-full border border-[#FF6B1E]/35 bg-[#FF6B1E]/10 px-3.5 py-1 font-mono text-[10.5px] font-semibold text-[#FF6B1E]">
              {content.updated}
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {content.title}
            </h1>

            <p className="mt-4 border-b border-white/[0.09] pb-7 text-[15.5px] leading-[1.82] text-[#9A9CA3]">
              {content.intro}
            </p>

            <div className="mt-8 space-y-7">
              {content.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 className="text-lg font-semibold text-white sm:text-xl">
                    {sec.heading}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-[1.85] text-[#9A9CA3]">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
            </article>
          </Reveal>
        </div>
      </div>
    </div>
  );
};
