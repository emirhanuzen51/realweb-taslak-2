import React from 'react';
import {
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  Rocket,
  Sliders,
} from 'lucide-react';
import { COPY, Lang } from '../data/realwebData';
import { SparkleStar } from './OrangePillButton';
import { Reveal } from './Reveal';

interface WorkProcessSectionProps {
  lang: Lang;
}

const STEP_ICONS = [Compass, Sliders, Eye, Rocket];

export const WorkProcessSection: React.FC<WorkProcessSectionProps> = ({
  lang,
}) => {
  const t = COPY[lang].process;

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#0D0D0D] py-24 lg:py-[120px]"
    >
      {/* Subtle Centered Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-[130px]"
        style={{ background: '#FF6B1E' }}
      />

      <div className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* Top Split Header + Total Timeline Summary Pill */}
        <Reveal variant="up" duration={760}>
          <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[740px]">
            <span className="rw-subtitle">
              <SparkleStar />
              {t.eyebrow}
            </span>

            <h2 className="rw-h2">
              {t.titleStart}{' '}
              <span className="text-[#FF6B1E]">{t.titleAccent}</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-3.5 rounded-2xl border border-[#FF6B1E]/35 bg-[#151515] px-5 py-3.5 shadow-[0_14px_38px_rgba(0,0,0,0.45)]">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FF6B1E]/15 text-[#FF6B1E]">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <span className="block text-sm font-bold text-white">
                {t.summaryBadge}
              </span>
              <span className="block font-mono text-[10.5px] uppercase tracking-wider text-white/60">
                {t.summarySub}
              </span>
            </div>
          </div>
          </div>
        </Reveal>

        {/* Option A: 4-Column Horizontal Day-by-Day Timeline with Glowing Track */}
        <div className="relative">
          {/* Horizontal Glowing Progress Line (Desktop lg+) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[23px] left-[6%] right-[6%] hidden h-px bg-gradient-to-r from-[#FF6B1E]/25 via-[#FF6B1E]/65 to-[#FF6B1E]/25 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              return (
                <Reveal
                  key={item.num}
                  variant="up"
                  delay={idx * 115}
                  duration={760}
                  className="group flex flex-col"
                >
                  {/* Top Milestone Node + Day Pill */}
                  <div className="relative z-10 mb-5 flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#FF6B1E]/45 bg-[#0D0D0D] font-mono text-xs font-bold text-[#FF6B1E] shadow-[0_0_24px_rgba(255,107,30,0.18)] transition-all duration-300 group-hover:border-[#FF6B1E] group-hover:bg-[#FF6B1E] group-hover:text-white">
                      {item.num}
                    </div>
                    <span className="rounded-full border border-white/12 bg-[#151515] px-3 py-1 font-mono text-[11px] font-semibold text-white/80 transition-colors group-hover:border-[#FF6B1E]/50 group-hover:text-[#FF6B1E]">
                      {item.day}
                    </span>
                  </div>

                  {/* Step Content Card */}
                  <article className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.11] bg-[#151515] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B1E]/55 hover:shadow-[0_22px_55px_rgba(255,107,30,0.1)] sm:p-7">
                    {/* Top 1px Glass Sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    />

                    <div>
                      <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-[#0D0D0D] text-[#FF6B1E] transition-colors group-hover:border-[#FF6B1E]/50 group-hover:bg-[#FF6B1E]/15">
                        <Icon className="h-5 w-5" />
                      </div>

                      <h3 className="text-[20px] font-semibold tracking-tight text-white transition-colors group-hover:text-[#FF6B1E]">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-[14.5px] leading-[1.75] text-[#9A9CA3]">
                        {item.desc}
                      </p>
                    </div>

                    {/* Concrete Step Output Strip */}
                    <div className="mt-6 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-xs font-semibold text-white/85">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF6B1E]" />
                      <span>{item.output}</span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
