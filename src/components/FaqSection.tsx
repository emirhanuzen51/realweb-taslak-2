import React, { useState } from 'react';
import { ArrowUpRight, MessageCircle, Minus, Plus } from 'lucide-react';
import { COPY, Lang, buildWhatsAppUrl } from '../data/realwebData';
import { SparkleStar } from './OrangePillButton';
import { Reveal } from './Reveal';

interface FaqSectionProps {
  lang: Lang;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ lang }) => {
  const t = COPY[lang].faq;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden border-y border-white/10 bg-[#151515] py-24 lg:py-[120px]"
    >
      <div className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* 5 + 7 Sticky Split FAQ Architecture (Zero Column Height Jumping) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 5 Cols: Sticky Heading + Direct WhatsApp Support Card */}
          <Reveal variant="up" duration={760} className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="rw-subtitle">
                <SparkleStar />
                {t.eyebrow}
              </span>
              <h2 className="rw-h2">
                {t.titleStart} <br />
                <span className="text-[#FF6B1E]">{t.titleAccent}</span>
              </h2>
              <p className="mt-4 max-w-md text-[15.5px] leading-[1.8] text-[#9A9CA3]">
                {t.sub}
              </p>

              {/* Direct WhatsApp Bridge Card */}
              <div className="relative mt-8 overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#0D0D0D] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  {t.supportBadge}
                </div>

                <h3 className="mt-4 text-lg font-semibold text-white">
                  {t.supportTitle}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#8E9199]">
                  {t.supportDesc}
                </p>

                <a
                  href={buildWhatsAppUrl(
                    lang,
                    lang === 'tr' ? 'S.S.S. / Genel Bilgi' : 'FAQ / General Inquiry'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#151515] px-5 py-2.5 text-xs font-bold text-white transition-all hover:border-[#25D366] hover:bg-[#25D366]/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>{t.supportCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/60" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right 7 Cols: Clean Single-Column Numbered Accordion */}
          <div className="space-y-3.5 lg:col-span-7">
            {t.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              const num = `0${idx + 1}`;
              return (
                <Reveal
                  key={item.q}
                  variant="up"
                  delay={idx * 65}
                  duration={700}
                >
                  <div
                    className={`relative overflow-hidden rounded-[22px] border bg-[#0D0D0D] transition-all duration-300 ${
                      isOpen
                        ? 'border-[#FF6B1E]/60 shadow-[0_18px_45px_rgba(0,0,0,0.45)]'
                        : 'border-white/[0.1] hover:border-white/25'
                    }`}
                  >
                  {/* Active Left Orange Bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-4 bottom-4 left-0 w-[3px] rounded-r-full bg-[#FF6B1E] transition-all duration-300 ${
                      isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
                    }`}
                  />

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7 sm:py-6"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-0.5 font-mono text-xs font-bold transition-colors ${
                          isOpen ? 'text-[#FF6B1E]' : 'text-white/60'
                        }`}
                      >
                        {num}
                      </span>
                      <h4 className="text-[16.5px] font-semibold leading-snug text-white sm:text-[17.5px]">
                        {item.q}
                      </h4>
                    </div>

                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#FF6B1E] bg-[#FF6B1E] text-white'
                          : 'border-white/15 bg-[#151515] text-white/75'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 sm:px-7">
                      <div className="border-t border-white/[0.08] pt-4 pl-8 text-[15px] leading-[1.82] text-[#9A9CA3]">
                        {item.a}
                      </div>
                    </div>
                  )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
