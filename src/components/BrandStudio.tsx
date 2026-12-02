import React, { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Car,
  Check,
  Clock,
  Dumbbell,
  Gavel,
  Heart,
  Laptop,
  Leaf,
  MessageCircle,
  Moon,
  Palette,
  Smartphone,
  Smile,
  Sparkles,
  Sun,
  Type,
} from 'lucide-react';
import { Lang, buildWhatsAppUrl } from '../data/realwebData';
import { Reveal } from './Reveal';
import { SparkleStar } from './OrangePillButton';

/* ---------------- Sektör şablonları ---------------- */
type WidgetState = {
  avukatIdx: number;
  disIdx: number;
  dugunDay: number;
  psikologMode: number;
  diyetWater: number;
  fizyoDone: number[];
  surucuCls: number;
};

type Cfg = {
  id: string;
  label: string;
  suffix: string;
  nav: string[];
  kicker: string;
  title: string;
  sub: string;
  cta: string;
  Icon: React.FC<{ className?: string; style?: React.CSSProperties }>;
  palette: string[];
  services: [string, string][];
  widget: (
    a: string,
    dark: boolean,
    ws: WidgetState,
    setWs: React.Dispatch<React.SetStateAction<WidgetState>>
  ) => React.ReactNode;
};

const row = (dark: boolean) => (dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.045)');

