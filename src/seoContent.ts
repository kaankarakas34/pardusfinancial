export type SeoSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
};

export type SeoContent = {
  path: string;
  type: "service" | "article";
  eyebrow: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  updated: string;
  readingTime?: string;
  sections: SeoSection[];
  faq: { question: string; answer: string }[];
  related: { label: string; path: string }[];
};

const financialPlanningSections: SeoSection[] = [
  {
    title: "Finansal planlama nedir?",
    paragraphs: [
      "Finansal planlama, bir şirketin stratejik hedeflerini gelir, gider, yatırım, finansman, vergi, kârlılık ve nakit akışı varsayımlarıyla ölçülebilir bir modele dönüştürme sürecidir. Geçmiş dönemi raporlamakla yetinmez; şirketin önündeki 12 ayda ve daha uzun vadede hangi kaynaklara ihtiyaç duyacağını, hangi risklerle karşılaşabileceğini ve planın hangi koşullarda değişmesi gerektiğini gösterir.",
      "İyi bir finansal plan, tek bir ciro hedefinden ibaret değildir. Satış hacmi artarken tahsilat vadeleri uzuyorsa büyümenin yaratacağı işletme sermayesi ihtiyacını; yeni yatırım düşünülüyorsa yatırımın geri dönüşünü ve finansman takvimini; maliyetler değişiyorsa ürün ve müşteri kârlılığını aynı bütün içinde ele alır. Böylece yönetim yalnızca ne olacağını değil, neden olacağını ve hangi aksiyonun sonucu değiştireceğini görür.",
    ],
  },
  {
    title: "Şirketler için finansal planlama neden gereklidir?",
    paragraphs: [
      "Kârlı görünen bir şirket tahsilat gecikmeleri, hızlı stok büyümesi veya yanlış vadeli borçlanma nedeniyle nakit sıkışıklığı yaşayabilir. Benzer şekilde ciro hedefini yakalayan bir işletme, ürün karması veya maliyet artışı nedeniyle beklediği kârı üretemeyebilir. Finansal planlama bu bağlantıları karar alınmadan önce görünür kılar.",
      "Plan; ortakların, satışın, operasyonun ve finans ekibinin aynı varsayımlar üzerinden konuşmasını sağlar. Hedeflerin bütçeye, bütçenin nakit ihtiyacına ve nakit ihtiyacının finansman kararına nasıl dönüştüğü açık hale gelir. Planın düzenli olarak gerçekleşen sonuçlarla karşılaştırılması, sapmaların erken fark edilmesini ve yıl sonu sonucunu beklemeden düzeltici aksiyon alınmasını sağlar.",
    ],
    bullets: [
      "Büyümenin ihtiyaç duyacağı nakdi önceden hesaplamak",
      "Gelir, gider ve kârlılık hedeflerini operasyonel sürücülerle ilişkilendirmek",
      "Vergi ödemelerini ve finansman takvimini nakit planına dahil etmek",
      "Baz, iyimser ve stres senaryolarında finansal dayanıklılığı ölçmek",
      "Bütçe–gerçekleşen sapmalarını sorumlu ve aksiyonlarla izlemek",
    ],
  },
  {
    title: "Finansal plan hangi bileşenleri içermelidir?",
    paragraphs: [
      "Kapsam şirketin iş modeline göre değişir; ancak karar üretmeyen, yalnızca gelir ve gider toplamlarını gösteren bir tablo yeterli değildir. Finansal planın varsayımları açık, hesaplamaları izlenebilir ve bilanço ile nakit akışına bağlı olmalıdır.",
    ],
    table: {
      headers: ["Bileşen", "Yanıtladığı temel soru", "Örnek çıktı"],
      rows: [
        ["Gelir planı", "Satış hangi ürün, kanal ve hacimle oluşacak?", "Aylık ciro ve brüt kâr"],
        ["Gider planı", "Sabit ve değişken giderler nasıl davranacak?", "Departman ve maliyet merkezi bütçesi"],
        ["Nakit akışı", "Hangi ay ne kadar nakit açığı veya fazlası var?", "13 haftalık ve 12 aylık nakit tahmini"],
        ["Yatırım planı", "Yatırım ne zaman yapılacak ve geri dönüşü nedir?", "CAPEX ve geri ödeme modeli"],
        ["Finansman planı", "İhtiyaç hangi vade ve kaynakla karşılanacak?", "Borç servis ve limit görünümü"],
        ["Vergi planı", "Kararların vergi ve ödeme zamanı etkisi nedir?", "Vergi ödeme projeksiyonu"],
        ["Senaryolar", "Varsayımlar değişirse sonuç ne olur?", "Baz, iyimser ve stres senaryosu"],
      ],
    },
  },
  {
    title: "Finansal planlama nasıl yapılır?",
    paragraphs: [
      "Süreç mevcut finansal durumun ve veri kalitesinin incelenmesiyle başlar. Son 12–24 aylık gelir tablosu, bilanço, nakit hareketleri, satış, alacak, borç, stok ve kredi verileri aynı tanımlarla bir araya getirilir. Tek seferlik gelir ve giderler ayrıştırılır; geçmiş performansın hangi operasyonel sürücülerle oluştuğu belirlenir.",
      "Ardından yönetimin hedefleri somut varsayımlara çevrilir. Örneğin yüzde 25 büyüme hedefi; müşteri sayısı, fiyat, satış hacmi, kanal karması ve tahsilat vadesiyle açıklanmalıdır. Giderler sabit, değişken ve yarı değişken olarak modellenir. Personel, pazarlama, yatırım ve finansman kararları ilgili döneme yerleştirilir. Gelir tablosu, bilanço ve nakit akışı birbirine bağlanarak planın finansal bütünlüğü kontrol edilir.",
      "Son adım tek bir tahmin üretmek değil, karar eşikleri oluşturmaktır. Satış yüzde 10 düşük kalırsa, kur veya maliyet artarsa, tahsilat süresi uzarsa nakit ve kârın nasıl değişeceği test edilir. Yönetim için takip edilecek göstergeler, sapma toleransları ve aksiyon sahipleri belirlenir. Böylece finansal plan yıllık bir dosya olmaktan çıkar ve aylık karar döngüsüne dönüşür.",
    ],
  },
  {
    title: "1, 3 ve 5 yıllık finansal planlar",
    paragraphs: [
      "Bir yıllık plan, aylık gelir–gider, nakit, tahsilat, ödeme, vergi ve kısa vadeli finansman kararlarını ayrıntılı izler. Üç yıllık plan büyüme, kapasite, yeni ürün, yatırım, borçlanma ve sermaye ihtiyacını yıllık veya çeyreklik görünümde test eder. Beş yıllık plan ise şirket değerini, uzun vadeli yatırım dönüşünü ve farklı stratejik seçenekleri değerlendirmek için kullanılır.",
      "Vade uzadıkça rakamların kesinliği azalır; bu nedenle uzun vadeli planın amacı sahte bir hassasiyet üretmek değil, kararların yönünü ve kaynak ihtiyacını göstermektir. Yakın dönem ayrıntılı, uzak dönem ise ana sürücüler ve senaryolarla modellenmelidir. Plan düzenli rolling forecast ile güncellendiğinde değişen koşullar modele eklenir ve ileriye dönük görünüm korunur.",
    ],
  },
  {
    title: "Senaryo bazlı finansal planlama ve stres testi",
    paragraphs: [
      "Baz senaryo yönetimin en olası beklentisini, iyimser senaryo fırsatların gerçekleştiği durumu, stres senaryosu ise şirketin dayanıklılığını sınayan olumsuz koşulları gösterir. Senaryolar yalnızca satış yüzdesini değiştirmekle kalmamalı; fiyat, hacim, brüt marj, tahsilat süresi, stok günü, kur, faiz ve finansman erişimi gibi birbiriyle ilişkili değişkenleri içermelidir.",
      "Örneğin satışların yüzde 10 azalmasıyla birlikte tahsilat süresinin 15 gün uzadığı bir stres senaryosu, kârdan daha önce nakit açığı yaratabilir. Bu durumda hangi harcamaların ertelenebileceği, minimum nakit rezervinin ne olduğu ve finansman görüşmesine ne zaman başlanması gerektiği önceden belirlenir. Amaç geleceği kusursuz tahmin etmek değil, olası geleceklere hazırlıklı olmaktır.",
    ],
  },
  {
    title: "Pardus Financial finansal planlama süreci",
    paragraphs: [
      "Pardus Financial, finansal planı şirketin muhasebe verisinden kopuk bir Excel çalışması olarak ele almaz. Önce veri, iş modeli ve yönetim hedefleri incelenir; ardından gelir, maliyet, nakit, bilanço, yatırım, finansman ve vergi etkileri birbirine bağlı bir modelde kurulur. Varsayımlar yönetimle birlikte netleştirilir ve her önemli sonucun hangi sürücüden geldiği görünür hale getirilir.",
      "Çalışma sonunda yönetim, aylık finansal planı, nakit ihtiyacını, senaryo sonuçlarını, kritik KPI'ları ve öncelikli aksiyonları tek bir karar setinde izleyebilir. İhtiyaca göre bütçe kurulumu, rolling forecast, yatırım fizibilitesi, finansman hazırlığı ve yönetim raporlaması aynı model üzerine eklenebilir. Çıktılar şirketin kendi ekibiyle sürdürülebilecek biçimde dokümante edilir.",
    ],
  },
];

