import { Lang } from './realwebData';

export interface SectorPageDetail {
  slug: string;
  en: {
    seoTitle: string;
    heroTitle: string;
    heroAccent: string;
    heroSub: string;
    highlights: { title: string; desc: string }[];
  };
  tr: {
    seoTitle: string;
    heroTitle: string;
    heroAccent: string;
    heroSub: string;
    highlights: { title: string; desc: string }[];
  };
}

export const SECTOR_PAGE_DETAILS: Record<string, SectorPageDetail> = {
  avukat: {
    slug: 'avukat-web-tasarim',
    tr: {
      seoTitle: 'Avukat & Hukuk Bürosu Web Tasarım — RealWeb Tasarım',
      heroTitle: 'Avukat ve Hukuk Büroları İçin',
      heroAccent: 'Prestijli Web Tasarım',
      heroSub:
        'Türkiye Barolar Birliği reklam yasağı yönetmeliğine uyumlu, kurumsal güven veren, uzmanlık alanlarınızı net biçimde sergileyen 3 özel hukuk bürosu tasarım konsepti.',
      highlights: [
        {
          title: 'Baro İlkeleri Gözetilerek',
          desc: 'Abartısız, bilgilendirici, kurumsal güveni öne çıkaran editoryal tasarım dili.',
        },
        {
          title: 'Uzmanlık Alanları Mimarisi',
          desc: 'Aile, ceza, ticaret, iş ve miras hukuku başlıklarını anlaşılır sayfalarla sunun.',
        },
        {
          title: 'Avukat & Ekip Profilleri',
          desc: 'Kurucu ve ortak avukatların akademik geçmişini ve uzmanlıklarını şık kartlarla aktarın.',
        },
        {
          title: 'Hızlı Ön Görüşme & WhatsApp',
          desc: 'Müvekkil adaylarının tek tıkla ofisinize ulaşmasını sağlayan gizlilik odaklı iletişim akışı.',
        },
        {
          title: 'Hukuki Makale & S.S.S. Altyapısı',
          desc: 'Google aramalarında uzmanlık alanlarınızda öne çıkmanızı sağlayan teknik SEO yapısı.',
        },
        {
          title: '3–5 İş Gününde Anahtar Teslim',
          desc: 'Beğendiğiniz konsepti ofisinizin logosu ve bilgileriyle 3–5 günde alan adınızda yayına alıyoruz.',
        },
      ],
    },
    en: {
      seoTitle: 'Law Firm & Attorney Web Design — RealWeb Studio',
      heroTitle: 'Authoritative Web Design for',
      heroAccent: 'Law Firms & Attorneys',
      heroSub:
        'Three refined legal web architectures crafted for ethical compliance, institutional credibility, practice area clarity, and seamless client consultation.',
      highlights: [
        {
          title: 'Ethical & Compliant Aesthetics',
          desc: 'Restrained, dignified editorial presentation aligned with bar association standards.',
        },
        {
          title: 'Practice Areas Architecture',
          desc: 'Present corporate, family, litigation, and arbitration practices with clear hierarchy.',
        },
        {
          title: 'Attorney & Partner Profiles',
          desc: 'Showcase counsel credentials, bar admissions, and legal publications with authority.',
        },
        {
          title: 'Direct Consultation Flow',
          desc: 'Privacy-first inquiry forms and instant phone/WhatsApp connections for urgent inquiries.',
        },
        {
          title: 'Technical Legal SEO',
          desc: 'Fast-loading semantic structure engineered to capture high-intent local legal searches.',
        },
        {
          title: '3–5 Business Days Launch',
          desc: 'Pick your preferred concept and go live on your custom domain within 3–5 days.',
        },
      ],
    },
  },
  'dis-klinigi': {
    slug: 'dis-klinigi-web-tasarim',
    tr: {
      seoTitle: 'Diş Kliniği & Diş Hekimi Web Tasarım — RealWeb Tasarım',
      heroTitle: 'Diş Klinikleri ve Hekimler İçin',
      heroAccent: 'Hasta Güveni Odaklı Web Tasarım',
      heroSub:
        'İmplant, gülüş tasarımı ve ortodonti tedavilerinizi anlaşılır biçimde sunan, tek dokunuşla online randevu ve sağlık turizmi dil desteğine hazır 3 özel klinik konsepti.',
      highlights: [
        {
          title: 'Tedavi & İşlem Rehberi',
          desc: 'İmplant, zirkonyum, lamine ve ortodonti süreçlerini hastanın anlayacağı sade dille aktarın.',
        },
        {
          title: 'Tek Dokunuşla Online Randevu',
          desc: 'Mobilden gelen hastaların 15 saniyede WhatsApp veya form üzerinden randevu alması.',
        },
        {
          title: 'Hekim & Klinik Tanıtımı',
          desc: 'Sterilizasyon standartları, cihaz teknolojisi ve hekim uzmanlıklarını güvenle sergileyin.',
        },
        {
          title: 'Sağlık Turizmine Hazır Çoklu Dil',
          desc: 'İngilizce, Almanca veya Arapça dil geçişlerine hazır yüksek dönüşümlü altyapı.',
        },
        {
          title: 'Google Harita & Yerel SEO',
          desc: 'Bulunduğunuz il ve ilçedeki diş kliniği aramalarında üst sıralara uygun teknik SEO.',
        },
        {
          title: 'Hızlı Mobil Açılış',
          desc: 'Akıllı telefonlarda anında açılan, reklam bütçenizi boşa harcamayan modern kodlama.',
        },
      ],
    },
    en: {
      seoTitle: 'Dental Clinic Web Design — RealWeb Studio',
      heroTitle: 'Patient-Trust Web Design for',
      heroAccent: 'Dental Clinics & Practices',
      heroSub:
        'Three tailored dental clinic concepts built for implantology, smile design, multilingual dental tourism, and frictionless mobile appointment booking.',
      highlights: [
        {
          title: 'Clear Treatment Guides',
          desc: 'Educate patients on implants, veneers, aligners, and aesthetic dentistry effortlessly.',
        },
        {
          title: 'One-Tap Mobile Booking',
          desc: 'Convert smartphone visitors into scheduled appointments via instant WhatsApp & forms.',
        },
        {
          title: 'Specialist & Tech Showcase',
          desc: 'Highlight medical credentials, sterilization protocols, and 3D digital imaging gear.',
        },
        {
          title: 'Dental Tourism Multilingual Ready',
          desc: 'Seamless language switch architecture for international patient acquisition.',
        },
        {
          title: 'Local Google Maps & SEO',
          desc: 'Engineered to rank for high-intent local dental treatments in your city.',
        },
        {
          title: 'Fast Mobile Loading',
          desc: 'Lightning-fast loading engineered to maximize your Google Ads ROI.',
        },
      ],
    },
  },
  'dugun-salonu': {
    slug: 'dugun-salonu-web-tasarim',
    tr: {
      seoTitle: 'Düğün Salonu & Kır Bahçesi Web Tasarım — RealWeb Tasarım',
      heroTitle: 'Düğün Salonları ve Kır Bahçeleri İçin',
      heroAccent: 'Görkemli Mekân Web Tasarımı',
      heroSub:
        'Balo salonu, kır bahçesi, VIP teras galerilerinizi ve düğün paketlerinizi büyüleyici görsellerle sergileyip anlık tarih müsaitliği toplayan 3 özel mekân konsepti.',
      highlights: [
        {
          title: 'Sinematik Salon & Bahçe Galerileri',
          desc: 'Kır bahçesi, kapalı balo salonu ve gelin yolu detaylarını yüksek çözünürlükle sunun.',
        },
        {
          title: 'Hızlı Tarih & Fiyat Sorgulama',
          desc: 'Çiftlerin tarih ve davetli sayısını seçerek doğrudan WhatsApp’tan fiyat istemesi.',
        },
        {
          title: 'Kapasite & Paket Karşılaştırma',
          desc: 'Yemekli, kokteylli, kına ve nişan paketlerini şeffaf kartlarla kolayca kıyaslatın.',
        },
        {
          title: 'Konum & Yol Tarifi Entegrasyonu',
          desc: 'Davetlilerin ve çiftlerin tek tıkla navigasyon başlatmasını sağlayan harita modülü.',
        },
        {
          title: 'Instagram & Video Uyumu',
          desc: 'Güncel düğün organizasyonlarınızı ve tanıtım videolarınızı akıcı biçimde sergileyin.',
        },
        {
          title: 'Sezon Öncesi 3–5 Günde Yayın',
          desc: 'Düğün sezonu taleplerini kaçırmadan 3–5 iş gününde eksiksiz yayına geçin.',
        },
      ],
    },
    en: {
      seoTitle: 'Wedding Venue & Garden Web Design — RealWeb Studio',
      heroTitle: 'High-Impact Web Design for',
      heroAccent: 'Wedding Venues & Gardens',
      heroSub:
        'Three breathtaking hospitality concepts showcasing ballrooms, open-air gardens, VIP terraces, and instant date availability requests.',
      highlights: [
        {
          title: 'Cinematic Venue Galleries',
          desc: 'Present open-air gardens, grand ballrooms, and ambiance photography with impact.',
        },
        {
          title: 'Instant Date & Quote Inquiry',
          desc: 'Let couples send their preferred date and guest count directly via WhatsApp.',
        },
        {
          title: 'Capacity & Package Cards',
          desc: 'Clarify banquet, cocktail, engagement, and VIP packages effortlessly.',
        },
        {
          title: 'One-Tap Directions & Maps',
          desc: 'Seamless navigation links for venue tours and wedding guests.',
        },
        {
          title: 'Social & Reel Integration',
          desc: 'Connect your Instagram highlights and venue highlight reels seamlessly.',
        },
        {
          title: 'Live Before Peak Season',
          desc: 'Customized with your photography and launched in 3–5 business days.',
        },
      ],
    },
  },
  psikolog: {
    slug: 'psikolog-web-tasarim',
    tr: {
      seoTitle: 'Psikolog & Terapi Merkezi Web Tasarım — RealWeb Tasarım',
      heroTitle: 'Psikologlar ve Terapi Merkezleri İçin',
      heroAccent: 'Güven Veren Sakin Web Tasarım',
      heroSub:
        'Danışanların ilk temasta rahatlık ve güven hissedeceği sakin editoryal tasarım, online/yüz yüze seans akışı ve gizlilik odaklı iletişim sunan 3 özel konsept.',
      highlights: [
        {
          title: 'Sakin ve Güven Veren Estetik',
          desc: 'Göz yormayan renk paleti ve yargısız, profesyonel bir ilk izlenim.',
        },
        {
          title: 'Online & Yüz Yüze Seans Akışı',
          desc: 'Bireysel, çift, aile ve çocuk-ergen danışmanlığı için net randevu yönlendirmesi.',
        },
        {
          title: 'Eğitim & Sertifika Vitrini',
          desc: 'Akademik geçmişinizi, terapi ekollerinizi (BDT, EMDR vb.) şeffaf biçimde sunun.',
        },
        {
          title: 'Gizlilik & KVKK Hassasiyeti',
          desc: 'Danışan mahremiyetine uygun yasal metinler ve güvenli SSL iletişim altyapısı.',
        },
        {
          title: 'Bilgilendirici S.S.S. & Rehber',
          desc: 'İlk seans öncesi danışanların aklındaki soruları nazikçe yanıtlayan yapı.',
        },
        {
          title: 'Mobil Öncelikli Hızlı Deneyim',
          desc: 'Danışanların çoğunlukla kullandığı mobil cihazlarda kusursuz okunabilirlik.',
        },
      ],
    },
    en: {
      seoTitle: 'Psychologist & Therapy Web Design — RealWeb Studio',
      heroTitle: 'Calm, Reassuring Web Design for',
      heroAccent: 'Psychologists & Therapists',
      heroSub:
        'Three serene editorial designs engineered for clinical trust, online & in-person session pathways, and privacy-first client inquiries.',
      highlights: [
        {
          title: 'Serene Editorial Aesthetics',
          desc: 'Thoughtful pacing and calm visual tone that builds immediate emotional safety.',
        },
        {
          title: 'Online & In-Clinic Pathways',
          desc: 'Clear flows for individual, couples, family, and adolescent therapy.',
        },
        {
          title: 'Credentials & Modalities',
          desc: 'Present CBT, EMDR, psychodynamic training, and academic background clearly.',
        },
        {
          title: 'Privacy & Data Protection',
          desc: 'Encrypted SSL architecture paired with clear privacy & consent disclosures.',
        },
        {
          title: 'First-Session FAQ Clarity',
          desc: 'Gently answer common questions before clients book their initial consultation.',
        },
        {
          title: 'Mobile-First Accessibility',
          desc: 'Effortless reading and booking on smartphones with rapid load performance.',
        },
      ],
    },
  },
  diyetisyen: {
    slug: 'diyetisyen-web-tasarim',
    tr: {
      seoTitle: 'Diyetisyen & Beslenme Uzmanı Web Tasarım — RealWeb Tasarım',
      heroTitle: 'Diyetisyenler ve Beslenme Uzmanları İçin',
      heroAccent: 'Yüksek Dönüşümlü Web Tasarım',
      heroSub:
        'Online diyet paketleri, bireysel/sporcu beslenmesi ve danışan takip süreçlerinizi net biçimde sunarak yeni danışan kazandıran 3 özel diyetisyen konsepti.',
      highlights: [
        {
          title: 'Online Diyet Paket Kartları',
          desc: 'Aylık online takip, kilo yönetimi ve sporcu beslenmesi paketlerini şeffafça sergileyin.',
        },
        {
          title: 'Hızlı Ön Değerlendirme Akışı',
          desc: 'Danışan adaylarının hedefini seçip tek tıkla WhatsApp üzerinden bilgi alması.',
        },
        {
          title: 'Uzmanlık & Bilimsel Yaklaşım',
          desc: 'Klinik beslenme, gebelik, hastalıklarda beslenme alanlarınızı güçlü biçimde anlatın.',
        },
        {
          title: 'Sosyal Kanıt & Danışan Yorumları',
          desc: 'Gerçek danışan deneyimleriyle güveni ve kayıt dönüşümünü katlayın.',
        },
        {
          title: 'Instagram Trafiğine Tam Uyum',
          desc: 'Biyografi linkinizden gelen takipçileri doğrudan randevuya çeviren mobil vitrin.',
        },
        {
          title: '3–5 İş Gününde Yayında',
          desc: 'Fotoğraflarınız ve paket bilgilerinizle 3–5 gün içinde satışa hazır teslim.',
        },
      ],
    },
    en: {
      seoTitle: 'Dietitian & Nutritionist Web Design — RealWeb Studio',
      heroTitle: 'High-Conversion Web Design for',
      heroAccent: 'Dietitians & Nutritionists',
      heroSub:
        'Three vibrant, science-backed nutrition web concepts crafted to showcase online diet plans, clinical programs, and fast client onboarding.',
      highlights: [
        {
          title: 'Structured Online Programs',
          desc: 'Present weight management, sports nutrition, and monthly coaching tiers clearly.',
        },
        {
          title: 'Rapid Client Onboarding',
          desc: 'Let visitors pick their nutrition goal and connect via WhatsApp in seconds.',
        },
        {
          title: 'Clinical Authority',
          desc: 'Communicate evidence-based credentials and medical nutrition specialties.',
        },
        {
          title: 'Client Proof & Stories',
          desc: 'Build credibility through structured testimonials and milestone highlights.',
        },
        {
          title: 'Built for Instagram Bio Traffic',
          desc: 'Turns social media followers into booked consultations on mobile.',
        },
        {
          title: 'Turnkey in 3–5 Days',
          desc: 'Tailored with your portrait photography, programs, and domain fast.',
        },
      ],
    },
  },
  fizyoterapist: {
    slug: 'fizyoterapist-web-tasarim',
    tr: {
      seoTitle: 'Fizyoterapist & Manuel Terapi Web Tasarım — RealWeb Tasarım',
      heroTitle: 'Fizyoterapistler ve Rehabilitasyon Merkezleri İçin',
      heroAccent: 'Bilimsel ve Modern Web Tasarım',
      heroSub:
        'Manuel terapi, skolyoz, ortopedik rehabilitasyon ve klinik pilates hizmetlerinizi bilimsel netlikle anlatıp hızlı değerlendirme randevusu toplayan 3 özel konsept.',
      highlights: [
        {
          title: 'Tedavi & Hareket Protokolleri',
          desc: 'Manuel terapi, bel-boyun fıtığı, sporcu rehabilitasyonu ve postür analizini netleştirin.',
        },
        {
          title: 'Klinik Pilates & Stüdyo Vitrini',
          desc: 'Cihazlarınızı, egzersiz alanlarınızı ve birebir seans ortamınızı güvenle gösterin.',
        },
        {
          title: 'Hızlı Değerlendirme Randevusu',
          desc: 'Ağrı veya rehabilitasyon arayan hastaların beklemeden iletişim kurması.',
        },
        {
          title: 'Uzman Fizyoterapist Profili',
          desc: 'Üniversite eğitimi, sertifikalı terapi yöntemleri ve klinik deneyiminizi öne çıkarın.',
        },
        {
          title: 'Google Ads & Yerel Arama Uyumu',
          desc: 'Bölgenizdeki fizyoterapi aramalarında yüksek kalite puanı sağlayan hızlı yapı.',
        },
        {
          title: '3–5 Günde Anahtar Teslim',
          desc: 'Kliniğinize özel uyarlanıp SSL ve teknik SEO hazır şekilde yayına alınır.',
        },
      ],
    },
    en: {
      seoTitle: 'Physiotherapist & Rehab Clinic Web Design — RealWeb Studio',
      heroTitle: 'Evidence-Based Web Design for',
      heroAccent: 'Physiotherapists & Rehab Studios',
      heroSub:
        'Three sharp clinical web designs for manual therapy, orthopedic recovery, scoliosis care, and clinical pilates practices.',
      highlights: [
        {
          title: 'Treatment & Mobility Guides',
          desc: 'Clearly present manual therapy, spine care, sports rehab, and recovery protocols.',
        },
        {
          title: 'Studio & Equipment Showcase',
          desc: 'Display clinical pilates rooms, rehab gear, and one-on-one care environments.',
        },
        {
          title: 'Fast Assessment Booking',
          desc: 'Help patients seeking pain relief book an evaluation in under 30 seconds.',
        },
        {
          title: 'Specialist Credentials',
          desc: 'Highlight degrees, manual therapy certifications, and clinical expertise.',
        },
        {
          title: 'Local SEO & Ads Ready',
          desc: 'High-speed landing experience engineered for local Google searches.',
        },
        {
          title: 'Turnkey in 3–5 Business Days',
          desc: 'Customized to your practice and launched with SSL and technical SEO.',
        },
      ],
    },
  },
  'surucu-kursu': {
    slug: 'surucu-kursu-web-tasarim',
    tr: {
      seoTitle: 'Sürücü Kursu Web Tasarım — RealWeb Tasarım',
      heroTitle: 'Sürücü Kursları İçin',
      heroAccent: 'Kayıt Odaklı Yeni Nesil Web Tasarım',
      heroSub:
        'B, A, A2, C ehliyet sınıfları, online deneme sınavı, trafik işaretleri ve tek tıkla dönem ön kayıt akışıyla kursiyer başvurularını artıran 3 özel tasarım konsepti.',
      highlights: [
        {
          title: 'Ehliyet Sınıfları Rehberi',
          desc: 'B, A1, A2, A, C, D sınıflarının yaş, belge ve eğitim şartlarını net kartlarla sunun.',
        },
        {
          title: 'Online Deneme Sınavı & İşaretler',
          desc: 'Adayların sitenizde daha uzun kalmasını sağlayan etkileşimli eğitim modülleri.',
        },
        {
          title: 'Hızlı Dönem Ön Kayıt Formu',
          desc: 'Yeni dönem kontenjanları için anlık WhatsApp ve telefon kayıt talepleri toplayın.',
        },
        {
          title: 'Araç Filosu & Direksiyon Eğitimi',
          desc: 'Eğitim araçlarınızı, simülatör ve özel direksiyon dersi paketlerinizi sergileyin.',
        },
        {
          title: 'Sınav Takvimi & Gerekli Evraklar',
          desc: 'Kursiyerlerin en çok sorduğu evrak ve harç süreçlerini tek ekranda yanıtlayın.',
        },
        {
          title: 'Reklam & Mobil Dönüşüm Gücü',
          desc: 'Genç ve mobil ağırlıklı kursiyer kitlesine özel yıldırım hızında açılış.',
        },
      ],
    },
    en: {
      seoTitle: 'Driving School Web Design — RealWeb Studio',
      heroTitle: 'Enrollment-Driven Web Design for',
      heroAccent: 'Modern Driving Academies',
      heroSub:
        'Three high-converting driving school websites featuring license classes, online mock exams, traffic sign guides, and instant enrollment flows.',
      highlights: [
        {
          title: 'License Classes Showcase',
          desc: 'Present B, A1, A2, A, and commercial classes with crystal-clear requirements.',
        },
        {
          title: 'Interactive Mock Exams',
          desc: 'Keep prospective students engaged with online theory quizzes and sign guides.',
        },
        {
          title: 'Instant Term Pre-Registration',
          desc: 'Capture leads effortlessly via one-tap WhatsApp and enrollment forms.',
        },
        {
          title: 'Vehicle Fleet & Private Lessons',
          desc: 'Highlight modern training vehicles, simulators, and steering packages.',
        },
        {
          title: 'Required Docs & Exam Dates',
          desc: 'Answer common registration and exam timeline questions upfront.',
        },
        {
          title: 'Mobile-First Speed',
          desc: 'Built for smartphone-first student discovery and Google Ads performance.',
        },
      ],
    },
  },
};

