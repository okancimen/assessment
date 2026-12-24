type Locale = 'en' | 'tr' | 'es' | 'fr' | 'ar' | 'ru' | 'zh'

const SOURCE_URL = 'https://www.oecd.org/en/publications/indicators-of-teenage-career-readiness_cec854f8-en.html'

// The OECD finding is a link seen in survey data, not proof of cause, and it is not about Eduentry.
const TEXT: Record<Locale, { finding: string; note: string; link: string }> = {
  en: {
    finding: 'Across long-term studies in eight countries, the OECD found that secondary school students who explore, experience and think about their future working lives tend to have lower unemployment, higher wages and more job satisfaction as adults.',
    note: 'This is a general link between early experience of work and later outcomes. The study did not look at Eduentry.',
    link: 'OECD, Indicators of teenage career readiness (2021)',
  },
  tr: {
    finding: 'OECD, sekiz ülkedeki uzun dönemli araştırmaları inceledi. Lise yıllarında iş dünyasını araştıran, deneyimleyen ve geleceği üzerine düşünen öğrencilerde yetişkinlikte işsizliğin daha düşük, ücretlerin ve iş memnuniyetinin daha yüksek olma eğiliminde olduğunu buldu.',
    note: 'Bu, erken iş deneyimi ile sonraki yıllar arasındaki genel bir ilişkidir. Araştırma Eduentry’yi incelemedi.',
    link: 'OECD, Indicators of teenage career readiness (2021, İngilizce)',
  },
  es: {
    finding: 'A partir de estudios a largo plazo en ocho países, la OCDE observó que los estudiantes de secundaria que exploran, experimentan y piensan en su futuro laboral suelen tener de adultos menos desempleo, salarios más altos y mayor satisfacción en el trabajo.',
    note: 'Es una relación general entre el contacto temprano con el trabajo y los resultados posteriores. El estudio no analizó Eduentry.',
    link: 'OCDE, Indicators of teenage career readiness (2021, en inglés)',
  },
  fr: {
    finding: "À partir d'études de long terme menées dans huit pays, l'OCDE a constaté que les élèves du secondaire qui explorent le monde du travail, en font l'expérience et réfléchissent à leur avenir connaissent en général, à l'âge adulte, moins de chômage, de meilleurs salaires et une plus grande satisfaction au travail.",
    note: "Il s'agit d'un lien général entre expérience précoce et parcours ultérieur. L'étude ne porte pas sur Eduentry.",
    link: 'OCDE, Indicators of teenage career readiness (2021, en anglais)',
  },
  ar: {
    finding: 'استنادًا إلى دراسات طويلة الأمد في ثماني دول، وجدت منظمة التعاون الاقتصادي والتنمية أن طلاب المرحلة الثانوية الذين يستكشفون عالم العمل ويجرّبونه ويفكرون في مستقبلهم المهني يميلون عند البلوغ إلى بطالة أقل وأجور أعلى ورضا وظيفي أكبر.',
    note: 'هذه علاقة عامة بين الخبرة المبكرة والنتائج اللاحقة، ولم تتناول الدراسة منصة Eduentry.',
    link: 'OECD, Indicators of teenage career readiness (2021، بالإنجليزية)',
  },
  ru: {
    finding: 'По данным долгосрочных исследований в восьми странах, ОЭСР установила: старшеклассники, которые знакомятся с миром работы, пробуют себя в нём и думают о своём будущем, во взрослом возрасте в среднем реже остаются без работы, больше зарабатывают и больше довольны карьерой.',
    note: 'Это общая связь между ранним опытом и дальнейшими результатами. Eduentry в исследовании не изучался.',
    link: 'ОЭСР, Indicators of teenage career readiness (2021, на английском)',
  },
  zh: {
    finding: '经合组织（OECD）分析了八个国家的长期追踪数据，发现在中学阶段主动了解、体验并思考未来职业的学生，成年后往往失业率更低、工资更高，对工作也更满意。',
    note: '这是早期职业体验与日后发展之间的总体关联。该研究并未涉及Eduentry。',
    link: 'OECD，Indicators of teenage career readiness（2021年，英文）',
  },
}

export default function OecdEvidence({ locale = 'en' }: { locale?: Locale }) {
  const t = TEXT[locale]
  return (
    <div className="rounded-2xl border border-white/[0.06] p-8 bg-white/[0.01] max-w-3xl">
      <p className="text-lg text-white/70 leading-relaxed mb-4">{t.finding}</p>
      <p className="text-sm text-white/50 leading-relaxed mb-4">{t.note}</p>
      <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="text-sm text-[#A5B4FC] underline underline-offset-2 hover:text-white">
        {t.link}
      </a>
    </div>
  )
}