const taxPlanningSections: SeoSection[] = [
  {
    title: "Vergi planlama nedir?",
    paragraphs: [
      "Vergi planlama, şirketin yatırım, finansman, sözleşme, fiyatlandırma, yapılanma ve nakit kararlarının vergisel sonuçlarını işlem gerçekleşmeden önce değerlendirme sürecidir. Amaç kayıt dışı bir avantaj yaratmak veya vergiyi gizlemek değil; yürürlükteki mevzuat çerçevesinde doğru yükümlülüğü, doğru zamanda ve öngörülebilir bir nakit planıyla yönetmektir.",
      "Vergi planlaması yalnızca yıl sonunda ödenecek kurumlar vergisinin tahmini değildir. KDV, stopaj, geçici vergi, finansman giderleri, amortisman, teşvik ve istisnalar, ilişkili taraf işlemleri ve şirketin faaliyet gösterdiği sektöre özgü düzenlemeler birlikte ele alınır. Her uygulamanın şirketin gerçek işlemleri, belgeleri ve güncel mevzuat şartları üzerinden değerlendirilmesi gerekir.",
    ],
  },
  {
    title: "Şirketlerde vergi planlaması neden yıl sonuna bırakılamaz?",
    paragraphs: [
      "Vergi sonucu çoğu zaman dönem sonunda görünür, ancak sonucu oluşturan kararlar yıl boyunca alınır. Bir yatırımın zamanı ve finansman biçimi, bir sözleşmenin fiyat ve ödeme hükümleri, ilişkili şirketlerle yapılan işlemler veya yurt dışına yapılan ödemeler farklı vergi ve nakit etkileri doğurabilir. İşlem tamamlandıktan sonra seçenekler daralır ve bazı riskler geri döndürülemez hale gelebilir.",
      "Düzenli vergi planı, tahmini ticari kâr ile vergi matrahı arasındaki farkları açıklar, ödeme dönemlerini nakit akışına ekler ve belirsiz alanları işlem öncesinde uzman değerlendirmesine taşır. Böylece yönetim sürpriz vergi ödemeleriyle karşılaşmadan yatırım, temettü, borçlanma ve işletme sermayesi kararlarını daha sağlıklı verebilir.",
    ],
  },
  {
    title: "Vergi planlamasında incelenen alanlar",
    table: {
      headers: ["Alan", "İncelenen konu", "Yönetim açısından çıktı"],
      rows: [
        ["Kurumlar vergisi", "Kazanç, gider, indirim ve istisnaların şartları", "Tahmini vergi ve risk görünümü"],
        ["KDV", "Hesaplanan, indirilecek ve devreden KDV yapısı", "Nakit etkisi ve iade ihtiyacı"],
        ["Yatırımlar", "Amortisman, teşvik, finansman ve zamanlama", "Toplam yatırım maliyeti"],
        ["Finansman", "Borç/özkaynak, faiz, kur ve örtülü sermaye riski", "Vergi sonrası finansman maliyeti"],
        ["İlişkili taraflar", "Fiyat, hizmet, borçlanma ve dokümantasyon", "Transfer fiyatlandırması risk haritası"],
        ["Yurt dışı işlemler", "Stopaj, anlaşmalar ve işyeri oluşumu", "Sınır ötesi vergi değerlendirmesi"],
        ["Teşvikler", "Faaliyet ve yatırım şartları", "Uygunluk ve başvuru yol haritası"],
      ],
    },
  },
  {
    title: "Vergi planlama ile muhasebe ve beyanname aynı şey midir?",
    paragraphs: [
      "Muhasebe, gerçekleşmiş işlemlerin kaydedilmesi ve finansal bilgilerin üretilmesi için temel altyapıdır. Beyanname süreci ise ilgili dönemde doğan yükümlülüklerin mevzuata uygun biçimde beyan edilmesini kapsar. Vergi planlama bu verileri kullanır; ancak gelecekte alınacak kararların olası sonuçlarına odaklanır.",
      "Pardus Financial'ın rolü, yönetim kararlarını finansal model ve nakit akışıyla birlikte değerlendirmek, gerekli vergi başlıklarını erken aşamada görünür kılmak ve şirketin mali müşaviri veya yetkili vergi uzmanıyla koordinasyonu desteklemektir. Beyanname, tasdik veya yetki gerektiren görüşler ilgili meslek mensupları tarafından yürütülür. Bu ayrım hem uzmanlık sınırlarını hem de şirketin karar kalitesini korur.",
    ],
  },
  {
    title: "Vergi yükü ve nakit akışı birlikte nasıl planlanır?",
    paragraphs: [
      "Verginin gider olarak kayda alındığı dönem ile ödendiği tarih aynı olmayabilir. Ayrıca satış tahsil edilmeden KDV veya kazanca bağlı başka yükümlülüklerin ödeme zamanı gelebilir. Bu nedenle vergi tahmini mutlaka haftalık veya aylık nakit akışına eklenmeli; ödeme tarihleri, mahsup ve iade ihtimalleri ayrı satırlarda izlenmelidir.",
      "Basit bir yaklaşımda tahmini ticari kârdan kanunen kabul edilmeyen giderler, istisna ve indirimler gibi kalemlere ilişkin köprü oluşturulur; ortaya çıkan tahmini matrah üzerinden, güncel oran ve şirketin özel durumu uzmanla doğrulanarak ödeme senaryosu hazırlanır. Pardus Financial içeriklerinde güncel oranları sabit metne gömmek yerine Gelir İdaresi Başkanlığı ve Resmî Gazete kaynaklarının işlem tarihinde kontrol edilmesini esas alır.",
    ],
  },
  {
    title: "Vergi risk analizi nasıl yapılır?",
    paragraphs: [
      "Risk analizi; işlem hacmi, parasal önem, mevzuat belirsizliği, belge kalitesi ve olası etkinin birlikte değerlendirilmesiyle yapılır. İlişkili taraf bakiyeleri, ortaklar cari hesabı, yurt dışı ödemeler, teşvik uygulamaları, sürekli devreden KDV, yüksek finansman giderleri ve tek seferlik önemli işlemler öncelikli inceleme alanları arasında olabilir.",
      "Her bulgu için mevcut durum, dayanak belge, sorumlu kişi, yapılacak doğrulama ve hedef tarih belirlenir. Riskin varlığı otomatik olarak hatalı uygulama anlamına gelmez; amaç belirsizliği erken tespit edip doğru uzman görüşü ve belgeyle yönetmektir. Düzenli kontrol, vergi incelemesine hazırlığın yanında finansal planın güvenilirliğini de artırır.",
    ],
  },
  {
    title: "Pardus Financial vergi planlama yaklaşımı",
    paragraphs: [
      "Çalışma, şirketin iş modeli, ortaklık yapısı, yatırım ve finansman planı, geçmiş finansal verileri ve önümüzdeki dönem bütçesinin incelenmesiyle başlar. Tahmini vergi ödemeleri nakit akışına bağlanır; yönetim kararlarının vergi sonrası kârlılık ve likidite üzerindeki etkisi senaryolarla gösterilir. Teknik görüş gerektiren alanlar şirketin mali müşaviri, yeminli mali müşaviri veya hukuk danışmanıyla koordineli yürütülür.",
      "Çıktı; varsayımları açık vergi–nakit projeksiyonu, öncelikli risk listesi, işlem öncesi kontrol noktaları ve sorumluları belirlenmiş aksiyon planıdır. Pardus Financial kesin vergi tasarrufu veya sonuç garantisi vermez. Hedef, mevzuata uygun seçeneklerin zamanında değerlendirilmesi, vergisel etkilerin finansal kararlara dahil edilmesi ve yönetimin sürprizlerle değil senaryolarla çalışmasıdır.",
    ],
  },
];

