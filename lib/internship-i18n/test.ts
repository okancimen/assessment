import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import type { InternshipPhase, ReadinessTier } from '@/types'

/** Text of the internship test, its report and the email that confirms an application. */
export interface InternshipStrings {
  lang: AssessmentLocale
  dir: 'ltr' | 'rtl'
  phases: Record<InternshipPhase, string>
  loading: { title: string; text: string; facts: string[] }
  warmup: { ready: string; go: string; text: string }
  /** {phase} is the name of the next part. */
  break: { title: string; text: string; note: string; button: string }
  complete: { title: string; text: string; includes: string; items: { label: string; desc: string }[]; button: string; saved: string; dashboard: string }
  report: {
    title: string; tiers: Record<ReadinessTier, string>; summary: string; insights: string
    getTitle: string; getText: string; getButton: string; generating: string; getFailed: string
    back: string; share: string; copied: string; failed: string
  }
  /** Shown when the AI summary could not be written. {track} is the career track. */
  summaryFallback: string
  /** {name} is the student and {track} the career track. */
  email: { subject: string; heading: string; text: string; ready: string; button: string; footer: string }
  /** Used in place of the texts above for the university fellowship. */
  fellowshipEmail: { subject: string; text: string; footer: string }
}

export const INTERNSHIP_STRINGS: Record<AssessmentLocale, InternshipStrings> = {
  en: {
    lang: 'en', dir: 'ltr',
    phases: { aptitude: 'General Aptitude', domain: 'Domain Knowledge', soft_skills: 'Workplace Skills', interest: 'Interest Profile' },
    loading: {
      title: 'Preparing your next question', text: 'AI is personalising your assessment in real time.',
      facts: [
        'Did you know? The questions adjust to your level as you answer.',
        'Tip: For workplace questions, think about what a professional mentor would consider best practice.',
        'Domain knowledge questions test applied thinking, not memorisation. Read each scenario carefully.',
        'Tip: The interest profile has no right or wrong answers. Answer honestly for the most accurate result.',
        'Did you know? AI writes the text of your report from your scores in all four parts.',
        'Tip: Take your time. Accuracy matters more than speed.',
      ],
    },
    warmup: { ready: 'Get ready!', go: "Let's go!", text: 'Your assessment is about to begin.' },
    break: { title: 'Part complete!', text: 'Great work. Take a moment before continuing. Next: {phase}.', note: "Stretch, have some water, and come back when you're ready.", button: 'Continue to {phase}' },
    complete: {
      title: 'Well done, {name}!', text: "You've completed all four parts of the assessment. Your personalised readiness report is ready.", includes: 'Your report includes',
      items: [
        { label: 'Readiness level', desc: 'Internship Ready, Developing, or Needs Support' },
        { label: 'AI-generated summary', desc: 'A personalised text based on your performance' },
        { label: 'Insights for each part', desc: 'Strengths and one growth area per part, on demand' },
      ],
      button: 'View your report', saved: 'Your report is saved in your account.', dashboard: 'Go to dashboard',
    },
    report: {
      title: 'Internship Readiness Report', tiers: { 'Internship Ready': 'Internship Ready', Developing: 'Developing', 'Needs Support': 'Needs Support' },
      summary: 'AI-generated summary', insights: 'Insights for each part',
      getTitle: 'Get personalised insights', getText: 'AI will look at each part and highlight your strengths and one growth area.', getButton: 'Get personalised insights',
      generating: 'Generating…', getFailed: 'The insights could not be created. Please try again.',
      back: 'Back to dashboard', share: 'Copy report link', copied: 'Link copied!', failed: 'The report could not be loaded. Please try again.',
    },
    summaryFallback: 'The student has completed the assessment for the {track} track. The readiness level above summarises the result of all four parts.',
    email: {
      subject: 'Your internship application is received', heading: 'Application received', text: 'Hi {name}, we have received your internship application for the {track} track.',
      ready: "Your assessment is ready. Log in to Eduentry when you're ready to start. You can pause and resume at any time.", button: 'Go to dashboard', footer: 'Eduentry · Internship Assessment',
    },
    fellowshipEmail: {
      subject: 'We have received your fellowship application', text: 'Hi {name}, we have received your application for the Global Career Fellowship. Your track: {track}.',
      footer: 'Eduentry · Global Career Fellowship',
    },
  },
  tr: {
    lang: 'tr', dir: 'ltr',
    phases: { aptitude: 'Genel Yetenek', domain: 'Alan Bilgisi', soft_skills: 'İş Yeri Becerileri', interest: 'İlgi Profili' },
    loading: {
      title: 'Sıradaki sorun hazırlanıyor', text: 'Yapay zekâ testini sana göre uyarlıyor.',
      facts: [
        'Biliyor muydun? Sorular, sen yanıtladıkça seviyene göre ayarlanır.',
        'İpucu: İş yeri sorularında deneyimli bir mentorun neyi doğru bulacağını düşün.',
        'Alan bilgisi soruları ezberi değil, bilgiyi uygulamayı ölçer. Her senaryoyu dikkatle oku.',
        'İpucu: İlgi profilinde doğru ya da yanlış yanıt yoktur. En doğru sonuç için dürüst yanıtla.',
        'Biliyor muydun? Raporunun metnini, dört bölümdeki puanlarına göre yapay zekâ yazar.',
        'İpucu: Acele etme. Doğruluk hızdan daha önemlidir.',
      ],
    },
    warmup: { ready: 'Hazırlan!', go: 'Başlıyoruz!', text: 'Testin başlamak üzere.' },
    break: { title: 'Bölüm tamamlandı!', text: 'Harika gidiyorsun. Devam etmeden önce biraz dinlen. Sırada: {phase}.', note: 'Biraz hareket et, su iç ve hazır olduğunda dön.', button: 'Devam et: {phase}' },
    complete: {
      title: 'Tebrikler, {name}!', text: 'Testin dört bölümünü de tamamladın. Sana özel hazırlık raporun hazır.', includes: 'Raporunda neler var?',
      items: [
        { label: 'Hazırlık düzeyi', desc: 'Staja Hazır, Gelişiyor veya Desteğe İhtiyacı Var' },
        { label: 'Yapay zekâ özeti', desc: 'Performansına göre yazılmış kişisel bir metin' },
        { label: 'Bölüm değerlendirmeleri', desc: 'İstersen her bölüm için güçlü yönlerin ve bir gelişim alanı' },
      ],
      button: 'Raporunu gör', saved: 'Raporun hesabına kaydedildi.', dashboard: 'Panele git',
    },
    report: {
      title: 'Staja Hazırlık Raporu', tiers: { 'Internship Ready': 'Staja Hazır', Developing: 'Gelişiyor', 'Needs Support': 'Desteğe İhtiyacı Var' },
      summary: 'Yapay zekâ özeti', insights: 'Bölüm değerlendirmeleri',
      getTitle: 'Kişisel değerlendirmeni al', getText: 'Yapay zekâ her bölümü inceler; güçlü yönlerini ve bir gelişim alanını gösterir.', getButton: 'Değerlendirmeyi al',
      generating: 'Hazırlanıyor…', getFailed: 'Değerlendirme oluşturulamadı. Lütfen tekrar dene.',
      back: 'Panele dön', share: 'Rapor bağlantısını kopyala', copied: 'Bağlantı kopyalandı!', failed: 'Rapor yüklenemedi. Lütfen tekrar dene.',
    },
    summaryFallback: 'Öğrenci, {track} alanındaki testi tamamladı. Yukarıdaki hazırlık düzeyi, dört bölümün sonucunu özetler.',
    email: {
      subject: 'Staj başvurunu aldık', heading: 'Başvurunu aldık', text: 'Merhaba {name}, {track} alanındaki staj başvurunu aldık.',
      ready: 'Testin hazır. Başlamak istediğinde Eduentry hesabına giriş yap. İstediğin zaman ara verip devam edebilirsin.', button: 'Panele git', footer: 'Eduentry · Staj Değerlendirmesi',
    },
    fellowshipEmail: {
      subject: 'Program başvurunu aldık', text: 'Merhaba {name}, Global Kariyer Programı başvurunu aldık. Seçtiğin alan: {track}.',
      footer: 'Eduentry · Global Kariyer Programı',
    },
  },
  es: {
    lang: 'es', dir: 'ltr',
    phases: { aptitude: 'Aptitud general', domain: 'Conocimientos del área', soft_skills: 'Habilidades laborales', interest: 'Perfil de intereses' },
    loading: {
      title: 'Preparando tu próxima pregunta', text: 'La IA adapta el test a tu nivel.',
      facts: [
        '¿Lo sabías? Las preguntas se ajustan a tu nivel a medida que respondes.',
        'Consejo: en las situaciones laborales, piensa qué haría un buen mentor profesional.',
        'Las preguntas del área miden cómo aplicas lo que sabes, no la memoria. Lee cada situación con atención.',
        'Consejo: en el perfil de intereses no hay respuestas correctas ni incorrectas. Responde con sinceridad.',
        '¿Lo sabías? La IA redacta tu informe a partir de tus resultados en las cuatro partes.',
        'Consejo: tómate tu tiempo. Acertar importa más que ir rápido.',
      ],
    },
    warmup: { ready: '¡Prepárate!', go: '¡Vamos!', text: 'El test está a punto de empezar.' },
    break: { title: '¡Parte completada!', text: 'Muy buen trabajo. Tómate un momento antes de seguir. A continuación: {phase}.', note: 'Estírate, bebe agua y vuelve cuando quieras.', button: 'Continuar: {phase}' },
    complete: {
      title: '¡Enhorabuena, {name}!', text: 'Has completado las cuatro partes del test. Tu informe personalizado está listo.', includes: 'Tu informe incluye',
      items: [
        { label: 'Nivel de preparación', desc: 'Preparado para las prácticas, En desarrollo o Necesita apoyo' },
        { label: 'Resumen generado por IA', desc: 'Un texto personalizado según tus resultados' },
        { label: 'Análisis de cada parte', desc: 'Si lo pides, tus puntos fuertes y un aspecto que mejorar por parte' },
      ],
      button: 'Ver tu informe', saved: 'El informe se ha guardado en tu cuenta.', dashboard: 'Ir al panel',
    },
    report: {
      title: 'Informe de preparación para las prácticas', tiers: { 'Internship Ready': 'Preparado para las prácticas', Developing: 'En desarrollo', 'Needs Support': 'Necesita apoyo' },
      summary: 'Resumen generado por IA', insights: 'Análisis de cada parte',
      getTitle: 'Obtén un análisis personalizado', getText: 'La IA revisará cada parte y señalará tus puntos fuertes y un aspecto que mejorar.', getButton: 'Obtener el análisis',
      generating: 'Generando…', getFailed: 'No se ha podido crear el análisis. Inténtalo de nuevo.',
      back: 'Volver al panel', share: 'Copiar el enlace del informe', copied: '¡Enlace copiado!', failed: 'No se ha podido cargar el informe. Inténtalo de nuevo.',
    },
    summaryFallback: 'El estudiante ha completado el test del área de {track}. El nivel de preparación indicado arriba resume el resultado de las cuatro partes.',
    email: {
      subject: 'Hemos recibido tu solicitud de prácticas', heading: 'Solicitud recibida', text: 'Hola, {name}: hemos recibido tu solicitud de prácticas para el área de {track}.',
      ready: 'Tu test está listo. Inicia sesión en Eduentry cuando quieras empezar. Puedes hacer una pausa y continuar en cualquier momento.', button: 'Ir al panel', footer: 'Eduentry · Test de prácticas',
    },
    fellowshipEmail: {
      subject: 'Hemos recibido tu solicitud para el programa', text: 'Hola, {name}: hemos recibido tu solicitud para el Programa profesional global. Área elegida: {track}.',
      footer: 'Eduentry · Programa profesional global',
    },
  },
  fr: {
    lang: 'fr', dir: 'ltr',
    phases: { aptitude: 'Aptitudes générales', domain: 'Connaissances du domaine', soft_skills: 'Compétences professionnelles', interest: 'Profil d’intérêts' },
    loading: {
      title: 'Préparation de la question suivante', text: 'L’IA adapte le test à votre niveau.',
      facts: [
        'Le saviez-vous ? Les questions s’ajustent à votre niveau au fil de vos réponses.',
        'Conseil : pour les situations professionnelles, demandez-vous ce que recommanderait un bon mentor.',
        'Les questions du domaine évaluent l’application des connaissances, pas la mémoire. Lisez bien chaque situation.',
        'Conseil : le profil d’intérêts n’a ni bonnes ni mauvaises réponses. Répondez avec sincérité.',
        'Le saviez-vous ? L’IA rédige votre rapport à partir de vos résultats aux quatre parties.',
        'Conseil : prenez votre temps. La justesse compte plus que la vitesse.',
      ],
    },
    warmup: { ready: 'Préparez-vous !', go: 'C’est parti !', text: 'Votre test va commencer.' },
    break: { title: 'Partie terminée !', text: 'Beau travail. Faites une petite pause avant de continuer. Ensuite : {phase}.', note: 'Étirez-vous, buvez un peu d’eau et revenez quand vous voulez.', button: 'Continuer : {phase}' },
    complete: {
      title: 'Bravo, {name} !', text: 'Vous avez terminé les quatre parties du test. Votre rapport personnalisé est prêt.', includes: 'Votre rapport comprend',
      items: [
        { label: 'Niveau de préparation', desc: 'Prêt pour un stage, En progression ou Accompagnement conseillé' },
        { label: 'Résumé généré par IA', desc: 'Un texte personnalisé fondé sur vos résultats' },
        { label: 'Analyse de chaque partie', desc: 'Sur demande, vos points forts et un axe de progrès par partie' },
      ],
      button: 'Voir votre rapport', saved: 'Votre rapport est enregistré dans votre compte.', dashboard: 'Aller au tableau de bord',
    },
    report: {
      title: 'Rapport de préparation au stage', tiers: { 'Internship Ready': 'Prêt pour un stage', Developing: 'En progression', 'Needs Support': 'Accompagnement conseillé' },
      summary: 'Résumé généré par IA', insights: 'Analyse de chaque partie',
      getTitle: 'Obtenez une analyse personnalisée', getText: 'L’IA examinera chaque partie et indiquera vos points forts et un axe de progrès.', getButton: 'Obtenir l’analyse',
      generating: 'Génération…', getFailed: 'L’analyse n’a pas pu être créée. Veuillez réessayer.',
      back: 'Retour au tableau de bord', share: 'Copier le lien du rapport', copied: 'Lien copié !', failed: 'Le rapport n’a pas pu être chargé. Veuillez réessayer.',
    },
    summaryFallback: 'L’élève a terminé le test de la filière {track}. Le niveau de préparation ci-dessus résume le résultat des quatre parties.',
    email: {
      subject: 'Nous avons reçu votre candidature de stage', heading: 'Candidature reçue', text: 'Bonjour {name}, nous avons bien reçu votre candidature de stage pour la filière {track}.',
      ready: 'Votre test est prêt. Connectez-vous à Eduentry quand vous voulez commencer. Vous pouvez faire une pause et reprendre à tout moment.', button: 'Aller au tableau de bord', footer: 'Eduentry · Test de stage',
    },
    fellowshipEmail: {
      subject: 'Nous avons reçu votre candidature au programme', text: 'Bonjour {name}, nous avons bien reçu votre candidature au Programme professionnel mondial. Filière choisie : {track}.',
      footer: 'Eduentry · Programme professionnel mondial',
    },
  },
  ar: {
    lang: 'ar', dir: 'rtl',
    phases: { aptitude: 'القدرات العامة', domain: 'المعرفة بالمجال', soft_skills: 'مهارات العمل', interest: 'ملف الاهتمامات' },
    loading: {
      title: 'جارٍ إعداد سؤالك التالي', text: 'يكيّف الذكاء الاصطناعي الاختبار مع مستواك.',
      facts: [
        'هل تعلم؟ تتغير صعوبة الأسئلة حسب مستواك أثناء الإجابة.',
        'نصيحة: في مواقف العمل، فكّر في ما سينصح به مرشد مهني خبير.',
        'تقيس أسئلة المجال تطبيق المعرفة لا الحفظ. اقرأ كل موقف بعناية.',
        'نصيحة: لا توجد إجابات صحيحة أو خاطئة في ملف الاهتمامات. أجب بصدق لتحصل على أدق نتيجة.',
        'هل تعلم؟ يكتب الذكاء الاصطناعي نص تقريرك بناءً على نتائجك في الأقسام الأربعة.',
        'نصيحة: خذ وقتك. الدقة أهم من السرعة.',
      ],
    },
    warmup: { ready: 'استعد!', go: 'هيا نبدأ!', text: 'اختبارك على وشك أن يبدأ.' },
    break: { title: 'اكتمل هذا القسم!', text: 'عمل رائع. خذ لحظة قبل المتابعة. التالي: {phase}.', note: 'تحرّك قليلاً واشرب بعض الماء ثم عُد عندما تكون مستعداً.', button: 'المتابعة: {phase}' },
    complete: {
      title: 'أحسنت، {name}!', text: 'أكملت الأقسام الأربعة من الاختبار. تقريرك الشخصي جاهز.', includes: 'يتضمن تقريرك',
      items: [
        { label: 'مستوى الجاهزية', desc: 'جاهز للتدريب المهني، أو في طور التطور، أو يحتاج إلى دعم' },
        { label: 'ملخص بالذكاء الاصطناعي', desc: 'نص شخصي مبني على أدائك' },
        { label: 'تحليل كل قسم', desc: 'عند الطلب: نقاط قوتك وجانب واحد للتطوير في كل قسم' },
      ],
      button: 'عرض تقريرك', saved: 'حُفظ تقريرك في حسابك.', dashboard: 'الانتقال إلى لوحة التحكم',
    },
    report: {
      title: 'تقرير الجاهزية للتدريب المهني', tiers: { 'Internship Ready': 'جاهز للتدريب المهني', Developing: 'في طور التطور', 'Needs Support': 'يحتاج إلى دعم' },
      summary: 'ملخص بالذكاء الاصطناعي', insights: 'تحليل كل قسم',
      getTitle: 'احصل على تحليل شخصي', getText: 'سيراجع الذكاء الاصطناعي كل قسم ويوضح نقاط قوتك وجانباً واحداً للتطوير.', getButton: 'الحصول على التحليل',
      generating: 'جارٍ الإعداد…', getFailed: 'تعذر إعداد التحليل. يرجى المحاولة مرة أخرى.',
      back: 'العودة إلى لوحة التحكم', share: 'نسخ رابط التقرير', copied: 'تم نسخ الرابط!', failed: 'تعذر تحميل التقرير. يرجى المحاولة مرة أخرى.',
    },
    summaryFallback: 'أكمل الطالب اختبار مسار {track}. يلخص مستوى الجاهزية أعلاه نتيجة الأقسام الأربعة.',
    email: {
      subject: 'استلمنا طلبك للتدريب المهني', heading: 'تم استلام الطلب', text: 'مرحباً {name}، استلمنا طلبك للتدريب المهني في مسار {track}.',
      ready: 'اختبارك جاهز. سجّل الدخول إلى Eduentry عندما تكون مستعداً للبدء. يمكنك التوقف والمتابعة في أي وقت.', button: 'الانتقال إلى لوحة التحكم', footer: 'Eduentry · اختبار التدريب المهني',
    },
    fellowshipEmail: {
      subject: 'استلمنا طلبك للانضمام إلى البرنامج', text: 'مرحباً {name}، استلمنا طلبك للانضمام إلى البرنامج المهني العالمي. المسار الذي اخترته: {track}.',
      footer: 'Eduentry · البرنامج المهني العالمي',
    },
  },
  ru: {
    lang: 'ru', dir: 'ltr',
    phases: { aptitude: 'Общие способности', domain: 'Знания по направлению', soft_skills: 'Рабочие навыки', interest: 'Профиль интересов' },
    loading: {
      title: 'Готовим следующий вопрос', text: 'ИИ подстраивает тест под ваш уровень.',
      facts: [
        'Знаете ли вы? Сложность вопросов меняется в зависимости от ваших ответов.',
        'Совет: в рабочих ситуациях подумайте, что посоветовал бы опытный наставник.',
        'Вопросы по направлению проверяют умение применять знания, а не память. Читайте условия внимательно.',
        'Совет: в профиле интересов нет правильных и неправильных ответов. Отвечайте честно.',
        'Знаете ли вы? Текст отчёта пишет ИИ на основе ваших результатов по всем четырём частям.',
        'Совет: не торопитесь. Точность важнее скорости.',
      ],
    },
    warmup: { ready: 'Приготовьтесь!', go: 'Начинаем!', text: 'Тест вот-вот начнётся.' },
    break: { title: 'Часть пройдена!', text: 'Отличная работа. Передохните немного. Дальше: {phase}.', note: 'Разомнитесь, выпейте воды и возвращайтесь, когда будете готовы.', button: 'Продолжить: {phase}' },
    complete: {
      title: 'Отлично, {name}!', text: 'Вы прошли все четыре части теста. Ваш персональный отчёт готов.', includes: 'Что есть в отчёте',
      items: [
        { label: 'Уровень готовности', desc: 'Готовность к стажировке, развитие навыков или нужна поддержка' },
        { label: 'Резюме от ИИ', desc: 'Персональный текст по вашим результатам' },
        { label: 'Разбор каждой части', desc: 'По запросу: сильные стороны и одна зона роста в каждой части' },
      ],
      button: 'Открыть отчёт', saved: 'Отчёт сохранён в вашем аккаунте.', dashboard: 'Перейти в личный кабинет',
    },
    report: {
      title: 'Отчёт о готовности к стажировке', tiers: { 'Internship Ready': 'Готовность к стажировке', Developing: 'Развитие навыков', 'Needs Support': 'Нужна поддержка' },
      summary: 'Резюме от ИИ', insights: 'Разбор каждой части',
      getTitle: 'Получите персональный разбор', getText: 'ИИ изучит каждую часть и покажет ваши сильные стороны и одну зону роста.', getButton: 'Получить разбор',
      generating: 'Готовим…', getFailed: 'Не удалось подготовить разбор. Попробуйте ещё раз.',
      back: 'Назад в личный кабинет', share: 'Скопировать ссылку на отчёт', copied: 'Ссылка скопирована!', failed: 'Не удалось загрузить отчёт. Попробуйте ещё раз.',
    },
    summaryFallback: 'Тест по направлению «{track}» пройден. Уровень готовности выше обобщает результаты всех четырёх частей.',
    email: {
      subject: 'Мы получили вашу заявку на стажировку', heading: 'Заявка получена', text: 'Здравствуйте, {name}! Мы получили вашу заявку на стажировку по направлению «{track}».',
      ready: 'Тест готов. Войдите в Eduentry, когда захотите начать. Можно сделать паузу и продолжить в любое время.', button: 'Перейти в личный кабинет', footer: 'Eduentry · Тест для стажировки',
    },
    fellowshipEmail: {
      subject: 'Мы получили вашу заявку на программу', text: 'Здравствуйте, {name}! Мы получили вашу заявку на Международную карьерную программу. Выбранное направление: {track}.',
      footer: 'Eduentry · Международная карьерная программа',
    },
  },
  zh: {
    lang: 'zh', dir: 'ltr',
    phases: { aptitude: '综合能力', domain: '专业知识', soft_skills: '职场技能', interest: '兴趣特点' },
    loading: {
      title: '正在准备下一题', text: 'AI正在根据您的水平调整测评。',
      facts: [
        '您知道吗？题目难度会随您的作答而调整。',
        '提示：遇到职场情景题时，想一想专业导师会认为怎样做最好。',
        '专业知识题考察的是运用能力，而不是死记硬背。请仔细阅读每个情景。',
        '提示：兴趣题没有对错之分，如实作答，结果才最准确。',
        '您知道吗？报告文字由AI根据您四个部分的成绩撰写。',
        '提示：不用着急，准确比速度更重要。',
      ],
    },
    warmup: { ready: '准备好！', go: '开始！', text: '测评即将开始。' },
    break: { title: '本部分已完成！', text: '做得很好。先休息一下再继续。接下来是：{phase}。', note: '活动一下，喝点水，准备好了再回来。', button: '继续：{phase}' },
    complete: {
      title: '{name}，做得好！', text: '您已完成测评的全部四个部分，个人报告已经生成。', includes: '报告内容',
      items: [
        { label: '准备程度', desc: '可以实习、正在成长或需要支持' },
        { label: 'AI生成的总结', desc: '根据您的表现撰写的个人总结' },
        { label: '各部分分析', desc: '可按需生成每部分的优势和一个提升方向' },
      ],
      button: '查看报告', saved: '报告已保存在您的账户中。', dashboard: '前往控制面板',
    },
    report: {
      title: '实习准备度报告', tiers: { 'Internship Ready': '可以实习', Developing: '正在成长', 'Needs Support': '需要支持' },
      summary: 'AI生成的总结', insights: '各部分分析',
      getTitle: '获取个人分析', getText: 'AI将分析每个部分，指出您的优势和一个提升方向。', getButton: '获取个人分析',
      generating: '正在生成…', getFailed: '无法生成分析，请重试。',
      back: '返回控制面板', share: '复制报告链接', copied: '链接已复制！', failed: '无法加载报告，请重试。',
    },
    summaryFallback: '该学生已完成{track}方向的测评。上方的准备程度概括了四个部分的结果。',
    email: {
      subject: '我们已收到您的实习申请', heading: '已收到申请', text: '{name}，您好！我们已收到您申请{track}方向实习的资料。',
      ready: '测评已准备好。您可以随时登录Eduentry开始，中途也可以暂停后再继续。', button: '前往控制面板', footer: 'Eduentry · 实习测评',
    },
    fellowshipEmail: {
      subject: '我们已收到您的项目申请', text: '{name}，您好！我们已收到您的全球职业实践项目申请。您选择的方向：{track}。',
      footer: 'Eduentry · 全球职业实践项目',
    },
  },
}
