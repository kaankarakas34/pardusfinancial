import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Building2,
  ChevronDown,
  CircleDollarSign,
  DatabaseZap,
  LineChart,
  LockKeyhole,
  Menu,
  PieChart,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { seoPages, type SeoContent } from "./seoContent";

type Page = {
  path: string;
  eyebrow: string;
  title: string;
  intro: string;
  bullets?: string[];
  sections?: { title: string; text: string; items?: string[] }[];
};

type DetailedPage = {
  lead: string;
  problems: string[];
  scope: string[];
  deliverables: string[];
  process: string[];
  fit: string[];
  proofTitle?: string;
  proofItems?: string[];
};

const services: Page[] = [
  {
    path: "/hizmetler/cfo-as-a-service",
    eyebrow: "Stratejik Finans",
    title: "CFO as a Service",
    intro:
      "Tam zamanlı CFO istihdamı olmadan nakit, bütçe, kârlılık, finansman ve büyüme kararlarını aynı finansal hikâye içinde yönetin.",
    bullets: ["Aylık yönetim toplantıları", "Rolling forecast", "Banka ve yatırımcı hazırlığı", "Finans ekibi koordinasyonu"],
  },
  {
    path: "/hizmetler/finansal-check-up",
    eyebrow: "Finansal Teşhis",
    title: "Finansal Check-up",
    intro:
      "Nakit, borç, alacak, stok, maliyet, kârlılık ve raporlama kapasitenizi inceleyen başlangıç hizmeti.",
    bullets: ["Finansal röntgen", "Risk haritası", "Veri kalitesi tespiti", "90 günlük iyileştirme planı"],
  },
  {
    path: "/hizmetler/fpa-yonetim-raporlamasi",
    eyebrow: "Planlama ve Analiz",
    title: "FP&A ve Yönetim Raporlaması",
    intro:
      "Geçmişi açıklayan raporlamayı, geleceği yöneten KPI, bütçe, senaryo ve aksiyon döngüsüne dönüştürün.",
    bullets: ["Yönetici özeti", "KPI seti", "Bütçe-gerçekleşen", "Erken uyarı sistemi"],
  },
  {
    path: "/hizmetler/nakit-ve-isletme-sermayesi",
    eyebrow: "Nakit Yönetimi",
    title: "Nakit ve İşletme Sermayesi",
    intro:
      "Kâr ile nakit arasındaki farkı görün; 13 haftalık nakit akışı, alacak, borç, stok ve banka limitlerini birlikte yönetin.",
    bullets: ["13 haftalık nakit akışı", "Alacak/borç yaşlandırma", "Nakit dönüşüm döngüsü", "Kur ve faiz senaryoları"],
  },
  {
    path: "/hizmetler/butce-tahmin-senaryo",
    eyebrow: "Geleceği Planlama",
    title: "Bütçe, Tahmin ve Senaryo",
    intro:
      "Bütçeyi yıllık dosya olmaktan çıkarıp karar anında güncellenen bir yönetim aracına dönüştürün.",
    bullets: ["12 aylık bütçe", "Rolling forecast", "Kötümser senaryo", "Yatırım ve şube modeli"],
  },
  {
    path: "/hizmetler/maliyet-karlilik-fiyatlandirma",
    eyebrow: "Ticari Finans",
    title: "Maliyet, Kârlılık ve Fiyatlandırma",
    intro:
      "Hangi ürünün, müşterinin, kanalın veya projenin ciro değil gerçek kâr ürettiğini netleştirin.",
    bullets: ["Ürün kârlılığı", "Müşteri marjı", "Kanal analizi", "Fiyat ve iskonto disiplini"],
  },
  {
    path: "/hizmetler/finansmana-hazirlik",
    eyebrow: "Finansman",
    title: "Finansmana Hazırlık",
    intro:
      "Banka ve finansman görüşmelerine dağınık evraklarla değil, güncel finansal model ve net nakit ihtiyacıyla girin.",
    bullets: ["Borç servis görünümü", "Banka dosyası", "Teminat yapısı", "Finansman senaryoları"],
  },
  {
    path: "/hizmetler/yatirima-hazirlik",
    eyebrow: "Sermaye ve Büyüme",
    title: "Yatırıma Hazırlık",
    intro:
      "Büyüme planınızı yatırımcının değerlendirebileceği finansal model, fon kullanım planı ve veri odasına dönüştürün.",
    bullets: ["3-5 yıllık model", "Fon kullanım planı", "Cap table", "Due diligence hazırlığı"],
  },
  {
    path: "/hizmetler/startup-finansi",
    eyebrow: "Girişim Finansı",
    title: "Startup ve Scale-up Finansı",
    intro:
      "Runway, burn rate, MRR, ARR, CAC, LTV, unit economics, yatırım bütçesi ve yatırımcı raporlamasıyla girişiminizi yönetin.",
    bullets: ["Runway ve burn rate", "MRR/ARR", "CAC ve LTV", "Yatırımcı raporlaması"],
  },
  {
    path: "/hizmetler/kriz-yeniden-yapilandirma",
    eyebrow: "Pardus Recovery",
    title: "Kriz, Nakit Sıkışıklığı ve Yeniden Yapılandırma",
    intro:
      "13 haftalık kriz nakit planı, ödeme önceliği, maliyet ve borç senaryolarıyla finansal sıkışıklığı yönetilebilir hale getirin.",
    bullets: ["13 haftalık kriz nakit planı", "Kritik ödeme takvimi", "Maliyet aksiyonları", "Toparlanma KPI'ları"],
  },
  {
    path: "/hizmetler/ic-kontrol-finansal-surecler",
    eyebrow: "Kurumsallaşma",
    title: "İç Kontrol ve Finansal Süreç Tasarımı",
    intro:
      "Ödeme, satın alma, tahsilat, stok, kapanış ve yetki süreçlerini düzenleyerek kişilere bağımlı finans yapısını kurumsallaştırın.",
    bullets: ["Yetki matrisi", "Kapanış takvimi", "Risk-kontrol matrisi", "Süreç haritaları"],
  },
  {
    path: "/hizmetler/yonetim-kurulu-ortak-raporlama",
    eyebrow: "Kurumsal Yönetim",
    title: "Yönetim Kurulu ve Ortak Raporlaması",
    intro:
      "Yönetim kurulu, büyük pay sahipleri ve ortaklar için anlaşılır, karşılaştırılabilir ve düzenli finansal raporlama sistemi kurun.",
    bullets: ["Board pack", "Ortak raporu", "Kâr dağıtım senaryosu", "Karar ve aksiyon takibi"],
  },
  {
    path: "/hizmetler/aile-sirketleri-finans",
    eyebrow: "Aile ve Şirket",
    title: "Aile Şirketleri İçin Finansal Yönetim",
    intro:
      "Aile ve şirket finansını ayrıştırın; ortak cari, kâr dağıtımı, paydaş raporlaması ve nesil devri için şeffaf finans sistemi kurun.",
    bullets: ["Aile/şirket ayrımı", "Ortak cari analizi", "Temettü senaryoları", "Nesil devri hazırlığı"],
  },
  {
    path: "/hizmetler/uluslararasi-grup-raporlama",
    eyebrow: "Çok Şirketli Yapılar",
    title: "Uluslararası Finans ve Grup Raporlaması",
    intro:
      "Grup şirketleri, çok para birimli bütçe, ülke kârlılığı, konsolidasyon ve uluslararası yönetim raporlaması çözümleri.",
    bullets: ["Grup yönetim raporu", "Konsolidasyon", "Kur etkisi analizi", "Ülke/şirket dashboardu"],
  },
  {
    path: "/hizmetler/surdurulebilirlik-tsrs-hazirlik",
    eyebrow: "Sürdürülebilir Finans",
    title: "Sürdürülebilirlik ve TSRS Hazırlığı",
    intro:
      "Sürdürülebilirlik risklerinin finansal etkisini, veri altyapısını, bütçesini ve TSRS raporlama hazırlığını yönetin.",
    bullets: ["TSRS boşluk analizi", "Veri matrisi", "Finansal etki senaryoları", "Raporlama yol haritası"],
  },
];

const solutions = [
  ["Pardus Check-up", "Nereden başlanacağını netleştiren finansal teşhis ve 90 günlük yol haritası."],
  ["Pardus Control", "Aylık kapanış, nakit, bütçe, maliyet ve yönetim raporlamasını tek ritimde çalıştırır."],
  ["Pardus CFO", "Yönetim masasına CFO seviyesinde finansal liderlik ve karar desteği getirir."],
  ["Pardus Capital", "Finansman veya yatırım öncesi model, dosya ve veri odası hazırlığını kurar."],
  ["Pardus Recovery", "Nakit sıkışıklığı ve yeniden yapılandırma dönemlerinde hızlı görünürlük sağlar."],
  ["Pardus Intelligence", "Dashboard, otomasyon ve erken uyarılarla finansal veriyi canlı hale getirir."],
];

const sectors = [
  ["Üretim", "Maliyet, stok, kapasite ve ürün kârlılığını üretim hattından finansal karara taşır."],
  ["Aile ve Grup Şirketleri", "Ortaklar arasında şeffaf, sürdürülebilir ve kurumsal bir finans dili kurar."],
  ["Startup ve Teknoloji", "Runway, unit economics, yatırım hazırlığı ve yatırımcı raporlamasını birleştirir."],
  ["E-Ticaret ve İhracat", "Kanal, ülke, ürün, kur ve lojistik etkisini gerçek kârlılığa bağlar."],
  ["Proje Hizmet Şirketleri", "Her projenin cirodan nakde ve kâra giden yolunu izlenebilir yapar."],
  ["Çok Şubeli İşletmeler", "Şube performansını aynı standartta, kendi gerçekliğiyle karşılaştırır."],
];

const sectorPages: Page[] = [
  {
    path: "/sektorler/uretim",
    eyebrow: "Sektörel Çözüm",
    title: "Üretim Şirketleri",
    intro:
      "Üretimde kârlılık; hammadde, fire, işçilik, kapasite kullanımı, stok ve ürün karmasının birlikte yönetilmesine bağlıdır.",
    bullets: ["Birim maliyet", "Brüt kâr", "Stok devir hızı", "Fire maliyeti", "Kapasite kullanım etkisi"],
  },
  {
    path: "/sektorler/aile-ve-grup-sirketleri",
    eyebrow: "Sektörel Çözüm",
    title: "Aile ve Grup Şirketleri",
    intro:
      "Aile ve grup şirketlerinde finansal yönetim; ortaklar arası şeffaflık, ilişkili taraflar, kâr dağıtımı ve grup içi fonlamayı kapsar.",
    bullets: ["Grup nakit pozisyonu", "Şirket bazlı kârlılık", "İlişkili taraf bakiyeleri", "Dağıtılabilir kâr/nakit"],
  },
  {
    path: "/sektorler/startup-teknoloji",
    eyebrow: "Sektörel Çözüm",
    title: "Startup ve Teknoloji Şirketleri",
    intro:
      "Abonelik geliri, churn, CAC, LTV, büyüme verimliliği ve sermaye ihtiyacı finansal modelle birlikte ele alınmalıdır.",
    bullets: ["Net burn", "Runway", "MRR/ARR", "CAC ve payback", "Net revenue retention"],
  },
  {
    path: "/sektorler/e-ticaret-ihracat",
    eyebrow: "Sektörel Çözüm",
    title: "E-Ticaret ve İhracat",
    intro:
      "Satış büyümesini reklam, komisyon, lojistik, iade, kur, vade ve stok maliyetleriyle birlikte gerçek kâra dönüştürün.",
    bullets: ["SKU marjı", "Kanal kârlılığı", "Kur etkisi", "İade sonrası gelir", "Stok devir hızı"],
  },
  {
    path: "/sektorler/proje-hizmet-sirketleri",
    eyebrow: "Sektörel Çözüm",
    title: "Proje ve Profesyonel Hizmet Şirketleri",
    intro:
      "Ajans, yazılım, danışmanlık, mühendislik ve proje bazlı işlerde kapsam aşımı, insan zamanı, tahsilat ve kapasite etkisini görünür kılın.",
    bullets: ["Proje brüt kârı", "Billable kullanım", "Saat başına katkı", "Kapsam aşımı maliyeti", "Tahsilat süresi"],
  },
  {
    path: "/sektorler/cok-subeli-isletmeler",
    eyebrow: "Sektörel Çözüm",
    title: "Çok Şubeli İşletmeler",
    intro:
      "Merkez toplamının gizlediği şube performans farkını ortak KPI, nakit, bütçe ve kârlılık sistemiyle şube seviyesine indirin.",
    bullets: ["Şube P&L", "Metrekare/personel başına gelir", "Kasa farkları", "Şube başabaş noktası", "Yatırım geri dönüşü"],
  },
];

const insights = [
  "Şirket kâr ediyor ama kasada neden para yok?",
  "13 haftalık nakit akış tahmini nasıl hazırlanır?",
  "Banka bakiyesi neden nakit yönetimi değildir?",
  "Yatırım görüşmesi öncesi finansal model kontrol listesi",
];

const pageMap: Record<string, Page> = {
  "/hakkimizda": {
    path: "/hakkimizda",
    eyebrow: "Hakkımızda",
    title: "Finansal veriyi şirket yönetiminin ortak diline dönüştürüyoruz.",
    intro:
      "Pardus Financial; muhasebe, finans, operasyon ve yönetim arasında karar üreten finansal yönetim katmanını kurmak için çalışır.",
    bullets: ["Veriye bağlı", "Sonuca odaklı", "Şeffaf", "Bütünsel", "Teknoloji destekli", "Mevcut yapıyla uyumlu"],
  },
  "/calisma-modelimiz": {
    path: "/calisma-modelimiz",
    eyebrow: "Çalışma Modeli",
    title: "Teşhisten sisteme, sistemden düzenli finans yönetimine.",
    intro:
      "Önce mevcut durum görünür hale gelir, sonra veri ve süreç düzenlenir, ardından raporlama ve karar döngüsü çalıştırılır.",
    bullets: ["Keşif ve kapsam", "Finansal Check-up", "Tasarım", "Kurulum", "Aylık yönetim", "Gelişim"],
  },
  "/hizmetler": {
    path: "/hizmetler",
    eyebrow: "Hizmetler",
    title: "Finansal operasyonlardan stratejik CFO kararlarına uzanan bütünsel kapsam.",
    intro:
      "Fiyatlandırma kârlılığı, kârlılık nakdi, nakit finansman ihtiyacını, finansman ise büyüme kapasitesini etkiler. Bu yüzden hizmetlerimiz tek tek analizlerden değil, birbiriyle konuşan modüllerden oluşur.",
    bullets: ["Stratejik finans", "Finansal görünürlük", "Nakit ve performans", "Sermaye", "Kontrol ve dönüşüm", "Özel durumlar"],
  },
  "/cozumler": {
    path: "/cozumler",
    eyebrow: "Pardus Çözümleri",
    title: "Satın alınabilir, anlaşılır ve sonuç odaklı finans çözümleri.",
    intro:
      "Müşteri çoğu zaman hangi teknik hizmete ihtiyacı olduğunu bilmez; yaşadığı sonucu bilir. Pardus çözümleri bu ihtiyacı net paketlere dönüştürür.",
  },
  "/sektorler": {
    path: "/sektorler",
    eyebrow: "Sektörler",
    title: "Her iş modelinin finansal karar sürücüsüne göre özelleştirilen yapı.",
    intro:
      "Sektör sayfaları hizmetleri tekrar etmez; aynı yetkinliğin ilgili iş modelinde hangi sorunu çözdüğünü gösterir.",
  },
  "/teknoloji": {
    path: "/teknoloji",
    eyebrow: "Pardus Intelligence",
    title: "Finansal durumunuzu ay sonunda değil, karar anında görün.",
    intro:
      "Muhasebe, ERP, CRM, banka ve satış verilerini ortak tanımlar altında birleştirir; yönetim, finans ekibi ve ortaklar aynı güvenilir veri kaynağından çalışır.",
    bullets: ["Yönetici dashboardları", "Günlük nakit pozisyonu", "Bütçe sapma uyarıları", "Otomatik yönetim raporu", "Risk sinyalleri"],
  },
  "/icgoruler": {
    path: "/icgoruler",
    eyebrow: "İçgörüler",
    title: "Finansal karar kalitesini artıran rehberler, kontrol listeleri ve analizler.",
    intro:
      "Nakit, bütçe, kârlılık, finansman ve yatırım hazırlığı konularında yönetici seviyesinde, doğrudan uygulanabilir içerikler.",
  },
  "/sss": {
    path: "/sss",
    eyebrow: "SSS",
    title: "Dış kaynak CFO, finansal check-up ve çalışma modeli hakkında net yanıtlar.",
    intro:
      "Pardus Financial muhasebe ofisinin yerine geçmez; mevcut veriyi yönetim raporlaması, nakit, bütçe, maliyet ve karar desteğine dönüştürür.",
  },
  "/iletisim": {
    path: "/iletisim",
    eyebrow: "İletişim",
    title: "Finansal durumunuzu birlikte netleştirelim.",
    intro:
      "Şirketinizin yaşadığı finansal sorunu, hedefini ve mevcut yapısını paylaşın. İlk görüşmede en doğru başlangıç noktasını birlikte değerlendirelim.",
  },
};