const article = (
  path: string,
  title: string,
  seoTitle: string,
  description: string,
  intro: string,
  sections: SeoSection[],
  faq: SeoContent["faq"],
  related: SeoContent["related"],
): SeoContent => ({ path, type: "article", eyebrow: "Pardus Financial Rehber", title, seoTitle, description, intro, updated: "22 Eylül 2026", readingTime: "10–12 dakika", sections, faq, related });

export const seoPages: Record<string, SeoContent> = {
  "/finansal-planlama": {
    path: "/finansal-planlama", type: "service", eyebrow: "Finansal Planlama Danışmanlığı",
    title: "Şirketler İçin Finansal Planlama ve Finansal Projeksiyon",
    seoTitle: "Finansal Planlama Danışmanlığı | Pardus Financial",
    description: "Şirketiniz için gelir, gider, nakit, vergi ve finansman senaryolarını birleştiren finansal planlama danışmanlığı. Planınızı birlikte oluşturalım.",
    intro: "Finansal planlama, şirket hedeflerini ölçülebilir gelir, gider, nakit, yatırım, vergi ve finansman senaryolarına dönüştürür. Pardus Financial ile büyümenin ne kadar kaynak gerektirdiğini, risklerin ne zaman ortaya çıkacağını ve hangi aksiyonların sonucu değiştireceğini önceden görün.",
    updated: "22 Eylül 2026", sections: financialPlanningSections,
    faq: [
      { question: "Finansal planlama danışmanlığı hangi şirketler için uygundur?", answer: "Büyüme, yatırım, finansman veya nakit yönetimi kararlarını sayısal bir modele bağlamak isteyen KOBİ, aile şirketi, startup ve grup şirketleri için uygundur. Kapsam şirketin veri olgunluğu ve karar ihtiyacına göre belirlenir." },
      { question: "Finansal plan ile bütçe aynı şey midir?", answer: "Bütçe finansal planın önemli bir parçasıdır; ancak finansal plan ayrıca bilanço, nakit akışı, yatırım, finansman, vergi, senaryo ve riskleri de kapsar." },
      { question: "Finansal plan ne sıklıkla güncellenmelidir?", answer: "Aylık gerçekleşen sonuçlarla karşılaştırılması ve önemli varsayımlar değiştiğinde rolling forecast yaklaşımıyla güncellenmesi önerilir. Nakit planı daha sık, örneğin haftalık izlenebilir." },
      { question: "Finansal projeksiyon için hangi veriler gerekir?", answer: "Geçmiş finansal tablolar, satış ve fiyat verileri, giderler, alacak–borç, stok, kredi, yatırım ve yönetim hedefleri temel girdilerdir. Veri listesi iş modeline göre netleştirilir." },
      { question: "Pardus Financial kesin sonuç veya finansman garantisi verir mi?", answer: "Hayır. Çalışma kararları destekleyen varsayım ve senaryolar üretir; gelecekteki sonuçlar ve üçüncü taraf finansman kararları garanti edilemez." },
    ],
    related: [
      { label: "Vergi planlama hizmeti", path: "/vergi-planlama" },
      { label: "Finansal plan nasıl hazırlanır?", path: "/blog/finansal-plan-nasil-hazirlanir" },
      { label: "Finansal projeksiyon nedir?", path: "/blog/finansal-projeksiyon-nedir" },
      { label: "3 yıllık finansal plan rehberi", path: "/blog/3-yillik-finansal-plan" },
    ],
  },
  "/vergi-planlama": {
    path: "/vergi-planlama", type: "service", eyebrow: "Vergi Planlama Danışmanlığı",
    title: "Şirketler İçin Vergi Planlama ve Vergi Stratejisi",
    seoTitle: "Vergi Planlama ve Vergi Stratejisi | Pardus Financial",
    description: "Vergi planlama ile yatırım, finansman ve nakit kararlarının vergisel etkilerini önceden görün. Mevzuata uygun vergi stratejinizi değerlendirelim.",
    intro: "Vergi planlama, yalnızca dönem sonunda ödenecek tutarı hesaplamak değildir. Şirketinizin yatırım, finansman, nakit akışı ve yapılanma kararlarının vergisel etkilerini işlem öncesinde değerlendirerek yükümlülükleri daha öngörülebilir hale getirir.",
    updated: "22 Eylül 2026", sections: taxPlanningSections,
    faq: [
      { question: "Vergi planlaması yasal mıdır?", answer: "Evet; vergi planlaması yürürlükteki mevzuata uygun seçeneklerin değerlendirilmesidir. Geliri gizlemek, gerçeğe aykırı belge veya kayıt kullanmak vergi planlaması değildir." },
      { question: "Vergi planlama ne zaman yapılmalıdır?", answer: "Yıllık bütçe hazırlanırken başlamalı ve önemli yatırım, finansman, sözleşme, ortaklık veya yurt dışı işlem kararlarından önce güncellenmelidir." },
      { question: "Vergi planlama muhasebecinin yerine geçer mi?", answer: "Hayır. Muhasebe ve beyan süreçlerini tamamlar; gelecekteki yönetim kararlarının vergi ve nakit etkisini planlamaya odaklanır. Yetki gerektiren işler ilgili meslek mensuplarınca yürütülür." },
      { question: "Vergi planlama çalışmasının çıktıları nelerdir?", answer: "Kapsama göre vergi–nakit projeksiyonu, risk haritası, işlem öncesi kontrol listesi, teşvik uygunluk başlıkları ve sorumluları belirlenmiş aksiyon planı hazırlanır." },
      { question: "Vergi tasarrufu garanti edilir mi?", answer: "Hayır. Sonuç şirketin işlemlerine, belgelerine ve güncel mevzuata bağlıdır. Pardus Financial mevzuata uygun seçenekleri ve finansal etkileri değerlendirir; kesin tasarruf garantisi vermez." },
    ],
    related: [
      { label: "Finansal planlama danışmanlığı", path: "/finansal-planlama" },
      { label: "Vergi planlaması nedir?", path: "/blog/vergi-planlamasi-nedir" },
      { label: "Vergi yükü nasıl planlanır?", path: "/blog/vergi-yuku-nasil-planlanir" },
      { label: "Vergi risk analizi rehberi", path: "/blog/vergi-risk-analizi" },
    ],
  },
};

