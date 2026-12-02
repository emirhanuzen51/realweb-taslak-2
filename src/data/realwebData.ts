export type Lang = 'en' | 'tr';

export interface SectorDesign {
  id: string;
  variant: string;
  /**
   * Yeni bir tasarım canlıya alındığında yalnızca buraya "https://..." linkini ekleyin.
   * Boş bırakılan veya eklenmeyen tasarımlar stüdyoda şık "Hazırlanıyor / Konsept" kartı olarak görünür.
   */
  liveUrl?: string;
  en: {
    title: string;
    styleLabel: string;
    summary: string;
  };
  tr: {
    title: string;
    styleLabel: string;
    summary: string;
  };
}

export interface SectorCategory {
  id: string;
  index: string;
  en: {
    sector: string;
    shortLabel: string;
    tags: [string, string];
  };
  tr: {
    sector: string;
    shortLabel: string;
    tags: [string, string];
  };
  designs: SectorDesign[];
}

export interface ActiveDesignSelection {
  category: SectorCategory;
  design: SectorDesign;
}

export const BRAND = {
  name: 'RealWeb',
  suffix: 'Tasarım',
  email: 'info@realwebstudio.com',
  phoneDisplay: '+90 532 000 00 00',
  phoneHref: 'tel:+905320000000',
  whatsappNumber: '905320000000',
  // Kendi Instagram adresinizi buradan tek satırda güncelleyebilirsiniz:
  instagramHandle: '@realwebtasarim',
  instagramUrl: 'https://instagram.com/realwebtasarim',
};