services.forEach((service) => {
  pageMap[service.path] = service;
});

sectorPages.forEach((sector) => {
  pageMap[sector.path] = sector;
});

pageMap["/finansal-icgoruler"] = pageMap["/icgoruler"];
pageMap["/sik-sorulan-sorular"] = pageMap["/sss"];

const menuGroups = [
  {
    title: "Planlama",
    path: "/finansal-planlama",
    items: [
      {
        path: "/finansal-planlama",
        eyebrow: "Ana Hizmet",
        title: "Finansal Planlama",
        intro: "Gelir, gider, nakit, yatırım ve finansman hedeflerini tek modelde yönetin.",
      },
      {
        path: "/vergi-planlama",
        eyebrow: "Ana Hizmet",
        title: "Vergi Planlama",
        intro: "Ticari kararların vergi ve nakit etkisini işlem öncesinde değerlendirin.",
      },
      {
        path: "/blog/finansal-plan-nasil-hazirlanir",
        eyebrow: "Rehber",
        title: "Finansal Plan Nasıl Hazırlanır?",
        intro: "Şirketler için sürücü bazlı, adım adım finansal plan hazırlama rehberi.",
      },
      {
        path: "/blog/vergi-planlamasi-nedir",
        eyebrow: "Rehber",
        title: "Vergi Planlaması Nedir?",
        intro: "Mevzuata uygun vergi planlamasının kapsamı, zamanı ve temel kontrolleri.",
      },
    ],
  },
  { title: "Hizmetler", path: "/hizmetler", items: services },
  {
    title: "Çözümler",
    path: "/cozumler",
    items: solutions.map(([title, intro]) => ({ title, intro, path: "/cozumler", eyebrow: "Çözüm" })),
  },
  {
    title: "Sektörler",
    path: "/sektorler",
    items: sectorPages,
  },
];

const brandLogo = "/brand/pardus-financial-logo.png";
const brandSymbol = "/brand/pardus-symbol.png";

