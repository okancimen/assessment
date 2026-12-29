export type TrackId = 'tech' | 'business' | 'data-analytics' | 'digital-marketing'
export type Locale = 'tr' | 'es' | 'fr' | 'ar' | 'zh' | 'ru'

interface Role { title: string; skills: string }
interface DomainTopic { n: string; topic: string; detail: string }
interface Faq { q: string; a: string }
interface Phase { phase: string; q: number; measure: string }
interface Profile { title: string; body: string }
interface OtherTrack { href: string; label: string; desc: string }

export interface TrackData {
  meta: { title: string; description: string }
  hero: { badge: string; h1: string; p: string; cta: string; blogLink: string; trust: string[] }
  domain: { heading: string; intro: string; topics: DomainTopic[] }
  roles: { heading: string; intro: string; list: Role[] }
  whoFor: { heading: string; intro: string; profiles: Profile[] }
  phases: { heading: string; intro: string; rows: Phase[] }
  faq: { heading: string; list: Faq[] }
  otherTracks: { heading: string; list: OtherTrack[] }
  blog: { heading: string }
  employerBrief?: { heading: string; paragraphs: string[] }
  prepGuide?: { heading: string; paragraphs: string[] }
  finalCta: { h2: string; p: string; btn: string; footnote: string }
  breadcrumb: { home: string; track: string }
  ui: { phaseLabel: string; questionsLabel: string; measuresLabel: string; startCta: string; audience: string; offerDesc: string; prerequisite: string }
}

// ─── TURKISH ────────────────────────────────────────────────────────────────