seoPages["/blog/finansal-plan-nasil-hazirlanir"] = article(
  "/blog/finansal-plan-nasil-hazirlanir", "Şirketler İçin Finansal Plan Nasıl Hazırlanır?", "Finansal Plan Nasıl Hazırlanır? | 7 Adımlı Rehber", "Şirketler için finansal plan hazırlamanın 7 adımını; gelir, gider, nakit, yatırım, finansman ve senaryo örnekleriyle öğrenin.",
  "Finansal plan hazırlamak, gelecek yılın cirosunu tahmin edip giderleri altına yazmaktan ibaret değildir. Güvenilir bir plan; satış varsayımlarını maliyet, tahsilat, yatırım, vergi ve finansman etkileriyle birleştirir.",
  [
    { title: "1. Mevcut finansal durumu analiz edin", paragraphs: ["Son 12–24 aylık gelir tablosu, bilanço ve nakit akışını aynı dönem ve tanımlarla karşılaştırın. Tek seferlik kalemleri ayırın; brüt marj, faaliyet gideri, alacak günü, stok günü, borç günü ve borç servis kapasitesi gibi temel göstergeleri çıkarın. Geçmiş veri kusurluysa önce veri kalitesini düzeltin; hatalı başlangıç noktası en ayrıntılı modeli bile yanıltır."] },
    { title: "2. Gelir tahminini sürücülerle kurun", paragraphs: ["Ciroyu yalnızca geçmiş yıla bir büyüme yüzdesi ekleyerek tahmin etmeyin. Ürün, müşteri, kanal, fiyat, hacim, yenileme ve kayıp oranı gibi gerçek iş sürücülerini kullanın. Satış ekibinin pipeline bilgisiyle finans ekibinin gerçekleşen verisini uzlaştırın. Her varsayımın sahibi, dayanağı ve güncelleme tarihi belli olsun."] },
    { title: "3. Giderleri davranışına göre modelleyin", paragraphs: ["Giderleri sabit, değişken ve yarı değişken olarak ayırın. Personel planı, ücret artışları, kira, enerji, lojistik, pazarlama ve yazılım gibi kalemleri ilgili operasyonel sürücülere bağlayın. Bu ayrım, satış değiştiğinde hangi giderin kendiliğinden değişeceğini ve hangisi için yönetim kararı gerektiğini gösterir."] },
    { title: "4. Nakit akışını ekleyin", paragraphs: ["Gelirin kayda alınması ile tahsil edilmesi, giderin oluşması ile ödenmesi farklı tarihlerde olabilir. Alacak ve borç vadelerini, stok ihtiyacını, vergi ödemelerini, kredi taksitlerini ve yatırımları aylık nakit planına ekleyin. Planlanan büyümenin işletme sermayesi ihtiyacını hesaplamadan yalnızca kâra bakmak sık yapılan bir hatadır."] },
    { title: "5. Yatırım ve finansman planını bağlayın", paragraphs: ["Makine, şube, yazılım veya kapasite yatırımlarını ödeme takvimi, amortisman, devreye alma tarihi ve beklenen katkısıyla modelleyin. Finansman ihtiyacını tutar kadar vade ve geri ödeme yapısıyla da değerlendirin. Kısa vadeli nakit açığını uzun vadeli yatırım finansmanından ayırın."] },
    { title: "6. Senaryolar ve stres testleri oluşturun", paragraphs: ["Baz senaryoya ek olarak satışın düştüğü, maliyetin arttığı veya tahsilatın uzadığı koşulları test edin. Senaryolar için minimum nakit, borç servis oranı ve brüt marj gibi eşikler tanımlayın. Eşik aşıldığında hangi harcamanın erteleneceği veya hangi finansman aksiyonunun başlatılacağı önceden belirlenmelidir."] },
    { title: "7. Planı aylık yönetim döngüsüne alın", paragraphs: ["Her ay gerçekleşen sonuçları planla karşılaştırın; sapmayı fiyat, hacim, maliyet, zamanlama ve kur gibi nedenlere ayırın. Yalnızca rakamı güncellemek yerine yıl sonu tahminini ve aksiyon listesini yenileyin. Finansal plan ancak karar toplantılarında düzenli kullanıldığında yaşayan bir yönetim aracına dönüşür."] },
  ],
  [
    { question: "Finansal plan kaç yıllık hazırlanmalıdır?", answer: "Operasyon için aylık detayda 12 ay; yatırım ve büyüme kararları için 3 yıl; stratejik seçenekler için 5 yıllık sürücü bazlı görünüm kullanılabilir." },
    { question: "Finansal plan için Excel yeterli midir?", answer: "Başlangıçta yeterli olabilir. Önemli olan versiyon kontrolü, varsayım şeffaflığı, gelir tablosu–bilanço–nakit bağlantısı ve düzenli güncellemedir." },
    { question: "Planı kim hazırlamalıdır?", answer: "Finans ekibi modeli koordine eder; satış, operasyon, insan kaynakları ve yönetim varsayımların sahibi olmalıdır." },
  ],
  [{ label: "Finansal planlama danışmanlığı", path: "/finansal-planlama" }, { label: "Vergi planlama", path: "/vergi-planlama" }, { label: "Finansal projeksiyon nedir?", path: "/blog/finansal-projeksiyon-nedir" }],
);