const detailedPages: Record<string, DetailedPage> = {
  "/hizmetler/cfo-as-a-service": {
    lead:
      "Pardus CFO, şirketin finansal verisini düzenli takip eden, yönetim toplantılarına karar desteği sağlayan ve nakit, bütçe, kârlılık, finansman ile büyüme konularını birlikte yöneten dış kaynak CFO hizmetidir. Finans ekibinin yerine geçmekten çok ekibi yönetim hedefleriyle aynı doğrultuda çalıştırır.",
    problems: [
      "Şirket belirli bir büyüklüğe ulaşmış ancak tam zamanlı CFO yapısı henüz oluşmamışsa",
      "Finans ekibi operasyonu yürütüyor fakat yönetime analiz ve senaryo sunamıyorsa",
      "Yönetim kararları güncel finansal model olmadan alınıyorsa",
      "Banka, yatırımcı veya ortak iletişimi tek bir finansal hikâyeye dayanmıyorsa",
      "Bütçe, nakit, maliyet ve strateji birbirinden kopuk yönetiliyorsa",
    ],
    scope: [
      "Aylık yönetim ve finans toplantılarına katılım",
      "Nakit, bütçe, kârlılık ve risklerin yönetici seviyesinde değerlendirilmesi",
      "Finans ekibi, muhasebe ve diğer departmanlar arasında koordinasyon",
      "Yıllık finansal plan, rolling forecast ve büyüme senaryoları",
      "Banka ve yatırımcı görüşmelerine finansal hazırlık",
      "Yönetim kurulu ve ortak raporlarının hazırlanması",
      "Finans organizasyonu, görevler ve kontrol yapısının geliştirilmesi",
    ],
    deliverables: [
      "Aylık CFO raporu ve yönetici özeti",
      "Nakit tahmini ve finansman görünümü",
      "Bütçe-gerçekleşen ve rolling forecast",
      "KPI dashboardu ve risk/aksiyon listesi",
      "Yönetim kurulu sunum paketi",
      "Finansal karar modelleri ve senaryolar",
    ],
    process: [
      "İlk ay finansal yapı, ekip, veri ve yönetimin öncelikleri değerlendirilir.",
      "Yönetimin kullanacağı raporlama ve karar sistemi tasarlanır.",
      "Aylık kapanış sonrası sonuçlar yorumlanır ve senaryolar güncellenir.",
      "Kararlar sorumlu, tarih ve finansal etkiyle aksiyon listesine bağlanır.",
    ],
    fit: ["Büyüyen KOBİ'ler", "Aile şirketleri", "Startup ve scale-up'lar", "Çok şirketli veya çok şubeli yapılar"],
    proofTitle: "CFO masasında aranan karar görünümü",
    proofItems: ["Bugünkü nakit", "Önümüzdeki 13 hafta", "Yıl sonu tahmini", "Finansman ihtiyacı", "Risk ve aksiyon"],
  },
  "/hizmetler/finansal-check-up": {
    lead:
      "Finansal Check-up, şirketin finansal tablolarını, nakit döngüsünü, borç ve alacak yapısını, stoklarını, maliyetlerini ve raporlama kapasitesini birlikte inceleyen başlangıç hizmetidir. Amaç yalnızca sorun listesi çıkarmak değil, önceliklendirilmiş iyileştirme yol haritası oluşturmaktır.",
    problems: [
      "Finansal durumun net bir fotoğrafı bulunmuyorsa",
      "Kâr ile nakit arasındaki fark açıklanamıyorsa",
      "Yönetim farklı raporlarda farklı rakamlar görüyorsa",
      "Maliyet, stok veya alacaklarda gizli risk olduğundan şüphe ediliyorsa",
      "Yeni finans sistemi, finansman veya yatırım süreci öncesinde hazırlık gerekiyorsa",
    ],
    scope: [
      "Bilanço ve gelir tablolarının yönetsel analizi",
      "Nakit, borç, alacak, stok ve işletme sermayesi incelemesi",
      "Maliyet, brüt kâr ve fiyatlandırma mantığının değerlendirilmesi",
      "Raporlama takvimi, veri kalitesi ve sorumluluk yapısının incelenmesi",
      "Öncelikli risklerin ve hızlı kazanım alanlarının belirlenmesi",
    ],
    deliverables: [
      "Finansal sağlık raporu",
      "Risk ve fırsat matrisi",
      "Veri kalitesi ve raporlama envanteri",
      "Öncelikli KPI seti",
      "90 günlük iyileştirme yol haritası",
    ],
    process: [
      "Veri listesi ve kapsam netleştirilir.",
      "Finansal tablolar, operasyon verisi ve raporlar birlikte incelenir.",
      "Bulgular yönetim diliyle önceliklendirilir.",
      "İlk 90 gün için aksiyon planı ve ölçüm ritmi hazırlanır.",
    ],
    fit: ["Nereden başlayacağını bilmeyen şirketler", "Büyüme öncesi finansal fotoğraf isteyen yönetimler", "Finansman veya yatırım hazırlığına girecek şirketler"],
  },
  "/hizmetler/fpa-yonetim-raporlamasi": {
    lead:
      "FP&A ve yönetim raporlaması, geçmiş ayı anlatan tabloları yönetimin karar alabileceği KPI, sapma, neden, senaryo ve aksiyon sistemine dönüştürür.",
    problems: [
      "Raporlar ay bittikten çok sonra geliyorsa",
      "Bütçe hazırlanıyor fakat düzenli takip edilmiyorsa",
      "Yönetim aynı rakam üzerinden konuşamıyorsa",
      "Sapmaların nedeni ve sorumlusu netleşmiyorsa",
    ],
    scope: [
      "Yönetim KPI setinin tasarlanması",
      "Aylık kapanış ve raporlama takviminin kurulması",
      "Bütçe-gerçekleşen ve sapma analizleri",
      "Rolling forecast ve yıl sonu tahmin modeli",
      "Yönetici özeti, board pack ve aksiyon listesi",
    ],
    deliverables: ["Aylık yönetim raporu", "KPI dashboardu", "Bütçe-gerçekleşen raporu", "Sapma neden analizi", "Karar ve aksiyon takip listesi"],
    process: [
      "Mevcut raporlar ve veri kaynakları ayrıştırılır.",
      "Yönetimin karar ritmine uygun KPI mimarisi kurulur.",
      "Raporlar görsel, kısa ve aksiyon odaklı hale getirilir.",
      "Her rapor toplantı, karar ve sorumluluk sistemine bağlanır.",
    ],
    fit: ["Raporlama kapasitesi yetersiz finans ekipleri", "Yönetim kurulu veya ortak raporu isteyen şirketler", "Bütçe disiplinini kurmak isteyen işletmeler"],
  },
  "/hizmetler/nakit-ve-isletme-sermayesi": {
    lead:
      "Nakit ve işletme sermayesi yönetimi, şirketin banka bakiyesini değil nakit üretme kapasitesini yönetir. Alacak, borç, stok, ödeme takvimi, banka limitleri ve finansman ihtiyacı aynı modelde izlenir.",
    problems: [
      "Kâr varken nakit sıkışıklığı yaşanıyorsa",
      "Tahsilat, ödeme ve stok kararları birlikte yönetilmiyorsa",
      "Önümüzdeki haftaların finansman ihtiyacı önceden görülemiyorsa",
      "Banka limitleri ve borç servisi dağınık takip ediliyorsa",
    ],
    scope: [
      "13 haftalık nakit akışı modeli",
      "12-24 aylık nakit ve finansman projeksiyonu",
      "Alacak ve borç yaşlandırma",
      "Stok, alacak ve borç günleri analizi",
      "Ödeme önceliklendirme ve borç servis görünümü",
      "Kur ve faiz senaryoları",
    ],
    deliverables: ["Haftalık nakit görünümü", "Nakit dönüşüm döngüsü raporu", "Tahsilat ve ödeme aksiyon listesi", "Finansman ihtiyacı projeksiyonu", "Banka limit takip ekranı"],
    process: [
      "Banka, kasa, alacak, borç ve stok verisi standardize edilir.",
      "Kısa vadeli nakit planı ve ödeme öncelikleri çıkarılır.",
      "İşletme sermayesi sürücüleri ayrıştırılır.",
      "Haftalık takip ritmi ve erken uyarı sistemi kurulur.",
    ],
    fit: ["Nakit sıkışıklığı yaşayan şirketler", "Hızlı büyüyen işletmeler", "Stok ve vadeli satışla çalışan yapılar", "Banka finansmanına hazırlanan şirketler"],
  },
  "/hizmetler/butce-tahmin-senaryo": {
    lead:
      "Pardus Financial, 12 aylık bütçeyi yıllık bir tahmin çalışması olarak değil, düzenli güncellenen bir yönetim sistemi olarak kurar. Gelir, maliyet, personel, yatırım, nakit ve finansman varsayımları aynı modelde buluşur.",
    problems: [
      "Bütçe yalnızca finans departmanına ait kalıyorsa",
      "Gerçekleşen sonuçlarla düzenli karşılaştırılmıyorsa",
      "Kur, faiz, maaş ve fiyat değişimleri modellenmiyorsa",
      "Yeni yatırım veya şube kararları sezgiyle alınıyorsa",
    ],
    scope: [
      "12 aylık şirket bütçesi",
      "Gelir, maliyet, personel ve yatırım varsayımları",
      "Nakit ve finansman etkisi",
      "İyimser, baz ve kötümser senaryolar",
      "Rolling forecast ve sapma yönetimi",
    ],
    deliverables: ["Bütçe modeli", "Senaryo seti", "Yıl sonu tahmin raporu", "Bütçe sapma dashboardu", "Varsayım ve karar kayıtları"],
    process: [
      "İş modeli ve gelir/maliyet sürücüleri anlaşılır.",
      "Varsayımlar departmanlarla netleştirilir.",
      "Bütçe nakit ve finansmanla entegre edilir.",
      "Aylık sapmalar yönetim aksiyonuna çevrilir.",
    ],
    fit: ["Büyüme veya yatırım planlayan şirketler", "Şube, ürün veya kanal kararı alan yönetimler", "Bütçe disiplinini kurmak isteyen işletmeler"],
  },
  "/hizmetler/maliyet-karlilik-fiyatlandirma": {
    lead:
      "Maliyet, kârlılık ve fiyatlandırma çalışması; ürün, müşteri, proje, kanal veya şube seviyesinde gerçek katkıyı görünür kılar. Ciroyu değil, sürdürülebilir marjı yönetmeye odaklanır.",
    problems: [
      "Hangi ürünün gerçekten para kazandırdığı bilinmiyorsa",
      "Genel gider dağıtımı gerçekliği yansıtmıyorsa",
      "İskonto, kur, lojistik veya fire etkisi marjı aşındırıyorsa",
      "Fiyat kararları net maliyet modeli olmadan alınıyorsa",
    ],
    scope: [
      "Ürün, müşteri, kanal ve proje bazlı kârlılık analizi",
      "Direkt ve endirekt maliyet dağıtım mantığı",
      "Fiyat, iskonto ve marj senaryoları",
      "Stok, fire, kapasite ve operasyon etkisi",
      "Kârlılık dashboardu ve aksiyon listesi",
    ],
    deliverables: ["Kârlılık matrisi", "Maliyet modeli", "Fiyatlandırma senaryoları", "Marj uyarı eşikleri", "Kârsız alanlar için aksiyon planı"],
    process: [
      "Gelir ve maliyet kırılımları temizlenir.",
      "Kârlılık sürücüleri yönetim seviyesinde tanımlanır.",
      "Ürün/müşteri/kanaL bazında marj görünümü çıkarılır.",
      "Fiyat ve portföy kararları senaryolarla desteklenir.",
    ],
    fit: ["Üretim şirketleri", "E-ticaret ve ihracat yapan işletmeler", "Proje bazlı hizmet şirketleri", "Çok kanallı satış yapıları"],
  },
  "/hizmetler/finansmana-hazirlik": {
    lead:
      "Finansmana hazırlık hizmeti, şirketin kredi veya finansman görüşmesine başlamadan önce nakit ihtiyacını, geri ödeme kapasitesini, dosyasını ve finansal hikâyesini düzenler.",
    problems: [
      "Finansman ihtiyacı net hesaplanmadan görüşmeye gidiliyorsa",
      "Banka aynı veriyi farklı formatlarda tekrar istiyorsa",
      "Borç servis kapasitesi ve teminat yapısı net değilse",
      "Finansman talebi şirket planıyla ilişkilendirilemiyorsa",
    ],
    scope: [
      "Finansman ihtiyacı ve kullanım amacı analizi",
      "Borç servis kapasitesi ve nakit akışı",
      "Banka dosyası ve finansal bilgi seti",
      "Limit, vade, maliyet ve teminat senaryoları",
      "Finansman sonrası takip raporu",
    ],
    deliverables: ["Finansman hazırlık dosyası", "Nakit ve borç servis modeli", "Banka sunum paketi", "Senaryo karşılaştırması", "Veri ve belge kontrol listesi"],
    process: [
      "Mevcut borç, limit, teminat ve nakit yapısı çıkarılır.",
      "Finansman ihtiyacı faaliyet planıyla ilişkilendirilir.",
      "Dosya ve finansal anlatı görüşme öncesinde hazırlanır.",
      "Görüşme sonrası kararlar nakit planına işlenir.",
    ],
    fit: ["Kredi görüşmesine hazırlanan şirketler", "Borç yapılandırma ihtiyacı olan işletmeler", "Büyüme veya yatırım finansmanı arayan yönetimler"],
  },
  "/hizmetler/yatirima-hazirlik": {
    lead:
      "Yatırıma hazırlık hizmeti, şirketin büyüme planını yatırımcının değerlendirebileceği finansal modele ve veri setine dönüştürür. Geçmiş sonuçlar temizlenir, varsayımlar açıklanır, fon ihtiyacı ve kullanım planı netleştirilir.",
    problems: [
      "Finansal tahminler iş modelinden kopuksa",
      "Yatırım tutarı ve fon kullanımı net değilse",
      "Cap table ve sulanma etkisi hesaplanmıyorsa",
      "Veri odası yatırımcı talebi geldikten sonra kuruluyorsa",
      "Yatırım sonrası raporlama kapasitesi bulunmuyorsa",
    ],
    scope: [
      "Entegre finansal model",
      "3-5 yıllık gelir, maliyet, nakit ve sermaye ihtiyacı senaryoları",
      "Fon kullanım planı",
      "Finansal değerleme senaryoları",
      "Cap table ve sulanma modellemesi",
      "Yatırımcı veri odasının finansal bölümü",
      "Pitch deck finansal sayfaları",
    ],
    deliverables: ["Yatırım modeli", "Fon kullanım planı", "Veri odası finans klasörü", "Yatırımcı finans sunumu", "Yatırım sonrası raporlama taslağı"],
    process: [
      "Geçmiş finansal sonuçlar normalize edilir.",
      "Büyüme varsayımları ve unit economics netleştirilir.",
      "Fon ihtiyacı, kullanım planı ve değerleme senaryoları hazırlanır.",
      "Yatırımcı soru setlerine dayanıklı finansal anlatı kurulur.",
    ],
    fit: ["Startup ve scale-up'lar", "Büyüme sermayesi arayan şirketler", "Satın alma/birleşme öncesi hazırlık yapan işletmeler"],
  },
  "/hizmetler/startup-finansi": {
    lead:
      "Startup finansı; klasik bilanço analizinin ötesinde gelir kalitesi, müşteri edinme ekonomisi, runway, büyüme verimliliği ve sermaye ihtiyacını birlikte izler. Pardus Financial kurucu ekibin her ay hangi metriğe ve hangi karara odaklanması gerektiğini görünür kılar.",
    problems: [
      "Banka bakiyesi üzerinden runway tahmini yapılması",
      "MRR/ARR tanımlarının tutarsız olması",
      "CAC ve LTV'nin gerçek maliyetlerle hesaplanmaması",
      "Büyümenin ne kadar sermaye tüketeceğinin bilinmemesi",
      "Yatırımcı raporlarının her ay yeniden hazırlanması",
    ],
    scope: [
      "Burn rate ve runway",
      "MRR, ARR, churn ve revenue retention",
      "CAC, LTV ve geri ödeme süresi",
      "Cohort ve unit economics",
      "Büyüme senaryoları ve takım bütçesi",
      "Yatırım turu, fon kullanım planı ve cap table senaryoları",
    ],
    deliverables: ["Startup finans dashboardu", "Runway ve nakit modeli", "Unit economics raporu", "Yatırım bütçesi", "Yatırımcı aylık güncellemesi", "Senaryo ve milestone planı"],
    process: [
      "İş modeli ve gelir metrikleri standardize edilir.",
      "Müşteri, gelir, gider ve nakit verisi bağlanır.",
      "Unit economics ve runway modeli kurulur.",
      "Aylık yönetim ve yatırımcı raporlama döngüsü işletilir.",
    ],
    fit: ["Teknoloji girişimleri", "SaaS şirketleri", "Pazar yeri ve platform iş modelleri", "Tura hazırlanan ekipler", "Hızlı işe alım ve ülke açılımı planlayan scale-up'lar"],
    proofTitle: "Startup yönetim ekranı",
    proofItems: ["Net burn", "Runway", "MRR/ARR", "CAC payback", "Milestone sermaye tüketimi"],
  },
  "/hizmetler/kriz-yeniden-yapilandirma": {
    lead:
      "Pardus Recovery, nakit sıkışıklığı yaşayan şirketlerde hızlı finansal görünürlük oluşturur. İlk amaç hayatta kalma süresini, kritik ödeme tarihlerini ve en yüksek etkili aksiyonları netleştirmektir.",
    problems: [
      "Önümüzdeki haftaların ödeme kapasitesinin bilinmemesi",
      "Tüm ödemelerin aynı aciliyetle ele alınması",
      "Maliyet kesintilerinin işin geleceğini zayıflatması",
      "Alacak, stok ve varlıkların nakit potansiyelinin görülmemesi",
      "Banka, ortak ve tedarikçi görüşmelerinde ortak plan bulunmaması",
    ],
    scope: [
      "13 haftalık kriz nakit planı",
      "Günlük/haftalık nakit kontrol masası",
      "Ödeme önceliklendirme ve tahsilat hızlandırma",
      "Stok ve varlıkların nakde dönüşüm analizi",
      "Maliyet azaltma ve faaliyet durdurma senaryoları",
      "Borç ve refinansman senaryoları",
      "90-180 günlük toparlanma planı",
    ],
    deliverables: ["Kriz nakit modeli", "Kritik ödeme takvimi", "Haftalık yönetim özeti", "Maliyet ve nakit aksiyon listesi", "Yeniden yapılandırma senaryoları", "Toparlanma KPI'ları"],
    process: [
      "İlk günlerde nakit, ödeme ve tahsilat fotoğrafı çıkarılır.",
      "Kritik riskler ve karar yetkileri netleştirilir.",
      "Haftalık kriz yönetim ritmi kurulur.",
      "Orta vadeli finansal ve operasyonel yeniden yapılandırma planı hazırlanır.",
    ],
    fit: ["Ödeme baskısı yaşayan şirketler", "Hızlı gelir kaybı veya maliyet artışı yaşayan işletmeler", "Borç yapısı sürdürülemez hale gelen kurumlar"],
    proofTitle: "Kriz kontrol masası",
    proofItems: ["Kritik ödeme tarihi", "Haftalık nakit", "Tahsilat aksiyonu", "Maliyet etkisi", "Toparlanma KPI'ı"],
  },
  "/hizmetler/ic-kontrol-finansal-surecler": {
    lead:
      "Finansal hatalar çoğu zaman rapor aşamasında değil; satın alma, satış, stok, ödeme, yetki veya veri giriş sürecinde oluşur. Pardus Financial finansal akışları haritalar, sorumlulukları netleştirir ve yönetimin ihtiyacına uygun kontrol yapısını kurar.",
    problems: [
      "Ödeme ve harcama onaylarının kişilere göre değişmesi",
      "Finansal kapanışın geç ve hatalı yapılması",
      "Görevler ayrılığı bulunmaması",
      "Stok, kasa veya banka kontrollerinin düzenli olmaması",
      "Tek bir çalışanın ayrılmasıyla süreçlerin durması",
    ],
    scope: [
      "Finansal süreç haritası",
      "Yetki ve onay matrisi",
      "Satın alma, ödeme ve masraf politikaları",
      "Tahsilat ve müşteri kredi süreçleri",
      "Kasa, banka ve stok kontrolleri",
      "Aylık kapanış takvimi",
      "Risk-kontrol matrisi ve standart operasyon prosedürleri",
    ],
    deliverables: ["Süreç haritaları", "Yetki matrisi", "Finans politikaları", "Kapanış checklist'i", "Risk-kontrol matrisi", "İyileştirme ve otomasyon planı"],
    process: [
      "Süreç ve belge akışları gözlemlenir.",
      "Risk ve kontrol boşlukları belirlenir.",
      "Yeni prosedür ve yetki yapısı tasarlanır.",
      "Ekip eğitilir, pilot uygulanır ve kontroller izlenir.",
    ],
    fit: ["Hızlı büyüyen şirketler", "Aile şirketleri", "Çok şubeli yapılar", "ERP veya dijital dönüşüm öncesi süreçlerini düzenlemek isteyen kurumlar"],
  },
  "/hizmetler/yonetim-kurulu-ortak-raporlama": {
    lead:
      "Farklı paydaşlar aynı şirkete farklı derinlikte bakar. Yönetim operasyonel karar, yönetim kurulu stratejik yön, ortaklar ise değer, risk ve getiri görmek ister. Pardus Financial tek veri kaynağından farklı kullanıcı ihtiyaçlarına uygun raporlar üretir.",
    problems: [
      "Ortakların farklı rakamlar üzerinden konuşması",
      "Yönetim kuruluna fazla detaylı veya yetersiz rapor sunulması",
      "Kâr dağıtım kararlarında nakit ve yatırım ihtiyacının birlikte değerlendirilmemesi",
      "Büyük pay sahipleri ile azınlık pay sahipleri arasında bilgi asimetrisi",
      "Toplantı kararlarının finansal etkisinin izlenmemesi",
    ],
    scope: [
      "Aylık/üç aylık yönetim kurulu paketi",
      "Tek sayfalık yönetici özeti",
      "Cari yıl ve beş yıllık karşılaştırma",
      "Pay sahipleri için rapor yapısı",
      "Sermaye, kâr dağıtımı ve hisse başına kazanç analizi",
      "Risk haritası, erken uyarılar ve karar takibi",
    ],
    deliverables: ["Board pack", "Ortak raporu", "Kâr dağıtım senaryosu", "Hisse başına kazanç analizi", "Risk ve karar gündemi", "Toplantı aksiyon takip tablosu"],
    process: [
      "Paydaş ve karar ihtiyaçları ayrıştırılır.",
      "Raporlama hakları ve veri tanımları netleşir.",
      "Rapor paketi ve toplantı ritmi tasarlanır.",
      "Kararlar sonraki dönem sonuçlarıyla izlenir.",
    ],
    fit: ["Yönetim kurulu olan şirketler", "Çok ortaklı işletmeler", "Aile şirketleri", "Yatırım almış girişimler", "Holding ve grup yapıları"],
  },
  "/hizmetler/aile-sirketleri-finans": {
    lead:
      "Aile şirketlerinde finansal sorunlar yalnızca teknik değildir; güven, yetki, bilgi paylaşımı ve gelecek nesle devirle iç içedir. Pardus Financial aile ve şirket finansını ayrıştıran, ortaklara şeffaflık sağlayan ve profesyonel yönetime geçişi destekleyen finansal yapı kurar.",
    problems: [
      "Aile ve şirket harcamalarının birbirine karışması",
      "Ortak cari hesaplarının açıklanamaması",
      "Kâr dağıtım beklentileriyle yatırım/nakit ihtiyacının çatışması",
      "Aktif ve pasif aile üyelerinin farklı bilgi seviyesinde olması",
      "Yeni nesle devir sürecinde finansal yapının hazır olmaması",
    ],
    scope: [
      "Aile ve şirket finansının ayrıştırılması",
      "Ortak cari hesaplarının analizi",
      "Kâr dağıtım ve temettü senaryoları",
      "Ortak ve yönetim kurulu raporlaması",
      "Grup şirketleri ve ilişkili taraf işlemleri",
      "Yeni nesle devir için finansal hazırlık",
    ],
    deliverables: ["Aile/şirket finans ayrım modeli", "Ortaklar raporu", "Kâr dağıtım politikası senaryoları", "İlişkili taraf görünümü", "Nesil devri finansal hazırlık planı", "Yönetim dashboardu"],
    process: [
      "Aile ve şirket finansal ilişkileri haritalanır.",
      "Ortakların bilgi ve karar ihtiyaçları anlaşılır.",
      "Şeffaf raporlama ve politika çerçevesi kurulur.",
      "Düzenli ortak/yönetim raporlama döngüsü işletilir.",
    ],
    fit: ["İkinci veya üçüncü nesle geçen aile şirketleri", "Çok ortaklı aile işletmeleri", "Profesyonel yönetici istihdam eden şirketler", "Grup yapısına dönüşen aile işletmeleri"],
  },
  "/hizmetler/uluslararasi-grup-raporlama": {
    lead:
      "Grup ve uluslararası yapılarda yerel raporlar tek başına yeterli değildir. Farklı hesap planları, para birimleri ve dönemler ortak tanımlara dönüştürülmeli; şirketler arası işlemler ve ülke bazlı performans yönetim seviyesinde görünür olmalıdır.",
    problems: [
      "Grup şirketlerinin farklı rapor formatları kullanması",
      "Şirketler arası işlemlerin ve bakiyelerin uzlaştırılamaması",
      "Kur etkisinin operasyonel performansla karışması",
      "Ülke, şirket veya kanal kârlılığının görülememesi",
      "Yurt dışı yatırımcı veya yönetim için standart rapor üretilememesi",
    ],
    scope: [
      "Yönetim amaçlı grup konsolidasyonu",
      "Ortak hesap ve KPI sözlüğü",
      "Çok para birimli bütçe ve raporlama",
      "Kur etkisi ayrıştırması",
      "Ülke/şirket bazlı kârlılık",
      "TFRS/IFRS dönüşüm hazırlığı",
      "Grup içi fon akışı analizi",
    ],
    deliverables: ["Grup yönetim raporu", "Konsolidasyon çalışma dosyası", "Kur etkisi analizi", "Ülke/şirket dashboardu", "Grup içi bakiye uzlaştırması", "Uluslararası yatırım senaryosu"],
    process: [
      "Şirketlerin hesap, para birimi ve rapor yapıları eşleştirilir.",
      "Ortak yönetim tanımları oluşturulur.",
      "Konsolidasyon ve eliminasyon mantığı kurulur.",
      "Düzenli grup raporlama takvimi işletilir.",
    ],
    fit: ["Holding ve grup şirketleri", "Yurt dışında iştiraki olan işletmeler", "İhracatçı şirketler", "Çok para birimiyle çalışan kurumlar", "Uluslararası yatırım planlayan şirketler"],
  },
  "/hizmetler/surdurulebilirlik-tsrs-hazirlik": {
    lead:
      "Sürdürülebilirlik raporlaması yalnızca çevresel veri toplama işi değildir. İklim riskleri, enerji ve karbon maliyetleri, yatırım ihtiyacı, finansman olanakları ve gelecekteki finansal yeterlilikle birlikte değerlendirilmelidir.",
    problems: [
      "Sürdürülebilirlik verisinin finans sisteminden kopuk olması",
      "İklim risklerinin nakit, yatırım ve maliyet etkisinin hesaplanmaması",
      "Raporlama sorumluluğu ve veri sahiplerinin belirlenmemesi",
      "Yeşil yatırımların finansal geri dönüşünün modellenmemesi",
      "TSRS hazırlığının son ana bırakılması",
    ],
    scope: [
      "TSRS kapsam ve hazırlık boşluk analizi",
      "Finansal veri envanteri",
      "Sürdürülebilirlik KPI ve sorumlulukları",
      "İklim risk/fırsatlarının finansal senaryoları",
      "Karbon ve enerji maliyetlerinin bütçelenmesi",
      "Yeşil yatırım fizibilitesi",
      "Raporlama takvimi ve kontrol yapısı",
    ],
    deliverables: ["Hazırlık ve boşluk analizi", "Veri/sorumluluk matrisi", "Finansal etki senaryoları", "Sürdürülebilirlik bütçesi", "Yönetim dashboardu", "Raporlama yol haritası"],
    process: [
      "Kapsam, veri ve sorumluluklar değerlendirilir.",
      "Finansal etkisi olan risk/fırsatlar önceliklendirilir.",
      "Veri, kontrol ve raporlama sistemi kurulur.",
      "Yetkili uzmanlarla rapor ve güvence süreçlerine hazırlık sağlanır.",
    ],
    fit: ["TSRS kapsamındaki veya kapsama hazırlanan şirketler", "İhracatçı işletmeler", "Enerji/karbon maliyeti yüksek sektörler", "Yeşil finansman veya sürdürülebilir yatırım planlayan şirketler"],
  },
  "/sektorler/uretim": {
    lead:
      "Pardus Financial üretim verilerini finansal sonuçlarla uzlaştırır ve ürün seviyesinde gerçek maliyeti görünür kılar. Amaç yalnızca maliyet raporu üretmek değil, üretim kararını nakit, marj ve kapasite etkisiyle birlikte yönetmektir.",
    problems: ["Standart maliyet ile gerçek maliyet farkı", "Yüksek stok ve yavaş devir", "Ürün, fire ve kapasite etkisinin bilinmemesi", "Genel gider dağıtımının gerçeği yansıtmaması", "Kur ve hammadde değişiminin fiyatlara geç yansıması"],
    scope: ["Ürün ve üretim hattı maliyet modeli", "Stok ve işletme sermayesi analizi", "Fire, kapasite ve verimlilik finansal etkisi", "Fiyatlandırma ve marj senaryoları", "Üretim-finans dashboardu", "Yatırım ve kapasite artışı fizibilitesi"],
    deliverables: ["Birim maliyet modeli", "Üretim kârlılığı dashboardu", "Stok ve nakit dönüşüm raporu", "Fire ve kapasite etki analizi", "Fiyat/marj senaryoları"],
    process: ["Üretim, stok ve muhasebe verisi eşleştirilir.", "Maliyet sürücüleri ve dağıtım mantığı netleştirilir.", "Ürün ve hat bazında kârlılık modeli kurulur.", "Fiyat, stok ve kapasite kararları düzenli rapora bağlanır."],
    fit: ["Üretim şirketleri", "Stoklu çalışan işletmeler", "Kapasite yatırımı planlayan fabrikalar", "Ürün karması karmaşık şirketler"],
    proofTitle: "Takip edilecek temel göstergeler",
    proofItems: ["Birim maliyet", "Brüt kâr", "Stok devir hızı", "Fire maliyeti", "Nakit dönüşüm süresi"],
  },
  "/sektorler/aile-ve-grup-sirketleri": {
    lead:
      "Aile ve grup şirketlerinde finansal yönetim; raporlamanın yanında ortaklar arası şeffaflık, ilişkili taraflar, kâr dağıtımı, grup içi fonlama ve profesyonel yönetime geçişi kapsar.",
    problems: ["Şirket ve aile finansının karışması", "Grup şirketleri arasında açıklanamayan bakiyeler", "Ortakların farklı bilgiye sahip olması", "Kâr dağıtımı ve yatırım ihtiyacının çatışması", "Yeni nesle devir için finansal hazırlık eksikliği"],
    scope: ["Grup raporlaması ve konsolidasyon", "Ortak cari ve ilişkili taraf analizi", "Kâr dağıtım/temettü senaryoları", "Yönetim kurulu ve ortak raporları", "Aile-şirket finans ayrımı", "Nesil devri hazırlığı"],
    deliverables: ["Grup raporu", "Ortaklar bilgi seti", "Temettü senaryosu", "İlişkili taraf görünümü", "Profesyonel yönetim raporlama sistemi"],
    process: ["Şirket ve aile finans ilişkileri haritalanır.", "Paydaş bilgi ihtiyaçları ayrıştırılır.", "Şeffaf raporlama ritmi kurulur.", "Kararlar kâr, nakit ve yatırım etkisiyle izlenir."],
    fit: ["Aile şirketleri", "Holding ve grup yapıları", "Çok ortaklı işletmeler", "Profesyonel yönetime geçen kurumlar"],
  },
  "/sektorler/startup-teknoloji": {
    lead:
      "Teknoloji girişimlerinde muhasebe tabloları tek başına iş modelinin sağlığını göstermez. Abonelik geliri, churn, CAC, LTV, büyüme verimliliği ve sermaye ihtiyacı finansal modelle birlikte ele alınmalıdır.",
    problems: ["Runway'in banka bakiyesiyle hesaplanması", "MRR/ARR ve churn tanımlarının tutarsızlığı", "Büyüme maliyetinin görülememesi", "Fon kullanımının milestone'larla bağlanmaması", "Yatırımcı raporlarının dağınık olması"],
    scope: ["Startup CFO hizmeti", "Runway ve nakit modeli", "Unit economics ve cohort analizi", "Yatırım turu finansal modeli", "Cap table ve sulanma senaryoları", "Yatırımcı aylık raporlaması"],
    deliverables: ["Startup CFO dashboardu", "Runway modeli", "Unit economics raporu", "Yatırımcı update paketi", "Milestone ve fon kullanım planı"],
    process: ["Gelir metrikleri standardize edilir.", "Nakit ve büyüme verisi modele bağlanır.", "Unit economics ve sermaye ihtiyacı hesaplanır.", "Yatırımcı raporlama ritmi kurulur."],
    fit: ["SaaS şirketleri", "Pazar yeri iş modelleri", "Yatırım almış girişimler", "Tura hazırlanan ekipler"],
    proofItems: ["Net burn", "Runway", "MRR/ARR", "CAC payback", "Net revenue retention"],
  },
  "/sektorler/e-ticaret-ihracat": {
    lead:
      "E-ticaret ve ihracatta satış büyümesi; reklam, komisyon, lojistik, iade, kur, vade ve stok maliyetleri doğru eşleştirilmediğinde yanıltıcı olabilir. Pardus Financial siparişten nakde kadar birim ekonomiyi görünür kılar.",
    problems: ["Kanal komisyonları sonrası gerçek marjın bilinmemesi", "İade ve lojistik maliyetlerinin ürünlere dağıtılamaması", "Stokta bağlı nakit", "Kur ve vade etkili fiyatlandırma eksikliği", "Ülke/pazar bazında performansın görülememesi"],
    scope: ["SKU, kanal ve ülke kârlılığı", "Sipariş başına katkı payı", "Reklam harcaması ve finansal getiri analizi", "Stok ve nakit dönüşüm planı", "Kur senaryolu fiyatlandırma", "Çok para birimli dashboard"],
    deliverables: ["SKU marj raporu", "Kanal kârlılığı dashboardu", "Kur ve fiyat senaryosu", "Stok/nakit dönüşüm raporu", "Reklam sonrası brüt kâr analizi"],
    process: ["Sipariş, stok, reklam ve finans verisi eşleştirilir.", "Ürün ve kanal bazlı maliyetler ayrıştırılır.", "Gerçek katkı payı ve nakit etkisi hesaplanır.", "Fiyat ve stok kararları dashboarda bağlanır."],
    fit: ["E-ticaret şirketleri", "İhracatçılar", "Pazar yeri satıcıları", "Çok para birimli çalışan işletmeler"],
  },
  "/sektorler/proje-hizmet-sirketleri": {
    lead:
      "Ajans, yazılım, danışmanlık, mühendislik ve diğer proje bazlı işlerde toplam şirket kârı; proje kapsam aşımı, insan zamanı, tahsilat ve kapasite sorunlarını gizleyebilir.",
    problems: ["Proje teklifinin gerçek maliyetinin bilinmemesi", "Kapsam aşımı ve ücretsiz işlerin görünmemesi", "İnsan zamanı ile kârlılığın ilişkilendirilememesi", "Gelir kaydı ile tahsilatın karıştırılması", "Müşteri bazlı kârlılığın izlenmemesi"],
    scope: ["Proje ve müşteri kârlılığı", "Saat/kapasite maliyet modeli", "Teklif ve minimum fiyat modeli", "Tahsilat ve proje nakit takibi", "Kapsam değişikliği finansal kontrolü", "Ekip ve işe alım bütçesi"],
    deliverables: ["Proje kârlılık raporu", "Saat maliyeti modeli", "Teklif marj şablonu", "Tahsilat takip ekranı", "Kapsam aşımı maliyet analizi"],
    process: ["Proje, ekip zamanı ve tahsilat verisi toplanır.", "Maliyet ve kapasite modeli kurulur.", "Müşteri/proje katkı payı hesaplanır.", "Teklif ve kapsam kararları finansal kontrole bağlanır."],
    fit: ["Ajanslar", "Yazılım şirketleri", "Danışmanlık ve mühendislik firmaları", "Proje bazlı profesyonel hizmet şirketleri"],
  },
  "/sektorler/cok-subeli-isletmeler": {
    lead:
      "Perakende, sağlık, eğitim, yeme-içme ve hizmet zincirlerinde merkez toplamı şubeler arasındaki performans farkını gizler. Pardus Financial ortak KPI, nakit, bütçe ve kârlılık sistemini şube seviyesine indirir.",
    problems: ["Şubelerin farklı veri ve rapor tanımları kullanması", "Merkez giderlerinin adil dağıtılamaması", "Kasa, stok ve tahsilat kontrolü", "Yeni şube yatırımının geri dönüşünün bilinmemesi", "Düşük performansın geç fark edilmesi"],
    scope: ["Şube bazlı P&L ve nakit", "Ortak KPI ve raporlama standardı", "Merkez gideri dağıtım modeli", "Kasa, stok ve tahsilat kontrolleri", "Yeni şube fizibilitesi", "Şube karşılaştırma dashboardu"],
    deliverables: ["Şube P&L raporu", "Şube karşılaştırma dashboardu", "Merkez gider dağıtım modeli", "Kasa/stok kontrol raporu", "Yeni şube fizibilitesi"],
    process: ["Şube veri tanımları standardize edilir.", "Gelir, maliyet ve merkez gider dağıtımı kurulur.", "Kasa, stok ve tahsilat kontrolleri tasarlanır.", "Şube performansı düzenli dashboarda bağlanır."],
    fit: ["Perakende zincirleri", "Sağlık ve eğitim işletmeleri", "Yeme-içme zincirleri", "Çok lokasyonlu hizmet şirketleri"],
  },
};

