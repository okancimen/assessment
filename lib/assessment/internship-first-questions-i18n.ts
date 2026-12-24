import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

/** Topic, question, four answers (the first is correct), explanation. */
type Row = [topic: string, question: string, answers: [string, string, string, string], explanation: string]

/** Question 1 in the other languages. The English ones are in internship-first-questions.ts. */
export const FIRST_QUESTIONS_I18N: Record<Exclude<AssessmentLocale, 'en'>, { school: Row[]; university: Row[] }> = {
  tr: {
    school: [
      ['analogies', 'Termometre sıcaklık için neyse, terazi şunun için odur:', ['Ağırlık', 'Mutfak', 'Denge', 'Metal'], 'Termometre sıcaklığı, terazi ağırlığı ölçer. Diğer sözcükler teraziyle ilgilidir ama terazinin ölçtüğü şey değildir.'],
      ['logical_deduction', 'Bir şirketteki bütün stajyerler pazartesi toplantısına katılıyor. Elif bu şirkette stajyer. Hangisi kesinlikle doğrudur?', ['Elif pazartesi toplantısına katılır.', 'Pazartesi toplantısındaki herkes stajyerdir.', 'Pazartesi toplantısını Elif yönetir.', 'Pazartesi günleri yalnızca stajyerler çalışır.'], 'Bütün stajyerler katılıyor ve Elif stajyer; öyleyse Elif de katılır. Verilenler, toplantıya başka kimlerin katıldığını veya toplantıyı kimin yönettiğini söylemez.'],
      ['logical_deduction', 'Can görevi Deniz’den önce bitirdi. Ece ise Deniz’den sonra bitirdi. Görevi ilk bitiren kim?', ['Can', 'Deniz', 'Ece', 'Bilinemez'], 'Can Deniz’den önce, Deniz de Ece’den önce bitirdi. Sıralama Can, Deniz, Ece olur.'],
    ],
    university: [
      ['argument_analysis', 'Bir şirket şöyle diyor: “Web sitemizi yeniledikten sonra satışlar arttı; demek ki artışın nedeni yeni site.” Hangi bilgi bu görüşü en çok zayıflatır?', ['Şirket, sitenin yenilendiği hafta fiyatlarını yarıya indirdi.', 'Sitenin yenilenmesi üç ay sürdü.', 'Bazı müşteriler yeni siteyi beğendiğini söyledi.', 'Şirket gelecek yıl siteyi yine yenilemeyi planlıyor.'], 'Aynı hafta yapılan büyük indirim, artış için başka bir olası neden gösterir. Projenin süresi ve gelecek planları neden hakkında bilgi vermez; olumlu yorumlar ise görüşü destekler.'],
      ['logical_deduction', 'Teslim tarihini kaçıran hiçbir proje ek ödeme almıyor. Çınar projesi ek ödeme aldı. Hangisi kesinlikle doğrudur?', ['Çınar projesi teslim tarihini kaçırmadı.', 'Zamanında biten her proje ek ödeme alır.', 'Yalnızca Çınar projesi ek ödeme aldı.', 'Çınar projesi teslim tarihinden çok önce bitti.'], 'Çınar projesi tarihi kaçırsaydı ek ödeme alamazdı. Kural, zamanında biten her projeye ödeme sözü vermez; diğer projelerden de söz etmez.'],
      ['reading_inference', 'Metin: “2.000 uzaktan çalışanla yapılan bir ankette çoğunluk, evde daha verimli olduğunu söyledi. Ankette iş çıktısı ölçülmedi.” Metin hangi sonucu destekler?', ['Ankete katılanların çoğu evde daha verimli olduğunu düşünüyor.', 'Uzaktan çalışanlar ofiste çalışanlardan daha çok iş üretir.', 'Uzaktan çalışma verimliliği düşürür.', 'Her yerde çalışanların çoğu evden çalışmak ister.'], 'Anket, katılımcıların düşüncesini kaydetti. İş çıktısını ölçmedi ve ofis çalışanlarıyla karşılaştırma yapmadı.'],
    ],
  },
  es: {
    school: [
      ['analogies', 'El termómetro es a la temperatura lo que la báscula es a:', ['El peso', 'La cocina', 'El equilibrio', 'El metal'], 'El termómetro mide la temperatura y la báscula mide el peso. Las demás palabras se relacionan con la báscula, pero no son lo que mide.'],
      ['logical_deduction', 'Todos los estudiantes en prácticas de una empresa asisten a la reunión del lunes. Lucía es estudiante en prácticas en la empresa. ¿Qué afirmación es necesariamente cierta?', ['Lucía asiste a la reunión del lunes.', 'Todos los asistentes a la reunión del lunes están en prácticas.', 'Lucía dirige la reunión del lunes.', 'Los lunes solo trabajan los estudiantes en prácticas.'], 'Todos los estudiantes en prácticas asisten y Lucía es una de ellos, así que asiste. Los datos no dicen quién más asiste ni quién dirige la reunión.'],
      ['logical_deduction', 'Hugo terminó la tarea antes que Leo. Marta terminó después que Leo. ¿Quién terminó primero?', ['Hugo', 'Leo', 'Marta', 'No se puede saber'], 'Hugo terminó antes que Leo, y Leo antes que Marta. El orden es Hugo, Leo, Marta.'],
    ],
    university: [
      ['argument_analysis', 'Una empresa afirma: «Las ventas subieron después de rediseñar la web, así que el rediseño causó el aumento». ¿Qué dato debilita más este argumento?', ['La empresa redujo sus precios a la mitad la misma semana del rediseño.', 'El rediseño tardó tres meses en completarse.', 'Algunos clientes dijeron que les gustaba la nueva web.', 'La empresa prevé otro rediseño el próximo año.'], 'Una gran bajada de precios en la misma semana ofrece otra causa probable del aumento. La duración y los planes futuros no dicen nada sobre la causa, y los comentarios positivos apoyarían el argumento.'],
      ['logical_deduction', 'Ningún proyecto que incumple su plazo recibe una bonificación. El proyecto Olmo recibió una bonificación. ¿Qué afirmación es necesariamente cierta?', ['El proyecto Olmo no incumplió su plazo.', 'Todo proyecto que cumple su plazo recibe una bonificación.', 'Solo el proyecto Olmo recibió una bonificación.', 'El proyecto Olmo terminó mucho antes de su plazo.'], 'Si Olmo hubiera incumplido el plazo, no habría recibido la bonificación. La regla no promete una bonificación a todos los proyectos puntuales ni habla de los demás.'],
      ['reading_inference', 'Texto: «En una encuesta a 2000 teletrabajadores, la mayoría dijo que era más productiva en casa. La encuesta no midió el trabajo realizado». ¿Qué conclusión respalda el texto?', ['La mayoría de los encuestados creía ser más productiva en casa.', 'Los teletrabajadores producen más que quienes trabajan en la oficina.', 'El teletrabajo reduce la productividad.', 'En todas partes, la mayoría de los empleados prefiere trabajar desde casa.'], 'La encuesta recogió lo que creían los trabajadores. No midió su trabajo ni los comparó con quienes van a la oficina.'],
    ],
  },
  fr: {
    school: [
      ['analogies', 'Le thermomètre est à la température ce que la balance est :', ['Au poids', 'À la cuisine', 'À l’équilibre', 'Au métal'], 'Le thermomètre mesure la température et la balance mesure le poids. Les autres mots évoquent la balance, mais ne sont pas ce qu’elle mesure.'],
      ['logical_deduction', 'Tous les stagiaires d’une entreprise assistent à la réunion du lundi. Camille est stagiaire dans cette entreprise. Quelle affirmation est forcément vraie ?', ['Camille assiste à la réunion du lundi.', 'Toutes les personnes présentes à la réunion du lundi sont stagiaires.', 'Camille anime la réunion du lundi.', 'Seuls les stagiaires travaillent le lundi.'], 'Tous les stagiaires assistent à la réunion et Camille est stagiaire, donc Camille y assiste. Rien n’indique qui d’autre est présent ni qui anime la réunion.'],
      ['logical_deduction', 'Hugo a terminé la tâche avant Léo. Manon a terminé après Léo. Qui a terminé en premier ?', ['Hugo', 'Léo', 'Manon', 'On ne peut pas le savoir'], 'Hugo a terminé avant Léo, et Léo avant Manon. L’ordre est donc Hugo, Léo, Manon.'],
    ],
    university: [
      ['argument_analysis', 'Une entreprise affirme : « Les ventes ont augmenté après la refonte de notre site, donc la refonte a causé cette hausse. » Quel fait affaiblit le plus cet argument ?', ['L’entreprise a divisé ses prix par deux la semaine de la refonte.', 'La refonte a duré trois mois.', 'Certains clients ont dit aimer le nouveau site.', 'L’entreprise prévoit une autre refonte l’an prochain.'], 'Une forte baisse des prix au même moment offre une autre cause probable. La durée du projet et les plans futurs ne disent rien de la cause, et les avis positifs iraient dans le sens de l’argument.'],
      ['logical_deduction', 'Aucun projet en retard ne reçoit de prime. Le projet Érable a reçu une prime. Quelle affirmation est forcément vraie ?', ['Le projet Érable n’était pas en retard.', 'Tout projet terminé à temps reçoit une prime.', 'Seul le projet Érable a reçu une prime.', 'Le projet Érable s’est terminé très en avance.'], 'Si le projet Érable avait été en retard, il n’aurait pas reçu de prime. La règle ne promet pas de prime à tous les projets terminés à temps et ne dit rien des autres.'],
      ['reading_inference', 'Texte : « Dans une enquête auprès de 2 000 télétravailleurs, la plupart ont dit être plus productifs chez eux. L’enquête n’a pas mesuré le travail produit. » Quelle conclusion ce texte permet-il ?', ['La plupart des personnes interrogées pensaient être plus productives chez elles.', 'Les télétravailleurs produisent plus que les employés de bureau.', 'Le télétravail réduit la productivité.', 'Partout, la plupart des employés préfèrent travailler chez eux.'], 'L’enquête a relevé l’opinion des participants. Elle n’a pas mesuré leur travail et ne les a pas comparés aux employés de bureau.'],
    ],
  },
  ar: {
    school: [
      ['analogies', 'ميزان الحرارة لدرجة الحرارة مثل الميزان لـ:', ['الوزن', 'المطبخ', 'التوازن', 'المعدن'], 'يقيس ميزان الحرارة درجة الحرارة، ويقيس الميزان الوزن. الكلمات الأخرى ترتبط بالميزان لكنها ليست ما يقيسه.'],
      ['logical_deduction', 'يحضر جميع المتدربين في إحدى الشركات اجتماع يوم الإثنين. ليلى متدربة في هذه الشركة. أي عبارة صحيحة بالتأكيد؟', ['تحضر ليلى اجتماع يوم الإثنين.', 'كل من يحضر اجتماع الإثنين متدرب.', 'تدير ليلى اجتماع يوم الإثنين.', 'لا يعمل يوم الإثنين إلا المتدربون.'], 'يحضر جميع المتدربين الاجتماع، وليلى متدربة، إذن تحضر ليلى. لا تذكر المعلومات من يحضر غيرهم ولا من يدير الاجتماع.'],
      ['logical_deduction', 'أنهى سامي المهمة قبل عمر. وأنهتها مريم بعد عمر. من أنهى المهمة أولاً؟', ['سامي', 'عمر', 'مريم', 'لا يمكن معرفة ذلك'], 'أنهى سامي المهمة قبل عمر، وأنهاها عمر قبل مريم. الترتيب هو سامي ثم عمر ثم مريم.'],
    ],
    university: [
      ['argument_analysis', 'تقول شركة: «ارتفعت المبيعات بعد إعادة تصميم موقعنا، إذن إعادة التصميم هي سبب الارتفاع». أي معلومة تُضعف هذه الحجة أكثر من غيرها؟', ['خفّضت الشركة أسعارها إلى النصف في أسبوع إعادة التصميم نفسه.', 'استغرقت إعادة التصميم ثلاثة أشهر.', 'قال بعض العملاء إن الموقع الجديد أعجبهم.', 'تخطط الشركة لإعادة تصميم أخرى في العام المقبل.'], 'التخفيض الكبير في الأسبوع نفسه سبب محتمل آخر للارتفاع. أما مدة المشروع والخطط المستقبلية فلا تخبرنا بالسبب، والتعليقات الإيجابية تدعم الحجة.'],
      ['logical_deduction', 'لا يحصل أي مشروع يتأخر عن موعده على مكافأة. حصل مشروع الأرز على مكافأة. أي عبارة صحيحة بالتأكيد؟', ['لم يتأخر مشروع الأرز عن موعده.', 'كل مشروع ينتهي في موعده يحصل على مكافأة.', 'مشروع الأرز وحده حصل على مكافأة.', 'انتهى مشروع الأرز قبل موعده بوقت طويل.'], 'لو تأخر مشروع الأرز لما حصل على مكافأة. لا تعد القاعدة بمكافأة لكل مشروع ينتهي في موعده، ولا تذكر المشاريع الأخرى.'],
      ['reading_inference', 'نص: «في استطلاع شمل 2000 شخص يعملون عن بُعد، قال معظمهم إنهم أكثر إنتاجية في المنزل. لم يقِس الاستطلاع حجم العمل المنجز». أي استنتاج يدعمه النص؟', ['اعتقد معظم المشاركين أنهم أكثر إنتاجية في المنزل.', 'ينتج العاملون عن بُعد أكثر من العاملين في المكاتب.', 'يقلل العمل عن بُعد الإنتاجية.', 'يفضل معظم الموظفين في كل مكان العمل من المنزل.'], 'سجّل الاستطلاع ما يعتقده المشاركون. لم يقِس عملهم ولم يقارنهم بالعاملين في المكاتب.'],
    ],
  },
  ru: {
    school: [
      ['analogies', 'Термометр относится к температуре так же, как весы относятся к:', ['Массе', 'Кухне', 'Равновесию', 'Металлу'], 'Термометр измеряет температуру, а весы — массу. Остальные слова связаны с весами, но весы измеряют не это.'],
      ['logical_deduction', 'Все стажёры компании приходят на собрание в понедельник. Анна — стажёр этой компании. Какое утверждение обязательно верно?', ['Анна приходит на собрание в понедельник.', 'Все, кто приходит на это собрание, — стажёры.', 'Анна ведёт собрание в понедельник.', 'По понедельникам работают только стажёры.'], 'Приходят все стажёры, а Анна — стажёр, значит, она тоже приходит. В условии не сказано, кто ещё там бывает и кто ведёт собрание.'],
      ['logical_deduction', 'Саша закончил задание раньше Лёни. Маша закончила позже Лёни. Кто закончил первым?', ['Саша', 'Лёня', 'Маша', 'Определить невозможно'], 'Саша закончил раньше Лёни, а Лёня раньше Маши. Порядок такой: Саша, Лёня, Маша.'],
    ],
    university: [
      ['argument_analysis', 'Компания утверждает: «Продажи выросли после обновления сайта, значит, рост вызван обновлением». Какой факт сильнее всего ослабляет этот вывод?', ['В ту же неделю компания снизила цены вдвое.', 'Обновление сайта заняло три месяца.', 'Некоторым клиентам понравился новый сайт.', 'В следующем году компания планирует новое обновление.'], 'Резкое снижение цен в то же время — другая вероятная причина роста. Срок работ и планы ничего не говорят о причине, а хорошие отзывы скорее подтверждают вывод.'],
      ['logical_deduction', 'Ни один проект, сорвавший срок, не получает премию. Проект «Клён» получил премию. Какое утверждение обязательно верно?', ['Проект «Клён» не сорвал срок.', 'Каждый проект, сданный вовремя, получает премию.', 'Премию получил только проект «Клён».', 'Проект «Клён» сдали намного раньше срока.'], 'Если бы «Клён» сорвал срок, премии бы не было. Правило не обещает премию всем проектам, сданным вовремя, и ничего не говорит о других проектах.'],
      ['reading_inference', 'Текст: «В опросе 2000 удалённых сотрудников большинство сказали, что дома работают продуктивнее. Объём выполненной работы опрос не измерял». Какой вывод подтверждает текст?', ['Большинство опрошенных считали, что дома работают продуктивнее.', 'Удалённые сотрудники делают больше, чем офисные.', 'Удалённая работа снижает продуктивность.', 'Везде большинство сотрудников предпочитает работать из дома.'], 'Опрос показал мнение участников. Он не измерял их работу и не сравнивал их с офисными сотрудниками.'],
    ],
  },
  zh: {
    school: [
      ['analogies', '温度计之于温度，相当于秤之于：', ['重量', '厨房', '平衡', '金属'], '温度计用来测量温度，秤用来测量重量。其他词语与秤有关，但不是秤所测量的内容。'],
      ['logical_deduction', '某公司的所有实习生都参加周一的会议。小雨是这家公司的实习生。下列哪项一定正确？', ['小雨参加周一的会议。', '参加周一会议的人都是实习生。', '周一的会议由小雨主持。', '周一只有实习生上班。'], '所有实习生都参加，而小雨是实习生，所以小雨也参加。题目没有说明还有谁参加，也没有说明由谁主持。'],
      ['logical_deduction', '小明比小亮先完成任务，小红比小亮后完成任务。谁最先完成？', ['小明', '小亮', '小红', '无法判断'], '小明早于小亮，小亮早于小红，所以顺序是小明、小亮、小红。'],
    ],
    university: [
      ['argument_analysis', '某公司称：“网站改版后销售额上升了，所以改版带来了增长。”下列哪项最能削弱这一论证？', ['公司在改版的同一周把价格降低了一半。', '网站改版用了三个月。', '有些顾客表示喜欢新网站。', '公司计划明年再次改版。'], '同一周的大幅降价是增长的另一个可能原因。改版用时和未来计划与原因无关，而顾客的好评会支持该论证。'],
      ['logical_deduction', '凡是逾期的项目都没有奖金。“银杏”项目获得了奖金。下列哪项一定正确？', ['“银杏”项目没有逾期。', '所有按时完成的项目都有奖金。', '只有“银杏”项目获得了奖金。', '“银杏”项目提前很久就完成了。'], '如果“银杏”项目逾期，就不会有奖金。规则没有承诺所有按时完成的项目都有奖金，也没有提到其他项目。'],
      ['reading_inference', '短文：“一项针对2000名远程工作者的调查显示，多数人表示在家工作效率更高。该调查没有测量实际工作量。”短文支持下列哪项结论？', ['多数受访者认为自己在家工作效率更高。', '远程工作者的工作量多于办公室员工。', '远程工作会降低效率。', '各地的多数员工都更愿意在家工作。'], '调查记录的是受访者的看法，既没有测量工作量，也没有与办公室员工比较。'],
    ],
  },
}