seoPages["/blog/finansal-projeksiyon-nedir"] = article(
  "/blog/finansal-projeksiyon-nedir", "Finansal Projeksiyon Nedir ve Nasıl Hazırlanır?", "Finansal Projeksiyon Nedir? Nasıl Hazırlanır?", "Finansal projeksiyonun gelir, gider, bilanço ve nakit bileşenlerini; varsayım, senaryo ve sık yapılan hatalarla öğrenin.",
  "Finansal projeksiyon, şirketin gelecekteki gelir tablosu, bilanço ve nakit akışını açık varsayımlarla tahmin eder. Amaç tek bir kesin rakam üretmek değil, kararların olası finansal sonuçlarını karşılaştırmaktır.",
  [
    { title: "Finansal projeksiyon ne işe yarar?", paragraphs: ["Projeksiyon; büyüme için gerekli nakdi, yatırımın geri dönüşünü, borç servis kapasitesini ve sermaye ihtiyacını ölçer. Banka veya yatırımcı sunumunda kullanılan rakamların operasyonel hedeflerle tutarlı olmasını sağlar. Yönetim farklı seçenekleri aynı model içinde karşılaştırabilir."] },
    { title: "Gelir ve gider projeksiyonu", paragraphs: ["Gelir; fiyat, hacim, müşteri, kanal veya abonelik gibi sürücülerle modellenir. Giderler sabit ve değişken davranışına göre ayrılır. Brüt kâr varsayımı satış planından bağımsız bırakılmamalı; ürün karması ve maliyet değişimiyle birlikte hesaplanmalıdır."] },
    { title: "Nakit ve bilanço projeksiyonu", paragraphs: ["Tahsilat, ödeme ve stok günleri bilanço bakiyelerini; bu bakiyeler de nakit ihtiyacını belirler. Kredi, yatırım, amortisman, vergi ve özkaynak hareketleri eklenerek üç finansal tablo birbirine bağlanır. Bilançosuz projeksiyon, büyümenin işletme sermayesi etkisini kaçırabilir."] },
    { title: "Varsayımlar ve senaryolar", paragraphs: ["Her varsayımın kaynağı ve sahibi bulunmalıdır. Baz, iyimser ve stres senaryoları; satış, marj, vade, kur ve faiz değişkenlerini tutarlı biçimde değiştirmelidir. Sonuçlar nakit, kârlılık, borçluluk ve finansman ihtiyacı üzerinden karşılaştırılır."] },
    { title: "Finansal projeksiyonda sık yapılan hatalar", bullets: ["Ciroyu dayanağı olmadan doğrusal büyütmek", "Tahsilat ve ödeme vadelerini modellememek", "Gelir tablosunu bilanço ve nakde bağlamamak", "Vergi ve yatırım ödemelerini dışarıda bırakmak", "Tek senaryoyu kesin gelecek gibi sunmak", "Gerçekleşen sonuçlarla modeli güncellememek"] },
  ],
  [{ question: "Finansal projeksiyon ile bütçe arasındaki fark nedir?", answer: "Bütçe yönetimin onayladığı hedefi, projeksiyon ise mevcut bilgilerle beklenen sonucu gösterir. Yıl içinde birbirinden farklılaşabilir." }, { question: "Projeksiyon ne sıklıkla güncellenir?", answer: "Aylık kapanış sonrası ve önemli varsayımlar değiştiğinde güncellenmesi uygundur." }, { question: "Projeksiyon garanti midir?", answer: "Hayır. Varsayımlara dayalı bir karar modelidir; belirsizlik senaryolarla gösterilmelidir." }],
  [{ label: "Finansal planlama hizmeti", path: "/finansal-planlama" }, { label: "Finansal plan hazırlama rehberi", path: "/blog/finansal-plan-nasil-hazirlanir" }, { label: "3 yıllık finansal plan", path: "/blog/3-yillik-finansal-plan" }],
);

