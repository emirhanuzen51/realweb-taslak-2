import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND,
  COPY,
  Lang,
  SECTOR_CATEGORIES,
  buildWhatsAppUrl,
} from '../data/realwebData';
import { navigateTo } from '../utils/router';
import { SparkleStar } from '../components/OrangePillButton';
import { Reveal } from '../components/Reveal';

interface ContactPageProps {
  lang: Lang;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang }) => {
  const isTr = lang === 'tr';
  const serviceOptions = COPY[lang].services.items.map((s) => s.title);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [sector, setSector] = useState<string>(
    SECTOR_CATEGORIES[0][lang].sector
  );
  const [selectedServices, setSelectedServices] = useState<string[]>([
    serviceOptions[0],
  ]);
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSector(SECTOR_CATEGORIES[0][lang].sector);
    setSelectedServices([COPY[lang].services.items[0].title]);
  }, [lang]);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title)
        ? prev.length > 1
          ? prev.filter((item) => item !== title)
          : prev
        : [...prev, title]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const detail = `${sector} | ${selectedServices.join(', ')} | ${name} (${
      company || '-'
    }) | Tel: ${phone || '-'} — ${note || '-'}`;
    window.open(buildWhatsAppUrl(lang, detail), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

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
            <span className="text-[#FF6B1E]">
              {isTr ? 'İletişim & Teklif' : 'Contact & Quote'}
            </span>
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

        {/* Hero Heading */}
        <Reveal variant="blur" immediate delay={40} duration={760}>
          <div className="mb-12 max-w-[820px]">
          <span className="rw-subtitle">
            <SparkleStar />
            {isTr ? 'İletişim & Proje Başlangıcı' : 'Contact & Project Kickoff'}
          </span>
          <h1 className="text-[clamp(34px,4.8vw,62px)] font-bold leading-[1.08] tracking-tight text-white">
            {isTr ? (
              <>
                Projenizi{' '}
                <span className="text-[#FF6B1E]">Birlikte Planlayalım.</span>
              </>
            ) : (
              <>
                Let’s Plan Your{' '}
                <span className="text-[#FF6B1E]">Next Digital Project.</span>
              </>
            )}
          </h1>
          <p className="mt-4 max-w-[660px] text-[16px] leading-[1.8] text-[#9A9CA3]">
            {isTr
              ? 'Beğendiğiniz sektör tasarımını ve ihtiyaçlarınızı paylaşın; aynı gün net yol haritası, teslim takvimi ve şeffaf fiyat teklifi ile dönüş yapalım.'
              : 'Share your sector, preferred design concept, and goals — receive a transparent roadmap, launch timeline, and tailored quote the very same day.'}
          </p>
          </div>
        </Reveal>

        {/* 5 + 7 Split: Direct Contact Channels + Detailed Executive Form */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 5 Cols: Direct Contact Cards + Studio Info */}
          <Reveal variant="left" immediate delay={140} duration={780} className="space-y-4 lg:col-span-5">
            <a
              href={buildWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-[24px] border border-white/[0.12] bg-[#151515] p-5 transition-all hover:-translate-y-0.5 hover:border-[#25D366]/60"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#25D366]/15 text-[#25D366] transition-colors group-hover:bg-[#25D366] group-hover:text-white">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <span className="block font-mono text-[10.5px] uppercase tracking-wider text-emerald-400">
                    {isTr ? 'En Hızlı Kanal · Ort. 2 Dk' : 'Fastest Channel · Avg 2 Min'}
                  </span>
                  <span className="mt-0.5 block text-base font-semibold text-white">
                    WhatsApp {isTr ? 'Hızlı Destek' : 'Direct Chat'}
                  </span>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-[#25D366]" />
            </a>

            <a
              href={BRAND.phoneHref}
              className="group flex items-center justify-between rounded-[24px] border border-white/[0.12] bg-[#151515] p-5 transition-all hover:-translate-y-0.5 hover:border-[#FF6B1E]/60"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#FF6B1E]/15 text-[#FF6B1E] transition-colors group-hover:bg-[#FF6B1E] group-hover:text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <span className="block font-mono text-[10.5px] uppercase tracking-wider text-white/60">
                    {isTr ? 'Doğrudan Arama' : 'Direct Phone'}
                  </span>
                  <span className="mt-0.5 block text-base font-semibold text-white">
                    {BRAND.phoneDisplay}
                  </span>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-[#FF6B1E]" />
            </a>

            <a
              href={`mailto:${BRAND.email}`}
              className="group flex items-center justify-between rounded-[24px] border border-white/[0.12] bg-[#151515] p-5 transition-all hover:-translate-y-0.5 hover:border-[#FF6B1E]/60"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-[#0D0D0D] text-white/80 transition-colors group-hover:border-[#FF6B1E] group-hover:text-[#FF6B1E]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <span className="block font-mono text-[10.5px] uppercase tracking-wider text-white/60">
                    {isTr ? 'Kurumsal E-Posta' : 'Corporate Email'}
                  </span>
                  <span className="mt-0.5 block text-base font-semibold text-white">
                    {BRAND.email}
                  </span>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-[#FF6B1E]" />
            </a>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-[24px] border border-white/[0.12] bg-[#151515] p-5 transition-all hover:-translate-y-0.5 hover:border-pink-500/60"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pink-500/15 text-pink-400 transition-colors group-hover:bg-gradient-to-tr group-hover:from-amber-500 group-hover:via-pink-500 group-hover:to-purple-600 group-hover:text-white">
                  <Instagram className="h-5 w-5" />
                </span>
                <div>
                  <span className="block font-mono text-[10.5px] uppercase tracking-wider text-white/60">
                    Instagram
                  </span>
                  <span className="mt-0.5 block text-base font-semibold text-white">
                    {BRAND.instagramHandle}
                  </span>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-pink-400" />
            </a>

            {/* Studio Hours & Scope Summary */}
            <div className="rounded-[24px] border border-white/[0.09] bg-[#121212] p-6 space-y-3.5 text-sm text-[#9A9CA3]">
              <div className="flex items-center gap-3 text-white">
                <Clock className="h-4 w-4 shrink-0 text-[#FF6B1E]" />
                <span>{COPY[lang].footer.hoursLabel}</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 shrink-0 text-[#FF6B1E]" />
                <span>
                  {isTr
                    ? 'Türkiye Geneli & Global Online Kurulum ve Teknik Destek'
                    : 'Nationwide & Global Remote Turnkey Delivery & Support'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF6B1E]" />
                <span>
                  {isTr
                    ? 'Ücretsiz SSL · Teknik SEO · 3–5 İş Gününde Teslim'
                    : 'Free SSL · Technical SEO · 3–5 Business Days Launch'}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right 7 Cols: Detailed Project & Quote Form */}
          <Reveal variant="scale" immediate delay={220} duration={820} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[30px] border border-white/[0.14] bg-[#151515] p-7 shadow-[0_28px_80px_rgba(0,0,0,0.55)] sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6B1E]/75 to-transparent"
              />

              <h2 className="text-2xl font-bold text-white sm:text-[26px]">
                {isTr ? 'Detaylı Proje & Teklif Formu' : 'Detailed Project & Quote Form'}
              </h2>
              <p className="mt-1.5 text-sm text-[#8E9199]">
                {isTr
                  ? 'Formu gönderdiğinizde bilgileriniz eksiksiz biçimde WhatsApp teklif hattımıza aktarılır.'
                  : 'Submitting prepares your complete brief and opens directly in our WhatsApp consultation line.'}
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-white/75">
                      {isTr ? 'Adınız Soyadınız *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isTr ? 'Örn. Ahmet Yılmaz' : 'e.g. Alex Carter'}
                      className="w-full rounded-2xl border border-white/12 bg-[#0D0D0D] px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none focus:border-[#FF6B1E]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-white/75">
                      {isTr ? 'Telefon Numaranız *' : 'Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+90 5XX XXX XX XX"
                      className="w-full rounded-2xl border border-white/12 bg-[#0D0D0D] px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none focus:border-[#FF6B1E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-white/75">
                      {isTr ? 'Firma / Klinik / Büro Adı' : 'Company / Clinic / Brand'}
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={isTr ? 'Kurum adınız' : 'Your organization'}
                      className="w-full rounded-2xl border border-white/12 bg-[#0D0D0D] px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none focus:border-[#FF6B1E]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-white/75">
                      {isTr ? 'Sektör Seçimi' : 'Select Sector'}
                    </label>
                    <select
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full rounded-2xl border border-white/12 bg-[#0D0D0D] px-4 py-3 text-sm font-medium text-white outline-none focus:border-[#FF6B1E]"
                    >
                      {SECTOR_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat[lang].sector}>
                          {cat.index} · {cat[lang].sector}
                        </option>
                      ))}
                      <option value={isTr ? 'Diğer / Özel Sektör' : 'Other / Custom'}>
                        {isTr ? 'Diğer / Özel Sektör' : 'Other / Custom'}
                      </option>
                    </select>
                  </div>
                </div>

                {/* Multi-Select Service Pills */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-white/75">
                    {isTr ? 'İlgilendiğiniz Hizmetler' : 'Services Interested In'}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((srv) => {
                      const active = selectedServices.includes(srv);
                      return (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => toggleService(srv)}
                          className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                            active
                              ? 'border-[#FF6B1E] bg-[#FF6B1E] text-white'
                              : 'border-white/12 bg-[#0D0D0D] text-white/70 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {srv}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-white/75">
                    {isTr ? 'Proje Detayları & Notunuz' : 'Project Details & Notes'}
                  </label>
                  <textarea
                    rows={4}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={
                      isTr
                        ? 'Beğendiğiniz tasarım numarası, alan adı durumunuz veya özel beklentilerinizi yazabilirsiniz...'
                        : 'Share your preferred design number, domain status, or any custom goals...'
                    }
                    className="w-full resize-none rounded-2xl border border-white/12 bg-[#0D0D0D] px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none focus:border-[#FF6B1E]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FF6B1E] px-6 py-4 text-sm font-bold text-white shadow-[0_14px_34px_rgba(255,107,30,0.3)] transition-all hover:bg-white hover:text-black"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {isTr
                      ? 'Teklif Talebini WhatsApp’tan Gönder'
                      : 'Send Quote Request via WhatsApp'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                {submitted && (
                  <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      {isTr
                        ? 'Talebiniz WhatsApp üzerinde hazırlandı! Açılan sekmeden gönderebilirsiniz.'
                        : 'Your brief is ready in WhatsApp! You can send it in the opened tab.'}
                    </span>
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};