function App() {
  const normalizeRoute = (path: string) => path === "/" ? "/" : path.replace(/\/+$/, "");
  const [route, setRoute] = useState(normalizeRoute(window.location.pathname));
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onPop = () => setRoute(normalizeRoute(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (path: string) => {
    const normalized = normalizeRoute(path);
    window.history.pushState({}, "", normalized);
    setRoute(normalized);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const page = pageMap[route];
  const seoPage = seoPages[route];

  useEffect(() => {
    const siteName = "Pardus Financial";
    const homeTitle = "Finansal Planlama ve Vergi Planlama | Pardus Financial";
    const homeDescription = "Şirketler için finansal planlama, vergi planlama, nakit akışı ve kârlılık danışmanlığı. Kararlarınızı ölçülebilir senaryolarla yönetin.";
    const title = seoPage?.seoTitle ?? (page?.title ? `${page.title} | ${siteName}` : homeTitle);
    const description = seoPage?.description ?? page?.intro ?? homeDescription;
    const canonicalUrl = `${window.location.origin}${route === "/" ? "/" : route}`;

    document.title = title;
    const setMeta = (selector: string, attributes: Record<string, string>) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        document.head.appendChild(element);
      }
      Object.entries(attributes).forEach(([key, value]) => element!.setAttribute(key, value));
    };
    setMeta('meta[name="description"]', { name: "description", content: description });
    setMeta('meta[name="robots"]', { name: "robots", content: route !== "/" && !page && !seoPage ? "noindex, nofollow" : "index, follow, max-image-preview:large" });
    setMeta('meta[property="og:title"]', { property: "og:title", content: title });
    setMeta('meta[property="og:description"]', { property: "og:description", content: description });
    setMeta('meta[property="og:type"]', { property: "og:type", content: seoPage?.type === "article" ? "article" : "website" });
    setMeta('meta[property="og:url"]', { property: "og:url", content: canonicalUrl });
    setMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    document.querySelectorAll('script[data-pardus-schema="true"]').forEach((node) => node.remove());
    const schemas: object[] = [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: siteName,
        url: window.location.origin,
        logo: `${window.location.origin}${brandLogo}`,
      },
    ];
    if (seoPage) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": seoPage.type === "article" ? "Article" : "Service",
        name: seoPage.title,
        headline: seoPage.title,
        description: seoPage.description,
        dateModified: "2026-09-22",
        provider: { "@type": "Organization", name: siteName },
        mainEntityOfPage: canonicalUrl,
      });
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: seoPage.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      });
      schemas.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${window.location.origin}/` },
          ...(seoPage.type === "article" ? [{ "@type": "ListItem", position: 2, name: "İçgörüler", item: `${window.location.origin}/icgoruler` }] : []),
          { "@type": "ListItem", position: seoPage.type === "article" ? 3 : 2, name: seoPage.title, item: canonicalUrl },
        ],
      });
    }
    schemas.forEach((schema) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.pardusSchema = "true";
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [route, page, seoPage]);

  return (
    <div className="min-h-screen bg-pearl text-ink">
      <Header navigate={navigate} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      {route === "/" ? <Home navigate={navigate} /> : seoPage ? <SeoPageView page={seoPage} navigate={navigate} /> : <InnerPage page={page} navigate={navigate} />}
      <Footer navigate={navigate} />
    </div>
  );
}

function Header({
  navigate,
  mobileOpen,
  setMobileOpen,
}: {
  navigate: (path: string) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}) {
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);
  const openMega = (title: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setActiveMega(title);
  };
  const closeMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setActiveMega(null), 220);
  };
  const go = (path: string) => {
    setActiveMega(null);
    navigate(path);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-pearl/78 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <button onClick={() => navigate("/")} className="group flex items-center gap-3" aria-label="Pardus Financial ana sayfa">
          <img src={brandLogo} alt="Pardus Financial" className="h-11 w-auto object-contain" />
        </button>
        <nav className="hidden items-center gap-1 lg:flex">
          {menuGroups.map((group) => (
            <MegaMenu
              key={group.title}
              group={group}
              navigate={go}
              active={activeMega === group.title}
              onOpen={() => openMega(group.title)}
              onClose={closeMega}
            />
          ))}
          {[
            ["Teknoloji", "/teknoloji"],
            ["İçgörüler", "/icgoruler"],
            ["Hakkımızda", "/hakkimizda"],
          ].map(([label, path]) => (
            <button key={path} onClick={() => navigate(path)} className="rounded-[8px] px-4 py-2 text-sm font-medium text-steel transition hover:bg-white/70 hover:text-ink">
              {label}
            </button>
          ))}
        </nav>
        <button onClick={() => navigate("/iletisim")} className="hidden rounded-[8px] bg-ink px-5 py-3 text-sm font-semibold text-white shadow-panel transition hover:bg-emerald lg:inline-flex">
          Planlama Görüşmesi Talep Et
        </button>
        <button className="rounded-[8px] border border-ink/10 p-2 lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menü">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {mobileOpen && (
        <div className="border-t border-ink/10 bg-pearl p-5 lg:hidden">
          {[...menuGroups.flatMap((g) => [[g.title, g.path], ...g.items.map((i) => [i.title, i.path])]), ["Teknoloji", "/teknoloji"], ["Hakkımızda", "/hakkimizda"], ["İletişim", "/iletisim"]].map(([label, path]) => (
            <button key={`${label}-${path}`} onClick={() => navigate(path)} className="block w-full border-b border-ink/10 py-3 text-left text-sm font-medium">
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function MegaMenu({
  group,
  navigate,
  active,
  onOpen,
  onClose,
}: {
  group: (typeof menuGroups)[number];
  navigate: (path: string) => void;
  active: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button onClick={() => navigate(group.path)} onFocus={onOpen} className="flex items-center gap-1 rounded-[8px] px-4 py-2 text-sm font-medium text-steel transition hover:bg-white/70 hover:text-ink">
        {group.title} <ChevronDown size={14} />
      </button>
      <div
        onMouseEnter={onOpen}
        onMouseLeave={onClose}
        className={`${active ? "visible opacity-100" : "invisible opacity-0"} fixed left-1/2 top-[60px] w-[min(92vw,980px)] -translate-x-1/2 pt-3 transition duration-150`}
      >
        <div className="grid grid-cols-[.55fr_1.45fr] gap-4 rounded-[8px] border border-white/70 bg-white/95 p-4 shadow-glow backdrop-blur-2xl">
          <div className="self-start rounded-[8px] bg-ink p-5 text-white">
            <p className="text-xs uppercase tracking-[.22em] text-gold">{group.title}</p>
            <h3 className="mt-3 text-2xl font-semibold">Problemden çözüme hızlı geçiş.</h3>
            <p className="mt-4 text-sm leading-6 text-white/70">Finansal görünürlük, karar desteği ve sürdürülebilir büyüme için doğru başlangıç noktasını seçin.</p>
          </div>
          <div className="grid max-h-[68vh] grid-cols-3 gap-2 overflow-y-auto pr-1">
            {group.items.map((item) => (
              <button key={item.title} onClick={() => navigate(item.path)} className="rounded-[8px] p-3 text-left transition hover:bg-ivory">
                <span className="text-[11px] uppercase tracking-[.18em] text-copper">{item.eyebrow}</span>
                <span className="mt-1 block text-sm font-semibold text-ink">{item.title}</span>
                <span className="mt-1 line-clamp-2 block text-xs leading-5 text-steel">{item.intro}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Home({ navigate }: { navigate: (path: string) => void }) {
  return (
    <>
      <Hero navigate={navigate} />
      <ProblemSection />
      <SolutionsSection navigate={navigate} />
      <IntelligenceSection navigate={navigate} />
      <ModelSection />
      <SectorSection navigate={navigate} />
      <Cta navigate={navigate} />
    </>
  );
}

function Hero({ navigate }: { navigate: (path: string) => void }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 130]);
  const opacity = useTransform(scrollY, [0, 520], [1, 0.45]);

  return (
    <section className="relative isolate overflow-hidden bg-[#f4f1ea] pt-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(185,146,82,.28),transparent_30%),radial-gradient(circle_at_82%_12%,rgba(11,92,74,.18),transparent_32%),linear-gradient(180deg,#fbfaf6_0%,#ece8df_100%)]" />
      <img src={brandSymbol} alt="" aria-hidden="true" className="pointer-events-none absolute -right-24 top-24 -z-10 w-[680px] opacity-[.055] mix-blend-multiply lg:right-4 lg:w-[820px]" />
      <img src={brandSymbol} alt="" aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-16 -z-10 hidden w-[520px] rotate-180 opacity-[.045] mix-blend-multiply lg:block" />
      <motion.div style={{ y, opacity }} className="absolute inset-x-0 top-20 -z-10 mx-auto h-[520px] max-w-6xl rounded-full bg-white/40 blur-3xl" />
      <div className="mx-auto grid min-h-[calc(100vh-40px)] max-w-7xl items-center gap-12 px-5 pb-20 lg:grid-cols-[1fr_.95fr] lg:px-8">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[.18em] text-emerald backdrop-blur">
            <Sparkles size={14} /> Şirketler İçin Finansal Karar Desteği
          </div>
          <h1 className="mt-7 max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-normal text-ink sm:text-6xl lg:text-7xl">
            Finansal planlama ve vergi planlama ile geleceği görün.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-steel">
            Pardus Financial; şirket hedeflerinizi gelir, gider, nakit, yatırım, finansman ve vergi senaryolarına dönüştürür. Büyümenin ihtiyaç duyacağı kaynağı ve kararların vergi sonrası etkisini önceden görün.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => navigate("/finansal-planlama")} className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-ink px-6 py-4 text-sm font-semibold text-white shadow-panel transition hover:bg-emerald">
              Finansal Planlamayı İnceleyin <ArrowRight size={17} />
            </button>
            <button onClick={() => navigate("/vergi-planlama")} className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-ink/15 bg-white/70 px-6 py-4 text-sm font-semibold text-ink backdrop-blur transition hover:bg-white">
              Vergi Planlamayı İnceleyin
            </button>
          </div>
          <div className="mt-8 flex flex-wrap gap-2 text-xs font-medium text-steel">
            {["Finansal Planlama", "Vergi Planlama", "Nakit Akışı", "Bütçe", "Kârlılık", "Finansman", "Şirket Değerleme"].map((item) => (
              <span key={item} className="rounded-full border border-ink/10 bg-white/55 px-3 py-2">{item}</span>
            ))}
          </div>
        </motion.div>
        <DashboardVisual />
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-pearl to-transparent" />
    </section>
  );
}

function DashboardVisual() {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.12 }} className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-8 rounded-full bg-emerald/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-[8px] border border-white/70 bg-ink p-4 shadow-glow">
        <img src={brandSymbol} alt="" aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 w-[440px] opacity-[.09] invert" />
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-xs uppercase tracking-[.2em] text-gold">Pardus Intelligence</p>
            <h2 className="mt-1 text-xl font-semibold text-white">Live Finance Room</h2>
          </div>
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-gold" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
          </div>
        </div>
        <div className="grid gap-3 py-4 sm:grid-cols-3">
          {[
            ["Nakit", "13 hafta", "+ net görünüm"],
            ["Kârlılık", "müşteri bazlı", "marj ayrımı"],
            ["Risk", "erken uyarı", "aksiyon takibi"],
          ].map(([k, v, s]) => (
            <div key={k} className="rounded-[8px] border border-white/10 bg-white/[.06] p-4">
              <p className="text-xs text-white/50">{k}</p>
              <p className="mt-2 text-lg font-semibold text-white">{v}</p>
              <p className="mt-1 text-xs text-gold">{s}</p>
            </div>
          ))}
        </div>
        <div className="rounded-[8px] border border-white/10 bg-white/[.04] p-4">
          <div className="mb-5 flex items-center justify-between text-xs text-white/50">
            <span>Bütçe-gerçekleşen</span>
            <span>rolling forecast</span>
          </div>
          <div className="flex h-48 items-end gap-2">
            {[42, 68, 54, 78, 64, 88, 73, 94, 82, 100, 86, 108].map((h, index) => (
              <motion.span
                key={index}
                initial={{ height: 20 }}
                animate={{ height: h }}
                transition={{ duration: 1.2, delay: index * 0.05, repeat: Infinity, repeatType: "reverse", repeatDelay: 2 }}
                className="flex-1 rounded-t-[5px] bg-gradient-to-t from-emerald to-gold"
              />
            ))}
          </div>
        </div>
        <motion.div animate={{ x: ["0%", "52%", "0%"] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} className="absolute left-8 top-[58%] h-px w-1/2 origin-left bg-gold/70 shadow-[0_0_24px_rgba(185,146,82,.9)]" />
      </div>
      <div className="absolute -bottom-10 -left-8 hidden w-60 rounded-[8px] border border-white/70 bg-white/78 p-4 shadow-panel backdrop-blur-xl sm:block animate-float">
        <p className="text-xs uppercase tracking-[.18em] text-copper">Karar sinyali</p>
        <p className="mt-2 text-sm font-semibold">Ay sonunu beklemeden nakit açığı uyarısı.</p>
      </div>
    </motion.div>
  );
}

function ProblemSection() {
  const rows = [
    ["Kâr görünüyor ama kasada para yok", "Nakit dönüşüm döngüsü ve 13 haftalık nakit görünürlüğü"],
    ["Raporlar ay bittikten çok sonra geliyor", "Düzenli kapanış takvimi ve yönetim dashboardu"],
    ["Bütçe hazırlanıyor fakat takip edilmiyor", "Bütçe-gerçekleşen, rolling forecast ve erken uyarılar"],
    ["Hangi müşterinin kazandırdığı bilinmiyor", "Ürün, müşteri, kanal ve proje bazlı kârlılık"],
  ];
  return (
    <Section eyebrow="Finansal Görünürlük" title="Şirketiniz büyürken finansal görünürlüğünüz aynı hızda büyüyor mu?">
      <p className="max-w-3xl text-lg leading-8 text-steel">
        Birçok şirketin sorunu veri eksikliği değildir. Asıl sorun, muhasebe programında, Excel dosyalarında, banka hesaplarında ve CRM'de duran verinin zamanında yönetsel karara dönüşmemesidir.
      </p>
      <div className="mt-10 grid gap-3 lg:grid-cols-2">
        {rows.map(([problem, result], index) => (
          <motion.div key={problem} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="grid gap-3 rounded-[8px] border border-ink/10 bg-white/70 p-5 shadow-panel backdrop-blur sm:grid-cols-[1fr_auto_1fr]">
            <p className="font-semibold text-ink">{problem}</p>
            <ArrowRight className="hidden self-center text-gold sm:block" size={20} />
            <p className="text-sm leading-6 text-steel">{result}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function SeoPageView({ page, navigate }: { page: SeoContent; navigate: (path: string) => void }) {
  return (
    <main className="pt-20">
      <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(185,146,82,.24),transparent_34%),radial-gradient(circle_at_12%_88%,rgba(11,92,74,.42),transparent_38%)]" />
        <img src={brandSymbol} alt="" aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 w-[620px] opacity-[.06] invert" />
        <div className="relative mx-auto max-w-5xl px-5 lg:px-8">
          <nav aria-label="İçerik yolu" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-white/55">
            <button onClick={() => navigate("/")} className="hover:text-white">Ana Sayfa</button>
            <span aria-hidden="true">/</span>
            {page.type === "article" && <><button onClick={() => navigate("/icgoruler")} className="hover:text-white">İçgörüler</button><span aria-hidden="true">/</span></>}
            <span className="text-white/80">{page.title}</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-gold">{page.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">{page.title}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-white/72">{page.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3 text-xs text-white/55">
            <span>Güncelleme: {page.updated}</span>
            {page.readingTime && <><span aria-hidden="true">•</span><span>Okuma süresi: {page.readingTime}</span></>}
          </div>
          <button onClick={() => navigate("/iletisim")} className="mt-9 inline-flex items-center gap-2 rounded-[8px] bg-gold px-5 py-3 text-sm font-semibold text-ink">
            Planlama Görüşmesi Talep Edin <ArrowRight size={17} />
          </button>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8">
        <article className="min-w-0">
          <div className="rounded-[8px] border border-ink/10 bg-ivory p-6 text-sm leading-7 text-steel">
            Bu içerik genel bilgilendirme amaçlıdır. Vergi, hukuk ve finansman sonuçları şirketin özel koşullarına ve güncel mevzuata göre değişebilir; yetki gerektiren konular ilgili uzmanlarla değerlendirilmelidir.
          </div>
          <div className="mt-12 grid gap-14">
            {page.sections.map((section, sectionIndex) => (
              <section key={section.title} id={`bolum-${sectionIndex + 1}`} className="scroll-mt-28">
                <h2 className="text-3xl font-semibold leading-tight text-ink">{section.title}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-5 text-[17px] leading-8 text-steel">{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="mt-6 grid gap-3">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex gap-3 rounded-[8px] border border-ink/10 bg-white p-4 text-sm leading-6 text-steel shadow-sm">
                        <ShieldCheck className="mt-0.5 shrink-0 text-emerald" size={18} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="mt-7 overflow-x-auto rounded-[8px] border border-ink/10 bg-white shadow-panel">
                    <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                      <thead className="bg-ink text-white">
                        <tr>{section.table.headers.map((header) => <th key={header} scope="col" className="px-5 py-4 font-semibold">{header}</th>)}</tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rowIndex) => (
                          <tr key={row.join("-")} className={rowIndex % 2 ? "bg-ivory/65" : "bg-white"}>
                            {row.map((cell, cellIndex) => <td key={cell} className={`border-t border-ink/8 px-5 py-4 leading-6 ${cellIndex === 0 ? "font-semibold text-ink" : "text-steel"}`}>{cell}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {page.path.startsWith("/vergi") || page.path.includes("vergi") ? (
            <aside className="mt-14 rounded-[8px] border border-emerald/20 bg-emerald/5 p-6">
              <h2 className="text-xl font-semibold">Güncel ve resmi kaynaklar</h2>
              <p className="mt-3 text-sm leading-6 text-steel">Oran, tarih ve parasal sınırları işlem tarihinde resmi kaynaklardan doğrulayın.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="https://www.gib.gov.tr/" target="_blank" rel="noreferrer" className="rounded-[8px] bg-white px-4 py-3 text-sm font-semibold text-emerald shadow-sm">Gelir İdaresi Başkanlığı</a>
                <a href="https://www.resmigazete.gov.tr/" target="_blank" rel="noreferrer" className="rounded-[8px] bg-white px-4 py-3 text-sm font-semibold text-emerald shadow-sm">Resmî Gazete</a>
              </div>
            </aside>
          ) : null}

          <section className="mt-16" aria-labelledby="faq-title">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-copper">Sıkça Sorulan Sorular</p>
            <h2 id="faq-title" className="mt-4 text-3xl font-semibold">Merak edilenler</h2>
            <div className="mt-7 grid gap-3">
              {page.faq.map((item) => (
                <details key={item.question} className="rounded-[8px] border border-ink/10 bg-white p-6 shadow-sm">
                  <summary className="cursor-pointer font-semibold text-ink">{item.question}</summary>
                  <p className="mt-4 leading-7 text-steel">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-16 rounded-[8px] bg-ink p-7 text-white sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">Pardus Financial</p>
            <h2 className="mt-4 text-3xl font-semibold">Rakamları tek bir karar planında buluşturalım.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/65">Şirketinizin finansal hedeflerini, nakit ihtiyacını ve vergisel etkileri birlikte değerlendirmek için kapsam görüşmesi planlayın.</p>
            <button onClick={() => navigate("/iletisim")} className="mt-7 inline-flex items-center gap-2 rounded-[8px] bg-gold px-5 py-3 text-sm font-semibold text-ink">Görüşme Talep Edin <ArrowRight size={17} /></button>
          </section>
        </article>

        <aside className="h-fit lg:sticky lg:top-28">
          <div className="rounded-[8px] border border-ink/10 bg-white p-5 shadow-panel">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-copper">Bu sayfada</p>
            <nav className="mt-4 grid gap-1" aria-label="Sayfa bölümleri">
              {page.sections.map((section, index) => (
                <a key={section.title} href={`#bolum-${index + 1}`} className="rounded-[8px] px-3 py-2 text-sm leading-5 text-steel transition hover:bg-ivory hover:text-ink">{section.title}</a>
              ))}
            </nav>
          </div>
          <div className="mt-5 rounded-[8px] border border-ink/10 bg-ivory p-5">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-copper">İlgili içerikler</p>
            <div className="mt-4 grid gap-2">
              {page.related.map((item) => (
                <button key={item.path} onClick={() => navigate(item.path)} className="rounded-[8px] bg-white px-4 py-3 text-left text-sm font-semibold leading-5 text-ink shadow-sm transition hover:text-emerald">{item.label}</button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

function SolutionsSection({ navigate }: { navigate: (path: string) => void }) {
  const icons = [PieChart, ShieldCheck, Target, CircleDollarSign, LockKeyhole, DatabaseZap];

  return (
    <Section eyebrow="Pardus Çözümleri" title="Daha fazla rapor değil, daha iyi kararlar.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {solutions.map(([title, text], index) => {
          const Icon = icons[index];
          return (
            <motion.button key={title} onClick={() => navigate("/cozumler")} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="group min-h-56 rounded-[8px] border border-ink/10 bg-white p-6 text-left shadow-panel transition hover:-translate-y-1 hover:border-gold/50">
              <div className="mb-8 grid h-11 w-11 place-items-center overflow-hidden rounded-[8px] bg-ink text-gold transition group-hover:bg-emerald">
                <Icon size={22} />
              </div>
              {index % 2 === 1 && <img src={brandSymbol} alt="" aria-hidden="true" className="mb-5 h-6 w-24 object-contain opacity-30" />}
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-steel">{text}</p>
            </motion.button>
          );
        })}
      </div>
    </Section>
  );
}

