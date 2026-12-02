import React from 'react';
import { ArrowRight, LayoutGrid } from 'lucide-react';
import { Lang } from '../data/realwebData';
import { navigateTo } from '../utils/router';

export const NotFoundPage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const tr = lang === 'tr';
  return (
    <section className="relative flex min-h-[86vh] items-center overflow-hidden px-5 pt-32 pb-20 sm:px-8 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-[#FF6B1E]/15 blur-[140px]"
      />
      <div className="relative mx-auto w-full max-w-[1100px]">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#FF6B1E]">404</p>
        <h1 className="mt-6 font-display text-[clamp(56px,13vw,180px)] font-extrabold leading-[0.88] tracking-tight text-white">
          {tr ? 'Bu sayfa' : 'This page'}
          <br />
          <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.35)]">
            {tr ? 'yayında değil.' : 'is not live.'}
          </span>
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed">
          {tr
            ? 'Bağlantı değişmiş ya da sayfa kaldırılmış olabilir. Ana sayfadan ya da tasarım kataloğundan devam edebilirsiniz.'
            : 'The link may have changed or the page was removed. Continue from the homepage or the design catalog.'}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF6B1E] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#ff7f3d]"
          >
            {tr ? 'Ana sayfaya dön' : 'Back to home'} <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="/projeler"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/projeler');
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#FF6B1E]"
          >
            <LayoutGrid className="h-4 w-4" /> {tr ? 'Tüm tasarımlar' : 'All designs'}
          </a>
        </div>
      </div>
    </section>
  );
};