const TR: Record<TrackId, TrackData> = {
  'tech': {
    meta: {
      title: 'Teknoloji Staj Değerlendirmesi — Teknoloji Hazırlık Raporu Al',
      description: '14–18 yaş arası öğrenciler için ücretsiz yapay zeka destekli teknoloji staj değerlendirmesi. Kodlama mantığı, algoritmalar, siber güvenlik, UX ve yazılım becerileri.',
    },
    hero: {
      badge: 'Teknoloji Alanı',
      h1: 'Teknoloji stajına hazır olduğunu kanıtla.',
      p: 'Ücretsiz 34 soruluk değerlendirmemiz kodlama mantığı, algoritmalar, siber güvenlik ve UX gibi konulardaki hazırlığını ölçer. Sonunda 0–100 arası puanlar ve başvurularına hazırlanırken kullanabileceğin kişisel bir rapor alırsın.',
      cta: 'Ücretsiz başvur — Teknoloji alanı →',
      blogLink: 'Staj rehberlerini oku',
      trust: ['✓ Öğrenciler için ücretsiz', '✓ 14–18 yaş', '✓ 20 dakika', '✓ Yapay zeka puanlaması', '✓ Kişiselleştirilmiş hazırlık raporu'],
    },
    domain: {
      heading: 'Teknoloji alanı ne ölçer.',
      intro: '10 senaryo bazlı soru — herhangi bir teknoloji stajyerinin ilk gününde karşılaşacağı temel konuları kapsar.',
      topics: [
        { n: '01', topic: 'Algoritma ve Hesaplamalı Düşünce', detail: 'Kod yollarını izle, çıktıyı tahmin et, farklı yaklaşımların verimliliğini değerlendir.' },
        { n: '02', topic: 'Veri Tipleri ve Değişkenler', detail: "Tamsayıların, stringlerin, boolean'ların ve dizilerin gerçek senaryolarda nasıl davrandığını anla." },
        { n: '03', topic: 'Döngüler ve Koşullar', detail: 'For/while döngülerini ve if/else dallarını oku — kodun ne çıktı üreteceğini tahmin et.' },
        { n: '04', topic: 'Hata Ayıklama ve Hata Analizi', detail: 'Kısa bir kod parçasındaki mantık hatasını veya sözdizimi hatasını bul.' },
        { n: '05', topic: 'Yazılım Geliştirme Yaşam Döngüsü', detail: 'Görevleri (kullanıcı hikayeleri, QA, dağıtım) doğru SDLC aşamasıyla eşleştir.' },
        { n: '06', topic: 'Siber Güvenlik Temelleri', detail: 'Kimlik avı, SQL enjeksiyonu ve diğer yaygın tehdit kalıplarını tanı.' },
        { n: '07', topic: 'Ağ Temelleri', detail: 'DNS, HTTP, IP adresleri ve verinin internet üzerinde nasıl seyahat ettiğini anla.' },
        { n: '08', topic: 'UX ve Arayüz Tasarımı', detail: 'Mockup kararlarını değerlendir — hangi düzen kullanıcı hedefine daha iyi hizmet eder.' },
        { n: '09', topic: 'Teknoloji Araç Seçimi', detail: 'Tanımlanan bir problem için doğru aracı (veritabanı, çerçeve, hizmet) seç.' },
        { n: '10', topic: 'Teknoloji Etiği ve Dijital Vatandaşlık', detail: 'GDPR, yapay zeka önyargısı, erişilebilirlik gereksinimleri ve dijital refahla ilgili durumları değerlendir.' },
      ],
    },
    roles: {
      heading: 'Teknoloji stajının götürdüğü yerler.',
      intro: 'Bu alandaki işlerden örnekler ve kullandıkları beceriler. Eduentry staj veya iş yerleştirmesi yapmaz.',
      list: [
        { title: 'Junior Yazılım Geliştirici', skills: 'Python, JavaScript, versiyon kontrolü, kod incelemesi' },
        { title: 'BT Destek Analisti', skills: 'Sorun giderme, ağ, bilet sistemleri, son kullanıcı desteği' },
        { title: 'Siber Güvenlik Analisti', skills: 'Tehdit tespiti, SIEM araçları, güvenlik açığı taraması, olay yanıtı' },
        { title: 'UX / UI Tasarımcı', skills: 'Figma, kullanıcı araştırması, wireframing, erişilebilirlik, tasarım sistemleri' },
        { title: 'Veri Mühendisi', skills: 'SQL, ETL hattı, bulut altyapısı, veri modelleme' },
        { title: 'QA / Test Mühendisi', skills: 'Test otomasyonu, hata raporlama, Selenium, regresyon testi' },
      ],
    },
    whoFor: {
      heading: 'Teknoloji alanı kimler için.',
      intro: "Dolu bir yarışma özgeçmişine ihtiyaç yoktur. Bir teknolog gibi düşünebildiğini kanıtlaman gerekiyor — bu değerlendirme tam olarak bunu ölçer.",
      profiles: [
        { title: 'Öz öğreniciler', body: 'Kendi başına bir şeyler inşa ettin — Scratch, Python öğreticileri, oyun modları, web siteleri. Hiç resmi stajın olmadı ama teknolojiyle problem çözmeyi biliyorsun. Bu değerlendirme nerede güçlü olduğunu ve neyi geliştirmen gerektiğini gösterir.' },
        { title: 'GCSE Bilgisayar Bilimi öğrencisi', body: "GCSE'de Bilgisayar Bilimi okuyor ya da okumak üzeresin ve teorik bilgini destekleyecek gerçek iş deneyimi istiyorsun. Alan soruları aynı kavramsal düzeyde hazırlanmış — senaryo bazlı, ezber değil." },
        { title: 'Meraklı problem çözücüler', body: "Bilişimi resmi olarak öğrenmedin ama doğal olarak analitiksin — bulmacaları seviyorsun, şeylerin nasıl çalıştığını merak ediyorsun. Genel yetenek aşamaları senin için tasarlandı. Merak ve muhakeme burada önemlidir." },
      ],
    },
    phases: {
      heading: '34 sorunun tamamı.',
      intro: 'Uyarlanabilir değerlendirme soru zorluğunu gerçek zamanlı olarak ayarlar. Her adımda sana uygun biçimde zorlanırsın ve raporun tam olarak nerede öne çıktığını yansıtır.',
      rows: [
        { phase: 'Genel Yetenek', q: 10, measure: 'Sözel muhakeme, sayısal muhakeme, örüntü tanıma' },
        { phase: 'Teknoloji Alanı', q: 10, measure: 'Kodlama mantığı, siber güvenlik, UX, ağ, etik' },
        { phase: 'İş Yeri Becerileri', q: 8, measure: 'Durumsal yargı, iletişim, baskı altında takım çalışması' },
        { phase: 'İlgi Profili', q: 6, measure: 'Alan uyumu, motivasyon, öğrenme stili, rol uygunluğu' },
      ],
    },
    faq: {
      heading: 'Sıkça sorulan sorular.',
      list: [
        { q: 'Teknoloji alanını almak için kod yazmayı bilmem gerekiyor mu?', a: 'Hayır — değerlendirme hesaplamalı düşünceyi ve mantıksal akıl yürütmeyi ölçer, programlama sözdizimini değil. Kodlama deneyimin olmadan da iyi bir sonuç alabilirsin. Bununla birlikte, daha önce kod yazdıysan alan soruları daha tanıdık gelecektir.' },
        { q: "14–18 yaş öğrencilerine staj teklif eden teknoloji şirketleri nasıl bulunur?", a: 'Bazı büyük şirketler lise öğrencileri için iş deneyimi veya tanıtım programları açar; birçok küçük yerel işletme de istek üzerine öğrenci kabul eder. Tarihler, yaş sınırları ve konumlar her yıl değişir, bu yüzden şirketin kendi kariyer sayfasına bak. Eduentry staj ayarlamaz; başvuruyu doğrudan şirkete sen yaparsın.' },
        { q: 'Teknoloji alanı GCSE Bilgisayar Bilimi ile nasıl karşılaştırılır?', a: "Alan soruları benzer kavramları (algoritmalar, veri, ağlar) kapsar ancak sınav tarzı değil, senaryo bazlıdır. Kavramı gerçek bir iş durumuna uygularsın. GCSE CS okumayan öğrenciler yine de iyi performans gösterebilir — senaryolar erişilebilir tasarlanmıştır." },
        { q: 'Eduentry hazırlık raporum üniversite Bilgisayar Bilimi başvurusuna yardımcı olur mu?', a: 'Destekleyici bir bilgi olarak kullanabilirsin: her bölümdeki puanın ve gelişmek için ne yaptığın üzerine somut bir şey anlatmanı sağlar. Bu bizim kendi testimizin sonucudur, resmi bir belge değildir ve bunu şart koşan bir üniversite veya işveren bilmiyoruz. Notlarının, projelerinin ve deneyiminin yanında bir hazırlık aracı olarak düşün.' },
        { q: 'Daha iyi puan almak için yeniden değerlendirme alabilir miyim?', a: 'Her hesap bir tam değerlendirme hakkı alır. Hazır değilsen blogumuzda Teknoloji alanı için hedefli hazırlık rehberleri mevcuttur.' },
      ],
    },
    otherTracks: {
      heading: 'Diğer staj alanları',
      list: [
        { href: '/tr/is-dunyasi',          label: 'İş Dünyası',        desc: 'Strateji, finans, operasyon' },
        { href: '/tr/veri-analitigi',    label: 'Veri Analitiği',    desc: 'Veri, istatistik, içgörüler' },
        { href: '/tr/dijital-pazarlama', label: 'Dijital Pazarlama', desc: 'SEO, sosyal medya, kampanyalar' },
      ],
    },
    blog: { heading: 'Daha fazla okuma' },
    employerBrief: {
      heading: 'Teknoloji işverenlerinin gerçekte aradıkları — ve öğrencilerin nerede yetersiz kaldığı.',
      paragraphs: [
        'Bir teknoloji ekibi staj başvurusunu değerlendirirken ilk filtre neredeyse hiçbir zaman notlar değildir. İşverenler somut bir sinyal arıyor: bu kişi hafif baskı altında mantıklı düşünebiliyor mu? Yıllarını sistem hatalarını çözerek geçirmiş bir teknoloji ekibi müdürü, ilk üç çözümün işe yaramadığı sorunları çözmüş biridir. Aradığı şey Bilgisayar Bilimi dersinden A alan biri değil; yapılandırılmış belirsizlikle başa çıkabilen, tanımadığı bir problemi parçalara ayırıp makul bir girişimde bulunan biridir. Bu yetenek, adayın bir mantık problemini nasıl ele aldığında, oluşturduğu küçük bir şeyi nasıl anlattığında ve CV\'sinin teknolojiyi gerçekten anlayıp anlamadığını yansıtıp yansıtmadığında ortaya çıkar.',
        'Teknoloji stajlarına başvuran öğrencilerin en yaygın hatası, henüz sahip olmadıkları deneyimleri ön plana çıkarırken gerçek düşüncelerini göz ardı etmektir. "Pek kodlama deneyimim yok ama problem çözmeyi seviyorum" yazan öğrenci seçiciye hiçbir şey söylememiştir. "Çevrimiçi bir Python betiğini inceleyerek mantığını değiştirdim" yazan öğrenci ise gerçek bir şey göstermiştir. Seçiciler "teknolojiyle tutkuluyum" ve "öğrenmeye hevesliyim" gibi ifadeleri defalarca okuyor; bu ifadeler anlamsızlaştı. Öne çıkan şey özgünlüktür: yaptığın belirli bir şey, çözdüğün belirli bir problem, önce zorlandığın sonra anladığın belirli bir kavram. Özgünlüğün yokluğu, umut vaat eden öğrencilerin ilk aşamada elenmesinin en tutarlı nedenidir.',
        'Teknoloji alanında on beş ya da on altı yaşında güçlü bir aday, cilalı bir ürün geliştirmiş olmak zorunda değildir. Göstermesi gereken şey, teknolojiyi sadece tüketmek yerine düşünerek kullandığıdır. Algoritmanın ne olduğunu, versiyon kontrolünün neden var olduğunu ve bir web isteğinin tarayıcıdan sunucuya nasıl gittiğini sade bir dille açıklayabilmeli. Kısa bir mantık parçasını okuyup ne yapacağını tahmin edebilmeli. Bir şey ürettiğine dair bir kaydı olmalı; değiştirilmiş bir Scratch oyunu, formül dolu bir elektronik tablo veya basit bir HTML sayfası olsa bile. Çıta mutlak anlamda düşük değil — ama çoğu adayın sandığından daha yüksek.',
        'Eduentry Teknoloji değerlendirmesi, bu becerilerin etrafında kurulmuştur. Domain bölümü sözdizimi ezberi değil, algoritma takibi, hata ayıklama muhakemesi, sistem kavramları ve teknoloji etiğini test eder. Genel yetenek aşamaları, teknoloji ekiplerinin her şeyin üstünde değer verdiği altta yatan muhakeme yeteneğini ölçer. Raporun her aşama için 0–100 arası bir puan verir. Bu, bizim kendi testimizin sonucudur ve diğer öğrencilerle bir sıralama değildir. Nerede güçlü olduğunu ve neyi çalışman gerektiğini görmek, başvurularında somut bir örnek vermek için kullanabilirsin.',
      ],
    },
    prepGuide: {
      heading: 'Teknoloji alan soruları için dört haftalık hazırlık rehberi.',
      paragraphs: [
        'Birinci hafta doğru zihinsel temeli kurmakla ilgili. Teknoloji domain\'i programlama sözdizimini değil, hesaplamalı düşünmeyi test eder; bu nedenle bu haftanın amacı bir dil öğrenmek değil, yapılandırılmış mantıksal akıl yürütmeyle rahatlamak. Khan Academy\'nin bilgisayar temelleri bölümüyle veya CS50\'nin ilk iki dersiyle başla (ikisi de ücretsiz). Özellikle algoritma kavramına odaklan: bir problemi çözen kesin adımlar bütünü. Her gün beş ya da altı basit mantık bulmacası çöz — programlama egzersizleri değil, sözel ve sayısal akıl yürütme testlerinde görülen türden. Haftanın sonunda algoritmanın ne olduğunu, değişkenin ne işe yaradığını ve bilgisayarların neden ikili sistemi kullandığını kendi kelimelerinle açıklayabilmelisin.',
        'İkinci hafta uygulamalı pratiğe geçer. Python, JavaScript veya sözde kodda üç ila beş kısa kod parçası bul — Replit\'in başlangıç projeleri veya Codecademy\'nin ilk birkaç alıştırmasında mevcut. Kod yazmaya çalışma. Bunun yerine her parçayı oku, satır satır takip et ve çalıştırmadan önce ne çıktığını tahmin et. Yanıldığında tam olarak neden yanıldığını anla. Bu takip becerisi, Eduentry değerlendirmesindeki hata ayıklama sorularının tam olarak test ettiği şeydir. Bunun yanı sıra her gün yirmi dakika ağ temellerini oku: DNS\'nin ne yaptığını, HTTP\'nin ne anlama geldiğini, bir tarayıcının web sayfasını nasıl getirdiğini. BBC Bitesize Bilgisayar Bilimi sayfaları bunu erişilebilir biçimde ele alıyor.',
        'Üçüncü hafta simülasyon haftası. Bu noktada yapı taşlarına sahipsin; şimdi bunları hafif zaman baskısı altında uygulamak gerekiyor. Ücretsiz bir GCSE Bilgisayar Bilimi geçmiş sorusu bul (AQA veya OCR soruları çevrimiçi mevcut) ve hesaplamalı düşünme bölümlerini çöz — programlama soruları değil, algoritma takibi, mantık kapısı ve problem ayrıştırma soruları. Bunlar Eduentry domain bölümündeki senaryo bazlı sorularla yakın hizalanmıştır. Bunu teknoloji etiğine on beş dakika ayırmakla tamamla: GDPR\'ı sade terimlerle oku ve duyduğun bir gerçek dünya yapay zeka önyargısı veya veri gizliliği ihlali örneği üzerine düşün. Öğrenciler bu sorularda tutarsız biçimde düşük performans gösteriyor çünkü onları beklemiyorlar.',
        'Dördüncü hafta deneme sınavı ve yapılandırılmış gözden geçirmedir. Gerçek sınav koşullarında zamanlı bir pratik oturumu yap — bir şeye bakma, zamanlayıcıyı duraklatma. Bitirdiğinde yanlış yaptığın veya tahmin ettiğin her soruyu gözden geçir ve açıklamayı anlayıncaya kadar oku. Sadece yanlış olduğunu not etme — zihinsel modelindeki kesin boşluğu anla. Ardından önceki üç haftanın notlarını gözden geçir ve hâlâ belirsiz hissettiren iki ya da üç kavramı belirle. Özellikle bunları tekrar et. Amaç mükemmellik değil — değerlendirmeye neyi bildiğini netçe bilerek ve daha az emin olduğun sorulara sakin bir yaklaşımla gelmek.',
      ],
    },
    finalCta: {
      h2: 'Teknoloji stajın burada başlıyor.',
      p: 'Ücretsiz 34 soruluk değerlendirme. Yapay zeka hazırlık raporu. Başlamak için CV gerekmez.',
      btn: 'Ücretsiz başvur — Teknoloji alanı →',
      footnote: '14–18 yaş tüm öğrenciler için ücretsiz · 20 dakika · Anında sonuç',
    },
    breadcrumb: { home: 'Ana Sayfa', track: 'Teknoloji Alanı' },
    ui: { phaseLabel: 'Aşama', questionsLabel: 'Soru', measuresLabel: 'Ne ölçüyoruz', startCta: 'Ücretsiz değerlendirmeye başla →', audience: '14–18 yaş öğrenciler', offerDesc: '14–18 yaş tüm öğrenciler için ücretsiz', prerequisite: '14–18 yaş arası lise öğrencisi' },
  },

  'business': {
    meta: {
      title: 'İş Dünyası Staj Değerlendirmesi — İş Hazırlık Raporu Al',
      description: '14–18 yaş arası öğrenciler için ücretsiz yapay zeka destekli iş dünyası staj değerlendirmesi. Pazar analizi, finansal okuryazarlık, iş senaryoları ve strateji.',
    },
    hero: {
      badge: 'İş Dünyası Alanı',
      h1: 'Ticari olarak hazır olduğunu kanıtla.',
      p: 'Ücretsiz 34 soruluk değerlendirmemiz pazar analizi, finansal okuryazarlık ve strateji gibi konulardaki hazırlığını ölçer. Sonunda 0–100 arası puanlar ve başvurularına hazırlanırken kullanabileceğin kişisel bir rapor alırsın.',
      cta: 'Ücretsiz başvur — İş Dünyası alanı →',
      blogLink: 'Staj rehberlerini oku',
      trust: ['✓ Öğrenciler için ücretsiz', '✓ 14–18 yaş', '✓ 20 dakika', '✓ Yapay zeka puanlaması', '✓ Kişiselleştirilmiş hazırlık raporu'],
    },
    domain: {
      heading: 'İş Dünyası alanı ne ölçer.',
      intro: '10 senaryo bazlı soru — her iş stajyerinin ofisteki ilk günden itibaren ihtiyaç duyduğu ticari muhakeme, finansal okuryazarlık ve stratejik düşünceyi kapsar.',
      topics: [
        { n: '01', topic: 'Pazar Analizi', detail: 'Pazar büyüklüğü verilerini, büyüme oranlarını ve rekabetçi ortamları yorumlayarak iş sonuçlarına ulaş.' },
        { n: '02', topic: 'Finansal Okuryazarlık', detail: 'Temel bir gelir tablosunu oku, brüt marj ile net kar farkını anla ve nakit akışı senaryolarını yorumla.' },
        { n: '03', topic: 'İş Senaryosu Muhakemesi', detail: "İki rekabetçi seçeneği YG, risk ve stratejik uyum kullanarak değerlendir — daha iyi öneriyi seç." },
        { n: '04', topic: 'SWOT ve Rekabetçi Analiz', detail: 'Verilen bir senaryodan güçlü ve zayıf yönleri, fırsatları ve tehditleri belirle; rakip avantajlarını tespit et.' },
        { n: '05', topic: 'Müşteri ve Paydaş Düşüncesi', detail: 'Bir senaryodaki gerçek paydaşı ve onlara en önemli sonucu belirle.' },
        { n: '06', topic: 'Operasyonlar ve Tedarik Zinciri', detail: 'Basit süreç akışlarında darboğazları, stok yönetimini ve operasyonel verimliliği anla.' },
        { n: '07', topic: 'İş İletişimi', detail: 'Farklı iş hedef kitleleriyle iletişim kurmak için doğru kanalı, tonu ve formatı seç.' },
        { n: '08', topic: 'Girişimcilik ve İnovasyon', detail: 'Yeni bir ürün fikrini fizibilite, pazar talebi ve rekabet avantajı açısından değerlendir.' },
        { n: '09', topic: 'Risk Yönetimi', detail: 'Bir iş senaryosundaki temel riski belirle ve en uygun azaltma stratejisini seç.' },
        { n: '10', topic: 'İş Bulgularını Sunma', detail: 'Bir brief\'ten bulguları nasıl yapılandırıp sunacağına karar ver — hedef kitle, format, ana mesaj.' },
      ],
    },
    roles: {
      heading: 'İş Dünyası stajının götürdüğü yerler.',
      intro: 'Bu alandaki işlerden örnekler ve kullandıkları beceriler. Eduentry staj veya iş yerleştirmesi yapmaz.',
      list: [
        { title: 'İş Analisti', skills: 'Gereksinim toplama, süreç haritalama, paydaş iletişimi, Excel modelleme' },
        { title: 'Junior Finansal Analist', skills: 'Finansal modelleme, varyans analizi, tahminleme, raporlama' },
        { title: 'Operasyon Koordinatörü', skills: 'Lojistik, tedarikçi yönetimi, süreç optimizasyonu, zamanlama' },
        { title: 'Strateji ve Planlama Analisti', skills: 'Pazar araştırması, rekabetçi analiz, senaryo planlaması, sunumlar' },
        { title: 'İK İdarecisi', skills: 'İşe alım koordinasyonu, çalışan ilişkileri, politika uyumu, HRIS sistemleri' },
        { title: 'Yönetim Danışmanı Analisti', skills: 'Problem yapılandırma, müşteri iletişimi, veri sentezi, slayt setleri' },
      ],
    },
    whoFor: {
      heading: 'İş Dünyası alanı kimler için.',
      intro: 'Ticari farkındalık sınıflarda öğretilmez — dünyanın nasıl çalıştığına dikkat ederek gelişir. Bu seni tanımlıyorsa, bu alan senin için yapıldı.',
      profiles: [
        { title: 'Güncel olayları takip edenler', body: 'Financial Times, BBC Business veya The Economist okuyorsun ve şirketlerin neden bu kararları aldığını düşünüyorsun. Bu değerlendirme nerede güçlü olduğunu ve neyi geliştirmen gerektiğini gösterir.' },
        { title: 'Ekonomi veya İşletme öğrencisi', body: "GCSE veya A-level'de Ekonomi, İşletme veya Muhasebe okuyorsun ve teorik bilgine bağlam katacak gerçek iş deneyimi istiyorsun. Alan soruları tam olarak öğrendiklerini zorlamak ve ödüllendirmek için hazırlandı." },
        { title: 'Girişimci ruhlu öğrenciler', body: 'Okul işletmesi kurdun, online bir şeyler sattın veya etkinlikler düzenledin. Sonuç üretmenin ne anlama geldiğini anlıyorsun. Bu değerlendirme nerede güçlü olduğunu ve neyi geliştirmen gerektiğini gösterir.' },
      ],
    },
    phases: {
      heading: '34 sorunun tamamı.',
      intro: 'Uyarlanabilir motor soru zorluğunu gerçek zamanlı olarak ayarlar. Sonuç, yalnızca ortalamanı değil tavanını doğru biçimde yansıtan bir rapordur.',
      rows: [
        { phase: 'Genel Yetenek', q: 10, measure: 'Sözel muhakeme, sayısal muhakeme, veri yorumlama' },
        { phase: 'İş Dünyası Alanı', q: 10, measure: 'Pazar analizi, finansal okuryazarlık, strateji, operasyonlar' },
        { phase: 'İş Yeri Becerileri', q: 8, measure: 'Durumsal yargı, profesyonel iletişim, önceliklendirme' },
        { phase: 'İlgi Profili', q: 6, measure: 'Alan uyumu, kariyer motivasyonu, tercih edilen çalışma stili' },
      ],
    },
    faq: {
      heading: 'Sıkça sorulan sorular.',
      list: [
        { q: 'İş Dünyası alanını almak için İşletme veya Ekonomi A-level gerekiyor mu?', a: 'Hiç de değil. İş Dünyası alanı ticari farkındalık ve muhakeme üzerine kuruludur — haber okuyarak, şirketlerin nasıl çalıştığını anlayarak ve kararları analitik biçimde düşünerek geliştirilen beceriler. A-level ekonomisi yardımcı olur, ancak şart değildir.' },
        { q: "14–18 yaş öğrencilerine iş stajı teklif eden şirket türleri hangileridir?", a: 'Bazı büyük şirketler lise öğrencileri için iş deneyimi veya tanıtım programları açar; birçok küçük yerel işletme de istek üzerine öğrenci kabul eder. Tarihler, yaş sınırları ve konumlar her yıl değişir, bu yüzden şirketin kendi kariyer sayfasına bak. Eduentry staj ayarlamaz; başvuruyu doğrudan şirkete sen yaparsın.' },
        { q: "Ticari farkındalık değerlendirmede nasıl ölçülür?", a: "Ticari farkındalık olgusal hatırlama yerine senaryo bazlı sorularla ölçülür. Bir durum verilir — bir karar veren şirket, piyasa değişimi, müşteri şikayeti — ve bunun içinden muhakeme etmen istenir. Haftada bir kez kaliteli gazete okumak iş kelime dağarcığını ezberlemeye göre daha iyi hazırlıktır." },
        { q: 'Eduentry raporumu finans veya hukuk firması başvurusunda kullanabilir miyim?', a: 'Destekleyici bir bilgi olarak kullanabilirsin: her bölümdeki puanın ve gelişmek için ne yaptığın üzerine somut bir şey anlatmanı sağlar. Bu bizim kendi testimizin sonucudur, resmi bir belge değildir ve bunu şart koşan bir üniversite veya işveren bilmiyoruz. Notlarının, projelerinin ve deneyiminin yanında bir hazırlık aracı olarak düşün.' },
        { q: 'İş Dünyası alanı ile Veri Analitiği alanı arasındaki fark nedir?', a: "İş Dünyası strateji, finans, operasyonlar ve paydaş düşüncesine odaklanır — nicel destekli nitel muhakeme. Veri Analitiği grafik okuma, istatistiksel çıkarım ve veri kümelerinden içgörü elde etmeye vurgu yapar. Her ikisine de ilgi duyuyorsan, İlgi Profili aşaması birincil uyumunu netleştirmeye yardımcı olur." },
      ],
    },
    otherTracks: {
      heading: 'Diğer staj alanları',
      list: [
        { href: '/tr/teknoloji',              label: 'Teknoloji',         desc: 'Kodlama, algoritmalar, siber güvenlik' },
        { href: '/tr/veri-analitigi',    label: 'Veri Analitiği',    desc: 'Veri, istatistik, içgörüler' },
        { href: '/tr/dijital-pazarlama', label: 'Dijital Pazarlama', desc: 'SEO, sosyal medya, kampanyalar' },
      ],
    },
    blog: { heading: 'Daha fazla okuma' },
    employerBrief: {
      heading: 'İş dünyası işverenlerinin gerçekte aradıkları — ve öğrencilerin nerede yetersiz kaldığı.',
      paragraphs: [
        'İş stajı seçiminde adayları güvenilir biçimde öne çıkaran özellik ticari farkındalıktır — ve bu, iş sözcüklerini bilmekle aynı şey değildir. Bankalar, danışmanlık firmaları ve ticari ekiplerdeki seçiciler, bir öğrencinin FAVÖK tanımını ezberleyip ezberlemediğini test etmiyor. Öğrencinin ticari dünyaya gerçek ilgi gösterip göstermediğini test ediyorlar: şirketlerin neden bu kararları aldığını merak ederek haber takip ediyor mu, bir iş senaryosunu ilk göze çarpan cevaba sığınmadan değerlendirebiliyor mu, iş problemlerinin neredeyse her zaman temiz çözümler değil ödünleşimler olduğunu anlıyor mu? Eline kalem alarak bir hafta Financial Times okuyan ve okuduklarını dikkatlice düşünen bir öğrenci, her zaman bir ders kitabı sözlüğü ezberleyenden daha iyi performans gösterir.',
        'İş başvurucularının en tutarlı hatası, başvuru sürecinin her aşamasında genel olmaktır. "Finansla ilgileniyorum" ifadesi kimseyi kısa listeye almaz. "Tesco/Booker birleşmesini okudum ve analistlerin beklediği sinerjilerin neden yakalanmasının zor olduğunu anlamaya çalıştım" ifadesi işe yarar. Rekabetçi staj programlarındaki seçiciler deneyimli okuyuculardır. Hazırlanmış adayın nasıl göründüğünü ve hazırlanmamış birinin nasıl seslendiğini biliyorlar. Birincisinin somut örnekleri var; ikincisinin kanıtsız coşkusu. Aralarındaki fark nadiren yetenektir — genellikle hazırlanmış adayın üç hafta okuyup düşündüğü, hazırlanmayanın ise yalnızca niyetlendiğidir.',
        'İş Dünyası alanında on beş ya da on altı yaşında güçlü bir adayın, iyi notlardan hem daha nadir hem de daha değerli iki özelliği vardır. Birincisi, ticari kararların nasıl alındığına dair gerçek merak: bazı işletmelerin neden başarılı, diğerlerinin neden başarısız olduğu konusunda fikirleri var; son bir iş haberini kendi kelimeleriyle anlatabiliyorlar ve günlük işlemlerin ekonomisini fark ediyorlar. İkinci özellik yapılandırılmış düşüncedir: bir iş problemi veya vaka çalışması senaryosuyla karşılaştığında doğrudan cevaba atlamıyor, temel değişkenleri belirliyor, hangi bilgilerin eksik olduğunu düşünüyor ve ödünleşimleri kabul eden bir öneri yönünde akıl yürütüyor. Bu özelliklerin hiçbiri resmi iş eğitimi gerektirmiyor.',
        'Eduentry İş Dünyası değerlendirmesi, bu becerilerin etrafında kurulmuştur. Domain bölümü piyasa akıl yürütme, kavramsal düzeyde finansal okuryazarlık, iş vakası analizi ve paydaş düşüncesini test eder; tümü senaryo bazlı, hiçbiri ezbere dayanmaz. Sözel muhakeme bölümü, iş rollerinin gerektirdiği yapılandırılmış düşünceyi tam olarak test eder. Raporun her aşama için 0–100 arası bir puan verir. Bu, bizim kendi testimizin sonucudur ve diğer öğrencilerle bir sıralama değildir. Nerede güçlü olduğunu ve neyi çalışman gerektiğini görmek, başvurularında somut bir örnek vermek için kullanabilirsin.',
      ],
    },
    prepGuide: {
      heading: 'İş Dünyası alan soruları için dört haftalık hazırlık rehberi.',
      paragraphs: [
        'Birinci hafta ticari bağlam kurmakla ilgili. Yapabileceğin en etkili tek şey, her gün bir hafta boyunca BBC İş bölümünü ve kaliteli bir gazetenin iş sayfalarını okumak — olayları ezberlemek için değil, örüntüleri fark etmek için: şirketler sonuçları nasıl anlatıyor, fiyat değişikliklerini ne tetikliyor, bir piyasa haberi rekabetçi strateji hakkında ne ortaya koyuyor? Bunun yanı sıra her gün bir gelir tablosunun temel kavramlarını çalış: gelir, brüt kâr, işletme maliyetleri ve net kâr ne anlama gelir, bunlardan biri değiştiğinde ne söyler? Haftanın sonunda basit bir gelir tablosunu okuyup belirli bir iş sorusu için en önemli satırı belirleyebilmelisin.',
        'İkinci hafta uygulamalı ticari akıl yürütme. Üç son iş vakası çalışması bul — bunlar BBC\'de, Financial Times Student\'ta veya Business Case Studies web sitesinde ücretsiz mevcut — ve her biri için şunu yanıtlayan kısa bir paragraf yaz: iş problemi neydi, ne karar verildi, doğru karar mıydı? Sonucuna değil, akıl yürütmene odaklan. Ardından SWOT analizi pratiği yap: iyi tanıdığın herhangi bir şirket için bellekten bir SWOT tablosu doldur. Amaç "doğruyu" bulmak değil — yapılandırılmış ticari düşünce pratiği yapmak, ki bu Eduentry domain bölümünün test ettiği şeydir.',
        'Üçüncü hafta zaman baskısı altında simülasyonla ilgili. GCSE İşletme veya Ekonomi geçmiş sorusu indir (AQA ve Edexcel\'den ücretsiz) ve uzun cevaplı soruları çöz — özellikle iki seçenek arasında seçim yapmanı ve gerekçelendirmeni isteyen "öner ve gerekçele" soruları. Bu sorular, Eduentry iş dünyası domain senaryolarıyla neredeyse aynı yapıya sahip. Her soru için yirmi dakika ver, cevabını bir şeye bakmadan yaz, ardından cevap anahtarına göre gözden geçir. Zaman baskısı altında ticari argümanlar yapılandırmayı öğreniyorsun — hem değerlendirmede hem de sonraki mülakatlarda işine yarayacak bir beceri.',
        'Dördüncü hafta deneme sınavı ve boşluk kapatmadır. Gerçek Eduentry değerlendirmesini yansıtan bir pratik oturumu düzenle: zamanlı, not yok, bir şeye bakma. Kaçırdığın veya emin olmadığın her soruyu gözden geçir. Ardından en zayıf hissettiğin alanlara son iki ya da üç gün odaklan — çoğunlukla bu finansal okuryazarlık (marj ile kâr farkı) veya iş vakası akıl yürütmesidir. Bu spesifik kavramların kısa, odaklı tekrarı yeni bir konuya başlamaktan çok daha fazla etki yaratır.',
      ],
    },
    finalCta: {
      h2: 'İş dünyası stajın burada başlıyor.',
      p: 'Ücretsiz 34 soruluk değerlendirme. Yapay zeka hazırlık raporu. Başlamak için CV gerekmez.',
      btn: 'Ücretsiz başvur — İş Dünyası alanı →',
      footnote: '14–18 yaş tüm öğrenciler için ücretsiz · 20 dakika · Anında sonuç',
    },
    breadcrumb: { home: 'Ana Sayfa', track: 'İş Dünyası Alanı' },
    ui: { phaseLabel: 'Aşama', questionsLabel: 'Soru', measuresLabel: 'Ne ölçüyoruz', startCta: 'Ücretsiz değerlendirmeye başla →', audience: '14–18 yaş öğrenciler', offerDesc: '14–18 yaş tüm öğrenciler için ücretsiz', prerequisite: '14–18 yaş arası lise öğrencisi' },
  },

  'data-analytics': {
    meta: {
      title: 'Veri Analitiği Staj Değerlendirmesi — Veri Hazırlık Raporu Al',
      description: '14–18 yaş arası öğrenciler için ücretsiz yapay zeka destekli veri analitiği staj değerlendirmesi. Grafik okuma, istatistik, elektronik tablo mantığı, SQL temelleri ve veri anlatımı.',
    },
    hero: {
      badge: 'Veri Analitiği Alanı',
      h1: 'Veriyi karara dönüştürebildiğini kanıtla.',
      p: 'Ücretsiz 34 soruluk değerlendirmemiz grafik okuma, istatistik ve SQL temelleri gibi konulardaki hazırlığını ölçer. Sonunda 0–100 arası puanlar ve başvurularına hazırlanırken kullanabileceğin kişisel bir rapor alırsın.',
      cta: 'Ücretsiz başvur — Veri Analitiği alanı →',
      blogLink: 'Staj rehberlerini oku',
      trust: ['✓ Öğrenciler için ücretsiz', '✓ 14–18 yaş', '✓ 20 dakika', '✓ Yapay zeka puanlaması', '✓ Kişiselleştirilmiş hazırlık raporu'],
    },
    domain: {
      heading: 'Veri Analitiği alanı ne ölçer.',
      intro: '10 senaryo bazlı soru — grafik okumadan SQL mantığına, bulgunu teknik olmayan bir paydaşa iletmeye kadar junior bir veri analistinin ilk haftasında kullandığı her beceriyi kapsar.',
      topics: [
        { n: '01', topic: 'Grafik ve Çizelge Okuma', detail: 'Çubuk grafikler, çizgi grafikler, dağılım grafikleri ve ısı haritalarını yorumla — ana içgörüyü hızlı ve doğru biçimde çıkar.' },
        { n: '02', topic: 'Açıklayıcı İstatistik', detail: 'Ortalama, medyan, mod, aralık ve aykırı değerlerle çalış — her birinin ne söylediğini ve ne zaman yanıltıcı olduğunu anla.' },
        { n: '03', topic: 'Veri Kalitesi ve Hatalar', detail: 'Bir veri kümesindeki hatalı satırı tespit et, eksik değerleri belirle ve veri kalitesi sorunlarının etkisini değerlendir.' },
        { n: '04', topic: 'Elektronik Tablo Mantığı', detail: 'EĞER işlevleri, DÜŞEYARA ve ETOPLA formüllerinin mantığını izle — hangi çıktıyı ürettiklerini tahmin et.' },
        { n: '05', topic: 'SQL Temelleri', detail: 'WHERE, GROUP BY ve JOIN içeren SELECT sorgularını oku ve yorumla — bir sorgunun hangi veriyi döndürdüğünü belirle.' },
        { n: '06', topic: 'Veri Etiği ve Gizlilik', detail: "GDPR ilkelerini uygula, izin ve anonimleştirme sorunlarını belirle ve haksız önyargı oluşturan veri kümelerini tespit et." },
        { n: '07', topic: 'Görselleştirme Tasarımı', detail: 'Belirli bir veri kümesi ve iletişim hedefi için doğru grafik türünü seç — neden diğerlerinin yanıltıcı olacağını açıkla.' },
        { n: '08', topic: 'İstatistiksel Çıkarım', detail: 'Korelasyonu nedensellikten ayırt et, karıştırıcı değişkenleri belirle ve bir çalışmadan çıkarılan sonuçları değerlendir.' },
        { n: '09', topic: 'Veriden İş İçgörüsü', detail: 'Bir veri kümesi özetinden temel iş bulgusunu belirle ve bir tavsiyeye dönüştür.' },
        { n: '10', topic: 'Veri Anlatımı', detail: 'Bir veri anlatısı yapılandır — neyle başlayacağını, neyi çıkaracağını ve hikayeyi en iyi anlatan görselleştirmeyi seç.' },
      ],
    },
    roles: {
      heading: 'Veri Analitiği stajının götürdüğü yerler.',
      intro: 'Bu alandaki işlerden örnekler ve kullandıkları beceriler. Eduentry staj veya iş yerleştirmesi yapmaz.',
      list: [
        { title: 'Junior Veri Analisti', skills: 'SQL, Excel, temel Python, veri temizleme, gösterge paneli oluşturma, paydaş raporlama' },
        { title: 'İş Zekası Analisti', skills: 'Power BI, Tableau, veri modelleme, KPI takibi, yönetici gösterge panelleri' },
        { title: 'Pazar Araştırma Analisti', skills: 'Anket tasarımı, veri toplama, segmentasyon, rekabetçi karşılaştırma' },
        { title: 'Raporlama Analisti', skills: 'Otomatik raporlama, Excel/Google Sheets, veri uzlaştırma, SLA takibi' },
        { title: 'Veri Kalite Analisti', skills: 'Veri doğrulama, anomali tespiti, ana veri yönetimi, dokümantasyon' },
        { title: 'Lisans Veri Bilimci (kariyer yolu)', skills: 'İstatistiksel modelleme, Python/R, ML hattı, deney tasarımı' },
      ],
    },
    whoFor: {
      heading: 'Veri Analitiği alanı kimler için.',
      intro: '"Bu veri bize gerçekte ne söylüyor?" diye soran biri olman gerekiyor — matematikçi olman değil. Bu senin doğal içgüdünseyse, bu alan rekabet avantajındır.',
      profiles: [
        { title: 'Sayılara meraklı öğrenciler', body: 'Bilgide doğal olarak örüntü arıyorsun. Excel\'i temel özelliklerinin ötesinde kullandın, bir makaledeki istatistiğin tutarsız olduğunu fark ediyorsun ve "bunu nasıl biliyorlar?" diye soruyorsun. Bu değerlendirme nerede güçlü olduğunu ve neyi geliştirmen gerektiğini gösterir.' },
        { title: 'Matematik veya Fen Bilimleri öğrencisi', body: 'Matematik, İstatistik, Fizik veya Biyoloji\'nde güçsün ve bu becerileri iş bağlamında uygulayan bir kariyer yolu arıyorsun. Veri analitiği tam bu köprü.' },
        { title: 'Elektronik tablo uzmanları', body: "Google Sheets veya Excel'i ciddiye aldın — modeller oluşturuyor, verileri takip ediyor, bir proje veya girişim için grafikler oluşturuyorsun. Değerlendirme tam olarak bu pratik veri içgüdülerini ödüllendirmek üzere tasarlandı." },
      ],
    },
    phases: {
      heading: '34 sorunun tamamı.',
      intro: 'Uyarlanabilir motor ilerledikçe seviyeni öğrenir, böylece her soru seni doğru biçimde zorlar — kolay soruları tekrarlamaz.',
      rows: [
        { phase: 'Genel Yetenek', q: 10, measure: 'Sözel muhakeme, sayısal muhakeme, mantıksal çıkarım' },
        { phase: 'Veri Analitiği Alanı', q: 10, measure: 'Grafikler, istatistik, SQL, görselleştirme, veri etiği' },
        { phase: 'İş Yeri Becerileri', q: 8, measure: 'Durumsal yargı, paydaş iletişimi, baskı altında doğruluk' },
        { phase: 'İlgi Profili', q: 6, measure: 'Alan uyumu, tercih edilen veri araçları, çalışma stili' },
      ],
    },
    faq: {
      heading: 'Sıkça sorulan sorular.',
      list: [
        { q: 'Veri Analitiği alanını almak için Python veya SQL bilmem gerekiyor mu?', a: "Düşündüğün seviyede değil. SQL soruları sorguları okuyup yorumlamayı ister — sıfırdan yazmayı değil. Python alan bölümünde yer almıyor. Excel'i ciddiye aldıysan, Google Sheets formülleriyle çalıştıysan veya okulda herhangi bir veri çalışması yaptıysan iyi hazırlanmışsın demektir." },
        { q: "İngiltere'de öğrenci veri stajyeri alan şirketler hangileridir?", a: 'Bazı büyük şirketler lise öğrencileri için iş deneyimi veya tanıtım programları açar; birçok küçük yerel işletme de istek üzerine öğrenci kabul eder. Tarihler, yaş sınırları ve konumlar her yıl değişir, bu yüzden şirketin kendi kariyer sayfasına bak. Eduentry staj ayarlamaz; başvuruyu doğrudan şirkete sen yaparsın.' },
        { q: 'Veri analitiği sadece Excel kullanmaktan nasıl farklıdır?', a: "Excel bir araçtır — veri analitiği bir düşünme biçimidir. Alan, bir veri kümesinden doğru soruyu sorma, hataları tespit etme, doğru görselleştirmeyi seçme ve verinin gerçekte ne anlama geldiğini iletme yeteneğini test eder. Bu beceriler Excel, Python, Power BI veya başka herhangi bir araç kullansan da geçerlidir." },
        { q: 'Hazırlık raporum Veri Bilimi veya İstatistik derecesine girmeme yardımcı olur mu?', a: 'Destekleyici bir bilgi olarak kullanabilirsin: her bölümdeki puanın ve gelişmek için ne yaptığın üzerine somut bir şey anlatmanı sağlar. Bu bizim kendi testimizin sonucudur, resmi bir belge değildir ve bunu şart koşan bir üniversite veya işveren bilmiyoruz. Notlarının, projelerinin ve deneyiminin yanında bir hazırlık aracı olarak düşün.' },
        { q: 'Veri Analitiği ile Teknoloji alanı arasındaki fark nedir?', a: "Veri Analitiği, yapılandırılmış veriden içgörüleri yorumlamaya, görselleştirmeye ve iletmeye odaklanır — sektörün analitik ve iş zekası tarafına daha yakın. Teknoloji, kodlama mantığı, yazılım geliştirme, siber güvenlik ve sistem tasarımına odaklanır. Her ikisine de çekiliyorsan, ideal gününü açıklayan birini seç: veri kümeleri ve gösterge panelleriyle mi çalışmak, yoksa yazılım ve sistemler mi inşa etmek?" },
      ],
    },
    otherTracks: {
      heading: 'Diğer staj alanları',
      list: [
        { href: '/tr/teknoloji',              label: 'Teknoloji',         desc: 'Kodlama, algoritmalar, siber güvenlik' },
        { href: '/tr/is-dunyasi',          label: 'İş Dünyası',        desc: 'Strateji, finans, operasyon' },
        { href: '/tr/dijital-pazarlama', label: 'Dijital Pazarlama', desc: 'SEO, sosyal medya, kampanyalar' },
      ],
    },
    blog: { heading: 'Daha fazla okuma' },
    employerBrief: {
      heading: 'Veri analitiği işverenlerinin gerçekte aradıkları — ve öğrencilerin nerede yetersiz kaldığı.',
      paragraphs: [
        'Veri analitiği seçicileri, birçok öğrencinin gerçekten sahip olsa bile göstermeyi başaramadığı belirli bir kapasiteyi arıyor: ham sayılardan, ne bulgusu olması gerektiği söylenmeden, anlamlı bir bulguya geçme yeteneği. Bir veri ekibi öğrenci başvurusunu incelerken örtük olarak şunu soruyor: bu kişiyi bir veri seti önüne koyup ilginç olanı sorsak, gerçek bir şey bulur mu? Bu yetenek istatistik derecesi gerektirmiyor. Sayıların gerçekte ne söylediğine dikkatli ve meraklı bir ilgi gerektiriyor. Önceden belirlenmiş bir sonuçla veriye yaklaşan, en bariz yoruma atlayan veya gürültüyü sinyal olarak yanılan öğrenciler staj düzeyinde zorlanır. Sabırlı ve dürüst merakla yaklaşanlar neredeyse her zaman başarılı olur.',
        'Veri başvurucularının sistematik olarak düştüğü tuzak şudur: korelasyonu nedensellikle karıştırmak. Üst düzey analistler bunu hemen fark eder ve erken kariyer adaylarında büyük bir kırmızı bayraktır. İki istatistiğin birlikte hareket ettiği bir senaryo sunarsan, acemi analist bunu açıkça belirtmeden nedensellik olarak ele alır. Deneyimli analist ise "bunlar ilişkili, ama bu şu anlama gelmez ki..." der ve bir üçüncü faktörün açıklama olabileceğini düşünür. Bu ayrımı zihinsel alışkanlık olarak geliştirmek — her ilişki için alternatif açıklamalar aramak — veri alanında çoğu akranının önüne geçirir.',
        'On beş ya da on altı yaşında güçlü bir veri analitiği adayı, istatistik formülleri bilmek zorunda değil. Göstermesi gereken şey, veri düşüncesi için doğal bir yatkınlığa sahip olduğudur: bir grafik gördüklerinde gerçekte ne gösterdiğini sorgularlar; öne sürülen bir istatistikle karşılaştıklarında bu sayının nereden geldiğini düşünürler; belirsiz büyüklük iddiası gördüklerinde "ama bu neyle karşılaştırıldığında?" diye sorarlar. Bu düşünme biçimi yetiştirebileceğin bir alışkanlıktır. Boş veri seti alıp anlamlı sorular soran ve eğilimleri belgeleyen öğrenciler, çok fazla araç bilen ama veriye nasıl yaklaşacağını bilmeyen öğrencilerden neredeyse her zaman daha iyi performans gösterir.',
        'Eduentry Veri Analitiği değerlendirmesi, bu kapasitelerin etrafında inşa edilmiştir. Domain bölümü senaryo bazlı grafik yorumlama, temel istatistik akıl yürütme, SQL kavramları ve veri etiği sorularını içeriyor. Raporun her aşama için 0–100 arası bir puan verir. Bu, bizim kendi testimizin sonucudur ve diğer öğrencilerle bir sıralama değildir. Nerede güçlü olduğunu ve neyi çalışman gerektiğini görmek, başvurularında somut bir örnek vermek için kullanabilirsin.',
      ],
    },
    prepGuide: {
      heading: 'Veri Analitiği alan soruları için dört haftalık hazırlık rehberi.',
      paragraphs: [
        'Birinci hafta veri okuma alışkanlığı kurmakla ilgili. Her gün on dakika istatistik içeren her şeyi oku — haber makaleleri, spor tabloları, ekonomi eğilimleri. Her istatistikle karşılaştığında şu soruları sor: bu sayı nereden geliyor? Örneklem ne kadar büyük? Başka bir şey bu eğilimi açıklıyor olabilir mi? Buna ek olarak Excel veya Google Sheets ile çalış: boş bir veri seti alıp basit formüller (ORTALAMA, EĞER, sayma işlevleri) uygulayabilen ve sonuçları yorumlayabilen biri ol. Bu beceri, alana girmek için sözdizimi bilmekle eşit değerde. HubSpot Academy\'nin ücretsiz Veri Analitiği giriş modülü veya Khan Academy\'nin istatistik bölümü iyi bir başlangıç noktasıdır.',
        'İkinci hafta grafik okuma ve temel istatistik yorumlamaya geçer. Beş ila yedi farklı grafik türünü bul — çizgi grafik, çubuk grafik, dağılım grafiği — ve her biri için şunları yap: grafik ne gösteriyor, en ilginç şey nedir ve bu bulgu hakkında birinin yanılmasına ne neden olabilir? Our World in Data, gerçek dünya veri grafikleri sunar. Ardından ortalama, medyan, mod ve standart sapmanın ne anlama geldiğini öğren; bir grafikteki aykırı değeri tanımayı ve bunun analizi nasıl etkileyebileceğini açıklamayı pratik yap. Bu kavramlar Eduentry değerlendirmesinin temel istatistik bölümünde doğrudan ortaya çıkıyor.',
        'Üçüncü hafta SQL ve veri analitiği kavramlarına odaklan. SQL sözdizimi öğrenmene gerek yok — ama bir SELECT sorgusunun neyi yaptığını, WHERE ile nasıl filtrelendiğini ve neden iki tabloyu birleştirmenin gerekebileceğini anlamalısın. W3Schools SQL sayfaları kısa ve nettir; ilk dört ya da beş alıştırmayı çözmen yeterli. Bunu açık kaynaklı bir veri seti üzerinde çalışmakla tamamla (Kaggle\'da başlangıç veri setleri ücretsiz). Bir veri seti aldığında şunu sor: en ilginç örüntü nedir? Bir iş sorusunu yanıtlamak için hangi alanları bir araya getirirdim? Bu sorular değerlendirme sorularıyla ve staj görüşmeleriyle doğrudan hizalanıyor.',
        'Dördüncü hafta entegrasyon ve deneme. Tüm bu becerileri — grafik okuma, istatistik yorumlama, SQL kavramları, veri etiği farkındalığı — gerçek değerlendirme koşullarını simüle eden tek bir oturumda bir araya getir. Bittikten sonra hataları üç kategoriye ayır: ilkeyi yanlış anlama, yanlış uygulama, yoksa bilgi eksikliği mi. Bu kategoriler farklı düzeltme stratejileri gerektirir. Son iki ya da üç günü en zayıf hissettiğin kategori üzerinde geçir. Gerçek dünya ilgi alanlarındaki veri setleriyle çalışmak bu haftanın en iyi kullanımıdır çünkü gerçek sorularla veri okumanın nasıl farklı hissettirdiğini gösteriyor.',
      ],
    },
    finalCta: {
      h2: 'Veri stajın burada başlıyor.',
      p: 'Ücretsiz 34 soruluk değerlendirme. Yapay zeka hazırlık raporu. Başlamak için CV gerekmez.',
      btn: 'Ücretsiz başvur — Veri Analitiği alanı →',
      footnote: '14–18 yaş tüm öğrenciler için ücretsiz · 20 dakika · Anında sonuç',
    },
    breadcrumb: { home: 'Ana Sayfa', track: 'Veri Analitiği Alanı' },
    ui: { phaseLabel: 'Aşama', questionsLabel: 'Soru', measuresLabel: 'Ne ölçüyoruz', startCta: 'Ücretsiz değerlendirmeye başla →', audience: '14–18 yaş öğrenciler', offerDesc: '14–18 yaş tüm öğrenciler için ücretsiz', prerequisite: '14–18 yaş arası lise öğrencisi' },
  },

  'digital-marketing': {
    meta: {
      title: 'Dijital Pazarlama Staj Değerlendirmesi — Pazarlama Hazırlık Raporu Al',
      description: '14–18 yaş arası öğrenciler için ücretsiz yapay zeka destekli dijital pazarlama staj değerlendirmesi. SEO, sosyal medya stratejisi, içerik pazarlaması, analitik ve kampanya planlaması.',
    },
    hero: {
      badge: 'Dijital Pazarlama Alanı',
      h1: 'Kitle büyüterek sonuç ürettiğini kanıtla.',
      p: 'Ücretsiz 34 soruluk değerlendirmemiz SEO, sosyal medya, içerik ve kampanya analizi gibi konulardaki hazırlığını ölçer. Sonunda 0–100 arası puanlar ve başvurularına hazırlanırken kullanabileceğin kişisel bir rapor alırsın.',
      cta: 'Ücretsiz başvur — Dijital Pazarlama alanı →',
      blogLink: 'Staj rehberlerini oku',
      trust: ['✓ Öğrenciler için ücretsiz', '✓ 14–18 yaş', '✓ 20 dakika', '✓ Yapay zeka puanlaması', '✓ Kişiselleştirilmiş hazırlık raporu'],
    },
    domain: {
      heading: 'Dijital Pazarlama alanı ne ölçer.',
      intro: '10 senaryo bazlı soru — organik aramadan ücretli sosyal medyaya, e-postaya kadar her önemli dijital kanalı kapsar. Her soru seni gerçek bir pazarlama kararının içine koyar.',
      topics: [
        { n: '01', topic: 'SEO Temelleri', detail: "Sayfanın arama sıralamasını en çok etkileyen sayfa içi ve teknik faktörleri belirle — ve hangi yaygın varsayımların yanlış olduğunu." },
        { n: '02', topic: 'Sosyal Medya Stratejisi', detail: 'Belirli bir hedef kitle, marka ve kampanya hedefi için doğru platform ve içerik formatını seç.' },
        { n: '03', topic: 'İçerik Pazarlaması', detail: 'Bir içerik parçasının belirtilen hedefine hizmet edip etmeyeceğini değerlendir — ve neden etmeyeceğini teşhis et.' },
        { n: '04', topic: 'E-posta Pazarlaması', detail: 'Açılma oranlarını, tıklama oranlarını ve abonelik iptal trendlerini yorumla — metriklerin kampanya sağlığı hakkında ne işaret ettiğini belirle.' },
        { n: '05', topic: 'Ücretli Reklamcılık', detail: "Tıklama başına maliyet, dönüşüm oranı, ROAS ve kitle hedeflemeyi anla — bir harcama tahsisi kararı ver." },
        { n: '06', topic: 'Analitik ve KPI\'lar', detail: 'Bir Google Analytics gösterge panelini oku ve ana içgörüyü belirle — oturumlar vs. kullanıcılar, hemen çıkma oranı, hedef tamamlamaları.' },
        { n: '07', topic: 'Marka Tutarlılığı ve Mesajlaşma', detail: 'Hangi reklam metni, görsel veya gönderinin marka yönergelerini ihlal ettiğini belirle — marka sesiyle uyumlu hale getirmek için yeniden çerçevele.' },
        { n: '08', topic: 'Metin Yazarlığı ve Ses Tonu', detail: 'Zayıf bir başlık veya CTA\'yı, tanımlanan hedef kitle ve kanal için daha etkileyici hale getirmek üzere yeniden yaz.' },
        { n: '09', topic: 'Kampanya Planlaması', detail: "Bir ürün lansman kampanyasını kanallar arasında sırala, bütçeyi aşamalar arasında tahsis et ve bağımlılıkları belirle." },
        { n: '10', topic: 'Dijital Etik ve Uyumluluk', detail: 'GDPR, ASA yönergelerini ve influencer ifşa kurallarını uygula — hangi içeriğin veya veri pratiğinin uyumsuz olduğunu belirle.' },
      ],
    },
    roles: {
      heading: 'Dijital Pazarlama stajının götürdüğü yerler.',
      intro: 'Bu alandaki işlerden örnekler ve kullandıkları beceriler. Eduentry staj veya iş yerleştirmesi yapmaz.',
      list: [
        { title: 'Sosyal Medya Yöneticisi', skills: 'Platform stratejisi, içerik programlama, topluluk yönetimi, ücretli sosyal, analitik' },
        { title: 'İçerik Oluşturucu / Yazar', skills: 'SEO metin yazarlığı, blog stratejisi, e-posta bültenleri, video senaryoları, marka sesi' },
        { title: 'SEO Analisti', skills: "Anahtar kelime araştırması, sayfa içi optimizasyon, teknik SEO, bağlantı kurma, GA4/GSC" },
        { title: 'Dijital Pazarlama Uzmanı', skills: 'Çok kanallı kampanyalar, performans takibi, A/B testi, CRM entegrasyonu' },
        { title: 'PPC / Ücretli Medya Analisti', skills: 'Google Ads, Meta Ads, kitle hedefleme, teklif stratejisi, ROAS optimizasyonu' },
        { title: 'E-posta Pazarlama Koordinatörü', skills: 'Segmentasyon, otomatik akışlar, konu satırı A/B testi, teslim edilebilirlik, Klaviyo' },
      ],
    },
    whoFor: {
      heading: 'Dijital Pazarlama alanı kimler için.',
      intro: 'En iyi dijital pazarlamacılar yaratıcı içgüdüyü analitik düşünceyle birleştirir. Her ikisine de çekiliyorsan, bu alan tam olarak bu kombinasyonu ödüllendirir.',
      profiles: [
        { title: 'İçerik odaklı yaratıcılar', body: 'Bir YouTube kanalı kurdun, TikTok hesabı yürüttün, blog yazdın veya bir okul ya da topluluk projesi için içerik oluşturdun. İnsanların neden durup meşgul olduğunu sezgisel olarak anlıyorsun. Bu değerlendirme nerede güçlü olduğunu ve neyi geliştirmen gerektiğini gösterir.' },
        { title: 'Analitik düşünceli pazarlamacılar', body: "Pazarlamanın arkasındaki veriye ilgi duyuyorsun — neden bazı kampanyalar diğerlerini geçiyor, reklam harcamaları gelire nasıl çevrilir, etkileşim metrikleri gerçekte ne anlama geliyor. Yalnızca üretmek değil, sonuçları ölçmek istiyorsun." },
        { title: 'Çok yönlü öğrenciler', body: "İngilizce, Medya Araştırmaları veya İşletme'de güçsün ve yazma, strateji ve teknolojiyi harmanlayan bir kariyer istiyorsun. Dijital pazarlama, üçünün de eşit derecede önemli olduğu — ve genişliğin ödüllendirildiği, cezalandırılmadığı — nadir alanlardan biridir." },
      ],
    },
    phases: {
      heading: '34 sorunun tamamı.',
      intro: 'Uyarlanabilir zorluk, değerlendirmenin seviyeni gerçek zamanlı olarak kalibre etmesi anlamına gelir — hazırlık raporun gerçek performansı yansıtır, şansı değil.',
      rows: [
        { phase: 'Genel Yetenek', q: 10, measure: 'Sözel muhakeme, sayısal muhakeme, okuma anlayışı' },
        { phase: 'Dijital Pazarlama Alanı', q: 10, measure: 'SEO, sosyal medya, içerik, analitik, ücretli medya, etik' },
        { phase: 'İş Yeri Becerileri', q: 8, measure: 'Durumsal yargı, müşteri iletişimi, son teslim tarihi yönetimi' },
        { phase: 'İlgi Profili', q: 6, measure: 'Kanal tercihi, yaratıcı vs. analitik denge, rol uygunluğu' },
      ],
    },
    faq: {
      heading: 'Sıkça sorulan sorular.',
      list: [
        { q: 'Bu alanda iyi olmak için büyük bir sosyal medya takipçi kitlesine ihtiyaç var mı?', a: "Kesinlikle hayır. Değerlendirme dijital pazarlama hakkında stratejik düşünceyi ölçer — neden belirli kararların işe yaradığını, hangi metriklerin başarıyı işaret ettiğini, bir kampanyanın nasıl planlanacağını. Kendi sosyal hesapların sezgi geliştirmeye yardımcı olur, ancak 100k takipçi içerik stratejisinin neden işe yaradığını anlamanın yerini tutmaz." },
        { q: "14–18 yaş öğrencilerine dijital pazarlama stajı teklif eden şirket türleri hangileridir?", a: 'Bazı büyük şirketler lise öğrencileri için iş deneyimi veya tanıtım programları açar; birçok küçük yerel işletme de istek üzerine öğrenci kabul eder. Tarihler, yaş sınırları ve konumlar her yıl değişir, bu yüzden şirketin kendi kariyer sayfasına bak. Eduentry staj ayarlamaz; başvuruyu doğrudan şirkete sen yaparsın.' },
        { q: "Değerlendirme Google Search Console kullanmadıysam SEO'yu nasıl test eder?", a: "SEO soruları kavramsal — arama sıralamalarını neyin etkilediğini anlayıp anlamadığını test eder, belirli bir aracı çalıştırıp çalıştıramayacağını değil. Bir web sitesinin diğerinin üzerinde neden sıralandığını merak ettiysen veya merakla SEO hakkında okuduysan, temel bilgiye sahipsin demektir. Araca özgü bilgi işte öğrenilir." },
        { q: 'Hazırlık raporum pazarlama derecesi veya çıraklık başvurusuna yardımcı olur mu?', a: 'Destekleyici bir bilgi olarak kullanabilirsin: her bölümdeki puanın ve gelişmek için ne yaptığın üzerine somut bir şey anlatmanı sağlar. Bu bizim kendi testimizin sonucudur, resmi bir belge değildir ve bunu şart koşan bir üniversite veya işveren bilmiyoruz. Notlarının, projelerinin ve deneyiminin yanında bir hazırlık aracı olarak düşün.' },
        { q: 'Yazarlık ve yaratıcılıktan keyif alıyorsam Dijital Pazarlama doğru alan mı?', a: "Evet — ancak ticari bir bakış açısıyla. En iyi dijital pazarlamacılar yaratıcı içgüdüyü analitik titizlikle birleştirir. Alan her ikisini de test eder: metin yazarlığı ve ses tonu soruları yaratıcı yargıyı ödüllendirir, analitik ve KPI soruları ise yaratıcılığın işe yarayıp yaramadığını ölçme yeteneğini. Yalnızca birinde güçsense, rapor tam olarak nerede gelişmen gerektiğini gösterir." },
      ],
    },
    otherTracks: {
      heading: 'Diğer staj alanları',
      list: [
        { href: '/tr/teknoloji',           label: 'Teknoloji',      desc: 'Kodlama, algoritmalar, siber güvenlik' },
        { href: '/tr/is-dunyasi',       label: 'İş Dünyası',     desc: 'Strateji, finans, operasyon' },
        { href: '/tr/veri-analitigi', label: 'Veri Analitiği', desc: 'Veri, istatistik, içgörüler' },
      ],
    },
    blog: { heading: 'Daha fazla okuma' },
    employerBrief: {
      heading: 'Dijital pazarlama işverenlerinin gerçekte aradıkları — ve öğrencilerin nerede yetersiz kaldığı.',
      paragraphs: [
        'Dijital pazarlama stajı değerlendirmesinde seçicilerin ilk aşamada aradığı şey, çoğu öğrencinin tahmin ettiğinden farklıdır. Araç listesi değil, anlama yeteneğidir. Küçük bir işletmenin sosyal medya hesapları veya bir markanın içerik stratejisi üzerinde çalışmış olan dijital pazarlama ekibi müdürü, sahada gerçekten ne işlediğini anlayan birini arıyor: platformların kitleler üzerinde nasıl farklı etki yaptığını, ilginin nasıl ölçüleceğini, tek bir mükemmel içeriğin neden sadece ne yayınlandığına değil, neden yayınlandığına bağlı olduğunu. Bunları anlayan bir öğrenci, dijital araçları listeleyen ama bu araçların neden çalıştığını açıklayamayan birinden çok daha ilginç.',
        'Dijital pazarlama başvurucularının en yaygın hatası araçlara ve platformlara odaklanmak, bunların arkasındaki prensipler yerine. "Instagram ve TikTok kullanmayı biliyorum" ifadesi, araçları düşünmeden kullanan on milyonlarca kişiyle aynı seviyeye koyar. "X markasının Instagram hesabını takip ettim ve en iyi performans gösteren gönderilerin daha kısa başlıklar ve doğal ışık kullandığını fark ettim" ifadesi gerçek bir şey gösteriyor. Seçiciler hangi platformları bildiğini değil, onları nasıl düşündüğünü arıyor. Bir içerik kararını neden aldığını açıklayabilme yeteneği — sezgiyle değil, gözlemle — bu farkı oluşturuyor.',
        'On beş ya da on altı yaşında güçlü bir dijital pazarlama adayı dijital reklam satın almak zorunda değil. Gerçekten dikkat eden biridir: en sevdikleri içerik oluşturucunun neden iş yaptığını ve daha geniş bir kitlenin neden aynı şekilde reaksiyon gösterdiğini açıklayabilir. Belirli bir e-ticaret sürecinde veya sosyal medya kampanyasında neyin işe yaramış olabileceğini ve neyin işe yaramamış olduğunu akıl yürütebilir. Bir markanın içerik stratejisi hakkında fikir sahibi ve bu fikri gerekçelendirebilir. Bu merak biçimi, bir pazarlama ekibinin ilk günden itibaren değer verdiği şeydir.',
        'Eduentry Dijital Pazarlama değerlendirmesi, bu anlama katmanlarını senaryo bazlı sorularla test eder. Domain bölümü SEO mantığı, sosyal medya stratejisi, kampanya ölçümü ve içerik kanalı seçimini kapsar — hangi araçların var olduğunu değil, pazarlama prensiplerini anlamayı gerektiren sorular. Genel yetenek aşamaları, iyi bir pazarlamacının her zaman ihtiyaç duyduğu sözlü ve sayısal muhakemeyi ölçer: argümanları çözme, eğilimleri yorumlama, rakamları karşılaştırma. Raporun her aşama için 0–100 arası bir puan verir. Bu, bizim kendi testimizin sonucudur ve diğer öğrencilerle bir sıralama değildir. Nerede güçlü olduğunu ve neyi çalışman gerektiğini görmek, başvurularında somut bir örnek vermek için kullanabilirsin.',
      ],
    },
    prepGuide: {
      heading: 'Dijital Pazarlama alan soruları için dört haftalık hazırlık rehberi.',
      paragraphs: [
        'Birinci hafta dijital pazarlama anlayışına temel oluşturmakla ilgili. Sosyal medya akışlarını pasif biçimde takip etmeyi bırak ve aktif gözlemciye dön. Beş farklı marka ya da içerik oluşturucuyu bir platform üzerinde bir hafta boyunca takip et ve şunları not al: ne kadar sıklıkta yayın yapıyorlar, en çok hangi türde içerik etkileşim alıyor, hashtag ve başlıkları nasıl kullanıyorlar? Bu gözlemi ücretsiz bir başlangıç kaynağıyla tamamla — HubSpot Academy\'nin "Digital Marketing for Beginners" dersi ücretsiz ve sertifika sunuyor. Özellikle SEO\'nun nasıl çalıştığına odaklan: web sitelerinin arama motorlarında neden farklı sıralandığı, arama motorlarının içeriği nasıl değerlendirdiği, anahtar kelime stratejisinin neden önemli olduğu.',
        'İkinci hafta kampanya yapısı ve ölçüm. Temel dijital pazarlama metrikleri — gösterimler, tıklamalar, tıklama oranı (CTR), dönüşüm oranı, ROI — nasıl tanımlandıklarını ve bir kampanyanın iyi mi yoksa kötü mü gittiğini ne söylediğini öğren. Bunları bağlam olmadan ezberlemek yeterli değil; senaryo bazlı sorularda hangisinin önemli olduğunu anlamanı sağlayacak durumlar üzerinde çalışmalısın. Google Digital Garage\'ın "Fundamentals of Digital Marketing" dersi (ücretsiz, sertifikalı) temel metrikleri ve kampanya mantığını iyi kapsar. Ayrıca gerçek bir Google Analytics demo hesabına bakarak verilerin bir platformda nasıl göründüğünü gözlemle.',
        'Üçüncü hafta içerik stratejisi ve kanal seçimine odaklan. Şu soruyu yönlendirici ilke olarak kullan: verilen bir kitleyi ve mesajı için hangi platform en mantıklı ve neden? Örneğin gençlere ulaşmak isteyen bir moda markası, Instagram, TikTok veya Pinterest arasında neden seçim yapıyor? Bunları platformun yaş dağılımına, içerik biçimine ve etkileşim örüntüsüne göre gerekçelendirebilmelisin. Bunu beş ila yedi gerçek marka vaka çalışmasıyla pratik yap. Her birine şunu sor: hangi kanalları kullandılar, bu kanallar stratejiye mantıksal olarak uydu mu ve günümüzde ne farklı yapardın?',
        'Dördüncü hafta deneme değerlendirmesi ve boşluk kapatma. Gerçek değerlendirme koşullarında pratik oturumu düzenle. Her yanlış soru için şunu belirle: ilkeyi yanlış mı anladın, yanlış mı uyguladın, yoksa bilgi eksikliğin mi vardı? Farklı nedenler farklı düzeltmeler gerektirir. Dijital pazarlamanın etik boyutuna son iki güne özel önem ver — veri gizliliği, hedeflenmiş reklamcılık, influencer açıklamaları ve algoritmik önyargı, Eduentry değerlendirmesine dahil edilmiştir. Bu konular hazırlıksız yakalamadan tanımak için gerçekten zamanlamak istediğin şeyler.',
      ],
    },
    finalCta: {
      h2: 'Dijital pazarlama stajın burada başlıyor.',
      p: 'Ücretsiz 34 soruluk değerlendirme. Yapay zeka hazırlık raporu. Başlamak için CV gerekmez.',
      btn: 'Ücretsiz başvur — Dijital Pazarlama alanı →',
      footnote: '14–18 yaş tüm öğrenciler için ücretsiz · 20 dakika · Anında sonuç',
    },
    breadcrumb: { home: 'Ana Sayfa', track: 'Dijital Pazarlama Alanı' },
    ui: { phaseLabel: 'Aşama', questionsLabel: 'Soru', measuresLabel: 'Ne ölçüyoruz', startCta: 'Ücretsiz değerlendirmeye başla →', audience: '14–18 yaş öğrenciler', offerDesc: '14–18 yaş tüm öğrenciler için ücretsiz', prerequisite: '14–18 yaş arası lise öğrencisi' },
  },
}

