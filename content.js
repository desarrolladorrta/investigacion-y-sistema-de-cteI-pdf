window.RED_PAGES = [
  {
    title: 'Investigación y Sistema de CTeI',
    shortTitle: 'Apertura',
    section: 'Contexto colombiano e institucional',
    className: 'page-cover',
    html: `
      <div class="cover-stamp">Cartografía para investigar</div>
      <h1>Investigación y Sistema de CTeI</h1>
      <div class="lede-rule"></div>
      <p class="lead">Las preguntas de investigación nacen en contextos concretos. Cada situación se conecta con personas, instituciones, decisiones y conocimientos previos.</p>
      <div class="question-block">
        <small>Pregunta de apertura</small>
        <p>¿Con qué actores, instituciones y capacidades se relaciona la situación que a usted le interesa comprender?</p>
      </div>
      <button class="inline-action" type="button" data-dialog-id="opening-map">
        Activar mapa de contexto
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
      </button>
      <svg class="cover-network" viewBox="0 0 500 500" aria-hidden="true">
        <circle cx="250" cy="250" r="175"/><circle cx="250" cy="250" r="115"/><circle cx="250" cy="250" r="55"/>
        <path d="M75 250h350M250 75v350M126 126l248 248M374 126 126 374"/>
        <circle class="node" cx="250" cy="75" r="8"/><circle class="node" cx="425" cy="250" r="8"/><circle class="node" cx="126" cy="374" r="8"/><circle class="node" cx="250" cy="250" r="11"/>
      </svg>`
  },
  {
    title: 'Índice de navegación',
    shortTitle: 'Índice',
    section: 'Rutas de lectura',
    html: `
      <h2>Un recorrido de la situación al sistema</h2>
      <p class="lead">La lectura avanza en tres movimientos: reconocer relaciones, situarlas en Colombia y conectarlas con las capacidades de CECAR.</p>
      <ol class="index-list">
        <li>Investigar desde un contexto</li><li>Pensar la CTeI como sistema</li><li>El SNCTI colombiano</li>
        <li>Actores y relaciones</li><li>Recorridos del conocimiento</li><li>Política Nacional de CTeI</li>
        <li>Necesidades y territorio</li><li>El sistema de investigación en CECAR</li><li>Grupos y formación investigativa</li>
        <li>Humanidades y Educación</li><li>Ciencias Económicas y Administrativas</li><li>Caso aplicado</li>
        <li>Síntesis y actividad</li><li>Glosario, recursos y referencias</li>
      </ol>`
  },
  {
    title: 'Investigar desde un contexto',
    shortTitle: 'Investigar desde un contexto',
    section: 'Introducción',
    html: `
      <h2>Investigar comienza antes de redactar un problema</h2>
      <p class="lead">Comienza cuando una situación despierta interés y aparecen preguntas sobre aquello que se observa, se conoce parcialmente o necesita ser comprendido.</p>
      <p>Las situaciones no existen aisladas. Una dificultad en procesos de lectura puede relacionarse con estudiantes, docentes, familias, instituciones educativas, políticas y conocimientos previos. Una problemática ambiental puede involucrar comunidades, autoridades, empresas, organizaciones y grupos científicos.</p>
      <p>La perspectiva de sistemas de CTeI ayuda a reconocer esas relaciones. En este momento no se busca convertir de inmediato la situación en un problema formal, sino observar <strong>qué contexto rodea el interés, quiénes intervienen y qué conocimiento podría aportar una investigación</strong>.</p>
      <div class="question-block"><small>Reflexión disciplinar</small><p>Seleccione una situación cercana a su campo y reconozca quiénes la conocen, quiénes intervienen y quiénes podrían utilizar conocimiento nuevo.</p></div>
      <button class="inline-action" type="button" data-dialog-id="discipline-reflection">Construir mi primera lectura</button>`
  },
  {
    title: 'Pensar la CTeI como sistema',
    shortTitle: 'CTeI como sistema',
    section: 'Capítulo 1',
    html: `
      <h2>El conocimiento no viaja en línea recta</h2>
      <p class="lead">La producción de conocimiento depende de relaciones entre actores, capacidades, recursos, políticas y contextos.</p>
      <p>La investigación genera conocimiento, pero sus resultados pueden conectarse con comunicación, apropiación, transferencia, aplicación e innovación. Una necesidad social puede originar una investigación; una organización puede plantear una pregunta a una universidad; una comunidad puede aportar conocimiento sobre su territorio.</p>
      <div class="knowledge-flow" aria-label="Relaciones del sistema">
        <span>Contexto</span><i>↔</i><span>Actores</span><i>↔</i><span>Preguntas</span><i>↔</i><span>Investigación</span><i>↔</i><span>Conocimiento</span><i>↔</i><span>Utilización</span>
      </div>
      <h3>Ejemplo: separación de residuos</h3>
      <p>Un municipio identifica dificultades en la separación de residuos. El asunto puede involucrar ciudadanía, instituciones educativas, administración municipal, empresas prestadoras, organizaciones ambientales e investigadores.</p>
      <div class="notice"><strong>La clave sistémica</strong><p>El conocimiento obtenido circula entre actores, orienta decisiones y produce nuevas preguntas.</p></div>`
  },
  {
    title: 'El SNCTI colombiano',
    shortTitle: 'El SNCTI colombiano',
    section: 'Capítulo 1',
    html: `
      <h2>Un espacio de articulación nacional</h2>
      <p class="lead">El Sistema Nacional de Ciencia, Tecnología e Innovación articula actividades científicas, tecnológicas y de innovación entre Estado, academia, empresas y sociedad civil.</p>
      <p>El sistema es dinámico y se relaciona con otros sistemas nacionales e internacionales. De esta definición emergen dos ideas importantes:</p>
      <div class="concept-grid">
        <div class="concept-item"><h3>Investigar está conectado</h3><p>Toda investigación forma parte de un sistema más amplio de necesidades, capacidades y decisiones.</p></div>
        <div class="concept-item"><h3>El conocimiento es colectivo</h3><p>Múltiples actores formulan necesidades, participan, financian, utilizan resultados y plantean nuevas preguntas.</p></div>
      </div>
      <div class="question-block"><small>Actividad de lectura</small><p>En su situación, identifique un actor académico, uno público, uno social y, si corresponde, uno organizacional o productivo.</p></div>
      <p><strong>No es obligatorio encontrar los cuatro.</strong> La composición depende de la situación estudiada.</p>`
  },
  {
    title: 'Actores y relaciones dentro del SNCTI',
    shortTitle: 'Actores y relaciones',
    section: 'Capítulo 1',
    html: `
      <h2>Lo esencial ocurre entre los actores</h2>
      <p class="lead">Universidades, centros de investigación, entidades públicas, organizaciones, empresas, comunidades y grupos participan de maneras diferentes.</p>
      <p>Una universidad puede producir conocimiento; una entidad pública puede convertir evidencia en decisiones; una organización puede plantear necesidades; una comunidad puede aportar conocimiento territorial; un grupo puede articular capacidades.</p>
      <div class="actor-map" aria-label="Mapa interactivo de actores">
        <div class="actor-center">Situación de interés</div>
        <button class="hotspot" type="button" data-number="1" data-dialog-id="actor-knows" aria-label="Actores que conocen la situación"></button>
        <button class="hotspot" type="button" data-number="2" data-dialog-id="actor-affected" aria-label="Actores afectados"></button>
        <button class="hotspot" type="button" data-number="3" data-dialog-id="actor-decides" aria-label="Actores que toman decisiones"></button>
        <button class="hotspot" type="button" data-number="4" data-dialog-id="actor-researches" aria-label="Actores que investigan"></button>
        <button class="hotspot" type="button" data-number="5" data-dialog-id="actor-uses" aria-label="Actores que utilizan resultados"></button>
      </div>
      <p class="notice"><strong>Explore el mapa.</strong> Active los cinco puntos para distinguir funciones que una misma persona u organización podría combinar.</p>`
  },
  {
    title: '¿Qué pasa con el conocimiento?',
    shortTitle: 'Recorridos del conocimiento',
    section: 'Capítulo 1',
    html: `
      <h2>Del hallazgo a una posible utilización</h2>
      <p class="lead">El conocimiento producido mediante investigación puede seguir diversos recorridos; publicar es solo uno de ellos.</p>
      <div class="concept-grid">
        <div class="concept-item"><h3>Generación</h3><p>Preguntas, evidencia, análisis e interpretación producen conocimiento.</p></div>
        <div class="concept-item"><h3>Comunicación</h3><p>Artículos, informes, libros, eventos, repositorios y materiales lo presentan.</p></div>
        <div class="concept-item"><h3>Circulación</h3><p>El conocimiento se desplaza entre comunidades, instituciones y actores.</p></div>
        <div class="concept-item"><h3>Apropiación</h3><p>Los actores lo interpretan y relacionan con necesidades y contextos.</p></div>
        <div class="concept-item"><h3>Transferencia</h3><p>Conocimientos y capacidades se movilizan hacia otros procesos.</p></div>
        <div class="concept-item"><h3>Utilización</h3><p>Los resultados entran en decisiones, prácticas, políticas o nuevas investigaciones.</p></div>
      </div>
      <button class="inline-action" type="button" data-dialog-id="knowledge-route">Trazar una ruta de utilidad</button>`
  },
  {
    title: 'Política Nacional de CTeI 2022–2031',
    shortTitle: 'Política Nacional de CTeI',
    section: 'Capítulo 2',
    html: `
      <h2>Una política también parte de problemas</h2>
      <p class="lead">El CONPES 4069 busca incrementar la contribución de la CTI al desarrollo social, económico, ambiental y sostenible del país con un enfoque territorial, participativo y diferencial.</p>
      <p>Para quien se inicia en investigación, el documento muestra que las políticas parten de diagnósticos y definen objetivos, estrategias, actores y acciones. Esa lógica se conecta con la formación investigativa.</p>
      <div class="system-chain">
        <div class="chain-step"><span>1</span><strong>Partir de una situación reconocible</strong></div>
        <div class="chain-step"><span>2</span><strong>Sustentarla con evidencia</strong></div>
        <div class="chain-step"><span>3</span><strong>Identificar contexto y actores</strong></div>
        <div class="chain-step"><span>4</span><strong>Delimitar qué se desea comprender</strong></div>
        <div class="chain-step"><span>5</span><strong>Construir preguntas pertinentes</strong></div>
      </div>
      <div class="question-block"><small>Pregunta para el foro</small><p>¿Cuál debería ser la prioridad de Colombia en Ciencia, Tecnología e Innovación?</p></div>`
  },
  {
    title: 'CTeI, necesidades y territorio',
    shortTitle: 'CTeI y territorio',
    section: 'Capítulo 2',
    html: `
      <h2>El lugar modifica la pregunta</h2>
      <p class="lead">Una problemática puede manifestarse de manera distinta según las condiciones sociales, económicas, culturales, ambientales o institucionales del territorio.</p>
      <div class="concept-grid">
        <div class="concept-item"><h3>Educación</h3><p>Dificultades de lectura en una comunidad educativa específica.</p></div>
        <div class="concept-item"><h3>Lenguas</h3><p>Oportunidades limitadas de interacción oral en ciertos contextos.</p></div>
        <div class="concept-item"><h3>Literatura</h3><p>Transformaciones en prácticas de lectura y circulación cultural.</p></div>
        <div class="concept-item"><h3>Ciencias Naturales</h3><p>Gestión de residuos, educación ambiental o sostenibilidad.</p></div>
        <div class="concept-item"><h3>Administración</h3><p>Transformaciones digitales en pequeñas organizaciones.</p></div>
        <div class="concept-item"><h3>Administración Pública</h3><p>Participación, prestación de servicios o gestión territorial.</p></div>
        <div class="concept-item"><h3>Contaduría</h3><p>Sistemas de información y prácticas financieras.</p></div>
      </div>
      <div class="notice"><strong>Puntos de partida, no problemas formulados.</strong><p>Cada ejemplo requiere contexto, evidencia y delimitación antes de convertirse en un problema de investigación.</p></div>`
  },
  {
    title: 'El sistema de investigación en CECAR',
    shortTitle: 'Investigación en CECAR',
    section: 'Capítulo 3',
    html: `
      <h2>Del sistema nacional al entorno universitario</h2>
      <p class="lead">CECAR articula actores, estrategias, recursos y capacidades para orientar la investigación, la creación artística y cultural y la gestión del conocimiento.</p>
      <p>La Dirección de Investigación, Creación Artística y Cultural está adscrita a la Vicerrectoría Académica y fomenta la cultura científica institucional.</p>
      <div class="system-chain">
        <div class="chain-step"><span>1</span><strong>Sistema Nacional de CTeI</strong></div>
        <div class="chain-step"><span>2</span><strong>Institución</strong></div>
        <div class="chain-step"><span>3</span><strong>Dirección de Investigación</strong></div>
        <div class="chain-step"><span>4</span><strong>Facultades y programas</strong></div>
        <div class="chain-step"><span>5</span><strong>Grupos y líneas</strong></div>
        <div class="chain-step"><span>6</span><strong>Semilleros, proyectos y estudiantes</strong></div>
      </div>
      <p>La investigación que empieza en un curso puede reconocer desde el comienzo una estructura donde distintos campos ya desarrollan preguntas, proyectos y líneas de trabajo.</p>`
  },
  {
    title: 'Grupos, semilleros y formación investigativa',
    shortTitle: 'Grupos y semilleros',
    section: 'Capítulo 3',
    html: `
      <h2>Comunidades para aprender a investigar</h2>
      <p class="lead">Los semilleros son espacios de formación investigativa vinculados con grupos y proyectos, bajo acompañamiento docente.</p>
      <p>Conocer esta estructura permite:</p>
      <ol class="index-list">
        <li>Reconocer que cada disciplina posee comunidades que desarrollan investigación.</li>
        <li>Identificar temas y campos de estudio cercanos al interés propio.</li>
        <li>Comprender que una situación puede conectarse con líneas, grupos y actores institucionales.</li>
      </ol>
      <div class="notice"><strong>Importante</strong><p>La actividad no exige vincularse a un grupo ni adaptar el interés a una línea existente. Se busca identificar una relación posible con campos de investigación presentes en la institución.</p></div>`
  },
  {
    title: 'Humanidades y Educación',
    shortTitle: 'Humanidades y Educación',
    section: 'Campos de investigación en CECAR',
    html: `
      <h2>Campos cercanos a Humanidades y Educación</h2>
      <p class="lead">La Facultad presenta grupos como Dimensiones Humanas, IDEAD y REDINA, con líneas que conectan educación, cultura, lenguaje, sostenibilidad e innovación.</p>
      <div class="case-table">
        <div class="case-row"><strong>IDEAD · Desarrollo humano e interculturalidad</strong><p>Currículo y educación inicial; educación superior e interculturalidad; estudios literarios y sociedad; lenguaje, discurso, ciudadanía y multilingüismo.</p></div>
        <div class="case-row"><strong>IDEAD · Sostenibilidad ambiental</strong><p>Educación ambiental, desarrollo sostenible, educación virtual y tecnologías emergentes.</p></div>
        <div class="case-row"><strong>REDINA · Educación de calidad</strong><p>Desarrollo social, infancia, adolescencia, lenguaje, arte y cultura.</p></div>
        <div class="case-row"><strong>REDINA · Innovación educativa</strong><p>Medición y evaluación de procesos académicos.</p></div>
      </div>
      <div class="question-block"><small>Para pensar</small><p>¿Qué afinidad reconoce entre su situación y alguno de estos campos, sin formular todavía una pregunta de investigación?</p></div>`
  },
  {
    title: 'Ciencias Económicas y Administrativas',
    shortTitle: 'Ciencias Económicas',
    section: 'Campos de investigación en CECAR',
    html: `
      <h2>Organizaciones, territorio y gestión pública</h2>
      <p class="lead">El grupo Estudios Socioeconómicos, Administrativos y Contables desarrolla campos relacionados con competitividad, sostenibilidad, información contable, políticas públicas y territorio.</p>
      <div class="case-table">
        <div class="case-row"><strong>Gestión empresarial, competitividad y economía sostenible</strong><p>Emprendimiento sostenible, gestión estratégica y financiera, desarrollo territorial, sistemas de información contable y dinámicas de sostenibilidad.</p></div>
        <div class="case-row"><strong>Políticas públicas, desarrollo social y territorial</strong><p>Gestión pública, desarrollo territorial y análisis económico, político y sociocultural del desarrollo.</p></div>
      </div>
      <h3>Ejemplos de conexión</h3>
      <ul><li><strong>Administración de Empresas:</strong> innovación o transformación organizacional.</li><li><strong>Contaduría Pública:</strong> sistemas de información, prácticas contables o gestión financiera.</li><li><strong>Administración Pública:</strong> servicios, políticas, participación o desarrollo territorial.</li></ul>
      <p class="notice"><strong>Una afinidad no es todavía un problema.</strong> Será necesario delimitar, revisar literatura y formular una pregunta posteriormente.</p>`
  },
  {
    title: 'De una realidad a su contexto de CTeI',
    shortTitle: 'Caso aplicado',
    section: 'Caso aplicado',
    html: `
      <h2>Pequeños negocios, herramientas digitales y decisiones</h2>
      <p class="lead">Una estudiante observa que pequeños negocios de su municipio venden con herramientas digitales, pero varios propietarios tienen dificultades para organizar información financiera y tomar decisiones.</p>
      <div class="case-table">
        <div class="case-row"><strong>Lo que sabe</strong><p>Algunos negocios usan redes sociales; existen diferencias en el uso de herramientas; varios propietarios expresan dificultades.</p></div>
        <div class="case-row"><strong>Lo que no conoce</strong><p>Qué prácticas utilizan, cómo gestionan información financiera, qué relación existe con la toma de decisiones y qué factores intervienen.</p></div>
        <div class="case-row"><strong>Actores posibles</strong><p>Propietarios, trabajadores, organizaciones empresariales, entidades territoriales, universidad y profesionales contables y administrativos.</p></div>
        <div class="case-row"><strong>Relación con CTeI</strong><p>Generación y uso de conocimiento sobre transformación digital, sistemas de información, gestión empresarial y desarrollo territorial.</p></div>
      </div>
      <button class="inline-action" type="button" data-dialog-id="case-boundary">Distinguir el siguiente paso</button>`
  },
  {
    title: 'Síntesis y conexión con la actividad',
    shortTitle: 'Síntesis y actividad',
    section: 'Cierre',
    html: `
      <h2>Una secuencia para ubicar el interés</h2>
      <div class="sequence">
        <div class="sequence-step">Observo una realidad.</div>
        <div class="sequence-step">Distingo lo que conozco por experiencia de aquello que requiere investigación.</div>
        <div class="sequence-step">Identifico qué conocimiento podría producirse.</div>
        <div class="sequence-step">Reconozco actores y contexto.</div>
        <div class="sequence-step">Relaciono la situación con un sistema de CTeI.</div>
        <div class="sequence-step">Selecciono mi interés investigativo.</div>
      </div>
      <p>La actividad solicita seleccionar y describir una situación; diferenciar conocimiento cotidiano y conocimiento por investigar; indicar un aporte posible; identificar actores; reconocer una dinámica territorial o disciplinar y establecer una relación inicial con CTeI.</p>
      <button class="inline-action" type="button" data-dialog-id="completion-check">Comprobar mi preparación</button>
      <div class="notice"><strong>Aún no es el momento de formular el problema.</strong><p>La formulación formal se realizará posteriormente.</p></div>`
  },
  {
    title: 'Glosario, recursos y referencias',
    shortTitle: 'Glosario y referencias',
    section: 'Consulta',
    html: `
      <h2>Conceptos para volver al sistema</h2>
      <div class="case-table">
        <div class="case-row"><strong>Actor de CTeI</strong><p>Persona u organización vinculada con generación, financiación, gestión, circulación o utilización de conocimiento.</p></div>
        <div class="case-row"><strong>Apropiación</strong><p>Proceso mediante el cual los actores comprenden, discuten y relacionan conocimiento con sus contextos.</p></div>
        <div class="case-row"><strong>CTeI</strong><p>Ciencia, Tecnología e Innovación.</p></div>
        <div class="case-row"><strong>Grupo de investigación</strong><p>Colectivo organizado alrededor de campos y actividades de investigación.</p></div>
        <div class="case-row"><strong>SNCTI</strong><p>Sistema Nacional de Ciencia, Tecnología e Innovación.</p></div>
        <div class="case-row"><strong>Sistema de CTeI</strong><p>Red dinámica de actores, relaciones, recursos, capacidades, normas y procesos.</p></div>
        <div class="case-row"><strong>Transferencia</strong><p>Movilización de conocimientos o capacidades entre actores.</p></div>
      </div>
      <h3>Recursos adicionales</h3>
      <ul><li>Portal institucional de Investigación de CECAR.</li><li>Información institucional sobre grupos y semilleros.</li><li>Sistema Nacional de CTeI — Minciencias.</li><li>CONPES 4069 — Política Nacional de CTeI 2022–2031.</li><li>UNESCO — Recomendación sobre la Ciencia y los Investigadores Científicos.</li></ul>
      <button class="inline-action" type="button" data-dialog-id="references">Consultar referencias bibliográficas</button>`
  }
];

