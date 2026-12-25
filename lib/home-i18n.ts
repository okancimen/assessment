import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

export interface HomeStrings {
  title: string
  sub: string
  sampleLink: string
  sampleLabel: string
  samplePerson: string
  reportTitle: string
  reportSub: string
  reportPoints: { title: string; text: string }[]
  stepsTitle: string
  steps: { title: string; text: string }[]
  otherTitle: string
  personality: { title: string; meta: string; text: string; cta: string; sample: string }
  internship: { title: string; meta: string; text: string; cta: string }
  scoringTitle: string
  scoring: string[]
  scoringLink: string
  founderLabel: string
  toolsTitle: string
  faqTitle: string
  faq: { q: string; a: string }[]
  guidesTitle: string
  allGuides: string
  finalTitle: string
  finalSub: string
  finalCta: string
}

export const HOME_PATHS: Record<AssessmentLocale, { academic: string; personality: string; methodology: string; blog: string; fellowship: string }> = {
  en: { academic: '/academic-assessment', personality: '/personality-assessment', methodology: '/methodology', blog: '/blog', fellowship: 'https://eduentry.ai/en' },
  tr: { academic: '/tr/akademik-degerlendirme', personality: '/tr/kisilik-degerlendirmesi', methodology: '/tr/metodoloji', blog: '/tr/blog', fellowship: 'https://eduentry.ai/tr' },
  es: { academic: '/es/evaluacion-academica', personality: '/es/evaluacion-de-personalidad', methodology: '/es/metodologia', blog: '/es/blog', fellowship: 'https://eduentry.ai/es' },
  fr: { academic: '/fr/evaluation-academique', personality: '/fr/evaluation-de-personnalite', methodology: '/fr/methodologie', blog: '/fr/blog', fellowship: 'https://eduentry.ai/fr' },
  ar: { academic: '/ar/taqyim-acadimi', personality: '/ar/taqyim-al-shakhsiya', methodology: '/ar/manhajiyya', blog: '/ar/blog', fellowship: 'https://eduentry.ai/ar' },
  ru: { academic: '/ru/akademicheskaya-otsenka', personality: '/ru/otsenka-lichnosti', methodology: '/ru/metodologiya', blog: '/ru/blog', fellowship: 'https://eduentry.ai/ru' },
  zh: { academic: '/zh/xueshu-pinggu', personality: '/zh/xingge-pinggu', methodology: '/zh/fangfalun', blog: '/zh/blog', fellowship: 'https://eduentry.ai/zh' },
}

