export interface InsightSection {
  heading: string
  body: string
}

export interface InsightPost {
  slug: string
  title: string
  description: string
  tag: 'Lise Stajı' | 'Ücretli Üniversite Programı' | 'Kariyer Rehberi'
  readTime: string
  sections: InsightSection[]
  cta: { label: string; href: string }
}

export const INSIGHT_POSTS_TR: InsightPost[] = [
  // ── LİSE STAJI ─────────────────────────────────────────────────────────
  {
    slug: 'high-school-internship-benefits-university',
    title: 'Lise Stajı Üniversite Başvurunu Nasıl Değiştirir?',
    description: 'Rekabetçi üniversiteler, sınıf dışında uygulamalı düşünme becerisi kanıtlayabilen adayları ön plana alıyor. Neye bakıyorlar ve 12. sınıfa girmeden önce ne yapabilirsin?',
    tag: 'Lise Stajı',
    readTime: '5 dk',
    sections: [
      {
        heading: 'Notlar artık tek başına yeterli değil',
        body: `Rekabetçi üniversitelerdeki kabul ekipleri, binlerce "tahmin edilen A" öğrencisi görüyor. Öne çıkan adaylar en yüksek tahmin edilen notlara sahip olanlar değil; gerçek bir şeye işaret edebilenler: bir proje, bir staj, ölçülebilir bir çıktı. 10. veya 11. sınıfta yapılan yapılandırılmış bir staj tam da bunu sağlıyor.\n\nKanıtlar tutarlı. Belgelenmiş ve ilgili iş deneyimine sahip öğrenciler, üniversitenin akademik gerekliliklerine daha iyi hazırlanmış, seminerlerde daha özgüvenli ve istatistiksel olarak mezuniyetlerini tamamlama olasılıkları daha yüksek. Bu bir tesadüf değil — stajlar bilgiyi gerçek kısıtlamalar altında uygulamaya zorluyor.`,
      },
      {
        heading: 'Üniversiteler gerçekte neye bakıyor?',
        body: `Kişisel ifadeler iddialarla dolu: "Teknolojiye tutkuyla bağlıyım", "Hızlı tempolu ortamlarda başarılıyım." Kabul ekipleri, kanıt olmaksızın bu iddiaları göz ardı etmek için eğitilmiş.\n\nFarkı yaratan özgüllük. "Üç hafta boyunca bir müşteri kampanyasında çalıştım, üretimde kullanılan metin içerikler yazdım ve sonuçları haftalık incelemede analiz ettim" — bu cümle mülakatları bitirir. Bir bağlamı, bir katkıyı ve yansıtıcı bir sonucu adlandırır; kabul danışmanlarının aradığı üç bileşen bunlar.\n\nEduentry staj ayarlamaz. Ücretsiz değerlendirmemiz hazırlık aşamasında yardımcı olur: şirketlere kendin başvurmadan önce nerede güçlü olduğunu, neyi çalışman gerektiğini ve hangi alanın sana uyduğunu görürsün.`,
      },
      {
        heading: 'Bileşik avantaj',
        body: `İş deneyimi doğrusal değildir — bileşik büyür. 10. sınıfta staj yapan öğrencilerin 11. sınıfta üzerine inşa edecekleri bir şeyleri var. Profesyonel bir ortamda nasıl davranacaklarını biliyorlar, başvurularında gerçek projelere atıfta bulunabiliyorlar ve daha önce mülakata girdikleri için mülakat ortamlarında daha az kaygılı hissediyorlar.\n\nA-level'lerinden sonrasına kadar bekleyen öğrenciler, aynı anda herkes gibi sıfırdan başlıyor. Daha erken başlayanlar zaten iki iterasyon önde.`,
      },
      {
        heading: 'Değerlendirme nasıl çalışıyor?',
        body: `Eduentry değerlendirmesi dört aşamada 34 uyarlanabilir sorudan oluşur: genel yetenek (sözel ve sayısal), seçtiğin alandaki alan bilgisi (Teknoloji, İş, Veri Analitiği veya Dijital Pazarlama), iş yeri becerileri ve ilgi profili.\n\nHer aşama 0 ile 100 arasında puanlanır. Puanlar kendi testimizden gelir ve seni diğer öğrencilerle sıralamaz. Rapor nerede güçlü olduğunu, neyi geliştirebileceğini ve hangi alanın profiline en çok uyduğunu söyler. Eduentry staj yerleştirmesi yapmaz; raporu kendi başvurularına hazırlanmak için kullan.`,
      },
    ],
    cta: { label: 'Ücretsiz değerlendirmeye başla →', href: '/apply' },
  },
  {
    slug: 'how-to-get-tech-internship-before-university',
    title: 'Üniversiteden Önce Gerçek Teknoloji Deneyimi Edinmek: Gerçekten İşe Yarayan',
    description: 'Çoğu tavsiye "kod yazmayı öğren" diyor. Bu yeterli değil. Teknoloji seçicilerinin gerçekte neyi ölçtüğünü ve yapılandırılmış bir staja nasıl hazırlanacağını anlat.',
    tag: 'Lise Stajı',
    readTime: '6 dk',
    sections: [
      {
        heading: '"Teknoloji deneyimi" bir seçici için gerçekte ne anlama geliyor?',
        body: `Bir teknoloji şirketi öğrenci başvurularını incelediğinde, Codecademy kursu tamamlamış birini aramıyor. Uygulamalı düşünme arıyor: bu kişi bir problemi okuyabilir mi, bileşenlerine ayırabilir mi ve bir çözüm hakkında akıl yürütebilir mi?\n\nBu beceri, tek bir satır üretim kodu yazmadan önce ölçülebilir. Bir mantık bulmacasına yaklaşımını nasıl açıkladığında, basit bir akış şemasını nasıl okuduğunda ve versiyon kontrolünün neden var olduğunu — sadece var olduğunu değil — anlayıp anlamadığında ortaya çıkıyor.`,
      },
      {
        heading: 'Eduentry teknoloji değerlendirmesinin test ettiği üç şey',
        body: `Teknoloji alanı bölümü, gerçek teknoloji seçicilerinin önem verdiği üç alanı kapsıyor:\n\n1. **Algoritma mantığı** — söz dizimi değil, bir süreç boyunca izleme ve çıktıyı tahmin etme becerisi. Bu her teknik mülakatin temelidir.\n\n2. **Sistem kavramları** — bir veritabanının ne işe yaradığını, bir API'nin ne yaptığını ve yazılım ekiplerinin neden kullandıkları araçları kullandığını anlamak. Bir şey inşa etmiş olman gerekmiyor; ortamı anlamak yeterli.\n\n3. **Hata ayıklama akıl yürütmesi** — neyin yanlış gittiğinin bir tanımı verildiğinde, en olası nedeni belirleyebilir misin? Mühendislerin zamanlarının çoğunu bununla geçirdiği şey bu.`,
      },
      {
        heading: 'Dört haftada nasıl hazırlanılır?',
        body: `Bilgisayar bilimi geçmişine ihtiyacın yok. Dört haftalık kasıtlı pratik gerekiyor:\n\n**1. Hafta:** Mantık ve diziler. Sözel akıl yürütme alıştırmalarını teknoloji odağıyla geliştir — kalıp tanıma, sınıflandırma, analoglar.\n\n**2. Hafta:** Sayı ve veri. Basit tabloları okuma, yüzde değişimlerini hesaplama, bir çubuk grafiği doğru yorumlama pratiği yap.\n\n**3. Hafta:** Teknoloji kavramları. Versiyon kontrolü, HTTP ve ilişkisel veritabanları hakkında Wikipedia makalelerini oku. Ne ve neden'i paragraf düzeyinde anla.\n\n**4. Hafta:** Deneme değerlendirmesi. Eduentry pratik sorularını tamamla ve her açıklamayı gözden geçir — sadece doğru yapıp yapmadığını değil.`,
      },
      {
        heading: 'Güçlü bir sonuçtan sonra ne olur?',
        body: `Güçlü bir sonuç temelin hazır olduğunu gösterir; artık zamanını başvurulara ayırabilirsin. Eduentry staj yerleştirmesi yapmaz. İlgini çeken şirketlerin kariyer sayfalarına bak, okulundaki rehber öğretmene danış ve yakınındaki teknoloji ekiplerine doğrudan yaz.\n\nRaporun sana anlatacak somut bir şey de verir: 100 üzerinden alan puanın, zorlandığın konular ve bunun için ne yaptığın.`,
      },
    ],
    cta: { label: 'Teknoloji değerlendirmesine başla →', href: '/apply' },
  },
  {
    slug: 'business-work-experience-high-school-uk',
    title: '16 Yaşında İş Deneyimi: Yerleşimden Portfolyoya',
    description: 'Birini takip ettiğin bir hafta iş deneyimi sayılmaz. Yapılandırılmış bir yerleşim nasıl görünür — ve bunu gösterecek ne elde etmelisin?',
    tag: 'Lise Stajı',
    readTime: '5 dk',
    sections: [
      {
        heading: 'Çoğu "iş deneyimi" neden sayılmıyor?',
        body: `Üniversiteler ve işverenler iş deneyimi istediğinde, aile arkadaşının ofisinde bir hafta telefon açmak demiyorlar. Gerçek iş problemleriyle belgelenmiş etkileşim kastediyorlar: sana verilen bir görev, katkıda bulunduğun bir süreç ve tanımlayabileceğin bir sonuç.\n\nFark önemli. "Bana rakip analiz brifingi verildi ve bulgularımı ticaret ekibine sundum" diyen bir öğrenci deneyim tarif ediyor. "Bir hafta boyunca bir yöneticiyi takip ettim" diyen bir öğrenci gözlem tarif ediyor.`,
      },
      {
        heading: 'Eduentry iş alanının değerlendirdiği şeyler',
        body: `İş alanı bölümü, gerçek ticari karar almayı destekleyen kavramları test ediyor:\n\n- **Pazar akıl yürütmesi** — arz, talep, rekabet ve bir iş modelinin neden uygulanabilir olduğu\n- **Finansal okuryazarlık** — kavramsal düzeyde bir kar-zarar okuma, marjı ve geliri anlama\n- **İş davası düşüncesi** — birbiriyle rekabet eden öncelikleri olan bir senaryoda, hangi eylem sonucu maksimize eder?\n- **Profesyonel iletişim** — doğru ton, doğru kanal, tanımlanmış bir hedef için doğru ayrıntı düzeyi`,
      },
      {
        heading: 'Yerleşimden portfolyo oluşturmak',
        body: `Gösterecek hiçbir şey olmadan biten bir yerleşim kaçırılmış bir fırsattır. Başlamadan önce süpervizörünle üç konuda mutabık ol:\n\n1. Baştan sona sahip olacağın bir görev\n2. İşlerin iyi gittiğini ölçmenin bir yolu\n3. Sonucu başvurularda referans verme izni\n\nMütevazı bir teslimat bile — tek sayfalık bir pazar özeti, bir dizi toplantı notu, basit bir analiz — ne yapmakla görevlendirildiğini, ne yaptığını ve sonucunda ne olduğunu açıklayabildiğinde bir portfolyo öğesi haline gelir.`,
      },
      {
        heading: 'Staj ararken sonucunu nasıl kullanırsın?',
        body: `Değerlendirme puanın yanında bir profil de verir. Hangi ticari rolleri, araştırma projelerini veya müşteriyle ilgili görevleri isteyeceğine karar verirken bunu kullan. Eduentry staj yerleştirmesi yapmaz; işverenlerle sen iletişime geçersin.\n\nYaptığın her stajın sonunda somut sonuçlardan söz eden bir referans iste.`,
      },
    ],
    cta: { label: 'İş hazırlığını değerlendir →', href: '/apply' },
  },
  {
    slug: 'digital-marketing-work-experience-student-reviews',
    title: 'Dijital Pazarlama İş Deneyimi: Gerçekte Ne Yapacaksın?',
    description: 'Instagram\'da paylaşım yapmak dijital pazarlama iş deneyimi sayılmıyor. Gerçek bir yerleşim neye benziyor — ve Eduentry değerlendirmesi hazırlığını nasıl ölçüyor?',
    tag: 'Lise Stajı',
    readTime: '5 dk',
    sections: [
      {
        heading: 'Sosyal medya ile pazarlama arasındaki uçurum',
        body: `Dijital pazarlama yerleşimi için başvuran çoğu öğrenci şöyle bir şey söylüyor: "Sosyal medya hesaplarını yönetiyorum ve algoritmaların nasıl çalıştığını anlıyorum." Seçiciler bunu her gün düzinelerce kez duyuyor.\n\nGerçekte aradıkları farklı: bir kampanya brifingi okuyabilir misin, performans verilerini yorumlayabilir misin ve bir öneri yapabilir misin? Erişim problemi ile etkileşim problemi arasındaki farkı anlayabilir misin? Bir performans kampanyasında neden gösterim sayısından daha fazla tıklama oranının önemli olduğunu biliyor musun?`,
      },
      {
        heading: 'Dijital Pazarlama alanının değerlendirdiği dört şey',
        body: `Eduentry Dijital Pazarlama alan bölümü dört alanı test ediyor:\n\n1. **Analitik yorumlama** — bir gösterge panosu okuma ve sayıların bir sonraki karar için ne anlama geldiğini belirleme\n2. **Platform mekaniği** — erişim, etkileşim, TO, CPM ve dönüşüm oranını birbirine karıştırmadan anlama\n3. **İçerik stratejisi** — mesajı tanımlanmış bir hedefi hizmet edecek şekilde kitleye ve platforma eşleştirme\n4. **SEO temelleri** — anahtar kelimelerin ne yaptığı, geri bağlantıların ne olduğu ve site yapısının bir arama motoruna neden önem verdiği`,
      },
      {
        heading: 'Gerçek bir yerleşim nasıl görünüyor?',
        body: `İyi düzenlenmiş bir dijital pazarlama stajında şu tür görevler beklemelisin:\n\n- **Kampanya analizi** — canlı bir kampanyanın sonuçlarını inceleme ve neyin işe yaradığı ve neyin değiştirileceği hakkında kısa bir rapor yazma\n- **İçerik üretimi** — belirli marka yönergeleri ve ölçülebilir bir hedef olan bir brifing için metin kopyası veya içerik oluşturma\n- **Kitle araştırması** — müşteri davranış verilerini analiz etme ve ekip için bir özet üretme\n\nHer görev için bir brifing, son tarih ve geri bildirim iste; böylece stajı gösterebileceğin bir işle bitirirsin.`,
      },
      {
        heading: 'Yerleşimi referansa nasıl dönüştürürsün?',
        body: `Yerleşiminin sonunda, süpervizöründen üzerinde çalıştığın görevi ve sonucu adlandıran yazılı bir referans isteyin. Tek bir cümle bile — "Rakip analizi, Q4 planlama oturumumuzda kullanıldı" — genel "ekibimizde harika biriydik" cümlesinden çok daha değerlidir.\n\nSüpervizörün izin verirse yaptığın işin bir kopyasını da sakla. Adı belli bir görev, bir sonuç ve bir referans, herhangi bir test puanından daha güçlüdür.`,
      },
    ],
    cta: { label: 'Pazarlama değerlendirmesine başla →', href: '/apply' },
  },
  {
    slug: 'how-to-get-internship-no-experience-high-school',
    title: 'Hiç Deneyimin Yokken İlk Stajını Nasıl Alırsın?',
    description: 'Erken kariyer döneminin paradoksu: deneyim kazanmak için deneyime ihtiyacın var. Okulu bitirmeden önce bu döngüyü nasıl kırarsın?',
    tag: 'Lise Stajı',
    readTime: '5 dk',
    sections: [
      {
        heading: '"Deneyimsizlik" problemi düşündüğün gibi değil',
        body: `Şirketler deneyimli adaylar istediklerinde, genellikle tam olarak işi daha önce yapmış birini kastetmiyorlar. Adayın profesyonel bir ortamda işlev görebileceğine dair kanıt istiyorlar — yani bir brifing alıp, iş yapıp ve sürekli denetim olmadan bir çıktı üretebileceğine.\n\nBu kanıt önceki bir işten gelmek zorunda değil. Ölçülebilir bir sonucu olan bir okul projesinden, bir yarışmadan, kişisel bir girişimden veya temel yeteneği gösteren doğrulanmış bir değerlendirme sonucundan gelebilir.`,
      },
      {
        heading: 'Eduentry değerlendirmesi senden ne istiyor?',
        body: `Eduentry değerlendirmesi, önceki iş deneyimi olmayan öğrenciler için açıkça tasarlanmış. CV sorusu yok, önceki rolleri listeleme zorunluluğu yok.\n\nBunun yerine dört şeyi doğrudan ölçüyor: kelimeleri nasıl akıl yürüttüğünü, sayıları nasıl ele aldığını, profesyonel bir ortamda nasıl davranacağını ve seçtiğin alan hakkında ne kadar bilgi sahibi olduğunu. Daha önce hiç çalışmamış olsan bile sonuç sana hazırlığa nereden başlayacağını gösterir.`,
      },
      {
        heading: 'Bu hafta yapabileceğin üç şey',
        body: `**1. Değerlendirmeyi tamamla.** Ücretsizdir ve yaklaşık 20 dakika sürer. En düşük puanını seç ve bu hafta ona çalış.\n\n**2. Bir spesifik çıktı oluştur.** İki haftada tamamlayabileceğin bir proje seç — kısa bir rapor, küçük bir web sitesi, önem verdiğin bir şeyin veri analizi. Kalite, somut bir şeyi tanımlayabilmekten daha az önemlidir.\n\n**3. E-postayı yaz.** Çoğu lise öğrencisi şirketlerle hiç doğrudan iletişime geçmiyor. "Lise eğitimim sürüyor, [alan] ile ilgileniyorum, [konu] üzerine küçük bir proje bitirdim ve kısa bir staj için başvurmak istiyorum" diyen kısa ve net bir e-postayı okumak da yanıtlamak da kolaydır.`,
      },
      {
        heading: 'İlk yerleşimden sonra ne olur?',
        body: `İlk yerleşim en zoru. Ondan sonra sana kefil olabilecek bir süpervizörün, katkıda bulunduğun bir çalışman ve sonraki her başvuruda anlatabileceğin bir hikayene olacak.\n\n10. sınıfta başlarsan üniversite başvurularından önce bunu birden fazla kez yapmaya zamanın olur. Her deneyim yeni bir örnek, belki yeni bir referans kazandırır.`,
      },
    ],
    cta: { label: 'Deneyimsiz başvur →', href: '/apply' },
  },
  {
    slug: 'how-to-differentiate-yourself-at-15',
    title: '16 Yaşında Öne Çıkmak: Değerlendirme Notlarından Daha Fazla Neden Önemli',
    description: 'Her rekabetçi başvurucunun iyi notları var. Yerleşimi istediklerini alan öğrencilerin farklı bir şeyi var — ve bu ölçülebilir.',
    tag: 'Lise Stajı',
    readTime: '4 dk',
    sections: [
      {
        heading: 'Tahmin edilen notların problemi',
        body: `15 veya 16 yaşında, rekabetçi bir yerleşim için başvuran neredeyse her öğrencinin iyi tahmin edilen notları var. Seçiciler bunu biliyor — bu yüzden tahmin edilen notların kısa listeye alma aşamasında neredeyse hiçbir ayırt edici gücü yok.\n\nSeçicilerin gerçekte aradığı şey, notların işe yaramadığı yerde çalışan bir sinyaldir: uygulamalı akıl yürütme, profesyonel yargı, alan merakı. Bunlar notların ölçmediği ve çoğu öğrencinin göstermeyi düşünmediği şeyler.`,
      },
      {
        heading: 'Aday listesine alınan adayları gerçekte ne ayırıyor?',
        body: `Üç alışkanlık başvuruyu güçlendirir:\n\n1. **Kanıtlarla spesifik bir ilgiyi tanımlayabiliyorlar.** "Teknolojiyle ilgileniyorum" değil, "Önem verdiğim bir proje için fiyat verilerini takip etmek amacıyla küçük bir web kazıyıcı inşa ediyorum."\n\n2. **Yaptıkları işi gösterebiliyorlar.** Bir proje, kısa bir rapor veya bir kod parçası, becerilerin hakkındaki bir iddiadan daha çok şey anlatır.\n\n3. **Erken başvuruyorlar ve takip ediyorlar.** Çoğu öğrenci son tarihe kadar bekler. Erken başvur, net e-postalar yaz ve bir kez takip et.`,
      },
      {
        heading: 'Eduentry raporu ne işe yarar, ne işe yaramaz?',
        body: `Eduentry değerlendirmesi her aşama için 0–100 arası bir puan ve dört kariyer alanından hangisinin sana daha uygun olduğunu gösteren bir alan uyum profili verir.\n\nBu, kendi testimizin sonucudur; resmi bir belge veya diğer öğrencilerle bir sıralama değildir. Hazırlığını planlamak için kullan. Mülakatta bununla ne yaptığını anlat: "Veri puanım beklediğimden düşüktü, bu yüzden bir ay boyunca grafik okuma çalıştım" iyi bir cevaptır.`,
      },
      {
        heading: 'Pencere düşündüğünden daha hızlı kapanıyor',
        body: `Gelecek yıl seninle aynı yerleşimler için başvuranlar arasında zaten bir tane yapmış olanlar olacak. Bu mülakata kapatmak zor bir fark.\n\nŞimdi — 15 veya 16 yaşında — başlamanın avantajı, hâlâ ilk yapan kişi olacak kadar erken olman.`,
      },
    ],
    cta: { label: 'Eduentry profilini al →', href: '/apply' },
  },

  // ── ÜNİVERSİTE BURS PROGRAMI ────────────────────────────────────────────
  {
    slug: 'oecd-teenage-work-experience-career-outcomes',
    title: 'OECD Kariyer Verileri Program Başvuruna Ne Anlam Katıyor?',
    description: 'OECD, erken iş deneyimi ile yetişkinlikteki daha iyi iş sonuçları arasında bir ilişki buluyor. Araştırma ne söylüyor, ne söylemiyor ve programları karşılaştırırken nasıl kullanabilirsin?',
    tag: 'Ücretli Üniversite Programı',
    readTime: '6 dk',
    sections: [
      {
        heading: 'OECD ne buldu?',
        body: `OECD, [Indicators of teenage career readiness](https://www.oecd.org/en/publications/indicators-of-teenage-career-readiness_cec854f8-en.html) (2021, İngilizce) çalışmasında sekiz ülkeden uzun dönemli verileri inceledi. Lise yıllarında iş dünyasını araştıran, deneyimleyen ve geleceği üzerine düşünen öğrencilerde yetişkinlikte işsizlik daha düşük, ücretler ve kariyer memnuniyeti daha yüksek olma eğiliminde.\n\nBu, anket verilerinde görülen bir ilişkidir; tek bir stajın belirli bir sonuca yol açtığını kanıtlamaz. Araştırma lise çağındaki gençlerle ilgilidir, bu yüzden üniversite öğrencilerine uyarlarken dikkatli ol.`,
      },
      {
        heading: 'Bir deneyimi senin için yararlı yapan nedir?',
        body: `Her iş bir şey öğretebilir. Yarı zamanlı bar işi dayanıklılık ve zaman yönetimi kazandırır. Bir ofiste geçirilen süre iş ortamını tanımanı sağlar.\n\nSonraki başvurular için tanımlı bir proje, adı belli bir süpervizör, düzenli geri bildirim ve anlatabileceğin bir iş yararlıdır. Magenta Networks programı bu şekilde düzenlenmiştir: Magenta Networks’ün (Eduentry’nin de sahibi) yönettiği şirketlerdeki gerçek projelerde %80 uygulama, Singapur merkezli teknoloji liderlerinden %20 mentorluk ve sonunda bir Capstone Demo Günü.`,
      },
      {
        heading: 'Üniversitede özellikle ne anlama geliyor?',
        body: `Başlamak için tek bir en iyi yaş yok. OECD çalışması lise öğrencilerini inceledi ve üniversite öğrencileri için ideal bir dönem belirlemiyor.\n\nDaha önemli olan kendi eğitimindeki zamanlama: her hafta yeterli boş saatin olması ve öğrendiklerini son sınıf başvurularında kullanabilecek kadar zaman kalması.`,
      },
      {
        heading: 'Programın maliyeti',
        body: `Magenta Networks programı ücretlidir: öğrenciler aylık 1.500 ABD dolarından başlayan bir ücret öder ve maaş almaz. Karşılığında katılımcılar üç ay boyunca uygulamalı projelerde çalışır; referans ve çalışma dosyası alabilirler.\n\nOECD araştırması genel olarak iş deneyimini inceler. Bu programı incelemez ve ücretli bir programın daha iyi bir kariyer sağladığını göstermez. Karar vermeden önce toplam maliyeti maaşlı işlerle ve ücretsiz stajlarla karşılaştır.`,
      },
    ],
    cta: { label: 'Programa başvur →', href: '/work-experience/apply' },
  },
  {
    slug: 'pisa-2025-work-experience-student-readiness',
    title: 'PISA 2025: Bir Programın Kapatabileceği Beceri Açığı',
    description: 'PISA 2025\'te OECD ortalamaları matematik ve okumada bugüne kadarki en düşük düzeyine indi. Üniversite öğrencileri için bu ne anlama geliyor — ve yapılandırılmış iş deneyimi bunu nasıl ele alıyor?',
    tag: 'Ücretli Üniversite Programı',
    readTime: '5 dk',
    sections: [
      {
        heading: 'PISA 2025 gerçekte ne buldu?',
        body: `PISA 2025'te OECD ortalaması matematikte 463, okumada 461 ile bugüne kadarki en düşük düzeyine indi. 2015'ten bu yana okuma 28, matematik 22 puan geriledi; fen ise 7 puanlık düşüşle büyük ölçüde sabit kaldı. OECD yaklaşık 20 puanı bir yıllık öğrenme kazanımına denk sayıyor. Türkiye ise 2022'ye göre üç alanda da yükseldi.\n\nOECD, okumada özellikle bilgiyi değerlendirme, eleştirel düşünme ve farklı kanıtları birleştirme becerilerindeki düşüşe dikkat çekiyor.`,
      },
      {
        heading: 'Uygulamalı akıl yürütme açığı',
        body: `PISA'nın ölçtüğü şey işverenler için önemli: alışılmamış bir problemi ele alma, eldeki bilgilerden akıl yürütme ve savunulabilir bir sonuca varma becerisi. PISA, öğrencilerin müfredatın ne kadarını hatırladığını değil, bilgiyi nasıl uyguladığını ölçer.\n\nİşverenler yeni mezunları işe aldıklarında tam da bunu bildiriyor: içerik hatırlayabilen ama belirsizlik koşullarında harekete geçmekte zorlanan adaylar. Seni gerçek bir şirket projesine dahil eden, gerçek bir brifingle ve gerçek bir son tarihle bir program, bu açığa en doğrudan yanıttır.`,
      },
      {
        heading: 'Eduentry fellowship değerlendirmesi neyi test ediyor?',
        body: `Program değerlendirmesi, birinci ve ikinci sınıf lisans düzeyine göre hazırlanmış — lise staj değerlendirmesinden daha zor ve akıl yürütme ile veriye odaklanmış.\n\nSözel akıl yürütme bölümü eleştirel argüman analizini test ediyor, kelime analogilerini değil. Sayısal bölüm veri yorumlama ve finansal oran akıl yürütmesini test ediyor. Durumsal yargı bölümü belirsiz senaryolarda profesyonel karar vermeyi test ediyor. Alan bölümü, alana aşinalık beklentisiyle program alanında uygulamalı bilgiyi test ediyor.\n\nSonuç, o gün bu soruları nasıl çözdüğünü gösterir. Bu bizim kendi testimizdir ve PISA ile bağlantılı değildir.`,
      },
      {
        heading: 'Neden şimdi önemli?',
        body: `PISA 15 yaşındaki öğrencileri ölçer; üniversite öğrencilerini ölçmez ve kimin işe alınacağını öngörmez. Yine de eleştirel okuma ve sayılarla çalışma pratiği yapmak için iyi bir hatırlatmadır.\n\nMagenta Networks programı uygulamalı deneyim kazanmanın bir yoludur: üç aylık proje çalışması her hafta incelenir. Program ücretlidir ve aylık 1.500 ABD dolarından başlar. Maaşlı işler, ücretsiz stajlar ve kendi projelerin de aynı becerileri geliştirebilir.`,
      },
    ],
    cta: { label: 'Program değerlendirmesini tamamla →', href: '/work-experience/apply' },
  },
  {
    slug: 'how-to-find-internship-as-student',
    title: 'Kariyerini Gerçekten İlerletecek Programı Bulmak',
    description: 'Tüm programlar ve stajlar eşit değil. Üç ayını boşa harcayan programlardan kariyerini bileşik büyüten programları ayıran şey nedir?',
    tag: 'Ücretli Üniversite Programı',
    readTime: '5 dk',
    sections: [
      {
        heading: 'İyi programları kötü olanlardan ayıran üç soru',
        body: `Çoğu üniversite öğrencisi programları marka adına, ödenen desteğe ve konuma göre değerlendiriyor. Bunlar işe yaramaz kriterler değil, ama yanlış birincil filtreler.\n\nBir programın kariyerini gerçekten ilerletip ilerletmeyeceğini tahmin eden üç soru:\n\n1. **Bir teslimatın sahibi olacak mısın?** Üzerinde çalıştığın için var olan somut bir şeyi işaret edemiyorsan, deneyim mülakata katılmaya hayatta kalmayacak.\n\n2. **Spesifik referans verebilecek adlandırılmış bir süpervizörün olacak mı?** İK departmanlarından gelen genel referanslar hiçbir ağırlık taşımıyor. Çalışmayı tanımlayabilen kıdemli bir uygulayıcıdan spesifik referans taşıyor.\n\n3. **Beceriler bileşik büyüyecek mi?** Gerçek bir ekibin araçlarına, süreçlerine ve karar verme süreçlerine seni maruz bırakan program inşa edecek bir şey veriyor. Maruz kalmadan seni meşgul tutan program hiçbir şey vermiyor.`,
      },
      {
        heading: 'Program açıklamalarındaki kırmızı bayraklar',
        body: `Bir program açıklamasındaki bu ifadeler bileşik büyümeyen bir deneyimin işaretleri:\n\n- "Ekip üyelerini gölgelersin" — gözlem deneyim değil\n- "İş genelindeki projeleri destekleyeceksin" — sahiplik yok, teslimat yok\n- "Kültürümüz hakkında öğrenmek için harika bir fırsat" — kültür bir beceri değil\n- "Esnek ve çeşitli rol" — hesap verebilirlik olmayan tanımsız kapsam anlamına geliyor\n\nBununla karşılaştır: "[Ekip] içinde belirli bir projede görevlendirileceksiniz, Jira aracılığıyla yönetilecek, haftalık incelemeler ve sonunda sunum yapılacak." Bu iş tanımı.`,
      },
      {
        heading: 'Magenta Networks programı nasıl yapılandırılmış?',
        body: `Program, bileşik deneyim üretmek için tasarlanmış bir model üzerine çalışıyor:\n\n**%80 uygulama.** Eduentry’nin de sahibi olan Magenta Networks’ün yönettiği şirketlerde gerçek projeler üzerinde çalışıyorsun. Kalıcı ekip tarafından kullanılan aynı yığın — Jira, Slack ve GitHub — aracılığıyla yönetiliyor. Çıktıların üretime giriyor, çekmeceye değil.\n\n**%20 mentorluk.** Singapur merkezli teknoloji ve strateji liderleriyle haftalık birebir görüşmeler. Çalışmanla ilgili açık geri bildirim. Çalışmalarını Magenta Networks ekibine sunduğun son bir Capstone Demo Günü.\n\n**Çıkış teslimabı.** Doğrulanmış program sertifikası, ayrıntılı beceri raporu ve Magenta Networks'teki adlandırılmış süpervizöründen referans.`,
      },
      {
        heading: 'Ne zaman başvuracaksın ve ne bekliyorsun?',
        body: `Program seçici — değerlendirme puanlarının ilk %10'u. Değerlendirme 20 dakika sürüyor ve ücretsiz. Programın kendisi ücretli; ücret aylık 1.500 ABD dolarından başlıyor. Başvurmak için CV veya önceki iş deneyimine ihtiyacın yok.\n\nGiriş süreci, kimlik bilgilerini değil uygulamalı akıl yürütme kapasitesini belirlemek için tasarlandı.`,
      },
    ],
    cta: { label: 'Programa başvur →', href: '/work-experience/apply' },
  },
  {
    slug: 'oecd-teenage-part-time-work-benefits',
    title: '3 Aylık Program mı, Yarı Zamanlı İş mi? Nasıl Seçersin?',
    description: 'Yarı zamanlı iş sana para kazandırır, ücretli program ise senden ücret alır. Her birinin ne sunduğu, OECD araştırmasının ne söylediği ve nasıl karar vereceğin.',
    tag: 'Ücretli Üniversite Programı',
    readTime: '4 dk',
    sections: [
      {
        heading: 'OECD okurken çalışmak hakkında ne söylüyor?',
        body: `OECD’nin [gençlerin kariyere hazırlığı](https://www.oecd.org/en/publications/indicators-of-teenage-career-readiness_cec854f8-en.html) üzerine çalışması; yarı zamanlı iş, staj ve gönüllülüğü ileride daha iyi istihdam sonuçlarıyla ilişkili olabilecek deneyimler arasında ele alıyor. Ücretli bir programın yarı zamanlı işten daha iyi olduğunu söylemiyor.\n\nYarı zamanlı iş mali bağımsızlık, dayanıklılık ve kurumların günlük işleyişini anlama kazandırır. Proje odaklı bir program ise anlatabileceğin bir iş verir. İkisi farklı şeyler öğretir.`,
      },
      {
        heading: 'Yarı zamanlı işi başvuruda nasıl anlatırsın?',
        body: `Kafede veya mağazada yarı zamanlı iş başvuruya yazmaya değer. Nelerden sorumlu olduğunu, çözdüğün bir sorunu ve bunun sonucunda neyin değiştiğini anlat: yeni bir çalışanı eğitmek, yoğun bir vardiyayı yönetmek veya bir stok hatasını düzeltmek gibi.\n\nBir proje de anlatmak istiyorsan kendin bir proje ekleyebilir ya da proje içeren bir staj veya program arayabilirsin.`,
      },
      {
        heading: 'Üç aylık bir program ne sunabilir?',
        body: `Tanımlı bir projesi, düzenli geri bildirimi ve adı belli bir süpervizörü olan üç aylık bir program sana gösterebileceğin somut bir iş kazandırabilir. Bir deneyim türünün kaç ayının diğerinin kaç ayına denk olduğunu söyleyen bir OECD bulgusu bilmiyoruz.\n\nNe kadar kazanacağın ayırdığın zamana, geri bildirimin kalitesine ve işin hedeflediğin mesleğe ne kadar yakın olduğuna bağlıdır.`,
      },
      {
        heading: 'İkisini karşılaştırmak',
        body: `Magenta Networks programı tanımlı görevler, haftalık süpervizör geri bildirimi, bir final sunumu ve sonunda bir sertifika içerir.\n\nYarı zamanlı iş ile program arasında seçim yapan bir üniversite öğrencisi için maliyet de önemlidir. Yarı zamanlı iş sana para kazandırır. Program ise aylık 1.500 ABD dolarından başlayan bir ücret alır; karşılığında proje çalışması, geri bildirim ve referans sunar. Hedeflerine ve bütçene uygun olanı seç.`,
      },
    ],
    cta: { label: 'Program yapısını gör →', href: '/work-experience' },
  },

  // ── KARİYER REHBERİ ─────────────────────────────────────────────────────
  {
    slug: 'uluslararasi-staj-programi-2026',
    title: 'Uluslararası Staj 2026: Yurt Dışı ve Uzaktan Staj mı, Ulusal Staj mı?',
    description: 'Uluslararası staj programı 2026 rehberi: yurt dışı staj ile Ulusal Staj Programı arasındaki farklar, uzaktan staj imkânları ve hangisini seçmen gerektiği. Kariyer koçundan karşılaştırmalı rehber.',
    tag: 'Kariyer Rehberi',
    readTime: '9 dk',
    sections: [
      {
        heading: 'Mezun olmadan önce fark yaratmak isteyenler için',
        body: `Kariyer koçları, üniversite öğrencilerine düzenli olarak aynı soruyla karşılaşıyor: "Mezun olmadan önce nasıl fark yaratabilirim?"\n\nCevap her seferinde aynı noktaya geliyor: Doğru staj tecrübesi.\n\nAma 2026'da "herhangi bir staj" artık yetmiyor. Üniversite öğrencilerinin önünde iki farklı kulvarda iki büyük fırsat bulunuyor: Bir tarafta devletin sunduğu [Ulusal Staj Programı](/tr/insights/ulusal-staj-programi-rehberi), diğer tarafta Singapur merkezli teknoloji grubu MGN Networks bünyesinde geliştirilen, yapay zeka destekli uluslararası staj platformu [Eduentry.ai](/tr/work-experience).\n\nBu yazıda lokasyon, dil, kullanılan araçlar ve kariyer hedefleri açısından iki yol karşılaştırılıyor — ve net bir karar çerçevesi sunuluyor.`,
      },
      {
        heading: "Uluslararası Staj Nedir ve 2026'da Neden Bu Kadar Önemli?",
        body: `Uluslararası staj; Türkiye sınırlarının dışındaki bir şirkette veya uzaktan çalışarak uluslararası standartlarda deneyim kazanma sürecidir. Yurt dışı ofise gitmek zorunlu değildir — uzaktan staj imkânları sayesinde kampüsünden ayrılmadan küresel bir ekipte yer alabilirsin.\n\n2026'da uluslararası stajın önemi neden arttı? Birkaç somut neden:\n\n**1. İşverenler araç biliyor musun diye soruyor.** Slack, Jira, GitHub, Notion — bunlar artık CV'de "bonus" değil, temel beklenti. Uluslararası staj bu araçları gerçek iş ortamında kullanmayı öğretiyor.\n\n**2. İngilizce artık yeterli değil, kanıtlanması gerekiyor.** B2 sertifikan var ama hiç İngilizce iş ortamında çalışmadın mı? İşverenler farkı anlıyor. Uluslararası staj bu boşluğu kapatıyor.\n\n**3. Küresel network, lokal ağdan daha hızlı büyüyor.** Singapur, Londra veya Amsterdam'daki bir ekiple çalışmış olmak, seni hem yurt içi hem yurt dışı fırsatlar için görünür kılıyor.`,
      },
      {
        heading: "Ulusal Staj Programı: Türkiye'de Güçlü Bir Başlangıç",
        body: `Ulusal Staj Programı, İŞKUR tarafından yürütülen, liyakat esaslı ve objektif bir eşleşme sunan millî kariyer platformudur. Türkiye'de kariyerine güçlü bir zemin kurmak isteyenler için doğru adrestir.\n\n**Güçlü yönleri:**\n- Türkiye'deki kamu ve özel sektörün kapılarını açar\n- Torpilsiz, yetkinlik esaslı sistem\n- Yasal güvence: iş kazası sigortası ve stajyer ödemesi dahil\n- Türkçe kurumsal iletişim ve yerel iş hukuku deneyimi\n- [İŞKUR'un program sitesi](https://ulusalstajprogrami.iskur.gov.tr) üzerinden başvuru\n\n**Dikkat edilmesi gerekenler:**\n- Çalışma modeli fiziksel ofis varlığı gerektirir\n- Kullanılan araçlar genellikle MS Office ve yerel kurumsal sistemler\n- Uluslararası network oluşturma fırsatı sınırlı\n\nTürkiye piyasasında kariyer kurmak, yerel kurumsal yapıları öğrenmek ve güçlü bir CV referansı edinmek isteyenler için Ulusal Staj Programı mükemmel bir ilk adımdır.`,
      },
      {
        heading: 'Uluslararası Staj (Eduentry.ai): Sınır Ötesi Kariyer Fırsatı',
        body: `Singapur merkezli MGN Networks teknoloji grubunun geliştirdiği [Eduentry.ai](/tr/work-experience), ücretsiz bir yapay zeka değerlendirmesi ve ardından davet edilenler için üç aylık ücretli bir program sunar.\n\n**Güçlü yönleri:**\n- Tamamen uzaktan staj imkânı — kampüsten ayrılmana gerek yok\n- Singapur, Asya-Pasifik ve Avrupa merkezli projeler\n- Slack, Jira, GitHub, Notion, Figma gibi küresel araçları gerçek iş ortamında öğrenme\n- Uluslararası İngilizce iş ortamı ve çok kültürlü ekip deneyimi\n- Yapay zeka destekli adaptif değerlendirme — torpilsiz, yetkinlik odaklı seçim\n- [20 dakikalık ücretsiz bir testle başvuru](/tr/work-experience/apply)\n\n**Dikkat edilmesi gerekenler:**\n- Program ücretlidir: öğrenciler aylık 1.500 ABD dolarından başlayan bir ücret öder ve maaş almaz\n- İngilizce iletişim becerisi gerektirir\n- Uzaktan çalışma disiplini ve öz motivasyon şart\n- Seçim rekabetli: en iyi %10 kabul edilir\n\nEduentry.ai genel bir staj bulma sitesi değildir; başvurduğun yer MGN Networks'ün kendi ücretli programıdır.`,
      },
      {
        heading: 'Ulusal Staj Programı ile Uluslararası Staj: Detaylı Karşılaştırma',
        body: `İki programın temel farkları aşağıda yan yana görülebilir.\n\n| Kriter | Ulusal Staj Programı | Uluslararası Staj (Eduentry.ai) |\n|--------|----------------------|---------------------------------|\n| Lokasyon | Türkiye içi, fiziksel ofis | Küresel, tam uzaktan veya hibrit |\n| İletişim Dili | Türkçe, kurumsal yerel | İleri düzey İngilizce |\n| Kullanılan Araçlar | MS Office, yerel ERP/CRM | Slack, Jira, GitHub, Notion, Figma, AI |\n| Ücret | Öğrenciden ücret alınmaz, stajyere ödeme yapılır | Test ücretsiz; program aylık 1.500 ABD dolarından başlar, maaş yok |\n| Değerlendirme | Not ortalaması + akademik başarı | Yapay zeka destekli yetkinlik testi |\n| Kazandırdığı Vizyon | Türkiye iş piyasası ve yerel network | Küresel teknoloji kültürü, uluslararası network |\n| CV'ye Katkısı | Yerli işverenlere güçlü referans | Hem yerli hem yabancıya doğrulanmış deneyim |`,
      },
      {
        heading: 'Uzaktan Staj İmkânları: Kampüsten Çıkmadan Dünyaya Açıl',
        body: `"Yurt dışı staj yapmak istiyorum ama maddi imkânım yok" diyenlerin sayısı azımsanmaz. İşte tam burada uzaktan staj imkânları devreye giriyor.\n\nEduentry.ai modelinde stajın tamamen uzaktan yürütülüyor. Singapur ofisine uçman gerekmiyor. Yurt dışı vizesi, konaklama veya uçak bileti sorunu yok. Ancak program ücretsiz değil: ücret aylık 1.500 ABD dolarından başlıyor. Bütçen sınırlıysa önce Ulusal Staj Programı gibi ödeme yapılan stajlara bak.\n\nBu ne anlama geliyor? Aynı anda üniversitede okurken, hatta dönem sonu sınavlarına hazırlanırken küresel bir projede çalışmak mümkün.\n\nUzaktan çalışmanın getirdiği ek beceriler de CV'nde güçlü bir yer tutuyor: asenkron iletişim, zaman yönetimi, çok zaman dilimli takım koordinasyonu. Bunlar 2026 iş dünyasının en çok aradığı soft skills arasında.`,
      },
      {
        heading: 'Hangisini Seçmelisin? Koçun Karar Rehberi',
        body: `Hangi programın daha uygun olduğu, hedeflere göre şu şekilde değerlendirilebilir.\n\n**"Hedefim Türkiye'de güçlü bir kurumda kariyer kurmak" diyenler için:**\nUlusal Staj Programı birinci tercih olmalıdır. Fiziksel sahada bulunmak, Türkçe kurumsal dili öğrenmek ve yerel piyasada güçlü referanslar edinmek sağlam bir zemin kuruyor.\n\n**"Yurt dışında veya uzaktan çalışmak, uluslararası araçları kullanmak istiyorum" diyenler için:**\nEduentry.ai bir seçenektir. Program ücretli olduğu için (aylık 1.500 ABD dolarından başlar) önce toplam maliyeti ve koşulları kontrol et, maaşlı iş ve staj ilanlarıyla karşılaştır.\n\n**"İkisini de istiyorum" diyenler için:**\nBütçen uygunsa iki programı birlikte düşünebilirsin.`,
      },
      {
        heading: 'Çift Kanat Stratejisi: Hem Ulusal Hem Uluslararası',
        body: `Bütçen uygunsa iki programı birlikte kullanabilirsin. Ulusal Staj Programı stajyere ödeme yapar; Eduentry.ai üzerinden başvurulan program ise ücretlidir (aylık 1.500 ABD dolarından başlar).\n\nDönem içinde [Ulusal Staj Programı](/tr/insights/ulusal-staj-programi-rehberi) aracılığıyla Türkiye'deki köklü bir kurumda saha deneyimi edinilirken, yazın veya eş zamanlı olarak [Eduentry.ai](/tr/work-experience/apply) üzerinden MGN Networks ağıyla uluslararası bir projeye uzaktan katkı sunulabilir.\n\nSonuç? CV'de hem güçlü yerel referans hem doğrulanmış uluslararası deneyim yer alıyor. İşveren görüşmelerinde hem Türkçe kurumsal iletişim hem İngilizce profesyonel ortam deneyimi aktarılabiliyor.\n\n2026'da şirketler artık yalnızca diplomaya bakmıyor. Hangi araçların bilindiğine, hangi dilde problem çözülebildiğine ve nereden çalışılırsa çalışılsın verim üretilip üretilemediğine bakıyor. Çift kanat stratejisi bu üç soruya en güçlü yanıtı veriyor.`,
      },
    ],
    cta: { label: 'Uluslararası Staj için Başvur →', href: '/work-experience/apply' },
  },
  {
    slug: 'ulusal-staj-programi-rehberi',
    title: 'Ulusal Staj Programı 2026: Nedir, Kimler Başvurabilir, Ne Zaman?',
    description: 'Ulusal Staj Programı (USP) 2026 nedir, başvuru şartları nelerdir, kimler başvurabilir ve ne zaman başvurulur? Kariyer koçu bakış açısıyla adım adım rehber.',
    tag: 'Kariyer Rehberi',
    readTime: '8 dk',
    sections: [
      {
        heading: 'Torpile değil yetkinliğe dayalı: Herkese eşit fırsat',
        body: `Üniversitenin ortasında bir yol ayrımı çok tanıdık bir his. Bir yanda staj zorunluluğu, öte yanda "Nereye başvursam?", "Beni kim alır ki?", "CV'm yeterince iyi mi?" soruları.\n\nBu sorular, harekete geçmemiş her yetenekli öğrencinin kafasında dolaşır. Fark yaratan şey bu soruları sormak değil — doğru sistemi bulup o sistemi nasıl kullanacağını öğrenmektir.\n\nUlusal Staj Programı 2026, tam da bu noktada devreye giriyor. Arkası olan, bağlantısı güçlü, CV'si parlak öğrencilere değil — yetkinliğini kanıtlayabilen herkese eşit fırsat sunan millî bir kariyer platformudur. Bu yazıda şu sorulara yanıt aranıyor: Ulusal Staj Programı nedir? Başvuru şartları nelerdir? Kimler başvurabilir? Ne zaman başvurulur? Ve en önemlisi: nasıl öne çıkılır?`,
      },
      {
        heading: 'Ulusal Staj Programı Nedir?',
        body: `Ulusal Staj Programı; İŞKUR tarafından yürütülen, fırsat eşitliği, şeffaflık ve liyakat ilkelerini temel alan millî bir kariyer platformudur. Öğrencilerin hem kamu kurumlarında hem de özel sektörde staj imkânına ulaşmasını sağlar.\n\nPeki klasik staj ilanlarından farkı ne?\n\nNormal süreçte şöyle işler: İlan açılır, CV gönderilir, işveren isime bakar, üniversiteye bakar, belki tanıdığı biri referans verir. Torpil işler, fırsat eşitsizliği kaçınılmaz olur.\n\nUlusal Staj Programı'nda ise sistem şöyle çalışır: Tek bir genel başvuru yapılır. Sistem yetkinlikleri puanlar. Kimlik bilgileri gizlenerek profil işveren havuzuna sunulur. Kurumlar adayı adı, soyadı, üniversitesi olmadan — yalnızca yetkinlik puanlarıyla değerlendirir. Teklifler doğrudan adaya gelir.\n\nBu ne demek? Demek ki Ulusal Staj Programı 2026'da avantaj; torpilden değil, profilin ne kadar eksiksiz ve doğru doldurulduğundan geliyor. Bu da tamamen öğrencinin kontrolünde.`,
      },
      {
        heading: '2026 Başvuru Şartları: Kimler Başvurabilir?',
        body: `Ulusal Staj Programı 2026 başvuru şartları nelerdir? Aklındaki "Ben uygun muyum?" sorusuna net yanıt verelim.\n\n**Lisans öğrencileri:** Örgün eğitim veren bölümlerin 2., 3. veya 4. sınıf öğrencileri başvurabilir.\n\n**Ön lisans öğrencileri:** Örgün eğitim veren programların 1. veya 2. sınıf öğrencileri uygun.\n\n**Yurt dışında okuyanlar:** Yurt dışındaki üniversitelerde yükseköğrenimine devam eden Türk vatandaşı veya Mavi Kart sahibi öğrenciler de sisteme dahil.\n\nEn çok sorulan soru şu: "Bölümümde zorunlu staj yok, ben de başvurabilir miyim?" Cevap: Evet. Ulusal Staj Programı başvuru şartları arasında zorunlu staj şartı aranmaz. Gönüllü staj yapmak isteyen her öğrenci sisteme katılabilir.\n\nYani ne bölümün ne üniversiten ne de not ortalaman seni otomatik olarak dışarıda bırakır. Kimler başvurabilir sorusunun kısa cevabı şu: uygun sınıfta örgün eğitim gören her üniversite öğrencisi.`,
      },
      {
        heading: 'Ulusal Staj Programı 2026 Ne Zaman Başvurulur?',
        body: `"Ulusal Staj Programı ne zaman başvurulur?" sorusu, öğrencilerin en sık aradığı sorular arasında. İşte bilinmesi gerekenler:\n\nUlusal Staj Programı yıl boyunca aktif bir platform olup başvuru dönemleri periyodik olarak açılır. 2026 yılı başvuru takvimi için tek yapılması gereken [Ulusal Staj Programı sitesini](https://ulusalstajprogrami.iskur.gov.tr) düzenli takip etmektir. Duyurular e-posta bildirimi olarak da iletilir — bu yüzden sisteme kayıt sırasında bildirim tercihlerini açık bırakmak önemlidir.\n\n**Önemli pratik not:** Program sitesine önceden kayıt olmuş ve profilini doldurmuş olan öğrenciler, başvuru dönemi açıldığında anında harekete geçebilir. Dönemi beklerken profili hazır tutmak, açılış gününde çok ciddi bir avantaj sağlar.\n\nStaj tarih aralıkları sisteme girilirken yaz dönemi, sömestr arası veya akademik yıl içi gibi farklı zaman dilimleri seçilebilir. Ne zaman staj yapılabileceğini önceden planlamak süreci kolaylaştırır.`,
      },
      {
        heading: 'Adım Adım Başvuru Süreci: Siteye Girişten Onaya',
        body: `Başvuru sürecini beş adıma indirgedim. Her adımı okurken şunu düşün: "Bunu bugün yapabilir miyim?" Çünkü yapabilirsin.\n\n**1. Program Sitesine Giriş Yap**\n[ulusalstajprogrami.iskur.gov.tr](https://ulusalstajprogrami.iskur.gov.tr) adresine giderek e-Devlet şifrenle sisteme giriş yap. e-Devlet şifren yoksa PTT'den temin edebilirsin — beş dakikalık bir işlem.\n\n**2. e-Devlet Aşamasını Tamamla**\nSistem otomatik olarak akademik verilerini çeker: not ortalaması, yabancı dil belgesi, lise bilgisi gibi. Bu verileri kontrol et, doğruysa onayla. Yanlış bir veri görürsen kaynağını (öğrenci bilgi sistemi vb.) güncellemen gerekebilir.\n\n**3. Başvuru Formunu Doldur — Eksik Bırakma**\nİşte fark yaratan adım bu. Eğitim dışı her kazanımını buraya ekle: katıldığın kulüpler, yürüttüğün projeler, aldığın sertifikalar, sportif veya sanatsal faaliyetler. Küçük gördüğün her şey bir puan. Puanların toplamı seni öne taşır.\n\n**4. Şehir ve Tarih Tercihlerini Belirle**\nStaj yapabileceğin illeri, ilçeleri ve tarih aralıklarını ekle. Ne kadar geniş tutarsan o kadar fazla kurumun önüne çıkarsın.\n\n**5. Onayla ve Takip Et**\nBaşvurunu onayladıktan sonra sistem bildirimleri ve e-posta takibini aktif hale getir. Bir teklif geldiğinde belirli bir süren var — o süreyi kaçırma.`,
      },
      {
        heading: 'Öne Çıkmak İçin 3 Kritik İpucu',
        body: `Ulusal Staj Programı'nda işverenler adayları değerlendirirken adı, üniversiteyi, hatta fotoğrafı görmez. Sadece yetkinlik puanlarını ve profil verilerini görür. Bu da şu anlama geliyor: profilini en eksiksiz hale getiren kazanır.\n\n**1. Belgelerini Mutlaka Yükle**\nDil sınavı sonuçların (YDS, YÖKDİL, TOEFL vb.), Coursera/Udemy sertifikaların, proje katılım belgelerin, topluluk üyeliklerini kanıtlayan belgeler — bunların her biri puanına doğrudan yansır. Yüklemediğin belge, olmayan belge sayılır.\n\n**2. Erken Tamamla, Son Güne Bırakma**\nYüklenen belgeler yapay zeka modelleri ve yetkililer tarafından incelenir. Hatalı bir belge yüklendiğinde düzeltme yapabilmek için zamana ihtiyacın var. Başvurunu son haftaya bırakırsan, hatanı düzeltme şansını kaybedebilirsin.\n\n**3. [Program Sitesini](https://ulusalstajprogrami.iskur.gov.tr) Haftalık Rutin Haline Getir**\nTeklif geldiğinde sistemde onay/ret için belirlenmiş bir süre var. Bu süreyi kaçıranlar tekliften düşer. Haftada bir kez Program sitesine girmek — bu kadar küçük bir alışkanlık — seni büyük bir fırsattan mahrum etmekten korur.`,
      },
      {
        heading: 'Staj Yaparken Bilmen Gereken 3 Şey',
        body: `Başvuru sürecini geçip stajı aldıktan sonra da bazı pratik detaylar önemli.\n\n**Sigorta:** Program kapsamında staj yapan tüm öğrencilerin iş kazası ve meslek hastalığı sigortasını üniversiteleri yaptırır ve öder. Bu sigorta genel sağlık sigortası değildir; yalnızca iş kazası ve meslek hastalığını kapsar.\n\n**Ücret:** Ücreti, 3308 sayılı Kanun uyarınca stajını yaptığın işletme staj bitiminde öder. Stajı yarıda bırakırsan kamu kurumlarında ücret için bütçe aktarılmaz.\n\n**Süre:** Stajın en az 20 iş günü olması önerilir; taraflar anlaşırsa süre değişebilir. Kısa ama yoğun — ve doğru kullanılırsa özgeçmişinde çok yer kaplayan bir deneyim.`,
      },
      {
        heading: 'Bir Sonraki Adım: Harekete Geçmek',
        body: `Kariyer araştırmaları, başarılı kariyer yolculuklarının hep küçük ama kararlı bir adımla başladığını gösteriyor. Kimse sihirli bir günde tam hazır olarak kariyer hayatına girmiyor.\n\nÖğrencilerin zihninde dönen soru genellikle aynı: "Ama henüz hazır değilim." Oysa hazır olmanın yolu, başlamaktan geçiyor. Program sitesine giriş yapmak, sistemi incelemek, belgeleri bir yere not almak — bunların her biri o "hazır" noktaya taşıyan adımlar.\n\nGeleceği şansa bırakmak gerekmez. Torpile ihtiyaç yok — ihtiyaç olan şey doğru sistemi doğru kullanmaktır. Ve o sistem şu an, hiçbir ayrım gözetmeksizin, herkesi bekliyor.`,
      },
      {
        heading: 'Uluslararası Staj Deneyimi İçin Farklı Bir Yol',
        body: `Ulusal Staj Programı, Türkiye'deki kamu ve özel sektör kapılarını aralamaktadır. [Uluslararası staj](/tr/insights/uluslararasi-staj-programi-2026) arayanlar içinse farklı bir yol daha mevcut.\n\nEduentry'nin [Magenta Networks Fellowship](/tr/work-experience) programı; Singapur merkezli bir teknoloji şirketinde 3 aylık, ücretli bir hibrit program sunuyor; ücret aylık 1.500 ABD dolarından başlıyor. [20 dakikalık ücretsiz bir yapay zeka değerlendirmesi](/tr/work-experience/apply)yle başvuruluyor — torpil yok, tanıdık yok. Yalnızca yetkinlik.\n\nHem ulusal hem uluslararası deneyim isteyenler, bütçelerine göre iki yolu birlikte değerlendirebilir. Kariyer yolculuğunda her kapıyı açık tutmak seçenekleri çoğaltır.`,
      },
    ],
    cta: { label: 'Uluslararası Fellowship için Başvur →', href: '/work-experience/apply' },
  },

  // ── YENİ: 5 ek Lise Stajı yazısı ────────────────────────────────────────
  {
    slug: 'how-to-pass-internship-aptitude-test',
    title: 'Staj Yetenek Testini Nasıl Geçersin: Sorular Gerçekte Neyi Ölçüyor?',
    description: 'Yetenek testleri ne bildiğini değil, nasıl düşündüğünü ölçüyor. Her bölümün gerçekte test ettiği şey ve nasıl hazırlanacağın.',
    tag: 'Lise Stajı',
    readTime: '7 dk',
    sections: [
      {
        heading: 'Yetenek testleri neden bilgi testi değildir?',
        body: `Staj yetenek testine hazırlanan çoğu öğrenci aynı hatayı yapıyor: konu tekrarı yapmaya çalışıyorlar. İş hakkında yazılar okuyorlar, matematik tazeliyorlar, kelime listeleri gözden geçiriyorlar. Bunların hiçbiri yanlış değil; ama yetenek testinin ne yapmak için tasarlandığını kaçırıyor.\n\nYetenek testleri ne öğretildiğini ölçmüyor. Hafif zaman baskısı altında bilgiyi nasıl işlediğini ölçüyor. Sözel bölüm kelime hazneni test etmiyor — kısa bir metni dikkatle okuyup yalnızca metnin desteklediği sonuçlara varıp varamadığını test ediyor. Sayısal bölüm çarpma yapıp yapamadığını test etmiyor — bir tablo ya da grafiği doğru okuyup sorunun gerçekten sorduğu hesabı yapıp yapmadığını test ediyor.\n\nBu ayrım hazırlık açısından son derece önemli. Konu tekrarı özgüveni artırabilir; ama puanı gerçekten yükselten şey testin ölçmek için kurgulandığı bilişsel alışkanlıkları pratik yapmaktır: hassasiyet, sabır ve kendi içgüdülerinden önce soruya karşı aklını yürütme isteği.`,
      },
      {
        heading: 'Sözel akıl yürütme bölümleri gerçekte neyi test eder?',
        body: `Sözel akıl yürütme bölümü genellikle kısa bir metin sunar — iki ile dört paragraf — ardından bir dizi ifade gelir. Her ifade için metnin bu ifadeyi destekleyip desteklemediğini, çürütüp çürütmediğini ya da metnin bu konuda yorum yapmadığını (belirlenemiyor) seçmen istenir. Üçüncü seçenek kritik öneme sahiptir ve neredeyse her zaman az kullanılır.\n\nSözel akıl yürütmede düşük puan alan öğrenciler neredeyse her zaman iki nedenden birinden ötürü yapar. Ya metnin açıkça desteklemediği hâlde genel temaya uyuyormuş gibi hissettiren ifadeleri onaylıyorlar — ya da kendi bildikleriyle çeliştiği için ifadeleri yanlış işaretliyorlar, oysa metin o konuda hiç yorum yapmıyor.\n\nTest edilen beceri disiplinli okumadır: bir iddiayı yalnızca önündeki kanıta göre değerlendirme, dünya hakkında doğru saydıklarına göre değil. Bunun için en etkili hazırlık örnek metinler üzerinde pratik yapmak ve her seferinde yanlış cevaplara şu soruyu sormaktır: metnin yapmadığı bir varsayımı ben mi yaptım? Yeterli pratikle bu gözden geçirme alışkanlığı otomatik hâle gelir.`,
      },
      {
        heading: 'Sayısal akıl yürütme bölümleri gerçekte neyi test eder?',
        body: `Sayısal akıl yürütme bölümleri tablo, grafik ve çizelgeler üzerine kuruludur. Gereken hesaplamalar neredeyse hiçbir zaman zor değildir — yüzdeler, oranlar, temel aritmetik. Hataların kaynağı neredeyse her zaman yanlış hesaplama değil, yanlış veri okumadır.\n\nSık yapılan hatalar şunlardır: tablo eksenindeki birimleri yanlış okumak (binler ile milyonlar klasik bir tuzaktır), beklenen soruyu değil sorulan soruyu yanıtlamak ve çok adımlı bir hesaplamanın ilk adımında hata yaparak sonraki adımları da geçersiz kılmak.\n\nEn etkili hazırlık yöntemi alıştırmaları yavaş ve bilinçli yapmaktır. Her soruda hesap yapmadan önce hangi veriye ihtiyacın olduğunu belirle — mümkünse yaz — sonra adım adım işlem yap ve her adımı kontrol et. Sayısal akıl yürütmede kendini zayıf hisseden pek çok öğrenci bir haftalık bilinçli pratik sonrasında aritmetiğinin aslında iyi olduğunu, sorunun yalnızca okuma doğruluğu olduğunu fark ediyor. Zamanlı pratik önemlidir ama ancak doğru alışkanlıkları zamansız şekilde oturturduktan sonra. Hız doğruluktan sonra gelir; önce nadiren.\n\nAlan bölümü için — ister Teknoloji, İş, Veri Analitiği veya Dijital Pazarlama olsun — hesaplama gereksinimleri daha hafiftir ama bağlamsal akıl yürütme daha ağırdır. Bir soruyu değerlendirmeden önce bir metriğin ne anlama geldiğini anlamak gerekir.`,
      },
      {
        heading: 'Durumsal yargı bölümleri gerçekte neyi test eder?',
        body: `Durumsal yargı testleri sana bir iş yeri senaryosu sunar — zor bir konuşma, birbiriyle çakışan öncelikler, uygunsuz davranan bir iş arkadaşı — ve yanıtları sıralamanı ya da seçmeni ister. Pek çok öğrenci bu bölümü en kolay buluyor. Pek çoğu yanılıyor.\n\nProfesyonel düzeyde tasarlanmış bir durumsal yargı testinde en yüksek puan alan yanıtlar en nazik ya da en kararlı gibi görünenler değildir. Etkin profesyonellerin gerçekte nasıl davrandığını yansıtanlardır: harekete geçmeden önce bilgi toplamak, sorunları kaçınmak yerine doğrudan ele almak, takımın ve işin çıkarlarını kişisel rahatlığın önünde tutmak ve bir durum yetki alanını aştığında uygun şekilde üst kademeye bildirmek.\n\nBuradaki başarısızlık modu sosyal beğenilirlik önyargısıdır — etkili bir profesyonelin yapacağı şey yerine iyi bir insanın yapacağı gibi görünen yanıtı seçmek. Fark ince ama tutarlıdır. Her yanlış cevabın açıklamasını oku, yalnızca doğru cevabı değil. İkinci sıradaki yanıtın neden birinciden daha kötü olduğunu anlamak çoğu zaman doğru cevabı doğru bulmaktan daha öğreticidir.`,
      },
      {
        heading: 'Gerçekten işe yarayan dört haftalık plan',
        body: `Tutarlı biçimde en iyi sonuçları veren hazırlık yapısı; aralıklı uzun seanslar değil, kısa günlük pratiktir. Her gün otuz dakika dört hafta boyunca, haftada dört saat arada sırada yapmaktan daha iyidir — çünkü yetenek testleri bilişsel alışkanlıkları ödüllendiriyordur ve alışkanlıklar tekrarla, zaman zaman yapılan çabayla değil oluşur.\n\nBirinci hafta: zamansız sözel akıl yürütme pratiğiyle başla. Her metni iki kez oku, temel iddiaları işaretle ve her ifadeyi yalnızca metne karşı değerlendir. Her hatayı gözden geçir.\n\nİkinci hafta: sayısal akıl yürütme ekle. Hesaplamadan önce verileri dikkatle okumayı pratik et. Her yanlış cevaptaki başarısızlık modunu belirle — okuma hatası mıydı yoksa aritmetik hatası mıydı?\n\nÜçüncü hafta: her iki bölümü de zamanlı pratiğe getir. Kronometre kullan ve testin gerektirdiği yaklaşık tempoda çalış. Kendini aceleci hissettiğin yerleri belirle ve tam o adımları yavaşlat.\n\nDördüncü hafta: Eduentry değerlendirmesini bir deneme olarak çöz. Gerçek işveren testleri farklıdır, bu yüzden işverenin veya test yayıncısının verdiği örnek soruları da dene. Sonuçlarını bölüm bölüm gözden geçir ve akıl yürütmeni nerede sağlam yürüttüğünü, nerede metnin desteklemediği varsayımlar yaptığını not et. Bu özdeğerlendirme herhangi bir ek tekrar oturumundan daha değerlidir.`,
      },
    ],
    cta: { label: 'Eduentry değerlendirmesini al →', href: '/apply' },
  },
  {
    slug: 'best-work-experience-year-10-uk',
    title: '10. Sınıfta İş Deneyimi: Gerçekten Neyin Önemi Var?',
    description: 'Yerleşim türü marka adından daha önemlidir. 15 yaşında iş deneyimini gerçekten değerli kılan şey nedir — ve hiç tanıdığın yokken bunu nasıl elde edersin?',
    tag: 'Lise Stajı',
    readTime: '7 dk',
    sections: [
      {
        heading: 'Çoğu 10. sınıf iş deneyimi neden boşa gidiyor?',
        body: `Standart 10. sınıf iş deneyimi haftası — bir hafta, okul tarafından düzenlenen, genellikle aile çevresindeki bir kişinin iş yerinde — İngiliz ortaöğretim eğitiminin en yaygın biçimde değerlendirilemeyen fırsatlarından biridir. Öğrenciler brifing olmadan geliyorlar, haftayı insanların çalıştığını izleyerek geçiriyorlar, hiçbir yargı gerektirmeyen dosyalama ya da idari destek işleri yapıyorlar ve bir ofisin nasıl bir ortam olduğuna dair genel bir izlenimle ama zamana somut bir şey katmadan ayrılıyorlar.\n\nBu tamamen öğrencinin hatası değil. Yapı onları başarısız kılıyor. Yapılandırılmamış bir gözlem haftası kişisel ifadede referans verilebilecek, mülakata taşınabilecek ya da 11. sınıf başvurularında üzerine inşa edilebilecek hiçbir şey üretmiyor. CV'de bir satır oluşturuyor — "iş deneyimi, Mayıs 2024" — ve deneyimli her okuyucu bunu not etmeden geçiyor.\n\nİş deneyimi sonuçlarına ilişkin kanıtlar tutarlı: öğrencinin tanımlanmış bir görevi, belirli bir çıktısı ve çalışmasını inceleyen bir süpervizörü olduğu yapılandırılmış deneyim, sonraki başvurularda ve mülakat performansında ölçülebilir biçimde daha iyi sonuçlar üretiyor. İşverenin marka adı, bu yapısal faktörlerle kıyaslandığında neredeyse tamamen önemsizdir.`,
      },
      {
        heading: 'İş deneyimini "yapılandırılmış" yapan nedir?',
        body: `Yapılandırılmış iş deneyiminin gözlemden ayıran üç bileşeni vardır. Birincisi tanımlanmış bir görevdir: tamamlamakla sorumlu olduğun, net kapsamı ve son tarihi olan bir şey. Karmaşık olmak zorunda değildir. Bir rakibin ürün yelpazesinin tek sayfalık özeti bir görevdir. Başkası gerçek iş yaparken telefon açmak görev değildir.\n\nİkinci bileşen adlandırılmış bir süpervizördür: çalışmanı incelemeyi, geri bildirim vermeyi ve gerçekte ne yaptığını anlatan bir referans yazmayı kabul eden biri. İK ekiplerinden gelen ve "ekibimizde bulunmaktan mutluluk duyduk" diyen genel referansların başvuru bağlamında neredeyse hiçbir değeri yoktur. Bir ekip yöneticisinden gelen spesifik bir cümle — "üç rakip fiyatlandırma modelini araştırıp özetlemesi istendi ve özeti planlama toplantımızda kullanıldı" — çok daha değerlidir.\n\nÜçüncü bileşen somut bir çıktıdır: ayrıldıktan sonra var olan bir şey. Profesyonel standartlara göre etkileyici olmak zorunda değildir. Kısa bir rapor, veri özeti, yapılandırılmış notlar, sunum slayt destesi — bunların herhangi biri çıktı oluşturur. Çıktı, başvurularda ve mülakalarda somut olarak anlatabileceğin bir şey verir. Çıktı olmadan deneyim yerine gözlem anlatıyorsun demektir — ve deneyimli okuyucular farkı anlıyor.`,
      },
      {
        heading: 'Hiç tanıdığın yokken yapılandırılmış deneyim nasıl elde edilir?',
        body: `Öğrencilerin öne sürdüğü en yaygın engel ilgili sektörlerde tanıdık olmamasıdır. Bu gerçek bir kısıttır; ama çoğu öğrencinin sandığından çok daha küçüktür. Ağdan bağımsız olarak işe yarayan üç yol vardır.\n\nBirincisi soğuk e-posta atmaktır. Yerel bir işletmeye gönderilen kısa ve spesifik bir e-posta — form mektup değil, şirketi adlandıran, ne üzerinde çalışmak istediğini anlatan ve ne zaman müsait olduğunu belirten bir paragraf — yeterince olumlu yanıt alıyor; on ile on beş şirkete göndermek değer. On beş yaşındaki öğrencilerin büyük çoğunluğu bunu hiç denemiyor. On beş yaşındaki bir gençten spesifik, iyi yazılmış bir istek alan şirketlerin büyük çoğunluğu bunu bir mezunun cilalı CV'sinden daha fazla dikkate alıyor.\n\nİkincisi sektöre özgü programlardır. Bazı büyük şirketler lise öğrencileri için başvurulu iş deneyimi veya tanıtım programları düzenler. Tarihler, yaş sınırları ve konumlar her yıl değişir, bu yüzden her şirketin kariyer sayfasına bak. Eduentry değerlendirmesi bu programlardaki test ve sorulara hazırlanmana yardımcı olabilir.\n\nÜçüncüsü yerel KOBİ'lere ulaşmaktır. Küçük ve orta ölçekli işletmeler genellikle büyük kuruluşlara kıyasla öğrenciye gerçek bir görev vermeye daha isteklidir; çünkü resmi bir programları olmama olasılığı daha yüksektir ve ek desteğe daha fazla ihtiyaçları vardır.`,
      },
      {
        heading: 'Yerleşimden önce, sırasında ve sonrasında ne yapmalısın?',
        body: `Yerleşimden önce süpervizöründe beklentiler hakkında bir konuşma yap. Sor: sahip olacağım belirli bir görev var mı? O görev için başarı neye benziyor? Geri bildirimi nasıl alacağım? Bu sorular küstahça değildir — profesyonelcedir. Yapılandırılmış iş deneyiminin nasıl göründüğünü anladığını gösterir ki bu on beş yaşında başlı başına etkileyicidir.\n\nYerleşim sırasında kısa bir günlük tut: ne üzerinde çalıştın, hangi kararları verdin, seni ne şaşırttı? Bu günlük sonraki her başvurunun ve mülakatın ham materyali olur. Olmadan, en önemli ayrıntılar — belirli zorluk, belirli karar, belirli sonuç — yerleşim bittikten haftalar sonra silinip gider.\n\nYerleşim sonrasında binadan ayrılmadan önce yazılı referans iste. Özellikle üzerinde çalıştığın görevi ve bir sonucu — ne kadar mütevazı olursa olsun — adlandıran bir referans iste. Ardından kısa bir yansıma yaz — iki ya da üç paragraf — ne yaptığını, ne öğrendiğini ve bunun sonraki çalışma ya da kariyer yönünle nasıl bağlantılı olduğunu açıkla. Bu yansıma, iş deneyimine ilişkin kişisel ifade bölümünün önceden yazılmış hâlidir.\n\nBu yapıyı izleyen bir 10. sınıf yerleşimi, ünlü bir marka adıyla yapılan 12. sınıf boşluk haftasından çok daha değerlidir. Üzerine inşa etmek için iki ek yıl verir — ve rekabetçi üniversite ve staj başvurularında bu bileşik zaman avantajını abartmak zordur.`,
      },
    ],
    cta: { label: 'Staj hazırlık raporunu al →', href: '/apply' },
  },
  {
    slug: 'data-analytics-internship-students-uk',
    title: '18 Yaş Altı Öğrenciler İçin Veri Analitiği Stajı: Ne Test Edilir ve Nasıl Alınır?',
    description: 'Okul çağında veri analitiği stajları nadirdir ama erişilebilirdir. Gerçekte ne içerdiğini, hangi becerilerin test edildiğini ve lisans olmadan veri okuryazarlığını nasıl kanıtlayacağını anlat.',
    tag: 'Lise Stajı',
    readTime: '7 dk',
    sections: [
      {
        heading: 'Öğrenci düzeyinde veri analitiği çalışması gerçekte nasıl görünür?',
        body: `"Veri analitiği stajı" ifadesi geniş bir faaliyet yelpazesini kapsıyor ve on altı yaşındaki bir öğrenci için gerçekçi kapsamı anlamak, etkili biçimde hazırlanmanın ilk adımıdır.\n\nÖğrenci düzeyinde veri analitiği yerleşimleri genellikle şunlardan birini ya da birkaçını içerir: bir veri setini temizlemek (tekrarlanan kayıtları kaldırmak, bariz hataları düzeltmek, biçimleri standartlaştırmak), sağlanan bir veri setinden özet tablo ya da grafik üretmek, bir gösterge panosunun ne gösterdiğine ve bir iş kararı için ne anlama geldiğine dair kısa bir yorum yazmak, ya da halka açık kaynaklardan yapılandırılmış bir biçimde veri araştırmak ve derlemek. Bunların hiçbiri istatistik lisansı gerektirmiyor. Hepsi dikkatli dikkat, verinin ne gösterip ne göstermediği konusunda iyi yargı ve bulguyu üretmeye dahil olmayan birine açıkça iletebilme becerisi gerektiriyor.\n\nÖğrenci düzeyinde genellikle içermedikleri: makine öğrenmesi modelleri oluşturmak, karmaşık Python scriptleri yazmak, sıfırdan veritabanı tasarlamak ya da büyük ticari sonuçları olan öneriler yapmak. Öğrenciler bazen teknik çıtanın olduğundan yüksek olduğunu varsayarak veri yerleşimlerine başvurmaktan kendini alıkoyuyor. Temel gereklilik veri okuryazarlığıdır — sayılarla dikkatli çalışma ve ne anlama geldiklerini iletme becerisi — ileri programlama becerisi değil.`,
      },
      {
        heading: 'Veri seçicilerinin öğrenci düzeyinde test ettiği beceriler',
        body: `Bir veri ekibi öğrenci başvurularını incelediğinde üç şeyi değerlendiriyor. Birincisi sayısal doğruluk: bu kişi bir tabloyu doğru okuyabilir mi, yüzde hesabı hatasız yapabilir mi ve bir veri setindeki aykırı değeri belirleyebilir mi? Bu basit görünüyor; ama pek çok öğrenci adayı ya acele ettikleri ya da çalışmalarını kontrol etme alışkanlıklarının olmadığı için basit doğruluk testlerinde başarısız oluyor.\n\nİkincisi yorumlayıcı yargıdır: bir veri seti ya da grafik verildiğinde öğrenci sayısal olarak en büyük olan şeyi değil gerçekten ilginç olanı belirleyebilir mi? İyi bir veri analisti en büyük sayıyı raporlamaz — karar vericinin ne yapması gerektiğini en çok değiştiren sayıyı raporlar. Bu yargı her kıdemlilik düzeyinde uygulanır ve seçicilerin kanıtını en çok görmek istediği niteliktir.\n\nÜçüncüsü iletişim netliğidir: öğrenci bir veri bulgusunu teknik olmayan bir okuyucunun anlayacağı ve eyleme geçirilebilir bulacağı bir cümleye çevirebilir mi? Bu göründüğünden zordur. Veri insanları çoğunlukla veriyi yorumlamak yerine tanımlamaya eğilir — "geçen ay dönüşüm oranı %3,2'ydi" yerine "geçen ay dönüşüm oranı önceki üç ayın altındaydı ve yeni ödeme akışında bir soruna işaret edebilir." İkinci cümle faydalıdır. Birincisi yalnızca bir sayıdır.`,
      },
      {
        heading: 'Lisans olmadan veri okuryazarlığı nasıl kanıtlanır?',
        body: `Öğrenci düzeyinde veri okuryazarlığını kanıtlamanın en etkili yolu tek bir somut, gerçek veri çalışması üretmek ve bunu spesifik olarak anlatabilmektir. Teknik açıdan etkileyici olmak zorunda değil. Gerçekten ilgini çeken halka açık verilerle yapılmış bir Google Sheets analizi — spor istatistikleri, hava verileri, okul performans tabloları, seni gerçekten ilgilendiren herhangi bir şey — bir, net, iyi desteklenmiş bulgu üretiyorsa çoğu öğrenci adayından seni ayırt etmeye yetiyor.\n\nBu tür projeyi başvurular için faydalı kılan anahtar unsurlar şunlardır: veri kaynağını kendin seçtin, yanıtlamak istediğin bir sorun vardı, ara sonuç üretmek için en az bir formül ya da hesap kullandın ve ne bulduğunu ve neden ilginç olduğunu anlayabiliyorsun. "GCSE ortalama puanlarının okul başına öğrenci başına finansmanla korelasyon gösterip göstermediğini merak ettim, bu yüzden her iki veri setini de ONS'tan çektim, yerel yönetim bazında eşleştirdim ve bir dağılım grafiği ürettim — korelasyon karıştırıcı faktörler nedeniyle beklediğimden zayıftı" diyebilirsen tam olarak bir veri ekibinin görmek istediği düşünceyi göstermiş oluyorsun.\n\nKişisel projeler dışında bu aşamada en faydalı belgeler şunlardır: Google'ın Veri Analitiği Sertifikası'ndan tamamlama belgeleri (Coursera denetim katmanında ücretsiz), Microsoft'un Veri Temelleri sertifikası ya da Khan Academy istatistik ünitesinin tamamlanması. Bunlar gösterilen becerinin yerini alamaz; ama ilgili kavramlarla ciddi biçimde ilgilendiğinin güvenilir üçüncü taraf kanıtını sunar.`,
      },
      {
        heading: 'Birleşik Krallık\'ta 18 yaş altı veri analitiği yerleşimleri nerede bulunur?',
        body: `On sekiz yaşın altındaki öğrenciler için veri analitiği stajları diğer iş deneyimi türlerine göre daha az duyuruluyor; ama çoğu öğrencinin fark ettiğinden çok daha geniş bir kuruluş yelpazesinde mevcut.\n\nEn erişilebilir yol hastaneler, kamu kurumları, perakendeciler, bankalar ve sigorta şirketleri gibi veri yoğun kuruluşların resmi programlarıdır. Hepsi lise öğrencisi kabul etmez ve kurallar her yıl değişir, bu yüzden her kurumun kariyer sayfasına bak. Başvuru süreci varsa somut bir kişisel ifade ve kendi yaptığın küçük bir veri projesi, genel bir ilgiden daha çok şey gösterir.\n\nİkinci yol küçük veri danışmanlık şirketleri ve analitik ajanslar aracılığıyla. Bu kuruluşlar genellikle kurumsal bir programın ölçeğini sunamazlar; ama bir öğrenci onlarla yerleştirildiğinde gerçek müşteri çalışmasına fiilen katkıda bulunabildiğinden çoğu zaman daha gerçekten yapılandırılmış çalışma sağlarlar. Belirli bir ilgi alanını adlandıran — perakende verisi, sağlık verisi, spor analitiği — ve yaptığın küçük bir analizi paylaşan bir e-posta, genel bir ilgi ifadesinden çok daha etkili bir yaklaşımdır.\n\nÜçüncü yol sivil toplum kuruluşları ve topluluk örgütleri için gönüllü veri çalışmasıdır. Pek çok sivil toplum kuruluşu — bağış kayıtları, program sonuçları, yararlananların verileri — iç kaynaktan yoksun oldukları için düzgünce analiz edemedikleri veri setlerine sahiptir. Basit bir analiz raporu üretmeyi teklif etmek gerçek bir hizmettir ve sonraki başvurularda referans verilebilecek gerçek bir çıktı üretir.`,
      },
    ],
    cta: { label: 'Veri Analitiği değerlendirmesini al →', href: '/apply' },
  },
  {
    slug: 'ucas-personal-statement-work-experience',
    title: 'UCAS Kişisel İfadesinde İş Deneyimi Nasıl Yazılır?',
    description: 'Kabul ekipleri bağlam, katkı ve yansıma arıyor — yerleşim listesi değil. İşe yarayan yapı ve örnek cümleler.',
    tag: 'Lise Stajı',
    readTime: '7 dk',
    sections: [
      {
        heading: 'Kişisel ifadelerin çoğu iş deneyimi bölümünü neden boşa harcıyor?',
        body: `Bir UCAS kişisel ifadesinin iş deneyimi bölümü en tutarlı biçimde yanlış yönetilen kısımlardan biridir. Anlamlı yerleşimler yapmış öğrenciler katkıda bulundukları yerine gözlemlediklerini anlatarak bunları düzenli olarak değerinin altında sunarlar. Daha az anlamlı yerleşimler yapmış öğrenciler ise genellikle genel idari görevleri stratejik sorumluluklar gibi sunarak telafi etmeye çalışırlar.\n\nKabul danışmanları deneyimli okuyuculardır. Bir öğrencinin gerçekten ilgilendiği bir şeyi mi anlattığını yoksa çay demleyip dosyalama yaparak geçirdiği bir haftanın etrafında anlatı mı kurduğunu tek cümleden anlayabilirler. Abartmanın bedeli dürüst mütevazılığın bedelinden daha ağırdır: kişisel ifade iddiasıyla öğrencinin mülakata anlatımı arasında tutarsızlık fark eden bir kabul mülakatçısı tüm ifadenin güvenilirliğini sorgular.\n\nKabul ekiplerinin tutarlı biçimde olumlu yanıt verdiği üç parçalı yapı şudur: bağlam, katkı ve yansıma. Bağlam, yerleşimin neyi kapsadığını ve senden ne yapmanın istendiğini ortaya koyar. Katkı, gerçekte ne yaptığını — spesifik olarak, genel olarak değil — anlatır. Yansıma, deneyimden akademik ya da profesyonel yönünle bağlantılı ne çıkardığını açıklar.`,
      },
      {
        heading: 'Üç parçalı yapı: bağlam, katkı, yansıma',
        body: `Bağlam, yerleşimi kısaca ve spesifik biçimde ortaya koymak demektir. "Bir pazarlama ajansında iş deneyimi yaptım" değil, "Bir gıda perakendecisi müşterisi için müşteri kampanya brifingi üzerinde küçük bir dijital pazarlama ajansında iki hafta çalıştım." Özgüllük gerçek bir şeyin olduğunu gösterir. Belirsiz bağlam, akılda kalıcı hiçbir şeyin olmadığını gösterir.\n\nKatkı, rolünü ne yapıldığına değil ne yaptığına göre tanımlamak demektir. Katkı dili etkindir: "analiz etmem istendi," "ürettim," "yazdım," "sundum," "belirledim." Gözlem dili pasiftir: "izledim," "dinleyici olarak katıldım," "görme fırsatım oldu." Bu cümlelerden biri kişisel ifadeye girer. Diğeri günlüğe girer.\n\nYansıma, yerleşimi daha büyük bir şeyle — şimdi daha meraklı olduğun bir soru, daha da geliştirmek istediğin bir beceri, pratikte uygulandığını gördüğün A-level müfredatından bir kavram — bağlamak demektir. Yansıma, kişisel ifadenin adını hak ettiği yerdir. Yalnızca sana ait olan kısımdır: başka hiçbir aday senin spesifik yerleşim deneyimi ile akademik ilginin aynı kombinasyonuna sahip değildir ve bu kesişim burada görünür hale gelir.\n\nBu çerçeveyi kullanan iyi yapılandırılmış tek bir paragraf, üç paragraf belirsiz açıklamadan daha değerlidir. Kişisel ifadelerin büyük çoğunluğunda böyle bir ya da iki paragrafa yer vardır ve bu yapıyla dolduran öğrenciler kabul mülakatlarında tutarlı biçimde daha iyi geri bildirim alır.`,
      },
      {
        heading: 'İşe yarayan örnek cümleler — ve işe yaramayanlar',
        body: `İşe yarayan cümleler spesifik, etkin ve entelektüel ya da profesyonel bir yöne bağlıdır:\n\n"Bir veri danışmanlık firmasında iki haftalık yerleşim süresinde müşteri veri setini temizleyip özetlemem ve bulgularımı analitik ekibe sunmam istendi — bu deneyim, Matematik dersinde öğrendiğim istatistiksel kavramların gerçek ticari kararlara nasıl uygulandığını bana gösterdi ve veri kalitesinin iş içgörülerinin güvenilirliğini nasıl etkilediğine olan ilgimi derinleştirdi."\n\n"11. sınıfta bir teknoloji girişiminde bir hafta geçirdim; benden üç proje yönetim aracını araştırıp karşılaştırmam ve bir öneri belgesi üretmem istendi — bu çalışma beni teknoloji ekiplerinin satın alma kararlarını nasıl aldığına tanıştırdı ve yalnızca teorik olarak okuduğum yazılım geliştirme sürecini çok daha yerinde kavramama yol açtı."\n\nİşe yaramayan cümleler geneldir, pasiftir ve spesifik hiçbir şeyle bağlantılı değildir:\n\n"Muhasebe firmasında iş deneyimi yaptım, iş dünyası hakkında çok şey öğrendim ve iletişim becerilerimi geliştirdim."\n\n"Bir teknoloji şirketinde bir müdürü bir hafta boyunca gözlemledim; bu deneyim sektörün nasıl işlediğine dair anlayışımı geliştirdi."\n\nFark yerleşimin kalitesiyle ilgili değildir — yazının kalitesiyle ilgilidir. Hassasiyet ve yansımayla anlatılan mütevazı bir yerleşim, belirsiz coşkuyla anlatılan etkileyici bir yerleşimden daha iyi okunur.`,
      },
      {
        heading: 'Eduentry sonucundan kişisel ifadede söz etmeli misin?',
        body: `Eduentry hazırlık raporun varsa onu bir yeterlilik belgesi olarak değil, hazırlık aracı olarak gör. Bu, kendi testimizin sonucudur. Kabul ekipleri onu tanımaz ve istemez; bu yüzden tek başına bir puan kişisel ifadeye pek bir şey katmaz.\n\nDeğer katabilecek şey, sonrasında ne yaptığındır. Yaptığın işe odaklan ve yalnızca senin için doğru olanı yaz.\n\nÖrneğin: "Bir deneme testi piyasa sorularında zorlandığımı gösterdi. Bunun üzerine her hafta bir iş haberi okuyup kısa bir özet yazdım. Fiyatlandırmaya ilgim böyle başladı."\n\nÖnemli olan yansımadır: neyi fark ettin, ne yaptın ve ne öğrendin. Kişisel ifadede yer sınırlı, bu yüzden önceliği deneyimlerine ve okumalarına ver.`,
      },
    ],
    cta: { label: 'Değerlendirme raporunu al →', href: '/apply' },
  },
  {
    slug: 'digital-marketing-internship-no-experience',
    title: 'Hiç Deneyim Olmadan Dijital Pazarlama Stajı Almak: Değerlendirmeden Yerleşime',
    description: '16 yaşında dijital pazarlama yerleşimi almak için portföy gerekmez. Pazarlamanın gerçekte ne olduğunu anlamak — ve bunu gösterebilmek gerekir.',
    tag: 'Lise Stajı',
    readTime: '7 dk',
    sections: [
      {
        heading: 'Yerleşim bağlamında "dijital pazarlama" gerçekte ne anlama gelir?',
        body: `Dijital pazarlama, ilk yerleşimi için başvuran öğrenciler tarafından en çok yanlış anlaşılan alanlardan biridir. Çoğu başvuru sosyal medya platformlarıyla deneyime, içerik oluşturmaya ya da kişisel takipçi sayısına atıfta bulunur. Bunlar tamamen ilgisiz değildir; ama profesyonel pazarlama pratiğini değil, tüketici davranışını tanımlarlar.\n\nGerçek bir yerleşim bağlamında dijital pazarlama kararlar içerir: hangi amaç için hangi kanal kullanılacak, bir kampanyaya bütçe nasıl dağıtılacak, performans verileri kampanya süresince nasıl yorumlanıp uyarlanacak, belirli bir hedef kitle için belirli bir hedefe hizmet eden metin nasıl yazılacak. Araçlar sürekli değişiyor — platformlar yeni formatlar sunuyor, algoritmalar kayıyor, atıf modelleri gelişiyor — ama mesajı kitleyle, kanalı hedefle eşleştirme temel disiplini sabittir ve yerleşimlerin test ettiği ve geliştirdiği bu disiplindir.\n\nKırk yaş üstü kadınlara yönelik lüks cilt bakım markasının TikTok organik erişimine bütçe odaklamaması gerektiğini açıklayabilen öğrenci stratejik dijital pazarlama düşüncesi sergiliyor. TikTok için ilgi çekici içerik oluşturabileceğini söyleyen öğrenci oldukça fazla rakibin sahip olduğu bir beceriyi tanımlıyor. Bu iki çerçevelemeye seçicilerin verdiği tepkideki fark önemlidir.`,
      },
      {
        heading: 'Gerçekten önemli olan beceriler — Instagram\'da paylaşım yapmak değil',
        body: `Bir öğrenci adayını dijital pazarlama ekibine güvenilir kılan beceriler kişisel sosyal medya varlığının büyüklüğüyle neredeyse hiç ilgili değildir. Dört kategori altında toplanırlar.\n\nBirincisi analitik okuryazarlıktır: bir pazarlama gösterge panosunu — oturumlar, dönüşümler, hemen çıkma oranı, TO, BGBM — okuma, her metriğin ne anlama geldiğini anlama ve bir dizi metriğin kampanya performansı hakkında ne söylediğini belirleme becerisi. Bu, Google Analytics demo hesaplarını keşfederek ve performans verileri içeren pazarlama vaka çalışmaları okuyarak geliştirilebilir.\n\nİkincisi metin yazarlığı içgüdüsüdür: belirli bir kitle için belirli bir hedefe hizmet eden başlık, harekete geçirici mesaj ya da e-posta konu satırı yazma becerisi. Bu yaratıcı yetenek meselesi değildir — disiplin meselesidir. Kısa, spesifik, eyleme yönelik metin neredeyse her ölçülebilir bağlamda uzun, zekice metni geride bırakır ve nedenini anlamak bir yerleşim adayının gösterebileceği bir beceridir.\n\nÜçüncüsü kanal stratejisidir: kitlenin nerede olduğuna ve iletişim hedefine hangi formatın hizmet ettiğine göre hangi platformun ne zaman kullanılacağını anlamak. Dördüncüsü uyumluluk farkındalığıdır: pazarlama iletişimlerinde GDPR'ın ne anlama geldiğini, etkileyici açıklama kurallarını ve reklamcılıkta ne iddia edip edemeyeceğinin temel kurallarını anlamak. Bu dört beceri alanını gösteren öğrenciler kişisel sosyal medya geçmişlerinden bağımsız olarak öne çıkıyor.`,
      },
      {
        heading: 'Sıfırdan güvenilir başvuruya gitmek',
        body: `Deneyimsizden güvenilir dijital pazarlama başvurusuna giden en etkili yolun dört adımı vardır ve hiçbiri başlamak için bir yerleşim gerektirmiyor.\n\nBirinci adım Google'ın Dijital Pazarlama ve E-ticaret Sertifikası'nı Coursera'da tamamlamaktır. Denetim için ücretsizdir ve yaklaşık kırk saat sürüyor. SEO, ücretli reklamlar, e-posta pazarlaması, analitik ve sosyal medya stratejisini temel düzeyde kapsıyor. Tamamlama belgesi, başvurunun referans verebileceği güvenilir üçüncü taraf bir kimlik bilgisidir.\n\nİkinci adım uygulamalı pazarlama düşüncesinin somut bir örneğini oluşturmaktır. Canlı bir kampanya olmak zorunda değil. Belgelenmiş bir analiz olabilir: gerçek bir marka seç, iki ya da üç kanal üzerindeki dijital varlığını incele, iyi yaptıkları bir şeyi, iyileştirebilecekleri bir şeyi ve iyileşmenin işe yarayıp yaramadığını nasıl ölçeceğini belirle. Tek sayfalık bir belge olarak yazıldığında bu analiz stratejik düşünceyi gösterir ve bir yerleşim seçicisiyle paylaşılabilecek bir şeydir.\n\nÜçüncü adım Eduentry Dijital Pazarlama değerlendirmesini tamamlamaktır. Raporun her aşama için 0–100 arası bir puan verir; böylece sırada pazarlama bilgisini mi, sayıları mı yoksa iş yeri becerilerini mi çalışman gerektiğini görürsün.\n\nDördüncü adım dijital pazarlama ajanslarına ve şirket içi pazarlama ekiplerine hedefli ulaşımdır. Google sertifikana ve kendi hazırladığın marka analizine atıfta bulunan kısa bir e-posta, önceki profesyonel deneyimi olmayan bir öğrenciden güvenilir bir başvurudur.`,
      },
      {
        heading: 'Eduentry sonucunu hazırlıkta nasıl kullanırsın?',
        body: `Eduentry Dijital Pazarlama değerlendirmesi SEO akıl yürütmesi, analitik yorumlama, kampanya planlaması, içerik stratejisi, ücretli medya mantığı ve uyumluluk konularını kapsar. Her aşama için 0–100 arası bir puan alırsın. Bu, kendi testimizin sonucudur; diğer öğrencilerle bir sıralama değildir.\n\nSonucu hazırlanmak için kullan. Bir konuda zorlandıysan üzerine çalış ve ne yaptığını anlat: "Kampanya metrikleri başta zor geldi, bu yüzden okul kulübümüzün hesabı için basit bir tablo hazırladım." Bu, bir puandan daha iyi bir cümledir.\n\nKendi hazırladığın marka analizi ve Google tamamlama belgen, önceki iş deneyimi olmayan bir öğrenci için güvenilir bir başvuru paketidir. İkisi birlikte, pazarlamaya yönelik genel coşku yerine spesifik, kasıtlı bir hazırlık yaptığını gösteriyor.\n\nSon adım takiptir. Çoğu öğrenci tek başvuru gönderip bekler. On başvuru gönder, bir hafta sonra bir kez takip et ve aldığın geri bildirime göre yaklaşımını uyarla. Okul çağında dijital pazarlama yerleşimleri için piyasa doymuş değil — kanıtlanmış analitik yeteneğin, net bir ilginin ve doğrudan, spesifik ulaşımın kombinasyonu olması gerekenden daha nadir ve seçiciler buna yanıt veriyor.`,
      },
    ],
    cta: { label: 'Dijital Pazarlama değerlendirmesini başlat →', href: '/apply' },
  },
]

export const INSIGHT_SLUGS_TR = INSIGHT_POSTS_TR.map(p => p.slug)
