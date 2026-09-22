# Pardus Financial — On-Page SEO Denetimi ve Uygulama Notları

Tarih: 22 Eylül 2026

## Yönetici özeti

Sitenin önceki sürümü tek sayfa React/Vite uygulamasıydı. Ana başlık ve site genelindeki metinler “dış kaynak CFO” etrafında konumlanıyor; talep edilen iki ana konu olan **finansal planlama** ve **vergi planlama** için indekslenebilir, özgün URL ve içerik bulunmuyordu. Sayfa bazlı title, description, canonical, robots, yapılandırılmış veri, sitemap ve doğru iç link kümeleri yoktu.

İlk uygulama sprintinde ana sayfa konumlandırması değiştirildi; iki ticari pillar sayfa ve her birini destekleyen üçer rehber oluşturuldu. Sayfalara dinamik metadata, canonical, Open Graph, Article/Service, FAQPage, BreadcrumbList ve Organization şemaları eklendi. `robots.txt`, XML sitemap ve SPA yönlendirme kuralları oluşturuldu.

## Güncel SERP ve rakip bulguları

### Finansal planlama

Google sonuçlarında [Oracle Türkiye](https://www.oracle.com/tr/performance-management/planning/what-is-financial-planning/), [GTech](https://www.gtech.com.tr/finansal-planlama-nedir-nasil-yapilir/), bankalar ve muhasebe yazılımları ağırlık taşıyor. Bu sayfalar kavramsal kapsam ve alan adı otoritesi açısından güçlü; ancak sonuçların önemli bölümü yazılım veya bireysel finans niyetine kayıyor. Kurumsal danışmanlık, gelir tablosu–bilanço–nakit bağlantısı, vergi etkisi ve doğrudan hizmet dönüşümü çoğu sonuçta birlikte sunulmuyor.

Pardus için fırsat: “şirketler için finansal planlama danışmanlığı” niyetini; somut teslimatlar, sürücü bazlı planlama, 1/3/5 yıllık plan, stres testi ve vergi–nakit entegrasyonuyla sahiplenmek.

### Vergi planlama

Sonuçlarda uzun rehberler ve mali müşavir siteleri öne çıkıyor. [İnce Müşavirlik](https://www.incemusavirlik.com/blog/vergi-planlamasi-nedir-sirketler-icin-vergi-planlama-rehberi) problem dili, uzun kapsam, örnekler ve güncellik sinyalleriyle güçlü. [Final Point CPA](https://www.finalpointcpa.com/2026/07/07/sirketler-icin-vergi-planlamasi-nedir-vergi-riskini-azaltan-10-adimli-kontrol-listesi/) kontrol listesi formatını kullanıyor. Buna karşılık arama sonuçlarında iki H1 kullanımı, içerik–hizmet niyetinin karışması, sınırlı cluster iç linkleme ve kesin/güncel mevzuat ifadelerine aşırı bağımlılık görülebiliyor.

Pardus için fırsat: vergi planlamayı muhasebe hizmeti gibi değil; yatırım, finansman, nakit akışı ve finansal planlama kararlarının vergi sonrası etkisini yöneten bir karar modeli olarak konumlandırmak. Teknik konularda GİB ve Resmî Gazete'ye kaynak vermek, oranları sabit metne gömmemek ve yetki sınırını açıkça belirtmek YMYL güvenini güçlendirir.

## Uygulanan on-page düzeltmeler

- Ana sayfa title, meta description, H1, ilk paragraf ve CTA'lar iki ana kelimeye göre yeniden yazıldı.
- `/finansal-planlama` ve `/vergi-planlama` ticari pillar sayfaları oluşturuldu.
- Altı destek içerik yayıma hazır hale getirildi: finansal plan hazırlama, finansal projeksiyon, 3 yıllık plan, vergi planlaması, vergi yükü ve vergi risk analizi.
- Tek H1, hiyerarşik H2 yapısı, ilk paragrafta hedef konu, semantik terimler, tablolar, kontrol listeleri ve SSS kullanıldı.
- Her sayfadan pillar ve kardeş içeriğe bağlanan cluster iç linkleri eklendi.
- Vergi içeriklerine GİB ve Resmî Gazete resmi kaynak bağlantıları ve genel bilgilendirme notu eklendi.
- Dinamik title, description, canonical, robots, Open Graph ve Twitter meta etiketleri eklendi.
- Service/Article, FAQPage, BreadcrumbList ve Organization JSON-LD şemaları eklendi.
- 404 durumları `noindex, nofollow`; geçerli sayfalar `index, follow` olarak işaretlendi.
- `robots.txt`, `sitemap.xml`, favicon ve SPA deep-link yönlendirmeleri eklendi.
- Mobil uyumlu içerik tablosu, breadcrumb, sticky içerik menüsü ve erişilebilir bağlantı adları eklendi.

## Kalan yüksek öncelikli işler

1. Canlı alan adı `pardusfinancial.com` değilse `robots.txt` ve `sitemap.xml` içindeki alan adı yayın öncesi değiştirilmelidir.
2. Site hâlen istemci tarafında render ediliyor. Google render edebilse de maksimum tarama güvenilirliği için SSG/SSR (ör. Astro veya Next.js) ya da build-time prerender önerilir.
3. Hakkımızda sayfasına gerçek danışman isimleri, deneyim, mesleki yetkinlikler ve editoryal inceleme süreci eklenmelidir. Uydurma yazar/uzman bilgisi eklenmemiştir.
4. Gerçek adres, telefon, e-posta, KVKK/aydınlatma, gizlilik ve çerez sayfaları tamamlanmalıdır.
5. Search Console ve GA4 kurulmalı; sitemap gönderilmeli, indeks kapsamı ve sorgu bazlı CTR izlenmelidir.
6. Plan dosyasındaki diğer hizmet kümeleri ikinci sprintte özgün pillar sayfalara taşınmalıdır. Öncelik: nakit akışı, bütçe, kârlılık, finansal raporlama, finansman ve şirket değerleme.
7. Her içerik için özgün, marka uyumlu WebP kapak görseli hazırlanmalı; genişlik/yükseklik değerleri ve açıklayıcı alt metin eklenmelidir.

## Ölçüm planı

- Birincil: “finansal planlama”, “finansal planlama danışmanlığı”, “vergi planlama”, “vergi planlama danışmanlığı” görünürlük ve tıklamaları.
- İkincil: ilgili rehberlerin indeks sayısı, ilk 20/10 sıralama sayısı ve pillar sayfalara organik geçiş.
- Dönüşüm: organik oturumdan iletişim sayfası görüntüleme, CTA tıklaması ve nitelikli görüşme talebi.
- Teknik: indekslenebilir URL sayısı, canonical uyumu, Core Web Vitals, 404 ve yönlendirme hataları.
