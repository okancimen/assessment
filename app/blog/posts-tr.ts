import type { BlogPostMeta } from './posts'
import { mathRit, readingRit } from '../../lib/nwea-rit-data'

export const BLOG_POSTS_TR: BlogPostMeta[] = [
  {
    slug: 'cocuklarda-sinav-kaygisi-guclu-yonler',
    contentSlug: 'test-anxiety-in-children-strengths',
    title: 'Çocuklarda Sınav Kaygısı: Güçlü Yönlerle Baş Etmenin Yolu',
    shortTitle: 'Çocuklarda Sınav Kaygısı: Güçlü Yönlerle Baş Etme',
    description: 'Sınav kaygısı çalışarak değil, yönetilerek aşılır. Belirtileri, nedenlerini ve beş karakter gücünün kaygıyı nasıl azalttığını ve uygulanabilir yöntemleri öğrenin.',
    tldr: 'Çocuğunuz sınav öncesi donuyor, erteliyor veya çöküyorsa çözüm nadiren "daha çok çalış"tır. Sınav kaygısı çalışarak değil yönetilerek aşılır — ve en etkili araç çocuğunuzun zaten sahip olduğu karakter güçleridir. Bu rehber belirtileri, nedenleri ve beş gücün — azim, cesaret, umut, canlılık ve sosyal zeka — kaygıyı nasıl çözdüğünü evde uygulanabilir yöntemlerle anlatır. Eduentry\'nin ücretsiz kişilik testi 24 karakter gücünü dakikalar içinde belirler.',
    date: '2026-10-14',
    dateModified: '2026-10-14',
    readTime: '8 dk okuma',
    tags: ['Sınav Kaygısı', 'Karakter Güçleri', 'Veli Rehberi', 'Çocuk Gelişimi', 'Kişilik Testi', 'İyi Oluş'],
    faqs: [
      {
        q: 'Çocuklarda sınav kaygısının belirtileri nelerdir?',
        a: 'Sınav kaygısı kendini üç biçimde gösterir: fiziksel (uyku sorunu, mide ağrısı, baş ağrısı, sınav öncesi kalp çarpıntısı), davranışsal (erteleme, kaçınma, konuyu bildiği halde sınavda donma) ve duygusal (sinirlilik, ağlama, "yapamayacağım" söylemi). Bir miktar heyecan normaldir ve hatta faydalıdır; performansı veya iyi oluşu sürekli engellediğinde kaygıya dönüşür.',
      },
      {
        q: 'Çocuğumun sınav kaygısını yenmesine nasıl yardımcı olabilirim?',
        a: 'Hazırlığın ötesinde en kalıcı destek, çocuğunuzun sahip olduğu karakter güçleri üzerine inşa etmektir: öz denetim (sakinleşme rutinleri), azim (kaçınmak yerine başlamak), cesaret (sınavla yüzleşmek), umut (felaket senaryolarını çürütmek) ve sosyal zeka (yalnızlaşmak yerine destek istemek). Belirli bir gücü somut bir alışkanlıkla eşleştirmek — sınav öncesi nefes ritüeli, "15 dakikalık başlangıçlar", "bir sınav tüm geleceğimi belirlemez" diye yeniden çerçeveleme — "sakin ol" demekten çok daha etkilidir.',
      },
      {
        q: 'Sınav kaygısı ile hazırlıksızlık aynı şey midir?',
        a: 'Her zaman değil. Bazı çocuklar iyi hazırlandıkları halde donar — bu kaygıdır. Bazıları ise aslında yeterince hazırlanmadığı için "kaygılı" hisseder; burada çözüm duygusal baş etme değil, çalışma düzenidir. İkisini ayırt etmek önemlidir: gerçek hazırlık kaygıyı azaltır, ancak hazır olduğu halde paniklemeyi sürdüren bir çocuk için güçlü yönler ve baş etme stratejileri asıl araçtır.',
      },
      {
        q: 'Hangi karakter güçleri sınav kaygısına en çok yardımcı olur?',
        a: 'Beş tanesi özellikle işe yarar: öz denetim (fiziksel paniği yönetmek), azim (kaçınma ve ertelemeyi kırmak), cesaret (korkulan sınavla yüzleşmek), umut (felaketleştiren düşünceleri yeniden çerçevelemek), canlılık ve sosyal zeka (fiziksel toparlanma ve destek arama). Çocuğun hepsine sahip olması gerekmez — zaten sahip olduğu bir-iki güce yaslanmak bile güvenilir biçimde yardımcı olur.',
      },
      {
        q: 'Çocuğumun sınav kaygısı için ne zaman uzman desteği almalıyım?',
        a: 'Kaygı şiddetliyse, haftalar veya dönemler boyunca sürüyorsa, uykuya/iştaha yansıyorsa, okul reddine yol açıyorsa ya da çocuğunuz umutsuzluk dile getiriyorsa bir hekime, okul rehber öğretmenine veya çocuk psikoloğuna başvurun. Bu rehberdeki stratejiler günlük sınav heyecanını destekler; kaygı günlük yaşamı etkilediğinde profesyonel desteğin yerini tutmaz.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun yaslanabileceği güçlü yönleri keşfedin',
      body: '6–20 yaş için VIA temelli ücretsiz kişilik testi. Çocuğunuzun karakter güçlerini — stres ve zorluklarla baş etmeye en çok yardımcı olanlar dahil — yaklaşık 5 dakikada belirler. Hesap gerekmez.',
      label: 'Ücretsiz kişilik testini başlat',
      href: '/tr/kisilik-degerlendirmesi',
    },
  },
  {
    slug: 'erken-yas-staj-cocuk-gelisimi-kariyer',
    contentSlug: 'early-internship-child-development-career',
    title: 'Erken Yaşta Stajın Önemi: Çocuk Gelişimi, Olgunluk ve Biriken Kariyer Avantajı',
    shortTitle: 'Erken Yaşta Staj: Gelişim ve Kariyer Faydaları',
    description:
      '14–16 yaşında iş deneyimi neden önemli? Nörobilim, üniversite kabul verileri ve iş gücü araştırmaları, erken stajın farkının zamanla büyüdüğünü gösteriyor.',
    tldr: 'NACE\'nin 2023 anketine göre işverenlerin yüzde 83\'ü yeni mezun işe alımında staj deneyimini \'önemli\' veya \'çok önemli\' olarak değerlendiriyor; staj yapan öğrenciler mezuniyet öncesinde iş teklifi almada akranlarına göre yüzde 70 daha yüksek bir oran yakalıyor (NACE, 2020). Gelişim araştırmaları ilk yapılandırılmış profesyonel yerleştirme için 14–16 yaşını en uygun dönem olarak gösteriyor.',

    date: '2026-06-29',
    dateModified: '2026-06-29',
    readTime: '10 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'Çocuk Gelişimi', 'Üniversite Kabulü', 'İş Deneyimi'],
    faqs: [
      {
        q: 'Staj için en uygun yaş nedir?',
        a: 'Gelişim araştırmaları, ilk yapılandırılmış profesyonel yerleştirme için 14–16 yaşını optimal pencere olarak tutarlı biçimde belirliyor. Bu yaşta başlamak öğrencilere deneyimi sindirme, üzerine inşa etme ve üniversite başvurusuna gelişmiş bir profesyonel anlatıyla ulaşma zamanı tanıyor. 17 veya 18 yaşında ilk staj hâlâ değerlidir — ancak başvuru süreçleri kapanmadan önce kazanımı birleştirme zamanı daha azdır.',
      },
      {
        q: 'Stajlar çocuk gelişimine nasıl katkı sağlar?',
        a: 'Lise dönemindeki yapılandırılmış iş deneyimi yürütücü işlev becerilerini (planlama, dürtü kontrolü, hedef belirleme), sosyal olgunluğu (profesyonel iletişim, hiyerarşiyi yönetme, çatışma çözümü) ve öz yeterliliği (kendi yeteneklerine olan inancı) geliştirir. Bunlar sınıf ortamında etkili biçimde kazandırılamaz — gerçek sonuçları olan gerçek bir profesyonel ortamın üretken zorluklarını gerektirir.',
      },
      {
        q: 'Stajlar gerçekten üniversite kabul şansını artırıyor mu?',
        a: 'Evet. Russell Group üniversiteleri rekabetçi programlar için kabul kılavuzlarında iş deneyimine açıkça atıfta bulunuyor. Tıp, hukuk ve teknoloji programları ilgili yerleştirme deneyimini neredeyse zorunlu sayıyor. Gerçek iş deneyimi olan bir öğrencinin yazdığı kişisel beyan; soyut iddialar yerine spesifik gözlemler ve yansımalar — yani kanıt — içeriyor. Kabul görevlileri bunu fark etmek ve ödüllendirmek üzere eğitiliyor.',
      },
      {
        q: 'Erken staj deneyimi iş arama sonuçlarını nasıl etkiliyor?',
        a: 'Önemli ölçüde. NACE\'nin 2023 araştırması işverenlerin %83\'ünün yeni mezunları işe alırken staj deneyimini önemli bulduğunu ortaya koydu. Staj deneyimi olan öğrenciler mezuniyetten önce iş teklifi alma oranında %70 daha yüksek performans gösteriyor (NACE, 2020). Avantaj, profesyonel deneyim edinmeye erken başlayan öğrencilerde en büyüktür — ağları, referansları ve sicilleri son yıla kadar bekleyen akranlarından daha gelişmiştir.',
      },
    ],
    cta: {
      heading: 'Öğrenciniz ilk staja hazır mı?',
      body: '14 yaş üstü lise öğrencileri için ücretsiz uyarlanabilir değerlendirme. Yetenek, alan bilgisi ve iş yeri becerileri açısından hazırlık düzeyini keşfet — kişiselleştirilmiş yapay zeka raporu ile.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'lise-staji-faydalari-universite',
    contentSlug: 'high-school-internship-benefits-university',
    title: 'Lise Stajlarının Önemi: Kişilik, Hazırlık ve Üniversite Kabulü',
    shortTitle: 'Lise Stajının Faydaları ve Üniversiteye Etkisi',
    description:
      'Lise stajları üzerine kanıta dayalı bir inceleme: 14–18 yaşta iş deneyimi öz yeterlilik, dayanıklılık ve mesleki kimlik kazandırır, başvuruları güçlendirir.',
    tldr: 'Russell Group üniversiteleri, tıp, hukuk ve teknoloji gibi rekabetçi bölümler için kabul rehberlerinde iş deneyimini açıkça belirtiyor. Araştırmalar iş deneyiminin dört temel alanda katkı sağladığını ortaya koyuyor: öz yeterlilik, dayanıklılık, profesyonel iletişim ve kariyer netliği.',

    date: '2026-06-25',
    dateModified: '2026-06-27',
    readTime: '9 dk okuma',
    tags: ['Staj', 'Üniversite Kabulü', 'Kariyer Gelişimi', 'Lise', 'İş Deneyimi'],
    faqs: [
      {
        q: 'Lise stajları gerçekten üniversite kabulüne yardımcı oluyor mu?',
        a: 'Evet. Russell Group üniversiteleri rekabetçi programlar için kabul kılavuzlarında iş deneyimine açıkça atıfta bulunuyor. Tıp, hukuk ve teknoloji programları bunu neredeyse zorunlu sayıyor. Kabul ekipleri, akademik olarak eşit adaylar arasında ayrım yapmak için iş deneyimini kullanıyor — kişisel beyanında spesifik profesyonel deneyim aktarabilen öğrenciler, aktaramayanlar karşısında yapısal bir avantaja sahip.',
      },
      {
        q: 'Bir lise stajı hangi kişilik özelliklerini geliştiriyor?',
        a: 'Araştırmalar tutarlı biçimde dört alana işaret ediyor: öz yeterlilik (gerçek ustalık deneyimleriyle inşa edilen, kendi yeteneğine olan inanç), dayanıklılık (öngörülemeyen bir iş yerinin üretken zorluğuyla kazanılan), profesyonel iletişim (e-posta yazma, çalışmaları sunma, hiyerarşiyi yönetme) ve kariyer netliği (bir alanın kendine uygun olup olmadığını doğrudan deneyimle bilmek — 19 yaşındaki maliyetli bir yön değişikliği riskini azaltmak).',
      },
      {
        q: 'Öğrenci ilk stajını hangi yaşta yapmalı?',
        a: 'Gelişim araştırmaları, ilk yapılandırılmış yerleştirme için 14–16 yaşını optimal pencere olarak işaret ediyor. Bu, öğrencilere deneyimi sindirme, ilgili bilgiyi derinleştirme ve muhtemelen farklı bir alanda ikinci bir yerleştirme tamamlama zamanı tanıyor — UCAS başvurusuna gelişmiş bir profesyonel anlatıyla ulaşmak için. 17 veya 18 yaşında başlamak hâlâ değerlidir; ancak birleşim etkisini kazanmak için daha az zaman kalır.',
      },
      {
        q: 'İş deneyimi bir üniversite kişisel beyanını nasıl güçlendirir?',
        a: 'Gerçek iş deneyimi olan bir öğrencinin yazdığı kişisel beyan; spesifik gözlemler, katkılar ve yansımalar içerir — iddia değil, kanıt. Kabul görevlileri, bir kariyer\'in nasıl olacağını umduklarını anlatan bir öğrenci ile gözlemlediği ve öğrendiğini anlatan bir öğrenci arasındaki farkı ayırt etmek üzere eğitilmiştir. Rekabetçi programlarda bu ayrım belirleyicidir.',
      },
      {
        q: 'Lise stajı kişisel beyana nasıl yansıtılır?',
        a: 'En etkili yapı şu üç unsuru kapsar: (1) Stajın bağlamı — nerede, ne kadar süre, hangi alan; (2) Spesifik bir gözlem veya öğrenme anı — soyut değil, somut; (3) Bu deneyimin başvurulan programla nasıl bağlandığı. Örnek: "X firmasında bir hafta boyunca [alanda] çalışırken [spesifik gözlem]i fark ettim. Bu beni [konuyu] daha derinden anlamak istemeye yöneltti." Üç cümle yeterli — özlülük, genel anlatıdan her zaman daha güçlü.',
      },
    ],
    cta: {
      heading: 'Öğrenciniz staja hazır mı?',
      body: '14 yaş üstü lise öğrencileri için ücretsiz uyarlanabilir değerlendirme. Yetenek, alan bilgisi ve iş yeri becerileri genelinde kişiselleştirilmiş hazırlık raporu al.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'is-deneyimi-lise-ingiltere',
    contentSlug: 'business-work-experience-high-school-uk',
    title: 'Lisede İş Dünyası Deneyimi: Nedir, Nasıl Bulunur ve Neden Önemlidir',
    shortTitle: 'Lisede İş Dünyası Deneyimi: Nasıl Bulunur?',
    description:
      'İngiltere\'de lise öğrencileri için iş deneyimi: neleri kapsar, yer nerede bulunur, nasıl alınır ve doğrulanmış bir puan başvuruyu nasıl güçlendirir.',
    tldr: 'İngiltere\'de lise öğrencileri için iş deneyimi genellikle bir ila iki haftalık yerleştirme veya yapılandırılmış bir işveren programı şeklinde gerçekleşir. Büyük işveren programlarının çoğu Year 10 (14–15 yaş) öğrencilerini kabul etmeye başlar. Barclays, Goldman Sachs, KPMG ve Deloitte gibi FTSE 100 şirketleri, başvuru penceresi Eylül–Kasım\'da açılan Year 12 Spring Insight programları düzenliyor.',

    date: '2026-06-30',
    dateModified: '2026-06-30',
    readTime: '10 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi', 'İş Dünyası'],
    faqs: [
      {
        q: 'Birleşik Krallık\'ta iş dünyası deneyimi için yaş sınırı nedir?',
        a: 'Birleşik Krallık\'ta genel çocuk istihdam kurallarının ötesinde asgari bir yaş sınırı yoktur. Formal iş dünyası deneyimi programlarının çoğu, 10. Sınıf öğrencilerinden (14–15 yaş) itibaren başvuru kabul ediyor. Birçok FTSE 100 şirketi, özellikle 12. ve 13. Sınıf öğrencileri için Spring Insight ve Summer iş deneyimi şemaları düzenliyor. 14–15 yaşında başlamak, UCAS başvurunuzdan önce deneyimi yansıtma ve üzerine inşa etme zamanı tanıyor.',
      },
      {
        q: 'Bir iş dünyası deneyimi yerleştirmesinde ne yapıyorsunuz?',
        a: 'Kuruluşa ve role bağlı olarak değişir, ancak genellikle şunları içerir: farklı fonksiyonlardaki ekip üyelerini gölgeleme, ekip toplantılarına katılıp not alma, tanımlanmış bir proje veya analiz görevi tamamlama, bulgularını bir yöneticiye ya da ekibe sunma ve işletmenin nasıl çalıştığı hakkında sorular sorma. En değerli yerleştirmeler, sizi gerçek bir teslimatlı yapılandırılmış bir görevle karşılayan yerleştirmelerdir — sadece gözlem değil.',
      },
      {
        q: 'İş dünyası deneyimi almak için işletme A-level\'ına ihtiyaç var mı?',
        a: 'Hayır. Çoğu kuruluş, belirli nitelikler yerine merak, ticari farkındalık ve iletişim becerilerine değer veriyor. Başarılı iş yerleştirmeleri tamamlayan birçok öğrenci, GCSE veya A-level düzeyinde açıkça "işletme" olmayan dersler alıyor — tarih, matematik ve İngilizce yaygın örnekler. Önemli olan, profesyonel biçimde ilgi gösterme ve kuruluşların nasıl çalıştığına dair gerçek merak.',
      },
      {
        q: 'Öğrenci olarak iş dünyası deneyimi nasıl bulunur?',
        a: 'Dört ana kanal: Yerel işletmelere doğrudan başvurular (özellikle KOBİ\'ler için etkili, öğrencileri gayri resmi olarak sıklıkla kabul ediyorlar), büyük kuruluşların yapılandırılmış programları (Barclays, KPMG, Deloitte ve benzerleri özel şemalar düzenliyor — tarihler genellikle 3–6 ay önceden duyuruluyor), okul kariyer danışmanı yönlendirmeleri (birçok okulun öğrencilerin yeterince kullanmadığı işveren ilişkileri var) ve Springpod, Bright Network ve Virtual Work Experience gibi platformlar.',
      },
      {
        q: 'İş dünyası deneyimi üniversite başvurularına nasıl yardımcı olur?',
        a: 'Üç şekilde: kişisel beyanınıza iş dünyasına duyduğunuz ilgiye dair soyut iddialar yerine spesifik, kanıt temelli içerik katıyor; bir profesyonel ortamda çalışabilme kapasitesi olan ticari olgunluk gösteriyor ki bu, rekabetçi işletme, ekonomi, hukuk ve finans programları için kabul ekiplerinin değer verdiği bir nitelik; ve üç yıllık bir programa bağlanmadan önce iş dünyası ortamının size uyup uymadığını doğrudan deneyimleyerek yanlış ders seçme riskinizi azaltıyor.',
      },
    ],
    cta: {
      heading: 'İş dünyasına hazırlığını kanıtlamaya hazır mısın?',
      body: '14 yaş üstü öğrenciler için ücretsiz 34 soruluk uyarlanabilir değerlendirme. Kişiselleştirilmiş hazırlık raporu al — ve her başvuruda somut bir şey sun.',
      label: 'Ücretsiz başvur — İş Dünyası alanı',
      href: '/business',
    },
  },
  {
    slug: 'universiteden-once-teknoloji-staji',
    contentSlug: 'how-to-get-tech-internship-before-university',
    title: 'Üniversite Öncesi Teknoloji Stajı Nasıl Bulunur: İngiliz Öğrencileri için Kapsamlı Rehber',
    shortTitle: 'Üniversite Öncesi Teknoloji Stajı Nasıl Bulunur',
    description:
      'Üniversiteden önce teknoloji stajı bulma rehberi: nerede aranır, portföy olmadan nasıl başvurulur ve kısa listeye girmek için neler yapılır.',
    tldr: '14–18 yaş arası İngiliz öğrenciler, Google, Microsoft, Amazon, IBM, BT, Sky ve BBC Technology\'nin resmi programlarının yanı sıra KPMG, Deloitte, PwC ve EY\'nin teknoloji şemalarından yararlanabiliyor. Küçük teknoloji şirketleri genellikle büyük kurumsal firmalara kıyasla daha fazla pratik sorumluluk ve geniş kapsam sunuyor.',

    date: '2026-06-30',
    dateModified: '2026-07-03',
    readTime: '11 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi'],
    faqs: [
      {
        q: 'Okuldayken teknoloji stajı almak için kodlama bilmem gerekiyor mu?',
        a: 'Hayır — ancak hesaplamalı düşünceyi anlamak yardımcı olur. Teknoloji sektörü geniş bir rol yelpazesini kapsıyor: sadece yazılım geliştirme değil, UX tasarımı, siber güvenlik, BT desteği, ürün yönetimi, veri analizi ve QA testi de dahil. Bu rollerin birçoğu, programlama akıcılığından çok problem çözme ve mantıksal akıl yürütmeye değer veriyor.',
      },
      {
        q: 'Teknoloji stajı için hangi yıl başvurmalıyım?',
        a: 'Rekabetçi teknoloji şemaları için başvurular genellikle Eylül–Kasım arasında sonraki yaz için açılıyor. 10. Sınıf öğrencileri (14–15 yaş) birçok açık iş deneyimi programına uygun; 12. Sınıf öğrencileri (16–17 yaş) büyük teknoloji şirketlerindeki resmi Spring Insight haftalarına ve Summer staj programlarına erişebiliyor. Ne kadar erken başlarsanız o kadar çok seçeneğiniz olur.',
      },
      {
        q: 'İngiltere\'de okul öğrencilerine staj teklif eden teknoloji şirketleri hangileri?',
        a: 'Resmi şemaları olan büyük kuruluşlar: Google, Microsoft, Amazon, IBM, BT Group, Sky ve BBC\'nin teknoloji bölümü. KPMG, Deloitte, PwC ve EY\'nin hepsinde teknolojiye özel öğrenci programları var. Bu tanınmış isimler dışında binlerce İngiliz teknoloji scale-up\'ı ve KOBİ\'si öğrenci stajyeri alıyor — genellikle büyük şirketlerden daha fazla uygulamalı sorumlulukla.',
      },
      {
        q: 'Değerlendirme puanı teknoloji stajı başvurusuna nasıl yardımcı olur?',
        a: 'Güvenilir bir üçüncü taraf değerlendirme puanı, deneyim paradoksunu çözüyor — deneyim kazanmak için deneyime ihtiyaç var, ancak deneyim kazanmak için bir fırsata ihtiyaç var. Bir Eduentry hazırlık raporu, işverenlere sizi tanımadan önce hesaplamalı düşüncenizi, problem çözme yeteneğinizi ve alan bilginizi doğrulanmış biçimde kanıtlıyor. GitHub portföyünün yokluğunu, kuruluşların kullanabileceği ölçülmüş yetenek verileriyle değiştiriyor.',
      },
      {
        q: 'Teknoloji stajından en iyi şekilde yararlanmak için ne yapmalıyım?',
        a: 'Dört şey: gölgelediğiniz her kişi için spesifik sorular hazırlayın (insanlar meraklı, pasif olmayan stajyerleri hatırlıyor); ilk gün tanımlanmış bir teslimat isteyin; geri bildirimi aktif olarak arayın, yalnızca sonunda değil; ve öğrendiklerinizi giderken belgeleyin. En güçlü referans ve en iyi kişisel beyan malzemesiyle ayrılan öğrenciler neredeyse her zaman yerleştirmeye performans olarak yaklaşanlardır.',
      },
    ],
    cta: {
      heading: 'Teknoloji stajı için başvurmaya hazır mısın?',
      body: 'Ücretsiz 34 soruluk uyarlanabilir değerlendirme. Teknoloji hazırlık raporu al ve her başvuruda somut bir şey sun.',
      label: 'Ücretsiz başvur — Teknoloji alanı',
      href: '/tech',
    },
  },
  {
    slug: 'en-iyi-okul-hayat-okuludur',
    title: 'En İyi Okul, Hayat Okuludur: Erken Yaşta İş Deneyiminin Çocuk Gelişimine Katkısı',
    shortTitle: 'En İyi Okul Hayat Okuludur: Erken İş Deneyimi',
    description:
      'Warren Buffett\'tan Sakıp Sabancı\'ya, Alman mesleki eğitiminden Montessori\'ye: en kalıcı dersler neden sınıf dışında, gerçek sorumluluklarla öğrenilir?',
    tldr: 'Okul başarısının iş hayatına geçişte en güçlü köprüyü oluşturan deneyimler staj, proje çalışması ve mesleki iletişim becerileri olarak öne çıkıyor. Araştırmalar, gerçek iş ortamında elde edilen becerilerin sınıf eğitiminin sağlayamadığı öz yeterliliği ve uyum yeteneğini geliştirdiğini gösteriyor.',

    date: '2026-07-08',
    dateModified: '2026-07-08',
    readTime: '15 dk okuma',
    tags: ['Çocuk Gelişimi', 'İş Deneyimi', 'Eğitim', 'Kariyer Gelişimi', 'Girişimcilik'],
    faqs: [
      {
        q: '"Hayat okulu" derken ne kastedilmektedir?',
        a: 'Hayat okulu, resmi eğitime karşı bir duruş değil; okulun veremediği derslerin — belirsizlikle baş etmek, gerçek sorumluluklar üstlenmek, para ile emeği ilişkilendirmek — ancak doğrudan deneyimle öğrenilebildiği gerçeğinin kabulüdür. Çocuklar sınıfın dışında, gerçek sonuçları olan sorumluluklarla karşılaştıklarında çok boyutlu bir olgunluğa erişiyorlar.',
      },
      {
        q: 'Erken yaşta iş deneyimi çocuk gelişimine nasıl katkı sağlar?',
        a: 'Araştırmalar beş temel alana işaret ediyor: sonuç-sorumluluk ilişkisini içselleştirme, para ile emeği ilişkilendirme, reddedilme ve belirsizlikle başa çıkma becerisi, sosyal zeka ve iletişim becerileri, öz-yeterlilik. Minnesota Üniversitesi\'nden Jeylan Mortimer\'ın boylamsal çalışması, haftada 15–20 saati aşmayan ölçülü düzeyde çalışma deneyiminin öz-yeterlilik, zaman yönetimi ve iş etiğini güçlendirdiğini ortaya koyuyor.',
      },
      {
        q: 'Bu düşünce çocuk işçiliğini savunmak mı demek?',
        a: 'Kesinlikle hayır. Burada savunulan, çocukların temel eğitim hakkından mahrum bırakılması ya da ağır ve tehlikeli işlerde çalıştırılması değildir. Bahsedilen, ailenin, okulun ve toplumun gözetiminde, çocuğun yaşına uygun, güvenli, gönüllü ve öğretici sorumluluklarla erken tanışmasıdır. Warren Buffett\'ın gazete dağıtması ile madende çalıştırılan bir çocuğun durumu arasında hiçbir ortak nokta yoktur.',
      },
      {
        q: 'Hangi yaştan itibaren iş deneyimine başlanabilir?',
        a: 'Altı yaşındaki bir çocuğa evde küçük sorumluluklar (bitkileri sulamak, küçük bir "dükkan" oyunuyla para saymayı öğrenmek) verilebilir. On iki–on üç yaşındaki bir çocuk komşu çocuklarına bakıcılık yapabilir ya da aile işletmesinde basit bir görev üstlenebilir. On beş yaşından itibaren ise yasal çerçeveye uygun şekilde gerçek bir yarı zamanlı deneyim düşünülebilir. Önemli olan kademeliliktir.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun güçlü yönlerini keşfedin',
      body: '6–17 yaş arası çocuklar için ücretsiz uyarlanabilir değerlendirme. Uluslararası kıyaslamalı standartlaştırılmış puan ve konu bazlı detaylı rapor.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'siber-guvenlik-staji-nasil-bulunur',
    title: 'Siber Güvenlik Stajı Nasıl Bulunur: Kodlama Bilmeden Lise Öğrencisi Rehberi 2026',
    shortTitle: 'Siber Güvenlik Stajı Nasıl Bulunur 2026',
    description:
      'Kodlama bilmeden siber güvenlik stajı bulunur mu? Evet. Lise öğrencisi kabul eden firmalar, başvuru dönemleri, gerekli beceriler ve stajın üniversite başvurusuna katkısı.',
    tldr: 'Türkiye\'de lise öğrencileri için siber güvenlik stajı sunan başlıca kurumlar arasında Türk Telekom, BTK (Bilgi Teknolojileri ve İletişim Kurumu), büyük bankalar ve özel güvenlik şirketleri yer alıyor. Başvurular genellikle Ocak–Nisan döneminde yapılır; stajlar yaz aylarında başlar.',

    date: '2026-07-09',
    dateModified: '2026-11-16',
    readTime: '11 dk okuma',
    tags: ['Siber Güvenlik', 'Staj', 'Kariyer Gelişimi', 'Teknoloji', 'İş Deneyimi'],
    faqs: [
      {
        q: 'Siber güvenlik stajı için kodlama bilmek şart mı?',
        a: 'Hayır. Siber güvenlik, yazılım geliştirmenin çok ötesine geçen geniş bir alandır. SOC analizi, tehdit istihbaratı, uyumluluk denetimi, güvenlik farkındalığı eğitimi ve teknik yazarlık gibi roller programlama akıcılığından çok analitik düşünce, dikkat ve iletişim becerisi gerektiriyor. Temel ağ kavramları (IP, DNS, HTTP nasıl çalışır) ve siber tehditlerin genel mantığını bilmek, çoğu lise düzeyi staj başvurusu için yeterli bir başlangıç noktası.',
      },
      {
        q: 'Lise öğrencisi olarak siber güvenlik stajı nasıl bulunur?',
        a: 'Dört kanal işe yarıyor: GCHQ ve NCSC\'nin genç yeteneklere yönelik açık programları (yılda birkaç kez duyuruluyor), büyük danışmanlık firmalarının teknoloji şemaları (KPMG, Deloitte, PwC, BT Group), yerel KOBİ ve siber güvenlik start-up\'larına doğrudan başvuru — bu firmalar resmi programı olan büyük şirketlerden genellikle daha esnek, ve CyberFirst, Cyber Discovery gibi İngiltere hükümeti destekli programlar (bunlar hem ağ kurmak hem de staj kapısı açmak için çok değerli).',
      },
      {
        q: 'Siber güvenlik stajında neler yapılır?',
        a: 'Role göre değişir, ancak lise düzeyi yerleştirmelerde yaygın görevler şunlar: güvenlik ekibini gözlemleme ve toplantılara katılma, düşük riskli log ve alarm analizine yardım etme, kimlik avı simülasyonlarını veya güvenlik farkındalığı materyallerini hazırlama, yamaların, açıkların veya standart ihlallerin araştırılması ve raporlanması, CTF (Capture the Flag) etkinliklerine ekiple katılma. Gerçek saldırı sistemlerine erişim verilmez, ama gerçek analistlerin nasıl düşündüğünü yakından görürsünüz.',
      },
      {
        q: 'Siber güvenlik stajı üniversite başvurusunu nasıl güçlendirir?',
        a: 'Bilgisayar bilimi, siber güvenlik, yazılım mühendisliği ve veri bilimi programlarına başvuruda kişisel beyandaki en büyük ayrıştırıcılardan biri spesifik teknik deneyimdir. Güvenlik operasyon merkezinde geçirilen bir haftayı, gerçek bir tehdit istihbaratı raporunu veya katıldığınız bir CTF\'i anlatabilmek, soyut "siber güvenliğe ilgi duyuyorum" ifadelerinden kategorik olarak daha güçlü. Imperial, UCL ve Edinburgh gibi üniversitelerin bilgisayar bilimi bölümleri başvuru kılavuzlarında iş deneyimini açıkça öne çıkarıyor.',
      },
      {
        q: 'Lise öğrencisine uygun siber güvenlik sertifikaları var mı?',
        a: 'Evet. CompTIA Security+ teorik olarak herkes tarafından alınabilir ve sektörde tanınan bir temel giriş noktasıdır. Daha da erişilebilir seçenekler: Google Cybersecurity Certificate (Coursera\'da ücretsiz denetlenebilir), TryHackMe ve Hack The Box platformlarının ücretsiz öğrenme yolları, ve NCSC\'nin CyberFirst programı. Bu sertifikalar stajın yerini tutmaz, ama başvuru öncesi güvenilirlik inşa etmeye yardımcı olur ve staj görüşmelerinde konuşabileceğiniz somut bir şey sağlar.',
      },
    ],
    cta: {
      heading: 'Teknoloji alanında staja hazır mısın?',
      body: 'Siber güvenlik dahil tüm teknoloji rollerini kapsayan ücretsiz uyarlanabilir değerlendirme. Kişiselleştirilmiş hazırlık raporu al ve her başvuruda somut bir şey sun.',
      label: 'Ücretsiz başvur — Teknoloji alanı',
      href: '/tech',
    },
  },
  {
    slug: 'a-level-programlari-nedir',
    title: 'A Level Programları Nedir? GCSE Farkı, Ders Seçimi ve Türk Öğrenciler İçin Rehber',
    shortTitle: 'A Level Nedir? GCSE, Üniversite ve Türkiye Denkliği',
    description:
      'A Level nedir, hangi programlar var? İngiltere\'de 16–18 yaş için üniversite hazırlık programı: GCSE farkı, ders seçimi, puan sistemi ve Türkiye YÖK denkliği.',
    tldr: 'A-Level, İngiltere\'de 16–18 yaş arası öğrencilerin üniversite öncesinde aldığı iki yıllık bir yeterlilik programıdır. Öğrenciler tipik olarak 3 veya 4 ders seçer; her ders bağımsız sınav ve değerlendirmelerle belirlenir. Önde gelen sınav kurulları Cambridge, Edexcel ve OCR\'dır.',

    date: '2026-07-20',
    dateModified: '2026-10-20',
    readTime: '10 dk okuma',
    tags: ['A Level', 'İngiltere Eğitim Sistemi', 'Üniversite Kabulü', 'Kariyer Gelişimi', 'İş Deneyimi', 'A Level Programları'],
    faqs: [
      {
        q: 'A Level ne zaman alınır ve kaç ders seçilmeli?',
        a: 'A Level\'lar genellikle İngiltere\'de 16–18 yaş arası, yani 12. ve 13. Sınıf düzeyinde alınır. Öğrencilerin büyük çoğunluğu üç A Level seçer; bazıları dördüncü dersi de ekler ancak bu zorunlu değildir. Dersler Eylül\'de başlar, iki yıl sürer ve Mayıs–Haziran\'da yapılan sınavlarla tamamlanır.',
      },
      {
        q: 'A Level ile GCSE arasındaki fark nedir?',
        a: 'GCSE\'ler (14–16 yaş) geniş tabanlı bir müfredatı kapsar ve çoğu öğrenci 8–10 ders alır. A Level\'lar ise çok daha derindir: öğrenciler yalnızca 3 konuya odaklanır ve içerik üniversite düzeyine yaklaşır. GCSE\'deki B notu ortalaması olan bir öğrenci A Level\'da ciddi bir yoğunlukla karşılaşabilir; doğru konu seçimi kritik önem taşır.',
      },
      {
        q: 'A Level notları üniversite kabulünü nasıl etkiler?',
        a: 'İngiliz üniversiteleri (UCAS sistemi) öğrencileri önce tahmin edilen A Level notlarına göre koşullu kabul eder, ardından gerçek sonuçlara göre kesin kabulü onaylar. Oxford, Cambridge ve Imperial gibi üst düzey üniversiteler genellikle A*AA veya AAA koşulu koyar. Ders seçimi de önem taşır: tıp için Biyoloji + Kimya, mühendislik için Matematik + Fizik, hukuk için ise genellikle herhangi üç güçlü A Level kabul edilebilir.',
      },
      {
        q: 'A Level mi IB mi daha iyi?',
        a: 'Her iki program da İngiliz ve uluslararası üniversiteler tarafından geniş çapta kabul görmektedir. A Level, derinliğe odaklanır: az sayıda konuda uzmanlaşma. IB ise genişliğe: altı konuda dengeli bir müfredat sunar. Güçlü odaklanma kapasitesi ve net kariyer hedefi olan öğrenciler için A Level avantajlıdır; çok yönlü bir profil isteyen öğrenciler için IB daha uygun olabilir.',
      },
      {
        q: 'A Level öğrencileri staj yapabilir mi?',
        a: 'Evet — ve bunu yapanlar üniversite başvurularında ciddi bir avantaj kazanıyor. A Level yılları (16–18 yaş) çoğu büyük şirketin Bahar Insight haftaları ve yaz staj programlarına uygunluk yaşıdır. Kişisel beyanda A Level derslerini gerçek iş deneyimiyle ilişkilendirmek, kabul ekiplerinin değer verdiği somut kanıt sağlar.',
      },
      {
        q: 'A Level puan sistemi nasıl çalışır?',
        a: 'A Level notları A*\'dan E\'ye kadar sıralanır: A* (en yüksek), A, B, C, D, E (geçer) ve U (geçemedi). Her dersin puanı ayrı değerlendirilir; final puanının büyük bölümü (genellikle %70–100) Mayıs–Haziran\'daki yazılı sınavlardan gelir. Bazı derslerde kurs içi değerlendirme (coursework) de katkıda bulunur. UCAS üniversite başvuru sisteminde A* = 56, A = 48, B = 40, C = 32, D = 24, E = 16 puan olarak hesaplanır.',
      },
      {
        q: 'A Level Türkiye\'de geçerli mi, YÖK denkliği alınabilir mi?',
        a: 'Evet, A Level diploması Türkiye\'de YÖK tarafından tanınmaktadır. En az 3 A Level dersinde C veya üzeri not alan öğrenciler YÖK denklik belgesi başvurusu yapabilir. Denklik belgesiyle Türk üniversitelerine ÖSYM sınavı yerine yurt dışı öğrenci kontenjanlarından başvurulabilir; bazı üniversiteler ek olarak YÖS veya SAT skoru talep edebilir. Denklik işlemleri YÖK\'ün resmi denklik portalı üzerinden yürütülür.',
      },
      {
        q: 'A Level programları hangi okullarda var?',
        a: 'A Level programları ağırlıklı olarak üç okul türünde sunulur: (1) İngiltere, Galler ve Kuzey İrlanda\'daki devlet ve özel sixth form okulları ile sixth form kolejleri, (2) Dubai, Singapur, Malezya ve Türkiye\'deki uluslararası özel okullar (Cambridge International veya Edexcel lisanslı), (3) online Cambridge uluslararası okul platformları. Türkiye\'de İstanbul, Ankara ve İzmir\'deki bir kısım uluslararası okul Cambridge A Level programı sunmaktadır. Hangi sınav kurulunun (Cambridge, Edexcel, OCR) kullanıldığını başvuru öncesinde doğrulamak önerilir.',
      },
    ],
    cta: {
      heading: 'A Level\'dan sonra staja hazır mısın?',
      body: '16 yaş üstü öğrenciler için ücretsiz uyarlanabilir değerlendirme. Yetenek, alan bilgisi ve iş yeri becerileri açısından kişiselleştirilmiş hazırlık raporu al.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'dubai-egitim-sistemi-rehberi',
    title: 'Dubai\'de Lise ve Eğitim Sistemi: Türk Aileler için Kapsamlı Rehber',
    shortTitle: 'Dubai Eğitim Sistemi 2026: Okullar, Müfredat, Maliyet',
    description:
      'Dubai eğitim sistemi nasıl çalışır? KHDA derecelendirmesi, İngiliz/IB/Amerikan müfredatları, yıllık okul ücretleri ve expatriate Türk aileler için okul seçimi rehberi.',
    tldr: 'Dubai okulları KHDA tarafından 5 kademede derecelendiriliyor: Outstanding (Üstün), Very Good (Çok İyi), Good (İyi), Acceptable (Kabul Edilebilir) ve Weak (Zayıf). Şehirde Britanya, Amerikan, IB ve Fransız müfredatı dahil 200\'den fazla farklı müfredat sunan özel okul bulunuyor.',

    date: '2026-07-20',
    dateModified: '2026-11-03',
    readTime: '11 dk okuma',
    tags: ['Dubai', 'BAE Eğitim Sistemi', 'Uluslararası Okul', 'Ebeveyn Rehberi', 'İş Deneyimi'],
    faqs: [
      {
        q: 'Dubai\'de devlet okulları mı yoksa özel okullar mı tercih edilmeli?',
        a: 'Dubai devlet okulları Arapça eğitim verir ve büyük ölçüde BAE vatandaşlarına yöneliktir. İngilizce, Türkçe veya uluslararası müfredat isteyen expatriate aileler için özel uluslararası okullar tek pratik seçenektir. Dubai\'de 200\'ü aşkın KHDA lisanslı özel okul bulunmakta olup farklı müfredat ve fiyat seçenekleri sunmaktadır.',
      },
      {
        q: 'Dubai\'deki uluslararası okullarda hangi müfredatlar var?',
        a: 'En yaygın müfredatlar: İngiliz müfredatı (GCSE + A Level), Amerikan müfredatı (Diploma + AP), IB (Uluslararası Bakalorya), Hint CBSE ve ICSE müfredatları. Türk aileler için genellikle İngiliz veya IB müfredatı tercih edilir çünkü her ikisi de Türkiye dahil küresel üniversitelere açık kapılar sunmaktadır.',
      },
      {
        q: 'Dubai\'de okul maliyetleri ne kadar?',
        a: 'Yıllık okul ücretleri okul düzeyine ve müfredata göre büyük farklılık göstermektedir: Düşük segment 15.000–35.000 AED (yaklaşık 4.000–9.500 USD), orta segment 35.000–80.000 AED, üst segment ise 80.000–120.000 AED ve üzeri olabilmektedir. Türk ailelerin dikkat etmesi gereken ek maliyetler arasında kayıt ücreti, üniforma, ders kitapları ve ulaşım yer almaktadır.',
      },
      {
        q: 'Dubai\'de Türk okulu veya Türkçe eğitim veren okul var mı?',
        a: 'Dubai\'de resmi Türk devlet okulu bulunmamaktadır. Ancak bazı özel okullar Türkçe dil seçeneği veya Türk öğrencilere yönelik destek programları sunmaktadır. Türk ailelerin çoğu çocuklarını İngiliz veya IB müfredatlı uluslararası okullara göndermekte, Türkçe eğitimi ise çevrimiçi kaynaklar veya özel derslerle desteklemektedir.',
      },
      {
        q: 'Dubai\'deki bir okulu mezun olan öğrenci Türkiye\'de üniversiteye başvurabilir mi?',
        a: 'Evet. Türkiye\'deki üniversiteler uluslararası diplomanın denkliğini YÖK aracılığıyla değerlendirir. İngiliz A Level veya IB diploması olan öğrenciler, ÖSYM sınavına girmek yerine uluslararası öğrenci kontenjanlarından Türk üniversitelerine başvurabilir. Bu süreç için okul seçiminde YÖK tanınırlığını ve gerekli belgeleri önceden araştırmak önemlidir.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun dünya genelinde nerede durduğunu öğrenin',
      body: 'Dubai dahil dünyanın herhangi bir yerindeki öğrenciler için ücretsiz uyarlanabilir değerlendirme. Uluslararası kıyaslamalı standartlaştırılmış puan ve konu bazlı detaylı rapor.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'cocugunuz-dunyada-nerede-duruyor',
    contentSlug: 'how-does-your-child-compare-globally',
    title: 'Çocuğunuz Dünya Genelinde Nerede Duruyor? Uluslararası Akademik Kıyaslama Rehberi',
    shortTitle: 'Çocuğunuzun Akademik Seviyesi Dünyada Nerede?',
    description:
      'Çocuğunuzun sınıf sıralamasını değil, küresel yüzdeliğini öğrenin. PISA 2025 verileriyle Türkiye, Singapur, İngiltere ve OECD ortalaması kıyası.',
    tldr: 'OECD PISA matematik ortalaması 472 puandır. Türkiye, PISA 2022\'de matematikte 453 puan alarak OECD ortalamasının altında kaldı. Singapur (575 puan) ile Türkiye arasındaki yaklaşık 120 puanlık fark, yaklaşık 3 yıllık okul eğitimine karşılık geliyor.',

    date: '2026-07-02',
    dateModified: '2026-11-04',
    readTime: '10 dk okuma',
    tags: ['Uluslararası Kıyaslama', 'PISA', 'Ebeveyn Rehberi', 'Standartlaştırılmış Test', 'Çocuk Gelişimi'],
    faqs: [
      {
        q: 'Çocuğumun dünya genelinde akademik olarak nerede durduğunu nasıl öğrenebilirim?',
        a: "En doğrudan yol, küresel veya büyük ulusal bir kohortla karşılaştırılmış bir yüzdelik dilim puanı üreten standartlaştırılmış bir değerlendirmedir. Eduentry'nin uyarlanabilir değerlendirmesi, raporuna yerleşik PISA ve IB bağlamıyla birlikte İngiltere normlarına göre kalibre edilmiş bir standartlaştırılmış puan üretir. Ulusal okul notları çocuğunuzun sınıf veya yıl grubu içindeki yerini gösterir — standartlaştırılmış bir puan ise küresel dağılımdaki yerini ortaya koyar.",
      },
      {
        q: "Çocuğumun yaşı için 'iyi' bir PISA puanı nedir?",
        a: "PISA, 80'den fazla ülkede 15 yaşındaki öğrencileri test eder. OECD ortalaması Matematikte 472'dir. 500'ün üzerinde bir puan öğrenciyi OECD ortalamasının üzerine taşır; 550'nin üzerinde yaklaşık küresel ilk %20'ye; 600'ün üzerinde ise kabaca ilk %5'e yerleştirir. Birleşik Krallık ulusal ortalaması yaklaşık 495–510'da seyreder; bu da ulusal ortalamasında olan bir Türk öğrencinin OECD ortalamasının biraz üzerinde olduğu — ancak Singapur (575) ve Japonya (536) gibi en yüksek performans gösteren ülkelerin oldukça gerisinde kaldığı anlamına gelir.",
      },
      {
        q: "Çocuğumun okulunun sıralaması onun küresel konumunu gösterir mi?",
        a: 'Okul sıralamaları bir göstergedir, ölçüm aracı değil. Kaynakları iyi kullanılan yüksek sıralı bir okulda okuyan bir çocuk, uluslararası standartlaştırılmış bir testte yine de ortalama çıkabilir; çünkü sıralamalar kurumsal kaynakları yansıtır, bireysel başarıyı değil. Tek güvenilir küresel karşılaştırma, okul fark etmeksizin öğrenciler arasında aynı ölçüm aracını kullanan standartlaştırılmış bir değerlendirmeden gelir.',
      },
      {
        q: "Çocuğumun küresel akademik konumunu hangi yaştan itibaren takip etmeye başlamalıyım?",
        a: "Anlamlı kıyaslama 7–8 yaşından itibaren bilişsel değerlendirmelerle (CAT4, CogAT) mümkündür. En politika açısından kritik pencere 10–16 yaştır; bu dönemde seçici okul kabulü, burs başvuruları ve GCSE tercihleri yapılmaktadır. Küresel konumu 10 yaşından itibaren takip etmek, ailelere gerektiğinde bilinçli müdahale için yeterli zaman tanır.",
      },
      {
        q: "İngiltere küresel eğitim sıralamalarında diğer ülkelerle nasıl karşılaştırılır?",
        a: "İngiltere, Okuma ve Fen Bilimlerinde OECD ortalamasının üzerinde, Matematikte ise ortalama civarında veya biraz üzerinde performans gösterir. En yüksek performans gösteren Asya eğitim sistemleri — Singapur, Hong Kong, Güney Kore, Japonya — İngiltere'yi 60–100 PISA puanı geride bırakır. Uygulamada bu, Matematikte ulusal ortalamasında olan bir Türk öğrencinin Japonya veya Güney Kore'deki bir öğrencinin en alt çeyreğindekiyle yaklaşık aynı düzeyde performans gösterdiği anlamına gelir.",
      },
    ],
    cta: {
      heading: 'Çocuğunuzun gerçekte nerede durduğunu öğrenin',
      body: "Eduentry'nin ücretsiz uyarlanabilir değerlendirmesi, bir okul notu değil standartlaştırılmış bir puan ve küresel yüzdelik dilim karşılaştırması üretir. bir saat içinde çocuğunuzun gerçek konumunu anlayın.",
      label: 'Ücretsiz değerlendirmeye başla',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'notlar-artik-yeterli-degil',
    contentSlug: 'how-to-differentiate-yourself-at-15',
    title: 'Notlar Artık Yeterli Değil: Öğrenciler 15 Yaşında Kendilerini Gerçekte Nasıl Farklılaştırıyor',
    shortTitle: '15 Yaşında Nasıl Farklılaşılır',
    description:
      'En yüksek notu alan öğrenci sayısı rekor düzeyde, notlar artık ayırt edici değil. Rekabetçi başvuruları ne öne çıkarır, neden 15 yaşında başlamalı?',
    tldr: 'Üniversiteler benzer tahmin edilen notlara sahip başvuru sahiplerini ayırt etmek için ders dışı faaliyetleri ve iş deneyimini kullanıyor. 15–16 yaşında rekabetçi üniversite başvuruları için en güvenilir farklılaştırıcılar şunlardır: yapılandırılmış stajlar, alana özgü yarışmalar, ölçülebilir çıktılara sahip bağımsız projeler ve üçüncü taraf yeterlilik kanıtları.',

    date: '2026-09-08',
    dateModified: '2026-09-08',
    readTime: '11 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi', 'Üniversite Kabulü'],
    faqs: [
      {
        q: 'Notlar üniversite başvuruları için hâlâ önemli mi?',
        a: 'Evet — notlar taban çıta, tavan değil. A Level teklifleri karşılanmazsa yer iptal edilir. Sorun notların önem kazanması değil; farklılaştırma gücünü yitirmesidir. Tüm A Level girişlerinin %26–27\'si A veya A* alırken ve Russell Group\'taki en rekabetçi bölümler yerleşim başına 10–15 başvuru alırken notlar filtre işlevi görür, seçici değil. Eşdeğer not eşiğini geçen adaylar arasında seçimi yapan şey başka her şeydir.',
      },
      {
        q: 'Farklılaşmak için neden 15 yaş doğru zamandır?',
        a: 'Yıl 10 ve 11 (14–16 yaş) iki bileşik nedenle optimal penceredir. Birincisi, formal iş deneyimi yerleştirmelerinin mevcut ve beklenen olduğu en erken nokta: çoğu ortaöğretim okulu Yıl 10\'da zorunlu bir yerleştirme haftası düzenler. İkincisi, bileşim için yeterince erkendir: 15 yaşında anlamlı bir yerleştirme tamamlayan öğrenci UCAS başvurusuna iki haftalık deneyimle değil iki yıllık belgelenmiş deneyimle ulaşır.',
      },
      {
        q: '2026\'da güçlü bir üniversite adayını gerçekte ne ayırt ediyor?',
        a: 'Etki sırasına göre: (1) Spesifik, belgelenmiş iş deneyimi — genel değil, gözlemler ve sonuçlarla kanıtlanmış; (2) Özellikle STEM, hukuk ve iş programları için doğrulanmış alan bilgisi; (3) Ölçülebilir çıktısı olan sürdürülebilir kişisel projeler; (4) Gerçek yerleştirmelerden oluşturulan profesyonel ağ; (5) Müfredatın ötesinde entelektüel meşguliyet — sadece başlık değil, spesifik içgörülerle desteklenen okuma ve araştırma.',
      },
      {
        q: 'Erken başlamak üniversite kişisel beyanını nasıl etkiler?',
        a: 'UCAS kişisel beyanı yaklaşık 650 kelimedir. 15 yaşında bir yerleştirme tamamlayan ve iki yıl boyunca bu deneyimin üzerine inşa eden öğrenci, soyut iddialar değil kanıt içeren spesifik gözlemlerle dolu bir beyan yazar. "Hukuka her zaman ilgi duydum" iddia; "yerleştirmem sırasında [şirkette] şunu gözlemledim" kanıt. Kabul görevlileri bu farkı tespit etmek ve ödüllendirmek üzere eğitiliyor.',
      },
      {
        q: 'Üniversite başvurusu için kişisel beyanı güçlendirmenin en pratik yolu nedir?',
        a: 'Tek bir kural: iddia değil kanıt. Her nitelik iddiasının yanında spesifik bir örnek olmalı — okul, staj, proje veya kişisel deneyimden. Güçlü bir kişisel beyan genellikle iki somut deneyimden oluşur: biri akademik merak (ilgilendiğin alanı derinlemesine araştırdığın bir an), diğeri pratik bağlam (bir staj, proje veya görev). Bu ikisini bağlayan bir "neden bu program, neden şimdi" cümlesi gerisini tamamlar.',
      },
    ],
    cta: {
      heading: '15 yaşında staja ne kadar hazırsın?',
      body: 'Eduentry\'nin ücretsiz uyarlanabilir değerlendirmesi yetenek, alan bilgisi ve iş yeri becerilerini ölçer. Güçlü ve gelişim alanlarını kişiselleştirilmiş bir raporla öğren.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: '12-sinifta-is-deneyimi',
    contentSlug: 'business-work-experience-year-12',
    title: '12. Sınıfta İş Dünyası Deneyimi: Yaşa Göre Kapsamlı İngiltere Rehberi (12–18 Yaş)',
    shortTitle: '12. Sınıf İş Deneyimi Rehberi (12–18 Yaş)',
    description:
      'İngiltere\'de lise çağı 12–18 yaş için iş deneyimi rehberi: her yıl grubu için seçenekler, büyük işveren programları, başvuru ve öne çıkmanın yolları.',
    tldr: 'Barclays, Goldman Sachs, KPMG, Deloitte, PwC, EY, McKinsey Insight ve BCG gibi FTSE 100 şirketleri Year 12 öğrencilerine yönelik Spring veya Summer Insight programları düzenliyor. Başvuru pencereleri tipik olarak Eylül–Kasım\'da açılıyor. Bu programlar son derece rekabetçidir; en seçici firmalarda her yer için yaklaşık 10–20 başvuru yapılıyor.',

    date: '2026-07-09',
    dateModified: '2026-07-24',
    readTime: '10 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi', 'İş Dünyası', 'Üniversite Kabulü'],
    faqs: [
      {
        q: '12. sınıfta iş dünyası deneyimi nedir?',
        a: 'Yıl 12 iş deneyimi (16–17 yaş) genellikle bir şirkette bir veya iki haftalık yerleştirme ya da büyük bir işverenin yaz boyunca yürüttüğü yapılandırılmış programı kapsar. Görevler departmanları dolaşmaktan analitik proje tamamlamaya, ekip toplantılarına katılmaya ve bulgular sunmaya kadar uzanır. Birçok FTSE 100 şirketi özellikle 12. sınıf öğrencilerine yönelik "Bahar Insight" günleri ve yaz programları düzenler.',
      },
      {
        q: 'İş dünyası deneyimi aramaya hangi yıl grubundan başlamalıyım?',
        a: 'Ne kadar erken o kadar iyi. Yıl 10 (14–15 yaş) formal programlar için standart ilk giriş noktasıdır. Yıl 12\'de başlayan öğrenciler hâlâ önemli değer kazanabilir — özellikle o yıl grubuna özgü tasarlanmış büyük işveren programlarından. Temel fark bileşimdir: Yıl 10\'da başlayan ve deneyimini geliştiren öğrenci Yıl 12 başvurularına gelişmiş bir profesyonel hikâyeyle ulaşır.',
      },
      {
        q: 'Hangi büyük şirketler 12. sınıf iş deneyimi sunuyor?',
        a: 'Barclays, Goldman Sachs, KPMG, Deloitte, PwC, EY, McKinsey (Insight programı), BCG ve çoğu büyük İngiliz bankası ile profesyonel hizmetler firması 12. sınıfa özgü Bahar Insight veya Yaz Insight programları yürütür. Başvurular genellikle Eylül–Kasım\'da açılır. Bu programlar rekabetçidir — yer başına 10–20 başvuru tipiktir.',
      },
      {
        q: 'İş deneyimi üniversite başvurularına nasıl katkı sağlar?',
        a: 'Russell Group\'taki rekabetçi iş, iktisat, finans ve hukuk programları için iş deneyimi kişisel beyanda güçlü kanıt oluşturur. "İş kararlarıyla ilgileniyorum" iddia; "yerleştirmem sırasında [şirkette] gelir hedefleri ile nakit akışı kısıtları arasındaki gerilimi gözlemledim" kanıt. Warwick, LSE ve Bath\'taki kabul görevlileri birincisinin yüzlercesini işler, ikincisi ise sürçünden biri.',
      },
      {
        q: '12. sınıfta okul ve iş deneyimi arasındaki dengeyi nasıl kurulur?',
        a: 'Yoğunluğu akademik takvime göre planla. Yaz tatili ve sömestr araları yoğun staj için idealdir; okul dönemi ise haftada birkaç saatlik sanal programlar için uygundur. Springpod ve Bright Network gibi platformların birçok programı tatil dönemine denk getirilmiştir. Bir haftalık yüz yüze iş deneyimi, zaman açısından en verimli formattır — akademik takvimle çakışma riski en düşük.',
      },
    ],
    cta: {
      heading: 'İş dünyasına hazırlık seviyeni ölç',
      body: 'Lise öğrencileri için ücretsiz uyarlanabilir değerlendirme. İş dünyası alanında yetenek, alan bilgisi ve iş yeri becerilerini ölç — 20 dakikadan kısa sürede.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'dijital-pazarlama-staji-nasil-bulunur',
    title: 'Dijital Pazarlama Stajı Nasıl Bulunur: Lise Öğrencileri için Kapsamlı Rehber',
    shortTitle: 'Dijital Pazarlama Stajı Nasıl Bulunur',
    description: 'Lise öğrencileri için dijital pazarlama stajı: hangi firmalara başvurulur, hangi beceriler öne çıkarılır, portföy olmadan nasıl başvurulur.',
    tldr: 'Dijital pazarlama stajı bulmanın başlangıç noktaları: dijital ajanslar (lise yaşında öğrencileri genellikle kısa dönemler için kabul eder), LinkedIn üzerinden doğrudan şirket başvurusu ve Springpod ya da Forage gibi sanal iş deneyimi platformları. Küçük ajanslar büyük şirketlere kıyasla genellikle daha fazla sorumluluk ve daha geniş kapsam sunuyor.',

    date: '2026-09-09',
    dateModified: '2026-09-09',
    readTime: '9 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi', 'Dijital Pazarlama'],
    faqs: [
      { q: 'Dijital pazarlama stajı için hangi becerilere ihtiyaç var?', a: 'Staj düzeyinde: SEO temellerini anlamak (Google\'ın içeriği nasıl sıraladığı), sosyal medya içerik üretimi ve takvim yönetimi, Google Analytics 4 temellerini okuyabilmek ve Google Ads arayüzünü tanımak. Bu dört alandan herhangi birinde belgelenebilir bilgi, teknik geçmiş olmayan bir lise öğrencisini birçok başvurucu karşısında öne çıkarıyor.' },
      { q: 'Kodlama bilmeden dijital pazarlama stajı bulunabilir mi?', a: 'Evet. Dijital pazarlamanın büyük çoğunluğu — sosyal medya yönetimi, içerik üretimi, email pazarlama, SEO içerik yazımı ve ücretli reklam yönetimi — programlama gerektirmiyor. HTML ve CSS temellerini bilmek avantaj sağlar ama temel gereklilik değil. Analitik düşünce, yazılı iletişim becerisi ve hızlı öğrenme kapasitesi çok daha önemli.' },
      { q: 'Dijital pazarlama stajı başvurusu için nasıl portfolio oluşturulur?', a: 'Üç pratik yol: (1) Kendi bir sosyal medya hesabını tutarlı bir temayla yönet ve büyüme verilerini belgele; (2) Bir aile işletmesi veya yerel bir kuruma sosyal medya veya SEO danışmanlığı yap; (3) Hayali bir marka için bir kampanya stratejisi hazırla ve sunum formatında belgele. Bu üçünden herhangi biri, mülakatta konuşulacak somut bir şey sağlar.' },
      { q: 'Dijital pazarlama stajı sunan şirketler nasıl bulunur?', a: 'En erişilebilir yol küçük ve orta ölçekli dijital ajanslar — formal program olmadığı için neredeyse hiç başvuru almıyorlar ve iyi hazırlanmış doğrudan bir mesaja genellikle olumlu yanıt veriyorlar. Bunun dışında: İngiliz şirketlerinin LinkedIn sayfaları, Springpod ve Bright Network platformları, ve okulun kariyer koordinatörü aracılığıyla ulaşılabilecek işveren ilişkileri.' },
      { q: 'Sosyal medya içerik üretimi dijital pazarlama stajında ne kadar önemli?', a: 'Çok önemli. Çoğu küçük ve orta ölçekli şirket, stajyerden ilk günden itibaren sosyal medya takvimine katkı sağlamasını bekler. Instagram ve LinkedIn içerikleri, Reels veya kısa video formatlarını anlamak ve temel görsel tasarım (Canva düzeyinde) bugün hemen hemen her dijital pazarlama stajı başvurusunda avantaj sağlıyor. Kendi kanalını yönetmiş olmak, teorik bilgiden çok daha etkili bir referans.' },
    ],
    cta: { heading: 'Dijital pazarlama alanındaki hazırlık seviyeni ölç', body: '14 yaş üstü lise öğrencileri için ücretsiz uyarlanabilir değerlendirme. Dijital pazarlama alanındaki yetenek ve alan bilgisi profilini al.', label: 'Ücretsiz başvur — Dijital Pazarlama', href: 'https://eduentry.ai/tr' },
  },
  {
    slug: 'veri-analitigi-kariyer-rehberi',
    title: 'Veri Analitiği Kariyeri: Liseden İtibaren Nasıl Başlanır',
    shortTitle: 'Veri Analitiği Kariyer Rehberi',
    description: 'Lise yıllarında veri analitiğine nasıl başlanır: gereken matematik temeli, öğrenilecek araçlar, staj bulma yolları ve bu alandaki kariyer seçenekleri.',
    tldr: 'Veri analitiği rollerinde en çok aranan araçlar Excel, SQL, Python ve Power BI\'dır. Forage (Accenture, JPMorgan) gibi sanal platformlar, programlama bilgisi olmayan öğrencilerin veri analitiği deneyimi edinmesine olanak tanıyor.',

    date: '2026-09-09',
    dateModified: '2026-09-09',
    readTime: '10 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi'],
    faqs: [
      { q: 'Veri analitiği stajı için kaç yaşında başvurulabilir?', a: 'Formal staj programları genellikle 16 yaş (12. sınıf) için tasarlanmıştır. Ancak 14-15 yaşındaki öğrenciler, küçük firmalara doğrudan başvuru ve Springpod gibi platformlardaki sanal iş deneyimi programları aracılığıyla erişim sağlayabilir. Veri analitiği, sektördeki en hızlı büyüyen alanlardan biri olduğu için genç yeteneğe olan talep yüksek.' },
      { q: 'Veri analitiği stajı için hangi matematik bilgisi gerekli?', a: 'Staj düzeyinde orta seviye GCSE matematiği (istatistik, olasılık temelleri, cebir) yeterli başlangıç noktası. Excel veya Google Sheets\'te formüller ve pivot tablolar işlevsel düzeyde bilinmeli. Python veya SQL bilgisi avantaj sağlar ama çoğu öğrenci staj sırasında öğreniyor — işverenler potansiyeli deneyimden çok daha fazla değerlendiriyor.' },
      { q: 'Veri analitiği stajında ne yapılır?', a: 'Lise stajyer düzeyinde: veri temizleme ve düzenleme, dashboard ve rapor hazırlama, spesifik metrikler üzerinde analiz ekibine destek, ve bulgular sunumu. En değerli kısım teknik görevlerin kendisi değil — ekibin soruları nasıl formüle ettiğini ve hangi verilerin hangi kararları desteklediğini gözlemleme fırsatı.' },
      { q: 'Veri analitiğini ücretsiz olarak nereden öğrenebilirim?', a: 'Google Data Analytics Sertifikası (Coursera\'da ücretsiz denetlenebilir), Khan Academy istatistik modülü, ve YouTube\'daki Excel ve Google Sheets eğitimleri sağlam bir başlangıç sağlar. SQL için Mode Analytics ve SQLZoo platformlarının ücretsiz alıştırmaları var. 40-60 saatlik öz yönelimli öğrenmeyle minimum viable portfolio oluşturulabilir.' },
      { q: 'Veri analitiğinde en çok hangi araçlar kullanılıyor?', a: 'Staj düzeyinde en yaygın araçlar: Excel / Google Sheets (pivot tablo, VLOOKUP, temel formüller), Python (özellikle pandas ve matplotlib kütüphaneleri), SQL (veritabanı sorgulama), ve Tableau veya Power BI (görselleştirme). Başlamak için önce Excel, ardından Python sıralaması en mantıklısı — ilki hızlı sonuç, ikincisi kalıcı kariyer altyapısı sağlar.' },
    ],
    cta: { heading: 'Sayısal yeteneğini nesnel biçimde ölç', body: '14 yaş üstü lise öğrencileri için ücretsiz uyarlanabilir değerlendirme. Veri analitiği alanındaki aptitude ve alan bilgisi profilini al.', label: 'Ücretsiz başvur — Veri Analitiği', href: 'https://eduentry.ai/tr' },
  },
  {
    slug: 'staj-icin-cv-nasil-yazilir',
    title: 'Staj İçin CV Nasıl Yazılır: 16-18 Yaş Öğrencileri için Adım Adım Rehber',
    shortTitle: 'Staj İçin CV Nasıl Yazılır? Şablon ve Örnekler (2026)',
    description: 'Staj CV\'si (16–18 yaş): öğrenim, ilgili dersler, yetkinlikler, öğretmen referansı — tek sayfa yeterli. Deneyim olmadan hangi başlıklar kullanılır, sık yapılan 3 hata ve örnek şablon.',
    tldr: 'Staj başvurusu için hazırlanan CV şu bölümleri içermelidir: iletişim bilgileri, öğrenim (okul, sınıf, not ortalaması), ilgili dersler veya projeler, yetkinlikler (diller, yazılımlar) ve referans olarak gösterilebilecek öğretmenler. İş deneyimi olmayan lise öğrencileri için tek sayfalık bir CV en etkili format olmaya devam ediyor.',

    date: '2026-09-09',
    dateModified: '2026-11-04',
    readTime: '8 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi', 'Lise'],
    faqs: [
      { q: 'Staj CV\'si kaç sayfa olmalı?', a: 'Bir sayfa. Her zaman bir sayfa. İnsan kaynakları uzmanları yüzlerce CV inceliyor ve yoğunluk uzunluktan önemli. Spesifik içerikle dolu bir sayfa, dolgu materyaliyle dolu iki sayfayı sistematik biçimde geçiyor.' },
      { q: 'Hiç iş deneyimim yoksa CV\'ye ne yazarım?', a: '"Deneyim" bölümünü "İlgili Deneyim" olarak yeniden adlandır ve şunları dahil et: ölçülebilir sonuçları olan okul projeleri, gayri resmi işler (komşu çocuklarına bakıcılık, ders verme, aile işletmesine yardım), başvurulan alanla ilgili kişisel projeler, ve gönüllülük çalışması. Ücretli olup olmadığına bakılmaksızın gerçek bir sorumluluk CV materyalidir.' },
      { q: 'CV\'de notlarımı belirtmeli miyim?', a: 'İyiyse evet (7 üzeri ortalama veya eşdeğeri), vasat ise hayır. Teknik stajlar (teknoloji, veri, finans) için ilgili dersleri ayrıca belirt. Matematik veya fen sonuçlarından özel bir atıf, birçok bağlamda genel not ortalamasından daha fazla şey söylüyor.' },
      { q: 'Öğrenci CV\'lerindeki en yaygın hata nedir?', a: 'Sonuçsuz sorumluluk tanımları. "Okul yıl sonu etkinliği organizasyonuna yardım ettim" zayıf. "200 katılımcılı bir etkinliğin lojistiğini koordine ettim, 500£ bütçe yönettim ve katılımcı başına maliyeti bir önceki yıla göre %15 düşürdüm" güçlü. Sayılar mütevazı olsa bile her zaman ölçtür.' },
      { q: 'Staj başvurusunda kapak mektubu (motivasyon mektubu) gerekli mi?', a: 'Büyük şirketlerin yapılandırılmış programlarında genellikle evet. Küçük ve orta ölçekli şirketlere doğrudan başvurularda ise kapak mektubu yerine kişisel bir e-posta çok daha etkili. Kapak mektubu yazarken tek bir amaca odaklan: "Bu şirket için neden bu staj?" — genel bir "kendimi geliştirmek istiyorum" değil, o şirkete veya sektöre özgü bir neden.' },
      { q: 'Staj CV şablonu var mı, nereden bulunur?', a: 'Ücretsiz şablon kaynakları: Canva (görsel şablonlar), Europass (AB standardı, özellikle yurt dışı başvurular için önerilir), LinkedIn Easy Apply profili. Ancak hazır şablonlar genellikle fazla süslü veya dolgu içeriklere yol açıyor. En iyi yaklaşım: Google Docs\'ta sade iki sütunlu bir format kurmak — başlık, iletişim, eğitim, beceriler, projeler. Görsel tasarımdan daha önemli olan içerik yoğunluğudur.' },
      { q: 'Staj CV\'si hangi dilde hazırlanmalı?', a: 'Staj ilanı Türkçeyse Türkçe, İngilizce ilanlar ya da uluslararası şirketler için İngilizce hazırlayın. Yurt dışı staj başvurularında Europass formatı önerilir; AB kurumları ve Erasmus başvurularında standart kabul görür. Hem Türkçe hem İngilizce versiyonu hazır bulundurmak en güvenli yaklaşımdır.' },
    ],
    cta: { heading: 'Başvuruna doğrulanmış bir değerlendirme ekle', body: 'Eduentry hazırlık raporu, işe alım uzmanlarına seni tanımadan önce yeteneğini kanıtlar. Deneyim eksikliğini ölçülmüş yetenek verileriyle telafi et.', label: 'Ücretsiz değerlendirmeyi başlat', href: 'https://eduentry.ai/tr' },
  },
  {
    slug: 'staj-mulakati-hazirlik-rehberi',
    title: 'Staj Mülakatına Nasıl Hazırlanılır: Lise Öğrencileri için Tam Rehber',
    shortTitle: 'Staj Mülakatına Nasıl Hazırlanılır',
    description: 'Staj mülakatına hazırlık: en sık sorulan sorular, deneyim olmadan nasıl cevap verilir, yeri kaybettiren hatalar ve mülakat günü nasıl fark yaratılır.',
    tldr: 'Staj mülakatllarında en sık sorulan sorular: \'Kendinizden bahsedin\', \'Bu sektörü neden seçtiniz?\' ve \'Grup projesini nasıl yönetirdiniz?\' Şirketi önceden araştıran ve hazırlıklı sorularla gelen adaylar tutarlı biçimde daha yüksek değerlendirmeler alıyor.',

    date: '2026-09-09',
    dateModified: '2026-09-09',
    readTime: '9 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi'],
    faqs: [
      { q: 'Lise öğrencisi staj mülakatlarında hangi sorular sorulur?', a: 'En sık karşılaşılanlar: "Bu şirketi / sektörü neden seçtiniz?", "En güçlü ve en zayıf yönünüz nedir?", "Bir zorluğun üstesinden gelmek zorunda kaldığınız bir durumu anlatın", "Biz hakkında ne biliyorsunuz?" ve alana özgü temel teknik sorular. Bu beş kategoriye özel hazırlık, lise staj mülakatlarının %80\'inden fazlasını kapsıyor.' },
      { q: 'İş deneyimim yoksa davranışsal sorulara nasıl cevap veririm?', a: 'Okul, okul dışı etkinlikler, kişisel projeler veya gönüllülük örneklerini kullan. STAR yapısı (Durum, Görev, Eylem, Sonuç) herhangi bir bağlam için işe yarıyor — yalnızca iş deneyimi için değil. "Biyoloji grup projem sırasında, başlangıç planı başarısız olduğunda..." eylem ve sonuç spesifikse tamamen geçerli bir örnek.' },
      { q: 'Mülakata hazırlanırken şirket hakkında ne araştırmalıyım?', a: 'Minimum: şirketin tam olarak ne yaptığı, hangi pazarda rekabet ettiği, başlıca müşterileri veya ürünleri, ve varsa son dönem haberleri. Staj düzeyinde derin bir analiz beklenmiyor, ancak şirketin değer önerisini bilmek ve bunu kendi ilginle ilişkilendirmek, çoğu adayın sergilemediği bir ciddiyeti gösteriyor.' },
      { q: 'Staj mülakatlarında en sık yapılan hata nedir?', a: 'Spesifik örnek içermeyen belirsiz yanıtlar. "Çok çalışkanım" veya "Bu sektöre tutkuyla bağlıyım" hiçbir şey anlatmıyor. Niteliklerle ilgili her iddia hemen somut bir örnek içermeli — ne kadar mütevazı olursa olsun. Mülakatçıların hatırladığı adaylar genel iddialar öne sürenler değil, spesifik bir durumu tarif edenler.' },
      { q: 'Online (video) staj mülakatında dikkat edilmesi gerekenler neler?', a: 'Dört pratik kural: (1) Arka planın düzenli ve aydınlık olsun — ev değil profesyonel bir çalışma ortamı izlenimi versin; (2) Kamerana bak, ekranındaki görüntüye değil — bu "göz teması" sağlar; (3) Ses kalitesi video kalitesinden önemli — sessiz bir oda ve varsa harici mikrofon kullan; (4) Teknik sorun ihtimaline karşı platformu önceden test et ve mülakatçının iletişim bilgisini hazırda bulundur.' },
    ],
    cta: { heading: 'Mülakata gerçek aptitude verileriyle gir', body: '14 yaş üstü lise öğrencileri için ücretsiz uyarlanabilir değerlendirme. Güçlü ve gelişim alanlarını kişiselleştirilmiş raporla öğren — mülakatından önce.', label: 'Ücretsiz değerlendirmeyi başlat', href: 'https://eduentry.ai/tr' },
  },
  {
    slug: 'pisa-2025-kuresel-egitim-krizi-ebeveynlerin-bilmesi-gerekenler',
    title: 'PISA 2025 Sonuçları: Küresel Eğitim Krizi — Her Ebeveynin Bilmesi Gerekenler',
    shortTitle: 'PISA 2025 Sonuçları: Türkiye ve Dünya Karşılaştırması',
    description: 'Türkiye PISA 2025: matematik 463 (OECD ort. 472), okuma 479 (OECD ort. üzerinde). 32 ülke geriledi; Türkiye fen bilimlerinde iyileşen 4 ülkeden biri. Küresel ülke sıralaması ve çocuğunuz için çıkarımlar.',
    tldr: 'PISA 2025, OECD tarihinde kaydedilen en düşük matematik, okuma ve fen bilimleri ortalama puanlarını ortaya koydu. PISA 2025 bulgularına göre yapay zekayı ödev süreçlerinde kullanan öğrenciler kullanmayanlara kıyasla fen bilimlerinde yaklaşık 20 puan daha düşük skor aldı; bu fark yaklaşık bir yıllık okul eğitimine denk geliyor.',

    date: '2026-09-10',
    dateModified: '2026-11-21',
    readTime: '12 dakika okuma',
    tags: ['PISA', 'Küresel Eğitim', 'Akademik Değerlendirme', 'Matematik', 'Okuma'],
    faqs: [
      { q: 'PISA nedir ve neden önemlidir?', a: 'PISA (Uluslararası Öğrenci Değerlendirme Programı), her üç yılda bir 91 ülkede 15 yaşındaki öğrencileri matematik, okuma ve fen bilimleri alanlarında sınavdan geçirir. Dünyanın en büyük standart eğitim kıyaslaması ve eğitim sistemlerini küresel ölçekte karşılaştıran en yetkili ölçüttür.' },
      { q: 'Matematik ve okuma puanları neden bu kadar düştü?', a: 'Araştırmacılar birden fazla faktöre dikkat çekiyor: pandemi kaynaklı öğrenme kayıpları, artan dijital dikkat dağınıklığı (öğrencilerin %28\'i sınıf arkadaşlarının fen derslerinde dijital cihazlarla dikkat dağıttığını söylüyor) ve "hızlı okuma"nın yükselişi — içeriği hızla tarayıp gerçek anlayış olmadan ilerlemek. Bu oran 2018-2025 arasında neredeyse iki katına çıktı.' },
      { q: 'Yapay zeka kullanımı çocuğumun öğrenmesine zarar verir mi?', a: 'PISA 2025, metin özetleme, taslak oluşturma veya araştırma gibi belirli ödev görevleri için yapay zeka kullanan öğrencilerin fen bilimlerinde, kullanmayan akranlarından yaklaşık 20 puan daha düşük puan aldığını ortaya koydu — bu yaklaşık bir yıllık okul eğitimine eşdeğer. Yapay zeka okuryazarlığı eğitimiyle birleştirildiğinde genel öğrenme amaçlı yapay zeka kullanımı olumsuz bir etki göstermedi.' },
      { q: 'Çocuğumun uluslararası düzeyde nerede durduğunu nasıl öğrenebilirim?', a: 'Eduentry, PISA ile aynı uluslararası ölçeğe hizalanmış ücretsiz uyarlanabilir bir değerlendirme sunar. 6-17 yaş arası çocukları matematik, İngilizce, sözel ve sözel olmayan akıl yürütme alanlarında test eder ve ebeveynlere çocuklarının küresel düzeydeki akranlarıyla karşılaştırmasını gösteren bir yüzdelik dilim sıralaması sağlar.' },
      { q: 'PISA 2025 ülke karşılaştırması: Türkiye, Fransa, İspanya ve Suudi Arabistan nasıl bir sonuç aldı?', a: 'PISA 2025 matematik ortalamaları: Singapur 575, Japonya 536, Güney Kore 524, İngiltere 495, Fransa 475, İspanya 472, OECD ortalaması 472, Türkiye 463, Suudi Arabistan 394. Okuma ortalamaları: Singapur 543, Japonya 516, OECD 476, Fransa 479, İspanya 488, Türkiye 479, Suudi Arabistan 404. Türkiye, matematikte OECD ortalamasının 9 puan altında kalırken okumada OECD ortalamasını aşmıştır — bu, güçlü okuma eğitiminin matematik uygulamasıyla desteklenmesi gerektiğine işaret eder. Fransa ve İspanya OECD ortalaması civarındayken Suudi Arabistan her iki alanda da belirgin biçimde geride kalmıştır.' },
    ],
    cta: {
      heading: 'Çocuğunuzun nerede durduğunu öğrenin — ücretsiz',
      body: 'Eduentry\'nin uyarlanabilir değerlendirmesi, 6-17 yaş arası çocukları PISA ile aynı uluslararası ölçekte matematik, İngilizce, sözel ve sözel olmayan akıl yürütme alanlarında sınar. Bir saat içinde küresel yüzdelik dilim sıralaması alın.',
      label: 'Ücretsiz Değerlendirmeyi Başlat',
      href: '/tr',
    },
  },
  {
    slug: 'is-deneyimine-nasil-hazirlanilir',
    title: 'İş Deneyimine Nasıl Hazırlanılır? Lise Öğrencileri İçin Kapsamlı Rehber',
    shortTitle: 'İş Deneyimine Nasıl Hazırlanılır?',
    description: 'Lise öğrencisinin iş deneyimine hazırlanması için veli rehberi: CV hazırlama, doğru sektörü seçme, özgüven kazanma ve kalıcı izlenim bırakma.',
    tldr: 'İş deneyimine hazırlık üç temel adımdan oluşur: şirket ve sektör araştırması, her gözlemleyeceğiniz kişi için hazırlıklı sorular ve günlük gözlem notları tutma alışkanlığı. Araştırmalar, günlük gözlem kaydı tutan stajyerlerin kişisel beyanlarında ve başvurularında çok daha spesifik ve etkili anlatılar oluşturduğunu gösteriyor.',

    date: '2026-09-11',
    dateModified: '2026-09-11',
    readTime: '11 dk okuma',
    tags: ['İş Deneyimi', 'Staj', 'Lise', 'Kariyer Gelişimi', 'Staj Hazırlığı'],
    faqs: [
      { q: 'İş deneyimi için en uygun yaş kaçtır?', a: 'Çoğu lise öğrencisi iş deneyimine 14-16 yaşları arasında başlar. Birleşik Krallık\'ta Year 10 ve Year 11 öğrencileri genellikle okul koordineli iş deneyimi programlarına katılır. Ancak 14 yaşından itibaren gönüllü ve kişisel başvurularla bu süreci erkenden başlatmak mümkündür.' },
      { q: 'Çocuğum hangi sektörü seçmeli?', a: 'Sektör seçimi, çocuğunuzun güçlü yönlerine ve ilgi alanlarına göre şekillenmelidir. Teknoloji, iş dünyası, veri analitiği ve dijital pazarlama gibi alanlarda iş deneyimi, hem üniversite başvurularında hem de gelecek kariyer yolunda güçlü bir avantaj sağlar.' },
      { q: 'İş deneyimi başvurusu nasıl yapılır?', a: 'Başvuru süreci üç adımdan oluşur: önce hedef şirket veya sektör belirlenir, ardından kısa ve özgün bir CV ile motivasyon mektubu hazırlanır, son olarak doğrudan şirketin İK departmanına veya LinkedIn üzerinden başvuru yapılır.' },
      { q: 'İş deneyimi üniversite başvurularını nasıl etkiler?', a: 'Üniversiteler, özellikle rekabetçi programlar, başvuru sahiplerinin pratik deneyime sahip olmasını bekler. İş deneyimi; kişisel beyan yazımında somut örnekler sunmanızı sağlar, mülakatlarda özgüveninizi artırır ve seçim komitelerine motivasyonunuzun gerçek olduğunu gösterir.' },
      { q: 'Çocuğum utangaç, iş deneyimine nasıl cesaretlendirebilirim?', a: 'Küçük adımlarla başlayın: önce aile çevresinden birine gölge olarak eşlik etmek, ardından gönüllü çalışmalar, en son ise resmi başvurular. Her adımda çocuğunuzu destekleyin ve başardığı küçük şeyleri büyük bir coşkuyla kutlayın.' },
    ],
    cta: {
      heading: 'Çocuğunuz iş dünyasına hazır mı?',
      body: 'Eduentry\'nin ücretsiz staj hazırlık değerlendirmesi ile çocuğunuzun güçlü yönlerini ve gelişim alanlarını 20 dakikada keşfedin.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'is-hayatina-hazir-misin',
    title: 'İş Hayatına Hazır mısın? Lise Öğrencileri İçin Staj Rehberi',
    shortTitle: 'İş Hayatına Hazır mısın? Lise Staj Rehberi',
    description: 'Çocuğunuz gerçekten iş hayatına hazır mı? Staj için doğru zamanı, gerekli becerileri ve ebeveyn olarak yapabileceklerinizi anlatan kapsamlı rehber.',
    tldr: 'Staj hazırlığı değerlendirmeleri dört boyutu ölçer: genel yetenek (sözel ve sayısal muhakeme), alan bilgisi (sektöre özgü kavramlar), iş yeri becerileri (durumsal yargı) ve ilgi profili (çalışma tarzı ve kariyer yönelimleri). Bu boyutlardaki güçlü sonuçlar, işe alım öncesinde somut ve güvenilir yetkinlik kanıtı sağlar.',

    date: '2026-09-11',
    dateModified: '2026-09-11',
    readTime: '12 dk okuma',
    tags: ['Staj', 'Staj Hazırlığı', 'Lise', 'İş Deneyimi', 'Kariyer Gelişimi'],
    faqs: [
      { q: 'Çocuğumun staja hazır olduğunu nasıl anlarım?', a: 'Staj hazırlığı sadece akademik başarıyla ölçülmez. İletişim kurabilme, zamanı yönetebilme, yeni ortamlara uyum sağlayabilme ve sorumluluk üstlenebilme becerileri staj hazırlığının temel göstergeleridir.' },
      { q: 'Staj ile iş deneyimi arasındaki fark nedir?', a: 'İş deneyimi genellikle 1-2 haftalık gözlemci pozisyonları ifade ederken, staj daha uzun süreli ve daha aktif katılım gerektiren pozisyonlardır. Her ikisi de CV için değerlidir.' },
      { q: 'Ücretli staj bulmak mümkün mü?', a: 'Evet, özellikle teknoloji ve dijital pazarlama sektörlerinde lise öğrencilerine ücret ödeyen şirketler mevcuttur. Ücretsiz stajlar da öğrenme ve network kurma açısından eşit derecede değerlidir.' },
      { q: 'Staj sırasında çocuğum zorlanırsa ne yapmalıyım?', a: 'Zorluk normaldir ve büyümenin işaretidir. Önce dinleyin, ardından birlikte küçük adımlar planlayın. Ciddi bir sorun varsa staj koordinatörüyle doğrudan iletişime geçin.' },
      { q: 'Staj için okul izni gerekli midir?', a: 'Okul koordineli staj programlarında izin okul tarafından düzenlenir. Kişisel başvurularda ise velinin onayı yeterlidir.' },
    ],
    cta: {
      heading: 'Staj hazırlığını ölç — ücretsiz',
      body: '34 soruluk adaptif değerlendirme ile çocuğunuzun aptitude, domain bilgisi ve işyeri becerilerini ölçün. Kişiselleştirilmiş hazırlık raporu 20 dakikada hazır.',
      label: 'Değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'pisa-nedir-cocugunuz-nasil-hazirlanir',
    title: 'PISA Nedir, Açılımı Ne? 2025 Türkiye Sonuçları ve Hazırlık Rehberi',
    shortTitle: 'PISA Nedir ve Açılımı Ne? 2025 Türkiye Sonuçları',
    description:
      'Türkiye PISA 2025: matematik 463 — 81 ülke arasında ~36. sıra. Okuma 479 ile OECD ortalamasını geçti. PISA\'ya bireysel başvuru yapılamaz; öğrenciler MEB örneklemeyle seçilir. Çocuğunuzun OECD ortalamasına göre yeri — ücretsiz.',
    tldr: 'PISA, OECD tarafından her üç yılda bir 91 ülkede 15 yaşındaki öğrencilere uygulanan bir sınavdır. Matematik, okuma ve fen bilimlerini ölçer; OECD ortalaması yaklaşık 472–476 puan aralığındadır. Türkiye, PISA 2025\'te okumada OECD ortalamasını yakaladı; matematikte 463 ile OECD ortalaması (472) yakınında yer aldı.',

    date: '2026-09-14',
    dateModified: '2026-11-21',
    readTime: '13 dk okuma',
    tags: ['PISA', 'Uluslararası Kıyaslama', 'Akademik Değerlendirme', 'Ebeveyn Rehberi', 'LGS', 'YKS'],
    faqs: [
      { q: 'PISA nedir, pısa ne demek?', a: 'PISA (pısa), "Programme for International Student Assessment" kelimelerinin baş harflerinden oluşan bir kısaltmadır; Türkçe karşılığı "Uluslararası Öğrenci Değerlendirme Programı"dır. OECD tarafından her üç yılda bir 91 ülkede 15 yaşındaki öğrencilere uygulanan bu sınav, matematik, okuma ve fen bilimleri yetkinliklerini ölçer. "Pısa" yazımı, PISA kısaltmasının Türkçe harf kurallarına göre küçük harfle yazılmış halidir.' },
      { q: 'PISA açılımı nedir, ingilizce karşılığı ne?', a: 'PISA\'nın açılımı "Programme for International Student Assessment" — Türkçede "Uluslararası Öğrenci Değerlendirme Programı" olarak çevrilir. İngilizce açılımın her harfi: P = Programme, I = International, S = Student, A = Assessment. 1997\'de OECD bünyesinde başlatılan program, 2000\'den bu yana her üç yılda bir uygulanmaktadır.' },
      { q: 'PISA testi nedir ve kaç yılda bir yapılır?', a: 'PISA (Programme for International Student Assessment — Uluslararası Öğrenci Değerlendirme Programı), OECD tarafından her üç yılda bir düzenlenen ve 15 yaşındaki öğrencileri matematik, okuma ve fen bilimleri alanlarında değerlendiren küresel bir sınavdır. 2025 itibarıyla 91 ülkede yaklaşık 760.000 öğrenci bu sınava katılmıştır. PISA bir yarışma değil; ülkelerin eğitim sistemlerini birbirleriyle kıyaslamasına olanak tanıyan uluslararası bir kıyaslama aracıdır.' },
      { q: 'PISA sınavına nasıl girilir? Öğrenci nasıl seçilir?', a: 'PISA\'ya bireysel başvuru yapılamaz. Her katılımcı ülkede, Millî Eğitim Bakanlığı veya yetkili ulusal koordinatör, 15 yaşındaki öğrenciler arasından rastgele örnekleme yöntemiyle yaklaşık 5.000–6.000 kişilik bir grup belirler. Seçilen öğrenciler sınavı okullarında uygular. Türkiye\'den seçilen öğrencilerin haberi genellikle okul idaresi aracılığıyla ulaşır. Dolayısıyla PISA için ayrıca başvuru veya kayıt gerekmez; seçilmek tamamen örnekleme sürecine bağlıdır.' },
      { q: 'PISA puanı nedir, nasıl hesaplanır?', a: 'PISA puanı, her alanda 0–1.000 arasında bir ölçekle ifade edilir ve ortalama 500 puan olarak kalibre edilmiştir. Türkiye\'nin 2025 matematik puanı yaklaşık 463\'tür; bu, OECD ortalamasının (472) 9 puan altındadır. Puan farkları somut anlam taşır: 20 puanlık fark PISA metodolojisine göre yaklaşık bir yıllık okul eğitimine eşdeğerdir. Öğrencilerin bireysel PISA puanı yoktur; yalnızca ülke ortalamaları kamuoyuyla paylaşılır.' },
      { q: 'PISA 2026 ne zaman yapılacak?', a: 'PISA her üç yılda bir düzenlenir. 2025 döngüsü tamamlandığına göre bir sonraki PISA 2028 yılında gerçekleşecektir. "PISA 2026" olarak yapılan aramalar büyük olasılıkla 2025 sonuçlarını kastetmektedir — OECD, verileri sınav yılından yaklaşık bir yıl sonra yayımlar. 2025 sınavı Nisan–Haziran 2025\'te uygulanmış; sonuçlar 2025 yılı sonunda açıklanmıştır.' },
      { q: 'Türkiye PISA 2025\'te nasıl bir performans sergiledi?', a: 'Türkiye, PISA 2025\'te okumada OECD ortalamasını geçmiştir. Matematik puanı yaklaşık 463 (OECD ortalaması 472), okuma puanı ise 479 (OECD ortalaması 476) olarak gerçekleşmiştir. Bu sonuçlar, Türkiye\'nin okumada OECD ortalamasının üzerinde olduğunu, ancak Singapur (575) ve Japonya (536) gibi en yüksek performanslı ülkelerin gerisinde kaldığını göstermektedir. Fen bilimlerinde ise 2022\'ye göre iyileşme kaydeden az sayıdaki ülkeden biridir.' },
      { q: 'PISA\'ya hazırlanmak için evde ne yapılabilir?', a: 'PISA bir bilgi sınavı değil; edinilmiş bilgiyi gerçek yaşam problemlerine uygulama sınavıdır. Bu nedenle PISA\'ya en etkili hazırlık: günlük matematik problemleri çözmek (hesap makinesi olmadan), her gün düzenli okuma alışkanlığı oluşturmak, açık uçlu ve mantık gerektiren sorular üzerinde tartışmak ve standartlaştırılmış bir değerlendirme ile mevcut düzeyi tespit etmektir. Çocuğunuzun gerçek düzeyini bilmek, hangi alanlara odaklanmanız gerektiğini netleştirir.' },
      { q: 'PISA tarzı sorular ne demek?', a: 'PISA tarzı sorular, öğrencinin ezberden bilgi aktarması yerine bu bilgiyi gerçek yaşam bağlamına uygulamasını bekleyen sorulardır. Örneğin "6 × 7 = ?" yerine "Bir markette 6 adet ürün alan bir müşteri..." şeklinde kurgulanan alışveriş veya grafik yorumlama soruları. Bu format Türkiye\'nin ulusal sınavlarından (LGS/YKS) farklıdır; PISA\'da doğru cevap yanıtın nasıl gerekçelendirildiğine bağlıdır.' },
      { q: 'Çocuğumun PISA düzeyini ücretsiz nasıl ölçebilirim?', a: 'Eduentry, PISA ile aynı metodolojiye — madde tepki teorisi (IRT) — dayanan ücretsiz bir uyarlanabilir değerlendirme sunmaktadır. 6-17 yaş arası çocuklar matematik, İngilizce, sözel akıl yürütme ve sayısal akıl yürütme alanlarında test edilir ve ebeveynlere uluslararası kıyaslamalı bir yüzdelik dilim puanı iletilir. Kayıt gerekmez, sınav bir saatten kısa sürer.' },
      { q: 'PISA başarısı nedir, ne anlama gelir?', a: 'PISA başarısı, bir ülkenin ya da öğrencinin PISA sınavında elde ettiği ortalama puana göre belirlenen uluslararası akademik performans düzeyidir. OECD ülkeleri için ortalama başarı puanı yaklaşık 472–476\'dır. Singapur (575), Japonya (536) ve Güney Kore (524) en yüksek başarı gösteren ülkelerdir. PISA başarısı yüksek olan ülkelerin iş gücü verimliliği ve bireysel kazanç düzeyleri de istatistiksel olarak daha yüksek çıkmaktadır.' },
      { q: 'PISA okulu nedir?', a: '"PISA okulu" resmi bir terim değildir; ancak bazı bağlamlarda PISA sınavının uygulandığı okulları ifade etmek için kullanılır. PISA her ülkede belirli okullardan rastgele seçilen öğrenciler üzerinde uygulandığından, sınav bireysel okul başarısını değil ülke genelindeki eğitim sisteminin ortalama kalitesini ölçer. Bir okulun "PISA okulu" olarak seçilmesi, o okulun PISA örnekleminde yer alması anlamına gelir; özel bir statü ya da kalite belgesi değildir.' },
      { q: 'PISA sonuçları ne zaman açıklanır?', a: 'PISA sonuçları, sınavın uygulandığı yılın sonunda veya takip eden yılın başında OECD tarafından kamuoyuyla paylaşılır. PISA 2025 sınavı Nisan–Haziran 2025\'te uygulandı; sonuçlar 2025 yılı sonunda açıklandı. Bu nedenle "PISA 2026 sonuçları" araması yapanlar büyük olasılıkla PISA 2025 verilerini arıyor — OECD, verileri analiz ederek yayımlamak için genellikle 6–9 ay bekler.' },
    ],
    cta: {
      heading: 'Çocuğunuzun PISA düzeyini ücretsiz ölçün',
      body: 'Eduentry\'nin uyarlanabilir değerlendirmesi, PISA ile aynı uluslararası ölçekte standartlaştırılmış puan ve küresel yüzdelik dilim karşılaştırması sunar — 6-17 yaş için, ücretsiz.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr',
    },
  },
  {
    slug: 'pisa-2025-turkiye-sonuclari-kacinci-sirada',
    title: 'PISA 2025 Türkiye Sonuçları: Türkiye Kaçıncı Sırada?',
    shortTitle: 'PISA 2025 Türkiye Kaçıncı Sırada? Puan Tablosu',
    description: 'Türkiye PISA 2025\'te matematik 463 ile 81 ülke arasında ~36. sırada. Okuma 479 ile OECD ortalamasını geçti. Tam ülke sıralaması, Türkiye\'nin 2000\'den bu yana yolculuğu ve çocuğunuz için pratik çıkarımlar.',
    tldr: 'Türkiye, PISA 2025\'te matematik alanında 81 ülke arasında yaklaşık 36. sıradadır (463 puan, OECD ortalaması 472). Okuma alanında ise 479 puanla OECD ortalamasının (476) üzerine çıktı. Fen bilimlerinde 2022\'ye göre iyileşme kaydeden az sayıdaki ülkeden biridir. Matematikte Singapur (575) ile aradaki 112 puanlık fark yaklaşık beş yıllık öğrenme avantajına karşılık gelir.',

    date: '2026-11-21',
    dateModified: '2026-11-21',
    readTime: '10 dk okuma',
    tags: ['PISA', 'Türkiye Eğitimi', 'Uluslararası Kıyaslama', 'Akademik Değerlendirme', 'Ebeveyn Rehberi', 'LGS', 'YKS'],
    faqs: [
      { q: 'Türkiye PISA 2025\'te kaçıncı sırada?', a: 'Türkiye, PISA 2025\'te matematik alanında 81 ülke arasında yaklaşık 36. sıradadır (463 puan). Okuma alanında ise 479 puan ile OECD ortalamasının (476) üzerine çıkarak üst yarıda yer almaktadır. Fen bilimlerinde 2022\'ye kıyasla iyileşme gösteren dört ülkeden biridir — İngiltere, Slovakya ve Kosta Rika ile birlikte.' },
      { q: 'Türkiye\'nin PISA 2025 matematik puanı nedir?', a: 'Türkiye\'nin PISA 2025 matematik puanı yaklaşık 463\'tür. OECD ortalaması 472\'dir; fark 9 puan — yaklaşık yarım yıllık öğrenme açığına denk gelir. Singapur (575) ve Japonya (536) ise yaklaşık beş yıllık avantajla listenin tepesindedir. İspanya (472) ve Fransa (475) OECD ortalaması civarındadır; Türkiye her ikisinin de yakınındadır.' },
      { q: 'Türkiye\'nin PISA 2025 okuma puanı nedir?', a: 'Türkiye\'nin PISA 2025 okuma puanı yaklaşık 479\'dur; bu, OECD ortalaması 476\'nın üzerindedir. Bu olumlu bir göstergedir: Türkiye okuma alanında OECD ortalamasını geçmiş ve matematik ile okuma arasındaki dengeyi diğer birçok ülkenin tersine okuma lehine kurmuştur.' },
      { q: 'PISA 2025\'te hangi ülkeler en yüksek puanı aldı?', a: 'PISA 2025 matematik sıralamasında ilk beş: Singapur (575), Japonya (536), Güney Kore (524), Tayvan (~519), Çin Macau (~516). Avrupa\'dan İsviçre (~508) ve Estonya (~505) öne çıkıyor. OECD ortalaması 472, Türkiye 463, Suudi Arabistan 394.' },
      { q: 'Türkiye\'nin PISA\'daki tarihi performansı nasıl gelişti?', a: 'Türkiye PISA 2000\'de 476 ile bugünün OECD ortalamasının üzerinde bir puanla başladı; 2006\'ya kadar düştü ve sonra yavaş yavaş toparlandı. 2022 döngüsünde Türkiye PISA tarihindeki en iyi göreli performanslarından birini sergiledi; matematik ve okumada 2018\'e kıyasla iyileşme kaydederek OECD ortalamasına yaklaştı. 2025 döngüsü bu eğilimi sürdürmektedir.' },
      { q: 'PISA\'ya bireysel başvuru yapılabilir mi?', a: 'Hayır, PISA\'ya bireysel başvuru yapılamaz. Millî Eğitim Bakanlığı her döngüde Türkiye\'den 15 yaşındaki öğrenciler arasından rastgele örnekleme yöntemiyle yaklaşık 5.000–6.000 kişilik bir grup seçer. Seçilen öğrenciler okul idaresi aracılığıyla bilgilendirilir; özel hazırlık gerekmez.' },
      { q: 'PISA puanı ile LGS ve YKS arasındaki ilişki nedir?', a: 'PISA, LGS (Liselere Geçiş Sınavı) ve YKS\'den farklı bir şeyi ölçer. LGS ve YKS müfredat bilgisini ve soru çözme hızını ölçerken, PISA öğrenilen bilgiyi yeni ve gerçek yaşam bağlamlarına uygulama becerisini değerlendirir. Yüksek PISA puanı doğrudan yüksek LGS puanı anlamına gelmez; ancak uzun vadeli akademik başarının ve adaptif düşünce becerisinin göstergesidir.' },
      { q: 'Çocuğumun PISA ortalamasıyla nasıl karşılaştırıldığını nasıl öğrenebilirim?', a: 'Çocuğunuz PISA\'ya katılmış olmak zorunda değil. Eduentry\'nin ücretsiz adaptif değerlendirmesi, PISA ile aynı madde tepki teorisi (IRT) altyapısını kullanarak 6-17 yaş arası çocukları matematik, İngilizce, sözel ve sayısal akıl yürütme alanlarında test eder. Sonuçlar uluslararası kıyaslamalı yüzdelik dilim puanı olarak raporlanır. Kayıt gerekmez, bir saatten kısa sürer.' },
    ],
    cta: {
      heading: 'Çocuğunuz Türkiye ortalamasının neresinde?',
      body: 'Türkiye PISA 2025 matematik ortalaması 463. Çocuğunuzun bu karşılaştırmalı ölçekte nerede durduğunu ücretsiz uyarlanabilir değerlendirme ile öğrenin — 6-17 yaş, kayıt gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr',
    },
  },
  {
    slug: 'lise-staji-nasil-bulunur',
    title: 'Lise Stajı Nasıl Bulunur? Türkiye ve Yurt Dışı İçin Tam Rehber',
    shortTitle: 'Lise Stajı Nasıl Bulunur? Türkiye ve Yurt Dışı',
    description:
      'Lise öğrencisi olarak Türkiye\'de ve yurt dışında staj nasıl bulunur? Uygun sektörler, başvuru zamanı ve CV olmadan başvuru için adım adım rehber.',
    tldr: 'Türkiye\'de lise stajı için dört temel yol: okul kariyer danışmanlığı (kurumsal firmalarla resmi protokollar aracılığıyla bağlantı), doğrudan KOBİ başvurusu, LinkedIn üzerinden başvuru ve Kariyer.net ile İş Burada gibi staj platformları. Kişisel bağlantılar en yüksek dönüşüm oranına sahip yol olmaya devam ediyor.',

    date: '2026-09-14',
    dateModified: '2026-09-14',
    readTime: '9 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi', 'Lise', 'Türkiye'],
    faqs: [
      { q: 'Türkiye\'de lise öğrencileri staj yapabilir mi?', a: 'Evet. Türkiye\'de mesleki ve teknik liselerde staj yasal bir müfredat gereğidir. Genel lise öğrencileri ise gönüllü ya da gayri resmi yerleştirmelerle iş deneyimi edinebilir. Birçok orta ve büyük ölçekli şirket, özellikle yaz döneminde lise öğrencilerini kabul etmektedir. Aile çevresindeki iş bağlantıları ve okul kariyer koordinatörlükleri başvurmak için en hızlı yoldur.' },
      { q: 'Yurt dışında staj yapmak için ne gereklidir?', a: 'İngiltere\'de lise öğrencileri için "work experience" programları genellikle 14-17 yaş arasına yöneliktir ve vize gerektirmez; ancak yurt dışına çıkış için veli onayı şarttır. Uzaktan (online) stajlar ise sınır tanımaz: Springpod, Virtual Work Experience ve Bright Network gibi platformlar Türkiye\'deki öğrencilere İngiliz şirketlerinde sanal staj imkânı sunmaktadır. Temel gereksinim: orta düzey İngilizce ve internet bağlantısı.' },
      { q: 'CV olmadan staj başvurusu yapılabilir mi?', a: 'Evet — ve birçok durumda CV yerine kişisel bir e-posta daha etkilidir. Yapı şu şekilde kurulabilir: "Ben [ad], [okul]\'da [sınıf] öğrencisiyim. [Şirket] hakkında araştırma yaptım ve [spesifik alan]la ilgileniyorum. [Kısa neden]. [Tarih] arasında bir gün bile olsa şirketi ziyaret edebilir miyim?" Küçük ve orta ölçekli şirketler bu tür doğrudan, samimi taleplere büyük şirketlerden çok daha sık olumlu yanıt vermektedir.' },
      { q: 'Staj için en uygun sektörler hangileridir?', a: 'Lise öğrencileri için en erişilebilir sektörler: dijital pazarlama (sosyal medya yönetimi, içerik üretimi — teknik bilgi gerekmez), veri analitiği (Excel, temel istatistik), yazılım ve teknoloji (mantıksal düşünce yeterliyse giriş seviyesi görevler için), ve iş dünyası/finans (muhasebe firmalarının gölgeleme programları). Uzmanlık bilgisi değil merak ve sorumluluk alma isteği belirleyicidir.' },
    ],
    cta: {
      heading: 'Staj başvuruna doğrulanmış bir değerlendirme ekle',
      body: 'Eduentry\'nin ücretsiz staj hazırlık değerlendirmesi, yetenek ve alan bilginizi nesnel biçimde ölçer — deneyim eksikliğini somut verilerle telafi etmenizi sağlar.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'cocugunuzun-akademik-seviyesi-nasil-olculur',
    title: 'Çocuğunuzun Akademik Seviyesi Nasıl Ölçülür? Ücretsiz Test Rehberi',
    shortTitle: 'Çocuğunuzun Akademik Seviyesi Nasıl Ölçülür?',
    description:
      'Çocuğunuzun gerçek akademik seviyesini nasıl öğrenirsiniz? Okul notu yeterli mi? 6–17 yaş için ücretsiz, uluslararası kıyaslamalı değerlendirme.',
    tldr: 'Uluslararası akranlarla karşılaştırmanın en güvenilir yolu, büyük bir ulusal veya uluslararası örnekleme göre normlanmış standartlaştırılmış bir değerlendirmedir. Ortalama 100, standart sapma 15 olan ölçek, PISA, CAT4 ve GL Assessment\'ta kullanılan ölçekle aynıdır. Okul notları yalnızca sınıf içi sıralamayı yansıtır; standartlaştırılmış puan ise geniş dağılımdaki konumu ortaya koyar.',

    date: '2026-09-14',
    dateModified: '2026-09-14',
    readTime: '9 dk okuma',
    tags: ['Akademik Değerlendirme', 'Ücretsiz Test', 'Ebeveyn Rehberi', 'Çocuk Gelişimi', 'PISA'],
    faqs: [
      { q: 'Okul notu çocuğumun gerçek akademik seviyesini gösterir mi?', a: 'Kısmen evet, ama sınırlı ölçüde. Okul notu, öğrencinin kendi sınıfı ya da okulu içindeki göreli konumunu yansıtır — ancak ülke genelinde ya da uluslararası standartlarda nerede durduğunu göstermez. Aynı "A" notunu alan iki öğrenci, farklı okullarda ya da farklı ülkelerde oldukça farklı gerçek seviyeleri temsil edebilir. Uluslararası standartlaştırılmış bir değerlendirme, bu bağımsız ve kıyaslanabilir ölçümü sağlar.' },
      { q: 'Çocuğumun seviyesini ücretsiz nasıl öğrenebilirim?', a: 'Eduentry, 6-17 yaş arası çocuklar için tamamen ücretsiz bir uyarlanabilir değerlendirme sunar. Matematik, İngilizce, sözel akıl yürütme ve sayısal akıl yürütme alanlarını kapsar. Sınav bir saatten kısa sürer, kayıt gerekmez ve sonuçlar anında görüntülenir. Puan, PISA, İngiltere Ulusal Müfredatı ve IB standartlarına göre kalibre edilmiş bir yüzdelik dilim ile birlikte sunulur.' },
      { q: '6 yaşındaki çocuk için değerlendirme uygun mu?', a: 'Evet. Eduentry\'nin uyarlanabilir sistemi, soruları her çocuğun verdiği yanıtlara göre gerçek zamanlı olarak ayarlar — çok zor sorulardan sıkılan ya da çok kolay sorularla bunalan çocuğu önler. 6-7 yaş (KS1 / İlkokul 1-2. sınıf eşdeğeri) için tasarlanmış sorular, kelime oyunları ve görsel mantık problemleri içerir. Sınav çocuğa zorlayıcı gelsin ama bunaltmasın diye tasarlanmıştır.' },
      { q: 'Sonuçlar nasıl yorumlanmalıdır?', a: 'Eduentry puanı 100 ortalamalı, 15 standart sapmalı bir ölçekte sunulur — PISA ve CAT4 ile aynı format. 100 puan uluslararası ortalama anlamına gelir; 115 yaklaşık ilk %16, 130 ise yaklaşık ilk %2 anlamına gelir. Rapor, yalnızca toplam puanı değil; dört konu alanındaki alt puanları da göstererek hangi alanda güçlendirilmesi gerektiğini net biçimde ortaya koyar.' },
    ],
    cta: {
      heading: 'Çocuğunuzun akademik seviyesini şimdi ölçün — ücretsiz',
      body: '6-17 yaş arası çocuklar için bir saatten kısa süren uyarlanabilir değerlendirme. Uluslararası kıyaslamalı standartlaştırılmış puan ve konu bazlı detaylı rapor — kayıt gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr',
    },
  },
  {
    slug: 'pisa-2025-is-deneyimi-ogrenci-hazirliginin-anahtari',
    contentSlug: 'pisa-2025-work-experience-student-readiness',
    title: 'PISA 2025 Sonuçları: Notlar Düşüyor — Ama İş Deneyimi Cevap Olabilir',
    shortTitle: 'PISA 2025 ve İş Deneyimi: Öğrenci Hazırlığı',
    description: 'PISA 2025 rekor düşük puanlar gösteriyor. Veriler bir çözüme işaret ediyor: gerçek dünyayla erken temas, okulun öğretemediği becerileri geliştiriyor.',
    tldr: 'PISA 2025, 91 ülkede 690.000 15 yaşındaki öğrenciyi değerlendirdi. İş temelli öğrenmeyi ortaöğretime entegre eden ülkeler (Almanya, İsviçre, Avusturya) tutarlı biçimde OECD ortalamalarının üzerinde puan aldı. PISA verileri, lise dönemindeki yapılandırılmış mesleki deneyim ile fen bilimleri ve matematik performansı arasında pozitif bir korelasyon olduğunu ortaya koyuyor.',

    date: '2026-09-11',
    dateModified: '2026-09-11',
    readTime: '13 dk okuma',
    tags: ['PISA', 'Akademik Değerlendirme', 'İş Deneyimi', 'Staj', 'Kariyer Gelişimi'],
    faqs: [
      {
        q: 'PISA 2025 öğrenci performansı hakkında ne buldu?',
        a: '91 ülkede 760.000\'den fazla öğrencinin katıldığı PISA 2025, OECD ortalama puanlarının okuma, matematik ve fen bilimlerinde şimdiye kadar kaydedilen en düşük seviyelerde olduğunu ortaya koydu. Okuma puanları 2015\'ten 2025\'e 28 puan, matematik ise 22 puan düştü. Rapor ayrıca yapay zekayı ödev için kullanan (özetleme, araştırma) öğrencilerin kullanmayanlara göre yaklaşık 20 puan daha düşük puan aldığını gösteriyor.',
      },
      {
        q: 'Erken yaşta iş deneyimi neden önemlidir?',
        a: 'Erken iş deneyimi, okulların giderek daha zor öğrettiği becerileri — eleştirel düşünme, problem çözme, iletişim ve gerçek dünya karar verme — kazandırır. Araştırmalar, 16 yaşından önce mesleki deneyim kazanan öğrencilerin daha güçlü motivasyon, daha yüksek öz-yeterlilik ve daha iyi uzun vadeli kariyer sonuçları geliştirdiğini tutarlı biçimde göstermektedir.',
      },
      {
        q: 'Öğrenciler okuldayken staj nasıl yapabilir?',
        a: 'Eduentry\'nin staj değerlendirme programı, lise çağındaki 14-18 yaş arası öğrenciler için tasarlanmıştır. Öğrenciler iletişim, problem çözme ve mesleki farkındalık alanlarını ölçen 34 soruluk adaptif bir değerlendirme tamamlar, ardından kişiselleştirilmiş bir hazırlık raporu alırlar.',
      },
    ],
    cta: {
      heading: 'Öğrenciniz iş deneyimine hazır mı?',
      body: 'Eduentry\'nin ücretsiz staj hazırlık değerlendirmesi 20 dakika sürer ve öğrencilere kişiselleştirilmiş bir rapor sunar — beceri dökümü, hazırlık puanı ve eşleştirilmiş fırsatlar.',
      label: 'Staj değerlendirmesini başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'erken-yasta-is-tecrubesi-kazanmak',
    title: 'Erken Yaşta İş Tecrübesi Kazanmak: Neden Önemli ve Nasıl Başlanır?',
    shortTitle: 'Erken Yaşta İş Tecrübesi: Neden Önemli?',
    description: 'Lise yıllarında iş tecrübesi kazanmak neden bu kadar önemli? Erken başlamanın avantajları, doğru yaklaşım ve çocuğunuzu desteklemek için ebeveyn rehberi.',
    tldr: 'NACE\'nin 2023 anketine göre işverenlerin yüzde 83\'ü yeni mezun işe alımında staj deneyimini önemli buluyor; staj yapan öğrenciler mezuniyet öncesinde iş teklifi almada akranlarına kıyasla yüzde 70 daha avantajlı konumda yer alıyor (NACE, 2020). İlk deneyim için en verimli dönem 14–16 yaştır.',

    date: '2026-09-11',
    dateModified: '2026-09-11',
    readTime: '11 dk okuma',
    tags: ['İş Deneyimi', 'Kariyer Gelişimi', 'Lise', 'Staj', 'Kariyer Rehberi'],
    faqs: [
      { q: 'Kaç yaşında iş tecrübesi başlamalı?', a: '14 yaş, Birleşik Krallık\'ta yasal olarak staj başvurularının kabul edildiği başlangıç yaşıdır. Ancak iş tecrübesine hazırlık çok daha erken başlayabilir: gönüllü çalışmalar ve okul projeleri bu hazırlığın önemli parçalarıdır.' },
      { q: 'Erken yaşta iş tecrübesi akademik başarıyı olumsuz etkiler mi?', a: 'Aksine, araştırmalar iş tecrübesinin akademik motivasyonu artırdığını göstermektedir. Gençler öğrenmenin anlamını somut olarak gördükçe derslerine daha istekli yaklaşırlar.' },
      { q: 'Türkiye\'den İngiltere\'ye gelen öğrenciler iş tecrübesi bulabilir mi?', a: 'Evet. Okul koordineli programlar ve uzaktan stajlar — özellikle dijital pazarlama ve yazılım alanlarında — uluslararası öğrenciler için erişilebilir seçeneklerdir.' },
      { q: 'Çocuğum iş tecrübesi için ne kadar zaman ayırmalı?', a: 'Başlangıç için haftada 4-8 saat idealdir. Yaz tatillerinde 2-4 haftalık yoğun programlar öğrenmeyi hızlandırır.' },
      { q: 'Çocuğumun iş tecrübesinden en iyi verimi alması için ne yapabilirim?', a: 'Her hafta kısa bir refleksiyon sohbeti yapın: bu hafta ne öğrendin, ne zorlandın? Bu alışkanlık deneyimi gerçek öğrenmeye dönüştürür.' },
    ],
    cta: {
      heading: 'Çocuğunuzun staj profilini keşfedin',
      body: 'Hangi sektör en uygun? Hazırlık düzeyi nerede? Eduentry\'nin ücretsiz adaptif değerlendirmesi 20 dakikada kişiselleştirilmiş bir staj profili çıkarır.',
      label: 'Ücretsiz değerlendirme',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'stajyer-maasi-ne-kadar',
    title: 'Stajyer Maaşı Ne Kadar? Türkiye\'de Sektöre Göre Stajyer Ücretleri 2026',
    shortTitle: 'Stajyer Maaşı 2026: Sektöre Göre Ücretler',
    description:
      'Stajyerler ne kadar maaş alıyor? Türkiye\'de sektöre göre stajyer ücretleri, Ulusal Staj Programı ödemeleri ve vergi muafiyeti hakkında güncel bilgi.',
    tldr: 'Türkiye\'de ücretli stajlar genellikle asgari ücretin yüzde 30 ile yüzde 100\'ü arasında ödeme yapar; ücret sektöre ve şirket büyüklüğüne göre önemli ölçüde değişir. Meslek lisesi öğrencileri için asgari ücretin en az yüzde 30\'u yasal zorunluluktur; üniversite öncesi lise öğrencileri için böyle bir düzenleme bulunmuyor.',

    date: '2026-09-15',
    dateModified: '2026-11-06',
    readTime: '7 dk okuma',
    tags: ['Staj', 'Stajyer Maaşı', 'Kariyer Rehberi', 'Ulusal Staj', 'Lise'],
    faqs: [
      { q: 'Stajyer maaşı almak zorunlu mu?', a: 'Hayır. Türkiye\'de ve İngiltere\'de lise gönüllü stajları çoğunlukla ücretsizdir. Ancak üniversite zorunlu stajlarında ve Ulusal Staj Programı kapsamındaki pozisyonlarda ücret daha yaygındır. Staj başvurusundan önce ücret durumunu netleştirmek her zaman önerilir.' },
      { q: 'Staj ücreti almadan staj değerli mi?', a: 'Evet. Özellikle lise yaşında yapılan gönüllü stajlar, stajyer maaşından bağımsız olarak kariyer, kişisel gelişim ve üniversite başvuruları açısından büyük değer taşır. Kazanılan deneyim ve profesyonel ağ uzun vadede maddi kazancı aşar.' },
      { q: 'Staj ücreti vergi ödenmesi gerekiyor mu?', a: 'Türkiye\'de staj ücreti 18 yaşını doldurmamış öğrenciler için asgari ücretin yüzde seksenine kadar gelir vergisinden muaftır. Detaylı bilgi için bir mali müşavirle görüşmek önerilir.' },
    ],
    cta: {
      heading: 'Staja başvurmadan önce hazırlığını ölç',
      body: 'Hangi ize uygunsun? Ücretsiz 34 soruluk değerlendirmemiz 20 dakikada kişiselleştirilmiş staj hazırlık raporu sunar.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'staj-defteri-nasil-doldurulur',
    title: 'Staj Defteri Nedir, Nereden Alınır ve Nasıl Doldurulur? 2026 Rehberi',
    shortTitle: 'Staj Defteri Nasıl Doldurulur? 2026 Adım Adım Rehber + Örnek',
    description: 'Staj defteri nedir: staj süresince yürütülen faaliyetleri günlük olarak belgeleyen resmi kayıt defteridir. Zorunlu stajlarda yasal gereklilik, gönüllü stajda önerilir. Okul/bölüm sekreterliğinden ücretsiz alınır. 2026 adım adım doldurma rehberi + kim imzalar.',
    tldr: 'Staj defteri okul veya kurum formatında tutulur; genellikle günlük faaliyet kaydı, haftalık özet, öğrenilen beceriler, yönetici yorumları ve genel değerlendirme bölümlerini içerir. Genel ifadeler yerine ayrıntılı gözlem ve somut örneklere yer vermek, staj defterinin kalitesini belirleyen en önemli etkendir.',

    date: '2026-09-15',
    dateModified: '2026-11-21',
    readTime: '8 dk okuma',
    tags: ['Staj', 'Staj Defteri', 'Zorunlu Staj', 'Üniversite', 'Kariyer Rehberi', 'Lise Staj'],
    faqs: [
      { q: 'Staj dalı ne demek?', a: 'Staj dalı, staj defterinin veya resmi başvuru formunun "staj alanı / dalı" kısmında belirtilen, stajın yapıldığı mesleki alan veya uzmanlık branşıdır. Örneğin muhasebe, bilişim, elektrik, turizm ya da pazarlama gibi. Meslek liselerinde staj dalı öğrencinin okul programına bağlıdır; üniversite stajlarında ise bölüm müfredatıyla uyumlu bir dal seçilir. Staj defterine yazarken okulun veya üniversitenin belirlediği resmi dal adı kullanılmalıdır.' },
      { q: 'Staj defteri zorunlu mu?', a: 'Üniversite zorunlu stajlarında evet, zorunludur. Staj defteri olmadan zorunlu staj tamamlanmış sayılmaz ve not verilmez. Lise gönüllü stajlarında yasal bir zorunluluk yoktur ancak tutulması tavsiye edilir.' },
      { q: 'Staj defteri nereden alınır?', a: 'Bağlı olunan fakülte veya yüksekokul, okul çevresindeki kırtasiyeler, SMMM (Serbest Muhasebeci Mali Müşavirler) odaları ve bazı okullarda dijital (elektronik staj defteri) sistemleri aracılığıyla temin edilebilir.' },
      { q: 'Staj defteri kaç günde bir doldurulur?', a: 'Staj defteri her çalışma günü doldurulur. Günlük notların detaylı olması beklenir: sabah ne yapıldı, öğrenilen yeni bilgi veya beceri, kimlerle çalışıldı. Hafta sonu ve resmi tatil günlerine ait bölüm bırakılmaz.' },
      { q: 'Gönüllü stajda staj defteri doldurulur mu?', a: 'Yasal olarak zorunlu değildir. Ancak gönüllü stajda da bir staj defteri tutmak, deneyimi belgelemek ve ileride üniversite veya iş başvurularında kanıt sunmak açısından büyük avantaj sağlar. Format resmi olmak zorunda değildir; günlük bir çalışma günlüğü yeterlidir.' },
      { q: 'Staj defteri ne zaman teslim edilir?', a: 'Üniversite zorunlu stajlarında teslim tarihi genellikle staj bitiminden 2–4 hafta sonrasıdır. Birçok fakültede ekim sonu veya güz dönemi başı teslimi geçerlidir. Kesin tarih bölüm staj koordinatöründen öğrenilmelidir; geç teslim notu düşürebilir ya da stajın geçersiz sayılmasına yol açabilir.' },
      { q: 'Staj defteri kim imzalar?', a: 'Staj defteri üç kişi tarafından imzalanır: (1) öğrencinin kendisi — her günlük kaydı öğrenci imzalar, (2) staj yapılan kurumun sorumlu amiri ya da insan kaynakları yetkilisi — genellikle her hafta veya staj sonunda onaylar, (3) okul staj koordinatörü ya da danışman öğretmen — defteri teslim alırken imzalar. Kurum mührü de genellikle beklenir; imzasız veya mühürsüz defterler kabul edilmeyebilir.' },
      { q: 'Staj defteri spiral olur mu?', a: 'Evet, spiral ciltli staj defteri kullanılabilir; ancak okulun belirlediği formata uymak zorunludur. Bazı fakülteler ve meslek liseleri yalnızca kendi bastırdıkları özel format defteri kabul eder — spiral, ciltli veya dosya formatı fark etmeksizin. Başlamadan önce bölüm staj koordinatöründen veya okul sekreterliğinden kabul edilen format doğrulanmalıdır.' },
      { q: 'Staj defteri paralı mı, ücretsiz temin edilebilir mi?', a: 'Üniversitelerin çoğunda staj defteri bölüm sekreterliğinden ücretsiz veya çok düşük maliyetle (5–20 TL) temin edilir. Meslek liselerinde ise okul genellikle defteri ücretsiz dağıtır. Kırtasiyelerden satın alınan genel formatlı defterler ise 20–60 TL arasında değişebilir. Dijital (e-staj) sistemleri kullanan okullarda ek bir ücret yoktur.' },
      { q: 'Staj defterinde daksil (düzeltici) kullanılır mı?', a: 'Hayır. Resmi staj defterlerinde daksil, karalama veya silinti kabul edilmez. Yanlış yazılan bir satırın üzeri tek çizgiyle kapatılır ve yanına ya da altına doğrusu yazılır; ardından imza veya paraf atılır. Bu kural, belgenin resmi niteliğini korumak içindir. Daksil kullanılmış sayfalar staj komisyonu tarafından geçersiz sayılabilir.' },
      { q: 'Staj zarfı nereden alınır?', a: 'Staj zarfı, tamamlanan staj defterini ve ilgili belgeleri (staj formu, sigorta belgesi, not çizelgesi) okula teslim etmek için kullanılan kapalı zarftır. Fakülte veya meslek lisesi sekreterliğinden ücretsiz alınabilir. Bazı okullarda staj zarfı yerine klasör veya dosya teslimi istenmektedir; önceden ilgili birimden sorulmak en sağlıklı yoldur.' },
      { q: 'Staj fişi nedir?', a: 'Staj fişi, stajyerin kurumda hangi günlerde, kaç saat çalıştığını gösteren ve staj sorumlusu tarafından imzalanan resmi katılım belgesidir. Bazı okullarda devam çizelgesi veya devam formu olarak da adlandırılır. Staj defteriyle birlikte teslim edilmesi zorunludur; eksik ya da imzasız staj fişi stajın tamamlanmış sayılmamasına yol açabilir.' },
      { q: 'Staj devresi ne demek?', a: 'Staj devresi, özellikle meslek liselerinde kullanılan bir terimdir ve stajın yapıldığı zaman dilimini ifade eder. Örneğin yaz devresi (Haziran–Ağustos) veya güz devresi (Ekim–Ocak) gibi. Staj defterinin kapağında ya da ilgili bölümünde stajın hangi devrede yapıldığı belirtilir. Üniversite stajlarında aynı kavram için genellikle "staj dönemi" ifadesi kullanılır.' },
    ],
    cta: {
      heading: 'Staja hazır olduğundan emin misin?',
      body: 'Zorunlu stajdan önce güçlü yönlerini ve gelişim alanlarını bil. 20 dakikalık ücretsiz değerlendirme kişiselleştirilmiş bir hazırlık raporu sunar.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'staj-sigortasi-nedir',
    title: 'Staj Sigortası Nedir? Lise ve Üniversite Öğrencileri İçin Rehber',
    shortTitle: 'Staj Sigortası Nedir? Kim Öder, Neyi Kapsar?',
    description:
      'Staj sigortası 2026: zorunlu stajda devlet öder, gönüllü stajda okul öder. İş kazası + meslek hastalığı güvencesi, prim miktarı, emeklilik etkisi ve SGK sorgulaması.',
    tldr: 'Türkiye\'de stajyerler 5510 sayılı Kanun kapsamında iş kazası ve meslek hastalığı sigortası güvencesinden yararlanır. Prim ödemeleri okul aracılığıyla yapılan stajlarda devlete aittir. Stajyerler standart işçi haklarından yararlanamaz; ancak SGK güvencesi kapsamındadır.',

    date: '2026-09-15',
    dateModified: '2026-11-14',
    readTime: '7 dk okuma',
    tags: ['Staj', 'Staj Sigortası', 'Zorunlu Staj', 'Kariyer Rehberi', 'Lise'],
    faqs: [
      { q: 'Staj sigortası emekliliği etkiler mi?', a: 'Evet, bir avantaj söz konusu. Staj döneminde kısa vadeli sigorta kollarına (iş kazası ve meslek hastalığı) prim ödenir. Ancak uzun vadeli sigorta kollarına (yaşlılık, malullük, ölüm) prim yatırılmadığından staj tarihi sigorta başlangıcı olarak sayılmaz. Yine de özellikle kadınlar için emeklilik yaşı hesabında dolaylı bir avantaj sağlayabilir.' },
      { q: 'Staj sigortasını kim yaptırır?', a: 'Üniversite zorunlu stajlarında sigorta okul tarafından yaptırılır. Lise gönüllü stajlarında yükümlülük firmaya aittir. Staj başlamadan önce sigorta durumunu yazılı olarak netleştirmen her zaman önerilir.' },
      { q: 'Staj sigortası hangi riskleri kapsar?', a: 'Staj sigortası iş kazası ve meslek hastalığı sigortasını kapsar. Stajyer, staj süresince iş yerinde ya da iş yolunda geçirdiği kazalarda bu güvenceden yararlanır. Emeklilik, hastalık yardımı ve işsizlik sigortası kapsamında değildir.' },
    ],
    cta: {
      heading: 'Staj başvurusuna hazır mısın?',
      body: 'Hangi sektöre en uygunsun? Güçlü yönlerini 20 dakikada öğren — tamamen ücretsiz.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'staj-nasil-bulunur',
    title: 'Staj Nasıl Bulunur? Üniversite Öğrencileri İçin Kariyer Rehberi 2026',
    shortTitle: 'Staj Nasıl Bulunur? Üniversite Öğrencisi Rehberi',
    description:
      'Staj nasıl bulunur? Büyük firma yaz stajları için Eylül–Kasım başvuru dönemi. LinkedIn, Kariyer.net, Youthall ve doğrudan başvuru — sektöre göre takvim, motivasyon mektubu ve ilk görüşme rehberi.',
    tldr: 'Üniversite öğrencileri için staj bulmanın en verimli yolları: üniversite kariyer merkezi (kurumsal anlaşmalar aracılığıyla), LinkedIn Jobs, Kariyer.net, Youthall ve doğrudan şirket başvuruları. Büyük şirketlerin yaz stajları için başvurular sonbahar döneminde (Eylül–Kasım) açılır; rekabetçi pozisyonlar için en az 6 ay öncesinden planlamak gerekir.',

    date: '2026-09-15',
    dateModified: '2026-11-09',
    readTime: '10 dk okuma',
    tags: ['Staj', 'Staj Başvurusu', 'Kariyer Rehberi', 'Üniversite', 'Kariyer Ofisi', 'İş Dünyası'],
    faqs: [
      { q: 'Üniversite öğrencisi olarak staj için nereye başvurabilirim?', a: 'En verimli kaynaklar: üniversitenizin kariyer merkezi (şirketlerle protokol anlaşmaları çerçevesinde staj kontenjanlarını doğrudan iletir), LinkedIn Jobs, Kariyer.net ve Youthall. Büyük şirketlerin formal programları için dönemsel başvuru takvimlerine dikkat edin — çoğu, sonbahar başvurularıyla bir sonraki yaz için yerleştirme yapar.' },
      { q: 'Staj başvurusu ne zaman yapılmalı?', a: 'Zamanlama, şirket büyüklüğüne göre değişir. KPMG, büyük bankalar ve holding şirketleri gibi kurumsal yapıların yaz stajları için başvurular Eylül–Kasım döneminde açılır. Orta ölçekli şirketler için Ocak–Mart penceresi en aktif dönemdir. KOBİ ve startuplar neredeyse yıl boyu başvuru kabul eder.' },
      { q: 'Üniversite kariyer merkezi staj bulmama gerçekten yardımcı olur mu?', a: 'Evet — ve çoğu öğrenci bu kaynağı yeterince kullanmıyor. Türkiye\'deki büyük üniversitelerin kariyer merkezleri, kurumsal şirketlerle protokol anlaşmaları çerçevesinde belirli kontenjanları doğrudan öğrencilere iletir. Bu stajlar ilan edilmez; yalnızca kariyer merkezi üzerinden duyurulur.' },
      { q: 'Staj başvurusunda motivasyon mektubu gerekli mi?', a: 'Büyük şirketlerin formal programlarında neredeyse her zaman gereklidir. Motivasyon mektubunda şirketi neden seçtiğinizi ve bu stajdan spesifik olarak ne öğrenmek istediğinizi bir veya iki somut cümleyle belirtin. "Uluslararası deneyim kazanmak istiyorum" gibi genel ifadelerden kaçının.' },
      { q: 'Staj bulma için hangi siteler kullanılır?', a: 'Türkiye\'de en çok tercih edilen staj platformları: Kariyer.net (en geniş ilan havuzu), Youthall (özellikle üniversite öğrencilerine yönelik staj ve giriş seviyesi pozisyonlar), LinkedIn Jobs (uluslararası şirketler ve startup\'lar için tercih edilir), Indeed Türkiye ve Stajyer.com. Büyük holdinglerin kendi kariyer portallarını (Koç Kariyer, Sabancı Kariyer vb.) ayrıca takip etmek de önerilir.' },
      { q: 'Staj başvurusu kaç kişiye yapılmalı?', a: 'İlk tur için en az 15–20 başvuru öneririz. Staj kontenjanları sınırlıdır ve geri bildirim oranı düşüktür; bu nedenle hacim önemlidir. Önerilen yaklaşım: tercih ettiğiniz 3–4 şirkete özelleştirilmiş başvuru + 10–15 şirkete standart ama kişiselleştirilmiş başvuru. Kapak mektubunu şirkete göre küçük ufak tefek uyarlamak kalite-adet dengesini korumak için yeterlidir.' },
      { q: 'İngilizce staj ilanlarına Türk öğrenci başvurabilir mi?', a: 'Evet — özellikle çok uluslu şirketlerin Türkiye ofislerindeki staj ilanları ve uzaktan pozisyonlar Türk öğrencilere açıktır. LinkedIn\'de "internship Türkiye" veya "remote internship" araması yaparak ilanlara ulaşabilirsiniz. Bu tür pozisyonlar özgeçmişin İngilizce olmasını ve temel iletişim becerilerini gerektirir.' },
    ],
    cta: {
      heading: 'Hangi staja en uygunsun?',
      body: 'Başvurmadan önce güçlü yönlerini ve ilgi alanını bil. Eduentry\'nin ücretsiz değerlendirmesi 20 dakikada sana en uygun izi gösterir.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'yaz-staji-lise-ogrencisi',
    title: 'Yaz Stajı 2026: Lise Öğrencileri İçin Fırsatlar ve Başvuru Taktikleri',
    shortTitle: 'Yaz Stajı 2026: Fırsatlar ve Başvuru Taktikleri',
    description:
      'Yaz tatilini staj fırsatına çevirmek isteyenler için: başvuru takvimleri, hangi sektörler yaz programı sunuyor, uzaktan seçenekler ve pratik başvuru taktikleri.',
    tldr: 'Türkiye\'de lise öğrencileri için yaz stajı başvuruları genellikle Şubat–Nisan döneminde yapılır; stajlar Haziran–Ağustos aylarında gerçekleşir. Büyük şirketlerin yaz programları Ekim–Kasım\'da başvuruya açılır. Yerel ajanslar ve KOBİ\'ler resmi program olmaksızın daha esnek başvuru kabul ediyor.',

    date: '2026-09-15',
    dateModified: '2026-11-06',
    readTime: '8 dk okuma',
    tags: ['Staj', 'Yaz Stajı', 'Kariyer Rehberi', 'Lise', 'İş Deneyimi'],
    faqs: [
      { q: 'Yaz stajı için ne zaman başvurmalıyım?', a: 'Büyük şirketlerin yaz programları için başvurular genellikle Ocak-Mart aylarında açılır ve hızla dolup taşar. Daha küçük şirketler yıl boyunca başvuru kabul eder. İdeal yaklaşım: büyük programlar için 6-8 ay öncesinden başvurmak, yerel şirketler için ise Mart-Mayıs penceresi kullanmak.' },
      { q: 'Kaç haftalık bir yaz stajı anlamlıdır?', a: 'Araştırmalar en az 2 haftalık yapılandırılmış stajların ölçülebilir gelişimsel etki bıraktığını gösteriyor. 4 hafta ise bir projeye katkı sağlama ve gerçek referans geliştirme açısından ideal süredir.' },
      { q: 'Uzaktan yaz stajı gerçek staj sayılır mı?', a: 'Evet. Özellikle teknoloji, dijital pazarlama ve veri analitiği alanlarında uzaktan stajlar işverenler tarafından giderek daha fazla değer görüyor. Yönetilen bir proje, gerçek geri bildirim ve düzenli toplantılar içeriyorsa uzaktan ya da yüz yüze olması önemini değiştirmiyor.' },
      { q: 'Yurt dışında yaz stajı yapabilir miyim?', a: 'Evet, özellikle İngiltere ve AB ülkelerinde lise öğrencilerine yönelik programlar mevcuttur. Vizeler ve yasal gereklilikler ülkeye göre değişir, bu nedenle öncesinde araştırma yapman önemlidir.' },
    ],
    cta: {
      heading: 'Yaz stajına hazır mısın?',
      body: 'Hangi ize başvuracağını bilmiyorsan, önce güçlü yönlerini ölç. 20 dakikalık ücretsiz değerlendirmemiz hangi sektöre uygun olduğunu net biçimde gösterir.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'pisa-nedir-is-hayatini-sekillendiren-sinav',
    title: 'PISA 2025 Türkiye Sıralaması: Matematik ve Okuma Kariyeri Nasıl Etkiler?',
    shortTitle: 'PISA Nedir? 2025 Türkiye Sıralaması ve Kariyere Etkisi',
    description:
      'Türkiye PISA 2025: okuma 479 ile 81 ülke arasında üst yarıda, OECD ort. 476. Matematik 463 (OECD: 472). PISA\'nın ölçtüğü sayısal muhakeme ve okuma becerileri gelecekteki kariyer fırsatlarını nasıl şekillendiriyor — verilerle.',
    tldr: 'PISA, OECD\'nin her üç yılda bir 91 ülkede 15 yaşındaki öğrencilere uyguladığı bir değerlendirme programıdır. Matematik, okuma ve fen bilimlerini ölçer; OECD ortalaması yaklaşık 472–476 puan civarındadır. PISA\'nın ölçtüğü beceriler — sayısal muhakeme, okuduğunu anlama ve problem çözme — günümüz iş dünyasının en çok aradığı yetkinliklerle örtüşüyor.',

    date: '2026-09-21',
    dateModified: '2026-11-21',
    readTime: '11 dk okuma',
    tags: ['PISA', 'Kariyer Gelişimi', 'Akademik Değerlendirme', 'Staj', 'Ebeveyn Rehberi'],
    faqs: [
      {
        q: 'PISA nedir, kaç yılda bir yapılır?',
        a: 'PISA (Programme for International Student Assessment — Uluslararası Öğrenci Değerlendirme Programı), OECD tarafından her üç yılda bir 91 ülkede 15 yaşındaki öğrencilere uygulanan küresel bir değerlendirmedir. Matematik, okuma ve fen bilimleri alanlarını ölçer; 2025 itibarıyla hesaplamalı problem çözme de eklenmiştir. PISA bir yarışma değil; ülkelerin eğitim sistemlerini uluslararası ölçekte kıyaslamasına olanak tanıyan en yetkili araçtır.',
      },
      {
        q: 'PISA 2025 nedir ve Türkiye nasıl bir sonuç aldı?',
        a: 'PISA 2025, 91 ülkede yaklaşık 690.000 öğrencinin katıldığı en güncel değerlendirme döngüsüdür. Sonuçlar 2026 başında açıklandı. Türkiye bu döngüde matematik, okuma ve fen bilimlerinin üçünde de 2022\'ye kıyasla ilerleme kaydetti — bu başarıyı gösteren az sayıda ülkeden biri. Okuma ve fen bilimlerinde OECD ortalamasının üzerinde, matematikte ise OECD ortalamasına yakın puan aldı. Bununla birlikte hesaplamalı problem çözme alanında OECD ortalamasının altında kaldı.',
      },
      {
        q: 'PISA 2026 nedir?',
        a: 'PISA 2026 diye bir sınav yoktur. PISA üç yılda bir yapılır: önceki döngü PISA 2022, sonuncusu PISA 2025\'tir. PISA 2025 sonuçları 2026 yılında kamuoyuyla paylaşıldığından "PISA 2026" araması yapan birçok kişi aslında bu sonuçlara ulaşmaya çalışıyor. Bir sonraki döngü PISA 2028 olacak.',
      },
      {
        q: 'PISA başarısı iş hayatında gerçekten fark yaratıyor mu?',
        a: 'Doğrudan değil, dolaylı ama güçlü biçimde. PISA\'nın ölçtüğü beceriler — bilgiyi gerçek sorunlara uygulama, metin anlama ve kritik düşünme — tam olarak işverenlerin aradığı yetkinliklerdir. Araştırmalar, PISA\'da daha yüksek puan alan ülkelerin ortalama iş gücü verimliliğinin ve bireysel kazançların da daha yüksek olduğunu gösteriyor. PISA puanı kariyer garantisi değil; çocuğunuzun ne kadar sağlam bir temel üzerine inşa ettiğinin bir ölçüsü.',
      },
      {
        q: 'Çocuğumu PISA\'ya nasıl hazırlayabilirim?',
        a: 'PISA bilgi ezberini değil, bilginin uygulanmasını ölçer. Bu yüzden en etkili hazırlık günlük okuma alışkanlığı, hesap makinesi olmadan gerçek yaşam matematik problemleri ve açık uçlu tartışmalardır. Bunların ötesinde: gerçek dünya bağlamında problem çözme deneyimi — yani staj ve iş deneyimi — PISA\'nın ölçtüğü yetkinlikleri en doğal biçimde geliştiren ortamdır.',
      },
    ],
    cta: {
      heading: 'PISA\'nın ölçtüğü becerileri hayata geçirin',
      body: 'Lise öğrencileri için ücretsiz 34 soruluk uyarlanabilir staj hazırlık değerlendirmesi. Aptitude, alan bilgisi ve iş yeri becerileri açısından kişiselleştirilmiş rapor — PISA\'nın önemsediği yetkinliklerin gerçek dünyadaki karşılığı.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'staja-hazirlik-guclu-yonlerini-bul',
    title: 'Staja Başvurmadan Önce: Güçlü Yönlerini Nasıl Keşfedersin?',
    shortTitle: 'Staj İçin Güçlü Yönlerini Keşfet',
    description:
      'En çok hangi sektöre uygunsun? İşverenlerin gerçekten aradığı beceriler neler? Staj başvurusuna geçmeden önce kendinini değerlendirmenin sistematik yolu.',
    tldr: 'Staj hazırlığı değerlendirmeleri dört boyutu ölçer: genel yetenek (sözel ve sayısal muhakeme), alan bilgisi (sektöre özgü kavramlar), iş yeri becerileri (durumsal yargı) ve ilgi profili. Her boyuttaki güçlü sonuç, adayın başvuru sürecinde somut yetkinlik kanıtı sunmasına olanak tanır.',

    date: '2026-09-15',
    dateModified: '2026-09-19',
    readTime: '7 dk okuma',
    tags: ['Staj', 'Öz Değerlendirme', 'Kariyer Rehberi', 'Staj Hazırlığı', 'Lise'],
    faqs: [
      { q: 'Hangi staj izinin bana uygun olduğunu nasıl bilebilirim?', a: 'Kendi kendine sormaya başlayabileceğin üç soru: Boş zamanımda hangi tür problemleri çözmeyi seviyorum? Okulda hangi dersler bana en anlamlı geliyor? Bir iş yerinde hangi tür görevler enerjimi artırır? Bu sorulara dürüst cevaplar çoğunlukla sektörü işaret eder. Bunu sistematik hale getirmek için Eduentry\'nin uyarlanabilir değerlendirmesini kullanabilirsin.' },
      { q: 'İşverenler lise öğrencisinden hangi becerileri bekler?', a: 'İşverenler birincil teknik bilgi değil, öğrenmeye hazır olma ve temel iş yeri becerilerini arar: dakiklik ve sorumluluk alma, yazılı iletişim (net e-posta yazmak), soru sorma cesareti ve görevleri teslim etme güvenilirliği. Bu beceriler eğitimle geliştirilebilir.' },
      { q: 'Değerlendirme sonuçlarımı staj başvurumda kullanabilir miyim?', a: 'Evet. Hazırlık raporun, başvuru mektubunda veya mülakatta spesifik biçimde atıfta bulunabileceğin somut veriler içerir. İşverenler kendi güçlü yönlerini bilinçli olarak ifade edebilen adayları tercih ediyor.' },
      { q: 'Değerlendirme sonucum düşük çıkarsa ne yapmalıyım?', a: 'Düşük bir sonuç bir engel değil, bir yol haritasıdır. Rapordaki gelişim alanlarını görün ve başvurmadan önce o alanlarda kasıtlı pratik yapın. Birçok öğrenci ikinci bir değerlendirmede belirgin ilerleme kaydediyor.' },
    ],
    cta: {
      heading: 'Güçlü yönlerini ölç, doğru staja başvur',
      body: '34 soruluk ücretsiz uyarlanabilir değerlendirme. Hangi ize uygun olduğunu, nerede güçlü nerede gelişim alanın olduğunu anında öğren.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'uluslararasi-staj-programlari',
    contentSlug: 'international-internship-programs-tr',
    title: 'Yurtdışı Staj 2026: Erasmus+, AIESEC, IAESTE — Türk Öğrenciler İçin Tam Rehber',
    shortTitle: 'Yurtdışı Staj 2026: Erasmus+, AIESEC, IAESTE Başvurusu',
    description:
      'Yurtdışı staj 2026: Erasmus+ (Avrupa hibeleri), AIESEC (küresel değişim), IAESTE (fen-mühendislik). Başvurular 6–12 ay öncesinden yapılır — lise ve üniversite öğrencileri için şartlar ve takvim.',
    tldr: 'Yurtdışı staj için başlıca fırsatlar: AIESEC (öğrenci liderliğinde küresel staj değişimi), Erasmus+ (Avrupa çalışma yerleştirme hibeleri), IAESTE (fen ve mühendislikte uluslararası değişim), Microsoft TEALS, Google STEP ve Amazon Future Engineer gibi çok uluslu şirket programları. Başvurular genellikle 6–12 ay öncesinden yapılır.',

    date: '2026-09-21',
    dateModified: '2026-10-28',
    readTime: '11 dk okuma',
    tags: ['Yurtdışı Staj', 'Uluslararası Staj', 'Erasmus', 'Staj Başvurusu', 'Yurt Dışında Staj', 'Kariyer Gelişimi', 'Uluslararası Staj Programı'],
    faqs: [
      {
        q: 'Yurtdışı staj nasıl bulunur?',
        a: 'Yurtdışı staj bulmak için dört temel yol var: (1) Erasmus+ — üniversitenizin Erasmus ofisi aracılığıyla Avrupa\'daki kurumlara başvurun; (2) AIESEC ve IAESTE — öğrenci örgütlerinin eşleştirme platformları üzerinden başvurun; (3) Doğrudan şirket başvurusu — LinkedIn\'de "internship" anahtar kelimesiyle hedef ülkede arama yapın; (4) Uzaktan staj programları — coğrafi kısıtlama olmaksızın Magenta Networks Global Career Fellowship gibi yapılandırılmış programlara katılın. Lise öğrencileri için en erişilebilir yol uzaktan ve özel sektör programlarıdır.',
      },
      {
        q: 'Yurtdışı staj maaşlı mı?',
        a: 'Duruma göre değişir. Erasmus+ bursları ücret değil; Avrupa\'daki yaşam giderlerini kısmen karşılamak için aylık 300–600 € hibe sağlar. IAESTE teknik stajları genellikle ev sahibi kurumun belirlediği harçlık içerir. Özel şirket stajları ise ülkeye ve sektöre göre ücretli veya ücretsiz olabilir; İngiltere\'de ulusal asgari ücret koruması stajyerlere de uygulanır. Uzaktan programların büyük çoğunluğu ücretsizdir ancak sertifika ve referans mektubu sağlar.',
      },
      {
        q: 'Uluslararası staj başvurusu nasıl yapılır?',
        a: 'Programa göre değişir. Erasmus+ için üniversitenizin Erasmus ofisine başvurarak motivasyon mektubu, transkript ve dil sertifikası sunmanız gerekir. Asgari GPA genellikle 2.5–3.0 bandındadır. IAESTE ve AIESEC gibi öğrenci örgütleri ise çevrimiçi başvuru, mülakat ve eşleştirme süreciyle işler. Tüm programlarda ortak unsur: başvuru öncesi hazırlanmış bir CV, motivasyon mektubu ve yetkinlik kanıtı.',
      },
      {
        q: 'Erasmus staj bursuna kimler başvurabilir?',
        a: 'Erasmus+ KA131 staj hareketliliğinden yararlanmak için Türkiye\'de bir yükseköğretim kurumuna kayıtlı olmak, en az birinci sınıfı tamamlamış olmak ve kurumun Erasmus Beyannamesi sahibi olması gerekir. Lise öğrencileri Erasmus+ KA131\'e doğrudan başvuramaz; ancak KA210 proje tabanlı programları ve bazı AB pilot şemaları 16 yaş üstü öğrencilere açık olabilir.',
      },
      {
        q: 'Yurt dışı staj için hangi belgeler gerekir?',
        a: 'Temel belgeler: geçerli pasaport (staj bitiş tarihinden en az 6 ay geçerli), güncel CV (Europass formatı tercih edilir), motivasyon mektubu, akademik transkript, dil sertifikası (IELTS/TOEFL veya eşdeğeri), referans mektubu ve varsa staj anlaşması (Learning Agreement). Sağlık sigortası ve vize bazı ülkeler için zorunludur.',
      },
      {
        q: 'Lise öğrencileri yurt dışında staj yapabilir mi?',
        a: 'Evet. Erasmus+ KA131 doğrudan lise öğrencilerine kapalı olsa da birkaç alternatif yol var: AIESEC\'in lise programları, British Council\'ın değişim şemaları, uluslararası okul ortaklıkları ve özel sektör programları (örneğin Magenta Networks gibi şirketlerin Global Career Fellowship gibi uzaktan staj programları). 14–17 yaş arası için bu özel programlar genellikle tek yapılandırılmış seçenektir.',
      },
      {
        q: 'Uluslararası staj için İngilizce seviyesi ne olmalı?',
        a: 'Çoğu yurt dışı staj için B2 seviyesi (IELTS 5.5–6.0 veya eşdeğeri) minimum kabul görür. İngiltere, ABD ve Avustralya\'daki finans ve teknoloji şirketleri C1 talep eder. Ancak bazı Avrupa ülkelerinde (Almanya, Hollanda, İskandinav ülkeleri) İngilizce ile B2 düzeyinde çalışmak mümkündür. Başvurmadan önce hedef şirketin dil gereksinimini doğrulayın.',
      },
      {
        q: 'Staj değerlendirmesi uluslararası başvurulara nasıl katkı sağlar?',
        a: 'Uluslararası staj programlarında rekabet yüksektir ve çoğu başvuru motivasyon mektubuna dayanır. Doğrulanmış bir değerlendirme skoru — yetenek, alan bilgisi ve iş yeri becerilerini ölçen — başvuru dosyasına somut bir kanıt katmanı ekler. "Yetkinim" demek yerine bağımsız bir kurum tarafından ölçüldüğünü göstermiş olursunuz.',
      },
    ],
    cta: {
      heading: 'Uluslararası staja hazır mısın?',
      body: '34 soruluk ücretsiz uyarlanabilir değerlendirme ile yetkinliklerini ölç. Yurt dışı başvuru dosyana somut bir güç katmanı ekle — kişiselleştirilmiş hazırlık raporu ile.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'cocugunuzun-guclu-zayif-yonleri-liseye-hazirlik',
    contentSlug: 'understanding-child-strengths-weaknesses-high-school',
    title: 'Çocuğun Güçlü ve Zayıf Yönleri Nelerdir? Lise Hazırlığı İçin Bilişsel Profil Rehberi',
    shortTitle: 'Lise Hazırlığı: Çocuğunuzun Güçlü ve Zayıf Yönleri',
    description:
      'Çocuğun güçlü ve zayıf yönleri ücretsiz adaptif testle belirlenir — okul notları değil. Sözel, sayısal ve uzamsal alanlarda lise hazırlığı için bilişsel profil.',
    tldr: 'Okul notları, öğrencilerin sınıf içindeki göreli başarısını ölçer — ancak altta yatan bilişsel profili ortaya koymaz. Sözel akıl yürütme, sayısal yetenek, çalışan bellek ve uzamsal beceri alanlarındaki güçlü ve zayıf yönleri lise öncesinde belirlemek, ebeveynlere ve öğretmenlere belirsiz bir karne yerine somut bir yol haritası sunar.',

    date: '2026-09-27',
    dateModified: '2026-11-04',
    readTime: '12 dk okuma',
    tags: ['Akademik Değerlendirme', 'Çocuk Gelişimi', 'Lise Hazırlığı', 'Bilişsel Profil'],
    faqs: [
      {
        q: 'Bilişsel profil nedir ve okul notundan farkı nedir?',
        a: 'Bilişsel profil, bir öğrencinin sözel akıl yürütme, sayısal yetenek, çalışan bellek ve uzamsal düşünme gibi temel bilişsel alanlardaki göreli güç ve zayıflıklarını gösterir. Okul notu bir müfredata göre sınıf içi başarıyı yansıtırken bilişsel profil, o başarının altında yatan işlem kapasitesini ortaya koyar. Aynı notu alan iki öğrencinin tamamen farklı bilişsel profilleri olabilir.',
      },
      {
        q: 'LGS\'ye hazırlık için bilişsel profil neden önemlidir?',
        a: 'LGS, sözel akıl yürütme, sayısal muhakeme ve sözel olmayan problem çözmeyi doğrudan ölçer — bunlar tam da bilişsel profilin belirlediği alanlardır. 7. veya 8. sınıfta başlayan LGS hazırlığı genellikle ilk kez bu alanlarda sistematik zayıflıkları ortaya çıkarır. Bu tespiti 5–6. sınıfta yapmak, reaktif değil proaktif müdahaleye olanak tanır.',
      },
      {
        q: 'Akışkan zeka ile kristalize zeka arasındaki fark nedir?',
        a: 'Akışkan zeka, daha önce öğrenilmemiş sorunları çözme kapasitesini ifade eder — yeni kalıpları tanıma ve mantıksal çıkarım yapma becerisi. Kristalize zeka ise öğrenme ve deneyimle biriken bilgi ve becerileri kapsar. LGS açısından bakıldığında her ikisi de önemlidir; ancak uzun vadeli akademik esnekliği en iyi öngören akışkan zekadır.',
      },
      {
        q: 'Çalışan bellek zayıflığı lise hazırlığını nasıl etkiler?',
        a: 'Çalışan bellek, zihinsel olarak bilgiyi geçici olarak tutup aynı anda işleme kapasitesidir. Zayıf çalışan belleği olan öğrenciler çok adımlı matematik problemlerinde, uzun metinleri takip etmede ve yeni kavramları eski bilgiyle ilişkilendirmede zorlanır. LGS\'deki karmaşık soru yapıları bu kapasiteyi doğrudan test eder. Erken tespit edildiğinde parçalama ve dışsallaştırma stratejileriyle ciddi biçimde desteklenebilir.',
      },
      {
        q: 'Evde bilişsel profili belirlemek için ne yapılabilir?',
        a: 'Gözlem, birincil araçtır. Sözel güç: hikâye anlatımında zenginlik, kelime oyunlarında ustalık, dil oyunlarına ilgi. Sayısal güç: zihinsel hesaplama hızı, kalıp fark etme, strateji oyunlarından zevk alma. Uzamsal güç: harita okuma, üç boyutlu zihinsel döndürme, mekanik sistemleri anlama. Çalışan bellek: çok adımlı talimatları takip etme, zihinsel hazır bulunuşluk. Resmi değerlendirme bu gözlemleri onaylar ve ölçer.',
      },
      {
        q: 'Bir çocuğun zayıf yönleri nelerdir, nasıl anlaşılır?',
        a: 'Akademik zayıf yönler dört alanda kümelenir: sözel akıl yürütme (okuma anlama güçlüğü, kelime dağarcığı sınırlılığı), sayısal akıl yürütme (çok adımlı problemlerde kaybolma, kalıp görememe), uzamsal düşünme (geometri, grafik okuma veya üç boyutlu görselleştirmede zorlanma) ve çalışan bellek (karmaşık yönergeleri takip edememe, birden fazla bilgiyi aynı anda tutamama). Adaptif değerlendirme, bu alanların her birini bağımsız ölçerek hangi alanda desteğe ihtiyaç olduğunu net biçimde ortaya koyar.',
      },
      {
        q: 'Güçlü ve zayıf yönler örnek olarak neler sayılabilir?',
        a: 'Güçlü yön örnekleri: kelimelerle çabuk anlam kurma (sözel güç), sayılarla örüntü görme (sayısal güç), zihinsel şekil döndürme (uzamsal güç), uzun talimatları takip edebilme (çalışan bellek). Zayıf yön örnekleri: uzun paragrafları anlayamama, çarpım tablosunu hata yapmadan uygulayamama, geometrik şekil sorularında hata oranının yüksek olması. Bu örnekler tanımlayıcıdır; standartlaştırılmış bir değerlendirme bu örüntüleri nesnel puana dönüştürür.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun bilişsel profilini keşfedin — ücretsiz',
      body: 'Eduentry\'nin uyarlanabilir akademik değerlendirmesi, sözel, sayısal, çalışan bellek ve uzamsal becerileri uluslararası akranlarla kıyaslar. Bir saatten kısa sürer. Kayıt gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'yapay-zekanin-alamayacagi-65-meslek',
    contentSlug: '65-jobs-ai-cannot-automate',
    title: 'Yapay Zekanın Alamayacağı Meslekler: %0 Otomasyon Riski Taşıyan 65 Kariyer',
    shortTitle: 'Yapay Zekanın Alamayacağı Meslekler: 65 Kariyer Tam Liste',
    description: '%0 otomasyon riski taşıyan 65 mesleğin tam listesi: sağlık, yaratıcı alanlar ve mühendislik. Dünya Ekonomik Forumu verileri — çocuğunuz için YKS\'de hangi bölüm, hangi kariyer.',
    tldr: 'ABD Çalışma İstatistikleri Bürosu verileri ve otomasyon olasılığı analizine göre 65 meslek %0,0 otomasyon olasılığı taşıyor. Bu meslekler dört ortak özelliği paylaşıyor: duygusal zeka, ortamı okuma becerisi, yaratıcı çalışma ve yüksek günlük görev değişkenliği. Sağlık en büyük kategoriyi oluşturuyor; uzman hemşirelik 2034\'e kadar %40 büyümesi bekleniyor.',
    date: '2026-09-28',
    dateModified: '2026-11-14',
    readTime: '11 dk okuma',
    tags: ['Geleceğin Meslekleri', 'Kariyer Planlaması', 'Yapay Zeka ve Eğitim', 'Çocuk Gelişimi'],
    faqs: [
      {
        q: 'Hangi meslekler yapay zekadan tamamen güvende?',
        a: 'ABD Çalışma İstatistikleri Bürosu verileri ve otomasyon olasılığı analizine göre 65 meslek %0,0 otomasyon olasılığı taşıyor. Bu meslekler sağlık (en büyük grup), eğitim, yaratıcı ve kişisel hizmetler, mühendislik ve tasarım, kamu güvenliği ve yönetim alanlarında yayılıyor. Ortak özellikleri duygusal zeka, fiziksel yargı, yaratıcı karar alma veya yapay zekanın taklit edemeyeceği insan ilişkilerine dayanmaları.',
      },
      {
        q: 'Sağlık sektörü gerçekten yapay zekadan güvende mi?',
        a: 'Sağlık, yapay zekaya karşı dirençli mesleklerin en büyük kategorisini oluşturuyor. Yapay zeka teşhis, görüntüleme analizi ve idari işlerde yardımcı olsa da klinik pratiğin özü — hastayla güven oluşturma, baskı altında nüanslı kararlar alma, belirsiz semptomları bütünsel bağlamda yorumlama ve elle müdahalenin fiziksel gerçekliği — yapay zekayla değiştirilemez. Uzman hemşireler 2034\'e kadar %40 büyümesi ve 129.210 dolar medyan maaşla öne çıkıyor.',
      },
      {
        q: 'YKS\'de hangi bölümler bu mesleklere kapı açıyor?',
        a: 'Sağlık mesleklerinin tamamı için tıp, eczacılık, hemşirelik, psikoloji ve fizyoterapi bölümleri temel giriş noktaları. Mühendislik ve tasarım meslekleri için inşaat, biyomedikal ve çevre mühendisliği bölümleri. Yaratıcı meslekler için güzel sanatlar, iç mimarlık ve sahne sanatları. TYT\'de biyoloji, kimya ve matematik güçlü performansı bu hedeflerin tamamına ulaşmayı destekliyor.',
      },
    ],
    cta: {
      heading: 'Çocuğunuz geleceğe ne kadar hazır?',
      body: 'Eduentry\'nin ücretsiz uyarlanabilir değerlendirmesi, çocuğunuzun sözel akıl yürütme, sayısal beceri ve problem çözme performansını uluslararası akranlarıyla karşılaştırıyor — güçlü yönlerinin tam olarak nerede yattığını gösteriyor.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'oecd-ergen-is-deneyimi-kariyer-sonuclari',
    contentSlug: 'oecd-teenage-work-experience-career-outcomes',
    title: 'OECD Araştırması: Erken Yaşta İş Deneyiminin Kariyer Üzerindeki Gizli Gücü',
    shortTitle: 'Erken İş Deneyiminin Faydaları: OECD Araştırması Ne Diyor?',
    description: '16 yaşından önce iş deneyimi kazanan gençler yetişkinlikte %5–10 daha fazla kazanıyor. OECD\'nin 47 çalışmalık verisi ve velilerin yapabilecekleri.',
    tldr: 'OECD\'nin incelediği 47 boylamsal çalışmanın 40\'ında, okul destekli iş deneyimi olan öğrencilerin yetişkinlikte daha iyi istihdam sonuçları elde ettiği görülmüştür. Erken iş deneyimi yaşayanlar yetişkinlikte %5–10 daha fazla kazanmaktadır. Ancak İspanya, İtalya ve Brezilya\'da gençlerin yaklaşık %50\'si 15 yaşına kadar hiç iş deneyimi edinmemiştir.',
    date: '2026-09-30',
    readTime: '10 dk okuma',
    tags: ['İş Deneyimi', 'Staj', 'Kariyer Gelişimi', 'OECD Araştırması', 'Öğrenci Becerileri'],
    faqs: [
      {
        q: 'OECD araştırması ergen iş deneyimi hakkında ne söylüyor?',
        a: 'OECD\'nin incelediği 47 boylamsal çalışmanın 40\'ı, okul destekli iş deneyimine katılan öğrencilerin katılmayanlara kıyasla yetişkinlikte daha iyi istihdam sonuçları elde ettiğini ortaya koyuyor. Aynı araştırma, erken iş deneyiminin %5–10 oranında bir kazanç primi sağladığını gösteriyor.',
      },
      {
        q: '15 yaşından önce iş deneyimi olmayan genç sayısı ne kadar?',
        a: 'OECD, ülkeler arasında önemli farklılıklar saptadı. İspanya, İtalya ve Brezilya\'da gençlerin yaklaşık %50\'si 15 yaşına kadar hiç iş deneyimi edinmemiştir. Avustralya, Bulgaristan, Litvanya, Polonya, Sırbistan ve Slovakya\'da ise bu oran yaklaşık %25\'tir. Erişim fırsatları bireysel yetenek ya da hırstan çok aile bağlantılarıyla ilişkilidir.',
      },
      {
        q: 'İş deneyiminde cinsiyet farkı var mı?',
        a: 'Evet. OECD, kız öğrencilerin erkek öğrencilere kıyasla iş deneyimine katılma olasılığının önemli ölçüde daha düşük olduğunu tespit etti. Bu fark, erişimde yaşanan engelleri yansıtıyor; deneyim edinen kızların sonuçları erkeklerle karşılaştırılabilir düzeyde ya da daha iyi.',
      },
      {
        q: 'Çocuğum aile bağlantısı olmadan nasıl iş deneyimi bulabilir?',
        a: 'Okullar ve yapılandırılmış programlar bu erişim açığını kapatır. Eduentry\'nin ücretsiz staj hazırlık değerlendirmesi, öğrencilerin güçlü oldukları kariyer alanını belirlemelerine yardımcı olur, işverenlerle paylaşabilecekleri kişiselleştirilmiş bir rapor üretir ve bağlantı eksikliğinden kaynaklanan CV boşluklarını nesnel bir yeterlilik belgesiyle kapatır.',
      },
      {
        q: 'Gençler kaç yaşında iş deneyimi edinmeye başlamalı?',
        a: 'OECD verilerine göre en güçlü etkiler 14–16 yaş arasında yapılandırılmış iş deneyimi kazananlar için gözlemleniyor. Tek bir haftalık anlamlı bir iş deneyimi bile kariyer netliğini değiştirmeye ve yetişkinliğe taşınan profesyonel beceriler geliştirmeye yetebiliyor.',
      },
      {
        q: 'İş deneyimi gençlerde hangi becerileri geliştiriyor?',
        a: 'OECD araştırmasına göre okul destekli iş deneyimi; gerçek bağlamda teknik beceriler, profesyonel iletişim, baskı altında takım çalışması ve kariyer yönü netliği kazandırıyor — bunlar formal eğitimin nadiren sağladığı yetkinlikler. Öğrenciler ayrıca işverenlerin öz beyan edilen niteliklerden çok değer verdiği CV kanıtları da elde ediyor.',
      },
      {
        q: 'İş deneyimi üniversiteye girişe yardımcı olur mu?',
        a: 'Evet. İş deneyimi; girişimcilik, gerçek dünya becerisi ve kariyer yönü gibi rekabetçi üniversitelerin not kartının ötesinde aktif olarak aradığı nitelikleri sergilediğinden başvuruları güçlendirir. Ayrıca öğrencilerin gerçek ilgi alanlarıyla daha uyumlu bölümler seçmelerine yardımcı olarak ileride bölüm değiştirme ihtimalini azaltır.',
      },
    ],
    cta: {
      heading: 'Çocuğunuz iş deneyimine hazır mı?',
      body: 'Eduentry\'nin ücretsiz staj hazırlık değerlendirmesi 20 dakika sürer ve çocuğunuzun tam olarak nerede durduğunu gösterir — yetenek, alan bilgisi ve profesyonel beceriler — başvurularında kullanabileceği kişiselleştirilmiş bir raporla.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'oecd-ergen-yari-zamanli-calisma-faydalari',
    contentSlug: 'oecd-teenage-part-time-work-benefits',
    title: 'Gençler İçin Yarı Zamanlı İş: OECD Destekli Faydalar ve En İyi Nasıl Değerlendirilir',
    shortTitle: 'Gençler İçin Yarı Zamanlı İş Faydaları: OECD Araştırması',
    description: 'OECD: okul döneminde yarı zamanlı çalışma finansal okuryazarlık, kariyer güveni ve mesleki beceri kazandırır. Veriler ne diyor, nasıl değerlendirilir?',
    tldr: 'OECD araştırması, haftada yaklaşık 15 saate kadar çalışan öğrencilerin daha güçlü mesleki beceriler, daha yüksek kariyer güveni ve daha büyük finansal okuryazarlık geliştirdiğini gösteriyor. Anahtar faktörler denetim, kariyer alaka düzeyi ve üretken saat aralıklarında kalmaktır.',
    date: '2026-10-01',
    readTime: '9 dk okuma',
    tags: ['Yarı Zamanlı İş', 'Genç İstihdamı', 'Kariyer Gelişimi', 'OECD Araştırması', 'Öğrenci Becerileri'],
    faqs: [
      {
        q: 'Gençler için yarı zamanlı çalışmanın faydaları nelerdir?',
        a: 'OECD araştırması beş temel fayda tanımlar: gerçek parayla finansal okuryazarlık, üniversite seçiminden önce kariyer netliği, iletişim ve dakiklik gibi mesleki beceriler, işverenlerin güvendiği CV güvenilirliği ve yetişkin profesyonel ortamlarda işlev görme konusunda özgüven. Okulda yarı zamanlı çalışan öğrenciler yetişkinlikte tutarlı biçimde daha güçlü istihdam sonuçları gösteriyor.',
      },
      {
        q: 'Bir genç haftada kaç saat çalışmalı?',
        a: 'OECD araştırması, okul döneminde haftada 1–15 saati üretken aralık olarak gösteriyor. Bu aralıkta çalışan öğrenciler sıklıkla çalışmayan akranlarıyla karşılaştırılabilir ya da biraz daha iyi akademik performans sergiliyor. Haftada 20 veya daha fazla saat sürekli çalışmak notlar ve esenlik üzerinde olumsuz etki gösteriyor.',
      },
      {
        q: 'Yarı zamanlı çalışmak notları etkiler mi?',
        a: 'Orta düzeyde yarı zamanlı çalışma (haftada yaklaşık 15 saate kadar) notlara zarar vermez; birçok çalışmada biraz daha iyi akademik bağlılıkla ilişkilendirilir. Öğrenciler genellikle daha organize ve motive olur. Olumsuz etkiler yüksek saatlerde (haftada 20+) veya iş programları doğrudan okul yükümlülükleriyle çakıştığında ortaya çıkar.',
      },
      {
        q: 'Kariyer gelişimi açısından gençler için en iyi yarı zamanlı işler hangileridir?',
        a: 'Öğrencinin ilgi alanına yakın kariyer ilişkili işler, ilgisiz hizmet işlerine kıyasla daha güçlü gelişim sonuçları gösteriyor. Net sorumlulukları olan denetimli roller, gündelik veya yapılandırılmamış pozisyonlara göre daha iyi beceri gelişimi sağlıyor. Müşteri odaklı roller iletişim becerilerini en etkin biçimde geliştiriyor.',
      },
      {
        q: 'Yarı zamanlı çalışma üniversiteye girişe yardımcı olur mu?',
        a: 'Evet. Yarı zamanlı çalışma, rekabetçi üniversitelerin akademik sonuçların yanı sıra aradığı sorumluluk, zaman yönetimi ve gerçek dünya yetkinliğini göstererek üniversite başvurularını güçlendirir. Ayrıca öğrencilerin daha bilinçli bölüm seçimi yapmalarına yardımcı olarak kayıt sonrası program değiştirme riskini azaltır.',
      },
    ],
    cta: {
      heading: 'Çocuğunuz için hangi kariyer yolu en uygun?',
      body: 'Yarı zamanlı bir iş seçmeden önce Eduentry\'nin ücretsiz değerlendirmesi çocuğunuzun yetenek, alan bilgisi ve mesleki becerilerini belirler — böylece doğru temelleri oluşturan bir işe yönelebilirler.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'cocugunuzun-gizli-guclerini-kesfetmek-yeni-nesil-veli-rehberi',
    contentSlug: 'discover-school-age-childs-hidden-strengths',
    title: 'Okul Çağındaki Çocuğunuzun Gizli Güçlerini ve Gelişim Alanlarını Keşfedin: Yeni Nesil Veli Rehberi',
    shortTitle: 'Çocuğunuzun Gizli Güçlerini Keşfedin: Veli Rehberi',
    description:
      'Karneler anlık notları gösterir, potansiyeli değil. Adaptif değerlendirme 6–17 yaş çocukların güçlü ve zayıf yönlerini nasıl ortaya çıkarır?',
    tldr: 'Eduentry\'nin adaptif değerlendirmesi, okul başarısını ve kariyer sonuçlarını doğrudan etkileyen dört bilişsel alanı — sözel akıl yürütme, sözel olmayan akıl yürütme, matematik becerisi ve İngilizce dil yetkinliği — ölçmek için yapay zekayı kullanır. Sistem her yanıta gerçek zamanlı olarak uyarlanır; sınav kaygısı olmadan çocuğunuzun gerçek tavanını ve gelişim alanlarını haritalar.',
    date: '2026-09-30',
    readTime: '8 dk okuma',
    tags: ['Akademik Değerlendirme', 'Çocuk Gelişimi', 'Veli Rehberi', 'Bilişsel Profil', 'Sözel Akıl Yürütme'],
    faqs: [
      {
        q: 'Okul notu çocuğumun potansiyelini anlamak için neden yeterli değil?',
        a: 'Okul notu, belirli bir okulda, belirli bir müfredatta sınıf içi başarıyı ölçer — altta yatan bilişsel profili değil. B alan bir çocuğun tavanında mı yoksa çok altında mı çalıştığını, güçlü bir okuyucunun fen derslerini etkileyecek zayıf uzamsal düşünmesinin olup olmadığını veya yazılı çalışmalarda zorlanan bir çocuğun hiçbir öğretmenin keşfetmediği sözel olmayan akıl yürütme yeteneğine sahip olup olmadığını göstermez. Adaptif bilişsel değerlendirme, sınıftan bağımsız bir ölçüm sağlar.',
      },
      {
        q: 'Sözel olmayan akıl yürütme nedir ve neden önemlidir?',
        a: 'Sözel olmayan akıl yürütme, şekillerdeki, diyagramlardaki ve görsel dizilerdeki kalıpları dil veya ön bilgiye dayanmadan belirleme yeteneğidir. Akışkan zekanın temel ölçüsüdür. Araştırmalar, STEM dersleri, bilgisayar, mühendislik ve tasarımdaki başarının en güçlü öngörücüsü olduğunu gösteriyor. Standart okul çalışmalarında tespit edilme olasılığı en düşük olan yetenek de budur.',
      },
      {
        q: 'Adaptif test standart bir okul sınavından nasıl farklıdır?',
        a: 'Geleneksel sınav her çocuğa aynı zorlukta aynı soruları verir. Adaptif test gerçek zamanlı olarak uyarlanır: çocuk doğru yanıtladığında bir sonraki soru zorlaşır, zorlandığında sistem yeniden kalibre edilir. Sonuç; sınıf ortalamasına göre tasarlanmış sorulardaki değil, çocuğun gerçek performans seviyesinin ölçümüdür. Daha hızlı, daha doğru ve çok daha az kaygı üretir.',
      },
      {
        q: 'Çocuğumu kaç yaşında değerlendirmeliyim?',
        a: 'Eduentry\'nin değerlendirmesi 6–17 yaş için tasarlanmıştır. Büyük bir eğitim geçiş döneminden önce (ilkokuldan ortaokula, ortaokuldan liseye) özellikle değerlidir. Erken değerlendirme erken görünürlük sağlar: bir zayıflık 13 yaşında değil 8 yaşında tespit edilirse, hedefe yönelik desteğin fark yaratması için beş yıl daha vardır.',
      },
      {
        q: 'Değerlendirme sonuçlarıyla ne yapabilirim?',
        a: 'Rapor, dört alanın her birinde PISA\'nın 100 puanlık ölçeğiyle kalibre edilmiş standartlaştırılmış puan sunar. Sözel akıl yürütme güçlüyse dil ağırlıklı etkinliklere yatırım yaparsınız. Sözel olmayan akıl yürütme yüksekse kodlama, robotik veya tasarım programlarına bakarsınız. Matematik becerisi normun altındaysa, ortaokulda birikmeden önce hedefe yönelik destek bulursunuz. Her alan puanı bir karar verme girdisidir.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun bilişsel profilini görün — ücretsiz',
      body: '6–17 yaş için adaptif değerlendirme. Sözel akıl yürütme, sözel olmayan akıl yürütme, matematik ve İngilizce uluslararası kıyaslamalı olarak ölçülür — kayıt gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'cocugunuzun-guclu-yonlerini-ucretsiz-test-ile-kesfet',
    contentSlug: 'discover-child-strengths-free-academic-test',
    title: 'Çocuğunuzun Güçlü Yönleri: Ücretsiz Akademik Test — 1 Saatte Sonuç',
    shortTitle: 'Çocuğunuzun Akademik Güçlü Yönleri: Ücretsiz Test',
    description: 'Ücretsiz adaptif test: sözel, sayısal ve görsel-uzamsal zekayı ayrı ayrı ölçer — 1 saatte uluslararası yüzdelik dilim raporu. Karne notları potansiyeli göstermez; bu test gösterir. 6–16 yaş.',
    tldr: 'Sözel akıl yürütme, sayısal muhakeme ve görsel-uzamsal düşünmeyi bağımsız olarak ölçen ücretsiz adaptif test — bir saat içinde uluslararası yüzdelik dilim raporu. CAT ve IRT metodolojisiyle, CAT4 ve NWEA MAP ile aynı bilimsel temel.',
    date: '2026-10-01',
    dateModified: '2026-11-04',
    readTime: '10 dk okuma',
    tags: ['Ücretsiz Akademik Test', 'Çocuk Güçlü Yönleri', 'Çocuk Zayıf Yönleri', 'Bilişsel Değerlendirme', 'Adaptif Test', 'Veli Rehberi', 'Çocuk Gelişimi'],
    faqs: [
      {
        q: 'Çocuğumun güçlü ve zayıf yönleri nelerdir?',
        a: 'Akademik güçlü ve zayıf yönler, okul notlarıyla değil standart bilişsel değerlendirmeyle en doğru şekilde belirlenir. Ücretsiz adaptif test; sözel akıl yürütme (dil kavrama, analoji), sayısal muhakeme (örüntü tanıma, matematiksel mantık) ve görsel-uzamsal düşünme (şekil analizi, zihinsel döndürme) alanlarını bağımsız olarak ölçer ve her alan için yüzdelik dilim puanı üretir. Bu, çocuğunuzun tam olarak nerede güçlü olduğunu, nerede desteğe ihtiyaç duyduğunu ve uluslararası akranlarıyla nasıl kıyaslandığını net biçimde gösterir.',
      },
      {
        q: 'Ücretsiz akademik test ne kadar sürer?',
        a: 'En fazla bir saat. Adaptif format sayesinde her soru bir öncekinin cevabına göre ayarlanır ve 80 soruluk klasik bir testin ölçüm hassasiyetine çok daha az soruyla ulaşılır.',
      },
      {
        q: 'Hangi yaş grubu için uygundur?',
        a: 'Test 6–16 yaş arası çocuklar için tasarlanmıştır.',
      },
      {
        q: 'Test sonuçları ne zaman gelir?',
        a: 'Test biter bitmez. Her bilişsel alan için yüzdelik dilim sıralaması da dahil olmak üzere tam rapor bekleme olmadan anında görüntülenebilir.',
      },
      {
        q: 'Ücretsiz test okul notlarından ne kadar farklıdır?',
        a: 'Notlar, belirli bir okulda, öğretmende ve müfredatta geçmiş performansı ölçer — altta yatan bilişsel potansiyeli değil. Bu test, herhangi bir dersin performansını yönlendiren temel düşünme becerilerini müfredattan bağımsız olarak ölçer. Sınıfının ilk yüzde onunda yer alan bir çocuk, notların hiç yansıtmadığı kullanılmamış potansiyele sahip olabilir.',
      },
      {
        q: 'Adaptif test nedir, normal testten farkı nedir?',
        a: 'Standart testte her çocuk aynı zorlukta aynı soruları görür. Bilgisayar Uyarlamalı Testte (CAT) her soru bir önceki yanıta göre seçilir: doğru yanıt daha zor soruya, zorluk daha kolay soruya yönlendirir. Sistem 25–35 soruda çocuğun gerçek yetenek düzeyini hassas biçimde belirler. Bu, CAT4, NWEA MAP ve dijital SAT\'ın arkasındaki metodolojinin aynısıdır.',
      },
      {
        q: 'Test bilimsel olarak geçerli mi?',
        a: 'Evet. Her soru Madde Tepki Teorisi (IRT) ile kalibre edilmiştir; yani her sorunun güçlük, ayırt edicilik ve şans parametreleri istatistiksel olarak bilinmektedir. Puanlar, CAT4, NWEA MAP, PISA ve Cogat ölçekleriyle uyumlu uluslararası normlara göre yüzdelik dilimlere dönüştürülür.',
      },
      {
        q: 'Ücretsiz test çocuğumun üstün yetenekli olup olmadığını gösterir mi?',
        a: 'Evet. Adaptif bilişsel değerlendirme, üstün yeteneklilikle en güçlü ilişkisi olan üç alanı ölçer: sözel akıl yürütme, sayısal muhakeme ve görsel-uzamsal düşünme. Her üç alanda 90. yüzdeliğin üzerinde puan alan bir çocuk, üstün yetenekli program değerlendirmesinden fayda sağlayabilir. Test bir saatten kısa sürer ve kayıt gerektirmez.',
      },
      {
        q: 'Ücretsiz online test profesyonel değerlendirme kadar güvenilir mi?',
        a: 'Güvenilirlik fiyata değil, metodolojiye bağlıdır. Testimiz, okullar tarafından profesyonel ortamda uygulanan CAT4 ve NWEA MAP ile aynı Bilgisayar Uyarlamalı Test (CAT) ve Madde Tepki Teorisi (IRT) çerçevelerini kullanmaktadır. Ölçüm hassasiyeti karşılaştırılabilir düzeydedir; fark, profesyonel değerlendirmenin standart denetimli ortamda uygulanmasıdır.',
      },
      {
        q: 'Test raporu okul karnesinden hangi ek bilgileri verir?',
        a: 'Karneler, aynı sınıftaki akranlara göre not bazlı performansı gösterir. Bilişsel değerlendirme raporu karnenin asla gösteremediği üç şeyi sunar: (1) çocuğunuzun sadece sınıfına değil, uluslararası yaş grubuna göre nerede durduğunu; (2) her bilişsel alanın bağımsız gücünü — sözel ve uzamsal güçler birbirini bir ortalamada silerek yok etmez; (3) her alanın içinde bir sonraki adımda geliştirilecek spesifik alt becerileri.',
      },
      {
        q: 'Güçlü yönlerim nelerdir, nasıl anlarım?',
        a: 'Akademik güçlü yönlerinizi anlamanın en nesnel yolu, farklı bilişsel alanları bağımsız ölçen bir adaptif değerlendirmedir. Sözel akıl yürütmede yüksek puan, dil temelli derslerde ve yazılı anlatımda doğal bir avantajı işaret eder. Sayısal akıl yürütmede güç, matematik ve analitik problemlerde hız ve doğruluk anlamına gelir. Uzamsal güç ise görsel düşünme, mühendislik veya tasarım alanlarındaki potansiyeli gösterir. Ücretsiz test, her alanı uluslararası kıyaslamalı yüzdelik dilimiyle raporlar.',
      },
      {
        q: 'Zayıf yönlerim nelerdir, nasıl geliştirebilirim?',
        a: 'Akademik zayıf yönler, çocuğun diğer alanlara kıyasla görece daha az gelişmiş bilişsel alanlardır — mutlak bir başarısızlık değil, bir gelişim fırsatıdır. Sözel akıl yürütme zayıflığı düzenli okuma ve anlam temelli alıştırmalarla, sayısal zayıflık problem çözme pratiği ve soyut örüntü egzersizleriyle desteklenebilir. Adaptif test, zayıf yönü nedenini anlayarak değil, nerede olduğunu göstererek hedefli destek sağlamanıza olanak tanır.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun güçlü yönlerini keşfedin — ücretsiz',
      body: '6–16 yaş için adaptif değerlendirme. Sözel, sayısal ve uzamsal akıl yürütme uluslararası kıyaslamalı olarak ölçülür — anında rapor, kayıt gerekmez.',
      label: 'Ücretsiz testi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'zeki-cocuk-neden-basarisiz-olur',
    contentSlug: 'smart-child-bad-grades',
    title: 'Zeki Çocuk Neden Başarısız Olur? 5 Bilimsel Neden ve Ne Yapabilirsiniz',
    shortTitle: 'Zeki Öğrenciler Neden Başarısız Olur? Ebeveyn Rehberi',
    description:
      'Zeki çocuğunuz neden düşük not alıyor? Sıkılma, çalışan bellek yükü, ezber sistemi, kaygı ve öğretmen uyumu — 5 bilimsel neden + her biri için ebeveyn stratejileri.',
    tldr: 'Zeki çocuklar, bilişsel profilleri ile okulun performansı ölçme biçimi arasındaki uyumsuzluk nedeniyle kötü notlar alır. Okul notları ağırlıklı olarak kristalize zekayı ölçer — ezberlenmiş ve yeniden üretilmiş bilgiyi — oysa pek çok parlak çocuk olağanüstü akıcı zekaya sahiptir: standart testlerin nadiren yakaladığı mantık yürütme, örüntü bulma ve yeni problemleri çözme yeteneği.',
    date: '2026-10-01',
    dateModified: '2026-10-20',
    readTime: '9 dk okuma',
    tags: ['Zeki Çocuk Başarısızlık', 'Çocuk Potansiyeli', 'Bilişsel Değerlendirme', 'Üstün Zekâ', 'Akademik Performans', 'Çalışma Belleği', 'Veli Rehberi', 'Okul Başarısı', 'Zeki Öğrenci'],
    faqs: [
      {
        q: 'Zeki çocuk neden kötü notlar alır?',
        a: 'Zeki çocuklar, bilişsel güçleri okulun performansı ölçme biçimiyle örtüşmediğinde kötü notlar alır. Okul notları esas olarak kristalize zekayı — ezberlenmiş bilgiyi — test eder; oysa pek çok parlak çocuk akıcı zekada öne çıkar: mantık yürütme, örüntü tanıma ve yeni problemleri çözme. Çocuk aynı zamanda çalışma belleği sorunları, sınav kaygısı, sıkılma kaynaklı ilgisizlik veya bilişsel profiliyle müfredat uyumsuzluğu nedeniyle de zorlanıyor olabilir.',
      },
      {
        q: 'Zekâ ile akademik performans arasındaki fark nedir?',
        a: 'Zekâ, bilişsel yeteneği ifade eder — muhakeme etme, öğrenme ve yeni problemleri çözme kapasitesi. Akademik performans ise bir öğrencinin müfredat içeriğini sınav koşullarında ne ölçüde tekrar edebildiğini ölçer. Çalışma belleği baskı altındaysa, çocuk ilgisizse veya sınav formatı bilişsel güçleriyle eşleşmiyorsa, çok yüksek akıcı zekâya sahip bir çocuk yine de mütevazı notlar üretebilir.',
      },
      {
        q: 'Üstün zekalı bir çocuk okulda zorlanabilir mi?',
        a: 'Evet. Araştırmalar, akıcı mantık yürütmede üst çeyrekte yer alan öğrencilerin yüzde 12-18\'inin okul notlarında alt yarıda kaldığını tutarlı biçimde göstermektedir. Üstün zekalı başarısızlık iyi belgelenmiş bir olgudur. Nedenler arasında yetersiz uyarıcı müfredatlarda sıkılma ve ilgisizlik, teşhis edilmemiş çalışma belleği sorunları ve iki istisnai profiller yer alır.',
      },
      {
        q: 'Çocuğumun notlarından daha zeki olduğunun işaretleri nelerdir?',
        a: 'Temel işaretler şunlardır: konuşmada güçlü sözel muhakeme ama zayıf yazılı çıktı; yeni kavramları hızla kavrama ama çok adımlı görevlerde puan kaybetme; okul dışında mükemmel uzamsal veya mantıksal problem çözme (Lego, bulmacalar, kodlama) ama metin ağırlıklı sınavlarda zayıf performans; kafa karışıklığından değil sıkılmadan kaynaklanan ilgisizlik.',
      },
      {
        q: 'Çalışma belleği okul notlarını etkiler mi?',
        a: 'Evet, önemli ölçüde. Çalışma belleği, bir görev sırasında bilgiyi tutan ve işleyen bilişsel sistemdir. Ortalamanın altında çalışma belleğine sahip çocuklar, her bir adımı anlasalar bile çok adımlı problemlerde sıklıkla puan kaybeder. Çalışma belleği sorunları, başarısız çocuklarda en yaygın teşhis edilmemiş bilişsel profillerden biridir ve zekâdan tamamen bağımsızdır.',
      },
      {
        q: 'Çocuğumun gerçek akademik potansiyelini nasıl öğrenebilirim?',
        a: 'Ücretsiz bir adaptif bilişsel değerlendirme, sözel muhakeme, sayısal muhakeme, görsel-uzamsal muhakeme ve işlem hızını bağımsız olarak ölçer ve her alan için uluslararası normlara göre kalibre edilmiş yüzdelik dilim skoru üretir. Okul notlarının aksine, çocuğunuzun neyi bildiğini bilişsel kapasitesinden ayırır. Eduentry akademik değerlendirmesi bir saatten kısa sürer ve herhangi bir hazırlık gerektirmez.',
      },
      {
        q: 'Çocuğum okulda düşük performans gösteriyorsa test yaptırmalı mıyım?',
        a: 'Çocuğunuzun görünür yeteneği ile notları arasında tutarlı bir uçurum varsa, herhangi bir müdahaleden önce bilişsel değerlendirme verimli bir ilk adımdır. Boşluğun alan spesifik bir zayıflıktan mı, çalışma belleği yükünden mi, müfredat uyumsuzluğundan mı yoksa genel ilgisizlikten mi kaynaklandığını belirler. Varsayım yerine veriyle başlamak zaman ve para tasarrufu sağlar, uyumsuz müdahale riskini azaltır.',
      },
      {
        q: 'Stres ve kaygı zeki bir çocuğun kötü not almasına neden olabilir mi?',
        a: 'Evet. Sınav kaygısı, sınav sırasında özellikle çalışma belleğini bozar — yani çocuk konuyu iyice biliyor olsa bile baskı altında düşük performans gösterebilir. Yüksek yetenekli çocuklar, aslında bu mekanizmaya daha yatkındır çünkü riskin daha farkındadırlar. Çocuğunuz düşük baskılı koşullarda resmi sınavlardan tutarlı biçimde daha iyi performans gösteriyorsa, sınav kaygısı bilişsel profillemeyle birlikte araştırılmaya değerdir.',
      },
      {
        q: 'Başarısız üstün zekalı çocuklara en çok hangi tür destek yardımcı olur?',
        a: 'En etkili destek, bir özel ders planı değil, bir bilişsel profille başlar. Boşluğun hangi alanda olduğunu — sözel, sayısal, uzamsal veya çalışma belleği — öğrendikten sonra desteği tam anlamıyla eşleştirebilirsiniz. Alana özgü müdahaleler genel özel dersten tutarlı biçimde daha iyi sonuç verir.',
      },
      {
        q: 'Adaptif bilişsel test, okul sınavından nasıl farklıdır?',
        a: 'Okul sınavı müfredat bilgisini test eder — öğrencinin öğretilenleri baskı altında ne kadar hatırlayabildiğini. Adaptif bilişsel test, altta yatan muhakeme yeteneğini ölçer — çocuğun daha önce hiç görmediği yeni problemleri çözme kapasitesini. Adaptif format, her sorunun zorluğunu önceki cevaplara göre gerçek zamanlı olarak ayarlar ve not yerine kesin bir yetenek tahmini üretir.',
      },
      {
        q: 'Zeki öğrenciler neden başarısız olur?',
        a: 'Zeki öğrenciler okulda başarısız olduğunda genellikle dört ana nedenden biri söz konusudur: (1) Akışkan zeka ile okul müfredatı arasındaki uyumsuzluk — öğrenci yeni problemleri hızla çözer ama müfredatı ezberleyemez. (2) Çalışma belleği zayıflığı — çok adımlı sorularda ara bilgiyi tutamama. (3) Sıkılma kaynaklı ilgisizlik — müfredat hız veya derinlik açısından öğrencinin kapasitesinin altında kalıyor. (4) Sınav kaygısı — bilgiye sahip olmak ama baskı altında aktaramamak. Bu nedenlerden birini tespit etmek, genel "daha çok çalış" tavsiyesinden çok daha etkili bir müdahale sağlar.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun gerçek bilişsel profilini keşfedin — ücretsiz',
      body: '6–16 yaş için adaptif değerlendirme. Sözel, sayısal, uzamsal muhakeme ve çalışma belleği uluslararası kıyaslamalı olarak ölçülür — anında rapor, kayıt gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'ogrenciyken-staj-bulmanin-yeni-nesil-yolu',
    contentSlug: 'how-to-find-internship-as-student',
    title: 'Öğrenci Olarak Staj Bulma: Adım Adım Rehber',
    shortTitle: 'Öğrenciyken Staj Bulmanın Yeni Nesil Yolu',
    description:
      'Deneyimsiz lise ve üniversite öğrencileri için staj rehberi: adaptif değerlendirmeyle not filtrelerini aşın, yetenek profilinizi çıkarın.',
    tldr: 'Staj deneyimi olan öğrenciler mezuniyetten önce iş teklifi almada akranlarına göre yüzde 70 daha yüksek oran yakalıyor (NACE, 2020). En büyük engel deneyim paradoksu: deneyim kazanmak için deneyime ihtiyaç var. Ücretsiz staj hazırlık değerlendirmesi, bir geçmişin olmadan işverenlere potansiyelini kanıtlayan doğrulanabilir bir yetenek profili sunar.',
    date: '2026-10-01',
    dateModified: '2026-10-01',
    readTime: '8 dk okuma',
    tags: ['Öğrenci Stajı', 'Staj Bulma', 'Staj Hazırlık Testi', 'Lise Stajı', 'Deneyimsiz Staj', 'Staj İpuçları', 'Uyarlanabilir Değerlendirme', 'Kariyer Gelişimi'],
    faqs: [
      {
        q: 'Deneyimim yokken staj nasıl bulabilirim?',
        a: 'En hızlı yol, bir geçmişin olmadan ölçülebilir yeteneğini kanıtlamaktır. Teknoloji, veri analitiği, iş yönetimi ve dijital pazarlama alanlarında bir yetenek profili oluşturmak için ücretsiz staj hazırlık değerlendirmesini tamamla. Bu raporu başvuru e-postana ve LinkedIn profiline ekle — bu, notlarının tek başına aktaramadığı somut bir sinyal gönderir.',
      },
      {
        q: 'Staj hazırlık değerlendirmesi nedir?',
        a: 'Staj hazırlık değerlendirmesi, profesyonel ortamlarla en ilgili yetkinlik alanlarındaki — genellikle teknoloji, veri, iş dünyası ve dijital pazarlama — yeteneklerini ölçen adaptif bir testtir. Bilgisayar Uyarlamalı Test (CAT) ve Madde Tepki Teorisi (IRT) kullanarak gerçek zamanlı olarak yetenek seviyene uyarlanır. Çıktısı, potansiyel işverenlerle paylaşabileceğin kalibre edilmiş bir yetenek raporudur.',
      },
      {
        q: '14 yaşındaki lise öğrencileri staj yapabilir mi?',
        a: 'Evet. Pek çok şirket, özellikle teknoloji, perakende, yaratıcı sektörler ve KOBİ\'lerde 14–18 yaş arası öğrenciler için yapılandırılmış staj imkânları sunuyor. Staj hazırlık değerlendirmesi özellikle bu yaş grubu için tasarlanmış olup önceki iş deneyimi gerektirmeden güçlü yönlerini ölçer.',
      },
      {
        q: 'Eduentry değerlendirmesi nasıl çalışıyor?',
        a: 'Eduentry staj hazırlık değerlendirmesi adaptif test kullanır: her soru bir önceki cevabına göre seçilir, bu sayede sabit bir zorluk yerine gerçek yetenek seviyene kalibre olur. Yaklaşık 20 dakika sürer ve dört sektörü kapsar: teknoloji, veri analitiği, iş yönetimi ve dijital pazarlama. Sonunda alan puanlarını ve sektör uyum profilini içeren detaylı bir yetenek raporu alırsın.',
      },
      {
        q: 'Eduentry değerlendirmesi ücretsiz mi?',
        a: 'Evet. Eduentry staj hazırlık değerlendirmesi 14 yaş ve üzeri öğrenciler için tamamen ücretsizdir. Kayıt, kredi kartı veya abonelik gerekmez. Testi tamamladıktan hemen sonra tam yetenek raporunu alırsın.',
      },
      {
        q: 'Staj hazırlık raporumu CV\'me veya LinkedIn\'e nasıl eklerim?',
        a: 'Yetenek raporunu PDF olarak indirip başvuru e-postalarına destekleyici belge olarak ekle. LinkedIn\'de "Lisanslar ve Sertifikalar" bölümüne ekle — düzenleyen kuruluş olarak Eduentry\'yi belirt, alan puanlarını dahil et ve değerlendirme sayfasına bağlantı ver. İşverenler, anahtar kelime aramalarında inisiyatif ve ölçülebilir yetenek sergileyen adayları bulur.',
      },
      {
        q: 'Değerlendirme hangi sektörleri kapsıyor?',
        a: 'Değerlendirme dört sektörü kapsıyor: Teknoloji (problem çözme, hesaplamalı düşünme, dijital araçlar), Veri Analitiği (örüntü tanıma, veri yorumlama, nicel muhakeme), İş Yönetimi (ticari farkındalık, iletişim, organizasyonel düşünme) ve Dijital Pazarlama (içerik stratejisi, kitle analizi, yaratıcı muhakeme). Rapor, doğal güçlü yönlerinle hangi sektörlerin örtüştüğünü gösterir.',
      },
      {
        q: 'Staj hazırlık değerlendirmesi ne kadar sürer?',
        a: 'Yaklaşık 20 dakika. Test adaptif olduğundan, eşdeğer doğruluktaki sabit formatlı bir testten daha hızlı kesin kalibrasyon sağlar. Tek oturumda tamamlayabilirsin — hesap veya ön hazırlık gerekmez.',
      },
      {
        q: 'Öğrenci stajı ile mezun yerleştirmesi arasındaki fark nedir?',
        a: 'Öğrenci stajı, ortaöğretim veya lisans eğitimi sırasında yapılan iş deneyimidir — genellikle ücretsiz veya sembolik ücretli, bir haftadan üç aya kadar sürer. Mezun yerleştirmesi ise lisans tamamlandıktan sonra girilen, genellikle mezun maaşıyla ödenen ve resmi gelişim müfredatı olan yapılandırılmış bir programdır. Öğrenciyken staj geçmişi oluşturmak, mezun yerleştirmesi başvuru sonuçlarını dramatik biçimde iyileştirir.',
      },
      {
        q: 'Staj mülakatına nasıl hazırlanırım?',
        a: 'Eduentry yetenek raporunu mülakat hazırlık materyali olarak kullan. En yüksek puan aldığın sektörü belirle ve o yeteneği okul dışında nasıl uyguladığına dair iki örnek hazırla. Şirketin ürününü veya hizmetini araştır ve bunu raporundaki alan puanlarından biriyle ilişkilendir. Öğrenciler için çoğu staj mülakatı teknik derinlikten çok tutum, merak ve öz farkındalığa odaklanır — değerlendirme raporun üçünü birden gösterir.',
      },
    ],
    cta: {
      heading: 'Staja hazır mısın?',
      body: '14 yaş üstü lise öğrencileri için ücretsiz uyarlanabilir değerlendirme. Teknoloji, veri, iş yönetimi ve dijital pazarlamadaki hazırlık seviyeni 20 dakikada öğren.',
      label: 'Ücretsiz değerlendirmeyi başlat →',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'yaz-tatili-akademik-cocuk-aktiviteleri',
    contentSlug: 'summer-activities-ambitious-children',
    title: 'Akademik Çocuklar için Yaz Tatili Aktiviteleri: 2026 Rehberi',
    shortTitle: 'Akademik Çocuklar için Yaz Tatili Aktiviteleri',
    description:
      '9–16 yaş başarılı çocuklar için verimli bir yaz: stajlar, değerlendirmeler, zenginleştirme programları ve güçlü yönlere göre 3 adımlı plan.',
    tldr: 'Yapılandırılmamış yazlar başarı uçurumunu derinleştirir — ancak yanlış yapılandırılmış bir yaz içsel motivasyonu öldürür. Cevap, amaca yönelik, çeşitli ve çocuğun bilişsel profiline uygun olmaktır. Herhangi bir şey rezerve etmeden önce hangi alanı geliştireceğinizi öğrenmek için bir saatten kısa süren ücretsiz değerlendirmeyle başlayın.',
    date: '2026-10-01',
    dateModified: '2026-10-01',
    readTime: '10 dk okuma',
    tags: ['Yaz Aktiviteleri', 'Üstün Zekâ Yaz', 'Yaz Stajı', 'Akademik Zenginleştirme', 'Lise Öğrencisi', 'Çocuk Gelişimi', 'Yaz Planlaması', 'Bilişsel Değerlendirme'],
    faqs: [
      {
        q: 'Akademik açıdan üstün yetenekli çocuklar yaz tatilinde ne yapmalıdır?',
        a: 'Akademik açıdan üstün yetenekli çocuklar en çok şu kombinasyondan faydalanır: kimlik bilgisi oluşturma (bilişsel değerlendirme, 14 yaş üstü için staj, yarışmaya katılım), en güçlü alana uygun beceri geliştirme ve baskı içermeyen bir keşif aktivitesi. Kilit nokta, aktiviteyi çocuğun gerçek bilişsel profiline eşleştirmektir.',
      },
      {
        q: 'Yaz stajları lise öğrencileri için uygun mudur?',
        a: 'Evet. 47 boylamsal çalışmayı kapsayan OECD araştırması, 16 yaşına kadar yapılandırılmış iş deneyimi olan öğrencilerin ölçülebilir biçimde daha iyi kariyer sonuçlarına sahip olduğunu göstermektedir. Pek çok şirket 14–18 yaş arası öğrenciler için yapılandırılmış staj imkânları sunar. Staj hazırlık değerlendirmesi, bir staj yerine bağlanmadan önce hangi sektörün uygun olduğunu belirlemeye yardımcı olur.',
      },
      {
        q: 'Hangi yaz aktiviteleri üniversiteye kabul sürecine katkı sağlar?',
        a: 'Üniversite kabul komiteleri üç şey arar: doğrulanmış yetenek, bir alana gerçek ilgi ve inisiyatif kanıtı. En çok yardımcı olan yaz aktiviteleri şunlardır: bilişsel temel değerlendirmesi (yüzdelik rapor üretir), yapılandırılmış staj veya iş deneyimi (referans mektubu üretir) ve konuya özgü yarışma veya zenginleştirme programı. Tek başına online kurslar daha az ağırlık taşır.',
      },
      {
        q: 'Genç çocuğum için yaz stajını nasıl bulabilirim?',
        a: "Çocuğunuzun güçlü yönleriyle hangi sektörün eşleştiğini belirlemek için önce bir staj hazırlık değerlendirmesi yapın. Ardından KOBİ'lere doğrudan başvurun (büyük şirketlere kıyasla genç öğrencileri almaya daha açıktırlar), okulunuzun kariyer birimiyle iletişime geçin ve sektöre özgü dizinlere bakın. Başvuruda değerlendirme raporu bulunması, boş bir CV'ye kıyasla başvuruyu önemli ölçüde güçlendirir.",
      },
      {
        q: 'Yaz programı mı yoksa staj mı daha iyidir?',
        a: '14 yaş ve üzerindeki öğrenciler için yapılandırılmış bir staj, genellikle yaz akademik programından daha fazla bilişsel ve kimlik bilgisi değeri sunar; çünkü akademik programların taklit edemeyeceği yürütme işlevi, belirsizlik toleransı ve profesyonel iletişim becerilerini geliştirir. 14 yaş altı öğrenciler için yapılandırılmış zenginleştirme (bilişsel değerlendirme + yarışma + proje) daha iyi bir çerçevedir.',
      },
      {
        q: 'Yaz tatilinde hangi bilişsel beceriler geliştirilebilir?',
        a: 'Hedefli yaz yatırımına en duyarlı üç bilişsel alan şunlardır: sözel akıl yürütme (tartışma, yapılandırılmış yazma, Model BM ve üst düzey okuma yoluyla), sayısal muhakeme (rekabetçi matematik, örüntü tabanlı problem çözme ve veri projeleri yoluyla) ve görsel-uzamsal akıl yürütme (mühendislik projeleri, kodlama, tasarım ve uzamsal bulmacalar yoluyla). Bilişsel temel değerlendirmesi hangi alanın önceliklendirileceğini belirler.',
      },
      {
        q: "Çocuğumun güçlü yönlerine hangi yaz aktivitesinin uygun olduğunu nasıl bilirim?",
        a: "Herhangi bir şey rezerve etmeden önce bir saatten kısa süren ücretsiz bilişsel değerlendirmeyi yapın. Uluslararası kıyaslamalı sözel, sayısal ve uzamsal yüzdelik puanlar üretir. Güçlü sözel profilli bir çocuk tartışma, yazma ve Model BM'de başarılı olur. Sayısal-uzamsal profil kodlama, mühendislik projeleri ve rekabetçi matematiğe yönlendirir.",
      },
      {
        q: 'Yaz aktiviteleri takip eden yılda okul başarısını artırır mı?',
        a: "Araştırmalar, bir çocuğun gelişim düzeyine uygun hedefli yaz zenginleştirmesinin takip eden akademik yılda, özellikle ele alınan alanlarda performansı artırdığını tutarlı biçimde göstermektedir. Anahtar kelime hedeflilidir: genel dershaneler zayıf etki gösterirken, bilişsel bir boşluğa eşleştirilmiş alana özgü zenginleştirme güçlü etki göstermektedir.",
      },
      {
        q: 'Bir çocuk kaç yaşında iş deneyimi stajına başlayabilir?',
        a: 'Resmi iş deneyimi için asgari yaş genellikle 13–14\'tür; yapılandırılmış stajlar en yaygın olarak 14 yaşından itibaren gerçekleşir. Pek çok şirket ortaöğretim stajı için öğrencilerin en az 14 yaşında olmasını gerektirir. Staj hazırlık değerlendirmesi özellikle bu 14+ yaş grubu için tasarlanmıştır.',
      },
      {
        q: "Yaz değerlendirmesi Eylül'deki okul planlamasına nasıl yardımcı olur?",
        a: "Yazın yapılan bir bilişsel değerlendirme, tam olarak hangi alanda boşluk olduğunu ve hangisinin zaten güçlü olduğunu tanımlayan sözel, sayısal ve uzamsal yüzdelik bir profil üretir. Bu, hangi derslere özel ders yatırımı yapılacağını (boşluk alanı), hangi okul aktivitelerinin önceliklendirileceğini (güçlü alan) söyler ve Eylül veli toplantısında öğretmenlerle paylaşabileceğiniz nesnel veriler sunar.",
      },
    ],
    cta: {
      heading: 'Yaz başlamadan çocuğunuzun güçlü yönlerini keşfedin — ücretsiz',
      body: '6–16 yaş için adaptif değerlendirme. Sözel, sayısal ve uzamsal akıl yürütme uluslararası kıyaslamalı olarak ölçülür — anında rapor, kayıt gerekmez.',
      label: 'Ücretsiz testi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'kuresel-akademik-kiyaslama-raporu-2026',
    contentSlug: 'global-academic-benchmarks-report-2026',
    title: '2026 Küresel Akademik Kıyaslama Raporu: Uluslararası Sınav Standartları ve Puanlama Trendleri',
    shortTitle: '2026 Küresel Akademik Kıyaslama Raporu',
    description: '2026 uluslararası sınav trendleri: SAS puanları, PISA/TIMSS kıyasları, adaptif Dijital SAT ve seçici okul kabulünde takip edilecek yüzdelik eşikler.',
    tldr: 'OECD PISA ortalaması matematik, okuma ve fen bilimlerinde yaklaşık 472–476\'dır. Birleşik Krallık, okuma ve fen bilimlerinde OECD ortalamasının üzerinde performans gösterirken matematikte ortalama veya biraz üzerindedir. Singapur, tüm üç alanda dünya lideridir ve Birleşik Krallık\'tan 70–100 PISA puanı daha yüksek performans göstermektedir — bu fark yaklaşık 2–3 yıllık eğitime eşdeğerdir.',
    date: '2026-06-16',
    dateModified: '2026-10-02',
    readTime: '9 dk okuma',
    tags: ['Standart Testler', 'Uluslararası Kıyaslama', '11+', 'Dijital SAT', 'PISA', 'Seçici Okullar', 'SAS', 'IB'],
    faqs: [
      { q: 'İngiltere\'de gramer okulu girişi için iyi bir standart puan nedir?', a: 'İngiltere\'deki çoğu gramer okulu için 115 veya üzerinde bir Standartlaştırılmış Yaş Puanı (SAS), çocuğu seçici aralığa yerleştirir. Londra\'nın en rekabetçi okulları (Queen Elizabeth\'s Boys ve The Henrietta Barnett School gibi) 127–132 puan gerektirir ve bu, 97–99. yüzdeliğe karşılık gelir.' },
      { q: 'İngiltere 11+ sınavı uluslararası akademik standartlarla nasıl karşılaştırılır?', a: 'İngiltere 11+ SAS ölçeği (ortalama 100, SD 15), CAT4, CogAT ve WISC-V dahil uluslararası bilişsel değerlendirmelerle doğrudan karşılaştırılabilir. 115 SAS, yaklaşık 84. yüzdeliğe karşılık gelir.' },
      { q: 'İngiltere\'nin ortalama PISA puanı nedir?', a: 'İngiltere genellikle PISA Matematiğinde 495–510 civarında puan alır; bu OECD ortalaması olan 472\'nin üzerindedir ancak Singapur (575), Japonya (536) ve Güney Kore (527) gibi lider ülkelerin altındadır.' },
      { q: 'Bir çocuk için iyi bir PISA puanı nedir?', a: 'OECD ortalaması yaklaşık 472–476\'dır. 545 üzeri puan (Seviye 5), öğrenciyi küresel olarak en iyi yüzde 8–10\'a yerleştirir ve mükemmel kabul edilir. Singapur 575 puanla dünya lideridir.' },
      { q: 'Standartlaştırılmış Yaş Puanı (SAS) nedir ve nasıl hesaplanır?', a: 'SAS, çocuğun tam yaşına (ay cinsinden) göre ayarlanmış, ortalaması 100 ve standart sapması 15 olan normalize bir puandır. Aynı okul yılındaki ekim ve ağustos doğumlu çocuklar arasındaki gelişimsel farkı düzeltir.' },
      { q: 'Singapur eğitim standartları açısından İngiltere ile nasıl karşılaştırılır?', a: 'Singapur, PISA sıralamalarında tutarlı biçimde liderlik etmektedir; Matematikte yaklaşık 575 puan alırken İngiltere 495–510 puanda kalmaktadır. Bu yaklaşık 2–3 yıllık eğitime eşdeğer bir farktır.' },
      { q: 'Dijital SAT 2026\'da nasıl çalışır?', a: 'Dijital SAT, Çok Aşamalı Adaptif Test (MST) kullanır: Tüm öğrenciler aynı birinci modülü alır ve bu modüldeki performans, ikinci modülü belirler. Birinci modülde çok fazla hata yapan öğrenci daha kolay ikinci modüle yönlendirilir ve bu, maksimum puanlarını yaklaşık 1350 ile sınırlar.' },
      { q: 'Dünya genelinde ortalama IB diploma puanı nedir?', a: 'Dünya genelinde IB Diploma ortalama puanı 45 üzerinden yaklaşık 29–30\'dur. İngiltere\'nin elit üniversitelerine (Oxford, Imperial, UCL) hedefleyen öğrenciler genellikle 40+ puana ihtiyaç duyar.' },
      { q: 'Seçici okul kabulü için çocuğumun kaçıncı yüzdelikte olması gerekir?', a: 'Çoğu İngiltere gramer okulu için 84. yüzdelik veya üzeri (SAS 115+) gereklidir. En rekabetçi okullar için etkin giriş eşiği 97–99. yüzdeliktir. Uluslararası seçici kabuller için 90. yüzdelik genellikle minimum rekabetçi eşiktir.' },
      { q: 'Çocuğumun uluslararası kıyaslamalara göre nerede durduğunu nasıl öğrenebilirim?', a: 'Eduentry\'nin ücretsiz adaptif değerlendirmesi, çocuğunuzu PISA, GCSE, SAT ve IB standartlarına göre dört bilişsel alanda kıyaslar. Ortalaması 100, standart sapması 15 olan bir standart puan ve uluslararası yüzdelik sıralaması üretir.' },
    ],
    cta: { heading: 'Çocuğunuzun uluslararası konumunu görün', body: 'UK, ABD, PISA ve IB standartlarına göre standart puan ve yüzdelik sıralaması ile ücretsiz adaptif değerlendirme.', label: 'Ücretsiz değerlendirmeyi başlat', href: '/tr/akademik-degerlendirme' },
  },
  {
    slug: 'standart-puan-nedir',
    contentSlug: 'what-is-a-standardised-score',
    title: 'Standartlaştırılmış Puan Nedir? Ebeveynler İçin Açık Bir Rehber',
    shortTitle: 'Standart Puan: Ortalama 100, Yüzdelik ve SAS',
    description: 'Standart puan rehberi: 100 yaş ortalaması, 115 84. yüzdelik, 130 98. yüzdelik. SAS bantları, iyi puan ve seçici okul eşikleri nasıl çalışır?',
    tldr: '100 standartlaştırılmış puan yaş için tam ortalamadır; 115 puan 84. yüzdeliktir; 130 puan 98. yüzdeliktir. 11+ gramer okulu girişi için İngiltere\'nin Londra dışındaki çoğu bölgesi 111–118 SAS gerektirir; Barnet ve Sutton seçici okulları 121–132 arasında puan ister.',
    date: '2026-10-03',
    dateModified: '2026-10-03',
    readTime: '8 dk okuma',
    tags: ['Standart Testler', 'Puanlar', 'Yüzdelik', 'Ebeveyn Rehberi'],
    faqs: [
      { q: 'Standartlaştırılmış puan nedir?', a: 'Standartlaştırılmış puan, ham bir puanı (doğru cevap sayısını) yaş ve test güçlüğünü dikkate alan bir sayıya dönüştürür. Standart ölçek 100 ortalama ve 15 standart sapma kullanır. 100 puan yaş için tam ortalama anlamına gelir; 115 ortalamanın bir standart sapma üstünde (84. yüzdelik); 130 iki standart sapma üstünde (98. yüzdelik) anlamına gelir.' },
      { q: 'Gramer okulu için iyi bir standartlaştırılmış puan nedir?', a: 'İngiltere\'deki çoğu gramer okulu için 111 veya üzerinde Standartlaştırılmış Yaş Puanı (SAS), çocuğu seçici kayıt listesine koyar. 115–120 arasında puan Londra dışındaki çoğu bölgede rekabetçi kabul edilir. En çok başvuru alan Londra okulları 125–132 ister. 121 puan yaklaşık 92. yüzdeliğe karşılık gelir.' },
      { q: 'Standartlaştırılmış puan ile yüzdelik arasındaki fark nedir?', a: 'Standartlaştırılmış puan (SAS veya IQ gibi) sabit bir ölçekteki (ortalama 100, SD 15) mutlak bir sayıdır. Yüzdelik ise göreli bir sıralamadır — çocuğunuzun kaç yüzde çocuktan yüksek puan aldığını gösterir. SAS 115 = 84. yüzdelik, SAS 130 = 98. yüzdelik. Yüzdelikler daha sezgiseldir; standartlaştırılmış puanlar zaman içinde ilerlemeyi izlemek için daha hassastır.' },
      { q: '115 standartlaştırılmış puan ne anlama gelir?', a: '115 standartlaştırılmış puan, çocuğunuzun bu değerlendirmede yaşıt çocukların yaklaşık %84\'ünden iyi performans gösterdiği anlamına gelir. Ortalama 100\'ün bir standart sapma üstünde yer alır ve çoğu bilişsel ve akademik değerlendirmede "ortalamanın üstünde" olarak tanımlanır. Gramer okulu açısından 115, Londra dışındaki çoğu bölge için rekabetçi aralıktadır.' },
      { q: 'SAS (Standartlaştırılmış Yaş Puanı) nedir?', a: 'SAS, GL Assessment\'ın 11+ sınavında kullandığı özel standartlaştırılmış puan formatıdır. Test sırasında çocuğun aylık cinsinden tam yaşını dikkate alarak ek bir düzeltme yapar. Bu, Yıl 6\'daki en büyük ve en küçük çocuklar arasındaki gelişimsel farkı dengelemek için önemlidir.' },
      { q: 'Ham puan neden yetersizdir?', a: 'Ham bir puan — örneğin 60 üzerinden 43 — yalnızca bir şey söyler: çocuğunuz o testte o gün soruların %72\'sini doğru cevapladı. Testin kolay mı zor mu olduğunu söylemez. Aynı yaştaki diğer çocukların nasıl performans gösterdiğini söylemez. Standartlaştırılmış puan ise yaşı, test güçlüğünü ve referans popülasyonun performansını hesaba katar.' },
      { q: '130 standartlaştırılmış puan nedir?', a: '130 standartlaştırılmış puan, ortalamanın iki standart sapma üstündedir ve yaklaşık 98. yüzdeliğe karşılık gelir. Bu, çocuğun yaşıt akranlarının yalnızca %2\'sinden daha yüksek puan aldığı anlamına gelir. Resmi değerlendirmelerde "Çok Üstün" olarak sınıflandırılır ve üstün yetenekli programların büyük çoğunluğu için giriş eşiğini temsil eder.' },
      { q: '100 standartlaştırılmış puan kötü bir puan mı?', a: 'Hayır. 100 standartlaştırılmış puan tam olarak ortalaması anlamına gelir — 50. yüzdelik. Çocuk, yaşıt akranlarının tam olarak orta noktasında performans sergilemiştir. Birçok ebeveyn yüzde 50\'yi zayıf bir sonuç olarak yorumlar; oysa bu, popülasyon medyanında performans sergilemektedir.' },
      { q: 'Standartlaştırılmış puan üstün yetenekli program için ne olmalı?', a: 'Çoğu üstün yetenekli program 130 veya üzerinde puan (98. yüzdelik üzeri) gerektirir. Çekme-destek zenginleştirme programları genellikle 90–95. yüzdeliki kabul eder. New York\'un kent çapındaki Üstün Yetenekli ve Yetenekli programı tarihsel olarak 99. yüzdeliği gerektirmiştir.' },
      { q: 'Standartlaştırılmış puanı nasıl yorumlamalıyım?', a: 'Standartlaştırılmış puanı, çocuğunuzun sabit bir özelliği olarak değil, belirli bir andaki performansının anlık görüntüsü olarak yorumlayın. Bugün 65. yüzdelikte puan alan bir çocuk, 12 ay sonra da 65. yüzdelikte kalmak zorunda değildir. Özellikle sözel akıl yürütme ve matematikte standartlaştırılmış puanlar, hedefli hazırlığa gerçekten duyarlıdır.' },
    ],
    cta: {
      heading: 'Çocuğunuzun standartlaştırılmış puanını alın',
      body: 'PISA, GL Assessment ve profesyonel bilişsel testlerin kullandığı ortalama 100, SD 15 ölçeğinde ücretsiz adaptif değerlendirme.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'nwea-map-puanlari-aciklamasi',
    contentSlug: 'nwea-map-scores-explained',
    title: 'NWEA MAP Puanları Açıklandı: RIT Puanları Ne Anlama Gelir?',
    shortTitle: 'NWEA MAP Puanları 2026: Sınıfa Göre RIT Aralıkları',
    description: 'Sınıfa göre NWEA MAP RIT puanları: okuma, matematik ve fen için 2025–26 yüzdelikleri, sınıf ortalamaları ve üstün yetenek programı eşikleri.',
    tldr: `NWEA MAP Growth, yüzde doğru değil RIT (Rasch Birimi) ölçeği kullanır. Güz döneminde ulusal Matematik ortalaması 3. Sınıfta ${mathRit(3, 50)}, 8. Sınıfta ${mathRit(8, 50)} puandır. 5. Sınıfta 95. yüzdelik RIT ${mathRit(5, 95)}, 99. yüzdelik RIT ${mathRit(5, 99)} puana karşılık gelir. Üstün yetenekli tanımlama programları genellikle seçiciliğe bağlı olarak 95–99. yüzdelikteki puanları gerektirir.`,
    date: '2026-10-03',
    dateModified: '2026-12-23',
    readTime: '8 dk okuma',
    tags: ['NWEA MAP', 'RIT Puanları', 'ABD Eğitimi', 'Üstün Yetenekli Programlar', 'Değerlendirme'],
    faqs: [
      { q: 'NWEA MAP testinde RIT puanı nedir?', a: `RIT (Rasch Birimi) puanı, K–12 müfredatının tamamını kapsayan sürekli eşit aralıklı bir ölçekteki konumdur. Yüzde puanından farklı olarak, aynı RIT puanı hangi sınıf düzeyinde olursa olsun aynı bilgi düzeyi anlamına gelir. Güz döneminde Matematik ortalaması anaokulunda RIT ${mathRit('K', 50)}, 5. Sınıfta ${mathRit(5, 50)} puandır.` },
      { q: 'Çocuğumun sınıfı için iyi bir MAP puanı nedir?', a: `Sonbahar MAP Matematik RIT ortalama puanları: 3. Sınıf ${mathRit(3, 50)}, 4. Sınıf ${mathRit(4, 50)}, 5. Sınıf ${mathRit(5, 50)}, 6. Sınıf ${mathRit(6, 50)}, 7. Sınıf ${mathRit(7, 50)}. Sınıf ortalamasının yaklaşık 11 puan üzerinde bir puan (75. yüzdelik) güçlü kabul edilir. Ortalamanın yaklaşık 21 puan üzerinde bir puan (yaklaşık 90. yüzdelik) pek çok bölgede üstün yetenekli değerlendirme yönlendirmesini tetikler.` },
      { q: 'Hangi MAP puanı çocuğu üstün yetenekli programlara uygun kılar?', a: 'Üstün yetenekli yönlendirme için MAP kullanan çoğu bölge, çocuğun sınıfı için 90 veya 95. yüzdelikte değerlendirme başlatır. Bu yüzdeliklere karşılık gelen RIT puanı sınıfa göre değişir. Örneğin 4. Sınıf öğrencisinin Matematik RIT 215 puanı yaklaşık 90. yüzdeliğe karşılık gelir. Eşikler önemli ölçüde farklılık gösterdiğinden bölgenizin spesifik politikasını kontrol edin.' },
      { q: 'NWEA MAP testi ne sıklıkla verilir?', a: 'Çoğu okul MAP Growth testini yılda iki veya üç kez uygular — genellikle sonbahar, kış ve ilkbahar dönemlerinde. Bu, mevcut başarı düzeyinin yanı sıra zaman içindeki büyümeyi de takip etmeyi sağlar. Büyüme eğrisi (öğrencinin yılda kaç RIT puan kazandığı), akademik açıdan ileri öğrencileri belirlemede mutlak puandan çoğunlukla daha yararlı bir bilgidir.' },
      { q: 'RIT puanı ile yüzdelik arasındaki fark nedir?', a: 'RIT puanı mutlak bir ölçüdür — çocuğunuzun sınıfından bağımsız olarak K–12 bilgi sürekliliğinde nerede durduğunu gösterir. Yüzdelik ise göreli bir ölçüdür — çocuğunuzun RIT puanını okulun aynı dönemindeki aynı sınıftaki ulusal norm grubuyla karşılaştırır. Üstün yetenekli tanımlama için yüzdelik daha yaygın kullanılan ölçüttür.' },
      { q: 'Büyüme takibi neden önemlidir?', a: 'MAP\'ın en değerli özelliklerinden biri büyüme takibidir. NWEA yalnızca durum için değil, büyüme için de normlar yayımlar. Matematikte güzden ilkbahara tipik büyüme: K–2. Sınıf yaklaşık 15–17 RIT puan; 3–5. Sınıf yaklaşık 10–15 RIT puan; 6–8. Sınıf yaklaşık 7–10 RIT puan. Bu normların üzerinde büyüyen bir çocuk hızlandırılmış büyüme göstermektedir.' },
      { q: 'Yüksek MAP puanı üstün yetenekli tanımlama için ne anlama gelir?', a: 'Pek çok bölgede yüksek MAP Growth puanı, üstün yetenekli yönlendirmeyi tetikleyen temel göstergelerden biridir. Yaygın eşikler bir veya daha fazla alanda 90 veya 95. yüzdeliktir. Çocuğunuzun MAP puanı bu eşiklerde veya üzerindeyse okuldan açıkça üstün yetenekli değerlendirme yönlendirmesi istemek yerinde olur.' },
      { q: 'Düşük MAP puanına ne yapmalıyım?', a: '25. yüzdeliğin altında MAP puanı veya normun önemli ölçüde altında büyüme eğrisi, çocuğunuzun ek akademik destek ihtiyacı olabileceğini gösterir. İlk adım, MAP sonucunun sınıf performansıyla tutarlı olup olmadığını anlamak için öğretmenle görüşmektir. MAP tek bir veri noktasıdır; sınıf performansı güçlüyse ama MAP puanları düşükse bu tutarsızlık incelenmeye değer.' },
      { q: 'MAP puanları Eduentry gibi uluslararası değerlendirmelerle nasıl karşılaştırılır?', a: 'MAP\'ın RIT ölçeği doğrudan uluslararası standartlaştırılmış puanlarla (ortalama 100, SD 15) karşılaştırılamaz çünkü farklı ölçüm sistemleri kullanırlar. Ancak ikisi de adaptif testleri ve IRT kalibrasyonunu kullanan psikometrik olarak sağlam değerlendirmelerdir. Uluslararası konumlandırma için Eduentry gibi uluslararası normlarla kıyaslayan değerlendirmeler daha doğrudan karşılaştırma sağlar.' },
      { q: 'MAP puanım neden yüzde doğru değil?', a: 'MAP Growth, bilgi kümesini K–12 süresince kapsayan eşit aralıklı bir ölçek olan RIT ölçeğini kullanır. Yüzde doğru, testin güçlük derecesine ve soruların seçimine bağlıdır — sabit bir referans noktası sağlamaz. RIT puanı ise adaptif olup hangi sorular seçilirse seçilsin aynı düzey bilgiyi her zaman aynı RIT değerinde ölçer.' },
    ],
    cta: {
      heading: 'Çocuğunuzun uluslararası konumunu görün',
      body: 'Uluslararası bilişsel değerlendirmelerin kullandığı ölçekle standart puan ve yüzdelik sıralaması içeren ücretsiz adaptif değerlendirme.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'nwea-map-puani-dustu',
    contentSlug: 'nwea-map-score-dropped',
    title: 'Çocuğumun MAP Puanı Düştü: Ne Anlama Gelir ve Ne Yapmalıyım?',
    shortTitle: 'MAP Puanı Düştü: Nedenleri ve Çözümü',
    description: 'MAP RIT puanındaki düşüş her zaman gerçek bir gerilemeyi göstermez. Bu rehber düşüşün nedenlerini, normalin ne olduğunu ve atılacak adımları açıklar.',
    tldr: '1–3 RIT puanlık düşüş MAP Growth\'un ölçüm hata payı dahilindedir ve gerçek bir öğrenme kaybına işaret etmez. 4+ RIT puanlık düşüş — özellikle Güz–İlkbahar döneminde — inceleme gerektirir. NWEA araştırmalarına göre ilkokul öğrencileri yaz tatilinde Matematikten ortalama 2–3 RIT puan kaybeder; bu nedenle sonbahar puanlarının bir önceki ilkbahardan düşük olması yaygındır.',
    date: '2026-10-22',
    dateModified: '2026-10-22',
    readTime: '8 dk okuma',
    tags: ['NWEA MAP', 'RIT Puanları', 'ABD Eğitimi', 'Değerlendirme', 'Ebeveyn Rehberi'],
    faqs: [
      { q: 'MAP puanlarının düşmesi normal mi?', a: 'Belirli bir ölçüde evet. 1–3 RIT puanlık düşüş MAP Growth\'un ölçüm standart hatasının dahilindedir ve gerçek bir öğrenme kaybına işaret etmez. Yaz kayıpları da normaldir: çoğu ilkokul öğrencisi yaz tatilinde 2–3 Matematik RIT puanı kaybeder. 4+ RIT puanlık düşüş okul yılı boyunca (Güz–İlkbahar) gerçekleştiyse dikkatle incelenmelidir.' },
      { q: 'MAP puanları neden düşer?', a: 'En yaygın beş neden: (1) yaz öğrenme kaybı; (2) ölçüm hatası — MAP Growth yaklaşık 3 RIT puanlık standart hataya sahiptir; (3) sınav günü koşulları — yorgunluk, hastalık veya düşük motivasyon; (4) belirli bir beceri kümesindeki gerçek öğrenme boşluğu; (5) içerik alanı geçişi — bazı öğrenciler test yeni bir beceri alanını örneklemeye başladığında geçici düşüş yaşar.' },
      { q: 'Çocuğumun MAP puanındaki düşüş ciddi mi nasıl anlarım?', a: 'Düşüşü beklenen büyüme normlarıyla karşılaştırın. Okul yılı boyunca yaşandıysa (Güz–İlkbahar) daha anlamlıdır. Alt test puanlarına bakın: yalnızca bir alanda düşüş varsa belirli bir beceri boşluğuna işaret eder. İki ardışık test döneminde sürekli düşüş neredeyse her zaman hedefli müdahale gerektirir.' },
      { q: 'MAP puanı önemli ölçüde düştüyse ne yapmalıyım?', a: 'Önce hangi alt test alanının en fazla düştüğünü belirleyin. Öğretmenden Öğrenme Yoğunluğu raporunu isteyin. Belirli beceri boşluğunu hedef alın. Matematik\'te 4–7. Sınıflarda kesirler ve orantısal akıl yürütme en yaygın sorun alanlarıdır. Okuma\'da sözcük dağarcığı derinliği ve çıkarım becerileri tipik boşluklardır.' },
    ],
    cta: {
      heading: 'Tam olarak nerede boşluk var, öğrenin',
      body: 'Eduentry\'nin ücretsiz adaptif değerlendirmesi sözel akıl yürütme, sayısal düşünme ve sözel olmayan akıl yürütme konusunda çocuğunuzun düzeyini saptar.',
      label: 'Ücretsiz adaptif değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'nwea-map-okuma-puani-nasil-yukseltilir',
    contentSlug: 'how-to-improve-map-reading-score',
    title: 'Çocuğumun MAP Okuma Puanını Nasıl Yükseltebilirim? Sınıfa Göre Stratejiler',
    shortTitle: 'MAP Okuma Puanını Yükseltme: Sınıfa Göre Kılavuz',
    description: 'MAP Okuma RIT puanını artırmak için kanıta dayalı stratejiler: Lexile düzeyine uygun okuma, morfem temelli sözcük öğretimi, çıkarım çalışması ve grade bazlı kaynaklar.',
    tldr: 'NWEA araştırmalarına göre günde 30+ dakika zevk için okuyan çocuklar yılda 3–4 RIT puan daha fazla kazanır. En etkili iki müdahale: mevcut Lexile düzeyinin 100–200 üzerinde okuma ve morfem temelli sözcük öğretimi. RIT 200\'ün üzerinde MAP Okuma\'da en sık ölçülen beceri çıkarımdır — metinde açıkça belirtilmeyenleri anlayabilmektir.',
    date: '2026-10-22',
    dateModified: '2026-10-22',
    readTime: '11 dk okuma',
    tags: ['NWEA MAP', 'RIT Puanları', 'Okuma', 'ABD Eğitimi', 'Değerlendirme', 'Ebeveyn Rehberi'],
    faqs: [
      { q: 'MAP Okuma gerçekte neyi test eder?', a: 'MAP Okuma üç ana beceri alanını test eder: (1) edebi metin — hikâye unsurları, karakter motivasyonu, tema, mecaz; (2) bilgilendirici metin — ana fikir, metin yapısı, yazarın amacı, kanıta dayalı çıkarım; (3) sözcük dağarcığı — bağlamda sözcükler, akademik dil, sözcük ilişkileri. RIT 200\'ün üzerinde çıkarım soruları testin en büyük bölümünü oluşturur.' },
      { q: 'MAP puanını iyileştirmek için çocuğum hangi Lexile düzeyinde okumalı?', a: 'Optimal okuma düzeyi mevcut bağımsız okuma düzeyinin 100–200 Lexile üzerindedir. Yalnızca mevcut düzeyde okumak mevcut beceriyi korur ama geliştirmez. MAP aile raporu genellikle bir Lexile aralığı içerir — bu aralığı kitap ve makale seçiminde kullanın.' },
      { q: 'Sözcük dağarcığı için en etkili yöntem nedir?', a: 'Kelime listesi ezberlemek yerine morfem öğretimi daha verimlidir. Latince "cred" (inanmak) kökünü öğrenen bir çocuk credible, incredible, credential, discredit ve accredit sözcüklerini daha önce karşılaşmadan çözebilir. Haftada 2–3 kök, gerçek metinlerde pratik yaparak öğretmek flash kartlardan çok daha etkilidir.' },
      { q: 'MAP Okumada bir yılda kaç RIT puan kazanılabilir?', a: 'Hedefe yönelik çalışmayla ilkokul öğrencilerinde yılda 4–8 RIT puan, ortaokul öğrencilerinde 3–6 RIT puan kazanmak mümkündür. Sözcük dağarcığı boşluğu olan ortaokul öğrencileri morfem ve analitik okuma çalışmasıyla 4–7 puan kazanabilir.' },
    ],
    cta: {
      heading: 'Çocuğunuzun okuma düzeyini tam olarak görün',
      body: 'Eduentry\'nin ücretsiz adaptif değerlendirmesi sözel akıl yürütme ve okuma kavrayışını gerçek zamanlı olarak çocuğunuzun düzeyine göre uyarlar. 45 dakika. Kayıt gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'nwea-map-matematik-puani-nasil-yukseltilir',
    contentSlug: 'how-to-improve-map-math-score',
    title: 'Çocuğumun MAP Matematik Puanını Nasıl Yükseltebilirim? Sınıfa Göre Stratejiler',
    shortTitle: 'MAP Matematik Puanını Yükseltme: Sınıfa Göre Kılavuz',
    description: 'MAP Matematik RIT puanını artırmak için sınıfa göre stratejiler: kesir engeli, orantısal akıl yürütme, RIT bandına göre kaynaklar ve 12 haftalık iyileştirme planı.',
    tldr: 'NWEA öğrenme yoğunluğu araştırmalarına göre kesir akıcılığı 4–7. Sınıf öğrencilerinde (RIT 195–220) en yaygın büyüme engelidir. RIT 195\'in altında sayı hissi ve işlem akıcılığı kısıtlayıcıdır. RIT 220\'nin üzerinde orantısal akıl yürütme ve cebirsel düşünme sonraki kademeyi açar. Gerçekçi hedefli iyileştirme: 12–16 haftalık odaklı pencerede 3–6 RIT puan.',
    date: '2026-10-22',
    dateModified: '2026-10-22',
    readTime: '11 dk okuma',
    tags: ['NWEA MAP', 'RIT Puanları', 'Matematik', 'ABD Eğitimi', 'Değerlendirme', 'Ebeveyn Rehberi'],
    faqs: [
      { q: 'MAP Matematik gelişiminin önündeki en büyük engel nedir?', a: '4–7. Sınıf öğrencilerinde (RIT 195–220) kesir akıcılığı en yaygın büyüme engelidir. Tam sayıları hızla hesaplayan ancak kesir kavramlarında zorlanan öğrenciler, pratik hacminden bağımsız olarak RIT 205–210 civarında duraksayacaktır. İki ila üç haftalık kavramsal kesir çalışması genellikle 3–5 RIT puan iyileşme sağlar.' },
      { q: 'Hangi MAP Matematik becerilerine odaklanmalıyım?', a: 'NWEA MAP Öğrenme Yoğunluğunu kullanın — her RIT bandı için belirli becerileri eşleyen ücretsiz bir kaynak. Çocuğunuzun güncel Matematik RIT puanını bulun ve bir üst 5 puanlık bandı arayın; bu bant önce çalışılacak becerileri listeler.' },
      { q: 'Khan Academy MAP Matematik ile uyuşuyor mu?', a: 'Khan Academy RIT puanlarıyla değil MAP sınıf eşdeğerleriyle örtüşür. 5. Sınıfta RIT 215\'te olan bir çocuk Khan Academy\'de 7. Sınıf içeriğini çalışmalıdır. Kesin uyum için çocuğunuzun RIT puanını NWEA Öğrenme Yoğunluğuyla çapraz referans verin.' },
      { q: 'MAP Matematik\'te neden belirli bir RIT düzeyinde takılıp kalınır?', a: 'Çoğu duraksama bir kavramsal geçişe karşılık gelir: tam sayılar → kesirler (RIT 195–205), kesirler → oran ve orantı (RIT 210–220), orantısal düşünce → cebirsel düşünce (RIT 220–228). Bu geçişler daha fazla prosedürel pratikle değil kavramsal anlayışla aşılır.' },
    ],
    cta: {
      heading: 'Çocuğunuzu tutan tam beceri boşluğunu bulun',
      body: 'Eduentry\'nin ücretsiz adaptif değerlendirmesi sayısal düşünme ve akıl yürütme konusunda çocuğunuzun düzeyini gerçek zamanlı olarak belirler.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'gramer-okulu-giris-sartlari-2026',
    contentSlug: 'grammar-school-entry-requirements-2026',
    title: 'Gramer Okulu (Seçici Lise) Giriş Şartları 2026: Puanlar, Yüzdelikler ve Nasıl Uygun Hale Gelinir',
    shortTitle: 'Gramer Okulu Giriş Şartları 2026: Bölgeye Göre SAS Puanları',
    description: '2026\'da İngiltere\'de grammar school (seçici lise) için hangi puan gerekir? Bölgelere göre SAS eşikleri, yüzdelik kıyasları ve lise giriş şartları bu rehberde.',
    tldr: 'Kent ve Essex\'te 11+ seçici kayıt geçiş puanı yaklaşık SAS 111–113\'tür. Buckinghamshire\'da (CEM) eşik yaklaşık SAS 118\'dir. Barnet ve Sutton\'daki en rekabetçi Londra okulları SAS 121–132 gerektirir — ve yüksek puan alan çocuklar bile daha yüksek puan alan başvuru sahipleri yakın mesafede yaşıyorsa yer alamayabilir.',
    date: '2026-10-03',
    dateModified: '2026-10-03',
    readTime: '8 dk okuma',
    tags: ['Gramer Okulları', '11+', 'Giriş Şartları', '2026'],
    faqs: [
      { q: '2026\'da gramer okuluna girebilmek için hangi SAS puanı gerekir?', a: 'Geçiş puanı bölgeye göre değişir. Kent ve Essex\'te yaklaşık SAS 111–113, çocuğu genellikle seçici kayıt listesine koyar. Buckinghamshire\'da (CEM) eşdeğer eşik yaklaşık 118\'dir. En rekabetçi Londra okulları (Barnet, Sutton) için çocukların 121–132 puanı gerçekçi biçimde yer alabilmesi gerekir; bu okullar yüksek puanlarda bile yoğun biçimde aşırı talep görmektedir.' },
      { q: '11+\'ı geçmek ile gramer okulu yerine almak arasındaki fark nedir?', a: '11+\'ı geçmek (seçici kayıt geçiş puanına ulaşmak) zorunludur ama aşırı talep gören okullarda yeterli değildir. Okullar seçici başvuranları ikincil kriterlere göre sıralar — genellikle kardeşler, sonra okula yakınlık. En rekabetçi Londra gramer okullarında 125 puan alan çocuklar, 128 puan alıp daha yakın yaşayan çocuklara öncelik verildiğinden yer alamayabilir.' },
      { q: 'İngiltere\'de kaç gramer okulu var?', a: 'İngiltere\'de yaklaşık 163 gramer okulu vardır ve ortaokul öğrencilerinin yaklaşık %5\'ine eğitim vermektedir. Kent (32 okul), Buckinghamshire (13), Birmingham (5), Essex (4) ve Barnet ile Sutton dahil çeşitli Londra ilçelerinde yoğunlaşmaktadır.' },
      { q: 'Çocuğum 11+\'ı geçemezse ne olur?', a: '11+\'ı geçemeyen çocuklar, öğrencilerin büyük çoğunluğunu eğiten ve pek çok mükemmel okulu barındıran seçici olmayan devlet ortaokullarına gider. Bazı bölgeler, çocuğun puanı sınır bandındaysa veya sınav gününde hafifletici koşullar varsa itiraz imkânı sunar. Dardan kaçıran çocuklar da bazı okullarda 13+ yaşında yeniden başvurabilir.' },
      { q: 'Geçiş puanı ile rekabetçi puan arasındaki fark nedir?', a: 'Geçiş puanı, çocuğun gramer okulu eğitimine akademik olarak uygun olduğunu gösterir. Rekabetçi puan ise ikincil kriterler göz önüne alındığında belirli bir aşırı talep gören okulda gerçekten yer alabilmek için gereken puandır. Rekabetçi olmayan bölgelerde (Essex ve Hertfordshire\'ın bazı bölgeleri) ikisi neredeyse aynıdır; rekabetçi bölgelerde (Londra, Kent\'in üst okulları) arasında önemli bir fark vardır.' },
      { q: 'Sınır bölge nedir?', a: 'Çoğu okul, yayımlanan geçiş puanının iki ile dört SAS puanı her iki tarafında gayri resmi bir sınır bandı uygular. Bu banttaki çocuklar ikincil kriterlere (kardeş, mesafe) göre değerlendirilir. Sınır bölgede olmak başarısızlıkla aynı anlama gelmez.' },
      { q: 'Hangi sınav kurulları kullanılır?', a: 'GL Assessment (Kent, Essex, Hertfordshire ve birçok bireysel okul), ayrı kağıtlarda Sözel Akıl Yürütme, Sözel Olmayan Akıl Yürütme, İngilizce ve Matematik sınar ve SAS üretir. CEM (Durham Üniversitesi, Buckinghamshire ve diğerleri), soruları konu bazında etiketlemeden sözel yetenek, sayısal akıl yürütme ve uzamsal becerileri harmanlar.' },
      { q: '11+ itiraz süreci nasıl işler?', a: '11+\'dan sonra yer verilmezse bağımsız bir panele itiraz hakkınız vardır. İtirazlar iki gerekçeyle kabul edilebilir: idari kriterlerin uygulanmasındaki hata veya çocuğun okul büyüklüğü sınırlamasından daha ağır basan menfaatleri. Gramer okulu itirazları pratikte kazanılması daha zordur; ancak çocuğun sınav günü hasta olduğuna dair tıbbi kanıt gibi zorlayıcı kanıtlar varsa başarılı olabilir.' },
      { q: 'Eduentry puanları gramer okulu 11+ ile nasıl ilişkilidir?', a: 'Eduentry, GL Assessment ile aynı standartlaştırılmış ölçeği (ortalama 100, standart sapma 15) kullanır. 115 Eduentry puanı çocuğu 84. yüzdeliğe yerleştirir — bu, Londra dışındaki çoğu gramer okulu için rekabetçi giriş aralığına karşılık gelir. 121 Eduentry puanı yaklaşık 92. yüzdeliğe karşılık gelir.' },
      { q: 'GL Assessment mi CEM mi daha zor?', a: 'CEM sınavının çoğu aile için GL Assessment\'tan daha zor olduğu düşünülür çünkü soruları konu bazında etiketlemez ve standart sözel akıl yürütme alıştırma kitaplarıyla hazırlanmak daha zordur. GL Assessment kategorilere ayrılmış soru türleriyle belirli bir sınava hazırlanmaya olanak tanır. Her iki format da giriş standardı aynı olup hedef okulunuzun hangi kurulu kullandığını bilmek, hazırlık materyali satın almadan önce temel adımdır.' },
    ],
    cta: {
      heading: 'Çocuğunuzun gramer okulu şansını öğrenin',
      body: 'İngiltere genelinde gramer okulu giriş sınavlarının kullandığı ölçekle standart puan ve yüzdelik sıralaması içeren ücretsiz adaptif değerlendirme.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: '11-plus-sinavina-hazirlik-rehberi',
    contentSlug: 'how-to-prepare-for-11-plus',
    title: '11+ Sınavına Evde Nasıl Hazırlanılır: Seçici Lise Hazırlığı için Tam Ebeveyn Rehberi',
    shortTitle: '11+ Sınavına Evde Nasıl Hazırlanılır',
    description: '11+ seçici lise sınavına evde hazırlık rehberi: sözel ve sözel olmayan akıl yürütme, matematik ve İngilizce için önerilen 18 aylık çalışma takvimi.',
    tldr: 'Çoğu aile sınava 12–18 ay öncesinden başlar; sınav genellikle 6. Yıl\'ın Eylül veya Ekim ayında yapılır. Etkili hazırlık, erken aşamada (4–5. Yıl) haftada 3–4 saat olup son 3 ayda haftada 5–7 saate çıkar ve 20–30 dakikalık günlük seanslar şeklinde yürütülür. Test edilen dört ders İngilizce, Matematik, Sözel Akıl Yürütme ve Sözel Olmayan Akıl Yürütme\'dir.',
    date: '2026-10-03',
    dateModified: '2026-10-03',
    readTime: '8 dk okuma',
    tags: ['11+', 'Gramer Okulları', 'Hazırlık', 'Ebeveyn Rehberi'],
    faqs: [
      { q: '11+ için ne zaman hazırlanmaya başlamalıyım?', a: 'Çoğu aile, genellikle 6. Yıl\'ın Eylül veya Ekim ayında yapılan sınavdan 12–18 ay önce yapılandırılmış hazırlığa başlar. 4. Yıl\'da veya 5. Yıl\'ın başında başlamak idealdir — becerileri sınav kaygısı yaratmadan kademeli olarak geliştirmeye zaman tanır. İlk adım, mevcut güçlü yönleri ve eksiklikleri tespit etmek için tanısal bir değerlendirme yapmaktır.' },
      { q: 'Özel ders olmadan evde 11+\'a hazırlanmak mümkün müdür?', a: 'Evet. Pek çok çocuk 11+\'a yalnızca pratik kitaplar, ücretsiz çevrimiçi kaynaklar ve çevrimiçi adaptif değerlendirme platformları aracılığıyla hazırlanır. Tutarlılık anahtardır — günde 20–30 dakika odaklı pratik, aralıklı yoğun seanslardan daha etkilidir. Dört dersin tamamını kapsayan (İngilizce, Matematik, Sözel Akıl Yürütme, Sözel Olmayan Akıl Yürütme) yapılandırılmış bir plan zorunludur.' },
      { q: '11+ sınavında hangi dersler var?', a: '11+ genellikle dört dersi kapsar: İngilizce (okuma anlama, dilbilgisi, kelime bilgisi), Matematik (aritmetik, cebir, geometri), Sözel Akıl Yürütme (kelime analojileri, diziler, kodlar) ve Sözel Olmayan Akıl Yürütme (şekil desenleri, matrisler, uzamsal akıl yürütme). Test edilen dersler sınav kuruluna bağlıdır.' },
      { q: 'Çocuğum 11+ için haftada kaç saat pratik yapmalı?', a: 'Erken hazırlık aşamasında (12–18 ay öncesinde) haftada 3–4 saat, 5–6 kısa günlük seans şeklinde yeterlidir. Son 3 ayda bu haftada 5–7 saate çıkabilir. Haftada 10 saatten fazla pratik verimsizdir ve anlamlı puan artışı olmadan kaygıyı artırır.' },
      { q: 'GL Assessment ile CEM arasındaki fark nedir?', a: 'GL Assessment (Kent, Essex, Hertfordshire) her dersi ayrı ayrı sınar; sorular açıkça etiketlenmiştir. CEM (Buckinghamshire, Birmingham) sözel ve sayısal akıl yürütmeyi etiket olmadan harmanlar; pek çok çocuk bunu daha zor bulmaktadır. Hazırlık materyali almadan önce hedef okulunuzun hangi kurulu kullandığını bilmek zorunludur.' },
      { q: '11+ geçiş puanı nedir?', a: 'Geçiş puanı bölgeye ve okula göre önemli ölçüde değişir. Kent ve Essex\'te yaklaşık SAS 111–113 çocuğu seçici kayıt listesine koyar. En çok aşırı talep gören Londra ilçelerinde (Barnet, Sutton) SAS 125+ bile daha yüksek puan alan başvuru sahipleri daha yakın yaşıyorsa yer garantisi vermeyebilir.' },
      { q: 'Çocuk 11+\'a özel ders olmadan kendi kendine hazırlanabilir mi?', a: 'Evet — pek çok çocuk 11+\'a tamamen kendi kendine çalışma ve ebeveyn desteğiyle hazırlanır. Temel kaynaklar: yapılandırılmış pratik çalışma kitabı serisi (Bond, CGP veya Schofield & Sims yaygın olarak kullanılır), ilerlemeyi takip etmek için adaptif çevrimiçi değerlendirme ve spesifik sınav kurulunun geçmiş soruları. Özel ders, özellikle kendi motivasyonunu sağlamakta zorluk çeken veya belirli konu eksiklikleri olan çocuklar için değer katar.' },
      { q: '11+ bilgi mi yetenek mi sınar?', a: '11+ ikisinin kombinasyonunu sınar. İngilizce ve Matematik testleri müfredat bilgisini (KS2 içeriği) sınarken, Sözel ve Sözel Olmayan Akıl Yürütme testleri okul öğreniminden bağımsız temel bilişsel yeteneği ölçmek üzere tasarlanmıştır. Pratikte tüm dört bileşen, akıl yürütme testleri dahil, hedefli hazırlığa yanıt verir.' },
      { q: '11+ sınav günü ne olur?', a: '11+ genellikle 6. Yıl\'ın Eylül ayında yapılır; çoğu ilçe tek bir oturumla sınavı çocuğun kendi okulunda veya belirlenmiş bir sınav merkezinde gerçekleştirir. Çocuklar her biri 45–60 dakika süren bir veya iki bölüm yapar. Sonuçlar genellikle Ekim\'de, ikincil okul başvuru formunda gramer okulu tercihlerini dahil etmek için gönderilir.' },
      { q: 'Çocuğum deneme 11+ sınavına girmeli mi?', a: 'Evet — zamanlı koşullarda tam deneme sınavları en etkili hazırlık biçimlerinden biridir. Sınav dayanıklılığı oluşturur, sınav kaygısını azaltır ve zamansız pratik sırasında görünmez olan zaman yönetimi zayıflıklarını ortaya çıkarır. Gerçek sınavdan 2–3 ay önce en az 3–4 tam deneme yapılması hedeflenmelidir.' },
    ],
    cta: {
      heading: 'Çocuğunuzun 11+ kıyaslamasını bugün alın',
      body: 'Standartlaştırılmış puan, yüzdelik sıralaması ve yapay zeka destekli önerilerle İngilizce, Matematik, Sözel ve Sözel Olmayan Akıl Yürütme alanlarında ücretsiz adaptif değerlendirme.',
      label: 'Ücretsiz 11+ pratik testini başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'gelecekte-issiz-kalmamak-icin-aliskanliklar',
    contentSlug: 'habits-to-avoid-future-unemployment',
    title: 'Çocuğun Gelecekte İşsiz Kalmaması için Şimdiden Edinmesi Gereken 8 Alışkanlık',
    shortTitle: 'Çocuğun İşsiz Kalmaması için Alışkanlıklar',
    description:
      'Çocuğunuzun gelecekte işsiz kalmaması için 8 alışkanlık: eleştirel düşünme, dijital okuryazarlık, finansal zeka ve gerçek iş deneyimi.',
    tldr: 'McKinsey\'nin araştırmasına göre 2030\'a kadar küresel iş gücünün %14\'ü — yaklaşık 375 milyon çalışan — meslek değiştirmek zorunda kalacak. Yapay zekanın kolayca ikame edemediği beceriler ise tutarlı biçimde şunlar öne çıkıyor: eleştirel düşünme, yaratıcılık, duygusal zeka ve inisiyatif. Bu beceriler okul notlarıyla değil, erken yaşta edinilen alışkanlıklarla kazanılıyor.',
    date: '2026-10-04',
    dateModified: '2026-10-04',
    readTime: '13 dk okuma',
    tags: ['Çocuk Gelişimi', 'Kariyer Gelişimi', 'Ebeveyn Rehberi', 'Dijital Okuryazarlık', 'Yapay Zeka', 'Finansal Okuryazarlık', 'Girişimcilik'],
    howToSteps: [
      { name: 'Eleştirel düşünme alışkanlığı geliştirin', text: 'Soru sormayı günlük refleks haline getirin. Çocuğunuz bir içerik okuyunca "Bunu nasıl biliyoruz?", "Başka bir açıklama var mı?" diye sorun. Münazara kulübü, satranç ve mantık bulmacaları bu kası 7 yaşından itibaren geliştirir.' },
      { name: 'Dijital ve yapay zeka okuryazarlığı kazandırın', text: '8–12 yaşta Scratch veya Code.org ile algoritmik düşünceye başlayın. 12–15 yaşta Python temelleri ve veri görselleştirme araçlarına geçin. 15 yaşından itibaren gerçek projeler ve yapay zeka destekli araştırma yaptırın.' },
      { name: 'İletişim becerileri ve duygusal zekayı güçlendirin', text: 'Takım sporları, tiyatro veya münazara kulübüne kaydettirin. Evde "Sence o kişi nasıl hissetti?" ve "Farklı ne yapabilirdin?" sorularını düzenli sorun. LinkedIn\'in 2023 araştırmasına göre işe alım yöneticilerinin %92\'si bu becerilere teknik becerilerden daha çok değer veriyor.' },
      { name: 'Finansal okuryazarlığı gerçek para ile öğretin', text: '6 yaşından itibaren üç kutu sistemi: harca, biriktir, bağışla. Ergenlikte basit bütçeleme, bileşik faiz ve endeks fonu kavramlarını tanıtın. OECD araştırması finansal okuryazarlığın aile içinde, okulda değil öğrenildiğini gösteriyor.' },
      { name: 'Öz yönelimli öğrenme kapasitesi inşa edin', text: 'Çocuğunuz bir konuyla ilgilendiğinde cevabı siz vermeyin; "Bunu nasıl öğrenebilirsin?" diye sorun. Çevrimiçi kurslar, kitaplar ve topluluklara yönlendirin. IBM araştırmasına göre teknik becerilerin yarı ömrü 2,5 yıl — öğrenmeyi öğrenmek en değerli meta beceri.' },
      { name: 'Girişimcilik zihniyeti ve inisiyatif geliştirin', text: 'Okulda fark ettiği bir sorunu öğretmenine öneri olarak iletmesini teşvik edin. Küçük ama tamamlanmış bir inisiyatif bu kasın gelişmesini sağlar. WEF 2025 raporuna göre girişimcilik zihniyeti işverenlerin en çok aradığı ilk 10 yeterlilik arasında.' },
      { name: 'Gerçek dünya iş deneyimi edindirin', text: '14–16 yaşından itibaren yapılandırılmış staj veya iş deneyimi yerleştirmesi ayarlayın. Education and Employers araştırması, 16 yaşından önce en az dört işveren teması olan gençlerin 19 yaşında işsiz kalma olasılığının beş kat daha düşük olduğunu gösteriyor.' },
      { name: 'Zaman yönetimi ve öz disiplin alışkanlığı kazandırın', text: 'Küçük taahhütleri yerine getirme pratiği yapın: her gün 15 dakika okuma, bir görevi bitirmeden diğerine geçmeme. Bu mikro alışkanlıklar birikir. Stanford\'un 40 yıllık araştırması ödülü erteleme kapasitesini en güçlü kariyer başarısı göstergelerinden biri olarak sıralıyor.' },
    ],
    faqs: [
      {
        q: 'Bu alışkanlıkları kaç yaşında başlatmak gerekiyor?',
        a: 'Ne kadar erken o kadar iyi — ama hiçbir zaman geç değil. Temel alışkanlıklar (merak, okuma, sorumluluk üstlenme) 4–6 yaşında başlar. Finansal okuryazarlık ve dijital okuryazarlık 8–10 yaşında somutlaşabilir. Gerçek iş deneyimi ise 14–16 yaşında en yüksek gelişimsel etkiyi üretiyor. Çocuğunuz 12 yaşındaysa yapabileceğiniz çok şey var; 16 yaşındaysa hâlâ erkenci sayılır.',
      },
      {
        q: 'Yapay zeka hangi meslekleri ortadan kaldıracak?',
        a: 'McKinsey Global Institute\'un 2023 analizine göre en yüksek otomasyon riski taşıyan görevler şunlar: veri girişi ve tekrarlayan büro işleri (%78 otomasyon potansiyeli), müşteri hizmetleri temsilciliği (%53), temel muhasebe ve defter tutma (%47). Buna karşın en dirençli alanlar; karmaşık problem çözme, sosyal zeka ve yaratıcılık gerektiren meslekler: hemşirelik, terapi, yazılım mimarliği, girişimcilik, eğitim. Otomasyon genellikle tüm mesleği değil, meslekteki belirli görevleri etkiliyor — dolayısıyla yapay zekanın üstlenemediği görevlerde güçlü olan insanlar avantajlı.',
      },
      {
        q: 'Çocuğuma finansal okuryazarlığı nasıl öğreteceğim?',
        a: 'En etkili yöntem gerçek para ile gerçek kararlar. Yaşına uygun haftalık harçlık verin ve nasıl harcayacağına karışmayın — ama birlikte değerlendirin. Harcama, birikim ve bağış için üç kutu sistemi (harca–biriktir–bağışla) 6 yaşından itibaren işe yarıyor. Ergenlikte basit bütçeleme araçları, endeks fonu gibi yatırım kavramları ve kredi mekanizmasını anlamak kritik önem taşıyor. OECD\'nin araştırması, gençlerde finansal okuryazarlığın okul değil aile içinde öğrenildiğini ortaya koyuyor.',
      },
      {
        q: 'Okul notları yeterli değil mi?',
        a: 'Okul notları gerekli ama yeterli değil. İki adayın not ortalaması eşit olduğunu düşünün — işveren neye bakacak? Gerçek dünya deneyimine, problem çözme geçmişine, iletişim becerisine. LinkedIn\'in 2023 anketine göre işe alım yöneticilerinin %92\'si teknik becerilerden ziyade "yumuşak becerilere" öncelik veriyor. Notlar kapıyı açar; bu alışkanlıklar içeri girmenizi sağlar.',
      },
      {
        q: 'Girişimcilik her çocuk için uygun mu?',
        a: 'Girişimcilik şirket kurmakla eşanlamlı değil. Burada kastedilen zihniyettir: bir sorunu fark etme, çözüm üretme ve inisiyatif alma. Bu zihniyet bir çalışan olarak da, lider olarak da, sanatçı olarak da işe yarar. WEF\'in 2025 İş Gücü Raporu, "girişimcilik zihniyetini" gelecekteki işe alımlarda en çok aranan ilk 10 yeterlilik arasında gösteriyor. Her çocuk girişimci olmayacak; ama her çocuğun inisiyatif alabilmesi gerekiyor.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun şu an nerede durduğunu öğrenin',
      body: '6–17 yaş arası çocuklar için ücretsiz uyarlanabilir değerlendirme. Eleştirel düşünme, sözel ve sayısal akıl yürütme alanlarında uluslararası kıyaslamalı standartlaştırılmış puan.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'deneyimsiz-lisede-staj-ve-is-tecrubesi',
    contentSlug: 'how-to-get-internship-no-experience-high-school',
    title: 'Hiç Deneyim Olmadan Lisede Staj ve İş Tecrübesi Nasıl Kazanılır?',
    shortTitle: 'Deneyimsiz Lisede Staj Nasıl Bulunur',
    description: 'Hiç iş deneyiminiz yok mu? Lise yıllarında staj bulmanın, yeteneklerinizi öne çıkarmanın ve iş dünyasına hazır olmanın 5 adımı — bugün başlayın.',
    tldr: 'Deneyim paradoksunun çözümü basit: işverenlerin aradığı şey geçmiş değil, potansiyeldir. Yetenek haritası çıkarmak, yetkinlik raporu kullanmak, alternatif deneyim yolları denemek ve kişiselleştirilmiş bir başvuru hazırlamak — bu dört adım, özgeçmişinde hiçbir iş deneyimi olmayan bir lise öğrencisini somut bir aday haline getiriyor.',
    date: '2026-10-06',
    dateModified: '2026-10-06',
    readTime: '10 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi', 'Lise', 'Hazırlık'],
    faqs: [
      {
        q: 'Staj yapmak için kaç yaşında olmak gerekiyor?',
        a: '14 yaşından itibaren çoğu açık iş deneyimi programına başvurabilirsiniz. Türkiye\'de lise öğrencileri için 9. sınıftan (15 yaş) itibaren çeşitli staj fırsatları mevcuttur. İngiltere\'de ise Year 10 (14–15 yaş) formal programların başlangıç noktasıdır. Erken başlamak üniversite başvurularına güçlü bir anlatıyla ulaşmanızı sağlar.',
      },
      {
        q: 'Hiç deneyimim yoksa özgeçmişime ne yazarım?',
        a: '"Deneyim" bölümünü "İlgili Deneyim" olarak yeniden adlandırın. Okul projeleri, kulüp faaliyetleri, gönüllülük çalışmaları, kişisel projeler (blog, sosyal medya hesabı, kod projesi) ve aile işletmesine yardım bunların tamamı geçerli materyaldir. Üstüne bir Eduentry hazırlık raporu ekleyerek ölçülmüş yetenek kanıtı sunun.',
      },
      {
        q: 'Hazırlık raporu staj başvurusuna gerçekten yardımcı olur mu?',
        a: 'Evet. Doğrulanmış bir üçüncü taraf hazırlık raporu, işverenlerin öğrenciler arasında ayrım yapmak için kullandıkları "deneyim paradoksunu" çözer. Yetenek, alan bilgisi ve iş yeri becerileri konusunda ölçülmüş veriler sunmak — boş bir özgeçmişin üstesinden gelmenin en pratik yoludur.',
      },
    ],
    cta: {
      heading: 'Staj uygunluk seviyeni ücretsiz öğren',
      body: '14 yaş üstü lise öğrencileri için ücretsiz uyarlanabilir değerlendirme. Yetenek, alan bilgisi ve iş yeri becerileri açısından hazırlık düzeyini keşfet — kişiselleştirilmiş yapay zeka raporu ile.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: '11-plus-sinavi-nedir-tam-rehber',
    contentSlug: 'what-is-the-11-plus-exam-complete-guide',
    title: '11+ Sınavı Nedir? Seçici Lise (Gramer Okulu) Girişi için Tam Ebeveyn Rehberi',
    shortTitle: '11+ Sınavı Nedir? Eksiksiz Rehber',
    description: '11+ seçici lise (gramer okulu) sınavı hakkında eksiksiz ebeveyn rehberi: neler test edilir, puanlama nasıl çalışır, 3 büyük hata ve çocuğunuzun gerçek seviyesini nasıl ölçersiniz.',
    tldr: '11+ sınavı; İngilizce, Matematik, Sözel Akıl Yürütme ve Sözel Olmayan Akıl Yürütme olmak üzere dört alanı test eder — ancak müfredat bilgisini değil, akıl yürütme yeteneğini ölçer. Okul karnesi 11+ başarısının zayıf bir göstergesidir. En büyük üç hata: taban belirlenmeden pratik yapmak, ham yüzde puanlarını yorumlamak ve erken baskı oluşturmak. Çocuğunuzun gerçek 11+ seviyesini ölçmenin en doğru yolu, PISA ve GCSE\'nin kullandığı aynı psikometrik yöntem olan 2PL IRT uyarlanabilir değerlendirmedir.',
    date: '2026-10-07',
    dateModified: '2026-10-07',
    readTime: '12 dk okuma',
    tags: ['11+', 'Gramer Okulu', 'İngiltere Eğitim', 'Akademik Değerlendirme', 'Ebeveyn Rehberi', 'Sınav Hazırlığı'],
    faqs: [
      {
        q: '11+ sınavı nedir?',
        a: '11+ sınavı; İngiltere ve Kuzey İrlanda\'da gramer okulu ve bazı seçici özel okullara giriş için 6. sınıf (10-11 yaş) öğrencileri tarafından alınan seçici bir giriş sınavıdır. İngilizce, Matematik, Sözel Akıl Yürütme ve Sözel Olmayan Akıl Yürütme olmak üzere dört alanı test eder. Sonuçlar, ortalamanın 100, standart sapmanın 15 olduğu bir Standart Yaş Puanı (SAS) olarak bildirilir.',
      },
      {
        q: '11+\'da iyi puan nedir?',
        a: 'Londra dışındaki çoğu gramer okulu için 111-118 SAS (77. ile 88. yüzdelik dilim arası) yeterlidir. Londra\'nın en rekabetçi gramer okulları — QE Boys (Barnet) ve Henrietta Barnett — 127-132 SAS puanı (ulusal en üst %2-4) gerektirmektedir. 115 ve üzeri bir puan, çocuğu yaş grubunun en üst %16\'sına yerleştirir.',
      },
      {
        q: 'Okul karnesi 11+ başarısını öngörür mü?',
        a: 'Güvenilir bir biçimde değil. Okul notları müfredat kapsamını ölçer; 11+ ise ana akım ilkokullarda neredeyse hiç öğretilmeyen sözel ve sözel olmayan akıl yürütme yeteneğini ölçer. Sınıfın en iyisi olan bir çocuk, akıl yürütme becerileri gelişmemişse yine de eşik puanının altında kalabilir.',
      },
      {
        q: '11+ hazırlığına ne kadar erken başlanmalıdır?',
        a: 'Çoğu eğitim danışmanı, sınavdan 12-18 ay önce — 4. veya 5. sınıfın başında — başlamayı tavsiye eder. İlk adım her zaman tanısal bir taban değerlendirmesi olmalı, pratik kağıtları değil. Taban olmadan pratik yapmak, güçlü yönlerde zaman harcamak ve gerçek zayıf noktaları ihmal etmek anlamına gelir.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun gerçek 11+ seviyesini ücretsiz öğrenin',
      body: '6-17 yaş arası çocuklar için ücretsiz uyarlanabilir akademik değerlendirme. 11+\'da test edilen dört alanda — İngilizce, Matematik, Sözel ve Sözel Olmayan Akıl Yürütme — standart puan alın.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.com/tr',
    },
  },
  {
    slug: 'pisa-2025-global-egitim-krizi-ebeveyn-rehberi',
    contentSlug: 'pisa-2025-global-education-crisis-what-parents-need-to-know',
    title: 'PISA 2025 Sonuçları: Küresel Eğitim Krizinde Ebeveynlerin Bilmesi Gerekenler',
    shortTitle: 'PISA 2025 Sonuçları: En Düşük Puanlar Ne Anlama Gelir',
    description:
      'PISA 2025: 2000\'den bu yana en düşük matematik, okuma ve fen puanları. Sonuçların uluslararası aileler için anlamı ve çocuğunuzun küresel konumunu nasıl ölçersiniz.',
    tldr: 'PISA 2025, programın başladığından bu yana en düşük OECD matematik ortalamasını kayıt altına aldı: matematik 470, okuma 474, fen 475. Birleşik Krallık matematik sıralamasında 27.\'ye, okuma sıralamasında 13.\'ye geriledi. Singapur, Japonya ve Güney Kore üç alanda da liderliği sürdürdü. OECD ülkelerinin büyük bölümünde pandemi sonrası toparlanma durdu.',
    date: '2026-10-07',
    dateModified: '2026-10-20',
    readTime: '14 dk okuma',
    tags: ['PISA', 'Akademik Kıyaslama', 'Küresel Eğitim', 'Matematik', 'Okuma'],
    faqs: [
      {
        q: 'PISA nedir ve neden önemlidir?',
        a: 'PISA (Uluslararası Öğrenci Değerlendirme Programı), 91 ülkede 15 yaşındaki öğrencileri matematik, okuma ve fen alanlarında her üç yılda bir test eder. Eğitim sistemlerinin küresel ölçekte nasıl karşılaştırıldığının en yetkili ölçütü olan dünyanın en büyük standartlaştırılmış eğitim kıyaslamasıdır.',
      },
      {
        q: 'PISA 2025\'te matematik ve okuma puanları neden bu kadar düştü?',
        a: 'Araştırmacılar birden fazla faktöre dikkat çekiyor: pandemiden kaynaklanan öğrenme kayıpları, artan dijital dikkat dağınıklığı (öğrencilerin %28\'i sınıf arkadaşlarının cihazlarla fen derslerini bölüp parçaladığını söylüyor) ve içeriği tam kavramadan hızlıca tarama olarak tanımlanan "acele okuma." Acele okuma oranı 2018 ile 2025 arasında neredeyse iki katına çıktı.',
      },
      {
        q: 'Türkiye PISA 2025\'te nasıl performans gösterdi?',
        a: 'PISA 2025 matematik ortalamaları: Singapur 575, Japonya 536, Güney Kore 524, İngiltere 495, Fransa 475, İspanya 472, OECD ortalaması 472, Türkiye 463. Okuma: Singapur 543, Japonya 516, OECD ortalaması 476, İspanya 488, Fransa 479, Türkiye 479. Türkiye okuma puanıyla OECD ortalamasını geçerken matematikte ortalamanın altında kaldı.',
      },
      {
        q: 'Çocuğumun uluslararası arenada nerede durduğunu nasıl öğrenebilirim?',
        a: 'En güvenilir yöntem, çocuğunuzu geniş bir ulusal ya da uluslararası öğrenci grubuyla kıyaslayan standartlaştırılmış uyarlanabilir bir değerlendirmedir. PISA, GL Assessment ve CAT4\'ün kullandığı ortalama-100, SS-15 ölçeğinde sonuç veren bir değerlendirme arayın; bu sayede farklı testlerdeki sonuçları zaman içinde karşılaştırabilirsiniz.',
      },
      {
        q: 'Yapay zeka kullanan öğrenciler daha mı başarısız oluyor?',
        a: 'PISA 2025, metin özetleme veya taslak hazırlama gibi belirli görevler için yapay zeka kullanan öğrencilerin fen puanlarının kullanmayan akranlarına kıyasla yaklaşık 20 puan düşük olduğunu, yani yaklaşık bir yıllık öğrenmeye eşdeğer bir fark bulunduğunu ortaya koydu. Yapay zeka okuryazarlığı eğitimiyle desteklendiğinde, öğrenme amacıyla genel yapay zeka kullanımı olumsuz bir etkiye yol açmadı.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun küresel akademik konumunu ücretsiz öğrenin',
      body: 'Eduentry\'nin uyarlanabilir değerlendirmesi 6–17 yaş arası çocukları PISA ile aynı uluslararası ölçekte matematik, İngilizce, sözel ve sözel olmayan akıl yürütme alanlarında test eder. Bir saat içinde küresel yüzdelik sıranızı öğrenin.',
      label: 'Ücretsiz Değerlendirmeyi Başlat',
      href: 'https://eduentry.com/tr',
    },
  },
  {
    slug: 'isee-ssat-ozel-okul-sinavi-rehberi',
    contentSlug: 'isee-ssat-private-school-guide',
    title: 'ISEE vs SSAT: ABD Özel Lise Giriş Sınavları İçin Eksiksiz Rehber',
    shortTitle: 'ISEE vs SSAT Özel Lise Rehberi',
    description:
      'ISEE ve SSAT karşılaştırması: her özel lise giriş sınavının nasıl işlediği, puanların nasıl raporlandığı, temel farklar, hangisini seçmeli ve nasıl hazırlanılmalı.',
    tldr: 'ISEE, puanları stanin ölçeğinde (1–9) raporlar; SSAT yüzdelik sıralaması verir. ABD\'nin rekabetçi bağımsız okullarının çoğu ISEE\'de 7–9 stanin (77.–99. yüzdelik aralığı) veya SSAT\'ta 75. yüzdelik ve üzerini bekler. Bazı okullar yalnızca bir sınavı kabul ederken diğerleri her ikisini de geçerli sayar.',
    date: '2026-10-07',
    dateModified: '2026-10-07',
    readTime: '8 dk okuma',
    tags: ['ISEE', 'SSAT', 'Özel Okul', 'ABD Eğitimi', 'Giriş Sınavı'],
    faqs: [
      {
        q: 'ISEE ile SSAT arasındaki fark nedir?',
        a: 'Temel pratik farklar: ISEE\'de yanlış yanıt cezası yoktur (her soruyu cevaplayın), SSAT\'ta yanlış yanıt başına ¼ puan düşülür. ISEE yılda en fazla üç kez alınabilir (sınav başına bir kez); SSAT\'ın tekrar sınırlı yoktur. SSAT sözel bölümü analoji kullanır ve pek çok öğrenci bunu ISEE\'nin eşanlamlı ve cümle tamamlama formatından daha zor bulmaktadır.',
      },
      {
        q: 'Özel okul kabulü için iyi bir ISEE puanı nedir?',
        a: 'ISEE puanları bağımsız okul başvurucuları arasındaki stanin 1–9 ölçeğinde raporlanır; 5 ortalama başvurucu seviyesidir. Rekabetçi okullar genellikle 6–7 stanin ararken çok seçici kurumlar 7–9 stanin bekler. Karşılaştırma grubunun diğer özel okul başvurucuları olduğunu unutmayın — ISEE\'de 5 stanin bile genel öğrenci ortalamasının üzerindedir.',
      },
      {
        q: 'ISEE sınavı kaç kez alınabilir?',
        a: 'Öğrenciler ISEE\'yi sınav başına bir kez alabilir. Yılda üç dönem (Güz, Kış, İlkbahar) bulunduğundan 12 aylık sürede en fazla üç kez girilmektedir. Bu durum, tekrar sınırı olmayan SSAT\'a kıyasla ISEE\'yi kötü bir sınav gününe karşı daha az toleranslı kılar. Esneklik isteyen aileler bu nedenle çoğunlukla SSAT\'ı tercih eder.',
      },
      {
        q: 'Tüm ABD özel okulları ISEE veya SSAT istiyor mu?',
        a: 'Akademik olarak seçici bağımsız okulların büyük bölümü, özellikle orta ve üst okul kabulü için ISEE ya da SSAT\'ı zorunlu tutar. Ancak ilkokul düzeyinde ya da ağırlıklı olarak akademik yeteneğe göre seçim yapmayan bazı okullar okul tasarımlı değerlendirmeler kullanır ya da resmi sınav talep etmez. Hedef okulunuzun şartlarını mutlaka kontrol edin.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun uluslararası arenada nerede durduğunu görün',
      body: 'İngiltere, ABD, PISA ve IB standartlarıyla karşılaştırmalı, ücretsiz uyarlanabilir değerlendirme — standartlaştırılmış puan ve yüzdelik sıralama ile.',
      label: 'Ücretsiz Değerlendirmeyi Başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'abd-ust-zeka-programi-test-rehberi',
    contentSlug: 'gifted-program-testing-guide',
    title: 'ABD Üstün Zekâ Programı Test Rehberi: Belirleme Süreci ve Hazırlık',
    shortTitle: 'ABD Üstün Zekâ Programı Testleri 2026: CogAT ve WISC',
    description:
      'ABD üstün zekâ programı belirleme süreci: CogAT, WISC-V, NWEA MAP ve OLSAT testlerinin açıklaması, program türüne göre puan eşikleri ve pratik hazırlık rehberi.',
    tldr: 'ABD üstün zekâ programlarının büyük bölümü resmi tanımlama için 130 veya üzeri bir IQ puanı (98. yüzdelik ve üstü) gerektirir. New York City\'nin Üstün Zekâlı ve Yetenekli programı tarihsel olarak 99. yüzdeliği şart koşmuştur. Destek amaçlı zenginleştirme programları genellikle 90.–95. yüzdelikleri kabul eder. En yaygın grup tarama testi CogAT, en yaygın bireysel IQ testi ise WISC-V\'dir.',
    date: '2026-10-07',
    dateModified: '2026-10-07',
    readTime: '9 dk okuma',
    tags: ['Üstün Zekâ Testi', 'CogAT', 'WISC', 'ABD Eğitimi', 'Üstün Zekâ Programları'],
    faqs: [
      {
        q: 'ABD\'de bir üstün zekâ programına kabul için hangi IQ puanı gereklidir?',
        a: 'ABD üstün zekâ programlarının büyük çoğunluğu resmi tanımlama için 130 veya üzeri bir IQ (98. yüzdelik ve üstü) gerektirmektedir; ancak eşikler değişiklik gösterir. Destek amaçlı zenginleştirme programları genellikle 90.–95. yüzdelikleri yeterli görürken rekabetçi mıknatıs GT okulları çoğunlukla 97.–99. yüzdeliği aramaktadır. New York City\'nin şehir genelindeki Üstün Zekâlı ve Yetenekli programı tarihsel olarak 99. yüzdelikteki öğrencileri kabul etmektedir.',
      },
      {
        q: 'ABD\'de üstün zekâ tanılamasında hangi testler kullanılır?',
        a: 'En yaygın testler şunlardır: grup tarama için CogAT (Bilişsel Yetenekler Testi), bireysel IQ değerlendirmesi için WISC-V (Wechsler Çocuk Zekâ Ölçeği), başarı tabanlı tanımlama için NWEA MAP Growth ve özellikle New York City\'de kullanılan OLSAT (Otis-Lennon Okul Yetenek Testi). Hangi testin uygulandığı eyalet ve ilçe politikasına göre farklılık gösterir.',
      },
      {
        q: 'Çocuğum için üstün zekâ testini nasıl talep ederim?',
        a: 'Yönlendirme başlatmak için çocuğunuzun okul müdürü ya da ilçenin üstün zekâ koordinatörüyle iletişime geçin. Çoğu ilçenin genellikle sonbaharda bir yönlendirme penceresi bulunmaktadır. Okul yanıt vermezse yazılı olarak değerlendirme talep edin — pek çok eyalette ilçenin belirli bir süre içinde yanıt verme yükümlülüğü vardır. Bağımsız olarak özel bir psikolojik değerlendirme de yaptırabilirsiniz.',
      },
      {
        q: 'Üstün zekâlı bir çocuk ile yüksek başarılı bir çocuk arasındaki fark nedir?',
        a: 'Yüksek başarılı öğrenciler çok çalışarak, talimatlara uyarak ve övgüye olumlu yanıt vererek okula iyi performans gösterir. Üstün zekâlı öğrencilerin ise alışılmışın dışında bilişsel kapasiteleri vardır; bu durum genellikle karmaşık kavramları hızla kavrama, alışılmadık düşünme biçimi ve zaman zaman sıradan okul temposundan duyulan hayal kırıklığıyla kendini gösterir. Üstün zekâlı öğrencilerin önemli bir kısmı okulda yüksek başarı sergilemiyor — can sıkıntısı yaşıyor, yetersiz destekleniyor ya da çift istisnai (üstün zekâlı ve aynı zamanda öğrenme güçlüğü olan) durumda bulunuyor.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun uluslararası arenada nerede durduğunu görün',
      body: 'Bilişsel değerlendirmeler tarafından uluslararası ölçekte kullanılan standartlaştırılmış puan ve yüzdelik sıralaması ile ücretsiz uyarlanabilir değerlendirme.',
      label: 'Ücretsiz Değerlendirmeyi Başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'ust-zeka-testine-nasil-hazirlanilir',
    contentSlug: 'how-to-prepare-gifted-test',
    title: 'Üstün Zekâ Testine Nasıl Hazırlanılır: ABD\'li Aileler için Pratik Rehber',
    shortTitle: 'Üstün Zekâ Testine Nasıl Hazırlanılır 2026',
    description: 'Üstün zekâ testine hazırlanılabilir mi? CogAT, OLSAT ve NNAT için neyin geliştirilebileceğini ve pratikle yanıt veren becerilerin nasıl kazandırılacağını ele alır.',
    tldr: 'ABD üstün zekâ testlerine (CogAT, OLSAT) hazırlanmak soyut akıl yürütmeye odaklanır çünkü bu testler öğrenilmiş bilgi yerine bilişsel yeteneği ölçer. En geliştirilebilir bileşenler matris akıl yürütme, uzamsal akıl yürütme ve sözel olmayan örüntü tanımadır — bunların tümü yapılandırılmış pratikle gelişim gösterir.',
    date: '2026-10-07',
    dateModified: '2026-10-07',
    readTime: '8 dk okuma',
    tags: ['Üstün Zekâ Testi', 'CogAT', 'NNAT', 'ABD Eğitimi', 'Hazırlık'],
    faqs: [
      {
        q: 'Üstün zekâ testine hazırlanılabilir mi?',
        a: 'Teste göre değişir. WISC-V gibi bireysel IQ testleri anlamlı hazırlığa yanıt vermez — altta yatan bilişsel yeteneği ölçerler ve etkili çalışma materyali mevcut değildir. CogAT, NNAT ve OLSAT gibi grup tabanlı akıl yürütme testleri daha fazla hazırlığa yanıt verir: soru formatlarına aşinalık, matris akıl yürütme pratiği ve kelime dağarcığı geliştirme gerçek anlamda ilerleme sağlar.',
      },
      {
        q: 'CogAT\'a hazırlanmanın en iyi yolu nedir?',
        a: 'CogAT sözel bölümü için: geniş çaplı okuma ve bilinçli kelime dağarcığı geliştirme. Sayısal bölüm için: sayı dizisi pratiği ve sayı bulmaca kitapları (KenKen, Sudoku). Sözel olmayan bölüm için: IQ tipi akıl yürütme kitaplarında şekil matrisi ve şekil sınıflandırma pratiği. Anlamlı sonuçlar için testten 6–12 ay önce başlayın — son birkaç haftadaki yoğun çalışma minimal iyileşme sağlar.',
      },
      {
        q: 'ABD\'de çocuklar üstün zekâ testlerini kaç yaşında alır?',
        a: 'Üstün zekâ tanılaması genellikle Anaokulu veya 1. Sınıfta (5–7 yaş) grup tarama testleriyle başlar. Eşiğin üzerinde tarama yapılan çocuklar için bireysel IQ testi çoğunlukla 2. veya 3. Sınıfta (7–9 yaş) uygulanır. Bazı ilçeler 5.–6. Sınıfta ikinci bir belirleme fırsatı olarak yeniden değerlendirme yapar; bu geç gelişen çocuklara avantaj sağlar.',
      },
      {
        q: 'Üstün zekâ testine ne kadar süre hazırlanılmalıdır?',
        a: 'CogAT veya NNAT gibi hazırlığa yanıt veren testler için tutarlı beceri geliştirmeye yönelik 6–12 aylık bir hazırlık en iyi sonucu verir. Günlük okuma, haftalık akıl yürütme bulmacaları ve aylık süreli uygulama seanslarını kapsayan bir program ideal seçenektir. WISC-V gibi IQ testleri için içerik hazırlığı yerine kaygıyı azaltmaya ve çocuğunuzu test ortamıyla tanıştırmaya odaklanın.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun uluslararası arenada nerede durduğunu görün',
      body: 'Dünya genelindeki üstün zekâ tanılamasında kullanılan standartlarla aynı kıyaslamalı — ücretsiz uyarlanabilir değerlendirme ile standartlaştırılmış puan ve yüzdelik sıralama.',
      label: 'Ücretsiz Değerlendirmeyi Başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'dijital-pazarlama-is-deneyimi-ogrenci-yorumlari',
    contentSlug: 'digital-marketing-work-experience-student-reviews',
    title: 'Dijital Pazarlama İş Deneyimi: Öğrenci Yorumları ve Gerçekte Neler Yapıldığı',
    shortTitle: 'Dijital Pazarlama İş Deneyimi: Öğrenci Yorumları',
    description:
      'Dijital pazarlama iş deneyimi gerçekte nasıl geçiyor? Öğrenciler ne yaptıklarını ve onları ne şaşırttığını paylaşıyor; ayrıca İngiltere\'de staj yeri nasıl bulunur.',
    tldr: 'Okul çağındaki öğrenciler için dijital pazarlama iş deneyimi genellikle sosyal medya içeriği yazmayı, Google Analytics veya Meta Ads performansını analiz etmeyi, rakip araştırması yapmayı ve e-posta pazarlamasına destek vermeyi kapsar. Springpod ve Forage aracılığıyla gerçek işverenlerden yapılandırılmış sanal iş deneyimi programlarına erişilebilir.',
    date: '2026-10-07',
    dateModified: '2026-10-07',
    readTime: '9 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi', 'Dijital Pazarlama'],
    faqs: [
      {
        q: 'Dijital pazarlama iş deneyiminde gerçekte ne yapılır?',
        a: 'Günlük görevler genellikle sosyal medya içeriği yazmayı, Google Analytics veya Meta Ads Manager\'da kampanya performansını analiz etmeyi, rakip araştırması yapmayı, e-posta pazarlamasına yardım etmeyi, müşteri veya strateji toplantılarına katılmayı ve blog ya da sosyal kanallar için içerik üretmeyi kapsar. En değerli stajlar size gerçek bir son tarihi ve gerçek geri bildirim içeren spesifik bir proje verir — bir içerik takvimi, bir kampanya raporu veya bir anahtar kelime araştırması belgesi. Öğrenciler tutarlı biçimde somut bir teslimat yapmanın deneyimi özgeçmiş ve kişisel beyan için çok daha işlevsel kıldığını bildiriyor.',
      },
      {
        q: 'Öğrenciler stajdan sonra dijital pazarlama hakkında ne düşünüyor?',
        a: 'Çoğu öğrenci beklemedikleri yönleri keşfediyor: veri analizinin hacmi, yaratıcı iterasyonun temposu ve açık ve hızlı yazmanın önemi. Problem çözmeyi ve hızlı sonuçlar görmeyi seven öğrenciler dijital pazarlamayı beklentilerinden daha ilgi çekici buluyor. Tamamen yaratıcı iş bekleyenler ise analitik boyutun beklediklerinden daha baskın olduğunu fark ediyor. Her iki sonuç da değerlidir: bir dereceye bağlanmadan önce bir kariyerin gerçekte neyi içerdiğini bilmek tam olarak iş deneyiminin sağladığı şeydir.',
      },
      {
        q: 'Dijital pazarlama iş deneyimi üniversite başvurusu için faydalı mı?',
        a: 'Evet — özellikle işletme, pazarlama, iletişim ve veri bilimi programları için. Gerçek bir sosyal medya kampanyası yürüten, bir Google Analytics raporu yorumlayan veya bir içerik takvimini yöneten bir öğrencinin yazdığı kişisel beyan soyut ilgi iddialarının yerine spesifik ve kanıtlanmış gözlemler içerir. Kabul okuyucuları "pazarlamaya tutkuyla bağlı olduklarını" iddia eden yüzlerce başvuruyla ilgilenir — bir CPM veya hemen çıkma oranının ne anlama geldiğini gerçekten açıklayabilen öğrenciler ise çok daha azdır.',
      },
      {
        q: 'Öğrenci olarak dijital pazarlama iş deneyimini nasıl bulabilirim?',
        a: 'Dört ana yol bulunmaktadır: dijital pazarlama ajanslarına doğrudan başvuru (pek çoğu okul çağındaki öğrencileri özellikle yaz döneminde bir ya da iki haftalık staj için kabul eder), büyük şirketlerdeki dahili pazarlama departmanları, sanal iş deneyimi programları (Springpod ve Forage, gerçek işverenlerden yapılandırılmış dijital pazarlama programları sunar) ve Bright Network ya da RateMyPlacement gibi platformlar. Ajanslar genellikle en geniş maruziyeti sağlar — küçük bir ajansta geçirilen bir hafta tek bir stajda SEO, ücretli medya, içerik ve analitiği kapsayabilir.',
      },
    ],
    cta: {
      heading: 'Dijital pazarlama iş deneyimine hazır mısın?',
      body: '14 yaş üstü öğrenciler için ücretsiz 34 soruluk uyarlanabilir değerlendirme. Dijital Pazarlama hazırlık raporunu al ve her başvuruda referans gösterebileceğin somut bir belgeye sahip ol.',
      label: 'Ücretsiz başvur — Dijital Pazarlama',
      href: '/digital-marketing',
    },
  },
  {
    slug: '16-yasinda-is-hayatina-nasil-baslanir',
    contentSlug: 'how-to-start-business-at-16',
    title: '16 Yaşında İş Kurma Rehberi: İngiltere\'de Yasal Yollar, Kazanç ve Üniversite Avantajı',
    shortTitle: '16 Yaşında İş Kurma: İngiltere Rehberi 2026',
    description:
      '16 yaşında İngiltere\'de işletme kurulabilir mi? Evet — şahıs şirketi olarak. MyTutor, Etsy, Depop gibi platformlar, gerçekçi kazanç rakamları ve bu deneyimin Russell Group başvurularına katkısı.',
    tldr: 'İngiltere\'deki 16 yaşındaki bir kişi şirkete gerek kalmadan yasal olarak şahıs şirketi olarak ticaret yapabilir. Erişilebilir platformlar arasında MyTutor, Tutorful, Etsy ve Depop yer alır; kişisel muafiyet sınırı olan 12.570 £\'un altındaki kazançlar vergiden muaftır. İşletme, ekonomi ve hukuk programları için Russell Group kabul sürecinde gerçek bir işletme yürütmek — yarı zamanlı bile olsa — açıkça değer kazandırmaktadır.',
    date: '2026-10-07',
    dateModified: '2026-11-04',
    readTime: '11 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi', 'İş Girişimi'],
    faqs: [
      {
        q: '16 yaşındaki biri İngiltere\'de yasal olarak bir işletme kurabilir mi?',
        a: 'Evet. İngiltere\'de iş kurmak için asgari bir yaş sınırı yoktur. 16 yaşındaki bir kişi şahıs şirketi olarak kayıt yaptırabilir, bazı sağlayıcılarda ticari banka hesabı açabilir ve yasal olarak gelir elde edebilir. Ancak 18 yaşın altındakiler limited şirkette yönetici olarak yer alamaz, belirli durumlarda ebeveyn rızası olmaksızın bağlayıcı sözleşmelere giremez ve kişisel muafiyet sınırını (2024/25 için 12.570 £) aşan kazançlar gelir vergisine tabidir. Çoğu genç girişimci bu eşiğin çok altında kalır.',
      },
      {
        q: 'Online ders vererek 16 yaşında ne kadar kazanılabilir?',
        a: 'MyTutor\'da yeni öğretmenler genellikle saatte 18–22 £ ile başlar; güçlü değerlendirmelere sahip deneyimliler saatte 30–40 £\'a ulaşır. Tutorful\'da ücretler kullanıcı tarafından belirlenir — öğrenci öğretmenlerin büyük bölümü saatte 15–25 £ talep eder. Haftada 5 saat saatte 20 £ üzerinden ders vermek aylık yaklaşık 400 £, yılda 4.800 £ gelir sağlar; bu rakam İngiltere gelir vergisi eşiğinin oldukça altındadır.',
      },
      {
        q: '16 yaşında iş kurmak üniversite başvurusuna yardımcı olur mu?',
        a: 'Önemli ölçüde — özellikle işletme, ekonomi, hukuk ve girişimcilik programları için. Gerçek bir işletme yürütmeyi anlatan (müşteri yönetimi, fiyatlandırma, geri bildirime yanıt verme, gelir takibi) bir kişisel beyan teorik ilgi iddiası içeren birinden kesinlikle daha ikna edicidir. Russell Group\'un rekabetçi programlara yönelik kabul kılavuzları ticari inisiyatifin kanıtını açıkça değerli bulmaktadır. Young Enterprise Şirket Programı da resmi tanınırlık içeren yapılandırılmış, okul onaylı bir versiyon sunmaktadır.',
      },
      {
        q: 'Young Enterprise Şirket Programı nedir?',
        a: 'Young Enterprise, ortaokullarda Şirket Programı\'nı yürüten bir İngiltere hayır kurumudur; öğrenciler gerçek bir şirket kurar, görev dağılımı yapar, sermaye toplar, bir ürün ya da hizmet üretir ve satar, bölgesel ve ulusal düzeyde yarışır. 5.500\'den fazla okulda aktif olan İngiltere\'nin en tanınmış okul çağı iş programıdır. Katılım belgelenmiş girişimcilik deneyimi olarak sayılmakta ve bazı Russell Group üniversitelerinin kabul kılavuzlarında ticari inisiyatifin kanıtı olarak açıkça referans gösterilmektedir.',
      },
    ],
    cta: {
      heading: 'İş dünyasına hazırlığını kanıtlamaya hazır mısın?',
      body: '14 yaş üstü öğrenciler için ücretsiz 34 soruluk uyarlanabilir değerlendirme. Kişiselleştirilmiş iş hazırlık raporunu al ve her üniversite başvurusuna somut bir şey ekle.',
      label: 'Ücretsiz başvur — İş Girişimi',
      href: '/business',
    },
  },
  {
    slug: 'cocugumun-guclu-yonleri-ve-akademik-basari',
    contentSlug: 'character-strengths-academic-success',
    title: 'VIA Karakter Güçleri Testi Türkçe: Çocuğunuzun 24 Güçlü Yönü Ücretsiz Keşfedin',
    shortTitle: 'VIA Karakter Güçleri Testi Türkçe — Çocuğunuz için Ücretsiz',
    description: 'VIA Karakter Güçleri Testi Türkçe — 5 dakikada 24 kişilik özelliğini ücretsiz ölçün. Merak, azim, öz denetim, öğrenme sevgisi ve coşku: akademik başarıyı zekadan daha çok belirleyen 5 güç ve kişiselleştirilmiş gelişim planı.',
    tldr: 'Okul notları sınıf ortalamasına göre başarıyı ölçer; ancak çocuğunuzun güçlü yönlerini ve potansiyelini tam olarak ortaya koymaz. Pozitif psikoloji araştırmaları, 5 VIA kişilik özelliğinin — öğrenme sevgisi, merak, azim, öz denetim ve coşku — akademik sonuçları en güvenilir biçimde öngördüğünü göstermektedir. Bu özellikler sabit değildir; ebeveyn değerlendirmeli bir testle ölçülebilir ve geliştirilebilir.',
    date: '2026-10-10',
    dateModified: '2026-11-16',
    readTime: '9 dk okuma',
    tags: ['VIA Karakter Güçleri', 'VIA Karakter Güçleri Testi', 'Kişilik Özellikleri', 'Akademik Başarı', 'Çocuk Gelişimi', 'Ebeveyn Rehberi', 'Kişilik Değerlendirmesi', 'Ücretsiz Çocuk Testi', 'Pozitif Psikoloji'],
    faqs: [
      {
        q: 'Çocuklarda akademik başarıyı en iyi öngören kişilik özelliği hangisidir?',
        a: "Öz denetim, akademik notların en güçlü tek öngörücüsüdür. Duckworth ve Seligman'ın (2005) çalışması, öz disiplinin GPA'daki varyansı IQ'dan iki kat daha fazla açıkladığını ortaya koymuştur. Öğrenme sevgisi ve azim bunu yakından takip ederken merak ve coşku, eşit bilişsel yeteneğe sahip akranlarından yüksek başarılıları güvenilir biçimde ayırt eden beş güçlük kümesini tamamlar.",
      },
      {
        q: 'Karakter güçleri kişilik özellikleriyle aynı şey midir?',
        a: 'Örtüşürler ancak özdeş değillerdir. Kişilik özellikleri (içe dönüklük gibi) kalıcı eğilimleri tanımlar. VIA kişilik özellikleri ise ahlaki değer taşıyan, gözlemlenebilir davranışlardır — merak, adalet, nezaket gibi — ölçülebilir ve geliştirilebilir niteliktedir. Kasıtlı pratik ve çevreye karşı yanıt verirler.',
      },
      {
        q: 'Küçük çocuklarda kişilik özellikleri ölçülebilir mi?',
        a: "Evet. Eduentry'nin kişilik değerlendirmesi dört gelişim kademesine göre kalibre edilmiştir: 6–9 yaş 12 temel özellik (24 soru), 10–13 yaş 15 özellik (30 soru), 14–17 yaş 20 özellik (40 soru), 18–20 yaş tüm 24 özellik (48 soru). Ebeveyn değerlendirmesi formatı, ebeveynin günlük gözlemlerinin en istikrarlı ölçüm temelini sağlaması nedeniyle küçük çocuklar için kullanılmaktadır.",
      },
      {
        q: 'Çocuğumun azim puanı düşük. Bu, okulda zorlanacağı anlamına mı gelir?',
        a: 'Hayır. Karakter güçleri sabit özellikler değildir. Azim özellikle çevreye karşı yüksek duyarlılık gösterir: belirli rutinler, kasıtlı pratik yapıları ve çevredeki yetişkinlerin güçlük ile çabayı nasıl çerçevelediği onu önemli ölçüde şekillendirir. Düşük bir puan, bir gelişim fırsatıdır; bir karar değil.',
      },
      {
        q: 'Çocuğumun güçlü yönlerini nasıl anlayabilirim?',
        a: "Çocuğunuzun baskın karakter özelliklerini anlamanın en güvenilir yolu, günlük davranışları sistematik biçimde değerlendiren bir ebeveyn anketidir. Eduentry'nin ücretsiz VIA karakter güçleri testi, 6–17 yaş arası çocuklar için ebeveyn gözlemine dayalı 24 kişilik özelliğini ölçer ve yapay zeka destekli kişisel gelişim raporu oluşturur. Çocuğunuzun katılımına gerek yoktur; test yaklaşık 5–10 dakika sürer.",
      },
      {
        q: '6–17 yaş çocuklar için Türkçe ücretsiz karakter ve kişilik testi var mı?',
        a: "Evet. Eduentry'nin çocuk kişilik değerlendirmesi Türkçe olarak sunulmaktadır ve tamamen ücretsizdir. Pozitif psikolojinin altın standardı olan VIA modelinin 24 karakter özelliği ve 6 erdemini temel alır. 6–9, 10–13, 14–17 ve 18–20 yaş kademeleri için ayrı ayrı kalibre edilmiştir. Lise öğrencileri için karakter ve kişilik analizi ile üniversite hazırlık sürecinde güçlü yönlerin belirlenmesine de katkı sağlar.",
      },
      {
        q: 'VIA karakter güçleri testi nedir, nasıl çalışır?',
        a: "VIA (Values in Action) karakter güçleri testi, pozitif psikolog Martin Seligman ve Christopher Peterson tarafından geliştirilen, 24 karakter özelliğini 6 erdem kategorisinde ölçen bilimsel temelli bir değerlendirmedir. Altı erdem: Bilgelik, Cesaret, İnsanlık, Adalet, Ölçülülük ve Aşkınlık. Her özellik gözlemlenebilir davranışlara dayanır; IQ veya kişilik tipini değil, geliştirilmeye açık güçlü yönleri ölçer. Eduentry'nin çocuk versiyonu ebeveyn gözlem formatında uygulanır; yaklaşık 5–15 dakika sürer.",
      },
    ],
    cta: {
      heading: "Çocuğunuzun kişilik özelliklerini keşfedin — ücretsiz",
      body: "6–20 yaş için ücretsiz VIA destekli kişilik değerlendirmesi. Çocuğunuzun İmza Güçlerini, Gelişim Sütunlarını ve kişiselleştirilmiş gelişim aktivitelerini 15 dakika içinde belirler.",
      label: 'Ücretsiz kişilik değerlendirmesini başlat',
      href: '/tr/kisilik-degerlendirmesi',
    },
  },
  {
    slug: 'dubai-lise-rehberi',
    contentSlug: 'dubai-high-school-gcse-ib-guide',
    title: 'Dubai\'de Lise Eğitimi: GCSE, A Level ve IB Rehberi — Türk Aileler İçin',
    shortTitle: 'Dubai\'de Lise 2026: GCSE mi, A Level mı, IB mi?',
    description:
      'Dubai\'de lise hangi müfredatla okunmalı? GCSE + A Level vs IB Diploma karşılaştırması, KHDA Outstanding okullar, Türkiye ve UK üniversitelerine başvuru yolu — Dubai\'deki Türk aileler için.',
    tldr: 'Dubai\'de lise eğitimi KHDA lisanslı özel okullarda verilir. En yaygın müfredat İngiliz sistemidir (GCSE + A Level); ardından IB Diploma Programı ve Amerikan müfredatı gelir. A Level, UK ve uluslararası üniversiteler için; IB ise ABD ve Kanada dahil küresel seçenekler için güçlü bir temeldir.',
    date: '2026-10-19',
    dateModified: '2026-10-19',
    readTime: '9 dk okuma',
    tags: ['Dubai', 'Lise', 'BAE Eğitim Sistemi', 'A Level', 'GCSE', 'IB', 'Ebeveyn Rehberi'],
    faqs: [
      {
        q: 'Dubai\'de lise kaç yaşta başlar ve kaç yıl sürer?',
        a: 'İngiliz müfredatında lise (secondary school) Year 7\'de — yaklaşık 11–12 yaşında — başlar ve Year 13\'te sona erer. GCSE sınavları Year 10–11\'de (14–16 yaş), A Level sınavları ise Year 12–13\'te (16–18 yaş) yapılır. IB Diploma Programı son iki yılı (16–18 yaş) kapsar. Amerikan müfredatında ise lise Grade 9–12\'dir (14–18 yaş).',
      },
      {
        q: 'Dubai\'deki lise için GCSE mi yoksa IB mi tercih edilmeli?',
        a: 'GCSE + A Level, İngiltere ve Avustralya başta olmak üzere İngilizce konuşan ülkelerdeki üniversitelere en doğrudan yolu sunar; Türkiye\'de YÖK denkliği de nispeten oturmuştur. IB Diploma Programı ise özellikle ABD, Kanada ve Hollanda gibi farklı ülkelerdeki üniversitelere başvuracak öğrenciler için daha esnek bir seçenektir. Öğrencinin üniversite hedefi, karar noktasının başlangıcı olmalıdır.',
      },
      {
        q: 'Dubai\'deki KHDA Outstanding derecelendirmeli lise okulları hangileridir?',
        a: 'KHDA\'nın Outstanding kategorisindeki okullar arasında GEMS Wellington International School, Jumeirah English Speaking School (JESS), Dubai College, Repton School Dubai ve Swiss International Scientific School yer alır. Derecelendirmeler her yıl güncellenir; kesin ve güncel listeye KHDA\'nın resmi web sitesinden ulaşılabilir.',
      },
      {
        q: 'Dubai lisesinden Türk üniversitelerine başvuru nasıl yapılır?',
        a: 'Dubai\'deki bir liseden mezun olan öğrencinin Türkiye\'deki bir üniversiteye başvurabilmesi için YÖK denklik belgesi alması gerekir. A Level veya IB Diploma ile mezun olan öğrenciler YÖK denkliği alabilir; ancak ek olarak YÖS sınavına da giriyor olmaları beklenir. Denklik süreci ve gereken belgeler için Türk Konsolosluğu veya YÖK\'ün yurt dışı eğitim birimi doğrudan başvurulacak yerdir.',
      },
      {
        q: 'Dubai\'de lise maliyetleri ne kadar?',
        a: 'Dubai\'de lise kademesi için yıllık okul ücretleri orta segmentte 50.000–80.000 AED, üst segmentte ise 80.000–130.000 AED arasında değişmektedir. Ücretler, okulun KHDA derecelendirmesine ve sunduğu müfredata göre farklılaşır. KHDA onaylı okul listesinde karşılaştırmalı ücret bilgilerine ulaşmak mümkündür.',
      },
      {
        q: 'Dubai\'deki lise öğrencisinin akademik seviyesini nasıl ölçebilirim?',
        a: 'Uluslararası standartlarla kıyaslamalı bir ölçüm için adaptif akademik değerlendirmeler kullanılabilir. Eduentry\'nin ücretsiz değerlendirmesi, sözel, sayısal ve görsel-uzamsal alanları test ederek öğrencinin dünya genelindeki konumunu gösterir; özellikle Dubai gibi çok müfredatlı ortamlarda okul notu dışında bir referans noktası sağlar.',
      },
    ],
    cta: {
      heading: 'Dubai\'deki çocuğunuzun akademik seviyesini uluslararası standartlarla ölçün',
      body: 'Ücretsiz adaptif değerlendirme — herhangi bir müfredattan, herhangi bir ülkeden erişilebilir. Sözel, sayısal ve görsel-uzamsal alanlarda standardize edilmiş puan ve ayrıntılı rapor.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'map-testi-nedir',
    title: 'MAP Testi Nedir? NWEA MAP Ölçeği, Türkiye\'deki Yeri ve PISA ile Karşılaştırması',
    shortTitle: 'MAP Testi Nedir? NWEA MAP Ölçeği ve PISA Karşılaştırması',
    description:
      `MAP (NWEA MAP Growth) testi: 5. sınıf ortalaması mat RIT ${mathRit(5, 50)}, okuma ${readingRit(5, 50)}. 10. sınıf: mat ${mathRit(10, 50)}, okuma ${readingRit(10, 50)}. RIT puanı nasıl okunur, hangi uluslararası okullarda uygulanır, PISA ve CAT4\'ten farkı — Türkiye rehberi 2025–26.`,
    tldr: 'MAP (Measures of Academic Progress), NWEA\'nın geliştirdiği adaptif akademik değerlendirme sistemidir. RIT (Rasch Unit) puanlaması kullanır; her doğru yanıt bir sonraki soruyu zorlaştırır. 5 milyondan fazla öğrenciye normlanan sistem, öğrencinin gerçek öğrenme düzeyini sınıf ortalamasından bağımsız olarak ölçer. PISA ile aynı madde tepki teorisi (IRT) altyapısını paylaşır.',
    date: '2026-10-20',
    dateModified: '2026-12-23',
    readTime: '9 dk okuma',
    tags: ['MAP Testi', 'NWEA MAP', 'Akademik Değerlendirme', 'Uluslararası Okul', 'RIT Puanı', 'Adaptif Test', 'Ebeveyn Rehberi'],
    faqs: [
      {
        q: 'MAP testi nedir?',
        a: 'MAP (Measures of Academic Progress), NWEA (Northwest Evaluation Association) tarafından geliştirilen adaptif bir akademik değerlendirme sistemidir. Öncelikle ABD, Kanada ve uluslararası okullarda uygulanır. Matematik, okuma ve dil alanlarını ölçer; her soru bir önceki yanıta göre ayarlanır. Sonuç, çocuğun "gerçek öğrenme düzeyini" sınıf ortalamasına göre değil bireysel performans ölçeğine göre ortaya koyar.',
      },
      {
        q: 'MAP testi RIT puanı nedir, nasıl okunur?',
        a: 'RIT (Rasch Unit), MAP testinin puanlama ölçeğidir. Yaklaşık 100–300 arasında değişir; tipik ilkokul başlangıcı 150, ortaokul başlangıcı 200, lise mezuniyet hedefi 240 civarındadır. RIT ölçeği eşit aralıklıdır: 5. sınıfta 220 alan bir öğrenci ile 8. sınıfta 220 alan bir öğrenci aynı beceri düzeyindedir. Bu nedenle yıllar arasında gerçek öğrenme büyümesini takip etmek mümkün olur.',
      },
      {
        q: 'MAP testi ile PISA arasındaki fark nedir?',
        a: 'Her ikisi de madde tepki teorisi (IRT) kullanır ancak amaçları farklıdır. PISA, 15 yaşındaki öğrencileri ülke sistemleri arasında karşılaştırmak için her üç yılda bir yapılır; bireysel puan raporlanmaz. MAP ise yıl içinde birden fazla kez uygulanabilen bireysel büyüme takip aracıdır; hem öğrenciyi hem de öğretmeni gerçek zamanlı bilgilendirir. Bir öğrencinin PISA düzeyini anlamak için MAP puanı iyi bir başlangıç noktası sağlar.',
      },
      {
        q: 'MAP testi Türkiye\'de hangi okullarda uygulanır?',
        a: 'MAP testi Türkiye\'de çoğunlukla ABD veya uluslararası müfredat (IB, Amerikan sistemi) uygulayan özel uluslararası okullarda kullanılmaktadır. Devlet okulu müfredatına entegre edilmemiştir. Dubai, İngiltere, Kanada ve ABD\'deki Türk aileler çocuklarının MAP puanlarıyla karşılaşma olasılığı yüksektir. NWEA MAP\'e erişim okul lisansı gerektirir; bireysel kayıt yapılmaz.',
      },
      {
        q: 'MAP testi yerine hangi ücretsiz alternatif kullanılabilir?',
        a: 'Eduentry\'nin adaptif akademik değerlendirmesi, MAP ile aynı IRT altyapısını kullanır ve 6-17 yaş arası çocukları sözel akıl yürütme, sayısal akıl yürütme, matematik ve İngilizce alanlarında test eder. Puanlar PISA, CAT4 ve NWEA MAP ölçekleriyle uyumlu uluslararası normlara göre yüzdelik dilimlere dönüştürülür. Kayıt gerekmez, tamamen ücretsizdir ve bir saatten kısa sürer.',
      },
      {
        q: 'MAP Growth ile MAP testi aynı şey mi?',
        a: 'Evet. "MAP Growth" NWEA\'nın güncel ticari adıdır; "MAP testi" yaygın kullanılan kısaltmasıdır. İkisi de aynı ürünü ifade eder. NWEA ayrıca Reading Fluency (okuma akıcılığı), Skills Checklist ve MAP Accelerator gibi tamamlayıcı araçlar sunar; ancak "MAP testi" denildiğinde genellikle MAP Growth kastedilir.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun MAP düzeyini ücretsiz ölçün',
      body: 'Eduentry\'nin adaptif değerlendirmesi MAP ile aynı IRT metodolojisini kullanır. 6-17 yaş için ücretsiz — sözel, sayısal ve İngilizce alanlarında uluslararası kıyaslamalı puan.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'cocuk-kisilik-degerlendirmesi-rehberi',
    contentSlug: 'child-personality-assessment-guide',
    title: 'Çocuk Kişilik Değerlendirmesi Nedir? VIA Karakter Güçleri Testi Rehberi',
    shortTitle: 'Ücretsiz Çocuk Kişilik Testi: 24 VIA Karakter Özelliği',
    description: '24 VIA karakter özelliğini 5 dakikada ücretsiz test edin (6–20 yaş). Çocuğunuzun imza güçleri, gelişim alanları ve yapay zeka destekli kişisel aktiviteler — anında sonuç, kayıt gerekmez.',
    tldr: 'Eduentry\'nin ücretsiz VIA destekli kişilik değerlendirmesi (6–20 yaş) 5 dakikada tamamlanır, çocuğunuzun ilk 5 İmza Gücünü ve 3 Gelişim Alanını belirler, yapay zeka destekli kişisel aktiviteler üretir. Hesap gerekmez.',
    date: '2026-10-23',
    dateModified: '2026-11-04',
    readTime: '9 dk okuma',
    tags: ['Karakter Güçleri', 'Kişilik Değerlendirmesi', 'VIA Karakter Güçleri', 'Ebeveyn Rehberi', 'Çocuk Gelişimi'],
    faqs: [
      {
        q: 'Çocuk kişilik değerlendirmesi ücretsiz mi?',
        a: 'Evet. Tam değerlendirme ücretsizdir. Çocuğunuzun yaşını girip ebeveyn gözlemine dayalı soruları yanıtlarsınız (yaklaşık 5 dakika); anında rapor görsünüz: ilk 3 İmza Güç. Ücretsiz hesap oluşturarak tüm 24 özellik puanı, 3 Gelişim Alanı, yapay zeka aktiviteleri ve yaşıtlarla karşılaştırma kilidini açabilirsiniz.',
      },
      {
        q: 'VIA karakter güçleri testi hangi yaşlara uygundur?',
        a: '6–20 yaş arası çocuk ve gençler için uygundur. 6–9, 10–13, 14–17 ve 18–20 yaş olmak üzere dört kademededir. Her kademe yaş gelişimine uygun soru seti ve dil kullanır.',
      },
      {
        q: 'Kişilik değerlendirmesi akademik değerlendirmeden ne farkı var?',
        a: 'Akademik değerlendirme bilişsel yetenekleri ölçer; kişilik değerlendirmesi karakter özelliklerini. İkisi tamamlayıcıdır: akademik değerlendirme çocuğun neyi yapabildiğini, kişilik değerlendirmesi nasıl biri olduğunu ortaya koyar.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun İmza Güçlerini ücretsiz keşfedin',
      body: 'VIA destekli kişilik değerlendirmesi — 6–20 yaş, 5 dakika, hesap gerekmez. 5 İmza Güç, 3 Gelişim Alanı ve yapay zeka aktiviteleri.',
      label: 'Ücretsiz kişilik değerlendirmesini başlat',
      href: '/tr/kisilik-degerlendirmesi',
    },
  },
  {
    slug: 'cocugun-karakter-guclerini-nasil-kullanirsin',
    contentSlug: 'how-to-use-child-character-strengths-report',
    title: 'Çocuğunuzun Karakter Güçleri Raporu Nasıl Okunur?',
    shortTitle: 'Karakter Güçleri Raporu Nasıl Okunur?',
    description: 'VIA karakter güçleri raporunu nasıl yorumlarsınız? İmza Güçler ve Gelişim Alanları ne anlama gelir, 6 erdemi nasıl kullanırsınız ve yaşa göre pratik adımlar.',
    tldr: 'Eduentry\'nin VIA destekli raporunda İmza Güçler, çocuğunuzun en doğal ve tutarlı biçimde sergilediği özelliklerdir. Gelişim Alanları zayıflık değil — en fazla gelişim potansiyeli olan özelliklerdir. En etkili yaklaşım: önce İmza Güçlere odaklan, sonra tek bir Gelişim Alanı üzerinde somut aktivitelerle çalış.',
    date: '2026-10-23',
    dateModified: '2026-10-23',
    readTime: '8 dk okuma',
    tags: ['Karakter Güçleri', 'VIA Karakter Güçleri', 'Kişilik Değerlendirmesi', 'Ebeveyn Rehberi', 'Çocuk Refahı'],
    faqs: [
      {
        q: 'İmza Güçler ne anlama gelir?',
        a: 'İmza Güçler, çocuğunuzun en yüksek puan aldığı — yani en doğal ve tutarlı biçimde sergilediği — karakter özellikleridir. VIA araştırmaları, İmza Güçlerin düzenli kullanımının akademik bağlılığı, refahı ve performansı artırdığını göstermektedir.',
      },
      {
        q: 'Gelişim Alanları zayıflık mı?',
        a: 'Hayır. Gelişim Alanları, rapordaki en düşük puanlı özelliklerdir; ancak her çocuk tüm 24 özelliğe bir ölçüde sahiptir. Bunlar gelişim potansiyeli en yüksek alanlardır. Aynı anda birkaçıyla uğraşmak yerine, bir seferde bir Gelişim Alanı üzerine somut küçük bir alışkanlık geliştirmek çok daha etkilidir.',
      },
    ],
    cta: {
      heading: 'Henüz değerlendirmeyi yapmadınız mı?',
      body: 'VIA destekli kişilik değerlendirmesi — 6–20 yaş, 5 dakika, hesap gerekmez. 5 İmza Güç, 3 Gelişim Alanı ve yapay zeka aktiviteleri.',
      label: 'Ücretsiz kişilik değerlendirmesini başlat',
      href: '/tr/kisilik-degerlendirmesi',
    },
  },
  {
    slug: 'wisc-v-puanlari-aciklandi',
    contentSlug: 'wisc-v-scores-explained',
    title: 'WISC-V Puanları Açıklandı: Tam Ölçek IQ, Endeks Puanları ve Üstün Yetenekli Eşikleri',
    shortTitle: 'WISC-V Puanları: FSIQ Bantları ve Üstün Yetenekli Eşikleri',
    description: 'WISC-V Tam Ölçek IQ (FSIQ) aralıkları, beş endeks puanı (VCI, VSI, FRI, WMI, PSI), program türüne göre üstün yetenekli eşikleri ve tutarsız profil yorumlama rehberi.',
    tldr: 'WISC-V Tam Ölçek IQ (FSIQ) 130 veya üzeri, çocuğu 98. yüzdeliğe yerleştirir ve ABD\'nin çoğu bölgesinde üstün yetenekli tanımlama için standart eşiktir. 120–129 arası "Üstün" aralıktır (91–97. yüzdelik). Testin beş endeks puanı vardır: Sözel Kavrama (VCI), Görsel Uzamsal (VSI), Akışkan Akıl Yürütme (FRI), Çalışma Belleği (WMI) ve İşlem Hızı (PSI). Çoğu program birincil kriter olarak FSIQ\'yı kullanır.',
    date: '2026-10-26',
    readTime: '11 dk okuma',
    tags: ['WISC-V', 'IQ Testi', 'Üstün Yetenekli Test', 'ABD Eğitimi', 'Üstün Yetenekli Programlar', 'Değerlendirme'],
    faqs: [
      { q: 'WISC-V\'de üstün yetenekli puan nedir?', a: 'WISC-V\'deki standart üstün yetenekli eşiği, 98. yüzdeliğe karşılık gelen 130 veya üzeri Tam Ölçek IQ\'dur (FSIQ). Bazı seçici mıknatıs programları 135+ (99. yüzdelik) gerektirir. Birçok bölge, yüksek MAP veya CogAT puanlarıyla birleştirilmiş 125+ (95. yüzdelik) puanı da kabul eder.' },
      { q: 'WISC-V\'nin beş endeks puanı nedir?', a: 'Beş birincil endeks: Sözel Kavrama Endeksi (VCI) — kelime bilgisi ve sözel akıl yürütme; Görsel Uzamsal Endeks (VSI) — blok tasarımı ve uzamsal işleme; Akışkan Akıl Yürütme Endeksi (FRI) — örüntü tanıma ve soyut problem çözme; Çalışma Belleği Endeksi (WMI) — bilgiyi tutma ve işleme; İşlem Hızı Endeksi (PSI) — görsel tarama hızı. Her endeksin ortalaması 100 ve standart sapması 15\'tir.' },
      { q: 'Tutarsız WISC-V profili ne anlama gelir?', a: 'Tutarsız profil, iki endeks puanı arasında 23 veya daha fazla puanlık istatistiksel olarak anlamlı bir fark olduğunu ifade eder. Örneğin yüksek VCI (sözel) ve düşük PSI (işlem hızı), gifted artı öğrenme güçlüğü olan "iki kez istisnai" (2e) öğrencilerde yaygındır. Tutarsız bir profil, üstün yetenekli tanımlamayı engellemez; dikkatli yorumlama gerektirir.' },
      { q: 'WISC-V ile CogAT arasındaki fark nedir?', a: 'WISC-V, lisanslı bir psikolog tarafından bireysel olarak uygulanan klinik bir IQ testidir; resmi üstün yetenekli tanımlama ve öğrenme güçlüğü tanısı için kullanılır. CogAT ise okulların grup halinde uyguladığı bir tarama aracıdır. WISC-V daha pahalı, daha hassas ve daha yüksek tanısal ağırlığa sahiptir.' },
    ],
    cta: {
      heading: 'WISC-V randevusundan önce çocuğunuzun nerede durduğunu görün',
      body: 'Eduentry\'nin ücretsiz akademik değerlendirmesi sözel, sayısal ve akıl yürütme becerilerini uluslararası akran grubuyla karşılaştırır. Tam bir psikoeğitimsel değerlendirme talep etmeden önce çocuğunuzun profilini anlayın.',
      label: 'Ücretsiz akademik değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'cogat-nwea-map-ustun-yetenekli',
    contentSlug: 'cogat-vs-nwea-map-gifted',
    title: 'CogAT ve NWEA MAP Karşılaştırması: Üstün Yetenekli Tanımlama için Hangi Test Daha Önemli?',
    shortTitle: 'CogAT vs NWEA MAP: Üstün Yetenekli Tanımlama Farkları',
    description: 'CogAT ve NWEA MAP arasındaki farklar: her testin ölçtüğü, bölgelerin neden ikisini de kullandığı, puan ilişkisi ve sonuçlar çeliştiğinde ne yapılacağı.',
    tldr: 'CogAT bilişsel akıl yürütme yeteneğini ölçer — çocuğunuzun nasıl düşündüğünü. NWEA MAP akademik başarıyı ölçer — ne öğrendiğini. Çoğu üstün yetenekli program MAP\'ı ilk tarama (genellikle 90–95. yüzdelik) için, CogAT veya WISC-V\'yi altta yatan bilişsel yeteneği doğrulamak için kullanır. Yüksek MAP, düşük CogAT genellikle yoğun özel ders etkisini yansıtır; yüksek CogAT, ortalama MAP ise başarısız üstün yetenekli profili gösterir.',
    date: '2026-10-26',
    readTime: '10 dk okuma',
    tags: ['CogAT', 'NWEA MAP', 'Üstün Yetenekli Test', 'ABD Eğitimi', 'Üstün Yetenekli Programlar', 'RIT Puanları', 'Değerlendirme'],
    faqs: [
      { q: 'CogAT, NWEA MAP\'tan daha mı zordur?', a: 'Tamamen farklı şeyler ölçtükleri için "zor" doğru bir çerçeve değildir. MAP başarı testidir — çocuk müfredatta öğrendiği içerikten sınava girer. CogAT akıl yürütme yeteneği testidir — öğretilmeyeni değil, nasıl düşündüğünü ölçer. Sözel analogiler, sayı serileri ve matris akıl yürütme çoğu ilkokul müfredatında açıkça öğretilmediğinden, birçok öğrenci CogAT sorularını daha alışılmadık bulur.' },
      { q: 'Yüksek MAP puanı üstün yetenekli programa girişi garanti eder mi?', a: 'Hayır. MAP, çocuğun öğrendiklerini ölçer (başarı); üstün yetenekli programlar genellikle olağanüstü bilişsel yetenek kanıtı ister. Yoğun özel dersle 95. yüzdeliğe ulaşan bir çocuk, CogAT puanları 75. yüzdelik civarındaysa nitelik kazanamayabilir. Bölgeler her iki testi de kullandığında özellikle yüksek başarı VE yüksek altta yatan yetenek kombinasyonunu aramaktadır.' },
      { q: 'CogAT ve MAP sonuçları çeliştiğinde ne olur?', a: 'İki yaygın çelişki örüntüsü vardır: (1) Yüksek MAP, ortalama CogAT — genellikle yoğun akademik çalışma veya özel ders etkisini yansıtır; seçici GT yerleştirmelerini genellikle elde edemez. (2) Ortalama MAP, yüksek CogAT — başarısız üstün yetenekli örüntüsü. Altta yatan DEHB, öğrenme güçlüğü veya motivasyon sorunlarını araştırmayı gerektirir.' },
    ],
    cta: {
      heading: 'Üstün yetenekli tarama döneminden önce akıl yürütme becerilerini kontrol edin',
      body: 'Eduentry\'nin ücretsiz akademik değerlendirmesi CogAT ile aynı sözel, sayısal ve akıl yürütme alanlarını uluslararası normlara göre karşılaştırır. Bölgenin tarama döngüsü başlamadan önce çocuğunuzun güçlü yönlerini bilin.',
      label: 'Ücretsiz akademik değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'ogrenci-staj-nasil-bulunur',
    contentSlug: 'how-to-find-internship-as-a-student',
    title: 'Öğrenci Olarak Staj Nasıl Bulunur: Ebeveynler İçin Tam Rehber',
    shortTitle: 'Öğrenci Stajı Nasıl Bulunur',
    description: '14–22 yaş öğrenciler için küresel staj ve iş deneyimi bulma rehberi — nerede aranır, nasıl başvurulur ve MGN Global Kariyer Bursu nedir.',
    tldr: 'MGN Global Kariyer Bursu, 14–22 yaş öğrencilere CV geçmişi yerine değerlendirilen potansiyele göre uzaktan proje deneyimi sunar.',
    date: '2026-10-26',
    readTime: '10 dk okuma',
    tags: ['Staj', 'İş Deneyimi', 'Öğrenci Kariyer', 'Ebeveyn Rehberi', 'Üniversite Hazırlık'],
    cta: { heading: 'MGN Global Kariyer Bursu — 14–22 yaş uzaktan staj', body: 'Gerçek şirketlerde proje tabanlı yerleştirme. Tamamen uzaktan, yıl boyu. Kabul oranı %30\'un altında.', label: 'Bursa Başvur', href: 'https://mgnnetworks.com/en/fellowship.html' },
  },
  {
    slug: 'finans-is-deneyimi-lise-ingiltere',
    contentSlug: 'finance-work-experience-sixth-form-uk',
    title: 'İngiltere\'de Altıncı Sınıf Öğrencileri için Finans İş Deneyimi: Yatırım Bankacılığı, Big 4 ve Nasıl Kabul Edilirsiniz',
    shortTitle: 'Finans İş Deneyimi: Lise Son Sınıf',
    description: 'İngiltere\'de altıncı sınıf öğrencilerinin finans iş deneyimi nasıl alacağını açıklıyoruz — Goldman Sachs, JPMorgan, Barclays Spring Insight haftaları, Big 4 muhasebe programları ve başvuruları güçlendiren faktörler.',
    tldr: 'İngiltere\'de altıncı sınıf öğrencileri için ana finans iş deneyimi yolları: yatırım bankalarında Spring Insight haftaları (Goldman Sachs, Barclays, HSBC, JPMorgan — başvurular Eylül–Kasım açılır) ve Big 4 muhasebe şemaları (KPMG, Deloitte, PwC, EY). Başvurular Ekim–Aralık\'ta açılır.',
    date: '2026-10-27',
    readTime: '11 dk okuma',
    tags: ['Staj', 'Kariyer Gelişimi', 'İş Deneyimi', 'İş Dünyası', 'Üniversite Başvurusu'],
    faqs: [
      { q: 'Year 12 öğrencileri İngiltere\'de hangi finans iş deneyimlerini alabilir?', a: 'Üç ana yol vardır: (1) Yatırım bankalarında Spring Insight haftaları — Goldman Sachs, Barclays, HSBC, JPMorgan\'ın tümü Year 12 öğrencilerine yönelik yapılandırılmış programlar sunuyor, genellikle Şubat veya Mart\'ta düzenleniyor. Başvurular Eylül–Kasım\'da açılıyor. (2) Big 4 muhasebe iş deneyimi — KPMG, Deloitte, PwC ve EY. (3) Küçük finansal hizmet firmalarına doğrudan başvurular.' },
      { q: 'Goldman Sachs veya JPMorgan Spring Insight haftası ne kadar rekabetçi?', a: 'Goldman Sachs ve JPMorgan Spring Insight programlarına birkaç yüz kontenjan için binlerce başvuru yapılıyor — kabul oranları genellikle %5–10. Başvuru süreci motivasyon beyanı, sayısal muhakeme soruları ve bazen video mülakat içeriyor.' },
      { q: 'Finans iş deneyimi için A-level Matematik almam gerekiyor mu?', a: 'Goldman Sachs, JPMorgan ve Barclays gibi firmalar için A-level Matematik güçlü bir tercih ve örtük bir temel. Big 4 muhasebe şemaları daha esnektir — EY ve Deloitte açıkça her A-level kombinasyonuna açık olduğunu belirtiyor.' },
    ],
    cta: { heading: 'Başvurmadan önce sayısal tabanını öğren', body: 'Yatırım bankaları ve Big 4 firmalar sayısal yeteneği değerlendiriyor. 14 yaş üstü öğrenciler için ücretsiz uyarlanabilir değerlendirme.', label: 'Ücretsiz değerlendirmeyi başlat', href: '/academic-assessment' },
  },
  {
    slug: 'cocugunuzun-is-deneyimi-bulmasina-nasil-yardim-edilir',
    contentSlug: 'how-to-help-child-get-work-experience',
    title: '15 Yaşındaki Çocuğunuzun İş Deneyimi Bulmasına Nasıl Yardım Edilir: Ebeveynler için Kapsamlı Rehber',
    shortTitle: 'Çocuğunuzun İş Deneyimi Bulmasına Yardım Edin',
    description: 'Ebeveynlerin 14–16 yaş çocukları için iş deneyimi bulmada gerçekten yapabilecekleri: profesyonel ağınızı kullanmak, iyi bir yerleştirme seçmek, çocuğunuzu hazırlamak ve deneyimi UCAS materyaline dönüştürmek.',
    tldr: 'Ebeveynler sandıklarından çok daha fazla etkiye sahip: bildiğiniz bir yöneticiye gönderilen kısa, profesyonel bir mesaj, soğuk öğrenci başvurularından çok daha yüksek dönüşüm sağlıyor. En iyi yerleştirmeler, sadece gözlem değil, gerçek bir görev ve teslimatlı brifing verenlerdir.',
    date: '2026-10-27',
    readTime: '10 dk okuma',
    tags: ['Staj', 'İş Deneyimi', 'Kariyer Gelişimi', 'Ebeveyn Rehberi', 'İngiltere Eğitimi', 'Üniversite Başvurusu'],
    faqs: [
      { q: 'Çocuğum ilk iş deneyimini hangi yaşta yapmalı?', a: 'Year 10 (14–15 yaş) önerilen başlangıç noktasıdır. Bu, çoğu resmi işveren programının ve okul tarafından organize edilen yerleştirmelerin mevcut olmaya başladığı noktadır. 14–15\'te başlamak çocuğunuza deneyimi biriktirme zamanı tanır.' },
      { q: 'Çocuğuma yer bulmak için profesyonel ağımı nasıl kullanabilirim?', a: 'Bir ebeveynden tanıdıkları bir meslektaşa yapılan doğrudan, profesyonel bir mesaj, çevrimiçi bir forma yapılan öğrenci soğuk başvurusundan dramatik biçimde daha yüksek dönüşüm sağlar. Mesaj kısa olmalı: çocuğunuzun sınıfı, ilgi alanları ve somut bir istek (belirli bir ayda bir haftalık iş deneyimi).' },
      { q: 'İyi bir yerleştirmeyi kötüsünden nasıl ayırt edebilirim?', a: 'Herhangi bir potansiyel ev sahibi işverene sorulacak en önemli soru: "Çocuğum hafta boyunca gerçekte ne üretecek veya teslim edecek?" Cevap belirsizse, yerleştirme geliştirici olmaktan çok gözlemsel olacak demektir.' },
    ],
    cta: { heading: 'Yerleştirmeden önce çocuğunuzun nerede durduğunu öğrenin', body: 'Ücretsiz uyarlanabilir değerlendirme, Sözel Muhakeme, Matematik ve Sözel Olmayan Muhakeme\'de doğrulanmış bir puan verir. 35 dakika sürer. Hesap gerekmez.', label: 'Ücretsiz değerlendirmeyi başlat', href: '/academic-assessment' },
  },
  {
    slug: 'kisilik-testi-vs-yetenek-testi',
    contentSlug: 'personality-vs-aptitude-test',
    title: 'Kişilik Testi mi Yetenek Testi mi: Fark Nedir ve Çocuğunuz Neden İkisine de İhtiyaç Duyar?',
    shortTitle: 'Kişilik Testi vs Yetenek Testi: Temel Farklar',
    description: 'Kişilik testi çocuğunuzun kim olduğunu ortaya koyar; yetenek testi ne yapabileceğini ölçer. Her biri neyi tahmin eder, nasıl bir arada kullanılır ve neden birinin diğerini tamamladığını anlatan rehber.',
    tldr: 'Kişilik testi (VIA karakter güçleri gibi) motivasyonları, değerleri ve davranış eğilimlerini ölçer — zekayı değil. Yetenek testi bilişsel kapasiteyi ölçer: sözel, sayısal ve soyut muhakemeyi. Araştırmalar yüksek yetenek + düşük öz-düzenlemenin, orta yetenek + yüksek azim ile geride kaldığını gösteriyor. Her ikisi birlikte bir performans açığının kapasite sorunu mu yoksa motivasyon sorunu mu olduğunu ortaya koyar. Eduentry\'nin ücretsiz değerlendirmesi her ikisini tek oturumda kapsar: bilişsel + 24 VIA karakter gücü, 6–22 yaş.',
    date: '2026-11-02',
    readTime: '9 dk okuma',
    tags: ['Kişilik Değerlendirmesi', 'Yetenek Testi', 'Çocuk Gelişimi', 'Ebeveyn Rehberi', 'Karakter Güçleri'],
    faqs: [
      {
        q: 'Kişilik testi ile yetenek testi arasındaki fark nedir?',
        a: 'Kişilik testi çocuğunuzun kim olduğunu ölçer: değerleri, motivasyonları ve karakter özellikleri. En yaygın çocuk kişilik çerçevesi VIA Karakter Güçleri modelidir (6 erdem kategorisinde 24 güç). Yetenek testi ise ne yapabileceğini ölçer: sözel muhakeme (dil ve mantık), sayısal muhakeme ve soyut/sözel olmayan muhakeme. İkisi birbirini tamamlar; biri diğerinin yerini alamaz.',
      },
      {
        q: 'Kişilik testi akademik başarıyı tahmin edebilir mi?',
        a: 'Evet — ama yalnızca belirli özellikler aracılığıyla. Öz-Düzenleme, Azim, Merak, Öğrenme Sevgisi ve Coşku karakteri akademik performansla en güçlü bağımsız ilişkiyi gösteriyor. Yüksek öz-düzenlemeli ortalama yetenekli bir çocuk, düşük öz-düzenlemeli yüksek yetenekli bir çocuğu çoğunlukla geride bırakır. Ancak kişilik testi, çocuğun belirli bir düzeyde başarmaya yetecek bilişsel araçlara sahip olup olmadığını söyleyemez — bunun için yetenek testi gerekir.',
      },
      {
        q: 'Önce hangisini yaptırmalıyım — kişilik mi yetenek mi?',
        a: 'Cevap, sormak istediğiniz soruya bağlı. Çocuğunuz neden düşük performans gösteriyor diye merak ediyorsanız her ikisini birlikte yaptırın. Kariyer yönelimi veya öğrenme stili konusunda düşünüyorsanız kişilik değerlendirmesi daha hızlı yanıt verir. Üstün yetenekli program başvurusu veya okul yerleştirmesi için yetenek testi önceliklidir.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun tam profilini ücretsiz alın — yetenek + kişilik',
      body: 'Bilişsel muhakeme (sözel, sayısal, soyut) + 24 VIA karakter gücü tek oturumda. 6–22 yaş. Anında rapor, hesap gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/cocugunuzun-potansiyeli',
    },
  },
  {
    slug: 'cocugum-sinif-duzeyinde-mi',
    contentSlug: 'is-my-child-on-grade-level',
    title: 'Çocuğum Sınıf Düzeyinde mi? Bunu Gerçekten Nasıl Öğrenirsiniz',
    shortTitle: 'Çocuğum Sınıf Düzeyinde mi? Gerçekten Nasıl Anlarız',
    description: `"Sınıf düzeyi" sabit bir nokta değil, bir aralıktır. MAP Matematik ortalamaları: 3. sınıf = RIT ${mathRit(3, 50)}, 4. sınıf = ${mathRit(4, 50)}, 5. sınıf = ${mathRit(5, 50)}. Sınıf sınıf kıyaslamalar, ileri/geride olma işaretleri ve ne yapmanız gerektiği.`,
    tldr: `"Sınıf düzeyi" sabit bir nokta değil, bir aralıktır. Çocuğunuz standart bir testte ulusal 25.–75. yüzdelik dilim arasında puan alıyorsa "sınıf düzeyindedir". MAP Matematik ulusal ortalaması güz döneminde 3. sınıfta RIT ${mathRit(3, 50)}, 4. sınıfta ${mathRit(4, 50)}, 5. sınıfta ${mathRit(5, 50)} puandır. Okul notları zayıf bir göstergedir — bir çocuk A alırken ulusal 50. yüzdelik dilimin altında olabilir. En doğrudan yöntem standartlaştırılmış uyarlanabilir bir değerlendirmedir.`,
    date: '2026-11-09',
    dateModified: '2026-12-23',
    readTime: '8 dk okuma',
    tags: ['Sınıf Düzeyi', 'NWEA MAP', 'ABD Eğitimi', 'Akademik Değerlendirme', 'Çocuk Gelişimi'],
    faqs: [
      {
        q: 'Çocuğumun sınıf düzeyinde olup olmadığını nasıl öğrenirim?',
        a: 'En doğrudan yöntem standartlaştırılmış uyarlanabilir bir değerlendirmedir. Okulunuz NWEA MAP Growth kullanıyorsa en son Aile Raporu\'nu isteyin — RIT puanı, ulusal yüzdelik dilim ve sınıf düzeyi karşılaştırmasını gösterir. Bağımsız bir kontrol istiyorsanız Eduentry, Matematik, İngilizce, Sözel Muhakeme ve Sözel Olmayan Muhakeme\'de anlık standartlaştırılmış puan veren ücretsiz 25–35 dakikalık uyarlanabilir bir değerlendirme sunar. Okul notları tek başına güvenilir değildir — bir çocuk A alırken ulusal 50. yüzdelik dilimin altında olabilir.',
      },
      {
        q: 'Sınıf düzeyi için hangi MAP RIT puanı gerekir?',
        a: `Sınıf düzeyi = MAP\'ta ulusal 25.–75. yüzdelik dilim arasında puan almak. Matematik için (güz dönemi): 1. sınıf RIT ${mathRit(1, 25)}–${mathRit(1, 75)}; 3. sınıf ${mathRit(3, 25)}–${mathRit(3, 75)}; 5. sınıf ${mathRit(5, 25)}–${mathRit(5, 75)}; 7. sınıf ${mathRit(7, 25)}–${mathRit(7, 75)}. Okuma için: 3. sınıf ${readingRit(3, 25)}–${readingRit(3, 75)}; 5. sınıf ${readingRit(5, 25)}–${readingRit(5, 75)}; 7. sınıf ${readingRit(7, 25)}–${readingRit(7, 75)}. 25. yüzdelik dilimin altındaki bir puan çoğu okulda müdahale desteğini tetikler.`,
      },
      {
        q: 'Bir çocuk bir derste sınıf düzeyinde olup diğerinde olmayabilir mi?',
        a: 'Evet — ve bu çok yaygın bir durumdur. Bir çocuk Matematik\'te ulusal 80. yüzdelik dilimde olurken Okuma\'da 30. yüzdelik dilimde olabilir. Bunlar bağımsız beceri alanlarıdır. Konuya özgü performans farkları, tek bir genel ölçümden çok daha kullanışlıdır çünkü doğrudan nerede desteğe ya da zenginleştirmeye ihtiyaç duyulduğunu gösterir.',
      },
      {
        q: 'Çocuğum iyi notlar alıyor ama gerçekten sınıf düzeyinde mi diye merak ediyorum. Ne yapmalıyım?',
        a: 'Endişeniz yerindedir. Okul notları, ulusal ölçütlere göre ayarlanmamış olabilecek o okulun ya da öğretmenin standartlarına göre performansı yansıtır. Bir çocuk, ortalamanın altındaki bir okulda A alırken ulusal 50. yüzdelik dilimin altında olabilir. Okuldan standartlaştırılmış test sonuçlarını (MAP, eyalet testi) isteyin ya da ulusal veya uluslararası bir yüzdelik dilim bildiren ücretsiz bir çevrimiçi değerlendirme yapın.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun tam olarak nerede durduğunu öğrenin — ulusal ve küresel düzeyde',
      body: 'Eduentry\'nin ücretsiz uyarlanabilir değerlendirmesi çocuğunuzu Matematik, İngilizce, Sözel ve Sözel Olmayan Muhakeme\'de uluslararası bir akran grubuyla karşılaştırır. 25–35 dakika. Anında standartlaştırılmış puan ve yüzdelik dilim. Hesap gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'map-puani-global-karsilastirma',
    contentSlug: 'map-score-global-benchmark',
    title: 'Çocuğunuzun MAP Puanı Küresel Olarak Ne Anlama Gelir? ABD ve Uluslararası Karşılaştırma',
    shortTitle: 'MAP Puanı Küresel Bağlam: ABD ve Uluslararası Kıyaslama',
    description: `MAP puanları yalnızca ABD\'ye göre normlara dayanır. PISA 2022: ABD, OECD matematik ortalamasının 7 puan altında. Türkiye: Matematik 453, Okuma 479. ABD\'de 90. yüzdelik dilim (5. sınıf MAP RIT ${mathRit(5, 90)}) küresel 75. yüzdelik dilime karşılık gelir.`,
    tldr: `MAP Growth çocuğunuzu yalnızca ABD öğrencileriyle karşılaştırır — küresel akranlarıyla değil. PISA 2022 verileri ABD\'nin OECD ülkeleri arasında Matematik\'te 26. sırada yer aldığını ve OECD ortalamasının 7 puan altında kaldığını gösteriyor. ABD\'de 90. yüzdelik dilimde olan bir öğrenci (5. sınıf Matematik RIT ${mathRit(5, 90)}) küresel ölçekte yaklaşık 75. yüzdelik dilime denk gelir. Türkiye\'nin PISA 2022 Matematik puanı 453\'tür — OECD ortalamasının altında. Çocuğunuz uluslararası üniversiteye veya küresel kariyere hedef koyuyorsa yalnızca ABD normları hikâyenin tamamını anlatmaz.`,
    date: '2026-11-09',
    dateModified: '2026-12-23',
    readTime: '8 dk okuma',
    tags: ['NWEA MAP', 'PISA', 'Uluslararası Eğitim', 'Akademik Değerlendirme', 'ABD Eğitimi'],
    faqs: [
      {
        q: 'MAP Growth ABD dışında kullanılıyor mu?',
        a: 'MAP Growth bazı uluslararası okullarda ve sınırlı sayıda ABD dışı bölgede kullanılıyor; ancak ulusal normları yalnızca ABD öğrencilerine dayanmaktadır. NWEA, ABD normlama çalışmasına eşdeğer uluslararası bir normlama çalışması yayımlamamıştır. Çocuğunuz MAP kullanan bir uluslararası okulda okuyorsa yüzdelik dilim sıralaması yine ABD ulusal akranlarına göredir.',
      },
      {
        q: 'ABD akademik performans açısından dünyada nerede duruyor?',
        a: 'En güncel uluslararası kıyaslama olan PISA 2022, ABD\'nin Matematik\'te 465 puan aldığını ve OECD ortalaması 472\'nin 7 puan altında kaldığını gösteriyor. Singapur 575 ile lider. Kanada 497, İngiltere 489, Avustralya 487 — hepsi ABD\'nin üzerinde. Türkiye ise 453 ile OECD ortalamasının altında. ABD-Singapur arasındaki fark yaklaşık 2,5 yıllık öğrenime karşılık geliyor.',
      },
      {
        q: 'Hangi MAP RIT puanı uluslararası düzeyde rekabetçidir?',
        a: `Resmi bir MAP–PISA dönüşümü yoktur; ancak kabaca bir kılavuz olarak 5. sınıf Matematik için: ABD 50. yüzdelik dilim (RIT ${mathRit(5, 50)}) uluslararası yaklaşık 43. yüzdelik dilime karşılık gelir. 90. yüzdelik dilim (RIT ${mathRit(5, 90)}) ise uluslararası yaklaşık 75. yüzdelik dilime denk gelir. ABD 95. yüzdelik dilimin üzerindeki (RIT ${mathRit(5, 95)}+) öğrenciler küresel ölçekte gerçekten rekabetçidir.`,
      },
    ],
    cta: {
      heading: 'Çocuğunuzun küresel sıralamadaki yerini öğrenin — sadece ABD\'de değil',
      body: 'Eduentry\'nin ücretsiz uyarlanabilir değerlendirmesi çocuğunuzu uluslararası bir akran grubuyla karşılaştırır — PISA, İngiltere Ulusal Müfredatı ve IB standartlarına göre kalibre edilmiştir. 25–35 dakika. Hesap gerekmez.',
      label: 'Küresel kıyaslamayı başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'cocuklar-icin-ucretsiz-cevrimici-akademik-degerlendirme',
    contentSlug: 'free-online-academic-assessment-children',
    title: 'Çocuklar İçin Ücretsiz Çevrimiçi Akademik Değerlendirme: Nelere Dikkat Edilmeli',
    shortTitle: 'Ücretsiz Çevrimiçi Akademik Değerlendirme Rehberi',
    description: 'Çoğu ücretsiz çevrimiçi değerlendirme yalnızca matematik ve okumayı test eder — muhakemeyi atlayarak. Gerçek bir akademik değerlendirmenin neleri kapsadığı, kaçınılacak kırmızı bayraklar ve IRT uyarlanabilir testin nasıl işlediği.',
    tldr: '"Ücretsiz" çevrimiçi akademik değerlendirmelerin çoğu üç kriterden en az birinde başarısız olur: yalnızca matematik ve okumayı test ederler (muhakemeyi atlayarak), kendi kullanıcılarına kıyasla bir yüzdelik dilim bildirirler (normlara dayalı değil) ya da sabit yerine uyarlanabilir test kullanırlar. Anlamlı bir ücretsiz değerlendirme IRT uyarlanabilir teknoloji kullanır, müfredat derslerinin yanı sıra sözel ve sözel olmayan muhakemeyi de kapsar ve ulusal veya uluslararası norm grubuna göre sonuç bildirir.',
    date: '2026-11-09',
    readTime: '8 dk okuma',
    tags: ['Akademik Değerlendirme', 'Çevrimiçi Test', 'Çocuk Değerlendirme', 'Uyarlanabilir Test', 'IRT'],
    faqs: [
      {
        q: 'Çocuklar için en iyi ücretsiz çevrimiçi akademik değerlendirme hangisidir?',
        a: 'Güçlü bir ücretsiz değerlendirme en az dört alanı (Matematik, İngilizce, Sözel Muhakeme, Sözel Olmayan Muhakeme) kapsar, IRT uyarlanabilir test kullanır ve ulusal ya da uluslararası normlara dayalı bir referans grubuna göre standartlaştırılmış puan bildirir. Eduentry, 6–20 yaş için tüm dört alanda ücretsiz uyarlanabilir değerlendirme sunar; uluslararası yüzdelik dilim verir, 25–35 dakika sürer ve hesap gerektirmez.',
      },
      {
        q: 'Ücretsiz bir çevrimiçi değerlendirme resmi bir değerlendirmenin yerini tutabilir mi?',
        a: 'Hayır. Ücretsiz çevrimiçi değerlendirmeler tarama araçlarıdır — bir çocuğun akranlarına kıyasla nerede performans gösterdiğine dair kullanışlı bir ipucu verirler; ancak öğrenme güçlüklerini teşhis eden resmi psikoeğitimsel değerlendirmenin ya da resmi üstün zekâ tanımlaması için klinik olarak uygulanan bilişsel değerlendirmenin (WISC-V gibi) yerini tutamazlar. Çevrimiçi değerlendirmeleri daha resmi bir değerlendirme yapılıp yapılmayacağına karar vermek için ilk tarama aracı olarak kullanın.',
      },
      {
        q: 'İyi bir ücretsiz akademik değerlendirme ne kadar sürmeli?',
        a: 'Dört alanda anlamlı bir uyarlanabilir değerlendirme çoğu çocuk için 25–45 dakika sürmeli. Daha kısa değerlendirmeler (5–15 dakika) ölçüm hassasiyetini feda eder. Daha uzun değerlendirmeler (60+ dakika) özellikle küçük çocuklarda yorgunluğa yol açar ve puan geçerliliğini etkiler. 25–35 dakikalık aralık 6–14 yaş arası çocuklar için en uygundur.',
      },
      {
        q: 'Akademik değerlendirme ile IQ testi arasındaki fark nedir?',
        a: 'Akademik değerlendirmeler öğrenilen bilgi ve konuya özgü becerileri (okuma, matematik, muhakeme) ölçer. IQ testleri bilişsel kapasiteyi — bilgi işlemin hızını ve verimliliğini — ölçer. IQ, eğitimli sınavcılar tarafından bireysel olarak uygulanan klinik olarak tanımlanmış daha dar bir yapıdır. IQ puanı verdiklerini iddia eden çevrimiçi araçlar değişmez biçimde farklı bir şey ölçer ve çocuğun zekâsı hakkında sonuç çıkarmak için kullanılmamalıdır.',
      },
    ],
    cta: {
      heading: 'Ücretsiz uyarlanabilir akademik değerlendirme — dört alan, 25 dakika, anlık sonuçlar',
      body: 'Eduentry, İngilizce, Matematik, Sözel Muhakeme ve Sözel Olmayan Muhakeme\'de IRT uyarlanabilir test kullanır. 6–20 yaş. Standartlaştırılmış puan (ortalama 100, SD 15) ve uluslararası yüzdelik dilim. Hesap, satın alma, kayıt gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'cocuklar-icin-sozel-sozel-olmayan-muhakeme-testi',
    contentSlug: 'verbal-nonverbal-reasoning-test-children',
    title: 'Çocuklar İçin Sözel ve Sözel Olmayan Muhakeme Testi: Ücretsiz Çevrimiçi Seçenekler',
    shortTitle: 'Sözel ve Sözel Olmayan Muhakeme Testi: Ücretsiz Seçenekler',
    description: 'Sözel muhakeme dil temelli mantıksal düşünmeyi; sözel olmayan muhakeme okuma gerektirmeksizin soyut örüntü tanımayı test eder. CogAT ve İngiltere 11+ testlerinde nasıl kullanıldıkları, yaşa göre puanların anlamı ve ücretsiz çevrimiçi seçenekler.',
    tldr: 'Sözel muhakeme dil temelli mantıksal düşünmeyi test eder (benzetmeler, kelime ilişkileri, diziler). Sözel olmayan muhakeme yalnızca şekiller kullanarak soyut örüntü tanımayı test eder — okuma gerektirmez, bu da onu en kültür-adil alan yapar. Her ikisi de CogAT, İngiltere 11+ ve ISEE\'de test edilir. Çocuğunuzun sözel muhakemesi dil maruziyetini ve mantıksal düşünmeyi yansıtır; sözel olmayan muhakeme soyut düşünme ve uzamsal kapasiteyi yansıtır. İkisi arasındaki fark çoğu zaman tek tek puanlar kadar bilgilendiricidir.',
    date: '2026-11-09',
    readTime: '8 dk okuma',
    tags: ['Sözel Muhakeme', 'Sözel Olmayan Muhakeme', 'CogAT', 'Üstün Zekâ Testi', 'Çocuk Değerlendirme'],
    faqs: [
      {
        q: 'Sözel ve sözel olmayan muhakeme arasındaki fark nedir?',
        a: 'Sözel muhakeme dil temelli mantıksal düşünmeyi test eder: sözel benzetmeler ("köpek kulübeyle ilişkiliyse, kuş ___ ile ilişkilidir"), kelime sınıflandırma ve cümle tamamlama. Çocuğun dil kullanarak ne kadar iyi akıl yürütebildiğini ölçer. Sözel olmayan muhakeme, yalnızca şekil ve diyagramlar kullanarak soyut düşünmeyi test eder — okuma gerekmez. Uzamsal örüntü tanımayı ve dil becerilerinden bağımsız soyut mantığı ölçer. Her ikisi de CogAT, İngiltere 11+ ve ISEE\'nin bileşenleridir.',
      },
      {
        q: 'Sözel ve sözel olmayan muhakeme pratikle geliştirilebilir mi?',
        a: 'Evet, her ikisi de hazırlığa yanıt verir; ancak farklı derecelerde. Sözel muhakeme kelime dağarcığı çalışması ve geniş okumaya yanıt verir. Sözel olmayan muhakeme uzamsal pratiğe (bulmacalar, tangram, matris muhakeme çalışma kitapları) yanıt verir. Araştırmalar, 6–12 ay boyunca muhakeme sorularıyla tutarlı biçimde ilgilenmenin anlamlı puan kazanımları ürettiğini gösteriyor; ancak hızlı ezber, müfredat bilgi testlerine kıyasla sınırlı etkiye sahiptir.',
      },
      {
        q: 'Okullar sözel ve sözel olmayan muhakemeyi hangi yaşta test eder?',
        a: 'ABD\'de CogAT genellikle ilk üstün zekâ taraması için 1.–2. sınıfta ve resmi üstün zekâ programı girişi için 3.–5. sınıfta uygulanır. İngiltere\'de seçici okul testleri (11+, sözel ve sözel olmayan muhakemeye büyük ağırlık verir) 10–11 yaşında alınır. Bazı bölgeler evrensel muhakeme taraması yapar; diğerleri yalnızca öğretmenleri veya ebeveynleri tarafından aday gösterilen çocukları test eder.',
      },
      {
        q: 'Çocuklar için ücretsiz çevrimiçi sözel ve sözel olmayan muhakeme testi var mı?',
        a: 'Eduentry, Matematik ve İngilizce\'nin yanı sıra hem Sözel Muhakeme hem de Sözel Olmayan Muhakeme içeren ücretsiz uyarlanabilir değerlendirme sunar. 6–20 yaşı kapsar, 25–35 dakika sürer, uluslararası yüzdelik dilimleriyle standartlaştırılmış puanlar (ortalama 100, SD 15) üretir ve kayıt gerektirmez. Sözel ve sözel olmayan bileşenler ayrı ayrı puanlandırılır.',
      },
    ],
    cta: {
      heading: 'Sözel ve sözel olmayan muhakemeyi ücretsiz test edin — 25 dakika, uluslararası yüzdelik dilim',
      body: 'Eduentry\'nin uyarlanabilir değerlendirmesi tüm dört alanı kapsar: İngilizce, Matematik, Sözel Muhakeme ve Sözel Olmayan Muhakeme. 6–20 yaş. Standartlaştırılmış puan ve uluslararası yüzdelik dilim. Hesap gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'cogat-basari-testi-farki',
    contentSlug: 'cogat-vs-achievement-test',
    title: 'CogAT ve Akademik Başarı Testi Arasındaki Fark: Çocuğunuzun Hangisine İhtiyacı Var?',
    shortTitle: 'CogAT vs Akademik Başarı Testi: Temel Farklar',
    description: 'CogAT muhakeme yeteneğini ölçer (ortalama 100, SD 16); MAP müfredat ustalığını ölçer (RIT ölçeği). Üstün zekâ tanımlamasında birlikte nasıl kullanıldıkları, puanlar ayrıştığında ne yapılacağı ve her birinin ne zaman kullanılacağı.',
    tldr: 'CogAT çocuğunuzun nasıl düşündüğünü ölçer — bilişsel işlemin etkinliğini. MAP Growth ve eyalet başarı testleri çocuğunuzun ne öğrendiğini ölçer — müfredat ustalığını. Araştırmalar yüksek CogAT + düşük öz-düzenlemenin, orta CogAT + yüksek azim ile geride kaldığını gösteriyor. Her ikisi birlikte bir performans açığının kapasite sorunu mu yoksa öğrenme fırsatı sorunu mu olduğunu ortaya koyar.',
    date: '2026-11-09',
    readTime: '8 dk okuma',
    tags: ['CogAT', 'NWEA MAP', 'Başarı Testi', 'Üstün Zekâ Programları', 'ABD Eğitimi'],
    faqs: [
      {
        q: 'CogAT ve başarı testi arasındaki temel fark nedir?',
        a: 'CogAT gibi bilişsel yetenek testleri çocuğunuzun bilgiyi ne kadar verimli işlediğini ölçer — muhakeme hızı ve kapasitesi. MAP Growth veya eyalet testleri gibi başarı testleri çocuğunuzun ne öğrendiğini ölçer — edindiği müfredat içeriği. Her ikisi de yararlıdır ancak farklı şeyleri yakalar. İyi öğretim almamış bir hızlı düşünürün önüne geçebilir. Üstün zekâ programları, salt fırsat yerine potansiyeli seçmemek için her ikisini kullanır.',
      },
      {
        q: 'CogAT mi MAP mi akademik başarının daha iyi göstergesidir?',
        a: 'Her ikisi de güçlü göstergelerdir ve farklı güçlere sahiptir. 3.–5. sınıf MAP RIT puanları, lise hazırlığı ve ACT/SAT performansının güçlü göstergeleridir. CogAT puanları ise yeni, yapılandırılmamış akademik görevlerdeki performansın daha iyi göstergesidir. Standart akademik çıktılar için MAP daha güçlü göstergedir; son derece zorlu akademik ortamlarda tavan tahmin etmek için bilişsel yetenek testleri önemli bilgi ekler.',
      },
      {
        q: 'CogAT\'a MAP gibi hazırlanabilir misiniz?',
        a: 'Hayır — hazırlık yaklaşımları farklıdır. MAP müfredat içeriğini ölçer, bu nedenle içerik odaklı çalışma doğrudan MAP puanlarını artırır. CogAT muhakeme etkinliğini ölçer, bu nedenle hedefli muhakeme pratiği (sözel benzetme, matris muhakeme soruları) daha uygundur. Geniş içerik çalışması CogAT\'ta çok az yardımcı olur. Bununla birlikte CogAT tamamen hazırlık dışı değildir — 6–12 haftalık odaklı muhakeme pratiği çoğu çocuk için ölçülebilir kazanımlar üretir.',
      },
      {
        q: 'Okulumuz yalnızca MAP veriyor — muhakeme yeteneğimi nasıl öğrenebilirim?',
        a: 'Çocuğunuzun okulundan CogAT dahil olabilecek üstün zekâ değerlendirme sevki isteyebilirsiniz. Alternatif olarak bir eğitim psikoloğu WISC-V\'yi bireysel olarak uygulayabilir. Ev ortamında ilk tarama için Eduentry\'nin ücretsiz akademik değerlendirmesi Matematik ve İngilizce\'nin yanı sıra Sözel ve Sözel Olmayan Muhakeme\'yi de içerir — resmi bir CogAT sonucunun yerini tutmaz, ancak resmi değerlendirme yapılıp yapılmayacağına karar vermeden önce yararlı bağlam sağlar.',
      },
    ],
    cta: {
      heading: 'Akademik başarı + muhakeme — ikisi birden, tek ücretsiz değerlendirmede',
      body: 'Eduentry\'nin uyarlanabilir değerlendirmesi Sözel ve Sözel Olmayan Muhakeme\'nin yanı sıra Matematik ve İngilizce\'yi (başarı) kapsar — çocuğunuzun akademik profilinin tam resmini sunar. Ücretsiz, 25–35 dakika, 6–20 yaş. Hesap gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: '9-yasinda-iyi-akademik-puan-nedir',
    contentSlug: 'good-academic-score-9-year-old',
    title: '9 Yaşında İyi Akademik Puan Nedir? Matematik, Okuma ve Muhakeme Kriterleri',
    shortTitle: '9 Yaşında İyi Akademik Puan: 3.–4. Sınıf Kıyaslamaları',
    description: `9 yaşındaki bir çocuk genellikle 3.–4. sınıf aralığındadır. MAP Matematik ortalamaları: 3. sınıf = ${mathRit(3, 50)}, 4. sınıf = ${mathRit(4, 50)}. Üstün zekâ aralığı (90. yüzdelik dilim): 3. sınıf = ${mathRit(3, 90)}, 4. sınıf = ${mathRit(4, 90)}. Okuma ve muhakeme kıyaslamaları ve ek test ne zaman değerlendirilmeli.`,
    tldr: `9 yaşındaki bir çocuk genellikle 3.–4. sınıf aralığındadır. Ulusal MAP Matematik RIT ortalaması 3. sınıfta (güz) ${mathRit(3, 50)}; 4. sınıfta ${mathRit(4, 50)} puandır. 3. sınıfta ${mathRit(3, 90)}+ veya 4. sınıfta ${mathRit(4, 90)}+ puan çocuğu ulusal 90. yüzdelik dilime yerleştirir — çoğu ABD bölgesinde üstün zekâ sevkinin eşiği. Okuma için: 3. sınıf ortalaması ${readingRit(3, 50)} (üstün zekâ aralığı: ${readingRit(3, 90)}+); 4. sınıf ortalaması ${readingRit(4, 50)} (üstün zekâ aralığı: ${readingRit(4, 90)}+). Standartlaştırılmış muhakeme değerlendirmesinde (ortalama 100, SD 15) 9 yaşında 119+ puan 90. yüzdelik dilime karşılık gelir.`,
    date: '2026-11-09',
    dateModified: '2026-12-23',
    readTime: '8 dk okuma',
    tags: ['Sınıf Düzeyi', 'NWEA MAP', '9 Yaş', 'Üstün Zekâ Programları', 'Akademik Değerlendirme'],
    faqs: [
      {
        q: '9 yaşında hangi MAP puanı iyi sayılır?',
        a: `Sınıfa bağlı olarak değişir. 3. sınıf için (çoğu 8–9 yaşlı): güz döneminde Matematik RIT ${mathRit(3, 50)} ortalama; ${mathRit(3, 75)} güçlü (75. yüzdelik dilim); ${mathRit(3, 90)}+ üstün zekâ aralığı (90. yüzdelik dilim). 4. sınıf için: Matematik RIT ${mathRit(4, 50)} ortalama; ${mathRit(4, 75)} güçlü; ${mathRit(4, 90)}+ üstün zekâ aralığı. Okuma için: 3. sınıf ortalaması ${readingRit(3, 50)} (güçlü ${readingRit(3, 75)}, üstün zekâ ${readingRit(3, 90)}+); 4. sınıf ortalaması ${readingRit(4, 50)} (güçlü ${readingRit(4, 75)}, üstün zekâ ${readingRit(4, 90)}+).`,
      },
      {
        q: '9 yaşında MAP mı CogAT mı çocuğumun yeteneğini daha iyi ölçer?',
        a: 'MAP çocuğunuzun ne öğrendiğini ölçer (akademik başarı). CogAT ise nasıl düşündüğünü ölçer (bilişsel yetenek). Her ikisi de yararlıdır ancak farklı şeyleri ölçer. Mevcut akademik performansı sınıf arkadaşlarıyla karşılaştırmak için MAP daha doğrudan kullanışlıdır. Bilişsel potansiyeli ve üstün zekâ programı uygunluğunu anlamak için CogAT farklı ve tamamlayıcı bilgi sağlar.',
      },
      {
        q: '9 yaşındaki çocuğumun üstün zekâlı olup olmadığını nasıl anlarım?',
        a: 'Resmi üstün zekâ tanımlaması okul ya da özel olarak uygulanan testler gerektirir. Test yapmayı haklı kılabilecek göstergeler şunlardır: MAP puanlarının sürekli 90. yüzdelik dilimin üzerinde olması, öğretmenin işin çok kolay geldiğine dair yorumları, erken okuma (5 yaşından önce), ileri matematiksel muhakeme ve belirli konulara yoğun merak ve derinlemesine ilgi. Hiçbir tek gösterge kesin değildir — üstün zekâ tanımlaması birden fazla test puanı, öğretmen gözlemi ve ebeveyn görüşünü içeren bir portföy yaklaşımı kullanır.',
      },
      {
        q: '9 yaşında hangi okuma düzeyi beklenir?',
        a: `Sınıf düzeyinde Okuma\'daki 9 yaşında bir çocuğun yaklaşık Lexile 500–900L (3.–4. sınıf düzeyi) seviyesinde roman okuması beklenir. Ulusal 50. yüzdelik dilimde 3. sınıf öğrencisi (MAP Okuma RIT ${readingRit(3, 50)}) yaklaşık Lexile 650–800L\'ye karşılık gelir. 90. yüzdelik dilimde (RIT ${readingRit(3, 90)}) 3. sınıf öğrencisi yaklaşık Lexile 1100L+\'de okur — ortaokul üstü veya lise okuma düzeyine eşdeğer.`,
      },
    ],
    cta: {
      heading: '9 yaşındaki çocuğunuzun tam olarak nerede durduğunu öğrenin — ulusal ve uluslararası düzeyde',
      body: 'Eduentry\'nin ücretsiz uyarlanabilir değerlendirmesi Matematik, İngilizce, Sözel ve Sözel Olmayan Muhakeme\'de standartlaştırılmış puanlar verir — uluslararası yüzdelik dilimle birlikte. 25–35 dakika. Hesap gerekmez. 6–20 yaş.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'staj-raporu-nasil-yazilir',
    title: 'Staj Raporu Nasıl Yazılır? 2026 Yapısı, Örnek İfadeler ve Sık Yapılan Hatalar',
    shortTitle: 'Staj Raporu Nasıl Yazılır? 2026 Yapısı ve Örnek İfadeler',
    description:
      'Staj raporu nasıl yazılır? Giriş, işyeri tanıtımı, yapılan görevler, kazanılan beceriler ve sonuç bölümleri. Üniversite zorunlu stajı için 2026 örnek yapısı, cümleler ve sık yapılan hatalar.',
    tldr: 'Staj raporu, staj süresinde yapılan işleri, kazanılan becerileri ve genel değerlendirmeyi belgeleyen formal bir yazıdır. Üniversite zorunlu stajlarında not almak için genellikle staj defteriyle birlikte teslim edilir. Rapor beş temel bölümden oluşur: giriş ve amaç, işyeri/kurum tanıtımı, yapılan görevler ve projeler, kazanılan beceriler ve gelişim, sonuç ve öz değerlendirme.',
    date: '2026-11-13',
    dateModified: '2026-11-13',
    readTime: '8 dk okuma',
    tags: ['Staj', 'Staj Raporu', 'Zorunlu Staj', 'Üniversite', 'Kariyer Rehberi'],
    faqs: [
      {
        q: 'Staj raporu kaç sayfa olmalıdır?',
        a: 'Çoğu üniversite 5–15 sayfa arası bir uzunluk bekler; bölüme göre farklılık göstebilir. Kısa ama içerik dolu bir rapor, boş sözlerle dolu uzun bir rapordan her zaman daha iyidir. Raporun uzunluğunu bölüm staj yönergesinden veya staj koordinatöründen teyit edin; bazı fakülteler kesin sayfa sınırı belirlemektedir.',
      },
      {
        q: 'Staj raporunda hangi bölümler olmalıdır?',
        a: 'Standart bir staj raporu şu bölümleri içerir: (1) Kapak sayfası — öğrenci adı, numara, bölüm, staj yeri, tarihler. (2) Giriş — raporun amacı ve stajın genel çerçevesi. (3) Kurum tanıtımı — şirketin faaliyet alanı, büyüklüğü, yapısı. (4) Yapılan çalışmalar — haftalık veya proje bazlı görev özeti. (5) Kazanılan beceriler ve gözlemler — teknik ve kişisel yetkinlikler. (6) Sonuç ve öz değerlendirme — stajın katkısı ve gelecek planları. (7) Ekler — varsa örnek belgeler, görseller veya proje çıktıları.',
      },
      {
        q: 'Staj raporunda genel ifadeler neden sorun yaratır?',
        a: '"İletişim becerilerimi geliştirdim" veya "ekip çalışması hakkında çok şey öğrendim" gibi ifadeler, komisyon üyeleri tarafından içeriksiz bulunur. Bunun yerine somut ol: hangi projeye katkı sağladın, hangi araçları kullandın, hangi zorluğu nasıl aştın. Örnek: "Şirketin müşteri veri tabanını Excel\'den Google Sheets\'e taşıma projesinde veri doğrulama adımını tek başıma yürüttüm."',
      },
      {
        q: 'Staj raporu staj defterinden farkı nedir?',
        a: 'Staj defteri günlük faaliyet kaydıdır — her çalışma günü doldurulur, kurum amiri tarafından imzalanır ve süreç odaklıdır. Staj raporu ise staj bitiminde yazılan, tüm deneyimi değerlendiren analitik bir özet belgesidir. Bazı bölümler yalnızca birini, bazıları her ikisini de ister; bölüm yönergesini kontrol edin.',
      },
      {
        q: 'Staj raporu hangi programa yazılır, nasıl teslim edilir?',
        a: 'Microsoft Word veya Google Docs en yaygın kullanılan programlardır. Teslim genellikle PDF formatında istenir. Yazı tipi 11–12 punto, satır aralığı 1,5 ve kenar boşlukları 2,5 cm standart kabul edilir. Bazı fakülteler kendi şablon dosyalarını paylaşır; bunu kullanmak hem zaman kazandırır hem de format hatalarını önler.',
      },
      {
        q: 'Staj raporumu şirkete vermem gerekiyor mu?',
        a: 'Hayır — staj raporu okula teslim edilen bir akademik belgedir, şirkete verilmez. Ancak staj süresinde hazırladığın proje çıktıları veya sunumlar şirketle paylaşılabilir; bu tamamen ayrı bir belgedir. Raporunda şirketin ticari sırlarına veya iç verilere yer vermemeye dikkat et.',
      },
    ],
    cta: {
      heading: 'Staja hazır mısın?',
      body: 'Staj başvurusundan önce güçlü yönlerini ve ilgi alanlarını öğren. Eduentry\'nin ücretsiz değerlendirmesi hangi sektöre en uygun olduğunu 20 dakikada gösterir.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'staj-belgesi-nasil-alinir',
    title: 'Staj Belgesi Nasıl Alınır? Tamamlama Belgesini Kimden, Nasıl İstenir?',
    shortTitle: 'Staj Belgesi Nereden Alınır? Tamamlama Belgesini Almak',
    description:
      'Staj belgesi (tamamlama belgesi) işyerinden resmi yazı veya e-posta ile talep edilir; okul için şirket mühürlü ve yetkili imzalı belge gerekir. Lise ve üniversite öğrencileri için adım adım rehber.',
    tldr: 'Staj tamamlama belgesi, stajın başarıyla tamamlandığını gösteren ve stajyerin okula teslim ettiği resmi bir işyeri belgesidir. İşyerinin antetli kağıdına yazılır, yetkili kişi tarafından imzalanır ve şirket mührü taşır. Belge olmadan zorunlu staj tamamlanmış sayılmaz.',
    date: '2026-11-13',
    dateModified: '2026-11-13',
    readTime: '6 dk okuma',
    tags: ['Staj', 'Staj Belgesi', 'Zorunlu Staj', 'Üniversite', 'Kariyer Rehberi', 'Lise Staj'],
    faqs: [
      {
        q: 'Staj belgesi nereden alınır?',
        a: 'Staj belgesi (tamamlama belgesi veya staj bitim yazısı) staj yaptığın kurumdan alınır. İnsan kaynakları departmanına veya doğrudan yöneticine staj bitiş tarihinden birkaç gün önce talep et. Belge, şirketin antetli kağıdına yazılmalı, yetkili kişi (İK müdürü veya birim amiri) tarafından imzalanmalı ve şirket mührü taşımalıdır.',
      },
      {
        q: 'Staj belgesinde neler yazmalıdır?',
        a: 'Standart bir staj tamamlama belgesi şunları içerir: öğrencinin adı ve soyadı, okul/bölüm bilgisi, staj başlangıç ve bitiş tarihleri, staj yapılan departman veya proje, "stajını başarıyla tamamlamıştır" ifadesi, kurum yetkilisinin adı-unvanı-imzası ve şirket kaşesi. Eksik unsur varsa okulan kabul etmeyebilir.',
      },
      {
        q: 'Şirket staj belgesi vermek istemezse ne yapmalıyım?',
        a: 'Önce nazikçe hatırlat — İK departmanının staj bitim belgelerini hazırlama sorumluluğu olduğunu belirt. Hâlâ yanıt gelmezse okul staj koordinatörüne danış; koordinatör zaman zaman şirkete resmi yazı gönderebilir. Son seçenek olarak Çalışma ve Sosyal Güvenlik Bakanlığı\'na şikâyet hakkın bulunmaktadır.',
      },
      {
        q: 'Staj belgesi ile SGK bildirimi aynı şey midir?',
        a: 'Hayır. SGK bildirimi, sigorta primlerinin ödendiğini gösteren resmi bir kayıttır ve sana değil okul veya işverene aittir. Staj belgesi ise senin için hazırlanan ve okula teslim ettiğin belge türüdür. Zorunlu üniversite stajlarında okulun her ikisini de isteyip istemediğini bölüm koordinatöründen kontrol et.',
      },
      {
        q: 'Referans mektubu ile staj belgesi farkı nedir?',
        a: 'Staj belgesi, stajın yapıldığını onaylayan resmi bir belgedir; içeriği kısadır. Referans mektubu ise stajyerin performansını, güçlü yönlerini ve potansiyelini anlatan kişisel bir yazıdır. İkisi farklı amaçlara hizmet eder. Staj belgesi okul için zorunluyken referans mektubu iş veya başka bir staj başvurusunda kullanılır. Staj bitiminde her ikisini birden istemen önerilir.',
      },
      {
        q: 'Staj belgesi ne kadar sürede hazırlanır?',
        a: 'Çoğu şirket 1–5 iş günü içinde hazırlayabilir. Büyük kurumlarda onay süreçleri uzayabilir, bu nedenle staj bitiş tarihinden en az 1 hafta öncesinde talep etmek en güvenlisidir. İleride ihtiyaç duyabileceğin için belgenin dijital bir kopyasını da (taranmış PDF) kaydet.',
      },
    ],
    cta: {
      heading: 'Bir sonraki stajı daha iyi planla',
      body: 'Güçlü yönlerini bilmek başvuru sürecini kolaylaştırır. 20 dakikalık ücretsiz değerlendirmemiz hangi sektöre en uygun olduğunu gösterir.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'zorunlu-staj-haklari',
    title: 'Zorunlu Staj Hakları 2026: Ücret Var mı, Sigorta, Çalışma Saatleri',
    shortTitle: 'Zorunlu Staj Hakları 2026: Ücret, Sigorta, Çalışma Saatleri',
    description:
      'Zorunlu staj ücreti var mı? Evet — asgari ücretin en az %30\'u ödenmesi gerekir. İş kazası sigortası, çalışma saatleri ve izin hakları — 5510 ve 3308 sayılı kanunlar çerçevesinde lise ve üniversite stajyerleri için 2026 rehberi.',
    tldr: 'Türkiye\'de zorunlu stajlar 3308 sayılı Mesleki Eğitim Kanunu ve 5510 sayılı Sosyal Sigortalar Kanunu kapsamındadır. Stajyerler iş kazası ve meslek hastalığı sigortasından yararlanır; prim ödeme yükümlülüğü ağırlıklı olarak işverene aittir. Öğrenciye ödeme yapılması yasal açıdan zorunludur ve asgari ücretin en az %30\'u kadar olmalıdır.',
    date: '2026-11-13',
    dateModified: '2026-11-13',
    readTime: '9 dk okuma',
    tags: ['Staj', 'Zorunlu Staj', 'Staj Hakları', 'Staj Ücreti', 'Lise', 'Üniversite', 'Kariyer Rehberi'],
    faqs: [
      {
        q: 'Zorunlu stajda ücret ödenmek zorunda mıdır?',
        a: '3308 sayılı Mesleki Eğitim Kanunu\'nun 25. maddesi uyarınca, aday çırak, çırak ve mesleki eğitim kapsamındaki öğrencilere (meslek lisesi öğrencileri dahil) asgari ücretin en az %30\'u kadar ödeme yapılması zorunludur. Üniversite öğrencileri için ücret zorunluluğu kanunda aynı netlikte yer almamaktadır; ancak birçok büyük şirket gönüllü olarak staj ücreti ödemektedir. Başvuru öncesinde ücret politikasını netleştirmen önerilir.',
      },
      {
        q: 'Zorunlu stajda hangi sigorta hakları vardır?',
        a: '5510 sayılı Kanun kapsamında stajyerler iş kazası ve meslek hastalığı sigortasından yararlanır. Staj süresince işyerinde ya da işe gidiş-geliş sırasında gerçekleşen kazalarda tedavi giderleri ve geçici iş göremezlik ödeneği devreye girer. Uzun vadeli sigorta kolları (emeklilik, malullük) staj döneminde işlemez. Prim ödemeleri meslek lisesi öğrencileri için Millî Eğitim Bakanlığı, üniversite öğrencileri için üniversite tarafından karşılanır.',
      },
      {
        q: 'Zorunlu stajda çalışma saati kaç olmalıdır?',
        a: 'Zorunlu stajda günlük çalışma süresi İş Kanunu\'ndaki genel kurallara tabidir: haftalık 45 saati geçemez, günlük 11 saati aşamaz. 18 yaş altı stajyerler için bu sınırlar daha da düşüktür: günde en fazla 8 saat, haftada en fazla 40 saat. Fazla mesai yaptırılıyorsa bunun yasal sınırlar dahilinde kalması ve ödenmesi gerekir.',
      },
      {
        q: 'Stajyerin yıllık izin hakkı var mıdır?',
        a: 'Zorunlu staj süresi genellikle kısadır (30–60 iş günü) ve yıllık izin hakkı doğmaz. Ancak staj dönemine denk gelen resmî tatil günleri çalışma süresinden sayılmaz ve stajyer bu günlerde çalıştırılamaz. Uzun dönemli stajlarda ücretli günlük izin talep etme hakkın olduğunu işverenle baştan netleştirmek faydalıdır.',
      },
      {
        q: 'İşveren staj ücretini ödemezse ne yapabilirim?',
        a: 'Önce yazılı olarak talep et (e-posta kaydı önemlidir). Yanıt gelmezse Çalışma ve Sosyal Güvenlik Bakanlığı\'nın ALO 170 hattını ara ya da en yakın Çalışma ve İş Kurumu (İŞKUR) iline şikâyette bulun. Meslek lisesi öğrencileri için okul staj koordinatörü de baskı uygulayabilir. Hukuki yol olarak iş mahkemesine başvurulabilir, ancak süreç uzun olabilir.',
      },
      {
        q: 'Zorunlu staj iş deneyimi sayılır mı?',
        a: 'Özgeçmişte evet — zorunlu staj, ilgili bir kurumda edinilmiş iş deneyimi olarak listelenir. Referans mektubunun alınması ve staj döneminde spesifik projelere katkı sağlanması bu deneyimi daha değerli hale getirir. İş sözleşmesi imzalanmamış olsa da stajyer çalışma süresince İş Kanunu\'nun temel koruma hükümlerinden yararlanır.',
      },
    ],
    cta: {
      heading: 'Hangi staja başvurmalısın?',
      body: 'Güçlü yönlerini bilmek sektör seçimini ve başvuru sürecini kolaylaştırır. Ücretsiz değerlendirmemiz 20 dakikada senin için en doğru izi gösterir.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'staj-degerlendirme-formu',
    title: 'Staj Değerlendirme Formu Nasıl Doldurulur? İşveren ve Koordinatör Rehberi 2026',
    shortTitle: 'Staj Değerlendirme Formu: Nasıl Doldurulur? 2026 Rehberi',
    description:
      'Staj değerlendirme formu nasıl doldurulur? Teknik beceriler, iletişim, dakiklik ve genel değerlendirme kriterleri. İşveren ve staj koordinatörü için puanlama rehberi ve sık yapılan hatalar.',
    tldr: 'Staj değerlendirme formu, işverenin stajyerin performansını teknik beceriler, iş tutumu, iletişim ve genel başarı gibi kriterler üzerinden puanladığı resmi bir belgedir. Tamamlanan form okula teslim edilir ve öğrencinin staj notunun hesaplanmasında kullanılır.',
    date: '2026-11-13',
    dateModified: '2026-11-13',
    readTime: '7 dk okuma',
    tags: ['Staj', 'Staj Değerlendirme', 'Zorunlu Staj', 'Üniversite', 'Kariyer Rehberi'],
    faqs: [
      {
        q: 'Staj değerlendirme formunu kim doldurur?',
        a: 'Formu, stajyerin doğrudan çalıştığı birim amiri veya İnsan Kaynakları yetkilisi doldurur. Bazı üniversiteler formun hem birim amiri hem de İK tarafından imzalanmasını ister. Öğrenci formu kendisi dolduramaz veya doldurulan bilgileri değiştiremez.',
      },
      {
        q: 'Staj değerlendirme formunda hangi kriterler değerlendirilir?',
        a: 'Tipik bir değerlendirme formu şu başlıkları içerir: teknik/mesleki bilgi ve uygulama (görevleri ne kadar iyi tamamladı), iletişim becerileri (yazılı ve sözlü), dakiklik ve devam düzenliliği, öğrenme isteği ve inisiyatif, ekip çalışmasına uyum ve genel iş tutumu. Her kriter genellikle 1–5 veya 1–10 arası puanlanır.',
      },
      {
        q: 'Değerlendirme formu ne zaman doldurulmalıdır?',
        a: 'Staj bitiş tarihinde veya son hafta içinde doldurulması en uygundur. Öğrenci, formun son haftada hazırlanması için birim amirine hatırlatma yapmalıdır. Unutulan veya staj bittikten uzun süre sonra doldurulan formlar eksik veya yüzeysel değerlendirme içerebilir.',
      },
      {
        q: 'Değerlendirme formu nasıl teslim edilir?',
        a: 'Formun dolduran yetkili tarafından imzalanıp kaşelenmesi ve genellikle kapalı (mühürlü) zarfta öğrenciye verilmesi ya da doğrudan üniversiteye gönderilmesi beklenir. Bazı üniversiteler dijital gönderim kabul eder. Belgenin teslim usulünü staj başlamadan önce bölüm koordinatöründen öğren.',
      },
      {
        q: 'Değerlendirme formunda düşük puan alırsam ne olur?',
        a: 'Düşük puanlı değerlendirme form notu etkileyebilir, ancak tek belirleyici ölçüt değildir. Çoğu bölüm staj defteri, staj raporu ve işveren değerlendirmesini birlikte değerlendirir. Haksız veya gerçeği yansıtmayan bir değerlendirme aldığına inanıyorsan bunu bölüm staj koordinatörüne belgelerle birlikte ileterek itiraz edebilirsin.',
      },
      {
        q: 'Stajyer kendi değerlendirme formundan haberdar olabilir mi?',
        a: 'Bu üniversiteden üniversiteye değişir. Birçok bölüm değerlendirmeyi gizli tutarken bazıları öğrencinin formu görmesine olanak tanır. Staj koordinatörüne danışarak kendi kurumunun politikasını öğren. Geri bildirim almak istiyorsan, resmi formdan bağımsız olarak birim amirinden yüz yüze veya yazılı performans geri bildirimi talep edebilirsin.',
      },
    ],
    cta: {
      heading: 'Staja hazır mısın?',
      body: 'Değerlendirme formunda öne çıkmak için güçlü yönlerini önceden bil. Ücretsiz değerlendirmemiz 20 dakikada sektörel yetkinliklerini haritalar.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: 'https://eduentry.ai/tr',
    },
  },
  {
    slug: 'ib-diploma-nedir-turkiye-universite-avantaji',
    title: 'IB Diploma Nedir? Türkiye\'de IB Okulları, MYP vs DP ve Üniversite Avantajı',
    shortTitle: 'IB Diploma Türkiye 2026: Okullar ve Maliyetler',
    description: 'Türkiye\'de 20\'den fazla IB okulu var — Robert Kolej, Hisar, Enka, TED Ankara. IB Diploma ile Oxford, Ivy League ve Hollanda üniversitelerine başvuruda somut avantajlar, A-Level ile tam karşılaştırma ve çocuğunuzun IB\'ye hazır olup olmadığının testi.',
    tldr: 'IB Diploma Programı (DP), 16–19 yaş için iki yıllık, 6 ders + Genişletilmiş Deneme + Bilgi Teorisi + CAS\'tan oluşan uluslararası bir müfredattır. Türkiye\'den Oxford, Cambridge, ABD Ivy League ve Hollanda üniversitelerine en doğrudan yolu açar. Türkiye\'de Robert Kolej, Hisar School, Enka Schools, TED Ankara Koleji ve Bilkent Lab School dahil 20\'den fazla IB okulu bulunur. MEB diplomasından temel farkı: ezber değil eleştirel düşünce, ulusal sınav değil uluslararası tanınma. Bu rehber PYP/MYP/DP farkını, MEB ve A-Level\'larla karşılaştırmayı, üniversite avantajlarını, Türkiye\'deki okul listesini ve çocuğunuzun hazır olup olmadığını nasıl anlayacağınızı kapsar.',
    date: '2026-11-22',
    dateModified: '2026-11-22',
    readTime: '12 dk okuma',
    tags: ['IB Diploma', 'Uluslararası Bakalorya', 'Yurt Dışı Eğitim', 'Üniversite Kabulü', 'Ebeveyn Rehberi', 'Türkiye Eğitim', 'Üniversite Başvurusu', 'Oxford'],
    faqs: [
      {
        q: 'IB Diploma ile hangi üniversitelere başvurabilirsiniz?',
        a: 'IB Diploma dünyanın 90\'dan fazla ülkesindeki 2.000\'den fazla üniversite tarafından tanınır. Oxford, Cambridge ve diğer Russell Group üniversiteleri; ABD\'deki Ivy League ve elit üniversiteler; Hollanda, Almanya, Kanada ve Avustralya üniversitelerinin tamamı IB\'yi kabul eder. Birçok üniversite yüksek puanlı HL dersler (5–7) için birinci yıl ders kredisi de verebilir. Türkiye\'den ise Boğaziçi, ODTÜ ve Bilkent bazı programlarında IB öğrencilerini özel yoldan değerlendirir.',
      },
      {
        q: 'IB Diploma programı kaç yıl sürer ve ne zaman başlanır?',
        a: 'IB Diploma Programı (DP) iki yıl sürer ve genellikle 11. sınıfta (16 yaşında) başlar. Öncesinde gönüllü olarak IB Orta Yıllar Programı (MYP) 11–16 yaşları arasında alınabilir; bu program DP\'ye hazırlık açısından güçlü bir altyapı sunar ancak zorunlu değildir. Bazı okullar MYP olmadan doğrudan DP\'ye başlamaya izin verir.',
      },
      {
        q: 'IB Diploma ile A-Level arasındaki temel fark nedir?',
        a: 'A-Level, 3–4 konuda derinlemesine uzmanlaşmayı sağlar ve özellikle İngiltere üniversiteleri için güçlü bir tercih aracıdır. IB Diploma ise 6 konu grubunu kapsayan daha geniş bir müfredata sahiptir ve bunlara ek olarak Genişletilmiş Deneme, Bilgi Teorisi ve CAS ekler. ABD ve Hollanda üniversiteleri IB\'yi A-Level\'dan daha iyi tanır; Oxbridge ikisini de kabul eder ancak bazı dersler için A-Level tercihli olabilir. Türkiye\'de A-Level sunan okul sayısı çok sınırlıdır; IB\'yi sunan 20\'den fazla akredite okul mevcuttur.',
      },
      {
        q: 'IB Diploma ne kadar zor? Çocuğum altından kalkabilir mi?',
        a: 'IB Diploma dünyanın en zorlu lise programlarından biri olarak kabul edilir. Haftalık ortalama ders dışı çalışma süresi 20–25 saat civarındadır. Genişletilmiş Deneme ayrı bir araştırma projesi olarak büyük öz disiplin gerektirir. Ancak sağlam matematik ve sözel akıl yürütme becerilerine sahip, öğrenmeye gerçekten meraklı ve öz yönetimi güçlü çocuklar için IB son derece tatmin edici bir deneyimdir. Temel atlanmadan "üniversite için" seçilmesi öğrenciyi bunaltabilir.',
      },
      {
        q: 'Türkiye\'deki IB okulları paralı mı? Burs imkânı var mı?',
        a: 'Türkiye\'deki IB okullarının büyük çoğunluğu özel okuldur ve yıllık ücretler okula göre önemli ölçüde farklılık gösterir. Robert Kolej giriş sınavı ile öğrenci kabul eder ve başarılı öğrencilere kapsamlı burs sağlar; benzer programlar diğer kurumlarda da mevcuttur. Bazı okullar ihtiyaç temelli destek sunar. Başvurmadan önce ilgilendiğiniz okulun mali yardım programını doğrudan sorun.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun IB için doğru karakter güçlerine sahip olup olmadığını keşfedin',
      body: 'IB, akademik başarının yanı sıra merak, öz disiplin, azim ve sosyal sorumluluk gibi karakter güçlerini gerektirir. Ücretsiz kişilik değerlendirmemiz çocuğunuzun 24 karakter gücünü yaklaşık 5 dakikada belirler. Hesap gerekmez.',
      label: 'Ücretsiz kişilik değerlendirmesini başlat',
      href: '/tr/kisilik-degerlendirmesi',
    },
  },
  {
    slug: 'cocugun-guclu-ve-zayif-yonleri-7-14-yas',
    title: 'Çocuğun Güçlü ve Zayıf Yönleri Nelerdir? 7–14 Yaş İçin Gelişim Rehberi',
    shortTitle: 'Çocuğun Güçlü ve Zayıf Yönleri: 7–14 Yaş Rehberi',
    description: 'Çocuğunuzun güçlü ve zayıf yönleri yaşa göre nasıl belirlenir? 7–14 yaş aralığında hangi bilişsel beceriler ne zaman gelişir, hangi "zayıflıklar" aslında normaldir ve ebeveyn olarak ne yapabilirsiniz?',
    tldr: '7–14 yaş arasındaki her çocuğun benzersiz bir güçlü-zayıf yön profili vardır; okul notu bu profili göstermez. Sözel akıl yürütme, sayısal düşünme, çalışan bellek ve uzamsal beceri yaşa göre farklı hızlarda gelişir — 8 yaşında "zayıf" görünen bazı beceriler 10 yaşında olgunlaşır, bazıları gerçek bir destek gerektirir. Bu rehber 7–14 yaş arasındaki gelişim dönemlerini, hangi güçlü/zayıf yönlerin tipik olduğunu ve ebeveynlerin nasıl objectif bir profil elde edebileceğini açıklar.',
    date: '2026-11-22',
    dateModified: '2026-11-22',
    readTime: '10 dk okuma',
    tags: ['Çocuk Gelişimi', 'Güçlü Yönler', 'Zayıf Yönler', 'Akademik Değerlendirme', 'Ebeveyn Rehberi', 'Bilişsel Profil'],
    faqs: [
      {
        q: '8 yaşındaki bir çocuğun güçlü yönleri nelerdir?',
        a: '8 yaşında bilişsel güçlü yönler çocuktan çocuğa büyük farklılık gösterir. Tipik güçlü alanlar şöyle sıralanabilir: sözel akıcılık (hikaye anlatma, kelime hazinesi), görsel-uzamsal düşünme (yapboz, blok oyunları, çizim), sayı örüntülerini fark etme ve ezberden çok anlayarak öğrenme. Bu yaşta dikkat süresi ve yazılı ifade henüz gelişmekteyken sözel muhakeme oldukça güçlü olabilir. Güçlü yönleri görünür kılmanın en sağlıklı yolu, farklı beceri alanlarını ölçen adaptif bir değerlendirmedir.',
      },
      {
        q: 'Bir çocuğun zayıf yönleri nelerdir ve bunlar önemli midir?',
        a: 'Çocuklarda "zayıf yön" iki farklı anlama gelebilir: birincisi, kişinin doğal profilinin daha az güçlü olduğu alan; ikincisi, gelişimde beklenmedik bir gecikme. İkisini ayırt etmek kritiktir. Örneğin 7–8 yaşta yavaş okuma, gelişimsel olarak normaldir; ancak 10 yaşında hâlâ söküm güçlüğü varsa incelenmesi gerekir. Profil içindeki göreceli zayıflıklar (örneğin sözel puanı yüksek ama sayısal puanı orta olan bir çocuk) genellikle bir sorun değil, güçler üzerine inşa edilecek bir haritadır.',
      },
      {
        q: 'Çocuğun güçlü ve zayıf yönleri nasıl tespit edilir?',
        a: 'En güvenilir yöntem adaptif bilişsel değerlendirmedir: çocuğun düzeyine göre ayarlanan, sözel, sayısal, uzamsal ve akıl yürütme becerilerini ayrı ayrı ölçen ve sonuçları yaş normlarıyla karşılaştıran bir test. Bunun yanı sıra ebeveyn gözlemi (çocuk ne zaman en enerjik ve odaklı?), öğretmen geri bildirimi ve çocuğun kendi görüşü tamamlayıcı bilgi sağlar. Okul notu tek başına yeterli değildir çünkü müfredat uyumunu ölçer, bilişsel profili göstermez.',
      },
      {
        q: '11–12 yaş çocuğun zayıf yönleri nasıl desteklenir?',
        a: '11–12 yaşta çalışan bellek yükü ve yürütücü işlev talepleri ciddi biçimde artar. Bu yaşta sık görülen "zayıflıklar" — dağınıklık, planlamada güçlük, uzun ödevleri tamamlayamama — genellikle düşük zeka değil, gelişmekte olan yürütücü işlev sisteminin aşırı yüklenmesidir. Destek stratejileri: görevleri küçük parçalara bölmek, görsel planlama araçları, güçlü olduğu alan üzerinden zayıf alana köprü kurmak (örneğin sözel güçlü bir çocuğa matematiği hikayeleştirerek anlatmak). Kapsamlı bir bilişsel profil, hangi destekten en çok yararlanacağını netleştirir.',
      },
      {
        q: 'Çocuğun zayıf yönleri ne zaman uzman desteği gerektirir?',
        a: 'Şu durumlarda bir eğitim psikoloğu veya öğrenme uzmanına başvurmak gerekir: yaşıtlarına kıyasla okuma hızı veya okuduğunu anlama belirgin biçimde düşükse (3. sınıftan sonra hâlâ söküm güçlüğü), günlük yaşamı etkileyen dikkat ve organizasyon sorunları varsa, akademik kaygı okulu redde dönüşmüşse ya da yaşa uygun temel becerilerde (toplama/çıkarma, basit metin anlama) belirgin gecikme görülüyorsa. Zayıf yön ile öğrenme güçlüğü arasındaki sınır, kapsamlı bir değerlendirme olmadan belirlenemez.',
      },
    ],
    cta: {
      heading: 'Çocuğunuzun gerçek profilini 1 saatte görün',
      body: 'Adaptif akademik değerlendirmemiz 7–17 yaş çocukların sözel, sayısal ve akıl yürütme güçlerini uluslararası kıyaslamalı yüzdelik dilimlerle raporlar. Güçlü ve zayıf yönleri somut biçimde görmek için hesap açmak gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
  {
    slug: 'cat4-puan-aciklamasi-yas-2026',
    contentSlug: 'cat4-scores-by-age-2026',
    title: 'CAT4 Puanı Ne Anlama Gelir? SAS, Stanin ve Yüzdelik Dilim Rehberi 2026',
    shortTitle: 'CAT4 Puanı: SAS, Stanin ve Yüzdelik Dilim Tablosu 2026',
    description: 'CAT4 SAS 115 = 84. yüzdelik dilim · SAS 120 = 91. yüzdelik dilim · SAS 127 = 96. yüzdelik dilim. Tam SAS → stanin → yüzdelik dilim tablosu ve İngiltere, BAE ve uluslararası okulların hangi eşikleri kullandığı.',
    tldr: 'CAT4 SAS puanları yaşa göre normalleştirilmiştir — SAS 100, çocuğunuzun yaşından bağımsız olarak her zaman 50. yüzdelik dilime karşılık gelir. Temel eşikler: SAS 112+, stanin 7\'ye girer (ortalamanın üzeri); SAS 120+, stanin 8\'e girer (yüksek); SAS 127+, stanin 9\'a girer (çok yüksek). BAE uluslararası okulları genellikle üstün zekalı tanımlaması için SAS 112+ kullanır; BAE seçici okullar (Dubai College gibi) SAS 115–120+ arar. Dört pil (Sözel, Sayısal, Sözel Olmayan, Uzamsal) ayrı puanlar üretir — piller arasındaki profil genellikle ortalama SAS\'tan daha açıklayıcıdır.',
    date: '2026-12-07',
    dateModified: '2026-12-07',
    readTime: '6 dk okuma',
    tags: ['CAT4', 'BAE', 'Bilişsel Test', 'SAS Puanı', 'Değerlendirme', 'İngiliz Müfredatı'],
    faqs: [
      {
        q: 'CAT4\'te iyi bir SAS puanı nedir?',
        a: 'CAT4 SAS puanları zaten yaşa göre ayarlanmıştır — her yaş için "iyi puan" değişmez, çünkü puan zaten çocuğunuzun tam yaş grubundaki konumunu yansıtır. SAS 100, yaştan bağımsız olarak ortalamanın tam karşılığıdır; SAS 115, herhangi bir yaşta 84. yüzdelik dilimdir. Okul yerleştirme açısından: SAS 110+, genellikle "ortalamanın üzeri"; SAS 112+, çoğu BAE uluslararası okulunda üstün zekalı değerlendirmesi için tetikleyici; SAS 120+, seçici program girişi için rekabetçi bir değerdir.',
      },
      {
        q: 'CAT4 SAS 110 ne anlama gelir?',
        a: 'CAT4\'te SAS 110, yaklaşık 75. yüzdelik dilime karşılık gelir — çocuğunuz aynı yaştaki öğrencilerin yaklaşık %75\'inden daha iyi performans göstermiştir. Dokuz puanlı stanin ölçeğinde SAS 110, stanin 6\'nın ("ortalamanın biraz üzeri") üst sınırındadır. Çoğu okul bu sonucu ortalamanın güvenli biçimde üzerinde olarak değerlendirir ve genellikle zenginleştirme etkinlikleri için uygun görebilir, ancak üstün zeka tanımlaması için kullanılan tipik eşiğin (genellikle SAS 112+) hemen altında kalır.',
      },
      {
        q: 'Yaş CAT4 puanlarını etkiler mi?',
        a: 'Hayır — yaş düzenlemesi, SAS\'ı almadan önce puanlama sürecine dahil edilmiştir. GL Assessment, çocuğun ham puanını aynı ay doğanlarla karşılaştırır ve sabit bir ölçeğe dönüştürür. Eylül doğumlu bir çocuk ile Temmuz doğumlu bir çocuk, aynı okul yılında farklı yaş akranlarıyla karşılaştırılır, bu nedenle SAS puanları doğrudan karşılaştırılabilir. Aldığınız SAS, çocuğunuzun tam yaş grubundaki konumunu zaten yansıtmaktadır.',
      },
      {
        q: 'CAT4\'ün dört pili arasındaki fark nedir?',
        a: 'CAT4 dört ayrı SAS puanı üretir: Sözel Pil — kelime analogileri ve sözel sınıflandırma; dile bağlıdır, İngilizce ikinci dil olan öğrenciler burada daha düşük puan alabilir. Sayısal Pil — sayı serileri ve sayı analogları; sayısal akıl yürütmeyi ölçer, aritmetik bilgisini değil. Sözel Olmayan Pil — şekil sınıflandırma ve şekil matrisleri; tamamen dilden bağımsızdır, ikinci dil konuşucular için en adil pildir. Uzamsal Pil — kağıt katlama ve şekil tanıma; 3D uzamsal akıl yürütmeyi ölçer ve STEM yeteneğiyle ilişkilidir.',
      },
      {
        q: 'CAT4 için ne kadar hazırlık yapılabilir?',
        a: 'CAT4 bilgi testi değil akıl yürütme testidir, bu nedenle hazırlığın ne kadar yardımcı olduğu sınırlıdır. Ancak 3–6 aylık adaptif akıl yürütme pratiği — özellikle şekil matrisi bulmacaları ve sayı serisi alıştırmaları — puanları 5–10 SAS puanı artırabilmektedir. Sözel Olmayan ve Uzamsal piller pratiğe en çok yanıt verenlerdir; Sözel pil (dile bağımlı olduğundan) özellikle ikinci dil konuşucuları için hızla iyileştirmesi daha zordur.',
      },
      {
        q: 'CAT4\'te stanin ile SAS arasındaki fark nedir?',
        a: 'SAS (Standart Yaş Puanı), yaklaşık 60–140 aralığında sürekli bir ölçektir ve çocuğunuzun konumunun en kesin resmini verir. Staninler, aynı bilgiyi 9 geniş banda gruplandıran basitleştirilmiş bir sürümdür (1 = çok düşük, 9 = çok yüksek). Okullar her ikisini de raporlar: SAS hassasiyet sağlar; stanin etiketi (örn. "Ortalamanın Üzeri") hızlı yorumlama imkânı tanır.',
      },
    ],
    cta: {
      heading: 'Çocuğunuz CAT4 ile aynı ölçekte nasıl bir konumda?',
      body: 'Eduentry\'nin ücretsiz adaptif değerlendirmesi CAT4 ile aynı ortalama 100, standart sapma 15 ölçeğini kullanır ve Sözel Akıl Yürütme, Sayısal Akıl Yürütme ve Soyut Akıl Yürütme alanlarını kapsar. Bir saatten az sürer, kayıt gerekmez.',
      label: 'Ücretsiz değerlendirmeyi başlat',
      href: '/tr/akademik-degerlendirme',
    },
  },
]

export function getTurkishPostBySlug(slug: string) {
  return BLOG_POSTS_TR.find((p) => p.slug === slug)
}