export interface LegalDoc {
  slug: string;
  en: {
    title: string;
    updated: string;
    intro: string;
    sections: { heading: string; body: string }[];
  };
  tr: {
    title: string;
    updated: string;
    intro: string;
    sections: { heading: string; body: string }[];
  };
}

export const LEGAL_DOCS: LegalDoc[] = [
  {
    slug: 'kvkk',
    tr: {
      title: 'KVKK Aydınlatma Metni',
      updated: 'Son Güncelleme: Nisan 2026',
      intro:
        '6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, RealWeb Tasarım olarak tarafımıza iletilen kişisel verilerinizin güvenliği ve gizliliği önceliğimizdir.',
      sections: [
        {
          heading: '1. İşlenen Kişisel Veriler',
          body: 'İletişim ve teklif formları aracılığıyla paylaştığınız ad-soyad, firma/klinik adı, telefon numarası, e-posta adresi ve proje talep notları yalnızca tekliflendirme ve iletişim süreçlerinin yürütülmesi amacıyla işlenir.',
        },
        {
          heading: '2. Veri İşleme Amaçları',
          body: 'Toplanan veriler; kurumsal web tasarım, özel web yazılım ve Google Ads hizmet taleplerinize yanıt vermek, sözleşme ve teslim süreçlerini yönetmek ve teknik destek sağlamak amacıyla kullanılır.',
        },
        {
          heading: '3. Verilerin Saklanması ve Üçüncü Taraflar',
          body: 'Kişisel verileriniz izniniz olmaksızın üçüncü kişi veya reklam ağlarıyla paylaşılmaz, satılmaz; SSL güvenlik standartları kapsamında korunur.',
        },
        {
          heading: '4. KVKK Kapsamındaki Haklarınız',
          body: 'KVKK’nın 11. maddesi gereğince verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme haklarına sahipsiniz. Taleplerinizi info@realwebstudio.com adresine iletebilirsiniz.',
        },
      ],
    },
    en: {
      title: 'Personal Data Protection Text (KVKK)',
      updated: 'Last Updated: April 2026',
      intro:
        'Pursuant to Law No. 6698 on the Protection of Personal Data (KVKK), RealWeb Studio prioritizes the confidentiality and security of all personal information shared with us.',
      sections: [
        {
          heading: '1. Collected Data',
          body: 'Name, company/clinic title, phone number, email address, and project notes submitted through inquiry or quote forms are processed solely to evaluate your project and respond to your request.',
        },
        {
          heading: '2. Purpose of Processing',
          body: 'Your data is used exclusively to provide tailored quotes, execute corporate web design, custom software, or Google Ads engagements, and deliver ongoing technical support.',
        },
        {
          heading: '3. Storage & Third Parties',
          body: 'We never sell or distribute your personal information to third-party brokers. All communication is safeguarded under modern SSL encryption standards.',
        },
        {
          heading: '4. Your Rights',
          body: 'You may request access, correction, or deletion of your personal data at any time by emailing info@realwebstudio.com.',
        },
      ],
    },
  },
  {
    slug: 'gizlilik-politikasi',
    tr: {
      title: 'Gizlilik Politikası',
      updated: 'Son Güncelleme: Nisan 2026',
      intro:
        'Bu gizlilik politikası, web sitemizi ziyaret eden kullanıcıların bilgilerinin nasıl korunduğunu ve işlendiğini şeffaf şekilde açıklar.',
      sections: [
        {
          heading: '1. Bilgi Güvenliği',
          body: 'Web sitemiz üzerindeki tüm veri iletişimi 256-bit SSL sertifikası ile şifrelenir. İletişim formları üzerinden gönderilen bilgiler yalnızca yetkili proje ekibimiz tarafından görüntülenir.',
        },
        {
          heading: '2. Harici Bağlantılar ve Canlı Demolar',
          body: 'Sitemizde yer alan canlı sektör demoları ve WhatsApp/Instagram yönlendirmeleri ilgili platformların gizlilik standartlarına tabidir.',
        },
        {
          heading: '3. Politika Güncellemeleri',
          body: 'RealWeb Tasarım, yasal düzenlemeler ve hizmet kapsamındaki yenilikler doğrultusunda gizlilik politikasını güncelleme hakkını saklı tutar.',
        },
      ],
    },
    en: {
      title: 'Privacy Policy',
      updated: 'Last Updated: April 2026',
      intro:
        'This Privacy Policy transparently explains how visitor information is safeguarded when browsing and submitting project requests on our website.',
      sections: [
        {
          heading: '1. Information Security',
          body: 'All traffic on our platform is protected with 256-bit SSL encryption. Project briefs submitted through forms are accessed strictly by our authorized studio team.',
        },
        {
          heading: '2. External Links & Live Demos',
          body: 'Live sector demos and direct WhatsApp/Instagram channels operate under their respective platform security and privacy frameworks.',
        },
        {
          heading: '3. Policy Updates',
          body: 'RealWeb Studio reserves the right to refine this policy in accordance with regulatory changes and service enhancements.',
        },
      ],
    },
  },
  {
    slug: 'cerez-politikasi',
    tr: {
      title: 'Çerez Politikası',
      updated: 'Son Güncelleme: Nisan 2026',
      intro:
        'Web sitemizde yüksek hız ve sorunsuz kullanıcı deneyimi sunmak amacıyla yalnızca gerekli temel teknik çerezler kullanılır.',
      sections: [
        {
          heading: '1. Zorunlu Teknik Çerezler',
          body: 'Dil tercihi (TR/EN), sayfa geçişleri ve etkileşimli canlı stüdyo önizlemelerinin hatasız çalışması için temel tarayıcı depolaması kullanılır.',
        },
        {
          heading: '2. Çerez Tercihlerinin Yönetimi',
          body: 'Tarayıcı ayarlarınız üzerinden çerezleri dilediğiniz zaman kısıtlayabilir veya temizleyebilirsiniz.',
        },
      ],
    },
    en: {
      title: 'Cookie Policy',
      updated: 'Last Updated: April 2026',
      intro:
        'To maintain fast load performance and seamless navigation, our website relies solely on essential functional browser storage and cookies.',
      sections: [
        {
          heading: '1. Essential Functional Cookies',
          body: 'Used to preserve language selection (TR/EN), interactive demo previews, and smooth client-side navigation.',
        },
        {
          heading: '2. Managing Preferences',
          body: 'You may restrict or clear cookies at any time through your web browser settings.',
        },
      ],
    },
  },
  {
    slug: 'mesafeli-satis',
    tr: {
      title: 'Mesafeli Satış ve Hizmet Sözleşmesi',
      updated: 'Son Güncelleme: Nisan 2026',
      intro:
        'RealWeb Tasarım tarafından sunulan web tasarım, özel yazılım ve Google Ads yönetimi hizmetlerinin kapsam, teslimat ve onay süreçlerine ilişkin genel çerçeve aşağıdadır.',
      sections: [
        {
          heading: '1. Hizmet Kapsamı ve Onay',
          body: 'Müşteri, Canlı Stüdyo üzerinden incelediği tasarım konseptini ve hizmet paketini seçtikten sonra yazılı onay ve proje başlangıç adımıyla süreç başlatılır.',
        },
        {
          heading: '2. Teslim Süresi',
          body: 'Logo, görsel ve kurumsal içeriklerin eksiksiz iletilmesini takiben seçilen tasarım konsepti ortalama 3–5 iş günü içinde test yayınına alınır.',
        },
        {
          heading: '3. Revize ve Yayın Onayı',
          body: 'Test linki üzerinden müşteri onayı alındıktan sonra proje müşterinin kendi alan adına SSL ve teknik SEO ayarlarıyla birlikte eksiksiz aktarılır.',
        },
      ],
    },
    en: {
      title: 'Distance Sales & Service Agreement',
      updated: 'Last Updated: April 2026',
      intro:
        'This document outlines the general scope, delivery timeline, and approval framework for web design, custom software, and Google Ads services delivered by RealWeb Studio.',
      sections: [
        {
          heading: '1. Scope & Confirmation',
          body: 'Projects commence once the client selects their preferred design concept and service scope with written confirmation.',
        },
        {
          heading: '2. Delivery Timeline',
          body: 'Following receipt of logo, brand assets, and service details, customized sector architectures are delivered for live testing within 3–5 business days.',
        },
        {
          heading: '3. Revisions & Go-Live',
          body: 'Upon final approval on the private test URL, the site is deployed turnkey to the client’s custom domain with SSL and technical SEO configured.',
        },
      ],
    },
  },
  {
    slug: 'iptal-iade',
    tr: {
      title: 'İptal ve İade Politikası',
      updated: 'Son Güncelleme: Nisan 2026',
      intro:
        'Dijital tasarım ve yazılım projelerinde şeffaf ve adil bir çalışma düzeni benimsenir.',
      sections: [
        {
          heading: '1. Üretim Başlamadan İptal',
          body: 'Tasarım uyarlama ve geliştirme süreci henüz başlatılmadan yapılan iptal taleplerinde alınan ön ödeme eksiksiz iade edilir.',
        },
        {
          heading: '2. Geliştirme ve Teslim Aşamasında Revize Hakkı',
          body: 'Kişiye/kuruma özel uyarlanan dijital ürünler doğası gereği teslim aşamasında iade kapsamı dışında kalır; ancak yayın öncesi mutabık kalınan tüm revizeler müşteri memnuniyeti sağlanana dek eksiksiz uygulanır.',
        },
      ],
    },
    en: {
      title: 'Cancellation & Refund Policy',
      updated: 'Last Updated: April 2026',
      intro:
        'RealWeb Studio maintains a transparent, fair cancellation and revision policy across all digital projects.',
      sections: [
        {
          heading: '1. Cancellation Before Production',
          body: 'If a project is canceled prior to customization or development kickoff, any initial deposit is refunded in full.',
        },
        {
          heading: '2. Revisions During Production',
          body: 'Custom-built digital deliverables are non-refundable once production progresses, while agreed pre-launch revisions are completed thoroughly prior to go-live.',
        },
      ],
    },
  },
];