export const HOME_STRINGS: Record<AssessmentLocale, HomeStrings> = {
  en: {
    title: 'See what your child is good at, and what needs work.',
    sub: 'A free test in English, maths, verbal and non-verbal reasoning for ages 6–17. You get a score for each subject as soon as they finish.',
    sampleLink: 'See a sample report',
    sampleLabel: 'Sample result',
    samplePerson: 'Emma · Age 11',
    reportTitle: 'A report you can read in two minutes',
    reportSub: 'This is a sample. Your child’s report has the same layout.',
    reportPoints: [
      { title: 'A score for each subject', text: '100 is the middle of the scale. Most scores fall between 85 and 115.' },
      { title: 'Strong and weak topics', text: 'For example, good at algebra but losing marks in geometry.' },
      { title: 'What to do next', text: 'Suggestions for practice at home, written from your child’s answers.' },
    ],
    stepsTitle: 'How it works',
    steps: [
      { title: 'Enter a first name and age', text: 'No account, no payment.' },
      { title: 'Your child answers 60 questions', text: '15 in each of four subjects. Questions get harder or easier as they go. Most children need 30–45 minutes, and they can stop and come back.' },
      { title: 'See the scores', text: 'Scores appear straight away. Create a free account to save them and open the topic details and suggestions.' },
    ],
    otherTitle: 'Two other free tests',
    personality: { title: 'Character strengths', meta: 'Ages 6–20 · about 5 minutes', text: 'You answer questions about your child, and see their top strengths and where they could grow.', cta: 'Start the strengths test', sample: 'See a sample' },
    internship: { title: 'Internship readiness', meta: 'Ages 14–22 · about 20 minutes', text: 'For students thinking about work experience. The test is free. The fellowship it can lead to is a separate, paid programme.', cta: 'See the test and fellowship' },
    scoringTitle: 'How we score, and what a score can’t tell you',
    scoring: [
      'Each answer decides how hard the next question is. The score depends on how difficult the questions were, not only on how many were right.',
      'Scores are estimates from 15 questions per subject. They are not based on a national sample of children, and this is not an IQ test or an official exam. Use them to spot patterns and decide what to practise.',
    ],
    scoringLink: 'Read how scoring works',
    founderLabel: 'Founder of Eduentry',
    toolsTitle: 'Looking for something specific?',
    faqTitle: 'Common questions',
    faq: [
      { q: 'Is it really free?', a: 'Yes. The academic and character strengths tests are free, including the full report. The only thing we charge for is the Global Career Fellowship, a separate programme for students aged 14–22.' },
      { q: 'Do I need an account?', a: 'Not to start. Your child can take the whole test and you can see the scores without one. A free account saves the results and opens the topic details and suggestions.' },
      { q: 'What is a good score?', a: '100 is the middle of the scale. 95–109 is average, 110–119 is above average and 120 or more is very high. A tired or distracted child can score lower, so look at the pattern across subjects rather than one number.' },
      { q: 'Does it help with the 11+?', a: 'It covers the same four areas as most 11+ exams: English, maths, verbal and non-verbal reasoning. Use it to find out what to practise. It does not predict an 11+ result.' },
      { q: 'What happens to my child’s data?', a: 'We use it to run the test and write the report. Some companies process data for us, including the AI provider that helps write reports. The privacy policy lists them and explains how to have your data deleted.' },
    ],
    guidesTitle: 'Guides for parents',
    allGuides: 'All guides',
    finalTitle: 'Ready to find out?',
    finalSub: 'All you need is a first name and an age.',
    finalCta: 'Start the free test',
  },
  tr: {
    title: 'Çocuğunuzun güçlü yönlerini ve desteğe ihtiyaç duyduğu konuları görün.',
    sub: '6–17 yaş için Türkçe, matematik, sözel ve sözel olmayan akıl yürütme testi. Ücretsizdir; test biter bitmez her ders için puanı görürsünüz.',
    sampleLink: 'Örnek raporu görün',
    sampleLabel: 'Örnek sonuç',
    samplePerson: 'Emma · 11 yaşında',
    reportTitle: 'İki dakikada okunan bir rapor',
    reportSub: 'Bu bir örnektir. Çocuğunuzun raporu da aynı düzendedir.',
    reportPoints: [
      { title: 'Her ders için bir puan', text: 'Ölçeğin ortası 100’dür. Puanların çoğu 85 ile 115 arasındadır.' },
      { title: 'Güçlü ve zayıf konular', text: 'Örneğin cebirde iyi, ama geometride puan kaybediyor.' },
      { title: 'Sonraki adımlar', text: 'Çocuğunuzun yanıtlarına göre yazılmış, evde çalışma önerileri.' },
    ],
    stepsTitle: 'Nasıl işliyor?',
    steps: [
      { title: 'Adını ve yaşını yazın', text: 'Hesap açmanız veya ödeme yapmanız gerekmez.' },
      { title: 'Çocuğunuz 60 soruyu yanıtlar', text: 'Dört dersin her birinde 15 soru vardır. Sorular yanıtlara göre zorlaşır veya kolaylaşır. Çoğu çocuk 30–45 dakikada bitirir; ara verip sonra devam edebilir.' },
      { title: 'Puanları görün', text: 'Puanlar hemen çıkar. Onları kaydetmek, konu ayrıntılarını ve önerileri açmak için ücretsiz hesap oluşturun.' },
    ],
    otherTitle: 'İki ücretsiz test daha',
    personality: { title: 'Karakterin güçlü yönleri', meta: '6–20 yaş · yaklaşık 5 dakika', text: 'Çocuğunuzla ilgili soruları siz yanıtlarsınız; en güçlü yönlerini ve gelişebileceği alanları görürsünüz.', cta: 'Güçlü yönler testine başla', sample: 'Örneği görün' },
    internship: { title: 'Staja hazırlık', meta: '14–22 yaş · yaklaşık 20 dakika', text: 'İş deneyimi düşünen öğrenciler için. Test ücretsizdir. Testin ardından başvurulabilen fellowship programı ayrı ve ücretlidir.', cta: 'Testi ve programı inceleyin' },
    scoringTitle: 'Nasıl puanlıyoruz ve puan neyi göstermez?',
    scoring: [
      'Her yanıt, sonraki sorunun zorluğunu belirler. Puan yalnızca doğru sayısına değil, soruların ne kadar zor olduğuna da bağlıdır.',
      'Puanlar, ders başına 15 sorudan elde edilen tahminlerdir. Ulusal bir çocuk örneklemine dayanmaz; bu bir IQ testi veya resmî sınav değildir. Genel tabloyu görmek ve neye çalışılacağına karar vermek için kullanın.',
    ],
    scoringLink: 'Puanlamanın ayrıntıları',
    founderLabel: 'Eduentry’nin kurucusu',
    toolsTitle: '',
    faqTitle: 'Sık sorulan sorular',
    faq: [
      { q: 'Gerçekten ücretsiz mi?', a: 'Evet. Akademik test ve karakter testi, tam rapor dahil ücretsizdir. Ücret aldığımız tek şey, 14–22 yaş arası öğrenciler için ayrı bir program olan Global Career Fellowship’tir.' },
      { q: 'Hesap açmam gerekiyor mu?', a: 'Başlamak için hayır. Çocuğunuz testin tamamını çözebilir, siz de puanları hesap açmadan görebilirsiniz. Ücretsiz hesap, sonuçları kaydeder, konu ayrıntılarını ve önerileri açar.' },
      { q: 'İyi puan kaçtır?', a: 'Ölçeğin ortası 100’dür. 95–109 ortalama, 110–119 ortalamanın üstü, 120 ve üzeri çok yüksektir. Yorgun veya dikkati dağılmış bir çocuk daha düşük puan alabilir; tek bir sayıya değil, dersler arasındaki tabloya bakın.' },
      { q: 'Test Türkçe mi?', a: 'Evet, sorular ve rapor Türkçedir. Çocuğunuz İngilizce eğitim alıyorsa testi İngilizce de çözebilir; bağlantısı başlangıç formunun altındadır.' },
      { q: 'Çocuğumun verileri ne oluyor?', a: 'Testi yürütmek ve raporu yazmak için kullanıyoruz. Raporu yazmaya yardım eden yapay zekâ sağlayıcısı dahil bazı şirketler bizim adımıza veri işler. Gizlilik politikası bunları listeler ve verilerinizi nasıl sildirebileceğinizi açıklar.' },
    ],
    guidesTitle: 'Ebeveynler için rehberler',
    allGuides: 'Tüm rehberler',
    finalTitle: 'Görmeye hazır mısınız?',
    finalSub: 'Yalnızca bir ad ve yaş yeterli.',
    finalCta: 'Ücretsiz teste başla',
  },
  es: {
    title: 'Descubre en qué destaca tu hijo y qué necesita reforzar.',
    sub: 'Una prueba gratuita de lengua, matemáticas y razonamiento verbal y no verbal, de 6 a 17 años. Al terminar ves la puntuación de cada materia.',
    sampleLink: 'Ver un informe de ejemplo',
    sampleLabel: 'Resultado de muestra',
    samplePerson: 'Emma · 11 años',
    reportTitle: 'Un informe que se lee en dos minutos',
    reportSub: 'Esto es un ejemplo. El informe de tu hijo tiene el mismo formato.',
    reportPoints: [
      { title: 'Una puntuación por materia', text: '100 es el centro de la escala. La mayoría de las puntuaciones están entre 85 y 115.' },
      { title: 'Temas fuertes y débiles', text: 'Por ejemplo, va bien en álgebra pero pierde puntos en geometría.' },
      { title: 'Qué hacer después', text: 'Sugerencias para practicar en casa, basadas en las respuestas de tu hijo.' },
    ],
    stepsTitle: 'Cómo funciona',
    steps: [
      { title: 'Escribe su nombre y edad', text: 'Sin cuenta y sin pagar.' },
      { title: 'Tu hijo responde 60 preguntas', text: '15 en cada una de las cuatro materias. Se vuelven más difíciles o más fáciles según sus respuestas. La mayoría tarda entre 30 y 45 minutos, y puede parar y seguir después.' },
      { title: 'Mira las puntuaciones', text: 'Aparecen al momento. Crea una cuenta gratuita para guardarlas y abrir el detalle por temas y las sugerencias.' },
    ],
    otherTitle: 'Otras dos pruebas gratuitas',
    personality: { title: 'Fortalezas de carácter', meta: 'De 6 a 20 años · unos 5 minutos', text: 'Tú respondes preguntas sobre tu hijo y ves sus principales fortalezas y en qué puede crecer.', cta: 'Empezar la prueba de fortalezas', sample: 'Ver un ejemplo' },
    internship: { title: 'Preparación para prácticas', meta: 'De 14 a 22 años · unos 20 minutos', text: 'Para estudiantes que piensan en su primera experiencia laboral. La prueba es gratuita. El programa fellowship al que puede llevar es aparte y de pago.', cta: 'Ver la prueba y el programa' },
    scoringTitle: 'Cómo puntuamos y qué no dice una puntuación',
    scoring: [
      'Cada respuesta decide la dificultad de la siguiente pregunta. La puntuación depende de lo difíciles que eran las preguntas, no solo de cuántas se acertaron.',
      'Son estimaciones a partir de 15 preguntas por materia. No se basan en una muestra nacional de niños, y esto no es un test de CI ni un examen oficial. Úsalas para ver el panorama y decidir qué practicar.',
    ],
    scoringLink: 'Leer cómo puntuamos',
    founderLabel: 'Fundadora de Eduentry',
    toolsTitle: '',
    faqTitle: 'Preguntas frecuentes',
    faq: [
      { q: '¿De verdad es gratis?', a: 'Sí. Las pruebas académica y de fortalezas son gratuitas, con el informe completo incluido. Lo único que cobramos es el Global Career Fellowship, un programa aparte para estudiantes de 14 a 22 años.' },
      { q: '¿Necesito una cuenta?', a: 'Para empezar, no. Tu hijo puede hacer toda la prueba y tú puedes ver las puntuaciones sin cuenta. Una cuenta gratuita guarda los resultados y abre el detalle por temas y las sugerencias.' },
      { q: '¿Qué es una buena puntuación?', a: '100 es el centro de la escala. De 95 a 109 es la media, de 110 a 119 está por encima y 120 o más es muy alta. Un niño cansado o distraído puede puntuar menos, así que mira el conjunto de materias y no un solo número.' },
      { q: '¿La prueba está en español?', a: 'Sí, las preguntas y el informe están en español. Si tu hijo estudia en inglés, también puede hacerla en inglés: el enlace está debajo del formulario de inicio.' },
      { q: '¿Qué pasa con los datos de mi hijo?', a: 'Los usamos para hacer la prueba y escribir el informe. Algunas empresas tratan datos por nosotros, entre ellas el proveedor de IA que ayuda a redactar los informes. La política de privacidad las enumera y explica cómo pedir que borremos tus datos.' },
    ],
    guidesTitle: 'Guías para padres',
    allGuides: 'Todas las guías',
    finalTitle: '¿Quieres descubrirlo?',
    finalSub: 'Solo hacen falta un nombre y una edad.',
    finalCta: 'Empezar la prueba gratuita',
  },
  fr: {
    title: 'Découvrez les points forts de votre enfant et ce qu’il doit travailler.',
    sub: 'Un test gratuit de français, de maths et de raisonnement verbal et non verbal, de 6 à 17 ans. Le score de chaque matière s’affiche dès la fin du test.',
    sampleLink: 'Voir un exemple de rapport',
    sampleLabel: 'Exemple de résultat',
    samplePerson: 'Emma · 11 ans',
    reportTitle: 'Un rapport qui se lit en deux minutes',
    reportSub: 'Ceci est un exemple. Le rapport de votre enfant a la même présentation.',
    reportPoints: [
      { title: 'Un score par matière', text: '100 est le milieu de l’échelle. La plupart des scores se situent entre 85 et 115.' },
      { title: 'Les thèmes forts et faibles', text: 'Par exemple, à l’aise en algèbre mais moins en géométrie.' },
      { title: 'Que faire ensuite', text: 'Des idées d’exercices à la maison, fondées sur les réponses de votre enfant.' },
    ],
    stepsTitle: 'Comment ça marche',
    steps: [
      { title: 'Indiquez un prénom et un âge', text: 'Sans compte ni paiement.' },
      { title: 'Votre enfant répond à 60 questions', text: '15 dans chacune des quatre matières. Leur difficulté s’adapte à ses réponses. La plupart des enfants mettent 30 à 45 minutes et peuvent s’arrêter puis reprendre.' },
      { title: 'Consultez les scores', text: 'Ils s’affichent tout de suite. Créez un compte gratuit pour les enregistrer et ouvrir le détail par thème et les conseils.' },
    ],
    otherTitle: 'Deux autres tests gratuits',
    personality: { title: 'Forces de caractère', meta: 'De 6 à 20 ans · environ 5 minutes', text: 'Vous répondez à des questions sur votre enfant et découvrez ses principales forces et ses axes de progrès.', cta: 'Commencer le test des forces', sample: 'Voir un exemple' },
    internship: { title: 'Préparation au stage', meta: 'De 14 à 22 ans · environ 20 minutes', text: 'Pour les élèves et étudiants qui pensent à une première expérience. Le test est gratuit. Le programme fellowship auquel il peut mener est distinct et payant.', cta: 'Voir le test et le programme' },
    scoringTitle: 'Comment nous notons, et ce qu’un score ne dit pas',
    scoring: [
      'Chaque réponse détermine la difficulté de la question suivante. Le score dépend de la difficulté des questions, pas seulement du nombre de bonnes réponses.',
      'Les scores sont des estimations tirées de 15 questions par matière. Ils ne reposent pas sur un échantillon national d’enfants, et ce n’est ni un test de QI ni un examen officiel. Servez-vous-en pour repérer les tendances et choisir quoi travailler.',
    ],
    scoringLink: 'Lire notre méthode de notation',
    founderLabel: 'Fondatrice d’Eduentry',
    toolsTitle: '',
    faqTitle: 'Questions fréquentes',
    faq: [
      { q: 'Est-ce vraiment gratuit ?', a: 'Oui. Le test scolaire et le test des forces de caractère sont gratuits, rapport complet compris. Seul le Global Career Fellowship, un programme distinct pour les 14–22 ans, est payant.' },
      { q: 'Faut-il un compte ?', a: 'Pas pour commencer. Votre enfant peut passer tout le test et vous pouvez voir les scores sans compte. Un compte gratuit enregistre les résultats et ouvre le détail par thème et les conseils.' },
      { q: 'Qu’est-ce qu’un bon score ?', a: '100 est le milieu de l’échelle. De 95 à 109, le score est moyen ; de 110 à 119, au-dessus de la moyenne ; à partir de 120, très élevé. Un enfant fatigué ou distrait peut obtenir moins : regardez l’ensemble des matières plutôt qu’un seul chiffre.' },
      { q: 'Le test est-il en français ?', a: 'Oui, les questions et le rapport sont en français. Si votre enfant étudie en anglais, il peut aussi le passer en anglais : le lien se trouve sous le formulaire de départ.' },
      { q: 'Que deviennent les données de mon enfant ?', a: 'Elles servent à faire fonctionner le test et à rédiger le rapport. Certaines entreprises traitent des données pour nous, dont le fournisseur d’IA qui aide à rédiger les rapports. La politique de confidentialité les énumère et explique comment faire supprimer vos données.' },
    ],
    guidesTitle: 'Guides pour les parents',
    allGuides: 'Tous les guides',
    finalTitle: 'Envie de savoir ?',
    finalSub: 'Un prénom et un âge suffisent.',
    finalCta: 'Commencer le test gratuit',
  },
  ar: {
    title: 'اعرف ما يتقنه طفلك وما يحتاج إلى تقويته.',
    sub: 'اختبار مجاني في اللغة العربية والرياضيات والتفكير اللفظي وغير اللفظي للأعمار من 6 إلى 17 سنة. تظهر درجة كل مادة فور انتهاء الاختبار.',
    sampleLink: 'شاهد نموذجاً للتقرير',
    sampleLabel: 'مثال على النتيجة',
    samplePerson: 'أحمد · 11 عاماً',
    reportTitle: 'تقرير تقرؤه في دقيقتين',
    reportSub: 'هذا نموذج، وتقرير طفلك يأتي بالشكل نفسه.',
    reportPoints: [
      { title: 'درجة لكل مادة', text: '100 هي منتصف المقياس، ومعظم الدرجات تقع بين 85 و115.' },
      { title: 'الموضوعات القوية والضعيفة', text: 'مثلاً: جيد في الجبر لكنه يفقد درجات في الهندسة.' },
      { title: 'الخطوة التالية', text: 'اقتراحات للتدريب في المنزل مبنية على إجابات طفلك.' },
    ],
    stepsTitle: 'كيف يعمل الاختبار؟',
    steps: [
      { title: 'اكتب الاسم الأول والعمر', text: 'من دون حساب ومن دون دفع.' },
      { title: 'يجيب طفلك عن 60 سؤالاً', text: '15 سؤالاً في كل مادة من المواد الأربع، وتزداد صعوبتها أو تقل بحسب إجاباته. يحتاج معظم الأطفال إلى 30–45 دقيقة، ويمكن التوقف والمتابعة لاحقاً.' },
      { title: 'اطّلع على الدرجات', text: 'تظهر الدرجات فوراً. أنشئ حساباً مجانياً لحفظها وفتح تفاصيل الموضوعات والاقتراحات.' },
    ],
    otherTitle: 'اختباران مجانيان آخران',
    personality: { title: 'نقاط القوة في الشخصية', meta: 'من 6 إلى 20 سنة · نحو 5 دقائق', text: 'تجيب أنت عن أسئلة حول طفلك، وترى أبرز نقاط قوته والجوانب التي يمكن أن ينمو فيها.', cta: 'ابدأ اختبار نقاط القوة', sample: 'شاهد نموذجاً' },
    internship: { title: 'الاستعداد للتدريب العملي', meta: 'من 14 إلى 22 سنة · نحو 20 دقيقة', text: 'للطلاب الذين يفكرون في خبرة عملية. الاختبار مجاني، أما برنامج الزمالة الذي قد يقود إليه فهو برنامج منفصل ومدفوع.', cta: 'تعرّف على الاختبار والبرنامج' },
    scoringTitle: 'كيف نحسب الدرجة، وما الذي لا تخبرك به؟',
    scoring: [
      'كل إجابة تحدد صعوبة السؤال التالي. وتعتمد الدرجة على صعوبة الأسئلة، لا على عدد الإجابات الصحيحة وحده.',
      'الدرجات تقديرات مبنية على 15 سؤالاً في كل مادة. وهي لا تستند إلى عيّنة وطنية من الأطفال، وهذا ليس اختبار ذكاء ولا امتحاناً رسمياً. استخدمها لترى الصورة العامة وتقرر ما يحتاج إلى تدريب.',
    ],
    scoringLink: 'اقرأ كيف نحسب الدرجات',
    founderLabel: 'مؤسسة Eduentry',
    toolsTitle: '',
    faqTitle: 'أسئلة شائعة',
    faq: [
      { q: 'هل هو مجاني فعلاً؟', a: 'نعم. الاختبار الأكاديمي واختبار نقاط القوة مجانيان، بما في ذلك التقرير الكامل. الشيء الوحيد المدفوع هو برنامج Global Career Fellowship، وهو برنامج منفصل للطلاب من 14 إلى 22 سنة.' },
      { q: 'هل أحتاج إلى حساب؟', a: 'لا تحتاج إليه للبدء. يمكن لطفلك إكمال الاختبار كله ويمكنك رؤية الدرجات من دون حساب. الحساب المجاني يحفظ النتائج ويفتح تفاصيل الموضوعات والاقتراحات.' },
      { q: 'ما الدرجة الجيدة؟', a: '100 هي منتصف المقياس. من 95 إلى 109 متوسط، ومن 110 إلى 119 فوق المتوسط، و120 فأكثر مرتفعة جداً. قد يحصل الطفل المتعب أو المشتت على درجة أقل، لذلك انظر إلى المواد معاً لا إلى رقم واحد.' },
      { q: 'هل الاختبار بالعربية؟', a: 'نعم، الأسئلة والتقرير بالعربية. وإذا كان طفلك يدرس بالإنجليزية فيمكنه إجراء الاختبار بالإنجليزية أيضاً، والرابط أسفل نموذج البدء.' },
      { q: 'ماذا يحدث لبيانات طفلي؟', a: 'نستخدمها لتشغيل الاختبار وكتابة التقرير. وتعالج بعض الشركات البيانات نيابةً عنا، ومنها مزوّد الذكاء الاصطناعي الذي يساعد في كتابة التقارير. تذكر سياسة الخصوصية هذه الشركات وتشرح كيف تطلب حذف بياناتك.' },
    ],
    guidesTitle: 'أدلة للأهل',
    allGuides: 'كل الأدلة',
    finalTitle: 'هل أنت مستعد لتعرف؟',
    finalSub: 'كل ما تحتاجه هو الاسم الأول والعمر.',
    finalCta: 'ابدأ الاختبار المجاني',
  },
  ru: {
    title: 'Узнайте, в чём ребёнок силён, а что нужно подтянуть.',
    sub: 'Бесплатный тест по русскому языку, математике, вербальному и невербальному мышлению для детей 6–17 лет. Баллы по каждому предмету видны сразу после теста.',
    sampleLink: 'Посмотреть пример отчёта',
    sampleLabel: 'Пример результата',
    samplePerson: 'Эмма · 11 лет',
    reportTitle: 'Отчёт, который читается за две минуты',
    reportSub: 'Это пример. Отчёт вашего ребёнка выглядит так же.',
    reportPoints: [
      { title: 'Балл по каждому предмету', text: '100 — середина шкалы. Большинство баллов находится между 85 и 115.' },
      { title: 'Сильные и слабые темы', text: 'Например, алгебра даётся легко, а в геометрии теряются баллы.' },
      { title: 'Что делать дальше', text: 'Советы для занятий дома, составленные по ответам ребёнка.' },
    ],
    stepsTitle: 'Как это работает',
    steps: [
      { title: 'Введите имя и возраст', text: 'Без регистрации и оплаты.' },
      { title: 'Ребёнок отвечает на 60 вопросов', text: 'По 15 в каждом из четырёх разделов. Вопросы становятся сложнее или легче в зависимости от ответов. Обычно нужно 30–45 минут; можно прерваться и продолжить позже.' },
      { title: 'Посмотрите баллы', text: 'Они появляются сразу. Создайте бесплатный аккаунт, чтобы сохранить их и открыть разбор по темам и советы.' },
    ],
    otherTitle: 'Ещё два бесплатных теста',
    personality: { title: 'Сильные стороны характера', meta: '6–20 лет · около 5 минут', text: 'Вы отвечаете на вопросы о ребёнке и видите его главные сильные стороны и то, что можно развивать.', cta: 'Начать тест сильных сторон', sample: 'Посмотреть пример' },
    internship: { title: 'Готовность к стажировке', meta: '14–22 года · около 20 минут', text: 'Для тех, кто думает о первом опыте работы. Тест бесплатный. Программа Fellowship, на которую можно подать заявку после него, отдельная и платная.', cta: 'О тесте и программе' },
    scoringTitle: 'Как мы считаем баллы и чего они не показывают',
    scoring: [
      'Каждый ответ определяет сложность следующего вопроса. Балл зависит от того, насколько трудными были вопросы, а не только от числа верных ответов.',
      'Баллы — это оценка по 15 вопросам на предмет. Они не основаны на национальной выборке детей, и это не тест на IQ и не официальный экзамен. Используйте их, чтобы увидеть общую картину и решить, чем заниматься.',
    ],
    scoringLink: 'Подробнее о подсчёте баллов',
    founderLabel: 'Основатель Eduentry',
    toolsTitle: '',
    faqTitle: 'Частые вопросы',
    faq: [
      { q: 'Это правда бесплатно?', a: 'Да. Академический тест и тест сильных сторон бесплатны, включая полный отчёт. Платная только Global Career Fellowship — отдельная программа для учащихся 14–22 лет.' },
      { q: 'Нужен ли аккаунт?', a: 'Чтобы начать, нет. Ребёнок может пройти весь тест, а вы увидите баллы без регистрации. Бесплатный аккаунт сохраняет результаты и открывает разбор по темам и советы.' },
      { q: 'Какой балл считается хорошим?', a: '100 — середина шкалы. 95–109 — средний уровень, 110–119 — выше среднего, 120 и больше — очень высокий. Уставший или рассеянный ребёнок может набрать меньше, поэтому смотрите на все предметы, а не на одно число.' },
      { q: 'Тест на русском языке?', a: 'Да, вопросы и отчёт на русском. Если ребёнок учится на английском, он может пройти тест на английском: ссылка находится под формой.' },
      { q: 'Что происходит с данными ребёнка?', a: 'Мы используем их, чтобы провести тест и составить отчёт. Некоторые компании обрабатывают данные по нашему поручению, в том числе поставщик ИИ, который помогает составлять отчёты. В политике конфиденциальности они перечислены и описано, как удалить ваши данные.' },
    ],
    guidesTitle: 'Статьи для родителей',
    allGuides: 'Все статьи',
    finalTitle: 'Готовы узнать?',
    finalSub: 'Нужны только имя и возраст.',
    finalCta: 'Начать бесплатный тест',
  },
  zh: {
    title: '了解孩子擅长什么，哪里还需要加强。',
    sub: '面向6–17岁孩子的免费测评，涵盖语文、数学、语言推理和非语言推理。做完即可看到每一科的分数。',
    sampleLink: '查看示例报告',
    sampleLabel: '示例结果',
    samplePerson: 'Emma · 11岁',
    reportTitle: '两分钟就能读懂的报告',
    reportSub: '这是一份示例，您孩子的报告也是同样的版式。',
    reportPoints: [
      { title: '每一科都有分数', text: '100分是量表的中间值，大多数分数在85到115之间。' },
      { title: '强项和弱项', text: '例如：代数掌握得好，但几何容易丢分。' },
      { title: '下一步怎么做', text: '根据孩子的作答，给出在家练习的建议。' },
    ],
    stepsTitle: '如何进行',
    steps: [
      { title: '填写名字和年龄', text: '无需注册，无需付费。' },
      { title: '孩子回答60道题', text: '四个科目各15题，题目会根据作答变难或变易。大多数孩子需要30–45分钟，中途可以暂停，之后继续。' },
      { title: '查看分数', text: '分数会立即显示。创建免费账户即可保存结果，并查看各知识点的详情和建议。' },
    ],
    otherTitle: '另外两项免费测评',
    personality: { title: '品格优势', meta: '6–20岁 · 约5分钟', text: '由您回答有关孩子的问题，了解孩子最突出的优势和可以成长的方面。', cta: '开始品格优势测评', sample: '查看示例' },
    internship: { title: '实习准备度', meta: '14–22岁 · 约20分钟', text: '适合正在考虑实习的学生。测评免费；测评后可申请的 Fellowship 是单独的付费项目。', cta: '了解测评和项目' },
    scoringTitle: '我们如何评分，分数又不能说明什么',
    scoring: [
      '每一次作答都会决定下一题的难度。分数取决于题目的难度，而不只是答对的数量。',
      '分数是根据每科15道题得出的估计值，并非基于全国儿童样本；这也不是智商测试或官方考试。请用它了解整体情况，决定该练习什么。',
    ],
    scoringLink: '了解评分方法',
    founderLabel: 'Eduentry 创始人',
    toolsTitle: '',
    faqTitle: '常见问题',
    faq: [
      { q: '真的免费吗？', a: '是的。学业测评和品格优势测评都免费，包括完整报告。唯一收费的是 Global Career Fellowship，这是面向14–22岁学生的单独项目。' },
      { q: '需要注册账户吗？', a: '开始测评不需要。孩子可以做完整套测评，您无需账户就能看到分数。免费账户可以保存结果，并查看各知识点的详情和建议。' },
      { q: '多少分算好？', a: '100分是量表的中间值。95–109为平均水平，110–119高于平均水平，120及以上为非常高。孩子疲倦或分心时分数可能偏低，因此请看各科的整体情况，而不是单个数字。' },
      { q: '测评是中文的吗？', a: '是的，题目和报告都是中文。如果孩子接受英语授课，也可以做英文版，链接在开始表单下方。' },
      { q: '孩子的数据会怎样处理？', a: '我们用这些数据进行测评并撰写报告。一些公司会代我们处理数据，包括协助撰写报告的人工智能服务商。隐私政策列出了这些公司，并说明如何申请删除您的数据。' },
    ],
    guidesTitle: '家长指南',
    allGuides: '全部指南',
    finalTitle: '准备好了解孩子了吗？',
    finalSub: '只需要一个名字和年龄。',
    finalCta: '开始免费测评',
  },
}