function IntelligenceSection({ navigate }: { navigate: (path: string) => void }) {
  return (
    <section className="bg-ink py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.22em] text-gold">Pardus Intelligence</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Ay sonunu beklemeyen finansal görünürlük.</h2>
          <p className="mt-6 text-lg leading-8 text-white/68">
            Muhasebe, ERP, CRM, banka ve satış sistemlerindeki verileri tek finansal yönetim ekranında buluşturuyoruz.
          </p>
          <button onClick={() => navigate("/teknoloji")} className="mt-8 inline-flex items-center gap-2 rounded-[8px] bg-gold px-5 py-3 text-sm font-semibold text-ink">
            Teknolojiyi Keşfedin <ArrowRight size={17} />
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {["Yönetici dashboardları", "Günlük nakit pozisyonu", "Bütçe-gerçekleşen uyarıları", "Ürün ve müşteri kârlılığı", "Olağandışı işlem sinyalleri", "Otomatik aksiyon takibi"].map((item, index) => (
            <motion.div key={item} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="rounded-[8px] border border-white/10 bg-white/[.06] p-5">
              {index % 3 === 0 ? <img src={brandSymbol} alt="" aria-hidden="true" className="h-6 w-20 object-contain opacity-60 invert" /> : <BarChart3 className="text-gold" size={22} />}
              <p className="mt-5 font-semibold">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ModelSection() {
  const steps = [
    ["01", "Finansal fotoğrafı çıkarırız", "Veri kaynaklarını, süreçleri, raporları ve yönetimin önceliklerini inceleriz."],
    ["02", "Yönetim sistemini tasarlarız", "Raporlama takvimi, KPI'lar, bütçe, nakit ve kontrol yapısını kurarız."],
    ["03", "Veriyi çalıştırırız", "Mevcut sistemlerden gelen veriyi düzenli ve karar alınabilir hale getiririz."],
    ["04", "Yorumlar ve aksiyona bağlarız", "Riskleri, nedenleri, senaryoları ve yapılması gerekenleri sunarız."],
  ];
  return (
    <Section eyebrow="Çalışma Modeli" title="Mevcut ekibinizle birlikte çalışan finansal yönetim katmanı.">
      <div className="grid gap-4 md:grid-cols-4">
        {steps.map(([no, title, text]) => (
          <div key={no} className="rounded-[8px] border border-ink/10 bg-white/75 p-5">
            <p className="text-sm font-semibold text-gold">{no}</p>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-4 text-sm leading-6 text-steel">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function SectorSection({ navigate }: { navigate: (path: string) => void }) {
  return (
    <Section eyebrow="Sektörler" title="Finansal kararlarının şirket büyüklüğünün gerisinde kalmasını istemeyen işletmeler için.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sectors.map(([title, text]) => (
          <button key={title} onClick={() => navigate("/sektorler")} className="rounded-[8px] border border-ink/10 bg-white p-5 text-left transition hover:border-emerald/40 hover:shadow-panel">
            <Building2 size={22} className="text-emerald" />
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-steel">{text}</p>
          </button>
        ))}
      </div>
    </Section>
  );
}

function InnerPage({ page, navigate }: { page?: Page; navigate: (path: string) => void }) {
  const current = page ?? {
    path: "/404",
    eyebrow: "404",
    title: "Aradığınız sayfaya ulaşılamıyor.",
    intro: "Finansal görünürlük kaybolmasın; ana sayfaya dönebilir veya bir görüşme planlayabilirsiniz.",
  };
  const content = useMemo(() => {
    if (current.path === "/cozumler") return solutions;
    if (current.path === "/sektorler") return sectors;
    if (current.path === "/icgoruler") return insights.map((x) => [x, "Yönetim ekipleri için uygulanabilir finansal içgörü ve kontrol listesi."]);
    if (current.path === "/hizmetler") return services.map((s) => [s.title, s.intro]);
    return undefined;
  }, [current.path]);

  return (
    <main className="pt-24">
      <section className="relative overflow-hidden bg-ink py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(185,146,82,.22),transparent_32%),radial-gradient(circle_at_20%_80%,rgba(11,92,74,.35),transparent_36%)]" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-gold">{current.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">{current.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">{current.intro}</p>
          <button onClick={() => navigate("/iletisim")} className="mt-9 inline-flex items-center gap-2 rounded-[8px] bg-gold px-5 py-3 text-sm font-semibold text-ink">
            Görüşme Talebi Gönder <ArrowRight size={17} />
          </button>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        {current.path === "/iletisim" ? (
          <ContactForm />
        ) : current.path === "/teknoloji" ? (
          <TechnologyDetail />
        ) : current.path === "/sss" ? (
          <Faq />
        ) : current.path === "/hizmetler" ? (
          <ServicesOverview navigate={navigate} />
        ) : detailedPages[current.path] ? (
          <DetailedServicePage page={current} detail={detailedPages[current.path]} navigate={navigate} />
        ) : current.path === "/hakkimizda" ? (
          <AboutDetail navigate={navigate} />
        ) : current.path === "/calisma-modelimiz" ? (
          <WorkingModelDetail />
        ) : current.path === "/cozumler" ? (
          <SolutionsDetail navigate={navigate} />
        ) : current.path === "/sektorler" ? (
          <SectorsDetail navigate={navigate} />
        ) : current.path === "/icgoruler" ? (
          <InsightsDetail navigate={navigate} />
        ) : (
          <>
            {current.bullets && (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {current.bullets.map((item) => (
                  <div key={item} className="rounded-[8px] border border-ink/10 bg-white p-5 shadow-panel">
                    <LineChart className="text-emerald" size={22} />
                    <p className="mt-5 font-semibold">{item}</p>
                  </div>
                ))}
              </div>
            )}
            {content && (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {content.map(([title, text]) => (
                  <div key={title} className="rounded-[8px] border border-ink/10 bg-white p-6 shadow-panel">
                    <p className="text-xs uppercase tracking-[.18em] text-copper">Pardus Financial</p>
                    <h2 className="mt-3 text-xl font-semibold">{title}</h2>
                    <p className="mt-4 text-sm leading-6 text-steel">{text}</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </section>
      <Cta navigate={navigate} />
    </main>
  );
}

function DetailedServicePage({ page, detail, navigate }: { page: Page; detail: DetailedPage; navigate: (path: string) => void }) {
  return (
    <div className="grid gap-12">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-start">
        <div className="rounded-[8px] border border-ink/10 bg-white p-7 shadow-panel">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-copper">Sayfa giriş metni</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink">{page.title} şirket içinde neyi değiştirir?</h2>
          <p className="mt-5 text-lg leading-8 text-steel">{detail.lead}</p>
        </div>
        <div className="relative overflow-hidden rounded-[8px] bg-ink p-7 text-white shadow-glow">
          <img src={brandSymbol} alt="" aria-hidden="true" className="pointer-events-none absolute -right-20 -top-8 w-80 opacity-[.08] invert" />
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">{detail.proofTitle ?? "Yönetim çıktısı"}</p>
          <div className="mt-6 grid gap-3">
            {(detail.proofItems ?? detail.deliverables.slice(0, 5)).map((item) => (
              <div key={item} className="flex items-center justify-between rounded-[8px] border border-white/10 bg-white/[.06] px-4 py-3">
                <span className="text-sm text-white/75">{item}</span>
                <span className="h-2 w-16 rounded-full bg-gradient-to-r from-gold to-emerald" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <DetailCard title="Bu Hizmet Hangi Sorunları Çözer?" items={detail.problems} icon={<Target size={22} />} />
        <DetailCard title="Hizmet Kapsamı" items={detail.scope} icon={<PieChart size={22} />} />
        <DetailCard title="Teslimatlar" items={detail.deliverables} icon={<ShieldCheck size={22} />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <div className="rounded-[8px] border border-ink/10 bg-white p-7 shadow-panel">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-copper">Nasıl ilerliyoruz?</p>
          <div className="mt-7 grid gap-5">
            {detail.process.map((step, index) => (
              <div key={step} className="grid grid-cols-[44px_1fr] gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-[8px] bg-ink text-sm font-semibold text-gold">{String(index + 1).padStart(2, "0")}</span>
                <p className="pt-2 text-sm leading-6 text-steel">{step}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[8px] border border-ink/10 bg-ivory p-7">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-copper">Kimler için uygun?</p>
          <h3 className="mt-4 text-3xl font-semibold leading-tight">Doğru başlangıç noktası, şirketin finansal olgunluğuna göre seçilir.</h3>
          <div className="mt-7 flex flex-wrap gap-3">
            {detail.fit.map((item) => (
              <span key={item} className="rounded-full border border-ink/10 bg-white px-4 py-3 text-sm font-semibold text-steel">{item}</span>
            ))}
          </div>
          <button onClick={() => navigate("/iletisim")} className="mt-8 inline-flex items-center gap-2 rounded-[8px] bg-ink px-5 py-3 text-sm font-semibold text-white">
            Bu kapsamı değerlendirelim <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailCard({ title, items, icon }: { title: string; items: string[]; icon: React.ReactNode }) {
  return (
    <div className="rounded-[8px] border border-ink/10 bg-white p-6 shadow-panel">
      <div className="grid h-11 w-11 place-items-center rounded-[8px] bg-ink text-gold">{icon}</div>
      <h2 className="mt-6 text-xl font-semibold">{title}</h2>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <p key={item} className="border-t border-ink/10 pt-3 text-sm leading-6 text-steel">{item}</p>
        ))}
      </div>
    </div>
  );
}

function ServicesOverview({ navigate }: { navigate: (path: string) => void }) {
  const groups = [
    ["Stratejik finans", "CFO hizmeti, finansal planlama, senaryo ve yönetim desteği", "Daha iyi ve daha hızlı karar"],
    ["Finansal görünürlük", "Check-up, tablo analizi, yönetim raporlaması ve KPI", "Tek finansal gerçeklik"],
    ["Nakit ve performans", "Nakit, işletme sermayesi, bütçe, maliyet ve kârlılık", "Kontrollü nakit ve sürdürülebilir marj"],
    ["Sermaye", "Finansman, yatırım hazırlığı, finansal model ve veri odası", "Banka/yatırımcı görüşmesine hazırlık"],
    ["Kontrol ve dönüşüm", "İç kontrol, süreç, dashboard ve otomasyon", "Kişiden bağımsız finans sistemi"],
    ["Özel durumlar", "Kriz, aile şirketi, startup, grup raporlaması ve TSRS hazırlığı", "İhtiyaca özel yönetim modeli"],
  ];

  return (
    <div className="grid gap-10">
      <div className="rounded-[8px] border border-ink/10 bg-white p-7 shadow-panel">
        <p className="max-w-5xl text-lg leading-8 text-steel">
          Finansal sorunlar birbirinden bağımsız değildir. Fiyatlandırma kârlılığı, kârlılık nakdi, nakit finansman ihtiyacını, finansman ise büyüme kapasitesini etkiler. Bu nedenle Pardus Financial hizmetleri tek tek analizlerden oluşan bir katalog değil; birbiriyle konuşan finansal yönetim modülleridir.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {groups.map(([title, scope, result], index) => (
          <motion.div key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="rounded-[8px] border border-ink/10 bg-white p-6 shadow-panel">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-copper">{title}</p>
            <p className="mt-5 min-h-16 text-sm leading-6 text-steel">{scope}</p>
            <div className="mt-6 rounded-[8px] bg-ivory p-4">
              <p className="text-xs uppercase tracking-[.16em] text-gold">Üretilen temel sonuç</p>
              <p className="mt-2 font-semibold text-ink">{result}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <button key={service.path} onClick={() => navigate(service.path)} className="rounded-[8px] border border-ink/10 bg-white p-5 text-left shadow-panel transition hover:-translate-y-1 hover:border-gold/50">
            <span className="text-[11px] font-semibold uppercase tracking-[.18em] text-copper">{service.eyebrow}</span>
            <h2 className="mt-3 text-xl font-semibold">{service.title}</h2>
            <p className="mt-3 text-sm leading-6 text-steel">{service.intro}</p>
          </button>
        ))}
      </div>
      <div className="rounded-[8px] bg-ink p-7 text-white shadow-glow">
        <p className="text-xs uppercase tracking-[.2em] text-gold">Başlangıç önerisi</p>
        <h2 className="mt-4 text-3xl font-semibold">Hangi hizmete ihtiyacınız olduğundan emin değilseniz Finansal Check-up ile başlayın.</h2>
        <p className="mt-4 max-w-3xl leading-7 text-white/68">Check-up, finansal yapının en acil sorusunu, veri kalitesi boşluklarını ve en yüksek etki yaratacak ilk modülü görünür hale getirir.</p>
        <button onClick={() => navigate("/hizmetler/finansal-check-up")} className="mt-7 rounded-[8px] bg-gold px-5 py-3 text-sm font-semibold text-ink">Check-up'ı İnceleyin</button>
      </div>
    </div>
  );
}

function AboutDetail({ navigate }: { navigate: (path: string) => void }) {
  return (
    <div className="grid gap-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[8px] border border-ink/10 bg-white p-7 shadow-panel">
          <h2 className="text-3xl font-semibold">Neden varız?</h2>
          <p className="mt-5 text-lg leading-8 text-steel">
            Bir şirketin finansal tabloları geçmişi anlatır. İyi bir finans yönetimi ise geçmişi açıklarken geleceği planlar. Nakit açığını ortaya çıkmadan görür, kârlılığın kaynağını ayrıştırır, bütçe sapmasını erken yakalar ve yönetimin seçeneklerini senaryolarla ortaya koyar.
          </p>
          <p className="mt-5 leading-7 text-steel">Pardus Financial tam olarak bu boşluğu doldurur: muhasebe kayıtları ile yönetim kararları arasındaki eksik finansal yönetim katmanını kurar.</p>
        </div>
        <div className="rounded-[8px] bg-ink p-7 text-white shadow-glow">
          <img src={brandSymbol} alt="" aria-hidden="true" className="mb-8 h-12 w-40 object-contain opacity-70 invert" />
          <h2 className="text-3xl font-semibold">Ne değiliz?</h2>
          <div className="mt-6 grid gap-3 text-sm leading-6 text-white/70">
            {[
              "Yorumsuz tablo gönderen bir raporlama hizmeti değiliz.",
              "Operasyondan kopuk teorik tavsiye üretmeyiz.",
              "Finansman veya yatırım sonucunu garanti etmeyiz.",
              "Muhasebe ekibinin rakibi değil, karar katmanıyız.",
            ].map((item) => (
              <p key={item} className="rounded-[8px] border border-white/10 bg-white/[.06] p-4">{item}</p>
            ))}
          </div>
        </div>
      </div>
      <DetailCard
        title="Nasıl çalışıyoruz?"
        icon={<DatabaseZap size={22} />}
        items={[
          "Veriye bağlıyız: görüş değil, doğrulanabilir veri ve açık varsayımlar üzerinden ilerleriz.",
          "Sonuca odaklıyız: her raporun bir karar, sorumlu veya aksiyon üretmesini bekleriz.",
          "Şeffafız: bilmediğimizi, varsaydığımızı ve doğrulanması gereken noktaları açıkça ayırırız.",
          "Bütünseliz: nakit, kârlılık, maliyet, büyüme ve finansmanı birbirinden bağımsız değerlendirmeyiz.",
          "Mevcut yapıya uyum sağlarız: şirketin ekibi, muhasebecisi ve sistemleriyle birlikte çalışırız.",
        ]}
      />
      <button onClick={() => navigate("/calisma-modelimiz")} className="justify-self-start rounded-[8px] bg-ink px-5 py-3 text-sm font-semibold text-white">Çalışma Modelimizi İnceleyin</button>
    </div>
  );
}

function WorkingModelDetail() {
  return (
    <div className="grid gap-8">
      <div className="rounded-[8px] border border-ink/10 bg-white p-7 shadow-panel">
        <p className="max-w-4xl text-lg leading-8 text-steel">
          Her şirketin finansal ihtiyacı farklıdır; fakat iyi bir finans yönetiminin kurulma sırası benzerdir. Önce mevcut durum görünür hale gelir, ardından veri ve süreç düzenlenir, sonrasında raporlama ve karar döngüsü çalıştırılır.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          ["Keşif ve kapsam", "Yönetimin öncelikleri, şirket yapısı, veri kaynakları ve mevcut sorunlar anlaşılır."],
          ["Finansal Check-up", "Son dönem tabloları, nakit, borç, alacak, stok, maliyet, bütçe ve raporlama yapısı incelenir."],
          ["Tasarım", "KPI seti, hesap mantığı, raporlama takvimi, sorumluluklar ve dashboard ihtiyaçları belirlenir."],
          ["Kurulum", "Finansal model, bütçe, nakit tahmini, yönetim raporları, prosedürler ve veri akışları oluşturulur."],
          ["Aylık yönetim", "Sonuçlar düzenli kapanır; sapmalar, riskler, senaryolar ve aksiyonlar yönetimle değerlendirilir."],
          ["Gelişim", "Şirket büyüdükçe finansman, yatırım, uluslararası raporlama veya iç kontrol gibi yeni modüller eklenir."],
        ].map(([title, text], index) => (
          <div key={title} className="rounded-[8px] border border-ink/10 bg-white p-6 shadow-panel">
            <p className="text-sm font-semibold text-gold">{String(index + 1).padStart(2, "0")}</p>
            <h2 className="mt-5 text-xl font-semibold">{title}</h2>
            <p className="mt-4 text-sm leading-6 text-steel">{text}</p>
          </div>
        ))}
      </div>
      <DetailCard title="İlk 30 Günde Beklenen Çıktılar" icon={<LineChart size={22} />} items={["Veri kaynakları ve finansal raporlama envanteri", "Öncelikli risk ve veri kalitesi tespitleri", "Yönetim KPI seti", "Nakit görünürlüğü için temel model", "Raporlama ve toplantı takvimi", "90 günlük iyileştirme planı"]} />
    </div>
  );
}

function SolutionsDetail({ navigate }: { navigate: (path: string) => void }) {
  const rows = [
    ["Pardus Check-up", "Nereden başlanacağı bilinmiyorsa", "Teşhis, risk, 90 günlük yol haritası", "Sabit kapsamlı proje", "/hizmetler/finansal-check-up"],
    ["Pardus Control", "Aylık nakit, bütçe ve rapor ihtiyacı varsa", "Raporlama, nakit, bütçe, maliyet, kontrol", "Aylık hizmet", "/hizmetler/fpa-yonetim-raporlamasi"],
    ["Pardus CFO", "Stratejik finans liderliği gerekiyorsa", "Yönetim, senaryo, finansman, board pack", "Aylık hizmet", "/hizmetler/cfo-as-a-service"],
    ["Pardus Capital", "Kredi veya yatırım süreci planlanıyorsa", "Model, dosya, veri odası, hazırlık", "Proje + opsiyonel takip", "/hizmetler/yatirima-hazirlik"],
    ["Pardus Recovery", "Nakit sıkışıklığı veya kriz varsa", "13 hafta, aksiyon, yeniden yapılandırma", "Yoğun proje + haftalık yönetim", "/hizmetler/kriz-yeniden-yapilandirma"],
    ["Pardus Intelligence", "Veri dağınık ve raporlar geçse", "Entegrasyon, dashboard, otomasyon, uyarı", "Kurulum + aylık destek", "/teknoloji"],
  ];
  return (
    <div className="grid gap-8">
      <div className="overflow-hidden rounded-[8px] border border-ink/10 bg-white shadow-panel">
        <div className="grid grid-cols-4 bg-ink px-5 py-4 text-xs font-semibold uppercase tracking-[.16em] text-gold">
          <span>Çözüm</span><span>Ne zaman?</span><span>Ana kapsam</span><span>Ticari model</span>
        </div>
        {rows.map((row) => (
          <button key={row[0]} onClick={() => navigate(row[4])} className="grid w-full grid-cols-1 gap-3 border-t border-ink/10 px-5 py-5 text-left transition hover:bg-ivory md:grid-cols-4">
            {row.slice(0, 4).map((cell, index) => <span key={cell} className={index === 0 ? "font-semibold text-ink" : "text-sm leading-6 text-steel"}>{cell}</span>)}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {solutions.map(([title, text]) => (
          <div key={title} className="rounded-[8px] border border-ink/10 bg-white p-6 shadow-panel">
            <img src={brandSymbol} alt="" aria-hidden="true" className="mb-6 h-8 w-28 object-contain opacity-35" />
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-4 text-sm leading-6 text-steel">{text}</p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[.16em] text-copper">Sonuç odaklı paket</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SectorsDetail({ navigate }: { navigate: (path: string) => void }) {
  const details = [
    ["Üretim Şirketleri", "Standart maliyet ile gerçek maliyet farkı, stok devir hızı, fire maliyeti ve kapasite kullanımının kâra etkisi birlikte izlenir.", ["Birim maliyet", "Brüt kâr", "Stok devir hızı", "Fire maliyeti"]],
    ["Aile ve Grup Şirketleri", "Ortaklar arasında şeffaflık, kâr dağıtımı, grup içi performans ve yönetim kurulu raporlaması aynı finansal gerçeklikte buluşur.", ["Ortak raporu", "Grup P&L", "Kâr dağıtım senaryosu", "İç kontrol"]],
    ["Startup ve Teknoloji", "Runway, burn rate, unit economics, yatırım milestone'ları ve yatırımcı raporlaması tek finansal ritme bağlanır.", ["Runway", "MRR/ARR", "CAC/LTV", "Yatırım modeli"]],
    ["E-Ticaret ve İhracat", "Ciro kanal, ülke, ürün, kur, lojistik ve komisyon etkileriyle birlikte gerçek kârlılığa çevrilir.", ["Kanal marjı", "Kur etkisi", "İade/komisyon", "Ülke kârlılığı"]],
    ["Proje ve Hizmet Şirketleri", "Her projenin tekliften tahsilata, ekip kullanımından katkı payına kadar finansal sonucu izlenir.", ["Proje kârlılığı", "Ekip kapasitesi", "Tahsilat", "Teklif marjı"]],
    ["Çok Şubeli İşletmeler", "Şube performansı ortak KPI, merkez gider dağıtımı, kasa/stok kontrolü ve yeni şube fizibilitesiyle yönetilir.", ["Şube P&L", "Başabaş", "Kasa farkı", "Yatırım geri dönüşü"]],
  ];
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {details.map(([title, text, metrics]) => (
        <button key={title as string} onClick={() => navigate("/iletisim")} className="rounded-[8px] border border-ink/10 bg-white p-6 text-left shadow-panel transition hover:-translate-y-1 hover:border-gold/50">
          <Building2 className="text-emerald" size={24} />
          <h2 className="mt-5 text-2xl font-semibold">{title as string}</h2>
          <p className="mt-4 text-sm leading-6 text-steel">{text as string}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {(metrics as string[]).map((metric) => <span key={metric} className="rounded-full bg-ivory px-3 py-2 text-xs font-semibold text-steel">{metric}</span>)}
          </div>
        </button>
      ))}
    </div>
  );
}

function InsightsDetail({ navigate }: { navigate: (path: string) => void }) {
  const categories = [
    ["Nakit Yönetimi", "Acil ve yüksek niyetli sorunları yakalamak", "13 haftalık nakit, işletme sermayesi, tahsilat"],
    ["Kârlılık ve Maliyet", "Üretim, ticaret ve hizmet segmentlerini çekmek", "Ürün, müşteri, proje ve fiyatlandırma"],
    ["Bütçe ve FP&A", "Planlama disiplini ve yönetim raporlaması arayan şirketlere ulaşmak", "Bütçe-gerçekleşen, rolling forecast ve KPI"],
    ["Finansman ve Yatırım", "Banka, yatırımcı ve büyüme sermayesi hazırlığını anlatmak", "Banka dosyası, yatırımcı veri odası, finansal model"],
    ["Teknoloji", "Pardus Intelligence farkını göstermek", "Dashboard, otomasyon, AI ve veri kalitesi"],
  ];
  const downloads = ["13 Haftalık Nakit Akışı Şablonu", "Yönetim Kurulu Finans Raporu Kontrol Listesi", "Yatırımcı Veri Odası Finans Checklist'i", "Şirketler İçin Finansal Sağlık Kontrolü", "Aylık Finansal Kapanış Takvimi", "Ürün ve Müşteri Kârlılığı Hesaplama Rehberi"];
  const titles = ["Şirket kâr ediyor ama kasada neden para yok?", "13 haftalık nakit akış tahmini nasıl hazırlanır?", "Nakit dönüşüm döngüsü nedir ve nasıl kısaltılır?", "Alacak yaşlandırma raporu yönetim için nasıl okunur?", "Banka bakiyesi neden nakit yönetimi değildir?", "Finansal dashboardda hangi KPI'lar olmalı?", "Yapay zekâ finansal raporlamada nerede kullanılmalı?", "ERP var ama rapor yok: sorun teknoloji mi, veri modeli mi?"];
  return (
    <div className="grid gap-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-copper">Yeni rehberler</p>
        <h2 className="mt-4 text-3xl font-semibold">Finansal planlama ve vergi planlama içerik merkezi</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Object.values(seoPages).filter((item) => item.type === "article").map((item) => (
            <button key={item.path} onClick={() => navigate(item.path)} className="rounded-[8px] border border-ink/10 bg-white p-6 text-left shadow-panel transition hover:-translate-y-1 hover:border-gold/50">
              <span className="text-xs font-semibold uppercase tracking-[.16em] text-copper">{item.readingTime}</span>
              <h3 className="mt-4 text-xl font-semibold leading-tight text-ink">{item.title}</h3>
              <p className="mt-4 line-clamp-2 text-sm leading-6 text-steel">{item.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald">Rehberi okuyun <ArrowRight size={16} /></span>
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <div className="rounded-[8px] border border-ink/10 bg-white p-7 shadow-panel">
          <h2 className="text-3xl font-semibold">İçerik omurgası</h2>
          <p className="mt-5 leading-7 text-steel">Finansal tabloları okumaktan nakit krizini önceden görmeye, ürün kârlılığından yatırım hazırlığına kadar yöneticilerin ihtiyaç duyduğu finansal konuları açık, uygulanabilir ve karar odaklı biçimde ele alıyoruz.</p>
        </div>
        <div className="grid gap-3">
          {categories.map(([title, purpose, text]) => (
            <div key={title} className="rounded-[8px] border border-ink/10 bg-white p-5 shadow-panel">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-xs uppercase tracking-[.14em] text-copper">{purpose}</p>
            <p className="mt-3 text-sm leading-6 text-steel">{text}</p>
          </div>
          ))}
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <DetailCard title="İlk içerik başlıkları" icon={<LineChart size={22} />} items={titles} />
        <DetailCard title="İndirilebilir içerik fikirleri" icon={<ShieldCheck size={22} />} items={downloads} />
      </div>
    </div>
  );
}

function TechnologyDetail() {
  const sources = ["Muhasebe ve ERP sistemleri", "CRM ve satış sistemleri", "Banka ve ödeme sistemleri", "E-ticaret ve pazar yeri verileri", "Üretim, stok ve satın alma sistemleri", "Manuel Excel ve bölüm raporları"];
  const modules = [
    ["Executive", "Gelir, brüt kâr, EBITDA yaklaşımı, nakit, borç, işletme sermayesi, bütçe sapması ve kritik uyarılar"],
    ["Cash", "Banka/kasa, 13 haftalık tahmin, tahsilat, ödeme, limit ve finansman ihtiyacı"],
    ["Profitability", "Ürün, müşteri, proje, kanal, şube ve ülke kârlılığı"],
    ["Budget", "Bütçe-gerçekleşen, sapma nedenleri, yıl sonu tahmini ve senaryolar"],
    ["Working Capital", "Alacak, borç, stok yaşlandırma ve nakit dönüşüm döngüsü"],
    ["Board", "Özet KPI, stratejik hedefler, riskler, kararlar ve aksiyonlar"],
  ];
  const automations = [
    "Günlük nakit özeti",
    "Vadesi yaklaşan alacak ve ödeme uyarıları",
    "Bütçe veya marj eşiği aşıldığında bildirim",
    "Olağandışı harcama ve işlem sinyalleri",
    "Aylık yönetim raporunun otomatik taslağı",
    "Departmanlardan veri toplama ve hatırlatma akışları",
    "Aksiyonların sorumlu ve tarih bazında takibi",
  ];
  const setup = ["Veri ve sistem envanteri", "KPI ve veri sözlüğü", "Entegrasyon ve doğrulama", "Dashboard tasarımı", "Pilot kullanım", "Yetkilendirme, eğitim ve aylık geliştirme"];

  return (
    <div className="grid gap-10">
      <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <div className="rounded-[8px] border border-ink/10 bg-white p-7 shadow-panel">
          <DatabaseZap className="text-emerald" size={30} />
          <h2 className="mt-5 text-2xl font-semibold">Bağlanabilecek veri kaynakları</h2>
          <p className="mt-4 leading-7 text-steel">Pardus Financial Intelligence, şirketinizin farklı sistemlerde kalan finansal ve operasyonel verilerini ortak tanımlar altında birleştirir. Yönetim, finans ekibi, departmanlar ve ortaklar ihtiyaçları kadar detayı aynı güvenilir veri kaynağından görür.</p>
          <div className="mt-6 grid gap-3 text-sm text-steel">
            {sources.map((item) => (
              <p key={item} className="rounded-[8px] bg-ivory px-4 py-3">{item}</p>
            ))}
          </div>
        </div>
        <DashboardVisual />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {modules.map(([name, text]) => (
          <div key={name} className="rounded-[8px] border border-ink/10 bg-white p-6 shadow-panel">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-copper">{name}</p>
            <p className="mt-4 text-sm leading-6 text-steel">{text}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
        <DetailCard title="Otomasyonlar" icon={<DatabaseZap size={22} />} items={automations} />
        <div className="rounded-[8px] bg-ink p-7 text-white shadow-glow">
          <p className="text-xs uppercase tracking-[.2em] text-gold">Yapay zekânın rolü</p>
          <h2 className="mt-4 text-3xl font-semibold">Finansal veriye soru soran yönetim deneyimi.</h2>
          <p className="mt-5 leading-7 text-white/68">Yapay zekâ; verideki değişimleri özetlemek, olası anormallikleri işaretlemek, yönetim raporu taslağı üretmek ve kullanıcıların finansal veriye doğal dille soru sormasını kolaylaştırmak için kullanılabilir. Nihai finansal yorum ve kritik kararlar insan uzman kontrolünde kalır.</p>
          <div className="mt-6 rounded-[8px] border border-white/10 bg-white/[.06] p-4 text-sm leading-6 text-white/75">
            Bu ay brüt kâr neden düştü ve düşüşün ne kadarı fiyat, hacim, ürün karması ve maliyet değişiminden kaynaklandı?
          </div>
        </div>
      </div>
      <div className="rounded-[8px] border border-ink/10 bg-white p-7 shadow-panel">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-copper">Teknoloji kurulum süreci</p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {setup.map((item, index) => (
            <div key={item} className="rounded-[8px] bg-ivory p-4">
              <p className="text-sm font-semibold text-gold">{String(index + 1).padStart(2, "0")}</p>
              <p className="mt-3 font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Faq() {
  const questions = [
    ["Pardus Financial ile mali müşavir arasındaki fark nedir?", "Mali müşavirlik; muhasebe, beyanname ve mevzuat kapsamındaki mesleki süreçleri yürütür. Pardus Financial ise mevcut finansal veriyi yönetim raporlaması, nakit, bütçe, maliyet, senaryo ve karar desteğine dönüştürür. İki yapı birbirinin alternatifi değil, tamamlayıcısıdır."],
    ["Mevcut finans ekibimizin yerine mi geçiyorsunuz?", "Her zaman değil. Çoğu projede mevcut muhasebe ve finans ekibiyle birlikte çalışır, raporlama ve karar sistemini geliştiririz. Gerektiğinde dış kaynak finans departmanı şeklinde daha geniş sorumluluk üstlenebiliriz."],
    ["Dış kaynak CFO hizmeti kimler için uygundur?", "Tam zamanlı CFO'ya henüz ihtiyaç duymayan veya mevcut finans yöneticisini stratejik kapasiteyle desteklemek isteyen büyüyen şirketler, aile işletmeleri, startup/scale-up'lar ve grup şirketleri için uygundur."],
    ["İlk adım nedir?", "Kısa bir keşif görüşmesinde şirket yapısı, sorun, hedef ve veri durumu anlaşılır. Çoğu durumda başlangıç olarak Finansal Check-up önerilir."],
    ["Finansal Check-up ne kadar sürer?", "Süre şirket büyüklüğüne, veri kalitesine ve kapsama göre belirlenir. Teklif aşamasında ihtiyaç duyulan veri listesi, çalışma takvimi ve teslimatlar açıkça paylaşılır."],
    ["Hangi verileri paylaşmamız gerekir?", "Kapsama göre finansal tablolar, mizan, banka ve kredi bilgileri, alacak/borç, stok, satış, bütçe ve operasyon verileri talep edilebilir. Yalnızca çalışma için gerekli veri istenir."],
    ["Verilerimizin güvenliği nasıl sağlanır?", "Erişimler rol bazlı ve ihtiyaçla sınırlı tasarlanır; gizlilik koşulları sözleşme ve proje planında netleştirilir."],
    ["Her ay hangi raporları alırız?", "Kapsama göre yönetici özeti, gelir tablosu ve bilanço analizi, nakit görünümü, bütçe-gerçekleşen, işletme sermayesi, maliyet/kârlılık, KPI ve risk/aksiyon raporları hazırlanır."],
    ["Raporları ne sıklıkla güncelliyorsunuz?", "Aylık raporlar temel ritimdir. Nakit, tahsilat, satış veya operasyon dashboardları ihtiyaca göre haftalık ya da günlük güncellenebilir."],
    ["Mevcut muhasebe veya ERP sistemimizle çalışabilir misiniz?", "Önce mevcut sistem ve veri kalitesi değerlendirilir. Uygun olduğu ölçüde mevcut altyapı korunur; gerekli entegrasyon, rapor eşlemesi veya veri iyileştirmesi planlanır."],
    ["Kredi veya yatırım bulmayı garanti ediyor musunuz?", "Hayır. Pardus Financial şirketi finansal olarak hazırlar; ihtiyacı, modeli, dosyayı ve veri odasını oluşturur. Finansman veya yatırım kararını ilgili banka, yatırımcı ya da yetkili kuruluş verir."],
    ["Şirket değerlemesi yapıyor musunuz?", "Yönetim ve yatırım senaryoları için finansal değerleme modellemeleri hazırlanabilir. Resmi veya yetki gerektiren değerleme raporları ilgili yetkili kuruluşlarca düzenlenmelidir."],
    ["Bağımsız denetim hizmeti veriyor musunuz?", "Pardus Financial yönetim amaçlı finansal inceleme, iç kontrol ve denetime hazırlık hizmetleri sunar. KGK mevzuatı kapsamındaki bağımsız denetim yalnızca yetkili kişi ve kuruluşlar tarafından yapılır."],
    ["Startup'lar için hangi metrikleri takip ediyorsunuz?", "İş modeline göre burn rate, runway, MRR, ARR, churn, CAC, LTV, payback, cohort, unit economics, net revenue retention ve yatırım milestone'ları izlenebilir."],
    ["Finansal kriz yaşayan şirketlerle çalışıyor musunuz?", "Evet. Pardus Recovery kapsamında 13 haftalık nakit planı, ödeme önceliği, tahsilat, maliyet ve yeniden yapılandırma senaryoları oluşturulur. Hukuki süreçlerde ilgili uzmanlarla koordinasyon gerekir."],
    ["Ücretlendirme nasıl belirlenir?", "Şirket büyüklüğü, veri kaynakları, kapsam, toplantı sıklığı ve istenen çıktıların derinliğine göre proje, aylık hizmet veya hibrit model belirlenir."],
    ["Sadece tek bir analiz yaptırabilir miyiz?", "Evet. Maliyet analizi, bütçe modeli, yatırım fizibilitesi veya nakit tahmini gibi proje bazlı çalışmalar yapılabilir. Ancak bazı sorunlar birbirine bağlı olduğunda daha geniş kapsam önerilebilir."],
  ];
  return (
    <div className="grid gap-4">
      {questions.map(([q, a]) => (
        <details key={q} className="rounded-[8px] border border-ink/10 bg-white p-6 shadow-panel">
          <summary className="cursor-pointer text-lg font-semibold">{q}</summary>
          <p className="mt-4 leading-7 text-steel">{a}</p>
        </details>
      ))}
    </div>
  );
}

function ContactForm() {
  return (
    <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
      <div className="grid gap-5">
      <div className="rounded-[8px] bg-ink p-7 text-white">
        <p className="text-xs uppercase tracking-[.2em] text-gold">İlk görüşme</p>
        <h2 className="mt-4 text-3xl font-semibold">Hangi hizmete ihtiyacınız olduğundan emin değilseniz birlikte belirleyebiliriz.</h2>
        <p className="mt-5 leading-7 text-white/65">Veri paylaşımı, kapsam ve gizlilik koşulları netleşmeden başlamaz. Finansman ve yatırım sonuçları garanti edilmez; şirketiniz sürece finansal olarak hazırlanır.</p>
      </div>
      <div className="rounded-[8px] border border-ink/10 bg-white p-6 shadow-panel">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-copper">Hızlı Pardus Recovery</p>
        <h3 className="mt-3 text-xl font-semibold">Önümüzdeki 30 günde kritik ödeme riski varsa kısa form yeterli.</h3>
        <div className="mt-5 grid gap-3 text-sm text-steel">
          {["Ad soyad", "Telefon", "Şirket", "Önümüzdeki 30 günde kritik ödeme riski var mı?", "En acil konu"].map((item) => (
            <p key={item} className="rounded-[8px] bg-ivory px-4 py-3">{item}</p>
          ))}
        </div>
      </div>
      </div>
      <form className="grid gap-4 rounded-[8px] border border-ink/10 bg-white p-6 shadow-panel">
        {["Ad soyad", "Kurumsal e-posta", "Telefon", "Şirket adı ve web sitesi"].map((label) => (
          <label key={label} className="grid gap-2 text-sm font-semibold">
            {label}
            <input className="rounded-[8px] border border-ink/10 bg-pearl px-4 py-3 outline-none transition focus:border-emerald" />
          </label>
        ))}
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold">
            Sektör
            <select className="rounded-[8px] border border-ink/10 bg-pearl px-4 py-3 outline-none transition focus:border-emerald">
              {["Üretim", "Hizmet", "Teknoloji", "Ticaret", "E-ticaret", "Diğer"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Şirket aşaması
            <select className="rounded-[8px] border border-ink/10 bg-pearl px-4 py-3 outline-none transition focus:border-emerald">
              {["Kuruluş", "Büyüme", "Yatırım", "Kurumsallaşma", "Kriz/toparlanma"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold">
            Çalışan sayısı
            <select className="rounded-[8px] border border-ink/10 bg-pearl px-4 py-3 outline-none transition focus:border-emerald">
              {["1-10", "11-50", "51-250", "250+"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Başlama zamanı
            <select className="rounded-[8px] border border-ink/10 bg-pearl px-4 py-3 outline-none transition focus:border-emerald">
              {["Hemen", "1 ay içinde", "3 ay içinde", "Araştırıyorum"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <label className="grid gap-2 text-sm font-semibold">
          İlgilendiğiniz konu
          <select className="rounded-[8px] border border-ink/10 bg-pearl px-4 py-3 outline-none transition focus:border-emerald">
            {["Check-up", "Control", "CFO", "Capital", "Recovery", "Intelligence", "Emin değilim"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          En önemli finansal sorun
          <textarea className="min-h-32 rounded-[8px] border border-ink/10 bg-pearl px-4 py-3 outline-none transition focus:border-emerald" />
        </label>
        <label className="flex items-start gap-3 text-xs leading-5 text-steel">
          <input type="checkbox" className="mt-1 h-4 w-4 rounded border-ink/20" />
          Gizlilik ve iletişim izin metnini okudum; talebimin değerlendirilmesi için benimle iletişime geçilmesini kabul ediyorum.
        </label>
        <button type="button" className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-ink px-5 py-4 text-sm font-semibold text-white transition hover:bg-emerald">
          Görüşme Talebi Gönder <Send size={17} />
        </button>
        <p className="text-xs leading-5 text-steel">Bilgileriniz yalnızca talebinizi değerlendirmek ve sizinle iletişim kurmak amacıyla kullanılacaktır.</p>
      </form>
    </div>
  );
}

function Section({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <div className="mb-10 max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[.22em] text-copper">{eyebrow}</p>
        <h2 className="mt-4 text-4xl font-semibold leading-tight text-ink sm:text-5xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Cta({ navigate }: { navigate: (path: string) => void }) {
  return (
    <section className="px-5 pb-24 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[8px] bg-ink p-8 text-white shadow-glow md:p-12">
        <img src={brandSymbol} alt="" aria-hidden="true" className="pointer-events-none absolute -right-16 -top-10 w-[480px] opacity-[.08] invert" />
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[.2em] text-gold">Sonraki adım</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">Finansal durumunuzu tahmin etmeyin. Görün.</h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/65">Pardus Financial Check-up ile mevcut yapınızı, risklerinizi ve iyileştirme alanlarınızı birlikte değerlendirelim.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button onClick={() => navigate("/iletisim")} className="rounded-[8px] bg-gold px-6 py-4 text-sm font-semibold text-ink">Finansal Check-up Talep Et</button>
            <button onClick={() => navigate("/hizmetler")} className="rounded-[8px] border border-white/15 px-6 py-4 text-sm font-semibold text-white">Hizmetleri İncele</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ navigate }: { navigate: (path: string) => void }) {
  return (
    <footer className="border-t border-ink/10 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-[1.2fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <img src={brandLogo} alt="Pardus Financial" className="h-12 w-auto object-contain" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-steel">Rakamları görün. Nedenini anlayın. Geleceği planlayın.</p>
        </div>
        {[
          ["Şirket", [["Hakkımızda", "/hakkimizda"], ["Çalışma Modeli", "/calisma-modelimiz"], ["SSS", "/sss"]]],
          ["Planlama", [["Finansal Planlama", "/finansal-planlama"], ["Vergi Planlama", "/vergi-planlama"], ["Finansal Plan Rehberi", "/blog/finansal-plan-nasil-hazirlanir"]]],
          ["İçerik", [["Vergi Planlaması Nedir?", "/blog/vergi-planlamasi-nedir"], ["Finansal Projeksiyon", "/blog/finansal-projeksiyon-nedir"], ["İletişim", "/iletisim"]]],
        ].map(([title, links]) => (
          <div key={title as string}>
            <p className="text-sm font-semibold">{title as string}</p>
            <div className="mt-4 grid gap-3">
              {(links as string[][]).map(([label, path]) => (
                <button key={path} onClick={() => navigate(path)} className="text-left text-sm text-steel hover:text-ink">{label}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-7xl px-5 pb-8 text-xs leading-5 text-steel lg:px-8">
        Pardus Financial tarafından sunulan hizmetler yönetim danışmanlığı, finansal planlama, analiz, raporlama ve süreç geliştirme kapsamındadır.
      </div>
    </footer>
  );
}

export default App;