export function buildWhatsAppUrl(lang: Lang, topic?: string): string {
  const text =
    lang === 'en'
      ? `Hello ${BRAND.name}, I am writing from your website.\n\nInterested in: ${
          topic || 'Corporate Web Design / Live Demo'
        }\nName & Company: `
      : `Merhaba ${BRAND.name}, web siteniz üzerinden yazıyorum.\n\nİlgilendiğim Proje / Tasarım: ${
          topic || 'Kurumsal Web Tasarım / Canlı Demo'
        }\nAd Soyad & Firma: `;
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * 7 SEKTÖR × ÇOKLU TASARIM KONSEPTİ ALTYAPISI
 * -------------------------------------------------------------------------
 * Yeni bir site linki hazır olduğunda ilgili sektörün altındaki `designs`
 * dizisinde `liveUrl: 'https://...'` eklemeniz yeterlidir.
 * Canlı sayaçlar, Stüdyo Sahnesi, Mobil Önizleme ve Tam Ekran Stüdyo
 * otomatik olarak güncellenir.
 */
export const SECTOR_CATEGORIES: SectorCategory[] = [
  {
    id: 'avukat',
    index: '01',
    en: {
      sector: 'Law Firm & Attorney',
      shortLabel: 'Law Firm',
      tags: ['Web Design', 'Corporate'],
    },
    tr: {
      sector: 'Avukat & Hukuk',
      shortLabel: 'Avukat',
      tags: ['Web Tasarım', 'Kurumsal'],
    },
    designs: [
      {
        id: 'avukat-01',
        variant: '01',
        liveUrl: 'https://burohukuk.netlify.app/',
        en: {
          title: 'Vance Law & Consultancy',
          styleLabel: 'Classic Prestige',
          summary:
            'Authoritative corporate law firm architecture featuring practice areas, counsel profile, and direct consultation flow.',
        },
        tr: {
          title: 'Hukuk & Danışmanlık Bürosu',
          styleLabel: 'Klasik Prestij',
          summary:
            'Baro ilkelerine uyumlu, uzmanlık alanları ve randevu iletişimini net sunan prestijli hukuk bürosu mimarisi.',
        },
      },
      {
        id: 'avukat-02',
        variant: '02',
        en: {
          title: 'Executive Legal Partners',
          styleLabel: 'Dark Editorial',
          summary:
            'High-contrast dark corporate identity tailored for commercial, criminal, and international arbitration law offices.',
        },
        tr: {
          title: 'Kurumsal Hukuk Ortaklığı',
          styleLabel: 'Koyu Editoryal',
          summary:
            'Ticaret, ceza ve kurumsal danışmanlık büroları için yüksek kontrastlı modern koyu tema hukuk vitrini.',
        },
      },
      {
        id: 'avukat-03',
        variant: '03',
        en: {
          title: 'Boutique Counsel Studio',
          styleLabel: 'Minimal Light',
          summary:
            'Clean editorial typography with fast case-evaluation forms, FAQ modules, and clear attorney credentials.',
        },
        tr: {
          title: 'Butik Avukatlık Ofisi',
          styleLabel: 'Minimal Aydınlık',
          summary:
            'Sade editoryal tipografi, hızlı ön görüşme formu ve şeffaf uzmanlık rehberiyle ferah ofis tasarımı.',
        },
      },
    ],
  },
  {
    id: 'dis-klinigi',
    index: '02',
    en: {
      sector: 'Dental Clinic',
      shortLabel: 'Dental Clinic',
      tags: ['Web Design', 'Healthcare'],
    },
    tr: {
      sector: 'Diş Hekimi & Klinik',
      shortLabel: 'Diş Kliniği',
      tags: ['Web Tasarım', 'Sağlık'],
    },
    designs: [
      {
        id: 'dis-01',
        variant: '01',
        liveUrl: 'https://baris-aktas-dis-klinigi.netlify.app/',
        en: {
          title: 'Barış Aktaş Dental Clinic',
          styleLabel: 'Clinical Trust',
          summary:
            'Clean, reassuring dental practice showcase with treatment guides, specialist profile, and instant appointment booking.',
        },
        tr: {
          title: 'Barış Aktaş Diş Kliniği',
          styleLabel: 'Klinik Güven',
          summary:
            'Tedavi rehberi, hekim profili ve tek dokunuşla online randevu akışına sahip güven veren diş kliniği arayüzü.',
        },
      },
      {
        id: 'dis-02',
        variant: '02',
        en: {
          title: 'Aesthetic Smile & Implant Studio',
          styleLabel: 'Modern Minimal',
          summary:
            'Focused on smile design, Hollywood smile galleries, multilingual health tourism flows, and WhatsApp intake.',
        },
        tr: {
          title: 'Estetik Gülüş & İmplant Merkezi',
          styleLabel: 'Modern Minimal',
          summary:
            'Gülüş tasarımı, öncesi-sonrası vitrini, sağlık turizmi dil desteği ve hızlı WhatsApp randevu odaklı yapı.',
        },
      },
      {
        id: 'dis-03',
        variant: '03',
        en: {
          title: 'Prime Oral Health Polyclinic',
          styleLabel: 'Luxury Dark',
          summary:
            'Multi-doctor dental polyclinic architecture highlighting technology, 3D imaging, and VIP patient experience.',
        },
        tr: {
          title: 'Ağız ve Diş Sağlığı Polikliniği',
          styleLabel: 'Lüks Poliklinik',
          summary:
            'Çok hekimli poliklinikler için ileri teknoloji, cihaz parkuru ve VIP hasta deneyimini öne çıkaran prestijli tasarım.',
        },
      },
    ],
  },
  {
    id: 'dugun-salonu',
    index: '03',
    en: {
      sector: 'Wedding Venue',
      shortLabel: 'Wedding Venue',
      tags: ['Web Design', 'Hospitality'],
    },
    tr: {
      sector: 'Düğün Salonu & Kır Bahçesi',
      shortLabel: 'Düğün Salonu',
      tags: ['Web Tasarım', 'Etkinlik'],
    },
    designs: [
      {
        id: 'dugun-01',
        variant: '01',
        liveUrl: 'https://nobel-dugun-salonu.vercel.app/',
        en: {
          title: 'NOBEL Wedding & Garden Complex',
          styleLabel: 'Grand Showcase',
          summary:
            'High-impact venue showcase highlighting open-air garden, ballroom, VIP terrace galleries, and date availability requests.',
        },
        tr: {
          title: 'NOBEL Düğün Kompleksi',
          styleLabel: 'Görkemli Vitrin',
          summary:
            'Kır bahçesi, balo salonu ve VIP teras galerilerini tarih sorgulama talepleriyle buluşturan görkemli mekân vitrini.',
        },
      },
      {
        id: 'dugun-02',
        variant: '02',
        en: {
          title: 'Botanical Garden & Events',
          styleLabel: 'Romantic Editorial',
          summary:
            'Soft editorial wedding venue experience crafted for open-air gardens, engagement parties, and banquet packages.',
        },
        tr: {
          title: 'Kır Bahçesi & Davet Alanı',
          styleLabel: 'Romantik Editoryal',
          summary:
            'Kır düğünü, nişan ve davet paketlerini sinematik fotoğraf galerileri ve hızlı tarih rezervasyonuyla sunan konsept.',
        },
      },
      {
        id: 'dugun-03',
        variant: '03',
        en: {
          title: 'Royal Ballroom & Convention',
          styleLabel: 'Gold & Black Luxury',
          summary:
            'Opulent ballroom presentation with capacity tables, 360° ambiance highlights, and instant price quote forms.',
        },
        tr: {
          title: 'Balo & Kongre Salonu',
          styleLabel: 'Altın & Siyah Lüks',
          summary:
            'Salon kapasite planları, menü seçenekleri ve anlık fiyat teklifi odaklı yüksek prestijli balo salonu tasarımı.',
        },
      },
    ],
  },
  {
    id: 'psikolog',
    index: '04',
    en: {
      sector: 'Psychologist & Therapy',
      shortLabel: 'Psychologist',
      tags: ['Web Design', 'Consultancy'],
    },
    tr: {
      sector: 'Psikolog & Danışmanlık',
      shortLabel: 'Psikolog',
      tags: ['Web Tasarım', 'Danışmanlık'],
    },
    designs: [
      {
        id: 'psikolog-01',
        variant: '01',
        liveUrl: 'https://psikolog-demoo.netlify.app/',
        en: {
          title: 'Clinical Psychology Practice',
          styleLabel: 'Calm Editorial',
          summary:
            'Calm editorial layout crafted for psychotherapy clinics with online session pathways and privacy-first inquiry flow.',
        },
        tr: {
          title: 'Klinik Psikolog & Terapi',
          styleLabel: 'Sakin Editoryal',
          summary:
            'Danışanlara güven veren sakin editoryal ritim, online seans yönlendirmesi ve gizlilik odaklı iletişim yapısı.',
        },
      },
      {
        id: 'psikolog-02',
        variant: '02',
        en: {
          title: 'Mind & Family Counseling Center',
          styleLabel: 'Warm Organic',
          summary:
            'Multi-therapist counseling center website featuring adult, child, and couples therapy modules with online booking.',
        },
        tr: {
          title: 'Aile ve Çift Danışmanlık Merkezi',
          styleLabel: 'Sıcak & Doğal',
          summary:
            'Bireysel, çift ve çocuk-ergen danışmanlığı sunan çok uzmanlı merkezler için yumuşak tonlu randevu platformu.',
        },
      },
      {
        id: 'psikolog-03',
        variant: '03',
        en: {
          title: 'Online Psychotherapy Portal',
          styleLabel: 'Minimal Focus',
          summary:
            'Conversion-focused personal psychologist site highlighting credentials, articles, and one-tap session scheduling.',
        },
        tr: {
          title: 'Online Psikoterapi Portalı',
          styleLabel: 'Minimal Odaklı',
          summary:
            'Online seans takvimi, uzman özgeçmişi ve bilgilendirici rehberlerle hızlı danışan kazanımı sağlayan modern yapı.',
        },
      },
    ],
  },
  {
    id: 'diyetisyen',
    index: '05',
    en: {
      sector: 'Dietitian & Wellness',
      shortLabel: 'Dietitian',
      tags: ['Web Design', 'Online Program'],
    },
    tr: {
      sector: 'Diyetisyen',
      shortLabel: 'Diyetisyen',
      tags: ['Web Tasarım', 'Online Takip'],
    },
    designs: [
      {
        id: 'diyetisyen-01',
        variant: '01',
        liveUrl: 'https://diyetisyen-demo-1.netlify.app/',
        en: {
          title: 'Nutrition & Dietitian Studio',
          styleLabel: 'Fresh Vitality',
          summary:
            'Science-backed nutrition portal presenting personalized programs, online coaching packages, and rapid client onboarding.',
        },
        tr: {
          title: 'Uzman Diyetisyen & Beslenme',
          styleLabel: 'Canlı & Modern',
          summary:
            'Bireysel, sporcu ve online beslenme programlarını anlaşılır paketlerle sunan yüksek dönüşümlü sağlık vitrini.',
        },
      },
      {
        id: 'diyetisyen-02',
        variant: '02',
        en: {
          title: 'Clinical Nutrition & Wellness Hub',
          styleLabel: 'Organic Minimal',
          summary:
            'Soft botanical palette with BMI calculator, transformation stories, and structured online diet plans.',
        },
        tr: {
          title: 'Klinik Beslenme & Sağlıklı Yaşam',
          styleLabel: 'Organik Minimal',
          summary:
            'Vücut kitle indeksi hesaplayıcı, danışan başarı hikâyeleri ve online takip paketlerini öne çıkaran zarif tasarım.',
        },
      },
      {
        id: 'diyetisyen-03',
        variant: '03',
        en: {
          title: 'Sports & Performance Nutrition',
          styleLabel: 'Dynamic Pro',
          summary:
            'High-energy layout built for athletic nutritionists, macro coaching, and recurring monthly digital programs.',
        },
        tr: {
          title: 'Sporcu Beslenmesi & Online Koçluk',
          styleLabel: 'Dinamik Pro',
          summary:
            'Sporcu beslenmesi, performans takibi ve aylık online danışmanlık paketleri için yüksek enerjili kurumsal vitrin.',
        },
      },
    ],
  },
  {
    id: 'fizyoterapist',
    index: '06',
    en: {
      sector: 'Physiotherapist',
      shortLabel: 'Physio',
      tags: ['Web Design', 'Rehabilitation'],
    },
    tr: {
      sector: 'Fizyoterapist',
      shortLabel: 'Fizyoterapist',
      tags: ['Web Tasarım', 'Rehabilitasyon'],
    },
    designs: [
      {
        id: 'fizyo-01',
        variant: '01',
        liveUrl: 'https://fizyoterapist-demoo.netlify.app/',
        en: {
          title: 'Physiotherapy & Movement Lab',
          styleLabel: 'Clinical Science',
          summary:
            'Evidence-based movement science and manual therapy showcase built for rapid evaluation booking and patient trust.',
        },
        tr: {
          title: 'Fizyoterapi & Hareket Bilimi',
          styleLabel: 'Bilimsel Klinik',
          summary:
            'Manuel terapi ve kişiye özel hareket programlarını bilimsel netlikle anlatan modern fizyoterapi platformu.',
        },
      },
      {
        id: 'fizyo-02',
        variant: '02',
        en: {
          title: 'Spine, Posture & Reformer Studio',
          styleLabel: 'Studio Wellness',
          summary:
            'Designed for physiotherapy + clinical pilates centers showcasing rehabilitation areas and trial session booking.',
        },
        tr: {
          title: 'Omurga Sağlığı & Klinik Pilates',
          styleLabel: 'Stüdyo Wellness',
          summary:
            'Fizyoterapi ve klinik pilates stüdyoları için skolyoz, postür analizi ve deneme seansı odaklı ferah mimari.',
        },
      },
      {
        id: 'fizyo-03',
        variant: '03',
        en: {
          title: 'Orthopedic Sports Rehab Center',
          styleLabel: 'Athletic Performance',
          summary:
            'Bold dark-accented rehabilitation hub focused on post-op recovery, sports injuries, and specialist credentials.',
        },
        tr: {
          title: 'Ortopedik & Sporcu Rehabilitasyon',
          styleLabel: 'Atletik Performans',
          summary:
            'Ameliyat sonrası rehabilitasyon, spor yaralanmaları ve manuel terapi protokollerini güçlü görsellerle sunan yapı.',
        },
      },
    ],
  },
  {
    id: 'surucu-kursu',
    index: '07',
    en: {
      sector: 'Driving Academy',
      shortLabel: 'Driving School',
      tags: ['Web Design', 'Web Software'],
    },
    tr: {
      sector: 'Sürücü Kursu',
      shortLabel: 'Sürücü Kursu',
      tags: ['Web Tasarım', 'Web Yazılım'],
    },
    designs: [
      {
        id: 'surucu-01',
        variant: '01',
        liveUrl: 'https://surucu-kursu-demoo.netlify.app/',
        en: {
          title: 'Next-Gen Driving School',
          styleLabel: 'Interactive System',
          summary:
            'Interactive driving school platform with license classes (B, A, A2, C), online mock exams, traffic signs, and fast enrollment.',
        },
        tr: {
          title: 'Yeni Nesil Sürücü Kursu',
          styleLabel: 'Etkileşimli Sistem',
          summary:
            'Ehliyet sınıfları, online deneme sınavı, trafik işaretleri ve hızlı ön kayıt akışına sahip modern eğitim sitesi.',
        },
      },
      {
        id: 'surucu-02',
        variant: '02',
        en: {
          title: 'VIP Driving & Simulator Academy',
          styleLabel: 'Modern Corporate',
          summary:
            'Focused on vehicle fleet showcase, private steering lessons, exam dates calendar, and instant WhatsApp registration.',
        },
        tr: {
          title: 'VIP Sürücü & Direksiyon Akademisi',
          styleLabel: 'Modern Kurumsal',
          summary:
            'Eğitim araç filosu, özel direksiyon dersi paketleri ve sınav takvimini öne çıkaran yüksek kayıt dönüşümlü vitrin.',
        },
      },
      {
        id: 'surucu-03',
        variant: '03',
        en: {
          title: 'Express License Registration Hub',
          styleLabel: 'Conversion First',
          summary:
            'High-speed mobile registration experience built for Google Ads campaigns, fee calculators, and same-day callbacks.',
        },
        tr: {
          title: 'Hızlı Ehliyet Kayıt Platformu',
          styleLabel: 'Dönüşüm Odaklı',
          summary:
            'Google Ads kampanyaları için optimize edilmiş, hızlı ön kayıt ve ehliyet sınıfı rehberi sunan mobil öncelikli tasarım.',
        },
      },
    ],
  },
];

export const TOTAL_SECTORS = SECTOR_CATEGORIES.length;
export const TOTAL_DESIGNS = SECTOR_CATEGORIES.reduce(
  (sum, cat) => sum + cat.designs.length,
  0
);
export const LIVE_DESIGNS_COUNT = SECTOR_CATEGORIES.reduce(
  (sum, cat) => sum + cat.designs.filter((d) => Boolean(d.liveUrl)).length,
  0
);

export function getPrimaryDesign(category: SectorCategory): SectorDesign {
  return category.designs.find((d) => Boolean(d.liveUrl)) || category.designs[0];
}

export function getDefaultSelection(): ActiveDesignSelection {
  const category = SECTOR_CATEGORIES[0];
  return { category, design: getPrimaryDesign(category) };
}

export const COPY = {
  en: {
    nav: {
      home: 'Home',
      references: 'Live Studio',
      services: 'Services',
      corporate: 'Corporate',
      about: 'About Us',
      contact: 'Contact',
      quote: 'Get a Quote',
    },
    hero: {
      titleTop: 'Corporate Web',
      titleBottom: 'Design Agency',
      desc: `As a professional web design agency, we deliver corporate web design, custom software, and ${TOTAL_DESIGNS} curated design concepts across ${TOTAL_SECTORS} sectors — with multiple tailored alternatives for every industry.`,
      cta: 'Explore Live Studio',
      secondaryCta: 'Our Services',
      circleText: `LIVE STUDIO · ${TOTAL_SECTORS} SECTORS · `,
      stripLabel: `${TOTAL_SECTORS} SECTORS · ${TOTAL_DESIGNS} DESIGN CONCEPTS`,
      stripHint: 'Select a sector to launch in studio ↓',
      stripCountUnit: 'designs',
    },
    projects: {
      eyebrow: `${TOTAL_SECTORS} Sectors · Multiple Designs Each`,
      titleStart: 'Interactive Live',
      titleAccent: 'Sector Studio',
      cta: 'Open Fullscreen Studio',
      previewBtn: 'Fullscreen Studio',
      visitBtn: 'Visit Site',
      customizeBtn: 'Customize This',
      dualMode: 'Desktop + Mobile',
      desktopMode: 'Desktop',
      mobileMode: 'Mobile',
      liveBadge: 'LIVE',
      upcomingBadge: 'COMING SOON',
      designLabel: 'Design',
      designsCountSuffix: 'Designs',
      selectorHint: 'Select sector & concept',
      upcomingTitle: 'Alternative Concept Ready to Deploy',
      upcomingDesc:
        'This alternative design concept is currently being prepared for live preview. Request early access or preview our live design 01 for this sector.',
      upcomingCta: 'Request This Concept',
      backToLiveBtn: 'View Live Design 01',
    },
    services: {
      eyebrow: 'Our Services',
      titleStart: 'Helping You Succeed Through',
      titleAccent: 'Focused Digital Services',
      viewDetails: 'Get Quote',
      items: [
        {
          num: '1',
          badge: '3–5 Days Launch',
          title: 'Web Design',
          desc: 'Modern, conversion-focused corporate web interfaces crafted for speed, mobile excellence, and lasting brand authority.',
          deliverables: ['UI/UX Design', 'Mobile-First', 'Technical SEO'],
        },
        {
          num: '2',
          badge: 'Custom Architecture',
          title: 'Web Software',
          desc: 'Scalable custom web software, management panels, and automated booking engines engineered for your workflow.',
          deliverables: ['Admin Panel', 'Booking Engine', 'Custom API'],
        },
        {
          num: '3',
          badge: 'ROAS Driven',
          title: 'Google Ads Management',
          desc: 'Data-backed search and display campaigns engineered to turn high-intent searches into measurable client inquiries.',
          deliverables: ['Search Ads', 'Conversion Tracking', 'ROI Optimization'],
        },
      ],
    },
    about: {
      eyebrow: 'About Us & Why Us',
      titleStart: 'Not Generic Templates,',
      titleAccent: 'Live-Proven Digital Architecture.',
      desc: `We focus strictly on what drives measurable business growth: high-speed corporate web design, custom web software, and ROI-driven Google Ads — backed by 2–3 distinct design concepts for each of our ${TOTAL_SECTORS} core industries.`,
      cta: 'See How We Work',
      trustNote: 'Free SSL · Technical SEO · 24/7 Support Included',
      metrics: [
        { val: `${LIVE_DESIGNS_COUNT}`, label: 'Live Demos' },
        { val: `${TOTAL_SECTORS}`, label: 'Core Sectors' },
        { val: `${TOTAL_DESIGNS}`, label: 'Design Concepts' },
        { val: '3–5', label: 'Days to Launch' },
      ],
      comparison: {
        traditionalTitle: 'Traditional Web Agencies',
        traditionalTag: 'Standard Process',
        traditionalPoints: [
          'Uncertain 4–6 week delivery timelines and constant delays',
          'Paying upfront without ever seeing a live working site first',
          'Heavy, slow pre-made themes that break and hurt Google rankings',
          'One-size-fits-all layout recycled across completely different businesses',
        ],
        realwebTitle: 'The RealWeb Studio Edge',
        realwebTag: 'Recommended Standard',
        realwebPoints: [
          'Turnkey launch tailored to your brand in just 3–5 business days',
          'Test real Desktop & Mobile live demos inside our Studio before ordering',
          'Mobile-first, fast-loading clean modern code with built-in technical SEO',
          '2–3 distinct visual concepts per sector so your brand stands apart',
        ],
      },
    },
    process: {
      eyebrow: 'Working Process',
      titleStart: 'From Concept Selection to Launch:',
      titleAccent: '3–5 Business Days',
      summaryBadge: 'Total Timeline: 3–5 Business Days',
      summarySub: 'Transparent Day-by-Day Roadmap',
      steps: [
        {
          num: '01',
          day: 'Day 1',
          title: 'Concept & Content',
          desc: 'Pick your preferred design concept from our Live Studio and share your logo, visuals, and service details.',
          output: 'Concept Confirmed',
        },
        {
          num: '02',
          day: 'Day 2–3',
          title: 'Brand Customization',
          desc: 'We adapt your brand colors, copy, WhatsApp, and booking flows with clean high-speed code.',
          output: 'Mobile & Speed Tuned',
        },
        {
          num: '03',
          day: 'Day 4',
          title: 'Live Test & Revisions',
          desc: 'Receive your private live preview link to inspect Desktop & Mobile experiences and finalize tweaks.',
          output: 'Live Preview Link',
        },
        {
          num: '04',
          day: 'Day 5',
          title: 'Launch, SSL & Support',
          desc: 'We publish on your custom domain with SSL and technical SEO ready — backed by ongoing 24/7 support.',
          output: 'Turnkey Go-Live',
        },
      ],
    },
    faq: {
      eyebrow: 'Faqs',
      titleStart: 'Have Questions in Your Mind?',
      titleAccent: 'Get the Answers Now',
      sub: 'Everything you need to know about our multi-concept sector designs, launch timeline, and ongoing technical support.',
      supportBadge: 'AVG. REPLY: 2 MIN',
      supportTitle: 'Have a specific question about your sector?',
      supportDesc:
        'Message our team directly on WhatsApp and get instant answers on pricing, timeline, or custom features.',
      supportCta: 'Ask on WhatsApp',
      items: [
        {
          q: 'Why do you offer 2–3 different designs for each sector?',
          a: 'Every business has a unique brand personality. By crafting multiple distinct design concepts per sector (such as Classic Prestige, Modern Minimal, and Dark Editorial), you can pick the exact visual tone that matches your audience.',
        },
        {
          q: 'What services does RealWeb offer?',
          a: 'We provide corporate web design, multi-concept sector web systems (law, dental, wedding venues, psychology, dietitian, physiotherapy, driving schools), custom web software, technical SEO, and Google Ads management.',
        },
        {
          q: 'Do you only build websites?',
          a: 'No. Beyond corporate websites, we also develop custom web software, online booking modules, management panels, and ROI-focused Google Ads management.',
        },
        {
          q: 'Can I preview my sector website before ordering?',
          a: 'Yes! You can switch between sectors and design variants right inside our Interactive Live Studio above, testing both Desktop and Mobile layouts before we customize one for your brand.',
        },
        {
          q: 'Are all websites mobile-friendly and SEO-optimized?',
          a: 'Every project is engineered mobile-first with clean semantic HTML, fast asset delivery, SSL security, and technical SEO foundations so your brand ranks strongly on Google.',
        },
        {
          q: 'How fast can my customized website go live?',
          a: 'Once you share your logo, visuals, and service details, we customize your chosen design concept and launch on your custom domain within 3 to 5 business days.',
        },
      ],
    },
    ctaBanner: {
      eyebrow: 'Start Today',
      titleStart: 'Choose Your Sector & Design, Go Live',
      titleAccent: 'Under Your Brand in 3–5 Days',
      desc: 'Pick your favorite design concept from our 7 sectors — we customize it with your logo, brand colors, content, and domain, delivered turnkey.',
      primaryBtn: 'Send Instant Quote via WhatsApp',
      whatsappBtn: 'Chat on WhatsApp',
      formTitle: 'Fast Project Request',
      formSub: 'Takes 30 seconds — opens directly in WhatsApp.',
      namePlaceholder: 'Your Full Name',
      companyPlaceholder: 'Company / Clinic / Brand',
      notePlaceholder: 'Briefly share your goals or preferred design (optional)...',
      customOption: 'Custom Web Project',
      badges: [
        '3–5 Business Days Delivery',
        '2–3 Concepts Per Sector',
        'Free SSL & Technical SEO',
      ],
    },
    footer: {
      talkTop: 'Let’s Talk',
      talkBottom: 'Work Together',
      talkDesc:
        'Corporate web design, custom software, and ROI-driven Google Ads tailored for high-trust service businesses.',
      hoursLabel: 'Mon – Sat · 09:00 – 21:00',
      quickLink: 'Page Flow',
      policies: 'Policies',
      solutions: `${TOTAL_SECTORS} Sector Categories`,
      policyList: [
        'Personal Data Protection Text',
        'Privacy Policy',
        'Cookie Policy',
        'Distance Sales Agreement',
        'Cancellation & Refund Policy',
      ],
      copyright:
        '© Copyright 2026 Corporate Web Design Agency — All Rights Reserved.',
    },
  },
  tr: {
    nav: {
      home: 'Anasayfa',
      references: 'Canlı Stüdyo',
      services: 'Hizmetler',
      corporate: 'Kurumsal',
      about: 'Hakkımızda',
      contact: 'İletişim',
      quote: 'Teklif Al',
    },
    hero: {
      titleTop: 'Kurumsal Web',
      titleBottom: 'Tasarım Ajansı',
      desc: `Profesyonel web tasarım ajansı olarak ${TOTAL_SECTORS} ana sektörde her kategori için 2–3 farklı tasarım alternatifiyle toplam ${TOTAL_DESIGNS} konsept sunuyoruz. Markanıza en uygun tasarımı seçin, 3–5 günde yayına alalım.`,
      cta: 'Canlı Stüdyoyu İncele',
      secondaryCta: 'Hizmetlerimiz',
      circleText: `CANLI STÜDYO · ${TOTAL_SECTORS} SEKTÖR · `,
      stripLabel: `${TOTAL_SECTORS} SEKTÖR · ${TOTAL_DESIGNS} TASARIM KONSEPTİ`,
      stripHint: 'Stüdyoda canlı incelemek için sektör seçin ↓',
      stripCountUnit: 'tasarım',
    },
    projects: {
      eyebrow: `${TOTAL_SECTORS} Sektör · Her Kategoriye Çoklu Tasarım`,
      titleStart: 'İnteraktif Canlı',
      titleAccent: 'Sektör Stüdyosu',
      cta: 'Tam Ekran Stüdyoyu Aç',
      previewBtn: 'Tam Ekran Stüdyo',
      visitBtn: 'Siteye Git',
      customizeBtn: 'Markama Uyarla',
      dualMode: 'Masaüstü + Mobil',
      desktopMode: 'Masaüstü',
      mobileMode: 'Mobil',
      liveBadge: 'CANLI',
      upcomingBadge: 'HAZIRLANIYOR',
      designLabel: 'Tasarım',
      designsCountSuffix: 'Tasarım',
      selectorHint: 'Sektör ve tasarım seçin',
      upcomingTitle: 'Alternatif Tasarım Konsepti Hazırlanıyor',
      upcomingDesc:
        'Bu sektör için hazırladığımız alternatif tasarım yakında canlı önizlemeye açılacak. Dilerseniz bu konsept için erken bilgi alabilir veya canlı 01 numaralı tasarımı hemen inceleyebilirsiniz.',
      upcomingCta: 'Bu Konsept İçin Bilgi Al',
      backToLiveBtn: 'Canlı Tasarım 01’i Gör',
    },
    services: {
      eyebrow: 'Hizmetlerimiz',
      titleStart: 'Odaklı Dijital Hizmetlerle',
      titleAccent: 'Başarınıza Güç Katıyoruz',
      viewDetails: 'Teklif Al',
      items: [
        {
          num: '1',
          badge: '3–5 Gün Teslim',
          title: 'Web Tasarım',
          desc: 'Yüksek açılış hızı, mobil öncelikli deneyim ve kurumsal prestij odağında dönüşüm getiren modern web arayüzleri tasarlıyoruz.',
          deliverables: ['UI/UX Tasarım', 'Mobil Öncelikli', 'Teknik SEO'],
        },
        {
          num: '2',
          badge: 'Özel Altyapı',
          title: 'Web Yazılım',
          desc: 'İş süreçlerinize özel yönetim panelleri, online randevu sistemleri ve hızlı web otomasyon yazılımları geliştiriyoruz.',
          deliverables: ['Yönetim Paneli', 'Randevu Sistemi', 'Özel Otomasyon'],
        },
        {
          num: '3',
          badge: 'Getiri Odaklı',
          title: 'Google Ads Yönetimi',
          desc: 'Doğru arama niyetine sahip potansiyel müşterileri ölçülebilir telefon ve WhatsApp taleplerine dönüştüren reklam yönetimi.',
          deliverables: ['Arama Ağı', 'Dönüşüm Takibi', 'Bütçe Optimizasyonu'],
        },
      ],
    },
    about: {
      eyebrow: 'Hakkımızda & Neden Biz?',
      titleStart: 'Sıradan Şablon Değil,',
      titleAccent: 'Canlı Kanıtlı Dijital Mimari.',
      desc: `İşletmelerin dijitalde doğrudan müşteri kazanmasına odaklanıyoruz. Yüksek hızlı kurumsal web tasarım, özel web yazılım ve performans odaklı Google Ads yönetimiyle — ${TOTAL_SECTORS} sektörde her kategori için 2–3 farklı tasarım alternatifi üretiyoruz.`,
      cta: 'Çalışma Sürecimizi Gör',
      trustNote: 'Ücretsiz SSL · Teknik SEO · 7/24 Teknik Destek Dahil',
      metrics: [
        { val: `${LIVE_DESIGNS_COUNT}`, label: 'Yayında Demo' },
        { val: `${TOTAL_SECTORS}`, label: 'Uzman Sektör' },
        { val: `${TOTAL_DESIGNS}`, label: 'Tasarım Konsepti' },
        { val: '3–5', label: 'İş Günü Yayın' },
      ],
      comparison: {
        traditionalTitle: 'Geleneksel Web Ajansları',
        traditionalTag: 'Klasik Süreç',
        traditionalPoints: [
          '4–6 hafta süren belirsiz teslim takvimi ve sürekli gecikmeler',
          'Ödeme yapmadan nasıl bir site çıkacağını canlı görememe riski',
          'Yavaş açılan, sürekli bakım isteyen ağır hazır şablonlar',
          'Her sektöre aynı tek tip kurgu, sınırlı tasarım alternatifi',
        ],
        realwebTitle: 'RealWeb Stüdyo Farkı',
        realwebTag: 'Önerilen Standart',
        realwebPoints: [
          '3–5 iş gününde logonuz ve içeriklerinizle anahtar teslim yayın',
          'Karar vermeden önce İnteraktif Stüdyo’da canlı masaüstü & mobil test',
          'Mobil öncelikli, hızlı açılan temiz modern kod ve hazır teknik SEO altyapısı',
          '7 sektörde her kategori için 2–3 farklı kurumsal tasarım seçeneği',
        ],
      },
    },
    process: {
      eyebrow: 'Çalışma Sürecimiz',
      titleStart: 'Sektörünüzü Seçmenizden Yayına:',
      titleAccent: '3–5 İş Günü',
      summaryBadge: 'Toplam Süre: 3–5 İş Günü',
      summarySub: 'Şeffaf Gün-Gün Teslim Yol Haritası',
      steps: [
        {
          num: '01',
          day: '1. Gün',
          title: 'Konsept & İçerik',
          desc: 'Canlı Stüdyo’dan beğendiğiniz tasarımı seçersiniz; logo, görsel ve hizmet bilgileriniz hızlıca alınır.',
          output: 'Konsept Onayı',
        },
        {
          num: '02',
          day: '2–3. Gün',
          title: 'Markanıza Uyarlama',
          desc: 'Kurumsal renkleriniz, içerikleriniz, WhatsApp ve randevu akışları temiz ve hızlı kodla uyarlanır.',
          output: 'Mobil & Hız Optimizasyonu',
        },
        {
          num: '03',
          day: '4. Gün',
          title: 'Canlı Test & Revize',
          desc: 'Size özel test linki açılır; masaüstü ve mobilde birlikte inceleyip son dokunuşları netleştiririz.',
          output: 'Canlı Önizleme Linki',
        },
        {
          num: '04',
          day: '5. Gün',
          title: 'Yayın, SSL & Destek',
          desc: 'Alan adınızda SSL ve teknik SEO hazır biçimde yayına alınır, 7/24 teknik destek süreci başlar.',
          output: 'Anahtar Teslim Yayın',
        },
      ],
    },
    faq: {
      eyebrow: 'S.S.S.',
      titleStart: 'Aklınızda Sorular mı Var?',
      titleAccent: 'Yanıtlarını Hemen Alın',
      sub: 'Çoklu sektör tasarımlarımız, 3–5 günlük teslim sürecimiz ve teknik destek kapsamımız hakkında en sık sorulan sorular.',
      supportBadge: 'ORT. YANIT: 2 DK',
      supportTitle: 'Sektörünüzle ilgili özel bir sorunuz mu var?',
      supportDesc:
        'Fiyatlandırma, teslim süresi veya özel modül talepleriniz için WhatsApp’tan doğrudan yazın, hemen yanıtlayalım.',
      supportCta: 'WhatsApp’tan Sor',
      items: [
        {
          q: 'Neden her sektör için 2–3 farklı tasarım alternatifi sunuyorsunuz?',
          a: 'Her işletmenin hitap ettiği kitle ve marka kimliği farklıdır. Her kategoride Klasik Prestij, Modern Minimal ve Koyu Editoryal gibi alternatifler hazırlayarak markanıza en yakın dili seçmenizi sağlıyoruz.',
        },
        {
          q: 'Hangi web tasarım ve yazılım hizmetlerini sunuyorsunuz?',
          a: 'Kurumsal web tasarım, 7 sektör için çoklu tasarım konseptleri (avukat, diş kliniği, düğün salonu, psikolog, diyetisyen, fizyoterapist, sürücü kursu), özel web yazılım, teknik SEO ve Google Ads yönetimi sunuyoruz.',
        },
        {
          q: 'Sadece web sitesi mi yapıyorsunuz?',
          a: 'Hayır. Kurumsal web tasarımın yanında özel otomasyon yazılımları, yönetim panelleri, online randevu modülleri ve dönüşüm odaklı Google Ads yönetimi desteği de sağlıyoruz.',
        },
        {
          q: 'Sipariş vermeden önce sektör demomu canlı inceleyebilir miyim?',
          a: 'Evet! Yukarıdaki İnteraktif Canlı Stüdyo üzerinden sektörünüzü ve tasarım varyantını seçerek hem masaüstü hem mobil görünümü hemen test edebilirsiniz.',
        },
        {
          q: 'Siteler mobil uyumlu ve SEO dostu mu?',
          a: 'Tüm projelerimiz mobil öncelikli, yüksek açılış hızına sahip, SSL korumalı ve Google aramalarına tam uyumlu teknik SEO standartlarıyla teslim edilir.',
        },
        {
          q: 'Markama özel uyarlanan sitem kaç günde yayına girer?',
          a: 'Logo, görsel ve hizmet bilgileriniz iletildikten sonra seçtiğiniz tasarım konsepti markanıza uyarlanarak ortalama 3 ila 5 iş günü içinde alan adınızda yayına alınır.',
        },
      ],
    },
    ctaBanner: {
      eyebrow: 'Hemen Başlayalım',
      titleStart: 'Sektörünüzü ve Tasarımınızı Seçin,',
      titleAccent: '3–5 İş Gününde Yayına Alalım',
      desc: '7 sektördeki çoklu tasarım alternatiflerimizden markanıza en uygun olanı seçin; logonuz, kurumsal renkleriniz ve alan adınızla anahtar teslim yayına hazırlayalım.',
      primaryBtn: 'WhatsApp’tan Hemen Teklif Al',
      whatsappBtn: 'WhatsApp’tan Hemen Yazın',
      formTitle: 'Hızlı Teklif Formu',
      formSub: '30 saniyede doldurun — doğrudan WhatsApp’ta açılsın.',
      namePlaceholder: 'Adınız Soyadınız',
      companyPlaceholder: 'Firma / Klinik / Büro Adı',
      notePlaceholder: 'İlgilendiğiniz tasarım veya kısaca beklentiniz (opsiyonel)...',
      customOption: 'Özel Web Projesi',
      badges: [
        '3–5 İş Gününde Anahtar Teslim',
        'Her Sektöre 2–3 Tasarım Alternatifi',
        'Ücretsiz SSL & Teknik SEO',
      ],
    },
    footer: {
      talkTop: 'Konuşalım',
      talkBottom: 'Birlikte Çalışalım',
      talkDesc:
        'Kurumsal web tasarım, özel web yazılım ve dönüşüm odaklı Google Ads yönetimiyle markanızı dijitalde büyütüyoruz.',
      hoursLabel: 'Pzt – Cmt · 09:00 – 21:00',
      quickLink: 'Sayfa Akışı',
      policies: 'Politikalar',
      solutions: `${TOTAL_SECTORS} Sektör Kategorisi`,
      policyList: [
        'KVKK Aydınlatma Metni',
        'Gizlilik Politikası',
        'Çerez Politikası',
        'Mesafeli Satış Sözleşmesi',
        'İptal ve İade Politikası',
      ],
      copyright:
        '© Telif Hakkı 2026 Kurumsal Web Tasarım Ajansı — Tüm Hakları Saklıdır.',
    },
  },
} as const;
