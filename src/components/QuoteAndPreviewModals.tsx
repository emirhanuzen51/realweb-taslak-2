import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Loader2,
  MessageCircle,
  Monitor,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import {
  ActiveDesignSelection,
  COPY,
  Lang,
  SECTOR_CATEGORIES,
  buildWhatsAppUrl,
} from '../data/realwebData';
import { SparkleStar } from './OrangePillButton';

interface QuoteModalProps {
  open: boolean;
  lang: Lang;
  initialTopic?: string;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  open,
  lang,
  initialTopic,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState(
    initialTopic || SECTOR_CATEGORIES[0][lang].sector
  );
  const [note, setNote] = useState('');

  useEffect(() => {
    if (initialTopic) {
      setTopic(initialTopic);
    } else {
      setTopic(SECTOR_CATEGORIES[0][lang].sector);
    }
  }, [initialTopic, lang]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const baseTopics = SECTOR_CATEGORIES.map((c) => c[lang].sector);
  const hasCustomInitial =
    Boolean(initialTopic) &&
    !baseTopics.includes(initialTopic as string) &&
    initialTopic !== 'Custom Project';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const detail = `${topic} | ${name} (${company || '-'}) — ${note || '-'}`;
    window.open(buildWhatsAppUrl(lang, detail), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-[28px] border border-white/15 bg-[#151515] p-7 text-white shadow-[0_30px_90px_rgba(0,0,0,0.8)] sm:p-9"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="rw-subtitle mb-0">
            <SparkleStar />
            {lang === 'en' ? 'Get a Quote' : 'Hızlı Teklif Al'}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/75 hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
          {lang === 'en' ? (
            <>
              Let’s build your{' '}
              <span className="text-[#FF6B1E]">digital presence</span>
            </>
          ) : (
            <>
              Projenizi{' '}
              <span className="text-[#FF6B1E]">birlikte planlayalım</span>
            </>
          )}
        </h3>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={lang === 'en' ? 'Your Name' : 'Adınız Soyadınız'}
              className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none focus:border-[#FF6B1E]"
            />
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={
                lang === 'en' ? 'Company / Brand' : 'Firma / Klinik / Büro'
              }
              className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none focus:border-[#FF6B1E]"
            />
          </div>

          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3 text-sm font-medium text-white outline-none focus:border-[#FF6B1E]"
          >
            {hasCustomInitial && initialTopic && (
              <option value={initialTopic}>★ {initialTopic}</option>
            )}
            {SECTOR_CATEGORIES.map((c) => (
              <option key={c.id} value={c[lang].sector}>
                {c.index} · {c[lang].sector} ({c.designs.length}{' '}
                {COPY[lang].projects.designsCountSuffix})
              </option>
            ))}
            <option value="Custom Project">
              {lang === 'en' ? 'Custom Web Project' : 'Özel Web Projesi'}
            </option>
          </select>

          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Tell us briefly about your goals...'
                : 'Projeniz ve beklentileriniz hakkında kısa bilgi...'
            }
            className="w-full resize-none rounded-2xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none focus:border-[#FF6B1E]"
          />

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B1E] py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-black"
          >
            <MessageCircle className="h-4 w-4" />
            {lang === 'en' ? 'Send via WhatsApp' : "WhatsApp'tan Gönder"}
          </button>
        </form>
      </div>
    </div>
  );
};

interface PreviewStudioModalProps {
  selection: ActiveDesignSelection | null;
  lang: Lang;
  onClose: () => void;
  onSelectDesign: (selection: ActiveDesignSelection) => void;
  onOpenQuote: (topic: string) => void;
}

export const PreviewStudioModal: React.FC<PreviewStudioModalProps> = ({
  selection,
  lang,
  onClose,
  onSelectDesign,
  onOpenQuote,
}) => {
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>(
    'desktop'
  );
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [selection?.design.id]);

  useEffect(() => {
    if (!selection) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selection, onClose]);

  if (!selection || !selection.design.liveUrl) return null;

  const { category, design } = selection;
  const designLabel = COPY[lang].projects.designLabel;

  const frameClass =
    viewport === 'desktop'
      ? 'w-full h-full rounded-none sm:rounded-2xl'
      : viewport === 'tablet'
      ? 'w-[768px] max-w-full h-[94%] rounded-2xl border-[6px] border-[#262626]'
      : 'w-[390px] max-w-full h-[94%] max-h-[844px] rounded-[34px] border-[10px] border-[#262626]';

  const handleSelectChange = (designId: string) => {
    for (const cat of SECTOR_CATEGORIES) {
      const found = cat.designs.find((d) => d.id === designId && d.liveUrl);
      if (found) {
        onSelectDesign({ category: cat, design: found });
        return;
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[130] flex flex-col bg-[#080808] text-white"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#121212] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/85 hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {lang === 'en' ? 'Back' : 'Geri'}
            </span>
          </button>

          {/* Grouped Category -> Live Designs Selector */}
          <select
            value={design.id}
            onChange={(e) => handleSelectChange(e.target.value)}
            className="max-w-[260px] rounded-full border border-white/15 bg-black px-4 py-2 text-xs font-semibold text-white outline-none focus:border-[#FF6B1E] sm:max-w-none"
          >
            {SECTOR_CATEGORIES.map((cat) => {
              const liveItems = cat.designs.filter((d) => Boolean(d.liveUrl));
              if (liveItems.length === 0) return null;
              return (
                <optgroup
                  key={cat.id}
                  label={`${cat.index} · ${cat[lang].sector}`}
                >
                  {liveItems.map((d) => (
                    <option key={d.id} value={d.id}>
                      {designLabel} {d.variant} · {d[lang].title}
                    </option>
                  ))}
                </optgroup>
              );
            })}
          </select>
        </div>

        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-black p-1 md:flex">
          {(
            [
              { id: 'desktop', label: lang === 'tr' ? 'Masaüstü' : 'Desktop', Icon: Monitor },
              { id: 'tablet', label: 'Tablet', Icon: Tablet },
              { id: 'mobile', label: lang === 'tr' ? 'Mobil' : 'Mobile', Icon: Smartphone },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewport(id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewport === id
                  ? 'bg-[#FF6B1E] text-white'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={design.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/85 hover:border-white/40 sm:inline-flex"
          >
            {lang === 'en' ? 'Open Tab' : 'Yeni Sekme'}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => {
              const topicLabel = `${category[lang].sector} — ${designLabel} ${design.variant} (${design[lang].styleLabel})`;
              onClose();
              onOpenQuote(topicLabel);
            }}
            className="rounded-full bg-[#FF6B1E] px-4 py-2 text-xs font-bold text-white hover:bg-white hover:text-black"
          >
            {lang === 'en' ? 'Customize This ↗' : 'Bunu Markama Uyarla ↗'}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/75 hover:border-[#FF6B1E] hover:text-[#FF6B1E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-0 sm:p-4">
        {!loaded && (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-black/90">
            <Loader2 className="h-7 w-7 animate-spin text-[#FF6B1E]" />
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/70">
              {design[lang].title} ...
            </p>
          </div>
        )}

        <div
          className={`relative overflow-hidden bg-white shadow-[0_30px_90px_rgba(0,0,0,0.75)] transition-all duration-300 ${frameClass}`}
        >
          <iframe
            key={design.liveUrl}
            src={design.liveUrl}
            title={design[lang].title}
            onLoad={() => setLoaded(true)}
            className="h-full w-full border-0 bg-white"
          />
        </div>
      </div>
    </div>
  );
};
