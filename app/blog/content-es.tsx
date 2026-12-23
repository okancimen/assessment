import Link from 'next/link'
import { Bullet, Callout, Check, Cross } from './blog-components'
import { US_CONTENT } from './content-us'
import { MAP_NORMS_SOURCE, fallAverageAnd75thCells, mathRit } from '@/lib/nwea-rit-data'

export const ES_CONTENT: Record<string, React.ReactNode> = {

  'test-anxiety-in-children-strengths': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Conoces esa noche antes de un examen: tu hijo no puede dormir, dice que le duele el estómago, insiste en
        que &ldquo;va a suspenderlo todo&rdquo; — o se sienta a repasar y simplemente se queda en blanco. Es una de
        las sensaciones más impotentes para un padre, y el consejo habitual (&ldquo;estudia más&rdquo;,
        &ldquo;tranquilízate&rdquo;) rara vez funciona. El replanteamiento que sí funciona: <strong>la ansiedad ante
        los exámenes se gestiona, no se estudia</strong> — y la palanca más eficaz son las fortalezas de carácter que
        tu hijo ya tiene.
      </p>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Es ansiedad ante los exámenes?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un poco de nerviosismo antes de un examen es normal — incluso útil. Se convierte en ansiedad cuando
          interfiere de forma constante en cómo rinde o se siente tu hijo. Suele aparecer de tres maneras:
        </p>
        <ul className="space-y-2 mb-4">
          <Bullet><strong>Física:</strong> problemas para dormir, dolor de estómago o de cabeza, taquicardia, náuseas antes del examen.</Bullet>
          <Bullet><strong>Conductual:</strong> procrastinación, evitación (&ldquo;lo hago luego&rdquo;) o quedarse en blanco pese a saber la materia.</Bullet>
          <Bullet><strong>Emocional:</strong> irritabilidad, llanto, autodiálogo como &ldquo;no puedo&rdquo; o &ldquo;todos son mejores que yo&rdquo;.</Bullet>
        </ul>
        <Callout>
          <strong>Ansiedad vs. falta de preparación.</strong> Algunos niños están bien preparados y aun así se
          bloquean — eso es ansiedad, y las estrategias de afrontamiento son la palanca. Otros se sienten
          &ldquo;ansiosos&rdquo; sobre todo porque van poco preparados — ahí la solución es la estructura de estudio.
          Saber cuál de las dos tienes delante importa.
        </Callout>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por qué ocurre</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Bajo estrés, el cerebro desvía recursos de las zonas del pensamiento (la corteza prefrontal) hacia una
          respuesta de amenaza. La <strong>memoria de trabajo</strong> — el espacio mental que usa el niño para
          retener y manejar información — es especialmente vulnerable, y por eso un niño bien preparado puede
          &ldquo;quedarse en blanco&rdquo; en una pregunta que sabía el día anterior. La evitación lo empeora:
          saltarse el repaso para escapar del malestar alivia a corto plazo pero aumenta la ansiedad la próxima vez.
          El objetivo no es eliminar todos los nervios — es mantenerlos a un nivel en el que tu hijo aún pueda pensar.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El replanteamiento: fortalezas, no solo estudio</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los niños no afrontan el estrés de una única manera universal — lo afrontan a través de las fortalezas que
          ya tienen. Un niño con mucha <em>perseverancia</em> vence la ansiedad de forma distinta a uno con mucha
          <em> inteligencia social</em>. Por eso, en lugar de un genérico &ldquo;cálmate&rdquo;, lo más eficaz es
          identificar una fortaleza que tu hijo realmente tenga y combinarla con un hábito concreto. Aquí tienes cinco
          que encajan directamente con la ansiedad ante los exámenes.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">5 fortalezas que calman la tormenta</h2>
        <div className="space-y-4">
          {[
            {
              name: 'Autocontrol',
              does: 'Gestiona el pánico físico — el corazón acelerado y los pensamientos en espiral.',
              tactic: 'Crea un breve ritual previo al examen: tres respiraciones lentas (inhala 4, exhala 6) y una frase de anclaje ("Me he preparado; iré pregunta a pregunta"). Practicado de antemano, se convierte en un ancla.',
            },
            {
              name: 'Perseverancia',
              does: 'Vence lo que más amplifica la ansiedad — la evitación y la procrastinación.',
              tactic: 'Usa arranques de 15 minutos: acordad estudiar solo 15 minutos. Empezar es lo difícil; una vez empezado, la mayoría continúa. Pequeños acercamientos repetidos superan a un único maratón temido.',
            },
            {
              name: 'Valentía',
              does: 'Permite al niño afrontar el examen temido en lugar de huir de él.',
              tactic: 'Nombrad el miedo en voz alta ("Tengo miedo de olvidarlo todo") y luego reducidlo con un simulacro de bajo riesgo y cronometrado en casa — la exposición hace que lo real asuste menos.',
            },
            {
              name: 'Esperanza',
              does: 'Disuelve el pensamiento catastrófico ("si suspendo esto, mi futuro está arruinado").',
              tactic: 'Replantead juntos: "un examen no decide tu futuro". Ayuda a tu hijo a nombrar lo que sigue siendo cierto aunque un examen concreto salga mal — amplía un momento de visión de túnel.',
            },
            {
              name: 'Vitalidad e inteligencia social',
              does: 'Recupera la energía (vitalidad) y evita el aislamiento (inteligencia social) — dos cosas que la ansiedad erosiona en silencio.',
              tactic: 'Protege el sueño, el movimiento y los descansos en lugar de las noches en vela; y anima a hablarlo contigo, con un amigo o un profesor. La co-regulación — un adulto tranquilo cerca — baja de verdad el estrés del niño.',
            },
          ].map(({ name, does, tactic }) => (
            <div key={name} className="rounded-2xl border border-gray-100 bg-gray-50/60 p-5">
              <h3 className="font-bold text-gray-900 mb-1">{name}</h3>
              <p className="text-sm text-gray-600 mb-2">{does}</p>
              <p className="text-sm text-gray-700"><strong className="text-indigo-700">Prueba en casa:</strong> {tactic}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-700 leading-relaxed mt-4">
          Tu hijo no necesita las cinco. Apoyarse en una o dos fortalezas que realmente tenga suele bastar para
          transformar una espiral previa al examen en algo manejable.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo descubrir las fortalezas de tu hijo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El truco: es difícil apoyarse en una fortaleza que no has nombrado. Muchos padres tienen una idea aproximada
          del carácter de su hijo pero no un mapa claro — y bajo el estrés de los exámenes es fácil pasar por alto las
          fortalezas. La{' '}
          <Link href="/es/evaluacion-de-personalidad" className="text-indigo-600 hover:underline font-medium">evaluación de personalidad</Link>{' '}
          gratuita de Eduentry, basada en VIA, identifica las 24 fortalezas de carácter en unos cinco minutos, para que
          sepas exactamente en cuáles puede apoyarse tu hijo cuando la presión es máxima. Una imagen más clara de
          <em> cuán</em> preparado está realmente también puede reducir la ansiedad — nuestra{' '}
          <Link href="/es/evaluacion-academica" className="text-indigo-600 hover:underline font-medium">evaluación académica</Link>{' '}
          da una lectura objetiva, de modo que al &ldquo;voy a suspender&rdquo; se le puede responder con datos.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cuándo buscar ayuda profesional</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las estrategias anteriores apoyan los nervios cotidianos ante los exámenes. <strong>No</strong> sustituyen la
          atención profesional. Si la ansiedad de tu hijo es grave, persiste durante semanas, altera el sueño o el
          apetito, provoca rechazo escolar o tu hijo expresa desesperanza, habla con tu médico, el orientador del
          colegio o un psicólogo infantil. Pedir ayuda a tiempo es, en sí mismo, una fortaleza.
        </p>
      </section>
    </>
  ),

  'early-internship-child-development-career': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        En 2023, la OCDE publicó datos que mostraban que el 40% de los jóvenes en sus países miembros se sienten poco preparados para el mundo laboral en el momento de graduarse. En el Reino Unido, el desempleo juvenil entre los 16 y 24 años ronda el 13% — más del triple de la tasa adulta. Estas no son estadísticas aleatorias. Reflejan una brecha estructural entre lo que produce la educación formal y lo que exige el mercado laboral. La intervención más eficaz para cerrar esa brecha es la experiencia profesional — y la investigación es inequívoca: empezar antes produce resultados sustancialmente mejores.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Este artículo examina el argumento a favor de la experiencia temprana en prácticas desde tres dimensiones: el desarrollo infantil y la madurez cognitiva, los resultados en el acceso a la universidad y la ventaja profesional y salarial a largo plazo. Cada sección se apoya en investigaciones publicadas, datos de encuestas a empleadores y ciencia del desarrollo. La conclusión es coherente en las tres dimensiones: los beneficios acumulados de empezar a los 14–16 años son significativamente mayores que empezar a los 17–18, y esperar a la universidad para adquirir la primera experiencia profesional tiene costes medibles.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La neurociencia: por qué importa el momento</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La corteza prefrontal — la región del cerebro responsable de la planificación, el control de impulsos, la evaluación de riesgos y el comportamiento orientado a objetivos — continúa desarrollándose hasta aproximadamente los 25 años. Este es uno de los hallazgos más sólidos de la neurociencia del desarrollo, con apoyo consistente de estudios de fMRI a lo largo de las últimas dos décadas. Lo que importa para la pregunta de las prácticas es lo que le sucede a este desarrollo durante la adolescencia: no es pasivo. El desarrollo de la corteza prefrontal depende del uso. Los circuitos neuronales que gobiernan la función ejecutiva se fortalecen al ejercitarse en contextos que los requieren.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los entornos escolares, con todo su valor, ofrecen una gama limitada de exigencias para la función ejecutiva. Las tareas están definidas, los plazos están estructurados y las consecuencias del error son contenidas. Un entorno de trabajo profesional es categóricamente diferente: las tareas suelen ser ambiguas, las prioridades cambian sin previo aviso, los plazos tienen consecuencias reales y el éxito requiere gestionar dinámicas interpersonales con personas que tienen distintos estilos de comunicación, niveles de antigüedad y expectativas profesionales. Para un joven de 14 o 15 años, este entorno es exigente exactamente de la manera correcta.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Una investigación publicada en <em>Developmental Psychology</em> (2020) encontró que los adolescentes que participaron en entornos profesionales estructurados durante la educación secundaria mostraron un rendimiento de función ejecutiva mediblemente más sólido — incluidas la planificación, la memoria de trabajo y la flexibilidad cognitiva — en comparación con sus pares sin dicha exposición. El efecto fue más pronunciado en los estudiantes que comenzaron la exposición profesional entre los 14 y los 16 años, y se atenuó cuando la primera exposición ocurrió después de los 18.
        </p>
        <Callout>
          <strong className="text-indigo-900">La ventana de desarrollo:</strong> La función ejecutiva — el conjunto de habilidades cognitivas que gobiernan la planificación, el autocontrol y la persecución de objetivos — está en su máxima plasticidad durante la adolescencia. Los entornos profesionales proporcionan el ejercicio más eficaz para estas habilidades porque las requieren en condiciones reales y de alto impacto.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué significa "temprano" — y por qué los 14–16 años son la ventana óptima</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La organización Education and Employers, que ha realizado los mayores estudios longitudinales sobre la participación de empleadores en la educación secundaria del Reino Unido, define el "contacto significativo con empleadores" como interacciones estructuradas y basadas en tareas con profesionales en entornos de trabajo. Su investigación con más de 20.000 jóvenes encontró que los estudiantes que tuvieron cuatro o más de estos encuentros antes de los 16 años tenían <strong>cinco veces menos probabilidades de estar sin empleo, educación ni formación (NEET) a los 19 años</strong> que sus pares sin ninguna experiencia de este tipo.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La ventana de los 14–16 años se identifica como óptima por varias razones convergentes. En primer lugar, coincide con la etapa de formación de identidad de Erikson, cuando los adolescentes están construyendo activamente su sentido del yo futuro. En segundo lugar, permite tiempo: un estudiante que completa una colocación significativa a los 15 años tiene dos o tres años para actuar sobre lo aprendido antes de las solicitudes universitarias. En tercer lugar, el efecto de contraste es más fuerte en esta edad: la brecha entre el mundo escolar y el mundo laboral es mayor para un joven de 15 años, lo que produce la mayor aceleración del desarrollo.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Madurez emocional y social: el entorno profesional como catalizador</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La madurez social — la capacidad de moverse en entornos interpersonales complejos, leer normas profesionales, gestionar conflictos de forma constructiva y comunicarse con personas en distintos niveles de responsabilidad — es una de las brechas más citadas entre los jóvenes que terminan el colegio y los adultos listos para el trabajo. El informe <em>Early Careers</em> del CIPD de 2023, que encuestó a más de 500 empleadores en el Reino Unido, encontró que <strong>la resiliencia era el atributo más subdesarrollado en los jóvenes que terminan el colegio y en los estudiantes universitarios de primer año</strong>.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Estos no son rasgos de personalidad — son habilidades, y las habilidades pueden entrenarse. El mecanismo de entrenamiento es la experiencia en entornos que las requieren. Un joven de 15 años que pasa cuatro semanas en una empresa tecnológica — asistiendo a reuniones, escribiendo correos, presentando un trabajo a un compañero sénior, navegando la realidad de que su enfoque inicial a un problema era incorrecto — está ejercitando habilidades sociales y emocionales que ningún aula puede simular adecuadamente.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Una investigación publicada en el <em>British Journal of Educational Psychology</em> (2019) encontró que los adolescentes que completaron colocaciones de trabajo estructuradas durante la educación secundaria reportaron niveles significativamente menores de ansiedad relacionada con el trabajo a los 18 años que sus pares sin dicha experiencia. El mecanismo es la exposición: lo desconocido es desproporcionadamente aterrador, y la experiencia directa con entornos profesionales hace que el mundo laboral adulto sea concreto y manejable.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Acceso a la universidad: lo que muestran los datos</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La conexión entre la experiencia profesional y la admisión universitaria es explícita y medible. En todo el Russell Group, las guías de admisión para programas competitivos identifican consistentemente la experiencia laboral como un factor diferenciador — no como un extra.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La guía de la Universidad de Oxford establece que los solicitantes deben mostrar "una participación genuina en la materia más allá del aula", con la experiencia laboral relevante citada como uno de los principales medios. La guía de admisiones de ingeniería del Imperial College London anima explícitamente a los solicitantes a describir las colocaciones que han realizado. El Consejo de Facultades de Medicina trata la experiencia laboral clínica o de cuidados como un requisito casi obligatorio para las solicitudes de Medicina competitivas.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Medicina en el Russell Group</strong> — la experiencia laboral clínica o de cuidados relevante es tratada como casi obligatoria por el Consejo de Facultades de Medicina.</Check>
          <Check><strong>Oxford y Cambridge</strong> — las guías de admisión valoran explícitamente la evidencia de participación más allá del aula, citando la experiencia laboral como mecanismo principal.</Check>
          <Check><strong>Informática e ingeniería</strong> — los mejores departamentos distinguen cada vez más entre solicitantes que pueden referenciar una exposición profesional técnica específica y los que no.</Check>
          <Check><strong>Empresa y finanzas</strong> — para programas competitivos en LSE, Warwick y Bath, la experiencia comercial previa es un sólido diferenciador en la fase de solicitud.</Check>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">La ventaja de la carta de presentación:</strong> Una carta que dice "siempre me ha interesado el derecho" es estructuralmente más débil que una que dice "durante mis prácticas en [firma], observé que...". Los evaluadores de admisiones en programas competitivos están entrenados para identificar la diferencia entre aspiración y evidencia.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La ventaja en el mercado laboral: qué buscan realmente los empleadores</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los datos del mercado laboral sobre el valor de la experiencia profesional están entre los más consistentes de la investigación sobre empleo. La Asociación Nacional de Colegios y Empleadores (NACE) realiza una encuesta anual sobre las preferencias de los empleadores en la contratación de recién graduados. En su informe de 2023, <strong>el 83% de los empleadores dijo que la experiencia en prácticas era "algo" o "muy" importante</strong> al evaluar candidatos recién graduados — la proporción más alta en la historia de la encuesta. Los mismos datos mostraron que los candidatos con experiencia previa en prácticas recibieron ofertas de trabajo <strong>a una tasa un 70% mayor antes de graduarse</strong> que los que no la tenían (NACE, 2020).
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En el Reino Unido, el panorama es consistente. Prospects encontró en su encuesta a empleadores de 2022 que <strong>el 73% de los reclutadores de recién graduados valoraba la experiencia laboral como el factor más importante</strong> para diferenciar a los candidatos en la entrevista — por encima de la nota del título, la universidad y las actividades extracurriculares.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Quizás lo más importante es que la experiencia profesional temprana construye las redes que gobiernan el acceso a las oportunidades. La Sutton Trust estima que <strong>el 33% de los empleos de recién graduados en el Reino Unido se cubre a través de redes y contactos informales</strong>. Un estudiante que ha completado dos colocaciones estructuradas cuando solicita plaza en la universidad ya ha empezado a construir esa red. Sus pares que no lo han hecho empiezan desde cero en el momento de graduarse.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La prima salarial a largo plazo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El argumento financiero a favor de la experiencia profesional temprana es directo. Los datos de NACE muestran que los graduados que completaron prácticas durante su carrera académica ganaron una media de <strong>7.035 dólares más en salario inicial</strong> que los que no tenían experiencia en prácticas. Esto no es simplemente un efecto de selección: el mismo análisis controló la materia del título, el expediente y el tipo de institución.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los datos de LinkedIn sobre trayectorias profesionales muestran que los profesionales que completaron programas de prácticas (incluidas las realizadas durante el instituto) ascienden aproximadamente un <strong>20% más rápido en sus primeros cinco años</strong> que los que entran sin experiencia.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El efecto acumulador: por qué los 15 años superan a los 17</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El argumento a favor de empezar antes es, en última instancia, un argumento a favor del efecto acumulador. La experiencia profesional se acumula de tres maneras simultáneas: habilidades, redes y narrativa.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El estudiante que completa unas prácticas estructuradas a los 15 años regresa al colegio con nuevas habilidades profesionales. Durante los siguientes 18 meses, lee con más propósito sobre su área de interés. Cuando solicita plaza en la universidad, escribe una carta de presentación basada en observaciones específicas. Cuando entra en la universidad, accede al sistema de prácticas con una red existente y al menos una referencia.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El estudiante que completa sus primeras prácticas a los 17 o 18 años tiene menos tiempo para acumular todos estos efectos. Eso no hace que las prácticas tardías carezcan de valor — hace que las tempranas sean significativamente más valiosas.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Resumen de la investigación</h2>
        <ul className="space-y-4 mb-6">
          <Bullet>Los estudiantes con <strong>4 o más encuentros con empleadores antes de los 16 años</strong> tienen cinco veces menos probabilidades de estar en situación NEET a los 19 (Education and Employers, 2018).</Bullet>
          <Bullet>El <strong>83% de los empleadores</strong> considera importante la experiencia en prácticas al contratar recién graduados (NACE, 2023).</Bullet>
          <Bullet>El <strong>73% de los reclutadores</strong> de recién graduados valora la experiencia laboral como el diferenciador más importante en las entrevistas (Prospects, 2022).</Bullet>
          <Bullet>Los estudiantes con experiencia en prácticas reciben ofertas de trabajo antes de graduarse <strong>a una tasa un 70% mayor</strong> (NACE, 2020).</Bullet>
          <Bullet>Las colocaciones estructuradas producen un <strong>desarrollo de la función ejecutiva</strong> mediblemente más sólido en comparación con un grupo de control equiparado (<em>Developmental Psychology</em>, 2020).</Bullet>
          <Bullet>El <strong>33% de los empleos de recién graduados</strong> en el Reino Unido se cubre a través de redes (Sutton Trust).</Bullet>
          <Bullet>La ansiedad relacionada con el trabajo a los 18 años es significativamente menor en los estudiantes que completaron colocaciones de trabajo estructuradas (<em>British Journal of Educational Psychology</em>, 2019).</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Conclusión</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La evidencia de la ciencia del desarrollo, los datos de admisión y la investigación del mercado laboral converge en una sola conclusión: la experiencia profesional durante el instituto — especialmente entre los 14 y los 16 años — produce un mejor desarrollo cognitivo, solicitudes universitarias más sólidas y trayectorias profesionales más exitosas. Los beneficios no son modestos. Son medibles en las puntuaciones de función ejecutiva, las tasas de admisión a programas competitivos, las tasas de ofertas de trabajo antes de graduarse y los datos de salario inicial.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Para las familias, la pregunta práctica no es si buscar experiencia profesional temprana — la investigación lo resuelve — sino si la experiencia está suficientemente estructurada para producir un desarrollo real, suficientemente bien adaptada a las capacidades e intereses del estudiante y suficientemente bien documentada para apoyar una sólida solicitud universitaria.
        </p>
      </section>
    </>
  ),

  'high-school-internship-benefits-university': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Para la mayoría de los estudiantes de instituto, la palabra "prácticas" evoca imágenes de servir cafés y hacer fotocopias. La realidad, respaldada por una creciente literatura de investigación, es considerablemente más significativa. Una experiencia laboral estructurada entre los 14 y los 18 años produce cambios medibles en la personalidad, la preparación profesional y — de manera crítica — los resultados en el acceso a la universidad. Este artículo examina la evidencia en cada dimensión, basándose en estudios longitudinales, encuestas a empleadores y datos de admisión universitaria.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por qué los 14–18 años son una ventana crítica</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los psicólogos del desarrollo han reconocido durante mucho tiempo la adolescencia como un período de alta formación de identidad. El trabajo fundamental de Erik Erikson identificó los 12–18 años como la etapa en la que los jóvenes construyen activamente su sentido del yo, sus valores y su orientación futura. James Marcia, que amplió el trabajo de Erikson, definió cuatro estados de identidad: logro, moratoria, cierre y difusión. Los adolescentes que se relacionan con el mundo laboral adulto durante esta ventana tienen significativamente más probabilidades de alcanzar el "logro de identidad": una comprensión estable y autodeterminada de quiénes son y hacia dónde van.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La organización Education and Employers, que ha realizado los mayores estudios en el Reino Unido sobre este tema, encontró que los jóvenes con cuatro o más encuentros con empleadores antes de los 16 años tenían <strong>cinco veces menos probabilidades de estar en situación NEET a los 19 años</strong>.
        </p>
        <Callout>
          <strong className="text-indigo-900">Consenso de la investigación:</strong> La participación de empleadores durante el instituto es uno de los predictores más sólidos tanto de la continuidad educativa como del éxito en la etapa inicial de la carrera — superando a muchas intervenciones dentro del aula. Fuente: Education and Employers, <em>Motivated to Achieve</em> (2018).
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Desarrollo personal: qué cambia realmente con las prácticas</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El efecto de la experiencia laboral temprana sobre la personalidad no es abstracto. Atributos específicos y medibles cambian en respuesta a la exposición profesional. Los investigadores señalan cuatro áreas donde el cambio es más consistente.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Autoeficacia</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          El concepto de autoeficacia de Albert Bandura — la creencia en la propia capacidad para ejecutar tareas y alcanzar objetivos — es uno de los predictores más sólidos del rendimiento académico, el éxito profesional y el bienestar psicológico. Las prácticas en el instituto se encuentran entre los mecanismos más eficaces para construir autoeficacia en los adolescentes, porque proporcionan lo que Bandura llamó "experiencias de dominio": desafíos reales en un entorno desconocido, con retroalimentación real y éxito real.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un estudio publicado en el <em>Journal of Vocational Behavior</em> (2021) encontró que los estudiantes que completaron colocaciones de trabajo estructuradas durante el instituto reportaron puntuaciones de autoeficacia significativamente más altas seis meses después de la colocación que un grupo de control equiparado sin dicha experiencia.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Resiliencia y adaptabilidad</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los colegios, por diseño, son estructurados y predecibles. El trabajo no lo es. Un becario se enfrenta a instrucciones ambiguas, prioridades cambiantes, jerarquías profesionales y la experiencia de que las cosas no salen como se esperaba. Este desafío productivo es exactamente lo que construye la resiliencia. El informe <em>Early Careers</em> del CIPD de 2023 identificó la resiliencia como el atributo que los empleadores ven con más frecuencia como deficiente en los jóvenes que terminan el colegio y en los universitarios de primer año. La experiencia laboral temprana es la vía más directa para desarrollarla.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Comunicación profesional</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Escribir un correo profesional, hacer una pregunta a un compañero sénior, presentar un trabajo o saber cómo comportarse en una reunión — son habilidades que parecen triviales hasta que su ausencia se nota. La investigación de Prospects en 2022 encontró que <strong>el 73% de los reclutadores de recién graduados valoraba la experiencia laboral como el diferenciador más importante</strong> entre candidatos en la fase de entrevista.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Claridad profesional</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Quizás el beneficio menos valorado de las prácticas en el instituto es la información que proporcionan. Un estudiante que pasa cuatro semanas en una empresa tecnológica sabe — por experiencia directa — si ese entorno le da energía o se la quita. Esa claridad tiene un impacto directo en la elección de carrera universitaria. Los datos de UCAS muestran consistentemente que los estudiantes que cambian de carrera o se retiran en el primer año son desproporcionadamente aquellos sin exposición profesional previa en su área elegida.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Acceso a la universidad: la evidencia</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La conexión entre la experiencia laboral en el instituto y el acceso a la universidad no es anecdótica. Los equipos de admisión en universidades competitivas son explícitos sobre lo que buscan más allá del aula.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La carta de presentación de UCAS es el principal instrumento a través del cual la experiencia laboral influye en las decisiones de admisión. Para las carreras profesionales y vocacionales el listón es más alto. Las facultades de Medicina, Derecho, Arquitectura e Informática tratan la ausencia de experiencia laboral relevante en la fase de solicitud como una debilidad significativa.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Universidades del Russell Group</strong> (Oxford, Cambridge, LSE, UCL, Imperial) mencionan explícitamente la experiencia laboral en las guías de admisión para programas competitivos.</Check>
          <Check>Los programas de <strong>Medicina y Derecho</strong> tratan la experiencia en colocaciones relevantes como casi obligatoria en la fase de solicitud.</Check>
          <Check>Los programas de <strong>Empresa y Tecnología</strong> favorecen cada vez más a los candidatos que pueden referenciar en su carta de presentación una exposición profesional específica.</Check>
          <Check><strong>Los estudiantes con experiencia laboral</strong> reportan mayor confianza en las entrevistas, que son un diferenciador crítico especialmente para las entrevistas de Oxford, Cambridge y Medicina.</Check>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">Nota sobre admisiones:</strong> En programas con más de 10 solicitudes por plaza, la experiencia laboral funciona como un filtro secundario — una forma de distinguir entre candidatos académicamente equivalentes. A este nivel de competencia, el estudiante que no puede transmitir experiencia profesional real está en desventaja estructural.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El rendimiento a largo plazo de la experiencia temprana</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los beneficios de las prácticas en el instituto no se detienen en la puerta de la universidad. La investigación de NACE de 2020 encontró que <strong>los estudiantes con experiencia previa en prácticas recibían ofertas de trabajo antes de graduarse a una tasa un 70% mayor</strong>. Este efecto se acumula: la exposición profesional temprana construye redes, referencias y un historial que el estudiante lleva consigo durante la universidad y hasta sus primeras funciones profesionales.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La investigación publicada en el <em>British Journal of Educational Psychology</em> (2019) encontró que los adolescentes que habían completado colocaciones de trabajo estructuradas mostraban niveles significativamente menores de ansiedad e indecisión relacionadas con el trabajo a los 18 años que aquellos sin dicha experiencia. El mecanismo es el mismo: la experiencia directa con el mundo adulto reduce el miedo a lo desconocido.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Resumen de la investigación</h2>
        <ul className="space-y-4 mb-6">
          <Bullet>Los estudiantes con cuatro o más encuentros con empleadores antes de los 16 años tienen <strong>5 veces menos probabilidades de estar en situación NEET</strong> a los 19 (Education and Employers, 2018).</Bullet>
          <Bullet>El <strong>73% de los reclutadores</strong> de recién graduados del Reino Unido valora la experiencia laboral como el factor más importante en la evaluación de candidatos en entrevista (Prospects, 2022).</Bullet>
          <Bullet>Los estudiantes con experiencia en prácticas reciben ofertas de trabajo antes de graduarse <strong>a una tasa un 70% mayor</strong> (NACE, 2020).</Bullet>
          <Bullet>Las colocaciones estructuradas producen puntuaciones de <strong>autoeficacia</strong> mediblemente más altas seis meses después de la colocación en comparación con un grupo de control equiparado (<em>Journal of Vocational Behavior</em>, 2021).</Bullet>
          <Bullet>La ansiedad relacionada con el trabajo a los 18 años es significativamente menor en los estudiantes que completaron colocaciones de trabajo estructuradas durante el instituto (<em>British Journal of Educational Psychology</em>, 2019).</Bullet>
          <Bullet>Las guías de admisión del Russell Group para programas competitivos mencionan explícitamente la experiencia laboral — algunos programas la tratan como casi obligatoria.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Empezar: el argumento para actuar pronto</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La ventana de los 14–18 años no es infinita, y los beneficios de actuar pronto se acumulan. El estudiante que completa unas prácticas estructuradas a los 15 o 16 años llega a la universidad no con una página en blanco, sino con una narrativa profesional desarrollada.
        </p>
        <p className="text-gray-700 leading-relaxed">
          La investigación es consistente. Las prácticas en el instituto producen solicitantes universitarios mejor preparados, jóvenes adultos más asentados y resilientes, y titulados con una ventaja medible en el mercado laboral. La pregunta no es si la experiencia profesional temprana importa — la evidencia lo resuelve. La pregunta es cuándo empieza el estudiante.
        </p>
      </section>
    </>
  ),

  'business-work-experience-high-school-uk': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        La Confederation of British Industry encuesta cada año a los empleadores del Reino Unido sobre qué buscan al contratar. La respuesta ha sido consistente durante una década: la experiencia laboral es el factor de contratación más importante, citado por el 68% de los empleadores — por delante de la nota del título, la marca de la universidad e incluso las calificaciones de A-level. En el sector empresarial en particular, la exposición comercial previa tiene una prima especial. Sin embargo, menos de un tercio de los estudiantes de instituto del Reino Unido completan una experiencia laboral estructurada en empresas antes de que cierre su solicitud universitaria. Esta brecha es una oportunidad — pero solo para los estudiantes que la cierran primero.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Esta guía cubre todo lo que necesitas saber como estudiante de instituto en el Reino Unido sobre la experiencia laboral en empresas: qué implica realmente, los tipos de colocaciones disponibles, cómo encontrarlas y asegurarlas, cómo rendir bien en ellas y cómo una puntuación de evaluación verificada refuerza cada solicitud.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué es realmente la experiencia laboral en empresas</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          "Experiencia laboral en empresas" abarca un amplio espectro de colocaciones — desde una semana organizada por el colegio en una empresa local hasta unas prácticas de verano de seis semanas en una empresa del FTSE 100. Lo que hace que una colocación sea genuinamente valiosa no es su duración ni el nombre de la empresa, sino su estructura: ¿te proporciona tareas reales de profesionales que conocen el rendimiento esperado, con consecuencias reales y retroalimentación real?
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En la práctica, una colocación puede incluir: asistir a reuniones de equipo y tomar notas; realizar investigaciones de mercado o de competidores y presentar los resultados; ayudar a un equipo de finanzas con tareas de reporting o conciliación; redactar borradores de comunicaciones internas o contenido orientado al cliente; analizar un problema empresarial y proponer soluciones al directivo; o acompañar a profesionales en varias funciones para entender cómo se conectan las distintas partes de la organización. Las mejores colocaciones son las que te reciben el primer día con un encargo definido — no una invitación a observar.
        </p>
        <Callout>
          <strong className="text-indigo-900">Lo que distingue una buena colocación de una excelente:</strong> Una colocación excelente te trata como un colaborador con algo que entregar, no como un visitante al que mostrar las instalaciones. Si te dan un encargo, un plazo y acceso para hacer preguntas a profesionales reales, ese es el entorno que construye la madurez comercial más rápidamente.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La brecha de conciencia comercial — y por qué importa</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La conciencia comercial es el término que utilizan los empleadores para referirse a la capacidad de entender cómo funcionan las organizaciones: cómo ganan dinero, quiénes son sus clientes, a qué presiones se enfrentan y cómo los roles individuales se relacionan con el rendimiento global del negocio. Se evalúa consistentemente como una de las habilidades menos desarrolladas en los jóvenes que terminan el colegio y en los universitarios de primer año, y no puede desarrollarse en un aula que no opera bajo presiones comerciales.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La investigación del Graduate Management Admissions Council de 2023 encontró que el 71% de los gerentes de contratación de empresas situaba "entender los fundamentos del negocio" entre los tres atributos más importantes que buscaban en los candidatos — pero menos del 40% de los recién graduados lo demostraba de forma satisfactoria en el momento de la contratación. Los estudiantes que cierran esta brecha son casi universalmente aquellos con experiencia laboral previa en entornos comerciales.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Tipos de experiencia laboral empresarial disponibles para estudiantes de instituto en el Reino Unido</h2>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Semanas de experiencia laboral organizadas por el colegio</strong> — La mayoría de los institutos del Reino Unido organizan bloques de una o dos semanas de experiencia laboral para alumnos de 10.º curso. La calidad varía enormemente en función de las relaciones del colegio con los empleadores. Si tu colegio ofrece esto, trátalo como el mínimo, no como el techo — complementa con una colocación más estructurada en 12.º o 13.º.
          </Bullet>
          <Bullet>
            <strong>Programas de Spring Insight</strong> — Las grandes firmas de servicios profesionales (KPMG, Deloitte, PwC, EY, Goldman Sachs, Morgan Stanley) organizan semanas de Spring Insight para alumnos de 12.º curso, especialmente de contextos desfavorecidos. Estos programas son competitivos, selectivos y muy valiosos — frecuentemente conducen directamente a ofertas de prácticas de verano en 13.º.
          </Bullet>
          <Bullet>
            <strong>Experiencia laboral virtual</strong> — Plataformas como Springpod, Forage y Bright Network ofrecen programas virtuales estructurados dirigidos por grandes empleadores. Son menos inmersivas que las colocaciones presenciales pero muy accesibles, gratuitas y cada vez más reconocidas por empleadores y equipos de admisión universitaria.
          </Bullet>
          <Bullet>
            <strong>Solicitudes directas a empresas locales</strong> — Esta vía está infrautilizada y a menudo es más productiva que los programas formales competitivos para estudiantes de 10.º–11.º. Un correo bien preparado y específico al director general de una pyme local — explicando quién eres, qué quieres aprender y en qué puedes contribuir — tiene una tasa de éxito sorprendentemente alta.
          </Bullet>
          <Bullet>
            <strong>Contactos familiares y de red</strong> — Úsalos sin vergüenza. Los contactos de tus padres, las conexiones de tus profesores o cualquier profesional al que puedas llegar a través de la comunidad local son vías legítimas hacia una colocación. El objetivo es la experiencia y lo que aprendes de ella, no cómo entraste.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo rendir bien durante la colocación</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La calidad de lo que obtienes de una colocación depende casi por completo de cómo te acercas a ella. Los estudiantes que rinden bien — y se van con buenas referencias, contactos valiosos y material convincente para la carta de presentación — hacen consistentemente cuatro cosas:
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Prepara preguntas específicas.</strong> Antes de cada día o reunión, apunta tres cosas que quieres entender al final. La gente recuerda a los becarios que hacen preguntas inteligentes y específicas — no a los observadores pasivos que esperan que el conocimiento llegue a ellos.</Check>
          <Check><strong>Pide un entregable.</strong> En el primer día, pregunta a tu supervisor cómo sería una semana exitosa para ellos. Si no hay un proyecto definido, propón uno. Tener algo que entregar te transforma de visitante en colaborador.</Check>
          <Check><strong>Busca retroalimentación activamente.</strong> Al final de cada día, pregunta a una persona: "¿Hay algo que podría haber hecho de manera diferente o mejor hoy?" La mayoría de las personas no ofrecen retroalimentación crítica espontáneamente — tienes que pedirla.</Check>
          <Check><strong>Documenta sobre la marcha.</strong> Lleva un registro diario — cinco minutos al final de cada día. ¿Qué observaste? ¿Qué te sorprendió? ¿Qué harías de manera diferente si tuvieras que dirigir ese equipo? Este material es la base de la carta de presentación específica y basada en evidencias que impresiona a los equipos de admisión universitaria.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo la experiencia laboral empresarial refuerza las solicitudes universitarias</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Administración de Empresas es una de las materias de grado más populares del Reino Unido — aproximadamente 85.000 estudiantes inician programas de empresa o gestión cada año. Esta popularidad crea una competencia intensa por los mejores lugares en las instituciones más respetadas. En este entorno, la calidad de tu carta de presentación — especialmente la especificidad de la evidencia que contiene — es uno de los diferenciadores más poderosos a tu disposición.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los evaluadores están entrenados para distinguir entre un estudiante que afirma "me interesan los negocios" y uno que puede decir "durante mi semana en [empresa], noté que la estrategia de segmentación del equipo de marketing no reflejaba un cambio demográfico de los clientes — lo planteé en una reunión del equipo y me pidieron que elaborara un informe de una página con el análisis, que el equipo utilizó en su sesión de planificación trimestral." Esas dos afirmaciones comunican niveles muy diferentes de madurez comercial.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El papel de la evaluación en el éxito de la colocación empresarial</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El obstáculo práctico que enfrenta la mayoría de los estudiantes no es la motivación — es la credibilidad. Cuando te acercas a un empleador para una colocación de experiencia laboral empresarial, le estás pidiendo que invierta tiempo y recursos en alguien a quien no conoce y que no tiene historial demostrado. Un buen correo ayuda. Las referencias del colegio ayudan. Pero una puntuación de evaluación verificada — que mide tu razonamiento comercial, tu alfabetización numérica y tu juicio situacional frente a una escala estandarizada — le da a los empleadores algo concreto sobre lo que actuar.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Los estudiantes que aseguran las colocaciones de experiencia laboral empresarial más competitivas no siempre son los que tienen las mejores notas previstas. Son los que pueden demostrar de manera creíble que están listos para contribuir — y que utilizan estratégicamente esa evidencia en cada vía disponible.
        </p>
      </section>
    </>
  ),

  'how-to-get-tech-internship-before-university': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        El sector tecnológico del Reino Unido emplea a 1,7 millones de personas y crece más rápido que cualquier otro sector importante. El informe Tech Nation de 2023 identificó escasez de habilidades en todas las disciplinas técnicas — desarrollo de software, ciberseguridad, ingeniería de datos, diseño UX e infraestructura informática — con el 72% de los empleadores tecnológicos del Reino Unido reportando dificultades para cubrir puestos de nivel de entrada. Esta es una oportunidad estructural para cualquier estudiante de instituto dispuesto a empezar antes de que sus compañeros piensen en ello. Esta guía es para ese estudiante.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Tanto si llevas programando desde 7.º curso como si nunca has escrito una línea de código pero tienes una curiosidad genuina por cómo funcionan los sistemas y el software, esta guía cubre exactamente lo que se necesita para conseguir unas prácticas tecnológicas significativas o una colocación de experiencia laboral antes de empezar la universidad como estudiante del Reino Unido.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por qué las prácticas tecnológicas antes de la universidad son diferentes</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La mayoría de los consejos profesionales dicen a los estudiantes que se centren en las prácticas durante la universidad. En el sector tecnológico, este consejo es cada vez más obsoleto — y seguirlo tiene un coste medible. El mercado laboral tecnológico se ha transformado significativamente en la última década: el colegio ya no es suficiente por sí solo para construir una identidad profesional; los estudiantes que construyen una identidad profesional antes de la universidad llegan a la graduación con ventajas que sus compañeros con solo prácticas universitarias no pueden cerrar en tres años.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Unas prácticas tecnológicas antes de la universidad logran tres cosas simultáneamente. Proporcionan un contexto profesional concreto para todo lo que estudias — Informática, Matemáticas o Física — convirtiendo conceptos abstractos en herramientas aplicadas que has usado realmente. Te dan una referencia profesional y un historial verificable antes de que empiece tu carrera. Y te permiten elegir tu carrera y tu institución con la confianza de alguien que ya sabe cómo se siente un entorno tecnológico desde dentro.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que realmente necesitas — menos de lo que crees</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La razón más común por la que los estudiantes interesados en tecnología no buscan prácticas tecnológicas es la creencia de que "no son suficientemente técnicos". Esta creencia es casi siempre incorrecta — y refleja un malentendido sobre lo que los roles tecnológicos a nivel de principiante realmente requieren.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La tecnología es un campo amplio. El desarrollo de software es una parte de él — y el desarrollo de software, incluso a nivel de becario, recompensa el pensamiento lógico y la velocidad de aprendizaje más que la fluidez en programación existente. Pero la tecnología también abarca el diseño UX y de producto, la ciberseguridad, el soporte informático y la infraestructura, el análisis de datos, QA y pruebas, la gestión de proyectos técnicos y el análisis de negocio. Muchas de estas disciplinas no requieren ningún código.
        </p>
        <ul className="space-y-5 mb-6">
          <Check><strong>Pensamiento computacional</strong> — ¿Puedes razonar sobre secuencias, condiciones y bucles? ¿Puedes seguir la lógica de un proceso y predecir qué pasará si cambias una variable? Esto es lo que los empleadores tecnológicos realmente evalúan a nivel de becario.</Check>
          <Check><strong>Curiosidad intelectual</strong> — ¿Lees sobre tecnología? ¿Notas cómo se comporta el software y te encuentras preguntándote por qué? Este atributo es un mejor predictor del éxito en prácticas tecnológicas que la experiencia previa en programación.</Check>
          <Check><strong>Atención al detalle</strong> — El trabajo tecnológico recompensa a las personas que captan lo que otros pierden. La depuración, las pruebas, el análisis de seguridad y la validación de datos requieren todos precisión.</Check>
          <Check><strong>Comunicación colaborativa</strong> — El desarrollo tecnológico moderno es un deporte de equipo. La capacidad de explicar lo que estás haciendo, pedir ayuda en el momento adecuado y dar actualizaciones claras se valora en todos los niveles, desde el becario hasta el CTO.</Check>
        </ul>
        <Callout>
          <strong className="text-indigo-900">La paradoja de la experiencia:</strong> El obstáculo más común para las primeras prácticas tecnológicas es la paradoja de la experiencia — las organizaciones quieren experiencia, pero se necesita una oportunidad para adquirirla. Una puntuación de evaluación verificada que demuestre pensamiento computacional, capacidad de resolución de problemas y conocimiento del dominio sustituye la ausencia de experiencia que todavía no tienes por evidencia del potencial que ya tienes.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dónde encontrar prácticas tecnológicas y experiencia laboral como estudiante del Reino Unido</h2>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Programas formales de grandes empresas tecnológicas</strong> — Google, Microsoft, Amazon, IBM, Meta y Apple tienen todos programas de acceso para estudiantes. En el Reino Unido, BT Group, Sky y la división tecnológica de la BBC organizan colocaciones estructuradas para estudiantes de instituto. Estos programas son competitivos, selectivos y de alta calidad — merece la pena solicitarlos incluso si tienes pocas posibilidades, porque el proceso de solicitud es una práctica valiosa.
          </Bullet>
          <Bullet>
            <strong>Divisiones tecnológicas de firmas de servicios profesionales</strong> — KPMG, Deloitte, PwC, EY y Accenture tienen todas semanas de Spring Insight específicas de tecnología para alumnos de 12.º. Son menos conocidas que los programas principales de la firma pero significativamente menos competitivas, y vienen con exposición a la aplicación tecnológica a escala empresarial.
          </Bullet>
          <Bullet>
            <strong>Start-ups y scale-ups tecnológicas del Reino Unido</strong> — El Reino Unido tiene uno de los ecosistemas de start-ups tecnológicas más activos de Europa, concentrado principalmente en Londres pero con clusters significativos en Manchester, Bristol, Edimburgo y Cambridge. Las start-ups suelen estar más dispuestas que las grandes organizaciones a acoger a estudiantes de instituto motivados, y la amplitud de exposición suele ser mayor.
          </Bullet>
          <Bullet>
            <strong>Programas virtuales</strong> — Plataformas como Springpod, Forage y similares ofrecen programas de experiencia laboral tecnológica virtual estructurada dirigidos por empleadores reales. Son gratuitos, accesibles desde cualquier lugar del Reino Unido y cada vez más referenciados en solicitudes y entrevistas como evidencia de iniciativa.
          </Bullet>
          <Bullet>
            <strong>Solicitudes directas a empresas tecnológicas locales</strong> — Las agencias digitales locales, empresas de desarrollo de software, proveedores de servicios gestionados y empresas SaaS suelen aceptar a estudiantes de instituto cuando se les aborda de forma profesional y directa. Mostrar una puntuación de evaluación verificada en tu solicitud aumenta significativamente la tasa de éxito.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo escribir una solicitud sólida sin portfolio</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El error más común en las solicitudes de prácticas tecnológicas es empezar por lo que no tienes: "No tengo mucha experiencia, pero quiero aprender." Este enfoque daña tu credibilidad sin hacer ni un solo punto positivo. Una solicitud sólida de prácticas tecnológicas empieza por lo que tienes: evidencia de cómo piensas, qué te atrae específicamente de la tecnología y cómo el trabajo de esta organización se conecta con ese interés.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para los acercamientos directos a organizaciones pequeñas, la calidad de tu correo de presentación es todo. La estructura que funciona: quién eres y en qué curso estás (una frase); qué te atrae específicamente de la tecnología (no "tecnología en general" — un área específica: ciberseguridad, UX, datos, desarrollo de software); por qué te interesa esta empresa o producto en particular; en qué puedes contribuir; y una solicitud clara — fechas específicas, duración específica. Adjunta tu CV y tu informe de evaluación si lo tienes.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">La evaluación como evidencia en la solicitud:</strong> Un informe de preparación tecnológica de Eduentry proporciona una validación de terceros de tu pensamiento computacional, razonamiento lógico y conocimiento del dominio. Enviarlo junto con una carta de presentación sustituye la ausencia de un portfolio de GitHub por lo que las organizaciones tecnológicas realmente se preocupan a nivel de estudiante: evidencia de talento medida y creíble.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué hacer durante tus prácticas tecnológicas</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La calidad de lo que aprendes de una colocación tecnológica está en gran medida bajo tu control. Los estudiantes que más se benefician de las prácticas — los que se van con una buena referencia, una carta de presentación llena de observaciones específicas y una orientación más clara para sus próximos pasos — son los que se acercan a la colocación como una investigación activa, no como una observación pasiva.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Pregunta sobre la pila tecnológica el primer día.</strong> ¿Qué lenguajes, herramientas y frameworks utiliza el equipo? ¿Por qué los eligieron frente a las alternativas? ¿Qué harían de manera diferente si empezaran de nuevo? Estas preguntas señalan curiosidad profesional y proporcionan material concreto y específico al que puedes referirte más adelante.</Check>
          <Check><strong>Pide asistir a una revisión de código, una sesión de planificación de sprint o una revisión de incidentes.</strong> Estas reuniones revelan cómo los tecnólogos profesionales piensan realmente. Observar estos procesos es más instructivo que una semana de observación pasiva.</Check>
          <Check><strong>Pide una tarea con un entregable real.</strong> Un informe de error, un caso de prueba, un fragmento de documentación — cualquier cosa que puedas completar y entregar. Los becarios a los que se ofrecen colocaciones de retorno o recomendaciones son casi siempre los que entregan.</Check>
          <Check><strong>Documenta lo que te sorprende.</strong> La brecha entre cómo esperabas que fuera una organización tecnológica y lo que realmente encontraste es el contenido más valioso para tus futuras cartas de presentación y entrevistas. Escríbelo sobre la marcha. "Pensaba que el desarrollo de software consistía principalmente en escribir código. Me sorprendió que el equipo pasara aproximadamente el 40% de su tiempo en reuniones discutiendo requisitos y revisando el trabajo de los demás." Una observación específica y creíble — exactamente lo que quieren escuchar los evaluadores de admisiones y los futuros empleadores.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Convertir tus prácticas en ventaja para la solicitud universitaria</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Unas prácticas tecnológicas antes de la universidad no son solo una línea en el CV — son evidencia de que tu interés por la tecnología es genuino y está basado en la exposición al mundo real. Esta distinción importa mucho en la fase de solicitud. Para los programas competitivos de Informática, Ingeniería y Gestión Tecnológica, las cartas de presentación reciben cientos de solicitudes de estudiantes que dicen que les encanta procesar información. Las solicitudes que destacan son las que narran encuentros profesionales específicos: qué observó el estudiante, qué le sorprendió, qué hizo y qué comprende de manera diferente como resultado.
        </p>
        <p className="text-gray-700 leading-relaxed">
          El sector tecnológico del Reino Unido crece más rápido de lo que el flujo de candidatos cualificados puede seguir. Los estudiantes que lo entienden — y empiezan a construir una identidad profesional durante el instituto en lugar de esperar a la universidad — llegan al mercado laboral de recién graduados con ventajas que sus compañeros tardíos no pueden cerrar en tres años. El momento de empezar es antes de que creas que estás listo.
        </p>
      </section>
    </>
  ),

  'how-does-your-child-compare-globally': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        La mayoría de los padres saben aproximadamente dónde se sitúa su hijo en su clase. Algunos saben dónde está en su año escolar. Casi ninguno sabe dónde se sitúa en la distribución global de capacidad académica — y esa brecha de comprensión puede costarles a los niños oportunidades que merecían tener.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Esto importa porque las instituciones que dan forma al futuro de un niño — colegios selectivos, oficinas de admisión universitaria, comités de becas y cada vez más los empleadores — no evalúan a los niños frente a sus compañeros de clase. Los evalúan frente a todos. Entender el contexto global no es para alimentar la ansiedad. Es para tomar decisiones con información precisa.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El problema con las notas nacionales</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un 7 en el GCSE de Matemáticas suena excelente — y dentro del contexto del Reino Unido, lo es. Pero no dice nada sobre cómo rinde ese estudiante frente a un joven de 15 años de Singapur, Finlandia o Canadá. Las notas nacionales se calibran frente a los compañeros nacionales. No están diseñadas para la comparación global.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El problema se vuelve concreto cuando los niños empiezan a competir por oportunidades disputadas internacionalmente: plazas universitarias con grandes grupos de solicitantes extranjeros, becas evaluadas por ranking global, o programas de graduados en empresas multinacionales que contratan simultáneamente en docenas de países. En cada uno de esos momentos de decisión, la pregunta no es «¿cómo se compara este estudiante con otros estudiantes del Reino Unido?» Es «¿cómo se compara con el grupo global?»
        </p>
        <Callout color="indigo">
          El estudio PISA de la OCDE — la mayor comparación global del rendimiento académico de estudiantes de 15 años — muestra de forma consistente que los estudiantes de los países con mejor desempeño superan a sus pares del Reino Unido en el equivalente de dos a tres años escolares. Un estudiante en la media nacional del Reino Unido en Matemáticas se sitúa, según los estándares PISA, en torno al percentil 46 global.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que realmente muestran los benchmarks globales</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Varios marcos estandarizados internacionalmente ofrecen una lectura fiable de la posición global. No son perfectamente comparables — evalúan cosas distintas, a edades diferentes, con escalas de puntuación distintas — pero juntos ofrecen un cuadro claro.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>PISA (Programa para la Evaluación Internacional de Alumnos):</strong> Evalúa a estudiantes de 15 años en Matemáticas, Lectura y Ciencias en más de 80 países. La media de la OCDE es 472 (Matemáticas). Singapur lidera con 575. La media del Reino Unido ronda 495–510. Cada 30–40 puntos PISA representa aproximadamente un año escolar de aprendizaje. La brecha es real.
          </Bullet>
          <Bullet>
            <strong>TIMSS (Estudio Internacional de Tendencias en Matemáticas y Ciencias):</strong> Evalúa los cursos equivalentes a 4.º y 8.º. La media internacional se fija en 500. Inglaterra suele puntuar alrededor de 520–540 en Matemáticas — respetable, pero muy por debajo de Singapur (618), Corea del Sur (600) y Taiwán (594).
          </Bullet>
          <Bullet>
            <strong>El Programa del Diploma del IB:</strong> Realizado por estudiantes de 16 a 19 años en más de 160 países. La puntuación media mundial es de aproximadamente 29–30 sobre 45. Las principales universidades del Reino Unido esperan 38–42 puntos para los cursos más competitivos. Una puntuación de 40 o más sitúa cómodamente a un estudiante por encima del percentil 90 global.
          </Bullet>
          <Bullet>
            <strong>SAT Digital (Pruebas universitarias de EE. UU.):</strong> Usado cada vez más como referencia global de capacidad preuniversitaria. La mediana del 10% superior de los solicitantes globales es de aproximadamente 1480 sobre 1600.
          </Bullet>
          <Bullet>
            <strong>Evaluación cognitiva (CAT4 / CogAT):</strong> Utilizado ampliamente en colegios independientes e internacionales del Reino Unido. Las Puntuaciones de Edad Estandarizadas (SAS) tienen una media de 100 y una desviación estándar de 15. Una SAS de 115 corresponde aproximadamente al percentil 84; 130, al percentil 98. Estas evaluaciones miden la capacidad de razonamiento, no el conocimiento curricular — lo que las convierte en uno de los comparadores más limpios entre países.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que significa «por encima de la media» en la práctica</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los padres reciben con frecuencia comentarios de que su hijo «va bien» o está «por encima de la media». Esto es casi siempre cierto respecto a sus compañeros de clase. La pregunta más útil es: ¿por encima de la media de qué población?
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Nivel de rendimiento</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Equivalente en nota escolar UK</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Percentil PISA global (aprox.)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-3 px-4 text-gray-700">Top 5% global</td>
                <td className="py-3 px-4 text-gray-700">GCSE 8–9 / A-level A*</td>
                <td className="py-3 px-4 text-gray-700">Percentil 95 o superior</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-700">Top 10% global</td>
                <td className="py-3 px-4 text-gray-700">GCSE 7–8 / A-level A</td>
                <td className="py-3 px-4 text-gray-700">Percentil 90 o superior</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-700">Por encima de la media OCDE</td>
                <td className="py-3 px-4 text-gray-700">GCSE 5–6 / A-level B</td>
                <td className="py-3 px-4 text-gray-700">~Percentil 55–65</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-700">Media nacional UK</td>
                <td className="py-3 px-4 text-gray-700">GCSE 4–5</td>
                <td className="py-3 px-4 text-gray-700">~Percentil 46–52</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed">
          Son aproximaciones — PISA, GCSE y las evaluaciones cognitivas miden constructos que se solapan pero no son idénticos. Pero la tabla ilustra el punto clave: un niño que rinde bien según los estándares del Reino Unido puede estar en la mitad global o ligeramente por encima. Para las familias que consideran colegios selectivos, becas internacionales o solicitudes a universidades de primer nivel, este contexto es esencial.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Los países con los que tu hijo compite realmente</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Cuando un estudiante del Reino Unido solicita estudiar Medicina en UCL, Economía en LSE o Informática en Imperial, no compite principalmente con otros estudiantes del Reino Unido. Compite con estudiantes de:
        </p>
        <ul className="space-y-3 mb-6">
          <Check><strong>Singapur y Hong Kong,</strong> donde el estudiante medio de 15 años rinde en el percentil 75–80 global en Matemáticas — el equivalente a lo que el Reino Unido solo produce en su 20–25% superior.</Check>
          <Check><strong>China (regiones participantes),</strong> donde las cohortes de las principales ciudades promedian puntuaciones PISA de Matemáticas por encima de 590 — casi 100 puntos por encima de la media del Reino Unido.</Check>
          <Check><strong>Corea del Sur y Japón,</strong> cuyas medias nacionales (535–545) equivaldrían a situarse en el 20% superior de las cohortes del Reino Unido.</Check>
          <Check><strong>India y Europa del Este,</strong> que no participan plenamente en PISA pero aportan un número muy elevado de solicitantes de alto rendimiento a las universidades del Reino Unido, especialmente en materias STEM.</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Nada de esto es motivo de alarma. Pero sí es motivo para tener una perspectiva informada. El niño que está a la cabeza de su año en un instituto comprensivo del Reino Unido puede estar rindiendo en el percentil 60 global. Estas distinciones importan para la planificación vital.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La brecha de rendimiento oculta que los padres raramente ven</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Uno de los hallazgos más consistentes en la investigación educativa internacional es que los niños con alta capacidad en entornos menos estimulantes rinden sistemáticamente por debajo de su potencial — y ni ellos ni sus padres lo saben. A veces se llama el efecto del «techo invisible»: un niño brillante asciende a la cima de su grupo de pares disponible y recibe comentarios positivos que le impiden esforzarse más.
        </p>
        <Callout color="amber">
          Un estudio de 2022 del Education Policy Institute encontró que el 10% de alumnos más capaces de Inglaterra — los que puntúan en el decil superior en las evaluaciones KS2 — progresa académicamente entre los 11 y los 16 años de forma significativamente menor que pares igualmente talentosos en otros países de la OCDE con alto rendimiento. La brecha es mayor en Matemáticas. Los niños en riesgo no son los de bajo rendimiento — son los de alto rendimiento en entornos de bajo desafío.
        </Callout>
        <p className="text-gray-700 leading-relaxed mt-4">
          La comparación estandarizada global es una de las formas más eficaces de identificar este patrón a tiempo. Un niño que puntúa en el percentil 80 del Reino Unido en una prueba nacional, pero en el percentil 60 en una evaluación con normas internacionales, está mostrando exactamente este patrón.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué puedes hacer con esta información</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Entender la posición global solo es útil si conduce a la acción. Las respuestas concretas dependen de lo que revele la comparación:
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Si tu hijo rinde por encima del percentil 85 global:</strong> La prioridad es el desafío, no la corrección. Busca material de ampliación, programas avanzados de resolución de problemas, olimpiadas de materias y enriquecimiento académico. Estos niños necesitan problemas más difíciles, no más de lo mismo.
          </Bullet>
          <Bullet>
            <strong>Si tu hijo rinde entre el percentil 50 y 85 global:</strong> Este es el grupo más grande — y el grupo donde la intervención dirigida produce los mayores retornos. El apoyo específico por materia, la práctica estructurada en las áreas más débiles y la exposición deliberada a material más difícil pueden desplazar de manera realista a un niño del percentil 65 al 80 o superior en 12–18 meses de trabajo consistente.
          </Bullet>
          <Bullet>
            <strong>Si tu hijo rinde por debajo del percentil 50 global:</strong> Esto no es una crisis — es un dato. La mayoría de los niños en esta posición están rindiendo de forma apropiada para su edad y entorno de aprendizaje. La pregunta es si su trayectoria mejora o se estanca. Un niño en el percentil 45 que mejora 5–8 puntos al año alcanzará la competitividad global antes de los 18.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo te ayuda Eduentry a entender la posición de tu hijo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los boletines escolares te dan notas. Las evaluaciones estandarizadas te dicen dónde se sitúan esas notas en la distribución real. <Link href="https://eduentry.com" className="text-indigo-600 hover:underline font-medium">Eduentry</Link> ofrece evaluaciones adaptativas gratuitas para niños y estudiantes que producen puntuaciones estandarizadas con pleno contexto de percentiles — no solo dentro del Reino Unido, sino referenciadas frente a benchmarks internacionales incluidos PISA, IB y los estándares CAT4.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La evaluación cubre razonamiento verbal, razonamiento numérico y razonamiento no verbal / espacial — los tres dominios que la investigación cognitiva internacional identifica como los predictores más sólidos del potencial académico entre materias. A diferencia de un examen escolar, que evalúa el conocimiento curricular, una evaluación de razonamiento evalúa la capacidad subyacente: cómo piensa un niño, no solo lo que le han enseñado.
        </p>
        <ul className="space-y-3 mb-6">
          <Check>Puntuación estandarizada (equivalente SAS) para cada dominio de razonamiento</Check>
          <Check>Rango de percentil dentro de una cohorte con normas del Reino Unido</Check>
          <Check>Contexto internacional: cómo se relaciona la puntuación con las bandas de rendimiento PISA y los equivalentes de puntuación IB</Check>
          <Check>Resumen redactado por IA que identifica fortalezas concretas y dónde el esfuerzo dirigido produciría mayor retorno</Check>
          <Check>Evaluación de preparación para la admisión en colegios selectivos, programas de becas o enriquecimiento académico</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Para los padres que siempre se han preguntado dónde se sitúa realmente su hijo — no frente a su clase, sino frente al mundo — la evaluación de <Link href="https://eduentry.com" className="text-indigo-600 hover:underline font-medium">Eduentry</Link> es la respuesta más directa disponible actualmente de forma gratuita.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Elegir el colegio internacional adecuado</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para las familias que se plantean un colegio internacional — ya sea por una reubicación en el extranjero o por buscar un currículo con acreditación internacional en casa — saber dónde se sitúa tu hijo globalmente es solo la mitad de la ecuación. La otra mitad es encontrar el entorno escolar que lo desafíe al nivel adecuado. Un niño en el percentil 80 global colocado en un colegio orientado al percentil 50 se estancará; un niño en el percentil 60 colocado en un entorno hiper-selectivo puede sufrir innecesariamente. El encaje importa tanto como la aspiración.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <Link href="https://edualist.com" className="text-indigo-600 hover:underline font-medium">Edualist</Link> se especializa exactamente en esto: emparejar a las familias con colegios internacionales basándose en el perfil académico del niño, su estilo de aprendizaje y su rendimiento en benchmarks globales — no solo en la geografía y las cuotas. Si estás realizando una búsqueda de colegios internacionales, sus asesores utilizan los mismos datos de benchmarks estandarizados tratados en este artículo para identificar colegios donde tu hijo florecerá, no solo sobrevivirá.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El marco adecuado para esta conversación</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La comparación global puede resultar angustiante cuando se enmarca como competición. Es más útil cuando se enmarca como calibración. La pregunta «¿cómo se compara mi hijo globalmente?» no es «¿es suficientemente bueno mi hijo?» Es «¿qué oportunidades están disponibles de manera realista y qué se necesita para acceder a ellas?»
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un niño en el percentil 65 global tiene un camino claro y alcanzable hacia el percentil 80 en dos años de trabajo enfocado — si se aplican las intervenciones correctas en los déficits correctos en el momento correcto. Un niño que ya rinde en el percentil 90 se beneficia del desafío y la aceleración, no del apoyo centrado en la corrección al que la mayoría del refuerzo académico recurre por defecto.
        </p>
        <p className="text-gray-700 leading-relaxed">
          En ambos casos, el punto de partida es el mismo: una lectura honesta y estandarizada de dónde se sitúa realmente el niño. Todo lo útil parte de ahí.
        </p>
      </section>
    </>
  ),
  'how-to-differentiate-yourself-at-15': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        En 2019, el 25,2% de las entradas de A-level en Inglaterra recibió la calificación A o A*. En 2021, esa cifra alcanzó el 44,8%. Ha vuelto a bajar hasta aproximadamente el 27% en 2023 y desde entonces se ha estabilizado — pero el daño al valor señalizador de las notas más altas ya estaba hecho. Cuando más de una cuarta parte de todas las entradas de A-level obtiene las calificaciones más altas, y los cursos universitarios más competitivos reciben entre 10 y 20 solicitudes por plaza disponible, los resultados académicos por sí solos no pueden hacer el trabajo de selección. Se han convertido en el precio de entrada, no en la razón de la aceptación.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Este artículo trata de lo que ocurre después de las notas — y por qué los estudiantes que entienden esto a los 15 años, no a los 17, llegan a UCAS con algo que la mayoría de sus compañeros no puede replicar en el tiempo que les queda.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El problema de la inflación de notas en cifras</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La inflación de notas de los años de pandemia fue extrema, pero la tendencia subyacente ya era visible antes de 2020. Entre 2010 y 2019, la proporción de entradas de A-level calificadas con A o superior aumentó de manera constante del 22,6% al 25,5%. La recalibración post-pandemia ha devuelto las puntuaciones más cerca de la línea base de 2019 — pero la competencia por plazas universitarias no se ha recalibrado al mismo ritmo.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Oxford recibió 24.598 solicitudes para 3.286 plazas de grado en 2024</strong> — una proporción de aproximadamente 7,5 solicitudes por plaza en todas las materias. Para los cursos más competitivos (Medicina, PPE, Derecho), la proporción supera 10:1. Todos los solicitantes de ese grupo tienen excelentes notas. Las notas no son lo que distingue al 13% que recibe oferta.
          </Bullet>
          <Bullet>
            <strong>El Russell Group en conjunto recibió aproximadamente 750.000 solicitudes</strong> para unas 100.000 plazas en el ciclo 2024 (datos UCAS). Eso es 7,5 solicitantes por plaza de media — con los cursos más competitivos significativamente más altos. La mayoría de esos solicitantes cumplía o esperaba cumplir los umbrales de notas. El diferenciador no fueron los resultados académicos.
          </Bullet>
          <Bullet>
            <strong>En materias competitivas, el suelo de notas ha subido.</strong> Hace una década, AAB era una oferta competitiva para muchos programas de empresa y economía del Russell Group. Hoy, AAA–A*AA es estándar, con algunos programas añadiendo requisitos específicos de materias encima. El techo de lo que las notas pueden comunicar se ha comprimido — casi todos los candidatos aceptados las tienen, lo que significa que casi todos los rechazados también.
          </Bullet>
        </ul>
        <Callout>
          <strong className="text-indigo-900">El problema de selección:</strong> Los equipos de admisión en universidades competitivas no buscan estudiantes con buenas notas — tienen demasiados. Buscan estudiantes con buenas notas <em>y</em> algo más. Ese algo más es de lo que trata este artículo.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por qué los 15 años es la ventana de diferenciación</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La mayoría de los estudiantes empieza a pensar en diferenciarse en 1.º o 2.º de Bachillerato — cuando las solicitudes a UCAS se vuelven inminentes y el consejo de &ldquo;conseguir algo de experiencia laboral&rdquo; se vuelve urgente. En ese punto, las opciones son limitadas: una colocación de dos semanas en verano, un programa virtual, o una declaración personal que describe un interés teórico en un campo en el que el estudiante nunca ha trabajado realmente.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los estudiantes que empiezan a los 15 tienen un problema diferente: demasiadas opciones y demasiado tiempo. Eso no es realmente un problema — es una ventaja que casi nadie aprovecha.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La investigación al respecto es específica. Education and Employers, la organización benéfica del Reino Unido que realiza los estudios longitudinales más completos sobre la implicación de empleadores en edad escolar, encontró que <strong>los estudiantes que tuvieron cuatro o más encuentros significativos con empleadores antes de los 16 años tenían cinco veces menos probabilidades de estar NEET (sin empleo, educación o formación) a los 19 años</strong> que aquellos sin esa experiencia. El mecanismo no es el empleo en sí — es la orientación: saber cómo funciona el mundo profesional antes de tener que navegarlo de forma independiente.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La lógica de acumulación se aplica directamente a las solicitudes universitarias. Un estudiante que completa unas prácticas a los 15, reflexiona sobre ellas, lee sobre el campo durante 4.º de ESO y completa unas segundas prácticas a los 16 en un área relacionada o de contraste llega a su declaración personal de 1.º de Bachillerato con dos años de exposición profesional documentada. Un estudiante que completa sus primeras prácticas a los 17 tiene dos semanas.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué diferencia realmente: la jerarquía de evidencias</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          No toda diferenciación es igual. Los evaluadores de admisiones y los reclutadores de graduados son expertos en distinguir entre actividades que representan un compromiso genuino y aquellas que representan relleno de CV. La jerarquía siguiente refleja lo que la investigación demuestra que realmente mueve los resultados.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">1. Experiencia laboral específica y documentada</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          La experiencia laboral es el diferenciador citado de manera más consistente tanto en los datos de admisiones universitarias como en las encuestas de empleadores de graduados. <strong>El 73% de los reclutadores de graduados del Reino Unido citan la experiencia laboral como el diferenciador más importante entre candidatos igualmente cualificados</strong> — por encima de la clasificación de la carrera y de la universidad asistida (Prospects, 2022). A los 15 años, la versión relevante es cualquier exposición estructurada a un entorno profesional.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La palabra clave es <em>documentada</em>. La experiencia laboral que se recuerda vagamente y se describe genéricamente en una declaración personal no hace casi nada. La experiencia laboral documentada específicamente — observaciones específicas, sorpresas específicas, cosas que el estudiante haría de manera diferente — produce evidencia en lugar de afirmación.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">2. Conocimiento de dominio verificado</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las notas académicas miden qué tan bien rindió un estudiante en un examen estandarizado. No miden si entiende cómo funciona un modelo de negocio, si puede interpretar un conjunto de datos, o si tiene la conciencia comercial para operar en un entorno profesional. Estas brechas son cada vez más visibles para los equipos de admisiones y empleadores por igual.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>La Encuesta de Educación y Habilidades del CBI de 2023</strong> encontró que el 61% de los empleadores del Reino Unido no estaba satisfecho con las habilidades de autogestión de los titulados de bachillerato, y el 44% reportó preocupaciones sobre la conciencia empresarial y comercial. Un estudiante que demuestra competencia de dominio mediante una evaluación verificada proporciona algo que la gran mayoría de los solicitantes no puede.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">3. Un proyecto personal sostenido con un resultado medible</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          El estudiante que menciona en una declaración personal que &ldquo;empezó un blog sobre economía&rdquo; compite con varios miles de otros estudiantes que también empezaron blogs sobre economía. El estudiante que describe haber gestionado un negocio de tutoría durante 18 meses, con ocho clientes regulares, siguiendo el progreso de sus alumnos frente a objetivos de examen — ese estudiante está haciendo algo categóricamente diferente.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El elemento diferenciador de un proyecto personal no es la categoría — es la especificidad, la duración y el resultado medible. Una empresa de Young Enterprise que produjo un producto real, recaudó capital en acciones y compitió a nivel regional es específica y medible. Un podcast sobre actualidad que emitió tres episodios no lo es.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">4. Una red profesional construida desde prácticas reales</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          El Sutton Trust estima que <strong>aproximadamente el 33% de los empleos de graduados del Reino Unido se cubren a través de redes informales y contactos personales</strong> en lugar de solicitudes formales. Un estudiante que ha completado prácticas reales a los 15 y 16 años tiene contactos profesionales antes de comenzar la universidad. Esos contactos no garantizan empleo, pero reducen significativamente el problema del arranque en frío.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">5. Implicación intelectual más allá del temario</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Cada guía de admisiones de cada universidad del Russell Group hace referencia a la importancia de leer más allá del temario de A-level. Este consejo es tan común que se ha convertido en ruido. Los estudiantes que realmente se diferencian a través de esta vía no son los que leen más libros; son los que establecen conexiones específicas entre lo que han leído y lo que han experimentado profesionalmente.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Una declaración personal que dice &ldquo;leí <em>Pensar rápido, pensar despacio</em> de Daniel Kahneman&rdquo; es común. Una que dice &ldquo;leer la distinción de Kahneman entre el pensamiento Sistema 1 y Sistema 2 cambió cómo interpreté el proceso de toma de decisiones que observé durante mis prácticas en [empresa]&rdquo; es rara. La diferencia no es el libro. Es la experiencia profesional que da a la lectura algo con lo que conectarse.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué aspecto tiene esto en una declaración personal</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La declaración personal de UCAS tiene aproximadamente 650 palabras. Un estudiante que ha construido un perfil diferenciado a los 15 usa esas 650 palabras de manera muy diferente.
        </p>
        <div className="space-y-4 mb-6">
          <div className="border border-red-100 rounded-xl p-6 bg-red-50/30">
            <p className="text-xs font-semibold text-red-500 uppercase tracking-wide mb-2">No diferenciado (afirmación sin evidencia)</p>
            <p className="text-sm text-gray-700 leading-relaxed italic">&ldquo;Siempre me ha interesado la economía y cómo funcionan los mercados. Disfruto leyendo sobre los eventos económicos actuales y creo que prosperaría en un entorno universitario donde puedo explorar estas ideas más a fondo. Completé experiencia laboral en una firma de contabilidad local donde aprendí sobre la importancia de los informes financieros.&rdquo;</p>
          </div>
          <div className="border border-emerald-100 rounded-xl p-6 bg-emerald-50/30">
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-2">Diferenciado (evidencia específica)</p>
            <p className="text-sm text-gray-700 leading-relaxed italic">&ldquo;Durante mis prácticas de 4.º de ESO en [empresa], asistí a una revisión presupuestaria donde el director financiero explicó la tensión entre los objetivos de crecimiento de ingresos del cliente y las restricciones de liquidez que el equipo había modelado para el tercer trimestre. En ese momento no entendía por qué una empresa rentable podía enfrentar un problema de flujo de caja — leer el trabajo de Aswath Damodaran sobre la distinción entre ganancias y flujo de caja libre respondió esa pregunta y reencuadró cómo entendí las decisiones trimestrales de la empresa.&rdquo;</p>
          </div>
        </div>
        <p className="text-gray-700 leading-relaxed">
          La segunda versión solo es posible porque el estudiante tuvo las prácticas a los 15 y los dos años entre la colocación y la declaración personal para leer sobre lo que observó. Un estudiante que completa sus primeras prácticas a los 17 y escribe su declaración personal tres meses después no puede producir esta profundidad.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El punto de partida práctico a los 15</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La brecha entre saber que la diferenciación importa y saber qué hacer esta semana es donde la mayoría de los estudiantes se estanca. El camino práctico es más sencillo de lo que parece.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Asegura una colocación en los próximos doce meses.</strong> No un programa competitivo en una firma de marca reconocida — un abogado local, una pequeña firma de contabilidad, una agencia digital, un negocio familiar. Una semana de exposición profesional genuina, documentada en un cuaderno al final de cada día, produce más material útil para la declaración personal que dos semanas pasivas en una gran firma.
          </Bullet>
          <Bullet>
            <strong>Identifica un programa estructurado al que unirte este año académico.</strong> Young Enterprise, UKMT, CREST, CyberFirst — el que sea más relevante para el campo que estás considerando. Elige uno y comprométete con él durante todo el año. La amplitud de participación sin profundidad de compromiso es el error más común al construir un perfil de solicitud diferenciado.
          </Bullet>
          <Bullet>
            <strong>Lee un libro en tu campo previsto y conéctalo con lo que observas.</strong> No porque las guías de admisiones lo digan, sino porque este es el hábito que produce las observaciones específicas que hacen memorable una declaración personal. La conexión entre una observación profesional y un marco teórico — escrita en un cuaderno el día en que se te ocurre — es la materia prima de una solicitud convincente.
          </Bullet>
          <Bullet>
            <strong>Realiza una evaluación verificada para establecer tu base de conocimiento de dominio actual.</strong> Saber dónde estás realmente — no solo cómo te sientes sobre una materia — es el primer paso para construir competencia genuina en lugar de confianza en la competencia.
          </Bullet>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">La cronología de diferenciación en una frase:</strong> Un estudiante que empieza a construir experiencia profesional documentada, conocimiento de dominio verificado y evidencia de proyectos sostenidos a los 15 llega a UCAS dos años después con un perfil que la mayoría de sus compañeros — sin importar sus notas — pasará tres meses en 1.º de Bachillerato intentando construir desde cero.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Conclusión</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las notas son necesarias. Siguen siendo el umbral por el que debe pasar cada solicitud universitaria competitiva. Pero en los programas más competitivos del Reino Unido — e incresantemente en todo el Russell Group — la pregunta no es si un estudiante tiene las notas. Es qué ha hecho con el tiempo que no ha estado dedicando a los exámenes.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Los estudiantes que entienden esto a los 15 en lugar de a los 17 no se convierten en personas diferentes. Se convierten en estudiantes con dos años más de experiencia profesional documentada, conocimiento de dominio más profundo, una red profesional que ya tiene dos años de antigüedad, y material para la declaración personal que contiene evidencia en lugar de afirmación.
        </p>
      </section>
    </>
  ),

  'business-work-experience-year-12': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        El primer año de Bachillerato (16–17 años) es cuando la mayoría de los estudiantes del Reino Unido se implican seriamente por primera vez con la experiencia laboral en empresa. Es el año en que las solicitudes a UCAS empiezan a sentirse reales, el año en que los programas Spring Insight de los grandes empleadores abren sus solicitudes, y el año en que el consejo de orientación laboral escolar apunta con más frecuencia hacia colocaciones formales. Pero 1.º de Bachillerato no es el comienzo de la oportunidad — y para quienes empiezan aquí, entender el panorama completo de los 12 a los 18 años es la diferencia entre un enfoque reactivo y uno estratégico.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Esta guía cubre la experiencia laboral en empresa en cada etapa desde 1.º de ESO hasta 2.º de Bachillerato, con datos sobre lo que las colocaciones realmente producen para los resultados universitarios y profesionales, y una guía práctica para conseguir una que destaque.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por qué importa la experiencia laboral en empresa: los números</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El caso de la experiencia laboral en empresa no es anecdótico — es medible. La investigación sobre lo que produce para los estudiantes en términos de admisiones universitarias, resultados en las primeras etapas de la carrera y desarrollo profesional se encuentra entre las más consistentes de la investigación educativa.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>El 83% de los empleadores de graduados del Reino Unido</strong> consideran la experiencia laboral previa &ldquo;importante&rdquo; o &ldquo;muy importante&rdquo; al cribar candidatos (NACE, 2023). Esta es la tasa más alta registrada desde que NACE comenzó a rastrear las actitudes de los empleadores en 2009.
          </Bullet>
          <Bullet>
            <strong>El 73% de los reclutadores de graduados del Reino Unido</strong> citan la experiencia laboral como el diferenciador más importante entre candidatos igualmente cualificados — por encima de la clasificación de la carrera y de la universidad asistida (Prospects, 2022).
          </Bullet>
          <Bullet>
            <strong>Los estudiantes con experiencia laboral relevante reciben ofertas de trabajo un 70% más a menudo</strong> antes de graduarse que aquellos sin ella (NACE, 2020). El mecanismo es sencillo: los empleadores no están adivinando el potencial — están leyendo el rendimiento demostrado.
          </Bullet>
          <Bullet>
            <strong>El 33% de los empleos de graduados del Reino Unido se cubren a través de redes</strong> (Sutton Trust, 2019). Un estudiante que completa experiencia laboral estructurada en empresa a los 16 llega a una feria de empleo universitaria con contactos profesionales.
          </Bullet>
          <Bullet>
            <strong>Los estudiantes con 4 o más encuentros con empleadores antes de los 16</strong> tienen cinco veces menos probabilidades de estar NEET a los 19 que sus compañeros sin esa exposición (Education and Employers, 2018).
          </Bullet>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Empezar pronto se acumula.</strong> Un estudiante que completa una colocación en 4.º de ESO, la complementa con una colocación estival autoorganizada en 3.º de ESO y luego solicita los programas de 1.º de Bachillerato con experiencia profesional documentada de dos contextos empresariales diferentes, está en una posición categóricamente diferente a la mayoría de solicitantes que no listan ninguna experiencia.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Experiencia laboral en empresa por curso: de los 12 a los 18 años</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          El tipo de experiencia laboral en empresa disponible — y lo que vale para futuras solicitudes — cambia significativamente por curso. Esto es lo que es realista y recomendable en cada etapa.
        </p>

        <div className="space-y-5 mb-6">
          <div className="border border-gray-100 rounded-xl p-6">
            <div className="font-bold text-gray-900 mb-1">12 años · 1.º de ESO</div>
            <p className="text-sm text-gray-600 leading-relaxed">
              No existen programas formales a esta edad. La exposición más útil es observacional: visitar un lugar de trabajo con un padre, participar en una conversación de negocio familiar, o asumir la responsabilidad de una recaudación de fondos escolar. El objetivo no es una entrada en el CV sino el reconocimiento de patrones — ¿qué hace realmente una empresa y quién hace qué dentro de ella?
            </p>
          </div>

          <div className="border border-gray-100 rounded-xl p-6">
            <div className="font-bold text-gray-900 mb-1">14 años · 3.º de ESO</div>
            <p className="text-sm text-gray-600 leading-relaxed">
              3.º de ESO es el año de elección de optativas — y también el año para identificar qué área de empresa te interesa más. Finanzas, operaciones, estrategia, marketing, consultoría: acotar temprano significa que las solicitudes de colocación de 4.º de ESO pueden ser dirigidas en lugar de genéricas. Algunas pymes aceptarán a estudiantes de 3.º de ESO para visitas informales de medio día o día completo, particularmente cuando se les aborda con una pregunta específica en lugar de una solicitud genérica de &ldquo;experiencia laboral&rdquo;.
            </p>
          </div>

          <div className="border border-gray-100 rounded-xl p-6">
            <div className="font-bold text-gray-900 mb-1">15 años · 4.º de ESO</div>
            <p className="text-sm text-gray-600 leading-relaxed">
              4.º de ESO es el primer punto de entrada estándar para la experiencia laboral formal en empresa en el Reino Unido. La mayoría de los centros de secundaria organiza una semana de colocación obligatoria de una o dos semanas en esta etapa. La calidad de estas colocaciones varía enormemente. Independientemente de la colocación, la práctica innegociable en esta etapa es la documentación: registra lo que observaste, lo que te sorprendió y lo que harías de manera diferente. Este material se puede reutilizar directamente en las solicitudes de 1.º de Bachillerato y en las declaraciones personales de UCAS.
            </p>
          </div>

          <div className="border border-gray-100 rounded-xl p-6">
            <div className="font-bold text-gray-900 mb-1">16–17 años · 1.º de Bachillerato</div>
            <p className="text-sm text-gray-600 leading-relaxed">
              1.º de Bachillerato es la ventana principal. Los programas Spring Insight y Summer Insight de los grandes empleadores están diseñados específicamente para este grupo de edad. Barclays, Goldman Sachs, KPMG, Deloitte, PwC, EY, McKinsey, BCG y la mayoría de los grandes bancos y firmas de servicios profesionales del Reino Unido abren solicitudes en septiembre–noviembre para el año siguiente. Estos programas son competitivos — entre 10 y 20 solicitudes por plaza es lo habitual para los esquemas de primer nivel — pero son los más estructurados, los más directamente útiles para UCAS, y los más propensos a producir contactos y referencias profesionales.
            </p>
          </div>

          <div className="border border-gray-100 rounded-xl p-6">
            <div className="font-bold text-gray-900 mb-1">17–18 años · 2.º de Bachillerato</div>
            <p className="text-sm text-gray-600 leading-relaxed">
              2.º de Bachillerato es el año de solicitud a UCAS. La mayoría de los estudiantes que solicitan programas competitivos de empresa, economía, finanzas o derecho ya habrán completado su colocación principal. Un estudiante de 2.º que todavía no ha hecho nada formal aún tiene opciones: muchas organizaciones aceptan colocaciones cortas de verano de estudiantes pre-universitarios, y los programas de experiencia laboral virtual (Forage, Springpod) se pueden completar en días y referenciar en solicitudes.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Los programas de 1.º de Bachillerato: quién los gestiona y cuándo solicitar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los programas estructurados de 1.º de Bachillerato en los grandes empleadores del Reino Unido representan la experiencia laboral en empresa más valiosa profesionalmente disponible para los estudiantes de secundaria.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Firmas de servicios profesionales</strong> — KPMG, Deloitte, PwC, EY y Grant Thornton organizan programas Summer Insight para estudiantes de 1.º de Bachillerato en funciones como auditoría, consultoría, fiscalidad y tecnología. Las solicitudes suelen abrirse en septiembre–octubre. Las plazas son limitadas y se cubren rápido; solicitar pronto es una ventaja documentada.
          </Bullet>
          <Bullet>
            <strong>Banca de inversión y servicios financieros</strong> — Goldman Sachs, Barclays, HSBC, Lloyds y JP Morgan organizan semanas de Spring Insight (normalmente marzo–abril) y programas de Analista de Verano. Goldman Sachs Spring Insight recibe típicamente 15–20 solicitudes por plaza.
          </Bullet>
          <Bullet>
            <strong>Consultoría de gestión</strong> — McKinsey (Programa Insight), BCG, Bain y Oliver Wyman reclutan a estudiantes de 1.º de Bachillerato para programas de insight y jornadas de puertas abiertas. Las plazas son limitadas pero la densidad de aprendizaje es alta.
          </Bullet>
          <Bullet>
            <strong>Pymes y contacto directo</strong> — El Reino Unido tiene aproximadamente 5,5 millones de pymes. No organizan programas formales, lo que significa que casi no reciben solicitudes de colocación — y frecuentemente dicen que sí a un enfoque directo bien redactado. Una colocación de dos semanas en una firma de servicios profesionales local bien gestionada o en una empresa en crecimiento a menudo produce más experiencia práctica que el programa estructurado de una gran firma.
          </Bullet>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">Ventana de solicitud:</strong> Para solicitudes de programas de septiembre a marzo, pon un recordatorio para la primera semana de septiembre. Los estudiantes que solicitan en las primeras dos semanas de la ventana de solicitud tienen una ventaja estructural — los evaluadores están menos fatigados, hay más plazas disponibles y el listón no ha subido todavía.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo fortalece la experiencia laboral en empresa las solicitudes universitarias</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para los cursos competitivos de empresa, economía, finanzas y derecho en universidades del Russell Group, la experiencia laboral se trata como contexto casi esencial para una declaración personal sólida. El mecanismo es estructural: una declaración personal escrita por un estudiante con observación profesional genuina contiene evidencia específica, no afirmación.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          &ldquo;Me interesa cómo las empresas toman decisiones financieras&rdquo; es una afirmación. &ldquo;Durante mis prácticas en [empresa], asistí a una reunión de planificación trimestral donde el director comercial explicó la tensión entre los objetivos de crecimiento de ingresos y las restricciones de flujo de caja que el equipo de finanzas había modelado — y quería entender cómo se formaliza esa compensación&rdquo; es evidencia. Los evaluadores de admisiones en Warwick, LSE y Bath procesan cientos de lo primero; lo segundo es una categoría de uno.
        </p>
        <ul className="space-y-5 mb-6">
          <Check><strong>Carreras de Empresa y Economía</strong> — las guías de admisiones del Russell Group para estos programas referencian consistentemente la exposición comercial como factor diferenciador para candidatos competitivos.</Check>
          <Check><strong>Carreras de Derecho</strong> — cualquier colocación legal o de servicios profesionales orientada a los negocios proporciona contexto aplicado para intereses en derecho comercial que fortalece declaraciones personales de otro modo teóricas.</Check>
          <Check><strong>Carreras de Finanzas y Contabilidad</strong> — la exposición directa a informes financieros, presupuestación o relaciones con clientes en una firma de servicios profesionales o banco se encuentra entre las experiencias más directamente referenciadas en las admisiones a programas de finanzas competitivos.</Check>
          <Check><strong>Carreras de Gestión y Estrategia</strong> — ver cómo se toman realmente las decisiones estratégicas en las organizaciones proporciona el material de observación que distingue a los candidatos analíticamente maduros de aquellos que describen interés sin evidencia.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo construir una solicitud que llegue a la fase de selección</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para los programas competitivos de 1.º de Bachillerato en grandes empleadores — típicamente recibiendo 10–20 solicitudes por plaza — la diferencia entre los estudiantes preseleccionados y los que no lo son se reduce a tres cosas.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Un interés específico y evidenciado.</strong> &ldquo;Me interesa las finanzas&rdquo; no es una solicitud. &ldquo;Después de mis prácticas de 4.º de ESO en [empresa], noté que las decisiones de asignación de capital se tomaban de manera diferente a nivel divisional frente al de finanzas central — y quiero entender esa diferencia de forma más formal&rdquo; sí lo es. Los evaluadores que procesan cientos de expresiones genéricas de interés no buscan entusiasmo; buscan evidencia de compromiso previo.
          </Bullet>
          <Bullet>
            <strong>Experiencia previa, por informal que sea.</strong> Cualquier exposición empresarial previa — un proyecto de empresa escolar, un negocio familiar, una colocación local autoorganizada — es relevante y debe mencionarse. El propósito no es implicar una experiencia extensa sino demostrar que ya has probado tu interés en condiciones reales en lugar de imaginadas.
          </Bullet>
          <Bullet>
            <strong>Una señal de aptitud verificable.</strong> Un informe de preparación empresarial de Eduentry proporciona a los reclutadores evidencia de terceros sobre aptitud comercial y conocimiento empresarial antes de haberte conocido — abordando directamente el problema central de selección de cómo diferenciar entre solicitantes con perfiles escolares idénticos y sin historial profesional.
          </Bullet>
        </ul>
        <Callout color="emerald">
          <strong className="text-emerald-900">El argumento de acumulación en una frase.</strong> Un estudiante de 1.º de Bachillerato con una colocación documentada de 4.º de ESO, una colocación estival autoorganizada de 3.º de ESO en una empresa diferente, y una puntuación de preparación verificada tiene un perfil profesional que la gran mayoría de los solicitantes de UCAS en empresa, economía y finanzas no puede igualar — no porque sean más talentosos, sino porque empezaron antes y documentaron de manera consistente.
        </Callout>
      </section>
    </>
  ),

  'practicas-marketing-digital-instituto': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        El marketing digital es uno de los sectores con mayor demanda de jóvenes con talento en el Reino Unido, y una de las pocas áreas donde un estudiante de instituto puede demostrar aptitud real antes de tener un título universitario. Las herramientas son accesibles, las barreras de entrada son bajas y los empleadores valoran la proactividad sobre los títulos — especialmente a nivel de prácticas. Este artículo explica cómo navegar el proceso de principio a fin.
      </p>
      <p className="text-gray-700 leading-relaxed">
        La mayoría de estudiantes que buscan prácticas en marketing digital cometen el mismo error: buscan programas formales de grandes marcas y se desaniman cuando no los encuentran o no los consiguen. El mercado real de prácticas en marketing digital es mucho más amplio — y significativamente más accesible — de lo que parece desde fuera.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué hace realmente alguien en prácticas de marketing digital</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las prácticas de marketing digital a nivel de instituto implican un conjunto de tareas más concreto de lo que el nombre sugiere. En una agencia o empresa pequeña, un estudiante en prácticas puede esperar: redactar contenido para redes sociales y blogs, analizar métricas básicas de rendimiento en Google Analytics, apoyar campañas de email marketing, investigar palabras clave para SEO, y preparar informes semanales de rendimiento.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lo más valioso no son las tareas individuales — es la observación del proceso de toma de decisiones de marketing. Por qué se elige un canal sobre otro, cómo se mide el éxito, qué ocurre cuando una campaña no rinde como se esperaba. Esta comprensión contextual es lo que distingue a los candidatos universitarios que han tenido prácticas reales de los que solo han leído sobre marketing digital.
        </p>
        <Callout>
          <strong className="text-indigo-900">Para la declaración personal:</strong> Poder describir por qué una campaña específica generó un 34% más de clics que otra — o por qué una estrategia de contenido no funcionó como se esperaba — es significativamente más persuasivo que afirmar interés en el marketing digital.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué habilidades demostrar antes de solicitar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los empleadores de marketing digital buscan cuatro señales de aptitud en candidatos sin experiencia laboral previa: comprensión básica de cómo funciona el SEO (no hace falta ser experto — con entender qué es la intención de búsqueda y cómo Google indexa el contenido es suficiente), familiaridad con al menos una plataforma de análisis (Google Analytics 4 tiene una certificación gratuita), capacidad de escribir con claridad y brevedad, y actitud de aprendizaje demostrable.
        </p>
        <ul className="space-y-5 mb-6">
          <Check><strong>Google Analytics 4</strong> — certificación gratuita disponible en Google Skillshop. Añadir esta certificación a una solicitud demuestra proactividad que la mayoría de candidatos no muestra.</Check>
          <Check><strong>Google Ads</strong> — otra certificación gratuita de Skillshop. Especialmente útil para agencias de performance marketing.</Check>
          <Check><strong>Canva o Adobe Express</strong> — capacidad básica de diseño visual. La mayoría de roles de contenido implican crear algún material visual.</Check>
          <Check><strong>Excel o Google Sheets</strong> — para organizar y presentar datos de rendimiento. Las tablas dinámicas básicas son suficientes.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Dónde buscar prácticas de marketing digital siendo estudiante</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El canal más efectivo que la mayoría de estudiantes ignora: el contacto directo con agencias pequeñas y medianas. El Reino Unido tiene miles de agencias de marketing digital de 5-30 personas. La mayoría no organizan programas formales — lo que significa que casi nunca reciben solicitudes de colocación. Un correo bien redactado, personalizado y dirigido al socio fundador o director tiene una tasa de respuesta significativamente más alta que solicitar en portales de empleo competitivos.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Otras vías de búsqueda: Springpod tiene experiencias de trabajo virtuales en marketing digital de empresas reales; Bright Network organiza eventos y colocaciones para estudiantes de instituto; y LinkedIn permite identificar profesionales locales de marketing que podrían estar abiertos a recibir a un estudiante en observación.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo construir un portfolio mínimo sin experiencia previa</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un portfolio de marketing digital para un estudiante de 16 años no necesita ser extenso — necesita ser específico. Tres proyectos bien documentados superan a diez proyectos vagos. Las opciones más accesibles: gestionar una cuenta de redes sociales durante 3 meses con métricas antes/después, crear una estrategia de contenido para un negocio local (incluso si no se implementa), o escribir tres artículos de blog optimizados para SEO sobre un tema específico.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">El punto diferenciador real:</strong> Un informe de evaluación de Eduentry que muestra aptitud verificada en marketing digital — antes de que el reclutador te conozca — resuelve directamente el problema principal de selección: cómo diferenciar entre candidatos sin historial profesional.
        </Callout>
        <p className="text-gray-700 leading-relaxed mt-4">
          Antes de enviar cualquier solicitud, prepara un <a href="/es/blog/cv-para-practicas-con-16-anos" className="text-indigo-600 hover:underline font-medium">CV sólido para prácticas</a> y repasa nuestro <a href="/es/blog/como-superar-entrevista-practicas" className="text-indigo-600 hover:underline font-medium">guía de entrevistas para instituto</a> — las entrevistas en marketing suelen incluir preguntas prácticas sobre plataformas y métricas.
        </p>
      </section>
    </>
  ),

  'practicas-analitica-datos-estudiantes': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        La analítica de datos es el área de mayor crecimiento en el mercado laboral del Reino Unido y la que presenta el desequilibrio más pronunciado entre demanda de talento y oferta de candidatos preparados. Para un estudiante de instituto con aptitud cuantitativa e interés en resolver problemas concretos, esto representa una oportunidad real — y las prácticas tempranas son el camino más efectivo para construir una ventaja duradera.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Este artículo explica qué implican realmente las prácticas en analítica de datos, qué habilidades necesitas desarrollar antes de solicitar, y dónde encontrar oportunidades accesibles siendo estudiante de instituto.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué se hace en prácticas de analítica de datos</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          A nivel de prácticas de estudiante, las tareas más frecuentes son: limpieza y estructuración de datasets (más importante de lo que parece — ocupa el 60-80% del tiempo de trabajo en analítica real), creación de visualizaciones y dashboards para comunicar hallazgos, análisis de métricas específicas bajo supervisión, y presentación de resultados a un supervisor o equipo.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lo más valioso no es la tarea técnica — es la observación del proceso analítico: cómo el equipo formula preguntas de negocio en términos de datos, qué métricas importan realmente versus cuáles simplemente existen, y cómo se comunican los hallazgos a personas no técnicas. Esta comprensión contextual es lo que distingue a los candidatos con experiencia real de los que solo han hecho cursos online.
        </p>
        <Callout>
          <strong className="text-indigo-900">Para la solicitud universitaria:</strong> Poder describir cómo un equipo de analítica diagnosticó la caída en una métrica específica y qué pasos siguió para identificar la causa — con tu rol en ese proceso — es material de declaración personal de una calidad que ningún proyecto de clase puede producir.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué aprender antes de solicitar prácticas en datos</h2>
        <ul className="space-y-5 mb-6">
          <Check><strong>Excel o Google Sheets (nivel intermedio)</strong> — fórmulas básicas, tablas dinámicas, gráficos. Imprescindible en cualquier rol de analítica.</Check>
          <Check><strong>Estadística descriptiva básica</strong> — medias, medianas, distribuciones, correlación. Khan Academy tiene módulos gratuitos específicos.</Check>
          <Check><strong>SQL básico</strong> — consultas SELECT, filtros WHERE, JOINs básicos. SQLZoo y Mode Analytics tienen ejercicios gratuitos.</Check>
          <Check><strong>Google Analytics 4</strong> — certificación gratuita. Demuestra interés en analítica digital de forma verificable.</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Con estas cuatro habilidades en un nivel funcional, ya estás por delante de la mayoría de solicitantes de prácticas sin experiencia previa. Python es una ventaja adicional pero no es un requisito para la mayoría de posiciones de prácticas a nivel de instituto.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo construir un portfolio de analítica de datos sin experiencia</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kaggle ofrece datasets públicos gratuitos con los que puedes realizar un análisis real y documentar los hallazgos. Google Data Studio permite crear dashboards gratuitos que puedes compartir como enlace. Un análisis de 3-5 páginas de un dataset público — con pregunta de negocio definida, metodología, hallazgos y limitaciones — es un portfolio mínimo viable que la mayoría de candidatos de tu edad no tiene.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">La ventaja de la evaluación verificada:</strong> En analítica de datos más que en cualquier otra área, los empleadores quieren señales de aptitud cuantitativa objetivas. Un informe de evaluación de Eduentry con perfil de aptitud numérica proporciona exactamente eso — evidencia de terceros antes del primer contacto.
        </Callout>
      </section>
    </>
  ),

  'cv-para-practicas-con-16-anos': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        El CV para prácticas a los 16 años resuelve un problema aparente: cómo demostrar valor cuando no tienes historial laboral. La respuesta no está en inflar lo que tienes ni en inventar lo que no tienes — está en estructurar lo que realmente eres de una forma que un reclutador pueda evaluar en 30 segundos.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Este artículo explica exactamente qué incluir, cómo estructurarlo, y los errores específicos que cuestan la oportunidad antes de llegar a la entrevista. Una vez listo el CV, consulta nuestro <a href="/es/blog/como-superar-entrevista-practicas" className="text-indigo-600 hover:underline font-medium">guía completo de entrevistas de prácticas</a> — la preparación oral es igual de importante que el documento.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La estructura que funciona: una página, seis secciones</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un CV de prácticas para estudiante de instituto tiene seis secciones en orden específico: (1) Datos de contacto, (2) Declaración personal de 3-4 líneas, (3) Educación con notas relevantes, (4) Experiencia relevante —no necesariamente laboral—, (5) Habilidades verificables, y (6) Intereses con conexión al área de prácticas.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet><strong>Datos de contacto:</strong> nombre, email profesional (nombre.apellido@gmail.com, no nicknames), número de móvil y — si es relevante — enlace a LinkedIn o portfolio. Sin foto, sin dirección completa.</Bullet>
          <Bullet><strong>Declaración personal:</strong> 3-4 líneas que responden quién eres, qué buscas y qué puedes aportar. Específica al sector, no genérica. Máximo 60 palabras.</Bullet>
          <Bullet><strong>Educación:</strong> nombre del colegio, años, y las 3-4 asignaturas más relevantes con nota. Incluye predicciones si las conoces.</Bullet>
          <Bullet><strong>Experiencia relevante:</strong> cualquier responsabilidad real con resultados medibles. Proyectos escolares, trabajos informales, voluntariado.</Bullet>
          <Bullet><strong>Habilidades:</strong> solo habilidades verificables — herramientas específicas, idiomas con nivel, certificaciones.</Bullet>
          <Bullet><strong>Intereses:</strong> uno o dos intereses genuinamente conectados al área de prácticas, con un detalle específico que los haga creíbles.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo convertir experiencia "no laboral" en contenido de CV</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El error más frecuente es pensar que si no has tenido un trabajo remunerado, la sección de experiencia debe quedar vacía. La realidad es que cualquier responsabilidad real con resultados reales es material de CV — independientemente de si fue pagada.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un proyecto de clase con un resultado específico, la organización de un evento escolar, ayudar en el negocio de un familiar, dar clases particulares a un compañero, o gestionar el perfil de Instagram de un club local — todos son experiencias que pueden describirse en lenguaje de CV si se cuantifican y se articulan en términos de acción y resultado.
        </p>
        <Callout>
          <strong className="text-indigo-900">La regla de oro:</strong> Nunca describas una responsabilidad sin un resultado. "Organicé el evento de recaudación de fondos del colegio" no aporta nada. "Coordiné un evento de 150 asistentes que recaudó 800£ para la asociación de padres" dice mucho sobre tu capacidad de ejecución.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo compensar la falta de experiencia con señales verificables</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Dos estrategias específicas funcionan para estudiantes sin historial laboral: las certificaciones gratuitas verificables (Google Analytics, Google Ads, Coursera, etc.) demuestran proactividad que los reclutadores valoran explícitamente, y un informe de evaluación de aptitud de terceros proporciona datos objetivos sobre capacidad que el CV por sí mismo no puede demostrar.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">El argumento de la evaluación:</strong> Para puestos de prácticas donde todos los candidatos tienen el mismo nivel de experiencia —ninguno—, la señal que diferencia es la aptitud demostrable. Un informe de preparación de Eduentry proporciona exactamente eso: evidencia objetiva antes de la entrevista.
        </Callout>
      </section>

      <section>
        <Callout color="indigo">
          <strong className="text-indigo-900">¿Listo para dar el siguiente paso?</strong> Antes de enviar tu CV, conoce exactamente tu nivel de preparación. <a href="https://eduentry.ai/es" className="underline font-semibold">La evaluación gratuita de Eduentry</a> — 34 preguntas en 20 minutos — mide tu aptitud, conocimiento sectorial y habilidades profesionales, y genera un informe personalizado que puedes adjuntar a tus solicitudes de prácticas.
        </Callout>
      </section>
    </>
  ),

  'como-superar-entrevista-practicas': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        La entrevista de prácticas para estudiantes de instituto es menos aterradora de lo que parece — y más preparable de lo que la mayoría de candidatos cree. Antes de la entrevista, asegúrate de tener tu <a href="/es/blog/cv-para-practicas-con-16-anos" className="text-indigo-600 hover:underline font-medium">CV de prácticas</a> listo — los entrevistadores lo revisan durante la conversación. Los entrevistadores de prácticas a nivel de estudiante no esperan un candidato pulido y con años de experiencia. Esperan uno que ha pensado seriamente en por qué está allí, que tiene algo específico que decir, y que demuestra capacidad de aprender.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Este artículo cubre las categorías de preguntas más frecuentes, cómo estructurar respuestas sin experiencia laboral previa, y los errores concretos que cuestan la plaza.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Las cinco categorías de preguntas que cubrirán el 80% de tu entrevista</h2>
        <ul className="space-y-5 mb-6">
          <Bullet><strong>Motivación:</strong> "¿Por qué esta empresa / este sector?" Requiere investigación previa específica. "Me interesa el marketing digital" no es suficiente. "Leí que vuestra agencia especializa en SEO para e-commerce y quiero entender cómo se construye una estrategia de contenido para conversión" es una respuesta. Prepara una respuesta específica a esta pregunta antes que cualquier otra.</Bullet>
          <Bullet><strong>Autoconocimiento:</strong> "¿Cuál es tu mayor fortaleza / debilidad?" Para la fortaleza: une una cualidad a un ejemplo específico. Para la debilidad: usa una debilidad real pero que no sea crítica para el rol, y añade cómo estás trabajando en ella.</Bullet>
          <Bullet><strong>Comportamiento:</strong> "Cuéntame de una vez que..." Usa la estructura STAR (Situación, Tarea, Acción, Resultado) con ejemplos del colegio o actividades extraescolares si no tienes experiencia laboral.</Bullet>
          <Bullet><strong>Conocimiento del sector:</strong> Preguntas básicas sobre el área de prácticas. Prepara cinco conceptos clave del sector que puedas explicar con tus propias palabras.</Bullet>
          <Bullet><strong>Preguntas del candidato:</strong> Siempre prepara 2-3 preguntas genuinas para el entrevistador. Los candidatos que no preguntan nada transmiten desinterés.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo responder preguntas de comportamiento sin experiencia laboral</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La estructura STAR funciona con cualquier tipo de experiencia — no solo laboral. Los entrevistadores de prácticas de instituto saben perfectamente que el candidato no tiene historial profesional. Lo que evalúan es la calidad del pensamiento y la capacidad de aprender de la experiencia, no el tipo de experiencia en sí.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ejemplos de contextos válidos: un proyecto en grupo donde hubo un conflicto de opiniones, organizar un evento escolar con presupuesto limitado, aprender una habilidad nueva para completar un proyecto, o gestionar múltiples compromisos simultáneamente. La clave es ser específico: nombres reales, fechas aproximadas, acciones concretas, y resultados medibles.
        </p>
        <Callout>
          <strong className="text-indigo-900">El error más frecuente:</strong> Respuestas genéricas sin evidencia. "Soy muy buena trabajando en equipo" no ayuda. "En el proyecto de ciencias del trimestre pasado, cuando surgió un desacuerdo sobre la metodología, propuse dividir el experimento en dos aproximaciones y comparar resultados — lo que resolvió el bloqueo y produjo datos más ricos de lo esperado" demuestra exactamente lo que afirmas.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El día de la entrevista: qué diferencia a los candidatos que consiguen la plaza</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Tres comportamientos concretos separan a los candidatos que los entrevistadores recuerdan: llegan con preguntas específicas preparadas (no genéricas), escuchan activamente y conectan sus respuestas con lo que el entrevistador acaba de decir, y son capaces de decir "no sé, pero me interesa aprender" sobre temas técnicos específicos — la honestidad calibrada comunica madurez, no debilidad.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">La ventaja de la preparación cuantificada:</strong> Llevar a la entrevista un informe de evaluación de Eduentry con tu perfil de aptitud por área te proporciona material concreto para responder preguntas de autoconocimiento con datos en lugar de afirmaciones — y transmite un nivel de seriedad que la mayoría de candidatos de tu edad no demuestra.
        </Callout>
      </section>
    </>
  ),

  'practicas-verano-reino-unido-estudiantes': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Las prácticas de verano en el Reino Unido representan la oportunidad más concentrada del año para que un estudiante de instituto construya experiencia profesional real. Con 4 a 6 semanas disponibles entre julio y agosto, y un mercado de empleadores que varía desde grandes firmas del FTSE 100 hasta startups de una persona, las opciones son mucho más amplias — y accesibles — de lo que la mayoría de estudiantes conoce.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Este artículo cubre cuándo solicitar, cómo encontrar las mejores oportunidades, qué esperar durante las prácticas y cómo documentar la experiencia para que cuente en solicitudes universitarias.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cuándo y cómo solicitar prácticas de verano</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para programas formales de grandes empleadores — bancos, consultoras, firmas de tecnología — las solicitudes abren en septiembre y cierran en diciembre del curso anterior. Los estudiantes que solicitan en las primeras dos semanas de la ventana tienen una ventaja estructural: los evaluadores están menos saturados, hay más plazas disponibles y los criterios de selección aún no se han endurecido con la experiencia acumulada.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para prácticas autoorganizadas en pymes o contacto directo con empresas locales, el plazo óptimo es marzo-abril para el verano siguiente. Antes de este período, muchos responsables no han confirmado si podrán acoger a un estudiante. Después de mayo, la mayoría ya ha cubierto sus necesidades estivales.
        </p>
        <Callout>
          <strong className="text-indigo-900">La regla del septiembre:</strong> Pon un recordatorio para la primera semana de septiembre. La diferencia entre solicitar en la primera semana versus la última puede ser significativa en programas que seleccionan de forma continua.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Tipos de prácticas de verano disponibles para estudiantes de instituto</h2>
        <ul className="space-y-5 mb-6">
          <Check><strong>Programas formales de grandes empleadores</strong> — Goldman Sachs, JP Morgan, KPMG, Deloitte, Google, Microsoft y similares organizan semanas de "Spring Insight" o programas de verano para estudiantes de 16-17 años. Competitivos (10-20 solicitudes por plaza) pero remunerados y con alta densidad de aprendizaje.</Check>
          <Check><strong>Prácticas en pymes por contacto directo</strong> — el canal más accesible y subestimado. Una empresa local de 10-50 personas en tu área de interés, contactada directamente con una propuesta bien elaborada, tiene una tasa de respuesta significativamente más alta que los portales competitivos.</Check>
          <Check><strong>Experiencias virtuales de trabajo</strong> — Springpod, Forage y Bright Network ofrecen programas de trabajo virtual con empresas reales. No sustituyen las prácticas presenciales pero son un punto de partida válido para construir vocabulario y referencias.</Check>
          <Check><strong>Voluntariado con responsabilidad real</strong> — organizaciones sin ánimo de lucro frecuentemente ofrecen responsabilidades más sustanciales que las prácticas corporativas formales a un nivel equivalente.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo documentar las prácticas de verano para que cuenten</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La diferencia entre unas prácticas que transforman una solicitud universitaria y unas que apenas se mencionan está en la documentación durante el proceso, no después. Llevar un diario de aprendizaje desde el primer día — observaciones específicas, situaciones donde algo te sorprendió, decisiones que tomó el equipo y sus razones — produce material de una calidad que la memoria sola no puede reproducir tres meses después.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Tres preguntas para cada semana de prácticas:</strong> ¿Qué observé que no esperaba? ¿Qué pregunta hice que generó una conversación significativa? ¿Qué haría diferente si volviera a empezar esta semana? Responder estas tres preguntas cada viernes produce el material exacto que la declaración personal necesita.
        </Callout>
      </section>

      <section>
        <Callout color="indigo">
          <strong className="text-indigo-900">¿Sabes cuál es tu nivel de preparación real?</strong> <a href="https://eduentry.ai/es" className="underline font-semibold">La evaluación gratuita de Eduentry</a> te da un informe objetivo en 20 minutos — aptitud general, conocimiento del sector y habilidades profesionales — que puedes usar directamente en tu solicitud universitaria o de prácticas.
        </Callout>
      </section>
    </>
  ),

  'inteligencia-artificial-futuro-trabajo-jovenes': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        La inteligencia artificial está cambiando el mercado laboral más rápido de lo que ningún sistema educativo puede adaptar sus programas. Para los estudiantes de instituto que tomarán sus primeras decisiones profesionales reales en los próximos 3-5 años, esto plantea una pregunta práctica: ¿qué tipo de preparación resulta más valiosa en este contexto?
      </p>
      <p className="text-gray-700 leading-relaxed">
        Este artículo no especula sobre el futuro distante — se centra en lo que la evidencia actual sobre IA y mercado laboral implica para las decisiones que un estudiante de 15-17 años debe tomar hoy.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que la IA está cambiando realmente (y lo que no)</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los estudios de Oxford Economics, McKinsey y el Instituto de Brookings son convergentes en su caracterización de qué tareas son más vulnerables a la automatización: las repetitivas y predecibles — procesamiento rutinario de datos, transcripción, clasificación de documentos estándar, generación de reportes estructurados — ya están siendo automatizadas o lo serán en los próximos 5 años.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las tareas menos vulnerables tienen una característica común: requieren juicio sobre situaciones nuevas. Gestionar una conversación con un cliente que tiene un problema no estándar, tomar una decisión estratégica con información incompleta, construir confianza en una relación profesional, crear algo genuinamente original. Estas son también las habilidades que los empleadores citan sistemáticamente como las más subdesarrolladas en los jóvenes que se incorporan al mercado laboral.
        </p>
        <Callout>
          <strong className="text-indigo-900">La paradoja de la IA:</strong> Las habilidades más resistentes a la automatización son precisamente las que la experiencia profesional temprana desarrolla más directamente. La IA está haciendo que las prácticas sean más valiosas, no menos.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué habilidades desarrollar antes de los 18 años</h2>
        <ul className="space-y-5 mb-6">
          <Check><strong>Razonamiento crítico aplicado</strong> — la capacidad de evaluar información de múltiples fuentes y formular un juicio propio. No buscada por la IA sino requerida para usarla bien.</Check>
          <Check><strong>Comunicación interpersonal compleja</strong> — negociación, gestión de conflictos, construcción de relaciones de confianza. Imposible de automatizar.</Check>
          <Check><strong>Criterio sobre el uso de herramientas de IA</strong> — saber cuándo la IA añade valor, cuándo no, y cómo verificar sus outputs. Más valioso que la simple capacidad de usar IA.</Check>
          <Check><strong>Adaptabilidad demostrada</strong> — historial de haber aprendido cosas nuevas en contextos reales, no solo académicos.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por qué la experiencia de prácticas es más valiosa en un mundo con IA</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Si la IA automatiza las partes mecánicas del trabajo — procesamiento de información, redacción estándar, análisis rutinario — el valor humano se concentra en el juicio contextual, las relaciones y la creatividad aplicada. Estas son exactamente las capacidades que un entorno de trabajo real desarrolla y que ningún sistema de IA puede replicar o enseñar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un estudiante de 16 años que completa unas prácticas reales en 2026 no solo gana observación profesional — gana experiencia en navegar la incertidumbre, adaptarse a contextos cambiantes y trabajar con personas en situaciones no definidas de antemano. Estas son las habilidades que el mercado laboral de 2030-2035 pagará más — y que los sistemas educativos actuales, con o sin IA, tienen más dificultad para desarrollar.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">La conclusión práctica:</strong> La pregunta no es "¿debería preocuparme por la IA?" sino "¿qué tipo de preparación me hace más valioso en un mundo donde la IA maneja las tareas mecánicas?" La respuesta apunta directamente a la experiencia profesional temprana.
        </Callout>
      </section>
    </>
  ),

  'emprender-con-16-anos': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Emprender con 16 años no requiere una idea revolucionaria, capital de inversión ni ninguna de las cosas que el ecosistema de startup populariza como necesarias. Requiere una responsabilidad real, consecuencias reales y la disposición de aprender de ambas. Este artículo explica qué significa emprender siendo estudiante de instituto, qué tipos de proyectos generan aprendizaje real, y cómo documentar la experiencia de forma que cuente.
      </p>
      <p className="text-gray-700 leading-relaxed">
        La mayoría de los consejos sobre emprendimiento juvenil están diseñados para hacer parecer el proceso más simple o más heroico de lo que es. Este artículo está diseñado para ser honesto sobre lo que realmente funciona — y sobre lo que no.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por qué el emprendimiento a los 16 años tiene un valor diferente al de las prácticas</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las prácticas desarrollan comprensión de cómo funcionan las organizaciones desde dentro — invaluable para entender contexto profesional real. El emprendimiento desarrolla algo diferente: responsabilidad directa sobre resultados, tolerancia a la incertidumbre, y la capacidad de actuar sin instrucciones claras.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un estudiante que ha gestionado un proyecto con clientes reales, ingresos reales y problemas inesperados reales — aunque sean a pequeña escala — tiene un tipo de madurez que ni las prácticas más estructuradas ni los proyectos académicos más exigentes producen. Para las solicitudes universitarias a programas de empresa, economía y derecho, la combinación de ambas experiencias es significativamente más poderosa que cualquiera de ellas por separado.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué tipo de proyecto emprendedor tiene sentido a los 16 años</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los proyectos más valiosos para un estudiante de 16 años comparten tres características: pueden operar dentro del tiempo disponible fuera del colegio, requieren inversión inicial mínima o nula, y desarrollan habilidades genuinamente transferibles.
        </p>
        <ul className="space-y-5 mb-6">
          <Check><strong>Servicios a negocios locales</strong> — diseño gráfico, gestión de redes sociales, fotografía, redacción de contenido. Clientes reales, pago real, feedback real.</Check>
          <Check><strong>Tutorías académicas</strong> — uno de los modelos más accesibles. Desarrolla comunicación, gestión de expectativas y capacidad de explicar conceptos complejos.</Check>
          <Check><strong>Producto digital</strong> — una guía, plantilla o recurso que resuelve un problema específico. La distribución digital elimina los costes de inventario.</Check>
          <Check><strong>Organización de eventos pequeños</strong> — conciertos locales, mercadillos, eventos deportivos. Gestión de múltiples partes, presupuesto real, consecuencias reales.</Check>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Lo que no importa:</strong> La facturación total. Lo que importa es la calidad del aprendizaje y la especificidad con que puedes describirlo. Un proyecto que generó 200£ con tres lecciones concretas sobre adquisición de clientes es más valioso para una solicitud universitaria que un proyecto que generó 2.000£ sin reflexión documentada.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo documentar la experiencia emprendedora para que cuente en solicitudes</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La declaración personal universitaria tiene aproximadamente 650 palabras. Un estudiante que puede describir un fracaso específico en su proyecto — por qué ocurrió, qué cambió como consecuencia, y qué haría diferente — demuestra una madurez analítica que los evaluadores de admisiones identifican inmediatamente.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lleva un diario desde el primer día del proyecto. Anota decisiones tomadas y sus resultados, expectativas que no se cumplieron y por qué, y lo que aprendiste sobre clientes, mercado o tu propia capacidad de ejecución. Este material — no la facturación — es lo que convierte una experiencia emprendedora en contenido de solicitud universitaria de alta calidad.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">La combinación más poderosa:</strong> Experiencia emprendedora documentada + prácticas en una empresa del sector de interés + evaluación de aptitud verificada. Juntos, demuestran iniciativa (el proyecto), capacidad de funcionar en estructuras organizativas (las prácticas) y aptitud medible (la evaluación). Es un perfil que la gran mayoría de solicitantes universitarios no puede igualar.
        </Callout>
      </section>
    </>
  ),

  'practicas-finanzas-banca-instituto': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Las finanzas y la banca representan uno de los sectores más competitivos para prácticas de estudiante en el Reino Unido — y también uno de los mejor estructurados para recibirlos. Desde Goldman Sachs hasta una firma de contabilidad local, el espectro de oportunidades para un estudiante de 15-17 años es más amplio de lo que parece desde fuera. Este artículo explica qué existe, cómo solicitar, y qué aprenderás realmente.
      </p>
      <p className="text-gray-700 leading-relaxed">
        La reputación de exclusividad de las finanzas disuade a muchos candidatos que en realidad tendrían posibilidades. La mayoría de programas competitivos de grandes empleadores seleccionan principalmente por aptitud, curiosidad y seriedad demostrable — no por contactos familiares ni historial de escuelas privadas.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué programas de prácticas en finanzas están disponibles para estudiantes de instituto</h2>
        <ul className="space-y-5 mb-6">
          <Check><strong>Programas de "Spring Insight" en banca de inversión</strong> — Goldman Sachs, JP Morgan, Deutsche Bank, Credit Suisse y UBS organizan programas de 1-2 semanas en spring break para estudiantes de primer año de bachillerato (16-17 años). Remunerados, selectivos y con alta densidad de contenido.</Check>
          <Check><strong>Programas de firmas de servicios profesionales</strong> — KPMG, Deloitte, PwC y EY tienen esquemas específicos para estudiantes de bachillerato en sus divisiones de asesoría y auditoría. Solicitudes abren en septiembre-noviembre.</Check>
          <Check><strong>Speakers for Schools</strong> — programa gratuito del Reino Unido que conecta a estudiantes con profesionales del sector financiero para visitas, conferencias y en algunos casos observaciones de trabajo. Accesible desde 14 años.</Check>
          <Check><strong>Contacto directo con firmas locales</strong> — asesores financieros independientes, firmas de contabilidad medianas y gestores de patrimonio locales frecuentemente aceptan estudiantes sin programa formal cuando se les contacta directamente con una propuesta personalizada.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué aprenderás realmente en prácticas de finanzas siendo estudiante</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          A nivel de prácticas de estudiante de instituto, no gestionarás dinero real ni tomarás decisiones de inversión. Lo que sí obtendrás: observar cómo funciona una reunión de equipo en un entorno financiero profesional, asistir a presentaciones de analistas o gestores de cartera, trabajar en un pequeño proyecto analítico con datos reales (bajo supervisión), y tener conversaciones one-to-one con profesionales del sector sobre sus trayectorias.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El valor más duradero no está en las tareas específicas — está en adquirir el vocabulario y el marco conceptual del sector financiero desde dentro. Un estudiante que ha pasado dos semanas en una firma de servicios financieros entiende la diferencia entre mercados primarios y secundarios, renta fija y variable, o riesgo y rendimiento, de una forma que ningún libro de texto produce.
        </p>
        <Callout>
          <strong className="text-indigo-900">Para la declaración personal de economía o finanzas:</strong> Poder describir una observación específica de cómo se toman decisiones financieras reales — con el contexto, las personas y la tensión concreta involucrada — es material de declaración personal de primera categoría que los evaluadores de LSE, Warwick o Bath distinguen inmediatamente.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo construir una solicitud competitiva sin conexiones del sector</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los programas más selectivos de banca e inversión usan ejercicios de capacidad numérica y razonamiento lógico en su proceso de selección — herramientas diseñadas precisamente para identificar aptitud independientemente del colegio de procedencia. La preparación para estos ejercicios, combinada con demostración de conciencia comercial básica (leer el FT o BBC Business durante 15 minutos diarios durante seis semanas produce una base sólida), construye una solicitud competitiva desde cero.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">La señal que diferencia:</strong> Un informe de evaluación de Eduentry con perfil de aptitud cuantitativa proporciona a los reclutadores evidencia de terceros sobre capacidad analítica — exactamente el tipo de señal que los programas financieros competitivos buscan en candidatos sin historial laboral previo.
        </Callout>
      </section>
    </>
  ),

  'pisa-2025-crisis-educativa-mundial-que-deben-saber-los-padres': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        En septiembre de 2026, la OCDE publicó los resultados de PISA 2025 — el Programa para la Evaluación Internacional de Alumnos — y el titular paralizó a ministros de educación, directores de colegios y padres por igual. Por primera vez en la historia de la evaluación, los países de la OCDE registraron sus puntuaciones medias más bajas en los tres dominios principales simultáneamente: matemáticas, lectura y ciencias. Más de 760.000 estudiantes de 91 países y economías participaron, representando a 33 millones de jóvenes de 15 años en todo el mundo. La escala del estudio hace imposible descartarlo como ruido estadístico.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Esto no es una anomalía puntual. Es la aceleración de una tendencia de diez años que se ha ido construyendo a través de ciclos PISA sucesivos, amplificada por los años de pandemia y agravada por los cambios estructurales en cómo los jóvenes leen, aprenden e interactúan con la tecnología. Los propios investigadores de la OCDE describen los resultados como un &ldquo;toque de atención&rdquo; para los sistemas educativos que han permitido que la distracción, el aprendizaje superficial y el uso acrítico de la IA erosionen las habilidades fundamentales que todo niño necesita para tener éxito en la vida adulta.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Para los padres, la pregunta inmediata no es abstracta. Es personal. ¿Qué significan estos resultados para tu hijo? ¿Dónde se sitúa tu hijo dentro de esas medias? ¿Y qué puedes hacer al respecto? Este artículo analiza los hallazgos de PISA 2025 dominio por dominio, explica lo que los datos realmente significan para las familias y por qué entender la posición individual de tu hijo nunca ha importado tanto como ahora.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué es PISA y por qué importa?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA es el Programa para la Evaluación Internacional de Alumnos de la OCDE, que se realiza cada tres años desde el año 2000. Evalúa a estudiantes de 15 años en matemáticas, comprensión lectora y ciencias. En 2025, participaron 91 países y economías, y los resultados representan a unos 33 millones de estudiantes en todo el mundo. PISA importa porque es el único termómetro global genuino: hace las mismas preguntas a todos los estudiantes en las mismas condiciones y sitúa cada puntuación en la misma escala internacional. Para los padres que toman decisiones sobre educación, proporciona el único punto de referencia fiable para saber dónde se sitúa el sistema educativo de un país en un contexto global.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La crisis de matemáticas: 22 puntos perdidos en una década</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las puntuaciones medias de matemáticas de la OCDE cayeron 22 puntos entre 2015 y 2025. Los investigadores estiman que aproximadamente 20 puntos PISA corresponden a un año de escolarización. Un descenso de 22 puntos significa que el joven de 15 años medio en los países de la OCDE ahora funciona en un nivel matemático equivalente a más de un año por detrás de donde estaba su contraparte hace una década. No se trata de un error de medición — es un colapso sistémico e internacional del rendimiento matemático.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los mejores intérpretes siguen concentrados en el Este de Asia. Las jurisdicciones chinas — Pekín, Shanghái, Jiangsu y Zhejiang — y Singapur continúan liderando el mundo por un margen considerable. Estonia, Japón, Corea del Sur, Macao (China), Taipéi Chino y el Reino Unido también se sitúan en el top diez mundial. Estos sistemas educativos se caracterizan por altas expectativas, una sólida calidad docente, una cultura que toma las matemáticas en serio y una distracción digital relativamente limitada durante el horario escolar.
        </p>
        <Callout color="amber">
          <strong>La regla del año de escolarización:</strong> Cada 20 puntos PISA equivalen aproximadamente a un año de escolarización. El descenso de 22 puntos en matemáticas de la OCDE desde 2015 significa que el niño medio actual entra en la vida adulta con más de un año menos de capacidad matemática que el niño medio de 2015 — a pesar de pasar el mismo número de años en la escuela.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El colapso de la lectura: 28 puntos — y un nuevo tipo de analfabetismo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El descenso en lectura es más pronunciado que en matemáticas. Las puntuaciones medias de lectura de la OCDE cayeron 28 puntos entre 2015 y 2025 — equivalente a aproximadamente año y medio de escolarización. Pero la cifra bruta subestima el problema, porque PISA 2025 también encontró un cambio cualitativo en cómo los jóvenes leen. La proporción de estudiantes que exhiben &ldquo;lectura apresurada&rdquo; — leer rápidamente pero de forma inexacta, priorizando la velocidad sobre la comprensión — casi se duplicó entre 2018 y 2025, alcanzando el 9% de los estudiantes de la OCDE.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Cuando PISA preguntó a los estudiantes cómo evalúan la información que encuentran, solo el 46% informó verificar la credibilidad de la fuente Y preferir la evidencia científica al evaluar afirmaciones. Un 37% adicional verifica las fuentes pero en última instancia se basa en el sentido común. El 11% confía en la autoridad científica sin verificar las fuentes en absoluto. Y el 5% no hace ninguna de las dos cosas. En otras palabras, menos de la mitad de los jóvenes de 15 años en los países de la OCDE tienen los hábitos evaluativos necesarios para navegar un entorno de información dominado por resultados de IA y desinformación viral.
        </p>
        <Callout color="rose">
          <strong>Solo el 46% de los estudiantes de la OCDE</strong> verifican la credibilidad de las fuentes Y prefieren la evidencia científica al evaluar información. En una era en que la IA puede generar texto convincente pero completamente fabricado en segundos, esta es la brecha de habilidades fundamental con las apuestas más altas.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ciencias: Un panorama mixto con puntos positivos</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las ciencias mostraron un descenso general más moderado en los países de la OCDE desde 2015. La historia más interesante está a nivel de país: el Reino Unido, T&uuml;rkiye, la República Eslovaca y Costa Rica demostraron una mejora medible en las puntuaciones de ciencias desde el ciclo PISA 2022. PISA 2025 también introdujo un nuevo dominio: resolución computacional de problemas. Aproximadamente dos tercios de los estudiantes de la OCDE alcanzaron el Nivel 3 o superior. Las jurisdicciones con mejor puntuación fueron Macao (China) con 572, Singapur con 563 y el B-S-J-Z chino con 560, frente a la media de la OCDE de 500.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La IA en el aula: una espada de doble filo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El 46% de los estudiantes de la OCDE afirman usar chatbots de IA semanalmente o con más frecuencia. Cuando PISA examinó la relación entre el uso de la IA y el rendimiento académico, encontró una asociación negativa significativa para una categoría específica: usar la IA para tareas escolares particulares. Los estudiantes que usan regularmente la IA para resumir textos, redactar trabajos escritos o realizar investigaciones obtienen aproximadamente 20 puntos menos en ciencias — equivalente a un año completo de escolarización por detrás de sus compañeros que realizan estas tareas por su propio esfuerzo cognitivo.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sin embargo, los estudiantes que usan la IA para exploración y aprendizaje general muestran un rendimiento similar a quienes no la usan. Y los estudiantes que reciben educación en alfabetización en IA en la escuela y la usan de forma general rinden ligeramente mejor. El problema no es la IA en sí misma. El problema es la sustitución: usar la IA para evitar el esfuerzo cognitivo que produce el aprendizaje. Además, la educación en alfabetización en IA está desproporcionadamente disponible para estudiantes de entornos socioeconómicos aventajados, creando una nueva &ldquo;brecha de IA&rdquo;.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>
            <strong>El 46% de los estudiantes de la OCDE</strong> usa chatbots de IA semanalmente o con más frecuencia.
          </Bullet>
          <Bullet>
            <strong>~20 puntos menos en ciencias</strong> se asocian con el uso de la IA para tareas escolares específicas — equivalente a un año de escolarización.
          </Bullet>
          <Bullet>
            <strong>El uso general de la IA</strong> para exploración del aprendizaje no muestra ninguna asociación negativa significativa.
          </Bullet>
          <Bullet>
            <strong>El 28% de los estudiantes</strong> informan que sus compañeros se distraen con dispositivos digitales durante la mayoría o todas las clases de ciencias.
          </Bullet>
        </ul>
        <Callout color="amber">
          <strong>La trampa de los deberes con IA:</strong> Usar IA para resumir, redactar e investigar está asociado con obtener un año de escolarización completo por debajo de los compañeros que hacen el trabajo ellos mismos. El coste cognitivo es invisible hasta que aparece en una puntuación de examen.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por qué evaluar a tu hijo nunca ha importado tanto</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA muestra medias nacionales. No puede decirte nada sobre los niños individualmente. La pregunta que importa para tu familia es dónde se sitúa tu hijo dentro de esa distribución. La variación dentro de los países es el número que la mayoría de los padres no conocen: en un país típico de la OCDE, la diferencia entre los estudiantes de mayor y menor rendimiento supera los 200 puntos PISA — equivalente a más de diez años de escolarización en una sola cohorte de edad. Conocer que la media de un país está por encima de la media de la OCDE no te dice casi nada sobre dónde se sitúa tu hijo específico.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sin una evaluación individual, todas las decisiones educativas importantes — tutorías privadas, elección de escuela, selección de asignaturas, aspiraciones universitarias — se toman sin la información más importante: dónde está realmente tu hijo.
        </p>
        <Callout color="indigo">
          La media de PISA te habla de sistemas. Eduentry te habla de tu hijo.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Evalúa a tu hijo con Eduentry</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry es una plataforma de evaluación adaptativa que utiliza la Teoría de Respuesta al Ítem (TRI) — la misma metodología psicométrica que subyace a PISA — para situar a cada niño de 6 a 17 años en la misma escala internacional. La evaluación se adapta en tiempo real, tarda menos de una hora, y proporciona una puntuación estandarizada y un rango percentil global. Es completamente gratuita, sin registro requerido.
        </p>
        <ul className="space-y-4 mb-6">
          <Check>
            <strong>Matemáticas</strong> — razonamiento numérico y resolución de problemas alineados con PISA
          </Check>
          <Check>
            <strong>Lengua inglesa</strong> — comprensión lectora y habilidades lingüísticas
          </Check>
          <Check>
            <strong>Razonamiento verbal</strong> — pensamiento lógico aplicado al lenguaje
          </Check>
          <Check>
            <strong>Razonamiento no verbal</strong> — razonamiento abstracto y espacial
          </Check>
          <Check>
            <strong>Rango percentil global</strong> — en la misma escala internacional que PISA
          </Check>
          <Check>
            <strong>Gratuito, sin registro requerido</strong> — tarda menos de una hora
          </Check>
        </ul>
        <div className="mt-6 mb-2">
          <Link href="/es#academica" className="inline-flex items-center gap-2 bg-[#4F46E5] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#4338CA] transition-colors">
            Comenzar evaluación gratuita
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Conclusión</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los resultados de PISA 2025 son aleccionadores, pero no son un motivo de desesperación. Los mismos datos que identifican la crisis también identifican lo que funciona: altas expectativas, relaciones sólidas entre profesores y alumnos, una cultura de lectura profunda, y un enfoque de la tecnología que construye habilidades en lugar de reemplazarlas. Como padre, la acción más poderosa que puedes tomar ahora mismo es pasar de las estadísticas nacionales a la posición individual de tu propio hijo. Eduentry hace exactamente eso — de forma gratuita, en menos de una hora, con un resultado en la misma escala internacional que PISA.
        </p>
      </section>
    </>
  ),

  'pisa-2025-work-experience-student-readiness': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        En diciembre de 2025, la OCDE publicó los resultados del ciclo PISA 2025 — la mayor comparación educativa internacional del mundo. Los titulares fueron inequívocos: más de 760.000 estudiantes de 15 años en 91 países fueron evaluados, y los puntajes promedio de la OCDE en lectura, matemáticas y ciencias alcanzaron sus niveles más bajos jamás registrados. La lectura cayó 28 puntos entre 2015 y 2025; las matemáticas, 22 puntos. La &ldquo;lectura apresurada&rdquo; — escanear texto sin comprensión real — casi se duplicó, pasando del 4,5% al 9% de los estudiantes. Estos no son datos menores. Representan una crisis sistémica en cómo los sistemas educativos preparan a los jóvenes para el mundo adulto.
      </p>
      <p className="text-gray-700 leading-relaxed">
        La respuesta instintiva de muchos países ha sido pedir más presión académica: más deberes, más exámenes, estándares curriculares más altos. Pero esta respuesta ignora lo que los propios datos de PISA señalan: la crisis no es simplemente de conocimiento académico. Es una crisis de habilidades aplicadas, pensamiento crítico, comunicación y resolución de problemas en el mundo real. Y las investigaciones sobre lo que cierra esa brecha apuntan de forma consistente a algo que las escuelas rara vez pueden ofrecer: la experiencia laboral temprana.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué encontró PISA 2025: los datos en detalle</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El estudio PISA 2025 es el más exhaustivo hasta la fecha. Con más de 760.000 estudiantes de 91 países que representan a 33 millones de jóvenes de 15 años, sus hallazgos ofrecen la imagen más completa disponible del rendimiento educativo global. Y esa imagen es preocupante.
        </p>
        <Callout color="indigo">
          <strong className="text-indigo-900">Los datos clave de PISA 2025:</strong> Los puntajes OCDE promedio en lectura, matemáticas y ciencias están en sus niveles más bajos jamás registrados. Lectura: -28 puntos desde 2015. Matemáticas: -22 puntos desde 2015. La &ldquo;lectura apresurada&rdquo; casi se duplicó (4,5% → 9%). Los estudiantes que usan IA para tareas escolares obtienen aproximadamente 20 puntos menos — equivalente a un año escolar completo.
        </Callout>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los sistemas con mejor desempeño son los de siempre: China (regiones BSJZ), Singapur, Estonia, Japón, Corea del Sur y el Reino Unido se sitúan entre los países líderes. Pero incluso en estos sistemas, los investigadores identifican señales de alarma: la desconexión entre lo que las escuelas enseñan y lo que el mercado laboral y la vida adulta requieren no es exclusiva de los sistemas con bajo rendimiento.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un hallazgo particularmente revelador: solo el 46% de los estudiantes encuestados verifica fuentes de información <em>y</em> confía en la evidencia científica. Esta combinación — pensamiento crítico aplicado tanto a las fuentes como al contenido — es exactamente lo que los empleadores citan de manera más consistente como la habilidad más subdesarrollada en los jóvenes recién graduados. El 76% de los estudiantes siente que pertenece a su escuela — un número relativamente alto — pero la pertenencia escolar y la preparación para el mundo laboral son dos métricas muy diferentes.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>Más de <strong>760.000 estudiantes</strong> en 91 países, representando a 33 millones de jóvenes de 15 años</Bullet>
          <Bullet><strong>Lectura:</strong> caída de 28 puntos entre 2015 y 2025 — el mayor declive registrado en esta área</Bullet>
          <Bullet><strong>Matemáticas:</strong> caída de 22 puntos en el mismo período, con el porcentaje de estudiantes en niveles bajos aumentando en casi todos los países de la OCDE</Bullet>
          <Bullet><strong>IA y rendimiento:</strong> los estudiantes que usan IA para resumir textos, redactar o investigar obtienen ~20 puntos menos en ciencias que quienes no la usan</Bullet>
          <Bullet>Solo el <strong>46%</strong> combina verificación de fuentes con confianza en la evidencia científica — la competencia dual que más buscan los empleadores</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Las habilidades que los empleadores quieren — y que PISA mide</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Hay una ironía en los datos de PISA 2025 que vale la pena destacar: las habilidades que el informe identifica como más deterioradas son exactamente las que los empleadores llevan años señalando como las más buscadas y menos encontradas en los candidatos jóvenes. PISA no mide la memorización de contenido curricular. Mide la aplicación del pensamiento a situaciones nuevas — lo que los psicólogos cognitivos llaman transferencia.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En matemáticas, PISA evalúa si los estudiantes pueden usar el razonamiento cuantitativo para resolver problemas de la vida real — no si recuerdan las fórmulas. En lectura, evalúa si pueden construir interpretaciones de textos complejos, identificar sesgos y distinguir entre hechos y opiniones. En ciencias, evalúa si pueden razonar sobre evidencia y aplicar el pensamiento científico a preguntas cotidianas. Estas son, palabra por palabra, las competencias que aparecen en todas las encuestas de empleadores como las más críticas y las más difíciles de encontrar.
        </p>
        <Callout color="amber">
          <strong className="text-amber-900">La brecha de preparación en cifras:</strong> El informe Early Careers del CIPD de 2023 encontró que el 78% de los empleadores en el Reino Unido considera que los jóvenes que terminan el colegio carecen de habilidades de &ldquo;pensamiento crítico aplicado&rdquo;. El 71% cita la &ldquo;resolución de problemas en contextos nuevos&rdquo; como la brecha más significativa. Estas son exactamente las competencias que PISA 2025 muestra que están cayendo.
        </Callout>
        <p className="text-gray-700 leading-relaxed mb-4">
          La pregunta que esto plantea es incómoda pero necesaria: si los sistemas educativos están fallando en desarrollar estas habilidades en el aula — y los datos de PISA 2025 sugieren que sí — ¿dónde se desarrollan? La respuesta, respaldada por décadas de investigación sobre el desarrollo juvenil, es: en el mundo real.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por qué la experiencia laboral temprana lo cambia todo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La investigación sobre el impacto de la experiencia laboral temprana en el desarrollo de los jóvenes es una de las más consistentes en ciencias de la educación y la psicología del desarrollo. Education and Employers, la organización que realiza los estudios longitudinales más completos sobre la participación de empleadores en la educación secundaria del Reino Unido, encontró que los estudiantes con cuatro o más encuentros significativos con empleadores antes de los 16 años tienen <strong>cinco veces menos probabilidades de estar sin empleo, educación o formación a los 19 años</strong> que sus pares sin ninguna exposición profesional.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Pero el impacto va más allá del empleo. Lo que la experiencia laboral temprana desarrolla son exactamente las competencias que PISA 2025 identifica como en declive: la capacidad de aplicar el pensamiento a situaciones nuevas y ambiguas, de comunicar con claridad bajo presión, de verificar información antes de actuar sobre ella, y de persistir cuando los primeros enfoques no funcionan. Estas habilidades no se enseñan — se ejercitan. Y el entorno más eficaz para ejercitarlas es uno donde hay consecuencias reales, personas reales y problemas que no tienen una respuesta correcta al final del libro de texto.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Pensamiento crítico aplicado:</strong> en un entorno de trabajo real, los estudiantes aprenden a evaluar información, cuestionar suposiciones y tomar decisiones con datos incompletos — exactamente lo que PISA mide y lo que las escuelas tienen dificultades para replicar.</Check>
          <Check><strong>Comunicación profesional:</strong> escribir un correo electrónico a un superior, presentar un análisis a un equipo, hacer preguntas a alguien con más experiencia — estas interacciones desarrollan habilidades que ningún aula puede simular adecuadamente.</Check>
          <Check><strong>Resolución de problemas en contexto real:</strong> los problemas del trabajo no tienen un capítulo de referencia. Requieren creatividad, adaptabilidad y la disposición a intentar algo diferente cuando el primer enfoque falla.</Check>
          <Check><strong>Autoeficacia y confianza:</strong> completar un proyecto real para un empleador real, con retroalimentación real, construye el tipo de confianza que transforma la ansiedad ante los retos en competencia probada.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La crisis de compromiso — y el trabajo real como solución</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Uno de los hallazgos más matizados de PISA 2025 es la combinación de alta pertenencia escolar (el 76% de los estudiantes se siente parte de su escuela) con bajo rendimiento y en declive. Esto sugiere que el problema no es la alienación de las escuelas — los estudiantes generalmente las valoran socialmente. El problema es la desconexión entre lo que aprenden en el aula y su relevancia percibida para el mundo adulto.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Esta desconexión tiene consecuencias cognitivas. Cuando los estudiantes no ven la relevancia de lo que aprenden, la motivación para aprender en profundidad — en lugar de simplemente pasar el examen — disminuye. Y cuando la motivación disminuye, el aprendizaje superficial reemplaza al profundo. La &ldquo;lectura apresurada&rdquo; que casi se duplicó en PISA 2025 no es un problema de habilidades técnicas de lectura. Es un síntoma de un enfoque al aprendizaje orientado a la velocidad y la superficialidad, no a la comprensión.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">La investigación sobre motivación:</strong> Un metaanálisis de 2022 publicado en el <em>Journal of Educational Psychology</em> encontró que la exposición a entornos de trabajo reales aumenta la motivación académica de los estudiantes de secundaria en todas las materias — no solo en las directamente relacionadas con el trabajo. El mecanismo es la relevancia percibida: cuando los estudiantes ven cómo las matemáticas, la escritura y el pensamiento crítico funcionan en el mundo real, estudian con más profundidad y retienen más.
        </Callout>
        <p className="text-gray-700 leading-relaxed mb-4">
          El trabajo real resuelve el problema de la relevancia de una manera que ninguna reforma curricular puede replicar completamente. Un estudiante que ha pasado cuatro semanas en una empresa de software no necesita que le convenzas de que las matemáticas y la lógica importan. Lo ha visto. Un estudiante que ha trabajado en una agencia de comunicación no necesita motivación adicional para desarrollar su escritura. Entiende para qué sirve.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La ventana de edad crítica: por qué los 14-16 años importan más</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          No toda experiencia laboral es igual, y el momento importa tanto como la calidad. Los psicólogos del desarrollo identifican la adolescencia temprana — especialmente entre los 14 y los 16 años — como una ventana crítica para la formación de identidad, la construcción de autoeficacia y el desarrollo de las funciones ejecutivas que gobiernan la planificación, el autocontrol y la persistencia.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Esta ventana coincide con el período en que los datos de PISA muestran las mayores divergencias entre sistemas. En los sistemas con mejor rendimiento — Singapur, Estonia, Japón — los estudiantes de 14 a 16 años tienen consistentemente niveles más altos de lo que los investigadores llaman &ldquo;agencia académica&rdquo;: la creencia de que su esfuerzo importa y que pueden mejorar. En los sistemas con peor rendimiento, esta creencia es notablemente más débil en el mismo grupo de edad.
        </p>
        <Callout color="indigo">
          <strong className="text-indigo-900">La ventana óptima:</strong> La investigación de Education and Employers encontró que el impacto de los encuentros con empleadores es significativamente mayor cuando ocurren entre los 14 y los 16 años que cuando ocurren después de los 17. El mecanismo es el efecto de acumulación: un estudiante que tiene su primera exposición profesional a los 15 tiene dos años para actuar sobre lo aprendido antes de las solicitudes universitarias. Uno que la tiene a los 17 tiene semanas.
        </Callout>
        <p className="text-gray-700 leading-relaxed mb-4">
          La neurociencia apoya esta distinción. La corteza prefrontal — la región cerebral responsable del pensamiento planificado, la evaluación de riesgos y la toma de decisiones complejas — continúa desarrollándose hasta los 25 años, pero su plasticidad es máxima durante la adolescencia. Los entornos que exigen el ejercicio de estas funciones durante esta ventana producen desarrollos más robustos que los mismos entornos encontrados después. Un trabajo real a los 15 años construye circuitos cognitivos que un trabajo idéntico a los 22 simplemente no puede construir de la misma manera.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué significa PISA 2025 para las familias</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para los padres que leen los titulares de PISA 2025, la tentación es preguntar: ¿debería preocuparme más por las notas de mi hijo? ¿Debería contratar un tutor? ¿Debería presionar para más deberes?
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La respuesta más honesta es: probablemente no. No porque las notas no importen — importan — sino porque la crisis que PISA 2025 documenta no es una crisis de conocimiento curricular. Es una crisis de habilidades aplicadas, pensamiento crítico y preparación para el mundo real. Y estas no se resuelven con más deberes. Se resuelven con más contacto con el mundo real.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lo que PISA 2025 debería llevar a las familias a hacer es diferente de la respuesta instintiva. En lugar de más presión académica, considerar:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Buscar oportunidades de experiencia laboral estructurada</strong> para estudiantes de 14 a 16 años — no para &ldquo;verse bien en la solicitud universitaria&rdquo;, sino porque el desarrollo que produce es genuino y medible.</Bullet>
          <Bullet><strong>Priorizar experiencias que desarrollen pensamiento crítico aplicado:</strong> proyectos con consecuencias reales, trabajo con personas adultas en entornos profesionales, exposición a problemas que no tienen una respuesta única correcta.</Bullet>
          <Bullet><strong>Cuestionar el uso de IA para tareas escolares.</strong> PISA 2025 es inequívoco: los estudiantes que la usan para resumir, redactar o investigar obtienen 20 puntos menos en ciencias. La IA puede ser una herramienta de aprendizaje poderosa cuando se usa para explorar — y contraproducente cuando reemplaza el pensamiento.</Bullet>
          <Bullet><strong>Evaluar dónde está realmente tu hijo</strong> — no en relación a su clase o año escolar, sino en la distribución global. Las notas nacionales no te dicen esto. Una evaluación estandarizada con contexto internacional sí.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo Eduentry hace accesible la experiencia laboral</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El obstáculo principal para la experiencia laboral temprana no es la motivación de los estudiantes — es la accesibilidad. Las colocaciones estructuradas en empresas de calidad son difíciles de conseguir sin conexiones existentes, y la mayoría de los programas formales de grandes empleadores están diseñados para estudiantes de 16 o 17 años en adelante. Los estudiantes de 14 a 15 años — que se encuentran exactamente en la ventana más valiosa para la exposición profesional — tienen las opciones más limitadas.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El programa de evaluación de prácticas de Eduentry en <strong>eduentry.ai/es</strong> está diseñado específicamente para cerrar esta brecha. Los estudiantes de 14 a 18 años completan una evaluación adaptativa de 34 preguntas que mide la preparación profesional en tres dimensiones que los empleadores identifican de manera consistente como las más críticas: comunicación, resolución de problemas y conciencia profesional. La evaluación tarda aproximadamente 20 minutos y produce un informe personalizado con un desglose de habilidades, una puntuación de preparación y oportunidades adaptadas al perfil del estudiante.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Por qué la evaluación importa para la colocación:</strong> La paradoja de la experiencia laboral es bien conocida: los empleadores quieren candidatos con experiencia, pero alguien tiene que ser el primero en darles esa oportunidad. Una puntuación de evaluación verificada rompe este círculo. Proporciona a los empleadores evidencia objetiva del potencial del estudiante antes de cualquier entrevista, aumentando significativamente las tasas de respuesta cuando los estudiantes contactan directamente con empresas.
        </Callout>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los resultados de PISA 2025 hacen que este tipo de evaluación sea más relevante, no menos. En un entorno donde los sistemas educativos están fallando de manera medible en desarrollar las habilidades que los empleadores más buscan, poder demostrar de forma verificable que un estudiante sí las tiene — o está en camino de desarrollarlas — se convierte en una ventaja competitiva real.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Las habilidades que importarán en la era de la IA</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El hallazgo de PISA 2025 sobre el uso de IA — que los estudiantes que la utilizan para tareas escolares obtienen significativamente peores resultados — merece una reflexión cuidadosa. No dice que la IA sea mala. Dice que reemplazar el pensamiento con IA durante el aprendizaje impide el desarrollo de las habilidades cognitivas que el pensamiento ejercita.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Esto tiene implicaciones directas para cómo los jóvenes deben prepararse para un mercado laboral cada vez más automatizado. La pregunta no es si usar IA o no usarla — es cuándo usarla y para qué. Los trabajadores que añaden más valor en un mercado laboral con IA son los que pueden hacer lo que la IA no puede: navegar la ambigüedad, gestionar relaciones humanas complejas, ejercer juicio contextual en situaciones nuevas y generar confianza en entornos donde las decisiones tienen consecuencias reales.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Estas son exactamente las habilidades que la experiencia laboral temprana desarrolla más directamente. Un estudiante que ha trabajado en un entorno profesional real sabe lo que significa tomar una decisión con información incompleta y vivir con las consecuencias. Sabe cómo gestionar una relación difícil con un compañero. Sabe cómo comunicar una idea a alguien que no tiene el contexto que tú tienes. Estas habilidades son irreemplazables por la IA — y están en declive según PISA 2025.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Juicio contextual:</strong> la capacidad de aplicar conocimiento a situaciones nuevas y ambiguas — lo que PISA mide como transferencia y lo que los empleadores llaman &ldquo;pensamiento crítico aplicado&rdquo;.</Check>
          <Check><strong>Gestión de relaciones:</strong> trabajar con personas que tienen diferentes objetivos, estilos de comunicación y niveles de autoridad — una habilidad que solo se desarrolla en entornos reales con dinámicas reales.</Check>
          <Check><strong>Comunicación persuasiva:</strong> no solo transmitir información, sino convencer, negociar y adaptar el mensaje a diferentes audiencias.</Check>
          <Check><strong>Adaptabilidad ante la incertidumbre:</strong> mantener la efectividad cuando el contexto cambia, los planes fallan y las prioridades se reordenan — la competencia que los sistemas educativos más fallan en desarrollar según todos los datos disponibles.</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          La ironía final de PISA 2025 es que el estudio documenta un declive en las habilidades más difíciles de automatizar — pensamiento crítico, comprensión profunda, razonamiento sobre evidencia — en el momento preciso en que estas habilidades se vuelven más valiosas. Los estudiantes que salen de este informe con más urgencia para desarrollar experiencia en el mundo real, no menos, son los que estarán mejor posicionados para prosperar en la economía que los espera.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Conclusión: de los datos a la acción</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025 documenta una crisis real en el rendimiento educativo global. Pero los mismos datos que describen el problema también apuntan hacia las soluciones. Los sistemas que mejor rinden — Singapur, Estonia, Japón — comparten características que van más allá del currículo: altas expectativas combinadas con apoyo real, culturas que valoran el aprendizaje profundo sobre el rendimiento superficial, y transiciones más fluidas entre la educación y el mundo laboral.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para las familias que no pueden cambiar el sistema educativo de su país, pero sí pueden actuar individualmente, la conclusión práctica es clara: la experiencia laboral temprana — estructurada, reflexiva y comenzada en la ventana de 14 a 16 años — es la intervención más eficaz disponible para desarrollar exactamente las habilidades que PISA 2025 muestra que están en declive. No como sustituto de la educación formal, sino como su complemento más poderoso.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Los estudiantes que entren al mercado laboral de 2030 con experiencia real, habilidades aplicadas verificadas y la capacidad de pensar en entornos ambiguos tendrán una ventaja que ningún dato de PISA puede quitarles. El momento de empezar a construir esa ventaja es ahora — antes de los 16, no después de los 18.
        </p>
      </section>
    </>
  ),

  'pisa-que-es-resultados-2025-exito-profesional': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Llevo más de veinte años trabajando con estudiantes. En ese tiempo he observado algo constante: las familias siguen muy de cerca las notas del colegio, pero raramente saben dónde se sitúa su hijo en comparación con el resto del mundo. PISA existe precisamente para responder esa pregunta — y las respuestas no siempre son cómodas.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Este artículo no pretende asustar a nadie. Pero como educador tengo la obligación de ser honesto: hay una distancia real entre lo que los sistemas educativos enseñan y lo que PISA mide. Y esa distancia, si se ignora, tiene consecuencias profesionales concretas. Verla con claridad es el primer paso para cerrarla.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué es PISA?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA son las siglas de <em>Programme for International Student Assessment</em> — Programa para la Evaluación Internacional de Alumnos. Es una evaluación diseñada y coordinada por la OCDE (Organización para la Cooperación y el Desarrollo Económicos) que se aplica cada tres años en 91 países a estudiantes de 15 años. Participan aproximadamente 690.000 jóvenes por ciclo, seleccionados mediante muestras representativas de cada sistema educativo.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Lo que distingue a PISA de un examen ordinario es su enfoque: no mide lo que los estudiantes han memorizado, sino su capacidad para <em>aplicar</em> ese conocimiento a situaciones del mundo real. Un problema de matemáticas PISA no pregunta cuánto es 327 × 14; pregunta cómo calcular el coste más eficiente de un trayecto en tren usando una tarifa con tramos. Un ejercicio de lectura no pide resumir un texto literario; pide evaluar la credibilidad de dos fuentes contradictorias sobre un tema científico.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA mide tres dominios principales: matemáticas, comprensión lectora y ciencias. En el ciclo de 2025 se incorporó un cuarto dominio: la resolución de problemas computacionales, que refleja la creciente demanda del mercado laboral de pensamiento algorítmico y manejo de entornos digitales.
        </p>
        <Callout>
          <strong className="text-indigo-900">Nota importante:</strong> PISA no evalúa a estudiantes individuales. Trabaja con muestras representativas para comparar sistemas educativos nacionales. Ningún niño obtiene un &quot;resultado PISA&quot; oficial — aunque sí es posible estimar dónde se situaría si lo hiciera, como explicaremos más adelante.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué es PISA 2025?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025 es el ciclo más reciente de la evaluación. Los estudiantes fueron evaluados durante el curso 2024–2025 y los resultados se publicaron en 2026. A nivel global, los datos muestran una tendencia preocupante: las puntuaciones medias de la OCDE en lectura y matemáticas han descendido respecto a ciclos anteriores. La caída acumulada desde 2015 supera los 20 puntos en ambas materias — una diferencia equivalente a casi un año completo de aprendizaje.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los sistemas educativos de Asia Oriental continúan liderando con claridad: Singapur, Japón y Corea del Sur ocupan de forma consistente los primeros puestos en matemáticas, lectura y ciencias. La distancia entre estos países y la media de la OCDE se ha ampliado en 2025.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La novedad más relevante de este ciclo es la incorporación de la resolución de problemas computacionales. Los resultados en este dominio revelan diferencias significativas entre países — y una señal clara sobre cuáles sistemas están preparando a sus estudiantes para la economía digital y cuáles no.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Lectura</strong> — La media OCDE ha descendido respecto a 2022. El 69% de los estudiantes alcanza el Nivel 2 (mínimo de competencia). Uno de cada tres está por debajo.</Check>
          <Check><strong>Matemáticas</strong> — El 65% de los estudiantes OCDE alcanza el Nivel 2. Aproximadamente uno de cada tres queda por debajo del mínimo funcional.</Check>
          <Bullet><strong>Resolución de problemas computacionales</strong> — Dominio nuevo en 2025. Diferencias muy marcadas entre países. Los sistemas con menor integración digital acusan el gap de forma especialmente visible.</Bullet>
          <Bullet><strong>Alto rendimiento (Nivel 5–6)</strong> — Solo el 8% de los estudiantes OCDE en matemáticas. La competitividad global en este segmento está muy concentrada en Asia Oriental.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Existe PISA 2026?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          No. No existe PISA 2026. La confusión es comprensible y muy frecuente: los resultados de PISA 2025 se publicaron en 2026, lo que lleva a mucha gente a buscar &quot;PISA 2026&quot; creyendo que es el ciclo más reciente.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA sigue un ciclo trienal: PISA 2019, PISA 2022, PISA 2025. El próximo ciclo será <strong>PISA 2028</strong>, con resultados previstos para 2029. Si tu hijo tiene hoy entre 12 y 15 años, será parte de la cohorte evaluada en ese ciclo — o habrá ya terminado el instituto cuando se publiquen los resultados. La ventana para influir en su preparación está abierta ahora.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">PISA y éxito profesional: el vínculo que nadie explica</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Cuando digo que el rendimiento en PISA está vinculado con el éxito profesional, no lo digo de forma intuitiva. Lo digo a partir de los datos — y el vínculo es más preciso de lo que podría esperarse.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La clave está en lo que PISA mide: no memorización de contenidos, sino <em>aplicación de conocimiento a contextos nuevos</em>. Compara esa definición con lo que dicen los empleadores que más les falta en los jóvenes recién graduados: pensamiento analítico, capacidad de resolver problemas ambiguos, comprensión de información compleja, razonamiento sobre evidencia. Son la misma lista.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La investigación de la OCDE muestra de forma consistente que los países con puntuaciones PISA más altas presentan también mayor productividad laboral por hora trabajada y mejores salarios medios ajustados por poder adquisitivo. La correlación no es perfecta — intervienen muchos factores — pero la tendencia es robusta y se mantiene cuando se controla por otros indicadores.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El Nivel 2 de PISA — considerado el umbral mínimo de competencia — define a un estudiante que &quot;puede interpretar y reconocer, sin instrucciones directas, cómo una situación simple puede representarse matemáticamente.&quot; Cuando leo esa definición pienso siempre en el mercado laboral: gestionar un presupuesto, leer un contrato, interpretar un gráfico de ventas. Nivel 2 es el mínimo para sobrevivir profesionalmente — y los empleos más interesantes exigen mucho más.
        </p>
        <Callout>
          <strong className="text-indigo-900">La señal más preocupante de 2025:</strong> La resolución de problemas computacionales. En un mercado laboral donde la IA está asumiendo las tareas más mecánicas, la capacidad de pensar algorítmicamente — diseñar procesos, interpretar datos, entender cómo funcionan los sistemas digitales — se convierte en un diferenciador fundamental. Los sistemas educativos que no desarrollan esta competencia están poniendo a sus estudiantes en desventaja para los empleos que existirán en 2030.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que realmente me preocupa</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los datos de PISA 2025 que más me preocupan no son los titulares sobre el descenso de la media. Son los percentiles internos.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En matemáticas, la media OCDE de estudiantes que alcanza el Nivel 2 —el mínimo funcional— es el 65%. Eso significa que aproximadamente uno de cada tres estudiantes de 15 años en los países de la OCDE no puede realizar operaciones matemáticas básicas aplicadas a situaciones cotidianas. No es un problema marginal; es estructural.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En el extremo opuesto, solo el 8% de los estudiantes alcanza el Nivel 5 o 6 en matemáticas — los niveles desde los que se puede competir en los sectores más exigentes del mercado laboral global. La concentración de este talento en Asia Oriental no es una anomalía estadística; es el resultado de sistemas educativos que priorizan sistemáticamente la aplicación del conocimiento.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Y aquí está la paradoja central que veo en mi trabajo cotidiano: los colegios enseñan conocimiento, pero no siempre enseñan a <em>usar</em> ese conocimiento. Los exámenes tradicionales recompensan la reproducción fiel del contenido. PISA recompensa la transferencia. El mercado laboral, como PISA, recompensa la transferencia — y el sistema educativo, en muchos países, sigue optimizando para la reproducción.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿En qué posición mundial estaría tu hijo si hubiera hecho PISA?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA no evalúa estudiantes individuales: trabaja con muestras representativas a nivel nacional. Esto significa que tu hijo nunca tendrá un &quot;resultado PISA&quot; oficial. Pero es una pregunta legítima y, con las herramientas adecuadas, respondible: <em>si hubiera participado, ¿en qué percentil global se situaría?</em>
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para responderla es necesario usar la misma metodología que PISA: la Teoría de Respuesta al Ítem (TRI o IRT en inglés). La TRI es un sistema de medición adaptativo que ajusta las preguntas en tiempo real según las respuestas del estudiante, permitiendo posicionar con precisión tanto a los estudiantes muy por debajo como muy por encima de la media en la misma escala internacional.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La evaluación académica de Eduentry está construida exactamente sobre esta metodología. Para niños de 6 a 17 años, presenta preguntas adaptativas en matemáticas, comprensión lectora y razonamiento; al final genera una puntuación estandarizada alineada con la escala internacional de PISA. El resultado no dice dónde está tu hijo respecto a su clase — dice dónde está respecto a los 690.000 estudiantes evaluados en 91 países.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Cómo leer la puntuación:</strong> Una puntuación de 100 equivale a la media internacional. 115 corresponde aproximadamente al percentil 84 global (top 16%). 130 corresponde aproximadamente al percentil 98 (top 2%). La nota del boletín escolar mira hacia adentro — hacia el aula. Esta evaluación mira hacia afuera — hacia el mundo.
        </Callout>
        <p className="text-gray-700 leading-relaxed mb-4">
          La evaluación dura menos de una hora, es completamente gratuita y no requiere registro previo. Los resultados incluyen puntuaciones por dominio y comparativa en percentil global.
        </p>
        <div className="mt-6 mb-2">
          <a href="/es#academica" className="inline-flex items-center gap-2 bg-[#4F46E5] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#4338CA] transition-colors">
            Descubre dónde se sitúa tu hijo — gratis
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo desarrollar lo que mide PISA</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          A las familias siempre les digo lo mismo: no hay que preparar a un hijo para PISA haciendo simulacros de PISA. Las competencias que evalúa —aplicar conocimiento a contextos nuevos, razonar sobre evidencia, resolver problemas con información incompleta— se desarrollan en entornos reales, no en libros de ejercicios.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El entorno más poderoso para desarrollar esas competencias es la experiencia laboral real. Un estudiante que pasa cuatro semanas trabajando en una empresa está practicando exactamente lo que PISA mide: gestionar tareas con instrucciones ambiguas, interpretar información de múltiples fuentes, comunicar ideas a personas con diferentes niveles de conocimiento, tomar decisiones con datos incompletos. El contexto escolar no puede simular esto de forma efectiva.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Comprensión lectora aplicada</strong> — Leer un correo de un cliente, interpretar un brief, resumir una reunión. Se aprende en clase; se consolida en el trabajo.</Bullet>
          <Bullet><strong>Razonamiento matemático</strong> — Analizar datos de ventas, calcular márgenes, comparar presupuestos. Los números cobran significado cuando tienen consecuencias reales.</Bullet>
          <Bullet><strong>Resolución de problemas</strong> — Enfrentarse a una situación no prevista, buscar alternativas, decidir bajo incertidumbre. Solo se practica en entornos con consecuencias reales.</Bullet>
          <Bullet><strong>Pensamiento computacional</strong> — Entender procesos, interpretar datos, usar herramientas digitales con criterio. La brecha más preocupante de PISA 2025 se cierra aquí.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Si quieres que tu hijo desarrolle las competencias que PISA mide — y que el mercado laboral exige — las prácticas tempranas son la intervención más directa disponible. Para estudiantes de 14 a 17 años, el programa de prácticas de Eduentry está diseñado específicamente para conectar el aprendizaje escolar con el mundo profesional real.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Recomendación práctica:</strong> La experiencia laboral estructurada antes de los 17 años no compite con el estudio académico — lo complementa. Los estudiantes que han trabajado en entornos profesionales entienden <em>para qué</em> sirve lo que aprenden en clase. Esa conexión es el catalizador más potente del aprendizaje profundo. Puedes explorar el programa de prácticas en{' '}
          <a href="https://eduentry.ai/es" className="text-indigo-600 underline hover:text-indigo-800">eduentry.ai/es</a>.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Conclusión</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          PISA 2025 documenta una realidad que los educadores llevamos años observando en el aula: los sistemas educativos enseñan bien los contenidos, pero tienen dificultades para desarrollar la capacidad de aplicarlos. Esa brecha importa — no como abstracción estadística, sino porque define la diferencia entre un joven que entra al mercado laboral con herramientas funcionales y uno que entra con conocimiento sin anclar.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Las familias que comprenden esto tienen una ventaja real: pueden actuar antes de que la brecha sea costosa. Conocer dónde se sitúa tu hijo en la escala internacional, desarrollar las competencias que el mercado valora, y conectar el aprendizaje académico con experiencia profesional real — esas tres cosas juntas son la preparación más sólida para 2030. Y las tres están al alcance ahora, mientras la ventana sigue abierta.
        </p>
      </section>
    </>
  ),


  'what-is-a-standardised-score': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Si tu hijo ha realizado recientemente una prueba de admisión selectiva — el examen 11+ en el Reino Unido, el CAT4 en el colegio, o una evaluación diagnóstica online — es probable que hayas recibido un informe con una puntuación estandarizada junto al porcentaje de respuestas correctas. La mayoría de los padres ignoran la puntuación estandarizada y se fijan solo en el porcentaje. Es un error.
      </p>
      <p className="text-gray-700 leading-relaxed">
        La puntuación estandarizada es la medida que importa para comparar a tu hijo con otros niños de su misma edad — y es la que utilizan los colegios selectivos, los programas de superdotados y las comisiones de becas para tomar decisiones de admisión.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué es exactamente una puntuación estandarizada?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Una puntuación estandarizada es un número que muestra cómo rindió tu hijo en comparación con un grupo de referencia grande de niños de la misma edad — no como un porcentaje de preguntas correctas, sino como una posición dentro de la distribución de resultados de su grupo de edad.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La mayoría de las evaluaciones educativas estandarizadas — incluyendo el 11+ del Reino Unido, el CAT4, el CogAT y el NWEA MAP — presentan sus resultados en una escala con una media de 100 y una desviación típica de 15. Esto significa que una puntuación de 115 siempre tiene el mismo significado, independientemente del test concreto o de su dificultad.
        </p>
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-indigo-50 rounded-xl p-5 text-center">
            <div className="text-3xl font-bold text-indigo-700 mb-1">100</div>
            <div className="text-sm text-indigo-600 font-medium">Media (promedio)</div>
            <div className="text-xs text-gray-500 mt-1">Percentil 50</div>
          </div>
          <div className="bg-indigo-50 rounded-xl p-5 text-center">
            <div className="text-3xl font-bold text-indigo-700 mb-1">15</div>
            <div className="text-sm text-indigo-600 font-medium">Desviación típica</div>
            <div className="text-xs text-gray-500 mt-1">la unidad de dispersión</div>
          </div>
          <div className="bg-indigo-50 rounded-xl p-5 text-center">
            <div className="text-3xl font-bold text-indigo-700 mb-1">68%</div>
            <div className="text-sm text-indigo-600 font-medium">Puntuación entre 85–115</div>
            <div className="text-xs text-gray-500 mt-1">dentro de una desviación típica</div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El problema con las puntuaciones brutas</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Una puntuación bruta — por ejemplo, 43 de 60 — solo te dice una cosa: tu hijo respondió correctamente el 72% de las preguntas en este test concreto este día concreto. No te dice si el test era fácil o difícil. No te dice cómo rindieron otros niños de la misma edad. No te dice si ese 72% representa un buen o mal resultado para un niño de esa edad.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Una puntuación estandarizada transforma esa puntuación bruta en un número que tiene en cuenta la edad, la dificultad del test y el rendimiento de la población de referencia. Dos niños que responden correctamente 43 de 60 preguntas pueden recibir puntuaciones estandarizadas muy diferentes si uno tiene 18 meses más que el otro, o si realizaron tests de distinta dificultad. La puntuación estandarizada los pone en igualdad de condiciones.
        </p>
        <Callout>
          <strong className="text-indigo-900">Clave para padres:</strong> Para acceder a colegios selectivos, programas de altas capacidades o becas académicas, los comités de admisión utilizan puntuaciones estandarizadas — no porcentajes de respuestas correctas. Entender esta escala es el primer paso para interpretar los resultados de tu hijo correctamente.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Tabla de interpretación: qué significa cada rango</h2>
        <div className="rounded-xl border border-gray-100 overflow-hidden mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Rango de puntuación</th>
                <th className="text-left p-4 font-semibold text-gray-700">Clasificación</th>
                <th className="text-left p-4 font-semibold text-gray-700">Percentil aprox.</th>
                <th className="text-left p-4 font-semibold text-gray-700">% de la población</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['130+', 'Muy superior', 'Top 2%', '~2%'],
                ['120–129', 'Superior', '91º–98º', '~7%'],
                ['110–119', 'Por encima de la media', '75º–91º', '~16%'],
                ['95–109', 'Media', '37º–63º', '~25%'],
                ['85–94', 'Por debajo de la media', '16º–36º', '~16%'],
                ['70–84', 'Bajo / Necesita apoyo', '2º–15º', '~14%'],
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
        <p className="text-gray-700 leading-relaxed">
          Una propiedad importante de esta escala: como la desviación típica es 15, cada paso de 15 puntos representa exactamente una desviación típica. Una puntuación de 115 (una desviación típica por encima de la media) equivale aproximadamente al percentil 84. Una puntuación de 130 (dos desviaciones típicas por encima de la media) equivale al percentil 98. Estas relaciones son constantes en todos los tests que usan esta escala.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué es el percentil y cómo se interpreta?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El percentil es la forma más intuitiva de interpretar una puntuación estandarizada. El percentil de tu hijo te dice qué porcentaje de niños de su misma edad rindió peor que él. Un percentil 84 significa que tu hijo rindió mejor que el 84% de los niños de su edad — y peor que el 16% restante.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Hay dos errores frecuentes al interpretar percentiles. Primero: el percentil 50 no es un resultado malo — significa exactamente la media, mejor que la mitad y peor que la otra mitad. Segundo: el percentil no es lo mismo que el porcentaje de respuestas correctas. Un niño que responde el 70% de las preguntas puede estar en el percentil 85 si el test era difícil, o en el percentil 30 si el test era fácil.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-gray-700 mb-4">
          {[
            ['Puntuación 130', 'Percentil 98', 'Top 2% de niños de la misma edad'],
            ['Puntuación 120', 'Percentil 91', 'Top 9%'],
            ['Puntuación 115', 'Percentil 84', 'Rango competitivo para colegios selectivos'],
            ['Puntuación 110', 'Percentil 75', 'Por encima de la media'],
            ['Puntuación 100', 'Percentil 50', 'Exactamente la media'],
            ['Puntuación 90', 'Percentil 25', 'Por debajo de la media'],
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
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La puntuación estandarizada según la edad (SAS)</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El SAS (Standardised Age Score) es el formato específico de puntuación estandarizada que utiliza GL Assessment en el examen 11+ del Reino Unido. Introduce un ajuste adicional: la edad exacta del niño en meses en el momento del test.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Esto importa porque los niños que realizan el 11+ en septiembre del año 6 tienen edades que oscilan entre aproximadamente los 10 años y 2 meses y los 11 años y 1 mes — una diferencia de desarrollo significativa a esta edad. El SAS compara a cada niño solo con otros nacidos en el mismo rango de meses. Un niño nacido en agosto que responde 43 preguntas correctamente puede recibir un SAS más alto que un niño nacido en septiembre que también acertó 43, porque el baremo se establece en relación con los niños nacidos en agosto.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Para familias hispanohablantes en el Reino Unido:</strong> Si tu hijo nació entre junio y agosto, no te alarmes si un compañero nacido en septiembre parece rendir mejor en los ensayos. El SAS corrige esta diferencia. Lo que importa es el rendimiento de tu hijo en relación con niños nacidos en el mismo rango de meses.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué hacer con la puntuación de tu hijo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Cuando recibas una puntuación estandarizada, lo más importante es no interpretarla como una característica fija de tu hijo. Una puntuación en el percentil 65 hoy no significa que seguirá en el percentil 65 dentro de 12 meses. Las puntuaciones estandarizadas a estas edades responden genuinamente a la preparación específica — especialmente en razonamiento verbal y matemáticas.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Usa la puntuación de forma diagnóstica. Un niño que puntúa por debajo de 95 en razonamiento verbal y por encima de 115 en matemáticas necesita un plan de preparación completamente diferente al de un niño que puntúa 108 en todas las materias. El percentil te dice dónde está. El desglose por materia te dice en qué trabajar.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Repite la evaluación cada 3–4 meses para medir el progreso real. La variación mes a mes es en gran parte ruido estadístico. Un intervalo de 3–4 meses permite que los cambios reales en el rendimiento se reflejen en la puntuación. Para familias que se preparan para el{' '}
          <Link href="/es/blog/requisitos-escuelas-selectivas-uk-2026" className="text-indigo-600 hover:underline">
            ingreso en escuelas selectivas en el Reino Unido
          </Link>, conocer la puntuación estandarizada actual es el punto de partida de cualquier estrategia de preparación efectiva.
        </p>
      </section>
    </>
  ),

  'nwea-map-scores-explained': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Si tu hijo estudia en un colegio estadounidense o en un colegio internacional que utiliza el sistema educativo norteamericano, es probable que hayas recibido un informe con una puntuación RIT y un percentil del test NWEA MAP. La mayoría de los padres — especialmente los de familias hispanohablantes recién llegadas a Estados Unidos — no saben qué significan estos números. Esta guía lo explica con claridad.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué es el test NWEA MAP Growth?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          NWEA MAP Growth (Measures of Academic Progress) es un test de rendimiento académico adaptativo desarrollado por la Northwest Evaluation Association. Lo utilizan más de 9 millones de estudiantes en colegios de EE. UU. de kínder a 12.º grado, y mide Lectura, Matemáticas, Uso del Lenguaje y Ciencias.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          A diferencia de los tests fijos, el MAP se adapta en tiempo real: cada pregunta se ajusta al nivel de tu hijo basándose en su respuesta anterior. Esto significa que el test siempre está calibrado con precisión — sin preguntas demasiado fáciles ni demasiado difíciles para el nivel del niño.
        </p>
        <p className="text-gray-700 leading-relaxed">
          La mayoría de los colegios administran el MAP dos o tres veces al año — generalmente en otoño, invierno y primavera. Esto permite no solo ver dónde está tu hijo ahora, sino también qué tan rápido está progresando, que es a menudo la información más útil para entender su trayectoria académica.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué es la puntuación RIT?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La puntuación que produce el MAP Growth se llama puntuación RIT (abreviatura de Rasch Unit). No es un porcentaje ni un equivalente de nivel escolar. Es una posición en una escala de intervalos iguales que abarca todo el currículo de kínder a 12.º grado.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un alumno típico de kínder empieza el año con una puntuación RIT de Matemáticas media de {mathRit('K', 50)}. Al final de 5.º grado, la media es de {mathRit(5, 50, 'spring')}. La escala es continua y coherente: una puntuación RIT de 210 en Matemáticas significa el mismo nivel de conocimiento matemático tanto si corresponde a un alumno de 4.º grado como a uno de 2.º grado.
        </p>
        <Callout>
          <strong className="text-indigo-900">La clave sobre las puntuaciones RIT:</strong> Como la escala es coherente en todos los cursos, puedes comparar directamente la puntuación RIT de tu hijo con las normas de su nivel — y ver no solo si está al nivel esperado, sino cuánto por encima o por debajo. Un alumno de 3.º grado con un RIT de Matemáticas de 220 está rindiendo a un nivel entre la media de 7.º y la de 8.º grado.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Puntuaciones RIT de referencia por curso</h2>
        <p className="text-gray-700 leading-relaxed mb-5">
          La siguiente tabla muestra las normas nacionales de NWEA de 2025: las puntuaciones RIT medias de los estudiantes estadounidenses al inicio de cada curso, más lo que representa un rendimiento sólido (aproximadamente el percentil 75). Para consultar una puntuación concreta, utiliza nuestra{' '}
          <Link href="/tools/nwea-rit-calculator" className="text-indigo-600 hover:underline font-medium">calculadora interactiva de puntuaciones RIT NWEA</Link>.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-4">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Curso</th>
                <th className="text-left p-4 font-semibold text-gray-700">Matemáticas (media)</th>
                <th className="text-left p-4 font-semibold text-gray-700">Matemáticas (perc. 75)</th>
                <th className="text-left p-4 font-semibold text-gray-700">Lectura (media)</th>
                <th className="text-left p-4 font-semibold text-gray-700">Lectura (perc. 75)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Kínder (otoño)', ...fallAverageAnd75thCells('K')],
                ['1.º grado (otoño)', ...fallAverageAnd75thCells('1')],
                ['2.º grado (otoño)', ...fallAverageAnd75thCells('2')],
                ['3.º grado (otoño)', ...fallAverageAnd75thCells('3')],
                ['4.º grado (otoño)', ...fallAverageAnd75thCells('4')],
                ['5.º grado (otoño)', ...fallAverageAnd75thCells('5')],
                ['6.º grado (otoño)', ...fallAverageAnd75thCells('6')],
                ['7.º grado (otoño)', ...fallAverageAnd75thCells('7')],
                ['8.º grado (otoño)', ...fallAverageAnd75thCells('8')],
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
        <p className="text-sm text-gray-500">Fuente: <a href={MAP_NORMS_SOURCE.url} target="_blank" rel="noopener noreferrer" className="hover:underline">NWEA 2025 MAP Growth norms</a>.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Percentil vs. RIT: ¿cuál es la diferencia?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El informe MAP de tu hijo muestra tanto una puntuación RIT como un percentil. Miden cosas relacionadas pero distintas.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La <strong>puntuación RIT</strong> es una medida absoluta — te dice dónde está tu hijo en el continuo de conocimientos de kínder a 12.º grado, independientemente del curso. Un RIT de 215 en Matemáticas siempre significa el mismo nivel de comprensión matemática.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El <strong>percentil</strong> es una medida relativa — compara la puntuación RIT de tu hijo con el grupo de normas nacionales de estudiantes del mismo curso en el mismo momento del año escolar. Un niño de 5.º grado con un RIT de Matemáticas de 220 está aproximadamente en el percentil 80 de 5.º grado.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Ambas son útiles, pero para preguntas distintas. Usa el RIT para entender el nivel de contenido que tu hijo está listo para aprender a continuación. Usa el percentil para entender cómo se compara con sus compañeros. Para la identificación de altas capacidades, el percentil es la métrica más utilizada. Para más información sobre cómo las puntuaciones MAP se relacionan con los{' '}
          <Link href="/es/blog/guia-evaluacion-programas-superdotados" className="text-indigo-600 hover:underline">
            programas de superdotados
          </Link>, consulta nuestra guía completa.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Entender el crecimiento</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Una de las características más valiosas del MAP es el seguimiento del crecimiento. El crecimiento típico en RIT de Matemáticas de otoño a primavera:
        </p>
        <ul className="space-y-2 mb-4">
          <Bullet><strong>Cursos K–2:</strong> aproximadamente 15–17 puntos RIT en Matemáticas, de otoño a primavera (crecimiento rápido en lectura y numeración tempranas)</Bullet>
          <Bullet><strong>Cursos 3–5:</strong> aproximadamente 10–15 puntos RIT (el crecimiento se ralentiza a medida que el contenido se vuelve más complejo)</Bullet>
          <Bullet><strong>Cursos 6–8:</strong> aproximadamente 7–10 puntos RIT (el crecimiento se ralentiza significativamente en la escuela media)</Bullet>
          <Bullet><strong>Cursos 9–12:</strong> aproximadamente 3–5 puntos RIT (cerca del techo de la escala para estudiantes avanzados)</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Un niño que crece más que estas normas típicas — que gana 12 puntos RIT en Matemáticas cuando la media es 7 — muestra un crecimiento acelerado. Un niño que solo gana 2 puntos en un año en que 7 es lo típico puede necesitar apoyo adicional en esa materia, aunque su puntuación absoluta aún esté por encima de la media del nivel escolar.
        </p>
      </section>

      <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">¿Quieres saber cómo se sitúa tu hijo a nivel mundial?</p>
          <p className="text-sm text-gray-600">Nuestra evaluación adaptativa compara a tu hijo con sus pares internacionales — con los mismos estándares rigurosos que MAP, PISA y GCSE — en menos de una hora.</p>
        </div>
        <a
          href="/es/potencial-de-tu-hijo"
          className="shrink-0 inline-block bg-indigo-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-indigo-700 transition-colors text-center"
        >
          Ver el potencial de tu hijo →
        </a>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Puntuaciones MAP altas e identificación de altas capacidades</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          En muchos distritos escolares de EE. UU., una puntuación MAP Growth alta es uno de los principales indicadores que activa una derivación para evaluación de altas capacidades. Los umbrales habituales son el percentil 90 o 95 en una o más materias. Si la puntuación MAP de tu hijo está en ese rango o por encima, merece la pena preguntar explícitamente al colegio si es adecuada una derivación para evaluación.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Si tu hijo puntúa en el percentil 95 o superior en MAP, está rindiendo a un nivel significativamente por encima de sus compañeros de curso. Para una descripción completa de cómo funciona ese proceso de evaluación y qué otros tests se usan junto al MAP, consulta nuestra{' '}
          <Link href="/es/blog/guia-evaluacion-programas-superdotados" className="text-indigo-600 hover:underline">
            guía de evaluación para programas de superdotados
          </Link>.
        </p>
      </section>
    </>
  ),

  'gifted-program-testing-guide': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Los programas para alumnos con altas capacidades son algunos de los recursos educativos más buscados en los sistemas escolares de Estados Unidos y cada vez más en colegios internacionales de España y Latinoamérica. El proceso de identificación puede resultar confuso para las familias que lo afrontan por primera vez — especialmente para las familias hispanohablantes que navegan un sistema diferente al que conocen. Esta guía explica cómo funcionan estos programas, qué tests se usan, qué puntuaciones se necesitan y cómo preparar a tu hijo de forma efectiva.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué es un programa para alumnos superdotados?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un programa para alumnos con altas capacidades (en inglés, <em>gifted program</em> o GT program) es una modalidad educativa estructurada para niños identificados como académicamente avanzados o cognitivamente excepcionales, generalmente a través de tests de aptitud y rendimiento como el CogAT, WISC-V, OLSAT o NWEA MAP. En Estados Unidos, la identificación se realiza a nivel de distrito escolar y generalmente requiere alcanzar umbrales en el 2–5% superior en múltiples criterios — no solo un resultado en un test.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En España y Latinoamérica, los sistemas de identificación y atención a altas capacidades varían mucho por región. En España, la identificación oficial suele realizarla el departamento de orientación del colegio, y el acceso a programas de enriquecimiento depende tanto de la normativa autonómica como de los recursos del centro. En el contexto internacional, las evaluaciones estandarizadas como las que usa Eduentry ofrecen una medida comparable a nivel global.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los programas GT existen en varios formatos:
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {[
            { type: 'Enriquecimiento por grupos de extracción', desc: 'Los alumnos permanecen en su clase ordinaria pero salen para recibir instrucción especializada GT un número determinado de horas semanales. El formato más habitual en educación primaria.' },
            { type: 'Clase GT diferenciada', desc: 'Una clase o agrupación GT dedicada dentro de un colegio convencional, donde los alumnos identificados pasan toda la jornada escolar juntos. Más intensiva en la separación del alumnado general.' },
            { type: 'Colegio o magnet GT', desc: 'Un centro dedicado exclusivamente a alumnos con altas capacidades, que normalmente requiere solicitud y test de admisión separados. La entrada suele ser la más competitiva y exige las puntuaciones más altas.' },
            { type: 'Servicios GT dentro de la educación general', desc: 'Algunos distritos ofrecen enriquecimiento a través de instrucción diferenciada en vez de una agrupación separada. La identificación se produce igualmente pero no resulta en una designación GT formal.' },
          ].map(({ type, desc }) => (
            <div key={type} className="border border-gray-100 rounded-xl p-5">
              <div className="font-semibold text-gray-900 mb-2">{type}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Principales tests de identificación</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los distintos distritos y colegios utilizan evaluaciones diferentes. Estos son los tests que tu hijo tiene más probabilidades de encontrar:
        </p>
        <div className="space-y-5">
          {[
            {
              name: 'CogAT (Cognitive Abilities Test)',
              publisher: 'Riverside Insights',
              detail: 'El test de screening de superdotados administrado en grupo más utilizado en EE. UU. Mide razonamiento verbal (analogías de palabras, completar oraciones, clasificación verbal), razonamiento cuantitativo (analogías numéricas, series de números) y razonamiento no verbal (matrices de figuras, plegado de papel, clasificación de figuras). Para elegibilidad GT, la mayoría de los distritos requieren una puntuación compuesta en el percentil 95 o superior.',
            },
            {
              name: 'NWEA MAP Growth',
              publisher: 'Northwest Evaluation Association',
              detail: 'Test de rendimiento académico adaptativo que mide Lectura, Matemáticas, Uso del Lenguaje y Ciencias. Las puntuaciones se informan como puntuaciones RIT. El MAP se usa ampliamente para derivaciones de enriquecimiento e identificación GT en muchos distritos. Una puntuación en el percentil 95 o superior en una materia específica a menudo activa la derivación GT en distritos que usan MAP como herramienta principal.',
            },
            {
              name: 'WISC-V (Wechsler Intelligence Scale for Children)',
              publisher: 'Pearson',
              detail: 'Una evaluación de CI administrada individualmente por un psicólogo escolar o clínico autorizado. Produce un CI de Escala Completa (FSIQ) y varias puntuaciones compuestas. No puede prepararse de la misma manera que los tests de rendimiento. La mayoría de los programas GT requieren un FSIQ ≥ 130 (percentil 98 o superior) para la identificación más rigurosa.',
            },
            {
              name: 'OLSAT (Otis-Lennon School Ability Test)',
              publisher: 'NCS Pearson',
              detail: 'Usado principalmente en el programa de Superdotados y Dotados de Nueva York y algunos otros distritos. Mide razonamiento verbal y no verbal. El programa GT de NYC históricamente ha requerido una puntuación compuesta en el percentil 97 o superior para programas de todo el distrito, y en el percentil 99 o superior para los programas de toda la ciudad.',
            },
            {
              name: 'NNAT (Naglieri Nonverbal Ability Test)',
              publisher: 'Pearson',
              detail: 'Test de razonamiento no verbal que usa matrices de patrones abstractos. Se usa frecuentemente junto al OLSAT o CogAT. Las puntuaciones son independientes del idioma, lo que lo hace útil para la población de estudiantes de inglés como segunda lengua — especialmente relevante para familias hispanohablantes recién llegadas.',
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
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué puntuación necesita tu hijo?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El umbral varía significativamente según el tipo de programa y el distrito. Como guía general:
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100 mb-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Tipo de programa</th>
                <th className="text-left p-4 font-semibold text-gray-700">Umbral de percentil típico</th>
                <th className="text-left p-4 font-semibold text-gray-700">Puntuación estandarizada equivalente</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Enriquecimiento por extracción (distrito típico)', 'Percentil 90–95', '120–125'],
                ['Clase GT diferenciada', 'Percentil 95–97', '125–128'],
                ['Colegio magnet GT competitivo', 'Percentil 97–99', '128–135'],
                ['GT de Nueva York (programa de toda la ciudad)', 'Percentil 99 o superior', '135+'],
                ['Altamente superdotados / tipo Davidson Academy', 'Percentil 99,9', '145+'],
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
          <strong className="text-indigo-900">Importante:</strong> Muchos distritos usan criterios múltiples — las puntuaciones del test son una entrada, no la única. Algunos niños que no alcanzan el umbral numérico por poco son colocados en programas GT basándose en valoraciones del profesor, evidencia de portfolio u otros criterios. Si tu hijo está en el límite, vale la pena solicitar una reunión con el coordinador GT para entender el panorama completo.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo preparar a tu hijo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La preparación para los tests de superdotados es un tema matizado. Las evaluaciones de CI como el WISC-V no son entrenables de forma significativa — miden capacidad cognitiva, no conocimiento aprendido. Intentar "preparar" al niño para el WISC-V es poco probable que ayude y puede contraproducir si el niño se pone ansioso ante un test para el que no puede estudiar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El CogAT, el NNAT y el OLSAT responden más a la preparación — porque evalúan habilidades de razonamiento influidas por la exposición y la práctica. Los niños que han practicado razonamiento matricial, completar patrones y analogías verbales rendirán mejor en estas pruebas que los niños que las encuentran por primera vez.
        </p>
        <ul className="space-y-4 mb-4">
          <Check><strong>Comienza con un diagnóstico.</strong> Usa una evaluación estandarizada gratuita (como Eduentry) para establecer el percentil actual de tu hijo antes de invertir en materiales de preparación. Esto te dice cuánto dista del umbral objetivo y si la identificación GT es un objetivo realista a corto plazo.</Check>
          <Check><strong>Practica el formato específico del test.</strong> Diferentes tests usan diferentes formatos de preguntas. Las analogías verbales del CogAT se ven diferentes a las preguntas matriciales del NNAT. Usa materiales de práctica oficiales para el test específico que usa tu distrito.</Check>
          <Check><strong>Desarrolla las habilidades subyacentes a largo plazo.</strong> La lectura amplia (para vocabulario y batería verbal), los puzzles matemáticos (para la batería cuantitativa) y los puzzles espaciales como Lego, tangrams y ajedrez (para la batería no verbal) desarrollan las habilidades subyacentes que alimentan el rendimiento en los tests. Estos son más efectivos a un horizonte de 12 meses que un atiborramiento intensivo en las 4 semanas previas al test.</Check>
          <Check><strong>Practica en ordenador.</strong> La mayoría de los tests actuales de screening de superdotados se administran por ordenador. Los niños que solo han practicado en papel a veces tienen dificultades con el tiempo y la interfaz de los tests digitales.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Si tu hijo no clasifica</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          No clasificar para un programa GT no significa que tu hijo no sea inteligente, curioso o capaz de un rendimiento académico excepcional. La identificación GT a los 5 o 7 años es una instantánea del rendimiento de un niño en tests específicos en un momento concreto — no es un techo permanente.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Muchos niños que no califican inicialmente para programas GT a los 6 o 7 años califican en la reevaluación a los 8 o 9. Concéntrate en desarrollar las habilidades subyacentes y el amor por el aprendizaje — las puntuaciones seguirán. Para una guía práctica sobre cómo preparar esas habilidades de forma sistemática, consulta nuestra{' '}
          <Link href="/es/blog/como-preparar-prueba-superdotados" className="text-indigo-600 hover:underline">
            guía para preparar los tests de superdotados
          </Link>, y para más información sobre cómo las puntuaciones NWEA MAP influyen en las derivaciones para GT, consulta nuestra{' '}
          <Link href="/es/blog/puntuaciones-nwea-map-explicadas" className="text-indigo-600 hover:underline">
            guía de puntuaciones MAP
          </Link>.
        </p>
      </section>
    </>
  ),

  'grammar-school-entry-requirements-2026': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        "¿Qué puntuación necesita mi hijo?" es la primera pregunta de toda familia que se prepara para el 11+ en el Reino Unido. La respuesta honesta es: depende de la zona, del colegio concreto y de lo competitiva que sea la cohorte de ese año. Pero existen referencias claras — y esta guía las recoge todas. Para familias hispanohablantes en el Reino Unido, entender el sistema de escuelas selectivas y los umbrales de puntuación es fundamental antes de iniciar cualquier preparación.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo funciona la selección en las grammar schools</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las grammar schools (escuelas selectivas estatales) en Inglaterra están autorizadas legalmente para seleccionar a todo su alumnado por capacidad académica en virtud de la School Standards and Framework Act 1998. Esto las diferencia de todos los demás colegios estatales, que deben admitir sin selección por capacidad. La mayoría de las grammar schools utilizan el examen 11+ — realizado en septiembre u octubre del Year 6 — como instrumento principal de selección.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un niño que supera la nota de corte formal del colegio queda inscrito en el "registro selectivo". Estar en el registro selectivo es necesario pero no suficiente para obtener plaza. Los colegios con más solicitudes que plazas — que son la mayoría en zonas competitivas — clasifican después a los aspirantes selectivos por criterios secundarios: niños en acogida, hermanos ya matriculados y proximidad al colegio.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Por eso las familias en zonas competitivas — especialmente Londres — deben entender que la nota de corte y la puntuación competitiva son dos números diferentes. La nota de corte es el suelo mínimo. La puntuación competitiva es la que realmente asegura plaza en un colegio concreto con exceso de solicitudes.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué organismos examinadores se utilizan?</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { board: 'GL Assessment', areas: 'Kent, Essex, Hertfordshire, mayoría de colegios individuales', notes: 'Produce una Puntuación Estandarizada según la Edad (SAS), ajustada por edad en meses. Evalúa Razonamiento Verbal, Razonamiento No Verbal, Inglés y Matemáticas en pruebas separadas. El formato de 11+ más utilizado en Inglaterra.' },
            { board: 'CEM (Universidad de Durham)', areas: 'Buckinghamshire, algunos colegios de Birmingham', notes: 'Produce una puntuación estandarizada según la edad. Las preguntas combinan aptitud verbal, razonamiento numérico y razonamiento espacial sin etiquetarlos por materia. Es deliberadamente más difícil de preparar con los ejercicios estándar de razonamiento verbal.' },
            { board: 'ISEB Common Pre-Test', areas: 'Colegios independientes y algunas academias selectivas', notes: 'Evalúa Inglés, Matemáticas, Razonamiento Verbal y No Verbal por separado. Se usa tanto para el ingreso a los 11 como a los 13 años en colegios independientes. Formato adaptativo por ordenador.' },
            { board: 'Exámenes propios del colegio', areas: 'Fundación King Edward\'s (Birmingham), algunos colegios de Londres', notes: 'Redactados por el propio colegio. Típicamente evalúan Inglés y Matemáticas a un nivel significativamente por encima del Currículo Nacional. Más difíciles de preparar porque no hay materiales oficiales de práctica.' },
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
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Puntuaciones de referencia por zona — 2026</h2>
        <p className="text-gray-700 leading-relaxed mb-5">
          Los siguientes rangos son orientativos, basados en las notas de corte típicas y los niveles históricos de competencia. Las notas de corte individuales de cada colegio cambian año a año según la cohorte. Consulta siempre directamente la política de admisiones publicada por tu colegio objetivo.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Zona</th>
                <th className="text-left p-4 font-semibold text-gray-700">Organismo examinador</th>
                <th className="text-left p-4 font-semibold text-gray-700">SAS objetivo</th>
                <th className="text-left p-4 font-semibold text-gray-700">Notas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Kent', 'GL Assessment', '115–121', '32 grammar schools. Las notas de corte varían por colegio y localidad. Judd y Tonbridge Grammar son de los más competitivos.'],
                ['Buckinghamshire', 'CEM', '118+', '13 colegios. Condado totalmente selectivo. El test es más difícil de preparar que los ejercicios estándar de GL Assessment.'],
                ['Londres (Barnet)', 'GL Assessment', '121–132', 'QE Boys y Henrietta Barnett se encuentran entre los colegios estatales más selectivos de Inglaterra.'],
                ['Londres (Sutton)', 'GL Assessment', '118–125', 'Nonsuch, Wallington, Wilson\'s, Sutton Grammar. El consorcio de Sutton comparte un test.'],
                ['Birmingham (Fundación KE)', 'Exámenes propios', '119+', 'Los colegios de la Fundación King Edward\'s son muy selectivos con exámenes propios de Inglés y Matemáticas.'],
                ['Essex', 'GL Assessment', '112–118', 'Colchester Royal Grammar, Westcliff High. Menor competencia que Londres o Kent.'],
                ['Hertfordshire', 'GL Assessment', '111–115', 'Dame Alice Owen\'s, Watford Grammar. La distancia es un factor clave en caso de empate.'],
                ['Gloucestershire', 'GL Assessment', '113–118', 'El Pate\'s Grammar es el más selectivo. Los cuatro colegios usan GL Assessment.'],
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
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué se considera una puntuación competitiva?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Existe una distinción importante entre superar el 11+ y ser competitivo para obtener plaza. Superar el examen — puntuar por encima de la nota de corte formal — significa que el niño es académicamente apto para la educación en una grammar school. Ser competitivo significa puntuar lo suficientemente alto para asegurar realmente una plaza en un colegio concreto con exceso de solicitudes, dados los criterios secundarios.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En zonas menos competitivas (partes de Essex, Hertfordshire, Gloucestershire), superar el examen y ser competitivo son prácticamente lo mismo. En zonas muy competitivas (Londres, los mejores colegios de Kent, Buckinghamshire), la puntuación competitiva es significativamente más alta que la nota de corte publicada. En el Queen Elizabeth's Boys, por ejemplo, la nota de corte puede ser SAS 111, pero el aspirante mediano al que se le ofrece plaza puntúa más cerca de 127–130.
        </p>
        <Callout color="amber">
          <strong className="text-amber-900">Para familias hispanohablantes en el Reino Unido:</strong> Si te estás planteando solicitar plaza en una grammar school de Londres, ten en cuenta que la distancia al colegio es un criterio de desempate determinante. Muchos niños con puntuaciones en el rango 121–126 no consiguen plaza en colegios del Barnet o Sutton sencillamente porque niños con puntuaciones de 127–130 viven más cerca.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La zona fronteriza</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La mayoría de los colegios operan una banda fronteriza informal — típicamente 2–4 puntos SAS a cada lado de la nota de corte publicada. Los niños que caen dentro de esta banda son considerados "limítrofes" y pueden obtener plaza a través del proceso normal de criterios secundarios (hermanos, distancia) si viven suficientemente cerca del colegio.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Estar en la zona fronteriza no es lo mismo que suspender. Muchos niños en este rango obtienen plaza en su colegio de primera opción porque sus criterios secundarios son fuertes. Vale la pena investigar el criterio de distancia de cada colegio objetivo: algunos colegios publican datos sobre la distancia máxima a la que se ofreció plaza en el año anterior.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El proceso de apelación</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Si a tu hijo no se le ofrece plaza en una grammar school para la que realizó el 11+, tienes derecho a recurrir. Las apelaciones son escuchadas por un panel independiente y pueden prosperar por dos motivos: que la autoridad de admisiones cometió un error al aplicar sus criterios publicados, o que los intereses del niño en asistir al colegio superan el interés del colegio en limitar el tamaño de las clases.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En la práctica, las apelaciones en grammar schools son más difíciles de ganar que en colegios no selectivos porque el colegio puede argumentar legítimamente que la puntuación del niño significa que no es adecuado para el currículo. Sin embargo, las apelaciones pueden prosperar — especialmente cuando hay evidencia convincente de que el resultado no fue representativo de la verdadera capacidad del niño: por ejemplo, si estuvo enfermo el día del examen y puede aportar justificante médico.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Para entender mejor la escala de puntuaciones y lo que significa cada resultado, consulta nuestra{' '}
          <Link href="/es/blog/que-es-una-puntuacion-estandarizada" className="text-indigo-600 hover:underline">
            guía sobre puntuaciones estandarizadas
          </Link>.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Seguir Leyendo</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { href: '/es/blog/que-es-el-examen-11-plus-guia-completa', tag: 'Guía', title: '¿Qué es el Examen 11+?' },
            { href: '/es/blog/como-prepararse-para-el-11-plus', tag: 'Guía', title: 'Cómo Prepararse para el 11+' },
            { href: '/es/blog/que-es-una-puntuacion-estandarizada', tag: 'Guía', title: '¿Qué es una Puntuación Estandarizada?' },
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
        Pocos aspectos de la educación generan más ansiedad entre los padres que un test de identificación para programas de superdotados. La presión por rendir bien, combinada con el panorama complejo de los diferentes tests que usan los distintos distritos, hace que la preparación parezca abrumadora — especialmente para familias hispanohablantes que navegan un sistema diferente al que conocen. Esta guía clarifica qué miden realmente los tests de superdotados, cuáles responden a la preparación y cuáles no, y qué aspecto tiene un plan de preparación realista y efectivo en casa.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué miden realmente los tests de superdotados</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          No todos los tests de superdotados miden lo mismo, y esto importa enormemente para saber cómo enfocar la preparación. En términos generales, los tests usados para la identificación GT se dividen en dos categorías:
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="border border-gray-100 rounded-xl p-5">
            <div className="font-semibold text-gray-900 mb-2">Tests de capacidad cognitiva</div>
            <p className="text-sm text-gray-500 leading-relaxed mb-3">Tests como el WISC-V, Stanford-Binet y Woodcock-Johnson miden la inteligencia fluida — la capacidad de razonar de forma abstracta, mantener información en la memoria de trabajo y resolver problemas nuevos sin apoyarse en conocimiento previo. Se acercan más a los tests de CI.</p>
            <div className="text-xs font-semibold text-amber-700 bg-amber-50 rounded-lg px-3 py-2">Respuesta limitada a la preparación — la mejora solo es posible a través de la familiaridad y la reducción de la ansiedad</div>
          </div>
          <div className="border border-gray-100 rounded-xl p-5">
            <div className="font-semibold text-gray-900 mb-2">Tests de razonamiento académico</div>
            <p className="text-sm text-gray-500 leading-relaxed mb-3">Tests como el CogAT, NNAT, OLSAT y MAP Growth miden habilidades de razonamiento influidas tanto por la capacidad innata como por el conocimiento acumulado. No son tests de CI puros — la exposición previa a analogías, series numéricas y matrices genuinamente importa.</p>
            <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2">Respuesta moderada a la preparación — la práctica específica produce mejoras reales</div>
          </div>
        </div>
        <p className="text-gray-700 leading-relaxed">
          Entender qué tipo de test usa tu distrito determina cuánta y qué clase de preparación tiene sentido. Si tu hijo será evaluado con el WISC-V, la gestión de la ansiedad y la familiaridad con el proceso de evaluación son más importantes que el trabajo de contenido. Si tu hijo realizará el CogAT o el NNAT, la práctica estructurada con los formatos específicos de preguntas producirá una mejora genuina en la puntuación.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Paso 1: Obtén un diagnóstico antes de hacer nada más</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Antes de comprar cualquier material de preparación, realiza una evaluación estandarizada gratuita para entender dónde está tu hijo actualmente. Esto cumple dos propósitos: te dice cuánto dista tu hijo del umbral objetivo (y si la identificación GT es un objetivo realista a corto plazo), e identifica qué materias específicas necesitan más trabajo.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry abarca razonamiento verbal, razonamiento no verbal, inglés y matemáticas — los mismos dominios que evalúan el CogAT y el NWEA MAP — y produce una puntuación estandarizada en la misma escala (media 100, DT 15) que usan la mayoría de las evaluaciones de superdotados en EE. UU. Un niño que puntúa 120 en Eduentry (percentil 84) y necesita alcanzar el percentil 95 (SAS ~125) tiene una brecha medible que cerrar en un horizonte de preparación realista de 6–12 meses.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Regla general:</strong> Un niño que ya está en el percentil 90 o superior en un diagnóstico puede aspirar razonablemente a alcanzar el percentil 95 o superior con 6 meses de preparación específica. Un niño en el percentil 70 que aspira al percentil 99 o superior requerido por los programas más competitivos tiene pocas probabilidades de cerrar esa brecha solo con preparación.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Paso 2: Conoce exactamente qué test realizará tu hijo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los distintos tests requieren preparaciones completamente diferentes. Usar materiales de preparación del CogAT cuando tu hijo en realidad va a realizar el NNAT no es útil — y puede inducirte a error sobre su preparación.
        </p>
        <div className="space-y-4">
          {[
            {
              test: 'CogAT (Cognitive Abilities Test)',
              battery: 'Verbal, Cuantitativa, No Verbal',
              prepApproach: 'Batería verbal: vocabulario, analogías de palabras, completar oraciones. Batería cuantitativa: series numéricas, construcción de ecuaciones, analogías numéricas. Batería no verbal: matrices de figuras, plegado de papel, clasificación de figuras. Usa materiales de práctica oficiales del CogAT (Riverside Insights) o libros recomendados por el editor.',
            },
            {
              test: 'NNAT (Naglieri Nonverbal Ability Test)',
              battery: 'Solo no verbal (matrices de patrones)',
              prepApproach: 'Practica la completar patrones visuales, series de figuras y razonamiento espacial. Los libros y aplicaciones centrados en el razonamiento matricial abstracto son directamente relevantes. El NNAT es 100% no verbal — no hay componente verbal ni matemático para preparar.',
            },
            {
              test: 'OLSAT (Otis-Lennon School Ability Test)',
              battery: 'Verbal y No Verbal',
              prepApproach: 'Sección verbal: seguir instrucciones, antónimos, ordenar oraciones, selección lógica. Sección no verbal: series de patrones, inferencia numérica, razonamiento figural. La sección verbal del OLSAT es notablemente diferente de la del CogAT — prepárate con materiales específicos del OLSAT.',
            },
            {
              test: 'WISC-V (Wechsler Intelligence Scale)',
              battery: 'ICV, IVE, IRF, IMT, IVP',
              prepApproach: 'El WISC-V es administrado individualmente por un psicólogo y mide la capacidad cognitiva subyacente. No se recomienda la preparación formal — puede aumentar la ansiedad sin mejorar el rendimiento. Céntrate en asegurarte de que tu hijo esté bien descansado, cómodo con el entorno de evaluación y que entienda qué esperar del proceso.',
            },
          ].map(({ test, battery, prepApproach }) => (
            <div key={test} className="border border-gray-100 rounded-xl p-5">
              <div className="font-bold text-gray-900 mb-0.5">{test}</div>
              <div className="text-xs font-medium text-indigo-600 mb-3">Baterías: {battery}</div>
              <p className="text-sm text-gray-600 leading-relaxed">{prepApproach}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Paso 3: Desarrolla habilidades subyacentes a lo largo del tiempo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para los tests que responden a la preparación (CogAT, NNAT, OLSAT), la preparación más efectiva trabaja en un horizonte de 6–18 meses desarrollando las habilidades cognitivas subyacentes — no memorizando formatos de preguntas en las últimas 4 semanas.
        </p>
        <div className="space-y-5">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Para el rendimiento en la batería verbal</h3>
            <p className="text-gray-700 leading-relaxed">
              La lectura amplia es la palanca más poderosa. Los niños que leen ampliamente a través de ficción, no ficción y textos complejos desde una edad temprana desarrollan vocabulario, razonamiento analógico y comprensión a nivel de oración que alimentan directamente el rendimiento en la batería verbal. La lectura diaria durante 20–30 minutos, mantenida de forma constante, supera cualquier programa de tarjetas de vocabulario a un horizonte de 12 meses. Para las familias hispanohablantes: fomentar la lectura tanto en español como en inglés potencia el desarrollo del vocabulario en ambos idiomas.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Para el rendimiento en la batería cuantitativa</h3>
            <p className="text-gray-700 leading-relaxed">
              La batería cuantitativa evalúa el razonamiento matemático, no el cálculo. El cálculo mental diario, los libros de puzzles numéricos (como KenKen, Sudoku y hojas de trabajo de series numéricas) y los juegos matemáticos que requieren deducción lógica desarrollan las habilidades de razonamiento cuantitativo que evalúa el CogAT. Los juegos de mesa matemáticos — Blokus, SET, Sequence, Prime Climb — son especialmente efectivos porque desarrollan el razonamiento en un entorno motivador y sin presión.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Para el rendimiento en la batería no verbal/espacial</h3>
            <p className="text-gray-700 leading-relaxed">
              Las habilidades de razonamiento espacial se desarrollan a través de la manipulación práctica de objetos físicos y visuales. Lego (especialmente los sets técnicos complejos), puzzles de tangrams, juguetes de formas 3D, ajedrez, origami y actividades de patrones visuales desarrollan el razonamiento espacial. Estas actividades son especialmente efectivas para los niños más pequeños (5–9 años) cuyas habilidades espaciales aún están desarrollándose rápidamente.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Paso 4: Practica en condiciones reales</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los tests de superdotados se administran en entornos desconocidos — a menudo una oficina del colegio o una sala de evaluación — bajo condiciones cronometradas, con un adulto que el niño puede no conocer. Los niños pequeños en particular pueden rendir significativamente por debajo de su nivel cuando el entorno de evaluación les resulta nuevo. Reducir la novedad del entorno y el formato es una de las estrategias de preparación más efectivas.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Practica el formato específico al que se enfrentará tu hijo — en ordenador si el test se administra por ordenador, en papel si es en papel. Siéntate con tu hijo durante unas sesiones para establecer la comodidad con la práctica cronometrada, y luego pasa a la práctica independiente con tiempo real.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Para los niños muy pequeños (4–6 años), la gestión de la ansiedad es la preparación más importante de todas. Un niño tranquilo, bien descansado y seguro de sí mismo superará de forma constante su preparación ansiosa el día del test. Enfatiza que el test son "puzzles divertidos" y que no hay un resultado correcto o incorrecto — es solo una oportunidad para que el colegio entienda cómo funciona su mente. Para más información sobre los programas de superdotados y los umbrales de puntuación, consulta nuestra{' '}
          <Link href="/es/blog/guia-evaluacion-programas-superdotados" className="text-indigo-600 hover:underline">
            guía completa de evaluación para programas de superdotados
          </Link>.
        </p>
      </section>
    </>
  ),

  'understanding-child-strengths-weaknesses-high-school': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        La transición de la ESO al bachillerato es uno de los momentos más determinantes en la trayectoria académica de un joven. A los 15 o 16 años, el alumno debe elegir una modalidad —ciencias, humanidades y ciencias sociales, o artes— que orientará sus estudios superiores y, en gran medida, su futuro profesional. Y sin embargo, la inmensa mayoría de las familias afrontan esa decisión armadas únicamente con boletines de notas: documentos que reflejan el rendimiento relativo dentro de una clase concreta, en un centro concreto, con los compañeros y los docentes concretos de ese año. Las notas son útiles, pero revelan menos de lo que prometen. Ocultan sistemáticamente el perfil cognitivo subyacente del alumno —sus aptitudes naturales, sus genuinas fortalezas y las áreas donde el esfuerzo produce rendimientos decrecientes— que es exactamente la información que se necesita para tomar una buena decisión de modalidad y construir una estrategia de preparación efectiva para el bachillerato y, más adelante, para la EvAU/EBAU.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Por qué la transición al bachillerato es un momento decisivo?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La investigación educativa ha documentado de forma consistente que las brechas de rendimiento entre alumnos no se distribuyen de manera uniforme a lo largo de la escolarización: tienden a ampliarse en los puntos de transición. El mecanismo subyacente es lo que los investigadores denominan el <em>efecto Mateo</em>, tomado de la parábola bíblica: quienes ya tienen más recursos cognitivos, motivacionales y sociales los aprovechan mejor en los momentos de mayor exigencia, mientras que quienes llegan con déficits previos no identificados los ven agravarse bajo la presión adicional. El bachillerato es, por diseño, más exigente que la ESO: mayor carga conceptual, mayor autonomía esperada, menor andamiaje por parte del docente. Es el entorno ideal para que un perfil cognitivo no diagnosticado se convierta en un obstáculo.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En el contexto español, la elección de modalidad añade una dimensión estratégica que no existe en sistemas con currículos más flexibles. Escoger ciencias supone comprometerse con itinerarios de matemáticas, física y química que requieren un razonamiento numérico y espacial sólido; escoger humanidades y ciencias sociales implica una carga alta de razonamiento verbal, comprensión lectora compleja y argumentación escrita. Elegir mal —no por falta de interés, sino por desconocimiento del propio perfil cognitivo— puede significar dos años de bachillerato en constante dificultad, una EvAU con materias para las que el alumno no tiene aptitud natural, y una elección universitaria construida sobre cimientos incorrectos.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La identificación temprana del perfil cognitivo —antes de que se produzcan los fallos, no como respuesta a ellos— es la intervención más eficiente disponible. Las familias latinoamericanas reconocerán una dinámica análoga en el paso de la secundaria a la preparatoria o bachillerato en sistemas como el mexicano: el mismo momento de ramificación curricular, la misma ausencia de datos cognitivos, y las mismas consecuencias de una orientación basada en percepciones en lugar de en evidencias.
        </p>
        <Callout>
          <strong className="text-indigo-900">El coste de la intervención reactiva:</strong> Cuando las dificultades se identifican en segundo de bachillerato, el tiempo de corrección antes de la EvAU/EBAU es mínimo. La identificación en 3.º o 4.º de ESO deja entre uno y dos años para trabajar las áreas débiles, ajustar técnicas de estudio y elegir la modalidad con pleno conocimiento del perfil cognitivo del alumno.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué significa realmente «aptitud natural» — y qué no significa</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El concepto de aptitud cognitiva lleva décadas en el centro de uno de los debates más productivos —y más malinterpretados— de la psicología educativa. Aclarar qué significa y qué no significa es fundamental antes de hablar de perfiles cognitivos, porque los malentendidos en esta área generan decisiones pedagógicas dañinas en ambas direcciones.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El marco teórico más sólido para entender la aptitud cognitiva es el modelo de Cattell-Horn-Carroll (CHC), actualmente el consenso dominante en psicología cognitiva y la base de los principales instrumentos de evaluación (entre ellos el CogAT y el CAT4). El modelo CHC distingue, en su nivel más general, entre <strong>inteligencia fluida</strong> (<em>Gf</em>) e <strong>inteligencia cristalizada</strong> (<em>Gc</em>). La inteligencia fluida es la capacidad de razonar, resolver problemas nuevos e identificar patrones independientemente del conocimiento previo adquirido. La inteligencia cristalizada es el conjunto acumulado de conocimientos, vocabulario y habilidades aprendidas. Las notas escolares miden fundamentalmente inteligencia cristalizada —lo que el alumno ha aprendido y puede reproducir— con una contribución variable de inteligencia fluida según la materia y el tipo de evaluación. Las evaluaciones cognitivas miden principalmente inteligencia fluida, lo que las hace mucho más independientes del contexto escolar específico.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La teoría de las inteligencias múltiples de Gardner, que identifica distintos tipos de inteligencia —lingüística, lógico-matemática, espacial, musical, corporal-cinestésica, interpersonal, intrapersonal y naturalista—, ofrece un marco complementario útil para entender la variabilidad del perfil cognitivo, aunque su operacionalización en evaluaciones psicométricas rigurosas es más controvertida. Lo que sí captura con fidelidad es la intuición de que un alumno puede ser notablemente capaz en un dominio y mediocre en otro, y que estas diferencias son estables y tienen valor predictivo.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La contribución fundamental de Carol Dweck sobre la <em>mentalidad de crecimiento</em> (<em>growth mindset</em>) no contradice la realidad de las diferencias cognitivas individuales: las contextualiza. Dweck no afirma que todos los alumnos tengan la misma aptitud inicial; afirma que la creencia en la propia capacidad de mejorar produce más esfuerzo, y más esfuerzo produce mejores resultados. Lo que la investigación sobre mentalidad de crecimiento no respalda es la idea de que el esfuerzo compensa completamente las diferencias de aptitud en todos los dominios para todos los alumnos. Un alumno con baja aptitud espacial que trabaja duro en geometría mejorará; pero es improbable que alcance el rendimiento de un alumno con alta aptitud espacial que dedica el mismo esfuerzo. Reconocer esta realidad no es determinismo: es pedagogía honesta.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">La distinción clave:</strong> La aptitud cognitiva no es inmutable, pero tampoco es infinitamente maleable. El perfil cognitivo de un alumno indica dónde el esfuerzo producirá los mayores retornos, no un techo definitivo. La intervención educativa más eficaz trabaja con el perfil cognitivo, no contra él.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Los cuatro dominios cognitivos que predicen el éxito en el bachillerato</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las evaluaciones cognitivas con respaldo empírico sólido identifican cuatro dominios primarios cuyos niveles predicen el rendimiento académico diferencial en el bachillerato mejor que cualquier otro indicador disponible, incluidas las notas de ESO.
        </p>
        <ul className="space-y-6 mb-6">
          <Bullet>
            <strong>Razonamiento verbal.</strong> La capacidad de comprender, analizar y manipular el lenguaje a nivel abstracto: analogías, inferencias, comprensión de estructuras argumentativas, detección de inconsistencias lógicas en textos. El razonamiento verbal es el predictor más consistente del rendimiento en materias de humanidades —lengua y literatura, historia, filosofía, ciencias sociales— y en cualquier contexto de evaluación que requiera argumentación escrita extendida. En la EvAU, la mayoría de las pruebas de modalidad en humanidades tienen un componente verbal elevado. Un alumno con alta aptitud verbal puede compensar un conocimiento conceptual moderado con una exposición bien estructurada; uno con baja aptitud verbal encontrará sistemáticamente dificultades para comunicar lo que sabe de forma que puntúe bien.
          </Bullet>
          <Bullet>
            <strong>Razonamiento numérico y cuantitativo.</strong> La capacidad de razonar con cantidades, detectar relaciones matemáticas, aplicar operaciones a contextos nuevos y resolver problemas mediante inferencia lógica más que mediante cálculo memorizado. Es el predictor dominante del rendimiento en matemáticas, física, química y economía. Crucialmente, el razonamiento numérico se distingue de la competencia aritmética: un alumno puede calcular con fluidez y tener razonamiento cuantitativo mediocre, y viceversa. Un alumno con alta aptitud cuantitativa pero sin hábito de estudio en matemáticas puede recuperar terreno rápidamente con un trabajo estructurado; uno con baja aptitud cuantitativa que trabaja mucho puede alcanzar un rendimiento aceptable, pero raramente sobresaliente, y el esfuerzo necesario para mantenerlo es mucho mayor.
          </Bullet>
          <Bullet>
            <strong>Memoria de trabajo.</strong> La capacidad de mantener y manipular información en la mente simultáneamente mientras se realizan otras operaciones cognitivas. La memoria de trabajo es transversal a todas las materias: permite seguir un argumento complejo sin perder el hilo, realizar operaciones matemáticas en varios pasos, comprender textos con estructuras sintácticas densas y organizar composiciones escritas. Los alumnos con alta memoria de trabajo suelen destacar en situaciones de evaluación con alta densidad de información o bajo presión temporal. Los alumnos con memoria de trabajo reducida rinden sistemáticamente por debajo de su nivel de comprensión conceptual en situaciones de examen, especialmente cuando el formato no permite verificar información previa. Este perfil es frecuente en alumnos que «saben la materia» pero «se bloquean en los exámenes» —un patrón que merece intervención específica en técnicas de metacognición y gestión de la carga cognitiva.
          </Bullet>
          <Bullet>
            <strong>Razonamiento no verbal y espacial.</strong> La capacidad de manipular mentalmente figuras, detectar patrones visuales, rotar objetos en el espacio y razonar sobre relaciones geométricas sin recurrir al lenguaje. Es el dominio más independiente de la escolarización formal y, por tanto, el que mayor divergencia puede mostrar respecto a las notas escolares. Alta aptitud espacial predice rendimiento en física (especialmente mecánica y óptica), geometría, dibujo técnico, química orgánica y, más adelante, ingeniería, arquitectura, cirugía y disciplinas de diseño. Un alumno con alta aptitud espacial pero bajo rendimiento en otras materias frecuentemente lleva el sello de «vago» o «poco académico» en los boletines; en realidad puede tener un perfil cognitivo con alta especificidad que simplemente no está siendo aprovechado por el currículo estándar.
          </Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          El valor diagnóstico del perfil cognitivo está precisamente en la combinación de estos cuatro dominios, no en ninguno de ellos aislado. Un alumno con alta aptitud verbal y numérica, pero memoria de trabajo reducida y aptitud espacial moderada, tiene un perfil radicalmente diferente al de un alumno con aptitud espacial sobresaliente, razonamiento cuantitativo alto y aptitud verbal baja, aunque ambos puedan tener notas similares en 4.º de ESO.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Señales observables en casa y en el colegio</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Antes de recurrir a una evaluación formal, los padres y los tutores pueden observar indicadores comportamentales que señalan el perfil cognitivo probable de un alumno. Estas observaciones no sustituyen a la evaluación normativa —son ruidosas, dependen del observador y no producen rangos percentiles— pero orientan la interpretación de los resultados y ayudan a plantear preguntas mejores.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Indicadores de alta aptitud verbal:</strong> El alumno lee por placer; disfruta de los debates y argumenta con estructura espontánea; aprende idiomas con facilidad inusual; recuerda narrativas con detalle pero puede olvidar datos numéricos; escribe con fluidez y sin bloqueo inicial; tiene vocabulario notablemente rico para su edad; capta matices en el humor, la ironía y el sarcasmo antes que sus pares.</Check>
          <Check><strong>Indicadores de alta aptitud numérica:</strong> Detecta patrones numéricos de forma intuitiva (precios, estadísticas deportivas, secuencias); disfruta de juegos de estrategia y puzzles lógicos; resuelve problemas de matemáticas por vías alternativas sin haberlas aprendido; razona sobre probabilidades y estimaciones con precisión; se orienta bien con datos e infografías.</Check>
          <Check><strong>Indicadores de baja memoria de trabajo:</strong> Pierde el hilo en explicaciones largas; necesita que se repitan las instrucciones; comete errores en el último paso de procedimientos que domina conceptualmente; tiene dificultad para tomar notas mientras escucha; rinde sustancialmente peor bajo presión temporal que en tareas sin límite de tiempo.</Check>
          <Check><strong>Indicadores de alta aptitud espacial:</strong> Monta piezas mecánicas o de construcción sin instrucciones; se orienta con mapas mejor que sus pares; dibuja con perspectiva natural; aprecia la geometría más que el álgebra; tiene intuición para la física mecánica («sé cómo va a caer, aunque no sepa calcularlo»).</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          En el contexto español, un patrón especialmente frecuente es el alumno que obtiene notas medias en casi todas las materias pero destaca de forma llamativa en una o dos. Este perfil, que los docentes suelen describir como «irregular» o «inconsistente», frecuentemente corresponde a un alumno con un pico de aptitud cognitiva en un dominio específico que no está recibiendo suficiente desafío en esa área —y que está invirtiendo esfuerzo desproporcionado en mantener el nivel en las materias donde su aptitud natural es más baja.
        </p>
      </section>

      <section>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">Descubre cómo es un perfil cognitivo en la práctica</p>
            <p className="text-sm text-gray-600">Un ejemplo de informe de evaluación muestra exactamente cómo se desglosan las puntuaciones verbales, numéricas, de memoria de trabajo y espaciales — y qué significan para la preparación de tu hijo.</p>
          </div>
          <Link href="/es/informe-de-ejemplo" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Ver un informe de ejemplo
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por qué las notas son un mapa insuficiente</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El problema fundamental de las notas escolares como indicador de aptitud cognitiva no es que sean incorrectas —en su propio términos, reflejan razonablemente bien el rendimiento académico dentro del grupo clase— sino que son <em>relativas</em> donde la decisión requiere una medida <em>normativa</em>. Una nota de notable en matemáticas en un instituto con bajo rendimiento medio puede corresponder a un percentil 60 en una evaluación estandarizada nacional; en un instituto de alto rendimiento, puede equivaler al percentil 80. La misma nota numérica no indica la misma posición en la distribución real de aptitud.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Este fenómeno tiene nombre en la literatura psicológica: el <em>efecto big fish little pond</em> (pez grande en estanque pequeño), descrito por Herbert Marsh. Los alumnos con alta aptitud en entornos académicamente poco exigentes tienden a sobrevalorar su posición absoluta basándose en su comparación local. Cuando se encuentran en un entorno de mayor exigencia —como el bachillerato de ciencias en un centro con alta demanda, o las pruebas de la EvAU— la discrepancia entre su autoconcepto académico y su rendimiento real puede ser desorientadora. La dirección opuesta también existe: alumnos capaces en entornos muy exigentes que subestiman su nivel absoluto porque se comparan continuamente con sus pares de alto rendimiento.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las notas también son un mapa particularmente pobre para la identificación de necesidades educativas especiales (NEE) en el extremo superior. Los alumnos con altas capacidades no identificadas —cuyo perfil cognitivo está significativamente por encima de la media pero que no han sido evaluados formalmente— pueden pasar toda la ESO con notas de suficiente o bien simplemente porque el currículo no les exige lo suficiente para que su aptitud real sea visible. Según datos del Ministerio de Educación español, la tasa de identificación formal de altas capacidades en España se sitúa muy por debajo de la estimada estadísticamente, lo que sugiere que una parte significativa de este alumnado llega al bachillerato sin el andamiaje pedagógico adecuado a su perfil.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Los datos PISA añaden una dimensión internacional a este problema. España obtuvo en PISA 2022 una puntuación media de 474 en matemáticas, ligeramente por encima de la media OCDE de 472, pero con una dispersión interna significativa: el percentil 90 español se sitúa notablemente por debajo del percentil 90 de los sistemas de mayor rendimiento. Esto significa que un alumno en la cima de su clase en un centro español medio puede estar en una posición considerablemente más baja en la distribución global de lo que sus notas sugerirían.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Traducir el perfil cognitivo en un plan de preparación</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El valor de conocer el perfil cognitivo de un alumno no reside en la etiqueta diagnóstica sino en las decisiones concretas que hace posibles. Las tres más importantes en el período previo al bachillerato son la elección de modalidad, la adaptación de técnicas de estudio y la decisión de cuándo buscar apoyo especializado.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Elección de modalidad.</strong> Un perfil con alta aptitud verbal y cuantitativa, memoria de trabajo sólida y aptitud espacial moderada es compatible tanto con ciencias como con humanidades —la elección dependerá más de la motivación intrínseca y los intereses universitarios. Un perfil con aptitud cuantitativa y espacial muy alta pero razonamiento verbal más bajo apunta claramente hacia ciencias y, dentro de ellas, hacia las asignaturas con mayor componente analítico-formal. Un perfil inverso —alta aptitud verbal, baja cuantitativa— apunta hacia humanidades y ciencias sociales, donde el peso de la matemática es menor. Forzar una elección contraria al perfil cognitivo es posible, pero el coste en esfuerzo y en bienestar del alumno durante los dos años de bachillerato es significativamente mayor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Adaptación de técnicas de estudio.</strong> El perfil cognitivo informa directamente qué estrategias de aprendizaje serán más eficaces para cada alumno. Los alumnos con alta memoria de trabajo pueden tolerar métodos de estudio que exigen mantener múltiples elementos activos simultáneamente —resolución de problemas complejos, toma de notas en tiempo real—; los alumnos con memoria de trabajo reducida se benefician de externalizaciones sistemáticas: esquemas escritos, mapas conceptuales, tarjetas de repaso. La metacognición —la capacidad de un alumno para monitorizar y regular su propio proceso de aprendizaje— está estrechamente ligada a la conciencia del propio perfil cognitivo.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Cuándo buscar apoyo especializado.</strong> No toda dificultad académica requiere apoyo externo, pero algunas señales indican que la evaluación formal y, posiblemente, la intervención especializada son necesarias: discrepancias muy marcadas entre dominios cognitivos (por ejemplo, aptitud verbal muy alta con aptitud cuantitativa muy baja), patrones que sugieren dislexia, discalculia u otras dificultades específicas de aprendizaje, o perfiles de altas capacidades que no están siendo estimulados adecuadamente. En todos estos casos, contar con datos de una evaluación normativa rigurosa antes de la conversación con el equipo orientador del centro es enormemente útil.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que dice la investigación sobre la identificación temprana</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La evidencia sobre el valor de la identificación temprana del perfil cognitivo es robusta y consistente en distintos contextos educativos y culturales. John Hattie, en su síntesis de más de 1.400 metaanálisis sobre factores de rendimiento educativo (<em>Visible Learning</em>), identifica la retroalimentación basada en datos precisos sobre el propio nivel como uno de los factores de mayor tamaño del efecto (d = 0,73) en el rendimiento académico —muy por encima de la mayoría de intervenciones pedagógicas habituales. La condición es que la retroalimentación sea específica, normativa y accionable; un boletín de notas relativas cumple estas condiciones solo de forma parcial.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los estudios longitudinales sobre el valor predictivo de las evaluaciones cognitivas en la adolescencia temprana muestran que las puntuaciones en razonamiento verbal, cuantitativo y espacial obtenidas a los 13 años predicen con significativa precisión el rendimiento académico a los 18, la elección de especialización universitaria y, en menor medida, los resultados profesionales a largo plazo. Un estudio clásico del SMPY (Study of Mathematically Precocious Youth) de la Johns Hopkins University, con seguimiento de décadas, encontró que las diferencias en aptitud cuantitativa medidas en la adolescencia temprana predicen diferencias en publicaciones científicas, patentes y nivel salarial cuatro décadas después, con independencia del nivel educativo alcanzado.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Los datos PISA también son relevantes en este contexto. Los países que han implementado sistemas de orientación vocacional y académica basados en evaluaciones cognitivas normativas en lugar de en notas relativas —como Finlandia, donde la orientación formal comienza en la educación secundaria con herramientas estandarizadas— presentan sistemáticamente menores tasas de abandono escolar y mayor satisfacción con la elección de especialización universitaria en comparación con países donde la orientación depende exclusivamente del boletín de notas. La elección de modalidad de bachillerato informada por datos cognitivos, no solo por percepciones de rendimiento relativo, reduce el desajuste entre aptitud, motivación y exigencia curricular —el desajuste que está en la raíz de la mayoría de los abandonos y cambios de carrera en los primeros años universitarios.
        </p>
      </section>

      <section>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">Descubre el nivel real de tu hijo — gratis</p>
            <p className="text-sm text-gray-600">La evaluación adaptativa de Eduentry compara las capacidades verbales, numéricas y de razonamiento de tu hijo con las de sus pares internacionales. Menos de una hora. Sin registro.</p>
          </div>
          <Link href="https://eduentry.com/#academic" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Iniciar evaluación gratuita
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Guías relacionadas</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <Link href="/es/blog/como-se-compara-tu-hijo-a-nivel-mundial" className="block rounded-xl border border-gray-200 p-4 hover:border-indigo-300 hover:shadow-sm transition-all">
            <p className="font-semibold text-gray-900 text-sm mb-1">¿Cómo se compara tu hijo a nivel mundial?</p>
            <p className="text-xs text-gray-500">Guía para padres sobre benchmarks académicos internacionales</p>
          </Link>
          <Link href="/es/blog/que-es-una-puntuacion-estandarizada" className="block rounded-xl border border-gray-200 p-4 hover:border-indigo-300 hover:shadow-sm transition-all">
            <p className="font-semibold text-gray-900 text-sm mb-1">¿Qué es una puntuación estandarizada?</p>
            <p className="text-xs text-gray-500">Guía para padres sobre evaluación educativa</p>
          </Link>
          <Link href="/es/blog/pisa-2025-crisis-educativa-mundial-que-deben-saber-los-padres" className="block rounded-xl border border-gray-200 p-4 hover:border-indigo-300 hover:shadow-sm transition-all">
            <p className="font-semibold text-gray-900 text-sm mb-1">PISA 2025: Crisis Educativa Mundial</p>
            <p className="text-xs text-gray-500">Lo que todo padre necesita saber sobre los últimos resultados</p>
          </Link>
        </div>
      </section>
    </>
  ),

  '65-jobs-ai-cannot-automate': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Si hay una pregunta que ocupa a los padres de hoy más que cualquier otra cuando piensan en el futuro de sus hijos, es esta: ¿qué trabajos sobrevivirán a la inteligencia artificial? El Foro Económico Mundial publicó en 2025 su Informe sobre el Futuro del Empleo con una estimación que encendió todas las alarmas: el 40% de los empleos mundiales serán perturbados por la IA antes de 2030. Los titulares se escribieron solos, la ansiedad se extendió con rapidez y muchas familias empezaron a preguntarse si tenía sentido que sus hijos estudiasen cualquier cosa que una máquina pudiese hacer mejor.
      </p>
      <p className="text-gray-700 leading-relaxed">
        La inquietud es comprensible, pero los datos cuentan una historia más matizada — y, en varios aspectos importantes, más tranquilizadora. Porque la misma investigación que documenta el riesgo de automatización también identifica con precisión los empleos donde ese riesgo es cero. No aproximadamente cero, no bajo: exactamente cero coma cero por ciento según el análisis de probabilidad de automatización de la Oficina de Estadísticas Laborales de Estados Unidos. Son 65 profesiones que comparten una serie de características que la IA, por más sofisticada que sea, no puede replicar. Y la mayoría de ellas son precisamente los empleos mejor remunerados, más respetados y con mayor crecimiento proyectado del próximo decenio. Este artículo explica cuáles son, por qué son inmunes a la automatización y qué debería hacer un padre español hoy para orientar la trayectoria educativa de su hijo hacia ese horizonte.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Por qué la IA no puede reemplazar estos empleos?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La pregunta merece una respuesta honesta antes de enumerar los empleos. La inteligencia artificial es extraordinariamente capaz en un conjunto específico de tareas: procesar grandes volúmenes de datos estructurados, reconocer patrones en imágenes, generar texto coherente a partir de instrucciones, ejecutar procesos repetitivos con velocidad y precisión. Estas capacidades son reales y están transformando sectores enteros. Pero hay cuatro categorías de actividad humana donde la IA no solo es inferior, sino que carece de las condiciones para competir de manera significativa.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La primera es la <strong>inteligencia emocional genuina</strong>. La IA puede reconocer patrones lingüísticos asociados a emociones y generar respuestas que suenan empáticas. Pero la empatía clínica — la capacidad de un médico, un psiquiatra o una matrona de ajustar su comportamiento en tiempo real a la situación específica de un paciente concreto, de generar confianza en un momento de vulnerabilidad, de leer lo que no se dice — no es reproducible algorítmicamente. En el Sistema Nacional de Salud español, donde el vínculo entre el profesional y el paciente tiene un peso estructural enorme, esta diferencia importa.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La segunda categoría es la <strong>lectura del entorno físico en tiempo real</strong>. Un cirujano ortopédico, un bombero o un ingeniero civil que supervisa una estructura no están ejecutando un protocolo: están interpretando constantemente un entorno físico impredecible, tomando decisiones que afectan vidas en fracciones de segundo, adaptando sus respuestas a circunstancias que ningún modelo de entrenamiento ha anticipado exactamente. La robótica avanzada ha mejorado enormemente, pero la destreza física acoplada al juicio contextual sigue siendo un dominio humano.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La tercera es el <strong>trabajo creativo de alta variabilidad</strong>. Un coreógrafo, un diseñador de interiores o un arquitecto paisajista no repite soluciones: crea respuestas nuevas a problemas que tienen una dimensión estética, cultural y contextual que no se reduce a una función de optimización. La IA generativa produce resultados plausibles dentro de lo que ya existe; la creatividad profesional de alto nivel opera precisamente en la frontera de lo que no existe todavía.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La cuarta, y quizás la más subestimada, es la <strong>alta variabilidad diaria en las tareas</strong>. Los empleos más automatizables son los que tienen alta repetibilidad: la misma tarea, en el mismo contexto, con los mismos parámetros, día tras día. Los 65 empleos que examinamos en este artículo son estructuralmente distintos: cada día, cada paciente, cada emergencia, cada proyecto es fundamentalmente diferente del anterior. Esta variabilidad no es un fallo del sistema; es el núcleo mismo del trabajo.
        </p>
        <Callout color="indigo">
          <strong className="text-indigo-900">Dato clave:</strong> El Foro Económico Mundial estima que el 40% de los empleos mundiales serán perturbados por la IA para 2030. Sin embargo, 65 profesiones tienen una probabilidad de automatización del 0,0% según el análisis de la Oficina de Estadísticas Laborales de EE.UU. — y la mayoría pertenecen a los sectores con mayor crecimiento proyectado.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Los 65 empleos por categoría</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La clasificación que sigue recoge las 65 profesiones con probabilidad de automatización del 0,0% según los datos del BLS de EE.UU., agrupadas por sector. Para cada categoría se ofrece un análisis de por qué la IA no puede sustituirla y, donde los datos lo permiten, cifras de crecimiento proyectado.
        </p>

        <h3 className="text-xl font-bold text-gray-800 mb-3 mt-6">Salud (33 profesiones)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          La sanidad concentra la mayor parte de los empleos inmunes a la automatización por una razón que va más allá de la complejidad técnica: la práctica clínica es fundamentalmente un acto de relación humana. El diagnóstico, el tratamiento y el cuidado ocurren en el contexto de una interacción entre dos personas donde la confianza, la comunicación y el juicio clínico matizado son inseparables del resultado terapéutico. La IA puede analizar una imagen de resonancia magnética con precisión notable; no puede sostener la mano de un paciente que acaba de recibir un diagnóstico difícil, explicarle sus opciones con claridad y sensibilidad, y tomar una decisión terapéutica que incorpore sus valores, su historia y su contexto familiar. Todo eso lo hace el profesional sanitario — y es irreemplazable.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En el contexto español, el Sistema Nacional de Salud (SNS) es uno de los empleadores de mayor tamaño del país y uno de los más estables. Las proyecciones de la Oficina de Estadísticas Laborales de EE.UU. para los enfermeros practicantes indican un crecimiento del 40% entre 2024 y 2034, la tasa de expansión más alta de cualquier profesión en esta categoría. El envejecimiento de la población española —con una de las esperanzas de vida más altas de Europa— garantiza una demanda estructural creciente de estos profesionales durante décadas.
        </p>
        <ul className="space-y-2 mb-4 list-disc list-inside text-gray-700">
          <li>Enfermeros Practicantes</li>
          <li>Asistentes Médicos</li>
          <li>Profesores de Enfermería</li>
          <li>Consejeros de Salud Mental</li>
          <li>Terapeutas Ocupacionales</li>
          <li>Ortesistas y Protesistas</li>
          <li>Matronas</li>
          <li>Fisioterapeutas</li>
          <li>Terapeutas de Arte</li>
          <li>Musicoterapeutas</li>
          <li>Trabajadores Sociales (Salud Mental)</li>
          <li>Trabajadores Sociales (Salud)</li>
          <li>Dermatólogos</li>
          <li>Psiquiatras</li>
          <li>Neurólogos</li>
          <li>Enfermeros Psiquiátricos Avanzados</li>
          <li>Enfermeros Especialistas Clínicos</li>
          <li>Enfermeros de Cuidados Intensivos</li>
          <li>Paramédicos</li>
          <li>Técnicos de Emergencias Médicas</li>
          <li>Cirujanos Maxilofaciales</li>
          <li>Cirujanos Ortopédicos</li>
          <li>Prostodoncistas</li>
          <li>Cirujanos Generales</li>
          <li>Dentistas</li>
          <li>Neuropsicólogos Clínicos</li>
          <li>Neuropsicólogos</li>
          <li>Hospitalistas</li>
          <li>Médicos de Rehabilitación</li>
          <li>Médicos de Medicina Preventiva</li>
          <li>Médicos del Deporte</li>
          <li>Cirujanos Pediátricos</li>
          <li>Ginecólogos y Obstetras</li>
        </ul>
        <Callout color="indigo">
          <strong className="text-indigo-900">Crecimiento proyectado:</strong> Los enfermeros practicantes en EE.UU. crecerán un 40% entre 2024 y 2034 según el BLS — la tasa de expansión más alta de cualquier profesión sanitaria. En España, el SNS emplea a más de 500.000 profesionales sanitarios y la demanda proyectada no para de crecer.
        </Callout>

        <h3 className="text-xl font-bold text-gray-800 mb-3 mt-8">Educación (6 profesiones)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          La enseñanza universitaria en las especialidades más complejas combina dominio disciplinar profundo con la capacidad de transmitir conocimiento a grupos heterogéneos, adaptarse a sus dificultades específicas, generar motivación intrínseca y modelar formas de pensar que no pueden reducirse a contenido transferible. Los profesores universitarios de psicología, antropología, arquitectura o trabajo social no imparten información — construyen marcos de interpretación del mundo que requieren la presencia y el juicio de un profesional humano para funcionar. La IA puede ser un auxiliar poderoso en la preparación de materiales o en la evaluación formativa; no puede sustituir al docente que conecta la teoría con la experiencia vivida y la devuelve transformada al alumno.
        </p>
        <ul className="space-y-2 mb-4 list-disc list-inside text-gray-700">
          <li>Profesores de Psicología</li>
          <li>Profesores de Antropología y Arqueología</li>
          <li>Profesores de Arquitectura</li>
          <li>Profesores de Arte, Teatro y Música</li>
          <li>Profesores de Trabajo Social</li>
          <li>Directores de Centros Educativos</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los directores de centros educativos merecen mención aparte. Su trabajo implica gestión de equipos humanos, resolución de conflictos entre familias, docentes y administración, toma de decisiones estratégicas bajo incertidumbre y representación institucional de la comunidad educativa. Es exactamente el perfil de liderazgo que la IA no puede replicar: alto en inteligencia social, alto en variabilidad diaria, alto en consecuencias humanas directas.
        </p>

        <h3 className="text-xl font-bold text-gray-800 mb-3 mt-8">Servicios Creativos y Personales (7 profesiones)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Esta categoría agrupa profesiones que comparten una característica definitoria: el producto final es una experiencia humana que no puede ser delegada a una máquina sin perder su esencia. Un coreógrafo no produce pasos de danza — produce una obra que comunica algo entre cuerpos humanos en un espacio compartido. Un terapeuta recreativo no organiza actividades — construye, mediante la actividad estructurada, una experiencia que tiene efectos terapéuticos demostrables en personas con necesidades específicas. Un diseñador de interiores no selecciona muebles — transforma espacios en entornos que afectan el bienestar, la productividad y las relaciones de las personas que los habitan.
        </p>
        <ul className="space-y-2 mb-4 list-disc list-inside text-gray-700">
          <li>Coreógrafos</li>
          <li>Entrenadores y Ojeadores Deportivos</li>
          <li>Coordinadores de Fitness y Bienestar</li>
          <li>Diseñadores de Interiores</li>
          <li>Terapeutas Recreativos</li>
          <li>Diseñadores de Escenografía y Exposiciones</li>
          <li>Directores de Actividades Religiosas</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los entrenadores y ojeadores deportivos son un caso especialmente interesante para el contexto español, dado el peso del deporte profesional en la economía nacional. El ojo clínico de un ojeador no es un algoritmo de análisis de datos — es el resultado de décadas de observación de cómo los jugadores responden bajo presión, cómo gestionan el fracaso, cómo se relacionan con sus compañeros. La IA puede proporcionar métricas; no puede reemplazar el juicio que se construye a partir de años de experiencia observacional con seres humanos.
        </p>

        <h3 className="text-xl font-bold text-gray-800 mb-3 mt-8">Ingeniería y Diseño (6 profesiones)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los ingenieros civiles y de transporte, los arquitectos, los físicos y los ingenieros biomédicos trabajan en la intersección entre el conocimiento técnico profundo y la aplicación a sistemas físicos complejos con consecuencias reales. La IA es una herramienta extraordinariamente útil para el análisis estructural, la simulación de carga, el diseño paramétrico o la modelización de fluidos. Pero el ingeniero que evalúa si un puente es seguro en las condiciones geológicas y climáticas específicas de un lugar concreto, o el arquitecto que traduce las necesidades humanas de una comunidad en un espacio construido que las sirve, están haciendo algo que va mucho más allá del cálculo: están ejerciendo un juicio profesional que integra datos, experiencia, ética y contexto de una manera que la IA no puede asumir de forma autónoma.
        </p>
        <ul className="space-y-2 mb-4 list-disc list-inside text-gray-700">
          <li>Ingenieros Biomédicos</li>
          <li>Ingenieros Civiles</li>
          <li>Ingenieros de Transporte</li>
          <li>Físicos</li>
          <li>Arquitectos</li>
          <li>Arquitectos Paisajistas</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          La ingeniería biomédica merece atención especial: es la profesión que conecta más directamente el mundo sanitario con el mundo tecnológico y su crecimiento proyectado está vinculado tanto al envejecimiento poblacional como a la expansión de la tecnología médica. Para un estudiante con aptitud en ciencias y matemáticas que también se interesa por la medicina, la ingeniería biomédica es una de las carreras con mejor proyección a largo plazo que puede elegirse hoy.
        </p>

        <h3 className="text-xl font-bold text-gray-800 mb-3 mt-8">Seguridad Pública y Gestión (7 profesiones)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los profesionales de la seguridad pública — bomberos, policías, gestores de emergencias — operan en los entornos más impredecibles y de mayor riesgo que existen. Sus decisiones se toman en fracciones de segundo, con información incompleta, en condiciones físicas extremas, con vidas humanas directamente en juego. Esta es la definición de trabajo que la IA no puede automatizar: no porque la tecnología sea insuficiente, sino porque el problema mismo requiere presencia física, juicio instantáneo y responsabilidad humana.
        </p>
        <ul className="space-y-2 mb-4 list-disc list-inside text-gray-700">
          <li>Directores Ejecutivos</li>
          <li>Gerentes de Seguridad</li>
          <li>Supervisores de Policía</li>
          <li>Supervisores de Bomberos</li>
          <li>Directores de Gestión de Emergencias</li>
          <li>Bomberos</li>
          <li>Guardas Forestales</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los directores ejecutivos aparecen en esta categoría por razones similares a las que hacen irrremplazable al director de un centro educativo: el liderazgo de alto nivel en organizaciones complejas requiere inteligencia social, visión estratégica, gestión de la ambigüedad y capacidad de tomar decisiones que afectan a personas reales en contextos donde la información nunca es completa. La IA puede ser un aliado analítico para cualquier CEO; no puede ser el CEO.
        </p>

        <h3 className="text-xl font-bold text-gray-800 mb-3 mt-8">Otros (6 profesiones)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Este grupo recoge profesiones que no encajan nítidamente en ninguna de las categorías anteriores pero comparten las mismas características de inmunidad a la automatización. Los urbanistas y planificadores regionales trabajan en la intersección entre los datos demográficos, la política pública, la sostenibilidad ambiental y las necesidades de comunidades reales: su trabajo es fundamentalmente político y social, no solo técnico. Los científicos de suelos y plantas combinan trabajo de campo en condiciones impredecibles con juicio experto que no puede reducirse a un algoritmo. Los orientadores educativos — orientadores de bachillerato e instituto — son quizás los más relevantes para el contexto de este artículo.
        </p>
        <ul className="space-y-2 mb-4 list-disc list-inside text-gray-700">
          <li>Urbanistas y Planificadores Regionales</li>
          <li>Científicos de Suelos y Plantas</li>
          <li>Especialistas en Educación Física Adaptada</li>
          <li>Constructores de Viviendas Prefabricadas</li>
          <li>Orientadores Educativos</li>
          <li>Animadores de Ocio y Tiempo Libre</li>
        </ul>
        <Callout color="indigo">
          <strong className="text-indigo-900">El patrón común:</strong> Las 65 profesiones comparten cuatro características que la IA no puede replicar: inteligencia emocional real en contextos de alta presión, lectura de entornos físicos impredecibles, trabajo creativo con alta variabilidad, y toma de decisiones que afectan vidas humanas directas. Son exactamente las características que los seres humanos desarrollamos mejor cuando tenemos una formación profunda y sólida.
        </Callout>
      </section>

      <section>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">¿Sabe en qué áreas destaca su hijo?</p>
            <p className="text-sm text-gray-600">La evaluación de Eduentry identifica las fortalezas cognitivas de su hijo — razonamiento verbal, numérico y resolución de problemas — y las compara con pares internacionales. Obtenga el informe gratuito antes de orientar la elección de itinerario.</p>
          </div>
          <Link href="/es/informe-de-ejemplo" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Ver informe de ejemplo
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué significa esto para la educación de su hijo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para un padre español que está acompañando a su hijo a través del bachillerato y la preparación para la Selectividad — o EBAU, como se denomina ahora en la mayoría de comunidades autónomas — la lista de los 65 empleos inmunes a la IA tiene consecuencias concretas en las decisiones educativas de hoy.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La categoría más grande, la sanidad, se accede principalmente a través del bachillerato de ciencias y una EBAU competitiva. Medicina, Enfermería, Fisioterapia, Terapia Ocupacional, Odontología — todas requieren una nota de corte que se construye durante los dos años de bachillerato. <strong>Biología</strong> y <strong>química</strong> son las materias que abren más puertas en este sector: un estudiante con sólida formación en estas dos disciplinas tiene acceso al abanico más amplio de opciones sanitarias. La <strong>FP Sanitaria</strong> — especialmente el Técnico Superior en Anatomía Patológica y Citología, en Laboratorio Clínico y Biomédico, o en Dietética — es también una vía directa, muy valorada y con altísima empleabilidad hacia muchas de las profesiones de la lista.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La <strong>psicología</strong> como materia optativa en bachillerato no solo prepara para la carrera de Psicología; desarrolla exactamente las capacidades de inteligencia emocional y comprensión humana que están en el núcleo de la mayoría de los 65 empleos resistentes a la automatización. Un estudiante que entiende cómo funcionan los procesos cognitivos, emocionales y sociales tiene una ventaja transversal en cualquiera de estas profesiones.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para las profesiones del bloque de ingeniería y diseño — ingeniería biomédica, civil, de transporte, arquitectura — el camino pasa por <strong>matemáticas</strong> y <strong>física</strong> sólidas. La combinación de estas dos materias con buenas notas en la EBAU abre acceso a los grados de ingeniería más competitivos. La arquitectura, además, requiere una aptitud espacial y un sentido del diseño que no se desarrolla de un día para otro: cuanto antes se cultiven estas habilidades, mejor.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las profesiones creativas — coreografía, diseño de interiores, diseño de escenografía, arquitectura paisajista — tienen una vía de entrada que con frecuencia se subestima en el sistema educativo español: las <strong>artes plásticas y el diseño</strong> en bachillerato. Un estudiante con aptitud creativa que también desarrolla rigor técnico en dibujo, diseño y composición tiene un perfil muy valorado en carreras que combinan ambas dimensiones. La <strong>Educación Física</strong>, además de su valor intrínseco, es la materia que conecta directamente con la medicina deportiva, el entrenamiento profesional y la coordinación de actividades de bienestar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Pero quizás el mensaje más importante de este análisis no es qué materias elegir, sino qué tipo de estudiante construir. Las 65 profesiones inmunes a la IA no solo requieren conocimiento técnico — requieren <strong>habilidades blandas</strong> que la educación formal suele desarrollar de manera insuficiente: capacidad de comunicación bajo presión, empatía profesional, resolución de problemas en entornos de alta variabilidad, trabajo en equipo con personas de perfiles muy distintos. Estas habilidades se construyen en la práctica, no en el aula. Un estudiante que complementa su formación académica con experiencias reales — voluntariado en entornos sanitarios, participación en proyectos de diseño, implicación en la comunidad — llega a la universidad y al mercado laboral con una dimensión que sus compañeros que solo estudiaron no tienen.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Desde el punto de vista de la orientación académica, el bachillerato es el momento decisivo. La modalidad que elija su hijo en primero de bachillerato — ciencias, humanidades y ciencias sociales, o artes — dibuja el mapa de opciones universitarias disponibles. Una elección bien informada, basada en el perfil cognitivo real del estudiante y no solo en sus notas relativas dentro del grupo clase, puede marcar la diferencia entre dos años de bachillerato con el viento a favor y dos años cuesta arriba.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Está su hijo preparado para el futuro? La evaluación que le dará claridad</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los padres que acompañan a sus hijos en la etapa del bachillerato y la preparación para la EBAU se enfrentan a una de las decisiones más consecuentes de la trayectoria educativa de su hijo sin contar, en la mayoría de los casos, con datos suficientes. Conocen las notas de clase — que miden rendimiento relativo dentro de un grupo, no posición absoluta en una distribución más amplia. Conocen las impresiones de los profesores — que son valiosas pero inevitablemente parciales. Pero no saben con precisión dónde se sitúa su hijo en razonamiento verbal, en aptitud numérica, en resolución de problemas, en comparación con sus pares a nivel internacional.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Esa información tiene un valor concreto. Saber que un estudiante tiene una aptitud numérica en el percentil 85 a nivel internacional pero un razonamiento verbal en el percentil 60 cambia la conversación sobre qué modalidad de bachillerato elegir, qué materias reforzar y qué carreras universitarias tienen más sentido. Saber que un estudiante que obtiene notas mediocres en clase tiene, sin embargo, un razonamiento no verbal sobresaliente cambia la conversación sobre su potencial real y el tipo de entorno educativo que mejor lo sirve.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La evaluación adaptativa gratuita de Eduentry está diseñada exactamente para eso. Mide razonamiento verbal, aptitud numérica y resolución de problemas en una escala normativa calibrada internacionalmente, en menos de una hora, sin necesidad de registro previo. El informe que genera no es una nota escolar ni una estimación subjetiva: es una comparación percentil con pares internacionales que le dice exactamente dónde están los puntos fuertes de su hijo y dónde hay margen de desarrollo.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En un momento en que el mercado laboral está cambiando más rápido que en cualquier otro período de la historia reciente, conocer el perfil cognitivo de su hijo no es un lujo académico — es una ventaja estratégica. Las 65 profesiones que hemos examinado en este artículo son el destino; la evaluación es el mapa que le ayuda a orientar el camino.
        </p>
        <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">¿Está su hijo preparado para el futuro?</p>
            <p className="text-sm text-gray-600">La evaluación adaptativa gratuita de Eduentry compara las habilidades de razonamiento verbal, numérico y resolución de problemas de su hijo con las de sus pares a nivel internacional — y le muestra exactamente dónde están sus puntos fuertes. Resultados en menos de una hora.</p>
          </div>
          <Link href="/#academic" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Iniciar la evaluación gratuita de su hijo
          </Link>
        </div>
      </section>
    </>
  ),

  'oecd-teenage-work-experience-career-outcomes': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        La pregunta que la mayoría de los padres no se hacen no es &ldquo;¿debería mi hijo ir a la universidad?&rdquo;, sino &ldquo;¿debería trabajar primero?&rdquo;. Una nueva investigación de la OCDE ofrece la respuesta más completa hasta la fecha: los adolescentes que adquieren experiencia laboral estructurada antes de los 16 años ganan más a lo largo de su carrera, encuentran empleo estable más rápido y desarrollan habilidades que ningún aula puede enseñar.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que dice realmente la investigación</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La OCDE revisó 47 estudios longitudinales que examinan la relación entre la experiencia laboral escolar y los resultados de empleo en la edad adulta. El veredicto: <strong>40 de 47 estudios</strong> encontraron mejores resultados para los estudiantes que participaron en programas de trabajo estructurados en comparación con los que no participaron. Eso es una tasa de consistencia del 85% en investigaciones independientes.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La prima salarial es tangible. Los estudiantes que adquieren experiencia temprana ganan <strong>5–10% más</strong> al ser contratados. A lo largo de 40 años de carrera, esa prima se acumula como una ventaja real para toda la vida.
        </p>
        <Callout color="indigo">
          El 85% de los estudios longitudinales confirma: la experiencia laboral estructurada antes de los 16 años mejora de forma mensurable los resultados de empleo en la edad adulta.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Las brechas de habilidades que cubre la experiencia</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La OCDE identifica competencias específicas que la experiencia laboral desarrolla donde la educación formal falla: habilidades técnicas en contexto real, trabajo en equipo bajo verdaderas restricciones, comunicación más allá del entorno de pares y confianza profesional.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Habilidades técnicas en contexto</strong> — aplicar el conocimiento del aula a restricciones y plazos reales</Check>
          <Check><strong>Comunicación profesional</strong> — redactar correos, presentar ante adultos, gestionar comentarios</Check>
          <Check><strong>Trabajo en equipo bajo presión</strong> — colaborar con personas no elegidas hacia objetivos no definidos por uno mismo</Check>
          <Check><strong>Claridad sobre la carrera</strong> — descubrir qué se quiere (y qué no) antes de los costosos compromisos universitarios</Check>
          <Check><strong>Credibilidad del CV</strong> — evidencias concretas que los empleadores valoran más que las cualidades autodeclaradas</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El problema de acceso: las redes familiares no deben dictar los resultados</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Alrededor del 50% de los adolescentes en España, Italia y Brasil</strong> no tienen ninguna experiencia laboral a los 15 años. El mecanismo está bien documentado: cuando las escuelas no organizan sistemáticamente el acceso a prácticas, este depende de las redes familiares. Los hijos de abogados, médicos y directivos pueden llamar a los colegas de sus padres; los hijos de trabajadores de servicios, padres solteros e inmigrantes recientes no pueden.
        </p>
        <Callout color="amber">
          Cuando las escuelas no organizan sistemáticamente programas de prácticas, las redes familiares determinan quién accede a ellos. La OCDE describe esto como el principal motor de la desigualdad en los resultados de carrera temprana.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Pasos prácticos para los padres</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Si tu hijo tiene entre 14 y 18 años, los datos de la OCDE tienen una implicación práctica directa: esperar a que la escuela organice la experiencia es una estrategia subóptima. La experiencia laboral efectiva requiere preparación previa. Un estudiante no preparado en un entorno laboral aprende menos y deja una impresión más débil.
        </p>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 my-6">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">¿Está tu hijo preparado para las prácticas?</p>
            <p className="text-sm text-gray-600">La evaluación gratuita de Eduentry identifica aptitudes, conocimientos especializados y competencias profesionales — y produce un informe compartible directamente con los empleadores.</p>
          </div>
          <Link href="https://eduentry.ai/es" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Comenzar evaluación gratuita
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Guías relacionadas</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/es/blog/practicas-tempranas-desarrollo-infantil-carrera', tag: 'Investigación', title: 'Prácticas tempranas: desarrollo y ventaja profesional acumulada' },
            { href: '/es/blog/practicas-instituto-beneficios-universidad', tag: 'Guía', title: 'Prácticas en el instituto: beneficios y acceso universitario' },
            { href: '/es/blog/oecd-trabajo-parcial-adolescentes-beneficios', tag: 'Investigación', title: 'Trabajo a tiempo parcial para adolescentes: beneficios respaldados por la OCDE' },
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
        Muchos padres asumen que un trabajo a tiempo parcial durante los estudios es una distracción. La investigación de la OCDE cuenta una historia diferente: los adolescentes que trabajan a tiempo parcial durante el instituto desarrollan cultura financiera, confianza profesional y habilidades de carrera que sus compañeros no trabajadores simplemente no construyen. El mensaje clave de los datos no es si trabajar — es cómo trabajar de una manera que maximice lo que tu hijo extrae de la experiencia.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que la investigación OCDE revela sobre los adolescentes que trabajan a tiempo parcial</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La investigación de la OCDE sobre el trabajo a tiempo parcial de adolescentes identifica tres formas de experiencia laboral disponibles en el instituto: prácticas y colocaciones organizadas por el centro, voluntariado en la comunidad, y empleo remunerado a tiempo parcial. Las tres muestran resultados positivos cuando están bien estructuradas, pero el trabajo remunerado tiene una ventaja única: expone a los jóvenes a responsabilidad económica real.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los alumnos que trabajan a tiempo parcial muestran sistemáticamente un desarrollo más sólido de habilidades profesionales, mayor confianza profesional y mejores decisiones financieras como adultos. Las evidencias se mantienen en países de la OCDE con condiciones de mercado laboral muy diferentes, lo que sugiere que el mecanismo es la propia experiencia — no el tipo de trabajo ni la economía.
        </p>
        <Callout color="indigo">
          La investigación OCDE confirma: los adolescentes que trabajan a tiempo parcial durante los estudios desarrollan habilidades profesionales y confianza que persisten de forma medible en el empleo adulto.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">5 beneficios probados del trabajo a tiempo parcial durante los estudios</h2>
        <ul className="space-y-4 mb-6">
          <Check><strong>Cultura financiera</strong> — Gestionar dinero ganado enseña presupuesto, ahorro y el valor del trabajo de una forma que ningún ejercicio escolar puede replicar.</Check>
          <Check><strong>Claridad sobre la carrera</strong> — Descubrir lo que te gusta (y lo que no) a los 16 años es infinitamente más barato que descubrirlo a los 22 después de una carrera equivocada.</Check>
          <Check><strong>Habilidades profesionales</strong> — Comunicación, puntualidad, atención al cliente y trabajo con adultos de otras generaciones se desarrollan mucho más rápido en un trabajo real.</Check>
          <Check><strong>Credibilidad del CV</strong> — Los empleadores pueden verificar el historial laboral. La experiencia proporciona evidencia objetiva que supera a las cualidades autodeclaradas en las solicitudes.</Check>
          <Check><strong>Confianza adulta</strong> — Funcionar en un entorno profesional — seguir instrucciones, gestionar plazos, recibir feedback — construye un tipo de confianza que las actividades escolares no pueden replicar del todo.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Cuántas horas? El rango óptimo de la OCDE para estudiantes que trabajan</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Uno de los hallazgos más útiles de la investigación de la OCDE es el umbral de horas. Los alumnos que trabajan aproximadamente <strong>1–15 horas semanales</strong> durante el trimestre muestran resultados académicos comparables o ligeramente mejores que sus compañeros que no trabajan. Esto va en contra de la intuición de que cualquier trabajo resta tiempo al estudio.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La razón es probablemente estructural: los alumnos que trabajan suelen estar mejor organizados, son más motivados para gestionar prioridades en competencia, y están más comprometidos académicamente porque tienen un contexto futuro concreto para su aprendizaje. Los efectos negativos aparecen con horarios más altos — trabajar sistemáticamente 20 o más horas semanales se asocia con peores notas y menor bienestar — y cuando el trabajo entra directamente en conflicto con los exámenes.
        </p>
        <Callout color="amber">
          La franja productiva según la OCDE: hasta ~15 horas semanales en período lectivo. El trabajo de muchas horas (20+/semana) tiene efectos negativos — el objetivo es la calidad de la experiencia, no el máximo de horas.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué trabajos a tiempo parcial producen los mejores resultados para adolescentes</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          No todos los trabajos son iguales en sus resultados de desarrollo. La investigación OCDE identifica varios factores que predicen mejores resultados:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>Roles relacionados con la carrera de interés</strong> — Trabajar en un área de interés real desarrolla conocimiento sectorial junto con habilidades profesionales.</Bullet>
          <Bullet><strong>Supervisados y estructurados</strong> — Los roles con un mentor profesional definido, responsabilidades claras y feedback regular producen un desarrollo de habilidades notablemente mejor.</Bullet>
          <Bullet><strong>De cara al cliente</strong> — Cualquier rol que requiera comunicación regular con personas fuera de la franja de edad del alumno desarrolla habilidades de comunicación profesional más valoradas.</Bullet>
          <Bullet><strong>Con apoyo del centro educativo</strong> — Cuando los institutos guían y hacen seguimiento activo del trabajo a tiempo parcial de sus alumnos, los resultados mejoran significativamente.</Bullet>
        </ul>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 my-6">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">¿Qué orientación profesional le conviene más a tu hijo?</p>
            <p className="text-sm text-gray-600">Antes de comprometerse con cualquier trabajo, la evaluación gratuita de Eduentry identifica las aptitudes, el conocimiento sectorial y las habilidades profesionales de tu hijo — para que pueda apuntar a un trabajo que construya las bases correctas.</p>
          </div>
          <Link href="https://eduentry.ai/es" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Iniciar evaluación gratuita
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Guías relacionadas</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/es/blog/oecd-experiencia-laboral-adolescentes-resultados-carrera', tag: 'Investigación', title: 'OCDE: la experiencia laboral en la adolescencia aumenta los ingresos un 5–10 %' },
            { href: '/es/blog/practicas-tempranas-desarrollo-infantil-carrera', tag: 'Guía', title: 'Prácticas tempranas: desarrollo infantil y ventaja profesional acumulada' },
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
        Tu hijo puede estar empezando la primaria, preparándose para los exámenes de secundaria o planeando su futuro en bachillerato. En cualquier etapa, una pregunta ronda la mente de todos los padres: &ldquo;¿Para qué tiene verdadero talento mi hijo y en qué áreas tiene dificultades?&rdquo;
      </p>
      <p className="text-gray-700 leading-relaxed">
        Los boletines escolares y los exámenes de práctica solo nos dicen las notas actuales. Pero entender el verdadero potencial mental de un niño — sus fortalezas cognitivas y áreas de desarrollo — requiere mucho más que una calificación. Requiere una metodología moderna.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Los Principales Retos que Enfrentan las Familias en la Vida Escolar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Durante el recorrido escolar de tu hijo, probablemente hayas observado al menos uno de estos patrones:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>&ldquo;Estudia mucho pero no rinde en los exámenes&rdquo;:</strong> Muchos niños que pasan horas en su escritorio no pueden transformar ese esfuerzo en resultados — porque la ansiedad ante los exámenes o la mala gestión del tiempo, no la falta de esfuerzo, se interpone entre ellos y su verdadero potencial.</Bullet>
          <Bullet><strong>Potencial oculto (la trampa del aprendizaje memorístico):</strong> Los currículos escolares suelen centrarse en memorizar fórmulas y datos. Un niño con un razonamiento lógico o inteligencia espacial sobresalientes puede pasar completamente desapercibido — porque el sistema no está diseñado para descubrir esas fortalezas.</Bullet>
          <Bullet><strong>Perder tiempo en lo equivocado:</strong> Cuando los padres no saben exactamente dónde tiene dificultades un niño — si es en la resolución de problemas en sí, o simplemente en leer y comprender el enunciado —, aplican métodos de estudio erróneos y, sin quererlo, generan rechazo hacia el aprendizaje.</Bullet>
          <Bullet><strong>Ansiedad por el futuro y competencia global:</strong> El mundo cambia rápidamente. Saber solo dónde está tu hijo en su clase o escuela ya no es suficiente para prepararlo para el panorama internacional del mañana.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">La Solución: Evaluación Adaptativa que Mapea Fortalezas y Áreas de Desarrollo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El mundo educativo se está alejando de las pruebas uniformes para todos. La metodología de Tests Adaptativos con IA de Eduentry está diseñada precisamente para este momento.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          En lugar de un examen tradicional, el sistema se ajusta en tiempo real a cada respuesta. Cuando un niño responde correctamente, las preguntas se vuelven más difíciles; cuando tiene dificultades, el sistema se recalibra. El resultado: el perfil cognitivo real del niño — su techo y sus fortalezas — emerge sin ansiedad, en una fracción del tiempo.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Esta metodología mide las cuatro áreas fundamentales que determinan el éxito escolar y la carrera futura:
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>1. Razonamiento verbal</strong> — la capacidad de pensar con palabras: comprensión lectora, inferencia lógica y uso preciso del lenguaje.</Bullet>
          <Bullet><strong>2. Razonamiento no verbal</strong> — razonar con formas, gráficos y patrones visuales. Este dominio es el indicador más poderoso del futuro éxito en software, ingeniería, diseño e IA.</Bullet>
          <Bullet><strong>3. Habilidades matemáticas</strong> — lógica numérica y velocidad en la resolución analítica de problemas.</Bullet>
          <Bullet><strong>4. Competencia en inglés</strong> — las habilidades lingüísticas de tu hijo medidas según estándares internacionales: exactamente dónde está a nivel global, no solo dentro de su clase.</Bullet>
        </ul>

        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 my-6">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">Descubre el perfil cognitivo de tu hijo — gratis</p>
            <p className="text-sm text-gray-600">Evaluación adaptativa para edades 6–17. Razonamiento verbal, no verbal, matemáticas e inglés medidos frente a referencias internacionales — sin registro.</p>
          </div>
          <Link href="/es#academica" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            Iniciar evaluación gratuita
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo Esta Hoja de Ruta Te Hace un Padre Más Efectivo</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El detallado informe que recibes tras la evaluación te proporciona un sistema de navegación para la educación de tu hijo:
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Invierte en las áreas correctas.</strong> Cuando descubres que tu hijo tiene un razonamiento no verbal muy alto, puedes canalizar esa fortaleza pronto — orientándolo hacia clubes de programación, robótica o diseño, desarrollando esta ventaja antes de que nadie más la haya identificado.</Check>
          <Check><strong>Resuelve las debilidades antes de que se conviertan en fracasos.</strong> El área cognitiva donde un niño rinde por debajo — ya sea atención, lógica verbal u otra — puede identificarse antes de que genere malas notas o una crisis escolar. Eso significa apoyo tranquilo y específico en lugar de pánico.</Check>
          <Check><strong>Toma decisiones importantes con datos, no con suposiciones.</strong> Al ver exactamente dónde se sitúa tu hijo frente a sus pares de todo el mundo, puedes tomar decisiones trascendentes — elección de secundaria, objetivos universitarios, planes de educación internacional — con evidencia científica en lugar de rumores.</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Las áreas de desarrollo de un niño en edad escolar no son un registro de fracasos — son áreas de potencial que esperan el tipo correcto de apoyo para transformarse. Con el mapa cognitivo objetivo que ofrece Eduentry, puedes dejar de presionar a tu hijo para que &ldquo;estudie más&rdquo; y convertirte en el padre informado que está junto a él exactamente donde más lo necesita.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Guías Relacionadas</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/es/blog/como-se-compara-tu-hijo-a-nivel-mundial', tag: 'Guía', title: '¿Cómo se compara tu hijo a nivel mundial?' },
            { href: '/es/blog/comprender-fortalezas-debilidades-hijo-bachillerato', tag: 'Guía', title: 'Fortalezas y debilidades: preparación para el bachillerato' },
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
        La mayoría de los padres que buscan un test académico gratuito parten de las notas escolares — pero las notas solo muestran el rendimiento pasado en una escuela, un profesor y un currículo específicos. Un niño que saca las mejores notas de su clase puede estar muy por debajo de su techo cognitivo. Otro que tiene dificultades con los textos escritos puede tener un razonamiento espacial sobresaliente que ningún profesor ha descubierto aún.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Nuestro test académico adaptativo gratuito mide el razonamiento verbal, numérico y visual-espacial de forma independiente — luego compara cada puntuación con normas internacionales de edad. En menos de una hora produce un perfil cognitivo personalizado que responde la pregunta que todo padre necesita responder: ¿dónde es genuinamente fuerte mi hijo y dónde necesita apoyo?
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Cuáles son las Fortalezas y Debilidades Académicas de mi Hijo?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Esta es la pregunta que más hacen los padres — y la mayoría nunca obtiene una respuesta clara, porque las notas escolares son el instrumento equivocado. Las notas clasifican a los niños frente a sus compañeros de clase; no miden el perfil cognitivo que impulsa el rendimiento en todas las materias.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Las fortalezas y debilidades académicas se distribuyen en tres dominios cognitivos independientes:</strong> razonamiento verbal (comprensión lingüística y analogía), razonamiento numérico (reconocimiento de patrones y lógica matemática) y pensamiento visual-espacial (análisis de formas y relaciones 3D). Un test adaptativo gratuito produce una puntuación percentil internacional separada para cada dominio — mostrando con precisión dónde tu hijo es fuerte y dónde el apoyo enfocado marcará la mayor diferencia.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>
            <strong>Fortalezas Verbales:</strong> Los niños con alto razonamiento verbal destacan en comprensión lingüística, analogías e inferencia. Prosperan en lengua, humanidades, idiomas y cualquier materia que requiera interpretación de textos complejos — incluidas las ciencias cuando el cuello de botella es la comprensión lectora.
          </Bullet>
          <Bullet>
            <strong>Fortalezas Numéricas:</strong> Alto razonamiento numérico significa fuerte reconocimiento de patrones, lógica matemática y pensamiento cuantitativo. Este test mide la <em>forma de pensar</em>, no el conocimiento del currículo. Un niño puede puntuar en el percentil 90 sin haber estudiado álgebra — revelando potencial que el rendimiento en clase ha enmascarado.
          </Bullet>
          <Bullet>
            <strong>Fortalezas Visual-Espaciales:</strong> Los niños con fuerte razonamiento espacial destacan en rotación mental, análisis de formas y razonamiento 3D. La investigación vincula consistentemente este dominio con STEM, ingeniería, arquitectura, diseño e informática. Es también el dominio menos probable de identificar en el trabajo escolar estándar.
          </Bullet>
          <Bullet>
            <strong>Áreas de Desarrollo:</strong> Cualquier dominio donde un niño puntúe por debajo de la norma de su edad no es un fracaso — es un objetivo prioritario donde el apoyo enfocado produce la mejora más rápida y medible.
          </Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Un test académico gratuito mide los tres dominios de forma independiente y convierte cada uno en un rango percentil internacional — yendo más allá de observaciones intuitivas como &ldquo;bueno en mates, flojo en lengua&rdquo; y dando un dato estandarizado y comparable para cada dominio.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Metodología del Test Adaptativo: Fundamentos Científicos</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La pregunta que más hacen los padres: <em>&ldquo;¿En qué se diferencia esto de un test de práctica que encuentro online?&rdquo;</em>
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Nuestro test usa <strong>Testing Adaptativo por Computadora (CAT)</strong>: cada pregunta se selecciona en tiempo real según la respuesta anterior. Respuesta correcta → pregunta más difícil. Dificultad → recalibración. El sistema triangula el verdadero nivel de habilidad del niño con alta precisión en 25–35 preguntas — la misma arquitectura del{' '}
          <Link href="/es/blog/puntuaciones-nwea-map-explicadas" className="text-indigo-600 hover:underline">NWEA MAP</Link> y el CAT4.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Cada pregunta está calibrada con la <strong>Teoría de Respuesta al Ítem (TRI/IRT)</strong>, produciendo una estimación de habilidad (theta) con intervalo de confianza conocido — no una puntuación bruta. Los resultados se convierten en percentiles según normas internacionales alineadas con CAT4, NWEA MAP, <Link href="/es/blog/pisa-2025-crisis-educativa-mundial-que-deben-saber-los-padres" className="text-indigo-600 hover:underline">PISA</Link> y Cogat.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué Mide el Test Académico Gratuito?</h2>
        <ul className="space-y-5 mb-6">
          <Bullet><strong>Razonamiento Verbal —</strong> Comprensión de palabras, razonamiento analógico, inferencia de textos. Alto rendimiento consistente en lengua, humanidades e idiomas.</Bullet>
          <Bullet><strong>Razonamiento Numérico —</strong> Reconocimiento de patrones, relaciones numéricas, lógica cuantitativa. Mide el <em>estilo de pensamiento</em> matemático, no el conocimiento curricular.</Bullet>
          <Bullet><strong>Razonamiento Visual-Espacial —</strong> Análisis de formas, rotación mental, relaciones espaciales. Fuerte correlación con STEM, ingeniería y diseño. El dominio más infraidentificado en la evaluación escolar estándar.</Bullet>
          <Bullet><strong>Velocidad de Procesamiento y Atención —</strong> Qué tan rápido y con qué precisión se procesa la información. Interpretado junto con el razonamiento numérico para identificar patrones de atención.</Bullet>
        </ul>
        <Callout>
          <strong>Empieza el test gratuito ahora</strong> — informe completo de cuatro dominios en menos de una hora, sin registro.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo Usar los Resultados: Escuela, Exámenes y Apoyo Académico</h2>
        <ul className="space-y-5 mb-6">
          <Check><strong>Selección de escuela y programa:</strong> Los perfiles con dominancia verbal prosperan en itinerarios de humanidades; los perfiles numérico-espaciales se potencian en programas STEM intensivos.</Check>
          <Check><strong>Clases particulares enfocadas:</strong> El informe identifica qué dominio necesita desarrollo y cuál ya es fuerte. Esto evita el error común de invertir en un área ya sólida mientras se descuida una brecha real.</Check>
          <Check><strong>Preparación de exámenes:</strong> La <Link href="/es/blog/guia-evaluacion-programas-superdotados" className="text-indigo-600 hover:underline">preparación para programas de superdotados</Link> y exámenes selectivos requieren estrategias distintas según el perfil cognitivo.</Check>
          <Check><strong>Comunicación con profesores:</strong> Llegar a una reunión con datos de un test estandarizado cambia la conversación. &ldquo;Percentil 93 en razonamiento espacial&rdquo; es un input distinto a &ldquo;parece inteligente pero distraído.&rdquo;</Check>
          <Check><strong>Planificación académica a largo plazo:</strong> Un perfil tomado a los 9 años da tres años de inversión dirigida antes de la transición a secundaria.</Check>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Las áreas de desarrollo de tu hijo no son un registro de fracasos — son áreas de potencial que esperan el tipo correcto de apoyo. Con el mapa cognitivo objetivo que proporciona esta evaluación, pasas de reaccionar a las notas a tomar decisiones estratégicas basadas en datos.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Guías Relacionadas</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/es/blog/como-se-compara-tu-hijo-a-nivel-mundial', tag: 'Guía', title: '¿Cómo se Compara tu Hijo a Nivel Mundial?' },
            { href: '/es/blog/comprender-fortalezas-debilidades-hijo-bachillerato', tag: 'Guía', title: 'Fortalezas y Debilidades: Guía de Preparación para Bachillerato' },
            { href: '/es/blog/descubrir-fortalezas-ocultas-hijo-guia-moderna-padres', tag: 'Guía', title: 'Fortalezas Ocultas de tu Hijo: Guía Moderna para Padres' },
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
        Encontrar prácticas siendo estudiante es cada vez más competitivo — y más determinante. Tanto si eres un alumno de secundaria de 14 años curioso por el mundo laboral, como un estudiante universitario de último año que necesita rellenar su CV antes de graduarse, la pregunta es la misma: ¿cómo consigues tu primera plaza cuando cada oferta de empleo parece exigir experiencia que todavía no tienes?
      </p>
      <p className="text-gray-700 leading-relaxed">
        La respuesta antigua — networking, emails en frío, ferias de empleo — sigue siendo válida, pero ya no es suficiente. La nueva generación de estudiantes que consiguen prácticas antes son los que llegan a la conversación con algo concreto: un perfil verificado de su aptitud profesional, generado antes de haber pisado nunca una oficina.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo Encontrar Prácticas Siendo Estudiante</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Para encontrar prácticas siendo estudiante, identifica tus áreas de mayor fortaleza mediante una evaluación adaptativa gratuita, elabora una lista de empleadores en esos sectores y preséntate a ellos con un perfil de talento concreto en lugar de un CV vacío. La investigación de la OCDE en 47 estudios longitudinales encontró que 40 de ellos registraron resultados profesionales mediblemente mejores para estudiantes con experiencia laboral antes de los 18 años. Empezar pronto — y llegar preparado — genera un efecto acumulativo.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>La paradoja de la experiencia:</strong> La mayoría de las ofertas de prácticas exigen experiencia laboral previa, pero no puedes ganar experiencia sin una primera plaza. Este círculo vicioso es el principal obstáculo para los estudiantes de 14 a 21 años.
          </Bullet>
          <Bullet>
            <strong>Filtros de notas:</strong> Muchos empleadores usan las calificaciones académicas como indicador de capacidad — pero las notas miden el rendimiento pasado en un currículo concreto, no el potencial profesional transferible. Estudiantes con alta aptitud de centros no selectivos son descartados antes de que ningún humano lea su solicitud.
          </Bullet>
          <Bullet>
            <strong>Pocas vías para alumnos de secundaria:</strong> Los programas formales de prácticas suelen estar diseñados para universitarios. Los alumnos de secundaria tienen menos puntos de entrada estructurados — y menos información sobre qué sectores encajan realmente con sus fortalezas.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por Qué Las Solicitudes Tradicionales Fallan a los Estudiantes</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La investigación de la OCDE en 47 estudios longitudinales encontró que 40 de ellos registraron resultados profesionales mediblemente mejores — incluyendo mayores tasas de empleo, progresión salarial más rápida y mayor satisfacción laboral a los 30 años — para participantes con experiencia laboral estructurada antes de los 18. Los estudiantes que pierden esa ventana no solo pierden la plaza inmediata; pierden la ventaja acumulativa que crea la experiencia temprana.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sin embargo, el proceso de solicitud estándar está construido en contra de los estudiantes que más se beneficiarían. Estas son las razones:
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>El filtrado de CV no está diseñado para estudiantes.</strong> Los sistemas de seguimiento de candidatos están calibrados para candidatos con dos a cinco años de experiencia relevante. Un universitario de primer año o un alumno de secundaria que presenta una sección de historial laboral en blanco será descartado automáticamente — independientemente de su capacidad real.
          </Bullet>
          <Bullet>
            <strong>Los ratios de competencia son prohibitivos.</strong> Los grandes programas de prácticas en empresas del IBEX 35 reciben entre 50 y 300 solicitudes por plaza. Para un estudiante sin historial, competir únicamente por credenciales es una estrategia perdedora.
          </Bullet>
          <Bullet>
            <strong>La incertidumbre sectorial bloquea la acción.</strong> La razón más común por la que los estudiantes retrasan sus solicitudes es que no saben a qué sector apuntar. Sin datos sobre dónde están sus fortalezas, cada solicitud se siente como una apuesta — y apostar malgasta esfuerzo y erosiona la confianza.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué Mide la Evaluación de Preparación para Prácticas</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La evaluación de preparación para prácticas de Eduentry utiliza Testing Adaptativo por Computadora (CAT) y Teoría de Respuesta al Ítem (TRI/IRT) — la misma metodología que el NWEA MAP y el SAT digital. Cada pregunta se selecciona en tiempo real según tu respuesta anterior, lo que significa que el sistema se calibra a tu nivel real de capacidad en lugar de una curva de dificultad fija. El resultado es una medición más rápida, más precisa y menos susceptible al azar que un test convencional.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El resultado es un informe de talento con ajuste sectorial — un perfil por percentiles en cuatro dominios profesionales — que puedes incluir en solicitudes, compartir en LinkedIn y usar para orientar tu búsqueda hacia empleadores cuyas necesidades encajan con tus fortalezas.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Tecnología —</strong> Resolución de problemas, pensamiento computacional y fluidez en herramientas digitales. Predice idoneidad para roles en desarrollo de software, soporte TI, gestión de producto e ingeniería.
          </Bullet>
          <Bullet>
            <strong>Análisis de Datos —</strong> Reconocimiento de patrones, interpretación de datos y razonamiento cuantitativo. Predice idoneidad para roles en investigación, finanzas, operaciones y funciones comerciales intensivas en datos.
          </Bullet>
          <Bullet>
            <strong>Gestión Empresarial —</strong> Conciencia comercial, comunicación y pensamiento organizativo. Predice idoneidad para consultoría de gestión, operaciones, coordinación de proyectos y roles de cara al cliente.
          </Bullet>
          <Bullet>
            <strong>Marketing Digital —</strong> Estrategia de contenidos, análisis de audiencias y razonamiento creativo. Predice idoneidad para roles en marketing, comunicaciones, redes sociales y gestión de marca.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo Usar Tu Informe</h2>
        <ul className="space-y-5 mb-6">
          <Check>
            <strong>Añádelo a tu CV:</strong> Descarga el informe en PDF e inclúyelo como documento de apoyo en cada email de solicitud. Indica tu puntuación de dominio más alta en tu declaración personal — &ldquo;Aptitud en el cuartil superior en Análisis de Datos (Evaluación Eduentry, 2026)&rdquo; es una afirmación concreta que un CV vacío no puede hacer.
          </Check>
          <Check>
            <strong>Compártelo en LinkedIn:</strong> Añade el informe en &ldquo;Licencias y Certificaciones.&rdquo; Incluye tus puntuaciones por dominio, indica Eduentry como organización emisora y enlaza a la página de la evaluación. Los reclutadores que buscan aptitudes específicas te encontrarán.
          </Check>
          <Check>
            <strong>Orienta tus solicitudes:</strong> Tu sector con mayor puntuación te dice dónde está tu aptitud natural más fuerte — y por tanto dónde debe ir tu primera solicitud. Deja de adivinar; deja que los datos dirijan tu esfuerzo hacia los empleadores con más probabilidades de reconocer tu valor.
          </Check>
          <Check>
            <strong>Prepárate para la entrevista:</strong> Usa tu informe como material de preparación. Identifica tu sector principal, prepara dos ejemplos de cómo has aplicado esa aptitud fuera del colegio y conéctalo con el rol al que solicitas. La mayoría de las entrevistas de prácticas para estudiantes se centran en actitud, curiosidad y autoconocimiento — tu informe demuestra los tres.
          </Check>
        </ul>
        <Callout>
          <strong>Empieza tu evaluación gratuita de preparación para prácticas →</strong> Dura 20 minutos. Sin registro. Obtén tu perfil de talento con ajuste sectorial en Tecnología, Análisis de Datos, Gestión Empresarial y Marketing Digital — y llega a cada solicitud con algo concreto que ofrecer.
        </Callout>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Guías Relacionadas</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/es/blog/oecd-experiencia-laboral-adolescentes-resultados-carrera', tag: 'Investigación', title: 'Investigación OCDE: Experiencia Laboral en Adolescentes y Resultados Profesionales' },
            { href: '/es/blog/pisa-2025-experiencia-laboral-preparacion-estudiantes', tag: 'Guía', title: 'PISA 2025: Por qué la Experiencia Laboral es la Respuesta que Falta' },
            { href: '/es/blog/65-empleos-que-la-ia-no-puede-automatizar', tag: 'Guía', title: '65 Profesiones que la IA No Puede Automatizar' },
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
        Sabes que tu hijo es inteligente. Lo ves en cómo razona un problema durante la cena, en las preguntas que hacen que los adultos se queden sin palabras, en cómo capta nuevas ideas más rápido que sus compañeros. Pero el boletín de notas sigue diciendo algo diferente — y cada reunión de padres termina con la misma frase: &ldquo;podría esforzarse más.&rdquo;
      </p>
      <p className="text-gray-700 leading-relaxed">
        Esta desconexión entre la capacidad evidente y las notas registradas es una de las situaciones más comunes y menos comprendidas en educación. No es señal de que estés imaginando cosas. Tiene una explicación científica — y entenderla es el primer paso para hacer algo útil al respecto.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por Qué los Niños Inteligentes Sacan Malas Notas</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los niños inteligentes sacan malas notas cuando existe una desconexión entre su perfil cognitivo y cómo la escuela mide el rendimiento. Las notas escolares miden principalmente la inteligencia cristalizada — lo que se ha memorizado y reproducido — mientras que muchos niños brillantes tienen una inteligencia fluida excepcional: la capacidad de razonar, detectar patrones y resolver problemas nuevos que los exámenes estándar raramente capturan.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Desajuste curricular:</strong> Los pensadores espaciales y lógicos suelen ser penalizados por exámenes con mucho texto que recompensan el recuerdo verbal. Un niño que puede rotar mentalmente un objeto 3D o resolver un puzle de patrones en segundos puede perder puntos en una pregunta de redacción que requiere argumentación escrita extensa — no porque no comprenda, sino porque el formato de salida no se adapta a su arquitectura cognitiva.
          </Bullet>
          <Bullet>
            <strong>Carga de memoria de trabajo:</strong> Un niño puede entender perfectamente cada paso de un problema de varios pasos pero aun así perder puntos si su memoria de trabajo no puede mantener todos los pasos intermedios simultáneamente. Esto no es pereza ni descuido — es un cuello de botella cognitivo específico que parece invisible desde fuera y que se atribuye rutinariamente a escaso esfuerzo.
          </Bullet>
          <Bullet>
            <strong>Aburrimiento y desconexión:</strong> Los niños superdotados colocados en entornos poco estimulantes a menudo se desconectan — no dramáticamente, sino en silencio. Dejan de invertir todo su esfuerzo en trabajo que encuentran poco desafiante, y las notas resultantes no guardan relación con su capacidad real.
          </Bullet>
          <Bullet>
            <strong>Ansiedad ante los exámenes:</strong> Los niños de alta capacidad a veces son más vulnerables a la presión de los exámenes, no menos. Su mayor conciencia metacognitiva los hace acutamente conscientes de lo que está en juego. Cuando la ansiedad degrada la memoria de trabajo durante un examen — que es el mecanismo neurológico que subyace a la ansiedad ante los exámenes — el resultado es un techo de rendimiento que no tiene nada que ver con el conocimiento. Consulta nuestra{' '}
            <Link href="/es/blog/ansiedad-ante-examenes-ninos-fortalezas" className="text-indigo-600 hover:underline">guía sobre ansiedad ante los exámenes en niños</Link>{' '}
            para un enfoque basado en fortalezas.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Inteligencia Fluida vs Cristalizada: La Distinción Clave</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El modelo Cattell-Horn-Carroll (CHC) — el marco más sólido empíricamente en ciencias cognitivas — distingue entre dos tipos fundamentalmente diferentes de inteligencia. La <strong>inteligencia cristalizada (Gc)</strong> es conocimiento acumulado: vocabulario, hechos, procedimientos — el contenido que se aprende en la escuela y se reproduce en los exámenes. La <strong>inteligencia fluida (Gf)</strong> es la capacidad de razonamiento: la habilidad para identificar patrones, formar cadenas lógicas y resolver problemas nunca antes encontrados.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los exámenes escolares, por diseño, evalúan Gc casi exclusivamente. La Gf de un niño — su motor de razonamiento puro — es en gran medida invisible para el sistema de calificaciones. Los datos de PISA de la OCDE muestran una brecha significativa entre el rendimiento escolar y la capacidad cognitiva medida en el 15–20% de los estudiantes en países desarrollados. Más concretamente, los estudios muestran que los estudiantes en el cuartil superior del razonamiento fluido pero en la mitad inferior de las notas escolares representan el 12–18% de todos los estudiantes.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Los 4 Dominios Cognitivos que Predicen el Verdadero Techo Académico</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Una evaluación cognitiva de cuatro dominios separa los componentes de la capacidad que las notas escolares colapsan en una sola calificación. Cada dominio predice una dimensión diferente del rendimiento académico y profesional:
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Razonamiento Verbal:</strong> Comprensión del lenguaje, analogías e inferencia — la capacidad de extraer significado, construir argumentos y navegar textos complejos. Predice el rendimiento en humanidades, idiomas, derecho y cualquier dominio que requiera comunicación escrita u oral extensa.
          </Bullet>
          <Bullet>
            <strong>Razonamiento Numérico:</strong> Reconocimiento de patrones, lógica matemática y resolución cuantitativa de problemas — independiente del conocimiento curricular. Un niño con razonamiento numérico fuerte encontrará su camino en un problema de matemáticas nuevo incluso sin haber sido enseñado la técnica específica, porque trabaja desde principios en lugar de memoria. Predice el rendimiento en STEM más allá de lo que revelan las notas.
          </Bullet>
          <Bullet>
            <strong>Razonamiento Visual-Espacial:</strong> Análisis de formas, relaciones tridimensionales y rotación mental — posiblemente el dominio más subestimado en el sistema escolar. El razonamiento visoespacial fuerte predice el rendimiento en ingeniería, arquitectura, diseño, cirugía y muchos roles tecnológicos. Un niño con un perfil espacial excepcional puede rendir modestamente en la escuela pero ser genuinamente sobresaliente en la aplicación real de su capacidad más fuerte.
          </Bullet>
          <Bullet>
            <strong>Velocidad de Procesamiento y Memoria de Trabajo:</strong> La rapidez y precisión con que se procesa y retiene la información durante una tarea. La memoria de trabajo baja es el perfil cognitivo no diagnosticado más común en niños con bajo rendimiento. Crea una brecha entre comprensión y producción — el niño capta el concepto pero no puede mantener la secuencia necesaria para demostrarlo en condiciones de examen.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué Hacer Si Tu Hijo Tiene Bajo Rendimiento</h2>
        <ul className="space-y-5 mb-6">
          <Check>
            <strong>Obtén primero una línea base cognitiva:</strong> Antes de reservar tutores, antes de cambiar de escuela, antes de cualquier intervención — entiende qué dominio tiene la brecha. Reforzar el razonamiento numérico cuando el problema real es la memoria de trabajo es caro e ineficaz. Una evaluación adaptativa de menos de una hora produce el perfil de dominio necesario para actuar desde la evidencia en lugar de la suposición.
          </Check>
          <Check>
            <strong>Comparte los datos con el profesor:</strong> &ldquo;Percentil 93 en razonamiento espacial&rdquo; es una conversación completamente diferente a &ldquo;parece inteligente pero distraído.&rdquo; Un informe cognitivo da a los profesores información accionable — cambia cómo estructuran las tareas, cómo ubican al niño, qué ajustes consideran.
          </Check>
          <Check>
            <strong>Ajusta el apoyo al dominio:</strong> La debilidad numérica responde a juegos de matemáticas basados en patrones y práctica estructurada de resolución de problemas — no más repetición de los mismos procedimientos que no están funcionando. La debilidad verbal responde de manera diferente a la debilidad espacial. La tutoría genérica que no apunta al dominio específico es el desperdicio más común del gasto educativo.
          </Check>
          <Check>
            <strong>Descarta la memoria de trabajo como cuello de botella:</strong> Muchos niños descritos como &ldquo;perezosos,&rdquo; &ldquo;descuidados&rdquo; o &ldquo;que no se esfuerzan&rdquo; tienen desafíos de memoria de trabajo. La señal es el rendimiento inconsistente: pueden hacer un tipo de problema en la práctica pero no bajo condiciones de examen, o entienden un concepto en clase pero no pueden reproducirlo en papel.
          </Check>
          <Check>
            <strong>Considera si el entorno escolar es el adecuado:</strong> Un niño con un perfil verbal y espacial extremo — muy alto en ambos dominios de razonamiento pero promedio en conocimiento cristalizado — puede estar sistemáticamente en desventaja en un currículo que recompensa el recuerdo sobre el razonamiento. Conocer el perfil de tu hijo te permite tomar una decisión informada sobre enriquecimiento o entornos alternativos.
          </Check>
        </ul>
        <Callout>
          <strong>Empieza con una evaluación adaptativa gratuita de menos de una hora</strong> — produce un perfil cognitivo de cuatro dominios calibrado según normas internacionales. No se necesita preparación previa. El informe muestra razonamiento verbal, razonamiento numérico, razonamiento visual-espacial y velocidad de procesamiento de forma independiente — dándote una imagen completa de dónde está tu hijo, no solo de lo que ha sido enseñado.
        </Callout>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Guías Relacionadas</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/es/blog/descubrir-fortalezas-ocultas-hijo-guia-moderna-padres', tag: 'Evaluación', title: 'Prueba Académica Gratuita: Descubre las Fortalezas y Debilidades de Tu Hijo' },
            { href: '/es/blog/comprender-fortalezas-debilidades-hijo-bachillerato', tag: 'Guía', title: 'Entendiendo las Fortalezas de Tu Hijo Antes de la Secundaria' },
            { href: '/es/blog/descubrir-fortalezas-ocultas-hijo-guia-moderna-padres', tag: 'Guía', title: 'Descubre las Fortalezas Ocultas de Tu Hijo en Edad Escolar' },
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
        Llega junio y la pregunta que todo padre ambicioso enfrenta: ¿cómo mantienes el verano productivo sin convertirlo en una tortura? La investigación es clara — los veranos sin estructura amplían la brecha de rendimiento. Pero el verano estructurado equivocado (tutorías interminables) mata la motivación intrínseca. La respuesta está en el punto medio: intencionado, variado y adaptado a las fortalezas reales del niño.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Los padres que lo hacen bien comparten una cosa en común: comienzan con datos, no con suposiciones. Saben si el dominio más fuerte de su hijo es verbal, numérico o espacial antes de reservar ningún programa. Ese conocimiento lo determina todo: qué actividades realmente desafían al niño, cuáles construyen credenciales que las universidades reconocen y cuáles simplemente llenan el tiempo.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué Hace que una Actividad de Verano Sea Genuinamente Valiosa?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Una actividad de verano genuinamente valiosa para un niño académicamente ambicioso construye una de tres cosas: una habilidad cognitiva que se transfiere entre materias (razonamiento, resolución de problemas, memoria de trabajo), una credencial verificable que señala aptitud a futuras escuelas o empleadores, o conocimiento de dominio en un campo por el que el niño siente genuina curiosidad. Las mejores actividades hacen las tres cosas.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Desarrollo de habilidades:</strong> actividades que desarrollan el razonamiento, no solo la acumulación de conocimiento. Un niño que memoriza hechos históricos no está desarrollando la misma capacidad cognitiva que uno que construye y defiende un argumento sobre causalidad histórica.
          </Bullet>
          <Bullet>
            <strong>Construcción de credenciales:</strong> resultados verificables (informes de evaluación, referencias de prácticas, clasificaciones en competiciones) que comunican aptitud antes de que el niño tenga un historial formal.
          </Bullet>
          <Bullet>
            <strong>Exploración:</strong> exposición a sectores del mundo real antes de comprometerse con una trayectoria escolar. Un niño que ha pasado dos semanas en una empresa de tecnología tiene una relación fundamentalmente diferente con las materias STEM que uno que solo las ha encontrado en un aula.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Nivel 1: Actividades con el Mayor Retorno Académico</h2>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Prácticas o experiencia laboral (14+ años):</strong> La investigación de la OCDE en 47 estudios longitudinales muestra que los estudiantes con experiencia laboral estructurada antes de los 16 años ganan entre un 5 y un 10% más de adultos y tienen resultados de empleo mediblemente mejores. Más importante para el verano: desarrolla función ejecutiva, tolerancia a la ambigüedad y comunicación profesional — habilidades que la escuela no puede enseñar. <Link href="/es/blog/como-encontrar-practicas-siendo-estudiante" className="text-indigo-600 hover:underline">La evaluación de preparación para prácticas de Eduentry</Link> identifica qué sector encaja con el perfil cognitivo de tu hijo antes de comprometerse.
          </Bullet>
          <Bullet>
            <strong>Evaluación cognitiva de referencia:</strong> Antes de invertir en tutorías de verano, obtén un perfil a nivel de dominio. Menos de una hora, gratuito, produce puntuaciones percentiles verbales/numéricas/espaciales comparadas internacionalmente. Identifica exactamente qué dominio tiene una brecha versus cuál ya es fuerte — para que el apoyo de verano sea dirigido, no disperso.
          </Bullet>
          <Bullet>
            <strong>Enriquecimiento matemático/lógico (para el dominio numérico):</strong> Preparación AMC 8/10, libros de trabajo de matemáticas de Singapur, o clubes de matemáticas competitivas. Distinguir del trabajo curricular repetitivo — el objetivo es el desarrollo del razonamiento basado en patrones, no la memorización.
          </Bullet>
          <Bullet>
            <strong>Debate o Modelo ONU (para el dominio verbal):</strong> Los niños con alto razonamiento verbal que no son suficientemente desafiados en las clases estándar prosperan aquí. La argumentación estructurada desarrolla las habilidades metacognitivas que se transfieren directamente a la escritura de ensayos, entrevistas universitarias y comunicación persuasiva.
          </Bullet>
          <Bullet>
            <strong>Proyecto STEM o programación (para el dominio espacial/cuantitativo):</strong> Lego Mindstorms, Arduino, MIT Scratch (menores), Python o Swift (14+). La clave: basado en proyectos, no en tutoriales. Construir algo que aún no funciona y depurarlo es el ejercicio cognitivo.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Nivel 2: Valiosas Pero a Menudo Sobrevaloradas</h2>
        <ul className="space-y-5 mb-6">
          <Check>
            <strong>Cursos de idiomas en el extranjero:</strong> valiosos para la inteligencia cristalizada y la confianza cultural, pero rara vez construyen las habilidades de razonamiento fluido que diferencian a los mejores estudiantes. Mejor si se combinan con algo del Nivel 1.
          </Check>
          <Check>
            <strong>Escuelas de verano académicas (Oxford, Cambridge, programas de EE.UU.):</strong> excelentes para la inspiración y las conexiones, pero caras y el beneficio cognitivo es principalmente motivacional. No sustituyen una evaluación cognitiva de referencia ni una experiencia laboral real.
          </Check>
          <Check>
            <strong>Cursos en línea (Coursera, Khan Academy, edX):</strong> excelentes para llenar lagunas curriculares específicas, pobres para desarrollar habilidades de razonamiento. Úsalos para abordar un dominio débil específico identificado por evaluación, no como un plan general de &ldquo;verano productivo&rdquo;.
          </Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo Planificar el Verano Perfecto: Un Marco de 3 Pasos</h2>
        <ul className="space-y-5 mb-6">
          <Check>
            <strong>Paso 1 — Conoce el perfil de tu hijo:</strong> Haz la evaluación cognitiva gratuita antes de que empiece el verano. Conocer su percentil verbal/numérico/espacial te dice qué actividades lo desafiarán versus cuáles solo llenan el tiempo.
          </Check>
          <Check>
            <strong>Paso 2 — Equilibra los tres pilares:</strong> apunta a una actividad de construcción de credenciales (evaluación + prácticas para mayores de 14, participación en competición para menores), una actividad de desarrollo de habilidades adaptada a su dominio más fuerte, y una exploración genuinamente agradable que no esté cargada de presión.
          </Check>
          <Check>
            <strong>Paso 3 — Reserva con anticipación:</strong> los lugares de prácticas, los puestos en escuelas de verano y los programas competitivos se llenan rápido. Ten el informe de evaluación de tu hijo listo — fortalece significativamente las solicitudes.
          </Check>
        </ul>
        <Callout>
          Comienza con la evaluación gratuita de menos de una hora — sabe qué dominio construir este verano antes de reservar cualquier cosa.
        </Callout>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Guías Relacionadas</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/es/blog/como-encontrar-practicas-siendo-estudiante', tag: 'Guía', title: 'Cómo Encontrar Prácticas Siendo Estudiante' },
            { href: '/es/blog/oecd-experiencia-laboral-adolescentes-resultados-carrera', tag: 'Investigación', title: 'OCDE: Experiencia Laboral en Adolescentes y Resultados Profesionales' },
            { href: '/es/blog/test-academico-gratuito-fortalezas-debilidades-hijo', tag: 'Evaluación', title: 'Prueba Académica Gratuita: Descubre las Fortalezas de Tu Hijo' },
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
        Predecir y hacer seguimiento del éxito en la colocación estudiantil requiere comprender las métricas de datos transfronterizas. A medida que los organismos educativos regionales e internacionales integran modelos de pruebas digitales adaptativas, las expectativas de corte estándar están cambiando significativamente. Este informe detalla los parámetros de rendimiento globales, las tendencias de pruebas estandarizadas y los objetivos clave en los sistemas de primaria, secundaria y preuniversitario para el ciclo académico 2026.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Referencias de Rendimiento Global 2026</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Las referencias académicas globales de 2026 son: la entrada a colegios selectivos del Reino Unido requiere SAS 115+ (percentil 84); la media PISA de la OCDE es 472–476 con Singapur liderando con 575; una puntuación competitiva en el SAT Digital es 1480+; y el Diploma IB para universidades de élite requiere 40+ puntos sobre 45.</strong> Estos umbrales son las métricas que los colegios y comités de admisiones utilizan activamente al evaluar candidatos para la entrada selectiva.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Tendencia de Razonamiento Verbal 11+ (2026):</strong> La Puntuación de Edad Estandarizada (SAS) de referencia es 100. Los colegios más selectivos de Londres requieren entre 127 y 132, colocando a los candidatos en el percentil 98 o superior.
          </Bullet>
          <Bullet>
            <strong>Competencia Matemática Global (PISA/TIMSS 2026):</strong> Singapur, Hong Kong y Estonia mantienen puntuaciones de 540–575, frente a la mediana de la OCDE de 472. El promedio nacional del Reino Unido es de aproximadamente 495–510.
          </Bullet>
          <Bullet>
            <strong>El Cambio Preuniversitario (SAT Digital):</strong> La puntuación mediana del 10% superior de solicitantes globales se ha consolidado en 1480+ en el SAT Digital. El cambio a MST ha aumentado la importancia de la precisión en el primer módulo.
          </Bullet>
          <Bullet>
            <strong>Programa del Diploma IB (cohorte 2026):</strong> La puntuación media mundial del IB se ha mantenido estable en aproximadamente 29–30 puntos de 45. Los estudiantes que apuntan a Oxford, Imperial o UCL necesitan 40+ puntos.
          </Bullet>
        </ul>
        <Callout>
          <strong className="text-indigo-900">Conclusión clave:</strong> Las puntuaciones brutas son cada vez más obsoletas como métrica de planificación. Para transiciones internacionales o admisiones selectivas, un estudiante debería estar en el percentil 85 o superior dentro de su currículo objetivo específico. Por debajo del percentil 75, cerrar esa brecha generalmente requiere 12–18 meses de intervención específica.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Marcos de Admisión Globales</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Nivel de Evaluación</th>
                <th className="text-left p-4 font-semibold text-gray-700">Métrica Principal</th>
                <th className="text-left p-4 font-semibold text-gray-700">Referencia Competitiva 2026</th>
                <th className="text-left p-4 font-semibold text-gray-700">Motor de Evaluación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ['Admisión Primaria (11+ años)', 'Puntuación de Edad Estandarizada (SAS)', '115–121+', 'GL Assessment / CEM / ISEB'],
                ['Base Secundaria (14–15 años)', 'Puntuaciones Escala / Bandas', 'Nivel 4+ (Base PISA)', 'OCDE / Marcos Nacionales'],
                ['Vía Universidad EE.UU.', 'Puntuación Digital (400–1600)', '1450+ (Ivy: 1540+)', 'College Board (SAT Digital)'],
                ['Vía Universidad RU/Commonwealth', 'Límites de Nota (A*–U / 9–1)', '3× A-Level A*/A', 'UCAS / Pearson / Cambridge'],
                ['Diploma IB', 'Puntos (1–45)', '40+ puntos', 'Organización IB (Ginebra)'],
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
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Hoja de Ruta para la Preparación Académica Internacional</h2>
        <div className="space-y-4">
          {[
            { step: '1', title: 'Diagnóstico Inicial', when: '18–24 Meses Antes', detail: 'Realiza una evaluación diagnóstica completa de todas las materias principales. Establece las puntuaciones estandarizadas actuales antes de comprar materiales de preparación.' },
            { step: '2', title: 'Mapeo de Brechas', when: '12–18 Meses Antes', detail: 'Compara el perfil diagnóstico de tu hijo con el estándar del currículo objetivo. Asigna el tiempo de preparación proporcionalmente a las brechas, no a las fortalezas.' },
            { step: '3', title: 'Familiarización con Pruebas Adaptativas', when: '6–12 Meses Antes', detail: 'Introduce práctica adaptativa digital cronometrada. Los niños que solo han practicado con libros en papel a menudo tienen dificultades con las pruebas adaptativas digitales por falta de familiaridad con el formato.' },
            { step: '4', title: 'Ejercicios de Ritmo y Precisión', when: '3–6 Meses Antes', detail: 'Implementa objetivos de tiempo por pregunta. Para 11+ de GL Assessment: aproximadamente 60 segundos. Para SAT Digital: aproximadamente 75 segundos.' },
            { step: '5', title: 'Calibración de Puntuación Objetivo', when: 'Último Mes', detail: 'Analiza todos los resultados de simulacros por bandas de percentil, no por porcentajes brutos. Calibra la estrategia final de selección de colegios basándote en el rendimiento verificado en el percentil 85–95.' },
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
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Referencias</h2>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>OCDE — Resultados Internacionales PISA 2022 en Matemáticas, Lectura y Ciencias.</li>
          <li>IEA — Resultados Internacionales TIMSS 2023 en Matemáticas y Ciencias.</li>
          <li>College Board — Informe sobre Métricas de Rendimiento del SAT Digital y Escalado de Cohortes 2025–2026.</li>
          <li>GL Assessment — Manual Técnico para el Cálculo de la Puntuación de Edad Estandarizada (edición 2025).</li>
          <li>Organización IB — Boletín Estadístico Anual 2025, datos de rendimiento de candidatos del Programa del Diploma.</li>
        </ul>
      </section>
    </>
  ),
  'habitos-evitar-desempleo-futuro': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        El Foro Económico Mundial estima que el 65% de los niños que ingresan a la escuela primaria hoy trabajarán en empleos que aún no existen. McKinsey Global Institute proyecta que alrededor de 375 millones de trabajadores — el 14% de la fuerza laboral global — necesitarán cambiar de ocupación para 2030 debido a la automatización. El patrón es claro: ciertas habilidades serán desplazadas; otras se volverán dramáticamente más valiosas. Sabemos cuáles son. La pregunta es si los niños las están desarrollando.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Este artículo cubre ocho hábitos que la investigación identifica consistentemente como protectores contra el desempleo futuro. Ninguno se enseña de forma sistemática en los currículos escolares. Todos se acumulan con el tiempo, razón por la cual empezar temprano importa.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Pensamiento Crítico y Resolución de Problemas</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Clasificado como la habilidad más importante para 2025 y más allá por el FEM, el pensamiento crítico no es simplemente saber distinguir lo correcto de lo incorrecto — es la capacidad de probar afirmaciones contra evidencia, analizar problemas desde múltiples ángulos y generar soluciones creativas a desafíos complejos. Es también el área donde la IA sigue siendo más limitada.
        </p>
        <Callout>
          <strong className="text-indigo-900">Aplica en casa:</strong> Cuando tu hijo vea noticias o lea un artículo, pregunta: "¿Cómo sabemos esto?", "¿Hay otra explicación?", "¿Quién lo dice y por qué?" Al principio se sienten inusuales. Con la repetición se vuelven automáticos.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Alfabetización Digital e IA</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La alfabetización digital no se trata de poder usar un teléfono. Se trata de entender cómo funcionan los sistemas, leer datos, comprender la lógica básica de programación y — cada vez más — poder usar herramientas de IA de forma efectiva y crítica. La persona que entiende qué puede y no puede hacer la IA se diferenciará de sus pares.
        </p>
        <ul className="space-y-3 mb-6">
          <Check><strong>Edades 8–12:</strong> Scratch o Code.org — ¿qué es un algoritmo? ¿Qué es un bucle?</Check>
          <Check><strong>Edades 12–15:</strong> Fundamentos de Python, herramientas de visualización de datos, entender cómo funcionan los sistemas de IA</Check>
          <Check><strong>15+ años:</strong> Proyectos reales usando APIs, investigación asistida por IA, fundamentos de ingeniería de prompts</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Habilidades de Comunicación e Inteligencia Emocional</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La encuesta global de contratación de LinkedIn de 2023 encontró que el 92% de los gerentes de contratación priorizan las habilidades blandas — comunicación, empatía, colaboración, adaptabilidad — sobre las calificaciones técnicas. La razón es clara: las habilidades técnicas se pueden entrenar; escuchar genuinamente a un equipo, resolver conflictos de forma constructiva y ser confiable bajo presión son mucho más difíciles de enseñar.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Hallazgo de investigación:</strong> El estudio longitudinal de 75 años de Harvard encontró que el predictor más fuerte del éxito profesional no fue el coeficiente intelectual, las calificaciones ni la universidad — fue la capacidad de construir relaciones.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Educación Financiera</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La evaluación PISA de Educación Financiera de la OCDE de 2023 encontró que solo el 33% de los jóvenes de 15 años demuestran una comprensión básica de los conceptos financieros. La educación financiera no se trata de memorizar reglas; se trata de desarrollar una relación saludable con el dinero. Esa relación se forma temprano.
        </p>
        <ul className="space-y-3 mb-4">
          <Check><strong>Edades 6–10:</strong> Sistema de tres frascos — gastar, ahorrar, dar</Check>
          <Check><strong>Edades 10–14:</strong> Seguimiento básico de ingresos y gastos, concepto de interés compuesto</Check>
          <Check><strong>14+ años:</strong> Qué es un fondo indexado, por qué importa la inflación, cómo funciona el crédito</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Experiencia en el Mundo Real</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un estudio longitudinal de más de 20,000 jóvenes encontró que los estudiantes que tuvieron al menos cuatro contactos significativos con empleadores antes de los 16 años tenían <strong>cinco veces menos probabilidades</strong> de estar desempleados o fuera de la educación a los 19 años. La experiencia real construye simultáneamente: habilidades, redes y narrativas.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Datos NACE:</strong> El 83% de los empleadores califica la experiencia de prácticas como "importante" o "muy importante" al contratar nuevos graduados. Los estudiantes con experiencia previa en prácticas reciben ofertas de trabajo a una tasa 70% mayor antes de graduarse.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Resumen</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Ninguno de estos ocho hábitos se cubre sistemáticamente en los currículos escolares. Todos se forman en casa, dentro de la familia y a través de la experiencia real. Y todos comparten una propiedad: se acumulan. El hábito de la curiosidad que comienza a los 8 años produce un perfil analítico distintivo a los 18. La cadena de prácticas que comienza a los 14 se convierte en una oferta de trabajo directa a los 22.
        </p>
        <ul className="space-y-3 mb-6">
          <Check><strong>Edades 4–8:</strong> Curiosidad, responsabilidad, concepto del dinero, sistema de tres frascos</Check>
          <Check><strong>Edades 8–12:</strong> Lógica básica de programación, cuestionamiento crítico, presupuesto, trabajo en equipo</Check>
          <Check><strong>Edades 12–15:</strong> Alfabetización en IA, pequeños proyectos emprendedores, lectura consistente</Check>
          <Check><strong>Edades 15–18:</strong> Prácticas y experiencia laboral, educación financiera avanzada, construcción de redes</Check>
        </ul>
      </section>
    </>
  ),
  'how-to-get-internship-no-experience-high-school': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Cada año, miles de estudiantes de instituto se topan con la misma barrera: "Se requiere experiencia." Pero para ganar experiencia, primero necesitas una oportunidad — la famosa paradoja de la experiencia. La buena noticia es que los empleadores, especialmente cuando evalúan estudiantes en edad escolar, no buscan historial laboral. Buscan potencial. Esta guía explica paso a paso cómo un estudiante de instituto sin ninguna experiencia laboral puede convertirse en un candidato sólido.
      </p>
      <p className="text-gray-700 leading-relaxed">
        El enfoque aquí es sencillo pero poderoso: haz visibles tus habilidades actuales, demuestra tu potencial y solicita a través de los canales adecuados. Education and Employers — que ha realizado los mayores estudios longitudinales sobre la participación de empleadores en la educación secundaria del Reino Unido — encontró que los jóvenes que tuvieron cuatro o más encuentros significativos con empleadores antes de los 16 años tenían cinco veces menos probabilidades de estar sin empleo, educación ni formación a los 19. La diferencia no radica en el volumen de experiencia, sino en el hábito de empezar pronto.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Para quienes empiezan desde cero: traza tu mapa de habilidades</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La mayoría de los estudiantes de instituto que dicen "no tengo experiencia" en realidad quieren decir: no tengo historial laboral remunerado. Pero los empleadores que evalúan solicitudes de prácticas definen la experiencia de forma mucho más amplia. Las competencias — habilidades técnicas e interpersonales — pueden adquirirse fuera de cualquier entorno profesional formal.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Trazar el mapa de habilidades es el proceso de identificar sistemáticamente tus puntos fuertes actuales. Hazte estas preguntas: ¿Qué asignaturas me resultan más naturales? ¿En qué proyectos escolares he tomado la iniciativa? ¿Qué temas investigo por mi cuenta? ¿Con qué me pide ayuda la gente? Estas preguntas apuntan hacia cuatro orientaciones principales: tecnología y datos, marketing y comunicación, empresa y finanzas, o creatividad y diseño.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Habilidades técnicas</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Si eres fuerte en matemáticas, ciencias o informática, tienes señales que se alinean con tecnología y datos. El dominio básico de Excel o Google Sheets, la capacidad de escribir un script sencillo en Python, la pasión por resolver problemas de forma lógica — todo esto son señales valoradas en las solicitudes de prácticas orientadas a la tecnología.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Habilidades de comunicación y marketing</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Si usas activamente las redes sociales, creas contenido o escribes para una publicación o blog escolar, tienes una ventaja natural en roles de marketing digital, comunicación o medios. Estas habilidades son especialmente valiosas para las pequeñas empresas, que suelen dar a los becarios en edad escolar más responsabilidad que las grandes corporaciones.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Orientaciones empresariales y emprendedoras</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Si sientes curiosidad por cómo funcionan las empresas, encuentras interesantes la economía y el dinero, o has participado en un proyecto de emprendimiento escolar, tienes alineación natural con empresa y finanzas. Documentar este interés antes de una solicitud de prácticas — una presentación, un resumen de proyecto, un análisis — refuerza materialmente tu candidatura.
        </p>
        <Callout>
          <strong className="text-indigo-900">Consejo práctico:</strong> Escribe tu mapa de habilidades en papel. Tres columnas: "Cosas en las que soy bueno en el colegio", "Temas que aprendo por mi cuenta" y "Situaciones en las que otros me piden ayuda." Esta lista es el material bruto de tu carta de presentación personalizada.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Usa un "informe de competencias" en lugar de un CV vacío</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un CV vacío genera ambigüedad en los empleadores. Pero ¿y si presentas un perfil de competencias medido y verificado? Esta es la forma más práctica de romper la paradoja de la experiencia.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El modelo tradicional de CV se basa en listar experiencias laborales pasadas. Para un estudiante sin historial laboral, este modelo crea una desventaja estructural. El enfoque del informe de competencias mide el potencial actual — habla de lo que puedes hacer, no de lo que has hecho. La evaluación adaptativa gratuita de Eduentry está diseñada precisamente para este propósito: genera un informe de preparación personalizado que mide aptitud, conocimientos del sector y habilidades profesionales.
        </p>

      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Obtén tu informe de competencias gratis</p>
          <p className="text-sm text-gray-600">Evaluación adaptativa de 20 minutos para estudiantes mayores de 14 años. Sustituye un CV vacío con evidencia medida de tu potencial.</p>
        </div>
        <Link href="https://eduentry.ai/es" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Comenzar gratis
        </Link>
      </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">El potencial es un argumento de venta más sólido que el historial</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las investigaciones que examinan cómo los empleadores del Reino Unido y España evalúan las solicitudes de prácticas en edad escolar muestran de forma consistente que la mayoría de los gestores de programas evalúan la disposición para aprender, la curiosidad y el enfoque ante el trabajo — no el historial laboral previo. El informe Early Careers del CIPD de 2023 encontró que la cualidad que los empleadores buscan con más frecuencia en los jóvenes que terminan el instituto es la resiliencia y la adaptabilidad — ambas son competencias medibles que una evaluación de preparación puede poner de relieve.
        </p>
        <ul className="space-y-4 mb-6">
          <Check><strong>Puntuación de aptitud</strong> — Se miden el pensamiento analítico, el razonamiento numérico y las habilidades verbales.</Check>
          <Check><strong>Conocimiento del sector</strong> — Se evalúa qué tan bien comprendes los conceptos clave en tu área de interés.</Check>
          <Check><strong>Habilidades profesionales</strong> — Se generan datos sobre comunicación, trabajo en equipo y tendencias de resolución de problemas.</Check>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">4 formas alternativas de ganar experiencia en el instituto</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Más allá de las prácticas formales a tiempo completo, hay cuatro canales de experiencia poderosos abiertos a los estudiantes de instituto. Cada uno proporciona material genuino para el CV y crea un punto de partida concreto para las solicitudes de prácticas.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Experiencia laboral virtual y estudios de caso</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Plataformas como Springpod, Forage y Bright Network ofrecen programas de experiencia laboral virtual diseñados por empresas reales — Barclays, Deloitte, Goldman Sachs, Google. Estos programas suelen durar entre 3 y 8 horas, incluyen tareas completables y otorgan un certificado digital al finalizar. Son gratuitos, se pueden hacer desde casa y ofrecen una exposición genuina al entorno laboral de una empresa real.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Clubs escolares, roles de liderazgo y voluntariado</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Participar en un club de emprendimiento escolar, liderar un equipo de debate, editar un periódico escolar o hacer voluntariado en una ONG local — todo esto desarrolla habilidades que el mundo profesional valora. La clave está en enmarcar estas experiencias correctamente: no "era miembro del club" sino "coordiné un equipo de diez personas y dirigí un proyecto de tres meses con un entregable definido."
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Proyectos personales: blog, código y redes sociales</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un proyecto que iniciaste y gestionas de forma independiente demuestra a los empleadores dos cosas: iniciativa e interés genuino. Ejemplos: un blog sobre un tema que te apasiona, un pequeño proyecto de software o repositorio en GitHub, una cuenta de redes sociales que gestionas con datos de crecimiento, o asesoramiento gratuito a una pequeña empresa local. Documenta los resultados — "crecí hasta 200 seguidores en tres meses" son señales genuinamente sólidas.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Job shadowing: visitas de 1–2 días</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          En lugar de unas prácticas formales de varias semanas, organizar una visita de un o dos días de "observación laboral" es un punto de partida mucho más accesible. Los profesionales a los que puedes acceder a través de familiares, vecinos o la red escolar a menudo están dispuestos a recibir una visita de un día. Esta visita proporciona material de observación concreto para la carta de motivación universitaria — "pasé un día en un despacho de abogados y observé cómo se estructuran las consultas con clientes" es categóricamente más sólido que declaraciones abstractas de interés profesional.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">Consejo estratégico:</strong> Completar uno de estos cuatro canales en profundidad es más valioso que comenzar todos a la vez. La experiencia laboral virtual es el punto de entrada más accesible — completa una esta semana y luego pasa a otros canales.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Las 3 habilidades clave que buscan las empresas en candidatos de bachillerato</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las investigaciones con empleadores que evalúan solicitudes de prácticas en edad escolar identifican de forma consistente tres habilidades que emergen en todos los sectores. Estas son cualidades que un estudiante sin historial laboral puede demostrar igualmente.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Comunicación y trabajo en equipo</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          La comunicación escrita y oral clara es la habilidad de mayor prioridad que buscan los empleadores en un candidato en edad de prácticas. La forma más directa de demostrarlo: la calidad de la propia carta de presentación, el rendimiento en la entrevista y — si están disponibles — los comentarios de las referencias. La experiencia de trabajo en equipo puede extraerse de cualquier proyecto escolar, actividad de club o contexto de voluntariado.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Resolución de problemas y pensamiento analítico</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ¿Cómo abordas una situación ambigua? ¿Qué haces cuando un plan de proyecto no funciona? Este tipo de preguntas de comportamiento constituyen una gran parte de las entrevistas de prácticas en edad escolar. Apoya tus respuestas con ejemplos concretos del colegio, proyectos personales o voluntariado — la estructura STAR (Situación, Tarea, Acción, Resultado) funciona para cualquier contexto.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Curiosidad específica del sector</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los empleadores reciben cientos de declaraciones genéricas de "me interesa este campo." Las solicitudes que destacan son las que muestran investigación demostrable de la empresa y observaciones específicas del sector. Investiga los proyectos recientes de la empresa, sigue un desarrollo del sector, o sé capaz de resumir la propuesta de valor de la empresa en una oración. Este tipo de preparación demuestra que tu interés es real.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet>Habilidad comunicativa: demostrada a través de la carta de presentación y el rendimiento en la entrevista.</Bullet>
          <Bullet>Resolución de problemas: demostrada con ejemplos escolares o de proyectos personales con estructura STAR.</Bullet>
          <Bullet>Curiosidad sectorial: demostrada a través de la investigación de la empresa y preguntas preparadas específicas.</Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qué tener en cuenta al enviar tu primera solicitud de prácticas</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El componente más crítico de una solicitud de prácticas es la carta de presentación — no el CV. Los empleadores usan la carta de presentación para responder a una pregunta: "¿Por qué quiere este estudiante estas prácticas en esta empresa?" Una plantilla genérica no puede responder esa pregunta.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Cómo escribir una carta de presentación personalizada</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Una carta de presentación efectiva tiene tres párrafos. Párrafo uno: por qué te interesa específicamente esta empresa y este rol — explícalo con una observación específica de la empresa. Párrafo dos: cómo tus habilidades y experiencias actuales se aplican a esta posición — extrae elementos de tu mapa de habilidades. Párrafo tres: qué quieres aprender y por qué estas prácticas son significativas para tus objetivos futuros. Cada párrafo debe ser específico y concreto.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Cómo incluir tu informe de preparación en las solicitudes</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          En el párrafo final de tu carta de presentación, menciona el informe de preparación de Eduentry: "Para evaluar mi aptitud y preparación de forma independiente, completé la evaluación de Eduentry. Mi informe identificó fortalezas en [área relevante]." Adjunta el informe como PDF junto a tu CV. Esto crea un diferenciador concreto y verificable entre miles de solicitudes similares.
        </p>

      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Dale una base sólida a tu solicitud</p>
          <p className="text-sm text-gray-600">El informe de preparación gratuito de Eduentry demuestra tu aptitud a los empleadores antes de conocerte. Complétalo en 20 minutos y descárgalo al instante.</p>
        </div>
        <Link href="https://eduentry.ai/es" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Obtener informe gratis
        </Link>
      </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">Solicita directamente a empresas pequeñas</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Los programas formales de las grandes empresas son extremadamente competitivos. Las pequeñas y medianas empresas, sin embargo, a menudo no reciben solicitudes en absoluto — porque no publican prácticas formales. Un correo bien preparado y personalizado a una agencia de marketing local, un despacho de abogados, una startup tecnológica o una firma de contabilidad obtiene con frecuencia una respuesta positiva. No una plantilla — un correo real: uno que muestre que has investigado la empresa, explique lo que puedes aportar y mencione tu informe de preparación.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Preguntas frecuentes</h2>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">¿A qué edad se puede solicitar unas prácticas?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          En España, los estudiantes de Educación Secundaria Obligatoria (14–16 años) pueden participar en el módulo de Formación en Centros de Trabajo (FCT). En Bachillerato (16–18 años), los acuerdos de colaboración con empresas permiten acceder a prácticas voluntarias. Cuanto antes empieces, más tiempo tendrás para desarrollar una narrativa profesional sólida antes de las solicitudes a la universidad.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">¿Qué pongo en mi CV si no tengo experiencia?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Renombra la sección "Experiencia" como "Experiencia relevante" e incluye: proyectos escolares con resultados medibles (premios en competencias, delegado de clase, capitán de equipo deportivo), programas de experiencia laboral virtual completados (certificados de Springpod, Forage), proyectos personales y voluntariado. La incorporación más importante: un informe de preparación de Eduentry — esto equilibra la falta de experiencia con evidencia concreta de aptitud.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">¿Un informe de preparación realmente marca la diferencia en las solicitudes de prácticas?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sí — especialmente cuando se solicita sin experiencia previa. Cuando un empleador compara dos solicitudes similares — una que simplemente afirma "me interesa este campo", otra que dice "mi evaluación de aptitud me situó en el cuartil superior en pensamiento analítico y comprensión lectora" — el segundo candidato destaca definitivamente. El informe aporta evidencia, no solo intención.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Da tu primer paso hacia tu futuro</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La paradoja de la experiencia hace que muchos estudiantes se rindan antes de empezar. Pero el enfoque de esta guía invierte la paradoja: mide tu potencial, hazlo visible y preséntalo a través de los canales adecuados. Completar una experiencia laboral virtual, iniciar un proyecto personal u obtener un informe de competencias — cualquiera de estas acciones invalida la objeción "no tengo experiencia."
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La investigación de Education and Employers lo demuestra: empezar pronto — tener cuatro o más encuentros con empleadores antes de los 16 años — reduce en cinco veces la probabilidad de estar desempleado a los 19. Esa es una ventaja alcanzable completando un solo programa de experiencia laboral virtual, iniciando un proyecto personal y obteniendo un informe de preparación.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Para llegar a las solicitudes universitarias con una narrativa sólida, empieza hoy. El primer paso más práctico: completa la evaluación gratuita de Eduentry, obtén tu informe de competencias y añade una base concreta a tu primera solicitud.
        </p>
      </section>
    </>
  ),

  'what-is-the-11-plus-exam-complete-guide': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Cada año, familias de toda Inglaterra viven la misma experiencia: un niño que es el primero de su clase, constantemente elogiado por sus profesores y aparentemente adelantado en todas las asignaturas — que luego hace su primer examen de práctica del 11+ y obtiene una puntuación que parece imposible. Esta guía explica por qué ocurre esa desconexión, qué mide realmente el 11+ y cómo evaluar con precisión el nivel real de tu hijo antes de comprometerte con meses de preparación.
      </p>
      <p className="text-gray-700 leading-relaxed">
        La conclusión clave que lo cambia todo: el 11+ no evalúa conocimientos del currículo. Evalúa capacidad de razonamiento. Estas se superponen, pero no son lo mismo. Un niño que destaca en ciencias e historia de 5.º curso puede tener un perfil de razonamiento verbal poco desarrollado que el colegio nunca ha necesitado medir. El examen lo revelará de inmediato.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué es el examen 11+ y para quién es?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El 11+ es un examen de acceso selectivo que realizan los niños de 6.º de primaria (generalmente 10-11 años) como requisito principal para entrar en grammar schools y algunas escuelas independientes selectivas en Inglaterra e Irlanda del Norte. Su nombre deriva de la práctica histórica de aplicarlo a los once años (o "once más"). Hoy es el mecanismo por el cual las escuelas estatales académicamente selectivas identifican a sus alumnos.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las grammar schools son colegios estatales gratuitos que seleccionan a sus alumnos en función de la capacidad académica, no de la geografía, la religión ni el nivel socioeconómico. Representan un segmento pequeño pero intensamente competitivo del sistema educativo secundario británico.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">GL Assessment vs CEM: los dos formatos del examen</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Antes de comprar un solo cuaderno de ejercicios o contratar un tutor, identifica qué institución de evaluación usa el colegio al que aspiras. Los dos proveedores principales tienen formatos, énfasis y enfoques distintos.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {[
            { name: 'GL Assessment', detail: 'Divide inglés, matemáticas, razonamiento verbal y no verbal en exámenes independientes calificados por separado. Se usa en Kent, Essex, Hertfordshire, Berkshire, Trafford y la mayoría de zonas con grammar schools. Los tipos de preguntas son más aprendibles con práctica dirigida.' },
            { name: 'CEM (Durham)', detail: 'Integra múltiples competencias en menos exámenes sin etiquetarlos por asignatura. Se usa en Buckinghamshire, Wiltshire y algunos colegios de Birmingham. Diseñado específicamente para resistir la preparación con tutores: evalúa la capacidad cognitiva subyacente de una forma más difícil de preparar directamente.' },
          ].map(({ name, detail }) => (
            <div key={name} className="border border-gray-100 rounded-xl p-5">
              <div className="font-semibold text-gray-900 mb-2">{name}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{detail}</p>
            </div>
          ))}
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Inscripción y plazos</h3>
        <p className="text-gray-700 leading-relaxed">
          La inscripción suele abrirse en abril-mayo de 5.º curso y cierra en junio. El examen se realiza en septiembre u octubre de 6.º curso — esto significa que la preparación debe estar prácticamente terminada antes de que empiece el último año de primaria.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Los 4 pilares clave del examen 11+</h2>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Inglés</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          La sección de inglés evalúa comprensión lectora, gramática y puntuación, vocabulario y, en algunos casos, escritura creativa o extensa. Es la asignatura más cercana al currículo escolar, pero el formato del examen introduce retos específicos: preguntas de comprensión basadas en inferencias, requisitos de citación de evidencias y escritura bajo estrictas limitaciones de tiempo.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Matemáticas</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las matemáticas del 11+ van mucho más allá del currículo estándar de 5.º-6.º curso. Los temas incluyen fracciones, decimales y porcentajes, razón y proporción, álgebra básica y sucesiones, geometría y resolución de problemas en varios pasos. Críticamente, todos los cálculos se realizan sin calculadora. La velocidad y precisión del cálculo mental son esenciales.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Razonamiento verbal</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          El razonamiento verbal (RV) es la sección que más sorprende a las familias. Evalúa el pensamiento lógico expresado a través del lenguaje: analogías de palabras, códigos de palabras, clasificación, secuencias de letras, palabras compuestas y palabras ocultas. Ninguno de estos tipos de preguntas aparece en el currículo de primaria. La mayoría de los niños obtienen entre el 50-65% en su primer examen de práctica, no porque les falte la capacidad subyacente, sino porque el formato es completamente desconocido. La buena noticia: los resultados en RV mejoran rápidamente con práctica estructurada.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Razonamiento no verbal</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          El razonamiento no verbal (RNV) evalúa la lógica espacial abstracta mediante patrones y formas: matrices, completar series, analogías de formas, rotaciones y reflexiones. Mide la capacidad espacial-cognitiva más directamente que el conocimiento aprendido. A diferencia del RV, el RNV es más difícil de mejorar significativamente con práctica: la capacidad de razonamiento espacial subyacente se desarrolla gradualmente. Sin embargo, la familiaridad con los tipos de preguntas reduce considerablemente los errores innecesarios.
        </p>
        <Callout>
          <strong className="text-indigo-900">Clave:</strong> De las cuatro asignaturas, el razonamiento verbal suele mostrar la mayor mejora con preparación dirigida. El razonamiento no verbal muestra la menor. La distribución del tiempo de preparación debería reflejar esto.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por qué las notas escolares no predicen el resultado del 11+</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Las notas escolares miden una sola cosa: qué tan bien ha dominado un niño el currículo nacional hasta la fecha. El currículo de 5.º curso no incluye razonamiento verbal. No incluye completar patrones abstractos. No requiere aritmética mental bajo presión de tiempo sin calculadora. El 11+ evalúa extensamente todo esto.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La implicación funciona en ambas direcciones. Un niño que parece promedio en el aula puede tener una capacidad de razonamiento excepcional que el trabajo escolar estándar simplemente nunca ha requerido. Estos niños suelen ser los que más se benefician de una preparación específica para el 11+: la capacidad siempre estuvo ahí, simplemente no se había medido correctamente.
        </p>
        <p className="text-gray-700 leading-relaxed">
          La pregunta correcta al inicio de la preparación no es <em>"¿le va bien a mi hijo en el colegio?"</em>, sino: <em>"¿cuál es la posición percentil estandarizada actual de mi hijo en cada uno de los cuatro dominios del 11+?"</em> La única forma de obtener esta segunda respuesta es mediante una evaluación calibrada para el 11+, no una nota escolar.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué es una buena puntuación en el 11+?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          El 11+ informa los resultados como una <strong>Puntuación de Edad Estandarizada (SAS)</strong>, donde 100 es la media de la población y cada incremento de 15 puntos representa una desviación típica. Una puntuación de 115 corresponde al percentil 84: mejor que el 84% de los niños de su edad a nivel nacional.
        </p>
        <ul className="space-y-4 mb-6">
          <Bullet><strong>La mayoría de grammar schools fuera de Londres (Kent, Essex, Hertfordshire, Trafford):</strong> SAS 111-118, aproximadamente percentil 77-88 nacional.</Bullet>
          <Bullet><strong>Grammar schools selectivas de Londres (zona Sutton):</strong> SAS 118-125, aproximadamente percentil 88-95.</Bullet>
          <Bullet><strong>Las más competitivas de Londres (Barnet — QE Boys, Henrietta Barnett):</strong> SAS 127-132 — top 2-4% nacional.</Bullet>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Una distinción crítica: una <em>nota de aprobado</em> (alcanzar el umbral) no es lo mismo que <em>recibir una oferta de plaza</em>. En colegios con exceso de demanda, un niño que alcanza el umbral puede no recibir una plaza — estas se asignan a los niños con mayor puntuación dentro del área de captación.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Los 3 errores más comunes de los padres durante la preparación</h2>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Error 1 — Practicar sin un diagnóstico previo</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          El patrón de preparación más habitual: los padres compran una pila de cuadernos de práctica en las cuatro asignaturas y empiezan a trabajar desde la primera página. El niño practica con regularidad. El progreso parece tangible. Luego, un examen de prueba revela que una asignatura — a menudo la que recibió menos atención — es dramáticamente más débil. Este patrón desperdicia una enorme cantidad de tiempo de preparación.
        </p>
        <ul className="space-y-3 mb-4">
          <Cross>Empezar exámenes de práctica sin una línea base por asignatura</Cross>
          <Cross>Dedicar el mismo tiempo a las cuatro asignaturas independientemente del rendimiento actual</Cross>
          <Check>Haz primero una evaluación diagnóstica. Identifica las 2-3 áreas más débiles. Enfoca la preparación ahí.</Check>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Error 2 — Interpretar porcentajes de respuestas correctas</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          "Sacó un 78% en ese examen de práctica, ¿es bueno?" Es imposible responder sin saber qué tan difícil era el examen. Un 78% en un examen fácil puede representar un rendimiento más débil que un 65% en uno difícil. Por eso el propio 11+ informa los resultados como puntuación estandarizada y no como porcentaje. Una puntuación estandarizada convierte una calificación bruta en un número que tiene en cuenta la dificultad del test, la edad del niño y el rendimiento de una gran población de referencia.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Error 3 — Generar ansiedad antes del examen</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          La investigación sobre la ansiedad ante exámenes en niños de 10-11 años es inequívoca: la ansiedad alta perjudica el rendimiento, especialmente en tareas de memoria de trabajo. Los tests de razonamiento verbal y no verbal dependen intensamente de la memoria de trabajo. Mantén las conversaciones sobre los resultados analíticas — "¿qué tipos de preguntas te resultaron más difíciles?" — en lugar de evaluativas. Normaliza los resultados bajos iniciales como información diagnóstica.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo evaluar con precisión el nivel real de tu hijo en el 11+</h2>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Tests adaptativos: la máxima información de cada pregunta</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un Test Adaptativo Informatizado (TAI) funciona de forma diferente a un examen de práctica estático. Después de cada pregunta, el sistema actualiza la estimación de la capacidad actual del niño y selecciona la siguiente pregunta al nivel de dificultad que proporciona la mayor información nueva. Cada pregunta es informativa; ninguna se desperdicia en los extremos demasiado fáciles o demasiado difíciles.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          El resultado es una estimación de capacidad más precisa usando menos preguntas que un examen estático. Un TAI alcanza la misma precisión de medición que un examen estático de 45 preguntas usando solo 15-20 preguntas adaptativas por asignatura.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">La base psicométrica de la evaluación Eduentry</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Eduentry utiliza la <strong>Teoría de Respuesta al Ítem Logística de 2 Parámetros (2PL TRI)</strong> con estimación Máxima A Posteriori (MAP) — el mismo marco psicométrico que PISA, GCSE, CAT4 y la mayoría de las evaluaciones cognitivas profesionales. Cada pregunta tiene parámetros calibrados de dificultad y poder discriminativo. La puntuación final se sitúa en la escala SAS estándar (media 100, DT 15) utilizada por GL Assessment.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Esto significa que una puntuación de 115 en Eduentry es directamente comparable a una puntuación de 115 en GL Assessment — no una aproximación, sino una medida matemáticamente equivalente en la misma escala.
        </p>

      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Descubre el nivel real de tu hijo en el 11+ — gratis</p>
          <p className="text-sm text-gray-600">Evaluación académica adaptativa gratuita para niños de 6 a 17 años. Puntuación estandarizada en las cuatro asignaturas del 11+.</p>
        </div>
        <Link href="https://eduentry.com" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Iniciar evaluación
        </Link>
      </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Construir una rutina de preparación estructurada sin agotarse</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La evidencia sobre la preparación para el 11+ es consistente: la práctica moderada y regular durante un período largo produce mejores resultados que el estudio intensivo a corto plazo. El marco que funciona para la mayoría de las familias sigue un arco de 12-18 meses.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">4.º curso / principios de 5.º: construir las bases</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Realiza una evaluación diagnóstica de referencia. Revisa los resultados con tu hijo en un contexto sin presión. Identifica las 2-3 asignaturas más débiles. Comienza 20-25 minutos de práctica diaria dirigida en esas áreas: ampliación de vocabulario para RV, aritmética mental para matemáticas, trabajo con patrones visuales para RNV. Fomenta la lectura diaria para inglés.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">5.º curso: práctica estructurada</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Introduce cuadernos de práctica específicos por asignatura para las áreas más débiles. Empieza con ejercicios sin tiempo para aprender los tipos de preguntas, luego añade gradualmente límites de tiempo para desarrollar la velocidad. Vuelve a evaluar con una prueba diagnóstica estandarizada cada 3-4 meses.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Verano de 5.º – septiembre de 6.º: fase de exámenes de práctica</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Empieza exámenes completos en condiciones cronometradas de examen. 2-3 exámenes de práctica por semana es el volumen adecuado; más produce rendimientos decrecientes y ansiedad creciente. Después de cada examen, analiza qué tipos de preguntas generaron errores — aquí es donde está el valor de la preparación.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">La última semana: detén la práctica intensiva</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          En la semana previa al examen, detén la práctica intensiva de exámenes. El objetivo de esta semana es descanso, rutina y confianza. Un niño que ha seguido un programa de preparación de 12-18 meses está tan preparado como puede estar.
        </p>
        <Callout color="emerald">
          <strong className="text-emerald-900">El primer paso más importante:</strong> Antes de cualquier libro de ejercicios, tutor o examen de práctica — haz una evaluación diagnóstica gratuita para entender exactamente dónde está tu hijo en este momento. Todo lo demás parte de ese dato.
        </Callout>
      </section>
    </>
  ),
  'character-strengths-academic-success': (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        Dos niños. El mismo colegio, el mismo tutor, las mismas horas de estudio. A los 16 años, uno alcanza sistemáticamente buenos resultados; el otro es inteligente pero inconsistente. En la mayoría de los casos, la explicación no es cognitiva: ambos niños tienen la capacidad. La diferencia está en el carácter — concretamente, en un conjunto de cinco rasgos medibles que la investigación educativa ha relacionado repetidamente con los resultados académicos.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Esos rasgos no son innatos. Las notas escolares no los revelan. Y casi nunca se tratan en las reuniones de padres. Esta guía explica qué son, qué dice la evidencia y qué puedes hacer con cada uno de ellos.
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">El Test VIA de Fortalezas de Carácter: 24 Rasgos y 6 Virtudes</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La Clasificación VIA de Fortalezas de Carácter, desarrollada por los psicólogos Martin Seligman y Christopher Peterson en la Universidad de Pensilvania, identifica <strong>24 rasgos de personalidad organizados en 6 virtudes</strong>: Sabiduría, Coraje, Humanidad, Justicia, Templanza y Trascendencia. Validado en más de 50 culturas, es el estándar de oro mundial del análisis de personalidad infantil en psicología positiva.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          A diferencia de los sistemas de tipología de personalidad que clasifican a las personas en categorías fijas, las fortalezas VIA están presentes en distintos grados en todas las personas — y, fundamentalmente, responden al desarrollo deliberado. Un niño con poca perseverancia a los 9 años no está en una trayectoria predeterminada. Esa puntuación es un punto de partida, no una sentencia.
        </p>
        <p className="text-gray-700 leading-relaxed">
          El <Link href="/es/evaluacion-de-personalidad" className="text-indigo-600 hover:underline font-medium">test de personalidad infantil gratuito de Eduentry</Link> mide los 24 rasgos de carácter en niños de 6 a 17 años mediante observación parental, calibrado para cuatro niveles de edad. Genera un perfil de Fortalezas Insignia (las 5 más altas), Pilares de Crecimiento y actividades de desarrollo personalizadas con un informe de desarrollo impulsado por IA. Tarda menos de 15 minutos y es completamente gratuito.
        </p>
      </section>

      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 my-6">
        <div className="flex-1">
          <p className="font-semibold text-gray-900 mb-1">Descubre las fortalezas de carácter de tu hijo — gratis</p>
          <p className="text-sm text-gray-600">Evaluación de personalidad basada en VIA para edades de 6 a 20 años. Identifica Fortalezas Insignia, Pilares de Crecimiento y actividades personalizadas en menos de 15 minutos.</p>
        </div>
        <Link href="/es/evaluacion-de-personalidad" className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
          Iniciar evaluación gratuita
        </Link>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Las 5 fortalezas de carácter que mejor predicen el éxito académico</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          Las 24 fortalezas VIA abarcan desde la amabilidad hasta la espiritualidad. Pero cuando los investigadores estudian específicamente los resultados académicos — notas, logros, rendimiento educativo a largo plazo — cinco fortalezas emergen de forma consistente como las más predictivas. Cabe señalar que abarcan tres virtudes diferentes, lo que nos dice que el éxito académico no es puramente una cuestión de rasgos de &ldquo;habilidades de estudio&rdquo;.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">1. Autorregulación <span className="text-sm font-normal text-indigo-600 ml-2">Templanza</span></h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              En un estudio publicado en <em>Psychological Science</em>, Duckworth y Seligman (2005) encontraron que la autodisciplina predecía el rendimiento académico mejor que el cociente intelectual — explicando el doble de varianza en el expediente, la asistencia, la realización de tareas y el tiempo frente a las pantallas. Este hallazgo se ha replicado múltiples veces desde entonces.
            </p>
            <p className="text-gray-700 leading-relaxed">
              En un niño, la autorregulación se manifiesta como la capacidad de comenzar los deberes sin que se lo pidan, resistir las distracciones cuando hay una tarea sin terminar y mantener la concentración en una materia difícil en lugar de rendirse. Un niño con baja autorregulación no es perezoso — está experimentando una dificultad normal para manejar impulsos en competencia. La brecha entre querer estudiar y realmente hacerlo es un reto regulatorio, no motivacional.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">2. Amor por el aprendizaje <span className="text-sm font-normal text-indigo-600 ml-2">Sabiduría</span></h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              Park y Peterson (2009), estudiando las fortalezas de carácter en niños en edad escolar de varios países, encontraron que el amor por el aprendizaje era el que más directamente se correlacionaba con el rendimiento académico. El mecanismo es sencillo: un niño que encuentra intrínsecamente gratificante adquirir conocimientos leerá más allá de lo requerido, volverá voluntariamente a conceptos difíciles y abordará nuevas materias con entusiasmo en lugar de resistencia.
            </p>
            <p className="text-gray-700 leading-relaxed">
              En la práctica, el amor por el aprendizaje se parece a un niño que hace preguntas de seguimiento después de que le explican algo, que ve documentales por interés propio o que recuerda datos de temas que le apasionan con un nivel de detalle excepcional. Es distinto a la curiosidad: la curiosidad impulsa la pregunta; el amor por el aprendizaje impulsa el estudio sostenido de la respuesta.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">3. Perseverancia <span className="text-sm font-normal text-indigo-600 ml-2">Coraje</span></h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              La investigación sobre el &ldquo;grit&rdquo; de Angela Duckworth — que operacionaliza el grit como perseverancia en el esfuerzo combinada con consistencia de interés — ha demostrado que predice el expediente, las tasas de graduación y el logro a largo plazo en estudios longitudinales. Su artículo de 2007 en el <em>Journal of Personality and Social Psychology</em> encontró que el grit predecía mejor la retención en West Point que la propia evaluación compuesta de la Academia.
            </p>
            <p className="text-gray-700 leading-relaxed">
              En un niño, la perseverancia se ve cuando vuelve a un problema que no pudo resolver el día anterior en lugar de saltárselo, cuando continúa un proyecto más allá del mínimo requerido, y cuando los contratiempos — una mala nota, un intento fallido — no interrumpen el esfuerzo durante un período prolongado.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">4. Curiosidad <span className="text-sm font-normal text-indigo-600 ml-2">Sabiduría</span></h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              Un metaanálisis de Von Stumm, Hell y Chamorro-Premuzic (2011) en <em>Perspectives on Psychological Science</em> encontró que la curiosidad intelectual — la &ldquo;mente hambrienta&rdquo; — es un predictor significativo e independiente del rendimiento académico, separado tanto del cociente intelectual como de la responsabilidad. Los autores la llamaron el &ldquo;tercer pilar&rdquo; del rendimiento académico.
            </p>
            <p className="text-gray-700 leading-relaxed">
              La curiosidad es lo que lleva a un niño a notar una laguna en su comprensión y querer activamente cerrarla. Genera el hábito de preguntar &ldquo;¿por qué funciona esto?&rdquo; en lugar de aceptar explicaciones superficiales. Los niños curiosos codifican la información más profundamente porque su atención está genuinamente comprometida, no solo dirigida.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">5. Vitalidad <span className="text-sm font-normal text-indigo-600 ml-2">Coraje</span></h3>
            <p className="text-gray-700 leading-relaxed mb-3">
              La vitalidad — acercarse a la vida con energía, entusiasmo e inversión plena — está fuertemente asociada con el compromiso escolar. La investigación de Peterson, Ruch, Beermann, Park y Seligman (2007) encontró la vitalidad entre las fortalezas más consistentemente vinculadas a la satisfacción vital y el compromiso académico en todos los grupos de edad. Un niño con alta vitalidad tiene menos probabilidades de desconectarse del colegio y más probabilidades de invertir energía incluso en tareas desafiantes.
            </p>
            <p className="text-gray-700 leading-relaxed">
              La vitalidad también es una de las fortalezas más sensibles a las condiciones físicas. El sueño, el ejercicio y la nutrición tienen efectos directos y documentados sobre su expresión — lo que significa que los padres pueden influir significativamente en ella a través del estilo de vida. Veinte minutos de actividad física antes de una sesión de estudio no es una distracción del aprendizaje. Es una preparación para él.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Por qué el análisis de carácter es crucial para los adolescentes</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Entre los 14 y 17 años, la presión académica, la preparación para los exámenes y la elección universitaria confluyen simultáneamente. Un análisis de personalidad y carácter en este período aclara qué áreas son naturalmente fuertes y cuáles requieren esfuerzo deliberado. Para un adolescente con puntuaciones bajas en perseverancia y autorregulación, esto no es una etiqueta — es un mapa concreto para intervenciones dirigidas antes de entrar en un ciclo de exámenes.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que la investigación NO dice</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          La investigación que establece estas cinco fortalezas como predictores académicos no afirma que sean innatas, genéticamente determinadas o fuera del alcance del entorno y la práctica deliberada. Este es el punto más importante para los padres.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La autorregulación, la perseverancia y la vitalidad son especialmente sensibles al entorno y a la rutina. El marco que usan los adultos ante la dificultad — &ldquo;aún no lo has dominado&rdquo; frente a &ldquo;no puedes hacer esto&rdquo; — la estructura del entorno de estudio, la presencia de actividad física y sueño suficiente: todos estos factores tienen efectos documentados sobre la expresión de las fortalezas de carácter.
        </p>
        <Callout>
          <strong className="text-indigo-900">La implicación práctica:</strong> Conocer el perfil actual de fortalezas de carácter de tu hijo no se trata de etiquetarlo. Se trata de saber dónde la inversión dirigida y basada en evidencia producirá el mayor retorno en su desarrollo — antes de que empiece un ciclo de exámenes, no durante él.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Una actividad práctica por fortaleza</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          Cada actividad está diseñada para crear una repetición de baja presión de la fortaleza objetivo en un contexto real. Prueba una durante dos semanas antes de evaluar los resultados.
        </p>
        <ul className="space-y-5 mb-6">
          <Bullet>
            <strong>Autorregulación — la intención de implementación.</strong> La investigación de Peter Gollwitzer muestra que escribir &ldquo;Cuando ocurra X, haré Y&rdquo; (por ejemplo, &ldquo;Cuando termine de cenar, abriré mi libro de texto durante 20 minutos antes de coger el móvil&rdquo;) produce un seguimiento significativamente más sólido que las intenciones generales. Ayuda a tu hijo a escribir tres intenciones de implementación específicas para los deberes al inicio de cada semana y revísalas al final.
          </Bullet>
          <Bullet>
            <strong>Amor por el aprendizaje — la noche de la enciclopedia.</strong> Una vez a la semana, deja que tu hijo elija cualquier tema que le interese genuinamente — un evento histórico, un récord deportivo, una especie animal — y pase 20 minutos leyendo tan profundo como quiera. Sin deberes, sin examen. El objetivo es construir el hábito de aprender por el placer de hacerlo.
          </Bullet>
          <Bullet>
            <strong>Perseverancia — el diario del &ldquo;todavía no&rdquo;.</strong> Lleva un registro compartido de las habilidades y problemas en los que tu hijo está trabajando pero aún no ha dominado. Cada entrada dice: &ldquo;[Habilidad] — todavía no — último intento: [fecha].&rdquo; Revisarlo semanalmente normaliza el esfuerzo continuo como el estado estándar, no como evidencia de fracaso. Este enfoque viene directamente de la investigación sobre la mentalidad de crecimiento de Carol Dweck.
          </Bullet>
          <Bullet>
            <strong>Curiosidad — el tarro &ldquo;me pregunto&rdquo;.</strong> Coloca un tarro en la mesa de la cocina con papelitos. Cada vez que se le ocurra una pregunta a tu hijo durante el día, la escribe y la echa al tarro. Una vez a la semana, escoged juntos una pregunta y dedicad 15 minutos a encontrar una respuesta real. La curiosidad crece cuando las preguntas se tratan como valiosas, no como inconvenientes.
          </Bullet>
          <Bullet>
            <strong>Vitalidad — movimiento antes del estudio.</strong> Un metaanálisis de 2012 en <em>Pediatrics</em> confirmó que la actividad física breve antes de tareas cognitivas mejora significativamente la atención, la velocidad de procesamiento y la función ejecutiva en niños en edad escolar. Veinte minutos de movimiento antes de una sesión de estudio — un paseo, un rato en bicicleta, cinco minutos de saltos — no es una distracción del aprendizaje. Es una preparación para él.
          </Bullet>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Guías relacionadas</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/es/evaluacion-de-personalidad', tag: 'Evaluación', title: 'Evaluación de personalidad VIA gratuita — Edades 6–20' },
            { href: '/blog/understanding-child-strengths-weaknesses-high-school', tag: 'Guía', title: 'Comprender las fortalezas y debilidades de tu hijo antes del instituto' },
            { href: '/blog/discover-school-age-childs-hidden-strengths', tag: 'Guía', title: 'Descubre las fortalezas ocultas de tu hijo en edad escolar' },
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

  'fortalezas-debilidades-nino-7-14-anos': (
    <>
      <section className="mb-10">
        <p className="text-gray-700 leading-relaxed mb-4">
          &ldquo;Le cuesta la matemática, ¿es normal?&rdquo; &ldquo;Le encanta leer pero los números no le entran.&rdquo; &ldquo;Termina antes que todos pero no puede sentarse a escribir.&rdquo; Todas estas preguntas apuntan a lo mismo: entender dónde están las verdaderas fortalezas de tu hijo, y dónde necesita apoyo real.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          La dificultad es que el cerebro entre los 7 y los 14 años cambia rápidamente. Lo que parece &ldquo;débil&rdquo; a los 8 años puede madurar espontáneamente a los 10. Y al revés: lo que parecía sin problemas en primaria puede revelar una brecha real al pasar a secundaria.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Esta guía explica cuatro ventanas de desarrollo entre los 7 y los 14 años, qué fortalezas y debilidades son típicas en cada etapa, cuáles merecen atención, y cómo construir un perfil objetivo de tu hijo.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Qué significan realmente fortalezas y debilidades?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Muchos padres equiparan &ldquo;fortaleza&rdquo; con &ldquo;buena nota&rdquo;. Sin embargo, la nota escolar es un resultado; la fortaleza es la capacidad cognitiva subyacente que produce ese resultado. Las capacidades cognitivas se dividen en cuatro ejes principales:
        </p>
        <ul className="mb-4 space-y-2">
          <li><strong>Razonamiento verbal:</strong> comprensión del lenguaje, relaciones entre palabras, interpretación de textos.</li>
          <li><strong>Razonamiento numérico:</strong> patrones numéricos, relaciones matemáticas, pensamiento cuantitativo.</li>
          <li><strong>Pensamiento visoespacial:</strong> rotación mental de formas, lectura de mapas, diseño.</li>
          <li><strong>Memoria de trabajo y funciones ejecutivas:</strong> procesar información mientras se mantiene, planificar, gestionar la atención.</li>
        </ul>
        <Callout color="indigo">
          <strong>Regla básica:</strong> Una debilidad relativa dentro del perfil no es un problema — es un mapa. Una desviación marcada respecto a las normas de edad merece atención.
        </Callout>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">7–8 años: Grandes diferencias, sin alarmar</h2>
        <ul className="mb-4 space-y-1">
          <li><strong>Fortalezas comunes:</strong> fluidez verbal, pensamiento visoespacial (puzzles, Lego, dibujo), reconocimiento de patrones numéricos, aprendizaje por comprensión.</li>
          <li><strong>Lo que es normal a esta edad:</strong> dificultad para organizar la escritura, corta duración de la atención (20–30 min máximo), lentitud para memorizar las tablas (normal hasta finales de 3.º), dificultad con lo abstracto.</li>
        </ul>
        <Callout color="amber">
          <strong>¿Cuándo preocuparse?</strong> Si después de 3.º la lectura sigue siendo silábica, vale la pena investigarlo. La dislexia detectada a tiempo responde mucho mejor a la intervención.
        </Callout>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">9–10 años: La comprensión supera a la lectura</h2>
        <ul className="mb-4 space-y-1">
          <li><strong>Fortalezas comunes:</strong> razonamiento lógico, argumentación verbal, puzzles espaciales, memoria para detalles.</li>
          <li><strong>Lo que merece atención:</strong> mala comprensión a pesar de lectura fluida, dificultades persistentes con problemas matemáticos escritos, composiciones en 5.º todavía sin estructura.</li>
        </ul>
        <Callout color="emerald">
          <strong>La mayor oportunidad de esta edad:</strong> Un razonamiento verbal fuerte determina el rendimiento en lengua, historia y ciencias sociales. Un fuerte razonamiento numérico es el precursor del éxito en matemáticas y ciencias.
        </Callout>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">11–12 años: La memoria de trabajo entra en juego</h2>
        <ul className="mb-4 space-y-1">
          <li><strong>Fortalezas comunes:</strong> reconocimiento de patrones abstractos, razonamiento verbal profundo, pensamiento sistemático, resolución creativa de problemas.</li>
          <li><strong>Lo que parece debilidad pero suele ser sobrecarga ejecutiva:</strong> desorganización, dificultades para planificar, deberes inacabados, &ldquo;olvidos&rdquo; repetidos.</li>
        </ul>
        <Callout color="amber">
          <strong>A tener en cuenta:</strong> Lo que se interpreta como &ldquo;pereza&rdquo; o &ldquo;falta de motivación&rdquo; a esta edad suele ser la sobrecarga de un sistema ejecutivo en desarrollo, no falta de inteligencia.
        </Callout>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">13–14 años: El perfil se vuelve legible</h2>
        <ul className="mb-4 space-y-1">
          <li><strong>Fortalezas comunes:</strong> razonamiento abstracto, lectura analítica, razonamiento numérico, metacognición (saber lo que se sabe).</li>
          <li><strong>Lo que merece atención:</strong> ansiedad ante exámenes paralizante, caída de la velocidad lectora bajo presión, dificultades para integrar varios conceptos.</li>
        </ul>
        <Callout color="indigo">
          <strong>Antes de elegir itinerario:</strong> Ver objetivamente el perfil verbal y numérico de tu hijo vale mucho más que &ldquo;le gustan las mates&rdquo; o &ldquo;tiene buena lengua&rdquo;.
        </Callout>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">5 pasos concretos como padre o madre</h2>
        <ul className="mb-4 space-y-3">
          <li><strong>1. Establece una línea base.</strong> Documenta el perfil actual mediante evaluación u observación sistemática.</li>
          <li><strong>2. Parte del punto fuerte.</strong> Antes de reforzar lo débil, reconoce y celebra lo fuerte.</li>
          <li><strong>3. No abordes la debilidad del mismo modo.</strong> Más ejercicios no suele bastar; otro modo de presentación o un puente desde la fortaleza es más eficaz.</li>
          <li><strong>4. Evita comparar con hermanos y compañeros.</strong> La referencia es tu hijo ayer, no los demás.</li>
          <li><strong>5. Reevalúa cada seis meses.</strong> El perfil cambia — lo que era cierto a los 7 puede no aplicarse a los 10.</li>
        </ul>
        <Callout color="emerald">
          <strong>Para concluir:</strong> El perfil de tu hijo no es un veredicto — es un mapa. Saber dónde está ahora es la herramienta más poderosa para decidir sobre escuela, apoyo y expectativas de futuro.
        </Callout>
      </section>
    </>
  ),

}

export function getSpanishBlogContent(slug: string): React.ReactNode {
  return ES_CONTENT[slug] ?? US_CONTENT[slug] ?? null
}
