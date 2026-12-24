import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import type { InternshipTrack } from '@/types'

// Text of the school and fellowship application forms. The values sent to the
// server (year groups, tracks) stay in English; only the labels change.

export const SCHOOL_YEARS = ['Year 9', 'Year 10', 'Year 11', 'Year 12', 'Year 13 / Sixth Form'] as const
export const UNIVERSITY_YEARS = ['Year 1', 'Year 2', 'Placement Year', 'Final Year'] as const

export interface GuardianStrings {
  title: string
  intro: string
  name: string
  namePlaceholder: string
  email: string
  emailPlaceholder: string
  confirm: string
  nameRequired: string
  emailRequired: string
  emailOwn: string
  confirmRequired: string
}

export interface FormStrings {
  common: {
    fullName: string; fullNamePlaceholder: string; password: string; passwordPlaceholder: string
    dob: string; dobInvalid: string; tooYoung: string; optional: string
    signIn: string; wait: string
    fileTooBig: string; cvFailed: string; uploading: string
    failed: string; emailTaken: string; wrongLogin: string; weakPassword: string; tooMany: string
  }
  guardian: GuardianStrings
  fellowship: {
    metaTitle: string; metaDescription: string
    back: string; steps: [string, string]
    accountTitle: string
    /** The middle part links to the school student test. */
    accountText: [string, string, string]
    newAccount: string; email: string
    continueNew: string; continueSignIn: string
    title: string; subtitle: string
    university: string; universityPlaceholder: string
    year: string; years: [string, string, string, string]
    track: string; tracks: Record<InternshipTrack, string>
    cv: string; cvNote: string; cvButton: string; removeCv: string; pdfOnly: string
    statement: string; statementNote: string; statementPlaceholder: string
    universityRequired: string; yearRequired: string; trackRequired: string
    submit: string; submitting: string; cost: string
  }
  register: {
    badge: string; badgeInvited: string
    title: [string, string]; titleInvited: [string, string]
    invitedText: string; haveAccount: string
    window: string; windowInvited: string
    email: string; setPassword: string
    parentEmail: string; parentEmailNote: string
    under16: string; under16Required: string
    submit: string; submitInvited: string; submitting: string; submittingInvited: string
    footer: string
  }
  school: {
    badge: string; title: [string, string]; subtitle: string; window: string
    school: string; schoolPlaceholder: string
    year: string; yearPlaceholder: string; years: [string, string, string, string, string]
    tracks: string; tracksNote: string; trackNames: Record<InternshipTrack, string>; ranks: [string, string, string]
    statement: string; statementNote: string; statementPlaceholder: string
    /** {n} is the number of words. */
    words: string; wordsError: string
    cv: string; cvNote: string; cvButton: string; cvType: string
    trackRequired: string
    submit: string; submitting: string; footer: string
  }
}