seoPages["/blog/3-yillik-finansal-plan"] = article(
  "/blog/3-yillik-finansal-plan", "3 Yıllık Finansal Plan Nasıl Hazırlanır?", "3 Yıllık Finansal Plan Nasıl Hazırlanır?", "Büyüme, yatırım, finansman ve nakit ihtiyacını kapsayan 3 yıllık finansal planı varsayım ve stres senaryolarıyla hazırlayın.",
  "3 yıllık finansal plan, bugünkü kararların orta vadeli nakit, kârlılık, borçluluk ve şirket değeri üzerindeki etkisini gösterir. Yakın dönem ayrıntılı, sonraki yıllar ise ana iş sürücüleriyle modellenmelidir.",
  [
    { title: "Üç yıllık plan neden gereklidir?", paragraphs: ["Yeni kapasite, şube, ürün veya pazar kararlarının etkisi çoğu zaman bir mali yıla sığmaz. Üç yıllık görünüm yatırımın devreye girişini, satış rampasını, işletme sermayesini ve geri ödeme takvimini aynı modelde izlemeyi sağlar."] },
    { title: "Büyüme varsayımlarını belirleyin", paragraphs: ["Pazar büyüklüğü kadar şirketin satış kapasitesi, fiyatlama, müşteri kazanımı ve operasyon kısıtları dikkate alınmalıdır. İlk yıl aylık, ikinci ve üçüncü yıl çeyreklik veya yıllık sürücüler kullanılabilir. Hızlı büyümenin tahsilat ve stok ihtiyacını artıracağı unutulmamalıdır."] },
    { title: "Yatırım ve işletme sermayesi ihtiyacını hesaplayın", paragraphs: ["Yatırım harcaması, devreye alma zamanı, kapasite ve amortisman modele eklenir. Alacak, stok ve borç günleri satış büyümesiyle birlikte projekte edilir. Böylece kârlı büyümenin yaratabileceği nakit açığı görünür olur."] },
    { title: "Finansman yapısını test edin", paragraphs: ["Borç ve özkaynak seçenekleri; vade, maliyet, teminat ve nakit akışına uyum açısından karşılaştırılır. Faiz ve kur stresleri borç servis kapasitesine uygulanır. Finansman ihtiyacının ortaya çıkacağı tarihten önce hazırlık takvimi kurulur."] },
    { title: "Stres senaryosu ve karar eşikleri", paragraphs: ["Satışların gecikmesi, marjın düşmesi veya yatırım maliyetinin artması gibi birleşik senaryolar hazırlanır. Minimum nakit, net borç/FAVÖK ve faiz karşılama gibi eşikler yönetimin risk iştahına göre tanımlanır. Her eşik için önceden belirlenmiş aksiyon bulunmalıdır."] },
  ],
  [{ question: "3 yıllık plan aylık mı hazırlanır?", answer: "İlk yılın aylık, sonraki yılların çeyreklik veya yıllık olması çoğu şirket için dengeli bir yaklaşımdır." }, { question: "Enflasyon nasıl ele alınır?", answer: "Fiyat, ücret ve maliyet varsayımları ayrı sürücüler olarak modellenmeli; nominal ve reel değişim karıştırılmamalıdır." }, { question: "Plan her yıl yeniden mi yapılır?", answer: "Rolling yaklaşımda gerçekleşen dönem çıkarılır ve ileriye yeni dönem eklenerek görünüm güncel tutulur." }],
  [{ label: "Finansal planlama danışmanlığı", path: "/finansal-planlama" }, { label: "Finansal projeksiyon rehberi", path: "/blog/finansal-projeksiyon-nedir" }, { label: "Vergi planlama", path: "/vergi-planlama" }],
);

