import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

/** Email to the parent of an applicant under 18, and the page it links to. {name} is the student. */
interface GuardianMessages {
  subject: string
  heading: string
  hello: string
  intro: string
  /** What agreeing means. Shown in the email and on the page. */
  terms: string[]
  button: string
  notYou: string
  footer: string
  pageTitle: string
  agree: string
  doneTitle: string
  doneText: string
  error: string
}

export const GUARDIAN_MESSAGES: Record<AssessmentLocale, GuardianMessages> = {
  en: {
    subject: 'Please confirm: {name} is applying through Eduentry',
    heading: '{name} needs your agreement',
    hello: 'Hello {guardian},',
    intro: '{name} is under 18, has applied through Eduentry.ai and gave us your name and email as their parent or guardian.',
    terms: [
      'The test is free. It measures aptitude, subject knowledge and workplace skills.',
      'By agreeing, you confirm that you are the parent or guardian of {name}, and that they may take the test and be considered for the Magenta Networks fellowship.',
      'The fellowship is fee-paying: US$1,500 per month in the school year, or US$4,500 in total for 3 months. Agreeing here does not accept a place and does not commit you to pay anything.',
    ],
    button: 'Read and confirm',
    notYou: 'If you do not know this student or do not agree, do not confirm. You can write to support@eduentry.com to have your details removed.',
    footer: 'Eduentry · Sent because a student gave this address',
    pageTitle: 'Parent or guardian agreement', agree: 'I am the parent or guardian, and I agree',
    doneTitle: 'Thank you', doneText: 'We have recorded your agreement for {name}. There is nothing else to do.',
    error: 'We could not save your answer. Please try again.',
  },
  tr: {
    subject: 'Onayınız gerekiyor: {name} Eduentry üzerinden başvuruyor',
    heading: '{name} için onayınız gerekiyor',
    hello: 'Merhaba {guardian},',
    intro: '{name} 18 yaşından küçük, Eduentry.ai üzerinden başvurdu ve velisi olarak adınızı ve e-postanızı verdi.',
    terms: [
      'Test ücretsizdir. Yetenek, alan bilgisi ve iş yeri becerilerini ölçer.',
      'Onay verdiğinizde {name} adlı öğrencinin anne, babası veya velisi olduğunuzu; testi çözmesini ve Magenta Networks programı için değerlendirilmesini kabul ettiğinizi bildirirsiniz.',
      'Program ücretlidir: okul döneminde aylık 1.500 ABD doları, 3 aylık seçenekte toplam 4.500 ABD doları. Buradaki onay, programa katılımı kabul etmek anlamına gelmez ve sizi herhangi bir ödeme yapmakla yükümlü kılmaz.',
    ],
    button: 'Oku ve onayla',
    notYou: 'Bu öğrenciyi tanımıyorsanız veya kabul etmiyorsanız onay vermeyin. Bilgilerinizin silinmesi için support@eduentry.com adresine yazabilirsiniz.',
    footer: 'Eduentry · Bir öğrenci bu adresi verdiği için gönderildi',
    pageTitle: 'Veli onayı', agree: 'Velisiyim ve onaylıyorum',
    doneTitle: 'Teşekkürler', doneText: '{name} için onayınızı kaydettik. Yapmanız gereken başka bir şey yok.',
    error: 'Yanıtınızı kaydedemedik. Lütfen tekrar deneyin.',
  },
  es: {
    subject: 'Confirme, por favor: {name} presenta una solicitud en Eduentry',
    heading: '{name} necesita su consentimiento',
    hello: 'Hola, {guardian}:',
    intro: '{name} tiene menos de 18 años, ha presentado una solicitud en Eduentry.ai y nos ha dado su nombre y su correo como padre, madre o tutor.',
    terms: [
      'El test es gratuito. Mide aptitudes, conocimientos del área y habilidades laborales.',
      'Al aceptar, usted confirma que es el padre, la madre o el tutor de {name} y que autoriza que haga el test y que se valore su candidatura al programa de Magenta Networks.',
      'El programa es de pago: 1.500 USD al mes durante el curso escolar, o 4.500 USD en total por 3 meses. Aceptar aquí no supone aceptar una plaza ni le obliga a pagar nada.',
    ],
    button: 'Leer y confirmar',
    notYou: 'Si no conoce a este estudiante o no está de acuerdo, no confirme. Puede escribir a support@eduentry.com para que eliminemos sus datos.',
    footer: 'Eduentry · Enviado porque un estudiante indicó esta dirección',
    pageTitle: 'Consentimiento del padre, madre o tutor', agree: 'Soy el padre, la madre o el tutor y doy mi consentimiento',
    doneTitle: 'Gracias', doneText: 'Hemos registrado su consentimiento para {name}. No tiene que hacer nada más.',
    error: 'No hemos podido guardar su respuesta. Inténtelo de nuevo.',
  },
  fr: {
    subject: 'À confirmer : {name} présente une candidature sur Eduentry',
    heading: '{name} a besoin de votre accord',
    hello: 'Bonjour {guardian},',
    intro: '{name} a moins de 18 ans, a présenté une candidature sur Eduentry.ai et nous a donné votre nom et votre adresse e-mail en tant que parent ou tuteur.',
    terms: [
      'Le test est gratuit. Il évalue les aptitudes, les connaissances du domaine et les compétences professionnelles.',
      'En donnant votre accord, vous confirmez être le parent ou tuteur de {name} et l’autoriser à passer le test et à être pris en considération pour le programme de Magenta Networks.',
      'Le programme est payant : 1 500 USD par mois pendant l’année scolaire, ou 4 500 USD au total pour 3 mois. Votre accord ici ne vaut pas acceptation d’une place et ne vous engage à aucun paiement.',
    ],
    button: 'Lire et confirmer',
    notYou: 'Si vous ne connaissez pas cet élève ou si vous n’êtes pas d’accord, ne confirmez pas. Écrivez à support@eduentry.com pour faire supprimer vos données.',
    footer: 'Eduentry · Envoyé parce qu’un élève a indiqué cette adresse',
    pageTitle: 'Accord du parent ou tuteur', agree: 'Je suis le parent ou tuteur et je donne mon accord',
    doneTitle: 'Merci', doneText: 'Nous avons enregistré votre accord pour {name}. Vous n’avez rien d’autre à faire.',
    error: 'Votre réponse n’a pas pu être enregistrée. Veuillez réessayer.',
  },
  ar: {
    subject: 'يرجى التأكيد: {name} يقدّم طلباً عبر Eduentry',
    heading: 'مطلوب موافقتكم بشأن {name}',
    hello: 'مرحباً {guardian}،',
    intro: 'وصلنا عبر Eduentry.ai طلب باسم {name}، وعمر صاحب الطلب أقل من 18 عاماً، وقد زوّدنا باسمكم وبريدكم الإلكتروني بصفتكم ولي الأمر.',
    terms: [
      'الاختبار مجاني، ويقيس القدرات العامة والمعرفة بالمجال ومهارات العمل.',
      'بموافقتكم تؤكدون أنكم أحد الوالدين أو ولي أمر {name}، وأنكم توافقون على إجراء الاختبار وعلى النظر في الطلب ضمن برنامج Magenta Networks.',
      'البرنامج برسوم: 1,500 دولار أمريكي شهرياً خلال العام الدراسي، أو 4,500 دولار أمريكي إجمالاً لمدة 3 أشهر. الموافقة هنا لا تعني قبول مكان في البرنامج ولا تلزمكم بدفع أي مبلغ.',
    ],
    button: 'القراءة والتأكيد',
    notYou: 'إذا كنتم لا تعرفون هذا الطالب أو لا توافقون، فلا تؤكدوا. يمكنكم مراسلة support@eduentry.com لحذف بياناتكم.',
    footer: 'Eduentry · أُرسلت هذه الرسالة لأن أحد الطلاب قدّم هذا العنوان',
    pageTitle: 'موافقة ولي الأمر', agree: 'أنا ولي الأمر وأوافق',
    doneTitle: 'شكراً لكم', doneText: 'سجّلنا موافقتكم بشأن {name}. لا يلزم أي إجراء آخر.',
    error: 'تعذر حفظ إجابتكم. يرجى المحاولة مرة أخرى.',
  },
  ru: {
    subject: 'Подтвердите, пожалуйста: заявка на Eduentry, {name}',
    heading: 'Нужно ваше согласие: {name}',
    hello: 'Здравствуйте, {guardian}!',
    intro: 'На Eduentry.ai поступила заявка от ученика младше 18 лет ({name}). В ней указаны ваше имя и адрес почты как родителя или опекуна.',
    terms: [
      'Тест бесплатный. Он оценивает способности, знания по направлению и рабочие навыки.',
      'Соглашаясь, вы подтверждаете, что вы родитель или опекун ({name}), и разрешаете пройти тест и участвовать в отборе в программу Magenta Networks.',
      'Программа платная: 1500 долларов США в месяц в учебном году или 4500 долларов США за 3 месяца. Согласие на этой странице не означает принятия места и ни к каким платежам не обязывает.',
    ],
    button: 'Прочитать и подтвердить',
    notYou: 'Если вы не знаете этого ученика или не согласны, не подтверждайте. Чтобы мы удалили ваши данные, напишите на support@eduentry.com.',
    footer: 'Eduentry · Письмо отправлено, потому что ученик указал этот адрес',
    pageTitle: 'Согласие родителя или опекуна', agree: 'Я родитель или опекун и даю согласие',
    doneTitle: 'Спасибо', doneText: 'Мы записали ваше согласие ({name}). Больше ничего делать не нужно.',
    error: 'Не удалось сохранить ответ. Попробуйте ещё раз.',
  },
  zh: {
    subject: '请确认：{name}正在通过Eduentry申请',
    heading: '{name}需要您的同意',
    hello: '{guardian}，您好：',
    intro: '{name}未满18岁，已在Eduentry.ai提交申请，并填写您为其父母或监护人，提供了您的姓名和邮箱。',
    terms: [
      '测评免费，考察综合能力、专业知识和职场技能。',
      '点击同意即表示您确认自己是{name}的父母或监护人，并同意其参加测评以及参与Magenta Networks项目的选拔。',
      '项目需付费：学期内每月1,500美元，或3个月共4,500美元。在此同意并不代表接受名额，也不会使您承担任何付款义务。',
    ],
    button: '阅读并确认',
    notYou: '如果您不认识这名学生或不同意，请不要确认。您可以发送邮件至support@eduentry.com，要求删除您的信息。',
    footer: 'Eduentry · 因有学生填写了此邮箱而发送',
    pageTitle: '父母或监护人同意书', agree: '我是其父母或监护人，我同意',
    doneTitle: '谢谢', doneText: '我们已记录您对{name}的同意。您无需再做任何操作。',
    error: '无法保存您的答复，请重试。',
  },
}