// ─── SPANISH ────────────────────────────────────────────────────────────────

const ES: Record<TrackId, TrackData> = {
  'tech': {
    meta: {
      title: 'Evaluación de prácticas en Tecnología — Obtén tu informe de preparación tecnológica',
      description: 'Evaluación de prácticas en tecnología gratuita con IA para estudiantes de 14 a 18 años. Lógica de programación, algoritmos, ciberseguridad, UX y habilidades de software.',
    },
    hero: {
      badge: 'Área Tecnología',
      h1: 'Demuestra que estás listo para unas prácticas tecnológicas.',
      p: 'Nuestra evaluación gratuita de 34 preguntas mide tu preparación en lógica de programación, algoritmos, ciberseguridad y UX. Recibes puntuaciones de 0 a 100 y un informe personalizado que te ayuda a preparar tus solicitudes.',
      cta: 'Solicitar gratis — área Tecnología →',
      blogLink: 'Leer guías de prácticas',
      trust: ['✓ Gratuita para estudiantes', '✓ 14–18 años', '✓ 20 minutos', '✓ Puntuación con IA', '✓ Informe de preparación personalizado'],
    },
    domain: {
      heading: 'Qué evalúa el área de Tecnología.',
      intro: '10 preguntas basadas en escenarios que cubren los temas fundamentales con los que se enfrenta cualquier becario de tecnología en su primer día.',
      topics: [
        { n: '01', topic: 'Algoritmos y pensamiento computacional', detail: 'Traza rutas de código, predice la salida, evalúa la eficiencia de distintos enfoques.' },
        { n: '02', topic: 'Tipos de datos y variables', detail: 'Comprende cómo se comportan los enteros, cadenas, booleanos y arrays en escenarios reales.' },
        { n: '03', topic: 'Bucles y condicionales', detail: 'Lee bucles for/while y ramas if/else — predice qué salida produce el código.' },
        { n: '04', topic: 'Depuración y análisis de errores', detail: 'Identifica el error lógico o de sintaxis en un fragmento de código breve.' },
        { n: '05', topic: 'Ciclo de vida del desarrollo de software', detail: 'Asigna tareas (historias de usuario, QA, despliegue) a la fase correcta del SDLC.' },
        { n: '06', topic: 'Fundamentos de ciberseguridad', detail: 'Identifica patrones de phishing, inyección SQL y otras amenazas comunes.' },
        { n: '07', topic: 'Fundamentos de redes', detail: 'Comprende DNS, HTTP, direcciones IP y cómo viajan los datos por internet.' },
        { n: '08', topic: 'UX y diseño de interfaces', detail: 'Evalúa decisiones en un mockup — qué diseño sirve mejor al objetivo del usuario.' },
        { n: '09', topic: 'Selección de herramientas tecnológicas', detail: 'Elige la herramienta correcta (base de datos, framework, servicio) para un problema descrito.' },
        { n: '10', topic: 'Ética tecnológica y ciudadanía digital', detail: 'Navega situaciones de GDPR, sesgo de IA, requisitos de accesibilidad y bienestar digital.' },
      ],
    },
    roles: {
      heading: 'A dónde lleva una práctica en Tecnología.',
      intro: 'Ejemplos de trabajos en este campo y las habilidades que usan. Eduentry no gestiona prácticas ni empleos.',
      list: [
        { title: 'Desarrollador de software junior', skills: 'Python, JavaScript, control de versiones, revisión de código' },
        { title: 'Analista de soporte informático', skills: 'Resolución de problemas, redes, sistemas de tickets, soporte a usuarios' },
        { title: 'Analista de ciberseguridad', skills: 'Detección de amenazas, herramientas SIEM, análisis de vulnerabilidades, respuesta a incidentes' },
        { title: 'Diseñador UX / UI', skills: 'Figma, investigación de usuarios, wireframing, accesibilidad, sistemas de diseño' },
        { title: 'Ingeniero de datos', skills: 'SQL, pipelines ETL, infraestructura en la nube, modelado de datos' },
        { title: 'Ingeniero QA / Tester', skills: 'Automatización de pruebas, informes de errores, Selenium, pruebas de regresión' },
      ],
    },
    whoFor: {
      heading: 'Para quién es el área Tecnología.',
      intro: 'No necesitas un CV lleno de competiciones. Necesitas demostrar que puedes pensar como un tecnólogo — y eso es exactamente lo que mide esta evaluación.',
      profiles: [
        { title: 'El programador autodidacta', body: 'Has construido cosas por tu cuenta — Scratch, tutoriales de Python, mods de juegos, sitios web. Nunca has tenido unas prácticas formales pero sabes resolver problemas con tecnología. Esta evaluación te muestra dónde eres fuerte y qué te conviene mejorar.' },
        { title: 'El estudiante de Tecnología o Informática', body: 'Cursas Tecnología y Digitalización en la ESO, o una optativa de informática en Bachillerato, y quieres experiencia laboral real para complementar la teoría. Las preguntas del dominio están planteadas al mismo nivel conceptual — basadas en escenarios, no en memorización.' },
        { title: 'El resolvedor de problemas curioso', body: 'No has estudiado informática formalmente pero eres naturalmente analítico — disfrutas los puzzles, la lógica, descubrir cómo funcionan las cosas. Las fases de aptitud general fueron diseñadas pensando en ti. La curiosidad y el razonamiento importan aquí.' },
      ],
    },
    phases: {
      heading: 'Las 34 preguntas, desglosadas.',
      intro: 'Nuestra evaluación adaptativa ajusta la dificultad de las preguntas en tiempo real. Serás desafiado de forma adecuada en cada paso, y tu informe reflejará exactamente dónde destacaste.',
      rows: [
        { phase: 'Aptitud general', q: 10, measure: 'Razonamiento verbal, razonamiento numérico, reconocimiento de patrones' },
        { phase: 'Dominio Tecnología', q: 10, measure: 'Lógica de código, ciberseguridad, UX, redes, ética' },
        { phase: 'Habilidades profesionales', q: 8, measure: 'Juicio situacional, comunicación, trabajo en equipo bajo presión' },
        { phase: 'Perfil de intereses', q: 6, measure: 'Idoneidad para el área, motivación, estilo de aprendizaje, encaje de rol' },
      ],
    },
    faq: {
      heading: 'Preguntas frecuentes.',
      list: [
        { q: '¿Necesito saber programar para hacer el área Tecnología?', a: 'No — la evaluación mide el pensamiento computacional y el razonamiento lógico, no la sintaxis de programación. También puedes obtener un buen resultado sin experiencia en programación. Dicho esto, si ya has escrito código antes, las preguntas del dominio te resultarán más familiares.' },
        { q: '¿Qué tipos de empresas tecnológicas ofrecen prácticas a estudiantes de 14 a 18 años?', a: 'Algunas grandes empresas ofrecen programas de experiencia laboral para estudiantes de secundaria, y muchas empresas locales pequeñas aceptan estudiantes si se lo piden. Las fechas, las edades mínimas y los lugares cambian cada año, así que consulta la página de empleo de cada empresa. Eduentry no gestiona prácticas: la solicitud la haces tú directamente.' },
        { q: '¿Se parece a lo que se estudia en Tecnología en el instituto?', a: 'En parte. Algunos conceptos coinciden (algoritmos, datos, redes), pero aquí se plantean como situaciones de trabajo, no como un examen de temario. Si no has cursado ninguna asignatura de informática también puedes hacerlo bien: los escenarios incluyen el contexto necesario.' },
        { q: '¿Mi informe de preparación de Eduentry me ayudará con una solicitud universitaria de Informática?', a: 'Puedes usarlo como información de apoyo: te da algo concreto que contar sobre tus puntuaciones en cada área y lo que hiciste para mejorar. Es el resultado de nuestra propia prueba, no un título oficial, y no conocemos ninguna universidad o empresa que lo exija. Úsalo como preparación, junto a tus notas, proyectos y experiencia.' },
        { q: '¿Puedo repetir la evaluación si quiero una mejor puntuación?', a: 'Cada cuenta recibe una evaluación completa. Si no estás listo, nuestro blog tiene guías de preparación específicas para el área Tecnología.' },
      ],
    },
    otherTracks: {
      heading: 'Otras áreas de prácticas',
      list: [
        { href: '/es/empresa',          label: 'Empresa',           desc: 'Estrategia, finanzas, operaciones' },
        { href: '/es/analisis-de-datos',    label: 'Análisis de datos', desc: 'Datos, estadística, insights' },
        { href: '/es/marketing-digital', label: 'Marketing digital', desc: 'SEO, redes sociales, campañas' },
      ],
    },
    blog: { heading: 'Lecturas recomendadas' },
    employerBrief: {
      heading: 'Cómo buscar tus primeras prácticas en tecnología si estás en el instituto.',
      paragraphs: [
        'Lo primero es saber qué puedes pedir. Con 14 o 15 años, lo habitual no son unas prácticas con contrato, sino una estancia corta de observación: unos días en una empresa, acordados a través del instituto. En algunas comunidades autónomas existen programas como 4.º ESO + Empresa, en los que el centro organiza la estancia con la empresa. Pregunta a tu tutor o al departamento de orientación si tu instituto participa y cuándo se cierran los plazos, porque suelen fijarse con meses de antelación. Las condiciones cambian según la comunidad, la edad y el centro.',
        'No busques solo empresas de software. Casi cualquier organización tiene a alguien que se ocupa de la tecnología: una clínica que gestiona citas, una tienda con venta en línea, un ayuntamiento, una gestoría o el propio servicio informático de un colegio. Son sitios donde se reciben menos solicitudes que en una empresa conocida y donde es más fácil ver el trabajo completo: atender una incidencia, dar de alta a un usuario, revisar una copia de seguridad o corregir una página web.',
        'Cuando escribas, cambia las frases generales por hechos. "Me apasiona la tecnología" no le dice nada a quien lo lee. "Hice un programa en Python que ordena mis apuntes por asignatura y tardé dos tardes en entender por qué borraba archivos" cuenta qué hiciste, qué falló y cómo lo resolviste. No importa que el proyecto sea pequeño: un juego en Scratch, una hoja de cálculo con fórmulas o una web de una sola página sirven si puedes explicar cómo funcionan.',
        'Un correo de seis líneas suele bastar: quién eres y qué curso haces, qué te interesa de esa empresa en concreto, un ejemplo de algo que hayas hecho, las fechas en las que estás disponible y si tu instituto se encarga del convenio. Si eres menor de edad, añade el contacto de tu tutor o de tu familia. Si no contestan en una semana, un único recordatorio educado es razonable.',
      ],
    },
    prepGuide: {
      heading: 'Plan de cuatro semanas para preparar las preguntas de Tecnología.',
      paragraphs: [
        'Semana 1: algoritmos sin ordenador. Escribe en papel los pasos exactos para una tarea cotidiana, como encontrar el nombre más largo de una lista de clase. Después pásale las instrucciones a otra persona y pídele que las siga al pie de la letra. Donde se atasque, faltaba un paso. Repite el ejercicio con dos o tres tareas y apunta qué es una variable, una condición y un bucle con un ejemplo tuyo de cada uno.',
        'Semana 2: leer código antes que escribirlo. Busca fragmentos cortos de Python, de cinco a diez líneas, y haz una tabla con el valor de cada variable después de cada línea. Predice el resultado, ejecuta el código y compara. Presta atención a los errores típicos: un bucle que da una vuelta de más, una comparación con el signo equivocado o un número guardado como texto. Las preguntas de depuración de la evaluación piden este mismo tipo de lectura.',
        'Semana 3: redes, seguridad y diseño. Explica en voz alta qué ocurre desde que escribes una dirección en el navegador hasta que aparece la página, usando las palabras DNS, servidor y HTTP. Revisa tres mensajes sospechosos de tu correo e identifica qué los delata: el remitente, la urgencia o el enlace. INCIBE, el Instituto Nacional de Ciberseguridad, publica materiales gratuitos en español sobre este tema. Por último, abre una aplicación que uses a diario y anota dos decisiones de diseño que te ayuden y una que te estorbe.',
        'Semana 4: decisiones y repaso. Practica preguntas de elección: para guardar los pedidos de una tienda, ¿conviene una hoja de cálculo o una base de datos? ¿Qué cambia si hay diez pedidos al mes o diez mil? Piensa también en un caso de ética, como una aplicación que pide acceso a tu ubicación sin necesitarlo, y qué exige la protección de datos. Dedica los dos últimos días a los conceptos que todavía no sepas explicar con tus palabras. Luego reserva unos 20 minutos sin interrupciones para hacer la evaluación, porque cada cuenta tiene un solo intento completo.',
      ],
    },
    finalCta: {
      h2: 'Tus prácticas tecnológicas empiezan aquí.',
      p: 'Evaluación gratuita de 34 preguntas. Informe de preparación con IA. No necesitas CV para empezar.',
      btn: 'Solicitar gratis — área Tecnología →',
      footnote: 'Gratuita para todos los estudiantes de 14 a 18 años · 20 minutos · Resultados instantáneos',
    },
    breadcrumb: { home: 'Inicio', track: 'Área Tecnología' },
    ui: { phaseLabel: 'Fase', questionsLabel: 'Preguntas', measuresLabel: 'Qué evaluamos', startCta: 'Hacer la evaluación gratis →', audience: 'Estudiantes de 14 a 18 años', offerDesc: 'Gratis para todos los estudiantes de 14 a 18 años', prerequisite: 'Estudiante de instituto de 14 a 18 años' },
  },

  'business': {
    meta: {
      title: 'Evaluación de prácticas en Empresa — Obtén tu informe de preparación empresarial',
      description: 'Evaluación de prácticas en empresa gratuita con IA para estudiantes de 14 a 18 años. Análisis de mercado, alfabetización financiera, razonamiento en casos de negocio y estrategia.',
    },
    hero: {
      badge: 'Área Empresa',
      h1: 'Demuestra que estás listo comercialmente.',
      p: 'Nuestra evaluación gratuita de 34 preguntas mide tu preparación en análisis de mercado, finanzas básicas y estrategia. Recibes puntuaciones de 0 a 100 y un informe personalizado que te ayuda a preparar tus solicitudes.',
      cta: 'Solicitar gratis — área Empresa →',
      blogLink: 'Leer guías de prácticas',
      trust: ['✓ Gratuita para estudiantes', '✓ 14–18 años', '✓ 20 minutos', '✓ Puntuación con IA', '✓ Informe de preparación personalizado'],
    },
    domain: {
      heading: 'Qué evalúa el área de Empresa.',
      intro: '10 preguntas basadas en escenarios que cubren el razonamiento comercial, la alfabetización financiera y el pensamiento estratégico que cualquier becario de empresa necesita desde su primer día.',
      topics: [
        { n: '01', topic: 'Análisis de mercado', detail: 'Interpreta datos de tamaño de mercado, tasas de crecimiento y panoramas competitivos para extraer conclusiones empresariales.' },
        { n: '02', topic: 'Alfabetización financiera', detail: 'Lee una cuenta de resultados básica, entiende la diferencia entre margen bruto y beneficio neto, e interpreta escenarios de flujo de caja.' },
        { n: '03', topic: 'Razonamiento en casos de negocio', detail: 'Evalúa dos opciones competidoras usando ROI, riesgo y encaje estratégico — elige la mejor recomendación.' },
        { n: '04', topic: 'DAFO y análisis competitivo', detail: 'Identifica fortalezas, debilidades, oportunidades y amenazas a partir de un escenario; detecta ventajas competidoras.' },
        { n: '05', topic: 'Pensamiento sobre clientes y partes interesadas', detail: 'Identifica cuál es el verdadero stakeholder en un escenario y qué resultado le importa más.' },
        { n: '06', topic: 'Operaciones y cadena de suministro', detail: 'Comprende cuellos de botella, gestión de inventario y eficiencia operativa en flujos de proceso sencillos.' },
        { n: '07', topic: 'Comunicación empresarial', detail: 'Elige el canal, tono y formato correctos para comunicarse con distintas audiencias empresariales.' },
        { n: '08', topic: 'Emprendimiento e innovación', detail: 'Evalúa una idea de nuevo producto en cuanto a viabilidad, demanda de mercado y ventaja competitiva.' },
        { n: '09', topic: 'Gestión de riesgos', detail: 'Identifica el riesgo principal en un escenario empresarial y selecciona la mitigación más adecuada.' },
        { n: '10', topic: 'Presentación de conclusiones empresariales', detail: 'Decide cómo estructurar y presentar los hallazgos a partir de un brief — audiencia, formato, mensaje clave.' },
      ],
    },
    roles: {
      heading: 'A dónde lleva una práctica en Empresa.',
      intro: 'Ejemplos de trabajos en este campo y las habilidades que usan. Eduentry no gestiona prácticas ni empleos.',
      list: [
        { title: 'Analista de negocio', skills: 'Recopilación de requisitos, mapeo de procesos, comunicación con stakeholders, modelado en Excel' },
        { title: 'Analista financiero junior', skills: 'Modelado financiero, análisis de varianzas, previsiones, reporting' },
        { title: 'Coordinador de operaciones', skills: 'Logística, gestión de proveedores, optimización de procesos, programación' },
        { title: 'Analista de estrategia y planificación', skills: 'Investigación de mercado, análisis competitivo, planificación de escenarios, presentaciones' },
        { title: 'Administrativo de RRHH', skills: 'Coordinación de selección, relaciones laborales, cumplimiento de políticas, sistemas HRIS' },
        { title: 'Analista de consultoría de gestión', skills: 'Estructuración de problemas, comunicación con clientes, síntesis de datos, presentaciones' },
      ],
    },
    whoFor: {
      heading: 'Para quién es el área Empresa.',
      intro: 'La conciencia comercial no se enseña en las aulas — se desarrolla prestando atención a cómo funciona el mundo. Si eso te describe, esta área fue hecha para ti.',
      profiles: [
        { title: 'El lector de actualidad', body: 'Lees el Financial Times, BBC Business o The Economist y te encuentras pensando en por qué las empresas toman las decisiones que toman. Esta evaluación te muestra dónde eres fuerte y qué te conviene mejorar.' },
        { title: 'El estudiante de Economía o Empresariales', body: "Estás estudiando Economía, Empresariales o Contabilidad en GCSE o A-level y quieres experiencia laboral real para dar contexto a tu conocimiento teórico. Las preguntas del dominio están calibradas para desafiar y recompensar exactamente lo que has estado aprendiendo." },
        { title: 'El estudiante emprendedor', body: 'Has montado una empresa escolar, vendido algo online u organizado eventos. Entiendes lo que significa entregar resultados. Esta evaluación te muestra dónde eres fuerte y qué te conviene mejorar.' },
      ],
    },
    phases: {
      heading: 'Las 34 preguntas, desglosadas.',
      intro: 'Nuestro motor adaptativo ajusta la dificultad de las preguntas en tiempo real. El resultado es un informe que refleja con precisión tu techo — no solo tu media.',
      rows: [
        { phase: 'Aptitud general', q: 10, measure: 'Razonamiento verbal, razonamiento numérico, interpretación de datos' },
        { phase: 'Dominio Empresa', q: 10, measure: 'Análisis de mercado, finanzas, estrategia, operaciones' },
        { phase: 'Habilidades profesionales', q: 8, measure: 'Juicio situacional, comunicación profesional, priorización' },
        { phase: 'Perfil de intereses', q: 6, measure: 'Idoneidad para el área, motivación profesional, estilo de trabajo preferido' },
      ],
    },
    faq: {
      heading: 'Preguntas frecuentes.',
      list: [
        { q: '¿Necesito A-level de Empresariales o Economía para hacer el área Empresa?', a: 'En absoluto. El área Empresa se basa en la conciencia comercial y el razonamiento — habilidades que se desarrollan leyendo las noticias, entendiendo cómo funcionan las empresas y pensando en las decisiones de forma analítica. El A-level de economía ayuda, pero no es necesario.' },
        { q: '¿Qué tipos de empresas ofrecen prácticas empresariales a estudiantes de 14 a 18 años?', a: 'Algunas grandes empresas ofrecen programas de experiencia laboral para estudiantes de secundaria, y muchas empresas locales pequeñas aceptan estudiantes si se lo piden. Las fechas, las edades mínimas y los lugares cambian cada año, así que consulta la página de empleo de cada empresa. Eduentry no gestiona prácticas: la solicitud la haces tú directamente.' },
        { q: '¿Cómo se evalúa la conciencia comercial en la evaluación?', a: "La conciencia comercial se evalúa mediante preguntas basadas en escenarios, no en memorización de hechos. Se te presenta una situación — una empresa ante una decisión, un cambio de mercado, una queja de un cliente — y se te pide que razones a través de ella. Leer un periódico de calidad una vez a la semana es mejor preparación que memorizar vocabulario empresarial." },
        { q: '¿Puedo usar mi informe de Eduentry para solicitar prácticas en una firma financiera o jurídica?', a: 'Puedes usarlo como información de apoyo: te da algo concreto que contar sobre tus puntuaciones en cada área y lo que hiciste para mejorar. Es el resultado de nuestra propia prueba, no un título oficial, y no conocemos ninguna universidad o empresa que lo exija. Úsalo como preparación, junto a tus notas, proyectos y experiencia.' },
        { q: '¿Cuál es la diferencia entre el área Empresa y el área Análisis de datos?', a: "Empresa se centra en estrategia, finanzas, operaciones y pensamiento sobre stakeholders — razonamiento cualitativo con apoyo cuantitativo. Análisis de datos enfatiza la lectura de gráficos, la inferencia estadística y la obtención de insights de conjuntos de datos. Si te atraen ambas, la fase de Perfil de intereses te ayudará a clarificar tu encaje principal." },
      ],
    },
    otherTracks: {
      heading: 'Otras áreas de prácticas',
      list: [
        { href: '/es/tecnologia',              label: 'Tecnología',        desc: 'Programación, algoritmos, ciberseguridad' },
        { href: '/es/analisis-de-datos',    label: 'Análisis de datos', desc: 'Datos, estadística, insights' },
        { href: '/es/marketing-digital', label: 'Marketing digital', desc: 'SEO, redes sociales, campañas' },
      ],
    },
    blog: { heading: 'Lecturas recomendadas' },
    finalCta: {
      h2: 'Tus prácticas empresariales empiezan aquí.',
      p: 'Evaluación gratuita de 34 preguntas. Informe de preparación con IA. No necesitas CV para empezar.',
      btn: 'Solicitar gratis — área Empresa →',
      footnote: 'Gratuita para todos los estudiantes de 14 a 18 años · 20 minutos · Resultados instantáneos',
    },
    breadcrumb: { home: 'Inicio', track: 'Área Empresa' },
    ui: { phaseLabel: 'Fase', questionsLabel: 'Preguntas', measuresLabel: 'Qué evaluamos', startCta: 'Hacer la evaluación gratis →', audience: 'Estudiantes de 14 a 18 años', offerDesc: 'Gratis para todos los estudiantes de 14 a 18 años', prerequisite: 'Estudiante de instituto de 14 a 18 años' },
  },

  'data-analytics': {
    meta: {
      title: 'Evaluación de prácticas en Análisis de datos — Obtén tu informe de preparación en datos',
      description: 'Evaluación de prácticas en análisis de datos gratuita con IA para estudiantes de 14 a 18 años. Lectura de gráficos, estadística, razonamiento con hojas de cálculo, fundamentos de SQL y comunicación de datos.',
    },
    hero: {
      badge: 'Área Análisis de datos',
      h1: 'Demuestra que puedes convertir datos en decisiones.',
      p: 'Nuestra evaluación gratuita de 34 preguntas mide tu preparación en lectura de gráficos, estadística y fundamentos de SQL. Recibes puntuaciones de 0 a 100 y un informe personalizado que te ayuda a preparar tus solicitudes.',
      cta: 'Solicitar gratis — área Análisis de datos →',
      blogLink: 'Leer guías de prácticas',
      trust: ['✓ Gratuita para estudiantes', '✓ 14–18 años', '✓ 20 minutos', '✓ Puntuación con IA', '✓ Informe de preparación personalizado'],
    },
    domain: {
      heading: 'Qué evalúa el área de Análisis de datos.',
      intro: '10 preguntas basadas en escenarios que cubren cada habilidad que usa un analista de datos junior en su primera semana — desde leer gráficos hasta escribir lógica SQL o comunicar un hallazgo a un stakeholder no técnico.',
      topics: [
        { n: '01', topic: 'Lectura de gráficos y diagramas', detail: 'Interpreta gráficos de barras, líneas, dispersión y mapas de calor — extrae el insight clave de forma rápida y precisa.' },
        { n: '02', topic: 'Estadística descriptiva', detail: 'Trabaja con media, mediana, moda, rango y valores atípicos — comprende qué dice cada uno y cuándo engaña.' },
        { n: '03', topic: 'Calidad de datos y errores', detail: 'Detecta la fila incorrecta en un conjunto de datos, identifica valores faltantes y evalúa el impacto de los problemas de calidad de los datos.' },
        { n: '04', topic: 'Razonamiento con hojas de cálculo', detail: 'Sigue la lógica de funciones SI, BUSCARV y SUMAR.SI — predice qué resultado producen.' },
        { n: '05', topic: 'Fundamentos de SQL', detail: 'Lee e interpreta consultas SELECT con WHERE, GROUP BY y JOIN — determina qué datos devuelve una consulta.' },
        { n: '06', topic: 'Ética de datos y privacidad', detail: 'Aplica principios del GDPR, identifica problemas de consentimiento y anonimización, y detecta conjuntos de datos que crean sesgo injusto.' },
        { n: '07', topic: 'Diseño de visualizaciones', detail: 'Elige el tipo de gráfico correcto para un conjunto de datos y objetivo de comunicación dados, y explica por qué los otros inducirían a error.' },
        { n: '08', topic: 'Inferencia estadística', detail: 'Distingue correlación de causalidad, identifica variables de confusión y evalúa las conclusiones de un estudio.' },
        { n: '09', topic: 'Insight empresarial a partir de datos', detail: 'A partir de un resumen de datos, identifica el hallazgo empresarial clave y tradúcelo en una recomendación.' },
        { n: '10', topic: 'Narrativa con datos', detail: 'Estructura una historia con datos — elige con qué empezar, qué eliminar y qué visualización cuenta mejor la historia.' },
      ],
    },
    roles: {
      heading: 'A dónde lleva una práctica en Análisis de datos.',
      intro: 'Ejemplos de trabajos en este campo y las habilidades que usan. Eduentry no gestiona prácticas ni empleos.',
      list: [
        { title: 'Analista de datos junior', skills: 'SQL, Excel, Python básico, limpieza de datos, creación de dashboards, reporting a stakeholders' },
        { title: 'Analista de inteligencia empresarial', skills: 'Power BI, Tableau, modelado de datos, seguimiento de KPIs, dashboards para dirección' },
        { title: 'Analista de investigación de mercado', skills: 'Diseño de encuestas, recopilación de datos, segmentación, benchmarking competitivo' },
        { title: 'Analista de reporting', skills: 'Reporting automatizado, Excel/Google Sheets, conciliación de datos, seguimiento de SLAs' },
        { title: 'Analista de calidad de datos', skills: 'Validación de datos, detección de anomalías, gestión de datos maestros, documentación' },
        { title: 'Científico de datos de licenciatura (trayectoria)', skills: 'Modelado estadístico, Python/R, pipelines de ML, diseño de experimentos' },
      ],
    },
    whoFor: {
      heading: 'Para quién es el área Análisis de datos.',
      intro: 'No necesitas ser matemático — necesitas ser alguien que pregunta "¿qué nos dicen realmente estos datos?". Si ese es tu instinto natural, esta área es tu ventaja competitiva.',
      profiles: [
        { title: 'El estudiante curioso con los números', body: 'Buscas naturalmente patrones en la información. Has usado Excel más allá de lo básico, notas cuando una estadística en un artículo no cuadra, y te encuentras preguntando \'¿cómo saben eso?\'. Esta evaluación te muestra dónde eres fuerte y qué te conviene mejorar.' },
        { title: 'El estudiante de Matemáticas o Ciencias', body: 'Eres fuerte en Matemáticas, Estadística, Física o Biología y buscas una trayectoria profesional que aplique esas habilidades en un contexto empresarial. El análisis de datos es ese puente.' },
        { title: 'El usuario avanzado de hojas de cálculo', body: "Has usado Google Sheets o Excel en serio — construyendo modelos, haciendo seguimiento de datos, creando gráficos para un proyecto o iniciativa. Tienes instintos prácticos de datos que la evaluación está específicamente diseñada para recompensar." },
      ],
    },
    phases: {
      heading: 'Las 34 preguntas, desglosadas.',
      intro: 'El motor adaptativo aprende tu nivel a medida que avanzas, de modo que cada pregunta está calibrada para desafiarte con precisión — no para reciclar preguntas fáciles.',
      rows: [
        { phase: 'Aptitud general', q: 10, measure: 'Razonamiento verbal, razonamiento numérico, inferencia lógica' },
        { phase: 'Dominio Análisis de datos', q: 10, measure: 'Gráficos, estadística, SQL, visualización, ética de datos' },
        { phase: 'Habilidades profesionales', q: 8, measure: 'Juicio situacional, comunicación con stakeholders, precisión bajo presión' },
        { phase: 'Perfil de intereses', q: 6, measure: 'Idoneidad para el área, herramientas de datos preferidas, estilo de trabajo' },
      ],
    },
    faq: {
      heading: 'Preguntas frecuentes.',
      list: [
        { q: '¿Necesito saber Python o SQL para hacer el área Análisis de datos?', a: "No al nivel que podrías pensar. Las preguntas de SQL piden leer e interpretar consultas, no escribirlas desde cero. Python no aparece en la sección del dominio. Si has usado Excel con seriedad, trabajado con fórmulas de Google Sheets, o hecho algún trabajo de datos en el colegio, estás bien preparado." },
        { q: '¿Qué empresas contratan a becarios de datos estudiantes en el Reino Unido?', a: 'Algunas grandes empresas ofrecen programas de experiencia laboral para estudiantes de secundaria, y muchas empresas locales pequeñas aceptan estudiantes si se lo piden. Las fechas, las edades mínimas y los lugares cambian cada año, así que consulta la página de empleo de cada empresa. Eduentry no gestiona prácticas: la solicitud la haces tú directamente.' },
        { q: '¿En qué se diferencia el análisis de datos de simplemente usar Excel?', a: "Excel es una herramienta — el análisis de datos es una forma de pensar. El dominio evalúa tu capacidad para hacer la pregunta correcta a un conjunto de datos, detectar errores, elegir la visualización correcta y comunicar lo que los datos realmente significan. Esas habilidades se aplican tanto si usas Excel, Python, Power BI o cualquier otra herramienta." },
        { q: '¿El informe de preparación me ayudará a entrar en una carrera de Ciencia de datos o Estadística?', a: 'Puedes usarlo como información de apoyo: te da algo concreto que contar sobre tus puntuaciones en cada área y lo que hiciste para mejorar. Es el resultado de nuestra propia prueba, no un título oficial, y no conocemos ninguna universidad o empresa que lo exija. Úsalo como preparación, junto a tus notas, proyectos y experiencia.' },
        { q: '¿Cuál es la diferencia entre las áreas Análisis de datos y Tecnología?', a: "Análisis de datos se centra en interpretar, visualizar y comunicar insights a partir de datos estructurados — más cercano al lado del analista y la inteligencia empresarial del sector. Tecnología se centra en la lógica de código, el desarrollo de software, la ciberseguridad y el diseño de sistemas. Si te atraen ambas, elige la que describe tu día ideal: trabajar con conjuntos de datos y dashboards, o construir software y sistemas." },
      ],
    },
    otherTracks: {
      heading: 'Otras áreas de prácticas',
      list: [
        { href: '/es/tecnologia',              label: 'Tecnología',        desc: 'Programación, algoritmos, ciberseguridad' },
        { href: '/es/empresa',          label: 'Empresa',           desc: 'Estrategia, finanzas, operaciones' },
        { href: '/es/marketing-digital', label: 'Marketing digital', desc: 'SEO, redes sociales, campañas' },
      ],
    },
    blog: { heading: 'Lecturas recomendadas' },
    finalCta: {
      h2: 'Tus prácticas de datos empiezan aquí.',
      p: 'Evaluación gratuita de 34 preguntas. Informe de preparación con IA. No necesitas CV para empezar.',
      btn: 'Solicitar gratis — área Análisis de datos →',
      footnote: 'Gratuita para todos los estudiantes de 14 a 18 años · 20 minutos · Resultados instantáneos',
    },
    breadcrumb: { home: 'Inicio', track: 'Área Análisis de datos' },
    ui: { phaseLabel: 'Fase', questionsLabel: 'Preguntas', measuresLabel: 'Qué evaluamos', startCta: 'Hacer la evaluación gratis →', audience: 'Estudiantes de 14 a 18 años', offerDesc: 'Gratis para todos los estudiantes de 14 a 18 años', prerequisite: 'Estudiante de instituto de 14 a 18 años' },
  },

  'digital-marketing': {
    meta: {
      title: 'Evaluación de prácticas en Marketing digital — Obtén tu informe de preparación en marketing',
      description: 'Evaluación de prácticas en marketing digital gratuita con IA para estudiantes de 14 a 18 años. SEO, estrategia en redes sociales, marketing de contenidos, analítica y planificación de campañas.',
    },
    hero: {
      badge: 'Área Marketing digital',
      h1: 'Demuestra que puedes hacer crecer una audiencia y generar resultados.',
      p: 'Nuestra evaluación gratuita de 34 preguntas mide tu preparación en SEO, redes sociales, contenidos y análisis de campañas. Recibes puntuaciones de 0 a 100 y un informe personalizado que te ayuda a preparar tus solicitudes.',
      cta: 'Solicitar gratis — área Marketing digital →',
      blogLink: 'Leer guías de prácticas',
      trust: ['✓ Gratuita para estudiantes', '✓ 14–18 años', '✓ 20 minutos', '✓ Puntuación con IA', '✓ Informe de preparación personalizado'],
    },
    domain: {
      heading: 'Qué evalúa el área de Marketing digital.',
      intro: '10 preguntas basadas en escenarios que abarcan todos los canales digitales principales — desde búsqueda orgánica hasta social pagado y email. Cada pregunta te sitúa ante una decisión real de marketing.',
      topics: [
        { n: '01', topic: 'Fundamentos de SEO', detail: "Identifica qué factores on-page y técnicos afectan más al posicionamiento en buscadores — y qué suposiciones habituales son mitos." },
        { n: '02', topic: 'Estrategia en redes sociales', detail: 'Elige la plataforma y el formato de contenido correctos para una audiencia, marca y objetivo de campaña dados.' },
        { n: '03', topic: 'Marketing de contenidos', detail: "Evalúa si un contenido servirá a su objetivo declarado — y diagnostica por qué no lo haría." },
        { n: '04', topic: 'Email marketing', detail: 'Interpreta tasas de apertura, tasas de clics y tendencias de bajas — identifica qué señalan las métricas sobre la salud de la campaña.' },
        { n: '05', topic: 'Publicidad de pago', detail: 'Entiende el coste por clic, la tasa de conversión, el ROAS y la segmentación de audiencia — toma una decisión de asignación de presupuesto.' },
        { n: '06', topic: 'Analítica y KPIs', detail: 'Lee un panel de Google Analytics e identifica el insight clave — sesiones vs. usuarios, tasa de rebote, objetivos completados.' },
        { n: '07', topic: 'Consistencia de marca y mensajería', detail: 'Identifica qué texto del anuncio, visual o publicación incumple las directrices de marca — y reformúlalo para alinearlo con la voz de marca.' },
        { n: '08', topic: 'Redacción y tono de voz', detail: 'Reescribe un titular o CTA débil para que sea más persuasivo para la audiencia y canal específicos descritos.' },
        { n: '09', topic: 'Planificación de campañas', detail: 'Secuencia una campaña de lanzamiento de producto entre canales, asigna el presupuesto entre fases e identifica dependencias.' },
        { n: '10', topic: 'Ética digital y cumplimiento normativo', detail: 'Aplica el GDPR, las directrices de la ASA y las reglas de divulgación de influencers — identifica qué práctica de contenido o datos es no conforme.' },
      ],
    },
    roles: {
      heading: 'A dónde lleva una práctica en Marketing digital.',
      intro: 'Ejemplos de trabajos en este campo y las habilidades que usan. Eduentry no gestiona prácticas ni empleos.',
      list: [
        { title: 'Responsable de redes sociales', skills: 'Estrategia de plataforma, programación de contenidos, gestión de comunidad, social pagado, analítica' },
        { title: 'Creador de contenidos / Redactor', skills: 'Redacción SEO, estrategia de blog, boletines de email, guiones de vídeo, voz de marca' },
        { title: 'Analista SEO', skills: 'Investigación de palabras clave, optimización on-page, SEO técnico, construcción de enlaces, GA4/GSC' },
        { title: 'Especialista en marketing digital', skills: 'Campañas multicanal, seguimiento de rendimiento, pruebas A/B, integración CRM' },
        { title: 'Analista PPC / Medios de pago', skills: 'Google Ads, Meta Ads, segmentación de audiencia, estrategia de pujas, optimización de ROAS' },
        { title: 'Coordinador de email marketing', skills: 'Segmentación, flujos automatizados, pruebas A/B de asuntos, entregabilidad, Klaviyo' },
      ],
    },
    whoFor: {
      heading: 'Para quién es el área Marketing digital.',
      intro: 'Los mejores especialistas en marketing digital combinan instinto creativo con pensamiento analítico. Si te atraen ambos lados, esta área recompensa exactamente esa combinación.',
      profiles: [
        { title: 'El creador de contenidos', body: 'Has creado un canal de YouTube, gestionado una cuenta de TikTok, escrito un blog o creado contenido para un proyecto escolar o comunitario. Entiendes intuitivamente qué hace que la gente se detenga y se involucre. Esta evaluación te muestra dónde eres fuerte y qué te conviene mejorar.' },
        { title: 'El especialista en marketing analítico', body: "Te atrae el dato detrás del marketing — por qué algunas campañas superan a otras, cómo el gasto publicitario se traduce en ingresos, qué señalan realmente las métricas de engagement. Quieres un rol donde midas resultados, no solo los produzcas." },
        { title: 'El estudiante polifacético', body: "Eres fuerte en Lengua, Comunicación o Empresariales, y quieres una carrera que combine redacción, estrategia y tecnología. El marketing digital es uno de los pocos campos donde los tres importan por igual — y donde la amplitud se recompensa, no se penaliza." },
      ],
    },
    phases: {
      heading: 'Las 34 preguntas, desglosadas.',
      intro: 'La dificultad adaptativa significa que la evaluación se calibra a tu nivel en tiempo real — tu informe de preparación refleja el rendimiento real, no la suerte.',
      rows: [
        { phase: 'Aptitud general', q: 10, measure: 'Razonamiento verbal, razonamiento numérico, comprensión lectora' },
        { phase: 'Dominio Marketing digital', q: 10, measure: 'SEO, redes sociales, contenido, analítica, medios de pago, ética' },
        { phase: 'Habilidades profesionales', q: 8, measure: 'Juicio situacional, comunicación con clientes, gestión de plazos' },
        { phase: 'Perfil de intereses', q: 6, measure: 'Preferencia de canal, equilibrio creativo/analítico, encaje de rol' },
      ],
    },
    faq: {
      heading: 'Preguntas frecuentes.',
      list: [
        { q: '¿Necesito tener muchos seguidores en redes sociales para rendir bien en esta área?', a: 'En absoluto. La evaluación mide el pensamiento estratégico sobre marketing digital — por qué ciertas decisiones funcionan, qué métricas señalan el éxito, cómo planificar una campaña. Tener tus propias cuentas ayuda a desarrollar la intuición, pero 100k seguidores no sustituyen a entender por qué funciona una estrategia de contenido.' },
        { q: '¿Qué tipos de empresas ofrecen prácticas de marketing digital a estudiantes?', a: 'Algunas grandes empresas ofrecen programas de experiencia laboral para estudiantes de secundaria, y muchas empresas locales pequeñas aceptan estudiantes si se lo piden. Las fechas, las edades mínimas y los lugares cambian cada año, así que consulta la página de empleo de cada empresa. Eduentry no gestiona prácticas: la solicitud la haces tú directamente.' },
        { q: "¿Cómo evalúa el SEO la evaluación si no he usado Google Search Console?", a: "Las preguntas de SEO son conceptuales — evalúan si entiendes qué afecta al posicionamiento en buscadores, no si sabes operar una herramienta específica. Si alguna vez has investigado por qué un sitio web aparece por encima de otro, o has leído sobre SEO por curiosidad, ya tienes la base. El conocimiento específico de herramientas se puede aprender en el trabajo." },
        { q: '¿Mi informe de preparación me ayudará a entrar en una carrera o aprendizaje de marketing?', a: 'Puedes usarlo como información de apoyo: te da algo concreto que contar sobre tus puntuaciones en cada área y lo que hiciste para mejorar. Es el resultado de nuestra propia prueba, no un título oficial, y no conocemos ninguna universidad o empresa que lo exija. Úsalo como preparación, junto a tus notas, proyectos y experiencia.' },
        { q: '¿El Marketing digital es el área correcta si me gusta escribir y la creatividad?', a: "Sí — pero con un enfoque comercial. Los mejores especialistas en marketing digital combinan el instinto creativo con el rigor analítico. El dominio evalúa ambos: las preguntas de redacción y tono de voz recompensan el juicio creativo, mientras que las de analítica y KPIs recompensan tu capacidad para medir si la creatividad funcionó. Si solo eres fuerte en uno, el informe te mostrará exactamente dónde desarrollarte." },
      ],
    },
    otherTracks: {
      heading: 'Otras áreas de prácticas',
      list: [
        { href: '/es/tecnologia',           label: 'Tecnología',        desc: 'Programación, algoritmos, ciberseguridad' },
        { href: '/es/empresa',       label: 'Empresa',           desc: 'Estrategia, finanzas, operaciones' },
        { href: '/es/analisis-de-datos', label: 'Análisis de datos', desc: 'Datos, estadística, insights' },
      ],
    },
    blog: { heading: 'Lecturas recomendadas' },
    finalCta: {
      h2: 'Tus prácticas de marketing digital empiezan aquí.',
      p: 'Evaluación gratuita de 34 preguntas. Informe de preparación con IA. No necesitas CV para empezar.',
      btn: 'Solicitar gratis — área Marketing digital →',
      footnote: 'Gratuita para todos los estudiantes de 14 a 18 años · 20 minutos · Resultados instantáneos',
    },
    breadcrumb: { home: 'Inicio', track: 'Área Marketing digital' },
    ui: { phaseLabel: 'Fase', questionsLabel: 'Preguntas', measuresLabel: 'Qué evaluamos', startCta: 'Hacer la evaluación gratis →', audience: 'Estudiantes de 14 a 18 años', offerDesc: 'Gratis para todos los estudiantes de 14 a 18 años', prerequisite: 'Estudiante de instituto de 14 a 18 años' },
  },
}

import FR from './track-i18n-fr'
import AR from './track-i18n-ar'
import ZH from './track-i18n-zh'
import RU from './track-i18n-ru'

export const TRACK_I18N: Record<Locale, Record<TrackId, TrackData>> = { tr: TR, es: ES, fr: FR, ar: AR, zh: ZH, ru: RU }