seoPages["/blog/vergi-planlamasi-nedir"] = article(
  "/blog/vergi-planlamasi-nedir", "Vergi Planlaması Nedir? Şirketler İçin Kapsamlı Rehber", "Vergi Planlaması Nedir? Şirketler İçin Rehber", "Vergi planlamasının ne olduğunu, vergi kaçırmadan farkını, ne zaman ve hangi verilerle yapılması gerektiğini şirketler için öğrenin.",
  "Vergi planlaması, şirketin ticari kararlarının vergi ve nakit etkisini işlem gerçekleşmeden önce görmesini sağlar. Mevzuata uygun planlama ile hukuka aykırı vergi kaçırma arasındaki sınır nettir.",
  [
    { title: "Vergi planlaması ne anlama gelir?", paragraphs: ["Vergi planlama; yatırım, finansman, sözleşme, teşvik, yapılanma ve ilişkili taraf işlemlerinin yürürlükteki mevzuat çerçevesinde değerlendirilmesidir. Hedef yalnızca daha az vergi değil; yükümlülüğün tutarını, zamanını ve riski öngörülebilir kılmaktır."] },
    { title: "Vergi planlaması ile vergi kaçırma arasındaki fark", paragraphs: ["Vergi planlaması gerçek işlemlere, doğru belgelere ve mevzuatın izin verdiği seçeneklere dayanır. Geliri gizlemek, sahte belge kullanmak veya gerçeğe aykırı kayıt oluşturmak hukuka aykırıdır ve planlama olarak adlandırılamaz. Belirsiz konular yetkili uzman görüşüyle değerlendirilmelidir."] },
    { title: "Şirketler neden vergi planlaması yapmalıdır?", paragraphs: ["Beklenmeyen vergi ödemeleri likiditeyi bozabilir; yatırım veya finansman kararlarının vergi sonrası maliyeti beklenenden farklı olabilir. Düzenli planlama, ödeme takvimini nakit akışına bağlar, riskli alanları erken gösterir ve teşvik ya da istisna şartlarının zamanında kontrolünü sağlar."] },
    { title: "Vergi planlaması ne zaman yapılmalıdır?", paragraphs: ["Bütçe döneminde temel plan kurulmalı; önemli sözleşme, yatırım, borçlanma, ortaklık, temettü ve yurt dışı işlem öncesinde güncellenmelidir. Yıl sonu kontrolü yararlıdır ancak işlem tamamlandıktan sonra seçenekler sınırlanabilir."] },
    { title: "Hangi veriler incelenir?", bullets: ["Gelir tablosu, bilanço ve mizan", "Satış, gider ve yatırım bütçesi", "KDV ve diğer vergi hesapları", "Kredi, faiz ve kur bilgileri", "İlişkili taraf ve ortak cari hareketleri", "Teşvik, istisna ve yurt dışı işlem belgeleri"] },
    { title: "Güncel kaynaklar nasıl kontrol edilir?", paragraphs: ["Oran, tarih ve parasal sınırlar değişebileceği için işlem tarihinde Gelir İdaresi Başkanlığı, Resmî Gazete ve ilgili kamu kurumlarının güncel düzenlemeleri kontrol edilmelidir. Genel internet yazıları tek başına teknik görüş yerine geçmez."] },
  ],
  [{ question: "Küçük şirketler de vergi planlaması yapmalı mı?", answer: "Evet. Beklenmeyen bir ödeme küçük işletmenin nakit akışını oransal olarak daha fazla etkileyebilir." }, { question: "Vergi planlaması sadece kurumlar vergisini mi kapsar?", answer: "Hayır. KDV, stopaj, finansman, teşvik, ilişkili taraf ve uluslararası işlemler gibi birçok başlığı kapsayabilir." }, { question: "Planlama ne kadar sürer?", answer: "Şirketin işlem hacmi, veri kalitesi ve kapsamına göre değişir; düzenli güncelleme tek seferlik çalışmadan daha değerlidir." }],
  [{ label: "Vergi planlama hizmeti", path: "/vergi-planlama" }, { label: "Finansal planlama", path: "/finansal-planlama" }, { label: "Vergi yükü rehberi", path: "/blog/vergi-yuku-nasil-planlanir" }],
);