const SECTORS: Cfg[] = [
  {
    id: 'avukat',
    label: 'Avukat',
    suffix: 'Hukuk Bürosu',
    nav: ['Hakkımızda', 'Çalışma alanları', 'Makaleler', 'İletişim'],
    kicker: 'Avukatlık ve danışmanlık',
    title: 'Haklarınız güvenilir ellerde.',
    sub: 'Dava ve danışmanlık süreçlerinizi şeffaf, planlı ve size özel biçimde yürütüyoruz.',
    cta: 'Ön görüşme planla',
    Icon: Gavel,
    palette: ['#B08D57', '#1F3A5F', '#7A1F2B', '#3F5E5A'],
    services: [
      ['Ceza hukuku', 'Soruşturma ve kovuşturma süreçleri'],
      ['Aile hukuku', 'Boşanma, velayet ve nafaka'],
      ['Ticaret hukuku', 'Şirket ve sözleşme danışmanlığı'],
    ],
    widget: (a, d, ws, setWs) => (
      <div>
        <p className="text-[13px] font-semibold opacity-60">Ön görüşme talebi</p>
        {['Ceza hukuku', 'Aile hukuku', 'Ticaret hukuku'].map((x, i) => (
          <button
            key={x}
            type="button"
            onClick={() => setWs((s) => ({ ...s, avukatIdx: i }))}
            className="mt-2.5 flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[15px] transition"
            style={{
              background: row(d),
              outline: ws.avukatIdx === i ? `2px solid ${a}` : 'none',
            }}
          >
            <span>{x}</span>
            {ws.avukatIdx === i && <Check className="h-4 w-4" style={{ color: a }} />}
          </button>
        ))}
        <div
          className="mt-4 rounded-full py-3 text-center text-[14px] font-semibold text-white"
          style={{ background: a }}
        >
          Görüşme talebi gönder
        </div>
      </div>
    ),
  },
  {
    id: 'dis',
    label: 'Diş kliniği',
    suffix: 'Diş Kliniği',
    nav: ['Tedaviler', 'Hekimlerimiz', 'Galeri', 'İletişim'],
    kicker: 'Ağız ve diş sağlığı',
    title: 'Gülüşünüze uzman dokunuş.',
    sub: 'İmplanttan ortodontiye; modern, konforlu ve planlı tedavi süreci.',
    cta: 'Randevu al',
    Icon: Smile,
    palette: ['#2A9D8F', '#3B82F6', '#8B5CF6', '#0EA5E9'],
    services: [
      ['İmplant', 'Kalıcı ve doğal görünüm'],
      ['Ortodonti', 'Şeffaf plak seçenekleri'],
      ['Estetik', 'Gülüş tasarımı'],
    ],
    widget: (a, d, ws, setWs) => {
      const slots = ['Pzt 10:30', 'Sal 14:00', 'Çar 09:15', 'Per 16:45', 'Cum 11:00', 'Cmt 13:30'];
      return (
        <div>
          <p className="text-[13px] font-semibold opacity-60">Online randevu · Bu hafta</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {slots.map((x, i) => (
              <button
                key={x}
                type="button"
                onClick={() => setWs((s) => ({ ...s, disIdx: i }))}
                className="rounded-xl py-3 text-center text-[13px] font-semibold transition"
                style={
                  ws.disIdx === i
                    ? { background: a, color: '#fff' }
                    : { background: row(d) }
                }
              >
                {x}
              </button>
            ))}
          </div>
          <div
            className="mt-4 rounded-full py-3 text-center text-[14px] font-semibold text-white"
            style={{ background: a }}
          >
            {slots[ws.disIdx]} için onayla
          </div>
        </div>
      );
    },
  },
  {
    id: 'dugun',
    label: 'Düğün salonu',
    suffix: 'Davet',
    nav: ['Salonlar', 'Menüler', 'Galeri', 'İletişim'],
    kicker: 'Düğün ve davet',
    title: 'Hayalinizdeki gece burada başlar.',
    sub: 'Kristal salonlar, ışıklı kır bahçesi ve kusursuz organizasyon.',
    cta: 'Tarih sorgula',
    Icon: Heart,
    palette: ['#C6A66B', '#B76E79', '#8B927A', '#6B5B95'],
    services: [
      ['Balo salonu', '1.200 kişiye kadar'],
      ['Kır bahçesi', 'Açık hava nikâhı'],
      ['Menüler', 'Tadım randevusu'],
    ],
    widget: (a, d, ws, setWs) => (
      <div>
        <p className="text-[13px] font-semibold opacity-60">Haziran · Tarih seçin</p>
        <div className="mt-3 grid grid-cols-7 gap-1.5 text-center text-[12px]">
          {Array.from({ length: 21 }, (_, i) => i + 7).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setWs((s) => ({ ...s, dugunDay: n }))}
              className="rounded-lg py-2 font-semibold transition"
              style={
                ws.dugunDay === n
                  ? { background: a, color: '#fff' }
                  : { background: row(d), opacity: n % 6 === 0 ? 0.35 : 1 }
              }
            >
              {n}
            </button>
          ))}
        </div>
        <div
          className="mt-4 rounded-full py-3 text-center text-[14px] font-semibold text-white"
          style={{ background: a }}
        >
          {ws.dugunDay} Haziran için sorgula
        </div>
      </div>
    ),
  },
  {
    id: 'psikolog',
    label: 'Psikolog',
    suffix: 'Psikoloji',
    nav: ['Yaklaşım', 'Alanlar', 'SSS', 'İletişim'],
    kicker: 'Psikolojik danışmanlık',
    title: 'Kendinize ayırdığınız güvenli alan.',
    sub: 'Bireysel, çift ve ergen görüşmeleri; yüz yüze ya da online.',
    cta: 'İlk görüşmeyi planla',
    Icon: Leaf,
    palette: ['#C99F9C', '#8B927A', '#6B7FA8', '#A7836B'],
    services: [
      ['Bireysel terapi', 'Kaygı, stres, yas'],
      ['Çift terapisi', 'İletişim ve uyum'],
      ['Online görüşme', 'Güvenli bağlantı'],
    ],
    widget: (a, d, ws, setWs) => (
      <div>
        <p className="text-[13px] font-semibold opacity-60">Görüşme biçimi</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[14px] font-semibold">
          {['Yüz yüze', 'Online'].map((m, i) => (
            <button
              key={m}
              type="button"
              onClick={() => setWs((s) => ({ ...s, psikologMode: i }))}
              className="rounded-xl py-3 text-center transition"
              style={
                ws.psikologMode === i
                  ? { background: a, color: '#fff' }
                  : { background: row(d) }
              }
            >
              {m}
            </button>
          ))}
        </div>
        <div
          className="mt-3 flex items-center gap-3 rounded-xl px-4 py-3 text-[14px]"
          style={{ background: row(d) }}
        >
          <Clock className="h-4 w-4" style={{ color: a }} /> 50 dakikalık görüşme
        </div>
        <div
          className="mt-4 rounded-full py-3 text-center text-[14px] font-semibold text-white"
          style={{ background: a }}
        >
          Uygun saati seç
        </div>
      </div>
    ),
  },
  {
    id: 'diyetisyen',
    label: 'Diyetisyen',
    suffix: 'Beslenme',
    nav: ['Programlar', 'Tarifler', 'Hakkımda', 'İletişim'],
    kicker: 'Beslenme danışmanlığı',
    title: 'Diyet değil, sürdürülebilir denge.',
    sub: 'Size özel, bilimsel ve gerçekten uygulanabilir beslenme planları.',
    cta: 'Görüşme planla',
    Icon: Sparkles,
    palette: ['#7F9A6C', '#D8A77D', '#E07A5F', '#2A9D8F'],
    services: [
      ['Kilo yönetimi', 'Kısıtlamasız plan'],
      ['Sporcu beslenmesi', 'Performans odaklı'],
      ['Online takip', 'Haftalık kontrol'],
    ],
    widget: (a, d, ws, setWs) => (
      <div>
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold opacity-60">Bugünkü planınız</p>
          <button
            type="button"
            onClick={() =>
              setWs((s) => ({ ...s, diyetWater: s.diyetWater >= 100 ? 60 : s.diyetWater + 10 }))
            }
            className="text-[11px] font-semibold underline"
            style={{ color: a }}
          >
            +Su ekle
          </button>
        </div>
        {[
          ['Protein', 72],
          ['Lif', 58],
          ['Su', ws.diyetWater],
        ].map(([k, v]) => (
          <div key={k as string} className="mt-3">
            <div className="flex justify-between text-[13px]">
              <span>{k}</span>
              <span className="opacity-60">%{v}</span>
            </div>
            <div className="mt-1.5 h-2.5 rounded-full" style={{ background: row(d) }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${v}%`, background: a }}
              />
            </div>
          </div>
        ))}
        <div
          className="mt-4 rounded-full py-3 text-center text-[14px] font-semibold text-white"
          style={{ background: a }}
        >
          Planımı gör
        </div>
      </div>
    ),
  },
  {
    id: 'fizyo',
    label: 'Fizyoterapist',
    suffix: 'Fizyoterapi',
    nav: ['Tedaviler', 'Egzersizler', 'Ekibimiz', 'İletişim'],
    kicker: 'Fizyoterapi ve rehabilitasyon',
    title: 'Hareketinizi yeniden kazanın.',
    sub: 'Ölçüme dayalı değerlendirme ve kişiye özel egzersiz programları.',
    cta: 'Değerlendirme randevusu',
    Icon: Dumbbell,
    palette: ['#57B9E9', '#22C55E', '#F97316', '#6366F1'],
    services: [
      ['Ortopedik rehab', 'Ameliyat sonrası'],
      ['Sporcu rehab', 'Spora dönüş'],
      ['Klinik pilates', 'Gövde kontrolü'],
    ],
    widget: (a, d, ws, setWs) => (
      <div>
        <p className="text-[13px] font-semibold opacity-60">Ev egzersiz programı</p>
        {['Köprü · 3 × 10', 'Topuk kaldırma · 3 × 12', 'Kedi – deve · 2 × 8'].map((x, i) => {
          const done = ws.fizyoDone.includes(i);
          return (
            <button
              key={x}
              type="button"
              onClick={() =>
                setWs((s) => ({
                  ...s,
                  fizyoDone: done ? s.fizyoDone.filter((v) => v !== i) : [...s.fizyoDone, i],
                }))
              }
              className="mt-2.5 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-[14px]"
              style={{ background: row(d) }}
            >
              <span
                className="grid h-5 w-5 place-items-center rounded-full text-white"
                style={{
                  background: done ? a : 'transparent',
                  border: done ? 'none' : `2px solid ${a}`,
                }}
              >
                {done && <Check className="h-3 w-3" />}
              </span>
              <span className={done ? 'line-through opacity-60' : ''}>{x}</span>
            </button>
          );
        })}
        <div
          className="mt-4 rounded-full py-3 text-center text-[14px] font-semibold text-white"
          style={{ background: a }}
        >
          Programa devam et
        </div>
      </div>
    ),
  },
  {
    id: 'surucu',
    label: 'Sürücü kursu',
    suffix: 'Sürücü Kursu',
    nav: ['Eğitimler', 'Araçlar', 'Sınav', 'İletişim'],
    kicker: 'Sürücü eğitimi',
    title: 'Direksiyon sizde, güven bizde.',
    sub: 'Modern araç filosu ve deneyimli eğitmenlerle ehliyete planlı yol.',
    cta: 'Hemen kayıt ol',
    Icon: Car,
    palette: ['#2563EB', '#EF4444', '#F59E0B', '#10B981'],
    services: [
      ['B sınıfı', 'Otomobil ehliyeti'],
      ['A2 sınıfı', 'Motosiklet ehliyeti'],
      ['Deneme sınavı', 'Online hazırlık'],
    ],
    widget: (a, d, ws, setWs) => (
      <div>
        <p className="text-[13px] font-semibold opacity-60">Ehliyet sınıfı seçin</p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[15px] font-bold">
          {['B', 'A2', 'C'].map((x, i) => (
            <button
              key={x}
              type="button"
              onClick={() => setWs((s) => ({ ...s, surucuCls: i }))}
              className="rounded-xl py-3 transition"
              style={
                ws.surucuCls === i
                  ? { background: a, color: '#fff' }
                  : { background: row(d) }
              }
            >
              {x}
            </button>
          ))}
        </div>
        <div className="mt-3 rounded-xl px-4 py-3 text-[13px]" style={{ background: row(d) }}>
          <div className="flex justify-between">
            <span>Deneme sınavı</span>
            <span className="font-bold" style={{ color: a }}>
              42 / 50
            </span>
          </div>
          <div className="mt-2 h-2 rounded-full" style={{ background: row(d) }}>
            <div className="h-full w-[84%] rounded-full" style={{ background: a }} />
          </div>
        </div>
        <div
          className="mt-4 rounded-full py-3 text-center text-[14px] font-semibold text-white"
          style={{ background: a }}
        >
          Kaydımı başlat
        </div>
      </div>
    ),
  },
];

/* Sabit tasarım genişliğini kaba sığdıran ölçekleyici */
const Scaled: React.FC<{ w: number; h: number; children: React.ReactNode; className?: string }> = ({
  w,
  h,
  children,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.5);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const f = () => el.clientWidth && setS(el.clientWidth / w);
    f();
    const ro = new ResizeObserver(f);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} style={{ height: h * s }}>
      <div style={{ width: w, height: h, transform: `scale(${s})`, transformOrigin: '0 0' }}>
        {children}
      </div>
    </div>
  );
};

type LayoutStyle = 'split' | 'centered' | 'minimal';
type FontStyle = 'classic' | 'modern' | 'editorial';
type ViewMode = 'both' | 'desktop' | 'mobile';

type Look = {
  cfg: Cfg;
  name: string;
  customSub: string;
  accent: string;
  dark: boolean;
  fontStyle: FontStyle;
  layout: LayoutStyle;
  ws: WidgetState;
  setWs: React.Dispatch<React.SetStateAction<WidgetState>>;
};

const MiniSite: React.FC<Look & { mobile?: boolean }> = ({
  cfg,
  name,
  customSub,
  accent,
  dark,
  fontStyle,
  layout,
  ws,
  setWs,
  mobile,
}) => {
  const bg = dark ? '#121316' : '#FAF8F4';
  const ink = dark ? '#F4F1EC' : '#1B1B1B';
  const muted = dark ? 'rgba(244,241,236,0.62)' : 'rgba(27,27,27,0.62)';
  const head =
    fontStyle === 'modern'
      ? "'Plus Jakarta Sans Variable', sans-serif"
      : "'Fraunces Variable', Georgia, serif";
  const headItalic = fontStyle === 'editorial';
  const nm = name.trim() || 'Yıldız';
  const subText = customSub.trim() || cfg.sub;
  const Icon = cfg.Icon;

  const logo = (
    <div className="flex items-center gap-3">
      <span
        className="grid h-11 w-11 place-items-center rounded-full text-[20px] font-bold text-white transition-colors duration-500"
        style={{ background: accent, fontFamily: head }}
      >
        {nm[0].toLocaleUpperCase('tr-TR')}
      </span>
      <span className="leading-tight">
        <span className="block text-[20px] font-bold" style={{ fontFamily: head }}>
          {nm}
        </span>
        <span className="block text-[11px] uppercase tracking-[0.22em]" style={{ color: muted }}>
          {cfg.suffix}
        </span>
      </span>
    </div>
  );

  const widget = (
    <div
      className="relative rounded-[22px] p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ring-1 ring-black/5"
      style={{ background: dark ? '#1C1D22' : '#FFFFFF', color: ink }}
    >
      <span
        className="mb-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
        style={{ background: `${accent}18`, color: accent }}
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: accent }} />
        Etkileşimli · Tıkla
      </span>
      {cfg.widget(accent, dark, ws, setWs)}
    </div>
  );

  if (mobile) {
    return (
      <div
        className="h-full w-full overflow-hidden transition-colors duration-500"
        style={{ background: bg, color: ink }}
      >
        <div className="flex items-center justify-between px-5 pb-3 pt-11">
          {logo}
          <span
            className="grid h-10 w-10 place-items-center rounded-full"
            style={{ background: row(dark) }}
          >
            <span
              className="block h-0.5 w-4 rounded"
              style={{ background: ink, boxShadow: `0 5px 0 ${ink}` }}
            />
          </span>
        </div>
        <div className={`px-5 pt-5 ${layout === 'centered' ? 'text-center' : ''}`}>
          <span
            className="inline-block rounded-full px-3 py-1.5 text-[12px] font-semibold"
            style={{ background: `${accent}22`, color: accent }}
          >
            {cfg.kicker}
          </span>
          <h3
            className={`mt-4 text-[36px] font-bold leading-[1.05] tracking-tight ${
              headItalic ? 'italic font-medium' : ''
            }`}
            style={{ fontFamily: head }}
          >
            {cfg.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed" style={{ color: muted }}>
            {subText}
          </p>
          <div
            className="mt-5 rounded-full py-3.5 text-center text-[15px] font-semibold text-white"
            style={{ background: accent }}
          >
            {cfg.cta}
          </div>
          <div className="mt-6 text-left">{widget}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="h-full w-full overflow-hidden transition-colors duration-500"
      style={{ background: bg, color: ink }}
    >
      <div className="flex items-center justify-between px-14 py-6">
        {logo}
        <nav className="flex items-center gap-9 text-[15px]" style={{ color: muted }}>
          {cfg.nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </nav>
        <span
          className="rounded-full px-6 py-3 text-[14px] font-semibold text-white transition-colors duration-500"
          style={{ background: accent }}
        >
          {cfg.cta}
        </span>
      </div>

      {layout === 'centered' ? (
        <div className="px-14 pt-6 text-center">
          <span
            className="inline-block rounded-full px-4 py-2 text-[13px] font-semibold"
            style={{ background: `${accent}22`, color: accent }}
          >
            {cfg.kicker}
          </span>
          <h3
            className={`mx-auto mt-5 max-w-[820px] text-[68px] font-bold leading-[1.02] tracking-tight ${
              headItalic ? 'italic font-medium' : ''
            }`}
            style={{ fontFamily: head }}
          >
            {cfg.title}
          </h3>
          <p className="mx-auto mt-4 max-w-[560px] text-[19px] leading-relaxed" style={{ color: muted }}>
            {subText}
          </p>
          <div className="mt-8 grid grid-cols-12 items-start gap-8 text-left">
            <div className="col-span-5">{widget}</div>
            <div className="col-span-7 grid gap-4">
              {cfg.services.map(([t, d], idx) => (
                <div
                  key={t}
                  className="flex items-center justify-between rounded-2xl px-6 py-5"
                  style={{ background: row(dark) }}
                >
                  <div>
                    <p className="text-[19px] font-bold" style={{ fontFamily: head }}>
                      {t}
                    </p>
                    <p className="mt-0.5 text-[14px]" style={{ color: muted }}>
                      {d}
                    </p>
                  </div>
                  <span className="font-mono text-[13px] font-bold" style={{ color: accent }}>
                    0{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : layout === 'minimal' ? (
        <div className="grid grid-cols-12 gap-10 px-14 pt-8">
          <div className="col-span-7 border-t pt-6" style={{ borderColor: row(dark) }}>
            <span className="font-mono text-[12px] uppercase tracking-[0.2em]" style={{ color: accent }}>
              {cfg.kicker}
            </span>
            <h3
              className={`mt-4 text-[60px] font-bold leading-[1.03] tracking-tight ${
                headItalic ? 'italic font-medium' : ''
              }`}
              style={{ fontFamily: head }}
            >
              {cfg.title}
            </h3>
            <p className="mt-4 max-w-[540px] text-[18px] leading-relaxed" style={{ color: muted }}>
              {subText}
            </p>
            <div className="mt-8 divide-y border-y" style={{ borderColor: row(dark) }}>
              {cfg.services.map(([t, d], idx) => (
                <div key={t} className="flex items-center justify-between py-4">
                  <span className="text-[18px] font-bold" style={{ fontFamily: head }}>
                    0{idx + 1} · {t}
                  </span>
                  <span className="text-[14px]" style={{ color: muted }}>
                    {d}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-5 pt-4">{widget}</div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-12 items-center gap-10 px-14 pt-10">
            <div className="col-span-7">
              <span
                className="inline-block rounded-full px-4 py-2 text-[13px] font-semibold"
                style={{ background: `${accent}22`, color: accent }}
              >
                {cfg.kicker}
              </span>
              <h3
                className={`mt-6 text-[66px] font-bold leading-[1.02] tracking-tight ${
                  headItalic ? 'italic font-medium' : ''
                }`}
                style={{ fontFamily: head }}
              >
                {cfg.title}
              </h3>
              <p className="mt-5 max-w-[560px] text-[19px] leading-relaxed" style={{ color: muted }}>
                {subText}
              </p>
              <div className="mt-8 flex gap-3">
                <span
                  className="rounded-full px-7 py-4 text-[15px] font-semibold text-white"
                  style={{ background: accent }}
                >
                  {cfg.cta}
                </span>
                <span
                  className="rounded-full border px-7 py-4 text-[15px] font-semibold"
                  style={{ borderColor: dark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)' }}
                >
                  {cfg.nav[0]}
                </span>
              </div>
            </div>
            <div className="relative col-span-5 h-[420px]">
              <div
                className="absolute inset-0 rounded-[32px] transition-colors duration-500"
                style={{
                  background: `radial-gradient(circle at 30% 25%, ${accent}55, ${accent}12 60%, transparent), ${
                    dark ? '#181818' : '#F1ECE4'
                  }`,
                }}
              />
              <Icon className="absolute right-8 top-8 h-40 w-40 opacity-[0.14]" style={{ color: accent }} />
              <div className="absolute bottom-6 left-6 right-10">{widget}</div>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-5 px-14">
            {cfg.services.map(([t, d]) => (
              <div key={t} className="rounded-2xl px-6 py-5" style={{ background: row(dark) }}>
                <p className="text-[18px] font-bold" style={{ fontFamily: head }}>
                  {t}
                </p>
                <p className="mt-1 text-[14px]" style={{ color: muted }}>
                  {d}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

/* ---------------- Bölüm ---------------- */
export const BrandStudio: React.FC<{ lang: Lang }> = ({ lang }) => {
  const tr = lang === 'tr';
  const [sid, setSid] = useState('dugun');
  const cfg = SECTORS.find((s) => s.id === sid)!;
  const [name, setName] = useState('Yıldız');
  const [customSub, setCustomSub] = useState('');
  const [accent, setAccent] = useState(cfg.palette[0]);
  const [dark, setDark] = useState(false);
  const [fontStyle, setFontStyle] = useState<FontStyle>('classic');
  const [layout, setLayout] = useState<LayoutStyle>('split');
  const [viewMode, setViewMode] = useState<ViewMode>('both');
  const [flash, setFlash] = useState(0);
  const [ws, setWs] = useState<WidgetState>({
    avukatIdx: 1,
    disIdx: 2,
    dugunDay: 19,
    psikologMode: 0,
    diyetWater: 80,
    fizyoDone: [0, 1],
    surucuCls: 0,
  });

  useEffect(() => {
    setAccent(cfg.palette[0]);
    setCustomSub('');
  }, [sid]); // eslint-disable-line react-hooks/exhaustive-deps

  const secRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = secRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => {
        if (!e[0]?.isIntersecting) return;
        io.disconnect();
        import('@fontsource-variable/fraunces');
      },
      { rootMargin: '600px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => setFlash((f) => f + 1), [sid, dark, fontStyle, layout]);

  const look: Look = {
    cfg,
    name,
    customSub,
    accent,
    dark,
    fontStyle,
    layout,
    ws,
    setWs,
  };
  const nm = name.trim() || 'Yıldız';
  const layoutName =
    layout === 'split' ? 'Editoryal' : layout === 'centered' ? 'Merkezi' : 'Mimari';
  const fontName =
    fontStyle === 'classic' ? 'Klasik' : fontStyle === 'modern' ? 'Modern' : 'Editoryal İtalik';

  const send = () =>
    window.open(
      buildWhatsAppUrl(
        lang,
        `${tr ? 'Markamla önizleme' : 'Brand preview'}: ${nm} · ${cfg.label} · Düzen: ${layoutName} · Renk: ${accent} · ${
          dark ? 'Koyu' : 'Açık'
        } tema · Yazı: ${fontName}`
      ),
      '_blank',
      'noopener,noreferrer'
    );

  const chip = (on: boolean) =>
    `cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-all duration-300 ${
      on
        ? 'border-[#FF6B1E] bg-[#FF6B1E] text-white rw-keep-white shadow-[0_6px_18px_rgba(255,107,30,0.3)]'
        : 'border-white/15 text-white/75 hover:border-[#FF6B1E]/60 hover:text-white'
    }`;

  return (
    <section
      ref={secRef}
      id="markaniz"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#111111] py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-[#FF6B1E]/10 blur-[140px]"
      />
      <div className="relative mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="max-w-[820px]">
          <Reveal>
            <p className="rw-subtitle">
              <SparkleStar /> {tr ? 'Sitenizi şimdi görün' : 'See your site now'}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="rw-h2">
              {tr ? 'Adınızı yazın, ' : 'Type your name, '}
              <span className="text-[#FF6B1E]">
                {tr ? 'sitenizin ilk hâli anında belirsin.' : 'watch your site appear.'}
              </span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Kontroller */}
          <Reveal className="lg:col-span-4" delay={120}>
            <div className="rounded-[28px] border border-white/10 bg-[#161616] p-6 sm:p-7">
              <label className="block">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                  {tr ? 'İşletmenizin adı' : 'Business name'}
                </span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, 22))}
                  className="mt-2 w-full rounded-2xl border border-white/12 bg-[#0D0D0D] px-4 py-3.5 font-display text-xl font-bold text-white outline-none transition focus:border-[#FF6B1E]"
                  placeholder="Yıldız"
                />
              </label>

              <label className="mt-4 block">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                  {tr ? 'Kısa slogan (opsiyonel)' : 'Tagline (optional)'}
                </span>
                <input
                  value={customSub}
                  onChange={(e) => setCustomSub(e.target.value.slice(0, 80))}
                  className="mt-2 w-full rounded-xl border border-white/12 bg-[#0D0D0D] px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#FF6B1E]"
                  placeholder={cfg.sub}
                />
              </label>

              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                {tr ? 'Sektör' : 'Sector'}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {SECTORS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSid(s.id)}
                    className={chip(s.id === sid)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                {tr ? 'Taslak düzeni' : 'Layout'}
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(
                  [
                    ['split', tr ? 'Editoryal' : 'Editorial'],
                    ['centered', tr ? 'Merkezi' : 'Centered'],
                    ['minimal', tr ? 'Mimari' : 'Minimal'],
                  ] as [LayoutStyle, string][]
                ).map(([id, lbl]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setLayout(id)}
                    className={`rounded-xl border py-2 text-xs font-semibold transition ${
                      layout === id
                        ? 'border-[#FF6B1E] bg-[#FF6B1E] text-white rw-keep-white'
                        : 'border-white/12 text-white/70 hover:border-white/30'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                {tr ? 'Marka rengi' : 'Brand color'}
              </p>
              <div className="mt-2.5 flex items-center gap-3">
                {cfg.palette.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setAccent(c)}
                    aria-label={c}
                    className={`h-9 w-9 rounded-full transition-transform duration-300 ${
                      accent === c ? 'scale-110 ring-2 ring-[#FF6B1E] ring-offset-2' : 'hover:scale-105'
                    }`}
                    style={{ background: c }}
                  />
                ))}
                <label
                  title={tr ? 'Özel renk seç' : 'Custom color'}
                  className="relative grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/15 bg-[#0D0D0D] text-white/75 hover:border-[#FF6B1E]"
                >
                  <Palette className="h-4 w-4" />
                  <input
                    type="color"
                    value={accent}
                    onChange={(e) => setAccent(e.target.value)}
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                    {tr ? 'Tema' : 'Theme'}
                  </p>
                  <div
                    className="mt-2 grid grid-cols-2 rounded-full border border-white/12 p-1"
                    role="radiogroup"
                    aria-label={tr ? 'Tema' : 'Theme'}
                  >
                    {[false, true].map((opt) => (
                      <button
                        key={String(opt)}
                        type="button"
                        role="radio"
                        aria-checked={dark === opt}
                        onClick={() => setDark(opt)}
                        className={`flex items-center justify-center gap-1 rounded-full py-2 text-[12px] font-semibold transition-all duration-300 ${
                          dark === opt
                            ? 'bg-[#FF6B1E] text-white rw-keep-white'
                            : 'text-white/65 hover:text-white'
                        }`}
                      >
                        {opt ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                        {opt ? (tr ? 'Koyu' : 'Dark') : tr ? 'Açık' : 'Light'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                    {tr ? 'Yazı stili' : 'Type'}
                  </p>
                  <div className="mt-2 grid grid-cols-3 rounded-full border border-white/12 p-1">
                    {(
                      [
                        ['classic', 'Klasik'],
                        ['modern', 'Modern'],
                        ['editorial', 'İtalik'],
                      ] as [FontStyle, string][]
                    ).map(([id, lbl]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setFontStyle(id)}
                        className={`flex items-center justify-center rounded-full py-2 text-[11px] font-semibold transition-all ${
                          fontStyle === id
                            ? 'bg-[#FF6B1E] text-white rw-keep-white'
                            : 'text-white/65 hover:text-white'
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button type="button" onClick={send} className="rw-btn-one mt-7 w-full justify-center">
                <span className="relative z-10 flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />{' '}
                  {tr ? 'Bu taslakla teklif al' : 'Get a quote for this'}
                </span>
              </button>
              <p className="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-white/60">
                <Briefcase className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {tr
                  ? 'Etkileşimli bir ön izlemedir; sağdaki takvim, saat ve listelere tıklayarak deneyebilirsiniz.'
                  : 'Interactive preview — click dates, slots or items inside the mockup.'}
              </p>
            </div>
          </Reveal>

          {/* Önizleme Sahnesi (Site temasından izole) */}
          <Reveal className="order-first lg:order-none lg:col-span-8" delay={180}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                <Type className="h-3.5 w-3.5 text-[#FF6B1E]" />
                {nm} &bull; {cfg.label} &bull; {layoutName}
              </span>
              <div className="inline-flex rounded-full border border-white/12 bg-[#161616] p-1 text-xs">
                {(
                  [
                    ['both', tr ? 'Masaüstü + Mobil' : 'Both', null],
                    ['desktop', tr ? 'Masaüstü' : 'Desktop', Laptop],
                    ['mobile', tr ? 'Mobil' : 'Mobile', Smartphone],
                  ] as const
                ).map(([id, lbl, Ic]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewMode(id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition ${
                      viewMode === id
                        ? 'bg-[#FF6B1E] text-white rw-keep-white'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {Ic && <Ic className="h-3.5 w-3.5" />}
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`rw-preview-isolated relative pb-6 sm:pb-16 ${
                viewMode === 'both' ? 'lg:pr-24' : ''
              }`}
            >
              {viewMode !== 'mobile' && (
                <div className="hidden overflow-hidden rounded-[22px] bg-[#1a1a1a] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.45),0_0_0_1px_rgba(0,0,0,0.08)] sm:block">
                  <div className="flex items-center gap-1.5 border-b border-white/[0.08] bg-[#1a1a1a] px-4 py-3">
                    {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                      <span
                        key={c}
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: c }}
                      />
                    ))}
                    <span className="ml-3 flex-1 truncate rounded-md bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-white/60">
                      {nm
                        .toLocaleLowerCase('tr-TR')
                        .replace(/[^a-z0-9ğüşıöç]+/g, '')
                        .replace(
                          /[ğüşıöç]/g,
                          (c) =>
                            ({ ğ: 'g', ü: 'u', ş: 's', ı: 'i', ö: 'o', ç: 'c' } as Record<
                              string,
                              string
                            >)[c]
                        )}
                      .com.tr
                    </span>
                  </div>
                  <div key={`d-${flash}`} className="rw-studio-swap">
                    <Scaled w={1280} h={800}>
                      <MiniSite {...look} />
                    </Scaled>
                  </div>
                </div>
              )}

              {viewMode !== 'desktop' && (
                <div
                  className={`mx-auto w-[260px] rounded-[34px] bg-[#0a0a0a] p-2 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.12)] ${
                    viewMode === 'both' ? 'sm:absolute sm:-bottom-2 sm:right-0 sm:mx-0 sm:w-[190px]' : ''
                  }`}
                >
                  <div key={`m-${flash}`} className="rw-studio-swap overflow-hidden rounded-[27px]">
                    <Scaled w={390} h={820}>
                      <MiniSite {...look} mobile />
                    </Scaled>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
