import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

interface Message { subject: string; heading: string; text: string; more?: string }

/**
 * Reminder emails that are not about a half-finished academic test (those are in assessment-email-i18n.ts).
 * {name} is the child, or the student in `student`. The greeting is added by the email itself.
 * Unfinished tests are never deleted, so nothing here may say that they are.
 */
export interface ReminderStrings {
  /** To a parent who has an account but has not added a child. */
  noChild: Message & { button: string }
  /** To a parent whose child has not started a test. */
  notStarted: Message & { button: string }
  sampleText: string
  /** To an internship or fellowship applicant. */
  student: { notStarted: Message; unfinished: [Message, Message, Message]; start: string }
  footer: string
  lastFooter: string
}

export const REMINDER_STRINGS: Record<AssessmentLocale, ReminderStrings> = {
  en: {
    noChild: {
      subject: 'Add your child to start the assessment', heading: "You're one step away",
      text: "You created an Eduentry account but haven't added your child yet. The assessment takes under an hour and gives you a report on English, maths, verbal and non-verbal reasoning.",
      button: 'Add your child →',
    },
    notStarted: {
      subject: "{name}'s assessment is ready to start", heading: 'Ready when {name} is',
      text: "{name}'s assessment hasn't been started yet. It takes under an hour, adapts to their level, and gives you a report on English, maths, verbal and non-verbal reasoning.",
      button: 'Start assessment →',
    },
    sampleText: "Here's an example of the report:",
    student: {
      notStarted: { subject: 'Your assessment is ready to start', heading: 'Your assessment is ready', text: "We have your application, but you haven't started the assessment yet. You can pause at any time and carry on later." },
      unfinished: [
        { subject: "You haven't finished your assessment", heading: 'Pick up where you left off', text: "You started your assessment but didn't finish it. Your answers are saved, so you can carry on from the same question.", more: 'When you finish, you get a report with your readiness level and your results in each part.' },
        { subject: 'Your assessment is still waiting', heading: 'Still time to finish', text: 'Your assessment is still unfinished. Your answers are saved and you can carry on at any time.', more: 'Your application is complete only when the assessment is finished.' },
        { subject: 'Last reminder: your assessment is unfinished', heading: 'Last reminder', text: 'This is our last reminder. Your answers are still saved, so you can carry on from where you stopped.' },
      ],
      start: 'Start assessment →',
    },
    footer: 'Eduentry · This is a one-time reminder.',
    lastFooter: "Eduentry · We won't send any more reminders about this assessment.",
  },
  tr: {
    noChild: {
      subject: 'Değerlendirmeye başlamak için çocuğunuzu ekleyin', heading: 'Yalnızca bir adım kaldı',
      text: 'Eduentry hesabınızı oluşturdunuz ancak henüz çocuğunuzu eklemediniz. Değerlendirme bir saatten kısa sürer ve İngilizce, matematik, sözel ve sözel olmayan akıl yürütme alanlarında bir rapor sunar.',
      button: 'Çocuğunuzu ekleyin →',
    },
    notStarted: {
      subject: '{name}: değerlendirme başlamaya hazır', heading: 'Değerlendirme hazır',
      text: '{name} için değerlendirme henüz başlatılmadı. Bir saatten kısa sürer, düzeye göre uyarlanır ve İngilizce, matematik, sözel ve sözel olmayan akıl yürütme alanlarında bir rapor sunar.',
      button: 'Değerlendirmeye başla →',
    },
    sampleText: 'Rapor şuna benzer:',
    student: {
      notStarted: { subject: 'Testin başlamaya hazır', heading: 'Testin hazır', text: 'Başvurunu aldık ancak teste henüz başlamadın. İstediğin zaman ara verip sonra devam edebilirsin.' },
      unfinished: [
        { subject: 'Testini henüz tamamlamadın', heading: 'Kaldığın yerden devam et', text: 'Teste başladın ancak tamamlamadın. Yanıtların kayıtlı; aynı sorudan devam edebilirsin.', more: 'Bitirdiğinde hazırlık düzeyini ve her bölümdeki sonuçlarını gösteren bir rapor alırsın.' },
        { subject: 'Testin seni bekliyor', heading: 'Tamamlamak için hâlâ zaman var', text: 'Testin henüz tamamlanmadı. Yanıtların kayıtlı; istediğin zaman devam edebilirsin.', more: 'Başvurun, test bittiğinde tamamlanmış olur.' },
        { subject: 'Son hatırlatma: testin tamamlanmadı', heading: 'Son hatırlatma', text: 'Bu son hatırlatmamız. Yanıtların hâlâ kayıtlı; kaldığın yerden devam edebilirsin.' },
      ],
      start: 'Teste başla →',
    },
    footer: 'Eduentry · Bu, tek seferlik bir hatırlatmadır.',
    lastFooter: 'Eduentry · Bu testle ilgili başka hatırlatma göndermeyeceğiz.',
  },
  fr: {
    noChild: {
      subject: 'Ajoutez votre enfant pour commencer l’évaluation', heading: 'Plus qu’une étape',
      text: 'Vous avez créé un compte Eduentry, mais vous n’avez pas encore ajouté votre enfant. L’évaluation dure moins d’une heure et donne un rapport en anglais, mathématiques, raisonnement verbal et non verbal.',
      button: 'Ajouter votre enfant →',
    },
    notStarted: {
      subject: 'L’évaluation de {name} est prête', heading: 'L’évaluation est prête',
      text: 'L’évaluation de {name} n’a pas encore commencé. Elle dure moins d’une heure, s’adapte au niveau et donne un rapport en anglais, mathématiques, raisonnement verbal et non verbal.',
      button: 'Commencer l’évaluation →',
    },
    sampleText: 'Voici un exemple de rapport :',
    student: {
      notStarted: { subject: 'Ton test est prêt', heading: 'Ton test est prêt', text: 'Nous avons reçu ta candidature, mais tu n’as pas encore commencé le test. Tu peux faire une pause à tout moment et reprendre plus tard.' },
      unfinished: [
        { subject: 'Tu n’as pas encore terminé ton test', heading: 'Reprends où tu t’es arrêté(e)', text: 'Tu as commencé ton test sans le terminer. Tes réponses sont enregistrées : tu peux reprendre à la même question.', more: 'À la fin, tu recevras un rapport avec ton niveau de préparation et tes résultats dans chaque partie.' },
        { subject: 'Ton test t’attend toujours', heading: 'Il est encore temps de terminer', text: 'Ton test n’est pas encore terminé. Tes réponses sont enregistrées et tu peux reprendre à tout moment.', more: 'Ta candidature n’est complète qu’une fois le test terminé.' },
        { subject: 'Dernier rappel : ton test n’est pas terminé', heading: 'Dernier rappel', text: 'Ceci est notre dernier rappel. Tes réponses sont toujours enregistrées : tu peux reprendre où tu t’es arrêté(e).' },
      ],
      start: 'Commencer le test →',
    },
    footer: 'Eduentry · Rappel unique.',
    lastFooter: 'Eduentry · Nous n’enverrons plus de rappel pour ce test.',
  },
  es: {
    noChild: {
      subject: 'Añade a tu hijo o hija para empezar la evaluación', heading: 'Solo falta un paso',
      text: 'Has creado una cuenta de Eduentry, pero aún no has añadido a tu hijo o hija. La evaluación dura menos de una hora y ofrece un informe de inglés, matemáticas, razonamiento verbal y no verbal.',
      button: 'Añadir a tu hijo o hija →',
    },
    notStarted: {
      subject: 'La evaluación de {name} está lista', heading: 'La evaluación está lista',
      text: 'La evaluación de {name} aún no ha empezado. Dura menos de una hora, se adapta a su nivel y ofrece un informe de inglés, matemáticas, razonamiento verbal y no verbal.',
      button: 'Empezar la evaluación →',
    },
    sampleText: 'Este es un ejemplo del informe:',
    student: {
      notStarted: { subject: 'Tu prueba está lista', heading: 'Tu prueba está lista', text: 'Hemos recibido tu solicitud, pero aún no has empezado la prueba. Puedes hacer una pausa cuando quieras y seguir más tarde.' },
      unfinished: [
        { subject: 'Aún no has terminado tu prueba', heading: 'Continúa donde lo dejaste', text: 'Empezaste la prueba, pero no la terminaste. Tus respuestas están guardadas y puedes seguir desde la misma pregunta.', more: 'Al terminar recibirás un informe con tu nivel de preparación y tus resultados en cada parte.' },
        { subject: 'Tu prueba te sigue esperando', heading: 'Aún puedes terminarla', text: 'Tu prueba sigue sin terminar. Tus respuestas están guardadas y puedes continuar en cualquier momento.', more: 'Tu solicitud solo estará completa cuando termines la prueba.' },
        { subject: 'Último recordatorio: tu prueba está sin terminar', heading: 'Último recordatorio', text: 'Este es nuestro último recordatorio. Tus respuestas siguen guardadas y puedes continuar donde lo dejaste.' },
      ],
      start: 'Empezar la prueba →',
    },
    footer: 'Eduentry · Este es un recordatorio único.',
    lastFooter: 'Eduentry · No enviaremos más recordatorios sobre esta prueba.',
  },
  ar: {
    noChild: {
      subject: 'أضف طفلك لبدء التقييم', heading: 'بقيت خطوة واحدة',
      text: 'أنشأت حساباً في Eduentry لكنك لم تضف طفلك بعد. يستغرق التقييم أقل من ساعة ويقدم تقريراً في اللغة الإنجليزية والرياضيات والاستدلال اللفظي وغير اللفظي.',
      button: 'أضف طفلك ←',
    },
    notStarted: {
      subject: 'التقييم جاهز للبدء: {name}', heading: 'التقييم جاهز',
      text: 'لم يبدأ بعد التقييم الخاص بـ {name}. يستغرق أقل من ساعة ويتكيف مع المستوى ويقدم تقريراً في اللغة الإنجليزية والرياضيات والاستدلال اللفظي وغير اللفظي.',
      button: 'ابدأ التقييم ←',
    },
    sampleText: 'هذا مثال على التقرير:',
    student: {
      notStarted: { subject: 'اختبارك جاهز للبدء', heading: 'اختبارك جاهز', text: 'استلمنا طلبك، لكنك لم تبدأ الاختبار بعد. يمكنك التوقف في أي وقت والمتابعة لاحقاً.' },
      unfinished: [
        { subject: 'لم تكمل اختبارك بعد', heading: 'تابع من حيث توقفت', text: 'بدأت الاختبار ولم تكمله. إجاباتك محفوظة ويمكنك المتابعة من السؤال نفسه.', more: 'عند الانتهاء ستحصل على تقرير يوضح مستوى جاهزيتك ونتائجك في كل قسم.' },
        { subject: 'اختبارك ما زال في انتظارك', heading: 'ما زال هناك وقت لإكماله', text: 'لم يكتمل اختبارك بعد. إجاباتك محفوظة ويمكنك المتابعة في أي وقت.', more: 'لا يكتمل طلبك إلا بعد إنهاء الاختبار.' },
        { subject: 'التذكير الأخير: اختبارك لم يكتمل', heading: 'التذكير الأخير', text: 'هذا تذكيرنا الأخير. إجاباتك ما زالت محفوظة ويمكنك المتابعة من حيث توقفت.' },
      ],
      start: 'ابدأ الاختبار ←',
    },
    footer: 'Eduentry · هذا تذكير لمرة واحدة.',
    lastFooter: 'Eduentry · لن نرسل أي تذكيرات أخرى بشأن هذا الاختبار.',
  },
  ru: {
    noChild: {
      subject: 'Добавьте ребёнка, чтобы начать оценку', heading: 'Остался один шаг',
      text: 'Вы создали аккаунт Eduentry, но ещё не добавили ребёнка. Оценка занимает меньше часа и даёт отчёт по английскому языку, математике, вербальному и невербальному мышлению.',
      button: 'Добавить ребёнка →',
    },
    notStarted: {
      subject: 'Оценка готова к началу: {name}', heading: 'Оценка готова',
      text: 'Оценка ещё не начата. Она занимает меньше часа, подстраивается под уровень и даёт отчёт по английскому языку, математике, вербальному и невербальному мышлению. Участник: {name}.',
      button: 'Начать оценку →',
    },
    sampleText: 'Вот пример отчёта:',
    student: {
      notStarted: { subject: 'Твой тест готов к началу', heading: 'Твой тест готов', text: 'Мы получили твою заявку, но тест ещё не начат. Можно в любой момент сделать паузу и продолжить позже.' },
      unfinished: [
        { subject: 'Твой тест ещё не завершён', heading: 'Продолжи с того же места', text: 'Тест начат, но не завершён. Ответы сохранены, можно продолжить с того же вопроса.', more: 'После завершения ты получишь отчёт с уровнем готовности и результатами по каждой части.' },
        { subject: 'Твой тест всё ещё ждёт тебя', heading: 'Ещё есть время завершить', text: 'Тест пока не завершён. Ответы сохранены, продолжить можно в любой момент.', more: 'Заявка будет полной только после завершения теста.' },
        { subject: 'Последнее напоминание: тест не завершён', heading: 'Последнее напоминание', text: 'Это последнее напоминание. Ответы по-прежнему сохранены, можно продолжить с того же места.' },
      ],
      start: 'Начать тест →',
    },
    footer: 'Eduentry · Это однократное напоминание.',
    lastFooter: 'Eduentry · Больше напоминаний об этом тесте не будет.',
  },
  zh: {
    noChild: {
      subject: '添加孩子信息，开始测评', heading: '只差一步',
      text: '您已创建Eduentry账户，但尚未添加孩子的信息。测评不到一小时，完成后可获得英语、数学、语言推理和非语言推理报告。',
      button: '添加孩子 →',
    },
    notStarted: {
      subject: '{name}的测评可以开始了', heading: '测评已准备好',
      text: '{name}的测评尚未开始。测评不到一小时，会自动适应孩子的水平，完成后可获得英语、数学、语言推理和非语言推理报告。',
      button: '开始测评 →',
    },
    sampleText: '报告示例：',
    student: {
      notStarted: { subject: '你的测试可以开始了', heading: '你的测试已准备好', text: '我们已收到你的申请，但你还没有开始测试。你可以随时暂停，稍后继续。' },
      unfinished: [
        { subject: '你的测试尚未完成', heading: '从上次停下的地方继续', text: '你已开始测试，但尚未完成。答案已保存，可以从同一道题继续。', more: '完成后，你将收到一份报告，了解你的准备程度和各部分的结果。' },
        { subject: '你的测试还在等你', heading: '现在仍可完成', text: '你的测试尚未完成。答案已保存，可以随时继续。', more: '完成测试后，你的申请才算完整。' },
        { subject: '最后提醒：你的测试尚未完成', heading: '最后提醒', text: '这是我们的最后一次提醒。你的答案仍已保存，可以从上次停下的地方继续。' },
      ],
      start: '开始测试 →',
    },
    footer: 'Eduentry · 这是一次性提醒。',
    lastFooter: 'Eduentry · 我们不会再就此测试发送提醒。',
  },
}
