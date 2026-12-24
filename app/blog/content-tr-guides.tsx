import Link from 'next/link'
import type { ReactNode } from 'react'
import { Bullet, Callout, Check, Cross } from './blog-components'

function Intro({ children }: { children: ReactNode }) {
  return <p className="text-lg text-gray-600 leading-relaxed">{children}</p>
}

function P({ children }: { children: ReactNode }) {
  return <p className="text-gray-700 leading-relaxed mb-4">{children}</p>
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
      {children}
    </section>
  )
}

function H3({ children }: { children: ReactNode }) {
  return <h3 className="text-lg font-bold text-gray-900 mt-6 mb-3">{children}</h3>
}

function List({ children }: { children: ReactNode }) {
  return <ul className="space-y-3 mb-4">{children}</ul>
}

function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="space-y-3 mb-4 list-decimal pl-5 text-gray-700 leading-relaxed">
      {items.map(([title, text]) => (
        <li key={title}><strong>{title}:</strong> {text}</li>
      ))}
    </ol>
  )
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            {head.map((h) => (
              <th key={h} className="text-left p-4 font-semibold text-gray-700">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={head[i]} className={i === 0 ? 'p-4 font-semibold text-gray-900' : 'p-4 text-gray-600'}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function A({ to, children }: { to: string; children: ReactNode }) {
  return <Link href={to} className="text-indigo-600 hover:underline">{children}</Link>
}

function Source({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">{children}</a>
}

export const TR_GUIDES: Record<string, ReactNode> = {

  'nwea-map-score-dropped': (
    <>
      <Intro>
        MAP puanının düştüğünü görmek kaygı verir. Ama küçük bir düşüş, çocuğunuzun gerilediği anlamına gelmeyebilir. Bu yazıda düşüşün ne zaman normal olduğunu, en sık nedenlerini ve atabileceğiniz adımları bulacaksınız.
      </Intro>
      <P>
        RIT puanını ilk kez duyuyorsanız önce <A to="/tr/blog/nwea-map-puanlari-aciklamasi">NWEA MAP puanları rehberimizi</A> okuyun.
      </P>

      <Section title="Ne kadar düşüş normaldir?">
        <P>
          Her MAP puanının bir ölçüm hatası vardır. NWEA’ya göre bu hata genellikle 3 RIT puanı civarındadır. Yani 215 puan, “büyük olasılıkla 212 ile 218 arası” demektir.
        </P>
        <P>
          İki testi karşılaştırırken iki hata birleşir. NWEA araştırmacılarının <Source href="https://www.nwea.org/blog/?p=19477">verdiği örnekte</Source> 2 puanlık bir düşüşün hata payı yaklaşık 4,5 puandır. Bu örnekte çocuğun aslında ilerlemiş olma olasılığı yaklaşık %32’dir.
        </P>
        <Table
          head={['Düşüş', 'Olası anlamı', 'Ne yapmalı?']}
          rows={[
            ['1–4 RIT puanı', 'Ölçüm hatasıyla açıklanabilir', 'Bir sonraki testi bekleyin'],
            ['5 puan ve üzeri, ilkbahardan güze', 'Yaz tatilinin etkisi olabilir', 'Öğretmene danışın, eksik konuları tekrar edin'],
            ['5 puan ve üzeri, okul yılı içinde', 'Test günü koşulları veya bir konu eksiği olabilir', 'Alan puanlarını isteyin ve öğretmenle görüşün'],
            ['Üst üste iki testte düşüş', 'Rastlantı olma olasılığı azalır', 'Okulla birlikte bir çalışma planı yapın'],
          ]}
        />
        <P>Bu aralıklar bizim pratik önerimizdir; NWEA’nın resmî sınırları değildir. Raporunuzdaki hata payını esas alın.</P>
      </Section>

      <Section title="MAP puanı neden düşer?">
        <H3>1. Yaz tatili</H3>
        <P>
          Güz puanının bir önceki ilkbahardan biraz düşük olması sık görülür. Etki genellikle matematikte daha belirgindir, çünkü çocuklar yazın kitap okusa da matematiğe daha az zaman ayırır.
        </P>
        <H3>2. Test günü koşulları</H3>
        <P>
          Yorgunluk, hastalık, isteksizlik ya da soruları hızla geçmek puanı düşürebilir. Çocuğunuza o günün nasıl geçtiğini sorun.
        </P>
        <H3>3. Yeni konularda eksik</H3>
        <P>
          MAP uyarlanabilir bir testtir: çocuk doğru yanıt verdikçe sorular zorlaşır. Bu nedenle henüz işlenmemiş konularla, örneğin kesirler veya oranlarla karşılaşabilir. Bu bir gerileme değil, sıradaki öğrenme adımıdır.
        </P>
        <H3>4. Tek bir alandaki zorluk</H3>
        <P>
          Matematikte cebir, sayılar, ölçme ve geometri gibi alanların puanları ayrı ayrı verilir. Düşüş yalnızca birinde olabilir.
        </P>
        <H3>5. Durgunluk dönemi</H3>
        <P>
          Öğrenme düz bir çizgi izlemez. Sınıfta işler yolundaysa ve düşüş küçükse, bir sonraki teste kadar beklemek çoğu zaman yeterlidir.
        </P>
      </Section>

      <Section title="Hangi neden sizin için geçerli?">
        <List>
          <Bullet><strong>Düşüş ne zaman oldu?</strong> İlkbahardan güze düşüş yaz tatiliyle ilgili olabilir. Okul yılı içindeki düşüşe daha dikkatli bakın.</Bullet>
          <Bullet><strong>Hangi alan düştü?</strong> Tek alandaki düşüş belirli bir konu eksiğine işaret edebilir.</Bullet>
          <Bullet><strong>Sınıfta durum nasıl?</strong> Öğretmenin gözlemi, tek bir test puanından daha fazlasını anlatır.</Bullet>
        </List>
        <Callout>
          <strong>Öğretmenden ne istemelisiniz?</strong> Alan puanlarını ve çocuğunuzun RIT düzeyine karşılık gelen “Learning Continuum” bilgisini isteyin. Bu bilgi, o düzeydeki öğrencilerin genellikle hangi becerilere çalışmaya hazır olduğunu gösterir.
        </Callout>
      </Section>

      <Section title="Şimdi ne yapmalısınız?">
        <Steps
          items={[
            ['1–2. hafta: nedeni bulun', 'Alan puanlarını isteyin ve öğretmenle konuşun.'],
            ['3–8. hafta: tek konuya odaklanın', '“Daha çok çalış” demek yerine eksik konuyu seçin. Kesirler için ücretsiz Khan Academy alıştırmaları, okuma için her gün düzenli okuma iyi bir başlangıçtır.'],
            ['9–12. hafta: alışkanlık edinin', 'Her gün 20 dakikalık çalışma, hafta sonuna sıkıştırılan uzun bir çalışmadan daha kolay sürdürülür.'],
            ['Sonraki test: doğru karşılaştırın', 'Güz puanını güz puanıyla ya da aynı okul yılının güzünü ilkbaharıyla karşılaştırın.'],
          ]}
        />
        <P>
          Konu bazında öneriler için <A to="/tr/blog/nwea-map-okuma-puani-nasil-yukseltilir">MAP okuma</A> ve <A to="/tr/blog/nwea-map-matematik-puani-nasil-yukseltilir">MAP matematik</A> rehberlerimize bakabilirsiniz.
        </P>
      </Section>
    </>
  ),

  'isee-ssat-private-school-guide': (
    <>
      <Intro>
        ABD’de bir özel (bağımsız) okula başvuruyorsanız çocuğunuzdan ISEE veya SSAT istenebilir. Birçok okul ikisini de kabul eder. Bu rehber iki sınavın yapısını, puanlarını ve farklarını açıklar.
      </Intro>

      <Section title="ISEE ve SSAT nedir?">
        <P>
          <strong>ISEE</strong>, ERB (Educational Records Bureau) tarafından hazırlanır. ERB’ye göre 1.200’den fazla bağımsız okul bu sınavı kabul eder. <strong>SSAT</strong> ise Enrollment Management Association’ın geliştirdiği, ABD dışındaki birçok okulda da kullanılan bir sınavdır.
        </P>
        <P>
          Yüzdelik sırayı okurken karşılaştırma grubuna dikkat edin. Çocuğunuz bütün öğrencilerle değil, bağımsız okullara başvuran öğrencilerle karşılaştırılır. Bu grup akademik olarak güçlüdür. Okulda çok başarılı bir çocuğun yüzdeliği bu yüzden beklenenden düşük çıkabilir.
        </P>
      </Section>

      <Section title="ISEE nasıl bir sınav?">
        <P>ISEE’nin dört düzeyi vardır. Düzeyi, çocuğun şu anki sınıfı değil, <strong>başvurduğu sınıf</strong> belirler.</P>
        <Table
          head={['Düzey', 'Başvurulan sınıf']}
          rows={[['Primary', '2–4. sınıf'], ['Lower', '5–6. sınıf'], ['Middle', '7–8. sınıf'], ['Upper', '9–12. sınıf']]}
        />
        <P>
          Lower, Middle ve Upper düzeylerinde sözel akıl yürütme, sayısal akıl yürütme, okuduğunu anlama ve matematik başarısı bölümleri ile bir kompozisyon bulunur. Kompozisyona puan verilmez. Sınav Lower düzeyinde yaklaşık 2 saat 20 dakika, Middle ve Upper düzeylerinde yaklaşık 2 saat 40 dakika sürer; molalar buna dahil değildir. Primary düzeyi daha kısadır ve okuma ile matematiği ölçer.
        </P>
        <P>
          Her bölüm 760–940 arasında bir ölçek puanı, yüzdelik sıra ve 1–9 arası bir stanin puanı alır. Stanin 4–6 orta gruptur.
        </P>
        <Callout>
          <strong>Kaç kez girilebilir?</strong> <Source href="https://www.erblearn.org/?p=14049">ERB’ye göre</Source> her dönemde bir kez, bir okul yılında en fazla üç kez. Dönemler: ağustos–kasım, aralık–mart ve nisan–temmuz.
        </Callout>
      </Section>

      <Section title="SSAT nasıl bir sınav?">
        <Table
          head={['Düzey', 'Şu anki sınıf', 'Toplam puan aralığı']}
          rows={[['Elementary', '3–4. sınıf', '900–1800'], ['Middle', '5–7. sınıf', '1320–2130'], ['Upper', '8–11. sınıf', '1500–2400']]}
        />
        <P>
          SSAT’ta sözel (eş anlamlılar ve benzeşimler), sayısal ve okuma bölümleri ile puanlanmayan bir yazma bölümü bulunur. Sözel bölüm geniş bir İngilizce kelime dağarcığı ister. İngilizcesi ana dili olmayan çocuklar bu bölüme erken hazırlanmalıdır.
        </P>
        <Callout color="amber">
          <strong>Yanlış yanıt cezası:</strong> Middle ve Upper düzeylerinde her yanlış yanıt için ¼ puan düşülür; boş bırakılan soru puan götürmez. En az bir seçeneği eleyebiliyorsanız tahmin etmek genellikle mantıklıdır. Elementary düzeyinde ceza yoktur.
        </Callout>
        <P>
          <strong>Kaç kez girilebilir?</strong> Sınav yılı 1 Ağustos–31 Temmuz arasıdır. <Source href="https://ssat.org/testing/ssat-options-pricing">SSAT’nin sitesine göre</Source> Middle ve Upper öğrencileri kâğıt üzerinde en fazla 6 standart ve 1 Flex sınava, Elementary öğrencileri 2 standart ve 1 Flex sınava girebilir. Bilgisayarlı sınavların ayrı sınırları vardır. Evde sınav yalnızca ABD ve Kanada’da yapılır.
        </P>
      </Section>

      <Section title="ISEE ve SSAT arasındaki farklar">
        <Table
          head={['Konu', 'ISEE', 'SSAT']}
          rows={[
            ['Tekrar hakkı', 'Dönemde bir, yılda en fazla üç', 'Middle ve Upper için daha fazla; türüne göre sınırlı'],
            ['Yanlış yanıt', 'Puan düşülmez', 'Middle ve Upper’da ¼ puan düşülür'],
            ['Sözel bölüm', 'Eş anlamlılar ve cümle tamamlama', 'Eş anlamlılar ve benzeşimler'],
            ['Karşılaştırma grubu', 'Bağımsız okul başvurucuları', 'Bağımsız okul başvurucuları'],
          ]}
        />
      </Section>

      <Section title="Hangisini seçmelisiniz?">
        <P>Önce hedef okulların hangi sınavı kabul ettiğine bakın. Okul ikisini de kabul ediyorsa:</P>
        <List>
          <Check><strong>ISEE</strong>, tahmin stratejisiyle uğraşmak istemeyen çocuklar için daha rahat olabilir.</Check>
          <Check><strong>SSAT</strong>, aynı yıl içinde birkaç kez denemek isteyen aileler için daha esnektir.</Check>
          <Check>Her sınavdan bir deneme testi çözün. Çocuğunuz hangisinde daha rahatsa onunla devam edin.</Check>
        </List>
      </Section>

      <Section title="Hazırlık takvimi">
        <P>
          Birkaç ay önceden başlamak iyi olur. Kelime dağarcığı yavaş gelişir; bu nedenle okuma ve kelime çalışmasına en erken siz başlayın. Matematikte önce eksik konuları bulun, sonra zamanınızı onlara ayırın.
        </P>
        <P>
          Son haftalarda süre tutarak tam deneme sınavları çözün ve her yanlışı birlikte inceleyin. Sınav tarihini seçerken okulun başvuru son gününü dikkate alın; ERB’ye göre puanlar genellikle ocak veya şubat ayında istenir.
        </P>
        <P>
          Çocuğunuzun hangi alanda desteğe ihtiyacı olduğunu görmek için <A to="/tr/akademik-degerlendirme">ücretsiz akademik değerlendirmemizi</A> kullanabilirsiniz. Bu değerlendirme bir ISEE veya SSAT denemesi değildir ve puanı tahmin etmez.
        </P>
      </Section>
    </>
  ),

  'how-to-use-child-character-strengths-report': (
    <>
      <Section title="Rapor elinizde. Şimdi ne yapmalı?">
        <P>
          Çoğu ebeveyn önce listenin sonundaki Gelişim Alanlarına bakar. Bu anlaşılır bir tepkidir. Yine de iyi giden yerden başlamak daha kolaydır: çocuğunuz konuşmaya daha istekli olur, siz de onu neyin heyecanlandırdığını görürsünüz.
        </P>
        <P>
          Raporda “En güçlü yönler” başlığı altında gördüğünüz üç özelliğe bu yazıda <strong>İmza Güçler</strong> diyoruz. VIA modelinde bu ad kullanılır.
        </P>
        <P>
          Raporun ne olduğunu unutmayın: çocuğunuz hakkında bugün verdiğiniz yanıtların özetidir. Tanı koymaz. Başka bir yetişkin farklı yanıtlar verebilir.
        </P>
      </Section>

      <Section title="6 erdem günlük hayatta ne anlama gelir?">
        <P>24 VIA karakter gücü 6 erdem altında toplanır:</P>
        <Table
          head={['Erdem', 'Neyle ilgili?', 'Örnek güçler']}
          rows={[
            ['Bilgelik', 'Bilgi edinme ve kullanma; sürekli “neden?” diye sorma', 'Merak, Öğrenme Sevgisi, Yaratıcılık'],
            ['Cesaret', 'Zorluklara rağmen devam etme', 'Azim, Cesaret, Canlılık'],
            ['İnsanlık', 'Yakın ilişkiler ve başkalarını anlama', 'İyilik, Sevgi, Sosyal Zeka'],
            ['Adalet', 'Grup içinde davranma', 'Takım Çalışması, Adalet, Liderlik'],
            ['Denge', 'Kendini yönetme ve ölçülü olma', 'Öz Denetim, İhtiyatlılık, Affedicilik'],
            ['Aşkınlık', 'Anlam bulma ve umutlu olma', 'Şükran, Umut, Mizah'],
          ]}
        />
      </Section>

      <Section title="İmza Güçleri nasıl kullanırsınız?">
        <P>Her İmza Güç için bu hafta kullanılabileceği bir durum seçin. Yeni ödev çıkarmayın; zaten var olan fırsatları fark edip adını koyun.</P>
        <Table
          head={['İmza Güç', 'Okulda', 'Evde']}
          rows={[
            ['Merak', 'Bir ödev için merak ettiği konuyu seçsin', 'Birlikte okuduktan sonra bir “neden?” sorusu sorun'],
            ['Azim', 'Bu dönem bir ders için küçük bir hedef koysun', 'Sabır isteyen bir yapboz veya kutu oyunu oynayın'],
            ['İyilik', 'Yalnız kalan bir arkadaşını oyuna çağırsın', 'Birlikte bir komşuya yardım edin'],
            ['Liderlik', 'Bir grup çalışmasında görev alsın', 'Bir aile etkinliğini baştan sona planlasın'],
            ['Yaratıcılık', 'Bir projeye farklı bir yol önersin', 'Doğru yanıtı olmayan bir proje yapın'],
            ['Öz Denetim', 'Ödevden önce kısa bir hazırlık düzeni kursun', 'Ekran süresi kurallarını birlikte yazın'],
          ]}
        />
      </Section>

      <Section title="Bir Gelişim Alanı üzerinde nasıl çalışılır?">
        <P>Gelişim Alanları kusur değildir. En düşük puan verdiğiniz özelliklerdir.</P>
        <Steps
          items={[
            ['Birini seçin', 'En düşük puanlıyı değil, şu anki zorlukla en çok ilgili olanı seçin.'],
            ['Küçük bir davranış belirleyin', 'Öz Denetim için zor bir ödevden önce iki dakikalık sakin bir ara yeterli olabilir.'],
            ['Her gün, bir ay boyunca deneyin', 'Küçük bir alışkanlığı sürdürmek, hafta sonu büyük bir çaba göstermekten kolaydır.'],
            ['İmza Güçlerden yararlanın', 'Çocuğunuz yaratıcıysa ve İhtiyatlılık düşükse, proje takvimini birlikte çizerek hazırlayın.'],
          ]}
        />
      </Section>

      <Section title="Yaş grubu karşılaştırması nasıl okunur?">
        <P>
          Ücretsiz bir hesabınız varsa ve yeterli sayıda aile değerlendirmeyi yapmışsa, raporda her özellik Eduentry’deki aynı yaş grubunun ortalamasıyla karşılaştırılır (6–9, 10–13, 14–17 veya 18–20). Karşılaştırma 1–5 ölçeğindedir. Yüzdelik sıra ya da ülke sıralaması değildir.
        </P>
        <List>
          <Bullet><strong>Karşılaştırmada kaç çocuk olduğuna bakın.</strong> Sayı küçükse ortalamayı kabaca bir fikir olarak görün.</Bullet>
          <Bullet><strong>Ortalamanın altında özellikler olması doğaldır.</strong> Düşük puan tek başına sorun değildir.</Bullet>
          <Bullet><strong>Yanıtları ebeveynler verir.</strong> Bazı ebeveynler daha cömert puan verir.</Bullet>
          <Bullet><strong>Kardeşleri karşılaştırmayın.</strong> Her çocuğun profili farklıdır.</Bullet>
        </List>
        <P>Düşük bir puan günlük hayatta sizi kaygılandıran bir durumla örtüşüyorsa öğretmeniyle veya doktoruyla konuşun. Yalnızca rapora dayanmayın.</P>
      </Section>

      <Section title="Sık yapılan hatalar">
        <List>
          <Cross><strong>Yalnızca Gelişim Alanlarına bakmak.</strong> Söze çocuğunuzun iyi yaptığı şeylerle başlayın.</Cross>
          <Cross><strong>Sonucu değişmez saymak.</strong> Çocuklar büyüdükçe değişir. Bugünkü düşük puan kalıcı bir etiket değildir.</Cross>
          <Cross><strong>Her şeyi birden düzeltmeye çalışmak.</strong> Bir seferde tek alan yeterlidir.</Cross>
          <Cross><strong>Çocuğa sormamak.</strong> 10 yaşından büyük çocukların kendi görüşü vardır. Rapora katılıp katılmadığını sorun.</Cross>
          <Cross><strong>İkinci rapora fazla anlam yüklemek.</strong> 6–12 ay sonra tekrarlayabilirsiniz, ama küçük farklar yalnızca o günkü yanıtlarınızdan kaynaklanabilir.</Cross>
        </List>
      </Section>

      <Section title="Değerlendirmeyi henüz yapmadınız mı?">
        <P>
          <A to="/tr/kisilik-degerlendirmesi">Kişilik değerlendirmesi</A> 6–20 yaş içindir, yaklaşık 5 dakika sürer ve hesap gerektirmez. 24 karakter gücünü ve yaş gruplarını <A to="/tr/blog/cocuk-kisilik-degerlendirmesi-rehberi">çocuk kişilik değerlendirmesi rehberimizde</A> anlattık.
        </P>
      </Section>
    </>
  ),

  'cogat-vs-nwea-map-gifted': (
    <>
      <Section title="İki test ne ölçer?">
        <P>
          ABD’de üstün yetenekli programlara başvuran aileler sık sık şunu sorar: “MAP puanı yüksekse CogAT gerekli mi?” İki test farklı şeyler ölçer. Bu nedenle bazı okullar ikisini de ister.
        </P>
        <P>
          <strong>NWEA MAP Growth</strong> bir başarı testidir. Çocuğunuzun okuma ve matematikte ne öğrendiğini gösterir. Puanlar RIT ölçeğindedir.
        </P>
        <P>
          <strong>CogAT</strong> bir akıl yürütme testidir. Sözel, sayısal ve sözel olmayan (şekillerle) akıl yürütmeyi ölçer. Doğrudan ders konusu sormaz.
        </P>
        <Callout>Kısaca: MAP çocuğunuzun ne bildiğine, CogAT nasıl akıl yürüttüğüne bakar.</Callout>
      </Section>

      <Section title="CogAT ve MAP karşılaştırması">
        <Table
          head={['Konu', 'CogAT', 'NWEA MAP']}
          rows={[
            ['Test türü', 'Akıl yürütme', 'Akademik başarı'],
            ['Puan', 'Yaşa göre standart puan (SAS): ortalama 100, standart sapma 16', 'RIT puanı ve sınıfa göre yüzdelik sıra'],
            ['İçerik', 'Benzeşimler, sayı dizileri, şekil örüntüleri', 'Okuma, matematik ve dil kullanımı'],
            ['Uygulama', 'Genellikle grup halinde', 'Bilgisayarda, uyarlanabilir'],
            ['Sıklık', 'Çoğunlukla belirli sınıflarda bir kez', 'Genellikle yılda iki veya üç kez'],
            ['Programlardaki rolü', 'Akıl yürütme becerisine kanıt', 'İlk tarama veya başarı kanıtı'],
          ]}
        />
        <P>Eşik puanlar eyalete, okul bölgesine ve programa göre değişir. Okulun yayımladığı ölçütü esas alın.</P>
      </Section>

      <Section title="Okullar neden iki testi birlikte kullanır?">
        <P>
          Yalnızca MAP kullanılırsa, iyi öğretim almamış ama güçlü akıl yürüten çocuklar gözden kaçabilir. Yalnızca CogAT kullanılırsa çocuğun derslerde şu an nerede olduğu görülmez. İki sonuç birlikte daha dengeli bir resim verir.
        </P>
        <P>Hiçbir test tek başına bir çocuğun üstün yetenekli olup olmadığını belirlemez. Birçok okul öğretmen görüşünü ve çalışma örneklerini de değerlendirir.</P>
      </Section>

      <Section title="MAP puanı ne zaman CogAT’a yönlendirir?">
        <P>Uygulama okul bölgesine göre değişir. Sık görülen yollar şunlardır:</P>
        <List>
          <Bullet><strong>Puan eşiği:</strong> belirli bir yüzdeliğin üzerindeki çocuklar bir sonraki teste alınır.</Bullet>
          <Bullet><strong>Öğretmen önerisi:</strong> öğretmen çocuğu aday gösterir, MAP puanı destekleyici kanıt olur.</Bullet>
          <Bullet><strong>Ebeveyn talebi:</strong> aile değerlendirme ister.</Bullet>
          <Bullet><strong>Genel tarama:</strong> bir sınıftaki bütün çocuklara CogAT uygulanır.</Bullet>
        </List>
        <P>
          Çocuğunuzun MAP puanı yüksekse ve okuldan haber gelmediyse üstün yetenekliler koordinatörüne yazın. RIT puanlarının yüzdelik karşılığını <A to="/tr/blog/nwea-map-puanlari-aciklamasi">MAP puanları rehberimizde</A> bulabilirsiniz.
        </P>
      </Section>

      <Section title="Yüksek MAP, yüksek CogAT demek midir?">
        <P>
          Her zaman değil. İki test birbiriyle ilişkilidir, ama aynı şeyi ölçmez. MAP’te çok yüksek puan alan bir çocuğun CogAT puanı ortalamaya yakın olabilir. Bunun tersi de görülür. MAP puanından CogAT puanını tahmin etmeye çalışmayın.
        </P>
      </Section>

      <Section title="Sonuçlar çelişirse ne anlama gelir?">
        <H3>MAP yüksek, CogAT ortalama</H3>
        <P>
          Çocuğunuz okulda öğretileni çok iyi öğrenmiş. Bu gerçek bir başarıdır. Program CogAT eşiği arıyorsa kabul edilmeyebilir; yine de ileri düzey dersler veya zenginleştirme çalışmaları isteyebilirsiniz.
        </P>
        <H3>CogAT yüksek, MAP ortalama</H3>
        <P>
          Çocuğunuz iyi akıl yürütüyor, ama bu derslere yansımıyor olabilir. Sıkılma, dil farkı, okul değişikliği, kaygı, dikkat sorunları veya öğrenme güçlüğü olası nedenlerdir. Tek bir test bunların hiçbirini kanıtlamaz. Önce öğretmenle, gerekirse bir uzmanla konuşun.
        </P>
      </Section>

      <Section title="Süreç genellikle nasıl ilerler?">
        <Steps
          items={[
            ['Tarama', 'Okul MAP gibi bir testle bütün öğrencilere bakar.'],
            ['Yönlendirme', 'Puan, öğretmen önerisi veya aile talebiyle çocuk değerlendirmeye alınır.'],
            ['CogAT veya benzeri bir test', 'Okulda, belirli bir dönemde uygulanır.'],
            ['Karar', 'Okul testleri, öğretmen görüşünü ve diğer kanıtları birlikte inceler.'],
            ['Bireysel test', 'Bazı programlar bir psikoloğun uyguladığı WISC-V’i ister veya kabul eder.'],
          ]}
        />
        <P>
          Bireysel test hakkında <A to="/tr/blog/wisc-v-puanlari-aciklandi">WISC-V puanları rehberimizi</A>, programlar hakkında <A to="/tr/blog/abd-ust-zeka-programi-test-rehberi">ABD üstün yetenekli programı test rehberimizi</A> okuyabilirsiniz.
        </P>
      </Section>
    </>
  ),

  'how-to-find-internship-as-a-student': (
    <>
      <Intro>
        Çocuğunuz istekli ve hazır, ama staj aramaları sonuçsuz mu kalıyor? İlanların çoğu deneyim ister, gönderilen e-postalar yanıtsız kalır. Bu rehber 14–22 yaş arası öğrenciler için hangi yolların bulunduğunu ve başvuruyu nasıl güçlendireceğinizi anlatır.
      </Intro>

      <Section title="Öğrenci stajı ne demek?">
        <Table
          head={['Tür', 'Ne yapılır?', 'Kime uygun?']}
          rows={[
            ['İş gölgeleme', 'Birkaç gün bir çalışanı izlemek', '14–15 yaş, meslekleri tanımak isteyenler'],
            ['Okulun ayarladığı staj', 'Okulun bağlantılı olduğu bir işyerinde çalışmak', 'İlk deneyim'],
            ['Büyük şirketlerin kısa programları', 'Birkaç günlük eğitim ve tanıtım', '16 yaş ve üzeri; başvuru çok olur'],
            ['Uzaktan proje programları', 'Çevrimiçi proje çalışması', 'Yakınında uygun işyeri olmayanlar'],
          ]}
        />
        <P>Türkiye’de lise veya üniversite için zorunlu staj yapılacaksa önce okulun kurallarına bakın. Her uzaktan program zorunlu staj yerine geçmez.</P>
      </Section>

      <Section title="Staj bulmak neden zor?">
        <List>
          <Bullet><strong>Yer sınırlıdır.</strong> Resmî programların çoğu büyük şehirlerdedir.</Bullet>
          <Bullet><strong>Başvuru çoktur.</strong> Herkese gönderilen genel bir mektup kolayca elenir.</Bullet>
          <Bullet><strong>Kanıt azdır.</strong> Bir işveren, deneyimi olmayan iki istekli öğrenciyi ayırt etmekte zorlanır. Küçük bir proje bile fark yaratabilir.</Bullet>
        </List>
      </Section>

      <Section title="Nereden başlamalı?">
        <List>
          <Check><strong>Yakın çevre:</strong> akrabalar, komşular, arkadaşların aileleri ve eski iş arkadaşları.</Check>
          <Check><strong>Okul:</strong> rehber öğretmen, kariyer merkezi ve mezunlar.</Check>
          <Check><strong>Yerel işletmeler:</strong> küçük bir işletmeye doğrudan ve kısa bir e-posta.</Check>
          <Check><strong>Şirketlerin kariyer sayfaları:</strong> başvuru tarihlerini takvime yazın.</Check>
          <Check><strong>Gönüllülük:</strong> dernekler ve belediye projeleri de gerçek sorumluluk verir.</Check>
        </List>
      </Section>

      <Section title="Uzaktan program seçerken nelere bakmalı?">
        <List>
          <Bullet><strong>Gerçek iş:</strong> öğrenci hafta sonunda ne teslim ediyor?</Bullet>
          <Bullet><strong>Geri bildirim:</strong> çalışmayı kim, ne sıklıkla inceliyor?</Bullet>
          <Bullet><strong>Referans:</strong> mektubu kim imzalıyor? Doğrulanabiliyor mu?</Bullet>
          <Bullet><strong>Ücret:</strong> toplam maliyet ne? İptal ve iade koşulları yazılı mı?</Bullet>
        </List>
        <Callout color="amber">
          Bazı programlarda ücreti şirket değil, aile öder. Bu durumda program bir iş değil, ücretli bir eğitim hizmetidir. Ödeme yapmadan önce ücretsiz seçenekleri de değerlendirin.
        </Callout>
      </Section>

      <Section title="Bir örnek: MGN Global Career Fellowship">
        <P>
          <strong>Açıklama:</strong> Bu programı, Eduentry’nin de sahibi olan Singapur merkezli Magenta Networks yürütür. Adındaki “fellowship” sözcüğü burs anlamına gelmez: <strong>program ücretlidir</strong>.
        </P>
        <P>14–22 yaş arası öğrenciler, Magenta Networks’ün şirketlerinde ağırlıklı olarak uzaktan yürütülen hibrit bir programda proje çalışması yapar. Aralık 2026 itibarıyla koşullar (<Source href="https://eduentry.ai/tr/work-experience">programın sayfasında</Source> da yer alır):</P>
        <List>
          <Bullet><strong>Alanlar:</strong> pazarlama, veri ve araştırma, strateji ve operasyon, teknoloji.</Bullet>
          <Bullet><strong>Okul dönemi:</strong> ayda 1.500 ABD doları, haftada 2–3 saat, aydan aya.</Bullet>
          <Bullet><strong>Yaz programı ve üniversite öğrencileri:</strong> 3 ay için toplam 4.500 ABD doları, haftada 10–15 saat.</Bullet>
          <Bullet><strong>Grup:</strong> ayda en fazla 5 öğrenci; teslim edilen işlere 48 saat içinde geri bildirim.</Bullet>
          <Bullet><strong>Sonunda:</strong> koşulları karşılayanlara referans mektubu ve çalışma dosyası.</Bullet>
          <Bullet><strong>Başvuru:</strong> ücretsiz Eduentry testi, ardından ilk %10 için pratik görev. Başvurular her dönemin başlangıcından 7 gün önce kapanır.</Bullet>
          <Bullet><strong>İptal:</strong> başlangıç tarihinden önce ücretin tamamı iade edilir, sonrasında iade yapılmaz.</Bullet>
        </List>
        <P>Program resmî bir iş veya staj sözleşmesi değildir. Ücret ve koşullar değişebilir; başvurmadan önce güncel sayfayı kontrol edin.</P>
      </Section>

      <Section title="Başvuru nasıl hazırlanır?">
        <Steps
          items={[
            ['Güçlü yönleri belirleyin', 'Hangi derslerde ve işlerde iyi olduğunu örneklerle yazsın.'],
            ['Bir sayfalık özgeçmiş hazırlayın', 'Okul, etkinlikler, kişisel projeler ve beceriler yeterlidir.'],
            ['Kısa bir mektup yazın', 'Neden bu kurum, hangi örnek buna uygun, ne öğrenmek istiyor? Üç kısa paragraf yeter.'],
            ['Takip edin', 'Bir hafta içinde yanıt gelmezse nazik bir hatırlatma gönderin.'],
          ]}
        />
        <P>E-postayı ebeveyn değil, öğrenci yazmalıdır. Siz okuyup öneride bulunabilirsiniz.</P>
      </Section>

      <Section title="İlgili rehberler">
        <List>
          <Bullet><A to="/tr/blog/deneyimsiz-lisede-staj-ve-is-tecrubesi">Deneyimsiz lise öğrencisi nasıl staj bulur?</A></Bullet>
          <Bullet><A to="/tr/blog/staj-icin-cv-nasil-yazilir">Staj için CV nasıl yazılır?</A></Bullet>
          <Bullet><A to="/tr/blog/staj-mulakati-hazirlik-rehberi">Staj mülakatına hazırlık</A></Bullet>
        </List>
      </Section>
    </>
  ),

  'finance-work-experience-sixth-form-uk': (
    <>
      <Intro>
        İngiltere’de lisenin son iki yılına “sixth form” denir (Year 12 ve Year 13, yaklaşık 16–18 yaş). Bu yazı, bu yaştaki öğrencilerin finans alanında nasıl iş deneyimi bulabileceğini anlatır.
      </Intro>

      <Section title="Önce bir yanlışı düzeltelim: “spring week” lise öğrencileri için değildir">
        <P>
          Yatırım bankalarının “spring week” veya “spring insight” programları genellikle <strong>üniversite öğrencileri</strong> içindir: üç yıllık bölümlerin birinci, dört yıllık bölümlerin ikinci sınıfı. Year 12 öğrencileri bunlara başvuramaz. Bu programları üniversitenin ilk yılı için not edin; başvurular çoğunlukla sonbaharda açılır.
        </P>
        <P>Lise öğrencileri için ayrı ve daha az sayıda program vardır.</P>
      </Section>

      <Section title="Year 12 ve 13 için programlar">
        <P>
          Aşağıdaki liste, <Source href="https://www.prospects.ac.uk/further-education/year-12-work-experience">Prospects’in 2027 rehberine</Source> ve şirketlerin Aralık 2026’daki sayfalarına dayanır.
        </P>
        <Table
          head={['Kurum', 'Program', 'Kimler için?']}
          rows={[
            ['Deloitte', 'ASPIRE: üç gün, denetim ve vergi', 'Devlet okulunda okuyan Year 12 öğrencileri'],
            ['EY Foundation', 'Smart Futures: iki haftaya kadar ücretli deneyim', 'Year 12 öğrencileri; vakfın koşullarına bakın'],
            ['JPMorganChase', 'Aspiring Professionals: iki hafta, Social Mobility Foundation ile', 'Vakfın koşullarını karşılayan öğrenciler'],
            ['KPMG', 'Discovery: üç gün, ücretli', 'Year 13’te olup çıraklık düşünen, düşük gelirli ailelerden gelen öğrenciler'],
            ['PwC', 'New World, New Skills: yazın dört gün', 'Sosyoekonomik olarak dezavantajlı öğrenciler'],
          ]}
        />
        <Callout color="amber">
          <strong>Başvurmadan önce koşulları okuyun.</strong> Bu programların çoğu fırsat eşitliği için kurulmuştur. Okul türü, aile geliri veya İngiltere’de yaşama ve çalışma hakkı gibi koşullar olabilir. Özel okulda okuyan ya da İngiltere dışında yaşayan öğrenciler çoğuna başvuramayabilir.
        </Callout>
      </Section>

      <Section title="Küçük şirketlere doğrudan yazın">
        <P>Resmî programların koşullarına uymuyorsanız veya kabul almadıysanız bu yol açıktır:</P>
        <List>
          <Bullet><strong>Yerel muhasebe büroları:</strong> temel muhasebeyi yakından görmek için.</Bullet>
          <Bullet><strong>Bağımsız finansal danışmanlar:</strong> kişisel finans ve müşteri ilişkileri için.</Bullet>
          <Bullet><strong>Küçük portföy yönetim şirketleri:</strong> yatırım kararlarının nasıl alındığını görmek için.</Bullet>
          <Bullet><strong>Finans teknolojisi girişimleri:</strong> finansal ürünlerin nasıl geliştirildiğini görmek için.</Bullet>
        </List>
        <P>E-postayı öğrenci yazsın ve kısa tutsun: neden bu şirket, neden finans ve hangi hafta. “Yardımcı olabilir misiniz?” yerine “7 Temmuz haftasında bir hafta gelebilir miyim?” diye sorsun.</P>
      </Section>

      <Section title="Sanal programlar">
        <P>
          Bazı şirketler çevrimiçi iş deneyimi sunar. Yüz yüze deneyimin yerini tutmaz, ama ücretsiz olanlar alanı tanımak için iyi bir başlangıçtır ve İngiltere dışından da katılım mümkün olabilir.
        </P>
      </Section>

      <Section title="Başvuruyu ne güçlendirir?">
        <List>
          <Check>Şirketle ilgili somut bir neden: bir ürün, bir müşteri grubu veya okuduğunuz bir haber</Check>
          <Check>Ne öğrenmek istediğinizin açık bir anlatımı</Check>
          <Check>Sayılarla çalıştığınızı gösteren bir örnek: matematik notu, yarışma veya proje</Check>
          <Check>Ekonomi haberlerini izlediğinizi gösteren bir örnek</Check>
          <Cross>“Finansa her zaman ilgi duydum ve matematiği severim” gibi herkesin yazabileceği cümleler</Cross>
        </List>
        <P>Bazı programlar çevrimiçi sayısal test uygular. Şirketin yayımladığı örnek soruları önceden çözün.</P>
      </Section>

      <Section title="Deneyimi üniversite başvurusunda nasıl kullanırsınız?">
        <P>
          Staj boyunca her gün üç not alın: yaptığınız bir iş, şirketin nasıl para kazandığına dair bir gözlem, sorduğunuz bir soru. Bitince bir hafta içinde kısa bir değerlendirme yazın.
        </P>
        <P>
          UCAS başvurusunda “ekonomiye tutkuyla bağlıyım” demek yerine gördüğünüz bir durumu ve bunun sizde uyandırdığı soruyu anlatın. Yalnızca gerçekten yaptığınız ve gördüğünüz şeyleri yazın; şirketin gizli bilgilerini paylaşmayın.
        </P>
      </Section>
    </>
  ),

  'how-to-help-child-get-work-experience': (
    <>
      <Intro>
        İş deneyimi rehberlerinin çoğu öğrenciler için yazılır. Bu yazı ebeveynler için. Çocuğunuzun yerine başvurmadan, onun için kapı açabilir ve deneyimin işe yaramasını sağlayabilirsiniz. Örnekler İngiltere’deki okul sistemine göredir.
      </Intro>

      <Section title="Ne zaman başlamalı?">
        <P>
          İngiltere’de okulların çoğunda ilk iş deneyimi Year 10 (14–15 yaş) civarında yapılır. Erken başlamanın yararı basittir: çocuğunuz üniversite başvurusundan önce farklı alanları deneyecek zaman bulur. Bir işi sevmediğini öğrenmek de yararlıdır.
        </P>
        <P>Daha geç başladıysanız kaygılanmayın. 16 veya 17 yaşında yapılan iyi bir haftalık deneyim de değerlidir.</P>
        <Callout>
          <strong>Yaş kuralları ülkeye göre değişir.</strong> Okula ve işyerine yaş sınırı, sigorta, izin formu ve çocuk güvenliği kurallarını sorun.
        </Callout>
      </Section>

      <Section title="Çevrenizden nasıl yararlanırsınız?">
        <P>
          Tanıdığınız birine göndereceğiniz kısa bir mesaj, çoğu zaman çevrimiçi bir formdan daha çabuk yanıt alır. İş arkadaşlarınızı, eski yöneticilerinizi, komşularınızı ve çocuğunuzun arkadaşlarının ailelerini düşünün.
        </P>
        <P>Mesajda şunlar olsun:</P>
        <List>
          <Check>Çocuğunuzun yaşı ve ilgi alanı</Check>
          <Check>Açık bir istek: “temmuzda bir hafta”</Check>
          <Check>Hayır demeyi kolaylaştıran bir cümle</Check>
        </List>
        <Callout color="emerald">
          <strong>Örnek mesaj:</strong> “Merhaba Ayşe Hanım, kızım 15 yaşında ve mimarlığa ilgi duyuyor. Temmuzda bir hafta ofisinizde küçük işlere yardım ederek işi tanıması mümkün olur mu? Uygun değilse hiç sorun değil. İsterseniz kendisi size kısa bir e-posta yazsın.”
        </Callout>
        <P>İlk teması siz kurabilirsiniz. Sonraki yazışmayı çocuğunuz yapsın; bu da deneyimin parçasıdır.</P>
        <P>Çevrenizde uygun biri yoksa okulun kariyer danışmanına sorun, yerel işletmelere yazın veya gönüllü çalışma ve ücretsiz sanal programlara bakın.</P>
      </Section>

      <Section title="İyi bir yer nasıl anlaşılır?">
        <P>İşverene şunu sorun: <strong>“Çocuğum bu hafta ne yapacak?”</strong></P>
        <List>
          <Check>Küçük ama gerçek bir görev var: bir araştırma, bir liste, kısa bir sunum</Check>
          <Check>Sorularını yanıtlayacak belirli bir kişi var</Check>
          <Check>Hafta boyunca farklı işler görüyor</Check>
          <Check>Sonunda biri geri bildirim veriyor</Check>
          <Cross>“Gelsin, bakarız” deniyor ve plan yok</Cross>
          <Cross>Sorumlu kişi o hafta izinli</Cross>
        </List>
        <P>Yalnızca gözlem yapmak da bir şeyler öğretir. Yine de küçük bir görev isteyip isteyemeyeceğinizi sorun.</P>
      </Section>

      <Section title="Bir hafta önce nasıl hazırlanmalı?">
        <List>
          <Bullet>Şirketin ne yaptığını ve müşterilerini birlikte araştırın.</Bullet>
          <Bullet>Sorabileceği üç soru hazırlayın.</Bullet>
          <Bullet>Yolu, giriş saatini, kıyafeti ve öğle yemeğini netleştirin.</Bullet>
          <Bullet>Yanına bir defter alsın ve boş kaldığında “Yardım edebileceğim bir şey var mı?” diye sorsun.</Bullet>
          <Bullet>Rahatsız olduğu bir durumda kimi arayacağını bilsin.</Bullet>
        </List>
        <P>Her akşam beş dakika konuşun: Bugün ne yaptın? Seni ne şaşırttı?</P>
      </Section>

      <Section title="Deneyimi başvuruya nasıl taşırsınız?">
        <P>
          Bittikten sonra bir hafta içinde çocuğunuz kısa bir not yazsın: ne yaptı, ne gördü, hangi konuyu daha çok merak etti? Ayrıntılar çabuk unutulur. Bu not ileride özgeçmişte, mülakatta ve UCAS başvurusunda işine yarar.
        </P>
        <P>Metni siz yazmayın. Soru sorun ve yanıtlarını not etmesine yardım edin. İşverene de bir teşekkür e-postası göndersin.</P>
        <P>
          Öğrenciler için adımları <A to="/tr/blog/deneyimsiz-lisede-staj-ve-is-tecrubesi">deneyimsiz lisede staj rehberimizde</A> bulabilirsiniz.
        </P>
      </Section>
    </>
  ),

  'personality-vs-aptitude-test': (
    <>
      <Section title="Kişilik testi ile yetenek testi arasındaki fark nedir?">
        <P>
          <strong>Kişilik testi</strong>, çocuğunuzun genellikle nasıl davrandığını ve neye değer verdiğini anlatır. Çocuklar için kullanılan çerçevelerden biri, psikologlar Christopher Peterson ve Martin Seligman’ın geliştirdiği VIA karakter güçleridir: 6 erdem altında 24 güç.
        </P>
        <P>
          <strong>Yetenek testi</strong>, çocuğunuzun sözcükler, sayılar ve şekillerle nasıl akıl yürüttüğünü ölçer. CogAT, WISC-V ve NNAT bilinen örneklerdir.
        </P>
        <Callout>Yetenek testi “Ne yapabiliyor?” sorusuna, kişilik testi “Genellikle nasıl davranıyor?” sorusuna yanıt arar. Biri diğerinin yerini tutmaz.</Callout>
      </Section>

      <Section title="Kişilik testi ne ölçer?">
        <Table
          head={['Erdem', 'Karakter güçleri']}
          rows={[
            ['Bilgelik', 'Yaratıcılık, Merak, Eleştirel Düşünce, Öğrenme Sevgisi, Perspektif'],
            ['Cesaret', 'Cesaret, Azim, Dürüstlük, Canlılık'],
            ['İnsanlık', 'Sevgi, İyilik, Sosyal Zeka'],
            ['Adalet', 'Takım Çalışması, Adalet, Liderlik'],
            ['Denge', 'Affedicilik, Alçakgönüllülük, İhtiyatlılık, Öz Denetim'],
            ['Aşkınlık', 'Güzelliği Takdir, Şükran, Umut, Mizah, Maneviyat'],
          ]}
        />
        <P>
          Bunlar sabit etiketler değildir. Yanıtları ebeveyn veriyorsa sonuç, ebeveynin gözlemini yansıtır. Kişilik testi zekâyı ölçmez, üstün yeteneği belirlemez ve bir sınavın sonucunu öngörmez.
        </P>
      </Section>

      <Section title="Yetenek testi ne ölçer?">
        <List>
          <Bullet><strong>Sözel akıl yürütme:</strong> sözcükler arasındaki ilişkileri bulma ve metinden sonuç çıkarma.</Bullet>
          <Bullet><strong>Sayısal akıl yürütme:</strong> sayı örüntülerini görme ve veriyi yorumlama.</Bullet>
          <Bullet><strong>Sözel olmayan akıl yürütme:</strong> şekil ve desenlerdeki kuralı bulma.</Bullet>
        </List>
        <P>
          Ülke çapında norm çalışması yapılmış testler yüzdelik sıra verir: 85. yüzdelik, aynı yaştaki çocukların yaklaşık %85’inden yüksek puan demektir. Yorgunluk, dil ve sınav deneyimi sonucu etkileyebilir. Test, bir çocuğun ulaşabileceği en yüksek noktayı göstermez.
        </P>
      </Section>

      <Section title="Yan yana karşılaştırma">
        <Table
          head={['Konu', 'Kişilik testi', 'Yetenek testi']}
          rows={[
            ['Ne ölçer?', 'Davranış eğilimleri ve değerler', 'Akıl yürütme becerisi'],
            ['Doğru yanıt var mı?', 'Yok', 'Var'],
            ['Kim yanıtlar?', 'Ebeveyn veya çocuk', 'Çocuk'],
            ['Değişir mi?', 'Yaşla ve deneyimle değişebilir', 'Kısa sürede daha kararlıdır, yaşla gelişir'],
            ['Ne için kullanılır?', 'Çocuğu tanımak, konuşma başlatmak', 'Okul yerleştirme, destek ihtiyacını görmek'],
            ['Örnekler', 'VIA karakter güçleri, Beş Faktör', 'CogAT, WISC-V, NNAT'],
          ]}
        />
      </Section>

      <Section title="Kişilik okul başarısını öngörür mü?">
        <P>
          Kısmen. Angela Duckworth ve Martin Seligman’ın 2005’te yayımlanan çalışmasında, 8. sınıf öğrencilerinin öz disiplini, yıl sonu notlarını IQ’dan daha güçlü biçimde öngördü. Bu, tek bir okuldaki öğrencilerle yapılmış bir araştırmadır. Her çocuk için geçerli bir kural değildir.
        </P>
        <P>
          Çalışma alışkanlıkları önemlidir. Öğretim kalitesi, ev ortamı, sağlık ve önceki bilgi de öyle. Düşük notu yalnızca “isteksizlik” veya “yeteneksizlik” ile açıklamayın.
        </P>
      </Section>

      <Section title="Çocuğunuz zorlanıyorsa: beceri mi, katılım mı?">
        <P>Dışarıdan aynı görünen iki durum farklı destek ister:</P>
        <List>
          <Bullet><strong>Beceri eksiği:</strong> çocuk çalışıyor ama konu ona zor geliyor. Eksik temeli bulup adım adım çalışmak işe yarar.</Bullet>
          <Bullet><strong>Katılım sorunu:</strong> çocuk yapabiliyor ama başlamıyor veya bırakıyor. Düzen, küçük hedefler ve ilgi çekici konular yardımcı olur.</Bullet>
        </List>
        <P>
          İkisi birlikte de görülebilir. Uzun süren zorluklarda öğretmenle konuşun. Öğrenme güçlüğü, dikkat sorunu veya kaygıdan kuşkulanıyorsanız bir uzmana başvurun; çevrimiçi testler tanı koymaz.
        </P>
      </Section>

      <Section title="İki sonucu birlikte nasıl kullanırsınız?">
        <Table
          head={['Gördüğünüz', 'Deneyebileceğiniz']}
          rows={[
            ['Güçlü akıl yürütme, yüksek Azim ve Merak', 'Daha zor problemler, kulüpler ve ilgi projeleri'],
            ['Güçlü akıl yürütme, düşük Azim veya Öz Denetim', 'Ek ders yerine önce kısa ve düzenli çalışma alışkanlığı'],
            ['Ortalama akıl yürütme, yüksek Azim', 'Çabayı takdir edin, adım adım zorlaştırın, programı doldurmayın'],
            ['İki alanda da zorlanma', 'Tek konu ve tek alışkanlıkla başlayın; öğretmenden destek isteyin'],
          ]}
        />
        <P>Bu tablo bir başlangıç noktasıdır; çocuğunuzu sınıflandırmak için kullanmayın.</P>
      </Section>

      <Section title="Eduentry’de iki ayrı değerlendirme var">
        <List>
          <Bullet><strong><A to="/tr/akademik-degerlendirme">Akademik değerlendirme</A>:</strong> 6–17 yaş, 30–45 dakika, süre sınırı yok. Soruları çocuğunuz yanıtlar.</Bullet>
          <Bullet><strong><A to="/tr/kisilik-degerlendirmesi">Kişilik değerlendirmesi</A>:</strong> 6–20 yaş, yaklaşık 5 dakika. Soruları siz yanıtlarsınız. Rapor 3 İmza Güç, ücretsiz hesapla ayrıca 2 Gelişim Alanı gösterir.</Bullet>
        </List>
        <P>İkisi de ücretsizdir ve ayrı rapor verir. Puanlar ülke normlarına dayanmaz; resmî bir testin yerini tutmaz.</P>
        <P>
          Devamı için <A to="/tr/blog/cocuk-kisilik-degerlendirmesi-rehberi">çocuk kişilik değerlendirmesi rehberimizi</A> ve <A to="/tr/blog/cocugun-karakter-guclerini-nasil-kullanirsin">raporun nasıl okunacağını</A> anlatan yazımızı okuyabilirsiniz.
        </P>
      </Section>
    </>
  ),

  'bilsem-nedir-nasil-girilir': (
    <>
      <Intro>
        BİLSEM (Bilim ve Sanat Merkezi), özel yetenekli öğrencilere okullarına ek olarak destek veren, Millî Eğitim Bakanlığına bağlı merkezlerdir. Veliler doğrudan başvuramaz: ilkokul 1, 2 ve 3. sınıf öğrencilerini sınıf öğretmeni önerir, okul komisyonu aday gösterir. 2026-2027 ön değerlendirmeleri 21 Aralık 2026’da başladı ve 26 Şubat 2027’de bitecek.
      </Intro>
      <P>
        Bu rehberdeki tarih ve kuralları <Source href="https://orgm.meb.gov.tr/meb_iys_dosyalar/2026_11/6afc28ac34ffa584278392_2026-2027_Bilim_ve_Sanat_Merkezleri_Ogrenci_Tanilama_ve_Yerlestirme_Kilavuzu.pdf">MEB’in 2026-2027 kılavuzundan</Source> aldık.
      </P>

      <Section title="BİLSEM 2026-2027 takvimi">
        <Table
          head={['Tarih', 'Aşama']}
          rows={[
            ['30 Kasım – 4 Aralık 2026', 'Öğretmenlerin gözlem formlarını doldurması (bitti)'],
            ['15 Aralık 2026', 'Ön değerlendirme giriş belgelerinin e-Okul’da yayımlanması'],
            ['21 Aralık 2026 – 26 Şubat 2027', 'Ön değerlendirme uygulamaları'],
            ['5 Mart 2027', 'Bireysel değerlendirmeye katılacakların ilanı'],
            ['8 – 15 Mart 2027', 'Ön değerlendirme sonuçlarına itiraz'],
            ['6 Nisan 2027', 'Bireysel değerlendirme giriş belgeleri'],
            ['12 Nisan – 25 Haziran 2027', 'Bireysel değerlendirme uygulamaları'],
            ['9 Temmuz 2027', 'Kayıt hakkı kazananların ilanı'],
            ['12 – 16 Temmuz 2027', 'Bireysel değerlendirme sonuçlarına itiraz'],
            ['9 – 27 Ağustos 2027', 'Kayıt'],
          ]}
        />
        <P>Sonuçlar meb.gov.tr adresinden yayımlanır. Tarihler değişebilir; son durumu okulunuzdan veya <Source href="https://orgm.meb.gov.tr">orgm.meb.gov.tr</Source> adresinden kontrol edin.</P>
      </Section>

      <Section title="BİLSEM’e nasıl girilir? 4 adım">
        <Steps
          items={[
            ['Aday gösterme', 'Sınıf öğretmeni gözlem formunu doldurur, okul yönlendirme komisyonu karar verir. Okul, her sınıf düzeyindeki öğrencilerin en fazla %20’sini aday gösterebilir.'],
            ['Ön değerlendirme', 'Çocuk, randevu saatinde uygulama merkezinde tablet üzerinden değerlendirilir. Hafta içi günde beş oturum yapılır: 09.00, 10.15, 11.30, 13.30 ve 14.45.'],
            ['Bireysel değerlendirme', 'Bakanlığın belirlediği puanı geçenler çağrılır. Genel zihinsel yetenek uygulamaları RAM’larda, resim ve müzik uygulamaları BİLSEM’lerde yapılır.'],
            ['Kayıt', 'Özel yetenekli olarak tanılanan öğrenci, okulunun kayıt bölgesindeki BİLSEM’e kaydolabilir.'],
          ]}
        />
        <Callout>
          <strong>Üç yetenek alanı var:</strong> genel zihinsel, resim ve müzik. Bir çocuk en fazla iki alandan aday gösterilebilir.
        </Callout>
      </Section>

      <Section title="Öğretmen neye bakıyor?">
        <P>Genel zihinsel yetenek formunda öğretmen, çocuğu yaşıtlarıyla karşılaştırarak puanlar. Formda sorulan davranışlardan bazıları şunlardır:</P>
        <List>
          <Bullet>Sorulara hızlı yanıt vermesi ve sebep-sonuç ilişkisini hızlı kurması</Bullet>
          <Bullet>Uzun zaman önce öğrendiklerini hatırlaması</Bullet>
          <Bullet>Yeni bir konuyu öğrenmek için soru sorması</Bullet>
          <Bullet>Bağlantısız görünen fikirler arasında alışılmadık bağlantılar kurması</Bullet>
          <Bullet>Bir görevi tamamlamakta ısrarcı olması</Bullet>
        </List>
        <P>
          Çocuğunuzda bu davranışları görüyorsanız öğretmeniyle aday gösterme döneminden önce konuşun. Evde gördüğünüz somut örnekler, örneğin kendi kurduğu bir oyun veya sorduğu bir soru, “çok zeki” demekten daha faydalıdır.
        </P>
      </Section>

      <Section title="Uygulama günü nelere dikkat etmeli?">
        <List>
          <Check>Giriş belgesini okuldan imza karşılığında alın; saati ve yeri kontrol edin.</Check>
          <Check>Merkeze erken gidin. Bireysel değerlendirmede 15 dakikadan fazla geciken çocuk alınmaz.</Check>
          <Cross>Telefon, akıllı saat veya hesap makinesi götürmeyin. Çocuğun üzerinde bulunursa uygulaması geçersiz sayılır.</Cross>
          <Check>Çocuğunuzun uykusunu almış ve tok olmasına özen gösterin; bunun bir yarış olmadığını söyleyin.</Check>
        </List>
      </Section>

      <Section title="BİLSEM’e hazırlık gerekir mi?">
        <P>
          MEB, değerlendirmelerin içeriğine ilişkin belge yayımlamaz ve paylaşmaz. Bu nedenle “çıkmış BİLSEM soruları” diye satılan kaynaklara temkinli yaklaşın. Müzik alanı için MEB’in kendi sitesinde bir örnek uygulama videosu bulunur.
        </P>
        <P>
          Soru ezberletmek yerine birlikte kitap okuyun, akıl oyunları oynayın ve çocuğunuzun sorularına zaman ayırın. Tablet kullanmaya alışık olmayan bir çocuk için basit bir alıştırma da rahatlatıcı olabilir.
        </P>
      </Section>

      <Section title="Çocuğum seçilmezse ne anlama gelir?">
        <P>
          Yalnızca o yılki süreçte seçilmediği anlamına gelir. Aday gösterilebilecek öğrenci sayısı sınırlıdır ve tek bir uygulama, çocuğun bütün becerilerini göstermez. Çocuğunuz hâlâ 1. veya 2. sınıftaysa sonraki yıl yeniden aday gösterilmesini öğretmeniyle konuşabilirsiniz.
        </P>
        <P>
          Zekâ testlerinin neyi ölçtüğünü merak ediyorsanız <A to="/tr/blog/wisc-v-puanlari-aciklandi">WISC-V puanları rehberimize</A>, notları yeteneğinin gerisinde kalan çocuklar için <A to="/tr/blog/zeki-cocuk-neden-basarisiz-olur">zeki çocuk neden başarısız olur</A> yazımıza bakın.
        </P>
        <Callout>
          <strong>Eduentry ve BİLSEM:</strong> Eduentry’nin <A to="/tr/akademik-degerlendirme">ücretsiz akademik değerlendirmesi</A> matematik, okuma ve muhakemede güçlü ve gelişime açık alanları gösterir. MEB ile bağlantımız yoktur; değerlendirmemiz BİLSEM sınavı değildir ve sonucunu tahmin etmez.
        </Callout>
      </Section>
    </>
  ),

  'stajyer-maasi-ne-kadar': (
    <>
      <Intro>
        <strong>2027’de zorunlu staj yapan bir öğrencinin yasal en düşük maaşı, 20 ve üzeri çalışanı olan işyerlerinde ayda 10.956,33 TL’dir.</strong> Bu tutar, 1 Ocak 2027’de yürürlüğe girecek net asgari ücretin (36.521,10 TL) yüzde 30’udur. Aşağıda diğer durumları ve kimlerin bu haktan yararlandığını bulacaksın.
      </Intro>

      <Section title="2027 ve 2026 stajyer maaşı tablosu">
        <Table
          head={['Durum', 'Oran', '2026 (aylık)', '2027 (aylık)']}
          rows={[
            ['20 ve üzeri çalışanı olan işyeri', '%30', '8.422,65 TL', '10.956,33 TL'],
            ['20’den az çalışanı olan işyeri*', '%15', '4.211,33 TL', '5.478,17 TL'],
            ['Kalfalık yeterliğini kazanmış MESEM 12. sınıf öğrencisi', '%50', '14.037,75 TL', '18.260,55 TL'],
          ]}
        />
        <P>
          Oranlar <Source href="https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=3308&MevzuatTur=1&MevzuatTertip=5">3308 sayılı Mesleki Eğitim Kanunu’nun</Source> 25. maddesinden gelir. Tutarları biz hesapladık. 2027 asgari ücretini <Source href="https://www.haberturk.com/bilgi/foto/2027-asgari-ucret-ne-kadar-oldu-yuzde-kac-zam-geldi-ocak-2027-net-ve-brut-asgari-ucret-zammi-aciklandi-3937117">22 Aralık 2026 tarihli açıklamadan</Source> aldık.
        </P>
        <Callout>
          <strong>* Küçük işyerleri için önemli:</strong> Kanunun geçici 12. maddesi uygulandığı dönemlerde alt sınır, işyerinin büyüklüğüne bakılmadan %30’dur. Bu maddenin süresini uzatma yetkisi Aralık 2026’da yenilendi. Senin dönemin için hangi oranın geçerli olduğunu okulundaki koordinatöre sor.
        </Callout>
      </Section>

      <Section title="Kimlere staj ücreti ödenir?">
        <List>
          <Bullet><strong>Meslek lisesi ve MESEM öğrencileri:</strong> Kanundaki alt sınırlar açıkça bu öğrenciler için yazılmıştır.</Bullet>
          <Bullet><strong>Zorunlu staj yapan üniversite öğrencileri:</strong> Ücret, 3308 sayılı Kanun ve staj sözleşmesine göre belirlenir. Geçici 12. madde, programı gereği staj yapmak zorunda olmayan üniversite öğrencilerini kapsam dışında bırakır. Bölümünün zorunlu staj sayıp saymadığını ve işyerinin ödeyeceği tutarı başlamadan önce yazılı olarak öğren.</Bullet>
          <Bullet><strong>Ulusal Staj Programı:</strong> Üniversite öğrencileri içindir. Ücreti işletme, staj bitiminde öder.</Bullet>
          <Bullet><strong>Gönüllü staj:</strong> Bu alt sınırlar gönüllü staj için yazılmamıştır. Ücreti ve sigortayı işyeriyle baştan yazılı olarak netleştir.</Bullet>
          <Bullet><strong>Okulda yapılan staj:</strong> İşletme bulunamadığı için stajını okulda yapan öğrenciler bu kuralın dışındadır.</Bullet>
        </List>
      </Section>

      <Section title="Staj ücretinden vergi kesilir mi?">
        <P>Hayır. 3308 sayılı Kanun, aday çırak, çırak ve öğrencilere ödenen ücretleri her türlü vergiden muaf tutar. Bu muafiyet yaşa bağlı değildir.</P>
      </Section>

      <Section title="Devlet katkısı nedir? Parayı kim öder?">
        <P>
          Ücreti öğrenciye işyeri öder. Geçici 12. madde uygulandığında devlet, özel işyerlerine bu ödemenin bir bölümünü geri verir: 20’den az çalışanı olanlara en az ücretin üçte ikisini, 20 ve üzeri çalışanı olanlara üçte birini. MESEM öğrencilerinde en az ücretin tamamı karşılanır.
        </P>
        <P>İşyerinin devlet katkısını beklemesi, senin ücret hakkını ortadan kaldırmaz.</P>
      </Section>

      <Section title="Staj ücretim ödenmezse ne yapmalıyım?">
        <Steps
          items={[
            ['Sözleşmeni kontrol et', 'Ücret, tarih ve işyeri sözleşmede yazmalıdır.'],
            ['Yazılı olarak sor', 'İşyerinden ödeme tarihini e-posta ile iste.'],
            ['Okuluna haber ver', 'Staj koordinatörün işyeriyle resmî olarak görüşebilir.'],
            ['ALO 170’i ara', 'Çalışma ve Sosyal Güvenlik Bakanlığının danışma hattıdır.'],
          ]}
        />
        <P>
          Diğer hakların için <A to="/tr/blog/zorunlu-staj-haklari">zorunlu staj hakları</A> ve <A to="/tr/blog/staj-sigortasi-nedir">staj sigortası</A> rehberlerimize bak.
        </P>
      </Section>
    </>
  ),

  'staj-sigortasi-nedir': (
    <>
      <Intro>
        Staj sigortası, zorunlu staj yapan öğrenciyi iş kazasına ve meslek hastalığına karşı korur. <strong>Primi öğrenci değil, okulu veya üniversitesi öder.</strong> Gönüllü stajda ise okul sigortası genellikle yoktur; durumu işyeriyle netleştirmen gerekir.
      </Intro>

      <Section title="Staj sigortasını kim öder?">
        <Table
          head={['Staj türü', 'Sigortayı kim yaptırır?', 'Neyi kapsar?']}
          rows={[
            ['Meslek lisesi / MESEM', 'Millî Eğitim Bakanlığı (okul üzerinden)', 'İş kazası ve meslek hastalığı'],
            ['Üniversite zorunlu stajı', 'Üniversite', 'İş kazası ve meslek hastalığı'],
            ['Ulusal Staj Programı', 'Öğrencinin üniversitesi', 'İş kazası ve meslek hastalığı'],
            ['Gönüllü staj', 'Okul genellikle yaptırmaz; işyerine sor', 'Yapılan sigorta türüne bağlı'],
          ]}
        />
        <P>
          Dayanak, 5510 sayılı Kanun’un 5. ve 87. maddeleri ile <Source href="https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=3308&MevzuatTur=1&MevzuatTertip=5">3308 sayılı Kanun’un</Source> 25. maddesidir. Ulusal Staj Programı kuralı <Source href="https://www.ab.gov.tr/siteimages/birimler/yhbb/staj/sanitized_sanitized_ulusal_staj_programi_uygulama_yonergesi_2026.pdf">2026 uygulama yönergesinde</Source> yazar.
        </P>
      </Section>

      <Section title="Gönüllü stajda sigorta zorunlu mu?">
        <P>
          Okulunun zorunlu tutmadığı bir staj, öğrenci staj sigortasının kapsamına girmez. Uzman yorumlarına göre böyle bir durumda işyerinde fiilen çalışan kişi normal çalışan gibi sigortalanmalıdır. Kesin yanıt senin durumuna bağlıdır: işyerine başlamadan önce sor ve yanıtı yazılı al. Gerekirse ALO 170’e danış.
        </P>
        <Callout>
          <strong>Sigortasız başlama.</strong> Bazı üniversiteler, isteğe bağlı stajı da onaylayıp sigorta yaptırabilir. Önce bölümünün staj birimine sor.
        </Callout>
      </Section>

      <Section title="Staj sigortası emekliliği etkiler mi?">
        <P>
          Zorunlu stajda yalnızca iş kazası ve meslek hastalığı primi yatırılır; emeklilik primi yatırılmaz. Bu yüzden staj başlangıcın emeklilik için sigorta başlangıcı sayılmaz. Bunu değiştirmeyi öneren kanun teklifleri verildi, ancak bir teklif yasalaşmadıkça kural aynıdır.
        </P>
      </Section>

      <Section title="Staj sigortası yapıldı mı? Nasıl kontrol edilir?">
        <Steps
          items={[
            ['Okulundan belgeyi iste', 'Sigorta girişini gösteren belge genellikle “işe giriş bildirgesi”dir.'],
            ['e-Devlet’e bak', 'SGK hizmetleri altındaki tescil ve hizmet kayıtlarını kontrol et.'],
            ['Tarihleri karşılaştır', 'Sigorta, staja başladığın gün geçerli olmalıdır.'],
          ]}
        />
      </Section>

      <Section title="Stajda kaza geçirirsem ne yapmalıyım?">
        <List>
          <Check>Önce sağlık yardımı al ve kazanın iş yerinde olduğunu söyle.</Check>
          <Check>İşyerindeki sorumluna ve okuluna aynı gün haber ver.</Check>
          <Check>Kazanın SGK’ya bildirildiğini sor. Bildirimi stajını yaptığın işyeri yapar.</Check>
          <Check>Hastane belgelerinin birer kopyasını sakla.</Check>
        </List>
        <P>
          Ücret, çalışma saati ve izin için <A to="/tr/blog/zorunlu-staj-haklari">zorunlu staj hakları rehberimize</A>, güncel tutarlar için <A to="/tr/blog/stajyer-maasi-ne-kadar">2027 stajyer maaşı tablosuna</A> bak.
        </P>
      </Section>
    </>
  ),

  'staj-belgesi-nasil-alinir': (
    <>
      <Intro>
        <strong>Staj belgesi, stajını yaptığın işyerinden alınır.</strong> İnsan kaynaklarından veya yöneticinden iste; belge antetli kâğıda yazılmalı, kaşelenmeli ve imzalanmalıdır. Lisede yaptığın eski bir stajın belgesi için önce işyerine, sonra okulunun müdür yardımcılığına veya koordinatör öğretmenine başvur.
      </Intro>

      <Section title="Staj belgesi nereden alınır?">
        <Table
          head={['Durumun', 'Nereye başvurmalısın?']}
          rows={[
            ['Stajın yeni bitti', 'İşyerinin insan kaynakları birimi veya yöneticin'],
            ['Lisede yaptığın stajın belgesi gerekiyor', 'Önce işyeri; olmazsa mezun olduğun lisenin idaresi'],
            ['Üniversite zorunlu stajın', 'İşyeri belgesi için işyeri; stajının kabul edildiğini gösteren yazı için bölüm sekreterliği'],
            ['Ulusal Staj Programı', 'Katılım belgesi, işletme değerlendirmeyi tamamladıktan sonra programın sisteminden alınır'],
            ['İşyeri kapandı', 'Okulundaki staj dosyası ve e-Devlet’teki SGK kayıtların'],
          ]}
        />
      </Section>

      <Section title="Staj belgesi örneği">
        <P>İşyerin hazır bir metin kullanmıyorsa aşağıdaki örneği gönderebilirsin:</P>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 mb-4 text-gray-800 leading-relaxed">
          <p className="text-center font-semibold mb-4">STAJ BELGESİ</p>
          <p className="mb-4">
            [Okul / üniversite] [bölüm] öğrencisi [ad soyad], [başlangıç tarihi] – [bitiş tarihi] tarihleri arasında kurumumuzun [birim] biriminde toplam [gün sayısı] iş günü staj yapmıştır.
          </p>
          <p className="mb-4">Staj süresince [yaptığı iş 1], [yaptığı iş 2] ve [yaptığı iş 3] çalışmalarında görev almıştır.</p>
          <p className="mb-4">Bu belge, ilgilinin isteği üzerine düzenlenmiştir.</p>
          <p>[Tarih] · [Yetkilinin adı ve unvanı] · [İmza ve kaşe]</p>
        </div>
        <P>Okulunun kendi formu varsa onu kullan. Bazı okullar başka biçimdeki belgeyi kabul etmez.</P>
      </Section>

      <Section title="İşyerine gönderebileceğin e-posta">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 mb-4 text-gray-800 leading-relaxed">
          <p className="mb-3"><strong>Konu:</strong> Staj belgesi talebi – [ad soyad]</p>
          <p className="mb-3">Merhaba [ad],</p>
          <p className="mb-3">[Tarihler] arasında [birim] biriminde staj yaptım. Okuluma teslim etmek için kaşeli ve imzalı bir staj belgesine ihtiyacım var. Belgeyi [tarih] tarihine kadar hazırlayabilir misiniz?</p>
          <p>Teşekkür ederim, [ad soyad, telefon]</p>
        </div>
        <P>Bu isteği stajın bitmeden bir hafta önce gönder. İşyerinden ayrıldıktan sonra yanıt almak zorlaşır.</P>
      </Section>

      <Section title="Teslim etmeden önce kontrol et">
        <List>
          <Check>Adın ve soyadın kimliğindeki gibi yazılmış</Check>
          <Check>Başlangıç ve bitiş tarihleri staj defterinle aynı</Check>
          <Check>İş günü sayısı okulunun istediği süreye uyuyor</Check>
          <Check>Yetkilinin adı, unvanı, imzası ve işyeri kaşesi var</Check>
          <Check>Taranmış bir kopyası sende duruyor</Check>
        </List>
      </Section>

      <Section title="Staj belgesi, staj defteri ve referans mektubu farkı">
        <Table
          head={['Belge', 'Kim hazırlar?', 'Ne işe yarar?']}
          rows={[
            ['Staj belgesi', 'İşyeri', 'Stajı yaptığını kanıtlar'],
            ['Staj defteri', 'Sen; işyeri onaylar', 'Her gün ne yaptığını gösterir'],
            ['Değerlendirme formu', 'İşyeri', 'Performansını okula bildirir'],
            ['Referans mektubu', 'Yöneticin', 'İş ve okul başvurularında seni tanıtır'],
          ]}
        />
        <P>
          Diğer belgeler için <A to="/tr/blog/staj-defteri-nasil-doldurulur">staj defteri</A>, <A to="/tr/blog/staj-degerlendirme-formu">staj değerlendirme formu</A> ve <A to="/tr/blog/staj-raporu-nasil-yazilir">staj raporu</A> rehberlerimize bak.
        </P>
      </Section>
    </>
  ),

  'zorunlu-staj-haklari': (
    <>
      <Intro>
        Zorunlu staj yapan bir öğrencinin üç temel hakkı vardır: iş kazası ve meslek hastalığı sigortası, sözleşmede yazan ücret ve güvenli bir çalışma ortamı. Sigortanı okulun yaptırır, ücretini işyeri öder.
      </Intro>

      <Section title="Haklarına kısa bakış">
        <Table
          head={['Hak', 'Kural', 'Kim sorumlu?']}
          rows={[
            ['Ücret', 'Meslek lisesinde alt sınır net asgari ücretin %30’u; 20’den az çalışanı olan işyerinde kanundaki oran %15', 'İşyeri'],
            ['Sigorta', 'İş kazası ve meslek hastalığı', 'Okul veya üniversite'],
            ['Vergi', 'Öğrenciye ödenen ücretten vergi kesilmez', '–'],
            ['İş güvenliği', 'İşyerinin kusuruyla olan kaza ve hastalıktan işveren sorumludur', 'İşyeri'],
            ['İzin', 'İşletmede mesleki eğitim gören öğrenciye yılda bir ay ücretli izin', 'İşyeri'],
          ]}
        />
        <P>Bu kurallar <Source href="https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=3308&MevzuatTur=1&MevzuatTertip=5">3308 sayılı Mesleki Eğitim Kanunu’nun</Source> 25 ve 26. maddelerinde yer alır.</P>
      </Section>

      <Section title="Zorunlu stajda ücret var mı?">
        <P>
          <strong>Meslek lisesi ve MESEM:</strong> Evet. 2027’de alt sınır, 20 ve üzeri çalışanı olan işyerlerinde ayda 10.956,33 TL’dir. Kanunun geçici 12. maddesi uygulandığı dönemlerde %30 oranı küçük işyerleri için de geçerlidir.
        </P>
        <P>
          <strong>Üniversite:</strong> Ücret, 3308 sayılı Kanun ve staj sözleşmesine göre belirlenir. Üniversitenin kendi içinde yapılan stajlar bu kuralın dışındadır. Bölümünün staj birimi, stajının kapsama girip girmediğini söyleyebilir.
        </P>
        <P>Bütün tutarlar için <A to="/tr/blog/stajyer-maasi-ne-kadar">2027 stajyer maaşı tablosuna</A> bak.</P>
      </Section>

      <Section title="Çalışma saatleri ve izin">
        <List>
          <Bullet><strong>18 yaşından küçüksen:</strong> 15 yaşını doldurmuş genç çalışanlar için İş Kanunu’ndaki üst sınır günde 8, haftada 40 saattir.</Bullet>
          <Bullet><strong>18 yaş ve üzeri:</strong> İş Kanunu’ndaki genel haftalık üst sınır 45 saattir. Okulunun staj yönergesi daha kısa bir süre belirleyebilir.</Bullet>
          <Bullet><strong>Mazeret izni:</strong> Meslek lisesinde okul müdürlüğünün görüşüyle bir aya kadar ücretsiz izin verilebilir.</Bullet>
          <Bullet><strong>Devamsızlık:</strong> Eksik günler genellikle tamamlatılır. Hastalanırsan rapor al; işyerine ve okuluna aynı gün haber ver.</Bullet>
        </List>
      </Section>

      <Section title="Başlamadan önce sorulacak 6 soru">
        <Steps
          items={[
            ['Sözleşme', 'Okul, işyeri ve benim imzaladığım bir sözleşme var mı?'],
            ['Sigorta', 'İşe giriş bildirgem hangi tarihte yapılacak?'],
            ['Ücret', 'Ne kadar ve ne zaman ödenecek?'],
            ['Saatler', 'Hangi günler, kaçtan kaça kadar çalışacağım?'],
            ['Sorumlu kişi', 'Defterimi ve belgelerimi kim imzalayacak?'],
            ['Yemek ve yol', 'İşyeri bunları karşılıyor mu?'],
          ]}
        />
      </Section>

      <Section title="Sorun yaşarsan">
        <P>
          Önce işyerindeki sorumlunla konuş ve konuyu e-postayla kayda geçir. Çözülmezse okulunun staj koordinatörüne git. Ücret ve sigorta soruları için ALO 170’i arayabilirsin. Kendini güvende hissetmediğin bir durumda bekleme; işyerinden ayrıl ve okuluna hemen haber ver.
        </P>
        <P>
          Sigortanın ayrıntıları için <A to="/tr/blog/staj-sigortasi-nedir">staj sigortası rehberine</A>, bitişte alacağın belge için <A to="/tr/blog/staj-belgesi-nasil-alinir">staj belgesi rehberine</A> bak.
        </P>
        <Callout>Bu yazı genel bilgi verir, hukuki danışmanlık değildir.</Callout>
      </Section>
    </>
  ),
}
