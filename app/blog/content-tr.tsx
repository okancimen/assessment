import Link from 'next/link'
import { Bullet, Callout, Check, Cross } from './blog-components'
import { US_CONTENT } from './content-us'
import { MAP_NORMS_SOURCE, fallAverageAnd75thCells, mathRit, readingRit } from '@/lib/nwea-rit-data'
import CtaLink from '@/components/ui/CtaLink'

const EdualistCtaTR = (
  <div className="not-prose rounded-2xl bg-amber-50 border border-amber-200 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
    <div className="flex-1">
      <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider mb-2">Dubai&apos;ye Taşınıyor Musunuz?</p>
      <h3 className="text-base font-bold text-gray-900 mb-1">Uluslararası okul yerleştirme danışmanlığı</h3>
      <p className="text-sm text-gray-600 leading-relaxed">
        Özlem Çimen, Türk ailelerin Dubai&apos;de doğru okulu bulmalarına, CAT4&apos;e hazırlanmalarına ve başvuru sürecini yönetmelerine yardımcı oluyor. Ücretsiz 20 dakikalık ön görüşme.
      </p>
    </div>
    <a href="https://www.edualist.com/dubai/" target="_blank" rel="noopener noreferrer" className="shrink-0 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors whitespace-nowrap">
      Ücretsiz görüşme →
    </a>
  </div>
)

export const TR_CONTENT: Record<string, React.ReactNode> = {

  'pisa-2025-global-education-crisis-what-parents-need-to-know': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Eylül 2026&apos;da OECD, PISA 2025 — Uluslararası Öğrenci Değerlendirme Programı — sonuçlarını açıkladı ve bu sonuçlar eğitim bakanlarını, okul yöneticilerini ve ebeveynleri derinden sarstı. Programın tarihinde ilk kez, OECD ülkeleri matematikten okuryazarlığa, fenden bilgi işlemsel problem çözmeye kadar tüm temel alanlarda aynı anda en düşük ortalama performanslarını kayıt altına aldı. 91 ülke ve ekonomiden 760.000&apos;den fazla öğrenci katıldı; bu rakam dünya genelinde 33 milyon 15 yaşındaki genci temsil ediyor.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu geçici bir düşüş değil. On yıldır birikmekte olan ve pandemi sonrasıyla gençlerin teknolojiyle ilişkisindeki yapısal değişimlerle derinleşen eğilimin ivmesini gösteriyor. OECD araştırmacıları sonuçları, yüzeysel ilgi ve eleştirисиz yapay zeka kullanımının temel becerileri aşındırmasına izin veren eğitim sistemleri için bir &ldquo;uyarı çağrısı&rdquo; olarak nitelendiriyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA Nedir ve Neden Önemlidir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA, OECD&apos;nin 2000 yılından bu yana her üç yılda bir uyguladığı Uluslararası Öğrenci Değerlendirme Programı&apos;dır. 15 yaşındaki öğrencileri — zorunlu eğitimin sonuna yaklaşan yaş grubu — matematik, okuma okuryazarlığı ve fen alanlarında test eder. 2025&apos;te 91 ülkeden 33 milyon öğrenciyi temsil eden veriler toplandı. Hiçbir başka eğitim çalışması bu ölçeğe ya da metodolojik titizliğe yaklaşamaz.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA önemlidir çünkü tek gerçek küresel ölçüttür. Ulusal sınavlar, bir çocuğun kendi ülkesinin sistemi içinde nasıl konumlandığını gösterir — yararlı, ancak sınırlı. PISA ise her öğrenciye aynı soruları aynı koşullarda sorar ve her skoru aynı uluslararası ölçeğe yerleştirir. Singapur 575 alırken Türkiye&apos;nin matematik ortalaması 463 olduğunda bu fark ölçülebilir ve gerçektir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Matematik Krizi: On Yılda 22 Puan Kaybı</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          OECD ortalama matematik puanları 2015 ile 2025 arasında 22 puan düştü. Araştırmacılar her 20 PISA puanının yaklaşık bir yıllık okul öğrenimine karşılık geldiğini hesaplıyor. Başka bir deyişle, ortalama 15 yaşındaki on yıl önceki yaşıtının gerisine düşmüş durumda — aynı yıl sayısını okulda geçirmesine karşın. Bu sistemik, ülkeler arası bir çöküştür.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Üst sıraları Doğu Asya egemenliğini koruyarak Singapur (575), Japonya (536) ve Güney Kore (524) oluşturuyor. Türkiye ise 463 puan alarak OECD ortalamasının (472) hafif altında kaldı. Bu, 2022&apos;ye kıyasla anlamlı bir değişim sayılmaz; ancak Singapur ile aradaki yaklaşık 112 puanlık fark beş yıldan fazla öğrenme avantajına karşılık geliyor.
        </p>
        <Callout color="amber">
          <strong>Yıllık öğrenim ölçütü:</strong> Her 20 PISA puanı yaklaşık bir yıllık okul öğrenimine denk gelir. OECD&apos;nin 2015&apos;ten bu yana matematikteki 22 puanlık düşüşü, bugünün ortalama çocuğunun 2015&apos;teki yaşıtından bir yılı aşkın matematik becerisinin gerisinde yetişkinliğe adım attığı anlamına gelir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Okuma Krizi: 28 Puan ve Yeni Bir Okuma Problemi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okuma düşüşü matematikten daha derin: OECD ortalaması 2015&apos;ten 2025&apos;e 28 puan geriledi; bu yaklaşık bir buçuk yıllık okul öğrenimine karşılık geliyor. Türkiye&apos;nin okuma puanı ise 479 olarak OECD ortalamasını (476) hafifçe geçti — nadir görülen olumlu bir işaret.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ancak ham rakam sorunun tamamını anlatmıyor. PISA 2025, gençlerin nasıl okuduğunda nitel bir dönüşüm de tespit etti. Hızlı ama hatalı okuyan — anlamaya değil hıza öncelik veren — öğrencilerin oranı 2018&apos;den 2025&apos;e neredeyse iki katına çıkarak OECD öğrencilerinin %9&apos;una ulaştı. Bunlar teknik okuma becerisini kazanmış ama anlamlı hiçbir şey okumayan çocuklar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA öğrencilere karşılaştıkları bilgiyi nasıl değerlendirdiklerini sorduğunda yalnızca %46&apos;sı hem kaynak güvenilirliğini kontrol ettiğini hem de iddiaları değerlendirirken bilimsel kanıtı tercih ettiğini bildirdi. Yapay zekanın ürettiği içeriklerle dolu bir bilgi ortamında bu, temel bir beceri açığıdır.
        </p>
        <Callout color="rose">
          <strong>OECD öğrencilerinin yalnızca %46&apos;sı</strong> kaynak güvenilirliğini kontrol ederek bilimsel kanıtı tercih ediyor. Yapay zekanın saniyeler içinde ikna edici ama tamamen asılsız metinler üretebildiği bir çağda bu, en yüksek riskli temel beceri açığıdır.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Türkiye&apos;nin PISA 2025 Sonuçları</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye için tablo karmaşık ama dikkat çekici noktalara sahip. Matematik puanı 463 ile OECD ortalamasının (472) altında. Okuma puanı 479 ile OECD ortalamasını (476) geçiyor. Fen alanında ise Türkiye, 2022 döngüsüne kıyasla iyileşme kaydeden dört ülkeden biri olarak öne çıkıyor — İngiltere, Slovakya ve Kosta Rika ile birlikte.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Ülke</th>
                <th className="text-left p-4 font-semibold text-gray-700">Matematik</th>
                <th className="text-left p-4 font-semibold text-gray-700">Okuma</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Singapur', '575', '543'],
                ['Japonya', '536', '516'],
                ['Güney Kore', '524', '–'],
                ['İngiltere', '495', '–'],
                ['OECD Ortalaması', '472', '476'],
                ['Fransa', '475', '479'],
                ['İspanya', '472', '488'],
                ['Türkiye', '463', '479'],
              ].map((row) => (
                <tr key={row[0]} className={`hover:bg-gray-50/50 ${row[0] === 'Türkiye' ? 'font-semibold bg-indigo-50/40' : ''}`}>
                  <td className="p-4 text-gray-900">{row[0]}</td>
                  <td className="p-4 text-gray-600">{row[1]}</td>
                  <td className="p-4 text-gray-600">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed">
          UAE&apos;deki Türk aileler için bu veriler özellikle anlamlıdır: çocuklar Türkiye&apos;nin ulusal müfredatından farklı, uluslararası standartlara göre değerlendirilen bir sistemde büyüyorlar. Ulusal ortalama, bireysel konumu anlatmaz.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sınıfta Yapay Zeka: İki Yönlü Keskin Bir Kılıç</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025, öğrenciler arasındaki yapay zeka kullanımını sistematik biçimde inceleyen ilk döngü oldu. OECD öğrencilerinin %46&apos;sı YZ sohbet robotlarını haftada bir ya da daha sık kullandığını bildiriyor. Veriler ise daha karmaşık bir tablo ortaya koyuyor.
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet><strong>Ödev için YZ kullanımı:</strong> Özetleme, taslak yazma veya araştırma gibi belirli okul görevleri için YZ kullanan öğrenciler, bu görevleri kendi başına yapan akranlarına kıyasla fen puanında yaklaşık 20 puan — yaklaşık bir yıllık okul öğrenimine denk — geride kalıyor.</Bullet>
          <Bullet><strong>Genel YZ kullanımı:</strong> Keşif ve açıklama amacıyla YZ kullanan öğrencilerde anlamlı bir negatif etki görülmüyor. Zarar bilişsel emeği devre dışı bırakan ikamede, kullanımın kendisinde değil.</Bullet>
          <Bullet><strong>YZ okuryazarlığı eğitimi:</strong> Okulda YZ okuryazarlığı eğitimi alan öğrenciler, benzer akranlarından biraz daha iyi performans gösteriyor — ancak bu eğitim orantısız biçimde üst sosyoekonomik kesime ulaşıyor.</Bullet>
          <Bullet><strong>Sınıf içi dikkat dağınıklığı:</strong> Öğrencilerin %28&apos;i, fen derslerinin büyük bölümünde ya da tamamında sınıf arkadaşlarının dijital cihazlarla dersi bölüp parçaladığını söylüyor.</Bullet>
        </ul>
        <Callout color="amber">
          <strong>YZ ödev tuzağı:</strong> PISA 2025, özetleme ve taslak yazma gibi belirli okul görevleri için YZ kullanmanın, aynı görevleri kendi başına yapan akranlara kıyasla tam bir yıllık öğrenim gerisinde kalmakla ilişkili olduğunu buldu. Kısayol verimli hissettiriyor; bilişsel bedeli ise test sonuçlarına yansıyana kadar görünmüyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuz Bu Dağılımda Nerede Duruyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA ulusal ortalamaları gösterir; bireysel çocukları değil. Ebeveyn olarak sizi ilgilendiren soru şu: çocuğunuz bu dağılımın neresinde? Ulusal ortalama bu konuda neredeyse hiçbir şey söylemez. Tipik bir OECD ülkesinde, en iyi ile en düşük performanslı öğrenciler arasındaki fark 200 PISA puanını aşıyor — tek bir yaş grubunda on yıldan fazla okul öğrenimine eşdeğer.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu fark, her kritik eğitim kararını etkiliyor: özel ders gerekli mi, hangi derste, ne yoğunlukta? Okul seçimi çocuğun gerçek düzeyine hitap ediyor mu? Üniversite hedefleri gerçekçi bir konumlandırmaya mı dayanıyor? Bireysel kıyaslama olmadan bu kararların tümü en önemli bilgi eksik alınıyor.
        </p>
        <Callout color="indigo">
          PISA ortalaması sistemleri anlatır. Eduentry çocuğunuzu anlatır.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ücretsiz Uluslararası Kıyaslama: Eduentry</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry, PISA&apos;nın veremediği bireysel düzey bilgiyi ebeveynlere sunmak için tasarlanmış uyarlamalı bir değerlendirme platformudur. PISA ve büyük uluslararası sınavların temelinde yatan psikometrik yöntem olan Madde Tepki Teorisi&apos;ni (IRT) kullanarak her çocuğu aynı uluslararası ölçeğe yerleştirir. Test gerçek zamanlı adapte olur, yanıtlara göre daha zor ya da daha kolay sorular sorar; böylece 6&apos;dan 20&apos;ye kadar tüm yetenek aralığında doğru kalibrasyon sağlar.
        </p>
        <ul className="space-y-3 mb-6">
          <Check><strong>Matematik</strong> — PISA matematik çerçevesiyle örtüşen sayısal muhakeme ve problem çözme</Check>
          <Check><strong>İngilizce okuryazarlığı</strong> — PISA okuma çerçevesiyle aynı değerlendirme yaklaşımı</Check>
          <Check><strong>Sözel muhakeme</strong> — dile uygulanan mantıksal düşünme, tüm dersler için güçlü akademik potansiyel göstergesi</Check>
          <Check><strong>Sözel olmayan muhakeme</strong> — dilden bağımsız soyut ve uzamsal muhakeme</Check>
          <Check><strong>Küresel yüzdelik sıralama</strong> — çocuğunuzu PISA&apos;yla aynı uluslararası ölçeğe yerleştirir</Check>
          <Check><strong>Ücretsiz · kayıt gerekmez</strong> — tam kıyaslama değerlendirmesi bir saatten kısa sürer</Check>
        </ul>
        <div className="mt-6 mb-2">
          <Link href="/tr/akademik-degerlendirme" className="inline-flex items-center gap-2 bg-[#4F46E5] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#4338CA] transition-colors">
            Ücretsiz Değerlendirmeyi Başlat
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sonuç: Uyarı Çağrısı, Umutsuzluk Değil</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025 sonuçları düşündürücü. Üç temel alanda eş zamanlı gerileme, &ldquo;acele okuma&rdquo;nın neredeyse iki katına çıkması, YZ performans açığı, gençlerin yanlış bilgiye karşı kırılganlığı — bu bulgular bir arada, temel becerileri gerçek baskı altındaki bir neslin tablosunu çiziyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ancak aynı veriler neyin işe yaradığını da gösteriyor. PISA 2025&apos;te en iyi performansı sergileyen ülkeler öğretmen-öğrenci ilişkisine, yüksek akademik beklentiye, evde ve okulda derin okumanın değer gördüğü bir kültüre ve becerileri atlayıp geçmek yerine geliştiren bir teknoloji yaklaşımına sahip eğitim sistemleriyle öne çıkıyor.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Ebeveyn olarak yapabileceğiniz en güçlü eylem, ulusal istatistiklerden çocuğunuzun bireysel konumuna geçmektir. PISA küresel hikâyeyi anlatır; sizin ihtiyacınız olan ise kendi bölümünüzü bilmek. Eduentry&apos;nin uyarlamalı değerlendirmesi bir saatten kısa sürer, tamamen ücretsizdir ve çocuğunuzu PISA&apos;nın kullandığı uluslararası ölçeğe yerleştirir. Çocuğunuzun nerede durduğunu öğrendikten sonra kaygıyla değil, kesinlikle hareket edebilirsiniz.
        </p>
      </section>
    </>
  ),

  'test-anxiety-in-children-strengths': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Sınav öncesi o geceyi bilirsiniz: çocuğunuz uyuyamaz, midesinin ağrıdığını söyler, &ldquo;her şeyden
        kalacağım&rdquo; diye ısrar eder — ya da ders çalışmaya oturur ve zihni bomboş kalır. Bir veli için en
        çaresiz hissettiren anlardan biridir ve her zamanki öğütler (&ldquo;daha çok çalış&rdquo;, &ldquo;sakin
        ol&rdquo;) genellikle işe yaramaz. İşe yarayan bakış açısı şudur: <strong>sınav kaygısı çalışarak değil,
        yönetilerek aşılır</strong> — ve en etkili araç çocuğunuzun zaten sahip olduğu karakter güçleridir.
      </p>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bu sınav kaygısı mı?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sınav öncesi biraz heyecan normaldir — hatta faydalıdır. Çocuğunuzun performansını veya kendini iyi
          hissetmesini sürekli engellemeye başladığında kaygıya dönüşür. Genellikle üç biçimde ortaya çıkar:
        </p>
        <ul className="space-y-2 mb-4">
          <Bullet><strong>Fiziksel:</strong> uyku sorunu, mide ağrısı veya baş ağrısı, kalp çarpıntısı, sınav öncesi mide bulantısı.</Bullet>
          <Bullet><strong>Davranışsal:</strong> erteleme, kaçınma (&ldquo;sonra yaparım&rdquo;) veya konuyu bildiği halde sınavda donma.</Bullet>
          <Bullet><strong>Duygusal:</strong> sinirlilik, ağlamaklı olma, &ldquo;yapamayacağım&rdquo; ya da &ldquo;herkes benden iyi&rdquo; gibi iç konuşmalar.</Bullet>
        </ul>
        <Callout>
          <strong>Kaygı mı, hazırlıksızlık mı?</strong> Bazı çocuklar iyi hazırlandıkları halde donar — bu kaygıdır
          ve çözüm baş etme stratejileridir. Bazıları ise aslında yeterince hazırlanmadığı için &ldquo;kaygılı&rdquo;
          hisseder; orada çözüm çalışma düzenidir. Hangisiyle karşı karşıya olduğunuzu bilmek önemlidir.
        </Callout>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Neden olur?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Stres altında beyin, kaynaklarını düşünen bölgelerden (prefrontal korteks) bir tehdit tepkisine yönlendirir.
          <strong> Çalışan bellek</strong> — çocuğun bilgiyi tutup işlemek için kullandığı zihinsel alan — özellikle
          kırılgandır; iyi çalışmış bir çocuğun bir gün önce bildiği soruda &ldquo;donması&rdquo;nın nedeni tam da
          budur. Kaçınma durumu kötüleştirir: rahatsızlıktan kaçmak için çalışmayı ertelemek kısa vadede rahatlatır
          ama bir sonraki sefer kaygıyı artırır. Amaç tüm heyecanı yok etmek değil — onu çocuğun hâlâ düşünebileceği
          bir düzeyde tutmaktır.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bakış açısı: sadece çalışmak değil, güçlü yönler</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuklar stresle tek bir evrensel yolla baş etmez — sahip oldukları güçlü yönler üzerinden baş eder.
          <em> Azim</em> yönü güçlü bir çocuk, kaygıyı <em>sosyal zeka</em> yönü güçlü bir çocuktan farklı aşar.
          Dolayısıyla genel bir &ldquo;sakin ol&rdquo; yerine en etkili yaklaşım, çocuğunuzun gerçekten sahip olduğu
          bir gücü belirleyip onu somut bir alışkanlıkla eşleştirmektir. İşte sınav kaygısına doğrudan uyan beş güç.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Fırtınayı dindiren 5 güçlü yön</h2>
        <div className="space-y-4">
          {[
            {
              name: 'Öz Denetim',
              does: 'Fiziksel paniği yönetir — hızlanan kalbi ve spiral düşünceleri.',
              tactic: 'Kısa bir sınav öncesi ritüel kurun: üç yavaş nefes (4’te al, 6’da ver), ardından tek bir topraklayıcı cümle ("Hazırlandım; tek tek, soru soru ilerleyeceğim"). Önceden çalışıldığında bir çapa hâline gelir.',
            },
            {
              name: 'Azim',
              does: 'Kaygıyı en çok büyüten şeyi — kaçınma ve ertelemeyi — kırar.',
              tactic: '15 dakikalık başlangıçlar kullanın: sadece 15 dakika çalışmaya söz verin. Zor olan başlamaktır; başlayınca çoğu çocuk devam eder. Küçük ve tekrar eden yaklaşım, tek bir korkutucu maratondan iyidir.',
            },
            {
              name: 'Cesaret',
              does: 'Çocuğun korkulan sınavdan kaçmak yerine onunla yüzleşmesini sağlar.',
              tactic: 'Korkuyu yüksek sesle adlandırın ("Her şeyi unutmaktan korkuyorum"), sonra evde süreli koşullarda düşük riskli bir deneme sınavıyla küçültün — maruz kalmak gerçeğini daha az korkutucu yapar.',
            },
            {
              name: 'Umut',
              does: 'Felaketleştiren düşünceyi çözer ("bundan kalırsam tüm geleceğim mahvolur").',
              tactic: 'Birlikte yeniden çerçeveleyin: "bir sınav geleceğini belirlemez." Belirli bir sınav kötü geçse bile hâlâ doğru kalan şeyleri çocuğunuza saydırın — tünel görüşüne sıkışmış anı genişletir.',
            },
            {
              name: 'Canlılık ve Sosyal Zeka',
              does: 'Enerjiyi (canlılık) geri kazandırır ve yalnızlaşmayı (sosyal zeka) önler — kaygının sessizce aşındırdığı iki şey.',
              tactic: 'Gece boyu çalışma yerine uykuyu, hareketi ve molaları koruyun; sizinle, bir arkadaşla veya öğretmenle konuşmayı teşvik edin. Yakında sakin bir yetişkinin olması — birlikte sakinleşme — çocuğun stresini gerçekten düşürür.',
            },
          ].map(({ name, does, tactic }) => (
            <div key={name} className="rounded-2xl border border-gray-100 bg-gray-50/60 p-5">
              <h3 className="font-bold text-gray-900 mb-1">{name}</h3>
              <p className="text-sm text-gray-600 mb-2">{does}</p>
              <p className="text-sm text-gray-700"><strong className="text-indigo-700">Evde deneyin:</strong> {tactic}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-700 leading-relaxed mt-4">
          Çocuğunuzun beşine birden sahip olması gerekmez. Gerçekten sahip olduğu bir-iki güce yaslanmak bile, sınav
          öncesi bir spirali yönetilebilir bir şeye dönüştürmeye genellikle yeter.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzun güçlü yönlerini nasıl bulursunuz?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İşin püf noktası: adını koymadığınız bir güce yaslanmak zordur. Birçok veli çocuğunun karakteri hakkında kaba
          bir fikre sahiptir ama net bir haritası yoktur — ve sınav stresi altında güçlü yönleri gözden kaçırmak kolaydır.
          Eduentry&rsquo;nin ücretsiz, VIA temelli{' '}
          <Link href="/tr/kisilik-degerlendirmesi" className="text-indigo-600 hover:underline font-medium">kişilik testi</Link>{' '}
          24 karakter gücünün tamamını yaklaşık beş dakikada belirler; böylece baskı en yüksekken çocuğunuzun hangi
          güçlere başvurabileceğini tam olarak bilirsiniz. Çocuğunuzun gerçekte <em>ne kadar</em> hazır olduğuna dair
          net bir tablo da kaygıyı azaltabilir — {' '}
          <Link href="/tr/akademik-degerlendirme" className="text-indigo-600 hover:underline font-medium">akademik değerlendirme</Link>{' '}
          nesnel bir okuma verir, böylece &ldquo;kalacağım&rdquo; kanıtla karşılanabilir.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ne zaman uzman desteği almalı?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yukarıdaki stratejiler günlük sınav heyecanını destekler. Profesyonel bakımın yerini <strong>tutmaz</strong>.
          Çocuğunuzun kaygısı şiddetliyse, haftalar veya dönemler boyunca sürüyorsa, uykuyu ya da iştahı bozuyorsa, okul
          reddine yol açıyorsa veya çocuğunuz umutsuzluk dile getiriyorsa bir hekime, okul rehber öğretmenine ya da çocuk
          psikoloğuna başvurun. Erkenden destek istemek başlı başına bir güçtür.
        </p>
      </section>
    </>
  ),

  'early-internship-child-development-career': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        2023'te OECD, üye ülkelerindeki gençlerin %40'ının mezuniyet aşamasında iş dünyasına hazırlıksız hissettiklerini ortaya koyan veriler yayımladı. Birleşik Krallık'ta 16–24 yaş arası gençlerde işsizlik oranı yaklaşık %13'e ulaşıyor — yetişkin oranının üç katından fazla. Bunlar rastlantısal istatistikler değil. Formal eğitimin ürettikleri ile iş piyasasının talep ettikleri arasındaki yapısal bir uçurumu yansıtıyorlar. Bu uçurumu kapatmanın en etkili tek müdahalesi profesyonel iş deneyimidir — ve araştırmalar, erken başlamanın önemli ölçüde daha iyi sonuçlar ürettiğini tartışmasız biçimde ortaya koyuyor.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu makale, erken staj deneyiminin üç boyuttaki davasını inceliyor: çocuk gelişimi ve bilişsel olgunluk, üniversite kabul sonuçları ve uzun vadeli kariyer ile kazanç avantajı. Her bölüm yayımlanmış araştırmalara, işveren anket verilerine ve gelişim bilimine dayanıyor. Sonuç, her üç alanda da tutarlı: 14–16 yaşında başlamanın birleşim faydaları, 17–18 yaşında başlamaktan önemli ölçüde büyüktür — ve üniversiteye kadar ilk profesyonel deneyimi ertelemek ölçülebilir maliyetler doğuruyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Nörobilim: Zamanlamanın Önemi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Prefrontal korteks — planlama, dürtü kontrolü, risk değerlendirmesi ve hedef yönelimli davranıştan sorumlu beyin bölgesi — yaklaşık 25 yaşına kadar gelişimini sürdürüyor. Bu, son yirmi yılda fMRI çalışmalarının tutarlı biçimde desteklediği gelişim nörobiliminin en sağlam bulgularından biri. Staj sorusu açısından önemli olan, bu gelişimin ergenlik döneminde nasıl işlediğidir: pasif değildir. Prefrontal korteks gelişimi kullanıma bağlıdır. Yürütücü işlevi yöneten sinirsel devreler, onları gerektiren bağlamlarda egzersiz yapılarak güçlenir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okul ortamları, tüm değerlerine rağmen sınırlı bir yürütücü işlev talebi yelpazesi sunuyor. Görevler tanımlıdır, zaman çizelgeleri yapılandırılmıştır ve hata sonuçları sınırlıdır. Profesyonel bir iş yeri kategorik olarak farklıdır: görevler çoğunlukla belirsizdir, öncelikler önceden haber vermeksizin değişir, son teslim tarihleri gerçek sonuçlar doğurur ve başarı, farklı iletişim tarzları, kıdem seviyeleri ve profesyonel beklentileri olan insanlarla ilişkileri yönetmeyi gerektirir. 14 veya 15 yaşındaki bir öğrenci için bu ortam tam anlamıyla doğru biçimde zorlayıcıdır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <em>Developmental Psychology</em>'de (2020) yayımlanan araştırma, lise yıllarında yapılandırılmış profesyonel ortamlarda yer alan ergenlerin, bu tür maruziyetten yoksun akranlarına kıyasla — planlama, çalışma belleği ve bilişsel esneklik dahil — ölçülebilir biçimde daha güçlü yürütücü işlev performansı sergilediğini ortaya koydu. Etki, profesyonel maruziyetin 14–16 yaşları arasında başladığı öğrencilerde en belirgin olup 18 yaşından sonra başlandığında zayıflıyordu.
        </p>
        <Callout>
          <strong className="text-indigo-900">Gelişim penceresi:</strong> Planlama, öz denetim ve hedef peşinde koşmayı yöneten bilişsel beceriler kümesi olan yürütücü işlev, ergenlik döneminde doruk gelişimsel esnekliğindedir. Profesyonel ortamlar bu becerileri yüksek riskli, gerçek dünya koşullarında gerektirdikleri için en etkili egzersizi sağlıyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">"Erken" Gerçekte Ne Anlama Geliyor — ve 14–16 Neden Optimal Penceredir</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Birleşik Krallık ortaöğretiminde işveren katılımı üzerine en büyük boylamsal araştırmaları yürüten Education and Employers kuruluşu, "anlamlı işveren temasını" çalışma ortamlarında profesyonellerle yapılandırılmış, görev bazlı etkileşimler olarak tanımlıyor. 20.000'den fazla genci kapsayan araştırmaları, 16 yaşından önce dört veya daha fazla bu tür karşılaşma yaşayan öğrencilerin 19 yaşında <strong>NEET (Eğitim, İstihdam veya Mesleki Eğitim Dışı) olma olasılığının bu tür deneyimi hiç olmayanlara göre beş kat daha düşük</strong> olduğunu ortaya koydu.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          14–16 penceresi birkaç örtüşen nedenden dolayı optimal olarak tanımlanıyor. Birincisi, ergenlerin gelecekteki benlik duygularını aktif olarak inşa ettiği Erikson'ın kimlik oluşumu aşamasıyla örtüşüyor. İkincisi, zaman tanıyor: 15 yaşında anlamlı bir yerleştirme tamamlayan bir öğrenci, üniversite başvurularından önce öğrendiklerini değerlendirmek için iki ila üç yıla sahip. Üçüncüsü, kontrast etkisi bu yaşta en güçlüdür — okul dünyası ile iş dünyası arasındaki uçurum 15 yaşında en büyüktür, bu da en büyük gelişimsel ivmelenmeyi üretiyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Duygusal ve Sosyal Olgunluk: Profesyonel Ortam bir Zorlayıcı Güç Olarak</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sosyal olgunluk — karmaşık kişilerarası ortamlarda yol bulma, profesyonel normları okuma, çatışmayı yapıcı biçimde yönetme ve farklı kıdem seviyelerindeki insanlarla iletişim kurma becerisi — okul mezunları ile iş yerine hazır yetişkinler arasında en tutarlı biçimde atıfta bulunulan boşluklardan biri olmaya devam ediyor. CIPD'nin 2023 <em>Early Careers</em> raporu, 500'den fazla İngiliz işverenini inceleyerek <strong>dayanıklılığın okul mezunları ve birinci sınıf üniversite öğrencilerindeki en az gelişmiş özellik olduğunu</strong> ortaya koydu.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bunlar kişilik özellikleri değil — becerilerdir ve beceriler eğitilebilir. Eğitim mekanizması, onları gerektiren ortamlardaki deneyimdir. Bir teknoloji şirketinde dört hafta geçiren — toplantılara katılan, e-posta yazan, kıdemli bir meslektaşa çalışma sunan, ilk yaklaşımının yanlış olduğu gerçeğiyle yüzleşen — 15 yaşındaki bir öğrenci, hiçbir sınıfın yeterince simüle edemeyeceği sosyal ve duygusal becerileri kullanıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <em>British Journal of Educational Psychology</em>'de (2019) yayımlanan araştırma, lise yıllarında yapılandırılmış iş yerleştirmeleri tamamlayan ergenlerin, bu deneyimden yoksun akranlarına kıyasla 18 yaşında çalışma hayatıyla ilgili anksiyete düzeylerinin önemli ölçüde düşük olduğunu buldu. Mekanizma maruziyettir: bilinmeyen orantısız biçimde korkutucudur ve profesyonel ortamlarla doğrudan deneyim, yetişkin çalışma dünyasını soyut ve tehdit edici olmaktan çıkarıp somut ve yönetilebilir kılıyor.
        </p>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Çocuğunuz hazır mı — rakamlarla görün</p>
          <p className="text-sm text-gray-600">14 yaş üstü öğrenciler için ücretsiz adaptif değerlendirme. Yetenek, alan bilgisi ve iş yeri becerileri — kişiselleştirilmiş rapor ile.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz başla
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Üniversite Kabulü: Rakamlar Ne Gösteriyor</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Profesyonel deneyim ile üniversite kabulü arasındaki bağlantı hem açık hem de ölçülebilir. Russell Group genelinde, rekabetçi programlar için kabul kılavuzları iş deneyimini tutarlı biçimde belirleyici bir faktör olarak — bir avantaj olarak değil — tanımlıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Oxford Üniversitesi'nin kılavuzu, başvuranların "sınıfın ötesinde dersle gerçek ilgilerini" göstermeleri gerektiğini, ilgili iş deneyiminin birincil mekanizmalardan biri olarak belirtildiğini ifade ediyor. Imperial College London'ın mühendislik kabul kılavuzu başvuranları açıkça "herhangi bir ilgili iş deneyimini veya yerleştirmeyi ve bunlardan ne öğrendiklerini" açıklamaya teşvik ediyor. Tıp fakülteleri için klinik veya bakımla ilgili iş deneyimi, rekabetçi tıp başvurularında neredeyse zorunlu sayılıyor.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Russell Group tıp fakülteleri</strong> — ilgili klinik veya bakım iş deneyimi, Tıp Fakülteleri Konseyi tarafından neredeyse zorunlu sayılıyor.</Check>
          <Check><strong>Oxford ve Cambridge</strong> — kabul kılavuzları, iş deneyimini birincil mekanizma olarak anarak sınıfın ötesindeki katılım kanıtına açıkça değer veriyor.</Check>
          <Check><strong>Bilgisayar bilimi ve mühendislik</strong> — üst düzey bölümler giderek daha fazla spesifik teknik profesyonel maruziyete atıfta bulunabilen adayları ön plana çıkarıyor.</Check>
          <Check><strong>İşletme ve finans</strong> — LSE, Warwick ve Bath'teki rekabetçi programlar için, önceki ticari deneyim başvuru aşamasında güçlü bir farklılaştırıcı.</Check>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">Kişisel beyan avantajı:</strong> "Her zaman hukuka ilgi duydum" diyen bir beyan, "Yerleştirmem sırasında [firma]'da şunu gözlemledim..." diyen bir beyandan yapısal olarak daha zayıf. Rekabetçi programlardaki kabul görevlileri, özlem ile kanıt arasındaki farkı tespit etmek üzere eğitiliyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İş Piyasası Avantajı: İşverenler Gerçekte Ne İstiyor</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Profesyonel deneyimin değerine ilişkin iş gücü piyasası verileri, istihdam araştırmalarındaki en tutarlılar arasında. National Association of Colleges and Employers (NACE), işverenlerin mezun işe alımındaki tercihlerini her yıl araştırıyor. 2023 raporlarında <strong>işverenlerin %83'ü yeni mezun adayları değerlendirirken staj deneyiminin "oldukça" veya "çok" önemli olduğunu</strong> belirtti — anketin tarihindeki en yüksek oran. Aynı veri, önceki staj deneyimine sahip adayların mezuniyetten önce iş teklifi alma oranının %70 daha yüksek olduğunu gösterdi (NACE, 2020).
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Birleşik Krallık'ta tablo tutarlı. Resmi İngiliz mezun kariyer kaynağı olan Prospects, 2022 işveren anketinde <strong>mezun işe alım yetkililerinin %73'ünün iş deneyimini, mülakat sürecinde adaylar arasında en önemli farklılaştırıcı faktör olarak değerlendirdiğini</strong> ortaya koydu — derece sınıfının ve mezun olunan üniversitenin önünde.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Belki de en önemlisi, erken profesyonel deneyim fırsata erişimi yöneten profesyonel ağları inşa ediyor. Sutton Trust, Birleşik Krallık'taki mezun işlerinin <strong>%33'ünün ağlar ve gayri resmi bağlantılar aracılığıyla doldurulduğunu</strong> tahmin ediyor. Üniversiteye başvurduğunda iki yapılandırılmış yerleştirme tamamlamış bir öğrenci, mevcut bir ağla giriyor. Bunu yapmayan akranları ise mezuniyette sıfırdan başlıyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Uzun Vadeli Kazanç Primi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Erken profesyonel deneyimin finansal boyutu doğrudandır. ABD'den NACE verileri, akademik kariyerleri boyunca staj tamamlayan mezunların staj deneyimi olmayanlara kıyasla başlangıç maaşında ortalama <strong>7.035 dolar daha fazla</strong> kazandığını gösteriyor. Bu yalnızca bir seçim etkisi değil — aynı analiz derece konusunu, GPA'yı ve kurum türünü kontrol etti.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          LinkedIn'in profesyonel trajektori verileri, staj programları tamamlayan profesyonellerin (lise dönemindekiler dahil) ilk beş yıllarında deneyimsiz girenlerden yaklaşık <strong>%20 daha hızlı terfi ettiğini</strong> gösteriyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Birleşim Etkisi: 15 Yaşının 17 Yaşını Geçmesinin Nedeni</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Erken başlamanın savunusu, nihayetinde birleşim savunusudur. Profesyonel deneyim üç şekilde eş zamanlı olarak birleşiyor: beceriler, ağlar ve anlatı.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          15 yaşında yapılandırılmış bir staj tamamlayan öğrenci, yeni profesyonel becerilerle okula dönüyor. Önümüzdeki 18 ay boyunca ilgi alanında daha amaçlı okuyor, daha alakalı çevrimiçi kurslar alıyor. Üniversiteye başvurduğunda, spesifik gözlemlere dayalı bir kişisel beyan yazıyor. Üniversiteye girdiğinde, mevcut bir ağ ve en az bir referansla kariyer sistemine giriyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          17 veya 18 yaşında ilk stajını tamamlayan bir öğrencinin, bu etkilerin hiçbirini birleştirmek için daha az zamanı var. Bu, geç başlayan stajı değersiz kılmıyor — erken başlananı önemli ölçüde daha değerli yapıyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Araştırmanın Özeti</h2>
        <ul className="space-y-4 mb-6">
          <Bullet>16 yaşından önce <strong>4+ işveren karşılaşması olan</strong> öğrenciler 19 yaşında NEET olma olasılığı beş kat daha düşük (Education and Employers, 2018).</Bullet>
          <Bullet>İşverenlerin <strong>%83'ü</strong> yeni mezunları işe alırken staj deneyimini önemli değerlendiriyor (NACE, 2023).</Bullet>
          <Bullet>İngiliz mezun işe alım yetkililerinin <strong>%73'ü</strong> iş deneyimini en önemli mülakat farklılaştırıcısı olarak belirtiyor (Prospects, 2022).</Bullet>
          <Bullet>Staj deneyimi olan öğrenciler mezuniyetten önce <strong>%70 daha yüksek oranda iş teklifi</strong> alıyor (NACE, 2020).</Bullet>
          <Bullet>Yapılandırılmış yerleştirmeler, eşleştirilmiş kontrol grubuna kıyasla ölçülebilir biçimde daha güçlü <strong>yürütücü işlev gelişimi</strong> üretiyor (<em>Developmental Psychology</em>, 2020).</Bullet>
          <Bullet>İngiliz mezun işlerinin <strong>%33'ü</strong> ağlar aracılığıyla dolduruluyor (Sutton Trust).</Bullet>
          <Bullet>18 yaşındaki çalışma hayatıyla ilgili anksiyete, yapılandırılmış iş yerleştirmeleri tamamlayan öğrencilerde önemli ölçüde düşük (<em>British Journal of Educational Psychology</em>, 2019).</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sonuç</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Gelişim bilimi, kabul verileri ve iş gücü piyasası araştırmalarındaki kanıtlar tek bir sonuçta birleşiyor: lise yıllarındaki profesyonel deneyim — özellikle 14–16 yaşları arasındaki — daha iyi bilişsel gelişim, daha güçlü üniversite başvuruları ve daha başarılı kariyer trajektörileri üretiyor. Faydalar mütevazı değil. Yürütücü işlev puanlarında, rekabetçi programlar için üniversite kabul oranlarında, mezuniyet öncesi iş teklifi oranlarında ve başlangıç maaşı verilerinde ölçülebilir.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Aileler için pratik soru, erken profesyonel deneyim arayıp aramayacağı değil — araştırma bunu çözüme kavuşturmuştur — deneyimin gerçek gelişim üretecek kadar yapılandırılmış, öğrencinin yeteneği ve ilgileriyle yeterince eşleştirilmiş ve zorlayıcı bir üniversite başvurusunu destekleyecek kadar açık biçimde belgelenip belgelenmediğidir.
        </p>
      </section>
    </>
  ),

  'high-school-internship-benefits-university': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Çoğu lise öğrencisi için "staj" kelimesi, kahve taşıma ve fotokopi çekme görüntülerini çağrıştırıyor. Büyüyen bir araştırma literatürüne dayanan gerçek ise çok daha önemli. 14–18 yaşları arasındaki yapılandırılmış bir iş deneyimi, kişilik, profesyonel hazırlık ve — kritik olarak — üniversite kabul sonuçlarında ölçülebilir değişiklikler üretiyor. Bu makale, boylamsal araştırmalara, işveren anketlerine ve üniversite kabul verilerine dayanarak her boyuttaki kanıtları inceliyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">14–18 Neden Kritik Penceredir</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Gelişim psikologları uzun süredir ergenliği yüksek kimlik oluşum dönemi olarak tanıyor. Erik Erikson'ın temel çalışması 12–18 yaşını, gençlerin benlik duygularını, değerlerini ve gelecek yönelimlerini aktif olarak inşa ettiği aşama olarak belirledi. Erikson üzerine inşa eden James Marcia, dört kimlik statüsü tanımladı: başarı, moratoryum, kapanma ve dağılma. Bu pencerede yetişkin iş dünyasıyla ilişki kuran ergenler "kimlik başarısına" ulaşma olasılığı önemli ölçüde daha yüksek: kim oldukları ve nereye gittikleri konusunda istikrarlı, kendi yönlendirmeli bir anlayış.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu alanda Birleşik Krallık'ın en büyük araştırmalarını yürüten Education and Employers kuruluşu, 16 yaşından önce dört veya daha fazla işveren karşılaşması olan gençlerin 19 yaşında <strong>NEET (Eğitim, İstihdam veya Mesleki Eğitim Dışı) olma olasılığının beş kat daha düşük</strong> olduğunu ortaya koydu.
        </p>
        <Callout>
          <strong className="text-indigo-900">Araştırma fikir birliği:</strong> Lise döneminde işveren katılımı, hem eğitimdeki sürekliliğin hem de erken kariyer başarısının en güçlü tek öngörücülerinden biri — pek çok okul içi müdahaleyi geride bırakıyor. Kaynak: Education and Employers, <em>Motivated to Achieve</em> (2018).
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Kişilik Gelişimi: Staj Gerçekte Neyi Değiştiriyor</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Erken iş deneyiminin kişilik üzerindeki etkisi soyut değil. Spesifik, ölçülebilir özellikler profesyonel maruziyete yanıt olarak değişiyor. Araştırmacılar değişimin en tutarlı olduğu dört alana işaret ediyor.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Öz Yeterlilik</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Albert Bandura'nın öz yeterlilik kavramı — görevleri yürütme ve hedeflere ulaşma yeteneğine inanç — akademik performansın, kariyer başarısının ve psikolojik refahın en güçlü öngörücülerinden biri. Lise stajları ergenlerde öz yeterliliği inşa etmenin en etkili mekanizmaları arasında yer alıyor; çünkü Bandura'nın "ustalık deneyimleri" olarak adlandırdığı şeyi sağlıyorlar: yabancı bir ortamda gerçek zorluklar, gerçek geri bildirim ve gerçek başarı.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <em>Journal of Vocational Behavior</em>'da (2021) yayımlanan bir araştırma, lise yıllarında yapılandırılmış iş yerleştirmeleri tamamlayan öğrencilerin, yerleştirmeden altı ay sonra bu tür deneyimi olmayan eşleştirilmiş bir kontrol grubuna kıyasla önemli ölçüde daha yüksek öz yeterlilik puanları bildirdiğini ortaya koydu.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Dayanıklılık ve Uyum Yeteneği</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okullar, tasarım gereği yapılandırılmış ve öngörülebilirdir. İş yeri değil. Bir stajyer belirsiz talimatlar, değişen öncelikler, profesyonel hiyerarşi ve işlerin beklendiği gibi gitmeme deneyimiyle karşılaşıyor. Bu üretken zorluk tam olarak dayanıklılığı inşa eden şey. CIPD'nin 2023 <em>Early Careers</em> raporu, dayanıklılığı işverenlerin okul mezunlarında ve birinci sınıf üniversite öğrencilerinde en sık eksik gördükleri özellik olarak belirledi. Erken iş deneyimi bunu geliştirmenin en doğrudan yolu.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Profesyonel İletişim</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Profesyonel bir e-posta yazmak, kıdemli bir meslektaşa soru sormak, bir çalışmayı sunmak veya toplantıda nasıl davranılacağını bilmek — bunlar yokluğu hissedilene kadar önemsiz görünen beceriler. 2022'de resmi İngiliz mezun kariyer kaynağı olan Prospects'in yaptığı araştırma <strong>mezun işe alım yetkililerinin %73'ünün iş deneyimini mülakat aşamasında adaylar arasındaki en önemli farklılaştırıcı olarak değerlendirdiğini</strong> ortaya koydu.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Kariyer Netliği</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Belki de lise stajının en az değer verilen faydası, sağladığı bilgidir. Bir teknoloji şirketinde dört hafta çalışan bir öğrenci — doğrudan deneyimden — bu ortamın kendisine enerji mi verdiğini yoksa enerji mi tükettiğini biliyor. Bu netlik, üniversite bölüm seçimi üzerinde doğrudan bir etkiye sahip. UCAS verileri tutarlı biçimde derece değiştiren veya birinci yılda çekilen öğrencilerin orantısız biçimde, seçtikleri alanda önceki profesyonel maruziyetten yoksun olanlar olduğunu gösteriyor.
        </p>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Kişisel beyanına somut kanıt ekle</p>
          <p className="text-sm text-gray-600">Doğrulanmış bir hazırlık skoru "yetkinim" iddiasını kanıta dönüştürür. Ücretsiz, 20 dakika, anında rapor.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Değerlendirmeyi başlat
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Üniversite Kabulü: Kanıtlar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lise iş deneyimi ile üniversite kabulü arasındaki bağlantı anekdot niteliğinde değil. Rekabetçi üniversitelerdeki kabul ekipleri, sınıfların ötesinde ne aradıklarını açıkça belirtiyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          UCAS kişisel beyanı, iş deneyiminin kabul kararlarını etkilediği birincil araçtır. Mesleki ve profesyonel derece programlarında çıta daha yüksek. Tıp, hukuk, mimarlık ve bilgisayar bilimi bölümleri, başvuru aşamasında ilgili iş deneyiminin yokluğunu önemli bir zayıflık olarak değerlendiriyor.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Russell Group üniversiteleri</strong> (Oxford, Cambridge, LSE, UCL, Imperial) rekabetçi programlar için kabul kılavuzlarında iş deneyimine açıkça atıfta bulunuyor.</Check>
          <Check><strong>Tıp ve hukuk</strong> programları, başvuru aşamasında ilgili yerleştirme deneyimini neredeyse zorunlu sayıyor.</Check>
          <Check><strong>İşletme ve teknoloji</strong> programları giderek daha fazla kişisel beyanında spesifik profesyonel maruziyete atıfta bulunabilen adayları kısa listeye alıyor.</Check>
          <Check><strong>İş deneyimi olan öğrenciler</strong>, özellikle Oxford, Cambridge ve tıp mülakatlarında kritik bir farklılaştırıcı olan mülakatlarda daha yüksek güven bildiriyor.</Check>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">Kabul notu:</strong> Yer başına 10'dan fazla başvuru alan programlarda, iş deneyimi ikincil bir filtre işlevi görüyor — akademik olarak eşit adaylar arasında ayrım yapmak için bir yol. Bu rekabet düzeyinde, gerçek profesyonel deneyim aktaramayan öğrenci yapısal bir dezavantajda.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Erken Deneyimin Uzun Vadeli Getirisi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lise stajlarının faydaları üniversite kapısında durmuyor. 2020 NACE araştırması, <strong>önceki staj deneyimine sahip öğrencilerin mezuniyetten önce iş teklifi alma oranının %70 daha yüksek</strong> olduğunu ortaya koydu. Bu etki birleşiyor: erken profesyonel maruziyetin ağlar, referanslar ve bir sicil oluşturduğunu, bunların bir öğrencinin üniversite süresince ve ilk profesyonel rollerine kadar takip ettiğini gösteriyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <em>British Journal of Educational Psychology</em>'de (2019) yayımlanan araştırma, yapılandırılmış iş yerleştirmeleri tamamlamış ergenlerin 18 yaşında çalışma hayatıyla ilgili anksiyete ve kararsızlık düzeylerinin bu deneyimden yoksun olanlara kıyasla önemli ölçüde düşük olduğunu buldu. Mekanizma aynı: yetişkin dünyasıyla doğrudan deneyim, bilinmeyenin verdiği korkuyu azaltıyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Araştırmanın Özeti</h2>
        <ul className="space-y-4 mb-6">
          <Bullet>16 yaşından önce dört veya daha fazla işveren karşılaşması olan öğrenciler <strong>19 yaşında NEET olma olasılığı 5 kat daha düşük</strong> (Education and Employers, 2018).</Bullet>
          <Bullet>İngiliz mezun işe alım yetkililerinin <strong>%73'ü</strong> iş deneyimini mülakatla aday değerlendirmesinde en önemli faktör olarak değerlendiriyor (Prospects, 2022).</Bullet>
          <Bullet>Staj deneyimi olan öğrencilerin <strong>mezuniyetten önce iş teklifi alma oranı %70 daha yüksek</strong> (NACE, 2020).</Bullet>
          <Bullet>Yapılandırılmış yerleştirmeler, eşleştirilmiş kontrol grubuna kıyasla yerleştirmeden altı ay sonra ölçülebilir biçimde daha yüksek <strong>öz yeterlilik puanları</strong> üretiyor (<em>Journal of Vocational Behavior</em>, 2021).</Bullet>
          <Bullet>18 yaşındaki çalışma hayatıyla ilgili anksiyete, lise yıllarında yapılandırılmış iş yerleştirmeleri tamamlayan öğrencilerde önemli ölçüde düşük (<em>British Journal of Educational Psychology</em>, 2019).</Bullet>
          <Bullet>Rekabetçi programlar için Russell Group kabul kılavuzları iş deneyimini belirleyici faktör olarak açıkça belirtiyor — bazı programlar onu neredeyse zorunlu sayıyor.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Başlamak: Erken Harekete Geçmenin Savunusu</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          14–18 penceresi sonsuz değil ve erken hareketin faydaları birleşiyor. 15 veya 16 yaşında yapılandırılmış bir staj tamamlayan öğrenci, onu değerlendirme, üzerine inşa etme ve potansiyel olarak farklı bir alanda ikinci bir yerleştirme üstlenme zamanına sahip — üniversiteye boş bir sayfa yerine profesyonel bir anlatıyla geliyor.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Araştırma tutarsız. Lise stajları daha iyi hazırlanmış üniversite başvuru sahibi, daha temelli ve dayanıklı genç yetişkinler ve iş piyasasında ölçülebilir bir avantaja sahip mezunlar üretiyor. Soru, erken profesyonel deneyimin önemli olup olmadığı değil — bunu kanıtlar ortaya koydu. Soru, öğrencinin ne zaman başladığı.
        </p>
      </section>
    </>
  ),

  'business-work-experience-high-school-uk': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Confederation of British Industry her yıl İngiliz işverenleri işe alırken ne aradıkları konusunda araştırıyor. Yanıt bir on yıl boyunca tutarlı oldu: iş deneyimi en önemli işe alım faktörü, işverenlerin %68'i tarafından belirtiliyor — derece sınıfının, üniversite markasının ve hatta A-level notlarının önünde. İş alanlarında özellikle önceki ticari maruziyet primine sahip. Yine de İngiliz lise öğrencilerinin üçte birinden azı UCAS başvurusu kapanmadan önce yapılandırılmış bir iş dünyası deneyimi tamamlıyor. Bu boşluk bir fırsattır — ancak yalnızca önce kapatan öğrenciler için.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu rehber, Birleşik Krallık'ta lise öğrencisi olarak iş dünyası deneyimi hakkında bilmeniz gereken her şeyi kapsıyor: gerçekte neleri kapsadığı, mevcut yerleştirme türleri, nasıl bulunup güvence altına alınacağı, başarılı biçimde nasıl gerçekleştirileceği ve doğrulanmış bir değerlendirme puanının her başvuruyu nasıl güçlendirdiği.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İş Dünyası Deneyimi Gerçekte Nedir</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          "İş dünyası deneyimi" geniş bir yerleştirme yelpazesini kapsıyor — yerel bir firmada okul tarafından düzenlenen bir haftalık şemadan FTSE 100 şirketinde altı haftalık yapılandırılmış bir Summer stajına kadar. Bir yerleştirmeyi gerçekten değerli kılan şey uzunluğu ya da marka adı değil, yapısıdır: gerçek sonuçları ve gerçek geri bildirimi olan, iyi bir performansın nasıl göründüğünü bilen profesyonellerden gerçek görevler veriyor mu?
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Pratikte bir iş yerleştirmesi şunlardan herhangi birini içerebilir: ekip toplantılarına katılıp not alma; pazar veya rakip araştırması yapıp bulguları sunma; bir finans ekibine raporlama veya mutabakat görevi konusunda destek olma; dahili iletişimler veya müşteriye yönelik içerik taslağı hazırlama; bir iş problemini analiz edip yöneticiye çözümler önerme; veya birden fazla fonksiyondaki profesyonelleri gölgeleyerek organizasyonun farklı bölümlerinin nasıl bağlandığını anlama. En değerli yerleştirmeler, birinci günde tanımlı bir brief ile karşılayan yerleştirmelerdir — gözlem davetiyesi değil, son teslim tarihli bir teslimat.
        </p>
        <Callout>
          <strong className="text-indigo-900">İyi bir yerleştirmeyi mükemmelinden ayıran:</strong> Mükemmel bir iş deneyimi sizi dolaştırılacak bir ziyaretçi olarak değil, teslim edecek bir katkıcı olarak muamele eder. Bir brief, son teslim tarihi ve gerçek profesyonellere soru sorma erişimi verilirse — bu ticari olgunluğu en hızlı inşa eden ortamdır.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ticari Farkındalık Boşluğu — ve Neden Önemlidir</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ticari farkındalık, işverenlerin kuruluşların nasıl çalıştığını anlama kapasitesi için kullandıkları terimdir: nasıl para kazandıkları, kimlerin müşteri olduğu, hangi baskılarla karşılaştıkları ve bireysel rollerin genel iş performansıyla nasıl bağlantılı olduğu. Okul mezunlarında ve birinci sınıf üniversite öğrencilerinde en az gelişmiş becerilerden biri olarak tutarlı biçimde değerlendiriliyor — ve ticari baskılar altında çalışmayan bir sınıfta geliştirilemez.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Graduate Management Admissions Council'ın 2023 işveren araştırması, iş işe alım yöneticilerinin %71'inin "iş temellerini anlama"yı aday aradıkları en önemli üç özellik arasında saydığını ortaya koydu — ancak son mezunların %40'tan azı işe alım noktasında bunu tatmin edici düzeyde gösteriyor. Bu boşluğu kapatan öğrenciler neredeyse evrensel biçimde ticari ortamlarda önceki iş deneyimine sahip olanlardır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İngiliz Öğrencileri için Mevcut İş Dünyası Deneyimi Türleri</h2>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Okul tarafından düzenlenen iş deneyimi haftaları</strong> — İngiliz ortaokulların çoğu, 10. Sınıf öğrencileri için bir veya iki haftalık iş deneyimi bloğu düzenliyor. Kalite, okulun işveren ilişkilerine bağlı olarak büyük farklılıklar gösteriyor. Okulunuz bunu sunuyorsa, bunu tavan olarak değil minimum olarak değerlendirin — 12. veya 13. Sınıfta daha yapılandırılmış bir yerleştirmeyle tamamlayın.
          </Bullet>
          <Bullet>
            <strong>Spring Insight programları</strong> — Büyük profesyonel hizmet firmaları (KPMG, Deloitte, PwC, EY, Goldman Sachs, Morgan Stanley) özellikle dezavantajlı kesimlerden 12. Sınıf öğrencileri için Spring Insight haftaları düzenliyor. Bu programlar rekabetçi, seçici ve son derece değerli — sıklıkla doğrudan 13. Sınıfta Summer staj tekliflerine yol açıyor.
          </Bullet>
          <Bullet>
            <strong>Sanal iş deneyimi</strong> — Springpod, Forage ve Bright Network gibi platformlar, büyük işverenler tarafından yürütülen yapılandırılmış sanal programlar sunuyor. Yüz yüze yerleştirmelerden daha az sürükleyici olmakla birlikte, son derece erişilebilir, ücretsiz ve giderek artan biçimde işverenler ve üniversite kabul ekipleri tarafından tanınıyor.
          </Bullet>
          <Bullet>
            <strong>Yerel işletmelere doğrudan başvurular</strong> — Bu yol az kullanılıyor ve genellikle 10–11. Sınıf öğrencileri için rekabetçi formal programlardan daha üretken. Yerel bir KOBİ'nin genel müdürüne iyi hazırlanmış, spesifik bir e-posta — kim olduğunuzu, ne öğrenmek istediğinizi ve ne katkıda bulunabileceğinizi açıklayan — şaşırtıcı derecede yüksek başarı oranına sahip.
          </Bullet>
          <Bullet>
            <strong>Aile ve ağ bağlantıları</strong> — Utanmadan kullanın. Ebeveynlerinizin kişileri, öğretmenlerinizin bağlantıları veya yerel topluluktan ulaşabileceğiniz her profesyonel meşru bir yerleştirme yoludur. Amaç deneyim ve ondan öğrendikleriniz, içeri nasıl girdiğiniz değil.
          </Bullet>
        </ul>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">İş dünyası alanında nerede durduğunu öğren</p>
          <p className="text-sm text-gray-600">Ticari farkındalık, sayısal akıl yürütme ve iş yeri becerileri — 34 soruluk ücretsiz değerlendirme ile ölçülür.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz başla
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yerleştirme Sırasında Nasıl İyi Performans Gösterilir</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bir iş yerleştirmesinden elde ettiklerinizin kalitesi, hemen hemen tamamen nasıl yaklaştığınıza bağlı. İyi performans gösteren — ve güçlü referanslar, değerli kişiler ve zorlayıcı kişisel beyan materyaliyle ayrılan — öğrenciler tutarlı biçimde dört şey yapıyor:
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Spesifik sorular hazırlayın.</strong> Her gün veya toplantıdan önce, sonunda anlamak istediğiniz üç şeyi yazın. İnsanlar zekice, spesifik sorular soran stajyerleri hatırlıyor — bilgi bekleyen pasif gözlemcileri değil.</Check>
          <Check><strong>Bir teslimat isteyin.</strong> İlk günü danışmanınıza başarılı bir haftanın onlara göre nasıl göründüğünü sorun. Tanımlanmış bir proje yoksa, bir tane önerin. Teslim edecek bir şeye sahip olmak sizi ziyaretçiden katkıcıya dönüştürür.</Check>
          <Check><strong>Geri bildirimi aktif olarak arayın.</strong> Her günün sonunda bir kişiye sorun: "Bugün farklı veya daha iyi yapabileceğim bir şey var mı?" Çoğu insan eleştirel geri bildirim sunmaz — onu talep etmeniz gerekiyor.</Check>
          <Check><strong>Giderken belgeleyin.</strong> Günlük bir kayıt tutun — her günün sonunda beş dakika. Ne gözlemlediniz? Sizi şaşırtanlar? Siz o ekibi yönseydiniz ne yapardınız? Bu materyal, üniversite kabul ekiplerini etkileyen spesifik, kanıta dayalı kişisel beyanın temelidir.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İş Dünyası Deneyimi Üniversite Başvurularını Nasıl Güçlendiriyor</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İşletme yönetimi, Birleşik Krallık'ın en popüler derece konusu — her yıl yaklaşık 85.000 öğrenci işletme veya yönetim programlarına başlıyor. Bu popülerlik, en saygın kurumların yerleşkeleri için yoğun bir rekabet yaratıyor. Bu ortamda kişisel beyanınızın kalitesi — özellikle kanıtının özgüllüğü — size açık en güçlü farklılaştırıcılardan biri.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kabul görevlileri "işe ilgi duyuyorum" iddia eden bir öğrenci ile "[Firma]'daki haftam boyunca pazarlama ekibinin segmentasyon stratejisinin müşteri demografisindeki değişimi yansıtmadığını fark ettim — bunu ekip toplantısında gündeme getirdim ve çeyreklik planlama oturumunda ekibin kullandığı bir sayfalık bir analiz oluşturmam istendi" diyebilen bir öğrenci arasındaki farkı tespit etmek üzere eğitildi. Bu iki ifade çok farklı ticari olgunluk düzeylerini anlatıyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Değerlendirmenin İş Yerleştirme Başarısındaki Rolü</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çoğu öğrencinin karşılaştığı pratik engel motivasyon değil — güvenilirlik. Bir işverene iş dünyası deneyimi yerleştirmesi için yaklaştığınızda, kanıtlanmış bir sicili olmayan, tanımadıkları birine zaman ve kaynak yatırmaları istiyorsunuz. Güçlü bir e-posta yardımcı olur. Okul referansları yardımcı olur. Ancak doğrulanmış bir değerlendirme puanı — standartlaştırılmış bir ölçeğe karşı ticari akıl yürütmenizi, sayısal okuryazarlığınızı ve durumsal yargınızı ölçen — işverenlere üzerinde hareket edecek somut bir şey veriyor.
        </p>
        <p className="text-gray-700 leading-relaxed">
          En rekabetçi iş dünyası iş deneyimi yerleştirmelerini güvence altına alan öğrenciler her zaman en yüksek tahmin notlarına sahip olmayanlar. Güvenilir biçimde katkıda bulunmaya hazır olduklarını kanıtlayan — ve bu kanıtı mevcut her yolda stratejik olarak kullanan — öğrenciler.
        </p>
      </section>
    </>
  ),

  'how-to-get-tech-internship-before-university': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Birleşik Krallık teknoloji sektörü 1,7 milyon kişiyi istihdam ediyor ve diğer tüm büyük sektörlerden daha hızlı büyüyor. Tech Nation'ın 2023 raporu, her teknik disiplinde — yazılım geliştirme, siber güvenlik, veri mühendisliği, UX tasarımı ve BT altyapısı — beceri eksikliklerini belirledi; İngiliz teknoloji işverenlerinin %72'si genç rolleri doldurmakta güçlük çektiklerini bildirdi. Bu, akranları düşünmeden başlamaya istekli herhangi bir lise öğrencisi için yapısal bir fırsattır. Bu rehber, o öğrenci içindir.
      </p>
      <p className="text-gray-700 leading-relaxed">
        7. Sınıftan beri kod yazıyor olsanız da hiç kod yazmamış ancak yazılım ve sistemlerin nasıl çalıştığına karşı gerçek bir merak duyuyor olsanız da — bu rehber, bir İngiliz öğrenci olarak üniversiteye başlamadan önce anlamlı bir teknoloji stajı veya iş deneyimi yerleştirmesi güvence altına almak için tam olarak ne gerektiğini kapsıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Üniversite Öncesi Teknoloji Stajının Farkı</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çoğu kariyer tavsiyesi öğrencilere üniversite sırasında staja odaklanmalarını söylüyor. Teknoloji alanında bu tavsiye giderek daha eski hale geliyor — ve onu takip etmek ölçülebilir bir maliyetle geliyor. Teknoloji iş gücü piyasası son on yılda önemli ölçüde dönüştü: okul profesyonel kimlik oluşturmak için artık doğrudan yeterli; üniversite öncesi profesyonel kimlik oluşturan öğrenciler mezuniyette yalnızca üniversite stajı yapan akranlarının üç yılda kapatamaşağı avantajlara sahip geliyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Üniversite öncesi teknoloji stajı eş zamanlı olarak üç şey başarıyor. Bilgisayar bilimi, matematik veya fizik okuduğunuz her şey için somut bir profesyonel bağlam sunuyor — soyut kavramları gerçekte kullandığınız uygulamalı araçlara dönüştürüyor. Dereceniz başlamadan önce profesyonel bir referans ve doğrulanabilir bir sicil sağlıyor. Ve bir teknoloji ortamının içeriden nasıl hissettirdiğini zaten bilen birinin güveniyle derece konunuzu ve kurumunuzu seçmenizi sağlıyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Gerçekte Neye İhtiyacınız Var — Düşündüğünüzden Az</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Teknolojiye meraklı öğrencilerin teknoloji stajı peşinde koşmamasının en yaygın nedeni, "yeterince teknik olmadıkları" inancıdır. Bu inanç neredeyse her zaman yanlış — ve girişim düzeyinde teknoloji rollerinin gerçekte neyi gerektirdiğine dair bir yanlış anlamayı yansıtıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Teknoloji geniş bir alan. Yazılım geliştirme bunun bir parçası — ve yazılım geliştirme bile, stajyer düzeyinde, var olan kodlama akıcılığından çok mantıksal düşünceyi ve öğrenme hızını ödüllendiriyor. Ancak teknoloji aynı zamanda UX ve ürün tasarımını, siber güvenliği, BT desteğini ve altyapısını, veri analizini, QA ve testini, teknik proje yönetimini ve iş analizini kapsıyor. Bu disiplinlerin birçoğu hiç kod gerektirmiyor.
        </p>
        <ul className="space-y-5 mb-6">
          <Check><strong>Hesaplamalı düşünce</strong> — Diziler, koşullar ve döngüler hakkında akıl yürütebiliyor musunuz? Bir işlemin mantığını izleyebiliyor ve bir değişkeni değiştirirseniz ne olacağını tahmin edebiliyor musunuz? Bu, teknoloji işverenlerinin stajyer düzeyinde gerçekte değerlendirdiği şey.</Check>
          <Check><strong>Entelektüel merak</strong> — Teknoloji hakkında okuyor musunuz? Yazılımın nasıl davrandığını fark ediyor ve kendinizi neden diye merak ederken buluyor musunuz? Bu özellik, teknoloji stajı başarısının önceki kodlama deneyiminden daha iyi bir göstergesi.</Check>
          <Check><strong>Ayrıntılara dikkat</strong> — Teknoloji çalışması başkalarının kaçırdıklarını yakalayan insanları ödüllendiriyor. Hata ayıklama, test, güvenlik analizi ve veri doğrulama hepsinin hassasiyet gerektiriyor.</Check>
          <Check><strong>İşbirlikçi iletişim</strong> — Modern teknoloji geliştirme bir takım sporudur. Ne yaptığınızı açıklama, doğru anda yardım isteme ve net güncellemeler verme becerisi stajyerden CTO'ya her düzeyde değer görüyor.</Check>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Deneyim paradoksu:</strong> İlk teknoloji stajının en yaygın engeli, yakalanmaz — organizasyonlar deneyim istiyor, ancak deneyim kazanmak için bir fırsat gerekiyor. Hesaplamalı düşünceyi, problem çözme yeteneğini ve alan bilgisini gösteren doğrulanmış bir değerlendirme puanı, henüz sahip olmadığınız deneyimin yokluğunu zaten sahip olduğunuz potansiyelin kanıtıyla değiştiriyor.
        </Callout>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Başvurmadan önce teknik hazırlığını doğrula</p>
          <p className="text-sm text-gray-600">Teknoloji alanında aptitude ve domain bilgisi değerlendirmesi — ücretsiz, anında rapor, CV'ne eklenebilir skor.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Teknoloji izini dene
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">İngiliz Öğrenci Olarak Teknoloji Stajı ve İş Deneyimi Nerede Bulunur</h2>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Büyük teknoloji şirketlerinin formal programları</strong> — Google, Microsoft, Amazon, IBM, Meta ve Apple hepsinin öğrenci erişim programları var. Birleşik Krallık'ta BT Group, Sky ve BBC'nin teknoloji bölümü okul çağında yapılandırılmış yerleştirmeler düzenliyor. Bu programlar rekabetçi, seçici ve yüksek kaliteli — belirsiz şanslarınız olsa bile başvurmaya değer, çünkü başvuru süreci değerli bir pratik.
          </Bullet>
          <Bullet>
            <strong>Profesyonel hizmet teknoloji bölümleri</strong> — KPMG, Deloitte, PwC, EY ve Accenture hepsinin 12. Sınıf öğrencileri için teknolojiye özel Spring Insight haftaları var. Bunlar firmanın ana programlarından daha az biliniyor ancak önemli ölçüde daha az rekabetçi ve kurumsal ölçekli teknoloji uygulamasına maruziyetle sunuluyor.
          </Bullet>
          <Bullet>
            <strong>İngiliz teknoloji start-up'ları ve scale-up'ları</strong> — Birleşik Krallık, Avrupa'nın en aktif teknoloji start-up ekosistemlerinden birine sahip; ağırlıklı olarak Londra'da ama Manchester, Bristol, Edinburgh ve Cambridge'de de önemli kümeler var. Start-up'lar büyük kuruluşlara göre genellikle motive okul çağındaki öğrencileri almaya daha istekli ve maruziyet genişliği genellikle daha büyük.
          </Bullet>
          <Bullet>
            <strong>Sanal programlar</strong> — Springpod, Forage ve benzeri platformlar gerçek işverenler tarafından yürütülen yapılandırılmış sanal teknoloji iş deneyimi programları sunuyor. Bunlar ücretsiz, Birleşik Krallık'ın her yerinden erişilebilir ve giderek artan biçimde başvurularda ve mülakatlarında girişimin kanıtı olarak referans gösteriliyor.
          </Bullet>
          <Bullet>
            <strong>Yerel teknoloji işletmelerine doğrudan başvurular</strong> — Yerel dijital ajanslar, yazılım geliştirme şirketleri, yönetilen hizmet sağlayıcılar ve SaaS şirketleri, profesyonelce ve doğrudan yaklaşıldığında genellikle okul öğrencilerini kabul ediyor. Doğrulanmış yetenek puanını başvurunuzda göstermeniz başarı oranını önemli ölçüde artırıyor.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Portföy Olmadan Güçlü Başvuru Nasıl Yazılır</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          En yaygın teknoloji stajı başvurusu hatası, sahip olmadığınızla başlamak: "Fazla deneyimim yok ama öğrenmek istiyorum." Bu çerçeveleme, tek bir olumlu nokta yapmadan güvenilirliğinize zarar veriyor. Güçlü bir teknoloji stajı başvurusu, sahip olduklarınızla başlar: nasıl düşündüğünüzün kanıtı, teknolojide spesifik olarak sizi neyin çektiği ve bu organizasyonun çalışmasının bu ilgiyle nasıl örtüştüğü.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Küçük kuruluşlara doğrudan yaklaşımlarda, kapak e-postanızın kalitesi her şeydir. İşe yarayan yapı: Kimsiniz ve hangi sınıftasınız (bir cümle); teknolojide spesifik olarak sizi neyin çektiği ("genel olarak teknoloji" değil — belirli bir alan: siber güvenlik, UX, veri, yazılım geliştirme); neden bu şirket veya ürünle ilgileniyorsunuz; ne katkıda bulunabilirsiniz; ve net bir istek — spesifik tarihler, spesifik süre. Özgeçmişinizi ve varsa değerlendirme raporunuzu ekleyin.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Başvuru kanıtı olarak değerlendirme:</strong> Bir Eduentry Teknoloji alanı hazırlık raporu, hesaplamalı düşüncenizin, mantıksal akıl yürütmenizin ve alan bilginizin üçüncü taraf doğrulamasını sağlıyor. Bunu bir kapak mektubuyla birlikte göndermek, GitHub portföyünün yokluğunu, teknoloji kuruluşlarının öğrenci düzeyinde gerçekten önem verdiği şey olan ölçülmüş, güvenilir yetenek kanıtıyla değiştiriyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Teknoloji Stajınızda Neler Yapmalısınız</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bir teknoloji yerleştirmesinden öğrendiklerinizin kalitesi büyük ölçüde sizin kontrolünüzde. Stajdan en çok yararlanan öğrenciler — güçlü referans, spesifik gözlemler dolu kişisel beyan ve sıradaki adımlar için daha net bir yönelimle ayrılanlar — yerleştirmeye pasif bir gözlem olarak değil, aktif bir araştırma olarak yaklaşanlar.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Birinci günde teknoloji yığınını sorun.</strong> Ekip hangi dilleri, araçları ve çerçeveleri kullanıyor? Neden alternatiflere göre bunları seçtiler? Yeniden başlıyor olsalardı ne farklı yaparlardı? Bu sorular profesyonel merakı işaret ediyor ve daha sonra atıfta bulunabileceğiniz somut, spesifik materyal sağlıyor.</Check>
          <Check><strong>Bir kod incelemesine, sprint planlama oturumuna veya olay incelemesine katılmayı isteyin.</strong> Bu toplantılar profesyonel teknolojistlerin gerçekte nasıl düşündüğünü ortaya koyuyor. Bu süreçlerin gözlemlenmesi, bir haftalık pasif gözlemden daha eğitici.</Check>
          <Check><strong>Gerçek teslimatı olan bir görev isteyin.</strong> Hata raporu, test senaryosu, bir parça dokümantasyon — tamamlayıp teslim edebileceğiniz herhangi bir şey. İade yerleştirmeleri veya yönlendirmeler teklif edilen stajyerler neredeyse her zaman teslim edenlerdir.</Check>
          <Check><strong>Sizi şaşırtanları belgeleyin.</strong> Bir teknoloji organizasyonunun nasıl olacağını beklediğiniz ile gerçekte ne olduğu arasındaki boşluk, gelecekteki kişisel beyan ve mülakatlarınızdaki en değerli içerik. Giderken yazın. "Yazılım geliştirmenin çoğunlukla kod yazmak olduğunu düşünüyordum. Ekibin zamanının yaklaşık %40'ını gereksinimleri tartışmak ve birbirlerinin çalışmalarını incelemek için toplantılarda geçirdiğini görünce şaşırdım." Spesifik, güvenilir bir gözlem — tam olarak kabul görevlilerinin ve gelecekteki işverenlerin duymak istediği şey.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Stajınızı Üniversite Başvurusu Avantajına Dönüştürmek</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Üniversite öncesi bir teknoloji stajı, özgeçmişte yalnızca bir satır değil — teknolojiye duyduğunuz ilginin gerçek ve gerçek dünya maruziyetine dayalı olduğunun kanıtı. Bu ayrım başvuru aşamasında son derece önemli. Rekabetçi Bilgisayar Bilimi, Mühendislik ve Teknoloji Yönetimi programları için kişisel beyanlar, bilgi işlemeyi sevdiğini söyleyen öğrencilerden yüzlerce başvuru alıyor. Öne çıkan başvurular, spesifik profesyonel karşılaşmaları anlatanlar: öğrencinin gerçekte ne gözlemlediği, onu neyin şaşırttığı, ne yaptığı ve bunun sonucunda neyi farklı anladığı.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Birleşik Krallık teknoloji sektörü nitelikli adayların hattının ayak uydurabileceğinden daha hızlı büyüyor. Bunu anlayan — ve üniversiteyi beklemek yerine lise yıllarında profesyonel kimlik oluşturmaya başlayan — öğrenciler, mezun iş gücü piyasasına geç başlayanların üç yılda kapatamayacağı avantajlarla geliyor. Başlamanın zamanı, hazır olduğunuzu düşünmeden öncedir.
        </p>
      </section>
    </>
  ),

  'how-does-your-child-compare-globally': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Çoğu ebeveyn, çocuğunun sınıfındaki yaklaşık yerini biliyor. Bazıları yıl grubu içindeki sıralamasını da biliyor. Neredeyse hiçbiri çocuğunun akademik yetenek açısından küresel dağılımdaki yerini bilmiyor — ve bu anlayış boşluğu, çocukların hak ettikleri fırsatları sessiz sedasız kaçırmasına yol açabiliyor.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu önemli; çünkü bir çocuğun geleceğini şekillendiren kurumlar — seçici okullar, üniversite kabul ofisleri, burs komiteleri ve giderek artan biçimde işverenler — çocukları sınıf arkadaşlarına göre değerlendirmiyor. Herkese göre değerlendiriyorlar. Küresel bağlamı anlamak kaygı yaratmak için değil; doğru bilgiyle karar vermek için gereklidir.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ulusal Notların Sorunu</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          GCSE Matematikte 7 notu mükemmel görünüyor — ve Birleşik Krallık bağlamında öyle. Ama bu notun Singapurlu, Finlandiyalı ya da Kanadalı bir 15 yaşlıya kıyasla ne ifade ettiğini söylemiyor. Ulusal notlar ulusal akranlarla kalibre edilir. Küresel karşılaştırma için tasarlanmamışlardır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu sorun, çocuklar uluslararası rekabeti olan fırsatlara talip olduğunda somutlaşıyor: yüksek sayıda yabancı başvurusu olan üniversite yerleşmeleri, küresel sıralamaya göre değerlendirilen burslar ya da düzinelerce ülkeden aynı anda işe alan çok uluslu şirketlerin mezun programları. Bu karar noktalarının hepsinde soru şu: "Bu öğrenci diğer İngiltere öğrencilerine kıyasla nasıl?" değil, "Bu öğrenci küresel havuza kıyasla nasıl?"
        </p>
        <Callout color="indigo">
          OECD&apos;nin PISA araştırması — 15 yaşındaki akademik performansın en büyük küresel karşılaştırması — en yüksek performans gösteren ülkelerin öğrencilerinin İngiltere&apos;deki akranlarını iki ila üç okul yılı kadar geride bıraktığını tutarlı biçimde gösteriyor. Matematikte ulusal ortalamasında olan bir öğrenci, PISA standartlarına göre yaklaşık 46. küresel yüzdelikte yer alıyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Küresel Kıyaslamalar Gerçekte Ne Gösteriyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Küresel konumu güvenilir biçimde ölçen birkaç uluslararası standartlaştırılmış çerçeve mevcuttur. Bunlar mükemmel şekilde karşılaştırılabilir değil — farklı şeyleri, farklı yaşlarda, farklı puanlama ölçekleriyle test ediyorlar — ama bir arada net bir tablo ortaya koyuyorlar.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>PISA (Uluslararası Öğrenci Değerlendirme Programı):</strong> 80&apos;den fazla ülkede 15 yaşındakileri Matematik, Okuma ve Fen alanlarında test eder. OECD ortalaması 472 (Matematik). Singapur 575 ile önde. İngiltere ortalaması yaklaşık 495–510. Her 30–40 PISA puanı yaklaşık bir okul yılını temsil eder. Bu fark gerçektir.
          </Bullet>
          <Bullet>
            <strong>TIMSS (Matematik ve Fen Eğilimlerinin Uluslararası Araştırması):</strong> 4. ve 8. sınıfları test eder. Uluslararası ortalama 500 olarak belirlenir. İngiltere genellikle 4. ve 8. sınıflarda Matematikte 520–540 aralığında puan alır — saygın bir sonuç; ancak Singapur (618), Güney Kore (600) ve Çin Tayvanı&apos;nın (594) oldukça gerisinde.
          </Bullet>
          <Bullet>
            <strong>IB Diploma Programı:</strong> 160&apos;tan fazla ülkede 16–19 yaş arası öğrenciler tarafından alınır. Dünya geneli ortalama puan 45 üzerinden yaklaşık 29–30&apos;dur. Önde gelen İngiltere üniversiteleri rekabetçi bölümler için 38–42 puan bekler. 40 üzeri puan öğrenciyi küresel olarak 90. yüzdeliğin rahatça üzerine taşır.
          </Bullet>
          <Bullet>
            <strong>Dijital SAT (ABD Üniversite Sınavları):</strong> Üniversite öncesi yetenek için giderek artan biçimde kullanılan bir küresel kıyaslama. Küresel başvurucuların en iyi %10&apos;unun medyan puanı 1600 üzerinden yaklaşık 1480&apos;dir.
          </Bullet>
          <Bullet>
            <strong>Bilişsel Değerlendirme (CAT4 / CogAT):</strong> İngiltere&apos;deki bağımsız okullar, uluslararası okullar ve seçici devlet okullarında yaygın olarak kullanılır. Standartlaştırılmış Yaş Puanları (SAS) ortalama 100, standart sapma 15 olacak şekilde belirlenir. 115 SAS yaklaşık 84. yüzdeliğe; 130 ise 98. yüzdeliğe karşılık gelir.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">"Ortalamanın Üzerinde" Olmak Pratikte Ne Anlama Gelir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ebeveynler çoğunlukla çocuklarının "iyi gidiyor" ya da "ortalamanın üzerinde" olduğu geri bildirimini alır. Bu neredeyse her zaman sınıf arkadaşlarına göre doğrudur. Daha kullanışlı soru şudur: Hangi popülasyonun ortalamasının üzerinde?
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Performans düzeyi</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">İngiltere okul notu eşdeğeri</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Küresel PISA yüzdeliği (yaklaşık)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-3 px-4 text-gray-700">Küresel ilk %5</td>
                <td className="py-3 px-4 text-gray-700">GCSE 8–9 / A-level A*</td>
                <td className="py-3 px-4 text-gray-700">95. yüzdelik ve üstü</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-700">Küresel ilk %10</td>
                <td className="py-3 px-4 text-gray-700">GCSE 7–8 / A-level A</td>
                <td className="py-3 px-4 text-gray-700">90. yüzdelik ve üstü</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-700">OECD ortalamasının üzerinde</td>
                <td className="py-3 px-4 text-gray-700">GCSE 5–6 / A-level B</td>
                <td className="py-3 px-4 text-gray-700">~55–65. yüzdelik</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-700">İngiltere ulusal ortalaması</td>
                <td className="py-3 px-4 text-gray-700">GCSE 4–5</td>
                <td className="py-3 px-4 text-gray-700">~46–52. yüzdelik</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed">
          Bunlar yaklaşımlardır — PISA, GCSE ve bilişsel değerlendirmeler örtüşen ancak özdeş olmayan kavramları ölçer. Ama tablo temel noktayı gösteriyor: İngiltere standartlarına göre güçlü performans gösteren bir çocuk, küresel ortanın az üzerinde yer alıyor olabilir. Seçici okulları, uluslararası bursları veya önde gelen üniversiteleri hedefleyen aileler için bu bağlam son derece önemlidir.
        </p>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Çocuğunuzu uluslararası standartla kıyaslayın</p>
          <p className="text-sm text-gray-600">Sınıf notu ulusal sıralamayı gösterir — global rekabet için bağımsız bir ölçüm gerekir. 6–17 yaş, ücretsiz.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Global konumunu öğren
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzun Gerçekte Rekabet Ettiği Ülkeler</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bir İngiliz öğrenci UCL&apos;de Tıp, LSE&apos;de Ekonomi ya da Imperial&apos;da Bilgisayar Bilimi okumak için başvurduğunda, esas olarak diğer İngiliz öğrencilerle rekabet etmiyor. Şunlardan gelen öğrencilerle rekabet ediyor:
        </p>
        <ul className="space-y-3 mb-6">
          <Check><strong>Singapur ve Hong Kong:</strong> Ortalama 15 yaşındaki öğrenci Matematikte küresel 75–80. yüzdelikte performans gösteriyor — İngiltere&apos;nin yalnızca en iyi %20–25&apos;inin ürettiği düzeyde.</Check>
          <Check><strong>Çin (katılımcı bölgeler):</strong> Başlıca şehir kohortları ortalama 590&apos;ın üzerinde PISA Matematik puanı alıyor — İngiltere ortalamasının neredeyse 100 puan üzerinde.</Check>
          <Check><strong>Güney Kore ve Japonya:</strong> Ulusal ortalamaları (535–545) İngiltere&apos;deki öğrencilerin yalnızca en iyi %20&apos;sinin seviyesine karşılık geliyor.</Check>
          <Check><strong>Hindistan ve Doğu Avrupa:</strong> PISA&apos;ya tam olarak katılmıyor; ancak özellikle STEM alanlarında İngiliz üniversitelerine çok sayıda yüksek başarılı aday gönderiyor.</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Bunların hiçbiri alarm sebebi değil. Ama bilinçli bir perspektif için sebep. İngiliz devlet okulunda yıl grubunun zirvesinde olan çocuk, küresel 60. yüzdelikte performans gösteriyor olabilir. Bu ayrımlar, hayat planlaması için önemlidir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ebeveynlerin Nadiren Gördüğü Gizli Başarı Açığı</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Uluslararası eğitim araştırmalarının en tutarlı bulgularından biri şu: daha az uyarıcı ortamlardaki yüksek yetenekli çocuklar sistematik olarak potansiyellerinin altında performans gösteriyor — ve ne çocuklar ne de aileleri bunun farkında. Buna bazen "görünmez tavan" etkisi deniyor: parlak bir çocuk, mevcut akran grubunun zirvesine yükseliyor ve daha fazla çabalamayı durduran olumlu geri bildirimler alıyor.
        </p>
        <Callout color="amber">
          Eğitim Politikası Enstitüsü&apos;nün 2022 çalışması, İngiltere&apos;nin en yetenekli %10&apos;luk öğrencisinin — KS2 değerlendirmelerinde en üst onda birde yer alanların — 11–16 yaş arasında diğer yüksek performanslı OECD ülkelerindeki eşdeğer yetenekli akranlarına kıyasla belirgin biçimde daha az akademik ilerleme kaydettiğini buldu. Açık en büyük Matematik&apos;te. Risk altındaki çocuklar düşük başarılılar değil — düşük zorluklu ortamlardaki yüksek başarılılar.
        </Callout>
        <p className="text-gray-700 leading-relaxed mt-4">
          Standartlaştırılmış küresel kıyaslama bu kalıbı erken tespit etmenin en etkili yollarından biridir. Ulusal testte İngiltere&apos;nin 80. yüzdeliğinde, ancak uluslararası normlarda 60. yüzdelikte puan alan bir çocuk tam olarak bu kalıbı gösteriyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bu Bilgiyle Ne Yapabilirsiniz?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Küresel konumu anlamak yalnızca harekete yol açtığında faydalıdır. Yapılacaklar kıyaslamanın ortaya koyduğuna göre değişir:
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Çocuğunuz küresel 85. yüzdeliğin üzerindeyse:</strong> Öncelik zorluk, düzeltme değil. Ek materyaller, ileri düzey problem çözme programları, konu olimpiyatları ve akademik zenginleştirme arayın. Bu çocukların daha zor problemlere, aynı şeyin fazlasına değil, ihtiyacı var.
          </Bullet>
          <Bullet>
            <strong>Çocuğunuz küresel 50–85. yüzdelik arasındaysa:</strong> Bu en büyük grup — ve odaklanmış, hedefli müdahalenin en büyük getiriyi ürettiği grup. Konuya özgü destek, zayıf alanlarda yapılandırılmış pratik ve daha zor materyale bilinçli maruz kalma, 12–18 aylık tutarlı çalışmayla bir çocuğu gerçekçi biçimde 65. yüzdelikten 80. yüzdelik üzerine taşıyabilir.
          </Bullet>
          <Bullet>
            <strong>Çocuğunuz küresel 50. yüzdeliğin altındaysa:</strong> Bu bir kriz değil — bir veri noktası. Bu konumdaki çoğu çocuk, yaşına ve öğrenme ortamına uygun biçimde performans gösteriyor. Asıl soru, yörüngesinin iyileşip iyileşmediğidir. Yılda 5–8 puan kazanan ve gelişen bir 45. yüzdelik çocuk, 18 yaşına gelene kadar küresel rekabetçiliğe ulaşacaktır.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Eduentry Çocuğunuzun Konumunu Anlamanıza Nasıl Yardımcı Olur?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okul karneleri notları söyler. Standartlaştırılmış değerlendirmeler o notların gerçek dağılımdaki yerini söyler. <Link href="https://eduentry.com" className="text-indigo-600 hover:underline font-medium">Eduentry</Link>, çocuklar ve öğrenciler için tam uluslararası kıyaslama bağlamıyla ücretsiz uyarlanabilir değerlendirmeler sunuyor; sonuçlar yalnızca İngiltere ile sınırlı kalmayıp PISA, IB ve CAT4 standartlarına da referans veriyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Değerlendirme sözel muhakeme, sayısal muhakeme ve sözel olmayan / uzamsal muhakemeyi kapsar — uluslararası bilişsel araştırmanın konular genelinde akademik potansiyelin en güçlü öngörücüleri olarak belirlediği üç alan. Bir okul sınavından farklı olarak, bir muhakeme değerlendirmesi altta yatan yeteneği test eder: çocuğun nasıl düşündüğünü, ne öğretildiğini değil.
        </p>
        <ul className="space-y-3 mb-6">
          <Check>Her muhakeme alanı için standartlaştırılmış puan (SAS eşdeğeri)</Check>
          <Check>İngiltere normlu bir kohortta yüzdelik sıra</Check>
          <Check>Uluslararası bağlam: puanın PISA performans bantları ve IB puan eşdeğerleriyle nasıl örtüştüğü</Check>
          <Check>Güçlü yönleri ve hedefli çabanın en büyük getiriyi nerede üreteceğini belirleyen yapay zeka tarafından yazılmış özet</Check>
          <Check>Seçici okul girişi, burs programları veya akademik zenginleştirme için hazırlık değerlendirmesi</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Çocuklarının gerçekte nerede durduğunu merak eden — sınıfa göre değil, dünyaya göre — ebeveynler için <Link href="https://eduentry.com" className="text-indigo-600 hover:underline font-medium">Eduentry</Link>&apos;nin değerlendirmesi şu an ücretsiz olarak mevcut en doğrudan yanıttır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Uluslararası Okul Seçimi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yurt dışına taşınan ya da yurt içinde uluslararası akreditasyonlu bir müfredat arayan aileler için çocuğunuzun küresel konumunu bilmek sadece denklemin yarısıdır. Diğer yarısı, onu doğru düzeyde zorlayacak okul ortamını bulmaktır. Küresel 80. yüzdelikte olan bir çocuğu 50. yüzdeliğe yönelik bir okula yerleştirirseniz o çocuk durağanlaşır; 60. yüzdelikte olan bir çocuğu aşırı seçici bir ortama koyarsanız gereksiz yere zorlanabilir. Eşleşme, hedef kadar önemlidir.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <Link href="https://edualist.com" className="text-indigo-600 hover:underline font-medium">Edualist</Link>, tam olarak bunda uzmanlaşmıştır: coğrafya ve ücretlerle değil, çocuğun akademik profili, öğrenme stili ve küresel kıyaslama verisiyle aileleri uluslararası okullara eşleştirmek. Uluslararası okul araştırması yapıyorsanız, danışmanları bu makalede ele alınan standartlaştırılmış kıyaslama verilerini çocuğunuzun gelişeceği — yalnızca hayatta kalmayacağı — okulları belirlemek için kullanıyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bu Konuşma İçin Doğru Çerçeve</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Küresel karşılaştırma, rekabet olarak çerçevelendiğinde kaygı verici hissettiriyor. Kalibrasyon olarak çerçevelendiğinde daha kullanışlı. "Çocuğum dünya genelinde nerede duruyor?" sorusu "Çocuğum yeterince iyi mi?" değil, "Gerçekçi olarak hangi fırsatlar mevcut ve bunlara erişmek ne gerektiriyor?" sorusudur.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Küresel 65. yüzdelikte olan bir çocuğun, doğru alanlara doğru zamanda doğru müdahaleler uygulanırsa iki yıl içinde 80. yüzdeliğe ulaşmak için net, ulaşılabilir bir yolu var. Halihazırda 90. yüzdelikte olan bir çocuk, varsayılan akademik desteğin öndeki pek çok çocuğa sunduğu düzeltme odaklı destekten değil, zorluk ve ivmeden yararlanır.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Her iki durumda da başlangıç noktası aynı: çocuğun gerçekte nerede durduğuna dair dürüst, standartlaştırılmış bir okuma. Her şey faydalı olan buradan çıkıyor.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/pisa-nedir-cocugunuz-nasil-hazirlanir', tag: 'Rehber', title: 'PISA Nedir? 2025 Sonuçları, Türkiye Sıralaması ve Hazırlık Rehberi' },
            { href: '/tr/blog/cocugunuzun-akademik-seviyesi-nasil-olculur', tag: 'Rehber', title: 'Çocuğunuzun Akademik Seviyesi Nasıl Ölçülür?' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'en-iyi-okul-hayat-okuludur': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Bir çocuğun geleceğini şekillendiren şeyin yalnızca sınıfta geçirdiği saatler olduğunu düşünürüz genellikle. Karne notları, sınav sonuçları, hangi okula gittiği... Oysa eğitim tarihine ve gelişim psikolojisine biraz daha yakından bakınca çok farklı bir tablo çıkıyor karşımıza: insanlığın en büyük ustaları, en yaratıcı girişimcileri, en dirençli liderleri, çoğunlukla sınıfın dışında, hayatın kendisinin verdiği derslerle yoğrulmuş.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Hayat Okulu Ne Demektir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          "Hayat okulu" derken kastettiğimiz, resmi eğitime karşı bir duruş değil. Okulun, özellikle temel okuryazarlık, matematiksel düşünme ve bilimsel akıl yürütme gibi konularda vazgeçilmez olduğunu biliyoruz. Ama okulun veremediği, veremeyeceği bazı dersler var: belirsizlikle baş etmek, bir müşteriyle göz göze gelip "hayır" duymak, saati geldiğinde işi teslim etmenin ağırlığını hissetmek, kazandığı ilk parayı elinde tutup onun ne kadar emekle geldiğini anlamak. Bunlar kitaplardan değil, deneyimden öğrenilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          İşte tam da bu yüzden, çocukluktan itibaren gerçek sorumluluklarla, gerçek sonuçları olan işlerle tanışan çocuklar, yalnızca akademik başarıyla sınırlı kalmayan çok boyutlu bir olgunluğa erişiyorlar.
        </p>
        <Callout>
          <strong className="text-indigo-900">Araştırma ne diyor?</strong> Minnesota Üniversitesi'nden sosyolog Jeylan Mortimer'ın onlarca yıl süren boylamsal çalışması, ergenlik döneminde ölçülü düzeyde (haftada 15–20 saati aşmayan) çalışma deneyiminin öz-yeterlilik duygusunu, zaman yönetimi becerilerini ve iş etiğini güçlendirdiğini ortaya koyuyor. Bu gençler yetişkinlikte daha istikrarlı kariyer yolları izliyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Neden Erken Yaşta İş Deneyimi Bu Kadar Değerli?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bir çocuğun İngilizce dersinde "sorumluluk" kelimesinin tanımını ezberlemesiyle, kendi parasıyla aldığı gazeteleri sabah beşte kalkıp komşulara dağıtması arasında uçurum var. Birincisi bilgi, ikincisi karakter inşa ediyor. Erken yaşta iş deneyiminin çocuk gelişimine kattığı başlıca unsurlar şunlar:
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Sonuç ve sorumluluk ilişkisini içselleştirme.</strong> Bir işi yapmadığınızda ya da geç yaptığınızda gerçek bir bedeli olduğunu erken yaşta öğrenmek, yetişkinlikte çok daha sağlıklı bir sorumluluk anlayışı geliştiriyor. Okulda bir ödevi geç teslim etmenin cezası bir not kaybıyken, iş hayatında bu bir müşteri kaybı, bir güven kaybı anlamına gelir.
          </Bullet>
          <Bullet>
            <strong>Parayı ve emeği ilişkilendirme.</strong> Kazandığı ilk parayı saatlerce çalışarak kazanan bir çocuk, parayla kurduğu ilişkiyi tamamen farklı temeller üzerine inşa ediyor. Bu, yalnızca tutumluluk değil; aynı zamanda başkalarının emeğine saygı, kaynakların sınırlı olduğunu anlama ve uzun vadeli düşünme becerisi kazandırıyor.
          </Bullet>
          <Bullet>
            <strong>Reddedilmeyle ve belirsizlikle baş etme.</strong> İş hayatı, okul hayatının aksine, adil bir sınav sistemi değildir. Bu deneyimleri erken yaşta, düşük riskli ortamlarda yaşayan çocuklar, yetişkinlikte bu tür zorluklarla çok daha dirençli biçimde yüzleşiyorlar.
          </Bullet>
          <Bullet>
            <strong>Sosyal zeka ve iletişim becerileri.</strong> İş ortamı, çocuğu kendi yaş grubunun dışına çıkarır ve gerçek dünyanın çeşitliliğiyle yüzleştirir. Farklı yaş ve sosyoekonomik gruplardan insanlarla ilişki kurmayı öğrenmek, sınıfta edinilemeyen bir beceridir.
          </Bullet>
          <Bullet>
            <strong>Öz-yeterlilik ve özgüven.</strong> Bir işi baştan sona kendi başına tamamlamış olmanın verdiği "ben bunu yapabilirim" duygusu, akademik başarıyla elde edilen özgüvenden farklı bir kökene sahiptir. Bu, hayatın her alanına yayılan, dayanıklı bir özgüven biçimidir.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Beyin Gelişimi ve Yürütücü İşlevler Açısından Bakış</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ergenlik dönemi, beynin özellikle planlama, dürtü kontrolü, öncelik belirleme ve gecikmeli tatmin gibi işlevlerden sorumlu prefrontal korteksinin yoğun biçimde olgunlaştığı bir dönem. Psikolog Walter Mischel'in ünlü "marshmallow deneyi", küçük yaşta gecikmeli tatmini başarabilen çocukların ileriki yaşamlarında akademik, sosyal ve mesleki alanlarda daha başarılı olduğunu göstermişti.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          İşte tam bu noktada iş deneyimi devreye giriyor: bir çocuk, kazandığı parayı hemen harcamak yerine biriktirmeyi, bir siparişi zamanında yetiştirmek için bugünkü keyfinden feragat etmeyi, bir müşteriyi bekletmemek için planlama yapmayı öğrendiğinde, aslında yürütücü işlevlerini gerçek bir laboratuvarda — gerçek bedelleri olan bir ortamda — egzersiz ediyor demektir.
        </p>
        <Callout>
          <strong className="text-indigo-900">Neden somutluk öğrenmeyi kalıcı kılar?</strong> Sınıf ortamında verilen ödevlerin sonuçları genellikle geri dönüştürülebilir ve düşük risklidir. Bir işte geç kalmanın ya da sözünü tutmamanın bedeli çok daha somuttur — ve bu somutluk, öğrenmeyi kalıcı kılar.
        </Callout>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">İş hayatına ilk adımı ücretsiz değerlendirmeyle at</p>
          <p className="text-sm text-gray-600">Hangi alan sana en uygun? Staj hazırlık raporun güçlü yanlarını ve gelişim alanlarını net biçimde gösterir.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz başla
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Gerçek Hayattan Örnekler</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          Tarihin ve iş dünyasının en tanınmış isimlerinden bazılarının çocukluk hikayelerine bakalım. Bu isimlerin ortak noktası, hepsinin çok erken yaşta gerçek iş deneyimiyle tanışmış olması.
        </p>

        <h3 className="text-xl font-bold text-gray-900 mb-3">Warren Buffett — Gazete Dağıtıcısından Yatırım Efsanesine</h3>
        <p className="text-gray-700 leading-relaxed mb-5">
          Warren Buffett daha altı yaşındayken dedesinin bakkalından aldığı Coca-Cola şişelerini komşularına satarak ilk ticari girişimini yapmıştı. On üç yaşına geldiğinde Washington Post gazetesi dağıtıyor, kazandığı parayı biriktiriyor ve küçük yatırımlar yapmaya başlıyordu. Bir arkadaşıyla birlikte kullanılmış bir bilardo makinesi alıp berber dükkanlarına yerleştirerek küçük bir işletme kurmuşlardı. Buffett'ın kendisi, bu erken deneyimlerin kendisine parayı, riski ve sabrı öğrettiğini defalarca ifade etmiştir.
        </p>

        <h3 className="text-xl font-bold text-gray-900 mb-3">Ingvar Kamprad — IKEA'nın Beş Yaşındaki Kurucusu</h3>
        <p className="text-gray-700 leading-relaxed mb-5">
          IKEA'nın kurucusu Ingvar Kamprad, İsveç'in kırsalında büyüdü ve girişimciliğe inanılmaz derecede erken yaşta başladı. Beş yaşında komşularına kibrit satmaya başlamış, ardından tohum, süs eşyası ve Noel süslemeleri satarak küçük bir ticaret ağı kurmuştu. On yedi yaşına geldiğinde babasından aldığı küçük bir hediye parasıyla IKEA'yı kurdu. Kamprad'ın hayatı boyunca sürdürdüğü tutumluluk, pazarlık gücü ve müşteri odaklılık, çocukluğunda kapı kapı dolaşarak öğrendiği derslerin doğrudan bir uzantısıydı.
        </p>

        <h3 className="text-xl font-bold text-gray-900 mb-3">Mark Cuban — On İki Yaşında Çöp Torbası Satan Girişimci</h3>
        <p className="text-gray-700 leading-relaxed mb-5">
          Milyarder girişimci Mark Cuban, on iki yaşındayken spor ayakkabı almak için babasından para istediğinde, babası ona "kendi paranı kazan" demişti. Cuban da komşu kapılarını çalarak çöp torbası satmaya başladı. Kendisi daha sonraki röportajlarında bu deneyimin "hiçbir MBA programının veremeyeceği" bir ders olduğunu söylemiştir.
        </p>

        <h3 className="text-xl font-bold text-gray-900 mb-3">Richard Branson — On Altı Yaşında Dergi Çıkaran Girişimci</h3>
        <p className="text-gray-700 leading-relaxed mb-5">
          Virgin Group'un kurucusu Richard Branson, disleksisi nedeniyle okulda zorlanan bir öğrenciydi. Ancak on altı yaşında okulu bırakıp "Student" adlı bir dergi çıkarmaya başladı; reklam satışından dağıtımına kadar her şeyi kendisi organize ediyordu. Branson'ın kendisi, akademik başarısızlığının aksine iş hayatında bulduğu bu erken özgüvenin hayatının geri kalanını nasıl şekillendirdiğini defalarca anlatmıştır.
        </p>

        <h3 className="text-xl font-bold text-gray-900 mb-3">Steve Jobs ve Bill Gates — Teknoloji Devlerinin Erken Çırağıklığı</h3>
        <p className="text-gray-700 leading-relaxed mb-5">
          Steve Jobs, on iki yaşında bir elektronik proje için parçaya ihtiyaç duyduğunda doğrudan Hewlett-Packard'ın kurucusu Bill Hewlett'i arayıp parça istemiş; bu cesareti karşısında hem parçayı almış hem de HP'de yaz stajı teklifi almıştı. Bill Gates ise on beş yaşında arkadaşı Paul Allen ile birlikte trafik verilerini analiz eden bir yazılım geliştirip yerel bir şirkete sattı; kısa süre sonra TRW şirketinde gerçek bir yazılım projesinde çalışmaya başladı.
        </p>

        <h3 className="text-xl font-bold text-gray-900 mb-3">Estée Lauder — Babasının Dükkanından Kozmetik İmparatorluğuna</h3>
        <p className="text-gray-700 leading-relaxed mb-5">
          Küçük yaşlardan itibaren dayısının cilt kremleri ürettiği küçük bir atölyede ve ailesinin işlettiği hırdavat dükkanında zaman geçiren Lauder, ürünün nasıl hazırlandığını, müşteriyle nasıl konuşulacağını ve bir ürünü nasıl hikayeleştirerek satacağını çok küçük yaşta öğrendi. Kozmetik pazarlamasındaki en büyük sezgilerinin kökeni, üniversite sıralarında değil, bu küçük aile atölyesinde atılmıştı.
        </p>

        <h3 className="text-xl font-bold text-gray-900 mb-3">Hamdi Ulukaya — Süt Çiftliğinden Chobani'ye</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye kökenli girişimci Hamdi Ulukaya, Erzincan'da bir hayvancılık ve peynircilik ailesinde büyüdü. Çocukluğundan itibaren ailesinin çiftliğinde hayvan bakımı, süt sağımı ve peynir üretimi gibi işlerde fiilen yer aldı. Yıllar sonra Amerika'ya taşındığında, çocukluğunda edindiği bu zanaat bilgisi ve emek disiplini, bugün dünyanın en büyük Yunan yoğurdu markalarından biri olan Chobani'yi kurmasının temelini oluşturdu. Ulukaya'nın kendisi, üretim hattındaki sezgisinin ve işçilerine kurduğu empatinin kökenini çocukluğunda çiftlikte geçirdiği yıllara bağlıyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Almanya'nın İkili Eğitim Sistemi (Ausbildung)</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bireysel hikayelerin ötesinde, bütün bir ülkenin eğitim felsefesi de bu tezi destekliyor. Almanya'da on beş–on altı yaşlarından itibaren gençlerin büyük bir kısmı, okulla iş yerini birleştiren "Ausbildung" adı verilen ikili mesleki eğitim sistemine katılıyor. Bu sistemde öğrenciler haftanın belirli günlerini bir şirkette, kalan günlerini ise meslek okulunda geçiriyor; hem teorik bilgiyi hem de gerçek iş deneyimini aynı anda ediniyorlar.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Almanya modeli:</strong> Almanya'nın düşük genç işsizlik oranlarının ve güçlü zanaat kültürünün arkasındaki en önemli etkenlerden biri olarak gösterilen bu sistem, "hayat okulu"nun kurumsallaşmış, devlet destekli bir versiyonudur.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sakıp Sabancı — Pamuk Tarlasından Holding'e</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türk iş dünyasının en köklü isimlerinden Sakıp Sabancı'nın çocukluğu da bu tezi doğrular nitelikte. Adana'da mütevazı bir ailenin çocuğu olarak büyüyen Sabancı, daha ilkokul yıllarından itibaren babasının yanında pamuk tarlalarında çalışmış, ailenin küçük ticaret işlerinde bizzat görev almıştı. Kendi anlattığına göre, sıcak günlerde tarlada geçirdiği saatler ona emeğin gerçek değerini, pazarlığın inceliklerini ve bir işi sonuna kadar götürmenin ne demek olduğunu öğretmişti.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yıllar sonra Türkiye'nin en büyük holdinglerinden birinin başına geçtiğinde, Sabancı sıkça bu çocukluk yıllarına gönderme yapar, başarısının temelini o günlere dayandırırdı.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Maria Montessori ve "Gerçek İş" Pedagojisi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Konuyu yalnızca girişimci hikayeleriyle sınırlamamak gerekir; eğitim biliminin kendisi de bu fikri destekler. İtalyan hekim ve eğitimci Maria Montessori, yüzyıl önce geliştirdiği pedagojik yaklaşımda çocukların soyut ödevlerden çok "gerçek iş" yoluyla öğrendiğini savunmuştu: bulaşık yıkamak, bitki dikmek, masa hazırlamak, gerçek araçlarla gerçek görevler üstlenmek.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Montessori'nin gözlemlerine göre, çocuklara oyuncak bir süpürge yerine gerçek, küçük boy bir süpürge verildiğinde çocuklar bu gerçekliği fark ediyor ve göreve çok daha fazla ciddiyetle yaklaşıyorlardı. Bu basit gözlem, aslında bu yazının tezinin özünü taşıyor: çocuklar, sahte değil gerçek sorumluluklarla karşılaştıklarında çok daha derin bir öğrenme ve gelişim süreci yaşıyorlar.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Osmanlı'da Ahilik ve Çıraklık Geleneği</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kendi kültürümüzde de bu fikrin köklü bir karşılığı var. Osmanlı döneminde Ahilik teşkilatı çerçevesinde işleyen çıraklık sistemi, gençleri çok erken yaşta bir ustanın yanına vererek hem meslek hem de ahlak eğitimi veriyordu. Çırak, yamak, kalfa, usta basamaklarından geçerken yalnızca bir zanaati öğrenmiyor; dürüstlük, sabır, emeğe saygı gibi değerleri de doğrudan iş ortamında, gerçek müşteri ilişkileri içinde içselleştiriyordu.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu sistem, yüzyıllar boyunca Anadolu esnaf kültürünün karakterini şekillendirmiş, "ustadan çırağa" aktarılan bir hayat okulu modeliydi.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bu, Çocukları Erken Yaşta Çalıştırmak mı Demek?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Burada çok önemli bir ayrım yapmak gerekiyor. Bu yazıda savunulan fikir, çocuk işçiliğini ya da çocukların istismar edilmesini asla meşrulaştırmıyor. Çocukların temel eğitim hakkından mahrum bırakılması, ağır ve tehlikeli işlerde çalıştırılması kesinlikle kabul edilemez ve uluslararası çocuk hakları sözleşmeleriyle güvence altına alınmıştır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Burada bahsedilen, tamamen farklı bir şey: ailenin, okulun ve toplumun gözetiminde, çocuğun yaşına uygun, güvenli, gönüllü ve öğretici sorumluluklarla erken tanışması. Warren Buffett'ın gazete dağıtması ile bir madende çalıştırılan bir çocuğun durumu arasında hiçbir ortak nokta yok.
        </p>
        <Callout>
          <strong className="text-indigo-900">Denge kritik:</strong> Aşırı yüklenmiş, çocuğun akademik hayatını gölgeleyen ya da baskıyla dayatılan bir çalışma düzeni tam tersi etki yaratabilir. Araştırmaların ortak vurgusu şu: fayda, işin varlığından değil, dozundan, gönüllülüğünden ve etrafındaki destekleyici yetişkin ilişkisinden geliyor. Çocuğun oyun oynama, dinlenme ve sosyalleşme hakkı asla feda edilmemeli.
        </Callout>
        <p className="text-gray-700 leading-relaxed mt-4">
          Altı yaşındaki bir çocuğa evde küçük sorumluluklar (bitkileri sulamak, küçük bir "dükkan" oyunuyla para saymayı öğrenmek) verilebilirken, on iki–on üç yaşındaki bir çocuk komşu çocuklarına bakıcılık yapabilir ya da aile işletmesinde basit bir görev üstlenebilir. On beş yaşından itibaren ise yasal çerçeveye uygun şekilde gerçek bir yarı zamanlı deneyim düşünülebilir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Okul ile Hayat Okulunun Sentezi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sonuç olarak, okulun yerini hiçbir şey tutamaz. Ama okulun tek başına yeterli olmadığı da bir gerçek. En başarılı, en dirençli, en yaratıcı insanların hayat hikayelerine baktığımızda, hepsinin bir noktada sınıfın dışına çıkıp gerçek dünyanın zorluklarıyla erken yaşta yüzleştiğini görüyoruz.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Buffett'ın gazete torbası, Kamprad'ın kibrit kutusu, Cuban'ın çöp torbaları, Branson'ın dergi sayfaları, Jobs'ın telefon rehberi, Gates'in kod satırları, Sabancı'nın pamuk tarlası... Bunların hepsi, aslında birer diploma niteliğinde. Sadece bu diplomaları veren okul, duvarları olmayan, sınıfı sokak, ders kitabı gerçek hayat olan bir okul: hayat okulu.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bir çocuğa verebileceğimiz en değerli hediyelerden biri belki de budur: ona güvenli, gözetimli ve yaşına uygun bir sorumluluk alanı açmak, orada denemesine, hata yapmasına, kazanmasına ve kaybetmesine izin vermek. Çünkü gerçek özgüven, "yapabileceğini söylemekle" değil, "gerçekten yapmış olmakla" inşa edilir. Ve bu inşa, çoğu zaman sınıfın dışında, hayatın kendi müfredatında gerçekleşir.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { href: '/tr/blog/lise-staji-nasil-bulunur', tag: 'Rehber', title: 'Lise Stajı Nasıl Bulunur? Adım Adım Rehber' },
            { href: '/tr/blog/erken-yas-staj-cocuk-gelisimi-kariyer', tag: 'Araştırma', title: 'Erken Yaşta Staj: Çocuk Gelişimi ve Kariyer Üzerindeki Etkisi' },
            { href: '/tr/blog/lise-staji-faydalari-universite', tag: 'Analiz', title: 'Lise Stajının Üniversite Başvurularına Faydaları' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'siber-guvenlik-staji-nasil-bulunur': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Siber güvenlik, dünyanın en hızlı büyüyen kariyer alanlarından biri. İngiltere&apos;de siber güvenlik uzmanlarına olan talep her yıl yaklaşık %13 artıyor ve nitelikli eleman açığı 10.000&apos;in üzerinde. Bu tablo, doğru hazırlığı yapan lise öğrencileri için olağanüstü bir fırsat penceresi anlamına geliyor. Peki bu alana ilk adım nasıl atılır?
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu rehber, siber güvenlik stajını hedefleyen İngiliz lise öğrencilerine yöneliktir. Kodlama bilmeden başvurulabilir mi, hangi firmalar öğrenci kabul ediyor, yerleştirmede ne beklenmeli ve bu deneyim üniversite başvurusunu nasıl güçlendirir — tüm bunları ele alıyoruz.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Siber Güvenlik Neden Bu Kadar Geniş Bir Alan?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Birçok öğrenci &quot;siber güvenlik&quot; dendiğinde gece yarısı bilgisayar başında kod yazan bir hacker figürü hayal ediyor. Gerçek çok daha renkli ve çeşitli. Siber güvenlik, farklı beceri setleri gerektiren onlarca uzmanlık alanını kapsıyor:
        </p>
        <ul className="space-y-2 mb-4">
          <Bullet><strong>SOC Analizi (Güvenlik Operasyon Merkezi)</strong> — Ağ trafiğini ve uyarıları izleme, anormallikleri tespit etme. Analitik düşünce gerektiriyor, mutlaka kodlama değil.</Bullet>
          <Bullet><strong>Tehdit İstihbaratı</strong> — Siber tehditleri araştırma, raporlama ve bağlam oluşturma. İyi araştırma ve yazma becerileri şart.</Bullet>
          <Bullet><strong>Uyumluluk ve Risk</strong> — Şirketlerin GDPR, ISO 27001 gibi düzenlemelere uygunluğunu değerlendirme. Hukuk ve süreç analizi ağır basıyor.</Bullet>
          <Bullet><strong>Güvenlik Farkındalığı Eğitimi</strong> — Çalışanlara kimlik avı, sosyal mühendislik konularında eğitim materyali hazırlama. İletişim odaklı.</Bullet>
          <Bullet><strong>Penetrasyon Testi (Pentest)</strong> — Sistemlerdeki zayıflıkları etik saldırılarla test etme. Daha teknik, ama giriş seviyesi için ekiple çalışmak yeterli.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lise düzeyi bir stajda genellikle ilk dört alanın birleşimine maruz kalırsınız. Bu da alanı, sadece &quot;kodlamacılar&quot; için değil, meraklı, dikkatli ve analitik düşünebilen herkes için erişilebilir kılıyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Başvurmadan Önce: Gerçekten Ne Bilmeniz Gerekiyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Deneyim paradoksu siber güvenlikte de geçerli: staj almak için deneyim, deneyim kazanmak için staj gerekiyor. Ama bu çemberi kırmak mümkün. Çoğu lise düzeyi işveren üç şey arıyor:
        </p>
        <Callout>
          <strong className="text-indigo-900">İşverenler ne arıyor:</strong> (1) Siber güvenliğe gerçek merak — &quot;neden bu alan?&quot; sorusuna spesifik bir cevap verebilmek. (2) Temel dijital okuryazarlık — ağların, e-postanın ve internet güvenliğinin nasıl çalıştığına dair genel bir fikir. (3) Profesyonel iletişim — toplantılarda not alabilmek, e-posta yazabilmek, soruları açıkça ifade edebilmek.
        </Callout>
        <p className="text-gray-700 leading-relaxed mb-4">
          Buna ek olarak, başvuru öncesi birkaç hafta yatırım yaparak öne çıkabilirsiniz:
        </p>
        <ul className="space-y-2 mb-4">
          <Bullet><strong>TryHackMe</strong> — Ücretsiz, tarayıcı tabanlı, başlangıç seviyesi siber güvenlik öğrenme platformu. &quot;Pre-Security&quot; yolunu tamamlamak 10–15 saat sürüyor ve başvuruda güvenilirlik inşa ediyor.</Bullet>
          <Bullet><strong>Google Cybersecurity Certificate</strong> — Coursera üzerinden denetlenebilir (ücretsiz). Sektörün temellerini sistematik biçimde öğretiyor.</Bullet>
          <Bullet><strong>CyberFirst</strong> — NCSC (İngiltere Ulusal Siber Güvenlik Merkezi) tarafından desteklenen, 13–17 yaş arası öğrencilere yönelik program. Hem bilgi hem de ağ sağlıyor.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Nerede Staj Bulunur: Dört Ana Kanal</h2>

        <h3 className="text-lg font-semibold text-gray-800 mb-3 mt-6">1. NCSC ve Hükümet Programları</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          NCSC&apos;nin <strong>CyberFirst</strong> programı, 14–17 yaş arası öğrencileri hedefliyor. Kurslar, burslar ve kariyer etkinliklerini kapsayan bu program, sektörle ilk bağlantıyı kurmak için en güvenilir yol. Ayrıca GCHQ ve ordu bağlantılı kurumlar zaman zaman genç yeteneklere açık gözlemleme programları duyuruyor — NCSC&apos;nin web sitesini ve sosyal medya hesaplarını takip etmek önemli.
        </p>

        <h3 className="text-lg font-semibold text-gray-800 mb-3 mt-6">2. Büyük Danışmanlık ve Teknoloji Firmaları</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          KPMG, Deloitte, PwC ve EY&apos;nin siber güvenlik bölümleri öğrencilere açık şemalar düzenliyor. BT Group, BAE Systems Applied Intelligence ve QinetiQ da lise öğrencisi kabul eden yapılandırılmış programlara sahip. Bu programlar genellikle Eylül–Kasım arasında bir sonraki yaz için duyuruluyor — erken takip şart.
        </p>

        <h3 className="text-lg font-semibold text-gray-800 mb-3 mt-6">3. Siber Güvenlik KOBİ ve Start-up&apos;ları</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          İngiltere&apos;nin siber güvenlik ekosistemi Cheltenham, Londra, Bristol ve Manchester&apos;da yoğunlaşmış yüzlerce küçük-orta ölçekli firmadan oluşuyor. Bu firmalar büyük şirketler kadar rekabetçi değil ve genellikle doğrudan başvurulara daha açık. LinkedIn&apos;de &quot;cybersecurity&quot; + şehriniz araması ve kısa, özgün bir e-posta ile teklif sunmak — neden bu firmayı seçtiğinizi, ne öğrenmek istediğinizi açıklayan — şaşırtıcı biçimde işe yarıyor.
        </p>

        <h3 className="text-lg font-semibold text-gray-800 mb-3 mt-6">4. CTF Etkinlikleri ve Topluluklar</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Capture the Flag (CTF) yarışmaları, hem öğrenmek hem de sektörle tanışmak için güçlü bir araç. Cyber Discovery (NCSC destekli, 13–18 yaş), PicoCTF ve CyberChef gibi platformlar başlangıç için uygun. CTF&apos;lerde başarılı olmak staj başvurularında somut bir referans noktası sağlıyor ve sektördeki profesyonellerle ağ kurma fırsatı doğuruyor.
        </p>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Siber güvenlik stajına hazırlığını test et</p>
          <p className="text-sm text-gray-600">Analitik akıl yürütme ve alan bilgisi değerlendirmesi — başvurmadan önce nerede durduğunu bil.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Teknoloji izini dene
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yerleştirmede Ne Beklenmeli?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lise düzeyi siber güvenlik yerleştirmelerinde karşılaşacağınız tipik görevler:
        </p>
        <ul className="space-y-2 mb-4">
          <Bullet>Güvenlik analistlerini gözlemleme ve soru sorma — en değerli öğrenme kaynağı bu.</Bullet>
          <Bullet>Log ve uyarı analizine düşük riskli düzeyde katılım: &quot;bu trafikte anormal bir şey var mı?&quot; sorusunu yanıtlamaya çalışmak.</Bullet>
          <Bullet>Kimlik avı e-postası örneklerini inceleme ve raporlama — dikkat gerektiren ama teknik bilgi şart olmayan bir görev.</Bullet>
          <Bullet>Güvenlik farkındalığı eğitim materyali veya sunum hazırlama.</Bullet>
          <Bullet>Bir güvenlik açığı veya yamanın araştırılıp belgelenmesi.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Gerçek üretim sistemlerine veya hassas verilere erişim verilmez — bu beklenti yerleştirme öncesinde açıkça netleştirilmeli. Ama gerçek analistlerin nasıl düşündüğünü, hangi araçları kullandığını ve günlük operasyonların nasıl yürüdüğünü birinci elden gözlemlemek, herhangi bir kursun verebileceğinden çok daha değerli.
        </p>
        <Callout>
          <strong className="text-indigo-900">Yerleştirmeden en çok kazananlar:</strong> İlk günden belirli bir öğrenme hedefi belirleyen, her gözlemledikleri için soru hazırlayan ve öğrendiklerini not eden öğrenciler. Pasif gözlemci olarak geçen bir haftadan aktif meraklı olarak geçen üç gün çok daha değerli.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Üniversite Başvurusundaki Etkisi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bilgisayar bilimi, siber güvenlik, yazılım mühendisliği ve veri bilimi programlarına başvurularda kişisel beyan kritik. Bu alanlarda başvuran adayların büyük çoğunluğu benzer akademik profillere sahip; ayrıştırıcı faktör spesifik deneyim ve yansıma.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Güvenlik operasyon merkezinde bir hafta geçirmiş, SOC analistinin nasıl çalıştığını gözlemlemiş ve kimlik avı saldırısı tespitinde nasıl karar verildiğini anlatan bir öğrenci, yalnızca &quot;siber güvenliğe ilgi duyuyorum&quot; yazan bir öğrenciden kategorik olarak daha güçlü. Imperial, UCL, Edinburgh ve Manchester gibi üniversitelerin bilgisayar bilimi bölümleri başvuru kılavuzlarında iş deneyimini açıkça öncelikli faktör olarak belirtiyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ayrıca üçüncü taraf bir değerlendirme puanı, deneyim paradoksunu kısmen çözüyor: kapı açılmadan önce analitik düşüncenizi ve alan bilginizi kanıtlamak için güvenilir bir referans noktası sağlıyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Başvuru Zaman Çizelgesi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Büyük firmaların yaz programları için başvurular genellikle Eylül–Kasım arasında açılıyor. Bu, çoğu öğrencinin düşündüğünden altı ay daha erken. Zaman çizelgesi kabaca şöyle:
        </p>
        <ul className="space-y-2 mb-4">
          <Bullet><strong>Eylül–Ekim:</strong> TryHackMe veya Cyber Discovery&apos;ye başlayın, CyberFirst programını araştırın, büyük firmaların başvuru açılışlarını takip edin.</Bullet>
          <Bullet><strong>Ekim–Kasım:</strong> Büyük firma programlarına başvurun. Aynı dönemde yerel KOBİ&apos;lere de özgün e-postalar gönderin.</Bullet>
          <Bullet><strong>Kasım–Şubat:</strong> Mülakat süreçleri ve değerlendirme merkezleri.</Bullet>
          <Bullet><strong>Nisan–Temmuz:</strong> Yaz yerleştirmeleri. Okul tatillerinde kısa gözlemleme programları için daha esnek tarihler mümkün.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Doğrudan KOBİ başvuruları için sabit bir sezon yok — yıl boyunca deneyebilirsiniz, ama Ocak–Şubat ve Mayıs–Haziran en verimli dönemler.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { href: '/tr/blog/universiteden-once-teknoloji-staji', tag: 'Rehber', title: 'Üniversiteden Önce Teknoloji Stajı Nasıl Bulunur?' },
            { href: '/tr/blog/lise-staji-nasil-bulunur', tag: 'Rehber', title: 'Lise Stajı Nasıl Bulunur? Adım Adım Rehber' },
            { href: '/tr/blog/dijital-pazarlama-staji-nasil-bulunur', tag: 'Rehber', title: 'Dijital Pazarlama Stajı Nasıl Bulunur?' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'a-level-programlari-nedir': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        İngiltere eğitim sistemine yeni tanışan Türk aileler için A Level terimi çoğunlukla gizemini korur. Türkiye'deki lise sisteminden temel olarak farklılaşan bu yapı, üniversite başvurusu açısından belirleyici bir aşamayı oluşturuyor. Bu rehberde A Level programlarının nasıl çalıştığını, ders seçiminin ne kadar kritik olduğunu ve öğrencinin kariyerine nasıl etki ettiğini açıklıyoruz.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">A Level Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          A Level (Advanced Level), İngiliz eğitim sisteminde 16–18 yaş aralığını kapsayan lise son evre niteliklerdir. Öğrenciler 10. Sınıf sonunda GCSE sınavlarını tamamladıktan sonra genellikle üç veya dört A Level dersi seçerek altıncı forma geçer. Bu iki yıllık süre (Year 12 ve Year 13) bütünüyle A Level müfredatına ayrılır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye'deki lise sisteminden temel fark şudur: İngiliz öğrenciler 12. Sınıftan itibaren yalnızca seçtikleri 3 konuya odaklanır. Diğer tüm dersler müfredattan düşer. Bu derinlik odağı, A Level'ı dünya genelinde en zorlayıcı lise son programlarından biri hâline getirir ve büyük üniversitelerin başvuranlardan beklediği hazırlık düzeyini karşılar.
        </p>
        <Callout>
          <strong className="text-indigo-900">Kıyaslama notu:</strong> Türkiye'deki Anadolu Lisesi öğrencileri 12. Sınıfta 10+ ders alırken, A Level öğrencileri aynı yaşta yalnızca 3 konuya odaklanır. Derinlik karşılığında genişlikten vazgeçilir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">A Level Derecelendirme Sistemi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          A Level notları A*'dan E'ye kadar uzanır: A*, A, B, C, D, E. U (Ungraded) sınav başarısızlığını gösterir. Oxford, Cambridge, Imperial ve UCL gibi üst düzey kurumlar genellikle en az A*AA veya AAA talep eder. Rekabetçi olmayan programlar için BBB veya BCC koşulları standart kabul edilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          İngiliz üniversite başvurusu UCAS sistemi üzerinden yürür. Öğrenciler Year 12'deyken üniversitelere başvurur; üniversiteler ise o anki akademik performansa ve öğretmen tahminlerine bakarak koşullu kabul (Conditional Offer) verir. Year 13 sonunda A Level sınavlarından alınan gerçek notlar koşulu karşılıyorsa kabul kesinleşir.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>A* notu</strong> — yalnızca en rekabetçi adaylara verilir; yaklaşık öğrencilerin %8'i A* alır.</Check>
          <Check><strong>AAA ve üzeri</strong> — Russell Group üniversitelerindeki çoğu rekabetçi programın minimum koşulu.</Check>
          <Check><strong>BBB</strong> — çoğu iyi üniversitede kabul için yeterli; uygulamalı ve sanat programlarında yaygın.</Check>
          <Check><strong>Koşullu kabul</strong> — başvuru sonrası verilen, sınav sonucuna bağlı teklif; İngiliz sisteminin özgün özelliği.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Hangi A Level Dersleri Seçilmeli?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ders seçimi, A Level'da alınan notlar kadar — bazen ondan daha fazla — önem taşır. Üniversite programlarının ön koşul gereksinimleri büyük farklılık gösterir ve yanlış ders kombinasyonu, öğrencinin hedef programına başvurusunu engelleyebilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Başlıca kariyer yolları için yaygın gereksinimler şöyle özetlenebilir:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Tıp:</strong> Biyoloji + Kimya zorunlu; üçüncü ders Matematik veya Fizik tercih edilir. Tıp fakülteleri çoğunlukla A*AA koşulu koyar.</Bullet>
          <Bullet><strong>Mühendislik:</strong> Matematik + Fizik zorunlu kombinasyondur. İleri Matematik (Further Maths) üst düzey mühendislik programlarında sıklıkla beklenir.</Bullet>
          <Bullet><strong>Bilgisayar Bilimi:</strong> Matematik zorunlu; Fizik veya Bilgisayar Bilimi dersi avantajlı. Bazı programlar Kimya da kabul eder.</Bullet>
          <Bullet><strong>Hukuk:</strong> Hukuk özel bir A Level dersi değildir. Tarih, İngilizce, Felsefe veya Sosyoloji gibi beşeri bilimler sıklıkla tercih edilir.</Bullet>
          <Bullet><strong>İşletme ve Ekonomi:</strong> Matematik güçlü bir tercih, Ekonomi ve İşletme dersleri A Level'da mevcuttur ancak ön koşul olarak zorunlu değildir.</Bullet>
        </ul>
        <Callout color="amber">
          <strong className="text-amber-900">Dikkat:</strong> Bazı A Level kombinasyonları "kolaylaştırıcı" (facilitating) olarak adlandırılır ve en geniş üniversite kapılarını açar: Matematik, Daha İleri Matematik, Fizik, Biyoloji, Kimya, Tarih, Coğrafya, İngilizce Edebiyat, Klasik Diller ve Modern Diller. Russell Group, bu derslere açıkça değer verdiğini belirtmektedir.
        </Callout>
      </section>

      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">A Level yıllarında staj avantajını yakala</p>
          <p className="text-sm text-gray-600">Akademik hazırlığa paralel iş yeri becerilerini ölç — kişisel beyanda gösterebileceğin doğrulanmış bir skor edin.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Değerlendirmeyi başlat
        </Link>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">A Level ve IB: Hangisi Daha İyi?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Uluslararası okullarda eğitim alan Türk aileler çoğunlukla bu soruyla yüzleşir. Her iki program da İngiltere ve dünya genelindeki üniversiteler tarafından kabul görmektedir; fark, odak noktasında ve yapıda yatmaktadır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>A Level</strong>, üç konuda derin uzmanlaşma sağlar. Matematiği veya bilimleri güçlü olan, hedef programını net biçimde belirlemiş öğrenciler için ciddi bir avantaj sunar. <strong>IB (Uluslararası Bakalorya)</strong> ise altı konuyu kapsar, Türkçe dahil ana dil eğitimini içerir ve bilgi teorisi, uzatılmış deneme gibi ek bileşenler içerir. Henüz kariyer tercihini netleştirmemiş, çok yönlü bir akademik profil isteyen öğrenciler için IB daha uygun olabilir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">A Level Yıllarında Staj ve İş Deneyimi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          A Level döneminin (16–18 yaş) önemli bir avantajı, büyük şirketlerin yapılandırılmış giriş programları için tam uygunluk yaşıdır. Barclays, KPMG, Google, Amazon ve benzeri şirketler bu yaş grubunu hedefleyen Spring Insight haftaları ve yaz iş deneyimi programları düzenler.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu yerleştirmeler iki açıdan kritik önem taşır. Birincisi, UCAS kişisel beyanını güçlendirir: A Level derslerini seçme nedenini gerçek mesleki gözlemlerle destekleyen bir adayın başvurusu, yalnızca "bu alana ilgi duyuyorum" yazan bir adayın başvurusundan yapısal olarak daha güçlüdür. İkincisi, konu seçimini doğrular: Finansa ilgi duyan bir öğrenci, A Level'da Ekonomi ve Matematik seçmeden önce bir yaz KPMG'de zaman geçirerek gerçekten bu alanı isteyip istemediğini anlayabilir.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Kişisel beyan avantajı:</strong> UCAS başvurusundaki kişisel beyan yalnızca 4.000 karakterden oluşur. Akademik hazırlığı somut iş deneyimiyle destekleyen öğrenciler bu sınırlı alanda daha etkili bir anlatı oluşturabilir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Türk Aileler İçin Pratik Notlar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İngiltere'deki veya Dubai, Singapur gibi İngiliz müfredatı uygulayan ülkelerdeki uluslararası okullarda okuyan Türk öğrenciler için A Level, İngiliz ve uluslararası üniversitelere açılan ana kapıdır. Türkiye'deki üniversitelere başvuru açısından ise YÖK denklik süreci devreye girer.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>YÖK, A Level diplomasını tanır; ancak denklik belgesi başvurusu gerektirir ve bazı programlar için ek değerlendirme yapılabilir.</Bullet>
          <Bullet>ÖSYM'nin Yabancı Uyruklu Öğrenci Sınavı (YÖS), A Level diplomasıyla Türk üniversitelerine başvurmak isteyen öğrenciler için alternatif bir yol sunar.</Bullet>
          <Bullet>Aile İngiltere'ye geri dönmeyi planlıyorsa, Türkiye'deki üniversite yerine İngiliz üniversitelerini hedeflemek A Level öğrencisi için çok daha doğrusal bir yoldur.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sonuç</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          A Level programları, İngiliz eğitim sisteminin kalbi ve dünya genelindeki seçici üniversitelere açılan ana kapıdır. Ders seçimi, üniversite hedefleriyle örtüşecek biçimde planlanmalı; akademik hazırlık mümkün olduğunca erken yaşta iş deneyimiyle desteklenmelidir. A Level döneminde alınan kararlar — hangi derslerin seçildiğinden hangi üniversitelere başvurulacağına kadar — uzun vadeli kariyer trajektörünü belirleyen kararlar arasında yer alır.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { href: '/tr/blog/pisa-nedir-cocugunuz-nasil-hazirlanir', tag: 'Rehber', title: 'PISA Nedir? 2025 Sonuçları, Türkiye Sıralaması ve Hazırlık Rehberi' },
            { href: '/tr/blog/cocugunuz-dunyada-nerede-duruyor', tag: 'Kıyaslama', title: 'Çocuğunuz Dünyada Nerede? PISA 2025 Uluslararası Kıyaslama' },
            { href: '/tr/blog/lise-staji-faydalari-universite', tag: 'Analiz', title: 'Lise Stajının Üniversite Başvurularına Faydaları' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'dubai-egitim-sistemi-rehberi': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Dubai her yıl on binlerce yeni expatriate aileyi ağırlar. Bu aileler için en kritik sorulardan biri genellikle aynıdır: Çocuğumu nereye okutacağım? BAE'nin eğitim sistemi, Türkiye'deki sistemden kökten farklılaşır. Bu rehberde Dubai'deki okul yapısını, müfredat seçeneklerini, maliyetleri ve Türk aileler için önemli pratik noktaları ele alıyoruz.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dubai'de Eğitim Sistemine Genel Bakış</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          BAE'de eğitim sistemi federal düzeyde Eğitim Bakanlığı (MoE) tarafından yönetilir. Dubai'de ise Bilgi ve İnsani Gelişim Kurumu (KHDA) özel okulları denetler, derecelendirir ve lisanslar. Devlet okulları teorik olarak mevcut olmakla birlikte büyük çoğunlukla BAE vatandaşlarına yöneliktir ve Arapça eğitim verir. Bu nedenle Dubai'deki expatriate aileler için tek pratik seçenek KHDA lisanslı özel uluslararası okullardır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dubai'de 200'den fazla KHDA lisanslı özel okul faaliyet göstermektedir. KHDA her yıl okulları dört kategoride değerlendirir: Olağanüstü (Outstanding), İyi (Good), Kabul Edilebilir (Acceptable) ve Yetersiz (Weak/Unsatisfactory). Bu derecelendirme, Türk aileler dahil tüm expatriate aileler için okul seçiminde kullanılabilecek en güvenilir kamuya açık kaynaktır.
        </p>
        <Callout>
          <strong className="text-indigo-900">Pratik not:</strong> KHDA'nın resmi web sitesi (khda.gov.ae), her okulun yıllık derecelendirme raporuna, öğrenci sayısına, müfredatına ve ücret aralığına erişim imkânı sunar. Okul ziyaretinden önce bu raporları incelemek değerli bir başlangıç noktasıdır.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Hangi Müfredatlar Mevcut?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dubai'deki uluslararası okullarda başlıca beş müfredat sistemi uygulanmaktadır:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>İngiliz Müfredatı (GCSE + A Level):</strong> Dubai'deki en yaygın müfredat. İngilizce eğitim, lise sonunda A Level veya IGCSE nitelikleri ve İngiliz ile uluslararası üniversitelere geniş erişim sunar.</Bullet>
          <Bullet><strong>Amerikan Müfredatı:</strong> ABD üniversiteleri hedefleniyor veya ileride ABD'ye taşınma planlanıyorsa tercih edilir. AP (Advanced Placement) dersleri ile güçlü bir lise diploması sunulur.</Bullet>
          <Bullet><strong>IB (Uluslararası Bakalorya):</strong> Küresel olarak geniş kabul gören, çok yönlü bir müfredat. Hem İngiliz hem de Amerikan üniversitelerine kapı açar. Türkçe dahil ana dil eğitimini destekler.</Bullet>
          <Bullet><strong>Hint Müfredatları (CBSE / ICSE):</strong> Hint topluluğuna yönelik okullarda uygulanır. Türk aileler için genellikle tercih edilmez.</Bullet>
          <Bullet><strong>Fransız ve diğer Avrupa müfredatları:</strong> Fransız Lisesi ve benzeri kurumlar, belirli ülkelerden expatriate ailelere yönelik çalışmaktadır.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türk aileler için en sık tercih edilen sistemler İngiliz müfredatı ve IB'dir. Her ikisi de Türkiye dahil dünya genelindeki üniversitelere kapı açmaktadır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dubai'de Okul Maliyetleri</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dubai'deki okul ücretleri yıldan yıla ve okuldan okula ciddi farklılık göstermektedir. KHDA, ücret artışlarını düzenlemekte olup en iyi derecelendirmeye sahip okullar en yüksek ücret artışı iznine sahiptir.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Düşük segment (15.000–35.000 AED/yıl):</strong> Genellikle Kabul Edilebilir veya İyi kategorisinde değerlendirilen okullar. Hint müfredatı veya küçük ölçekli İngiliz müfredatı okulları bu aralıkta yer alır.</Bullet>
          <Bullet><strong>Orta segment (35.000–80.000 AED/yıl):</strong> İyi veya Olağanüstü derecelendirmeli İngiliz ve IB okullarının büyük bölümü. Çoğu Türk ailenin değerlendireceği aralık budur.</Bullet>
          <Bullet><strong>Üst segment (80.000–120.000+ AED/yıl):</strong> Regiis, GEMS World Academy, Dubai College gibi prestijli kurumlar. Olağanüstü KHDA derecelendirmesi ve üniversite hazırlık sicili güçlüdür.</Bullet>
        </ul>
        <Callout color="amber">
          <strong className="text-amber-900">Ek maliyetler:</strong> Yıllık ücrete ek olarak kayıt ücreti (genellikle 1.000–5.000 AED), üniforma seti, ders kitapları, okul gezileri ve servis ücretlerini hesaba katmak gerekir. Gerçek yıllık eğitim maliyeti, liste ücretinin %15–25 üzerinde olabilir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Türkçe Eğitim ve Türk Kültürel Kimlik</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dubai'de resmi bir Türk devlet okulu bulunmamaktadır. Türkiye Milli Eğitim Bakanlığı'nın yurt dışı okulları ağı Dubai'yi kapsamamaktadır. Bu durum, Dubai'deki Türk aileler için çocuğun Türkçe eğitimini ve kültürel kimliğini koruma konusunu ayrı bir planlama gerektiren bir alana dönüştürür.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türk ailelerin bu konuda benimsediği yaygın yaklaşımlar şunlardır:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>IB okulu seçimi: IB müfredatı ana dil (Group 1) olarak Türkçeyi destekleyebilir; okulun Türkçe öğretmen kadrosu olup olmadığı kontrol edilmelidir.</Bullet>
          <Bullet>Özel Türkçe ders: Çocukların okul dışında haftada 2–3 saat Türkçe okuryazarlık ve dilbilgisi dersi alması yaygın bir pratiktir.</Bullet>
          <Bullet>Çevrimiçi Türkçe eğitim platformları ve Türkiye tabanlı uzaktan özel dersler giderek yaygınlaşmaktadır.</Bullet>
          <Bullet>Dubai Türk topluluğu etkinlikleri: Dubai'de aktif bir Türk iş insanları ve aile ağı bulunmaktadır; bu topluluk hem sosyal hem de eğitimsel destek sağlar.</Bullet>
        </ul>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Dubai'deki çocuğun global hazırlık seviyesini ölç</p>
          <p className="text-sm text-gray-600">Hangi müfredatta olursa olsun, uluslararası standartla kıyaslayan bağımsız bir değerlendirme — ücretsiz.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz değerlendir
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dubai'den Türkiye veya İngiltere'de Üniversite</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dubai'deki bir uluslararası okulu tamamlayan öğrencilerin üniversite seçenekleri geniştir; ancak diploma türü önemli ölçüde belirleyicidir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>İngiliz üniversiteleri için:</strong> A Level veya IB diploması ile UCAS sistemi üzerinden doğrudan başvuru yapılabilir. Dubai'deki iyi derecelendirmeli okul mezunları bu başvuru sürecinde Birleşik Krallık'taki okulların mezunlarıyla aynı değerlendirme standartlarına tabidir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Türk üniversiteleri için:</strong> YÖK yabancı diploma denkliği süreci gereklidir. A Level veya IB diploması yüksek üniversiteler için kabul görmektedir; ancak öğrencinin almak istediği programın ön koşullarını konu bazında doğrulaması ve YÖK denklik başvurusunu mezuniyet öncesinde planlaması önerilir.
        </p>
        <ul className="space-y-4 mb-6">
          <Check>İngiliz müfredatı veya IB, İngiltere ve küresel üniversitelere geniş erişim sağlar.</Check>
          <Check>YÖK denklik belgesi Türkiye'deki devlet ve vakıf üniversitelerine başvuruyu mümkün kılar.</Check>
          <Check>YÖS (Yabancı Uyruklu Öğrenci Sınavı) ek bir başvuru yolu sunar; özellikle tıp, hukuk ve mühendislik programlarına erişim için değerlidir.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dubai'de Okul Seçiminde Dikkat Edilmesi Gerekenler</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okul seçimi aile için en kritik kararlardan biridir ve sadece fiyat veya müfredatla sınırlı tutulmamalıdır. Türk ailelerin değerlendirmesi gereken başlıca kriterler:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>KHDA derecelendirmesi:</strong> Olağanüstü veya İyi dereceli okulları tercih edin; Kabul Edilebilir kategorisindeki okullarda akademik kalite değişkenlik gösterebilir.</Bullet>
          <Bullet><strong>Üniversite kabul sicili:</strong> Okulun son yıllarda mezunlarının hangi üniversitelere yerleştiğini araştırın; açık gün ziyaretlerinde bu veriyi isteyin.</Bullet>
          <Bullet><strong>Sınıf büyüklükleri:</strong> Dubai'deki bazı büyük okullarda sınıf başına 30+ öğrenci bulunabilir; bu durum bireysel ilgi açısından sınırlayıcı olabilir.</Bullet>
          <Bullet><strong>Toplu taşıma ve güvenlik:</strong> Dubai'de trafik ve sıcaklık göz önünde bulundurulduğunda okul servisinin güvenilirliği ve klima kapasitesi önemlidir.</Bullet>
          <Bullet><strong>Arapça dil gereksinimleri:</strong> BAE'deki birçok okul Arapçayı zorunlu ders olarak sunar. Bu, aile Dubai'de uzun vadeli kalmayı planlıyorsa avantaj; kısa vadeli ise dikkate alınması gereken ek bir yük olabilir.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sonuç</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dubai, eğitim açısından dünya genelinde en zengin seçenek yelpazesine sahip şehirler arasındadır. İngiliz müfredatı veya IB tercih eden Türk aileler için yüksek kaliteli ve küresel üniversitelere kapı açan okullara erişim mümkündür — ancak ücretler yüksektir ve doğru seçim için KHDA raporlarını, okul ziyaretlerini ve üniversite sicillerini dikkate almak gerekir. Çocuğun Türkçe eğitimini ve kültürel bağını korumak ise ailenin ayrıca plan yapması gereken bir konudur; IB okulları veya özel Türkçe eğitim bu ihtiyacı karşılayabilir.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/a-level-programlari-nedir', tag: 'Rehber', title: 'A Level Programları Nedir? Uluslararası Müfredat Rehberi' },
            { href: '/tr/blog/pisa-nedir-cocugunuz-nasil-hazirlanir', tag: 'Rehber', title: 'PISA Nedir? 2025 Sonuçları, Türkiye Sıralaması ve Hazırlık Rehberi' },
            { href: '/tr/blog/cocugunuz-dunyada-nerede-duruyor', tag: 'Kıyaslama', title: 'Çocuğunuz Dünyada Nerede? PISA 2025 Uluslararası Kıyaslama' },
            { href: '/tr/blog/cocugunuzun-akademik-seviyesi-nasil-olculur', tag: 'Rehber', title: 'Çocuğunuzun Akademik Seviyesi Nasıl Ölçülür?' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>

      {EdualistCtaTR}
    </>
  ),

  'how-to-differentiate-yourself-at-15': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        2019'da İngiltere'deki A Level girişlerinin %25,2'si A veya A* notu aldı. 2021'de bu oran %44,8'e ulaştı. 2023'te yaklaşık %27'ye geriledi ve o civarda istikrar kazandı — ancak en yüksek notların sinyal değerine verilen hasar kalıcı oldu. Tüm A Level girişlerinin dörtte birinden fazlası en yüksek notları alırken ve en rekabetçi üniversite bölümleri mevcut yer başına 10 ila 20 başvuru alırken akademik sonuçlar tek başına seçim yapamaz. Giriş kapısı haline geldiler, kabul nedeni değil.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu makale notların ötesinde neler olduğunu ve neden 17 değil 15 yaşında bunu anlayan öğrencilerin UCAS başvurusuna emsallerinin kısa sürede telafi edemeyeceği bir profille ulaştıklarını ele alıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Not Enflasyonu Sorunu: Rakamlar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Pandemi yıllarındaki not enflasyonu aşırıydı, ancak temel eğilim 2020 öncesinde zaten görünürdü. 2010 ile 2019 arasında A Level girişlerinde A veya üzeri alan öğrencilerin oranı %22,6'dan %25,5'e yükseldi. Pandemi sonrası yeniden kalibrasyon puanları 2019 taban çizgisine yaklaştırdı — ancak üniversite yeri rekabeti aynı oranda kalibre olmadı.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Oxford, 2024'te 3.286 lisans yeri için 24.598 başvuru aldı</strong> — tüm bölümlerde yer başına yaklaşık 7,5 başvuru. En rekabetçi bölümlerde (Tıp, PPE, Hukuk) oran 10:1'i aşıyor. Bu havuzdaki her başvurucu mükemmel notlara sahip. Teklif alan %13'ü ayırt eden notlar değil.
          </Bullet>
          <Bullet>
            <strong>Russell Group genelinde 2024 döngüsünde yaklaşık 100.000 yer için yaklaşık 750.000 başvuru alındı</strong> (UCAS verileri). Ortalama 7,5 başvurucu/yer — en rekabetçi bölümler çok daha yüksek. Bu 750.000 başvurucunun büyük çoğunluğu not eşiklerini karşıladı veya karşılaması beklendi. Farklılaştırıcı akademik sonuçlar değildi.
          </Bullet>
          <Bullet>
            <strong>Rekabetçi bölümlerde not tabanı yükseldi.</strong> On yıl önce AAB, Russell Group'taki birçok işletme ve iktisat programı için rekabetçi bir teklifti. Bugün AAA–A*AA standart, bazı programlar bunun üstüne bölüme özgü gereksinimler ekliyor. Notların iletebileceği tavan daraldı — kabul edilen neredeyse herkesin bunları var, reddedilen neredeyse herkesin de.
          </Bullet>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Seçim sorunu:</strong> Rekabetçi üniversitelerdeki kabul ekipleri iyi notlu öğrenci aramıyor — zaten çok fazlası var. İyi notları olan <em>ve</em> başka bir şeyi olan öğrencileri arıyorlar. O "başka şey" bu makalenin konusu.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">15 Yaş Neden Farklılaşma Penceresidir</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çoğu öğrenci farklılaşmayı Yıl 12 veya 13'te düşünmeye başlar — UCAS başvuruları yaklaştığında ve "biraz iş deneyimi edinin" tavsiyesi acilleştiğinde. O noktada seçenekler kısıtlıdır: iki haftalık bir yaz yerleştirmesi, sanal bir program ya da öğrencinin hiç çalışmadığı bir alanla teorik ilgiyi anlatan bir kişisel beyan.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          15 yaşında başlayan öğrencilerin farklı bir sorunu var: çok fazla seçenek ve çok fazla zaman. Bu aslında bir sorun değil — neredeyse kimsenin kullanmadığı bir avantaj.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Araştırma bu konuda spesifik. İngiltere'de okul çağı işveren katılımı üzerine en kapsamlı boylamsal çalışmaları yürüten Education and Employers, <strong>16 yaşından önce dört veya daha fazla anlamlı işveren temasına sahip olan öğrencilerin 19 yaşında NEET (Eğitim, İstihdam veya Mesleki Eğitim Dışı) olma olasılığının bu tür deneyimi olmayan akranlarına göre beş kat daha düşük</strong> olduğunu ortaya koydu. Mekanizma istihdam değil, yönelim: profesyonel dünyanın nasıl işlediğini bağımsız olarak ona adım atmadan önce bilmek.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bileşim mantığı üniversite başvurularına doğrudan uygulanır. 15 yaşında bir yerleştirme tamamlayan, üzerine düşünen, Yıl 11'de alanı araştıran ve 16 yaşında ilgili ya da farklı bir alanda ikinci bir yerleştirme tamamlayan öğrenci, Yıl 12 kişisel beyanına iki yıllık belgelenmiş profesyonel maruziyetle ulaşır. 17 yaşında ilk yerleştirmesini tamamlayan öğrenci ise iki haftayla.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Gerçekte Ne Farklılaştırıyor: Kanıt Hiyerarşisi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Tüm farklılaştırma eşit değildir. Kabul görevlileri ve mezun işe alım uzmanları, gerçek katılımı temsil eden faaliyetler ile özgeçmiş doldurmayı birbirinden ayırt etme konusunda deneyimlidir. Aşağıdaki hiyerarşi, araştırmanın sonuçları gerçekten etkileyen şeyleri gösteriyor.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">1. Spesifik, Belgelenmiş İş Deneyimi</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          İş deneyimi, hem üniversite kabul verileri hem de mezun işveren anketlerinde en tutarlı biçimde atıfta bulunulan farklılaştırıcıdır. <strong>İngiliz mezun işe alım uzmanlarının %73'ü, eşit nitelikteki adaylar arasında iş deneyimini en önemli tek farklılaştırıcı olarak</strong> belirliyor — derece sınıfının ve mezun olunan üniversitenin önünde (Prospects, 2022). 15 yaşında bunun ilgili versiyonu herhangi bir yapılandırılmış profesyonel çevre maruziyet: formal okul yerleştirmesi, yerel bir firmada kendi düzenlediği gözlem, aile işletmesinde geçirilen bir hafta ya da yapılandırılmış bir programa katılım.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Anahtar kelime <em>belgelenmiş</em>. Belirsizce hatırlanan ve kişisel beyanda genel biçimde tarif edilen iş deneyimi ("bir hukuk bürosunda iş deneyimi tamamladım ve faydalı buldum") neredeyse hiçbir işe yaramaz. Spesifik biçimde belgelenen — spesifik gözlemler, spesifik sürprizler, öğrencinin farklı yapacağı spesifik şeyler — iş deneyimi ise iddia değil kanıt üretir.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">2. Doğrulanmış Alan Bilgisi</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Akademik notlar öğrencinin standartlaştırılmış bir sınavda nasıl performans gösterdiğini ölçer. Bir iş modelinin nasıl işlediğini anlayıp anlamadığını, bir veri setini yorumlayıp yorumlayamadığını ya da profesyonel bir ortamda faaliyet göstermek için ticari farkındalığa sahip olup olmadığını ölçmez. Bu boşluklar kabul ekiplerinde ve işverenlerde giderek daha görünür hale geliyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>CBI'ın 2023 Eğitim ve Beceriler Anketi</strong>, İngiliz işverenlerinin %61'inin okul mezunlarının öz yönetim becerileri konusunda tatminsiz olduğunu, %44'ünün ise iş ve ticari farkındalık konusunda endişelerini dile getirdiğini ortaya koydu. Üçüncü taraf bir değerlendirmeyle alan yetkinliği gösteren öğrenci, büyük çoğunluğun sağlayamadığı bir şey sunuyor.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">3. Ölçülebilir Çıktısı Olan Sürdürülebilir Kişisel Proje</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kişisel beyanda "ekonomi hakkında bir blog başlattım" diyen öğrenci, ekonomi hakkında blog başlatan binlerce başka öğrenciyle rekabet ediyor. 18 ay boyunca özel ders veren, sekiz düzenli öğrenci yöneten, öğrencilerinin sınav hedeflerine göre ilerlemesini takip eden ve ikinci dereceden denklemlerin nasıl öğretildiğine dair tutarlı bir yanlış anlaşılmayı tespit eden öğrenci ise kategorik olarak farklı bir şey yapıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kişisel projeyi farklılaştıran unsur kategori değil, spesifiklik, süre ve ölçülebilir çıktı. Gerçek bir ürün üreten, hisse sermayesi toplayan ve bölgesel düzeyde yarışan bir Young Enterprise şirketi spesifik ve ölçülebilir. Üç bölüm yayınlanan bir güncel olaylar podcast'i değil.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">4. Gerçek Yerleştirmelerden Oluşturulan Profesyonel Ağ</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sutton Trust, <strong>İngiliz mezun işlerinin yaklaşık %33'ünün formal başvurular yerine gayri resmi ağlar ve kişisel bağlantılar aracılığıyla doldurulduğunu</strong> tahmin ediyor. 15 ve 16 yaşında gerçek iş yerleştirmeleri tamamlayan öğrenci, üniversiteye başlamadan önce profesyonel bağlantılara sahip. Bu bağlantılar istihdamı garanti etmez, ancak soğuk başlangıç sorununu önemli ölçüde azaltır.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">5. Müfredatın Ötesinde Entelektüel Meşguliyet</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Her Russell Group üniversitesinin her kabul kılavuzu A Level müfredatının ötesinde okumanın öneminden bahseder. Bu tavsiye o kadar yaygın ki gürültüye dönüştü. Gerçekten bu yoldan farklılaşan öğrenciler daha fazla kitap okuyanlar değil; okuduklarını profesyonel olarak deneyimledikleri şeylerle spesifik bağlantılar kuranlar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          "Daniel Kahneman'ın <em>Hızlı ve Yavaş Düşünme</em>'sini okudum" diyen bir kişisel beyan yaygın. "Kahneman'ın Sistem 1 ve Sistem 2 düşünme ayrımını okumak, [şirketteki] yerleştirmem sırasında gözlemlediğim karar alma sürecini yorumlama biçimimi değiştirdi" diyen bir kişisel beyan ise nadir. Fark kitap değil. Okumanın bağlanacağı bir şey sağlayan profesyonel deneyim.
        </p>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">15 yaşında fark yaratmanın ilk adımı</p>
          <p className="text-sm text-gray-600">Hangi alanda güçlüsün, hangisinde gelişmeye ihtiyaç var? Doğrulanmış bir skor rakiplerinden önce adım atmanı sağlar.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Hemen başla
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">15 Yaşında Katılmaya Değer Yapılandırılmış Programlar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bağımsız faaliyet değerli ama doğrulanmamış. Yapılandırılmış programlar dışarıdan tanınan belgelenmiş kanıtlar sunar — öğrencinin tek başına şişiremeyeceği veya uyduramayacağı için kabul görevlileri açısından daha güvenilir.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Young Enterprise Şirket Programı</strong> — 5.500'den fazla okulda aktif, en yaygın tanınan okul çağı iş programı. Öğrenciler gerçek bir şirket kurar, direktör seçer, hisse sermayesi toplar ve bir akademik yıl boyunca bölgesel ve ulusal düzeyde yarışır.
          </Bullet>
          <Bullet>
            <strong>UK Mathematics Trust (UKMT) Matematik Yarışmaları</strong> — Gold sertifika veya ileriki tura geçiş (Matematik Olimpiyatı) gerçekten farklılaştırır; katılımcıların %7'sinden azı Gold alır.
          </Bullet>
          <Bullet>
            <strong>British Science Association CREST Ödülleri</strong> — proje tabanlı bilim ödül programı (Bronz, Gümüş, Altın). 15 yaşında Altın CREST Ödülü tıp, mühendislik ve doğa bilimleri başvuruları için doğrudan ilgilidir.
          </Bullet>
          <Bullet>
            <strong>CyberFirst (NCSC)</strong> — İngiliz hükümetinin siber güvenlik yetenek geliştirme programı, 14 yaşından itibaren açık. Teknoloji ve bilgisayar bilimleri programları başvurularını doğrudan destekler.
          </Bullet>
          <Bullet>
            <strong>Duke of Edinburgh Ödülü</strong> — 14'te Bronz, 15'te Gümüş, altıncı sınıfta Altın tamamlama, sürdürülebilir taahhüdün dışarıdan doğrulanmış bir kaydı. Önemli olan ödülün kendisi değil; gönüllülük ve beceri bölümlerinin kalitesi.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bu Kişisel Beyanda Nasıl Görünür</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          UCAS kişisel beyanı yaklaşık 650 kelime. 15 yaşında farklılaşmış bir profil oluşturan öğrenci bu 650 kelimeyi çok farklı kullanır.
        </p>
        <div className="space-y-4 mb-6">
          <div className="border border-red-100 rounded-xl p-6 bg-red-50/30">
            <p className="text-xs font-semibold text-red-500 uppercase tracking-wide mb-2">Farklılaşmamış (kanıtsız iddia)</p>
            <p className="text-sm text-gray-700 leading-relaxed italic">"Her zaman ekonomi ve piyasaların nasıl işlediğiyle ilgilendim. Güncel ekonomik gelişmeleri okumaktan zevk alıyorum ve bu fikirleri daha derin araştırabileceğim bir üniversite ortamında başarılı olacağıma inanıyorum. Yerel bir muhasebe firmasında finansal raporlamanın önemini öğrendiğim iş deneyimi tamamladım."</p>
          </div>
          <div className="border border-emerald-100 rounded-xl p-6 bg-emerald-50/30">
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-2">Farklılaşmış (spesifik kanıt)</p>
            <p className="text-sm text-gray-700 leading-relaxed italic">"Yıl 10 yerleştirmem sırasında [şirkette] finans direktörünün müşterinin gelir büyüme hedefleri ile ekibin üçüncü çeyrek için modellediği nakit akışı kısıtları arasındaki gerilimi açıkladığı bir bütçe değerlendirmesine katıldım. O sırada kârlı bir şirketin neden nakit akışı sorunuyla karşılaşabileceğini anlayamadım — Aswath Damodaran'ın kazançlar ile serbest nakit akışı arasındaki ayrıma dair çalışmasını okumak bu soruyu yanıtladı ve şirketin üç aylık kararlarını anlama biçimimi yeniden çerçeveledi."</p>
          </div>
        </div>
        <p className="text-gray-700 leading-relaxed">
          İkinci versiyon yalnızca öğrenci 15 yaşında iş deneyimi geçirdiği ve yerleştirme ile kişisel beyan arasındaki iki yılda okuduklarını deneyimlediği şeylerle ilişkilendirdiği için mümkün. 17 yaşında ilk yerleştirmesini tamamlayan ve kişisel beyanını üç ay sonra yazan öğrenci bu derinliği üretemez.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">15 Yaşında Pratik Başlangıç Noktası</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Farklılaşmanın önemini bilmek ile bu hafta ne yapacağını bilmek arasındaki boşluk, çoğu öğrencinin takılı kaldığı yerdir. Pratik yol göründüğünden daha basit.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Önümüzdeki on iki ayda bir yerleştirme sağla.</strong> Büyük marka firmasında rekabetçi bir program değil — yerel bir avukat, küçük bir muhasebe bürosu, bir dijital ajans, aile bağlantılı bir işletme. Her gün sonunda not defterine yazılan bir haftalık gerçek profesyonel maruziyet, büyük bir firmada pasif geçirilen iki haftadan daha değerli kişisel beyan malzemesi üretir.
          </Bullet>
          <Bullet>
            <strong>Bu akademik yılda katılacak bir yapılandırılmış program belirle.</strong> Young Enterprise, UKMT, CREST, CyberFirst — hangisi düşündüğün alana en uygunsa. Birini seç ve yılın tamamına taahhüt et. Derinlik olmadan geniş katılım, farklılaşmış bir başvuru profili oluşturmada en yaygın hata.
          </Bullet>
          <Bullet>
            <strong>Hedeflediğin alanda bir kitap oku ve gözlemlediğin şeylerle bağlantılandır.</strong> Kabul kılavuzları böyle söylüyor diye değil, bu alışkanlık kişisel beyanı unutulmaz kılan spesifik gözlemleri ürettiği için. Profesyonel gözlem ile teorik çerçeve arasındaki bağlantı — aklına geldiği gün not defterine yazılmış — ikna edici bir başvurunun ham maddesi.
          </Bullet>
          <Bullet>
            <strong>Mevcut alan bilgisi taban çizgini belirlemek için doğrulanmış bir değerlendirme al.</strong> Gerçekte nerede durduğunu bilmek — bir konuyu nasıl hissettiğini değil — yetkinlik yerine yetkinlik güveni inşa etmek yerine gerçek yetkinlik inşa etmenin ilk adımı.
          </Bullet>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">Tek cümlede farklılaşma zaman çizelgesi:</strong> 15 yaşında belgelenmiş profesyonel deneyim, doğrulanmış alan bilgisi ve sürdürülebilir proje kanıtı oluşturmaya başlayan öğrenci, iki yıl sonra UCAS'a emsallerinin büyük çoğunluğunun — ne kadar iyi notlu olurlarsa olsunlar — Yıl 12'de üç ayda inşa etmeye çalışacağı bir profille ulaşır.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sonuç</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Notlar gerekli. Her rekabetçi üniversite başvurusunun geçmesi gereken eşik olmayı sürdürüyor. Ancak İngiltere'deki en rekabetçi programlarda — ve giderek Russell Group'un tamamında — soru öğrencinin notlarının olup olmadığı değil. Soru sınav dışında zamanını ne yaptığı.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Bunu 17 değil 15 yaşında anlayan öğrenciler farklı insanlar olmaz. İki yıl daha fazla belgelenmiş profesyonel deneyime, daha derin alan bilgisine, zaten iki yıllık profesyonel bir ağa ve iddia değil kanıt içeren kişisel beyan materyaline sahip öğrenciler olurlar. Not tabanının neredeyse herkesin onu karşıladığı noktaya yükseldiği bir seçim sürecinde, bu farklılaştıran şey.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { href: '/tr/blog/lise-staji-nasil-bulunur', tag: 'Rehber', title: 'Lise Stajı Nasıl Bulunur? Adım Adım Rehber' },
            { href: '/tr/blog/lise-staji-faydalari-universite', tag: 'Analiz', title: 'Lise Stajının Üniversite Başvurularına Faydaları' },
            { href: '/tr/blog/erken-yas-staj-cocuk-gelisimi-kariyer', tag: 'Araştırma', title: 'Erken Yaşta Staj: Çocuk Gelişimi ve Kariyer Üzerindeki Etkisi' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'business-work-experience-year-12': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Yıl 12, çoğu İngiliz öğrencinin iş dünyası deneyimiyle ilk ciddi şekilde ilgilendiği yıldır. UCAS başvurularının gerçek hissettirmeye başladığı, büyük işveren Bahar Insight programlarının başvurularını açtığı ve okul kariyer tavsiyesinin en sık formal yerleştirmelere yönlendirdiği yıl. Ancak Yıl 12 (16–17 yaş) fırsatın başlangıcı değil — ve buradan başlayanlar için 12 ila 18 yaş arasındaki tam manzarayı anlamak, reaktif ile stratejik yaklaşım arasındaki fark.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu rehber, Yıl 7'den Yıl 13'e kadar her aşamada iş dünyası deneyimini ele alıyor; yerleştirmelerin üniversite ve kariyer sonuçları için gerçekte ne ürettiğine dair veriler ve öne çıkan bir tane edinmeye yönelik pratik kılavuzla birlikte.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İş Dünyası Deneyimi Neden Önemli: Rakamlar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İş dünyası deneyimi davası anekdot değil — ölçülebilir. Bunun üniversite kabulü, erken kariyer sonuçları ve mesleki gelişim açısından öğrenciler için ne ürettiğine dair araştırma, eğitim araştırmalarındaki en tutarlılar arasında.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>İngiliz mezun işverenlerinin %83'ü</strong> adayları taramada önceki iş deneyimini "önemli" veya "çok önemli" buluyor (NACE, 2023). Bu, NACE'nin 2009'dan bu yana işveren tutumlarını takip ettiğinden bu yana kayıtlı en yüksek oran.
          </Bullet>
          <Bullet>
            <strong>İngiliz mezun işe alım uzmanlarının %73'ü</strong> iş deneyimini, eşit nitelikteki adaylar arasında en önemli tek farklılaştırıcı olarak belirliyor — derece sınıfının ve mezun olunan üniversitenin önünde (Prospects, 2022).
          </Bullet>
          <Bullet>
            <strong>İlgili iş deneyimine sahip öğrenciler mezuniyetten önce %70 daha sık iş teklifi alıyor</strong> (NACE, 2020). Mekanizma basit: işverenler potansiyeli tahmin etmiyorlar — gösterilmiş performansı okuyorlar.
          </Bullet>
          <Bullet>
            <strong>İngiliz mezun işlerinin %33'ü ağlar aracılığıyla dolduruluyor</strong> (Sutton Trust, 2019). 16 yaşında yapılandırılmış iş deneyimi tamamlayan öğrenci üniversite kariyer fuarına profesyonel bağlantılarla ulaşır.
          </Bullet>
          <Bullet>
            <strong>16 yaşından önce 4 veya daha fazla işveren temasına sahip öğrenciler</strong>, bu tür maruziyeti olmayan akranlarına göre 19 yaşında NEET olma olasılığı beş kat daha düşük (Education and Employers, 2018).
          </Bullet>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Erken başlamak bileşir.</strong> Yıl 10 yerleştirmesi tamamlayan, ardından Yıl 11 yazında kendi düzenlediği ikinci bir yerleştirmeyle bunu geliştiren ve farklı iki iş bağlamından belgelenmiş deneyimle Yıl 12 programlarına başvuran öğrenci, hiç deneyim listelemeyen büyük çoğunluğun kategorik olarak farklı bir konumunda.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yıl Grubuna Göre İş Deneyimi: 12–18 Yaş</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          Mevcut iş deneyiminin türü — ve gelecekteki başvurular için değeri — yıl grubuna göre önemli ölçüde değişiyor. Her aşamada gerçekçi ve tavsiye edilen şey.
        </p>

        <div className="space-y-5 mb-6">
          <div className="border border-gray-100 rounded-xl p-6">
            <div className="font-bold text-gray-900 mb-1">12 Yaş · Yıl 7</div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Bu yaşta formal program yok. En değerli maruziyet gözlemsel: ebeveynle birlikte iş yeri ziyareti, aile işletmesi konuşmasında bulunma ya da okul bağış etkinliği organize etme. Amaç özgeçmiş girişi değil, örüntü tanıma — bir işletme gerçekte ne yapar ve içinde kim ne yapar? Gerçek ticari kararlarla erken karşılaşan çocuklar, yıllar sonra formal deneyim mevcut olduğunda öğrenmeyi hızlandıracak zihinsel modeller oluşturur.
            </p>
          </div>

          <div className="border border-gray-100 rounded-xl p-6">
            <div className="font-bold text-gray-900 mb-1">14 Yaş · Yıl 9</div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Yıl 9 GCSE seçim yılıdır — ve hangi iş alanının en çok ilgi çektiğini belirleme yılı. Finans, operasyon, strateji, pazarlama, danışmanlık: erken daraltmak, Yıl 10 yerleştirme başvurularının genel değil hedeflenmiş olabileceği anlamına gelir. Bazı KOBİ'ler, özellikle genel bir "iş deneyimi" talebi yerine spesifik bir soruyla yaklaşıldığında Yıl 9 öğrencilerini yarım günlük veya tam günlük gayri resmi ziyaretler için kabul eder.
            </p>
          </div>

          <div className="border border-gray-100 rounded-xl p-6">
            <div className="font-bold text-gray-900 mb-1">15 Yaş · Yıl 10</div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Yıl 10, İngiltere'de formal iş deneyimi için standart ilk giriş noktası. Çoğu ortaöğretim okulu bu aşamada zorunlu bir veya iki haftalık blok yerleştirme düzenler. Bu yerleştirmelerin kalitesi büyük ölçüde değişiyor. Bu aşamada müzakeresi mümkün olmayan uygulama belgeleme: gözlemlediğini, seni neyin şaşırttığını ve farklı yapacaklarını kayıt et. Bu materyal iki yıl sonra doğrudan Yıl 12 başvurularında ve UCAS kişisel beyanında kullanılabilir.
            </p>
          </div>

          <div className="border border-gray-100 rounded-xl p-6">
            <div className="font-bold text-gray-900 mb-1">16–17 Yaş · Yıl 12</div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Yıl 12 ana pencere. Büyük işveren Bahar Insight ve Yaz Insight programları özellikle bu yıl grubu için tasarlandı. Barclays, Goldman Sachs, KPMG, Deloitte, PwC, EY, McKinsey, BCG ve çoğu büyük İngiliz bankası ve profesyonel hizmetler firması Eylül–Kasım'da takip eden yıl için başvuruları açar. Bu programlar rekabetçi — yer başına 10 ila 20 başvuru tipiktir; ancak bunlar en yapılandırılmış, UCAS için en doğrudan yararlı ve profesyonel bağlantı ile referanslar üretme olasılığı en yüksek olanlardır.
            </p>
          </div>

          <div className="border border-gray-100 rounded-xl p-6">
            <div className="font-bold text-gray-900 mb-1">17–18 Yaş · Yıl 13</div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Yıl 13 UCAS başvuru yılı. Rekabetçi iş, iktisat, finans veya hukuk bölümlerine başvuran çoğu öğrencinin birincil yerleştirmesini zaten tamamlamış olması gerekir. Henüz formal bir şey yapmamış öğrencinin seçenekleri hâlâ var: birçok kuruluş üniversite öncesi öğrencilerden kısa yaz yerleştirmeleri kabul eder ve sanal iş deneyimi programları (Forage, Springpod) günler içinde tamamlanabilir ve başvurularda referans gösterilebilir.
            </p>
          </div>
        </div>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">12. sınıf programlarına hazırlıklı gir</p>
          <p className="text-sm text-gray-600">Rekabetçi şema başvurularında üçüncü taraf yetenek kanıtı — aptitude ve domain skoru — sıradan bir başvuruyu öne çıkarır.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Değerlendirmeyi başlat
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yıl 12 Programları: Kimler Yürütüyor ve Ne Zaman Başvurulur</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Büyük İngiliz işverenlerdeki yapılandırılmış Yıl 12 programları, ortaöğretim öğrencilerine sunulan en profesyonel açıdan değerli iş deneyimini temsil ediyor.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Profesyonel hizmetler firmaları</strong> — KPMG, Deloitte, PwC, EY ve Grant Thornton, denetim, danışmanlık, vergi ve teknoloji dahil olmak üzere çeşitli fonksiyonlarda Yıl 12 öğrencileri için Yaz Insight programları yürütür. Başvurular genellikle Eylül–Ekim'de açılır. Yerler sınırlı ve hızla dolar; erken başvuru kayıtlı bir avantaj.
          </Bullet>
          <Bullet>
            <strong>Yatırım bankacılığı ve finansal hizmetler</strong> — Goldman Sachs, Barclays, HSBC, Lloyds ve JP Morgan Bahar Insight haftalığı (genellikle Mart–Nisan) ve Yaz Analist programları yürütür. Goldman Sachs Bahar Insight tipik olarak yer başına 15–20 başvuru alır.
          </Bullet>
          <Bullet>
            <strong>Yönetim danışmanlığı</strong> — McKinsey (Insight Programı), BCG, Bain ve Oliver Wyman Yıl 12 öğrencilerini insight programlarına ve açık günlere davet eder. Yerler sınırlı ama öğrenme yoğunluğu yüksek ve ağ değeri yıllar ileriye taşınır.
          </Bullet>
          <Bullet>
            <strong>KOBİ'ler ve doğrudan iletişim</strong> — İngiltere'de yaklaşık 5,5 milyon KOBİ var. Formal program yürütmüyorlar, bu da neredeyse hiç yerleştirme başvurusu almadıkları anlamına gelir — ve iyi yazılmış doğrudan bir yaklaşıma sıklıkla evet diyorlar. İyi yönetilen yerel bir profesyonel hizmetler firmasında veya büyüme aşamasındaki şirkette iki haftalık yerleştirme genellikle büyük bir firmanın yapılandırılmış programından daha fazla uygulamalı deneyim üretir.
          </Bullet>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">Başvuru penceresi:</strong> Eylül–Mart program başvuruları için Eylül'ün ilk haftasına hatırlatıcı ayarla. Başvuru penceresinin ilk iki haftasında başvuran öğrenciler yapısal bir avantaja sahip — değerlendiriciler daha az yorgun, daha fazla yer mevcut ve havuz dolmadan bar henüz yükselmedi.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İş Dünyası Deneyimi Üniversite Başvurularını Nasıl Güçlendirir</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Russell Group üniversitelerindeki rekabetçi iş, iktisat, finans ve hukuk programları için iş deneyimi, güçlü bir kişisel beyanda neredeyse zorunlu bağlam olarak görülüyor. Mekanizma yapısal: gerçek profesyonel gözlemi olan bir öğrencinin yazdığı kişisel beyan iddia değil spesifik kanıt içeriyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          "İşletmelerin finansal kararlarla nasıl ilgilendiği beni ilgilendiriyor" iddia. "[Şirketteki] yerleştirmem sırasında ticari direktörün gelir büyüme hedefleri ile finans ekibinin nakit akışı kısıtları arasındaki gerilimi açıkladığı üç aylık bir planlama toplantısına katıldım ve bu dengeyi nasıl formüle ettiğini anlamak istedim" kanıt. Warwick, LSE ve Bath'taki kabul görevlileri birincisinin yüzlercesini işler; ikincisi kendi kategorisinde.
        </p>
        <ul className="space-y-5 mb-6">
          <Check><strong>İşletme ve İktisat dereceleri</strong> — Russell Group kabul kılavuzları bu programlar için tutarlı biçimde ticari maruziyet farklılaştırıcı faktör olarak atıfta bulunuyor.</Check>
          <Check><strong>Hukuk dereceleri</strong> — herhangi bir iş odaklı hukuki veya profesyonel hizmetler yerleştirmesi, aksi takdirde teorik kalan ticari hukuk ilgisi için uygulamalı bağlam sağlıyor.</Check>
          <Check><strong>Finans ve Muhasebe dereceleri</strong> — profesyonel hizmetler firması veya bankada finansal raporlama, bütçeleme veya müşteri ilişkilerine doğrudan maruziyet, rekabetçi finans programı başvurularında en doğrudan atıfta bulunulan deneyimler arasında.</Check>
          <Check><strong>Yönetim ve Strateji dereceleri</strong> — organizasyonlarda stratejik kararların gerçekte nasıl alındığını görmek, analitik olarak olgun adayları teorik ilgiyi tarif edenlerden ayırt eden gözlem materyali sağlıyor.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Elemeye Alınan Başvuru Nasıl Oluşturulur</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Büyük işverenlerdeki rekabetçi Yıl 12 programları için — tipik olarak yer başına 10–20 başvuru alıyor — elemeye alınan öğrenciler ile alınmayanlar arasındaki fark üç şeye indirgenebilir.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Spesifik, kanıtlanmış ilgi.</strong> "Finansla ilgileniyorum" başvuru değil. "Yıl 10 yerleştirmemden sonra, bölüm düzeyi ile merkezi finans arasında sermaye tahsisi kararlarının farklı biçimde alındığını fark ettim — ve bu farkı daha formal biçimde anlamak istiyorum" başvuru. Genel ilgi ifadelerinin yüzlercesini işleyen değerlendiriciler coşku değil, önceki katılımın kanıtını arıyor.
          </Bullet>
          <Bullet>
            <strong>Önceki deneyim, ne kadar gayri resmi olursa olsun.</strong> Herhangi bir önceki iş maruziyeti — okul girişimcilik projesi, aile işletmesi, kendi düzenlenen yerel yerleştirme — ilgili ve belirtilmeli. Amaç kapsamlı deneyim ima etmek değil, ilgini hayali değil gerçek koşullarda test ettiğini göstermek.
          </Bullet>
          <Bullet>
            <strong>Doğrulanabilir yetenek sinyali.</strong> Eduentry İş hazırlık raporu, işe alım uzmanlarına seni daha tanımadan ticari yetenek ve iş bilgisine dair üçüncü taraf kanıtı sağlar — aynı okul profili ve profesyonel sicili olmayan adaylar arasında farklılaştırmanın temel seçim sorununu doğrudan ele alarak.
          </Bullet>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">Bileşim argümanı tek cümlede.</strong> Belgelenmiş Yıl 10 yerleştirmesi, farklı bir firmada kendi düzenlediği Yıl 11 yaz yerleştirmesi ve doğrulanmış bir hazırlık puanı olan Yıl 12 öğrencisi, büyük çoğunluğun iş, iktisat ve finans UCAS başvurularında eşleştiremeyeceği profesyonel bir profile sahip — daha yetenekli oldukları için değil, daha erken başladıkları ve tutarlı biçimde belgeledikleri için.
        </Callout>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { href: '/tr/blog/notlar-artik-yeterli-degil', tag: 'Rehber', title: '15 Yaşında Nasıl Farklılaşılır: Notların Ötesinde Profil İnşası' },
            { href: '/tr/blog/lise-staji-nasil-bulunur', tag: 'Rehber', title: 'Lise Stajı Nasıl Bulunur? Adım Adım Rehber' },
            { href: '/tr/blog/erken-yas-staj-cocuk-gelisimi-kariyer', tag: 'Araştırma', title: 'Erken Yaşta Staj: Çocuk Gelişimi ve Kariyer Üzerindeki Etkisi' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'dijital-pazarlama-staji-nasil-bulunur': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Dijital pazarlama, Birleşik Krallık iş piyasasında genç yeteneklere en açık alanlardan biridir. Araçlar erişilebilir, giriş bariyerleri düşük ve işverenler — özellikle staj düzeyinde — deneyim yerine proaktifliği değerlendiriyor. Bu makale, lise öğrencisinin dijital pazarlama stajını nasıl bulacağını ve başvuru sürecini nasıl yöneteceğini adım adım açıklıyor.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Çoğu öğrenci dijital pazarlama stajı ararken aynı hatayı yapıyor: büyük markaların resmi programlarına başvuruyor ve sonuç alamayınca vazgeçiyor. Asıl pazar çok daha geniş ve çok daha erişilebilir.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dijital Pazarlama Stajında Gerçekte Ne Yapılır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lise düzeyinde dijital pazarlama stajı şu görevleri içerebilir: sosyal medya ve blog içeriği hazırlamak, Google Analytics'te temel performans metrikleri analiz etmek, e-posta pazarlama kampanyalarını desteklemek, SEO için anahtar kelime araştırması yapmak ve haftalık performans raporları hazırlamak. Bu görevlerin ötesinde asıl değerli olan, pazarlama karar süreçlerini gözlemlemek — hangi kanalın neden seçildiğini, başarının nasıl ölçüldüğünü ve kampanya beklentileri karşılamadığında ne yapıldığını anlamak.
        </p>
        <Callout>
          <strong className="text-indigo-900">Kişisel Beyan İçin:</strong> Belirli bir kampanyanın neden %34 daha fazla tıklama ürettiğini açıklayabilmek — ya da bir içerik stratejisinin neden beklenen sonucu vermediğini — soyut dijital pazarlama ilgisini dile getirmekten çok daha ikna edici.
        </Callout>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Dijital pazarlama alanında hazırlık skorunu gör</p>
          <p className="text-sm text-gray-600">İçerik stratejisi, analitik okuma ve ticari farkındalık — başvurmadan önce güçlü yanlarını ve gelişim alanlarını öğren.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Dijital iz değerlendirmesi
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Başvurmadan Önce Hangi Beceriler Geliştirilmeli?</h2>
        <ul className="space-y-5 mb-6">
          <Check><strong>Google Analytics 4</strong> — Google Skillshop üzerinden ücretsiz sertifika. Çoğu adayın göstermediği proaktifliği kanıtlar.</Check>
          <Check><strong>Google Ads Temelleri</strong> — Yine Skillshop üzerinden ücretsiz. Performans pazarlama ajansları için özellikle değerli.</Check>
          <Check><strong>Canva veya Adobe Express</strong> — Temel görsel tasarım becerisi. İçerik rolleri genellikle görsel üretimi gerektirir.</Check>
          <Check><strong>Excel veya Google Sheets</strong> — Performans verilerini düzenlemek ve sunmak için. Temel pivot tablo yeterliliği yeterli.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dijital Pazarlama Stajı Nerede Bulunur?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          En etkili ve en çok göz ardı edilen kanal: küçük ve orta ölçekli ajanslarla doğrudan temas. Birleşik Krallık'ta 5-30 kişilik binlerce dijital pazarlama ajansı var. Büyük çoğunluğu resmi staj programı düzenlemez — bu da neredeyse hiç başvuru almadıkları anlamına gelir. Kurucu ortağa veya direktöre kişiselleştirilmiş, iyi yazılmış bir e-posta, rekabetçi portallardaki başvurulara kıyasla çok daha yüksek yanıt oranı üretir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Diğer arama kanalları: Springpod gerçek şirketlerden dijital deneyimler sunuyor; Bright Network lise öğrencileri için etkinlikler ve yerleştirmeler düzenliyor; LinkedIn ise yerel pazarlama profesyonellerini tespit etmek için kullanılabilir.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Fark Yaratan Sinyal:</strong> Başvurunuza Eduentry hazırlık raporunu eklemek, işverenin sizi tanımadan önce üçüncü taraf yeterlilik kanıtı sunuyor — geçmişi olmayan adaylar arasında en kritik seçim sorununu doğrudan çözüyor.
        </Callout>
      </section>
    </>
  ),

  'veri-analitigi-kariyer-rehberi': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Veri analitiği, Birleşik Krallık iş piyasasında en hızlı büyüyen ve yetenek-talep dengesizliğinin en keskin olduğu alanlardan biri. Sayısal yeteneği olan ve somut problem çözmeye ilgi duyan bir lise öğrencisi için bu durum gerçek bir fırsat anlamına geliyor — erken başlanan stajlar ise kalıcı bir avantaj inşa etmenin en etkili yolu.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu makale, veri analitiği stajının gerçekte ne anlama geldiğini, başvurmadan önce hangi becerileri geliştirmeniz gerektiğini ve lise öğrencisi olarak erişilebilir fırsatları nerede bulacağınızı açıklıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Veri Analitiği Stajında Gerçekte Ne Yapılır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Öğrenci düzeyinde en sık karşılaşılan görevler şunlardır: veri setlerini temizlemek ve yapılandırmak (bu gerçek analitik çalışmanın %60-80'ini oluşturur), bulguları iletmek için görselleştirme ve dashboard oluşturmak, gözetim altında belirli metrikleri analiz etmek ve sonuçları bir süpervizöre ya da ekibe sunmak.
        </p>
        <Callout>
          <strong className="text-indigo-900">Kişisel Beyan İçin:</strong> Bir analizin belirli bir metrikteki düşüşü nasıl teşhis ettiğini — kendi rolünüzle birlikte — anlatabilmek, hiçbir sınıf projesinin üretemeyeceği kalitede materyal.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Başvurmadan Önce Neler Öğrenilmeli?</h2>
        <ul className="space-y-5 mb-6">
          <Check><strong>Excel veya Google Sheets (orta düzey)</strong> — temel formüller, pivot tablolar, grafikler. Her analitik rolde zorunlu.</Check>
          <Check><strong>Temel tanımlayıcı istatistik</strong> — ortalama, medyan, dağılım, korelasyon. Khan Academy ücretsiz modüller sunuyor.</Check>
          <Check><strong>Temel SQL</strong> — SELECT sorguları, WHERE filtreleri, temel JOIN'lar. SQLZoo ve Mode Analytics ücretsiz alıştırmalar içeriyor.</Check>
          <Check><strong>Google Analytics 4</strong> — ücretsiz sertifika. Dijital analitiğe ilgiyi kanıtlanabilir şekilde gösteriyor.</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu dört beceri işlevsel düzeyde edinildiğinde, önceden deneyimi olmayan staj adaylarının büyük çoğunluğunun önüne geçilmiş olur. Python ek bir avantaj sağlar ancak lise düzeyindeki pozisyonların çoğu için zorunlu değil.
        </p>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Veri analitiğine hazırlık seviyeni ölç</p>
          <p className="text-sm text-gray-600">Sayısal akıl yürütme ve veri yorumlama — işverenlerin aradığı sinyalleri başvuru dosyana ekle.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Veri iz değerlendirmesi
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Deneyim Olmadan Nasıl Portfolio Oluşturulur?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kaggle ücretsiz halka açık veri setleri sunuyor — bunlarla gerçek bir analiz yapıp bulgularınızı belgeleyin. Google Looker Studio ücretsiz dashboard'lar oluşturmanıza ve paylaşmanıza izin veriyor. İş sorusu tanımlanmış, metodoloji, bulgular ve sınırlamalar içeren 3-5 sayfalık bir analiz — yaşıtlarının büyük çoğunluğunun sahip olmadığı minimum geçerli bir portfolyo.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Doğrulanmış Değerlendirmenin Avantajı:</strong> Veri analitiğinde işverenler sayısal yetenek için objektif sinyaller arıyor. Eduentry değerlendirme raporu tam bunu sağlıyor — ilk temastan önce üçüncü taraf kanıtı.
        </Callout>
      </section>
    </>
  ),

  'staj-icin-cv-nasil-yazilir': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        16 yaşında staj CV'si hazırlamak görünürde bir sorun gibi durur: iş geçmişi olmadan nasıl değer gösterilir? Yanıt, olmayanı şişirmek ya da olmadığını icat etmekte değil — gerçekte kim olduğunuzu bir işe alım uzmanının 30 saniyede değerlendirebileceği şekilde yapılandırmakta yatıyor.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu makale tam olarak ne ekleneceğini, nasıl yapılandırılacağını ve görüşmeye ulaşmadan önce fırsatı kılan spesifik hataları açıklıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İşleyen Yapı: Bir Sayfa, Altı Bölüm</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lise öğrencisi staj CV'si belirli bir sırayla altı bölümden oluşur: (1) İletişim bilgileri, (2) 3-4 satırlık kişisel beyan, (3) İlgili notlarla eğitim bilgisi, (4) İlgili deneyim — mutlaka ücretli iş olmak zorunda değil —, (5) Doğrulanabilir beceriler ve (6) Staj alanıyla bağlantılı ilgi alanları.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet><strong>İletişim Bilgileri:</strong> Ad, profesyonel e-posta (ad.soyad@gmail.com formatında, takma ad değil), cep telefonu ve varsa LinkedIn veya portfolio bağlantısı. Fotoğraf veya tam adres eklemeyin.</Bullet>
          <Bullet><strong>Kişisel Beyan:</strong> Kim olduğunuzu, ne aradığınızı ve ne sunabileceğinizi yanıtlayan 3-4 satır. Sektöre özgü, genel değil. Maksimum 60 kelime.</Bullet>
          <Bullet><strong>Eğitim:</strong> Okul adı, yıllar ve en ilgili 3-4 ders ile notlar. Tahminler biliniyorsa ekleyin.</Bullet>
          <Bullet><strong>İlgili Deneyim:</strong> Ölçülebilir sonuçlarla herhangi bir gerçek sorumluluk. Okul projeleri, gayri resmi işler, gönüllülük.</Bullet>
          <Bullet><strong>Beceriler:</strong> Yalnızca doğrulanabilir beceriler — belirli araçlar, dil seviyeleri, sertifikalar.</Bullet>
          <Bullet><strong>İlgi Alanları:</strong> Staj alanıyla gerçekten bağlantılı bir veya iki ilgi alanı, inandırıcı kılacak spesifik bir detayla.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">CV Şablonu: Hazır Yapı</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Aşağıdaki şablon, iş deneyimi olmayan 16–18 yaş öğrencileri için doğrudan kopyalanabilir bir yapı sunuyor. Her bölüm için gerçek içerik örnekleri dahil edilmiştir.
        </p>
        <div className="border border-gray-200 rounded-xl overflow-hidden mb-6">
          <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Örnek CV — 16–18 Yaş Lise Öğrencisi</span>
          </div>
          <div className="p-6 font-mono text-sm space-y-4 text-gray-800">
            <div>
              <div className="font-bold text-base">AYŞE YILMAZ</div>
              <div className="text-gray-500 text-xs mt-0.5">ayse.yilmaz@gmail.com · +90 532 000 00 00 · linkedin.com/in/ayseyilmaz</div>
            </div>
            <div>
              <div className="font-semibold border-b border-gray-200 pb-1 mb-2 uppercase text-xs tracking-wider text-gray-500">Kişisel Beyan</div>
              <div className="text-gray-700 text-xs leading-relaxed">Ankara Fen Lisesi 11. sınıf öğrencisiyim. Python ve veri analitiği üzerine okul projeleri yaptım; kulüp çalışmalarımda 15 arkadaşıma temel kodlama öğrettim. Teknoloji veya finans alanında 2–4 haftalık gözlemci staj arıyorum.</div>
            </div>
            <div>
              <div className="font-semibold border-b border-gray-200 pb-1 mb-2 uppercase text-xs tracking-wider text-gray-500">Eğitim</div>
              <div className="text-gray-700 text-xs">Ankara Fen Lisesi, 2023–devam · 11. Sınıf · Not ort: 4.8/5.0</div>
              <div className="text-gray-500 text-xs mt-1">İlgili dersler: Matematik, Bilişim Teknolojileri, Fizik, İngilizce (C1)</div>
            </div>
            <div>
              <div className="font-semibold border-b border-gray-200 pb-1 mb-2 uppercase text-xs tracking-wider text-gray-500">İlgili Deneyim</div>
              <div className="text-gray-700 text-xs font-semibold">Okul Teknoloji Kulübü — Kurucu · Eyl 2024–devam</div>
              <div className="text-gray-500 text-xs mt-0.5">15 üyeli kulübü kurdum; haftalık Python atölyesi düzenledim, 3. ayda 40 katılımcıya ulaştı</div>
              <div className="text-gray-700 text-xs font-semibold mt-2">Sınıf Matematik Projesi — Grup Lideri · Oca 2025</div>
              <div className="text-gray-500 text-xs mt-0.5">Şehir ulaşım verilerini Excel'de analiz ettim; optimizasyon önerisi "üstün çalışma" notu aldı</div>
            </div>
            <div>
              <div className="font-semibold border-b border-gray-200 pb-1 mb-2 uppercase text-xs tracking-wider text-gray-500">Beceriler</div>
              <div className="text-gray-700 text-xs">Python (temel) · Excel (pivot tablo, VLOOKUP) · İngilizce C1 · Türkçe (anadil)</div>
            </div>
            <div>
              <div className="font-semibold border-b border-gray-200 pb-1 mb-2 uppercase text-xs tracking-wider text-gray-500">İlgi Alanları</div>
              <div className="text-gray-700 text-xs">Veri analitiği — Kaggle'da üç yarışmaya katıldım · Finansal okuryazarlık — Coursera Finans modülü tamamladım</div>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Zayıf → Güçlü: Deneyim Maddesi Örnekleri</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          En sık yapılan hata, sorumlulukları sonuç olmadan tanımlamaktır. İşte aynı deneyimin iki farklı yazımı:
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-red-50 border border-red-100 rounded-xl p-4">
            <div className="text-xs font-semibold text-red-600 mb-2 uppercase tracking-wide">✗ Zayıf</div>
            <p className="text-sm text-gray-700 italic">"Okul projesinde çevre bilinci için kampanya yaptım."</p>
            <p className="text-xs text-gray-500 mt-2">Sonuç yok, ölçüm yok, katkı belirsiz</p>
          </div>
          <div className="bg-green-50 border border-green-100 rounded-xl p-4">
            <div className="text-xs font-semibold text-green-700 mb-2 uppercase tracking-wide">✓ Güçlü</div>
            <p className="text-sm text-gray-700 italic">"200 öğrenciye ulaşan çevre farkındalık kampanyası koordine ettim; okul plastik tüketimini 3 ayda %40 azalttı."</p>
            <p className="text-xs text-gray-500 mt-2">Erişim + ölçülebilir sonuç + zaman çerçevesi</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sektöre Göre Kişisel Beyan Örnekleri</h2>
        <div className="space-y-3 mb-6">
          <div className="border border-gray-100 rounded-xl p-4">
            <div className="text-xs font-semibold text-indigo-600 mb-2 uppercase tracking-wide">Teknoloji Stajı</div>
            <p className="text-sm text-gray-700 italic">"İstanbul Anadolu Lisesi 11. sınıf öğrencisiyim. Python ve web geliştirme üzerine kişisel projelerim var; okul kulübümüzde 20 arkadaşıma kodlama temellerini öğrettim. Yazılım veya veri analitiği alanında kısa dönemli bir stajda gerçek dünya projelerine katkı sağlamak istiyorum."</p>
          </div>
          <div className="border border-gray-100 rounded-xl p-4">
            <div className="text-xs font-semibold text-indigo-600 mb-2 uppercase tracking-wide">Finans / İş Dünyası Stajı</div>
            <p className="text-sm text-gray-700 italic">"Ankara Fen Lisesi 12. sınıf öğrencisiyim. Ekonomi olimpiyatına katıldım ve okul yatırım kulübünde sanal portföy yönettim. Finans veya muhasebe alanında 2–3 haftalık bir gözlemci stajda piyasa dinamiklerini yerinde anlamak istiyorum."</p>
          </div>
          <div className="border border-gray-100 rounded-xl p-4">
            <div className="text-xs font-semibold text-indigo-600 mb-2 uppercase tracking-wide">Pazarlama / Medya Stajı</div>
            <p className="text-sm text-gray-700 italic">"Boğaziçi Koleji 11. sınıf öğrencisiyim. Okul sosyal medya hesabını yönetiyorum; içerik stratejimizle takipçi sayısını 6 ayda 3 katına çıkardım. Dijital pazarlama veya içerik üretimi alanında kısa dönemli bir stajda gerçek kampanya süreçlerini öğrenmek istiyorum."</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">"İş Dışı" Deneyim CV İçeriğine Nasıl Dönüştürülür?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          En sık yapılan hata, ücretli iş geçmişi yoksa deneyim bölümünü boş bırakmak. Gerçekte, ücret alınıp alınmadığından bağımsız olarak ölçülebilir sonuçları olan herhangi bir gerçek sorumluluk CV materyalidir. Eylem-sonuç dili kullanılarak ifade edilebilen bir okul projesi, okul etkinliği organizasyonu, aile işine yardım, bir arkadaşa ders verme ya da yerel bir kulübün Instagram hesabını yönetme — bunların hepsi CV'de yer alabilir.
        </p>
        <Callout>
          <strong className="text-indigo-900">Altın Kural:</strong> Bir sorumluluğu hiçbir zaman sonucu olmadan tanımlamayın. "Okul yardım kampanyasını organize ettim" hiçbir şey ifade etmiyor. "Vakıf için 800£ toplayan, 150 katılımcılı bir etkinliği koordine ettim" yürütme kapasitesi hakkında çok şey söylüyor.
        </Callout>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">CV'ne güçlü bir sinyal ekle</p>
          <p className="text-sm text-gray-600">İş geçmişi olmadan işvereni ikna etmenin en etkili yolu: bağımsız bir kurum tarafından doğrulanmış yetenek skoru.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz değerlendirme al
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Deneyim Eksikliği Doğrulanabilir Sinyallerle Nasıl Telafi Edilir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İki spesifik strateji iş geçmişi olmayan öğrenciler için işe yarıyor: doğrulanabilir ücretsiz sertifikalar (Google Analytics, Google Ads, Coursera vb.) işe alım uzmanlarının açıkça değerlendirdiği proaktifliği gösteriyor; üçüncü taraf bir yetenek değerlendirme raporu ise CV'nin tek başına kanıtlayamadığı kapasite hakkında objektif veri sunuyor.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Değerlendirmenin Gerekçesi:</strong> Tüm adayların aynı deneyim düzeyine sahip olduğu staj pozisyonlarında — hiç —, fark yaratan sinyal kanıtlanabilir yetenek. Eduentry hazırlık raporu tam bunu sağlıyor: görüşmeden önce objektif kanıt.
        </Callout>
        <p className="text-gray-700 leading-relaxed mt-4">
          CV hazır olduğunda, bir sonraki adım <a href="/tr/blog/staj-mulakati-hazirlik-rehberi" className="text-indigo-600 hover:underline font-medium">mülakat hazırlığı</a>dır — rehberimiz iş geçmişi olmadan etkili yanıtlar vermeyi adım adım anlatıyor. Henüz staj bulmadıysanız, <a href="/tr/blog/staj-nasil-bulunur" className="text-indigo-600 hover:underline font-medium">staj nasıl bulunur</a> yazımız pratik adım adım yol haritası sunuyor.
        </p>
      </section>
    </>
  ),

  'staj-mulakati-hazirlik-rehberi': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Lise öğrencileri için staj mülakatı göründüğünden daha az korkutucu ve çoğu adayın sandığından çok daha hazırlanabilir bir süreç. Mülakata gitmeden önce <a href="/tr/blog/staj-icin-cv-nasil-yazilir" className="text-indigo-600 hover:underline font-medium">güçlü bir staj CV'si</a> hazırlamış olduğunuzdan emin olun — görüşmeciler CV'yi mülakat sırasında sık sık referans alır. Öğrenci düzeyinde staj görüşmecileri cilalı, yıllarca deneyimli bir aday beklemez. Neden orada olduğunu ciddiye almış, söyleyecek somut bir şeyi olan ve öğrenme kapasitesini gösteren birini bekler.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu makale en sık sorulan soru kategorilerini, iş geçmişi olmadan yanıtları nasıl yapılandıracağınızı ve pozisyonu kaybettiren somut hataları ele alıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Mülakatın %80'ini Kapsayan Beş Soru Kategorisi</h2>
        <ul className="space-y-5 mb-6">
          <Bullet><strong>Motivasyon:</strong> "Bu şirketi / bu sektörü neden seçtiniz?" Önceden spesifik araştırma gerektirir. "Dijital pazarlamaya ilgi duyuyorum" yetmez. "Ajansınızın e-ticaret için SEO'da uzmanlaştığını öğrendim ve dönüşüme yönelik içerik stratejisinin nasıl oluşturulduğunu anlamak istiyorum" bir yanıttır. Bu soruyu diğer her şeyden önce hazırlayın.</Bullet>
          <Bullet><strong>Öz Farkındalık:</strong> "En büyük güçlü/zayıf yönün nedir?" Güçlü yönler için bir niteliği spesifik örnekle ilişkilendirin. Zayıf yönler için rol için kritik olmayan gerçek bir zayıflık kullanın ve bunu nasıl geliştirdiğinizi ekleyin.</Bullet>
          <Bullet><strong>Davranışsal Sorular:</strong> "Bana bir zamanki hakkında anlat..." İş geçmişi yoksa okul veya ders dışı aktivitelerden örnek vererek STAR yapısını (Durum, Görev, Eylem, Sonuç) kullanın.</Bullet>
          <Bullet><strong>Sektör Bilgisi:</strong> Staj alanıyla ilgili temel sorular. Kendi kelimelerinizle açıklayabileceğiniz beş temel sektör kavramı hazırlayın.</Bullet>
          <Bullet><strong>Aday Soruları:</strong> Görüşmeci için her zaman 2-3 gerçek soru hazırlayın. Hiçbir şey sormayan adaylar ilgisizlik mesajı veriyor.</Bullet>
        </ul>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Mülakatta bahsedebileceğin somut bir skora sahip ol</p>
          <p className="text-sm text-gray-600">Aptitude ve alan bilgisi değerlendirmesi — "bunu neden bildiğinizi kanıtlayabilir misiniz?" sorusuna en güçlü yanıt.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz değerlendirme
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">İş Geçmişi Olmadan Davranışsal Sorular Nasıl Yanıtlanır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          STAR yapısı her türlü deneyimle işler — yalnızca iş deneyimiyle değil. Öğrenci stajı görüşmecileri adayın profesyonel geçmişi olmadığını gayet iyi biliyor. Değerlendirdikleri şey deneyimin türü değil, düşüncenin kalitesi ve deneyimden öğrenme kapasitesi.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Geçerli bağlam örnekleri: fikir ayrılığı yaşanan bir grup projesi, sınırlı bütçeyle okul etkinliği organizasyonu, projeyi tamamlamak için yeni bir beceri öğrenme ya da eş zamanlı birden fazla taahhüdü yönetme. Anahtar nokta spesifik olmak: gerçek isimler, yaklaşık tarihler, somut eylemler ve ölçülebilir sonuçlar.
        </p>
        <Callout>
          <strong className="text-indigo-900">En Sık Yapılan Hata:</strong> Kanıtsız genel yanıtlar. "Takım çalışmasında iyiyim" hiçbir şey ifade etmiyor. "Geçen dönem fen projesinde metodoloji konusunda bir görüş ayrılığı çıktığında, deneyi iki yaklaşıma bölüp sonuçları karşılaştırmayı önerdim — bu hem çıkmazı çözdü hem beklenenden daha zengin veri üretti" tam olarak iddia ettiğinizi kanıtlıyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Mülakat Günü: Pozisyonu Kazanan Adayları Ayıran Üç Davranış</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Görüşmecilerin hatırladığı adayları ayıran üç somut davranış: önceden hazırlanmış spesifik sorularla geliyor (genel değil), aktif dinliyor ve yanıtlarını görüşmecinin az önce söyledikleriyle bağlantılandırıyor, ve spesifik teknik konularda "bilmiyorum, ama öğrenmek istiyorum" diyebiliyor — kalibre dürüstlük olgunluk gösteriyor, zayıflık değil.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Hazırlığın Somut Avantajı:</strong> Mülakata Eduentry değerlendirme raporunuzu getirmek, öz farkındalık sorularını iddialar yerine verilerle yanıtlamanızı sağlıyor — ve yaşıtlarınızın büyük çoğunluğunun göstermediği bir ciddiyet düzeyi iletiliyor.
        </Callout>
        <p className="text-gray-700 leading-relaxed mt-4">
          Henüz staj bulmadıysanız, <a href="/tr/blog/staj-nasil-bulunur" className="text-indigo-600 hover:underline font-medium">staj nasıl bulunur rehberimiz</a> platformlardan soğuk e-postaya pratik adım adım yol haritası sunuyor.
        </p>
      </section>
    </>
  ),

  'pisa-2025-kuresel-egitim-krizi-ebeveynlerin-bilmesi-gerekenler': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Eylül 2026&apos;da OECD, PISA 2025 — Uluslararası Öğrenci Değerlendirme Programı — sonuçlarını yayımladı ve bu sonuçlar eğitim bakanlarını, okul yöneticilerini ve ebeveynleri şoke etti. Değerlendirme tarihinde ilk kez, OECD ülkeleri üç temel alanda aynı anda en düşük ortalama performansı kaydetti: matematik, okuma ve fen bilimleri. 91 ülke ve ekonomide 760.000&apos;den fazla öğrenci katıldı; bu sonuçlar dünya genelinde 33 milyon 15 yaşlı genci temsil ediyor. Çalışmanın bu ölçeği, sonuçları istatistiksel gürültü olarak geçiştirmeyi imkânsız kılıyor.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu geçici bir dip değil. Art arda gelen PISA döngülerinde biriken, pandemi yıllarıyla şiddetlenen ve gençlerin okuma, öğrenme ve teknolojiyle etkileşim biçimlerindeki yapısal değişimlerle derinleşen on yıllık bir eğilimin hızlanmasıdır. OECD&apos;nin kendi araştırmacıları, bu sonuçları dikkat dağınıklığına, yüzeysel katılıma ve eleştirel olmayan yapay zeka kullanımına izin vererek her çocuğun yetişkin yaşamında başarılı olmak için ihtiyaç duyduğu temel becerileri aşındıran eğitim sistemleri için bir &ldquo;uyarı işareti&rdquo; olarak nitelendiriyor.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Ebeveynler için anlık soru soyut değildir. Kişiseldir. Bu sonuçlar çocuğunuz için ne anlama geliyor? Ulusal ortalamalar düşüyorsa, çocuğunuz bu ortalamalar içinde nerede duruyor — ve ne yapabilirsiniz? Bu makale PISA 2025 bulgularını alan alan inceliyor, verilerin aileler için gerçekte ne anlama geldiğini açıklıyor ve çocuğunuzun bireysel konumunu anlamanın neden şu anda her zamankinden daha önemli olduğunu ortaya koyuyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA Nedir ve Neden Önemlidir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA, 2000 yılından bu yana her üç yılda bir gerçekleştirilen OECD&apos;nin Uluslararası Öğrenci Değerlendirme Programı&apos;dır. Çoğu gelişmiş ülkede zorunlu eğitimin sonuna yaklaşmakta olan 15 yaşındaki öğrencileri matematik, okuma okuryazarlığı ve fen bilimlerinde test eder. 2025&apos;te 91 ülke ve ekonomi katıldı; sonuçlar dünya genelinde yaklaşık 33 milyon öğrenciyi temsil ediyor. Hiçbir eğitim araştırması bu ölçeğe veya metodolojik titizliğe yaklaşamıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA önemlidir çünkü tek gerçek küresel ölçüttür. Ulusal sınavlar size çocukların bir ülkenin kendi sistemi içinde nasıl karşılaştığını söyler — faydalı ama sınırlı. PISA, her öğrenciye aynı koşullarda aynı soruları sorar ve her puanı aynı uluslararası ölçeğe yerleştirir. Singapur hesaplamalı problem çözmede 563 aldığında ve OECD ortalaması 500 olduğunda, bu fark gerçek ve ölçülebilirdir. Eğitim kararları alan ebeveynler için PISA, ulusal bir sistemin — ve dolayısıyla çocuklarının eğitiminin — küresel bağlamda nerede durduğu için tek güvenilir referans noktasını sunuyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Matematik Krizi: On Yılda 22 Puan Kayıp</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          OECD ortalama matematik puanları 2015-2025 arasında 22 puan düştü. Bunun pratik anlamını kavramak için: araştırmacılar, yaklaşık 20 PISA puan puanının yaklaşık bir yıllık okula gitmeye karşılık geldiğini tahmin ediyor. 22 puanlık bir düşüş, OECD ülkelerinde ortalama 15 yaşlı bir öğrencinin, on yıl önceki muadilinin gerisinde, bir yılı aşan bir matematiksel düzeyde performans sergilediği anlamına geliyor. Bu bir ölçüm hatası değildir. Matematiksel başarıda sistemik, çok uluslu bir çöküştür ve her çocuğunun sayısal akıcılığı ödüllendiren bir iş piyasasına gireceğini düşünen her ebeveyn için endişe verici olmalıdır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En iyi performans gösterenler Doğu Asya&apos;da yoğunlaşmaya devam ediyor. Çin yetki alanları — Pekin, Şanghay, Jiangsu ve Zhejiang, topluca B-S-J-Z olarak bilinir — ve Singapur, OECD ortalamasının çok üzerinde bir farkla dünyaya liderlik etmeyi sürdürüyor. Estonya, Japonya, Güney Kore, Makao (Çin), Çin Taipei ve Birleşik Krallık da küresel ilk onda yer alıyor. Bu eğitim sistemleri yüksek beklentiler, güçlü öğretmen kalitesi, matematiği ciddiye alan bir kültür ve özellikle okul saatlerinde görece sınırlı dijital dikkat dağınıklığıyla karakterize ediliyor.
        </p>
        <Callout color="amber">
          <strong>Bir yıllık okul ölçütü:</strong> Her 20 PISA puanı yaklaşık bir yıllık okula gitmeye eşit. OECD&apos;nin 2015&apos;ten bu yana 22 puanlık matematik düşüşü, ortalama bir çocuğun bugün yetişkinliğe 2015&apos;teki ortalama çocuktan bir yılı aşan matematiksel kapasiteyle girdiği anlamına geliyor — okula aynı sayıda yıl gitmesine rağmen.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Okuma Çöküşü: 28 Puan — ve Yeni Bir Okuma Körlüğü</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okuma düşüşü matematikten daha dik ve sonuçları daha geniş kapsamlıdır. OECD ortalama okuma puanları 2015-2025 arasında 28 puan düştü — yaklaşık bir buçuk yıllık okul eğitimine eşdeğer. Ancak ham sayı sorunu eksik yansıtıyor çünkü PISA 2025 aynı zamanda gençlerin nasıl okuduğunda nitel bir değişimi de ortaya koydu. &ldquo;Aceleci okuma&rdquo; gösteren öğrencilerin payı — hızı kavramanın önüne koyarak hızlı ama hatalı okumak — 2018-2025 arasında neredeyse iki katına çıkarak OECD öğrencilerinin %9&apos;una ulaştı. Bunlar teknik olarak okuryazar hale gelen ama anlamlı herhangi bir anlamda etkili okuyucu olmayan çocuklardır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA öğrencilere karşılaştıkları bilgileri nasıl değerlendirdiklerini sorduğunda, yalnızca %46&apos;sı kaynak güvenilirliğini kontrol ETTİKLERİNİ VE iddiaları değerlendirirken bilimsel kanıtı tercih ettiklerini bildirdi. Ek %37 kaynakları kontrol eder ama nihayetinde bilimsel kanıt yerine sağduyuya dayanır. %11 kaynakları kontrol etmeksizin bilimsel otoriteye güvenir. Ve %5 her ikisini de yapmaz. Başka bir deyişle, OECD ülkelerindeki 15 yaşlıların yarısından azı, yapay zeka çıktıları ve viral dezenformasyonun hâkim olduğu bir bilgi ortamında gezinmek için gereken değerlendirme alışkanlıklarına sahip.
        </p>
        <Callout color="rose">
          <strong>OECD öğrencilerinin yalnızca %46&apos;sı</strong> hem kaynak güvenilirliğini kontrol eder hem de bilgi değerlendirmede bilimsel kanıtı tercih eder. Yapay zekanın saniyeler içinde ikna edici ama tamamen uydurma metin ürettiği bir çağda, bu en yüksek bahislere sahip temel beceri açığıdır.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Fen Bilimleri: Karışık Bir Tablo, Gerçek Parlak Noktalarla</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Fen bilimleri, 2015&apos;ten bu yana OECD ülkelerinde daha ılımlı bir genel düşüş gösterdi; bu da onu üç temel alan arasında en az zarar gören alan haline getirdi — genel eğilim düşük olduğunda &ldquo;en az zarar gören&rdquo; övgüsünün sınırlı olmasına rağmen. Ülke düzeyinde daha ilginç bir tablo var. Dört ülke — Türkiye, Birleşik Krallık, Slovak Cumhuriyeti ve Kosta Rika — 2022 PISA döngüsünden bu yana fen puanlarında ölçülebilir bir iyileşme gösterdi. Bu, belirtilen ülkelerde eğitimin doğru yönde ilerlediğini gösteren gerçek bir olumlu sinyaldir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025 ayrıca ilk kez yeni bir alan tanıttı: hesaplamalı problem çözme. Bu, öğrencilerin algoritmalar, veriler ve mantıksal dizileri içeren problemler hakkında sistematik düşünme becerilerini değerlendirdi. OECD öğrencilerinin yaklaşık üçte ikisi Seviye 3 veya üzerine ulaşırken, yaklaşık dörtte biri Seviye 5-6&apos;ya ulaşarak yüksek düzey yetkinlik gösterdi. En yüksek puanı alan yetki alanları Makao (Çin) 572, Singapur 563 ve Çin B-S-J-Z 560 olurken OECD ortalaması 500 oldu.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sınıfta Yapay Zeka: Çift Kenarlı Bir Kılıç</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025, öğrenciler arasındaki yapay zeka kullanımını sistematik olarak inceleyen ilk döngüdür ve bulgular, çoğu yorumcunun önerdiğinden daha nüanslı — ve daha endişe vericidir. OECD öğrencilerinin %46&apos;sı haftalık veya daha sık yapay zeka sohbet robotları kullandığını bildiriyor. Bu, gelişmiş dünyadaki 15 yaşlıların neredeyse yarısının yapay zeka araçlarına rutin olarak başvurduğu anlamına geliyor. PISA yapay zeka kullanımı ile akademik performans arasındaki ilişkiyi incelediğinde, belirli bir kullanım kategorisi için çarpıcı bir olumsuz ilişki buldu: belirli okul görevleri için yapay zeka kullanmak.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Metinleri özetlemek, yazılı çalışmalar yazmak veya araştırma yapmak için düzenli olarak yapay zeka kullanan öğrenciler, bu görevler için yapay zeka kullanmayan öğrencilere kıyasla fen bilimlerinde yaklaşık 20 puan daha az alıyor. Bu, aynı görevleri kendi bilişsel çabaları aracılığıyla gerçekleştiren akranlarının yaklaşık bir tam yıl gerisinde. Mekanizmanın anlaşılması zor değil: yapay zeka bilgi ve beceriyi oluşturan bilişsel çalışmayı yaptığında, öğrenci devre dışı bırakılıyor. Görev tamamlanıyor ama öğrenme gerçekleşmiyor.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>
            <strong>OECD öğrencilerinin %46&apos;sı</strong> haftalık veya daha sık yapay zeka sohbet robotları kullanıyor — yapay zekayı ergen akademik yaşamının standart bir özelliği haline getiriyor.
          </Bullet>
          <Bullet>
            <strong>~20 puan daha düşük fen puanları</strong>, özetleme, taslak oluşturma ve araştırma gibi belirli okul görevleri için yapay zeka kullanımıyla ilişkilendiriliyor — yapmayan akranların yaklaşık bir yıl gerisinde.
          </Bullet>
          <Bullet>
            <strong>Genel yapay zeka kullanımı</strong> öğrenme keşfi için önemli olumsuz bir performans ilişkisi göstermiyor — zarar kullanımın kendisinde değil, ikamede yatıyor.
          </Bullet>
          <Bullet>
            <strong>Öğrencilerin %28&apos;i</strong> sınıf arkadaşlarının fen derslerinin çoğunda veya tamamında dijital cihazlarla dikkatlerinin dağıldığını bildiriyor.
          </Bullet>
        </ul>
        <Callout color="amber">
          <strong>Yapay zeka ev ödevi tuzağı:</strong> PISA 2025, belirli okul görevleri için yapay zeka kullanmanın — özetleme, taslak oluşturma, araştırma — işi kendileri yapan akranların tam bir yıl gerisinde kalmakla ilişkili olduğunu ortaya koydu. Kısayol verimli hissettiriyor. Bilişsel maliyet görünmez — ta ki bir sınav puanında ortaya çıkana kadar.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Aidiyet Duygusu: Okul Başarısının Gizli Faktörü</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025&apos;teki puan düşüşlerinden daha az medya ilgisi gören ama ebeveynlerin anlaması için eşdeğer öneme sahip bir bulgu var: aidiyetin akademik sonuçlardaki rolü. OECD öğrencilerinin %76&apos;sı okullarına ait hissettiklerini bildiriyor — ve bu rakam 2022&apos;den bu yana iyileşmiş durumda. İspanya, %90 ile OECD&apos;de en yüksek aidiyet duygusunu kaydederken, Danimarka, Polonya, İtalya ve Litvanya en düşük oranları bildirdi; öğrencilerin %64 veya daha azı ait hissettiğini ifade etti.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Cinsiyet farkı dikkat çekici: kızlar OECD ülkelerinde tutarlı olarak erkeklerden daha zayıf bir okul aidiyeti duygusu bildiriyor. Okuluna ait hissetmeyen bir öğrenci, öğrenmeyle derinlemesine meşgul olma, zorlandığında yardım isteme veya güçlükle mücadele etme konusunda önemli ölçüde daha az istekli oluyor — bunların tümü akademik büyümeyle güçlü biçimde ilişkilendirilen davranışlar.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bu Aileler İçin Ne Anlama Geliyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025&apos;in genel tablo, Türkiye için hem iyi hem de dikkat gerektiren haberler içeriyor. İyi haber gerçek: Türkiye, 2022 PISA döngüsünden bu yana fen puanlarını iyileştiren dört OECD ülkesinden biri. Bu, Türk eğitiminin bu alanda doğru yönde ilerlediğinin anlamlı bir göstergesi.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ama dikkat gerektiren konular da gerçek. Okuma ve matematik puanları küresel eğilimlerle uyumlu olarak düşmeye devam etti. Yapay zeka performans açığı özellikle ilgili: akıllı telefon kullanımının yüksek olduğu ve yapay zeka araçlarının okul çalışmalarında yaygınca kullanıldığı günümüzde, en fazla düşen beceriler — eleştirel okuma, kaynak değerlendirme, sürdürülen matematiksel akıl yürütme — tam da çocukların yapay zeka dolu bir dünyada en çok ihtiyaç duydukları becerilerdir. Ebeveynler için pratik çıkarım şudur: ülke sıralamaları ulusal başarılardır, bireysel garantiler değil. Bir ülkedeki öğrenciler arasındaki çeşitlilik muazzamdır — on yıllık okul eğitimine eşdeğer 200 veya daha fazla PISA puanı farkı — ve ulusal sonuçlar tek tek çocuklar hakkında size neredeyse hiçbir şey söylemez.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzu Değerlendirmek Neden Hiç Bu Kadar Önemli Olmadı</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA ulusal ortalamaları gösterir. Bireysel çocuklar hakkında size hiçbir şey söyleyemez. Bir ebeveyn olarak, OECD genelindeki 22 puanlık matematik düşüşü bağlamdır, cevap değil. Aileniz için önemli olan soru, çocuğunuzun bu dağılım içinde nerede durduğu ve aldıkları eğitimin PISA 2025&apos;in en risk altında gösterdiği becerileri inşa edip etmediğidir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bireysel değerlendirme olmadan, tüm önemli eğitim kararları — özel dersler, okul seçimi, ders seçimi, üniversite hedefleri — en önemli bilgi olmadan alınır: çocuğunuzun gerçekte nerede durduğu.
        </p>
        <Callout color="indigo">
          PISA size sistemler hakkında bilgi verir. Eduentry size çocuğunuz hakkında bilgi verir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Eduentry ile Çocuğunuzu Değerlendirin: Ücretsiz, Bilime Dayalı Kıyaslama</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry, PISA&apos;nın sağlayamadığı bireysel düzeyde bilgiyi ebeveynlere vermek için özel olarak tasarlanmış uyarlanabilir bir değerlendirme platformudur. Her çocuğu, önemli olan testlerle aynı uluslararası ölçeğe yerleştirmek için PISA&apos;nın ve büyük uluslararası değerlendirmelerin altında yatan psikometrik metodoloji olan Madde Yanıt Teorisi&apos;ni (MYT) kullanır. Değerlendirme her çocuğun yanıtlarına gerçek zamanlı olarak uyum sağlar; performansa göre daha zor veya daha kolay sorular sorar, böylece 6-17 yaş aralığında tam yetenek spektrumunda doğru biçimde kalibre eder.
        </p>
        <ul className="space-y-4 mb-6">
          <Check>
            <strong>Matematik</strong> — PISA matematik çerçevesiyle uyumlu sayısal akıl yürütme ve problem çözme
          </Check>
          <Check>
            <strong>İngilizce</strong> — PISA okuma çerçevesiyle aynı değerlendirici çerçeveyi kullanan okuma anlama ve dil becerileri
          </Check>
          <Check>
            <strong>Sözel akıl yürütme</strong> — dile uygulanan mantıksal düşünme, tüm derslerde akademik potansiyelin güçlü bir öngörücüsü
          </Check>
          <Check>
            <strong>Sözel olmayan akıl yürütme</strong> — dil geçmişinden bağımsız soyut ve uzamsal akıl yürütme
          </Check>
          <Check>
            <strong>Küresel yüzdelik dilim sıralaması</strong> — çocuğunuzu PISA ile aynı uluslararası ölçeğe yerleştirir
          </Check>
          <Check>
            <strong>Ücretsiz, kayıt gerekmez</strong> — tam kıyaslama değerlendirmesi bir saatten kısa sürer
          </Check>
        </ul>
        <div className="mt-6 mb-2">
          <Link href="/tr" className="inline-flex items-center gap-2 bg-[#4F46E5] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#4338CA] transition-colors">
            Ücretsiz Değerlendirmeyi Başlat
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sonuç: Bir Uyarı İşareti, Umutsuzluk Rehberi Değil</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025 sonuçları düşündürücüdür. Üç temel alanda aynı anda düşüş, &ldquo;aceleci okuma&rdquo;nın neredeyse iki katına çıkması, yapay zeka performans açığı, ergenlerin dezenformasyon karşısındaki savunmasızlığı — bir arada ele alındığında, bu bulgular temel becerileri gerçek baskı altında olan bir genç kuşağı tarif ediyor. Ancak krizi tespit eden aynı veriler neyin işe yaradığını da ortaya koyuyor: güçlü öğretmen-öğrenci ilişkileri, yüksek akademik beklentiler, derin ve eleştirel okumanın değer gördüğü bir kültür ve becerileri yer değiştirmek yerine inşa eden bir teknoloji yaklaşımı.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bir ebeveyn olarak şu anda yapabileceğiniz en güçlü eylem, ulusal istatistiklerden kendi çocuğunuzun bireysel konumuna geçmektir. PISA küresel hikâyeyi anlatır. Bilmeniz gereken kendi bölümünüzdür. Eduentry&apos;nin uyarlanabilir değerlendirmesi bir saatten kısa sürer, tamamen ücretsizdir ve çocuğunuzu PISA&apos;nın kullandığı uluslararası ölçeğe yerleştirir. Çocuğunuzun nerede durduğunu öğrendikten sonra, kaygıyla değil, kesinlikle hareket edebilirsiniz.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/pisa-nedir-cocugunuz-nasil-hazirlanir', tag: 'Rehber', title: 'PISA Nedir? 2025 Sonuçları, Türkiye Sıralaması ve Hazırlık Rehberi' },
            { href: '/tr/blog/cocugunuz-dunyada-nerede-duruyor', tag: 'Kıyaslama', title: 'Çocuğunuz Dünyada Nerede? PISA 2025 Uluslararası Kıyaslama' },
            { href: '/tr/blog/map-testi-nedir', tag: 'Rehber', title: 'MAP Testi Nedir? RIT Puanı ve PISA ile Karşılaştırma' },
            { href: '/tr/blog/cocugunuzun-guclu-zayif-yonleri-liseye-hazirlik', tag: 'Rehber', title: 'Güçlü ve Zayıf Yönler: Lise Hazırlık Rehberi' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'is-deneyimine-nasil-hazirlanilir': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Çocuğunuz yakında okul hayatını bitirip gerçek dünyanın kapısına dayanacak. Ama o kapı açıldığında ne bulacak? Günümüz iş piyasasında yalnızca diploma taşıyan adaylar giderek zorlu bir rekabet ortamıyla karşılaşıyor. İşverenler artık sadece not ortalaması değil, somut deneyim, iletişim gücü ve gerçek ortamlarda sorumluluk üstlenme becerisi arıyor. İşte tam bu noktada iş deneyimi devreye giriyor. Lise yıllarında elde edilen birkaç haftalık bile olsa anlamlı bir iş deneyimi, çocuğunuzun gelecek başvurularında onu öne çıkaran en güçlü kartlardan birine dönüşebilir.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Bir ebeveyn olarak bu süreci nasıl destekleyebileceğinizi bilmek, çocuğunuza verebileceğiniz en değerli hediyelerden biridir. Bu rehber; doğru sektörü seçmekten CV yazmaya, başvuru sürecinden deneyim sonrası adımlara kadar her aşamayı kapsamlı biçimde ele alıyor.
      </p>
      <Callout color="indigo">
        İngiltere&apos;deki üniversitelerin %78&apos;i, başvurularında iş deneyimine yer veren adayları daha güçlü değerlendirdiğini belirtmektedir.
      </Callout>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İş Deneyimi Neden Bu Kadar Önemli?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bir üniversite mülakatında öğrenciden "kendinizden bahsedin" demesi istendiğinde, en güçlü cevaplar her zaman somut deneyimlerden doğar. "Geçen yaz bir pazarlama ajansında iki hafta geçirdim ve müşteri raporlarını nasıl hazırladıklarını gözlemledim" diyen bir aday ile yalnızca "çok çalışkan ve meraklıyım" diyen bir aday arasındaki fark, seçim komitelerinin gözünde çok belirgindir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ama iş deneyiminin önemi yalnızca üniversite başvurusuyla sınırlı değil. İşte üç temel nedeni:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>
            <strong>Üniversite başvurusunda ayrışma:</strong> Rekabetçi programlara başvuran onlarca benzer not ortalamasına sahip aday arasından sıyrılmak için farklılaştırıcı bir unsura ihtiyaç vardır. Pratik deneyim, kişisel beyanınıza yazmaya değer gerçek bir hikâye kazandırır; seçim komitesine motivasyonun gerçek olduğunu kanıtlar.
          </Bullet>
          <Bullet>
            <strong>Sektör gerçekliğini erken keşfetmek:</strong> Pek çok genç, üniversiteye gidene kadar seçtiği mesleğin günlük pratiği hakkında hiçbir fikri olmadığını fark eder. Lise yıllarında yapılan iş deneyimi, çocuğunuzun "bu gerçekten benim için mi?" sorusunu çok daha erken sormasına imkân tanır — yanlış bir üniversite bölümüne yıllar ve büyük miktarda para harcamadan önce.
          </Bullet>
          <Bullet>
            <strong>Yumuşak beceriler ve özgüven:</strong> Profesyonel bir ortamda zaman yönetimi, iletişim, geri bildirim almak ve ekiple çalışmak gibi beceriler sınıfta öğrenilemez. Bu beceriler ancak gerçek iş deneyimiyle kazanılır; ve bu becerilere sahip gençler iş hayatlarına çok daha güçlü bir zemin üzerinden başlarlar.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Doğru Sektörü Nasıl Seçersiniz?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sektör seçimi, iş deneyiminin verimliliğini doğrudan belirler. Rastgele seçilmiş bir yer değil, çocuğunuzun ilgi alanları ve güçlü yönleriyle örtüşen bir alan çok daha anlamlı bir deneyim sunar. Aşağıdaki dört adımlı süreci birlikte uygulayabilirsiniz:
        </p>
        <ul className="space-y-4 mb-6">
          <Check>
            <strong>Güçlü dersleri belirleyin:</strong> Çocuğunuzun en başarılı olduğu ve en keyif aldığı dersler hangileri? Matematik ve veri analizi yeteneği güçlüyse finans veya veri odaklı roller; İngilizce ve yaratıcı yazma güçlüyse pazarlama veya medya sektörü uygun başlangıç noktaları olabilir.
          </Check>
          <Check>
            <strong>Hobileri ve kişisel ilgi alanlarını listeleyin:</strong> Teknoloji, sosyal medya, müzik, spor, girişimcilik — hangi alanlar çocuğunuzu heyecanlandırıyor? Hobiyle örtüşen bir iş deneyimi, motivasyonu çok daha yüksek tutar.
          </Check>
          <Check>
            <strong>Meslek araştırması yapın:</strong> Birlikte LinkedIn veya Glassdoor üzerinde ilgili alanların nasıl göründüğünü inceleyin. Bir veri analistinin ya da dijital pazarlamacının günlük işi ne içeriyor? Bu araştırma gerçekçi beklentiler oluşturur.
          </Check>
          <Check>
            <strong>Birden fazla seçenek belirleyin:</strong> Tek bir sektöre odaklanmak yerine 2-3 alternatif seçenek listesi oluşturun. Başvurular reddedildiğinde alternatif seçenekler moralinizin bozulmamasını sağlar.
          </Check>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bugünün en değerli iş deneyimi alanları arasında <strong>teknoloji</strong> (yazılım, web tasarım, uygulama geliştirme), <strong>iş dünyası</strong> (proje yönetimi, finans, müşteri ilişkileri), <strong>veri analitiği</strong> (Excel, raporlama, iş zekâsı) ve <strong>dijital pazarlama</strong> (sosyal medya, içerik üretimi, SEO) öne çıkmaktadır. Bu alanlarda edinilen deneyimler hem üniversite başvurularında hem de erken kariyer döneminde güçlü bir avantaj sağlar.
        </p>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Başvurmadan önce hangi sektörde güçlü olduğunu bil</p>
          <p className="text-sm text-gray-600">Sektör seçimi ve CV hazırlığını doğru bilgiyle yap — doğrulanmış staj hazırlık raporu ile.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz başla
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">CV ve Motivasyon Mektubu</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lise öğrencileri için CV yazmak, deneyim eksikliği nedeniyle zorlu görünebilir. Ama bu engel düşündüğünüzden çok daha kolay aşılabilir. Çünkü işverenler lise öğrencisinden büyük bir kariyer geçmişi beklemiyor; potansiyel, istek ve öğrenmeye açıklık arıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          İyi bir lise CV&apos;si şu bölümleri içermelidir: iletişim bilgileri, kısa bir profesyonel özet (2-3 cümle), eğitim bilgileri (okul, sınıf, öne çıkan dersler ve varsa notlar), ilgili deneyimler (gönüllülük, okul projeleri, kulüp liderliği), beceriler (hem teknik hem yumuşak beceriler) ve referanslar. CV bir sayfayı geçmemeli ve mümkünse başvurulan pozisyona göre ufak düzenlemeler yapılmalıdır.
        </p>
        <Callout color="amber">
          Motivasyon mektubunun ilk cümlesi en kritik bölümdür. &ldquo;Ben çok çalışkan bir öğrenciyim&rdquo; yerine özgün bir açılış tercih edin — örneğin neden bu sektörün sizi heyecanlandırdığını anlatan kısa ve özgün bir cümle çok daha güçlü bir ilk izlenim bırakır.
        </Callout>
        <p className="text-gray-700 leading-relaxed mt-4 mb-4">
          Motivasyon mektubu CV&apos;nin tamamlayıcısıdır; orada yazılanları tekrarlamak yerine kişiliği, motivasyonu ve bu fırsatı neden istediğinizi anlatmalıdır. Üç paragraf yeterlidir: neden bu şirket ve sektör, bu deneyimden ne öğrenmek istiyorsunuz ve bu deneyimin size nasıl katkı sağlayacağını düşündüğünüz.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Başvuru Süreci</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Başvuru sürecini üç kanalla yürütebilirsiniz. Birincisi <strong>LinkedIn</strong>: şirketlerin iş deneyimi ve staj ilanlarını yayımladığı en aktif platform. Profil oluşturmak ücretsiz ve çoğu şirket LinkedIn üzerinden başvuru kabul ediyor. İkincisi <strong>şirket web siteleri</strong>: kariyer sayfalarında özellikle lise öğrencisi iş deneyimi programlarına yer veren şirketler çok sayıda. Üçüncüsü ise <strong>okul rehberlik servisi</strong>: okulun yerel şirketlerle kurduğu köprüler sayesinde çok daha erişilebilir fırsatlar ortaya çıkabiliyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Reddedilmeler kaçınılmazdır ve sürecin doğal bir parçasıdır. Her red, CV&apos;yi ve motivasyon mektubunu gözden geçirmek için bir fırsattır. Çocuğunuzu cesaretlendirin: başarılı profesyonellerin büyük çoğunluğu kariyerlerinin başında onlarca reddiyle karşılaştığını anlatır. Kalıcılık, bu süreçte en değerli beceridir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İş Deneyimi Sırasında Neler Beklenir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İlk gün kaygısı tamamen normaldir. Yeni bir ortam, tanımadığı insanlar ve belirsizlik — bu durum her yaştan insanı gerer. Çocuğunuza şunu hatırlatın: kimse ondan ilk günden mükemmel olmasını beklemiyor. Asıl beklenti; zamanında gelmek, dikkatli dinlemek ve öğrenmeye açık olmaktır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dakiklik, profesyonel dünyada son derece önemlidir. Çocuğunuzun belirlenen saatte işte olmasını sağlayın; gecikme kaçınılmazsa önceden haber vermesini öğretin. Her gün bir not defteri taşıyıp öğrendiklerini, gözlemlediklerini ve sorularını yazması, deneyimden çok daha fazla verim almasını sağlar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ebeveyn olarak sizi düşündürecek anlar mutlaka olacak. "Bugün sıkıcıydı" ya da "kimse benimle konuşmadı" gibi şikâyetler gelebilir. Bu anlarda aşırı müdahaleci olmak yerine dinleyin, sonra birlikte bir sonraki gün için küçük bir strateji geliştirin. Sorun ciddi değilse sabır göstermesini destekleyin.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İş Deneyimi Sonrasında</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İş deneyiminin değeri, deneyimin son günüyle bitmez. Deneyim tamamlandıktan sonraki adımlar, çoğu zaman deneyimin kendisi kadar önemlidir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Deneyim bitişinin hemen ardından çalıştığı kişilere kişiselleştirilmiş bir teşekkür e-postası göndermek, çocuğunuzun profesyonel izlenimini güçlü tutar. Bu e-postada ne öğrendiğini, hangi deneyimin en değerli olduğunu ve gelecekte bu alanla bağını sürdürmek istediğini kısaca belirtmesi yeterlidir.
        </p>
        <Callout color="emerald">
          Teşekkür e-postası, öğrencilerin %90&apos;ının atladığı ama fark yaratan bir adımdır. Bu küçük jestle çocuğunuz, geri kalan %10&apos;un içinde yer alır ve akılda kalır.
        </Callout>
        <p className="text-gray-700 leading-relaxed mt-4 mb-4">
          LinkedIn profiline deneyimi eklemesi, bir referans mektubu talep etmesi ve CV&apos;sini güncellemesi bu sürecin diğer önemli adımlarıdır. Deneyim sırasında tanıştığı kişilerle bağlantı kurmak, ileride kariyer yolculuğuna gerçek bir katkı sağlayabilir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sonuç</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuzun iş deneyimine hazırlanması, onun gelecekteki özgüveninin, kariyer vizyonunun ve başarısının temel taşlarından birini döşemektir. Bu süreç bazen çetrefilli, bazen hayal kırıklığı yaratıcı olabilir — ama her adım bir öğrenme fırsatıdır. Ebeveyn olarak yapabileceğiniz en güçlü şey; süreci birlikte planlamak, yanında olmak ve başardığı her küçük adımı büyük bir gönülle kutlamaktır. Çünkü bugün attığı bu adımlar, yarın onu gerçekten farklı bir yere taşıyacak.
        </p>
      </section>
    </>
  ),

  'is-hayatina-hazir-misin': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        &ldquo;Çocuğum daha çok küçük, staj için erken&rdquo; — bu cümleyi pek çok ebeveynden duyuyoruz. Anlaşılır bir düşünce. Ama veriler çok farklı bir hikâye anlatıyor. İş hayatına hazırlık, üniversite mezuniyetiyle başlayan bir süreç değil; lise yıllarında şekillenen, birikimli bir yolculuktur. Ve bu yolculuğa erken başlayan gençler, ileride çok daha güçlü bir konumdan işe başlıyorlar.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Bu rehber, çocuğunuzun gerçekten staja hazır olup olmadığını anlamak ve hazır değilse nasıl hazırlanacağını planlamak için tasarlandı. Hem pratik göstergeler hem de ebeveyn olarak alabileceğiniz somut adımlar içeriyor.
      </p>
      <Callout color="indigo">
        Staj deneyimi olan lise mezunları, iş hayatlarının ilk iki yılında %40 daha yüksek maaş almaktadır.
      </Callout>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Hazır Olmanın 5 Göstergesi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj hazırlığı yalnızca akademik başarıyla ölçülmez. Aşağıdaki beş göstergeyi değerlendirmek için çocuğunuzu yakından gözlemleyin:
        </p>
        <ul className="space-y-4 mb-6">
          <Check>
            <strong>Zaman yönetimi:</strong> Ev ödevlerini ve okul projelerini kendi başına takip edebiliyor mu? Randevularını veya etkinliklerini hatırlıyor mu? Bu, profesyonel bir ortamda son derece değerli bir beceridir. Ebeveyn ipucu: Onu her küçük şeyde hatırlatmak zorunda kalıyor musunuz? Bu yanıt size çok şey söyler.
          </Check>
          <Check>
            <strong>Duygusal dayanıklılık:</strong> Bir ders sınavında veya proje sunumunda olumsuz geri bildirim aldığında nasıl tepki veriyor? Eleştiriyle yüzleşmek ve yıkılmadan devam edebilmek iş ortamlarının temel gereksinimidir. Ebeveyn ipucu: Küçük başarısızlıklardan nasıl toparlandığını gözlemleyin — bu, staj sırasında karşılaşacağı zorlukları da aşabileceğinin işaretidir.
          </Check>
          <Check>
            <strong>İletişim becerisi:</strong> Tanımadığı yetişkinlerle rahatça konuşabiliyor mu? E-posta yazabilir mi, telefon görüşmesi yapabilir mi? Ebeveyn ipucu: Bir randevu almak veya bir soru sormak gibi günlük görevleri kendiniz mi yapıyorsunuz, yoksa onu yönlendiriyor musunuz? Bağımsız iletişim becerisini erken geliştirmek çok önemlidir.
          </Check>
          <Check>
            <strong>Sorumluluk bilinci:</strong> Söz verdiği şeyleri yapıyor mu? Bir sorumluluğu üstlendiğinde sonuna kadar götürüyor mu? Bu, iş ortamlarında güvenilirliğin temel göstergesidir. Ebeveyn ipucu: Okul kulüplerinde, takım sporlarında veya aile içi görevlerde gösterdiği kararlılık bu becerinin habercisidir.
          </Check>
          <Check>
            <strong>Büyüme zihniyeti:</strong> Bilmediği bir şeyle karşılaştığında merak mı ediyor yoksa korkuyor mu? Yeni beceriler öğrenmekten zevk alıyor mu? Büyüme zihniyeti olan gençler staj ortamlarında çok daha hızlı ilerler. Ebeveyn ipucu: &ldquo;Bilmiyorum ama öğrenebilirim&rdquo; cümlesi onun için doğal bir tepki mi?
          </Check>
        </ul>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Hangi alana yatkın olduğunu önce ölç</p>
          <p className="text-sm text-gray-600">İlgi profili + domain bilgisi değerlendirmesi — çocuğunuzun hangi staj türüne en hazır olduğunu verilerle görün.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          İz uyum testi
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Hangi Staj Türü Uygun?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Her çocuk farklı bir profille staj arayışına girer. Aşağıdaki alanlardan hangisinin çocuğunuza daha uygun olduğuna birlikte karar verebilirsiniz:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>
            <strong>Teknoloji:</strong> Yazılım, uygulama geliştirme, web tasarım veya bilişim sistemleri. Çocuğunuz buna uygun olabilir eğer: ekran başında saatlerce keyifle vakit geçiriyor, bir şeylerin &ldquo;nasıl çalıştığını&rdquo; merak ediyor veya kendi başına küçük projeler deniyor.
          </Bullet>
          <Bullet>
            <strong>İş dünyası:</strong> Proje koordinasyonu, müşteri ilişkileri, finans, insan kaynakları. Çocuğunuz buna uygun olabilir eğer: organize olmayı seviyor, insanlarla iletişim kurmaktan keyif alıyor ve büyük resmi görmek istiyor.
          </Bullet>
          <Bullet>
            <strong>Veri ve analitik:</strong> Veri analizi, raporlama, iş zekâsı araçları. Çocuğunuz buna uygun olabilir eğer: sayılarla rahat bir ilişkisi var, kalıplar ve örüntüler fark etmekten zevk alıyor ve Excel veya benzer araçlara ilgi duyuyor.
          </Bullet>
          <Bullet>
            <strong>Dijital pazarlama:</strong> Sosyal medya yönetimi, içerik üretimi, SEO, e-posta kampanyaları. Çocuğunuz buna uygun olabilir eğer: yaratıcı bir sesi var, sosyal medyayı iyi anlıyor ve insanları etkilemek için hikâye anlatmayı seviyor.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Hazırlık Sürecinde Ebeveynin Rolü</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ebeveyn desteği, staj sürecinde belirleyici bir fark yaratır. Ama bu desteğin nasıl sunulduğu en az ne kadar sunulduğu kadar önemlidir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Yapılacaklar:</strong> Birlikte hedef belirleyin. Hangi sektör, hangi şirketler, hangi zaman dilimi? Sürecin her aşamasında yanında olun — sorularını dinleyin, geri bildirimlerinizi paylaşın. Deneyim boyunca düzenli kısa sohbetler yapın: "Bugün ne öğrendin?" sorusu her şeyi değiştirir.
        </p>
        <Callout color="amber">
          En büyük hata, başvuruyu ebeveynin yazmasıdır. CV ve motivasyon mektubu çocuğun sesi ve diliyle yazılmalıdır — ne kadar mükemmel olmasa da. Kendi kelimeleriyle yazan çocuk, bir gün kendi kararlarını da verebilecek.
        </Callout>
        <p className="text-gray-700 leading-relaxed mt-4 mb-4">
          <strong>Yapılmayacaklar:</strong> Her adımı kontrol etmeye çalışmak. Reddedildiğinde hemen şirketi aramak. Çocuğun adına konuşmak veya karar vermek. Staj sürecinin en büyük kazanımlarından biri bağımsızlık duygusudur — ve bu yalnızca bağımsız hareket etmeyle kazanılır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Değerlendirme: Çocuğunuz Nerede Duruyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Hazırlık düzeyini nesnel olarak ölçmek, sezgilerden çok daha güvenilir bir başlangıç noktası sunar. Çocuğunuzun staja ne kadar hazır olduğunu değerlendirmek için dört temel boyutu göz önünde bulundurmanız gerekir: aptitude (genel düşünme ve problem çözme kapasitesi), domain bilgisi (hedef sektörle ilgili temel kavramlar), iletişim becerileri ve işyeri tutumları.
        </p>
        <Callout color="emerald">
          Eduentry&apos;nin adaptif değerlendirmesi bu dört boyutu 34 soru ve yaklaşık 20 dakikayla ölçer; her çocuk için kişiselleştirilmiş bir staj hazırlık raporu sunar. Güçlü yönler ve gelişim alanları net biçimde görünür — böylece hazırlığı rastgele değil, hedefe yönelik planlayabilirsiniz.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Reddedilme Korkusunu Yenmek</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj başvurularında red, istisnai değil kuraldır. Çoğu pozisyon için onlarca başvuru gelir ve pek çoğu yanıtsız kalır. Bu gerçeği çocuğunuzla dürüstçe paylaşmak, hayal kırıklıklarına hazırlıklı olmasını sağlar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dünyanın en başarılı iş insanlarının biyografilerine bakıldığında, hepsinin bir ortak noktası var: erken dönemde ciddi redlerle yüzleştiler ve bu redleri birer öğrenme fırsatına dönüştürdüler. Reddedilen her başvuru, bir sonrakini güçlendirmek için değerli bir veriye dönüşür: CV&apos;de ne değiştirilmeli, motivasyon mektubu nasıl geliştirilmeli, başvuru yapılan şirketlerin listesi genişletilmeli mi?
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuzu bu süreçte motive tutmak için küçük başarıları büyük kutlamalarla karşılayın. Davet aldığı bir mülakat, yanıt veren bir şirket, geri bildirim içeren bir ret e-postası — bunların hepsini ilerleme olarak çerçevelendirin. Çünkü gerçekten öyleler.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İlk Günden Kalıcı İzlenim Bırakmak</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj kazanıldıktan sonra esas iş başlar: kalıcı ve olumlu bir izlenim bırakmak. Bunun için çocuğunuza şu temel prensipleri hatırlatın:
        </p>
        <ul className="space-y-4 mb-6">
          <Check>
            <strong>Dakiklik:</strong> Her zaman belirlenen saatten 5-10 dakika erken gelin. Profesyonel dünyada dakiklik güvenilirliğin ilk göstergesidir.
          </Check>
          <Check>
            <strong>Kıyafet:</strong> Önceden ortamı araştırın ve uygun giyinin. Tereddüt ettiğinizde daha resmi tercih etmek her zaman daha güvenlidir.
          </Check>
          <Check>
            <strong>Beden dili:</strong> Göz teması kurun, sıkı el sıkışın, telefonu cebinizde tutun. Fiziksel dil, kelimelerin söylemediği şeyleri anlatır.
          </Check>
          <Check>
            <strong>Proaktiflik:</strong> Bir görev tamamlandığında "başka yardımcı olabileceğim bir şey var mı?" diye sorun. Kendi başına iş arayanlar, her ortamda öne çıkar.
          </Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sonuç</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuz iş hayatına hazır mı? Belki tam olarak değil. Ama bu tamamen normal — ve bu rehberdeki adımlarla o hazırlığı birlikte inşa edebilirsiniz. Staj süreci bir hedefe ulaşmak değil, bir karakteri şekillendirmektir. Sorumluluk, dayanıklılık, iletişim ve öğrenme isteği — bunlar sınıfta değil, gerçek iş ortamlarında kazanılır. Ve bu yolculukta yanlarında olan ebeveynler, çocuklarına en kalıcı hediyeyi vermiş olur.
        </p>
      </section>
    </>
  ),

  'erken-yasta-is-tecrubesi-kazanmak': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Çocuğunuz her gün okula gidiyor, ödevlerini yapıyor, sınavlara hazırlanıyor. Ama günümüz iş piyasasında diploma artık tek başına yeterli değil. İşverenler benzer eğitim seviyesine sahip adaylar arasında seçim yaparken giderek daha fazla iş tecrübesine bakıyor. Ve bu tecrübeye erken yaşta başlamak, ileride açık bir avantaja dönüşüyor.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Bu rehber, erken yaşta iş tecrübesi kazanmanın neden bu kadar önemli olduğunu, hangi adımlarla başlanabileceğini ve ebeveyn olarak bu süreçte nasıl bir yol arkadaşı olabileceğinizi ele alıyor.
      </p>
      <Callout color="indigo">
        LinkedIn verilerine göre işverenler, aynı eğitim seviyesindeki adaylar arasında seçim yaparken %67 oranında iş tecrübesine öncelik vermektedir.
      </Callout>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Erken Başlamanın 4 Büyük Avantajı</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Pek çok ebeveyn çocuğunun iş tecrübesine "zamanı gelince" başlamasının daha doğru olduğunu düşünür. Ama araştırmalar ve gerçek dünya deneyimleri bunun aksini gösteriyor. İşte erken başlamanın dört büyük avantajı:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>
            <strong>Üniversite başvurusunda somut hikâye:</strong> Üniversite kişisel beyanları (personal statement), başvurucuların kalabalıktan ayrışmasının en kritik aracıdır. İş tecrübesi olan bir öğrenci, somut gözlemler ve gerçek deneyimlerden beslenen özgün bir hikâye anlatabilir. &ldquo;Bu alanı seçiyorum çünkü geçen yaz bir teknoloji şirketinde iki hafta geçirdim ve veri analizinin şirket kararlarını nasıl şekillendirdiğini bizzat gördüm&rdquo; — bu cümle, &ldquo;bu alanı seviyorum çünkü ilgi çekici buluyorum&rdquo; cümlesinden çok daha güçlüdür.
          </Bullet>
          <Bullet>
            <strong>Sektör netliği:</strong> Lise yıllarında iş tecrübesi edinen gençler, üniversite bölümü seçerken çok daha bilinçli kararlar alıyor. &ldquo;Muhasebe yapmak istiyorum&rdquo; ile &ldquo;Bir muhasebe firmasında iki hafta geçirdim, gerçek iş nasıl görünüyor biliyorum ve hâlâ bu alanda ilerlemek istiyorum&rdquo; arasındaki fark, yıllarca doğru yolda ilerleme ile yanlış bölümde vakit kaybetme arasındaki farktır.
          </Bullet>
          <Bullet>
            <strong>Network:</strong> Profesyonel bağlantılar lise yıllarında kurulmaya başlandığında, üniversiteye gelindiğinde anlamlı bir ağ zaten oluşmuştur. Bu ağ; tavsiye mektubu isteği, staj fırsatlarına erişim ve kariyer tavsiyesi açısından değer biçilmez bir kaynaktır.
          </Bullet>
          <Bullet>
            <strong>Özgüven birikimi:</strong> Her iş deneyimi, çocuğun &ldquo;bunu yapabilirim&rdquo; hissini güçlendirir. Tanımadığı ortamlara adım atma, sorular sorma, görevleri tamamlama — bu deneyimler birikir ve zaman içinde gerçek bir özgüven zemini oluşturur. Bu özgüven okul notlarından değil, gerçek deneyimden doğar.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Türk Aileler İçin: Kültürel Engeller</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türk aileler arasında yaygın bir inanç var: &ldquo;Çocuk önce okusun, iş sonra gelir.&rdquo; Bu bakış açısı akademik başarıya verilen yüksek değeri yansıtıyor ve saygıdeğer. Ama küresel iş piyasasının bugünkü gerçeklikleriyle tam olarak örtüşmüyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Günümüz işverenleri, yalnızca iyi not almış değil; aynı zamanda bir iş ortamında nasıl davranacağını, nasıl iletişim kuracağını ve nasıl sorumluluk üstleneceğini gösteren adaylar arıyor. Bu beceriler sınıfta öğrenilmiyor. Ve bu becerileri geliştirmek için erken yaşta iş deneyimi en etkili araç.
        </p>
        <Callout color="amber">
          Türk aileler çocuklarını akademik açıdan en iyi şekilde destekleme eğilimindedir — bu çok değerli. Aynı desteği kariyer keşfine de yönlendirmek, çocuğun önünü çok daha net açar. Akademik başarı ile pratik deneyim birbirinin rakibi değil, tamamlayıcısıdır.
        </Callout>
        <p className="text-gray-700 leading-relaxed mt-4 mb-4">
          İngiltere&apos;deki pek çok Türk aile, çocuklarının yabancı bir kültürde iş tecrübesi edinmesinin ekstra zorluklar içerdiğini düşünüyor. Oysa özellikle dijital pazarlama ve yazılım gibi alanlarda uzaktan staj imkânları bu engeli büyük ölçüde ortadan kaldırıyor. Çocuğunuz evden, kendi güvenli ortamından başlayarak uluslararası bir deneyim kazanabilir.
        </p>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Erken başlamanın en somut ilk adımı</p>
          <p className="text-sm text-gray-600">Ücretsiz değerlendirme — hangi alan için ne kadar hazır olunduğunu ve nereden başlanması gerektiğini gösterir.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          İlk adımı at
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Adım Adım Başlangıç Planı</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yaşa göre uygun iş tecrübesi adımları şöyle planlanabilir:
        </p>
        <ul className="space-y-4 mb-6">
          <Check>
            <strong>12-13 yaş:</strong> Gönüllü çalışmalar ve okul projeleri. Bir hayır kurumuna, okul kulübüne veya topluluk etkinliğine katkıda bulunmak. Sorumluluk bilinci ve zaman yönetiminin temelini atmak için mükemmel bir başlangıç.
          </Check>
          <Check>
            <strong>14 yaş:</strong> Birleşik Krallık&apos;ta yasal olarak staj başvurularının kabul edildiği yaş. Küçük yerel işletmeler, aile tanıdıkları veya okul koordineli programlar bu dönemin başlangıç noktasıdır.
          </Check>
          <Check>
            <strong>15 yaş:</strong> Daha yapılandırılmış iş deneyimi programları. Year 10 okulları genellikle bu dönemde koordineli iş deneyimi haftaları düzenler. Uzaktan ve sanal iş deneyimi platformlarını da bu dönemde keşfetmeye başlayın.
          </Check>
          <Check>
            <strong>16 yaş:</strong> Daha ciddi staj başvuruları. Şirket web siteleri, LinkedIn ve staj platformları üzerinden doğrudan başvuru. CV ve motivasyon mektubu artık standart bir araç haline gelmeli.
          </Check>
          <Check>
            <strong>17-18 yaş:</strong> Yaz stajları ve daha uzun süreli programlar. Üniversite başvurusu için kişisel beyana yazılacak güçlü deneyimler bu dönemde biriktirilir. Referans mektupları talep etmek ve LinkedIn ağını büyütmek bu aşamanın temel hedefleridir.
          </Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dijital Dünyada Staj Fırsatları</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Teknolojinin sunduğu en büyük fırsatlardan biri, coğrafi sınırların artık iş tecrübesi önünde bir engel olmamasıdır. Uzaktan stajlar, özellikle dijital ve yaratıcı sektörlerde lise öğrencilerine dünya genelinde fırsatlar sunuyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Aşağıdaki platformları birlikte inceleyin:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>
            <strong>LinkedIn:</strong> Şirketlerin iş deneyimi ve staj ilanlarının en geniş çeşitliliğe sahip platformu. &ldquo;Work experience&rdquo; veya &ldquo;internship&rdquo; arama terimleriyle başlayın; &ldquo;Remote&rdquo; filtresiyle uzaktan fırsatları bulun.
          </Bullet>
          <Bullet>
            <strong>Indeed:</strong> Ücretli ve ücretsiz staj ilanları için geniş bir veritabanı. Lise öğrencisi filtresiyle arama yapmak işe arama sürecini hızlandırır.
          </Bullet>
          <Bullet>
            <strong>Springpod:</strong> Özellikle Birleşik Krallık&apos;ta lise öğrencilerine yönelik sanal iş deneyimi programları sunan bir platform. Büyük şirketlerin yapılandırılmış programlarına erişim imkânı sağlar.
          </Bullet>
          <Bullet>
            <strong>Şirket web siteleri:</strong> Hedeflediğiniz şirketlerin kariyer sayfalarını doğrudan inceleyin. Pek çok şirket, web sitelerinde lise öğrencilerine yönelik programları ayrıca listeler.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ebeveyn Olarak Yol Arkadaşı Olmak</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuzun iş tecrübesi yolculuğunda üstlenebileceğiniz en değerli rol, rehber olmaktır — kontrolcü değil. Bu iki kavram arasındaki fark hayati önemdedir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Rehber ebeveyn: yönlendiren, sorular soran, seçenekleri birlikte değerlendiren, başarısızlıkları normalleştiren ve her adımı destekleyen kişidir. Kontrolcü ebeveyn ise başvuruları yazan, kararları veren, her şeyi takip eden ve çocuğun bağımsız hareket alanını daraltan kişidir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Günlük konuşmalarınızda &ldquo;nasıldı?&rdquo; yerine &ldquo;ne öğrendin?&rdquo; sorusunu tercih edin. Bu küçük fark, deneyimi bir rutinden gerçek öğrenmeye dönüştürür. Çocuğunuz hem ne yaptığını hem de bu deneyimin ona ne kattığını düşünmeye başlar.
        </p>
        <Callout color="emerald">
          Küçük günlük başarıları büyük coşkuyla kutlayın. İlk e-postayı göndermek, ilk mülakat davetini almak, ilk iş gününü tamamlamak — bunlar gerçek dönüm noktalarıdır. Bu kutlamalar çocuğunuza &ldquo;bu süreçte seninleyim ve başarılarını görüyorum&rdquo; mesajını verir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Değerlendirme ile Doğru Başlamak</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Doğru başlamak, her şeyi değiştirir. Çocuğunuzun güçlü yönlerini, hangi sektöre yatkın olduğunu ve hazırlık düzeyini nesnel olarak ölçmek, süreci rastlantılara bırakmak yerine hedefli bir şekilde planlamanızı sağlar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry&apos;nin adaptif değerlendirmesi dört boyutu ölçer: genel düşünme ve problem çözme kapasitesi (aptitude), hedef sektörle ilgili temel bilgi düzeyi (domain knowledge), iletişim becerileri ve işyeri tutumları. 20 dakika ve 34 soru sonunda kişiselleştirilmiş bir staj profili çıkar — hangi sektör en uygun, güçlü yönler neler, neyin üzerinde çalışılması gerekiyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sonuç</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Erken yaşta iş tecrübesi kazanmak, çocuğunuza diploma yerine gerçek bir avantaj kazandırır. Bu yolculuk bazen karmaşık, bazen hayal kırıklığı yaratıcı olabilir — ama her adım bir birikim, her deneyim bir kazanımdır. Bugün atmaya karar verdiğiniz ilk adım, ileride çocuğunuzun büyük bir minnetle hatırlayacağı en önemli kararlardan biri olabilir. Ve başlamak için her zaman doğru zaman, bugündür.
        </p>
      </section>
    </>
  ),

  'pisa-2025-work-experience-student-readiness': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        OECD, 2025 yılında yayımladığı PISA raporunda küresel eğitim sistemi için ciddi bir uyarı niteliği taşıyan veriler sundu. 91 ülkede 760.000&apos;den fazla öğrencinin katıldığı bu değerlendirme, okuma, matematik ve fen bilimlerinde şimdiye kadar kaydedilen en düşük OECD ortalama puanlarını ortaya koydu. Akademisyenler, politika yapıcılar ve ebeveynler bu sonuçların nedenlerini tartışırken, veriler içinde gizlenen başka bir hikâye dikkat çekiyor: gerçek dünyayla erken yaşta temas kuran öğrenciler, yalnızca sınıf notlarına odaklananlara kıyasla çok daha güçlü bir zemine sahip.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Sınav puanlarının düşmesine ebeveynlerin verdiği refleks yanıt çoğunlukla akademik baskıyı artırmak oluyor: daha fazla ders, daha fazla ödev, daha fazla sınav pratiği. Ancak PISA 2025 verileri farklı bir yönü işaret ediyor. Asıl sorun, öğrencilerin ezberlediği bilgi miktarı değil; bu bilgiyi gerçek bağlamlarda kullanma kapasitesinin giderek zayıflaması. Ve bu kapasiteyi geliştirecek en etkili ortam sınıf değil, iş dünyasıdır.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA 2025 Ne Buldu?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025&apos;in bulguları sadece akademik bir düşüşü değil, derinleşen bir yapısal krizi yansıtıyor. 2015&apos;ten 2025&apos;e okuma puanları 28 puan, matematik puanları ise 22 puan geriledi. Her 30–40 PISA puanı yaklaşık bir yıllık okul eğitimine eşdeğer olduğu düşünüldüğünde, bu kayıp son derece önemli. Küresel ölçekte bakıldığında, ortalama bir OECD öğrencisi bugün on yıl öncesine kıyasla neredeyse bir okul yılı kadar geride.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Rapordaki bir başka dikkat çekici veri &ldquo;aceleci okuma&rdquo; oranlarıyla ilgili. İçeriği yeterince anlamadan hızla tarayan öğrencilerin oranı 2018&apos;den 2025&apos;e yaklaşık iki katına çıktı: yüzde 4,5&apos;ten yüzde 9&apos;a. Bu, derin düşünme ve analitik okuma becerilerinde ciddi bir erozyon anlamına geliyor. Yüzeysel işleme yetenekleri gelişirken gerçek anlama kapasitesi körleşiyor.
        </p>
        <Callout color="indigo">
          <strong className="text-indigo-900">Temel veri:</strong> PISA 2025 — 91 ülkede 760.000 öğrenci, 33 milyon 15 yaşındakiyi temsil eden örneklem. Okuma&apos;da 28 puan, Matematik&apos;te 22 puanlık on yıllık gerileme. OECD ülkelerinde tüm zamanlara ait en düşük ortalama puanlar.
        </Callout>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yapay zeka kullanımıyla ilgili bulgular da önemli. Ödev süreçlerinde yapay zekayı özetleme, taslak oluşturma veya araştırma gibi amaçlarla kullanan öğrenciler, kullanmayanlara kıyasla fen bilimlerinde yaklaşık 20 puan daha düşük puan aldı. Bu fark yaklaşık bir yıllık okul eğitimine denk geliyor. Öte yandan genel öğrenme amacıyla yapay zeka kullanan öğrencilerde benzer bir olumsuz etki gözlemlenmedi; bu da kritik noktanın yapay zekanın kendisi değil, öğrenme sürecini kısa devre yapmasına izin vermek olduğuna işaret ediyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye için de özel bir not düşmek gerekiyor: ülkemiz 2022&apos;den bu yana fen bilimlerinde ölçülebilir bir gelişme kaydetti. Bu, doğru politika müdahalelerinin sonuç verdiğini ve Türk öğrencilerin zorluğun üstesinden gelebileceğini gösteren önemli bir veri. Küresel düşüşün ortasında bu olumlu trend, umudu canlı tutmak açısından anlamlı.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Üst performans sergileyen ülkeler listesi ise alışılmış şüphelilerden oluşuyor: Çin&apos;in katılımcı bölgeleri (BŞCZ), Singapur, Estonya, Japonya, Kore ve İngiltere. Bu ülkelerin ortak paydası yalnızca yoğun akademik hazırlık değil; problem çözme, eleştirel düşünme ve uygulamalı öğrenmeye verdikleri ağırlık.
        </p>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">İşverenlerin aradığı becerilere ne kadar yakınsın?</p>
          <p className="text-sm text-gray-600">Aptitude, domain bilgisi, iş yeri becerileri — standart bir değerlendirmede nerede durduğunu şimdi gör.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Hazırlık skorunu öğren
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">İşverenler Hangi Becerileri İstiyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA temelde ölçülebilir bilişsel becerileri değerlendiriyor: matematiksel akıl yürütme, okuma anlama, bilimsel okuryazarlık. Ancak iş dünyasının talep ettiği beceriler bu üçgen üzerine inşa edilmiş çok daha geniş bir mimari. Dünya Ekonomik Forumu&apos;nun 2025 İş&apos;in Geleceği raporu, işverenlerin en kritik olarak değerlendirdiği becerileri şu şekilde sıralıyor: analitik düşünme, yaratıcı problem çözme, eleştirel değerlendirme, dayanıklılık ve uyum yeteneği, liderlik, merak ve öğrenmeye açıklık.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu becerilerin ortak özelliği dikkat çekici: hiçbiri sınıfta pasif bir şekilde oturarak öğrenilemez. Bunlar, gerçek kararlar alınarak, gerçek geri bildirim alınarak ve gerçek sonuçlarla yüzleşilerek geliştirilen beceriler. PISA&apos;nın ölçtüğü matematiksel akıl yürütme yeteneği, iş yerindeki karar alma becerisi için gerekli ama yeterli değil. Eksik olan köprü, gerçek dünya deneyimi.
        </p>
        <Callout color="amber">
          <strong className="text-amber-900">Düşündürücü veri:</strong> Öğrencilerin yalnızca %46&apos;sı hem bilgi kaynaklarını eleştirel biçimde sorguluyor hem de bilimi güveniyor. Bu oran, bilgi okuryazarlığının — işverenlerin en çok aradıkları becerilerden biri — ne kadar zayıf olduğunu gözler önüne seriyor.
        </Callout>
        <p className="text-gray-700 leading-relaxed mb-4">
          Confederation of British Industry&apos;nin yıllık işveren anketleri bir on yıl boyunca tutarlı bir mesaj veriyor: iş deneyimi, işe alım kararlarında derece sınıfından, üniversite markasından ve hatta A-level notlarından daha belirleyici bir faktör. İşverenlerin aradığı, not defterinde parlayan öğrenci değil; gerçek bir ortamda gerçek bir sorunu çözebilecek insan.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Erken İş Deneyimi Neden Her Şeyi Değiştirir</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Erken yaşta iş deneyiminin faydalarını belgeleyen araştırma literatürü artık tartışılmaz bir kütleye ulaştı. Education and Employers kuruluşunun 20.000&apos;den fazla genci kapsayan boylamsal çalışması en çarpıcı veriyi sunuyor: 16 yaşından önce dört veya daha fazla anlamlı işveren teması yaşayan öğrencilerin 19 yaşında NEET (Eğitim, İstihdam veya Mesleki Eğitim Dışı) olma olasılığı, bu deneyimden yoksun akranlarına kıyasla beş kat daha düşük.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu dramatik farkın ardında ne var? Mekanizma birkaç kanaldan işliyor. Birincisi, öz-yeterlilik: gerçek bir iş ortamında gerçek bir görevi tamamlayan öğrenci, kendi kapasitesine dair somut kanıt biriktiriyor. Bu, sınıf notlarının veremeyeceği türde bir özgüven inşa ediyor. İkincisi, kariyer netliği: bir alanda fiilen çalışmak, o alanın kendine uygun olup olmadığını doğrudan deneyimle anlamayı sağlıyor. Bu netlik, üniversite bölüm seçiminde kritik yanlışları önlüyor. Üçüncüsü, profesyonel ağ: erken başlanan iş deneyimi, zaman içinde değer kazanan bağlantılar, referanslar ve bir sicil oluşturuyor.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>16 yaşından önce dört veya daha fazla işveren teması yaşayan öğrenciler <strong>19 yaşında NEET olma olasılığı 5 kat daha düşük</strong> (Education and Employers, 2018).</Bullet>
          <Bullet>İngiliz mezun işe alım yetkililerinin <strong>%73&apos;ü</strong> iş deneyimini mülakatta en önemli farklılaştırıcı olarak değerlendiriyor (Prospects, 2022).</Bullet>
          <Bullet>Staj deneyimi olan öğrencilerin <strong>mezuniyetten önce iş teklifi alma oranı %70 daha yüksek</strong> (NACE, 2020).</Bullet>
          <Bullet>Yapılandırılmış yerleştirmeler, kontrol grubuna kıyasla ölçülebilir biçimde daha güçlü <strong>yürütücü işlev gelişimi</strong> üretiyor (Developmental Psychology, 2020).</Bullet>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">Araştırma sonucu:</strong> Lise döneminde işveren katılımı, hem eğitimdeki sürekliliğin hem de erken kariyer başarısının en güçlü tek öngörücülerinden biri — pek çok okul içi müdahaleyi geride bırakıyor.
        </Callout>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Çocuğunuz gerçek iş hayatına ne kadar hazır?</p>
          <p className="text-sm text-gray-600">PISA akademik becerileri ölçer — staj değerlendirmemiz iş yeri hazırlığını ölçer. İkisi birlikte tam bir tablo verir.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          İş yeri hazırlık testi
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bağlılık Krizi ve Gerçek Çalışma Hayatı</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025&apos;in belki de en umut verici verisi bağlılıkla ilgili: öğrencilerin %76&apos;sı okula ait hissediyor. Bu, insan bağlantısının hâlâ güçlü olduğunu gösteriyor. Ancak aynı öğrenciler giderek daha az şeyi merak ediyor, giderek daha az şeyle derin biçimde ilgileniyor. Yüzeysel bilgi edinme çoğalırken merak ve keşif azalıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu paradoksu çözmenin en güçlü yollarından biri, öğrencilere öğrendiklerinin neden önemli olduğunu fiilen göstermek. Matematik formüllerini ezberleyen bir öğrenci, aynı formülleri gerçek bir veri analizinde kullandığında bambaşka bir anlama uyanıyor. İletişim derslerinde öğrenilen kavramlar, gerçek bir iş yerindeki toplantıda anlık uygulanma gerektirdiğinde somutlaşıyor. İş deneyimi, sınıfta öğrenilenlerin neden önemli olduğunu göstermenin en güçlü mekanizması.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          CIPD&apos;nin 2023 <em>Early Careers</em> raporu, dayanıklılığı işverenlerin okul mezunlarında ve birinci sınıf üniversite öğrencilerinde en sık eksik gördükleri özellik olarak belirledi. Dayanıklılık, belirsizlikle başa çıkabilme, planlar işe yaramadığında pes etmeme ve gerçek geri bildirimden ders çıkarma kapasitesi — bunlar sınıfta değil, gerçek iş ortamlarında gelişen özellikler. Eğitim sistemi bu becerileri ne kadar az üretirse, iş dünyası onları dışarıda bulmakta o kadar zorlanıyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">En Kritik Yaş Penceresi: 14–16</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Gelişim araştırmacıları, erken yaşta iş deneyimi için optimal pencere konusunda dikkat çekici bir fikir birliği içinde: 14–16 yaş. Bu pencere birkaç nedenden dolayı kritik önem taşıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Birincisi, beyin gelişimiyle örtüşüyor. Prefrontal korteks — planlama, dürtü kontrolü, risk değerlendirmesi ve hedef yönelimli davranıştan sorumlu bölge — ergenlik döneminde en yüksek esneklik kapasitesinde. Bu dönemde profesyonel bir ortamın talepleriyle karşılaşmak, yürütücü işlev becerilerini güçlendiriyor. <em>Developmental Psychology</em> dergisinde (2020) yayımlanan araştırma, lise yıllarında yapılandırılmış profesyonel ortamlara maruz kalan ergenlerin ölçülebilir biçimde daha güçlü yürütücü işlev performansı sergilediğini ve bu etkinin 14–16 yaş başlangıcında en belirgin olduğunu ortaya koydu.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          İkincisi, zaman avantajı sağlıyor. 15 yaşında anlamlı bir yerleştirme tamamlayan öğrenci, UCAS başvurusuna iki haftalık deneyimle değil iki yıllık belgelenmiş ve yansıtılmış deneyimle ulaşıyor. Bu, kabul ekiplerinin gördüğü en güçlü farklılaştırıcılardan biri.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Üçüncüsü, kimlik oluşumuyla örtüşüyor. Erik Erikson&apos;ın kimlik teorisi 12–18 yaşını, bireylerin benlik duygularını ve gelecek yönelimlerini aktif olarak inşa ettiği dönem olarak tanımlıyor. Bu pencerede profesyonel dünyayla kurulan temas, kariyere dair sorulara soyut değil somut yanıtlar üretiyor. &ldquo;Bu alan bana uyuyor mu?&rdquo; sorusunun yanıtını doğrudan deneyimle almak, sonradan yaşanabilecek maliyetli yön değişikliklerini önlüyor.
        </p>
        <Callout color="indigo">
          <strong className="text-indigo-900">Gelişim penceresi:</strong> 14–16 yaş, hem nörobilimsel açıdan hem de kimlik oluşumu açısından profesyonel deneyimin en yüksek dönüşüm değeri ürettiği dönem. Bu pencerede başlamak, 17–18 yaşında başlamaktan ölçülebilir biçimde daha güçlü sonuçlar üretiyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA 2025 Aileler İçin Ne Anlama Geliyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025&apos;i okuyan bir ebeveyn için ilk tepki paniğe kapılmak veya çocuğuna daha fazla ders aldırmak olabilir. Ancak veriler bu yanıtın işe yaramayacağına işaret ediyor. Düşen puanlar, ders saatlerinin yetersizliğinden değil; öğrencilerin öğrendiklerini anlamlandırma ve uygulama kapasitesindeki zayıflamadan kaynaklanıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Aileler için daha üretken sorular şunlar: Çocuğum gerçek bir problem çözdü mü son altı ayda? Gerçek bir geri bildirim aldı mı, öğretmeninin not verdiği geri bildirim dışında? Kendi kararlarını vererek ve bu kararların sonuçlarıyla yüzleşerek bir şey yaptı mı? Bu sorulara verilen yanıtlar çoğunlukla çocuğun akademik performansından daha fazlasını söylüyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yapay zeka bulgusu da dikkatli bir yorum gerektiriyor. Yapay zekayı öğrenmeyi kısa devre yapmak için değil, düşünmeyi derinleştirmek için kullanan öğrenciler farklı bir profil çiziyor. Soru şu: Çocuğunuz yapay zekayı cevap almak için mi yoksa soruyu daha iyi anlamak için mi kullanıyor? Bu ayrım, PISA 2025&apos;in en kritik mesajlarından biri.
        </p>
        <Callout color="amber">
          <strong className="text-amber-900">Dikkat:</strong> Yapay zekayı ödev için kullanan öğrenciler fen bilimlerinde yaklaşık 20 puan daha düşük puan aldı — yaklaşık bir yıllık okul eğitimine eşdeğer fark. Sorun yapay zeka değil; düşünme sürecini dışarıya devretmek.
        </Callout>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ebeveynlerin yapabileceği en değerli şey, çocuklarına gerçek dünya ile temas fırsatları yaratmak. Bu bazen bir aile işletmesinde küçük bir sorumluluk, bazen gönüllü çalışma, bazen yapılandırılmış bir staj olabilir. Önemli olan, öğrenmenin gerçek sonuçları olan ortamlarda da gerçekleştiğini deneyimlemek.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Eduentry Stajı Nasıl Erişilebilir Kılıyor</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Erken yaşta staj yapmanın önündeki en yaygın engel motivasyon eksikliği değil, erişim. Çoğu 14–16 yaşındaki öğrenci nereden başlayacağını, neye hazır olduğunu ve hangi sektörün kendisine uyduğunu bilmiyor. Ebeveynler ise çocuklarını doğru yere yönlendirme konusunda belirsizlik içinde.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry bu boşluğu kapatmak için tasarlandı. Platforma giriş noktası, 14–18 yaş arası lise öğrencileri için hazırlanmış 34 soruluk adaptif bir değerlendirme. Bu değerlendirme üç boyutu ölçüyor: genel aptitude ve problem çözme kapasitesi, hedef sektörle ilgili temel alan bilgisi, ve iletişim ile işyeri becerileri. Yaklaşık 20 dakika süren değerlendirme tamamlandığında, öğrenci kişiselleştirilmiş bir hazırlık raporu alıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu rapor üç temel soruyu yanıtlıyor: Hangi alanlarda güçlüm, hangi alanlarda gelişmem gerekiyor? Hangi sektör benim profilime en uygun? Ve şu an staj için ne kadar hazırım? Bu bilgilerle donanmış bir öğrenci, belirsizliğe değil netliğe dayalı bir adım atıyor. Değerlendirme sonuçları aynı zamanda staj başvurularında işverenlere sunulabilecek somut bir kanıt işlevi görüyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry&apos;nin yaklaşımı, stajı seçkin bir azınlık için değil, hazır olan her öğrenci için erişilebilir kılmak. Teknoloji, iş dünyası, dijital pazarlama veya veri analitiği — farklı ilgi alanları ve profiller için farklı yollar mevcut. Başlangıç noktası ise her zaman aynı: nesnel bir değerlendirme, dürüst bir rapor, net bir sonraki adım.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Nasıl başlanır:</strong> <Link href="https://eduentry.ai/tr" className="text-emerald-700 underline hover:text-emerald-900">eduentry.ai/tr</Link> adresindeki ücretsiz değerlendirme 20 dakika sürer. Öğrenci, raporu aldığında hangi sektörde ne düzeyde hazır olduğunu ve hangi alanlarda gelişmesi gerektiğini somut olarak görüyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yapay Zeka Çağında Önem Kazanan Beceriler</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025&apos;in yapay zeka bulgularını doğru perspektife oturtmak gerekiyor. Sorun yapay zekanın varlığı değil; öğrencilerin onu nasıl kullandığı. Ödevini yapay zekaya yaptıran öğrenci bir beceri kazanmıyor — bir süreci atlıyor. Ama yapay zekayı düşüncesini sınamak, argümanlarını güçlendirmek ve anlayışını derinleştirmek için kullanan öğrenci farklı bir şey yapıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          İş dünyasının yapay zeka çağında en değerli bulduğu beceriler paradoks gibi görünüyor: yapay zekanın kolayca üretemeyeceği şeyler. Eleştirel sorgulama — bir yapay zeka çıktısının nerede yanlış, eksik veya yüzeysel olduğunu tespit etme. Etik karar verme — veri değil değer gerektiren seçimler. Duygusal zeka — ekip dinamiklerini okuma, çatışmayı yönetme, güven inşa etme. Belirsizlikte hareket etme — tüm veriler mevcut olmadığında bile ilerleyebilme.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu becerilerin tamamı, gerçek iş ortamlarında gelişiyor. Yapay zeka asistan olarak işlev gördüğünde ancak insan muhakemesi hâlâ merkezdeyken en değerli öğrenme gerçekleşiyor. Staj, tam olarak bu ortamı sunuyor: gerçek araçlar, gerçek insanlar, gerçek kararlar. Yapay zekanın çıktılarını eleştiren, onları geliştiren ve sonuçlarından sorumlu olan bir öğrenci, yalnızca yapay zekayı kullanan birinden radikal biçimde farklı bir beceri seti geliştiriyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dünya Ekonomik Forumu&apos;nun 2025 verileri, en hızlı büyüyen beceri kategorisinin &ldquo;insan odaklı beceriler&rdquo; olduğunu ortaya koyuyor: yaratıcılık, eleştirel düşünme, empati, liderlik. Bunlar tam olarak bir stajın geliştirebileceği ve bir sınavın ölçemeyeceği beceriler. PISA 2025&apos;in ortaya koyduğu tablo, okulların bu becerileri giderek daha az ürettiğini; iş dünyasının ise onları giderek daha fazla aradığını gösteriyor.
        </p>
        <Callout color="indigo">
          <strong className="text-indigo-900">Yapay zeka çağı paradoksu:</strong> Yapay zeka ne kadar güçlenirse, <em>insan</em> becerilerine olan talep o kadar artıyor: eleştirel muhakeme, etik yargı, duygusal zeka ve belirsizlikte karar verme. Bunların hepsi iş deneyimiyle — sınıfta değil — gelişiyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sonuç: Doğru Yanıt Akademik Baskı Değil</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025 verileri karşısında akademik baskıyı artırmak cazip bir yanıt. Ama veriler bu yolun işe yaramayacağını gösteriyor. Öğrenciler zaten yoğun bir akademik baskı altında; bu baskı yükseliyor ve puanlar düşüyor. Sorun bilgi miktarı değil, bu bilgiyi anlamlandırma ve uygulama kapasitesi.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Gerçek çözüm, öğrencilere öğrendiklerinin neden önemli olduğunu gösterecek ortamlar yaratmak. Gerçek problemler, gerçek geri bildirim, gerçek sorumluluk. Bu ortamı en verimli biçimde yaratan araç iş deneyimi. 14–16 yaş penceresi, bu deneyimin en yüksek gelişimsel değer ürettiği dönem. Ve başlamak için doğru zaman, hazır hissedilmeden önce.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye&apos;nin fen bilimlerindeki olumlu trendi, doğru müdahalelerin fark yaratabildiğini kanıtlıyor. Bireysel düzeyde de aynı ilke geçerli: doğru zamanda, doğru bağlamda, doğru destekle atılan bir adım, yıllarca sürecek birikim için zemin hazırlıyor. PISA 2025&apos;in asıl mesajı bu: puanları düşüren nedenler anlaşılırsa, çözüm de görünür hale geliyor.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Akademik bilgi gerekli ama yeterli değil</strong> — PISA 2025 puanları düşerken işveren beklentileri yükseliyor. Aradaki boşluk gerçek dünya deneyimiyle kapanıyor.</Check>
          <Check><strong>14–16 yaş penceresi kaçırılmamalı</strong> — Hem nörobilimsel hem kimlik gelişimi açısından bu yaş, profesyonel deneyimin en yüksek dönüşüm değeri ürettiği dönem.</Check>
          <Check><strong>Yapay zeka aracı, ikame değil</strong> — Düşünme sürecini destekleyen yapay zeka kullanımı faydalı; düşünme sürecini atlayan kullanım ise ölçülebilir zarar veriyor.</Check>
          <Check><strong>Türkiye ilerleme kaydediyor</strong> — Fen bilimlerindeki olumlu trend, Türk öğrencilerinin küresel rekabette yer alabildiğini gösteriyor. Bu ivmeyi bireysel düzeyde sürdürmek mümkün.</Check>
          <Check><strong>Başlamak için doğru zaman bugün</strong> — Değerlendirme, yönlendirme ve doğru fırsat bir araya geldiğinde, bir adım on yıllık bir avantajın başlangıcı olabilir.</Check>
        </ul>
      </section>
    </>
  ),

  'pisa-nedir-cocugunuz-nasil-hazirlanir': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        PISA (Programme for International Student Assessment — Uluslararası Öğrenci Değerlendirme Programı), OECD tarafından her üç yılda bir 91 ülkede 15 yaşındaki öğrencilere uygulanan uluslararası bir akademik kıyaslama sınavıdır. Matematik, okuma ve fen bilimlerinde pratik düşünme becerisini ölçer; bireysel başvuru yapılamaz, öğrenciler rastgele örneklemeyle seçilir.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA (Programme for International Student Assessment — Uluslararası Öğrenci Değerlendirme Programı), OECD tarafından 2000 yılından bu yana her üç yılda bir 91 ülkede uygulanan uluslararası bir akademik kıyaslama programıdır. 15 yaşındaki öğrencilerin matematik, okuma ve fen bilimlerinde edindiği bilgiyi gerçek yaşam problemlerine uygulama becerisini ölçer; müfredat ezberini değil, pratik düşünme yetkinliğini kıyaslar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Her üç yılda bir 91 ülkede gerçekleştirilen PISA, dünyanın en büyük eğitim kıyaslaması haline gelmiştir. Türk aileler için çifte öneme sahiptir: hem Türkiye'nin uluslararası eğitim sistemindeki konumunu ortaya koyar, hem de bireysel çocuğun gerçek akademik seviyesini anlamak için güvenilir bir referans çerçevesi sunar.
        </p>
        <Callout>
          <strong className="text-indigo-900">PISA üç temel alanı ölçer:</strong> Matematik (sayısal akıl yürütme, problem çözme), Okuma (anlama, çıkarım, eleştirel okuma) ve Fen Bilimleri (bilimsel düşünme, veri yorumlama). Her alan için uluslararası ortalama puan 500 olarak belirlenmiştir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA Açılımı Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA, İngilizce "Programme for International Student Assessment" ifadesinin kısaltmasıdır; Türkçeye "Uluslararası Öğrenci Değerlendirme Programı" olarak çevrilir. Program, 2000 yılından bu yana OECD (Ekonomik İşbirliği ve Kalkınma Örgütü) tarafından koordine edilmektedir. Sınavın amacı ülkelerin eğitim sistemlerini kıyaslamak olduğundan, sonuçlar bireysel öğrenci bazında değil ülke ortalamaları biçiminde kamuoyuyla paylaşılır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA Sınavına Nasıl Girilir? Öğrenci Nasıl Seçilir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA sınavına bireysel başvuru yapılamaz. Her katılımcı ülkede Millî Eğitim Bakanlığı, 15 yaşındaki öğrenciler arasından rastgele örnekleme yöntemiyle yaklaşık 5.000–6.000 kişilik bir grup belirler. Seçilen öğrenciler sınavı okullarında, kendi sınıflarında uygular. Türkiye'den seçilen öğrencilerin haberi okul idaresi aracılığıyla ulaşır. Dolayısıyla PISA için kayıt veya hazırlık kursu gerekmez; seçilmek tamamen örnekleme sürecine bağlıdır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA Kaç Yılda Bir Yapılır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA her üç yılda bir düzenlenir. 2000 yılında başlayan program; 2003, 2006, 2009, 2012, 2015, 2018, 2022 ve en son 2025 döngüleriyle sürdürülmektedir. Bir sonraki PISA 2028 yılında gerçekleşecektir. "PISA 2026" aramaları büyük olasılıkla 2025 sonuçlarını kastetmektedir — OECD, sınav verilerini uygulamadan yaklaşık bir yıl sonra yayımlar.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA Puanı Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA puanı, 15 yaşındaki bir öğrencinin matematik, okuma ve fen bilimlerinde uluslararası akranlarına kıyasla nerede durduğunu gösteren standartlaştırılmış bir skorlanma sistemidir. OECD ülkeleri için referans ortalama 500 puan olarak belirlenmiştir; her 30–40 puanlık fark yaklaşık bir okul yılına karşılık gelir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Puanlar 100–800 arasında bir ölçekte raporlanır. 400 altı puan temel yeterliliğin altını, 600 üzeri puan ise en üst performans bantlarını işaret eder. Türkiye'nin 2025 matematik ortalaması yaklaşık 453; OECD ortalaması ise 472'dir.
        </p>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">PISA verisinin ötesine geç — kişisel skorunu öğren</p>
          <p className="text-sm text-gray-600">Ülke ortalamaları genel eğilimi gösterir. Çocuğunuzun bireysel konumu için bağımsız bir değerlendirme gerekir.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz değerlendir
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA 2025 Sonuçları: Ne Gösteriyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025, OECD ülkelerinde şimdiye kadar kaydedilen en düşük ortalama puanları ortaya koydu. Okuma puanları 2015'ten bu yana 28 puan, matematik ise 22 puan geriledi. OECD'nin analizi, pandemi kaynaklı öğrenme kayıplarını ve dijital dikkat dağınıklığını başlıca nedenler olarak gösteriyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye 2025'te yaklaşık 453 matematik puanıyla OECD ortalamasının (472) altında yer almaya devam etti. Fen bilimlerindeki olumlu eğilim ise dikkat çekicidir: Türkiye 2018-2025 arasında fen puanını iyileştiren az sayıda ülke arasında yer almaktadır. En yüksek performanslı ülkeler Singapur (575), Japonya (536) ve Güney Kore (527) oldu.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu rakamlar ne anlama gelir? Türkiye'de ulusal ortalamasında olan bir öğrenci, Singapur'daki akranının en alt çeyreğiyle yaklaşık aynı matematik düzeyindedir. Bu karşılaştırma kaygılandırıcı değil, bilgilendiricidir — çünkü boşluğu bilmek, onu kapatmanın ilk adımıdır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Türkiye PISA Puanları: 2009–2025 Tarihsel Tablo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Aşağıdaki tablo Türkiye'nin tüm PISA döngülerindeki matematik, okuma ve fen bilimleri ortalama puanlarını OECD matematik ortalamasıyla karşılaştırmaktadır.
        </p>
        <div className="overflow-x-auto not-prose">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-50">
                <th className="text-left px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Yıl</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Matematik</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Okuma</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Fen</th>
                <th className="text-right px-4 py-3 font-semibold text-indigo-600 border-b border-gray-200">OECD Ort. (Mat.)</th>
              </tr>
            </thead>
            <tbody>
              {[
                { yil: '2009', mat: 445, oku: 464, fen: 454, oecd: 496 },
                { yil: '2012', mat: 448, oku: 475, fen: 463, oecd: 494 },
                { yil: '2015', mat: 420, oku: 428, fen: 425, oecd: 490 },
                { yil: '2018', mat: 454, oku: 466, fen: 468, oecd: 489 },
                { yil: '2022', mat: 453, oku: 479, fen: 476, oecd: 472 },
                { yil: '2025', mat: 453, oku: 456, fen: 472, oecd: 470 },
              ].map((r, i) => (
                <tr key={r.yil} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-100">{r.yil}</td>
                  <td className="px-4 py-3 text-right text-gray-800 border-b border-gray-100">{r.mat}</td>
                  <td className="px-4 py-3 text-right text-gray-800 border-b border-gray-100">{r.oku}</td>
                  <td className="px-4 py-3 text-right text-gray-800 border-b border-gray-100">{r.fen}</td>
                  <td className="px-4 py-3 text-right text-indigo-600 font-medium border-b border-gray-100">{r.oecd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-2">Kaynak: OECD PISA veri tabanı. 2025 verileri tahmini açıklama değerlerini yansıtmaktadır.</p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Tablonun en çarpıcı noktası <strong>2015 düşüşüdür</strong>: Türkiye bu döngüde matematikten 34 puan, okumadan 47 puan kaybetti. 2018 kısmi toparlanmasının ardından 2022–2025 arasında matematik görece sabit kalırken fen bilimlerinde sürekli bir iyileşme dikkat çekmektedir. Buna karşın Türkiye, OECD matematik ortalamasının yaklaşık 17 puan altında kalmaya devam etmektedir — bu fark PISA metodolojisine göre yarım okul yılına yakın bir öğrenme açığına karşılık gelir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuz PISA'ya Göre Nerede Duruyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 15 yaşındaki öğrencileri hedefler — ancak bu, hazırlığın 15 yaşında başlaması gerektiği anlamına gelmez. Aksine, PISA düzeyindeki düşünme becerileri 6-14 yaş arasında şekillenir. Bu dönemde çocuğunuzun gerçek akademik konumunu bilmek, hangi alanlara daha fazla dikkat etmeniz gerektiğini netleştirir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Standartlaştırılmış bir değerlendirme olmadan, ebeveynlerin elinde yalnızca okul notu bulunur. Okul notu sınıf içi bir kıyaslamadır — öğrencinin ülke genelindeki ya da uluslararası akranlarıyla karşılaştırmasını göstermez. "A notu olan çocuğum iyi yapıyor" cümlesi, hangi referansa göre iyi yapıldığını belirtmez.
        </p>
        <Callout>
          <strong className="text-indigo-900">Pratik örnek:</strong> İstanbul'daki seçkin bir özel okulda "A" alan bir öğrenci, uluslararası standartlaştırılmış bir değerlendirmede ilk %30'a girebilir. Anadolu'daki devlet okulunda "B" alan bir öğrenci, aynı değerlendirmede ilk %15'e yerleşebilir. Sınıf notu bunu göstermez; standartlaştırılmış puan gösterir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA Düzeyinde Hazırlık İçin Evde Ne Yapılabilir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA ezber değil uygulama ölçtüğü için, hazırlık da aynı mantıkla yürütülmelidir. Araştırmalar, en etkili hazırlığın şu dört alışkanlıktan oluştuğunu gösteriyor:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Günlük düzenli okuma:</strong> Her gün 20-30 dakika, çocuğun ilgisini çeken ama biraz zorlayan metinler. Gazete köşe yazısı, bilim dergisi, tarihsel roman — içerik önemli değil; anlayarak okuma alışkanlığı önemli.</Bullet>
          <Bullet><strong>Hesap makinesi olmadan problem çözme:</strong> Günlük hayattaki matematik problemleri — alışveriş indirimi, yolculuk süresi, bütçe hesabı — okul problemlerinden çok daha güçlü PISA hazırlığı sağlar.</Bullet>
          <Bullet><strong>Açık uçlu soru tartışması:</strong> "Bu neden böyle oldu sence?" ya da "Farklı nasıl yapılabilirdi?" gibi sorular, PISA'nın ölçtüğü eleştirel düşünme becerisini doğrudan geliştirir.</Bullet>
          <Bullet><strong>Mevcut düzeyi tespit etmek:</strong> Hangisine odaklanmanız gerektiğini bilmeden çalışmak verimsizdir. Standartlaştırılmış bir değerlendirme, matematik mi, okuma mı yoksa mantıksal akıl mı geliştirileceğini somut biçimde gösterir.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA, LGS ve YKS Farkı Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türk ebeveynlerin sık sorduğu iki soru: <em>"PISA tarzı sorular LGS'den nasıl farklı?"</em> ve <em>"PISA'da güçlü olmak YKS başarısını etkiler mi?"</em> Aşağıdaki tablo temel farkları yan yana göstermektedir.
        </p>
        <div className="overflow-x-auto not-prose">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-50">
                <th className="text-left px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Özellik</th>
                <th className="text-center px-4 py-3 font-semibold text-indigo-700 border-b border-gray-200">PISA</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">LGS</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">YKS</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Amaç', 'Uluslararası kıyaslama', 'Lise yerleştirme', 'Üniversite yerleştirme'],
                ['Sınıf / Yaş', '9. sınıf / 15 yaş', '8. sınıf', '12. sınıf'],
                ['Ölçtüğü', 'Pratik uygulama', 'Müfredat bilgisi', 'Müfredat + akıl yürütme'],
                ['Soru formatı', 'Senaryo bazlı, bağlamlı', 'Çoktan seçmeli', 'Çoktan seçmeli'],
                ['Katılım', 'Rastgele örneklem', 'Tüm 8. sınıflar', 'İsteğe bağlı'],
                ['Bireysel puan', 'Yok (ülke ortalaması)', 'Var', 'Var'],
                ['Döngü', 'Her 3 yılda bir', 'Yılda bir', 'Yılda bir'],
              ].map(([ozellik, pisa, lgs, yks], i) => (
                <tr key={ozellik} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-4 py-3 font-medium text-gray-900 border-b border-gray-100">{ozellik}</td>
                  <td className="px-4 py-3 text-center text-indigo-700 border-b border-gray-100">{pisa}</td>
                  <td className="px-4 py-3 text-center text-gray-700 border-b border-gray-100">{lgs}</td>
                  <td className="px-4 py-3 text-center text-gray-700 border-b border-gray-100">{yks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed mt-4">
          <strong>PISA'da güçlü olmak LGS veya YKS başarısını garantilemez — ama sağlam bir temel kurar.</strong> PISA'nın ölçtüğü senaryo bazlı düşünme, YKS'nin sözel ve sayısal akıl yürütme bölümlerinde doğrudan işe yarar. Ancak LGS ve YKS aynı zamanda müfredat kapsamı ve hız da gerektirir; bu, salt PISA hazırlığının yetersiz kaldığı bir boyuttur. En verimli yaklaşım ikisini birbirinin alternatifi değil tamamlayıcısı olarak görmektir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ücretsiz PISA Düzeyi Değerlendirmesi Nasıl Yapılır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye'de bireysel öğrenciler PISA'ya katılamaz — sınav yalnızca devlet tarafından uygulanan örneklem üzerinden yürütülür. Ancak ebeveynler, PISA ile aynı metodolojiye dayanan bağımsız araçlarla çocuklarının tahmini düzeyini öğrenebilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry'nin uyarlanabilir değerlendirmesi, PISA'nın kullandığı madde tepki teorisini (IRT) temel alır. Sınav, çocuğun verdiği yanıtlara göre gerçek zamanlı olarak zorluk düzeyini ayarlar — tıpkı PISA'nın bilgisayar uyumlu versiyonu gibi. Sonuçta ebeveyn; standartlaştırılmış puan, yüzdelik dilim sıralaması ve konu bazlı güçlü/zayıf alan analizi içeren bir rapor alır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sınav tamamen ücretsizdir, kayıt gerektirmez ve bir saatten kısa sürer. 6-17 yaş arasındaki tüm öğrenciler için uygundur.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/cocugunuz-dunyada-nerede-duruyor', tag: 'Kıyaslama', title: 'Çocuğunuz Dünyada Nerede? PISA 2025 Uluslararası Kıyaslama' },
            { href: '/tr/blog/cocugunuzun-akademik-seviyesi-nasil-olculur', tag: 'Rehber', title: 'Çocuğunuzun Akademik Seviyesi Nasıl Ölçülür?' },
            { href: '/tr/blog/pisa-2025-kuresel-egitim-krizi-ebeveynlerin-bilmesi-gerekenler', tag: 'Analiz', title: 'PISA 2025: Ebeveynlerin Bilmesi Gerekenler' },
            { href: '/tr/blog/map-testi-nedir', tag: 'Rehber', title: 'MAP Testi Nedir? RIT Puanı ve PISA ile Karşılaştırma' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>

      {EdualistCtaTR}
    </>
  ),

  'lise-staji-nasil-bulunur': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Lise yıllarında staj yapmak isteyen öğrencilerin karşılaştığı ilk engel genellikle aynıdır: "Nereden başlayayım?" Bu rehber, hem Türkiye'de hem yurt dışında staj arayan lise öğrencilerine ve ebeveynlerine adım adım bir yol haritası sunuyor — teorik tavsiyeler değil, işe yarayan pratik yaklaşımlar.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ne Zaman Başlanmalı?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Araştırmalar tutarlı biçimde 14-16 yaşını optimal pencere olarak işaret ediyor. Bu yaşta başlamanın iki temel avantajı var: birincisi, deneyimi sindirmek ve üzerine yeni deneyimler eklemek için yeterli zaman kalıyor; ikincisi, üniversite başvurularına çok daha güçlü bir profille ulaşılıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ancak "geç başlandı" diye vazgeçmek gerekmez. 17-18 yaşında yapılan bir staj, hiç yapılmamış olana göre her zaman avantajlıdır. Anahtar mesaj şudur: ne kadar erken, o kadar çok seçenek ve o kadar çok bileşik fayda.
        </p>
        <Callout>
          <strong className="text-indigo-900">İngiliz veri noktası:</strong> Education and Employers kuruluşunun 20.000 genci kapsayan araştırması, 16 yaşından önce dört veya daha fazla yapılandırılmış işveren teması yaşayan öğrencilerin 19 yaşında işsiz kalma olasılığının bu deneyimi hiç olmayanlara göre beş kat daha düşük olduğunu göstermiştir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Türkiye'de Lise Stajı: Hangi Yollar İşe Yarıyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye'de lise öğrencileri için formal bir staj piyasası henüz gelişmemiş durumda. Bu durum, aslında bir fırsat içerir: rekabet düşük olduğu için iyi hazırlanmış bir başvuru öne çıkıyor.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Aile ve okul çevresi:</strong> En hızlı sonuç veren yol. Ebeveynlerin çalıştığı sektör, akrabaların işletmeleri veya okul kariyer koordinatörünün bağlantıları ilk hedef olmalıdır. Küçük ve orta ölçekli işletmeler genellikle resmi süreç olmaksızın öğrenci kabul eder.</Bullet>
          <Bullet><strong>Doğrudan başvuru e-postası:</strong> Çalışmak istediğiniz şirketi araştırın, İK bölümüne ya da genel müdüre kısa ve özgün bir e-posta gönderin. Neden o şirketi seçtiğinizi bir cümleyle açıklayın. Yanıt oranı düşük olabilir — ama on e-posta göndermek, biri olumlu yanıt verirse yeterlidir.</Bullet>
          <Bullet><strong>LinkedIn:</strong> 16 yaş üstü öğrenciler profil oluşturabilir. "Lise öğrencisi — iş deneyimi arıyorum" başlıklı bir profil, ağınızdaki bağlantılardan öngörülemeyen kapılar açabilir.</Bullet>
          <Bullet><strong>Yaz programları:</strong> Bazı büyük Türk şirketleri (bankalar, holdingler) yaz aylarında öğrenci gözlem programları düzenler. Kurumsal web sitelerinin kariyer sayfaları Ocak-Mart arasında düzenli kontrol edilmelidir.</Bullet>
        </ul>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Yurt içi ya da yurt dışı — her iki başvuruya da hazır ol</p>
          <p className="text-sm text-gray-600">Staj bulmadan önce hangi iz için ne kadar hazır olduğunu ölç. Hem ulusal hem uluslararası başvurularda işe yarar.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz başla
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yurt Dışında Staj: Fiziksel ve Uzaktan Seçenekler</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İngiltere'de "work experience" kültürü çok daha gelişmiştir. Büyük şirketlerin çoğu (KPMG, Deloitte, Google, Microsoft, Barclays) 14-17 yaş öğrencilere yönelik yapılandırılmış programlar sunar. Bu programlar ücretsizdir ve başvurular genellikle Eylül-Kasım arasında açılır — bir sonraki yazın programları için.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye'deki öğrenciler için en erişilebilir yol ise uzaktan stajlardır:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Springpod:</strong> İngiliz şirketleriyle çevrimiçi iş deneyimi programları. Türkiye'den erişim mümkün, İngilizce bilgisi gerekli.</Bullet>
          <Bullet><strong>Virtual Work Experience (Forage):</strong> Goldman Sachs, JP Morgan, Accenture gibi büyük şirketlerin kendi platformlarında sundukları simüle iş deneyimi modülleri. Ücretsiz, kendi hızında ilerlenebilir.</Bullet>
          <Bullet><strong>Bright Network:</strong> İngiliz üniversite öğrencilerine yönelik ama lise öğrencilerinin de faydalanabileceği kaynaklar içeriyor.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Uzaktan stajların avantajı: seyahat maliyeti yok, vize sorunu yok ve uluslararası şirket adı CV'de yer alıyor. Dezavantajı: yüz yüze dinamikler ve profesyonel ağ kurmak zor. İkisi birlikte yapılırsa ideal.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Başvuruyu Öne Çıkaran Şey: Doğrulanmış Yetenek</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Deneyim olmadan deneyim kazanmak paradoksu lise öğrencilerinin en sık karşılaştığı sorundur. "Deneyimim yok ama yetenekliyim" iddiası, işverenler için yetersizdir — ama aynı iddianın nesnel bir değerlendirme puanıyla desteklenmesi durumu değiştirir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Doğrulanmış bir hazırlık raporu, işverenlere önceden tanımadığınız birinin aptitude puanını, problem çözme profilini ve alan bilgisini gösterir. Bu, portfolyosu olmayan bir lise öğrencisinin ölçülebilir veriyle öne çıkmasının en pratik yoludur.
        </p>
      </section>
    </>
  ),

  'cocugunuzun-akademik-seviyesi-nasil-olculur': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Çocuğunuzun karnesi "iyi" görünüyor — ama gerçekte nerede duruyor? Okul notları sınıf içi bir kıyaslamadır; ülke genelindeki ya da uluslararası standartlardaki gerçek konumu göstermez. Bu rehber, çocuğunuzun akademik seviyesini güvenilir biçimde ölçmenin yollarını ve bu ölçümü nasıl yorumlayacağınızı açıklıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Okul Notu Neden Yeterli Bir Ölçüt Değildir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okul notları bağlama bağımlıdır. Aynı "A" notu, öğrencinin sınıfının en iyisi mi, okulunun ortalaması mı yoksa ulusal ilk yüzde birlik mi olduğunu göstermez. Bu belirsizlik hem ebeveynleri hem de öğrencilerin kendisini yanıltabilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Somut bir örnek: İstanbul'daki seçkin bir özel okulda tüm derslerden A alan bir öğrenci, uluslararası standartlaştırılmış bir değerlendirmede matematikten ilk %40'a girebilir. Aynı şehirde tüm derslerden B/C alan başka bir öğrenci ise sözel akıl yürütmede ilk %10'da yer alabilir. Okul notu bu farkı göstermez; standartlaştırılmış puan gösterir.
        </p>
        <Callout>
          <strong className="text-indigo-900">Araştırma bulgusu:</strong> PISA 2025 verileri, yüksek okul notları ile PISA performansı arasındaki korelasyonun ülkeden ülkeye önemli ölçüde farklılaştığını göstermektedir. Türkiye dahil birçok ülkede okul notu enflasyonu — gerçek öğrenme düzeyi artmadan notların yükselmesi — belgelenmiş bir olgudur.
        </Callout>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Sınıf notu değil, standart ölçüm</p>
          <p className="text-sm text-gray-600">Çocuğunuzun gerçek akademik seviyesini uluslararası standarda göre ölçen ücretsiz adaptif değerlendirme — 6–17 yaş.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Seviye testi başlat
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Güvenilir Ölçüm: Standartlaştırılmış Değerlendirme Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Standartlaştırılmış değerlendirme, tüm öğrencilere aynı ölçüm aracını uygulayarak karşılaştırılabilir sonuçlar üretir. Okul, öğretmen ya da sınıf değişkenlerini dışarıda bırakır. Bu nedenle seçici okul sınavları (11+, İngiltere'de grammar school sınavları), PISA, SAT ve CAT4 gibi araçlar standartlaştırılmış formattadır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Modern standartlaştırılmış değerlendirmeler "uyarlanabilir" (adaptive) tasarıma geçmiştir. Bu sistemde sınav, öğrencinin verdiği yanıtlara göre gerçek zamanlı olarak zorluk düzeyini ayarlar. Sonuç: daha kısa sürede daha hassas bir ölçüm. Hem PISA'nın bilgisayar uyumlu versiyonu hem de MAP (Measures of Academic Progress) bu tekniği kullanmaktadır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">6-17 Yaş İçin Ücretsiz Değerlendirme Nasıl Yapılır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye'de bağımsız standartlaştırılmış değerlendirme imkânları oldukça sınırlıdır ve genellikle ücretlidir. Ancak çevrimiçi platformlar bu boşluğu kapatmaktadır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry, 6-17 yaş arası çocuklar için tamamen ücretsiz bir uyarlanabilir değerlendirme sunar. Dört alan ölçülür:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Matematik:</strong> Aritmetik, cebir, geometri ve veri işleme — PISA sayısal akıl yürütme standartlarına göre kalibre edilmiş.</Bullet>
          <Bullet><strong>İngilizce:</strong> Okuma anlama, dil bilgisi, kelime bilgisi — İngiltere Ulusal Müfredatı KS1-KS4 ve Cambridge IGCSE'ye hizalanmış.</Bullet>
          <Bullet><strong>Sözel Akıl Yürütme:</strong> Analojiler, kelime ilişkileri, sınıflandırma ve mantık — 11+ ve CAT4 gibi sınavlarda ölçülen beceriler.</Bullet>
          <Bullet><strong>Sayısal Akıl Yürütme:</strong> Örüntü tanıma, matrisler, uzamsal düşünme — dilden bağımsız problem çözme kapasitesi.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sınav bir saatten kısa sürer. Kayıt gerekmez. Sonuçlar anında görüntülenir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sonuçlar Nasıl Yorumlanır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry puanı, 100 ortalama ve 15 standart sapmalı bir ölçekte sunulur — PISA, CAT4 ve MAP ile aynı format. Bu ne anlama gelir?
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>85-115 arası puan:</strong> Uluslararası ortalama bandı (yaklaşık %68'lik çocuk bu aralıkta yer alır).</Bullet>
          <Bullet><strong>115 ve üzeri:</strong> Uluslararası ortalamanın bir standart sapma üzerinde — yaklaşık ilk %16.</Bullet>
          <Bullet><strong>130 ve üzeri:</strong> İki standart sapma üzerinde — yaklaşık ilk %2.</Bullet>
          <Bullet><strong>85'in altı:</strong> Ortalamanın bir standart sapma altı — geliştirilmesi gereken alanları belirlemeye odaklanılmalı.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Tek bir toplam puana ek olarak, dört konu alanı için ayrı alt puanlar verilir. Bu profil, "genel olarak iyi mi?" sorusundan çok daha değerli bir bilgi sağlar: "Matematikte güçlü ama sözel akıl yürütmede gelişim alanı var" gibi spesifik bir yönlendirme.
        </p>
        <Callout>
          <strong className="text-indigo-900">Pratik kullanım:</strong> Sonuçları tek seferlik bir fotoğraf değil, tekrar edilebilir bir ölçüm olarak kullanın. Altı ayda bir yapılan değerlendirme, ilerlemeyi veya dikkate alınması gereken duraksamaları somut biçimde gösterir.
        </Callout>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/pisa-nedir-cocugunuz-nasil-hazirlanir', tag: 'Rehber', title: 'PISA Nedir? 2025 Sonuçları, Türkiye Sıralaması ve Hazırlık Rehberi' },
            { href: '/tr/blog/cocugunuz-dunyada-nerede-duruyor', tag: 'Kıyaslama', title: 'Çocuğunuz Dünyada Nerede? PISA 2025 Uluslararası Kıyaslama' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'stajyer-maasi-ne-kadar': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        "Staj ücreti alacak mıyım?" sorusu, pek çok lise ve üniversite öğrencisinin staj başvurusunda sorduğu ilk sorulardan biridir. Cevap basit değil — şirkete, sektöre ve stajın türüne göre önemli ölçüde farklılık gösteriyor. Bu rehber, Türkiye'deki güncel stajyer maaşı bilgilerini, sektörel örnekleri, Ulusal Staj Programı ödemelerini ve ücret almadan yapılan stajların değerini ele alıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Staj Türüne Göre Ücret Tablosu</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye'de staj ücreti yasal bir zorunluluk olmakla birlikte uygulamada büyük farklılıklar görülüyor. Temel durum şu:
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet><strong>Üniversite zorunlu stajları:</strong> 5510 sayılı Kanun kapsamında, 10 veya daha fazla çalışana sahip işyerlerinde yapılan zorunlu stajlarda ücret ödenmesi zorunludur. Bu ücret asgari ücretin en az yüzde ellisi olmak zorundadır. 2026 itibarıyla bu rakam yaklaşık 10.000–11.000 TL aralığında seyretmektedir.</Bullet>
          <Bullet><strong>Ulusal Staj Programı (USP):</strong> Devlet destekli bu program kapsamında alınan stajyerlere asgari ücretle orantılı ödeme yapılır ve staj sigortası işveren tarafından karşılanır.</Bullet>
          <Bullet><strong>Gönüllü ve lise stajları:</strong> Yasal zorunluluk dışında kalan bu stajlar çoğunlukla ücretsizdir ya da sembolik bir "harcırah" ödenir. Büyük teknoloji ve finans şirketleri bu kurala istisna olup lise öğrencilerine de ücretli programlar sunabilir.</Bullet>
          <Bullet><strong>Startup ve KOBİ'ler:</strong> Yasal minimumun üzerinde ödeme yapabilirler, ancak tutarlılık düşüktür. Başvuru sırasında ücret durumunu doğrudan sormak önerilir.</Bullet>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Vergi muafiyeti:</strong> 18 yaşını doldurmamış öğrencilere ödenen staj ücreti asgari ücretin yüzde seksenine kadar gelir vergisinden muaftır. Bu, lise stajyerlerinin net ücret açısından avantajlı olduğu anlamına gelir.
        </Callout>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Daha iyi ücretli stajlara daha güçlü başvur</p>
          <p className="text-sm text-gray-600">Ücretli pozisyonlar daha rekabetçidir. Doğrulanmış bir hazırlık skoru başvurunu kalabalıktan ayırır.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Hazırlık skorunu al
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sektöre Göre Stajyer Maaşı: Türkiye Örnekleri</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj ücreti sektörden sektöre ciddi farklılık gösterir. Türkiye'deki üniversite zorunlu stajları için sektörel ortalamalara yakın örnekler:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>
            <strong>Teknoloji ve yazılım (Turkcell, Arçelik, Insider, Trendyol vb.):</strong> Büyük teknoloji şirketleri genellikle asgari ücretin çok üzerinde ödeme yapar. Aylık 15.000–25.000 TL aralığı bu sektörde yaygındır. Stajyer programları yapılandırılmıştır ve mentorluk içerir.
          </Bullet>
          <Bullet>
            <strong>Finans ve bankacılık (Garanti BBVA, Yapı Kredi, İş Bankası vb.):</strong> Büyük bankalar ve finans kuruluşları 12.000–20.000 TL aralığında ücret öder. Bazı kurumların yaz stajyeri programları son derece rekabetçidir ve erken başvuru gerektirir.
          </Bullet>
          <Bullet>
            <strong>Üretim ve sanayi (Bosch, Ford Otosan, Vestel vb.):</strong> Büyük sanayi kuruluşları yasal minimuma yakın ücret öder; ancak yemek ve ulaşım gibi yan haklar toplam paketi anlamlı biçimde artırır.
          </Bullet>
          <Bullet>
            <strong>Dijital ajanslar ve pazarlama:</strong> Küçük ve orta ölçekli dijital ajanslar genellikle yasal minimumda kalır (10.000–12.000 TL). Buna karşın yaratıcı sektördeki stajlar portföy geliştirme açısından yüksek değer taşır.
          </Bullet>
          <Bullet>
            <strong>Kamu kurumları ve belediyeler:</strong> Ücret yasak ücretin alt sınırında tutulur. Ancak kariyer gelişimi ve CV değeri açısından anlamlı deneyimler sunulabilir.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ücret Almadan Staj Değer mi?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu soru sık sorulur ve cevap koşullara bağlıdır. Ücretsiz stajın kabul edilmesini mantıklı kılan durumlar:
        </p>
        <ul className="space-y-2 mb-6">
          <Bullet>Staj, hedeflediğin kariyer için spesifik ve değerli bir deneyim sunuyorsa</Bullet>
          <Bullet>2–4 haftayı geçmeyen, lise döneminde yapılan kısa bir deneyimse</Bullet>
          <Bullet>İşveren referans mektubu veya resmi bir tamamlama belgesi sunuyorsa</Bullet>
          <Bullet>Ulaşım ve öğle yemeği masrafları karşılanıyorsa</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Öte yandan uzun süreli, tam zamanlı bir ücretsiz staj — özellikle üniversitede — yasal ve etik açıdan sorgulanabilir bir durumdur. İş Kanunu kapsamındaki haklarını bilmek önemlidir.
        </p>
        <Callout>
          <strong className="text-indigo-900">Uzun vadeli perspektif:</strong> NACE'nin araştırmasına göre, staj deneyimi olan öğrenciler mezuniyet öncesi iş teklifi alma oranında yüzde yetmiş daha yüksek performans gösteriyor. Bu fark, kısa dönemli ücret farkını çoğu durumda aşar.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ulusal Staj Programı (USP) Hakkında</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye'de Cumhurbaşkanlığı İnsan Kaynakları Ofisi koordinasyonuyla yürütülen Ulusal Staj Programı, üniversite öğrencilerine büyük şirketlerde yapılandırılmış staj fırsatları sunuyor.
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet><strong>Kimler başvurabilir?</strong> Türkiye'deki üniversitelerde okuyan öğrenciler. Lise öğrencileri doğrudan USP'ye başvuramaz ancak USP kapsamındaki şirketlerin kendi gençlik programlarına başvurabilir.</Bullet>
          <Bullet><strong>Ödeme:</strong> Asgari ücretle orantılı aylık ödeme yapılır ve staj sigortası işveren tarafından karşılanır.</Bullet>
          <Bullet><strong>Başvuru:</strong> Staj.gov.tr platformu üzerinden yapılır. Başvuru dönemleri akademik takvime göre belirlenir.</Bullet>
        </ul>
      </section>
    </>
  ),

  'staj-defteri-nasil-doldurulur': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Üniversitede zorunlu staj yapan her öğrencinin karşılaştığı pratik bir zorunluluk: staj defteri. Birçok öğrenci staj defterini nasıl dolduracağını, nereden alacağını ve hangi bilgileri kaydetmesi gerektiğini merak eder. Bu rehber, staj defteri hakkında bilmen gereken her şeyi açıklar — ve lise öğrencileri için gönüllü stajda nasıl kullanılacağını da ele alır.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Staj Defteri Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj defteri, üniversite öğrencilerinin zorunlu stajları sırasında her çalışma günü doldurmaları gereken resmi bir belgedir. İşlevi, staj deneyimini günlük bazda kayıt altına almaktır: o gün yapılan işler, öğrenilenler, çalışılan kişiler ve gözlemler.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj defteri olmadan veya eksik doldurulmuş bir staj defteri ile zorunlu staj tamamlanmış sayılmaz. Pek çok üniversitede bu belge, staj notunun verilmesinde ve mezuniyet koşullarının karşılanmasında doğrudan belirleyicidir.
        </p>
        <Callout>
          <strong className="text-indigo-900">Lise öğrencileri için not:</strong> Lise gönüllü stajlarında staj defteri yasal olarak zorunlu değildir. Ancak deneyimi belgelemek — kişisel bir günlük biçiminde bile olsa — üniversite kişisel beyanını ve mülakat hazırlığını önemli ölçüde güçlendirir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Staj Defteri Nereden Alınır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj defterini en kolay ve ücretsiz olarak üniversitenin bölüm sekreteryasından veya öğrenci işlerinden alabilirsin. Muhasebe/işletme bölümlerinde SMMM Odası'ndan, bazı üniversitelerde ise dijital e-staj platformu üzerinden temin edilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj defteri birkaç farklı kanaldan temin edilebilir:
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet><strong>Fakülte veya yüksekokul:</strong> Birçok üniversite öğrencisine staj defterini bölüm sekreteryası veya öğrenci işleri aracılığıyla ücretsiz dağıtır. Staj başlamadan önce bölümünle iletişime geç.</Bullet>
          <Bullet><strong>SMMM Odaları:</strong> Muhasebe ve işletme gibi belirli bölümlerde staj yapan öğrenciler için Serbest Muhasebeci Mali Müşavirler Odası'ndan temin edilebilir. Belirli bir ücrete tabi olabilir.</Bullet>
          <Bullet><strong>Okul çevresindeki kırtasiyeler:</strong> Üniversite kampüslerine yakın kırtasiyeler genellikle ilgili bölümlerin standart staj defterlerini stoklar.</Bullet>
          <Bullet><strong>Elektronik staj defteri (e-staj):</strong> Bazı üniversiteler artık fiziksel defter yerine dijital platformlar kullanıyor. Üniversiteni YÖKSİS veya kendi sistemleri üzerinden bu seçeneği sunup sunmadığını kontrol et.</Bullet>
        </ul>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Staj defterini doldurmadan önce stajı kazan</p>
          <p className="text-sm text-gray-600">Doğrulanmış bir hazırlık skoru ile staj başvurunu güçlendir — işverene hazır olduğunu göster.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz değerlendirme
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Staj Defteri Nasıl Doldurulur?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj defterleri üniversiteden üniversiteye farklılık gösterse de temel bölümler genellikle aynıdır. İşte standart bir staj defterinin bölümleri ve doldurma rehberi:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>
            <strong>Kapak sayfası:</strong> Adın, okul numarann, bölümün, staj yapılan kurumun adı ve adresi, staj başlangıç ve bitiş tarihleri. Bu bilgilerin eksiksiz ve doğru olması kritiktir.
          </Bullet>
          <Bullet>
            <strong>Günlük faaliyet bölümü (günlük sayfalar):</strong> Her çalışma günü için ayrı bir sayfa doldurulur. Tarih, gün ve staj saatlerini (giriş-çıkış) belirt. Günün ana faaliyetlerini yaz — "toplantıya katıldım" yeterli değil, "Pazarlama ekibinin aylık performans değerlendirme toplantısına katılarak reklam harcaması analizi sürecini gözlemledim" gibi spesifik ifadeler kullan.
          </Bullet>
          <Bullet>
            <strong>Haftalık özet bölümü:</strong> Bazı defterler haftalık özet içerir. O hafta öğrenilen en önemli 2–3 beceri veya bilgiyi yaz; hem kendine hem de okula anlamlı bir rapor sunar.
          </Bullet>
          <Bullet>
            <strong>İşyeri yetkilisi imzası:</strong> Her gün veya her hafta (defterin formatına göre) staj sorumlusu ya da bağlı olduğun yönetici imza atar. İmzaları güncel tut — biriktirme genellikle soruna yol açar.
          </Bullet>
          <Bullet>
            <strong>Bitiş onayı:</strong> Staj sonunda kurum yetkilisi genel değerlendirme ve onay bölümünü doldurur; kaşe ve imza atar. Bu bölüm eksik kalırsa staj geçersiz sayılır.
          </Bullet>
        </ul>
        <Check>Staj bitiminde defterin bir fotokopisini veya dijital kopyasını sakla. Bazı üniversiteler orijinali iade etmez; ileride ihtiyaç duyduğunda referans olarak kullanabilirsin.</Check>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Staj Defteri Ne Zaman Teslim Edilir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj defteri teslim tarihi üniversiteden üniversiteye değişir; ancak genel kural şudur: staj bittikten sonra en geç 15–30 gün içinde bölüm sekreterliğine veya staj komisyonuna teslim edilmesi beklenir. Bazı üniversiteler teslim tarihini akademik takvimle sabitler — örneğin Ekim sonu veya Ocak sonu. Güz döneminde staj yapanlara yönelik "Ekim sonuna kadar teslim edin" uyarısı çoğu vakada bu takvimden kaynaklanır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kesin tarihi öğrenmek için bölüm sekreterliğini veya staj komisyonunu staj başlamadan önce sormak, sürpriz son dakika koşuşturmacasını önler. Teslim gecikirse ek süre hakkı çok sınırlıdır ve bazı üniversitelerde o dönem stajı geçersiz sayılabilir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Gönüllü Stajda Staj Defteri Doldurulur mu?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Hayır — gönüllü veya lise stajlarında staj defteri yasal olarak zorunlu değildir. Zorunlu staj defteri yükümlülüğü yalnızca üniversitelerin müfredatına bağlı zorunlu stajlar için geçerlidir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ancak bu durum, gönüllü stajda kayıt tutmanın anlamsız olduğu anlamına gelmez. Aksine: staj süresince kişisel bir günlük biçiminde bile tutulmuş notlar, üniversite kişisel beyanı yazarken ve iş başvurularında somut örnekler sunarken büyük fark yaratır. Resmi staj defteri formatına uymak gerekmez; öğrenilen beceriler, üstlenilen görevler ve tarihler kaydedilirse yeterli bir belge oluşur.
        </p>
        <Callout>
          <strong className="text-indigo-900">Pratik ipucu:</strong> Gönüllü stajda kurum mührü veya imzalı belge almanın mümkün olup olmadığını sormak faydalıdır. Bazı firmalar referans mektubu veya staj katılım belgesi düzenler — ileride burs başvuruları veya üniversite mülakatlarında değerli bir kanıt olur.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sık Yapılan Hatalar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj defteri sürecinde en yaygın hatalar ve nasıl önlenecekleri:
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet><strong>Günleri biriktirmek:</strong> Her günü o gün doldurmak hem daha kolaydır hem de gözlemlerin tazedir. Birden fazla günü retrospektif doldurmak fark edilir ve gerçekliği yitirmiş olur.</Bullet>
          <Bullet><strong>Jenerik ifadeler kullanmak:</strong> "Ofis çalışması yaptım" gibi muğlak ifadeler yerine spesifik görevleri, araçları ve katkıları yazmak hem daha doğrudur hem de daha güçlü bir referans belgesi oluşturur.</Bullet>
          <Bullet><strong>İmzaları unutmak:</strong> Günlük veya haftalık imzaları zamanında almak, staj sonunda telafisi güç bir sorun yaratmaz.</Bullet>
          <Bullet><strong>Tatil günlerini boş bırakmak:</strong> Resmi tatil ve hafta sonları için staj defterinde genellikle "tatil" veya "çalışılmadı" notu düşülür. Tamamen boş bırakmak formata uymadığı için sorun yaratabilir.</Bullet>
        </ul>
      </section>

      <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Staj defterini doldurdun — şimdi stajı kazan</p>
          <p className="text-sm text-gray-600 leading-relaxed">Eduentry Staj Platformu, lise öğrencilerinin uluslararası staj fırsatlarına başvurmasına yardımcı olur. Ücretsiz değerlendirme ile başvurunu güçlendir.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="shrink-0 bg-indigo-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-indigo-700 transition-colors whitespace-nowrap">
          Staj platformuna git →
        </Link>
      </div>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/lise-staji-nasil-bulunur', tag: 'Rehber', title: 'Lise Stajı Nasıl Bulunur? Türkiye ve Yurt Dışı İçin Tam Rehber' },
            { href: '/tr/blog/staj-icin-cv-nasil-yazilir', tag: 'Rehber', title: 'Staj İçin CV Nasıl Yazılır: Lise Öğrencisi Adım Adım Rehberi' },
            { href: '/tr/blog/staj-mulakati-hazirlik-rehberi', tag: 'Rehber', title: 'Staj Mülakatına Nasıl Hazırlanılır: Tam Rehber' },
            { href: '/tr/blog/uluslararasi-staj-programlari', tag: 'Rehber', title: 'Uluslararası Staj Programları 2026: Erasmus+, AIESEC ve IAESTE' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'staj-sigortasi-nedir': (
    <>
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Staj Sigortası Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj sigortası, Türkiye'de 5510 sayılı Kanun kapsamında stajyeri iş kazası ve meslek hastalığına karşı güvence altına alan kısa vadeli bir sigorta koludur. Stajyer, staj süresi boyunca iş yerinde ya da iş yolunda geçirdiği kaza ya da mesleğe bağlı hastalık durumunda tedavi giderlerini ve gerekirse iş göremezlik ödeneğini bu sigorta kapsamında alır. Prim ödemeleri okul aracılığıyla yürütülen zorunlu stajlarda devlete aittir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj sigortası, birçok öğrencinin yeterince bilmeden başladığı ama bir kaza ya da sorun yaşayınca öğrenmek zorunda kaldığı bir konudur. Bu rehber kimin ödemesini yaptığını, neyi kapsadığını ve emekliliğe etkisini açıklar.
        </p>
        <Callout>
          <strong className="text-indigo-900">Önemli ayrım:</strong> Staj sigortası yalnızca <em>kısa vadeli sigorta kollarını</em> (iş kazası, meslek hastalığı) kapsar. Emeklilik, hastalık yardımı ve işsizlik sigortasını kapsayan uzun vadeli sigorta kollarına staj döneminde prim yatırılmaz.
        </Callout>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Staj hakkını bilen öğrenci daha güçlü başvurur</p>
          <p className="text-sm text-gray-600">Staj sigortasını öğrendin — şimdi stajı kazan. Hazırlık değerlendirmesi ile başvuruna somut güç katmanı ekle.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz başla
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Staj Sigortasını Kim Öder?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Stajın türüne göre sigorta yükümlülüğü farklılaşır:
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet>
            <strong>Üniversite zorunlu stajı:</strong> Sigorta yükümlülüğü okula aittir. Üniversite, staj süresince öğrencinin primini SGK'ya öder. Öğrencinin herhangi bir ödeme yapması gerekmez.
          </Bullet>
          <Bullet>
            <strong>Ulusal Staj Programı (USP) kapsamındaki stajlar:</strong> Sigorta işveren tarafından karşılanır. USP'nin avantajlarından biri de budur.
          </Bullet>
          <Bullet>
            <strong>Gönüllü ve lise stajları:</strong> Yasal zorunluluk olmadığından sigorta yükümlülüğü belirsizdir. Bazı firmalar gönüllü olarak sigorta yaptırır; bazıları yaptırmaz. Staj başlamadan önce bu durumu yazılı olarak netleştirmek — bir e-posta bile yeterlidir — olası sorunların önüne geçer.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Staj Sigortası Emekliliği Etkiliyor mu?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu soru özellikle uzun vadeli hesaplar yapanlar için önemlidir. Kısa cevap: staj sigortası sigorta başlangıç tarihi olarak sayılmaz — çünkü emekliliği belirleyen uzun vadeli sigorta kollarına prim yatırılmaz.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ancak bir istisna mevcuttur: <strong>Kadınlar için emeklilik koşulları</strong> bağlamında, bazı hesaplamalarda staj süresinin dolaylı bir etkisi olabileceğine dair yorumlar mevcuttur. Bu konu bireysel koşullara bağlı olduğundan, spesifik bir soru varsa SGK danışma hattını veya mali müşaviri aramak en doğru bilgiye ulaştırır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Staj Başlamadan Önce: Kontrol Listesi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Herhangi bir staja başlamadan önce aşağıdaki noktaları netleştirmek, olası sorunları önler:
        </p>
        <ul className="space-y-2 mb-6">
          <Bullet>Sigorta kimin tarafından yapılıyor? (Okul mu, işveren mi?)</Bullet>
          <Bullet>Sigorta başlangıç tarihi staj başlangıcınla örtüşüyor mu?</Bullet>
          <Bullet>Staj ücreti ödenecek mi, ödenecekse ne zaman?</Bullet>
          <Bullet>Staj defteri zorunlu mu ve kim onaylayacak?</Bullet>
          <Bullet>Staj süresi ve çalışma saatleri yazılı olarak belirlendi mi?</Bullet>
        </ul>
        <Check>Bu sorular e-posta yoluyla sormak ve cevapları kayıt altına almak, ilerleyen dönemde yaşanabilecek anlaşmazlıklarda seni korur.</Check>
      </section>
    </>
  ),

  'staj-nasil-bulunur': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Üniversite stajı bulmak lise stajından yapısal olarak farklıdır: daha fazla fırsat var, ama rekabet de çok daha yüksek. Büyük şirketlerin formal programları belirli dönemlerde açılır ve hızla dolar; KOBİ'ler ise yıl boyu esnek başvuru kabul eder. Bu rehber, üniversite öğrencilerine hangi kanala ne zaman odaklanacaklarını adım adım anlatıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Adım 1: Üniversite Kariyer Merkezini Kullan</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye'deki büyük üniversitelerin kariyer merkezleri, şirketlerle protokol anlaşmaları çerçevesinde belirli staj kontenjanlarını doğrudan öğrencilere iletir. Bu pozisyonlar genel ilan platformlarında görünmez — yalnızca kariyer merkezi duyurularında yer alır.
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet><strong>E-posta listesine kayıt ol:</strong> Kariyer merkezinin duyuru listesine kaydolmak, diğer öğrencilerden önce haberi almanızı sağlar. Özellikle 1. ve 2. sınıfta yapılan kayıt çok daha uzun vadeli avantaj sunar.</Bullet>
          <Bullet><strong>Kariyer günlerine katıl:</strong> Her yarıyılda düzenlenen kariyer günlerinde şirket temsilcileriyle yüz yüze tanışmak, dijital başvurudan çok daha güçlü bir izlenim bırakır. İşe alım yöneticileri yüz yüze karşılaştıkları adayları hatırlar.</Bullet>
          <Bullet><strong>Kariyer danışmanıyla görüşün:</strong> CV incelemesi ve sektör bağlantıları için kariyer danışmanları somut destek sağlayabilir. Birçok öğrenci bu kaynağı hiç kullanmıyor.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Adım 2: Başvuru Takvimini Öğren</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Büyük şirketlerin yaz stajı döngüsü, öğrencilerin çoğunun sandığından çok daha erken başlar. Zamanlama hatası en sık yapılan ve en kolay önlenebilir hatadır.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-4">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Şirket türü</th>
                <th className="text-left p-4 font-semibold text-gray-700">Başvuru dönemi</th>
                <th className="text-left p-4 font-semibold text-gray-700">Staj dönemi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Kurumsal (KPMG, büyük bankalar, holdinglar)', 'Eylül–Kasım', 'Yaz (Haz–Ağu)'],
                ['Orta ölçekli şirketler', 'Ocak–Mart', 'Yaz veya dönem içi'],
                ['Startuplar ve KOBİler', 'Yıl boyu', 'Esnek'],
                ['Kamu kurumları', 'Mart–Nisan', 'Yaz (zorunlu staj dönemi)'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 text-gray-900">{row[0]}</td>
                  <td className="p-4 text-gray-600">{row[1]}</td>
                  <td className="p-4 text-gray-600">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Callout color="amber">
          <strong>"Yaz gelince bakarım" tuzağı:</strong> Kurumsal programların büyük çoğunluğu Kasım'da kapanır. Sonbaharı kaçıranlar için Ocak–Mart KOBİ ve orta ölçekli şirketlerde ikinci en güçlü penceredir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Adım 3: Doğru Platformları Kullan</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye'deki üniversite öğrencileri için en verimli staj arama kanalları:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Kariyer.net:</strong> Türkiye'nin en büyük iş arama platformu. "Staj" filtresiyle sektöre ve şehre göre ilanları daraltın. Büyük şirketlerin büyük çoğunluğu ilanlarını burada yayımlar.</Bullet>
          <Bullet><strong>Youthall:</strong> Genç profesyoneller ve öğrencilere yönelik Türkiye platformu. Şirket kültürü değerlendirmeleri ve stajyer deneyimleri burada bulunur — başvurmadan önce şirket profilini okumak değerlidir.</Bullet>
          <Bullet><strong>LinkedIn Jobs:</strong> "Staj" veya "intern" anahtar kelimesiyle filtreleyin; şehir ve sektör ekleyin. Profilinizde "staj arıyorum" belirtmek işe alım uzmanlarının sizi bulmasını da sağlar.</Bullet>
          <Bullet><strong>Şirket kariyer sayfaları:</strong> Hedeflediğiniz 5–10 şirketin kariyer sayfasını aylık kontrol edin. Büyük şirketler öğrenci programlarını kendi sayfalarında duyurur, üçüncü taraf platformlara iletmez.</Bullet>
          <Bullet><strong>Üniversite mezun ağı:</strong> LinkedIn'deki mezun grupları ve üniversite özel platformları, direkten bağlantı kurmak için en az değerlendirilen kaynaklardan biridir.</Bullet>
        </ul>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Başvurmadan önce hazırlığını ölç</p>
          <p className="text-sm text-gray-600">Doğrulanmış bir yetenek skoru, motivasyon mektubuna somut bir referans noktası katar. Rekabetçi başvurularda fark yaratır.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz değerlendirme
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Adım 4: Doğrudan Başvuru — Soğuk E-posta ve LinkedIn DM</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İlan olmayan pozisyonlar için doğrudan ulaşmak, özellikle KOBİ ve startup ekosisteminde etkilidir. İki kanal işe yarıyor:
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet><strong>Soğuk e-posta:</strong> Şirketi araştırdığınızı gösteren iki cümle, kim olduğunuz ve net bir istek. Konu satırı: "Staj Başvurusu — [Ad Soyad], [Okul] [Bölüm]". Eki: bir sayfalık CV. Beş cümleyi geçmesin.</Bullet>
          <Bullet><strong>LinkedIn bağlantı isteği + mesaj:</strong> Hedef şirketin İK veya ilgili departman yöneticisine bağlantı isteği gönderin. Bağlantı kabul edilirse kısa bir mesaj: şirketi neden seçtiğinizi ve ne aradığınızı iki cümlede belirtin. CV ile başlatmayın — önce konuşma kurun.</Bullet>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Gerçekçi beklenti:</strong> 10–15 doğrudan başvurudan 1–2 olumlu yanıt almak başarı sayılır. 10 iş günü içinde yanıt gelmezse tek satırlık kibarca bir hatırlatma gönderilebilir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Adım 5: Başvuru Materyallerini Hazırla</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Üniversite staj başvurusu genellikle iki belgeden oluşur:
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet><strong>CV:</strong> Bir sayfa. Eğitim, ilgili dersler veya projeler, varsa önceki deneyim, beceriler. Not ortalaması 3.0 üzerindeyse eklenmesi avantajlıdır; altındaysa zorunlu değildir. <a href="/tr/blog/staj-icin-cv-nasil-yazilir" className="text-indigo-600 hover:underline font-medium">Staj CV'si nasıl yazılır rehberimiz</a> adım adım yapıyı ve sektöre göre örnekleri açıklıyor.</Bullet>
          <Bullet><strong>Motivasyon mektubu:</strong> Büyük şirket başvurularında neredeyse her zaman gerekli. Üç şeyi yanıtlayan bir paragraf yeterli: neden bu şirket, neden bu pozisyon, bu stajdan spesifik olarak ne öğrenmek istiyorsunuz? Genel ifadelerden kaçının — bir cümle bile özgün referans içermeli.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Başvurunuz olumlu yanıt alırsa, <a href="/tr/blog/staj-mulakati-hazirlik-rehberi" className="text-indigo-600 hover:underline font-medium">mülakat hazırlık rehberimiz</a> iş deneyimi olmadan etkili yanıtlar vermeyi adım adım anlatıyor.
        </p>
      </section>
    </>
  ),

  'yaz-staji-lise-ogrencisi': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Yaz tatili, lise öğrencileri için en verimli staj penceresidir — okul yükümlülükleri yoktur, dikkat dağıtıcı faktörler en az düzeydedir ve işverenler yaz programlarına hazırlıklıdır. Ancak bu fırsattan gerçekten yararlanabilmek için doğru zamanda doğru adımları atmak gerekir. Bu rehber, 2026 yaz stajı fırsatlarını, başvuru takvimlerini ve en etkili stratejileri ele alır.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Neden Yaz Stajı?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yaz stajlarının diğer dönemlerden farkı yoğunluk ve sürekliliktir. 2-4 haftalık tam zamanlı bir yaz stajı, yarı zamanlı bir döneme yayılan stajdan çok daha derin öğrenme sağlar. Proje takip eder, sonuçları görürsün, ekibe gerçek anlamda dahil olursun.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Birleşik Krallık&apos;ta büyük şirketlerin büyük çoğunluğu yaz programlarını Haziran-Ağustos aylarında yürütür. Daha küçük şirketler ise esnek davranarak Temmuz-Ağustos başlangıçlı programlar sunar.
        </p>
        <Callout>
          <strong className="text-indigo-900">Araştırma bulgusu:</strong> Education and Employers tarafından yürütülen boylamsal çalışmalar, yaz döneminde gerçekleştirilen yapılandırılmış yerleştirmelerin — en az iki hafta süren — akademik yıl boyunca yapılan kısa temaslardan ölçülebilir biçimde daha güçlü gelişimsel etki bıraktığını ortaya koyuyor.
        </Callout>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Başvuru döneminden önce hazırlığını tamamla</p>
          <p className="text-sm text-gray-600">Yaz stajı başvuruları hızlı dolar. Hazırlık skorunu şimdi al, dönem açıldığında hazır başvur.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Hazırlık skorunu al
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Başvuru Takvimi: Ne Zaman Harekete Geçmeli?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yaz stajı başvuruları için zamanlama kritiktir. İşte şirket büyüklüğüne göre başvuru takvimleri:
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet><strong>Büyük şirketler ve kurumsal programlar (Tesco, Deloitte, NHS vb.):</strong> Başvurular Kasım-Ocak arası açılır. Haziran başlangıçlı bir program için en geç Şubat sonuna kadar başvurman gerekir.</Bullet>
          <Bullet><strong>Orta ölçekli şirketler:</strong> Ocak-Mart arası başvurular için en aktif dönemdir. Nisan&apos;a kalan fırsatlar giderek azalır.</Bullet>
          <Bullet><strong>Küçük işletmeler ve startuplar:</strong> Yıl boyunca başvuru kabul ederler. Mart-Mayıs, yerel şirketlere doğrudan ulaşmak için ideal penceredir.</Bullet>
          <Bullet><strong>Uzaktan ve sanal programlar:</strong> Daha kısa hazırlık süreleriyle çalışır; bazı programlar 4-6 hafta öncesinde hâlâ açık olabilir.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">2026 Yaz Stajı Fırsatları: Hangi Sektörler Öne Çıkıyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Her sektörün yaz programlarına yaklaşımı farklıdır. İşte lise öğrencileri için en erişilebilir alanlar:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>
            <strong>Teknoloji:</strong> Google, Microsoft, Amazon gibi büyük şirketlerin lise programları son derece rekabetçidir ve binlerce başvuru alır. Ancak yerel yazılım şirketleri ve startuplar çok daha erişilebilir seçenekler sunar. Springpod&apos;daki sanal teknoloji deneyimleri iyi bir başlangıç noktasıdır.
          </Bullet>
          <Bullet>
            <strong>Finans ve iş dünyası:</strong> Birçok muhasebe firması (KPMG, PwC, EY) lise öğrencilerine yönelik sanal iş deneyimi programları sunuyor. Bu programlar ücretli olmasa da CV&apos;ne büyük değer katıyor.
          </Bullet>
          <Bullet>
            <strong>Medya ve dijital pazarlama:</strong> Yerel ajanslar, sosyal medya yönetimi veya içerik üretiminde yaz stajcısı arar. Portföy oluşturma açısından son derece değerli.
          </Bullet>
          <Bullet>
            <strong>Sağlık ve kamu sektörü:</strong> NHS ve yerel belediyeler gönüllü ya da yapılandırılmış iş deneyimi programları sunar — ücretli olmayabilir ancak kariyer açısından güçlü bir referans oluşturur.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Uzaktan Yaz Stajı: Gerçek mi, Taklidi mi?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          COVID sonrasında uzaktan stajlar kalıcı hale geldi. Teknoloji ve dijital sektörlerdeki işverenler, coğrafi kısıtlamalar olmadan yetenekli öğrencilere ulaşabilmek için uzaktan programları artık standart olarak sunuyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Uzaktan stajın "gerçek" olup olmadığını şu kriterlerle değerlendir:
        </p>
        <ul className="space-y-2 mb-6">
          <Bullet>Düzenli video toplantılar ve mentorluk var mı?</Bullet>
          <Bullet>Sana özgü, tamamlaman beklenen gerçek bir proje var mı?</Bullet>
          <Bullet>Süre sonunda değerlendirme veya referans mektubu sunuluyor mu?</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Bu kriterleri karşılayan bir uzaktan staj, yüz yüze stajdan hiçbir biçimde daha az değil.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yaz Stajından En Fazla Verimi Almak</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Stajı tamamlamak yeterli değil — stajdan aktif olarak öğrenmek gerekir. Deneyimi gerçek bir kazanıma dönüştüren pratik adımlar:
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet><strong>Günlük not tut:</strong> Her gün üç cümle: bugün ne yaptım, ne öğrendim, bir sonraki adım ne? Bu notlar üniversite kişisel beyanında somut malzeme olacak.</Bullet>
          <Bullet><strong>Soru sormaktan çekinme:</strong> İşverenler soru soran stajyerleri değer verir — bu ilgi ve öğrenme isteğinin göstergesidir.</Bullet>
          <Bullet><strong>Küçük bir proje öner:</strong> İkinci haftanın sonunda, fark ettiğin bir problemi veya iyileştirme fırsatını ekibine sunabilirsin. Bu inisiyatif çoğu zaman güçlü bir referansa dönüşür.</Bullet>
          <Bullet><strong>LinkedIn bağlantısı kur:</strong> Staj sonunda, birlikte çalıştığın kişilerle LinkedIn bağlantısı kurmak profesyonel ağını erken oluşturur.</Bullet>
        </ul>
      </section>
    </>
  ),

  'staja-hazirlik-guclu-yonlerini-bul': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Staj başvurusu yapmadan önce kendini tanımak — hangi alanlarda güçlü olduğunu, hangi ortamlarda öne çıktığını ve nerede gelişim alanın olduğunu bilmek — hem doğru izi seçmeni hem de işverene daha ikna edici biçimde kendini ifade etmeni sağlar. Bu rehber, öz değerlendirmenin neden kritik olduğunu ve bunu sistematik biçimde nasıl yapabileceğini açıklar.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Neden Öz Değerlendirme?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İşverenler, staj başvurularını değerlendirirken en çok iki şeye bakıyor: motivasyon ve öz farkındalık. Kendi güçlü yönlerini bilinçli olarak ifade edebilen bir aday, benzer özgeçmişe sahip onlarca adaydan ayrışır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          CIPD&apos;nin (2023) araştırması, İngiliz işverenlerinin yeni başlayanlarda en çok eksikliğini hissettikleri özelliğin teknik bilgi değil, öz değerlendirme yetkinliği olduğunu ortaya koydu: kendi güçlü ve zayıf yönlerini gerçekçi biçimde tanımlamak.
        </p>
        <Callout>
          <strong className="text-indigo-900">Pratik sonuç:</strong> "Güçlü yönlerim neler?" sorusuna veren "çalışkanlık ve ekip ruhu" gibi jenerik cevaplar, işvereni ikna etmiyor. "Sayısal analizde güçlüyüm ve belirsiz verileri görselleştirme konusunda pratik yapıyorum" gibi spesifik bir ifade çok daha etkilidir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İşverenler Gerçekte Ne Arıyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lise yaşındaki stajyerlerde işverenlerin aradığı beş özellik araştırmalarda tutarlı biçimde öne çıkıyor:
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet><strong>Sorumluluk alma:</strong> Verilen görevi sonuna kadar tamamlamak ve zamanında teslim etmek. Bu basit görünür ama işverenlerin en çok değer verdiği özelliktir.</Bullet>
          <Bullet><strong>Merak ve öğrenme isteği:</strong> Soru sormak, araştırmak ve bağlamı anlamaya çalışmak. Teknik bilgi sonradan öğrenilebilir; merak öğretilemez.</Bullet>
          <Bullet><strong>Yazılı iletişim:</strong> Net, kısa ve düzgün bir e-posta yazmak. Bu beceri çoğu lise öğrencisinde gelişime açıktır.</Bullet>
          <Bullet><strong>Geribildirim alabilmek:</strong> Eleştiriyi kişisel algılamadan, gelişim için kullanmak. İşverenler bunu hem gözlemler hem de değer verir.</Bullet>
          <Bullet><strong>Proaktiflik:</strong> Görev bittikten sonra "başka yardımcı olabileceğim bir şey var mı?" diyebilmek. Bu basit bir soru, stajyeri sıradan bir katılımcıdan ayırır.</Bullet>
        </ul>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Güçlü yanlarını bilerek doğru ize başvur</p>
          <p className="text-sm text-gray-600">Teknoloji mi, iş dünyası mı, veri mi? Değerlendirme, ilgi profilini ve alan hazırlığını birlikte ölçer.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          İz uyum testini başlat
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Hangi Staj İzine Uygunsun?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dört temel staj izinin her biri farklı bir beceri ve ilgi profiline hitap eder. Hangisin?
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>
            <strong>Teknoloji:</strong> Mantıksal problem çözme, sistemlerin nasıl çalıştığını merak etme ve belirli bir hedefe ulaşmak için adım adım düşünme. Matematik veya bilgisayar derslerinde soyut kavramları seviyorsan bu iz sana uygun olabilir.
          </Bullet>
          <Bullet>
            <strong>İş Dünyası:</strong> İnsanları nasıl etkileyeceğini düşünme, organizasyonel dinamikleri okuma ve büyük resmi görme. Liderlik, ikna ve strateji ilgi alanlarınsa bu iz öne çıkar.
          </Bullet>
          <Bullet>
            <strong>Veri Analitiği:</strong> Sayılarla rahat olmak, örüntüler aramak ve kanıta dayalı sonuçlara ulaşmak. İstatistik, ekonomi veya veri görselleştirmede doğal bir ilgin varsa bu iz sana uygun.
          </Bullet>
          <Bullet>
            <strong>Dijital Pazarlama:</strong> İnsan psikolojisini anlamak, yaratıcı içerik üretmek ve kitlelerin neden bir şeyle ilgilendiğini merak etmek. Sosyal medya, yazma ve hikaye anlatımı ilgini çekiyorsa bu iz değerlendir.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Değerlendirme Sonuçlarını Başvurunda Nasıl Kullanırsın?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry&apos;nin staj değerlendirmesi, hazırlık seviyeni ve güçlü yönlerini somut verilerle ortaya koyar. Bu bilgileri iki biçimde başvuruna yansıtabilirsin:
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet><strong>Kapak mektubunda:</strong> "Veri analitiği alanında güçlü yönlerim olduğunu bağımsız bir değerlendirmeyle doğruladım; özellikle nicel akıl yürütme ve veri yorumlamada yüksek puan aldım." gibi spesifik ifadeler, jenerik iddiaların önüne geçer.</Bullet>
          <Bullet><strong>Mülakatta:</strong> Güçlü yönlerini açıklarken değerlendirme sonuçlarına atıfta bulunmak, öz değerlendirmeni güvenilir bir kaynakla destekler. Bu, işverenlerin dikkat ettiği öz farkındalık göstergesidir.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Değerlendirme sonucun beklediğinden düşük çıkarsa paniğe kapılma. Rapordaki gelişim alanları, başvurmadan önce odaklanman gereken konuları gösterir. Birçok öğrenci 4-6 haftalık kasıtlı çalışmanın ardından belirgin ilerleme kaydediyor.
        </p>
        <Check>Değerlendirmeyi staj başvurusu öncesinde yapmak, hem doğru izi seçmene hem de başvurunu kişiselleştirmene yardımcı olur. Ücretsiz ve 20 dakika sürer.</Check>
      </section>
    </>
  ),

  'pisa-nedir-is-hayatini-sekillendiren-sinav': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Yirmi yılı aşkın süredir öğrencilerle çalışıyorum. Bu sürede bir şeyi fark ettim: aileler çocuklarının okul notlarını yakından takip ediyor, ama çocuklarının gerçek dünyaya ne kadar hazır olduğunu nadiren biliyor. İşte PISA tam bu boşluğu doldurmak için tasarlanmış — ve sonuçları her zaman rahatlatıcı değil.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu yazıyı bir istatistik raporu olarak yazmıyorum. Sizi endişelendirmek için de değil. Ama bir eğitmen olarak dürüst olmak zorundayım: PISA&#39;nın ölçtüğü şeyler ile çocuklarımızın hayata çıktığındaki gerçek hazırlık düzeyi arasında hâlâ önemli bir mesafe var. Bu mesafeyi görmek, kapatmanın ilk adımı.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA, İngilizce açılımıyla <em>Programme for International Student Assessment</em> — Uluslararası Öğrenci Değerlendirme Programı. OECD (Ekonomik İşbirliği ve Kalkınma Örgütü) tarafından her üç yılda bir düzenlenen bu değerlendirme, 91 ülkede yaklaşık 690.000 öğrenciyi aynı metodoloji ile ölçüyor. Katılımcılar 15 yaşındaki öğrenciler — lise döneminin tam ortasındaki gençler.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA&#39;yı sıradan bir sınavdan ayıran şey şu: öğrencileri ne bildikleri için değil, bildiklerini gerçek yaşam sorunlarına uygulayıp uygulayamadıkları için değerlendiriyor. Bir matematik sorusu sormak yerine, bir alışveriş listesini en verimli şekilde nasıl planlayacağınızı soruyor. Bir fen bilgisi sorusu sormak yerine, bir gazete haberindeki bilimsel iddiayı nasıl değerlendireceğinizi soruyor. PISA 2025&#39;ten itibaren hesaplamalı problem çözme de tabloya eklendi — dijital çağda giderek daha kritik bir yetkinlik.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye ilk kez 2003 yılında PISA&#39;ya katıldı. O tarihten bu yana her döngüde ülkenin eğitim sistemindeki ilerleme veya gerileme net biçimde görünür hale geliyor.
        </p>
        <Callout>
          <strong className="text-indigo-900">Önemli not:</strong> PISA bir sıralama yarışması değil. Hiçbir öğrenci bireysel olarak PISA&#39;ya girmez; sınav, ulusal eğitim sistemlerini değerlendirmek için tasarlanmış temsili bir örnekleme dayanır. Ama bu, sonuçların bireysel çocuklar için önemsiz olduğu anlamına gelmiyor — tam tersine.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA 2025 Nedir? Türkiye Ne Elde Etti?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025, 91 ülkedeki öğrencilerin 2024–2025 öğretim yılında katıldığı en güncel değerlendirme döngüsüdür. Sonuçlar 2026 yılında kamuoyuyla paylaşıldı. Türkiye açısından haberler genel olarak iyi — ve bunu içtenlikle söylüyorum.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye, PISA 2025&#39;te matematik, okuma ve fen bilimlerinin <strong>üçünde birden 2022 döngüsüne kıyasla ilerleme kaydetti</strong>. Bu başarıyı gösteren az sayıda ülkeden biri. Okuma ve fen bilimlerinde OECD ortalamasının üzerine çıktı; matematikte de OECD ortalamasına yakın bir konuma geldi. Minimum yeterlilik düzeyi olan Seviye 2&#39;nin üzerindeki öğrenci oranı da artış gösterdi: fen bilimlerinde öğrencilerin yüzde seksen biri bu eşiği aştı — OECD ortalamasının yedi puan üzerinde.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          2015&#39;ten bu yana bakıldığında tablo daha da etkileyici: matematikte düşük performanslı öğrenci oranı 16 puan, okumada 16 puan, fen bilimlerinde ise 25 puan azaldı. Bu, on yıllık gerçek bir sistemik ilerleme.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Peki neden hâlâ kaygı duyuyorum? Çünkü bu tablo, bütün resmi göstermiyor.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Fen bilimleri</strong> — Öğrencilerin %81&#39;i Seviye 2 veya üzerinde. OECD ortalaması: %74. İyi haber.</Check>
          <Check><strong>Okuma</strong> — Öğrencilerin %76&#39;sı Seviye 2 veya üzerinde. OECD ortalaması: %69. İyi haber.</Check>
          <Check><strong>Matematik</strong> — Öğrencilerin %64&#39;ü Seviye 2 veya üzerinde. OECD ortalaması: %65. Neredeyse eşit — ama bu, her üç öğrenciden birinin hâlâ minimum düzeyin altında olduğu anlamına geliyor.</Check>
          <Bullet><strong>Hesaplamalı problem çözme</strong> — OECD ortalamasının <em>altında</em>. Dijital ekonomi için en kritik alan burada zayıf.</Bullet>
          <Bullet><strong>Üst performanslılar</strong> — Seviye 5 veya 6&#39;ya ulaşan öğrenci oranı fen ve matematikte yalnızca %7–8. Uluslararası rekabette öne çıkabilecek öğrenci havuzu henüz yeterince geniş değil.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA 2026 Nedir? Bu Sorunun Cevabı Sizi Şaşırtabilir</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bana sık sık &quot;PISA 2026 sonuçları ne zaman açıklanacak?&quot; diye soruyorlar. Anlayışla karşılıyorum — çünkü PISA 2025&#39;in sonuçları 2026 yılında yayımlandı. Bu zaman farkı doğal bir kafa karışıklığı yaratıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Gerçek şu: <strong>PISA 2026 diye bir değerlendirme yoktur.</strong> PISA üç yılda bir yapılır. Sıradaki döngüler: PISA 2022, PISA 2025, PISA 2028. 2026 yılında kamuoyuyla paylaşılan sonuçlar, 2025&#39;te yapılan sınava aittir. Dolayısıyla bu yıl &quot;PISA 2026 sonuçları&quot; arayanlar aslında PISA 2025 verilerine ulaşmaya çalışıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bir sonraki değerlendirme PISA 2028 olacak. Sonuçları ise 2029 yılında açıklanacak. Bugün lise öğrencisi olan bir çocuk bu döngüde artık değerlendirme dışında kalacak — şu anki hazırlık penceresinin kapanmadan önce kullanılması gereken nedenlerinden biri bu.
        </p>
      </section>

      <section>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">PISA'nın ölçtüğü becerileri iş hayatında kanıtla</p>
          <p className="text-sm text-gray-600">Analitik düşünme ve problem çözme — staj değerlendirmemiz aynı becerileri iş yeri bağlamında ölçer.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz başla
        </Link>
      </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA Başarısı İş Hayatında Başarıdır — Ama Nasıl?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu iddiayı duyduğunuzda belki &quot;abartıyor&quot; diye düşündünüz. Haklısınız — doğrudan bir nedensellik yok. PISA&#39;da yüksek puan almak, otomatik olarak iyi bir kariyer garantisi vermiyor. Ama bağlantı, düşündüğünüzden çok daha derine gidiyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA&#39;nın ölçtüğü şeye yakından bakın: <em>bilgiyi gerçek yaşam bağlamına uygulama, karmaşık metinleri anlama ve yorumlama, problem çözme süreçlerini planlama.</em> Şimdi modern işverenlerin aradığı yetkinliklere bakın: analitik düşünme, karmaşık bilgiyi işleme, belirsiz koşullarda karar alma. İkisi aynı liste.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          OECD&#39;nin uzun vadeli araştırmaları tutarlı biçimde gösteriyor: PISA puanları yüksek olan ülkelerde bireysel gelir seviyeleri, üretkenlik ve iş piyasasına entegrasyon oranları da daha yüksek. Bu bir korelasyon — ama boşuna değil. PISA&#39;nın ölçtüğü yetkinlikler, iş hayatının gerçekten talep ettiği yetkinliklerle örtüşüyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA Seviye 2 — minimum yeterlilik eşiği — şunu tanımlar: öğrenci, &quot;basit bir durumu matematiksel olarak nasıl temsil edebileceğini doğrudan talimat almadan yorumlayabilir ve tanıyabilir.&quot; Bu tanımı okuyunca aklıma hep şu geliyor: bir bütçe hesabı yapacak, bir raporu okuyup karar verecek, bir müşteriyle iletişim kuracak bir genç için bu minimum bile yetmez. İş hayatı Seviye 2&#39;yi çok hızlı aşıyor.
        </p>
        <Callout>
          <strong className="text-indigo-900">Eğitmen notu:</strong> PISA&#39;nın hesaplamalı problem çözme alanını 2025&#39;te tabloya eklemesi tesadüf değil. Yapay zekanın iş süreçlerine entegre olduğu bir dünyada, algoritmik düşünme ve dijital problem çözme artık temel okuryazarlık kapsamına girdi. Türkiye&#39;nin bu alanda OECD ortalamasının altında kalması, gelecek 10 yılın iş piyasası açısından en kritik endişe noktası.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Beni Asıl Kaygılandıran: Sayıların Arkasındaki Tutumlar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bir öğrencinin tutumu, puanından çok daha fazla şeyi anlatır. PISA 2025, Türkiye&#39;deki öğrencilerin tutumlarına ilişkin bazı bulgular da paylaştı — ve bu bulgular, puanlardan daha dikkat gerektiriyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Güzel olan: Türk öğrencilerin yüzde altmış sekizi zorlu bir çalışmayla karşılaştığında ek çaba harcadığını belirtiyor. Bu oran OECD ortalamasının sekiz puan üzerinde. Öğrencilerimiz motive — bu gerçek ve değerli.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kaygı verici olan: Öğrencilerin yüzde yirmi sekizi &quot;okul beni yetişkin hayata hazırlamak için pek az şey yaptı&quot; ifadesine katıldığını söylüyor. OECD ortalaması yüzde yirmi dört. Türkiye bu oranın dört puan üzerinde.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bunu somutlaştırayım: her dört öğrenciden biri, geçirdiği yıllar sonunda okulun kendisini hayata hazırlamadığını hissediyor. Bu hem bir tutum sorunu hem de bir sistem sinyali. Ve bu his yanlış değil — çünkü PISA&#39;nın ölçtüğü yetkinlikler ile günlük okul deneyimi arasında gerçek bir boşluk var.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          İş hayatı bu boşluğu tolere etmiyor. Bir öğrenci ne kadar iyi not alırsa alsın, bilgiyi gerçek problemlere uygulama pratiği yapmamışsa, mülakatlarda ve ilk iş yıllarında bu eksiklik kendini gösteriyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuz PISA&#39;ya Girmiş Olsaydı Dünya Sıralamasında Nerede Olurdu?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA bireysel öğrencileri sınavdan geçirmez — ulusal düzeyde seçilen temsili bir örnekle çalışır. Yani çocuğunuzun &quot;PISA puanı&quot; hiçbir zaman resmi olarak hesaplanmaz. Ama şu soruyu sormak mümkün: <em>eğer girmiş olsaydı, 91 ülkedeki 690.000 yaşıt arasında nerede dururdu?</em>
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu soruyu cevaplamak için bir çocuğun PISA ile aynı metodolojiye — Madde Tepki Teorisi (IRT) — dayanan bir değerlendirmeden geçmesi gerekir. IRT, soruları öğrencinin verdiği yanıtlara göre anlık olarak ayarlayan uyarlanabilir bir ölçüm sistemidir. PISA&#39;nın bu yöntemi tercih etmesinin nedeni, hem çok zayıf hem de çok güçlü öğrencileri aynı ölçekte doğru biçimde konumlandırabilmesidir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry&#39;nin akademik değerlendirmesi tam olarak bu metodoloji üzerine kurulu. 6–17 yaş arası çocuklara matematik, sözel akıl yürütme, sayısal akıl yürütme ve İngilizce alanlarında uyarlanabilir sorular yöneltiyor; sonuçta PISA ile aynı uluslararası ölçeğe hizalanmış standartlaştırılmış bir puan üretiyor. Bu puan, çocuğunuzun kendi okul içindeki konumunu değil — küresel dağılımdaki yerini gösteriyor.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Ölçeği okumak:</strong> Puan 100 ise uluslararası ortalama. 115, yaklaşık küresel ilk %16. 130, yaklaşık ilk %2. Türkiye&#39;deki bir öğrenci okulunda &quot;iyi&quot; olabilir ama uluslararası ölçekte gerçekte nerede durduğunu ancak bu tür kalibre edilmiş bir değerlendirmeyle öğrenebilir.
        </Callout>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bence her ebeveynin bu soruyu en az bir kez sormaya hakkı var. Not karnesi okulun içine bakıyor; bu değerlendirme dışarıya — dünyaya — bakıyor. Ve iki tablo her zaman aynı hikayeyi anlatmıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Değerlendirme bir saatten kısa sürüyor, tamamen ücretsiz ve herhangi bir kayıt olmadan başlatılabiliyor. Sonuçlar anında görüntüleniyor; dört alan için ayrı alt puanlar ve küresel yüzdelik dilim karşılaştırması içeriyor.
        </p>
        <div className="mt-6 mb-2">
          <a
            href="/tr#akademik"
            className="inline-flex items-center gap-2 bg-[#4F46E5] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#4338CA] transition-colors"
          >
            Çocuğunuzun dünya sıralamasını öğrenin — ücretsiz
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA&#39;nın Ölçtüğünü Gerçek Hayatta Geliştirmenin Yolu</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ailelere her zaman şunu söylerim: PISA&#39;ya hazırlanmak için PISA kitabı çözmek gerekmez. PISA&#39;nın ölçtüğü yetkinlikler — bilgiyi bağlama uygulama, kritik okuma, problem çözme süreci — ancak gerçek bağlamlarda gelişir. Ve bu bağlamların en güçlüsü iş deneyimidir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bir lise öğrencisi gerçek bir ortamda çalışırken ne oluyor? Belirsiz talimatlarla başa çıkmayı öğreniyor — PISA&#39;nın ölçtüğü problem çözme sürecinin tam kendisi. Bir rapor yazıyor, bir sunum yapıyor — okuma ve iletişim yetkinliği pratikte gelişiyor. Rakamları anlıyor, kararların hesabını tutuyor — matematiksel akıl yürütme sınıftan çok daha anlamlı bir bağlam kazanıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu yüzden PISA başarısı ile iş hayatı başarısı arasındaki bağ şu: ikisi de aynı temel yetkinlikleri gerektiriyor. Ve bu yetkinlikleri en etkili biçimde geliştiren ortam, gerçek işin içinde olmak.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Okuma anlama</strong> — Müşteri e-postasını doğru yorumlamak, bir raporu özetlemek. Sınıfta öğretilir, iş yerinde pekişir.</Bullet>
          <Bullet><strong>Matematiksel akıl yürütme</strong> — Bütçe hesabı, veri yorumlama, maliyet analizi. Rakamların anlam kazandığı yer iş hayatıdır.</Bullet>
          <Bullet><strong>Problem çözme</strong> — Beklenmedik durumla başa çıkma, alternatif üretme. Bunun pratiği ancak gerçek sonuçların olduğu ortamlarda yapılır.</Bullet>
          <Bullet><strong>Hesaplamalı düşünme</strong> — Veri okuma, süreç tasarlama, dijital araçları anlama. Türkiye&#39;nin OECD ortalamasının altında kaldığı bu alan, iş dünyasının en hızlı büyüyen talebi.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye&#39;nin PISA 2025&#39;teki ilerlemesi gerçek ve övünülecek. Ama yüksek not alan öğrencilerimizin bir kısmı, bu notları gerçek dünya bağlamında henüz test etmemiş. İş hayatına geçişte öğrencilerin en çok zorlandığı nokta bu: sınıftaki başarı ile çalışma hayatının talepleri arasındaki köprüyü kuramamak.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Pratik öneri:</strong> PISA&#39;nın ölçtüğü yetkinlikleri geliştirmenin en doğal yolu, lise döneminde yapılandırılmış bir iş deneyimi veya staj programına katılmaktır. Bu hem sınıf bilgisini bağlama oturttur, hem de PISA&#39;nın ölçmekte güçlük çektiği tutum ve iş yeri yetkinliklerini gerçek koşullarda geliştirir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Son Söz: Rakamlar Soğuk, Ama Anlattıkları Gerçek</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA verilerini her okuduğumda şunu hatırlıyorum: bu yüzdeler soğuk rakamlar değil. Her yüzde birinin arkasında yüz binlerce öğrenci var. Ve bu öğrencilerin her biri, bir gün iş başvurusu yapacak, bir mülakatta kendini anlatmaya çalışacak, kariyer seçimleri yapacak.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye PISA 2025&#39;te gerçekten ilerledi. Bu çabayı küçümsemek haksızlık olur. Ama ilerlemenin sürmesi için öğrencilerin okuldaki başarıyı gerçek dünya bağlamına taşıması gerekiyor. Sınıf notu ile işe hazırlık arasındaki köprüyü kurmak, ne devletin ne de okulun tek başına yapabileceği bir şey. Bu köprüyü inşa eden — çoğunlukla — aile desteği ve erken iş deneyimidir.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Çocuğunuz hâlâ lise dönemindeyse, bu pencere açık. PISA 2028&#39;e hazırlık teorik değil; pratik, gerçek ve ulaşılabilir. Nereden başlayacağınızı bilmiyorsanız, aşağıdaki değerlendirme iyi bir başlangıç noktası.
        </p>
      </section>
    </>
  ),

  'international-internship-programs-tr': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Türkiye'de "staj" kelimesi arama motorlarında her yıl milyonlarca kez sorgulanıyor. Ancak son dönemde tabloda belirgin bir kayma var: aramaların giderek artan bir kısmı ulusal programların değil, <strong>yurtdışı staj</strong> fırsatlarının peşinde. Bu değişim tesadüf değil — iş piyasasının globalleşmesi, üniversite kabul kriterlerinin sertleşmesi ve CV'de "yurtdışı staj deneyimi" satırının yarattığı somut avantaj bu ilgiyi besliyor.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu rehber, Türk lise ve üniversite öğrencilerine yönelik olarak 2026 yılı itibarıyla mevcut yurtdışı staj seçeneklerini, Erasmus+ başvuru sürecini, lise öğrencilerine açık yolları ve — sıklıkla göz ardı edilen — bir değerlendirme sınavının başvuru dosyasına kattığı somut avantajı ele alıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Uluslararası staj neden yurt içi stajdan farklıdır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yurtdışı staj (uluslararası staj), öğrencinin kendi ülkesinin dışındaki bir kuruluşta — fiziksel olarak veya uzaktan — yapılandırılmış mesleki deneyim edindiği programdır. Temel farklar üçtür: çalışma dili genellikle İngilizcedir, değerlendirme kriterleri uluslararası standartlara göre belirlenir ve edinilen referansın küresel tanınırlığı vardır — bu da üniversite başvurularında ve yurt dışı master programlarında güçlü bir özgeçmiş kalemi oluşturur. Erişilebilirlik ise programa göre büyük farklılık gösterir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          2026 itibarıyla Türk öğrencilere açık beş ana kanal — başvuru koşulları, takvimleri, hibe/ödeme durumu ve lise-üniversite erişilebilirliği — aşağıdaki karşılaştırma tablosunda ele alınmaktadır:
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Erasmus+ KA131</strong> — AB üyesi veya ortak ülkelerdeki şirket ve kurumlarda 2–12 aylık ücretli staj. Türkiye'deki üniversiteler Erasmus Beyannamesi kapsamında bu programdan yararlanabiliyor. Burs katkısı ülkeye ve süriye göre değişmekle birlikte ortalama aylık 300–600 € bandındadır.</Check>
          <Check><strong>IAESTE</strong> — Mühendislik, fen bilimleri, BT ve mimarlık öğrencileri için teknik staj değişim programı. 80'den fazla ülkede geçerli, başvurular üniversite IAESTE komitesi üzerinden yapılır.</Check>
          <Check><strong>AIESEC</strong> — Genç profesyonellere yönelik küresel staj ve gönüllülük platformu. Türkiye'deki üniversitelerde aktif komiteleri bulunan AIESEC, hem inbound hem outbound staj bağlantısı sağlıyor.</Check>
          <Check><strong>Özel sektör uzaktan programları</strong> — Magenta Networks Global Career Fellowship gibi doğrudan şirket programları, coğrafi kısıtlama olmaksızın yapılandırılmış uzaktan staj deneyimi sunuyor. Lise öğrencileri için bu genellikle tek erişilebilir seçenektir.</Check>
          <Check><strong>LinkedIn ve doğrudan başvuru</strong> — Özellikle teknoloji ve dijital pazarlama alanında faaliyet gösteren küçük ve orta ölçekli uluslararası şirketler, güçlü bir profil ve portföyle kendi ağları üzerinden stajyer kabul ediyor.</Check>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Önemli not:</strong> Erasmus+ ve IAESTE üniversite öğrencilerine yönelik programlardır. Lise öğrencileri için en erişilebilir yollar özel sektör uzaktan programları ve British Council değişim şemalarıdır.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Program Karşılaştırması: Hangi Yol Sizin İçin?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dört ana kanalın temel boyutlarını aşağıdaki tabloda karşılaştırabilirsiniz — hedef kitle, başvuru takvimi, ödeme/hibe ve erişilebilirlik açısından.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-4">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Program</th>
                <th className="text-left p-4 font-semibold text-gray-700">Kimler başvurabilir</th>
                <th className="text-left p-4 font-semibold text-gray-700">Başvuru takvimi</th>
                <th className="text-left p-4 font-semibold text-gray-700">Ödeme / Hibe</th>
                <th className="text-left p-4 font-semibold text-gray-700">Süre</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Erasmus+ KA131', 'Üniversite öğrencileri (Erasmus Beyannameli okul)', 'Kasım–Ocak / Mart–Mayıs', 'Aylık 300–600 € hibe', '2–12 ay'],
                ['IAESTE', 'Mühendislik, fen, BT, mimarlık öğrencileri', 'Ekim–Ocak', 'Ev sahibi kurumun belirlediği harçlık', '6 hafta–3 ay'],
                ['AIESEC', '18+ üniversite öğrencisi (bazı ülkelerde 16+)', 'Sürekli açık', 'Genellikle ücretsiz (gönüllülük bazlı)', '6 hafta–18 ay'],
                ['Uzaktan / Özel programlar', 'Lise (14+) ve üniversite öğrencileri', 'Sürekli açık', 'Çoğunlukla ücretsiz, sertifika sağlar', '2–12 hafta'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-medium text-gray-900">{row[0]}</td>
                  <td className="p-4 text-gray-600">{row[1]}</td>
                  <td className="p-4 text-gray-600">{row[2]}</td>
                  <td className="p-4 text-gray-600">{row[3]}</td>
                  <td className="p-4 text-gray-600">{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Callout color="emerald">
          <strong className="text-emerald-900">Lise öğrencisiyseniz:</strong> Erasmus+ ve IAESTE doğrudan başvurulabilir programlar değildir. En hızlı ve en erişilebilir yol uzaktan özel programlardır — hem İngilizce iş ortamı deneyimi hem de CV'ye uluslararası şirket adı kazandırır.
        </Callout>
      </section>

      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Başvurmadan önce hazırlığını ölç</p>
          <p className="text-sm text-gray-600">Erasmus ve uluslararası staj başvuruları rekabetçidir. Doğrulanmış bir değerlendirme skoru, motivasyon mektubuna somut bir yetkinlik kanıtı ekler.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz değerlendirmeyi başlat
        </Link>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Erasmus staj başvurusu nasıl yapılır</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Erasmus+ KA131 staj hareketliliği Türkiye'deki üniversite öğrencilerinin en çok tercih ettiği uluslararası staj kanalıdır. Başvuru süreci doğrudan AB'ye değil, üniversiteniz aracılığıyla yürür. Adım adım süreç şöyledir:
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>1. Adım — Üniversitenizin Erasmus ofisini ziyaret edin.</strong> Her üniversitenin farklı takvimi ve kontenjanı vardır. Başvuru dönemleri genellikle Kasım–Ocak (güz dönemi) ve Mart–Mayıs (bahar dönemi) arasındadır. Takvimi kaçırmak bir yıl kaybetmek anlamına gelir.</Check>
          <Check><strong>2. Adım — Staj yapacağınız kuruluşu kendiniz bulun.</strong> Erasmus+ genellikle yerleştirme garantisi sunmaz; eşleştirme sizin sorumluluğunuzdadır. LinkedIn, EURES ve şirket kariyer sayfaları başlangıç noktaları. Kuruluş, AB üye ya da ortak ülkesinde kayıtlı olmalı ve yükseköğretim kurumu ya da devlet kurumu olmamalıdır.</Check>
          <Check><strong>3. Adım — Learning Agreement'ı imzalayın.</strong> Öğrenci, üniversite ve ev sahibi kuruluş arasındaki bu üçlü belge; staj görevlerini, süresini ve elde edilecek yetkinlikleri tanımlar. Burs ödemesinin başlaması için bu belge şarttır.</Check>
          <Check><strong>4. Adım — Dil sertifikanızı hazırlayın.</strong> Çoğu program B2 İngilizce (veya ev sahibi ülkenin dili) bekler. Kuruluşun Almanya'da olduğunu biliyorsanız A2/B1 düzeyinde Almanca belgesi de avantaj sağlar.</Check>
          <Check><strong>5. Adım — Motivasyon mektubunu güçlendirin.</strong> Erasmus staj başvurularının zayıf halkası çoğunlukla motivasyon mektubundadır. "Uluslararası deneyim kazanmak istiyorum" yerine spesifik bir yetkinlik boşluğunu ve bu stajın onu nasıl kapattığını anlatın. Doğrulanmış bir değerlendirme skoru burada somut bir referans noktası oluşturur.</Check>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">Pratik ipucu:</strong> Erasmus+ bursunun kesilmemesi için staj süresince aylık rapor zorunluluğunuz olabilir. Başlamadan önce üniversitenizin özel şartlarını teyit edin.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lise öğrencileri için yurt dışı staj programları</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Erasmus+ ve IAESTE gibi büyük AB programları üniversite öğrencilerine yöneliktir. Ancak bu, lise döneminde uluslararası deneyimin imkânsız olduğu anlamına gelmiyor — sadece kanallar farklıdır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          14–18 yaş arasındaki öğrenciler için 2026 itibarıyla gerçekçi seçenekler şunlardır:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Uzaktan staj programları.</strong> Coğrafi kısıtlama olmaksızın çalışmayı mümkün kılan bu programlar, lise öğrencilerinin uluslararası deneyime en hızlı eriştiği kanaldır. Teknoloji, dijital pazarlama ve veri analitiği alanlarında faaliyet gösteren şirketler bu modeli aktif olarak kullanıyor.</Bullet>
          <Bullet><strong>British Council değişim programları.</strong> İngiltere ile Türkiye arasındaki eğitim ortaklıkları kapsamında lise öğrencilerine yönelik kısa dönemli değişim ve çalışma ziyareti şemaları bulunuyor. Başvurular okul aracılığıyla yapılıyor.</Bullet>
          <Bullet><strong>AIESEC lise programları.</strong> AIESEC'in Global Volunteer ve Global Talent programları 18 yaş üstü için tasarlanmış olsa da bazı ülkelerdeki yerel komiteler 16–17 yaş grubuna proje tabanlı deneyim sunuyor.</Bullet>
          <Bullet><strong>Yurt dışı yaz okulları + proje stajları.</strong> Üniversitelerin ve bağımsız kurumların düzenlediği yaz okulları kısmen işveren katılımını içerebilir. Bu programlar tam anlamıyla "staj" değildir ancak uluslararası iş ortamına erken maruziyet sağlar.</Bullet>
          <Bullet><strong>Doğrudan şirket başvurusu.</strong> Özellikle startup ekosistemi ve uzaktan çalışma kültürü güçlü şirketlerde güçlü bir portföy + İngilizce CV ile yaz stajı kazanmak mümkün. LinkedIn'de "summer intern remote high school" araması bu fırsatları filtreler.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lise döneminde uluslararası deneyim edinmenin iki somut avantajı vardır. Birincisi, üniversite başvurusunda kişisel beyanı güçlendirir — "yurt dışı deneyim" satırı hem Türkiye hem İngiltere/ABD üniversiteleri için dikkat çekicidir. İkincisi, İngilizce iş ortamına erken maruziyetle dil pratiği akademik öğrenimden çok daha hızlı ilerler.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Staj başlatma sınavına nasıl hazırlanılır</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Uluslararası staj süreçlerinde giderek yaygınlaşan bir eleman var: başvuru öncesi veya sürecinde uygulanan yetkinlik değerlendirmesi. Bazı şirketler bunu resmi bir "staj başlatma sınavı" olarak adlandırırken diğerleri aptitude test, sözel/sayısal akıl yürütme değerlendirmesi veya domain knowledge testi olarak uygular.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu değerlendirmelerde ölçülen dört temel alan ve bunlara hazırlık yolları:
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Sözel ve sayısal akıl yürütme (Aptitude).</strong> Mantık soruları, kelime analogileri, grafik yorumlama ve sayısal problem çözme. En etkili hazırlık yöntemi: timed practice. Soruları doğru çözmek değil, belirli bir sürede doğru çözmek ölçülür. UKCAT, Verbal Reasoning ve Watson-Glaser pratik testleri bu beceriyi geliştirir.</Check>
          <Check><strong>Alan bilgisi (Domain knowledge).</strong> Seçilen staj alanına özgü teknik kavramlar. Teknoloji için temel algoritma ve yazılım mantığı; iş dünyası için finansal okuryazarlık ve pazar analizi; veri için istatistiksel yorumlama. Bu alan için en iyi hazırlık: seçtiğiniz ize yönelik kısa online kurs tamamlamak (Coursera, Khan Academy, Google Career Certificates).</Check>
          <Check><strong>İş yeri becerileri — SJT (Situational Judgement Test).</strong> Gerçek iş yeri senaryolarında en uygun tepkiyi seçme. Doğru/yanlış yok — "en iyi" ve "en kötü" seçenekler var. Hazırlık için SJT soru bankaları ve gerçek iş yeri vaka analizleri kullanılır. Temel ilke: bireysel çıkar yerine ekip ve organizasyon çıkarını önceliklendirmek.</Check>
          <Check><strong>İngilizce dil yetkinliği.</strong> Profesyonel bağlamlarda okuma anlama, kelime, dilbilgisi ve iş e-postası yazımı. B2+ hedefliyorsanız Cambridge Business English sertifika hazırlık materyalleri en uygun kaynaktır.</Check>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Stratejik not:</strong> Uluslararası staj başvurusu yapmadan önce bir değerlendirme testi tamamlamak iki somut fayda sağlar: gerçek sınav deneyimi kazanırsınız ve hazırlık raporunuz hangi alanda güçlü, hangisinde gelişime ihtiyaç duyduğunuzu somut verilerle gösterir. Motivasyon mektubunuzda bu sonuçlara atıfta bulunabilirsiniz.
        </Callout>
        <p className="text-gray-700 leading-relaxed mt-4">
          Değerlendirme sınavına hazırlıkta en sık yapılan hata içeriği ezberlemektir. Sınavlar bilgi değil, <em>uygulama</em> ölçer. Tüm alan bilgisini bilmek değil, sınırlı sürede baskı altında doğru çıkarımı yapmak kritiktir. Bu nedenle timed mock test rutini, konu çalışmasından önce gelir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yurtdışı staj başvurusunda CV ve motivasyon mektubu</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Uluslararası başvurularda Türkiye'deki ulusal başvurulardan farklılaşan iki belge var: CV formatı ve motivasyon mektubunun yapısı.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>CV için:</strong> Europass formatı AB programlarında (Erasmus+, IAESTE) standart kabul görür. Fotoğraf eklemek Almanya ve İngiltere'de gereksizdir, Fransa'da nötr. Türkçe eğitim bilgilerini İngilizce eşdeğerleriyle açıklayın — "Anadolu Lisesi" tek başına yabancı bir değerlendirici için anlam ifade etmez, "Anatolian High School (selective state school, top 5% national entrance exam)" gibi bir parantez açıklaması değer katar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Motivasyon mektubu için:</strong> Uluslararası işverenler "neden bu şirket, neden bu pozisyon, neden şu an" üçlüsünü arar. Genel "uluslararası deneyim kazanmak istiyorum" ifadesinden kaçının. Şirketin son dönem projesine veya ürününe spesifik bir referans verin, değerlendirme sonuçlarınızı somut bir yetkinlik kanıtı olarak konumlandırın ve staj sonrası kariyer planınızı bir cümleyle bağlayın.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Örnek cümle:</strong> "Completing a standardised readiness assessment prior to this application — scoring in the top quartile for domain knowledge and workplace skills — confirmed both my preparation for a structured professional environment and the gaps I intend to address during this placement."
        </Callout>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/lise-staji-nasil-bulunur', tag: 'Rehber', title: 'Lise Stajı Nasıl Bulunur? Türkiye ve Yurt Dışı İçin Tam Rehber' },
            { href: '/tr/blog/staj-icin-cv-nasil-yazilir', tag: 'Rehber', title: 'Staj İçin CV Nasıl Yazılır: Lise Öğrencisi Adım Adım Rehberi' },
            { href: '/tr/blog/staj-defteri-nasil-doldurulur', tag: 'Rehber', title: 'Staj Defteri Nedir, Nereden Alınır, Kim İmzalar? Tam Rehber' },
            { href: '/tr/blog/staj-mulakati-hazirlik-rehberi', tag: 'Rehber', title: 'Staj Mülakatına Nasıl Hazırlanılır: Tam Rehber' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'understanding-child-strengths-weaknesses-high-school': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Çoğu ebeveyn, çocuğunun lise hazırlığında gerçek güçlük yaşadığını öğrendiği zamanı tam olarak hatırlayabilir: Liselere Giriş Sınavı (LGS) dershanesi başladığında, 7. ya da 8. sınıfta. O noktada müfredatın kapsamı ve sınav baskısı bir anda görünür kılıyor — çocuk sözel akıl yürütmede zorlanıyor ya da sayısal muhakemede sistematik bir tıkanma var. Sorun yeni değildir; aylarca, belki yıllarca orada sessizce büyümüştür. Ancak okul notları bunu gizlemiştir: çocuk sınıfta "iyi" ya da "ortalamanın üzerinde" görünmekteydi. Gerçek tablo, LGS hazırlığının normatif değerlendirme baskısıyla ancak o zaman açığa çıkar. Kritik bir ya da iki yıl ise çoktan geride kalmıştır.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu yazı, o kırılganlığı daha erken görünür kılmak için bilişsel profilin ne olduğunu, hangi alanların lise başarısını öngördüğünü ve ebeveynlerin evde gözlemleyebileceği işaretleri ele alıyor. Amaç, çocukları etiketlemek değil; ebeveynlere ve öğretmenlere belirsiz bir karne yerine somut bir yol haritası sunmak.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Liseye Geçiş Neden Kritik Bir Dönemdir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eğitim araştırmalarının en tutarlı bulgularından biri, ilköğretimden ortaöğretime geçiş döneminde başarı açıklarının kapanmak yerine genişlediğidir. Amerikalı psikolog ve eğitim araştırmacısı Keith Stanovich'in 1986'da kavramsallaştırdığı Matta etkisi (Matthew effect), okumada güçlü başlayan öğrencilerin dil becerilerini giderek artan bir hızla geliştirirken zayıf başlayanların zamanla daha da geride kaldığını göstermektedir. Aynı dinamik sayısal muhakeme ve sözel akıl yürütme için de geçerlidir: erken avantaj bileşik faiz gibi büyür, erken dezavantaj da öyle.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye bağlamında bu dinamiğin özel bir boyutu vardır. LGS, 8. sınıf sonunda uygulanan ve öğrencileri Anadolu lisesi, fen lisesi, sosyal bilimler lisesi veya meslek lisesi gibi farklı türlerdeki liselere yerleştiren yüksek riskli bir sınavdır. Anadolu lisesi ile diğer lise türleri arasındaki akademik ortam ve üniversiteye hazırlık açısındaki fark, salt bir puan farkını aşar; öğrencinin önündeki tüm eğitim yolculuğunu şekillendirir. Bu kadar belirleyici bir sınavda, zayıf yönlerin 7. sınıfta değil 5. ya da 6. sınıfta tespit edilmesi, reaktif değil proaktif bir müdahaleye olanak tanır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye'nin PISA sonuçları bu bağlamda aydınlatıcı bir referans sunar. PISA 2022 verileri, Türkiye'nin matematik okur-yazarlığında OECD ortalamasının altında kaldığını ortaya koymaktadır. Bu fark, ezber ve prosedür odaklı öğrenimden analitik ve uygulamalı düşünme gerektiren ortaöğretim müfredatına geçişte en çok hissedilen alandır. Erken tespit, bu geçiş dönemindeki düşüşü önlemenin en kanıta dayalı yoludur.
        </p>
        <Callout>
          <strong className="text-indigo-900">Erken müdahalenin maliyeti neden bu kadar düşüktür?</strong> Bilişsel beceriler, ergenlik öncesinde en yüksek nöroplastisite dönemindedir. 10–12 yaşında tespit edilen bir çalışan bellek zayıflığı, 13 yaşında tespit edilene kıyasla çok daha az müdahale gerektirir — çünkü beynin öğrenme kapasitesi henüz doruk esnekliğindedir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">"Doğal Yetenek" Ne Demektir — Ne Demez?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ebeveynler sıklıkla çocuklarını "doğal matematikçi" ya da "dil insanı" olarak tanımlar. Bu tanımların sezgisel bir dayanağı vardır; ancak bilişsel psikoloji bu kategorileri çok daha ince bir şekilde tanımlar. Psikologlar Raymond Cattell ve John Horn tarafından geliştirilen ve John Carroll tarafından genişletilen Cattell-Horn-Carroll (CHC) modelinde zeka, iki temel boyuta ayrılır: akışkan zeka (Gf) ve kristalize zeka (Gc).
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Akışkan zeka (Gf)</strong>, daha önce öğrenilmemiş sorunları çözme kapasitesini ifade eder — yeni kalıpları tanıma, mantıksal çıkarım yapma, analoji kurma. Deneyim ya da öğretimden bağımsız olarak işlev gören bu kapasite, bir öğrencinin yeni ve beklenmedik bir soru türüyle karşılaştığında ne kadar esnek düşünebildiğini belirler. <strong>Kristalize zeka (Gc)</strong> ise öğrenme ve deneyimle biriken bilgi ve becerileri kapsar — kelime hazinesi, olgusal bilgi, öğrenilmiş prosedürler. LGS açısından her ikisi de önemlidir; ancak akışkan zeka, uzun vadeli akademik esnekliği en güvenilir biçimde öngörendir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Howard Gardner'ın çoklu zeka kuramı (1983), bireysel farklılıklara dikkat çekmesi bakımından değerlidir. Ancak bu kuramın popüler yorumu zaman zaman yanıltıcı bir çerçeve sunar: "Her çocuğun farklı bir zekası vardır" söylemi, bazı bilişsel alanlardaki sistematik zayıflıkları görmezden gelme riskini taşır. Bir çocuğun müziksel ya da bedensel-kinestetik alanda güçlü olması, sözel akıl yürütme ya da sayısal muhakemedeki gerçek bir güçlüğü görünmez kılmamalıdır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Carol Dweck'in büyüme zihniyeti araştırmaları (2006) bu tartışmaya önemli bir boyut katar. Dweck, yeteneklerin sabit olmadığını ve çabayla geliştirilebileceğini göstermiştir. Ancak büyüme zihniyeti, bireysel bilişsel farklılıkları ortadan kaldırmaz; onları anlamlandırır. Sözel akıl yürütmede güçlü ama sayısal muhakemede zayıf bir öğrenci, büyüme zihniyetiyle sayısal becerisini geliştirebilir — ama önce bu zayıflığın varlığını kabul etmesi ve buna özgü stratejiler geliştirmesi gerekir. Profil farkındalığı olmaksızın büyüme zihniyeti, somut bir yol haritasından yoksun genel bir iyimserliğe dönüşür.
        </p>
        <Callout color="amber">
          <strong className="text-amber-900">Kritik ayrım:</strong> Çaba ve pratikle gelen başarı gerçek ve değerlidir. Ancak altta yatan bilişsel profili bilmeden, çabanın nereye yönlendirileceğini seçmek rasgeledir. Profil, çabanın en büyük getiriyi nerede üreteceğini gösterir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lise Hazırlığını Öngören Dört Bilişsel Alan</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bilişsel değerlendirme araştırmaları, ortaöğretimdeki akademik performansı en güvenilir biçimde öngören dört temel alanı tutarlı şekilde işaret etmektedir. Bu alanlar, LGS'nin doğrudan ölçtüğü kapasitelerle yakından örtüşmektedir.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Sözel akıl yürütme (Verbal reasoning):</strong> Dil aracılığıyla mantıksal ilişkileri fark etme ve ifade etme kapasitesidir. Türkçe okuma anlama, kavram analizi, analoji kurma ve argüman değerlendirmeyi kapsar. Pratikte şu şekilde görünür: farklı türde metinleri hızlı anlayan, kelime seçiminde doğal bir hassasiyeti olan, tartışmalarda karmaşık fikirleri net biçimde dile getirebilen öğrenci. LGS Türkçe ve sosyal bilimler sorularının büyük çoğunluğu sözel akıl yürütme kapasitesine dayanır.
          </Bullet>
          <Bullet>
            <strong>Sayısal/nicel akıl yürütme (Quantitative reasoning):</strong> Sayısal ilişkileri anlama, kalıpları tanıma ve matematiksel akıl yürütme kapasitesidir. Bu alan, matematik prosedürlerini ezberlemekten farklıdır; öğretilmemiş bir problemde mantıksal çıkarım yapabilme becerisini ifade eder. Pratikte: soyut matematiksel kavramları sezgisel olarak kavrayan, strateji oyunlarında sayısal kalıpları fark eden, çözümü bilmeden probleme yaklaşabilen öğrenci. LGS matematik ve fen bilimleri sorularının belirleyici kısmı bu kapasiteyi test eder.
          </Bullet>
          <Bullet>
            <strong>Çalışan bellek (Working memory):</strong> Bilgiyi zihinsel olarak geçici süreyle tutup aynı anda işleme kapasitesidir. Çok adımlı problem çözme, karmaşık metinleri takip etme ve yeni kavramları önceki bilgiyle ilişkilendirme bu kapasiteye doğrudan bağlıdır. Pratikte: talimatları takip etmede zorlanan, ödev ortasında nerede kaldığını kaybeden, sözlü açlamaları not almadan hatırlayamayan öğrenci aslında çalışan bellek kapasitesinin sınırlarını deneyimlemiş olabilir. Bu alan, görünmez bir akademik engel yaratır çünkü düşük performans genellikle dikkat ya da motivasyon eksikliği olarak yanlış yorumlanır.
          </Bullet>
          <Bullet>
            <strong>Sözel olmayan/uzamsal akıl yürütme (Nonverbal/spatial reasoning):</strong> Görsel kalıpları tanıma, iki ve üç boyutlu uzamsal ilişkileri zihinsel olarak işleme ve şekillerle soyut akıl yürütme kapasitesidir. Geometri, grafik yorumlama ve görsel problem çözme bu alanın pratik yansımalarıdır. Uzamsal akıl yürütme, özellikle fen liseleri ve matematik ağırlıklı programlar için belirleyici bir öneme sahiptir. Pratikte: haritaları ve diyagramları kolayca okuyan, LEGO veya mekanik sistemlerle kolayca ilişki kuran, geometri sorularını görselleştirerek çözen öğrenci bu alanda güçlü bir profile sahip demektir.
          </Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Bu dört alanın her biri, akademik performansın farklı bir boyutunu öngörür ve birbirinin ikamesi değildir. Sözel alanda güçlü ama uzamsal alanda zayıf bir öğrenci, edebiyat ağırlıklı bir lisede parlayabilirken fen lisesi müfredatında beklenmedik zorluklarla karşılaşabilir. Profilin bütününü görmek, doğru lise türüne yönlendirme açısından da kritik bir bilgidir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Evde ve Okulda Gözlemlenebilir İşaretler</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Resmi bir değerlendirme yapılmadan önce, dikkatli bir ebeveyn ya da öğretmen bu dört bilişsel alandaki güçlü ve zayıf yönlere dair işaretleri günlük gözlemden toplayabilir. Aşağıdaki göstergeler, Türk ebeveynlerin sıkça tanıdığı bağlamlara uyarlanmıştır.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Sözel güç işaretleri:</strong> Kitap okumayı seven, okuduklarını ayrıntılı biçimde anlatabilen, Türkçe ödevlerini kolaylıkla tamamlayan, yetişkinlerle kelime oyunlarından zevk alan, sosyal bilimlerde notların doğal yüksek olduğu öğrenci.</Check>
          <Check><strong>Sözel zayıflık işaretleri:</strong> Uzun metinleri okuyup anlayamadığını hisseden, okuma anlama sorularında sürekli yanlış yaptığını fark eden, Türkçe ödevini tamamlamak için çok daha fazla zaman harcayan öğrenci.</Check>
          <Check><strong>Sayısal güç işaretleri:</strong> Zihinsel hesaplama yapabilen, satranç ya da strateji oyunlarından zevk alan, günlük yaşamda matematiksel kalıpları kendiliğinden fark eden, matematik ödevini hızla bitiren öğrenci.</Check>
          <Check><strong>Çalışan bellek zayıflığı işaretleri — Türkiye'ye özgü örnek:</strong> Matematik dersinde formülü biliyor, ödev sorusunu da çözebiliyor; ancak testte birden fazla adımı takip etmesi gereken karmaşık bir soruda tıkanıyor. Sorun konu bilgisinde değil, bilgiyi eşzamanlı tutup işlemektedir. Bu fark, sınav koşulunda sistematik biçimde kendini gösterir.</Check>
          <Check><strong>Uzamsal güç işaretleri:</strong> Geometri sorularını şekil çizmeden zihinsel olarak çözebilen, harita ve diyagramları hızlı yorumlayan, LEGO veya üç boyutlu bulmacalardan zevk alan, teknik resim ya da görsel sanatlar alanında güçlü olan öğrenci.</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Bu gözlemler tanı koydurucu değildir; ancak resmi bir değerlendirmeye yönlendirme için güçlü ipuçları sunar. Özellikle aynı konuda test ve ödev performansı arasındaki sistematik farklılık, çalışan bellek ya da akışkan zeka kapasitesine ilişkin önemli bir sinyaldir.
        </p>
      </section>

      <section>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">Bilişsel profilin pratikte nasıl göründüğünü keşfedin</p>
            <p className="text-sm text-gray-600">Örnek değerlendirme raporu, sözel, sayısal, çalışan bellek ve uzamsal puanların nasıl raporlandığını ve çocuğunuzun hazırlığı için ne anlama geldiğini somut biçimde gösteriyor.</p>
          </div>
          <Link href="/tr/ornek-rapor" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Örnek raporu incele
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Okul Notları Neden Yetersiz Bir Harita Sunar?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okul notu, norm-referenced (normatif) değil, class-relative (sınıf göreli) bir ölçümdür. Başka bir deyişle, bir öğrencinin 85 ya da 90 alması, o öğrencinin belirli bir bilişsel kapasiteye sahip olduğunu değil, sınıfındaki diğer öğrencilere kıyasla iyi performans gösterdiğini anlatır. Eğitim psikolojisinde "büyük balık küçük gölet" (big-fish-little-pond) etkisi olarak bilinen bu fenomen, akademik kapasiteyi önemli ölçüde fazla ya da az tahmin etmeye yol açabilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye özelinde bu sorunun ek bir boyutu vardır: farklı okullardaki sınav zorluk düzeylerinin standartlaştırılmamış olması. Merkez bir Ankara okulunda 85 alan bir öğrenci ile köy okulunda 85 alan bir öğrencinin bilişsel kapasiteleri aynı olmayabilir. LGS tam da bu noktada normatif bir işlev görür — ülke genelinde aynı ölçütlerle kıyaslama yapar. Ancak bu kıyaslamanın ilk kez sınav günü değil, bir ya da iki yıl önce yapılmış olması, müdahale için çok daha büyük bir pencere bırakır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Özel gereksinim tespiti (SEN) açısından da aynı sorun geçerlidir. Öğrenme güçlükleri ya da dikkat eksikliği gibi durumlar, okul ortamında notlar "yeterli" göründüğü sürece uzun süre fark edilmeyebilir. Normatif bir değerlendirme, bu gizli güçlükleri yüzdelik dilim karşılaştırmasıyla görünür kılar: öğrencinin okulda iyi not aldığı ama ulusal ya da uluslararası akranların belirgin biçimde gerisinde kaldığı tablo, müdahale gerektiren sistematik bir zayıflığa işaret eder.
        </p>
        <Callout color="amber">
          <strong className="text-amber-900">Pratik kural:</strong> Sınıf notu "çocuğum nasıl gidiyor?" sorusuna cevap verir. Normatif değerlendirme ise "çocuğum lise hazırlığına ne kadar hazır?" sorusuna cevap verir. Bu iki soru farklı sorulardır ve farklı veri türleri gerektirir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bilişsel Profili Hazırlık Planına Dönüştürmek</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bilişsel profil, kendi başına değerli bir veri değildir; eyleme dönüştürüldüğünde anlam kazanır. Peki bir ebeveyn ya da öğretmen, bu profili somut bir hazırlık planına nasıl çevirir?
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Ders seçimi ve odak:</strong> Sözel akıl yürütmede güçlü ama sayısal muhakemede zayıf bir öğrenci için matematik ve fen bilimleri derslerinde erken ve yoğun destek planlanmalıdır. Tersine, sayısal alanda güçlü ama sözel alanda zayıf bir öğrenci için Türkçe okuma anlama ve sosyal bilimler çalışmalarına öncelik verilmelidir. Profilin dengeli olmadığı durumlarda, tek tip bir çalışma programı yerine alana özgü stratejiler çok daha büyük kazanım sağlar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Çalışma tekniği eşleştirmesi:</strong> Farklı profiller, farklı öğrenme stratejilerinden en fazla yararlanır. Sözel güç: kavram haritaları, açıklama yazma, sesli düşünme alıştırmaları. Uzamsal güç: şematik notlar, diyagram çizimi, görsel problem temsili. Çalışan bellek zayıflığı: parçalama (chunking) — karmaşık görevleri küçük adımlara bölme — ve dışsallaştırma — zihinsel yükü kâğıda ya da dijital araca aktarma, çalışma kılavuzları ve adım adım kontrol listeleri kullanma.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Sınıf öğretmeniyle iletişim:</strong> Bilişsel profili öğretmenle paylaşmak, öğretmenin sınıf içindeki gözlemlerini çok daha verimli kılar. "Testlerde ödevden farklı performans gösteriyor" gözlemi, çalışan bellek kapasitesine atıfla anlamlandırıldığında öğretmenin soru yönlendirme biçimini, ödev yapılandırmasını ve sınav hazırlık desteğini uyarlamasına olanak tanır. Değerlendirme raporu, ebeveyn-öğretmen görüşmesinde ortak bir referans noktası işlevi görür.
        </p>
        <Callout>
          <strong className="text-indigo-900">Somut başlangıç noktası:</strong> Profilin en zayıf alanını belirleyin. O alana özgü üç strateji seçin. Sekiz hafta boyunca uygulayın. Ardından yeniden değerlendirin. Bu döngü, genel bir "daha çok çalış" hedefinden çok daha ölçülebilir ilerleme üretir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Araştırmalar Erken Tespiti Destekliyor</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eğitim araştırmacısı John Hattie'nin 800'den fazla meta-analizi kapsayan Visible Learning çalışması (2009), akademik başarı üzerinde en güçlü etkiyi olan müdahaleler arasında bireyselleştirilmiş geri bildirimi ve öğrencinin mevcut kavrayış düzeyine uygun zorlu görevleri üst sıralarda göstermektedir. Bu iki müdahalenin ortak önkoşulu, öğrencinin gerçek kapasitesinin bilinmesidir — yani bir bilişsel profilin mevcut olmasıdır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Boylamsal çalışmalar, 10–12 yaşında gerçekleştirilen bilişsel değerlendirmelerin ileriki akademik başarıyı güvenilir biçimde öngördüğünü ortaya koymaktadır. İngiltere'de yaygın kullanılan CAT4 (Cognitive Abilities Test) değerlendirmesinin geçerlilik çalışmaları, 11 yaşında ölçülen sözel, sayısal ve uzamsal akıl yürütme puanlarının GCSE performansını orta ila güçlü düzeyde öngördüğünü göstermektedir. Benzer kanıtlar, farklı ölçüm araçları kullanan ve farklı eğitim sistemlerini kapsayan çok sayıda bağımsız çalışmada tutarlı biçimde tekrarlanmıştır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA verilerinden elde edilen erken akademik güven birikimi bulguları da bu tabloyu destekler niteliktedir. Erken yaşlarda ölçülen akademik öz yeterlilik — öğrencinin belirli bir akademik görevi başarabilme kapasitesine duyduğu inanç — ileriki performansın ve akademik azmin güçlü bir öngörücüsüdür. Bilişsel profil farkındalığı, bu öz yeterliliğin inşasında kritik bir rol oynar: ne yapabileceğini bilen bir çocuk, karşılaştığı zorlukları anlamsız bir başarısızlık olarak değil, belirli bir alandaki büyüme fırsatı olarak yorumlar.
        </p>
      </section>

      <section>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">Çocuğunuzun gerçek düzeyini öğrenin — ücretsiz</p>
            <p className="text-sm text-gray-600">Eduentry'nin uyarlanabilir akademik değerlendirmesi, çocuğunuzun sözel, sayısal ve akıl yürütme becerisini uluslararası akranlarıyla kıyaslar. Bir saatten kısa sürer. Kayıt gerekmez.</p>
          </div>
          <Link href="https://eduentry.com/#academic" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Ücretsiz değerlendirmeyi başlat
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/cocugunuz-dunyada-nerede-duruyor', tag: 'Rehber', title: 'Çocuğunuz Dünya Genelinde Nerede Duruyor? Uluslararası Akademik Kıyaslama' },
            { href: '/tr/blog/pisa-nedir-cocugunuz-nasil-hazirlanir', tag: 'Rehber', title: 'PISA Nedir? 2025 Sonuçları, Türkiye Sıralaması ve Hazırlık Rehberi' },
            { href: '/tr/blog/a-level-programlari-nedir', tag: 'Rehber', title: 'A Level Programları Nedir? İngiltere\'de Lise Son Sınıf ve Üniversite Hazırlık Rehberi' },
            { href: '/tr/blog/cocugunuzun-akademik-seviyesi-nasil-olculur', tag: 'Rehber', title: 'Çocuğunuzun Akademik Seviyesi Nasıl Ölçülür?' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  '65-jobs-ai-cannot-automate': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        "Yapay zeka çocuğumun mesleğini elinden alır mı?" sorusu artık kulis fısıltısı olmaktan çıktı; ebeveyn toplantılarının, veli sohbetlerinin ve aile yemek masalarının açık gündem maddesi haline geldi. Bu kaygı temelsiz değil. Dünya Ekonomik Forumu'nun 2025 tarihli Gelecekteki İşler Raporu, 2030'a kadar küresel işgücünün %40'ının yapay zekadan doğrudan etkileneceğini öngörüyor. Muhasebeciden veri analistine, montaj hattı operatöründen hukuk asistanına uzanan geniş bir yelpazede otomasyon dalgası görünür ve hızlanıyor.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Ama tablonun tamamı bu değil. ABD Çalışma İstatistikleri Bürosu'nun (BLS) iş görevi veritabanı ile bağımsız otomasyon olasılığı analizlerinin kesişimi, %0,0 otomasyon olasılığı taşıyan 65 mesleği işaret ediyor. Bu meslekler rastgele dağılmış değil; belirli özellikler etrafında kümeleniyor. Sağlık, eğitim, mühendislik, kamu güvenliği ve yaratıcı alanlar, yapay zekanın yapısal olarak giremediği bir alan oluşturuyor. Bu makale, o 65 mesleği tek tek ele alıyor, neden güvende olduklarını açıklıyor ve bu bilginin Türkiye'deki bir ebeveyn için — LGS hazırlığından YKS tercih dönemine kadar — ne anlama geldiğini somutlaştırıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yapay Zeka Bu İşleri Neden Yapamıyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Otomasyon araştırmaları bir mesleği değerlendirirken tek bir soruya yanıt arıyor: bu işin görevleri algoritmik olarak tanımlanabilir mi? Eğer bir görevi kurallara dökülebilir, veri örüntüleriyle öğrenilebilir ya da tekrarlayan fiziksel hareketlerle gerçekleştirilebilir kategorilere ayrıştırmak mümkünse, otomasyon bir zaman meselesidir. Ama bazı görevler bu kırılmaya direniyor. Araştırmacılar bu direncin dört yapısal kaynağını tespit ediyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Birinci neden: Duygusal zeka.</strong> Yapay zeka duyguları sınıflandırabilir, hatta belirli bağlamlarda sempatik bir yanıt üretebilir. Ama klinik psikoloğun muayenehanesindeki o kritik an — hastanın söylemediğini söylemesini beklemek, inkârın altında yatan gerçek acıyı fark etmek, güveni inşa etmek — bu an gerçek insan varlığı gerektiriyor. Bir psikiyatrist veya ruh sağlığı danışmanı için bu an, mesleğin tam çekirdeğidir. Aynı durum ebe hemşirenin doğum odasındaki varlığı, yoğun bakım hemşiresinin ailelere kötü haberi iletişi ve spor antrenörünün kaybetmek üzere olan sporculara yaklaşımı için de geçerli.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>İkinci neden: Ortamı okuma becerisi.</strong> İtfaiyeci yanan binanın içine girdiğinde duman rengine, ses tınısına, zemin titreşimine bakıyor; hiçbir algoritmaya tam anlamıyla aktarılamayacak bir bütünsel değerlendirme yapıyor. Ortopedi cerrahı ameliyat masasında dokunsal geri bildirime, doku direncine, beklenmedik bulgulara anlık tepki veriyor. Bu gerçek zamanlı, çok duyulu, yüksek riskli karar alma süreci, günümüz yapay zekasının mimarisinin dışında kalıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Üçüncü neden: Yaratıcı çalışma.</strong> Koreografın boş sahneye bakışı, mimarın müşterinin söyleyemediği ihtiyacı mimariye dönüştürmesi, sahne tasarımcısının dramaturgiyle aydınlatma mühendisliğini sentezlemesi — bunlar hesaplanamaz. Yapay zeka mevcut kalıpları birleştirebilir; ancak bir sanatçının sıfırdan anlam üretme sürecini taklit etmek, anlam kavramını gerektiriyor. Ve anlam, henüz hesaplanamaz.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Dördüncü neden: Günlük görev değişkenliği.</strong> Bir mesleğin görev listesi ne kadar heterojen ve öngörülemezse, otomasyon o kadar güç. Acil tıp teknisyeni her çağrıda farklı bir sahneyle karşılaşıyor. Okul yöneticisi aynı günde disiplin krizi, veli şikayeti, öğretmen kadrosu planlaması ve müfredat kararıyla ilgileniyor. Bu görev çeşitliliği, tek bir modelin öğrenemeyeceği kadar geniş.
        </p>
        <Callout color="indigo">
          <strong className="text-indigo-900">Türkiye bağlamı:</strong> Türkiye Sağlık Bakanlığı ve ÇÖZGE (Çalışma ve Sosyal Güvenlik Bakanlığı) verilerine göre Türkiye sağlık sektörü son on yılda istihdam hacmini ikiye katladı. Artan yaşlanan nüfus, kronik hastalık yükü ve kırsal sağlık altyapısı yatırımları bu büyümeyi 2030 sonrasına taşıyacak. Sağlık mesleği seçen çocuklar yalnızca yapay zekadan güvende değil; büyüyen bir pazara adım atacaklar.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">65 Meslek Kategoriye Göre</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Aşağıdaki kategoriler ve meslekler, BLS iş görevi veritabanı ile otomasyon olasılığı araştırmalarının %0,0 otomasyon olasılığı atadığı pozisyonları kapsıyor. Her mesleğin ardındaki mantık, yukarıda açıklanan dört yapısal dirençten birine ya da birden fazlasına dayanıyor.
        </p>

        <h3 className="text-xl font-bold text-gray-800 mb-3 mt-8">1. Sağlık — 33 Meslek</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sağlık, yapay zekaya karşı dirençli mesleklerin tartışmasız en büyük kategorisini oluşturuyor. Bu 33 mesleğin ortak paydası şu: hepsinde hasta-klinisyen ilişkisinin kalitesi, biyolojik gerçeklik kadar tedavi sonucunu belirliyor. Yapay zeka teşhis desteklemede, görüntü analizinde ve ilaç etkileşim kontrolünde giderek daha değerli bir araç haline geliyor; ama bu araç, klinisyenin koltuğuna oturmuyor — klinisyenin masasına yerleşiyor. Klinisyen daha güçlü hale geliyor; yerinden edilmiyor.
        </p>
        <ul className="space-y-2 mb-4 text-gray-700">
          <li>• <strong>Uzman Hemşireler (Nurse Practitioners)</strong> — BLS verisine göre 2024–2034 arası %40 büyüme bekleniyor; medyan yıllık maaş 129.210 dolar. Türkiye'de ileri pratik hemşirelik yasal statü kazanıyor ve hemşire uzman kadrosu genişliyor.</li>
          <li>• <strong>Hekim Yardımcıları (Physician Assistants)</strong> — Tanı, tedavi ve hasta yönetimini bütünleşik yürütüyor; her klinik karşılaşma benzersiz.</li>
          <li>• <strong>Hemşirelik Öğretmenleri (Nursing Instructors)</strong> — Klinik pedagoji, simülasyon eğitimi ve mentorluk; salt içerik aktarımının çok ötesinde.</li>
          <li>• <strong>Ruh Sağlığı Danışmanları (Mental Health Counselors)</strong> — Türkiye'de ruh sağlığı hizmetlerine erişim son beş yılda üç katına çıktı; talep hâlâ arzın çok önünde.</li>
          <li>• <strong>Ergoterapistler (Occupational Therapists)</strong> — Her hastanın günlük yaşam aktivitelerine dönüş planı bireysel ve sürekli değişken.</li>
          <li>• <strong>Ortez-Protez Uzmanları (Orthotists and Prosthetists)</strong> — Ölçüm, uyarlama ve kullanıcı eğitimi fiziksel yargı ve insan temasını birleştiriyor.</li>
          <li>• <strong>Ebe Hemşireler (Nurse Midwives)</strong> — Doğum süreci her kadın için eşsizdir; duygusal destek ve klinik karar anlık içgüdü gerektirir.</li>
          <li>• <strong>Fizyoterapistler (Physical Therapists)</strong> — Türkiye'de yaşlanan nüfusla birlikte rehabilitasyon talebi on yılda iki katına çıktı.</li>
          <li>• <strong>Sanat Terapistleri (Art Therapists)</strong> — Terapötik süreç yaratıcı ifadeyi güvenli bir insan ilişkisi içinde barındırıyor.</li>
          <li>• <strong>Müzik Terapistleri (Music Therapists)</strong> — Müzik ve insan bağının terapötik kombinasyonu algoritmik değil.</li>
          <li>• <strong>Madde Bağımlılığı Sosyal Çalışanları (Substance Abuse Social Workers)</strong> — Kriz müdahalesi, motivasyonel görüşme ve aile sistemi çalışması insan varlığı gerektiriyor.</li>
          <li>• <strong>Sağlık Sosyal Çalışanları (Healthcare Social Workers)</strong> — Hasta taburculuk planlaması, kaynak bağlantısı ve sistemsel savunuculuk.</li>
          <li>• <strong>Dermatologlar (Dermatologists)</strong> — Görsel teşhis yapay zeka destekli olabilir; ancak hasta hikayesi, biyopsi kararı ve tedavi planı klinisyen değerlendirmesi gerektiriyor.</li>
          <li>• <strong>Psikiyatristler (Psychiatrists)</strong> — İlaç yönetimi ve psikoterapi entegrasyonu; birey-hastalık eşleşmesi her vakada özgün.</li>
          <li>• <strong>Nörologlar (Neurologists)</strong> — Nörolojik tablo yorumu muayene bulgularının çok boyutlu sentezini gerektiriyor.</li>
          <li>• <strong>İleri Pratik Psikiyatri Hemşireleri (Psychiatric Nurse Practitioners)</strong> — Ruh sağlığı bakımında giderek kritikleşen rol; insan ilişkisi tedavinin kendisi.</li>
          <li>• <strong>Klinik Hemşire Uzmanları (Clinical Nurse Specialists)</strong> — Uzman klinik bilgi ile hasta bakımı koordinasyonunun bütünleşmesi.</li>
          <li>• <strong>Yoğun Bakım Hemşireleri (Critical Care / ICU Nurses)</strong> — Saniyeler içinde değişen hasta durumuna anlık yanıt; duygusal yük ve fiziksel süreklilik.</li>
          <li>• <strong>Paramedikler (Paramedics)</strong> — Sahne değerlendirmesi, hızlı klinik karar ve hasta transferinde bütünsel koordinasyon.</li>
          <li>• <strong>Acil Tıp Teknisyenleri (Emergency Medical Technicians)</strong> — Öngörülemeyen sahne koşulları ve anlık protokol adaptasyonu.</li>
          <li>• <strong>Oral-Maksillofasiyal Cerrahlar (Oral and Maxillofacial Surgeons)</strong> — Cerrahi hassasiyet, estetik yargı ve komplikasyon yönetimi.</li>
          <li>• <strong>Ortopedi Cerrahları (Orthopedic Surgeons)</strong> — Ameliyat masasında dokunsal karar verme ve anatomik varyasyon yönetimi.</li>
          <li>• <strong>Prostodontistler (Prosthodontists)</strong> — Diş protezi tasarımı estetik yargı ve hasta memnuniyeti döngüsünü kapsıyor.</li>
          <li>• <strong>Diğer Cerrahlar (All other Surgeons)</strong> — Cerrahi disiplin ne olursa olsun fiziksel müdahalenin gerçekliği değişmiyor.</li>
          <li>• <strong>Genel Diş Hekimleri (General Dentists)</strong> — Teşhis, tedavi ve hasta ilişkisi üçgeni her muayenede yeniden kurulur.</li>
          <li>• <strong>Klinik Nöropsikologlar (Clinical Neuropsychologists)</strong> — Beyin-davranış ilişkisini bütünsel değerlendirme; normatif veritabanlarının ötesinde klinik yargı.</li>
          <li>• <strong>Nöropsikologlar (Neuropsychologists)</strong> — Araştırma ve klinik uygulama iç içe; her vaka metodolojik uyarlama gerektiriyor.</li>
          <li>• <strong>Hospitalistler (Hospitalists)</strong> — Yatan hasta yönetiminin koordinasyonu; disiplinler arası iletişim ve aile ile iletişim.</li>
          <li>• <strong>Fiziksel Tıp ve Rehabilitasyon Uzmanları (Physical Medicine and Rehabilitation Specialists)</strong> — Bireyselleştirilmiş fonksiyonel iyileşme planı; hasta motivasyonu rehabilitasyonun parçası.</li>
          <li>• <strong>Koruyucu Tıp Uzmanları (Preventive Medicine Specialists)</strong> — Toplum sağlığı müdahalelerinin tasarımı ve uygulaması kültürel bağlam gerektiriyor.</li>
          <li>• <strong>Spor Hekimleri (Sports Medicine Physicians)</strong> — Sporcu performansı ve sakatlık yönetiminde bireysel plan.</li>
          <li>• <strong>Pediatrik Cerrahlar (Pediatric Surgeons)</strong> — Pediatrik cerrahinin teknik zorluğu ve aile iletişiminin duygusal boyutu.</li>
          <li>• <strong>Kadın Doğum Uzmanları (Obstetricians and Gynecologists)</strong> — Gebelik takibinden doğuma ve jinekolojik tedaviye uzanan süreç insan ilişkisini merkezine alıyor.</li>
        </ul>

        <Callout color="indigo">
          <strong className="text-indigo-900">İstatistik:</strong> ABD BLS'e göre uzman hemşireler 2024–2034 döneminde %40 büyüme kaydedecek; medyan yıllık maaş 129.210 dolar. Bu oran, tüm meslekler ortalamasının beş katı. Türkiye'de SGK verileri benzer eğilimi gösteriyor: uzman sağlık mesleği kadroları son beş yılda her yıl ortalama %8 büyüdü.
        </Callout>

        <h3 className="text-xl font-bold text-gray-800 mb-3 mt-8">2. Eğitim — 6 Meslek</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eğitim alanındaki bu altı meslek, bilgi aktarımının çok ötesinde bir işlev taşıyor. Yapay zeka içerik sunabilir, hatta uyarlanabilir öğrenme platformları kişiselleştirilmiş egzersizler üretebilir. Ama öğrencinin kim olduğunu anlamak, bir sınıfın dinamiğini okumak, öğrencinin direncinin arkasındaki anlamı bulmak ve bir kurumun vizyonunu taşımak — bunlar insan liderliği gerektiriyor.
        </p>
        <ul className="space-y-2 mb-4 text-gray-700">
          <li>• <strong>Psikoloji Öğretmenleri (Psychology Teachers, Postsecondary)</strong> — İnsan davranışı öğretimi insan gözlemini model olarak kullanır; canlı örnek olmak bu mesleğin bir boyutu.</li>
          <li>• <strong>Antropoloji ve Arkeoloji Öğretmenleri (Anthropology and Archeology Teachers)</strong> — Alan çalışması bilgisi, sözlü tarih aktarımı ve kültürel yorum pedagojik sürecin ayrılmaz parçası.</li>
          <li>• <strong>Mimarlık Öğretmenleri (Architecture Teachers)</strong> — Tasarım eleştirisi, stüdyo pedagojisi ve mesleki mentorluk öğrenci-öğretmen diyalogu olmadan gerçekleşemez.</li>
          <li>• <strong>Güzel Sanatlar, Drama ve Müzik Öğretmenleri (Fine Arts, Drama, Music Teachers)</strong> — Performans, yaratıcı süreç ve sanatsal eleştiri canlı insan etkileşimini gerektiriyor.</li>
          <li>• <strong>Sosyal Hizmet Öğretmenleri (Social Work Teachers)</strong> — Vaka çalışması pedagojisi ve etik tartışmalar gerçek hayat karmaşıklığını sınıfa taşıyor.</li>
          <li>• <strong>Okul Yöneticileri (Education Administrators, Elementary and Secondary School)</strong> — Kurumsal liderlik, kriz yönetimi, veli ilişkileri ve öğretmen gelişim desteği insan kararı gerektiriyor.</li>
        </ul>

        <h3 className="text-xl font-bold text-gray-800 mb-3 mt-8">3. Yaratıcı ve Kişisel Hizmetler — 7 Meslek</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu kategori belki de yapay zekanın en meşhur "yarışma alanı" olarak algılanıyor — müzik üretiyor, görsel içerik tasarlıyor, senaryo yazıyor. Ama sahnede bir koreografın dansçılarla kurduğu ilişki, bir fitness eğitmenin öğrencisini tanıyarak geliştirdiği haftalık plan ya da bir iç mimarın müşterinin söylemediğini anlayarak tasarladığı mekan — bunlar çıktı değil, süreç. Ve o sürecin kalitesi insan yargısından kaynaklanıyor.
        </p>
        <ul className="space-y-2 mb-4 text-gray-700">
          <li>• <strong>Koreograflar (Choreographers)</strong> — Hareket dilinin anlam inşası sanatçının bedensel zekasını ve kültürel belleğini bütünleştiriyor.</li>
          <li>• <strong>Spor Antrenörleri ve İzciler (Coaches and Scouts)</strong> — Oyuncu gelişimi, takım dinamiği ve rekabet stratejisi anlık gözlem ve insani motivasyon gerektiriyor.</li>
          <li>• <strong>Fitness ve Sağlık Koordinatörleri (Fitness and Wellness Coordinators)</strong> — Program tasarımı ve müşteri motivasyonu bireysel ilişkiyle sürdürülüyor.</li>
          <li>• <strong>İç Mimarlar (Interior Designers)</strong> — Estetik yargı, müşteri vizyonunu anlama ve mekan-insan uyumu yaratıcı sezgi gerektiriyor.</li>
          <li>• <strong>Rekreasyon Terapistleri (Recreational Therapists)</strong> — Aktivite aracılığıyla terapötik hedefler; insan etkileşimi tedavinin kendisi.</li>
          <li>• <strong>Sahne ve Sergi Tasarımcıları (Set and Exhibit Designers)</strong> — Dramaturji, fiziksel mekan ve izleyici deneyimi arasındaki yaratıcı köprü.</li>
          <li>• <strong>Dini Etkinlik Koordinatörleri (Clergy and Religious Coordinators)</strong> — Ritüel, topluluk bağı ve anlam üretimi insan varlığına bağlı.</li>
        </ul>

        <h3 className="text-xl font-bold text-gray-800 mb-3 mt-8">4. Mühendislik ve Tasarım — 6 Meslek</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Mühendislik otomasyon tartışmalarında sıklıkla tehdit altında gösteriliyor. Ama bu 6 meslek, mühendisliğin hesaplama ötesindeki boyutunu temsil ediyor: tasarım kararları belirsizlikle başlıyor ve fiziksel gerçeklikle bitiyor. Bir inşaat mühendisi zemin koşullarını değerlendirirken algoritmik veritabanının ötesinde yerel bağlamı, tarihi örüntüleri ve risk toleransını dengeliyor. Bu denge insani yargı gerektiriyor.
        </p>
        <ul className="space-y-2 mb-4 text-gray-700">
          <li>• <strong>Biyomedikal Mühendisler (Biomedical Engineers)</strong> — Tıbbi cihaz tasarımı insan anatomisi, klinik ihtiyaç ve düzenleyici yargıyı sentezliyor.</li>
          <li>• <strong>İnşaat Mühendisleri (Civil Engineers)</strong> — Altyapı kararları toplumsal, çevresel ve ekonomik boyutları bütünleştiriyor.</li>
          <li>• <strong>Ulaşım Mühendisleri (Transportation Engineers)</strong> — Kentsel mobilite planlama insan davranışını, güvenlik önceliklerini ve fiziksel alanı dengeliyor.</li>
          <li>• <strong>Fizikçiler (Physicists)</strong> — Araştırma hipotezi oluşturma ve deneysel tasarım yaratıcı sezgi gerektiriyor.</li>
          <li>• <strong>Mimarlar (Architects)</strong> — Yapılı çevre tasarımı işlevsellik, estetik, kültürel bağlam ve insan deneyimini bütünleştiriyor.</li>
          <li>• <strong>Peyzaj Mimarları (Landscape Architects)</strong> — Dış mekan tasarımı ekoloji, estetik ve toplumsal kullanımı birleştiriyor.</li>
        </ul>

        <h3 className="text-xl font-bold text-gray-800 mb-3 mt-8">5. Kamu Güvenliği ve Yönetim — 7 Meslek</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kamu güvenliği alanı, yapay zekanın en zorlandığı ortamları barındırıyor: kriz, belirsizlik ve insan hayatına doğrudan etkili kararlar. Bir CEO piyasa verilerini analiz ederken rakamlar bir hikayenin yalnızca bir kısmı; geri kalanı sezgi, kültür okuma ve risk iştahı. İtfaiyeci alevlerin içinde ilerlerken sensör verisi değil — deneyim ve içgüdü yol gösteriyor.
        </p>
        <ul className="space-y-2 mb-4 text-gray-700">
          <li>• <strong>Üst Düzey Yöneticiler — CEO (Chief Executives)</strong> — Stratejik vizyon, paydaş yönetimi ve kurumsal yön belirleme insan liderliği gerektiriyor.</li>
          <li>• <strong>Güvenlik Müdürleri (Security Managers)</strong> — Risk değerlendirmesi ve kriz yanıtının gerçek zamanlı koordinasyonu.</li>
          <li>• <strong>Polis Amirleri (Police and Detective Supervisors)</strong> — İnsan hakları, kamu güvenliği ve toplumsal güven arasındaki dengeyi yönetme.</li>
          <li>• <strong>İtfaiye Amirleri (First-Line Supervisors of Firefighting)</strong> — Operasyon koordinasyonu ve ekip güvenliği kararı anlık ve kritik.</li>
          <li>• <strong>Acil Yönetim Direktörleri (Emergency Management Directors)</strong> — Afet hazırlığı ve kriz yanıtı toplumsal liderlik gerektiriyor.</li>
          <li>• <strong>İtfaiyeciler (Firefighters)</strong> — Fiziksel risk ortamında anlık karar verme ve insan kurtarma; ikame edilemez fiziksel yargı.</li>
          <li>• <strong>Orman Korucuları (Forest Fire Inspectors and Prevention Specialists)</strong> — Alan değerlendirmesi ve risk tespiti yerel bilgi ve bütünsel gözlem gerektiriyor.</li>
        </ul>

        <h3 className="text-xl font-bold text-gray-800 mb-3 mt-8">6. Diğer Kategoriler — 6 Meslek</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu son grup çeşitli ancak ortak bir paydayı paylaşıyor: her biri insanın fiziksel dünya, toplumsal yapı ve doğal çevreyle kurduğu ilişkiyi yönetiyor. Bu mesleklerin görevleri heterojen, bağlam bağımlı ve insani yargı gerektiriyor.
        </p>
        <ul className="space-y-2 mb-4 text-gray-700">
          <li>• <strong>Kentsel ve Bölgesel Plancılar (Urban and Regional Planners)</strong> — Şehrin geleceğini şekillendirmek demografik verinin, kültürel kimliğin ve siyasi dengenin ötesini gerektiriyor.</li>
          <li>• <strong>Toprak ve Bitki Bilimciler (Soil and Plant Scientists)</strong> — Alan araştırması ve ekosistem değerlendirmesi yerinde gözlem ve bağlamsal yorumlama gerektirir.</li>
          <li>• <strong>Uyarlanmış Beden Eğitimi Uzmanları (Adapted Physical Education Specialists)</strong> — Engelli bireylere bireyselleştirilmiş hareket programı tasarımı.</li>
          <li>• <strong>Prefabrik Yapı Uzmanları (Manufactured Building and Mobile Home Installers)</strong> — Saha koşullarına anlık uyum ve el becerisi gerektiren fiziksel montaj.</li>
          <li>• <strong>Eğitim Danışmanları (Educational Consultants)</strong> — Öğrenci profili, aile beklentisi ve eğitim sisteminin bütünüyle tanışıklık insani yargı üretiyor.</li>
          <li>• <strong>Rekreasyon Çalışanları (Recreation Workers)</strong> — Topluluk katılımı, bireysel motivasyon ve grup dinamiği yönetimi.</li>
        </ul>
      </section>

      <section>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">Çocuğunuzun güçlü yönleri nerede?</p>
            <p className="text-sm text-gray-600">Bu 65 meslekten hangilerine doğal eğilimi var? Örnek değerlendirme raporu, sözel, sayısal ve analitik güçleri somut biçimde gösteriyor.</p>
          </div>
          <Link href="/tr/ornek-rapor" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Örnek raporu incele
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzun Eğitimi İçin Ne Anlam Taşıyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu liste bir triaj değil, bir yön pusulası. 65 mesleğin ortak paydası — duygusal zeka, fiziksel yargı, yaratıcı düşünme ve görev çeşitliliği — bu özellikleri okul döneminde destekleyen eğitimden besleniyor. Bir Türk ebeveyn olarak çocuğunuzun okul programına bu perspektifle bakın: hangi dersler bu özellikleri yetiştiriyor?
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Biyoloji ve Kimya:</strong> Sağlık kategorisinin 33 mesleğinin tamamı biyolojik temel üzerine inşa ediliyor. TYT'de biyoloji ve kimya puanları tıp, eczacılık, hemşirelik, fizyoterapi ve diş hekimliği programlarına girişin kapısını açıyor. 8. sınıfta fen bilimlerine güçlü bir zemin oluşturmak — salt sınav hazırlığı olarak değil, uzun vadeli bir kariyer altyapısı olarak — bu mesleklere giden yolun başlangıç noktası.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Psikoloji ve Sosyal Bilimler:</strong> Ruh sağlığı danışmanlığından sosyal hizmete, psikiyatriden hemşireliğe uzanan meslekler insan psikolojisini anlama kapasitesi gerektiriyor. Ortaokul ve lise döneminde sosyal bilimler derslerini ciddiye alan, insan ilişkilerini gözlemleyen ve empati geliştiren çocuklar bu alanlarda doğal bir avantaj elde ediyor. Türkiye'de psikoloji lisans programına giriş hem TYT hem AYT başarısını gerektiriyor; ancak altyapı çok daha erken kuruluyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Güzel Sanatlar, Müzik ve Drama:</strong> Yaratıcı ve kişisel hizmetler kategorisinin 7 mesleği sanatsal zemin üzerine inşa ediliyor. Türkiye'de güzel sanatlar liseleri ve AGSL (Anadolu Güzel Sanatlar Liseleri) koreografi, müzik ve sahne sanatları alanlarına açılan kapı. LGS döneminde bu alanlara ilgi duyan çocuğunuz için AGSL seçeneği değerlendirilmeli. Yalnızca sanatçı yetiştirmiyor; rekreasyon terapistinden iç mimara, sahne tasarımcısından müzik terapistine uzanan çeşitli bir kariyer yelpazesine zemin oluşturuyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Matematik ve Fizik:</strong> Mühendislik ve tasarım kategorisinin 6 mesleği — biyomedikal mühendisten peyzaj mimarına kadar — güçlü bir analitik temel gerektiriyor. TYT'de matematik ve AYT'de fizik, bu programlara giriş için kritik. Ama önemli olan salt sınav performansı değil; gerçek dünya problemlerine analitik yaklaşma alışkanlığı. Bu alışkanlık ortaokul matematiğinde problem çözme pratiğiyle inşa ediliyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Beden Eğitimi ve Spor:</strong> Spor antrenörlüğü, fitness koordinatörlüğü ve uyarlanmış beden eğitimi uzmanlığı spor kültürüyle büyüyen çocuklar için doğal bir alan. Türkiye'de spor liseleri ve spor bilimleri fakülteleri bu kariyer yollarının resmi giriş kapıları. LGS döneminde spor lisesi seçeneği sadece sporcular için değil; insan hareketiyle, sağlıkla ve toplulukla bağ kuran çocuklar için de anlamlı bir yol.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>LGS döneminde fark yaratacak beceriler:</strong> Bu 65 mesleğin geleceği için LGS'nin test ettiği şeyler — sözel akıl yürütme, sayısal muhakeme, analitik düşünme — sağlam bir başlangıç noktası. Ama bu mesleklerin uzun vadeli gerektirdiği şeyler LGS'nin ötesinde: duygusal olgunluk, belirsizliğe tahammül, insan ilişkisi kurma kapasitesi. Bu özellikler sınıfta değil, hayat deneyiminde gelişiyor. Sporda, sanatta, topluluk projesinde, aile sorumluluğunda. Bu nedenle çocuğunuzun okul dışı aktiviteleri — kulüpler, spor, gönüllülük, sanat — geleceğin kariyer profili için derece notları kadar değerli veriler taşıyor.
        </p>
        <Callout color="indigo">
          <strong className="text-indigo-900">YKS tercih rehberi:</strong> Bu 65 meslekten birine ulaşan Türkiye üniversite programları şunları kapsıyor — Tıp (tüm sağlık uzmanlıkları için temel), Hemşirelik ve Ebelik, Fizyoterapi ve Rehabilitasyon, Psikoloji, Sosyal Hizmet, Mimarlık, İç Mimarlık, Güzel Sanatlar, Müzik, Spor Bilimleri, İnşaat Mühendisliği, Biyomedikal Mühendislik. Bu programların büyük çoğunluğu TYT ağırlıklı ya da TYT+AYT eşit ağırlıklı yerleştirme kullanıyor; TYT'de biyoloji, kimya ve matematik puanları kritik kaldıraç noktaları.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Geleceğe Hazırlık: Tablonun İkinci Yarısı</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Hangi mesleklerin güvende olduğunu bilmek, tablonun yalnızca ilk yarısı. Veriler net: bu 65 meslek yapay zekanın yapısal olarak giremeyeceği bir alanda duruyor ve bu mesleklerin önemli bir kısmı — özellikle sağlık alanındakiler — yalnızca güvende kalmakla kalmayıp büyüyor. Uzman hemşirelikten ortopedi cerrahlığına, koreografiden kentsel planlamaya uzanan bu yelpaze, hem Türkiye'nin demografik dönüşümüne hem de küresel işgücü trendlerine hizalı bir kariyer haritası çiziyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Tablonun ikinci yarısı ise çocuğunuzun bu mesleklere doğal eğilimi olan biri olup olmadığını anlamak. Doğal güçlü yönler — sözel akıl yürütmede mi, analitik düşünmede mi, yaratıcı problem çözmede mi öne çıkıyor — hem tercih yaparken hem de çalışmayı yönlendirirken belirleyici. Güçlü olunan alanda çalışmak, hem daha yüksek başarı hem de daha sürdürülebilir motivasyon üretiyor; araştırmalar bu iki boyutu tutarlı biçimde doğruluyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye'de ebeveynler genellikle iki aşamada karar veriyor: LGS için lise türü seçimi ve YKS için bölüm tercihi. Her iki aşamada da kullanılan veri çoğunlukla okul notu ve deneme sınavı puanlarından ibaret. Ama okul notu sınıf-göreli bir ölçüm; hangi lisede, hangi sınıfta olduğuna göre değişiyor. Ve deneme puanı anlık bir fotoğraf; altında yatan bilişsel kapasiteyi, güçlü yönleri ve gelişim alanlarını göstermiyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Normatif bir akademik değerlendirme — çocuğunuzu yaşıt uluslararası akranlarıyla kıyaslayan, sözel akıl yürütme, sayısal beceri ve problem çözme alanlarını ayrı ayrı ölçen — bu kararlar için çok daha güvenilir bir temel sağlıyor. Hem şu anki düzeyi gösteriyor hem de hangi kariyer yönlendirmesinin doğal güçlerle örtüştüğüne dair somut bir çerçeve sunuyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yapay zekanın alamayacağı bu 65 mesleğin ortak özelliği — duygusal zeka, fiziksel yargı, yaratıcı düşünce, görev çeşitliliği — aynı zamanda çok yönlü bir akademik profili gerektiriyor. Bu profil rastlantıyla değil, erken farkındalıkla ve doğru yönlendirilmiş çalışmayla inşa ediliyor.
        </p>

        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">Çocuğunuzun ücretsiz değerlendirmesini başlatın</p>
            <p className="text-sm text-gray-600">Eduentry'nin uyarlanabilir değerlendirmesi sözel akıl yürütme, sayısal beceri ve problem çözme performansını uluslararası akranlarıyla karşılaştırıyor. Hangi kariyer yollarının çocuğunuzun doğal güçleriyle örtüştüğünü ve şu an nerede durduğunu somut verilerle görün. Bir saatten kısa, kayıt gerekmez.</p>
          </div>
          <Link href="/#academic" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Çocuğunuzun ücretsiz değerlendirmesini başlatın
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { href: '/tr/blog/pisa-nedir-cocugunuz-nasil-hazirlanir', tag: 'Rehber', title: 'PISA Nedir? 2025 Sonuçları, Türkiye Sıralaması ve Hazırlık Rehberi' },
            { href: '/tr/blog/cocugunuz-dunyada-nerede-duruyor', tag: 'Rehber', title: 'Çocuğunuz Dünya Genelinde Nerede Duruyor? Uluslararası Akademik Kıyaslama' },
            { href: '/tr/blog/cocugunuzun-akademik-seviyesi-nasil-olculur', tag: 'Rehber', title: 'Çocuğunuzun Akademik Seviyesi Nasıl Ölçülür?' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>

      {EdualistCtaTR}
    </>
  ),

  'oecd-teenage-work-experience-career-outcomes': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Çoğu ebeveynin hiç sormadığı soru şudur: &ldquo;Çocuğum üniversiteye gitmeli mi?&rdquo; değil, &ldquo;Çocuğum önce çalışmalı mı?&rdquo; OECD&apos;nin yeni araştırması bu soruya bugüne kadarki en kapsamlı cevabı veriyor: 16 yaşından önce yapılandırılmış iş deneyimi edinen gençler yetişkinlikte ölçülebilir biçimde daha fazla kazanıyor, daha hızlı istikrarlı iş buluyor ve hiçbir sınıfın veremeyeceği beceriler geliştiriyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Araştırma Gerçekte Ne Söylüyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          OECD, okul destekli iş deneyimi ile yetişkin istihdamı sonuçları arasındaki bağı inceleyen 47 boylamsal çalışmayı gözden geçirdi. Sonuç: <strong>47 çalışmanın 40&apos;ında</strong>, yapılandırılmış iş deneyimine katılan öğrencilerin katılmayanlara kıyasla yetişkinlikte daha iyi istihdam sonuçları elde ettiği görüldü. Bu, bağımsız araştırmalar arasında %85 tutarlılık oranıdır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kazanç primi somuttur. Erken iş deneyimi yaşayan öğrenciler ilerleyen iş hayatlarında <strong>%5–10 daha fazla</strong> kazanmaktadır. 40 yıllık bir kariyer boyunca %7&apos;lik bir kazanç primi, ciddi bir yaşam boyu avantaja dönüşür.
        </p>
        <Callout color="indigo">
          Boylamsal çalışmaların %85&apos;i bunu doğrular: 16 yaşından önce yapılandırılmış iş deneyimi, yetişkin istihdamı sonuçlarını ölçülebilir biçimde iyileştirir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İş Deneyiminin Kapattığı Beceri Açığı</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          OECD, resmi eğitimin geliştirmekte zorlandığı belirli yetkinlikleri tespit ediyor: gerçek ortamda uygulanan teknik beceriler, gerçek koşullarda ekip çalışması, kendi yaş grubunun dışındaki insanlarla iletişim ve mesleki özgüven. Bunlar, bir mezunun ilk iki çalışma yılındaki başarısını öngören yetkinliklerdir.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Bağlamda teknik beceriler</strong> — sınıf bilgisini gerçek kısıtlara ve teslim tarihlerine uygulamak</Check>
          <Check><strong>Mesleki iletişim</strong> — e-posta yazmak, yetişkinlere sunum yapmak, geri bildirimi yönetmek</Check>
          <Check><strong>Baskı altında ekip çalışması</strong> — kendinizin seçmediği insanlarla, kendinizin belirlemediği hedeflere çalışmak</Check>
          <Check><strong>Kariyer netliği</strong> — pahalı üniversite kararları vermeden önce ne istediğinizi (ve istemediğinizi) keşfetmek</Check>
          <Check><strong>CV güvenilirliği</strong> — işverenlerin öz bildirilen niteliklerden çok değer verdiği somut kanıtlar</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Erişim Sorunu: Aile Bağlantıları Sonuçları Belirlememeli</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          OECD&apos;nin erişim verileri, sonuç verilerinden daha kaygı vericidir. <strong>İspanya, İtalya ve Brezilya&apos;da gençlerin yaklaşık %50&apos;si</strong> 15 yaşına kadar hiç iş deneyimi edinmemiştir. Bu mekanizma iyi belgelenmiştir: okullar iş yerleştirmelerini sistematik olarak organize etmediğinde, erişim aile bağlantılarına bağlı hale gelir. Avukat, doktor veya yöneticilerin çocukları ebeveynlerinin meslektaşlarını arayabilir; hizmet sektörü çalışanlarının, tek ebeveynlerin veya yakın zamanda göç etmiş ailelerin çocukları ise bunu yapamaz.
        </p>
        <Callout color="amber">
          Okullar iş yerleştirmelerini sistematik olarak düzenlemediğinde, kimin deneyim elde ettiğini aile bağlantıları belirler. OECD, bunu erken kariyer sonuçlarındaki eşitsizliğin birincil itici gücü olarak tanımlıyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ebeveynler İçin Pratik Adımlar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuz 14–18 yaş arasındaysa, OECD kanıtlarının doğrudan pratik bir çıkarımı var: okulun deneyimi ayarlamasını beklemek yetersizdir. Etkili iş deneyimi hazırlık gerektirir; hazırlıksız bir öğrenci iş yerinde daha az öğrenir ve daha zayıf bir izlenim bırakır.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Doğru sektörü erken belirleyin</strong> — uyumsuz bir staj fırsatı boşa harcar ve öğrenciyi cesaretini kırar</Check>
          <Check><strong>Nesnel bir yeterlilik belgesi oluşturun</strong> — öz bildirilen coşku yeterli değil; işverenler kanıta yanıt verir</Check>
          <Check><strong>Staj için hazırlanın</strong> — sorularla, günlükle ve net bir öğrenme hedefiyle gelen öğrenciler deneyimden çok daha fazlasını alır</Check>
          <Check><strong>Deneyimi üniversite başvuruları için belgeleyin</strong> — gerçek iş ortamlarından somut gözlemler ve yansımalar, kabul görevlilerinin ödüllendirmeye eğitildiği şeydir</Check>
        </ul>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 my-6">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">Çocuğunuz iş deneyimine hazır mı?</p>
            <p className="text-sm text-gray-600">Eduentry&apos;nin ücretsiz staj hazırlık değerlendirmesi yetenek, alan bilgisi ve mesleki becerileri belirler — çocuğunuzun doğrudan işverenlerle paylaşabileceği bir rapor üretir.</p>
          </div>
          <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Ücretsiz değerlendirmeyi başlat
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/erken-yas-staj-cocuk-gelisimi-kariyer', tag: 'Araştırma', title: 'Erken Yaşta Staj: Çocuk Gelişimi ve Kariyer Üzerindeki Etkisi' },
            { href: '/tr/blog/lise-staji-faydalari-universite', tag: 'Rehber', title: 'Lise Stajının Üniversite Başvurularına Faydaları' },
            { href: '/tr/blog/oecd-ergen-yari-zamanli-calisma-faydalari', tag: 'Araştırma', title: 'Ergenler İçin Yarı Zamanlı İş: OECD Destekli Faydalar' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'oecd-teenage-part-time-work-benefits': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Birçok ebeveyn, okul döneminde yarı zamanlı çalışmanın bir dikkat dağıtıcı olduğunu varsayar. OECD araştırması farklı bir tablo ortaya koyuyor: ortaöğretim döneminde yarı zamanlı çalışan gençler, finansal okuryazarlık, mesleki güven ve kariyer becerileri geliştiriyor — bunların hiçbirini çalışmayan akranları yeterince kazanamıyor. Verilerden çıkan temel mesaj, çalışılıp çalışılmayacağı değil; çocuğunuzun deneyimden en fazlasını çıkarabilmesi için nasıl çalışması gerektiği.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">OECD Araştırması Yarı Zamanlı Çalışan Gençler Hakkında Ne Ortaya Koyuyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          OECD&apos;nin ergen yarı zamanlı çalışmasına ilişkin araştırması, ortaöğretim döneminde üç tür iş deneyimi tespit ediyor: okul aracılığıyla düzenlenen stajlar, topluluk gönüllülüğü ve ücretli yarı zamanlı istihdam. Üçü de doğru yapılandırıldığında olumlu sonuçlar gösteriyor; ancak ücretli yarı zamanlı çalışmanın gençleri gerçek ekonomik sorumluluğa maruz bırakması bakımından benzersiz bir avantajı var.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okulda yarı zamanlı çalışan öğrenciler tutarlı biçimde daha güçlü mesleki beceri gelişimi, daha yüksek kariyer güveni ve yetişkinlikte daha iyi finansal karar alma becerileri sergiliyor. Kanıtlar, birbirinden çok farklı işgücü piyasası koşullarına sahip OECD ülkeleri genelinde geçerliliğini koruyor; bu da mekanizmanın belirli iş türünden ya da ekonomiden değil, doğrudan deneyimin kendisinden kaynaklandığına işaret ediyor.
        </p>
        <Callout color="indigo">
          OECD araştırması doğruluyor: Okul döneminde yarı zamanlı çalışan gençler, yetişkin istihdamında ölçülebilir biçimde süren mesleki beceriler ve kariyer güveni geliştiriyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Okul Döneminde Yarı Zamanlı Çalışmanın 5 Kanıtlanmış Faydası</h2>
        <ul className="space-y-4 mb-6">
          <Check><strong>Finansal okuryazarlık</strong> — Kazanılan paranın yönetimi, hiçbir sınıf ortamının tam olarak karşılayamadığı bütçeleme, tasarruf ve emeğin değeri konularını öğretiyor.</Check>
          <Check><strong>Kariyer netliği</strong> — 16 yaşında neyi sevip sevmediğini keşfetmek, bunu 22 yaşında yanlış bir diplomanın ardından öğrenmekten çok daha az maliyetli.</Check>
          <Check><strong>Mesleki beceriler</strong> — İletişim, dakiklik, müşteri hizmetleri ve akran olmayan kişilerle çalışma; okul ortamına kıyasla gerçek iş ortamında çok daha hızlı gelişiyor.</Check>
          <Check><strong>CV güvenilirliği</strong> — İşverenler iş geçmişini doğrulayabilir. İş deneyimi, mezuniyet başvurularında öz-beyana dayalı niteliklerin çok ötesine geçen nesnel kanıtlar sunuyor.</Check>
          <Check><strong>Yetişkin özgüveni</strong> — Mesleki bir ortamda yönergeleri takip etmek, son tarihleri yönetmek ve geri bildirimleri karşılamak; okul etkinliklerinin tam olarak karşılayamadığı bir özgüven biçimi oluşturuyor.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Kaç Saat? OECD&apos;nin Okul Çağı Çalışanları İçin Belirlediği Tatlı Nokta</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          OECD&apos;nin ergen yarı zamanlı çalışması araştırmasının en yararlı bulgularından biri saat eşiğidir. Okul döneminde haftada yaklaşık <strong>1–15 saat</strong> çalışan öğrenciler, akademik açıdan çalışmayan akranlarıyla karşılaştırılabilir ya da biraz daha iyi sonuçlar gösteriyor. Bu, herhangi bir çalışmanın dersleri olumsuz etkileyeceği sezgisinin aksine bir bulgu.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bunun nedeni büyük olasılıkla yapısaldır: çalışan öğrenciler genellikle zamanlarını daha iyi organize ediyor, birbiriyle rekabet eden öncelikleri yönetme konusunda daha motive ve öğrenimleri için somut bir gelecek bağlamı olduğundan akademik açıdan daha bağlı. Olumsuz etkiler daha yüksek saatlerde ortaya çıkıyor — haftada 20 veya daha fazla saat çalışmak notlarla ve esenlikle olumsuz ilişkilendirilmiş — ve iş programları sınav dönemleri ya da çalışma süresiyle doğrudan çakıştığında görülüyor.
        </p>
        <Callout color="amber">
          OECD üretken aralığı: okul döneminde haftada yaklaşık 15 saate kadar. Yüksek saatli çalışma (haftada 20+) notlar ve esenlik üzerinde olumsuz etki gösteriyor — amaç maksimum saat değil, kaliteli bir deneyim.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Hangi Yarı Zamanlı İşler Gençler İçin En İyi Sonuçları Üretiyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Tüm yarı zamanlı işler gelişim sonuçları açısından eşit değil. OECD araştırması daha güçlü sonuçları öngören birkaç faktörü ortaya koyuyor:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Kariyer ilişkili roller</strong> — Öğrencinin gerçek ilgi alanına yakın bir işte çalışmak, mesleki becerilerle birlikte alan bilgisini de geliştiriyor. Sağlıkla ilgilenen bir genç bakım asistanı olarak çalışırsa raf düzenleyen birine kıyasla çok daha hızlı gelişiyor.</Bullet>
          <Bullet><strong>Denetimli ve yapılandırılmış</strong> — Belirlenmiş profesyonel bir mentoru, net sorumlulukları ve düzenli geri bildirimleri olan roller, gündelik veya geçici pozisyonlara kıyasla ölçülebilir biçimde daha iyi beceri gelişimi sağlıyor.</Bullet>
          <Bullet><strong>Müşteri odaklı</strong> — Öğrencinin yaş grubunun dışından kişilerle düzenli iletişim gerektiren her rol, işverenler ve üniversiteler tarafından en çok değer verilen mesleki iletişim becerilerini geliştiriyor.</Bullet>
          <Bullet><strong>Okulla bağlantılı</strong> — Okullar öğrencilerin yarı zamanlı çalışmalarını eğitimden bağımsız görmek yerine aktif olarak desteklediğinde ve yönlendirdiğinde, o öğrencilerin sonuçları belirgin biçimde iyileşiyor.</Bullet>
        </ul>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 my-6">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">Çocuğunuz için hangi kariyer yolu en uygun?</p>
            <p className="text-sm text-gray-600">Herhangi bir yarı zamanlı role başlamadan önce, Eduentry&apos;nin ücretsiz değerlendirmesi çocuğunuzun yeteneklerini, alan bilgisini ve mesleki becerilerini belirliyor — böylece doğru temelleri oluşturacak bir işi hedefleyebilirler.</p>
          </div>
          <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Ücretsiz değerlendirmeyi başlat
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/oecd-ergen-is-deneyimi-kariyer-sonuclari', tag: 'Araştırma', title: 'OECD: Erken İş Deneyimi Kariyer Kazançlarını %5–10 Artırıyor' },
            { href: '/tr/blog/erken-yas-staj-cocuk-gelisimi-kariyer', tag: 'Rehber', title: 'Erken Yaşta Staj: Çocuk Gelişimi ve Kariyer Üzerindeki Etkisi' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'discover-school-age-childs-hidden-strengths': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Çocuğunuz ilkokula yeni başlamış, ortaokulda sınavlara hazırlanıyor ya da lisede geleceğini planlıyor olabilir. Okul çağı boyunca her ebeveynin zihnini kurcalayan ortak bir soru vardır: &ldquo;Çocuğumun gerçekten neye yeteneği var ve hangi alanlarda zorlanıyor?&rdquo;
      </p>
      <p className="text-gray-700 leading-relaxed">
        Okul karneleri ve standart deneme sınavları bize sadece o anki ders notlarını söyler. Ancak çocuğun gerçek zihinsel potansiyelini, yani bilişsel güçlü ve zayıf yönlerini anlamak için ders notlarından çok daha fazlasına, modern bir metodolojiye ihtiyacımız var.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Eğitim Hayatında Karşılaştığımız Temel Sorunlar Nelerdir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuzun okul yolculuğunda muhtemelen şu tıkanıklıklardan en az birini fark etmişsinizdir:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>&ldquo;Ders Çalışıyor Ama Sınavda Yapamıyor&rdquo; Stresi:</strong> Saatlerce masada oturan çocukların birçoğu, sınav anındaki kaygı veya zaman yönetimi eksikliği nedeniyle gerçek potansiyelini kağıda dökemez.</Bullet>
          <Bullet><strong>Potansiyelin Gizli Kalması (Ezber Tuzağı):</strong> Okul müfredatları genellikle formülleri ve bilgileri ezberletmeye odaklanır. Çocuğun harika bir mantıksal akıl yürütme veya görsel zekaya sahip olsa bile bu okulda fark edilmeyebilir.</Bullet>
          <Bullet><strong>Yanlış Yöne Odaklanarak Zaman Kaybetmek:</strong> Çocuğun tam olarak nerede zorlandığını (örneğin problem çözmede mi, yoksa soruyu okuyup anlamada mı) bilemediğimizde, ona yanlış çalışma yöntemleriyle yüklenir ve okuldan soğumasına neden oluruz.</Bullet>
          <Bullet><strong>Gelecek Kaygısı ve Küresel Rekabet:</strong> Dünya hızla değişiyor. Çocuğunuzun sadece kendi sınıfındaki veya okulundaki durumunu bilmek, onu geleceğin uluslararası dünyasına hazırlamak için artık yeterli değil.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çözüm: Güçlü ve Zayıf Yönleri Haritalandıran &ldquo;Adaptif Metodoloji&rdquo;</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eğitim dünyası artık çocukları tek bir kalıba sokan uzun sınavlardan uzaklaşıyor. Eduentry tarafından uygulanan Yapay Zeka Destekli Adaptif Test metodolojisi, tam da bu noktada ebeveynlerin imdadına yetişiyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu sistemde çocuk geleneksel bir sınava girmez; sistem çocuğun verdiği cevaplara göre anlık olarak şekillenir. Çocuk doğru yaptıkça sorular zorlaşır, zorlandığında ise sistem seviyeyi dengeler. Böylece çocuk hiç kaygı yaşamadan, çok kısa bir sürede gerçek zihinsel sınırlarını ve yeteneklerini sergiler.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu modern metodoloji, okul başarısını ve gelecekteki kariyeri doğrudan etkileyen 4 ana alanı ölçer:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>1. Sözel Akıl Yürütme:</strong> Kelimelerle düşünebilme, okuduğunu anlama, mantıksal çıkarım yapma ve dili etkili kullanma becerisi.</Bullet>
          <Bullet><strong>2. Sözel Olmayan Akıl Yürütme:</strong> Şekiller, grafikler ve görsel örüntüler üzerinden mantık yürütme. Bu alan, geleceğin yazılım, mühendislik, tasarım ve yapay zeka alanlarındaki başarının en büyük habercisidir.</Bullet>
          <Bullet><strong>3. Matematiksel Beceri:</strong> Sayısal mantık kurma ve analitik problemleri çözme hızı.</Bullet>
          <Bullet><strong>4. İngilizce Dil Yetkinliği:</strong> Çocuğun dil becerilerinin uluslararası standartlardaki tam karşılığı.</Bullet>
        </ul>

        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 my-6">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">Çocuğunuzun bilişsel profilini görün — ücretsiz</p>
            <p className="text-sm text-gray-600">6–17 yaş için adaptif değerlendirme. Sözel akıl yürütme, sözel olmayan akıl yürütme, matematik ve İngilizce uluslararası kıyaslamalı olarak ölçülür — kayıt gerekmez.</p>
          </div>
          <Link href="/tr#akademik" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Ücretsiz değerlendirmeyi başlat
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bu Yol Haritası Bir Veli Olarak Hayatınızı Nasıl Kolaylaştırır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Test sonrasında elde edeceğiniz detaylı başarı raporu, çocuğunuzun eğitim hayatını yönetmeniz için elinize bir navigasyon cihazı verir:
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Doğru Alana Yatırım Yaparsınız:</strong> Çocuğunuzun sözel olmayan zekasının çok yüksek olduğunu keşfettiğinizde, onu okul dışı zamanlarda kodlama, robotik veya tasarım kulüplerine yönlendirerek bu &ldquo;güçlü yönünü&rdquo; erkenden parlatabilirsiniz.</Check>
          <Check><strong>Zayıf Yönleri Okul Başarısını Düşürmeden Çözersiniz:</strong> Çocuğun eksik olduğu bilişsel alan (örneğin dikkat veya sözel mantık) daha okulda büyük başarısızlıklar veya zayıf notlar getirmeden fark edilir. Böylece panik yapmadan, nokta atışı egzersizlerle bu eksikliği giderebilirsiniz.</Check>
          <Check><strong>Geleceğini Bilinçli Planlarsınız:</strong> Çocuğunuzun dünya genelindeki yaşıtlarına göre nerede durduğunu görerek; lise seçimi, üniversite hedefleri veya yurt dışı eğitim planları gibi kritik kararları kulaktan dolma bilgilerle değil, bilimsel verilerle alırsınız.</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Okul çağındaki çocuğunuzun zayıf yönleri birer başarısızlık belgesi değil, sadece doğru bir destekle geliştirilmeyi bekleyen potansiyel alanlardır. Eduentry&apos;nin sunduğu bu objektif zihin haritası sayesinde, çocuğunuza &ldquo;ders çalış&rdquo; baskısı kurmak yerine, onun tam olarak ihtiyaç duyduğu noktada yanında olan bilinçli bir ebeveyn olabilirsiniz.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/cocugunuzun-akademik-seviyesi-nasil-olculur', tag: 'Rehber', title: 'Çocuğunuzun Akademik Seviyesi Nasıl Ölçülür?' },
            { href: '/tr/blog/cocugunuzun-guclu-zayif-yonleri-liseye-hazirlik', tag: 'Rehber', title: 'Güçlü ve Zayıf Yönler: Lise Hazırlık Rehberi' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'discover-child-strengths-free-academic-test': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Ücretsiz akademik test arayışındaki pek çok ebeveyn, çocuğunun karne notlarından yola çıkıyor — ama notlar size yalnızca geçmişi gösterir, geleceği değil. Matematik 70, Türkçe 85: bu rakamlar öğretmenin beklentisine, sınıfın genel düzeyine ve o gün çocuğunuzun nasıl hissettiğine göre değişir. Çocuğunuzun gerçekten nerede durduğunu anlamak için standart ve bilimsel bir ölçüte ihtiyacınız var.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Ücretsiz akademik testimiz sözel akıl yürütme, sayısal muhakeme ve görsel-uzamsal düşünme alanlarını bağımsız olarak ölçer; sonuçları uluslararası yaş normlarıyla kıyaslar ve bir saat içinde kişisel bir gelişim raporu sunar. Bu rapor size çocuğunuzun güçlü yönlerini, gelişim alanlarını ve dünya genelindeki akranlarıyla nasıl kıyaslandığını net biçimde gösterir.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğumun Güçlü ve Zayıf Yönleri Nelerdir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Velilerin en çok sorduğu soru budur — ve ne yazık ki pek çoğu bu sorunun yanıtını hiçbir zaman net bir şekilde alamıyor. Okul notları bu soruyu yanıtlamaz; çünkü notlar sınıf ortalamasına göre belirlenir, çocuğun bilişsel profiline göre değil.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Akademik güçlü ve zayıf yönler üç bağımsız bilişsel alanda ölçülür:</strong> sözel akıl yürütme (dil kavrama ve analoji), sayısal muhakeme (örüntü tanıma ve matematiksel mantık) ve görsel-uzamsal düşünme (şekil analizi ve 3D ilişkiler). Ücretsiz adaptif test, her alan için uluslararası yaş normuna göre ayrı bir yüzdelik dilim skoru üretir — hangisinde gerçekten güçlü, hangisinde hedefe yönelik desteğin en büyük farkı yaratacağını net biçimde gösterir.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>
            <strong>Sözel Güçlü Yönler:</strong> Kelime dağarcığı geniş, analoji kuran, okuduğundan hızlı çıkarım yapan çocuklar sözel alanda güçlüdür. Bu çocuklar dil öğrenmede, edebiyat ve sosyal bilimlerde öne çıkar; ayrıca karmaşık metin gerektiren fen derslerinde de üstün performans gösterir.
          </Bullet>
          <Bullet>
            <strong>Sayısal Güçlü Yönler:</strong> Örüntüleri fark eden, sayılar arasındaki ilişkileri sezgisel kuran çocuklar sayısal alanda güçlüdür. Önemli not: bu alan müfredat bilgisini değil, matematiksel <em>düşünme biçimini</em> ölçer. Hiç cebir görmemiş bir çocuk 90. yüzdelikte puan alabilir — bu, notların hiç yansıtmadığı kullanılmamış bir potansiyele işaret eder.
          </Bullet>
          <Bullet>
            <strong>Görsel-Uzamsal Güçlü Yönler:</strong> Şekilleri zihinsel olarak döndüren, 3 boyutlu ilişkileri kavrayan çocuklar uzamsal alanda güçlüdür. STEM, mühendislik, mimarlık ve tasarımla güçlü korelasyon gösterir. Araştırmalar, bu alanın standart okul değerlendirmelerinde en az tespit edilen yetenek olduğunu gösteriyor.
          </Bullet>
          <Bullet>
            <strong>Gelişim Alanları:</strong> Yukarıdaki alanlardan birinde yaş normu altında kalan bölgeler birer başarısızlık değil — hedefli destekle en hızlı ilerleme kaydedilecek öncelikli alanlardır.
          </Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Ücretsiz akademik test bu üç alanı bağımsız olarak ölçer ve her biri için uluslararası yaş normuna göre yüzdelik dilim raporu sunar. &ldquo;Matematik iyi ama Türkçe zayıf&rdquo; gibi sezgisel değerlendirmelerin çok ötesinde, hangi bilişsel alanda gerçekten güçlü, hangisinde gerçekten destek gerektiğini standart bir ölçeğe göre görürsünüz.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ücretsiz Akademik Test Neden Gerekli? 5 Temel Veli Sorunu</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Binlerce velinin deneyiminden derlenen bu liste, standart bir değerlendirme olmadan neden doğru adım atmak zorlaştığını gösteriyor.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>&ldquo;İyi mi kötü mü bilmiyorum&rdquo;</strong> — Notlar okuldan okula, öğretmenden öğretmene değişir. Standart bir referans noktası olmadan &ldquo;bu not iyi mi?&rdquo; sorusu yanıtsız kalır.
          </Bullet>
          <Bullet>
            <strong>&ldquo;Güçlü yönünü bilmeden nasıl yönlendireceğim?&rdquo;</strong> — Sözel alanda üstün bir çocuğu fen lisesine, sayısal zekası yüksek birini sosyal alana yönlendirmek uzun vadede motivasyon kaybına, hatta okul tükenmişliğine yol açabilir.
          </Bullet>
          <Bullet>
            <strong>&ldquo;Özel ders işe yarıyor mu?&rdquo;</strong> — Hangi alanda ve neden destek gerektiğini bilmeden verilen özel ders hem zaman hem para israfıdır. Yanlış alanda yoğunlaşmak, güçlü alandaki gelişimi de yavaşlatır.
          </Bullet>
          <Bullet>
            <strong>&ldquo;Okulda fark edilmiyor&rdquo;</strong> — 30 kişilik bir sınıfta her çocuğun bireysel bilişsel profili değerlendirilemez. Üstün yetenekli ya da farklı öğrenen çocuklar sınıf ortalamasına göre &ldquo;yeterli&rdquo; göründüğünde görünmez olabilir.
          </Bullet>
          <Bullet>
            <strong>&ldquo;Hangi sınava hazırlansın?&rdquo;</strong> — LGS, YKS veya uluslararası sınavlara hazırlık çocuğun bilişsel profiline göre farklı stratejiler gerektirir. Profili bilmeden yapılan seçim rastgeledir.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Adaptif Test Metodolojisi: Bilimsel Temeller</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Velilerin en çok merak ettiği soru: <em>&ldquo;Bu test çevrimiçi bulduğum alıştırma testlerinden ne farkı var?&rdquo;</em>
        </p>

        <h3 className="text-lg font-semibold text-gray-900 mb-3">Bilgisayar Uyarlamalı Test (CAT)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Klasik testlerde herkes aynı 50 soruyu görür. Seviyesinin çok altında sorular sıkıyor, çok üstünde olanlar cesareti kırıyor. Ücretsiz akademik testimiz <strong>Bilgisayar Uyarlamalı Test (CAT)</strong> mimarisini kullanır. Her soru, bir önceki yanıtın analizine dayanarak gerçek zamanlı olarak seçilir:
        </p>
        <ul className="space-y-3 mb-6">
          <Bullet>Çocuğunuz doğru yanıtladıkça sorular zorlaşır</Bullet>
          <Bullet>Yanıt veremediğinde sistem kolaylaşır ve yeniden kalibre edilir</Bullet>
          <Bullet>25–35 soruda klasik 80 soruluk bir testin güvenilirliğine ulaşılır</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-6">
          Bu metodoloji, İngiltere&apos;deki bağımsız okulların %70&apos;inden fazlasının kullandığı{' '}
          <Link href="/blog/uae-cat4-test-guide" className="text-indigo-600 hover:underline">CAT4</Link> ve Kuzey Amerika&apos;nın en yaygın adaptif değerlendirmesi{' '}
          <Link href="/blog/nwea-map-scores-explained" className="text-indigo-600 hover:underline">NWEA MAP</Link> ile aynı bilimsel temele dayanmaktadır.
        </p>

        <h3 className="text-lg font-semibold text-gray-900 mb-3">Madde Tepki Teorisi (IRT)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Her soru <strong>IRT (Madde Tepki Teorisi)</strong> ile kalibre edilmiştir. Bu, her sorunun üç parametresinin istatistiksel olarak bilindiği anlamına gelir: güçlük (b), ayırt edicilik (a) ve şans parametresi (c). Bu üç parametre birlikte değerlendirildiğinde ham puan yerine <strong>yetenek tahmini (theta — θ)</strong> güvenilirlik aralığıyla birlikte hesaplanır — dijital SAT ve GRE&apos;de kullanılan yöntemin aynısı.
        </p>

        <h3 className="text-lg font-semibold text-gray-900 mb-3">Uluslararası Normlarla Kıyaslama</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yetenek tahmini tek başına anlamsızdır. Sonuçlar uluslararası standart testlerle uyumlu normlarla kıyaslanarak <strong>yaş grubu yüzdelik dilimine</strong> dönüştürülür:
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left p-3 border border-gray-200 font-semibold">Referans Test</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">Ölçüm Alanı</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-3 border border-gray-200">CAT4 (GL Assessment)</td><td className="p-3 border border-gray-200">Bilişsel yetenekler</td></tr>
              <tr><td className="p-3 border border-gray-200">NWEA MAP</td><td className="p-3 border border-gray-200">Okuma &amp; Matematik</td></tr>
              <tr><td className="p-3 border border-gray-200">PISA</td><td className="p-3 border border-gray-200">Okuryazarlık &amp; Sayısal muhakeme</td></tr>
              <tr><td className="p-3 border border-gray-200">Cogat</td><td className="p-3 border border-gray-200">Sözel, sayısal, görsel akıl yürütme</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed">
          <Link href="/tr/blog/pisa-2025-kuresel-egitim-krizi-ebeveynlerin-bilmesi-gerekenler" className="text-indigo-600 hover:underline">PISA 2025 verilerine göre</Link>, bilişsel potansiyel açısından üst %10&apos;da olan çocukların yalnızca %34&apos;ü bu potansiyeli okul değerlendirmelerinde tam olarak yansıtabiliyor. Standart bir bilişsel test olmadan gerçek potansiyel görünmez kalır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ücretsiz Akademik Test Hangi Bilişsel Alanları Ölçer?</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          Test dört temel bilişsel alanda bağımsız ölçüm yapar. Bu bağımsızlık kritiktir: çocuğunuz bir alanda istisnai, başka bir alanda norm altında olabilir ve bu dağılım, doğru yönlendirmenin en değerli girdisidir.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Sözel Akıl Yürütme —</strong> Kelime anlama, analoji kurma, metinden çıkarım yapma. Bu alan yüksek olan çocuklar Türkçe, edebiyat, yabancı dil ve karmaşık metin gerektiren her derste tutarlı biçimde üstün performans gösterir.
          </Bullet>
          <Bullet>
            <strong>Sayısal Muhakeme —</strong> Örüntü tanıma, sayısal ilişkiler, nicel mantık yürütme. Müfredat bilgisini değil, matematiksel <em>düşünme biçimini</em> ölçer. Hiç cebir görmemiş bir çocuk 95. yüzdelikte puan alabilir — bu bulgu, o çocuğa yatırım yapma biçimini kökten değiştirir.
          </Bullet>
          <Bullet>
            <strong>Görsel-Uzamsal Düşünme —</strong> Şekil analizi, zihinsel döndürme, uzamsal ilişkiler, örüntü tamamlama. STEM, mühendislik, mimarlık, tasarım ve bilgisayar bilimleriyle güçlü korelasyon gösterir. Araştırmalar bu alanın standart okul değerlendirmesinde en az tespit edilen domain olduğunu gösteriyor.
          </Bullet>
          <Bullet>
            <strong>İşlem Hızı &amp; Dikkat Yönetimi —</strong> Bilginin ne kadar hızlı ve doğru işlendiği. Sayısal muhakeme ile birlikte yorumlanır: düşük hız + yüksek muhakeme üstün titizliğe işaret edebilirken, belirli bir örüntü uzman desteğini gerektirebilir.
          </Bullet>
        </ul>

        <Callout>
          <strong>Şimdi ücretsiz testi başlatın</strong> — bir saat içinde dört alanda tam rapor, kayıt gerekmez.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzun Akademik Profil Raporunu Nasıl Yorumlarsınız?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Test bittikten sonra üç katmanlı bir rapor görüntülenir:
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Katman 1 — Profil Özeti:</strong> Her alan için yüzdelik dilim, görsel bir radar grafiğiyle sunulur. En güçlü ve gelişmeye en açık alanlar tek bakışta görünür olur.
          </Bullet>
          <Bullet>
            <strong>Katman 2 — Alan Derinleme:</strong> Her alanın kendi içindeki alt beceri dağılımı. Örneğin sözel alanda analoji kurmada 90. yüzdelik, çıkarım yapmada 65. yüzdelik — bu, &ldquo;Türkçe çalış&rdquo; yerine müdahale edilecek noktayı netleştirir.
          </Bullet>
          <Bullet>
            <strong>Katman 3 — Gelişim Önerileri:</strong> Profiline uygun kaynak türleri, öğrenme stratejileri ve pratik sonraki adımlar. Okul seçimi, sınav hazırlığı ve ders desteği için somut yönlendirme.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Test Sonuçları Nasıl Kullanılır? Okul, Sınav ve Özel Ders Planlaması</h2>
        <ul className="space-y-5 mb-6">
          <Check>
            <strong>Okul ve program seçiminde:</strong> Sözel profili baskın çocuklarda dil ağırlıklı ve sosyal bilimler programları, sayısal-uzamsal profilde fen-matematik yoğun programlar uzun vadede çok daha verimli sonuç verir. Doğru profil-program uyumu, aynı çocuğun ölçülebilir biçimde daha iyi performans göstermesini sağlar.
          </Check>
          <Check>
            <strong>Hedefli özel ders planlamasında:</strong> Rapor hangi alanın geliştirilmesi gerektiğini ve hangisinde potansiyelin zaten yüksek olduğunu gösterir. Zaten güçlü bir alana yatırım yapmanın getirisi azalır; gerçek gelişim alanını doğru yöntemle desteklemek hızlı ve ölçülebilir ilerleme sağlar.
          </Check>
          <Check>
            <strong>Motivasyonu korumada:</strong> &ldquo;Sen matematik yapamassın&rdquo; yerine &ldquo;Bu alanda 78. yüzdeliktesin, hedef 85&rdquo; demek, çocuğun öz güvenini soyut bir baskı yerine somut bir hedefe bağlar.
          </Check>
          <Check>
            <strong>Öğretmenlerle iletişimde:</strong> Veli-öğretmen görüşmesine standart test verileriyle gitmek, öğretmenin de çocuğunuza farklı bir gözle yaklaşmasını sağlar. &ldquo;Uzamsal akıl yürütmede 93. yüzdelik&rdquo; bilgisi, soyut bir &ldquo;zeki ama tembel&rdquo; değerlendirmesinin önüne geçer.
          </Check>
          <Check>
            <strong>Uzun vadeli akademik planlamada:</strong> 6. sınıfta alınan profil, LGS&apos;ye iki yıl kala hangi alana ne kadar yatırım yapılacağını belirler. Reaktif değil — notlar düşünce özel ders, notlar çıkınca dur — proaktif bir strateji kurarsınız.
          </Check>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Çocuğunuzun güçlü ve zayıf yönlerini bulmak için bir uzmana ya da pahalı bir teste ihtiyacınız yok. bir saat içinde, ücretsiz, bilimsel temelli ve uluslararası normlarla kıyaslanmış bir rapor sizi çok daha bilinçli kararlar almaya hazırlar. Güçlü alanı besleyin, gelişime açık alanı hedefli destekleyin ve her adımı veriye dayandırın.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/cocugunuzun-akademik-seviyesi-nasil-olculur', tag: 'Rehber', title: 'Çocuğunuzun Akademik Seviyesi Nasıl Ölçülür?' },
            { href: '/tr/blog/cocugunuzun-guclu-zayif-yonleri-liseye-hazirlik', tag: 'Rehber', title: 'Güçlü ve Zayıf Yönler: Lise Hazırlık Rehberi' },
            { href: '/tr/blog/cocugunuzun-gizli-guclerini-kesfetmek-yeni-nesil-veli-rehberi', tag: 'Rehber', title: 'Gizli Güçleri Keşfedin: Yeni Nesil Veli Rehberi' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'smart-child-bad-grades': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Çocuğunuzun zeki olduğunu biliyorsunuz. Bunu akşam yemeğinde bir problemi nasıl çözdüğünden, yetişkinleri şaşırtan sorular sormasından, yeni fikirleri yaşıtlarından çok daha hızlı kavramasından anlıyorsunuz. Ama karne her seferinde farklı bir şey söylüyor — ve her veli toplantısı aynı cümleyle bitiyor: &ldquo;daha fazla çalışabilir.&rdquo;
      </p>
      <p className="text-gray-700 leading-relaxed">
        Görünür yetenek ile kaydedilen notlar arasındaki bu kopukluk, eğitimde en yaygın ve en az anlaşılan durumlardan biridir. Bir şeyleri hayal ettiğinizin işareti değildir. Bilimsel bir açıklaması vardır — ve bunu anlamak, yararlı bir şey yapmanın ilk adımıdır.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Zeki Çocuklar Neden Kötü Not Alır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Zeki çocuklar, bilişsel profilleri ile okulun performansı ölçme biçimi arasında uyumsuzluk olduğunda kötü not alır. Okul notları ağırlıklı olarak kristalize zekayı ölçer — ezberlenmiş ve yeniden üretilmiş bilgiyi — oysa pek çok parlak çocuk olağanüstü akıcı zekaya sahiptir: standart testlerin nadiren yakaladığı mantık yürütme, örüntü bulma ve yeni problemleri çözme yeteneği.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Müfredat uyumsuzluğu:</strong> Uzamsal ve mantıksal düşünenler, sözel hatırlama ödüllendiren metin ağırlıklı sınavlarda sıklıkla cezalandırılır. 3D bir nesneyi zihinsel olarak döndürebilen veya saniyeler içinde bir örüntü bulmacasını çözebilen bir çocuk, uzun yazılı argüman gerektiren bir essay sorusunda puan kaybedebilir — anlayamadığı için değil, çıktı formatı bilişsel yapısına uymadığı için.
          </Bullet>
          <Bullet>
            <strong>Çalışma belleği yükü:</strong> Bir çocuk çok adımlı bir problemin her adımını mükemmel şekilde anlayabilir ama çalışma belleği tüm ara adımları aynı anda tutamazsa yine de puan kaybedebilir. Bu tembellik veya dikkatsizlik değil — dışarıdan görünmez olan ve rutin olarak yetersiz çabaya atfedilen spesifik bir bilişsel darboğazdır.
          </Bullet>
          <Bullet>
            <strong>Sıkılma ve ilgisizlik:</strong> Yetersiz uyarıcı ortamlara yerleştirilen üstün zekalı çocuklar genellikle ilgisiz hale gelir — dramatik biçimde değil, sessizce. Zorlayıcı bulmadıkları çalışmalara tam çaba harcamayı bırakırlar ve ortaya çıkan notlar gerçek yetenekleriyle hiçbir ilişki taşımaz.
          </Bullet>
          <Bullet>
            <strong>Sınav kaygısı:</strong> Yüksek yetenekli çocuklar bazen sınav baskısına karşı daha az değil daha fazla savunmasız olabilir. Daha güçlü metabilişsel farkındalıkları onları risklerin keskin biçimde farkında kılar. Kaygı sınav sırasında çalışma belleğini bozduğunda — sınav kaygısının altında yatan nörolojik mekanizma budur — sonuç bilgiyle hiçbir ilgisi olmayan bir performans tavanıdır. Güçlü yönlere dayalı bir yaklaşım için{' '}
            <Link href="/tr/blog/cocuklarda-sinav-kaygisi-guclu-yonler" className="text-indigo-600 hover:underline">çocuklarda sınav kaygısı rehberimize</Link>{' '}
            bakın.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Akıcı ve Kristalize Zekâ: Temel Ayrım</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Cattell-Horn-Carroll (CHC) modeli — bilişsel bilimdeki en ampirik güçlü çerçeve — iki temel farklı zekâ türünü birbirinden ayırır. <strong>Kristalize zekâ (Gc)</strong>, birikmiş bilgidir: kelime dağarcığı, olgular, prosedürler — okulda öğrendiğiniz ve sınavlarda yeniden ürettiğiniz içerik. <strong>Akıcı zekâ (Gf)</strong>, muhakeme yeteneğidir: örüntüleri belirleme, mantıksal zincirler kurma ve daha önce hiç karşılaşmadığınız problemleri çözme kapasitesi.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okul sınavları, tasarım gereği, neredeyse yalnızca Gc&apos;yi test eder. Bir çocuğun Gf&apos;si — ham muhakeme motoru — not sistemine büyük ölçüde görünmezdir. OECD PISA verileri, gelişmiş ülkelerdeki öğrencilerin yüzde 15-20&apos;sinde okul performansı ile ölçülen bilişsel yetenek arasında önemli bir uçurum olduğunu göstermektedir. Daha spesifik olarak, akıcı muhakemede üst çeyrekte yer alan ama okul notlarının alt yarısında olan öğrenciler tüm öğrencilerin yüzde 12-18&apos;ini oluşturur.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Gerçek Akademik Tavanı Öngören 4 Bilişsel Alan</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dört alanlı bilişsel değerlendirme, okul notlarının tek bir nota indirgediği yetenek bileşenlerini ayırır. Her alan, akademik ve mesleki performansın farklı bir boyutunu öngörür:
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Sözel Muhakeme:</strong> Dil kavrayışı, analogiler ve çıkarım — anlam çıkarma, argüman kurma ve karmaşık metinlerde gezinme kapasitesi. İnsani bilimler, diller, hukuk ve uzun yazılı veya sözlü iletişim gerektiren her alanda performansı öngörür.
          </Bullet>
          <Bullet>
            <strong>Sayısal Muhakeme:</strong> Örüntü tanıma, matematiksel mantık ve nicel problem çözme — müfredat bilgisinden bağımsız. Güçlü sayısal muhakemesi olan bir çocuk, ilkelere dayanarak çalıştığı için belirli tekniği öğretilmemiş olsa bile yeni bir matematik probleminden yolunu bulur. Sınav notlarının gösterdiğinin ötesinde STEM performansını öngörür.
          </Bullet>
          <Bullet>
            <strong>Görsel-Uzamsal Muhakeme:</strong> Şekil analizi, üç boyutlu ilişkiler ve zihinsel döndürme — tartışmasız okul sisteminde en az tanımlanan alan. Güçlü görsel-uzamsal muhakeme, mühendislik, mimarlık, tasarım, cerrahi ve pek çok teknoloji rolündeki performansı öngörür. İstisnai uzamsal profile sahip bir çocuk okulda mütevazı performans gösterebilir ama en güçlü yeteneğinin gerçek dünya uygulamasında gerçekten olağanüstü olabilir.
          </Bullet>
          <Bullet>
            <strong>İşlem Hızı ve Çalışma Belleği:</strong> Bir görev sırasında bilginin ne kadar hızlı ve doğru işlenip tutulduğu. Düşük çalışma belleği, başarısız çocuklardaki en yaygın teşhis edilmemiş bilişsel profildir. Anlama ile çıktı arasında bir boşluk yaratır — çocuk kavramı kavrar ama sınav koşullarında bunu göstermek için gereken diziyi sürdüremez.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuz Düşük Performans Gösteriyorsa Ne Yapmalısınız?</h2>
        <ul className="space-y-5 mb-6">
          <Check>
            <strong>Önce bilişsel bir temel alın:</strong> Özel ders ayarlamadan önce, okul değiştirmeden önce, herhangi bir müdahaleden önce — hangi alanda boşluk olduğunu anlayın. Gerçek sorun çalışma belleğiyken sayısal muhakeme için özel ders almak pahalı ve etkisizdir. Bir saatten kısa süren adaptif değerlendirme, varsayım yerine kanıta dayalı hareket etmeniz için ihtiyacınız olan alan profilini üretir.
          </Check>
          <Check>
            <strong>Verileri öğretmenle paylaşın:</strong> &ldquo;Uzamsal muhakemede 93. yüzdelik&rdquo; ifadesi, &ldquo;zeki görünüyor ama dikkatini toplamıyor&rdquo; ifadesinden tamamen farklı bir konuşmadır. Bilişsel rapor öğretmenlere eyleme geçirilebilir bilgi verir — görevleri nasıl iskele ettiklerini, çocuğu nasıl yerleştirdiklerini, hangi uyarlamaları düşündüklerini değiştirir.
          </Check>
          <Check>
            <strong>Desteği alana eşleştirin:</strong> Sayısal zayıflık örüntü tabanlı matematik oyunları ve yapılandırılmış problem çözme pratiğine yanıt verir — işe yaramayan aynı prosedürlerin daha fazla tekrarına değil. Sözel zayıflık uzamsal zayıflıktan farklı yanıt verir. Belirli alana yönelmeyen genel özel ders, eğitim harcamalarının en yaygın boşa gidişidir.
          </Check>
          <Check>
            <strong>Çalışma belleğinin darboğaz olup olmadığını ortadan kaldırın:</strong> &ldquo;Tembel,&rdquo; &ldquo;dikkatsiz&rdquo; veya &ldquo;çalışmıyor&rdquo; olarak tanımlanan pek çok çocuğun çalışma belleği sorunları vardır. İşareti tutarsız performanstır: pratikte bir problem türünü çözebilirler ama sınav koşullarında yapamıyorlar, ya da sınıfta bir kavramı anlıyorlar ama kağıda geçiremiyorlar.
          </Check>
          <Check>
            <strong>Okul ortamının doğru olup olmadığını değerlendirin:</strong> Aşırı sözel ve uzamsal profile sahip bir çocuk — her iki muhakeme alanında da çok yüksek ama kristalize bilgide ortalama — hatırlama yerine muhakemeyi ödüllendiren bir müfredatta sistematik biçimde dezavantajlı olabilir. Bu okulların eleştirisi değil; kitlesel eğitimin yapısal bir özelliğidir.
          </Check>
        </ul>
        <Callout>
          <strong>Bir saatten kısa süren ücretsiz adaptif değerlendirmeyle başlayın</strong> — uluslararası normlara göre kalibre edilmiş dört alanlı bilişsel profil üretir. Herhangi bir hazırlık gerekmez. Rapor, sözel muhakeme, sayısal muhakeme, görsel-uzamsal muhakeme ve işlem hızını bağımsız olarak gösterir — çocuğunuzun nerede durduğunun tam resmini, yalnızca öğretilenlerini değil.
        </Callout>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/cocugunuzun-guclu-yonlerini-ucretsiz-test-ile-kesfet', tag: 'Değerlendirme', title: 'Ücretsiz Akademik Test: Çocuğunuzun Güçlü ve Zayıf Yönlerini Keşfedin' },
            { href: '/tr/blog/cocugunuzun-guclu-zayif-yonleri-liseye-hazirlik', tag: 'Rehber', title: 'Liseye Hazırlık için Güçlü ve Zayıf Yönler' },
            { href: '/tr/blog/cocugunuzun-gizli-guclerini-kesfetmek-yeni-nesil-veli-rehberi', tag: 'Rehber', title: 'Çocuğunuzun Gizli Güçlerini Keşfedin: Veli Rehberi' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'how-to-find-internship-as-student': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Öğrenciyken staj bulmak her geçen yıl daha rekabetçi — ve daha belirleyici bir hale geliyor. İster çalışma dünyasını keşfetmek isteyen 14 yaşında bir lise öğrencisi olun, ister mezuniyetten önce CV&apos;sini doldurmaya çalışan son sınıf üniversite öğrencisi; soru aynı: her iş ilanı deneyim gerektirirken henüz deneyimsiz biri olarak ilk staj yerinizi nasıl bulacaksınız?
      </p>
      <p className="text-gray-700 leading-relaxed">
        Eski cevap — network kurmak, soğuk e-postalar, kariyer fuarları — hâlâ geçerli ama artık tek başına yeterli değil. Staj yerini ilk bulan yeni nesil öğrenciler, görüşmeye somut bir şeyle gelen öğrencilerdir: hiç ofis ortamına girmeden önce oluşturulmuş, doğrulanabilir bir mesleki yetenek profili.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Öğrenciyken Staj Nasıl Bulunur?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Öğrenciyken staj bulmak için ücretsiz adaptif bir değerlendirmeyle güçlü yön alanlarınızı belirleyin, bu sektörlerdeki işverenlerin hedefli bir listesini oluşturun ve onlara boş bir CV yerine somut bir yetenek profiliyle yaklaşın. 47 boylamsal çalışmayı kapsayan OECD araştırması, bunların 40&apos;ında 18 yaşından önce iş deneyimi olan öğrenciler için ölçülebilir biçimde daha iyi kariyer sonuçları kaydetmiştir. Erken başlamak — ve hazırlıklı gelmek — zamanla birikerek büyüyen bir avantaj yaratır.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Deneyim paradoksu:</strong> Staj ilanlarının büyük çoğunluğu önceden iş deneyimi gerektiriyor — ama ilk deneyimi kazanmak için bir ilk staj yeri gerekiyor. Bu kısır döngü, 14–21 yaş arası öğrenciler için bir numaralı engel.
          </Bullet>
          <Bullet>
            <strong>Not filtreleri:</strong> Pek çok işveren akademik notları yetenek göstergesi olarak kullanıyor — oysa notlar belirli bir müfredattaki geçmiş performansı ölçer, aktarılabilir mesleki potansiyeli değil. Seçici olmayan okullardan gelen yüksek yetenekli öğrenciler, bir insan başvurularını okumadan elenebiliyor.
          </Bullet>
          <Bullet>
            <strong>Lise öğrencileri için sınırlı fırsatlar:</strong> Resmi staj programları genellikle üniversite öğrencileri için tasarlanmıştır. Lise öğrencilerinin yapılandırılmış giriş noktaları daha az — ve hangi sektörlerin güçlü yönleriyle örtüştüğü konusunda daha az bilgileri var.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Neden Geleneksel Başvurular Öğrenciler İçin İşe Yaramıyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          47 boylamsal çalışmayı kapsayan OECD araştırması, bunların 40&apos;ında 18 yaşından önce yapılandırılmış iş deneyimi olan katılımcılar için ölçülebilir biçimde daha iyi kariyer sonuçları kaydetmiştir — daha yüksek istihdam oranları, daha hızlı maaş artışı ve 30 yaşında daha güçlü iş tatmini dahil. O pencereyi kaçıran öğrenciler sadece o anki staj imkânını değil, erken deneyimin yarattığı birikerek büyüyen avantajı da kaçırıyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Buna karşın standart başvuru süreci, en çok fayda görecek öğrencilere karşı inşa edilmiştir. İşte nedenleri:
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>CV tarama sistemi öğrenciler için tasarlanmamış.</strong> Başvuru takip sistemleri iki ila beş yıl deneyimi olan adaylar için kalibre edilmiştir. İş geçmişi bölümü boş olan bir öğrenci, gerçek yeteneğinden bağımsız olarak otomatik olarak elenebilir.
          </Bullet>
          <Bullet>
            <strong>Rekabet oranları engelleyici düzeyde.</strong> Büyük şirketlerin staj programları her yer için 50 ila 300 başvuru alabilir. Geçmişi olmayan bir öğrenci için sadece kimlik bilgileriyle rekabet etmek kazanılması güç bir stratejidir.
          </Bullet>
          <Bullet>
            <strong>Sektör belirsizliği hareketi engelliyor.</strong> Öğrencilerin başvuruyu ertelemesinin en yaygın nedeni hangi sektörü hedefleyeceklerini bilmemeleridir. Güçlü yönlerinin nerede yattığına dair veri olmadan her başvuru bir tahmin gibi hissettiriyor — tahmin etmek ise çabayı boşa harcatır ve güveni aşındırır.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Staj Hazırlık Değerlendirmesi Neyi Ölçüyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry staj hazırlık değerlendirmesi, NWEA MAP ve dijital SAT&apos;ın arkasındaki metodolojinin aynısı olan Bilgisayar Uyarlamalı Test (CAT) ve Madde Tepki Teorisi&apos;ni (IRT) kullanmaktadır. Her soru önceki cevabınıza göre gerçek zamanlı olarak seçilir; bu sayede sistem sabit bir zorluk eğrisi yerine gerçek yetenek düzeyinize kalibre olur. Sonuç, geleneksel bir testten daha hızlı, daha doğru ve şansa daha az açık bir ölçümdür.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çıktı, başvurularınıza ekleyebileceğiniz, LinkedIn&apos;de paylaşabileceğiniz ve güçlü yönlerinizle örtüşen işverenleri hedeflemek için kullanabileceğiniz bir sektör uyum yetenek raporu — dört mesleki alanda yüzdelik dilim bazlı bir profildir.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Teknoloji —</strong> Problem çözme, hesaplamalı düşünme ve dijital araç akıcılığı. Yazılım geliştirme, BT desteği, ürün yönetimi ve mühendislik ortamlarındaki rollere uyumu öngörür.
          </Bullet>
          <Bullet>
            <strong>Veri Analitiği —</strong> Örüntü tanıma, veri yorumlama ve nicel muhakeme. Araştırma, finans, operasyon ve veri yoğun ticari işlevlerdeki rollere uyumu öngörür.
          </Bullet>
          <Bullet>
            <strong>İş Yönetimi —</strong> Ticari farkındalık, iletişim ve organizasyonel düşünme. Yönetim danışmanlığı, operasyon, proje koordinasyonu ve müşteriyle yüz yüze çalışılan rollere uyumu öngörür.
          </Bullet>
          <Bullet>
            <strong>Dijital Pazarlama —</strong> İçerik stratejisi, kitle analizi ve yaratıcı muhakeme. Pazarlama, iletişim, sosyal medya ve marka yönetimi rollerine uyumu öngörür.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Raporunuzu Nasıl Kullanabilirsiniz?</h2>
        <ul className="space-y-5 mb-6">
          <Check>
            <strong>CV&apos;nize ekleyin:</strong> Raporu PDF olarak indirin ve her başvuru e-postasına destekleyici belge olarak ekleyin. En yüksek alan puanınızı ön yazınızda belirtin — &ldquo;Veri Analitiği&apos;nde üst çeyrek yetenek (Eduentry Değerlendirmesi, 2026)&rdquo; boş bir CV&apos;nin yapamayacağı somut bir iddia.
          </Check>
          <Check>
            <strong>LinkedIn&apos;de paylaşın:</strong> Raporu &ldquo;Lisanslar &amp; Sertifikalar&rdquo; bölümüne ekleyin. Alan puanlarınızı dahil edin, Eduentry&apos;yi düzenleyen kuruluş olarak listeleyin ve değerlendirme sayfasına bağlantı verin. Belirli yetenekler için anahtar kelime arayan işe alım uzmanları sizi bulur.
          </Check>
          <Check>
            <strong>Başvurularınızı hedefleyin:</strong> En yüksek puanı aldığınız sektör, doğal yeteneğinizin en güçlü olduğu yeri — ve dolayısıyla ilk başvurunuzun nereye gitmesi gerektiğini — söyler. Tahmin etmeyi bırakın; verinin çabanızı değerinizi en çok görecek işverenlere yönlendirmesine izin verin.
          </Check>
          <Check>
            <strong>Mülakata hazırlanın:</strong> Raporunuzu mülakat hazırlık materyali olarak kullanın. En yüksek puanı aldığınız sektörü belirleyin, bu yeteneği okul dışında nasıl uyguladığınıza dair iki örnek hazırlayın ve başvurduğunuz rolle ilişkilendirin. Öğrencilere yönelik staj mülakatlarının büyük çoğunluğu teknik derinlikten çok tutum, merak ve öz farkındalığa odaklanır — raporunuz üçünü birden gösterir.
          </Check>
        </ul>
        <Callout>
          <strong>Ücretsiz staj hazırlık değerlendirmenizi başlatın →</strong> 20 dakika sürer. Kayıt gerekmez. Teknoloji, Veri Analitiği, İş Yönetimi ve Dijital Pazarlama alanlarında sektör uyum yetenek profilinizi alın — ve her başvuruya sunacak somut bir şeyle gelin.
        </Callout>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/oecd-ergen-is-deneyimi-kariyer-sonuclari', tag: 'Araştırma', title: 'OECD Araştırması: Erken Yaşta İş Deneyiminin Kariyer Üzerindeki Gücü' },
            { href: '/tr/blog/yapay-zekanin-alamayacagi-65-meslek', tag: 'Rehber', title: 'Yapay Zekanın Alamayacağı 65 Meslek' },
            { href: '/tr/blog/oecd-ergen-yari-zamanli-calisma-faydalari', tag: 'Rehber', title: 'Gençler İçin Yarı Zamanlı İş: OECD Destekli Faydalar' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'summer-activities-ambitious-children': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Haziran gelir ve her hırslı ebeveynin yüzleştiği soru: yazı nasıl verimli tutarsınız ama aynı zamanda bir işkenceye dönüştürmezsiniz? Araştırmalar açık — yapılandırılmamış yazlar başarı uçurumunu derinleştirir. Ama yanlış yapılandırılmış bir yaz (sonsuz özel dersler) içsel motivasyonu yok eder. Cevap ikisinin ortasında bir yerde: amaca yönelik, çeşitli ve çocuğun gerçek güçlü yönlerine uygun.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bunu doğru yapan ebeveynlerin ortak bir özelliği var: varsayımlarla değil, verilerle başlıyorlar. Tek bir program rezerve etmeden önce çocuklarının en güçlü alanının sözel, sayısal mı yoksa uzamsal mı olduğunu biliyorlar. Bu bilgi her şeyi belirliyor — hangi aktivitelerin çocuğu gerçekten zorlayacağını, hangilerinin üniversitelerin tanıyacağı kimlik bilgileri inşa edeceğini ve hangilerinin sadece zamanı dolduracağını.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bir Yaz Aktivitesini Gerçekten Değerli Kılan Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Akademik açıdan hırslı bir çocuk için gerçekten değerli bir yaz aktivitesi üç şeyden birini inşa eder: dersler arasında aktarılan bilişsel bir beceri (akıl yürütme, problem çözme, çalışma belleği), gelecekteki okullara veya işverenlere yeteneği işaret eden doğrulanabilir bir kimlik bilgisi ya da çocuğun gerçekten merak ettiği bir alanda alan bilgisi. En iyi aktiviteler üçünü birden yapar.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Beceri geliştirme:</strong> yalnızca bilgi birikimi değil, akıl yürütmeyi geliştiren aktiviteler. Tarih gerçeklerini ezberleyen bir çocuk, tarihsel nedensellik hakkında bir argüman kuran ve savunan çocukla aynı bilişsel kapasiteyi geliştirmiyor.
          </Bullet>
          <Bullet>
            <strong>Kimlik bilgisi oluşturma:</strong> çocuğun resmi bir geçmişi olmadan kabul ekiplerine ve işverenlere yeteneği ileten doğrulanabilir çıktılar (değerlendirme raporları, staj referansları, yarışma dereceleri).
          </Bullet>
          <Bullet>
            <strong>Keşif:</strong> bir okul rotasına bağlanmadan önce gerçek dünya sektörlerine maruz kalma. Bir teknoloji şirketinde iki hafta geçirmiş bir çocuğun STEM dersleriyle ilişkisi, bunları yalnızca sınıfta gören çocuktan temelden farklıdır.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Kademe: En Yüksek Akademik Yatırım Getirisine Sahip Aktiviteler</h2>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Staj veya iş deneyimi (14 yaş ve üstü):</strong> 47 boylamsal çalışmayı kapsayan OECD araştırması, 16 yaşına kadar yapılandırılmış iş deneyimi olan öğrencilerin yetişkinlikte yüzde 5–10 daha fazla kazandığını ve ölçülebilir biçimde daha iyi istihdam sonuçlarına sahip olduğunu göstermektedir. Yaz için daha da önemlisi: okul öğretemeyeceği yürütme işlevi, belirsizlik toleransı ve profesyonel iletişim becerilerini geliştirir. <Link href="/tr/blog/ogrenciyken-staj-bulmanin-yeni-nesil-yolu" className="text-indigo-600 hover:underline">Eduentry&apos;nin staj hazırlık değerlendirmesi</Link> bir staja bağlanmadan önce hangi sektörün çocuğunuzun bilişsel profiline uyduğunu belirler.
          </Bullet>
          <Bullet>
            <strong>Bilişsel temel değerlendirmesi:</strong> Yaz dershanelerine yatırım yapmadan önce alan düzeyinde bir profil edinin. Bir saatten kısa, ücretsiz, uluslararası kıyaslamalı sözel/sayısal/uzamsal yüzdelik puanlar üretir. Hangi alanda boşluk olduğunu ve hangisinin zaten güçlü olduğunu tam olarak belirler — böylece yaz desteği hedefli olur, dağınık değil.
          </Bullet>
          <Bullet>
            <strong>Matematik/mantık zenginleştirmesi (sayısal alan için):</strong> AMC 8/10 hazırlığı, Singapur matematik çalışma kitapları veya rekabetçi matematik kulüpleri. Tekrarlayan müfredat çalışmasından ayırt edin — amaç örüntü tabanlı akıl yürütme geliştirme, ezberleme değil.
          </Bullet>
          <Bullet>
            <strong>Tartışma veya Model BM (sözel alan için):</strong> Standart sınıflarda yeterince zorlanmayan yüksek sözel akıl yürütmeli çocuklar burada gelişir. Yapılandırılmış tartışma, makale yazmaya, üniversite mülakatlarına ve ikna edici iletişime doğrudan aktarılan meta-bilişsel becerileri geliştirir.
          </Bullet>
          <Bullet>
            <strong>STEM projesi veya kodlama (uzamsal/nicel alan için):</strong> Lego Mindstorms, Arduino, MIT Scratch (küçükler için), Python veya Swift (14+). Kilit nokta: proje tabanlı, tutorial tabanlı değil. Henüz çalışmayan bir şey inşa etmek ve hata ayıklamak bilişsel egzersizdir.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Kademe: Değerli Ama Sık Aşırı Satılan Aktiviteler</h2>
        <ul className="space-y-5 mb-6">
          <Check>
            <strong>Yurt dışı dil kursları:</strong> kristalleşmiş zeka ve kültürel özgüven için değerli, ancak üst düzey öğrencileri ayıran akışkan akıl yürütme becerilerini nadiren geliştirirler. 1. Kademeden bir şeyle birleştirilirse en iyisidir.
          </Check>
          <Check>
            <strong>Akademik yaz okulları (Oxford, Cambridge, ABD programları):</strong> ilham ve ağ oluşturma için mükemmel, ancak pahalı ve bilişsel fayda çoğunlukla motivasyoneldir. Bilişsel taban veya gerçek iş deneyiminin yerini tutmaz. İstisna: gerçek akademik titizliği olan, akran ortamının anlamlı bir meydan okuma sağladığı son derece seçici programlar.
          </Check>
          <Check>
            <strong>Online kurslar (Coursera, Khan Academy, edX):</strong> belirli müfredat boşluklarını doldurmak için mükemmel, akıl yürütme becerilerini geliştirmek için zayıf. Genel bir &ldquo;verimli yaz&rdquo; planı olarak değil, değerlendirmeyle belirlenen belirli bir zayıf alanı ele almak için kullanın.
          </Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Mükemmel Yazı Nasıl Planlarsınız: 3 Adımlı Çerçeve</h2>
        <ul className="space-y-5 mb-6">
          <Check>
            <strong>Adım 1 — Çocuğunuzun profilini öğrenin:</strong> Yaz başlamadan ücretsiz bilişsel değerlendirmeyi yapın. Sözel/sayısal/uzamsal yüzdeliklerini bilmek, hangi aktivitelerin onları gerçekten zorlayacağını ve hangilerinin sadece zamanı dolduracağını söyler.
          </Check>
          <Check>
            <strong>Adım 2 — Üç sütunu dengeleyin:</strong> bir kimlik bilgisi oluşturma aktivitesi (14 yaş üstü için değerlendirme + staj, küçükler için yarışma katılımı), güçlü alana uygun bir beceri geliştirme aktivitesi ve basınç içermeyen gerçekten keyifli bir keşif hedefleyin. Üçüncü sütun isteğe bağlı değil — yazı tamamen baskılı hisseden çocuklar Eylül&apos;e enerji dolu değil tükenmiş girer.
          </Check>
          <Check>
            <strong>Adım 3 — Erken rezervasyon yapın:</strong> staj yerleri, yaz okulu yerleri ve rekabetçi programlar hızla dolur. Çocuğunuzun değerlendirme raporunu hazır bulundurun — başvuruları önemli ölçüde güçlendirir.
          </Check>
        </ul>
        <Callout>
          Bir saatten kısa süren ücretsiz değerlendirmeyle başlayın — herhangi bir şey rezerve etmeden önce bu yaz hangi alanı geliştireceğinizi öğrenin.
        </Callout>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/ogrenciyken-staj-bulmanin-yeni-nesil-yolu', tag: 'Rehber', title: 'Öğrenciyken Staj Bulmanın Yeni Nesil Yolu' },
            { href: '/tr/blog/oecd-ergen-is-deneyimi-kariyer-sonuclari', tag: 'Araştırma', title: 'OECD Araştırması: Erken Yaşta İş Deneyiminin Kariyer Gücü' },
            { href: '/tr/blog/cocugunuzun-guclu-yonlerini-ucretsiz-test-ile-kesfet', tag: 'Değerlendirme', title: 'Ücretsiz Akademik Test: Güçlü ve Zayıf Yönleri Keşfet' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'global-academic-benchmarks-report-2026': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Öğrenci yerleştirme başarısını öngörmek ve takip etmek, sınır ötesi veri metriklerini anlamayı gerektirir. Bölgesel ve uluslararası eğitim kurulları adaptif dijital test modellerini entegre ettikçe standart kesim beklentileri önemli ölçüde değişmektedir. Bu rapor, 2026 akademik dönemine ait küresel performans parametrelerini, standartlaştırılmış test trendlerini ve ilk, orta ve üniversite öncesi sistemlerdeki kilometre taşı hedeflerini ayrıntılı olarak ele almaktadır.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Uluslararası okul geçişlerinde veya seçici kabul süreçlerinde yol alan aileler için bu rapordaki rakamlar, okulların ve kabul ekiplerinin gerçekte kullandığı kıyaslamaları sunmaktadır. Ham yüzdeler ve ulusal notlar giderek yetersiz bir bağlam haline gelmektedir. Yükselen standart, demografik ve yaşa göre eşleştirilmiş bir kohorttaki standartlaştırılmış yüzdelik sıralamadır.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">2026 Küresel Performans Kıyaslamaları</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>2026 küresel akademik kıyaslama eşikleri şöyledir: İngiltere gramer okulu girişi için SAS 115+ (84. yüzdelik); OECD PISA ortalaması 472–476, Singapur 575 ile lider; rekabetçi Dijital SAT puanı 1480+; elit üniversiteler için IB Diploma 45 üzerinden 40+ puan.</strong> Bu eşikler, okulların ve kabul komisyonlarının seçici başvuruları değerlendirirken kullandığı ölçütlerdir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Öğrenci gelişimini doğru değerlendirmek için eğitim danışmanları, ham puanları standartlaştırılmış metriklere dönüştürür. Aşağıdaki kıyaslama değerleri, her sistemde rekabetçi başvuranları genel nüfustan ayıran performans eşiklerini temsil etmektedir.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>11+ Sözel Akıl Yürütme Trendi (2026):</strong> Rekabetçi İngiltere ve uluslararası gramer okulu yollarında, temel Standartlaştırılmış Yaş Puanı (SAS) 100&#39;de sabitlenmiştir. En üst düzey seçici yerleştirme genellikle 115–121 arasında bir SAS eşiği gerektirmektedir. Londra&#39;nın en fazla başvuru alan okulları (QE Boys ve Henrietta Barnett) için rekabetçi puanlar 127–132 arasında seyretmektedir.
          </Bullet>
          <Bullet>
            <strong>Küresel Matematik Yetkinliği (PISA/TIMSS 2026):</strong> Singapur, Hong Kong ve Estonya gibi lider ülkeler 540–575 matematik ölçeği puanı alırken OECD medyanı 472&#39;dir. İngiltere ortalaması yaklaşık 495–510&#39;dur. Uluslararası okullara veya burs programlarına hedefleyen öğrencilerin ulusal kohortlarına göre 90. yüzdeliğin üzerinde olması beklenmektedir.
          </Bullet>
          <Bullet>
            <strong>Üniversite Öncesi Geçiş (Dijital SAT):</strong> ABD üniversite giriş çerçevelerinin dijitalleşmesinin ardından, küresel başvuranların en iyi yüzde 10&#39;u için medyan puan 1480+&#39;a yerleşmiştir. Çok Aşamalı Test&#39;e (MST) geçiş, birinci modüldeki doğruluk oranının önemini artırmıştır.
          </Bullet>
          <Bullet>
            <strong>IB Diploma Programı (2026 kohortu):</strong> Dünya genelinde ortalama IB puanı 45 üzerinden yaklaşık 29–30&#39;da kalmaktadır. İngiltere (Oxford, Imperial, UCL) veya uluslararası elit üniversiteleri hedefleyen öğrenciler, belirli İleri Düzey ders gereksinimleriyle birlikte 40+ puana ihtiyaç duymaktadır.
          </Bullet>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Temel çıkarım:</strong> Ham puanlar, bir planlama metriği olarak giderek geçerliliğini yitirmektedir. Eğitim kurumları artık yaş ve demografik kohortlara göre ayarlanmış yüzdelik sıralamalara öncelik vermektedir. Seçici okul girişi veya uluslararası geçişler için bir öğrencinin hedef müfredatına özgü kohortunda 85. yüzdeliğin üzerinde performans göstermesi gerekmektedir. 75. yüzdeliğin altında, bu farkı kapatmak genellikle 12–18 ay odaklı çalışma gerektirir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Küresel Kabul Çerçeveleri ve Standart Kıyaslamalar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Farklı eğitim kademeleri tamamen farklı değerlendirme ekosistemlerine dayanmaktadır. İngiltere&#39;den ABD&#39;ye veya Güneydoğu Asya&#39;dan Avrupa&#39;ya geçen bir aile, standart dönüşüm olmadan bir notu veya yüzdeyi doğrudan çeviremez. Aşağıdaki tablo, ilk, orta ve üniversite öncesi kontrol noktalarındaki temel uluslararası kıyaslamaları özetlemektedir.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Değerlendirme Kademesi</th>
                <th className="text-left p-4 font-semibold text-gray-700">Temel Metrik</th>
                <th className="text-left p-4 font-semibold text-gray-700">2026 Rekabetçi Taban</th>
                <th className="text-left p-4 font-semibold text-gray-700">Değerlendirme Motoru</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['İlköğretim Kabulü (11+ Yaş)', 'Standartlaştırılmış Yaş Puanı (SAS)', '115–121+', 'GL Assessment / CEM / ISEB'],
                ['Orta Kademe Taban (14–15 Yaş)', 'Ölçek Puanları / Yeterlilik Bantları', 'Seviye 4+ (PISA Taban)', 'OECD / Ulusal Değerlendirme'],
                ['ABD Üniversite Yolu', 'Dijital Ölçek Puanı (400–1600)', '1450+ (Ivy Ortalama: 1540+)', 'College Board (Dijital SAT)'],
                ['İngiltere/Milletler Topluluğu Üniversite Yolu', 'Not Sınırları (A*–U / 9–1)', '3× A-Level A*/A', 'UCAS / Pearson / Cambridge'],
                ['IB Diploma', 'Puan (1–45)', '40+ puan', 'IB Örgütü (Cenevre)'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  {row.map((cell, i) => (
                    <td key={i} className={`p-4 ${i === 0 ? 'font-semibold text-gray-900' : 'text-gray-600'}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yapay Zeka Destekli Değerlendirme Devrimi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          2023&#39;ten bu yana eğitim değerlendirmesindeki en önemli yapısal değişim, adaptif test platformlarına yapay zeka tarafından oluşturulan soru bankalarının entegrasyonu olmuştur. Geleneksel standartlaştırılmış testler tamamen ampirik olarak kalibre edilmiş madde bankalarına dayanıyordu. YZ tarafından oluşturulan sorular artık geleneksel maddelerin psikometrik özelliklerini çok daha düşük maliyet ve sürede taklit edebilmektedir.
        </p>
        <Callout color="amber">
          <strong className="text-amber-800">Eduentry kullanan aileler için:</strong> Standartlaştırılmış puanı tanısal bir kıyaslama olarak değerlendirin — güçlü yönleri, eksiklikleri ve yaklaşık yüzdelik konumu belirlemede doğrudur. Resmi yerleştirme kararları veya 11+ kabulü için, eğitimli bir uzman tarafından yönetilen proctored değerlendirme altın standarttır.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Uluslararası Akademik Hazırlık Yol Haritası</h2>
        <div className="space-y-4">
          {[
            { step: '1', title: 'Tanısal Kıyaslama', when: '18–24 Ay Önce', detail: 'Tüm temel konuları kapsayan tam bir tanısal değerlendirme yapın. Herhangi bir hazırlık materyali satın almadan önce mevcut standart puanları ve yüzdelik konumları belirleyin.' },
            { step: '2', title: 'Müfredat Açığı Haritalaması', when: '12–18 Ay Önce', detail: 'Çocuğunuzun tanısal profilini hedef müfredat standardıyla karşılaştırın. Hangi konuların yolda, hangilerinin önde, hangilerinin açık verdiğini belirleyin. Hazırlık süresini güçlü yönlere değil, açıklara orantılı olarak tahsis edin.' },
            { step: '3', title: 'Adaptif Test Alışkanlığı', when: '6–12 Ay Önce', detail: 'Dijital, zamanlı adaptif pratik yapın. Yalnızca kağıt kitaplarıyla pratik yapan çocuklar genellikle bilgisayar tabanlı adaptif testlerde yeteneklerinden değil, formata yabancılıktan kaynaklanan sorunlar yaşar.' },
            { step: '4', title: 'Hız ve Doğruluk Çalışmaları', when: '3–6 Ay Önce', detail: 'GL Assessment 11+ için soru başına yaklaşık 60 saniye, Dijital SAT için yaklaşık 75 saniye hedefleyin. Gerçek koşullarda zaman bilincini erken geliştirmek kritiktir.' },
            { step: '5', title: 'Hedef Puan Kalibrasyonu', when: 'Son Ay', detail: 'Tüm deneme sonuçlarını ham yüzdelerle değil yüzdelik bantlarıyla analiz edin. Doğrulanmış 85–95. yüzdelik performansına dayalı nihai okul seçimi stratejisini kalibre edin.' },
          ].map(({ step, title, when, detail }) => (
            <div key={step} className="flex gap-4 p-5 rounded-xl border border-gray-100">
              <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-600 font-bold flex items-center justify-center flex-shrink-0">{step}</div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-gray-900">{title}</span>
                  <span className="text-xs font-medium text-indigo-600 bg-indigo-50 rounded-full px-2.5 py-0.5">{when}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Referanslar</h2>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>OECD — PISA 2022 Matematik, Okuma ve Fen Bilimlerinde Uluslararası Sonuçlar.</li>
          <li>IEA — TIMSS 2023 Matematik ve Fen Bilimlerinde Uluslararası Sonuçlar.</li>
          <li>College Board — Dijital SAT Performans Metrikleri ve Kohort Ölçekleme Raporu 2025–2026.</li>
          <li>GL Assessment — Standartlaştırılmış Yaş Puanı Hesaplama Teknik Kılavuzu (2025 baskısı).</li>
          <li>IB Örgütü — Yıllık İstatistik Bülteni 2025, Diploma Programı aday performans verileri.</li>
        </ul>
      </section>
    </>
  ),

  'what-is-a-standardised-score': (
    <>
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Standartlaştırılmış Puan Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Standartlaştırılmış puan, bir çocuğun performansını doğru cevap yüzdesi olarak değil, aynı yaştaki büyük bir referans grubuna göre gösteren bir sayıdır. 11+, CAT4, CogAT ve NWEA MAP dahil çoğu eğitimsel değerlendirme — sonuçları 100 ortalama ve 15 standart sapmalı bir ölçekte raporlar; böylece 115 puanı her zaman aynı anlama gelir, hangi test alınmış ya da ne kadar zor olmuş olursa olsun.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuz yakın zamanda bir eğitimsel değerlendirme aldıysa — bir 11+ denemesi, okulda CAT4 testi veya çevrimiçi tanısal değerlendirme — ham yüzdeyle birlikte büyük olasılıkla standartlaştırılmış bir puanla karşılaştınız. Çoğu ebeveyn standartlaştırılmış puanı görmezden gelir ve yüzdeye odaklanır. Bu yanlış bir içgüdüdür.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ham Puanların Sorunu</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ham bir puan — diyelim ki 60 üzerinden 43 — size bir şey söyler: çocuğunuz bu özel testte o gün soruların %72&apos;sini doğru yanıtladı. Testin kolay mı zor mu olduğunu söylemez. Aynı yaşta diğer çocukların nasıl performans gösterdiğini söylemez. %72&apos;nin o yaştaki bir çocuk için güçlü mü yoksa zayıf mı bir performans olduğunu söylemez.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Standartlaştırılmış puan, ham puanı yaşı, test güçlüğünü ve referans popülasyonunun performansını hesaba katan bir sayıya dönüştürür. Her ikisi de 60 sorudan 43&apos;ünü doğru yanıtlayan iki çocuk, biri diğerinden 18 ay büyükse ya da farklı güçlükte testler aldıysa çok farklı standartlaştırılmış puanlar alabilir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Standartlaştırılmış Ölçek</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Neredeyse tüm İngiltere standartlaştırılmış değerlendirmeleri — GL Assessment&apos;ın 11+&apos;ı, CAT4, NFER ve Eduentry dahil — aynı ölçeği kullanır: 100 ortalama ve 15 standart sapma. Bu ölçek Wechsler IQ testleri, Stanford-Binet ve çoğu profesyonel psikometrik değerlendirme tarafından da kullanılır.
        </p>
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-indigo-50 rounded-xl p-5 text-center">
            <div className="text-3xl font-bold text-indigo-700 mb-1">100</div>
            <div className="text-sm text-indigo-600 font-medium">Ortalama</div>
            <div className="text-xs text-gray-500 mt-1">50. yüzdelik</div>
          </div>
          <div className="bg-indigo-50 rounded-xl p-5 text-center">
            <div className="text-3xl font-bold text-indigo-700 mb-1">15</div>
            <div className="text-sm text-indigo-600 font-medium">Standart sapma</div>
            <div className="text-xs text-gray-500 mt-1">yayılma birimi</div>
          </div>
          <div className="bg-indigo-50 rounded-xl p-5 text-center">
            <div className="text-3xl font-bold text-indigo-700 mb-1">%68</div>
            <div className="text-sm text-indigo-600 font-medium">85–115 arası puan</div>
            <div className="text-xs text-gray-500 mt-1">bir SD içinde</div>
          </div>
        </div>
        <div className="rounded-xl border border-gray-100 overflow-hidden mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Puan aralığı</th>
                <th className="text-left p-4 font-semibold text-gray-700">Sınıflandırma</th>
                <th className="text-left p-4 font-semibold text-gray-700">Yaklaşık yüzdelik</th>
                <th className="text-left p-4 font-semibold text-gray-700">Nüfus %&apos;si</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['130+', 'Çok Üstün', 'İlk %2', '~%2'],
                ['120–129', 'Üstün', '91–98. yüzdelik', '~%7'],
                ['110–119', 'Ortalamanın Üstü', '75–91. yüzdelik', '~%16'],
                ['95–109', 'Ortalama', '37–63. yüzdelik', '~%25'],
                ['85–94', 'Ortalamanın Altı', '16–36. yüzdelik', '~%16'],
                ['70–84', 'Düşük Ortalama / Destek Gerekiyor', '2–15. yüzdelik', '~%14'],
              ].map(([range, label, pct, pop]) => (
                <tr key={range} className="hover:bg-gray-50/50">
                  <td className="p-4 font-mono font-semibold text-gray-900">{range}</td>
                  <td className="p-4 text-gray-700">{label}</td>
                  <td className="p-4 text-gray-500">{pct}</td>
                  <td className="p-4 text-gray-500">{pop}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yüzdelik Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yüzdelik, standartlaştırılmış puanı yorumlamanın en sezgisel yoludur. Çocuğunuzun yüzdeliği, aynı yaştaki çocukların kaç yüzdesinden daha iyi performans gösterdiğini söyler. <strong>84. yüzdelikte</strong> puan almak, çocuğunuzun yaşıt akranlarının %84&apos;ünden daha iyi performans gösterdiği ve %16 tarafından geçildiği anlamına gelir.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-gray-700 mb-4">
          {[
            ['Standartlaştırılmış puan 130', '98. yüzdelik', 'Yaşıt çocukların ilk %2&apos;si'],
            ['Standartlaştırılmış puan 120', '91. yüzdelik', 'İlk %9'],
            ['Standartlaştırılmış puan 115', '84. yüzdelik', 'Rekabetçi gramer okulu aralığı'],
            ['Standartlaştırılmış puan 110', '75. yüzdelik', 'Ortalamanın üstü'],
            ['Standartlaştırılmış puan 100', '50. yüzdelik', 'Tam ortalama'],
            ['Standartlaştırılmış puan 90', '25. yüzdelik', 'Ortalamanın altı'],
          ].map(([score, pct, note]) => (
            <li key={score} className="flex justify-between items-center border-b border-gray-50 pb-2">
              <span className="font-medium">{score}</span>
              <span className="text-indigo-600 font-medium">{pct}</span>
              <span className="text-gray-500 text-xs">{note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Standartlaştırılmış Yaş Puanı (SAS) Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          SAS, GL Assessment&apos;ın 11+ sınavında kullandığı özel standartlaştırılmış puan formatıdır. Test sırasında çocuğun aylık cinsinden tam yaşını dikkate alarak ek bir düzeltme yapar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu önemlidir çünkü 6. Yıl&apos;ın Eylül ayında 11+ sınavına giren çocuklar yaklaşık 10 yıl 2 ay ile 11 yıl 1 ay arasında değişen yaşlarda olup bu, bu yaşta önemli bir gelişimsel farktır. Araştırmalar tutarlı biçimde, yaş grubundaki en büyük çocukların en küçüklerden daha iyi performans gösterdiğini ortaya koymaktadır — daha yetenekli oldukları için değil, gelişimsel avantajları nedeniyle.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Yaz doğumlular için pratik çıkarım:</strong> Çocuğunuz yaz doğumluysa, Eylül doğumlu bir sınıf arkadaşının pratik testlerde daha iyi performans gösterdiğini görünce paniklemeyiniz. SAS bunu düzeltir. Önemli olan çocuğunuzun aynı ay aralığında doğan çocuklara göre performansıdır.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Gramer Okulu İçin Hangi Puan Gerekir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Gramer okulu kesim noktaları bölgeye, okula ve yıla göre değişir — ancak aşağıdaki aralıklar 2026 girişi için genel kıyaslamalar olarak geçerlidir:
        </p>
        <ul className="space-y-3 mb-5">
          <Bullet><strong>SAS 111–114:</strong> Pek çok okulda sınırda. Seçici kayıt listesine alınabilir ama rekabetçi kesim noktasının altında. Okuldan uzaklık belirleyici faktör olur.</Bullet>
          <Bullet><strong>SAS 115–120:</strong> Kent, Essex ve Hertfordshire&apos;daki çoğu gramer okulu için seçici aralıkta rahatça. Kapsama alanındaysa bu bölgelerdeki çoğu okulda yer almaya yetecek güçte.</Bullet>
          <Bullet><strong>SAS 121–128:</strong> Sutton, Buckinghamshire ve Birmingham&apos;daki seçici okullar dahil en rekabetçi gramer okulları için gerekli.</Bullet>
          <Bullet><strong>SAS 128+:</strong> En aşırı talep gören Londra okulları — Queen Elizabeth&apos;s Boys (Barnet) ve The Henrietta Barnett School — için gerekli; talep çok yüksek puanlarda bile arzı çok aşmaktadır.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzun Puanıyla Ne Yapmalısınız?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Standartlaştırılmış bir puan aldığınızda yapılacak en önemli şey, bunu çocuğunuzun sabit bir özelliği olarak yorumlamamaktır. Bugün 65. yüzdelikte puan alan bir çocuk, 12 ay sonra da 65. yüzdelikte kalmak zorunda değildir. Bu yaştaki standartlaştırılmış puanlar, özellikle sözel akıl yürütme ve matematikte hedefli hazırlığa gerçekten duyarlıdır.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Puanı tanısal olarak kullanın. Sözel akıl yürütmede 95&apos;in altında, matematikte 115&apos;in üzerinde puan alan bir çocuk, dört ders genelinde 108 alan bir çocuktan tamamen farklı bir hazırlık planına ihtiyaç duyar. Yüzdelik, çocuğunuzun nerede olduğunu söyler. Ders bazında dağılım ise ne üzerinde çalışacağınızı söyler.
        </p>
      </section>
    </>
  ),

  'nwea-map-scores-explained': (
    <>
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">NWEA MAP Growth Testi Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          NWEA MAP (Measures of Academic Progress / Akademik İlerleme Ölçümleri) Growth, Northwest Evaluation Association tarafından geliştirilen bilgisayar uyarlamalı bir başarı testidir. ABD&apos;de K–12 sınıflarındaki 9 milyondan fazla öğrenci tarafından kullanılan bu test; Okuma, Matematik, Dil Kullanımı ve Fen bilimlerini ölçer. Sabit testlerden farklı olarak MAP gerçek zamanlı olarak adapte olur — her soru, önceki cevaba göre çocuğunuzun düzeyine göre ayarlanır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuzun okulu NWEA MAP Growth testleri kullanıyorsa muhtemelen &quot;RIT puanı&quot; ve bir yüzdelik gösteren bir rapor almışsınızdır. Bu rehber, RIT puanlarının nasıl yorumlanacağını, yolunda ya da ileri sayılanın ne olduğunu ve sonuçları çocuğunuzun öğrenimini desteklemek için nasıl kullanacağınızı açıklar.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">RIT Puanı Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP Growth&apos;un ürettiği puana RIT puanı (Rasch Birimi&apos;nin kısaltması) denir. Bu bir yüzde değildir ve sınıf düzeyine eşdeğer değildir. Anaokulundan 12. sınıfa kadar tüm K–12 müfredatını kapsayan eşit aralıklı bir ölçekteki konumdur.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Tipik bir anaokulu öğrencisi yıla Matematik RIT puanı ortalama {mathRit('K', 50)} ile başlar. 5. sınıfın sonunda ortalama {mathRit(5, 50, 'spring')}, 10. sınıfın sonunda {mathRit(10, 50, 'spring')} olur. Ölçek sürekli ve tutarlıdır: Matematikte 210 RIT puanı, ister 4. sınıf öğrencisine ister 2. sınıf öğrencisine ait olsun, her zaman aynı matematik bilgisi düzeyini ifade eder.
        </p>
        <Callout>
          <strong className="text-indigo-900">RIT puanlarındaki temel içgörü:</strong> Ölçek tüm sınıflarda tutarlı olduğundan, bir çocuğun RIT puanını sınıf düzeyi normlarıyla doğrudan karşılaştırabilirsiniz — yalnızca sınıf düzeyinde olup olmadığını değil, ne kadar ileri ya da geride olduklarını da görebilirsiniz.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sınıfa Göre RIT Puan Kıyaslamaları</h2>
        <p className="text-gray-700 leading-relaxed mb-5">
          Aşağıdaki tablo, her sınıf yılının başındaki ABD öğrencileri için NWEA&apos;nın 2025 ulusal normlarını göstermektedir — ortalama RIT puanları ve güçlü performansın (yaklaşık 75. yüzdelik) ne olduğunu içerir. Belirli bir puanı kontrol etmek için{' '}
          <Link href="/tools/nwea-rit-calculator" className="text-indigo-600 hover:underline font-medium">interaktif NWEA RIT hesaplayıcımızı</Link> kullanabilirsiniz.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-4">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Sınıf</th>
                <th className="text-left p-4 font-semibold text-gray-700">Matematik (ort.)</th>
                <th className="text-left p-4 font-semibold text-gray-700">Matematik (75. %lik)</th>
                <th className="text-left p-4 font-semibold text-gray-700">Okuma (ort.)</th>
                <th className="text-left p-4 font-semibold text-gray-700">Okuma (75. %lik)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Anasınıfı (sonbahar)', ...fallAverageAnd75thCells('K')],
                ['1. Sınıf (sonbahar)', ...fallAverageAnd75thCells('1')],
                ['2. Sınıf (sonbahar)', ...fallAverageAnd75thCells('2')],
                ['3. Sınıf (sonbahar)', ...fallAverageAnd75thCells('3')],
                ['4. Sınıf (sonbahar)', ...fallAverageAnd75thCells('4')],
                ['5. Sınıf (sonbahar)', ...fallAverageAnd75thCells('5')],
                ['6. Sınıf (sonbahar)', ...fallAverageAnd75thCells('6')],
                ['7. Sınıf (sonbahar)', ...fallAverageAnd75thCells('7')],
                ['8. Sınıf (sonbahar)', ...fallAverageAnd75thCells('8')],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-semibold text-gray-900">{row[0]}</td>
                  {row.slice(1).map((cell, i) => (
                    <td key={i} className="p-4 text-gray-600">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-500">Kaynak: <a href={MAP_NORMS_SOURCE.url} target="_blank" rel="noopener noreferrer" className="hover:underline">NWEA 2025 MAP Growth normları</a>.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yüzdelik ile RIT: Fark Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuzun MAP raporu hem RIT puanını hem de yüzdeliği gösterir. İkisi birbirine bağlı ama farklı şeyleri ölçer.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>RIT puanı</strong> mutlak bir ölçüdür — çocuğunuzun sınıftan bağımsız olarak K–12 bilgi sürekliliğinde nerede olduğunu söyler. Matematikte 215 RIT her zaman aynı matematiksel anlayış düzeyini ifade eder.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Yüzdelik</strong> göreli bir ölçüdür — çocuğunuzun RIT puanını okulun aynı döneminde aynı sınıftaki öğrenciler için ulusal norm grubuyla karşılaştırır.
        </p>
        <p className="text-gray-700 leading-relaxed">
          İkisi de farklı sorular için kullanışlıdır. Çocuğunuzun hazır olduğu içerik düzeyini (sırada ne öğrenmeli?) anlamak için RIT&apos;i kullanın. Çocuğunuzun akranlarıyla nasıl karşılaştırıldığını anlamak için yüzdeliği kullanın. Üstün yetenekli tanımlama için yüzdelik daha yaygın kullanılan ölçüttür.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Büyümeyi Anlamak</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP&apos;ın en değerli özelliklerinden biri büyüme takibidir. NWEA yalnızca durum için değil, büyüme için de normlar yayımlar. Matematikte sonbahara karşı ilkbaharda tipik RIT büyümesi:
        </p>
        <ul className="space-y-2 mb-4">
          <Bullet><strong>Anasınıfı–2. Sınıf:</strong> Matematikte güzden ilkbahara yaklaşık 15–17 RIT puan (erken okuma yazma ve sayı bilgisinde hızlı büyüme)</Bullet>
          <Bullet><strong>3–5. Sınıf:</strong> yaklaşık 10–15 RIT puan (içerik daha karmaşık hale geldikçe büyüme yavaşlar)</Bullet>
          <Bullet><strong>6–8. Sınıf:</strong> yaklaşık 7–10 RIT puan (ortaokul yıllarında büyüme önemli ölçüde yavaşlar)</Bullet>
          <Bullet><strong>9–12. Sınıf:</strong> yaklaşık 3–5 RIT puan (ileri öğrenciler için ölçeğin tavanına yakın)</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Bu tipik normlardan daha fazla büyüyen bir çocuk — ortalama 7 iken Matematikte 12 RIT puan kazanan — hızlandırılmış büyüme göstermektedir. Normal 7 iken yılda yalnızca 2 RIT puan kazanan bir çocuk, mutlak puanı sınıf düzeyi ortalamasının üzerinde olsa bile o deste ek destek ihtiyacı içinde olabilir.
        </p>
      </section>

      <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Çocuğunuzun dünya genelindeki konumunu merak ediyor musunuz?</p>
          <p className="text-sm text-gray-600">Uyarlanabilir değerlendirmemiz, çocuğunuzu MAP, PISA ve GCSE ile aynı titiz standarda göre uluslararası akranlarıyla kıyaslar — bir saatten kısa sürede.</p>
        </div>
        <a
          href="/tr/cocugunuzun-potansiyeli"
          className="shrink-0 inline-block bg-indigo-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-indigo-700 transition-colors text-center"
        >
          Çocuğunuzun potansiyelini görün →
        </a>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yüksek MAP Puanları ve Üstün Yetenekli Tanımlama</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Pek çok bölgede yüksek MAP Growth puanı, üstün yetenekli yönlendirmeyi tetikleyen temel göstergelerden biridir. Yaygın eşikler bir veya daha fazla alanda 90 veya 95. yüzdeliktir. Çocuğunuzun MAP puanı bu eşiklerde veya üzerindeyse okuldan açıkça üstün yetenekli değerlendirme yönlendirmesi istemek yerinde olur. Bazı bölgeler bu süreci otomatik olarak başlatır; bazıları ebeveyn veya öğretmenin başlatmasını gerektirir.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Çocuğunuz MAP&apos;ta 95. yüzdelik veya üzerinde puan alıyorsa, sınıf düzeyi akranlarının önemli ölçüde üzerinde bir performans sergilemektedir. Bu, üstün yetenekli hizmetler için güçlü bir kanıttır — bölgeniz buna otomatik olarak hareket etmiyorsa değerlendirme için proaktif biçimde savunuculuk yapmak tamamen makuldür.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Düşük MAP Puanları: Ne Yapmalı?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          25. yüzdeliğin altında MAP puanı veya normun önemli ölçüde altında büyüme eğrisi, çocuğunuzun ek akademik destek ihtiyacı olabileceğini gösterir. İlk adım, MAP sonucunun sınıf performansıyla tutarlı olup olmadığını anlamak için öğretmenle görüşmektir. MAP tek bir veri noktasıdır.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Okumada düşük MAP puanları çoğunlukla ses bilgisi, akıcılık veya kelime bilgisi eksiklikleriyle ilişkilidir. Matematikte düşük MAP puanları genellikle geniş matematiksel zayıflıktan çok belirli konu boşluklarıyla (kesirler, basamak değeri, işlemler) ilişkilidir. NWEA&apos;nın web sitesi üzerinden ebeveynlerin erişebildiği MAP Learning Continuum, her RIT puan aralığını spesifik becerilere eşler ve tam olarak ne üzerinde çalışılacağını belirlemeyi mümkün kılar.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          MAP, bir çocuğun ne öğrendiğini ölçer — ancak araştırmalar, <Link href="/tr/blog/cocugumun-guclu-yonleri-ve-akademik-basari" className="text-indigo-600 hover:underline">merak, azim ve öz denetim gibi karakter güçlerinin</Link> bu bilgiyi ne kadar etkili kullancağını belirleyen daha güçlü uzun vadeli öngörücüler olduğunu ortaya koymaktadır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Okumaya Devam Edin</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { href: '/tr/blog/nwea-map-puani-dustu', tag: 'Değerlendirme', title: 'MAP Puanı Neden Düştü? Olası Nedenler ve Yapılması Gerekenler' },
            { href: '/tr/blog/cocugumun-guclu-yonleri-ve-akademik-basari', tag: 'Karakter Güçleri', title: 'Çocuğun Güçlü Yönleri Nelerdir? VIA Karakter Testi + Ücretsiz Değerlendirme' },
            { href: '/tr/kisilik-degerlendirmesi', tag: 'Ücretsiz Test', title: 'Çocuğunuzun Karakter Güçlerini Ücretsiz Keşfedin' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'grammar-school-entry-requirements-2026': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        &ldquo;Çocuğumun ihtiyacı olan puan nedir?&rdquo; — 11+&apos;a hazırlanan her ailenin yanıtını aradığı ilk sorudur. Dürüst yanıt şudur: bölgeye, spesifik okula ve o yılın kohortunun rekabetçiliğine bağlıdır. Ama açık kıyaslamalar var — ve bu rehber hepsini kapsar. Her bölgenin kullandığı sınav kurulundan en seçici okullar için gereken spesifik SAS aralıklarına kadar, bir ailenin 2026&apos;da gramer okulu giriş şartları hakkında bilmesi gereken her şey burada.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Gramer Okulu Seçimi Nasıl Çalışır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İngiltere&apos;deki gramer okulları, 1998 Okul Standartları ve Çerçeve Kanunu kapsamında tüm öğrencilerini akademik yeteneğe göre yasal olarak seçme iznine sahiptir. Bu, onları yeteneğe göre seçim yapmadan kabul etmesi gereken diğer tüm devlet okullarından ayırır. Çoğu gramer okulu, 11+ sınavını (6. Yıl&apos;ın Eylül veya Ekim ayında yapılan) birincil seçim aracı olarak kullanır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Seçici kayıt listesine alınmak gerekli ama yeterli değildir. Aşırı talep gören okullar — ki bu, rekabetçi bölgelerdeki çoğu gramer okuludur — seçici başvuranları ikincil kriterlere göre sıralar. Bunlar tipik olarak şu sırayla öncelik verir: bakım altındaki çocuklar; okulda zaten kardeşleri bulunanlar; okula yakınlık (evden okula düz çizgi mesafesi olarak ölçülür).
        </p>
        <p className="text-gray-700 leading-relaxed">
          Bu yüzden rekabetçi bölgelerdeki aileler — özellikle Londra&apos;dakilerin — geçiş puanı ile rekabetçi puanın iki farklı sayı olduğunu anlaması gerekir. Geçiş puanı taban sınırdır. Rekabetçi puan ise belirli bir aşırı talep gören okulda gerçekten yer almanızı sağlayan puandır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Hangi Sınav Kurulları Kullanılır?</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { board: 'GL Assessment', areas: 'Kent, Essex, Hertfordshire, çoğu bireysel okul', notes: 'Aylık yaşa göre ayarlanmış Standartlaştırılmış Yaş Puanı (SAS) üretir. Sözel Akıl Yürütme, Sözel Olmayan Akıl Yürütme, İngilizce ve Matematik ayrı kağıtlarda sınanır. İngiltere&apos;de en yaygın kullanılan 11+ formatıdır.' },
            { board: 'CEM (Durham Üniversitesi)', areas: 'Buckinghamshire, bazı Birmingham okulları ve diğerleri', notes: 'Yaşa standardize edilmiş puan üretir. Sorular konuya göre etiketlenmeden sözel yeteneği, sayısal akıl yürütmeyi ve uzamsal akıl yürütmeyi harmanlar. Standart sözel akıl yürütme pratik kağıtlarıyla hazırlanmak kasıtlı olarak daha zordur.' },
            { board: 'ISEB Common Pre-Test', areas: 'Bağımsız okullar ve bazı seçici akademiler', notes: 'İngilizce, Matematik, Sözel Akıl Yürütme ve Sözel Olmayan Akıl Yürütmeyi ayrı ayrı sınar. Hem 11+ hem de 13+ girişi için kullanılır. Bilgisayar uyarlamalı format.' },
            { board: 'Okul tarafından hazırlanan kağıtlar', areas: 'King Edward\'s Foundation (Birmingham), bazı Londra okulları', notes: 'Okul tarafından yazılmıştır. Tipik olarak Ulusal Müfredat&apos;ın çok üzerinde İngilizce ve Matematik sınar. Resmi pratik materyali olmadığından hazırlanması daha zordur.' },
          ].map(({ board, areas, notes }) => (
            <div key={board} className="border border-gray-100 rounded-xl p-5">
              <div className="font-semibold text-gray-900 mb-1">{board}</div>
              <div className="text-xs font-medium text-indigo-600 mb-2">{areas}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{notes}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">2026 Bölgeye Göre Puan Kıyaslamaları</h2>
        <p className="text-gray-700 leading-relaxed mb-5">
          Aşağıdaki aralıklar, tipik geçiş puanlarına ve tarihsel rekabet düzeylerine dayanarak gösterge niteliğindedir. Bireysel okul kesim noktaları kohorta göre yıldan yıla değişir. Her zaman hedef okulunuzun yayımlanan kabul politikasını doğrudan kontrol edin.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Bölge</th>
                <th className="text-left p-4 font-semibold text-gray-700">Sınav Kurulu</th>
                <th className="text-left p-4 font-semibold text-gray-700">Hedef SAS</th>
                <th className="text-left p-4 font-semibold text-gray-700">Notlar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Kent', 'GL Assessment', '115–121', '32 gramer okulu. Kesim noktaları okula ve ilçeye göre değişir. Judd ve Tonbridge Grammar en rekabetçiler arasındadır.'],
                ['Buckinghamshire', 'CEM', '118+', '13 okul. Tamamen seçici ilçe. Test GL Assessment kağıtlarına kıyasla hazırlanması daha zordur.'],
                ['Londra (Barnet)', 'GL Assessment', '121–132', 'QE Boys ve Henrietta Barnett, İngiltere\'nin en seçici devlet okulları arasındadır.'],
                ['Londra (Sutton)', 'GL Assessment', '118–125', 'Nonsuch, Wallington, Wilson\'s, Sutton Grammar. Sutton Konsorsiyumu tek bir test paylaşır.'],
                ['Birmingham (KE Foundation)', 'Kendi kağıtları', '119+', 'King Edward\'s Foundation okulları, okul tarafından hazırlanmış İngilizce ve Matematik kağıtlarıyla son derece seçicidir.'],
                ['Essex', 'GL Assessment', '112–118', 'Colchester Royal Grammar, Westcliff High. Londra veya Kent\'ten daha az rekabet.'],
                ['Hertfordshire', 'GL Assessment', '111–115', 'Dame Alice Owen\'s, Watford Grammar (Erkek/Kız). Mesafe önemli bir bağ kırıcıdır.'],
                ['Gloucestershire', 'GL Assessment', '113–118', 'Pate\'s Grammar en seçicidir. Dört okulun tamamı GL Assessment kullanır.'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-semibold text-gray-900">{row[0]}</td>
                  <td className="p-4 text-gray-600">{row[1]}</td>
                  <td className="p-4 font-mono font-semibold text-indigo-700">{row[2]}</td>
                  <td className="p-4 text-gray-500 text-xs leading-relaxed">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Rekabetçi Puan Ne Sayılır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          11+&apos;ı geçmek ile yer için rekabetçi olmak arasında önemli bir ayrım vardır. Geçmek — resmi geçiş puanının üzerinde puan almak — bir çocuğun gramer okulu eğitimine akademik olarak uygun olduğunu gösterir. Rekabetçi olmak ise ikincil kriterleri göz önüne aldığında belirli bir aşırı talep gören okulda gerçekten yer alabilecek kadar yüksek puan almak anlamına gelir.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Daha az rekabetçi bölgelerde geçmek ve rekabetçi olmak kabaca aynıdır. Yüksek rekabetçi bölgelerde (Londra, üst Kent okulları, Buckinghamshire) rekabetçi puan yayımlanan geçiş puanının önemli ölçüde üzerindedir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İtiraz Süreci</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuz bir gramer okulunda yer alamazsa bağımsız bir panele itiraz hakkınız vardır. İtirazlar iki gerekçeyle başarılı olabilir: kabul makamının yayımlanan kriterlerin uygulanmasında hata yapması veya çocuğun okuldaki menfaatinin okulun sınıf büyüklüğü sınırlama çıkarlarından daha ağır basması.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Pratikte gramer okulu itirazları kazanması daha zordur. Ancak, çocuğun sınav günü hasta olduğuna dair tıbbi kanıt gibi sonucun gerçek yeteneği yansıtmadığını gösteren zorlayıcı kanıtlar varsa başarılı olabilir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuz Geçemezse Ne Olur?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          11+&apos;ı geçememek, çocuğunuzun mükemmel bir ortaöğretime erişemeyeceği anlamına gelmez. Çoğu bölgede çocukların büyük çoğunluğu güçlü akademik sonuçlar üreten iyi ya da üstün kapsamlı okullara gider. 11+&apos;ı geçemeyen pek çok çocuk, seçimin genellikle giriş sınavı yerine GCSE notuna göre yapıldığı 16 yaşında gramer okullarının 6. formuna kabul edilir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Eduentry Puanları 11+ ile Nasıl İlişkilidir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry, GL Assessment ile aynı standartlaştırılmış ölçeği (ortalama 100, standart sapma 15) kullanır. 115 Eduentry puanı, çocuğu 84. yüzdeliğe yerleştirir — bu, Londra dışındaki çoğu gramer okulu için rekabetçi giriş aralığına karşılık gelir. 121 Eduentry puanı yaklaşık 92. yüzdeliğe karşılık gelir.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Temel uyarı: Eduentry&apos;nin soruları yapay zeka tarafından üretilmiştir ve büyük popülasyonlar üzerinde ampirik olarak normlara sokulmuş değildir. Puan standartlaştırılmış ölçeği yansıtır, kesin bir GL Assessment SAS eşdeğeri değildir. Eduentry puanlarını yönlendirici bir kıyaslama ve ilerleme takip aracı olarak kullanın; 11+ performansının kesin tahmini olarak değil.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Okumaya Devam Edin</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { href: '/tr/blog/11-plus-sinavi-nedir-tam-rehber', tag: 'Rehber', title: '11+ Sınavı Nedir?' },
            { href: '/tr/blog/11-plus-sinavina-hazirlik-rehberi', tag: 'Rehber', title: '11+ Sınavına Nasıl Hazırlanılır?' },
            { href: '/tr/blog/standart-puan-nedir', tag: 'Rehber', title: 'Standart Puan Nedir?' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'how-to-prepare-for-11-plus': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        11+, ilköğretimdeki en yanlış anlaşılan sınavlardan biridir. Pek çok aile çok geç başlar, yanlış derslere odaklanır ya da sınav gelmeden çok önce çocuğunu durmaksızın alıştırmalarla tüketir. Bu rehber, evde 11+ hazırlığı için araştırmaya dayalı, pratik bir çerçeve sunar — doğru zaman çizelgesini, ders ders yaklaşımı, deneme testlerini etkili kullanmayı ve tüm süreci çocuğunuz için yönetilebilir kılmayı kapsar.
      </p>
      <p className="text-gray-700 leading-relaxed">
        11+ sınavına yeni mi başlıyorsunuz?{' '}
        <Link href="/tr/blog/11-plus-sinavi-nedir-tam-rehber" className="text-indigo-600 hover:underline">
          Sınavın neyi test ettiğine ve nasıl puanlandığına dair tam genel bakışımıza
        </Link>{' '}
        göz atın — bu hazırlık planına başlamadan önce size sağlam bir temel oluşturacaktır.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">11+ Gerçekte Neyi Sınar?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          11+ tek bir sınav değildir — hedef okulunuzun hangi sınav kurulunu kullandığına göre önemli ölçüde farklılık gösterir. Tek bir pratik kitap almadan önce okulunuzun hangi kurulla çalıştığını kontrol edin; çünkü bu, hangi derslerin en önemli olduğunu ve nasıl sınandığını belirler.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {[
            { subject: 'Sözel Akıl Yürütme', detail: 'Kelimeler kullanılarak problem çözme — analogiler, kelime kodları, sınıflandırmalar, diziler. Okulda neredeyse hiç öğretilmediğinden çocukların en az aşina olduğu derstir. Spesifik, hedefli hazırlık gerektirir.' },
            { subject: 'Sözel Olmayan Akıl Yürütme', detail: 'Şekiller ve semboller kullanılarak örüntü tanıma ve soyut düşünme. Müfredat bilgisinden çok uzamsal ve mantıksal zekayı sınar. Sözel akıl yürütmeden pratikle geliştirmesi daha zordur; ancak soru türlerine aşinalık hataları anlamlı ölçüde azaltır.' },
            { subject: 'İngilizce', detail: 'Okuma anlama, dilbilgisi, kelime bilgisi ve bazen yaratıcı yazma. Okul müfredatıyla yakından bağlantılı, ancak sınav tekniği — tam cümleyle yanıt verme, metinden alıntı yapma — açıkça pratik edilmelidir.' },
            { subject: 'Matematik', detail: 'Sayılar, kesirler, cebir, geometri ve problem çözme. 11+ matematiği tipik olarak 5/6. Yıl okul müfredatının 12–18 ay ilerisindedir. Hesap makinesi olmadan hız şarttır.' },
          ].map(({ subject, detail }) => (
            <div key={subject} className="border border-gray-100 rounded-xl p-5">
              <div className="font-semibold text-gray-900 mb-2">{subject}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{detail}</p>
            </div>
          ))}
        </div>
        <Callout>
          <strong className="text-indigo-900">GL Assessment</strong> (Kent, Essex, Hertfordshire ve pek çok bireysel okulda kullanılır) dört dersi ayrı ayrı sınar. <strong>CEM</strong> (Buckinghamshire, Birmingham ve bazı diğerlerinde kullanılır) sözel yeteneği, sayısal akıl yürütmeyi ve uzamsal becerileri konu bazında etiketlemeden harmanlar. <strong>ISEB</strong> yalnızca İngilizce ve Matematik sınar. Hazırlık materyali almadan önce her zaman hedef okulunuzu doğrudan kontrol edin.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ne Zaman Başlamalı — Ne Zaman Başlamamalı?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çoğu eğitim uzmanı, sınavdan 12–18 ay önce yapılandırılmış hazırlığa başlamayı önerir. Çoğu gramer okulu için 11+, 6. Yıl&apos;ın Eylül veya Ekim ayında yapılır; bu nedenle ciddi hazırlık 4. Yıl&apos;da veya 5. Yıl&apos;ın başında başlamalıdır. 18 aydan önce başlamak genellikle verimsizdir: çocuklar sınavdan çok önce tükeniyor ve erken hazırlık düzenli sürdürülmezse unutuluyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-6">
          Ailelerin yaptığı en yaygın hata, çocuğunun mevcut durumunu saptamadan önce hemen pratik kağıtlarla başlamaktır. Önce tanısal bir değerlendirme — dört dersin tümünü kapsayan ve standartlaştırılmış puan üreten — gerçek boşlukların nerede olduğunu söyler. Bu, çocuğun zaten hakim olduğu bir derste aylarca alıştırma yapılmasının önüne geçer.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Zaman Dilimi</th>
                <th className="text-left p-4 font-semibold text-gray-700">Odak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['18+ ay öncesi', 'Temel tanısal değerlendirme yapın. Çocuğunuzun standart puanını ve yüzdeliğini belirleyin. Henüz pratik kitap almayın. Her gün geniş okuma yapın.'],
                ['12–18 ay öncesi', 'Hafif aşinalık — bir seferde bir ders. Konsepti anlamaya odaklanın, alıştırmaya değil. Haftada üç kez 20–30 dakika.'],
                ['6–12 ay öncesi', 'Dört dersin tamamında yapılandırılmış haftalık pratik. İlk zamanlı kağıtlar. Her hatayı birlikte gözden geçirin — "neden" anlamak nottan daha önemlidir.'],
                ['3–6 ay öncesi', 'Gerçek sınav koşullarında tam deneme kağıtları. Kalan zayıf soru türlerini belirleyin. Spesifik alanlara odaklı tekrar.'],
                ['6–8 hafta öncesi', 'Yalnızca zayıf alanlarda son hamle. Taze bir tanısal testle ilerlemeyi ölçün. Hacmi azaltın, keskinliği koruyun.'],
                ['Sınav haftası', 'Yeni materyal yok. Hafif tekrar, bol uyku, güven inşası. Çocuğunuzu endişelendiren konular değil, iyi olduğu konuları gözden geçirin.'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-semibold text-indigo-700 whitespace-nowrap">{row[0]}</td>
                  <td className="p-4 text-gray-600 text-sm leading-relaxed">{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-5">Ders Ders Hazırlık</h2>
        <div className="space-y-7">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Sözel Akıl Yürütme</h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              Sözel akıl yürütme 11+&apos;ın en öğretilebilir dersidir. GL Assessment kağıtlarında yaklaşık 21 farklı soru türü vardır — analogiler, kodlar, gizli kelimeler, yabancı kelimeler, sayı dizileri ve daha fazlası. Her tür sonlu ve örüntü tabanlıdır. Zamanlı kağıtlarda karıştırmadan önce her türü ayrı ayrı çalışın.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Kelime bilgisi gizli temeldir. &quot;Mütevazı&quot; kelimesiyle hiç karşılaşmamış bir çocuk, ne kadar sözel akıl yürütme tekniği çalışmış olursa olsun onunla ilgili bir eş anlamlı sorusunu yanıtlayamaz. Geniş okuma — kurgu, kurgu dışı, gazeteler, dergiler — en etkili kelime bilgisi geliştirme stratejisidir.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Sözel Olmayan Akıl Yürütme</h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              SOR pratikle dramatik biçimde geliştirmesi en zor derstir; çünkü öğrenilmiş bilgiden çok uzamsal ve akışkan zekayı sınar. Ancak soru formatlarına — matrisler, diziler, yansımalar, dönmeler, şekil türleri — aşinalık, neyin sorulduğuna ilişkin kafa karışıklığından kaynaklanan hataları anlamlı ölçüde azaltır.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Zamanlama SOR&apos;da kritiktir: GL Assessment tipik olarak soru başına yaklaşık 50 saniye tahsis eder. Zor bir matris üzerinde &quot;takılıp kalan&quot; ve üç dakika harcayan çocuklar, yanlış tek cevaptan daha fazla puanı yanıtsız sorulardan kaybeder.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">İngilizce</h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              Geniş okuma, 11+ İngilizcesi için tek başına en etkili hazırlık olmaya devam eder — pratik kağıtlardan bile daha etkilidir. Kurgu, kurgu dışı ve gazetecilik dahil çok çeşitli türlerde geniş okuma yapan çocuklar, sınav tekniğinin tamamen yerine koyamadığı kelime bilgisi, anlama dayanıklılığı ve örtük dilbilgisi içgüdüsü geliştirir.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Anlama tekniği için çocuğunuza üç ilke öğretin: soruyu içeren tam cümlelerle yanıt verin; her zaman metinden alıntıyla destekleyin; pasajı okumadan önce tüm soruları okuyun ki nelere dikkat edeceğinizi bilin.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Matematik</h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              11+ matematiği tipik olarak standart 5/6. Yıl okul müfredatının 12–18 ay ilerisindeki içeriği kapsar. Öncelik verilecek temel konular şunlardır: kesirler (işlemler, denklik, karışık sayılar), yüzdeler (miktarların yüzdesi, yüzde değişimi), oran ve orantı, temel cebir (x için çözme, yerine koyma), alan ve çevre (bileşik şekiller dahil) ve veri işleme.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Hesap makinesi olmadan hız şarttır. Her gün zihinsel aritmetik pratik yapın — resmi bir egzersiz olarak değil, günlük aktiviteler aracılığıyla: para üstü hesaplama, fiyatları ikiye katlama ve yarıya bölme, hızlı yüzde tahmini. Temel aritmetikte yavaş olan çocuklar, yöntemi bildiklerinde bile matematik kağıtlarında zamana yenik düşer.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Deneme Testlerini Etkili Kullanmak</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Deneme sınavları yalnızca gerçek sınavla tamamen aynı şekilde değerlendirildiğinde kullanışlıdır. Bu şu anlama gelir: sessiz bir oda, uygun bir masa, durdurma olmadan katı zamanlama ve test sırasında yardım yok. Sınırsız süreyle veya yanında oturan bir ebeveynle pratik yapan çocuklar genellikle gerçek sınav ortamının psikolojik baskısına hazırlıksız yakalanır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sınavdan 6 ay önce zamanlı deneme kağıtları sunmaya başlayın. Son 3 ayda iki haftada bir tam deneme hedefleyin. Her denemelerin ardından her hatayı birlikte gözden geçirin — ancak doğru yöntemi anlamaya odaklanın, nota değil.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Yüzdelik kullanın, yüzde değil.</strong> %72 doğru puan yalnızca çocuğunuzun soruların ne kadarını yanıtladığını söyler. Bu performansın diğer çocuklara göre iyi mi kötü mü olduğunu hiç söylemez. Her zaman standartlaştırılmış yüzdelik verileriyle karşılaştırın — %72 testin güçlüğüne bağlı olarak çocuğunuzu 80. yüzdeliğe ya da 40. yüzdeliğe yerleştirebilir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sınav Baskısını Yönetmek</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kaygı, 11+&apos;a giren çocuklardaki en büyük performans engellerinden biridir. İyi hazırlanmış ama yüksek kaygılı bir çocuk, sınav koşullarında biraz daha az hazırlanmış ama rahat ve kendinden emin bir çocuğun sürekli olarak altında performans gösterir. 11+ hazırlığının duygusal boyutunu yönetmek, akademik hazırlıktan ayrı değildir — onun bir parçasıdır.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Sınavdan önceki gün: yeni materyal yok, pratik kağıt yok. Hafif aktivite, normal bir akşam rutini, erken uyku. Çocuğunuza elinden gelenin yeterli olduğunu hatırlatın. Gramer okulu bir yol, tek yol değil. 11+&apos;a tüm geleceğinin buna bağlı olduğuna inanan çocuklar düşük performans gösterir. Rahat ve meraklı bir şekilde giren çocuklar pratik düzeylerinde veya üzerinde performans gösterir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İlk Adım: Temel Bir Puan Alın</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Herhangi bir pratik kitap almadan veya özel ders tutmadan önce ücretsiz bir tanısal değerlendirme yapın. Bu, çocuğunuzun şu anda tam olarak nerede durduğunu söyler — hangi dersler güçlü, hangilerinde boşluklar var ve mevcut standartlaştırılmış yüzdelik konumları nedir.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Eduentry, dört 11+ dersinin tamamını (İngilizce, Matematik, Sözel Akıl Yürütme, Sözel Olmayan Akıl Yürütme) kapsar ve GL Assessment tarafından kullanılan ölçeğin (ortalama 100, SD 15) aynısında standartlaştırılmış bir puan üretir. Her 3–4 ayda bir yeniden test, zaman içindeki gerçek ilerlemeyi takip eder.
        </p>
      </section>
    </>
  ),
  'gelecekte-issiz-kalmamak-icin-aliskanliklar': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Dünya Ekonomik Forumu, 2025 İş Gücü Raporunda bugün ilkokula başlayan çocukların ileride yapacakları işlerin %65'inin henüz var olmadığını öngörüyor. McKinsey Global Institute ise 2030'a kadar yaklaşık 375 milyon çalışanın — küresel iş gücünün %14'ü — otomasyon nedeniyle meslek değiştirmek zorunda kalacağını hesaplıyor. Bu rakamlar korkunç görünebilir. Ama iyi haber şu: bu dönüşüm bazı becerileri silecek, bazılarının değerini katlanarak artıracak. Hangi becerilerin hayatta kaldığını biliyoruz. Peki çocuğunuzu şimdiden nasıl hazırlayabilirsiniz?
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu makale sekiz temel alışkanlığı ele alıyor. Bunlar not ortalamalarıyla değil, erken yaşta edinilen rutinlerle şekilleniyor. Her biri araştırma verilerine dayanıyor ve her biri pratik, evde uygulanabilir adımlarla destekleniyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Eleştirel Düşünme ve Problem Çözme</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          WEF'in 2025 raporunda "geleceğin en kritik becerisi" olarak üst sıraya taşınan eleştirel düşünme, basitçe doğruyu yanlıştan ayırt etmek değil — iddiaları kanıtla test etme, çok perspektifli analiz yapma ve karmaşık sorunlara yaratıcı çözümler üretme kapasitesidir. Bu beceri, yapay zekanın en zayıf olduğu alandır. Bir yapay zeka kalıpları tanır; ama soru sormayı — gerçekten soru sormayı — henüz öğrenemedi.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Stanford Üniversitesi'nin "Civic Online Reasoning" araştırması, ortaokul ve lise öğrencilerinin %82'sinin internetteki bir reklam içeriğini gerçek haberden ayırt edemediğini ortaya koydu. Bu, not ortalamasıyla değil, okuduklarını sorgulama alışkanlığıyla çözülür.
        </p>
        <Callout>
          <strong className="text-indigo-900">Evde uygulayın:</strong> Çocuğunuzun izlediği bir haber veya okuduğu bir içerik hakkında "Bunu nasıl biliyoruz?", "Başka bir açıklama olabilir mi?", "Kim söylüyor, neden?" diye sorun. Bu sorular başlangıçta garip gelir — zamanla refleks haline gelir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Dijital ve Yapay Zeka Okuryazarlığı</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          "Dijital okuryazarlık" telefon kullanmaktan ibaret değil. Sistemlerin nasıl çalıştığını anlama, veri okuma, temel kodlama mantığı ve — giderek daha kritik hale gelen — yapay zeka araçlarını etkili ve etik biçimde kullanabilme kapasitesidir. Oxford Internet Institute'ün 2024 araştırmasına göre yapay zeka okuryazarlığı, önümüzdeki on yılda "bilgisayar okuryazarlığının" 1990'lardaki önemine ulaşacak.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Önemli bir ayrım: yapay zekayı kullanan insan değerini kaybetmeyecek. Yapay zekanın ne yapıp ne yapamadığını bilen, onu akıllıca yönlendirebilen ve sonuçlarını eleştirel gözle değerlendirebilen insan, hem yapay zekadan hem de sadece geleneksel eğitim almış akranlarından farklılaşacak.
        </p>
        <ul className="space-y-3 mb-6">
          <Check><strong>8–12 yaş:</strong> Scratch veya Code.org ile temel programlama mantığı; algoritma nedir, döngü nedir?</Check>
          <Check><strong>12–15 yaş:</strong> Python temelleri, veri görselleştirme araçları, yapay zeka araçlarının nasıl çalıştığını anlama</Check>
          <Check><strong>15+ yaş:</strong> Gerçek projelerde API kullanımı, yapay zeka destekli araştırma, prompt mühendisliğinin temelleri</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">3. İletişim Becerileri ve Duygusal Zeka</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          LinkedIn'in 2023 küresel işe alım anketine göre işe alım yöneticilerinin %92'si teknik becerilere kıyasla "yumuşak becerilere" — iletişim, empati, işbirliği, uyum yeteneği — daha yüksek öncelik veriyor. Bu oranın bu denli yüksek olmasının nedeni açık: teknik beceriler eğitilebilir, ama bir ekibi gerçekten dinleyebilmek, çatışmayı yapıcı biçimde çözebilmek ve baskı altında güvenilir olmak çok daha zor öğretiliyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Duygusal zekanın okul ortamında gelişmesi için takım sporları, tiyatro, münazara kulüpleri ve gönüllü çalışma etkili mecralar. Ama en basit alıştırma evde yapılır: günlük konuşmalarda "Sence o kişi nasıl hissetti?", "Farklı ne yapabilirdin?" gibi sorular duygusal farkındalığı sistematik biçimde geliştirir.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Araştırma bulgusuo:</strong> Harvard Business Review'ün 75 yıllık boylamsal çalışması (Grant Study), kariyer başarısını tahmin eden en güçlü tek değişkenin IQ, not ortalaması veya mezun olunan okul değil — <em>ilişki kurma kapasitesi</em> olduğunu ortaya koydu.
        </Callout>
      </section>

      <section>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">Çocuğunuz şu an nerede duruyor?</p>
            <p className="text-sm text-gray-600">6–17 yaş için ücretsiz uyarlanabilir değerlendirme. Uluslararası kıyaslamalı standartlaştırılmış puan ve kişiselleştirilmiş rapor.</p>
          </div>
          <Link href="/auth/register" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Ücretsiz başla
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Finansal Okuryazarlık</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          OECD'nin 2023 PISA Finansal Okuryazarlık değerlendirmesine göre 15 yaşındaki gençlerin yalnızca %33'ü temel finansal kavramları anlıyor. Bütçeleme, birikim, yatırım ve borç yönetimi bilgisi çoğu müfredatta yer almıyor — ve bu boşluk ilerleyen hayatta ağır bedeller ödettiriyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Finansal okuryazarlık kuru kural ezberlemek değil, parayla sağlıklı bir ilişki kurmaktır. Bu ilişki erken yaşta şekillenir. Harçlık bir öğretme aracıdır: "Bu ay 100 liranı nasıl harcayacaksın?" sorusu, ilerideki her bütçe kararının temelini atıyor.
        </p>
        <ul className="space-y-3 mb-4">
          <Check><strong>6–10 yaş:</strong> Üç kutu sistemi — harca, biriktir, bağışla. Para karar vermeyi gerektirir.</Check>
          <Check><strong>10–14 yaş:</strong> Basit gelir–gider takibi, biriktirmenin faiz getirisi kavramı, fiyat–değer ayrımı</Check>
          <Check><strong>14+ yaş:</strong> Endeks fonu nedir, enflasyon neden önemlidir, kredi nasıl çalışır</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Öz Yönelimli Öğrenme Alışkanlığı</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          IBM'in araştırmasına göre teknik becerilerin "yarı ömrü" günümüzde yaklaşık 2,5 yıl — yani bugün öğrenilen teknik bilginin yarısı 30 ay içinde eskiyor. Bu dünyada en değerli meta yetenek, yeni şeyler öğrenmeyi öğrenmektir: neyi nerede bulacağını, nasıl sindireceğini, nasıl uygulayacağını bilmek.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Öz yönelimli öğrenme pasif değil aktif bir süreçtir. Soru sormak, kaynaklara ulaşmak, denemek, başarısız olmak ve tekrar denemek bu döngünün temel bileşenleri. Okulda "ne öğreneceğini" öğreten bir sistem varsa; evde "nasıl öğreneceğini" öğrenmek gerekiyor.
        </p>
        <Callout>
          <strong className="text-indigo-900">Merakı ödüllendirin:</strong> Çocuğunuz bir konuyla ilgilendiğinde "Bunu nasıl öğrenebilirsin?" diye sorun — cevabı siz vermeyin. Cevabı bulmayı öğrenmek, cevabın kendisinden daha değerlidir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Girişimcilik Zihniyeti ve İnisiyatif</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Girişimcilik burada şirket kurmak anlamına gelmiyor. Bir sorunu fark etmek, çözüm üretmek ve harekete geçmek anlamına geliyor. WEF'in 2025 raporunda "girişimcilik zihniyeti", işverenler tarafından en çok aranan ilk 10 yeterlilik arasında yer alıyor — büyük kurumsal şirketler dahil.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bir çocuğun okulda fark ettiği bir problemi (kütüphanenin düzensizliği, sınıfta kayıp eşyalar, yemekhane sırasının uzunluğu) çözmeye girişmesi — bir çözüm düşünmesi, bunu bir öğretmene veya okul yönetimine önermesi — girişimcilik zihniyetinin en erken pratiğidir. Büyük adımlar gerekmez; küçük ama tamamlanmış bir inisiyatif bu kasın gelişmesini sağlar.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Gerçek Dünya Deneyimi: Staj ve Projelerin Değeri</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Education and Employers'ın 20.000'den fazla İngiliz gencini kapsayan boylamsal araştırması çarpıcı bir sonuç ortaya koydu: 16 yaşından önce en az dört anlamlı işveren temasına sahip olan öğrencilerin 19 yaşında işsiz veya eğitim dışı kalma olasılığı, bu deneyimden yoksun akranlarına kıyasla <strong>beş kat daha düşük</strong>. Bu oran ülkeden ülkeye değişse de yön hep aynı: erken gerçek dünya teması istatistiksel olarak işsizliğe karşı en güçlü tamponlardan biridir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Gerçek dünya deneyimi üç şeyi aynı anda inşa eder: beceri (mesleki ve kişilerarası), ağ (referans verecek insanlar) ve anlatı (üniversite başvurusunda veya iş görüşmesinde anlatılacak somut hikâyeler). Bu üçü birleşince etki katlanır. 14–15 yaşında başlayan bir staj zinciri, 18 yaşına gelindiğinde üniversiteyi ve iş piyasasını çok farklı bir profille karşılamayı mümkün kılıyor.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">NACE verisi:</strong> 2023 anketine göre işverenlerin %83'ü yeni mezun işe alımında staj deneyimini "önemli" veya "çok önemli" buluyor. Staj deneyimi olan öğrenciler mezuniyetten önce iş teklifi alma oranında %70 daha yüksek performans gösteriyor.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Zaman Yönetimi ve Öz Disiplin</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Stanford Üniversitesi'nin "marshmallow deneyi" olarak bilinen çalışması ve sonrasındaki 40 yıllık takip araştırması, erken yaşta geliştirilen öz denetim kapasitesinin — bir ödülü erteleme yeteneğinin — kariyer, gelir ve sağlık sonuçlarını en güçlü biçimde tahmin eden faktörlerden biri olduğunu ortaya koyuyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Öz disiplin doğuştan gelen bir karakter özelliği değil, geliştirilebilen bir kas. Küçük taahhütleri yerine getirmek (her gün 15 dakika okumak, bir görevi bitirmeden diğerine geçmemek, söz verilen saatte hazır olmak), bu kası zamanla güçlendiriyor. Dijital dünyanın anlık ödül döngüleri bu kasın gelişmesinin önündeki en büyük engel — ve ebeveynlerin bu konuda yapabileceği en etkili şey rol model olmak.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Özet: 8 Alışkanlık, Yaşa Göre</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu sekiz alışkanlığın hiçbiri okul müfredatında sistematik biçimde yer almıyor. Tamamı evde, ailede ve gerçek deneyimlerde şekilleniyor. Ve hepsinin ortak noktası şu: zamanla birikiyorlar. 8 yaşında başlayan merak alışkanlığı, 18 yaşında rakipsiz bir analitik profil üretiyor. 14 yaşında başlayan staj zinciri, 22 yaşında doğrudan iş teklifine dönüşüyor.
        </p>
        <ul className="space-y-3 mb-6">
          <Check><strong>4–8 yaş:</strong> Merak, sorumluluk, para kavramı, üç kutu sistemi</Check>
          <Check><strong>8–12 yaş:</strong> Temel kodlama mantığı, eleştirel soru sorma, bütçeleme, takım çalışması</Check>
          <Check><strong>12–15 yaş:</strong> Yapay zeka okuryazarlığı, girişimcilik projeleri, düzenli okuma, ilk gerçek sorumluluklar</Check>
          <Check><strong>15–18 yaş:</strong> Staj ve iş deneyimi, finansal okuryazarlık derinleştirme, ağ kurma, bağımsız öğrenme projeleri</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Çocuğunuzun bugün nerede durduğunu bilmek, bu yolculuğu planlamanın ilk adımıdır. Aşağıdaki ücretsiz değerlendirme, uluslararası kıyaslamalı bir başlangıç noktası sunuyor.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/erken-yas-staj-cocuk-gelisimi-kariyer', tag: 'Araştırma', title: 'Erken Yaşta Stajın Önemi: Çocuk Gelişimi ve Kariyer Avantajı' },
            { href: '/tr/blog/notlar-artik-yeterli-degil', tag: 'Rehber', title: 'Notlar Artık Yeterli Değil: 15 Yaşında Kendini Nasıl Farklılaştırırsın?' },
            { href: '/tr/blog/cocugunuz-dunyada-nerede-duruyor', tag: 'Kıyaslama', title: 'Çocuğunuz Dünyada Nerede? Uluslararası Akademik Kıyaslama' },
            { href: '/tr/blog/en-iyi-okul-hayat-okuludur', tag: 'Çocuk Gelişimi', title: 'En İyi Okul Hayat Okuludur: Erken İş Deneyiminin Çocuk Gelişimine Katkısı' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),
  'how-to-get-internship-no-experience-high-school': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Her yıl binlerce lise öğrencisi aynı duvarla karşılaşır: "Deneyim gereklidir." Ama deneyim kazanmak için önce bir fırsata ihtiyaç var — bu da ünlü deneyim paradoksudur. İyi haber şu: işverenler, özellikle lise yaşındaki öğrenciler söz konusu olduğunda, geçmiş iş geçmişini değil potansiyeli değerlendiriyor. Bu rehber, özgeçmişinde sıfır iş deneyimi olan bir lise öğrencisinin nasıl cazip bir aday haline gelebileceğini adım adım açıklıyor.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Buradaki yaklaşım basit ama güçlü: sahip olduğun becerileri görünür kıl, potansiyelini kanıtla ve doğru kanallar aracılığıyla başvur. İngiltere'de lise öğrencilerine yönelik işveren katılımı araştırmalarını yürüten Education and Employers kuruluşu, 16 yaşından önce dört veya daha fazla işveren karşılaşması yaşayan gençlerin 19 yaşında işsiz kalma ihtimalinin beş kat daha düşük olduğunu ortaya koydu. Fark, deneyimin hacminde değil — erken başlama alışkanlığında yatıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sıfırdan Başlayanlar İçin: Kendi Yetenek Haritanızı Çıkarın</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çoğu lise öğrencisi "hiç deneyimim yok" derken aslında kastettiği şu: ücretli iş geçmişim yok. Ancak işverenler staj başvurusunda deneyimi çok daha geniş bir çerçevede değerlendiriyor. Yetkinlikler — teknik ve sosyal beceriler — herhangi bir profesyonel iş ortamında değil de olduğunda bile kazanılabilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Yetenek haritası çıkarmak, mevcut güçlü yönlerini sistematik biçimde tespit etme sürecidir. Şu soruları kendinize sorun: Hangi dersler en kolay geliyor? Hangi okul projelerinde liderlik yaptım? Hangi konuları kendi isteğimle araştırıyorum? Başkalarının yardım istediği konular hangileri? Bu sorular dört ana alana yönelim gösterir: teknoloji ve veri, pazarlama ve iletişim, iş ve finans, veya yaratıcı ve tasarım.

        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Teknik Beceriler</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Matematik, fen bilimleri veya bilgisayar derslerinde başarılıysan teknoloji ve veri alanına yönelimlerin var demektir. Temel Excel veya Google Sheets bilgisi, basit bir Python veya HTML kodu yazabilme ya da algoritmik düşünceyi sevmek — bunların tamamı teknoloji odaklı stajlarda değer verilen sinyallerdir.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">İletişim ve Pazarlama Becerileri</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sosyal medyayı aktif biçimde kullanıyor, içerik üretiyor ya da okul bültenine veya blog'a yazıyorsan dijital pazarlama, iletişim veya medya alanlarında avantajlısın. Bu beceriler küçük işletmeler için çok değerli — ve bu firmalar genellikle lise öğrencilerine büyük kurumsal şirketlerden daha fazla sorumluluk veriyor.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">İş Dünyası ve Girişimcilik Yönelimleri</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Şirketlerin nasıl çalıştığına merak duyuyor, para ve ekonomiyi ilgi çekici buluyor ya da okul girişimcilik projelerinde yer aldıysan iş dünyası ve finans alanına yatkınsın. Bu ilgiyi bir staj başvurusu öncesinde belgeyebilmek — bir sunum, bir proje özeti veya bir analiz — başvurunu güçlendirir.
        </p>
        <Callout>
          <strong className="text-indigo-900">Pratik ipucu:</strong> Yetenek haritanı kağıda dök. Üç sütun: "Okul ortamında iyi olduğum şeyler", "Kendi isteğimle öğrendiğim konular" ve "Başkalarının benden yardım istediği durumlar." Bu liste, kişiselleştirilmiş başvuru mektubunun ham maddesidir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Standart Özgeçmiş Yerine "Yetkinlik Raporu" Kullanın</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Boş bir özgeçmiş, işverenler için belirsizlik yaratır. Peki ya ölçülmüş, doğrulanmış bir yetkinlik profili sunarsan? İşte deneyim paradoksunu kırmanın en pratik yolu budur.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Geleneksel özgeçmiş modeli, geçmiş iş deneyimlerini listelemeye dayanır. Hiç iş deneyimi olmayan bir öğrenci için bu model yapısal bir dezavantaj yaratır. Yetkinlik raporu yaklaşımı ise mevcut potansiyeli ölçer — yaptıklarından değil yapabileceklerinden söz eder. Eduentry'nin ücretsiz uyarlanabilir değerlendirmesi, tam olarak bu amaçla tasarlandı: aptitude, alan bilgisi ve iş yeri becerilerini ölçen, kişiselleştirilmiş bir hazırlık raporu üretiyor.
        </p>

      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Yetkinlik raporunu ücretsiz al</p>
          <p className="text-sm text-gray-600">14 yaş üstü öğrenciler için 20 dakikalık adaptif değerlendirme. Boş özgeçmişi ölçülmüş yetenek kanıtıyla ikame et.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz başla
        </Link>
      </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">Potansiyel, Geçmişten Daha Güçlü Bir Satış Argümanıdır</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          İngiltere'deki büyük işverenlerin staj değerlendirme süreçlerini inceleyen araştırmalar tutarlı biçimde şunu ortaya koyuyor: staj programı yöneticilerinin çoğu, geçmiş deneyimden çok öğrenme isteği, merak ve işe yaklaşım biçimini değerlendiriyor. CIPD'nin 2023 Early Careers raporu, işverenlerin okul mezunlarında en çok aradıkları niteliğin dayanıklılık ve uyum yeteneği olduğunu gösteriyor — bunlar ölçülebilir yetkinliklerdir ve bir hazırlık değerlendirmesi bu yetkinlikleri somutlaştırabilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Başvuru paketine bir hazırlık raporu eklemek şu mesajı verir: "Geçmişim olmayabilir ama mevcut kapasitem ölçülmüş ve belgelenmiş." Bu yaklaşım, binlerce "Çok çalışkanım ve bu alanla ilgileniyorum" içeren başvurudan seni ayırt eder.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Aptitude skoru</strong> — Analitik düşünce, sayısal muhakeme ve sözel beceriler ölçülür.</Check>
          <Check><strong>Alan bilgisi</strong> — İlgilendiğin sektördeki temel kavramları ne kadar iyi anladığın değerlendirilir.</Check>
          <Check><strong>İş yeri becerileri</strong> — İletişim, takım çalışması ve problem çözme eğilimlerini gösteren veriler üretilir.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lise Çağında Deneyim Kazanmanın 4 Alternatif Yolu</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Geleneksel tam zamanlı staj dışında lise öğrencisine açık dört güçlü deneyim kanalı var. Bu kanalların her biri özgeçmişe gerçek materyal sağlar ve staj başvurularında somut bir başlangıç noktası oluşturur.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Sanal İş Deneyimi ve Vaka Çalışmaları</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Springpod, Forage ve Bright Network gibi platformlar, gerçek şirketlerin (Barclays, Deloitte, Goldman Sachs, Google) tasarladığı sanal iş deneyimi programları sunuyor. Bu programlar genellikle 3–8 saat süriyor, tamamlanabilir görevler içeriyor ve bitişte dijital bir sertifika veriyor. Ücretsizler, evden tamamlanabiliyorlar ve gerçek bir şirketin iş ortamını deneyimleme fırsatı sağlıyorlar. Bunları tamamlamak somut bir başlangıç noktası — sadece "ilgi" değil, gerçek bir eylem kanıtı.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Okul Kulüpleri, Liderlik Rolleri ve Gönüllülük</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okul girişimcilik kulübünde yer almak, münazara takımında liderlik yapmak, okul gazetesini yönetmek veya yerel bir sivil toplum kuruluşunda gönüllü olmak — bunların tamamı iş dünyasında değer verilen becerileri geliştirir. Önemli olan bu deneyimleri doğru çerçevelemek: sadece "kulüp üyesiydim" değil, "on kişilik bir ekibi koordine ettim ve üç aylık bir projeyi yürüttüm."
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Kişisel Projeler: Blog, Kod ve Sosyal Medya</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kendi isteğinle başlattığın ve yönettiğin bir proje, işverenlere iki şeyi kanıtlar: inisiyatif alma kapasitesi ve gerçek ilgi. Birkaç örnek: bir ilgi alanı üzerine düzenli yazılan bir blog (haftalık yayın takvimi oluşturmak bile disiplin gösteriyor), küçük bir yazılım projesi veya GitHub repository'si, sosyal medya hesabı yönetimi (büyüme verileriyle), ya da yerel bir küçük işletmeye ücretsiz danışmanlık. Bu projelerin sonuçlarını belgele: "Üç ayda 200 takipçiye ulaştım" veya "Haftalık okuyucu sayısını 150'ye çıkardım" gibi rakamlar bile güçlü sinyal gönderir.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">4. İş Gölgeleme: 1–2 Günlük Yerleştirme</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Haftalar gerektiren formal bir staj yerine, tek veya iki günlük bir "iş gölgeleme" ziyareti ayarlamak çok daha erişilebilir bir başlangıç noktasıdır. Aile üyeleri, komşular veya okul ağı aracılığıyla ulaşabileceğin profesyoneller genellikle bir günlük ziyarete izin verir. Bu ziyaret, kişisel beyan için somut gözlem materyali sağlar — "Bir hukuk firmasında bir gün geçirerek müvekkil görüşmelerinin nasıl yapılandırıldığını gözlemledim" türünden spesifik anlatılar, soyut kariyer ilgisi ifadelerinden kategorik olarak daha güçlüdür.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Strateji önerisi:</strong> Bu dört kanaldan birini seçip bitirmek, hepsine aynı anda başlamaktan daha değerli. Sanal iş deneyimi en erişilebilir başlangıç noktası — bu hafta bir tane tamamla, ardından diğer kanallara geç.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Şirketlerin Liselilerde Aradığı 3 Temel Beceri</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lise düzeyi staj başvurularını değerlendiren işverenlerle yapılan araştırmalar, her sektörde üç temel becerinin öne çıktığını tutarlı biçimde gösteriyor. Bu beceriler, ücretli iş geçmişi olmayan bir öğrencinin de kanıtlayabileceği niteliklerdir.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">1. İletişim ve Takım Çalışması</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Net yazılı ve sözlü iletişim, işverenler için staj yaşında bir adayda en yüksek öncelikli beceridir. Bunu kanıtlamanın en doğrudan yolu: başvuru mektubunun dili ve yapısı, mülakattaki konuşma biçimi ve varsa referansların geri bildirimi. Takım çalışması deneyimi ise her okul projesi, kulüp faaliyeti veya gönüllülük bağlamından aktarılabilir.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Problem Çözme ve Analitik Düşünce</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Belirsiz bir durumla karşılaştığında nasıl yaklaşıyorsun? Bir projenin planı işe yaramadığında ne yapıyorsun? Bu tür davranışsal sorular, staj mülakatlarının büyük bölümünü oluşturuyor. Cevaplarını okul, kişisel proje veya gönüllülük deneyimlerinden somut örneklerle destekle — STAR yapısı (Durum, Görev, Eylem, Sonuç) her bağlamda işe yarıyor.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Sektöre Özgü Merak</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          İşverenler, genel "bu alana ilgim var" ifadelerinin yüzlercesini alıyor. Bunların arasından öne çıkan başvurular, şirket hakkında somut araştırma yapılmış ve sektöre özgü gözlem içeren başvurulardır. Başvurduğun şirketin son dönem projelerini araştır, sektördeki bir gelişmeyi takip et veya şirketin değer önerisini bir cümleyle özetleyebil. Bu tür hazırlık, sektöre gerçek merak duyduğunu gösterir.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>İletişim becerisi: başvuru mektubu ve mülakat performansıyla kanıtlanır.</Bullet>
          <Bullet>Problem çözme: STAR yapısıyla sunulan okul veya kişisel proje örnekleriyle kanıtlanır.</Bullet>
          <Bullet>Sektör merakı: şirket araştırması ve spesifik sorularla kanıtlanır.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İlk Staj Başvurunuzu Yaparken Dikkate Almanız Gerekenler</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Staj başvurusunun en kritik bileşeni başvuru mektubudur — özgeçmişten değil. İşverenler, başvuru mektubunu şu soruyu cevaplamak için kullanıyor: "Bu öğrenci neden bu staj, neden bu şirket?" Genel bir şablon bu soruyu yanıtlayamaz.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Kişiselleştirilmiş Başvuru Mektubu Nasıl Yazılır</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Etkili bir başvuru mektubu üç paragraftan oluşur. Birinci paragraf: şirkete ve pozisyona neden spesifik olarak ilgi duyduğunu — şirkete özgü bir gözlemle açıkla. İkinci paragraf: mevcut becerilerini ve deneyimlerini nasıl bu pozisyona uyguladığını göster — yetenek haritandan çıkarttıklarını kullan. Üçüncü paragraf: ne öğrenmek istediğini ve bu stajın gelecek hedeflerin için neden anlamlı olduğunu anlat. Her paragraf somut ve spesifik olmalı — "çok çalışkanım" gibi genel nitelik ifadelerinden kaçın.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Hazırlık Raporunu Başvuruya Nasıl Eklersiniz</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Başvuru mektubunun son paragrafında, Eduentry hazırlık raporuna atıfta bulun: "Yetenek ve hazırlık düzeyimi bağımsız olarak değerlendirmek için Eduentry değerlendirmesini tamamladım. Raporumda [ilgili alan] konusundaki güçlü yönlerim ortaya çıktı." Raporu PDF olarak CV ile birlikte ekle. Bu yaklaşım, binlerce benzer başvuru arasında somut ve doğrulanabilir bir farklılaştırma yaratır.
        </p>

      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Başvuruna güçlü bir temel ekle</p>
          <p className="text-sm text-gray-600">Ücretsiz Eduentry hazırlık raporu, işverenlere seni tanımadan önce yeteneğini kanıtlar. 20 dakikada tamamla, anında indir.</p>
        </div>
        <Link href="https://eduentry.ai/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz rapor al
        </Link>
      </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">Küçük Firmalara Doğrudan Başvurun</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Büyük şirketlerin formal programları son derece rekabetçidir. Küçük ve orta ölçekli firmalar ise genellikle hiç başvuru almıyor — çünkü resmi bir staj ilanı açmıyorlar. Yerel bir pazarlama ajansına, hukuk bürosuna, teknoloji girişimine veya muhasebe firmasına gönderilen iyi hazırlanmış, kişiselleştirilmiş bir e-posta çoğu zaman olumlu sonuç veriyor. Şablon değil, gerçek bir e-posta: şirketi araştırmış, ne katkı sunabileceğini belirtmiş ve hazırlık raporuna atıf yapmış bir mesaj.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sıkça Sorulan Sorular</h2>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Kaç yaşında staj başvurusu yapılabilir?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye'de lise öğrencileri için yasal staj yaşı genellikle 9. sınıf (15 yaş) olarak kabul edilmekte; bazı sektörler 10. sınıftan itibaren başvuru kabul etmektedir. Sanal iş deneyimi programları ve kişisel projeler için ise herhangi bir yaş sınırı yoktur — 14 yaşından itibaren başlayabilirsin. İngiltere'de Year 10 (14–15 yaş) formal iş deneyimi programlarının başlangıç noktasıdır.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Deneyimim yoksa özgeçmişime ne yazarım?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          "Deneyim" bölümünü "İlgili Deneyim" olarak yeniden adlandır ve şunları dahil et: ölçülebilir sonuçları olan okul projeleri (proje fuarı birinciliği, öğrenci konseyi üyeliği, spor takımı kaptanlığı), tamamlanan sanal iş deneyimi programları (Springpod, Forage sertifikaları), kişisel projeler ve gönüllülük çalışmaları. En önemli eklenti: Eduentry hazırlık raporu — bu, deneyim eksikliğini somut yetenek kanıtıyla dengeler.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Hazırlık raporu staj başvurusunda gerçekten fark yaratır mı?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Evet — özellikle deneyim olmadan başvuruda. İşverenler iki benzer başvuruyu karşılaştırdığında, biri yalnızca "Bu alana ilgi duyuyorum" diyor, diğeri "Aptitude değerlendirmemde analitik düşünce ve veri okuryazarlığı alanlarında üst çeyreğe girdim" diyorsa — ikinci başvurucu kesinlikle öne çıkar. Rapor bir taahhüt değil, bir kanıt sunuyor.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Geleceğinize İlk Adımı Atın</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Deneyim paradoksu, pek çok öğrencinin başlamadan vazgeçmesine neden olur. Ama bu rehberde ele alınan yaklaşım, paradoksu tersine çeviriyor: potansiyelini ölç, görünür kıl ve doğru kanallar aracılığıyla sun. Sanal bir iş deneyimi tamamlamak, kişisel bir proje başlatmak veya bir yetkinlik raporu almak — bunların her biri "deneyimim yok" itirazını geçersiz kılar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Education and Employers'ın araştırması şunu kanıtlıyor: erken başlamak, yani 16 yaşından önce dört veya daha fazla işveren karşılaşması yaşamak, 19 yaşında işsiz kalma ihtimalini beş kat düşürüyor. Bu, tek bir sanal iş deneyimi programı tamamlamakla, bir kişisel proje başlatmakla ve bir hazırlık raporu almakla elde edilebilecek bir avantaj.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Üniversite başvurularına güçlü bir anlatıyla ulaşmak için bugün başla. Adım atmanın en pratik yolu: ücretsiz Eduentry değerlendirmesini tamamla, yetkinlik raporunu al ve ilk başvuruna somut bir temel ekle.
        </p>
      </section>
    </>
  ),

  'what-is-the-11-plus-exam-complete-guide': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        İngiltere&apos;deki aileler her yıl aynı deneyimi yaşıyor: sınıfın birincisi, öğretmenlerinin sürekli övdüğü, her derste ileride olan bir çocuk — ve ardından ilk 11+ deneme sınavı, tamamen beklenmedik bir puan ortaya koyuyor. Çocuğunun gramer okulu için hazır olduğundan emin olan ebeveynler aniden her şeyi sorguluyor. Bu rehber, bu kopukluğun neden yaşandığını, 11+ sınavının gerçekte neyi ölçtüğünü ve aylarca hazırlık sürecine girmeden önce çocuğunuzun gerçek akademik düzeyini nasıl doğru şekilde ölçeceğinizi açıklar.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Her şeyi değiştiren temel bilgi şudur: 11+ müfredat bilgisini test etmez. Akıl yürütme yeteneğini test eder. Bu ikisi örtüşür — ama aynı şey değildir. 5. sınıf fen bilgisinde ve tarihte üstün bir çocuğun, gelişmemiş sözel akıl yürütme profili olabilir; çünkü okul bunu hiçbir zaman ölçmek zorunda kalmamıştır. Sınav onu hemen ortaya koyar.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">11+ Sınavı Nedir ve Kimler İçindir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          11+ sınavı, İngiltere ve Kuzey İrlanda&apos;da gramer okulu ve bazı seçici özel okullara girişin birincil koşulu olarak 6. sınıf öğrencileri (genellikle 10-11 yaş) tarafından alınan seçici bir giriş sınavıdır. Adını tarihsel olarak 11 yaşında (veya "on bir artı") uygulanmasından almaktadır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Gramer okulları, öğrencilerini coğrafya, din veya sosyoekonomik geçmişe değil akademik yeteneğe göre seçen devlet okullardır. İngiltere ortaöğretim düzeyinin küçük ama son derece rekabetçi bir bölümünü oluştururlar. Çocuğu kabul edilen aileler için genellikle bölgelerindeki en yüksek performanslı ortaöğretim ortamını temsil ederler.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">GL Assessment ve CEM: İki Sınav Formatı</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Tek bir alıştırma kitabı satın almadan veya özel ders tutmadan önce, hedef okulunuzun hangi sınav kurumunu kullandığını öğrenin. İki ana sağlayıcının farklı formatları, vurguları ve yaklaşımları vardır; birine yönelik hazırlık diğeri için otomatik olarak geçerli değildir.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {[
            { name: 'GL Assessment', detail: 'İngilizce, Matematik, Sözel Akıl Yürütme ve Sözel Olmayan Akıl Yürütme\'yi ayrı ayrı değerlendirilen kağıtlara ayırır. Kent, Essex, Hertfordshire, Berkshire, Trafford ve çoğu gramer okulu bölgesinde kullanılır. Soru tipleri hedefe yönelik pratikle daha öğrenilebilir niteliktedir.' },
            { name: 'CEM (Durham)', detail: 'Birden fazla beceriyi konulara göre etiketlemeden daha az sayıda kağıda entegre eder. Buckinghamshire, Wiltshire ve bazı Birmingham okullarında kullanılır. Özel derse dirençli olacak şekilde tasarlanmıştır; doğrudan hazırlanması daha zor olan altta yatan bilişsel yeteneği test eder.' },
          ].map(({ name, detail }) => (
            <div key={name} className="border border-gray-100 rounded-xl p-5">
              <div className="font-semibold text-gray-900 mb-2">{name}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{detail}</p>
            </div>
          ))}
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Kayıt Süreçleri ve Zamanlama</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Gramer okulu 11+ sınavları için kayıt genellikle 5. sınıfın Nisan-Mayıs ayında açılır ve Haziran ayında kapanır. Sınavın kendisi 6. sınıfın Eylül veya Ekim ayı başında yapılır; bu, hazırlığın 6. sınıf başlamadan büyük ölçüde tamamlanmış olması gerektiği anlamına gelir.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Seçici özel okulların giriş sınavları genellikle ayrıdır — 6. sınıfın Ocak veya Şubat ayında yapılır — ve kendi kayıt süreçleri bulunur.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">11+&apos;da Test Edilen 4 Temel Alan</h2>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">İngilizce</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          İngilizce bölümü; okuma anlama, dilbilgisi ve noktalama, kelime bilgisi ve bazı durumlarda yaratıcı veya uzun yazıyı test eder. İngilizce, dört konu arasında ilkokul müfredatına en yakın olanıdır; ancak sınav formatı özel zorluklar getirir: çıkarım bazlı anlama soruları, kanıt alıntısı gereksinimleri ve sıkı zaman sınırlamaları. Çok okuyan ve yazarken hassas davranan bir çocuk iyi bir konumdadır — ancak sınav tekniği yine de açıkça pratik edilmelidir.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Matematik</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          11+ Matematik, standart 5-6. sınıf müfredatının çok ötesine geçer. Kesirler, ondalıklar ve yüzdeler, oran ve orantı, temel cebir ve diziler, geometri ve çok adımlı problem çözme konularını kapsar. Kritik olarak, tüm hesaplamalar hesap makinesi olmadan yapılır. Hızlı ve doğru zihinsel aritmetik esastır — doğru ama yavaş olan bir çocuk yöntemi anlasa bile puan kaybeder.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Sözel Akıl Yürütme</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sözel Akıl Yürütme (VR), aileleri ilk karşılaştıklarında en çok şaşırtan bölümdür. Dil aracılığıyla mantıksal düşünmeyi test eder: kelime analojileri, sözcük kodları, sınıflandırma, harf dizileri, bileşik sözcükler ve gizli sözcükler. Bu soru tiplerinin hiçbiri ilkokul müfredatında yer almaz. Çoğu çocuk ilk VR alıştırma kağıdında %50-65 civarında puan alır — temel yetenekleri olmadığı için değil, format tamamen yabancı olduğu için. İyi haber: Sözel akıl yürütme puanları, belirli soru tiplerine yönelik yapılandırılmış pratikle hızla iyileşir.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Sözel Olmayan Akıl Yürütme</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sözel Olmayan Akıl Yürütme (NVR), şekil ve kalıpları kullanan soyut uzamsal mantığı test eder: matrisler, dizi tamamlama, şekil analojileri, döndürmeler ve yansımalar. Öğrenilmiş bilgiden çok mekânsal-bilişsel yeteneği doğrudan ölçer. Sözel akıl yürütmenin aksine NVR, pratikle önemli ölçüde iyileştirmek daha zordur. Ancak soru tipleriyle tanışıklık büyük önem taşır — matris kalıbını hiç görmemiş bir çocuk yetenekten değil süreçten puan kaybeder ve bu düzeltilebilir.
        </p>
        <Callout>
          <strong className="text-indigo-900">Temel bulgu:</strong> Dört konu arasında Sözel Akıl Yürütme, hedefe yönelik hazırlıkla genellikle en büyük gelişimi gösterir. Sözel Olmayan Akıl Yürütme en küçük gelişimi gösterir. Hazırlık süresi dağılımı bunu yansıtmalıdır.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzun Okul Karnesi Neden 11+ Puanını Tahmin Edemez?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu, 11+ sürecine ilk kez giren ailelerin çoğunu şaşırtan bir olgudur. 5. sınıfta her alanda "Beklentilerin Üzerinde" değerlendirmesi alan, her derste en üst grupta yer alan ve hiçbir sınav testinde %90&apos;ın altına düşmemiş bir çocuk, ilk 11+ denemesinde gramer okulu eşiğinin altında kalabilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okul notları tek bir şeyi ölçer: çocuğun milli müfredatı ne kadar iyi özümsediği. 5. sınıf müfredatı sözel akıl yürütmeyi içermez. Soyut kalıp tamamlamayı içermez. Hesap makinesi olmadan zaman baskısı altında zihinsel aritmetik gerektirmez. 11+&apos;da bunların tümü kapsamlı biçimde test edilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sonuç iki yönde de işler. Sınıfta ortalama görünen bir çocuğun, standart okul çalışmalarının hiçbir zaman ihtiyaç duymadığı olağanüstü temel akıl yürütme yeteneği olabilir. Bu çocuklar genellikle hedefli 11+ hazırlığından en fazla yararlananlardır — yetenek her zaman oradaydı; sadece doğru şekilde ölçülmemişti.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Hazırlığın başında sorulması gereken doğru soru <em>"çocuğum okulda iyi mi yapıyor?"</em> değil, <em>"çocuğumun dört 11+ alanının her birindeki mevcut standart yüzdelik dilim konumu nedir?"</em> sorusudur. Bu iki soru potansiyel olarak çok farklı yanıtlar üretir. İkinci yanıtı almanın tek yolu, sınıf notuna değil 11+&apos;a göre kalibre edilmiş bir değerlendirmedir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">11+&apos;da İyi Puan Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          11+ sonuçları <strong>Standart Yaş Puanı (SAS)</strong> olarak bildirilir — bu ölçekte 100, o yaştaki çocukların nüfus ortalamasını, her 15 puanlık artış ise bir standart sapmayı temsil eder. 115 puanı 84. yüzdelik dilime karşılık gelir: ulusal düzeyde yaş grubundaki çocukların %84&apos;ünden daha iyi performans sergileyen bir çocuk.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Londra dışındaki çoğu gramer okulu (Kent, Essex, Hertfordshire, Trafford):</strong> SAS 111-118, ulusal yaklaşık 77-88. yüzdelik dilim.</Bullet>
          <Bullet><strong>Londra seçici gramer okulları (Sutton bölgesi):</strong> SAS 118-125, yaklaşık 88-95. yüzdelik dilim.</Bullet>
          <Bullet><strong>En rekabetçi Londra gramer okulları (Barnet — QE Boys, Henrietta Barnett):</strong> SAS 127-132 — ulusal en üst %2-4.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Kritik bir ayrım: <em>geçme puanı</em> (eşiği karşılama) ile <em>teklif alma</em> aynı şey değildir. Aşırı talep gören okullarda, eşiği karşılayan bir çocuk yine de teklif almayabilir — yerler, okul bölgesi içindeki en yüksek puanlı çocuklara tahsis edilir. Rekabetçi okullar için hedef, yalnızca geçme puanı değil teklif eşiği olmalıdır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ebeveynlerin 11+ Hazırlığında Yaptığı 3 Büyük Hata</h2>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Hata 1 — Tanısal Taban Olmadan Pratik Yapmak</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          En yaygın hazırlık kalıbı şudur: ebeveyn dört konudan oluşan bir pratik kitap seti alır ve birinci sayfadan başlayarak çalışmaya başlar. Çocuk düzenli olarak pratik yapar. İlerleme somut görünür. Ardından bir deneme sınavı, en az ilgilenilen bir konunun dramatik biçimde zayıf olduğunu ortaya koyar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu kalıp muazzam miktarda hazırlık süresini boşa harcar. Çocuğun zaten gramer okulu eşiğinde ya da üzerinde performans sergilediği alanlarda pratik yapmak neredeyse hiçbir fayda sağlamaz. O sürede gerçek bir zayıflık ele alınabilirdi. Tek bir pratik kitabı açılmadan önce, tanısal bir değerlendirme dört konunun hangisinin dikkat gerektirdiğini, her konu içindeki hangi soru tiplerinin sorunlu olduğunu ve gerçek standart yüzdelik dilim konumunun ne olduğunu belirler.
        </p>
        <ul className="space-y-3 mb-4">
          <Cross>Konu bazlı taban olmadan pratik kağıtlarına başlamak</Cross>
          <Cross>Mevcut performansa bakılmaksızın dört konuya eşit zaman ayırmak</Cross>
          <Check>Önce tanısal değerlendirme yapın. En zayıf 2-3 alanı belirleyin. Hazırlığı oraya yönlendirin.</Check>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Hata 2 — Ham Yüzde Puanlarını Yorumlamak</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          "Deneme sınavında %78 aldı — bu iyi mi?" Hazırlık sürecinde ebeveynlerin en sık sorduğu sorulardan biridir ve kağıdın ne kadar zor olduğu bilinmeden yanıtlanması imkânsızdır. Kolay bir kağıtta %78, zor bir kağıtta %65&apos;ten daha zayıf bir performansı temsil edebilir. Soru zorluğunu hesaba katmayan bir yüzde puanı, performans göstergesi olarak neredeyse işe yaramaz.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu yüzden 11+ sınavının kendisi sonuçları yüzde yerine standart yaş puanı olarak bildirir. Standart bir puan, ham bir puanı test zorluğunu, çocuğun yaşını ve büyük bir referans popülasyonun performansını hesaba katan bir sayıya dönüştürür.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Hata 3 — Sınavdan Önce Sınav Kaygısı Yaratmak</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bazı ebeveynler sonuçların önemini vurgulayarak motivasyon sağlamaya çalışır. 10-11 yaş çocuklarında sınav kaygısı üzerine yapılan araştırmalar bu konuda nettir: yüksek kaygı performansı olumsuz etkiler, özellikle çalışma belleği görevlerinde. Sözel ve sözel olmayan akıl yürütme testleri çalışma belleğine yoğun biçimde bağımlıdır. Dışarıdan yüklenen kaygı, çocuğun kendi kendine düzenlemesi için doğal rekabetçi odaklanmadan çok daha zordur.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Pratik sonuçlar hakkındaki konuşmaları değerlendirici değil analitik tutun: "Bugün hangi soru tipleri en zor geldi?" sorusu "Yeterince çalışmıyorsun" ifadesinden çok daha üretkendir. İlk denemede düşük puanları tanısal bilgi olarak normalleştirin, başarısızlık olarak değil.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzun Gerçek 11+ Düzeyini Doğru Şekilde Nasıl Ölçersiniz?</h2>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Uyarlanabilir Test: Her Sorudan Maksimum Bilgi</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Standart bir alıştırma kağıdı, çocuğun yetenek düzeyinden bağımsız olarak aynı soruları aynı sırada her çocuğa uygular. Bilgisayar destekli bir Uyarlanabilir Test (CAT) farklı çalışır: her sorudan sonra sistem çocuğun yanıtını kullanarak mevcut yetenek tahminini günceller ve ardından en fazla yeni bilgiyi sağlayacak zorluk düzeyinde bir sonraki soruyu seçer. Her soru bilgilendiricidir; hiçbir soru çok kolay ya da çok zor uçlarda boşa harcanmaz.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sonuç: sabit bir kağıttan daha az soruyla daha doğru bir yetenek tahmini. Bir CAT, genellikle konu başına yalnızca 15-20 uyarlanabilir soruyla 45 soruluk sabit bir kağıt kadar doğru ölçüm hassasiyetine ulaşır.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Eduentry Değerlendirmesinin Psikometrik Temeli</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry, <strong>2 Parametreli Lojistik Madde Tepki Teorisi (2PL IRT)</strong> ve Maksimum A Posteriori (MAP) tahmini kullanır — bu, PISA, GCSE, CAT4 ve dünya genelindeki büyük profesyonel bilişsel değerlendirmelerin çoğunun kullandığı psikometrik çerçevenin aynısıdır. Her soru, kalibre edilmiş zorluk ve ayrım gücü parametrelerine sahiptir; MAP tahmini, her yanıttan sonra yetenek tahminini günceller. Nihai puan, GL Assessment ve çoğu gramer okulu konsorsiyumu tarafından kullanılan standart SAS ölçeğine (ortalama 100, SD 15) yerleştirilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu, Eduentry üzerinden alınan 115 puanının, GL Assessment üzerinden alınan 115 puanıyla doğrudan karşılaştırılabildiği anlamına gelir — bir yaklaşım değil, aynı ölçekte matematiksel olarak eşdeğer bir ölçüm. Herhangi bir resmi hazırlık başlamadan önce çocuğunuzun gramer okulu eşiğine göre tam olarak nerede durduğunu söyler.
        </p>

      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Çocuğunuzun gerçek 11+ düzeyini ücretsiz öğrenin</p>
          <p className="text-sm text-gray-600">6-17 yaş arası çocuklar için uyarlanabilir akademik değerlendirme. 11+&apos;da test edilen dört alanda — İngilizce, Matematik, Sözel ve Sözel Olmayan Akıl Yürütme — standart puan alın.</p>
        </div>
        <Link href="/tr" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz değerlendirme
        </Link>
      </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Tükenmeden Yapılandırılmış Bir Hazırlık Rutini Oluşturmak</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          11+ hazırlığıyla ilgili kanıtlar tutarlı biçimde gösteriyor: uzun süre boyunca düzenli ve orta yoğunlukta pratik, yoğun kısa süreli ezber çalışmasından daha iyi sonuç veriyor. Çoğu aile için işleyen hazırlık çerçevesi 12-18 aylık bir süreyi kapsar — her çocuğun bu kadar zamana ihtiyacı olduğu için değil, daha uzun bir zaman dilimi stresi dağıtmayı, gerçek beceri gelişimini sağlamayı ve çocuğun sınava yorgun ve endişeli değil, dinlenmiş ve özgüvenli gelmesini mümkün kılar.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Sınıf / 5. Sınıf Başı: Temelleri Oluşturun</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Tanısal bir taban değerlendirmesi yapın. Sonuçları çocuğunuzla düşük baskılı bir ortamda inceleyin. En zayıf 2-3 konu alanını belirleyin. O alanlarda günlük 20-25 dakikalık hedefli pratik başlatın — sınav formatı pratiği değil, temel beceriler: VR için kelime bilgisi geliştirme, Matematik için zihinsel aritmetik, NVR için görsel örüntü çalışmaları. İngilizce için tutarlı okuma alışkanlığını başlatın veya sürdürün.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Sınıf: Yapılandırılmış Pratik</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          En zayıf alanlar için konuya özgü pratik kitapları tanıtın. Önce süresiz, soru tiplerini öğrenmek için; ardından yavaş yavaş zamanlamayı ekleyerek hızı artırmak için. Her 3-4 ayda bir standart bir tanısal testle yeniden değerlendirin. Hazırlık odağını neyin gelişmiş olması gerektiğine dair sezgiye değil, yeniden testin gösterdiklerine göre ayarlayın.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Sınıf Yazı – 6. Sınıf Eylülü: Deneme Sınavı Aşaması</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Zamanlanmış, sınav koşullarında tam deneme kağıtlarına başlayın. Haftada 2-3 deneme kağıdı uygun bir yoğunluktur; bundan fazlası azalan getiriye ve artan kaygıya yol açar. Her denemeden sonra hangi soru tiplerinin hataya neden olduğunu analiz edin. Her hata kategorisi için, başka bir tam deneme denemeden önce hedefli pratiğe geri dönün.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Son Hafta: Yoğun Pratiği Bırakın</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sınavdan önceki haftada yoğun kağıt pratiğini bırakın. Bu haftanın hedefi son dakika kazanımları değil, dinlenme, rutin ve özgüvendir. 12-18 aylık hazırlık programını sürdüren bir çocuk olabildiğince hazırdır. Son haftada ezber yaparak sonucu maddi olarak değiştiremezsiniz — ama yorgunluk ve kaygı kesinlikle değiştirebilir.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">En önemli ilk adım:</strong> Herhangi bir alıştırma kitabı, özel ders veya deneme sınavından önce — çocuğunuzun gerçekte nerede durduğunu anlamak için ücretsiz bir taban değerlendirmesi yapın. Diğer her şey o veri noktasından akar.
        </Callout>
      </section>
    </>
  ),

  'gifted-program-testing-guide': (
    <>
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Üstün Zekâ Programı Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Üstün zekâ programı, genellikle CogAT, WISC-V, OLSAT veya NNAT gibi yetenek ve başarı testleri aracılığıyla akademik açıdan ileri ya da bilişsel olarak üstün olduğu belirlenen çocuklar için tasarlanmış yapılandırılmış bir eğitim yerleşimidir. ABD&apos;de üstün zekâ tanılaması ilçe düzeyinde gerçekleşir ve genellikle birden fazla ölçütte en üst %2–5&apos;te puan eşiklerinin karşılanmasını gerektirir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          GT programları ABD devlet eğitimindeki en çok aranan yerleşimler arasındadır ve süreç ilk kez gezinen aileler için kafa karıştırıcı olabilir. Bu rehber üstün zekâ programlarının nasıl işlediğini, hangi testlerin kullanıldığını, çocukların hangi puanlara ihtiyaç duyduğunu ve etkili hazırlığın nasıl yapılacağını açıklıyor.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {[
            { type: 'Destek amaçlı zenginleştirme', desc: 'Öğrenciler ana sınıflarında kalır ancak belirli haftalık saatler için GT uzman eğitimine çekilir. İlkokulda en yaygın format.' },
            { type: 'Bağımsız GT sınıfı', desc: 'Tanımlanmış üstün zekâlı öğrencilerin tam okul gününü birlikte geçirdiği, ana akım okul içinde ayrı GT sınıfı ya da kümesi.' },
            { type: 'Mıknatıs GT okulu', desc: 'Üstün zekâlı öğrencilere adanmış, genellikle ayrı bir başvuru ve giriş sınavı gerektiren okul. Giriş en rekabetçi ve en yüksek puanları gerektiriyor.' },
            { type: 'Genel eğitim içinde GT hizmetleri', desc: 'Bazı ilçeler ayrı yerleştirme yerine farklılaştırılmış öğretim yoluyla zenginleştirme sunuyor.' },
          ].map(({ type, desc }) => (
            <div key={type} className="border border-gray-100 rounded-xl p-5">
              <div className="font-semibold text-gray-900 mb-2">{type}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-700 leading-relaxed">
          Üstün zekâ eğitimi ABD&apos;de federal düzeyde zorunlu değildir. Her eyalet kendi &ldquo;üstün zekâ&rdquo; tanımını, kendi belirleme kriterlerini ve kendi finansman düzeylerini belirler. Bu nedenle süreç, kullanılan testler ve gerekli eşikler eyaletten eyalete, hatta ilçeden ilçeye önemli ölçüde farklılık gösterir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Üstün Zekâ Programlarında Kullanılan Testler</h2>
        <div className="space-y-5">
          {[
            {
              name: 'CogAT (Bilişsel Yetenekler Testi)',
              publisher: 'Riverside Insights',
              detail: 'ABD\'de en yaygın kullanılan grup tabanlı üstün zekâ tarama testi. Sözel akıl yürütme (kelime analogileri, cümle tamamlama, sözel sınıflandırma), sayısal akıl yürütme (sayı analogileri, sayı dizileri) ve sözel olmayan akıl yürütme (şekil matrisleri, kâğıt katlama, şekil sınıflandırma) ölçer. GT uygunluğu için çoğu ilçe bileşik puanda 95. yüzdelik ve üzerini gerektirir.',
            },
            {
              name: 'NWEA MAP Growth',
              publisher: 'Northwest Evaluation Association',
              detail: 'Okuma, Matematik, Dil Kullanımı ve Fen alanlarını ölçen bilgisayar uyarlamalı başarı testi. Puanlar RIT (Rasch Unit) puanları olarak raporlanır. MAP, birçok ilçede zenginleştirme yönlendirmeleri ve üstün zekâ tanılaması için yaygın biçimde kullanılıyor.',
            },
            {
              name: 'WISC-V (Wechsler Çocuk Zekâ Ölçeği)',
              publisher: 'Pearson',
              detail: 'Lisanslı okul veya klinik psikolog tarafından uygulanan bireysel IQ değerlendirmesi. Tam Ölçek IQ (FSIQ) ve çeşitli bileşik puanlar üretir. Başarı testleriyle aynı biçimde hazırlanamaz. Çoğu üstün zekâ programı en yüksek düzeyde tanımlama için FSIQ ≥ 130 (98. yüzdelik ve üstü) gerektirir.',
            },
            {
              name: 'OLSAT (Otis-Lennon Okul Yetenek Testi)',
              publisher: 'NCS Pearson',
              detail: 'Öncelikle New York City\'nin Üstün Zekâlı ve Yetenekli programında kullanılır. Sözel ve sözel olmayan akıl yürütmeyi ölçer. NYC\'nin üstün zekâ programı tarihsel olarak ilçe geneli programlar için 97. yüzdelik ve üzerini, şehir geneli programlar için ise 99. yüzdelik ve üzerini gerektirmiştir.',
            },
            {
              name: 'NNAT (Naglieri Sözel Olmayan Yetenek Testi)',
              publisher: 'Pearson',
              detail: 'Soyut örüntü matrisleri kullanan sözel olmayan akıl yürütme testi. Çoğunlukla OLSAT veya CogAT ile birlikte kullanılır. Puanlar dilden bağımsızdır; İngilizce dil öğrencisi nüfuslar için faydalıdır.',
            },
          ].map(({ name, publisher, detail }) => (
            <div key={name} className="border border-gray-100 rounded-xl p-5">
              <div className="font-semibold text-gray-900 mb-0.5">{name}</div>
              <div className="text-xs text-indigo-600 font-medium mb-3">{publisher}</div>
              <p className="text-sm text-gray-600 leading-relaxed">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzun Hangi Puana İhtiyacı Var?</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Program türü</th>
                <th className="text-left p-4 font-semibold text-gray-700">Tipik yüzdelik eşiği</th>
                <th className="text-left p-4 font-semibold text-gray-700">Standartlaştırılmış puan karşılığı</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Destek amaçlı zenginleştirme (tipik ilçe)', '90.–95. yüzdelik', '120–125'],
                ['Bağımsız GT sınıfı', '95.–97. yüzdelik', '125–128'],
                ['Rekabetçi mıknatıs GT okulu', '97.–99. yüzdelik', '128–135'],
                ['NYC Üstün Zekâ (şehir geneli)', '99. yüzdelik ve üstü', '135+'],
                ['Yüksek üstün zekâ programları', '99,9. yüzdelik', '145+'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-semibold text-gray-900 text-sm">{row[0]}</td>
                  <td className="p-4 text-indigo-700 font-medium">{row[1]}</td>
                  <td className="p-4 text-gray-600">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Callout>
          <strong className="text-indigo-900">Önemli:</strong> Çoğu ilçe çoklu kriter kullanır — test puanları tek girdi değildir. Sayısal eşiği az kaçıran bazı çocuklar güçlü öğretmen değerlendirmeleri veya portföy kanıtları temelinde GT programına yerleştiriliyor. Çocuğunuz sınırda ise tam tabloyu anlamak için GT koordinatörüyle görüşme talep etmeye değer.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzu Nasıl Hazırlarsınız?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Üstün zekâ testine hazırlanmak nüanslı bir konudur. WISC-V gibi IQ değerlendirmeleri anlamlı biçimde koçlanabilir değildir — bilişsel yeteneği ölçerler, öğrenilmiş bilgiyi değil. CogAT, NNAT ve OLSAT ise daha hazırlığa duyarlıdır çünkü maruz kalma ve pratikten etkilenen akıl yürütme becerilerini test ederler.
        </p>
        <ul className="space-y-4 mb-4">
          <Check><strong>Tanı testi ile başlayın.</strong> Hazırlık materyallerine yatırım yapmadan önce çocuğunuzun mevcut yüzdelik konumunu anlamak için ücretsiz standartlaştırılmış değerlendirme kullanın.</Check>
          <Check><strong>Spesifik test formatını pratik edin.</strong> Farklı testler farklı soru formatları kullanır. Çocuğunuzun ilçesinin kullandığı spesifik test için resmi pratik materyaller veya onaylı hazırlık kitapları kullanın.</Check>
          <Check><strong>Temel becerileri zamanla geliştirin.</strong> Geniş okuma (sözel bölüm için), matematik bulmacaları (sayısal bölüm için) ve uzamsal bulmacalar (sözel olmayan bölüm için) 12 aylık bir ufukta testten önceki 4 haftada yoğun çalışmadan çok daha etkilidir.</Check>
          <Check><strong>Bilgisayarda pratik yapın.</strong> Çoğu üstün zekâ tarama testi bilgisayar aracılıdır. Yalnızca kâğıt üzerinde pratik yapan çocuklar dijital testlerin zamanlaması ve arayüzüyle güçlük çekebilir.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Türkiye&apos;de Üstün Zekâ Eğitimi: BİLSEM Modeli</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye&apos;de üstün zekâlı ve üstün yetenekli öğrenciler için temel kurum, Millî Eğitim Bakanlığı&apos;na bağlı <strong>Bilim ve Sanat Merkezleri (BİLSEM)</strong>&apos;dir. Türkiye genelinde 150&apos;den fazla BİLSEM bulunur; bunlar tam zamanlı ayrı okullar değil, öğrencilerin kendi okullarına devam ederken haftanın belirli günleri gittiği zenginleştirme programlarıdır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          ABD&apos;deki GT tespit sürecinden önemli ölçüde farklı olan BİLSEM seçimi, CogAT veya OLSAT gibi tek bir standartlaştırılmış testle değil, aşamalı bir gözlem ve değerlendirme süreciyle yapılır:
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border border-gray-100 rounded-xl overflow-hidden">
            <thead className="bg-indigo-50">
              <tr>
                <th className="text-left p-4 font-semibold text-indigo-900">Aşama</th>
                <th className="text-left p-4 font-semibold text-indigo-900">Yöntem</th>
                <th className="text-left p-4 font-semibold text-indigo-900">Kim Uygular</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['1. Aşama', 'Öğretmen gözlem formu (sınıfta sergilenen davranışlar)', 'Sınıf öğretmeni'],
                ['2. Aşama', 'Grup akademik yetenek ve yaratıcılık testleri', 'BİLSEM uzmanı'],
                ['3. Aşama', 'Bireysel psikolojik değerlendirme (gerekli görülürse)', 'RAM psikoloğu'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-semibold text-gray-900">{row[0]}</td>
                  <td className="p-4 text-gray-600">{row[1]}</td>
                  <td className="p-4 text-gray-600">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          Tanılama genellikle ilkokul 2. ve 3. sınıfta yapılır; 1. sınıf öğrencileri kapsam dışında, ortaokul çağında tanılama ise daha az yaygındır. Bu durum, küçük yaşta tespit edilemeyen öğrenciler için kayda değer bir boşluk oluşturur.
        </p>
        <Callout>
          <strong className="text-indigo-900">ABD ile temel fark:</strong> BİLSEM seçiminde öğretmen gözlemi merkezi bir rol oynar. Akademik performans belirleyicidir ama tek başına yeterli değildir; yaratıcılık, eleştirel düşünme ve bağımsız araştırma davranışları da değerlendirilir. Dolayısıyla testi &ldquo;geçmek&rdquo; yerine sınıfta bu özellikleri tutarlı biçimde sergilemek kritik önem taşır.
        </Callout>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/akademik-degerlendirme', tag: 'Değerlendirme', title: 'Ücretsiz Akademik Değerlendirme — Çocuğunuzun Dünya Genelindeki Konumu' },
            { href: '/tr/blog/cocugunuz-dunyada-nerede-duruyor', tag: 'Rehber', title: 'Çocuğunuz Dünya Genelinde Nerede Duruyor? Uluslararası Kıyaslama' },
            { href: '/tr/blog/cocugunuzun-akademik-seviyesi-nasil-olculur', tag: 'Rehber', title: 'Çocuğunuzun Akademik Seviyesi Nasıl Ölçülür?' },
            { href: '/tr/blog/ust-zeka-testine-nasil-hazirlanilir', tag: 'Rehber', title: 'Üstün Zekâ Testine Nasıl Hazırlanılır: Pratik Rehber' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'how-to-prepare-gifted-test': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Üstün zekâ tanılama testi kadar ebeveyn kaygısına neden olan az şey vardır. Bu rehber kargaşayı gideriyor: üstün zekâ testlerinin gerçekte neyi ölçtüğünü, hangi testlerin hazırlığa duyarlı olduğunu ve evde gerçekçi, etkili bir hazırlık planının nasıl göründüğünü açıklıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Üstün Zekâ Testleri Gerçekte Neyi Ölçüyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Üstün zekâ tanılamasında kullanılan testler aynı şeyi ölçmez ve bu durum hazırlık yaklaşımı açısından son derece önemlidir. Genel olarak testler iki kategoriye ayrılır:
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="border border-gray-100 rounded-xl p-5">
            <div className="font-semibold text-gray-900 mb-2">Bilişsel yetenek testleri</div>
            <p className="text-sm text-gray-500 leading-relaxed mb-3">WISC-V, Stanford-Binet gibi testler sıvı zekâyı — soyut akıl yürütme, bilgiyi çalışma belleğinde tutma ve önceki bilgiye dayanmadan yeni problemleri çözme yeteneğini — ölçer. IQ testlerine daha yakındır.</p>
            <div className="text-xs font-semibold text-amber-700 bg-amber-50 rounded-lg px-3 py-2">Sınırlı hazırlık yanıtı — yalnızca aşinalık ve kaygı azaltma yoluyla iyileşme</div>
          </div>
          <div className="border border-gray-100 rounded-xl p-5">
            <div className="font-semibold text-gray-900 mb-2">Akademik akıl yürütme testleri</div>
            <p className="text-sm text-gray-500 leading-relaxed mb-3">CogAT, NNAT, OLSAT ve MAP Growth hem doğuştan gelen yetenek hem de birikimli bilgi tarafından etkilenen akıl yürütme becerilerini ölçer. Saf IQ testleri değildir — analojilere, sayı dizilerine ve matrislere önceden maruz kalmak gerçekten önem taşır.</p>
            <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2">Orta düzey hazırlık yanıtı — hedefli pratik gerçek iyileşme sağlar</div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Adım: Başka Hiçbir Şeyden Önce Taban Değerlendirmesi Yapın</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Herhangi bir hazırlık materyali satın almadan önce çocuğunuzun mevcut durumunu anlamak için ücretsiz standartlaştırılmış değerlendirme yapın. Bu iki amaca hizmet eder: çocuğunuzun hedef eşikten ne kadar uzakta olduğunu söyler ve hangi spesifik alanlara en çok odaklanılması gerektiğini belirler.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry sözel akıl yürütme, sözel olmayan akıl yürütme, İngilizce ve matematik — CogAT ve NWEA MAP tarafından test edilen alanların aynıları — ile ortalama 100, SS 15 ölçeğinde standartlaştırılmış puan üretir; bu ölçek ABD üstün zekâ değerlendirmelerinin büyük bölümü tarafından kullanılıyor.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Pratik kural:</strong> Tanı testinde %90 ve üzerinde olan bir çocuk 6 aylık hedefli hazırlıkla makul biçimde %95 ve üzerini hedefleyebilir. %70. yüzdelikte olan ve en rekabetçi programların gerektirdiği %99 ve üzerini hedefleyen bir çocuğun bu farkı yalnızca hazırlıkla kapatması olası değildir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Adım: Hangi Testi Alacağınızı Tam Olarak Bilin</h2>
        <div className="space-y-4">
          {[
            {
              test: 'CogAT (Bilişsel Yetenekler Testi)',
              battery: 'Sözel, Sayısal, Sözel Olmayan',
              prepApproach: 'Sözel bölüm: kelime dağarcığı, kelime analogileri, cümle tamamlama. Sayısal bölüm: sayı dizileri, denklem oluşturma, sayı analogileri. Sözel olmayan bölüm: şekil matrisleri, kâğıt katlama, şekil sınıflandırma. Resmi CogAT pratik materyalleri veya yayınevi onaylı kitaplar kullanın.',
            },
            {
              test: 'NNAT (Naglieri Sözel Olmayan Yetenek Testi)',
              battery: 'Yalnızca sözel olmayan (örüntü matrisleri)',
              prepApproach: 'Görsel örüntü tamamlama, şekil dizileri ve uzamsal akıl yürütme pratiği yapın. Soyut matris akıl yürütmesine odaklanan kitap ve uygulamalar doğrudan ilgilidir. NNAT tamamen sözel olmayan — hazırlanılacak sözel veya matematik bileşeni yoktur.',
            },
            {
              test: 'OLSAT (Otis-Lennon Okul Yetenek Testi)',
              battery: 'Sözel ve Sözel Olmayan',
              prepApproach: 'Sözel bölüm: yönergeleri takip etme, zıt anlamlılar, cümle düzenleme, mantıksal seçim. Sözel olmayan bölüm: örüntü dizileri, sayı çıkarımı, şekilsel akıl yürütme. OLSAT sözel bölümü CogAT sözel bölümünden belirgin biçimde farklıdır — OLSAT&apos;a özgü materyallerle hazırlanın.',
            },
            {
              test: 'WISC-V (Wechsler Zekâ Ölçeği)',
              battery: 'VCI, VSI, FRI, WMI, PSI',
              prepApproach: 'WISC-V psikolog tarafından bireysel olarak uygulanır ve altta yatan bilişsel yeteneği ölçer. Resmi hazırlık önerilmez — kaygıyı artırabilir. Çocuğunuzun iyi dinlenmiş, test ortamıyla rahat ve süreçten ne bekleneceğini biliyor olmasını sağlamaya odaklanın.',
            },
          ].map(({ test, battery, prepApproach }) => (
            <div key={test} className="border border-gray-100 rounded-xl p-5">
              <div className="font-bold text-gray-900 mb-0.5">{test}</div>
              <div className="text-xs font-medium text-indigo-600 mb-3">Bölümler: {battery}</div>
              <p className="text-sm text-gray-600 leading-relaxed">{prepApproach}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Adım: Temel Becerileri Zamanla İnşa Edin</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Hazırlığa duyarlı testler (CogAT, NNAT, OLSAT) için en etkili hazırlık, son 4 haftada soru formatlarını ezberlemek yerine 6–18 aylık bir ufukta temel bilişsel becerileri geliştirerek ilerler.
        </p>
        <div className="space-y-5">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Sözel bölüm performansı için</h3>
            <p className="text-gray-700 leading-relaxed">
              Geniş okuma en güçlü kaldıraçtır. Kurgu, kurgu dışı ve karmaşık metinleri kapsayan geniş çaplı okuma erken yaştan itibaren kelime dağarcığı, analogik akıl yürütme ve cümle düzeyi kavramayı geliştirerek doğrudan sözel bölüm performansına katkıda bulunur. Günde 20–30 dakika tutarlı biçimde korunan okuma, 12 aylık bir süreçte herhangi bir kelime kartı programını geride bırakır.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Sayısal bölüm performansı için</h3>
            <p className="text-gray-700 leading-relaxed">
              Sayısal bölüm hesaplamayı değil matematiksel akıl yürütmeyi test eder. Günlük zihinsel aritmetik, sayı bulmaca kitapları (KenKen, Sudoku, sayı dizisi çalışma kâğıtları) ve mantıksal çıkarım gerektiren matematiksel oyunlar CogAT&apos;ın test ettiği sayısal akıl yürütme becerilerini geliştirir.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Sözel olmayan / uzamsal bölüm performansı için</h3>
            <p className="text-gray-700 leading-relaxed">
              Uzamsal akıl yürütme becerileri fiziksel ve görsel nesnelerle uygulamalı uğraş yoluyla gelişir. Lego (özellikle karmaşık teknik setler), tangram bulmacaları, 3B şekil oyuncakları, satranç, origami ve görsel örüntü etkinlikleri uzamsal akıl yürütmeyi geliştirir. Bu etkinlikler özellikle uzamsal becerilerin hızla geliştiği küçük çocuklar (5–9 yaş) için etkilidir.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Türkiye&apos;de BİLSEM Hazırlığı: ABD&apos;den Farklı Olan Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye&apos;nin BİLSEM seçim süreci, ABD&apos;deki CogAT veya OLSAT testlerinden yapısal olarak farklıdır. ABD&apos;de öğrenciler bilgisayar tabanlı standart bir testle değerlendirilirken, BİLSEM tanılaması öğretmen gözlemine ve çok aşamalı değerlendirmeye dayanır — bu durum &ldquo;hazırlık&rdquo; kavramını temelden değiştirir.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="border border-gray-100 rounded-xl p-5">
            <div className="font-semibold text-gray-900 mb-2">ABD GT Testleri (CogAT, OLSAT)</div>
            <p className="text-sm text-gray-500 leading-relaxed mb-3">Tek oturumlu, bilgisayar tabanlı, standartlaştırılmış grup testi. Soru formatına önceden aşinalık gerçekten yardımcı olur.</p>
            <div className="text-xs font-semibold text-indigo-700 bg-indigo-50 rounded-lg px-3 py-2">Test formatı pratiği etkili</div>
          </div>
          <div className="border border-gray-100 rounded-xl p-5">
            <div className="font-semibold text-gray-900 mb-2">Türkiye BİLSEM Tanılaması</div>
            <p className="text-sm text-gray-500 leading-relaxed mb-3">Öğretmen gözlem formu + grup yetenek testi + bireysel psikolojik değerlendirme. Zaman içindeki tutarlı davranış kritik.</p>
            <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2">Sınıf içi davranış en önemli sinyal</div>
          </div>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          BİLSEM hazırlığında en etkili strateji, kısa vadeli test ezberinden uzak ve uzun vadeli zihinsel alışkanlık geliştirmeye odaklanır:
        </p>
        <ul className="space-y-4 mb-4">
          <Check><strong>Merak davranışını besleyin.</strong> Öğretmenler &ldquo;neden?&rdquo; ve &ldquo;ya şöyle olsaydı?&rdquo; soruları soran, konuyu derinlemesine araştıran çocukları gözlemleyerek not alır. Bu alışkanlığı günlük hayatta teşvik etmek BİLSEM hazırlığının özüdür.</Check>
          <Check><strong>Yaratıcı problem çözmeyi destekleyin.</strong> Bir probleme tek doğru cevap aramak yerine birden fazla çözüm üretme alışkanlığı — grup testi aşamasında değerlendirilecek temel becerilerden biridir.</Check>
          <Check><strong>Akademik tabanı bağımsız değerlendirin.</strong> BİLSEM 2. aşama grup testleri akademik yeteneği de içerir. Çocuğunuzun yaş normuna göre hangi akademik konumda olduğunu önceden anlamak odaklanılacak alanları belirler.</Check>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Pratik başlangıç noktası:</strong> Çocuğunuzun akademik tabanını BİLSEM başvurusundan önce ölçmek istiyorsanız, Eduentry&apos;nin uyarlanabilir akademik değerlendirmesi sözel akıl yürütme, sözel olmayan akıl yürütme, matematik ve İngilizce alanlarında yaş normuna göre uluslararası kıyaslamalı standartlaştırılmış puan üretir.
        </Callout>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/akademik-degerlendirme', tag: 'Değerlendirme', title: 'Ücretsiz Akademik Değerlendirme — Çocuğunuzun Dünya Genelindeki Konumu' },
            { href: '/tr/blog/abd-ust-zeka-programi-test-rehberi', tag: 'Rehber', title: 'ABD Üstün Zekâ Programı Test Rehberi: CogAT, WISC ve Belirleme Süreci' },
            { href: '/tr/blog/cocugunuz-dunyada-nerede-duruyor', tag: 'Rehber', title: 'Çocuğunuz Dünya Genelinde Nerede Duruyor?' },
            { href: '/tr/kisilik-degerlendirmesi', tag: 'Değerlendirme', title: 'Ücretsiz VIA Kişilik Değerlendirmesi — 6–20 Yaş' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'digital-marketing-work-experience-student-reviews': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Öğrencilerin dijital pazarlama iş deneyiminin nasıl geçeceğini hayal ettikleri ile gerçekte nelerle karşılaştıkları arasındaki uçurum, erken kariyer gelişimindeki en öğretici boşluklardan biridir. Çoğu yaratıcı bir ortam — içerik fikirleri, kampanyalar, marka kararları — bekler. Karşılaştıkları şey ise her yaratıcı seçimin ölçüldüğü, tekrarlandığı ve çoğunlukla sayılara dayalı olarak geri alındığı veri odaklı bir disiplindir. Bu sürpriz — ve öğrencilerin bununla nasıl başa çıktığı — dijital pazarlamayı ilk staj için en öğretici sektörlerden biri yapan şeydir.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu yazı öğrencilerin dijital pazarlama stajlarından tutarlı biçimde bildirdiklerini ele alıyor: günlük işin gerçekte ne içerdiğini, sektörün büyüme ve ölçek verilerini, onları şaşırtan şeyleri ve İngiltere&apos;de nasıl staj yeri bulunacağını.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dijital Pazarlama Neden? Sektörün Rakamları</h2>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>İngiltere dijital reklam harcaması 2023&apos;te 29,6 milyar £&apos;u aştı</strong> (IAB UK / PwC), onu Avrupa&apos;nın en büyük reklam pazarı yapıyor.
          </Bullet>
          <Bullet>
            <strong>Dijital pazarlama rolleri İngiltere&apos;de 2019–2023 arasında %32 büyüdü</strong> (LinkedIn Workforce Report), toplam istihdam artışının üç katından fazla. SEO, ücretli medya ve analitik roller en dik talep artışını yaşadı.
          </Bullet>
          <Bullet>
            <strong>İngiltere&apos;deki lider mezun işverenlerinin pazarlama ve dijital bölümleri 2024&apos;te mezun alımını %7 artırmayı planladı</strong> (High Fliers Research, 2024) — bu erken maruziyeti ve kanıtlanmış ilgiyi daha değerli kılıyor.
          </Bullet>
          <Bullet>
            <strong>İngiltere&apos;deki pazarlamacıların %71&apos;i ekibinde beceri eksikliği bildiriyor</strong> (CIM, 2023), özellikle veri analizi ve ücretli medyada. Doğrulanmış analitik ve alan bilgisiyle iş piyasasına giren öğrenciler işverenlerinin aktif olarak doldurmaya çalıştığı bir boşluğu kapatıyor.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dijital Pazarlama Stajında Gerçekte Ne Yapılır?</h2>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>İçerik ve metin yazarlığı.</strong> Sosyal medya gönderileri yazmak, blog girişleri taslağı oluşturmak, ürün açıklamalarını düzenlemek ya da e-posta kampanya içeriği üretmek. Öğrenciler ne kadar çok yeniden yazmaya zaman harcandığına tutarlı biçimde şaşırıyor — dijital metinler çoğunlukla doğrudan A/B testi sonuçlarına dayalı olarak çok agresif biçimde düzenleniyor.
          </Bullet>
          <Bullet>
            <strong>Analitik ve raporlama.</strong> Google Analytics 4, Meta Ads Manager veya Mailchimp&apos;ten veri çekmek; performans metriklerini özetlemek; basit panolar oluşturmak. Öğrenciler bunu beklediklerinden daha merkezi buluyor — ve rakamların ne anlama geldiğini anladıklarında daha ilgi çekici.
          </Bullet>
          <Bullet>
            <strong>SEO ve anahtar kelime araştırması.</strong> Semrush veya Ahrefs ile arama terimlerini belirlemek, rakip içeriği incelemek, mevcut sayfalarda iyileştirme önermek. Arama amacının içerik kararlarını nasıl yönlendirdiğine kısaca giriş yapmak bile öğrencilerin kariyerlerinin geri kalanında içerik okuma ve tüketme biçimini yeniden şekillendiriyor.
          </Bullet>
          <Bullet>
            <strong>Ücretli medya maruziyeti.</strong> Çoğu staj, ücretli arama veya sosyal kampanyaları yönetmek yerine izlemeyi kapsıyor. Öğrenciler bütçenin kanallar arasında nasıl dağıtıldığını, tekliflerin nasıl ayarlandığını ve performans hedeflerinin günlük kararları nasıl şekillendirdiğini gözlemliyor. Bu, çoğu öğrencinin gelirken en büyük bilgi boşluğunu ve giderken en büyük öğrenmeyi bildirdiği alan.
          </Bullet>
          <Bullet>
            <strong>Müşteri ve strateji toplantıları.</strong> Brifinglerin nasıl alındığını, geri bildirimlerin nasıl ele alındığını, önceliklerin kampanya ortasında nasıl değiştiğini izlemek. Öğrenciler neredeyse evrensel biçimde bunu herhangi bir stajın en aydınlatıcı unsuru olarak bildiriyor — çevrimiçi görünen cilalı çıktılar ile bunların arkasındaki dağınık insan süreci arasındaki uçurum.
          </Bullet>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Teslimat en çok önem taşıyan şeydir.</strong> Gelerek pasif biçimde gölge uçuşu yapan öğrenciler, belirli bir projesi olan öğrencilerden çok daha az öğreniyor. İlk gün sorun: &ldquo;Hafta sonunda üretmemi istediğiniz spesifik bir çıktı var mı?&rdquo; Gerçekçi teslimatlar şunlar olabilir: bir içerik takvimi, rekabetçi analiz belgesi, anahtar kelime boşluk raporu veya üç öneri içeren kampanya özeti.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Varmadan Önce Öğrencilerin Bilmesi Gereken Metrikler</h2>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>CTR (Tıklama Oranı)</strong> — bir reklam veya bağlantıyı gördükten sonra tıklayan kişilerin yüzdesi. Görüntülü reklamcılıkta %1–2 CTR ortalama sayılır; %3–5+ güçlüdür.
          </Bullet>
          <Bullet>
            <strong>CPM (Bin Başına Maliyet)</strong> — 1.000 kişiye reklam göstermenin maliyeti. Meta&apos;daki İngiltere ortalama CPM değerleri çoğu kitle için 4–8 £ arasındadır; LinkedIn iş kitlesi priminden dolayı 18–35 £&apos;a çıkar.
          </Bullet>
          <Bullet>
            <strong>CPA (Edinim Başına Maliyet)</strong> — bir dönüşüm (satın alma, potansiyel müşteri, kayıt) elde etmenin maliyeti. Müşterilerin ve yöneticilerin en çok önemsediği rakamdır.
          </Bullet>
          <Bullet>
            <strong>Etkileşim Oranı</strong> — GA4&apos;te hemen çıkma oranının yerini almıştır. Etkileşim oranının hemen çıkma oranını değiştirdiğini bilmek, öğrencinin aracın güncel sürümünü gerçekten kullandığına işaret eder.
          </Bullet>
          <Bullet>
            <strong>Organik ve ücretli trafik</strong> — temel kanal ayrımı. Organik trafik SEO yoluyla kazanılır; ücretli trafik Google Ads, Meta Ads veya benzeri platformlar aracılığıyla satın alınır.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dijital Pazarlama Stajı Üniversite Başvurularını Nasıl Güçlendirir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İşletme, pazarlama, ekonomi, iletişim veya veri bilimi başvurusunda bulunan öğrenciler için dijital pazarlama iş deneyimi doğrudan ilgilidir ve kişisel beyanda genel ilgi iddiasından kanıtlanmış biçimde daha güçlüdür.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Fark önemlidir. Russell Group üniversitelerindeki rekabetçi işletme ve pazarlama kursları için kabul ekipleri kendini &ldquo;pazarlamaya tutkuyla bağlı&rdquo; olarak tanımlayan yüzlerce başvuru alır. &ldquo;Stajım sırasında %0,4 CTR&apos;ye sahip bir Facebook kampanyasını analiz ettim ve kitle hedeflemesini yeniden yapılandırarak CPM&apos;yi 9 £&apos;dan 5 £&apos;a düşürmeyi önerdim&rdquo; yazabilen öğrenci aynı iddiayı yapmıyor. Kanıt sunuyor.
        </p>
        <ul className="space-y-5 mb-6">
          <Check><strong>İşletme ve Pazarlama dereceleri</strong> — iş deneyimi Warwick, Bath ve LSE&apos;nin rekabetçi programlarına yönelik kabul kılavuzlarında açıkça farklılaştırıcı olarak belirtiliyor.</Check>
          <Check><strong>Veri Bilimi ve Analitik dereceleri</strong> — GA4 veya Meta Ads Manager gibi araçlardan gerçek performans verilerini yorumlama deneyimi, ders çalışmasının sağlayamadığı pratik veri okuryazarlığını kanıtlıyor.</Check>
          <Check><strong>Ekonomi dereceleri</strong> — fiyatlandırma, rekabet ve kanal ekonomisinin canlı bir işletmede nasıl işlediğine dair maruz kalma, teorik kalan kişisel beyanları güçlendiren uygulamalı bağlam sağlıyor.</Check>
          <Check><strong>İletişim ve Medya dereceleri</strong> — platform algoritmalarının, kitle hedeflemesinin ve içerik dağıtımının gerçekte nasıl çalıştığını anlamak, gerçek mesleki deneyime sahip başvurucuları ayırt eden bilgidir.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dijital Pazarlama Stajı Nasıl Bulunur?</h2>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Yerel dijital ajanslarına doğrudan başvuru.</strong> Çoğu kasabada küçük ve orta ölçekli dijital ajanslar bulunur; bunlar formal staj başvurularıyla pek hedeflenmez. Bir veya iki haftalık gölge staj isteyen, ilgili çalışmalarına dair spesifik bir şeye değinen doğrudan kişiselleştirilmiş bir e-posta yüksek başarı oranına sahiptir — özellikle yaz stajı için Nisan–Mayıs&apos;ta gönderildiğinde.
          </Bullet>
          <Bullet>
            <strong>Büyük şirketlerdeki dahili pazarlama ekipleri.</strong> Perakende, konaklama ve tüketici markaları dahili pazarlama işlevleri yürütüyor. Okul veya aile ağınızla bağlantılı — ya da dijital varlığını gerçekten incelediğiniz — bir şirketin pazarlama müdürüne yaklaşmak genellikle ilk staj için en verimli yoldur.
          </Bullet>
          <Bullet>
            <strong>Sanal iş deneyimi platformları.</strong> Springpod ve Forage, gerçek işverenlerden dijital pazarlama yapılandırılmış programları sunuyor; yıl boyunca erişilebilir. Fiziksel stajların yerini tutmuyor ama mevcutsa güçlü bir ek.
          </Bullet>
          <Bullet>
            <strong>Büyük kuruluşlarda formal programlar.</strong> Google, WPP, Publicis ve büyük perakendecilerin pazarlama bölümleri öncelikle 12. ve 13. sınıf öğrencileri için yapılandırılmış programlar yürütüyor. Bunlar rekabetçi; dijital pazarlama alan bilgisini gösteren üçüncü taraf değerlendirmesi, çoğu okul çağındaki başvurucunun sağlayamadığı doğrulanabilir bir farklılaştırıcı sağlıyor.
          </Bullet>
        </ul>
      </section>
    </>
  ),

  'how-to-start-business-at-16': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        16 yaşındaki çoğu öğrenciye GCSE&apos;ye odaklanmaları, bir staj fırsatı çıkmasını beklemeleri ve para kazanmayı üniversiteden sonraya bırakmaları söylenir. Bu tavsiye giderek modası geçiyor — ve onu görmezden gelen öğrenciler akranlarının çoğalanamayacağı bir şey inşa ediyor: 18 yaşından önce gerçek bir ticari sicil.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu, bir sonraki genç teknoloji kurucusu olmakla ilgili değil. İngiltere&apos;de 16 yaşındaki birine şu anda mevcut olan pratik seçenekleri — platformlar, gerçekçi kazanç rakamları, yasal temel bilgiler ve erken iş deneyiminin üniversite başvurularını nasıl değiştirdiğini — anlamakla ilgili. Bu dördünün verileri açık ve en çok fayda sağlayacak öğrencilerin büyük bölümü tarafından görmezden geliniyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yasal Durum: 16 Yaşında İngiltere&apos;de İşletme Kurulabilir mi?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İngiltere&apos;de şahıs şirketi olarak iş kurmak için asgari bir yaş sınırı yoktur. 16 yaşındaki biri yasal olarak para kazanabilir, fatura kesebilir ve HMRC&apos;ye serbest çalışan olarak kayıt yaptırabilir. Yasal tablo bilindiğinde oldukça açık:
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Şahıs şirketi kaydı:</strong> Herkes 16 yaşından itibaren HMRC&apos;ye serbest çalışan olarak kaydolabilir. Kayıt ücretsizdir ve çevrimiçi yaklaşık 10 dakika sürer.
          </Bullet>
          <Bullet>
            <strong>Gelir vergisi:</strong> 2024/25 kişisel muafiyet sınırı 12.570 £. Bu eşiğin altında kazanan 16 yaşındaki biri kazançlarına gelir vergisi ödemez. Haftalık 5 saat saat başı 20 £ üzerinden ders veren bir öğrenci yaklaşık 3.600 £ kazanır — eşiğin çok altında, ödenecek bir şey yok.
          </Bullet>
          <Bullet>
            <strong>Limited şirketler:</strong> 18 yaşın altındakiler şirket müdürü olarak atanamaz; bu nedenle formal limited şirket yapıları 18 yaşına kadar mevcut değildir. Çoğu genç iş faaliyeti için şahıs şirketi statüsü daha basit ve tamamen yeterlidir.
          </Bullet>
          <Bullet>
            <strong>Sözleşmeler:</strong> 18 yaşın altındakiler tarafından yapılan sözleşmeler İngiliz hukuku kapsamında feshedilebilir niteliktedir. Pratikte çoğu serbest çalışma ve ders verme düzenlemeleri gayri resmi olduğundan bu durum anlamlı bir sorun yaratmaz.
          </Bullet>
          <Bullet>
            <strong>Banka hesapları:</strong> Starling Bank ve Monzo dahil birkaç İngiltere bankası ebeveyn gözetiminde 18 yaş altı için iş hesabı sunuyor. İş geliri için özel bir hesap, ilk günden itibaren iyi bir uygulamadır — vergi hesaplamayı kolaylaştırır.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Online Ders Verme: En Yüksek Getirili Başlangıç Noktası</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Online ders verme, çoğu 16 yaşındaki için en hemen uygulanabilir iş seçeneğidir çünkü ürün — halihazırda sahip oldukları konu bilgisi — üretim maliyeti sıfırdır. GCSE Matematikte 8 veya 9 alan bir öğrenci 9. ve 10. sınıf öğrencilerine ders verebilir. Öğrencileri eğitmenlerle buluşturan platformlar pazarlama ve ödeme altyapısını üstleniyor.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Tutorful</strong> — 16 yaşından itibaren eğitmen kabul eden İngiltere&apos;nin en büyük ders platformlarından biri. Eğitmenler kendi ücretlerini belirler; lise öğrencisi eğitmenler saatte genellikle 15–25 £ talep eder. Beş düzenli haftalık öğrenciyle saatte 20 £ üzerinden eğitmen yaklaşık aylık 400 £ kazanır.
          </Bullet>
          <Bullet>
            <strong>MyTutor</strong> — GCSE ve A-level konularında uzmanlaşmış; resmi başvuru ve mülakat süreci var. Eğitmenler başlangıçta saatte 18–22 £ kazanır, üst sıraladaki eğitmenler 30–40 £&apos;a ulaşır. Kabul edilen eğitmenler örtük bir kalite sinyali taşır.
          </Bullet>
          <Bullet>
            <strong>Doğrudan müşteri ağı</strong> — birçok yerleşik eğitmen tamamen memnun ebeveynlerden gelen tavsiyelerle kazanıyor. Okul topluluğundan bir ya da iki öğrenciyle başlamak, mükemmel sonuçlar elde etmek ve tavsiyelerin birikmesine izin vermek en sürdürülebilir modeldir.
          </Bullet>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">Gerçekçi kazanç kıyaslaması:</strong> 4 düzenli haftalık öğrenci × 1 saat × 20 £/saat = 80 £/hafta, 3.200 £/dönem, yaklaşık 6.400 £/yıl — okul saatlerini etkilemeden. Gelir vergisi eşiğinin altında. İşe gidip gelme, vardiya gereksinimi veya asgari ücret kısıtlaması olmaksızın önemli bir yarı zamanlı işe eşdeğer.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Serbest Çalışma: Becerileri Çevrimiçi Satmak</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          16 yaşındakiler genellikle profesyonel pazarların ödeyeceği becerilere sahiptir: grafik tasarım, video montaj, sosyal medya içerik üretimi, metin yazarlığı, kodlama ve veri girişi tümü, tam zamanlı çalışan karşılayamayan küçük işletmelerden tutarlı bir talep görüyor.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Fiverr (13 yaş+)</strong> — liste hacmine göre dünyanın en büyük serbest çalışma pazarı. Hizmetler herhangi bir fiyattan &ldquo;gig&rdquo; olarak listelenir. Tasarım ve yazarlıkta başarılı yeni Fiverr satıcıları başlangıçta proje başına 20–60 £ talep ederek değerlendirme birikirken. Fiverr %20 komisyon alır.
          </Bullet>
          <Bullet>
            <strong>Yerel işletmeler için sosyal medya yönetimi</strong> — 16 yaşındakiler için muhtemelen en az keşfedilen fırsat. Çoğu yerel işletme — restoranlar, bağımsız perakendeciler, zanaatkârlar — sosyal medya varlığına ihtiyaç duyduğunu biliyor ama bunu yönetmeye zamanı yok. Aylık 100–200 £ karşılığında bir Instagram hesabını yönetmeyi teklif eden (haftada 4–5 gönderi, altyazı yazma, Canva&apos;da temel grafik oluşturma) öğrenci gerçek değer sunuyor. Üç müşteri ayda 300–600 £ üretir.
          </Bullet>
          <Bullet>
            <strong>Video montaj</strong> — YouTube, TikTok ve Instagram Reels, kendi görüntülerini montajlayamayan içerik üreticilerinden kalıcı bir talep yarattı. DaVinci Resolve veya Premiere Pro&apos;ya hakim öğrenciler ekran süresini faturalandırılabilir saatlere dönüştürebilir.
          </Bullet>
          <Bullet>
            <strong>Grafik tasarım</strong> — küçük işletmeler logo, sosyal grafikler, sunum tasarımları ve baskı materyallerine tutarlı biçimde ihtiyaç duyuyor. Canva giriş engelini düşürdü ama pazarı ortadan kaldırmadı.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Yapılandırılmış Programlar: Young Enterprise</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bağımsız iş faaliyeti değerli ama doğrulanmamıştır. Young Enterprise, 5.500&apos;ü aşkın İngiltere okulunda aktif olup yılda yaklaşık 250.000 öğrenciye ulaşıyor. Öğrenci ekipleri gerçek bir şirket kuruyor, yönetici seçiyor, sermaye topluyor, ürün veya hizmet üretiyor ve satıyor, bölgesel ve ulusal düzeyde rekabet ediyor. Program ücretsiz, bir öğretim yılı boyunca sürüyor ve resmi sertifika üretiyor. Üniversite başvuruları için yapılandırılmış, ölçülebilir ve kabul ekipleri tarafından geniş çapta tanınan altın standarttır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Üniversiteler Gerçekte Ne Düşünüyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Girişimcilik ve erken iş deneyimine ilişkin üniversite kabul verileri tutarlıdır: önemlidir, değer görür ve gerçek bir farklılaştırıcı olacak kadar nadirdir.
        </p>
        <ul className="space-y-5 mb-6">
          <Check>
            <strong>İşletme ve Ekonomi dereceleri</strong> — LSE, Warwick ve Bath&apos;ın kabul kılavuzları ticari inisiyatifi açıkça değerli buluyor. Hizmet fiyatlandırmasını, müşteri yönetimini ve şikâyetleri ele almayı anlatan kişisel beyan, kabul okuyucusuna çoğu başvurucunun sağlayamadığı ticari anlayışın spesifik kanıtını sunuyor.
          </Check>
          <Check>
            <strong>Hukuk dereceleri</strong> — müşteri ilişkileri yönetimi, sözleşme farkındalığı ve ticari yargı gerçek bir işletme yürütülerek geliştirilir.
          </Check>
          <Check>
            <strong>Mühendislik ve Teknoloji dereceleri</strong> — web geliştirme, uygulama tasarımı veya veri analizinde serbest çalışmış olan bir öğrenci, teknik uygulamayı ders çalışmasının ötesinde kanıtlamıştır.
          </Check>
          <Check>
            <strong>Tıp ve Sağlık</strong> — özellikle öğrenme güçlükleri olan öğrencilere ders vermek, iletişim, sabır ve bilgiyle öğretme odaklı ilişkiyi gösteriyor. Tutarlı biçimde ders veren öğrenciler bunu tıp okulu kişisel beyanlarında etkili biçimde kullanıyor.
          </Check>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">Kişisel beyanda nasıl yazılır:</strong> &ldquo;Bir ders verme işletmesi kurdum&rdquo; demeyin. Şunu söyleyin: &ldquo;GCSE Matematik öğrencilerine yönelik ders verme pratiğimi iki yıl boyunca yürütürken sekiz düzenli müşteriyi yönettim, bireysel boşluklara göre uyarlanmış yapılandırılmış ders planları geliştirdim ve öğrenci ilerlemeyi sınav hedeflerine göre takip ettim.&rdquo; Ayrıntılar kanıttır. Kanıt uygulamayı yığının üstüne taşıyan şeydir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Türkiye&apos;de 16 Yaşında Girişimcilik: Yasal Çerçeve ve Pratik Fırsatlar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu rehber ağırlıklı olarak İngiltere bağlamını ele alıyor; ancak Türkiye&apos;deki 16–18 yaş öğrenciler için temel yasal çerçeve ve pratik fırsatlar farklı bir tablo çiziyor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türk hukukunda 18 yaşına kadar bireyler tam medeni ehliyete sahip değildir; ancak bu, ticari faaliyetin tamamen dışında oldukları anlamına gelmez. Küçük ölçekli gelir elde etme pratik olarak mümkün olmakla birlikte, resmî şirket kuruluşu ve banka hesabı açma işlemleri için ebeveyn veya yasal vasi izni gerekmektedir.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {[
            { title: 'E-Ticaret (Trendyol, Hepsiburada)', desc: 'El yapımı ürünler, ikinci el eşya veya dijital ürünler için ebeveyn onayıyla satıcı hesabı açılabilir. Küçük ölçekli satıcılar belirli ciro eşiğine kadar vergi muafiyetinden yararlanır.' },
            { title: 'Freelance Dijital Hizmetler', desc: 'Grafik tasarım, video düzenleme, içerik üretimi, sosyal medya yönetimi gibi hizmetleri yerel işletmelere sunmak — ebeveyn iznisiyle faturalandırılabilir.' },
            { title: 'TÜBİTAK Gençlik Projeleri', desc: 'TÜBİTAK 2204-A (ortaokul) ve 2204-B (lise) Ar-Ge proje yarışmaları, ticari deneyimden farklı ama yurt dışı üniversite başvurularında güçlü bir diferansiyatör.' },
            { title: 'KOSGEB Genç Girişimci', desc: '18 yaş sınırı aktif üyeliği şimdilik engelliyor; ancak programın yapısını önceden anlamak ve 18\'de hazır başlamak için değerlidir.' },
          ].map(({ title, desc }) => (
            <div key={title} className="border border-gray-100 rounded-xl p-5">
              <div className="font-semibold text-gray-900 mb-2">{title}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
        <Callout>
          <strong className="text-indigo-900">Üniversite başvurusu açısından:</strong> Boğaziçi, ODTÜ veya Koç gibi rekabetçi Türk üniversitelerinin mevcut YKS sistemi girişimciliği doğrudan ödüllendirmez; ancak İngiltere veya ABD üniversitelerine başvuruda erken girişimcilik deneyimi güçlü bir diferansiyatördür. Kayıtlı satış rakamları, müşteri sayısı veya proje sonuçları somut kanıt olarak öne çıkar.
        </Callout>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/lise-staji-faydalari-universite', tag: 'Rehber', title: 'Lise Stajlarının Önemi: Kişilik, Hazırlık ve Üniversite Kabulü' },
            { href: '/tr/blog/erken-yas-staj-cocuk-gelisimi-kariyer', tag: 'Rehber', title: 'Erken Yaşta Stajın Önemi: Çocuk Gelişimi ve Kariyer Avantajı' },
            { href: '/tr/blog/is-hayatina-hazir-misin', tag: 'Rehber', title: 'İş Hayatına Hazır Mısın? Kişilik ve Beceri Analizi' },
            { href: '/tr/kisilik-degerlendirmesi', tag: 'Değerlendirme', title: 'Ücretsiz VIA Kişilik Değerlendirmesi — Güçlü Yönlerini Keşfet' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),
  'character-strengths-academic-success': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        İki çocuk. Aynı okul, aynı özel öğretmen, aynı ders çalışma saatleri. 16 yaşında biri tutarlı biçimde yüksek başarılı, diğeri zeki ama tutarsız. Çoğu durumda açıklama bilişsel değildir: her iki çocuğun da kapasitesi var. Fark karakterde — özellikle eğitim araştırmalarının tekrar tekrar akademik sonuçlarla ilişkilendirdiği, ölçülebilir beş özellikten oluşan bir kümede.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu özellikler doğuştan sabit değildir. Okul karneleri tarafından ortaya konmaz. Ve neredeyse hiç veli toplantılarında konuşulmaz. Bu rehber, bunların ne olduğunu, kanıtların ne söylediğini ve her biri için somut olarak ne yapabileceğinizi açıklıyor.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">VIA Karakter Güçleri Testi: 24 Kişilik Özelliği ve 6 Erdem</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Pennsylvania Üniversitesi&apos;nden psikologlar Martin Seligman ve Christopher Peterson tarafından geliştirilen VIA Kişilik Özellikleri Sınıflandırması, <strong>6 erdem üzerinde düzenlenen 24 karakter özelliğini</strong> tanımlar: Bilgelik, Cesaret, İnsanlık, Adalet, Itidal ve Yüce Amaç. 50&apos;den fazla kültürde doğrulanmış, pozitif psikoloji çocuk kişilik analizinin dünya genelindeki altın standardıdır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          İnsanları sabit kategorilere ayıran kişilik tipolojisi sistemlerinin aksine, VIA güçleri tüm insanlarda değişen derecelerde bulunur ve — son derece önemli bir şekilde — kasıtlı gelişime yanıt verir. 9 yaşında azim puanı düşük olan bir çocuk, önceden belirlenmiş bir yolda değildir. Bu puan bir başlangıç noktasıdır; bir karar değil.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <Link href="/tr/kisilik-degerlendirmesi" className="text-indigo-600 hover:underline font-medium">Eduentry&apos;nin ücretsiz çocuk kişilik testi</Link>, ebeveyn değerlendirmeli yapısıyla 6–17 yaş arası çocukların tüm 24 kişilik özelliğini ölçer. Dört gelişim kademesine göre kalibre edilmiş bu online test; çocuğunuzun potansiyelini keşfetmek için İmza Güçleri profilini (en yüksek 5 özellik), Gelişim Sütunlarını (en düşük 3) ve yapay zeka destekli çocuk gelişim raporunu 15 dakika içinde sunar. Tamamen ücretsizdir.
        </p>
      </section>

      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 my-6">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Çocuğunuzun kişilik özelliklerini keşfedin — ücretsiz</p>
          <p className="text-sm text-gray-600">6–20 yaş için VIA destekli kişilik değerlendirmesi. İmza Güçleri, Gelişim Sütunları ve kişiselleştirilmiş gelişim aktivitelerini 15 dakika içinde belirler.</p>
        </div>
        <Link href="/tr/kisilik-degerlendirmesi" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Ücretsiz değerlendirmeyi başlat
        </Link>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Akademik Başarıyı En Güvenilir Biçimde Öngören 5 Karakter Gücü</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          24 VIA gücü nezaketten maneviyata uzanan geniş bir yelpazeyi kapsar. Ancak araştırmacılar özellikle akademik sonuçlara — notlar, başarı, uzun vadeli eğitim başarısı — baktığında, beş güç tutarlı biçimde en öngörücü olanlar olarak öne çıkar. Bu güçlerin üç farklı erdemi kapsadığı dikkat çekicidir: bu durum, akademik başarının salt &ldquo;çalışma becerileri&rdquo; özelliklerine indirgenemeyeceğini gösteriyor.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">1. Öz Denetim <span className="text-sm font-normal text-indigo-600 ml-2">Itidal</span></h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              <em>Psychological Science</em>&apos;da yayımlanan çığır açan bir çalışmada Duckworth ve Seligman (2005), öz disiplinin IQ&apos;dan daha iyi akademik performans öngördüğünü buldu; GPA, devamsızlık, ödev tamamlama ve ekran başında geçirilen zamandaki varyansın iki katını açıkladı. Bu bulgu o tarihten bu yana birçok kez tekrarlandı.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Bir çocukta öz denetim; hatırlatılmadan ödeve başlama, bir görev bitmeden dikkatin dağılmasına direniş ve zor bir konudan vazgeçmek yerine odağı koruma olarak kendini gösterir. Öz denetimi düşük bir çocuk tembel değildir — rakip dürtüleri yönetmede gelişimsel açıdan normal bir güçlük yaşıyor. Çalışmak istemek ile gerçekten çalışmak arasındaki uçurum bir motivasyon sorunu değil, düzenleyici bir sorundur.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">2. Öğrenme Sevgisi <span className="text-sm font-normal text-indigo-600 ml-2">Bilgelik</span></h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              Birden fazla ülkede okul çağı çocuklarındaki kişilik özelliklerini araştıran Park ve Peterson (2009), öğrenme sevgisinin akademik başarıyla en doğrudan ilişkili olduğunu buldu. Mekanizma basittir: bilgi edinmeyi içten ödüllendirici bulan bir çocuk gerekenden fazlasını okur, zor kavramlara gönüllü olarak geri döner ve yeni konulara direnç yerine katılımla yaklaşır.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Pratikte öğrenme sevgisi, kendisine bir şey anlatıldıktan sonra takip soruları soran, ödev olmasa bile belgesel izleyen veya ilgilendiği konulardaki gerçekleri olağanüstü ayrıntıda hatırlayan bir çocuk olarak görünür. Meraktan farklıdır: merak soruyu tetikler; öğrenme sevgisi yanıtın sürekli araştırılmasını sağlar.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">3. Azim <span className="text-sm font-normal text-indigo-600 ml-2">Cesaret</span></h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              Angela Duckworth&apos;un azim araştırması — azmi çaba sürekliliği ile ilgi tutarlılığının birleşimi olarak işlevselleştiren — boylamsal çalışmalarda azmin GPA, mezuniyet oranları ve uzun vadeli başarıyı öngördüğünü göstermiştir. <em>Journal of Personality and Social Psychology</em>&apos;deki 2007 tarihli makalesinde azmin, West Point&apos;te öğrenci tutma oranını Akademi&apos;nin kendi bileşik değerlendirmesinden daha iyi öngördüğü bulundu.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Bir çocukta azim; bir önceki gün çözemedikleri bir probleme es geçmek yerine geri dönmelerinde, bir projeyi asgari gerekliliklerden fazlasına taşımalarında ve olumsuz bir not veya başarısız bir girişim gibi aksaklıkların uzun süre çabayı sekteye uğratmamasında kendini gösterir. Azmi yüksek bir çocuk zorluğu daha çok sevmez; hayal kırıklığına karşı, göreve devam etmelerini sağlayan daha güçlü bir düzenleyici tepkiye sahiptir.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">4. Merak <span className="text-sm font-normal text-indigo-600 ml-2">Bilgelik</span></h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              Von Stumm, Hell ve Chamorro-Premuzic&apos;in (2011) <em>Perspectives on Psychological Science</em>&apos;daki meta-analizi, zihinsel merakın — &ldquo;aç zihnin&rdquo; — hem IQ&apos;dan hem de özenlilikten bağımsız, anlamlı ve bağımsız bir akademik başarı öngörücüsü olduğunu buldu. Yazarlar onu akademik performansın &ldquo;üçüncü sütunu&rdquo; olarak nitelendirdi.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Merak, bir çocuğun anlayışındaki boşluğu fark edip onu aktif olarak kapatmak istemesini sağlayan şeydir. Yüzeysel açıklamaları kabullenmek yerine &ldquo;bu neden böyle çalışıyor?&rdquo; diye sorma alışkanlığını yaratır. Meraklı çocuklar bilgiyi daha derin biçimde kodlar çünkü dikkatlerini yönlendirilmekle yetinmez, gerçekten meşgul ederler.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">5. Coşku <span className="text-sm font-normal text-indigo-600 ml-2">Cesaret</span></h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              Hayata enerji, heves ve tam bağlılıkla yaklaşmak olan coşku, okul katılımıyla güçlü biçimde ilişkilidir. Peterson, Ruch, Beermann, Park ve Seligman&apos;ın (2007) araştırması, coşkuyu yaş gruplarında yaşam doyumu ve akademik katılımla en tutarlı biçimde bağlantılı güçler arasında buldu. Coşku düzeyi yüksek bir çocuğun okuldan kopma olasılığı daha düşük, zorlu görevlere enerji yatırma olasılığı ise daha yüksektir.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Coşku aynı zamanda fiziksel koşullara en duyarlı güçlerden biridir. Uyku, egzersiz ve beslenmenin coşku üzerinde doğrudan, belgelenmiş etkileri vardır — bu da ebeveynlerin doğrudan öğretim yerine yaşam tarzı yoluyla bunu anlamlı biçimde etkileyebileceği anlamına gelir. Ders çalışma oturumundan önce yapılan yirmi dakikalık fiziksel aktivite dikkat dağıtıcı değil, hazırlıktır.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lise Öğrencileri İçin Karakter ve Kişilik Analizi Neden Kritik?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          14–17 yaş döneminde akademik baskı, sınav hazırlığı ve üniversite seçimi aynı anda yoğunlaşır. Bu dönemde yapılan çocuklarda kişilik ve karakter analizi, hangi alanlarda doğal olarak güçlü olunduğunu ve hangilerinde kasıtlı çalışmanın gerektiğini netleştirir. Azim ve öz denetim puanı düşük bir lise öğrencisi için bu bir etiket değil; sınav dönemine girmeden önce hedefli müdahale yapılabilecek somut bir haritadır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Araştırmanın Söylemediği Şey</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu beş gücü akademik öngörücüler olarak ortaya koyan araştırmalar, bunların doğuştan sabit, genetik olarak belirlenmiş veya çevre ve kasıtlı pratiğin erişemeyeceği olduğunu iddia etmez. Bu, ebeveynler için en önemli noktadır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Öz denetim, azim ve coşku özellikle çevre ve rutine karşı yüksek duyarlılık gösterir. Yetişkinlerin zorluk etrafında kullandığı çerçeveleme — &ldquo;bunu henüz öğrenemedin&rdquo; ile &ldquo;bunu yapamazsın&rdquo; — bir çocuğun ders çalışma ortamının yapısı, fiziksel aktivite ve yeterli uyku: tüm bunların kişilik özellikleri ifadesi üzerinde belgelenmiş etkileri vardır.
        </p>
        <Callout>
          <strong className="text-indigo-900">Pratik çıkarım:</strong> Çocuğunuzun mevcut kişilik özellikleri profilini bilmek, onu etiketlemekle ilgili değildir. Hedefli, kanıta dayalı yatırımın en büyük gelişimsel getiriyi nerede üreteceğini bilmekle ilgilidir — bir sınav döngüsü başlamadan önce, döngü içindeyken değil.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Her Güç İçin Bir Pratik Aktivite</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          Her aktivite, hedef gücün gerçek bir bağlamda düşük baskılı tekrarını oluşturmak için tasarlanmıştır. Değerlendirmeden önce iki hafta boyunca bir tanesini deneyin.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Öz Denetim — uygulama niyeti.</strong> Peter Gollwitzer&apos;ın araştırması, &ldquo;X olduğunda Y yapacağım&rdquo; yazmanın (örn. &ldquo;Akşam yemeğini bitirince telefonumdan önce 20 dakika ders kitabımı açacağım&rdquo;) genel niyetlere kıyasla çok daha güçlü bir uygulama ürettiğini göstermektedir. Her hafta başında çocuğunuzun ev ödevi için üç spesifik uygulama niyeti yazmasına yardım edin; hafta sonunda hangilerinin işe yaradığını gözden geçirin.
          </Bullet>
          <Bullet>
            <strong>Öğrenme Sevgisi — ansiklopedi gecesi.</strong> Haftada bir kez, çocuğunuzun gerçekten ilgisini çeken herhangi bir konuyu seçmesine izin verin — tarihi bir olay, bir spor rekoru, bir hayvan türü — ve 20 dakika istediği kadar derine okusun. Ödev yok, sınav yok. Amaç, kendi iyiliği için öğrenme alışkanlığını oluşturmaktır.
          </Bullet>
          <Bullet>
            <strong>Azim — &ldquo;henüz değil&rdquo; günlüğü.</strong> Çocuğunuzun üzerinde çalıştığı ama henüz ustalaşamadığı becerilerin ortak bir kaydını tutun. Her giriş şöyle okur: &ldquo;[Beceri] — henüz değil — son deneme: [tarih].&rdquo; Her hafta gözden geçirmek, devam eden çabayı başarısızlığın kanıtı değil standart durum olarak normalleştirir. Bu çerçeveleme doğrudan Carol Dweck&apos;in büyüme zihniyeti araştırmasından gelir.
          </Bullet>
          <Bullet>
            <strong>Merak — &ldquo;merak ediyorum&rdquo; kavanozu.</strong> Mutfak masasına kağıt parçalarıyla dolu bir kavanoz koyun. Gün içinde çocuğunuzun aklına bir soru geldiğinde, onu yazar ve kavanozu atar. Haftada bir, birlikte bir soru seçin ve 15 dakika gerçek bir cevap bulmak için harcayın. Merak, sorular can sıkıcı değil değerli olarak görüldüğünde büyür.
          </Bullet>
          <Bullet>
            <strong>Coşku — çalışmadan önce hareket.</strong> <em>Pediatrics</em>&apos;ta yayımlanan 2012 tarihli bir meta-analiz, bilişsel görevlerden önce kısa fiziksel aktivitenin okul çağı çocuklarında dikkati, işlem hızını ve yürütücü işlevi önemli ölçüde iyileştirdiğini doğruladı. Ders çalışma oturumundan önce yirmi dakika hareket — bir yürüyüş, bisiklet turu, beş dakika atlama — öğrenmeden dikkat dağıtıcı değildir. Hazırlıktır.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/kisilik-degerlendirmesi', tag: 'Değerlendirme', title: 'Ücretsiz VIA Kişilik Özellikleri Değerlendirmesi — 6–20 Yaş' },
            { href: '/tr/blog/cocugunuzun-guclu-zayif-yonleri-liseye-hazirlik', tag: 'Rehber', title: 'Güçlü ve Zayıf Yönler: Lise Hazırlık Rehberi' },
            { href: '/tr/blog/cocugunuzun-gizli-guclerini-kesfetmek-yeni-nesil-veli-rehberi', tag: 'Rehber', title: 'Çocuğunuzun Gizli Güçlerini Keşfedin: Veli Rehberi' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'dubai-lise-rehberi': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Dubai&apos;de lise çağındaki bir çocuk yetiştirmek, Türkiye&apos;deki sistemden köklü biçimde farklı bir eğitim ortamını anlamayı gerektirir. Yüzden fazla KHDA lisanslı okulun bulunduğu şehirde müfredat seçimi — GCSE, A Level, IB mi? — ve üniversite rotası her ailenin ayrı ayrı değerlendirmesi gereken bir karardır.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dubai&apos;de Lise Sistemi Nasıl İşler?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dubai&apos;de lise eğitimi KHDA (Bilgi ve İnsani Gelişim Kurumu) tarafından denetlenen özel uluslararası okullarda verilir. Devlet okulları büyük ölçüde Arapça eğitim verdiğinden expatriate aileler için tek pratik seçenek bu özel okullardır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          İngiliz sistemini esas alan okullarda lise şu kademe yapısını izler:
        </p>
        <ul className="space-y-2 mb-4">
          <Bullet><strong>Year 7–9 (11–14 yaş):</strong> Alt ortaokul; temel akademik yapının inşa edildiği yıllar.</Bullet>
          <Bullet><strong>Year 10–11 (14–16 yaş):</strong> GCSE sınav kademesi. Öğrenci 8–10 ders seçer ve iki yıl sonra GCSE sınavına girer.</Bullet>
          <Bullet><strong>Year 12–13 (16–18 yaş):</strong> Sixth Form / A Level kademesi. Öğrenci 3–4 A Level dersine odaklanır; bu sonuçlar üniversite kabulünün temelini oluşturur.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          IB müfredatı sunan okullarda ise IB Diploma Programı son iki yılı (16–18 yaş) kapsar ve A Level&apos;a alternatif olarak sunulur.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">GCSE, A Level mi IB mi? Türk Aileler İçin Karşılaştırma</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dubai&apos;deki lise öğrencileri için müfredat seçimi aynı zamanda bir üniversite stratejisi seçimidir. İki ana yol öne çıkmaktadır:
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-gray-200 px-4 py-2 text-left font-semibold text-gray-700">Kriter</th>
                <th className="border border-gray-200 px-4 py-2 text-left font-semibold text-gray-700">GCSE + A Level</th>
                <th className="border border-gray-200 px-4 py-2 text-left font-semibold text-gray-700">IB Diploma</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-200 px-4 py-2 font-medium">Yaş kademesi</td>
                <td className="border border-gray-200 px-4 py-2">14–18 (GCSE + A Level)</td>
                <td className="border border-gray-200 px-4 py-2">16–18 (sadece DP)</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-200 px-4 py-2 font-medium">UK üniversiteleri</td>
                <td className="border border-gray-200 px-4 py-2">Doğrudan, en güçlü yol</td>
                <td className="border border-gray-200 px-4 py-2">Kabul ediliyor, çoğu okul için yeterli</td>
              </tr>
              <tr>
                <td className="border border-gray-200 px-4 py-2 font-medium">ABD / Kanada üniversiteleri</td>
                <td className="border border-gray-200 px-4 py-2">Kabul ediliyor</td>
                <td className="border border-gray-200 px-4 py-2">Güçlü yol; AP gibi etki</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-200 px-4 py-2 font-medium">Türkiye YÖK denkliği</td>
                <td className="border border-gray-200 px-4 py-2">Mümkün; YÖS gerekebilir</td>
                <td className="border border-gray-200 px-4 py-2">Mümkün; YÖS gerekebilir</td>
              </tr>
              <tr>
                <td className="border border-gray-200 px-4 py-2 font-medium">Ders yükü</td>
                <td className="border border-gray-200 px-4 py-2">Derinlemesine uzmanlaşma (3–4 ders)</td>
                <td className="border border-gray-200 px-4 py-2">Geniş program (6 ders + TOK/EE/CAS)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          Belirli bir ülkedeki tek bir üniversite programını hedefleyen öğrenciler için A Level genellikle daha temiz bir yol sunar. Hedef esnek tutulacaksa ya da ABD + Avrupa seçenekleri açık bırakılacaksa IB daha geniş bir kapsam sağlar.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dubai&apos;de Lise İçin Okul Seçimi: KHDA Derecelendirmesi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          KHDA, Dubai&apos;deki özel okulları her yıl denetler ve beş kademede derecelendirir: <strong>Outstanding (Üstün)</strong>, Very Good (Çok İyi), Good (İyi), Acceptable (Kabul Edilebilir) ve Weak (Zayıf). Bu derecelendirme, okul seçiminde kullanılabilecek en güvenilir kamuya açık kaynaktır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Outstanding kategorisindeki ve İngiliz / IB müfredatı sunan lise okullarına örnekler:
        </p>
        <ul className="space-y-2 mb-4">
          <Bullet>GEMS Wellington International School — İngiliz müfredatı, geniş lise programı</Bullet>
          <Bullet>Jumeirah English Speaking School (JESS) — İngiliz müfredatı</Bullet>
          <Bullet>Dubai College — İngiliz müfredatı, 6. sınıftan itibaren kabul</Bullet>
          <Bullet>Repton School Dubai — İngiliz müfredatı, boarding seçeneği</Bullet>
          <Bullet>GEMS World Academy — IB Diploma ve MYP müfredatı</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Derecelendirmeler yıllık güncellenir. Güncel listeye KHDA&apos;nın resmi sitesinden ulaşılabilir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dubai Lisesinden Türkiye ve İngiltere&apos;de Üniversite</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dubai&apos;deki bir liseden A Level veya IB Diploma ile mezun olan öğrencinin önünde birkaç farklı yol vardır:
        </p>
        <ul className="space-y-2 mb-6">
          <Bullet><strong>UK üniversiteleri:</strong> UCAS üzerinden doğrudan başvuru. A Level sonuçları Temmuz&apos;da açıklanır; koşullu teklifler genellikle o yılın başında alınır.</Bullet>
          <Bullet><strong>Türkiye:</strong> YÖK&apos;e denklik başvurusu yapılır. Çoğu durumda YÖS sınavına girmek de beklenir. Süreç 1–3 ay sürebilir; Türk Konsolosluğu veya YÖK&apos;ün yurt dışı birimi ilk başvuru noktasıdır.</Bullet>
          <Bullet><strong>ABD / Kanada:</strong> Common App veya doğrudan üniversite başvurusu. IB Diploma özellikle ABD&apos;de tanınırlığı yüksek bir yeterlilik olarak kabul görür.</Bullet>
          <Bullet><strong>Hollanda / Avrupa:</strong> Birçok Hollanda üniversitesi İngilizce programları için A Level ve IB kabul eder; ek olarak ülkeye özgü dil şartı aranabilir.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dubai&apos;deki Lise Öğrencisinin Akademik Seviyesini Ölçmek</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dubai&apos;de okul notu, müfredattan müfredata ve okuldan okula önemli ölçüde farklılaşabilir. Bir öğrencinin GCSE veya IB sürecine ne kadar hazır olduğunu, uluslararası standartlarla kıyaslamalı olarak ölçmek için okul notu dışında bağımsız bir referans noktası faydalıdır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sözel akıl yürütme, sayısal akıl yürütme ve görsel-uzamsal beceri alanlarındaki adaptif değerlendirmeler bu boşluğu doldurabilir: okul müfredatından bağımsız olarak bilişsel potansiyeli ölçer ve öğrencinin dünya genelindeki konumunu gösterir.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/tr/blog/dubai-egitim-sistemi-rehberi', tag: 'Rehber', title: 'Dubai\'de Lise ve Eğitim Sistemi: Türk Aileler için Kapsamlı Rehber' },
            { href: '/tr/blog/a-level-programlari-nedir', tag: 'Rehber', title: 'A Level Programları Nedir? İngiltere\'de Lise Son Sınıf Rehberi' },
            { href: '/tr/akademik-degerlendirme', tag: 'Değerlendirme', title: 'Ücretsiz Akademik Değerlendirme — Uluslararası Kıyaslama' },
            { href: '/tr/blog/cocugunuz-dunyada-nerede-duruyor', tag: 'Rehber', title: 'Çocuğunuz Dünya Genelinde Nerede Duruyor?' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'map-testi-nedir': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        <strong>MAP testi (NWEA MAP Growth)</strong>, öğrencinin gerçek akademik düzeyini ölçen adaptif bir sınavdır: her soru bir önceki yanıta göre ayarlanır, sonuç 100–300 arası bir RIT puanıyla ifade edilir. Güz dönemi ortalamaları: 5. sınıf mat RIT {mathRit(5, 50)}, okuma {readingRit(5, 50)}; 10. sınıf mat {mathRit(10, 50)}, okuma {readingRit(10, 50)}. Çocuğunuzun okulu MAP yaptırıyor ve puanı anlamlandırmak istiyorsanız — ya da MAP, PISA ve CAT4 arasındaki farkı merak ediyorsanız — bu rehber her iki soruyu da yanıtlar.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">MAP Testi Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP (Measures of Academic Progress), NWEA (Northwest Evaluation Association) tarafından geliştirilen adaptif bir akademik değerlendirme sistemidir. 1977&apos;den bu yana geliştirilen sistem, bugün dünya genelinde 10.000&apos;den fazla okulda, 12 milyon&apos;u aşkın öğrenciye uygulanmaktadır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          &ldquo;Adaptif&rdquo; kelimesi burada kritik: her soru bir önceki yanıta göre ayarlanır. Doğru yanıtladığınızda bir sonraki soru zorlaşır; yanlış yanıtladığınızda kolaylaşır. Sistem, sabit zorlukta 40 soruluk bir testten çok daha az soruyla çocuğun gerçek öğrenme düzeyini hassas biçimde belirler.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP Growth üç temel alanı ölçer: <strong>Matematik</strong>, <strong>Okuma Okuryazarlığı</strong> ve <strong>Dil Kullanımı</strong>. Bazı okullarda fen bilgisi modülü de uygulanmaktadır. Yılda 2–3 kez yapıldığında öğrencinin büyüme hızını takip etmek mümkün olur.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">RIT Puanı Nasıl Okunur?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP testinin çıktısı RIT (Rasch Unit) puanıdır. Yaklaşık 100–300 arasında değişen bu ölçek eşit aralıklıdır: bir sonraki RIT puanına ulaşmak her seviyede aynı miktarda öğrenme gerektirmektedir.
        </p>
        <div className="overflow-x-auto my-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-50">
                <th className="border border-gray-200 px-4 py-2 text-left font-semibold">Sınıf Düzeyi</th>
                <th className="border border-gray-200 px-4 py-2 text-left font-semibold">Tipik Matematik RIT</th>
                <th className="border border-gray-200 px-4 py-2 text-left font-semibold">Tipik Okuma RIT</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-200 px-4 py-2">1. Sınıf</td><td className="border border-gray-200 px-4 py-2">{mathRit(1, 50)}</td><td className="border border-gray-200 px-4 py-2">{readingRit(1, 50)}</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">3. Sınıf</td><td className="border border-gray-200 px-4 py-2">{mathRit(3, 50)}</td><td className="border border-gray-200 px-4 py-2">{readingRit(3, 50)}</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2">5. Sınıf</td><td className="border border-gray-200 px-4 py-2">{mathRit(5, 50)}</td><td className="border border-gray-200 px-4 py-2">{readingRit(5, 50)}</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">8. Sınıf</td><td className="border border-gray-200 px-4 py-2">{mathRit(8, 50)}</td><td className="border border-gray-200 px-4 py-2">{readingRit(8, 50)}</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2">10. Sınıf</td><td className="border border-gray-200 px-4 py-2">{mathRit(10, 50)}</td><td className="border border-gray-200 px-4 py-2">{readingRit(10, 50)}</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          RIT ölçeğinin önemli özelliği: sınıftan bağımsızdır. 5. sınıfta 224 alan bir öğrenci ile 8. sınıfta 224 alan öğrenci aynı beceri düzeyindedir. Bu, hangi ülkede, hangi okulda olursanız olun karşılaştırılabilir bir kıyas noktası sağlar.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">MAP, PISA ve CAT4 Arasındaki Fark</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Her üçü de madde tepki teorisi (IRT) altyapısını kullanır ancak farklı amaçlara hizmet eder:
        </p>
        <div className="overflow-x-auto my-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-50">
                <th className="border border-gray-200 px-4 py-2 text-left font-semibold">Özellik</th>
                <th className="border border-gray-200 px-4 py-2 text-left font-semibold">MAP Growth</th>
                <th className="border border-gray-200 px-4 py-2 text-left font-semibold">PISA</th>
                <th className="border border-gray-200 px-4 py-2 text-left font-semibold">CAT4</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-200 px-4 py-2">Amaç</td><td className="border border-gray-200 px-4 py-2">Bireysel büyüme takibi</td><td className="border border-gray-200 px-4 py-2">Ülke karşılaştırması</td><td className="border border-gray-200 px-4 py-2">Bilişsel potansiyel</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">Yaş</td><td className="border border-gray-200 px-4 py-2">K–12</td><td className="border border-gray-200 px-4 py-2">15 yaş</td><td className="border border-gray-200 px-4 py-2">6–17 yaş</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2">Uygulama sıklığı</td><td className="border border-gray-200 px-4 py-2">Yılda 2–3 kez</td><td className="border border-gray-200 px-4 py-2">3 yılda bir</td><td className="border border-gray-200 px-4 py-2">Okul kararı</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">Puan tipi</td><td className="border border-gray-200 px-4 py-2">RIT (100–300)</td><td className="border border-gray-200 px-4 py-2">Yüzdelik dilim</td><td className="border border-gray-200 px-4 py-2">Standard age score</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2">Erişim</td><td className="border border-gray-200 px-4 py-2">Okul lisansı</td><td className="border border-gray-200 px-4 py-2">Seçilen okullar</td><td className="border border-gray-200 px-4 py-2">Okul lisansı</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP ve CAT4&apos;ün bireysel erişimi okul lisansına bağlı olduğundan, Türkiye&apos;deki veya uluslararası okulda olmayan aileler için doğrudan kullanım mümkün değildir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">MAP Testi Türkiye&apos;de Nerede Uygulanır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP testi Türkiye&apos;de devlet okulu müfredatına entegre değildir. Çoğunlukla şu okul türlerinde kullanılır:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
          <li>ABD veya Kanada müfredatı uygulayan uluslararası özel okullar</li>
          <li>IB (Uluslararası Bakalorya) programı yürüten okullar</li>
          <li>Dubai, Londra veya diğer ülkelerdeki uluslararası Türk okulları</li>
          <li>NWEA ile kurumsal anlaşması olan bazı büyük özel okullar</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuzun okulu MAP uygulaması yapıyorsa, sonuçları ebeveyn portalı üzerinden görüntüleyebilirsiniz. NWEA, her norm tablosunu yayımladığında (en son 2025 normları) puan karşılaştırmaları otomatik olarak yenilenir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzun MAP Düzeyini Ücretsiz Nasıl Anlarsınız?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuzun okulu MAP uygulamıyorsa veya siz bağımsız bir karşılaştırma noktasına ihtiyaç duyuyorsanız, aynı IRT metodolojisini kullanan bir adaptif değerlendirme iyi bir alternatiftir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry&apos;nin ücretsiz değerlendirmesi; sözel akıl yürütme, sayısal akıl yürütme, matematik ve İngilizce alanlarını MAP ile aynı adaptif test (CAT) ve IRT çerçevesinde ölçer. Sonuçlar PISA, CAT4 ve NWEA MAP ölçekleriyle uyumlu uluslararası normlara göre yüzdelik dilimlere dönüştürülür. 6–17 yaş için uygundur, kayıt gerekmez ve bir saatten kısa sürer.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
        {[
          { href: '/tr/blog/pisa-nedir-cocugunuz-nasil-hazirlanir', tag: 'PISA', title: 'PISA Nedir? 2026 Güncel Rehber' },
          { href: '/tr/blog/cocugunuzun-akademik-seviyesi-nasil-olculur', tag: 'Değerlendirme', title: 'Çocuğunuzun Akademik Seviyesi Nasıl Ölçülür?' },
          { href: '/tr/blog/cocugunuzun-guclu-zayif-yonleri-liseye-hazirlik', tag: 'Rehber', title: 'Çocuğun Güçlü ve Zayıf Yönleri Nasıl Belirlenir?' },
          { href: '/tr/akademik-degerlendirme', tag: 'Değerlendirme', title: 'Ücretsiz Adaptif Değerlendirme — PISA & MAP Uyumlu' },
        ].map((link) => (
          <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
            <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
            <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
          </Link>
        ))}
      </section>
    </>
  ),

  'how-to-improve-map-reading-score': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        MAP Okuma konusundaki tavsiyelerin büyük çoğunluğu kullanışsız derecede geneldir: &ldquo;daha fazla oku,&rdquo;
        &ldquo;kelime dağarcığını geliştir,&rdquo; &ldquo;okuduğunu anlama çalış.&rdquo; Bu rehber daha somuttur.
        MAP Okuma&apos;nın gerçekte neyi ölçtüğünü, NWEA araştırmalarının sonuçları etkilediğini gösterdiği müdahaleleri
        ve her sınıf düzeyinde neler yapılması gerektiğini ele alır — hedef, 12–16 haftalık süreçte çocuğunuzun
        RIT puanını 4–8 puan artırmaktır.
      </p>
      <p className="text-sm text-gray-500 mb-6">
        Önce MAP Okuma kıyaslamalarına mı ihtiyacınız var? Ortalama RIT puanları ve yüzdelik dilim karşılıkları için{' '}
        <Link href="/tr/blog/nwea-map-puanlari-aciklamasi" className="text-indigo-600 hover:underline">
          sınıf düzeyine göre NWEA MAP puanları rehberimize
        </Link>{' '}
        göz atın. Matematik stratejileri için{' '}
        <Link href="/tr/blog/nwea-map-matematik-puani-nasil-yukseltilir" className="text-indigo-600 hover:underline">
          MAP Matematik puanı nasıl yükseltilir
        </Link>{' '}
        yazısını inceleyin.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">MAP Okuma Gerçekte Neyi Ölçer?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP Okuma üç ana beceri alanını kapsar — çocuğunuzun hangi alanda zorlandığını anlamak,
          puanı verimli biçimde yükseltmenin ilk adımıdır.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Beceri alanı</th>
                <th className="text-left p-4 font-semibold text-gray-700">Kapsam</th>
                <th className="text-left p-4 font-semibold text-gray-700">Ağırlık kazandığı RIT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Edebi metin', 'Hikâye unsurları, karakter motivasyonu, tema, mecazi dil, bakış açısı', 'RIT 170–200'],
                ['Bilgilendirici metin', 'Ana fikir, metin yapısı, yazarın amacı, kanıt ve iddialar', 'RIT 195–220'],
                ['Kelime dağarcığı', 'Bağlamda kelimeler, akademik dil, kelime ilişkileri, çağrışım', 'Tüm düzeyler; RIT 200+ en yoğun'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-semibold text-indigo-700">{row[0]}</td>
                  <td className="p-4 text-gray-600 text-xs leading-relaxed">{row[1]}</td>
                  <td className="p-4 text-gray-500 text-xs">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Callout>
          <strong className="text-indigo-900">En kritik bulgu:</strong> RIT 200&apos;ün üzerinde,
          metinde doğrudan belirtilmeyen sonuçlar çıkarmayı gerektiren çıkarım soruları testin en
          büyük bölümünü oluşturur. Akıcı okuyabilen ancak güvenilir çıkarım yapamayan öğrenciler,
          okuma hacminden bağımsız olarak RIT 200–215 aralığında takılıp kalır.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lexile Yöntemi: Doğru Düzeyde Okumak</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          NWEA RIT puanları, metin zorluğunu ölçmek için kullanılan Lexile ölçeğiyle doğrudan örtüşür.
          Çocuğunuzu doğru Lexile düzeyinde okutmak, MAP Okuma gelişimini desteklemek için muhtemelen
          bir ebeveynin yapabileceği en somut şeydir.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-4">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">MAP Okuma RIT</th>
                <th className="text-left p-4 font-semibold text-gray-700">Yaklaşık Lexile aralığı</th>
                <th className="text-left p-4 font-semibold text-gray-700">Gelişim okuma bölgesi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['170–185', '200–500L', '400–600L — erken bölümlü kitaplar, çözülebilir seriler'],
                ['185–200', '500–700L', '700–800L — orta seviye kurgu, temel kurgusal olmayan'],
                ['200–215', '700–900L', '900–1000L — YA kurgusal olmayan, yaşa uygun edebi metinler'],
                ['215–225', '900–1100L', '1050–1200L — ortaokul kurgusal olmayanı, klasikler'],
                ['225+', '1100L+', '1200–1400L — AP düzeyi kurgusal olmayan, birincil kaynaklar'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-mono font-semibold text-indigo-700">{row[0]}</td>
                  <td className="p-4 text-gray-600">{row[1]}</td>
                  <td className="p-4 text-gray-500 text-xs leading-relaxed">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          Gelişim okuma bölgesi, çocuğunuzun mevcut bağımsız düzeyinin 100–200 Lexile üzerindedir.
          Yalnızca mevcut düzeyde okumak okuma becerisini korur ama ilerletmez. NWEA&apos;nın test
          sonrasında gönderdiği aile raporunda genellikle bir Lexile aralığı bulunur — kitap ve
          kurgusal olmayan makale seçiminde bu aralıktan yararlanın.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Pratik araçlar:</strong> Newsela, kurgusal olmayan makaleleri belirli bir Lexile
          düzeyine göre uyarlar; ebeveynler tam doğru zorluk düzeyinde makale bulabilir. CommonLit
          ise yerleşik okuduğunu anlama soruları olan edebi ve bilgilendirici metinler sunar. Her
          ikisi de ücretsizdir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Kelime Dağarcığı: En Yüksek Kaldıraç Etkili Müdahale</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP Okuma kelime soruları, Katman 2 akademik kelimeleri kullanır — farklı derslerde
          karşılaşılan ve okulda nadiren doğrudan öğretilen{' '}
          <em>çıkarım yapmak, sentezlemek, belirsiz, paradoks, çelişmek, nüans</em> gibi sözcükler.
          RIT 205&apos;teki öğrencileri RIT 215&apos;tekilerden ayıran da bu kelimelerdir.
        </p>
        <h3 className="text-lg font-bold text-gray-900 mb-3">Neden morfoloji kelime listelerinden daha etkilidir?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Haftada 20 kelime ezberlemek verimsizdir. Latince kökü{' '}
          <strong>cred</strong> (inanmak) öğrenen bir çocuk <em>credible, incredible, credential,
          discredit, accredit</em> kelimelerini çözebilir — tek bir kökle beş kelime kazanılır.
          Haftada bir kök, gerçek okuma örnekleriyle öğretildiğinde haftalık kartlara göre çok
          daha etkilidir.
        </p>
        <div className="rounded-xl bg-gray-50 border border-gray-100 p-5 mb-4">
          <p className="font-semibold text-gray-900 mb-3 text-sm">Sınıf düzeyine göre öğretilmesi gereken yüksek değerli kökler</p>
          <div className="space-y-2">
            {[
              ['3.–4. sınıf', 'ön-, ye-, -siz, -lık, -sallık — yüzlerce yaygın kelimeyi açar'],
              ['5.–6. sınıf', 'mikro-, makro-, -loji, aşırı-, ara- — akademik ve bilim kelime dağarcığı'],
              ['7.–8. sınıf', 'Latince kökler: rupt, dict, ject, tract, scrib — Katman 2 akademik kelime dağarcığını açar'],
              ['9. sınıf+', 'Yunanca kökler: chron, graph, logy, phon, bio — ileri akademik ve sınav kelime dağarcığını açar'],
            ].map(([grade, roots]) => (
              <div key={grade} className="flex gap-3">
                <span className="text-xs font-semibold text-indigo-600 w-24 shrink-0 pt-0.5">{grade}</span>
                <span className="text-sm text-gray-600">{roots}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çıkarım Becerisi Geliştirme</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çıkarım, RIT 200 üzerindeki MAP Okuma&apos;da en sık test edilen beceridir — ve tipik
          okuduğunu anlama çalışmalarının en yetersiz kaldığı alandır. Standart sorular
          &ldquo;hikâyede ne oldu?&rdquo; diye sorarken MAP çıkarım soruları &ldquo;metnin doğrudan
          belirtmediği ama çıkarılabilecek şey nedir?&rdquo; diye sorar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çıkarımı geliştirmenin en etkili yolu, yazılı alıştırmalar değil, sesli okuma sırasında
          yapılan yapılandırılmış konuşmalardır. <strong>QAR yöntemi</strong> (Soru-Cevap İlişkisi),
          çocuklara cevabın nerede bulunduğuna göre soruları sınıflandırmayı öğretir:
          &ldquo;tam orada&rdquo; (gerçek), &ldquo;düşün ve ara&rdquo; (metin içi çıkarım) ya da
          &ldquo;kendi başıma&rdquo; (arka plan bilgisi). Ortak okuma seanslarında haftada iki-üç
          kez 10 dakika QAR pratiği yapmak, MAP Okuma&apos;nın gerektirdiği üstbilişsel farkındalığı
          geliştirir.
        </p>
        <Callout>
          <strong className="text-indigo-900">Evde geliştirilebilecek basit bir çıkarım alışkanlığı:</strong>{' '}
          herhangi bir metni birlikte okuduktan sonra &ldquo;Yazar doğrudan söylemeden anlatmak
          istediği neydi?&rdquo; diye sorun. Cevabı vermeyin — çocuğunuzun sesli düşünmesini
          bekleyin. Tutarlı biçimde uygulanan bu tek soru, çoğu çalışma kitabı alıştırmasından
          daha fazla çıkarım becerisi geliştirir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Gerçekçi Gelişim Nasıl Görünür?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okuma kazanımları kısa vadede matematik kazanımlarından daha yavaştır; çünkü birikmiş
          kelime dağarcığına ve şemaya dayanır. Hedefli çalışmayla 12–16 haftalık pencerede
          tipik gelişim:
        </p>
        <div className="space-y-3 mb-6">
          {[
            ['İlkokul (RIT 175–205)', 'Yılda 4–8 RIT puanı; doğru Lexile düzeyinde günlük okuma ve morfoloji çalışmasıyla'],
            ['Ortaokul (RIT 205–220)', 'Yılda 3–6 RIT puanı; kelime dağarcığı ve çıkarım çalışması temel kaldıraçlardır'],
            ['Lise (RIT 220+)', 'Yılda 2–4 RIT puanı; kazanımlar kurgusal olmayan metin maruziyeti ve analitik okumadan gelir'],
          ].map(([level, gain]) => (
            <div key={level} className="flex gap-4 p-4 border border-gray-100 rounded-xl">
              <span className="font-semibold text-indigo-700 text-sm w-48 shrink-0">{level}</span>
              <span className="text-sm text-gray-600 leading-relaxed">{gain}</span>
            </div>
          ))}
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP Matematik geliştirme stratejileri için{' '}
          <Link href="/tr/blog/nwea-map-matematik-puani-nasil-yukseltilir" className="text-indigo-600 hover:underline">
            çocuğunuzun MAP Matematik puanını nasıl yükseltirsiniz
          </Link>{' '}
          yazısına bakın.
        </p>
      </section>
    </>
  ),

  'how-to-improve-map-math-score': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        MAP Matematik çalışmaları tahmin edilebilir bir nedenle başarısız olur: ebeveynler ve
        öğretmenler yanlış düzeyde pratik yaptırır. RIT 218 alan 5. sınıf öğrencisinin 5. sınıf
        değil 7. sınıf içeriğine ihtiyacı vardır — ama evdeki çalışmaların büyük bölümü çocuğun
        zaten bildiği sınıf düzeyi çalışma kâğıtlarına dayanır. Bu rehber, nerede hedef almanız
        gerektiğini, her RIT bandındaki en yaygın engellerin neler olduğunu ve puanı gerçekten
        hareket ettiren bir planın nasıl oluşturulacağını açıklar.
      </p>
      <p className="text-sm text-gray-500 mb-6">
        Çocuğunuzun RIT puanının ne anlama geldiğinden emin değil misiniz?{' '}
        <Link href="/tr/blog/nwea-map-puanlari-aciklamasi" className="text-indigo-600 hover:underline">
          NWEA MAP puanları açıklama rehberimizle
        </Link>{' '}
        başlayın. Okuma stratejileri için{' '}
        <Link href="/tr/blog/nwea-map-okuma-puani-nasil-yukseltilir" className="text-indigo-600 hover:underline">
          MAP Okuma puanı nasıl yükseltilir
        </Link>{' '}
        yazısına bakın.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">MAP Matematik Gerçekte Neyi Ölçer?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP Matematik dört içerik alanından yararlanır ve puan arttıkça bu alanların dağılımı
          değişir. Çocuğunuzu hangi alanın engellediğini anlamak, genel pratikten çok daha
          işlevseldir.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Alan</th>
                <th className="text-left p-4 font-semibold text-gray-700">Temel beceriler</th>
                <th className="text-left p-4 font-semibold text-gray-700">Yoğun RIT aralığı</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['İşlemler ve Cebirsel Düşünme', 'Hesaplama, denklemler, sözel problemler, örüntüler', 'Tüm düzeyler'],
                ['Sayı ve İşlemler', 'Kesirler, ondalık sayılar, oranlar, orantılar, sayı duyusu', 'RIT 185–225'],
                ['Ölçme ve Veri', 'Geometri, istatistik, grafik, alan/hacim', 'RIT 195–220'],
                ['Gerçek ve Karmaşık Sayılar', 'Tam sayılar, rasyonel sayılar, fonksiyonlar, ileri cebir', 'RIT 220+'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-semibold text-indigo-700 text-xs">{row[0]}</td>
                  <td className="p-4 text-gray-600 text-xs leading-relaxed">{row[1]}</td>
                  <td className="p-4 text-gray-500 text-xs font-mono">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP Matematik her düzeyde iki tür düşünmeyi ölçer:{' '}
          <strong>işlemsel akıcılık</strong> (çocuğunuz doğru hesaplama yapabiliyor mu?) ve{' '}
          <strong>kavramsal akıl yürütme</strong> (çocuğunuz yeni bir duruma matematiksel düşünmeyi
          uygulayabiliyor mu?). Evdeki çalışmaların büyük bölümü hesaplamaya aşırı odaklanır. MAP
          bu ikisini neredeyse eşit ağırlıkta değerlendirir — işlemleri hızlı yapabilen ama alışılmamış
          bir problemde akıl yürütemeyen bir çocuk, pratik hacminden bağımsız olarak bir noktada
          takılır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">RIT Merdiveni: Her Düzeyde Öğrencileri Engelleyen Nedir?</h2>

        <h3 className="text-lg font-bold text-gray-900 mb-3">RIT 185 altı: Sayı duyusu ve temel işlem akıcılığı</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu düzeydeki öğrenciler temel aritmetiği inşa ediyor. Engel genellikle şu iki şeyden
          biridir: zayıf basamak değeri anlayışı ya da temel işlem akıcılığı eksikliği (toplama
          ve çıkarma otomatik değil). <strong>Müdahale:</strong> sayı doğrusu çalışması, basamak
          değeri için onluk bloklar ve zamanlamalı ama düşük stresli temel işlem pratiği (günde
          3–5 dakika, maraton seanslar değil). Reflex Math ve benzeri uygulamalar yalnızca
          doğruluğa değil otomatikleşmeye kalibre edilmiş uyarlanabilir pratik sunar.
        </p>

        <h3 className="text-lg font-bold text-gray-900 mb-3">RIT 185–205: Çarpma ve kesir geçişi</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu düzeydeki öğrencilerin temel aritmetiği vardır ama aynı anda iki engelle karşılaşır:
          çarpma akıcılığı ve kesir girişi. Çok basamaklı çarpma hataları kesir hatalarına,
          kesir hataları oran hatalarına yol açar. Çarpma otomatikleşmesini önce çözmek —
          böylece bilişsel kapasite kesirler için serbest kalır — doğru sıradır. Kesir girişi,
          herhangi bir işlem algoritmasından önce görsel modellerle (kesir çubukları, alan
          modelleri) yapılmalıdır.
        </p>

        <h3 className="text-lg font-bold text-gray-900 mb-3">RIT 205–220: Kesir engeli</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Öğrencilerin çoğunun takıldığı yer burasıdır. NWEA öğrenme süreci verileri, kesir
          işlemleri, denklik ve oran/orantı sorularının tam olarak bu aralıkta yoğunlaştığını
          göstermektedir. Kesirleri işlemsel olarak anlayan (½ ile bölme için &ldquo;çevir ve
          çarp&rdquo;ı uygulayabilen) ama kavramsal olarak anlamayan (½&apos;ye bölmenin neden
          daha büyük bir sayı verdiğini açıklayamayan) öğrenci bu banttaki MAP sorularında
          tutarsız biçimde zorlanır.
        </p>
        <Callout>
          <strong className="text-indigo-900">RIT 205–215&apos;te takılan öğrenciler için en iyi müdahale:</strong>{' '}
          herhangi bir işlemi yeniden sunmadan önce iki-üç haftalık kavramsal kesir çalışması —
          görsel kesir modelleri, sayı doğruları ve gerçek dünya oran problemleri. Khan Academy&apos;nin
          5. ve 6. sınıf kesir üniteleri bunun için en verimli ücretsiz kaynaktır.
        </Callout>

        <h3 className="text-lg font-bold text-gray-900 mb-3">RIT 215–225: Orantısal akıl yürütme</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Buradaki kavramsal geçiş, toplamsal düşünceden (&ldquo;ne kadar fazla?&rdquo;) çarpımsal
          düşünceye (&ldquo;kaç kat?&rdquo;) doğrudur. Oranlarla, birim oranlarla ve yüzde
          değişimiyle akıcı biçimde çalışamayan öğrenciler RIT 218–222&apos;de bir tavana çarpar.
          Cebir hazırlığı da gelişimin kaldıracı haline gelir: öğrencilerin yalnızca sayılarla
          hesaplamak yerine matematiksel ilişkileri değişkenlerle ifade etmesi gerekir.
        </p>

        <h3 className="text-lg font-bold text-gray-900 mb-3">RIT 225+: Cebirsel akıl yürütme ve fonksiyonlar</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu düzeyde işlemsel akıcılık artık kısıtlayıcı etken değildir — öğrencilerin soyut
          ilişkiler üzerinde akıl yürütmesi gerekir. Doğrusal denklemler, eğim, denklem sistemleri
          ve fonksiyon gösterimi baskın konular. Cebirsel akıl yürütme geliştirmeden işlemleri
          ezberleyen öğrenciler burada tutarsız puan alır. Çözüm, verilen bir denklemden işlem
          yapmak değil, gerçek dünya bağlamlarından denklem kurmayı gerektiren problem çözme
          pratiğidir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sözel Problemler: En Az Değer Verilen Pratik Türü</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP Matematik soruları neredeyse her zaman sözel problem ya da bağlamsal biçimde sunulur —
          soyut hesaplama olarak nadiren. Yalnızca hesaplama alıştırması yapan bir çocuk, gerçek
          dünya bağlamından matematiksel yapıyı çıkarmakta zorlandığı için işlemsel becerisinin
          hak ettiğinden çok daha düşük puan alır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En etkili sözel problem pratiği, <strong>problem kurulumunu</strong> ayrı bir beceri
          olarak ele alır: herhangi bir şey hesaplamadan önce hangi işlemin gerektiğini, hangi
          bilgilerin verildiğini ve neyin sorulduğunu belirlemek. Faydalı bir alışkanlık, çocuğunuzdan
          hesaplamadan önce denklemi yazmasını istemek ve yalnızca hesaplamanın doğruluğunu değil,
          denklemin problemi yansıtıp yansıtmadığını kontrol etmektir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">RIT Bandına Göre Kaynaklar</h2>
        <div className="space-y-3 mb-6">
          {[
            ['RIT 185 altı', 'Reflex Math (temel işlem akıcılığı), Khan Academy 2.–3. sınıf, onluk blok manipülatifler'],
            ['RIT 185–205', 'Khan Academy 4.–5. sınıf, Zearn (görsel kesir modelleri), çarpma akıcılığı uygulamaları'],
            ['RIT 205–220', 'Khan Academy 5.–7. sınıf (kesirler/oranlar), NWEA Öğrenme Sürekliliği + Khan çapraz tablo, IXL 6.–7. sınıf'],
            ['RIT 220–230', 'Khan Academy 7.–8. sınıf, Art of Problem Solving Giriş serisi, DeltaMath'],
            ['RIT 230+', 'Art of Problem Solving, AMC 8/10 geçmiş sınav soruları (problem çözme akıl yürütmesi), Khan 8.–9. sınıf'],
          ].map(([band, resources]) => (
            <div key={band} className="flex gap-4 p-4 border border-gray-100 rounded-xl">
              <span className="font-mono font-semibold text-indigo-700 text-xs w-28 shrink-0 pt-0.5">{band}</span>
              <span className="text-sm text-gray-600 leading-relaxed">{resources}</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-500 mb-4">
          <strong>Khan Academy hizalama notu:</strong> Khan Academy sınıf düzeyleri MAP sınıf
          eşdeğerlerine karşılık gelir, RIT puanlarına değil. 5. sınıfta RIT 218 alan öğrenci,
          5. sınıf değil Khan Academy 7.–8. sınıf içeriğini kullanmalıdır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">12 Haftalık Gelişim Planı Oluşturma</h2>
        <div className="space-y-3 mb-4">
          {[
            ['1.–2. hafta', 'Tanı: Çocuğunuzun MAP alt test puanlarını alana göre araştırın. En zayıf alanı belirleyin. NWEA Öğrenme Sürekliliği\'nde RIT bandını bulun.'],
            ['3.–6. hafta', 'Engel çalışması: Belirlenen temel beceri açığını giderin (kesirler, orantısal akıl yürütme, cebirsel kurulum) — günde 20–30 dakika. Önce görsel modeller, sonra işlemler.'],
            ['7.–10. hafta', 'Sözel problem pratiği: Aynı beceri alanını sözel problem bağlamlarında uygulayın. Çocuktan hesaplamadan önce denklemi yazmasını isteyin.'],
            ['11.–12. hafta', 'Karışık pratik: Bitişik RIT bantlarından becerileri dahil edin. Zamanlamalı ama düşük stresli karışık tekrar. Devam eden hataları ilerlemeden önce kavramsal olarak gözden geçirin.'],
          ].map(([week, detail]) => (
            <div key={week} className="flex gap-4 p-5 border border-gray-100 rounded-xl">
              <div className="text-indigo-600 font-bold text-sm w-28 shrink-0 pt-0.5">{week}</div>
              <p className="text-sm text-gray-600 leading-relaxed">{detail}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          Okuma geliştirme stratejileri için{' '}
          <Link href="/tr/blog/nwea-map-okuma-puani-nasil-yukseltilir" className="text-indigo-600 hover:underline">
            çocuğunuzun MAP Okuma puanını nasıl yükseltirsiniz
          </Link>{' '}
          yazısına bakın.
        </p>
      </section>
    </>
  ),

  'cocugum-sinif-duzeyinde-mi': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        &ldquo;Sınıf düzeyi&rdquo; kavramı, pek çok ebeveynin sandığından çok daha belirsizdir.
        Çoğu okul bu terimi tanımlamamakta ya da yalnızca yerel standartlara göre kullanmaktadır.
        Bu rehber, standartlaştırılmış verileri temel alarak sınıf düzeyinin gerçekte ne anlama
        geldiğini, çocuğunuzun nerede durduğunu nasıl öğreneceğinizi ve bulduklarınıza göre
        ne yapabileceğinizi açıklamaktadır.
      </p>
      <Callout>
        <strong>Temel tanım:</strong> &ldquo;Sınıf düzeyi&rdquo; ulusal 25.–75. yüzdelik
        dilim arasında puan almak demektir. Bu sabit bir çizgi değil, bir aralıktır — ve okul
        notları bunu ölçmek için güvenilir bir araç değildir.
      </Callout>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sınıf Düzeyi Gerçekte Ne Demektir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çoğu eğitim sisteminde &ldquo;sınıf düzeyi&rdquo; sabit bir standart değildir. MAP
          Growth (NWEA) gibi standartlaştırılmış testlerde sınıf düzeyi, ulusal 25.–75. yüzdelik
          dilim aralığı olarak tanımlanır. 25. yüzdelik dilimin altına düşmek çoğu okulda müdahale
          desteği gerektirirken, 75. yüzdelik dilimin üstü genellikle ileri düzey veya üstün
          zekâ programı değerlendirmesi için kılavuz oluşturur.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Önemli olan şudur: Bir çocuk okul notlarına bakılarak sınıf düzeyinde sayılabilir, ancak
          ulusal normlarla karşılaştırıldığında oldukça farklı bir tablo ortaya çıkabilir. Farklı
          okullardaki not standartları büyük farklılıklar gösterir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sınıf Bazında MAP Matematik Kıyaslamaları</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Aşağıdaki tablo NWEA&apos;nın güz dönemi MAP Matematik ulusal norm verilerini göstermektedir.
          RIT (Rasch Unit) puanı, sınıf düzeyinden bağımsız karşılaştırmalı bir ölçek kullanır.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Sınıf</th>
                <th className="text-left p-4 font-semibold text-gray-700">Ortalama (50. yüzdelik dilim)</th>
                <th className="text-left p-4 font-semibold text-gray-700">Güçlü (75. yüzdelik dilim)</th>
                <th className="text-left p-4 font-semibold text-gray-700">Üstün zekâ aralığı (90. yüzdelik dilim)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['1. sınıf', `RIT ${mathRit(1, 50)}`, `RIT ${mathRit(1, 75)}`, `RIT ${mathRit(1, 90)}`],
                ['2. sınıf', `RIT ${mathRit(2, 50)}`, `RIT ${mathRit(2, 75)}`, `RIT ${mathRit(2, 90)}`],
                ['3. sınıf', `RIT ${mathRit(3, 50)}`, `RIT ${mathRit(3, 75)}`, `RIT ${mathRit(3, 90)}`],
                ['4. sınıf', `RIT ${mathRit(4, 50)}`, `RIT ${mathRit(4, 75)}`, `RIT ${mathRit(4, 90)}`],
                ['5. sınıf', `RIT ${mathRit(5, 50)}`, `RIT ${mathRit(5, 75)}`, `RIT ${mathRit(5, 90)}`],
                ['6. sınıf', `RIT ${mathRit(6, 50)}`, `RIT ${mathRit(6, 75)}`, `RIT ${mathRit(6, 90)}`],
                ['7. sınıf', `RIT ${mathRit(7, 50)}`, `RIT ${mathRit(7, 75)}`, `RIT ${mathRit(7, 90)}`],
                ['8. sınıf', `RIT ${mathRit(8, 50)}`, `RIT ${mathRit(8, 75)}`, `RIT ${mathRit(8, 90)}`],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-semibold text-gray-900 text-xs">{row[0]}</td>
                  <td className="p-4 text-gray-600 text-xs font-mono">{row[1]}</td>
                  <td className="p-4 text-gray-600 text-xs font-mono">{row[2]}</td>
                  <td className="p-4 text-indigo-700 text-xs font-mono font-semibold">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Kaynak: NWEA 2025 MAP Growth normları. MAP ABD normlarına dayanır; uluslararası karşılaştırma
          için{' '}
          <Link href="/tr/blog/map-puani-global-karsilastirma" className="text-indigo-600 hover:underline">
            MAP puanı küresel kıyaslama rehberimize
          </Link>{' '}
          bakın.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sınıf Bazında MAP Okuma Kıyaslamaları</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Sınıf</th>
                <th className="text-left p-4 font-semibold text-gray-700">Ortalama (50. yüzdelik dilim)</th>
                <th className="text-left p-4 font-semibold text-gray-700">Güçlü (75. yüzdelik dilim)</th>
                <th className="text-left p-4 font-semibold text-gray-700">Üstün zekâ aralığı (90. yüzdelik dilim)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['3. sınıf', `RIT ${readingRit(3, 50)}`, `RIT ${readingRit(3, 75)}`, `RIT ${readingRit(3, 90)}`],
                ['4. sınıf', `RIT ${readingRit(4, 50)}`, `RIT ${readingRit(4, 75)}`, `RIT ${readingRit(4, 90)}`],
                ['5. sınıf', `RIT ${readingRit(5, 50)}`, `RIT ${readingRit(5, 75)}`, `RIT ${readingRit(5, 90)}`],
                ['6. sınıf', `RIT ${readingRit(6, 50)}`, `RIT ${readingRit(6, 75)}`, `RIT ${readingRit(6, 90)}`],
                ['7. sınıf', `RIT ${readingRit(7, 50)}`, `RIT ${readingRit(7, 75)}`, `RIT ${readingRit(7, 90)}`],
                ['8. sınıf', `RIT ${readingRit(8, 50)}`, `RIT ${readingRit(8, 75)}`, `RIT ${readingRit(8, 90)}`],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-semibold text-gray-900 text-xs">{row[0]}</td>
                  <td className="p-4 text-gray-600 text-xs font-mono">{row[1]}</td>
                  <td className="p-4 text-gray-600 text-xs font-mono">{row[2]}</td>
                  <td className="p-4 text-indigo-700 text-xs font-mono font-semibold">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="rounded-2xl bg-indigo-600 p-6 flex flex-col sm:flex-row sm:items-center gap-5 my-8">
        <div className="flex-1">
          <p className="font-bold text-white text-lg mb-1">Çocuğunuz ulusal kıyaslamada nerede duruyor?</p>
          <p className="text-indigo-100 text-sm leading-relaxed">
            Ücretsiz uyarlanabilir değerlendirmemiz Matematik, İngilizce, Sözel ve Sözel Olmayan
            Muhakeme&apos;yi kapsar. 25–35 dakika. Anında uluslararası yüzdelik dilim. Hesap gerekmez.
          </p>
        </div>
        <CtaLink href="/tr/akademik-degerlendirme" label="grade_level_tr_mid_cta" className="shrink-0 bg-white text-indigo-700 font-bold text-sm px-6 py-3 rounded-full hover:bg-indigo-50 transition-colors whitespace-nowrap text-center">
          Ücretsiz değerlendirmeyi başlat →
        </CtaLink>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzun İleride veya Geride Olduğunun İşaretleri</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="border border-green-100 rounded-xl p-4 bg-green-50/40">
            <p className="font-semibold text-green-800 mb-3 text-sm">Muhtemelen ileride</p>
            <div className="space-y-2">
              <Check>MAP puanı 75. yüzdelik dilimin üzerinde</Check>
              <Check>Okul çalışmasını çok kolay buluyor</Check>
              <Check>Kendiliğinden ileri düzey materyallere ilgi duyuyor</Check>
              <Check>Sınıf düzeyinin üzerindeki kitapları okuyor</Check>
            </div>
          </div>
          <div className="border border-red-100 rounded-xl p-4 bg-red-50/40">
            <p className="font-semibold text-red-800 mb-3 text-sm">Muhtemelen geride</p>
            <div className="space-y-2">
              <Cross>MAP puanı 25. yüzdelik dilimin altında</Cross>
              <Cross>Okul ödevi sürekli mücadele gerektiriyor</Cross>
              <Cross>Temel becerileri hâlâ pekiştiremiyor</Cross>
              <Cross>Testlerde iyi notlara rağmen puan düşük</Cross>
            </div>
          </div>
        </div>
        <Callout color="amber">
          <strong>Önemli not:</strong> İyi okul notları çocuğunuzun sınıf düzeyinde olduğunu garanti
          etmez. Notlar okul içi standartları yansıtır — ulusal normları değil. Çocuğunuz A alabilir
          ve yine de ulusal 40. yüzdelik dilimde olabilir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA ve Uluslararası Bağlam</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP yalnızca ABD normlarına dayanır. Türk kökenli aileler veya çocuklarını uluslararası
          standartlara göre ölçmek isteyenler için PISA 2022 verileri daha geniş bir bağlam sunar.
          Türkiye&apos;nin PISA 2022 Matematik puanı 453 (OECD ortalaması 472), Okuma puanı ise
          479&apos;dur (OECD ortalaması 476). Bu bağlamda &ldquo;sınıf düzeyinde&rdquo; olmak,
          hangi ülkenin normlarına göre ölçüldüğüne bağlı olarak farklı anlamlar taşıyabilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuz ABD okullarında MAP testine giriyorsa ve uluslararası bir kariyere veya üniversiteye
          hedef koyuyorsa, küresel kıyaslama rehberimize bakmanızı öneririz.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuzun Nerede Durduğunu Öğrendikten Sonra Ne Yapmalısınız?</h2>
        <div className="space-y-3 mb-4">
          {[
            ['Gerideyse', 'Önce boşluk alanını belirleyin (matematik mi, okuma mı, muhakeme mi). Hedefli müdahale, genel çalışmadan çok daha etkilidir. Çocuğun mevcut RIT bandındaki becerilere odaklanın, sınıf düzeyi materyaline değil.'],
            ['Sınıf düzeyindeyse', 'Mevcut performansı koruyun ve gelişimi izleyin. Üst düzey materyallere erken maruziyetin uzun vadeli avantajları vardır; zenginleştirme aktiviteleri değerlendirmeye alınabilir.'],
            ['İlerideyse', 'Üstün zekâ programı uygunluğunu değerlendirin. Formal CogAT veya WISC-V testleri hakkında okulunuzla görüşün. Çocuğu doğru düzeyde zorlayan materyaller sağlayın.'],
          ].map(([scenario, action]) => (
            <div key={scenario} className="flex gap-4 p-4 border border-gray-100 rounded-xl">
              <span className="font-semibold text-indigo-700 text-sm w-36 shrink-0 pt-0.5">{scenario}</span>
              <span className="text-sm text-gray-600 leading-relaxed">{action}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sık Sorulan Sorular</h2>
        <div className="space-y-4">
          {[
            ['Çocuğumun sınıf düzeyinde olup olmadığını nasıl öğrenirim?', 'En doğrudan yöntem standartlaştırılmış uyarlanabilir bir değerlendirmedir. Okulunuz NWEA MAP kullanıyorsa Aile Raporu\'nu isteyin. Bağımsız kontrol için Eduentry\'nin ücretsiz değerlendirmesi anlık uluslararası yüzdelik dilim sağlar.'],
            ['MAP RIT puanı ve sınıf düzeyi nasıl ilişkilidir?', `Sınıf düzeyi = ulusal 25.–75. yüzdelik dilim arasında puan. 3. sınıfta güz döneminde bu aralık Matematikte RIT ${mathRit(3, 25)}–${mathRit(3, 75)}. 25. yüzdelik dilimin altı genellikle müdahaleyi tetikler.`],
            ['Okul notları güvenilir bir kıyaslama mıdır?', 'Hayır. Okul notları okul içi standartları yansıtır, ulusal normları değil. Çocuğunuz A alırken ulusal 40. yüzdelik dilimde olabilir — veya tam tersi.'],
          ].map(([q, a]) => (
            <div key={q} className="border border-gray-100 rounded-xl p-5">
              <p className="font-semibold text-gray-900 mb-2 text-sm">{q}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
          {[
            { href: '/tr/blog/nwea-map-puanlari-aciklamasi', tag: 'Değerlendirme Rehberi', title: 'NWEA MAP Puanları 2026: Sınıfa Göre RIT Aralıkları' },
            { href: '/tr/blog/map-puani-global-karsilastirma', tag: 'Uluslararası', title: 'Çocuğunuzun MAP Puanı Küresel Olarak Ne Anlama Gelir?' },
            { href: '/tr/blog/9-yasinda-iyi-akademik-puan-nedir', tag: 'Kriter', title: '9 Yaşında İyi Akademik Puan Nedir?' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'map-puani-global-karsilastirma': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        MAP Growth, dünyanın en yaygın kullanılan adaptif akademik testidir — ancak bir sınırlaması
        vardır: normları yalnızca ABD öğrencilerini kapsar. Çocuğunuz MAP&apos;ta 90. yüzdelik dilimde
        olabilir ve bu harika bir haberdir. Ama küresel ölçekte nerede olduğunu anlatan başka bir
        hikâye daha vardır.
      </p>
      <Callout>
        <strong>Temel bulgu:</strong> ABD, PISA 2022 Matematik&apos;te OECD ülkeleri arasında 26.
        sıradadır — OECD ortalamasının 7 puan altında. Türkiye ise 453 puanla ortalamanın altında.
        ABD 90. yüzdelik dilimindeki bir öğrenci küresel ölçekte yaklaşık 75. yüzdelik dilime
        karşılık gelir.
      </Callout>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">MAP Sadece ABD Normlarına Dayanır</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          NWEA&apos;nın MAP Growth normlama çalışması ABD okullarındaki öğrencileri kapsar.
          Bu, MAP&apos;taki yüzdelik dilim sıralamanızın ABD ulusal akran grubuna kıyasla
          olduğu anlamına gelir — küresel akran grubuna değil. Çocuğunuz ABD&apos;de 85.
          yüzdelik dilimde MAP puanı alıyorsa bu, onu tüm dünya öğrencilerinin %85&apos;inin
          önüne yerleştirmez.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu neden önemli? Uluslararası üniversiteye veya küresel bir kariyer yoluna hedef
          koyan aileler için — özellikle ABD&apos;deki Türk göçmen aileler için — ABD içi
          sıralama yalnızca bir parçadır. Küresel tablo farklı görünmektedir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA 2022: ABD ve Türkiye Küresel Tablosu</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2022 en güncel uluslararası kıyaslamadır. 81 ülkeden 690.000 15 yaşındaki
          öğrenci katılmıştır. İşte kritik ülkeler için Matematik puanları:
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Ülke</th>
                <th className="text-left p-4 font-semibold text-gray-700">Matematik Puanı</th>
                <th className="text-left p-4 font-semibold text-gray-700">OECD Ortalamasına Fark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Singapur', '575', '+103'],
                ['Japonya', '536', '+64'],
                ['Güney Kore', '527', '+55'],
                ['Kanada', '497', '+25'],
                ['İngiltere', '489', '+17'],
                ['Avustralya', '487', '+15'],
                ['OECD Ortalaması', '472', '—'],
                ['ABD', '465', '−7'],
                ['Türkiye', '453', '−19'],
              ].map((row) => (
                <tr key={row[0]} className={`hover:bg-gray-50/50 ${row[0] === 'Türkiye' || row[0] === 'ABD' ? 'font-semibold bg-indigo-50/40' : ''}`}>
                  <td className="p-4 text-gray-900 text-xs">{row[0]}</td>
                  <td className="p-4 text-gray-900 text-xs font-mono">{row[1]}</td>
                  <td className={`p-4 text-xs font-mono font-semibold ${row[2].startsWith('+') ? 'text-green-700' : row[2].startsWith('−') ? 'text-red-600' : 'text-gray-500'}`}>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye&apos;nin PISA 2022 Matematik puanı 453, OECD ortalamasının (472) yaklaşık
          bir yıllık öğrenime karşılık gelen 19 puan altındadır. Bu bağlam, Türk kökenli
          aileler için özellikle önemlidir: hem ABD hem de Türkiye normlarının küresel
          liderlerle arasında ciddi bir mesafe olduğunu gösterir.
        </p>
      </section>

      <div className="rounded-2xl bg-indigo-600 p-6 flex flex-col sm:flex-row sm:items-center gap-5 my-8">
        <div className="flex-1">
          <p className="font-bold text-white text-lg mb-1">Çocuğunuz küresel ölçekte nerede duruyor?</p>
          <p className="text-indigo-100 text-sm leading-relaxed">
            Ücretsiz değerlendirmemiz PISA, İngiltere Ulusal Müfredatı ve IB standartlarına göre
            kalibre edilmiştir. 25–35 dakika. Hesap gerekmez.
          </p>
        </div>
        <CtaLink href="/tr/akademik-degerlendirme" label="map_global_tr_mid_cta" className="shrink-0 bg-white text-indigo-700 font-bold text-sm px-6 py-3 rounded-full hover:bg-indigo-50 transition-colors whitespace-nowrap text-center">
          Ücretsiz değerlendirmeyi başlat →
        </CtaLink>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">MAP Puanı ile Küresel Yüzdelik Dilim Yaklaşık Çizelgesi</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Resmi bir MAP–PISA dönüşüm tablosu mevcut değildir. Ancak PISA–NAEP bağlantı
          çalışmalarından elde edilen yaklaşık tahminler şunlardır:
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">5. Sınıf Matematik MAP RIT</th>
                <th className="text-left p-4 font-semibold text-gray-700">ABD Yüzdelik Dilimi</th>
                <th className="text-left p-4 font-semibold text-gray-700">Tahmini Küresel Yüzdelik Dilim</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                [`RIT ${mathRit(5, 25)}`, '25.', '~18.'],
                [`RIT ${mathRit(5, 50)}`, '50.', '~43.'],
                [`RIT ${mathRit(5, 75)}`, '75.', '~62.'],
                [`RIT ${mathRit(5, 90)}`, '90.', '~75.'],
                [`RIT ${mathRit(5, 95)}+`, '95.+', '~85.+'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-mono text-gray-900 text-xs">{row[0]}</td>
                  <td className="p-4 text-gray-600 text-xs">{row[1]}</td>
                  <td className="p-4 text-indigo-700 text-xs font-semibold">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Bu tahminler NAEP–PISA bağlantı çalışmalarına dayanmaktadır; resmi NWEA verileri değildir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">ABD Dışındaki Türk Aileler İçin Ne Anlama Gelir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İngiltere, Almanya veya başka ülkelerdeki Türk göçmen aileler için MAP muhtemelen
          doğrudan geçerli değildir. Bu aileler için daha doğrudan uluslararası kıyaslama,
          PISA ve İngiltere Ulusal Müfredatı standartlarına göre kalibre edilmiş değerlendirmeler
          sunar. Çocuğun İngilizce okuma, matematiksel muhakeme ve sözel/sözel olmayan akıl
          yürütme becerilerini küresel normlarla karşılaştırmak bu bağlamda çok daha anlamlıdır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sık Sorulan Sorular</h2>
        <div className="space-y-4">
          {[
            ['MAP ABD dışında kullanılıyor mu?', 'MAP bazı uluslararası okullarda kullanılır, ancak normları yalnızca ABD öğrencileridir. Yüzdelik dilim sıralaması küresel bir sıralama değil, ABD ulusal akranlarına göre bir sıralamalardır.'],
            ['Türkiye PISA 2022\'de Matematik\'te kaçıncı sıradadır?', 'Türkiye 453 puanla OECD ülkeleri arasında ortanın altında yer almaktadır. OECD ortalaması 472\'dir. Singapur 575 ile liderdir.'],
            ['Çocuğum hangi MAP puanıyla uluslararası ölçekte rekabetçi sayılır?', `5. sınıf Matematik için ABD 95. yüzdelik dilimi (RIT ${mathRit(5, 95)}+) küresel ölçekte gerçek anlamda rekabetçidir. 90. yüzdelik dilim (RIT ${mathRit(5, 90)}) ise yaklaşık küresel 75. yüzdelik dilime karşılık gelir.`],
          ].map(([q, a]) => (
            <div key={q} className="border border-gray-100 rounded-xl p-5">
              <p className="font-semibold text-gray-900 mb-2 text-sm">{q}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
          {[
            { href: '/tr/blog/nwea-map-puanlari-aciklamasi', tag: 'Değerlendirme Rehberi', title: 'NWEA MAP Puanları 2026: Sınıfa Göre RIT Aralıkları' },
            { href: '/tr/blog/cocugum-sinif-duzeyinde-mi', tag: 'Sınıf Düzeyi', title: 'Çocuğum Sınıf Düzeyinde mi? Bunu Gerçekten Nasıl Öğrenirsiniz' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'cocuklar-icin-ucretsiz-cevrimici-akademik-degerlendirme': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        &ldquo;Çocuğum için ücretsiz çevrimiçi akademik değerlendirme&rdquo; araması yapan
        bir ebeveyn, birbirinden çok farklı kalitede araçlarla karşılaşır. Bazıları gerçekten
        kullanışlıdır; bazıları ise yanıltıcı puanlar üretmekten başka bir şey yapmaz. Bu
        rehber, iyi bir değerlendirmeyi kötüsünden ayıran kriterleri açıklar.
      </p>
      <Callout>
        <strong>Kritik fark:</strong> Gerçek bir akademik değerlendirme en az dört alanı
        (Matematik, İngilizce/Okuma, Sözel Muhakeme, Sözel Olmayan Muhakeme) kapsar, IRT
        uyarlanabilir test kullanır ve normlara dayalı bir referans grubuna göre puan bildirir.
        Bu üç kriterden herhangi birini karşılamayan bir araç size kısmi tablo sunar.
      </Callout>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İyi Bir Ücretsiz Değerlendirmenin Kriterleri</h2>
        <div className="space-y-3 mb-6">
          {[
            ['Alan kapsamı', 'En az 4 alan: Matematik, İngilizce/Okuma, Sözel Muhakeme, Sözel Olmayan Muhakeme. Yalnızca matematik + okuma içeren araçlar bilişsel muhakeme profilini kaçırır.'],
            ['Uyarlanabilir test (IRT)', 'Madde Tepki Teorisi (IRT) tabanlı uyarlanabilir testler, çocuğun yanıtlarına göre soru güçlüğünü ayarlar. Bu hem daha doğru hem de daha kısa ölçüm sağlar.'],
            ['Normlara dayalı puanlar', 'Puanlar kendi kullanıcılarına değil, ulusal veya uluslararası bir norm grubuna göre bildirilmelidir. "Ortalama kullanıcıya kıyasla" anlamlı bir kıyaslama değildir.'],
            ['Standartlaştırılmış puan formatı', 'Yüzde doğru yerine ortalama 100, SD 15 standart puan (MAP RIT benzeri) veya yüzdelik dilim sıralaması kullanılmalıdır.'],
            ['Yaş aralığı', '6–18 veya daha geniş yaş aralığını kapsayan değerlendirmeler, farklı gelişim dönemlerinde kullanılabilir ve uzun vadeli ilerlemeyi izlemeye olanak tanır.'],
          ].map(([criterion, detail]) => (
            <div key={criterion} className="flex gap-4 p-4 border border-gray-100 rounded-xl">
              <span className="font-semibold text-indigo-700 text-sm w-44 shrink-0 pt-0.5">{criterion}</span>
              <span className="text-sm text-gray-600 leading-relaxed">{detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Kaçınılacak Kırmızı Bayraklar</h2>
        <div className="space-y-2 mb-6">
          <Cross>Yalnızca matematik ve okumayı test eder, muhakemeyi atlar</Cross>
          <Cross>&ldquo;IQ puanınız 142!&rdquo; gibi abartılı iddialar — geçerliliği olmayan istatistiksel numaralar</Cross>
          <Cross>5 dakikadan kısa değerlendirmeler — hiçbir anlamlı ölçüm bu kadar kısa sürede yapılamaz</Cross>
          <Cross>Puanları kendi kullanıcı tabanına kıyaslama — asıl norm grubunu açıklamayan araçlar</Cross>
          <Cross>Sonuç görmek için ücretli kayıt gerektirme — ücretsiz olarak tanımlananlar için özellikle sorunlu</Cross>
          <Cross>Sabit soru setleri — uyarlanabilir olmayan testler hassasiyeti sınırlar</Cross>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">IRT Uyarlanabilir Test Nasıl Çalışır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Madde Tepki Teorisi (IRT), bilgisayarlı uyarlanabilir testin (CAT) arkasındaki
          istatistiksel temeldir. Temel fikir basittir: her çocuğa her soruyu sormak yerine,
          sistem yanıtlarına göre bir sonraki soruyu seçer.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuz bir soruya doğru yanıt verdiğinde, bir sonraki soru biraz daha zor olur.
          Yanlış yanıt verdiğinde biraz daha kolay olur. Bu süreç, test çocuğun gerçek yetenek
          düzeyine yakınsayana kadar devam eder. Sonuç olarak daha az soruda çok daha doğru
          bir ölçüm elde edilir.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Özellik</th>
                <th className="text-left p-4 font-semibold text-gray-700">Sabit Test</th>
                <th className="text-left p-4 font-semibold text-gray-700">IRT Uyarlanabilir Test</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Soru sayısı', 'Herkes için sabit (ör. 40 soru)', 'Çocuğa göre değişir (ör. 20–30 soru)'],
                ['Hassasiyet', 'Ortalama güçlükteki çocuklar için en yüksek', 'Tüm yetenek seviyeleri için yüksek'],
                ['Süre', 'Herkese eşit süre', 'Genellikle daha kısa, daha verimli'],
                ['Tavan/taban etkisi', 'Çok yüksek veya düşük yetenek sınırda kalır', 'Çok geniş aralıkta ölçer'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-semibold text-gray-900 text-xs">{row[0]}</td>
                  <td className="p-4 text-gray-600 text-xs">{row[1]}</td>
                  <td className="p-4 text-green-700 text-xs font-semibold">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="rounded-2xl bg-indigo-600 p-6 flex flex-col sm:flex-row sm:items-center gap-5 my-8">
        <div className="flex-1">
          <p className="font-bold text-white text-lg mb-1">Dört alanda IRT uyarlanabilir değerlendirme — ücretsiz</p>
          <p className="text-indigo-100 text-sm leading-relaxed">
            Matematik, İngilizce, Sözel ve Sözel Olmayan Muhakeme. 6–20 yaş. Uluslararası
            yüzdelik dilim. Hesap gerekmez.
          </p>
        </div>
        <CtaLink href="/tr/akademik-degerlendirme" label="free_assessment_tr_mid_cta" className="shrink-0 bg-white text-indigo-700 font-bold text-sm px-6 py-3 rounded-full hover:bg-indigo-50 transition-colors whitespace-nowrap text-center">
          Ücretsiz değerlendirmeyi başlat →
        </CtaLink>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ücretsiz mi, Yoksa Ücretli Değerlendirme mi?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İyi bir ücretsiz değerlendirme, birkaç yüz dolara mal olan profesyonel değerlendirmenin
          yerini tutmaz — ancak onu gerektirip gerektirmediğinize karar vermek için mükemmel
          bir ilk adımdır. Ücretsiz bir değerlendirme şunları yapabilir:
        </p>
        <div className="space-y-2 mb-4">
          <Check>Çocuğunuzun dört akademik alanda yaklaşık olarak nerede durduğunu gösterir</Check>
          <Check>Güçlü ve zayıf alanlar arasındaki boşlukları ortaya çıkarır</Check>
          <Check>Daha ayrıntılı değerlendirmeye yönlendirip yönlendirmeyeceğinize karar vermenizi sağlar</Check>
          <Check>Zaman içinde ilerlemeyi takip etmenize olanak tanır</Check>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          Öğrenme güçlüğü tanısı, üstün zekâ sertifikasyonu veya özel eğitim yerleştirmesi
          için resmi psikoeğitimsel değerlendirme gerekir. Çevrimiçi araçlar bu karar süreçleri
          için kullanılamaz.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sık Sorulan Sorular</h2>
        <div className="space-y-4">
          {[
            ['Ücretsiz değerlendirme resmi psikoeğitimsel değerlendirmenin yerini tutabilir mi?', 'Hayır. Ücretsiz araçlar tarama araçlarıdır — öğrenme güçlüğü tanısı, özel eğitim kararları veya klinik üstün zekâ sertifikasyonu için kullanılamazlar.'],
            ['İyi bir değerlendirme ne kadar sürmeli?', '25–45 dakika dört alan için idealdir. 5–15 dakika ölçüm hassasiyetini feda eder; 60+ dakika çocuklarda yorgunluk ve geçersizlik yaratır.'],
            ['Çevrimiçi araçlar IQ puanı verebilir mi?', 'Hayır. IQ, klinik olarak tanımlanmış bir yapıdır ve bireysel yönetim gerektiren özel testlerle ölçülür. IQ puanı iddia eden çevrimiçi araçlar geçerli değildir.'],
          ].map(([q, a]) => (
            <div key={q} className="border border-gray-100 rounded-xl p-5">
              <p className="font-semibold text-gray-900 mb-2 text-sm">{q}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
          {[
            { href: '/tr/blog/cocuklar-icin-sozel-sozel-olmayan-muhakeme-testi', tag: 'Muhakeme', title: 'Çocuklar İçin Sözel ve Sözel Olmayan Muhakeme Testi' },
            { href: '/tr/blog/cogat-basari-testi-farki', tag: 'Karşılaştırma', title: 'CogAT ve Akademik Başarı Testi: Farkı Nedir?' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'cocuklar-icin-sozel-sozel-olmayan-muhakeme-testi': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Sözel ve sözel olmayan muhakeme testleri, standart akademik değerlendirmelerin en sık
        atlanan iki bileşenidir. Matematik ve okuma notları çocuğun ne öğrendiğini anlatır;
        muhakeme testleri ise nasıl düşündüğünü. Bu fark özellikle üstün zekâ programı başvurusu,
        İngiltere 11+ veya CogAT hazırlığı bağlamında kritik önem taşır.
      </p>
      <Callout>
        <strong>Temel ayrım:</strong> Sözel muhakeme dil temelli mantıksal düşünmeyi ölçer.
        Sözel olmayan muhakeme şekil ve örüntüler kullanarak soyut düşünmeyi ölçer — okuma
        gerektirmez ve kültür bağımsızlığı bakımından en adil alandır. İkisi arasındaki fark
        çoğu zaman tek tek puanlar kadar değerlidir.
      </Callout>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sözel Muhakeme: Ne Ölçer?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sözel muhakeme, çocuğun dil aracılığıyla ne kadar iyi akıl yürütebildiğini ölçer.
          Tipik sözel muhakeme soruları şunları içerir:
        </p>
        <div className="space-y-2 mb-4">
          <Bullet><strong>Sözel benzetmeler:</strong> &ldquo;Köpek&apos;in kulübesi vardır, kuşun ___ vardır&rdquo; — mantıksal ilişkiyi dil üzerinden tanımlama</Bullet>
          <Bullet><strong>Kelime sınıflandırma:</strong> Bir grup kelimeden farklı olanı bulma — kategori mantığı</Bullet>
          <Bullet><strong>Cümle tamamlama:</strong> Bir bağlamdaki en uygun kelimeyi seçme</Bullet>
          <Bullet><strong>Mantıksal diziler:</strong> Bir dizi kelime veya kavramda örüntüyü tanımlama</Bullet>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sözel muhakeme puanı kelime dağarcığından etkilenir, ancak yalnızca kelime dağarcığını
          ölçmez. Geniş okuma alışkanlığı olan çocuklar genellikle bu alanda güçlüdür.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sözel Olmayan Muhakeme: Ne Ölçer?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sözel olmayan muhakeme dil gerektirmez. Tamamen şekil, diyagram ve görsel örüntülerle
          çalışır. Bu özellik onu hem kültür bağımsız hem de ikinci dili İngilizce olan çocuklar
          için değerli bir alan yapar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Tipik sözel olmayan muhakeme soruları matris tamamlama (Şekil A, B, C gibi devam eden
          örüntüde D nedir?), örüntü tanıma ve uzamsal akıl yürütme içerir. Bu alandaki yüksek
          puan güçlü uzamsal zekâya ve soyut düşünme kapasitesine işaret eder.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sözel ve Sözel Olmayan Muhakeme Puanları Neden Farklılaşır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Pek çok çocukta iki alan arasında anlamlı bir fark görülür. Bu fark çoğu zaman en
          az puan kadar bilgi vericidir:
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Profil</th>
                <th className="text-left p-4 font-semibold text-gray-700">Ne anlama gelebilir?</th>
                <th className="text-left p-4 font-semibold text-gray-700">Önerilen adım</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Sözel yüksek, sözel olmayan orta', 'Güçlü dil temelli muhakeme; uzamsal düşünme gelişebilir', 'Görsel bulmacalar, tangram, uzamsal oyunlar'],
                ['Sözel olmayan yüksek, sözel orta', 'Güçlü soyut düşünme; dil maruziyeti artırılabilir', 'Geniş okuma, kelime dağarcığı çalışması'],
                ['Her ikisi de yüksek', 'Güçlü genel muhakeme profili', 'Üstün zekâ programı başvurusu değerlendirilebilir'],
                ['Her ikisi de orta-düşük', 'Muhakeme becerileri çalışılabilir; acele karar verilmemeli', 'Tutarlı bulmaca ve akıl yürütme pratiği, yeniden değerlendirme'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-semibold text-indigo-700 text-xs">{row[0]}</td>
                  <td className="p-4 text-gray-600 text-xs leading-relaxed">{row[1]}</td>
                  <td className="p-4 text-gray-600 text-xs leading-relaxed">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="rounded-2xl bg-indigo-600 p-6 flex flex-col sm:flex-row sm:items-center gap-5 my-8">
        <div className="flex-1">
          <p className="font-bold text-white text-lg mb-1">Çocuğunuzun sözel ve sözel olmayan muhakeme profilini ücretsiz görün</p>
          <p className="text-indigo-100 text-sm leading-relaxed">
            Dört alan birden: Matematik, İngilizce, Sözel ve Sözel Olmayan Muhakeme. 6–20 yaş.
            Ayrı ayrı puanlar ve uluslararası yüzdelik dilim.
          </p>
        </div>
        <CtaLink href="/tr/akademik-degerlendirme" label="verbal_nonverbal_tr_mid_cta" className="shrink-0 bg-white text-indigo-700 font-bold text-sm px-6 py-3 rounded-full hover:bg-indigo-50 transition-colors whitespace-nowrap text-center">
          Ücretsiz değerlendirmeyi başlat →
        </CtaLink>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">CogAT ve İngiltere 11+: Nasıl Kullanılır?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          ABD&apos;de CogAT Sözel Pil, sözel muhakeme ve kelime dağarcığı bileşenlerini içerir.
          Sözel Olmayan Pil (kısmen Nicel Pil de dahil) matris ve örüntü soruları kullanır.
          Çoğu ABD bölgesinde üstün zekâ programı seçimi için CogAT&apos;ta en az iki pilinde
          92–96. yüzdelik dilim gerekir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          İngiltere&apos;de seçici ortaöğretim testleri (11+) büyük ölçüde sözel ve sözel
          olmayan muhakeme ağırlıklıdır. Grammar school başvurusu yapan Türk kökenli aileler
          için bu iki alanda güçlü puan kritik önem taşır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Muhakeme Becerileri Geliştirilebilir mi?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Evet — ancak farklı yaklaşımlar gerektirir:
        </p>
        <div className="space-y-3 mb-4">
          <Check><strong>Sözel muhakeme için:</strong> Geniş okuma, kelime dağarcığı çalışması ve sözel benzetme pratiği. 6–12 aylık tutarlı çalışma anlamlı kazanımlar sağlar.</Check>
          <Check><strong>Sözel olmayan muhakeme için:</strong> Tangram, bulmacalar, matris muhakeme alıştırmaları ve uzamsal akıl yürütme içeren dijital araçlar. Uzamsal beceriler pratiğe karşı oldukça duyarlıdır.</Check>
          <Cross><strong>Hızlı ezber:</strong> Sözel muhakemede sınırlı etki. Muhakeme becerileri, bilgi testlerinden farklı olarak kısa süreli hazırlığa az tepki verir.</Cross>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sık Sorulan Sorular</h2>
        <div className="space-y-4">
          {[
            ['Sözel ve sözel olmayan muhakeme arasındaki temel fark nedir?', 'Sözel muhakeme dil aracılığıyla mantıksal düşünmeyi ölçer — benzetmeler, kelime ilişkileri, diziler. Sözel olmayan muhakeme dil gerektirmeksizin şekil ve örüntülerle soyut düşünmeyi ölçer. İkisi farklı bilişsel süreçleri yansıtır.'],
            ['Ücretsiz sözel/sözel olmayan muhakeme testi var mı?', 'Eduentry, hem Sözel hem Sözel Olmayan Muhakeme içeren dört alanlı ücretsiz uyarlanabilir değerlendirme sunar. 6–20 yaş, 25–35 dakika, hesap gerekmez, ayrı ayrı puanlar verir.'],
            ['Sözel olmayan muhakeme dil bariyeri olan çocuklar için adil midir?', 'Evet — sözel olmayan muhakeme testleri okuma gerektirmez. Bu nedenle ikinci dili İngilizce olan ya da yeni bir ülkeye göç etmiş çocuklar için en kültür bağımsız alan olarak kabul edilir.'],
          ].map(([q, a]) => (
            <div key={q} className="border border-gray-100 rounded-xl p-5">
              <p className="font-semibold text-gray-900 mb-2 text-sm">{q}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
          {[
            { href: '/tr/blog/cogat-nwea-map-ustun-yetenekli', tag: 'Üstün Yetenekli', title: 'CogAT vs NWEA MAP: Üstün Yetenekli Tanımlama Farkları' },
            { href: '/tr/blog/cogat-basari-testi-farki', tag: 'Karşılaştırma', title: 'CogAT ve Akademik Başarı Testi: Farkı Nedir?' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'cogat-basari-testi-farki': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        ABD&apos;deki pek çok aile, okulunun sadece MAP Growth verdiğini ve CogAT&apos;ı hiç
        duymadığını fark edince şaşırır. Ya da tam tersine: çocuğunun CogAT yaptığını ama bunun
        MAP&apos;tan ne farkı olduğunu bilmez. Bu iki test farklı sorulara yanıt verir — ve her
        ikisini anlamak, çocuğunuz için en doğru adımı atmanıza yardımcı olur.
      </p>
      <Callout>
        <strong>Temel fark tek cümlede:</strong> CogAT çocuğunuzun <em>nasıl</em> düşündüğünü
        ölçer; MAP (ve diğer başarı testleri) <em>ne</em> öğrendiğini ölçer. İkisi birbirini
        tamamlar — biri diğerinin yerini tutmaz.
      </Callout>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">CogAT Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          CogAT (Bilişsel Yetenekler Testi), ABD&apos;de en yaygın kullanılan bilişsel yetenek
          testidir. Üç pil içerir: Sözel, Nicel ve Sözel Olmayan. Her pil mantıksal akıl
          yürütmeyi ölçer — değil müfredatı. Ortalama skala puanı 100, standart sapma 16&apos;dır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          CogAT bilişsel verimliliği ölçer: çocuğunuz yeni bilgiyi ne hızla ve ne etkin biçimde
          işler? Bu, öğrenme kapasitesinin bir göstergesidir — öğrenilenin miktarının değil.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">MAP Growth ve Diğer Başarı Testleri Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP Growth (NWEA), müfredat ustalığını ölçen bir başarı testidir. Çocuğunuzun gerçekte
          ne öğrendiğini — hangi matematik kavramlarını edindiğini, okuma seviyesini, dil
          becerilerini — değerlendirir. RIT ölçeği kullanır (ortalama yaklaşık 200–220, sınıfa
          bağlı).
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          MAP&apos;ın ölçtüğü şey öğrenim tarihine bağlıdır: iyi öğretim almış çocuklar
          müfredatı daha az alanlara kıyasla daha yüksek MAP puanı elde eder. Bu önemlidir —
          CogAT böyle çalışmaz.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">İki Test Karşılaştırması</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Özellik</th>
                <th className="text-left p-4 font-semibold text-gray-700">CogAT</th>
                <th className="text-left p-4 font-semibold text-gray-700">MAP Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Ne ölçer?', 'Bilişsel yetenek (muhakeme)', 'Akademik başarı (müfredat)'],
                ['Puan formatı', 'Ortalama 100, SD 16', 'RIT ölçeği (sınıfa göre 155–240+)'],
                ['Öğretime duyarlılık', 'Düşük — çoğunlukla ezber ile değişmez', 'Yüksek — öğrenim kalitesine göre değişir'],
                ['Üstün zekâ seçiminde kullanım', 'Birincil araç', 'Destekleyici araç'],
                ['Hazırlık ile iyileştirme', 'Muhakeme pratiği (6–12 ay)', 'İçerik çalışması (doğrudan iyileşir)'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-4 font-semibold text-gray-900 text-xs">{row[0]}</td>
                  <td className="p-4 text-gray-600 text-xs leading-relaxed">{row[1]}</td>
                  <td className="p-4 text-gray-600 text-xs leading-relaxed">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="rounded-2xl bg-indigo-600 p-6 flex flex-col sm:flex-row sm:items-center gap-5 my-8">
        <div className="flex-1">
          <p className="font-bold text-white text-lg mb-1">Başarı + muhakeme: tam profil, ücretsiz</p>
          <p className="text-indigo-100 text-sm leading-relaxed">
            Matematik ve İngilizce (başarı) + Sözel ve Sözel Olmayan Muhakeme tek oturumda.
            6–20 yaş. Hesap gerekmez. 25–35 dakika.
          </p>
        </div>
        <CtaLink href="/tr/akademik-degerlendirme" label="cogat_vs_achievement_tr_mid_cta" className="shrink-0 bg-white text-indigo-700 font-bold text-sm px-6 py-3 rounded-full hover:bg-indigo-50 transition-colors whitespace-nowrap text-center">
          Ücretsiz değerlendirmeyi başlat →
        </CtaLink>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Puanlar Ayrıştığında Ne Olur?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          En bilgilendirici senaryolar, CogAT ve MAP puanlarının birbirinden ciddi ölçüde farklı
          olduğu durumlardır:
        </p>
        <div className="space-y-3 mb-4">
          {[
            ['Yüksek CogAT, düşük MAP', 'Muhtemelen eksik öğretim görmüş yüksek potansiyelli bir öğrenci. Zenginleştirme müdahalesi ve kaliteli öğretim önerilir.'],
            ['Düşük CogAT, yüksek MAP', 'Muhtemelen çalışkan, öğretimden en iyi şekilde yararlanan bir öğrenci. Üstün zekâ programı yerine müfredat derinleştirme düşünülebilir.'],
            ['Her ikisi de yüksek', 'Güçlü potansiyel ve başarı — üstün zekâ programı başvurusu için ideal profil.'],
            ['Her ikisi de orta', 'Öğrenme koşullarını ve ev ortamını gözden geçirin; spesifik hedefler belirleyin.'],
          ].map(([scenario, detail]) => (
            <div key={scenario} className="flex gap-4 p-4 border border-gray-100 rounded-xl">
              <span className="font-semibold text-indigo-700 text-sm w-44 shrink-0 pt-0.5">{scenario}</span>
              <span className="text-sm text-gray-600 leading-relaxed">{detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Türk Aileler İçin Pratik Rehber</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          ABD&apos;deki Türk göçmen aileler için birkaç pratik not:
        </p>
        <div className="space-y-2 mb-4">
          <Bullet>CogAT genellikle okul tarafından yapılır ve ebeveynler doğrudan talep edemez. Üstün zekâ programı başvurusu için öğretmen sevki genellikle ilk adımdır.</Bullet>
          <Bullet>MAP mevcut okul öğrenimini ölçer — İngilizce dil engeli bazı Türk kökenli çocuklarda Matematik&apos;te güçlü, Okuma&apos;da daha düşük bir profil yaratabilir.</Bullet>
          <Bullet>Sözel olmayan muhakeme testleri dil bağımsız olduğu için Türkçe ana dilli çocuklar bu alanda İngilizce konuşan akranlarıyla eşit koşullarda rekabet edebilir.</Bullet>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sık Sorulan Sorular</h2>
        <div className="space-y-4">
          {[
            ['CogAT ve başarı testi arasındaki temel fark nedir?', 'CogAT bilişsel verimliliği (muhakeme hızı ve kapasitesi), başarı testleri müfredat ustalığını ölçer. Her ikisi de yararlıdır ancak farklı şeyleri ölçer.'],
            ['Çocuğumun okulunda yalnızca MAP var. Muhakeme yeteneğini nasıl ölçebilirim?', 'Üstün zekâ sevki için okul yönetimiyle görüşebilirsiniz. İlk tarama için Eduentry\'nin ücretsiz değerlendirmesi Sözel ve Sözel Olmayan Muhakeme içerir.'],
            ['CogAT\'a hazırlanmak MAP hazırlığından farklı mıdır?', 'Evet. MAP içerik çalışmasıyla doğrudan iyileşir. CogAT muhakeme pratiği gerektirir — 6–12 aylık tutarlı çalışma. Hızlı ezber CogAT\'ta etkili değildir.'],
          ].map(([q, a]) => (
            <div key={q} className="border border-gray-100 rounded-xl p-5">
              <p className="font-semibold text-gray-900 mb-2 text-sm">{q}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
          {[
            { href: '/tr/blog/cogat-nwea-map-ustun-yetenekli', tag: 'Üstün Yetenekli', title: 'CogAT vs NWEA MAP: Üstün Yetenekli Tanımlama Farkları' },
            { href: '/tr/blog/nwea-map-puanlari-aciklamasi', tag: 'Değerlendirme Rehberi', title: 'NWEA MAP Puanları 2026: Sınıfa Göre RIT Aralıkları' },
            { href: '/tr/blog/cocuklar-icin-sozel-sozel-olmayan-muhakeme-testi', tag: 'Muhakeme', title: 'Çocuklar İçin Sözel ve Sözel Olmayan Muhakeme Testi' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  '9-yasinda-iyi-akademik-puan-nedir': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        9 yaşındaki çocuğunuz için &ldquo;iyi puan nedir?&rdquo; sorusu, hangi teste ve hangi
        normlara göre baktığınıza bağlıdır. Bu rehber, MAP Matematik ve Okuma kıyaslamalarını,
        Lexile okuma aralıklarını, standartlaştırılmış muhakeme puan bantlarını ve ek testlerin
        ne zaman değerlendirileceğini açıklar.
      </p>
      <Callout>
        <strong>Hızlı kılavuz:</strong> 9 yaşı genellikle 3.–4. sınıf aralığına karşılık gelir.
        MAP Matematik ulusal ortalaması güz döneminde 3. sınıfta RIT {mathRit(3, 50)}, 4. sınıfta RIT {mathRit(4, 50)} düzeyindedir.
        90. yüzdelik dilim (üstün zekâ sevk eşiği) 3. sınıfta RIT {mathRit(3, 90)}+, 4. sınıfta RIT {mathRit(4, 90)}+ düzeyindedir.
      </Callout>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">9 Yaşı İçin MAP Matematik Kıyaslamaları</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Puan aralığı</th>
                <th className="text-left p-4 font-semibold text-gray-700">3. sınıf (MAP)</th>
                <th className="text-left p-4 font-semibold text-gray-700">4. sınıf (MAP)</th>
                <th className="text-left p-4 font-semibold text-gray-700">Ne anlama gelir?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['25. yüzdelik dilim altı', 'RIT < 180', 'RIT < 189', 'Müdahale desteği değerlendirin'],
                ['Ortalama (50. yüzdelik dilim)', `RIT ${mathRit(3, 50)}`, `RIT ${mathRit(4, 50)}`, 'Sınıf düzeyinde'],
                ['Güçlü (75. yüzdelik dilim)', `RIT ${mathRit(3, 75)}`, `RIT ${mathRit(4, 75)}`, 'Sınıf düzeyinin üzerinde'],
                ['Üstün zekâ aralığı (90. yüzdelik dilim)', `RIT ${mathRit(3, 90)}+`, `RIT ${mathRit(4, 90)}+`, 'Üstün zekâ sevkini değerlendirin'],
              ].map((row) => (
                <tr key={row[0]} className={`hover:bg-gray-50/50 ${row[0].includes('90.') ? 'bg-indigo-50/40' : ''}`}>
                  <td className="p-4 font-semibold text-gray-900 text-xs">{row[0]}</td>
                  <td className="p-4 text-gray-600 text-xs font-mono">{row[1]}</td>
                  <td className="p-4 text-gray-600 text-xs font-mono">{row[2]}</td>
                  <td className="p-4 text-gray-600 text-xs leading-relaxed">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">9 Yaşı İçin MAP Okuma Kıyaslamaları</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Puan aralığı</th>
                <th className="text-left p-4 font-semibold text-gray-700">3. sınıf (MAP)</th>
                <th className="text-left p-4 font-semibold text-gray-700">4. sınıf (MAP)</th>
                <th className="text-left p-4 font-semibold text-gray-700">Lexile karşılığı</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['25. yüzdelik dilim altı', `RIT < ${readingRit(3, 25)}`, `RIT < ${readingRit(4, 25)}`, '~400L altı'],
                ['Ortalama (50. yüzdelik dilim)', `RIT ${readingRit(3, 50)}`, `RIT ${readingRit(4, 50)}`, '~650–800L'],
                ['Güçlü (75. yüzdelik dilim)', `RIT ${readingRit(3, 75)}`, `RIT ${readingRit(4, 75)}`, '~900–1000L'],
                ['Üstün zekâ aralığı (90. yüzdelik dilim)', `RIT ${readingRit(3, 90)}+`, `RIT ${readingRit(4, 90)}+`, '~1100L+'],
              ].map((row) => (
                <tr key={row[0]} className={`hover:bg-gray-50/50 ${row[0].includes('90.') ? 'bg-indigo-50/40' : ''}`}>
                  <td className="p-4 font-semibold text-gray-900 text-xs">{row[0]}</td>
                  <td className="p-4 text-gray-600 text-xs font-mono">{row[1]}</td>
                  <td className="p-4 text-gray-600 text-xs font-mono">{row[2]}</td>
                  <td className="p-4 text-gray-600 text-xs">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="rounded-2xl bg-indigo-600 p-6 flex flex-col sm:flex-row sm:items-center gap-5 my-8">
        <div className="flex-1">
          <p className="font-bold text-white text-lg mb-1">9 yaşındaki çocuğunuz tam olarak nerede duruyor?</p>
          <p className="text-indigo-100 text-sm leading-relaxed">
            Ücretsiz uyarlanabilir değerlendirmemiz Matematik, İngilizce, Sözel ve Sözel Olmayan
            Muhakeme&apos;yi kapsar. Uluslararası yüzdelik dilim. Hesap gerekmez. 25–35 dakika.
          </p>
        </div>
        <CtaLink href="/tr/akademik-degerlendirme" label="age9_tr_mid_cta" className="shrink-0 bg-white text-indigo-700 font-bold text-sm px-6 py-3 rounded-full hover:bg-indigo-50 transition-colors whitespace-nowrap text-center">
          Ücretsiz değerlendirmeyi başlat →
        </CtaLink>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">9 Yaşı İçin Muhakeme Puan Bantları</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Standartlaştırılmış muhakeme değerlendirmelerinde (ortalama 100, SD 15 ölçeği):
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Puan bandı</th>
                <th className="text-left p-4 font-semibold text-gray-700">Yüzdelik dilim</th>
                <th className="text-left p-4 font-semibold text-gray-700">Ne anlama gelir?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['< 85', '< 16.', 'Destekten yararlanabilir'],
                ['85–99', '16.–47.', 'Ortalamanın altı–ortalama'],
                ['100–114', '50.–82.', 'Ortalama–ortalamanın üstü'],
                ['115–129', '84.–97.', 'Üstün — üstün zekâ sevkini değerlendirin'],
                ['130+', '98.+', 'Son derece üstün — formal değerlendirme önerilir'],
              ].map((row) => (
                <tr key={row[0]} className={`hover:bg-gray-50/50 ${row[0] === '115–129' || row[0] === '130+' ? 'bg-indigo-50/40' : ''}`}>
                  <td className="p-4 font-mono font-semibold text-gray-900 text-xs">{row[0]}</td>
                  <td className="p-4 text-gray-600 text-xs">{row[1]}</td>
                  <td className="p-4 text-gray-600 text-xs leading-relaxed">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">9 Yaşında Ne Zaman Ek Test Değerlendirmelisiniz?</h2>
        <div className="space-y-2 mb-4">
          <Check>MAP veya eşdeğer testte sürekli 90. yüzdelik dilimin üzerinde puan alıyorsa</Check>
          <Check>Öğretmen çalışmanın çocuk için çok kolay geldiğini söylüyorsa</Check>
          <Check>5 yaşından önce okumaya başladıysa veya ileri matematiksel muhakeme gösteriyorsa</Check>
          <Check>Belirli konulara yoğun ve derin merak duyuyorsa</Check>
          <Cross>Çocuğunuz iyi notlar alıyor ama standartlaştırılmış testte düşük puan alıyorsa — önce nedenini anlayın</Cross>
          <Cross>Puan karışık (bazı alanda yüksek, bazılarında düşük) — ayrıntılı profil önce gereklidir</Cross>
        </div>
        <Callout color="amber">
          <strong>Önemli not:</strong> Üstün zekâ tanımlaması, tek bir testten çok birden fazla
          test puanı, öğretmen gözlemi ve ebeveyn görüşünü içeren bir portföy sürecidir. Hiçbir
          tek puan belirleyici değildir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sık Sorulan Sorular</h2>
        <div className="space-y-4">
          {[
            ['9 yaşında hangi MAP puanı iyi sayılır?', `3. sınıf (güz) için Matematik RIT ${mathRit(3, 50)} ortalama; ${mathRit(3, 75)} güçlü (75. yüzdelik dilim); ${mathRit(3, 90)}+ üstün zekâ aralığı (90. yüzdelik dilim). Okuma için: ${readingRit(3, 50)} ortalama; ${readingRit(3, 75)} güçlü; ${readingRit(3, 90)}+ üstün zekâ aralığı.`],
            ['9 yaşında hangi okuma düzeyi beklenir?', 'Sınıf düzeyindeki 9 yaşlı çocuklar yaklaşık Lexile 500–900L düzeyinde kitap okumalıdır. 90. yüzdelik dilimde olanlar 1100L+ okuyabilir — bu ortaokul üstü veya lise düzeyine karşılık gelir.'],
            ['9 yaşındaki çocuğum üstün zekâlı mı diye nasıl anlarım?', 'MAP puanlarının sürekli 90. yüzdelik dilimin üzerinde olması, öğretmen geri bildirimi ve erken gelişimsel belirtiler (erken okuma, ileri matematik) başvuruyu destekleyen göstergelerdir. Formal tanımlama okul veya özel değerlendirme gerektirir.'],
          ].map(([q, a]) => (
            <div key={q} className="border border-gray-100 rounded-xl p-5">
              <p className="font-semibold text-gray-900 mb-2 text-sm">{q}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Rehberler</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
          {[
            { href: '/tr/blog/cocugum-sinif-duzeyinde-mi', tag: 'Sınıf Düzeyi', title: 'Çocuğum Sınıf Düzeyinde mi? Bunu Gerçekten Nasıl Öğrenirsiniz' },
            { href: '/tr/blog/nwea-map-puanlari-aciklamasi', tag: 'Değerlendirme Rehberi', title: 'NWEA MAP Puanları 2026: Sınıfa Göre RIT Aralıkları' },
            { href: '/tr/blog/map-puani-global-karsilastirma', tag: 'Uluslararası', title: 'Çocuğunuzun MAP Puanı Küresel Olarak Ne Anlama Gelir?' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
              <div className="text-xs font-semibold text-indigo-600 mb-2">{link.tag}</div>
              <div className="font-semibold text-gray-900 text-sm leading-snug">{link.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  ),

  'staj-raporu-nasil-yazilir': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Staj raporu, staj bitiş not hesaplamasında belirleyici olan belgedir — ancak çoğu öğrenci ilk kez yazarken yapısı ve beklenen içerik hakkında net bir rehbere sahip olmadan başlar. Bu rehber, standart üniversite staj raporunun beş bölümünü, her bölüm için örnek cümle kalıplarını ve değerlendirici gözüyle sık yapılan hataları ele almaktadır.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Not: Erasmus+ veya AIESEC gibi uluslararası staj programları aracılığıyla yurt dışında staj yaptıysanız, rapor yapısı benzerdir — ancak ek olarak Learning Agreement'taki hedefler ve uluslararası bağlamda edinilen beceriler vurgulanmalıdır. <Link href="/tr/blog/uluslararasi-staj-programlari" className="text-indigo-600 hover:underline font-medium">Yurtdışı staj programları ve başvuru rehberi →</Link>
      </p>
    </>
  ),

  'staj-belgesi-nasil-alinir': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Zorunlu stajı tamamladıktan sonra iki temel belgeyi okula teslim etmeniz gerekir: <strong>staj defteri</strong> (süreç boyunca tuttuğunuz günlük kayıt) ve <strong>staj tamamlama belgesi</strong> (işyerinin stajın başarıyla bittiğini onaylayan resmi yazısı). Bu rehber ikincisine odaklanmaktadır: nereden alınır, neler içermeli ve şirket vermek istemezse ne yapılır.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Yurt dışında staj yaptıysanız — Erasmus+, IAESTE veya özel bir uzaktan program aracılığıyla — belge gereksinimleri farklılık gösterebilir; üniversitenizin uluslararası ofisi veya program koordinatörü hangi belgelerin kabul edileceğini belirler. <Link href="/tr/blog/uluslararasi-staj-programlari" className="text-indigo-600 hover:underline font-medium">Yurtdışı staj programları ve şartları →</Link>
      </p>
    </>
  ),

  'zorunlu-staj-haklari': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Türkiye'de zorunlu stajlar iki temel kanun çerçevesinde yürütülür: <strong>3308 sayılı Mesleki Eğitim Kanunu</strong> (meslek lisesi öğrencileri ve çıraklar için) ve <strong>5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu</strong> (tüm stajyerler için sigorta hakları). Bu rehber her iki kanunun stajyere sağladığı hakları — ücret, sigorta, çalışma saati ve izin — pratik düzeyde ele almaktadır.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Yurt dışında staj yapmayı değerlendiriyorsanız, Erasmus+ ve IAESTE gibi programların hak ve yükümlülükleri Türk iş hukukundan farklıdır; bu programlarda üniversiteniz ile ev sahibi kurum arasındaki Learning Agreement belirleyicidir. <Link href="/tr/blog/uluslararasi-staj-programlari" className="text-indigo-600 hover:underline font-medium">Yurtdışı staj programları — Erasmus+, AIESEC, IAESTE →</Link>
      </p>
    </>
  ),

  'pisa-2025-turkiye-sonuclari-kacinci-sirada': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        <strong>Türkiye PISA 2025 sonuçları:</strong> matematik 463 puan ile 81 ülke arasında yaklaşık 36. sırada (OECD ortalaması 472), okuma 479 puan ile OECD ortalamasının (476) üzerinde ve üst yarıda. Fen bilimlerinde ise 2022'ye göre iyileşme kaydeden az sayıdaki ülkeden biri. Tam ülke sıralaması, Türkiye'nin 2000'den bu yana seyri ve çocuğunuz için pratik çıkarımlar bu sayfada.
      </p>

      <h2>PISA 2025 matematik sıralaması: ilk 20 ülke</h2>
      <p>
        PISA 2025 matematik sıralamasının üst dilimi Doğu Asya ülkelerine aittir. Singapur 575 puanla zirvede; onu Japonya (536), Güney Kore (524), Tayvan (~519) ve Çin Macau (~516) izliyor. Avrupa'dan İsviçre (~508), Estonya (~505) ve Hollanda (~500) ilk 10'a giriyor. OECD ortalaması 472, Türkiye 463, Suudi Arabistan 394.
      </p>
      <p>
        Türkiye ile Singapur arasındaki 112 puanlık fark OECD'nin hesaplamalarına göre yaklaşık beş yıllık öğrenme avantajına karşılık gelir. Daha somut karşılaştırma: Türkiye İspanya (472) ve Fransa (475) ile aynı kümede yer alıyor; her ikisiyle aradaki fark 9–12 puan — istatistiksel olarak yakın.
      </p>

      <h2>PISA 2025 okuma sıralaması: Türkiye nerede?</h2>
      <p>
        Okuma alanında Türkiye 479 puanla OECD ortalamasının (476) üzerine çıktı. Bu, matematik karnesinden farklı ve dikkat çekici bir tablo: Türkiye okumada 81 ülke arasında üst yarıda konumlanıyor. Okuma liderliği Singapur'da (~543); Japonya (~530), Güney Kore (~526) ve İrlanda (~520) onu takip ediyor. Almanya 480, Fransa 471, İngiltere 505.
      </p>

      <h2>PISA 2025 fen bilimleri: Türkiye iyileşen 4 ülkeden biri</h2>
      <p>
        Fen bilimlerinde küresel tablo 2022'ye kıyasla çoğunlukla durağan ya da gerileme yönündeydi. Türkiye, İngiltere, Slovakya ve Kosta Rika ile birlikte iyileşme kaydeden az sayıdaki ülkeden biri oldu. Bu olumlu sinyal, matematik ve okumadaki görece durağanlığın aksine Türkiye eğitim sisteminde fen alanında gerçek bir kapasite artışının yaşandığına işaret ediyor olabilir; ya da örnekleme dönemi etkileri söz konusu olabilir. Resmi OECD raporu 2025 sonunda yayımlandığında kesin rakamlar netleşecek.
      </p>

      <h2>Türkiye'nin PISA'daki tarihsel yolculuğu (2000–2025)</h2>
      <p>
        Türkiye, PISA'nın ilk döngüsü olan 2000 yılında matematikte ~423 puanla katıldı — o dönemki OECD ortalamasının (~500) belirgin altında. 2003–2012 arasında istikrarlı bir yükseliş yaşandı; 2012'de Türkiye matematik puanını ~448'e taşıdı. 2015'ten 2018'e kadar süren bir duraklama döneminin ardından 2022 döngüsü Türkiye için güçlü bir toparlanma getirdi; hem matematik hem okumada 2018'e kıyasla iyileşme görüldü.
      </p>
      <p>
        2025 verileri bu toparlanmanın sürdüğünü gösteriyor: matematikteki ~463 puan, Türkiye'nin tarihi en yüksek PISA puanlarından biri. OECD ortalamasının ~9 puan gerisinde olmak, 2003'teki ~70 puanlık açıkla kıyaslandığında köklü bir iyileşmeyi temsil ediyor.
      </p>

      <h2>PISA nedir, neden önemli?</h2>
      <p>
        PISA (Programme for International Student Assessment — Uluslararası Öğrenci Değerlendirme Programı), OECD tarafından her üç yılda bir 15 yaşındaki öğrencilere uygulanan küresel bir değerlendirmedir. 91 ülkede gerçekleştirilir; matematik, okuma ve fen bilimlerini ölçer. 2025 döngüsüne hesaplamalı problem çözme de eklenmiştir.
      </p>
      <p>
        PISA'yı önemli kılan şey, müfredat bilgisini değil <em>uygulama becerisini</em> ölçmesidir: öğrenciye gerçek yaşam bağlamında bir problem verilir ve bunu çözmesi beklenir. Bu nedenle PISA puanı, ulusal sınav başarısıyla her zaman örtüşmez; ancak uzun vadeli akademik ve mesleki potansiyelin güçlü bir öngörücüsü olarak kabul görür.
      </p>

      <h2>PISA puanı ile LGS ve YKS: fark nedir?</h2>
      <p>
        LGS ve YKS müfredat bilgisini ve soru çözme hızını ölçerken PISA, öğrenilen bilgiyi yeni bağlamlara uygulama becerisini değerlendirir. Yüksek PISA puanı doğrudan yüksek LGS puanı anlamına gelmez; ancak her iki sınavda da başarılı olmak mümkündür. PISA türü sorularla pratik yapmak, analitik düşünce becerisini geliştirerek LGS'nin daha zorlu yorumlama sorularında da avantaj sağlayabilir.
      </p>

      <h2>Çocuğunuz Türkiye ortalamasının neresinde?</h2>
      <p>
        Türkiye'nin PISA ortalamasını bilmek, çocuğunuzun gerçek konumunu söylemez. Bunun için adaptif bir değerlendirmeye ihtiyacınız var: her çocuğun düzeyine göre ayarlanan, PISA ile aynı IRT (Madde Tepki Teorisi) altyapısını kullanan bir test. Eduentry'nin ücretsiz değerlendirmesi, 6–17 yaş arasındaki çocukları matematik, İngilizce, sözel ve sayısal akıl yürütme alanlarında test eder ve sonuçları uluslararası kıyaslamalı yüzdelik dilim olarak raporlar. Kayıt gerekmez, bir saatten kısa sürer.
      </p>
    </>
  ),

  'ib-diploma-nedir-turkiye-universite-avantaji': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        &ldquo;Çocuğumu IB okuluna mı göndereyim?&rdquo; sorusu, birkaç yıl önce yalnızca İstanbul&apos;un belirli mahallelerinde gündeme gelirken bugün Türkiye&apos;nin dört bir yanından ebeveynlerin gündemine girmiş durumda. Sebep açık: MEB diploması Türk üniversite sınavına hazırlar, IB Diploma ise Oxford&apos;dan Hollanda&apos;ya, ABD&apos;den Kanada&apos;ya doğrudan kapı açar. Ancak &ldquo;IB iyi&rdquo; demek kolay; hangi IB programının ne anlama geldiğini, A-Level veya Türk müfredatına kıyasla neyi kazandırıp neyi kaybettirdiğini anlamak çok daha değerlidir.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Bu rehber tam olarak o soruları yanıtlar: IB ailesi nasıl işler, Türkiye&apos;de hangi okullar IB veriyor, üniversitelere başvuruda gerçek avantaj nedir ve en önemlisi — çocuğunuz IB için doğru kişi mi?
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">IB Nedir? Uluslararası Bakalorya&apos;ya Genel Bakış</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Uluslararası Bakalorya (International Baccalaureate — IB), 1968 yılında Cenevre&apos;de kurulan, kâr amacı gütmeyen bir eğitim kuruluşudur. Bugün 160&apos;tan fazla ülkede 5.800&apos;den fazla okulda uygulanmaktadır. IB&apos;nin amacı yalnızca üniversiteye hazırlamak değil; &ldquo;eleştirel düşünen, bilgili ve ilkeli genç insanlar yetiştirmek&rdquo; olarak tanımlanmıştır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          IB bir okul değil, bir müfredat çerçevesidir. Bir okul IB akreditasyonu almak için IBO&apos;nun (International Baccalaureate Organization) belirlediği katı standartları karşılaması ve düzenli denetimden geçmesi gerekir. Bu nedenle &ldquo;IB okulu&rdquo; etiketini taşıyan her okul gerçekten bu standartları karşılıyor demektir — sıradan bir özel okulun satabileceği bir marka değildir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PYP, MYP ve DP: IB Programları Nasıl İşler?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          IB tek bir program değil, birbiriyle bağlantılı üç programdan oluşan bir ailedir. Çocuğun yaşına göre hangi programa girebileceği belirlidir.
        </p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left p-3 border border-gray-200 font-semibold">Program</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">Yaş aralığı</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">Türkiye&apos;deki karşılığı</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">Neden önemli?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 border border-gray-200 font-medium">PYP — İlk Yıllar</td>
                <td className="p-3 border border-gray-200">3–12 yaş</td>
                <td className="p-3 border border-gray-200">İlkokul dönemi</td>
                <td className="p-3 border border-gray-200">Merak ve araştırma temelli öğrenme alışkanlığı kazandırır</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="p-3 border border-gray-200 font-medium">MYP — Orta Yıllar</td>
                <td className="p-3 border border-gray-200">11–16 yaş</td>
                <td className="p-3 border border-gray-200">Ortaokul + lise 9–10. sınıf</td>
                <td className="p-3 border border-gray-200">DP&apos;ye hazırlık; zorunlu değil, güçlü avantaj</td>
              </tr>
              <tr>
                <td className="p-3 border border-gray-200 font-medium text-indigo-700">DP — Diploma Programı</td>
                <td className="p-3 border border-gray-200 font-medium text-indigo-700">16–19 yaş</td>
                <td className="p-3 border border-gray-200 text-indigo-700">Lise 11–12. sınıf</td>
                <td className="p-3 border border-gray-200 font-medium">Uluslararası üniversite başvurusunda kullanılan asıl belge budur</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye&apos;deki çoğu ailenin kastettiği şey <strong>IB Diploma Programı (DP)</strong>&apos;dır. PYP veya MYP, DP&apos;ye hazırlık açısından güçlü bir altyapı sunar ama asıl üniversite başvurusunda işe yarayan belge DP diplomasıdır. Bazı IB okulları üç programın tamamını sunarken bazıları yalnızca DP&apos;yi sunar — başvuru yaparken bunu netleştirin.
        </p>

        <p className="text-gray-700 leading-relaxed mb-3">
          DP&apos;de öğrenci 6 ders grubundan birer ders seçer: Dil ve Edebiyat, Dil Edinimi, Bireyler ve Toplumlar, Fen Bilimleri, Matematik ve Sanatlar. Derslerin üçü Yüksek Düzey (HL), üçü Standart Düzey (SL) olarak alınır. Buna ek olarak üç zorunlu unsur vardır:
        </p>

        <ul className="space-y-3 mb-4">
          <Bullet><strong>Genişletilmiş Deneme (EE):</strong> 4.000 kelimelik bağımsız araştırma makalesi. Üniversite tez yazımının bir provası; öğrenciye yönlendirilmemiş araştırma yapma deneyimi kazandırır.</Bullet>
          <Bullet><strong>Bilgi Teorisi (TOK):</strong> &ldquo;Neyi nasıl biliyoruz?&rdquo; sorusunu sorgulayan felsefe temelli ders. Eleştirel düşüncenin omurgasıdır; üniversite görüşmelerinde sıklıkla öne çıkar.</Bullet>
          <Bullet><strong>CAS — Yaratıcılık, Aktivite, Hizmet:</strong> Sanat, spor ve toplumsal sorumluluk projelerini kapsayan deneyimsel öğrenme. Üniversite başvuru dosyasında &ldquo;bütünsel öğrenci&rdquo; profilini somutlaştırır.</Bullet>
        </ul>

        <p className="text-gray-700 leading-relaxed">
          Maksimum puan 45&apos;tir: 6 dersten en fazla 42 puan, TOK ve EE kombinasyonundan en fazla 3 ek puan. 24 puan diploma eşiğidir; 38–40 puan dünya genelinde üst üniversiteler için rekabetçi bir seviyedir.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">IB Diploma vs Türk MEB Müfredatı: 5 Kritik Fark</h2>
        <p className="text-gray-700 leading-relaxed mb-5">
          Türk ebeveynlerin en sık sorduğu soru şudur: &ldquo;MEB okulu yeterli değil mi?&rdquo; Her iki sistemin de güçlü ve zayıf yanları vardır; ancak hedef yurt dışı üniversiteyse fark belirleyicidir.
        </p>

        <div className="space-y-4 mb-6">
          <div className="border border-gray-200 rounded-xl p-4">
            <p className="font-semibold text-gray-900 mb-1">1. Uluslararası tanınırlık</p>
            <p className="text-gray-600 text-sm leading-relaxed">MEB diploması Türk üniversitelerine başvuruda YKS puanıyla değerlendirilir; yurt dışı başvurularda ek belgeler, tercüme ve denklik süreçleri gerekir. IB Diploması 160+ ülkede doğrudan tanınan bir standarttır — ek denklik süreci yoktur, her üniversite ne aldığını tam olarak bilir.</p>
          </div>
          <div className="border border-gray-200 rounded-xl p-4">
            <p className="font-semibold text-gray-900 mb-1">2. Öğrenme yaklaşımı</p>
            <p className="text-gray-600 text-sm leading-relaxed">MEB müfredatı bilgi aktarımına ve sınav formatına odaklanır. IB, bilgiyi sorgulamayı, kaynakları değerlendirmeyi ve bağımsız araştırma yapmayı zorunlu kılar. Genişletilmiş Deneme bu farkın en somut göstergesidir; öğrenci 4.000 kelimelik bir araştırma makalesi yazarak bitirir.</p>
          </div>
          <div className="border border-gray-200 rounded-xl p-4">
            <p className="font-semibold text-gray-900 mb-1">3. Derinlik vs genişlik</p>
            <p className="text-gray-600 text-sm leading-relaxed">MEB daha fazla ders ve daha geniş kapsam sunar. IB 6 konuya odaklanır; HL dersleri derinlemesine işlenir. Bu, üniversitenin ilk yılında hem daha hazırlıklı olmayı hem de bazı okullarda kredi alarak ileri derslerden başlamayı sağlar.</p>
          </div>
          <div className="border border-gray-200 rounded-xl p-4">
            <p className="font-semibold text-gray-900 mb-1">4. İkinci dil zorunluluğu</p>
            <p className="text-gray-600 text-sm leading-relaxed">IB, Dil Edinimi grubu kapsamında İngilizcenin yanı sıra ikinci bir yabancı dil veya ana dilde çalışmayı gerektirir. Bu, uluslararası ortamlarda doğal olarak çok dilli bir profil oluşturur ve başvuru dosyasında belgelenmiş bir avantaj sağlar.</p>
          </div>
          <div className="border border-gray-200 rounded-xl p-4">
            <p className="font-semibold text-gray-900 mb-1">5. Toplumsal katılım (CAS)</p>
            <p className="text-gray-600 text-sm leading-relaxed">MEB&apos;de zorunlu sosyal sorumluluk veya sanat etkinliği yoktur. IB&apos;nin CAS zorunluluğu, üniversite başvuru dosyalarında giderek daha fazla aranan &ldquo;bütünsel öğrenci&rdquo; profilini somut biçimde ve belgelenmiş olarak ortaya koyar.</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">IB Diploma vs A-Level: Hangisi Daha Stratejik?</h2>
        <p className="text-gray-700 leading-relaxed mb-5">
          Yurt dışında lise okumak veya İngiltere&apos;yi hedeflemek isteyenler için bu karşılaştırma kritiktir. İkisi çok farklı felsefeler üzerine kuruludur.
        </p>

        <div className="overflow-x-auto mb-5">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left p-3 border border-gray-200 font-semibold">Kriter</th>
                <th className="text-left p-3 border border-gray-200 font-semibold text-indigo-700">IB Diploma</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">A-Level</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 border border-gray-200">Kapsam</td>
                <td className="p-3 border border-gray-200">6 konu (geniş, dengeli)</td>
                <td className="p-3 border border-gray-200">3–4 konu (dar, derin)</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="p-3 border border-gray-200">İngiltere üniversiteleri</td>
                <td className="p-3 border border-gray-200">Tanınır, güçlü</td>
                <td className="p-3 border border-gray-200">Tercih edilen standart</td>
              </tr>
              <tr>
                <td className="p-3 border border-gray-200">ABD üniversiteleri</td>
                <td className="p-3 border border-gray-200 font-medium text-indigo-700">Çok güçlü, tercih edilen</td>
                <td className="p-3 border border-gray-200">Tanınır ama daha az yaygın</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="p-3 border border-gray-200">Hollanda / Avrupa</td>
                <td className="p-3 border border-gray-200 font-medium text-indigo-700">Direkt kabul, ideal</td>
                <td className="p-3 border border-gray-200">Bazı okullarda ek belge</td>
              </tr>
              <tr>
                <td className="p-3 border border-gray-200">Araştırma & yazma zorunluluğu</td>
                <td className="p-3 border border-gray-200 font-medium">Var (EE + TOK)</td>
                <td className="p-3 border border-gray-200">Yok</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="p-3 border border-gray-200">Türkiye&apos;deki okul sayısı</td>
                <td className="p-3 border border-gray-200 font-medium text-indigo-700">20+ akredite okul</td>
                <td className="p-3 border border-gray-200">Yok denecek kadar az</td>
              </tr>
            </tbody>
          </table>
        </div>

        <Callout color="amber">
          <strong>Pratik gerçek:</strong> A-Level&apos;ı Türkiye&apos;de bulmak neredeyse imkânsızdır. İngiltere&apos;de bir boarding school veya sixth form college&apos;a gitmeden A-Level yapmak mümkün değildir. Hedef birden fazla ülkedeyse veya yurt içinde kalarak hazırlık yapmak istiyorsanız IB açık ara daha erişilebilir ve stratejik bir seçimdir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">IB&apos;nin Üniversite Avantajı: Oxford&apos;dan Hollanda&apos;ya</h2>
        <p className="text-gray-700 leading-relaxed mb-5">
          IB Diploması 160&apos;tan fazla ülkedeki 2.000&apos;den fazla üniversite tarafından tanınır. Ancak &ldquo;tanınma&rdquo; tek başına pek bir şey ifade etmez. Önemli olan <em>nasıl</em> tanındığıdır.
        </p>

        <div className="space-y-5 mb-6">
          <div>
            <p className="font-semibold text-gray-900 mb-1">Oxford ve Cambridge</p>
            <p className="text-gray-700 text-sm leading-relaxed">Oxbridge&apos;in çoğu programı IB için 38–45 puan ve belirli HL derslerde 6–7 puan şartı koyar. Oxford Tıp için tipik şart 39 puan; Chemistry, Biology veya Physics&apos;ten HL 7. Bu rakamlar A-Level AAA* şartıyla yakın bir eşdeğerlikte değerlendirilir. Pek çok Oxbridge aday görüşmesinde IB&apos;nin EE ve TOK deneyimi olumlu karşılanır çünkü üniversite öncesi araştırma düşüncesinin somut kanıtıdır.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">Russell Group ve İngiltere</p>
            <p className="text-gray-700 text-sm leading-relaxed">UCL, Imperial, LSE, Edinburgh gibi okullar IB için genellikle 35–38 puan ister. Yüksek HL puanları (6–7) bazı programlarda birinci yıl muafiyeti sağlayabilir; bu hem zamandan hem öğrencinin bant genişliğinden kazanç demektir.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">ABD Üniversiteleri</p>
            <p className="text-gray-700 text-sm leading-relaxed">Harvard, MIT, Yale gibi elit okullarda IB, özellikle HL derslerindeki yüksek puanlarla güçlü bir dosya oluşturur. ABD üniversiteleri IB&apos;nin &ldquo;bütünsel&rdquo; yapısını — CAS, EE, TOK — değerli bulur çünkü bu unsurlar sınav notunun ötesinde karakter ve merakı belgeler. HL&apos;de 5–7 puan alanlar bazı okullarda AP (Advanced Placement) eşdeğeri kredi alabilir.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">Hollanda Üniversiteleri</p>
            <p className="text-gray-700 text-sm leading-relaxed">Delft, Amsterdam, Leiden, Groningen gibi üniversiteler IB Diplomasını doğrudan kabul eder. Hollanda, İngilizce öğretim programlarının bolluğu ve İngiltere&apos;ye kıyasla uygun ücretleriyle Türk aileler arasında giderek popülerleşmektedir. IB bu hedef için neredeyse ideal bir yeterlilik belgesidir — özellikle Matematik AA veya AI HL ve fen dersleri güçlüyse.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">Türkiye&apos;deki Seçici Üniversiteler</p>
            <p className="text-gray-700 text-sm leading-relaxed">Boğaziçi Üniversitesi, ODTÜ ve Bilkent bazı programlarında IB öğrencilerini özel yoldan değerlendirir. Yurt dışında okuyup ileride Türkiye&apos;ye dönmeyi planlayan aileler için bu önemli bir güvencedir.</p>
          </div>
        </div>
      </section>

      <div className="my-8 bg-indigo-50 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-gray-900">Çocuğunuz IB için akademik olarak nerede duruyor?</p>
          <p className="text-sm text-gray-600 mt-1">IB Diploma, matematik, sözel akıl yürütme ve fen bilimlerinde güçlü bir temel gerektirir. Ücretsiz değerlendirmemiz çocuğunuzun uluslararası kıyaslamalı yüzdelik dilimini yaklaşık 1 saatte belirler. Hesap gerekmez.</p>
        </div>
        <CtaLink href="/tr/akademik-degerlendirme" label="ib_diploma_tr_mid_cta" className="shrink-0 bg-indigo-600 text-white font-bold text-sm px-6 py-3 rounded-full hover:bg-indigo-700 transition-colors whitespace-nowrap text-center">
          Ücretsiz değerlendirmeyi başlat →
        </CtaLink>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Türkiye&apos;de IB Okulları: Kimler Kabul Ediyor?</h2>
        <p className="text-gray-700 leading-relaxed mb-5">
          Türkiye&apos;de IBO tarafından akredite edilmiş 20&apos;den fazla okul bulunmaktadır. Aşağıda en tanınmış olanlar yer almaktadır.
        </p>

        <div className="space-y-3 mb-6">
          <div className="border-l-4 border-indigo-200 pl-4 py-1">
            <p className="font-semibold text-gray-900">Robert Kolej — İstanbul</p>
            <p className="text-sm text-gray-600 mt-0.5">Türkiye&apos;nin en seçici liselerinden biri; MYP ve DP sunar. Giriş sınavla olur, güçlü burs programı vardır. Mezunlarının büyük çoğunluğu uluslararası üniversitelere yerleşir.</p>
          </div>
          <div className="border-l-4 border-indigo-200 pl-4 py-1">
            <p className="font-semibold text-gray-900">Hisar School — İstanbul</p>
            <p className="text-sm text-gray-600 mt-0.5">PYP, MYP ve DP&apos;nin tamamını sunan tam IB okulu. İngilizce ağırlıklı eğitim, kapsamlı uluslararası üniversite yönlendirmesi.</p>
          </div>
          <div className="border-l-4 border-indigo-200 pl-4 py-1">
            <p className="font-semibold text-gray-900">Enka Schools — İstanbul</p>
            <p className="text-sm text-gray-600 mt-0.5">İlkokuldan liseye tam IB müfredatı. Yabancı uyruklu aile çocukları da dahil geniş uluslararası öğrenci profili.</p>
          </div>
          <div className="border-l-4 border-indigo-200 pl-4 py-1">
            <p className="font-semibold text-gray-900">TED Ankara Koleji — Ankara</p>
            <p className="text-sm text-gray-600 mt-0.5">IB DP sunan köklü Ankara okulu. Güçlü akademik kadro ve üniversite yönlendirme desteği.</p>
          </div>
          <div className="border-l-4 border-indigo-200 pl-4 py-1">
            <p className="font-semibold text-gray-900">Bilkent Laboratory School (BLIS) — Ankara</p>
            <p className="text-sm text-gray-600 mt-0.5">Bilkent Üniversitesi bünyesindeki bu okul IB programı sunmakta ve üniversiteye geçiş açısından güçlü bir köprü oluşturmaktadır.</p>
          </div>
          <div className="border-l-4 border-indigo-200 pl-4 py-1">
            <p className="font-semibold text-gray-900">Istanbul International Community School (IICS) — İstanbul</p>
            <p className="text-sm text-gray-600 mt-0.5">Yabancı uyruklu ve Türk öğrencilere açık tam IB okulu. Yoğun uluslararası sınıf ortamı.</p>
          </div>
        </div>

        <Callout color="indigo">
          <strong>Not:</strong> Yukarıdaki liste örnektir; Türkiye&apos;deki tüm IB okullarını kapsamaz. Güncel akredite okul listesi için <strong>ibo.org/find-an-ib-school</strong> adresini ziyaret edin, okulun sunduğu programlar (PYP/MYP/DP) ve burs imkânları için doğrudan kurumla iletişime geçin.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">IB Ne Kadara Mal Olur?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Türkiye&apos;deki IB okullarının büyük çoğunluğu özel okuldur ve yıllık ücretler okula göre önemli ölçüde farklılık gösterir.
        </p>
        <ul className="space-y-3 mb-4">
          <Bullet>Türkiye&apos;deki özel IB okulları: Yıllık yaklaşık 20.000–60.000 USD aralığında (okula ve kura göre değişir)</Bullet>
          <Bullet>Robert Kolej sınav performansına ve ihtiyaca göre kapsamlı burs sağlar; benzer programlar diğer kurumlarda da mevcuttur</Bullet>
          <Bullet>IBO&apos;ya ödenen sınav ücretleri: Yaklaşık 1.000–1.500 USD ek maliyet</Bullet>
          <Bullet>Yurt dışı boarding school: Yıllık 40.000–100.000 USD ve üzeri — Türkiye&apos;deki IB okullarına kıyasla genellikle çok daha pahalı</Bullet>
        </ul>
        <p className="text-sm text-gray-500">* Ücretler kura ve yıla göre hızlı değişebilir; yukarıdaki rakamlar yönlendiricidir, başvuru öncesi okulla teyit edilmelidir.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Çocuğunuz IB için Doğru Kişi mi?</h2>
        <p className="text-gray-700 leading-relaxed mb-5">
          IB, herkes için doğru tercih değildir. Bu soruyu dürüstçe yanıtlamak hem çocuğunuzu gereksiz baskıdan korur hem de doğru adımı atmanızı sağlar.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-green-50 rounded-xl p-5">
            <p className="font-semibold text-green-800 mb-3">IB için güçlü işaretler</p>
            <ul className="space-y-2">
              <Check>Öğrenmeye gerçekten meraklı; &ldquo;neden?&rdquo; sorusunu sever</Check>
              <Check>Birden fazla konuda güçlü; tek bir alana sıkışmak istemez</Check>
              <Check>Öz disiplinli; ödevleri hatırlatmadan takip eder</Check>
              <Check>Uzun vadeli proje yönetebilir (EE gibi)</Check>
              <Check>İngilizce yeterliliği güçlü veya gelişme kapasitesi yüksek</Check>
              <Check>Toplumsal katılıma ilgi duyar (CAS için)</Check>
            </ul>
          </div>
          <div className="bg-amber-50 rounded-xl p-5">
            <p className="font-semibold text-amber-800 mb-3">Dikkat edilmesi gereken durumlar</p>
            <ul className="space-y-2">
              <Cross>Akademik temel zayıf; matematik veya okuma becerisi yaş düzeyinin belirgin altında</Cross>
              <Cross>Motivasyon tamamen dışsal; sınav baskısı altında çöküyor</Cross>
              <Cross>Hedef yalnızca Türk üniversitesi; YKS rotası daha verimli olabilir</Cross>
              <Cross>İngilizce B2 düzeyinin altında ve yoğun takviye planı yok</Cross>
            </ul>
          </div>
        </div>

        <p className="text-gray-700 leading-relaxed mb-4">
          IB&apos;nin en zorlu yanlarından biri geniş kapsamıdır: hem fen hem sosyal bilimler hem dil hem de sanat gerektirir. Çocuğunuzun sözel ve sayısal akıl yürütme becerilerinin dengeli olduğunu bilmek bu kararı vermeden önce çok değerlidir. Güçlü bir sözel muhakeme skoru merakı ve dil yeterliliğini, güçlü bir sayısal skor ise matematik ve fen hazırlığını gösterir — IB&apos;de her ikisi de gereklidir.
        </p>

        <Callout color="emerald">
          <strong>Pratik öneri:</strong> IB başvuru kararı vermeden önce çocuğunuzun uluslararası kıyaslamalı akademik profilini objektif biçimde görün. Sezgiyle değil, somut bir temelle başvurmanız hem okul seçimini hem de IB&apos;ye hazırlık sürecini çok daha verimli kılar.
        </Callout>
      </section>
    </>
  ),

  'cocugun-guclu-ve-zayif-yonleri-7-14-yas': (
    <>
      <section className="mb-10">
        <p className="text-gray-700 leading-relaxed mb-4">
          &ldquo;Matematiği çözmekte güçlük çekiyor, bu normal mi?&rdquo; &ldquo;Okumayı seviyor ama sayıları hiç tutmuyor.&rdquo; &ldquo;Herkesten önce bitiyor ama yazmaya bir türlü oturmuyor.&rdquo; Bu soruları soran her ebeveyn, aslında aynı şeyi arıyor: çocuğunun nerede gerçekten güçlü, nerede gerçek bir desteğe ihtiyacı var?
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sorunun zorluğu şurada: 7 ile 14 yaş arasındaki beyin hızla değişir. 8 yaşında &ldquo;zayıf&rdquo; görünen bir beceri, 10 yaşında olgunlaşmış olabilir. Ya da tam tersi — erken ilkokul döneminde hiç sorun yokmuş gibi görünürken orta okula geçişte ciddi bir boşluk ortaya çıkabilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu rehber, 7–14 yaş aralığındaki dört gelişim dönemini, her dönemde hangi güçlü ve zayıf yönlerin tipik olduğunu, hangilerinin gerçek bir dikkat gerektirdiğini ve ebeveyn olarak nasıl objectif bir profil elde edebileceğinizi açıklıyor.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Güçlü ve zayıf yön nedir gerçekte?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Pek çok ebeveyn &ldquo;güçlü yön&rdquo; ile &ldquo;iyi not&rdquo;u özdeşleştirir. Oysa akademik başarı bir çıktıdır; güçlü yön ise o çıktıyı üretmeye olanak tanıyan altta yatan bilişsel kapasitedir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bilişsel güçlü yönler dört ana başlık altında düşünülebilir:
        </p>
        <ul className="mb-4 space-y-2">
          <li><strong>Sözel akıl yürütme:</strong> Dil anlama, kelime ilişkilendirme, metin yorumlama.</li>
          <li><strong>Sayısal muhakeme:</strong> Sayı örüntüleri, matematiksel ilişkiler, nicel düşünme.</li>
          <li><strong>Uzamsal-görsel düşünme:</strong> Şekil döndürme, harita okuma, tasarım.</li>
          <li><strong>Çalışan bellek ve yürütücü işlev:</strong> Bilgiyi aklında tutarken işleyebilme, planlama, dikkati yönetme.</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Zayıf yön ise genellikle iki anlamdan birini taşır: ya kişinin profilinde diğer alanlara göre göreceli olarak daha az güçlü olan bir alan (bu bir sorun değil, her çocukta vardır), ya da yaş normlarının belirgin biçimde altında kalan bir gecikme (bu incelenmesi gereken bir durumdur). İkisini birbirine karıştırmak hem gereksiz kaygıya hem de gerçek desteğin gecikmesine yol açar.
        </p>
        <Callout color="indigo">
          <strong>Temel kural:</strong> Profil içindeki göreceli zayıflık bir sorun değil, bir haritadır. Yaş normlarından belirgin sapma ise dikkat gerektiren bir sinyaldir.
        </Callout>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">7–8 yaş: Büyük farklılık, küçük panik</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          İlkokul 2–3. sınıf döneminde çocuklar arasındaki farklılıklar dikkat çekici biçimde büyüktür — ve bu tamamen normaldir. Okuma hızındaki, sayı otomasyonundaki ve yazı organizasyonundaki dağılım bu yaşta en geniş halindedir.
        </p>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Bu dönemde sık görülen güçlü yönler</h3>
        <ul className="mb-4 space-y-1">
          <li><strong>Sözel akıcılık:</strong> Hikaye anlatma, kelime çağrışımı, zengin sözlü dil.</li>
          <li><strong>Görsel-uzamsal düşünme:</strong> Yapboz, inşa oyunları, çizim, lego.</li>
          <li><strong>Örüntü fark etme:</strong> Sayı dizilerini ve tekrarlayan yapıları hızlı görme.</li>
          <li><strong>Somut akıl yürütme:</strong> Ellerinde tutabilecekleri, görebilecekleri şeylerle öğrenme.</li>
        </ul>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Bu dönemde gelişimsel olarak normal olan &ldquo;zayıflıklar&rdquo;</h3>
        <ul className="mb-4 space-y-1">
          <li>Yazılı ifadeyi organize etmekte güçlük (beyindeki yazı-dil bağlantısı henüz oturtulmuştur).</li>
          <li>Dikkat süresinin kısalığı (20–30 dakika sürekli odak bu yaşta üst sınırdır).</li>
          <li>Matematik olgularını ezberlemekte yavaşlık (3. sınıfın sonuna dek normal kabul edilir).</li>
          <li>Soyut kavramlarla güçlük (&ldquo;daha büyük olan sayı hangisidir&rdquo; anlaşılır ama &ldquo;değişken&rdquo; henüz soyuttur).</li>
        </ul>
        <Callout color="amber">
          <strong>Ne zaman dikkat gerekir?</strong> 3. sınıf sonunda okuma hâlâ söküm düzeyindeyse (hece hece okuma, sıklıkla hata), bu mutlaka incelenmeli. Erken tespit olan disleksi ve okuma güçlükleri çok daha iyi yanıt verir.
        </Callout>
        <h3 className="text-lg font-semibold text-gray-800 mt-4 mb-3">Ebeveyn olarak ne yapabilirsiniz?</h3>
        <ul className="mb-4 space-y-1">
          <li>Çocuğunuzla yüksek sesle okuyun — anlama üzerine konuşun.</li>
          <li>Hafıza kartları yerine sayı oyunları (Uno, Dobble, zar oyunları).</li>
          <li>Kısa odak süreleri ile çalışın, uzun seans zorlamayın.</li>
          <li>Kardeşi veya sınıf arkadaşıyla kıyaslamamaya özen gösterin.</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">9–10 yaş: Anlama okumayı geçiyor</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bu dönemde okuma becerisi bir kırılma noktasına ulaşır: artık &ldquo;okumayı öğrenme&rdquo; değil, &ldquo;öğrenmek için okuma&rdquo; evresi başlar. Soyut düşünme kıvılcımları çakılmaya başlar ve özellikle matematik alanında bireysel farklılıklar belirginleşir.
        </p>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Bu dönemde sık görülen güçlü yönler</h3>
        <ul className="mb-4 space-y-1">
          <li><strong>Mantıksal muhakeme:</strong> &ldquo;Neden?&rdquo; sorularına sistematik yanıt verme.</li>
          <li><strong>Sözel tartışma:</strong> Argüman kurma, karşı görüş üretme, ikna.</li>
          <li><strong>Uzamsal bulmacalar:</strong> Rubik&apos;s küp, satranç, geometri oyunları.</li>
          <li><strong>Hafıza kapasitesi:</strong> Hikaye detaylarını, tarihleri, bilgileri uzun süre tutma.</li>
        </ul>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Bu dönemde dikkat gerektiren durumlar</h3>
        <ul className="mb-4 space-y-1">
          <li>Okuma akıcı olmasına karşın okuduğunu anlamama — bu gelişimsel değil, gerçek bir güçlüktür.</li>
          <li>Matematik kelime problemlerinde sürekli kaybolma (hesaplama iyi ama problem kuramıyor).</li>
          <li>Yazı organizasyonunun 4. sınıfta hâlâ bir başlangıç-orta-son yapısı taşımaması.</li>
        </ul>
        <Callout color="emerald">
          <strong>Bu yaşın en büyük fırsatı:</strong> Güçlü bir sözel muhakeme, ortaokuldaki Türkçe, tarih ve sosyal bilimler performansını doğrudan şekillendirir. Güçlü bir sayısal muhakeme ise matematik ve fen başarısının erken habercisidir. İkisi birlikte yüksekse, okul dışı zenginleştirme programları bu dönemde büyük etki yaratır.
        </Callout>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">11–12 yaş: Çalışan bellek devreye giriyor</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ortaokul 6–7. sınıf, birçok ebeveyn için sürpriz bir dönemdir. &ldquo;İlkokulda hiç sorun yoktu, birden zorlandı&rdquo; şikayeti tam bu yaşta ortaya çıkar. Bunun nedeni bilişsel bir gerileme değil; ders sayısının artması, her dersin kendi organizasyon talebiyle gelmesi ve soyut düşünme beklentisinin ani yükselişidir.
        </p>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Bu dönemde sık görülen güçlü yönler</h3>
        <ul className="mb-4 space-y-1">
          <li><strong>Soyut örüntü tanıma:</strong> Cebir, geometri, mantık problemleri.</li>
          <li><strong>Sözel akıl yürütme:</strong> Metin analizinde derinleşme, edebiyat tartışmaları.</li>
          <li><strong>Sistemli düşünme:</strong> Karmaşık konuları hiyerarşik olarak organize etme.</li>
          <li><strong>Yaratıcı problem çözme:</strong> Standart yolun dışına çıkma kapasitesi.</li>
        </ul>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Bu dönemde sık görülen &ldquo;zayıflıklar&rdquo;</h3>
        <ul className="mb-4 space-y-1">
          <li>Zaman yönetimi (çalışan bellek yükü artınca planlama kapasitesi daralır).</li>
          <li>Uzun ödevlerde parçalara bölme güçlüğü.</li>
          <li>Birden fazla derste eş zamanlı deadline yönetimi.</li>
          <li>&ldquo;Dağınıklık&rdquo; ve &ldquo;unutkanlık&rdquo; (çoğunlukla gerçek yürütücü işlev gecikmesidir, tembelllik değil).</li>
        </ul>
        <Callout color="amber">
          <strong>LGS farkındalığı bu dönemde başlar.</strong> 6–7. sınıftan itibaren &ldquo;hangi konularda gerçekten güçlüm&rdquo; sorusuna yanıt aramaya başlamak, 8. sınıf hazırlığını reaktif değil proaktif kılar.
        </Callout>
        <h3 className="text-lg font-semibold text-gray-800 mt-4 mb-3">Ebeveyn olarak ne yapabilirsiniz?</h3>
        <ul className="mb-4 space-y-1">
          <li>Haftalık görsel plan takvimi (liste değil, görsel).</li>
          <li>Ödevleri mikro-görevlere bölün: &ldquo;3 paragraf yaz&rdquo; yerine &ldquo;ilk cümleyi yaz&rdquo;.</li>
          <li>Güçlü alan üzerinden zayıf alana köprü kurun (sözel güçlüyse matematiği hikayeleştirin).</li>
          <li>Öğretmenden değil, çocuğunuzdan öğrenin: &ldquo;Bu derste kendini nasıl hissediyorsun?&rdquo;</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">13–14 yaş: Profil artık okunabilir</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          8. sınıf ve lise 1. sınıfta bilişsel profil büyük ölçüde istikrar kazanır. Bu, &ldquo;artık değişmez&rdquo; anlamına gelmez; ama &ldquo;artık güvenilir biçimde ölçülebilir&rdquo; anlamına gelir. Alan seçimi kararının verildiği bu dönem, ebeveynler için en kritik noktadır.
        </p>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Bu dönemde sık görülen güçlü yönler</h3>
        <ul className="mb-4 space-y-1">
          <li><strong>Soyut akıl yürütme:</strong> Cebir ve geometride genelleme, bilimsel hipotez kurma.</li>
          <li><strong>Analitik okuma:</strong> Metin içindeki örtük anlam ve varsayımları çözme.</li>
          <li><strong>Sayısal muhakeme:</strong> Verileri yorumlama, istatistiksel düşünme.</li>
          <li><strong>Metacognition (ne bildiğini bilme):</strong> Bu yaşta gelişen en değerli beceri.</li>
        </ul>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Bu dönemde dikkat gerektiren durumlar</h3>
        <ul className="mb-4 space-y-1">
          <li>Sınav kaygısı — özellikle LGS baskısı altında çalışan belleği felç edebilir.</li>
          <li>Baskı altında okuma hızının düşmesi.</li>
          <li>Birden fazla kavramı entegre ederek yeni bir sonuç üretme güçlüğü.</li>
          <li>Nasıl çalışılacağını bilmeme (strateji eksikliği, bilgi eksikliği değil).</li>
        </ul>
        <Callout color="indigo">
          <strong>Alan seçimi öncesi en önemli adım:</strong> Çocuğunuzun sözel ve sayısal muhakeme profilini somut biçimde görmek. &ldquo;Matematiği seviyor&rdquo; veya &ldquo;Türkçe'si güçlü&rdquo; gibi gözlem temelli izlenimler alan seçimini karşılayabilecek kadar güvenilir değildir; uluslararası normlara göre ölçülmüş bir profil çok daha sağlam bir karar zemini sağlar.
        </Callout>
      </section>

      <CtaLink href="/tr/akademik-degerlendirme" label="strengths_tr_mid_cta">
        Çocuğunuzun akademik profilini görün → ücretsiz değerlendirme
      </CtaLink>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Güçlü ve zayıf yönleri tespit etmenin 4 yolu</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ebeveynler genellikle çocuklarının güçlü ve zayıf yönlerini üç kaynaktan öğrenir: karne notları, öğretmen yorumları ve çocukla sohbet. Bunların her biri değerlidir — ama yeterli değildir.
        </p>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">1. Adaptif bilişsel değerlendirme</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          En güvenilir yöntem. Çocuğun düzeyine göre otomatik olarak ayarlanan, sözel, sayısal ve uzamsal becerileri ayrı ayrı ölçen ve sonuçları yaş normlarıyla karşılaştıran bir test, profil içindeki güçlü ve zayıf alanları objektif biçimde ortaya koyar. Okul notlarından farklı olarak müfredattan bağımsızdır; öğrenilmiş içeriği değil, bilişsel kapasiteyi ölçer.
        </p>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">2. Gözlem: Çocuk ne zaman en enerjik?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Zorlamadan, içten gelerek ne yapıyor? Uzun süre odaklandığı, zaman geçtiğini unuttuğu, kendi kendine daha zor hale getirdiği aktiviteler güçlü yönlere işaret eder. Bu gözlemi sistematik biçimde not alın: hangi dersler, hangi oyunlar, hangi sorular?
        </p>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">3. Çocuğun kendi görüşü</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          &ldquo;Hangi dersi en çok seviyorsun?&rdquo; yerine &ldquo;Hangi derste ne yapman gerektiğini en çok anlıyorsun?&rdquo; sorusu daha açıklayıcıdır. Özellikle 11 yaşından sonra çocuklar kendi öğrenme profillerini şaşırtıcı biçimde iyi tanımlayabilir. Metacognition bu yaşta gelişmektedir — sormak onu güçlendirir.
        </p>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">4. Öğretmen geri bildirimi (doğru sorularla)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          &ldquo;Nasıl gidiyor?&rdquo; yerine &ldquo;Sözel anlatımda ve yazılı ifadede farkında olduğunuz bir güç ya da güçlük var mı?&rdquo; gibi spesifik sorular çok daha işlevsel yanıtlar getirir. Öğretmenler genellikle performans aralığını ve sınıf normunu bilir; bunu sormak hem bilgi almanızı hem de destek talebinizi netleştirir.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Zayıf yönler tehlike işareti mi?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çoğu zaman değil. Profil içindeki göreceli zayıflık, her çocukta bulunur ve çoğunlukla güçlü alanlara yönelimin doğal bir sonucudur. Sözel muhakemesi çok güçlü bir çocuğun sayısal muhakemesi ortalamada kalabilir — bu onu matematikte zorlamak için değil, güçlü yönü üzerine inşa etmek için bir haritadır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dikkat gerektiren durumlar şunlardır:
        </p>
        <ul className="mb-4 space-y-2">
          <li><strong>Yaşa göre belirgin gecikme:</strong> 10 yaşında hâlâ söküm düzeyinde okuma, 12 yaşında iki basamaklı toplama hatası, 14 yaşında basit metin anlamama — bunlar incelenmeli.</li>
          <li><strong>Günlük yaşamı etkileyen yürütücü işlev güçlüğü:</strong> Sıradan organizasyon görevlerinde kalıcı başarısızlık (sürekli kaybolan eşyalar, hiç tamamlanmayan ödevler, aşırı geç uyuma) bir nörogelişimsel değerlendirmeyi hak edebilir.</li>
          <li><strong>Okul reddine dönüşen kaygı:</strong> Hafif sınav kaygısı normaldir; okuldan kaçınmaya dönüşen kaygı değildir.</li>
        </ul>
        <Callout color="rose">
          <strong>Önemli:</strong> Zayıf yön ile öğrenme güçlüğü arasındaki sınır, kapsamlı bir değerlendirme olmadan belirlenemez. &ldquo;Sadece tembel&rdquo; ya da &ldquo;sadece dikkat dağınıklığı&rdquo; açıklamaları çoğu zaman gerçek bir nörogelişimsel tabloyu maskeler. Şüphe varsa erken müdahale her zaman beklemeyi geçer.
        </Callout>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ebeveyn olarak 5 somut adım</h2>
        <ul className="mb-4 space-y-3">
          <li>
            <strong>1. Bir temel oluşturun.</strong> Adaptif bir değerlendirme veya sistematik gözlem aracılığıyla mevcut profili belgeleyin. &ldquo;Nasıl gidiyor?&rdquo; yerine &ldquo;Nerede duruyoruz?&rdquo; sorusunu sorun.
          </li>
          <li>
            <strong>2. Güçlü alandan başlayın.</strong> Zayıf alanı güçlendirmek için önce güçlü alanı tanıyın ve kutlayın. Kimlik ve özgüven bu zeminden büyür.
          </li>
          <li>
            <strong>3. Zayıf alana aynı yöntemle yaklaşmayın.</strong> Daha fazla alıştırma çoğunlukla işe yaramaz. Farklı bir sunum biçimi (görsel, hareket, hikaye) veya bağlantı noktası (güçlü alandan köprü) daha etkilidir.
          </li>
          <li>
            <strong>4. Kardeş ve sınıf arkadaşı kıyaslamasından kaçının.</strong> Karşılaştırma motivasyonu değil, kaygıyı besler. Referans noktanız çocuğunuzun dünkü hali olsun.
          </li>
          <li>
            <strong>5. Altı ayda bir yeniden değerlendirin.</strong> Profil değişir. 7 yaşındaki tablo 10 yaşında geçerli olmayabilir. Düzenli profil takibi hem gelişimi görünür kılar hem de erken müdahale fırsatı yaratır.
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sonuç: Profil bir kader değil, bir harita</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Çocuğunuzun güçlü ve zayıf yönlerini bilmek, onu bir kalıba sokmak için değil — ona doğru desteği zamanında vermek, güçlü yanlarını görünür kılmak ve geleceğe dair kararları (okul seçimi, alan tercihi, destek programı) sezgiyle değil somut bir temelle almak içindir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          7 ile 14 yaş arasındaki pencere hem bilişsel esnekliğin en yüksek olduğu, hem de kimlik ve özgüvenin şekillendiği dönemdir. Bu dönemde doğru bilgi sahibi olan ebeveyn, çocuğuna en değerli katkıyı yapıyor demektir.
        </p>
        <Callout color="emerald">
          <strong>Pratik öneri:</strong> Çocuğunuzun yaşına uygun adaptif bir değerlendirme, sözel, sayısal ve akıl yürütme becerilerini ayrı ayrı ve uluslararası normlara göre ölçer. Profili görmek için hesap açmak gerekmez; yaklaşık 1 saat içinde tamamlanır.
        </Callout>
      </section>
    </>
  ),

  'cat4-puan-aciklamasi-yas-2026': (
    <>
      <Callout>
        CAT4 puanları <strong>yaşa göre normalleştirilmiştir</strong> — SAS (Standart Yaş Puanı) zaten çocuğunuzun tam yaşını hesaba katar. SAS 100, 7 yaşında da 15 yaşında da 50. yüzdelik dilime karşılık gelir. Her yaş grubu için ayrı bir tablo aramanıza gerek yoktur.
      </Callout>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">SAS (Standart Yaş Puanı) Nedir?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          GL Assessment, her çocuğun ham CAT4 sonuçlarını, aynı ay doğanlardan oluşan büyük bir standartlaştırma örneğiyle karşılaştırarak Standart Yaş Puanına dönüştürür. Bu işlem yaş etkisini ortadan kaldırır: Eylül doğumlu bir çocuk, aynı okul yılındaki Temmuz doğumlu bir çocuğa karşı avantajlı değildir, çünkü her ikisi de yaş akranlarıyla karşılaştırılır.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          SAS ölçeği <strong>100 ortalama</strong> ve <strong>15 standart sapma</strong> ile kurulmuştur; bu, WISC-V IQ puanları ve Eduentry&apos;nin adaptif akademik değerlendirmesiyle aynı ölçektir. Bu sayede farklı araçlardan elde edilen sonuçlar tek bir profil içinde doğrudan karşılaştırılabilir.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dört pilin her biri (Sözel, Sayısal, Sözel Olmayan, Uzamsal) kendi SAS&apos;ını üretir ve dört bireysel puandan genel bir ortalama SAS hesaplanır. Okul raporu tüm beş puanı gösterir. Piller arası profil, çoğunlukla tek ortalama puandan daha açıklayıcıdır.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">CAT4 SAS Puan Bantları ve Yüzdelik Dilimler</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-3">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-center p-3 font-semibold text-gray-700">SAS Aralığı</th>
                <th className="text-center p-3 font-semibold text-gray-700">Stanin</th>
                <th className="text-center p-3 font-semibold text-gray-700">Yaklaşık Yüzdelik Dilim</th>
                <th className="text-left p-3 font-semibold text-gray-700">Bant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['128+', '9', 'İlk %3', 'Çok Yüksek'],
                ['120–127', '8', '90.–97.', 'Yüksek'],
                ['112–119', '7', '79.–89.', 'Ortalamanın Üzeri'],
                ['104–111', '6', '61.–78.', 'Biraz Ortalamanın Üzeri'],
                ['97–103', '5', '42.–60.', 'Ortalama'],
                ['89–96', '4', '23.–41.', 'Biraz Ortalamanın Altı'],
                ['81–88', '3', '10.–22.', 'Ortalamanın Altı'],
                ['74–80', '2', '4.–9.', 'Düşük'],
                ['73 ve altı', '1', 'Alt %4', 'Çok Düşük'],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50/50">
                  <td className="p-3 text-center font-bold text-gray-900">{row[0]}</td>
                  <td className="p-3 text-center text-gray-700">{row[1]}</td>
                  <td className="p-3 text-center text-indigo-600 font-medium">{row[2]}</td>
                  <td className="p-3 font-semibold text-gray-900">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-500 mb-6">Kaynak: <a href="https://www.gl-assessment.co.uk/assessments/products/cat4/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">GL Assessment CAT4</a> teknik kılavuzu. SAS sınırları test düzeyine ve standardizasyon yılına göre küçük farklılıklar gösterebilir.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Kritik SAS Referans Noktaları</h2>
        <div className="grid sm:grid-cols-2 gap-3 mb-6">
          {[
            { sas: 'SAS 100', pct: '50. yüzdelik dilim', note: 'Ulusal ortalama — aynı sayıda öğrenci yukarıda ve aşağıda' },
            { sas: 'SAS 110', pct: '75. yüzdelik dilim', note: 'Ulusal olarak ilk çeyrek; çoğu okul bağlamında ortalamanın üzeri' },
            { sas: 'SAS 112', pct: '79. yüzdelik dilim', note: 'Stanin 7\'nin girişi — CAT4 raporundaki "Ortalamanın Üzeri" bandı' },
            { sas: 'SAS 115', pct: '84. yüzdelik dilim', note: 'BAE ve İngiliz uluslararası okullarında yaygın üstün zeka eşiği' },
            { sas: 'SAS 120', pct: '91. yüzdelik dilim', note: 'Stanin 8 (Yüksek) girişi — bağımsız okul burs aralığı' },
            { sas: 'SAS 127', pct: '96. yüzdelik dilim', note: 'Stanin 9 girişi — CAT4 raporundaki "Çok Yüksek" bandı' },
            { sas: 'SAS 130', pct: '98. yüzdelik dilim', note: 'İlk %2 — WISC-V\'e eşdeğer üstün zeka sınıflandırma eşiği' },
          ].map(({ sas, pct, note }) => (
            <div key={sas} className="border border-gray-100 rounded-xl p-4">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-bold text-gray-900">{sas}</span>
                <span className="text-indigo-600 font-medium text-sm">{pct}</span>
              </div>
              <p className="text-xs text-gray-500">{note}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dört Pil ve Ölçtükleri</h2>
        <div className="space-y-3 mb-4">
          {[
            { name: 'Sözel', desc: 'Kelime analogileri ve sözel sınıflandırma. Dile bağlıdır — İngilizce ikinci dil olan öğrenciler burada daha düşük puan alabilir.' },
            { name: 'Sayısal', desc: 'Sayı serileri ve sayı analogları. Sayısal akıl yürütmeyi ölçer, aritmetik bilgisini değil. Sözel pilden daha az dile duyarlıdır.' },
            { name: 'Sözel Olmayan', desc: 'Şekil sınıflandırma ve şekil matrisleri. Tamamen dilden bağımsızdır — ikinci dil öğrencileri için en adil pildir.' },
            { name: 'Uzamsal', desc: 'Kağıt katlama ve şekil tanıma. 3D uzamsal akıl yürütmeyi ölçer — STEM yeteneğiyle ilişkilidir ve büyük ölçekli bilişsel testler arasında CAT4\'e özgüdür.' },
          ].map(({ name, desc }) => (
            <div key={name} className="border border-gray-100 rounded-xl p-4 flex gap-3">
              <div className="text-xs font-bold text-indigo-600 w-28 shrink-0 pt-0.5">{name}</div>
              <p className="text-sm text-gray-700">{desc}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sözel SAS 95 ve Sözel Olmayan SAS 125 olan bir çocuk, dengeli SAS 110 puanına sahip birinden çok farklı bir profile sahiptir. CAT4 yorumlamasında eğitimli okullar, özellikle akademik performansı yeteneğini yansıtmayan — sıklıkla iki kez istisnai öğrencilerde görülen — öğrencileri belirlemek için ortalamanın değil profilin tamamının dikkate alır. BAE okullarının CAT4 pil profillerini nasıl yorumladığını öğrenmek için{' '}
          <Link href="/blog/uae-cat4-test-guide" className="text-indigo-600 hover:underline">
            BAE CAT4 test rehberimize
          </Link>{' '}bakabilirsiniz.
        </p>
      </section>

      <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 not-prose">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Çocuğunuz CAT4 ile aynı ölçekte nasıl bir konumda?</p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Eduentry&apos;nin ücretsiz adaptif değerlendirmesi CAT4 ile aynı ortalama 100, SD 15 ölçeğini kullanır; Sözel Akıl Yürütme, Sayısal Akıl Yürütme ve Soyut Akıl Yürütme alanlarını kapsar. Kayıt gerekmez, bir saatten az sürer.
          </p>
        </div>
        <Link
          href="/tr/akademik-degerlendirme"
          className="shrink-0 bg-indigo-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-indigo-700 transition-colors whitespace-nowrap"
        >
          Ücretsiz değerlendirmeyi başlat →
        </Link>
      </div>

      {EdualistCtaTR}
    </>
  ),

}

export function getTurkishBlogContent(slug: string): React.ReactNode {
  return TR_CONTENT[slug] ?? US_CONTENT[slug] ?? null
}