seoPages["/blog/vergi-yuku-nasil-planlanir"] = article(
  "/blog/vergi-yuku-nasil-planlanir", "Şirketlerde Vergi Yükü Nasıl Planlanır?", "Vergi Yükü Nasıl Planlanır? | Şirket Rehberi", "Şirketlerde vergi yükünü; efektif vergi oranı, yatırım, finansman, nakit akışı ve riskler üzerinden mevzuata uygun planlayın.",
  "Vergi yükünü planlamak, yalnızca yıl sonu kârına bir oran uygulamak değildir. Ticari kâr ile vergi matrahı arasındaki farklar, ödeme takvimi ve kararların vergi sonrası nakit etkisi birlikte değerlendirilmelidir.",
  [
    { title: "Vergi yükü nedir?", paragraphs: ["Vergi yükü; şirketin farklı vergi türleri nedeniyle taşıdığı ekonomik ve nakit etkisini ifade eder. Muhasebe gideri, beyan edilen tutar ve ödeme tarihi farklılaşabilir. Bu nedenle yönetim raporunda tahmini yük, nakit ödeme ve belirsiz pozisyonlar ayrı gösterilmelidir."] },
    { title: "Efektif vergi oranı nasıl değerlendirilir?", paragraphs: ["Efektif oran genel olarak vergi giderinin vergi öncesi kâra oranlanmasıyla incelenebilir; ancak tek başına teşhis değildir. Kanunen kabul edilmeyen giderler, istisnalar, geçmiş yıl zararları ve ertelenmiş vergi gibi kalemler fark yaratabilir. Hesaplama güncel mevzuat ve şirketin özel durumu üzerinden uzmanla doğrulanmalıdır."] },
    { title: "Vergi yükünü etkileyen faktörler", bullets: ["Faaliyet konusu ve şirket yapısı", "Giderlerin niteliği ve belgelendirme", "Yatırım ve amortisman politikası", "Finansman ve ilişkili taraf işlemleri", "KDV yapısı ve tahsilat vadeleri", "Teşvik, istisna ve indirim şartları", "Yurt dışı ödemeler ve anlaşmalar"] },
    { title: "Yatırım kararlarının etkisi", paragraphs: ["Yatırımın satın alma bedeli dışında KDV, amortisman, finansman ve devreye alma etkileri bulunur. Yatırım teşviki uygunluğu, karar verilmeden önce ilgili resmi şartlarla kontrol edilmelidir. Vergi avantajı tek başına ekonomik olmayan bir yatırımı haklı çıkarmaz."] },
    { title: "Finansman kararlarının etkisi", paragraphs: ["Faiz, kur, vade, borç/özkaynak dengesi ve ilişkili taraftan borçlanma farklı vergi riskleri doğurabilir. Nominal finansman maliyeti yerine vergi sonrası toplam maliyet ve nakit ödeme planı karşılaştırılmalıdır."] },
    { title: "Vergi risklerini önceden belirlemek", paragraphs: ["Belge eksikliği, sıra dışı işlemler ve mevzuat belirsizliği risk matrisinde önem ve olasılığa göre sınıflandırılır. Yüksek öncelikli işlemler için teknik görüş, ek belge veya süreç değişikliği planlanır. Bu yaklaşım kesin sonuç vaat etmez; karar kalitesini ve hazırlığı artırır."] },
  ],
  [{ question: "Efektif vergi oranı düşükse plan başarılı mıdır?", answer: "Her zaman değil. Oranın nedeni, sürdürülebilirliği ve mevzuata uygunluğu analiz edilmelidir." }, { question: "Vergi yükü nakit akışına nasıl eklenir?", answer: "Beyan ve ödeme tarihleri aylık/haftalık nakit planında ayrı satırlarda gösterilir; mahsup ve iade varsayımları ayrıca belirtilir." }, { question: "Oranlar bu rehberde neden verilmedi?", answer: "Vergi oranları ve şartlar değişebilir. İşlem tarihinde resmi kaynak ve şirketin özel durumu üzerinden doğrulama gerekir." }],
  [{ label: "Vergi planlama danışmanlığı", path: "/vergi-planlama" }, { label: "Finansal planlama", path: "/finansal-planlama" }, { label: "Vergi risk analizi", path: "/blog/vergi-risk-analizi" }],
);

seoPages["/blog/vergi-risk-analizi"] = article(
  "/blog/vergi-risk-analizi", "Vergi Risk Analizi Nedir? Şirketler Riskleri Nasıl Yönetir?", "Vergi Risk Analizi Nedir? Nasıl Yapılır?", "Vergi riski oluşturan işlemleri, risk matrisi yöntemini, belge ve süreç kontrollerini şirketler için adım adım öğrenin.",
  "Vergi risk analizi, şirketin işlemlerindeki mevzuat, belge, hesaplama ve süreç belirsizliklerini önem ve olasılığa göre görünür kılar. Amaç inceleme tahmini yapmak değil, yönetilebilir bir kontrol planı oluşturmaktır.",
  [
    { title: "Vergi riski nedir?", paragraphs: ["Bir işlemin farklı yorumlanması, şartların eksik karşılanması, belgenin yetersiz olması veya beyanın hatalı zamanlanması finansal sonuç doğurabilir. Risk yalnızca ek vergi değildir; faiz, ceza, nakit baskısı, yönetim zamanı ve itibar etkisini de içerebilir."] },
    { title: "Risk oluşturan işlemler", bullets: ["İlişkili taraf ve ortak cari işlemleri", "Yurt dışı ödemeler ve hizmet alımları", "Teşvik, istisna ve indirim uygulamaları", "Sürekli devreden KDV veya iade süreçleri", "Yüksek finansman giderleri", "Birleşme, bölünme, devir ve önemli varlık satışları", "Eksik veya tutarsız sözleşme ve belgeler"] },
    { title: "Geçmiş dönemler nasıl incelenir?", paragraphs: ["Finansal tablolar, beyannameler, mizan ve destekleyici belgeler arasında analitik kontroller yapılır. Büyük değişimler ve olağan dışı bakiyeler işlem seviyesinde açıklanır. İnceleme, yetki gerektiren tasdik veya denetimin yerine geçmez; yönetimin risk görünümünü destekler."] },
    { title: "Risk matrisi nasıl oluşturulur?", paragraphs: ["Her konu olasılık, parasal etki, mevzuat belirsizliği ve belge kalitesi açısından puanlanır. Risk sahibi, yapılacak doğrulama, hedef tarih ve durum kaydedilir. Kırmızı alanlar teknik görüş ve acil aksiyon; sarı alanlar izleme ve belge tamamlama; yeşil alanlar rutin kontrol gerektirir."] },
    { title: "Düzenli vergi kontrolü", paragraphs: ["Risk matrisi üç aylık veya önemli işlemler öncesinde güncellenebilir. Bütçe ve nakit planıyla bağlantı kurulduğunda olası ödeme etkileri önceden görülür. Sürecin mali müşavir, finans, hukuk ve operasyon sorumluları arasında net sahipliği olmalıdır."] },
  ],
  [{ question: "Vergi risk analizi inceleme garantisi verir mi?", answer: "Hayır. Hiçbir çalışma inceleme olmayacağını veya belirli bir sonucu garanti edemez; amaç riskleri erken görüp doğru aksiyonu almaktır." }, { question: "Analiz kimlerle yürütülür?", answer: "Finans ve yönetim ekibiyle birlikte, gerektiğinde mali müşavir, YMM ve hukuk danışmanının teknik katkısıyla yürütülür." }, { question: "Ne sıklıkla güncellenmelidir?", answer: "Risk profiline göre üç aylık, altı aylık veya önemli işlem öncesi güncelleme uygundur." }],
  [{ label: "Vergi planlama hizmeti", path: "/vergi-planlama" }, { label: "Vergi planlaması nedir?", path: "/blog/vergi-planlamasi-nedir" }, { label: "Finansal planlama", path: "/finansal-planlama" }],
);

export const seoRoutes = Object.keys(seoPages);