export function getLegalDocBySlug(slug: string): LegalDoc | undefined {
  return LEGAL_DOCS.find((doc) => doc.slug === slug);
}

export function getSectorSlug(categoryId: string): string {
  return SECTOR_PAGE_DETAILS[categoryId]?.slug || `${categoryId}-web-tasarim`;
}

export function getCategoryIdBySectorSlug(slug: string): string | undefined {
  for (const [id, detail] of Object.entries(SECTOR_PAGE_DETAILS)) {
    if (detail.slug === slug) return id;
  }
  return undefined;
}

export function getPageMeta(path: string, lang: Lang): { title: string; description: string } {
  if (path === '/iletisim') {
    return lang === 'tr'
      ? {
          title: 'İletişim & Hızlı Teklif — RealWeb Tasarım',
          description:
            'Kurumsal web tasarım, özel yazılım ve Google Ads projeleriniz için hemen iletişime geçin. 30 dakikada geri dönüş.',
        }
      : {
          title: 'Contact & Fast Quote — RealWeb Studio',
          description:
            'Start your corporate web design, custom software, or Google Ads project today.',
        };
  }

  if (path === '/projeler') {
    return lang === 'tr'
      ? {
          title: 'Tüm Tasarımlar & 7 Sektör Kataloğu — RealWeb Tasarım',
          description:
            '7 sektörde 21 kurumsal web tasarım konseptini canlı olarak filtreleyin ve inceleyin.',
        }
      : {
          title: 'All Designs & 7-Sector Catalog — RealWeb Studio',
          description:
            'Explore and filter 21 curated corporate web design concepts across 7 specialized industries.',
        };
  }

  if (path.startsWith('/sektor/')) {
    const slug = path.replace('/sektor/', '');
    const catId = getCategoryIdBySectorSlug(slug);
    if (catId && SECTOR_PAGE_DETAILS[catId]) {
      const d = SECTOR_PAGE_DETAILS[catId][lang];
      return { title: d.seoTitle, description: d.heroSub };
    }
  }

  const legalSlug = path.replace(/^\//, '');
  const legal = getLegalDocBySlug(legalSlug);
  if (legal) {
    return {
      title: `${legal[lang].title} — RealWeb`,
      description: legal[lang].intro,
    };
  }

  return lang === 'tr'
    ? {
        title: 'RealWeb Tasarım — Kurumsal Web Tasarım Ajansı & 7 Sektör Canlı Stüdyo',
        description:
          'Kurumsal web tasarım, özel web yazılım, Google Ads yönetimi ve 7 sektör için canlı test edilebilir çoklu tasarım sistemleri.',
      }
    : {
        title: 'RealWeb Studio — Corporate Web Design Agency & 7-Sector Live Studio',
        description:
          'Corporate web design, custom web software, Google Ads management, and 21 multi-concept designs across 7 sectors.',
      };
}