window.RED_DIALOGS = {
  'opening-map': {
    label: 'Punto de partida', title: 'Una situación nunca llega sola',
    content: `<p>Escriba mentalmente su situación en el centro. Alrededor ubique personas, instituciones, decisiones, saberes previos y condiciones del territorio.</p><p><strong>No busque una formulación perfecta.</strong> El objetivo es reconocer conexiones que vale la pena explorar.</p>`
  },
  'discipline-reflection': {
    label: 'Actividad breve', title: 'Primera lectura de contexto',
    content: `<form class="reflection-fields" data-reflection-form><label>¿Qué situación de su disciplina le interesa?<textarea required></textarea></label><label>¿Quiénes poseen información o conocimiento sobre ella?<textarea required></textarea></label><label>¿Quiénes podrían utilizar conocimiento nuevo?<textarea required></textarea></label><button class="inline-action dialog-submit" type="submit">Finalizar reflexión</button></form>`
  },
  'actor-knows': { label: 'Actor 1 de 5', title: 'Quienes conocen la situación', content: `<p>Personas con experiencia directa, memoria, registros o conocimiento especializado. Pueden ser miembros de una comunidad, profesionales, docentes, trabajadores o investigadores.</p>` },
  'actor-affected': { label: 'Actor 2 de 5', title: 'Quienes están afectados', content: `<p>Personas, comunidades u organizaciones que experimentan consecuencias de la situación. Su perspectiva evita analizar el fenómeno desde una sola mirada.</p>` },
  'actor-decides': { label: 'Actor 3 de 5', title: 'Quienes toman decisiones', content: `<p>Autoridades, directivos, líderes o colectivos capaces de modificar políticas, recursos, prácticas o prioridades relacionadas con la situación.</p>` },
  'actor-researches': { label: 'Actor 4 de 5', title: 'Quienes investigan', content: `<p>Grupos, semilleros, universidades, centros y profesionales que pueden aportar marcos conceptuales, métodos, evidencia y capacidad de análisis.</p>` },
  'actor-uses': { label: 'Actor 5 de 5', title: 'Quienes podrían usar los resultados', content: `<p>Los hallazgos pueden ser útiles para quienes toman decisiones, transforman prácticas, diseñan políticas, enseñan, producen o generan nuevas investigaciones.</p>` },
  'knowledge-route': {
    label: 'Pregunta de transferencia', title: '¿Cuándo sería útil el conocimiento?',
    content: `<p>Imagine un resultado posible sobre su situación. Luego complete la ruta:</p><form class="reflection-fields" data-reflection-form><label>¿A quién debería comunicarse?<textarea required></textarea></label><label>¿Qué tendría que ocurrir para que se comprenda o apropie?<textarea required></textarea></label><label>¿En qué decisión, práctica o nueva pregunta podría utilizarse?<textarea required></textarea></label><button class="inline-action dialog-submit" type="submit">Completar ruta</button></form>`
  },
  'case-boundary': {
    label: 'Límite del caso', title: 'Comprender antes de diseñar',
    content: `<h3>Lo que corresponde ahora</h3><p>Precisar lo conocido, señalar vacíos, reconocer actores y ubicar campos de conocimiento relacionados.</p><h3>Lo que todavía no corresponde</h3><p>Formular hipótesis, seleccionar una muestra, diseñar instrumentos o definir la metodología. Esas decisiones requieren una situación mejor contextualizada.</p>`
  },
  'completion-check': {
    label: 'Autoevaluación', title: '¿Está listo su contexto inicial?',
    content: `<form class="reflection-fields" data-check-form><label><input type="checkbox" required> Puedo describir una situación concreta sin convertirla aún en un problema formal.</label><label><input type="checkbox" required> Distingo lo que conozco por experiencia de aquello que requiere investigación.</label><label><input type="checkbox" required> Reconozco actores y condiciones del contexto.</label><label><input type="checkbox" required> Identifico una relación posible con CTeI y con campos institucionales.</label><button class="inline-action dialog-submit" type="submit">Comprobar</button></form>`
  },
  'references': {
    label: 'Fuentes', title: 'Referencias bibliográficas',
    content: `<p>Blaxter, L., Hughes, C., & Tight, M. (2005). <em>Cómo se hace una investigación</em>. Gedisa.</p><p>Cabrera, R. A., & Santofimio, T. (2013). <em>Los planes estratégicos de Ciencia, Tecnología e Innovación como mecanismo para crear nuevas condiciones para el desarrollo regional sostenible</em>.</p><p>Cerda, H. (2014). <em>Los elementos de la investigación</em>. Nueva Editorial Iztaccihuatl.</p><p>Hernández Sampieri, R., Méndez, S., Mendoza, C., & Cuevas, A. (2017). <em>Fundamentos de investigación</em>. McGraw-Hill.</p><p>Martínez, J. S. (2014). La evolución de la política de Ciencia, Tecnología e Innovación en Colombia. <em>Biociencias, 9</em>(1), 9–13.</p><p>Reyes, A. B. (2012). Una mirada al Sistema Nacional de Ciencia, Tecnología e Innovación y las ciencias sociales en Colombia. <em>Revista CIFE, 14</em>(20), 107–125.</p><p>Ministerio de Ciencia, Tecnología e Innovación. <em>Sistema Nacional de Ciencia, Tecnología e Innovación</em>.</p><p>Departamento Nacional de Planeación. <em>CONPES 4069</em>.</p><p>Corporación Universitaria del Caribe — CECAR. <em>Investigación institucional</em> y <em>Grupos de investigación</em>.</p>`
  }
};