export const FORMS: Record<AssessmentLocale, FormStrings> = {
  en: {
    common: {
      fullName: 'Full name', fullNamePlaceholder: 'Your full name', password: 'Password', passwordPlaceholder: 'At least 8 characters',
      dob: 'Date of birth', dobInvalid: 'Please enter a valid date of birth.', tooYoung: 'You need to be at least 14 to apply.', optional: 'optional',
      signIn: 'Sign in', wait: 'Please wait…',
      fileTooBig: 'CV must be under 5 MB.', cvFailed: 'The CV could not be uploaded. Please try again.', uploading: 'Uploading CV…',
      failed: 'Something went wrong. Please try again.', emailTaken: 'There is already an account with this email. Please sign in.',
      wrongLogin: 'The email or password is not correct.', weakPassword: 'Please choose a stronger password.', tooMany: 'Too many attempts. Please wait a few minutes and try again.',
    },
    guardian: {
      title: 'Parent or guardian',
      intro: 'You are under 18, so a parent or guardian must agree. We will email them a link to confirm. You can take the test now.',
      name: 'Parent or guardian’s name', namePlaceholder: 'Their full name', email: 'Parent or guardian’s email', emailPlaceholder: 'parent@example.com',
      confirm: 'My parent or guardian knows that I am applying, and I may share their name and email with you.',
      nameRequired: 'Please enter your parent or guardian’s name.', emailRequired: 'Please enter a valid email for your parent or guardian.',
      emailOwn: 'Please enter your parent or guardian’s own email, not yours.', confirmRequired: 'Please confirm that your parent or guardian knows about this application.',
    },
    fellowship: {
      metaTitle: 'Apply for the Global Career Fellowship — Eduentry.ai',
      metaDescription: 'Fellowship application for university students. Start with a free 20-minute test. The fellowship itself is fee-paying: US$4,500 for 3 months.',
      back: 'Back to Fellowship', steps: ['Account', 'Application'],
      accountTitle: 'Create your account',
      accountText: ['Start your fellowship application. The assessment is free. The fellowship is fee-paying: US$4,500 in total for 3 months. This form is for university students. At school? ', 'Take the school student test', '.'],
      newAccount: 'New account', email: 'University email', continueNew: 'Create account & continue', continueSignIn: 'Sign in & continue',
      title: 'Your application', subtitle: 'Takes 2 minutes to complete.',
      university: 'University name', universityPlaceholder: 'e.g. University of Edinburgh',
      year: 'Year group', years: ['Year 1', 'Year 2', 'Placement Year', 'Final Year'],
      track: 'Career track', tracks: { tech: 'AI & Software Engineering', data_analytics: 'Data Analytics & Engineering', digital_marketing: 'Digital Growth & Marketing', business: 'Business Development & Tech Research' },
      cv: 'CV / Résumé', cvNote: 'optional · PDF · max 5 MB', cvButton: 'Click to attach your CV (PDF)', removeCv: 'Remove CV', pdfOnly: 'Only PDF files are accepted.',
      statement: 'Personal statement', statementNote: 'optional · 50–300 words', statementPlaceholder: 'Why are you interested in this fellowship? What do you hope to build?',
      universityRequired: 'University name is required', yearRequired: 'Year group is required', trackRequired: 'Please select a career track',
      submit: 'Start 20-Minute Assessment →', submitting: 'Starting assessment…',
      cost: 'The assessment is free. If you are offered a place, the fellowship costs US$4,500 in total for 3 months.',
    },
    register: {
      badge: 'Step 1 of 3 · Free account', badgeInvited: 'Step 1 of 3 · Invited student',
      title: ['Create your', 'account.'], titleInvited: ['Complete your', 'registration.'],
      invitedText: 'Your parent has invited you. Set a password to activate your account and continue to the assessment.', haveAccount: 'Already have an account?',
      window: 'eduentry — create account', windowInvited: 'eduentry — activate account',
      email: 'Email address', setPassword: 'Set a password',
      parentEmail: 'Parent / guardian email', parentEmailNote: 'If your parent has an Eduentry account with this email, they can see your results.',
      under16: 'I confirm that a parent or guardian has given consent for me to use this service.', under16Required: 'Please confirm parental consent to continue.',
      submit: 'Create account & continue', submitInvited: 'Activate account & continue', submitting: 'Creating account…', submittingInvited: 'Activating…',
      footer: 'Step 1 of 3 — apply and then take the assessment',
    },
    school: {
      badge: 'Step 2 of 3 · Your profile', title: ['Your', 'application.'],
      subtitle: 'Tell us about yourself and rank your track preferences. The assessment begins immediately after.', window: 'eduentry — internship application',
      school: 'School name', schoolPlaceholder: 'Your school', year: 'Year group', yearPlaceholder: 'Select year group',
      years: ['Year 9', 'Year 10', 'Year 11', 'Year 12', 'Year 13 / Sixth Form'],
      tracks: 'Track preferences', tracksNote: 'select up to 3, in order',
      trackNames: { tech: 'Technology', business: 'Business', data_analytics: 'Data Analytics', digital_marketing: 'Digital Marketing' }, ranks: ['1st', '2nd', '3rd'],
      statement: 'Personal statement', statementNote: 'optional, 50–300 words', statementPlaceholder: 'Tell us why you’d like an internship and what you hope to learn…',
      words: 'Words: {n} — aim for 50–300', wordsError: 'Personal statement must be 50–300 words. Currently: {n}.',
      cv: 'CV', cvNote: 'optional — PDF or DOCX, max 5 MB', cvButton: 'Click to upload your CV', cvType: 'Only PDF and DOCX files are accepted.',
      trackRequired: 'Please select at least one track preference.',
      submit: 'Submit application & start assessment', submitting: 'Submitting…', footer: 'Step 2 of 3 — assessment begins immediately after submission',
    },
  },
  tr: {
    common: {
      fullName: 'Ad soyad', fullNamePlaceholder: 'Adın ve soyadın', password: 'Şifre', passwordPlaceholder: 'En az 8 karakter',
      dob: 'Doğum tarihi', dobInvalid: 'Lütfen geçerli bir doğum tarihi gir.', tooYoung: 'Başvurmak için en az 14 yaşında olmalısın.', optional: 'isteğe bağlı',
      signIn: 'Giriş yap', wait: 'Lütfen bekle…',
      fileTooBig: 'CV 5 MB’tan küçük olmalıdır.', cvFailed: 'CV yüklenemedi. Lütfen tekrar dene.', uploading: 'CV yükleniyor…',
      failed: 'Bir şeyler ters gitti. Lütfen tekrar dene.', emailTaken: 'Bu e-postayla açılmış bir hesap var. Lütfen giriş yap.',
      wrongLogin: 'E-posta veya şifre yanlış.', weakPassword: 'Lütfen daha güçlü bir şifre seç.', tooMany: 'Çok fazla deneme yapıldı. Lütfen birkaç dakika bekleyip tekrar dene.',
    },
    guardian: {
      title: 'Anne, baba veya veli',
      intro: '18 yaşından küçük olduğun için anne, baba veya velinin onayı gerekiyor. Onay için ona e-postayla bir bağlantı göndereceğiz. Testi şimdi çözebilirsin.',
      name: 'Velinin adı soyadı', namePlaceholder: 'Adı ve soyadı', email: 'Velinin e-postası', emailPlaceholder: 'veli@ornek.com',
      confirm: 'Velim başvurduğumu biliyor; adını ve e-postasını sizinle paylaşabilirim.',
      nameRequired: 'Lütfen velinin adını soyadını yaz.', emailRequired: 'Lütfen velin için geçerli bir e-posta yaz.',
      emailOwn: 'Lütfen kendi e-postanı değil, velinin e-postasını yaz.', confirmRequired: 'Lütfen velinin bu başvurudan haberi olduğunu onayla.',
    },
    fellowship: {
      metaTitle: 'Global Kariyer Programına Başvur — Eduentry.ai',
      metaDescription: 'Üniversite öğrencileri için program başvurusu. Ücretsiz 20 dakikalık testle başla. Program ücretlidir: 3 ay için toplam 4.500 ABD doları.',
      back: 'Programa dön', steps: ['Hesap', 'Başvuru'],
      accountTitle: 'Hesabını oluştur',
      accountText: ['Program başvuruna başla. Test ücretsizdir. Program ücretlidir: 3 ay için toplam 4.500 ABD doları. Bu form üniversite öğrencileri içindir. Lisede misin? ', 'Lise öğrencileri için testi çöz', '.'],
      newAccount: 'Yeni hesap', email: 'Üniversite e-postası', continueNew: 'Hesap oluştur ve devam et', continueSignIn: 'Giriş yap ve devam et',
      title: 'Başvurun', subtitle: 'Doldurmak 2 dakika sürer.',
      university: 'Üniversite adı', universityPlaceholder: 'ör. Boğaziçi Üniversitesi',
      year: 'Sınıf', years: ['1. sınıf', '2. sınıf', 'Staj yılı / ara sınıf', 'Son sınıf'],
      track: 'Kariyer alanı', tracks: { tech: 'YZ ve Yazılım Mühendisliği', data_analytics: 'Veri Analitiği ve Mühendisliği', digital_marketing: 'Dijital Büyüme ve Pazarlama', business: 'İş Geliştirme ve Teknoloji Araştırması' },
      cv: 'CV / Özgeçmiş', cvNote: 'isteğe bağlı · PDF · en fazla 5 MB', cvButton: 'CV’ni eklemek için tıkla (PDF)', removeCv: 'CV’yi kaldır', pdfOnly: 'Yalnızca PDF dosyaları kabul edilir.',
      statement: 'Kişisel ifade', statementNote: 'isteğe bağlı · 50–300 kelime', statementPlaceholder: 'Bu program neden ilgini çekiyor? Ne geliştirmek istiyorsun?',
      universityRequired: 'Üniversite adı zorunludur', yearRequired: 'Sınıf seçimi zorunludur', trackRequired: 'Lütfen bir kariyer alanı seç',
      submit: '20 Dakikalık Teste Başla →', submitting: 'Test başlatılıyor…',
      cost: 'Test ücretsizdir. Sana yer verilirse program ücreti 3 ay için toplam 4.500 ABD dolarıdır.',
    },
    register: {
      badge: 'Adım 1/3 · Ücretsiz hesap', badgeInvited: 'Adım 1/3 · Davetli öğrenci',
      title: ['Hesabını', 'oluştur.'], titleInvited: ['Kaydını', 'tamamla.'],
      invitedText: 'Velin seni davet etti. Hesabını etkinleştirmek ve teste geçmek için bir şifre belirle.', haveAccount: 'Zaten hesabın var mı?',
      window: 'eduentry — hesap oluştur', windowInvited: 'eduentry — hesabı etkinleştir',
      email: 'E-posta adresi', setPassword: 'Şifre belirle',
      parentEmail: 'Velinin e-postası', parentEmailNote: 'Velinin bu e-postayla bir Eduentry hesabı varsa sonuçlarını görebilir.',
      under16: 'Bu hizmeti kullanmam için anne, baba veya velimin izin verdiğini onaylıyorum.', under16Required: 'Devam etmek için lütfen veli iznini onayla.',
      submit: 'Hesap oluştur ve devam et', submitInvited: 'Hesabı etkinleştir ve devam et', submitting: 'Hesap oluşturuluyor…', submittingInvited: 'Etkinleştiriliyor…',
      footer: 'Adım 1/3 — önce başvur, sonra testi çöz',
    },
    school: {
      badge: 'Adım 2/3 · Profilin', title: ['Başvuru', 'formun.'],
      subtitle: 'Kendinden bahset ve alan tercihlerini sırala. Test hemen ardından başlar.', window: 'eduentry — staj başvurusu',
      school: 'Okul adı', schoolPlaceholder: 'Okulun', year: 'Sınıf', yearPlaceholder: 'Sınıfını seç',
      years: ['8. sınıf (13–14 yaş)', '9. sınıf (14–15 yaş)', '10. sınıf (15–16 yaş)', '11. sınıf (16–17 yaş)', '12. sınıf (17–18 yaş)'],
      tracks: 'Alan tercihleri', tracksNote: 'en fazla 3 alan, tercih sırasıyla',
      trackNames: { tech: 'Teknoloji', business: 'İş Dünyası', data_analytics: 'Veri Analitiği', digital_marketing: 'Dijital Pazarlama' }, ranks: ['1.', '2.', '3.'],
      statement: 'Kişisel ifade', statementNote: 'isteğe bağlı, 50–300 kelime', statementPlaceholder: 'Neden staj yapmak istediğini ve ne öğrenmeyi umduğunu anlat…',
      words: 'Kelime: {n} — hedef 50–300', wordsError: 'Kişisel ifade 50–300 kelime olmalıdır. Şu an: {n}.',
      cv: 'CV', cvNote: 'isteğe bağlı — PDF veya DOCX, en fazla 5 MB', cvButton: 'CV’ni yüklemek için tıkla', cvType: 'Yalnızca PDF ve DOCX dosyaları kabul edilir.',
      trackRequired: 'Lütfen en az bir alan seç.',
      submit: 'Başvuruyu gönder ve teste başla', submitting: 'Gönderiliyor…', footer: 'Adım 2/3 — test, gönderimin hemen ardından başlar',
    },
  },
  es: {
    common: {
      fullName: 'Nombre completo', fullNamePlaceholder: 'Tu nombre y apellidos', password: 'Contraseña', passwordPlaceholder: 'Mínimo 8 caracteres',
      dob: 'Fecha de nacimiento', dobInvalid: 'Introduce una fecha de nacimiento válida.', tooYoung: 'Debes tener al menos 14 años para presentar la solicitud.', optional: 'opcional',
      signIn: 'Iniciar sesión', wait: 'Espera un momento…',
      fileTooBig: 'El CV debe ocupar menos de 5 MB.', cvFailed: 'No se ha podido subir el CV. Inténtalo de nuevo.', uploading: 'Subiendo el CV…',
      failed: 'Algo ha fallado. Inténtalo de nuevo.', emailTaken: 'Ya existe una cuenta con este correo. Inicia sesión.',
      wrongLogin: 'El correo o la contraseña no son correctos.', weakPassword: 'Elige una contraseña más segura.', tooMany: 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.',
    },
    guardian: {
      title: 'Padre, madre o tutor',
      intro: 'Tienes menos de 18 años, así que tu padre, madre o tutor debe dar su consentimiento. Le enviaremos un enlace por correo para que lo confirme. Puedes hacer el test ahora.',
      name: 'Nombre de tu padre, madre o tutor', namePlaceholder: 'Nombre y apellidos', email: 'Correo de tu padre, madre o tutor', emailPlaceholder: 'familia@ejemplo.com',
      confirm: 'Mi padre, madre o tutor sabe que presento esta solicitud y puedo compartir su nombre y su correo.',
      nameRequired: 'Escribe el nombre de tu padre, madre o tutor.', emailRequired: 'Escribe un correo válido de tu padre, madre o tutor.',
      emailOwn: 'Escribe el correo de tu padre, madre o tutor, no el tuyo.', confirmRequired: 'Confirma que tu padre, madre o tutor conoce esta solicitud.',
    },
    fellowship: {
      metaTitle: 'Solicita el Programa profesional global — Eduentry.ai',
      metaDescription: 'Solicitud para estudiantes universitarios. Empieza con un test gratuito de 20 minutos. El programa es de pago: 4.500 USD en total por 3 meses.',
      back: 'Volver al programa', steps: ['Cuenta', 'Solicitud'],
      accountTitle: 'Crea tu cuenta',
      accountText: ['Empieza tu solicitud. El test es gratuito. El programa es de pago: 4.500 USD en total por 3 meses. Este formulario es para estudiantes universitarios. ¿Estás en el instituto? ', 'Haz el test para estudiantes de secundaria', '.'],
      newAccount: 'Cuenta nueva', email: 'Correo de la universidad', continueNew: 'Crear cuenta y continuar', continueSignIn: 'Iniciar sesión y continuar',
      title: 'Tu solicitud', subtitle: 'Se completa en 2 minutos.',
      university: 'Nombre de la universidad', universityPlaceholder: 'p. ej., Universidad de Salamanca',
      year: 'Curso', years: ['Primer año', 'Segundo año', 'Año de prácticas / intermedio', 'Último año'],
      track: 'Área profesional', tracks: { tech: 'IA e ingeniería de software', data_analytics: 'Análisis e ingeniería de datos', digital_marketing: 'Crecimiento y marketing digital', business: 'Desarrollo de negocio e investigación tecnológica' },
      cv: 'CV', cvNote: 'opcional · PDF · máx. 5 MB', cvButton: 'Haz clic para adjuntar tu CV (PDF)', removeCv: 'Quitar el CV', pdfOnly: 'Solo se aceptan archivos PDF.',
      statement: 'Carta de presentación', statementNote: 'opcional · 50–300 palabras', statementPlaceholder: '¿Por qué te interesa este programa? ¿Qué te gustaría crear?',
      universityRequired: 'Escribe el nombre de tu universidad', yearRequired: 'Elige tu curso', trackRequired: 'Elige un área profesional',
      submit: 'Empezar el test de 20 minutos →', submitting: 'Iniciando el test…',
      cost: 'El test es gratuito. Si te ofrecemos una plaza, el programa cuesta 4.500 USD en total por 3 meses.',
    },
    register: {
      badge: 'Paso 1 de 3 · Cuenta gratuita', badgeInvited: 'Paso 1 de 3 · Estudiante con invitación',
      title: ['Crea tu', 'cuenta.'], titleInvited: ['Completa tu', 'registro.'],
      invitedText: 'Tu familia te ha invitado. Elige una contraseña para activar tu cuenta y pasar al test.', haveAccount: '¿Ya tienes una cuenta?',
      window: 'eduentry — crear cuenta', windowInvited: 'eduentry — activar cuenta',
      email: 'Correo electrónico', setPassword: 'Elige una contraseña',
      parentEmail: 'Correo de tu padre, madre o tutor', parentEmailNote: 'Si tiene una cuenta de Eduentry con este correo, podrá ver tus resultados.',
      under16: 'Confirmo que mi padre, madre o tutor me ha dado permiso para usar este servicio.', under16Required: 'Confirma el permiso de tu padre, madre o tutor para continuar.',
      submit: 'Crear cuenta y continuar', submitInvited: 'Activar cuenta y continuar', submitting: 'Creando la cuenta…', submittingInvited: 'Activando…',
      footer: 'Paso 1 de 3 — primero la solicitud y después el test',
    },
    school: {
      badge: 'Paso 2 de 3 · Tu perfil', title: ['Tu', 'solicitud.'],
      subtitle: 'Háblanos de ti y ordena las áreas que prefieres. El test empieza justo después.', window: 'eduentry — solicitud de prácticas',
      school: 'Nombre del centro', schoolPlaceholder: 'Tu instituto o colegio', year: 'Curso', yearPlaceholder: 'Elige tu curso',
      years: ['2.º ESO (13–14 años)', '3.º ESO (14–15 años)', '4.º ESO (15–16 años)', '1.º Bachillerato (16–17 años)', '2.º Bachillerato (17–18 años)'],
      tracks: 'Áreas preferidas', tracksNote: 'hasta 3, por orden de preferencia',
      trackNames: { tech: 'Tecnología', business: 'Empresa', data_analytics: 'Análisis de datos', digital_marketing: 'Marketing digital' }, ranks: ['1.ª', '2.ª', '3.ª'],
      statement: 'Carta de presentación', statementNote: 'opcional, 50–300 palabras', statementPlaceholder: 'Cuéntanos por qué quieres hacer prácticas y qué esperas aprender…',
      words: 'Palabras: {n} — entre 50 y 300', wordsError: 'La carta debe tener entre 50 y 300 palabras. Ahora tiene {n}.',
      cv: 'CV', cvNote: 'opcional — PDF o DOCX, máx. 5 MB', cvButton: 'Haz clic para subir tu CV', cvType: 'Solo se aceptan archivos PDF y DOCX.',
      trackRequired: 'Elige al menos un área.',
      submit: 'Enviar la solicitud y empezar el test', submitting: 'Enviando…', footer: 'Paso 2 de 3 — el test empieza justo después de enviar',
    },
  },
  fr: {
    common: {
      fullName: 'Nom complet', fullNamePlaceholder: 'Vos prénom et nom', password: 'Mot de passe', passwordPlaceholder: '8 caractères minimum',
      dob: 'Date de naissance', dobInvalid: 'Veuillez saisir une date de naissance valide.', tooYoung: 'Vous devez avoir au moins 14 ans pour présenter une candidature.', optional: 'facultatif',
      signIn: 'Se connecter', wait: 'Veuillez patienter…',
      fileTooBig: 'Le CV doit peser moins de 5 Mo.', cvFailed: 'Le CV n’a pas pu être envoyé. Veuillez réessayer.', uploading: 'Envoi du CV…',
      failed: 'Une erreur s’est produite. Veuillez réessayer.', emailTaken: 'Un compte existe déjà avec cette adresse e-mail. Veuillez vous connecter.',
      wrongLogin: 'L’adresse e-mail ou le mot de passe est incorrect.', weakPassword: 'Veuillez choisir un mot de passe plus sûr.', tooMany: 'Trop de tentatives. Patientez quelques minutes, puis réessayez.',
    },
    guardian: {
      title: 'Parent ou tuteur',
      intro: 'Vous avez moins de 18 ans : un parent ou tuteur doit donner son accord. Nous lui enverrons un lien de confirmation par e-mail. Vous pouvez passer le test dès maintenant.',
      name: 'Nom du parent ou tuteur', namePlaceholder: 'Ses prénom et nom', email: 'E-mail du parent ou tuteur', emailPlaceholder: 'parent@exemple.com',
      confirm: 'Mon parent ou tuteur sait que je présente cette candidature, et je peux vous communiquer son nom et son e-mail.',
      nameRequired: 'Veuillez saisir le nom de votre parent ou tuteur.', emailRequired: 'Veuillez saisir une adresse e-mail valide pour votre parent ou tuteur.',
      emailOwn: 'Veuillez saisir l’adresse e-mail de votre parent ou tuteur, pas la vôtre.', confirmRequired: 'Veuillez confirmer que votre parent ou tuteur est informé de cette candidature.',
    },
    fellowship: {
      metaTitle: 'Candidature au Programme professionnel mondial — Eduentry.ai',
      metaDescription: 'Candidature pour les étudiants. Commencez par un test gratuit de 20 minutes. Le programme est payant : 4 500 USD au total pour 3 mois.',
      back: 'Retour au programme', steps: ['Compte', 'Candidature'],
      accountTitle: 'Créez votre compte',
      accountText: ['Commencez votre candidature. Le test est gratuit. Le programme est payant : 4 500 USD au total pour 3 mois. Ce formulaire s’adresse aux étudiants. Vous êtes au collège ou au lycée ? ', 'Passez le test destiné aux élèves', '.'],
      newAccount: 'Nouveau compte', email: 'E-mail universitaire', continueNew: 'Créer un compte et continuer', continueSignIn: 'Se connecter et continuer',
      title: 'Votre candidature', subtitle: '2 minutes suffisent.',
      university: 'Nom de l’université', universityPlaceholder: 'ex. Université de Lille',
      year: 'Année d’études', years: ['1re année', '2e année', 'Année de stage / intermédiaire', 'Dernière année'],
      track: 'Filière', tracks: { tech: 'IA et génie logiciel', data_analytics: 'Analyse et ingénierie des données', digital_marketing: 'Croissance et marketing digital', business: 'Développement commercial et veille technologique' },
      cv: 'CV', cvNote: 'facultatif · PDF · 5 Mo max', cvButton: 'Cliquez pour joindre votre CV (PDF)', removeCv: 'Retirer le CV', pdfOnly: 'Seuls les fichiers PDF sont acceptés.',
      statement: 'Lettre de motivation', statementNote: 'facultatif · 50 à 300 mots', statementPlaceholder: 'Pourquoi ce programme vous intéresse-t-il ? Qu’aimeriez-vous réaliser ?',
      universityRequired: 'Veuillez indiquer votre université', yearRequired: 'Veuillez choisir votre année d’études', trackRequired: 'Veuillez choisir une filière',
      submit: 'Commencer le test de 20 minutes →', submitting: 'Lancement du test…',
      cost: 'Le test est gratuit. Si une place vous est proposée, le programme coûte 4 500 USD au total pour 3 mois.',
    },
    register: {
      badge: 'Étape 1 sur 3 · Compte gratuit', badgeInvited: 'Étape 1 sur 3 · Élève invité',
      title: ['Créez votre', 'compte.'], titleInvited: ['Terminez votre', 'inscription.'],
      invitedText: 'Votre parent vous a invité. Choisissez un mot de passe pour activer votre compte et passer au test.', haveAccount: 'Vous avez déjà un compte ?',
      window: 'eduentry — créer un compte', windowInvited: 'eduentry — activer le compte',
      email: 'Adresse e-mail', setPassword: 'Choisissez un mot de passe',
      parentEmail: 'E-mail du parent ou tuteur', parentEmailNote: 'S’il a un compte Eduentry avec cette adresse, votre parent pourra voir vos résultats.',
      under16: 'Je confirme qu’un parent ou tuteur m’autorise à utiliser ce service.', under16Required: 'Veuillez confirmer l’autorisation parentale pour continuer.',
      submit: 'Créer un compte et continuer', submitInvited: 'Activer le compte et continuer', submitting: 'Création du compte…', submittingInvited: 'Activation…',
      footer: 'Étape 1 sur 3 — la candidature, puis le test',
    },
    school: {
      badge: 'Étape 2 sur 3 · Votre profil', title: ['Votre', 'candidature.'],
      subtitle: 'Présentez-vous et classez vos filières préférées. Le test commence juste après.', window: 'eduentry — candidature de stage',
      school: 'Nom de l’établissement', schoolPlaceholder: 'Votre collège ou lycée', year: 'Classe', yearPlaceholder: 'Choisissez votre classe',
      years: ['4e (13–14 ans)', '3e (14–15 ans)', 'Seconde (15–16 ans)', 'Première (16–17 ans)', 'Terminale (17–18 ans)'],
      tracks: 'Filières préférées', tracksNote: '3 au maximum, par ordre de préférence',
      trackNames: { tech: 'Technologie', business: 'Entreprise', data_analytics: 'Analyse de données', digital_marketing: 'Marketing digital' }, ranks: ['1re', '2e', '3e'],
      statement: 'Lettre de motivation', statementNote: 'facultatif, 50 à 300 mots', statementPlaceholder: 'Expliquez pourquoi vous souhaitez faire un stage et ce que vous espérez apprendre…',
      words: 'Mots : {n} — entre 50 et 300', wordsError: 'La lettre doit compter de 50 à 300 mots. Actuellement : {n}.',
      cv: 'CV', cvNote: 'facultatif — PDF ou DOCX, 5 Mo max', cvButton: 'Cliquez pour envoyer votre CV', cvType: 'Seuls les fichiers PDF et DOCX sont acceptés.',
      trackRequired: 'Veuillez choisir au moins une filière.',
      submit: 'Envoyer la candidature et commencer le test', submitting: 'Envoi…', footer: 'Étape 2 sur 3 — le test commence juste après l’envoi',
    },
  },
  ar: {
    common: {
      fullName: 'الاسم الكامل', fullNamePlaceholder: 'اسمك الكامل', password: 'كلمة المرور', passwordPlaceholder: '8 أحرف على الأقل',
      dob: 'تاريخ الميلاد', dobInvalid: 'يرجى إدخال تاريخ ميلاد صحيح.', tooYoung: 'يجب ألا يقل عمرك عن 14 عاماً للتقديم.', optional: 'اختياري',
      signIn: 'تسجيل الدخول', wait: 'يرجى الانتظار…',
      fileTooBig: 'يجب أن يكون حجم السيرة الذاتية أقل من 5 ميغابايت.', cvFailed: 'تعذر رفع السيرة الذاتية. يرجى المحاولة مرة أخرى.', uploading: 'جارٍ رفع السيرة الذاتية…',
      failed: 'حدث خطأ ما. يرجى المحاولة مرة أخرى.', emailTaken: 'يوجد حساب بهذا البريد الإلكتروني. يرجى تسجيل الدخول.',
      wrongLogin: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.', weakPassword: 'يرجى اختيار كلمة مرور أقوى.', tooMany: 'محاولات كثيرة جداً. يرجى الانتظار بضع دقائق ثم المحاولة مرة أخرى.',
    },
    guardian: {
      title: 'أحد الوالدين أو ولي الأمر',
      intro: 'عمرك أقل من 18 عاماً، لذلك يجب أن يوافق أحد والديك أو ولي أمرك. سنرسل إليه رابطاً للتأكيد عبر البريد الإلكتروني. يمكنك إجراء الاختبار الآن.',
      name: 'اسم ولي الأمر', namePlaceholder: 'الاسم الكامل', email: 'البريد الإلكتروني لولي الأمر', emailPlaceholder: 'parent@example.com',
      confirm: 'يعلم ولي أمري أنني أقدم هذا الطلب، ويمكنني مشاركة اسمه وبريده الإلكتروني معكم.',
      nameRequired: 'يرجى كتابة اسم ولي أمرك.', emailRequired: 'يرجى كتابة بريد إلكتروني صحيح لولي أمرك.',
      emailOwn: 'يرجى كتابة البريد الإلكتروني لولي أمرك، وليس بريدك.', confirmRequired: 'يرجى تأكيد أن ولي أمرك على علم بهذا الطلب.',
    },
    fellowship: {
      metaTitle: 'التقديم على البرنامج المهني العالمي — Eduentry.ai',
      metaDescription: 'طلب التقديم لطلاب الجامعات. ابدأ باختبار مجاني مدته 20 دقيقة. البرنامج برسوم: 4,500 دولار أمريكي إجمالاً لمدة 3 أشهر.',
      back: 'العودة إلى البرنامج', steps: ['الحساب', 'الطلب'],
      accountTitle: 'أنشئ حسابك',
      accountText: ['ابدأ طلبك. الاختبار مجاني. البرنامج برسوم: 4,500 دولار أمريكي إجمالاً لمدة 3 أشهر. هذه الاستمارة لطلاب الجامعات. هل أنت طالب في المدرسة؟ ', 'أجرِ الاختبار المخصص لطلاب المدارس', '.'],
      newAccount: 'حساب جديد', email: 'البريد الإلكتروني الجامعي', continueNew: 'إنشاء الحساب والمتابعة', continueSignIn: 'تسجيل الدخول والمتابعة',
      title: 'طلبك', subtitle: 'يستغرق إكماله دقيقتين.',
      university: 'اسم الجامعة', universityPlaceholder: 'مثال: جامعة القاهرة',
      year: 'السنة الدراسية', years: ['السنة الأولى', 'السنة الثانية', 'سنة التدريب / سنة متوسطة', 'السنة الأخيرة'],
      track: 'المسار المهني', tracks: { tech: 'الذكاء الاصطناعي وهندسة البرمجيات', data_analytics: 'تحليل البيانات وهندستها', digital_marketing: 'النمو والتسويق الرقمي', business: 'تطوير الأعمال والبحث التقني' },
      cv: 'السيرة الذاتية', cvNote: 'اختياري · PDF · 5 ميغابايت كحد أقصى', cvButton: 'انقر لإرفاق سيرتك الذاتية (PDF)', removeCv: 'إزالة السيرة الذاتية', pdfOnly: 'تُقبل ملفات PDF فقط.',
      statement: 'خطاب التقديم', statementNote: 'اختياري · من 50 إلى 300 كلمة', statementPlaceholder: 'لماذا يهمك هذا البرنامج؟ وما الذي تأمل أن تنجزه؟',
      universityRequired: 'يرجى كتابة اسم الجامعة', yearRequired: 'يرجى اختيار السنة الدراسية', trackRequired: 'يرجى اختيار مسار مهني',
      submit: 'ابدأ الاختبار (20 دقيقة) ←', submitting: 'جارٍ بدء الاختبار…',
      cost: 'الاختبار مجاني. إذا عُرض عليك مكان، فتكلفة البرنامج 4,500 دولار أمريكي إجمالاً لمدة 3 أشهر.',
    },
    register: {
      badge: 'الخطوة 1 من 3 · حساب مجاني', badgeInvited: 'الخطوة 1 من 3 · طالب مدعو',
      title: ['أنشئ', 'حسابك.'], titleInvited: ['أكمل', 'تسجيلك.'],
      invitedText: 'لقد دعاك ولي أمرك. اختر كلمة مرور لتفعيل حسابك والانتقال إلى الاختبار.', haveAccount: 'هل لديك حساب بالفعل؟',
      window: 'eduentry — إنشاء حساب', windowInvited: 'eduentry — تفعيل الحساب',
      email: 'البريد الإلكتروني', setPassword: 'اختر كلمة مرور',
      parentEmail: 'البريد الإلكتروني لولي الأمر', parentEmailNote: 'إذا كان لدى ولي أمرك حساب في Eduentry بهذا البريد، فسيتمكن من رؤية نتائجك.',
      under16: 'أؤكد أن أحد والديّ أو ولي أمري وافق على استخدامي لهذه الخدمة.', under16Required: 'يرجى تأكيد موافقة ولي الأمر للمتابعة.',
      submit: 'إنشاء الحساب والمتابعة', submitInvited: 'تفعيل الحساب والمتابعة', submitting: 'جارٍ إنشاء الحساب…', submittingInvited: 'جارٍ التفعيل…',
      footer: 'الخطوة 1 من 3 — قدّم الطلب ثم أجرِ الاختبار',
    },
    school: {
      badge: 'الخطوة 2 من 3 · ملفك', title: ['طلب', 'التقديم.'],
      subtitle: 'أخبرنا عن نفسك ورتّب المسارات التي تفضلها. يبدأ الاختبار بعد ذلك مباشرة.', window: 'eduentry — طلب التدريب المهني',
      school: 'اسم المدرسة', schoolPlaceholder: 'مدرستك', year: 'الصف', yearPlaceholder: 'اختر صفك',
      years: ['الصف الثامن (13–14 عاماً)', 'الصف التاسع (14–15 عاماً)', 'الصف العاشر (15–16 عاماً)', 'الصف الحادي عشر (16–17 عاماً)', 'الصف الثاني عشر (17–18 عاماً)'],
      tracks: 'المسارات المفضلة', tracksNote: 'حتى 3 مسارات بالترتيب',
      trackNames: { tech: 'التقنية', business: 'الأعمال', data_analytics: 'تحليل البيانات', digital_marketing: 'التسويق الرقمي' }, ranks: ['1', '2', '3'],
      statement: 'خطاب التقديم', statementNote: 'اختياري، من 50 إلى 300 كلمة', statementPlaceholder: 'أخبرنا لماذا ترغب في التدريب المهني وماذا تأمل أن تتعلم…',
      words: 'عدد الكلمات: {n} — المطلوب من 50 إلى 300', wordsError: 'يجب أن يكون خطاب التقديم من 50 إلى 300 كلمة. العدد الحالي: {n}.',
      cv: 'السيرة الذاتية', cvNote: 'اختياري — PDF أو DOCX، بحد أقصى 5 ميغابايت', cvButton: 'انقر لرفع سيرتك الذاتية', cvType: 'تُقبل ملفات PDF وDOCX فقط.',
      trackRequired: 'يرجى اختيار مسار واحد على الأقل.',
      submit: 'أرسل الطلب وابدأ الاختبار', submitting: 'جارٍ الإرسال…', footer: 'الخطوة 2 من 3 — يبدأ الاختبار بعد الإرسال مباشرة',
    },
  },
  ru: {
    common: {
      fullName: 'Имя и фамилия', fullNamePlaceholder: 'Ваши имя и фамилия', password: 'Пароль', passwordPlaceholder: 'Не менее 8 символов',
      dob: 'Дата рождения', dobInvalid: 'Укажите правильную дату рождения.', tooYoung: 'Подать заявку можно с 14 лет.', optional: 'необязательно',
      signIn: 'Войти', wait: 'Подождите…',
      fileTooBig: 'Размер резюме должен быть меньше 5 МБ.', cvFailed: 'Не удалось загрузить резюме. Попробуйте ещё раз.', uploading: 'Загружаем резюме…',
      failed: 'Что-то пошло не так. Попробуйте ещё раз.', emailTaken: 'Аккаунт с таким адресом уже есть. Войдите в него.',
      wrongLogin: 'Неверный адрес электронной почты или пароль.', weakPassword: 'Выберите более надёжный пароль.', tooMany: 'Слишком много попыток. Подождите несколько минут и попробуйте снова.',
    },
    guardian: {
      title: 'Родитель или опекун',
      intro: 'Вам нет 18 лет, поэтому нужно согласие родителя или опекуна. Мы отправим ему на почту ссылку для подтверждения. Тест можно пройти уже сейчас.',
      name: 'Имя родителя или опекуна', namePlaceholder: 'Имя и фамилия', email: 'Электронная почта родителя или опекуна', emailPlaceholder: 'parent@example.com',
      confirm: 'Мой родитель или опекун знает об этой заявке, и я могу сообщить вам его имя и адрес почты.',
      nameRequired: 'Укажите имя родителя или опекуна.', emailRequired: 'Укажите правильный адрес почты родителя или опекуна.',
      emailOwn: 'Укажите адрес почты родителя или опекуна, а не свой.', confirmRequired: 'Подтвердите, что родитель или опекун знает об этой заявке.',
    },
    fellowship: {
      metaTitle: 'Заявка на Международную карьерную программу — Eduentry.ai',
      metaDescription: 'Заявка для студентов вузов. Начните с бесплатного теста на 20 минут. Программа платная: 4500 долларов США за 3 месяца.',
      back: 'Назад к программе', steps: ['Аккаунт', 'Заявка'],
      accountTitle: 'Создайте аккаунт',
      accountText: ['Начните заполнять заявку. Тест бесплатный. Программа платная: 4500 долларов США за 3 месяца. Эта анкета — для студентов вузов. Учитесь в школе? ', 'Пройдите тест для школьников', '.'],
      newAccount: 'Новый аккаунт', email: 'Университетская почта', continueNew: 'Создать аккаунт и продолжить', continueSignIn: 'Войти и продолжить',
      title: 'Ваша заявка', subtitle: 'Займёт 2 минуты.',
      university: 'Название вуза', universityPlaceholder: 'например, Казанский федеральный университет',
      year: 'Курс', years: ['1 курс', '2 курс', 'Год практики / промежуточный курс', 'Последний курс'],
      track: 'Направление', tracks: { tech: 'ИИ и разработка ПО', data_analytics: 'Анализ и инженерия данных', digital_marketing: 'Цифровой рост и маркетинг', business: 'Развитие бизнеса и исследование технологий' },
      cv: 'Резюме', cvNote: 'необязательно · PDF · до 5 МБ', cvButton: 'Нажмите, чтобы прикрепить резюме (PDF)', removeCv: 'Удалить резюме', pdfOnly: 'Принимаются только файлы PDF.',
      statement: 'Мотивационное письмо', statementNote: 'необязательно · 50–300 слов', statementPlaceholder: 'Чем вас привлекает эта программа? Что вы хотели бы создать?',
      universityRequired: 'Укажите название вуза', yearRequired: 'Выберите курс', trackRequired: 'Выберите направление',
      submit: 'Начать тест на 20 минут →', submitting: 'Запускаем тест…',
      cost: 'Тест бесплатный. Если вам предложат место, программа стоит 4500 долларов США за 3 месяца.',
    },
    register: {
      badge: 'Шаг 1 из 3 · Бесплатный аккаунт', badgeInvited: 'Шаг 1 из 3 · По приглашению',
      title: ['Создайте', 'аккаунт.'], titleInvited: ['Завершите', 'регистрацию.'],
      invitedText: 'Вас пригласил родитель. Задайте пароль, чтобы активировать аккаунт и перейти к тесту.', haveAccount: 'Уже есть аккаунт?',
      window: 'eduentry — создать аккаунт', windowInvited: 'eduentry — активировать аккаунт',
      email: 'Электронная почта', setPassword: 'Задайте пароль',
      parentEmail: 'Электронная почта родителя или опекуна', parentEmailNote: 'Если у родителя есть аккаунт Eduentry с этим адресом, он сможет видеть ваши результаты.',
      under16: 'Подтверждаю, что родитель или опекун разрешил мне пользоваться этим сервисом.', under16Required: 'Чтобы продолжить, подтвердите согласие родителя.',
      submit: 'Создать аккаунт и продолжить', submitInvited: 'Активировать аккаунт и продолжить', submitting: 'Создаём аккаунт…', submittingInvited: 'Активируем…',
      footer: 'Шаг 1 из 3 — сначала заявка, затем тест',
    },
    school: {
      badge: 'Шаг 2 из 3 · Ваш профиль', title: ['Ваша', 'заявка.'],
      subtitle: 'Расскажите о себе и расставьте направления по порядку. Тест начнётся сразу после этого.', window: 'eduentry — заявка на стажировку',
      school: 'Название школы', schoolPlaceholder: 'Ваша школа', year: 'Класс', yearPlaceholder: 'Выберите класс',
      years: ['7 класс (13–14 лет)', '8 класс (14–15 лет)', '9 класс (15–16 лет)', '10 класс (16–17 лет)', '11 класс (17–18 лет)'],
      tracks: 'Предпочтительные направления', tracksNote: 'не более 3, по порядку',
      trackNames: { tech: 'Технологии', business: 'Бизнес', data_analytics: 'Анализ данных', digital_marketing: 'Цифровой маркетинг' }, ranks: ['1-е', '2-е', '3-е'],
      statement: 'Мотивационное письмо', statementNote: 'необязательно, 50–300 слов', statementPlaceholder: 'Расскажите, почему вы хотите пройти стажировку и чему надеетесь научиться…',
      words: 'Слов: {n} — нужно 50–300', wordsError: 'В письме должно быть от 50 до 300 слов. Сейчас: {n}.',
      cv: 'Резюме', cvNote: 'необязательно — PDF или DOCX, до 5 МБ', cvButton: 'Нажмите, чтобы загрузить резюме', cvType: 'Принимаются только файлы PDF и DOCX.',
      trackRequired: 'Выберите хотя бы одно направление.',
      submit: 'Отправить заявку и начать тест', submitting: 'Отправляем…', footer: 'Шаг 2 из 3 — тест начнётся сразу после отправки',
    },
  },
  zh: {
    common: {
      fullName: '姓名', fullNamePlaceholder: '您的姓名', password: '密码', passwordPlaceholder: '至少8个字符',
      dob: '出生日期', dobInvalid: '请输入有效的出生日期。', tooYoung: '申请者须年满14岁。', optional: '选填',
      signIn: '登录', wait: '请稍候…',
      fileTooBig: '简历文件须小于5 MB。', cvFailed: '简历上传失败，请重试。', uploading: '正在上传简历…',
      failed: '出了点问题，请重试。', emailTaken: '该邮箱已注册，请直接登录。',
      wrongLogin: '邮箱或密码不正确。', weakPassword: '请设置更安全的密码。', tooMany: '尝试次数过多，请等待几分钟后再试。',
    },
    guardian: {
      title: '父母或监护人',
      intro: '您未满18岁，须征得父母或监护人同意。我们会向其邮箱发送确认链接。您现在就可以开始测评。',
      name: '父母或监护人姓名', namePlaceholder: '其姓名', email: '父母或监护人邮箱', emailPlaceholder: 'parent@example.com',
      confirm: '我的父母或监护人知道我在申请，并且我可以向贵方提供其姓名和邮箱。',
      nameRequired: '请填写父母或监护人的姓名。', emailRequired: '请填写父母或监护人的有效邮箱。',
      emailOwn: '请填写父母或监护人的邮箱，而不是您自己的邮箱。', confirmRequired: '请确认您的父母或监护人知道此次申请。',
    },
    fellowship: {
      metaTitle: '申请全球职业实践项目 — Eduentry.ai',
      metaDescription: '面向大学生的项目申请。先参加20分钟的免费测评。项目需付费：3个月共4,500美元。',
      back: '返回项目页面', steps: ['账户', '申请'],
      accountTitle: '创建账户',
      accountText: ['开始申请项目。测评免费。项目需付费：3个月共4,500美元。本表格适用于大学生。还在上中学？请', '参加中学生测评', '。'],
      newAccount: '新账户', email: '大学邮箱', continueNew: '创建账户并继续', continueSignIn: '登录并继续',
      title: '您的申请', subtitle: '2分钟即可完成。',
      university: '大学名称', universityPlaceholder: '例如：浙江大学',
      year: '年级', years: ['一年级', '二年级', '实习年 / 中间年级', '毕业年级'],
      track: '职业方向', tracks: { tech: '人工智能与软件工程', data_analytics: '数据分析与数据工程', digital_marketing: '数字增长与营销', business: '业务拓展与科技研究' },
      cv: '简历', cvNote: '选填 · PDF · 最大5 MB', cvButton: '点击添加简历（PDF）', removeCv: '移除简历', pdfOnly: '仅接受PDF文件。',
      statement: '个人陈述', statementNote: '选填 · 100–600字', statementPlaceholder: '您为什么对这个项目感兴趣？希望做出什么成果？',
      universityRequired: '请填写大学名称', yearRequired: '请选择年级', trackRequired: '请选择职业方向',
      submit: '开始20分钟测评 →', submitting: '正在开始测评…',
      cost: '测评免费。如获录取，项目费用为3个月共4,500美元。',
    },
    register: {
      badge: '第1步，共3步 · 免费账户', badgeInvited: '第1步，共3步 · 受邀学生',
      title: ['创建您的', '账户。'], titleInvited: ['完成您的', '注册。'],
      invitedText: '您的家长邀请了您。请设置密码以激活账户并进入测评。', haveAccount: '已有账户？',
      window: 'eduentry — 创建账户', windowInvited: 'eduentry — 激活账户',
      email: '邮箱地址', setPassword: '设置密码',
      parentEmail: '父母或监护人邮箱', parentEmailNote: '如果您的家长使用该邮箱注册了Eduentry账户，就可以查看您的结果。',
      under16: '我确认父母或监护人已同意我使用本服务。', under16Required: '请先确认已获得家长同意。',
      submit: '创建账户并继续', submitInvited: '激活账户并继续', submitting: '正在创建账户…', submittingInvited: '正在激活…',
      footer: '第1步，共3步 — 先申请，再参加测评',
    },
    school: {
      badge: '第2步，共3步 · 您的资料', title: ['您的', '申请。'],
      subtitle: '介绍一下自己，并按顺序选择您喜欢的方向。提交后立即开始测评。', window: 'eduentry — 实习申请',
      school: '学校名称', schoolPlaceholder: '您的学校', year: '年级', yearPlaceholder: '请选择年级',
      years: ['初二（13–14岁）', '初三（14–15岁）', '高一（15–16岁）', '高二（16–17岁）', '高三（17–18岁）'],
      tracks: '方向偏好', tracksNote: '最多选择3个，按顺序',
      trackNames: { tech: '科技', business: '商业', data_analytics: '数据分析', digital_marketing: '数字营销' }, ranks: ['第1', '第2', '第3'],
      statement: '个人陈述', statementNote: '选填，100–600字', statementPlaceholder: '请说说您为什么想实习，希望学到什么…',
      words: '字数：{n} — 建议100–600', wordsError: '个人陈述应为100–600字，目前为{n}字。',
      cv: '简历', cvNote: '选填 — PDF或DOCX，最大5 MB', cvButton: '点击上传简历', cvType: '仅接受PDF和DOCX文件。',
      trackRequired: '请至少选择一个方向。',
      submit: '提交申请并开始测评', submitting: '正在提交…', footer: '第2步，共3步 — 提交后立即开始测评',
    },
  },
}

/** Length of a personal statement. Chinese has no spaces between words, so its characters are counted. */
export function statementLength(text: string, locale: AssessmentLocale): { count: number; ok: boolean } {
  const trimmed = text.trim()
  if (!trimmed) return { count: 0, ok: true }
  if (locale === 'zh') {
    const count = trimmed.replace(/\s/g, '').length
    return { count, ok: count >= 100 && count <= 600 }
  }
  const count = trimmed.split(/\s+/).length
  return { count, ok: count >= 50 && count <= 300 }
}

/** Turns a sign-up or sign-in error into a sentence in the reader's language. */
export function authErrorText(t: FormStrings, error: { code?: string; message?: string; status?: number }): string {
  const text = `${error.code ?? ''} ${error.message ?? ''}`.toLowerCase()
  if (/user_already_exists|email_exists|already registered/.test(text)) return t.common.emailTaken
  if (/invalid_credentials|invalid login/.test(text)) return t.common.wrongLogin
  if (/weak_password/.test(text)) return t.common.weakPassword
  if (error.status === 429 || /rate_limit|rate limit/.test(text)) return t.common.tooMany
  return t.common.failed
}
